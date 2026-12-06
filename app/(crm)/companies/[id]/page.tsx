import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, ConfidenceMark, Notice, PageTitle } from "@/components/bits";
import { setNextAction } from "@/lib/actions";
import { formatChicago, hostLabel } from "@/lib/format";
import { loadCompanies, projectRoot } from "@/lib/store";

export default async function CompanyDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const companies = loadCompanies(projectRoot());
  const company = companies.find((item) => item.id === id);
  if (!company) notFound();
  const related = companies.filter((item) => company.relatedCompanyIds.includes(item.id));
  const saved = query.saved === "1";
  const invalid = query.error === "invalid";

  return (
    <main className="space-y-6">
      <PageTitle
        eyebrow="Company"
        title={company.name}
        lede={company.whyTarget}
      />
      <p className="text-sm">
        <Link className="text-accent underline" href="/companies">
          All companies
        </Link>
      </p>
      {saved ? <Notice tone="ok">Next action saved on this machine. Nobody was contacted.</Notice> : null}
      {invalid ? <Notice tone="warn">Write a next action between 3 and 500 characters.</Notice> : null}
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Card>
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">Website</dt>
              <dd>
                <a className="text-accent underline" href={company.website}>
                  {hostLabel(company.website)}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Last verified</dt>
              <dd>{formatChicago(company.lastVerifiedAt)}</dd>
            </div>
            <div>
              <dt className="text-muted">Employer group</dt>
              <dd>{company.employerGroup ?? "Standalone record"}</dd>
            </div>
            <div>
              <dt className="text-muted">Priority</dt>
              <dd className="capitalize">{company.priority}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted">Focus</dt>
              <dd className="mt-1 leading-relaxed">{company.focus}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted">Compensation intelligence</dt>
              <dd className="mt-1 leading-relaxed">
                None on file. Advertised pay, if it appears later, stays labeled as advertised until a realistic
                range is sourced.
              </dd>
            </div>
          </dl>
          <h2 className="mt-6 text-base font-semibold">Filing labels</h2>
          <ul className="mt-2 space-y-2 text-sm">
            {company.categories.map((category) => (
              <li key={category.id} className="flex flex-wrap items-center gap-2">
                <span className="font-medium">{category.id}</span>
                <ConfidenceMark value={category.confidence} />
                <span className="text-muted">{category.note}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-6 text-base font-semibold">Sources</h2>
          <ul className="mt-2 space-y-2 text-sm">
            {company.sources.map((source) => (
              <li key={source.label} className="flex flex-wrap items-center gap-2">
                <span>{source.label}</span>
                <ConfidenceMark value={source.confidence} />
              </li>
            ))}
          </ul>
          {related.length > 0 ? (
            <>
              <h2 className="mt-6 text-base font-semibold">Related records</h2>
              <ul className="mt-2 text-sm">
                {related.map((item) => (
                  <li key={item.id}>
                    <Link className="text-accent underline" href={`/companies/${item.id}`}>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </Card>
        <Card>
          <h2 className="text-base font-semibold">Next action</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{company.nextAction}</p>
          <form action={setNextAction} className="mt-4 space-y-3">
            <input type="hidden" name="companyId" value={company.id} />
            <label className="block text-sm font-medium" htmlFor="nextAction">
              Replace the next action
            </label>
            <textarea
              id="nextAction"
              name="nextAction"
              required
              minLength={3}
              maxLength={500}
              rows={5}
              defaultValue={company.nextAction}
              className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm"
            />
            <p className="text-xs text-muted">Saving a note does not visit the site or contact anyone.</p>
            <button type="submit" className="rounded-md bg-accent px-3 py-2 text-sm font-medium text-white">
              Save next action
            </button>
          </form>
        </Card>
      </div>
      <Card>
        <h2 className="text-base font-semibold">Relationship map</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          No decision-makers, recruiters, or introducers are recorded for {company.name}. Add a person from the
          People page after a public source names them. Do not create a placeholder called Hiring Manager.
        </p>
      </Card>
    </main>
  );
}
