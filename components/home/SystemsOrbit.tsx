"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Bot, Workflow, Code, ShieldCheck, Landmark, Building, ArrowRight } from "lucide-react";
import Link from "next/link";

const nodes = [
  { label: "AI & Agentic AI", icon: Bot },
  { label: "Automation", icon: Workflow },
  { label: "Custom Software", icon: Code },
  { label: "Bank-grade Security", icon: ShieldCheck },
  { label: "Islamic Finance", icon: Landmark },
  { label: "Real Estate", icon: Building },
];

const TILT = 64; // degrees the orbit plane leans back

// Capabilities orbiting a glowing core on a tilted plane. Labels counter-rotate so they always face the viewer.
function Orbit({ size }: { size: number }) {
  const reduce = useReducedMotion();
  const r = size / 2;
  const spin = reduce ? {} : { animate: { rotate: 360 }, transition: { duration: 46, repeat: Infinity, ease: "linear" as const } };
  const counter = reduce ? {} : { animate: { rotate: -360 }, transition: { duration: 46, repeat: Infinity, ease: "linear" as const } };

  return (
    <div className="relative mx-auto" style={{ width: size, height: size * 0.78, perspective: "1200px" }} aria-hidden>
      {/* Core */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
        <motion.div
          className="absolute rounded-full"
          style={{ width: 170, height: 170, background: "radial-gradient(circle, rgba(139,92,246,0.45), transparent 70%)" }}
          animate={reduce ? undefined : { scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="relative w-[104px] h-[104px] rounded-full flex flex-col items-center justify-center text-center"
          style={{ background: "radial-gradient(circle at 32% 28%, #3F6B4F, #1F3D2B 55%, #0F2217)", boxShadow: "inset -10px -14px 24px rgba(0,0,0,0.45), 0 20px 50px rgba(31,61,43,0.45)", color: "#F3ECDD" }}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: "#C4B5FD" }}>Daeson</span>
          <span className="text-[13px] font-extrabold leading-tight">One<br />system</span>
        </div>
      </div>

      {/* Tilted plane */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
        <div style={{ width: size, height: size, transform: `rotateX(${TILT}deg)`, transformStyle: "preserve-3d" }} className="relative">
          <div className="absolute inset-0 rounded-full" style={{ border: "1.5px solid rgba(139,92,246,0.45)" }} />
          <div className="absolute rounded-full" style={{ inset: size * 0.2, border: "1px dashed rgba(31,61,43,0.25)" }} />
          <motion.div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }} {...spin}>
            {nodes.map((n, i) => {
              const a = (i / nodes.length) * Math.PI * 2;
              const x = r + Math.cos(a) * r;
              const y = r + Math.sin(a) * r;
              const Icon = n.icon;
              return (
                <div key={n.label} className="absolute" style={{ left: x, top: y, transformStyle: "preserve-3d" }}>
                  <motion.div style={{ rotateX: -TILT, transformStyle: "preserve-3d" }} {...counter}>
                    <div
                      className="-translate-x-1/2 -translate-y-1/2 flex items-center gap-2 rounded-full pl-1.5 pr-3.5 py-1.5 whitespace-nowrap"
                      style={{ backgroundColor: i % 2 ? "#F6F0E4" : "#1F3D2B", color: i % 2 ? "#1F3D2B" : "#F3ECDD", border: "1px solid rgba(31,61,43,0.18)", boxShadow: "0 12px 26px rgba(31,61,43,0.25)" }}
                    >
                      <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: i % 2 ? "#1F3D2B" : "#7C3AED", color: "#FFFFFF" }}>
                        <Icon size={14} />
                      </span>
                      <span className="text-[12.5px] font-bold">{n.label}</span>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Phones: the core with the capabilities arranged around it (an orbit wide enough for the labels won't fit).
function MobileCore() {
  const reduce = useReducedMotion();
  return (
    <div className="relative" aria-hidden>
      <div className="flex justify-center mb-6">
        <div className="relative flex items-center justify-center">
          <motion.div
            className="absolute rounded-full"
            style={{ width: 150, height: 150, background: "radial-gradient(circle, rgba(139,92,246,0.45), transparent 70%)" }}
            animate={reduce ? undefined : { scale: [1, 1.15, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <div
            className="relative w-[96px] h-[96px] rounded-full flex flex-col items-center justify-center text-center"
            style={{ background: "radial-gradient(circle at 32% 28%, #3F6B4F, #1F3D2B 55%, #0F2217)", boxShadow: "inset -10px -14px 24px rgba(0,0,0,0.45), 0 20px 50px rgba(31,61,43,0.45)", color: "#F3ECDD" }}
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: "#C4B5FD" }}>Daeson</span>
            <span className="text-[13px] font-extrabold leading-tight">One<br />system</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {nodes.map((n, i) => {
          const Icon = n.icon;
          return (
            <motion.div
              key={n.label}
              className="flex items-center gap-2 rounded-full pl-1.5 pr-3 py-1.5"
              style={{ backgroundColor: i % 2 ? "#F6F0E4" : "#1F3D2B", color: i % 2 ? "#1F3D2B" : "#F3ECDD", border: "1px solid rgba(31,61,43,0.18)" }}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
            >
              <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: i % 2 ? "#1F3D2B" : "#7C3AED", color: "#FFFFFF" }}>
                <Icon size={13} />
              </span>
              <span className="text-[12px] font-bold leading-tight">{n.label}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function SystemsOrbit() {
  return (
    <section className="py-24 overflow-hidden" style={{ backgroundColor: "var(--bg-page)", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-7xl mx-auto px-6 grid xl:grid-cols-[1fr_1.2fr] gap-12 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
          <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] mb-5" style={{ color: "var(--text-muted)" }}>
            <span className="w-8 h-px" style={{ backgroundColor: "#7C3AED" }} />
            One Systems Approach
          </p>
          <h2 className="text-[34px] md:text-[46px] font-bold tracking-tight leading-[1.08] mb-6" style={{ color: "var(--text-primary)" }}>
            Everything we build
            <br />
            <span style={{ color: "var(--text-muted)" }}>works as one system.</span>
          </h2>
          <p className="text-[16px] leading-relaxed mb-8 max-w-lg" style={{ color: "var(--text-secondary)" }}>
            AI, automation, custom software and security are not separate projects. We design them around a single core:
            how your business actually works. Islamic finance and real estate are where we go deepest.
          </p>
          <Link href="/expertise" className="btn-solid inline-flex items-center gap-2 px-7 py-4 text-[14px] font-bold rounded-xl">
            Explore our expertise <ArrowRight size={15} />
          </Link>
        </motion.div>
        <div>
          <div className="hidden md:block"><Orbit size={480} /></div>
          <div className="md:hidden"><MobileCore /></div>
        </div>
      </div>
    </section>
  );
}
