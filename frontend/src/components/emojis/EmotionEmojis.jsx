export const Angry3DEmoji = ({ size = 150 }) => (
  <svg width={size} height={size} viewBox="0 0 220 220" className="overflow-visible select-none">
    <defs>
      <radialGradient id="angryAura" cx="50%" cy="55%" r="50%">
        <stop offset="0%" stopColor="#ff4d00" stopOpacity="0.65" />
        <stop offset="60%" stopColor="#b91c1c" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="volcanicRock" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#574742" />
        <stop offset="45%" stopColor="#2c211f" />
        <stop offset="82%" stopColor="#160f0e" />
        <stop offset="100%" stopColor="#0b0707" />
      </radialGradient>
      <linearGradient id="magmaCrack" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fff7ad" />
        <stop offset="45%" stopColor="#ff8800" />
        <stop offset="100%" stopColor="#e11d48" />
      </linearGradient>
      <linearGradient id="flameOuter" x1="50%" y1="100%" x2="50%" y2="0%">
        <stop offset="0%" stopColor="#dc2626" />
        <stop offset="55%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#fde047" />
      </linearGradient>
      <radialGradient id="angryEyeGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="45%" stopColor="#fde047" />
        <stop offset="85%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
      </radialGradient>
      <filter id="glowIntense" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Ambient Red/Orange Heat Aura */}
    <circle cx="110" cy="122" r="95" fill="url(#angryAura)" className="animate-pulse-glow" />

    {/* Dark Smoke Plumes Behind */}
    <g opacity="0.45" className="animate-float">
      <circle cx="88" cy="36" r="22" fill="#3f3b47" />
      <circle cx="116" cy="26" r="26" fill="#2d2936" />
      <circle cx="136" cy="42" r="19" fill="#474252" />
      <circle cx="72" cy="54" r="17" fill="#2d2936" />
    </g>

    {/* Volumetric Rising Flames */}
    <g className="animate-flame" filter="url(#glowIntense)">
      <path
        d="M52 135 C34 102, 54 68, 70 50 C66 72, 78 78, 84 62 C88 38, 106 20, 112 12 C116 32, 128 45, 134 32 C148 48, 144 74, 152 64 C168 78, 182 108, 165 140 C150 165, 68 165, 52 135 Z"
        fill="url(#flameOuter)"
      />
      <path
        d="M66 136 C56 112, 72 86, 86 72 C86 88, 98 90, 108 66 C114 84, 126 84, 134 72 C148 88, 156 114, 146 138 Z"
        fill="#fef08a"
        opacity="0.8"
      />
    </g>

    {/* 3D Volcanic Rock Sphere */}
    <circle cx="110" cy="125" r="56" fill="url(#volcanicRock)" stroke="#3d231d" strokeWidth="1.5" />

    {/* Jagged Cracked Crust Rim Highlights */}
    <path
      d="M56 112 L48 106 L58 96 L53 86 L67 84 M164 110 L173 102 L162 93 L168 82 L154 81"
      stroke="#ff7b00"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      filter="url(#glowIntense)"
    />

    {/* Glowing Magma Fissures Across the 3D Sphere */}
    <g stroke="url(#magmaCrack)" strokeLinecap="round" fill="none" filter="url(#glowIntense)">
      <path d="M72 85 L86 98 L81 108 L94 114" strokeWidth="3.2" />
      <path d="M148 86 L133 99 L139 110 L126 115" strokeWidth="3.2" />
      <path d="M62 128 L77 132 L85 144 L79 158" strokeWidth="2.8" />
      <path d="M158 128 L142 133 L134 146 L140 160" strokeWidth="2.8" />
      <path d="M110 72 L106 88 L113 98 L109 109" strokeWidth="3" />
      <path d="M96 164 L105 154 L116 155 L123 166" strokeWidth="2.6" />
      <path d="M84 144 L98 140 M134 146 L122 141" strokeWidth="2" />
    </g>

    {/* Fierce Furrowed Volcanic Eyebrows */}
    <path
      d="M74 106 L104 119 L101 124 L71 112 Z"
      fill="#1b1110"
      stroke="#ff9e00"
      strokeWidth="1.4"
    />
    <path
      d="M146 106 L116 119 L119 124 L149 112 Z"
      fill="#1b1110"
      stroke="#ff9e00"
      strokeWidth="1.4"
    />

    {/* Blazing Molten Eyes */}
    <g filter="url(#glowIntense)">
      <path d="M76 115 Q90 129 102 123 Q94 137 78 131 Z" fill="url(#angryEyeGlow)" />
      <path d="M144 115 Q130 129 118 123 Q126 137 142 131 Z" fill="url(#angryEyeGlow)" />
    </g>

    {/* Scowling Lava Mouth */}
    <path
      d="M88 153 Q110 138 132 153 Q110 146 88 153 Z"
      fill="#ffedd5"
      stroke="#ff5500"
      strokeWidth="2.5"
      filter="url(#glowIntense)"
    />
    <path d="M93 151 Q110 142 127 151" stroke="#450a0a" strokeWidth="2.5" fill="none" />

    {/* Floating Embers */}
    <circle cx="48" cy="76" r="2.5" fill="#fde047" className="animate-twinkle" />
    <circle cx="170" cy="72" r="2" fill="#fb923c" className="animate-twinkle" />
    <circle cx="158" cy="46" r="2.5" fill="#fef08a" className="animate-twinkle" />
  </svg>
);

