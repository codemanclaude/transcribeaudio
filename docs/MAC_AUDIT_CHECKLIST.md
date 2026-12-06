# Read-only checklist for the Mac

Run this only inside `~/leadsync`. Do not search, list, or open `$HOME`, Desktop, Documents, Downloads, or any other folder. Do not run `mdfind`, Spotlight, or a home-directory search for a résumé or for a person's name. If `~/leadsync/CyberSecurityJobSearch` is missing, stop and ask. Do not `git reset`, `git checkout --`, `git clean`, commit, or delete anything in that repository.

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

While reading pipeline data, mark each opportunity as research or fixture. Copy a company into CareerAgent only when the note is real research, and keep the original wording’s source. Do not copy demo rows. Do not look for, open, or copy a résumé. If one is needed, Alex puts it in `data/private/` himself.

Also note whether these exist inside `~/leadsync` or `/Applications` only, and do not launch the dialer or the debug browser as part of the audit:

- `/Applications/CyberSecurityJobSearch.app`
- a process listening on port 9247
- Claude Desktop, and whether computer use is enabled in that install

Write the findings into CareerAgent `CURRENT_STATE.md`. Leave the August repository’s working tree as it was found, including uncommitted files.
