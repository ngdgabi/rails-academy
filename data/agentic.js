// Agentic Rails 8 Blueprint Studio — 5 production-ready agentic architectures (HU / EN / 中文)
window.RAILS_AGENTIC_BLUEPRINTS = [
  {
    id: "rails-mcp-server",
    tier: "free",
    tag: "MCP · JSON-RPC 2.0",
    title: {
      hu: "Ruby / Rails 8 MCP Szerver",
      en: "Ruby / Rails 8 MCP Server",
      zh: "Ruby / Rails 8 MCP 服务器"
    },
    summary: {
      hu: "Publikálj séma-validált Active Record eszközöket Model Context Protocol (MCP) JSON-RPC 2.0 végpontként Antigravity, Claude vagy Cursor ágensek számára.",
      en: "Expose schema-validated Active Record tools over a Model Context Protocol (MCP) JSON-RPC 2.0 Rails endpoint for Antigravity, Claude, or Cursor agents.",
      zh: "将经过 Schema 校验的 Active Record 业务能力封装为 Model Context Protocol (MCP) JSON-RPC 2.0 Rails 端点，供 Antigravity、Claude 或 Cursor 智能体安全调用。"
    },
    gemfile: `# Gemfile (Rails 8.0 + MCP)
source "https://rubygems.org"
ruby "3.4.1"

gem "rails", "~> 8.0.0"
gem "sqlite3", ">= 2.1"
gem "puma", ">= 6.4"
gem "solid_queue"
gem "solid_cache"
gem "json_schemer", "~> 2.3"`,
    code: `# app/services/mcp_dispatcher.rb
class McpDispatcher
  ALLOWED_TOOLS = %w[warmest_station audit_schema].freeze

  def self.call(payload)
    id = payload.fetch("id")
    case payload["method"]
    when "tools/list"
      ok(id, tools: [
        { name: "warmest_station", description: "Return warmest online weather station" }
      ])
    when "tools/call"
      name = payload.dig("params", "name")
      return err(id, -32601, "Unknown tool") unless ALLOWED_TOOLS.include?(name)

      result = dispatch_tool(name, payload.dig("params", "arguments") || {})
      ok(id, content: [{ type: "text", text: result.to_json }])
    else
      err(id, -32601, "Method not found")
    end
  end

  def self.dispatch_tool(name, args)
    case name
    when "warmest_station"
      top = Reading.where.not(temp_c: nil).order(temp_c: :desc, id: :asc).first
      top ? { station: top.station_name, temp_c: top.temp_c } : { station: nil }
    when "audit_schema"
      { tables: ActiveRecord::Base.connection.tables.sort, safe: true }
    end
  end

  def self.ok(id, result) = { jsonrpc: "2.0", id:, result: }
  def self.err(id, code, message) = { jsonrpc: "2.0", id:, error: { code:, message: } }
end`,
    agentsMd: `# AGENTS.md — Rails 8 MCP Server Contract
- Whitelist every callable tool explicitly in \`ALLOWED_TOOLS\`; never call \`public_send\` on raw LLM input.
- Scope all Active Record queries to the authenticated tenant via \`Current.account\`.
- Before finishing any change, run:
  1. \`bin/rails test\`
  2. \`bin/rubocop\`
  3. \`bin/brakeman --no-pager\``,
    flow: {
      hu: ["1. Kliens ágens küldi: POST /mcp (tools/call JSON-RPC 2.0)", "2. Whitelist + JSON Schema ellenőrzi az eszköznevet és argumentumokat", "3. Determinisztikus Active Record lekérdezés fut (nil-biztosan)", "4. Strukturált JSON-RPC válasz az eredeti id-vel visszatér"],
      en: ["1. Host agent sends POST /mcp (JSON-RPC 2.0 tools/call)", "2. Allowlist + JSON Schema validate tool name & arguments", "3. Deterministic nil-safe Active Record query executes", "4. Structured JSON-RPC response returns with matching id"],
      zh: ["1. 宿主智能体发送 POST /mcp（JSON-RPC 2.0 tools/call）", "2. 工具白名单与 JSON Schema 严格校验名称及参数", "3. 执行确定性且空值安全的 Active Record 查询", "4. 携带原请求 id 返回结构化 JSON-RPC 响应"]
    }
  },
  {
    id: "test-rubocop-loop",
    tier: "free",
    tag: "SELF-HEALING · MINITEST",
    title: {
      hu: "bin/rails test + RuboCop Önjavító Hurok",
      en: "bin/rails test + RuboCop Self-Healing Loop",
      zh: "bin/rails test + RuboCop 自修复闭环"
    },
    summary: {
      hu: "Tápláld vissza a Minitest hibajelzéseit és a RuboCop omakase stílus-figyelmeztetéseit közvetlenül a kódoló ágensbe, amíg minden teszt zöldre vált.",
      en: "Feed structured `bin/rails test` failures and `bin/rubocop` diagnostics straight back into an LLM repair harness until tests and lint are 100% green.",
      zh: "将 `bin/rails test` 失败堆栈与 `bin/rubocop` 规范诊断自动回传给编码智能体，驱动最小化补丁修复直至全绿通过。"
    },
    gemfile: `# Gemfile (Test & Quality Harness)
group :development, :test do
  gem "rubocop-rails-omakase", require: false
  gem "brakeman", require: false
  gem "debug"
end`,
    code: `# app/services/self_healing_harness.rb
require "open3"

class SelfHealingHarness
  MAX_ATTEMPTS = 3

  def self.verify!(repo_path = Rails.root.to_s)
    checks = [
      ["bin/rails", "test"],
      ["bin/rubocop", "--format", "simple"]
    ]

    results = checks.map do |cmd|
      stdout, stderr, status = Open3.capture3(*cmd, chdir: repo_path)
      {
        cmd: cmd.join(" "),
        passed: status.success?,
        output: (stdout + stderr).lines.last(25).join
      }
    end

    { green: results.all? { |r| r[:passed] }, checks: results }
  end
end`,
    agentsMd: `# AGENTS.md — Rails Test-Driven Repair Loop
When modifying Ruby/Rails code:
1. Run \`bin/rails test <target_test_file>\` first to reproduce the failure.
2. Keep patches minimal — never silence failing assertions or disable RuboCop cops globally.
3. Re-run \`bin/rails test\` and \`bin/rubocop\`. Escalate to a human after 3 failed repair iterations.`,
    flow: {
      hu: ["1. Ágens minimális Rails kódpakettet készít", "2. Open3 futtatja a `bin/rails test` és `bin/rubocop` parancsokat", "3. Hiba esetén csak az utolsó 25 sor diagnosztika kerül vissza a promptba", "4. Zöld tesztek + tiszta RuboCop → kész PR"],
      en: ["1. Agent proposes minimal Ruby/Rails patch", "2. Harness runs `bin/rails test` & `bin/rubocop` via Open3", "3. Failure tails feed back into targeted repair (max 3 rounds)", "4. All green unlocks verified commit or PR handoff"],
      zh: ["1. 智能体提交最小化 Ruby/Rails 补丁", "2. 框架通过 Open3 运行 `bin/rails test` 与 `bin/rubocop`", "3. 若失败则截取诊断尾行触发定向修复（最多 3 轮）", "4. 全部绿灯后放行可信提交或 PR"]
    }
  },
  {
    id: "solid-queue-swarm",
    tier: "free",
    tag: "MULTI-AGENT · SOLID QUEUE",
    title: {
      hu: "Többágensű Solid Queue Felügyelő",
      en: "Multi-Agent Solid Queue Supervisor",
      zh: "Solid Queue 多智能体监督编排"
    },
    summary: {
      hu: "Redis nélküli Rails 8 Solid Queue háttérfeladatokkal koordinálj Planner, Coder és Verifier ágenseket, perzisztens token-költségkerettel és Turbo Streams státusz-közvetítéssel.",
      en: "Coordinate Planner, Coder, and Verifier agents using Redis-free Rails 8 Solid Queue jobs with persistent DB token budgets and live Turbo Streams progress updates.",
      zh: "使用 Rails 8 无需 Redis 的 Solid Queue 后台队列编排规划、编码与验证智能体，配合数据库 Token 预算账本与 Turbo Streams 实时推送。"
    },
    gemfile: `# Gemfile (Rails 8 Solid Trifecta — Zero Redis!)
gem "rails", "~> 8.0.0"
gem "solid_queue"
gem "solid_cable"
gem "turbo-rails"
gem "anthropic", "~> 0.3"`,
    code: `# app/jobs/agent_supervisor_job.rb
class AgentSupervisorJob < ApplicationJob
  queue_as :agents
  limits_concurrency to: 3, key: ->(run) { run.account_id }

  def perform(agent_run)
    return if agent_run.tokens_used >= agent_run.token_budget

    step = AgentPlanner.next_action(agent_run)
    agent_run.with_lock do
      agent_run.increment!(:tokens_used, step.tokens)
      agent_run.steps.create!(kind: step.kind, summary: step.summary)
    end

    Turbo::StreamsChannel.broadcast_replace_to(
      agent_run,
      target: "agent_status",
      partial: "agent_runs/status",
      locals: { agent_run: }
    )

    AgentSupervisorJob.perform_later(agent_run) unless step.done?
  end
end`,
    agentsMd: `# AGENTS.md — Solid Queue Multi-Agent Rules
- Always guard concurrent agent runs with \`limits_concurrency\` per \`account_id\`.
- Persist \`tokens_used\` inside \`with_lock\` before scheduling the next recursive job.
- Stream UI feedback via \`Turbo::StreamsChannel\` instead of polling endpoints.`,
    flow: {
      hu: ["1. `limits_concurrency` korlátozza az egyidejű ágenseket ügyfelenként", "2. Adatbázis-zárral (`with_lock`) frissül a token-budget", "3. Turbo Streams élőben frissíti a felhasználó böngészőjét", "4. Redis nélkül, tisztán Solid Queue + SQLite/Postgres alapokon fut"],
      en: ["1. `limits_concurrency` throttles parallel agents per tenant", "2. Pessimistic `with_lock` enforces strict token budget accounting", "3. Turbo Streams pushes live progress directly to the browser", "4. Zero Redis required — runs natively on Solid Queue"],
      zh: ["1. `limits_concurrency` 按租户限制并发智能体数量", "2. 通过数据库悲观锁 `with_lock` 精确核算 Token 预算", "3. Turbo Streams 将实时步骤直接推送至浏览器", "4. 零 Redis 依赖，原生运行于 Solid Queue"]
    }
  },
  {
    id: "pgvector-rag",
    tier: "pro",
    tag: "PRO · PGVECTOR RAG",
    title: {
      hu: "Active Record pgvector Helyi RAG Motor",
      en: "Active Record pgvector Local RAG Engine",
      zh: "Active Record pgvector 本地 RAG 引擎"
    },
    summary: {
      hu: "Tárold az embedding vektorokat közvetlenül a PostgreSQL adatbázisodban a `neighbor` gemmel, HNSW indexszel és tenant-szűrt koszinusz kereséssel.",
      en: "Store embeddings directly inside PostgreSQL with Active Record + the `neighbor` gem, HNSW indexing, and tenant-scoped cosine similarity retrieval.",
      zh: "使用 Active Record 与 `neighbor` gem 将向量直接存入 PostgreSQL，结合 HNSW 索引与多租户隔离余弦检索。"
    },
    gemfile: `# Gemfile (Pro RAG Kit)
gem "pg", "~> 1.5"
gem "neighbor", "~> 0.4"
gem "ruby_llm", "~> 1.0"`,
    code: `# app/models/knowledge_chunk.rb
class KnowledgeChunk < ApplicationRecord
  belongs_to :account
  has_neighbors :embedding

  scope :for_account, ->(account) { where(account:) }

  def self.retrieve_context(account:, query_vector:, limit: 5)
    for_account(account)
      .nearest_neighbors(:embedding, query_vector, distance: "cosine")
      .first(limit)
      .map { |chunk| "[##{chunk.id}] #{chunk.content}" }
      .join("\\n---\\n")
  end
end`,
    agentsMd: `# AGENTS.md — Pro pgvector RAG Guardrails
- Always filter by \`account_id\` BEFORE or ALONGSIDE \`nearest_neighbors\` to prevent cross-tenant leakage.
- Create a partial or HNSW index (\`using: :hnsw, opclass: :vector_cosine_ops\`) on \`embedding\`.`,
    flow: {
      hu: ["1. Dokumentumok darabolása és embedding mentése PostgreSQL-be", "2. Tenant-szűrés (`for_account`) megelőzi az adatszivárgást", "3. HNSW koszinusz index millimásodpercek alatt ad Top-K találatot", "4. Hivatkozott kontextus injektálása a Rails ágens promptjába"],
      en: ["1. Chunk docs & persist embeddings directly in Postgres", "2. Tenant scoping (`for_account`) prevents cross-account leakage", "3. HNSW cosine index returns Top-K chunks in milliseconds", "4. Cited snippets ground the Rails agent response"],
      zh: ["1. 文档切分并将向量直接持久化至 PostgreSQL", "2. 租户作用域 `for_account` 杜绝跨租户知识泄漏", "3. HNSW 余弦索引实现毫秒级 Top-K 召回", "4. 将带编号的证据注入智能体回答上下文"]
    }
  },
  {
    id: "pundit-agent-policy",
    tier: "pro",
    tag: "PRO · ZERO-TRUST PUNDIT",
    title: {
      hu: "Pundit Zero-Trust Ágens Jogosultsági Keret",
      en: "Pundit Zero-Trust Agent Policy Framework",
      zh: "Pundit 零信任智能体权限框架"
    },
    summary: {
      hu: "Kényszeríts determinisztikus jogosultság-, jóváhagyás- és auditnapló-szabályokat minden autonóm Rails ágens műveletre Pundit policy-kkal.",
      en: "Enforce deterministic authorization, human-in-the-loop approval gates, and immutable audit logs on every autonomous Rails tool action with Pundit.",
      zh: "利用 Pundit 为每一次自主智能体工具操作强制实施权限校验、人工审批闸门与不可篡改审计日志。"
    },
    gemfile: `# Gemfile (Pro Zero-Trust Agent Kit)
gem "pundit", "~> 2.4"
gem "paper_trail", "~> 15.2"`,
    code: `# app/policies/agent_tool_policy.rb
class AgentToolPolicy < ApplicationPolicy
  DESTRUCTIVE_TOOLS = %w[refund_invoice delete_user rotate_key].freeze

  def invoke?
    return false unless user.active? && record.account_id == user.account_id
    return user.admin? && record.human_approved? if DESTRUCTIVE_TOOLS.include?(record.tool_name)

    true
  end
end

# app/services/guarded_tool_runner.rb
class GuardedToolRunner
  def self.call(user:, invocation:)
    raise Pundit::NotAuthorizedError unless AgentToolPolicy.new(user, invocation).invoke?

    AuditLog.create!(user:, tool: invocation.tool_name, args: invocation.safe_args)
    invocation.execute!
  end
end`,
    agentsMd: `# AGENTS.md — Zero-Trust Rails Agent Policy
- Every tool execution MUST pass \`AgentToolPolicy#invoke?\` before mutating records.
- Destructive tools (\`refund_invoice\`, \`delete_user\`) require explicit \`human_approved?\` state.`,
    flow: {
      hu: ["1. Ágens kérvényez egy eszköz-hívást (`AgentInvocation`)", "2. Pundit ellenőrzi az ügyfél-izolációt és szerepkört", "3. Destruktív műveletnél emberi jóváhagyás (`human_approved?`) kötelező", "4. Sikeres engedély után AuditLog rekord készül, majd fut a művelet"],
      en: ["1. Agent proposes a structured `AgentInvocation`", "2. Pundit verifies tenant boundary and role permissions", "3. Destructive actions pause for explicit `human_approved?` sign-off", "4. Immutable `AuditLog` is written before tool execution"],
      zh: ["1. 智能体发起结构化工具调用请求 `AgentInvocation`", "2. Pundit 核验租户隔离边界与用户角色", "3. 高危写操作强制等待 `human_approved?` 人工批准", "4. 写入不可篡改 `AuditLog` 审计记录后再执行工具"]
    }
  }
];
