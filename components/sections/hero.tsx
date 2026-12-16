import Image from "next/image";
import { ArrowRight, Download, Mail } from "lucide-react";
import { getProfile } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { Reveal } from "@/components/shared/reveal";

const marqueeItems = [
  "Fullstack Web Developer",
  "Laravel",
  "React",
  "Node.js",
  "TypeScript",
  "Bandung, Indonesia",
];

export async function Hero() {
  const profile = await getProfile();

  return (
    <section id="hero" className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 100% at 72% 30%, var(--hero-glow) 0%, var(--hero-mid) 48%, var(--background) 100%)",
          }}
        />

        {/* Pendar merah tipis supaya komposisi tidak monoton abu-abu. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 60% at 6% 92%, rgba(229, 9, 20, 0.20) 0%, transparent 68%)",
          }}
        />

        <div className="hero-media absolute inset-y-0 right-0 w-full sm:w-[68%] lg:w-[52%]">
          <Image
            src="/images/profil.webp"
            alt="Potret hitam putih Rayshan Gani Putra"
            fill
            priority
            sizes="(min-width: 1024px) 52vw, (min-width: 640px) 68vw, 100vw"
            className="hero-photo object-cover object-[24%_72%] sm:object-[50%_73%]"
            style={{
              maskImage:
                "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.02) 3%, rgba(0,0,0,0.074) 6%, rgba(0,0,0,0.156) 9%, rgba(0,0,0,0.259) 12%, rgba(0,0,0,0.376) 15%, rgba(0,0,0,0.5) 18%, rgba(0,0,0,0.624) 21%, rgba(0,0,0,0.741) 24%, rgba(0,0,0,0.844) 27%, rgba(0,0,0,0.926) 30%, rgba(0,0,0,0.981) 33%, #000 36%)",
              WebkitMaskImage:
                "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.02) 3%, rgba(0,0,0,0.074) 6%, rgba(0,0,0,0.156) 9%, rgba(0,0,0,0.259) 12%, rgba(0,0,0,0.376) 15%, rgba(0,0,0,0.5) 18%, rgba(0,0,0,0.624) 21%, rgba(0,0,0,0.741) 24%, rgba(0,0,0,0.844) 27%, rgba(0,0,0,0.926) 30%, rgba(0,0,0,0.981) 33%, #000 36%)",
            }}
          />
        </div>

        <div className="hero-scrim absolute inset-0 lg:hidden" />
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-background/85 via-background/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-background via-background/50 to-transparent" />

        <div className="dither absolute inset-0" />

        <div className="grain absolute inset-0" />
      </div>

      <div className="relative">
        <div className="container-page relative flex min-h-svh flex-col justify-center pt-[clamp(6.5rem,20vh,13rem)] pb-[clamp(2rem,4.5vh,3rem)] lg:pt-[clamp(6.5rem,25vh,13rem)]">
          <div className="max-w-[40rem] sm:max-w-[31rem] lg:max-w-[40rem]">
            <Reveal>
              <p className="flex items-center gap-4 text-[clamp(1.1rem,min(1.5vw,2.7vh),1.65rem)] text-foreground/80 sm:gap-5">
                <span className="h-[2px] w-16 bg-brand sm:w-20" aria-hidden />
                Hello, I&apos;m
              </p>
            </Reveal>

            <Reveal delay={0.04}>
              <h1 className="display mt-[clamp(0.5rem,3vh,1.9rem)] whitespace-nowrap text-[clamp(2.9rem,min(6.9vw,12.2vh),7.6rem)] leading-[0.85] tracking-[-0.01em] max-[359px]:text-[2.45rem]">
                Rayshan
                <br />
                Gani Putra
              </h1>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-[clamp(0.75rem,3.9vh,2.4rem)] text-[clamp(1.3rem,min(2vw,3.5vh),2.15rem)] font-bold tracking-tight">
                Fullstack{" "}
                <span className="text-muted-foreground">Developer</span>
              </p>

              <p className="mt-[clamp(0.5rem,4.2vh,2.6rem)] max-w-[545px] text-[clamp(0.95rem,min(1.3vw,2.3vh),1.35rem)] leading-[1.5] text-muted-foreground">
                An Informatics Engineering Graduate who is passionate about
                building web applications and exploring modern technologies.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-[clamp(1rem,4.4vh,2.75rem)] flex flex-wrap items-center gap-5 sm:gap-7">
                <a
                  href="#proyek"
                  className="group inline-flex h-[clamp(3rem,6.6vh,4rem)] items-center gap-2.5 rounded-full bg-brand px-6 text-[0.95rem] font-semibold text-brand-foreground transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 lg:px-8 lg:text-[1.05rem]"
                >
                  View My Projects
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#tentang"
                  className="inline-flex h-[clamp(3rem,6.6vh,4rem)] items-center rounded-full border border-foreground/30 px-6 text-[0.95rem] font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground/5 lg:px-8 lg:text-[1.05rem]"
                >
                  About Me
                </a>
                {profile.cv_url ? (
                  <a
                    href={profile.cv_url}
                    target="_blank"
                    rel="noreferrer"
                    download
                    className="group inline-flex h-[clamp(3rem,6.6vh,4rem)] items-center gap-2.5 rounded-full border border-brand/45 bg-brand/[0.07] px-6 text-[0.95rem] font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand/15 lg:px-8 lg:text-[1.05rem]"
                  >
                    <Download className="size-4 text-brand transition-transform duration-300 group-hover:translate-y-0.5" />
                    Unduh CV
                  </a>
                ) : null}
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-[clamp(1.25rem,5.6vh,3.4rem)] flex items-center gap-9">
                <span className="h-10 w-px bg-border" aria-hidden />
                {[
                  {
                    href: profile.github_url,
                    label: "GitHub",
                    Icon: GithubIcon,
                  },
                  {
                    href: profile.linkedin_url,
                    label: "LinkedIn",
                    Icon: LinkedinIcon,
                  },
                  {
                    href: `mailto:${profile.email}`,
                    label: "Email",
                    Icon: Mail,
                  },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    className="text-muted-foreground transition-all duration-300 hover:scale-110 hover:text-brand"
                  >
                    <Icon className="size-5" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-y border-border bg-brand py-3 text-brand-foreground">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex items-center"
              aria-hidden={copy === 1}
            >
              {marqueeItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.22em]"
                >
                  {item}
                  <span className="mx-5 text-[0.55rem] opacity-60">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
