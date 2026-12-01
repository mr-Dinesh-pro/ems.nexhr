"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Calendar,
  CreditCard,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Trash2,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";
import { EmployeeFormSheet } from "@/components/employees/employee-form-sheet";
import { EmployeeAvatar } from "@/components/shared/employee-avatar";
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
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEmployeeMutations } from "@/hooks/use-hr-queries";
import { formatDate, formatINR } from "@/lib/formatters";
import { useHRStore } from "@/store/use-hr-store";

interface EmployeeDetailClientProps {
  id: string;
}

export function EmployeeDetailClient({ id }: EmployeeDetailClientProps) {
  const router = useRouter();
  const employees = useHRStore((s) => s.employees);
  const attendance = useHRStore((s) => s.attendance);
  const leaves = useHRStore((s) => s.leaves);
  const payroll = useHRStore((s) => s.payroll);
  const performance = useHRStore((s) => s.performance);
  const { removeMutation } = useEmployeeMutations();

  const [editOpen, setEditOpen] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);

  const employee = employees.find((e) => e.id === id);

  if (!employee) {
    return (
      <Card className="border-border/80 bg-card shadow-xs">
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <h2 className="text-lg font-semibold">Employee Not Found</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            No employee record exists for ID{" "}
            <span className="font-mono">{id}</span>.
          </p>
          <Button variant="outline" className="mt-4" asChild>
            <Link href="/employees">
              <ArrowLeft className="mr-1.5 size-4" />
              Back to Employees
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const empAttendance = attendance
    .filter((a) => a.employeeId === employee.id)
    .slice(0, 10);
  const empLeaves = leaves.filter((l) => l.employeeId === employee.id);
  const empPayroll = payroll.filter((p) => p.employeeId === employee.id);
  const empPerf = performance.find((p) => p.employeeId === employee.id);

  const handleDelete = async () => {
    await removeMutation.mutateAsync(employee.id);
    toast.success(`Removed ${employee.fullName} from directory`);
    router.push("/employees");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="ghost" size="sm" className="w-fit" asChild>
          <Link href="/employees">
            <ArrowLeft className="mr-1.5 size-4" />
            Back to Employees
          </Link>
        </Button>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
            <Pencil className="mr-1.5 size-4" />
            Edit Profile
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="mr-1.5 size-4" />
            Delete
          </Button>
        </div>
      </div>

      <Card className="border-border/80 bg-card shadow-xs">
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <EmployeeAvatar
                name={employee.fullName}
                image={employee.profileImage}
                size="lg"
                className="size-16 text-lg"
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-xl font-bold tracking-tight text-foreground">
                    {employee.fullName}
                  </h1>
                  <StatusBadge status={employee.status} />
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  {employee.designation} · {employee.department}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-muted-foreground">
                  <span className="font-mono font-medium text-foreground">
                    {employee.id}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3.5" />
                    {employee.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="size-3.5" />
                    Joined {formatDate(employee.joiningDate)}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 rounded-xl border border-border/80 bg-muted/30 p-4 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-medium text-muted-foreground uppercase">
                  Annual CTC
                </p>
                <p className="mt-0.5 text-base font-bold text-foreground tabular-nums">
                  {formatINR(employee.salary)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-muted-foreground uppercase">
                  Employment
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {employee.employmentType}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[11px] font-medium text-muted-foreground uppercase">
                  Manager
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-foreground">
                  {employee.manager}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Profile & Employment</TabsTrigger>
          <TabsTrigger value="attendance">
            Attendance ({empAttendance.length})
          </TabsTrigger>
          <TabsTrigger value="leaves">Leaves ({empLeaves.length})</TabsTrigger>
          <TabsTrigger value="payroll">Payroll & Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="border-border/80 bg-card shadow-xs">
              <CardHeader>
                <CardTitle className="text-base">Personal Information</CardTitle>
                <CardDescription>
                  Verified identity and contact details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Mail className="size-4" /> Email
                  </span>
                  <span className="font-medium">{employee.email}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Phone className="size-4" /> Phone
                  </span>
                  <span className="font-medium">{employee.phone}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <UserCheck className="size-4" /> Gender
                  </span>
                  <span className="font-medium">{employee.gender}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Calendar className="size-4" /> Date of Birth
                  </span>
                  <span className="font-medium">
                    {formatDate(employee.dateOfBirth)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/80 bg-card shadow-xs">
              <CardHeader>
                <CardTitle className="text-base">Employment Summary</CardTitle>
                <CardDescription>
                  Department placement & compensation breakdown
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Building2 className="size-4" /> Department
                  </span>
                  <span className="font-medium">{employee.department}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <MapPin className="size-4" /> Office Hub
                  </span>
                  <span className="font-medium">{employee.location}</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <CreditCard className="size-4" /> Monthly Gross
                  </span>
                  <span className="font-medium tabular-nums">
                    {formatINR(Math.round(employee.salary / 12))}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between py-1">
                  <span className="text-muted-foreground">Reporting Manager</span>
                  <span className="font-medium">{employee.manager}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="attendance">
          <Card className="border-border/80 bg-card shadow-xs">
            <CardHeader>
              <CardTitle className="text-base">Recent Attendance Logs</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-5">Date</TableHead>
                    <TableHead>Check In</TableHead>
                    <TableHead>Check Out</TableHead>
                    <TableHead>Working Hours</TableHead>
                    <TableHead className="pr-5 text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {empAttendance.map((rec) => (
                    <TableRow key={rec.id}>
                      <TableCell className="pl-5 font-medium">
                        {formatDate(rec.date)}
                      </TableCell>
                      <TableCell>{rec.checkIn ?? "—"}</TableCell>
                      <TableCell>{rec.checkOut ?? "—"}</TableCell>
                      <TableCell className="tabular-nums">
                        {rec.workingHours}
                      </TableCell>
                      <TableCell className="pr-5 text-right">
                        <StatusBadge status={rec.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leaves">
          <Card className="border-border/80 bg-card shadow-xs">
            <CardHeader>
              <CardTitle className="text-base">Leave History</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {empLeaves.length === 0 ? (
                <p className="p-6 text-sm text-muted-foreground">
                  No leave requests recorded for {employee.fullName}.
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-5">Leave Type</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Days</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead className="pr-5 text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {empLeaves.map((l) => (
                      <TableRow key={l.id}>
                        <TableCell className="pl-5 font-medium">
                          {l.leaveType}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {formatDate(l.startDate)} – {formatDate(l.endDate)}
                        </TableCell>
                        <TableCell>{l.totalDays}d</TableCell>
                        <TableCell className="max-w-xs truncate text-muted-foreground">
                          {l.reason}
                        </TableCell>
                        <TableCell className="pr-5 text-right">
                          <StatusBadge status={l.status} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payroll">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="border-border/80 bg-card shadow-xs">
              <CardHeader>
                <CardTitle className="text-base">Recent Payslips</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-5">Month</TableHead>
                      <TableHead>Net Salary</TableHead>
                      <TableHead className="pr-5 text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {empPayroll.map((pay) => (
                      <TableRow key={pay.id}>
                        <TableCell className="pl-5 font-medium">
                          {pay.month}
                        </TableCell>
                        <TableCell className="font-semibold tabular-nums">
                          {formatINR(pay.netSalary)}
                        </TableCell>
                        <TableCell className="pr-5 text-right">
                          <StatusBadge status={pay.paymentStatus} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="border-border/80 bg-card shadow-xs">
              <CardHeader>
                <CardTitle className="text-base">Performance Appraisal</CardTitle>
              </CardHeader>
              <CardContent>
                {empPerf ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-3xl font-bold tabular-nums">
                          {empPerf.score}/100
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Last reviewed {formatDate(empPerf.lastReviewDate)}
                        </p>
                      </div>
                      <StatusBadge status={empPerf.rating} />
                    </div>
                    <Progress value={empPerf.score} />
                    <p className="text-sm text-muted-foreground">
                      {empPerf.feedback}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Upcoming appraisal cycle scheduled for Q1 2027.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <EmployeeFormSheet
        open={editOpen}
        onOpenChange={setEditOpen}
        employee={employee}
      />

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Employee Record</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to permanently remove {employee.fullName} (
              {employee.id})?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={handleDelete}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
