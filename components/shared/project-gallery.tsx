import Image from "next/image";
import type { Project } from "@/lib/data/fallback";

export function ProjectGallery({ project }: { project: Project }) {
  const images = project.gallery.filter(Boolean);
  if (images.length === 0) return null;

  return (
    <section id="galeri" className="mt-16 border-t border-foreground/25 pt-3">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
        <span className="inline-flex items-center gap-2.5">
          <span className="h-px w-6 bg-brand" aria-hidden />
          Galeri
        </span>
        <span>{String(images.length).padStart(2, "0")} tangkapan layar</span>
      </div>

      <p className="prose-copy mt-4 max-w-2xl">{project.summary}</p>

      <div className="mt-6 columns-1 gap-4 sm:columns-2 xl:columns-3">
        {images.map((src, index) => (
          <figure
            key={src}
            className="mb-4 break-inside-avoid border border-border bg-[#0b0b0b]"
          >
            <a
              href={src}
              target="_blank"
              rel="noreferrer"
              className="group relative block"
              aria-label={`Buka tangkapan layar ${index + 1} ukuran penuh`}
            >
              <Image
                src={src}
                alt={`${project.title} — tangkapan layar ${index + 1}`}
                width={0}
                height={0}
                sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full"
              />
              <span className="absolute top-2 left-2 bg-black/70 px-1.5 py-0.5 font-mono text-[0.55rem] tracking-[0.14em] text-white/80 transition-colors group-hover:text-brand">
                Fig. {String(index + 1).padStart(2, "0")}
              </span>
            </a>
          </figure>
        ))}
      </div>
    </section>
  );
}
