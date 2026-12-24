/*
 * Legal documents shown in a modal from the footer (components/ui/LegalLinks.tsx).
 * Each document lives in its own module and is loaded only when its modal opens,
 * so the long texts stay out of the page's JavaScript.
 */

export type LegalDoc = {
  title: string;
  toc: { id: string; text: string }[]; // section headings (h3), for the contents sidebar
  html: string; // sanitised HTML (headings, paragraphs, lists, bold/italic, links)
};

export const legalLinks = [
  { slug: "privacy-policy", label: "Privacy Policy", load: () => import("./privacy-policy") },
  { slug: "terms-conditions", label: "Terms & Conditions", load: () => import("./terms-conditions") },
  { slug: "shipping-policy", label: "Shipping Policy", load: () => import("./shipping-policy") },
  { slug: "refund-policy", label: "Refund Policy", load: () => import("./refund-policy") },
  { slug: "data-deletion-policy", label: "Data Deletion Policy", load: () => import("./data-deletion-policy") },
] as const;
