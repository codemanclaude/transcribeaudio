import { Card, PageTitle } from "@/components/bits";
import { formatChicago } from "@/lib/format";
import { loadActivity, projectRoot } from "@/lib/store";

export default function ActivityPage() {
  const activity = loadActivity(projectRoot())
    .slice()
    .sort((a, b) => (a.at < b.at ? 1 : -1));
  return (
    <main className="space-y-6">
      <PageTitle
        eyebrow="Agent activity"
        title="What actually happened"
        lede="A prepared note is not a completed outreach. Blocked work stays blocked until the missing source is available. Times are Central."
      />
      <ol className="space-y-3">
        {activity.map((item) => (
          <li key={item.id}>
            <Card>
              <p className="text-xs tracking-wide text-muted uppercase">
                {item.status} · {item.kind} · {formatChicago(item.at)}
              </p>
              <p className="mt-2 text-sm leading-relaxed">{item.summary}</p>
              {item.changed.length > 0 ? (
                <p className="mt-2 text-xs text-muted">Changed: {item.changed.join(", ")}</p>
              ) : null}
              {item.attention ? <p className="mt-2 text-sm text-warn">{item.attention}</p> : null}
              <p className="mt-2 text-xs text-muted">Sources: {item.sources.join("; ")}</p>
            </Card>
          </li>
        ))}
      </ol>
    </main>
  );
}
