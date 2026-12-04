import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext, type Language } from "./languageContextDef";

const STORAGE_KEY = "hh_lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === "kn" ? "kn" : "en";
    } catch {
      return "en";
    }
  });

  const setLanguage = (nextLang: Language) => {
    setLangState(nextLang);
    try {
      localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, isKannada: lang === "kn" }}>
      {children}
    </LanguageContext.Provider>
  );
}
