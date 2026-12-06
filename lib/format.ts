export function formatChicago(iso: string | null | undefined): string {
  if (!iso) return "Not verified";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Not verified";
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
  return `${formatted} CT`;
}

export function hostLabel(website: string): string {
  try {
    return new URL(website).hostname.replace(/^www\./i, "");
  } catch {
    return website;
  }
}
