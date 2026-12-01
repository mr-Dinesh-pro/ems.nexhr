"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Banknote,
  Building2,
  FolderKanban,
  MapPin,
  MoreVertical,
  Pencil,
  Plus,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { useForm } from "react-hook-form";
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
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { DEPARTMENT_COLORS } from "@/lib/constants";
import { formatCompactSAR } from "@/lib/formatters";
import {
  departmentFormSchema,
  DepartmentFormValues,
} from "@/schemas/hr-schemas";
import { useHRStore } from "@/store/use-hr-store";
import { Department } from "@/types";

export function DepartmentsClient() {
  const { t } = useTranslation();
  const departments = useHRStore((s) => s.departments);
  const employees = useHRStore((s) => s.employees);
  const locale = useHRStore((s) => s.locale);
  const addDepartment = useHRStore((s) => s.addDepartment);
  const updateDepartment = useHRStore((s) => s.updateDepartment);
  const deleteDepartment = useHRStore((s) => s.deleteDepartment);

  const [search, setSearch] = React.useState("");
  const [formOpen, setFormOpen] = React.useState(false);
  const [editingDept, setEditingDept] = React.useState<Department | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<Department | null>(
    null
  );
  const [viewingDept, setViewingDept] = React.useState<Department | null>(null);

  const form = useForm<DepartmentFormValues>({
    resolver: zodResolver(departmentFormSchema),
    defaultValues: {
      name: "",
      headName: "",
      headId: "EMP-1001",
      budget: 3500000,
      activeProjects: 4,
      location: "Riyadh",
      description: "",
    },
  });

  React.useEffect(() => {
    if (formOpen) {
      if (editingDept) {
        form.reset({
          name: editingDept.name,
          headName: editingDept.headName,
          headId: editingDept.headId,
          budget: editingDept.budget,
          activeProjects: editingDept.activeProjects,
          location: editingDept.location,
          description: editingDept.description,
        });
      } else {
        form.reset({
          name: "",
          headName: "",
          headId: "EMP-1001",
          budget: 3500000,
          activeProjects: 4,
          location: "Riyadh",
          description: "",
        });
      }
    }
  }, [formOpen, editingDept, form]);

  const filteredDepartments = departments.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.headName.toLowerCase().includes(search.toLowerCase())
  );

  const onSubmit = (values: DepartmentFormValues) => {
    if (editingDept) {
      updateDepartment(editingDept.id, values);
      toast.success(`Updated ${values.name} department`);
    } else {
      const slug = values.name
        .toUpperCase()
        .replace(/[^A-Z]/g, "")
        .slice(0, 3);
      const newDept: Department = {
        id: `DEPT-${slug || "NEW"}-${departments.length + 1}`,
        ...values,
      };
      addDepartment(newDept);
      toast.success(`Created ${values.name} department`);
    }
    setFormOpen(false);
    setEditingDept(null);
  };

  const viewingEmployees = React.useMemo(() => {
    if (!viewingDept) return [];
    return employees.filter((e) => e.department === viewingDept.name);
  }, [employees, viewingDept]);

  const totalBudget = departments.reduce((sum, d) => sum + d.budget, 0);
  const totalProjects = departments.reduce(
    (sum, d) => sum + d.activeProjects,
    0
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("departments.title")}
        description={t("departments.description", {
          count: departments.length,
          budget: formatCompactSAR(totalBudget),
          projects: totalProjects,
        })}
        actions={
          <Button
            size="sm"
            onClick={() => {
              setEditingDept(null);
              setFormOpen(true);
            }}
          >
            <Plus className="me-1.5 size-4" />
            {t("departments.addDepartment")}
          </Button>
        }
      />

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 start-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("departments.searchPlaceholder")}
          className="bg-card ps-8"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredDepartments.map((dept) => {
          const deptEmployees = employees.filter(
            (e) => e.department === dept.name
          );
          const color = DEPARTMENT_COLORS[dept.name] ?? "#4f46e5";
          const deptLabel = t(`departmentsMap.${dept.name}`, {
            defaultValue: dept.name,
          });

          return (
            <Card
              key={dept.id}
              className="flex h-full flex-col border-border/80 bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
                <div className="flex items-start gap-3">
                  <div
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl text-white shadow-xs"
                    style={{ backgroundColor: color }}
                  >
                    <Building2 className="size-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-semibold">
                      {deptLabel}
                    </CardTitle>
                    <CardDescription className="mt-0.5 inline-flex items-center gap-1 text-xs">
                      <MapPin className="size-3" />
                      {t("departments.hub", { location: dept.location })}
                    </CardDescription>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Manage ${dept.name}`}
                    >
                      <MoreVertical className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setViewingDept(dept)}>
                      <Users className="size-4" />
                      {t("departments.viewEmployees")}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => {
                        setEditingDept(dept);
                        setFormOpen(true);
                      }}
                    >
                      <Pencil className="size-4" />
                      {t("departments.editDepartment")}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => setDeleteTarget(dept)}
                    >
                      <Trash2 className="size-4" />
                      {t("departments.deleteDepartment")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between space-y-4">
                <p className="line-clamp-2 min-h-[2.5rem] text-xs leading-relaxed text-muted-foreground">
                  {dept.description}
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 rounded-lg border border-border/70 bg-muted/30 p-2.5">
                    <EmployeeAvatar name={dept.headName} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-muted-foreground">
                        {t("departments.departmentHead")}
                      </p>
                      <p className="truncate text-xs font-semibold text-foreground">
                        {dept.headName}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <div className="flex min-h-[68px] flex-col justify-between rounded-lg bg-muted/40 p-2.5">
                      <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        <Users className="size-3 shrink-0" />
                        <span className="truncate">{t("departments.staff")}</span>
                      </div>
                      <p className="mt-1 text-base font-bold tabular-nums">
                        {deptEmployees.length}
                      </p>
                    </div>

                    <div className="flex min-h-[68px] flex-col justify-between rounded-lg bg-muted/40 p-2.5">
                      <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        <Banknote className="size-3 shrink-0" />
                        <span className="truncate">{t("departments.budget")}</span>
                      </div>
                      <p className="mt-1 truncate text-sm font-bold tabular-nums">
                        {formatCompactSAR(dept.budget)}
                      </p>
                    </div>

                    <div className="flex min-h-[68px] flex-col justify-between rounded-lg bg-muted/40 p-2.5">
                      <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        <FolderKanban className="size-3 shrink-0" />
                        <span className="truncate">{t("departments.projects")}</span>
                      </div>
                      <p className="mt-1 text-base font-bold tabular-nums">
                        {dept.activeProjects}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="border-t border-border/70 pt-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-between text-xs"
                  onClick={() => setViewingDept(dept)}
                >
                  <span>
                    {t("departments.viewTeam", { count: deptEmployees.length })}
                  </span>
                  <Users className="size-3.5 text-muted-foreground" />
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <Dialog
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditingDept(null);
        }}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingDept
                ? t("departments.dialogEditTitle")
                : t("departments.dialogAddTitle")}
            </DialogTitle>
            <DialogDescription>{t("departments.dialogDesc")}</DialogDescription>
          </DialogHeader>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="dept-name">{t("departments.deptName")}</Label>
                <Input
                  id="dept-name"
                  {...form.register("name")}
                  placeholder="e.g. Data Science"
                />
                {form.formState.errors.name && (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="dept-location">
                  {t("departments.primaryLocation")}
                </Label>
                <Input
                  id="dept-location"
                  {...form.register("location")}
                  placeholder="Riyadh"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="dept-head">
                  {t("departments.departmentHead")}
                </Label>
                <Input
                  id="dept-head"
                  {...form.register("headName")}
                  placeholder="e.g. Faisal Al-Harbi"
                />
                {form.formState.errors.headName && (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.headName.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="dept-head-id">
                  {t("departments.headEmployeeId")}
                </Label>
                <Input id="dept-head-id" {...form.register("headId")} />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="dept-budget">
                  {t("departments.annualBudget")}
                </Label>
                <Input
                  id="dept-budget"
                  type="number"
                  step={500000}
                  {...form.register("budget", { valueAsNumber: true })}
                />
                {form.formState.errors.budget && (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.budget.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="dept-projects">
                  {t("departments.activeProjects")}
                </Label>
                <Input
                  id="dept-projects"
                  type="number"
                  {...form.register("activeProjects", { valueAsNumber: true })}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dept-desc">
                {t("departments.descriptionLabel")}
              </Label>
              <Textarea
                id="dept-desc"
                rows={3}
                {...form.register("description")}
              />
              {form.formState.errors.description && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.description.message}
                </p>
              )}
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setFormOpen(false)}
              >
                {t("common.cancel")}
              </Button>
              <Button type="submit">
                {editingDept
                  ? t("common.saveChanges")
                  : t("departments.createDepartment")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Sheet
        open={Boolean(viewingDept)}
        onOpenChange={(open) => {
          if (!open) setViewingDept(null);
        }}
      >
        <SheetContent
          side={locale === "ar" ? "left" : "right"}
          className="flex w-full flex-col p-0 sm:max-w-lg"
        >
          <SheetHeader className="border-b border-border px-6 py-4">
            <SheetTitle>
              {t("departments.teamTitle", { name: viewingDept?.name ?? "" })}
            </SheetTitle>
            <SheetDescription>
              {t("departments.teamDesc", {
                count: viewingEmployees.length,
                head: viewingDept?.headName ?? "",
              })}
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 divide-y divide-border overflow-y-auto px-6 py-2">
            {viewingEmployees.length === 0 ? (
              <p className="py-10 text-center text-sm text-muted-foreground">
                {t("departments.noTeamMembers")}
              </p>
            ) : (
              viewingEmployees.map((emp) => (
                <Link
                  key={emp.id}
                  href={`/employees/${emp.id}`}
                  className="flex items-center justify-between gap-3 py-3 transition-colors hover:opacity-80"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <EmployeeAvatar name={emp.fullName} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">
                        {emp.fullName}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {emp.id} · {emp.designation}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={emp.status} />
                </Link>
              ))
            )}
          </div>
        </SheetContent>
      </Sheet>

      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("departments.deleteDepartment")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("departments.deleteConfirmDesc", {
                name: deleteTarget?.name ?? "",
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                if (deleteTarget) {
                  deleteDepartment(deleteTarget.id);
                  toast.success(`Deleted ${deleteTarget.name} department`);
                  setDeleteTarget(null);
                }
              }}
            >
              {t("common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
