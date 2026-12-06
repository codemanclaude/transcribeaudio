# CareerAgent

CareerAgent is a personal career command center. It tracks companies, people, and evidence so the search can run like a focused outbound campaign: companies, then decision-makers, then relationships, then conversations.

Applications stay in the system later. They are not the point of this version.

## What this version does

- Shows the 17 companies named for investigation on December 6, 2026. None is marked verified, and none has an opening attached.
- Scores an opportunity only from evidence, and leaves it unranked when more than half the weight is missing.
- Records a person by name, and refuses duplicates and placeholder titles.
- Keeps a local activity log that separates completed work from blocked work.
- Stores private files outside git (`data/private/`, `data/runtime/`).

It does not send messages, submit applications, or browse LinkedIn.

## Repository note

This work is in `codemanclaude/transcribeaudio` because that is the repository this cloud agent was given. The repository is public. Make it private before adding a résumé, employer names, or outreach. The August cybersecurity project was not in this environment and was not modified.

## Commands

```bash
npm test
npm run typecheck
npm run dev
```

The dev server listens on `http://127.0.0.1:3000`.

## Read next

- [docs/AUDIT.md](docs/AUDIT.md) — what was searched, what was found, what is reusable
- [PROJECT_TRUTH.md](PROJECT_TRUTH.md) — operating rules
- [ROADMAP.md](ROADMAP.md) — what comes after this foundation
- [docs/MAC_AUDIT_CHECKLIST.md](docs/MAC_AUDIT_CHECKLIST.md) — read-only checks for the Mac
