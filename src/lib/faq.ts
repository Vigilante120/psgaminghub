import { REFUND_PROMISE } from "./store";

// Shared by the home page, /primary and the Terms page (which quotes the slot answers word for word).
// The first two answers are the Primary / Secondary / Rent explanations: change them here only.
export const FAQ: { q: string; a: string }[] = [
  {
    q: "What's the difference between Primary and Secondary?",
    a: "Primary: you play from your personal account, with lifetime access, online and offline. Secondary: you play from the ID we provide, with the same gameplay and features, but online only. With Secondary, you must stay connected to the internet (Wi-Fi) at all times.",
  },
  {
    q: "How does Rent work?",
    a: "Rent gives you a Secondary slot (the ID we provide, online only) for 30 days. The 30 days start when we deliver the game. When they're over, we email you the steps to remove the ID from your PS5 or PS4. Primary slots are only sold, never rented.",
  },
  {
    q: "How do I receive my game?",
    a: "After paying, attach the payment screenshot and your details (for example: PS5 Secondary – John – +91 6239689030) on your order page, then confirm with us on WhatsApp. We verify the payment and complete delivery with you on WhatsApp. You then get the purchase receipt on your order page.",
  },
  {
    q: "How long does delivery take?",
    a: "Most orders are completed within minutes of payment verification during working hours. You can track the status any time on your order page.",
  },
  {
    q: "How do I pay more than ₹2,000?",
    a: "Our QR code takes up to ₹2,000 per payment, so for ₹4,000 you scan and pay twice (the order page splits it for you). Or pay the exact amount in one go straight to our UPI ID, shown on your order page. Either way, attach the screenshot and confirm with us on WhatsApp.",
  },
  {
    q: "Do I get lifetime access?",
    a: "Yes, with the Primary slot. The game is played from your personal account with lifetime access, online and offline.",
  },
  {
    q: "What if something goes wrong?",
    a: `${REFUND_PROMISE} Message us on WhatsApp with your order number and we'll sort it out.`,
  },
];

/** The Primary vs Secondary answer, quoted exactly in the Terms. */
export const SLOT_EXPLAINER = FAQ[0].a;
/** The Rent answer, quoted exactly in the Terms. */
export const RENT_EXPLAINER = FAQ[1].a;
