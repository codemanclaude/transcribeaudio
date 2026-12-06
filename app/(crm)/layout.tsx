import type { ReactNode } from "react";
import { Shell } from "@/components/shell";

export const dynamic = "force-dynamic";

export default function CrmLayout({ children }: { children: ReactNode }) {
  return <Shell>{children}</Shell>;
}
