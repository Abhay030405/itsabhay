import { Caveat } from "next/font/google";
import { Reveal } from "@/components/reveal";

const handwriting = Caveat({ subsets: ["latin"], weight: "700" });

function JhansiPostcard() {
  return (
    <div className="postcard-art" aria-hidden="true">
      <div className={handwriting.className}>Greetings from</div>
      <b>Jhansi</b>
      <svg viewBox="0 0 460 330" fill="none" stroke="#201a28" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="288" cy="158" r="124" fill="#ffcf3f" />
        <path d="M5 92h110c-2-12-16-21-29-16-9-36-53-25-56 0C17 73 7 82 5 92Zm323-62h115c-3-12-18-17-28-14-7-18-41-19-50 2-12-5-31-2-37 12Z" fill="#fff9e8" />
        <path d="M122 29q9-6 16 6 3-12 15-11m-62 24q8-5 13 5 3-10 12-9m65-30q8-4 13 5 2-10 12-9" />
        <path fill="#ff9384" d="M-3 167q60-63 162-21l121 14q106-57 183-69v244H-3Z" />
        <path fill="#cf5543" d="M-3 220 100 177l209 22 154-71v208H-3Z" />
        <path d="M221 96V26" />
        <path d="M222 27q17-7 45 3l-21 7 19 9q-27-5-43 2Z" fill="#ff7041" />
        <path fill="#f98b51" d="M153 162V94h13v9h15v-9h13v9h12V80h32v23h13v-9h13v9h13v-9h13v71Z" />
        <path fill="#fff2c2" d="M209 78q-6-12 13-22 19 10 13 22Z" />
        <path d="M203 79h38m-26 2v16m14-16v16" />
        <path fill="#f87c49" d="M53 274V165l97-32 183-6 78 55v95Z" />
        <path fill="#ad4336" d="M258 152l137 47 24 76-153-16Z" />
        <path fill="#ffb55f" d="M120 235v-88l141-29v129Z" />
        <path d="m120 163 141-29m-120 52 16-3m-5 14 14-3m62-36 12-2m-4 11 12-2" />
        <path fill="#321f32" d="M178 230v-37q0-18 17-27 17 6 17 24v42Z" />
        {[62, 120, 265, 350].map((x, i) => (
          <g key={x} transform={`translate(${x} ${[164, 125, 104, 151][i]})`}>
            <path d="M-25 128-21 9h43l6 119Z" fill="#f88c50" />
            <path d="M6 14h16l6 112H7Z" fill="#ce543b" stroke="none" />
            <path d="M-25 19V-4h10V3h10v-7H5v7h10v-7h10v23Z" fill="#ffc36c" />
            <path d="M-22 26h44m-32 10v10M2 36v10m12-10v10M-13 66h11m-5 8H4" />
          </g>
        ))}
        <path fill="#327961" d="M-4 216q30-22 59 5 19-16 50 5 72-42 131-3 62-18 104 14 52-51 124-43v140H-4Z" />
        <path fill="#173f43" d="M-5 288q21-37 60-31 31-27 72 8 69-27 112 10 57-3 78 16 46-50 83-40 32-34 64-21v107H-5Z" />
        <path d="M193 217c-21 25 97 16 60 36s-136 14-138 79h84c-11-43 112-53 80-84-16-16-79-11-77-31" fill="#ffe592" stroke="none" />
        <path d="m17 300 10 9 3-16m44-21 3 8 9-7m238 37 10 9 5-15m62-30 3 11 10-9" stroke="#87dab2" />
      </svg>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="sec about-intro">
      <Reveal>
        <article className="about-postcard">
          <JhansiPostcard />
          <div className="postcard-note">
            <svg className="postcard-stamp" aria-hidden="true" viewBox="0 0 136 86" fill="none" stroke="currentColor" strokeWidth="2">
              <g transform="rotate(9 95 42)">
                <rect x="64" y="7" width="62" height="72" fill="#ffb0cf" strokeDasharray="4 3" />
                <rect x="70" y="13" width="50" height="60" />
                <path d="M76 43 114 27 99 61 93 46Z" fill="#fff9ea" strokeLinejoin="round" />
                <path d="m93 46 21-19" />
              </g>
              {[0, 7, 14].map((y) => <path key={y} d="M2 40q20-10 40 0t40 0" transform={`translate(0 ${y})`} />)}
            </svg>
            <h2 id="about-h">About me</h2>
            <p className={handwriting.className}>Hi, I’m Abhay!</p>
            <p>
              I’m a software engineer from Jhansi, Uttar Pradesh. In 2024, I joined
              <strong> MNNIT Allahabad</strong> for a B.Tech in Electrical Engineering.
            </p>
            <p>
              I completed a software engineering internship at <strong>EmployLabs</strong>,
              where I worked on the backend for a recruiting platform.
            </p>
            <p>
              I’ve also worked on a lot of freelance backend projects. My favorite part
              is designing APIs and figuring out what should happen when a request fails.
            </p>
            <span className={handwriting.className} aria-hidden="true">Abhay</span>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
