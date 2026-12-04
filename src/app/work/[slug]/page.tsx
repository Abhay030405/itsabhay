import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/work/case-study";
import { getNeighbours, getProject, projects } from "@/data/projects";
import "@/styles/work.css";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Case study not found" };
  return { title: `${p.name} — case study`, description: `${p.oneliner} ${p.result}`, alternates: { canonical: `/work/${slug}` } };
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const { prev, next } = getNeighbours(p.id);
  return <CaseStudy p={p} prev={prev} next={next} />;
}
