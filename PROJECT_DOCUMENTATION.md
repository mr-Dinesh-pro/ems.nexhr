# NEXHR — Employee Management System (Project Brief)

**Repository:** `https://github.com/mr-Dinesh-pro/ems.nexhr.git`  
**Demo Admin:** `Noura Al-Qahtani` (`EMP-1002` · `noura.qahtani@nexhr.sa` · VP of People Operations)

---

## 1. What This Project Is About

**NEXHR** is a modern, enterprise-ready **Human Resource Management System (HRMS)** dashboard built with Next.js App Router and TypeScript for **Kingdom of Saudi Arabia (KSA)** HR operations. Designed after modern SaaS platforms like Linear, Vercel, and Stripe, it unifies core People Operations workflows—from workforce analytics and employee lifecycle management to daily attendance (`08:00–17:00 AST`), leave approvals, KSA **SAR / GOSI / Mudad WPS** payroll, recruitment pipelines, and quarterly performance reviews—inside a responsive, bilingual (**English LTR / Arabic RTL**) light/dark interface.

It runs as a **frontend-only application** seeded with a deterministic **248-employee organization** across 6 departments (`Engineering`, `Sales`, `Marketing`, `Operations`, `Finance`, `Human Resources`), styled in a **Saudi Emerald & Gold corporate theme** with all edits persisted locally in browser `localStorage` and full support for Next.js dynamic routing on Vercel.

---

## 2. Technology Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| **Framework** | Next.js `16.4.6` (App Router, Turbopack) | File-based routing, layouts, SSR & dynamic `/employees/[id]` routes (Vercel-ready) |
| **UI & Language** | React `19.3.0`, TypeScript (strict mode) | Strongly typed component architecture |
| **Styling & Components** | Tailwind CSS v4, Shadcn UI (`radix-ui`), Lucide React | Saudi Emerald design tokens, accessible primitives, uniform card grid |
| **State & Persistence** | Zustand `5.1.0` (`persist` with `skipHydration`) | Global workspace state safely rehydrated post-mount in `localStorage` (`nexhr-workspace-storage-ksa-v2`) |
| **Data Caching** | TanStack React Query `5.108.4` | Query caching, mutations, and cache invalidation abstraction |
| **Forms & Validation** | React Hook Form `7.92.0`, Zod `4.6.7`, `@hookform/resolvers` | Type-safe schema validation for employee, department, leave & review forms |
| **Internationalization** | `i18next` `27.2.10`, `react-i18next` `18.0.3` | Instant English (`LTR`) & Arabic (`RTL`) switching with Radix `DirectionProvider` & synchronized resource bundles |
| **Theming & Feedback** | `next-themes`, Sonner, `react-day-picker`, `date-fns` | Light/Dark/System themes, toast notifications, interactive calendar |

---

## 3. Core Modules & Capabilities

1. **Executive Overview (`/dashboard`)**
   - **Saudi Corporate Executive Bar**: Riyadh HQ status, `Sun – Thu` workweek, `Mudad WPS & GOSI Synced`, `Nitaqat: Platinum`, and `Vision 2030 Ready` indicators.
   - Live KPIs (`248` Total Employees, `219` Present Today, `18` On Leave, `12` Open Positions) using uniform-height cards.
   - Symmetric analytics: 12-month Employee Growth trend, Department Distribution donut, Attendance Overview & Leave Statistics mini-card grids, 9-row Recent Employees table, and overflow-safe Activity Timeline.
2. **Employee Directory & Profiles (`/employees` & `/employees/[id]`)**
   - Search by name/ID/email/role, department & status filters, multi-column sorting, default **15-row pagination** (`10 / 15 / 25 / 50` rows-per-page selector), and CSV export.
   - Add/Edit slide-over `Sheet` (React Hook Form + Zod + `+966` phone & KSA cities), `AlertDialog` delete confirmation, and dynamic employee profile pages with attendance, leave, payroll, and appraisal tabs.
3. **Departments (`/departments`)**
   - Department cards with head, live headcount, SAR annual budgets, active projects, CRUD modals, and a team roster drawer.
4. **Attendance Management (`/attendance`)**
   - Interactive Shadcn `Calendar` date selector, daily KPIs (Present, Absent, Late Arrivals, Attendance Rate), inline status updates, Mark Attendance modal, and CSV export.
5. **Leave Management (`/leaves`)**
   - Request submission form, detail modal, status/type filters, and `AlertDialog` approval/rejection workflows across 5 leave types.
6. **Payroll Management (`/payroll`)**
   - Monthly payroll selector, SAR earnings/housing & transport/GOSI deductions table, digital payslip preview dialog (`SARIE / Mudad WPS`), one-click pending disbursement, and CSV download.
7. **Recruitment (`/recruitment`)**
   - Job openings management (create & update status) and an interactive 5-stage candidate pipeline (`Applied` → `Screening` → `Interview` → `Selected` → `Rejected`).
8. **Performance (`/performance`)**
   - Score progress indicators, rating badges, OKR goal tracking, and Zod-validated manager appraisal editor.
9. **Settings (`/settings`)**
   - Organization shift defaults, administrator profile editor, Light/Dark/System theme & English/Arabic selector, compact sidebar mode, notification switches, and one-click Reset Demo Data.

---

## 4. Architecture & Data Flow

- **`src/app/(dashboard)/*`**: Thin Server Component routes wrapped in `<Suspense>` inside a shared collapsible `DashboardShell`.
- **`src/data/*`**: Centralized deterministic datasets (`employees.ts`, `departments.ts`, `attendance.ts`, `leaves.ts`, `payroll.ts`, `recruitment.ts`, `performance.ts`, `activities.ts`) sharing consistent IDs (`EMP-1001` – `EMP-1248`).
- **`src/store/use-hr-store.ts` & `src/components/providers/app-providers.tsx`**: Zustand manages cross-module mutations and `localStorage` persistence using `skipHydration: true` + `partialize` and a post-mount `rehydrate()` call in `AppProviders`, preventing SSR/client React hydration mismatches locally and on Vercel.
- **`src/hooks/use-hr-queries.ts`**: TanStack Query wrappers and mutations abstracting store access; includes `useToggleEmployeeStatusMutation()` calling `PATCH /api/employees/[id]` via `fetch()`, then syncing Zustand (`updateEmployee`) and invalidating queries on success.
- **`src/app/api/employees/[id]/route.ts` & `src/lib/mock-employees-db.ts`**: Mock REST endpoint validating employee IDs and `"Active"` / `"Inactive"` status transitions (preserving `"On Leave"` and `"Probation"` with `409 Conflict`), backed by an in-memory `globalThis` `Map` seeded from `INITIAL_EMPLOYEES`.
  - **Mock Persistence Limitation:** Server-side mock updates persist only while the Node.js process stays warm; they reset on server restart or cold serverless starts on Vercel, and browser-only employees saved solely in `localStorage` do not exist on the in-memory server store unless persisted to a real database.
- **`src/lib/i18n/*`**: Centralized English & Arabic translation resources with synchronized `addResourceBundle` updates and `html[lang]` / `html[dir]` toggling via the header `عربي / EN` switch.
- **`src/components/shared/metric-card.tsx`**: Standardized equal-height KPI metric cards across Attendance, Leaves, Payroll, Recruitment, and Performance modules.

---

## 5. Quick Start & Build

```bash
npm install
npm run dev      # Local development at http://localhost:3000
npm run lint     # ESLint check
npx tsc --noEmit # Strict TypeScript check
npm run build    # Production build (Vercel-ready)
```
