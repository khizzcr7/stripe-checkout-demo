import Link from "next/link";
import Footer from "components/layout/footer";

export default async function Success({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const params = await searchParams;
  const sessionId = params.session_id;

  return (
    <>
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-3xl font-medium">Payment successful</h1>
        <p className="mt-4 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          Thanks! Your test payment went through and the order was fulfilled by
          the webhook.
        </p>
        {sessionId && (
          <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
            Checkout session:{" "}
            <code className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs dark:bg-neutral-800">
              {sessionId}
            </code>
          </p>
        )}
        <p className="mt-6 text-sm">
          <Link href="/orders" className="text-blue-600 hover:underline">
            See fulfilled orders
          </Link>{" "}
          ·{" "}
          <Link href="/" className="text-blue-600 hover:underline">
            Back to the store
          </Link>
        </p>
      </div>
      <Footer />
    </>
  );
}
