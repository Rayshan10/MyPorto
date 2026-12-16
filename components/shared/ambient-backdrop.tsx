type AmbientBackdropProps = {
  variant?: "site" | "project";
};

type Orb = {
  className: string;
  rgb: string;
  alpha: number;
  duration: number;
  delay: number;
};

const siteOrbs: Orb[] = [
  {
    className: "top-[1%] -left-[18%] size-[36rem] sm:size-[50rem]",
    rgb: "229, 9, 20",
    alpha: 0.16,
    duration: 26,
    delay: 0,
  },
  {
    className: "top-[10%] -right-[20%] size-[34rem] sm:size-[46rem]",
    rgb: "255, 255, 255",
    alpha: 0.05,
    duration: 30,
    delay: -8,
  },
  {
    className: "top-[25%] -left-[16%] size-[34rem] sm:size-[46rem]",
    rgb: "229, 9, 20",
    alpha: 0.11,
    duration: 24,
    delay: -14,
  },
  {
    className: "top-[42%] -right-[18%] size-[36rem] sm:size-[50rem]",
    rgb: "229, 9, 20",
    alpha: 0.13,
    duration: 28,
    delay: -4,
  },
  {
    className: "top-[58%] -left-[18%] size-[34rem] sm:size-[46rem]",
    rgb: "255, 255, 255",
    alpha: 0.05,
    duration: 32,
    delay: -18,
  },
  {
    className: "top-[74%] -right-[16%] size-[36rem] sm:size-[48rem]",
    rgb: "229, 9, 20",
    alpha: 0.12,
    duration: 26,
    delay: -10,
  },
  {
    className: "top-[90%] -left-[12%] size-[32rem] sm:size-[44rem]",
    rgb: "229, 9, 20",
    alpha: 0.1,
    duration: 30,
    delay: -22,
  },
];

const projectOrbs: Orb[] = [
  {
    className: "top-[-14rem] -right-[16rem] size-[38rem] sm:size-[52rem]",
    rgb: "229, 9, 20",
    alpha: 0.17,
    duration: 26,
    delay: 0,
  },
  {
    className: "top-[26rem] -left-[18rem] size-[34rem] sm:size-[46rem]",
    rgb: "255, 255, 255",
    alpha: 0.05,
    duration: 30,
    delay: -9,
  },
  {
    className: "top-[55%] -right-[16rem] size-[36rem] sm:size-[48rem]",
    rgb: "229, 9, 20",
    alpha: 0.12,
    duration: 28,
    delay: -16,
  },
  {
    className: "bottom-[-12rem] -left-[10rem] size-[34rem] sm:size-[46rem]",
    rgb: "229, 9, 20",
    alpha: 0.1,
    duration: 32,
    delay: -4,
  },
];

export function AmbientBackdrop({
  variant = "site",
}: AmbientBackdropProps) {
  const orbs = variant === "project" ? projectOrbs : siteOrbs;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Dasar gelap dengan sedikit variasi agar tidak rata. */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0d0d0e_0%,#101010_38%,#0e0e0f_100%)]" />

      {/* Grid blueprint + titik halus. */}
      <div className="blueprint-grid absolute inset-0" />
      <div className="blueprint-dots absolute inset-0" />

      {/* Pendar merah dan cahaya netral yang bergerak sangat pelan. */}
      {orbs.map((orb, index) => (
        <div
          key={index}
          className={`ambient-orb absolute rounded-full ${orb.className}`}
          style={{
            background: `radial-gradient(circle at center, rgba(${orb.rgb}, ${orb.alpha}) 0%, rgba(${orb.rgb}, ${orb.alpha * 0.35}) 42%, transparent 70%)`,
            animationDuration: `${orb.duration}s`,
            animationDelay: `${orb.delay}s`,
          }}
        />
      ))}

      {/* Tepi kiri-kanan dibuat lebih gelap agar konten tetap fokus. */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,16,16,0.72)_0%,transparent_14%,transparent_86%,rgba(16,16,16,0.72)_100%)]" />

      <div className="dither absolute inset-0" />
      <div className="grain absolute inset-0" />
    </div>
  );
}
