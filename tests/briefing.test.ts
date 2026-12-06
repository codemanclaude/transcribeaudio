import { describe, expect, it } from "vitest";
import { buildBriefing } from "@/lib/briefing";
import type { Company } from "@/lib/types";

const company: Company = {
  id: "anthropic",
  name: "Anthropic",
  website: "https://www.anthropic.com",
  employerGroup: null,
  categories: [],
  priority: "primary",
  whyTarget: "Named by Alex.",
  focus: "Not researched.",
  nextAction: "Find a person.",
  lastVerifiedAt: null,
  excluded: false,
  relatedCompanyIds: [],
  sources: [],
};

describe("buildBriefing", () => {
  it("does not invent a person to talk to when the records are empty", () => {
    const briefing = buildBriefing({
      companies: [company],
      people: [],
      activity: [],
      now: new Date("2026-12-06T18:00:00.000Z"),
    });
    expect(briefing.talkTo).toEqual([]);
    expect(briefing.approvals).toEqual([]);
    expect(briefing.headline).toMatch(/No conversations yet/);
    expect(briefing.nextActions.join(" ")).toMatch(/empty on purpose/i);
    expect(briefing.progress.every((stage) => stage.count === 0)).toBe(true);
  });
});
