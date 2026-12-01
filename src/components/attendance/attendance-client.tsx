"use client";

import * as React from "react";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import {
  CalendarClock,
  CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClockAlert,
  Download,
  Search,
  UserCheck,
  UserX,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { EmployeeAvatar } from "@/components/shared/employee-avatar";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAttendanceMutation, useAttendanceQuery } from "@/hooks/use-hr-queries";
import { ATTENDANCE_STATUSES, TODAY_ISO } from "@/lib/constants";
import { downloadCSV, formatDate } from "@/lib/formatters";
import { useHRStore } from "@/store/use-hr-store";
import { AttendanceStatus } from "@/types";

export function AttendanceClient() {
  const { t } = useTranslation();
  const employees = useHRStore((s) => s.employees);
  const departments = useHRStore((s) => s.departments);

  const [selectedDate, setSelectedDate] = React.useState(TODAY_ISO);
  const [calendarOpen, setCalendarOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [departmentFilter, setDepartmentFilter] = React.useState("all");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [page, setPage] = React.useState(1);
  const pageSize = 12;

  const [markDialogOpen, setMarkDialogOpen] = React.useState(false);
  const [markEmployeeId, setMarkEmployeeId] = React.useState(
    employees[0]?.id ?? "EMP-1001"
  );
  const [markStatus, setMarkStatus] =
    React.useState<AttendanceStatus>("Present");

  const { data: dayRecords } = useAttendanceQuery(selectedDate);
  const attendanceMutation = useAttendanceMutation();

  const mergedRecords = React.useMemo(() => {
    const map = new Map(dayRecords.map((r) => [r.employeeId, r]));
    return employees.map((emp) => {
      const existing = map.get(emp.id);
      if (existing) return existing;
      return {
        id: `ATT-${selectedDate}-${emp.id}`,
        employeeId: emp.id,
        employeeName: emp.fullName,
        department: emp.department,
        date: selectedDate,
        checkIn: emp.status === "On Leave" ? null : "09:10 AM",
        checkOut: emp.status === "On Leave" ? null : "06:15 PM",
        workingHours: emp.status === "On Leave" ? "0h 00m" : "9h 05m",
        status: (emp.status === "On Leave"
          ? "On Leave"
          : "Present") as AttendanceStatus,
      };
    });
  }, [dayRecords, employees, selectedDate]);

  const totalCount = mergedRecords.length;
  const presentCount = mergedRecords.filter(
    (r) => r.status === "Present" || r.status === "Late"
  ).length;
  const absentCount = mergedRecords.filter((r) => r.status === "Absent").length;
  const lateCount = mergedRecords.filter((r) => r.status === "Late").length;
  const attendancePct =
    totalCount > 0 ? ((presentCount / totalCount) * 100).toFixed(1) : "0.0";

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return mergedRecords.filter((rec) => {
      if (departmentFilter !== "all" && rec.department !== departmentFilter) {
        return false;
      }
      if (statusFilter !== "all" && rec.status !== statusFilter) {
        return false;
      }
      if (q) {
        return (
          rec.employeeName.toLowerCase().includes(q) ||
          rec.employeeId.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [mergedRecords, search, departmentFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const handleQuickMark = async (
    employeeId: string,
    employeeName: string,
    status: AttendanceStatus
  ) => {
    await attendanceMutation.mutateAsync({
      employeeId,
      date: selectedDate,
      status,
    });
    toast.success(`Marked ${employeeName} as ${status}`);
  };

  const handleMarkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find((item) => item.id === markEmployeeId);
    if (!emp) return;
    await attendanceMutation.mutateAsync({
      employeeId: emp.id,
      date: selectedDate,
      status: markStatus,
    });
    toast.success(
      `Attendance marked: ${emp.fullName} (${markStatus}) on ${formatDate(selectedDate)}`
    );
    setMarkDialogOpen(false);
  };

  const handleExport = () => {
    downloadCSV(
      `nexhr-attendance-${selectedDate}.csv`,
      [
        "Employee ID",
        "Employee Name",
        "Department",
        "Date",
        "Check In",
        "Check Out",
        "Working Hours",
        "Status",
      ],
      filtered.map((r) => [
        r.employeeId,
        r.employeeName,
        r.department,
        r.date,
        r.checkIn ?? "—",
        r.checkOut ?? "—",
        r.workingHours,
        r.status,
      ])
    );
    toast.success(`Exported attendance log for ${formatDate(selectedDate)}`);
  };

  const summaryCards = [
    {
      label: t("attendance.totalEmployees"),
      value: totalCount,
      icon: Users,
      tone: "text-indigo-600 bg-indigo-50 dark:bg-indigo-500/15 dark:text-indigo-400",
    },
    {
      label: t("attendance.presentToday"),
      value: presentCount,
      icon: UserCheck,
      tone: "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 dark:text-emerald-400",
    },
    {
      label: t("attendance.absent"),
      value: absentCount,
      icon: UserX,
      tone: "text-rose-600 bg-rose-50 dark:bg-rose-500/15 dark:text-rose-400",
    },
    {
      label: t("attendance.lateArrivals"),
      value: lateCount,
      icon: ClockAlert,
      tone: "text-amber-600 bg-amber-50 dark:bg-amber-500/15 dark:text-amber-400",
    },
    {
      label: t("attendance.attendanceRate"),
      value: `${attendancePct}%`,
      icon: CheckCircle2,
      tone: "text-violet-600 bg-violet-50 dark:bg-violet-500/15 dark:text-violet-400",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("attendance.title")}
        description={t("attendance.description")}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="me-1.5 size-4" />
              {t("attendance.exportLog")}
            </Button>
            <Button size="sm" onClick={() => setMarkDialogOpen(true)}>
              <CalendarClock className="me-1.5 size-4" />
              {t("attendance.markAttendance")}
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.label} className="border-border/80 bg-card shadow-xs">
              <CardContent className="flex items-center justify-between gap-2 p-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    {card.label}
                  </p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">
                    {card.value}
                  </p>
                </div>
                <div
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${card.tone}`}
                >
                  <Icon className="size-4.5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="border-border/80 bg-card shadow-xs">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2.5">
              <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-48 justify-start font-normal"
                  >
                    <CalendarIcon className="me-2 size-4 text-muted-foreground" />
                    {formatDate(selectedDate)}
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={parseISO(selectedDate)}
                    onSelect={(date) => {
                      if (date) {
                        setSelectedDate(format(date, "yyyy-MM-dd"));
                        setCalendarOpen(false);
                        setPage(1);
                      }
                    }}
                  />
                </PopoverContent>
              </Popover>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 start-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder={t("attendance.searchPlaceholder")}
                  className="ps-8"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Select
                value={departmentFilter}
                onValueChange={(val) => {
                  setDepartmentFilter(val ?? "all");
                  setPage(1);
                }}
              >
                <SelectTrigger className="w-44">
                  <SelectValue placeholder={t("common.allDepartments")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {t("common.allDepartments")}
                  </SelectItem>
                  {departments.map((d) => (
                    <SelectItem key={d.id} value={d.name}>
                      {t(`departmentsMap.${d.name}`, { defaultValue: d.name })}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={statusFilter}
                onValueChange={(val) => {
                  setStatusFilter(val ?? "all");
                  setPage(1);
                }}
              >
                <SelectTrigger className="w-36">
                  <SelectValue placeholder={t("common.allStatuses")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {t("common.allStatuses")}
                  </SelectItem>
                  {ATTENDANCE_STATUSES.map((st) => (
                    <SelectItem key={st} value={st}>
                      {t(`statuses.${st}`, { defaultValue: st })}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/80 bg-card shadow-xs">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="ps-5">{t("common.employee")}</TableHead>
                  <TableHead>{t("common.employeeId")}</TableHead>
                  <TableHead>{t("common.department")}</TableHead>
                  <TableHead>{t("attendance.checkIn")}</TableHead>
                  <TableHead>{t("attendance.checkOut")}</TableHead>
                  <TableHead>{t("attendance.workingHours")}</TableHead>
                  <TableHead>{t("common.status")}</TableHead>
                  <TableHead className="pe-5 text-end">
                    {t("attendance.updateStatus")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginated.map((rec) => (
                  <TableRow
                    key={rec.id}
                    className="transition-colors hover:bg-muted/40"
                  >
                    <TableCell className="ps-5">
                      <Link
                        href={`/employees/${rec.employeeId}`}
                        className="flex items-center gap-2.5 hover:text-primary"
                      >
                        <EmployeeAvatar name={rec.employeeName} size="sm" />
                        <span className="text-sm font-medium">
                          {rec.employeeName}
                        </span>
                      </Link>
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {rec.employeeId}
                    </TableCell>
                    <TableCell className="text-sm">
                      {t(`departmentsMap.${rec.department}`, {
                        defaultValue: rec.department,
                      })}
                    </TableCell>
                    <TableCell className="text-sm tabular-nums">
                      {rec.checkIn ?? "—"}
                    </TableCell>
                    <TableCell className="text-sm tabular-nums">
                      {rec.checkOut ?? "—"}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground tabular-nums">
                      {rec.workingHours}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={rec.status} />
                    </TableCell>
                    <TableCell className="pe-5 text-end">
                      <Select
                        value={rec.status}
                        onValueChange={(val) => {
                          if (val) {
                            handleQuickMark(
                              rec.employeeId,
                              rec.employeeName,
                              val as AttendanceStatus
                            );
                          }
                        }}
                      >
                        <SelectTrigger size="sm" className="ms-auto w-28">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ATTENDANCE_STATUSES.map((st) => (
                            <SelectItem key={st} value={st}>
                              {t(`statuses.${st}`, { defaultValue: st })}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-border px-5 py-3.5 text-xs text-muted-foreground sm:flex-row">
            <p className="tabular-nums">
              {t("common.showing")} {(safePage - 1) * pageSize + 1}–
              {Math.min(safePage * pageSize, filtered.length)} {t("common.of")}{" "}
              {filtered.length} {t("attendance.records")}
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="me-1 size-4 rtl:rotate-180" />
                {t("common.prevShort")}
              </Button>
              <span className="px-2 font-medium text-foreground tabular-nums">
                {t("common.page")} {safePage} {t("common.of")} {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                {t("common.next")}
                <ChevronRight className="ms-1 size-4 rtl:rotate-180" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={markDialogOpen} onOpenChange={setMarkDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("attendance.modalTitle")}</DialogTitle>
            <DialogDescription>
              {t("attendance.modalDesc", { date: formatDate(selectedDate) })}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleMarkSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label>{t("common.employee")}</Label>
              <Select
                value={markEmployeeId}
                onValueChange={(val) => val && setMarkEmployeeId(val)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {employees.slice(0, 40).map((emp) => (
                    <SelectItem key={emp.id} value={emp.id}>
                      {emp.id} — {emp.fullName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>{t("attendance.attendanceStatus")}</Label>
              <Select
                value={markStatus}
                onValueChange={(val) =>
                  val && setMarkStatus(val as AttendanceStatus)
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ATTENDANCE_STATUSES.map((st) => (
                    <SelectItem key={st} value={st}>
                      {t(`statuses.${st}`, { defaultValue: st })}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setMarkDialogOpen(false)}
              >
                {t("common.cancel")}
              </Button>
              <Button type="submit">{t("attendance.saveAttendance")}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