/* ============================================================================
   2. BORED 3D EMOJI — Melted Droopy Face + Half-Lids + Tornado + Bubbles
   ============================================================================ */
export const Bored3DEmoji = ({ size = 150 }) => (
  <svg width={size} height={size} viewBox="0 0 220 220" className="overflow-visible select-none">
    <defs>
      <radialGradient id="boredSkin" cx="38%" cy="30%" r="68%">
        <stop offset="0%" stopColor="#f6d5c3" />
        <stop offset="48%" stopColor="#d8a28c" />
        <stop offset="82%" stopColor="#9c6654" />
        <stop offset="100%" stopColor="#5e3a30" />
      </radialGradient>
      <radialGradient id="eyelidShade" cx="50%" cy="20%" r="80%">
        <stop offset="0%" stopColor="#c58b76" />
        <stop offset="100%" stopColor="#7a4c3e" />
      </radialGradient>
      <radialGradient id="mouthCavity" cx="50%" cy="60%" r="60%">
        <stop offset="0%" stopColor="#7f1d1d" />
        <stop offset="65%" stopColor="#3b0712" />
        <stop offset="100%" stopColor="#1c0208" />
      </radialGradient>
      <radialGradient id="soapBubble" cx="32%" cy="30%" r="68%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
        <stop offset="40%" stopColor="#bae6fd" stopOpacity="0.18" />
        <stop offset="85%" stopColor="#c084fc" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.55" />
      </radialGradient>
    </defs>

    {/* Mini Tornado Vortex Above Head */}
    <g className="animate-tornado" opacity="0.88">
      <ellipse cx="112" cy="24" rx="34" ry="7" fill="none" stroke="#cbd5e1" strokeWidth="2.5" opacity="0.75" />
      <ellipse cx="112" cy="29" rx="27" ry="5.5" fill="none" stroke="#94a3b8" strokeWidth="2.2" />
      <ellipse cx="111" cy="35" rx="20" ry="4.5" fill="none" stroke="#e2e8f0" strokeWidth="2" />
      <ellipse cx="110" cy="41" rx="13" ry="3.5" fill="none" stroke="#94a3b8" strokeWidth="1.8" />
      <ellipse cx="109" cy="47" rx="7" ry="2.2" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
    </g>

    {/* Floating Translucent Bubbles */}
    <circle cx="56" cy="52" r="11" fill="url(#soapBubble)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" className="animate-float" />
    <circle cx="44" cy="86" r="7" fill="url(#soapBubble)" stroke="rgba(255,255,255,0.35)" strokeWidth="0.7" />
    <circle cx="168" cy="64" r="9" fill="url(#soapBubble)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" className="animate-float" />
    <circle cx="174" cy="112" r="6" fill="url(#soapBubble)" />

    {/* Melted / Droopy Organic 3D Head Shape */}
    <path
      d="M110 54 C146 54, 168 82, 165 118 C163 142, 152 162, 134 171 C124 176, 118 184, 108 183 C97 182, 91 174, 80 169 C60 159, 52 138, 54 114 C57 80, 76 54, 110 54 Z"
      fill="url(#boredSkin)"
    />

    {/* Forehead Worry/Fatigue Creases */}
    <path d="M84 72 Q110 68 136 72" stroke="#855344" strokeWidth="2" fill="none" opacity="0.6" strokeLinecap="round" />
    <path d="M90 79 Q110 76 130 79" stroke="#855344" strokeWidth="1.6" fill="none" opacity="0.45" strokeLinecap="round" />

    {/* Drooping Sad/Bored Eyebrows */}
    <path d="M68 96 Q84 85 100 91" stroke="#4a2c24" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    <path d="M152 96 Q136 85 120 91" stroke="#4a2c24" strokeWidth="4.5" fill="none" strokeLinecap="round" />

    {/* Heavy Half-Closed Exhausted Eyes */}
    {/* Left Eye */}
    <g>
      <ellipse cx="85" cy="108" rx="16" ry="13" fill="#e2e8f0" />
      <circle cx="85" cy="111" r="6.5" fill="#526056" />
      <circle cx="85" cy="111" r="3" fill="#0f172a" />
      {/* Heavy drooping upper lid */}
      <path d="M68 107 Q85 113 102 107 C101 95, 70 95, 68 107 Z" fill="url(#eyelidShade)" stroke="#5c382e" strokeWidth="1.2" />
      {/* Under-eye bag */}
      <path d="M71 120 Q85 127 99 120" stroke="#7c4a3c" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </g>

    {/* Right Eye */}
    <g>
      <ellipse cx="135" cy="108" rx="16" ry="13" fill="#e2e8f0" />
      <circle cx="135" cy="111" r="6.5" fill="#526056" />
      <circle cx="135" cy="111" r="3" fill="#0f172a" />
      <path d="M118 107 Q135 113 152 107 C151 95, 120 95, 118 107 Z" fill="url(#eyelidShade)" stroke="#5c382e" strokeWidth="1.2" />
      <path d="M121 120 Q135 127 149 120" stroke="#7c4a3c" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </g>

    {/* Small Droopy Nose */}
    <path d="M105 118 Q110 128 115 118" stroke="#7c4a3c" strokeWidth="2.4" fill="none" strokeLinecap="round" />

    {/* Open Yawning / Groaning Mouth with Teeth & Tongue */}
    <g>
      <path
        d="M80 156 C82 134, 138 134, 140 156 C141 168, 126 164, 110 163 C94 162, 79 168, 80 156 Z"
        fill="url(#mouthCavity)"
        stroke="#7a4638"
        strokeWidth="3.5"
      />
      {/* Upper Teeth */}
      <path d="M90 142 Q110 139 130 142 L127 148 Q110 145 93 148 Z" fill="#f1f5f9" />
      {/* Lolling Tongue */}
      <path d="M94 161 Q108 151 125 161 Q110 167 94 161 Z" fill="#e17076" />
    </g>
  </svg>
);

