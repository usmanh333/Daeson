"use client";

import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { Check, ShieldCheck, FileText, Clock } from "lucide-react";

// A 3D stack of Murabaha documents that tilts with the pointer and floats gently.
export default function HeroStack3D() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), { stiffness: 120, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  const float = (delay: number, dist = 10) =>
    reduce ? {} : { animate: { y: [0, -dist, 0] }, transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const, delay } };

  return (
    <div
      className="relative w-full h-[440px] md:h-[520px] select-none"
      style={{ perspective: "1400px" }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-hidden
    >
      {/* Glow */}
      <div className="absolute inset-10 rounded-full blur-3xl" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.35), transparent 65%)" }} />

      <motion.div className="absolute inset-0 flex items-center justify-center" style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
        {/* Back pages */}
        {[
          { z: -120, r: -9, x: -38, y: 26, o: 0.55 },
          { z: -70, r: 7, x: 34, y: 14, o: 0.7 },
          { z: -30, r: -3, x: -12, y: 4, o: 0.85 },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute w-[230px] md:w-[270px] h-[310px] md:h-[360px] rounded-2xl"
            style={{
              transform: `translate3d(${p.x}px, ${p.y}px, ${p.z}px) rotate(${p.r}deg)`,
              background: "linear-gradient(160deg, #F6F0E4, #E1D3B6)",
              border: "1px solid rgba(31,61,43,0.18)",
              opacity: p.o,
              boxShadow: "0 30px 60px rgba(10,24,16,0.35)",
            }}
          />
        ))}

        {/* Front document */}
        <motion.div
          className="absolute w-[230px] md:w-[270px] h-[310px] md:h-[360px] rounded-2xl p-6 flex flex-col"
          style={{
            transform: "translate3d(0, 0, 40px)",
            background: "linear-gradient(165deg, #FFFFFF, #F6F0E4)",
            border: "1px solid rgba(31,61,43,0.2)",
            boxShadow: "0 40px 80px rgba(10,24,16,0.45)",
          }}
          {...float(0, 8)}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="flex items-center gap-1.5 text-[10px] font-black tracking-widest" style={{ color: "#1F3D2B" }}>
              <FileText size={13} /> MURABAHA AGREEMENT
            </span>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#7C3AED" }} />
          </div>
          <div className="h-[3px] w-full rounded-full mb-4" style={{ background: "linear-gradient(90deg, #7C3AED, #C4B5FD)" }} />
          {[92, 78, 96, 70, 88, 64, 90, 74, 82].map((w, i) => (
            <div key={i} className="h-[6px] rounded-full mb-2.5" style={{ width: `${w}%`, backgroundColor: i === 3 ? "rgba(139,92,246,0.45)" : "rgba(31,61,43,0.14)" }} />
          ))}
          <div className="mt-auto flex items-center justify-between pt-3" style={{ borderTop: "1px dashed rgba(31,61,43,0.2)" }}>
            <span className="text-[10px] font-semibold" style={{ color: "rgba(31,61,43,0.7)" }}>Scholar sign-off</span>
            <span className="w-16 h-[2px]" style={{ backgroundColor: "rgba(31,61,43,0.5)" }} />
          </div>
        </motion.div>

        {/* Floating chips */}
        <motion.div
          className="absolute -right-2 md:right-2 top-16 rounded-2xl px-4 py-3 flex items-center gap-2.5"
          style={{ transform: "translateZ(110px)", backgroundColor: "#7C3AED", color: "#FFFFFF", boxShadow: "0 20px 40px rgba(124,58,237,0.45)" }}
          {...float(0.6, 12)}
        >
          <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}><Check size={15} /></span>
          <span className="text-[12.5px] font-bold leading-tight">Pre-review<br />ready for scholar</span>
        </motion.div>

        <motion.div
          className="absolute -left-2 md:left-0 bottom-20 rounded-2xl px-4 py-3.5"
          style={{ transform: "translateZ(90px)", backgroundColor: "#1F3D2B", color: "#F3ECDD", border: "1px solid rgba(196,181,253,0.35)", boxShadow: "0 20px 40px rgba(10,24,16,0.5)" }}
          {...float(1.2, 10)}
        >
          <p className="text-[10px] font-bold uppercase tracking-widest mb-2.5 flex items-center gap-1.5" style={{ color: "#C4B5FD" }}>
            <ShieldCheck size={12} /> Audit trail
          </p>
          {["Submitted", "Reviewed", "Approved"].map((s, i) => (
            <div key={s} className="flex items-center gap-2 text-[11.5px] mb-1 last:mb-0">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: i === 2 ? "#4ADE80" : "#C4B5FD" }} />
              {s}
            </div>
          ))}
        </motion.div>

        <motion.div
          className="absolute right-6 md:right-10 bottom-8 rounded-full px-3.5 py-2 flex items-center gap-2"
          style={{ transform: "translateZ(70px)", backgroundColor: "#F6F0E4", color: "#1F3D2B", border: "1px solid rgba(31,61,43,0.2)", boxShadow: "0 14px 30px rgba(10,24,16,0.35)" }}
          {...float(1.8, 8)}
        >
          <Clock size={13} />
          <span className="text-[11px] font-bold">Audit-ready, any day</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
