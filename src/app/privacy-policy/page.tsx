import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { H2 } from "@/components/LegalPage";
import ContactDetails from "@/components/ContactDetails";
import { STORE_NAME } from "@/lib/store";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `What personal data ${STORE_NAME} collects, why, who it's shared with, and how to ask us to delete it.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      current="/privacy-policy"
      intro={`This policy explains what ${STORE_NAME} collects when you use www.psgaminghub.com, why, and the choices you have.`}
    >
      <H2>What we collect</H2>
      <ul>
        <li><strong>Account details:</strong> your name, email address and WhatsApp number. If you sign in with Google, we receive your name and email from Google.</li>
        <li><strong>Order details:</strong> the games you buy, your delivery name and phone number, payment screenshots, order notes and purchase receipts.</li>
        <li><strong>Cart:</strong> the games in your cart. When you're signed in, we save your cart so it works on all your devices and so we can remind you about it.</li>
        <li><strong>Reviews:</strong> your rating, review text, the name you choose to show and any screenshots you add. Screenshots are re-saved as .webp images, which removes hidden details such as location.</li>
        <li><strong>Messages:</strong> what you send us on WhatsApp or by email.</li>
      </ul>
      <p>
        We never ask for your bank or card details. UPI payments happen in your own UPI app; we only see the screenshot you
        attach.
      </p>

      <H2>Why we use it</H2>
      <ul>
        <li>To process, verify and deliver your orders, and to send you order updates.</li>
        <li>To help you on WhatsApp and resolve problems.</li>
        <li>To send rental reminders and, if you leave games in your cart, a cart reminder (you can unsubscribe anytime).</li>
        <li>To show approved reviews to other visitors.</li>
        <li>To keep the website secure and prevent fraud.</li>
      </ul>
      <p>We don't sell your personal data, and we don't use advertising trackers.</p>

      <H2>Who we share it with</H2>
      <p>Only with services that help us run the store, for the purposes above:</p>
      <ul>
        <li><strong>Supabase:</strong> our database, login and file storage.</li>
        <li><strong>Vercel:</strong> hosts the website.</li>
        <li><strong>Resend:</strong> sends our emails.</li>
        <li><strong>Google:</strong> if you choose Google sign-in.</li>
        <li><strong>WhatsApp (Meta):</strong> when you message us.</li>
        <li><strong>YouTube:</strong> our setup videos load from YouTube only when you press play.</li>
      </ul>
      <p>We may also share data if the law requires it.</p>

      <H2>Cookies and storage</H2>
      <p>
        We use cookies to keep you signed in, and your browser's storage to remember your cart and whether you've closed a
        pop-up. We don't use advertising or analytics cookies.
      </p>

      <H2>How long we keep it</H2>
      <p>
        We keep order records for as long as needed to provide support and meet legal and tax obligations. Saved carts are
        replaced when your cart changes. You can ask us to delete your account at any time; we'll remove what we don't
        need to keep by law.
      </p>

      <H2>Your rights</H2>
      <p>
        Under India's Digital Personal Data Protection Act, 2023, you can ask to see, correct or delete your personal data,
        or withdraw consent. Message us using the details below and we'll respond within 30 days.
      </p>

      <H2>Security</H2>
      <p>
        Your data is stored with access controls, so customers can only see their own orders, and payment screenshots are
        private. No system is perfectly secure, but we work to protect your data.
      </p>

      <H2>Children</H2>
      <p>If you're under 18, please use the website with a parent or guardian's permission.</p>

      <H2>Changes</H2>
      <p>We may update this policy; the date at the top shows the latest version.</p>

      <H2>Contact</H2>
      <ContactDetails />
      <p>
        See also our <Link href="/terms">terms of service</Link>.
      </p>
    </LegalPage>
  );
}
