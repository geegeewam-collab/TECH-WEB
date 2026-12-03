import type { Metadata } from "next";
import Placeholder from "@/components/Placeholder";

export const metadata: Metadata = { title: "Studio" };

export default function StudioPage() {
  return (
    <Placeholder
      eyebrow="The studio"
      title="Built different. Built here."
      note="Who we are and what we do — the full Studio page arrives in Phase 2."
    />
  );
}
