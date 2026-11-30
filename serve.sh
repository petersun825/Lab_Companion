#!/bin/sh
# Serves the app on http://localhost so Chrome allows the on-device model.
# Usage: ./serve.sh [port]
cd "$(dirname "$0")" || exit 1
PORT="${1:-8080}"
echo "Open http://localhost:$PORT in Chrome. Press Ctrl+C to stop."
if command -v python3 >/dev/null 2>&1; then
  python3 -m http.server "$PORT"
else
  npx --yes serve -l "$PORT" .
fi