/* ============================================================================
   3. HAPPY 3D EMOJI — Iridescent Pearl Sphere + Rainbow Star Eyes + Beams
   ============================================================================ */
export const Happy3DEmoji = ({ size = 150 }) => (
  <svg width={size} height={size} viewBox="0 0 220 220" className="overflow-visible select-none">
    <defs>
      <radialGradient id="pearlSphere" cx="36%" cy="28%" r="70%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="32%" stopColor="#fef3c7" />
        <stop offset="68%" stopColor="#fcd34d" />
        <stop offset="92%" stopColor="#d97706" />
        <stop offset="100%" stopColor="#92400e" />
      </radialGradient>
      <linearGradient id="rainbowBeamLeft" x1="100%" y1="50%" x2="0%" y2="25%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="30%" stopColor="#f472b6" stopOpacity="0.65" />
        <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="rainbowBeamRight" x1="0%" y1="50%" x2="100%" y2="25%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="30%" stopColor="#34d399" stopOpacity="0.65" />
        <stop offset="65%" stopColor="#fbbf24" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="prismStar" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="35%" stopColor="#bae6fd" />
        <stop offset="70%" stopColor="#f5d0fe" />
        <stop offset="100%" stopColor="#fef08a" />
      </linearGradient>
      <filter id="happyBloom" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Golden Ambient Radiance */}
    <circle cx="110" cy="112" r="88" fill="#fde047" opacity="0.16" className="animate-pulse-glow" />

    {/* Prismatic Rainbow Light Beams Shooting from Eyes */}
    <polygon points="84,96 8,54 14,94" fill="url(#rainbowBeamLeft)" />
    <polygon points="136,96 212,54 206,94" fill="url(#rainbowBeamRight)" />

    {/* 3D Iridescent Pearl-Gold Sphere */}
    <circle cx="110" cy="114" r="60" fill="url(#pearlSphere)" />
    {/* Glossy Top Rim Highlight */}
    <ellipse cx="94" cy="76" rx="28" ry="12" transform="rotate(-18 94 76)" fill="#ffffff" opacity="0.55" />

    {/* Rosy Cheeks */}
    <ellipse cx="69" cy="120" rx="11" ry="7" fill="#fb7185" opacity="0.45" />
    <ellipse cx="151" cy="120" rx="11" ry="7" fill="#fb7185" opacity="0.45" />

    {/* Prismatic 3D Star Eyes */}
    <g filter="url(#happyBloom)">
      {/* Left Star */}
      <polygon
        points="84,74 90,89 106,90 94,100 98,116 84,107 70,116 74,100 62,90 78,89"
        fill="url(#prismStar)"
        stroke="#ffffff"
        strokeWidth="1.5"
      />
      {/* Right Star */}
      <polygon
        points="136,74 142,89 158,90 146,100 150,116 136,107 122,116 126,100 114,90 130,89"
        fill="url(#prismStar)"
        stroke="#ffffff"
        strokeWidth="1.5"
      />
    </g>

    {/* Wide Joyful Open Smile */}
    <g>
      <path
        d="M78 124 Q110 131 142 124 C140 152, 124 160, 110 160 C96 160, 80 152, 78 124 Z"
        fill="#7f1d1d"
        stroke="#b45309"
        strokeWidth="2"
      />
      {/* Bright White Upper Smile Teeth */}
      <path d="M81 126 Q110 132 139 126 L136 135 Q110 139 84 135 Z" fill="#ffffff" />
      {/* Pink Tongue */}
      <path d="M93 152 Q110 143 127 152 Q110 161 93 152 Z" fill="#fb7185" />
    </g>

    {/* Orbiting Golden Sparkles & 4-Point Stars */}
    <g fill="#fef08a" className="animate-twinkle">
      <path d="M46 44 L49 52 L57 55 L49 58 L46 66 L43 58 L35 55 L43 52 Z" />
      <path d="M174 42 L177 50 L185 53 L177 56 L174 64 L171 56 L163 53 L171 50 Z" />
      <path d="M110 24 L112 31 L119 33 L112 35 L110 42 L108 35 L101 33 L108 31 Z" />
      <path d="M52 162 L54 168 L60 170 L54 172 L52 178 L50 172 L44 170 L50 168 Z" />
      <path d="M168 158 L170 164 L176 166 L170 168 L168 174 L166 168 L160 166 L166 164 Z" />
      <circle cx="68" cy="36" r="2.2" />
      <circle cx="152" cy="34" r="2.5" />
      <circle cx="38" cy="128" r="2" />
      <circle cx="184" cy="124" r="2.2" />
    </g>
  </svg>
);

