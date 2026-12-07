import Storefront from "./storefront";
import { isStripeConfigured } from "@/lib/stripe";

// Read env at request time, not build time, so adding keys + redeploying
// (or just restarting) flips the banner without a rebuild.
export const dynamic = "force-dynamic";

export default function Home() {
  const configured = isStripeConfigured();
  return (
    <main>
      <section className="hero-editorial">
        <div className="hero-copy">
          <span className="eyebrow">
            The collection — Dynamics 365 tools · Vol. 01
          </span>
          <h1>
            Tools built from <em>real day-job work.</em>
          </h1>
          <p className="lede">
            Three digital products from real Dynamics 365 and Power Platform
            work — the flow templates, the plugin starter and the resume
            reviewer I actually use. Sold here with Stripe Checkout, in test
            mode.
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
        </div>
        <figure className="hero-feature">
          <img
            src="/covers/plugin-kit.jpg"
            alt="Cover for the Dynamics 365 Plugin Starter Kit: a C# plugin code window with a passing-tests checklist"
          />
          <figcaption>
            <span>Featured — 02</span> Dynamics 365 Plugin Starter Kit · $49.00
          </figcaption>
        </figure>
        <div className="hero-specs">
          <div>
            <span>03</span> digital products
          </div>
          <div>
            <span>$19 – $49</span> one-time purchase
          </div>
          <div>
            <span>Test mode</span> no real money moves
          </div>
        </div>
      </section>
      <Storefront configured={configured} />
    </main>
  );
}
