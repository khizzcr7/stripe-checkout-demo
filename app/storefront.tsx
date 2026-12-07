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

      <div className="ledger">
        {PRODUCTS.map((product, i) => (
          <article className="row" key={product.id}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <span className="tag">{product.tag}</span>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
            </div>
            <div className="buy">
              <div className="price">{formatPrice(product.priceCents)}</div>
              <BuyButton product={product} disabled={!configured} />
            </div>
          </article>
        ))}
      </div>

      <section className="how">
        <h2>How it works</h2>
        <ol>
          <li>
            <span className="step">01</span>
            <span>
              Each Buy button calls <code>/api/checkout</code>, which creates
              a Stripe Checkout Session (test mode) and redirects you to
              Stripe.
            </span>
          </li>
          <li>
            <span className="step">02</span>
            <span>
              After payment, Stripe sends a{" "}
              <code>checkout.session.completed</code> webhook to{" "}
              <code>/api/webhook</code>.
            </span>
          </li>
          <li>
            <span className="step">03</span>
            <span>
              The webhook verifies the signature and records the fulfilled
              order. See fulfilled orders on the{" "}
              <a href="/orders">orders page</a>.
            </span>
          </li>
        </ol>
      </section>

      <footer className="footer">
        <p>
          Built by Muhammad Khizar — Dynamics 365 / Power Platform and
          full-stack developer. Source:{" "}
          <a href="https://github.com/khizzcr7/stripe-checkout-demo">
            github.com/khizzcr7/stripe-checkout-demo
          </a>
        </p>
      </footer>
    </>
  );
}
