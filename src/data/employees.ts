import { Employee, EmployeeStatus, EmploymentType, Gender } from "@/types";
import { LOCATIONS } from "@/lib/constants";

const CORE_EMPLOYEES: Employee[] = [
  {
    id: "EMP-1001",
    fullName: "Faisal Al-Harbi",
    email: "faisal.harbi@nexhr.sa",
    phone: "+966 50 412 8890",
    gender: "Male",
    dateOfBirth: "1988-04-14",
    department: "Engineering",
    designation: "VP of Engineering",
    employmentType: "Full-time",
    joiningDate: "2022-03-10",
    salary: 480000,
    manager: "Turki Al-Saud (CEO)",
    location: "Riyadh",
    status: "Active",
  },
  {
    id: "EMP-1002",
    fullName: "Noura Al-Qahtani",
    email: "noura.qahtani@nexhr.sa",
    phone: "+966 55 732 1904",
    gender: "Female",
    dateOfBirth: "1990-08-22",
    department: "Human Resources",
    designation: "VP of People Operations",
    employmentType: "Full-time",
    joiningDate: "2022-05-02",
    salary: 396000,
    manager: "Turki Al-Saud (CEO)",
    location: "Riyadh",
    status: "Active",
  },
  {
    id: "EMP-1003",
    fullName: "Tariq Al-Otaibi",
    email: "tariq.otaibi@nexhr.sa",
    phone: "+966 54 619 0231",
    gender: "Male",
    dateOfBirth: "1987-11-05",
    department: "Finance",
    designation: "Chief Financial Controller",
    employmentType: "Full-time",
    joiningDate: "2022-06-15",
    salary: 444000,
    manager: "Turki Al-Saud (CEO)",
    location: "Jeddah",
    status: "Active",
  },
  {
    id: "EMP-1004",
    fullName: "Reem Al-Dosari",
    email: "reem.dosari@nexhr.sa",
    phone: "+966 56 245 8011",
    gender: "Female",
    dateOfBirth: "1991-02-19",
    department: "Marketing",
    designation: "Head of Growth Marketing",
    employmentType: "Full-time",
    joiningDate: "2023-01-09",
    salary: 348000,
    manager: "Turki Al-Saud (CEO)",
    location: "Jeddah",
    status: "Active",
  },
  {
    id: "EMP-1005",
    fullName: "Khalid Al-Ghamdi",
    email: "khalid.ghamdi@nexhr.sa",
    phone: "+966 50 883 1044",
    gender: "Male",
    dateOfBirth: "1989-07-30",
    department: "Sales",
    designation: "Director of Enterprise Sales",
    employmentType: "Full-time",
    joiningDate: "2023-02-20",
    salary: 384000,
    manager: "Turki Al-Saud (CEO)",
    location: "Riyadh",
    status: "Active",
  },
  {
    id: "EMP-1006",
    fullName: "Sara Al-Shahrani",
    email: "sara.shahrani@nexhr.sa",
    phone: "+966 53 119 0422",
    gender: "Female",
    dateOfBirth: "1992-09-12",
    department: "Operations",
    designation: "Head of Business Operations",
    employmentType: "Full-time",
    joiningDate: "2023-04-03",
    salary: 336000,
    manager: "Turki Al-Saud (CEO)",
    location: "Khobar",
    status: "Active",
  },
  {
    id: "EMP-1007",
    fullName: "Omar Al-Zahrani",
    email: "omar.zahrani@nexhr.sa",
    phone: "+966 55 334 1890",
    gender: "Male",
    dateOfBirth: "1993-03-25",
    department: "Engineering",
    designation: "Staff Frontend Architect",
    employmentType: "Full-time",
    joiningDate: "2023-08-14",
    salary: 324000,
    manager: "Faisal Al-Harbi",
    location: "Riyadh",
    status: "Active",
  },
  {
    id: "EMP-1008",
    fullName: "Lama Al-Mutairi",
    email: "lama.mutairi@nexhr.sa",
    phone: "+966 54 772 3109",
    gender: "Female",
    dateOfBirth: "1994-12-08",
    department: "Engineering",
    designation: "Senior Backend Engineer",
    employmentType: "Full-time",
    joiningDate: "2024-01-15",
    salary: 264000,
    manager: "Faisal Al-Harbi",
    location: "Riyadh",
    status: "Active",
  },
  {
    id: "EMP-1009",
    fullName: "Sultan Al-Shehri",
    email: "sultan.shehri@nexhr.sa",
    phone: "+966 50 564 1288",
    gender: "Male",
    dateOfBirth: "1995-05-17",
    department: "Sales",
    designation: "Senior Account Executive",
    employmentType: "Full-time",
    joiningDate: "2024-04-01",
    salary: 216000,
    manager: "Khalid Al-Ghamdi",
    location: "Dammam",
    status: "On Leave",
  },
  {
    id: "EMP-1010",
    fullName: "Maha Al-Subaie",
    email: "maha.subaie@nexhr.sa",
    phone: "+966 56 994 5102",
    gender: "Female",
    dateOfBirth: "1996-01-28",
    department: "Human Resources",
    designation: "HR & Saudization Specialist",
    employmentType: "Full-time",
    joiningDate: "2024-06-10",
    salary: 180000,
    manager: "Noura Al-Qahtani",
    location: "Riyadh",
    status: "Active",
  },
  {
    id: "EMP-1011",
    fullName: "Yazeed Al-Anazi",
    email: "yazeed.anazi@nexhr.sa",
    phone: "+966 53 663 0941",
    gender: "Male",
    dateOfBirth: "1994-06-11",
    department: "Engineering",
    designation: "DevOps & Cloud Platform Lead",
    employmentType: "Full-time",
    joiningDate: "2024-09-02",
    salary: 288000,
    manager: "Faisal Al-Harbi",
    location: "Riyadh",
    status: "Active",
  },
  {
    id: "EMP-1012",
    fullName: "Huda Al-Sulaiman",
    email: "huda.sulaiman@nexhr.sa",
    phone: "+966 55 445 8201",
    gender: "Female",
    dateOfBirth: "1995-10-03",
    department: "Finance",
    designation: "Senior GOSI & Payroll Analyst",
    employmentType: "Full-time",
    joiningDate: "2025-01-20",
    salary: 192000,
    manager: "Tariq Al-Otaibi",
    location: "Jeddah",
    status: "Active",
  },
  {
    id: "EMP-1013",
    fullName: "Bader Al-Mansour",
    email: "bader.mansour@nexhr.sa",
    phone: "+966 54 223 1977",
    gender: "Male",
    dateOfBirth: "1997-04-19",
    department: "Marketing",
    designation: "Product Marketing Manager",
    employmentType: "Full-time",
    joiningDate: "2026-11-18",
    salary: 204000,
    manager: "Reem Al-Dosari",
    location: "Riyadh",
    status: "Probation",
  },
  {
    id: "EMP-1014",
    fullName: "Amal Al-Rashid",
    email: "amal.rashid@nexhr.sa",
    phone: "+966 50 778 1245",
    gender: "Female",
    dateOfBirth: "1996-07-24",
    department: "Engineering",
    designation: "Senior Product Designer",
    employmentType: "Full-time",
    joiningDate: "2026-11-12",
    salary: 240000,
    manager: "Omar Al-Zahrani",
    location: "Khobar",
    status: "Active",
  },
  {
    id: "EMP-1015",
    fullName: "Nawaf Al-Ajmi",
    email: "nawaf.ajmi@nexhr.sa",
    phone: "+966 56 908 4412",
    gender: "Male",
    dateOfBirth: "1998-02-09",
    department: "Operations",
    designation: "Workplace Operations Specialist",
    employmentType: "Full-time",
    joiningDate: "2026-11-04",
    salary: 144000,
    manager: "Sara Al-Shahrani",
    location: "Dammam",
    status: "Active",
  },
  {
    id: "EMP-1016",
    fullName: "Layan Al-Tamimi",
    email: "layan.tamimi@nexhr.sa",
    phone: "+966 53 672 3019",
    gender: "Female",
    dateOfBirth: "1997-11-15",
    department: "Sales",
    designation: "Customer Success Lead",
    employmentType: "Full-time",
    joiningDate: "2026-10-21",
    salary: 186000,
    manager: "Khalid Al-Ghamdi",
    location: "Jeddah",
    status: "On Leave",
  },
  {
    id: "EMP-1017",
    fullName: "Majed Al-Yami",
    email: "majed.yami@nexhr.sa",
    phone: "+966 55 512 9084",
    gender: "Male",
    dateOfBirth: "1995-08-06",
    department: "Finance",
    designation: "FP&A Manager",
    employmentType: "Full-time",
    joiningDate: "2026-10-08",
    salary: 252000,
    manager: "Tariq Al-Otaibi",
    location: "Riyadh",
    status: "Active",
  },
  {
    id: "EMP-1018",
    fullName: "Joud Al-Hazmi",
    email: "joud.hazmi@nexhr.sa",
    phone: "+966 50 103 9482",
    gender: "Female",
    dateOfBirth: "1999-03-14",
    department: "Engineering",
    designation: "Full Stack Engineer",
    employmentType: "Full-time",
    joiningDate: "2026-11-25",
    salary: 192000,
    manager: "Omar Al-Zahrani",
    location: "Riyadh",
    status: "Probation",
  },
];

