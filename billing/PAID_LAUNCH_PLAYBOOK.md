# Ruby on Rails Academy — Paid Launch Playbook (Stripe + Pay Gem + Entitlements)

This repository is architected so **all 49 core Ruby on Rails 8 & Agentic foundation lessons** remain permanently free, while advanced **Pro Builder** and **Team / Academy** labs are cleanly gated behind `window.RAILS_ACADEMY_BILLING.hasProAccess()`.

## What Is Already Gated & Ready
1. **Pro Agentic & SaaS Labs** (`Lessons 50–54`): `pgvector` Local RAG in Active Record, Sandboxed Agent Actions & Pundit Authorization Policies, High-Throughput Rails 8 Performance & Indexing, Stripe Billing & Pay Gem SaaS Architecture, and the Autonomous Rails SaaS Auditor Capstone.
2. **Pro Agentic Blueprint Kits**: Full `Gemfile` + Ruby service + `AGENTS.md` templates for `pgvector` RAG and Pundit Zero-Trust Agent Policies.
3. **Verified Trilingual Certificate Export** (SVG / Print).
4. **Founder Preview Mode**: Toggle locally in `#pricing` to inspect every gated feature before going live.
5. **Localized Pricing Display**: HUF (`Ft`) in Hungarian, USD (`$`) in English, CNY (`¥`) in Chinese, with Monthly/Annual (-35%) toggle and promo code validation (`RAILSLAUNCH25`, `BUDAPEST2026`, `AGENTIC50`).

## 5-Minute Paid Launch Checklist
1. Create two recurring Products in **Stripe Dashboard**: `Rails Academy Pro Builder` and `Rails Academy Team / Academy` (Monthly & Annual prices).
2. Option A (Zero-Backend Fastest Launch): Create **Stripe Payment Links** and paste them into `js/billing.js` -> `CONFIG.paymentLinks`, then switch `CONFIG.mode = "stripe"`.
3. Option B (Full SaaS with Webhooks): Deploy `billing/netlify-create-checkout.ts` and `billing/netlify-stripe-webhook.ts` on Netlify/Vercel/Cloudflare (or wire directly into a Rails 8 app using the `pay` gem), set `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and `STRIPE_PRICE_*` env vars, and connect Postgres user entitlements.
4. Connect a cloud proxy for the **Rails Agent Mentor** (replacing BYOK with server-side rate-limited Gemini / Claude / OpenAI keys for Pro subscribers).
5. Launch with promo code `RAILSLAUNCH25`!
