export default function FlowSVG() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <svg viewBox="0 0 800 220" className="w-full h-56">
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>

        {/* Cards (isometric-ish) */}
        <g transform="translate(40,20)">
          <rect x="0" y="40" rx="12" ry="12" width="180" height="100" fill="#fff" stroke="#e5e7eb" />
          <text x="20" y="85" fill="#111827" fontSize="18" fontWeight="700">Discover</text>

          <rect x="260" y="0" rx="12" ry="12" width="180" height="100" fill="#fff" stroke="#e5e7eb" />
          <text x="280" y="45" fill="#111827" fontSize="18" fontWeight="700">Register</text>

          <rect x="520" y="40" rx="12" ry="12" width="180" height="100" fill="#fff" stroke="#e5e7eb" />
          <text x="540" y="85" fill="#111827" fontSize="18" fontWeight="700">Attend &amp; Engage</text>

          {/* Path */}
          <path id="flowPath" d="M90 90 C170 90 260 50 350 50 C440 50 530 90 610 90" fill="none" stroke="url(#g1)" strokeWidth="6" strokeLinecap="round" opacity="0.9" />

          {/* Moving dot along path */}
          <circle r="10" fill="#06b6d4">
            <animateMotion dur="6s" repeatCount="indefinite">
              <mpath xlinkHref="#flowPath" />
            </animateMotion>
          </circle>

          {/* Labels under */}
          <text x="90" y="160" fill="#6b7280" fontSize="12">Find events by interest</text>
          <text x="350" y="160" fill="#6b7280" fontSize="12">Quick registration</text>
          <text x="610" y="160" fill="#6b7280" fontSize="12">Attend & track</text>
        </g>
      </svg>
    </div>
  );
}
