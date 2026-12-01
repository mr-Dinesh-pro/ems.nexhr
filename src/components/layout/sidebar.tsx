"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAV_ITEMS } from "@/components/layout/nav-items";
import { EmployeeAvatar } from "@/components/shared/employee-avatar";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useHRStore } from "@/store/use-hr-store";

interface SidebarContentProps {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
  isMobile?: boolean;
}

export function SidebarContent({
  collapsed = false,
  onToggleCollapse,
  onNavigate,
  isMobile = false,
}: SidebarContentProps) {
  const { t } = useTranslation();
  const pathname = usePathname();
  const settings = useHRStore((s) => s.settings);
  const leaves = useHRStore((s) => s.leaves);
  const locale = useHRStore((s) => s.locale);
  const isRtl = locale === "ar";
  const pendingLeaves = leaves.filter((l) => l.status === "Pending").length;

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Brand Header */}
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-sidebar-border px-4",
          collapsed && !isMobile ? "justify-center px-2" : "justify-between"
        )}
      >
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-2.5 overflow-hidden"
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Sparkles className="size-4.5" />
          </div>
          {(!collapsed || isMobile) && (
            <div className="flex flex-col leading-none">
              <span className="text-base font-bold tracking-tight text-foreground">
                {t("brand.name")}
              </span>
              <span className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                {t("brand.subtitle")}
              </span>
            </div>
          )}
        </Link>

        {!isMobile && onToggleCollapse && !collapsed && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onToggleCollapse}
            aria-label={t("header.collapseSidebar")}
            className="text-muted-foreground hover:text-foreground"
          >
            {isRtl ? (
              <ChevronRight className="size-4" />
            ) : (
              <ChevronLeft className="size-4" />
            )}
          </Button>
        )}
      </div>

      {/* Expand button when collapsed */}
      {!isMobile && onToggleCollapse && collapsed && (
        <div className="flex justify-center border-b border-sidebar-border py-2">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onToggleCollapse}
            aria-label={t("header.expandSidebar")}
            className="text-muted-foreground hover:text-foreground"
          >
            {isRtl ? (
              <ChevronLeft className="size-4" />
            ) : (
              <ChevronRight className="size-4" />
            )}
          </Button>
        </div>
      )}

      {/* Navigation Links */}
      <nav
        aria-label="Main navigation"
        className="flex-1 space-y-1 overflow-y-auto px-2.5 py-4"
      >
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`));
          const Icon = item.icon;
          const showPendingBadge = item.href === "/leaves" && pendingLeaves > 0;
          const label = t(item.labelKey);

          const linkEl = (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150",
                collapsed && !isMobile && "justify-center px-2",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-[inset_0_0_0_1px_rgba(79,70,229,0.12)]"
                  : "text-sidebar-foreground hover:bg-muted/70 hover:text-foreground"
              )}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute start-0 top-1.5 bottom-1.5 w-1 rounded-e-full bg-primary"
                />
              )}
              <Icon
                className={cn(
                  "size-4 shrink-0 transition-colors",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-foreground"
                )}
              />
              {(!collapsed || isMobile) && (
                <>
                  <span className="flex-1 truncate">{label}</span>
                  {showPendingBadge && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/15 px-1.5 text-[11px] font-semibold text-primary">
                      {pendingLeaves}
                    </span>
                  )}
                </>
              )}
            </Link>
          );

          if (collapsed && !isMobile) {
            return (
              <TooltipProvider key={item.href} delayDuration={150}>
                <Tooltip>
                  <TooltipTrigger asChild>{linkEl}</TooltipTrigger>
                  <TooltipContent side={isRtl ? "left" : "right"}>
                    {label}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            );
          }

          return linkEl;
        })}
      </nav>

      {/* Bottom User Profile */}
      <div className="shrink-0 border-t border-sidebar-border p-3">
        <Link
          href="/settings"
          onClick={onNavigate}
          className={cn(
            "flex items-center gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-muted/70",
            collapsed && !isMobile && "justify-center"
          )}
        >
          <EmployeeAvatar name={settings.userName} />
          {(!collapsed || isMobile) && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {settings.userName}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {settings.userDesignation}
              </p>
            </div>
          )}
        </Link>
      </div>
    </div>
  );
}

export function DesktopSidebar() {
  const sidebarCollapsed = useHRStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useHRStore((s) => s.toggleSidebar);

  return (
    <aside
      className={cn(
        "hidden md:flex md:shrink-0 md:flex-col border-e border-sidebar-border transition-all duration-200",
        sidebarCollapsed ? "md:w-[72px]" : "md:w-64"
      )}
    >
      <SidebarContent
        collapsed={sidebarCollapsed}
        onToggleCollapse={toggleSidebar}
      />
    </aside>
  );
}
