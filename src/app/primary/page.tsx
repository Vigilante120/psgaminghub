import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/products";
import { FAQ } from "@/lib/faq";
import HowItWorks from "@/components/HowItWorks";
import SetupVideos from "@/components/SetupVideos";
import { DISCOUNT_CHECK, STORE_NAME, inr, productConsoles, retailDiscount, whatsappLink } from "@/lib/store";

// Landing page for Meta ad traffic: straight to the Primary slot. No countdowns, no stock pressure,
// no "best price" or "own the game" claims (customers play on their account; we don't transfer ownership); the saving shown is worked out from our own Primary and retail prices.

const TITLE = "Play PS5 & PS4 games on your own account, for less than retail";
const DESCRIPTION =
  "Primary slot: play from your personal account with lifetime access, online and offline. Pay with UPI, set up with you on WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} · ${STORE_NAME}` },
  description: DESCRIPTION,
  alternates: { canonical: "/primary" },
  openGraph: {
    type: "website",
    url: "/primary",
    siteName: STORE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    // Set explicitly: a page-level openGraph doesn't pick up the root opengraph-image.png on its own.
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: STORE_NAME }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/opengraph-image.png"] },
};

export const revalidate = 300;

export default async function PrimaryLanding() {
  const all = await getProducts({ limit: 200 });
  const primary = all.filter((p) => p.primary_stock !== 0 && p.price > 0);
  // Biggest Primary saving vs retail, ignoring discounts big enough to be flagged for checking.
  const fair = primary.map(retailDiscount).filter((d) => d > 0 && d <= DISCOUNT_CHECK);
  const upTo = fair.length ? Math.max(...fair) : 0;
  const games = [...primary.filter((p) => p.is_featured), ...primary.filter((p) => !p.is_featured)].slice(0, 8);
  const wa = process.env.NEXT_PUBLIC_WHATSAPP;
  const waLink = wa ? whatsappLink(wa, `Hi ${STORE_NAME}, I'd like a game on a Primary slot`) : null;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand/30 blur-[120px]" />
        <div className="relative mx-auto max-w-4xl px-4 py-12 text-center sm:py-20">
          <span className="inline-flex items-center rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-2">
            Primary slot · PS5 · PS4
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl">
            Play on <span className="text-gradient">your own account</span>, for less than retail
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Play from your personal account with lifetime access, online and offline.
            {upTo > 0 && <> Save up to {upTo}% on Primary vs the game&apos;s retail price.</>}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#games" className="btn btn-primary px-6 py-3.5">See Primary prices</a>
            {waLink && (
              <a href={waLink} target="_blank" rel="noreferrer" className="btn btn-ghost px-6 py-3.5">Ask us on WhatsApp</a>
            )}
          </div>
        </div>
      </section>

      {/* How Primary works */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:mt-20">
        <h2 className="font-display text-2xl font-bold uppercase tracking-wide md:text-3xl">How Primary works</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { t: "Your personal account", b: "The game is played from your own account on your PS5 or PS4." },
            { t: "Lifetime access", b: "Keep playing with no subscription and no time limit." },
            { t: "Online & offline", b: "Play with or without an internet connection." },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-line bg-panel p-5">
              <h3 className="font-display text-lg font-bold uppercase tracking-wide">✅ {x.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{x.b}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          We also sell cheaper <strong className="text-white">Secondary</strong> slots and <strong className="text-white">Rent</strong>, which are
          played from an ID we provide, online only. <Link href="/#slots" className="text-brand-2 underline">Compare all slots</Link>.
        </p>
      </section>

      {/* Games */}
      <section id="games" className="mx-auto mt-14 max-w-7xl scroll-mt-24 px-4 sm:mt-20">
        <h2 className="font-display text-2xl font-bold uppercase tracking-wide md:text-3xl">Primary prices</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {games.map((p) => {
            const off = retailDiscount(p);
            return (
              <Link
                key={p.id}
                href={`/products/${p.slug}?slot=Primary`}
                className="flex flex-col rounded-2xl border border-line bg-panel p-4 transition hover:-translate-y-0.5 hover:border-brand/50"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-2">{productConsoles(p).join(" · ")} · Primary</span>
                <span className="mt-2 line-clamp-2 min-h-[2.75rem] text-sm font-semibold leading-snug">{p.title}</span>
                <span className="mt-auto pt-3 font-display text-xl font-bold">{inr(p.price)}</span>
                {off > 0 && (
                  <span className="text-xs text-muted">
                    Retail <span className="line-through">{inr(p.compare_at_price!)}</span>
                  </span>
                )}
                <span className="mt-3 text-xs font-semibold text-brand-2">View game →</span>
              </Link>
            );
          })}
        </div>
        <Link href="/collections/all" className="btn btn-ghost mt-6 px-6 py-3">See all games</Link>
      </section>

      {/* Delivery */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:mt-20">
        <h2 className="mb-6 font-display text-2xl font-bold uppercase tracking-wide md:text-3xl">How you get your game</h2>
        <HowItWorks />
        <div className="mt-4">
          <SetupVideos />
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-14 max-w-3xl px-4 sm:mt-20">
        <h2 className="text-center font-display text-2xl font-bold uppercase tracking-wide md:text-3xl">FAQ</h2>
        <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-panel">
          {FAQ.map((f) => (
            <details key={f.q} className="group px-4 py-2 sm:px-5 sm:py-3">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-1 font-semibold">
                {f.q}
                <span className="shrink-0 text-xl leading-none text-brand-2 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 pb-2 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* WhatsApp */}
      {waLink && (
        <section className="mx-auto mt-14 max-w-3xl px-4 text-center sm:mt-20">
          <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide">Questions before you buy?</h2>
            <p className="mt-2 text-muted">Message us and we&apos;ll help you pick the right game and slot.</p>
            <a href={waLink} target="_blank" rel="noreferrer" className="btn mt-5 bg-[#25d366] px-6 py-3.5 text-black hover:bg-[#2ee672]">
              Chat with us on WhatsApp
            </a>
          </div>
        </section>
      )}
    </>
  );
}
