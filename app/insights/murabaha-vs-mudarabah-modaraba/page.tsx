import ArticleShell, { buildMetadata, type ArticleCfg } from "@/components/insights/ArticleShell";
import { H2, P, A, Callout, Compare, Checklist, StatRow, ConceptCards, AylinorTeaser } from "@/components/insights/Blocks";
import { PartyFlow, ScenarioBars } from "@/components/insights/Diagrams";

const cfg: ArticleCfg = {
  slug: "murabaha-vs-mudarabah-modaraba",
  title: "Murabaha vs Mudarabah (Modaraba): Key Differences Explained",
  headline: "Murabaha vs Mudarabah (Modaraba): What Is the Difference?",
  subtitle:
    "Murabaha is a sale with a fixed, disclosed profit. Mudarabah, known in Pakistan as Modaraba, is a profit-sharing partnership where one side brings capital and the other brings skill. They sound alike and work in opposite ways.",
  description:
    "Murabaha vs Mudarabah (Modaraba): a clear comparison of sale vs profit-sharing partnership, risk, returns, who bears loss, examples, and where each is used, including Modaraba in Pakistan.",
  published: "2026-12-17",
  displayDate: "17 December 2026",
  category: "Islamic Finance",
  readTime: "8 min read",
  keywords: [
    "murabaha vs mudarabah",
    "murabaha vs modaraba",
    "difference between murabaha and mudarabah",
    "modaraba meaning",
    "modaraba Pakistan",
    "mudarabah profit sharing",
    "rabb-ul-mal mudarib",
    "Islamic finance contracts compared",
    "sale vs partnership Islamic finance",
    "AAOIFI Shariah Standard 13",
  ],
  tags: ["Murabaha", "Mudarabah", "Modaraba", "Islamic Finance Contracts", "Profit Sharing", "Pakistan Islamic Finance"],
  about: ["Murabaha", "Mudarabah", "Modaraba", "Islamic finance contracts"],
  answer:
    "Murabaha is a sale: the bank sells an asset to the customer at cost plus a disclosed profit, so the return is fixed and known. Mudarabah (spelled Modaraba in Pakistan) is a partnership: one party provides capital, the other provides expertise, and profit is shared by an agreed ratio while financial loss falls on the capital provider. Murabaha gives certainty; Mudarabah shares risk.",
  toc: [
    { id: "at-a-glance", label: "The difference at a glance" },
    { id: "murabaha", label: "How Murabaha works" },
    { id: "mudarabah", label: "How Mudarabah works" },
    { id: "returns", label: "Returns and risk compared" },
    { id: "modaraba", label: "Modaraba in Pakistan" },
    { id: "which", label: "Which one is used when" },
    { id: "mistakes", label: "Common confusions" },
  ],
  scene: {
    term: "Murabaha vs Mudarabah",
    arabic: "مضاربة",
    tagline: "A sale with fixed profit, or a partnership with shared risk.",
    rows: [
      { k: "Murabaha", v: "Sale" },
      { k: "Mudarabah", v: "Partnership" },
      { k: "Return", v: "Fixed vs shared" },
      { k: "Loss", v: "Debt vs capital" },
    ],
    chips: ["Sale vs partnership", "Know the difference"],
  },
  faqs: [
    { q: "What is the main difference between Murabaha and Mudarabah?", a: "Murabaha is a sale contract with a disclosed, fixed profit. Mudarabah is a partnership contract in which profit is shared by ratio and the capital provider bears financial loss. One creates a debt; the other shares risk." },
    { q: "Is Modaraba the same as Mudarabah?", a: "Yes. Modaraba is the spelling commonly used in Pakistan. In Pakistan the word also refers to a regulated type of financial institution, a Modaraba company that manages Modaraba funds under a specific law." },
    { q: "Who bears the loss in a Mudarabah?", a: "The capital provider (rabb-ul-mal) bears the financial loss. The manager (mudarib) loses the effort they put in and any expected share of profit, unless the loss results from the manager’s negligence or breach of terms, in which case the manager can be held liable." },
    { q: "Why is Murabaha used more than Mudarabah by banks?", a: "Murabaha produces predictable receivables and is easier to price, document and manage. Mudarabah exposes the bank to venture risk and requires closer monitoring, so it is used more for deposits and investment pools than for retail financing." },
    { q: "Can profit in Mudarabah be a fixed amount?", a: "No. Profit must be a percentage of actual profit. Guaranteeing a fixed sum to the capital provider regardless of results is not allowed." },
  ],
  related: [
    { href: "/insights/what-is-murabaha", title: "What Is Murabaha?", note: "The full step-by-step guide." },
    { href: "/insights/what-is-musharakah", title: "What Is Musharakah?", note: "The other partnership contract, explained." },
    { href: "/insights/islamic-finance-vs-conventional-finance", title: "Islamic vs conventional finance", note: "Where all these contracts fit." },
    { href: "/insights/who-can-build-an-islamic-fintech", title: "Who can build an Islamic fintech?", note: "Why contract knowledge is only the start." },
  ],
};

