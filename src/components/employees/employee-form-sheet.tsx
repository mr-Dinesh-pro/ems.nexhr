"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation();
  const isEditing = Boolean(employee);
  const departments = useHRStore((s) => s.departments);
  const employees = useHRStore((s) => s.employees);
  const locale = useHRStore((s) => s.locale);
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
            phone: "+966 5",
            gender: "Male",
            dateOfBirth: "1996-05-15",
            department: departments[0]?.name ?? "Engineering",
            designation: "",
            employmentType: "Full-time",
            joiningDate: TODAY_ISO,
            salary: 180000,
            manager: "Faisal Al-Harbi",
            location: "Riyadh",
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
      <SheetContent
        side={locale === "ar" ? "left" : "right"}
        className="flex w-full flex-col p-0 sm:max-w-xl"
      >
        <SheetHeader className="border-b border-border px-6 py-4">
          <SheetTitle>
            {isEditing
              ? t("employees.editSheetTitle", { id: employee?.id ?? "" })
              : t("employees.addSheetTitle")}
          </SheetTitle>
          <SheetDescription>
            {isEditing
              ? t("employees.editSheetDesc")
              : t("employees.addSheetDesc")}
          </SheetDescription>
        </SheetHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="emp-id">{t("common.employeeId")}</Label>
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
                <Label htmlFor="emp-fullname">{t("employees.fullName")}</Label>
                <Input
                  id="emp-fullname"
                  {...register("fullName")}
                  placeholder="e.g. Abdullah Al-Qahtani"
                />
                {errors.fullName && (
                  <p className="text-xs text-destructive">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="emp-email">
                  {t("employees.corporateEmail")}
                </Label>
                <Input
                  id="emp-email"
                  type="email"
                  {...register("email")}
                  placeholder="name@nexhr.sa"
                />
                {errors.email && (
                  <p className="text-xs text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="emp-phone">{t("employees.phoneNumber")}</Label>
                <Input
                  id="emp-phone"
                  {...register("phone")}
                  placeholder="+966 50 412 8890"
                />
                {errors.phone && (
                  <p className="text-xs text-destructive">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label>{t("employees.gender")}</Label>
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
                <Label htmlFor="emp-dob">{t("employees.dateOfBirth")}</Label>
                <Input id="emp-dob" type="date" {...register("dateOfBirth")} />
                {errors.dateOfBirth && (
                  <p className="text-xs text-destructive">
                    {errors.dateOfBirth.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label>{t("common.department")}</Label>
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
                            {t(`departmentsMap.${d.name}`, {
                              defaultValue: d.name,
                            })}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="emp-designation">
                  {t("common.designation")}
                </Label>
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
                <Label>{t("employees.employmentType")}</Label>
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
                        {EMPLOYMENT_TYPES.map((typeOpt) => (
                          <SelectItem key={typeOpt} value={typeOpt}>
                            {typeOpt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="emp-joining">
                  {t("employees.joiningDate")}
                </Label>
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
                <Label htmlFor="emp-salary">{t("employees.annualCtc")}</Label>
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
                <Label htmlFor="emp-manager">
                  {t("employees.reportingManager")}
                </Label>
                <Input
                  id="emp-manager"
                  {...register("manager")}
                  placeholder="e.g. Faisal Al-Harbi"
                />
                {errors.manager && (
                  <p className="text-xs text-destructive">
                    {errors.manager.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label>{t("employees.workLocation")}</Label>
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
                <Label>{t("employees.employmentStatus")}</Label>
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
                            {t(`statuses.${st}`, { defaultValue: st })}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="emp-avatar">
                {t("employees.profileImageUrl")}
              </Label>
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
              {t("common.cancel")}
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isEditing
                ? t("common.saveChanges")
                : t("employees.createEmployee")}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
