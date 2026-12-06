import Link from "next/link";
import { Card, PageTitle } from "@/components/bits";
import { formatChicago, hostLabel } from "@/lib/format";
import { loadCompanies, projectRoot } from "@/lib/store";

export default function CompaniesPage() {
  const companies = loadCompanies(projectRoot()).slice().sort((a, b) => a.name.localeCompare(b.name));
  return (
    <main className="space-y-6">
      <PageTitle
        eyebrow="Target companies"
        title={`${companies.length} companies to investigate`}
        lede="These are the companies Alex named on December 6, 2026. A row is a research target. It is not an opening, a fit judgment, or a compensation estimate."
      />
      <Card className="overflow-x-auto p-0">
        <table className="w-full min-w-[720px] text-left text-sm">
          <caption className="sr-only">Initial company watchlist</caption>
          <thead className="border-b border-line text-xs tracking-wide text-muted uppercase">
            <tr>
              <th className="px-4 py-3 font-medium">Company</th>
              <th className="px-4 py-3 font-medium">Filing label</th>
              <th className="px-4 py-3 font-medium">Verified</th>
              <th className="px-4 py-3 font-medium">Next action</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((company) => (
              <tr key={company.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3 align-top">
                  <Link className="font-medium text-accent underline" href={`/companies/${company.id}`}>
                    {company.name}
                  </Link>
                  <div className="text-muted">{hostLabel(company.website)}</div>
                </td>
                <td className="px-4 py-3 align-top text-muted">
                  {company.categories.map((category) => category.id).join(", ")}
                </td>
                <td className="px-4 py-3 align-top">{formatChicago(company.lastVerifiedAt)}</td>
                <td className="px-4 py-3 align-top text-muted">{company.nextAction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </main>
  );
}
