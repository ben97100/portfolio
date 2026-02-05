import { useState } from "react";
import { translations, LANGUAGES } from "../data/translations";
import { LanguageContext } from "./LanguageContextDef";

const getInitialLang = () => {
  if (typeof window === "undefined") return LANGUAGES.FR;
  const saved = localStorage.getItem("lang");
  return saved === LANGUAGES.EN ? LANGUAGES.EN : LANGUAGES.FR;
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  const changeLang = (newLang) => {
    setLang(newLang);
    localStorage.setItem("lang", newLang);
  };

  const value = {
    lang,
    changeLang,
    t: translations[lang],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

