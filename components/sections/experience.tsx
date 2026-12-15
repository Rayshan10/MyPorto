import { getExperiences } from "@/lib/data";
import { formatRange } from "@/lib/format";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TechBadge } from "@/components/shared/tech-badge";
import { ExperienceDetail } from "@/components/shared/experience-detail";

export async function ExperienceSection() {
  const experiences = await getExperiences();

  return (
    <section id="pengalaman" className="section">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            index="02"
            label="Pengalaman"
            title="Belajar dari sistem yang berjalan."
            description="Bukan hanya proyek pribadi — ada tanggung jawab nyata pada data dan orang."
          />
        </Reveal>

        <div className="mt-12 border-t border-foreground/25">
          {experiences.map((experience, index) => (
            <Reveal key={experience.company} delay={index * 0.06}>
              <article className="group relative grid gap-6 border-b border-border py-10 pl-7 md:grid-cols-[210px_1fr] md:gap-12 md:pl-10">
                {/* Garis waktu */}
                <span
                  aria-hidden
                  className="absolute inset-y-10 left-0 w-px bg-brand/25 transition-colors duration-300 group-hover:bg-brand"
                />
                <span
                  aria-hidden
                  className="absolute top-10 left-0 size-2 -translate-x-1/2 -translate-y-1/2 border border-brand/60 bg-background transition-colors duration-300 group-hover:border-brand group-hover:bg-brand"
                />

                {/* Rel meta */}
                <div className="flex flex-col gap-5">
                  <div className="flex items-baseline gap-3 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
                    <span className="text-brand">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-6 bg-border" aria-hidden />
                    <span>{experience.employment_type}</span>
                  </div>

                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-brand">
                    {formatRange(experience.start_date, experience.end_date)}
                  </p>

                  <p className="inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                    <span
                      aria-hidden
                      className="size-1 rounded-full bg-brand/70"
                    />
                    {experience.location}
                  </p>
                </div>

                {/* Isi */}
                <div className="min-w-0">
                  <h3 className="display text-2xl sm:text-3xl">
                    {experience.role}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-foreground">
                    {experience.company}
                  </p>
                  <p className="prose-copy mt-4 max-w-2xl">
                    {experience.description}
                  </p>

                  {experience.metrics.length > 0 ? (
                    <ul className="mt-6 grid grid-cols-3 gap-x-4 gap-y-4 border-y border-foreground/15 py-3.5 sm:flex sm:flex-wrap sm:items-baseline sm:gap-x-7 sm:gap-y-3">
                      {experience.metrics.map((metric) => (
                        <li
                          key={`${metric.label}-${metric.value}`}
                          className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-2"
                        >
                          <span className="display text-xl text-brand tabular-nums sm:text-2xl">
                            {metric.value}
                          </span>
                          <span className="font-mono text-[0.55rem] leading-tight uppercase tracking-[0.14em] text-muted-foreground">
                            {metric.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {experience.tech.map((tech) => (
                      <TechBadge key={tech}>{tech}</TechBadge>
                    ))}
                  </div>

                  <ExperienceDetail experience={experience} index={index} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
