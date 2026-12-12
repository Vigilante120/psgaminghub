import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { H2 } from "@/components/LegalPage";
import { RENT_DAYS, STORE_NAME } from "@/lib/store";

export const metadata: Metadata = {
  title: "About us",
  description: `${STORE_NAME} sells PS5 and PS4 games in India as Primary and Secondary slots, with UPI payment and fast delivery on WhatsApp.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPage title="About us" current="/about" updated={false} intro={`${STORE_NAME} makes PlayStation games affordable for gamers in India.`}>
      <p>
        We sell digital PS5 and PS4 games as <strong>Primary</strong> and <strong>Secondary</strong> slots, and some games
        can be rented for {RENT_DAYS} days. That way you get the same game for much less than the full store price.
      </p>
      <H2>How it works</H2>
      <ul>
        <li>Pick your game, your console (PS5 or PS4) and your slot.</li>
        <li>Pay with any UPI app by QR code or straight to our UPI ID, then attach your payment screenshot on the order page.</li>
        <li>We verify the payment and set the game up with you on WhatsApp. Your purchase receipt appears on your order page.</li>
      </ul>
      <p>
        New to slots? Read <Link href="/#faq">the FAQ</Link> or watch our <Link href="/#how-it-works">setup videos</Link>.
      </p>
      <H2>Why gamers choose us</H2>
      <ul>
        <li>Low prices, with clear Primary / Secondary / Rent options on every game.</li>
        <li>Live stock, so you see what's available before you pay.</li>
        <li>Real reviews from verified buyers.</li>
        <li>Personal help on WhatsApp from order to play.</li>
      </ul>
      <H2>Good to know</H2>
      <p>
        {STORE_NAME} is an independent store. We are not affiliated with, endorsed by or sponsored by Sony Interactive
        Entertainment. PlayStation, PS4 and PS5 are trademarks of their owners, and all game names belong to their publishers.
      </p>
      <p>
        Questions? <Link href="/contact">Contact us</Link>.
      </p>
    </LegalPage>
  );
}