/* ============================================================================
   4. MOTIVATED 3D EMOJI — Cosmic Energy Fire Vortex + Gears + Lightning
   ============================================================================ */
export const Motivated3DEmoji = ({ size = 150 }) => (
  <svg width={size} height={size} viewBox="0 0 220 220" className="overflow-visible select-none">
    <defs>
      <radialGradient id="cosmicFireCore" cx="50%" cy="62%" r="55%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="28%" stopColor="#fef08a" />
        <stop offset="58%" stopColor="#f97316" />
        <stop offset="85%" stopColor="#b91c1c" />
        <stop offset="100%" stopColor="#450a0a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="swirlFlameGrad" x1="20%" y1="100%" x2="80%" y2="0%">
        <stop offset="0%" stopColor="#991b1b" />
        <stop offset="45%" stopColor="#ea580c" />
        <stop offset="80%" stopColor="#facc15" />
        <stop offset="100%" stopColor="#fef9c3" />
      </linearGradient>
      <filter id="motivatedGlow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="3.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Subtle Constellation / Tech Lines Behind */}
    <g stroke="#93c5fd" strokeWidth="1" opacity="0.35">
      <line x1="36" y1="54" x2="62" y2="42" />
      <line x1="62" y1="42" x2="78" y2="66" />
      <line x1="158" y1="44" x2="184" y2="62" />
      <circle cx="36" cy="54" r="2" fill="#bfdbfe" />
      <circle cx="62" cy="42" r="2.5" fill="#bfdbfe" />
      <circle cx="184" cy="62" r="2" fill="#bfdbfe" />
    </g>

    {/* Outer Sculpted 3D Cosmic Flame Silhouette */}
    <g className="animate-flame" filter="url(#motivatedGlow)">
      <path
        d="M110 18 C134 46, 168 74, 168 122 C168 164, 140 190, 108 190 C74 190, 48 162, 50 120 C52 92, 68 76, 74 58 C78 76, 88 82, 92 64 C96 44, 102 30, 110 18 Z"
        fill="url(#swirlFlameGrad)"
      />
      {/* Secondary Layered Flame Ribbons */}
      <path
        d="M112 42 C136 72, 152 98, 146 134 C140 166, 114 180, 92 174 C68 166, 62 134, 78 108 C88 92, 106 86, 112 42 Z"
        fill="url(#cosmicFireCore)"
      />
    </g>

    {/* Internal Energy Spiral Vortex */}
    <g className="animate-spin-slow" opacity="0.9">
      <path
        d="M110 132 C122 132, 130 122, 126 110 C121 96, 102 94, 92 106 C80 120, 86 144, 106 150 C128 156, 148 138, 144 114"
        fill="none"
        stroke="#fef08a"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M110 132 C100 130, 96 120, 102 114 C109 107, 120 112, 120 122"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </g>

    {/* Floating Tech Gears & Electric Lightning Bolts */}
    {/* Gear Left */}
    <g transform="translate(52, 88)" className="animate-spin-reverse">
      <circle cx="0" cy="0" r="8" fill="none" stroke="#93c5fd" strokeWidth="2.5" strokeDasharray="3 2.5" />
      <circle cx="0" cy="0" r="3.5" fill="none" stroke="#e0f2fe" strokeWidth="1.5" />
    </g>
    {/* Gear Right */}
    <g transform="translate(154, 74)" className="animate-spin-slow">
      <circle cx="0" cy="0" r="7" fill="none" stroke="#fde047" strokeWidth="2.5" strokeDasharray="3 2" />
      <circle cx="0" cy="0" r="3" fill="none" stroke="#ffffff" strokeWidth="1.2" />
    </g>

    {/* Golden Lightning Bolts */}
    <polygon points="174,88 164,104 171,104 166,118 180,100 172,100" fill="#fde047" filter="url(#motivatedGlow)" className="animate-zap" />
    <polygon points="48,128 40,141 46,141 42,152 53,138 47,138" fill="#60a5fa" filter="url(#motivatedGlow)" className="animate-zap" />
  </svg>
);

