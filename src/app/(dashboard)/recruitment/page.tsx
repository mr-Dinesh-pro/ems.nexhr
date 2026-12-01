import { Suspense } from "react";
import { RecruitmentClient } from "@/components/recruitment/recruitment-client";
import { PageSkeleton } from "@/components/shared/page-skeleton";

export default function RecruitmentPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <RecruitmentClient />
    </Suspense>
  );
}
