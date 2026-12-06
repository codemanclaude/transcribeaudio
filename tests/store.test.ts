import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { applyCompanyPatch, loadCompanies, saveRuntime } from "@/lib/store";
import type { Company } from "@/lib/types";

describe("company patches", () => {
  it("overrides the next action without dropping the rest of the record", () => {
    const company: Company = {
      id: "openai",
      name: "OpenAI",
      website: "https://openai.com",
      employerGroup: null,
      categories: [],
      priority: "primary",
      whyTarget: "Named by Alex.",
      focus: "Not researched.",
      nextAction: "Original",
      lastVerifiedAt: null,
      excluded: false,
      relatedCompanyIds: [],
      sources: [],
    };
    const patched = applyCompanyPatch(company, {
      nextAction: "Read the public careers page.",
      updatedAt: "2026-12-06T18:00:00.000Z",
    });
    expect(patched.nextAction).toBe("Read the public careers page.");
    expect(patched.name).toBe("OpenAI");
    expect(patched.lastVerifiedAt).toBeNull();
  });

  it("reads a runtime note from a temporary data directory", () => {
    const root = mkdtempSync(path.join(tmpdir(), "career-agent-"));
    mkdirSync(path.join(root, "data"));
    const seed: Company[] = [
      {
        id: "openai",
        name: "OpenAI",
        website: "https://openai.com",
        employerGroup: null,
        categories: [],
        priority: "primary",
        whyTarget: "Named by Alex.",
        focus: "Not researched.",
        nextAction: "Original",
        lastVerifiedAt: null,
        excluded: false,
        relatedCompanyIds: [],
        sources: [],
      },
    ];
    writeFileSync(path.join(root, "data", "companies.seed.json"), JSON.stringify(seed));
    saveRuntime(root, {
      companyPatches: {
        openai: { nextAction: "Check the leadership page.", updatedAt: "2026-12-06T18:00:00.000Z" },
      },
      people: [],
      activity: [],
    });
    expect(loadCompanies(root)[0]?.nextAction).toBe("Check the leadership page.");
  });
});
