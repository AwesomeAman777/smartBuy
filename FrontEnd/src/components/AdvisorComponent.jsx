

/**
 * Custom realistic SVG illustration of cream over-ear wireless headphones
 * matching the studio-lit product visual aesthetic.
 */
export default function AdvisorComponent({ className = '' }) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="QuietComfort Wireless Headphones in Cream"
    >
      <defs>
        <linearGradient id="studioBgPred" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EDE6DD" />
          <stop offset="48%" stopColor="#F5EFE8" />
          <stop offset="78%" stopColor="#F2DFD5" />
          <stop offset="100%" stopColor="#E5DCF0" />
        </linearGradient>

        <radialGradient id="floorGlowPred" cx="50%" cy="85%" r="55%">
          <stop offset="0%" stopColor="#F6C8B6" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#E8D8CE" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#EDE6DD" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="bandOuterPred" x1="25%" y1="10%" x2="80%" y2="90%">
          <stop offset="0%" stopColor="#F8F3EC" />
          <stop offset="45%" stopColor="#E6DDD1" />
          <stop offset="85%" stopColor="#CFC3B4" />
          <stop offset="100%" stopColor="#B8AA99" />
        </linearGradient>

        <linearGradient id="bandInnerPred" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D6C9B9" />
          <stop offset="50%" stopColor="#E8DFD3" />
          <stop offset="100%" stopColor="#C5B7A6" />
        </linearGradient>

        <linearGradient id="cupShellPred" x1="20%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#FAF6F0" />
          <stop offset="50%" stopColor="#E7DDD0" />
          <stop offset="100%" stopColor="#C8BA9F" />
        </linearGradient>

        <linearGradient id="cushionGradPred" x1="15%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#DFD4C5" />
          <stop offset="55%" stopColor="#CFC2B1" />
          <stop offset="100%" stopColor="#B6A795" />
        </linearGradient>

        <linearGradient id="innerMeshPred" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B2A391" />
          <stop offset="100%" stopColor="#9A8B7A" />
        </linearGradient>
      </defs>

      <rect width="320" height="320" fill="url(#studioBgPred)" />
      <rect width="320" height="320" fill="url(#floorGlowPred)" />

      <ellipse cx="166" cy="264" rx="76" ry="12" fill="#A49382" opacity="0.28" />

      <g>
        {/* Left/Back Earcup */}
        <g transform="translate(115, 165) rotate(-8)">
          <ellipse
            cx="14"
            cy="24"
            rx="34"
            ry="48"
            fill="url(#cushionGradPred)"
            stroke="#C2B4A3"
            strokeWidth="1"
          />
          <ellipse cx="18" cy="24" rx="18" ry="30" fill="url(#innerMeshPred)" />
          <path
            d="M 10 -24 C -18 -24, -28 2, -28 24 C -28 46, -18 72, 10 72 C 2 72, -14 52, -14 24 C -14 -4, 2 -24, 10 -24 Z"
            fill="url(#cupShellPred)"
          />
        </g>

        {/* Left Yoke */}
        <path
          d="M 104 128 C 102 142, 105 154, 111 166"
          stroke="url(#bandOuterPred)"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Overhead Headband */}
        <path
          d="M 104 132 C 98 76, 134 40, 178 44 C 218 48, 238 86, 226 136"
          stroke="url(#bandOuterPred)"
          strokeWidth="22"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 113 128 C 109 80, 139 50, 177 53 C 210 56, 227 89, 217 132"
          stroke="url(#bandInnerPred)"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 118 74 C 138 48, 174 43, 204 57"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.65"
          fill="none"
        />

        {/* Right Yoke */}
        <path
          d="M 225 133 C 222 146, 216 156, 211 165"
          stroke="url(#bandOuterPred)"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Right/Front Earcup */}
        <g transform="translate(188, 162) rotate(6)">
          <ellipse
            cx="-4"
            cy="34"
            rx="34"
            ry="50"
            fill="url(#cushionGradPred)"
            stroke="#B9AA98"
            strokeWidth="1"
          />
          <ellipse cx="-12" cy="34" rx="16" ry="28" fill="url(#innerMeshPred)" />
          <ellipse
            cx="12"
            cy="34"
            rx="33"
            ry="49"
            fill="url(#cupShellPred)"
            stroke="#DFD5C7"
            strokeWidth="1.2"
          />
          <path
            d="M 18 -11 C 34 -4, 42 15, 42 34 C 42 53, 34 72, 18 79"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
            fill="none"
          />
        </g>
      </g>
    </svg>
  );
}



