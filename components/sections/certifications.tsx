import { ArrowUpRight } from "lucide-react";
import { getCertifications } from "@/lib/data";
import { formatMonth, formatYear } from "@/lib/format";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export async function CertificationsSection() {
  const certifications = await getCertifications();

  return (
    <section id="sertifikasi" className="section">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            index="05"
            label="Sertifikasi"
            title="Bekal yang diuji, bukan hanya diklaim."
            description="Kredensial dari lembaga sertifikasi dan program yang menuntut ujian atau asesmen."
          />
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-foreground/25 pt-3 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
          <span className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-brand" aria-hidden />
            Kredensial
          </span>
          <span className="text-brand">
            {String(certifications.length).padStart(2, "0")} sertifikat
          </span>
        </div>

        <div>
          {certifications.map((certification, index) => (
            <Reveal key={certification.name} delay={index * 0.04}>
              <article className="group grid grid-cols-[64px_1fr] gap-4 border-b border-border py-6 transition-colors duration-300 hover:bg-brand/[0.03] sm:grid-cols-[132px_1fr_auto] sm:items-center sm:gap-8 sm:py-7">
                <div>
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">
                    <span className="text-brand">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <p className="display mt-1.5 text-xl text-brand/55 transition-colors duration-300 group-hover:text-brand sm:text-3xl">
                    {formatYear(certification.issued_at)}
                  </p>
                  <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground">
                    {formatMonth(certification.issued_at)}
                  </p>
                </div>

                <div>
                  <h3 className="display text-lg text-balance sm:text-2xl">
                    {certification.name}
                  </h3>
                  <p className="mt-2.5 inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground">
                    <span
                      aria-hidden
                      className="size-1 rounded-full bg-brand/70"
                    />
                    {certification.issuer}
                  </p>
                </div>

                {certification.credential_url ? (
                  <a
                    href={certification.credential_url}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline inline-flex items-center gap-1.5 justify-self-start font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-brand sm:justify-self-end"
                  >
                    Verifikasi
                    <ArrowUpRight className="size-3" />
                  </a>
                ) : (
                  <span className="hidden sm:block" aria-hidden />
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
