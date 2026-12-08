import LogoSquare from "components/logo-square";
import { HEADER_MENU, SITE_NAME } from "@/lib/site";
import { isStripeConfigured } from "@/lib/stripe";
import Link from "next/link";
import { Suspense } from "react";
import MobileMenu from "./mobile-menu";

export function Navbar() {
  const configured = isStripeConfigured();

  return (
    <nav className="relative flex items-center justify-between p-4 lg:px-6">
      <div className="block flex-none md:hidden">
        <Suspense fallback={null}>
          <MobileMenu menu={HEADER_MENU} />
        </Suspense>
      </div>
      <div className="flex w-full items-center">
        <div className="flex w-full md:w-1/3">
          <Link
            href="/"
            prefetch={true}
            className="mr-2 flex w-full items-center justify-center md:w-auto lg:mr-6"
          >
            <LogoSquare />
            <div className="ml-2 flex-none text-sm font-medium uppercase md:hidden lg:block">
              {SITE_NAME}
            </div>
          </Link>
          <ul className="hidden gap-6 text-sm md:flex md:items-center">
            {HEADER_MENU.map((item) => (
              <li key={item.title}>
                <Link
                  href={item.path}
                  prefetch={true}
                  className="text-neutral-500 underline-offset-4 hover:text-black hover:underline dark:text-neutral-400 dark:hover:text-neutral-300"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden justify-center md:flex md:w-1/3">
          <span
            className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 dark:border-neutral-700 dark:bg-black dark:text-neutral-300"
            title="Test card: 4242 4242 4242 4242"
          >
            {configured ? "TEST MODE · CONNECTED" : "TEST MODE"} · 4242 4242
            4242 4242
          </span>
        </div>
        <div className="flex justify-end md:w-1/3">
          <Link
            href="/orders"
            prefetch={true}
            className="flex h-11 items-center justify-center rounded-md border border-neutral-200 px-4 text-sm text-black transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-800"
          >
            Fulfilled Orders
          </Link>
        </div>
      </div>
    </nav>
  );
}
