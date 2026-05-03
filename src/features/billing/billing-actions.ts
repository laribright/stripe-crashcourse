"use server"

export async function createCheckoutSession(priceId: string): Promise<never> {
  // TODO: Install Stripe SDK and implement checkout session
  // 1. Get current user from session
  // 2. Create or retrieve Stripe customer
  // 3. Create checkout session with priceId
  // 4. Redirect to session.url
  void priceId
  throw new Error("TODO: implement Stripe checkout")
}

export async function createPortalSession(): Promise<never> {
  // TODO: Implement Stripe billing portal
  // 1. Get current user from session
  // 2. Retrieve stripeCustomerId from DB
  // 3. Create portal session
  // 4. Redirect to session.url
  throw new Error("TODO: implement Stripe billing portal")
}
