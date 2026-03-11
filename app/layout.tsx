import type { Metadata } from "next";
import { Playfair_Display, Dancing_Script } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
});

const SITE_URL = "https://misheelismine.vercel.app";
const OG_IMAGE = `${SITE_URL}/zurag.png`;

export const metadata: Metadata = {
  title: "Хайрыгаа уучлаарай 🌸",
  description: "Хайрт чамдаа зориулж бичсэн нандин захиа",
  icons: {
    icon: `data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌸</text></svg>`,
  },
  openGraph: {
    title: "Хайрыгаа уучлаарай 🌸",
    description: "Хайрт чамдаа зориулж бичсэн нандин захиа",
    url: SITE_URL,
    siteName: "A Special Letter for Misheel",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Misheel-д зориулсан шүлэг",
      },
    ],
    locale: "mn_MN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Хайрыгаа уучлаарай 🌸",
    description: "Хайрт чамдаа зориулж бичсэн нандин захиа",
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${dancing.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
