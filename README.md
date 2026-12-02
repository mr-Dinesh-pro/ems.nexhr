# NEXHR — Employee Management System

**NEXHR** is a modern, enterprise-grade Employee Management Dashboard (HRMS) built with Next.js 16 (App Router), React 19, TypeScript (strict mode), Tailwind CSS v4, Shadcn UI, Zustand, TanStack React Query, React Hook Form, Zod, and Next Themes.

This is a **frontend-only HR platform** backed by a deterministic 248-employee dataset with persistent browser `localStorage` state (`nexhr-workspace-storage-ksa-v2`).

---

## Demo Admin Details

> **Demo Mode Notice:** NEXHR runs in frontend-only demonstration mode with no backend authentication gate. Opening the app lands directly on the Executive Overview (`/dashboard`) signed in as the default HR Administrator below.

| Field | Value |
| --- | --- |
| **Administrator Name** | `Noura Al-Qahtani` |
| **Employee ID** | `EMP-1002` |
| **Corporate Email** | `noura.qahtani@nexhr.sa` |
| **Designation** | `VP of People Operations` |
| **Department** | `Human Resources` |
| **Primary Location** | `Riyadh` |
| **Organization** | `NEXHR Saudi Arabia Co.` |
| **HR Operations Email** | `peopleops@nexhr.sa` |

You can edit the administrator profile at any time on **`/settings` → Profile**, or restore the initial 248-employee demo state via **Reset Demo Data** in the top-right user menu or `/settings`.

---

## Key Features & Modules

- **Executive Overview (`/dashboard`)**
  - **Saudi Corporate Executive Bar**: Riyadh HQ indicator, `Sun – Thu` workweek, `Mudad WPS & GOSI Synced`, `Nitaqat: Platinum`, and `Vision 2030 Ready` status badges.
  - Live KPI cards: **Total Employees (248)**, **Present Today (219)**, **On Leave (18)**, and **Open Positions (12)** with month-over-month comparison indicators.
  - **Employee Growth Chart**: Interactive 12-month headcount & monthly joiner trend visualization in the Saudi Emerald corporate palette.
  - **Department Distribution Chart**: Interactive SVG donut chart across all 6 core departments (Engineering: 85, Sales: 48, Marketing: 42, Operations: 30, Finance: 25, Human Resources: 18).
  - **Attendance Overview & Leave Statistics**: Symmetric daily check-in breakdown and leave outcome mini-card grids.
  - **Recent Employees & Recent Activities**: 9-row latest hires table (zero desktop overflow) paired with a live People Operations audit timeline.
- **Employee Management (`/employees` & `/employees/[id]`)**
  - Search by name, employee ID, email, or designation; filter by department and employment status.
  - Multi-column sorting (`ID`, `Name`, `Department`, `Joined`, `Annual CTC`, `Status`), default **15-row pagination** (`10 / 15 / 25 / 50` selector), and CSV export.
  - Full CRUD via React Hook Form + Zod validation (`+966` phone & KSA cities) in a slide-over `Sheet` drawer, `AlertDialog` delete confirmation, and dynamic profile pages (`/employees/[id]`) with attendance logs, leave history, payslips, and appraisal score.
- **Department Management (`/departments`)**
  - Department cards showing department head, live staff count, annual budget in SAR (`SAR`), and active projects.
  - Add, edit, and delete departments, plus a slide-over drawer to browse all employees in a department.
- **Attendance Management (`/attendance`)**
  - Daily summary KPIs (Total, Present, Absent, Late Arrivals, Attendance Rate).
  - Interactive Shadcn `Calendar` date picker, department & status filters, pagination, inline status updates, Mark Attendance modal, and CSV export.
- **Leave Management (`/leaves`)**
  - Summary cards (Total, Pending, Approved, Rejected) across `Casual`, `Sick`, `Annual`, `Maternity`, and `Unpaid` leave types.
  - Submit new leave requests (React Hook Form + Zod), inspect full details, and approve/reject with `AlertDialog` confirmation.
- **Payroll Management (`/payroll`)**
  - KSA-compliant SAR payroll table with Basic Salary, Housing & Transport Allowances, GOSI Deductions, Net Salary, and Payment Status.
  - Month selector, search & filters, digital payslip preview dialog (`SARIE / Mudad WPS`), individual/batch disbursement actions, and CSV export.
