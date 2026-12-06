import fs from "node:fs";
import path from "node:path";
import type {
  Activity,
  Company,
  CompanyPatch,
  Person,
  ResearchLane,
  RuntimeState,
  ScoreWeights,
} from "@/lib/types";
import profileJson from "@/data/profile.json";

const EMPTY_RUNTIME: RuntimeState = {
  companyPatches: {},
  people: [],
  activity: [],
};

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, "utf8")) as T;
}

export function dataFile(root: string, name: string): string {
  return path.join(root, "data", name);
}

export function runtimeFile(root: string): string {
  return path.join(root, "data", "runtime", "state.json");
}

export function loadRuntime(root: string): RuntimeState {
  const file = runtimeFile(root);
  if (!fs.existsSync(file)) return structuredClone(EMPTY_RUNTIME);
  const parsed = readJson<Partial<RuntimeState>>(file);
  return {
    companyPatches: parsed.companyPatches ?? {},
    people: parsed.people ?? [],
    activity: parsed.activity ?? [],
  };
}

export function saveRuntime(root: string, state: RuntimeState): void {
  const file = runtimeFile(root);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temporary = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(temporary, JSON.stringify(state, null, 2) + "\n");
  fs.renameSync(temporary, file);
}

export function loadCompanies(root: string): Company[] {
  const seed = readJson<Company[]>(dataFile(root, "companies.seed.json"));
  const runtime = loadRuntime(root);
  return seed.map((company) => applyCompanyPatch(company, runtime.companyPatches[company.id]));
}

export function applyCompanyPatch(company: Company, patch: CompanyPatch | undefined): Company {
  if (!patch) return company;
  return {
    ...company,
    nextAction: patch.nextAction ?? company.nextAction,
  };
}

export function loadPeople(root: string): Person[] {
  const seed = readJson<Person[]>(dataFile(root, "people.seed.json"));
  const runtime = loadRuntime(root);
  return [...seed, ...runtime.people];
}

export function loadActivity(root: string): Activity[] {
  const seed = readJson<Activity[]>(dataFile(root, "activity.seed.json"));
  const runtime = loadRuntime(root);
  return [...seed, ...runtime.activity];
}

export function loadLanes(root: string): ResearchLane[] {
  return readJson<ResearchLane[]>(dataFile(root, "lanes.json"));
}

export function loadWeights(root: string): ScoreWeights {
  return readJson<ScoreWeights>(dataFile(root, "scoring.config.json"));
}

export function loadProfile(): typeof profileJson {
  return profileJson;
}

export function projectRoot(): string {
  return process.cwd();
}
