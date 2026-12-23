import styles from "./CartridgeModel.module.css";

function Screen() {
  return (
    <g>
      <rect width="145" height="87" rx="6" fill="#111c31" stroke="#536379" strokeWidth="2"/>
      <rect x="5" y="5" width="135" height="74" rx="2" fill="url(#office-screen)"/>
      <path fill="#b0e5ff" d="M5 64Q40 4 87 42T140 21V79H5Z"/>
      <path fill="#397af5" d="M5 72Q33 29 77 55T140 34V79H5Z"/>
      <path fill="#1b49af" d="M5 76Q39 49 79 68T140 50V79H5Z"/>
      <circle cx="72" cy="83" r="1.4" fill="#a6e2ff"/>
    </g>
  );
}

function PrinterBody({ finish = "printer-shell" }: { finish?: string }) {
  return (
    <g>
      <path fill="#65768b" d="M0 0l23-17h149v78l-23 17H0z"/>
      <path fill="#dbe3ee" d="M0 0l23-17h149L149 0z"/>
      <rect width="149" height="78" rx="4" fill={`url(#${finish})`}/>
      <rect x="9" y="8" width="131" height="38" rx="3" fill="#1b283a"/>
      <path fill="#080f1e" d="M17 17h80v20H17z"/>
      <path fill="#72859c" d="M17 37l8-7h72v7z"/>
      <rect x="106" y="15" width="24" height="13" rx="2" fill="#7dd3fc"/>
      <path stroke="#0c4a6e" strokeWidth="2" d="M110 19h13m-13 4h9"/>
      <circle cx="126" cy="36" r="3" fill="#4ade80"/>
      <path stroke="#6c7d93" strokeWidth="2" d="M7 54h135v18H7z"/>
      <path stroke="#334155" strokeWidth="5" d="M54 58h41"/>
      {[0,1,2,3,4].map(i => <path key={i} d={`M154 ${27+i*4}l13-9`} stroke="#344156" strokeWidth="2"/>)}
    </g>
  );
}

function Finish({ id }: { id: string }) {
  return (
    <linearGradient id={id} x2="0.25" y2="1">
      <stop stopColor="#fff"/><stop offset=".55" stopColor="#e2e8f0"/><stop offset="1" stopColor="#afbdcf"/>
    </linearGradient>
  );
}

export function Equipment() {
  return (
    <g>
      <defs>
        <Finish id="printer-shell"/>
        <linearGradient id="office-screen" x2="1" y2="1">
          <stop stopColor="#b6edff"/><stop offset="1" stopColor="#2563eb"/>
        </linearGradient>
      </defs>
      <g className={styles.desktop}>
        <g transform="translate(16 13) skewY(4)">
          <path fill="#6a7a90" d="M64 80h18v27l21 7H41l23-7z"/>
          <path fill="#bbc9db" d="M65 94h14v13H65zM45 111h53l5 3H41z"/>
          <Screen/>
        </g>
      </g>
      <g className={styles.copier}>
        <g transform="translate(225 26) skewY(-5) scale(.72)">
          <path fill="#64748b" d="M0 65h172v74l-23 17H0z"/>
          <rect y="66" width="149" height="90" fill="#dbe3ed"/>
          {[80,115].map(y => <g key={y}>
            <rect x="4" y={y} width="140" height="32" rx="3" fill="#f1f5f9" stroke="#8294a9"/>
            <rect x="53" y={y+2} width="39" height="6" rx="2" fill="#435366"/>
          </g>)}
          <PrinterBody/>
          <path fill="#36475c" d="M0-9l25-17h147v9L148 0H0z"/>
          <path fill="#f8fafc" d="M0-9l25-17h147L148-9z"/>
        </g>
      </g>
      <g className={styles.laptop}>
        <g transform="translate(48 111) skewY(4) scale(.77)">
          <Screen/>
          <path fill="#68788b" d="M0 86h145l-32 28H-32v-6z"/>
          <path fill="#c4d3e3" d="M0 86h145l-32 24H-32z"/>
          {[0,1,2].map(i => <path key={i} d={`M${5-i*6} ${90+i*4}h124`} stroke="#293547" strokeWidth="3" strokeDasharray="7 1"/>)}
          <path fill="#8495aa" d="M42 101h34l-9 7H33z"/>
        </g>
      </g>
      <g className={styles.printer}>
        <g transform="translate(190 146) skewY(-5) scale(.8)">
          <PrinterBody/>
          <path fill="white" stroke="#94a3b8" d="M21 28h72L74 50H2z"/>
          <path stroke="#2563eb" strokeWidth="3" d="M26 33h40"/>
          <path stroke="#94a3b8" strokeWidth="2" d="M22 38h55m-59 5h48"/>
        </g>
      </g>
    </g>
  );
}

