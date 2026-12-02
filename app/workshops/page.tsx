import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, AlertTriangle, Eye, Users, MonitorPlay, Check } from "lucide-react";
import { GOLD } from "@/lib/services";

const SITE = "https://daesontechnologies.online";
const URL = `${SITE}/workshops`;
const TITLE = "Workshops: AI, Shariah Compliance & Fintech";
const DESCRIPTION =
  "Live workshops for Islamic banks, fintechs and business teams: why ChatGPT and Claude aren't your Shariah officer, AI in Islamic banking, automation and more.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Islamic finance workshop",
    "AI workshop for banks",
    "ChatGPT for Shariah compliance",
    "AI in Islamic banking training",
    "Shariah compliance AI workshop",
    "Islamic fintech training",
    "AI automation workshop",
    "enterprise AI workshop",
  ],
  alternates: { canonical: URL },
  openGraph: { type: "website", title: `${TITLE} | Daeson Technologies`, description: DESCRIPTION, url: URL, siteName: "Daeson Technologies" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const flagship = {
  title: "ChatGPT and Claude Are Not Your Shariah Officer",
  hook: "Your team is probably already using AI chatbots. Do you know what they are getting wrong, and where your contracts are going?",
  who: "Shariah officers, compliance heads, Shariah advisory firms and Islamic banking leadership",
  learn: [
    "Where general-purpose AI assistants genuinely help in Shariah work, and where they quietly fail",
    "The \"confident wrong answer\" problem, and why it is more dangerous than no answer",
    "Why an answer you cannot trace or audit is a governance risk, not a shortcut",
    "What to check before any contract or customer data goes into a chatbot",
    "A live first look at Aylinor, and why we built it differently (shown in the session only)",
  ],
};

const workshops = [
  {
    title: "AI in Islamic Banking: Hype vs Reality",
    hook: "Everyone says AI will transform Islamic banking. Most of what you are hearing will not survive your Shariah board.",
    who: "Islamic bank executives, product and innovation teams",
    learn: ["Practical AI uses that work today", "The risks vendors rarely mention", "A safe first step for your institution"],
  },
  {
    title: "The Islamic Fintech Product Mistakes That Cost Months",
    hook: "Most Islamic fintech delays are not technical. They start with how the product is structured.",
    who: "Islamic fintech founders, product managers, Islamic windows",
    learn: ["Where structuring and build plans collide", "How to prepare clean papers for your Shariah board", "Avoiding expensive rework after launch"],
  },
  {
    title: "AI Automation for Business: Find the Workflows Wasting Your Week",
    hook: "Your team is not slow. Your workflow is. Find out exactly where the hours go.",
    who: "SME founders, operations leaders, team managers",
    learn: ["Spotting automation candidates in an afternoon", "What to automate first, and what never to", "Measuring results honestly"],
  },
  {
    title: "Real Estate Workflow Automation: From Enquiry to Property Transfer",
    hook: "Leads go cold and transfers stall for the same reason: nobody owns the next step.",
    who: "Developers, brokerages, property managers and investment firms",
    learn: ["Mapping your enquiry-to-transfer workflow", "Where software removes manual chasing", "Keeping investors and buyers informed automatically"],
  },
  {
    title: "Deploying Enterprise AI Without the Usual Failures",
    hook: "Most enterprise AI pilots never reach production. Here is why, and how to be the exception.",
    who: "CIOs, CTOs, digital transformation and data leaders",
    learn: ["Data readiness checks before you build", "Security, access and governance from day one", "A phased rollout that earns trust"],
  },
];

const faqs = [
  { q: "Are the workshops online or in person?", a: "Both. Workshops are delivered live online for teams worldwide, and on-site by arrangement. Each session is tailored to your team's level and questions." },
  { q: "Can a workshop be run privately for our institution?", a: "Yes. Every workshop can be run as a private session for your team, so you can discuss your own products, workflows and questions openly." },
  { q: "Is ChatGPT safe for Shariah compliance work?", a: "General-purpose AI assistants can help with drafting and research, but they are not designed to be accountable for Shariah decisions. They can produce confident but incorrect answers, they do not keep a governance record of scholar decisions, and data handling depends on how the tool is set up. Treat their output as a starting point that a qualified person must check." },
  { q: "Will you show Aylinor in the workshop?", a: "The flagship workshop includes a live first look at Aylinor. Details of the platform are shared in the session, not published online." },
  { q: "How do we book a workshop?", a: "Choose a topic and request it through our contact page. We will confirm the format, audience and timing with you." },
];

const all = [flagship, ...workshops];
const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "Daeson Technologies Workshops",
      itemListElement: all.map((w, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Course",
          name: w.title,
          description: w.hook,
          provider: { "@type": "Organization", name: "Daeson Technologies", sameAs: SITE },
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Workshops", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

const book = (title: string) => `/contact?interest=Workshop&topic=${encodeURIComponent(`Workshop: ${title}`)}`;

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] mb-5" style={{ color: light ? "#C4B5FD" : "var(--text-muted)" }}>
      <span className="w-6 h-px" style={{ backgroundColor: light ? "#C4B5FD" : GOLD }} />
      {children}
    </p>
  );
}

