"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

type Language = "pt" | "en" | "el";

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

const translations: Record<Language, Record<string, any>> = {
  pt: {},
  en: {},
  el: {},
};

async function loadTranslations(lang: Language) {
  if (Object.keys(translations[lang]).length === 0) {
    const res = await fetch(`/locales/${lang}.json`);
    const data = await res.json();
    translations[lang] = data;
  }
}

function getNestedValue(obj: Record<string, any>, path: string): string {
  return path.split(".").reduce((acc, key) => {
    if (acc && typeof acc === "object") return acc[key];
    return undefined;
  }, obj as any) ?? path;
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pt");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("pms-language") as Language;
    const initial = saved || "pt";
    loadTranslations(initial).then(() => {
      setLanguageState(initial);
      setLoaded(true);
    });
  }, []);

  const setLanguage = useCallback(async (lang: Language) => {
    await loadTranslations(lang);
    setLanguageState(lang);
    localStorage.setItem("pms-language", lang);
  }, []);

  const t = useCallback(
    (key: string): string => {
      return getNestedValue(translations[language], key);
    },
    [language]
  );

  if (!loaded) return null;

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
