import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector"; // optional

import en from "./locales/en.json";
import bn from "./locales/bn.json";

i18n
  .use(LanguageDetector) // auto detect browser language
  .use(initReactI18next) // pass i18n to react-i18next
  .init({
    resources: {
      en: { translation: en },
      bn: { translation: bn },
    },
    fallbackLng: "en", // default language if detection fails
    interpolation: {
      escapeValue: false, // react already escapes
    },
  });

export default i18n;
