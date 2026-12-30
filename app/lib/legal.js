// Файл: app/lib/legal.js
// Данни за администратора на личните данни — използват се във футъра
// и в политиката за поверителност (app/components/PrivacyPage.js).
// Ако нещо се промени (адрес, имейл), сменя се само тук.

export const LEGAL = {
  brand: "HRUM STUDIO",
  name: { bg: "Мирослав Неновски", en: "Miroslav Nenovski" },
  status: { bg: "физическо лице", en: "private individual" },
  address: {
    bg: "п.к. 302, 1632 София",
    en: "P.O. Box 302, 1632 Sofia, Bulgaria",
  },
  email: "hello@hrumstudio.online",
  site: "hrumstudio.online",
  retentionMonths: 12,
  updated: { bg: "31 декември 2026 г.", en: "31 December 2026" },
};

export const PRIVACY_URL = { en: "/privacy", bg: "/bg/privacy" };
