import { Suspense } from "react";
import { DepartmentsClient } from "@/components/departments/departments-client";
import { PageSkeleton } from "@/components/shared/page-skeleton";

export default function DepartmentsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <DepartmentsClient />
    </Suspense>
  );
}