/* ============================================================================
   5. RELAXED 3D EMOJI — Translucent Soap-Bubble Cloud + Serene Galaxy Face
   ============================================================================ */
export const Relaxed3DEmoji = ({ size = 150 }) => (
  <svg width={size} height={size} viewBox="0 0 220 220" className="overflow-visible select-none">
    <defs>
      <radialGradient id="bubbleGlass" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
        <stop offset="35%" stopColor="#bae6fd" stopOpacity="0.28" />
        <stop offset="72%" stopColor="#c4b5fd" stopOpacity="0.34" />
        <stop offset="92%" stopColor="#67e8f9" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.8" />
      </radialGradient>
      <radialGradient id="cloudPuff" cx="40%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
        <stop offset="55%" stopColor="#cbd5e1" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#64748b" stopOpacity="0.35" />
      </radialGradient>
      <radialGradient id="innerCalmNebula" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.6" />
        <stop offset="55%" stopColor="#818cf8" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Ethereal Wispy Breeze Trails */}
    <path d="M18 112 Q44 104 64 114" stroke="#bae6fd" strokeWidth="3" fill="none" opacity="0.45" strokeLinecap="round" />
    <path d="M156 114 Q178 104 202 112" stroke="#bae6fd" strokeWidth="3" fill="none" opacity="0.45" strokeLinecap="round" />

    {/* Surrounding Fluffy Translucent Bubble-Cloud Puffs */}
    <g className="animate-float">
      <circle cx="64" cy="84" r="24" fill="url(#cloudPuff)" />
      <circle cx="156" cy="84" r="24" fill="url(#cloudPuff)" />
      <circle cx="56" cy="126" r="26" fill="url(#cloudPuff)" />
      <circle cx="164" cy="126" r="26" fill="url(#cloudPuff)" />
      <circle cx="82" cy="158" r="22" fill="url(#cloudPuff)" />
      <circle cx="138" cy="158" r="22" fill="url(#cloudPuff)" />
      <circle cx="110" cy="64" r="26" fill="url(#cloudPuff)" />
    </g>

    {/* Main Translucent 3D Bubble Sphere */}
    <circle cx="110" cy="114" r="56" fill="url(#bubbleGlass)" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />

    {/* Subtle Internal Galaxy Swirl */}
    <circle cx="110" cy="114" r="42" fill="url(#innerCalmNebula)" />
    <ellipse cx="110" cy="114" rx="28" ry="12" transform="rotate(-15 110 114)" fill="none" stroke="#e0f2fe" strokeWidth="1.2" opacity="0.45" />

    {/* Iridescent Specular Bubble Highlights */}
    <path d="M74 82 Q92 66 118 68" stroke="#ffffff" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.75" />
    <ellipse cx="82" cy="86" rx="9" ry="4.5" transform="rotate(-32 82 86)" fill="#ffffff" opacity="0.7" />

    {/* Peaceful Arched Eyebrows */}
    <path d="M76 96 Q88 90 98 96" stroke="#64748b" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.75" />
    <path d="M122 96 Q132 90 144 96" stroke="#64748b" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.75" />

    {/* Closed Serene Sleeping Eyes */}
    <path d="M74 110 Q87 120 100 110" stroke="#475569" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M120 110 Q133 120 146 110" stroke="#475569" strokeWidth="3.5" fill="none" strokeLinecap="round" />

    {/* Gentle Content Smile */}
    <path d="M94 134 Q110 145 126 134" stroke="#475569" strokeWidth="3.5" fill="none" strokeLinecap="round" />
  </svg>
);

