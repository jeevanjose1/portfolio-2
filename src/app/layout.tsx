import type { ReactNode } from "react";
import localFont from "next/font/local";
import { homeDescription, homeTitle, makeMetadata } from "@/config/seo.config";
import "./globals.css";

const body = localFont({
  src: "./fonts/tiktok-sans.woff2",
  variable: "--type-tiktok",
  weight: "300 900",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/ibm-plex-mono.woff2",
  variable: "--type-ibm",
  weight: "400",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const metadata = makeMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${body.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
