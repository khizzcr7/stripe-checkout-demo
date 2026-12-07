import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { recordOrder } from "@/lib/orders";

/**
 * Stripe webhook endpoint.
 * Handles checkout.session.completed: verifies the signature, then records
 * the fulfilled order in the demo store.
 *
 * Test locally with the Stripe CLI:
 *   stripe listen --forward-to localhost:3000/api/webhook
 *   stripe trigger checkout.session.completed
 */
export async function POST(req: NextRequest) {
  const stripe = getStripe();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret) {
    return NextResponse.json(
      {
        error:
          "Webhook is not configured. Set STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET (test mode).",
      },
      { status: 503 }
    );
  }

  const sig = req.headers.get("stripe-signature");
  if (!sig) {
    return NextResponse.json({ error: "Missing stripe-signature." }, { status: 400 });
  }

  const rawBody = await req.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: `Webhook signature verification failed: ${message}` },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as {
      id: string;
      amount_total: number | null;
      currency: string | null;
      customer_details?: { email?: string | null } | null;
      metadata?: { productId?: string; productName?: string } | null;
    };

    recordOrder({
      id: `order_${session.id.slice(-12)}`,
      sessionId: session.id,
      productId: session.metadata?.productId ?? "unknown",
      productName: session.metadata?.productName ?? "Unknown product",
      amountCents: session.amount_total ?? 0,
      currency: (session.currency ?? "usd").toUpperCase(),
      customerEmail: session.customer_details?.email ?? null,
      createdAt: new Date().toISOString(),
    });
  }

  // Acknowledge receipt of all events so Stripe stops retrying.
  return NextResponse.json({ received: true });
}
