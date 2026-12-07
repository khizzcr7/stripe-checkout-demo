import Link from "next/link";

export default function Cancel() {
  return (
    <main className="center">
      <div className="mark cancel-mark">
        <svg viewBox="0 0 24 24">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </div>
      <h1>Checkout cancelled</h1>
      <p className="lede">
        No worries — nothing was charged. You can try again whenever you like.
      </p>
      <p className="links">
        <Link href="/">Back to the store</Link>
      </p>
    </main>
  );
}
