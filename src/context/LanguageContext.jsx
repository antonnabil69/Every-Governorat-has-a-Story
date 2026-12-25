import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "../i18n.js";

const LanguageContext = createContext(null);
const STORAGE_KEY = "hekaya-lang";

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || "ar";
    } catch {
      return "ar";
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const dict = translations[lang];
  const t = (key, ...args) => {
    const val = dict[key] ?? translations.ar[key] ?? key;
    return typeof val === "function" ? val(...args) : val;
  };

  const pick = (obj, field) => {
    if (!obj) return "";
    if (lang === "en") return obj[`${field}En`] ?? obj[field] ?? "";
    return obj[field] ?? "";
  };

  const formatPrice = (value) => {
    const n = Number(value);
    const safe = Number.isFinite(n) ? n : 0;
    return lang === "ar" ? `${safe.toLocaleString("ar-EG")} ج.م` : `EGP ${safe.toLocaleString("en-US")}`;
  };

  const value = { lang, setLang, t, pick, formatPrice, isAr: lang === "ar", dir: lang === "ar" ? "rtl" : "ltr" };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
