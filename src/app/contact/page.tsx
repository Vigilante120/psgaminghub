import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { H2 } from "@/components/LegalPage";
import ContactDetails from "@/components/ContactDetails";
import { STORE_NAME, SUPPORT_EMAIL, whatsappLink } from "@/lib/store";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Contact ${STORE_NAME} on WhatsApp for orders, payments, delivery and support.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const wa = process.env.NEXT_PUBLIC_WHATSAPP;
  return (
    <LegalPage title="Contact us" current="/contact" updated={false} intro="We're happy to help with orders, payments, delivery or anything else.">
      {wa && (
        <a
          href={whatsappLink(wa, `Hi ${STORE_NAME}, I have a question`)}
          target="_blank"
          rel="noreferrer"
          className="btn !no-underline w-full bg-[#25d366] py-3.5 !text-black hover:bg-[#2ee672] sm:w-auto"
        >
          Chat with us on WhatsApp
        </a>
      )}
      <H2>Ways to reach us</H2>
      <ContactDetails />
      <p>
        WhatsApp is the fastest way to reach us. We usually reply within a few hours during working hours.
        {SUPPORT_EMAIL ? " Emails are answered within 1–2 working days." : ""}
      </p>
      <H2>About an order?</H2>
      <p>
        Please include your <strong>order number</strong> (for example PSG-1024). You can find it on{" "}
        <Link href="/orders">My orders</Link>.
      </p>
      <H2>Complaints</H2>
      <p>
        If something isn't right, message us with your order number and what happened. We acknowledge complaints within
        48 hours and aim to resolve them within 30 days, as the Consumer Protection (E-Commerce) Rules, 2020 require.
      </p>
      <p className="text-sm">
        {STORE_NAME}, India. See also our <Link href="/refund-policy">refund policy</Link> and{" "}
        <Link href="/terms">terms of service</Link>.
      </p>
    </LegalPage>
  );
}
