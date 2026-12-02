import type { Metadata } from "next";
import Placeholder from "@/components/Placeholder";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <Placeholder
      eyebrow="Work"
      title="Proof, not promises."
      note="The full portfolio — with individual case studies — lands in Phase 2."
    />
  );
}
