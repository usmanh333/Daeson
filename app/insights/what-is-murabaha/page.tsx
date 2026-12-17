import ArticleShell, { buildMetadata, type ArticleCfg } from "@/components/insights/ArticleShell";
import { H2, H3, P, A, Callout, Compare, Checklist, Steps, StatRow, AylinorTeaser } from "@/components/insights/Blocks";
import { PartyFlow } from "@/components/insights/Diagrams";

const cfg: ArticleCfg = {
  slug: "what-is-murabaha",
  title: "What Is Murabaha? Islamic Cost-Plus Financing Explained",
  headline: "What Is Murabaha? How Islamic Cost-Plus Financing Works",
  subtitle:
    "Murabaha is the most widely used Islamic financing contract. Here is how it works, step by step, what makes it valid, where it goes wrong, and how it differs from an interest-bearing loan.",
  description:
    "What is Murabaha? A plain-English guide to Islamic cost-plus financing: how it works step by step, the conditions that make it valid, an example, common mistakes and FAQs.",
  published: "2026-12-17",
  displayDate: "17 December 2026",
  category: "Islamic Finance",
  readTime: "9 min read",
  keywords: [
    "what is murabaha",
    "murabaha meaning",
    "murabaha financing",
    "murabahah explained",
    "murabaha example",
    "how does murabaha work",
    "murabaha vs loan",
    "cost-plus sale Islamic finance",
    "murabaha conditions",
    "Islamic home financing",
    "Islamic car financing",
    "AAOIFI Shariah Standard 8",
  ],
  tags: ["Murabaha", "Islamic Finance", "Cost-Plus Sale", "Islamic Banking", "Shariah Compliance", "Asset-Backed Financing"],
  about: ["Murabaha", "Islamic finance", "Islamic banking", "Cost-plus sale"],
  answer:
    "Murabaha is a sale contract in which a seller discloses what an asset cost and adds an agreed profit. In Islamic banking, the bank buys an asset the customer needs, takes ownership of it, and sells it to the customer at cost plus a disclosed profit, usually paid in instalments. Because the bank earns profit from a sale of a real asset rather than interest on a loan, the structure is accepted as Shariah-compliant when its conditions are met.",
  toc: [
    { id: "meaning", label: "What Murabaha means" },
    { id: "how-it-works", label: "How Murabaha works, step by step" },
    { id: "example", label: "A worked example" },
    { id: "conditions", label: "Conditions that make it valid" },
    { id: "vs-loan", label: "Murabaha vs an interest-bearing loan" },
    { id: "mistakes", label: "Where Murabaha goes wrong" },
    { id: "uses", label: "Where Murabaha is used" },
    { id: "technology", label: "Why Murabaha is hard to run at scale" },
  ],
  scene: {
    term: "Murabaha Agreement",
    arabic: "مرابحة",
    tagline: "A sale at cost plus a disclosed profit.",
    rows: [
      { k: "Asset cost", v: "Disclosed" },
      { k: "Profit margin", v: "Agreed up front" },
      { k: "Ownership", v: "Bank first" },
      { k: "Payment", v: "Deferred, fixed" },
    ],
    chips: ["Asset-backed", "No interest"],
  },
  faqs: [
    { q: "What does Murabaha mean?", a: "Murabaha comes from the Arabic root for profit. In Islamic law it is a sale in which the seller tells the buyer the cost of the item and the profit being added. In modern Islamic banking it is the standard cost-plus financing contract." },
    { q: "Is Murabaha the same as a loan?", a: "No. A loan lends money and charges interest on the money. Murabaha is a sale: the bank first buys a real asset, then sells it to the customer at a disclosed higher price. The customer owes the agreed price, not interest on borrowed funds." },
    { q: "Can the price change after a Murabaha is signed?", a: "No. Once the sale price is agreed, it is fixed. The price cannot be increased because the customer pays late. Many institutions instead apply a late-payment charge that is directed to charity rather than kept as income, subject to the rules of their Shariah board." },
    { q: "Must the bank own the asset before selling it?", a: "Yes. This is the most important condition. The bank must own the asset, and bear the risk of ownership, before it sells to the customer. A bank that simply pays the seller on the customer’s behalf without ever owning the asset is lending money, not conducting a valid Murabaha." },
    { q: "Is Murabaha only for Muslims?", a: "No. Islamic financial products are available to Muslims and non-Muslims alike. Many customers choose them for their asset backing and price transparency." },
    { q: "What is the difference between Murabaha and Mudarabah?", a: "Murabaha is a sale with a fixed, disclosed profit. Mudarabah is a profit-sharing partnership in which one party provides capital and the other provides expertise. We compare them in detail in our guide to Murabaha vs Mudarabah (Modaraba)." },
  ],
  related: [
    { href: "/insights/murabaha-vs-mudarabah-modaraba", title: "Murabaha vs Mudarabah (Modaraba)", note: "Sale versus partnership: the differences that matter." },
    { href: "/insights/what-is-ijarah", title: "What Is Ijarah?", note: "Islamic leasing explained, with a worked example." },
    { href: "/insights/murabaha-contract-review-bottleneck", title: "The Murabaha contract review bottleneck", note: "Why manual review slows Islamic banks down." },
    { href: "/insights/islamic-finance-vs-conventional-finance", title: "Islamic vs conventional finance", note: "The wider picture behind these contracts." },
  ],
};

