export type Product = {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  tag: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "flow-template-pack",
    name: "Power Automate Flow Template Pack",
    description:
      "5 production-ready approval and notification flow templates for Dynamics 365 and Microsoft 365: leave approval, expense approval, case escalation, document review and daily digest. JSON exports with a setup guide.",
    priceCents: 2900,
    tag: "Power Automate",
  },
  {
    id: "d365-plugin-starter-kit",
    name: "Dynamics 365 Plugin Starter Kit",
    description:
      "A C# Dataverse plugin starter: pre/post-operation samples, early-bound style helpers, and xUnit + FakeXrmEasy tests that pass out of the box. Built from real day-job plugin work, with all client details removed.",
    priceCents: 4900,
    tag: "Dynamics 365",
  },
  {
    id: "ai-resume-review",
    name: "AI Resume Review — 1 Credit",
    description:
      "One AI-powered resume review against a job description you paste in: bullet improvements, keyword gaps and a rewrite of your weakest section. The same engine behind the HireSense demo.",
    priceCents: 1900,
    tag: "AI",
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
