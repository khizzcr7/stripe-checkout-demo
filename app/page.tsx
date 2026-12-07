import Storefront from "./storefront";
import { isStripeConfigured } from "@/lib/stripe";

// Read env at request time, not build time, so adding keys + redeploying
// (or just restarting) flips the banner without a rebuild.
export const dynamic = "force-dynamic";

export default function Home() {
  const configured = isStripeConfigured();
  return (
    <main>
      <section className="hero">
        <span className="eyebrow">Stripe Checkout demo — test mode</span>
        <h1>
          Dynamics 365 tools, <em>built from real day-job work.</em>
        </h1>
        <p className="lede">
          Three digital products for people who build on Dynamics 365 and
          Power Platform — sold with Stripe Checkout. Pay with the test card
          and watch the webhook fulfil your order.
        </p>
        <div className="actions">
          <a className="btn-primary" href="#products">
            Browse the products
          </a>
          <a className="btn-ghost" href="/orders">
            See fulfilled orders
          </a>
        </div>
        <p className="trust">
          <b>Secure checkout by Stripe</b> · Test mode — no real money ·
          Orders recorded by webhook
        </p>
      </section>
      <Storefront configured={configured} />
    </main>
  );
}
