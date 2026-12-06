export const AUTONOMY = {
  autonomous: [
    "Read public company sites, career pages, and public posts.",
    "Write research notes that name a source and a confidence level.",
    "Reject duplicate companies, people, and outreach.",
    "Draft outreach and leave it in the queue.",
    "Prepare the daily briefing from records already in CareerAgent.",
    "Score a record only from evidence stored on that record.",
  ],
  review: [
    "LinkedIn headline, About, and experience text before anything is published.",
    "Résumé wording before it is used or uploaded.",
    "Posts, comments, and project write-ups.",
    "Connection notes and follow-up drafts.",
  ],
  explicitApproval: [
    "Sending a message or connection request.",
    "Submitting an application.",
    "Uploading a résumé.",
    "Creating an account or signing in.",
    "Spending money or enabling a paid API.",
  ],
  personal: [
    "Live conversations and calls.",
    "Interviews.",
    "Negotiation.",
    "Deciding how to respond once someone replies.",
  ],
  restricted: [
    "Bypassing CAPTCHA, login walls, or site controls.",
    "Contacting the current employer, or coworkers, about this search.",
    "Inventing employers, dates, metrics, credentials, or references.",
    "Mass or templated outreach that is not about that specific person.",
    "Presenting a draft, a guess, or an attempt as a completed action.",
  ],
} as const;

export const ATTENTION: { id: string; title: string; detail: string; owner: "alex" | "agent" }[] = [
  {
    id: "repo-visibility",
    title: "This GitHub repository is public",
    detail:
      "codemanclaude/transcribeaudio was public when this project was created. Make it private before adding a résumé, employer names, message history, or compensation notes you would not want indexed.",
    owner: "alex",
  },
  {
    id: "mac-repo",
    title: "The August cybersecurity project was not readable here",
    detail:
      "Nothing at ~/leadsync/CyberSecurityJobSearch was mounted, and GitHub has no CyberSecurityJobSearch repository under codemanclaude. The next pass on the Mac should be read-only. Do not reset or clean that repository.",
    owner: "alex",
  },
  {
    id: "resume",
    title: "Résumé not on file",
    detail:
      "No résumé was in this environment or in the GitHub account. Drop the latest file into data/private/ on the machine that should hold it. That folder is gitignored.",
    owner: "alex",
  },
  {
    id: "linkedin",
    title: "LinkedIn was not reviewed",
    detail:
      "There is no authenticated LinkedIn session here. Positioning drafts in docs/LINKEDIN_POSITIONING.md stay drafts until the live profile and résumé can be compared.",
    owner: "alex",
  },
  {
    id: "computer-use",
    title: "Claude computer use is not available in this cloud run",
    detail:
      "This run is a Cursor cloud agent. It cannot operate Claude Desktop, the Mac Chrome profile, or debugging port 9247. Research that needs an existing login belongs on the Mac.",
    owner: "agent",
  },
];
