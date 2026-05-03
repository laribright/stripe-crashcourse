export const PLANS = {
  free: {
    name: "Free",
    price: { monthly: 0, annual: 0 },
    priceId: { monthly: "", annual: "" }, // TODO: Add Stripe price IDs
  },
  pro: {
    name: "Pro",
    price: { monthly: 12, annual: 99 },
    priceId: { monthly: "", annual: "" }, // TODO: Add Stripe price IDs
  },
} as const

export type PlanKey = keyof typeof PLANS
