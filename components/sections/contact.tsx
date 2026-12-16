import { ArrowUpRight, FileText, Mail, MapPin } from "lucide-react";
import { getProfile } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactForm } from "@/components/shared/contact-form";
import { SectionDecor } from "@/components/shared/section-decor";

export async function ContactSection() {
  const profile = await getProfile();

  const channels = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/rayshannn",
      href: profile.linkedin_url,
      icon: LinkedinIcon,
    },
    {
      label: "GitHub",
      value: "github.com/Rayshan10",
      href: profile.github_url,
      icon: GithubIcon,
    },
    ...(profile.cv_url
      ? [
          {
            label: "Curriculum Vitae",
            value: "CV Rayshan Gani Putra · PDF",
            href: profile.cv_url,
            icon: FileText,
          },
        ]
      : []),
  ];

  return (
    <section id="kontak" className="section">
      <SectionDecor />
      <div className="container-page">
        <Reveal>
          <SectionHeading
            index="06"
            label="Kontak"
            title="Mari membangun sesuatu yang berguna."
            description="Terbuka untuk posisi full-time, kontrak, maupun proyek lepas. Saya biasa membalas dalam 24 jam pada hari kerja."
            stacked
          />
        </Reveal>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Saluran */}
          <Reveal>
            <div className="flex items-center gap-3.5 rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.06] px-5 py-4">
              <span
                aria-hidden
                className="size-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_12px_2px_rgba(52,211,153,0.45)]"
              />
              <div>
                <p className="text-sm font-medium text-white">
                  {profile.availability || "Terbuka untuk peluang"}
                </p>
                <p className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/45">
                  Respons &lt;24 jam
                </p>
              </div>
            </div>

            <div className="mt-3 grid gap-3">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={
                      channel.href.startsWith("http") ||
                      channel.href.endsWith(".pdf")
                        ? "_blank"
                        : undefined
                    }
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-[#121212] px-4 py-3.5 transition-colors duration-300 hover:border-brand/45 hover:bg-white/[0.03]"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition-colors duration-300 group-hover:border-brand/50 group-hover:text-brand">
                      <Icon className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.55rem] uppercase tracking-[0.18em] text-white/40">
                        {channel.label}
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-medium text-white">
                        {channel.value}
                      </span>
                    </span>
                    <ArrowUpRight className="ml-auto size-4 shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                  </a>
                );
              })}
            </div>

            <div className="mt-5 flex items-center gap-3 px-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
              <MapPin className="size-3.5 text-brand" />
              {profile.location} · WIB (UTC+7)
            </div>
          </Reveal>

          {/* Formulir */}
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-white/[0.06] bg-[#111111] p-5 sm:p-7">
              <h3 className="text-base font-semibold text-white">
                Kirim pesan
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Isi formulir di bawah — pesan akan masuk ke inbox saya.
              </p>

              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
