"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INITIAL_ACTIVITIES, INITIAL_NOTIFICATIONS } from "@/data/activities";
import { INITIAL_ATTENDANCE } from "@/data/attendance";
import { INITIAL_DEPARTMENTS } from "@/data/departments";
import { INITIAL_EMPLOYEES } from "@/data/employees";
import { INITIAL_LEAVES } from "@/data/leaves";
import { INITIAL_PAYROLL } from "@/data/payroll";
import { INITIAL_PERFORMANCE } from "@/data/performance";
import { INITIAL_CANDIDATES, INITIAL_JOBS } from "@/data/recruitment";
import { TODAY_ISO } from "@/lib/constants";
import {
  ActivityItem,
  AttendanceRecord,
  AttendanceStatus,
  Candidate,
  CandidateStage,
  Department,
  Employee,
  HRNotification,
  HRSettings,
  JobOpening,
  JobStatus,
  LeaveRequest,
  LeaveStatus,
  Locale,
  PayrollRecord,
  PerformanceRating,
  PerformanceRecord,
  ReviewStatus,
} from "@/types";

const DEFAULT_SETTINGS: HRSettings = {
  companyName: "NEXHR Saudi Arabia Co.",
  companyEmail: "peopleops@nexhr.sa",
  timezone: "Asia/Riyadh (AST, UTC+03:00)",
  workingHoursStart: "08:00",
  workingHoursEnd: "17:00",
  fiscalYearStart: "January",
  userName: "Noura Al-Qahtani",
  userEmail: "noura.qahtani@nexhr.sa",
  userDesignation: "VP of People Operations",
  userLocation: "Riyadh",
  compactMode: false,
  emailNotifications: true,
  leaveAlertNotifications: true,
  payrollReminders: true,
  attendanceAlerts: false,
};

interface HRStoreState {
  employees: Employee[];
  departments: Department[];
  attendance: AttendanceRecord[];
  leaves: LeaveRequest[];
  payroll: PayrollRecord[];
  jobs: JobOpening[];
  candidates: Candidate[];
  performance: PerformanceRecord[];
  activities: ActivityItem[];
  notifications: HRNotification[];
  settings: HRSettings;
  locale: Locale;
  sidebarCollapsed: boolean;
  hasHydrated: boolean;

  setHasHydrated: (val: boolean) => void;
  setLocale: (locale: Locale) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (val: boolean) => void;

