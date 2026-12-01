import { Suspense } from "react";
import { EmployeesClient } from "@/components/employees/employees-client";
import { PageSkeleton } from "@/components/shared/page-skeleton";

export default function EmployeesPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <EmployeesClient />
    </Suspense>
  );
}
