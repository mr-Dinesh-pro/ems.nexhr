"use client";

import * as React from "react";
import { useTranslation } from "react-i18next";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DEPARTMENT_COLORS } from "@/lib/constants";
import { Employee } from "@/types";

interface DepartmentChartProps {
  employees: Employee[];
}

export function DepartmentChart({ employees }: DepartmentChartProps) {
  const { t } = useTranslation();
  const [hoveredDept, setHoveredDept] = React.useState<string | null>(null);

  const distribution = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const emp of employees) {
      counts.set(emp.department, (counts.get(emp.department) ?? 0) + 1);
    }
    const total = Math.max(1, employees.length);
    return Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        count,
        percent: Math.round((count / total) * 1000) / 10,
        color: DEPARTMENT_COLORS[name] ?? "#6366f1",
      }))
      .sort((a, b) => b.count - a.count);
  }, [employees]);

  const total = employees.length;
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  const segments = React.useMemo(() => {
    return distribution.reduce<
      Array<
        (typeof distribution)[number] & {
          dasharray: string;
          dashoffset: number;
        }
      >
    >((acc, item, index) => {
      const length = total > 0 ? (item.count / total) * circumference : 0;
      const prevOffset =
        index === 0
          ? 0
          : acc
              .slice(0, index)
              .reduce(
                (sum, prev) =>
                  sum + (total > 0 ? (prev.count / total) * circumference : 0),
                0
              );
      acc.push({
        ...item,
        dasharray: `${length} ${circumference - length}`,
        dashoffset: -prevOffset,
      });
      return acc;
    }, []);
  }, [distribution, total, circumference]);

  const activeSeg = segments.find((s) => s.name === hoveredDept);

  return (
    <Card className="flex h-full flex-col border-border/80 bg-card shadow-xs">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">
          {t("dashboard.departmentDistribution")}
        </CardTitle>
        <CardDescription>
          {t("dashboard.departmentDistributionDesc")}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 items-center pt-2">
        <div className="flex w-full flex-col items-center gap-6 sm:flex-row">
          <div className="relative flex size-40 shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 144 144"
              className="size-full -rotate-90"
              aria-label={t("dashboard.departmentDistribution")}
            >
              <circle
                cx="72"
                cy="72"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="18"
                className="text-muted/50"
              />
              {segments.map((seg) => (
                <circle
                  key={seg.name}
                  cx="72"
                  cy="72"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={hoveredDept === seg.name ? 22 : 18}
                  strokeDasharray={seg.dasharray}
                  strokeDashoffset={seg.dashoffset}
                  className="cursor-pointer transition-all duration-200"
                  onMouseEnter={() => setHoveredDept(seg.name)}
                  onMouseLeave={() => setHoveredDept(null)}
                />
              ))}
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-bold text-foreground tabular-nums">
                {activeSeg ? activeSeg.count : total}
              </span>
              <span className="max-w-[84px] truncate text-[11px] font-medium text-muted-foreground">
                {activeSeg
                  ? t(`departmentsMap.${activeSeg.name}`, {
                      defaultValue: activeSeg.name,
                    })
                  : t("dashboard.totalStaff")}
              </span>
            </div>
          </div>

          <div className="w-full flex-1 space-y-2.5">
            {segments.map((item) => (
              <div
                key={item.name}
                onMouseEnter={() => setHoveredDept(item.name)}
                onMouseLeave={() => setHoveredDept(null)}
                className="flex cursor-pointer items-center justify-between gap-2 rounded-md px-2 py-1 text-xs transition-colors hover:bg-muted/60"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate font-medium text-foreground">
                    {t(`departmentsMap.${item.name}`, {
                      defaultValue: item.name,
                    })}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2 tabular-nums">
                  <span className="font-semibold text-foreground">
                    {item.count}
                  </span>
                  <span className="w-10 text-end text-muted-foreground">
                    {item.percent}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