/* ============================================================================
   6. ROMANTIC 3D EMOJI — Faceted Crystal Glass Heart + Spiral Galaxy Inside
   ============================================================================ */
export const Romantic3DEmoji = ({ size = 150 }) => (
  <svg width={size} height={size} viewBox="0 0 220 220" className="overflow-visible select-none">
    <defs>
      <radialGradient id="crystalHeartBase" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#ffe4e6" stopOpacity="0.9" />
        <stop offset="32%" stopColor="#f472b6" stopOpacity="0.75" />
        <stop offset="68%" stopColor="#9333ea" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#3b0764" stopOpacity="0.95" />
      </radialGradient>
      <radialGradient id="galaxyCenter" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="28%" stopColor="#fef08a" />
        <stop offset="60%" stopColor="#ec4899" stopOpacity="0.75" />
        <stop offset="100%" stopColor="#6b21a8" stopOpacity="0" />
      </radialGradient>
      <clipPath id="heartClip">
        <path d="M110 184 C110 184, 34 132, 34 76 C34 46, 58 28, 82 28 C97 28, 106 37, 110 46 C114 37, 123 28, 138 28 C162 28, 186 46, 186 76 C186 132, 110 184, 110 184 Z" />
      </clipPath>
      <filter id="crystalSpark" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Romantic Pink-Violet Glow */}
    <circle cx="110" cy="104" r="85" fill="#ec4899" opacity="0.2" className="animate-pulse-glow" />

    {/* Base Crystal Heart Body */}
    <path
      d="M110 184 C110 184, 34 132, 34 76 C34 46, 58 28, 82 28 C97 28, 106 37, 110 46 C114 37, 123 28, 138 28 C162 28, 186 46, 186 76 C186 132, 110 184, 110 184 Z"
      fill="url(#crystalHeartBase)"
      stroke="rgba(255, 255, 255, 0.75)"
      strokeWidth="2"
    />

    {/* Internal Spiral Galaxy Nebula Clipped Inside Heart */}
    <g clipPath="url(#heartClip)">
      <circle cx="110" cy="96" r="56" fill="url(#galaxyCenter)" />
      <g className="animate-spin-slow">
        <ellipse cx="110" cy="96" rx="52" ry="22" transform="rotate(-24 110 96)" fill="none" stroke="#fbcfe8" strokeWidth="2.5" opacity="0.7" />
        <ellipse cx="110" cy="96" rx="38" ry="15" transform="rotate(-24 110 96)" fill="none" stroke="#fef08a" strokeWidth="2" opacity="0.85" />
        <ellipse cx="110" cy="96" rx="64" ry="28" transform="rotate(-24 110 96)" fill="none" stroke="#c084fc" strokeWidth="1.5" opacity="0.5" />
      </g>

      {/* Diamond/Crystal Facet Lines */}
      <g stroke="#ffffff" strokeWidth="1.1" opacity="0.4">
        <polygon points="110,46 68,52 52,92 110,96" fill="#ffffff" fillOpacity="0.08" />
        <polygon points="110,46 152,52 168,92 110,96" fill="#f472b6" fillOpacity="0.1" />
        <polygon points="52,92 110,96 110,184" fill="#3b0764" fillOpacity="0.18" />
        <polygon points="168,92 110,96 110,184" fill="#e879f9" fillOpacity="0.14" />
        <line x1="34" y1="76" x2="186" y2="76" />
      </g>

      {/* Star Dust Inside Heart */}
      <circle cx="78" cy="70" r="1.8" fill="#ffffff" />
      <circle cx="142" cy="74" r="2" fill="#fef08a" />
      <circle cx="96" cy="134" r="1.6" fill="#ffffff" />
      <circle cx="128" cy="126" r="1.8" fill="#fbcfe8" />
    </g>

    {/* Glossy Top-Left Glass Reflection */}
    <path d="M52 64 C52 46, 68 38, 84 40" stroke="#ffffff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.85" />

    {/* Bright Lens Flare Starbursts */}
    <g filter="url(#crystalSpark)" className="animate-twinkle">
      <path d="M164 56 L168 68 L180 72 L168 76 L164 88 L160 76 L148 72 L160 68 Z" fill="#ffffff" />
      <path d="M62 126 L65 134 L73 137 L65 140 L62 148 L59 140 L51 137 L59 134 Z" fill="#fef08a" />
    </g>
  </svg>
);

