#!/bin/sh
# Start the "Daily Reel" GitHub workflow from this server's cron, because GitHub's own
# schedule for this repo runs hours late or not at all. Same as Actions -> Run workflow.
# Runs twice a day (morning + 5:30 PM IST); the workflow posts the morning or evening
# video by the time it runs, and does nothing if that one is already done.
#
# Token: a fine-grained GitHub token for this repo with "Actions: Read and write",
# kept outside the repo in ~/keystores/kidsquiz/gh-dispatch-token (chmod 600).
# Usage: cron-dispatch.sh            post
#        cron-dispatch.sh --dry-run  only make the video (test)
TOKEN_FILE="${KQ_DISPATCH_TOKEN:-$HOME/keystores/kidsquiz/gh-dispatch-token}"
REPO=mayankkhandelwal1991/kidsQuiz
DRY=false; [ "$1" = "--dry-run" ] && DRY=true

if [ ! -s "$TOKEN_FILE" ]; then
  echo "$(date '+%F %T') no token in $TOKEN_FILE: nothing started"; exit 1
fi
code=$(curl -s -o /tmp/kq-dispatch.$$ -w '%{http_code}' -X POST \
  -H "Authorization: Bearer $(tr -d ' \r\n' < "$TOKEN_FILE")" \
  -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/$REPO/actions/workflows/social-daily.yml/dispatches" \
  -d "{\"ref\":\"main\",\"inputs\":{\"dry_run\":$DRY,\"force\":false}}")
if [ "$code" = 204 ]; then
  echo "$(date '+%F %T') Daily Reel started (dry_run=$DRY)"
else
  echo "$(date '+%F %T') GitHub said HTTP $code: $(head -c 300 /tmp/kq-dispatch.$$)"
fi
rm -f /tmp/kq-dispatch.$$
[ "$code" = 204 ]
