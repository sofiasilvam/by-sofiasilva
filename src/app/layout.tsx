import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { IntroScreen } from "@/components/IntroScreen";
import { ADOBE_FONTS_KIT_URL } from "@/lib/site";
import "./globals.css";

const INTRO_SEEN_SCRIPT =
  'try{if(sessionStorage.getItem("intro-seen")!==null)document.documentElement.dataset.introSeen=""}catch(e){}';

export const metadata: Metadata = {
  title: "by.sofiasilva",
  description: "Graphic designer. Branding, web and UX/UI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SEEN_SCRIPT }} />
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
