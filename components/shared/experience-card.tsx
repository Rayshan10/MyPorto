"use client";

import Image from "next/image";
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

export function ExperienceCard({
  experience,
}: {
  experience: Experience;
}) {
  const [open, setOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  const photos = experience.photos;
  const total = photos.length;
  const hasDetail = experience.detail.length > 0;
  const cover = photos[0];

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
        className="absolute inset-0 cursor-default bg-black/85 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={panelRef}
        tabIndex={-1}
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col border border-white/10 bg-[#0d0d0d] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] focus:outline-none sm:max-h-[88dvh]"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Tutup detail pengalaman"
          className="absolute top-3 right-3 z-20 grid size-9 place-items-center border border-white/20 bg-black/70 text-white/80 backdrop-blur-sm transition-colors hover:border-brand hover:text-brand"
        >
          <X className="size-4" />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:rgba(255,255,255,0.16)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-white/15 [&::-webkit-scrollbar-track]:bg-transparent">
          {total > 0 ? (
            <div className="border-b border-white/10 bg-black">
              <div className="relative aspect-[4/3] w-full sm:aspect-auto sm:h-[50vh]">
                <Image
                  src={photos[photoIndex]}
                  alt={`${experience.role} — dokumentasi ${photoIndex + 1}`}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="object-contain p-2 sm:p-4"
                />

                {total > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Dokumentasi sebelumnya"
                      className="absolute top-1/2 left-2 grid size-9 -translate-y-1/2 place-items-center border border-white/20 bg-black/60 text-white/80 backdrop-blur-sm transition-colors hover:border-brand hover:text-brand sm:left-4 sm:size-10"
                    >
                      <ArrowLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Dokumentasi berikutnya"
                      className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center border border-white/20 bg-black/60 text-white/80 backdrop-blur-sm transition-colors hover:border-brand hover:text-brand sm:right-4 sm:size-10"
                    >
                      <ArrowRight className="size-4" />
                    </button>
                  </>
                ) : null}

                <span className="absolute bottom-2 left-2 border border-white/15 bg-black/70 px-2 py-1 font-mono text-[0.55rem] tracking-[0.14em] text-brand backdrop-blur-sm">
                  {pad(photoIndex + 1)}
                  <span className="text-white/45"> / {pad(total)}</span>
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:px-4">
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {photos.map((src, thumbIndex) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setPhotoIndex(thumbIndex)}
                      aria-label={`Tampilkan dokumentasi ${thumbIndex + 1}`}
                      aria-current={thumbIndex === photoIndex}
                      className={`relative size-11 shrink-0 overflow-hidden border bg-black transition-colors sm:size-14 ${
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
                        sizes="56px"
                        className="object-contain"
                      />
                    </button>
                  ))}
                </div>

                <a
                  href={photos[photoIndex]}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-white/45 transition-colors hover:text-brand"
                >
                  <span className="hidden sm:inline">Ukuran penuh</span>
                  <Maximize2 className="size-3" />
                </a>
              </div>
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
      <article className="group flex h-full flex-col border border-foreground/12 bg-[#141414] transition-[transform,border-color,background-color] duration-500 ease-out hover:-translate-y-1 hover:border-brand/45 hover:bg-[#181818] focus-within:border-brand/45 md:hover:scale-[1.012]">
        {cover ? (
          <button
            type="button"
            onClick={openDialog}
            aria-label={`Lihat detail ${experience.role}`}
            className="relative block aspect-[16/10] w-full overflow-hidden border-b border-foreground/12 bg-[#0b0b0b]"
          >
            <Image
              src={cover}
              alt={`${experience.role} — ${experience.company}`}
              fill
              unoptimized
              sizes="(min-width: 768px) 620px, 100vw"
              className="object-contain transition-[filter] duration-500 group-hover:brightness-110"
            />
            <span className="absolute right-3 bottom-3 border border-white/15 bg-black/70 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-brand backdrop-blur-sm">
              {pad(total)} foto
            </span>
          </button>
        ) : null}

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 border border-foreground/15 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted-foreground">
              <CalendarDays className="size-3" />
              {formatRange(experience.start_date, experience.end_date)}
            </span>
            <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-brand">
              {experience.employment_type}
            </span>
          </div>

          <h3 className="display mt-4 text-2xl text-foreground sm:text-[1.7rem]">
            {experience.role}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-foreground/85">
            {experience.company}
          </p>

          {experience.description ? (
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {experience.description}
            </p>
          ) : null}

          <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out md:grid-rows-[0fr] md:group-focus-within:grid-rows-[1fr] md:group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              {experience.metrics.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-foreground/10 pt-4">
                  {experience.metrics.map((metric) => (
                    <li
                      key={`${metric.label}-${metric.value}`}
                      className="flex items-baseline gap-1.5"
                    >
                      <span className="display text-lg text-brand tabular-nums">
                        {metric.value}
                      </span>
                      <span className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-muted-foreground">
                        {metric.label}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>

          <div className="mt-auto flex flex-col items-start gap-3 pt-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {experience.tech.map((tech) => (
                <TechBadge key={tech}>{tech}</TechBadge>
              ))}
            </div>

            <button
              type="button"
              onClick={openDialog}
              className="group/cta inline-flex shrink-0 items-center gap-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-foreground/70 transition-colors group-hover:text-brand hover:text-brand"
            >
              Lihat detail
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
            </button>
          </div>
        </div>
      </article>

      {open ? createPortal(dialog, document.body) : null}
    </>
  );
}
