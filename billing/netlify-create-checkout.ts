// Ready-to-deploy Netlify Function / Edge API handler for Rails Academy Stripe Checkout Sessions
// Set STRIPE_SECRET_KEY and SITE_URL in Netlify / Vercel / Cloudflare environment variables.
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-02-24.acacia"
});

const PRICE_MAP: Record<string, string> = {
  pro_monthly: process.env.STRIPE_PRICE_PRO_MONTHLY || "",
  pro_annual: process.env.STRIPE_PRICE_PRO_ANNUAL || "",
  team_monthly: process.env.STRIPE_PRICE_TEAM_MONTHLY || "",
  team_annual: process.env.STRIPE_PRICE_TEAM_ANNUAL || ""
};

export default async (req: Request): Promise<Response> => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405 });
  }
  const { plan, billingCycle, email } = await req.json();
  const priceId = PRICE_MAP[`${plan}_${billingCycle}`];
  if (!priceId) {
    return new Response(JSON.stringify({ error: "Invalid plan or missing Stripe price ID" }), { status: 400 });
  }

  const origin = process.env.SITE_URL || "https://ngdgabi.github.io/rails-academy";
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: email || undefined,
    line_items: [{ price: priceId, quantity: plan === "team" ? 5 : 1 }],
    allow_promotion_codes: true,
    success_url: `${origin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/#pricing`,
    metadata: { plan, billingCycle }
  });

  return new Response(JSON.stringify({ url: session.url }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
};
