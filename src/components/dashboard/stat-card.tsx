import { ArrowDownRight, ArrowUpRight, LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  change: string;
  trend: "up" | "down" | "neutral";
  comparisonText: string;
  icon: LucideIcon;
  accentColor?: "indigo" | "emerald" | "amber" | "violet" | "rose";
  progressValue?: number;
}

const ACCENT_CLASSES: Record<
  NonNullable<StatCardProps["accentColor"]>,
  { iconBg: string; bar: string }
> = {
  indigo: {
    iconBg:
      "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
    bar: "bg-indigo-600 dark:bg-indigo-500",
  },
  emerald: {
    iconBg:
      "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
    bar: "bg-emerald-500",
  },
  amber: {
    iconBg:
      "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
    bar: "bg-amber-500",
  },
  violet: {
    iconBg:
      "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
    bar: "bg-violet-500",
  },
  rose: {
    iconBg:
      "bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400",
    bar: "bg-rose-500",
  },
};

export function StatCard({
  title,
  value,
  change,
  trend,
  comparisonText,
  icon: Icon,
  accentColor = "indigo",
  progressValue = 75,
}: StatCardProps) {
  const accent = ACCENT_CLASSES[accentColor];

  return (
    <Card className="h-full min-h-[152px] border-border/80 bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="flex h-full flex-col justify-between p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1">
            <p className="truncate text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {title}
            </p>
            <p className="text-3xl font-bold tracking-tight text-foreground tabular-nums">
              {value}
            </p>
          </div>
          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-xl",
              accent.iconBg
            )}
          >
            <Icon className="size-5" />
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-0.5 rounded-full px-2 py-0.5 font-semibold",
                trend === "up"
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                  : trend === "down"
                    ? "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                    : "bg-muted text-muted-foreground"
              )}
            >
              {trend === "up" && <ArrowUpRight className="size-3.5" />}
              {trend === "down" && <ArrowDownRight className="size-3.5" />}
              {change}
            </span>
            <span className="truncate text-muted-foreground">
              {comparisonText}
            </span>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                accent.bar
              )}
              style={{
                width: `${Math.min(100, Math.max(8, progressValue))}%`,
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
