"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, FileText, Home, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { PRODUCT_URLS, linkTargetProps } from "@/lib/products";

// Three floating product cards in 3D space; the scene tilts with the pointer.
export default function HeroShowcase3D() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 110, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 110, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  const float = (delay: number, dist = 10, dur = 6) =>
    reduce ? {} : { animate: { y: [0, -dist, 0] }, transition: { duration: dur, repeat: Infinity, ease: "easeInOut" as const, delay } };

  const bars = [38, 56, 44, 70, 62, 84, 76];

  return (
    <div className="relative w-full h-[560px]" style={{ perspective: "1600px" }} onPointerMove={onMove} onPointerLeave={reset}>
      {/* Glow + slowly turning ring */}
      <div className="absolute inset-12 rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.28), transparent 65%)" }} />
      <motion.svg
        aria-hidden
        className="absolute inset-0 m-auto w-[520px] h-[520px] pointer-events-none"
        viewBox="0 0 520 520"
        fill="none"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="260" cy="260" r="250" stroke="rgba(31,61,43,0.10)" strokeDasharray="2 10" />
        <circle cx="260" cy="260" r="190" stroke="rgba(139,92,246,0.35)" />
        <circle cx="450" cy="260" r="5" fill="#7C3AED" />
        <circle cx="70" cy="260" r="4" fill="#1F3D2B" />
      </motion.svg>

      <motion.div className="absolute inset-0" style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
        {/* Home 1.0, back left */}
        <motion.div className="absolute left-0 top-10" style={{ transform: "translateZ(-60px)" }} {...float(1.4, 8, 7)}>
          <Link
            href={PRODUCT_URLS.home}
            {...linkTargetProps(PRODUCT_URLS.home)}
            className="group block w-[230px] rounded-3xl p-5 transition-transform hover:-translate-y-1"
            style={{ backgroundColor: "#F6F0E4", border: "1px solid rgba(31,61,43,0.16)", boxShadow: "0 30px 60px rgba(31,61,43,0.22)" }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#1F3D2B", color: "#F3ECDD" }}><Home size={16} /></span>
              <ArrowUpRight size={15} className="transition-transform group-hover:rotate-45" style={{ color: "#1F3D2B" }} />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#5B21B6" }}>Property Management</p>
            <p className="text-[18px] font-extrabold tracking-tight mb-3" style={{ color: "#1F3D2B" }}>Home 1.0</p>
            {["Unit 4B", "Unit 7A"].map((u, i) => (
              <div key={u} className="flex items-center justify-between rounded-xl px-3 py-2 mb-1.5 text-[11.5px]" style={{ backgroundColor: "#E8DCC4", color: "#1F3D2B" }}>
                <span className="font-semibold">{u}</span>
                <span className="flex items-center gap-1 font-bold" style={{ color: i === 0 ? "#166534" : "#5B21B6" }}>
                  {i === 0 ? <><Check size={11} /> Rent received</> : "Maintenance"}
                </span>
              </div>
            ))}
          </Link>
        </motion.div>

        {/* LuxeProperty AI, right */}
        <motion.div className="absolute right-0 top-0" style={{ transform: "translateZ(10px)" }} {...float(0.6, 12, 6.5)}>
          <Link
            href={PRODUCT_URLS.luxe}
            {...linkTargetProps(PRODUCT_URLS.luxe)}
            className="group block w-[250px] rounded-3xl p-5 transition-transform hover:-translate-y-1"
            style={{ backgroundColor: "#F6F0E4", border: "1px solid rgba(31,61,43,0.16)", boxShadow: "0 30px 60px rgba(31,61,43,0.25)" }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#7C3AED", color: "#FFFFFF" }}><TrendingUp size={16} /></span>
              <ArrowUpRight size={15} className="transition-transform group-hover:rotate-45" style={{ color: "#1F3D2B" }} />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#5B21B6" }}>Real Estate</p>
            <p className="text-[18px] font-extrabold tracking-tight mb-3" style={{ color: "#1F3D2B" }}>LuxeProperty AI</p>
            <div className="flex items-end gap-1.5 h-[72px] rounded-xl px-3 pt-3 pb-2" style={{ backgroundColor: "#E8DCC4" }}>
              {bars.map((h, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-t-md"
                  style={{ backgroundColor: i === bars.length - 2 ? "#7C3AED" : "#1F3D2B", opacity: i === bars.length - 2 ? 1 : 0.75 }}
                  initial={{ height: reduce ? `${h}%` : "8%" }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.9, delay: 0.5 + i * 0.08, ease: "easeOut" }}
                />
              ))}
            </div>
            <p className="text-[11px] mt-2.5 font-semibold" style={{ color: "rgba(31,61,43,0.78)" }}>CEO, team and investors, one live view</p>
          </Link>
        </motion.div>

        {/* Aylinor, front centre */}
        <motion.div className="absolute left-[18%] bottom-6" style={{ transform: "translateZ(90px)" }} {...float(0, 10, 5.5)}>
          <Link
            href={PRODUCT_URLS.aylinor}
            className="group block w-[290px] rounded-3xl p-6 transition-transform hover:-translate-y-1"
            style={{ backgroundColor: "#1F3D2B", color: "#F3ECDD", boxShadow: "0 40px 80px rgba(31,61,43,0.45)" }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(145deg, #8B5CF6, #5B21B6)" }}><ShieldCheck size={18} /></span>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest" style={{ backgroundColor: "rgba(196,181,253,0.14)", color: "#DDD6FE" }}>Core product</span>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#C4B5FD" }}>Islamic Finance</p>
            <p className="text-[22px] font-extrabold tracking-tight mb-4">Aylinor</p>
            <div className="rounded-xl p-3.5 mb-3" style={{ backgroundColor: "rgba(243,236,221,0.07)", border: "1px solid rgba(243,236,221,0.14)" }}>
              <p className="flex items-center gap-1.5 text-[10px] font-black tracking-widest mb-2.5" style={{ color: "#F3ECDD" }}><FileText size={11} /> MURABAHA AGREEMENT</p>
              {[88, 70, 80].map((w, i) => <div key={i} className="h-[5px] rounded-full mb-1.5" style={{ width: `${w}%`, backgroundColor: "rgba(243,236,221,0.25)" }} />)}
            </div>
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="flex items-center gap-1.5 font-semibold" style={{ color: "#4ADE80" }}><Check size={13} /> Audit-ready</span>
              <span className="flex items-center gap-1 font-bold transition-transform group-hover:translate-x-1" style={{ color: "#C4B5FD" }}>Explore <ArrowUpRight size={13} /></span>
            </div>
          </Link>
        </motion.div>

        {/* Floating chips */}
        <motion.div
          aria-hidden
          className="absolute right-6 bottom-28 rounded-full px-4 py-2.5 flex items-center gap-2 text-[12px] font-bold"
          style={{ transform: "translateZ(130px)", backgroundColor: "#7C3AED", color: "#FFFFFF", boxShadow: "0 16px 34px rgba(124,58,237,0.45)" }}
          {...float(0.9, 9, 5)}
        >
          <Sparkles size={13} /> AI & Agentic AI
        </motion.div>
        <motion.div
          aria-hidden
          className="absolute left-6 -top-3 rounded-full px-4 py-2.5 flex items-center gap-2 text-[12px] font-bold"
          style={{ transform: "translateZ(120px)", backgroundColor: "#F6F0E4", color: "#1F3D2B", border: "1px solid rgba(31,61,43,0.2)", boxShadow: "0 14px 30px rgba(31,61,43,0.25)" }}
          {...float(1.8, 8, 6)}
        >
          <ShieldCheck size={13} style={{ color: "#5B21B6" }} /> Bank-grade security
        </motion.div>
      </motion.div>
    </div>
  );
}
