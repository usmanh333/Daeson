import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, ArrowDown, ShieldCheck, Layers, FileSearch, Hourglass, MessageSquareWarning, HeartHandshake, Quote, Mail } from "lucide-react";
import HeroStack3D from "@/components/aylinor/HeroStack3D";
import BeforeAfter from "@/components/aylinor/BeforeAfter";
import Reveal from "@/components/aylinor/Reveal";

const SITE = "https://daesontechnologies.online";
const URL = `${SITE}/aylinor`;
const TITLE = "Aylinor: Murabaha Pre-Review & Shariah Audit Readiness";
const DESCRIPTION =
  "Aylinor helps Islamic banks and Shariah advisory firms solve Murabaha pre-review and audit pressure, with scholars keeping every decision. Pilots from USD 9,500.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Daeson Technologies` },
  description: DESCRIPTION,
  keywords: [
    "Aylinor",
    "Murabaha pre-review",
    "Murabaha review software",
    "Shariah audit readiness",
    "Shariah compliance software",
    "Shariah advisory firm software",
    "Islamic banking compliance technology",
    "AI Shariah compliance",
    "Daeson Technologies",
  ],
  alternates: { canonical: URL },
  openGraph: { type: "website", title: TITLE, description: DESCRIPTION, url: URL, siteName: "Daeson Technologies" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const pains = [
  { icon: <Hourglass size={20} />, t: "The pre-review pile", b: "Every Murabaha lands on the same few desks. The same documents read again and again, while the queue only grows and scholars wait." },
  { icon: <MessageSquareWarning size={20} />, t: "The audit question you dread", b: "“Show us who approved this, what changed, and when.” And the answer is buried in emails, versions and someone's memory." },
  { icon: <HeartHandshake size={20} />, t: "The trust you can't afford to lose", b: "Customers choose Islamic finance because of trust. One missed issue costs more than time. It costs confidence." },
];

type Tier = { id: string; name: string; short: string; price: string; days: number; tagline: string; intro: string; bestFor: string; cta: string; featured?: boolean };
const tiers: Tier[] = [
  {
    id: "starter", name: "30-Day Institutional Starter Pilot", short: "Starter Pilot", price: "9,500", days: 30,
    tagline: "Feel the difference on one workflow.",
    intro: "A focused introduction: prove Aylinor on one real compliance workflow inside your environment.",
    bestFor: "Islamic fintechs, smaller institutions, and banks starting their evaluation.",
    cta: "Request 30-Day Pilot",
  },
  {
    id: "professional", name: "60-Day Institutional Professional Pilot", short: "Professional Pilot", price: "15,000", days: 60,
    tagline: "Validate it across your real workflows.",
    intro: "Deeper evaluation with structured feedback from your own compliance professionals.",
    bestFor: "Established Islamic fintechs, Islamic financial institutions and banks.",
    cta: "Request 60-Day Pilot", featured: true,
  },
  {
    id: "enterprise", name: "90-Day Institutional Enterprise Evaluation", short: "Enterprise Evaluation", price: "22,500", days: 90,
    tagline: "Walk away implementation-ready.",
    intro: "A comprehensive engagement that ends with a roadmap your board can approve.",
    bestFor: "Banks and larger institutions planning a broader rollout.",
    cta: "Request 90-Day Engagement",
  },
];

const compare = [
  { row: "Duration", v: ["30 days", "60 days", "90 days"] },
  { row: "Compliance workflows evaluated", v: ["1", "Up to 2", "Up to 3"] },
  { row: "Authorised users", v: ["Up to 10", "Up to 15", "Up to 20"] },
  { row: "Training sessions", v: ["2", "3", "4"] },
  { row: "Document testing", v: ["Agreed sample", "Expanded", "Expanded"] },
];

const principles = ["Scholars keep every final decision", "Runs in your controlled environment", "Guided training for your team", "Measured against your own goals"];

const quotes = [
  "Aylinor will be the first software of its kind. We have never seen anything like it before. It will definitely help Shariah advisors in banks and lessen the burden.",
  "Ask Aylinor, together with the software, is something we need the most.",
];

const phases = [
  { n: "Phase 1", t: "Institutional Pilot", b: "Prove Aylinor on selected workflows, with guided training and agreed success criteria." },
  { n: "Phase 2", t: "Enterprise Implementation", b: "After approval, define scope, integrations, security and the deployment plan." },
  { n: "Phase 3", t: "Annual Partnership", b: "Ongoing licensing, support and maintenance with defined service commitments." },
];

const faqs = [
  { q: "What problem does Aylinor solve?", a: "Aylinor helps Islamic banks and Shariah advisory firms with two of their heaviest burdens: preparing Murabaha documentation for Shariah review, and staying audit-ready with a clear record of what was reviewed, changed and approved." },
  { q: "Does Aylinor replace our Shariah scholars or compliance team?", a: "No. Aylinor supports compliance professionals. Final Shariah determinations always remain with qualified scholars and your institution's governance structures." },
  { q: "Why paid institutional pilots instead of free trials?", a: "A pilot involves deployment planning, workflow configuration, onboarding, training and structured evaluation. A paid engagement ensures both sides commit to a defined institutional objective." },
  { q: "What happens after the pilot?", a: "You receive findings and recommendations. If you wish to proceed, we prepare a separate enterprise implementation and annual licensing proposal." },
  { q: "Can the pilot be tailored to our institution?", a: "Yes. Scope, workflows, document volume, users and training are agreed before the engagement begins." },
];

const request = (t: Tier) => `/contact?interest=Aylinor&topic=${encodeURIComponent(`Aylinor ${t.name} (USD ${t.price})`)}`;
const CONSULT = `/contact?interest=Aylinor&topic=${encodeURIComponent("Aylinor institutional consultation")}`;

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${URL}#software`,
      name: "Aylinor",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Shariah compliance technology",
      operatingSystem: "Web, customer-controlled environment",
      description: DESCRIPTION,
      url: URL,
      creator: { "@id": `${SITE}/#organization` },
      offers: tiers.map((t) => ({
        "@type": "Offer",
        name: t.name,
        price: t.price.replace(",", ""),
        priceCurrency: "USD",
        description: `${t.tagline} Duration: ${t.days} days.`,
        url: `${URL}#pricing`,
        seller: { "@id": `${SITE}/#organization` },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Aylinor", item: URL },
      ],
    },
    { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const ink = { color: "var(--text-primary)" } as const;
const soft = { color: "var(--text-secondary)" } as const;
const card = { backgroundColor: "#F6F0E4", border: "1px solid var(--border)" } as const;
const primaryBtn = "inline-flex items-center justify-center gap-2 px-7 py-4 text-[14px] font-bold rounded-xl transition-all hover:-translate-y-0.5 hover:!bg-[#6D28D9]";

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] mb-5" style={{ color: light ? "#C4B5FD" : "var(--text-muted)" }}>
      <span className="w-6 h-px" style={{ backgroundColor: light ? "#C4B5FD" : "#7C3AED" }} />
      {children}
    </p>
  );
}

