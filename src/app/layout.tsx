import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({
  src: "../fonts/fraunces-latin.woff2",
  variable: "--font-display",
  weight: "500 600",
  display: "swap",
});
const sans = localFont({
  src: "../fonts/dm-sans-latin.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hans & René — A little sunshine. A lot of sweetness.",
  description:
    "Handcrafted gelato, cakes and sweet treats. Discover the sweet life with Hans & René, made in Nigeria since 2010.",
  robots: { index: false, follow: false },
  icons: { icon: "/images/logo.webp" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          fetchPriority="high"
          type="image/avif"
          href="/images/shared-gelato-800.avif"
          imageSrcSet="/images/shared-gelato-400.avif 400w, /images/shared-gelato-800.avif 800w"
          imageSizes="(max-width: 767px) 65vw, 480px"
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
