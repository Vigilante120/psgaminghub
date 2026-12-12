// DRAFT FOR LEGAL REVIEW: written from how the store works today, not checked by a lawyer.
// Values in [SQUARE BRACKETS] come from BUSINESS in src/lib/store.ts and must be filled in before launch.
import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Fill, H2 } from "@/components/LegalPage";
import ContactDetails, { Email } from "@/components/ContactDetails";
import { BUSINESS, STORE_NAME } from "@/lib/store";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `What personal data ${STORE_NAME} collects, why, how long we keep it, and how to ask us to delete it.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      current="/privacy-policy"
      intro={`This policy explains what ${STORE_NAME} collects when you use www.psgaminghub.com or contact us, why, and the choices you have. It follows India's Digital Personal Data Protection Act, 2023.`}
    >
      <H2>Who is responsible for your data</H2>
      <p>
        <Fill value={BUSINESS.legalName} /> (trading as {STORE_NAME}), <Fill value={BUSINESS.address} />. Questions or
        requests: <Email value={BUSINESS.grievanceEmail} />.
      </p>

      <H2>What we collect</H2>
      <ul>
        <li><strong>Name, phone (WhatsApp) number and email address</strong>, when you create an account or order. If you sign in with Google, we receive your name and email from Google.</li>
        <li><strong>Order details:</strong> the games, consoles and slots you buy, order notes and purchase receipts.</li>
        <li><strong>Payment screenshots</strong> you attach to prove a UPI payment. We never ask for your bank, card or UPI PIN details; payments happen in your own UPI app.</li>
        <li><strong>The console code</strong> you send us on WhatsApp during setup, used only to set the game up on your console.</li>
        <li><strong>Messages</strong> you send us on WhatsApp or by email.</li>
        <li><strong>Cart:</strong> when you&apos;re signed in, the games in your cart, so it works on all your devices.</li>
        <li><strong>Reviews:</strong> your rating, text, the name you choose to show and any screenshots (re-saved as .webp, which removes hidden details such as location).</li>
      </ul>

      <H2>Why we collect it</H2>
      <ul>
        <li>To verify payments, deliver your games and send order updates.</li>
        <li>To set up your game (the console code) and help you on WhatsApp.</li>
        <li>To send rental reminders and, if you leave games in your cart, a reminder you can unsubscribe from.</li>
        <li>To show approved reviews, and to keep the website secure and prevent fraud.</li>
        <li>To keep records the law requires, such as tax records.</li>
      </ul>
      <p>We use your data only for these purposes, with your consent or as the law allows.</p>

      <H2>Who we share it with</H2>
      <p>
        <strong>We don&apos;t sell your data or share it with anyone</strong>, apart from what&apos;s needed to fulfil
        your order and run the store:
      </p>
      <ul>
        <li>Supabase (database, login and file storage), Vercel (website hosting) and Resend (emails), which process data only on our behalf.</li>
        <li>WhatsApp (Meta), when you message us; Google, if you choose Google sign-in.</li>
        <li>Government authorities, only if the law requires it.</li>
      </ul>

      <H2>Cookies and storage</H2>
      <p>
        We use cookies to keep you signed in, and your browser&apos;s storage to remember your cart and whether you&apos;ve
        closed a pop-up. Our setup videos load from YouTube only when you press play.
      </p>

      <H2>How long we keep it</H2>
      <ul>
        <li>Order records, receipts and payment screenshots: <Fill value={BUSINESS.orderRetention} />.</li>
        <li>Console codes: only until your game is set up.</li>
        <li>Account details: until you ask us to delete your account.</li>
        <li>Saved carts: replaced whenever your cart changes, and deleted with your account.</li>
      </ul>

      <H2>Your rights and deleting your data</H2>
      <p>Under the Digital Personal Data Protection Act, 2023, you can:</p>
      <ul>
        <li>ask what personal data we hold about you and how we use it;</li>
        <li>ask us to correct or update it;</li>
        <li>ask us to <strong>delete</strong> it, or withdraw your consent;</li>
        <li>raise a grievance, and then complain to the Data Protection Board of India.</li>
      </ul>
      <p>
        To make a request, email <Email value={BUSINESS.grievanceEmail} /> or message us on WhatsApp from the number on your
        account. We&apos;ll confirm it&apos;s you, then act within 30 days. We delete everything we don&apos;t have to keep by
        law.
      </p>

      <H2>Security and children</H2>
      <p>
        Your data is stored with access controls: customers can only see their own orders, and payment screenshots are
        private. If you&apos;re under 18, please use the website with a parent or guardian&apos;s consent.
      </p>

      <H2>Changes</H2>
      <p>We may update this policy; the effective date at the top shows the latest version.</p>

      <H2>Contact</H2>
      <ContactDetails />
      <p>
        Grievance Officer: <Fill value={BUSINESS.grievanceOfficer} />, <Email value={BUSINESS.grievanceEmail} />. See also our{" "}
        <Link href="/terms">terms of service</Link>.
      </p>
    </LegalPage>
  );
}
