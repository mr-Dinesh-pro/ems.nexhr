"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { EmployeeAvatar } from "@/components/shared/employee-avatar";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/formatters";
import { Employee } from "@/types";

interface RecentEmployeesTableProps {
  employees: Employee[];
}

export function RecentEmployeesTable({ employees }: RecentEmployeesTableProps) {
  const { t } = useTranslation();
  const recent = [...employees]
    .sort((a, b) => b.joiningDate.localeCompare(a.joiningDate))
    .slice(0, 9);

  return (
    <Card className="flex h-full flex-col overflow-hidden border-border/80 bg-card shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between gap-2 border-b border-border/50 pb-3">
        <div>
          <CardTitle className="text-base font-semibold">
            {t("dashboard.recentEmployees")}
          </CardTitle>
          <CardDescription>
            {t("dashboard.recentEmployeesDesc")}
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/employees">
            {t("dashboard.viewAll")}
            <ArrowRight className="ms-1 size-3.5 rtl:rotate-180" />
          </Link>
        </Button>
      </CardHeader>

      <CardContent className="flex-1 px-0 pb-1 pt-0">
        <div className="overflow-x-auto">
          <Table className="w-full">
            <TableHeader>
              <TableRow className="bg-muted/25 hover:bg-muted/25">
                <TableHead className="w-[84px] ps-4 pe-2 text-xs">
                  {t("employees.idCol")}
                </TableHead>
                <TableHead className="px-2 text-xs">
                  {t("common.employee")}
                </TableHead>
                <TableHead className="hidden px-2 text-xs md:table-cell">
                  {t("common.department")}
                </TableHead>
                <TableHead className="hidden px-2 text-xs lg:table-cell">
                  {t("common.designation")}
                </TableHead>
                <TableHead className="hidden px-2 text-xs lg:table-cell">
                  {t("employees.joinedCol")}
                </TableHead>
                <TableHead className="ps-2 pe-4 text-end text-xs">
                  {t("common.status")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recent.map((emp) => (
                <TableRow
                  key={emp.id}
                  className="transition-colors hover:bg-emerald-500/[0.04]"
                >
                  <TableCell className="ps-4 pe-2 py-2.5 font-mono text-xs text-muted-foreground whitespace-nowrap">
                    {emp.id}
                  </TableCell>
                  <TableCell className="px-2 py-2.5">
                    <Link
                      href={`/employees/${emp.id}`}
                      className="group flex min-w-0 items-center gap-2"
                    >
                      <EmployeeAvatar
                        name={emp.fullName}
                        image={emp.profileImage}
                        size="sm"
                      />
                      <div className="min-w-0 max-w-[145px]">
                        <p className="truncate text-sm font-medium text-foreground group-hover:text-primary">
                          {emp.fullName}
                        </p>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {emp.email}
                        </p>
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell className="hidden px-2 py-2.5 text-xs font-medium text-foreground whitespace-nowrap md:table-cell">
                    {t(`departmentsMap.${emp.department}`, {
                      defaultValue: emp.department,
                    })}
                  </TableCell>
                  <TableCell className="hidden max-w-[135px] truncate px-2 py-2.5 text-xs text-muted-foreground lg:table-cell">
                    {emp.designation}
                  </TableCell>
                  <TableCell className="hidden px-2 py-2.5 text-xs text-muted-foreground whitespace-nowrap tabular-nums lg:table-cell">
                    {formatDate(emp.joiningDate)}
                  </TableCell>
                  <TableCell className="ps-2 pe-4 py-2.5 text-end whitespace-nowrap">
                    <StatusBadge status={emp.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
