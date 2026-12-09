// Файл: app/tours/page.js
// Виртуални 360° турове — английска версия (основна). Българската е в app/bg/tours/page.js.
import ToursPage from "../components/ToursPage";
import { toursMetadata } from "../components/toursContent";

export const metadata = toursMetadata("en");

export default function Page() {
  return <ToursPage lang="en" />;
}
