import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { IntroScreen } from "@/components/IntroScreen";
import { ADOBE_FONTS_KIT_URL, WORDMARK_TEXT } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: WORDMARK_TEXT,
  description: "Graphic designer. Branding, web and UX/UI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{".intro-screen{display:none}"}</style>
        </noscript>
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href={ADOBE_FONTS_KIT_URL} />
      </head>
      <body>
        <IntroScreen />
        {children}
        <Footer />
      </body>
    </html>
  );
}
