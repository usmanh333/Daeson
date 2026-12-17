import ArticleShell, { buildMetadata, type ArticleCfg } from "@/components/insights/ArticleShell";
import { H2, P, A, Callout, Compare, Checklist, StatRow, ConceptCards, AylinorTeaser } from "@/components/insights/Blocks";
import { LayerStack } from "@/components/insights/Diagrams";

const cfg: ArticleCfg = {
  slug: "who-can-build-an-islamic-fintech",
  title: "Who Can Build an Islamic Fintech? Why Most Attempts Fail",
  headline: "Not Everyone Can Build an Islamic Fintech. Here Is What It Takes.",
  subtitle:
    "Adding the word “Islamic” to a lending app does not make it one. A real Islamic fintech needs contract engineering, Shariah governance, regulatory fit and operational evidence. Here is the honest checklist.",
  description:
    "What does it take to build an Islamic fintech? The seven layers most founders miss: Shariah governance, contract engineering, licensing, accounting, evidence trails and more, plus a readiness checklist.",
  published: "2026-12-17",
  displayDate: "17 December 2026",
  category: "Islamic Fintech",
  readTime: "10 min read",
  keywords: [
    "how to build an islamic fintech",
    "islamic fintech startup",
    "start an Islamic fintech",
    "Shariah-compliant fintech",
    "Islamic fintech requirements",
    "Islamic fintech licence",
    "Shariah governance fintech",
    "Islamic neobank",
    "Islamic fintech consultancy",
    "Shariah compliant app development",
  ],
  tags: ["Islamic Fintech", "Shariah Governance", "Fintech Startup", "Contract Engineering", "Regulation", "Islamic Banking Technology"],
  about: ["Islamic fintech", "Shariah governance", "Islamic banking technology", "Fintech startups"],
  answer:
    "Anyone can build software, but not everyone can build an Islamic fintech. A credible one needs a Shariah governance structure, products engineered as real Islamic contracts (not renamed loans), the right licence, accounting that treats profit and charity correctly, and an evidence trail that proves every transaction followed its structure. Most failed attempts skip the operational layers and rebrand interest as “profit”.",
  toc: [
    { id: "myth", label: "The myth: Islamic fintech is a rebranded loan app" },
    { id: "layers", label: "The seven layers of a real Islamic fintech" },
    { id: "contracts", label: "Why contract engineering is hard" },
    { id: "who", label: "Who is actually equipped to build one" },
    { id: "failures", label: "Why attempts fail" },
    { id: "checklist", label: "A founder readiness checklist" },
    { id: "start", label: "Where to start" },
  ],
  scene: {
    term: "Islamic Fintech",
    arabic: "تقنية",
    tagline: "Technology that must obey a contract, not just a design.",
    rows: [
      { k: "Governance", v: "Shariah board" },
      { k: "Products", v: "Real contracts" },
      { k: "Licence", v: "By jurisdiction" },
      { k: "Evidence", v: "Audit-ready" },
    ],
    chips: ["7 layers", "Not a rebrand"],
  },
  faqs: [
    { q: "Can a normal fintech startup build an Islamic fintech?", a: "It can, but only by adding what a normal fintech does not have: Shariah governance, products designed as Islamic contracts, and operations that preserve the order and evidence of each step. Without those, the product is a conventional one with Islamic labels." },
    { q: "Do I need a Shariah board to launch an Islamic fintech?", a: "In most regulated markets, yes, or at minimum a formally appointed Shariah adviser or board whose approvals are documented. Requirements vary by country and by licence type, so check with your regulator." },
    { q: "Do I need a banking licence?", a: "It depends on what you do. Some models partner with a licensed Islamic bank, some operate under an e-money, payments or financing licence, and some need a full banking licence. Regulators in the UAE, Saudi Arabia, Malaysia, the UK and Pakistan each differ." },
    { q: "Why can’t I just copy a conventional product and remove interest?", a: "Because removing interest is not the same as creating a valid contract. The structure must involve a real asset or activity, correct ownership and risk, the right order of steps and compliant handling of late payments. Those are product and operations questions, not label changes." },
    { q: "Does Daeson Technologies provide Shariah rulings?", a: "No. Daeson works alongside your Shariah scholars and advisers on the technology and operational side of Islamic fintech. Shariah rulings always come from qualified scholars." },
  ],
  related: [
    { href: "/insights/shariah-consulting-vs-islamic-fintech-consulting", title: "Shariah consulting vs Islamic fintech consulting", note: "Which advice does your product need first?" },
    { href: "/insights/what-is-murabaha", title: "What Is Murabaha?", note: "The contract most Islamic fintechs build around." },
    { href: "/insights/islamic-banking-software-guide", title: "Islamic banking software guide", note: "What the platform layer must handle." },
    { href: "/insights/chatgpt-claude-shariah-compliance-risks", title: "ChatGPT and Claude are not your Shariah officer", note: "Six risks of using general AI for compliance." },
  ],
};

