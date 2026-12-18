<?php
/*
 * Kids Quiz — pay the Daily Star and Weekly Cup prizes from the server.
 * Called by push-worker.php on every run (GitHub Actions, every ~5 minutes).
 *
 * After a day (or a Monday–Sunday week) has ended in India time, the No.1 of
 * leagues/<week>/d<day> (or leagues/<week>/all) gets the prize straight into
 * wallets/<key>: coins (when coins are switched on) + a coin-history line, and
 * cw[<id>] so it is paid only once. cwp[<id>] tells the app to show the
 * "You won!" screen and add the golden sticker packs on the child's next visit.
 * champs/paid/<id> records every payout, so a day or week is never paid twice.
 * Same ids and prizes as games/kq-play.js (CHAMP, dayKey, weekKey).
 * Logs only ids and points: the Actions log of a public repo is public.
 */
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }

const CHAMP_PRIZE = ['day' => ['coins' => 50, 'gold' => 1], 'week' => ['coins' => 250, 'gold' => 3]];
const CHAMP_NAME = ['day' => 'Daily Star', 'week' => 'Weekly Cup'];
const CHAMP_LOG_MAX = 40;          // games/kq-coins.js LOG_MAX
const CHAMP_GRACE = 3600;          // pay one hour after the day / week ends (late finishes, slow clocks)

function champ_day_key(DateTimeImmutable $d): string { return $d->format('Y') . '-' . $d->format('n') . '-' . $d->format('j'); }
function champ_week_start(DateTimeImmutable $d): DateTimeImmutable { return $d->setTime(0, 0)->modify('-' . (((int)$d->format('N')) - 1) . ' days'); }

/* Events that have ended (+ grace) in the last 7 days, oldest first: [id, kind, leagues path, ended-at]. */
function champ_due(DateTimeImmutable $now): array {
    $out = []; $today = $now->setTime(0, 0);
    for ($i = 7; $i >= 1; $i--) {
        $d = $today->modify("-$i days");
        if ($now->getTimestamp() < $d->modify('+1 day')->getTimestamp() + CHAMP_GRACE) continue;
        $out[] = ['d' . champ_day_key($d), 'day', 'leagues/' . champ_day_key(champ_week_start($d)) . '/d' . champ_day_key($d)];
    }
    $lastMon = champ_week_start($today)->modify('-7 days');
    if ($now->getTimestamp() >= $lastMon->modify('+7 days')->getTimestamp() + CHAMP_GRACE) {
        $out[] = ['w' . champ_day_key($lastMon), 'week', 'leagues/' . champ_day_key($lastMon) . '/all'];
    }
    return $out;
}

/* The No.1 of a league list: most points, ties go to who got there first. null if nobody scored. */
function champ_winner($rows): ?array {
    $best = null;
    foreach ((array)$rows as $k => $v) {
        if (!is_array($v) || !preg_match('/^[A-Za-z0-9_-]{1,128}$/', (string)$k)) continue;
        $p = (float)($v['p'] ?? 0); $t = (float)($v['t'] ?? 0);
        if ($p <= 0) continue;
        if ($best === null || $p > $best['p'] || ($p == $best['p'] && $t < $best['t'])) $best = ['k' => (string)$k, 'p' => $p, 't' => $t];
    }
    return $best;
}

/* Coins switched on? Same rule as games/kq-coins.js enabled(). */
function champ_coins_on($cfg): bool {
    $c = is_array($cfg) ? (array)($cfg['coins'] ?? []) : [];
    $on = function ($k) use ($c) { $v = $c[$k] ?? null; return $v === null ? (($c['enabled'] ?? false) === true) : $v === true; };
    return $on('requireGames') || $on('requireQuiz');
}

/* Add the prize to a wallet (as kq-coins.js change() would). Returns null if it was already paid. */
function champ_apply(array $w, string $id, string $kind, int $coins, float $points, int $nowMs): ?array {
    if (!empty($w['cw'][$id])) return null;
    $before = max(0, (int)($w['coins'] ?? 0));
    $w['coins'] = $before + $coins;
    $log = $w['log'] ?? [];
    if (is_array($log) && array_keys($log) !== range(0, count($log) - 1)) { ksort($log, SORT_NUMERIC); $log = array_values($log); }
    $log = array_values(array_filter((array)$log));
    if ($coins > 0) $log[] = ['t' => $nowMs, 'd' => $coins, 'n' => '🏆 ' . CHAMP_NAME[$kind] . ' winner'];
    $w['log'] = array_slice($log, -CHAMP_LOG_MAX);
    $w['cw'] = (array)($w['cw'] ?? []); $w['cw'][$id] = $nowMs;
    $w['cwp'] = (array)($w['cwp'] ?? []);
    $w['cwp'][$id] = ['k' => $kind, 'c' => $coins, 'g' => CHAMP_PRIZE[$kind]['gold'], 'p' => $points];
    $w['updatedAt'] = $nowMs;
    return $w;
}

/* Read-modify-write with the database ETag, so a game the child finishes at the same moment is not lost. */
function champ_pay_wallet(callable $req, string $key, string $id, string $kind, int $coins, float $points): string {
    for ($try = 0; $try < 4; $try++) {
        [$w, $etag] = $req('GETE', 'wallets/' . $key, null, null);
        if (!is_array($w)) return 'no-wallet';
        $nw = champ_apply($w, $id, $kind, $coins, $points, (int)round(microtime(true) * 1000));
        if ($nw === null) return 'already';
        [$ok] = $req('PUTE', 'wallets/' . $key, $nw, $etag);
        if ($ok) return 'paid';
        usleep(300000);
    }
    return 'busy';
}

/* $req(method, path, body, etag): GET → [data], GETE → [data, etag], PUT/PATCH → [data], PUTE → [ok]. */
function champ_run(callable $req, ?DateTimeImmutable $now = null, bool $dry = false): void {
    $now = $now ?: new DateTimeImmutable('now', new DateTimeZone('Asia/Kolkata'));
    $due = champ_due($now); if (!$due) return;
    [$paid] = $req('GET', 'champs/paid', null, null); $paid = (array)$paid;
    [$cfg] = $req('GET', 'config/app', null, null);
    $coinsOn = champ_coins_on($cfg);
    foreach ($due as [$id, $kind, $path]) {
        if (isset($paid[$id])) continue;
        [$rows] = $req('GET', $path, null, null);
        $win = champ_winner($rows);
        $at = ['.sv' => 'timestamp'];
        if (!$win) { if (!$dry) $req('PUT', 'champs/paid/' . $id, ['none' => true, 'at' => $at], null); echo date('Y-m-d H:i:s') . " champ $id: nobody scored\n"; continue; }
        $coins = $coinsOn ? CHAMP_PRIZE[$kind]['coins'] : 0;
        $res = $dry ? 'dry-run' : champ_pay_wallet($req, $win['k'], $id, $kind, $coins, $win['p']);
        if (!$dry && $res !== 'busy') $req('PUT', 'champs/paid/' . $id, ['k' => $win['k'], 'p' => $win['p'], 'coins' => $res === 'paid' ? $coins : 0, 'res' => $res, 'at' => $at], null);
        echo date('Y-m-d H:i:s') . " champ $id: $res, " . $win['p'] . " points, $coins coins\n";
    }
}
