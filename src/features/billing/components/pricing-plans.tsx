"use client"

import { useState } from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { createCheckoutSession } from "@/features/billing/billing-actions"
import { PLANS } from "@/lib/plans"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const freeFeatures = [
  "Basic dashboard",
  "Up to 3 projects",
  "Community support",
]

const proFeatures = [
  "Everything in Free",
  "Full analytics",
  "Unlimited projects",
  "CSV export",
  "Priority support",
  "7-day free trial",
]

export function PricingPlans({
  isAuthenticated = false,
}: {
  isAuthenticated?: boolean
}) {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly")
  const proPrice =
    billing === "monthly"
      ? PLANS.pro.price.monthly
      : PLANS.pro.price.annual
  const proSuffix = billing === "monthly" ? "/mo" : "/yr"
  const checkoutPriceId =
    billing === "monthly"
      ? PLANS.pro.priceId.monthly
      : PLANS.pro.priceId.annual

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Pricing
        </h1>
        <p className="mt-2 text-muted-foreground text-sm">
          Choose a plan that matches how you ship. Upgrade or downgrade anytime.
        </p>
        <div className="mt-6 inline-flex rounded-lg border border-border bg-muted/40 p-1">
          <Button
            type="button"
            variant={billing === "monthly" ? "default" : "ghost"}
            size="sm"
            className="rounded-md"
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </Button>
          <Button
            type="button"
            variant={billing === "annual" ? "default" : "ghost"}
            size="sm"
            className="rounded-md"
            onClick={() => setBilling("annual")}
          >
            Annual{" "}
            <span className="text-muted-foreground ml-1 text-xs">(save 30%)</span>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{PLANS.free.name}</CardTitle>
            <CardDescription>Get started at no cost.</CardDescription>
            <p className="pt-2 text-3xl font-semibold tabular-nums text-foreground">
              $0
              <span className="text-muted-foreground text-base font-normal">
                /month
              </span>
            </p>
          </CardHeader>
          <CardContent className="space-y-3">
            {freeFeatures.map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm">
                <Check
                  className="size-4 shrink-0 text-primary"
                  aria-hidden
                />
                <span>{f}</span>
              </div>
            ))}
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" asChild>
              <Link href={isAuthenticated ? "/dashboard" : "/register"}>
                {isAuthenticated ? "Continue on Free" : "Get started free"}
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="border-primary/30 ring-1 ring-primary/20">
          <Badge className="mx-auto mb-2 w-fit" variant="secondary">
            Most popular
          </Badge>
          <CardHeader>
            <CardTitle>{PLANS.pro.name}</CardTitle>
            <CardDescription>
              For teams that need analytics and priority support.
            </CardDescription>
            <p className="pt-2 text-3xl font-semibold tabular-nums text-foreground">
              ${proPrice}
              <span className="text-muted-foreground text-base font-normal">
                {proSuffix}
              </span>
            </p>
          </CardHeader>
          <CardContent className="space-y-3">
            {proFeatures.map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm">
                <Check
                  className="size-4 shrink-0 text-primary"
                  aria-hidden
                />
                <span>{f}</span>
              </div>
            ))}
          </CardContent>
          <CardFooter>
            {isAuthenticated ? (
              <form
                action={createCheckoutSession.bind(null, checkoutPriceId)}
                className="w-full"
              >
                <Button type="submit" className="w-full">
                  Checkout
                </Button>
              </form>
            ) : (
              <Button className="w-full" asChild>
                <Link href="/register">Create account to subscribe</Link>
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
