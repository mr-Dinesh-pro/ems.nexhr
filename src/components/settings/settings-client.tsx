"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import {
  Bell,
  Building2,
  Languages,
  Monitor,
  Moon,
  Palette,
  RotateCcw,
  Save,
  Sun,
  User,
} from "lucide-react";
import { useTranslation } from "react-i18next";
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
import { Locale } from "@/types";

const emptySubscribe = () => () => {};

export function SettingsClient() {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const settings = useHRStore((s) => s.settings);
  const locale = useHRStore((s) => s.locale);
  const setLocale = useHRStore((s) => s.setLocale);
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
        title={t("settings.title")}
        description={t("settings.description")}
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() => setResetOpen(true)}
          >
            <RotateCcw className="me-1.5 size-4" />
            {t("settings.resetDemoData")}
          </Button>
        }
      />

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="flex-wrap">
          <TabsTrigger value="general">
            <Building2 className="me-1.5 size-4" />
            {t("settings.tabGeneral")}
          </TabsTrigger>
          <TabsTrigger value="profile">
            <User className="me-1.5 size-4" />
            {t("settings.tabProfile")}
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <Palette className="me-1.5 size-4" />
            {t("settings.tabAppearance")}
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="me-1.5 size-4" />
            {t("settings.tabNotifications")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card className="border-border/80 bg-card shadow-xs">
            <form onSubmit={handleSaveGeneral}>
              <CardHeader>
                <CardTitle className="text-base">
                  {t("settings.orgTitle")}
                </CardTitle>
                <CardDescription>{t("settings.orgDesc")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="org-name">
                      {t("settings.companyName")}
                    </Label>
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
                    <Label htmlFor="org-email">
                      {t("settings.companyEmail")}
                    </Label>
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
                    <Label>{t("settings.timezone")}</Label>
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
                        <SelectItem value="Asia/Riyadh (AST, UTC+03:00)">
                          Asia/Riyadh (AST, UTC+03:00)
                        </SelectItem>
                        <SelectItem value="Asia/Kuwait (AST, UTC+03:00)">
                          Asia/Kuwait (AST, UTC+03:00)
                        </SelectItem>
                        <SelectItem value="UTC (GMT+00:00)">
                          UTC (GMT+00:00)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>{t("settings.fiscalYearStart")}</Label>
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
                        <SelectItem value="January">
                          January (KSA Fiscal Year)
                        </SelectItem>
                        <SelectItem value="Hijri">
                          Muharram (Hijri Calendar)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="shift-start">
                      {t("settings.shiftStart")}
                    </Label>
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
                    <Label htmlFor="shift-end">{t("settings.shiftEnd")}</Label>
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
                  <Save className="me-1.5 size-4" />
                  {t("settings.saveGeneral")}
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
                  {t("settings.profileTitle")}
                </CardTitle>
                <CardDescription>{t("settings.profileDesc")}</CardDescription>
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
                    <Label htmlFor="prof-name">{t("settings.fullName")}</Label>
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
                    <Label htmlFor="prof-email">
                      {t("settings.workEmail")}
                    </Label>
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
                    <Label htmlFor="prof-title">
                      {t("settings.designation")}
                    </Label>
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
                    <Label htmlFor="prof-loc">{t("settings.primaryHub")}</Label>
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
                  <Save className="me-1.5 size-4" />
                  {t("settings.saveProfile")}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card className="border-border/80 bg-card shadow-xs">
            <CardHeader>
              <CardTitle className="text-base">
                {t("settings.appearanceTitle")}
              </CardTitle>
              <CardDescription>{t("settings.appearanceDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium">
                  {t("settings.colorTheme")}
                </Label>
                <p className="mb-3 text-xs text-muted-foreground">
                  {t("settings.colorThemeDesc")}
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { id: "light", label: t("settings.light"), icon: Sun },
                    { id: "dark", label: t("settings.dark"), icon: Moon },
                    { id: "system", label: t("settings.system"), icon: Monitor },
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
                        className={`flex h-full min-h-[76px] items-center gap-3 rounded-xl border p-4 text-start transition-all ${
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
                              ? t("settings.matchOs")
                              : t("settings.paletteSuffix", {
                                  label: option.label,
                                })}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Separator />

              {/* Display Language Selector */}
              <div>
                <Label className="text-sm font-medium">
                  {t("settings.displayLanguage")}
                </Label>
                <p className="mb-3 text-xs text-muted-foreground">
                  {t("settings.displayLanguageDesc")}
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(
                    [
                      {
                        id: "en",
                        label: t("settings.englishOption"),
                        sub: "Left-to-Right",
                      },
                      {
                        id: "ar",
                        label: t("settings.arabicOption"),
                        sub: "من اليمين إلى اليسار",
                      },
                    ] as const
                  ).map((lang) => {
                    const active = mounted && locale === lang.id;
                    return (
                      <button
                        key={lang.id}
                        type="button"
                        onClick={() => {
                          setLocale(lang.id as Locale);
                          toast.success(
                            lang.id === "ar"
                              ? "تم التبديل إلى اللغة العربية (RTL)"
                              : "Switched language to English (LTR)"
                          );
                        }}
                        className={`flex h-full min-h-[76px] items-center gap-3 rounded-xl border p-4 text-start transition-all ${
                          active
                            ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                            : "border-border hover:bg-muted/50"
                        }`}
                      >
                        <Languages className="size-4 text-primary" />
                        <div>
                          <p className="text-sm font-semibold">{lang.label}</p>
                          <p className="text-xs text-muted-foreground">
                            {lang.sub}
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
                  <p className="text-sm font-medium">
                    {t("settings.compactMode")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t("settings.compactModeDesc")}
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
                {t("settings.notificationsTitle")}
              </CardTitle>
              <CardDescription>
                {t("settings.notificationsDesc")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  key: "emailNotifications" as const,
                  title: t("settings.notifDigest"),
                  desc: t("settings.notifDigestDesc"),
                },
                {
                  key: "leaveAlertNotifications" as const,
                  title: t("settings.notifLeave"),
                  desc: t("settings.notifLeaveDesc"),
                },
                {
                  key: "payrollReminders" as const,
                  title: t("settings.notifPayroll"),
                  desc: t("settings.notifPayrollDesc"),
                },
                {
                  key: "attendanceAlerts" as const,
                  title: t("settings.notifAttendance"),
                  desc: t("settings.notifAttendanceDesc"),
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
            <AlertDialogTitle>
              {t("settings.resetModalTitle")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("settings.resetModalDesc")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                resetAllData();
                setDraftOverrides({});
                toast.success(t("header.resetSuccessToast"));
                setResetOpen(false);
              }}
            >
              {t("settings.resetConfirm")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
