import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data/fallback";
import { cn } from "@/lib/utils";
import { TechBadge } from "@/components/shared/tech-badge";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
  index?: number;
};

export function ProjectCard({
  project,
  featured = false,
  index,
}: ProjectCardProps) {
  const visibleTech = project.tech.slice(0, 3);
  const remaining = project.tech.length - visibleTech.length;
  const figure = index ? String(index).padStart(2, "0") : null;
  const shortName = project.title.split(" — ")[0];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col border border-border bg-card/40 transition-colors duration-300 hover:border-brand/60 hover:bg-brand/[0.02]"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-[#0b0b0b]">
        {project.thumbnail_url ? (
          <>
            <Image
              src={project.thumbnail_url}
              alt={`Tangkapan layar ${project.title}`}
              fill
              unoptimized
              className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
            />
            {figure ? (
              <span className="absolute top-3 left-3 bg-brand px-1.5 py-0.5 font-mono text-[0.55rem] tracking-[0.1em] text-brand-foreground">
                {figure}
              </span>
            ) : null}
            <span className="absolute top-3 right-3 bg-background/90 px-1.5 py-0.5 font-mono text-[0.58rem] tracking-[0.1em] text-foreground">
              {project.year}
            </span>
          </>
        ) : (
          <div className="grain absolute inset-0">
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-foreground/10 bg-background/50 px-3 py-2 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-foreground/45 backdrop-blur-[1px]">
              <span className="inline-flex items-center gap-2">
                <span className="size-1 rounded-full bg-brand/80" aria-hidden />
                {figure ? `Fig. ${figure}` : "Proyek"}
              </span>
              <span className="max-w-[55%] truncate">{project.slug}</span>
            </div>

            <div className="absolute inset-0 grid place-items-center">
              <span className="display px-6 text-center text-5xl text-foreground/20 transition-transform duration-500 group-hover:scale-[1.03] sm:text-6xl">
                {shortName}
                <span className="text-brand">.</span>
              </span>
            </div>

            <span className="absolute bottom-3 left-3 max-w-[55%] truncate font-mono text-[0.55rem] uppercase tracking-[0.2em] text-foreground/45">
              {project.role}
            </span>
            <span className="absolute right-3 bottom-3 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-foreground/45">
              {project.year}
            </span>
          </div>
        )}

        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3
            className={cn(
              "display text-balance",
              featured ? "text-xl sm:text-2xl" : "text-lg",
            )}
          >
            {project.title}
          </h3>
          <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
        </div>

        <p className="prose-copy mt-3 line-clamp-2">{project.summary}</p>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center gap-1.5 border-t border-border/70 pt-4">
            {visibleTech.map((tech) => (
              <TechBadge key={tech}>{tech}</TechBadge>
            ))}
            {remaining > 0 ? <TechBadge>{`+${remaining}`}</TechBadge> : null}
          </div>
        </div>
      </div>
    </Link>
  );
}
