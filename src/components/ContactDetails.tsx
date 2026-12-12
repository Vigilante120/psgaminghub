import { BUSINESS, STORE_NAME, isPlaceholder, whatsappLink } from "@/lib/store";
import { Fill } from "./LegalPage";

/** "+91 98765 43210" from "919876543210". */
export function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "");
  return d.length === 12 && d.startsWith("91") ? `+91 ${d.slice(2, 7)} ${d.slice(7)}` : `+${d}`;
}

/** An email address as a mailto link, or the highlighted placeholder until it's filled in. */
export function Email({ value }: { value: string }) {
  return isPlaceholder(value) ? <Fill value={value} /> : <a href={`mailto:${value}`}>{value}</a>;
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
      <li>
        Email: <Email value={BUSINESS.supportEmail} />
      </li>
      <li>
        Support hours: <Fill value={BUSINESS.supportHours} />
      </li>
    </ul>
  );
}
