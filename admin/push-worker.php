<?php
/*
 * Kids Quiz — push queue worker (run by cron every minute on this computer):
 *   * * * * * /usr/bin/php /var/www/html/mayank/MK/kidsQuiz/admin/push-worker.php
 *
 * The admin console (👥 Players → 🔔 Notifications) sends through api.php when it is opened
 * from this computer. Opened anywhere else (GitHub Pages, a phone), it puts the notification
 * in Firebase push/queue/<id> = {in: {...}, at} instead — only the admin Google account may
 * write there (rules: push). This worker sends each waiting one with the same service-account
 * key and writes the result to push/queue/<id>/res, which the admin page is waiting for.
 * push/worker = {at, project} tells the page the worker is running.
 * Finished queue items are removed after a day (queue only — never player data).
 */
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
// Runs every minute from cron on the computer, or every ~5 min on GitHub Actions
// (.github/workflows/push-queue.yml, key from the FIREBASE_SA_JSON secret).

$CFG_FILE = __DIR__ . '/config.php';
$CFG = is_file($CFG_FILE) ? (array)include $CFG_FILE : [];
function cfg(string $k, $def = '') { global $CFG; return isset($CFG[$k]) && $CFG[$k] !== '' ? $CFG[$k] : $def; }
require __DIR__ . '/push-lib.php';
require __DIR__ . '/champ-prizes.php';

const DB_URL = 'https://kidsgames-3987c-default-rtdb.asia-southeast1.firebasedatabase.app';

// one run at a time
$lock = fopen(sys_get_temp_dir() . '/kq_push_worker.lock', 'c');
if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) exit(0);

function db(string $method, string $path, string $tok, $body = null) {
    $ch = curl_init(DB_URL . '/' . $path . '.json');
    $o = [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 30, CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $tok, 'Content-Type: application/json']];
    if ($body !== null) $o[CURLOPT_POSTFIELDS] = json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    curl_setopt_array($ch, $o);
    $raw = curl_exec($ch); $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
    if ($code < 200 || $code >= 300) throw new RuntimeException("Firebase $method $path: HTTP $code " . substr((string)$raw, 0, 200));
    return json_decode((string)$raw, true);
}
/* For champ-prizes.php: GET / PUT, and GETE / PUTE with the ETag (PUTE → [true] or [false] when the data changed meanwhile). */
function champ_req(string $m, string $path, $body, $etag): array {
    global $dbTok;
    if ($m === 'GET' || $m === 'PUT' || $m === 'PATCH') return [db($m, $path, $dbTok, $body)];
    $ch = curl_init(DB_URL . '/' . $path . '.json'); $hdr = [];
    $h = ['Authorization: Bearer ' . $dbTok, 'Content-Type: application/json'];
    $h[] = $m === 'GETE' ? 'X-Firebase-ETag: true' : 'if-match: ' . $etag;
    $o = [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 30, CURLOPT_CUSTOMREQUEST => $m === 'GETE' ? 'GET' : 'PUT', CURLOPT_HTTPHEADER => $h,
        CURLOPT_HEADERFUNCTION => function ($c, $line) use (&$hdr) { $p = explode(':', $line, 2); if (count($p) === 2) $hdr[strtolower(trim($p[0]))] = trim($p[1]); return strlen($line); }];
    if ($m === 'PUTE') $o[CURLOPT_POSTFIELDS] = json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    curl_setopt_array($ch, $o);
    $raw = curl_exec($ch); $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
    if ($m === 'PUTE') { if ($code === 412) return [false]; if ($code < 200 || $code >= 300) throw new RuntimeException("Firebase PUT $path: HTTP $code"); return [true]; }
    if ($code < 200 || $code >= 300) throw new RuntimeException("Firebase GET $path: HTTP $code");
    return [json_decode((string)$raw, true), $hdr['etag'] ?? ''];
}
function logl(string $s): void { echo date('Y-m-d H:i:s') . ' ' . $s . "\n"; }

