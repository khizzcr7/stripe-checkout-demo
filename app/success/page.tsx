import Link from "next/link";

export default async function Success({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const params = await searchParams;
  const sessionId = params.session_id;

  return (
    <main className="container center">
      <h1>Payment successful</h1>
      <p className="lede">
        Thanks! Your test payment went through and the order was fulfilled by
        the webhook.
      </p>
      {sessionId && (
        <p className="lede">
          Checkout session: <code>{sessionId}</code>
        </p>
      )}
      <p>
        <Link href="/orders">See fulfilled orders</Link> ·{" "}
        <Link href="/">Back to the store</Link>
      </p>
    </main>
  );
}
