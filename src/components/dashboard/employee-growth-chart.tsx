"use client";

import * as React from "react";
import { TrendingUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EMPLOYEE_GROWTH_TREND } from "@/data/employees";
import { cn } from "@/lib/utils";

interface EmployeeGrowthChartProps {
  currentTotal: number;
}

export function EmployeeGrowthChart({
  currentTotal,
}: EmployeeGrowthChartProps) {
  const { t } = useTranslation();
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(11);

  const data = React.useMemo(() => {
    const items = [...EMPLOYEE_GROWTH_TREND];
    const lastIdx = items.length - 1;
    const diff = currentTotal - items[lastIdx].headcount;
    items[lastIdx] = {
      ...items[lastIdx],
      headcount: currentTotal,
      joined: Math.max(0, items[lastIdx].joined + diff),
    };
    return items;
  }, [currentTotal]);

  const maxHeadcount = Math.max(...data.map((d) => d.headcount), 250);
  const minHeadcount = Math.min(...data.map((d) => d.headcount)) - 15;
  const activeItem = data[hoveredIdx ?? data.length - 1];

  return (
    <Card className="flex h-full flex-col border-border/80 bg-card shadow-xs">
      <CardHeader className="flex flex-col gap-2 pb-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle className="text-base font-semibold">
            {t("dashboard.employeeGrowth")}
          </CardTitle>
          <CardDescription>{t("dashboard.employeeGrowthDesc")}</CardDescription>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-border/80 bg-muted/40 px-3 py-1.5 text-xs">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="size-3.5 text-primary" />
            <span className="font-semibold text-foreground">
              {activeItem.month} 2026:
            </span>
          </div>
          <span className="font-medium text-foreground tabular-nums">
            {activeItem.headcount} {t("dashboard.totalLabel")}
          </span>
          <span className="font-medium text-emerald-600 dark:text-emerald-400 tabular-nums">
            +{activeItem.joined} {t("dashboard.joinedLabel")}
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-end pt-4">
        <div className="flex h-56 items-end gap-2 sm:gap-3">
          {data.map((item, idx) => {
            const heightPct = Math.round(
              ((item.headcount - minHeadcount) /
                Math.max(1, maxHeadcount - minHeadcount)) *
                82 +
                18
            );
            const isActive = (hoveredIdx ?? data.length - 1) === idx;

            return (
              <div
                key={item.month}
                onMouseEnter={() => setHoveredIdx(idx)}
                className="group flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-2"
              >
                <span
                  className={cn(
                    "text-[10px] font-semibold tabular-nums transition-opacity",
                    isActive
                      ? "text-primary opacity-100"
                      : "text-muted-foreground opacity-0 group-hover:opacity-100"
                  )}
                >
                  {item.headcount}
                </span>

                <div className="relative flex w-full flex-1 items-end justify-center">
                  <div
                    className={cn(
                      "w-full max-w-[30px] rounded-t-md transition-all duration-300",
                      isActive
                        ? "bg-primary shadow-sm"
                        : "bg-emerald-200/80 group-hover:bg-emerald-400 dark:bg-emerald-950/75 dark:group-hover:bg-emerald-700"
                    )}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>

                <div className="flex flex-col items-center">
                  <span
                    className={cn(
                      "text-[11px] font-medium",
                      isActive ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {item.month}
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 tabular-nums">
                    +{item.joined}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
