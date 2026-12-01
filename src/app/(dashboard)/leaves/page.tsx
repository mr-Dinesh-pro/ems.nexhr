import { Suspense } from "react";
import { LeavesClient } from "@/components/leaves/leaves-client";
import { PageSkeleton } from "@/components/shared/page-skeleton";

export default function LeavesPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <LeavesClient />
    </Suspense>
  );
}
