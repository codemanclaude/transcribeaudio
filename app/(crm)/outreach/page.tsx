import { Card, PageTitle } from "@/components/bits";

const REQUIRED = [
  "The specific person, not a role bucket.",
  "Why this conversation is reasonable for them.",
  "A draft in Alex's voice, without a quota claim or an invented project.",
  "Status stays prepared until Alex approves a send. This screen cannot send.",
];

export default function OutreachPage() {
  return (
    <main className="space-y-6">
      <PageTitle
        eyebrow="Outreach queue"
        title="Nothing is waiting to send"
        lede="Outreach is prepared one person at a time, after there is a reason to talk. Asking whether someone is hiring is not a default. A response that turns into a real conversation comes back to Alex."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-semibold">Queue</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Zero drafts. Zero sent messages. There is no send button in this version, on purpose.
          </p>
        </Card>
        <Card>
          <h2 className="text-base font-semibold">A draft has to include</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {REQUIRED.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      </div>
    </main>
  );
}
