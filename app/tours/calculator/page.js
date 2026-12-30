// Файл: app/tours/calculator/page.js
// Калкулатор за виртуален тур — английска версия. Българската е в app/bg/tours/calculator/page.js.
import TourCalculator from "../../components/TourCalculator";

const URL = "https://www.hrumstudio.online/tours/calculator";

export const metadata = {
  title: { absolute: "Virtual tour price calculator — HRUM STUDIO" },
  description: "Estimate the price of a 360° virtual tour with an AI assistant for your hotel, villa, restaurant, shop, event hall or property in Bulgaria.",
  alternates: {
    canonical: URL,
    languages: { en: URL, bg: "https://www.hrumstudio.online/bg/tours/calculator" },
  },
  openGraph: {
    title: "Virtual tour price calculator — HRUM STUDIO",
    description: "Estimate the price of a 360° virtual tour with an AI assistant.",
    url: URL,
    siteName: "HRUM STUDIO",
    type: "website",
    locale: "en_US",
    images: ["/tihiya-vrah-hero.jpg"],
  },
};

export default function Page() {
  return <TourCalculator lang="en" />;
}
