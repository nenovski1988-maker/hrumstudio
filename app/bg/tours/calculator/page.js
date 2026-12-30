// Файл: app/bg/tours/calculator/page.js
// Калкулатор за виртуален тур — българска версия.
import TourCalculator from "../../../components/TourCalculator";

const URL = "https://www.hrumstudio.online/bg/tours/calculator";

export const metadata = {
  title: { absolute: "Калкулатор за виртуален тур — HRUM STUDIO" },
  description: "Изчислете ориентировъчната цена на 360° виртуален тур с AI асистент за вашия хотел, вила, ресторант, магазин, зала или имот.",
  alternates: {
    canonical: URL,
    languages: { en: "https://www.hrumstudio.online/tours/calculator", bg: URL },
  },
  openGraph: {
    title: "Калкулатор за виртуален тур — HRUM STUDIO",
    description: "Изчислете ориентировъчната цена на 360° виртуален тур с AI асистент.",
    url: URL,
    siteName: "HRUM STUDIO",
    type: "website",
    locale: "bg_BG",
    images: ["/tihiya-vrah-hero.jpg"],
  },
};

export default function Page() {
  return <TourCalculator lang="bg" />;
}
