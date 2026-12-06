import { Card, PageTitle } from "@/components/bits";
import { AUTONOMY } from "@/lib/policy";
import { SCORE_CATEGORY_LABELS, SCORE_CATEGORY_ORDER } from "@/lib/scoring";
import { loadWeights, projectRoot } from "@/lib/store";

const GROUPS: { key: keyof typeof AUTONOMY; title: string }[] = [
  { key: "autonomous", title: "Autonomous" },
  { key: "review", title: "Needs review" },
  { key: "explicitApproval", title: "Needs explicit approval" },
  { key: "personal", title: "Alex does this" },
  { key: "restricted", title: "Restricted" },
];

export default function SettingsPage() {
  const weights = loadWeights(projectRoot());
  return (
    <main className="space-y-6">
      <PageTitle
        eyebrow="Settings"
        title="Weights and autonomy"
        lede="Weights are the starting point from the brief and must sum to 100. A category with no evidence is skipped. The record stays unranked until known categories cover at least half the weight."
      />
      <Card>
        <h2 className="text-base font-semibold">Opportunity score weights</h2>
        <ul className="mt-4 space-y-3">
          {SCORE_CATEGORY_ORDER.map((key) => (
            <li key={key}>
              <div className="flex items-baseline justify-between text-sm">
                <span>{SCORE_CATEGORY_LABELS[key]}</span>
                <span className="font-medium">{weights[key]}%</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-paper">
                <div className="h-2 rounded-full bg-accent" style={{ width: `${weights[key]}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          Change weights in data/scoring.config.json. A public listing is not its own category and does not add
          points.
        </p>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        {GROUPS.map((group) => (
          <Card key={group.key}>
            <h2 className="text-base font-semibold">{group.title}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              {AUTONOMY[group.key].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </main>
  );
}
