<?php
/* Kids Quiz — push notifications (Firebase Cloud Messaging, HTTP v1).
   Used by api.php (the admin console opened from this computer) and by push-worker.php
   (cron: sends what the admin console queued in Firebase push/queue when it was opened
   from anywhere else, e.g. GitHub Pages). Needs cfg() from the caller. */
declare(strict_types=1);

/* ---------- Push notifications (Firebase Cloud Messaging, HTTP v1) ----------
   The service-account key stays on this computer: config "fcm_service_account" (path),
   or the *firebase-adminsdk*.json in PlayStoreThings/ (git-ignored). On GitHub Actions
   (.github/workflows/push-queue.yml) it comes from the FIREBASE_SA_JSON secret instead. */
function fcm_sa(): array {
    $env = (string)getenv('FIREBASE_SA_JSON');
    if ($env !== '') {
        $j = json_decode($env, true);
        if (!is_array($j) || empty($j['private_key']) || empty($j['client_email']) || empty($j['project_id'])) throw new RuntimeException('FIREBASE_SA_JSON is not a valid service-account key.');
        return $j;
    }
    $p = (string)cfg('fcm_service_account');
    if ($p === '') { $g = glob(dirname(__DIR__) . '/PlayStoreThings/*firebase-adminsdk*.json') ?: []; $p = $g[0] ?? ''; }
    if ($p === '' || !is_file($p)) throw new RuntimeException('No Firebase service-account key. Put its path in admin/config.php as fcm_service_account.');
    $j = json_decode((string)file_get_contents($p), true);
    if (!is_array($j) || empty($j['private_key']) || empty($j['client_email']) || empty($j['project_id'])) throw new RuntimeException('The service-account key file is not valid.');
    return $j;
}
function b64u(string $s): string { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }
function fcm_token(array $sa, string $scope = 'https://www.googleapis.com/auth/firebase.messaging'): string {
    $cache = sys_get_temp_dir() . '/kq_fcm_' . md5($sa['client_email'] . $scope) . '.json';
    $c = is_file($cache) ? json_decode((string)file_get_contents($cache), true) : null;
    if (is_array($c) && ($c['exp'] ?? 0) > time() + 60) return (string)$c['t'];
    $now = time();
    $jwt = b64u(json_encode(['alg' => 'RS256', 'typ' => 'JWT'])) . '.' . b64u(json_encode([
        'iss' => $sa['client_email'], 'scope' => $scope,
        'aud' => $sa['token_uri'] ?? 'https://oauth2.googleapis.com/token', 'iat' => $now, 'exp' => $now + 3600]));
    if (!openssl_sign($jwt, $sig, $sa['private_key'], 'sha256WithRSAEncryption')) throw new RuntimeException('Could not sign with the service-account key.');
    $jwt .= '.' . b64u($sig);
    $ch = curl_init($sa['token_uri'] ?? 'https://oauth2.googleapis.com/token');
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 30, CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => http_build_query(['grant_type' => 'urn:ietf:params:oauth:grant-type:jwt-bearer', 'assertion' => $jwt])]);
    $r = json_decode((string)curl_exec($ch), true); curl_close($ch);
    if (empty($r['access_token'])) throw new RuntimeException('Google sign-in failed: ' . ($r['error_description'] ?? $r['error'] ?? 'no token'));
    @file_put_contents($cache, json_encode(['t' => $r['access_token'], 'exp' => $now + (int)($r['expires_in'] ?? 3600)]));
    @chmod($cache, 0600);
    return (string)$r['access_token'];
}
/** One FCM message. $to = ['topic'=>..] | ['condition'=>..] | ['token'=>..]. Returns [ok, error, code]. */
/**
 * The message carries a notification block, so Android itself shows it when the app is in the
 * background or closed. Data-only messages (the app drawing the notification) never appeared on
 * phones that stop background apps, such as OnePlus/OxygenOS (tested 2026-12-08). The data part
 * still goes along: the app draws it itself when it is open (onMessageReceived), and kq_action is
 * what MainActivity opens when the notification is tapped (Reminders.EXTRA_ACTION).
 */
function fcm_android(array $data, string $ttl): array {
    $ch = ['news' => 'kq_news', 'reminder' => 'kq_remind', 'homework' => 'kq_homework', 'report' => 'kq_report'];
    $n = ['channel_id' => $ch[$data['type'] ?? ''] ?? 'kq_news', 'default_sound' => true];
    if (!empty($data['image'])) $n['image'] = (string)$data['image'];
    return ['priority' => 'high', 'ttl' => $ttl, 'notification' => $n];
}
function fcm_action(string $link): string {
    if ($link === 'report') return 'report';
    return preg_match('~^[A-Za-z0-9_\-/.]+(\.html)?(#[A-Za-z0-9_\-/.]*)?$~', $link) ? 'open:' . $link : '';
}
/** Notification id as the app counts opens (stats/<day>/f/push-<nid>): lower case, a-z 0-9 _ -. */
function fcm_nid(string $id): string { return substr(preg_replace('/[^a-z0-9_-]/', '', strtolower($id)), 0, 35); }
function fcm_send(array $sa, string $tok, array $to, array $data): array {
    // opens: a link without its own #part goes through home as quiz-home.html#kqn.<nid>/<page>; home
    // counts the open and moves on to the page (games/kq-leaderboard.js; works with every app version).
    // kq_nid goes along for app 1.0.18+, which reports the tap for any link.
    $nid = fcm_nid((string)($data['id'] ?? ''));
    if ($nid !== '') {
        $data['kq_nid'] = $nid;
        $l = (string)($data['link'] ?? '');
        if ($l === '' || $l === 'quiz-home.html') $data['link'] = 'quiz-home.html#kqn.' . $nid;
        elseif ($l !== 'report' && strpos($l, '#') === false) $data['link'] = 'quiz-home.html#kqn.' . $nid . '/' . $l;
    }
    $act = fcm_action((string)($data['link'] ?? ''));
    if ($act !== '') $data['kq_action'] = $act;
    $msg = array_merge($to, ['notification' => ['title' => (string)($data['title'] ?? 'Kids Quiz'), 'body' => (string)($data['body'] ?? '')],
        'data' => array_map('strval', $data), 'android' => fcm_android($data, '172800s')]);
    $ch = curl_init('https://fcm.googleapis.com/v1/projects/' . rawurlencode($sa['project_id']) . '/messages:send');
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 30, CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $tok, 'Content-Type: application/json'],
        CURLOPT_POSTFIELDS => json_encode(['message' => $msg], JSON_UNESCAPED_UNICODE)]);
    $raw = curl_exec($ch); $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
    $j = json_decode((string)$raw, true);
    if ($code >= 200 && $code < 300) return [true, '', $code];
    $st = $j['error']['details'][0]['errorCode'] ?? ($j['error']['status'] ?? '');
    return [false, (string)($j['error']['message'] ?? "HTTP $code") . ($st ? " ($st)" : ''), $code, (string)$st];
}


