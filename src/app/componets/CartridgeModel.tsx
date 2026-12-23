import styles from "./CartridgeModel.module.css";

export default function CartridgeModel() {
  return (
    <>
        <defs>
          <linearGradient id="toner-shell" x2="0" y2="1">
            <stop stopColor="#475569"/><stop offset=".3" stopColor="#263142"/>
            <stop offset="1" stopColor="#101721"/>
          </linearGradient>
          <linearGradient id="toner-drum" x2="0" y2="1">
            <stop stopColor="#075653"/><stop offset=".22" stopColor="#12b6a7"/>
            <stop offset=".36" stopColor="#afffee"/><stop offset=".53" stopColor="#31d0bb"/>
            <stop offset="1" stopColor="#00645c"/>
          </linearGradient>
          <linearGradient id="toner-metal" x2="0" y2="1">
            <stop stopColor="#617085"/><stop offset=".35" stopColor="#edf3fa"/>
            <stop offset=".6" stopColor="#9caabe"/><stop offset="1" stopColor="#475569"/>
          </linearGradient>
          <radialGradient id="toner-shadow">
            <stop stopColor="#153d35" stopOpacity=".26"/><stop offset="1" stopColor="#153d35" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <g transform="translate(0 30) skewY(-9)">
          <ellipse cx="180" cy="151" rx="154" ry="22" fill="url(#toner-shadow)" className={styles.shadow}/>
          <g className={styles.right}>
            <path fill="#101724" d="M279 61h17l22 16v62h-24l-15-14z"/>
            <path fill="#455568" d="M279 61h17l22 16h-23z"/>
            <path fill="#303d4c" d="M295 77h23v62h-23z"/>
            <rect x="299" y="86" width="15" height="19" rx="2" fill="#065f46"/>
            {[301,305,309].map(x => <rect key={x} x={x} y="90" width="3" height="10" fill="#edbd62"/>)}
            <circle cx="306" cy="122" r="7" fill="#111827" stroke="#637287"/>
            <circle cx="306" cy="122" r="3" fill="#b1bdc9"/>
          </g>
          <g className={styles.base}>
            <path fill="#49596c" d="M61 113h214l23 14H83z"/>
            <path fill="#101925" d="M61 113l22 14v22l-22-17z"/>
            <path fill="url(#toner-shell)" d="M83 125h215v19h-13v5H94v-4H83z"/>
            <path stroke="#8591a1" d="M87 127h207"/>
            {Array.from({length: 17}, (_,i) => <path key={i} stroke="#101827" strokeWidth="3" d={`M${99+i*11} 131v11`}/>)}
          </g>
          <g className={styles.drum}>
            <rect x="57" y="111" width="250" height="5" fill="url(#toner-metal)"/>
            <rect x="78" y="102" width="210" height="23" rx="4" fill="url(#toner-drum)"/>
            <path stroke="#e4fffb" strokeOpacity=".8" d="M85 110h197"/>
            {[76,286].map(x => <rect key={x} x={x} y="101" width="8" height="25" rx="2" fill="url(#toner-shell)"/>)}
            <ellipse cx="75" cy="113" rx="8" ry="12" fill="#dae1e8" stroke="#738399" strokeWidth="3" strokeDasharray="3 1"/>
            <ellipse cx="75" cy="113" rx="4" ry="6" fill="#364152"/>
          </g>
          <g className={styles.blade}>
            <path fill="url(#toner-metal)" d="M75 90h210l8 6v6H83l-8-5z"/>
            <path stroke="#fff" d="M83 96h209"/>
            {[92,280].map(x => <circle key={x} cx={x} cy="94" r="2" fill="#364152"/>)}
          </g>
          <g className={styles.roller}>
            <rect x="56" y="88" width="243" height="5" fill="url(#toner-metal)"/>
            <rect x="71" y="83" width="213" height="14" rx="5" fill="url(#toner-shell)"/>
            <path stroke="#748296" d="M76 86h205"/>
            <ellipse cx="72" cy="90" rx="5" ry="7" fill="#536071"/>
          </g>
          <g className={styles.hopper}>
            <path fill="#17212f" d="M58 62h217l24 17v35H80l-22-16z"/>
            <path fill="#475568" d="M58 62h217l24 17H80z"/>
            <path fill="url(#toner-shell)" d="M80 79h219v35H80z"/>
            <path fill="#111c2c" d="M87 85h202v22H87z"/>
            <path stroke="#8190a2" d="M80 79h218M68 66h199"/>
            {Array.from({length: 16},(_,i) => <path key={i} stroke="#364457" strokeWidth="4" d={`M${94+i*12} 87v17`}/>)}
            <path fill="#1b2735" fillRule="evenodd" d="M124 73V54h91l10 7v12z M137 72h74V61h-74z"/>
            <path fill="#526072" d="M124 54l-6-5h90l7 5z"/>
            <rect x="142" y="84" width="84" height="23" rx="2" fill="#edf2f4"/>
            <rect x="142" y="84" width="9" height="23" fill="#059669"/>
            <text x="157" y="98" fontSize="9" fontWeight="700" fill="#182537">TONER</text>
            <path stroke="#405068" strokeWidth="12" strokeDasharray="1 2 2 1 1 2" d="M194 95h26"/>
          </g>
          <g className={styles.left}>
            <path fill="#131c29" d="M43 62h22l21 17v60H64l-21-17z"/>
            <path fill="#516074" d="M43 62h22l21 17H64z"/>
            <path fill="url(#toner-shell)" d="M64 79h22v60H64z"/>
            <ellipse cx="53" cy="103" rx="14" ry="19" fill="#1e293b" stroke="#596779" strokeWidth="4" strokeDasharray="4 2"/>
            <ellipse cx="53" cy="103" rx="8" ry="11" fill="#111827" stroke="#8391a1"/>
            <ellipse cx="53" cy="103" rx="4" ry="5" fill="#a6b3c2"/>
            {[87,130].map(y => <circle key={y} cx="75" cy={y} r="3" fill="#9caebe"/>)}
          </g>
        </g>
    </>
  );
}
