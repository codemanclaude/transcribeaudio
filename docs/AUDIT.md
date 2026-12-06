# Audit — December 6, 2026

This audit was done from a Cursor cloud agent, not from Alex’s Mac. Paths below were checked here. Absence means “not in this environment,” not “deleted on the Mac.”

## Where the August project was supposed to be

The brief says `~/leadsync/CyberSecurityJobSearch`, around August 29, 2026, baseline commit `0d9076b`, with uncommitted work that must not be overwritten.

Checked:

- `/home/ubuntu/leadsync` does not exist.
- A filename search under `/home`, `/opt`, `/workspace`, and `/agent` found no `CyberSecurityJobSearch`, `leadsync`, or SkyDial source tree.
- The GitHub account `codemanclaude` has two repositories: `transcribeaudio` (this empty project, initial commit only) and `userauth` (also empty). A search for `CyberSecurityJobSearch` returned nothing.
- No other cloud environment and no earlier cloud agent in this environment held that repository.
- Cursor’s user store has canvases. It does not contain the Next.js project, `pipeline.json`, or a résumé.

The old repository was not opened, reset, cleaned, or committed to, because it was not here.

### Mac workers seen at 12:56 PM CT

A later check found Alex's MacBook Pro online, with idle workers whose directories include `~/leadsync/CyberSecurityJobSearch` and `~/leadsync/SkyDial`. This run still executes on the cloud VM. The task interface only places a subagent on this same VM or on a new cloud VM, so the workers could be listed and not used. No file on the Mac was read.

Files named in the brief and not readable here: `CURRENT_STATE.md`, `PROJECT_TRUTH.md`, `data/pipeline.json`, `data/pipeline.seed.json`, `scan.config.json`, `chatgpt_project_package/`, `.playwright/chrome-profile`, and `02_Cursor_Cybersecurity_Job_Search_Project_Guide.md`.

The Chrome app, port 9247, and `http://127.0.0.1:43147` belong to that Mac setup. They are not running here, and this project does not bind them.

## What the August project was, from the brief

Treat this as Alex’s description of that system, not as a fresh reading of the code.

Reported stack: TypeScript, Next.js 16.3.3, React 19, Tailwind CSS 4, shadcn and Base UI, Playwright 1.62.1, Node, local JSON.

Reported behavior: a 36-company cybersecurity watchlist, company intelligence, opportunity scoring, pipeline, kanban and list views, notes and follow-ups, company pages, settings, Indeed research, ChatGPT export, company-first research. Commands included `npm test`, `npm run dev`, `npm run scout`, `npm run export:chatgpt`, and `npm run chatgpt`. Some opportunity rows may be fixtures.

## Reuse decisions

| Piece | Decision | Why |
| --- | --- | --- |
| Local JSON for a single user | Reuse the idea | Simple, already familiar, no new service to pay for. |
| Company-first research | Reuse the strategy | It matches the new motion, with people added in front of applications. |
| Pipeline stages and a command center | Reuse the pattern, replace the contents | Old stages centered opportunities. These stages center relationships. |
| Scoring | Replace the inputs, keep the habit of explaining a score | New weights match earning potential, access, and location. Missing evidence stays blank. |
| Playwright plus a dedicated Chrome profile | Do not port yet | The goal is Claude on the Mac using a normal session. A second automated browser is a later, narrower tool. |
| Indeed research and ChatGPT export | Leave behind | They made the old project a posting-and-export tool. This one is a relationship system. Claude is the operator. |
| 36 cybersecurity companies | Hold | They were not in the files we could open. Migrating them from memory would mix fixtures and research. |
| Demo opportunities | Do not migrate | The brief says some rows may be fixtures. |
| shadcn and Base UI | Not required for v0 | The UI is small. Add a component kit when the screens need it. |

## Résumé and related projects

No résumé file was found in the workspace, the home directory, GitHub, or the user store.

SkyDial:

- `https://skydial.tech`, fetched December 6, 2026, shows a Google sign-in and says access is by invitation.
- A private operator canvas (December 2, 2026) describes it as Alex’s web app for finding leads, researching owners, and calling them, with HubSpot in the workflow. Button-level procedures, bot names, and customer data were not copied.
- A November 28, 2026 canvas is an audit of 496 contractor leads. Only the aggregate counts were kept. The businesses were not.

Other GitHub repositories (`transcribeaudio`, `userauth`) do not contain career or SkyDial source.

A personal errand canvas was ignored. It is not career material.

## Computer use, as of this run

| Capability | Available here? |
| --- | --- |
| Claude Desktop, Cowork, or Claude Computer Use | No. This is a Cursor cloud agent. |
| Authenticated browser sessions for LinkedIn, Gmail, or the Mac Chrome profile | No. |
| Chrome debugging port 9247 | No. |
| Public HTTP fetch | Yes. Used once, for the SkyDial sign-in page. |
| Local files on the Mac | No. |
| Scheduled tasks on the Mac | No. |

Conclusion: do not block the CRM on computer use. Do not pretend this VM can operate Alex’s accounts. When a Mac session exists, the first test is reading one public page and writing a sourced note. Sending stays behind approval.

What Claude can do without more product code, once it is on the right machine: read public pages, draft in the queue, and update these JSON records. What still needs this app: memory across days, dedup, the score gate, the activity log, and a briefing that cannot invent work.

## Smallest version that can lead to a real opportunity

This repository. It will not produce an interview by itself. The next real step is one sourced company brief and one named person, after the résumé and the Mac audit, on a private repository.
