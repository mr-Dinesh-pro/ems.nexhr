import { Department } from "@/types";

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: "DEPT-ENG",
    name: "Engineering",
    headId: "EMP-1001",
    headName: "Arjun Malhotra",
    budget: 145000000,
    activeProjects: 14,
    location: "Bengaluru",
    description:
      "Core platform architecture, cloud infrastructure, web/mobile products, and QA automation.",
  },
  {
    id: "DEPT-MKT",
    name: "Marketing",
    headId: "EMP-1004",
    headName: "Meera Krishnan",
    budget: 48000000,
    activeProjects: 8,
    location: "Mumbai",
    description:
      "Brand strategy, demand generation, product marketing, and digital growth campaigns.",
  },
  {
    id: "DEPT-HR",
    name: "Human Resources",
    headId: "EMP-1002",
    headName: "Ananya Sharma",
    budget: 24000000,
    activeProjects: 5,
    location: "Bengaluru",
    description:
      "Talent acquisition, employee experience, L&D programs, and compensation governance.",
  },
  {
    id: "DEPT-FIN",
    name: "Finance",
    headId: "EMP-1003",
    headName: "Vikramaditya Nair",
    budget: 36000000,
    activeProjects: 6,
    location: "Mumbai",
    description:
      "FP&A, payroll compliance, statutory reporting, treasury, and procurement controls.",
  },
  {
    id: "DEPT-SLS",
    name: "Sales",
    headId: "EMP-1005",
    headName: "Siddharth Kulkarni",
    budget: 62000000,
    activeProjects: 11,
    location: "Gurugram",
    description:
      "Enterprise account acquisition, strategic partnerships, and customer expansion.",
  },
  {
    id: "DEPT-OPS",
    name: "Operations",
    headId: "EMP-1006",
    headName: "Kavya Iyer",
    budget: 32000000,
    activeProjects: 7,
    location: "Hyderabad",
    description:
      "Workplace infrastructure, IT service desk, vendor management, and business continuity.",
  },
];
