import {
  AlertTriangle,
  CheckCircle2,
  Info,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NoticeVariant = "warning" | "error" | "info" | "success";

const variants: Record<
  NoticeVariant,
  { box: string; icon: typeof AlertTriangle }
> = {
  warning: {
    box: "border-amber-500/30 bg-amber-500/10 text-amber-100",
    icon: AlertTriangle,
  },
  error: {
    box: "border-red-500/35 bg-red-500/10 text-red-100",
    icon: XCircle,
  },
  info: {
    box: "border-sky-500/30 bg-sky-500/10 text-sky-100",
    icon: Info,
  },
  success: {
    box: "border-emerald-500/30 bg-emerald-500/10 text-emerald-100",
    icon: CheckCircle2,
  },
};

export function AdminNotice({
  variant = "warning",
  title,
  children,
  className,
}: {
  variant?: NoticeVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { box, icon: Icon } = variants[variant];

  return (
    <div
      role={variant === "error" ? "alert" : undefined}
      className={cn(
        "mb-4 flex gap-3 rounded-xl border px-4 py-3 text-sm",
        box,
        className,
      )}
    >
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div className="min-w-0 flex-1 wrap-break-word">
        {title ? <p className="font-medium">{title}</p> : null}
        <div className={cn(title && "mt-1 opacity-90")}>{children}</div>
      </div>
    </div>
  );
}
