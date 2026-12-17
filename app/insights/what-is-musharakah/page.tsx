import ArticleShell, { buildMetadata, type ArticleCfg } from "@/components/insights/ArticleShell";
import { H2, P, A, Callout, Compare, Checklist, Steps, StatRow, ConceptCards, AylinorTeaser } from "@/components/insights/Blocks";
import { PartyFlow, OwnershipBars } from "@/components/insights/Diagrams";

const cfg: ArticleCfg = {
  slug: "what-is-musharakah",
  title: "What Is Musharakah? Islamic Partnership Financing Explained",
  headline: "What Is Musharakah? Partnership Financing and Diminishing Musharakah",
  subtitle:
    "Musharakah is an Islamic joint venture: partners contribute capital, share profit by agreement and share loss by capital. Here is how it works, including the Diminishing Musharakah used for home finance.",
  description:
    "What is Musharakah? A clear guide to Islamic partnership financing: how it works, profit and loss sharing, Diminishing Musharakah for home finance, a worked example, and FAQs.",
  published: "2026-12-17",
  displayDate: "17 December 2026",
  category: "Islamic Finance",
  readTime: "9 min read",
  keywords: [
    "what is musharakah",
    "musharaka meaning",
    "musharakah partnership",
    "diminishing musharakah",
    "diminishing musharakah home finance",
    "profit and loss sharing Islamic finance",
    "musharakah vs mudarabah",
    "Islamic joint venture financing",
    "shirkah Islamic finance",
    "AAOIFI Shariah Standard 12",
  ],
  tags: ["Musharakah", "Diminishing Musharakah", "Partnership Finance", "Profit and Loss Sharing", "Islamic Home Finance", "Islamic Finance"],
  about: ["Musharakah", "Diminishing Musharakah", "Islamic finance", "Profit and loss sharing"],
  answer:
    "Musharakah is a partnership contract. Two or more parties contribute capital to a venture and share its profit according to ratios they agree in advance, while losses are shared in proportion to each partner’s capital. In Islamic banking, Diminishing Musharakah lets a customer and a bank co-own an asset, such as a home, with the customer gradually buying the bank’s share over time.",
  toc: [
    { id: "meaning", label: "What Musharakah means" },
    { id: "how-it-works", label: "How Musharakah works" },
    { id: "rules", label: "Profit and loss rules" },
    { id: "diminishing", label: "Diminishing Musharakah" },
    { id: "example", label: "A worked home-finance example" },
    { id: "types", label: "Types of Musharakah" },
    { id: "compare", label: "Musharakah vs Murabaha vs Ijarah" },
  ],
  scene: {
    term: "Musharakah Agreement",
    arabic: "مشاركة",
    tagline: "Partners share capital, profit and risk.",
    rows: [
      { k: "Capital", v: "From all partners" },
      { k: "Profit", v: "Agreed ratio" },
      { k: "Loss", v: "By capital share" },
      { k: "Management", v: "Shared" },
    ],
    chips: ["Shared risk", "Real partnership"],
  },
  faqs: [
    { q: "What does Musharakah mean?", a: "Musharakah comes from the Arabic word for sharing. It is a partnership in which every partner contributes capital, may take part in management, and shares in both profit and loss." },
    { q: "How is profit shared in Musharakah?", a: "Profit is shared by ratios agreed in advance, such as 60:40, and these must be percentages of actual profit, not fixed sums. Loss, however, is shared strictly in proportion to each partner’s capital contribution." },
    { q: "What is Diminishing Musharakah?", a: "It is a declining-share partnership. A customer and a bank buy an asset together. The customer pays rent for the bank’s share and gradually buys that share in units until the customer owns the whole asset." },
    { q: "Is Musharakah riskier than Murabaha?", a: "For the financier, yes. A Murabaha creates a fixed receivable. A Musharakah ties the financier’s return to the actual performance of the venture and exposes it to loss, which is why it is used less often in retail banking." },
    { q: "What is the difference between Musharakah and Mudarabah?", a: "In Musharakah all partners contribute capital and can take part in management. In Mudarabah, one party provides capital and the other provides expertise and management. We compare them in our guide on Murabaha vs Mudarabah (Modaraba)." },
  ],
  related: [
    { href: "/insights/murabaha-vs-mudarabah-modaraba", title: "Murabaha vs Mudarabah (Modaraba)", note: "Sale versus profit-sharing partnership." },
    { href: "/insights/what-is-ijarah", title: "What Is Ijarah?", note: "Islamic leasing, often paired with Musharakah for homes." },
    { href: "/insights/what-is-murabaha", title: "What Is Murabaha?", note: "The most used Islamic financing contract." },
    { href: "/insights/shariah-governance-audit-trail", title: "Why Shariah governance needs audit trails", note: "Evidence matters as much as the ruling." },
  ],
};

export const metadata = buildMetadata(cfg);

