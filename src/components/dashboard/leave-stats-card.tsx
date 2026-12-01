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

  const approvedPct = Math.round((approved / total) * 1000) / 10;
  const pendingPct = Math.round((pending / total) * 1000) / 10;
  const rejectedPct = Math.round((rejected / total) * 1000) / 10;

  const rows = [
    {
      label: t("dashboard.approvedLeaves"),
      shortLabel: t("statuses.Approved"),
      count: approved,
      pct: Math.round((approved / total) * 100),
      icon: CheckCircle2,
      dot: "bg-emerald-500",
      color: "text-emerald-600 dark:text-emerald-400",
      bar: "bg-emerald-500",
    },
    {
      label: t("dashboard.pendingRequests"),
      shortLabel: t("statuses.Pending"),
      count: pending,
      pct: Math.round((pending / total) * 100),
      icon: Clock3,
      dot: "bg-amber-500",
      color: "text-amber-600 dark:text-amber-400",
      bar: "bg-amber-500",
    },
    {
      label: t("dashboard.rejectedRequests"),
      shortLabel: t("statuses.Rejected"),
      count: rejected,
      pct: Math.round((rejected / total) * 100),
      icon: XCircle,
      dot: "bg-rose-500",
      color: "text-rose-600 dark:text-rose-400",
      bar: "bg-rose-500",
    },
  ];

  return (
    <Card className="flex h-full flex-col border-border/80 bg-card shadow-xs">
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

      <CardContent className="flex flex-1 flex-col justify-between space-y-5 pt-2">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-3xl font-bold tracking-tight tabular-nums">
              {approvedPct}%
            </span>
            <span className="ms-2 text-xs text-muted-foreground">
              {t("dashboard.approvalRate")}
            </span>
          </div>
          <span className="text-xs font-medium text-muted-foreground tabular-nums">
            {t("dashboard.totalRequestsCount", { count: leaves.length })}
          </span>
        </div>

        <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="bg-emerald-500 transition-all duration-300"
            style={{ width: `${approvedPct}%` }}
            title={`${t("dashboard.approvedLeaves")}: ${approved}`}
          />
          <div
            className="bg-amber-500 transition-all duration-300"
            style={{ width: `${pendingPct}%` }}
            title={`${t("dashboard.pendingRequests")}: ${pending}`}
          />
          <div
            className="bg-rose-500 transition-all duration-300"
            style={{ width: `${rejectedPct}%` }}
            title={`${t("dashboard.rejectedRequests")}: ${rejected}`}
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {rows.map((row) => {
            const Icon = row.icon;
            return (
              <div
                key={row.label}
                className="rounded-xl border border-border/70 bg-muted/30 p-3"
              >
                <div className="flex items-center justify-between gap-1">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span className={`size-2 shrink-0 rounded-full ${row.dot}`} />
                    <span className="truncate text-xs font-medium text-muted-foreground">
                      {row.shortLabel}
                    </span>
                  </div>
                  <Icon className={`size-3.5 shrink-0 ${row.color}`} />
                </div>
                <p className="mt-1.5 text-xl font-bold text-foreground tabular-nums">
                  {row.count}
                </p>
                <p className="text-[11px] text-muted-foreground tabular-nums">
                  {row.pct}% {t("common.of")} {leaves.length}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
