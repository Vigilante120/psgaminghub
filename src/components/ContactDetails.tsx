import { STORE_NAME, SUPPORT_EMAIL, whatsappLink } from "@/lib/store";

/** "+91 98765 43210" from "919876543210". */
export function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "");
  return d.length === 12 && d.startsWith("91") ? `+91 ${d.slice(2, 7)} ${d.slice(7)}` : `+${d}`;
}

/** How to reach the store, used on Contact and at the end of each policy. */
export default function ContactDetails() {
  const wa = process.env.NEXT_PUBLIC_WHATSAPP;
  return (
    <ul>
      {wa && (
        <li>
          WhatsApp: <a href={whatsappLink(wa, `Hi ${STORE_NAME}, I have a question`)} target="_blank" rel="noreferrer">{formatPhone(wa)}</a>
        </li>
      )}
      {SUPPORT_EMAIL && (
        <li>
          Email: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </li>
      )}
      <li>Website: www.psgaminghub.com</li>
    </ul>
  );
}
