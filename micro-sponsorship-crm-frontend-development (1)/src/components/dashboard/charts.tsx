import { useId } from "react";

type Pt = [number, number];

function smoothPath(points: Pt[]): string {
  if (points.length < 2) return "";
  const d: string[] = [`M ${points[0][0]},${points[0][1]}`];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
    d.push(`C ${cp1x.toFixed(2)},${cp1y.toFixed(2)} ${cp2x.toFixed(2)},${cp2y.toFixed(2)} ${p2[0]},${p2[1]}`);
  }
  return d.join(" ");
}

export function AreaChart({
  data,
  labels,
  height = 240,
  className,
}: {
  data: number[];
  labels?: string[];
  height?: number;
  className?: string;
}) {
  const id = useId();
  const w = 600;
  const h = height;
  const padX = 8;
  const padY = 16;
  const max = Math.max(...data) * 1.08;
  const min = Math.min(...data) * 0.9;

  const pts: Pt[] = data.map((v, i) => [
    padX + (i / (data.length - 1)) * (w - padX * 2),
    padY + (1 - (v - min) / (max - min)) * (h - padY * 2),
  ]);
  const line = smoothPath(pts);
  const area = `${line} L ${pts[pts.length - 1][0]},${h} L ${pts[0][0]},${h} Z`;

  const labelIdx = labels ? labels.length - 1 : 0;

  return (
    <div className={className}>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" preserveAspectRatio="none" style={{ height }}>
        <defs>
          <linearGradient id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#8b5cf6" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`stroke-${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="55%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1={padX} x2={w - padX} y1={h * g} y2={h * g} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        ))}

        <path d={area} fill={`url(#fill-${id})`} />
        <path d={line} fill="none" stroke={`url(#stroke-${id})`} strokeWidth="2.5" strokeLinecap="round" />

        <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="4" fill="#22d3ee" />
        <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="9" fill="#22d3ee" opacity="0.25" />
      </svg>
      {labels && (
        <div className="mt-2 flex justify-between text-[11px] font-medium text-white/35">
          {labels.map((l, i) => (
            <span key={i} className={i === labelIdx ? "text-white/70" : ""}>
              {l}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function Bars({
  data,
  className,
}: {
  data: { label: string; value: number }[];
  className?: string;
}) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className={cn("flex items-end gap-2 sm:gap-3", className)}>
      {data.map((d) => (
        <div key={d.label} className="group flex flex-1 flex-col items-center gap-2">
          <div className="flex h-32 w-full items-end justify-center">
            <div
              className="w-full max-w-[34px] rounded-t-md bg-gradient-to-t from-violet-600/70 to-cyan-400/80 transition-all duration-300 group-hover:from-violet-500 group-hover:to-cyan-300"
              style={{ height: `${(d.value / max) * 100}%` }}
            />
          </div>
          <span className="text-[10px] font-medium text-white/40">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Donut({
  data,
  size = 150,
  className,
}: {
  data: { label: string; value: number; color: string }[];
  size?: number;
  className?: string;
}) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const r = 42;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className={cn("flex items-center gap-6", className)}>
      <svg viewBox="0 0 100 100" style={{ width: size, height: size }} className="shrink-0 -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
        {data.map((d) => {
          const len = (d.value / total) * c;
          const el = (
            <circle
              key={d.label}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${len} ${c - len}`}
              strokeDashoffset={-offset}
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <div className="flex flex-col gap-2.5">
        {data.map((d) => (
          <div key={d.label} className="flex items-center gap-2 text-sm">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
            <span className="text-white/60">{d.label}</span>
            <span className="ml-auto font-semibold text-white">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function cn(...args: (string | undefined | false)[]) {
  return args.filter(Boolean).join(" ");
}
