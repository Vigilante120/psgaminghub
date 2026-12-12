// DRAFT FOR LEGAL REVIEW: written from how the store works today, not checked by a lawyer.
// Values in [SQUARE BRACKETS] come from BUSINESS in src/lib/store.ts and must be filled in before launch.
import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Fill, H2 } from "@/components/LegalPage";
import ContactDetails from "@/components/ContactDetails";
import { RENT_EXPLAINER, SLOT_EXPLAINER } from "@/lib/faq";
import { BUSINESS, MAX_QTY, REFUND_PROMISE, RENT_DAYS, SECONDARY_WARNING, STORE_NAME } from "@/lib/store";

export const metadata: Metadata = {
  title: "Terms of service",
  description: `The terms for buying and using games from ${STORE_NAME}: Primary, Secondary and Rent slots, payment, delivery and reviews.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      current="/terms"
      intro={`These terms apply when you use www.psgaminghub.com or buy from ${STORE_NAME}. By placing an order, you agree to them.`}
    >
      <H2>1. Who we are</H2>
      <p>
        {STORE_NAME} is run by <Fill value={BUSINESS.legalName} />, <Fill value={BUSINESS.address} />
        {BUSINESS.gstin && <> (GSTIN {BUSINESS.gstin})</>}. &quot;We&quot; and &quot;us&quot; in these terms mean {STORE_NAME}.
      </p>
      <p>
        {STORE_NAME} is an independent store. We are <strong>not affiliated with, endorsed by or sponsored by Sony Interactive
        Entertainment</strong>. PlayStation, PS4 and PS5 are trademarks of their owners, and game names belong to their publishers.
      </p>

      <H2>2. What we sell: Primary, Secondary and Rent</H2>
      <p>We sell digital PS5 and PS4 games as slots. In our own words, as on our FAQ:</p>
      <blockquote className="border-l-2 border-brand pl-4 text-white">{SLOT_EXPLAINER}</blockquote>
      <blockquote className="border-l-2 border-brand pl-4 text-white">{RENT_EXPLAINER}</blockquote>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { t: "Primary", yes: ["Played from your personal account", "Lifetime access", "Online and offline"], no: ["Can't be rented", "You don't own the account the game was bought on"] },
          { t: "Secondary", yes: ["Played from the ID we provide", "Same gameplay and features as Primary"], no: ["Online only: no offline play", "Not on your own account", "You don't own the ID"] },
          { t: `Rent (${RENT_DAYS} days)`, yes: ["A Secondary slot on the ID we provide", `${RENT_DAYS} days from delivery`], no: ["Online only: no offline play", "Access ends after the rental", "No partial refunds"] },
        ].map((s) => (
          <div key={s.t} className="rounded-xl border border-line bg-panel p-4 text-sm">
            <h3 className="font-display font-bold uppercase tracking-wide text-white">{s.t}</h3>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">Includes</p>
            <ul>{s.yes.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-hot">Doesn&apos;t include</p>
            <ul>{s.no.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>

      <H2>3. Internet needed for Secondary and Rent</H2>
      <p>
        Secondary slots and Rent are played from an ID we provide, online only. {SECONDARY_WARNING} If your console goes
        offline, the game won&apos;t start until it&apos;s back online. This is how these slots work, not a fault.
      </p>

      <H2>4. When a rental ends</H2>
      <p>
        A rental lasts {RENT_DAYS} days, counted from when we deliver the game. When it ends, your access to the game ends
        too, and we email you the steps to remove the ID from your PS5 or PS4. Please remove it promptly. To keep playing,
        you can rent again or buy a slot.
      </p>

      <H2>5. Your account on our website</H2>
      <ul>
        <li>You need an account on our website to order. Keep your login details safe; you&apos;re responsible for orders placed with them.</li>
        <li>Give us a correct name, email and WhatsApp number, because we deliver and send updates through them.</li>
      </ul>

      <H2>6. Orders, prices and stock</H2>
      <ul>
        <li>Prices are in Indian rupees, include any applicable taxes, and are shown at checkout.</li>
        <li>A crossed-out price is the game&apos;s retail price, shown for comparison.</li>
        <li>You can order up to {MAX_QTY} copies of the same game, console and slot in one order.</li>
        <li>Placing an order holds the stock for you. Unpaid orders may be cancelled so the stock goes back on sale.</li>
        <li>If a price or listing is clearly wrong, we may cancel the order and refund any payment in full.</li>
      </ul>

      <H2>7. Payment and delivery</H2>
      <p>
        We accept UPI only, by QR code or to our UPI ID. Attach a screenshot of each payment on your order page. Your order
        is confirmed only after we verify the payment. Never pay to any UPI ID other than the one shown on your order page.
        We then set the game up with you on WhatsApp: see our <Link href="/delivery-policy">delivery policy</Link>.
      </p>

      <H2>8. Slot rules</H2>
      <ul>
        <li>Don&apos;t change the email, password or any other details of the ID we provide, and don&apos;t add or remove security settings.</li>
        <li>Don&apos;t share the ID&apos;s details with anyone, or sign in to it on another console.</li>
        <li>On a Secondary slot or Rent, keep your console connected to the internet.</li>
        <li>When a rental ends, remove the ID from your console.</li>
      </ul>
      <p>If these rules are broken, we may stop access to the game without a refund.</p>

      <H2>9. Refunds</H2>
      <p>
        {REFUND_PROMISE} The details are in our <Link href="/refund-policy">refund &amp; cancellation policy</Link>.
      </p>

      <H2>10. Reviews and emails</H2>
      <p>
        Customers who received a game can review it. We check reviews before they appear and may decline ones that are
        abusive, off-topic, misleading or contain personal details. We approve or decline reviews on these grounds only, not
        on whether they&apos;re positive. We email you about your orders and may send a reminder about games left in your
        cart; every reminder has an unsubscribe link.
      </p>

      <H2>11. What we&apos;re responsible for</H2>
      <p>
        We do our best to keep every game working. We aren&apos;t responsible for things outside our control, such as
        PlayStation Network outages, your internet connection, or changes Sony or a publisher makes to accounts, games or
        their rules. Our total liability for any order is limited to the amount you paid for it. Nothing in these terms
        limits your rights under Indian consumer law.
      </p>

      <H2>12. Changes, governing law and disputes</H2>
      <p>
        We may update these terms; the effective date at the top shows the latest version. Orders are covered by the terms in
        place when they were placed. These terms are governed by the laws of India. Please contact our{" "}
        <Link href="/contact">Grievance Officer</Link> first; any dispute is subject to the courts with jurisdiction under
        Indian law.
      </p>

      <H2>13. Contact</H2>
      <ContactDetails />
      <p>
        Also read our <Link href="/privacy-policy">privacy policy</Link>.
      </p>
    </LegalPage>
  );
}
