#!/bin/bash
# Prepares a Claude cloud session: Node 24, Playwright, Chrome where Playwright looks for it, and the built game.
# SessionStart hook. It does nothing on a person's own computer. A failure is said out loud and never stops a session.
[ "${CLAUDE_CODE_REMOTE:-}" = true ] || exit 0
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

export PATH="/opt/node24/bin:$PATH" PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
[ -z "${CLAUDE_ENV_FILE:-}" ] || printf '%s\n' 'export PATH="/opt/node24/bin:$PATH"' 'export PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1' >> "$CLAUDE_ENV_FILE"

# qa/play.cjs starts the "chrome" channel, which Playwright looks for only here.
chrome=${CHROME_PATH:-/usr/bin/google-chrome}
if [ ! -e /opt/google/chrome/chrome ] && [ -x "$chrome" ]; then
  mkdir -p /opt/google/chrome && ln -s "$(readlink -f "$chrome")" /opt/google/chrome/chrome
fi

log=/tmp/cloud-session-start.log
if { [ -d node_modules/playwright ] || npm ci --no-audit --no-fund; } >"$log" 2>&1 && python3 build.py >>"$log" 2>&1; then
  echo "Cloud session ready: Node $(node -v), Playwright installed, game built."
else
  echo "Cloud setup failed: read $log before running tests."
fi
exit 0