export function Maintenance() {
  return (
    <g>
      <defs>
        <Finish id="service-shell"/>
        <linearGradient id="service-roller" x2="0" y2="1">
          <stop stopColor="#132033"/><stop offset=".35" stopColor="#65778e"/><stop offset="1" stopColor="#111827"/>
        </linearGradient>
      </defs>
      <g transform="translate(94 114) skewY(-6)">
        <PrinterBody finish="service-shell"/>
        <path fill="#28344a" d="M10-3l15-11h131L141-3z"/>
        <g className={styles.tray}>
          <path fill="#435069" d="M7 63h135l-24 28H-17v-8z"/>
          <path fill="#8797ab" d="M7 63h135l-24 22H-17z"/>
          <path fill="#fff" d="M18 63h112l-20 18H-2z"/>
          <path fill="url(#service-shell)" d="M-17 83h135v14H-17z"/>
          <path stroke="#475569" strokeWidth="4" d="M29 88h40"/>
        </g>
        <g className={styles.feed}>
          <rect x="1" y="-26" width="161" height="7" rx="3" fill="#9aabbd"/>
          {[16,64,112].map(x => <g key={x}>
            <rect x={x} y="-34" width="34" height="23" rx="5" fill="url(#service-roller)"/>
            <path stroke="#0f172a" strokeWidth="2" d={`M${x+7}-33v20m7-20v20m7-20v20m7-20v20`}/>
          </g>)}
        </g>
        <g className={styles.lid}>
          <path fill="#475569" d="M0-61h149l23-17v14l-23 17H0z"/>
          <path fill="#f8fafc" stroke="#a8b7ca" d="M0-61l23-17h149l-23 17z"/>
          <path fill="#d6deea" d="M0-61h149v10H0z"/>
          <path fill="#8b5cf6" d="M110-58h29v4h-29z"/>
        </g>
      </g>
      <g className={styles.wrench}>
        <g transform="translate(47 112) rotate(15)">
          <path fill="url(#service-shell)" stroke="#546179" strokeWidth="3" d="M-8-41a21 21 0 1 0 16 0v20H-8z"/>
          <path fill="url(#service-shell)" stroke="#546179" strokeWidth="3" d="M-8-3L-12 58a12 12 0 1 0 24 0L8-3z"/>
          <path stroke="#94a3b8" strokeWidth="6" d="M0 5v39"/>
          <circle cy="59" r="6" fill="#475569"/>
        </g>
      </g>
      <g className={styles.driver}>
        <g transform="translate(305 111) rotate(-13)">
          <path fill="#64748b" d="M-4 5v-54l-3-12h14L4-49V5z"/>
          <rect x="-13" y="-3" width="26" height="71" rx="11" fill="#6025a0"/>
          <rect x="-8" y="6" width="10" height="53" rx="5" fill="#b27df7"/>
          <rect x="-16" y="-4" width="32" height="9" rx="3" fill="#37235e"/>
        </g>
      </g>
    </g>
  );
}
