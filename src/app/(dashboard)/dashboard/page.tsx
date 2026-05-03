import Link from "next/link"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Activity, Gauge, Lock, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const stats = [
  {
    label: "Total projects",
    value: "3",
    icon: Activity,
    hint: "Across all environments",
  },
  {
    label: "Active users",
    value: "142",
    icon: Users,
    hint: "Last 30 days",
  },
  {
    label: "Uptime",
    value: "99.9%",
    icon: Gauge,
    hint: "Platform SLA window",
  },
] as const

export default async function DashboardHomePage() {
  const session = await auth()
  if (!session?.user) redirect("/login")

  return (
    <div className="relative min-w-0 flex-1 overflow-x-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-50"
        aria-hidden
      >
        <div className="absolute -top-20 right-0 size-72 rounded-full bg-primary/10 blur-3xl sm:size-80" />
        <div className="absolute bottom-0 left-0 size-56 rounded-full bg-muted-foreground/5 blur-3xl sm:size-72" />
      </div>

      <div className="mx-auto min-w-0 max-w-6xl space-y-10 px-4 py-8 md:space-y-12 md:px-6 md:py-10">
        <header className="space-y-1">
          <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
            Overview
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground">
            Welcome back
            {session.user.name ? (
              <span className="text-muted-foreground">, {session.user.name}</span>
            ) : null}
          </h1>
          <p className="max-w-xl text-muted-foreground text-sm leading-relaxed">
            Live usage, revenue, and plan status for your organization—updated
            as your stack connects to Lari.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon, hint }) => (
            <Card
              key={label}
              className="border-border/80 bg-card/80 shadow-sm backdrop-blur-sm transition-shadow hover:shadow-md"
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

        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border/80 bg-muted/20 px-4 py-3">
          <span className="text-muted-foreground text-sm">Current plan</span>
          <Badge variant="secondary" className="font-medium">
            Free plan
          </Badge>
          <Separator orientation="vertical" className="hidden h-5 sm:block" />
          <Button variant="link" className="h-auto p-0 text-primary" asChild>
            <Link href="/dashboard/billing">Manage billing</Link>
          </Button>
        </div>

        <Card className="overflow-hidden border-primary/20 bg-linear-to-br from-card via-card to-muted/25 shadow-sm">
          <CardHeader className="relative pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-background/80 shadow-sm">
                  <Lock className="size-6 text-primary" aria-hidden />
                </div>
                <div className="space-y-1.5">
                  <CardTitle className="text-xl leading-snug">
                    Analytics — Pro feature
                  </CardTitle>
                  <CardDescription className="max-w-md text-sm leading-relaxed">
                    Unlock detailed metrics and exports when you upgrade to Pro.
                  </CardDescription>
                </div>
              </div>
              <Button asChild className="shrink-0 sm:self-start">
                <Link href="/pricing">Upgrade to Pro</Link>
              </Button>
            </div>
          </CardHeader>
        </Card>
      </div>
    </div>
  )
}
