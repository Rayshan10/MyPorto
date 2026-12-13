"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import type { Project } from "@/lib/data/fallback";
import { cn } from "@/lib/utils";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function ProjectSlider({ project }: { project: Project }) {
  const images = useMemo(() => {
    const list = [project.thumbnail_url, ...project.gallery].filter(
      (src): src is string => Boolean(src),
    );

    // Urutkan berdasarkan nomor di awal nama berkas (01-, 02-, ...). Cover yang
    // berasal dari screenshot bernomor ikut di posisinya, bukan selalu di depan.
    const numberOf = (src: string) => {
      const name = src.split("/").pop() ?? "";
      const match = name.match(/^(\d+)/);
      return match ? Number(match[1]) : Number.POSITIVE_INFINITY;
    };

    return Array.from(new Set(list)).sort((a, b) => numberOf(a) - numberOf(b));
  }, [project.thumbnail_url, project.gallery]);

  const total = images.length;
  const [index, setIndex] = useState(0);
  const hasMultiple = total > 1;
  const touchStart = useRef<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (step: number) => {
      if (total === 0) return;
      setIndex((current) => (current + step + total) % total);
    },
    [total],
  );

  const goTo = useCallback(
    (target: number) => {
      if (total === 0) return;
      setIndex(((target % total) + total) % total);
    },
    [total],
  );

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!hasMultiple) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(total - 1);
    }
  }

  // Sinkronkan titik navigasi dengan geseran jari tanpa mengganggu scroll vertikal.
  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;

    const start = (event: TouchEvent) => {
      touchStart.current = event.touches[0]?.clientX ?? null;
    };
    const end = (event: TouchEvent) => {
      if (touchStart.current === null) return;
      const delta =
        (event.changedTouches[0]?.clientX ?? touchStart.current) -
        touchStart.current;
      touchStart.current = null;
      if (Math.abs(delta) > 45) go(delta < 0 ? 1 : -1);
    };

    node.addEventListener("touchstart", start, { passive: true });
    node.addEventListener("touchend", end, { passive: true });
    return () => {
      node.removeEventListener("touchstart", start);
      node.removeEventListener("touchend", end);
    };
  }, [go]);

  if (total === 0) {
    return (
      <div className="mx-auto mt-10 max-w-5xl">
        <div
          className="grain relative aspect-[4/3] overflow-hidden border border-brand bg-[#0b0b0b] sm:aspect-[16/9]"
          aria-hidden
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          <div className="absolute inset-0 flex items-end p-5 sm:p-8">
            <p className="display text-3xl text-foreground/70 sm:text-5xl">
              {project.title}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const current = images[index];

  return (
    <div className="mx-auto mt-10 max-w-5xl">
      <div
        ref={frameRef}
        role="group"
        aria-roledescription="carousel"
        aria-label={`Tangkapan layar ${project.title}`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="group/slider relative select-none overflow-hidden border border-brand bg-[#0b0b0b] outline-none focus-visible:ring-2 focus-visible:ring-brand/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <div className="grain relative aspect-[4/3] sm:aspect-[16/9]">
          <Image
            key={current}
            src={current}
            alt={`${project.title} — tangkapan layar ${index + 1} dari ${total}`}
            fill
            priority={index === 0}
            unoptimized
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="animate-in object-contain duration-300 fade-in"
          />
        </div>

        {hasMultiple ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Tangkapan layar sebelumnya"
              className="absolute top-1/2 left-2 grid size-9 -translate-y-1/2 place-items-center border border-white/15 bg-black/55 text-white/80 backdrop-blur-sm transition-colors hover:border-brand hover:text-brand sm:left-3 sm:size-11"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Tangkapan layar berikutnya"
              className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center border border-white/15 bg-black/55 text-white/80 backdrop-blur-sm transition-colors hover:border-brand hover:text-brand sm:right-3 sm:size-11"
            >
              <ArrowRight className="size-4" />
            </button>
          </>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-4 border-x border-b border-brand px-3 py-2.5">
        <span className="hidden font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground sm:inline">
          {project.slug} · {project.year}
        </span>

        <div
          className="flex flex-1 items-center gap-1.5 sm:flex-none"
          aria-label={`Pilih tangkapan layar, aktif ${index + 1} dari ${total}`}
        >
          {images.map((src, position) => (
            <button
              key={src}
              type="button"
              onClick={() => goTo(position)}
              aria-label={`Tangkapan layar ${position + 1}`}
              aria-current={position === index ? "true" : undefined}
              className={cn(
                "h-1 flex-1 transition-all duration-300 sm:flex-none",
                position === index
                  ? "bg-brand sm:w-7"
                  : "bg-border hover:bg-foreground/40 sm:w-3",
              )}
            />
          ))}
        </div>

        <span
          className="shrink-0 font-mono text-[0.6rem] tracking-[0.14em] text-foreground"
          aria-live="polite"
        >
          {pad(index + 1)}
          <span className="text-muted-foreground"> / {pad(total)}</span>
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-4">
        <span className="hidden font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground sm:inline">
          Panah ← → atau geser untuk berganti
        </span>

        <a
          href={current}
          target="_blank"
          rel="noreferrer"
          className="ml-auto inline-flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
        >
          Lihat ukuran penuh
          <Maximize2 className="size-3" />
        </a>
      </div>
    </div>
  );
}
