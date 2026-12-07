import Link from "next/link";

export default function Cancel() {
  return (
    <main className="container center">
      <h1>Checkout cancelled</h1>
      <p className="lede">
        No worries — nothing was charged. You can try again whenever you like.
      </p>
      <p>
        <Link href="/">Back to the store</Link>
      </p>
    </main>
  );
}
