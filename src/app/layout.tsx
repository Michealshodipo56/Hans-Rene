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

const socialTitle = "Hans & René | Gelato, Cakes & Sweet Treats";
const socialDescription = "Discover handcrafted gelato, celebration cakes, pastries and sweet treats from Hans & René.";
const socialImage = {
  url: "https://hans-rene.vercel.app/social-preview.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Hans & René: A little sunshine. A lot of sweetness. A gelato cone and a slice of cake.",
};

export const metadata: Metadata = {
  title: "Hans & René — A little sunshine. A lot of sweetness.",
  description:
    "Handcrafted gelato, cakes and sweet treats. Discover the sweet life with Hans & René, made in Nigeria since 2010.",
  robots: { index: false, follow: false },
  icons: { icon: "/images/logo.webp" },
  openGraph: {
    type: "website",
    siteName: "Hans & René",
    url: "https://hans-rene.vercel.app/",
    title: socialTitle,
    description: socialDescription,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [socialImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
