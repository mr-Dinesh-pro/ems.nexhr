"use client";

import * as React from "react";
import { Header } from "@/components/layout/header";
import { DesktopSidebar, SidebarContent } from "@/components/layout/sidebar";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useHRStore } from "@/store/use-hr-store";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const locale = useHRStore((s) => s.locale);

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Desktop Collapsible Sidebar */}
      <React.Suspense
        fallback={
          <aside className="hidden md:flex md:w-64 md:shrink-0 border-e border-sidebar-border bg-sidebar p-4">
            <Skeleton className="h-full w-full rounded-lg" />
          </aside>
        }
      >
        <DesktopSidebar />
      </React.Suspense>

      {/* Mobile Navigation Drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side={locale === "ar" ? "right" : "left"} className="w-64 p-0">
          <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
          <React.Suspense fallback={<Skeleton className="h-full w-full" />}>
            <SidebarContent
              isMobile
              onNavigate={() => setMobileOpen(false)}
            />
          </React.Suspense>
        </SheetContent>
      </Sheet>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <React.Suspense
          fallback={
            <header className="h-16 shrink-0 border-b border-border bg-card px-6" />
          }
        >
          <Header onOpenMobileMenu={() => setMobileOpen(true)} />
        </React.Suspense>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-[1440px] space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
