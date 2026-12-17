import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Shared frame                                                        */
/* ------------------------------------------------------------------ */
export function Figure({ title, caption, children }: { title: string; caption?: string; children: ReactNode }) {
  return (
    <figure
      className="rounded-2xl p-5 md:p-7 relative overflow-hidden"
      style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-strong)", boxShadow: "var(--shadow-lg)" }}
    >
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <p className="relative text-[10px] font-bold uppercase tracking-widest mb-4" style={{ color: "var(--gold)" }}>
        {title}
      </p>
      <div className="relative">{children}</div>
      {caption && (
        <figcaption className="relative text-[12px] mt-4" style={{ color: "var(--text-faint)" }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Party flow: who does what, in order                                 */
/* ------------------------------------------------------------------ */
type Node = { id: string; label: string; sub?: string; x: number; y: number; accent?: boolean };
type Edge = { from: string; to: string; n: number; bend?: number };

const R = 50;

export function PartyFlow({
  title,
  nodes,
  edges,
  legend,
}: {
  title: string;
  nodes: Node[];
  edges: Edge[];
  legend: { n: number; text: string }[];
}) {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <Figure title={title}>
      <svg viewBox="0 0 680 330" className="w-full h-auto" role="img" aria-label={title}>
        <defs>
          <marker id="pf-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#C4B5FD" />
          </marker>
          <radialGradient id="pf-node" cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#3A6B4E" />
            <stop offset="100%" stopColor="#1A3525" />
          </radialGradient>
          <radialGradient id="pf-node-accent" cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#9F7BF8" />
            <stop offset="100%" stopColor="#5B21B6" />
          </radialGradient>
        </defs>

        {edges.map((e) => {
          const a = byId[e.from];
          const b = byId[e.to];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy);
          const ux = dx / len;
          const uy = dy / len;
          const px = -uy * (e.bend ?? 0);
          const py = ux * (e.bend ?? 0);
          const x1 = a.x + ux * (R + 4) + px;
          const y1 = a.y + uy * (R + 4) + py;
          const x2 = b.x - ux * (R + 10) + px;
          const y2 = b.y - uy * (R + 10) + py;
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          return (
            <g key={`${e.from}-${e.to}-${e.n}`}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C4B5FD" strokeWidth="2" strokeDasharray="1 0" markerEnd="url(#pf-arrow)" opacity="0.9" />
              <circle cx={mx} cy={my} r="13" fill="#7C3AED" stroke="#F3ECDD" strokeWidth="1.5" />
              <text x={mx} y={my + 4.5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
                {e.n}
              </text>
            </g>
          );
        })}

        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y + 6} r={R} fill="rgba(0,0,0,0.35)" />
            <circle cx={n.x} cy={n.y} r={R} fill={n.accent ? "url(#pf-node-accent)" : "url(#pf-node)"} stroke="#E8DCC4" strokeOpacity="0.45" strokeWidth="1.5" />
            <text x={n.x} y={n.sub ? n.y - 2 : n.y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#F3ECDD">
              {n.label}
            </text>
            {n.sub && (
              <text x={n.x} y={n.y + 16} textAnchor="middle" fontSize="10.5" fill="#E8DCC4" opacity="0.85">
                {n.sub}
              </text>
            )}
          </g>
        ))}
      </svg>
      <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4">
        {legend.map((l) => (
          <li key={l.n} className="flex items-start gap-3 text-[13px] leading-snug">
            <span className="w-5 h-5 mt-px shrink-0 rounded-full flex items-center justify-center text-[11px] font-bold" style={{ backgroundColor: "var(--purple-fill)", color: "#FFFFFF" }}>
              {l.n}
            </span>
            <span>{l.text}</span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Diminishing Musharakah: ownership shifting over time                */
/* ------------------------------------------------------------------ */
export function OwnershipBars({ title, caption, data }: { title: string; caption?: string; data: { label: string; bank: number }[] }) {
  const W = 680;
  const H = 280;
  const top = 20;
  const base = 230;
  const chartH = base - top;
  const slot = (W - 60) / data.length;
  const bw = Math.min(64, slot * 0.6);
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={title}>
        {[0, 25, 50, 75, 100].map((t) => {
          const y = base - (t / 100) * chartH;
          return (
            <g key={t}>
              <line x1="44" x2={W - 8} y1={y} y2={y} stroke="#E8DCC4" strokeOpacity="0.12" />
              <text x="38" y={y + 4} textAnchor="end" fontSize="10" fill="#E8DCC4" opacity="0.7">
                {t}%
              </text>
            </g>
          );
        })}
        {data.map((d, i) => {
          const x = 52 + i * slot + (slot - bw) / 2;
          const bankH = (d.bank / 100) * chartH;
          const custH = chartH - bankH;
          return (
            <g key={d.label}>
              <rect x={x} y={top} width={bw} height={custH} rx="4" fill="#C4B5FD" />
              <rect x={x} y={top + custH} width={bw} height={bankH} rx="4" fill="#3A6B4E" stroke="#E8DCC4" strokeOpacity="0.3" />
              {custH > 18 && (
                <text x={x + bw / 2} y={top + custH / 2 + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F3D2B">
                  {100 - d.bank}%
                </text>
              )}
              {bankH > 18 && (
                <text x={x + bw / 2} y={top + custH + bankH / 2 + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#F3ECDD">
                  {d.bank}%
                </text>
              )}
              <text x={x + bw / 2} y={base + 20} textAnchor="middle" fontSize="11" fill="#E8DCC4" opacity="0.85">
                {d.label}
              </text>
            </g>
          );
        })}
        <rect x="52" y={H - 22} width="12" height="12" rx="3" fill="#3A6B4E" stroke="#E8DCC4" strokeOpacity="0.3" />
        <text x="70" y={H - 12} fontSize="11" fill="#F3ECDD">Bank share</text>
        <rect x="150" y={H - 22} width="12" height="12" rx="3" fill="#C4B5FD" />
        <text x="168" y={H - 12} fontSize="11" fill="#F3ECDD">Customer share</text>
      </svg>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Grouped bars: return to the financier across scenarios              */
/* ------------------------------------------------------------------ */
export function ScenarioBars({
  title,
  caption,
  aLabel,
  bLabel,
  groups,
}: {
  title: string;
  caption?: string;
  aLabel: string;
  bLabel: string;
  groups: { label: string; a: number; b: number }[];
}) {
  const W = 680;
  const H = 300;
  const max = 20;
  const min = -12;
  const top = 24;
  const bottom = 236;
  const y = (v: number) => top + ((max - v) / (max - min)) * (bottom - top);
  const slot = (W - 70) / groups.length;
  const bw = 46;
  const ticks = [-10, 0, 10, 20];
  return (
    <Figure title={title} caption={caption}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={title}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1="46" x2={W - 8} y1={y(t)} y2={y(t)} stroke="#E8DCC4" strokeOpacity={t === 0 ? 0.5 : 0.12} />
            <text x="40" y={y(t) + 4} textAnchor="end" fontSize="10" fill="#E8DCC4" opacity="0.7">
              {t}
            </text>
          </g>
        ))}
        {groups.map((g, i) => {
          const cx = 58 + i * slot + slot / 2;
          return (
            <g key={g.label}>
              {[
                { v: g.a, x: cx - bw - 4, fill: "#3A6B4E" },
                { v: g.b, x: cx + 4, fill: "#C4B5FD" },
              ].map((b, j) => {
                const y0 = y(0);
                const y1 = y(b.v);
                return (
                  <g key={j}>
                    <rect x={b.x} y={Math.min(y0, y1)} width={bw} height={Math.max(2, Math.abs(y1 - y0))} rx="4" fill={b.fill} stroke={j === 0 ? "#E8DCC4" : "none"} strokeOpacity="0.3" />
                    <text x={b.x + bw / 2} y={b.v >= 0 ? y1 - 6 : y1 + 15} textAnchor="middle" fontSize="12" fontWeight="700" fill="#F3ECDD">
                      {b.v > 0 ? `+${b.v}` : b.v}
                    </text>
                  </g>
                );
              })}
              <text x={cx} y={bottom + 30} textAnchor="middle" fontSize="12" fill="#E8DCC4">
                {g.label}
              </text>
            </g>
          );
        })}
        <rect x="52" y={H - 16} width="12" height="12" rx="3" fill="#3A6B4E" stroke="#E8DCC4" strokeOpacity="0.3" />
        <text x="70" y={H - 6} fontSize="11" fill="#F3ECDD">{aLabel}</text>
        <rect x="250" y={H - 16} width="12" height="12" rx="3" fill="#C4B5FD" />
        <text x="268" y={H - 6} fontSize="11" fill="#F3ECDD">{bLabel}</text>
      </svg>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Layer stack: a 3D-feel stacked diagram                              */
/* ------------------------------------------------------------------ */
export function LayerStack({ title, caption, layers }: { title: string; caption?: string; layers: { n: number; t: string; b: string }[] }) {
  return (
    <Figure title={title} caption={caption}>
      <div className="space-y-2.5" style={{ perspective: "1200px" }}>
        {layers.map((l, i) => (
          <div
            key={l.n}
            className="flex items-center gap-4 rounded-xl px-5 py-4"
            style={{
              transform: `translateX(${i * 6}px)`,
              background: `linear-gradient(100deg, ${i % 2 === 0 ? "#2C533B" : "#244632"}, #1A3525)`,
              border: "1px solid var(--border-strong)",
              boxShadow: `0 ${6 + i * 2}px ${14 + i * 4}px rgba(10,24,16,0.45)`,
            }}
          >
            <span className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-[13px] font-extrabold" style={{ backgroundColor: "var(--purple-fill)", color: "#FFFFFF" }}>
              {l.n}
            </span>
            <div>
              <p className="text-[14.5px] font-bold" style={{ color: "var(--text-primary)" }}>
                {l.t}
              </p>
              <p className="text-[12.5px] leading-snug">{l.b}</p>
            </div>
          </div>
        ))}
      </div>
    </Figure>
  );
}
