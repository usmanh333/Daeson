import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, ArrowDown, Landmark, Cpu, Check, X } from "lucide-react";
import { GOLD } from "@/lib/services";

const SITE = "https://daesontechnologies.online";
const URL = `${SITE}/consultancy`;
const TITLE = "Islamic Fintech & IT Consultancy, Worldwide";
const DESCRIPTION =
  "Islamic fintech consultancy and IT consultancy for banks, fintechs and enterprises worldwide. Avoid costly product rework, structuring delays and technology dead ends.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Islamic fintech consultancy",
    "Islamic fintech consulting",
    "Shariah compliant product consulting",
    "Islamic banking technology consultant",
    "IT consultancy",
    "AI consultancy",
    "fintech product structuring",
    "digital transformation consulting",
    "Islamic finance technology advisory",
    "Daeson Technologies consultancy",
  ],
  alternates: { canonical: URL },
  openGraph: { type: "website", title: `${TITLE} | Daeson Technologies`, description: DESCRIPTION, url: URL, siteName: "Daeson Technologies" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const tracks = [
  {
    icon: <Landmark size={20} />,
    label: "Track 01",
    title: "Islamic Fintech Consultancy",
    who: "Islamic banks, Islamic windows, Islamic fintech founders and Shariah advisory firms",
    body:
      "Turn an Islamic finance idea into a product that can actually be built, approved and launched, without months lost to rework between your product, technology and Shariah teams.",
    items: [
      "Product and workflow design for Shariah-compliant offerings",
      "Translating approved Shariah structures into system requirements",
      "Preparing clear documentation for your Shariah board and advisers",
      "Governance, audit-readiness and record-keeping by design",
      "Technology and vendor selection for Islamic finance operations",
      "Go-to-market readiness for new markets and regulators",
    ],
  },
  {
    icon: <Cpu size={20} />,
    label: "Track 02",
    title: "IT & AI Consultancy",
    who: "SMEs, enterprises, real estate firms and fintechs, worldwide",
    body:
      "Independent technology advice before you spend: what to build, buy or extend, how to adopt AI responsibly, and how to avoid systems that become expensive dead ends.",
    items: [
      "Technology strategy and architecture reviews",
      "AI readiness and responsible AI adoption plans",
      "Build, buy or extend decisions and vendor evaluation",
      "Workflow automation and integration planning",
      "Security, access control and data-handling reviews",
      "Digital transformation roadmaps, phased and measurable",
    ],
  },
];

const pains = [
  "Months of back-and-forth between product, tech and Shariah teams",
  "Building first, then discovering the structure needs to change",
  "Vendors selling features instead of solving your workflow",
  "AI pilots that never reach production",
  "Documentation scattered across emails when the board or auditor asks",
];

const steps = [
  { n: "1", title: "Discovery call", body: "A focused conversation about your goal, constraints and timeline." },
  { n: "2", title: "Assessment", body: "We review your product, workflows and systems and map the gaps." },
  { n: "3", title: "Clear plan", body: "A written recommendation: what to do, in what order, and why." },
  { n: "4", title: "Support", body: "Optional hands-on help through build, launch and beyond." },
];

const formats = [
  { title: "Discovery session", body: "One focused session to understand your situation and outline the right next step." },
  { title: "Advisory sprint", body: "A short, defined engagement that ends with a written plan you can act on." },
  { title: "Ongoing advisory", body: "Continued senior support while your team builds, launches and scales." },
];

const faqs = [
  {
    q: "What is Islamic fintech consultancy?",
    a: "Islamic fintech consultancy helps banks, Islamic windows and fintech companies design, build and launch Shariah-compliant financial products and the technology behind them. It covers product and workflow design, system requirements, governance and documentation, and technology choices.",
  },
  {
    q: "Do you issue Shariah rulings or fatwas?",
    a: "No. Shariah rulings come from qualified scholars and your Shariah supervisory board. Daeson Technologies works alongside your Shariah advisers on the product, technology and governance side, so approved structures can be implemented correctly and documented clearly.",
  },
  {
    q: "Do you work with clients outside Pakistan?",
    a: "Yes. We work with clients worldwide, including the UAE and GCC, the UK, Europe and North America. Most consultancy work is delivered remotely, with on-site sessions by arrangement.",
  },
  {
    q: "How is IT consultancy different from hiring a software vendor?",
    a: "A vendor usually recommends what it sells. Our consultancy starts with your workflow and goals, then recommends whether to build, buy or extend, even when the answer is a product we don't make.",
  },
  {
    q: "How do I start?",
    a: "Book a discovery session through our contact page. We will understand your goal and recommend the right format before any commitment.",
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${URL}#islamic-fintech`,
      name: "Islamic Fintech Consultancy",
      serviceType: "Islamic fintech consultancy",
      description: tracks[0].body,
      provider: { "@id": `${SITE}/#organization` },
      areaServed: "Worldwide",
      url: URL,
    },
    {
      "@type": "Service",
      "@id": `${URL}#it-ai`,
      name: "IT & AI Consultancy",
      serviceType: "IT consultancy",
      description: tracks[1].body,
      provider: { "@id": `${SITE}/#organization` },
      areaServed: "Worldwide",
      url: URL,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Consultancy", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] mb-5" style={{ color: "var(--text-muted)" }}>
      <span className="w-6 h-px" style={{ backgroundColor: GOLD }} />
      {children}
    </p>
  );
}

export default function ConsultancyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <div className="section-light home-white">
        <Navbar />
        <main style={{ backgroundColor: "var(--bg-page)" }}>

          {/* Hero */}
          <section className="relative overflow-hidden">
            <svg aria-hidden className="absolute -right-40 -top-24 w-[640px] h-[640px] pointer-events-none hidden md:block" viewBox="0 0 640 640" fill="none">
              <circle cx="320" cy="320" r="319" stroke="rgba(31,61,43,0.07)" />
              <circle cx="320" cy="320" r="230" stroke="rgba(139,92,246,0.35)" />
              <circle cx="320" cy="320" r="140" stroke="rgba(31,61,43,0.07)" />
            </svg>
            <div className="relative max-w-6xl mx-auto px-6 pt-36 pb-24">
              <div className="hero-in"><Eyebrow>Consultancy · Worldwide</Eyebrow></div>
              <h1
                className="speakable hero-in text-[40px] md:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.04] mb-7 max-w-4xl"
                style={{ color: "var(--text-primary)", animationDelay: "80ms" }}
              >
                Stop losing months to product structuring.
                <span style={{ color: "var(--text-muted)" }}> Get it right before you build.</span>
              </h1>
              <p className="hero-in text-[17px] md:text-[18px] leading-[1.7] max-w-2xl mb-10" style={{ color: "var(--text-secondary)", animationDelay: "160ms" }}>
                Islamic fintech consultancy and IT consultancy for banks, fintechs and enterprises worldwide. We help
                you avoid rework, delays and technology dead ends, so your team spends its time launching, not
                untangling.
              </p>
              <div className="hero-in flex flex-col sm:flex-row gap-3" style={{ animationDelay: "240ms" }}>
                <Link href="/contact?interest=Islamic%20Fintech%20Consultancy" className="btn-solid inline-flex items-center justify-center gap-2 px-7 py-4 text-[14px] font-bold rounded-xl">
                  Book a discovery session <ArrowRight size={15} />
                </Link>
                <a href="#services" className="btn-ghost inline-flex items-center justify-center gap-2 px-7 py-4 text-[14px] font-semibold rounded-xl">
                  See consultancy services <ArrowDown size={15} />
                </a>
              </div>
            </div>
          </section>

          {/* Pains */}
          <section style={{ backgroundColor: "#E1D3B6", borderTop: "1px solid var(--border)" }}>
            <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[1fr_1.3fr] gap-10 items-start">
              <div>
                <Eyebrow>Sound familiar?</Eyebrow>
                <h2 className="text-[30px] md:text-[38px] font-bold tracking-tight leading-[1.1]" style={{ color: "var(--text-primary)" }}>
                  Where Islamic fintech and technology projects lose time
                </h2>
              </div>
              <ul className="space-y-3">
                {pains.map((p) => (
                  <li key={p} className="flex items-start gap-3 rounded-xl p-4 text-[14.5px]" style={{ backgroundColor: "#F6F0E4", border: "1px solid var(--border)", color: "var(--text-primary)" }}>
                    <X size={16} className="mt-0.5 shrink-0" style={{ color: "#991B1B" }} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Tracks */}
          <section id="services" className="scroll-mt-24" style={{ borderTop: "1px solid var(--border)" }}>
            <div className="max-w-6xl mx-auto px-6 py-24">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <Eyebrow>Consultancy Services</Eyebrow>
                <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight leading-[1.1] mb-4" style={{ color: "var(--text-primary)" }}>
                  Two tracks, one goal: launch with confidence
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {tracks.map((t, i) => (
                  <div
                    key={t.title}
                    className="relative overflow-hidden rounded-3xl p-9 flex flex-col"
                    style={i === 0 ? { backgroundColor: "#1F3D2B", color: "#F3ECDD" } : { backgroundColor: "#F6F0E4", border: "1px solid var(--border-strong)" }}
                  >
                    <span aria-hidden className="absolute -right-16 -top-16 w-48 h-48 rounded-full" style={{ border: `1px solid ${i === 0 ? "rgba(196,181,253,0.4)" : "rgba(31,61,43,0.10)"}` }} />
                    <div className="flex items-center justify-between mb-8">
                      <span className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ border: `1px solid ${i === 0 ? "rgba(243,236,221,0.3)" : "var(--border-strong)"}`, color: i === 0 ? "#C4B5FD" : "#5B21B6" }}>
                        {t.icon}
                      </span>
                      <span className="text-[11px] font-bold tracking-widest uppercase" style={{ color: i === 0 ? "#C4B5FD" : "#5B21B6" }}>{t.label}</span>
                    </div>
                    <h3 className="text-[26px] font-extrabold tracking-tight mb-2" style={{ color: i === 0 ? "#F3ECDD" : "var(--text-primary)" }}>{t.title}</h3>
                    <p className="text-[12.5px] font-semibold mb-5" style={{ color: i === 0 ? "rgba(243,236,221,0.8)" : "var(--text-muted)" }}>For: {t.who}</p>
                    <p className="text-[14.5px] leading-relaxed mb-7" style={{ color: i === 0 ? "rgba(243,236,221,0.88)" : "var(--text-secondary)" }}>{t.body}</p>
                    <ul className="space-y-2.5 flex-1">
                      {t.items.map((it) => (
                        <li key={it} className="flex items-start gap-3 text-[14px]" style={{ color: i === 0 ? "#F3ECDD" : "var(--text-primary)" }}>
                          <Check size={15} className="mt-0.5 shrink-0" style={{ color: i === 0 ? "#C4B5FD" : "#5B21B6" }} />
                          {it}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/contact?interest=${encodeURIComponent(i === 0 ? "Islamic Fintech Consultancy" : "IT Consultancy")}`}
                      className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-bold rounded-xl transition-colors hover:!bg-[#6D28D9]"
                      style={{ backgroundColor: "#7C3AED", color: "#FFFFFF" }}
                    >
                      Discuss {t.title} <ArrowRight size={14} />
                    </Link>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl p-6 flex items-start gap-4" style={{ backgroundColor: "#F6F0E4", border: "1px solid var(--border)" }}>
                <Landmark size={18} className="mt-0.5 shrink-0" style={{ color: "#5B21B6" }} />
                <p className="text-[14px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  <strong style={{ color: "var(--text-primary)" }}>Our role is clear.</strong> Shariah rulings come from qualified
                  scholars and your Shariah supervisory board. We work alongside your advisers on the product, technology and
                  governance side, so approved structures are implemented correctly and documented clearly.
                </p>
              </div>
            </div>
          </section>

          {/* Process */}
          <section style={{ backgroundColor: "#E1D3B6", borderTop: "1px solid var(--border)" }}>
            <div className="max-w-6xl mx-auto px-6 py-24">
              <div className="mb-14">
                <Eyebrow>How It Works</Eyebrow>
                <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight leading-[1.1]" style={{ color: "var(--text-primary)" }}>
                  From first call to clear plan
                </h2>
              </div>
              <ol className="flex flex-col lg:flex-row items-stretch gap-3 lg:gap-0">
                {steps.map((s, i) => (
                  <li key={s.n} className="flex flex-col lg:flex-row items-center lg:flex-1">
                    <div className="w-full h-full rounded-2xl p-7" style={{ backgroundColor: "#F6F0E4", border: "1px solid var(--border)" }}>
                      <span className="w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-bold mb-6" style={{ backgroundColor: "#1F3D2B", color: "#F3ECDD" }}>{s.n}</span>
                      <h3 className="text-[18px] font-bold tracking-tight mb-2" style={{ color: "var(--text-primary)" }}>{s.title}</h3>
                      <p className="text-[13.5px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>{s.body}</p>
                    </div>
                    {i < steps.length - 1 && (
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

          {/* Formats */}
          <section style={{ borderTop: "1px solid var(--border)" }}>
            <div className="max-w-6xl mx-auto px-6 py-24">
              <div className="mb-14">
                <Eyebrow>Engagement Formats</Eyebrow>
                <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight leading-[1.1]" style={{ color: "var(--text-primary)" }}>
                  Choose the depth you need
                </h2>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                {formats.map((f, i) => (
                  <div key={f.title} className="rounded-2xl p-7" style={{ backgroundColor: "#F6F0E4", border: "1px solid var(--border)" }}>
                    <span className="text-[12px] font-bold tracking-widest" style={{ color: "#5B21B6" }}>{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="text-[19px] font-bold tracking-tight mt-5 mb-2" style={{ color: "var(--text-primary)" }}>{f.title}</h3>
                    <p className="text-[14px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>{f.body}</p>
                  </div>
                ))}
              </div>
              <p className="text-[14px] mt-8" style={{ color: "var(--text-secondary)" }}>
                Prefer to learn as a team first? See our{" "}
                <Link href="/workshops" className="underline underline-offset-2 font-semibold" style={{ color: "#5B21B6" }}>workshops</Link>.
              </p>
            </div>
          </section>

          {/* FAQ */}
          <section style={{ backgroundColor: "#E1D3B6", borderTop: "1px solid var(--border)" }}>
            <div className="max-w-3xl mx-auto px-6 py-24">
              <Eyebrow>Questions</Eyebrow>
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-tight leading-[1.1] mb-10" style={{ color: "var(--text-primary)" }}>
                Frequently asked questions
              </h2>
              <div className="space-y-4">
                {faqs.map((f) => (
                  <div key={f.q} className="rounded-2xl p-6" style={{ backgroundColor: "#F6F0E4", border: "1px solid var(--border)" }}>
                    <h3 className="text-[16px] font-bold mb-2" style={{ color: "var(--text-primary)" }}>{f.q}</h3>
                    <p className="text-[14.5px] leading-[1.75]" style={{ color: "var(--text-secondary)" }}>{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="px-6 py-24" style={{ borderTop: "1px solid var(--border)" }}>
            <div className="relative overflow-hidden max-w-5xl mx-auto rounded-[32px] p-10 md:p-16 text-center" style={{ backgroundColor: "#1F3D2B" }}>
              <span aria-hidden className="absolute -left-24 -bottom-24 w-72 h-72 rounded-full" style={{ border: "1px solid rgba(196,181,253,0.35)" }} />
              <h2 className="relative text-[30px] md:text-[42px] font-bold tracking-tight leading-[1.1] mb-5" style={{ color: "#F3ECDD" }}>
                One conversation can save months.
              </h2>
              <p className="relative text-[16px] leading-relaxed mb-9 max-w-xl mx-auto" style={{ color: "rgba(243,236,221,0.85)" }}>
                Tell us what you are building and where it is stuck. We will tell you honestly what we would do next.
              </p>
              <Link
                href="/contact?interest=Islamic%20Fintech%20Consultancy"
                className="relative inline-flex items-center gap-2 px-8 py-4 text-[15px] font-bold rounded-xl transition-colors hover:!bg-[#6D28D9]"
                style={{ backgroundColor: "#7C3AED", color: "#FFFFFF" }}
              >
                Book a discovery session <ArrowRight size={15} />
              </Link>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
