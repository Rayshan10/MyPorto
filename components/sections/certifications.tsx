import { getCertifications } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { CertificationCarousel } from "@/components/shared/certification-carousel";
import { SectionDecor } from "@/components/shared/section-decor";

export async function CertificationsSection() {
  const certifications = await getCertifications();

  return (
    <section id="sertifikasi" className="section">
      <SectionDecor index="05" />
      <div className="container-page">
        <Reveal>
          <SectionHeading
            index="05"
            label="Sertifikasi"
            title="Bekal yang diuji, bukan hanya diklaim."
            description="Kredensial dari lembaga sertifikasi dan program yang menuntut ujian atau asesmen."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-foreground/25 pt-3 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
            <span className="inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-brand" aria-hidden />
              Kredensial
            </span>
            <span className="text-brand">
              {String(certifications.length).padStart(2, "0")} sertifikat
            </span>
          </div>

          <div className="mt-6">
            <CertificationCarousel items={certifications} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
