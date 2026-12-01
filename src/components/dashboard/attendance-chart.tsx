"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface AttendanceChartProps {
  present: number;
  absent: number;
  onLeave: number;
}

export function AttendanceChart({
  present,
  absent,
  onLeave,
}: AttendanceChartProps) {
  const total = Math.max(1, present + absent + onLeave);
  const presentPct = Math.round((present / total) * 1000) / 10;
  const absentPct = Math.round((absent / total) * 1000) / 10;
  const leavePct = Math.round((onLeave / total) * 1000) / 10;

  const items = [
    {
      label: "Present",
      count: present,
      pct: presentPct,
      dot: "bg-emerald-500",
    },
    {
      label: "On Leave",
      count: onLeave,
      pct: leavePct,
      dot: "bg-amber-500",
    },
    {
      label: "Absent",
      count: absent,
      pct: absentPct,
      dot: "bg-rose-500",
    },
  ];

  return (
    <Card className="border-border/80 bg-card shadow-xs">
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
        <div>
          <CardTitle className="text-base font-semibold">
            Attendance Overview
          </CardTitle>
          <CardDescription>Daily workforce check-in snapshot</CardDescription>
        </div>
        <Button variant="ghost" size="xs" asChild>
          <Link href="/attendance">
            Details
            <ArrowRight className="ml-1 size-3.5" />
          </Link>
        </Button>
      </CardHeader>

      <CardContent className="space-y-5 pt-2">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-3xl font-bold tracking-tight tabular-nums">
              {presentPct}%
            </span>
            <span className="ml-2 text-xs text-muted-foreground">
              attendance rate today
            </span>
          </div>
          <span className="text-xs font-medium text-muted-foreground tabular-nums">
            {total} total staff
          </span>
        </div>

        <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="bg-emerald-500 transition-all duration-300"
            style={{ width: `${presentPct}%` }}
            title={`Present: ${present}`}
          />
          <div
            className="bg-amber-500 transition-all duration-300"
            style={{ width: `${leavePct}%` }}
            title={`On Leave: ${onLeave}`}
          />
          <div
            className="bg-rose-500 transition-all duration-300"
            style={{ width: `${absentPct}%` }}
            title={`Absent: ${absent}`}
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {items.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-border/70 bg-muted/30 p-3"
            >
              <div className="flex items-center gap-1.5">
                <span className={`size-2 rounded-full ${item.dot}`} />
                <span className="text-xs font-medium text-muted-foreground">
                  {item.label}
                </span>
              </div>
              <p className="mt-1.5 text-xl font-bold text-foreground tabular-nums">
                {item.count}
              </p>
              <p className="text-[11px] text-muted-foreground tabular-nums">
                {item.pct}% of staff
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
