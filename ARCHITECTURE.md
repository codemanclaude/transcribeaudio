# Architecture

CareerAgent v0 is a local Next.js app over JSON files. That is the same persistence idea as the August project, without copying its cybersecurity scanner, Chrome wrapper, or ChatGPT export flow.

## Why this shape

Alex already runs personal tools as local apps with JSON. A database, a queue service, and a browser farm would add cost and failure modes before there is a single verified contact. The next agent can replace the file store when two writers need it. They should not replace it earlier out of habit.

Claude, on a machine where computer use actually exists, is the researcher and drafter. This app is the memory, the scoring, the approval boundary, and the briefing. Those are a poor fit for an unscheduled chat with no records.

## Layout

| Path | Role |
| --- | --- |
| `app/(crm)` | Command center pages. Server-rendered. |
| `lib/scoring.ts` | Weights, partial scores, rank gate at 50% coverage. |
| `lib/records.ts` | Person validation and the rule that new records cannot claim contact. |
| `lib/identity.ts` | Company host keys and LinkedIn profile canonicalization. |
| `lib/briefing.ts` | Daily picture from records. It does not browse. |
| `lib/policy.ts` | Autonomy classes. |
| `lib/signals.ts` | Signal vocabulary. Not events. |
| `data/*.seed.json` | Committed starting records. |
| `data/runtime/state.json` | Gitignored overlay for notes, people, and activity added in the UI. |
| `data/private/` | Gitignored drop folder for the résumé. |
| `docs/` | Audit and the Mac checklist. |

## Record graph

Industries are lanes (`data/lanes.json`). Companies belong to lanes only as filing labels until a brief exists. People point at a company. Signals, outreach, applications, interviews, and offers are not stored yet. Their rules exist so the next tables do not get designed around “jobs in, applications out.”

Google DeepMind and Google Cloud share `employerGroup: "google"` and point at each other. They stay two records because the public entry points differ. Microsoft AI is one Microsoft record.

## Scoring

Weights live in `data/scoring.config.json` and must sum to 100. Each category is an integer 0–100 plus an explanation, or null. Null categories drop out of the average. Coverage is the share of weight that was present. Below 50% coverage the band is `unranked` even if the partial number is high. There is no input for “a job listing exists.”

## Writes

Server actions update the runtime file for a next action or a new person, and append an activity row. Seeds are not rewritten by the UI. Dedup uses the website host for companies and the canonical LinkedIn `/in/` URL, otherwise name plus company.

## What was deliberately not ported

- Debug port 9247 and `/Applications/CyberSecurityJobSearch.app`
- Indeed as the research center
- ChatGPT project export scripts
- Kanban of job cards fed by demo fixtures
- Any path that marks work sent when it was only drafted

## Later seam for computer use

A research pass should append evidence objects and set `lastVerifiedAt` when a page was actually read. It should not receive credentials through this repo. If a site blocks automation, the pass stops and the briefing says so.
