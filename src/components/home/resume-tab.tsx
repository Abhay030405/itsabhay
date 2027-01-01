"use client";

import { useEffect, useState } from "react";

export function ResumeTab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero-intro");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      className="resume-tab mono"
      href="/resume.pdf"
      target="_blank"
      rel="noopener"
      inert={!visible}
    >
      <span aria-hidden="true">$</span> View Resume
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M3 13 13 3M4 3h9v9" />
      </svg>
    </a>
  );
}