export default function WorkshopsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <div className="section-light home-white">
        <Navbar />
        <main style={{ backgroundColor: "var(--bg-page)" }}>

          {/* Hero */}
          <section className="relative overflow-hidden">
            <div className="relative max-w-6xl mx-auto px-6 pt-36 pb-20">
              <div className="hero-in"><Eyebrow>Live Workshops · Online & On-site</Eyebrow></div>
              <h1
                className="speakable hero-in text-[40px] md:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.04] mb-7 max-w-4xl"
                style={{ color: "var(--text-primary)", animationDelay: "80ms" }}
              >
                Is your team trusting AI with decisions it was never built to make?
              </h1>
              <p className="hero-in text-[17px] md:text-[18px] leading-[1.7] max-w-2xl mb-10" style={{ color: "var(--text-secondary)", animationDelay: "160ms" }}>
                Practical, honest workshops for Islamic banks, fintechs and business teams. No hype, no sales pitch:
                just what works, what fails, and what to do next.
              </p>
              <div className="hero-in flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
                {[
                  { icon: <MonitorPlay size={15} />, t: "Live online, worldwide" },
                  { icon: <Users size={15} />, t: "Private sessions for your team" },
                  { icon: <Eye size={15} />, t: "Tailored to your questions" },
                ].map((x) => (
                  <span key={x.t} className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold" style={{ border: "1px solid var(--border-strong)", color: "var(--text-primary)" }}>
                    <span style={{ color: "#5B21B6" }}>{x.icon}</span> {x.t}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Flagship */}
          <section className="px-6 pb-24">
            <div className="relative overflow-hidden max-w-6xl mx-auto rounded-[32px] p-9 md:p-14" style={{ backgroundColor: "#1F3D2B", color: "#F3ECDD" }}>
              <span aria-hidden className="absolute -right-24 -top-24 w-80 h-80 rounded-full" style={{ border: "1px solid rgba(196,181,253,0.35)" }} />
              <span aria-hidden className="absolute -right-8 -top-8 w-48 h-48 rounded-full" style={{ border: "1px solid rgba(243,236,221,0.12)" }} />
              <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-10">
                <div>
                  <Eyebrow light>Flagship Workshop</Eyebrow>
                  <h2 className="text-[32px] md:text-[44px] font-extrabold tracking-tight leading-[1.08] mb-6">{flagship.title}</h2>
                  <div className="flex items-start gap-3 rounded-2xl p-5 mb-6" style={{ backgroundColor: "rgba(139,92,246,0.16)", border: "1px solid rgba(196,181,253,0.4)" }}>
                    <AlertTriangle size={18} className="mt-0.5 shrink-0" style={{ color: "#C4B5FD" }} />
                    <p className="text-[15.5px] leading-relaxed font-medium">{flagship.hook}</p>
                  </div>
                  <p className="text-[13.5px] mb-8" style={{ color: "rgba(243,236,221,0.82)" }}>
                    <strong style={{ color: "#F3ECDD" }}>For:</strong> {flagship.who}
                  </p>
                  <Link
                    href={book(flagship.title)}
                    className="inline-flex items-center gap-2 px-7 py-4 text-[14px] font-bold rounded-xl transition-colors hover:!bg-[#6D28D9]"
                    style={{ backgroundColor: "#7C3AED", color: "#FFFFFF" }}
                  >
                    Request this workshop <ArrowRight size={15} />
                  </Link>
                </div>
                <div className="rounded-2xl p-7" style={{ backgroundColor: "rgba(243,236,221,0.06)", border: "1px solid rgba(243,236,221,0.14)" }}>
                  <p className="text-[11px] font-bold uppercase tracking-widest mb-5" style={{ color: "#C4B5FD" }}>What you will learn</p>
                  <ul className="space-y-4">
                    {flagship.learn.map((l) => (
                      <li key={l} className="flex items-start gap-3 text-[14.5px] leading-snug">
                        <Check size={16} className="mt-0.5 shrink-0" style={{ color: "#C4B5FD" }} />
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Other workshops */}
          <section style={{ backgroundColor: "#E1D3B6", borderTop: "1px solid var(--border)" }}>
            <div className="max-w-6xl mx-auto px-6 py-24">
              <div className="mb-14">
                <Eyebrow>More Workshops</Eyebrow>
                <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight leading-[1.1]" style={{ color: "var(--text-primary)" }}>
                  Pick the problem your team is facing
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                {workshops.map((w, i) => (
                  <div key={w.title} className="lift-card rounded-2xl p-8 flex flex-col" style={{ backgroundColor: "#F6F0E4", border: "1px solid var(--border)" }}>
                    <span className="text-[12px] font-bold tracking-widest mb-5" style={{ color: "#5B21B6" }}>{String(i + 2).padStart(2, "0")}</span>
                    <h3 className="text-[21px] font-bold tracking-tight leading-snug mb-3" style={{ color: "var(--text-primary)" }}>{w.title}</h3>
                    <p className="text-[14.5px] leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>{w.hook}</p>
                    <p className="text-[12.5px] mb-4" style={{ color: "var(--text-muted)" }}><strong style={{ color: "var(--text-primary)" }}>For:</strong> {w.who}</p>
                    <ul className="space-y-2 mb-7 flex-1">
                      {w.learn.map((l) => (
                        <li key={l} className="flex items-start gap-2.5 text-[13.5px]" style={{ color: "var(--text-primary)" }}>
                          <ArrowRight size={13} className="mt-1 shrink-0" style={{ color: "#7C3AED" }} />
                          {l}
                        </li>
                      ))}
                    </ul>
                    <Link href={book(w.title)} className="inline-flex items-center gap-2 text-[14px] font-bold" style={{ color: "#5B21B6" }}>
                      Request this workshop <ArrowRight size={14} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section style={{ borderTop: "1px solid var(--border)" }}>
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
              <p className="text-[14px] mt-10" style={{ color: "var(--text-secondary)" }}>
                Read the background:{" "}
                <Link href="/insights/chatgpt-claude-shariah-compliance-risks" className="underline underline-offset-2 font-semibold" style={{ color: "#5B21B6" }}>
                  Why ChatGPT and Claude aren&apos;t your Shariah officer
                </Link>
                . Need hands-on help instead? See{" "}
                <Link href="/consultancy" className="underline underline-offset-2 font-semibold" style={{ color: "#5B21B6" }}>consultancy</Link>.
              </p>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
