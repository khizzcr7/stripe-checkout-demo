"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Footer from "components/layout/footer";
import type { Order } from "@/lib/orders";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((d) => setOrders(d.orders ?? []))
      .catch(() => setError("Could not load orders."));
  }, []);

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <h1 className="text-2xl font-medium">Fulfilled orders</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          Orders recorded by the{" "}
          <code className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs dark:bg-neutral-800">
            /api/webhook
          </code>{" "}
          endpoint when Stripe sends{" "}
          <code className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs dark:bg-neutral-800">
            checkout.session.completed
          </code>
          . Demo-only store: orders live in memory, so they can disappear when
          the serverless function cold-starts. A real store would write them
          to a database.
        </p>
        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        {orders.length === 0 ? (
          <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-400">
            No orders yet. Buy something with the test card and come back.
          </p>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800">
                  <th className="px-4 py-3 font-medium text-neutral-500">
                    Order
                  </th>
                  <th className="px-4 py-3 font-medium text-neutral-500">
                    Product
                  </th>
                  <th className="px-4 py-3 font-medium text-neutral-500">
                    Amount
                  </th>
                  <th className="px-4 py-3 font-medium text-neutral-500">
                    Email
                  </th>
                  <th className="px-4 py-3 font-medium text-neutral-500">
                    When
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr
                    key={o.id}
                    className="border-b border-neutral-100 last:border-0 dark:border-neutral-800"
                  >
                    <td className="px-4 py-3 font-mono text-xs">{o.id}</td>
                    <td className="px-4 py-3">{o.productName}</td>
                    <td className="px-4 py-3">
                      {(o.amountCents / 100).toFixed(2)} {o.currency}
                    </td>
                    <td className="px-4 py-3">{o.customerEmail ?? "—"}</td>
                    <td className="px-4 py-3">
                      {new Date(o.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-6 text-sm">
          <Link href="/" className="text-blue-600 hover:underline">
            Back to the store
          </Link>
        </p>
      </div>
      <Footer />
    </>
  );
}
