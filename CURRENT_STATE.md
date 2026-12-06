# Current state

Updated December 6, 2026, America/Chicago.

## Running

`npm test` covers scoring, duplicate detection, the empty briefing, seed integrity, and local note overlays. `npm run dev` serves the command center at `http://127.0.0.1:3000`.

Notes saved in the UI go to `data/runtime/state.json`, which is gitignored. A résumé dropped in `data/private/` is also gitignored.

## Data

| Record | State |
| --- | --- |
| Companies | 17 named targets, all `lastVerifiedAt: null` |
| People | None |
| Opportunities | Not modeled as listings yet. Scoring exists and refuses to rank thin evidence. |
| Hiring signals | Vocabulary only. Zero events. |
| Outreach | Empty queue. No send control. |
| Applications | Not built |
| Activity | Foundation completed. Mac audit blocked. |

## Not done, on purpose

Company briefs, decision-maker maps, LinkedIn edits, résumé tailoring, browser automation, and scheduled research. Those wait on the Mac audit, the résumé, and a private repository.

## Next session

1. Make the GitHub repository private, or move this project to a private repository named CareerAgent.
2. On the Mac, follow `docs/MAC_AUDIT_CHECKLIST.md` without changing the old repository.
3. Put the latest résumé in `data/private/`.
4. Pick one watchlist company and record only what its public pages support.
