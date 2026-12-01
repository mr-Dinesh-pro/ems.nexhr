import { Suspense } from "react";
import { PayrollClient } from "@/components/payroll/payroll-client";
import { PageSkeleton } from "@/components/shared/page-skeleton";

export default function PayrollPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PayrollClient />
    </Suspense>
  );
}
