import { BuyButton } from "@/app/storefront";
import Price from "components/price";
import Prose from "components/prose";
import type { Product } from "@/lib/products";

export function ProductDescription({
  product,
  configured,
}: {
  product: Product;
  configured: boolean;
}) {
  return (
    <>
      <div className="mb-6 flex flex-col border-b pb-6 dark:border-neutral-700">
        <h1 className="mb-2 text-5xl font-medium">{product.name}</h1>
        <div className="mr-auto w-auto rounded-full bg-blue-600 p-2 text-sm text-white">
          <Price
            amount={(product.priceCents / 100).toFixed(2)}
            currencyCode="USD"
          />
        </div>
      </div>
      <Prose
        className="mb-6 text-sm leading-tight dark:text-white/[60%]"
        html={`<p>${product.description}</p>`}
      />
      <div className="mb-6">
        <h2 className="mb-2 text-sm font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
          What&apos;s inside
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">
          {product.specs.map((spec) => (
            <li key={spec}>{spec}</li>
          ))}
        </ul>
      </div>
      <BuyButton product={product} disabled={!configured} />
      <p className="mt-4 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
        Test mode — pay with card 4242 4242 4242 4242. No real money moves.
      </p>
    </>
  );
}
