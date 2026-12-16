import { getProjects } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectPager } from "@/components/shared/project-pager";
import { SectionDecor } from "@/components/shared/section-decor";

export async function ProjectsSection() {
  const projects = await getProjects();

  return (
    <section id="proyek" className="section">
      <SectionDecor index="03" />
      <div className="container-page">
        <Reveal>
          <SectionHeading
            index="03"
            label="Proyek"
            title="Setiap proyek dimulai dari masalah nyata."
            description="Bukan daftar fitur — ini ringkasan masalah, pendekatan teknis, dan hasil yang bisa diukur."
          />
        </Reveal>

        <div className="mt-12 flex items-center justify-between border-t border-foreground/25 pt-3 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
          <span className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-brand" aria-hidden />
            Semua proyek
          </span>
          <span className="text-brand">
            {String(projects.length).padStart(2, "0")} proyek
          </span>
        </div>

        <ProjectPager projects={projects} />
      </div>
    </section>
  );
}
