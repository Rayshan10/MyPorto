import { getExperiences } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ExperienceCard } from "@/components/shared/experience-card";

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

        <div className="mt-12 grid items-start gap-5 md:grid-cols-2">
          {experiences.map((experience, index) => (
            <Reveal
              key={experience.company}
              delay={index * 0.06}
              className="h-full"
            >
              <ExperienceCard experience={experience} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
