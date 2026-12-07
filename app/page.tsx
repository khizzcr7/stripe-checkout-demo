import Storefront from "./storefront";
import { isStripeConfigured } from "@/lib/stripe";

// Read env at request time, not build time, so adding keys + redeploying
// (or just restarting) flips the banner without a rebuild.
export const dynamic = "force-dynamic";

export default function Home() {
  const configured = isStripeConfigured();
  return <Storefront configured={configured} />;
}
