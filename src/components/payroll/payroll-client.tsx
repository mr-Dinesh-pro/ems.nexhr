"use client";

import * as React from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Download,
  FileText,
  IndianRupee,
  Search,
  Wallet,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { EmployeeAvatar } from "@/components/shared/employee-avatar";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { usePayrollQuery } from "@/hooks/use-hr-queries";
import { PAYROLL_MONTHS } from "@/lib/constants";
import {
  downloadCSV,
  formatCompactINR,
  formatDate,
  formatINR,
} from "@/lib/formatters";
import { useHRStore } from "@/store/use-hr-store";
import { PayrollRecord } from "@/types";

export function PayrollClient() {
  const { t } = useTranslation();
  const departments = useHRStore((s) => s.departments);
  const markPayrollPaid = useHRStore((s) => s.markPayrollPaid);
  const processMonthPayroll = useHRStore((s) => s.processMonthPayroll);

  const [month, setMonth] = React.useState<string>(PAYROLL_MONTHS[0].value);
  const [search, setSearch] = React.useState("");
  const [departmentFilter, setDepartmentFilter] = React.useState("all");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [page, setPage] = React.useState(1);
  const pageSize = 12;

  const [payslipTarget, setPayslipTarget] =
    React.useState<PayrollRecord | null>(null);

  const { data: monthRecords } = usePayrollQuery(month);

  const totalPayroll = monthRecords.reduce((sum, r) => sum + r.netSalary, 0);
  const avgSalary =
    monthRecords.length > 0 ? Math.round(totalPayroll / monthRecords.length) : 0;
  const processedCount = monthRecords.filter(
    (r) => r.paymentStatus === "Paid"
  ).length;
  const pendingCount = monthRecords.filter(
    (r) => r.paymentStatus !== "Paid"
  ).length;

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return monthRecords.filter((rec) => {
      if (departmentFilter !== "all" && rec.department !== departmentFilter) {
        return false;
      }
      if (statusFilter !== "all" && rec.paymentStatus !== statusFilter) {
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
  }, [monthRecords, search, departmentFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const monthLabel =
    PAYROLL_MONTHS.find((m) => m.value === month)?.label ?? month;

  const handleExportCSV = () => {
    downloadCSV(
      `nexhr-payroll-${month}.csv`,
      [
        "Employee ID",
        "Employee Name",
        "Department",
        "Basic Salary (INR)",
        "Allowances (INR)",
        "Deductions (INR)",
        "Net Salary (INR)",
        "Status",
      ],
      filtered.map((r) => [
        r.employeeId,
        r.employeeName,
        r.department,
        r.basicSalary,
        r.allowances,
        r.deductions,
        r.netSalary,
        r.paymentStatus,
      ])
    );
    toast.success(`Exported ${filtered.length} payroll rows for ${monthLabel}`);
  };

  const summaryCards = [
    {
      label: t("payroll.totalMonthlyPayroll"),
      value: formatCompactINR(totalPayroll),
      icon: Wallet,
      tone: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
    },
    {
      label: t("payroll.averageNetSalary"),
      value: formatINR(avgSalary),
      icon: IndianRupee,
      tone: "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
    },
    {
      label: t("payroll.employeesProcessed"),
      value: processedCount,
      icon: CheckCircle2,
      tone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
    },
    {
      label: t("payroll.pendingPayments"),
      value: pendingCount,
      icon: Clock3,
      tone: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("payroll.title")}
        description={t("payroll.description", { month: monthLabel })}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={handleExportCSV}>
              <Download className="me-1.5 size-4" />
              {t("payroll.downloadCsv")}
            </Button>
            {pendingCount > 0 && (
              <Button
                size="sm"
                onClick={() => {
                  processMonthPayroll(month);
                  toast.success(
                    `Processed ${pendingCount} pending salary disbursement(s) for ${monthLabel}`
                  );
                }}
              >
                <CheckCircle2 className="me-1.5 size-4" />
                {t("payroll.disbursePending", { count: pendingCount })}
              </Button>
            )}
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="border-border/80 bg-card shadow-xs">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">
                    {item.value}
                  </p>
                </div>
                <div
                  className={`flex size-10 items-center justify-center rounded-xl ${item.tone}`}
                >
                  <Icon className="size-5" />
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
              <Select
                value={month}
                onValueChange={(val) => {
                  if (val) {
                    setMonth(val);
                    setPage(1);
                  }
                }}
              >
                <SelectTrigger className="w-44">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PAYROLL_MONTHS.map((m) => (
                    <SelectItem key={m.value} value={m.value}>
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 start-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder={t("payroll.searchPlaceholder")}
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
                  <SelectItem value="Paid">{t("statuses.Paid")}</SelectItem>
                  <SelectItem value="Processing">
                    {t("statuses.Processing")}
                  </SelectItem>
                  <SelectItem value="Pending">
                    {t("statuses.Pending")}
                  </SelectItem>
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
                  <TableHead>{t("payroll.basicSalary")}</TableHead>
                  <TableHead>{t("payroll.allowances")}</TableHead>
                  <TableHead>{t("payroll.deductions")}</TableHead>
                  <TableHead>{t("payroll.netSalary")}</TableHead>
                  <TableHead>{t("common.status")}</TableHead>
                  <TableHead className="pe-5 text-end">
                    {t("payroll.action")}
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
                      <div className="flex items-center gap-2.5">
                        <EmployeeAvatar name={rec.employeeName} size="sm" />
                        <div>
                          <p className="text-sm font-medium">
                            {rec.employeeName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {rec.designation}
                          </p>
                        </div>
                      </div>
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
                      {formatINR(rec.basicSalary)}
                    </TableCell>
                    <TableCell className="text-sm text-emerald-600 dark:text-emerald-400 tabular-nums">
                      +{formatINR(rec.allowances)}
                    </TableCell>
                    <TableCell className="text-sm text-rose-600 dark:text-rose-400 tabular-nums">
                      -{formatINR(rec.deductions)}
                    </TableCell>
                    <TableCell className="font-semibold tabular-nums">
                      {formatINR(rec.netSalary)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={rec.paymentStatus} />
                    </TableCell>
                    <TableCell className="pe-5 text-end">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => setPayslipTarget(rec)}
                        >
                          <FileText className="me-1 size-3.5" />
                          {t("payroll.payslip")}
                        </Button>
                        {rec.paymentStatus !== "Paid" && (
                          <Button
                            size="xs"
                            onClick={() => {
                              markPayrollPaid(rec.id);
                              toast.success(
                                `Marked salary Paid for ${rec.employeeName}`
                              );
                            }}
                          >
                            {t("payroll.pay")}
                          </Button>
                        )}
                      </div>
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
              {filtered.length} {t("payroll.payrollRecords")}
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

      <Dialog
        open={Boolean(payslipTarget)}
        onOpenChange={(open) => {
          if (!open) setPayslipTarget(null);
        }}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {t("payroll.payslipTitle", { month: monthLabel })}
            </DialogTitle>
            <DialogDescription>
              {t("payroll.payslipSubtitle")}
            </DialogDescription>
          </DialogHeader>

          {payslipTarget && (
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between rounded-xl border border-border bg-muted/30 p-3.5">
                <div className="flex items-center gap-3">
                  <EmployeeAvatar name={payslipTarget.employeeName} />
                  <div>
                    <p className="font-semibold text-foreground">
                      {payslipTarget.employeeName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {payslipTarget.employeeId} · {payslipTarget.designation}
                    </p>
                  </div>
                </div>
                <StatusBadge status={payslipTarget.paymentStatus} />
              </div>

              <div className="space-y-2 rounded-xl border border-border p-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t("payroll.basicSalary")}
                  </span>
                  <span className="font-medium tabular-nums">
                    {formatINR(payslipTarget.basicSalary)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t("payroll.hraAllowances")}
                  </span>
                  <span className="font-medium text-emerald-600 dark:text-emerald-400 tabular-nums">
                    +{formatINR(payslipTarget.allowances)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t("payroll.pfTds")}
                  </span>
                  <span className="font-medium text-rose-600 dark:text-rose-400 tabular-nums">
                    -{formatINR(payslipTarget.deductions)}
                  </span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between text-base font-bold">
                  <span>{t("payroll.netPayable")}</span>
                  <span className="text-primary tabular-nums">
                    {formatINR(payslipTarget.netSalary)}
                  </span>
                </div>
              </div>

              {payslipTarget.paidOn && (
                <p className="text-xs text-muted-foreground">
                  {t("payroll.disbursedOn", {
                    date: formatDate(payslipTarget.paidOn),
                  })}
                </p>
              )}
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                if (!payslipTarget) return;
                downloadCSV(
                  `payslip-${payslipTarget.employeeId}-${payslipTarget.month}.csv`,
                  [
                    "Employee ID",
                    "Name",
                    "Month",
                    "Basic",
                    "Allowances",
                    "Deductions",
                    "Net Salary",
                    "Status",
                  ],
                  [
                    [
                      payslipTarget.employeeId,
                      payslipTarget.employeeName,
                      payslipTarget.month,
                      payslipTarget.basicSalary,
                      payslipTarget.allowances,
                      payslipTarget.deductions,
                      payslipTarget.netSalary,
                      payslipTarget.paymentStatus,
                    ],
                  ]
                );
                toast.success("Downloaded individual payslip CSV");
              }}
            >
              <Download className="me-1.5 size-4" />
              {t("payroll.downloadPayslip")}
            </Button>
            <Button onClick={() => setPayslipTarget(null)}>
              {t("common.close")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
