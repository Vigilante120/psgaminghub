import Link from "next/link";
import { POLICIES_UPDATED, STORE_NAME } from "@/lib/store";

export const LEGAL_LINKS = [
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact us" },
  { href: "/shipping-policy", label: "Delivery policy" },
  { href: "/refund-policy", label: "Refund & cancellation" },
  { href: "/terms", label: "Terms of service" },
  { href: "/privacy-policy", label: "Privacy policy" },
];

/** Shared layout for About, Contact and the policy pages: readable column, headings, links to the others. */
export default function LegalPage({
  title,
  intro,
  updated = true,
  current,
  children,
}: {
  title: string;
  intro?: string;
  updated?: boolean;
  current: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <nav className="mb-4 text-xs text-muted">
        <Link href="/" className="inline-flex min-h-11 items-center hover:text-white lg:min-h-0">Home</Link> /{" "}
        <span className="text-white">{title}</span>
      </nav>
      <h1 className="font-display text-3xl font-bold uppercase tracking-wide sm:text-4xl">{title}</h1>
      {intro && <p className="mt-3 text-muted">{intro}</p>}
      {updated && <p className="mt-2 text-xs text-muted">Last updated: {POLICIES_UPDATED}</p>}

      <div className="legal mt-8 space-y-4 leading-relaxed text-muted">{children}</div>

      <div className="mt-12 rounded-2xl border border-line bg-panel p-4 sm:p-5">
        <h2 className="font-display text-sm font-bold uppercase tracking-wider">More from {STORE_NAME}</h2>
        <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
          {LEGAL_LINKS.filter((l) => l.href !== current).map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center text-sm text-brand-2 hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Section heading inside a policy page. */
export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="!mt-10 font-display text-xl font-bold uppercase tracking-wide text-white">{children}</h2>;
}
