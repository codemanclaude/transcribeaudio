import Link from "next/link";
import { Card, PageTitle } from "@/components/bits";
import { buildBriefing } from "@/lib/briefing";
import { formatChicago } from "@/lib/format";
import { loadActivity, loadCompanies, loadPeople, projectRoot } from "@/lib/store";

export default function BriefingPage() {
  const root = projectRoot();
  const briefing = buildBriefing({
    companies: loadCompanies(root),
    people: loadPeople(root),
    activity: loadActivity(root),
    now: new Date(),
  });
  return (
    <main className="space-y-6">
      <PageTitle
        eyebrow="Daily briefing"
        title="Today’s operating picture"
        lede={briefing.headline}
      />
      <p className="text-sm text-muted">Generated {formatChicago(briefing.generatedAt)} from local records.</p>
      <Card>
        <h2 className="text-base font-semibold">Top opportunities</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          None ranked. Openings are not on file, and earning potential is not inferred from a company’s reputation.
        </p>
      </Card>
      <Card>
        <h2 className="text-base font-semibold">Companies on the initial list ({briefing.pursue.length})</h2>
        <ul className="mt-3 columns-1 text-sm sm:columns-2">
          {briefing.pursue.map((company) => (
            <li key={company.id} className="mb-1">
              <Link className="text-accent underline" href={`/companies/${company.id}`}>
                {company.name}
              </Link>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <h2 className="text-base font-semibold">Responses and approvals</h2>
        <p className="mt-2 text-sm text-muted">No replies to review. No approvals pending. No interviews scheduled.</p>
      </Card>
      <Card>
        <h2 className="text-base font-semibold">Next actions</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
          {briefing.nextActions.map((action) => (
            <li key={action}>{action}</li>
          ))}
        </ol>
      </Card>
    </main>
  );
}