/* ============================================================================
   7. SAD 3D EMOJI — Cold Slate-Blue Stone Sphere + Waterfall Tears + Mist
   ============================================================================ */
export const Sad3DEmoji = ({ size = 150 }) => (
  <svg width={size} height={size} viewBox="0 0 220 220" className="overflow-visible select-none">
    <defs>
      <radialGradient id="sadStoneSphere" cx="38%" cy="30%" r="68%">
        <stop offset="0%" stopColor="#94a3b8" />
        <stop offset="45%" stopColor="#475569" />
        <stop offset="82%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0f172a" />
      </radialGradient>
      <linearGradient id="waterfallGrad" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.92" />
        <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.15" />
      </linearGradient>
      <radialGradient id="mistCloud" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Cold Misty Halo Around Sphere */}
    <circle cx="110" cy="108" r="88" fill="url(#mistCloud)" />

    {/* 3D Weathered Moon/Stone Sphere */}
    <circle cx="110" cy="110" r="60" fill="url(#sadStoneSphere)" stroke="#64748b" strokeWidth="1" />

    {/* Subtle Stone Texture Craters */}
    <circle cx="74" cy="76" r="6" fill="#334155" opacity="0.45" />
    <circle cx="146" cy="82" r="8" fill="#1e293b" opacity="0.5" />
    <circle cx="148" cy="128" r="5" fill="#0f172a" opacity="0.4" />
    <circle cx="68" cy="124" r="4.5" fill="#334155" opacity="0.45" />

    {/* Deeply Furrowed Sorrowful Eyebrows */}
    <path d="M68 94 Q84 86 98 76" stroke="#1e293b" strokeWidth="5.5" fill="none" strokeLinecap="round" />
    <path d="M152 94 Q136 86 122 76" stroke="#1e293b" strokeWidth="5.5" fill="none" strokeLinecap="round" />

    {/* Glistening Teary Eyes */}
    {/* Left Eye */}
    <g>
      <ellipse cx="85" cy="104" rx="15" ry="13" fill="#0f172a" />
      <circle cx="86" cy="104" r="8" fill="#38bdf8" opacity="0.35" />
      <circle cx="81" cy="99" r="3.5" fill="#ffffff" />
      <circle cx="91" cy="107" r="1.8" fill="#bae6fd" />
    </g>
    {/* Right Eye */}
    <g>
      <ellipse cx="135" cy="104" rx="15" ry="13" fill="#0f172a" />
      <circle cx="134" cy="104" r="8" fill="#38bdf8" opacity="0.35" />
      <circle cx="130" cy="99" r="3.5" fill="#ffffff" />
      <circle cx="140" cy="107" r="1.8" fill="#bae6fd" />
    </g>

    {/* Trembling Downturned Frown */}
    <path d="M88 144 Q110 127 132 144" stroke="#0f172a" strokeWidth="5.5" fill="none" strokeLinecap="round" />
    <path d="M98 151 Q110 146 122 151" stroke="#334155" strokeWidth="2.5" fill="none" strokeLinecap="round" />

    {/* Cascading Waterfall Tears with Shimmering Flow Lines */}
    <g>
      {/* Left Waterfall Stream */}
      <path d="M74 114 C68 140, 62 168, 60 194 L88 194 C86 168, 88 140, 92 115 Z" fill="url(#waterfallGrad)" />
      <path d="M78 118 Q73 154 71 190" stroke="#ffffff" strokeWidth="2" fill="none" className="animate-tear-flow" />
      <path d="M84 120 Q81 154 81 190" stroke="#bae6fd" strokeWidth="1.5" fill="none" className="animate-tear-flow" />

      {/* Right Waterfall Stream */}
      <path d="M128 115 C132 140, 134 168, 132 194 L160 194 C158 168, 152 140, 146 114 Z" fill="url(#waterfallGrad)" />
      <path d="M142 118 Q147 154 149 190" stroke="#ffffff" strokeWidth="2" fill="none" className="animate-tear-flow" />
      <path d="M136 120 Q139 154 139 190" stroke="#bae6fd" strokeWidth="1.5" fill="none" className="animate-tear-flow" />
    </g>

    {/* Mist Splash at Base of Tears */}
    <ellipse cx="74" cy="193" rx="22" ry="7" fill="#e0f2fe" opacity="0.45" />
    <ellipse cx="146" cy="193" rx="22" ry="7" fill="#e0f2fe" opacity="0.45" />
  </svg>
);