/** Send one notification. $in = {type, title, body, link, id, to: {topic|condition|tokens:[]}}. Returns [result, http code]. */
function push_send(array $in): array {
    $types = ['news', 'reminder', 'homework', 'report'];
    // the admin's other types (Daily Star, Quiz time, ...) go out on one of the app's four channels; the history keeps the real type
    $chan = ['dailystar' => 'reminder', 'weeklycup' => 'reminder', 'quiz' => 'reminder', 'games' => 'reminder', 'friends' => 'reminder', 'story' => 'reminder', 'rhymes' => 'reminder',
        'maths' => 'reminder', 'syllabus' => 'reminder', 'olympiad' => 'reminder', 'activity' => 'reminder', 'streak' => 'reminder', 'weekend' => 'reminder', 'festival' => 'news'];
    $type = in_array($in['type'] ?? '', $types, true) ? $in['type'] : ($chan[$in['type'] ?? ''] ?? 'news');
    $title = trim(mb_substr((string)($in['title'] ?? ''), 0, 65));
    $body = trim(mb_substr((string)($in['body'] ?? ''), 0, 240));
    $link = (string)($in['link'] ?? '');
    if ($link !== '' && $link !== 'report' && !preg_match('~^[A-Za-z0-9_\-/.]+(\.html)?(#[A-Za-z0-9_\-/.]*)?$~', $link)) return [['ok' => false, 'error' => 'That link is not allowed (use a page of the app).'], 400];
    if ($title === '' || $body === '') return [['ok' => false, 'error' => 'Title and message are needed.'], 400];
    $id = preg_replace('/[^A-Za-z0-9_-]/', '', (string)($in['id'] ?? '')) ?: (string)time();
    $data = ['type' => $type, 'title' => $title, 'body' => $body, 'link' => $link, 'id' => $id];
    // picture (app 1.0.17+): only the app's own images/push/*.jpg, the same check the app makes
    // no picture chosen: the app logo, so the colourful logo always shows beside the title
    // (Android shows a notification's picture as a small square there while it is closed)
    $img = (string)($in['image'] ?? '') ?: 'https://mayankkhandelwal1991.github.io/kidsQuiz/images/push/logo.jpg';
    if ($img !== '' && preg_match('~^https://mayankkhandelwal1991\.github\.io/kidsQuiz/images/push/[a-z0-9_-]{1,40}\.(jpg|png)$~', $img)) $data['image'] = $img;
    $to = (array)($in['to'] ?? []);
    $sa = fcm_sa(); $tok = fcm_token($sa);
    $sent = 0; $failed = 0; $errors = []; $dead = [];
    if (!empty($to['tokens'])) {
        foreach (array_slice(array_values(array_unique(array_map('strval', (array)$to['tokens']))), 0, 500) as $t) {
            if (!preg_match('/^[A-Za-z0-9:_\-]{20,300}$/', $t)) { $failed++; continue; }
            $r = fcm_send($sa, $tok, ['token' => $t], $data);
            if ($r[0]) $sent++; else { $failed++; if (in_array($r[3] ?? '', ['UNREGISTERED', 'INVALID_ARGUMENT'], true) || ($r[2] ?? 0) === 404) $dead[] = $t; else $errors[] = $r[1]; }
        }
    } elseif (!empty($to['condition']) && preg_match("~^[a-z0-9_'|&() -]{3,400}$~", (string)$to['condition'])) {
        $r = fcm_send($sa, $tok, ['condition' => (string)$to['condition']], $data); if ($r[0]) $sent++; else { $failed++; $errors[] = $r[1]; }
    } elseif (!empty($to['topic']) && preg_match('/^[a-z0-9_-]{2,60}$/', (string)$to['topic'])) {
        $r = fcm_send($sa, $tok, ['topic' => (string)$to['topic']], $data); if ($r[0]) $sent++; else { $failed++; $errors[] = $r[1]; }
    } else return [['ok' => false, 'error' => 'Choose who gets it.'], 400];
    return [['ok' => $sent > 0, 'sent' => $sent, 'failed' => $failed, 'dead' => $dead, 'errors' => array_slice(array_values(array_unique($errors)), 0, 5)], 200];
}
