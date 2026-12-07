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
        <p className="kicker">
          DYNAMICS 365 TOOLS — BUILT FROM REAL DAY-JOB WORK
        </p>
        <h1>
          Tools that
          <br />
          do the work.
        </h1>
        <p className="lede">
          Three digital products, sold with Stripe Checkout. Test mode only —
          no real money moves here. Pick a product, pay with the test card, and
          watch the webhook fulfil the order.
        </p>
        <div className="hero-actions">
          <a className="btn-dark" href="#shop">
            SHOP THE TOOLS ↓
          </a>
          <a className="btn-ghost" href="/orders">
            SEE FULFILLED ORDERS
          </a>
        </div>
        <p className="spec-line">
          03 DIGITAL PRODUCTS · $19–$49 ONE-TIME · TEST MODE
        </p>
      </section>
      <section className="story">
        <p className="story-label">THE STORY</p>
        <p className="story-text">
          Every template and sample in this store comes from real Dynamics 365
          and Power Platform work — approvals, plugins and AI reviews built on
          the job, cleaned of every client detail, and packaged so you can use
          them in a day.
        </p>
      </section>
      <Storefront configured={configured} />
    </main>
  );
}
