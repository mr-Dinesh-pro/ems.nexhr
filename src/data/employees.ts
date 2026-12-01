import { Employee, EmployeeStatus, EmploymentType, Gender } from "@/types";
import { LOCATIONS } from "@/lib/constants";

const CORE_EMPLOYEES: Employee[] = [
  {
    id: "EMP-1001",
    fullName: "Arjun Malhotra",
    email: "arjun.malhotra@nexhr.in",
    phone: "+91 98201 44120",
    gender: "Male",
    dateOfBirth: "1989-04-14",
    department: "Engineering",
    designation: "VP of Engineering",
    employmentType: "Full-time",
    joiningDate: "2022-03-10",
    salary: 4200000,
    manager: "Rohan Deshmukh (CEO)",
    location: "Bengaluru",
    status: "Active",
  },
  {
    id: "EMP-1002",
    fullName: "Ananya Sharma",
    email: "ananya.sharma@nexhr.in",
    phone: "+91 98114 73219",
    gender: "Female",
    dateOfBirth: "1990-08-22",
    department: "Human Resources",
    designation: "VP of People Operations",
    employmentType: "Full-time",
    joiningDate: "2022-05-02",
    salary: 3200000,
    manager: "Rohan Deshmukh (CEO)",
    location: "Bengaluru",
    status: "Active",
  },
  {
    id: "EMP-1003",
    fullName: "Vikramaditya Nair",
    email: "vikram.nair@nexhr.in",
    phone: "+91 98450 61902",
    gender: "Male",
    dateOfBirth: "1988-11-05",
    department: "Finance",
    designation: "Chief Financial Controller",
    employmentType: "Full-time",
    joiningDate: "2022-06-15",
    salary: 3600000,
    manager: "Rohan Deshmukh (CEO)",
    location: "Mumbai",
    status: "Active",
  },
  {
    id: "EMP-1004",
    fullName: "Meera Krishnan",
    email: "meera.krishnan@nexhr.in",
    phone: "+91 99001 24580",
    gender: "Female",
    dateOfBirth: "1991-02-19",
    department: "Marketing",
    designation: "Head of Growth Marketing",
    employmentType: "Full-time",
    joiningDate: "2023-01-09",
    salary: 2850000,
    manager: "Rohan Deshmukh (CEO)",
    location: "Mumbai",
    status: "Active",
  },
  {
    id: "EMP-1005",
    fullName: "Siddharth Kulkarni",
    email: "siddharth.k@nexhr.in",
    phone: "+91 97654 88310",
    gender: "Male",
    dateOfBirth: "1990-07-30",
    department: "Sales",
    designation: "Director of Enterprise Sales",
    employmentType: "Full-time",
    joiningDate: "2023-02-20",
    salary: 3100000,
    manager: "Rohan Deshmukh (CEO)",
    location: "Gurugram",
    status: "Active",
  },
  {
    id: "EMP-1006",
    fullName: "Kavya Iyer",
    email: "kavya.iyer@nexhr.in",
    phone: "+91 98862 11904",
    gender: "Female",
    dateOfBirth: "1992-09-12",
    department: "Operations",
    designation: "Head of Business Operations",
    employmentType: "Full-time",
    joiningDate: "2023-04-03",
    salary: 2700000,
    manager: "Rohan Deshmukh (CEO)",
    location: "Hyderabad",
    status: "Active",
  },
  {
    id: "EMP-1007",
    fullName: "Rohan Verma",
    email: "rohan.verma@nexhr.in",
    phone: "+91 99102 33418",
    gender: "Male",
    dateOfBirth: "1993-03-25",
    department: "Engineering",
    designation: "Staff Frontend Architect",
    employmentType: "Full-time",
    joiningDate: "2023-08-14",
    salary: 2950000,
    manager: "Arjun Malhotra",
    location: "Bengaluru",
    status: "Active",
  },
  {
    id: "EMP-1008",
    fullName: "Priya Menon",
    email: "priya.menon@nexhr.in",
    phone: "+91 98409 77231",
    gender: "Female",
    dateOfBirth: "1994-12-08",
    department: "Engineering",
    designation: "Senior Backend Engineer",
    employmentType: "Full-time",
    joiningDate: "2024-01-15",
    salary: 2250000,
    manager: "Arjun Malhotra",
    location: "Bengaluru",
    status: "Active",
  },
  {
    id: "EMP-1009",
    fullName: "Aditya Joshi",
    email: "aditya.joshi@nexhr.in",
    phone: "+91 98220 56412",
    gender: "Male",
    dateOfBirth: "1995-05-17",
    department: "Sales",
    designation: "Senior Account Executive",
    employmentType: "Full-time",
    joiningDate: "2024-04-01",
    salary: 1850000,
    manager: "Siddharth Kulkarni",
    location: "Pune",
    status: "On Leave",
  },
  {
    id: "EMP-1010",
    fullName: "Neha Kapoor",
    email: "neha.kapoor@nexhr.in",
    phone: "+91 98180 99451",
    gender: "Female",
    dateOfBirth: "1996-01-28",
    department: "Human Resources",
    designation: "HR Business Partner",
    employmentType: "Full-time",
    joiningDate: "2024-06-10",
    salary: 1450000,
    manager: "Ananya Sharma",
    location: "Gurugram",
    status: "Active",
  },
  {
    id: "EMP-1011",
    fullName: "Karthik Subramanian",
    email: "karthik.s@nexhr.in",
    phone: "+91 98412 66309",
    gender: "Male",
    dateOfBirth: "1994-06-11",
    department: "Engineering",
    designation: "DevOps & Platform Lead",
    employmentType: "Full-time",
    joiningDate: "2024-09-02",
    salary: 2600000,
    manager: "Arjun Malhotra",
    location: "Chennai",
    status: "Active",
  },
  {
    id: "EMP-1012",
    fullName: "Divya Agarwal",
    email: "divya.agarwal@nexhr.in",
    phone: "+91 98301 44582",
    gender: "Female",
    dateOfBirth: "1995-10-03",
    department: "Finance",
    designation: "Senior Payroll & Tax Analyst",
    employmentType: "Full-time",
    joiningDate: "2025-01-20",
    salary: 1620000,
    manager: "Vikramaditya Nair",
    location: "Mumbai",
    status: "Active",
  },
  {
    id: "EMP-1013",
    fullName: "Ishaan Chatterjee",
    email: "ishaan.c@nexhr.in",
    phone: "+91 97480 22319",
    gender: "Male",
    dateOfBirth: "1997-04-19",
    department: "Marketing",
    designation: "Product Marketing Manager",
    employmentType: "Full-time",
    joiningDate: "2026-11-18",
    salary: 1750000,
    manager: "Meera Krishnan",
    location: "Bengaluru",
    status: "Probation",
  },
  {
    id: "EMP-1014",
    fullName: "Sanya Mirza-Rao",
    email: "sanya.rao@nexhr.in",
    phone: "+91 98490 77812",
    gender: "Female",
    dateOfBirth: "1996-07-24",
    department: "Engineering",
    designation: "Senior Product Designer",
    employmentType: "Full-time",
    joiningDate: "2026-11-12",
    salary: 2100000,
    manager: "Rohan Verma",
    location: "Hyderabad",
    status: "Active",
  },
  {
    id: "EMP-1015",
    fullName: "Pranav Deshpande",
    email: "pranav.d@nexhr.in",
    phone: "+91 98231 90844",
    gender: "Male",
    dateOfBirth: "1998-02-09",
    department: "Operations",
    designation: "Workplace Operations Specialist",
    employmentType: "Full-time",
    joiningDate: "2026-11-04",
    salary: 1120000,
    manager: "Kavya Iyer",
    location: "Pune",
    status: "Active",
  },
  {
    id: "EMP-1016",
    fullName: "Riya Sengupta",
    email: "riya.sengupta@nexhr.in",
    phone: "+91 98311 67230",
    gender: "Female",
    dateOfBirth: "1997-11-15",
    department: "Sales",
    designation: "Customer Success Lead",
    employmentType: "Full-time",
    joiningDate: "2026-10-21",
    salary: 1580000,
    manager: "Siddharth Kulkarni",
    location: "Mumbai",
    status: "On Leave",
  },
  {
    id: "EMP-1017",
    fullName: "Varun Bansal",
    email: "varun.bansal@nexhr.in",
    phone: "+91 98104 51290",
    gender: "Male",
    dateOfBirth: "1995-08-06",
    department: "Finance",
    designation: "FP&A Manager",
    employmentType: "Full-time",
    joiningDate: "2026-10-08",
    salary: 2050000,
    manager: "Vikramaditya Nair",
    location: "Gurugram",
    status: "Active",
  },
  {
    id: "EMP-1018",
    fullName: "Tanvi Gokhale",
    email: "tanvi.gokhale@nexhr.in",
    phone: "+91 99224 10394",
    gender: "Female",
    dateOfBirth: "1999-03-14",
    department: "Engineering",
    designation: "Full Stack Engineer",
    employmentType: "Full-time",
    joiningDate: "2026-11-25",
    salary: 1650000,
    manager: "Rohan Verma",
    location: "Bengaluru",
    status: "Probation",
  },
];