export const metadata = buildMetadata(cfg);

export default function Page() {
  return (
    <ArticleShell cfg={cfg}>
      <StatRow
        items={[
          { v: "Sale", k: "Contract type" },
          { v: "Fixed", k: "Price once agreed" },
          { v: "Asset", k: "Backs every deal" },
          { v: "Most used", k: "Islamic financing contract" },
        ]}
      />

      <H2 id="meaning">What Murabaha means</H2>
      <P>
        The word <em>Murabaha</em> (also spelled <em>Murabahah</em>) comes from the Arabic root <em>r-b-h</em>, meaning profit.
        In classical Islamic commercial law it is a straightforward sale with one special feature: the seller openly
        states what the item cost them and the profit they are adding. The buyer knows both numbers and agrees to the
        total.
      </P>
      <P>
        Modern Islamic banks use this idea to finance purchases without lending money at interest. Instead of handing the
        customer cash, the bank buys the thing the customer needs, such as a car, equipment, inventory or a property,
        and sells it on at a higher, agreed price, usually paid over time. That is why Murabaha is often described as{" "}
        <strong>cost-plus financing</strong>.
      </P>

      <H2 id="how-it-works">How Murabaha works, step by step</H2>
      <PartyFlow
        title="The Murabaha transaction flow"
        nodes={[
          { id: "bank", label: "Bank", sub: "Seller to customer", x: 340, y: 70, accent: true },
          { id: "sup", label: "Supplier", sub: "Original seller", x: 110, y: 250 },
          { id: "cus", label: "Customer", sub: "Final buyer", x: 570, y: 250 },
        ]}
        edges={[
          { from: "cus", to: "bank", n: 1, bend: -36 },
          { from: "bank", to: "sup", n: 2, bend: 16 },
          { from: "bank", to: "cus", n: 3, bend: 0 },
          { from: "cus", to: "bank", n: 4, bend: 36 },
        ]}
        legend={[
          { n: 1, text: "Customer asks the bank to buy a specific asset and promises to buy it from the bank." },
          { n: 2, text: "Bank buys the asset from the supplier and takes ownership and risk of it." },
          { n: 3, text: "Bank sells the asset to the customer at cost plus a disclosed profit." },
          { n: 4, text: "Customer pays the agreed price, usually in fixed instalments." },
        ]}
      />
      <Steps
        items={[
          { t: "Request and promise", b: "The customer identifies the asset and asks the bank to purchase it. The customer usually gives a non-binding or binding promise to buy it once the bank owns it, depending on the institution’s Shariah-approved structure." },
          { t: "The bank buys the asset", b: "The bank purchases the asset from the supplier, either directly or through an agent. The sequence matters: this purchase is a real sale, not a paperwork exercise." },
          { t: "Ownership and risk pass to the bank", b: "The bank takes possession, actual or constructive as recognised by its Shariah board, and bears the risks of ownership until it sells on." },
          { t: "The Murabaha sale", b: "The bank discloses its cost and its profit and sells the asset to the customer with a separate offer and acceptance. The total price is now fixed." },
          { t: "Deferred payment", b: "The customer pays the agreed price in instalments or in one later payment. The price does not rise with time." },
        ]}
      />

      <H2 id="example">A worked example</H2>
      <P>
        A small business needs a delivery van that costs 20,000 from a dealer. The business approaches an Islamic bank.
      </P>
      <Compare
        head={["Step", "What happens", "Number"]}
        rows={[
          ["Bank buys the van", "Bank pays the dealer and owns the van", "20,000"],
          ["Bank’s disclosed profit", "Agreed margin shown in the contract", "2,400"],
          ["Sale price to customer", "Cost plus profit, fixed", "22,400"],
          ["Instalments", "24 equal monthly payments", "933.33 each"],
        ]}
      />
      <P>
        Whatever happens to market rates next year, the customer still owes 22,400 and the bank still earns 2,400. The
        profit is the reward for a trade, not a charge that grows with time on a loan. (The numbers are illustrative.)
      </P>

      <H2 id="conditions">Conditions that make a Murabaha valid</H2>
      <P>
        Standard-setters such as AAOIFI (Shariah Standard No. 8) and national Shariah boards set detailed rules. The core
        conditions are consistent:
      </P>
      <Checklist
        items={[
          "The asset exists, is lawful and can be delivered",
          "The bank owns the asset before it sells it",
          "The bank bears the risk of the asset while it owns it",
          "The original cost is disclosed accurately",
          "The profit margin is disclosed and agreed",
          "The price is fixed and known when the sale is made",
          "The purchase and the sale are separate contracts",
          "Documents are not back-dated or reordered after the fact",
        ]}
      />
      <Callout tone="warn" title="The condition institutions get wrong most often">
        <p>
          Ownership before sale. If a bank pays a supplier directly and the paperwork shows the customer as the buyer from
          day one, the bank never owned the asset and the structure looks like a loan with a profit label. That is exactly
          the kind of defect auditors and Shariah boards look for.
        </p>
      </Callout>

      <H2 id="vs-loan">Murabaha vs an interest-bearing loan</H2>
      <Compare
        head={["Area", "Conventional loan", "Murabaha"]}
        rows={[
          ["What is the bank selling?", "Money", "A real asset"],
          ["Source of the bank’s return", "Interest on the amount lent", "Profit on a sale"],
          ["Does cost grow with time?", "Yes, on floating or accruing interest", "No, price is fixed at signing"],
          ["Ownership of the asset", "Customer buys it with borrowed money", "Bank owns it first, then sells it"],
          ["Late payment", "Penalty interest is common", "Price cannot rise; late charges follow Shariah board rules"],
          ["Oversight", "Financial regulator", "Financial regulator plus Shariah governance"],
        ]}
      />
      <P>
        If you want the broader comparison, see our guide to{" "}
        <A href="/insights/islamic-finance-vs-conventional-finance">Islamic finance vs conventional finance</A>.
      </P>

      <H2 id="mistakes">Where Murabaha goes wrong</H2>
      <P>
        The contract is simple on paper and surprisingly easy to get wrong in operations. The usual failure points are
        practical, not theoretical:
      </P>
      <H3>1. Sequence errors</H3>
      <P>Invoices dated before the bank’s purchase, or a sale executed before possession, break the ownership condition.</P>
      <H3>2. Disclosure gaps</H3>
      <P>If the cost or profit in the contract does not match supporting documents, the “cost-plus” claim is weakened.</P>
      <H3>3. Late-payment handling</H3>
      <P>Treating late fees as ordinary income, or increasing the price, conflicts with how most Shariah boards apply the rules.</P>
      <H3>4. Weak records</H3>
      <P>Even a correctly structured deal is a problem if the evidence of each step cannot be produced at audit time.</P>

      <H2 id="uses">Where Murabaha is used</H2>
      <P>
        Murabaha is used for vehicles, home purchase, equipment, commodities, trade finance, working capital and
        consumer goods, in the GCC, Pakistan, Malaysia, the UK and beyond. In Pakistan it is the backbone of most Islamic
        banking asset books, which is why its operational quality matters so much.
      </P>

      <H2 id="technology">Why Murabaha is hard to run at scale</H2>
      <P>
        A single Murabaha has five or more document types, several approvals and a strict order of events. Multiply that
        by thousands of financings a year and the work becomes a review bottleneck. We explore it in{" "}
        <A href="/insights/murabaha-contract-review-bottleneck">The Murabaha contract review bottleneck</A> and{" "}
        <A href="/insights/murabaha-financing-software">Murabaha financing software</A>.
      </P>

      <AylinorTeaser
        heading="Your next audit will ask how each Murabaha was reviewed"
        body="Boards, regulators and external auditors increasingly expect a documented trail showing that every Murabaha was checked against its conditions before it reached the scholar, not reconstructed afterwards. Aylinor, our Murabaha pre-review and audit-readiness platform, is being introduced through institutional pilots. Teams that begin now will have a clean evidence trail before the next cycle, rather than scrambling during it."
        topic="Aylinor: Murabaha pre-review and audit readiness"
      />
    </ArticleShell>
  );
}
