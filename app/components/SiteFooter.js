"use client";

// Файл: app/components/SiteFooter.js
// Общ футър за всички страници (слага се в app/layout.js).
// Езикът се определя по адреса: /bg/... → български.
// Данните за администратора са в app/lib/legal.js.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LEGAL, PRIVACY_URL } from "../lib/legal";

export default function SiteFooter() {
  const path = usePathname() || "/";
  const lang = path === "/bg" || path.startsWith("/bg/") ? "bg" : "en";
  const bg = lang === "bg";

  return (
    <footer>
      <div className="wrap footer-inner">
        <span>HRUM STUDIO</span>
        <span>Software · Websites · Digital Products</span>
        <Link href={bg ? "/bg/tours" : "/tours"}>{bg ? "Виртуални турове" : "Virtual tours"}</Link>
        <span>hrumstudio.online</span>
      </div>
      <div className="wrap footer-inner footer-legal" lang={bg ? "bg" : undefined}>
        <span>
          {LEGAL.name[lang]}, {LEGAL.status[lang]} · {LEGAL.address[lang]} ·{" "}
          <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>
        </span>
        <Link href={PRIVACY_URL[lang]}>{bg ? "Поверителност и бисквитки" : "Privacy & cookies"}</Link>
      </div>
    </footer>
  );
}
