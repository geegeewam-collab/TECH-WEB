import type { Metadata } from "next";
import Placeholder from "@/components/Placeholder";
import { projects } from "@/content/work";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project ? project.name : "Case study" };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  return (
    <Placeholder
      eyebrow="Case study"
      title={project ? project.name : "Case study"}
      note={
        project
          ? `${project.outcome} — the full case study is coming in Phase 2.`
          : "This case study is coming in Phase 2."
      }
    />
  );
}
