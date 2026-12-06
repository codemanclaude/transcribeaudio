import { describe, expect, it } from "vitest";
import { ScoreInputError, scoreOpportunity } from "@/lib/scoring";
import type { CategoryInput, ScoreCategoryKey, ScoreWeights } from "@/lib/types";
import weightsFile from "@/data/scoring.config.json";

const weights = weightsFile as ScoreWeights;

function categories(overrides: Partial<Record<ScoreCategoryKey, number | null>> = {}): CategoryInput[] {
  const keys: ScoreCategoryKey[] = [
    "compensation",
    "companyQuality",
    "experienceFit",
    "relationshipAccess",
    "interviewLikelihood",
    "advancement",
    "location",
  ];
  return keys.map((key) => {
    const value = overrides[key] === undefined ? null : overrides[key]!;
    return {
      key,
      value,
      explanation: value === null ? "" : "Sourced example used only inside this test.",
    };
  });
}

describe("scoreOpportunity", () => {
  it("accepts the configured weights and withholds a score when nothing is known", () => {
    const result = scoreOpportunity(weights, categories());
    expect(result.score).toBeNull();
    expect(result.band).toBe("unranked");
    expect(result.coverage).toBe(0);
    expect(result.missing).toHaveLength(7);
  });

  it("does not rank a high score that rests on too little evidence", () => {
    const result = scoreOpportunity(weights, categories({ compensation: 90 }));
    expect(result.score).toBe(90);
    expect(result.coverage).toBe(0.3);
    expect(result.band).toBe("unranked");
  });

  it("ranks only once at least half the weight has evidence", () => {
    const result = scoreOpportunity(
      weights,
      categories({
        compensation: 80,
        companyQuality: 70,
        experienceFit: 60,
        relationshipAccess: 50,
      }),
    );
    expect(result.coverage).toBe(0.75);
    expect(result.score).toBe(68);
    expect(result.band).toBe("possible");
  });

  it("scores a fully evidenced record without giving a listing its own bonus", () => {
    const filled = categories({
      compensation: 80,
      companyQuality: 80,
      experienceFit: 80,
      relationshipAccess: 80,
      interviewLikelihood: 80,
      advancement: 80,
      location: 80,
    });
    const again = scoreOpportunity(weights, filled);
    expect(again.score).toBe(80);
    expect(again.band).toBe("strong");
    expect(scoreOpportunity(weights, filled).score).toBe(again.score);
  });

  it("rejects weights that do not sum to 100", () => {
    expect(() => scoreOpportunity({ ...weights, compensation: 31 }, categories())).toThrow(ScoreInputError);
  });

  it("rejects a counted category that does not explain its evidence", () => {
    const input = categories({ location: 40 });
    input.find((category) => category.key === "location")!.explanation = "short";
    expect(() => scoreOpportunity(weights, input)).toThrow(/explanation/i);
  });
});
