"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
    <main>
      <section className="intro">
        <h1>Fulfilled orders</h1>
        <p className="lede">
          Orders recorded by the <code>/api/webhook</code> endpoint when Stripe
          sends <code>checkout.session.completed</code>. Demo-only store:
          orders live in memory, so they can disappear when the serverless
          function cold-starts. A real store would write them to a database.
        </p>
      </section>
      {error && <div className="error">{error}</div>}
      {orders.length === 0 ? (
        <p className="lede">
          No orders yet. Buy something with the test card and come back.
        </p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Email</th>
              <th>When</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td className="product">{o.productName}</td>
                <td>
                  {(o.amountCents / 100).toFixed(2)} {o.currency}
                </td>
                <td>{o.customerEmail ?? "—"}</td>
                <td>{new Date(o.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <footer className="footer">
        <p>
          <Link href="/">Back to the store</Link>
        </p>
      </footer>
    </main>
  );
}
