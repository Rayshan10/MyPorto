import { cn } from "@/lib/utils";

type TechBadgeProps = {
  children: string;
  className?: string;
};

export function TechBadge({ children, className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center border border-brand/25 bg-brand/[0.04] px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-foreground/70",
        className,
      )}
    >
      {children}
    </span>
  );
}
