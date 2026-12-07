import Storefront from "./storefront";
import { isStripeConfigured } from "@/lib/stripe";

// Read env at request time, not build time, so adding keys + redeploying
// (or just restarting) flips the banner without a rebuild.
export const dynamic = "force-dynamic";

export default function Home() {
  const configured = isStripeConfigured();
  return (
    <main>
      <section className="intro">
        <h1>
          Three digital products for people who build on Dynamics 365 and
          Power Platform.
        </h1>
        <p className="lede">
          Sold with Stripe Checkout. This store runs in test mode only — no
          real money moves here. Pick a product, pay with the test card, and
          watch the webhook fulfil the order.
        </p>
      </section>
      <Storefront configured={configured} />
    </main>
  );
}
