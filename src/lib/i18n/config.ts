"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { arTranslations } from "@/lib/i18n/ar";
import { enTranslations } from "@/lib/i18n/en";

export const resources = {
  en: { translation: enTranslations },
  ar: { translation: arTranslations },
} as const;

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });
} else {
  i18n.addResourceBundle("en", "translation", enTranslations, true, true);
  i18n.addResourceBundle("ar", "translation", arTranslations, true, true);
}

export default i18n;
