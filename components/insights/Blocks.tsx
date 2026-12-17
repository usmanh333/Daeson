import Link from "next/link";
import type { ReactNode } from "react";
import { CheckCircle2, AlertTriangle, Lightbulb, ArrowRight, ShieldCheck } from "lucide-react";

export function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-[24px] font-bold tracking-tight pt-4 scroll-mt-28" style={{ color: "var(--text-primary)" }}>
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[18px] font-bold" style={{ color: "var(--text-primary)" }}>
      {children}
    </h3>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-[15px] leading-[1.85]">{children}</p>;
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="underline underline-offset-2" style={{ color: "var(--gold)" }}>
      {children}
    </Link>
  );
}

export function Callout({ tone = "tip", title, children }: { tone?: "tip" | "warn"; title: string; children: ReactNode }) {
  const Icon = tone === "warn" ? AlertTriangle : Lightbulb;
  return (
    <div
      className="rounded-2xl p-6 flex gap-4"
      style={{ backgroundColor: "var(--bg-card)", border: `1px solid ${tone === "warn" ? "var(--border-strong)" : "var(--gold-border)"}` }}
    >
      <Icon size={20} className="shrink-0 mt-0.5" style={{ color: "var(--gold)" }} />
      <div>
        <p className="text-[14px] font-bold mb-1.5" style={{ color: "var(--text-primary)" }}>
          {title}
        </p>
        <div className="text-[14px] leading-[1.75]">{children}</div>
      </div>
    </div>
  );
}

export function Compare({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl" style={{ border: "1px solid var(--border)" }}>
      <table className="w-full text-left text-[13.5px] min-w-[560px]">
        <thead>
          <tr style={{ backgroundColor: "var(--bg-elevated)" }}>
            {head.map((h, i) => (
              <th key={h} className="px-5 py-4 font-semibold" style={{ color: i === 0 ? "var(--text-faint)" : "var(--text-primary)" }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} style={{ borderTop: "1px solid var(--border)" }}>
              {r.map((c, i) => (
                <td key={i} className={`px-5 py-4 align-top ${i === 0 ? "font-semibold" : ""}`} style={i === 0 ? { color: "var(--text-primary)" } : undefined}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Checklist({ items, columns = 2 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul className={`grid gap-3 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((x) => (
        <li key={x} className="flex items-start gap-3 rounded-xl p-4 text-[14px]" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
          {x}
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: { t: string; b: string }[] }) {
  return (
    <ol className="space-y-3">
      {items.map((s, i) => (
        <li key={s.t} className="flex gap-4 rounded-2xl p-5" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <span
            className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-[13px] font-bold"
            style={{ backgroundColor: "var(--purple-fill)", color: "#FFFFFF" }}
          >
            {i + 1}
          </span>
          <div>
            <p className="text-[15px] font-bold mb-1" style={{ color: "var(--text-primary)" }}>
              {s.t}
            </p>
            <p className="text-[14px] leading-[1.7]">{s.b}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function StatRow({ items }: { items: { k: string; v: string }[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {items.map((s) => (
        <div key={s.k} className="rounded-2xl p-5 text-center" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <p className="text-[18px] font-extrabold mb-1" style={{ color: "var(--gold)" }}>
            {s.v}
          </p>
          <p className="text-[12px]">{s.k}</p>
        </div>
      ))}
    </div>
  );
}

export function ConceptCards({ items }: { items: { tag: string; title: string; body: string }[] }) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {items.map((c) => (
        <div key={c.title} className="rounded-2xl p-6" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: "var(--gold)" }}>
            {c.tag}
          </p>
          <h3 className="text-[17px] font-bold mb-2" style={{ color: "var(--text-primary)" }}>
            {c.title}
          </h3>
          <p className="text-[13.5px] leading-relaxed">{c.body}</p>
        </div>
      ))}
    </div>
  );
}

// Soft product mention with urgency. Deliberately keeps product detail minimal.
export function AylinorTeaser({ heading, body, topic }: { heading: string; body: string; topic: string }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-8"
      style={{ background: "linear-gradient(150deg, var(--bg-card), var(--bg-elevated))", border: "1px solid var(--gold-border)" }}
    >
      <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.35), transparent 65%)" }} />
      <div className="relative">
        <span
          className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest mb-4"
          style={{ backgroundColor: "var(--gold-muted)", color: "var(--gold)", border: "1px solid var(--gold-border)" }}
        >
          <ShieldCheck size={11} /> Institutional pilots now open
        </span>
        <h2 className="text-[22px] font-bold tracking-tight mb-3" style={{ color: "var(--text-primary)" }}>
          {heading}
        </h2>
        <p className="text-[14.5px] leading-[1.8] mb-6">{body}</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href={`/contact?interest=Aylinor&topic=${encodeURIComponent(topic)}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-bold rounded-xl hover:opacity-90"
            style={{ backgroundColor: "var(--purple-fill)", color: "#FFFFFF" }}
          >
            Request a pilot slot <ArrowRight size={14} />
          </Link>
          <Link
            href="/aylinor"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-semibold rounded-xl"
            style={{ border: "1px solid var(--border-strong)", color: "var(--text-primary)" }}
          >
            See Aylinor <ArrowRight size={14} />
          </Link>
        </div>
        <p className="text-[12px] mt-4" style={{ color: "var(--text-faint)" }}>
          Scholars keep every decision. Aylinor prepares the file; it never issues a ruling.
        </p>
      </div>
    </div>
  );
}
