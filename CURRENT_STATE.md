# Current state

Updated December 6, 2026, 12:56 PM CT.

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
| Activity | Foundation completed. Mac workers are visible. This cloud run still cannot read them. |

## Not done, on purpose

Company briefs, decision-maker maps, LinkedIn edits, résumé tailoring, browser automation, and scheduled research. Those wait on the Mac audit, the résumé, and a private repository.

## Mac, as of 12:56 PM CT

Alex's MacBook Pro is connected. Workers are registered for `~/leadsync/CyberSecurityJobSearch`, `~/leadsync/SkyDial`, and several Sellfire and HubSpot folders. This CareerAgent run is still the cloud VM for `codemanclaude/transcribeaudio`. A task started here cannot be moved onto those workers. The files were not opened, and the August repository was not modified.

Claude is on the Mac in a local “CareerAgent project setup” session, paused on a read-only look at `DECISIONS.md` and the August codebase audit. Guidance for that session is in `docs/FOR_CLAUDE.md`. This cloud chat cannot type into Claude’s window. Claude should use computer use to have Google Antigravity build the next slice on the existing CareerAgent branch.

## Next session

1. Make the GitHub repository private, or move this project to a private repository named CareerAgent.
2. Run the read-only Mac checklist only inside `~/leadsync`. Do not search the rest of the Mac.
3. Alex puts a résumé in `data/private/` himself if he wants one there. No agent searches for it.
4. Pick one watchlist company and record only what its public pages support.
