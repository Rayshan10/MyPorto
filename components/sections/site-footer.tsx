import { ArrowUp } from "lucide-react";
import { getProfile } from "@/lib/data";

export async function SiteFooter() {
  const profile = await getProfile();

  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="container-page py-12 sm:py-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-brand" aria-hidden />
              Terima kasih sudah mampir
            </p>
            <p className="display mt-4 text-4xl sm:text-6xl lg:text-7xl">
              {profile.full_name}
              <span className="text-brand">.</span>
            </p>
          </div>

          <a
            href="#hero"
            className="inline-flex items-center gap-2 self-start border border-border px-3 py-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 hover:border-brand/60 hover:text-foreground sm:self-auto"
          >
            Kembali ke atas
            <ArrowUp className="size-3.5" />
          </a>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} · Dibangun dengan Next.js + Supabase
          </p>
          <div className="flex items-center gap-5">
            <a
              href={profile.github_url}
              target="_blank"
              rel="noreferrer"
              className="link-underline transition-colors hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noreferrer"
              className="link-underline transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="link-underline transition-colors hover:text-foreground"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
