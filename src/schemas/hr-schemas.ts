import { z } from "zod";

export const employeeFormSchema = z.object({
  id: z.string().min(3, "Employee ID is required"),
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Enter a valid corporate email address"),
  phone: z
    .string()
    .min(10, "Enter a valid KSA phone number (+966...)")
    .max(18, "Phone number is too long"),
  gender: z.enum(["Male", "Female", "Non-binary"]),
  dateOfBirth: z.string().min(4, "Date of birth is required"),
  department: z.string().min(2, "Select a department"),
  designation: z.string().min(2, "Designation is required"),
  employmentType: z.enum(["Full-time", "Part-time", "Contract", "Intern"]),
  joiningDate: z.string().min(4, "Joining date is required"),
  salary: z
    .number({ error: "Enter a valid annual package" })
    .min(36000, "Annual salary must be at least SAR 36,000")
    .max(5000000, "Annual salary exceeds limit"),
  manager: z.string().min(2, "Reporting manager is required"),
  location: z.string().min(2, "Work location is required"),
  status: z.enum(["Active", "On Leave", "Probation", "Inactive"]),
  profileImage: z.string().optional(),
});

export type EmployeeFormValues = z.infer<typeof employeeFormSchema>;

export const departmentFormSchema = z.object({
  name: z.string().min(2, "Department name is required"),
  headName: z.string().min(2, "Department head is required"),
  headId: z.string().min(3, "Head employee ID is required"),
  budget: z
    .number({ error: "Enter a valid budget" })
    .min(250000, "Budget must be at least SAR 250,000"),
  activeProjects: z
    .number({ error: "Enter active projects count" })
    .min(0, "Cannot be negative")
    .max(200),
  location: z.string().min(2, "Primary location is required"),
  description: z.string().min(5, "Provide a brief description"),
});

export type DepartmentFormValues = z.infer<typeof departmentFormSchema>;

export const leaveRequestFormSchema = z.object({
  employeeId: z.string().min(3, "Select an employee"),
  leaveType: z.enum([
    "Casual Leave",
    "Sick Leave",
    "Annual Leave",
    "Maternity Leave",
    "Unpaid Leave",
  ]),
  startDate: z.string().min(4, "Start date is required"),
  endDate: z.string().min(4, "End date is required"),
  reason: z.string().min(5, "Please provide a clear reason (min 5 chars)"),
});

export type LeaveRequestFormValues = z.infer<typeof leaveRequestFormSchema>;

export const performanceReviewSchema = z.object({
  score: z
    .number({ error: "Enter a score between 1 and 100" })
    .min(1, "Score must be 1–100")
    .max(100, "Score must be 1–100"),
  reviewStatus: z.enum(["Completed", "In Progress", "Pending"]),
  goalsCompleted: z.number().min(0).max(20),
  feedback: z.string().min(5, "Enter review feedback"),
});

export type PerformanceReviewValues = z.infer<typeof performanceReviewSchema>;
