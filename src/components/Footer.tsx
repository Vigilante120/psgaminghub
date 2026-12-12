import Link from "next/link";
import Logo from "./Logo";
import { CATEGORIES } from "@/lib/store";
import { LEGAL_LINKS } from "./LegalPage";

export default function Footer() {
  const wa = process.env.NEXT_PUBLIC_WHATSAPP;
  return (
    <footer className="mt-16 border-t sm:mt-24 border-line bg-panel/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-10 sm:py-14 md:grid-cols-5">
        <div className="col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            PS5 and PS4 games at prices that make sense, in Primary or Secondary slots. Pay with any UPI app and
            get your game fast.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs text-muted">
            {["UPI", "GPay", "PhonePe", "Paytm", "BHIM"].map((p) => (
              <span key={p} className="rounded-md border border-line px-2 py-1">
                {p}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider">Shop</h4>
          <ul className="mt-2 text-sm text-muted lg:mt-4 lg:space-y-2.5">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`} className="inline-flex min-h-11 items-center hover:text-white lg:min-h-0">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider">Help</h4>
          <ul className="mt-2 text-sm text-muted lg:mt-4 lg:space-y-2.5">
            <li><Link href="/#how-it-works" className="inline-flex min-h-11 items-center hover:text-white lg:min-h-0">How delivery works</Link></li>
            <li><Link href="/#faq" className="inline-flex min-h-11 items-center hover:text-white lg:min-h-0">FAQ</Link></li>
            <li><Link href="/orders" className="inline-flex min-h-11 items-center hover:text-white lg:min-h-0">Track my order</Link></li>
            <li><Link href="/contact" className="inline-flex min-h-11 items-center hover:text-white lg:min-h-0">Contact us</Link></li>
            {wa && (
              <li>
                <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-white lg:min-h-0">
                  WhatsApp support
                </a>
              </li>
            )}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider">Company</h4>
          <ul className="mt-2 text-sm text-muted lg:mt-4 lg:space-y-2.5">
            {LEGAL_LINKS.filter((l) => l.href !== "/contact").map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-white lg:min-h-0">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line px-4 py-5 pb-24 text-center text-xs text-muted sm:pb-5">
        © {new Date().getFullYear()} PS GAMING HUB. Not affiliated with Sony Interactive Entertainment. All game names and
        trademarks belong to their respective owners.
      </div>
    </footer>
  );
}
