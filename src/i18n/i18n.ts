import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import itTranslation from "./locales/it.json";
import enTranslation from "./locales/en.json";

i18n
  .use(initReactI18next) // Collega i18next a React
  .init({
    lng: "it", // Lingua iniziale
    fallbackLng: "en", // Lingua di riserva
    resources: {
      it: {
        translation: itTranslation,
      },
      en: {
        translation: enTranslation,
      },
    },
    interpolation: {
      escapeValue: false, // React protegge già dagli attacchi XSS
    },
  });

export default i18n;