/* ============================================================================
   8. STRESSED 3D EMOJI — Electrified Chaos Sphere + Bulging Eyes + Vortex
   ============================================================================ */
export const Stressed3DEmoji = ({ size = 150 }) => (
  <svg width={size} height={size} viewBox="0 0 220 220" className="overflow-visible select-none">
    <defs>
      <radialGradient id="stressedHead" cx="50%" cy="48%" r="55%">
        <stop offset="0%" stopColor="#fed7aa" />
        <stop offset="48%" stopColor="#fb923c" />
        <stop offset="78%" stopColor="#4f46e5" />
        <stop offset="100%" stopColor="#1e1b4b" />
      </radialGradient>
      <filter id="electricNeon" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="3.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Radiating Neon Purple / Cyan / Orange Electric Spikes */}
    <g filter="url(#electricNeon)" className="animate-zap" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="54,84 26,68 38,94 14,104 46,116" stroke="#22d3ee" strokeWidth="3" />
      <polyline points="166,84 194,68 182,94 206,104 174,116" stroke="#e879f9" strokeWidth="3" />
      <polyline points="52,136 22,150 42,162 26,182 64,164" stroke="#fb923c" strokeWidth="3" />
      <polyline points="168,136 198,150 178,162 194,182 156,164" stroke="#38bdf8" strokeWidth="3" />
      <polyline points="72,62 52,38 78,48" stroke="#f472b6" strokeWidth="2.5" />
      <polyline points="148,62 168,38 142,48" stroke="#fde047" strokeWidth="2.5" />
    </g>

    {/* Swirling Cosmic Storm Vortex on Top of Head */}
    <g className="animate-tornado">
      <ellipse cx="110" cy="36" rx="44" ry="12" fill="#1e1b4b" stroke="#a855f7" strokeWidth="2.2" />
      <ellipse cx="110" cy="36" rx="32" ry="8" fill="none" stroke="#38bdf8" strokeWidth="1.8" />
      <ellipse cx="110" cy="36" rx="18" ry="4.5" fill="none" stroke="#fde047" strokeWidth="1.6" />
      <circle cx="110" cy="36" r="4" fill="#ffffff" />
    </g>

    {/* Main 3D Overwhelmed Sphere */}
    <circle cx="110" cy="122" r="56" fill="url(#stressedHead)" stroke="#818cf8" strokeWidth="1.5" />

    {/* Cracked Stress Veins on Cheeks */}
    <path d="M62 126 L74 134 L68 146 M158 126 L146 134 L152 146" stroke="#fde047" strokeWidth="1.8" fill="none" filter="url(#electricNeon)" />

    {/* Wide Bulging Bloodshot Eyes */}
    {/* Left Eye */}
    <g>
      <circle cx="87" cy="108" r="19" fill="#ffffff" stroke="#312e81" strokeWidth="2" />
      {/* Bloodshot veins */}
      <path d="M71 103 L77 105 M73 116 L79 113" stroke="#ef4444" strokeWidth="1.2" />
      <circle cx="89" cy="108" r="8" fill="#64748b" />
      <circle cx="89" cy="108" r="4.5" fill="#090d16" />
      <circle cx="86" cy="105" r="2.2" fill="#ffffff" />
    </g>
    {/* Right Eye */}
    <g>
      <circle cx="133" cy="108" r="19" fill="#ffffff" stroke="#312e81" strokeWidth="2" />
      <path d="M149 103 L143 105 M147 116 L141 113" stroke="#ef4444" strokeWidth="1.2" />
      <circle cx="131" cy="108" r="8" fill="#64748b" />
      <circle cx="131" cy="108" r="4.5" fill="#090d16" />
      <circle cx="128" cy="105" r="2.2" fill="#ffffff" />
    </g>

    {/* Raised Anxious Eyebrows */}
    <path d="M68 88 Q84 78 98 86" stroke="#1e1b4b" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M152 88 Q136 78 122 86" stroke="#1e1b4b" strokeWidth="4" fill="none" strokeLinecap="round" />

    {/* Shocked Grimacing Mouth */}
    <path
      d="M84 152 C86 134, 134 134, 136 152 C136 160, 122 156, 110 156 C98 156, 84 160, 84 152 Z"
      fill="#450a0a"
      stroke="#fb7185"
      strokeWidth="2"
    />
    <path d="M94 154 Q110 147 126 154" fill="#f43f5e" />

    {/* Cold Sweat Drops */}
    <path d="M60 92 C54 102, 54 112, 60 112 C66 112, 66 102, 60 92 Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1" />
    <path d="M162 96 C157 104, 157 112, 162 112 C167 112, 167 104, 162 96 Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1" />
  </svg>
);
