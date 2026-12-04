import { createContext } from "react";

export type Language = "en" | "kn";

export interface LanguageContextValue {
  lang: Language;
  setLanguage: (lang: Language) => void;
  isKannada: boolean;
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);
