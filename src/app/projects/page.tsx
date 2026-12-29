import SystemSevenDesktop from "@/components/SystemSevenDesktop";
import { projects, retiredProjectSlugs, ultraConvertUrl } from "@/data/projects";
import { routeAlternates } from "@/lib/routeMetadata";
import type { Metadata } from "next";
import { permanentRedirect, redirect } from "next/navigation";

type ProjectSearchParams = Promise<{ project?: string | string[]; view?: string | string[]; artifact?: string | string[] }>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: ProjectSearchParams;
}): Promise<Metadata> {
  const { project: projectParam } = await searchParams;
  const slug = typeof projectParam === "string" ? projectParam : undefined;
  const project = projects.find((item) => item.slug === slug);
  const title = project ? `${project.title} — Project Archive` : "Project Archive";
  const description = project?.summary
    ?? "Explore my products, applied AI research, machine-learning experiments and systems through public demos, case studies and clearly marked private work.";
  const canonical = project ? `/projects?project=${encodeURIComponent(project.slug)}` : "/projects";

  return {
    title,
    description,
    alternates: routeAlternates(canonical),
    openGraph: { title, description, type: "website", url: canonical },
    twitter: { card: "summary", title, description },
  };
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: ProjectSearchParams;
}) {
  const { project, view, artifact } = await searchParams;
  if (project === "ultra-convert" && view === "demo") redirect(ultraConvertUrl);
  const initialProjectSlug = typeof project === "string" ? project : undefined;
  if (initialProjectSlug && Object.hasOwn(retiredProjectSlugs, initialProjectSlug)) {
    const replacement = retiredProjectSlugs[initialProjectSlug];
    permanentRedirect(replacement ? `/projects?project=${replacement}` : "/projects");
  }
  return <SystemSevenDesktop initialApp="projects" initialProjectSlug={initialProjectSlug} initialProjectDemo={view === "demo"} initialProjectArtifact={view === "pdf" && typeof artifact === "string" ? artifact : undefined} skipBoot />;
}
