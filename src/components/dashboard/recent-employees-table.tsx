"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
  const recent = [...employees]
    .sort((a, b) => b.joiningDate.localeCompare(a.joiningDate))
    .slice(0, 6);

  return (
    <Card className="border-border/80 bg-card shadow-xs">
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
        <div>
          <CardTitle className="text-base font-semibold">
            Recent Employees
          </CardTitle>
          <CardDescription>
            Latest additions to the organization directory
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/employees">
            View All
            <ArrowRight className="ml-1 size-3.5" />
          </Link>
        </Button>
      </CardHeader>

      <CardContent className="px-0 pb-2">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-5">Employee ID</TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Designation</TableHead>
                <TableHead>Joining Date</TableHead>
                <TableHead className="pr-5 text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recent.map((emp) => (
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
                  <TableCell className="text-sm text-foreground">
                    {emp.department}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {emp.designation}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground tabular-nums">
                    {formatDate(emp.joiningDate)}
                  </TableCell>
                  <TableCell className="pr-5 text-right">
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
