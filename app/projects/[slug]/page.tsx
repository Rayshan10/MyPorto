import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/shared/brand-icons";
import { getProjectBySlug, getProjects } from "@/lib/data";
import { SiteHeader } from "@/components/sections/site-header";
import { ProjectCard } from "@/components/shared/project-card";
import { ProjectSlider } from "@/components/shared/project-slider";
import { TechBadge } from "@/components/shared/tech-badge";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Proyek tidak ditemukan" };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

const sections = [
  { key: "problem", index: "01", label: "Masalah" },
  { key: "solution", index: "02", label: "Solusi" },
  { key: "outcome", index: "03", label: "Hasil" },
] as const;

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = (await getProjects())
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <article className="container-page pt-28 pb-10 sm:pt-32 sm:pb-14">
          <Link
            href="/#proyek"
            className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-brand"
          >
            <ArrowLeft className="size-3.5 text-brand" />
            Kembali ke proyek
          </Link>

          <header className="mt-8">
            <div className="flex items-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
              <span className="text-brand">{project.year}</span>
              <span className="h-px w-8 bg-brand/40" aria-hidden />
              <span>{project.role}</span>
            </div>

            <h1 className="display mt-5 max-w-4xl text-4xl text-balance sm:text-6xl lg:text-7xl">
              {project.title}
              <span className="text-brand">.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {project.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <TechBadge key={tech}>{tech}</TechBadge>
              ))}
            </div>
          </header>

          <ProjectSlider project={project} />

          <div className="mx-auto mt-5 flex max-w-5xl flex-wrap justify-center gap-3">
            {project.repo_url ? (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 bg-brand px-6 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-brand-foreground transition-colors hover:bg-brand/85"
              >
                <GithubIcon className="size-3.5" />
                Repository
              </a>
            ) : null}
            {project.demo_url ? (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 border border-border px-6 font-mono text-[0.62rem] uppercase tracking-[0.14em] transition-colors hover:border-brand/60 hover:text-brand"
              >
                Live Demo
                <ArrowUpRight className="size-3.5" />
              </a>
            ) : null}
          </div>

          <div className="mt-12 grid gap-8 border-t border-foreground/25 pt-8 md:grid-cols-3 md:gap-10">
            {sections.map((section) => (
              <section key={section.key}>
                <div className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em]">
                  <span className="bg-brand px-1.5 py-0.5 text-[0.55rem] leading-none font-semibold text-brand-foreground">
                    {section.index}
                  </span>
                  <span className="h-px w-5 bg-brand/40" aria-hidden />
                  <span className="text-muted-foreground">
                    {section.label}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {project[section.key]}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-16 border-t border-brand/25 pt-3">
            <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
              <span className="inline-flex items-center gap-2.5">
                <span className="h-px w-6 bg-brand" aria-hidden />
                Proyek lainnya
              </span>
              <span className="text-brand">
                ({String(otherProjects.length).padStart(2, "0")})
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((item, index) => (
                <ProjectCard key={item.slug} project={item} index={index + 1} />
              ))}
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
