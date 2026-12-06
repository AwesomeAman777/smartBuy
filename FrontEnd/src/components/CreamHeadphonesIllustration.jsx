
/**
 * Custom realistic SVG illustration of cream over-ear wireless headphones
 * matching the studio-lit aesthetic in the reference UI.
 */
export default function CreamHeadphonesIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="QuietComfort Wireless Headphones in Cream"
    >
      <defs>
        {/* Warm studio backdrop gradient */}
        <linearGradient id="studioBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EDE6DD" />
          <stop offset="48%" stopColor="#F5EFE8" />
          <stop offset="78%" stopColor="#F2DFD5" />
          <stop offset="100%" stopColor="#E5DCF0" />
        </linearGradient>

        {/* Soft floor glow */}
        <radialGradient id="floorGlow" cx="50%" cy="85%" r="55%">
          <stop offset="0%" stopColor="#F6C8B6" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#E8D8CE" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#EDE6DD" stopOpacity="0" />
        </radialGradient>

        {/* Headband outer shading */}
        <linearGradient id="bandOuter" x1="25%" y1="10%" x2="80%" y2="90%">
          <stop offset="0%" stopColor="#F8F3EC" />
          <stop offset="45%" stopColor="#E6DDD1" />
          <stop offset="85%" stopColor="#CFC3B4" />
          <stop offset="100%" stopColor="#B8AA99" />
        </linearGradient>

        {/* Headband inner cushion */}
        <linearGradient id="bandInner" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D6C9B9" />
          <stop offset="50%" stopColor="#E8DFD3" />
          <stop offset="100%" stopColor="#C5B7A6" />
        </linearGradient>

        {/* Earcup metallic-matte cream shell */}
        <linearGradient id="cupShell" x1="20%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#FAF6F0" />
          <stop offset="50%" stopColor="#E7DDD0" />
          <stop offset="100%" stopColor="#C8BA9F" />
        </linearGradient>

        {/* Ear cushion plush shading */}
        <linearGradient id="cushionGrad" x1="15%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#DFD4C5" />
          <stop offset="55%" stopColor="#CFC2B1" />
          <stop offset="100%" stopColor="#B6A795" />
        </linearGradient>

        {/* Inner acoustic mesh */}
        <linearGradient id="innerMesh" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B2A391" />
          <stop offset="100%" stopColor="#9A8B7A" />
        </linearGradient>

        {/* Contact drop shadow */}
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="9" />
          <feOffset dx="2" dy="12" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.22" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Studio Background */}
      <rect width="320" height="320" fill="url(#studioBg)" />
      <rect width="320" height="320" fill="url(#floorGlow)" />

      {/* Ground contact shadow */}
      <ellipse
        cx="166"
        cy="264"
        rx="76"
        ry="12"
        fill="#A49382"
        opacity="0.28"
      />

      <g filter="url(#softShadow)">
        {/* Back/Left Earcup (partially behind) */}
        <g transform="translate(115, 165) rotate(-8)">
          {/* Cushion */}
          <ellipse
            cx="14"
            cy="24"
            rx="34"
            ry="48"
            fill="url(#cushionGrad)"
            stroke="#C2B4A3"
            strokeWidth="1"
          />
          {/* Inner acoustic well */}
          <ellipse cx="18" cy="24" rx="18" ry="30" fill="url(#innerMesh)" />
          {/* Outer shell rim */}
          <path
            d="M 10 -24 C -18 -24, -28 2, -28 24 C -28 46, -18 72, 10 72 C 2 72, -14 52, -14 24 C -14 -4, 2 -24, 10 -24 Z"
            fill="url(#cupShell)"
          />
        </g>

        {/* Left Yoke Arm */}
        <path
          d="M 104 128 C 102 142, 105 154, 111 166"
          stroke="url(#bandOuter)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 104 128 C 102 142, 105 154, 111 166"
          stroke="#B5A695"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Main Arch Headband */}
        <path
          d="M 104 132 C 98 76, 134 40, 178 44 C 218 48, 238 86, 226 136"
          stroke="url(#bandOuter)"
          strokeWidth="22"
          strokeLinecap="round"
          fill="none"
        />
        {/* Inner Headband Cushion */}
        <path
          d="M 113 128 C 109 80, 139 50, 177 53 C 210 56, 227 89, 217 132"
          stroke="url(#bandInner)"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        {/* Subtle top highlight on headband */}
        <path
          d="M 118 74 C 138 48, 174 43, 204 57"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.65"
          fill="none"
        />

        {/* Right Yoke & Hinge Assembly */}
        <path
          d="M 225 133 C 222 146, 216 156, 211 165"
          stroke="url(#bandOuter)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Metallic hinge accent ring */}
        <rect
          x="216"
          y="128"
          width="16"
          height="5"
          rx="2.5"
          transform="rotate(14 216 128)"
          fill="#C2B3A1"
        />

        {/* Front/Right Earcup */}
        <g transform="translate(188, 162) rotate(6)">
          {/* Plush Ear Cushion (left side of right cup) */}
          <ellipse
            cx="-4"
            cy="34"
            rx="34"
            ry="50"
            fill="url(#cushionGrad)"
            stroke="#B9AA98"
            strokeWidth="1"
          />
          {/* Inner dark-taupe speaker driver recess */}
          <ellipse cx="-12" cy="34" rx="16" ry="28" fill="url(#innerMesh)" />

          {/* Outer Sculpted Cream Cup Shell */}
          <ellipse
            cx="12"
            cy="34"
            rx="33"
            ry="49"
            fill="url(#cupShell)"
            stroke="#DFD5C7"
            strokeWidth="1.2"
          />

          {/* Subtle bevel highlight on outer shell */}
          <path
            d="M 18 -11 C 34 -4, 42 15, 42 34 C 42 53, 34 72, 18 79"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
            fill="none"
          />

          {/* Minimalist Acoustic Vent & Brand Line */}
          <line
            x1="15"
            y1="14"
            x2="15"
            y2="24"
            stroke="#B4A594"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="15" cy="56" r="1.6" fill="#A99A89" />
        </g>
      </g>
    </svg>
  );
}



