import { DailyEntry } from '../utils/dataModel';

interface StressMountainProps {
  entries: DailyEntry[]; // chronological, oldest first, up to 7
  width?: number;
  height?: number;
}

const WEEKDAY = ['日', '一', '二', '三', '四', '五', '六'];

export default function StressMountain({ entries, width = 400, height = 160 }: StressMountainProps) {
  const padding = 18;
  const points = entries.map((e, i) => {
    const level = e.stressLevel ?? 0;
    const x = padding + (i / Math.max(1, entries.length - 1)) * (width - padding * 2);
    const y = height - padding - (level / 10) * (height - padding * 2);
    return { x, y, level, date: e.date };
  });

  if (points.length === 0) {
    return (
      <p className="py-8 text-center font-hand text-lg text-ink/45">这一周还没有留下痕迹。</p>
    );
  }

  // Build a smooth path through the points using quadratic midpoint smoothing.
  let d = `M ${points[0].x} ${points[0].y}`;
  if (points.length === 1) {
    d += ` L ${points[0].x + 0.01} ${points[0].y}`;
  }
  for (let i = 0; i < points.length - 1; i++) {
    const cur = points[i];
    const next = points[i + 1];
    const mx = (cur.x + next.x) / 2;
    const my = (cur.y + next.y) / 2;
    d += ` Q ${cur.x} ${cur.y} ${mx} ${my}`;
  }
  if (points.length > 1) {
    d += ` T ${points[points.length - 1].x} ${points[points.length - 1].y}`;
  }

  const areaPath = `${d} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  const maxPoint = points.reduce((a, b) => (b.level > a.level ? b : a), points[0]);
  const minPoint = points.reduce((a, b) => (b.level < a.level ? b : a), points[0]);

  return (
    <svg viewBox={`0 0 ${width} ${height + 22}`} className="w-full">
      <defs>
        <linearGradient id="mountainFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8B5A0" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#B5C9CA" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#mountainFill)" />
      <path d={d} fill="none" stroke="#B07D4B" strokeWidth={2} strokeLinecap="round" />
      {points.map((p) => (
        <circle key={p.date} cx={p.x} cy={p.y} r={2.5} fill="#8a5a30" opacity={0.6} />
      ))}
      {maxPoint.level > 0 && (
        <text x={maxPoint.x} y={maxPoint.y - 12} textAnchor="middle" fontSize="14">
          ☁️
        </text>
      )}
      {minPoint.level < maxPoint.level && (
        <text x={minPoint.x} y={minPoint.y - 10} textAnchor="middle" fontSize="12">
          🌼
        </text>
      )}
      {points.map((p) => {
        const d0 = new Date(p.date);
        return (
          <text
            key={`${p.date}-label`}
            x={p.x}
            y={height + 16}
            textAnchor="middle"
            fontSize="11"
            fill="#2D2A24"
            opacity={0.45}
          >
            {WEEKDAY[d0.getDay()]}
          </text>
        );
      })}
    </svg>
  );
}
