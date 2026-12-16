export function SectionDecor({ index }: { index: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Nomor section raksasa sebagai penanda visual. */}
      <span className="watermark-num absolute top-4 right-0 translate-x-[10%] text-[10rem] sm:top-0 sm:text-[15rem] lg:text-[21rem]">
        {index}
      </span>

      {/* Aksen garis tipis di tepi kiri dan kanan. */}
      <span className="absolute bottom-10 left-0 hidden h-28 w-px bg-gradient-to-b from-transparent via-brand/45 to-transparent lg:block" />
      <span className="absolute right-0 bottom-12 hidden h-px w-24 bg-gradient-to-r from-transparent to-white/20 lg:block" />
    </div>
  );
}
