import {
  AttendanceStatus,
  CandidateStage,
  EmployeeStatus,
  EmploymentType,
  Gender,
  LeaveType,
} from "@/types";

export const CORE_DEPARTMENTS = [
  "Engineering",
  "Marketing",
  "Human Resources",
  "Finance",
  "Sales",
  "Operations",
] as const;

export const EMPLOYMENT_TYPES: EmploymentType[] = [
  "Full-time",
  "Part-time",
  "Contract",
  "Intern",
];

export const EMPLOYEE_STATUSES: EmployeeStatus[] = [
  "Active",
  "On Leave",
  "Probation",
  "Inactive",
];

export const GENDERS: Gender[] = ["Male", "Female", "Non-binary"];

export const ATTENDANCE_STATUSES: AttendanceStatus[] = [
  "Present",
  "Late",
  "On Leave",
  "Absent",
];

export const LEAVE_TYPES: LeaveType[] = [
  "Casual Leave",
  "Sick Leave",
  "Annual Leave",
  "Maternity Leave",
  "Unpaid Leave",
];

export const CANDIDATE_STAGES: CandidateStage[] = [
  "Applied",
  "Screening",
  "Interview",
  "Selected",
  "Rejected",
];

export const LOCATIONS = [
  "Bengaluru",
  "Mumbai",
  "Hyderabad",
  "Pune",
  "Gurugram",
  "Chennai",
] as const;

export const TODAY_ISO = "2026-12-01";

export const ATTENDANCE_DATES = [
  "2026-12-01",
  "2026-11-30",
  "2026-11-27",
  "2026-11-26",
  "2026-11-25",
] as const;

export const PAYROLL_MONTHS = [
  { value: "2026-11", label: "November 2026" },
  { value: "2026-10", label: "October 2026" },
  { value: "2026-09", label: "September 2026" },
] as const;

export const DEPARTMENT_COLORS: Record<string, string> = {
  Engineering: "#4f46e5",
  Marketing: "#7c3aed",
  "Human Resources": "#0ea5e9",
  Finance: "#10b981",
  Sales: "#f59e0b",
  Operations: "#ec4899",
};

export const AVATAR_PALETTE = [
  "bg-indigo-600 text-white",
  "bg-violet-600 text-white",
  "bg-emerald-600 text-white",
  "bg-sky-600 text-white",
  "bg-amber-600 text-white",
  "bg-rose-600 text-white",
  "bg-teal-600 text-white",
  "bg-fuchsia-600 text-white",
] as const;
