# Ruby on Rails Academy — Trilingual Interactive Rails 8 & Agentic Engineering (HU / EN / 中文)

> **Master Ruby on Rails 8 step by step, with autonomous AI agents** — in **Hungarian (Magyar)**, **English**, and **Simplified Chinese (简体中文)**.
> Featuring **54 interactive lessons**, a live **Ruby & Active Record step debugger**, the **Weather Desk `nil` vs `0°C` simulator**, **Agentic Rails 8 & MCP Blueprint Studio**, **Refero Sourcegraph Crimson Obsidian UI**, and **Stripe-ready Pro/Team paid launch architecture**.

## Highlights

- **Trilingual Native (`HU` / `EN` / `中文`)**: Instant one-click switching across all 54 lessons, interactive step debugger explanations, quizzes, arcade labs, Agentic Blueprints, Rails Agent Mentor, and localized pricing (HUF `Ft` / USD `$` / CNY `¥`).
- **Complete 54-Lesson Curriculum across 7 Tracks (49 Free + 5 Pro)**:
  1. **Ruby & Rails Foundations** (Lessons 1–10): Hello Ruby & Rails, Objects & Symbols, Blocks/Procs/Lambdas, Control Flow & `unless`, Arrays & Hashes, Classes & Modules/Mixins, `nil` Safety & `&.`, Ruby Pattern Matching (`case/in`), Exceptions & `rescue`, Rails Philosophy.
  2. **Rails MVC & Active Record** (Lessons 11–18): RESTful Routes, Controllers & Strong Parameters (`params.expect`), Migrations, Associations (`has_many`/`belongs_to`), Validations & `normalizes`, Scopes & N+1 Prevention (`includes`), ERB Views & Partials, Rails Console & Generators.
  3. **Hotwire & Solid Trifecta** (Lessons 19–25): Turbo Drive & Frames, Turbo Streams Real-Time UI, Stimulus JS Controllers, Active Job & Solid Queue, Action Mailer & Action Text, Action Cable & Solid Cable, Solid Cache & Russian Doll Caching.
  4. **Production Rails 8 & Weather Capstone** (Lessons 26–36 & 40–45): Rails 8 Built-in Auth, Kamal 2 Zero-Downtime Deploy, Active Storage, Rails API Mode, `Net::HTTP` / Faraday, Multi-Tenant Scopes, Trilingual Rails I18n, Service & Form Objects, Minitest/RSpec & System Tests, Custom Error Handling, SQLite WAL in Production + the 6-part **Weather Report ActiveRecord Capstone**.
  5. **LLM SDKs & Streaming in Ruby** (Lessons 37–39): Anthropic Ruby SDK, OpenAI / RubyLLM Streaming into Turbo Streams, Structured JSON Tool Schemas.
  6. **Agentic Rails Systems (NEW)** (Lessons 46–51): ReAct Tool Loops in Ruby, Ruby/Rails MCP Server, Multi-Agent Solid Queue Orchestration & Budgets, Test-Driven Self-Healing Agents (`bin/rails test` + RuboCop), `pgvector` Local RAG `[PRO]`, Sandboxed Agent Actions & Pundit Policies `[PRO]`.
  7. **Industrial SaaS Pro Extensions (NEW)** (Lessons 52–54): High-Throughput Rails 8 Performance & Indexing `[PRO]`, Stripe Billing & Pay Gem SaaS Architecture `[PRO]`, Capstone: Autonomous Rails SaaS Auditor Agent `[PRO]`.
- **Interactive Browser Engines**:
  - **Step-Through Ruby/Rails Debugger** with custom Ruby syntax highlighting, ActiveRecord/MVC State chips, and simulated `rails c` terminal.
  - **Weather Desk Live Sensor Simulator** (`nil` vs `0°C` cold snap, ties, total outage, live Ruby + ActiveRecord code).
  - **6 Playable Arcade Labs**: Weather Desk, Code Builder, Output Predictor, ActiveRecord & Strong Params Arena, Agent Router Lab, MCP & Rails Security Lab.
  - **Agentic Rails Blueprint Studio**: Copyable `Gemfile`, `app/services/agent.rb`, `AGENTS.md`, and flow schematics.
  - **Rails Agent Mentor**: Built-in offline trilingual guidance + BYOK OpenAI / LM Studio endpoint support.
- **Design Grounded in Refero & Figma**:
  - Live Figma Design System & Showcase: [Ruby on Rails Academy — Design System & UI](https://www.figma.com/design/VNVxE4joyfd9GcjyYGfdf1)
  - Refero Sourcegraph + Crimson Obsidian dark stage (`#0c090a`, `#161113`, Ruby Crimson `#cc0000` / Coral Scarlet `#f43f5e`, Orbital Teal `#14b8a6`) + Daylight Paper light mode.
- **Paid Launch Ready (`/billing`)**:
  - Client entitlement & Founder Preview engine (`js/billing.js`), localized HUF/USD/CNY Monthly/Annual pricing, promo codes (`RAILSLAUNCH25`, `BUDAPEST2026`, `AGENTIC50`), SVG Certificate export, plus Stripe Checkout & Webhook serverless functions in [`billing/`](./billing/PAID_LAUNCH_PLAYBOOK.md).

## Run Locally

```bash
cd rails-academy
python3 -m http.server 4191 --bind 127.0.0.1
# Open http://127.0.0.1:4191
```

## License

MIT License — see [`LICENSE`](./LICENSE).
