export const RELATIONSHIP_STAGES = [
  "identified",
  "researched",
  "outreach_prepared",
  "contacted",
  "connected",
  "conversation_started",
  "internal_introduction",
  "opportunity_identified",
  "interviewing",
  "offer",
  "long_term_relationship",
] as const;

export type RelationshipStage = (typeof RELATIONSHIP_STAGES)[number];

export const STAGE_LABELS: Record<RelationshipStage, string> = {
  identified: "Identified",
  researched: "Researched",
  outreach_prepared: "Outreach prepared",
  contacted: "Contacted",
  connected: "Connected",
  conversation_started: "Conversation started",
  internal_introduction: "Internal introduction",
  opportunity_identified: "Opportunity identified",
  interviewing: "Interviewing",
  offer: "Offer",
  long_term_relationship: "Long-term relationship",
};

export const STAGE_INTENT: Record<RelationshipStage, string> = {
  identified: "A real person worth knowing. No research packet yet.",
  researched: "Role, context, and a reason to talk are written down.",
  outreach_prepared: "A specific draft is in the queue. Nothing has been sent.",
  contacted: "A message or introduction was actually sent.",
  connected: "The person accepted a connection or replied once.",
  conversation_started: "A real back-and-forth is underway. Alex takes the conversation.",
  internal_introduction: "Someone inside offered to make an introduction.",
  opportunity_identified: "A role or unadvertised opening is tied to this relationship.",
  interviewing: "An interview is scheduled or underway.",
  offer: "An offer exists. Compensation is recorded only from the offer itself.",
  long_term_relationship: "Worth keeping whether or not a job comes from it.",
};

export type Confidence = "verified" | "inferred" | "user_stated" | "unknown";

export type Source = {
  label: string;
  url: string | null;
  confidence: Confidence;
};

export type CompanyCategory = {
  id: string;
  confidence: Confidence;
  note: string;
};

export type CompanyPriority = "primary" | "secondary" | "explore";

export type Company = {
  id: string;
  name: string;
  website: string;
  employerGroup: string | null;
  categories: CompanyCategory[];
  priority: CompanyPriority;
  whyTarget: string;
  focus: string;
  nextAction: string;
  lastVerifiedAt: string | null;
  excluded: boolean;
  relatedCompanyIds: string[];
  sources: Source[];
};

export type Person = {
  id: string;
  name: string;
  title: string | null;
  companyId: string | null;
  linkedinUrl: string | null;
  relevance: string;
  stage: RelationshipStage;
  relationshipStrength: "none" | "aware" | "connected" | "conversing" | "advocate";
  connectionStatus: "not_contacted";
  nextFollowUp: string | null;
  createdAt: string;
  sources: Source[];
};

export type ActivityKind =
  | "project"
  | "research"
  | "record"
  | "draft"
  | "blocked"
  | "error";

export type ActivityStatus = "completed" | "prepared" | "blocked" | "failed";

export type Activity = {
  id: string;
  at: string;
  kind: ActivityKind;
  status: ActivityStatus;
  summary: string;
  sources: string[];
  changed: string[];
  attention: string | null;
};

export type ScoreCategoryKey =
  | "compensation"
  | "companyQuality"
  | "experienceFit"
  | "relationshipAccess"
  | "interviewLikelihood"
  | "advancement"
  | "location";

export type ScoreWeights = Record<ScoreCategoryKey, number>;

export type CategoryInput = {
  key: ScoreCategoryKey;
  value: number | null;
  explanation: string;
};

export type RankBand = "unranked" | "low" | "possible" | "strong";

export type ScoreResult = {
  score: number | null;
  coverage: number;
  band: RankBand;
  used: ScoreCategoryKey[];
  missing: ScoreCategoryKey[];
  summary: string;
};

export type ResearchLane = {
  id: string;
  name: string;
  status: "open-research" | "held" | "seeded";
  note: string;
};

export type AttentionItem = {
  id: string;
  title: string;
  detail: string;
  owner: "alex" | "agent";
};

export type CompanyPatch = {
  nextAction?: string;
  updatedAt: string;
};

export type RuntimeState = {
  companyPatches: Record<string, CompanyPatch>;
  people: Person[];
  activity: Activity[];
};
