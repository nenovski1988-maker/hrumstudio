// Файл: app/privacy/page.js
// Политика за поверителност — английска версия. Българската е в app/bg/privacy/page.js.
import PrivacyPage from "../components/PrivacyPage";

export const metadata = {
  title: { absolute: "Privacy and cookie policy — HRUM STUDIO" },
  description: "How HRUM STUDIO handles personal data on hrumstudio.online. No cookies.",
  alternates: {
    canonical: "https://www.hrumstudio.online/privacy",
    languages: { en: "https://www.hrumstudio.online/privacy", bg: "https://www.hrumstudio.online/bg/privacy" },
  },
};

export default function Page() {
  return <PrivacyPage lang="en" />;
}
