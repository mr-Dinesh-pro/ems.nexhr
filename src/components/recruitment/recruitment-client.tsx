"use client";

import * as React from "react";
import {
  Briefcase,
  Calendar,
  FileCheck2,
  MapPin,
  Plus,
  Search,
  Star,
  UserCheck,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { EmployeeAvatar } from "@/components/shared/employee-avatar";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CANDIDATE_STAGES,
  EMPLOYMENT_TYPES,
  LOCATIONS,
} from "@/lib/constants";
import { formatDate } from "@/lib/formatters";
import { useHRStore } from "@/store/use-hr-store";
import { CandidateStage, EmploymentType, JobStatus } from "@/types";

export function RecruitmentClient() {
  const { t } = useTranslation();
  const jobs = useHRStore((s) => s.jobs);
  const candidates = useHRStore((s) => s.candidates);
  const departments = useHRStore((s) => s.departments);
  const addJobOpening = useHRStore((s) => s.addJobOpening);
  const updateJobStatus = useHRStore((s) => s.updateJobStatus);
  const updateCandidateStage = useHRStore((s) => s.updateCandidateStage);

  const [search, setSearch] = React.useState("");
  const [departmentFilter, setDepartmentFilter] = React.useState("all");
  const [stageFilter, setStageFilter] = React.useState("all");

  const [addJobOpen, setAddJobOpen] = React.useState(false);
  const [jobTitle, setJobTitle] = React.useState("");
  const [jobDept, setJobDept] = React.useState("Engineering");
  const [jobType, setJobType] = React.useState<EmploymentType>("Full-time");
  const [jobLoc, setJobLoc] = React.useState("Bengaluru");
  const [jobSalary, setJobSalary] = React.useState("₹18L – ₹25L");

  const openPositions = jobs.filter((j) => j.status === "Open").length;
  const totalApplications = jobs.reduce((sum, j) => sum + j.applications, 0);
  const interviewsScheduled = candidates.filter(
    (c) => c.stage === "Interview"
  ).length;
  const offersReleased = candidates.filter(
    (c) => c.stage === "Selected"
  ).length;

  const filteredJobs = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobs.filter((j) => {
      if (departmentFilter !== "all" && j.department !== departmentFilter) {
        return false;
      }
      if (q) {
        return (
          j.title.toLowerCase().includes(q) ||
          j.location.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [jobs, search, departmentFilter]);

  const filteredCandidates = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return candidates.filter((c) => {
      if (departmentFilter !== "all" && c.department !== departmentFilter) {
        return false;
      }
      if (stageFilter !== "all" && c.stage !== stageFilter) return false;
      if (q) {
        return (
          c.name.toLowerCase().includes(q) ||
          c.jobTitle.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [candidates, search, departmentFilter, stageFilter]);

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (jobTitle.trim().length < 3) {
      toast.error("Please enter a valid job title");
      return;
    }
    addJobOpening({
      title: jobTitle.trim(),
      department: jobDept,
      employmentType: jobType,
      location: jobLoc,
      status: "Open",
      salaryRange: jobSalary.trim() || "Competitive",
    });
    toast.success(`Published new job opening: ${jobTitle.trim()}`);
    setJobTitle("");
    setAddJobOpen(false);
  };

  const summaryCards = [
    {
      label: t("recruitment.openPositions"),
      value: openPositions,
      icon: Briefcase,
      tone: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400",
    },
    {
      label: t("recruitment.totalApplications"),
      value: totalApplications,
      icon: Users,
      tone: "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
    },
    {
      label: t("recruitment.interviewsScheduled"),
      value: interviewsScheduled,
      icon: Calendar,
      tone: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
    },
    {
      label: t("recruitment.offersReleased"),
      value: offersReleased,
      icon: FileCheck2,
      tone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("recruitment.title")}
        description={t("recruitment.description")}
        actions={
          <Button size="sm" onClick={() => setAddJobOpen(true)}>
            <Plus className="me-1.5 size-4" />
            {t("recruitment.postJobOpening")}
          </Button>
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
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 start-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("recruitment.searchPlaceholder")}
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
                value={stageFilter}
                onValueChange={(val) => setStageFilter(val ?? "all")}
              >
                <SelectTrigger className="w-40">
                  <SelectValue placeholder={t("recruitment.allStages")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {t("recruitment.allStages")}
                  </SelectItem>
                  {CANDIDATE_STAGES.map((stage) => (
                    <SelectItem key={stage} value={stage}>
                      {t(`statuses.${stage}`, { defaultValue: stage })}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="pipeline" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pipeline">
            {t("recruitment.candidatePipeline", {
              count: filteredCandidates.length,
            })}
          </TabsTrigger>
          <TabsTrigger value="jobs">
            {t("recruitment.jobOpenings", { count: filteredJobs.length })}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pipeline" className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {CANDIDATE_STAGES.map((stage) => {
              const count = filteredCandidates.filter(
                (c) => c.stage === stage
              ).length;
              return (
                <button
                  key={stage}
                  type="button"
                  onClick={() =>
                    setStageFilter((prev) => (prev === stage ? "all" : stage))
                  }
                  className={`rounded-xl border p-3 text-start transition-all ${
                    stageFilter === stage
                      ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                      : "border-border/80 bg-card hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      {t(`statuses.${stage}`, { defaultValue: stage })}
                    </span>
                    <StatusBadge status={stage} />
                  </div>
                  <p className="mt-2 text-2xl font-bold tabular-nums">
                    {count}
                  </p>
                </button>
              );
            })}
          </div>

          <Card className="border-border/80 bg-card shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">
                {t("recruitment.activeCandidates")}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="ps-5">
                        {t("recruitment.candidate")}
                      </TableHead>
                      <TableHead>{t("recruitment.appliedRole")}</TableHead>
                      <TableHead>{t("common.department")}</TableHead>
                      <TableHead>{t("recruitment.experience")}</TableHead>
                      <TableHead>{t("recruitment.rating")}</TableHead>
                      <TableHead>{t("recruitment.appliedDate")}</TableHead>
                      <TableHead>{t("recruitment.stage")}</TableHead>
                      <TableHead className="pe-5 text-end">
                        {t("recruitment.moveStage")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCandidates.map((cand) => (
                      <TableRow
                        key={cand.id}
                        className="transition-colors hover:bg-muted/40"
                      >
                        <TableCell className="ps-5">
                          <div className="flex items-center gap-2.5">
                            <EmployeeAvatar name={cand.name} size="sm" />
                            <div>
                              <p className="text-sm font-medium">{cand.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {cand.email}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-[220px] truncate text-sm font-medium">
                          {cand.jobTitle}
                        </TableCell>
                        <TableCell className="text-sm">
                          {t(`departmentsMap.${cand.department}`, {
                            defaultValue: cand.department,
                          })}
                        </TableCell>
                        <TableCell className="text-sm tabular-nums">
                          {cand.experienceYears} yrs
                        </TableCell>
                        <TableCell>
                          <span className="inline-flex items-center gap-1 text-sm font-medium tabular-nums">
                            <Star className="size-3.5 fill-amber-400 text-amber-400" />
                            {cand.rating}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground tabular-nums">
                          {formatDate(cand.appliedDate)}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={cand.stage} />
                        </TableCell>
                        <TableCell className="pe-5 text-end">
                          <Select
                            value={cand.stage}
                            onValueChange={(val) => {
                              if (val) {
                                updateCandidateStage(
                                  cand.id,
                                  val as CandidateStage
                                );
                                toast.success(
                                  `Moved ${cand.name} to ${val} stage`
                                );
                              }
                            }}
                          >
                            <SelectTrigger size="sm" className="ms-auto w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {CANDIDATE_STAGES.map((st) => (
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
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="jobs">
          <Card className="border-border/80 bg-card shadow-xs">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="ps-5">
                        {t("recruitment.jobTitle")}
                      </TableHead>
                      <TableHead>{t("common.department")}</TableHead>
                      <TableHead>{t("recruitment.type")}</TableHead>
                      <TableHead>{t("common.location")}</TableHead>
                      <TableHead>{t("recruitment.applications")}</TableHead>
                      <TableHead>{t("recruitment.postedDate")}</TableHead>
                      <TableHead>{t("common.status")}</TableHead>
                      <TableHead className="pe-5 text-end">
                        {t("recruitment.updateStatus")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredJobs.map((job) => (
                      <TableRow
                        key={job.id}
                        className="transition-colors hover:bg-muted/40"
                      >
                        <TableCell className="ps-5">
                          <div>
                            <p className="text-sm font-medium">{job.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {job.id} · {job.salaryRange}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">
                          {t(`departmentsMap.${job.department}`, {
                            defaultValue: job.department,
                          })}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {job.employmentType}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="size-3.5" />
                            {job.location}
                          </span>
                        </TableCell>
                        <TableCell className="font-semibold tabular-nums">
                          <span className="inline-flex items-center gap-1">
                            <UserCheck className="size-3.5 text-primary" />
                            {job.applications}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground tabular-nums">
                          {formatDate(job.postedDate)}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={job.status} />
                        </TableCell>
                        <TableCell className="pe-5 text-end">
                          <Select
                            value={job.status}
                            onValueChange={(val) => {
                              if (val) {
                                updateJobStatus(job.id, val as JobStatus);
                                toast.success(
                                  `Updated ${job.title} status to ${val}`
                                );
                              }
                            }}
                          >
                            <SelectTrigger size="sm" className="ms-auto w-28">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Open">
                                {t("statuses.Open")}
                              </SelectItem>
                              <SelectItem value="On Hold">
                                {t("statuses.On Hold")}
                              </SelectItem>
                              <SelectItem value="Closed">
                                {t("statuses.Closed")}
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={addJobOpen} onOpenChange={setAddJobOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("recruitment.postJobTitle")}</DialogTitle>
            <DialogDescription>
              {t("recruitment.postJobDesc")}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateJob} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="job-title">{t("recruitment.jobTitle")}</Label>
              <Input
                id="job-title"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Senior Product Manager"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>{t("common.department")}</Label>
                <Select
                  value={jobDept}
                  onValueChange={(val) => val && setJobDept(val)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((d) => (
                      <SelectItem key={d.id} value={d.name}>
                        {t(`departmentsMap.${d.name}`, {
                          defaultValue: d.name,
                        })}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label>{t("employees.employmentType")}</Label>
                <Select
                  value={jobType}
                  onValueChange={(val) =>
                    val && setJobType(val as EmploymentType)
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {EMPLOYMENT_TYPES.map((et) => (
                      <SelectItem key={et} value={et}>
                        {et}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label>{t("common.location")}</Label>
                <Select
                  value={jobLoc}
                  onValueChange={(val) => val && setJobLoc(val)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {LOCATIONS.map((loc) => (
                      <SelectItem key={loc} value={loc}>
                        {loc}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="job-salary">
                  {t("recruitment.compensationRange")}
                </Label>
                <Input
                  id="job-salary"
                  value={jobSalary}
                  onChange={(e) => setJobSalary(e.target.value)}
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setAddJobOpen(false)}
              >
                {t("common.cancel")}
              </Button>
              <Button type="submit">{t("recruitment.publishOpening")}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
