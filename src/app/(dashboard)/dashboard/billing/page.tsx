import { createPortalSession } from "@/features/billing/billing-actions"
import { BillingCard } from "@/features/billing/components/billing-card"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function BillingPage() {
  // TODO: Fetch real subscription data from DB and show plan details

  return (
    <div className="relative min-w-0 flex-1 overflow-x-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-40"
        aria-hidden
      >
        <div className="absolute top-20 right-0 size-64 rounded-full bg-primary/10 blur-3xl sm:size-72" />
      </div>

      <div className="mx-auto min-w-0 max-w-3xl space-y-10 px-4 py-8 md:px-6 md:py-10">
        <header className="space-y-1">
          <p className="text-muted-foreground text-xs font-medium tracking-widest uppercase">
            Account
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Billing
          </h1>
          <p className="max-w-lg text-muted-foreground text-sm leading-relaxed">
            View your plan, payment method on file, and invoice history. Changes
            sync from your billing provider.
          </p>
        </header>

        <BillingCard />

        <Card className="border-border/80 bg-muted/15 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Customer portal</CardTitle>
            <CardDescription>
              Update cards, download invoices, and manage renewals in a secure
              hosted session.
            </CardDescription>
          </CardHeader>
          <Separator />
          <CardFooter className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted-foreground text-xs leading-relaxed">
              Opens your provider&apos;s customer portal when billing is fully
              configured for this workspace.
            </p>
            <form action={createPortalSession} className="shrink-0">
              <Button type="submit" variant="outline">
                Open billing portal
              </Button>
            </form>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
