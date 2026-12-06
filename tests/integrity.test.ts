import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { companyKey } from "@/lib/identity";
import { SIGNAL_TYPES } from "@/lib/signals";
import { scoreOpportunity } from "@/lib/scoring";
import type { Activity, Company, Person, ResearchLane, ScoreWeights } from "@/lib/types";

function read<T>(name: string): T {
  return JSON.parse(readFileSync(new URL(`../data/${name}`, import.meta.url), "utf8")) as T;
}

const EXPECTED = [
  "Anthropic",
  "OpenAI",
  "Cursor",
  "xAI",
  "Perplexity",
  "Google DeepMind",
  "Google Cloud",
  "Microsoft",
  "Databricks",
  "Hugging Face",
  "Mistral AI",
  "Cohere",
  "ElevenLabs",
  "Glean",
  "Harvey",
  "Sierra",
  "Replit",
];

describe("seed data", () => {
  const companies = read<Company[]>("companies.seed.json");

  it("contains the named initial list and no extra employers", () => {
    expect(companies.map((company) => company.name).sort()).toEqual([...EXPECTED].sort());
  });

  it("keeps one record per public host and leaves every company unverified", () => {
    const keys = companies.map(companyKey);
    expect(new Set(keys).size).toBe(keys.length);
    for (const company of companies) {
      expect(company.lastVerifiedAt).toBeNull();
      expect(company.website.startsWith("https://")).toBe(true);
      expect(company.sources.some((source) => source.confidence === "user_stated")).toBe(true);
      expect(JSON.stringify(company)).not.toMatch(/\$[0-9]/);
      expect(company.focus.toLowerCase()).not.toMatch(/\b(now hiring|open role|ote)\b/);
    }
  });

  it("links the two Google entry points without merging them", () => {
    const deepmind = companies.find((company) => company.id === "google-deepmind");
    const cloud = companies.find((company) => company.id === "google-cloud");
    expect(deepmind?.employerGroup).toBe("google");
    expect(cloud?.employerGroup).toBe("google");
    expect(deepmind?.relatedCompanyIds).toContain("google-cloud");
    expect(cloud?.relatedCompanyIds).toContain("google-deepmind");
    expect(deepmind?.website).not.toBe(cloud?.website);
  });

  it("starts with no people and a weight file that can score an empty record", () => {
    expect(read<Person[]>("people.seed.json")).toEqual([]);
    const weights = read<ScoreWeights>("scoring.config.json");
    expect(Object.values(weights).reduce((sum, value) => sum + value, 0)).toBe(100);
    const result = scoreOpportunity(
      weights,
      (Object.keys(weights) as (keyof ScoreWeights)[]).map((key) => ({
        key,
        value: null,
        explanation: "",
      })),
    );
    expect(result.band).toBe("unranked");
  });

  it("holds cybersecurity for the Mac audit and does not pretend signals exist", () => {
    const lanes = read<ResearchLane[]>("lanes.json");
    expect(lanes.find((lane) => lane.id === "cybersecurity")?.status).toBe("held");
    const activity = read<Activity[]>("activity.seed.json");
    expect(activity.some((item) => item.status === "blocked")).toBe(true);
    expect(new Set(SIGNAL_TYPES.map((signal) => signal.id)).size).toBe(SIGNAL_TYPES.length);
  });
});
