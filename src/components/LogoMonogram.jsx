function LogoMonogram({ className = '' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background badge */}
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="8"
        fill="rgb(15, 23, 42)"
        fillOpacity="0.65"
      />
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="8"
        stroke="rgb(206, 250, 254)"
        strokeOpacity="0.15"
        strokeWidth="1"
      />

      {/* Modern AP Monogram */}
      <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" stroke="rgb(206, 250, 254)" opacity="0.9">
        {/* A - geometric triangle form */}
        <path d="M 12 28 L 18 14 L 24 28" fill="none" />
        <line x1="14.4" y1="23" x2="21.6" y2="23" />

        {/* P - clean rounded form */}
        <path d="M 28 28 L 28 14 Q 28 10 32 10 Q 36 10 36 13 Q 36 16 32 16 L 28 16" fill="none" />
        <line x1="28" y1="22" x2="36" y2="22" />

        {/* Connection element - subtle bridge */}
        <circle cx="26" cy="20" r="1.2" fill="rgb(206, 250, 254)" opacity="0.6" />
      </g>
    </svg>
  );
}

export default LogoMonogram;
