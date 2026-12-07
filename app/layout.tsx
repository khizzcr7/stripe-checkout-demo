import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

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
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <div className="strip">
          Test mode — no real money moves · Pay with card 4242 4242 4242 4242
        </div>
        <div className="container">
          <header className="masthead">
            <Link href="/" className="wordmark">
              <span className="mark" aria-hidden="true" />
              Khizar&rsquo;s Demo Store
            </Link>
            <nav>
              <span className="mode">Test mode</span>
              <Link href="/#products">Store</Link>
              <Link href="/#how">How it works</Link>
              <Link href="/#faq">FAQ</Link>
              <Link href="/orders">Orders</Link>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
