"use client";

import * as React from "react";
import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useHRStore } from "@/store/use-hr-store";

const emptySubscribe = () => () => {};

export function LanguageToggle() {
  const { t } = useTranslation();
  const locale = useHRStore((s) => s.locale);
  const setLocale = useHRStore((s) => s.setLocale);
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const currentLocale = mounted ? locale : "en";
  const nextLocale = currentLocale === "en" ? "ar" : "en";

  const handleToggle = () => {
    setLocale(nextLocale);
    toast.success(
      nextLocale === "ar"
        ? "تم التبديل إلى اللغة العربية (RTL)"
        : "Switched language to English (LTR)"
    );
  };

  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            onClick={handleToggle}
            aria-label={t("header.toggleLanguage")}
            className="h-9 gap-1.5 rounded-lg px-2.5 text-xs font-semibold"
          >
            <Languages className="size-4 text-primary" />
            <span>{currentLocale === "en" ? "عربي" : "EN"}</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          {currentLocale === "en"
            ? "Switch to العربية (RTL)"
            : "Switch to English (LTR)"}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
