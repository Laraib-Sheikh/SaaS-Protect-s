/**
 * Mock data for the dashboard. Replace these with calls to your database or API.
 */

export const currentUser = {
  name: "Jordan Lee",
  email: "jordan@example.com",
  plan: "Pro",
};

export const stats = [
  { label: "Total revenue", value: "$48,290", change: 12.5 },
  { label: "Active customers", value: "2,834", change: 8.2 },
  { label: "New signups", value: "342", change: -3.1 },
  { label: "Churn rate", value: "1.8%", change: -0.4, invertGood: true },
];

export const revenueByMonth = [
  { month: "Jan", value: 21400 },
  { month: "Feb", value: 23900 },
  { month: "Mar", value: 22800 },
  { month: "Apr", value: 27100 },
  { month: "May", value: 29600 },
  { month: "Jun", value: 28700 },
  { month: "Jul", value: 33200 },
  { month: "Aug", value: 35800 },
  { month: "Sep", value: 34900 },
  { month: "Oct", value: 39500 },
  { month: "Nov", value: 43100 },
  { month: "Dec", value: 48290 },
];

export const trafficSources = [
  { source: "Organic search", share: 42 },
  { source: "Direct", share: 24 },
  { source: "Referral", share: 16 },
  { source: "Social", share: 11 },
  { source: "Email", share: 7 },
];

export type CustomerStatus = "Active" | "Trial" | "Churned";

export type Customer = {
  id: string;
  name: string;
  email: string;
  plan: "Starter" | "Pro" | "Business";
  status: CustomerStatus;
  mrr: number;
  joined: string;
};

export const customers: Customer[] = [
  { id: "c1", name: "Olivia Martin", email: "olivia@brightline.io", plan: "Business", status: "Active", mrr: 99, joined: "2026-01-12" },
  { id: "c2", name: "Liam Johnson", email: "liam@northwind.dev", plan: "Pro", status: "Active", mrr: 29, joined: "2026-02-03" },
  { id: "c3", name: "Emma Davis", email: "emma@lumen.co", plan: "Pro", status: "Trial", mrr: 0, joined: "2026-11-20" },
  { id: "c4", name: "Noah Wilson", email: "noah@globex.com", plan: "Starter", status: "Active", mrr: 0, joined: "2026-03-18" },
  { id: "c5", name: "Ava Thompson", email: "ava@initech.com", plan: "Business", status: "Active", mrr: 99, joined: "2026-04-07" },
  { id: "c6", name: "Elijah Brown", email: "elijah@hooli.xyz", plan: "Pro", status: "Churned", mrr: 0, joined: "2025-12-01" },
  { id: "c7", name: "Sophia Garcia", email: "sophia@stark.io", plan: "Pro", status: "Active", mrr: 29, joined: "2026-05-22" },
  { id: "c8", name: "James Miller", email: "james@umbrella.org", plan: "Starter", status: "Trial", mrr: 0, joined: "2026-11-24" },
  { id: "c9", name: "Isabella Moore", email: "isabella@parallel.dev", plan: "Business", status: "Active", mrr: 99, joined: "2026-06-30" },
  { id: "c10", name: "Lucas Taylor", email: "lucas@acme.com", plan: "Pro", status: "Active", mrr: 29, joined: "2026-07-14" },
  { id: "c11", name: "Mia Anderson", email: "mia@waystar.co", plan: "Starter", status: "Churned", mrr: 0, joined: "2026-02-27" },
  { id: "c12", name: "Henry Thomas", email: "henry@pied.piper", plan: "Pro", status: "Active", mrr: 29, joined: "2026-09-09" },
];

export const recentActivity = [
  { who: "Olivia Martin", what: "upgraded to Business", when: "2 min ago" },
  { who: "Emma Davis", what: "started a Pro trial", when: "1 hour ago" },
  { who: "Lucas Taylor", what: "paid invoice INV-1042", when: "3 hours ago" },
  { who: "Elijah Brown", what: "cancelled their subscription", when: "Yesterday" },
  { who: "Henry Thomas", what: "invited 3 teammates", when: "Yesterday" },
];

export const invoices = [
  { id: "INV-1048", date: "2026-11-01", amount: 29, status: "Paid" },
  { id: "INV-1036", date: "2026-10-01", amount: 29, status: "Paid" },
  { id: "INV-1024", date: "2026-09-01", amount: 29, status: "Paid" },
  { id: "INV-1012", date: "2026-08-01", amount: 29, status: "Paid" },
];
