import Link from "next/link";
import { Card, PageTitle } from "@/components/bits";
import { buildBriefing } from "@/lib/briefing";
import { ATTENTION } from "@/lib/policy";
import { loadActivity, loadCompanies, loadPeople, projectRoot } from "@/lib/store";

export default function CommandPage() {
  const root = projectRoot();
  const companies = loadCompanies(root);
  const people = loadPeople(root);
  const activity = loadActivity(root);
  const briefing = buildBriefing({ companies, people, activity, now: new Date() });
  const relationships = people.length;
  const verifiedCompanies = companies.filter((company) => company.lastVerifiedAt).length;

  return (
    <main className="space-y-8">
      <PageTitle
        eyebrow="Command center"
        title="Who needs you, and what is still unknown"
        lede={briefing.headline}
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-muted">People who need a conversation</p>
          <p className="mt-1 text-3xl font-semibold">{briefing.talkTo.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Watchlist companies verified</p>
          <p className="mt-1 text-3xl font-semibold">
            {verifiedCompanies}
            <span className="text-lg font-normal text-muted"> / {companies.length}</span>
          </p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Relationships on file</p>
          <p className="mt-1 text-3xl font-semibold">{relationships}</p>
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold">Talk to</h2>
          {briefing.talkTo.length === 0 ? (
            <p className="mt-2 text-sm leading-relaxed text-muted">
              No one is in a live conversation. The agent should not draft “are you hiring?” notes to fill this
              space. The first work is naming real people at the watchlist companies.
            </p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {briefing.talkTo.map((person) => (
                <li key={person.id}>
                  <Link className="font-medium text-accent underline" href="/people">
                    {person.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <h2 className="text-lg font-semibold">Highest earning potential</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Nothing is ranked. A score needs evidence in at least half of the weighted categories, and a public
            job listing does not create a score by itself. Compensation targets stay preferences until a real
            range is sourced.
          </p>
        </Card>
      </div>
      <Card>
        <h2 className="text-lg font-semibold">Needs Alex</h2>
        <ul className="mt-3 space-y-3">
          {ATTENTION.filter((item) => item.owner === "alex").map((item) => (
            <li key={item.id}>
              <p className="font-medium">{item.title}</p>
              <p className="text-sm leading-relaxed text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
      </Card>
      <Card>
        <h2 className="text-lg font-semibold">Recommended next actions</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
          {briefing.nextActions.map((action) => (
            <li key={action}>{action}</li>
          ))}
        </ol>
        <p className="mt-4 text-sm">
          <Link className="text-accent underline" href="/companies">
            Open the watchlist
          </Link>
          <span className="text-muted"> · </span>
          <Link className="text-accent underline" href="/briefing">
            Full briefing
          </Link>
        </p>
      </Card>
    </main>
  );
}