export default function Page() {
  return (
    <ArticleShell cfg={cfg}>
      <StatRow
        items={[
          { v: "Partnership", k: "Contract type" },
          { v: "Shared", k: "Profit by ratio" },
          { v: "Pro-rata", k: "Loss by capital" },
          { v: "Home loans", k: "Common retail use" },
        ]}
      />

      <H2 id="meaning">What Musharakah means</H2>
      <P>
        <em>Musharakah</em> (also written <em>Musharaka</em> or <em>Shirkah</em>) means partnership. Two or more parties
        put capital into a business or an asset, share the outcome and, unlike a lender and borrower, share the risk
        too. It is often described as the purest form of Islamic finance because the financier earns only if the venture
        does.
      </P>

      <H2 id="how-it-works">How Musharakah works</H2>
      <PartyFlow
        title="A Musharakah venture"
        nodes={[
          { id: "bank", label: "Bank", sub: "Partner A", x: 110, y: 70, accent: true },
          { id: "cus", label: "Customer", sub: "Partner B", x: 570, y: 70 },
          { id: "biz", label: "Venture", sub: "Business / asset", x: 340, y: 255 },
        ]}
        edges={[
          { from: "bank", to: "biz", n: 1, bend: 20 },
          { from: "cus", to: "biz", n: 2, bend: 20 },
          { from: "biz", to: "bank", n: 3, bend: 20 },
          { from: "biz", to: "cus", n: 4, bend: 20 },
        ]}
        legend={[
          { n: 1, text: "Bank contributes its share of the capital." },
          { n: 2, text: "Customer contributes its share (cash, assets or skills as agreed)." },
          { n: 3, text: "Bank receives its agreed share of the profit, or bears its share of any loss." },
          { n: 4, text: "Customer receives its agreed share of the profit, or bears its share of any loss." },
        ]}
      />

      <H2 id="rules">Profit and loss rules</H2>
      <Checklist
        items={[
          "Profit is shared by agreed percentages, never a fixed sum",
          "Loss is shared strictly in proportion to capital",
          "Each partner’s capital contribution is known and documented",
          "Partners may manage the venture, or one may manage on behalf of all",
          "No partner can guarantee another’s capital or profit",
          "The business activity itself must be permissible",
        ]}
      />
      <Callout tone="tip" title="Why a fixed profit amount is not allowed">
        <p>
          If one partner is promised a lump sum regardless of results, the arrangement stops being a partnership and
          behaves like a loan. Percentages of real profit keep the risk, and the legitimacy, genuinely shared.
        </p>
      </Callout>

      <H2 id="diminishing">Diminishing Musharakah</H2>
      <P>
        Plain Musharakah is common in project and business finance. For homes and vehicles, banks use a variation called{" "}
        <strong>Diminishing Musharakah</strong> (<em>Musharakah Mutanaqisah</em>). The customer and the bank buy the asset
        together. The bank’s share is divided into units, and over time the customer buys those units one by one.
      </P>
      <Steps
        items={[
          { t: "Joint purchase", b: "The customer and bank co-own the property in agreed proportions, for example 20% customer and 80% bank." },
          { t: "Rent on the bank’s share", b: "The customer lives in or uses the asset and pays rent to the bank for the bank’s portion, through a lease." },
          { t: "Unit purchases", b: "On a schedule, the customer buys further units of the bank’s share at an agreed price." },
          { t: "Rent falls as ownership rises", b: "Every unit bought lowers the bank’s share, so the rent due on the remainder declines." },
          { t: "Full ownership", b: "Once the last unit is bought, the customer owns the asset outright and the partnership ends." },
        ]}
      />

      <H2 id="example">A worked home-finance example</H2>
      <OwnershipBars
        title="Ownership shifting from bank to customer over five years"
        caption="Illustrative only. The customer starts with 20% and buys 16% of the property each year."
        data={[
          { label: "Start", bank: 80 },
          { label: "Year 1", bank: 64 },
          { label: "Year 2", bank: 48 },
          { label: "Year 3", bank: 32 },
          { label: "Year 4", bank: 16 },
          { label: "Year 5", bank: 0 },
        ]}
      />
      <P>
        The customer pays two things each period: rent on whatever share the bank still holds, and the price of the unit
        being bought. As the bank’s share shrinks, rent shrinks with it. If the property is destroyed or loses value,
        losses fall on each owner in proportion to their ownership, which is the risk-sharing that distinguishes this from
        a loan.
      </P>

      <H2 id="types">Types of Musharakah</H2>
      <ConceptCards
        items={[
          { tag: "Business", title: "Shirkat al-‘Inan", body: "Partners contribute capital and may take part in management. The most common form in modern finance." },
          { tag: "Asset", title: "Co-ownership (Shirkat al-Milk)", body: "Parties jointly own an asset, as in Diminishing Musharakah for a home." },
          { tag: "Banking", title: "Permanent Musharakah", body: "The bank takes a share in a project or company and stays a partner for its life." },
          { tag: "Banking", title: "Diminishing Musharakah", body: "The partner buys out the bank’s share over time until the partnership ends." },
        ]}
      />

      <H2 id="compare">Musharakah vs Murabaha vs Ijarah</H2>
      <Compare
        head={["", "Musharakah", "Murabaha", "Ijarah"]}
        rows={[
          ["Nature", "Partnership", "Sale", "Lease"],
          ["Financier’s return", "Share of actual profit", "Fixed disclosed profit", "Agreed rent"],
          ["Risk on financier", "High: shares loss", "Credit risk on a fixed debt", "Ownership risk of the asset"],
          ["Typical use", "Projects, home finance (diminishing)", "Vehicles, goods, working capital", "Equipment, property, sukuk"],
        ]}
      />
      <P>
        Read the companion guides on <A href="/insights/what-is-murabaha">Murabaha</A> and{" "}
        <A href="/insights/what-is-ijarah">Ijarah</A> to see how the same bank can use different contracts for different
        needs.
      </P>

      <AylinorTeaser
        heading="Hybrid structures multiply the paperwork"
        body="A Diminishing Musharakah combines co-ownership, a lease and a series of unit sales in one financing, and every step needs its own evidence. That is exactly where manual review gets stretched and audit questions begin. Aylinor is being introduced to institutions through pilots built around real review workflows. If your team is carrying a growing book of complex structures, now is the time to talk."
        topic="Aylinor: multi-contract review and audit readiness"
      />
    </ArticleShell>
  );
}
