import type { ReactNode } from "react";
import { Nav } from "@/components/nav";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[220px_1fr]">
      <aside className="border-b border-line bg-card px-3 py-4 md:border-b-0 md:border-r md:px-4 md:py-6">
        <p className="px-3 text-xs font-semibold tracking-[0.16em] text-accent uppercase">CareerAgent</p>
        <p className="mt-1 px-3 text-sm text-muted">Relationships before applications</p>
        <div className="mt-4">
          <Nav />
        </div>
      </aside>
      <div className="px-4 py-6 md:px-8 md:py-8">
        <p className="mb-6 max-w-3xl rounded-md border border-warn/30 bg-warn-soft px-3 py-2 text-sm text-warn">
          GitHub repository codemanclaude/transcribeaudio is public. Keep résumé files, employer names, and
          message history out of it until the repository is private. Local notes in data/private and data/runtime
          stay on this machine.
        </p>
        {children}
      </div>
    </div>
  );
}
