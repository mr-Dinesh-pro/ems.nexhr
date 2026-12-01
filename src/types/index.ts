export type Locale = "en" | "ar";

export type DepartmentName =
  | "Engineering"
  | "Marketing"
  | "Human Resources"
  | "Finance"
  | "Sales"
  | "Operations"
  | string;

export type EmploymentType = "Full-time" | "Part-time" | "Contract" | "Intern";
export type EmployeeStatus = "Active" | "On Leave" | "Probation" | "Inactive";
export type Gender = "Male" | "Female" | "Non-binary";

export interface Employee {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  gender: Gender;
  dateOfBirth: string;
  department: DepartmentName;
  designation: string;
  employmentType: EmploymentType;
  joiningDate: string;
  salary: number; // Annual package in SAR
  manager: string;
  location: string;
  status: EmployeeStatus;
  profileImage?: string;
}

export interface Department {
  id: string;
  name: DepartmentName;
  headId: string;
  headName: string;
  budget: number; // Annual budget in SAR
  activeProjects: number;
  location: string;
  description: string;
}

export type AttendanceStatus = "Present" | "Absent" | "On Leave" | "Late";

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: DepartmentName;
  date: string; // YYYY-MM-DD
  checkIn: string | null;
  checkOut: string | null;
  workingHours: string;
  status: AttendanceStatus;
}

export type LeaveType =
  | "Casual Leave"
  | "Sick Leave"
  | "Annual Leave"
  | "Maternity Leave"
  | "Unpaid Leave";

export type LeaveStatus = "Pending" | "Approved" | "Rejected";

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: DepartmentName;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  requestDate: string;
  status: LeaveStatus;
  reviewedBy?: string;
}

export type PaymentStatus = "Paid" | "Pending" | "Processing";

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: DepartmentName;
  designation: string;
  month: string; // YYYY-MM
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  paymentStatus: PaymentStatus;
  paidOn?: string;
}

export type JobStatus = "Open" | "Closed" | "On Hold";

export interface JobOpening {
  id: string;
  title: string;
  department: DepartmentName;
  employmentType: EmploymentType;
  location: string;
  applications: number;
  postedDate: string;
  status: JobStatus;
  salaryRange: string;
}

export type CandidateStage =
  | "Applied"
  | "Screening"
  | "Interview"
  | "Selected"
  | "Rejected";

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  jobId: string;
  jobTitle: string;
  department: DepartmentName;
  stage: CandidateStage;
  experienceYears: number;
  appliedDate: string;
  rating: number;
}

export type PerformanceRating =
  | "Outstanding"
  | "Exceeds Expectations"
  | "Meets Expectations"
  | "Needs Improvement";

export type ReviewStatus = "Completed" | "In Progress" | "Pending";

export interface PerformanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: DepartmentName;
  designation: string;
  score: number; // 0-100
  rating: PerformanceRating;
  lastReviewDate: string;
  reviewStatus: ReviewStatus;
  reviewer: string;
  goalsCompleted: number;
  totalGoals: number;
  feedback: string;
}

export type ActivityType =
  | "employee_joined"
  | "leave_submitted"
  | "profile_updated"
  | "attendance_marked"
  | "payroll_processed";

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: string;
  actor: string;
}

export interface HRNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  href: string;
}

export interface HRSettings {
  companyName: string;
  companyEmail: string;
  timezone: string;
  workingHoursStart: string;
  workingHoursEnd: string;
  fiscalYearStart: string;
  userName: string;
  userEmail: string;
  userDesignation: string;
  userLocation: string;
  compactMode: boolean;
  emailNotifications: boolean;
  leaveAlertNotifications: boolean;
  payrollReminders: boolean;
  attendanceAlerts: boolean;
}
