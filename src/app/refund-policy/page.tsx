// DRAFT FOR LEGAL REVIEW: written from how the store works today, not checked by a lawyer.
// Values in [SQUARE BRACKETS] come from BUSINESS in src/lib/store.ts and must be filled in before launch.
import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Fill, H2 } from "@/components/LegalPage";
import ContactDetails from "@/components/ContactDetails";
import { BUSINESS, REFUND_PROMISE, RENT_DAYS, STORE_NAME } from "@/lib/store";

export const metadata: Metadata = {
  title: "Refund & cancellation policy",
  description: `${STORE_NAME} refunds in full if we can't complete your order. Read when refunds apply and how cancellations work.`,
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & cancellation"
      current="/refund-policy"
      intro="Our games are digital, so refunds work differently from physical products. Here's exactly when you get your money back."
    >
      <p className="rounded-xl border border-brand/40 bg-brand/10 px-4 py-3 !text-white">
        <strong>Our promise:</strong> {REFUND_PROMISE}
      </p>

      <H2>When you get a full refund</H2>
      <ul>
        <li><strong>We can't complete your order</strong>, for example because the game sold out after you paid.</li>
        <li><strong>We cancel your order</strong> for any reason after you've paid.</li>
        <li><strong>You paid twice</strong> for the same order: we refund the extra payment.</li>
        <li><strong>You paid more than the order total</strong>: we refund the difference.</li>
      </ul>
      <p>
        If you paid less than the total, we'll ask you to pay the rest. If you'd rather not, we refund what you paid and
        cancel the order.
      </p>

      <H2>When refunds don't apply</H2>
      <p>
        Once a game is <strong>delivered</strong> (set up on your console with you), it can't be returned, so there are no
        refunds after delivery. This includes:
      </p>
      <ul>
        <li>Changing your mind, or buying the wrong game, console (PS5 / PS4) or slot.</li>
        <li>
          A Secondary slot or Rent not working while your console is offline. These are played from an ID we provide,{" "}
          <strong>online only</strong>, and need an internet connection at all times.
        </li>
        <li>Problems caused by breaking the slot rules in our <Link href="/terms">terms</Link>, such as changing the details of the ID we provide.</li>
        <li>Rentals ended early by you: the {RENT_DAYS} days aren't refunded in part.</li>
      </ul>
      <p>Not sure which game or slot is right? Ask us on WhatsApp before you pay.</p>

      <H2>Cancelling an order</H2>
      <ul>
        <li><strong>Before you pay:</strong> no charge. Unpaid orders are cancelled after a while so the stock goes back on sale.</li>
        <li><strong>After you pay, before delivery:</strong> message us on WhatsApp with your order number and we refund you in full.</li>
        <li><strong>After delivery:</strong> orders can't be cancelled.</li>
      </ul>

      <H2>How refunds are paid</H2>
      <p>
        Refunds go back by UPI to the account you paid from, <Fill value={BUSINESS.refundTimeline} /> of us confirming the
        refund. Message us with your order number to start one.
      </p>

      <H2>Contact</H2>
      <ContactDetails />
    </LegalPage>
  );
}
