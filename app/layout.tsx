import type { Metadata } from "next";
import { Navbar } from "components/layout/navbar";
import { GeistSans } from "geist/font/sans";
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
    <html lang="en" className={GeistSans.variable}>
      <body className="bg-neutral-50 text-black selection:bg-teal-300 dark:bg-neutral-900 dark:text-white dark:selection:bg-pink-500 dark:selection:text-white">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
