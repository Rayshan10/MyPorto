"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Images,
  Maximize2,
  X,
} from "lucide-react";
import type { Experience } from "@/lib/data/fallback";
import { formatRange } from "@/lib/format";
import { TechBadge } from "@/components/shared/tech-badge";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function ExperienceDetail({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const titleId = useId();

  const photos = experience.photos;
  const total = photos.length;
  const hasDetail = experience.detail.length > 0;

  const close = useCallback(() => setOpen(false), []);
  const step = useCallback(
    (delta: number) => {
      if (total === 0) return;
      setPhotoIndex((current) => (current + delta + total) % total);
    },
    [total],
  );

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close, step]);

  const openDialog = () => {
    setPhotoIndex(0);
    setOpen(true);
  };

  if (!hasDetail && total === 0) return null;

  const dialog = open ? (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        onClick={close}
        className="absolute inset-0 cursor-default bg-black/80 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col border border-white/10 bg-[#0d0d0d] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] sm:max-h-[88dvh]"
      >
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white/55">
            <span className="text-brand">{pad(index + 1)}</span>
            <span aria-hidden className="h-px w-5 shrink-0 bg-white/25" />
            <span className="truncate">{experience.employment_type}</span>
            <span aria-hidden className="hidden text-white/25 sm:inline">
              /
            </span>
            <span className="hidden whitespace-nowrap text-white/45 sm:inline">
              {formatRange(experience.start_date, experience.end_date)}
            </span>
          </div>

          <button
            type="button"
            onClick={close}
            autoFocus
            aria-label="Tutup detail pengalaman"
            className="grid size-9 shrink-0 place-items-center border border-white/20 text-white/75 transition-colors hover:border-brand hover:text-brand"
          >
            <X className="size-4" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:rgba(255,255,255,0.16)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-white/15 [&::-webkit-scrollbar-track]:bg-transparent">
          <div className="px-5 py-6 sm:px-8 sm:py-8">
            <h2 id={titleId} className="display text-3xl text-white sm:text-4xl">
              {experience.role}
            </h2>
            <p className="mt-2 text-sm font-medium text-white/90">
              {experience.company}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-white/45">
              <span>{formatRange(experience.start_date, experience.end_date)}</span>
              <span aria-hidden className="size-1 rounded-full bg-brand/80" />
              <span>{experience.location}</span>
            </div>

            {experience.description ? (
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
                {experience.description}
              </p>
            ) : null}

            {experience.metrics.length > 0 ? (
              <ul className="mt-6 grid grid-cols-3 gap-x-4 gap-y-4 border-y border-white/10 py-4">
                {experience.metrics.map((metric) => (
                  <li
                    key={`${metric.label}-${metric.value}`}
                    className="flex flex-col gap-1"
                  >
                    <span className="display text-xl text-brand tabular-nums sm:text-3xl">
                      {metric.value}
                    </span>
                    <span className="font-mono text-[0.55rem] leading-tight uppercase tracking-[0.14em] text-white/45">
                      {metric.label}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}

            <div
              className={`mt-8 grid gap-10 ${
                total > 0 ? "lg:grid-cols-[1fr_1.05fr] lg:gap-12" : ""
              }`}
            >
              <div className="order-2 min-w-0 lg:order-1">
                {hasDetail ? (
                  <div>
                    <p className="flex items-center gap-2.5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-white/45">
                      <span aria-hidden className="h-px w-6 bg-brand" />
                      Cerita
                    </p>
                    <div className="mt-4 space-y-4">
                      {experience.detail.map((paragraph) => (
                        <p
                          key={paragraph.slice(0, 40)}
                          className="text-sm leading-relaxed text-white/65"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                ) : null}

                {experience.highlights.length > 0 ? (
                  <div className={hasDetail ? "mt-7" : ""}>
                    <p className="flex items-center gap-2.5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-white/45">
                      <span aria-hidden className="h-px w-6 bg-brand" />
                      Poin pencapaian
                    </p>
                    <ul className="mt-4 grid gap-2.5">
                      {experience.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm text-white/65"
                        >
                          <span
                            aria-hidden
                            className="mt-[0.6rem] h-px w-4 shrink-0 bg-brand/70"
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {experience.tech.length > 0 ? (
                  <div className="mt-7 flex flex-wrap gap-1.5">
                    {experience.tech.map((tech) => (
                      <TechBadge key={tech}>{tech}</TechBadge>
                    ))}
                  </div>
                ) : null}
              </div>

              {total > 0 ? (
                <div className="order-1 lg:sticky lg:top-0 lg:order-2 lg:self-start">
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-white/45">
                    <span className="inline-flex items-center gap-2.5">
                      <span aria-hidden className="h-px w-6 bg-brand" />
                      Dokumentasi
                    </span>
                    <span className="text-brand">
                      {pad(photoIndex + 1)}
                      <span className="text-white/35"> / {pad(total)}</span>
                    </span>
                  </div>

                  <div className="relative mt-3 aspect-[4/3] w-full overflow-hidden border border-white/10 bg-black">
                    <Image
                      src={photos[photoIndex]}
                      alt={`${experience.role} — dokumentasi ${photoIndex + 1}`}
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 460px, 100vw"
                      className="object-contain"
                    />

                    {total > 1 ? (
                      <>
                        <button
                          type="button"
                          onClick={() => step(-1)}
                          aria-label="Dokumentasi sebelumnya"
                          className="absolute top-1/2 left-2 grid size-9 -translate-y-1/2 place-items-center border border-white/20 bg-black/60 text-white/80 backdrop-blur-sm transition-colors hover:border-brand hover:text-brand"
                        >
                          <ArrowLeft className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => step(1)}
                          aria-label="Dokumentasi berikutnya"
                          className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center border border-white/20 bg-black/60 text-white/80 backdrop-blur-sm transition-colors hover:border-brand hover:text-brand"
                        >
                          <ArrowRight className="size-4" />
                        </button>
                      </>
                    ) : null}
                  </div>

                  {total > 1 ? (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {photos.map((src, thumbIndex) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setPhotoIndex(thumbIndex)}
                          aria-label={`Tampilkan dokumentasi ${thumbIndex + 1}`}
                          aria-current={thumbIndex === photoIndex}
                          className={`relative size-14 shrink-0 overflow-hidden border bg-black transition-colors sm:size-16 ${
                            thumbIndex === photoIndex
                              ? "border-brand"
                              : "border-white/10 hover:border-white/35"
                          }`}
                        >
                          <Image
                            src={src}
                            alt=""
                            fill
                            unoptimized
                            sizes="64px"
                            className="object-contain"
                          />
                        </button>
                      ))}
                    </div>
                  ) : null}

                  <a
                    href={photos[photoIndex]}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-white/45 transition-colors hover:text-brand"
                  >
                    Ukuran penuh
                    <Maximize2 className="size-3" />
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className="group mt-7 flex w-full items-center justify-between gap-4 border border-foreground/15 px-4 py-3.5 text-left transition-colors hover:border-brand/70 focus-visible:border-brand focus-visible:outline-none"
      >
        <span className="flex items-center gap-3">
          <Images className="size-4 shrink-0 text-brand" />
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-foreground/75 transition-colors group-hover:text-foreground">
            Dokumentasi &amp; cerita
          </span>
        </span>

        <span className="flex shrink-0 items-center gap-3 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground">
          {total > 0 ? <span>{pad(total)} foto</span> : null}
          <ArrowUpRight className="size-4 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </button>

      {open ? createPortal(dialog, document.body) : null}
    </>
  );
}
