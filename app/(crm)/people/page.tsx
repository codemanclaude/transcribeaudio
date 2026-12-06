import { Card, Notice, PageTitle } from "@/components/bits";
import { addPerson } from "@/lib/actions";
import { STAGE_LABELS } from "@/lib/types";
import { formatChicago } from "@/lib/format";
import { loadCompanies, loadPeople, projectRoot } from "@/lib/store";

function one(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function PeoplePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const root = projectRoot();
  const companies = loadCompanies(root).slice().sort((a, b) => a.name.localeCompare(b.name));
  const people = loadPeople(root).slice().sort((a, b) => a.name.localeCompare(b.name));
  const error = one(query.error);
  const added = one(query.added);
  const addedPerson = people.find((person) => person.id === added);

  return (
    <main className="space-y-6">
      <PageTitle
        eyebrow="People and relationships"
        title="Named people only"
        lede="A contact needs a name and a reason. New records stay at Identified or Researched because this form cannot send a message or mark someone as contacted."
      />
      {error ? <Notice tone="warn">{error}</Notice> : null}
      {addedPerson ? (
        <Notice tone="ok">{addedPerson.name} is on file. Connection status is not contacted.</Notice>
      ) : null}
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <Card>
          <h2 className="text-base font-semibold">Add a person</h2>
          <form action={addPerson} className="mt-4 space-y-3 text-sm">
            <label className="block font-medium" htmlFor="name">
              Name
            </label>
            <input id="name" name="name" required className="w-full rounded-md border border-line bg-paper px-3 py-2" />
            <label className="block font-medium" htmlFor="title">
              Current title, if a source states it
            </label>
            <input id="title" name="title" className="w-full rounded-md border border-line bg-paper px-3 py-2" />
            <label className="block font-medium" htmlFor="companyId">
              Company
            </label>
            <select id="companyId" name="companyId" className="w-full rounded-md border border-line bg-paper px-3 py-2">
              <option value="">Not tied to the watchlist yet</option>
              {companies.map((company) => (
                <option key={company.id} value={company.id}>
                  {company.name}
                </option>
              ))}
            </select>
            <label className="block font-medium" htmlFor="linkedinUrl">
              LinkedIn profile URL
            </label>
            <input
              id="linkedinUrl"
              name="linkedinUrl"
              placeholder="https://www.linkedin.com/in/…"
              className="w-full rounded-md border border-line bg-paper px-3 py-2"
            />
            <label className="block font-medium" htmlFor="relevance">
              Why this person matters
            </label>
            <textarea
              id="relevance"
              name="relevance"
              required
              minLength={12}
              maxLength={600}
              rows={4}
              className="w-full rounded-md border border-line bg-paper px-3 py-2"
            />
            <label className="block font-medium" htmlFor="stage">
              Stage
            </label>
            <select id="stage" name="stage" defaultValue="identified" className="w-full rounded-md border border-line bg-paper px-3 py-2">
              <option value="identified">Identified</option>
              <option value="researched">Researched</option>
            </select>
            <button type="submit" className="rounded-md bg-accent px-3 py-2 font-medium text-white">
              Save person
            </button>
          </form>
        </Card>
        <Card>
          <h2 className="text-base font-semibold">On file ({people.length})</h2>
          {people.length === 0 ? (
            <p className="mt-3 text-sm leading-relaxed text-muted">
              No people yet. That is intentional. The August project’s contacts were not migrated, and this run did
              not invent executives.
            </p>
          ) : (
            <ul className="mt-3 space-y-4 text-sm">
              {people.map((person) => {
                const company = companies.find((item) => item.id === person.companyId);
                return (
                  <li key={person.id} className="border-b border-line pb-3 last:border-0">
                    <p className="font-medium">{person.name}</p>
                    <p className="text-muted">
                      {[person.title, company?.name].filter(Boolean).join(" · ") || "No company tied yet"}
                    </p>
                    <p className="mt-1">{person.relevance}</p>
                    <p className="mt-1 text-muted">
                      {STAGE_LABELS[person.stage]} · {person.connectionStatus.replaceAll("_", " ")} · added{" "}
                      {formatChicago(person.createdAt)}
                    </p>
                    {person.linkedinUrl ? (
                      <a className="text-accent underline" href={person.linkedinUrl}>
                        LinkedIn profile
                      </a>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>
    </main>
  );
}
