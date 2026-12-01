"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, XCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LeaveRequest } from "@/types";

interface LeaveStatsCardProps {
  leaves: LeaveRequest[];
}

export function LeaveStatsCard({ leaves }: LeaveStatsCardProps) {
  const { t } = useTranslation();
  const approved = leaves.filter((l) => l.status === "Approved").length;
  const pending = leaves.filter((l) => l.status === "Pending").length;
  const rejected = leaves.filter((l) => l.status === "Rejected").length;
  const total = Math.max(1, leaves.length);

  const rows = [
    {
      label: t("dashboard.approvedLeaves"),
      count: approved,
      pct: Math.round((approved / total) * 100),
      icon: CheckCircle2,
      color: "text-emerald-600 dark:text-emerald-400",
      bar: "bg-emerald-500",
    },
    {
      label: t("dashboard.pendingRequests"),
      count: pending,
      pct: Math.round((pending / total) * 100),
      icon: Clock3,
      color: "text-amber-600 dark:text-amber-400",
      bar: "bg-amber-500",
    },
    {
      label: t("dashboard.rejectedRequests"),
      count: rejected,
      pct: Math.round((rejected / total) * 100),
      icon: XCircle,
      color: "text-rose-600 dark:text-rose-400",
      bar: "bg-rose-500",
    },
  ];

  return (
    <Card className="border-border/80 bg-card shadow-xs">
      <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
        <div>
          <CardTitle className="text-base font-semibold">
            {t("dashboard.leaveStatistics")}
          </CardTitle>
          <CardDescription>
            {t("dashboard.leaveStatisticsDesc", { count: leaves.length })}
          </CardDescription>
        </div>
        <Button variant="ghost" size="xs" asChild>
          <Link href="/leaves">
            {t("dashboard.manage")}
            <ArrowRight className="ms-1 size-3.5 rtl:rotate-180" />
          </Link>
        </Button>
      </CardHeader>

      <CardContent className="space-y-4 pt-2">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div key={row.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Icon className={`size-4 ${row.color}`} />
                  <span className="font-medium text-foreground">
                    {row.label}
                  </span>
                </div>
                <div className="flex items-center gap-2 tabular-nums">
                  <span className="font-semibold text-foreground">
                    {row.count}
                  </span>
                  <span className="text-muted-foreground">({row.pct}%)</span>
                </div>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${row.bar}`}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
