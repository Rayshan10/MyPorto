import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/shared/brand-icons";
import { getProjects } from "@/lib/data";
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
  const project = (await getProjects()).find((item) => item.slug === slug);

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
  const projects = await getProjects();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const otherProjects = projects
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

          {project.metrics.length > 0 ? (
            <section
              aria-label="Hasil terukur"
              className="mx-auto mt-8 max-w-5xl border border-brand/30 bg-[#0b0b0b]"
            >
              <div className="flex items-center justify-between border-b border-brand/25 px-4 py-2.5 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <span className="h-px w-5 bg-brand" aria-hidden />
                  Hasil terukur
                </span>
                <span className="text-brand">
                  ({String(project.metrics.length).padStart(2, "0")})
                </span>
              </div>

              <dl className="flex flex-col gap-px bg-brand/20 sm:flex-row">
                {project.metrics.map((metric) => (
                  <div
                    key={`${metric.label}-${metric.value}`}
                    className="flex-1 bg-[#0b0b0b] px-4 py-5"
                  >
                    <dt className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground">
                      {metric.label}
                    </dt>
                    <dd className="display mt-2 text-3xl text-brand tabular-nums sm:text-4xl">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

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

          <div className="mt-14 border-t border-foreground/15">
            {sections.map((section) => (
              <section
                key={section.key}
                id={section.key}
                className="grid gap-5 border-b border-foreground/15 py-9 md:grid-cols-12 md:gap-10 md:py-12"
              >
                <div className="md:col-span-3">
                  <span
                    aria-hidden
                    className="display block text-5xl leading-none text-brand/25 tabular-nums sm:text-6xl"
                  >
                    {section.index}
                  </span>
                  <div className="mt-3 flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
                    <span className="h-px w-5 bg-brand" aria-hidden />
                    {section.label}
                  </div>
                </div>

                <p className="text-base leading-[1.75] text-muted-foreground md:col-span-9 md:text-lg md:leading-[1.8]">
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
