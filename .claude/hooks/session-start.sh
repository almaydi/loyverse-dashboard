#!/bin/bash
set -euo pipefail

if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

npm install

if ! command -v firecrawl >/dev/null 2>&1; then
  npm install -g firecrawl-cli
fi

# FIRECRAWL_API_KEY must be set in the environment (e.g. as a Claude Code
# secret/env var) for the firecrawl CLI to authenticate. Example:
#   export FIRECRAWL_API_KEY=fc-your-key-here
if [ -z "${FIRECRAWL_API_KEY:-}" ]; then
  echo "Warning: FIRECRAWL_API_KEY is not set. Set it as an environment variable for the firecrawl CLI to work." >&2
fi
