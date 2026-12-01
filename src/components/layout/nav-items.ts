import {
  Award,
  Briefcase,
  Building2,
  CalendarClock,
  CalendarOff,
  CreditCard,
  LayoutDashboard,
  LucideIcon,
  Settings,
  Users,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Executive HR metrics & analytics",
  },
  {
    label: "Employees",
    href: "/employees",
    icon: Users,
    description: "Workforce directory & profiles",
  },
  {
    label: "Departments",
    href: "/departments",
    icon: Building2,
    description: "Org structure, heads & budgets",
  },
  {
    label: "Attendance",
    href: "/attendance",
    icon: CalendarClock,
    description: "Daily check-ins & work hours",
  },
  {
    label: "Leave Management",
    href: "/leaves",
    icon: CalendarOff,
    description: "Time-off requests & approvals",
  },
  {
    label: "Payroll",
    href: "/payroll",
    icon: CreditCard,
    description: "Monthly salaries & payslips",
  },
  {
    label: "Recruitment",
    href: "/recruitment",
    icon: Briefcase,
    description: "Open roles & candidate pipeline",
  },
  {
    label: "Performance",
    href: "/performance",
    icon: Award,
    description: "Appraisals, ratings & OKRs",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    description: "Workspace & account preferences",
  },
];