export const metadata = buildMetadata(cfg);

export default function Page() {
  return (
    <ArticleShell cfg={cfg}>
      <StatRow
        items={[
          { v: "Sale", k: "Murabaha is a" },
          { v: "Partnership", k: "Mudarabah is a" },
          { v: "Fixed", k: "Murabaha return" },
          { v: "Shared", k: "Mudarabah return" },
        ]}
      />

      <H2 id="at-a-glance">The difference at a glance</H2>
      <Compare
        head={["", "Murabaha", "Mudarabah / Modaraba"]}
        rows={[
          ["Nature of contract", "Sale (cost plus profit)", "Partnership (capital plus expertise)"],
          ["Parties", "Seller (bank) and buyer (customer)", "Capital provider (rabb-ul-mal) and manager (mudarib)"],
          ["Return", "Fixed, disclosed profit built into the price", "Share of actual profit, by agreed ratio"],
          ["Outcome known in advance?", "Yes", "No"],
          ["Who bears loss?", "Customer still owes the agreed price", "Capital provider bears financial loss"],
          ["Needs a real asset sale?", "Yes", "No, but capital must fund a lawful business"],
          ["Typical use", "Vehicles, goods, working capital, homes", "Investment pools, deposits, project funding"],
        ]}
      />

      <H2 id="murabaha">How Murabaha works</H2>
      <P>
        In a <A href="/insights/what-is-murabaha">Murabaha</A> the bank buys an asset the customer needs, becomes its
        owner, and sells it to the customer at its cost plus a disclosed profit. The customer typically pays in
        instalments. The price is fixed at signing, and the bank’s return does not depend on how the customer’s
        business performs.
      </P>

      <H2 id="mudarabah">How Mudarabah works</H2>
      <PartyFlow
        title="A Mudarabah partnership"
        nodes={[
          { id: "inv", label: "Investor", sub: "Rabb-ul-mal", x: 110, y: 70, accent: true },
          { id: "mgr", label: "Manager", sub: "Mudarib", x: 570, y: 70 },
          { id: "biz", label: "Business", sub: "Lawful venture", x: 340, y: 255 },
        ]}
        edges={[
          { from: "inv", to: "mgr", n: 1, bend: 0 },
          { from: "mgr", to: "biz", n: 2, bend: 20 },
          { from: "biz", to: "inv", n: 3, bend: 0 },
          { from: "biz", to: "mgr", n: 4, bend: 20 },
        ]}
        legend={[
          { n: 1, text: "Investor provides all the capital and agrees a profit ratio, such as 60:40." },
          { n: 2, text: "Manager invests the capital in a lawful business using their expertise." },
          { n: 3, text: "Investor receives their agreed share of profit, or bears any financial loss." },
          { n: 4, text: "Manager receives their agreed share of profit for their work." },
        ]}
      />
      <P>
        The manager contributes labour and expertise, the investor contributes money. Profit is split by a ratio fixed
        in advance. If the venture loses money, the investor loses capital, while the manager loses the reward for their
        effort. The manager is personally liable only if they were negligent or broke the agreed terms.
      </P>
      <Callout tone="tip" title="Mudarabah and Musharakah are not the same">
        <p>
          In a Mudarabah only one party puts in capital. In a <A href="/insights/what-is-musharakah">Musharakah</A> every
          partner does, and all may take part in management.
        </p>
      </Callout>

      <H2 id="returns">Returns and risk compared</H2>
      <ScenarioBars
        title="Return to the financier on 100 of capital"
        caption="Illustrative only. Mudarabah assumes a 60:40 profit split (financier:manager) and a business profit of 20, 5 or a loss of 10. Murabaha assumes a fixed 8% disclosed profit."
        aLabel="Murabaha (fixed profit)"
        bLabel="Mudarabah (60% of profit)"
        groups={[
          { label: "Strong year", a: 8, b: 12 },
          { label: "Weak year", a: 8, b: 3 },
          { label: "Loss year", a: 8, b: -10 },
        ]}
      />
      <P>
        The chart shows the trade-off. Murabaha returns are stable because the profit is built into a sale price. A
        Mudarabah can earn more in a strong year but can also lose capital. That risk-sharing is why Mudarabah is treated
        as the most “equity-like” Islamic contract, while Murabaha behaves more like a debt claim backed by a trade.
      </P>

      <H2 id="modaraba">Modaraba in Pakistan</H2>
      <P>
        In Pakistan the contract is spelled <strong>Modaraba</strong>, and the word has a second meaning. A{" "}
        <em>Modaraba company</em> is a regulated financial institution that raises funds from certificate holders and
        invests them under Modaraba principles. These entities operate under the Modaraba Companies and Modaraba
        (Floatation and Control) Ordinance, 1980, and are supervised by the Securities and Exchange Commission of
        Pakistan (SECP). Many listed Modarabas also use Murabaha and Ijarah to deploy funds, so the two ideas often meet
        inside one institution.
      </P>
      <ConceptCards
        items={[
          { tag: "Contract", title: "Mudarabah", body: "The Islamic partnership contract where capital and expertise come from different parties." },
          { tag: "Institution", title: "Modaraba company", body: "A Pakistani regulated entity that manages a Modaraba fund and issues certificates to investors." },
        ]}
      />

      <H2 id="which">Which one is used when</H2>
      <Checklist
        columns={1}
        items={[
          "A customer needs to buy a specific asset: Murabaha (or Ijarah)",
          "A bank wants predictable, asset-backed receivables: Murabaha",
          "Investors pool funds with a professional manager: Mudarabah",
          "Funds are raised from depositors and invested: Mudarabah-based deposit models",
          "Capital and management both come from several partners: Musharakah",
        ]}
      />

      <H2 id="mistakes">Common confusions</H2>
      <P>
        <strong>“Profit” appears in both, so they are similar.</strong> They are not. In Murabaha the profit is a known
        mark-up on a sale. In Mudarabah it is an uncertain outcome that is split.
      </P>
      <P>
        <strong>“Mudarabah guarantees a return.”</strong> It cannot. If a product advertises a guaranteed fixed return
        and calls itself Mudarabah, its structure deserves a hard look from the Shariah board.
      </P>
      <P>
        <strong>“Murabaha is a loan with a different name.”</strong> Only when it is operated incorrectly, for example
        when the bank never owns the asset. Done properly, it is a real sale. The difference is in the execution, which
        is why records matter.
      </P>

      <AylinorTeaser
        heading="The contract name is not what auditors check"
        body="Whether a product is called Murabaha or Modaraba, reviewers are asked to evidence how it was actually executed. Institutions that can show a consistent, documented pre-review before scholar sign-off will have an easier time in front of boards and regulators. Aylinor, our audit-readiness platform, is open to institutions through structured pilots. If your next review cycle is close, the right time to start was last quarter; the next best time is now."
        topic="Aylinor: pre-review across contract types"
      />
    </ArticleShell>
  );
}