- **Recruitment & Hiring (`/recruitment`)**
  - Requisition KPIs, Job Openings table (with status updates and Post Job Opening modal), and interactive 5-stage Candidate Pipeline (`Applied`, `Screening`, `Interview`, `Selected`, `Rejected`).
- **Performance Management (`/performance`)**
  - Appraisal KPIs, score progress indicators, rating badges (`Outstanding`, `Exceeds Expectations`, `Meets Expectations`, `Needs Improvement`), detail view, and Zod-validated review editor.
- **Settings & Theme (`/settings`)**
  - General organization & shift settings, administrator profile editor, Light / Dark / System theme switcher, compact sidebar toggle, notification preferences, and workspace data reset.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, SSR & Dynamic Routes)
- **Language:** React 19, TypeScript (`strict: true`)
- **Styling & UI:** Tailwind CSS v4, Shadcn UI (Radix UI), Lucide React, Sonner
- **Internationalization:** `i18next`, `react-i18next` (English LTR / Arabic RTL with `DirectionProvider`)
- **Forms & Validation:** React Hook Form, Zod, `@hookform/resolvers`
- **State & Caching:** Zustand (`persist` with `skipHydration` + post-mount `rehydrate()`) + TanStack React Query v5
- **Theming:** `next-themes` (Light, Dark, System) — Saudi Emerald & Gold palette

---

## Getting Started

### Prerequisites

- Node.js 20.9+
- npm 10+

### Installation & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser (redirects automatically to `/dashboard`).

### Verification Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## Project Structure

```text
src/
├── app/
│   ├── (dashboard)/
│   │   ├── layout.tsx                  # DashboardShell layout
│   │   ├── dashboard/page.tsx          # Executive Overview
│   │   ├── employees/
│   │   │   ├── page.tsx                # Employee directory & CRUD
│   │   │   └── [id]/page.tsx           # Employee profile detail view
│   │   ├── departments/page.tsx        # Department cards & management
│   │   ├── attendance/page.tsx         # Daily attendance tracking
│   │   ├── leaves/page.tsx             # Leave requests & approvals
│   │   ├── payroll/page.tsx            # Monthly payroll & payslips (SAR / GOSI / Mudad WPS)
│   │   ├── recruitment/page.tsx        # Job openings & candidate pipeline
│   │   ├── performance/page.tsx        # Appraisals & performance reviews
│   │   └── settings/page.tsx           # Workspace, profile & theme settings
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                        # Redirects / -> /dashboard
├── components/
│   ├── attendance/attendance-client.tsx
│   ├── dashboard/                      # KPI cards, charts, recent hires & activity
│   ├── departments/departments-client.tsx
│   ├── employees/                      # Employee table, form sheet & detail view
│   ├── layout/                         # Collapsible sidebar, header & shell
│   ├── leaves/leaves-client.tsx
│   ├── payroll/payroll-client.tsx
│   ├── performance/performance-client.tsx
│   ├── providers/app-providers.tsx
│   ├── recruitment/recruitment-client.tsx
│   ├── settings/settings-client.tsx
│   ├── shared/                         # MetricCard, Avatar, status badge, header, skeleton
│   └── ui/                             # Shadcn UI primitives
├── data/                               # Centralized deterministic mock datasets
│   ├── activities.ts
│   ├── attendance.ts
│   ├── departments.ts
│   ├── employees.ts
│   ├── leaves.ts
│   ├── payroll.ts
│   ├── performance.ts
│   └── recruitment.ts
├── hooks/use-hr-queries.ts             # TanStack Query wrappers & mutations
├── lib/
│   ├── constants.ts
│   ├── formatters.ts                   # SAR currency, dates, initials, CSV export
│   ├── i18n/                           # English & Arabic translations + i18next config
│   └── utils.ts
├── schemas/hr-schemas.ts               # Zod validation schemas
├── store/use-hr-store.ts               # Zustand store (skipHydration + localStorage persistence)
└── types/index.ts                      # Strict TypeScript domain interfaces
```

---

## State & Persistence Architecture

- All initial records are generated deterministically in `src/data/` with consistent employee IDs (`EMP-1001` – `EMP-1248`) and department links across modules.
- Mutations run through `useHRStore` (`src/store/use-hr-store.ts`) and TanStack Query hooks (`src/hooks/use-hr-queries.ts`), automatically updating cross-module state (e.g., adding an employee creates corresponding attendance/payroll entries and logs an entry in Recent Activities).
- All changes persist across browser refreshes in `localStorage` under the key `nexhr-workspace-storage-ksa-v2`.
