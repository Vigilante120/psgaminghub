// DRAFT FOR LEGAL REVIEW: written from how the store works today, not checked by a lawyer.
// Values in [SQUARE BRACKETS] come from BUSINESS in src/lib/store.ts and must be filled in before launch.
import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Fill, H2 } from "@/components/LegalPage";
import ContactDetails from "@/components/ContactDetails";
import { BUSINESS, RENT_DAYS, STORE_NAME } from "@/lib/store";

export const metadata: Metadata = {
  title: "Delivery policy",
  description: `How ${STORE_NAME} delivers digital PS5 and PS4 games: no physical shipping, set up with you on WhatsApp after payment.`,
  alternates: { canonical: "/delivery-policy" },
};

export default function DeliveryPolicyPage() {
  return (
    <LegalPage title="Delivery policy" current="/delivery-policy">
      <p>
        Everything {STORE_NAME} sells is <strong>digital</strong>. Nothing is shipped, and there are no shipping charges.
      </p>

      <H2>What to have ready</H2>
      <ul>
        <li>Your <strong>PS5 or PS4</strong>, switched on and connected to the internet.</li>
        <li>The <strong>WhatsApp number</strong> you gave on your order, so we can reach you.</li>
        <li>For a <strong>Primary</strong> slot: your own PSN account signed in on the console.</li>
        <li>A few minutes to follow our steps. When we ask, you send us the <strong>code shown on your console</strong>.</li>
        <li>For a <strong>Secondary</strong> slot or <strong>Rent</strong>: an internet connection you can keep on at all times, because these are played from an ID we provide, online only.</li>
      </ul>

      <H2>How delivery works</H2>
      <ul>
        <li>After you pay, attach your payment screenshot(s) on your order page and confirm with us on WhatsApp.</li>
        <li>We verify the payment. Your order then shows <strong>Payment verified</strong>.</li>
        <li>We message you on WhatsApp and set the game up on your console together.</li>
        <li>Once done, your order shows <strong>Delivered</strong> and your purchase receipt appears on your order page.</li>
      </ul>
      <p>
        Watch our <Link href="/#how-it-works">PS5 and PS4 setup videos</Link> to see the steps before you buy.
      </p>

      <H2>How long it takes</H2>
      <p>
        Most orders are delivered within minutes of payment verification during working hours. Our working hours are{" "}
        <Fill value={BUSINESS.workingHours} />. Orders paid outside these hours are delivered when we're next open. You can
        follow every step on <Link href="/orders">My orders</Link>.
      </p>

      <H2>Rent</H2>
      <p>
        A rental's {RENT_DAYS} days start when we deliver the game. When they end, we email you the steps to remove the ID
        from your console.
      </p>

      <H2>If we can't deliver</H2>
      <p>
        If we can't deliver your order, we refund you in full. See our <Link href="/refund-policy">refund policy</Link>.
      </p>

      <H2>Contact</H2>
      <ContactDetails />
    </LegalPage>
  );
}
