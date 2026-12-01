import { Suspense } from "react";
import { AttendanceClient } from "@/components/attendance/attendance-client";
import { PageSkeleton } from "@/components/shared/page-skeleton";

export default function AttendancePage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <AttendanceClient />
    </Suspense>
  );
}
