#!/usr/bin/env bash
# Installs and configures notebooklm-py (https://github.com/teng-lin/notebooklm-py).
set -euo pipefail

if command -v uv >/dev/null 2>&1; then
    uv tool install "notebooklm-py[browser]"
elif command -v pipx >/dev/null 2>&1; then
    pipx install "notebooklm-py[browser]"
else
    pip install "notebooklm-py[browser]"
fi

echo
echo "notebooklm-py installed. Next steps:"
echo "  1. notebooklm login              # opens a browser for one-time Google auth"
echo "  2. notebooklm auth check --test --json"
echo "  3. notebooklm list                # confirm it can see your notebooks"
