/**
 * The HimiloX emblem (shield + crossed spears), redrawn as vector from the
 * official logo. Geometry lives in emblemParts so the animated hero uses the
 * exact same shapes and proportions.
 */
export const EMBLEM = {
  ringR: 50,
  ringW: 10,
  ticks: [
    [0, -40, 0, -25],
    [0, 25, 0, 40],
    [-40, 0, -25, 0],
    [25, 0, 40, 0],
  ] as const,
  tickW: 6,
  bossR: 10,
  shaftW: 8,
  knock: 1.9,
  // Spear drawn vertically, blade up; rotated ±45° into place.
  blade: "M0,-101 C12,-93 20,-77 13.5,-62 C10.5,-56 5.5,-52 0,-50.5 C-5.5,-52 -10,-57.5 -11.5,-64 C-13.5,-79 -8,-93 0,-101 Z",
  ferrule: { x: -5, y: -52.5, w: 10, h: 5 },
  shaft: { y1: -50, y2: 82 },
  butt: "M0,101 L-11,78 L0,84 L11,78 Z",
};

type Colors = { ink?: string; gold?: string; knock?: string };

export function SpearPath({ ink = "currentColor", gold = "#D3A02A", knock = "#fff", rotate = 45 }: Colors & { rotate?: number }) {
  const e = EMBLEM;
  return (
    <g transform={`rotate(${rotate})`}>
      <rect x={-e.shaftW / 2} y={e.shaft.y1} width={e.shaftW} height={e.shaft.y2 - e.shaft.y1} fill={ink} stroke={knock} strokeWidth={e.knock * 2} paintOrder="stroke" />
      <path d={e.butt} fill={ink} stroke={knock} strokeWidth={e.knock * 1.4} paintOrder="stroke" strokeLinejoin="round" />
      <rect x={e.ferrule.x} y={e.ferrule.y} width={e.ferrule.w} height={e.ferrule.h} rx={1} fill={ink} />
      <path d={e.blade} fill={gold} />
    </g>
  );
}

export function ShieldPath({ ink = "currentColor" }: { ink?: string }) {
  const e = EMBLEM;
  return (
    <g>
      <circle r={e.ringR} fill="none" stroke={ink} strokeWidth={e.ringW} />
      <g stroke={ink} strokeWidth={e.tickW} strokeLinecap="round">
        {e.ticks.map((t, i) => (
          <line key={i} x1={t[0]} y1={t[1]} x2={t[2]} y2={t[3]} />
        ))}
      </g>
    </g>
  );
}

export function BossPath({ gold = "#D3A02A", knock = "#fff" }: { gold?: string; knock?: string }) {
  return <circle r={EMBLEM.bossR} fill={gold} stroke={knock} strokeWidth={EMBLEM.knock * 2} paintOrder="stroke" />;
}

export function Emblem({ className, ink = "currentColor", gold = "#D3A02A", knock = "#F7F4EC", title }: Colors & { className?: string; title?: string }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <ShieldPath ink={ink} />
      <SpearPath ink={ink} gold={gold} knock={knock} rotate={-45} />
      <SpearPath ink={ink} gold={gold} knock={knock} rotate={45} />
      <BossPath gold={gold} knock={knock} />
    </svg>
  );
}