try {
    $sa = fcm_sa();
    $dbTok = fcm_token($sa, 'https://www.googleapis.com/auth/firebase.database https://www.googleapis.com/auth/userinfo.email');
    db('PUT', 'push/worker', $dbTok, ['at' => ['.sv' => 'timestamp'], 'project' => $sa['project_id'], 'via' => getenv('GITHUB_ACTIONS') ? 'github' : 'computer']);
    $q = db('GET', 'push/queue', $dbTok) ?: [];
    $now = time() * 1000;
    foreach ($q as $id => $job) {
        if (!preg_match('/^[A-Za-z0-9_-]{1,40}$/', (string)$id) || !is_array($job)) continue;
        if (isset($job['res'])) {   // done: tidy after a day
            if (($job['at'] ?? 0) < $now - 86400000) db('DELETE', 'push/queue/' . $id, $dbTok);
            continue;
        }
        if (($job['at'] ?? 0) < $now - 7200000) { db('PATCH', 'push/queue/' . $id, $dbTok, ['res' => ['ok' => false, 'error' => 'Too old (over 2 hours) - not sent.']]); continue; }
        // claim it first, so a slow send is never sent twice
        db('PATCH', 'push/queue/' . $id, $dbTok, ['res' => ['ok' => false, 'busy' => true]]);
        try { [$res] = push_send((array)($job['in'] ?? [])); }
        catch (Throwable $e) { $res = ['ok' => false, 'error' => $e->getMessage()]; }
        db('PATCH', 'push/queue/' . $id, $dbTok, ['res' => $res + ['done' => ['.sv' => 'timestamp']]]);
        // 📜 Sent list (the admin page writes a nicer label when it is still open; this keeps a record if it was closed)
        $in = (array)($job['in'] ?? []); $to = (array)($in['to'] ?? []); $lid = preg_replace('/[^A-Za-z0-9_-]/', '', (string)($in['id'] ?? $id)) ?: $id;
        if (!empty($res['sent']) && db('GET', 'pushlog/' . $lid, $dbTok) === null) {
            $aud = !empty($to['topic']) ? 'topic: ' . $to['topic'] : (!empty($to['condition']) ? (string)$to['condition'] : count((array)($to['tokens'] ?? [])) . ' selected phones');
            $row = ['at' => (int)($job['at'] ?? 0), 'type' => (string)($in['type'] ?? 'news'), 'title' => (string)($in['title'] ?? ''), 'body' => (string)($in['body'] ?? ''),
                'link' => (string)($in['link'] ?? ''), 'aud' => $aud, 'sent' => !empty($to['tokens']) ? (int)$res['sent'] : 'topic', 'failed' => (int)($res['failed'] ?? 0)];
            if (!empty($in['image'])) $row['image'] = (string)$in['image'];
            // what the admin page knew when it queued it: audience name, phones it reaches, open-count id
            $lg = (array)($in['log'] ?? []);
            if (!empty($lg['aud']) && is_string($lg['aud'])) $row['aud'] = mb_substr($lg['aud'], 0, 120);
            if (isset($lg['reach']) && is_numeric($lg['reach'])) $row['reach'] = (int)$lg['reach'];
            elseif (!empty($to['tokens'])) $row['reach'] = (int)$res['sent'];
            if (!empty($lg['nid']) && is_string($lg['nid'])) $row['nid'] = preg_replace('/[^A-Za-z0-9_-]/', '', $lg['nid']);
            if (!empty($lg['to']) && is_array($lg['to'])) $row['to'] = $lg['to'];
            db('PUT', 'pushlog/' . $lid, $dbTok, $row);
        }
        logl("sent $id: " . json_encode($res, JSON_UNESCAPED_UNICODE));
    }
    // 🏆 Daily Star / Weekly Cup prizes (admin/champ-prizes.php); its own errors never stop the notifications
    try { champ_run('champ_req'); } catch (Throwable $e) { logl('champ ERROR ' . $e->getMessage()); }
} catch (Throwable $e) {
    logl('ERROR ' . $e->getMessage());
    exit(1);
}
