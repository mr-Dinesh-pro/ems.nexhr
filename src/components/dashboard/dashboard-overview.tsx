"use client";

import Link from "next/link";
import { Briefcase, CalendarOff, Plus, UserCheck, Users } from "lucide-react";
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
  const employees = useHRStore((s) => s.employees);
  const attendance = useHRStore((s) => s.attendance);
  const leaves = useHRStore((s) => s.leaves);
  const jobs = useHRStore((s) => s.jobs);
  const activities = useHRStore((s) => s.activities);

  const totalEmployees = employees.length;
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
        title="Executive Overview"
        description="Real-time workforce metrics, attendance health, and people operations."
        actions={
          <>
            <Button variant="outline" size="sm" asChild>
              <Link href="/attendance">Mark Attendance</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/employees?action=add">
                <Plus className="mr-1.5 size-4" />
                Add Employee
              </Link>
            </Button>
          </>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Employees"
          value={totalEmployees}
          change="+4.2%"
          trend="up"
          comparisonText="vs. previous month"
          icon={Users}
          accentColor="indigo"
          progressValue={86}
        />
        <StatCard
          title="Present Today"
          value={presentToday}
          change="+1.8%"
          trend="up"
          comparisonText={`${attendancePct}% attendance rate`}
          icon={UserCheck}
          accentColor="emerald"
          progressValue={attendancePct}
        />
        <StatCard
          title="On Leave"
          value={onLeaveToday}
          change="-5.3%"
          trend="down"
          comparisonText="vs. previous month"
          icon={CalendarOff}
          accentColor="amber"
          progressValue={
            Math.round((onLeaveToday / Math.max(1, totalEmployees)) * 100) * 4
          }
        />
        <StatCard
          title="Open Positions"
          value={openPositions}
          change="+2 roles"
          trend="up"
          comparisonText="across 6 departments"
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
