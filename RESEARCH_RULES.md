# Research rules

1. Prefer the company’s own site, a filing, or a named news article over a scraper summary.
2. Store the URL, the date fetched, and whether the claim is verified or inferred.
3. “Verified” means the source states the claim. A careful inference is labeled inferred and does not enter the score as if it were observed.
4. Do not present a hiring signal as an open role. Signals use `lib/signals.ts`. An open role needs its own record and a URL.
5. Do not invent funding amounts, headcount, or customer logos to make a brief feel finished.
6. Distinguish a demo fixture from research when reading the August project. If `CURRENT_STATE.md` or the data file marks something as sample data, it stays sample data.
7. Career pages and public profiles may be read. CAPTCHA, auth walls, and rate limits stop the task. There is no bypass step.
8. One company researched well is better than seventeen sketched from memory.
9. Set `lastVerifiedAt` only when a page was read in that pass. The seed list was typed from Alex’s names, so every seed company is unverified.
10. Write failures into the activity log with status `blocked` or `failed`. Do not leave a cheerful summary over a page that did not load.
