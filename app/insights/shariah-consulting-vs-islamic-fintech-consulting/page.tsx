import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowDown } from "lucide-react";

const SITE = "https://daesontechnologies.online";
const URL = `${SITE}/insights/shariah-consulting-vs-islamic-fintech-consulting`;
const TITLE = "Shariah Consulting vs Islamic Fintech Consulting";
const HEADLINE = "Shariah Consulting vs Islamic Fintech Consulting: Which Does Your Product Need?";
const DESCRIPTION =
  "Shariah consultants issue rulings; Islamic fintech consultants turn approved structures into products. When you need each, and how they work together.";
const PUBLISHED = "2026-12-02";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Shariah consulting",
    "Shariah consultant",
    "Islamic fintech consulting",
    "Islamic fintech consultancy",
    "Shariah advisory services",
    "Islamic finance product structuring",
    "Shariah compliant fintech",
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
    "article:tag": "Shariah consulting, Islamic fintech consulting, Shariah advisory",
  },
};

const table = [
  ["Main question", "Is this structure permissible?", "How do we build, launch and run it?"],
  ["Who provides it", "Qualified Shariah scholars and advisory firms", "Product, technology and operations specialists"],
  ["Typical output", "Rulings, certification, Shariah review", "Product design, system requirements, technology plan"],
  ["Authority", "Shariah decisions", "Implementation and execution"],
];

const flow = [
  { who: "Product idea", what: "Your team defines what customers need" },
  { who: "Shariah consulting", what: "Scholars confirm a permissible structure" },
  { who: "Islamic fintech consulting", what: "The approved structure becomes a buildable product" },
  { who: "Launch and governance", what: "Clear records keep the product compliant over time" },
];

const faqs = [
  { q: "What does a Shariah consultant do?", a: "A Shariah consultant, usually a qualified scholar or Shariah advisory firm, assesses whether financial products and structures are permissible, provides rulings and certification, and supports the Shariah supervisory board." },
  { q: "What does an Islamic fintech consultant do?", a: "An Islamic fintech consultant helps turn approved Shariah structures into products that can be built and launched: product and workflow design, system requirements, technology choices, governance and documentation." },
  { q: "Do I need both?", a: "Usually yes. Shariah consulting decides what is permissible; Islamic fintech consulting makes sure it is implemented correctly. Using one without the other is a common cause of delays and rework." },
  { q: "Does Daeson Technologies provide Shariah rulings?", a: "No. Daeson Technologies provides Islamic fintech and IT consultancy and works alongside your Shariah advisers. Shariah rulings come from qualified scholars and your Shariah board." },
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
  about: [{ "@type": "Thing", name: "Shariah advisory" }, { "@type": "Thing", name: "Islamic fintech" }],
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
              <span className="text-[11px]" style={{ color: "var(--text-faint)" }}>5 min read</span>
              <span className="text-[11px]" style={{ color: "var(--text-faint)" }}><time dateTime={PUBLISHED}>2 December 2026</time></span>
            </div>
            <h1 className="speakable text-[32px] md:text-[44px] font-extrabold leading-[1.1] tracking-tight mb-6" style={{ color: "var(--text-primary)" }}>
              {HEADLINE}
            </h1>
            <p className="text-[17px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Many Islamic fintech projects stall in the gap between &ldquo;the scholars approved it&rdquo; and &ldquo;we
              can actually build it&rdquo;. Knowing which kind of consulting you need closes that gap.
            </p>
          </div>
        </section>
        <div style={{ borderTop: "1px solid var(--border)" }} />
        <article className="max-w-3xl mx-auto px-6 py-16">
          <div className="space-y-8" style={{ color: "var(--text-secondary)" }}>
            <div className="answer-capsule">
              <p className="text-[12px] font-bold uppercase tracking-widest mb-2" style={{ color: "var(--gold)" }}>The short answer</p>
              <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-primary)" }}>
                Shariah consulting decides whether a financial structure is permissible; it is provided by qualified
                scholars. Islamic fintech consulting turns an approved structure into a product that can be built, launched
                and governed. Most Islamic fintech products need both, working together.
              </p>
            </div>

            <h2 className={H2} style={{ color: "var(--text-primary)" }}>Side-by-side comparison</h2>
            <div className="overflow-x-auto rounded-2xl" style={{ border: "1px solid var(--border)" }}>
              <table className="w-full text-left text-[13.5px] min-w-[520px]">
                <thead>
                  <tr style={{ backgroundColor: "var(--bg-elevated)" }}>
                    <th className="px-5 py-4 font-semibold" style={{ color: "var(--text-faint)" }}>Area</th>
                    <th className="px-5 py-4 font-semibold" style={{ color: "var(--text-primary)" }}>Shariah consulting</th>
                    <th className="px-5 py-4 font-semibold" style={{ color: "var(--text-primary)" }}>Islamic fintech consulting</th>
                  </tr>
                </thead>
                <tbody>
                  {table.map(([a, b, c]) => (
                    <tr key={a} style={{ borderTop: "1px solid var(--border)" }}>
                      <td className="px-5 py-4 font-semibold" style={{ color: "var(--text-primary)" }}>{a}</td>
                      <td className="px-5 py-4">{b}</td>
                      <td className="px-5 py-4">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className={H2} style={{ color: "var(--text-primary)" }}>How they work together</h2>
            <ol>
              {flow.map((f, i) => (
                <li key={f.who}>
                  <div className="flex items-center justify-between gap-4 rounded-2xl px-6 py-5" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
                    <span className="text-[15px] font-bold" style={{ color: "var(--text-primary)" }}>{f.who}</span>
                    <span className="text-[13.5px] text-right">{f.what}</span>
                  </div>
                  {i < flow.length - 1 && <div aria-hidden className="flex justify-center py-1.5" style={{ color: "var(--gold)" }}><ArrowDown size={16} /></div>}
                </li>
              ))}
            </ol>
            <p className={P}>
              Skipping either step costs time. Without Shariah consulting, you risk building something that cannot be
              approved. Without Islamic fintech consulting, an approved structure can take months to translate into
              systems, documentation and a launch plan. For the internal side, see{" "}
              <Link href="/insights/shariah-department-vs-shariah-advisory-firm" className="underline underline-offset-2" style={{ color: "var(--gold)" }}>
                a bank&apos;s Shariah department vs a Shariah advisory firm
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
              <p className="text-[15px] font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Need Islamic fintech consultancy?</p>
              <p className="text-[14px] mb-5">We work alongside your Shariah advisers so approved structures become launched products, faster.</p>
              <Link href="/consultancy" className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-bold rounded-xl" style={{ backgroundColor: "var(--purple-fill)", color: "#FFFFFF" }}>
                Explore consultancy <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
