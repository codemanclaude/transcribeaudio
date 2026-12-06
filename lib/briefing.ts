import { STAGE_LABELS } from "@/lib/types";
import { RELATIONSHIP_STAGES, type Activity, type Company, type Person, type RelationshipStage } from "@/lib/types";

export type Briefing = {
  generatedAt: string;
  headline: string;
  talkTo: Person[];
  pursue: Company[];
  approvals: [];
  progress: { stage: RelationshipStage; label: string; count: number }[];
  nextActions: string[];
  accomplished: Activity[];
};

const CONVERSATION: RelationshipStage[] = [
  "conversation_started",
  "internal_introduction",
  "opportunity_identified",
  "interviewing",
  "offer",
];

export function buildBriefing(input: {
  companies: Company[];
  people: Person[];
  activity: Activity[];
  now: Date;
}): Briefing {
  const activeCompanies = input.companies.filter((company) => !company.excluded);
  const pursue = activeCompanies
    .filter((company) => company.priority === "primary")
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name));

  const talkTo = input.people
    .filter((person) => CONVERSATION.includes(person.stage))
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name));

  const progress = RELATIONSHIP_STAGES.map((stage) => ({
    stage,
    label: STAGE_LABELS[stage],
    count: input.people.filter((person) => person.stage === stage).length,
  }));

  const nextActions: string[] = [];
  if (talkTo.length === 0) {
    nextActions.push(
      "Nobody is in a live conversation. Do not invent follow-ups. The useful move is research on named people at the watchlist companies.",
    );
  } else {
    nextActions.push(
      `${talkTo.length} relationship${talkTo.length === 1 ? "" : "s"} need${talkTo.length === 1 ? "s" : ""} Alex personally: ${talkTo.map((person) => person.name).join(", ")}.`,
    );
  }
  if (input.people.length === 0) {
    nextActions.push(
      "People records are empty on purpose. Add a person only after a public source identifies them, and start them at Identified or Researched.",
    );
  }
  const unverified = activeCompanies.filter((company) => company.lastVerifiedAt === null).length;
  if (unverified > 0) {
    nextActions.push(
      `${unverified} watchlist companies have never been verified. Open one career page and the sales-leadership page, then record what the source actually says.`,
    );
  }
  nextActions.push("No outreach is queued, and this version has no send control.");

  const headline =
    talkTo.length > 0
      ? `${talkTo.length} conversation${talkTo.length === 1 ? "" : "s"} need Alex. ${pursue.length} companies are on the initial watchlist.`
      : `No conversations yet. ${pursue.length} companies are on the initial watchlist, and none of them has a verified opening in this system.`;

  const accomplished = input.activity
    .slice()
    .sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0))
    .slice(0, 8);

  return {
    generatedAt: input.now.toISOString(),
    headline,
    talkTo,
    pursue,
    approvals: [],
    progress,
    nextActions,
    accomplished,
  };
}
