import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { H2 } from "@/components/LegalPage";
import ContactDetails from "@/components/ContactDetails";
import { MAX_QTY, RENT_DAYS, STORE_NAME } from "@/lib/store";

export const metadata: Metadata = {
  title: "Terms of service",
  description: `The terms for buying and using games from ${STORE_NAME}: slots, rentals, payment, delivery and reviews.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      current="/terms"
      intro={`These terms apply when you use www.psgaminghub.com or buy from ${STORE_NAME}. By placing an order, you agree to them.`}
    >
      <H2>1. What we sell</H2>
      <p>
        We sell access to digital PS5 and PS4 games through PlayStation accounts we provide, as slots:
      </p>
      <ul>
        <li><strong>Primary:</strong> you play from your own profile on your console, online and offline, with lifetime access.</li>
        <li><strong>Secondary:</strong> you play from the account we provide, with the same gameplay, but your console must stay connected to the internet.</li>
        <li><strong>Rent:</strong> a Secondary slot for {RENT_DAYS} days from delivery.</li>
      </ul>
      <p>
        You don't become the owner of the PlayStation account; you get to play the game on it as described above. {STORE_NAME}{" "}
        is not affiliated with Sony Interactive Entertainment.
      </p>

      <H2>2. Your account</H2>
      <ul>
        <li>You need an account on our website to order. Keep your login details safe; you're responsible for orders placed with them.</li>
        <li>Give us a correct name, email and WhatsApp number, because we deliver and send updates through them.</li>
      </ul>

      <H2>3. Orders, prices and stock</H2>
      <ul>
        <li>Prices are in Indian rupees and shown at checkout. Offers and discounts apply only while they run and as described.</li>
        <li>You can order up to {MAX_QTY} copies of the same game, console and slot in one order.</li>
        <li>Placing an order holds the stock for you. Unpaid orders may be cancelled so the stock goes back on sale.</li>
        <li>If a price or listing is clearly wrong, we may cancel the order and refund any payment in full.</li>
      </ul>

      <H2>4. Payment</H2>
      <p>
        We accept UPI only, by QR code or to our UPI ID. Attach a screenshot of each payment on your order page. Your order
        is confirmed only after we verify the payment. Never pay to any UPI ID other than the one shown on your order page.
      </p>

      <H2>5. Delivery</H2>
      <p>
        We set the game up with you on WhatsApp after verifying your payment. Details are in our{" "}
        <Link href="/shipping-policy">delivery policy</Link>.
      </p>

      <H2>6. Slot rules</H2>
      <p>To keep your game working, please:</p>
      <ul>
        <li>Don't change the email, password or any other details of the account we provide, and don't add or remove security settings.</li>
        <li>Don't share the account details with anyone, or sign in to the account on another console.</li>
        <li>On a Secondary slot, keep your console connected to the internet.</li>
        <li>When a rental ends, remove the account from your console. We email you the steps.</li>
      </ul>
      <p>
        If these rules are broken, we may stop access to the game without a refund. Our{" "}
        <Link href="/refund-policy">refund policy</Link> explains when refunds apply.
      </p>

      <H2>7. Reviews</H2>
      <p>
        Customers who received a game can rate and review it. We check reviews before they appear and may decline ones that
        are abusive, off-topic, misleading or contain personal details. By posting a review, you let us show it, with your
        chosen name and screenshots, on our website.
      </p>

      <H2>8. Emails</H2>
      <p>
        We email you about your orders. If you leave games in your cart, we may send a reminder; every reminder has an
        unsubscribe link.
      </p>

      <H2>9. Liability</H2>
      <p>
        We do our best to keep every game working, but some things are outside our control, such as PlayStation Network
        outages or changes Sony makes to accounts or games. Our total liability for any order is limited to the amount you
        paid for it. Nothing in these terms limits your rights under Indian consumer law.
      </p>

      <H2>10. Changes and law</H2>
      <p>
        We may update these terms; the date at the top shows the latest version. Orders are covered by the terms in place when
        they were placed. These terms are governed by the laws of India.
      </p>

      <H2>11. Contact</H2>
      <ContactDetails />
      <p>
        Also read our <Link href="/privacy-policy">privacy policy</Link>.
      </p>
    </LegalPage>
  );
}
