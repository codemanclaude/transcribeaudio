import type {
  CategoryInput,
  RankBand,
  ScoreCategoryKey,
  ScoreResult,
  ScoreWeights,
} from "@/lib/types";

export const SCORE_CATEGORY_ORDER: ScoreCategoryKey[] = [
  "compensation",
  "companyQuality",
  "experienceFit",
  "relationshipAccess",
  "interviewLikelihood",
  "advancement",
  "location",
];

export const SCORE_CATEGORY_LABELS: Record<ScoreCategoryKey, string> = {
  compensation: "Compensation potential",
  companyQuality: "Company and product quality",
  experienceFit: "Fit with experience",
  relationshipAccess: "Relationship and networking access",
  interviewLikelihood: "Likelihood of securing an interview",
  advancement: "Long-term advancement",
  location: "Geographic or remote-work compatibility",
};

const COVERAGE_REQUIRED_TO_RANK = 0.5;

export class ScoreInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ScoreInputError";
  }
}

function assertWeights(weights: ScoreWeights): void {
  let sum = 0;
  for (const key of SCORE_CATEGORY_ORDER) {
    const weight = weights[key];
    if (typeof weight !== "number" || !Number.isFinite(weight) || weight < 0) {
      throw new ScoreInputError(`Weight for ${key} must be a non-negative number.`);
    }
    sum += weight;
  }
  if (Math.abs(sum - 100) > 0.001) {
    throw new ScoreInputError(`Score weights must sum to 100. They sum to ${sum}.`);
  }
}

function byKey(categories: CategoryInput[]): Map<ScoreCategoryKey, CategoryInput> {
  const map = new Map<ScoreCategoryKey, CategoryInput>();
  for (const category of categories) {
    if (map.has(category.key)) {
      throw new ScoreInputError(`Duplicate score category: ${category.key}.`);
    }
    map.set(category.key, category);
  }
  for (const key of SCORE_CATEGORY_ORDER) {
    if (!map.has(key)) {
      throw new ScoreInputError(`Missing score category: ${key}. Use null when evidence is absent.`);
    }
  }
  return map;
}

/**
 * Score only categories that have evidence.
 * A job listing is not an input. Missing evidence is omitted, never filled
 * with a midpoint, and a thin evidence set stays unranked.
 */
export function scoreOpportunity(
  weights: ScoreWeights,
  categories: CategoryInput[],
): ScoreResult {
  assertWeights(weights);
  const map = byKey(categories);
  const used: ScoreCategoryKey[] = [];
  const missing: ScoreCategoryKey[] = [];
  let weighted = 0;
  let weightUsed = 0;

  for (const key of SCORE_CATEGORY_ORDER) {
    const category = map.get(key)!;
    if (category.value === null) {
      missing.push(key);
      continue;
    }
    if (
      typeof category.value !== "number" ||
      !Number.isInteger(category.value) ||
      category.value < 0 ||
      category.value > 100
    ) {
      throw new ScoreInputError(`${key} must be an integer from 0 to 100, or null.`);
    }
    if (category.explanation.trim().length < 8) {
      throw new ScoreInputError(`${key} needs an explanation of the evidence before it can count.`);
    }
    used.push(key);
    weighted += category.value * weights[key];
    weightUsed += weights[key];
  }

  if (weightUsed === 0) {
    return {
      score: null,
      coverage: 0,
      band: "unranked",
      used,
      missing,
      summary:
        "No score. None of the seven categories has evidence, so this record is not ranked.",
    };
  }

  const coverage = weightUsed / 100;
  const score = Math.round(weighted / weightUsed);
  const band = rankBand(score, coverage);
  const coveragePct = Math.round(coverage * 100);
  const summary =
    band === "unranked"
      ? `Partial calculation ${score}, from ${used.length} of 7 categories (${coveragePct}% of the weight). Coverage is below 50%, so this stays unranked.`
      : `Score ${score} (${band}), from ${used.length} of 7 categories covering ${coveragePct}% of the weight. Missing categories were left out.`;

  return { score, coverage, band, used, missing, summary };
}

export function rankBand(score: number, coverage: number): RankBand {
  if (coverage < COVERAGE_REQUIRED_TO_RANK) return "unranked";
  if (score >= 75) return "strong";
  if (score >= 55) return "possible";
  return "low";
}
