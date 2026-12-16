"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#hero", id: "hero", label: "Home" },
  { href: "#tentang", id: "tentang", label: "About" },
  { href: "#pengalaman", id: "pengalaman", label: "Experience" },
  { href: "#proyek", id: "proyek", label: "Projects" },
  { href: "#kontak", id: "kontak", label: "Contact" },
];

export function SiteHeader({ cvUrl }: { cvUrl?: string | null }) {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  // Halaman selain beranda tidak punya section untuk di-scroll-spy; sorot
  // menu "Projects" dan arahkan semua tautan kembali ke section beranda.
  const current = onHome ? active : "proyek";
  const hrefFor = (hash: string) => (onHome ? hash : `/${hash}`);

  useEffect(() => {
    if (!onHome) {
      const onScroll = () => setScrolled(window.scrollY > 24);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      // Pilih section yang paling dekat dengan header (top terbesar yang masih
      // di bawah ambang), bukan yang terakhir di daftar — supaya urutan nav
      // tidak memengaruhi hasil.
      let current = navLinks[0].id;
      let closest = -Infinity;

      for (const link of navLinks) {
        const element = document.getElementById(link.id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top;
        if (top <= 160 && top > closest) {
          closest = top;
          current = link.id;
        }
      }

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY >= scrollable - 4) {
        current = navLinks[navLinks.length - 1].id;
      }

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onHome]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-brand/30 bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-20 items-center justify-between gap-6 lg:h-24">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-4"
          onClick={() => setOpen(false)}
          aria-label="Rayshan Gani Putra — beranda"
        >
          <span className="font-display text-[2rem] font-extrabold leading-none tracking-[-0.1em] text-foreground">
            RG<span className="text-brand">.</span>
          </span>
          <span className="hidden h-7 w-px bg-border sm:block" aria-hidden />
          <span className="hidden text-base font-semibold tracking-tight text-foreground sm:block">
            Rayshan Gani Putra
          </span>
        </Link>

        <nav
          className="hidden lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2 items-center gap-9"
          aria-label="Navigasi utama"
        >
          {navLinks.map((link) => {
            const isActive = current === link.id;
            return (
              <a
                key={link.href}
                href={hrefFor(link.href)}
                onClick={() => {
                  if (onHome) setActive(link.id);
                }}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative py-1 text-[0.95rem] transition-colors duration-200",
                  isActive
                    ? "text-foreground"
                    : "text-foreground/60 hover:text-brand",
                )}
              >
                {link.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 -bottom-2 h-0.5 origin-left bg-brand transition-transform duration-300",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {cvUrl ? (
            <a
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              download
              className="group inline-flex h-10 items-center gap-2 rounded-full border border-brand/50 bg-brand/[0.08] px-3.5 text-[0.8rem] font-semibold text-foreground transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white sm:px-4 sm:text-[0.85rem]"
            >
              <Download className="size-3.5 text-brand transition-colors duration-300 group-hover:text-white" />
              <span className="sm:hidden">CV</span>
              <span className="hidden sm:inline">Unduh CV</span>
            </a>
          ) : null}

          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg border border-border/80 text-foreground transition-colors hover:border-brand/60 hover:text-brand lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "border-t border-border bg-background lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav
          className="container-page flex flex-col py-2"
          aria-label="Navigasi seluler"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={hrefFor(link.href)}
              onClick={() => {
                setOpen(false);
                if (onHome) setActive(link.id);
              }}
              className={cn(
                "border-b border-l-2 border-border/60 border-l-transparent pl-3 text-sm py-3.5 last:border-b-0",
                current === link.id
                  ? "border-l-brand text-foreground"
                  : "text-muted-foreground hover:text-brand",
              )}
            >
              {link.label}
            </a>
          ))}
          {cvUrl ? (
            <a
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              download
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center gap-2 border-t border-border/60 py-3.5 pl-3 text-sm font-semibold text-brand"
            >
              <Download className="size-4" />
              Unduh CV
            </a>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
