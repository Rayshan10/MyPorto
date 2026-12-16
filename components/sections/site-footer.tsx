import { ArrowUp } from "lucide-react";
import { getProfile } from "@/lib/data";

export async function SiteFooter() {
  const profile = await getProfile();

  return (
    <footer className="border-t-2 border-brand/50 bg-background text-foreground">
      <div className="container-page py-12 sm:py-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="display text-4xl sm:text-6xl lg:text-7xl">
              {profile.full_name}
              <span className="text-brand">.</span>
            </p>
          </div>

          <a
            href="#hero"
            className="inline-flex items-center gap-2 self-start border border-border px-3 py-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 hover:border-brand/60 hover:text-brand sm:self-auto"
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
              className="link-underline transition-colors hover:text-brand"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noreferrer"
              className="link-underline transition-colors hover:text-brand"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="link-underline transition-colors hover:text-brand"
            >
              Email
            </a>
            {profile.cv_url ? (
              <a
                href={profile.cv_url}
                target="_blank"
                rel="noreferrer"
                className="link-underline transition-colors hover:text-brand"
              >
                CV
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}

