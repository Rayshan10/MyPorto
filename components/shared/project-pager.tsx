"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/lib/data/fallback";
import { ProjectCard } from "@/components/shared/project-card";
import { cn } from "@/lib/utils";

const PER_PAGE = 4;

export function ProjectPager({ projects }: { projects: Project[] }) {
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.max(1, Math.ceil(projects.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PER_PAGE;
  const visible = projects.slice(start, start + PER_PAGE);

  function goTo(next: number) {
    const target = Math.min(Math.max(next, 1), totalPages);
    if (target === current) return;
    setPage(target);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div ref={topRef} className="scroll-mt-24">
      <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5">
        {visible.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            featured
            index={start + index + 1}
          />
        ))}
      </div>

      <nav
        aria-label="Navigasi halaman proyek"
        className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4"
      >
        <button
          type="button"
          onClick={() => goTo(current - 1)}
          disabled={current === 1}
          className="inline-flex h-8 items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronLeft className="size-3.5" />
          Sebelumnya
        </button>

        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (number) => (
              <button
                key={number}
                type="button"
                onClick={() => goTo(number)}
                aria-current={number === current ? "page" : undefined}
                aria-label={`Halaman ${number}`}
                className={cn(
                  "h-8 min-w-8 border px-2 font-mono text-[0.62rem] tracking-[0.1em] transition-colors",
                  number === current
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                )}
              >
                {String(number).padStart(2, "0")}
              </button>
            ),
          )}
        </div>

        <button
          type="button"
          onClick={() => goTo(current + 1)}
          disabled={current === totalPages}
          className="inline-flex h-8 items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-35"
        >
          Berikutnya
          <ChevronRight className="size-3.5" />
        </button>
      </nav>
    </div>
  );
}