export const metadata = buildMetadata(cfg);

export default function Page() {
  return (
    <ArticleShell cfg={cfg}>
      <StatRow
        items={[
          { v: "7", k: "Layers to get right" },
          { v: "Shariah", k: "Governance first" },
          { v: "Contract", k: "Not a label" },
          { v: "Evidence", k: "For every step" },
        ]}
      />

      <H2 id="myth">The myth: Islamic fintech is a rebranded loan app</H2>
      <P>
        Islamic finance is one of the fastest-growing segments in banking and a natural fit for digital products. That
        attracts founders who reason: “Take a lending app, replace the word ‘interest’ with ‘profit’, and add a
        Shariah badge.” It rarely survives contact with a Shariah board, a regulator or a customer who reads the
        contract.
      </P>
      <P>
        The reason is simple. In Islamic finance the <em>structure</em> carries the legitimacy. A{" "}
        <A href="/insights/what-is-murabaha">Murabaha</A> is valid because the bank owned the asset before selling it. An{" "}
        <A href="/insights/what-is-ijarah">Ijarah</A> is valid because the lessor bears ownership risk. If software lets
        those facts be skipped or reordered, the product stops being what it says it is.
      </P>

      <H2 id="layers">The seven layers of a real Islamic fintech</H2>
      <LayerStack
        title="What sits under a credible Islamic fintech"
        caption="Skip any layer and the others cannot compensate."
        layers={[
          { n: 1, t: "Shariah governance", b: "A board or adviser whose approvals are formal, documented and traceable." },
          { n: 2, t: "Product and contract design", b: "Each product is a real contract, such as sale, lease or partnership, with rules for its sequence." },
          { n: 3, t: "Regulatory and licensing fit", b: "A licence or banking partner suited to the activity, in each market you serve." },
          { n: 4, t: "Workflow and ownership logic", b: "Systems that enforce order: purchase, possession, then sale; delivery, then rent." },
          { n: 5, t: "Accounting and profit treatment", b: "Correct recognition of profit, rent and late-payment charges, including charity handling." },
          { n: 6, t: "Evidence and audit trail", b: "Immutable records that show every step happened, in order, with approvals." },
          { n: 7, t: "Customer clarity", b: "Contracts, pricing and complaints processes a customer can actually understand." },
        ]}
      />

      <H2 id="contracts">Why contract engineering is hard</H2>
      <P>
        A conventional loan can be modelled as a balance with an interest rate. Islamic contracts are models of{" "}
        <em>events</em>: who owned what, when, and at whose risk. A fintech has to represent that faithfully.
      </P>
      <ConceptCards
        items={[
          { tag: "Murabaha", title: "Ownership before sale", body: "The system must not allow a sale to be recorded before the bank’s own purchase and possession." },
          { tag: "Ijarah", title: "Rent after delivery", body: "Rent cannot begin until the asset is delivered and usable, and ownership risk stays with the lessor." },
          { tag: "Musharakah", title: "Shares and units", body: "Co-ownership, rent and unit purchases each need their own entries and their own evidence." },
          { tag: "Late payment", title: "No price escalation", body: "Late fees follow Shariah board rules and are often directed to charity, not booked as income." },
        ]}
      />
      <P>
        For plain-English guides to these contracts, see{" "}
        <A href="/insights/what-is-musharakah">Musharakah</A> and{" "}
        <A href="/insights/murabaha-vs-mudarabah-modaraba">Murabaha vs Mudarabah (Modaraba)</A>.
      </P>

      <H2 id="who">Who is actually equipped to build one</H2>
      <Compare
        head={["Team type", "Strength", "Typical gap"]}
        rows={[
          ["Generic fintech developers", "Fast product delivery, UX, payments", "Do not know which sequence errors invalidate a contract"],
          ["Shariah scholars alone", "Authority on permissibility", "Not set up to translate rulings into workflow and system rules"],
          ["Conventional bank technology teams", "Scale, controls, regulators’ trust", "Core systems assume interest-based logic"],
          ["Mixed team: scholars, product and engineering", "Rulings, structures and systems aligned", "Rare, and takes time to assemble"],
        ]}
      />
      <Callout tone="tip" title="The winning pattern">
        <p>
          The teams that succeed treat Shariah scholars, product owners, compliance and engineering as one group from day
          one, with scholars deciding and the technology making the decision repeatable and provable. We explain the
          difference in{" "}
          <A href="/insights/shariah-consulting-vs-islamic-fintech-consulting">Shariah consulting vs Islamic fintech consulting</A>.
        </p>
      </Callout>

      <H2 id="failures">Why attempts fail</H2>
      <Checklist
        columns={1}
        items={[
          "Interest renamed as profit, with no real asset or ownership step",
          "Shariah approval treated as a one-time stamp instead of ongoing governance",
          "Product launched in one market, then copied to another without checking local rulings and regulators",
          "No audit trail, so the first review or complaint cannot be answered",
          "AI chatbots used for compliance answers without scholar review",
          "Late-payment and default handling copied from conventional lending",
        ]}
      />
      <P>
        The last-but-one point is growing quickly. See{" "}
        <A href="/insights/chatgpt-claude-shariah-compliance-risks">why general-purpose AI is not your Shariah officer</A>.
      </P>

      <H2 id="checklist">A founder readiness checklist</H2>
      <P>If you are considering an Islamic fintech, you should be able to answer yes to most of these before writing code:</P>
      <Checklist
        items={[
          "We know which Islamic contract each product is built on",
          "A qualified Shariah adviser or board is engaged, in writing",
          "We know our licence route in each target market",
          "Our system can enforce the required order of events",
          "Profit, rent and late-fee accounting is defined",
          "Every approval and document is stored with a timestamp",
          "We can explain the product to a customer in plain language",
          "We have a plan for ongoing Shariah review, not only launch",
        ]}
      />

      <H2 id="start">Where to start</H2>
      <P>
        Begin with one contract and one market. Get the governance, structure and evidence right for that single
        product, then extend. If you want an outside team that works alongside your scholars on the technology and
        operations side, Daeson Technologies offers{" "}
        <A href="/consultancy">Islamic fintech consultancy</A> across the GCC, Pakistan, the UK and beyond. We do not
        issue Shariah rulings; your scholars always decide.
      </P>

      <AylinorTeaser
        heading="Build the evidence trail before you need it"
        body="Every Islamic fintech that grows eventually meets an auditor, a regulator or an unhappy customer asking the same question: show me how this was reviewed. Aylinor is our Shariah pre-review and audit-readiness platform, available to institutions through pilots. Founders who set up their review discipline early avoid a painful retrofit later, and pilot capacity is allocated as institutions come forward."
        topic="Aylinor: building audit-ready review into an Islamic fintech"
      />
    </ArticleShell>
  );
}
