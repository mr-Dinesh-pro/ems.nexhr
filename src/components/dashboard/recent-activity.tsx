"use client";

import {
  CalendarCheck2,
  CalendarOff,
  CreditCard,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ActivityItem, ActivityType } from "@/types";

const ACTIVITY_META: Record<
  ActivityType,
  { icon: typeof UserPlus; badge: string }
> = {
  employee_joined: {
    icon: UserPlus,
    badge:
      "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
  },
  leave_submitted: {
    icon: CalendarOff,
    badge:
      "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
  },
  profile_updated: {
    icon: UserCheck,
    badge:
      "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
  },
  attendance_marked: {
    icon: CalendarCheck2,
    badge:
      "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
  },
  payroll_processed: {
    icon: CreditCard,
    badge: "bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400",
  },
};

interface RecentActivityProps {
  activities: ActivityItem[];
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const { t } = useTranslation();

  return (
    <Card className="flex h-full flex-col overflow-hidden border-border/80 bg-card shadow-xs">
      <CardHeader className="border-b border-border/50 pb-3">
        <CardTitle className="text-base font-semibold">
          {t("dashboard.recentActivities")}
        </CardTitle>
        <CardDescription>{t("dashboard.recentActivitiesDesc")}</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-between pt-4">
        <div className="relative space-y-4 before:absolute before:top-2 before:bottom-2 before:start-4 before:w-px before:bg-border">
          {activities.slice(0, 6).map((item) => {
            const meta = ACTIVITY_META[item.type];
            const Icon = meta.icon;
            return (
              <div key={item.id} className="relative flex gap-3 ps-1">
                <div
                  className={`relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full ring-4 ring-card ${meta.badge}`}
                >
                  <Icon className="size-3.5" />
                </div>
                <div className="min-w-0 flex-1 space-y-0.5 pt-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    <p className="min-w-0 text-sm font-medium leading-snug text-foreground">
                      {item.title}
                    </p>
                    <span className="shrink-0 text-[11px] font-medium text-muted-foreground">
                      {item.timestamp}
                    </span>
                  </div>
                  <p className="break-words text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <p className="text-[11px] font-medium text-muted-foreground/80">
                    {t("dashboard.byActor", { actor: item.actor })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
