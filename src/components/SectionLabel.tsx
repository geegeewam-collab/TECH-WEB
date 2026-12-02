import type { ReactNode } from "react";

/** Quiet section label — used only where a visitor needs a signpost. */
export default function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="label">{children}</p>;
}
