/**
 * Site-wide configuration.
 * Change the product name, copy, links and pricing here — every page reads from this file.
 */
export const siteConfig = {
  name: "Nimbus",
  tagline: "Ship your SaaS in days, not months",
  description:
    "Nimbus is a production-ready SaaS starter with a marketing site, authentication screens and a full app dashboard.",
  url: "https://example.com",
  supportEmail: "support@example.com",
  social: {
    twitter: "https://twitter.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  nav: [
    { label: "Features", href: "/#features" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/contact" },
  ],
};

export type Plan = {
  id: string;
  name: string;
  description: string;
  monthly: number;
  yearly: number; // price per month when billed yearly
  features: string[];
  cta: string;
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For individuals and side projects.",
    monthly: 0,
    yearly: 0,
    features: ["1 project", "Up to 100 users", "Basic analytics", "Community support"],
    cta: "Start for free",
  },
  {
    id: "pro",
    name: "Pro",
    description: "For growing teams that need more.",
    monthly: 29,
    yearly: 24,
    features: [
      "Unlimited projects",
      "Up to 10,000 users",
      "Advanced analytics",
      "Custom domains",
      "Priority email support",
    ],
    cta: "Start 14-day trial",
    popular: true,
  },
  {
    id: "business",
    name: "Business",
    description: "For companies operating at scale.",
    monthly: 99,
    yearly: 82,
    features: [
      "Everything in Pro",
      "Unlimited users",
      "SSO & audit logs",
      "99.9% uptime SLA",
      "Dedicated success manager",
    ],
    cta: "Contact sales",
  },
];

export const faqs = [
  {
    q: "Can I try it before paying?",
    a: "Yes. The Starter plan is free forever, and every paid plan comes with a 14-day trial. No credit card required.",
  },
  {
    q: "Can I change plans later?",
    a: "Absolutely. Upgrade, downgrade or cancel at any time from the billing page. Changes are prorated automatically.",
  },
  {
    q: "Do you offer discounts for startups or non-profits?",
    a: "We do. Reach out to our team with a few details about your organization and we'll get you set up.",
  },
  {
    q: "Is my data secure?",
    a: "All data is encrypted in transit and at rest. We run regular third-party security audits and offer SSO on the Business plan.",
  },
  {
    q: "What kind of support do you offer?",
    a: "Starter includes community support. Pro adds priority email support, and Business includes a dedicated success manager.",
  },
];
