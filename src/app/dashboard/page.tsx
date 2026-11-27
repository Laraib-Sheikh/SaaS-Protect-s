import { ArrowDownRight, ArrowUpRight, Download, Plus } from "lucide-react";
import { recentActivity, revenueByMonth, stats, trafficSources } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button, LinkButton } from "@/components/ui/button";
import { Card } from "@/components/ui/primitives";
import { PageHeader } from "@/components/dashboard/page-header";
import { RevenueChart } from "@/components/dashboard/revenue-chart";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Overview"
        description="Here's what's happening with your business this month."
        actions={
          <>
            <Button variant="secondary">
              <Download className="size-4" aria-hidden="true" /> Export
            </Button>
            <LinkButton href="/dashboard/customers">
              <Plus className="size-4" aria-hidden="true" /> Add customer
            </LinkButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const up = s.change >= 0;
          const good = s.invertGood ? !up : up;
          const Arrow = up ? ArrowUpRight : ArrowDownRight;
          return (
            <Card key={s.label} className="p-5">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight">{s.value}</p>
              <p
                className={cn(
                  "mt-2 inline-flex items-center gap-1 text-sm font-medium",
                  good ? "text-success" : "text-danger",
                )}
              >
                <Arrow className="size-4" aria-hidden="true" />
                {up ? "+" : ""}
                {s.change}%
                <span className="font-normal text-muted-foreground">vs last month</span>
              </p>
            </Card>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Revenue</h2>
              <p className="text-sm text-muted-foreground">Monthly recurring revenue, 2026</p>
            </div>
          </div>
          <RevenueChart data={revenueByMonth} />
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold">Traffic sources</h2>
          <p className="text-sm text-muted-foreground">Share of visits this month</p>
          <ul className="mt-6 space-y-5">
            {trafficSources.map((t) => (
              <li key={t.source}>
                <div className="flex justify-between text-sm">
                  <span>{t.source}</span>
                  <span className="font-medium tabular-nums">{t.share}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-muted">
                  <div className="h-2 rounded-full bg-brand" style={{ width: `${t.share}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="mt-4 p-5">
        <h2 className="font-semibold">Recent activity</h2>
        <ul className="mt-4 divide-y divide-border">
          {recentActivity.map((a) => (
            <li key={a.who + a.what} className="flex items-center gap-3 py-3 text-sm">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                {a.who
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
              <p className="flex-1">
                <span className="font-medium">{a.who}</span>{" "}
                <span className="text-muted-foreground">{a.what}</span>
              </p>
              <span className="shrink-0 text-xs text-muted-foreground">{a.when}</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
