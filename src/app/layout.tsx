import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SkipLink } from "@/components/layout/SkipLink";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { site } from "@/config/site";
import { themes } from "@/config/themes";
import { storeSchema } from "@/lib/schema";
import { themeCss, themeInitScript } from "@/lib/theme";
import "./globals.css";

const display = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], display: "swap" });
const sans = Jost({ variable: "--font-jost", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Fine jewellery in Karol Bagh, New Delhi`, template: `%s | ${site.name}` },
  description: site.description,
  keywords: [...site.seo.keywords],
  openGraph: { title: site.name, description: site.description, url: "/", siteName: site.name, locale: site.locale, type: "website" },
  // A demo should never compete in search results. Set isDemo to false for a real store.
  robots: site.isDemo ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: themes[site.theme].light.bg,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-theme={site.theme} data-mode="light" className={`${display.variable} ${sans.variable} antialiased`} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss(site.theme) }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript(site.theme, site.features.themeSwitcher) }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <DemoBanner />
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
        </MotionProvider>
        <Footer />
        <MobileActionBar />
        <JsonLd data={storeSchema()} />
      </body>
    </html>
  );
}
