"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Calendar,
  CreditCard,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Trash2,
  UserCheck,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { EmployeeFormSheet } from "@/components/employees/employee-form-sheet";
import { EmployeeAvatar } from "@/components/shared/employee-avatar";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEmployeeMutations } from "@/hooks/use-hr-queries";
import { formatDate, formatSAR } from "@/lib/formatters";
import { useHRStore } from "@/store/use-hr-store";

interface EmployeeDetailClientProps {
  id: string;
}

export function EmployeeDetailClient({ id }: EmployeeDetailClientProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const employees = useHRStore((s) => s.employees);
  const hasHydrated = useHRStore((s) => s.hasHydrated);
  const attendance = useHRStore((s) => s.attendance);
  const leaves = useHRStore((s) => s.leaves);
  const payroll = useHRStore((s) => s.payroll);
  const performance = useHRStore((s) => s.performance);
  const { removeMutation } = useEmployeeMutations();

  const [editOpen, setEditOpen] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);

  const employee = employees.find((e) => e.id === id);

  if (!employee && !hasHydrated) {
    return <PageSkeleton />;
  }

  if (!employee) {
    return (
      <Card className="border-border/80 bg-card shadow-xs">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <h2 className="text-lg font-semibold">
            {t("employees.notFoundTitle")}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("employees.notFoundDesc", { id })}
          </p>
          <Button variant="outline" className="mt-4" asChild>
            <Link href="/employees">
              <ArrowLeft className="me-1.5 size-4 rtl:rotate-180" />
              {t("employees.backToEmployees")}
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const empAttendance = attendance
    .filter((a) => a.employeeId === employee.id)
    .slice(0, 10);
  const empLeaves = leaves.filter((l) => l.employeeId === employee.id);
  const empPayroll = payroll.filter((p) => p.employeeId === employee.id);
  const empPerf = performance.find((p) => p.employeeId === employee.id);

  const handleDelete = async () => {
    await removeMutation.mutateAsync(employee.id);
    toast.success(`Removed ${employee.fullName} from directory`);
    router.push("/employees");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="ghost" size="sm" className="w-fit" asChild>
          <Link href="/employees">
            <ArrowLeft className="me-1.5 size-4 rtl:rotate-180" />
            {t("employees.backToEmployees")}
          </Link>
        </Button>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
            <Pencil className="me-1.5 size-4" />
            {t("employees.editProfile")}
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="me-1.5 size-4" />
            {t("common.delete")}
          </Button>
        </div>
      </div>

      <Card className="border-border/80 bg-card shadow-xs">
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <EmployeeAvatar
                name={employee.fullName}
                image={employee.profileImage}
                size="lg"
                className="size-16 text-lg"
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-xl font-bold tracking-tight text-foreground">
                    {employee.fullName}
                  </h1>
                  <StatusBadge status={employee.status} />
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  {employee.designation} ·{" "}
                  {t(`departmentsMap.${employee.department}`, {
                    defaultValue: employee.department,
                  })}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-muted-foreground">
                  <span className="font-mono font-medium text-foreground">
                    {employee.id}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3.5" />
                    {employee.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="size-3.5" />
                    {formatDate(employee.joiningDate)}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 rounded-xl border border-border/80 bg-muted/30 p-4 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-medium text-muted-foreground uppercase">
                  {t("employees.salaryCol")}
                </p>
                <p className="mt-0.5 text-base font-bold text-foreground tabular-nums">
                  {formatSAR(employee.salary)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-muted-foreground uppercase">
                  {t("employees.employmentType")}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {employee.employmentType}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[11px] font-medium text-muted-foreground uppercase">
                  {t("employees.reportingManager")}
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-foreground">
                  {employee.manager}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">
            {t("employees.tabOverview")}
          </TabsTrigger>
          <TabsTrigger value="attendance">
            {t("employees.tabAttendance", { count: empAttendance.length })}
          </TabsTrigger>
          <TabsTrigger value="leaves">
            {t("employees.tabLeaves", { count: empLeaves.length })}
          </TabsTrigger>
          <TabsTrigger value="payroll">{t("employees.tabPayroll")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="flex h-full flex-col border-border/80 bg-card shadow-xs">
              <CardHeader>
                <CardTitle className="text-base">
                  {t("employees.personalInfo")}
                </CardTitle>
                <CardDescription>
                  {t("employees.personalInfoDesc")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Mail className="size-4" /> {t("employees.corporateEmail")}
                  </span>
                  <span className="font-medium">{employee.email}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Phone className="size-4" /> {t("employees.phoneNumber")}
                  </span>
                  <span className="font-medium">{employee.phone}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <UserCheck className="size-4" /> {t("employees.gender")}
                  </span>
                  <span className="font-medium">{employee.gender}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Calendar className="size-4" />{" "}
                    {t("employees.dateOfBirth")}
                  </span>
                  <span className="font-medium">
                    {formatDate(employee.dateOfBirth)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="flex h-full flex-col border-border/80 bg-card shadow-xs">
              <CardHeader>
                <CardTitle className="text-base">
                  {t("employees.employmentSummary")}
                </CardTitle>
                <CardDescription>
                  {t("employees.employmentSummaryDesc")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Building2 className="size-4" /> {t("common.department")}
                  </span>
                  <span className="font-medium">
                    {t(`departmentsMap.${employee.department}`, {
                      defaultValue: employee.department,
                    })}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <MapPin className="size-4" /> {t("employees.officeHub")}
                  </span>
                  <span className="font-medium">{employee.location}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <CreditCard className="size-4" />{" "}
                    {t("employees.monthlyGross")}
                  </span>
                  <span className="font-medium tabular-nums">
                    {formatSAR(Math.round(employee.salary / 12))}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="text-muted-foreground">
                    {t("employees.reportingManager")}
                  </span>
                  <span className="font-medium">{employee.manager}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="attendance">
          <Card className="border-border/80 bg-card shadow-xs">
            <CardHeader>
              <CardTitle className="text-base">
                {t("employees.recentAttendanceLogs")}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="ps-5">Date</TableHead>
                    <TableHead>{t("attendance.checkIn")}</TableHead>
                    <TableHead>{t("attendance.checkOut")}</TableHead>
                    <TableHead>{t("attendance.workingHours")}</TableHead>
                    <TableHead className="pe-5 text-end">
                      {t("common.status")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {empAttendance.map((rec) => (
                    <TableRow key={rec.id}>
                      <TableCell className="ps-5 font-medium">
                        {formatDate(rec.date)}
                      </TableCell>
                      <TableCell>{rec.checkIn ?? "—"}</TableCell>
                      <TableCell>{rec.checkOut ?? "—"}</TableCell>
                      <TableCell className="tabular-nums">
                        {rec.workingHours}
                      </TableCell>
                      <TableCell className="pe-5 text-end">
                        <StatusBadge status={rec.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leaves">
          <Card className="border-border/80 bg-card shadow-xs">
            <CardHeader>
              <CardTitle className="text-base">
                {t("employees.leaveHistory")}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {empLeaves.length === 0 ? (
                <p className="p-6 text-sm text-muted-foreground">—</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="ps-5">
                        {t("leaves.leaveType")}
                      </TableHead>
                      <TableHead>{t("leaves.period")}</TableHead>
                      <TableHead>{t("leaves.days")}</TableHead>
                      <TableHead>{t("leaves.reason")}</TableHead>
                      <TableHead className="pe-5 text-end">
                        {t("common.status")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {empLeaves.map((l) => (
                      <TableRow key={l.id}>
                        <TableCell className="ps-5 font-medium">
                          {l.leaveType}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {formatDate(l.startDate)} – {formatDate(l.endDate)}
                        </TableCell>
                        <TableCell>{l.totalDays}d</TableCell>
                        <TableCell className="max-w-xs truncate text-muted-foreground">
                          {l.reason}
                        </TableCell>
                        <TableCell className="pe-5 text-end">
                          <StatusBadge status={l.status} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payroll">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="flex h-full flex-col border-border/80 bg-card shadow-xs">
              <CardHeader>
                <CardTitle className="text-base">
                  {t("employees.recentPayslips")}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="ps-5">Month</TableHead>
                      <TableHead>{t("payroll.netSalary")}</TableHead>
                      <TableHead className="pe-5 text-end">
                        {t("common.status")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {empPayroll.map((pay) => (
                      <TableRow key={pay.id}>
                        <TableCell className="ps-5 font-medium">
                          {pay.month}
                        </TableCell>
                        <TableCell className="font-semibold tabular-nums">
                          {formatSAR(pay.netSalary)}
                        </TableCell>
                        <TableCell className="pe-5 text-end">
                          <StatusBadge status={pay.paymentStatus} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="flex h-full flex-col border-border/80 bg-card shadow-xs">
              <CardHeader>
                <CardTitle className="text-base">
                  {t("employees.performanceAppraisal")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {empPerf ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-3xl font-bold tabular-nums">
                          {empPerf.score}/100
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(empPerf.lastReviewDate)}
                        </p>
                      </div>
                      <StatusBadge status={empPerf.rating} />
                    </div>
                    <Progress value={empPerf.score} />
                    <p className="text-sm text-muted-foreground">
                      {empPerf.feedback}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">—</p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <EmployeeFormSheet
        open={editOpen}
        onOpenChange={setEditOpen}
        employee={employee}
      />

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("employees.deleteDialogTitle")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("employees.deleteDialogDesc", {
                name: employee.fullName,
                id: employee.id,
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={handleDelete}>
              {t("common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
