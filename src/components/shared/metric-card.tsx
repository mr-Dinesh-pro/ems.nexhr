import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone: string;
  className?: string;
}

export function MetricCard({
  label,
  value,
  icon: Icon,
  tone,
  className,
}: MetricCardProps) {
  return (
    <Card
      className={cn(
        "h-full min-h-[104px] border-border/80 bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm",
        className
      )}
    >
      <CardContent className="flex h-full items-center justify-between gap-3 p-5">
        <div className="min-w-0 flex-1 space-y-1">
          <p className="truncate text-xs font-medium text-muted-foreground">
            {label}
          </p>
          <p className="truncate text-2xl font-bold tracking-tight text-foreground tabular-nums">
            {value}
          </p>
        </div>
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-xl",
            tone
          )}
        >
          <Icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  );
}
