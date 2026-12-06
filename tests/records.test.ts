import { describe, expect, it } from "vitest";
import { canonicalLinkedIn, companyKey, websiteHost } from "@/lib/identity";
import { buildPerson, findDuplicateCompany } from "@/lib/records";
import type { Company, Person } from "@/lib/types";

const company = {
  id: "anthropic",
  name: "Anthropic",
  website: "https://www.anthropic.com",
  employerGroup: null,
  categories: [],
  priority: "primary" as const,
  whyTarget: "Named by Alex.",
  focus: "Not researched.",
  nextAction: "Find a person.",
  lastVerifiedAt: null,
  excluded: false,
  relatedCompanyIds: [],
  sources: [],
} satisfies Company;

describe("identity", () => {
  it("folds www hosts together", () => {
    expect(websiteHost("https://www.anthropic.com/careers")).toBe("anthropic.com");
    expect(companyKey({ name: "Other", website: "https://anthropic.com" })).toBe(
      companyKey({ name: "Anthropic", website: "https://www.anthropic.com/jobs" }),
    );
  });

  it("accepts a personal LinkedIn URL and rejects a company page", () => {
    expect(canonicalLinkedIn("https://linkedin.com/in/Ada-Example/?trk=public")).toBe(
      "https://www.linkedin.com/in/ada-example",
    );
    expect(canonicalLinkedIn("https://www.linkedin.com/company/anthropic")).toBeNull();
    expect(canonicalLinkedIn("not a url")).toBeNull();
  });
});

describe("duplicates", () => {
  it("matches an existing company by host", () => {
    const match = findDuplicateCompany([company], {
      name: "Anthropic PBC",
      website: "https://anthropic.com/careers",
    });
    expect(match?.id).toBe("anthropic");
  });

  it("refuses a second person with the same profile URL", () => {
    const existing: Person[] = [
      {
        id: "person-ada",
        name: "Ada Example",
        title: null,
        companyId: "anthropic",
        linkedinUrl: "https://www.linkedin.com/in/ada-example",
        relevance: "Leads commercial hiring.",
        stage: "identified",
        relationshipStrength: "none",
        connectionStatus: "not_contacted",
        nextFollowUp: null,
        createdAt: "2026-12-06T00:00:00.000Z",
        sources: [],
      },
    ];
    const result = buildPerson(
      {
        name: "Ada Example",
        title: "Recruiter",
        companyId: "anthropic",
        linkedinUrl: "https://www.linkedin.com/in/ada-example/",
        relevance: "Same profile already stored under another spelling.",
        stage: "identified",
      },
      existing,
      [company],
      new Date("2026-12-06T18:00:00.000Z"),
    );
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.duplicateId).toBe("person-ada");
  });

  it("does not allow a new record to claim a conversation already happened", () => {
    const result = buildPerson(
      {
        name: "Ada Example",
        title: "",
        companyId: "anthropic",
        linkedinUrl: "",
        relevance: "Named on the company's leadership page.",
        stage: "contacted",
      },
      [],
      [company],
      new Date("2026-12-06T18:00:00.000Z"),
    );
    expect(result.ok).toBe(false);
  });

  it("stores a specific person as not contacted", () => {
    const result = buildPerson(
      {
        name: "Ada Example",
        title: "VP Sales",
        companyId: "anthropic",
        linkedinUrl: "https://www.linkedin.com/in/ada-example",
        relevance: "Named as sales leader on a public page.",
        stage: "researched",
      },
      [],
      [company],
      new Date("2026-12-06T18:00:00.000Z"),
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.person.connectionStatus).toBe("not_contacted");
      expect(result.person.stage).toBe("researched");
      expect(result.person.sources[0]?.confidence).toBe("user_stated");
    }
  });
});
