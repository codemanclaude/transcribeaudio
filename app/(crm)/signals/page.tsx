import { Card, PageTitle } from "@/components/bits";
import { SIGNAL_TYPES } from "@/lib/signals";
import { loadLanes, projectRoot } from "@/lib/store";

export default function SignalsPage() {
  const lanes = loadLanes(projectRoot());
  return (
    <main className="space-y-6">
      <PageTitle
        eyebrow="Hiring signals"
        title="No signals recorded"
        lede="The list below is the vocabulary for future research. It is not a claim that any company is about to hire. An inferred signal never gets stored as a verified opening."
      />
      <Card className="overflow-x-auto p-0">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">Signal types and the evidence each one requires</caption>
          <thead className="border-b border-line text-xs tracking-wide text-muted uppercase">
            <tr>
              <th className="px-4 py-3 font-medium">Signal</th>
              <th className="px-4 py-3 font-medium">What a record must contain</th>
            </tr>
          </thead>
          <tbody>
            {SIGNAL_TYPES.map((signal) => (
              <tr key={signal.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3 align-top font-medium">{signal.label}</td>
                <td className="px-4 py-3 align-top text-muted">{signal.howToRecord}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card>
        <h2 className="text-base font-semibold">Research lanes</h2>
        <ul className="mt-3 space-y-3 text-sm">
          {lanes.map((lane) => (
            <li key={lane.id}>
              <p className="font-medium">
                {lane.name}{" "}
                <span className="font-normal text-muted">({lane.status})</span>
              </p>
              <p className="text-muted">{lane.note}</p>
            </li>
          ))}
        </ul>
      </Card>
    </main>
  );
}
