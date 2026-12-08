export const SITE_NAME = "Khizar's Demo Store";

export type MenuItem = {
  title: string;
  path: string;
};

export const HEADER_MENU: MenuItem[] = [
  { title: "Store", path: "/" },
  { title: "Fulfilled Orders", path: "/orders" },
  {
    title: "Source",
    path: "https://github.com/khizzcr7/stripe-checkout-demo",
  },
];

export const FOOTER_MENU: MenuItem[] = [
  { title: "Store", path: "/" },
  { title: "Fulfilled Orders", path: "/orders" },
  {
    title: "Source on GitHub",
    path: "https://github.com/khizzcr7/stripe-checkout-demo",
  },
];
