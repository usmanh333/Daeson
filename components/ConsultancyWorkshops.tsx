"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Landmark, Presentation } from "lucide-react";
import { GOLD } from "@/lib/services";
import TiltCard from "@/components/home/TiltCard";

export default function ConsultancyWorkshops() {
  return (
    <section className="py-24" style={{ backgroundColor: "var(--bg-page)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-12"
        >
          <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] mb-5" style={{ color: "var(--text-muted)" }}>
            <span className="w-8 h-px" style={{ backgroundColor: GOLD }} />
            Consultancy & Workshops
          </p>
          <h2 className="text-[34px] md:text-[46px] font-bold tracking-tight leading-[1.08] max-w-3xl" style={{ color: "var(--text-primary)" }}>
            Not ready to build yet?
            <br />
            <span style={{ color: "var(--text-muted)" }}>Start with advice, or a workshop.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }}>
            <TiltCard className="h-full" max={6}>
            <Link
              href="/consultancy"
              className="group relative overflow-hidden h-full rounded-3xl p-9 flex flex-col transition-transform hover:-translate-y-1"
              style={{ backgroundColor: "#1F3D2B", color: "#F3ECDD" }}
            >
              <span aria-hidden className="absolute -right-16 -top-16 w-48 h-48 rounded-full transition-transform duration-500 group-hover:scale-110" style={{ border: "1px solid rgba(196,181,253,0.4)" }} />
              <Landmark size={22} className="mb-8" style={{ color: "#C4B5FD" }} />
              <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: "#C4B5FD" }}>Worldwide</p>
              <h3 className="text-[26px] font-extrabold tracking-tight mb-3">Islamic Fintech & IT Consultancy</h3>
              <p className="text-[15px] leading-relaxed mb-8 flex-1" style={{ color: "rgba(243,236,221,0.86)" }}>
                Stop losing months to product structuring and technology dead ends. Get senior advice before you build.
              </p>
              <span className="inline-flex items-center gap-2 text-[14px] font-bold">
                Explore consultancy <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            </TiltCard>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: 0.08 }}>
            <TiltCard className="h-full" max={6}>
            <Link
              href="/workshops"
              className="group relative overflow-hidden h-full rounded-3xl p-9 flex flex-col transition-transform hover:-translate-y-1"
              style={{ backgroundColor: "#F6F0E4", border: "1px solid var(--border-strong)" }}
            >
              <span aria-hidden className="absolute -right-16 -top-16 w-48 h-48 rounded-full transition-transform duration-500 group-hover:scale-110" style={{ border: "1px solid rgba(31,61,43,0.12)" }} />
              <Presentation size={22} className="mb-8" style={{ color: "#5B21B6" }} />
              <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: "#5B21B6" }}>Flagship Workshop</p>
              <h3 className="text-[26px] font-extrabold tracking-tight mb-3" style={{ color: "var(--text-primary)" }}>
                ChatGPT and Claude Are Not Your Shariah Officer
              </h3>
              <p className="text-[15px] leading-relaxed mb-8 flex-1" style={{ color: "var(--text-secondary)" }}>
                Your team is already using AI. Find out what it is getting wrong, and see a different approach live.
              </p>
              <span className="inline-flex items-center gap-2 text-[14px] font-bold" style={{ color: "#5B21B6" }}>
                See all workshops <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
