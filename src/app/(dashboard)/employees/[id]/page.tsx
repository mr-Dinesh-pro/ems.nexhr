import { Suspense } from "react";
import { EmployeeDetailClient } from "@/components/employees/employee-detail-client";
import { PageSkeleton } from "@/components/shared/page-skeleton";

async function EmployeeDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EmployeeDetailClient id={id} />;
}

export default function EmployeeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <EmployeeDetailContent params={params} />
    </Suspense>
  );
}
