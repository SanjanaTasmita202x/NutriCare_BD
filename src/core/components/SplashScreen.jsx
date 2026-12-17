export default function SplashScreen({ visible, fading, onDismiss }) {
  if (!visible) return null;

  return (
    <div
      id="splash-screen"
      className="splash-container"
      style={{ opacity: fading ? 0 : 1 }}
    >
      {/* Floating decorative botanical elements & background waves */}
      <div className="splash-decorations" aria-hidden="true">
        {/* Top-Right Corner Botanical Twig */}
        <svg className="splash-leaf leaf-top-right" viewBox="0 0 100 100" width="80" height="80">
          <path d="M90,5 Q60,35 45,70" stroke="#79B5A7" strokeWidth="2.2" fill="none" opacity="0.8" />
          <path d="M78,16 C78,16 67,12 60,20 C54,28 66,32 78,16 Z" fill="#287D78" opacity="0.9" />
          <path d="M60,36 C60,36 47,34 45,44 C43,54 57,52 60,36 Z" fill="#164E56" opacity="0.9" />
          <path d="M46,62 C46,62 34,57 35,69 C36,79 48,75 46,62 Z" fill="#39856D" opacity="0.85" />
        </svg>

        {/* Bottom Curved Blush Rose Wave */}
        <div className="splash-bottom-wave">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none" width="100%" height="100%">
            <path
              fill="rgba(244, 182, 196, 0.5)"
              d="M0,200 C300,160 600,210 900,180 C1200,150 1350,190 1440,200 L1440,320 L0,320 Z"
            />
            <path
              fill="rgba(240, 160, 178, 0.35)"
              d="M0,250 C360,210 720,270 1080,220 C1260,195 1380,240 1440,260 L1440,320 L0,320 Z"
            />
            <path
              fill="rgba(201, 217, 232, 0.45)"
              d="M1100,320 C1200,290 1320,295 1440,280 L1440,320 Z"
            />
          </svg>
        </div>
      </div>

      <div className="splash-content">
        {/* 1. Centered Heart Logo with Leaf & Fork */}
        <div className="splash-logo-container">
          <svg
            width="68"
            height="68"
            viewBox="0 0 100 100"
            className="splash-heart-logo"
            role="img"
            aria-label="NutriCare BD Heart Logo"
          >
            <defs>
              <linearGradient id="logoHeartGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#164E56" />
                <stop offset="100%" stopColor="#287D78" />
              </linearGradient>
            </defs>
            <path
              d="M50,88 C50,88 12,62 12,35 C12,18 25,8 38,8 C45,8 48,13 50,16 C52,13 55,8 62,8 C75,8 88,18 88,35 C88,62 50,88 50,88 Z"
              fill="url(#logoHeartGrad)"
            />
            <path
              d="M36,25 C44,27 48,37 46,47 C38,49 28,43 26,35 C25,27 32,24 36,25 Z"
              fill="#FFFFFF"
            />
            <path
              d="M28,41 Q37,35 44,27"
              stroke="url(#logoHeartGrad)"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />
            <g fill="#FFFFFF">
              <path d="M60,25 C57,25 55,28 55,32 L55,41 C55,45 59,48 63,48 L63,64 C63,66 65,68 67,68 C69,68 71,66 71,64 L71,48 C75,48 79,45 79,41 L79,32 C79,28 77,25 74,25 L73,25 L73,37 L70,37 L70,25 L68,25 L68,37 L66,37 L66,25 L64,25 L64,37 L61,37 L61,25 Z" />
            </g>
          </svg>
        </div>

        {/* 2. Brand Wordmark */}
        <h1 className="splash-brand-title">
          <span className="brand-nutricare">NutriCare</span>{' '}
          <span className="brand-bd">BD</span>
        </h1>

        {/* 3. Tagline */}
        <p className="splash-tagline" style={{ color: 'var(--primary-text, #1F2937)' }}>
          Your health, your journey.
        </p>

        {/* 4. Central Healthy Fruit Bowl Illustration */}
        <div className="splash-illustration-container">
          <svg
            viewBox="0 0 300 210"
            width="100%"
            height="auto"
            className="splash-fruit-bowl-svg"
            role="img"
            aria-label="Bowl of fresh healthy fruits"
          >
            <defs>
              <linearGradient id="appleGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F2545B" />
                <stop offset="50%" stopColor="#DE3848" />
                <stop offset="100%" stopColor="#B81D24" />
              </linearGradient>
              <linearGradient id="greenAppleGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#A7D974" />
                <stop offset="60%" stopColor="#80B84E" />
                <stop offset="100%" stopColor="#5E8C33" />
              </linearGradient>
              <linearGradient id="bananaGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF59D" />
                <stop offset="40%" stopColor="#FDD835" />
                <stop offset="85%" stopColor="#F57F17" />
                <stop offset="100%" stopColor="#E65100" />
              </linearGradient>
              <linearGradient id="bananaShade" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FBC02D" />
                <stop offset="70%" stopColor="#F57F17" />
                <stop offset="100%" stopColor="#BF360C" />
              </linearGradient>
              <radialGradient id="grapeGrad" cx="35%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#D2B4DE" />
                <stop offset="30%" stopColor="#9B59B6" />
                <stop offset="70%" stopColor="#6C3483" />
                <stop offset="100%" stopColor="#3C154C" />
              </radialGradient>
              <radialGradient id="grapeGradDeep" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#BB8FCE" />
                <stop offset="35%" stopColor="#7D3C98" />
                <stop offset="75%" stopColor="#512E5F" />
                <stop offset="100%" stopColor="#240A2E" />
              </radialGradient>
              <linearGradient id="bowlGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FCE4EC" />
                <stop offset="50%" stopColor="#F8BBD0" />
                <stop offset="100%" stopColor="#F48FB1" />
              </linearGradient>
              <linearGradient id="berryGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4A6FA5" />
                <stop offset="60%" stopColor="#385888" />
                <stop offset="100%" stopColor="#243B60" />
              </linearGradient>
            </defs>

            <path d="M42,118 C32,105 38,95 50,98 C53,108 48,118 42,118 Z" fill="#9E8C7D" opacity="0.8" />
            <path d="M34,124 C26,114 30,106 40,108 C42,116 38,124 34,124 Z" fill="#B58D8D" opacity="0.75" />
            <path d="M258,118 C268,105 262,95 250,98 C247,108 252,118 258,118 Z" fill="#8EA27E" opacity="0.8" />
            <path d="M266,124 C274,114 270,106 260,108 C258,116 262,124 266,124 Z" fill="#98A88B" opacity="0.75" />

            <path
              d="M196,52 C196,52 191,47 187,49 C183,51 183,55 185,57 L196,67 L207,57 C209,55 209,51 205,49 C201,47 196,52 196,52 Z"
              fill="#F4A6B8"
              opacity="0.85"
            />

            <ellipse cx="150" cy="180" rx="92" ry="12" fill="rgba(196, 115, 126, 0.25)" />

            <g id="fruits">
              <g id="green-apple" transform="translate(118, 48)">
                <path d="M35,25 Q38,10 46,6" stroke="#5D4037" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M38,14 C48,10 52,18 46,24 C40,24 38,18 38,14 Z" fill="#689F38" />
                <path d="M35,28 C48,22 68,32 66,54 C64,72 45,78 35,76 C25,78 6,72 4,54 C2,32 22,22 35,28 Z" fill="url(#greenAppleGrad)" />
                <ellipse cx="25" cy="42" rx="7" ry="14" transform="rotate(-25 25 42)" fill="rgba(255,255,255,0.3)" />
              </g>

              <g id="banana">
                <path
                  d="M136,146 C164,156 198,144 222,118 C238,98 238,72 226,48 L220,47 C214,50 210,72 198,94 C180,122 150,138 132,140 C128,141 129,145 136,146 Z"
                  fill="url(#bananaGrad)"
                />
                <path
                  d="M142,151 C172,157 204,142 225,116 C236,98 236,75 226,48 L223,48 C233,74 232,96 220,115 C198,140 166,151 140,147 Z"
                  fill="url(#bananaShade)"
                  opacity="0.6"
                />
                <path
                  d="M134,142 C168,136 196,116 212,90 C220,78 221,60 219,48"
                  stroke="#D97706"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.5"
                />
                <path
                  d="M140,139 C172,125 196,104 208,78"
                  stroke="rgba(255, 255, 255, 0.55)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
                <path d="M226,48 L221,47 L223,38 C224,35 228,35 229,37 L226,48 Z" fill="#4E342E" />
                <path d="M221,47 C223,43 226,43 226,48" stroke="#7CB342" strokeWidth="2" strokeLinecap="round" fill="none" />
                <circle cx="132" cy="144" r="2.5" fill="#4E342E" opacity="0.75" />
                <circle cx="215" cy="95" r="1.2" fill="#5D4037" opacity="0.55" />
                <circle cx="206" cy="112" r="1.5" fill="#5D4037" opacity="0.5" />
                <circle cx="188" cy="130" r="1.2" fill="#5D4037" opacity="0.45" />
              </g>

              <g id="purple-grapes">
                <path d="M165,82 Q172,90 168,98 M168,90 Q178,94 182,100" stroke="#5D4037" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M165,83 C160,75 149,79 152,87 C158,91 165,83 165,83 Z" fill="#689F38" />

                <circle cx="152" cy="94" r="9" fill="url(#grapeGradDeep)" />
                <ellipse cx="150" cy="92" rx="3" ry="5" fill="rgba(255,255,255,0.35)" transform="rotate(-30 150 92)" />

                <circle cx="170" cy="96" r="9.5" fill="url(#grapeGradDeep)" />
                <ellipse cx="168" cy="94" rx="3.2" ry="5.5" fill="rgba(255,255,255,0.35)" transform="rotate(-30 168 94)" />

                <circle cx="184" cy="104" r="9" fill="url(#grapeGradDeep)" />
                <ellipse cx="182" cy="102" rx="3" ry="5" fill="rgba(255,255,255,0.35)" transform="rotate(-30 182 102)" />

                <circle cx="144" cy="106" r="9.5" fill="url(#grapeGrad)" />
                <ellipse cx="142" cy="103" rx="3.2" ry="5.5" fill="rgba(255,255,255,0.4)" transform="rotate(-30 142 103)" />

                <circle cx="159" cy="106" r="10.5" fill="url(#grapeGrad)" />
                <ellipse cx="156" cy="103" rx="3.5" ry="6" fill="rgba(255,255,255,0.42)" transform="rotate(-30 156 103)" />

                <circle cx="174" cy="110" r="10.5" fill="url(#grapeGrad)" />
                <ellipse cx="171" cy="107" rx="3.5" ry="6" fill="rgba(255,255,255,0.42)" transform="rotate(-30 171 107)" />

                <circle cx="189" cy="116" r="9.5" fill="url(#grapeGrad)" />
                <ellipse cx="187" cy="113" rx="3.2" ry="5.5" fill="rgba(255,255,255,0.4)" transform="rotate(-30 187 113)" />

                <circle cx="148" cy="119" r="10.5" fill="url(#grapeGrad)" />
                <ellipse cx="145" cy="116" rx="3.5" ry="6" fill="rgba(255,255,255,0.45)" transform="rotate(-30 145 116)" />

                <circle cx="164" cy="120" r="11" fill="url(#grapeGrad)" />
                <ellipse cx="161" cy="117" rx="3.8" ry="6.5" fill="rgba(255,255,255,0.48)" transform="rotate(-30 161 117)" />

                <circle cx="179" cy="124" r="10.5" fill="url(#grapeGrad)" />
                <ellipse cx="176" cy="121" rx="3.5" ry="6" fill="rgba(255,255,255,0.45)" transform="rotate(-30 176 121)" />

                <circle cx="193" cy="130" r="9" fill="url(#grapeGrad)" />
                <ellipse cx="191" cy="127" rx="3" ry="5" fill="rgba(255,255,255,0.4)" transform="rotate(-30 191 127)" />

                <circle cx="156" cy="132" r="10" fill="url(#grapeGrad)" />
                <ellipse cx="153" cy="129" rx="3.2" ry="5.5" fill="rgba(255,255,255,0.45)" transform="rotate(-30 153 129)" />

                <circle cx="171" cy="134" r="10.5" fill="url(#grapeGrad)" />
                <ellipse cx="168" cy="131" rx="3.5" ry="6" fill="rgba(255,255,255,0.48)" transform="rotate(-30 168 131)" />

                <circle cx="185" cy="138" r="9.5" fill="url(#grapeGrad)" />
                <ellipse cx="183" cy="135" rx="3.2" ry="5.5" fill="rgba(255,255,255,0.42)" transform="rotate(-30 183 135)" />

                <circle cx="163" cy="144" r="9" fill="url(#grapeGrad)" />
                <ellipse cx="161" cy="141" rx="3" ry="5" fill="rgba(255,255,255,0.45)" transform="rotate(-30 161 141)" />

                <circle cx="176" cy="146" r="8.5" fill="url(#grapeGrad)" />
                <ellipse cx="174" cy="143" rx="2.8" ry="4.8" fill="rgba(255,255,255,0.42)" transform="rotate(-30 174 143)" />
              </g>

              <g id="red-apple" transform="translate(68, 42)">
                <path d="M42,26 Q46,8 55,4" stroke="#5D4037" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                <path d="M45,15 C58,10 64,20 56,26 C48,27 45,20 45,15 Z" fill="#7CB342" />
                <path d="M42,28 C58,20 84,32 82,58 C80,82 56,88 42,86 C28,88 4,82 2,58 C0,32 26,20 42,28 Z" fill="url(#appleGrad)" />
                <path d="M22,38 C32,32 40,34 46,38 C42,44 32,46 22,42 Z" fill="rgba(255,255,255,0.45)" />
                <ellipse cx="20" cy="52" rx="4" ry="10" transform="rotate(-15 20 52)" fill="rgba(255,255,255,0.25)" />
              </g>

              <g id="blueberries">
                <circle cx="120" cy="130" r="12" fill="url(#berryGrad)" />
                <circle cx="118" cy="126" r="3" fill="#1C2D4A" />
                <path d="M116,124 L120,128 M120,124 L116,128" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />

                <circle cx="144" cy="128" r="13" fill="url(#berryGrad)" />
                <circle cx="146" cy="125" r="3" fill="#1C2D4A" />
                <path d="M144,123 L148,127 M148,123 L144,127" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />

                <circle cx="132" cy="138" r="14" fill="url(#berryGrad)" />
                <circle cx="132" cy="134" r="3.5" fill="#1C2D4A" />
                <path d="M129,131 L135,137 M135,131 L129,137" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
                <circle cx="128" cy="132" r="3" fill="rgba(255,255,255,0.3)" />

                <circle cx="152" cy="142" r="11" fill="url(#berryGrad)" />
                <circle cx="154" cy="139" r="2.5" fill="#1C2D4A" />
              </g>
            </g>

            <g id="ceramic-bowl">
              <path
                d="M50,118 C50,165 95,178 150,178 C205,178 250,165 250,118 C250,118 240,132 150,132 C60,132 50,118 50,118 Z"
                fill="url(#bowlGrad)"
              />
              <path
                d="M50,118 C55,132 95,142 150,142 C205,142 245,132 250,118 C245,112 205,106 150,106 C95,106 55,112 50,118 Z"
                fill="none"
                stroke="rgba(192, 128, 129, 0.3)"
                strokeWidth="2"
              />
              <path
                d="M52,119 C80,128 120,133 150,133 C180,133 220,128 248,119"
                stroke="rgba(255,255,255,0.7)"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M125,176 C135,181 165,181 175,176"
                stroke="#79B5A7"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </svg>
        </div>

        {/* 5. Get Started Button */}
        <div className="splash-action-container">
          <button
            id="splash-get-started-btn"
            className="splash-get-started-btn"
            type="button"
            onClick={onDismiss}
          >
            Get Started <span className="btn-arrow">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