const FIRST_NAMES_MALE = [
  "Abdullah",
  "Mohammed",
  "Fahad",
  "Saud",
  "Salman",
  "Bandar",
  "Saad",
  "Rakan",
  "Meshal",
  "Ziyad",
  "Turki",
  "Waleed",
  "Abdulaziz",
  "Ibrahim",
  "Ahmed",
  "Nasser",
  "Rayan",
  "Yasser",
  "Mansour",
  "Talal",
];

const FIRST_NAMES_FEMALE = [
  "Noura",
  "Sara",
  "Reem",
  "Alhanouf",
  "Hessa",
  "Latifa",
  "Shahad",
  "Raghad",
  "Deema",
  "Lina",
  "Abeer",
  "Dalal",
  "Ghada",
  "Mashael",
  "Manal",
  "Nawal",
  "Wafa",
  "Aseel",
  "Dana",
  "Yara",
];

const LAST_NAMES = [
  "Al-Qahtani",
  "Al-Otaibi",
  "Al-Harbi",
  "Al-Dosari",
  "Al-Ghamdi",
  "Al-Shahrani",
  "Al-Zahrani",
  "Al-Mutairi",
  "Al-Shehri",
  "Al-Subaie",
  "Al-Anazi",
  "Al-Sulaiman",
  "Al-Mansour",
  "Al-Rashid",
  "Al-Tamimi",
  "Al-Yami",
  "Al-Hazmi",
  "Al-Malki",
  "Al-Juhani",
  "Al-Amri",
];

