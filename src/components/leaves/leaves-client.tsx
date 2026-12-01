"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { differenceInCalendarDays, parseISO } from "date-fns";
import {
  CalendarCheck,
  CalendarOff,
  Check,
  Clock3,
  Eye,
  Plus,
  Search,
  X,
} from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { EmployeeAvatar } from "@/components/shared/employee-avatar";
import { PageHeader } from "@/components/shared/page-header";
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
import { Textarea } from "@/components/ui/textarea";
import { useLeaveMutations, useLeavesQuery } from "@/hooks/use-hr-queries";
import { LEAVE_TYPES, TODAY_ISO } from "@/lib/constants";
import { formatDate } from "@/lib/formatters";
import {
  leaveRequestFormSchema,
  LeaveRequestFormValues,
} from "@/schemas/hr-schemas";
import { useHRStore } from "@/store/use-hr-store";
import { LeaveRequest, LeaveStatus } from "@/types";

export function LeavesClient() {
  const { t } = useTranslation();
  const employees = useHRStore((s) => s.employees);
  const { data: leaves } = useLeavesQuery();
  const { createLeave, reviewLeave } = useLeaveMutations();

  const [search, setSearch] = React.useState("");
  const [typeFilter, setTypeFilter] = React.useState("all");
  const [statusFilter, setStatusFilter] = React.useState("all");

  const [addOpen, setAddOpen] = React.useState(false);
  const [viewingLeave, setViewingLeave] = React.useState<LeaveRequest | null>(
    null
  );
  const [confirmAction, setConfirmAction] = React.useState<{
    leave: LeaveRequest;
    nextStatus: Extract<LeaveStatus, "Approved" | "Rejected">;
  } | null>(null);

  const form = useForm<LeaveRequestFormValues>({
    resolver: zodResolver(leaveRequestFormSchema),
    defaultValues: {
      employeeId: employees[0]?.id ?? "EMP-1001",
      leaveType: "Casual Leave",
      startDate: TODAY_ISO,
      endDate: TODAY_ISO,
      reason: "",
    },
  });

  const totalRequests = leaves.length;
  const pendingCount = leaves.filter((l) => l.status === "Pending").length;
  const approvedCount = leaves.filter((l) => l.status === "Approved").length;
  const rejectedCount = leaves.filter((l) => l.status === "Rejected").length;

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return leaves.filter((l) => {
      if (typeFilter !== "all" && l.leaveType !== typeFilter) return false;
      if (statusFilter !== "all" && l.status !== statusFilter) return false;
      if (q) {
        return (
          l.employeeName.toLowerCase().includes(q) ||
          l.employeeId.toLowerCase().includes(q) ||
          l.department.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [leaves, search, typeFilter, statusFilter]);

  const onSubmitLeave = async (values: LeaveRequestFormValues) => {
    const emp = employees.find((e) => e.id === values.employeeId);
    if (!emp) return;

    const diff = differenceInCalendarDays(
      parseISO(values.endDate),
      parseISO(values.startDate)
    );
    if (diff < 0) {
      form.setError("endDate", {
        message: "End date must be on or after start date",
      });
      return;
    }

    await createLeave.mutateAsync({
      employeeId: emp.id,
      employeeName: emp.fullName,
      department: emp.department,
      leaveType: values.leaveType,
      startDate: values.startDate,
      endDate: values.endDate,
      totalDays: diff + 1,
      reason: values.reason,
    });
    toast.success(`Submitted leave request for ${emp.fullName}`);
    setAddOpen(false);
    form.reset();
  };

  const handleConfirmDecision = async () => {
    if (!confirmAction) return;
    await reviewLeave.mutateAsync({
      id: confirmAction.leave.id,
      status: confirmAction.nextStatus,
    });
    toast.success(
      `Leave request ${confirmAction.nextStatus.toLowerCase()} for ${confirmAction.leave.employeeName}`
    );
    setConfirmAction(null);
  };

  const summary = [
    {
      label: t("leaves.totalRequests"),
      value: totalRequests,
      icon: CalendarOff,
      tone: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
    },
    {
      label: t("leaves.pendingRequests"),
      value: pendingCount,
      icon: Clock3,
      tone: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
    },
    {
      label: t("leaves.approvedRequests"),
      value: approvedCount,
      icon: CalendarCheck,
      tone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
    },
    {
      label: t("leaves.rejectedRequests"),
      value: rejectedCount,
      icon: X,
      tone: "bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("leaves.title")}
        description={t("leaves.description")}
        actions={
          <Button size="sm" onClick={() => setAddOpen(true)}>
            <Plus className="me-1.5 size-4" />
            {t("leaves.addRequest")}
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summary.map((item) => {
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
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 start-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("leaves.searchPlaceholder")}
                className="ps-8"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Select
                value={typeFilter}
                onValueChange={(val) => setTypeFilter(val ?? "all")}
              >
                <SelectTrigger className="w-44">
                  <SelectValue placeholder={t("leaves.allLeaveTypes")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {t("leaves.allLeaveTypes")}
                  </SelectItem>
                  {LEAVE_TYPES.map((lt) => (
                    <SelectItem key={lt} value={lt}>
                      {lt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={statusFilter}
                onValueChange={(val) => setStatusFilter(val ?? "all")}
              >
                <SelectTrigger className="w-36">
                  <SelectValue placeholder={t("common.allStatuses")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {t("common.allStatuses")}
                  </SelectItem>
                  <SelectItem value="Pending">
                    {t("statuses.Pending")}
                  </SelectItem>
                  <SelectItem value="Approved">
                    {t("statuses.Approved")}
                  </SelectItem>
                  <SelectItem value="Rejected">
                    {t("statuses.Rejected")}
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
                  <TableHead>{t("leaves.leaveType")}</TableHead>
                  <TableHead>{t("leaves.startDate")}</TableHead>
                  <TableHead>{t("leaves.endDate")}</TableHead>
                  <TableHead>{t("leaves.days")}</TableHead>
                  <TableHead>{t("leaves.reason")}</TableHead>
                  <TableHead>{t("leaves.requested")}</TableHead>
                  <TableHead>{t("common.status")}</TableHead>
                  <TableHead className="pe-5 text-end">
                    {t("common.actions")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((leave) => (
                  <TableRow
                    key={leave.id}
                    className="transition-colors hover:bg-muted/40"
                  >
                    <TableCell className="ps-5">
                      <div className="flex items-center gap-2.5">
                        <EmployeeAvatar name={leave.employeeName} size="sm" />
                        <div>
                          <p className="text-sm font-medium">
                            {leave.employeeName}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {t(`departmentsMap.${leave.department}`, {
                              defaultValue: leave.department,
                            })}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm font-medium">
                      {leave.leaveType}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground tabular-nums">
                      {formatDate(leave.startDate)}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground tabular-nums">
                      {formatDate(leave.endDate)}
                    </TableCell>
                    <TableCell className="font-semibold tabular-nums">
                      {leave.totalDays}d
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                      {leave.reason}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground tabular-nums">
                      {formatDate(leave.requestDate)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={leave.status} />
                    </TableCell>
                    <TableCell className="pe-5 text-end">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label="View leave details"
                          onClick={() => setViewingLeave(leave)}
                        >
                          <Eye className="size-4" />
                        </Button>
                        {leave.status === "Pending" && (
                          <>
                            <Button
                              variant="outline"
                              size="icon-sm"
                              aria-label="Approve leave"
                              className="text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-500/15"
                              onClick={() =>
                                setConfirmAction({
                                  leave,
                                  nextStatus: "Approved",
                                })
                              }
                            >
                              <Check className="size-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="icon-sm"
                              aria-label="Reject leave"
                              className="text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-500/15"
                              onClick={() =>
                                setConfirmAction({
                                  leave,
                                  nextStatus: "Rejected",
                                })
                              }
                            >
                              <X className="size-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("leaves.newRequestTitle")}</DialogTitle>
            <DialogDescription>{t("leaves.newRequestDesc")}</DialogDescription>
          </DialogHeader>

          <form
            onSubmit={form.handleSubmit(onSubmitLeave)}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label>{t("common.employee")}</Label>
              <Controller
                control={form.control}
                name="employeeId"
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={(val) => val && field.onChange(val)}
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
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label>{t("leaves.leaveType")}</Label>
              <Controller
                control={form.control}
                name="leaveType"
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={(val) => val && field.onChange(val)}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {LEAVE_TYPES.map((lt) => (
                        <SelectItem key={lt} value={lt}>
                          {lt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="leave-start">{t("leaves.startDate")}</Label>
                <Input
                  id="leave-start"
                  type="date"
                  {...form.register("startDate")}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="leave-end">{t("leaves.endDate")}</Label>
                <Input
                  id="leave-end"
                  type="date"
                  {...form.register("endDate")}
                />
                {form.formState.errors.endDate && (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.endDate.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="leave-reason">{t("leaves.reason")}</Label>
              <Textarea
                id="leave-reason"
                rows={3}
                {...form.register("reason")}
              />
              {form.formState.errors.reason && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.reason.message}
                </p>
              )}
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setAddOpen(false)}
              >
                {t("common.cancel")}
              </Button>
              <Button type="submit">{t("leaves.submitRequest")}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(viewingLeave)}
        onOpenChange={(open) => {
          if (!open) setViewingLeave(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("leaves.detailsTitle")}</DialogTitle>
            <DialogDescription>
              {t("leaves.requestId", { id: viewingLeave?.id ?? "" })}
            </DialogDescription>
          </DialogHeader>
          {viewingLeave && (
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {t("common.employee")}
                </span>
                <span className="font-semibold">
                  {viewingLeave.employeeName} ({viewingLeave.employeeId})
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {t("common.department")}
                </span>
                <span>
                  {t(`departmentsMap.${viewingLeave.department}`, {
                    defaultValue: viewingLeave.department,
                  })}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {t("leaves.leaveType")}
                </span>
                <span className="font-medium">{viewingLeave.leaveType}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {t("leaves.period")}
                </span>
                <span>
                  {formatDate(viewingLeave.startDate)} –{" "}
                  {formatDate(viewingLeave.endDate)} ({viewingLeave.totalDays}d)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {t("common.status")}
                </span>
                <StatusBadge status={viewingLeave.status} />
              </div>
              {viewingLeave.reviewedBy && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">
                    {t("leaves.reviewedBy")}
                  </span>
                  <span>{viewingLeave.reviewedBy}</span>
                </div>
              )}
              <div className="rounded-lg bg-muted/40 p-3">
                <p className="text-xs font-medium text-muted-foreground">
                  {t("leaves.reason")}
                </p>
                <p className="mt-1 text-sm">{viewingLeave.reason}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={Boolean(confirmAction)}
        onOpenChange={(open) => {
          if (!open) setConfirmAction(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {confirmAction?.nextStatus === "Approved"
                ? t("leaves.approveTitle")
                : t("leaves.rejectTitle")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("leaves.confirmDecisionDesc", {
                decision: confirmAction
                  ? t(`statuses.${confirmAction.nextStatus}`)
                  : "",
                name: confirmAction?.leave.employeeName ?? "",
                type: confirmAction?.leave.leaveType ?? "",
                days: confirmAction?.leave.totalDays ?? 0,
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              variant={
                confirmAction?.nextStatus === "Rejected"
                  ? "destructive"
                  : "default"
              }
              onClick={handleConfirmDecision}
            >
              {confirmAction?.nextStatus === "Approved"
                ? t("leaves.confirmApprove")
                : t("leaves.confirmReject")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
