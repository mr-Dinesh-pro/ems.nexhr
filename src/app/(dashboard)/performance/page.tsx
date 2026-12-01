import { Suspense } from "react";
import { PerformanceClient } from "@/components/performance/performance-client";
import { PageSkeleton } from "@/components/shared/page-skeleton";

export default function PerformancePage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PerformanceClient />
    </Suspense>
  );
}
