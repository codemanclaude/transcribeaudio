# Guidance for Claude on the Mac

Written December 6, 2026, 1:05 PM CT, from the CareerAgent cloud session. This session cannot type into the Claude window. Paste this file into that chat.

## What is already true

CareerAgent’s foundation is in `github.com/codemanclaude/transcribeaudio`, branch `cursor/career-agent-foundation-ca57`, pull request 1. It has the command center, the 17-company watchlist, relationship stages, evidence-gated scoring, and the operating documents. Read `PROJECT_TRUTH.md`, `ROADMAP.md`, and `docs/AUDIT.md` before adding code.

That GitHub repository is public. Do not commit the résumé, the confidential legal document you already closed, employer names, customer lists, or outreach.

The August checkout you have open is read-only. The bash prompt on screen only prints `DECISIONS.md`, the August codebase audit, and library line counts. Allow that once. Do not reset, clean, commit, or edit that repository. Separate real research from demo fixtures before copying any company forward.

You already did the right thing with the résumé and the legal document: stop, and do not reuse the text. Keep résumé facts in a gitignored local file.

## What to do next

Use computer use to open Google Antigravity and direct it to build CareerAgent out from this foundation. Antigravity writes the code. You steer it. You do not rebuild the app inside the August repository.

Tell Antigravity:

1. Open the existing CareerAgent branch. Do not start a second app.
2. Make the GitHub repository private before any personal file is added. Until then, keep personal files gitignored.
3. Build the next slice from `ROADMAP.md`: a company brief that requires a source URL before `lastVerifiedAt` can be set, and an opportunity record that cannot be saved as verified without that URL.
4. After you have read `DECISIONS.md` and the August audit, migrate only company records you can mark as real research. Leave demo rows behind.
5. Run the app and verify the new brief and opportunity flow in the browser.
6. Do not send outreach, submit an application, open the dialer, or bypass a login wall.

If Antigravity asks to commit the résumé or a customer file, deny it. If it starts editing the August checkout, stop it.
