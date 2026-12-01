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
import { useTranslation } from "react-i18next";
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
import { downloadCSV, formatDate, formatSAR } from "@/lib/formatters";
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
  const { t } = useTranslation();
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
  const [pageSize, setPageSize] = React.useState(15);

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
        "Annual Salary (SAR)",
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
        title={t("employees.title")}
        description={t("employees.description", { count: employees.length })}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={handleExportCSV}>
              <Download className="me-1.5 size-4" />
              {t("common.exportCsv")}
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setEditingEmployee(null);
                setFormOpen(true);
              }}
            >
              <Plus className="me-1.5 size-4" />
              {t("employees.addEmployee")}
            </Button>
          </>
        }
      />

      {/* Filter Bar */}
      <Card className="border-border/80 bg-card shadow-xs">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 start-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder={t("employees.searchPlaceholder")}
                className="ps-8"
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
                  {EMPLOYEE_STATUSES.map((st) => (
                    <SelectItem key={st} value={st}>
                      {t(`statuses.${st}`, { defaultValue: st })}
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
                  {t("common.clearFilters")}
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
                {t("employees.emptyTitle")}
              </h3>
              <p className="mt-1 max-w-sm text-xs text-muted-foreground">
                {t("employees.emptyDesc")}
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
                {t("common.resetFilters")}
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="ps-5">
                      <button
                        type="button"
                        onClick={() => handleSort("id")}
                        className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                      >
                        {t("employees.idCol")}
                        <ArrowUpDown className="size-3" />
                      </button>
                    </TableHead>
                    <TableHead>
                      <button
                        type="button"
                        onClick={() => handleSort("fullName")}
                        className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                      >
                        {t("common.employee")}
                        <ArrowUpDown className="size-3" />
                      </button>
                    </TableHead>
                    <TableHead>
                      <button
                        type="button"
                        onClick={() => handleSort("department")}
                        className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                      >
                        {t("common.department")}
                        <ArrowUpDown className="size-3" />
                      </button>
                    </TableHead>
                    <TableHead>{t("common.designation")}</TableHead>
                    <TableHead>{t("common.location")}</TableHead>
                    <TableHead>
                      <button
                        type="button"
                        onClick={() => handleSort("joiningDate")}
                        className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                      >
                        {t("employees.joinedCol")}
                        <ArrowUpDown className="size-3" />
                      </button>
                    </TableHead>
                    <TableHead>
                      <button
                        type="button"
                        onClick={() => handleSort("salary")}
                        className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                      >
                        {t("employees.salaryCol")}
                        <ArrowUpDown className="size-3" />
                      </button>
                    </TableHead>
                    <TableHead>
                      <button
                        type="button"
                        onClick={() => handleSort("status")}
                        className="inline-flex items-center gap-1 font-medium hover:text-foreground"
                      >
                        {t("common.status")}
                        <ArrowUpDown className="size-3" />
                      </button>
                    </TableHead>
                    <TableHead className="pe-5 text-end">
                      {t("common.actions")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginated.map((emp) => (
                    <TableRow
                      key={emp.id}
                      className="transition-colors hover:bg-muted/40"
                    >
                      <TableCell className="ps-5 font-mono text-xs text-muted-foreground">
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
                      <TableCell className="text-sm">
                        {t(`departmentsMap.${emp.department}`, {
                          defaultValue: emp.department,
                        })}
                      </TableCell>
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
                        {formatSAR(emp.salary)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={emp.status} />
                      </TableCell>
                      <TableCell className="pe-5 text-end">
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
                                {t("employees.viewProfile")}
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => {
                                setEditingEmployee(emp);
                                setFormOpen(true);
                              }}
                            >
                              <Pencil className="size-4" />
                              {t("employees.editDetails")}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              variant="destructive"
                              onClick={() => setDeleteTarget(emp)}
                            >
                              <Trash2 className="size-4" />
                              {t("employees.deleteEmployee")}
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
              <div className="flex flex-wrap items-center gap-3">
                <p className="tabular-nums">
                  {t("common.showing")}{" "}
                  <span className="font-semibold text-foreground">
                    {(safePage - 1) * pageSize + 1}
                  </span>{" "}
                  {t("common.to")}{" "}
                  <span className="font-semibold text-foreground">
                    {Math.min(safePage * pageSize, filtered.length)}
                  </span>{" "}
                  {t("common.of")}{" "}
                  <span className="font-semibold text-foreground">
                    {filtered.length}
                  </span>{" "}
                  {t("employees.title")}
                </p>

                <div className="flex items-center gap-1.5">
                  <span>{t("common.rowsPerPage")}:</span>
                  <Select
                    value={String(pageSize)}
                    onValueChange={(val) => {
                      setPageSize(Number(val));
                      setPage(1);
                    }}
                  >
                    <SelectTrigger className="h-7 w-[68px] text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="15">15</SelectItem>
                      <SelectItem value="25">25</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft className="me-1 size-4 rtl:rotate-180" />
                  {t("common.previous")}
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
          )}
        </CardContent>
      </Card>

      <EmployeeFormSheet
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditingEmployee(null);
        }}
        employee={editingEmployee}
      />

      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("employees.deleteDialogTitle")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("employees.deleteDialogDesc", {
                name: deleteTarget?.fullName ?? "",
                id: deleteTarget?.id ?? "",
              })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleConfirmDelete}
            >
              {t("employees.deleteEmployee")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
