import { Card, PageTitle } from "@/components/bits";
import { RELATIONSHIP_STAGES, STAGE_INTENT, STAGE_LABELS } from "@/lib/types";
import { loadPeople, projectRoot } from "@/lib/store";

export default function PipelinePage() {
  const people = loadPeople(projectRoot());
  return (
    <main className="space-y-6">
      <PageTitle
        eyebrow="Opportunity pipeline"
        title="Relationship stages, not application status"
        lede="A relationship can stay useful without becoming a job. Later stages are empty until something actually happens. Preparing a draft is not the same as contacting someone."
      />
      <div className="flex gap-3 overflow-x-auto pb-2">
        {RELATIONSHIP_STAGES.map((stage) => {
          const inStage = people.filter((person) => person.stage === stage);
          return (
            <Card key={stage} className="w-64 shrink-0">
              <h2 className="text-sm font-semibold">{STAGE_LABELS[stage]}</h2>
              <p className="mt-1 text-2xl font-semibold">{inStage.length}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">{STAGE_INTENT[stage]}</p>
              <ul className="mt-3 space-y-1 text-sm">
                {inStage.map((person) => (
                  <li key={person.id}>{person.name}</li>
                ))}
              </ul>
            </Card>
          );
        })}
      </div>
    </main>
  );
}
