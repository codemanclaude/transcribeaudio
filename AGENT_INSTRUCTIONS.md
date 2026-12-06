# Agent instructions

Read `PROJECT_TRUTH.md`, `CURRENT_STATE.md`, and `docs/AUDIT.md` before editing. Then read `CAREER_STRATEGY.md`, `RESEARCH_RULES.md`, and `OUTREACH_RULES.md`.

## Environment

This repository currently lives at `github.com/codemanclaude/transcribeaudio` on branch work for CareerAgent. It was public. Do not commit `data/runtime/` or `data/private/`.

The cloud agent cannot see Alex's Mac. Do not claim a file was audited unless this environment opened it.

## When continuing the build

- Keep the old cybersecurity repository untouched. The checklist in `docs/MAC_AUDIT_CHECKLIST.md` is read-only.
- Extend the JSON model instead of adding a second store.
- Put pure rules in `lib/` and test them. The UI should not be the only place a rule exists.
- A new company, person, signal, or opening needs a source and a confidence value.
- Do not add Playwright, a Chrome debugging port, or a send integration in order to look autonomous. Computer use, when it exists, runs where Alex already has a session, and writes notes back here.
- Do not add paid services.
- Update `CURRENT_STATE.md` and `CHANGELOG.md` when behavior changes.

## Voice of the product

Plain and specific. Say when something is unknown. Do not congratulate the record for being empty, and do not fill it to make the dashboard look active.

## Handoff standard

Every external claim in the UI or in a draft should answer: who said it, where, when, and whether it is verified or inferred. If those four are missing, it does not ship as fact.
