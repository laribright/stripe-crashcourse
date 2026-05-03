import { auth } from "@/lib/auth"
import { PricingPlans } from "@/features/billing/components/pricing-plans"

export default async function PricingPage() {
  const session = await auth()

  return (
    <div className="relative min-h-svh overflow-hidden bg-background">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
      >
        <div className="absolute inset-0 bg-linear-to-b from-primary/6 via-transparent to-muted/30" />
        <div className="absolute left-1/2 top-0 size-[min(100%,48rem)] -translate-x-1/2 rounded-full bg-primary/8 blur-3xl" />
      </div>

      <main className="relative mx-auto min-h-svh max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="rounded-2xl border border-border/80 bg-card/40 p-1 shadow-sm backdrop-blur-sm sm:p-2">
          <div className="rounded-xl bg-card/60 px-3 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10">
            <PricingPlans isAuthenticated={!!session} />
          </div>
        </div>
      </main>
    </div>
  )
}
