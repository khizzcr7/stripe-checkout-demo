import { ThreeItemGrid } from "components/grid/three-items";
import Footer from "components/layout/footer";
import { HowItWorks, TestModeBanner } from "./storefront";
import { isStripeConfigured } from "@/lib/stripe";

export const metadata = {
  description:
    "A demo store with Stripe Checkout and webhooks (test mode only). Three digital products for Dynamics 365, Power Automate and AI.",
};

// Read env at request time, not build time, so adding keys + redeploying
// (or just restarting) flips the banner without a rebuild.
export const dynamic = "force-dynamic";

export default function Home() {
  const configured = isStripeConfigured();
  return (
    <>
      <ThreeItemGrid />
      <div className="mx-auto max-w-(--breakpoint-2xl) px-4 pb-4">
        <TestModeBanner configured={configured} />
      </div>
      <HowItWorks />
      <Footer />
    </>
  );
}
