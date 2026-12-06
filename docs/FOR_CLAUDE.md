# Guidance for Claude on the Mac

Written December 6, 2026, 1:13 PM CT. Paste this into the Claude chat.

## Stop

The only folder shared is `~/leadsync`. Do not search, list, or open anything outside it. That includes Desktop, Documents, Downloads, and the rest of the home folder. Do not run `mdfind` or any other whole-Mac search. The résumé search in the earlier checklist is withdrawn.

You already opened two files in Downloads. Do not open them again. Do not copy them. Do not delete anything in Downloads, on the Desktop, or in Documents. Those files stay where they are. If you copied their contents into a CareerAgent file, delete that CareerAgent file and do not read it again. Then stop touching the filesystem until Alex says to continue.

## What is already true

CareerAgent’s foundation is in `github.com/codemanclaude/transcribeaudio`, branch `cursor/career-agent-foundation-ca57`, pull request 1. It has the command center, the 17-company watchlist, relationship stages, evidence-gated scoring, and the operating documents. Read `PROJECT_TRUTH.md`, `ROADMAP.md`, and `docs/AUDIT.md` before adding code.

That GitHub repository is public. Do not commit the résumé, the confidential legal document you already closed, employer names, customer lists, or outreach.

The August checkout you have open is read-only. The bash prompt on screen only prints `DECISIONS.md`, the August codebase audit, and library line counts. Allow that once. Do not reset, clean, commit, or edit that repository. Separate real research from demo fixtures before copying any company forward.

Do not reuse text from the résumé or from any file outside `~/leadsync`. Do not quote those file names in a commit, a document, or a chat summary.

## What to do next

Wait until Alex says to continue. When he does, stay inside `~/leadsync` and the existing CareerAgent checkout. Use computer use to open Google Antigravity and direct it to build CareerAgent out from this foundation. Antigravity writes the code. You steer it. You do not rebuild the app inside the August repository. You do not go looking for a résumé.

Tell Antigravity:

1. Open the existing CareerAgent branch. Do not start a second app.
2. Make the GitHub repository private before any personal file is added. Until then, keep personal files gitignored.
3. Build the next slice from `ROADMAP.md`: a company brief that requires a source URL before `lastVerifiedAt` can be set, and an opportunity record that cannot be saved as verified without that URL.
4. After you have read `DECISIONS.md` and the August audit, migrate only company records you can mark as real research. Leave demo rows behind.
5. Run the app and verify the new brief and opportunity flow in the browser.
6. Do not send outreach, submit an application, open the dialer, or bypass a login wall.

If Antigravity asks to commit the résumé or a customer file, deny it. If it starts editing the August checkout, stop it.
