"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Maximize2,
  X,
} from "lucide-react";
import type { Experience } from "@/lib/data/fallback";
import { formatRange } from "@/lib/format";
import { TechBadge } from "@/components/shared/tech-badge";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function ExperienceEntry({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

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
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close, step]);

  const openDialog = () => {
    setPhotoIndex(0);
    setOpen(true);
  };

  const dialog = open ? (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        onClick={close}
        className="absolute inset-0 cursor-default bg-black/55 backdrop-blur-[2px]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={panelRef}
        tabIndex={-1}
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] focus:outline-none sm:max-h-[88dvh]"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Tutup detail pengalaman"
          className="absolute top-3 right-3 z-20 grid size-9 place-items-center rounded-full border border-white/15 bg-black/45 text-white/75 backdrop-blur-md transition-colors hover:border-brand hover:text-brand sm:top-4 sm:right-4 sm:size-10"
        >
          <X className="size-4" />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:rgba(255,255,255,0.16)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-white/15 [&::-webkit-scrollbar-track]:bg-transparent">
          {total > 0 ? (
            <div className="pt-3 sm:pt-4">
              <div className="relative flex w-full items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photos[photoIndex]}
                  alt={`${experience.role} — dokumentasi ${photoIndex + 1}`}
                  className="block h-auto max-h-[42dvh] w-auto max-w-full rounded-xl object-contain shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] sm:max-h-[50dvh]"
                />

                {total > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Dokumentasi sebelumnya"
                      className="absolute top-1/2 left-3 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/40 text-white/75 backdrop-blur-md transition-colors hover:border-brand hover:text-brand sm:left-5 sm:size-10"
                    >
                      <ArrowLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Dokumentasi berikutnya"
                      className="absolute top-1/2 right-3 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/40 text-white/75 backdrop-blur-md transition-colors hover:border-brand hover:text-brand sm:right-5 sm:size-10"
                    >
                      <ArrowRight className="size-4" />
                    </button>
                  </>
                ) : null}

                <span className="absolute bottom-3 left-3 border border-white/15 bg-black/55 px-2 py-1 font-mono text-[0.55rem] tracking-[0.14em] text-brand backdrop-blur-md sm:bottom-4 sm:left-4">
                  {pad(photoIndex + 1)}
                  <span className="text-white/45"> / {pad(total)}</span>
                </span>

                <a
                  href={photos[photoIndex]}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Buka foto ukuran penuh"
                  className="absolute top-3 left-3 grid size-8 place-items-center rounded-full border border-white/15 bg-black/45 text-white/65 backdrop-blur-md transition-colors hover:border-brand hover:text-brand sm:top-4 sm:left-4 sm:size-9"
                >
                  <Maximize2 className="size-3.5" />
                </a>
              </div>

              {total > 1 ? (
                <div className="flex flex-wrap justify-center gap-2 px-3 pt-4 pb-1">
                  {photos.map((src, thumbIndex) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setPhotoIndex(thumbIndex)}
                      aria-label={`Tampilkan dokumentasi ${thumbIndex + 1}`}
                      aria-current={thumbIndex === photoIndex}
                      className={`relative size-12 shrink-0 overflow-hidden rounded-lg border-2 transition-all sm:size-14 ${
                        thumbIndex === photoIndex
                          ? "border-brand opacity-100 shadow-[0_0_20px_-4px_rgba(229,9,20,0.6)]"
                          : "border-white/10 opacity-70 hover:border-white/30 hover:opacity-100"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt=""
                        className="absolute inset-0 size-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              ) : null}
              <div className="mx-5 mt-4 h-px bg-white/10 sm:mx-10" />
            </div>
          ) : null}

          <div className="px-5 py-7 sm:px-10 sm:py-9">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 border border-white/15 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/55">
                {experience.employment_type}
              </span>
              <span className="inline-flex items-center gap-1.5 border border-white/15 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/55">
                <CalendarDays className="size-3" />
                {formatRange(experience.start_date, experience.end_date)}
              </span>
              <span className="inline-flex items-center gap-1.5 px-1 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/45">
                <span aria-hidden className="size-1 rounded-full bg-brand/80" />
                {experience.location}
              </span>
            </div>

            <h2
              id={titleId}
              className="display mt-4 text-3xl text-white sm:text-4xl"
            >
              {experience.role}
            </h2>
            <p className="mt-2 text-sm font-medium text-white/90">
              {experience.company}
            </p>

            {experience.description ? (
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/60">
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

            {hasDetail ? (
              <div className="mt-7">
                <p className="flex items-center gap-2.5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-white/45">
                  <span aria-hidden className="h-px w-6 bg-brand" />
                  Cerita
                </p>
                <div className="mt-4 space-y-4">
                  {experience.detail.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="max-w-3xl text-sm leading-relaxed text-white/65"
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
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <article className="group relative grid gap-6 border-b border-border py-10 pl-7 transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-brand/45 hover:bg-white/[0.025] hover:shadow-[0_26px_60px_-30px_rgba(229,9,20,0.5)] md:grid-cols-[210px_1fr] md:gap-12 md:pl-10">
        {/* Garis waktu */}
        <span
          aria-hidden
          className="absolute inset-y-10 left-0 w-px bg-brand/25 transition-colors duration-300 group-hover:bg-brand"
        />
        <span
          aria-hidden
          className="absolute top-10 left-0 size-2 -translate-x-1/2 -translate-y-1/2 border border-brand/60 bg-background transition-colors duration-300 group-hover:border-brand group-hover:bg-brand"
        />

        {/* Rel meta */}
        <div className="flex flex-col gap-5">
          <div className="flex items-baseline gap-3 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
            <span className="text-brand">{pad(index + 1)}</span>
            <span className="h-px w-6 bg-border" aria-hidden />
            <span>{experience.employment_type}</span>
          </div>

          <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-brand">
            {formatRange(experience.start_date, experience.end_date)}
          </p>

          <p className="inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
            <span aria-hidden className="size-1 rounded-full bg-brand/70" />
            {experience.location}
          </p>
        </div>

        {/* Isi */}
        <div>
          <h3 className="display text-2xl sm:text-3xl">{experience.role}</h3>
          <p className="mt-2 text-sm font-medium text-foreground">
            {experience.company}
          </p>
          <p className="prose-copy mt-4 max-w-2xl">{experience.description}</p>

          <ul className="mt-5 grid gap-2.5">
            {experience.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-sm text-muted-foreground"
              >
                <span
                  aria-hidden
                  className="mt-[0.6rem] h-px w-4 shrink-0 bg-brand/70"
                />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {experience.tech.map((tech) => (
              <TechBadge key={tech}>{tech}</TechBadge>
            ))}
          </div>
        </div>

        {/* Seluruh badan entri bisa diklik untuk membuka detail. */}
        <button
          type="button"
          onClick={openDialog}
          aria-label={`Lihat detail ${experience.role} di ${experience.company}`}
          className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand"
        />
      </article>

      {open ? createPortal(dialog, document.body) : null}
    </>
  );
}
