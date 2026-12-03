import type { Metadata } from "next";
import Placeholder from "@/components/Placeholder";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Placeholder
      eyebrow="Contact"
      title="Let's build something."
      note={`The full contact page — with a working form — lands in Phase 2. In the meantime: ${site.contact.email}.`}
    />
  );
}
