import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { Work } from "@/components/home/work";
import { About } from "@/components/home/about";
import { Experience } from "@/components/home/experience";
import { GitHub } from "@/components/home/github";
import { Notes } from "@/components/home/notes";
import { Contact } from "@/components/home/contact";
import "@/styles/home.css";

/**
 * Home — Option F · Sticker Terminal.
 * Each section renders the desktop design (Main.dc.html) at `lg` and up, and the
 * mobile design (Mobile.dc.html, scoped by `.m`) below it, sharing one piece of state.
 */
export default function Home() {
  return (
    <div style={{ background: "#FFFCF2", color: "#121212", overflowX: "clip" }}>
      <Hero />
      <Marquee />
      <Work />
      <About />
      <Experience />
      <GitHub />
      <Notes />
      <Contact />
    </div>
  );
}
