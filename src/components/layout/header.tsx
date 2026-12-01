"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Bell,
  Building2,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  Moon,
  RotateCcw,
  Search,
  Settings,
  Sun,
  User,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { NAV_ITEMS } from "@/components/layout/nav-items";
import { EmployeeAvatar } from "@/components/shared/employee-avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { useHRStore } from "@/store/use-hr-store";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

const emptySubscribe = () => () => {};

export function Header({ onOpenMobileMenu }: HeaderProps) {
  const { t } = useTranslation();
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [searchQuery, setSearchQuery] = React.useState("");
  const [searchOpen, setSearchOpen] = React.useState(false);

  const employees = useHRStore((s) => s.employees);
  const departments = useHRStore((s) => s.departments);
  const notifications = useHRStore((s) => s.notifications);
  const settings = useHRStore((s) => s.settings);
  const locale = useHRStore((s) => s.locale);
  const isRtl = locale === "ar";
  const markNotificationRead = useHRStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useHRStore(
    (s) => s.markAllNotificationsRead
  );
  const resetAllData = useHRStore((s) => s.resetAllData);

  const currentNav = React.useMemo(() => {
    if (pathname.startsWith("/employees/")) {
      return {
        label: t("nav.employeeProfile"),
        parent: t("nav.employees"),
        parentHref: "/employees",
      };
    }
    const found = NAV_ITEMS.find(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
    );
    return {
      label: found ? t(found.labelKey) : t("nav.overview"),
      parent: null,
      parentHref: null,
    };
  }, [pathname, t]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const searchResults = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { employees: [], departments: [], pages: [] };

    return {
      employees: employees
        .filter(
          (e) =>
            e.fullName.toLowerCase().includes(q) ||
            e.id.toLowerCase().includes(q) ||
            e.designation.toLowerCase().includes(q)
        )
        .slice(0, 4),
      departments: departments
        .filter((d) => d.name.toLowerCase().includes(q))
        .slice(0, 3),
      pages: NAV_ITEMS.filter(
        (n) =>
          n.label.toLowerCase().includes(q) ||
          t(n.labelKey).toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [searchQuery, employees, departments, t]);

  const hasResults =
    searchResults.employees.length > 0 ||
    searchResults.departments.length > 0 ||
    searchResults.pages.length > 0;

  const BreadcrumbChevron = isRtl ? ChevronLeft : ChevronRight;

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-card/90 px-4 backdrop-blur-md sm:px-6">
      {/* Left / Start: Mobile Drawer Trigger + Breadcrumb / Title */}
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={onOpenMobileMenu}
          aria-label={t("header.openMenu")}
        >
          <Menu className="size-5" />
        </Button>

        <div className="flex min-w-0 items-center gap-1.5 text-sm">
          <Link
            href="/dashboard"
            className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
          >
            {t("brand.name")}
          </Link>
          <BreadcrumbChevron className="hidden size-3.5 text-muted-foreground sm:inline" />
          {currentNav.parent && currentNav.parentHref && (
            <>
              <Link
                href={currentNav.parentHref}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {currentNav.parent}
              </Link>
              <BreadcrumbChevron className="size-3.5 text-muted-foreground" />
            </>
          )}
          <span className="truncate font-semibold text-foreground">
            {currentNav.label}
          </span>
        </div>
      </div>

      {/* Right / End: Search, Notifications, Language Toggle, Theme Toggle, User Menu */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Global Quick Search */}
        <div className="relative hidden sm:block sm:w-56 lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 start-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={searchQuery}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => {
              setTimeout(() => setSearchOpen(false), 180);
            }}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchOpen(true);
            }}
            placeholder={t("header.searchPlaceholder")}
            aria-label={t("header.searchPlaceholder")}
            className="h-9 bg-background/80 ps-8 text-sm"
          />

          {searchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute top-11 start-0 end-0 z-50 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-lg">
              {!hasResults ? (
                <p className="px-2 py-3 text-center text-xs text-muted-foreground">
                  {t("header.noMatches")} &ldquo;{searchQuery}&rdquo;
                </p>
              ) : (
                <div className="space-y-2">
                  {searchResults.employees.length > 0 && (
                    <div>
                      <p className="px-2 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                        {t("header.employeesGroup")}
                      </p>
                      {searchResults.employees.map((emp) => (
                        <button
                          key={emp.id}
                          type="button"
                          onMouseDown={() => {
                            router.push(`/employees/${emp.id}`);
                            setSearchQuery("");
                            setSearchOpen(false);
                          }}
                          className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-start text-sm transition-colors hover:bg-accent"
                        >
                          <EmployeeAvatar name={emp.fullName} size="sm" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">
                              {emp.fullName}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {emp.id} ·{" "}
                              {t(`departmentsMap.${emp.department}`, {
                                defaultValue: emp.department,
                              })}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.departments.length > 0 && (
                    <div>
                      <p className="px-2 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                        {t("header.departmentsGroup")}
                      </p>
                      {searchResults.departments.map((dept) => (
                        <button
                          key={dept.id}
                          type="button"
                          onMouseDown={() => {
                            router.push("/departments");
                            setSearchQuery("");
                            setSearchOpen(false);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-start text-sm transition-colors hover:bg-accent"
                        >
                          <Building2 className="size-4 text-primary" />
                          <span className="font-medium">
                            {t(`departmentsMap.${dept.name}`, {
                              defaultValue: dept.name,
                            })}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.pages.length > 0 && (
                    <div>
                      <p className="px-2 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                        {t("header.pagesGroup")}
                      </p>
                      {searchResults.pages.map((page) => {
                        const Icon = page.icon;
                        return (
                          <button
                            key={page.href}
                            type="button"
                            onMouseDown={() => {
                              router.push(page.href);
                              setSearchQuery("");
                              setSearchOpen(false);
                            }}
                            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-start text-sm transition-colors hover:bg-accent"
                          >
                            <Icon className="size-4 text-muted-foreground" />
                            <span>{t(page.labelKey)}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Notifications Popover */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="relative size-9 rounded-lg"
              aria-label={t("header.notifications")}
            >
              <Bell className="size-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -end-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {unreadCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between px-3.5 py-2.5">
              <div>
                <p className="text-sm font-semibold">
                  {t("header.notifications")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("header.unreadAlert", { count: unreadCount })}
                </p>
              </div>
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => {
                    markAllNotificationsRead();
                    toast.success(t("header.allReadToast"));
                  }}
                >
                  <CheckCheck className="me-1 size-3.5" />
                  {t("header.markAllRead")}
                </Button>
              )}
            </div>
            <Separator />
            <div className="max-h-72 divide-y divide-border overflow-y-auto">
              {notifications.map((notif) => (
                <button
                  key={notif.id}
                  type="button"
                  onClick={() => {
                    markNotificationRead(notif.id);
                    router.push(notif.href);
                  }}
                  className="flex w-full flex-col gap-1 px-3.5 py-2.5 text-start transition-colors hover:bg-muted/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-foreground">
                      {notif.title}
                    </span>
                    {!notif.read && (
                      <span className="size-2 shrink-0 rounded-full bg-primary" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {notif.message}
                  </p>
                  <span className="text-[11px] text-muted-foreground/80">
                    {notif.time}
                  </span>
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* Language Toggle (EN / عربي) right next to Dark/Light Mode */}
        <LanguageToggle />

        {/* Theme Toggle */}
        <Button
          variant="outline"
          size="icon"
          className="size-9 rounded-lg"
          aria-label={t("header.toggleTheme")}
          onClick={() =>
            setTheme(resolvedTheme === "dark" ? "light" : "dark")
          }
        >
          {mounted && resolvedTheme === "dark" ? (
            <Sun className="size-4 text-amber-400" />
          ) : (
            <Moon className="size-4" />
          )}
        </Button>

        {/* User Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-9 gap-2 rounded-lg px-2 hover:bg-muted/70"
            >
              <EmployeeAvatar name={settings.userName} size="sm" />
              <div className="hidden text-start lg:block">
                <p className="text-xs font-semibold leading-tight text-foreground">
                  {settings.userName}
                </p>
                <p className="text-[11px] leading-tight text-muted-foreground">
                  {settings.userDesignation}
                </p>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-0.5">
                  <p className="text-sm font-medium text-foreground">
                    {settings.userName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {settings.userEmail}
                  </p>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/settings")}>
              <User className="size-4" />
              {t("header.myProfile")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/employees")}>
              <Users className="size-4" />
              {t("header.employeeDirectory")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/settings")}>
              <Settings className="size-4" />
              {t("header.workspaceSettings")}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                resetAllData();
                toast.success(t("header.resetSuccessToast"));
              }}
            >
              <RotateCcw className="size-4" />
              {t("header.resetDemoData")}
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              onClick={() => toast.info(t("header.signOutToast"))}
            >
              <LogOut className="size-4" />
              {t("header.signOut")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
