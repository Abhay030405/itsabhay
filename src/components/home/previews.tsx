import type { ProjectSlug } from "@/data/profile";

const blue = "#314be0";
const pink = "#ff86ba";
const mint = "#85ebbf";
const ink = "#121212";
const cream = "#fffdf2";

function Wave() {
  return [8, 24, 42, 21, 58, 36, 88, 48, 26, 58, 14, 36, 67, 28, 42, 19, 9].map((h, i) => (
    <rect key={i} x={i * 12} y={-h / 2} width="7" height={h} rx="3.5" stroke="none" />
  ));
}

function Phone({ x, y, tilt, label }: { x: number; y: number; tilt: number; label: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt} 46 78)`}>
      <rect x="5" y="6" width="94" height="156" rx="16" fill={ink} />
      <rect width="94" height="156" rx="16" fill={cream} />
      <path d="M34 12h26M35 144h24" />
      <circle cx="47" cy="73" r="33" fill={label === "SOS" ? pink : mint} />
      <text x="47" y="80" textAnchor="middle">{label}</text>
      <path d="M26 124h42" />
    </g>
  );
}

function Scene({ id }: { id: ProjectSlug }) {
  switch (id) {
    case "orbi":
      return (
        <>
          <g transform="rotate(-5 190 170)">
            <path d="m153 223-8 36h-35v12h144v-12h-34l-6-36" fill={cream} />
            <rect x="49" y="73" width="270" height="160" rx="15" fill={ink} />
            <rect x="43" y="67" width="270" height="160" rx="15" fill={cream} />
            <rect x="56" y="80" width="244" height="116" rx="7" fill={blue} />
            <g transform="translate(79 138)" fill={cream}><Wave /></g>
            <circle cx="179" cy="211" r="4" fill={ink} />
          </g>
          <Phone x={266} y={116} tilt={11} label="30%" />
          <g transform="rotate(6 273 70)">
            <path d="M185 22h155q14 0 14 14v32q0 14-14 14h-28v18l-24-18H185q-14 0-14-14V36q0-14 14-14Z" fill={pink} />
            <text x="192" y="60">“Hey Orbi”</text>
          </g>
        </>
      );
    case "moon":
      return (
        <>
          <rect x="80" y="50" width="266" height="202" rx="12" transform="rotate(8 212 150)" fill={blue} />
          <g transform="rotate(-5 210 160)">
            <rect x="59" y="58" width="267" height="199" rx="10" fill={cream} />
            <text x="77" y="93">review.diff</text>
            <path d="M60 109h265" />
            <rect x="78" y="129" width="228" height="40" rx="5" fill={pink} />
            <rect x="78" y="182" width="228" height="40" rx="5" fill={mint} />
            <text x="87" y="156">− oldValue</text><text x="87" y="209">+ newValue</text>
          </g>
          <circle cx="307" cy="228" r="49" fill={mint} />
          <path d="m284 228 16 16 32-35" strokeWidth="10" />
        </>
      );
    case "talnex":
      return (
        <>
          <g transform="rotate(-6 190 160)">
            <rect x="93" y="39" width="207" height="241" rx="10" fill={blue} />
            <rect x="87" y="32" width="207" height="241" rx="10" fill={cream} />
            <text x="109" y="78">Test report</text>
            {[110, 161, 212].map((y) => <g key={y} transform={`translate(112 ${y})`}>
              <rect width="25" height="25" rx="4" fill={mint} /><path d="m6 12 6 6 9-12m20 1h95M41 19h60" />
            </g>)}
          </g>
          <path d="m290 195 66 69" strokeWidth="27" /><path d="m290 195 66 69" stroke={pink} strokeWidth="18" />
          <circle cx="266" cy="161" r="62" fill={pink} /><circle cx="266" cy="161" r="49" fill={cream} />
          <path d="m239 162 19 17 35-39" strokeWidth="10" stroke={blue} />
        </>
      );
    case "vaani":
      return (
        <>
          <rect x="87" y="36" width="250" height="249" rx="26" fill={ink} />
          <rect x="80" y="29" width="250" height="249" rx="26" fill={cream} />
          <circle cx="205" cy="132" r="73" fill="#ffd23f" />
          <path d="M179 111v14m52-14v14m-52 25q26 36 52 0" strokeWidth="9" />
          <g transform="translate(129 241) scale(.8 .48)" fill={blue}><Wave /></g>
          <path d="M251 166h110v53h-71l-23 16v-16h-16Z" fill={mint} />
          <text x="265" y="199">EN / HI</text>
        </>
      );
    case "talkative":
      return (
        <>
          {[0, 1, 2].map((n) => <g key={n} transform={`rotate(${n * 13 - 17} 210 250)`}>
            <rect x="119" y="42" width="177" height="218" rx="7" fill={[pink, mint, cream][n]} />
            <path d="M145 123h125m-125 25h125m-125 25h74" />
            <text x="143" y="91">Sources</text>
          </g>)}
          <rect x="164" y="193" width="193" height="61" rx="14" fill={blue} />
          <text x="181" y="231" fill="white">Cited [1] [2]</text>
        </>
      );
    case "autonomail":
      return (
        <g transform="rotate(-6 210 160)">
          <rect x="69" y="88" width="288" height="170" rx="12" fill={ink} />
          <rect x="61" y="80" width="288" height="170" rx="12" fill="#ffd23f" />
          <path d="m66 246 139-97 139 97" />
          <path d="M64 85 191 182Q205 192 219 182L346 85Z" fill={cream} />
          <rect x="106" y="39" width="202" height="62" rx="28" fill={mint} />
          <text x="135" y="77">Approved</text><path d="m251 69 9 9 18-20" />
          <path d="m279 193 75 30-31 10 17 32-20 10-16-31-21 21Z" fill="white" />
        </g>
      );
    case "wayfarer":
      return (
        <>
          <path d="m46 174 157-90 167 88v47l-156 80-168-83Z" fill={blue} />
          <path d="m46 174 157-90 167 88-156 82Z" fill={cream} />
          <path d="M46 174V92l157-79 167 84v75L203 84Z" fill="#ffdc70" />
          <path d="M203 13v71m-70 43V80l66 37v45Zm139-4V72l-38 19v52Z" fill={pink} />
          <path d="m136 193 71 34 85-47-44-23" strokeDasharray="8 9" strokeWidth="7" stroke={blue} />
          <path d="M271 103a37 37 0 1 1 74 0q0 27-37 70-37-43-37-70Z" fill={pink} />
          <circle cx="308" cy="103" r="14" fill={cream} />
        </>
      );
    case "leyline":
      return (
        <>
          <path d="M78 126q75 204 237 14" stroke={blue} strokeDasharray="7 12" strokeWidth="8" />
          <Phone x={43} y={67} tilt={-12} label="SOS" />
          <Phone x={165} y={133} tilt={1} label="SOS" />
          <Phone x={283} y={56} tilt={13} label="SOS" />
          <path d="M159 62q45-41 90 0m-73 17q27-25 56 0m-36 19q9-7 17 0" strokeWidth="8" />
        </>
      );
    case "bimaaudit":
      return (
        <g transform="rotate(-6 200 160)">
          <rect x="98" y="43" width="214" height="242" rx="14" fill={ink} />
          <rect x="90" y="35" width="214" height="242" rx="14" fill={cream} />
          <path d="M120 73h28m-14-14v28" stroke={blue} strokeWidth="10" />
          <text x="169" y="81">CLAIM</text>
          <path d="M118 110h156m-156 28h54m-54 26h40m-40 26h65" />
          <rect x="115" y="211" width="126" height="42" rx="7" fill="#ffd23f" />
          <text x="131" y="240">₹6,750</text>
          <path d="m294 197 53 66" strokeWidth="23" />
          <path d="m294 197 53 66" stroke={blue} strokeWidth="14" />
          <circle cx="257" cy="157" r="61" fill={pink} />
          <circle cx="257" cy="157" r="49" fill={cream} />
          <path d="m232 156 17 17 33-36" stroke={blue} strokeWidth="10" />
        </g>
      );
    case "deskaway":
      return (
        <>
          <rect x="76" y="57" width="271" height="179" rx="11" fill={blue} />
          <rect x="90" y="71" width="243" height="151" rx="4" fill={cream} />
          <path d="M49 236h323l-16 21H65Z" fill={ink} />
          <text x="118" y="117">Run task?</text>
          <rect x="118" y="143" width="111" height="42" rx="7" fill={mint} />
          <text x="132" y="171">Allow</text>
          <Phone x={257} y={121} tilt={10} label="OK" />
        </>
      );
  }
}

export function ProjectArt({ id }: { id: ProjectSlug }) {
  return (
    <div className="project-art" aria-hidden="true">
      <svg viewBox="0 0 420 320" stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="m54 26 7 21 20 6-20 7-7 21-7-21-21-7 21-6Z" fill={cream} />
        <path d="m373 240 5 14 15 5-15 5-5 15-5-15-14-5 14-5Z" fill={cream} />
        <path d="m45 259-20 6m31 8-13 16m319-244 13-18m-1 29 22-7" strokeWidth="6" />
        <Scene id={id} />
      </svg>
    </div>
  );
}
