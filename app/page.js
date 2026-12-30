// Файл: app/page.js
// Началната страница — английска версия. Българската е в app/bg/page.js.
// Съдържанието е в components/HomePage.js и components/homeContent.js.
import HomePage from "./components/HomePage";

export const metadata = {
  alternates: {
    canonical: "https://www.hrumstudio.online",
    languages: {
      en: "https://www.hrumstudio.online",
      bg: "https://www.hrumstudio.online/bg",
    },
  },
};

export default function Home() {
  return <HomePage lang="en" />;
}
