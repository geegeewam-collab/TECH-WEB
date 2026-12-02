import type { Metadata } from "next";
import Placeholder from "@/components/Placeholder";

export const metadata: Metadata = { title: "Ventures" };

export default function VenturesPage() {
  return (
    <Placeholder
      eyebrow="Ventures"
      title="Some things we keep."
      note="The products we build and run ourselves get their own page in Phase 2."
    />
  );
}
