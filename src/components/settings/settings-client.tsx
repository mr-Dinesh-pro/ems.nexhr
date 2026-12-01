"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import {
  Bell,
  Building2,
  Monitor,
  Moon,
  Palette,
  RotateCcw,
  Save,
  Sun,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { EmployeeAvatar } from "@/components/shared/employee-avatar";
import { PageHeader } from "@/components/shared/page-header";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useHRStore } from "@/store/use-hr-store";

const emptySubscribe = () => () => {};

export function SettingsClient() {
  const { theme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const settings = useHRStore((s) => s.settings);
  const updateSettings = useHRStore((s) => s.updateSettings);
  const resetAllData = useHRStore((s) => s.resetAllData);

  const [draftOverrides, setDraftOverrides] = React.useState<
    Partial<typeof settings>
  >({});
  const [resetOpen, setResetOpen] = React.useState(false);

  const formState = React.useMemo(
    () => ({ ...settings, ...draftOverrides }),
    [settings, draftOverrides]
  );

  const setFormState = (
    updater: (prev: typeof settings) => typeof settings
  ) => {
    const next = updater(formState);
    setDraftOverrides(next);
  };

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      companyName: formState.companyName,
      companyEmail: formState.companyEmail,
      timezone: formState.timezone,
      workingHoursStart: formState.workingHoursStart,
      workingHoursEnd: formState.workingHoursEnd,
      fiscalYearStart: formState.fiscalYearStart,
    });
    setDraftOverrides({});
    toast.success("Saved general organization settings");
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      userName: formState.userName,
      userEmail: formState.userEmail,
      userDesignation: formState.userDesignation,
      userLocation: formState.userLocation,
    });
    setDraftOverrides({});
    toast.success("Updated administrator profile");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Configure NEXHR workspace defaults, profile identity, theme appearance, and alerts."
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() => setResetOpen(true)}
          >
            <RotateCcw className="mr-1.5 size-4" />
            Reset Demo Data
          </Button>
        }
      />

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="flex-wrap">
          <TabsTrigger value="general">
            <Building2 className="mr-1.5 size-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="profile">
            <User className="mr-1.5 size-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <Palette className="mr-1.5 size-4" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="mr-1.5 size-4" />
            Notifications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card className="border-border/80 bg-card shadow-xs">
            <form onSubmit={handleSaveGeneral}>
              <CardHeader>
                <CardTitle className="text-base">
                  Organization & Shift Configuration
                </CardTitle>
                <CardDescription>
                  Workspace defaults used across Attendance, Payroll, and Leave
                  policies.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="org-name">Company Name</Label>
                    <Input
                      id="org-name"
                      value={formState.companyName}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          companyName: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="org-email">HR Operations Email</Label>
                    <Input
                      id="org-email"
                      type="email"
                      value={formState.companyEmail}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          companyEmail: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Default Timezone</Label>
                    <Select
                      value={formState.timezone}
                      onValueChange={(val) =>
                        val && setFormState((s) => ({ ...s, timezone: val }))
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Asia/Kolkata (IST, UTC+05:30)">
                          Asia/Kolkata (IST, UTC+05:30)
                        </SelectItem>
                        <SelectItem value="Asia/Singapore (SGT, UTC+08:00)">
                          Asia/Singapore (SGT, UTC+08:00)
                        </SelectItem>
                        <SelectItem value="UTC (GMT+00:00)">
                          UTC (GMT+00:00)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Fiscal Year Start</Label>
                    <Select
                      value={formState.fiscalYearStart}
                      onValueChange={(val) =>
                        val &&
                        setFormState((s) => ({ ...s, fiscalYearStart: val }))
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="April">April (India FY)</SelectItem>
                        <SelectItem value="January">
                          January (Calendar Year)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="shift-start">Standard Shift Start</Label>
                    <Input
                      id="shift-start"
                      type="time"
                      value={formState.workingHoursStart}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          workingHoursStart: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="shift-end">Standard Shift End</Label>
                    <Input
                      id="shift-end"
                      type="time"
                      value={formState.workingHoursEnd}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          workingHoursEnd: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="justify-end border-t border-border/70 pt-4">
                <Button type="submit" size="sm">
                  <Save className="mr-1.5 size-4" />
                  Save General Settings
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>

        <TabsContent value="profile">
          <Card className="border-border/80 bg-card shadow-xs">
            <form onSubmit={handleSaveProfile}>
              <CardHeader>
                <CardTitle className="text-base">
                  Administrator Profile
                </CardTitle>
                <CardDescription>
                  Displayed in the sidebar footer, header bar, and approval
                  audit logs.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center gap-4">
                  <EmployeeAvatar name={formState.userName} size="lg" />
                  <div>
                    <p className="text-base font-semibold">
                      {formState.userName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formState.userDesignation} · {formState.userLocation}
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="prof-name">Full Name</Label>
                    <Input
                      id="prof-name"
                      value={formState.userName}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          userName: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="prof-email">Work Email</Label>
                    <Input
                      id="prof-email"
                      type="email"
                      value={formState.userEmail}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          userEmail: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="prof-title">Designation</Label>
                    <Input
                      id="prof-title"
                      value={formState.userDesignation}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          userDesignation: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="prof-loc">Primary Hub</Label>
                    <Input
                      id="prof-loc"
                      value={formState.userLocation}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          userLocation: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="justify-end border-t border-border/70 pt-4">
                <Button type="submit" size="sm">
                  <Save className="mr-1.5 size-4" />
                  Save Profile
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card className="border-border/80 bg-card shadow-xs">
            <CardHeader>
              <CardTitle className="text-base">Theme & Interface</CardTitle>
              <CardDescription>
                Customize the NEXHR visual appearance across light and dark
                modes.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium">Color Theme</Label>
                <p className="mb-3 text-xs text-muted-foreground">
                  Select your preferred interface palette.
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { id: "light", label: "Light", icon: Sun },
                    { id: "dark", label: "Dark", icon: Moon },
                    { id: "system", label: "System", icon: Monitor },
                  ].map((option) => {
                    const Icon = option.icon;
                    const active = mounted && theme === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          setTheme(option.id);
                          toast.success(`Theme switched to ${option.label}`);
                        }}
                        className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                          active
                            ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                            : "border-border hover:bg-muted/50"
                        }`}
                      >
                        <Icon className="size-4 text-primary" />
                        <div>
                          <p className="text-sm font-semibold">
                            {option.label}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {option.id === "system"
                              ? "Match OS preference"
                              : `${option.label} palette`}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">Compact Sidebar Mode</p>
                  <p className="text-xs text-muted-foreground">
                    Prefer collapsed icon-rail navigation on desktop viewports.
                  </p>
                </div>
                <Switch
                  checked={settings.compactMode}
                  onCheckedChange={(checked) => {
                    updateSettings({ compactMode: checked });
                    useHRStore.getState().setSidebarCollapsed(checked);
                    toast.success(
                      checked
                        ? "Enabled compact sidebar mode"
                        : "Restored expanded sidebar mode"
                    );
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="border-border/80 bg-card shadow-xs">
            <CardHeader>
              <CardTitle className="text-base">
                Notification Preferences
              </CardTitle>
              <CardDescription>
                Choose which People Operations events trigger alerts.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  key: "emailNotifications" as const,
                  title: "Daily HR Digest Emails",
                  desc: "Receive a morning summary of headcount, onboarding, and attendance.",
                },
                {
                  key: "leaveAlertNotifications" as const,
                  title: "Leave Approval Alerts",
                  desc: "Instant notification when employees submit new time-off requests.",
                },
                {
                  key: "payrollReminders" as const,
                  title: "Monthly Payroll Cut-off Reminders",
                  desc: "Reminder 3 days before scheduled salary disbursement.",
                },
                {
                  key: "attendanceAlerts" as const,
                  title: "Late Check-in & Absence Thresholds",
                  desc: "Alert department heads when daily attendance dips below 85%.",
                },
              ].map((pref) => (
                <div
                  key={pref.key}
                  className="flex items-center justify-between gap-4 rounded-xl border border-border/70 p-4"
                >
                  <div>
                    <p className="text-sm font-medium">{pref.title}</p>
                    <p className="text-xs text-muted-foreground">{pref.desc}</p>
                  </div>
                  <Switch
                    checked={settings[pref.key]}
                    onCheckedChange={(checked) => {
                      updateSettings({ [pref.key]: checked });
                      toast.success("Updated notification preference");
                    }}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <AlertDialog open={resetOpen} onOpenChange={setResetOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset Workspace Demo Data?</AlertDialogTitle>
            <AlertDialogDescription>
              This restores all employees, departments, attendance logs, leave
              requests, payroll records, and settings back to the initial
              248-employee dataset.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                resetAllData();
                setDraftOverrides({});
                toast.success("Workspace reset to initial demo data");
                setResetOpen(false);
              }}
            >
              Reset Everything
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
