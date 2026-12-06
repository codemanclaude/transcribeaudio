export function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLocaleLowerCase();
}

export function websiteHost(website: string): string {
  try {
    const url = new URL(website.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return url.hostname.replace(/^www\./i, "").toLocaleLowerCase();
  } catch {
    return "";
  }
}

export function companyKey(company: { name: string; website: string }): string {
  const host = websiteHost(company.website);
  if (host) return `host:${host}`;
  return `name:${normalizeName(company.name)}`;
}

/** Canonical /in/ profile URL, or null when the value is not a personal LinkedIn URL. */
export function canonicalLinkedIn(input: string | null | undefined): string | null {
  if (!input || !input.trim()) return null;
  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    return null;
  }
  if (!/^(www\.)?linkedin\.com$/i.test(url.hostname)) return null;
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts[0] !== "in" || !parts[1]) return null;
  const slug = parts[1].replace(/[^a-zA-Z0-9-]/g, "");
  if (slug.length < 2) return null;
  return `https://www.linkedin.com/in/${slug.toLowerCase()}`;
}

export function personKey(person: {
  name: string;
  companyId?: string | null;
  linkedinUrl?: string | null;
}): string {
  const linkedin = canonicalLinkedIn(person.linkedinUrl);
  if (linkedin) return `li:${linkedin}`;
  return `name:${normalizeName(person.name)}|co:${person.companyId ?? ""}`;
}

export function findDuplicate<T>(items: T[], keyOf: (item: T) => string, candidateKey: string): T | undefined {
  return items.find((item) => keyOf(item) === candidateKey);
}
