"use client";

// Файл: app/components/SiteFooter.js
// Общ футър за всички страници (слага се в app/layout.js).
// Езикът се определя по адреса: /bg/... → български.
// Данните за администратора (име, адрес, имейл) са на страницата за поверителност,
// към която води връзката тук — app/components/PrivacyPage.js и app/lib/legal.js.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIVACY_URL } from "../lib/legal";

export default function SiteFooter() {
  const path = usePathname() || "/";
  const lang = path === "/bg" || path.startsWith("/bg/") ? "bg" : "en";
  const bg = lang === "bg";

  return (
    <footer>
      <div className="wrap footer-inner" lang={bg ? "bg" : undefined}>
        <span>HRUM STUDIO</span>
        <span>Software · Websites · Digital Products</span>
        <Link href={bg ? "/bg/tours" : "/tours"}>{bg ? "Виртуални турове" : "Virtual tours"}</Link>
        <Link href={PRIVACY_URL[lang]}>{bg ? "Поверителност и правна информация" : "Privacy & legal"}</Link>
      </div>
    </footer>
  );
}
