import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { ViewTransition } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { BootLoader } from "@/components/boot-loader";
import { profile } from "@/data/profile";
import "./globals.css";

const space = Space_Grotesk({ variable: "--font-space", subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: `${profile.name} — ${profile.role}`, template: `%s — ${profile.name}` },
  description: `${profile.name} is a ${profile.role} based in India. ${profile.statusLong}, including remote work.`,
  applicationName: "abhay.si",
  authors: [{ name: profile.name, url: profile.url }],
  creator: profile.name,
  keywords: [profile.name, profile.firstName, `${profile.firstName} portfolio`, `${profile.name} portfolio`, `${profile.name} ${profile.role}`, `${profile.name} developer`, "abhay.si", profile.role, "AI agents", "LLM", "RAG", "India", "Remote"],
  openGraph: { type: "website", siteName: "abhay.si", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = { themeColor: "#FFFCF2" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${space.variable} ${jetbrains.variable} antialiased is-booting`}>
      <body id="top">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:m-2 focus:rounded-lg focus:bg-sun focus:px-4 focus:py-2">
          Skip to content
        </a>
        <noscript>
          <style>{".boot{display:none!important}html.is-booting{overflow:auto}"}</style>
        </noscript>
        <SmoothScroll />
        <BootLoader />
        <SiteHeader />
        <ViewTransition default="page">
          <main id="main">{children}</main>
        </ViewTransition>
        <SiteFooter />
      </body>
    </html>
  );
}
