"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Award,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
  X,
} from "lucide-react";
import type { Certification } from "@/lib/data/fallback";
import { formatMonthYear } from "@/lib/format";

const AUTOPLAY_MS = 4500;

export function CertificationCarousel({
  items,
}: {
  items: Certification[];
}) {
  const count = items.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const dialogTitleId = useId();

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const activeRef = useRef(0);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const scrollToCard = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const track = trackRef.current;
      if (!track) return;
      const card = track.children[index] as HTMLElement | undefined;
      if (!card) return;

      const left =
        card.getBoundingClientRect().left -
        track.getBoundingClientRect().left +
        track.scrollLeft;
      track.scrollTo({ left, behavior });
    },
    [],
  );

  const goTo = useCallback(
    (index: number) => {
      if (count === 0) return;
      const next = ((index % count) + count) % count;
      setActive(next);
      scrollToCard(next);
    },
    [count, scrollToCard],
  );

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    let best = 0;
    let bestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const left =
        card.getBoundingClientRect().left -
        track.getBoundingClientRect().left +
        track.scrollLeft;
      const distance = Math.abs(left - track.scrollLeft);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });

    setActive(best);
  }, []);

  // Slide otomatis; berhenti saat kursor di atas, dijeda, atau popup terbuka.
  useEffect(() => {
    if (paused || hovered || lightbox !== null || count < 2) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      const next = (activeRef.current + 1) % count;
      setActive(next);
      scrollToCard(next);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [paused, hovered, lightbox, count, scrollToCard]);

  // Navigasi keyboard + kunci scroll saat popup sertifikat terbuka.
  useEffect(() => {
    if (lightbox === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight")
        setLightbox((current) =>
          current === null ? current : (current + 1) % count,
        );
      if (event.key === "ArrowLeft")
        setLightbox((current) =>
          current === null ? current : (current - 1 + count) % count,
        );
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox, count]);

  if (count === 0) return null;

  const current = lightbox !== null ? items[lightbox] : null;

  const lightboxDialog =
    current && lightbox !== null ? (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-8">
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={() => setLightbox(null)}
          className="absolute inset-0 cursor-default bg-black/55 backdrop-blur-[2px]"
        />

        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={dialogTitleId}
          ref={dialogRef}
          tabIndex={-1}
          className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] focus:outline-none"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] px-5 py-4 sm:px-7 sm:py-5">
            <div className="min-w-0">
              <p className="truncate font-mono text-[0.56rem] uppercase tracking-[0.16em] text-white/40">
                {current.issuer}
                <span className="mx-1.5 text-white/20">·</span>
                {formatMonthYear(current.issued_at)}
              </p>
              <h3
                id={dialogTitleId}
                className="mt-1.5 text-base leading-snug font-semibold text-white sm:text-lg"
              >
                {current.name}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Tutup sertifikat"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-colors hover:border-brand hover:text-brand sm:size-10"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#090909] p-4 sm:p-8">
            {current.image_url ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={current.image_url}
                src={current.image_url}
                alt={`Sertifikat ${current.name}`}
                className="max-h-[68dvh] w-auto max-w-full rounded-lg object-contain shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9)]"
              />
            ) : (
              <div className="grid h-64 w-full place-items-center text-white/30">
                <Award className="size-10" />
              </div>
            )}

            {count > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((lightbox - 1 + count) % count)
                  }
                  aria-label="Sertifikat sebelumnya"
                  className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/50 text-white/80 backdrop-blur-md transition-colors hover:border-brand hover:text-brand sm:left-6"
                >
                  <ChevronLeft className="size-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightbox((lightbox + 1) % count)}
                  aria-label="Sertifikat berikutnya"
                  className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/50 text-white/80 backdrop-blur-md transition-colors hover:border-brand hover:text-brand sm:right-6"
                >
                  <ChevronRight className="size-4.5" />
                </button>
              </>
            ) : null}
          </div>

          {current.credential_id || current.credential_url ? (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] px-5 py-3.5 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-white/45 sm:px-7">
              {current.credential_id ? (
                <span>
                  <span className="text-white/30">ID Kredensial · </span>
                  <span className="text-white/70">{current.credential_id}</span>
                </span>
              ) : (
                <span />
              )}
              {current.credential_url ? (
                <a
                  href={current.credential_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-brand transition-opacity hover:opacity-80"
                >
                  Buka kredensial
                  <ShieldCheck className="size-3.5" />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    ) : null;

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Kontrol carousel */}
      {count > 1 ? (
        <div className="mb-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Sertifikat sebelumnya"
            className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:border-brand hover:text-brand"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Lanjutkan slide" : "Jeda slide"}
            aria-pressed={paused}
            className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:border-brand hover:text-brand"
          >
            {paused ? (
              <Play className="size-3.5" />
            ) : (
              <Pause className="size-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Sertifikat berikutnya"
            className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:border-brand hover:text-brand"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      ) : null}

      {/* Trek kartu */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5"
      >
        {items.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setLightbox(index)}
            aria-label={`Buka sertifikat ${item.name}`}
            className="group flex shrink-0 basis-[86%] snap-start flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111111] text-left transition-all duration-300 hover:-translate-y-1 hover:border-brand/45 hover:shadow-[0_24px_60px_-28px_rgba(229,9,20,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:basis-[calc(50%-0.625rem)] lg:basis-[calc(31%-0.8rem)]"
          >
            {/* Foto sertifikat */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#1e1e1e] via-[#151515] to-[#0d0d0d]">
              {item.image_url ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={item.image_url}
                  alt={`Sertifikat ${item.name}`}
                  loading="lazy"
                  className="size-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="grid size-full place-items-center text-white/25">
                  <Award className="size-9" />
                </div>
              )}
            </div>

            {/* Keterangan */}
            <div className="flex flex-1 flex-col px-4 pt-4 pb-5 sm:px-5">
              <div className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-white/65">
                  <Award className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white/45">
                    {item.issuer}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-white/35">
                    <CalendarDays className="size-3" />
                    {formatMonthYear(item.issued_at)}
                  </p>
                </div>
              </div>

              <h3 className="mt-3.5 line-clamp-2 text-[0.98rem] leading-snug font-semibold text-balance text-white">
                {item.name}
              </h3>

              {item.description ? (
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-white/50">
                  {item.description}
                </p>
              ) : null}

              <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-white/70">
                  <ShieldCheck className="size-3.5" />
                  Verifikasi
                </span>
                {item.score ? (
                  <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-3 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-emerald-300">
                    {item.score}
                  </span>
                ) : null}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Indikator titik */}
      {count > 1 ? (
        <div className="mt-5 flex items-center justify-center gap-1.5">
          {items.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Tampilkan sertifikat ${index + 1}: ${item.name}`}
              aria-current={index === active}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === active
                  ? "w-7 bg-brand"
                  : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      ) : null}

      {lightboxDialog ? createPortal(lightboxDialog, document.body) : null}
    </div>
  );
}