  addEmployee: (employee: Employee) => void;
  updateEmployee: (id: string, updates: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;

  addDepartment: (department: Department) => void;
  updateDepartment: (id: string, updates: Partial<Department>) => void;
  deleteDepartment: (id: string) => void;

  markAttendance: (
    employeeId: string,
    date: string,
    status: AttendanceStatus
  ) => void;

  addLeaveRequest: (
    request: Omit<LeaveRequest, "id" | "requestDate" | "status">
  ) => void;
  updateLeaveStatus: (
    id: string,
    status: LeaveStatus,
    reviewer?: string
  ) => void;

  markPayrollPaid: (id: string) => void;
  processMonthPayroll: (month: string) => void;

  addJobOpening: (
    job: Omit<JobOpening, "id" | "postedDate" | "applications">
  ) => void;
  updateJobStatus: (id: string, status: JobStatus) => void;
  updateCandidateStage: (id: string, stage: CandidateStage) => void;

  updatePerformanceReview: (
    id: string,
    updates: {
      score: number;
      reviewStatus: ReviewStatus;
      goalsCompleted: number;
      feedback: string;
    }
  ) => void;

  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateSettings: (updates: Partial<HRSettings>) => void;
  resetAllData: () => void;
}

function getRatingForScore(score: number): PerformanceRating {
  if (score >= 90) return "Outstanding";
  if (score >= 80) return "Exceeds Expectations";
  if (score >= 68) return "Meets Expectations";
  return "Needs Improvement";
}

function createActivity(
  type: ActivityItem["type"],
  title: string,
  description: string,
  actor: string
): ActivityItem {
  return {
    id: `ACT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    type,
    title,
    description,
    timestamp: "Just now",
    actor,
  };
}

export const useHRStore = create<HRStoreState>()(
  persist(
    (set, get) => ({
      employees: INITIAL_EMPLOYEES,
      departments: INITIAL_DEPARTMENTS,
      attendance: INITIAL_ATTENDANCE,
      leaves: INITIAL_LEAVES,
      payroll: INITIAL_PAYROLL,
      jobs: INITIAL_JOBS,
      candidates: INITIAL_CANDIDATES,
      performance: INITIAL_PERFORMANCE,
      activities: INITIAL_ACTIVITIES,
      notifications: INITIAL_NOTIFICATIONS,
      settings: DEFAULT_SETTINGS,
      locale: "en",
      sidebarCollapsed: false,
      hasHydrated: false,

      setHasHydrated: (val) => set({ hasHydrated: val }),
      setLocale: (locale) => set({ locale }),
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (val) => set({ sidebarCollapsed: val }),

      addEmployee: (employee) => {
        const actor = get().settings.userName;
        const todayAtt: AttendanceRecord = {
          id: `ATT-${TODAY_ISO}-${employee.id}`,
          employeeId: employee.id,
          employeeName: employee.fullName,
          department: employee.department,
          date: TODAY_ISO,
          checkIn: employee.status === "On Leave" ? null : "08:05 AM",
          checkOut: null,
          workingHours:
            employee.status === "On Leave" ? "0h 00m" : "In Progress",
          status: employee.status === "On Leave" ? "On Leave" : "Present",
        };
        const monthlyGross = Math.round(employee.salary / 12);
        const basicSalary = Math.round(monthlyGross * 0.65);
        const housingAllowance = Math.round(monthlyGross * 0.25);
        const allowances = monthlyGross - basicSalary;
        const deductions = Math.round((basicSalary + housingAllowance) * 0.0975);
        const newPayroll: PayrollRecord = {
          id: `PAY-2026-11-${employee.id}`,
          employeeId: employee.id,
          employeeName: employee.fullName,
          department: employee.department,
          designation: employee.designation,
          month: "2026-11",
          basicSalary,
          allowances,
          deductions,
          netSalary: basicSalary + allowances - deductions,
          paymentStatus: "Pending",
        };

        set((state) => ({
          employees: [employee, ...state.employees],
          attendance: [todayAtt, ...state.attendance],
          payroll: [newPayroll, ...state.payroll],
          activities: [
            createActivity(
              "employee_joined",
              "New employee onboarded",
              `${employee.fullName} joined ${employee.department} as ${employee.designation}.`,
              actor
            ),
            ...state.activities,
          ].slice(0, 15),
        }));
      },

      updateEmployee: (id, updates) => {
        const actor = get().settings.userName;
        const target = get().employees.find((e) => e.id === id);
        set((state) => ({
          employees: state.employees.map((emp) =>
            emp.id === id ? { ...emp, ...updates } : emp
          ),
          attendance: state.attendance.map((rec) =>
            rec.employeeId === id
              ? {
                  ...rec,
                  employeeName: updates.fullName ?? rec.employeeName,
                  department: updates.department ?? rec.department,
                }
              : rec
          ),
          payroll: state.payroll.map((pay) =>
            pay.employeeId === id
              ? {
                  ...pay,
                  employeeName: updates.fullName ?? pay.employeeName,
                  department: updates.department ?? pay.department,
                  designation: updates.designation ?? pay.designation,
                }
              : pay
          ),
          activities: target
            ? [
                createActivity(
                  "profile_updated",
                  updates.status && updates.status !== target.status
                    ? "Employee status updated"
                    : "Employee profile updated",
                  updates.status && updates.status !== target.status
                    ? `Changed status for ${updates.fullName ?? target.fullName} (${id}) from ${target.status} to ${updates.status}.`
                    : `Updated profile details for ${updates.fullName ?? target.fullName} (${id}).`,
                  actor
                ),
                ...state.activities,
              ].slice(0, 15)
            : state.activities,
        }));
      },

      deleteEmployee: (id) => {
        const actor = get().settings.userName;
        const target = get().employees.find((e) => e.id === id);
        set((state) => ({
          employees: state.employees.filter((emp) => emp.id !== id),
          attendance: state.attendance.filter((rec) => rec.employeeId !== id),
          payroll: state.payroll.filter((pay) => pay.employeeId !== id),
          leaves: state.leaves.filter((l) => l.employeeId !== id),
          performance: state.performance.filter((p) => p.employeeId !== id),
          activities: target
            ? [
                createActivity(
                  "profile_updated",
                  "Employee record removed",
                  `${target.fullName} (${id}) was removed from active directory.`,
                  actor
                ),
                ...state.activities,
              ].slice(0, 15)
            : state.activities,
        }));
      },

      addDepartment: (department) => {
        const actor = get().settings.userName;
        set((state) => ({
          departments: [department, ...state.departments],
          activities: [
            createActivity(
              "profile_updated",
              "Department created",
              `${department.name} department established under ${department.headName}.`,
              actor
            ),
            ...state.activities,
          ].slice(0, 15),
        }));
      },

      updateDepartment: (id, updates) => {
        const actor = get().settings.userName;
        const existing = get().departments.find((d) => d.id === id);
        set((state) => ({
          departments: state.departments.map((dept) =>
            dept.id === id ? { ...dept, ...updates } : dept
          ),
          employees:
            existing && updates.name && updates.name !== existing.name
              ? state.employees.map((emp) =>
                  emp.department === existing.name
                    ? { ...emp, department: updates.name! }
                    : emp
                )
              : state.employees,
          activities: existing
            ? [
                createActivity(
                  "profile_updated",
                  "Department updated",
                  `Updated configuration for ${updates.name ?? existing.name}.`,
                  actor
                ),
                ...state.activities,
              ].slice(0, 15)
            : state.activities,
        }));
      },

      deleteDepartment: (id) => {
        set((state) => ({
          departments: state.departments.filter((d) => d.id !== id),
        }));
      },

      markAttendance: (employeeId, date, status) => {
        const actor = get().settings.userName;
        const emp = get().employees.find((e) => e.id === employeeId);
        const nowCheckIn =
          status === "Present"
            ? "08:05 AM"
            : status === "Late"
              ? "08:48 AM"
              : null;
        const nowCheckOut =
          status === "Present" || status === "Late" ? "05:15 PM" : null;
        const workingHours =
          status === "Present"
            ? "9h 05m"
            : status === "Late"
              ? "8h 27m"
              : "0h 00m";

        set((state) => {
          const exists = state.attendance.some(
            (r) => r.employeeId === employeeId && r.date === date
          );
          const nextAttendance = exists
            ? state.attendance.map((r) =>
                r.employeeId === employeeId && r.date === date
                  ? {
                      ...r,
                      status,
                      checkIn: r.checkIn ?? nowCheckIn,
                      checkOut:
                        status === "Absent" || status === "On Leave"
                          ? null
                          : r.checkOut ?? nowCheckOut,
                      workingHours:
                        status === "Absent" || status === "On Leave"
                          ? "0h 00m"
                          : workingHours,
                    }
                  : r
              )
            : emp
              ? [
                  {
                    id: `ATT-${date}-${employeeId}`,
                    employeeId,
                    employeeName: emp.fullName,
                    department: emp.department,
                    date,
                    checkIn: nowCheckIn,
                    checkOut: nowCheckOut,
                    workingHours,
                    status,
                  },
                  ...state.attendance,
                ]
              : state.attendance;

          return {
            attendance: nextAttendance,
            employees:
              date === TODAY_ISO
                ? state.employees.map((e) =>
                    e.id === employeeId
                      ? {
                          ...e,
                          status:
                            status === "On Leave"
                              ? "On Leave"
                              : e.status === "On Leave"
                                ? "Active"
                                : e.status,
                        }
                      : e
                  )
                : state.employees,
            activities: emp
              ? [
                  createActivity(
                    "attendance_marked",
                    "Attendance updated",
                    `${emp.fullName} marked as ${status} for ${date}.`,
                    actor
                  ),
                  ...state.activities,
                ].slice(0, 15)
              : state.activities,
          };
        });
      },

      addLeaveRequest: (request) => {
        const newLeave: LeaveRequest = {
          ...request,
          id: `LEV-${Math.floor(2060 + Math.random() * 8000)}`,
          requestDate: TODAY_ISO,
          status: "Pending",
        };
        set((state) => ({
          leaves: [newLeave, ...state.leaves],
          activities: [
            createActivity(
              "leave_submitted",
              "Leave request submitted",
              `${request.employeeName} requested ${request.totalDays} day(s) of ${request.leaveType}.`,
              request.employeeName
            ),
            ...state.activities,
          ].slice(0, 15),
        }));
      },

      updateLeaveStatus: (id, status, reviewer) => {
        const actor = reviewer ?? get().settings.userName;
        const target = get().leaves.find((l) => l.id === id);
        set((state) => ({
          leaves: state.leaves.map((l) =>
            l.id === id ? { ...l, status, reviewedBy: actor } : l
          ),
          employees:
            target && status === "Approved"
              ? state.employees.map((e) =>
                  e.id === target.employeeId &&
                  target.startDate <= TODAY_ISO &&
                  target.endDate >= TODAY_ISO
                    ? { ...e, status: "On Leave" }
                    : e
                )
              : state.employees,
          attendance:
            target &&
            status === "Approved" &&
            target.startDate <= TODAY_ISO &&
            target.endDate >= TODAY_ISO
              ? state.attendance.map((a) =>
                  a.employeeId === target.employeeId && a.date === TODAY_ISO
                    ? {
                        ...a,
                        status: "On Leave",
                        checkIn: null,
                        checkOut: null,
                        workingHours: "0h 00m",
                      }
                    : a
                )
              : state.attendance,
          activities: target
            ? [
                createActivity(
                  "leave_submitted",
                  `Leave request ${status.toLowerCase()}`,
                  `${target.employeeName}'s ${target.leaveType} (${target.totalDays}d) was ${status.toLowerCase()}.`,
                  actor
                ),
                ...state.activities,
              ].slice(0, 15)
            : state.activities,
        }));
      },

      markPayrollPaid: (id) => {
        const actor = get().settings.userName;
        const target = get().payroll.find((p) => p.id === id);
        set((state) => ({
          payroll: state.payroll.map((p) =>
            p.id === id
              ? { ...p, paymentStatus: "Paid", paidOn: TODAY_ISO }
              : p
          ),
          activities: target
            ? [
                createActivity(
                  "payroll_processed",
                  "Salary disbursed",
                  `Processed payroll for ${target.employeeName} (${target.month}).`,
                  actor
                ),
                ...state.activities,
              ].slice(0, 15)
            : state.activities,
        }));
      },

      processMonthPayroll: (month) => {
        const actor = get().settings.userName;
        set((state) => ({
          payroll: state.payroll.map((p) =>
            p.month === month && p.paymentStatus !== "Paid"
              ? { ...p, paymentStatus: "Paid", paidOn: TODAY_ISO }
              : p
          ),
          activities: [
            createActivity(
              "payroll_processed",
              "Monthly payroll batch settled",
              `All pending disbursements for ${month} marked as Paid.`,
              actor
            ),
            ...state.activities,
          ].slice(0, 15),
        }));
      },

      addJobOpening: (job) => {
        const newJob: JobOpening = {
          ...job,
          id: `JOB-${Math.floor(320 + Math.random() * 600)}`,
          postedDate: TODAY_ISO,
          applications: 0,
        };
        set((state) => ({
          jobs: [newJob, ...state.jobs],
        }));
      },

      updateJobStatus: (id, status) => {
        set((state) => ({
          jobs: state.jobs.map((j) => (j.id === id ? { ...j, status } : j)),
        }));
      },

      updateCandidateStage: (id, stage) => {
        set((state) => ({
          candidates: state.candidates.map((c) =>
            c.id === id ? { ...c, stage } : c
          ),
        }));
      },

      updatePerformanceReview: (id, updates) => {
        const actor = get().settings.userName;
        const target = get().performance.find((p) => p.id === id);
        set((state) => ({
          performance: state.performance.map((p) =>
            p.id === id
              ? {
                  ...p,
                  ...updates,
                  rating: getRatingForScore(updates.score),
                  lastReviewDate: TODAY_ISO,
                }
              : p
          ),
          activities: target
            ? [
                createActivity(
                  "profile_updated",
                  "Performance review updated",
                  `Updated Q4 review score (${updates.score}/100) for ${target.employeeName}.`,
                  actor
                ),
                ...state.activities,
              ].slice(0, 15)
            : state.activities,
        }));
      },

      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),

      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),

      updateSettings: (updates) =>
        set((state) => ({
          settings: { ...state.settings, ...updates },
        })),

      resetAllData: () =>
        set({
          employees: INITIAL_EMPLOYEES,
          departments: INITIAL_DEPARTMENTS,
          attendance: INITIAL_ATTENDANCE,
          leaves: INITIAL_LEAVES,
          payroll: INITIAL_PAYROLL,
          jobs: INITIAL_JOBS,
          candidates: INITIAL_CANDIDATES,
          performance: INITIAL_PERFORMANCE,
          activities: INITIAL_ACTIVITIES,
          notifications: INITIAL_NOTIFICATIONS,
          settings: DEFAULT_SETTINGS,
        }),
    }),
    {
      name: "nexhr-workspace-storage-ksa-v2",
      skipHydration: true,
      partialize: (state) => ({
        employees: state.employees,
        departments: state.departments,
        attendance: state.attendance,
        leaves: state.leaves,
        payroll: state.payroll,
        jobs: state.jobs,
        candidates: state.candidates,
        performance: state.performance,
        activities: state.activities,
        notifications: state.notifications,
        settings: state.settings,
        locale: state.locale,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
