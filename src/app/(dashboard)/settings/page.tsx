import { Suspense } from "react";
import { SettingsClient } from "@/components/settings/settings-client";
import { PageSkeleton } from "@/components/shared/page-skeleton";

export default function SettingsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <SettingsClient />
    </Suspense>
  );
}
