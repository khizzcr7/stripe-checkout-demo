import Link from "next/link";
import Footer from "components/layout/footer";

export default function Cancel() {
  return (
    <>
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-3xl font-medium">Checkout cancelled</h1>
        <p className="mt-4 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          No worries — nothing was charged. You can try again whenever you
          like.
        </p>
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
