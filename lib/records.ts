import { canonicalLinkedIn, companyKey, findDuplicate, personKey } from "@/lib/identity";
import { isRelationshipStage } from "@/lib/stages";
import type { Company, Person, RelationshipStage, Source } from "@/lib/types";

export function findDuplicateCompany(existing: Company[], candidate: { name: string; website: string }): Company | undefined {
  const key = companyKey(candidate);
  return findDuplicate(existing, companyKey, key);
}

const PLACEHOLDER_NAMES = new Set([
  "hiring manager",
  "recruiter",
  "talent",
  "ceo",
  "founder",
  "cro",
]);

export type PersonDraft = {
  name: string;
  title: string;
  companyId: string;
  linkedinUrl: string;
  relevance: string;
  stage: string;
};

export function buildPerson(
  draft: PersonDraft,
  existing: Person[],
  companies: Company[],
  now: Date,
): { ok: true; person: Person } | { ok: false; error: string; duplicateId?: string } {
  const name = draft.name.trim().replace(/\s+/g, " ");
  if (name.length < 2 || name.length > 120) {
    return { ok: false, error: "Enter the person's name (2 to 120 characters)." };
  }
  if (!/^[\p{L}][\p{L}\p{M}'. -]{1,119}$/u.test(name)) {
    return { ok: false, error: "Use the person's name, not a title or a note." };
  }
  if (PLACEHOLDER_NAMES.has(name.toLocaleLowerCase())) {
    return {
      ok: false,
      error: "Record a specific person. A title such as Recruiter is not a contact.",
    };
  }

  const title = draft.title.trim();
  if (title.length > 160) {
    return { ok: false, error: "Title must be 160 characters or fewer." };
  }

  const companyId = draft.companyId.trim();
  if (companyId && !companies.some((company) => company.id === companyId)) {
    return { ok: false, error: "Choose a company already on the watchlist, or leave company blank." };
  }

  let linkedinUrl: string | null = null;
  if (draft.linkedinUrl.trim()) {
    linkedinUrl = canonicalLinkedIn(draft.linkedinUrl);
    if (!linkedinUrl) {
      return {
        ok: false,
        error: "LinkedIn must be a personal profile URL (linkedin.com/in/…). Company pages are not contacts.",
      };
    }
  }

  const relevance = draft.relevance.trim();
  if (relevance.length < 12 || relevance.length > 600) {
    return {
      ok: false,
      error: "Write why this person matters, in 12 to 600 characters. A reason is required.",
    };
  }

  if (!isRelationshipStage(draft.stage)) {
    return { ok: false, error: "Choose a relationship stage." };
  }
  const stage: RelationshipStage = draft.stage;
  if (stage !== "identified" && stage !== "researched") {
    return {
      ok: false,
      error:
        "New records start at Identified or Researched. Later stages mean a real interaction happened, and this form does not send anything.",
    };
  }

  const candidate = {
    name,
    companyId: companyId || null,
    linkedinUrl,
  };
  const duplicate = findDuplicate(existing, personKey, personKey(candidate));
  if (duplicate) {
    return {
      ok: false,
      error: `This matches ${duplicate.name}, already on file. Nothing was added.`,
      duplicateId: duplicate.id,
    };
  }

  const source: Source = {
    label: "Entered in CareerAgent by Alex",
    url: linkedinUrl,
    confidence: "user_stated",
  };

  const slug = name
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  const idBase = `person-${slug || "contact"}`;
  let id = idBase;
  let n = 2;
  const ids = new Set(existing.map((person) => person.id));
  while (ids.has(id)) {
    id = `${idBase}-${n}`;
    n += 1;
  }

  return {
    ok: true,
    person: {
      id,
      name,
      title: title || null,
      companyId: companyId || null,
      linkedinUrl,
      relevance,
      stage,
      relationshipStrength: "none",
      connectionStatus: "not_contacted",
      nextFollowUp: null,
      createdAt: now.toISOString(),
      sources: [source],
    },
  };
}

export function assertNextAction(text: string): string {
  const nextAction = text.trim().replace(/\s+/g, " ");
  if (nextAction.length < 3 || nextAction.length > 500) {
    throw new Error("Next action must be 3 to 500 characters.");
  }
  return nextAction;
}
