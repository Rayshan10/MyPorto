"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function ExperienceGallery({
  photos,
  label,
}: {
  photos: string[];
  label: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const total = photos.length;

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) => {
      setOpenIndex((current) =>
        current === null ? null : (current + delta + total) % total,
      );
    },
    [total],
  );

  useEffect(() => {
    if (openIndex === null) return;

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
  }, [openIndex, close, step]);

  if (total === 0) return null;

  const visible = photos.slice(0, 4);
  const remaining = total - visible.length;

  return (
    <div>
      <div className="flex items-center justify-between gap-4 border-b border-foreground/15 pb-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
        <span className="inline-flex items-center gap-2.5">
          <span className="h-px w-6 bg-brand" aria-hidden />
          Dokumentasi
        </span>
        <span className="text-brand">({pad(total)})</span>
      </div>

      <div className="mt-3 flex flex-col gap-2">
        {total === 2 ? (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {photos.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Lihat dokumentasi ${index + 1} dari ${total}`}
                className="group relative aspect-[4/3] w-full overflow-hidden border border-border bg-[#0b0b0b] transition-colors hover:border-brand"
              >
                <Image
                  src={src}
                  alt={`${label} — dokumentasi ${index + 1}`}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 380px, 100vw"
                  className="object-contain"
                />
              </button>
            ))}
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setOpenIndex(0)}
              aria-label={`Lihat dokumentasi 1 dari ${total}`}
              className="group relative aspect-[3/2] w-full overflow-hidden border border-border bg-[#0b0b0b] transition-colors hover:border-brand"
            >
              <Image
                src={visible[0]}
                alt={`${label} — dokumentasi 1`}
                fill
                unoptimized
                sizes="(min-width: 1024px) 760px, 100vw"
                className="object-contain"
              />
            </button>

            {visible.length > 1 ? (
              <div
                className="grid gap-2"
                style={{
                  gridTemplateColumns: `repeat(${visible.length - 1}, minmax(0, 1fr))`,
                }}
              >
                {visible.slice(1).map((src, index) => {
                  const isLast = index === visible.length - 2;

                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setOpenIndex(index + 1)}
                      aria-label={`Lihat dokumentasi ${index + 2} dari ${total}`}
                      className="group relative aspect-square w-full overflow-hidden border border-border bg-[#0b0b0b] transition-colors hover:border-brand"
                    >
                      <Image
                        src={src}
                        alt={`${label} — dokumentasi ${index + 2}`}
                        fill
                        unoptimized
                        sizes="(min-width: 1024px) 190px, 33vw"
                        className="object-contain"
                      />
                      {isLast && remaining > 0 ? (
                        <span className="absolute inset-0 grid place-items-center bg-black/70">
                          <span className="border border-brand/60 bg-black/70 px-2 py-1 font-mono text-[0.65rem] tracking-[0.12em] text-brand">
                            +{remaining}
                          </span>
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </>
        )}
      </div>

      {openIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Dokumentasi ${label}`}
          className="fixed inset-0 z-50 flex flex-col bg-black/95"
        >
          <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-3 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-white/65">
            <span className="truncate">{label}</span>

            <div className="flex shrink-0 items-center gap-4">
              <span className="text-brand">
                {pad(openIndex + 1)}
                <span className="text-white/40"> / {pad(total)}</span>
              </span>
              <a
                href={photos[openIndex]}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1.5 transition-colors hover:text-white sm:inline-flex"
              >
                Ukuran penuh
                <Maximize2 className="size-3" />
              </a>
              <button
                type="button"
                onClick={close}
                autoFocus
                aria-label="Tutup dokumentasi"
                className="grid size-8 place-items-center border border-white/20 text-white/80 transition-colors hover:border-brand hover:text-brand"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          <div className="relative min-h-0 flex-1">
            <Image
              src={photos[openIndex]}
              alt={`${label} — dokumentasi ${openIndex + 1}`}
              fill
              unoptimized
              sizes="100vw"
              className="object-contain p-3 sm:p-6"
            />

            {total > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Dokumentasi sebelumnya"
                  className="absolute top-1/2 left-2 grid size-10 -translate-y-1/2 place-items-center border border-white/20 bg-black/50 text-white/80 backdrop-blur-sm transition-colors hover:border-brand hover:text-brand sm:left-4 sm:size-11"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Dokumentasi berikutnya"
                  className="absolute top-1/2 right-2 grid size-10 -translate-y-1/2 place-items-center border border-white/20 bg-black/50 text-white/80 backdrop-blur-sm transition-colors hover:border-brand hover:text-brand sm:right-4 sm:size-11"
                >
                  <ArrowRight className="size-4" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
