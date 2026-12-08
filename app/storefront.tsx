"use client";

import { useState } from "react";
import { formatPrice, type Product } from "@/lib/products";

export function BuyButton({
  product,
  disabled,
}: {
  product: Product;
  disabled: boolean;
}) {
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
      <button
        onClick={buy}
        disabled={disabled || loading}
        className="relative flex w-full items-center justify-center rounded-full bg-blue-600 p-4 tracking-wide text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading
          ? "Redirecting to Stripe…"
          : `Buy — ${formatPrice(product.priceCents)}`}
      </button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </>
  );
}

export function TestModeBanner({ configured }: { configured: boolean }) {
  if (configured) {
    return (
      <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-4 text-sm leading-relaxed text-green-900 dark:border-green-800 dark:bg-green-950 dark:text-green-100">
        Stripe test mode is connected. Use card{" "}
        <strong>4242 4242 4242 4242</strong>, any future expiry, any CVC. No
        real payment is taken.
      </div>
    );
  }
  return (
    <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100">
      Demo mode: Stripe is not configured on this deployment yet. Add the test
      keys (<code>STRIPE_SECRET_KEY</code>,{" "}
      <code>STRIPE_WEBHOOK_SECRET</code>) in Vercel environment variables and
      redeploy to enable checkout. See the README.
    </div>
  );
}

export function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Pick a product",
      text: "Open a product and press Buy. You go straight to Stripe Checkout — test mode, no real money moves.",
    },
    {
      n: "02",
      title: "Pay with the test card",
      text: "Use 4242 4242 4242 4242, any future expiry, any CVC. Stripe sends a checkout.session.completed webhook after payment.",
    },
    {
      n: "03",
      title: "Order fulfilled",
      text: "The webhook verifies the Stripe signature and records the order. See it on the Fulfilled Orders page.",
    },
  ];

  return (
    <section className="mx-auto max-w-(--breakpoint-2xl) px-4 pb-12">
      <div className="grid gap-6 border-t border-neutral-200 pt-8 md:grid-cols-3 dark:border-neutral-700">
        {steps.map((s) => (
          <div key={s.n}>
            <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
              {s.n}
            </p>
            <h3 className="mt-1 text-lg font-medium">{s.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              {s.text}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-8 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
        Built by Muhammad Khizar — Dynamics 365 / Power Platform and
        full-stack developer. Design lifted from the Vercel Next.js Commerce
        starter; checkout and orders are this demo&apos;s own Stripe code.
      </p>
    </section>
  );
}
