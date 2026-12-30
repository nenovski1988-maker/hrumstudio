// Файл: app/bg/page.js
// Началната страница — българска версия. Съдържанието е обвито в lang="bg" (виж HomePage.js).
import HomePage from "../components/HomePage";

const title = "HRUM STUDIO — софтуер, сайтове и 360° виртуални турове";
const description =
  "Софтуер, сайтове и дигитални продукти по поръчка, както и 360° виртуални турове с AI асистент за хотели, вили, ресторанти, магазини, зали за събития и имоти под наем. София, България.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "https://www.hrumstudio.online/bg",
    languages: {
      en: "https://www.hrumstudio.online",
      bg: "https://www.hrumstudio.online/bg",
    },
  },
  openGraph: {
    title,
    description,
    url: "https://www.hrumstudio.online/bg",
    siteName: "HRUM STUDIO",
    type: "website",
    locale: "bg_BG",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function Page() {
  return <HomePage lang="bg" />;
}
