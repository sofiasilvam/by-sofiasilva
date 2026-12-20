import type { Metadata } from "next";
import { ADOBE_FONTS_KIT_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: "by.sofiasilva",
  description: "Graphic designer. Branding, web and UX/UI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href={ADOBE_FONTS_KIT_URL} />
      </head>
      <body>{children}</body>
    </html>
  );
}
