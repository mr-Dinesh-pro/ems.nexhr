"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Award,
  CheckCircle2,
  ClipboardEdit,
  Clock3,
  Eye,
  Search,
  Sparkles,
} from "lucide-react";
import { Controller, useForm } from "react-hook-form";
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
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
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
import { formatDate } from "@/lib/formatters";
import {
  performanceReviewSchema,
  PerformanceReviewValues,
} from "@/schemas/hr-schemas";
import { useHRStore } from "@/store/use-hr-store";
import { PerformanceRecord } from "@/types";

export function PerformanceClient() {
  const { t } = useTranslation();
  const performance = useHRStore((s) => s.performance);
  const departments = useHRStore((s) => s.departments);
  const updatePerformanceReview = useHRStore((s) => s.updatePerformanceReview);

  const [search, setSearch] = React.useState("");
  const [departmentFilter, setDepartmentFilter] = React.useState("all");
  const [statusFilter, setStatusFilter] = React.useState("all");

  const [reviewTarget, setReviewTarget] =
    React.useState<PerformanceRecord | null>(null);
  const [detailTarget, setDetailTarget] =
    React.useState<PerformanceRecord | null>(null);

  const form = useForm<PerformanceReviewValues>({
    resolver: zodResolver(performanceReviewSchema),
    defaultValues: {
      score: 85,
      reviewStatus: "Completed",
      goalsCompleted: 4,
      feedback: "",
    },
  });

  React.useEffect(() => {
    if (reviewTarget) {
      form.reset({
        score: reviewTarget.score,
        reviewStatus: reviewTarget.reviewStatus,
        goalsCompleted: reviewTarget.goalsCompleted,
        feedback: reviewTarget.feedback,
      });
    }
  }, [reviewTarget, form]);

  const avgScore =
    performance.length > 0
      ? (
          performance.reduce((sum, p) => sum + p.score, 0) / performance.length
        ).toFixed(1)
      : "0.0";
  const topPerformers = performance.filter((p) => p.score >= 90).length;
  const completedReviews = performance.filter(
    (p) => p.reviewStatus === "Completed"
  ).length;
  const pendingReviews = performance.filter(
    (p) => p.reviewStatus !== "Completed"
  ).length;

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return performance.filter((rec) => {
      if (departmentFilter !== "all" && rec.department !== departmentFilter) {
        return false;
      }
      if (statusFilter !== "all" && rec.reviewStatus !== statusFilter) {
        return false;
      }
      if (q) {
        return (
          rec.employeeName.toLowerCase().includes(q) ||
          rec.employeeId.toLowerCase().includes(q) ||
          rec.designation.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [performance, search, departmentFilter, statusFilter]);

  const onSubmitReview = (values: PerformanceReviewValues) => {
    if (!reviewTarget) return;
    updatePerformanceReview(reviewTarget.id, values);
    toast.success(`Saved Q4 appraisal review for ${reviewTarget.employeeName}`);
    setReviewTarget(null);
  };

  const summaryCards = [
    {
      label: t("performance.avgScore"),
      value: `${avgScore} / 100`,
      icon: Award,
      tone: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
    },
    {
      label: t("performance.topPerformers"),
      value: topPerformers,
      icon: Sparkles,
      tone: "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
    },
    {
      label: t("performance.reviewsCompleted"),
      value: completedReviews,
      icon: CheckCircle2,
      tone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
    },
    {
      label: t("performance.pendingReviews"),
      value: pendingReviews,
      icon: Clock3,
      tone: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("performance.title")}
        description={t("performance.description")}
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
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 start-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("performance.searchPlaceholder")}
                className="ps-8"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Select
                value={departmentFilter}
                onValueChange={(val) => setDepartmentFilter(val ?? "all")}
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
                onValueChange={(val) => setStatusFilter(val ?? "all")}
              >
                <SelectTrigger className="w-40">
                  <SelectValue
                    placeholder={t("performance.reviewStatusFilter")}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {t("common.allStatuses")}
                  </SelectItem>
                  <SelectItem value="Completed">
                    {t("statuses.Completed")}
                  </SelectItem>
                  <SelectItem value="In Progress">
                    {t("statuses.In Progress")}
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
                  <TableHead>{t("common.department")}</TableHead>
                  <TableHead>{t("common.designation")}</TableHead>
                  <TableHead className="w-44">
                    {t("performance.performanceScore")}
                  </TableHead>
                  <TableHead>{t("performance.rating")}</TableHead>
                  <TableHead>{t("performance.lastReview")}</TableHead>
                  <TableHead>{t("performance.reviewStatus")}</TableHead>
                  <TableHead className="pe-5 text-end">
                    {t("common.actions")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((rec) => (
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
                        <div>
                          <p className="text-sm font-medium">
                            {rec.employeeName}
                          </p>
                          <p className="font-mono text-xs text-muted-foreground">
                            {rec.employeeId}
                          </p>
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell className="text-sm">
                      {t(`departmentsMap.${rec.department}`, {
                        defaultValue: rec.department,
                      })}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {rec.designation}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Progress value={rec.score} className="h-2 flex-1" />
                        <span className="w-10 text-end text-xs font-semibold tabular-nums">
                          {rec.score}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={rec.rating} />
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground tabular-nums">
                      {formatDate(rec.lastReviewDate)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={rec.reviewStatus} />
                    </TableCell>
                    <TableCell className="pe-5 text-end">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label="View review details"
                          onClick={() => setDetailTarget(rec)}
                        >
                          <Eye className="size-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => setReviewTarget(rec)}
                        >
                          <ClipboardEdit className="me-1 size-3.5" />
                          {t("performance.reviewBtn")}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog
        open={Boolean(detailTarget)}
        onOpenChange={(open) => {
          if (!open) setDetailTarget(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("performance.summaryTitle")}</DialogTitle>
            <DialogDescription>
              {detailTarget?.employeeName} · {detailTarget?.designation}
            </DialogDescription>
          </DialogHeader>
          {detailTarget && (
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between rounded-xl border border-border bg-muted/30 p-3.5">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {t("performance.overallScore")}
                  </p>
                  <p className="text-2xl font-bold tabular-nums">
                    {detailTarget.score} / 100
                  </p>
                </div>
                <StatusBadge status={detailTarget.rating} />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t("performance.reviewer")}
                  </span>
                  <span className="font-medium">{detailTarget.reviewer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t("performance.goalsMet")}
                  </span>
                  <span className="font-medium tabular-nums">
                    {t("performance.goalsOkrs", {
                      completed: detailTarget.goalsCompleted,
                      total: detailTarget.totalGoals,
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {t("performance.reviewStatus")}
                  </span>
                  <StatusBadge status={detailTarget.reviewStatus} />
                </div>
              </div>

              <div className="rounded-lg bg-muted/40 p-3">
                <p className="text-xs font-medium text-muted-foreground">
                  {t("performance.managerFeedback")}
                </p>
                <p className="mt-1 leading-relaxed">{detailTarget.feedback}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(reviewTarget)}
        onOpenChange={(open) => {
          if (!open) setReviewTarget(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {t("performance.updateReviewTitle", {
                name: reviewTarget?.employeeName ?? "",
              })}
            </DialogTitle>
            <DialogDescription>
              {t("performance.updateReviewDesc")}
            </DialogDescription>
          </DialogHeader>

          <form
            onSubmit={form.handleSubmit(onSubmitReview)}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="perf-score">
                  {t("performance.scoreLabel")}
                </Label>
                <Input
                  id="perf-score"
                  type="number"
                  min={1}
                  max={100}
                  {...form.register("score", { valueAsNumber: true })}
                />
                {form.formState.errors.score && (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.score.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="perf-goals">
                  {t("performance.goalsMetLabel")}
                </Label>
                <Input
                  id="perf-goals"
                  type="number"
                  min={0}
                  max={5}
                  {...form.register("goalsCompleted", { valueAsNumber: true })}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>{t("performance.reviewStatus")}</Label>
              <Controller
                control={form.control}
                name="reviewStatus"
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={(val) => val && field.onChange(val)}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Completed">
                        {t("statuses.Completed")}
                      </SelectItem>
                      <SelectItem value="In Progress">
                        {t("statuses.In Progress")}
                      </SelectItem>
                      <SelectItem value="Pending">
                        {t("statuses.Pending")}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="perf-feedback">
                {t("performance.feedbackLabel")}
              </Label>
              <Textarea
                id="perf-feedback"
                rows={3}
                {...form.register("feedback")}
              />
              {form.formState.errors.feedback && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.feedback.message}
                </p>
              )}
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setReviewTarget(null)}
              >
                {t("common.cancel")}
              </Button>
              <Button type="submit">{t("performance.saveReview")}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
