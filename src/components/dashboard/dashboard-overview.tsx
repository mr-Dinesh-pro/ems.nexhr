"use client";

import Link from "next/link";
import {
  Briefcase,
  CalendarDays,
  CalendarOff,
  MapPin,
  Plus,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { AttendanceChart } from "@/components/dashboard/attendance-chart";
import { DepartmentChart } from "@/components/dashboard/department-chart";
import { EmployeeGrowthChart } from "@/components/dashboard/employee-growth-chart";
import { LeaveStatsCard } from "@/components/dashboard/leave-stats-card";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { RecentEmployeesTable } from "@/components/dashboard/recent-employees-table";
import { StatCard } from "@/components/dashboard/stat-card";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { TODAY_ISO } from "@/lib/constants";
import { useHRStore } from "@/store/use-hr-store";

export function DashboardOverview() {
  const { t } = useTranslation();
  const employees = useHRStore((s) => s.employees);
  const attendance = useHRStore((s) => s.attendance);
  const leaves = useHRStore((s) => s.leaves);
  const jobs = useHRStore((s) => s.jobs);
  const departments = useHRStore((s) => s.departments);
  const activities = useHRStore((s) => s.activities);

  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(
    (e) => e.status === "Active"
  ).length;
  const inactiveEmployees = employees.filter(
    (e) => e.status === "Inactive"
  ).length;
  const activePct =
    totalEmployees > 0
      ? Math.round((activeEmployees / totalEmployees) * 100)
      : 0;
  const todayAttendance = attendance.filter((a) => a.date === TODAY_ISO);
  const presentToday = todayAttendance.filter(
    (a) => a.status === "Present" || a.status === "Late"
  ).length;
  const absentToday = todayAttendance.filter((a) => a.status === "Absent").length;
  const onLeaveToday = todayAttendance.filter(
    (a) => a.status === "On Leave"
  ).length;
  const openPositions = jobs.filter((j) => j.status === "Open").length;

  const attendancePct =
    totalEmployees > 0 ? Math.round((presentToday / totalEmployees) * 100) : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("dashboard.title")}
        description={t("dashboard.description")}
        actions={
          <>
            <Button variant="outline" size="sm" asChild>
              <Link href="/attendance">{t("dashboard.markAttendance")}</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/employees?action=add">
                <Plus className="me-1.5 size-4" />
                {t("dashboard.addEmployee")}
              </Link>
            </Button>
          </>
        }
      />

      {/* Saudi Corporate Executive Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/[0.06] via-card to-amber-500/[0.06] px-4 py-2.5 text-xs shadow-xs">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 dark:text-emerald-300">
            <MapPin className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            {t("dashboard.ksaHubLabel")}
          </span>
          <span className="hidden h-3.5 w-px bg-border sm:inline-block" />
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <CalendarDays className="size-3.5 text-primary" />
            {t("dashboard.ksaWorkweek")}
          </span>
          <span className="hidden h-3.5 w-px bg-border sm:inline-block" />
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <ShieldCheck className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            {t("dashboard.wpsGosiSynced")}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-semibold text-emerald-700 dark:text-emerald-300">
            {t("dashboard.nitaqatTier")}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-semibold text-amber-700 dark:text-amber-300">
            <Sparkles className="size-3" />
            {t("dashboard.saudiVisionTag")}
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={t("dashboard.totalEmployees")}
          value={totalEmployees}
          change={`${activePct}%`}
          trend="up"
          comparisonText={t("dashboard.activeWorkforceSummary", {
            active: activeEmployees,
            inactive: inactiveEmployees,
          })}
          icon={Users}
          accentColor="indigo"
          progressValue={activePct}
        />
        <StatCard
          title={t("dashboard.presentToday")}
          value={presentToday}
          change="+1.8%"
          trend="up"
          comparisonText={`${attendancePct}${t("dashboard.attendanceRateSuffix")}`}
          icon={UserCheck}
          accentColor="emerald"
          progressValue={attendancePct}
        />
        <StatCard
          title={t("dashboard.onLeave")}
          value={onLeaveToday}
          change="-5.3%"
          trend="down"
          comparisonText={t("common.vsPreviousMonth")}
          icon={CalendarOff}
          accentColor="amber"
          progressValue={
            Math.round((onLeaveToday / Math.max(1, totalEmployees)) * 100) * 4
          }
        />
        <StatCard
          title={t("dashboard.openPositions")}
          value={openPositions}
          change="+2"
          trend="up"
          comparisonText={t("dashboard.acrossDepartments", {
            count: departments.length,
          })}
          icon={Briefcase}
          accentColor="violet"
          progressValue={68}
        />
      </div>

      {/* Primary Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <EmployeeGrowthChart currentTotal={totalEmployees} />
        </div>
        <div className="lg:col-span-5">
          <DepartmentChart employees={employees} />
        </div>
      </div>

      {/* Attendance & Leave Analytics Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <AttendanceChart
          present={presentToday}
          absent={absentToday}
          onLeave={onLeaveToday}
        />
        <LeaveStatsCard leaves={leaves} />
      </div>

      {/* Recent Employees & Activity Timeline */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <RecentEmployeesTable employees={employees} />
        </div>
        <div className="xl:col-span-4">
          <RecentActivity activities={activities} />
        </div>
      </div>
    </div>
  );
}
