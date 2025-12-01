import React, { createContext, useContext, useEffect, useState } from "react";
import { translate } from "./index";
import { saveLanguage, getLanguage } from "../storage/settingsStorage";
import { Language, TranslationKeys } from "../types/I18n";

interface I18nContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: TranslationKeys, vars?: Record<string, string>) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Language>("us");

  useEffect(() => {
    const loadLang = async () => {
      const saved = await getLanguage();
      if (saved) {
        setLangState(saved);
      }
    };
    loadLang();
  }, []);

  const setLang = async (newLang: Language) => {
    setLangState(newLang);
    await saveLanguage(newLang);
  };

  const t = (key: TranslationKeys, vars: Record<string, string> = {}): string =>
    translate(lang, key, vars);

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n deve estar dentro do I18nProvider");
  return ctx;
};
