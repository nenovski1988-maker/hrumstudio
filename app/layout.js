import "./globals.css";
import { Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import SiteFooter from "./components/SiteFooter";
import AskHrum from "./components/AskHrum";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.hrumstudio.online"),

  title: {
    default: "HRUM STUDIO — Software Developer & Product Builder",
    template: "%s — HRUM STUDIO",
  },

  description:
    "Independent software developer and product builder based in Bulgaria. I build custom software, websites and digital products from idea to working product.",

  keywords: [
    "software developer",
    "software development",
    "custom software",
    "web developer",
    "web development",
    "digital products",
    "SaaS development",
    "Bulgaria",
    "Sofia",
  ],

  authors: [{ name: "HRUM STUDIO" }],
  creator: "HRUM STUDIO",
  publisher: "HRUM STUDIO",

  alternates: {
    canonical: "https://www.hrumstudio.online",
  },

  openGraph: {
    title: "HRUM STUDIO — Software Developer & Product Builder",
    description:
      "I build custom software, websites and digital products from idea to working product.",
    url: "https://www.hrumstudio.online",
    siteName: "HRUM STUDIO",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "HRUM STUDIO — Software Developer & Product Builder",
    description:
      "I build custom software, websites and digital products from idea to working product.",
  },

  robots: {
    index: true,
    follow: true,
  },

  verification: {
    google: "GE4v3c7Ci7iyU6v1UYD-crAhTwJ3LCG-f9fJEL-OX7g",
  },
};

// Скрива черния екран на интрото ОЩЕ ПРЕДИ страницата да се покаже,
// ако интрото вече е гледано в този таб или е включено намалено движение:
// слага клас intro-skip на <html> (CSS: html.intro-skip #hero-intro).
// (?intro в адреса пуска интрото винаги — за тестове)
const introSkipScript = `(function(){try{var f=new URLSearchParams(location.search).has('intro');var s=sessionStorage.getItem('hrum-intro-seen')==='1';var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!f&&(s||r))document.documentElement.classList.add('intro-skip');}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introSkipScript }} />
      </head>
      <body>
        {children}
        <SiteFooter />
        <Analytics />
        <AskHrum />
      </body>
    </html>
  );
}