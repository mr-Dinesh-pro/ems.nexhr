"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useHRStore } from "@/store/use-hr-store";
import { AttendanceStatus, Employee, LeaveRequest, LeaveStatus } from "@/types";

export const hrQueryKeys = {
  employees: ["hr", "employees"] as const,
  departments: ["hr", "departments"] as const,
  attendance: (date: string) => ["hr", "attendance", date] as const,
  leaves: ["hr", "leaves"] as const,
  payroll: (month: string) => ["hr", "payroll", month] as const,
  recruitment: ["hr", "recruitment"] as const,
  performance: ["hr", "performance"] as const,
};

export function useEmployeesQuery() {
  const employees = useHRStore((s) => s.employees);
  const hasHydrated = useHRStore((s) => s.hasHydrated);

  return useQuery({
    queryKey: [...hrQueryKeys.employees, employees, hasHydrated],
    queryFn: async () => employees,
    initialData: employees,
    initialDataUpdatedAt: 0,
  });
}

export function useEmployeeMutations() {
  const queryClient = useQueryClient();
  const addEmployee = useHRStore((s) => s.addEmployee);
  const updateEmployee = useHRStore((s) => s.updateEmployee);
  const deleteEmployee = useHRStore((s) => s.deleteEmployee);

  const createMutation = useMutation({
    mutationFn: async (employee: Employee) => {
      addEmployee(employee);
      return employee;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: hrQueryKeys.employees });
    },
  });

  const editMutation = useMutation({
    mutationFn: async ({
      id,
      updates,
    }: {
      id: string;
      updates: Partial<Employee>;
    }) => {
      updateEmployee(id, updates);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: hrQueryKeys.employees });
    },
  });

  const removeMutation = useMutation({
    mutationFn: async (id: string) => {
      deleteEmployee(id);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: hrQueryKeys.employees });
    },
  });

  return { createMutation, editMutation, removeMutation };
}

export interface ToggleEmployeeStatusVariables {
  id: string;
  status: "Active" | "Inactive";
}

export interface ToggleEmployeeStatusResponse {
  employee: Employee;
  previousStatus: Employee["status"];
  updatedAt: string;
  message: string;
}

export function useToggleEmployeeStatusMutation() {
  const queryClient = useQueryClient();
  const updateEmployee = useHRStore((s) => s.updateEmployee);

  return useMutation<
    ToggleEmployeeStatusResponse,
    Error,
    ToggleEmployeeStatusVariables
  >({
    mutationFn: async ({ id, status }) => {
      const response = await fetch(
        `/api/employees/${encodeURIComponent(id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        }
      );

      let data: (ToggleEmployeeStatusResponse & { error?: string }) | null =
        null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok || !data?.employee) {
        throw new Error(
          data?.error ??
            `Failed to update employee status (HTTP ${response.status})`
        );
      }

      return data;
    },
    onSuccess: (data, variables) => {
      updateEmployee(variables.id, { status: data.employee.status });
      queryClient.invalidateQueries({ queryKey: ["hr"] });
    },
  });
}

export function useAttendanceQuery(date: string) {
  const attendance = useHRStore((s) => s.attendance);
  const filtered = attendance.filter((r) => r.date === date);

  return useQuery({
    queryKey: [...hrQueryKeys.attendance(date), filtered],
    queryFn: async () => filtered,
    initialData: filtered,
    initialDataUpdatedAt: 0,
  });
}

export function useAttendanceMutation() {
  const queryClient = useQueryClient();
  const markAttendance = useHRStore((s) => s.markAttendance);

  return useMutation({
    mutationFn: async ({
      employeeId,
      date,
      status,
    }: {
      employeeId: string;
      date: string;
      status: AttendanceStatus;
    }) => {
      markAttendance(employeeId, date, status);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: hrQueryKeys.attendance(variables.date),
      });
    },
  });
}

export function useLeavesQuery() {
  const leaves = useHRStore((s) => s.leaves);

  return useQuery({
    queryKey: [...hrQueryKeys.leaves, leaves],
    queryFn: async () => leaves,
    initialData: leaves,
    initialDataUpdatedAt: 0,
  });
}

export function useLeaveMutations() {
  const queryClient = useQueryClient();
  const addLeaveRequest = useHRStore((s) => s.addLeaveRequest);
  const updateLeaveStatus = useHRStore((s) => s.updateLeaveStatus);

  const createLeave = useMutation({
    mutationFn: async (
      req: Omit<LeaveRequest, "id" | "requestDate" | "status">
    ) => {
      addLeaveRequest(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: hrQueryKeys.leaves });
    },
  });

  const reviewLeave = useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: LeaveStatus;
    }) => {
      updateLeaveStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: hrQueryKeys.leaves });
    },
  });

  return { createLeave, reviewLeave };
}

export function usePayrollQuery(month: string) {
  const payroll = useHRStore((s) => s.payroll);
  const filtered = payroll.filter((p) => p.month === month);

  return useQuery({
    queryKey: [...hrQueryKeys.payroll(month), filtered],
    queryFn: async () => filtered,
    initialData: filtered,
    initialDataUpdatedAt: 0,
  });
}
