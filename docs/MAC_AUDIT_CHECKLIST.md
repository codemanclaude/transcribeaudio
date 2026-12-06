# Read-only checklist for the Mac

Run this on the Mac that may hold `~/leadsync/CyberSecurityJobSearch`. Do not `git reset`, `git checkout --`, `git clean`, commit, or delete anything in that repository. If the directory is missing, search by name and stop after you find the real checkout.

```bash
ls -la "$HOME/leadsync/CyberSecurityJobSearch"
git -C "$HOME/leadsync/CyberSecurityJobSearch" status --short
git -C "$HOME/leadsync/CyberSecurityJobSearch" log -5 --oneline
git -C "$HOME/leadsync/CyberSecurityJobSearch" rev-parse HEAD
```

Read, do not edit:

- `CURRENT_STATE.md`
- `PROJECT_TRUTH.md`
- `package.json` (confirm the scripts; do not run `scout` until the files are understood)
- `scan.config.json`
- the top of `data/pipeline.json` and `data/pipeline.seed.json`

While reading pipeline data, mark each opportunity as research or fixture. Copy a company into CareerAgent only when the note is real research, and keep the original wording’s source. Do not copy demo rows.

Résumé search, still without moving files until one is clearly the latest:

```bash
mdfind -name 'resume' 2>/dev/null | head
mdfind 'Alex' 2>/dev/null | head
```

Prefer a PDF or document whose date is the latest. Place a copy in CareerAgent `data/private/`. Do not commit it.

Also note whether these exist, and do not launch the dialer or the debug browser as part of the audit:

- `/Applications/CyberSecurityJobSearch.app`
- a process listening on port 9247
- Claude Desktop, and whether computer use is enabled in that install

Write the findings into CareerAgent `CURRENT_STATE.md`. Leave the August repository’s working tree as it was found, including uncommitted files.