// A small 3D tile used as an icon plate on the two problem cards.
function Tile3D({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className="w-16 h-16 mb-8" style={{ perspective: "500px" }}>
      <div
        className="w-full h-full rounded-2xl flex items-center justify-center"
        style={{
          transform: "rotateX(18deg) rotateY(-22deg)",
          background: dark ? "linear-gradient(145deg, #8B5CF6, #5B21B6)" : "linear-gradient(145deg, #2C533B, #172F21)",
          color: "#FFFFFF",
          boxShadow: dark ? "10px 14px 0 rgba(10,24,16,0.35), 0 20px 40px rgba(124,58,237,0.35)" : "10px 14px 0 rgba(139,92,246,0.35), 0 20px 40px rgba(31,61,43,0.35)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default function AylinorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <div className="section-light home-white">
        <Navbar />
        <main style={{ backgroundColor: "var(--bg-page)" }}>

          {/* Hero */}
          <section className="relative overflow-hidden" style={{ backgroundColor: "#1F3D2B", color: "#F3ECDD" }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 70% at 80% 40%, rgba(139,92,246,0.22), transparent 70%)" }} />
            <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
              <div>
                <div className="hero-in"><Eyebrow light>Aylinor · For Islamic banks & Shariah advisory firms</Eyebrow></div>
                <h1 className="speakable hero-in text-[40px] md:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.03] mb-7" style={{ animationDelay: "80ms" }}>
                  Your scholars should be judging Shariah.
                  <span style={{ color: "#C4B5FD" }}> Not drowning in Murabaha paperwork.</span>
                </h1>
                <p className="hero-in text-[17.5px] leading-[1.7] mb-9 max-w-xl" style={{ color: "rgba(243,236,221,0.88)", animationDelay: "160ms" }}>
                  Aylinor takes on the two problems that keep Shariah teams working late: <strong style={{ color: "#F3ECDD" }}>Murabaha pre-review</strong> and{" "}
                  <strong style={{ color: "#F3ECDD" }}>audit pressure</strong>. Your scholars keep every decision. Aylinor carries the weight around it.
                </p>
                <div className="hero-in flex flex-col sm:flex-row gap-3 mb-10" style={{ animationDelay: "240ms" }}>
                  <Link href={CONSULT} className={primaryBtn} style={{ backgroundColor: "#7C3AED", color: "#FFFFFF", boxShadow: "0 14px 34px rgba(124,58,237,0.45)" }}>
                    Book your institutional consultation <ArrowRight size={15} />
                  </Link>
                  <a href="#pricing" className="inline-flex items-center justify-center gap-2 px-7 py-4 text-[14px] font-semibold rounded-xl transition-colors hover:bg-white/10" style={{ border: "1px solid rgba(243,236,221,0.3)" }}>
                    See pilot pricing <ArrowDown size={15} />
                  </a>
                </div>
                <ul className="hero-in grid sm:grid-cols-2 gap-x-6 gap-y-2.5" style={{ animationDelay: "320ms" }}>
                  {principles.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-[13.5px] font-medium" style={{ color: "rgba(243,236,221,0.9)" }}>
                      <ShieldCheck size={15} style={{ color: "#C4B5FD" }} /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <HeroStack3D />
            </div>
          </section>

          {/* Pain */}
          <section style={{ borderTop: "1px solid var(--border)" }}>
            <div className="max-w-6xl mx-auto px-6 py-24">
              <Reveal className="text-center max-w-3xl mx-auto mb-14">
                <Eyebrow>You know this feeling</Eyebrow>
                <h2 className="text-[32px] md:text-[46px] font-bold tracking-tight leading-[1.08]" style={ink}>
                  Shariah teams are carrying more than anyone sees.
                </h2>
              </Reveal>
              <div className="grid md:grid-cols-3 gap-5">
                {pains.map((p, i) => (
                  <Reveal key={p.t} delay={i * 0.1}>
                    <div className="lift-card h-full rounded-3xl p-8" style={card}>
                      <span className="w-12 h-12 rounded-2xl flex items-center justify-center mb-7" style={{ backgroundColor: "rgba(185,28,28,0.10)", color: "#991B1B" }}>{p.icon}</span>
                      <h3 className="text-[20px] font-bold tracking-tight mb-3" style={ink}>{p.t}</h3>
                      <p className="text-[14.5px] leading-relaxed" style={soft}>{p.b}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Before / after */}
          <section style={{ backgroundColor: "#E1D3B6", borderTop: "1px solid var(--border)" }}>
            <div className="max-w-6xl mx-auto px-6 py-24">
              <Reveal className="mb-12 max-w-3xl">
                <Eyebrow>Imagine instead</Eyebrow>
                <h2 className="text-[32px] md:text-[46px] font-bold tracking-tight leading-[1.08]" style={ink}>
                  From the night before the audit, to just another day.
                </h2>
              </Reveal>
              <Reveal><BeforeAfter /></Reveal>
            </div>
          </section>

          {/* Two problems */}
          <section style={{ borderTop: "1px solid var(--border)" }}>
            <div className="max-w-6xl mx-auto px-6 py-24">
              <Reveal className="text-center max-w-3xl mx-auto mb-14">
                <Eyebrow>What Aylinor solves</Eyebrow>
                <h2 className="text-[32px] md:text-[46px] font-bold tracking-tight leading-[1.08]" style={ink}>Two problems. One platform.</h2>
              </Reveal>
              <div className="grid md:grid-cols-2 gap-5">
                <Reveal>
                  <div className="h-full rounded-[28px] p-9 md:p-11" style={{ backgroundColor: "#1F3D2B", color: "#F3ECDD" }}>
                    <Tile3D dark><FileSearch size={26} /></Tile3D>
                    <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: "#C4B5FD" }}>Problem 01</p>
                    <h3 className="text-[28px] font-extrabold tracking-tight mb-4">Murabaha pre-review</h3>
                    <p className="text-[15.5px] leading-relaxed" style={{ color: "rgba(243,236,221,0.88)" }}>
                      Every Murabaha arrives at the scholar already prepared. No more starting from a blank pile. Your
                      scholars spend their time where only they can: on judgment.
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <div className="h-full rounded-[28px] p-9 md:p-11" style={{ backgroundColor: "#F6F0E4", border: "1px solid var(--border-strong)" }}>
                    <Tile3D><Layers size={26} /></Tile3D>
                    <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: "#5B21B6" }}>Problem 02</p>
                    <h3 className="text-[28px] font-extrabold tracking-tight mb-4" style={ink}>Audit readiness</h3>
                    <p className="text-[15.5px] leading-relaxed" style={soft}>
                      When the auditor asks &ldquo;who approved this, and when?&rdquo;, the answer is already there. Every review and
                      decision on record, before anyone has to ask.
                    </p>
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.15}>
                <p className="text-center text-[16px] font-semibold mt-10" style={{ color: "#5B21B6" }}>
                  Aylinor never replaces your Shariah board. It gives your scholars their time back.
                </p>
              </Reveal>
            </div>
          </section>

          {/* Trust */}
          <section style={{ backgroundColor: "#E1D3B6", borderTop: "1px solid var(--border)" }}>
            <div className="max-w-6xl mx-auto px-6 py-24">
              <Reveal className="mb-12 max-w-3xl">
                <Eyebrow>Heard from the field</Eyebrow>
                <h2 className="text-[32px] md:text-[46px] font-bold tracking-tight leading-[1.08]" style={ink}>What Shariah advisors are telling us.</h2>
              </Reveal>
              <div className="grid md:grid-cols-2 gap-5">
                {quotes.map((q, i) => (
                  <Reveal key={q} delay={i * 0.1}>
                    <figure className="relative h-full rounded-[28px] p-9" style={{ backgroundColor: "#1F3D2B", color: "#F3ECDD" }}>
                      <Quote size={34} className="mb-6" style={{ color: "#C4B5FD" }} />
                      <blockquote className="text-[19px] md:text-[21px] font-semibold leading-snug mb-7">&ldquo;{q}&rdquo;</blockquote>
                      <figcaption className="text-[13px] font-semibold" style={{ color: "#C4B5FD" }}>Shariah Advisor · Islamic Banking</figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Pricing */}
          <section id="pricing" className="scroll-mt-20" style={{ borderTop: "1px solid var(--border)" }}>
            <div className="max-w-6xl mx-auto px-6 py-24">
              <Reveal className="text-center max-w-3xl mx-auto mb-16">
                <Eyebrow>Institutional Pilot Pricing</Eyebrow>
                <h2 className="text-[32px] md:text-[46px] font-bold tracking-tight leading-[1.08] mb-5" style={ink}>
                  A demo shows you. A pilot proves it, inside your institution.
                </h2>
                <p className="text-[16px] leading-relaxed" style={soft}>
                  Start with one workflow. See the results in your own environment. Then decide.
                </p>
              </Reveal>

              <div className="grid lg:grid-cols-3 gap-5 items-stretch">
                {tiers.map((t, i) => {
                  const dark = !!t.featured;
                  return (
                    <Reveal key={t.id} delay={i * 0.1}>
                      <div
                        className={`relative h-full rounded-[28px] p-8 flex flex-col transition-transform hover:-translate-y-1 ${dark ? "shadow-[0_30px_70px_rgba(31,61,43,0.3)]" : ""}`}
                        style={dark ? { backgroundColor: "#1F3D2B", color: "#F3ECDD" } : { backgroundColor: "#F6F0E4", border: "1px solid var(--border-strong)" }}
                      >
                        {dark && (
                          <span className="absolute -top-3.5 left-8 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest" style={{ backgroundColor: "#7C3AED", color: "#FFFFFF" }}>
                            Recommended
                          </span>
                        )}
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] mb-2" style={{ color: dark ? "#C4B5FD" : "#5B21B6" }}>
                          {String(i + 1).padStart(2, "0")} · {t.days} days
                        </p>
                        <h3 className="text-[21px] font-extrabold tracking-tight leading-snug mb-6" style={{ color: dark ? "#F3ECDD" : "var(--text-primary)" }}>{t.name}</h3>
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className="text-[15px] font-bold" style={{ color: dark ? "rgba(243,236,221,0.8)" : "var(--text-muted)" }}>USD</span>
                          <span className="text-[48px] font-extrabold tracking-tight leading-none">{t.price}</span>
                        </div>
                        <p className="text-[12.5px] mb-6" style={{ color: dark ? "rgba(243,236,221,0.75)" : "var(--text-muted)" }}>One-time pilot fee · {t.days}-day engagement</p>
                        <p className="text-[17px] font-bold leading-snug mb-2" style={{ color: dark ? "#C4B5FD" : "#5B21B6" }}>{t.tagline}</p>
                        <p className="text-[14px] leading-relaxed mb-6 flex-1" style={{ color: dark ? "rgba(243,236,221,0.88)" : "var(--text-secondary)" }}>{t.intro}</p>
                        <p className="text-[12.5px] leading-relaxed mb-6 pt-5" style={{ borderTop: `1px solid ${dark ? "rgba(243,236,221,0.15)" : "var(--border)"}`, color: dark ? "rgba(243,236,221,0.82)" : "var(--text-secondary)" }}>
                          <strong style={{ color: dark ? "#F3ECDD" : "var(--text-primary)" }}>Best for:</strong> {t.bestFor}
                        </p>
                        <Link
                          href={request(t)}
                          className={`${primaryBtn} w-full`}
                          style={dark ? { backgroundColor: "#7C3AED", color: "#FFFFFF" } : { backgroundColor: "#1F3D2B", color: "#F3ECDD" }}
                        >
                          {t.cta} <ArrowRight size={14} />
                        </Link>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <Reveal className="mt-14">
                <div className="overflow-x-auto rounded-2xl" style={{ border: "1px solid var(--border-strong)", backgroundColor: "#F6F0E4" }}>
                  <table className="w-full text-left text-[13.5px] min-w-[600px]">
                    <thead>
                      <tr style={{ backgroundColor: "#1F3D2B", color: "#F3ECDD" }}>
                        <th className="px-5 py-4 font-semibold">At a glance</th>
                        {tiers.map((t) => (
                          <th key={t.id} className="px-5 py-4 font-semibold">
                            {t.short}
                            <span className="block text-[12px] font-medium" style={{ color: "#C4B5FD" }}>USD {t.price}</span>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {compare.map((r) => (
                        <tr key={r.row} style={{ borderTop: "1px solid var(--border)" }}>
                          <td className="px-5 py-3.5 font-semibold" style={ink}>{r.row}</td>
                          {r.v.map((v, j) => <td key={j} className="px-5 py-3.5" style={ink}>{v}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Urgency */}
          <section className="px-6 py-20" style={{ backgroundColor: "#E1D3B6", borderTop: "1px solid var(--border)" }}>
            <Reveal>
              <div className="relative overflow-hidden max-w-5xl mx-auto rounded-[32px] p-10 md:p-16" style={{ backgroundColor: "#1F3D2B", color: "#F3ECDD" }}>
                <span aria-hidden className="absolute -right-20 -top-20 w-72 h-72 rounded-full" style={{ border: "1px solid rgba(196,181,253,0.35)" }} />
                <span aria-hidden className="absolute -left-24 -bottom-24 w-64 h-64 rounded-full" style={{ border: "1px solid rgba(243,236,221,0.12)" }} />
                <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
                  <div>
                    <Eyebrow light>The cost of waiting</Eyebrow>
                    <h2 className="text-[30px] md:text-[42px] font-extrabold tracking-tight leading-[1.08] mb-5">
                      Every month you wait is another month of Murabaha files reviewed the old way.
                    </h2>
                    <p className="text-[16px] leading-relaxed" style={{ color: "rgba(243,236,221,0.88)" }}>
                      Another audit prepared by hand. Another evening your scholars spend on paperwork instead of judgment.
                      It doesn&apos;t have to be this way, starting this quarter.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <Link href={request(tiers[0])} className={primaryBtn} style={{ backgroundColor: "#7C3AED", color: "#FFFFFF", boxShadow: "0 14px 34px rgba(124,58,237,0.45)" }}>
                      Start with a 30-day pilot <ArrowRight size={15} />
                    </Link>
                    <Link href={CONSULT} className="inline-flex items-center justify-center gap-2 px-7 py-4 text-[14px] font-semibold rounded-xl transition-colors hover:bg-white/10" style={{ border: "1px solid rgba(243,236,221,0.3)" }}>
                      Talk to us first
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* Phases */}
          <section style={{ borderTop: "1px solid var(--border)" }}>
            <div className="max-w-6xl mx-auto px-6 py-24">
              <Reveal className="mb-14">
                <Eyebrow>Your path</Eyebrow>
                <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight leading-[1.1]" style={ink}>From pilot to partnership, at your pace</h2>
              </Reveal>
              <ol className="flex flex-col lg:flex-row items-stretch gap-3 lg:gap-0">
                {phases.map((p, i) => (
                  <li key={p.n} className="flex flex-col lg:flex-row items-center lg:flex-1">
                    <Reveal delay={i * 0.1} className="w-full h-full">
                      <div className="w-full h-full rounded-2xl p-7" style={i === 0 ? { backgroundColor: "#1F3D2B", color: "#F3ECDD" } : card}>
                        <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: i === 0 ? "#C4B5FD" : "#5B21B6" }}>{p.n}</p>
                        <h3 className="text-[19px] font-bold mb-2" style={{ color: i === 0 ? "#F3ECDD" : "var(--text-primary)" }}>{p.t}</h3>
                        <p className="text-[14px] leading-relaxed" style={{ color: i === 0 ? "rgba(243,236,221,0.85)" : "var(--text-secondary)" }}>{p.b}</p>
                      </div>
                    </Reveal>
                    {i < phases.length - 1 && (
                      <span aria-hidden className="flex items-center justify-center shrink-0 py-2 lg:py-0 lg:px-3" style={{ color: "#7C3AED" }}>
                        <ArrowDown size={20} className="lg:hidden" />
                        <ArrowRight size={20} className="hidden lg:block" />
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* FAQ */}
          <section style={{ backgroundColor: "#E1D3B6", borderTop: "1px solid var(--border)" }}>
            <div className="max-w-3xl mx-auto px-6 py-24">
              <Eyebrow>Questions</Eyebrow>
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-tight leading-[1.1] mb-10" style={ink}>Frequently asked questions</h2>
              <div className="space-y-4">
                {faqs.map((f) => (
                  <Reveal key={f.q}>
                    <div className="rounded-2xl p-6" style={card}>
                      <h3 className="text-[16px] font-bold mb-2" style={ink}>{f.q}</h3>
                      <p className="text-[14.5px] leading-[1.75]" style={soft}>{f.a}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="px-6 py-24" style={{ borderTop: "1px solid var(--border)" }}>
            <Reveal className="max-w-4xl mx-auto text-center">
              <Eyebrow>Let&apos;s begin</Eyebrow>
              <h2 className="text-[32px] md:text-[46px] font-bold tracking-tight leading-[1.06] mb-6" style={ink}>
                Give your scholars their time back.
              </h2>
              <p className="text-[16px] leading-relaxed mb-9 max-w-2xl mx-auto" style={soft}>
                Whether you are an Islamic bank or a Shariah advisory firm, one conversation is enough to see whether
                Aylinor fits. No pressure, no obligation.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <Link href={CONSULT} className={primaryBtn} style={{ backgroundColor: "#7C3AED", color: "#FFFFFF", boxShadow: "0 14px 34px rgba(124,58,237,0.35)" }}>
                  Schedule your consultation <ArrowRight size={15} />
                </Link>
                <a href="mailto:contact@daesontechnologies.online" className="btn-ghost inline-flex items-center justify-center gap-2 px-7 py-4 text-[14px] font-semibold rounded-xl">
                  <Mail size={15} /> contact@daesontechnologies.online
                </a>
              </div>
            </Reveal>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
