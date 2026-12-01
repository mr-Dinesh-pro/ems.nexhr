"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useEmployeeMutations } from "@/hooks/use-hr-queries";
import {
  EMPLOYEE_STATUSES,
  EMPLOYMENT_TYPES,
  GENDERS,
  LOCATIONS,
  TODAY_ISO,
} from "@/lib/constants";
import {
  employeeFormSchema,
  EmployeeFormValues,
} from "@/schemas/hr-schemas";
import { useHRStore } from "@/store/use-hr-store";
import { Employee } from "@/types";

interface EmployeeFormSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employee?: Employee | null;
}

export function EmployeeFormSheet({
  open,
  onOpenChange,
  employee,
}: EmployeeFormSheetProps) {
  const isEditing = Boolean(employee);
  const departments = useHRStore((s) => s.departments);
  const employees = useHRStore((s) => s.employees);
  const { createMutation, editMutation } = useEmployeeMutations();

  const nextEmployeeId = React.useMemo(() => {
    const maxNum = employees.reduce((max, emp) => {
      const num = Number(emp.id.replace("EMP-", ""));
      return Number.isFinite(num) && num > max ? num : max;
    }, 1000);
    return `EMP-${maxNum + 1}`;
  }, [employees]);

  const defaultValues = React.useMemo<EmployeeFormValues>(
    () =>
      employee
        ? {
            id: employee.id,
            fullName: employee.fullName,
            email: employee.email,
            phone: employee.phone,
            gender: employee.gender,
            dateOfBirth: employee.dateOfBirth,
            department: employee.department,
            designation: employee.designation,
            employmentType: employee.employmentType,
            joiningDate: employee.joiningDate,
            salary: employee.salary,
            manager: employee.manager,
            location: employee.location,
            status: employee.status,
            profileImage: employee.profileImage ?? "",
          }
        : {
            id: nextEmployeeId,
            fullName: "",
            email: "",
            phone: "+91 ",
            gender: "Male",
            dateOfBirth: "1996-05-15",
            department: departments[0]?.name ?? "Engineering",
            designation: "",
            employmentType: "Full-time",
            joiningDate: TODAY_ISO,
            salary: 1200000,
            manager: "Arjun Malhotra",
            location: "Bengaluru",
            status: "Active",
            profileImage: "",
          },
    [employee, nextEmployeeId, departments]
  );

  const form = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeFormSchema),
    defaultValues,
  });

  React.useEffect(() => {
    if (open) {
      form.reset(defaultValues);
    }
  }, [open, defaultValues, form]);

  const onSubmit = async (values: EmployeeFormValues) => {
    const payload: Employee = {
      ...values,
      profileImage: values.profileImage?.trim() || undefined,
    };

    if (isEditing && employee) {
      await editMutation.mutateAsync({ id: employee.id, updates: payload });
      toast.success(`Updated ${values.fullName}'s profile`);
    } else {
      const duplicate = employees.some(
        (e) => e.id.toLowerCase() === values.id.toLowerCase()
      );
      if (duplicate) {
        form.setError("id", { message: "Employee ID already exists" });
        return;
      }
      await createMutation.mutateAsync(payload);
      toast.success(`Added ${values.fullName} to directory`);
    }
    onOpenChange(false);
  };

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col p-0 sm:max-w-xl">
        <SheetHeader className="border-b border-border px-6 py-4">
          <SheetTitle>
            {isEditing ? `Edit Employee (${employee?.id})` : "Add New Employee"}
          </SheetTitle>
          <SheetDescription>
            {isEditing
              ? "Update workforce details, role assignment, and compensation."
              : "Onboard a new team member into the NEXHR employee directory."}
          </SheetDescription>
        </SheetHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="emp-id">Employee ID</Label>
                <Input
                  id="emp-id"
                  {...register("id")}
                  disabled={isEditing}
                  placeholder="EMP-1250"
                />
                {errors.id && (
                  <p className="text-xs text-destructive">{errors.id.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="emp-fullname">Full Name</Label>
                <Input
                  id="emp-fullname"
                  {...register("fullName")}
                  placeholder="e.g. Aarav Kulkarni"
                />
                {errors.fullName && (
                  <p className="text-xs text-destructive">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="emp-email">Corporate Email</Label>
                <Input
                  id="emp-email"
                  type="email"
                  {...register("email")}
                  placeholder="name@nexhr.in"
                />
                {errors.email && (
                  <p className="text-xs text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="emp-phone">Phone Number</Label>
                <Input
                  id="emp-phone"
                  {...register("phone")}
                  placeholder="+91 98201 12345"
                />
                {errors.phone && (
                  <p className="text-xs text-destructive">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label>Gender</Label>
                <Controller
                  control={control}
                  name="gender"
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(val) => val && field.onChange(val)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {GENDERS.map((g) => (
                          <SelectItem key={g} value={g}>
                            {g}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="emp-dob">Date of Birth</Label>
                <Input id="emp-dob" type="date" {...register("dateOfBirth")} />
                {errors.dateOfBirth && (
                  <p className="text-xs text-destructive">
                    {errors.dateOfBirth.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label>Department</Label>
                <Controller
                  control={control}
                  name="department"
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(val) => val && field.onChange(val)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((d) => (
                          <SelectItem key={d.id} value={d.name}>
                            {d.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="emp-designation">Designation</Label>
                <Input
                  id="emp-designation"
                  {...register("designation")}
                  placeholder="e.g. Senior Software Engineer"
                />
                {errors.designation && (
                  <p className="text-xs text-destructive">
                    {errors.designation.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label>Employment Type</Label>
                <Controller
                  control={control}
                  name="employmentType"
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(val) => val && field.onChange(val)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {EMPLOYMENT_TYPES.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="emp-joining">Joining Date</Label>
                <Input
                  id="emp-joining"
                  type="date"
                  {...register("joiningDate")}
                />
                {errors.joiningDate && (
                  <p className="text-xs text-destructive">
                    {errors.joiningDate.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="emp-salary">Annual CTC (INR ₹)</Label>
                <Input
                  id="emp-salary"
                  type="number"
                  step={10000}
                  {...register("salary", { valueAsNumber: true })}
                />
                {errors.salary && (
                  <p className="text-xs text-destructive">
                    {errors.salary.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="emp-manager">Reporting Manager</Label>
                <Input
                  id="emp-manager"
                  {...register("manager")}
                  placeholder="e.g. Arjun Malhotra"
                />
                {errors.manager && (
                  <p className="text-xs text-destructive">
                    {errors.manager.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label>Work Location</Label>
                <Controller
                  control={control}
                  name="location"
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(val) => val && field.onChange(val)}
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
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <Label>Employment Status</Label>
                <Controller
                  control={control}
                  name="status"
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={(val) => val && field.onChange(val)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {EMPLOYEE_STATUSES.map((st) => (
                          <SelectItem key={st} value={st}>
                            {st}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="emp-avatar">Profile Image URL (Optional)</Label>
              <Input
                id="emp-avatar"
                {...register("profileImage")}
                placeholder="https://..."
              />
            </div>
          </div>

          <SheetFooter className="flex-row justify-end gap-2 border-t border-border px-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isEditing ? "Save Changes" : "Create Employee"}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
