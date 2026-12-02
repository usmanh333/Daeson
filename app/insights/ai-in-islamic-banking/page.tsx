import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, AlertTriangle } from "lucide-react";

const SITE = "https://daesontechnologies.online";
const URL = `${SITE}/insights/ai-in-islamic-banking`;
const TITLE = "AI in Islamic Banking: 7 Uses and the Hidden Risks";
const HEADLINE = "AI in Islamic Banking: 7 Practical Uses, and the Risks Nobody Mentions";
const DESCRIPTION =
  "How AI is used in Islamic banking today, from customer service to compliance preparation, plus the risks to manage before you deploy it.";
const PUBLISHED = "2026-12-02";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "AI in Islamic banking",
    "artificial intelligence Islamic banking",
    "AI for Islamic banks",
    "Islamic banking technology",
    "AI Shariah compliance",
    "Islamic fintech AI",
    "AI risks Islamic finance",
  ],
  authors: [{ name: "Daeson Technologies", url: SITE }],
  alternates: { canonical: URL },
  openGraph: { type: "article", title: HEADLINE, description: DESCRIPTION, url: URL, siteName: "Daeson Technologies", publishedTime: PUBLISHED },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  other: {
    "article:published_time": PUBLISHED,
    "article:modified_time": PUBLISHED,
    "article:author": "Daeson Technologies",
    "article:section": "Islamic Finance",
    "article:tag": "AI in Islamic banking, Islamic fintech, Shariah compliance",
  },
};

const uses = [
  { t: "Customer service", b: "Answering routine questions about products, branches and account status, with a clear handover to staff for anything complex." },
  { t: "Document handling", b: "Sorting and organising incoming documents so the right team sees them sooner." },
  { t: "Onboarding support", b: "Helping customers complete applications and flagging incomplete submissions for staff follow-up." },
  { t: "Shariah compliance preparation", b: "Reducing the administrative work around a Shariah review, while scholars keep every decision." },
  { t: "Internal knowledge search", b: "Helping staff find the right internal policy or approved product guidance quickly." },
  { t: "Reporting", b: "Assembling recurring management and regulatory reports from structured data." },
  { t: "Fraud and anomaly monitoring", b: "Highlighting unusual activity for human investigation." },
];

const risks = [
  { t: "Treating output as a ruling", b: "AI can support Shariah work, but it cannot make Shariah determinations or carry accountability for them." },
  { t: "Data leaving your control", b: "Customer and contract data must stay within tools and terms your institution has approved." },
  { t: "Answers you can't explain", b: "If staff can't see why the AI suggested something, they can't defend it to a board or regulator." },
  { t: "Over-reliance", b: "Teams can stop checking outputs that are usually right. That is exactly when errors slip through." },
  { t: "Vendor lock-in", b: "Make sure your data and records can be exported if you change provider." },
];

const faqs = [
  { q: "How is AI used in Islamic banking?", a: "Islamic banks use AI for customer service, document handling, onboarding support, internal knowledge search, reporting, fraud monitoring and preparation work around Shariah compliance. In every Shariah-related use, scholars keep the final decision." },
  { q: "Can AI make Shariah compliance decisions?", a: "No. AI can reduce administrative work and help organise material, but Shariah determinations belong to qualified scholars and the institution's Shariah supervisory board." },
  { q: "Is AI permissible in Islamic banking?", a: "Using AI as a tool is generally treated like any other technology. Whether a specific product or use is acceptable is a question for your Shariah board, and the AI must operate within your governance framework." },
  { q: "What is the safest first AI project for an Islamic bank?", a: "A narrow, internal, measurable use, such as document organisation or internal knowledge search, with human review and clear data controls, is usually the lowest-risk place to start." },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: HEADLINE,
  description: DESCRIPTION,
  author: { "@type": "Organization", name: "Daeson Technologies", url: SITE },
  publisher: { "@id": `${SITE}/#organization` },
  url: URL,
  mainEntityOfPage: URL,
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  inLanguage: "en",
  speakable: { "@type": "SpeakableSpecification", cssSelector: [".speakable", ".answer-capsule"] },
  about: [{ "@type": "Thing", name: "Artificial intelligence" }, { "@type": "Thing", name: "Islamic banking" }],
};
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE },
    { "@type": "ListItem", position: 2, name: "Insights", item: `${SITE}/insights` },
    { "@type": "ListItem", position: 3, name: TITLE, item: URL },
  ],
};
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const H2 = "text-[24px] font-bold tracking-tight pt-4";
const P = "text-[15px] leading-[1.85]";

