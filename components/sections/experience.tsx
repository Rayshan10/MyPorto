import { getExperiences } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ExperienceEntry } from "@/components/shared/experience-entry";
import { SectionDecor } from "@/components/shared/section-decor";

export async function ExperienceSection() {
  const experiences = await getExperiences();

  return (
    <section id="pengalaman" className="section">
      <SectionDecor index="02" />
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
              <ExperienceEntry experience={experience} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
