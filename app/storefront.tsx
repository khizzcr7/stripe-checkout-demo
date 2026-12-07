"use client";

import { useState } from "react";
import { PRODUCTS, formatPrice, type Product } from "@/lib/products";

// Cover art lives in public/covers/ — white-store covers. The flow-pack
// cover was regenerated for higher contrast (grey ground, black borders,
// red-orange arrows) so it reads at list-row size.
const COVERS: Record<string, string> = {
  "flow-template-pack": "/covers/flow-pack-white.jpg",
  "d365-plugin-starter-kit": "/covers/plugin-kit-white.jpg",
  "ai-resume-review": "/covers/resume-review-white.jpg",
};

// Spec rows per product. Every fact comes from the real product
// descriptions in lib/products.ts — nothing invented.
const SPECS: Record<string, [string, string][]> = {
  "flow-template-pack": [
    ["Contents", "5 flow templates"],
    ["Format", "JSON exports + setup guide"],
    ["Works with", "Dynamics 365, Microsoft 365"],
    [
      "Covers",
      "Leave, expense, case escalation, document review, daily digest",
    ],
  ],
  "d365-plugin-starter-kit": [
    ["Contents", "C# plugin samples + helpers"],
    ["Tests", "xUnit + FakeXrmEasy, passing out of the box"],
    ["Works with", "Dataverse"],
    ["Built from", "Real day-job plugin work"],
  ],
  "ai-resume-review": [
    ["What you get", "1 AI review vs a job description"],
    [
      "Includes",
      "Bullet improvements, keyword gaps, weakest-section rewrite",
    ],
    ["Engine", "Same engine as the HireSense demo"],
  ],
};

const CATEGORIES = ["All", "Power Automate", "Dynamics 365", "AI"];

type Sort = "featured" | "price-asc" | "price-desc";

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
      <button className="buy" onClick={buy} disabled={disabled || loading}>
        {loading ? "Redirecting to Stripe…" : `Buy — ${formatPrice(product.priceCents)}`}
      </button>
      {error && <div className="error">{error}</div>}
    </>
  );
}

export default function Storefront({ configured }: { configured: boolean }) {
  const [active, setActive] = useState("All");
  const [sort, setSort] = useState<Sort>("featured");

  const filtered =
    active === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.tag === active);
  const visible = [...filtered].sort((a, b) =>
    sort === "price-asc"
      ? a.priceCents - b.priceCents
      : sort === "price-desc"
        ? b.priceCents - a.priceCents
        : 0,
  );
  const countFor = (cat: string) =>
    cat === "All"
      ? PRODUCTS.length
      : PRODUCTS.filter((p) => p.tag === cat).length;

  return (
    <div className="market">
      <aside className="sidebar">
        <a className="wordmark" href="/">
          <span className="mark" />
          KHIZAR&rsquo;S DEMO STORE
        </a>
        <p className="side-tag">
          Digital tools for Dynamics 365, Power Automate and AI — built from
          real day-job work, cleaned of every client detail. Test mode only —
          no real money moves.
        </p>

        <nav className="side-nav" aria-label="Browse categories">
          <p className="side-label">BROWSE</p>
          <div className="side-cats">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`side-cat${active === cat ? " active" : ""}`}
                onClick={() => setActive(cat)}
              >
                <span>{cat}</span>
                <span className="side-count">{countFor(cat)}</span>
              </button>
            ))}
          </div>
        </nav>

        <div className="side-sort">
          <label className="side-label" htmlFor="sort">
            SORT
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>

        <nav className="side-links" aria-label="Store pages">
          <a href="#how">HOW IT WORKS</a>
          <a href="#faq">FAQ</a>
          <a href="/orders">FULFILLED ORDERS</a>
          <a href="https://github.com/khizzcr7/stripe-checkout-demo">
            SOURCE ON GITHUB
          </a>
        </nav>

        <div className="side-test">
          <p className="side-label">TEST MODE</p>
          <p>
            Pay with card <code>4242 4242 4242 4242</code>, any future expiry,
            any CVC. Nothing is charged.
          </p>
        </div>
      </aside>

      <div className="market-main">
        <div className="list-head">
          <h1>{active === "All" ? "All products" : active}</h1>
          <span className="count">
            SHOWING {visible.length} OF {PRODUCTS.length} PRODUCTS
          </span>
        </div>

        {configured ? (
          <div className="testbox">
            Stripe test mode is connected. Use card{" "}
            <code>4242 4242 4242 4242</code>, any future expiry, any CVC. No
            real payment is taken.
          </div>
        ) : (
          <div className="testbox">
            Demo mode: Stripe is not configured on this deployment yet. Add
            the test keys (<code>STRIPE_SECRET_KEY</code>,{" "}
            <code>STRIPE_WEBHOOK_SECRET</code>) in Vercel environment
            variables and redeploy to enable checkout. See the README.
          </div>
        )}

        <ul className="list">
          {visible.map((product, i) => (
            <li className="list-row" key={product.id}>
              <div className="row-cover">
                <img src={COVERS[product.id]} alt={product.name} />
              </div>
              <div className="row-body">
                <p className="row-index">
                  {String(i + 1).padStart(2, "0")} —{" "}
                  {product.tag.toUpperCase()}
                </p>
                <h2>{product.name}</h2>
                <p className="row-desc">{product.description}</p>
                <dl className="row-specs">
                  {SPECS[product.id].map(([label, value]) => (
                    <div className="row-spec" key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="row-buy">
                <span className="price">
                  {formatPrice(product.priceCents)}
                </span>
                <span className="price-note">ONE-TIME</span>
                <BuyButton product={product} disabled={!configured} />
              </div>
            </li>
          ))}
        </ul>

        <section className="how" id="how">
          <h2 className="section-title">How it works</h2>
          <ol className="steps">
            <li>
              <span className="step-num">01</span>
              <h3>Choose &amp; pay</h3>
              <p>
                Pick a product and pay with the test card. Checkout is Stripe,
                test mode.
              </p>
            </li>
            <li>
              <span className="step-num">02</span>
              <h3>Webhook verifies</h3>
              <p>
                Stripe sends <code>checkout.session.completed</code> to{" "}
                <code>/api/webhook</code>, which verifies the signature.
              </p>
            </li>
            <li>
              <span className="step-num">03</span>
              <h3>Order fulfilled</h3>
              <p>
                The verified order is recorded — see it on the{" "}
                <a href="/orders">orders page</a>.
              </p>
            </li>
          </ol>
        </section>

        <section className="faq" id="faq">
          <h2 className="section-title">FAQ</h2>
          <div className="faq-item">
            <h3>Is this a real store?</h3>
            <p>
              No. This is a demo store in Stripe test mode — no real money
              moves, no real products ship. It exists to show a working
              Checkout + webhook integration.
            </p>
          </div>
          <div className="faq-item">
            <h3>Which card do I use?</h3>
            <p>
              Card <code>4242 4242 4242 4242</code>, any future expiry, any
              CVC. Nothing is charged.
            </p>
          </div>
          <div className="faq-item">
            <h3>Where do orders go?</h3>
            <p>
              The webhook records each fulfilled order, and you can see them
              on the <a href="/orders">orders page</a>. Orders live in memory
              on this demo, so they can disappear when the serverless function
              cold-starts.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