const DEPT_CONFIG: Record<
  string,
  {
    targetCount: number;
    manager: string;
    roles: string[];
    baseSalary: number;
  }
> = {
  Engineering: {
    targetCount: 85,
    manager: "Faisal Al-Harbi",
    roles: [
      "Software Engineer II",
      "Senior Software Engineer",
      "Frontend Engineer",
      "Backend Engineer",
      "QA Automation Engineer",
      "Data Engineer",
      "Cloud Infrastructure Engineer",
    ],
    baseSalary: 168000,
  },
  Marketing: {
    targetCount: 42,
    manager: "Reem Al-Dosari",
    roles: [
      "Performance Marketing Specialist",
      "Content Strategist",
      "Brand Designer",
      "Digital Growth Analyst",
      "Demand Generation Manager",
    ],
    baseSalary: 132000,
  },
  "Human Resources": {
    targetCount: 18,
    manager: "Noura Al-Qahtani",
    roles: [
      "Talent Acquisition Specialist",
      "People Operations Coordinator",
      "Qiwa & GOSI Compliance Officer",
      "HR Generalist",
    ],
    baseSalary: 120000,
  },
  Finance: {
    targetCount: 25,
    manager: "Tariq Al-Otaibi",
    roles: [
      "Senior Accountant",
      "Financial Analyst",
      "ZATCA & VAT Specialist",
      "Compliance & Audit Associate",
    ],
    baseSalary: 144000,
  },
  Sales: {
    targetCount: 48,
    manager: "Khalid Al-Ghamdi",
    roles: [
      "Account Executive",
      "Business Development Representative",
      "Solutions Consultant",
      "Enterprise Account Manager",
    ],
    baseSalary: 156000,
  },
  Operations: {
    targetCount: 30,
    manager: "Sara Al-Shahrani",
    roles: [
      "Operations Associate",
      "Vendor & Procurement Lead",
      "IT Support Engineer",
      "Facilities Coordinator",
    ],
    baseSalary: 114000,
  },
};

