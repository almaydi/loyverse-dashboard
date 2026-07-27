# loyverse-dashboard

## NotebookLM CLI setup

This repo installs and configures [notebooklm-py](https://github.com/teng-lin/notebooklm-py),
an unofficial Python API/CLI for Google NotebookLM. It gives programmatic access to
NotebookLM notebooks (querying sources, generating podcasts/videos/quizzes, bulk
downloads) via the `notebooklm` command.

### Install

```bash
./setup.sh
```

This installs the `notebooklm` CLI with `uv` (falling back to `pipx`, then `pip`)
and pulls in Playwright/Chromium for browser automation.

Manual install, if you'd rather run it yourself:

```bash
uv tool install "notebooklm-py[browser]"
# or: pipx install "notebooklm-py[browser]"
# or: pip install "notebooklm-py[browser]"
```

### Authenticate

Authentication opens a real browser window, so it must be run interactively
(not from a headless/CI session):

```bash
notebooklm login
notebooklm auth check --test --json
```

Alternatives to the default interactive Playwright login:

```bash
notebooklm login --browser-cookies chrome   # import cookies from an existing browser session
notebooklm login --master-token             # headless/server auth via a master token
```

### Usage

```bash
notebooklm list                              # list your notebooks
notebooklm create "My Research"              # create a notebook
notebooklm use <notebook_id>                 # set the active notebook
notebooklm source add "https://example.com"  # add a web source
notebooklm source add "./paper.pdf"          # add a local file source
notebooklm ask "What are the key themes?"    # query sources

notebooklm generate audio --wait
notebooklm generate video --style whiteboard --wait
notebooklm generate quiz --difficulty hard
notebooklm generate mind-map

notebooklm download audio ./podcast.mp3
notebooklm download quiz --format json ./quiz.json
```

Requires Python 3.10+. See the [upstream README](https://github.com/teng-lin/notebooklm-py)
for the full CLI/Python API reference, MCP server setup, and troubleshooting.
