"use client";

import { useState } from "react";

export function ComputerSticker() {
  const [face, setFace] = useState(0);
  return (
    <button
      type="button"
      className="hero-computer"
      aria-label="Change the computer’s expression"
      onClick={() => setFace((n) => (n + 1) % 3)}
    >
      <svg aria-hidden="true" viewBox="0 0 360 350" fill="none" stroke="#121212" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path fill="#ffd23f" d="m49 27 7 25 24 8-24 7-7 25-8-25-24-7 24-8Z" />
        <path stroke="#2f47d9" strokeWidth="7" d="m251 36 8-20m11 34 22-17m-5 34 24-4" />
        <path d="M276 199c107-34 61 60 34 75q-20 11-2 26" />
        <g transform="rotate(7 180 172)">
          <path fill="#121212" d="M65 118q0-17 20-23l48-24 150 4q18 1 18 22v144l-52 38H81q-16 0-16-16Z" />
          <path fill="#ff7ab6" d="M60 111q0-17 20-23l48-24h149q18 0 18 22v138q0 12-12 19l-43 26H79Z" />
          <path fill="#ffb9d9" d="m70 94 56-29h154l-51 29Z" />
          <path d="m238 96 50-27m-22 81 15-9m-15 24 15-9m-15 24 15-9" />
          <rect x="57" y="92" width="193" height="178" rx="20" fill="#fff5da" />
          <rect x="75" y="110" width="156" height="114" rx="22" fill="#121212" />
          <rect x="81" y="116" width="150" height="108" rx="20" fill="#7ce0b3" />
          <path stroke="#fff" d="M94 144q0-15 15-15m8 0h4" />
          <g strokeWidth="8">
            {face === 0 && <path className="hero-eyes" d="M131 152v14m48-14v14" />}
            {face === 1 && <path d="m119 151 16 9-16 8m60-16v14" />}
            {face === 2 && <path d="m118 164 10-11 10 11m32 0 10-11 10 11" />}
            <path d="M135 184q20 22 40 0" />
            <path stroke="#ff7ab6" d="M110 178h8m74 0h8" />
          </g>
          <circle cx="87" cy="246" r="7" fill="#ffd23f" />
          <path strokeWidth="8" d="M169 245h55" />
        </g>
        <path fill="#121212" d="m37 302 26-30 162 18 5 28-21 19-173-21Z" />
        <path fill="#fff5da" d="m36 302 26-30 166 19-20 31Z" />
        <path strokeDasharray="6 9" d="m70 284 136 16M60 295l35 4m69 8 31 4" />
        <path d="m106 300 48 6" />
        <path fill="#ff7ab6" d="M283 307q10-33 38-18 19 10 1 36-9 12-32 2-13-5-7-20Z" />
        <path d="m287 299 40 13m-18-7 7-18" />
        <path fill="#ffd23f" d="m309 172 8 26 26 8-26 8-8 26-8-26-26-8 26-8Z" />
        <path fill="#ff7ab6" d="m34 189 5 16 16 5-16 5-5 16-5-16-16-5 16-5Z" />
      </svg>
    </button>
  );
}
