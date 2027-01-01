"use client";

import { useCopy } from "@/hooks/use-copy";
import { profile } from "@/data/profile";
import { Bar, CopyIcon, Grin } from "./ui";

const shortUrl = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

export function Contact() {
  const { copied, copy } = useCopy();
  const { email, links, statusLong } = profile;

  return (
    <section id="contact" aria-labelledby="contact-h" className="sec contact">
      <div className="contact-card">
        <div className="contact-bar" aria-hidden="true">
          <Bar bg="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} title="~/contact — zsh" />
        </div>
        <span className="tag">{"// 07 — contact"}</span>
        <h2 id="contact-h">
          <span className="contact-short">Let&apos;s talk.</span>
          <span className="contact-long">Got something that needs to ship?</span>
        </h2>
        <p>{statusLong}. Email is the best way to reach me.</p>
        <a className="contact-email" href={`mailto:${email}`}>
          {email}
        </a>
        <div className="contact-actions">
          <button className="btn contact-copy" type="button" onClick={() => copy("contact")}>
            <CopyIcon size={20} />
            <span role="status">{copied === "contact" ? "Copied!" : "Copy email"}</span>
          </button>
          <div className="contact-links">
            <a className="contact-link" href={links.github}>
              <span>GitHub</span>
              <span className="contact-url">{shortUrl(links.github)}</span>
            </a>
            <a className="contact-link" href={links.linkedin}>
              <span>LinkedIn</span>
              <span className="contact-url">{shortUrl(links.linkedin)}</span>
            </a>
          </div>
        </div>
      </div>
      <div className="contact-smiley" aria-hidden="true">
        <Grin size={150} />
      </div>
    </section>
  );
}
