import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, ArrowRight, AlertTriangle, Check, X } from "lucide-react";

const SITE = "https://daesontechnologies.online";
const URL = `${SITE}/insights/chatgpt-claude-shariah-compliance-risks`;
const TITLE = "ChatGPT and Claude Aren't Your Shariah Officer";
const HEADLINE = "ChatGPT and Claude Are Not Your Shariah Officer: 6 Risks Islamic Banks Overlook";
const DESCRIPTION =
  "Is it safe to use ChatGPT or Claude for Shariah compliance? Six risks Islamic banks overlook, from confident wrong answers to missing audit trails.";
const PUBLISHED = "2026-12-02";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "ChatGPT Shariah compliance",
    "Claude Islamic finance",
    "AI chatbot Shariah risks",
    "is ChatGPT halal compliance",
    "AI in Islamic banking risks",
    "Shariah compliance AI",
    "generative AI Islamic finance",
    "AI hallucination compliance",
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
    "article:tag": "ChatGPT, Claude, Shariah compliance, AI risks, Islamic banking",
  },
};

const risks = [
  {
    title: "Confident answers that are wrong",
    body: "General AI assistants can produce fluent, convincing answers that are incorrect. NIST names this risk \"confabulation\". In Shariah work, a confident wrong answer is more dangerous than no answer, because it can lead a reviewer to skip the check they would otherwise have made.",
  },
  {
    title: "No accountability for the decision",
    body: "A chatbot carries no Shariah authority and takes no responsibility for its output. Accountability stays with your scholars and Shariah supervisory board, so every AI suggestion still needs a qualified person to verify it.",
  },
  {
    title: "A chat history is not an audit trail",
    body: "Regulators, auditors and boards need to see what was reviewed, what was decided, by whom and when. A conversation log in a general chatbot is not a governance record your institution controls.",
  },
  {
    title: "Your data may leave your control",
    body: "How a chatbot stores and uses what you paste depends on the product, plan and settings your team uses. Before any contract or customer data goes in, check your institution's policy and the tool's data terms.",
  },
  {
    title: "It doesn't know your approved positions",
    body: "Your institution follows specific standards, approved structures and local regulation. A general assistant doesn't know them unless someone supplies them correctly every time, and jurisdictions differ.",
  },
  {
    title: "Ask twice, get two answers",
    body: "The same question can produce different answers on different days. Consistency across reviewers, branches and time is a basic requirement of Shariah governance, not a nice-to-have.",
  },
];

const fit = [
  { ok: true, t: "Drafting a first version of an internal email or summary" },
  { ok: true, t: "Explaining a general Islamic finance concept for training" },
  { ok: true, t: "Brainstorming questions to raise with your Shariah adviser" },
  { ok: false, t: "Deciding whether a contract is Shariah compliant" },
  { ok: false, t: "Pasting customer or contract data without checking data terms" },
  { ok: false, t: "Treating its output as your governance record" },
];

