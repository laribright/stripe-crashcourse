import Link from "next/link"
import { Activity, Gauge, Lock, TrendingUp, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

/** Flip to `true` to preview Pro analytics without the lock overlay. */
const ANALYTICS_UNLOCKED = false

const stats = [
  {
    label: "Page views",
    value: "48.2k",
    icon: Activity,
    hint: "Last 7 days",
  },
  {
    label: "Returning users",
    value: "62%",
    icon: Users,
    hint: "vs prior week",
  },
  {
    label: "API success rate",
    value: "99.4%",
    icon: Gauge,
    hint: "p95 latency 118ms",
  },
] as const

const weeklyRevenue = [
  { label: "W1", amount: 2_800 },
  { label: "W2", amount: 3_200 },
  { label: "W3", amount: 2_950 },
  { label: "W4", amount: 4_100 },
  { label: "W5", amount: 3_750 },
  { label: "W6", amount: 4_450 },
  { label: "W7", amount: 5_020 },
  { label: "W8", amount: 5_380 },
] as const

const maxWeekly = Math.max(...weeklyRevenue.map((w) => w.amount))

const funnel = [
  { label: "Sessions", widthClass: "w-full" as const },
  { label: "Viewed pricing", widthClass: "w-4/5" as const },
  { label: "Started checkout", widthClass: "w-3/5" as const },
  { label: "Completed purchase", widthClass: "w-2/5" as const },
] as const

/** Normalized points for SVG polyline (x 0–100, y 0–100, y down = higher value) */
const sparklinePoints = [
  { x: 0, y: 72 },
  { x: 14, y: 65 },
  { x: 28, y: 58 },
  { x: 42, y: 62 },
  { x: 56, y: 45 },
  { x: 70, y: 38 },
  { x: 84, y: 42 },
  { x: 100, y: 28 },
] as const

function SparklinePath() {
  const d = sparklinePoints
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x},${p.y}`)
    .join(" ")
  const areaD = `${d} L 100,100 L 0,100 Z`
  return (
    <svg
      viewBox="0 0 100 100"
      className="h-40 w-full text-primary"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path d={areaD} className="fill-primary/15 stroke-none" />
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.25}
        vectorEffect="nonScalingStroke"
        className="text-primary"
      />
    </svg>
  )
}

export default function AnalyticsPage() {
  return (
    <div className="relative min-h-0 min-w-0 flex-1 overflow-x-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-40"
        aria-hidden
      >
        <div className="absolute top-10 right-0 size-64 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="mx-auto min-w-0 max-w-6xl space-y-10 px-4 py-8 md:space-y-12 md:px-6 md:py-10">
        <header className="space-y-1">
          <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
            Analytics
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground">
            Product & revenue
          </h1>
          <p className="max-w-xl text-muted-foreground text-sm leading-relaxed">
            Traffic, conversion, and reliability—same live widgets as your
            overview, scoped to analytics.
          </p>
        </header>

        <div className="relative min-h-[480px] rounded-xl border border-border/80">
          <div className="space-y-10 p-4 md:p-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map(({ label, value, icon: Icon, hint }) => (
                <Card
                  key={label}
                  className="border-border/80 bg-card/80 shadow-sm backdrop-blur-sm"
                >
                  <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0 pb-2">
                    <div className="space-y-1">
                      <CardDescription className="text-xs font-medium uppercase tracking-wide">
                        {label}
                      </CardDescription>
                      <CardTitle className="text-3xl tabular-nums tracking-tight">
                        {value}
                      </CardTitle>
                    </div>
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/40">
                      <Icon className="size-5 text-primary" aria-hidden />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-muted-foreground text-xs">{hint}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-border/80 bg-card/80 shadow-sm">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="size-4 text-primary" aria-hidden />
                    <CardTitle className="text-lg">Revenue by week</CardTitle>
                  </div>
                  <CardDescription>
                    Gross volume (USD) — last eight reporting weeks
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-52 items-end justify-between gap-2 border-border border-b px-1 pb-1">
                    {weeklyRevenue.map((w) => {
                      const pct = (w.amount / maxWeekly) * 100
                      return (
                        <div
                          key={w.label}
                          className="flex min-w-0 flex-1 flex-col items-center gap-2"
                        >
                          <div className="flex h-44 w-full items-end justify-center">
                            <div
                              className="w-full max-w-10 min-h-2 rounded-t-md bg-primary"
                              style={{ height: `${pct}%` }}
                              title={`${w.label}: $${w.amount.toLocaleString()}`}
                            />
                          </div>
                          <span className="text-muted-foreground text-[0.65rem] tabular-nums sm:text-xs">
                            {w.label}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/80 bg-card/80 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Checkout funnel</CardTitle>
                  <CardDescription>
                    Relative drop-off from session to paid
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {funnel.map((step) => (
                    <div key={step.label} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{step.label}</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full rounded-full bg-primary ${step.widthClass}`}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="border-border/80 bg-card/80 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Request volume</CardTitle>
                <CardDescription>
                  Normalized traffic shape — last 24 hours (sample series)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SparklinePath />
              </CardContent>
            </Card>
          </div>

          {!ANALYTICS_UNLOCKED ? (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-5 rounded-xl border border-border bg-background/80 p-8 text-center shadow-lg backdrop-blur-md">
              <div className="flex size-16 items-center justify-center rounded-full bg-muted">
                <Lock className="size-8 text-muted-foreground" aria-hidden />
              </div>
              <div className="max-w-sm space-y-2">
                <h2 className="text-xl font-semibold text-foreground">
                  Pro analytics is locked
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Charts and breakdowns stay on the page so you can preview the
                  layout. Upgrade to unlock interaction and exports.
                </p>
              </div>
              <Button asChild size="lg">
                <Link href="/pricing">Upgrade to Pro</Link>
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
