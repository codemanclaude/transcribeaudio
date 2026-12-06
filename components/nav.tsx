"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Command" },
  { href: "/companies", label: "Companies" },
  { href: "/people", label: "People" },
  { href: "/pipeline", label: "Pipeline" },
  { href: "/signals", label: "Signals" },
  { href: "/outreach", label: "Outreach" },
  { href: "/briefing", label: "Briefing" },
  { href: "/activity", label: "Activity" },
  { href: "/profile", label: "Profile" },
  { href: "/settings", label: "Settings" },
];

function active(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Nav() {
  const pathname = usePathname();
  return (
    <nav aria-label="CareerAgent" className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
      {LINKS.map((link) => {
        const on = active(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={on ? "page" : undefined}
            className={`shrink-0 rounded-md px-3 py-2 text-sm ${
              on ? "bg-accent-soft font-semibold text-accent" : "text-ink hover:bg-white"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
