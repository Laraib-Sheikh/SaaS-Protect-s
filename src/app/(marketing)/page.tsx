import {
  ArrowRight,
  BarChart3,
  Bell,
  Globe,
  Layers,
  Lock,
  Sparkles,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { LinkButton } from "@/components/ui/button";
import { Badge, Card, Container, SectionHeading } from "@/components/ui/primitives";
import { PricingTable } from "@/components/marketing/pricing-table";
import { Faq } from "@/components/marketing/faq";

const features = [
  {
    icon: Zap,
    title: "Lightning fast",
    body: "Built on Next.js with server components, so pages load instantly and rank well in search.",
  },
  {
    icon: Lock,
    title: "Secure by default",
    body: "Sensible security headers, protected routes and form validation patterns out of the box.",
  },
  {
    icon: BarChart3,
    title: "Built-in analytics",
    body: "A dashboard with KPI cards, charts and tables, ready to wire to your own data.",
  },
  {
    icon: Users,
    title: "Team-ready",
    body: "Customer management, roles and settings pages that scale from one user to thousands.",
  },
  {
    icon: Globe,
    title: "SEO optimized",
    body: "Metadata, Open Graph tags and semantic HTML on every page, configured from one file.",
  },
  {
    icon: Layers,
    title: "Fully themeable",
    body: "Light and dark mode with design tokens. Change one color to rebrand everything.",
  },
];

const steps = [
  { title: "Create your account", body: "Sign up in seconds — no credit card required." },
  { title: "Connect your data", body: "Import customers or connect your existing tools." },
  { title: "Grow your business", body: "Track every metric that matters from one dashboard." },
];

const testimonials = [
  {
    quote:
      "We launched our MVP in a single weekend. The dashboard alone saved us weeks of design and engineering work.",
    name: "Sarah Chen",
    role: "Founder, Brightline",
  },
  {
    quote:
      "The code is clean, well-organized and easy to extend. It's the starter I wish I'd had for my last three projects.",
    name: "Marcus Webb",
    role: "Lead Engineer, Northwind",
  },
  {
    quote:
      "Dark mode, responsive layouts, accessible components — everything just works. Our customers love the polish.",
    name: "Priya Patel",
    role: "Product Designer, Lumen",
  },
];

const logos = ["Acme Corp", "Globex", "Initech", "Umbrella", "Hooli", "Stark"];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-[36rem] max-w-5xl rounded-full bg-brand/15 blur-3xl"
        />
        <Container className="pt-20 pb-16 text-center sm:pt-28">
          <Badge className="mx-auto">
            <Sparkles className="size-3.5" aria-hidden="true" /> New: AI-powered insights
          </Badge>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
            {siteConfig.tagline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
            {siteConfig.description} Everything you need to launch, all in one beautifully designed
            package.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <LinkButton href="/signup" size="lg">
              Start free trial <ArrowRight className="size-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton href="/dashboard" size="lg" variant="secondary">
              View live demo
            </LinkButton>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Free 14-day trial · No credit card required
          </p>

          <HeroPreview />
        </Container>
      </section>

      {/* Logos */}
      <section className="border-y border-border bg-muted/40 py-10">
        <Container>
          <p className="text-center text-sm text-muted-foreground">
            Trusted by teams at fast-growing companies
          </p>
          <div className="mt-6 grid grid-cols-2 gap-6 text-center sm:grid-cols-3 lg:grid-cols-6">
            {logos.map((name) => (
              <span key={name} className="text-lg font-semibold text-muted-foreground/70">
                {name}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 py-24">
        <Container>
          <SectionHeading
            eyebrow="Features"
            title="Everything you need to launch"
            description="Stop rebuilding the same boilerplate. Start with a foundation that's ready for production."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Card key={f.title} className="p-6 transition-shadow hover:shadow-md">
                <div className="flex size-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <f.icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="bg-muted/40 py-24">
        <Container>
          <SectionHeading eyebrow="How it works" title="Up and running in three steps" />
          <ol className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand text-lg font-bold text-brand-foreground">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Testimonials" title="Loved by builders everywhere" />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name} className="flex flex-col p-6">
                <div className="flex gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-pretty">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{t.name}</span>
                    <span className="block text-sm text-muted-foreground">{t.role}</span>
                  </span>
                </figcaption>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 bg-muted/40 py-24">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title="Simple, transparent pricing"
            description="Start free and scale as you grow. No hidden fees."
            className="mb-10"
          />
          <PricingTable />
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 py-24">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" className="mb-12" />
          <Faq />
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-16 text-center text-brand-foreground sm:px-16">
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Ready to launch your next big idea?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg opacity-90">
              Join thousands of teams building faster with {siteConfig.name}.
            </p>
            <LinkButton
              href="/signup"
              size="lg"
              variant="secondary"
              className="mt-8 border-transparent bg-white text-gray-900 hover:bg-white/90"
            >
              Get started for free <ArrowRight className="size-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  );
}

/** A lightweight HTML mock of the dashboard, so the hero needs no image assets. */
function HeroPreview() {
  const bars = [40, 65, 45, 80, 60, 90, 75, 95, 70, 85, 100, 88];
  return (
    <div className="mx-auto mt-16 max-w-5xl rounded-2xl border border-border bg-card p-2 shadow-2xl shadow-brand/10">
      <div className="rounded-xl border border-border bg-background text-left">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
          <span className="size-3 rounded-full bg-red-400" />
          <span className="size-3 rounded-full bg-amber-400" />
          <span className="size-3 rounded-full bg-green-400" />
          <span className="ml-3 text-xs text-muted-foreground">app.{siteConfig.name.toLowerCase()}.com/dashboard</span>
        </div>
        <div className="grid gap-4 p-4 sm:grid-cols-3 sm:p-6">
          {[
            { label: "Revenue", value: "$48,290", delta: "+12.5%" },
            { label: "Active users", value: "2,834", delta: "+8.2%" },
            { label: "Conversion", value: "4.6%", delta: "+1.1%" },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-border p-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="mt-1 text-2xl font-semibold">{s.value}</p>
              <p className="mt-1 text-xs text-success">{s.delta}</p>
            </div>
          ))}
          <div className="rounded-lg border border-border p-4 sm:col-span-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Monthly revenue</p>
              <Bell className="size-4 text-muted-foreground" aria-hidden="true" />
            </div>
            <div className="mt-4 flex h-32 items-end gap-2" aria-hidden="true">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-brand/80"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