export default function ArticlePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      <main style={{ backgroundColor: "var(--bg-page)", minHeight: "100vh" }}>
        <section className="relative overflow-hidden pt-32 pb-16 px-6">
          <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
          <div className="max-w-3xl mx-auto relative z-10">
            <Link href="/insights" className="inline-flex items-center gap-1.5 text-[12px] font-medium mb-8" style={{ color: "var(--text-faint)" }}>
              <ArrowLeft size={12} /> Back to Insights
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest" style={{ backgroundColor: "var(--gold-muted)", color: "var(--gold)", border: "1px solid var(--gold-border)" }}>
                Islamic Finance
              </span>
              <span className="text-[11px]" style={{ color: "var(--text-faint)" }}>6 min read</span>
              <span className="text-[11px]" style={{ color: "var(--text-faint)" }}><time dateTime={PUBLISHED}>2 December 2026</time></span>
            </div>
            <h1 className="speakable text-[32px] md:text-[44px] font-extrabold leading-[1.1] tracking-tight mb-6" style={{ color: "var(--text-primary)" }}>
              {HEADLINE}
            </h1>
            <p className="text-[17px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              AI is already changing how Islamic banks work. The institutions that benefit most are the ones that know
              exactly where it helps, and exactly where it must stop.
            </p>
          </div>
        </section>
        <div style={{ borderTop: "1px solid var(--border)" }} />
        <article className="max-w-3xl mx-auto px-6 py-16">
          <div className="space-y-8" style={{ color: "var(--text-secondary)" }}>
            <div className="answer-capsule">
              <p className="text-[12px] font-bold uppercase tracking-widest mb-2" style={{ color: "var(--gold)" }}>The short answer</p>
              <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-primary)" }}>
                Islamic banks use AI for customer service, document handling, onboarding, internal search, reporting, fraud
                monitoring and the preparation work around Shariah compliance. AI can reduce administrative work, but it
                cannot make Shariah decisions: scholars and the Shariah board keep that authority.
              </p>
            </div>

            <h2 className={H2} style={{ color: "var(--text-primary)" }}>7 practical uses today</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {uses.map((u, i) => (
                <div key={u.t} className="rounded-2xl p-6" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
                  <span className="text-[12px] font-bold tracking-widest" style={{ color: "var(--gold)" }}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-[17px] font-bold mt-3 mb-1.5" style={{ color: "var(--text-primary)" }}>{u.t}</h3>
                  <p className="text-[14px] leading-relaxed">{u.b}</p>
                </div>
              ))}
            </div>

            <h2 className={H2} style={{ color: "var(--text-primary)" }}>The risks nobody mentions</h2>
            <ul className="space-y-3">
              {risks.map((r) => (
                <li key={r.t} className="flex items-start gap-3 rounded-xl p-5" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
                  <AlertTriangle size={17} className="mt-0.5 shrink-0" style={{ color: "#FCD34D" }} />
                  <span className="text-[14.5px] leading-relaxed">
                    <strong style={{ color: "var(--text-primary)" }}>{r.t}.</strong> {r.b}
                  </span>
                </li>
              ))}
            </ul>

            <h2 className={H2} style={{ color: "var(--text-primary)" }}>A safe way to start</h2>
            <ol className="space-y-3">
              {[
                "Choose one narrow, internal and measurable use",
                "Confirm data controls and your Shariah board's view before deployment",
                "Keep a person approving every consequential decision",
                "Measure the result against a baseline before expanding",
              ].map((s, i) => (
                <li key={s} className="flex items-start gap-4 text-[15px]">
                  <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-[13px] font-bold" style={{ backgroundColor: "var(--gold-muted)", color: "var(--gold)" }}>{i + 1}</span>
                  <span className="pt-1" style={{ color: "var(--text-primary)" }}>{s}</span>
                </li>
              ))}
            </ol>
            <p className={P}>
              Wondering whether your team can simply use ChatGPT or Claude? Read{" "}
              <Link href="/insights/chatgpt-claude-shariah-compliance-risks" className="underline underline-offset-2" style={{ color: "var(--gold)" }}>
                why they aren&apos;t your Shariah officer
              </Link>
              .
            </p>

            <h2 className={H2} style={{ color: "var(--text-primary)" }}>Frequently asked questions</h2>
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl p-6" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
                <h3 className="text-[16px] font-semibold mb-2" style={{ color: "var(--text-primary)" }}>{f.q}</h3>
                <p className="text-[14.5px] leading-[1.8]">{f.a}</p>
              </div>
            ))}

            <div className="rounded-2xl p-8" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--gold-border)" }}>
              <p className="text-[15px] font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Planning AI for your Islamic bank?</p>
              <p className="text-[14px] mb-5">Join the workshop &ldquo;AI in Islamic Banking: Hype vs Reality&rdquo;, or talk to us about Islamic fintech consultancy.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/workshops" className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-bold rounded-xl" style={{ backgroundColor: "var(--purple-fill)", color: "#FFFFFF" }}>
                  See workshops <ArrowRight size={14} />
                </Link>
                <Link href="/consultancy" className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-semibold rounded-xl" style={{ border: "1px solid var(--border-strong)", color: "var(--text-primary)" }}>
                  <Check size={14} /> Consultancy
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
