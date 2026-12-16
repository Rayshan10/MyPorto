import Image from "next/image";
import { getProfile } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SectionDecor } from "@/components/shared/section-decor";

export async function About() {
  const profile = await getProfile();
  const paragraphs = profile.bio.split("\n\n");
  const photo = profile.photo_url || "/images/foto-formal.webp";

  return (
    <section id="tentang" className="section lg:py-20">
      <SectionDecor index="01" />
      <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Narasi */}
        <Reveal className="flex flex-col">
          <SectionHeading
            index="01"
            label="Tentang"
            title="Kode yang selesai, bukan sekadar jalan."
          />

          <div className="mt-8 max-w-xl space-y-5">
            {paragraphs.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 24)}
                className={
                  index === 0
                    ? "text-[1.05rem] leading-relaxed text-foreground"
                    : "prose-copy"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <p className="mt-8 max-w-xl border-l-2 border-brand pl-4 text-lg leading-snug text-muted-foreground italic">
            “Menutup pekerjaan dengan pengujian, bukan asumsi.”
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-4 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground lg:mt-auto">
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-brand" />
              {profile.availability}
            </span>
            <span>{profile.location}</span>
            <span className="text-foreground">WIB</span>
          </div>
        </Reveal>

        {/* Foto formal */}
        <Reveal delay={0.1}>
          <figure className="relative mx-auto w-full max-w-[20rem] sm:max-w-[22rem] lg:mr-0 lg:ml-auto lg:max-w-[22rem]">
            {/* Dekorasi di belakang foto */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              <div
                className="absolute -inset-5 lg:-inset-8"
                style={{
                  backgroundImage:
                    "radial-gradient(color-mix(in srgb, var(--brand) 34%, transparent) 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
                  maskComposite: "intersect",
                  WebkitMaskComposite: "source-in",
                }}
              />
              <div
                className="absolute -inset-8"
                style={{
                  background:
                    "radial-gradient(60% 50% at 28% 22%, var(--photo-glow) 0%, transparent 70%)",
                }}
              />
              <div className="absolute inset-0 translate-x-3 translate-y-3 border border-border" />
              <div className="absolute inset-0 -translate-x-3 -translate-y-3 border border-border/40" />
              <div className="absolute -left-4 top-14 bottom-14 w-[2px] bg-brand" />
              <div className="absolute -top-4 right-8 h-[2px] w-16 bg-brand/70" />
              <div className="absolute -bottom-4 left-10 h-[2px] w-10 bg-brand/50" />
            </div>

            <div className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-card shadow-[var(--photo-shadow)]">
              <Image
                src={photo}
                alt={`Foto formal ${profile.full_name}`}
                fill
                sizes="(min-width: 1024px) 22rem, (min-width: 640px) 352px, 320px"
                className="object-cover object-[50%_12%] grayscale contrast-[1.05] brightness-[0.96]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-background/25 via-transparent to-transparent"
              />
              <div aria-hidden className="grain absolute inset-0" />
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
