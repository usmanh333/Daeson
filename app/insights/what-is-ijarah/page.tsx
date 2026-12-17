import ArticleShell, { buildMetadata, type ArticleCfg } from "@/components/insights/ArticleShell";
import { H2, P, A, Callout, Compare, Checklist, ConceptCards, StatRow, AylinorTeaser } from "@/components/insights/Blocks";
import { PartyFlow } from "@/components/insights/Diagrams";

const cfg: ArticleCfg = {
  slug: "what-is-ijarah",
  title: "What Is Ijarah? Islamic Leasing Explained with Examples",
  headline: "What Is Ijarah? Islamic Leasing and How It Works",
  subtitle:
    "Ijarah is the Islamic lease. The bank owns the asset, the customer uses it and pays rent, and ownership may transfer at the end. Here is how it works, where it differs from a conventional lease, and what to watch for.",
  description:
    "What is Ijarah? A clear guide to Islamic leasing: how Ijarah and Ijarah Muntahia Bittamleek work, a worked example, conditions, differences from conventional leases, and FAQs.",
  published: "2026-12-17",
  displayDate: "17 December 2026",
  category: "Islamic Finance",
  readTime: "8 min read",
  keywords: [
    "what is ijarah",
    "ijarah meaning",
    "ijarah Islamic leasing",
    "ijarah muntahia bittamleek",
    "Islamic lease to own",
    "ijarah vs conventional lease",
    "ijarah example",
    "Islamic home finance",
    "Islamic car finance",
    "sukuk al-ijarah",
    "AAOIFI Shariah Standard 9",
  ],
  tags: ["Ijarah", "Islamic Leasing", "Lease-to-Own", "Islamic Finance", "Sukuk", "Shariah Compliance"],
  about: ["Ijarah", "Islamic leasing", "Islamic finance", "Ijarah Muntahia Bittamleek"],
  answer:
    "Ijarah is an Islamic lease. The financier buys an asset and keeps ownership while the customer uses it in return for agreed rent. Because the customer pays for the use of a real asset, not for borrowed money, the structure avoids interest. In Ijarah Muntahia Bittamleek, ownership can pass to the customer at the end of the term through a separate sale or gift.",
  toc: [
    { id: "meaning", label: "What Ijarah means" },
    { id: "how-it-works", label: "How Ijarah works" },
    { id: "example", label: "A worked example" },
    { id: "imb", label: "Ijarah Muntahia Bittamleek (lease to own)" },
    { id: "rules", label: "Rules that make Ijarah valid" },
    { id: "vs-lease", label: "Ijarah vs a conventional lease" },
    { id: "where", label: "Where Ijarah is used" },
  ],
  scene: {
    term: "Ijarah Agreement",
    arabic: "إجارة",
    tagline: "Rent for the use of an asset the bank owns.",
    rows: [
      { k: "Owner", v: "Bank (lessor)" },
      { k: "User", v: "Customer (lessee)" },
      { k: "Payment", v: "Agreed rent" },
      { k: "End of term", v: "Return or buy" },
    ],
    chips: ["Bank owns asset", "Rent, not interest"],
  },
  faqs: [
    { q: "What does Ijarah mean?", a: "Ijarah is Arabic for hiring or leasing. In Islamic finance it is a contract in which one party gives another the right to use an asset for a set period in return for a set payment, while ownership stays with the lessor." },
    { q: "Who is responsible for maintenance in Ijarah?", a: "The owner (the bank) is responsible for major maintenance and for risks that stem from ownership, such as destruction of the asset not caused by the customer. The customer is responsible for ordinary running costs and for damage caused by misuse or negligence. Exact allocation follows the contract and the institution’s Shariah board." },
    { q: "Is Ijarah the same as a hire-purchase?", a: "Not exactly. Classic Ijarah is a pure lease. Ijarah Muntahia Bittamleek adds a way for ownership to transfer at the end, but it must be done through a separate promise, sale or gift, not by making the lease and the sale one binding contract." },
    { q: "Can the rent change during an Ijarah?", a: "Rent can be reviewed against a reference rate in advance for defined periods, as long as the rent for each period is known and agreed before that period begins. Rent that is open-ended or uncertain is not acceptable." },
    { q: "Is Ijarah used for home financing?", a: "Yes. Ijarah is widely used for home and commercial property finance, alongside Diminishing Musharakah. The bank owns the property, the customer lives in it and pays rent." },
  ],
  related: [
    { href: "/insights/what-is-murabaha", title: "What Is Murabaha?", note: "Cost-plus sale: the other major Islamic financing contract." },
    { href: "/insights/what-is-musharakah", title: "What Is Musharakah?", note: "Partnership financing and Diminishing Musharakah." },
    { href: "/insights/islamic-finance-vs-conventional-finance", title: "Islamic vs conventional finance", note: "Why these contracts exist." },
    { href: "/insights/who-can-build-an-islamic-fintech", title: "Who can build an Islamic fintech?", note: "What it takes beyond a rebranded loan app." },
  ],
};

export const metadata = buildMetadata(cfg);

