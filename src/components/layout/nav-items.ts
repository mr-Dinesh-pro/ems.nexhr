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
  labelKey: string;
  href: string;
  icon: LucideIcon;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Overview",
    labelKey: "nav.overview",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Executive HR metrics & analytics",
  },
  {
    label: "Employees",
    labelKey: "nav.employees",
    href: "/employees",
    icon: Users,
    description: "Workforce directory & profiles",
  },
  {
    label: "Departments",
    labelKey: "nav.departments",
    href: "/departments",
    icon: Building2,
    description: "Org structure, heads & budgets",
  },
  {
    label: "Attendance",
    labelKey: "nav.attendance",
    href: "/attendance",
    icon: CalendarClock,
    description: "Daily check-ins & work hours",
  },
  {
    label: "Leave Management",
    labelKey: "nav.leaves",
    href: "/leaves",
    icon: CalendarOff,
    description: "Time-off requests & approvals",
  },
  {
    label: "Payroll",
    labelKey: "nav.payroll",
    href: "/payroll",
    icon: CreditCard,
    description: "Monthly salaries & payslips",
  },
  {
    label: "Recruitment",
    labelKey: "nav.recruitment",
    href: "/recruitment",
    icon: Briefcase,
    description: "Open roles & candidate pipeline",
  },
  {
    label: "Performance",
    labelKey: "nav.performance",
    href: "/performance",
    icon: Award,
    description: "Appraisals, ratings & OKRs",
  },
  {
    label: "Settings",
    labelKey: "nav.settings",
    href: "/settings",
    icon: Settings,
    description: "Workspace & account preferences",
  },
];
