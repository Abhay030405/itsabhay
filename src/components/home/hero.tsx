import { Win } from "@/components/win";
import { profile } from "@/data/profile";
import { AsciiName } from "./ascii-word";
import { ComputerSticker } from "./computer-sticker";

export function Hero() {
  return (
    <section aria-labelledby="hero-name" className="sec hero-intro">
      <div className="stage enter enter-1">
        <Win
          title={profile.location}
          bar="#2F47D9"
          barText="#fff"
          dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]}
          bodyClassName="hero-body"
        >
          <div className="hero-prompt mono" aria-hidden="true">
            <b className="text-cobalt">abhay@os</b> ~ % whoami <span className="caret" />
          </div>
          <h1 id="hero-name">
            <span className="sr">{profile.name}</span>
            <AsciiName />
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-status">
            <span className="pulse" aria-hidden="true" />
            {profile.statusLong}
          </p>
          <div className="hero-actions">
            <a className="chip" href="#work"><span aria-hidden="true">$</span> View projects</a>
            <a className="chip" href="/resume.pdf" target="_blank" rel="noopener"><span aria-hidden="true">$</span> View resume</a>
            <a className="chip" href="#contact"><span aria-hidden="true">$</span> Contact me</a>
          </div>
          <p className="hero-summary">
            I build AI agents that control devices by voice, test websites, and write code for review.
          </p>
          <ComputerSticker />
        </Win>
      </div>
    </section>
  );
}