export default function Page() {
  return (
    <ArticleShell cfg={cfg}>
      <StatRow
        items={[
          { v: "Lease", k: "Contract type" },
          { v: "Bank", k: "Owns the asset" },
          { v: "Rent", k: "Instead of interest" },
          { v: "Optional", k: "Transfer at the end" },
        ]}
      />

      <H2 id="meaning">What Ijarah means</H2>
      <P>
        <em>Ijarah</em> is the Arabic word for hiring or leasing. In Islamic law, what is sold in an Ijarah is not the
        asset itself but the right to use it, called <em>usufruct</em>, for a defined period. The owner stays the owner and
        is paid rent for letting someone else benefit from the asset.
      </P>
      <P>
        That distinction is what keeps Ijarah clear of interest: the customer is not paying for money that was lent. They
        are paying for the use of a real asset that the financier owns and carries the risk of.
      </P>

      <H2 id="how-it-works">How Ijarah works</H2>
      <PartyFlow
        title="The Ijarah transaction flow"
        nodes={[
          { id: "sup", label: "Supplier", sub: "Seller of asset", x: 110, y: 250 },
          { id: "bank", label: "Bank", sub: "Lessor / owner", x: 340, y: 70, accent: true },
          { id: "cus", label: "Customer", sub: "Lessee / user", x: 570, y: 250 },
        ]}
        edges={[
          { from: "bank", to: "sup", n: 1, bend: 0 },
          { from: "bank", to: "cus", n: 2, bend: 16 },
          { from: "cus", to: "bank", n: 3, bend: 16 },
        ]}
        legend={[
          { n: 1, text: "Bank buys the asset the customer needs and becomes its owner." },
          { n: 2, text: "Bank leases the asset to the customer for an agreed term and delivers it." },
          { n: 3, text: "Customer pays the agreed rent for the term and uses the asset." },
          { n: 4, text: "At the end, the asset is returned or, under IMB, ownership transfers separately." },
        ]}
      />

      <H2 id="example">A worked example</H2>
      <P>
        A clinic wants a diagnostic scanner worth 120,000 but would rather not tie up cash.
      </P>
      <Compare
        head={["Item", "Detail"]}
        rows={[
          ["Bank buys the scanner", "Bank pays the supplier 120,000 and owns the scanner"],
          ["Lease term", "5 years"],
          ["Rent", "Agreed monthly rent, set out in the contract for each period"],
          ["Maintenance", "Bank handles major maintenance and ownership risks; clinic handles day-to-day use"],
          ["End of term", "Scanner is returned, or ownership transfers under a separate agreement"],
        ]}
      />

      <H2 id="imb">Ijarah Muntahia Bittamleek (lease to own)</H2>
      <P>
        Most retail Ijarah products, such as car and home finance, end with the customer owning the asset. This variation
        is called <strong>Ijarah Muntahia Bittamleek</strong> (IMB), meaning “a lease ending in ownership”. The transfer
        happens through one of a few accepted routes:
      </P>
      <ConceptCards
        items={[
          { tag: "Route 1", title: "Gift", body: "The bank gifts the asset to the customer once all rent is paid, under a separate promise." },
          { tag: "Route 2", title: "Sale at a nominal price", body: "The bank sells the asset for a token or agreed price at the end of the term." },
          { tag: "Route 3", title: "Sale at market value", body: "The asset is sold at its market price at the end of the lease." },
          { tag: "Route 4", title: "Gradual transfer", body: "Ownership moves in parts during the term through separate, documented sales." },
        ]}
      />
      <Callout tone="warn" title="Two contracts in one is the classic trap">
        <p>
          A lease and a sale must not be bound together in a single contract that makes the sale automatic. The transfer
          has to be a separate, properly documented act. Many weak Ijarah files fail on exactly this point.
        </p>
      </Callout>

      <H2 id="rules">Rules that make Ijarah valid</H2>
      <Checklist
        items={[
          "The asset is owned by the lessor before it is leased",
          "The asset and its permitted use are clearly described",
          "The lease term and rent are known and agreed",
          "The lessor bears the risks of ownership (major maintenance, takaful or insurance)",
          "The lessee bears damage caused by misuse or negligence",
          "Transfer of ownership, if any, is a separate act",
          "Rent starts only when the asset is delivered and usable",
          "The asset is used for lawful purposes",
        ]}
      />

      <H2 id="vs-lease">Ijarah vs a conventional lease</H2>
      <Compare
        head={["Area", "Conventional finance lease", "Ijarah"]}
        rows={[
          ["Ownership risk", "Often pushed to the lessee", "Stays with the owner for major risks"],
          ["Rent before delivery", "Can start on signing", "Starts only when the asset is usable"],
          ["Late payment", "Penalty interest is common", "No interest; charges follow Shariah board rules"],
          ["Ownership at end", "May be built into the lease", "Must be a separate act"],
          ["Oversight", "Financial regulator", "Regulator plus Shariah governance"],
        ]}
      />

      <H2 id="where">Where Ijarah is used</H2>
      <P>
        Ijarah underpins vehicle and equipment finance, home and commercial property finance, aircraft and shipping
        leases, and <strong>sukuk al-ijarah</strong>, one of the most common sukuk structures, where investors hold
        certificates backed by leased assets. Compare it with{" "}
        <A href="/insights/what-is-murabaha">Murabaha</A>, where the customer buys the asset, and{" "}
        <A href="/insights/what-is-musharakah">Musharakah</A>, where the customer and bank co-own it.
      </P>

      <AylinorTeaser
        heading="Leases fail on small details. So do audits."
        body="Delivery dates, rent start dates, risk allocation and the separate transfer step all have to line up, and reviewers are being asked to prove they did. Aylinor is our audit-readiness platform for Islamic contract review, currently available through institutional pilots. Early pilots are scoped around real workflows, so the sooner your team starts the conversation, the sooner it is ready."
        topic="Aylinor: contract review and audit readiness"
      />
    </ArticleShell>
  );
}
