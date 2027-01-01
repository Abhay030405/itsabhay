import { Caveat } from "next/font/google";

const handwriting = Caveat({ subsets: ["latin"], weight: "700" });
const flap = "M2 10Q2 2 11 2H469Q478 2 478 10L259 163Q240 176 221 163Z";

export function EnvelopeBack() {
  return (
    <div className="envelope-layer envelope-back" aria-hidden="true">
      <svg viewBox="0 0 480 280">
        <defs>
          <pattern id="mail-lining" width="24" height="24" patternUnits="userSpaceOnUse">
            <rect width="24" height="24" fill="#2f47d9" />
            <path d="m6 2 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="#9babff" />
            <circle cx="18" cy="18" r="1.5" fill="#9babff" />
          </pattern>
          <pattern id="mail-stripes" width="44" height="16" patternUnits="userSpaceOnUse" patternTransform="skewX(-30)">
            <rect width="44" height="16" fill="#fff9e9" />
            <path fill="#2f47d9" d="M0 0h12v16H0Z" />
            <path fill="#ff649f" d="M22 0h12v16H22Z" />
          </pattern>
          <pattern id="mail-dots" width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.9" fill="#b15b15" opacity=".45" />
          </pattern>
        </defs>
        <rect x="2" y="2" width="476" height="276" rx="9" fill="url(#mail-lining)" stroke="currentColor" strokeWidth="4" />
      </svg>
    </div>
  );
}

export function EnvelopeFlap() {
  return (
    <>
      <div className="envelope-layer envelope-lining" aria-hidden="true">
        <div className="flap-face">
          <svg viewBox="0 0 480 280">
            <path d={flap} fill="url(#mail-lining)" stroke="currentColor" strokeWidth="4" />
          </svg>
        </div>
      </div>
      <div className="envelope-layer envelope-flap" aria-hidden="true">
        <div className="flap-face">
          <svg viewBox="0 0 480 280">
            <path d={flap} fill="#ffe896" stroke="currentColor" strokeWidth="4" />
            <path d="m28 15 194 135q18 13 36 0L452 15" stroke="#c38624" strokeDasharray="5 5" strokeWidth="1.5" fill="none" />
            <g transform="rotate(-4 240 58)">
              <text x="240" y="67" textAnchor="middle" className={handwriting.className} fontSize="39" fill="#172577">A little about me</text>
              <path d="M170 79q72-9 140 2-69-3-89 5" stroke="#2f47d9" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export function EnvelopePocket() {
  return (
    <div className="envelope-layer envelope-front" aria-hidden="true">
      <svg viewBox="0 0 480 280" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round">
        <path d="M2 10 240 177 478 10V269Q478 278 469 278H11Q2 278 2 269Z" fill="#ffb635" />
        <path d="M5 20 231 181 5 268ZM475 20 249 181 475 268Z" fill="url(#mail-dots)" stroke="none" />
        <path d="M3 271 221 119Q240 106 259 119L477 271Q475 278 469 278H11Q5 278 3 271Z" fill="#ffd23f" />
        <path d="M26 264H454" strokeWidth="15" stroke="#121212" />
        <path d="M27 264H453" strokeWidth="12" stroke="url(#mail-stripes)" />
        <g transform="rotate(-9 112 214)" strokeWidth="2.5">
          <rect x="64" y="202" width="109" height="34" rx="5" fill="#121212" />
          <rect x="61" y="199" width="109" height="34" rx="5" fill="#2f47d9" />
          <path d="m69 216 24-10-7 20-5-8Z" fill="white" strokeWidth="1.5" />
          <path d="m81 218 12-12" strokeWidth="1.5" />
          <text x="100" y="221" className="mono" fontSize="14" fontWeight="700" letterSpacing="1" fill="white" stroke="none">AIR MAIL</text>
        </g>
        <g transform="translate(331 216) rotate(9) scale(.86) translate(-365 -209)" strokeWidth="1.7" fill="none" stroke="#493053">
          <circle cx="365" cy="209" r="33" />
          <circle cx="365" cy="209" r="29" strokeDasharray="2 2" />
          <path d="M338 202h54m-54 14h54" />
          <path d="M307 207q10-7 22 0m-22 6q10-7 22 0m-22 6q10-7 22 0" />
          <g className="mono" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="1" stroke="none" fill="#493053">
            <text x="365" y="198">JHANSI</text>
            <text x="365" y="213">★ IN ★</text>
            <text x="365" y="227">INDIA</text>
          </g>
        </g>
      </svg>
    </div>
  );
}

export function EnvelopeSeal() {
  return (
    <div className="envelope-layer envelope-badge" aria-hidden="true">
      <svg viewBox="0 0 480 280" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" fill="none">
        <g className="envelope-rays">
          <path d="M9-14-4-36M0-7l-18-8m42-1 6-17" stroke="#2f47d9" strokeWidth="6" />
          <path d="m462-30 7 21 21 7-21 7-7 21-7-21-21-7 21-7Z" fill="#7ce0b3" />
          <path d="m19 228 6 20 20 6-20 6-6 20-6-20-20-6 20-6Z" fill="#ff7ab6" />
          <path d="m458 279 9 19m7-29 16 9m-46 5-1 14" stroke="#2f47d9" strokeWidth="5" />
        </g>
        <g className="envelope-seal">
          <g transform="rotate(-10 240 155)">
            <circle cx="243" cy="159" r="45" fill="#121212" />
            <circle cx="240" cy="155" r="45" fill="#fffdf0" />
            <circle cx="240" cy="155" r="39" fill="#ff80bc" strokeWidth="2.5" />
            <path d="M225 155c-20-12-7-24 0-16 7-8 20 4 0 16Zm30 0c-20-12-7-24 0-16 7-8 20 4 0 16Z" fill="#121212" strokeWidth="1.5" />
            <path d="M219 164q21 29 42 0" strokeWidth="4.5" />
            <path d="m209 160 5-1m52 0 5 1" stroke="#fff5d7" />
          </g>
        </g>
      </svg>
    </div>
  );
}
