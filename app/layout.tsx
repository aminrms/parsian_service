import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header, Footer } from "@/components/site-shell";
import { Navigation } from "@/components/navigation";
import { Motion } from "@/components/motion";
import { origin, organizationSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const peyda = localFont({
  src: [
    { path: "./assets/PeydaFaNum-Regular.ttf", weight: "400", style: "normal" },
    { path: "./assets/PeydaFaNum-Bold.ttf", weight: "700", style: "normal" },
    { path: "./assets/PeydaFaNum-Black.ttf", weight: "900", style: "normal" },
  ],
  display: "swap",
  variable: "--font-peyda",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  ...pageMetadata(site.title, site.description, "/"),
  ...(origin && { metadataBase: new URL(origin) }),
  applicationName: site.name,
  title: { default: site.title, template: `%s | ${site.name}` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={peyda.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()).replace(/</g, "\\u003c") }} />
        <a href="#main" className="skip-link">رفتن به محتوای اصلی</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Navigation bottom />
        <Motion />
      </body>
    </html>
  );
}
