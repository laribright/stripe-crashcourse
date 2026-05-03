import Link from "next/link"
import {
  ArrowRight,
  BarChart3,
  CreditCard,
  Globe,
  Shield,
  Users,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const highlights = [
  {
    title: "Revenue analytics",
    description:
      "Cohort retention, MRR movement, and churn in one place—filter by plan, region, or product line.",
    icon: BarChart3,
  },
  {
    title: "Subscription billing",
    description:
      "Checkout, upgrades, proration, and tax-ready invoices. Customers self-serve in the billing portal.",
    icon: CreditCard,
  },
  {
    title: "Teams & permissions",
    description:
      "Role-based access, audit-friendly activity, and separate environments for finance vs engineering.",
    icon: Users,
  },
  {
    title: "Enterprise security",
    description:
      "SSO-ready flows, encrypted data in transit and at rest, and infrastructure you can bring your own keys to.",
    icon: Shield,
  },
  {
    title: "Automation & APIs",
    description:
      "Webhooks for every billing event, idempotent REST APIs, and export to your warehouse on a schedule.",
    icon: Zap,
  },
  {
    title: "Global-ready",
    description:
      "Multi-currency pricing, localized receipts, and routing that keeps latency low for customers everywhere.",
    icon: Globe,
  },
] as const

const metrics = [
  { label: "Median API latency", value: "<120ms", detail: "p95 worldwide" },
  { label: "Platform uptime", value: "99.99%", detail: "last 12 months" },
  { label: "Invoice accuracy", value: "99.998%", detail: "automated reconciliation" },
] as const

export default function HomePage() {
  return (
    <div className="relative flex min-h-svh flex-col overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-linear-to-b from-primary/8 via-transparent to-transparent" />
        <div className="absolute -top-24 left-1/2 size-168 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-1/2 right-0 size-112 translate-x-1/3 rounded-full bg-muted-foreground/5 blur-3xl" />
      </div>

      <header className="sticky top-0 z-50 border-border/80 border-b bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            className="font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
          >
            Lari
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <Link
              href="/#product"
              className="transition-colors hover:text-foreground"
            >
              Product
            </Link>
            <Link
              href="/pricing"
              className="transition-colors hover:text-foreground"
            >
              Pricing
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/register">Start free</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        <section
          id="product"
          className="relative px-4 pb-16 pt-14 sm:px-6 md:pb-24 md:pt-20"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-border bg-card/80 px-3 py-1.5 text-muted-foreground text-xs shadow-sm backdrop-blur-sm">
              <span className="font-medium tracking-wide">
                Subscription operations, reimagined
              </span>
            </div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl md:leading-[1.08]">
              Run subscriptions at scale without the chaos
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-muted-foreground text-lg leading-relaxed">
              One platform for metering, invoicing, and customer lifecycle—from
              first checkout to renewals, expansions, and finance-ready reporting.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="gap-2 px-6">
                <Link href="/register">
                  Start for free
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-6">
                <Link href="/pricing">See plans</Link>
              </Button>
            </div>
            <p className="mt-6 text-muted-foreground text-sm">
              Free plan · Upgrade when you are ready · Cancel anytime
            </p>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
              <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Everything you need to monetize and retain
              </h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Purpose-built for SaaS and usage-based products. Fewer tools,
                fewer spreadsheets, fewer surprises at month-end.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.map(({ title, description, icon: Icon }) => (
                <Card
                  key={title}
                  className="group border-border/80 bg-card/80 shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-primary/25 hover:shadow-md"
                >
                  <CardHeader className="gap-4">
                    <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-muted/50 transition-colors group-hover:border-primary/20 group-hover:bg-primary/5">
                      <Icon className="size-5 text-primary" aria-hidden />
                    </div>
                    <div className="space-y-1.5">
                      <CardTitle className="text-lg leading-snug">{title}</CardTitle>
                      <CardDescription className="text-sm leading-relaxed">
                        {description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-border border-t bg-card/30 px-4 py-16 sm:px-6">
          <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
            {metrics.map(({ label, value, detail }) => (
              <div
                key={label}
                className="rounded-xl border border-border/80 bg-background/60 p-6 text-center shadow-sm"
              >
                <p className="font-semibold text-3xl tabular-nums tracking-tight text-foreground">
                  {value}
                </p>
                <p className="mt-2 font-medium text-foreground text-sm">{label}</p>
                <p className="mt-1 text-muted-foreground text-xs">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-linear-to-br from-primary/10 via-card to-card px-6 py-12 text-center shadow-sm sm:px-10 sm:py-14">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Ready to streamline billing?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground text-sm leading-relaxed">
              Create your workspace in minutes. Invite your team when you are
              ready—permissions and environments are built in.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/register">Create workspace</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/pricing">Compare plans</Link>
              </Button>
            </div>
          </div>
        </section>

        <footer className="mt-auto border-border border-t bg-muted/15">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-start sm:justify-between sm:px-6">
            <div>
              <p className="font-semibold text-foreground">Lari</p>
              <p className="mt-2 max-w-xs text-muted-foreground text-sm leading-relaxed">
                Subscription infrastructure for modern software companies.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <Link
                href="/pricing"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Pricing
              </Link>
              <Link
                href="/login"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Start free
              </Link>
            </div>
          </div>
          <div className="border-border border-t py-6 text-center text-muted-foreground text-xs">
            <p>© {new Date().getFullYear()} Lari. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  )
}
