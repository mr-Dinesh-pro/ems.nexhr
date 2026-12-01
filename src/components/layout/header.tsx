"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Bell,
  Building2,
  CheckCheck,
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
import { toast } from "sonner";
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
  const markNotificationRead = useHRStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useHRStore(
    (s) => s.markAllNotificationsRead
  );
  const resetAllData = useHRStore((s) => s.resetAllData);

  const currentNav = React.useMemo(() => {
    if (pathname.startsWith("/employees/")) {
      return {
        label: "Employee Profile",
        parent: "Employees",
        parentHref: "/employees",
      };
    }
    const found = NAV_ITEMS.find(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
    );
    return {
      label: found?.label ?? "Overview",
      parent: null,
      parentHref: null,
    };
  }, [pathname]);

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
      pages: NAV_ITEMS.filter((n) =>
        n.label.toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [searchQuery, employees, departments]);

  const hasResults =
    searchResults.employees.length > 0 ||
    searchResults.departments.length > 0 ||
    searchResults.pages.length > 0;

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-card/90 px-4 backdrop-blur-md sm:px-6">
      {/* Left: Mobile Drawer Trigger + Breadcrumb / Title */}
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu className="size-5" />
        </Button>

        <div className="flex min-w-0 items-center gap-1.5 text-sm">
          <Link
            href="/dashboard"
            className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
          >
            NEXHR
          </Link>
          <ChevronRight className="hidden size-3.5 text-muted-foreground sm:inline" />
          {currentNav.parent && currentNav.parentHref && (
            <>
              <Link
                href={currentNav.parentHref}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {currentNav.parent}
              </Link>
              <ChevronRight className="size-3.5 text-muted-foreground" />
            </>
          )}
          <span className="truncate font-semibold text-foreground">
            {currentNav.label}
          </span>
        </div>
      </div>

      {/* Right: Search, Notifications, Theme, User Menu */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Global Quick Search */}
        <div className="relative hidden sm:block sm:w-64 lg:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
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
            placeholder="Search employees, IDs, departments..."
            aria-label="Global workspace search"
            className="h-9 bg-background/80 pl-8 text-sm"
          />

          {searchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute top-11 right-0 left-0 z-50 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-lg">
              {!hasResults ? (
                <p className="px-2 py-3 text-center text-xs text-muted-foreground">
                  No matches found for &ldquo;{searchQuery}&rdquo;
                </p>
              ) : (
                <div className="space-y-2">
                  {searchResults.employees.length > 0 && (
                    <div>
                      <p className="px-2 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                        Employees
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
                          className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent"
                        >
                          <EmployeeAvatar name={emp.fullName} size="sm" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">
                              {emp.fullName}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {emp.id} · {emp.department}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.departments.length > 0 && (
                    <div>
                      <p className="px-2 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                        Departments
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
                          className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent"
                        >
                          <Building2 className="size-4 text-primary" />
                          <span className="font-medium">{dept.name}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.pages.length > 0 && (
                    <div>
                      <p className="px-2 py-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                        Pages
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
                            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent"
                          >
                            <Icon className="size-4 text-muted-foreground" />
                            <span>{page.label}</span>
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
              aria-label="Open notifications"
            >
              <Bell className="size-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {unreadCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between px-3.5 py-2.5">
              <div>
                <p className="text-sm font-semibold">Notifications</p>
                <p className="text-xs text-muted-foreground">
                  {unreadCount} unread alert{unreadCount === 1 ? "" : "s"}
                </p>
              </div>
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => {
                    markAllNotificationsRead();
                    toast.success("All notifications marked as read");
                  }}
                >
                  <CheckCheck className="mr-1 size-3.5" />
                  Mark all read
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
                  className="flex w-full flex-col gap-1 px-3.5 py-2.5 text-left transition-colors hover:bg-muted/60"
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

        {/* Theme Toggle */}
        <Button
          variant="outline"
          size="icon"
          className="size-9 rounded-lg"
          aria-label="Toggle color theme"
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
              <div className="hidden text-left lg:block">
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
              My Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/employees")}>
              <Users className="size-4" />
              Employee Directory
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/settings")}>
              <Settings className="size-4" />
              Workspace Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                resetAllData();
                toast.success("Demo workspace restored to initial state");
              }}
            >
              <RotateCcw className="size-4" />
              Reset Demo Data
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              onClick={() =>
                toast.info(
                  "Frontend demo mode: session remains active in NEXHR."
                )
              }
            >
              <LogOut className="size-4" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
