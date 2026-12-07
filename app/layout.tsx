import type { Metadata } from "next";
import { Archivo, Space_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "700", "800", "900"],
  variable: "--font-display",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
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
    <html lang="en">
      <body className={`${archivo.variable} ${spaceMono.variable}`}>
        <div className="strip">
          Test mode — no real money moves · Pay with card 4242 4242 4242 4242
        </div>
        <header className="site-header">
          <a className="wordmark" href="/">
            <span className="mark" />
            KHIZAR&rsquo;S DEMO STORE
          </a>
          <nav className="site-nav">
            <a href="/#shop">SHOP</a>
            <a href="/#how">HOW IT WORKS</a>
            <a href="/#faq">FAQ</a>
            <a href="/orders">ORDERS</a>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <p className="footer-mark">Khizar&rsquo;s Demo Store</p>
          <p>
            Built by Muhammad Khizar — Dynamics 365 / Power Platform and
            full-stack developer. Test mode only — no real money moves.
          </p>
          <div className="footer-links">
            <a href="/#shop">SHOP</a>
            <a href="/orders">ORDERS</a>
            <a href="https://github.com/khizzcr7/stripe-checkout-demo">
              SOURCE ON GITHUB
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
