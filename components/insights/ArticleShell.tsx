import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Hash, ListOrdered } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scene3D, { type SceneProps } from "./Scene3D";

export const SITE = "https://daesontechnologies.online";
const IMAGE = `${SITE}/og-image.png`;

export type ArticleCfg = {
  slug: string;
  title: string; // <title>
  headline: string; // H1
  subtitle: string;
  description: string;
  published: string; // ISO date
  displayDate: string;
  category: string;
  readTime: string;
  keywords: string[];
  tags: string[];
  about: string[];
  faqs: { q: string; a: string }[];
  toc: { id: string; label: string }[];
  scene: SceneProps;
  answer: string;
  related: { href: string; title: string; note: string }[];
};

export function buildMetadata(c: ArticleCfg): Metadata {
  const url = `${SITE}/insights/${c.slug}`;
  return {
    title: c.title,
    description: c.description,
    keywords: c.keywords,
    authors: [{ name: "Daeson Technologies", url: SITE }],
    creator: "Daeson Technologies",
    publisher: "Daeson Technologies",
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: c.headline,
      description: c.description,
      url,
      siteName: "Daeson Technologies",
      publishedTime: c.published,
      images: [{ url: IMAGE, width: 1200, height: 630, alt: c.headline }],
    },
    twitter: { card: "summary_large_image", title: c.title, description: c.description, images: [IMAGE] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    other: {
      "article:published_time": c.published,
      "article:modified_time": c.published,
      "article:author": "Daeson Technologies",
      "article:section": c.category,
      "article:tag": c.tags.join(", "),
    },
  };
}

export default function ArticleShell({ cfg, children }: { cfg: ArticleCfg; children: ReactNode }) {
  const url = `${SITE}/insights/${cfg.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cfg.headline,
    description: cfg.description,
    image: IMAGE,
    author: { "@type": "Organization", name: "Daeson Technologies", url: SITE },
    publisher: { "@id": `${SITE}/#organization` },
    url,
    mainEntityOfPage: url,
    datePublished: cfg.published,
    dateModified: cfg.published,
    inLanguage: "en",
    keywords: cfg.keywords.join(", "),
    articleSection: cfg.category,
    speakable: { "@type": "SpeakableSpecification", cssSelector: [".speakable", ".answer-capsule"] },
    about: cfg.about.map((name) => ({ "@type": "Thing", name })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Insights", item: `${SITE}/insights` },
      { "@type": "ListItem", position: 3, name: cfg.title, item: url },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cfg.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      <main style={{ backgroundColor: "var(--bg-page)", minHeight: "100vh" }}>
        <section className="relative overflow-hidden pt-32 pb-14 px-6">
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(139,92,246,0.10) 0%, transparent 70%)" }} />
          <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
          <div className="max-w-6xl mx-auto relative z-10">
            <Link href="/insights" className="inline-flex items-center gap-1.5 text-[12px] font-medium mb-8" style={{ color: "var(--text-faint)" }}>
              <ArrowLeft size={12} /> Back to Insights
            </Link>
            <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest" style={{ backgroundColor: "var(--gold-muted)", color: "var(--gold)", border: "1px solid var(--gold-border)" }}>
                    {cfg.category}
                  </span>
                  <span className="text-[11px]" style={{ color: "var(--text-faint)" }}>{cfg.readTime}</span>
                  <span className="text-[11px]" style={{ color: "var(--text-faint)" }}>
                    <time dateTime={cfg.published}>{cfg.displayDate}</time>
                  </span>
                </div>
                <h1 className="speakable text-[32px] md:text-[44px] font-extrabold leading-[1.1] tracking-tight mb-5" style={{ color: "var(--text-primary)" }}>
                  {cfg.headline}
                </h1>
                <p className="text-[16.5px] leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
                  {cfg.subtitle}
                </p>
                <ul className="flex flex-wrap gap-2" aria-label="Tags">
                  {cfg.tags.map((t) => (
                    <li key={t} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}>
                      <Hash size={10} style={{ color: "var(--gold)" }} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <Scene3D {...cfg.scene} />
            </div>
          </div>
        </section>

        <div style={{ borderTop: "1px solid var(--border)" }} />

        <article className="max-w-3xl mx-auto px-6 py-16">
          <div className="space-y-8" style={{ color: "var(--text-secondary)" }}>
            <div className="answer-capsule rounded-2xl p-6" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--gold-border)" }}>
              <p className="text-[12px] font-bold uppercase tracking-widest mb-2" style={{ color: "var(--gold)" }}>The short answer</p>
              <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-primary)" }}>{cfg.answer}</p>
            </div>

            <nav aria-label="In this article" className="rounded-2xl p-6" style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border)" }}>
              <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest mb-3" style={{ color: "var(--text-faint)" }}>
                <ListOrdered size={13} /> In this article
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
                {cfg.toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-[13.5px] hover:underline underline-offset-2" style={{ color: "var(--text-secondary)" }}>
                      {t.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#faq" className="text-[13.5px] hover:underline underline-offset-2" style={{ color: "var(--text-secondary)" }}>
                    Frequently asked questions
                  </a>
                </li>
              </ul>
            </nav>

            {children}

            <h2 id="faq" className="text-[24px] font-bold tracking-tight pt-4 scroll-mt-28" style={{ color: "var(--text-primary)" }}>
              Frequently asked questions
            </h2>
            {cfg.faqs.map((f) => (
              <div key={f.q} className="rounded-2xl p-6" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
                <h3 className="text-[16px] font-semibold mb-2" style={{ color: "var(--text-primary)" }}>{f.q}</h3>
                <p className="text-[14.5px] leading-[1.8]">{f.a}</p>
              </div>
            ))}

            <div className="pt-4">
              <p className="text-[12px] font-bold uppercase tracking-widest mb-4" style={{ color: "var(--text-faint)" }}>Keep reading</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {cfg.related.map((r) => (
                  <Link key={r.href} href={r.href} className="group rounded-2xl p-5 block" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
                    <p className="text-[14.5px] font-bold mb-1" style={{ color: "var(--text-primary)" }}>{r.title}</p>
                    <p className="text-[12.5px] leading-snug mb-3">{r.note}</p>
                    <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold" style={{ color: "var(--gold)" }}>
                      Read <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <p className="text-[12px] leading-relaxed pt-4" style={{ color: "var(--text-faint)" }}>
              This article is educational and is not a Shariah ruling or financial advice. Contract terms, permissibility and
              regulatory treatment vary by jurisdiction and institution; always consult a qualified Shariah scholar or
              your Shariah board.
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
