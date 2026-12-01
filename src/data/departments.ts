import { Department } from "@/types";

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: "DEPT-ENG",
    name: "Engineering",
    headId: "EMP-1001",
    headName: "Faisal Al-Harbi",
    budget: 18500000,
    activeProjects: 14,
    location: "Riyadh",
    description:
      "Core platform architecture, cloud infrastructure, web/mobile products, and QA automation.",
  },
  {
    id: "DEPT-MKT",
    name: "Marketing",
    headId: "EMP-1004",
    headName: "Reem Al-Dosari",
    budget: 6400000,
    activeProjects: 8,
    location: "Jeddah",
    description:
      "Brand strategy, demand generation, product marketing, and Vision 2030 digital growth.",
  },
  {
    id: "DEPT-HR",
    name: "Human Resources",
    headId: "EMP-1002",
    headName: "Noura Al-Qahtani",
    budget: 3600000,
    activeProjects: 5,
    location: "Riyadh",
    description:
      "Talent acquisition, Qiwa & GOSI compliance, Saudization (Nitaqat), and employee experience.",
  },
  {
    id: "DEPT-FIN",
    name: "Finance",
    headId: "EMP-1003",
    headName: "Tariq Al-Otaibi",
    budget: 4800000,
    activeProjects: 6,
    location: "Jeddah",
    description:
      "FP&A, Mudad WPS payroll governance, ZATCA VAT reporting, treasury, and audit controls.",
  },
  {
    id: "DEPT-SLS",
    name: "Sales",
    headId: "EMP-1005",
    headName: "Khalid Al-Ghamdi",
    budget: 8200000,
    activeProjects: 11,
    location: "Riyadh",
    description:
      "Enterprise account acquisition across KSA public/private sectors and strategic partnerships.",
  },
  {
    id: "DEPT-OPS",
    name: "Operations",
    headId: "EMP-1006",
    headName: "Sara Al-Shahrani",
    budget: 4200000,
    activeProjects: 7,
    location: "Khobar",
    description:
      "Workplace infrastructure, IT service desk, vendor management, and business continuity.",
  },
];
