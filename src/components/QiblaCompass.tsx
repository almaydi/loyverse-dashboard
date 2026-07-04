interface Props {
  direction: number;
}

export function QiblaCompass({ direction }: Props) {
  return (
    <div className="compass-wrapper">
      <svg viewBox="0 0 160 160" className="compass-svg">
        {/* Outer ring */}
        <circle cx="80" cy="80" r="76" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <circle cx="80" cy="80" r="70" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

        {/* Tick marks */}
        {Array.from({ length: 36 }).map((_, i) => {
          const angle = (i * 10 * Math.PI) / 180;
          const isMajor = i % 9 === 0;
          const r1 = isMajor ? 64 : 67;
          const r2 = 70;
          return (
            <line
              key={i}
              x1={80 + r1 * Math.sin(angle)}
              y1={80 - r1 * Math.cos(angle)}
              x2={80 + r2 * Math.sin(angle)}
              y2={80 - r2 * Math.cos(angle)}
              stroke={isMajor ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)"}
              strokeWidth={isMajor ? "1.5" : "1"}
            />
          );
        })}

        {/* Cardinal labels */}
        {[
          { label: "N", angle: 0, x: 80, y: 16 },
          { label: "E", angle: 90, x: 144, y: 84 },
          { label: "S", angle: 180, x: 80, y: 152 },
          { label: "W", angle: 270, x: 16, y: 84 },
        ].map(({ label, x, y }) => (
          <text
            key={label}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="10"
            fontWeight="600"
            fill={label === "N" ? "#e8c86a" : "rgba(255,255,255,0.5)"}
            fontFamily="system-ui, sans-serif"
          >
            {label}
          </text>
        ))}

        {/* Qibla needle */}
        <g transform={`rotate(${direction}, 80, 80)`}>
          {/* Arrow head toward Kaaba */}
          <polygon
            points="80,22 74,58 80,52 86,58"
            fill="#4ade80"
            opacity="0.9"
          />
          {/* Tail */}
          <polygon
            points="80,138 74,102 80,108 86,102"
            fill="rgba(255,255,255,0.25)"
          />
          <line x1="80" y1="55" x2="80" y2="105" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
        </g>

        {/* Center dot */}
        <circle cx="80" cy="80" r="5" fill="#4ade80" />
        <circle cx="80" cy="80" r="3" fill="white" />

        {/* Kaaba symbol */}
        <text x="80" y="79" textAnchor="middle" dominantBaseline="middle" fontSize="5" fill="#1a1a2e">
          🕋
        </text>
      </svg>

      <div className="compass-label">
        <span className="compass-degrees">{direction}°</span>
        <span className="compass-text">اتجاه القبلة</span>
      </div>
    </div>
  );
}
