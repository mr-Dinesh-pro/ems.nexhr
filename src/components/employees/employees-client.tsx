"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { EmployeeFormSheet } from "@/components/employees/employee-form-sheet";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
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
import { useEmployeeMutations, useEmployeesQuery } from "@/hooks/use-hr-queries";
import { EMPLOYEE_STATUSES } from "@/lib/constants";
import { downloadCSV, formatDate, formatINR } from "@/lib/formatters";
import { useHRStore } from "@/store/use-hr-store";
import { Employee } from "@/types";

type SortKey =
  | "id"
  | "fullName"
  | "department"
  | "joiningDate"
  | "salary"
  | "status";

export function EmployeesClient() {
  const searchParams = useSearchParams();
  const { data: employees } = useEmployeesQuery();
  const departments = useHRStore((s) => s.departments);
  const { removeMutation } = useEmployeeMutations();

  const [search, setSearch] = React.useState("");
  const [departmentFilter, setDepartmentFilter] = React.useState("all");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [sortKey, setSortKey] = React.useState<SortKey>("id");
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");
  const [page, setPage] = React.useState(1);
  const pageSize = 10;

  const [formOpen, setFormOpen] = React.useState(
    searchParams.get("action") === "add"
  );
  const [editingEmployee, setEditingEmployee] =
    React.useState<Employee | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<Employee | null>(null);

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return employees
      .filter((emp) => {
        if (
          departmentFilter !== "all" &&
          emp.department !== departmentFilter
        ) {
          return false;
        }
        if (statusFilter !== "all" && emp.status !== statusFilter) {
          return false;
        }
        if (q) {
          return (
            emp.fullName.toLowerCase().includes(q) ||
            emp.id.toLowerCase().includes(q) ||
            emp.email.toLowerCase().includes(q) ||
            emp.designation.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortKey === "salary") {
          cmp = a.salary - b.salary;
        } else {
          cmp = String(a[sortKey]).localeCompare(String(b[sortKey]));
        }
        return sortDir === "asc" ? cmp : -cmp;
      });
  }, [employees, search, departmentFilter, statusFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const handleExportCSV = () => {
    downloadCSV(
      "nexhr-employees.csv",
      [
        "Employee ID",
        "Full Name",
        "Email",
        "Phone",
        "Department",
        "Designation",
        "Type",
        "Joining Date",
        "Annual CTC (INR)",
        "Location",
        "Status",
      ],
      filtered.map((e) => [
        e.id,
        e.fullName,
        e.email,
        e.phone,
        e.department,
        e.designation,
        e.employmentType,
        e.joiningDate,
        e.salary,
        e.location,
        e.status,
      ])
    );
    toast.success(`Exported ${filtered.length} employee records to CSV`);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    await removeMutation.mutateAsync(deleteTarget.id);
    toast.success(`Deleted ${deleteTarget.fullName} (${deleteTarget.id})`);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Employees"
        description={`Manage ${employees.length} workforce records, roles, and reporting lines.`}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={handleExportCSV}>
              <Download className="mr-1.5 size-4" />
              Export CSV
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setEditingEmployee(null);
                setFormOpen(true);
              }}
            >
              <Plus className="mr-1.5 size-4" />
              Add Employee
            </Button>
          </>
        }
      />

      {/* Filter Bar */}
      <Card className="border-border/80 bg-card shadow-xs">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by name, ID, email or role..."
                className="pl-8"
              />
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
                  <SelectValue placeholder="All Departments" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {departments.map((d) => (
                    <SelectItem key={d.id} value={d.name}>
                      {d.name}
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
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  {EMPLOYEE_STATUSES.map((st) => (
                    <SelectItem key={st} value={st}>
                      {st}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {(search ||
                departmentFilter !== "all" ||
                statusFilter !== "all") && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearch("");
                    setDepartmentFilter("all");
                    setStatusFilter("all");
                    setPage(1);
                  }}
                >
                  Clear filters
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Employees Data Table */}
      <Card className="border-border/80 bg-card shadow-xs">
        <CardContent className="p-0">
          {paginated.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Users className="size-6" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-foreground">
                No employees match your criteria
              </h3>
              <p className="mt-1 max-w-sm text-xs text-muted-foreground">
                Adjust your search or filters, or add a new team member to the
                organization.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => {
                  setSearch("");
                  setDepartmentFilter("all");
                  setStatusFilter("all");
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-5">
                      <button
                        type="button"
                        onClick={() => handleSort("id")}
                        className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                      >
                        ID
                        <ArrowUpDown className="size-3" />
                      </button>
                    </TableHead>
                    <TableHead>
                      <button
                        type="button"
                        onClick={() => handleSort("fullName")}
                        className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                      >
                        Employee
                        <ArrowUpDown className="size-3" />
                      </button>
                    </TableHead>
                    <TableHead>
                      <button
                        type="button"
                        onClick={() => handleSort("department")}
                        className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                      >
                        Department
                        <ArrowUpDown className="size-3" />
                      </button>
                    </TableHead>
                    <TableHead>Designation</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>
                      <button
                        type="button"
                        onClick={() => handleSort("joiningDate")}
                        className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                      >
                        Joined
                        <ArrowUpDown className="size-3" />
                      </button>
                    </TableHead>
                    <TableHead>
                      <button
                        type="button"
                        onClick={() => handleSort("salary")}
                        className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                      >
                        Annual CTC
                        <ArrowUpDown className="size-3" />
                      </button>
                    </TableHead>
                    <TableHead>
                      <button
                        type="button"
                        onClick={() => handleSort("status")}
                        className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                      >
                        Status
                        <ArrowUpDown className="size-3" />
                      </button>
                    </TableHead>
                    <TableHead className="pr-5 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginated.map((emp) => (
                    <TableRow
                      key={emp.id}
                      className="transition-colors hover:bg-muted/40"
                    >
                      <TableCell className="pl-5 font-mono text-xs text-muted-foreground">
                        {emp.id}
                      </TableCell>
                      <TableCell>
                        <Link
                          href={`/employees/${emp.id}`}
                          className="group flex items-center gap-2.5"
                        >
                          <EmployeeAvatar
                            name={emp.fullName}
                            image={emp.profileImage}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-foreground group-hover:text-primary">
                              {emp.fullName}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {emp.email}
                            </p>
                          </div>
                        </Link>
                      </TableCell>
                      <TableCell className="text-sm">{emp.department}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {emp.designation}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {emp.location}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground tabular-nums">
                        {formatDate(emp.joiningDate)}
                      </TableCell>
                      <TableCell className="text-sm font-medium tabular-nums">
                        {formatINR(emp.salary)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={emp.status} />
                      </TableCell>
                      <TableCell className="pr-5 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              aria-label={`Actions for ${emp.fullName}`}
                            >
                              <MoreHorizontal className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/employees/${emp.id}`}>
                                <Eye className="size-4" />
                                View Profile
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => {
                                setEditingEmployee(emp);
                                setFormOpen(true);
                              }}
                            >
                              <Pencil className="size-4" />
                              Edit Details
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              variant="destructive"
                              onClick={() => setDeleteTarget(emp)}
                            >
                              <Trash2 className="size-4" />
                              Delete Employee
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Pagination */}
          {filtered.length > 0 && (
            <div className="flex flex-col items-center justify-between gap-3 border-t border-border px-5 py-3.5 text-xs text-muted-foreground sm:flex-row">
              <p className="tabular-nums">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {(safePage - 1) * pageSize + 1}
                </span>{" "}
                to{" "}
                <span className="font-semibold text-foreground">
                  {Math.min(safePage * pageSize, filtered.length)}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-foreground">
                  {filtered.length}
                </span>{" "}
                employees
              </p>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft className="mr-1 size-4" />
                  Previous
                </Button>
                <span className="px-2 font-medium text-foreground tabular-nums">
                  Page {safePage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                  <ChevronRight className="ml-1 size-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Reusable Add/Edit Form Sheet */}
      <EmployeeFormSheet
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditingEmployee(null);
        }}
        employee={editingEmployee}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Employee Record</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove{" "}
              <span className="font-semibold text-foreground">
                {deleteTarget?.fullName}
              </span>{" "}
              ({deleteTarget?.id}) from NEXHR? Associated attendance, leave, and
              payroll entries will also be cleared.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleConfirmDelete}
            >
              Delete Employee
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
