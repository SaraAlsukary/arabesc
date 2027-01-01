import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpBackend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "ja",
    supportedLngs: ["ar", "en", "ja"],
    load: "languageOnly", // يحوّل ar-SY -> ar و en-US -> en
    nonExplicitSupportedLngs: true,
    detection: {
      // لغة الجهاز/المتصفح أولاً، ثم حفظ الاختيار اليدوي في localStorage
      order: ["navigator", "htmlTag", "localStorage"],
      caches: ["localStorage"],
      lookupLocalStorage: "i18nextLng",
    },
    backend: {
      loadPath: "/locales/{{lng}}/translation.json",
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
