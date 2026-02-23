import Stripe from "stripe";

// Guard: only create Stripe client if key exists
export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

/**
 * Create a Stripe checkout session for subscription (Team plan)
 */
export async function createCheckoutSession({
  priceId,
  clerkId,
  customerEmail,
  successUrl,
  cancelUrl,
  metadata = {},
}) {
  if (!stripe) throw new Error("Stripe not configured");
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    customer_email: customerEmail,
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: { clerkId, ...metadata },
  });
  return session;
}

/**
 * Construct and verify Stripe webhook event
 */
export function constructWebhookEvent(body, signature) {
  if (!stripe) throw new Error("Stripe not configured");
  return stripe.webhooks.constructEvent(
    body,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET
  );
}

/**
 * Get customer by email
 */
export async function getCustomerByEmail(email) {
  if (!stripe) return null;
  const customers = await stripe.customers.list({ email, limit: 1 });
  return customers.data[0] || null;
}
