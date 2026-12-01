"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Building2,
  FolderKanban,
  IndianRupee,
  MapPin,
  MoreVertical,
  Pencil,
  Plus,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { useForm } from "react-hook-form";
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
import { formatCompactINR } from "@/lib/formatters";
import {
  departmentFormSchema,
  DepartmentFormValues,
} from "@/schemas/hr-schemas";
import { useHRStore } from "@/store/use-hr-store";
import { Department } from "@/types";

export function DepartmentsClient() {
  const departments = useHRStore((s) => s.departments);
  const employees = useHRStore((s) => s.employees);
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
      budget: 25000000,
      activeProjects: 4,
      location: "Bengaluru",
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
          budget: 25000000,
          activeProjects: 4,
          location: "Bengaluru",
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
        title="Departments"
        description={`${departments.length} departments · ${formatCompactINR(totalBudget)} annual operating budget · ${totalProjects} active initiatives.`}
        actions={
          <Button
            size="sm"
            onClick={() => {
              setEditingDept(null);
              setFormOpen(true);
            }}
          >
            <Plus className="mr-1.5 size-4" />
            Add Department
          </Button>
        }
      />

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search departments or heads..."
          className="bg-card pl-8"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredDepartments.map((dept) => {
          const deptEmployees = employees.filter(
            (e) => e.department === dept.name
          );
          const color = DEPARTMENT_COLORS[dept.name] ?? "#4f46e5";

          return (
            <Card
              key={dept.id}
              className="flex flex-col border-border/80 bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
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
                      {dept.name}
                    </CardTitle>
                    <CardDescription className="mt-0.5 inline-flex items-center gap-1 text-xs">
                      <MapPin className="size-3" />
                      {dept.location} Hub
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
                      View Employees
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => {
                        setEditingDept(dept);
                        setFormOpen(true);
                      }}
                    >
                      <Pencil className="size-4" />
                      Edit Department
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => setDeleteTarget(dept)}
                    >
                      <Trash2 className="size-4" />
                      Delete Department
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>

              <CardContent className="flex-1 space-y-4">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {dept.description}
                </p>

                <div className="flex items-center gap-2.5 rounded-lg border border-border/70 bg-muted/30 p-2.5">
                  <EmployeeAvatar name={dept.headName} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium text-muted-foreground">
                      Department Head
                    </p>
                    <p className="truncate text-xs font-semibold text-foreground">
                      {dept.headName}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div className="rounded-lg bg-muted/40 p-2.5">
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Users className="size-3" />
                      Staff
                    </div>
                    <p className="mt-1 text-base font-bold tabular-nums">
                      {deptEmployees.length}
                    </p>
                  </div>

                  <div className="rounded-lg bg-muted/40 p-2.5">
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <IndianRupee className="size-3" />
                      Budget
                    </div>
                    <p className="mt-1 text-sm font-bold tabular-nums">
                      {formatCompactINR(dept.budget)}
                    </p>
                  </div>

                  <div className="rounded-lg bg-muted/40 p-2.5">
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <FolderKanban className="size-3" />
                      Projects
                    </div>
                    <p className="mt-1 text-base font-bold tabular-nums">
                      {dept.activeProjects}
                    </p>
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
                  <span>View {deptEmployees.length} team members</span>
                  <Users className="size-3.5 text-muted-foreground" />
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {/* Add / Edit Department Dialog */}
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
              {editingDept ? "Edit Department" : "Add New Department"}
            </DialogTitle>
            <DialogDescription>
              Configure department leadership, annual budget, and active
              initiatives.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="dept-name">Department Name</Label>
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
                <Label htmlFor="dept-location">Primary Location</Label>
                <Input
                  id="dept-location"
                  {...form.register("location")}
                  placeholder="Bengaluru"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="dept-head">Department Head</Label>
                <Input
                  id="dept-head"
                  {...form.register("headName")}
                  placeholder="e.g. Arjun Malhotra"
                />
                {form.formState.errors.headName && (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.headName.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="dept-head-id">Head Employee ID</Label>
                <Input id="dept-head-id" {...form.register("headId")} />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="dept-budget">Annual Budget (INR ₹)</Label>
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
                <Label htmlFor="dept-projects">Active Projects</Label>
                <Input
                  id="dept-projects"
                  type="number"
                  {...form.register("activeProjects", { valueAsNumber: true })}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dept-desc">Description</Label>
              <Textarea
                id="dept-desc"
                rows={3}
                {...form.register("description")}
                placeholder="Brief summary of department scope and responsibilities..."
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
                Cancel
              </Button>
              <Button type="submit">
                {editingDept ? "Save Changes" : "Create Department"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Department Employees Sheet */}
      <Sheet
        open={Boolean(viewingDept)}
        onOpenChange={(open) => {
          if (!open) setViewingDept(null);
        }}
      >
        <SheetContent side="right" className="flex w-full flex-col p-0 sm:max-w-lg">
          <SheetHeader className="border-b border-border px-6 py-4">
            <SheetTitle>{viewingDept?.name} Team</SheetTitle>
            <SheetDescription>
              {viewingEmployees.length} employees · Led by{" "}
              {viewingDept?.headName}
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 divide-y divide-border overflow-y-auto px-6 py-2">
            {viewingEmployees.length === 0 ? (
              <p className="py-10 text-center text-sm text-muted-foreground">
                No employees assigned to this department yet.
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

      {/* Delete Confirmation */}
      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Department</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove{" "}
              <span className="font-semibold text-foreground">
                {deleteTarget?.name}
              </span>
              ? Employees currently assigned to this department will remain in
              the directory.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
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
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
