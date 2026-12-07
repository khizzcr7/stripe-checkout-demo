"use client";

import { useState } from "react";
import { PRODUCTS, formatPrice, type Product } from "@/lib/products";

function BuyButton({ product, disabled }: { product: Product; disabled: boolean }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function buy() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error || "Checkout failed. Please try again.");
      }
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed.");
      setLoading(false);
    }
  }

  return (
    <>
      <button onClick={buy} disabled={disabled || loading}>
        {loading ? "Redirecting to Stripe…" : `Buy — ${formatPrice(product.priceCents)}`}
      </button>
      {error && <div className="error">{error}</div>}
    </>
  );
}

/* ---------- real cover art: generated product covers, one per product ---------- */

const COVERS: Record<string, { src: string; alt: string }> = {
  "flow-template-pack": {
    src: "/covers/flow-pack.jpg",
    alt: "Cover for the Power Automate Flow Template Pack: five deep-green workflow steps linked by arrows on warm paper",
  },
  "d365-plugin-starter-kit": {
    src: "/covers/plugin-kit.jpg",
    alt: "Cover for the Dynamics 365 Plugin Starter Kit: a C# plugin code window with a passing-tests checklist",
  },
  "ai-resume-review": {
    src: "/covers/resume-review.jpg",
    alt: "Cover for the AI Resume Review: a resume sheet with a highlighted section and an 87 AI score badge",
  },
};

/* What's inside each product — taken from the real product descriptions. */
const INCLUDES: Record<string, string[]> = {
  "flow-template-pack": [
    "Leave, expense, case & document flows",
    "Daily digest flow",
    "JSON exports + setup guide",
    "Works with Dynamics 365 & Microsoft 365",
  ],
  "d365-plugin-starter-kit": [
    "Pre- and post-operation samples",
    "Early-bound style helpers",
    "xUnit + FakeXrmEasy tests that pass",
    "Built from real day-job plugin work",
  ],
  "ai-resume-review": [
    "Bullet improvements",
    "Keyword gaps vs your job description",
    "Rewrite of your weakest section",
    "Same engine as the HireSense demo",
  ],
};

export default function Storefront({ configured }: { configured: boolean }) {
  return (
    <>
      {configured ? (
        <div className="testbox">
          <span className="label">How to pay — test card</span>
          Stripe test mode is connected. Use card{" "}
          <code>4242 4242 4242 4242</code>, any future expiry, any CVC. No real
          payment is taken.
        </div>
      ) : (
        <div className="testbox">
          <span className="label">Demo mode</span>
          Stripe is not configured on this deployment yet. Add the test keys (
          <code>STRIPE_SECRET_KEY</code>, <code>STRIPE_WEBHOOK_SECRET</code>)
          in Vercel environment variables and redeploy to enable checkout.
          See the README.
        </div>
      )}

      <div className="section-head" id="products">
        <h2>The products</h2>
        <p className="note">Three digital products · Prices in USD · One-time purchase</p>
      </div>

      <div className="grid">
        {PRODUCTS.map((product, i) => {
          const cover = COVERS[product.id];
          return (
            <article className="card" key={product.id}>
              <div className="cover">
                <img src={cover.src} alt={cover.alt} loading="lazy" />
              </div>
              <div className="card-body">
                <div className="card-top">
                  <span className="index">{String(i + 1).padStart(2, "0")}</span>
                  <span className="tag">{product.tag}</span>
                </div>
                <h2>{product.name}</h2>
                <p className="benefit">{product.description}</p>
                <p className="includes-label">What&rsquo;s inside</p>
                <ul className="includes">
                  {(INCLUDES[product.id] ?? []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="card-foot">
                  <div className="price-row">
                    <div className="price">{formatPrice(product.priceCents)}</div>
                    <span className="per">One-time purchase</span>
                  </div>
                  <div className="buybtn">
                    <BuyButton product={product} disabled={!configured} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="section-head" id="how">
        <h2>How it works</h2>
        <p className="note">Checkout → webhook → order</p>
      </div>

      <section className="how-grid">
        <div className="how-card">
          <span className="step">01</span>
          <h3>Checkout</h3>
          <p>
            Each Buy button calls <code>/api/checkout</code>, which creates a
            Stripe Checkout Session (test mode) and redirects you to Stripe.
          </p>
        </div>
        <div className="how-card">
          <span className="step">02</span>
          <h3>Webhook</h3>
          <p>
            After payment, Stripe sends a{" "}
            <code>checkout.session.completed</code> webhook to{" "}
            <code>/api/webhook</code>, which verifies the signature.
          </p>
        </div>
        <div className="how-card">
          <span className="step">03</span>
          <h3>Fulfilled order</h3>
          <p>
            The verified webhook records the fulfilled order. See every order
            on the <a href="/orders">orders page</a>.
          </p>
        </div>
      </section>

      <div className="section-head" id="faq">
        <h2>Questions</h2>
        <p className="note">Honest answers — this is a demo</p>
      </div>

      <section className="faq">
        <div className="faq-item">
          <h3>Is this a real store?</h3>
          <p>
            No. It is a demo running in Stripe test mode. No real money moves
            and nothing is delivered — the point is to show the full checkout,
            webhook and order flow working end to end.
          </p>
        </div>
        <div className="faq-item">
          <h3>Which card do I use?</h3>
          <p>
            Stripe&rsquo;s test card: <code>4242 4242 4242 4242</code>, any
            future expiry, any CVC. That is the only card that works here.
          </p>
        </div>
        <div className="faq-item">
          <h3>Where do orders go?</h3>
          <p>
            The webhook verifies Stripe&rsquo;s signature and records the
            order, which you can see on the orders page. Orders live in memory
            in this demo, so they can disappear when the serverless function
            cold-starts — a real store would write them to a database.
          </p>
        </div>
      </section>

      <footer className="footer-band">
        <div>
          <p className="wordmark">Khizar&rsquo;s Demo Store</p>
          <p>
            Built by Muhammad Khizar — Dynamics 365 / Power Platform and
            full-stack developer. A demo store: Stripe Checkout in test mode,
            no real payments.
          </p>
        </div>
        <div className="foot-links">
          <a href="/#products">Store</a>
          <a href="/orders">Orders</a>
          <a href="https://github.com/khizzcr7/stripe-checkout-demo">
            Source on GitHub
          </a>
        </div>
      </footer>
    </>
  );
}
