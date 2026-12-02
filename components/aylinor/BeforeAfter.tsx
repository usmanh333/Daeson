"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, FileWarning, Moon, Check, ShieldCheck, Smile } from "lucide-react";

// Emotional "before vs after": scattered, anxious paperwork versus a calm, traceable review.
export default function BeforeAfter() {
  const reduce = useReducedMotion();
  const scatter = [
    { x: 8, y: 14, r: -14, label: "Murabaha #2207", warn: true },
    { x: 46, y: 6, r: 9, label: "Purchase invoice", warn: false },
    { x: 20, y: 46, r: 6, label: "Promise to buy", warn: true },
    { x: 56, y: 40, r: -8, label: "Sale agreement", warn: false },
    { x: 34, y: 70, r: 12, label: "Scholar comments v4", warn: true },
  ];
  const calm = ["Contract received", "Pre-review prepared", "Scholar reviewed", "Decision recorded", "Ready for audit"];

  return (
    <div className="grid lg:grid-cols-2 gap-5">
      {/* Before */}
      <div className="relative overflow-hidden rounded-[28px] p-8 min-h-[460px]" style={{ backgroundColor: "#2A1E1E", color: "#F3ECDD" }}>
        <div className="flex items-center justify-between mb-2 relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "#FCA5A5" }}>Today, without Aylinor</p>
          <span className="flex items-center gap-1.5 text-[12px] font-bold" style={{ color: "#FCA5A5" }}><Moon size={13} /> 11:48 PM</span>
        </div>
        <p className="text-[20px] font-extrabold leading-snug mb-2 relative z-10">The night before the audit.</p>
        <p className="text-[13.5px] leading-relaxed max-w-sm relative z-10" style={{ color: "rgba(243,236,221,0.8)" }}>
          Files everywhere. Versions nobody trusts. An inbox full of &ldquo;please see attached&rdquo;.
        </p>
        <div className="absolute inset-0 top-36">
          {scatter.map((d, i) => (
            <motion.div
              key={d.label}
              className="absolute w-[170px] rounded-xl px-3.5 py-3 text-[11.5px] font-semibold flex items-center gap-2"
              style={{ left: `${d.x}%`, top: `${d.y}%`, backgroundColor: "#F6F0E4", color: "#1F3D2B", boxShadow: "0 14px 30px rgba(0,0,0,0.45)" }}
              initial={{ rotate: d.r, opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              animate={reduce ? undefined : { rotate: [d.r, d.r + 3, d.r] }}
              transition={{
                rotate: { duration: 3 + i * 0.4, repeat: reduce ? 0 : Infinity, ease: "easeInOut" },
                opacity: { duration: 0.5, delay: i * 0.08 },
                y: { duration: 0.5, delay: i * 0.08 },
              }}
            >
              {d.warn ? <FileWarning size={14} style={{ color: "#B91C1C" }} /> : <Mail size={14} style={{ color: "#7C3AED" }} />}
              {d.label}
            </motion.div>
          ))}
          <span className="absolute right-6 bottom-6 px-3 py-1.5 rounded-full text-[11px] font-bold" style={{ backgroundColor: "#B91C1C", color: "#FFFFFF" }}>
            47 unread
          </span>
        </div>
      </div>

      {/* After */}
      <div className="relative overflow-hidden rounded-[28px] p-8 min-h-[460px]" style={{ backgroundColor: "#1F3D2B", color: "#F3ECDD" }}>
        <span aria-hidden className="absolute -right-16 -top-16 w-52 h-52 rounded-full" style={{ border: "1px solid rgba(196,181,253,0.35)" }} />
        <div className="flex items-center justify-between mb-2">
          <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: "#C4B5FD" }}>With Aylinor</p>
          <span className="flex items-center gap-1.5 text-[12px] font-bold" style={{ color: "#4ADE80" }}><Smile size={13} /> 5:30 PM, done</span>
        </div>
        <p className="text-[20px] font-extrabold leading-snug mb-2">The audit is just another day.</p>
        <p className="text-[13.5px] leading-relaxed max-w-sm mb-7" style={{ color: "rgba(243,236,221,0.85)" }}>
          Every Murabaha prepared before it reaches the scholar. Every decision on record before anyone asks.
        </p>
        <ol className="space-y-2.5">
          {calm.map((s, i) => (
            <motion.li
              key={s}
              className="flex items-center gap-3 rounded-xl px-4 py-3"
              style={{ backgroundColor: "rgba(243,236,221,0.07)", border: "1px solid rgba(243,236,221,0.14)" }}
              initial={{ opacity: 0, x: reduce ? 0 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.45 }}
            >
              <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: i === calm.length - 1 ? "#7C3AED" : "rgba(196,181,253,0.2)" }}>
                {i === calm.length - 1 ? <ShieldCheck size={13} /> : <Check size={13} style={{ color: "#C4B5FD" }} />}
              </span>
              <span className="text-[14px] font-semibold">{s}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
