import Link from "next/link";

export default async function Success({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const params = await searchParams;
  const sessionId = params.session_id;

  return (
    <main className="center">
      <div className="mark">
        <svg viewBox="0 0 24 24">
          <path d="M4 12.5l5 5L20 6.5" />
        </svg>
      </div>
      <h1>Payment successful</h1>
      <p className="lede">
        Thanks! Your test payment went through and the order was fulfilled by
        the webhook.
      </p>
      {sessionId && (
        <div className="session">Checkout session: {sessionId}</div>
      )}
      <p className="links">
        <Link href="/orders">See fulfilled orders</Link> ·{" "}
        <Link href="/">Back to the store</Link>
      </p>
    </main>
  );
}