function buildInitialEmployees(): Employee[] {
  const list: Employee[] = [...CORE_EMPLOYEES];

  const currentCounts: Record<string, number> = {};
  for (const emp of list) {
    currentCounts[emp.department] = (currentCounts[emp.department] ?? 0) + 1;
  }

  let runningId = 1019;
  let onLeaveCount = list.filter((e) => e.status === "On Leave").length;
  const targetOnLeave = 18;

  const deptOrder = [
    "Engineering",
    "Sales",
    "Marketing",
    "Operations",
    "Finance",
    "Human Resources",
  ];

  let idx = 0;
  for (const dept of deptOrder) {
    const cfg = DEPT_CONFIG[dept];
    const needed = cfg.targetCount - (currentCounts[dept] ?? 0);

    for (let i = 0; i < needed; i += 1) {
      const isFemale = idx % 2 === 1;
      const firstNamePool = isFemale ? FIRST_NAMES_FEMALE : FIRST_NAMES_MALE;
      const firstName =
        firstNamePool[(idx * 7 + i * 3) % firstNamePool.length];
      const lastName = LAST_NAMES[(idx * 5 + i * 11) % LAST_NAMES.length];
      const fullName = `${firstName} ${lastName}`;
      const id = `EMP-${runningId}`;
      runningId += 1;

      const emailSlug = `${firstName.toLowerCase()}.${lastName
        .toLowerCase()
        .replace("al-", "")}.${runningId - 1000}`;
      const role = cfg.roles[i % cfg.roles.length];
      const location = LOCATIONS[(idx + i) % LOCATIONS.length];

      const empType: EmploymentType =
        idx % 25 === 0
          ? "Contract"
          : idx % 31 === 0
            ? "Intern"
            : idx % 19 === 0
              ? "Part-time"
              : "Full-time";

      let status: EmployeeStatus = "Active";
      if (onLeaveCount < targetOnLeave && i % 4 === 1) {
        status = "On Leave";
        onLeaveCount += 1;
      } else if (idx % 17 === 0) {
        status = "Probation";
      } else if (idx % 47 === 0) {
        status = "Inactive";
      }

      const monthNum = ((idx + i) % 12) + 1;
      const yearNum = monthNum >= 11 ? 2025 : 2026;
      const dayNum = ((idx * 3 + i) % 27) + 1;
      const joiningDate = `${yearNum}-${String(monthNum).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;

      const birthYear = 1988 + ((idx + i) % 12);
      const birthMonth = ((idx * 2 + i) % 12) + 1;
      const birthDay = ((idx + i * 5) % 27) + 1;
      const dateOfBirth = `${birthYear}-${String(birthMonth).padStart(2, "0")}-${String(birthDay).padStart(2, "0")}`;

      const gender: Gender = isFemale
        ? "Female"
        : idx % 29 === 0
          ? "Non-binary"
          : "Male";

      const salaryVariance = ((idx * 3 + i * 7) % 9) * 12000;
      const salary =
        empType === "Intern"
          ? 48000
          : cfg.baseSalary + salaryVariance;

      const prefixDigit = [0, 3, 4, 5, 6, 9][(idx + i) % 6];
      const midBlock = String(100 + ((idx * 17 + i * 3) % 899)).padStart(
        3,
        "0"
      );
      const endBlock = String(
        1000 + ((idx * 791 + i * 107) % 8999)
      ).padStart(4, "0");

      list.push({
        id,
        fullName,
        email: `${emailSlug}@nexhr.sa`,
        phone: `+966 5${prefixDigit} ${midBlock} ${endBlock}`,
        gender,
        dateOfBirth,
        department: dept,
        designation: role,
        employmentType: empType,
        joiningDate,
        salary,
        manager: cfg.manager,
        location,
        status,
      });

      idx += 1;
    }
  }

  return list;
}

export const INITIAL_EMPLOYEES: Employee[] = buildInitialEmployees();

export const EMPLOYEE_GROWTH_TREND = [
  { month: "Jan", headcount: 196, joined: 7 },
  { month: "Feb", headcount: 201, joined: 6 },
  { month: "Mar", headcount: 207, joined: 8 },
  { month: "Apr", headcount: 211, joined: 5 },
  { month: "May", headcount: 216, joined: 7 },
  { month: "Jun", headcount: 221, joined: 6 },
  { month: "Jul", headcount: 226, joined: 7 },
  { month: "Aug", headcount: 230, joined: 6 },
  { month: "Sep", headcount: 235, joined: 8 },
  { month: "Oct", headcount: 240, joined: 7 },
  { month: "Nov", headcount: 244, joined: 6 },
  { month: "Dec", headcount: 248, joined: 5 },
];
