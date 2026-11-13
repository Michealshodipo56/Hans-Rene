import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display, Source_Serif_4 } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import { ViewportUnit } from "@/components/viewport-unit";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hans & René — Desserts & Treats",
  description:
    "Hans & René is an artisan dessert shop crafting gelato, cakes, pastries, loaves and sweet treats — baked fresh daily with premium ingredients.",
  openGraph: {
    title: "Hans & René — Desserts & Treats",
    description:
      "Artisan gelato, cakes, pastries & treats. Baked fresh daily with premium ingredients.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#472c1b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable} ${sourceSerif.variable}`}>
      <body>
        <ViewportUnit />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
