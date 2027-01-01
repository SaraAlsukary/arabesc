import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpBackend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";

const baseUrl = import.meta.env.BASE_URL || "/";

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "ja",
    supportedLngs: ["ar", "en", "ja"],
    load: "languageOnly",
    nonExplicitSupportedLngs: true,
    ns: ["translation"],
    defaultNS: "translation",
    detection: {
      order: ["navigator", "htmlTag", "localStorage"],
      caches: ["localStorage"],
      lookupLocalStorage: "i18nextLng",
    },
    backend: {
      loadPath: `${baseUrl}locales/{{lng}}/translation.json`,
    },
    react: {
      useSuspense: true,
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
