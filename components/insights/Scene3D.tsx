"use client";

import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

export type SceneProps = {
  term: string;
  arabic: string;
  tagline: string;
  rows: { k: string; v: string }[];
  chips: [string, string];
};

// A 3D stack of "contract sheets" that tilts with the pointer and floats gently.
// Static for reduced-motion users.
export default function Scene3D({ term, arabic, tagline, rows, chips }: SceneProps) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };
  const float = (delay: number, dist = 10) =>
    reduce
      ? {}
      : { animate: { y: [0, -dist, 0] }, transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const, delay } };

  return (
    <div
      className="relative w-full h-[380px] md:h-[420px] select-none"
      style={{ perspective: "1400px" }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      role="img"
      aria-label={`Illustration of a ${term} contract`}
    >
      <div
        className="absolute inset-8 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.35), transparent 65%)" }}
      />
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      >
        {[
          { z: -110, r: -9, x: -36, y: 24, o: 0.5 },
          { z: -65, r: 7, x: 32, y: 12, o: 0.68 },
          { z: -28, r: -3, x: -10, y: 4, o: 0.85 },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute w-[240px] md:w-[270px] h-[310px] md:h-[340px] rounded-2xl"
            style={{
              transform: `translate3d(${p.x}px, ${p.y}px, ${p.z}px) rotate(${p.r}deg)`,
              background: "linear-gradient(160deg, #F6F0E4, #E1D3B6)",
              border: "1px solid rgba(31,61,43,0.18)",
              opacity: p.o,
              boxShadow: "0 30px 60px rgba(10,24,16,0.35)",
            }}
          />
        ))}

        <motion.div
          className="absolute w-[240px] md:w-[270px] h-[310px] md:h-[340px] rounded-2xl p-6 flex flex-col overflow-hidden"
          style={{
            transform: "translate3d(0, 0, 40px)",
            background: "linear-gradient(165deg, #FFFFFF, #F6F0E4)",
            border: "1px solid rgba(31,61,43,0.2)",
            boxShadow: "0 40px 80px rgba(10,24,16,0.45)",
          }}
          {...float(0, 8)}
        >
          <span
            aria-hidden
            className="absolute -right-2 -top-4 text-[92px] leading-none font-bold pointer-events-none"
            style={{ color: "rgba(124,58,237,0.10)" }}
            lang="ar"
            dir="rtl"
          >
            {arabic}
          </span>
          <div className="flex items-center justify-between mb-3 relative">
            <span className="text-[10px] font-black tracking-widest uppercase" style={{ color: "#1F3D2B" }}>
              {term}
            </span>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#7C3AED" }} />
          </div>
          <div className="h-[3px] w-full rounded-full mb-3 relative" style={{ background: "linear-gradient(90deg, #7C3AED, #C4B5FD)" }} />
          <p className="text-[12.5px] font-semibold leading-snug mb-4 relative" style={{ color: "#1F3D2B" }}>
            {tagline}
          </p>
          <div className="space-y-2.5 relative">
            {rows.map((r) => (
              <div key={r.k} className="flex items-baseline justify-between gap-3 text-[11.5px]">
                <span style={{ color: "rgba(31,61,43,0.62)" }}>{r.k}</span>
                <span className="font-bold text-right" style={{ color: "#1F3D2B" }}>
                  {r.v}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between pt-3 relative" style={{ borderTop: "1px dashed rgba(31,61,43,0.2)" }}>
            <span className="text-[10px] font-semibold" style={{ color: "rgba(31,61,43,0.7)" }}>
              Shariah review
            </span>
            <span className="w-14 h-[2px]" style={{ backgroundColor: "rgba(31,61,43,0.5)" }} />
          </div>
        </motion.div>

        <motion.div
          className="absolute -right-1 md:right-1 top-12 rounded-2xl px-4 py-3 flex items-center gap-2.5"
          style={{ transform: "translateZ(110px)", backgroundColor: "#7C3AED", color: "#FFFFFF", boxShadow: "0 20px 40px rgba(124,58,237,0.45)" }}
          {...float(0.6, 12)}
        >
          <span className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
            <Check size={13} />
          </span>
          <span className="text-[12px] font-bold leading-tight">{chips[0]}</span>
        </motion.div>

        <motion.div
          className="absolute -left-2 md:-left-3 bottom-4 rounded-2xl px-4 py-3"
          style={{ transform: "translateZ(90px)", backgroundColor: "#F6F0E4", color: "#1F3D2B", border: "1px solid rgba(31,61,43,0.2)", boxShadow: "0 20px 40px rgba(10,24,16,0.4)" }}
          {...float(1.2, 9)}
        >
          <span className="text-[12px] font-bold leading-tight">{chips[1]}</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
