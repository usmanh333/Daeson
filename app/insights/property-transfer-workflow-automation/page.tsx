import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowDown } from "lucide-react";

const SITE = "https://daesontechnologies.online";
const URL = `${SITE}/insights/property-transfer-workflow-automation`;
const TITLE = "How Software Automates Property Transfer Workflows";
const DESCRIPTION =
  "How software can automate property transfer workflows: document collection, checks, payments, signatures, status updates and handover, step by step.";
const PUBLISHED = "2026-12-02";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "property transfer workflow automation",
    "automate property transfer",
    "real estate transaction workflow software",
    "property closing workflow",
    "real estate workflow automation",
    "conveyancing workflow software",
    "real estate deal pipeline",
  ],
  authors: [{ name: "Daeson Technologies", url: SITE }],
  alternates: { canonical: URL },
  openGraph: { type: "article", title: TITLE, description: DESCRIPTION, url: URL, siteName: "Daeson Technologies", publishedTime: PUBLISHED },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  other: {
    "article:published_time": PUBLISHED,
    "article:modified_time": PUBLISHED,
    "article:author": "Daeson Technologies",
    "article:section": "Real Estate Operations",
    "article:tag": "property transfer, real estate workflow automation, PropTech",
  },
};

const stages = [
  { stage: "Offer accepted", auto: "Create the transaction record, assign an owner, start the checklist", manual: "Agreeing commercial terms" },
  { stage: "Documents", auto: "Request documents, track what's missing, send reminders", manual: "Judging whether documents are adequate" },
  { stage: "Checks and due diligence", auto: "Track each check's status and deadlines", manual: "Legal review and professional judgment" },
  { stage: "Payments", auto: "Record payment milestones and flag overdue items", manual: "Approving and releasing funds" },
  { stage: "Agreements and signatures", auto: "Route documents for e-signature and record completion", manual: "Negotiating final wording" },
  { stage: "Registration and handover", auto: "Track registration status, schedule handover, update buyer and investors", manual: "Official registration, which varies by jurisdiction" },
];

const faqs = [
  { q: "How can software automate property transfer workflows?", a: "Software automates the coordination around a property transfer: creating the transaction record, requesting and tracking documents, sending reminders, routing agreements for e-signature, recording payment milestones, and keeping buyers, sellers and investors updated on status. Legal review, approvals and official registration remain human or government steps." },
  { q: "Can the whole property transfer process be automated?", a: "No. Legal review, payment approvals and official registration involve professional judgment or government processes that vary by jurisdiction. Software removes the manual chasing and gives everyone a single, current view of progress." },
  { q: "What is the biggest benefit of automating property transfers?", a: "Visibility. Every party can see what stage a transaction is at and what is outstanding, so fewer deals stall because nobody owned the next step." },
  { q: "Do I need custom software for property transfer automation?", a: "Not always. Many firms start by configuring an existing real estate platform or CRM. Custom development makes sense when your transfer process, markets or integrations are specific enough that standard tools need heavy workarounds." },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  author: { "@type": "Organization", name: "Daeson Technologies", url: SITE },
  publisher: { "@id": `${SITE}/#organization` },
  url: URL,
  mainEntityOfPage: URL,
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  inLanguage: "en",
  speakable: { "@type": "SpeakableSpecification", cssSelector: [".speakable", ".answer-capsule"] },
  about: [{ "@type": "Thing", name: "Property transfer" }, { "@type": "Thing", name: "Workflow automation" }],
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
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest" style={{ backgroundColor: "var(--blue-muted)", color: "var(--blue)", border: "1px solid var(--blue-border)" }}>
                Real Estate Operations
              </span>
              <span className="text-[11px]" style={{ color: "var(--text-faint)" }}>6 min read</span>
              <span className="text-[11px]" style={{ color: "var(--text-faint)" }}><time dateTime={PUBLISHED}>2 December 2026</time></span>
            </div>
            <h1 className="speakable text-[32px] md:text-[44px] font-extrabold leading-[1.1] tracking-tight mb-6" style={{ color: "var(--text-primary)" }}>
              {TITLE}
            </h1>
            <p className="text-[17px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Property transfers rarely stall because of one big problem. They stall because of dozens of small handoffs
              nobody is tracking.
            </p>
          </div>
        </section>
        <div style={{ borderTop: "1px solid var(--border)" }} />
        <article className="max-w-3xl mx-auto px-6 py-16">
          <div className="space-y-8" style={{ color: "var(--text-secondary)" }}>
            <div className="answer-capsule">
              <p className="text-[12px] font-bold uppercase tracking-widest mb-2" style={{ color: "var(--blue)" }}>The short answer</p>
              <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-primary)" }}>
                Software automates the coordination around a property transfer: creating the transaction record,
                requesting and tracking documents, sending reminders, routing agreements for e-signature, recording
                payment milestones and keeping every party updated. Legal review, approvals and official registration
                stay with people and authorities.
              </p>
            </div>

            <h2 className={H2} style={{ color: "var(--text-primary)" }}>The transfer workflow, stage by stage</h2>
            <ol>
              {stages.map((s, i) => (
                <li key={s.stage}>
                  <div className="rounded-2xl p-6" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold" style={{ backgroundColor: "var(--purple-fill)", color: "#FFFFFF" }}>{i + 1}</span>
                      <h3 className="text-[17px] font-bold" style={{ color: "var(--text-primary)" }}>{s.stage}</h3>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3 text-[14px]">
                      <div className="rounded-xl p-4" style={{ backgroundColor: "var(--blue-muted)" }}>
                        <p className="text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--blue)" }}>Software handles</p>
                        <p style={{ color: "var(--text-primary)" }}>{s.auto}</p>
                      </div>
                      <div className="rounded-xl p-4" style={{ border: "1px solid var(--border)" }}>
                        <p className="text-[10px] font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--text-faint)" }}>People still own</p>
                        <p>{s.manual}</p>
                      </div>
                    </div>
                  </div>
                  {i < stages.length - 1 && <div aria-hidden className="flex justify-center py-1.5" style={{ color: "var(--blue)" }}><ArrowDown size={16} /></div>}
                </li>
              ))}
            </ol>

            <h2 className={H2} style={{ color: "var(--text-primary)" }}>Where firms see the biggest difference</h2>
            <p className={P}>
              The largest gain is usually visibility. When buyers, sellers, agents and investors can all see the current
              stage and what is outstanding, fewer transactions stall because nobody owned the next step. Fewer
              status-update calls is a close second.
            </p>
            <p className={P}>
              Connected real estate platforms such as{" "}
              <Link href="/luxeproperty-ai" className="underline underline-offset-2" style={{ color: "var(--blue)" }}>LuxeProperty AI</Link>{" "}
              bring deals, teams and investors onto one live system, which is the foundation transfer automation builds on.
              For the wider picture, read{" "}
              <Link href="/insights/real-estate-workflow-automation" className="underline underline-offset-2" style={{ color: "var(--blue)" }}>
                how to automate real estate workflows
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

            <div className="rounded-2xl p-8" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
              <p className="text-[15px] font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Map your transfer workflow with us</p>
              <p className="text-[14px] mb-5">Join the workshop &ldquo;Real Estate Workflow Automation: From Enquiry to Property Transfer&rdquo;, or book a consultancy session.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/workshops" className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-bold rounded-xl" style={{ backgroundColor: "var(--purple-fill)", color: "#FFFFFF" }}>
                  See workshops <ArrowRight size={14} />
                </Link>
                <Link href="/consultancy" className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-semibold rounded-xl" style={{ border: "1px solid var(--border-strong)", color: "var(--text-primary)" }}>
                  Consultancy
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
