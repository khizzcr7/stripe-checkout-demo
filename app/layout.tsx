import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khizar's Demo Store — Stripe Checkout",
  description:
    "A demo store with Stripe Checkout and webhooks (test mode only). Three digital products for Dynamics 365, Power Automate and AI.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
