import { Responsibilities, CodingProfiles } from "@/components/home/community";
import { Hero } from "@/components/home/hero";
import { ResumeTab } from "@/components/home/resume-tab";
import { Marquee } from "@/components/home/marquee";
import { Work } from "@/components/home/work";
import { Experience } from "@/components/home/experience";
import { About } from "@/components/home/about";
import { Achievements } from "@/components/home/achievements";
import { Contact } from "@/components/home/contact";
import type { Metadata } from "next";
import { profile } from "@/data/profile";
import "@/styles/home.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Structured data: tells search engines this site is the home page of the person Abhay Agarwal. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${profile.url}/#person`,
      name: profile.name,
      givenName: profile.firstName,
      familyName: profile.lastName,
      alternateName: profile.firstName,
      url: profile.url,
      jobTitle: profile.role,
      description: profile.oneLiner,
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      sameAs: profile.sameAs,
    },
    {
      "@type": "WebSite",
      "@id": `${profile.url}/#website`,
      url: profile.url,
      name: `${profile.name} — ${profile.role}`,
      alternateName: ["abhay.si", profile.firstName],
      publisher: { "@id": `${profile.url}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${profile.url}/#profile`,
      url: profile.url,
      name: `${profile.name} — portfolio`,
      mainEntity: { "@id": `${profile.url}/#person` },
    },
  ],
};

/**
 * Home — Option F · Sticker Terminal.
 * Each section renders the desktop design (Main.dc.html) at `lg` and up, and the
 * mobile design (Mobile.dc.html, scoped by `.m`) below it, sharing one piece of state.
 */
export default function Home() {
  return (
    <div style={{ background: "#FFFCF2", color: "#121212", overflowX: "clip" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />
      <ResumeTab />
      <Marquee />
      <About />
      <Experience />
      <Responsibilities />
      <Work />
      <Achievements />
      <CodingProfiles />
      <Contact />
    </div>
  );
}
