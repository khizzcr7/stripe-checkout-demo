export type Order = {
  id: string;
  sessionId: string;
  productId: string;
  productName: string;
  amountCents: number;
  currency: string;
  customerEmail: string | null;
  createdAt: string;
};

/**
 * Demo-only order store.
 *
 * On Vercel serverless, each function invocation may run on a fresh
 * instance, so this in-memory store is NOT durable: fulfilled orders can
 * disappear between requests. That is intentional for a demo — a real
 * store would write to a database (e.g. Vercel Postgres, Supabase).
 * We also best-effort append to a local JSON file when the runtime allows
 * it (local dev); failures are swallowed because the file is not the
 * source of truth.
 */
const orders: Order[] = [];

export function recordOrder(order: Order): void {
  if (!orders.some((o) => o.sessionId === order.sessionId)) {
    orders.unshift(order);
  }
  try {
    // Best effort only; on serverless this is ephemeral and may throw.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs = require("fs");
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const path = require("path");
    const file = path.join(process.cwd(), "data", "orders.json");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    let existing: Order[] = [];
    try {
      existing = JSON.parse(fs.readFileSync(file, "utf8"));
    } catch {
      existing = [];
    }
    if (!existing.some((o) => o.sessionId === order.sessionId)) {
      existing.unshift(order);
      fs.writeFileSync(file, JSON.stringify(existing.slice(0, 100), null, 2));
    }
  } catch {
    // Ignore: demo store is in-memory by design.
  }
}

export function listOrders(): Order[] {
  return [...orders];
}
