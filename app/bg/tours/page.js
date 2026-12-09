// Файл: app/bg/tours/page.js
// Виртуални 360° турове — българска версия. Съдържанието е обвито в lang="bg" (виж ToursPage.js).
import ToursPage from "../../components/ToursPage";
import { toursMetadata } from "../../components/toursContent";

export const metadata = toursMetadata("bg");

export default function Page() {
  return <ToursPage lang="bg" />;
}
