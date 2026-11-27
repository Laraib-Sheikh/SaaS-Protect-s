# Nimbus — SaaS Starter Template

A production-ready SaaS starter built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS 4**.
It includes a complete marketing site, sign-in screens and an app dashboard, with light and dark mode throughout.

## What's included

**Marketing site**
- Landing page: hero with product preview, logo strip, features, how it works, testimonials, pricing, FAQ and a call to action
- Pricing page with a monthly/yearly toggle and a plan comparison table
- Contact page with a validated form
- Privacy policy and terms pages
- Custom 404 page

**Sign-in screens**
- Log in, sign up and forgot password
- Inline validation, loading states and social sign-in buttons

**App dashboard**
- Responsive sidebar with a mobile drawer
- Overview: KPI cards, an interactive revenue chart, traffic sources and recent activity
- Customers: searchable, filterable table
- Billing: current plan, usage meters, payment method and invoices
- Settings: profile, notification switches and a danger zone

**Under the hood**
- Light and dark mode with no flash on load
- Design tokens: change one CSS variable to rebrand everything
- One config file for name, copy, navigation, pricing and FAQ
- SEO metadata and Open Graph tags on every page
- Accessible markup: labels, focus rings, ARIA states and keyboard support
- No UI library lock-in: the only dependencies are `lucide-react`, `clsx` and `tailwind-merge`

## Getting started

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To build for production:

```bash
npm run build
npm start
```

## Customizing

| What | Where |
| --- | --- |
| Product name, tagline, links, pricing plans, FAQ | `src/config/site.ts` |
| Brand colors, light and dark palettes | `src/app/globals.css` (the `:root` and `.dark` blocks) |
| Logo | `src/components/logo.tsx` |
| Landing page sections | `src/app/(marketing)/page.tsx` |
| Dashboard demo data | `src/lib/data.ts` |
| Favicon | `src/app/favicon.ico` |

### Changing the brand color

Edit `--brand`, `--brand-hover` and `--brand-soft` in `src/app/globals.css`. Buttons, links, badges, focus rings and the chart all update.

## Project structure

```
src/
├── app/
│   ├── (marketing)/      Landing, pricing, contact, privacy, terms
│   ├── (auth)/           Login, signup, forgot password
│   ├── dashboard/        Overview, customers, billing, settings
│   ├── globals.css       Design tokens and theme
│   ├── layout.tsx        Root layout, fonts and metadata
│   └── not-found.tsx     404 page
├── components/
│   ├── ui/               Button, Card, Input, Badge and other primitives
│   ├── marketing/        Navbar, footer, pricing table, FAQ
│   ├── dashboard/        Sidebar shell, page header, revenue chart
│   ├── auth-form.tsx
│   ├── logo.tsx
│   └── theme-toggle.tsx
├── config/site.ts        Site-wide settings
└── lib/                  Utilities and demo data
```

## Connecting a backend

The template ships with working UI and demo data, so you can plug in the services you prefer:

- **Authentication:** replace `handleSubmit` in `src/components/auth-form.tsx` with Auth.js, Clerk, Supabase or Firebase. Protect the dashboard in `src/app/dashboard/layout.tsx`.
- **Data:** replace the exports in `src/lib/data.ts` with database or API calls.
- **Payments:** wire the pricing buttons and billing page to Stripe, Paddle or Lemon Squeezy.
- **Forms:** send the contact form to your email provider or a server action.

Look for `TODO` comments in the code for the exact spots.

## Deploying

The template works on any platform that supports Next.js, such as Vercel, Netlify or a Node.js server.

## License

See [LICENSE.md](./LICENSE.md).
