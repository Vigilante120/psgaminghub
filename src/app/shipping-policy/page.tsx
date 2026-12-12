import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { H2 } from "@/components/LegalPage";
import ContactDetails from "@/components/ContactDetails";
import { RENT_DAYS, STORE_NAME } from "@/lib/store";

export const metadata: Metadata = {
  title: "Delivery policy",
  description: `How ${STORE_NAME} delivers digital PS5 and PS4 games: no physical shipping, set up with you on WhatsApp after payment.`,
  alternates: { canonical: "/shipping-policy" },
};

export default function ShippingPolicyPage() {
  return (
    <LegalPage title="Delivery policy" current="/shipping-policy">
      <p>
        Everything {STORE_NAME} sells is <strong>digital</strong>. Nothing is shipped, and there are no shipping charges.
      </p>
      <H2>How delivery works</H2>
      <ul>
        <li>After you pay, attach your payment screenshot(s) on your order page and confirm with us on WhatsApp.</li>
        <li>We verify the payment. Your order then shows <strong>Payment verified</strong>.</li>
        <li>
          We message you on WhatsApp at the number on your order and set the game up on your PS5 or PS4 together. When we
          ask, send us the code shown on your console.
        </li>
        <li>Once done, your order shows <strong>Delivered</strong> and your purchase receipt appears on your order page.</li>
      </ul>
      <H2>How long it takes</H2>
      <p>
        Most orders are delivered within minutes of payment verification during working hours. Orders paid late at night
        or on holidays may be delivered the next working day. You can follow every step on{" "}
        <Link href="/orders">My orders</Link>.
      </p>
      <H2>Rent</H2>
      <p>
        A rental's {RENT_DAYS} days start when we deliver the game. When they end, we email you the steps to remove the ID
        from your console.
      </p>
      <H2>If we can't deliver</H2>
      <p>
        If we can't deliver your order (for example, the game sold out or we couldn't verify your payment), we refund you in
        full. See our <Link href="/refund-policy">refund policy</Link>.
      </p>
      <H2>Contact</H2>
      <ContactDetails />
    </LegalPage>
  );
}
