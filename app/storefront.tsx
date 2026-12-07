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

/* ---------- cover art, crafted from each product's real content ---------- */

function FlowCover() {
  return (
    <svg
      className="flow-svg"
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Flow diagram of the five approval flows in the pack"
    >
      <defs>
        <marker
          id="arr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#f7f3ea" opacity="0.7" />
        </marker>
      </defs>
      <text x="24" y="22" className="flow-label">
        WHEN A RECORD IS CREATED
      </text>
      <line x1="99" y1="82" x2="99" y2="136" stroke="#f7f3ea" strokeOpacity="0.55" strokeWidth="1.5" markerEnd="url(#arr)" />
      <line x1="301" y1="82" x2="301" y2="136" stroke="#f7f3ea" strokeOpacity="0.55" strokeWidth="1.5" markerEnd="url(#arr)" />
      <path d="M99 182 V209 H160 V236" fill="none" stroke="#f7f3ea" strokeOpacity="0.55" strokeWidth="1.5" markerEnd="url(#arr)" />
      <path d="M301 182 V209 H240 V236" fill="none" stroke="#f7f3ea" strokeOpacity="0.55" strokeWidth="1.5" markerEnd="url(#arr)" />
      <g>
        <rect x="24" y="36" width="150" height="46" rx="4" fill="#143627" stroke="#f7f3ea" strokeOpacity="0.35" />
        <text x="38" y="65" className="node-label">Leave approval</text>
      </g>
      <g>
        <rect x="226" y="36" width="150" height="46" rx="4" fill="#143627" stroke="#f7f3ea" strokeOpacity="0.35" />
        <text x="240" y="65" className="node-label">Expense approval</text>
      </g>
      <g>
        <rect x="24" y="136" width="150" height="46" rx="4" fill="#143627" stroke="#f7f3ea" strokeOpacity="0.35" />
        <text x="38" y="165" className="node-label">Case escalation</text>
      </g>
      <g>
        <rect x="226" y="136" width="150" height="46" rx="4" fill="#143627" stroke="#f7f3ea" strokeOpacity="0.35" />
        <text x="240" y="165" className="node-label">Document review</text>
      </g>
      <g>
        <rect x="125" y="236" width="150" height="46" rx="4" fill="#143627" stroke="#f7f3ea" strokeOpacity="0.35" />
        <text x="139" y="265" className="node-label">Daily digest</text>
      </g>
    </svg>
  );
}

function CodeCover() {
  return (
    <div className="codewin">
      <div className="codewin-bar">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        <span className="fname">Plugin.cs</span>
      </div>
      <pre>
        <span className="cl">
          <span className="kw">public void</span> Execute(IServiceProvider sp)
        </span>
        <span className="cl">{"{"}</span>
        <span className="cl">
          {"    "}
          <span className="kw">var</span> ctx = (<span className="ty">IPluginExecutionContext</span>)
        </span>
        <span className="cl">
          {"        "}sp.GetService(<span className="kw">typeof</span>(
          <span className="ty">IPluginExecutionContext</span>));
        </span>
        <span className="cl">
          {"    "}
          <span className="kw">if</span> (ctx.MessageName != <span className="str">&quot;Create&quot;</span>){" "}
          <span className="kw">return</span>;
        </span>
        <span className="cl">
          {"    "}
          <span className="cm">// validate, then assign the owner</span>
        </span>
        <span className="cl">{"    "}service.Update(entity);</span>
        <span className="cl">{"}"}</span>
      </pre>
    </div>
  );
}

function ResumeCover() {
  return (
    <>
      <div className="doc">
        <div className="doc-name" />
        <div className="doc-role" />
        <div className="doc-line" />
        <div className="doc-line short" />
        <div className="doc-line weak" />
        <div className="doc-line" />
        <div className="doc-line short" />
        <div className="score">
          <b>87</b>
          <span>AI score</span>
        </div>
      </div>
      <span className="cover-caption">Your weakest section, rewritten</span>
    </>
  );
}

function ProductCover({ id }: { id: string }) {
  if (id === "flow-template-pack") return <FlowCover />;
  if (id === "d365-plugin-starter-kit") return <CodeCover />;
  return <ResumeCover />;
}

function coverClass(id: string) {
  if (id === "flow-template-pack") return "cover-flow";
  if (id === "d365-plugin-starter-kit") return "cover-code";
  return "cover-resume";
}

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
        {PRODUCTS.map((product) => (
          <article className="card" key={product.id}>
            <div className={`cover ${coverClass(product.id)}`}>
              <ProductCover id={product.id} />
            </div>
            <div className="card-body">
              <span className="tag">{product.tag}</span>
              <h2>{product.name}</h2>
              <p className="benefit">{product.description}</p>
              <p className="includes-label">What&rsquo;s inside</p>
              <ul className="includes">
                {(INCLUDES[product.id] ?? []).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="card-foot">
                <div>
                  <div className="price">{formatPrice(product.priceCents)}</div>
                  <span className="per">One-time</span>
                </div>
                <div className="buybtn">
                  <BuyButton product={product} disabled={!configured} />
                </div>
              </div>
            </div>
          </article>
        ))}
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
