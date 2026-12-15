#!/bin/sh
# Start the "Send queued notifications" GitHub workflow from this server's cron (every 5 minutes),
# because GitHub's own schedule starts it only once or twice a day and notifications older than
# 2 hours are dropped. Same token as tools/social/cron-dispatch.sh, kept outside the repo.
# Writes to the log only when something is wrong, or with -v.
TOKEN_FILE="${KQ_DISPATCH_TOKEN:-$HOME/keystores/kidsquiz/gh-dispatch-token}"
if [ ! -s "$TOKEN_FILE" ]; then
  echo "$(date '+%F %T') push queue: no token in $TOKEN_FILE"; exit 1
fi
out=$(mktemp) || exit 1
trap 'rm -f "$out"' EXIT
code=$(curl -s -m 30 -o "$out" -w '%{http_code}' -X POST \
  -H "Authorization: Bearer $(tr -d ' \r\n' < "$TOKEN_FILE")" \
  -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/mayankkhandelwal1991/kidsQuiz/actions/workflows/push-queue.yml/dispatches" \
  -d '{"ref":"main"}')
if [ "$code" = 204 ]; then
  [ "$1" = "-v" ] && echo "$(date '+%F %T') push queue: sender started"
  exit 0
fi
echo "$(date '+%F %T') push queue: GitHub said HTTP $code: $(head -c 300 "$out")"
exit 1
