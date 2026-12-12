// DRAFT FOR LEGAL REVIEW: written from how the store works today, not checked by a lawyer.
// Values in [SQUARE BRACKETS] come from BUSINESS in src/lib/store.ts and must be filled in before launch.
import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Fill, H2 } from "@/components/LegalPage";
import { Email, formatPhone } from "@/components/ContactDetails";
import { BUSINESS, STORE_NAME, whatsappLink } from "@/lib/store";

export const metadata: Metadata = {
  title: "Contact us & grievances",
  description: `Contact ${STORE_NAME} for orders, payments, delivery and support, and reach our Grievance Officer.`,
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

      <H2>Customer support</H2>
      <ul>
        {wa && (
          <li>
            WhatsApp (fastest): <a href={whatsappLink(wa, `Hi ${STORE_NAME}, I have a question`)} target="_blank" rel="noreferrer">{formatPhone(wa)}</a>
          </li>
        )}
        <li>Email: <Email value={BUSINESS.supportEmail} /></li>
        <li>Support hours: <Fill value={BUSINESS.supportHours} /></li>
      </ul>
      <p>
        About an order? Please include your <strong>order number</strong> (for example PSG-1024). You can find it on{" "}
        <Link href="/orders">My orders</Link>.
      </p>

      <H2>Business details</H2>
      <ul>
        <li>Store name: {STORE_NAME}</li>
        <li>Legal business name: <Fill value={BUSINESS.legalName} /></li>
        <li>Registered address: <Fill value={BUSINESS.address} /></li>
        {BUSINESS.gstin && <li>GSTIN: {BUSINESS.gstin}</li>}
        <li>Website: www.psgaminghub.com</li>
      </ul>

      <H2>Grievance Officer</H2>
      <p>
        In line with the Consumer Protection (E-Commerce) Rules, 2020, you can raise any complaint with our Grievance Officer:
      </p>
      <ul>
        <li>Name: <Fill value={BUSINESS.grievanceOfficer} /></li>
        <li>Email: <Email value={BUSINESS.grievanceEmail} /></li>
        <li>Address: <Fill value={BUSINESS.address} /></li>
      </ul>
      <p>
        We acknowledge every complaint within <strong>48 hours</strong> and resolve it within <strong>1 month</strong> of
        receiving it. Please include your order number and what happened.
      </p>
      <p className="text-sm">
        See also our <Link href="/refund-policy">refund policy</Link> and <Link href="/terms">terms of service</Link>.
      </p>
    </LegalPage>
  );
}
