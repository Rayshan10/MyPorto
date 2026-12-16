import { getSkillGroups } from "@/lib/data";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SectionDecor } from "@/components/shared/section-decor";

export async function SkillsSection() {
  const groups = await getSkillGroups();
  const total = groups.reduce((count, group) => count + group.items.length, 0);

  return (
    <section id="keahlian" className="section">
      <SectionDecor index="04" />
      <div className="container-page">
        <Reveal>
          <SectionHeading
            index="04"
            label="Keahlian"
            title="Alat yang dipakai, bukan sekadar dicantumkan."
            description="Dikelompokkan berdasarkan peran — setiap teknologi di bawah ini pernah dipakai di proyek nyata atau magang."
          />
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-foreground/25 pt-3 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
          <span className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-brand" aria-hidden />
            Kelompok keahlian
          </span>
          <span>
            <span className="text-brand">
              {String(groups.length).padStart(2, "0")}
            </span>{" "}
            kelompok
            <span className="hidden sm:inline"> · {total} teknologi</span>
          </span>
        </div>

        <Reveal className="mt-5">
          <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group, index) => (
              <div
                key={group.category}
                className="group bg-background p-5 transition-colors duration-300 hover:bg-brand/[0.04] sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-foreground">
                    <span className="text-brand">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-4 bg-border" aria-hidden />
                    {group.category}
                  </h3>
                  <span className="font-mono text-[0.55rem] text-brand/70">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                <ul className="mt-4 grid grid-cols-2 gap-x-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="group/item flex items-center gap-2 border-b border-border/60 py-1.5"
                    >
                      <span
                        aria-hidden
                        className="size-1 shrink-0 rounded-full bg-brand/40 transition-colors duration-200 group-hover/item:bg-brand"
                      />
                      <span className="text-[0.8rem] leading-snug text-muted-foreground transition-colors duration-200 group-hover/item:text-foreground sm:text-sm">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
