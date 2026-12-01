import { Suspense } from "react";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { PageSkeleton } from "@/components/shared/page-skeleton";

export default function DashboardPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <DashboardOverview />
    </Suspense>
  );
}