const faqs = [
  { q: "Can ChatGPT or Claude tell me if a contract is Shariah compliant?", a: "No. They can help with drafting and general research, but they cannot make or take responsibility for Shariah determinations. Compliance decisions belong to qualified scholars and your Shariah supervisory board." },
  { q: "Is it safe to paste Islamic finance contracts into ChatGPT?", a: "It depends on the product, plan and settings you use, and on your institution's own data policy. Check both before sharing any contract or customer information." },
  { q: "Should Islamic banks avoid AI entirely?", a: "No. AI can reduce administrative work and help teams prepare and organise material. The key is using it within clear governance, with human approval on every Shariah decision and records your institution controls." },
  { q: "What is different about a purpose-built Shariah compliance platform?", a: "A purpose-built platform is designed around governance from the start: scholars keep the final decision and the institution keeps an auditable record. We show how Aylinor approaches this live in our flagship workshop." },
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
  about: [
    { "@type": "Thing", name: "Generative AI" },
    { "@type": "Thing", name: "Shariah compliance" },
    { "@type": "Thing", name: "Islamic banking" },
  ],
  citation: ["https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf"],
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
                Islamic Finance · AI
              </span>
              <span className="text-[11px]" style={{ color: "var(--text-faint)" }}>7 min read</span>
              <span className="text-[11px]" style={{ color: "var(--text-faint)" }}><time dateTime={PUBLISHED}>2 December 2026</time></span>
            </div>
            <h1 className="speakable text-[32px] md:text-[44px] font-extrabold leading-[1.1] tracking-tight mb-6" style={{ color: "var(--text-primary)" }}>
              {HEADLINE}
            </h1>
            <p className="text-[17px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Your team is probably already using AI chatbots. They are remarkable tools. They were also never built to
              carry Shariah accountability, and that gap is where the risk lives.
            </p>
          </div>
        </section>
        <div style={{ borderTop: "1px solid var(--border)" }} />
        <article className="max-w-3xl mx-auto px-6 py-16">
          <div className="space-y-8" style={{ color: "var(--text-secondary)" }}>
            <div className="answer-capsule">
              <p className="text-[12px] font-bold uppercase tracking-widest mb-2" style={{ color: "var(--gold)" }}>The short answer</p>
              <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-primary)" }}>
                ChatGPT and Claude are useful for drafting and general research, but they are not designed to make or take
                responsibility for Shariah decisions. They can be confidently wrong, they do not keep a governance record
                your institution controls, and data handling depends on how they are set up. Use them as a starting point
                that a qualified person checks, never as the decision.
              </p>
            </div>

            <h2 className={H2} style={{ color: "var(--text-primary)" }}>Six risks Islamic banks overlook</h2>
            <div className="space-y-4">
              {risks.map((r, i) => (
                <div key={r.title} className="rounded-2xl p-6 flex gap-5" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
                  <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-[14px] font-bold" style={{ backgroundColor: "var(--gold-muted)", color: "var(--gold)", border: "1px solid var(--gold-border)" }}>
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-bold mb-1.5" style={{ color: "var(--text-primary)" }}>{r.title}</h3>
                    <p className="text-[14.5px] leading-[1.75]">{r.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className={H2} style={{ color: "var(--text-primary)" }}>Where chatbots fit, and where they don&apos;t</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {fit.map((f) => (
                <div key={f.t} className="flex items-start gap-3 rounded-xl p-4 text-[14px]" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
                  {f.ok ? <Check size={16} className="mt-0.5 shrink-0" style={{ color: "#4ADE80" }} /> : <X size={16} className="mt-0.5 shrink-0" style={{ color: "#FCA5A5" }} />}
                  {f.t}
                </div>
              ))}
            </div>

            <h2 className={H2} style={{ color: "var(--text-primary)" }}>So what does a purpose-built approach change?</h2>
            <p className={P}>
              The question isn&apos;t whether Islamic finance should use AI. It is whether the AI is built around the way
              Shariah governance actually works: scholars keep the final decision, institutions stay accountable, and the
              record of every decision belongs to the institution, not to a chat window.
            </p>
            <p className={P}>
              That is the thinking behind{" "}
              <Link href="/aylinor" className="underline underline-offset-2" style={{ color: "var(--gold)" }}>Aylinor</Link>.
              We don&apos;t publish how it works. We show it live, to the people who would use it.
            </p>

            <div className="rounded-2xl p-7 flex gap-4" style={{ backgroundColor: "var(--gold-muted)", border: "1px solid var(--gold-border)" }}>
              <AlertTriangle size={20} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
              <div>
                <p className="text-[16px] font-bold mb-2" style={{ color: "var(--text-primary)" }}>See it live: the flagship workshop</p>
                <p className="text-[14.5px] leading-relaxed mb-5">
                  &ldquo;ChatGPT and Claude Are Not Your Shariah Officer&rdquo; is a live session for Shariah officers,
                  compliance heads and Islamic banking leaders, including a first look at Aylinor.
                </p>
                <Link
                  href="/workshops"
                  className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-bold rounded-xl"
                  style={{ backgroundColor: "var(--purple-fill)", color: "#FFFFFF" }}
                >
                  Explore the workshop <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <h2 className={H2} style={{ color: "var(--text-primary)" }}>Frequently asked questions</h2>
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl p-6" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
                <h3 className="text-[16px] font-semibold mb-2" style={{ color: "var(--text-primary)" }}>{f.q}</h3>
                <p className="text-[14.5px] leading-[1.8]">{f.a}</p>
              </div>
            ))}

            <p className="text-[13px]" style={{ color: "var(--text-faint)" }}>
              Further reading: the{" "}
              <a href="https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                NIST Generative AI Profile
              </a>{" "}
              on confabulation, privacy and information integrity. ChatGPT and Claude are products of OpenAI and Anthropic
              respectively; this article is independent commentary.
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
