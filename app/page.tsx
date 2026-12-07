import Storefront from "./storefront";
import { isStripeConfigured } from "@/lib/stripe";

// Read env at request time, not build time, so adding keys + redeploying
// (or just restarting) flips the banner without a rebuild.
export const dynamic = "force-dynamic";

export default function Home() {
  const configured = isStripeConfigured();
  return (
    <main className="container">
      <h1>Khizar&apos;s Demo Store</h1>
      <p className="lede">
        Three digital products, sold with Stripe Checkout. Test mode only —
        no real money moves here. Pick a product, pay with the test card, and
        watch the webhook fulfil the order.
      </p>
      <Storefront configured={configured} />
    </main>
  );
}