const FIRST_NAMES_MALE = [
  "Aarav",
  "Vivaan",
  "Reyansh",
  "Kabir",
  "Dhruv",
  "Nikhil",
  "Harsh",
  "Manish",
  "Saurabh",
  "Gaurav",
  "Prateek",
  "Kunal",
  "Tushar",
  "Yash",
  "Devansh",
  "Shubham",
  "Anirudh",
  "Akash",
  "Mayank",
  "Nitin",
];

const FIRST_NAMES_FEMALE = [
  "Aadhya",
  "Diya",
  "Ira",
  "Suhani",
  "Anjali",
  "Pooja",
  "Shreya",
  "Nandini",
  "Kritika",
  "Ishita",
  "Simran",
  "Aditi",
  "Pallavi",
  "Swati",
  "Radhika",
  "Sakshi",
  "Vanshika",
  "Bhavna",
  "Sneha",
  "Komal",
];

const LAST_NAMES = [
  "Patel",
  "Reddy",
  "Gupta",
  "Mehta",
  "Choudhary",
  "Rathore",
  "Bhatt",
  "Mishra",
  "Saxena",
  "Tiwari",
  "Bhardwaj",
  "Pillai",
  "Rao",
  "Sinha",
  "Srivastava",
  "Chawla",
  "Kulkarni",
  "Desai",
  "Venkatesh",
  "Hegde",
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
    manager: "Arjun Malhotra",
    roles: [
      "Software Engineer II",
      "Senior Software Engineer",
      "Frontend Engineer",
      "Backend Engineer",
      "QA Automation Engineer",
      "Data Engineer",
      "Cloud Infrastructure Engineer",
    ],
    baseSalary: 1450000,
  },
  Marketing: {
    targetCount: 42,
    manager: "Meera Krishnan",
    roles: [
      "Performance Marketing Specialist",
      "Content Strategist",
      "Brand Designer",
      "SEO & Growth Analyst",
      "Demand Generation Manager",
    ],
    baseSalary: 1150000,
  },
  "Human Resources": {
    targetCount: 18,
    manager: "Ananya Sharma",
    roles: [
      "Talent Acquisition Specialist",
      "People Operations Coordinator",
      "Learning & Development Lead",
      "HR Generalist",
    ],
    baseSalary: 1050000,
  },
  Finance: {
    targetCount: 25,
    manager: "Vikramaditya Nair",
    roles: [
      "Senior Accountant",
      "Financial Analyst",
      "Accounts Payable Specialist",
      "Compliance & Audit Associate",
    ],
    baseSalary: 1250000,
  },
  Sales: {
    targetCount: 48,
    manager: "Siddharth Kulkarni",
    roles: [
      "Account Executive",
      "Business Development Representative",
      "Solutions Consultant",
      "Enterprise Account Manager",
    ],
    baseSalary: 1300000,
  },
  Operations: {
    targetCount: 30,
    manager: "Kavya Iyer",
    roles: [
      "Operations Associate",
      "Vendor & Procurement Lead",
      "IT Support Engineer",
      "Facilities Coordinator",
    ],
    baseSalary: 980000,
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

      const emailSlug = `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${runningId - 1000}`;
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

      const salaryVariance = ((idx * 3 + i * 7) % 9) * 120000;
      const salary =
        empType === "Intern"
          ? 420000
          : cfg.baseSalary + salaryVariance;

      list.push({
        id,
        fullName,
        email: `${emailSlug}@nexhr.in`,
        phone: `+91 98${String(100 + ((idx * 13 + i) % 899)).padStart(3, "0")} ${String(10000 + ((idx * 7919 + i * 1047) % 89999)).padStart(5, "0")}`,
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
