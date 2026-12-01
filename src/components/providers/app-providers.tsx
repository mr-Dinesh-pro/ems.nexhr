"use client";

import * as React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { Direction } from "radix-ui";
import { I18nextProvider } from "react-i18next";
import { Toaster } from "@/components/ui/sonner";
import i18n from "@/lib/i18n/config";
import { useHRStore } from "@/store/use-hr-store";

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  const locale = useHRStore((s) => s.locale);
  const dir = locale === "ar" ? "rtl" : "ltr";

  React.useEffect(() => {
    Promise.resolve(useHRStore.persist.rehydrate()).finally(() => {
      useHRStore.getState().setHasHydrated(true);
    });
  }, []);

  React.useEffect(() => {
    if (i18n.language !== locale) {
      void i18n.changeLanguage(locale);
    }
    const html = document.documentElement;
    html.lang = locale;
    html.dir = dir;
  }, [locale, dir]);

  return (
    <I18nextProvider i18n={i18n}>
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem
        disableTransitionOnChange
      >
        <Direction.DirectionProvider dir={dir}>
          <QueryClientProvider client={queryClient}>
            {children}
            <Toaster richColors position="bottom-right" />
          </QueryClientProvider>
        </Direction.DirectionProvider>
      </ThemeProvider>
    </I18nextProvider>
  );
}
