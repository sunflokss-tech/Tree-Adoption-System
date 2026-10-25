// The site's signature motif: a stat rendered as a tree's growth ring.
// `progress` (0-1) controls how far the ring is drawn, echoing how much
// of a tree's yearly growth the number represents.
export default function RingStat({ value, label, progress = 1, color = "var(--canopy-700)" }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <div className="ring-stat">
      <svg viewBox="0 0 130 130" className="ring-stat__svg">
        <circle cx="65" cy="65" r={radius} className="ring-stat__track" />
        <circle
          cx="65"
          cy="65"
          r={radius}
          stroke={color}
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 65 65)"
          className="ring-stat__progress"
        />
        <circle cx="65" cy="65" r={radius - 16} className="ring-stat__inner" />
      </svg>
      <div className="ring-stat__text">
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}
