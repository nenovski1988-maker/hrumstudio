// Файл: app/bg/privacy/page.js
// Политика за поверителност — българска версия.
import PrivacyPage from "../../components/PrivacyPage";

export const metadata = {
  title: { absolute: "Политика за поверителност и бисквитки — HRUM STUDIO" },
  description: "Как HRUM STUDIO обработва личните данни на hrumstudio.online. Без бисквитки.",
  alternates: {
    canonical: "https://www.hrumstudio.online/bg/privacy",
    languages: { en: "https://www.hrumstudio.online/privacy", bg: "https://www.hrumstudio.online/bg/privacy" },
  },
};

export default function Page() {
  return <PrivacyPage lang="bg" />;
}
