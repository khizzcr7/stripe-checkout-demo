import Grid from "components/grid";
import { GridTileImage } from "components/grid/tile";
import Footer from "components/layout/footer";
import { Gallery } from "components/product/gallery";
import { ProductDescription } from "components/product/product-description";
import { getProduct, PRODUCTS } from "@/lib/products";
import { isStripeConfigured } from "@/lib/stripe";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const product = getProduct(params.handle);

  if (!product) return notFound();

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage(props: {
  params: Promise<{ handle: string }>;
}) {
  const params = await props.params;
  const product = getProduct(params.handle);

  if (!product) return notFound();

  const configured = isStripeConfigured();
  const related = PRODUCTS.filter((p) => p.id !== product.id);

  return (
    <>
      <div className="mx-auto max-w-(--breakpoint-2xl) px-4">
        <div className="flex flex-col rounded-lg border border-neutral-200 bg-white p-8 md:p-12 lg:flex-row lg:gap-8 dark:border-neutral-800 dark:bg-black">
          <div className="h-full w-full basis-full lg:basis-4/6">
            <Suspense>
              <Gallery
                images={[{ src: product.image, altText: product.name }]}
              />
            </Suspense>
          </div>

          <div className="basis-full lg:basis-2/6">
            <ProductDescription product={product} configured={configured} />
          </div>
        </div>
        <div className="py-8">
          <h2 className="mb-4 text-2xl font-medium">More products</h2>
          <Grid className="grid-cols-1 sm:grid-cols-2">
            {related.map((p) => (
              <Grid.Item key={p.id}>
                <Link
                  className="relative inline-block h-full w-full"
                  href={`/product/${p.id}`}
                  prefetch={true}
                >
                  <GridTileImage
                    alt={p.name}
                    label={{
                      title: p.name,
                      amount: (p.priceCents / 100).toFixed(2),
                      currencyCode: "USD",
                    }}
                    src={p.image}
                    fill
                    sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </Link>
              </Grid.Item>
            ))}
          </Grid>
        </div>
      </div>
      <Footer />
    </>
  );
}
