// Interactive Arcade Games Data for Ruby on Rails Academy (Trilingual HU / EN / 中文)
// Covers Output Predictor, Code Builder, ActiveRecord & Strong Params Arena, Agentic Tool Router, and MCP & Security Lab
window.RAILS_ACADEMY_GAMES = {
  predict: [
    {
      id: "p1",
      code: `temps = [12, nil, 0, -4]\nputs temps.compact.inspect`,
      options: ["[12, 0, -4]", "[12, -4]", "[12, 0, 0, -4]", "NoMethodError"],
      answer: 0,
      hint: { hu: "A `.compact` csak a `nil` elemeket távolítja el, a `0`-t meghagyja!", en: "`.compact` removes only `nil` elements and preserves `0`!", zh: "`.compact` 只移除 `nil`，会保留真实的 `0`！" },
      explain: { hu: "Rubyban a `0` truthy és valós szám, így `.compact` kiszűri a `nil`-t, eredmény: `[12, 0, -4]`.", en: "In Ruby, `0` is a valid Integer (and truthy), so `.compact` strips only `nil` → `[12, 0, -4]`.", zh: "在 Ruby 中 `0` 是有效整数且为真值，`.compact` 仅过滤 `nil`，输出 `[12, 0, -4]`。" }
    },
    {
      id: "p2",
      code: `user = nil\nrole = user&.role || :guest\nputs role`,
      options: ["nil", "guest", "NoMethodError", ":role"],
      answer: 1,
      hint: { hu: "Az `&.` safe navigation `nil` esetén `nil`-t ad vissza kivétel nélkül, majd a `|| :guest` lép életbe.", en: "Safe navigation `&.` returns `nil` without raising, so `|| :guest` kicks in.", zh: "安全导航符 `&.` 遇到 `nil` 返回 `nil` 而非报错，随后 `|| :guest` 生效。" },
      explain: { hu: "`user&.role` biztonságosan `nil` lesz, így `role` értéke `:guest`, amit a `puts` `guest`-ként ír ki.", en: "`user&.role` safely evaluates to `nil`, falling back to `:guest`, which `puts` prints as `guest`.", zh: "`user&.role` 返回 `nil`，回退为 `:guest`，`puts` 打印 `guest`。" }
    },
    {
      id: "p3",
      code: `nums = [1, 2, 3, 4]\ntotal = nums.select(&:even?).sum { |n| n * 10 }\nputs total`,
      options: ["20", "40", "60", "100"],
      answer: 2,
      hint: { hu: "Csak a páros elemek (2, 4) maradnak, mindegyik 10-szerese összeadódik.", en: "Only even numbers (2, 4) survive `select(&:even?)`, then each is multiplied by 10 and summed.", zh: "仅偶数 2 和 4 通过 `select(&:even?)`，乘以 10 后求和。" },
      explain: { hu: "2×10 + 4×10 = 60. A `&:even?` szimbólum-to-proc idiomatikus Ruby rövidítés!", en: "2*10 + 4*10 = 60. `&:even?` is idiomatic Ruby Symbol#to_proc shorthand.", zh: "2×10 + 4×10 = 60，`&:even?` 是地道的 Ruby 符号转 Proc 写法。" }
    },
    {
      id: "p4",
      code: `payload = { status: 200, agent: "auditor" }\ncase payload\nin { status: 200, agent: name }\n  puts "OK: #{name}"\nend`,
      options: ["OK: 200", "OK: auditor", "NoMatchingPatternError", "nil"],
      answer: 1,
      hint: { hu: "A Ruby 3+ pattern matching kibontja az `:agent` kulcs értékét a `name` változóba.", en: "Ruby 3+ pattern matching destructures `:agent` straight into `name`.", zh: "Ruby 3+ 模式匹配会将 `:agent` 键的值解构绑定到变量 `name`。" },
      explain: { hu: "A minta illeszkedik a `status: 200`-ra, és `name = \"auditor\"` lesz → `OK: auditor`.", en: "The hash pattern matches `status: 200` and binds `name = \"auditor\"` → `OK: auditor`.", zh: "哈希模式成功匹配 `status: 200` 并将 `name` 绑定为 `\"auditor\"`，输出 `OK: auditor`。" }
    },
    {
      id: "p5",
      code: `status = :draft\nputs "Live!" unless status == :draft\nputs "Saved"`,
      options: ["Live!\\nSaved", "Saved", "Live!", "SyntaxError"],
      answer: 1,
      hint: { hu: "Az `unless` csak akkor hajtódik végre, ha a feltétel HAMIS (`false` vagy `nil`).", en: "`unless` runs only when the condition is FALSE.", zh: "`unless` 仅在条件为假时执行。" },
      explain: { hu: "Mivel `status == :draft` igaz, az `unless` ág átugrik, így csak a `Saved` jelenik meg.", en: "Since `status == :draft` is true, the `unless` line is skipped, printing only `Saved`.", zh: "因为 `status == :draft` 为真，第一行被跳过，仅输出 `Saved`。" }
    }
  ],
  builder: [
    {
      id: "b1",
      title: { hu: "Active Record Model & Validáció", en: "Active Record Model & Validation", zh: "Active Record 模型与校验" },
      hint: { hu: "A class definícióval kezdj, majd a reláció (`belongs_to`), végül a validáció és `end`.", en: "Start with `class`, declare `belongs_to`, add `validates`, and close with `end`.", zh: "先声明 `class`，再写 `belongs_to` 与 `validates`，最后以 `end` 结束。" },
      correctLines: [
        "class Reading < ApplicationRecord",
        "  belongs_to :station",
        "  validates :recorded_at, presence: true",
        "end"
      ],
      scrambledOrder: [2, 0, 1, 3]
    },
    {
      id: "b2",
      title: { hu: "Rails 8 Strong Parameters (`params.expect`)", en: "Rails 8 Strong Parameters (`params.expect`)", zh: "Rails 8 强参数（`params.expect`）" },
      hint: { hu: "A `private` kulcsszó alá kerül a `post_params` segédmetódus `params.expect`-tel.", en: "Place `def post_params` under `private`, call `params.expect`, and close with `end`.", zh: "将 `post_params` 放在 `private` 下方，内部调用 `params.expect` 并以 `end` 闭合。" },
      correctLines: [
        "private",
        "  def post_params",
        "    params.expect(post: [ :title, :body ])",
        "  end"
      ],
      scrambledOrder: [1, 0, 3, 2]
    },
    {
      id: "b3",
      title: { hu: "Turbo Stream Valós Idejű Adás", en: "Turbo Stream Live Broadcast", zh: "Turbo Stream 实时广播" },
      hint: { hu: "Modell létrehozás, majd `broadcast_append_to` hívás a csatornára.", en: "Create the message first, then broadcast it to the Turbo Stream channel.", zh: "先创建消息记录，再向 Turbo Stream 频道广播追加。" },
      correctLines: [
        "message = Message.create!(body: \"Agent ready\")",
        "message.broadcast_append_to(",
        "  :agent_feed,",
        "  target: \"messages\"",
        ")"
      ],
      scrambledOrder: [1, 0, 3, 2, 4]
    },
    {
      id: "b4",
      title: { hu: "Solid Queue Háttérfeladat (Active Job)", en: "Solid Queue Background Job (Active Job)", zh: "Solid Queue 后台任务（Active Job）" },
      hint: { hu: "Örökölj az `ApplicationJob`-ból, állítsd be a `queue_as`-t, majd a `perform` metódust.", en: "Inherit from `ApplicationJob`, set `queue_as`, then define `perform`.", zh: "继承 `ApplicationJob`，配置 `queue_as`，再定义 `perform` 方法。" },
      correctLines: [
        "class AuditRepoJob < ApplicationJob",
        "  queue_as :agents",
        "  def perform(repo_id)",
        "    RepoAuditor.call(repo_id)",
        "  end",
        "end"
      ],
      scrambledOrder: [1, 0, 3, 2, 4, 5]
    }
  ],
  activerecord: [
    {
      id: "ar1",
      prompt: {
        hu: "100 cikket jelenítesz meg a szerzőjük nevével (`post.author.name`), és a naplóban 101 SQL lekérdezést látsz (N+1 hiba). Melyik Active Record hívás szünteti meg?",
        en: "You render 100 posts with `post.author.name` and spot 101 SQL queries in your log (N+1). Which Active Record query eliminates it?",
        zh: "渲染 100 篇文章并访问 `post.author.name` 时，日志出现 101 条 SQL（N+1 问题）。哪种查询能彻底解决？"
      },
      code: `# Controller:\n@posts = Post. ___ .order(created_at: :desc).limit(100)`,
      options: ["all", "includes(:author)", "select(:author_id)", "unscoped"],
      answer: 1,
      explain: {
        hu: "Az `includes(:author)` előre betölti az összes szerzőt egyetlen extra `WHERE id IN (...)` lekérdezéssel — 101 helyett mindössze 2 SQL!",
        en: "`includes(:author)` eager-loads all authors in a single `IN (...)` query, slashing 101 queries down to 2!",
        zh: "`includes(:author)` 通过一条 `IN (...)` 预加载全部作者，将 101 次查询降为 2 次！"
      }
    },
    {
      id: "ar2",
      prompt: {
        hu: "Egy támadó `user[admin]=true` paramétert küld a regisztrációs űrlapban. Hogyan véded ki a tömeges értékadást (Mass Assignment) Rails 8-ban?",
        en: "An attacker injects `user[admin]=true` into a signup form. How do you block mass assignment in Rails 8?",
        zh: "攻击者在注册表单中注入 `user[admin]=true`。Rails 8 中如何防止批量赋值漏洞？"
      },
      code: `def user_params\n  ___\nend`,
      options: [
        "params[:user].permit!",
        "params.expect(user: [ :name, :email, :password ])",
        "params.to_unsafe_h",
        "User.create!(params[:user])"
      ],
      answer: 1,
      explain: {
        hu: "A Rails 8 `params.expect(user: [ :name, :email, :password ])` szigorúan csak az engedélyezett mezőket fogadja el, és 400 Bad Request-et dob hibás struktúrára!",
        en: "Rails 8 `params.expect` whitelists only safe attributes and raises a clean 400 Bad Request on malformed payloads.",
        zh: "Rails 8 的 `params.expect` 严格白名单过滤字段，并在结构异常时优雅返回 400。"
      }
    },
    {
      id: "ar3",
      prompt: {
        hu: "Az időjárás táblában néhány `temp_c` érték `NULL` (`nil`), néhány pedig `0`. Melyik scope adja vissza az ÖSSZES online (mért) állomást, a 0 °C-osokat is beleértve?",
        en: "In `readings`, offline sensors store `temp_c = NULL` (`nil`) while freezing stations store `0`. Which Active Record scope keeps `0°C` and drops only `NULL`?",
        zh: "气象表里离线站点 `temp_c` 为 `NULL`，零度站点为 `0`。哪个作用域会保留 `0°C` 而只过滤 `NULL`？"
      },
      code: `scope :online, -> { ___ }`,
      options: [
        "where('temp_c > 0')",
        "where.not(temp_c: nil)",
        "where.not(temp_c: 0)",
        "where(temp_c: true)"
      ],
      answer: 1,
      explain: {
        hu: "A `where.not(temp_c: nil)` SQL-ben `WHERE temp_c IS NOT NULL` lekérdezést generál, így a 0 °C és a negatív fagyértékek is megmaradnak!",
        en: "`where.not(temp_c: nil)` generates `WHERE temp_c IS NOT NULL`, preserving `0°C` and negative readings alike.",
        zh: "`where.not(temp_c: nil)` 生成 `WHERE temp_c IS NOT NULL`，完整保留 0°C 与负温读数。"
      }
    },
    {
      id: "ar4",
      prompt: {
        hu: "SQL injection megelőzése: felhasználói keresőszót (`query`) kell a `WHERE` feltételbe tenned. Melyik a biztonságos Active Record forma?",
        en: "Preventing SQL injection: you need to filter posts by user input `query`. Which Active Record call is safe?",
        zh: "防范 SQL 注入：需要根据用户输入 `query` 过滤文章，哪种 Active Record 写法安全？"
      },
      code: `Post.where( ___ )`,
      options: [
        "\"title = '\#{query}'\"",
        "\"title = ?\", query",
        "\"title LIKE '%\#{query}%'\"",
        "Arel.sql(\"title = \#{query}\")"
      ],
      answer: 1,
      explain: {
        hu: "A paraméterezett `Post.where(\"title = ?\", query)` vagy hash szintaxis (`where(title: query)`) bind-paramétereket használ, kizárva az SQL injekciót.",
        en: "Parameterized queries (`where(\"title = ?\", query)` or `where(title: query)`) bind values safely and neutralize SQL injection.",
        zh: "参数化查询（`where(\"title = ?\", query)` 或哈希写法）使用绑定参数，彻底杜绝 SQL 注入。"
      }
    }
  ],
  agentRouter: [
    {
      id: "ag1",
      scenario: {
        hu: "Az autonóm Rails ágens azt a feladatot kapja: „Javítsd ki a bukó `ReadingsControllerTest` tesztet és tartsd be a RuboCop stílust.” Melyik a determinisztikus sorrend?",
        en: "Your autonomous Rails agent is asked: 'Fix the failing `ReadingsControllerTest` and satisfy RuboCop.' Which execution sequence is safest?",
        zh: "你的自主 Rails 智能体接到任务：“修复失败的 `ReadingsControllerTest` 并通过 RuboCop。”最可靠的步骤顺序是什么？"
      },
      options: [
        { hu: "1. Teszt törlése → 2. Kész jelentése", en: "1. Delete the failing test → 2. Report done", zh: "1. 删除失败测试 → 2. 汇报完成" },
        { hu: "1. `bin/rails test` futtatás → 2. Hibaolvasás & minimális javítás → 3. `bin/rails test` + `bin/rubocop` ellenőrzés", en: "1. Run `bin/rails test` → 2. Read failure & apply minimal patch → 3. Verify with `bin/rails test` + `bin/rubocop`", zh: "1. 运行 `bin/rails test` → 2. 读取报错并最小修复 → 3. 用 `bin/rails test` + `bin/rubocop` 双重验证" },
        { hu: "1. `db:drop` futtatása → 2. Összes kontroller újraírása", en: "1. Run `db:drop` → 2. Rewrite all controllers", zh: "1. 执行 `db:drop` → 2. 重写全部控制器" }
      ],
      answer: 1,
      explain: {
        hu: "A teszt-vezérelt önjavító hurok mindig valós `bin/rails test` kimenetből indul, minimális javítást végez, majd tesztekkel és RuboCop-pal bizonyít.",
        en: "Test-driven self-healing loops reproduce via `bin/rails test`, patch minimally, and prove correctness with both tests and RuboCop.",
        zh: "测试驱动自修复闭环先复现失败，再做最小改动，最后通过测试与 RuboCop 共同验证。"
      }
    },
    {
      id: "ag2",
      scenario: {
        hu: "Egy Rails 8 AI asszisztens több hosszú (15 másodperces) LLM hívást futtat egyszerre. Hol érdemes futtatni őket, hogy a Puma web szálak ne blokkolódjanak?",
        en: "Your Rails 8 AI assistant runs slow 15-second LLM tool calls. Where should they execute so Puma web workers stay responsive?",
        zh: "你的 Rails 8 AI 助手需要执行耗时 15 秒的大模型工具调用。应放在哪里执行以避免阻塞 Puma 进程？"
      },
      options: [
        { hu: "Közvetlenül a kontroller `index` akciójában szinkron módon", en: "Synchronously inside the controller `index` action", zh: "同步写在控制器的 `index` 方法里" },
        { hu: "Solid Queue Active Job háttérfeladatban, amely Turbo Streams-szel frissíti a felületet", en: "Inside a Solid Queue Active Job that broadcasts progress via Turbo Streams", zh: "放入 Solid Queue 的 Active Job 后台任务，并通过 Turbo Streams 实时推送进度" },
        { hu: "Egy `after_initialize` ActiveRecord callbackben", en: "Inside an `after_initialize` ActiveRecord callback", zh: "写在 `after_initialize` 回调中" }
      ],
      answer: 1,
      explain: {
        hu: "A Solid Queue + Turbo Streams a Rails 8 kanonikus ágens mintája: azonnali HTTP válasz, párhuzamos háttér-végrehajtás és élő UI frissítés!",
        en: "Solid Queue + Turbo Streams is the canonical Rails 8 agentic pattern: instant HTTP response, resilient background retries, and live UI streaming.",
        zh: "Solid Queue 搭配 Turbo Streams 是 Rails 8 智能体标准范式：接口瞬时响应，后台可靠重试并实时推流。"
      }
    },
    {
      id: "ag3",
      scenario: {
        hu: "Egy többlépéses ágens ciklusban meg akarod akadályozni a végtelen LLM-számlát. Melyik két védelmi mechanizmust kötelező beépíteni a Ruby orkestrátorba?",
        en: "How do you prevent runaway LLM bills in a multi-step Ruby agent loop?",
        zh: "如何在多步 Ruby 智能体循环中防止失控的 API 账单？"
      },
      options: [
        { hu: "`MAX_STEPS` lépéskorlát + kumulatív `token_budget` ellenőrzés minden iterációban", en: "Hard `MAX_STEPS` iteration cap + cumulative `token_budget` check on every turn", zh: "在每轮强制检查 `MAX_STEPS` 步数上限与累计 `token_budget` 预算" },
        { hu: "`retry` végtelen ciklusban minden hibára", en: "Infinite `retry` on every exception", zh: "遇到异常无限 `retry`" },
        { hu: "Csak kliensoldali JavaScript timeout", en: "Client-side JavaScript timeout only", zh: "仅靠前端 JS 超时" }
      ],
      answer: 0,
      explain: {
        hu: "A szerveroldali `MAX_STEPS` és `token_budget` számláló determinisztikusan megállítja az elszabadult ágens ciklusokat.",
        en: "Server-side `MAX_STEPS` and cumulative token budgets deterministically cap cost even if a prompt loops.",
        zh: "服务端硬性步数与 Token 预算限制可在提示词陷入循环时及时止损。"
      }
    }
  ],
  mcpLab: [
    {
      id: "m1",
      title: { hu: "Pundit Zero-Trust Ágens Jogosultság", en: "Pundit Zero-Trust Agent Authorization", zh: "Pundit 零信任智能体权限控制" },
      code: `class AgentActionPolicy < ApplicationPolicy\n  def execute_sql?\n    user.admin? && record.read_only?\n  end\nend`,
      question: {
        hu: "Miért érdemes minden LLM által kért Rails eszköz-hívást Pundit Policy-n átengedni a végrehajtás előtt?",
        en: "Why should every LLM-requested Rails tool invocation pass through a Pundit Policy before executing?",
        zh: "为什么大模型请求的每次 Rails 工具调用都必须先经过 Pundit Policy 鉴权？"
      },
      options: [
        { hu: "Mert a prompt injection megpróbálhat jogosulatlan írási/törlési műveletet kikényszeríteni; a Pundit kódszinten véd!", en: "Prompt injection can trick an LLM into requesting destructive actions; Pundit enforces server-side tenant & role rules!", zh: "提示词注入可能诱导模型执行越权写操作；Pundit 在服务端代码层强制拦截！" },
        { hu: "Csak a szebb CSS miatt", en: "Only for prettier CSS", zh: "仅仅为了样式好看" },
        { hu: "Hogy lassítsa az adatbázist", en: "To slow down the database", zh: "为了拖慢数据库" }
      ],
      answer: 0,
      explain: {
        hu: "Soha ne bízd a biztonságot pusztán a system promptra! A Pundit policy és a multi-tenant scope valódi védelmi határt húz.",
        en: "Never rely on system prompts for security—Pundit policies enforce deterministic authorization independent of LLM output.",
        zh: "绝不能仅靠系统提示词保障安全，Pundit 策略独立于模型输出执行确定性权限边界。"
      }
    },
    {
      id: "m2",
      title: { hu: "Rails MCP JSON-RPC 2.0 Válasz", en: "Rails MCP JSON-RPC 2.0 Correlation", zh: "Rails MCP JSON-RPC 2.0 请求关联" },
      code: `{\n  "jsonrpc": "2.0",\n  "id": 42,\n  "method": "tools/call",\n  "params": { "name": "query_readings", "arguments": { "station": "Hill" } }\n}`,
      question: {
        hu: "Mit kell a Rails MCP végpontnak változatlanul visszaküldenie, hogy a kliens ágens párosítani tudja a választ?",
        en: "Which field must your Rails MCP endpoint echo unchanged so the host agent correlates the response?",
        zh: "你的 Rails MCP 接口必须原样回传哪个字段，以便宿主智能体精确匹配响应？"
      },
      options: [
        { hu: "`\"id\": 42`", en: "`\"id\": 42`", zh: "`\"id\": 42`" },
        { hu: "`\"station\": \"Hill\"`", en: "`\"station\": \"Hill\"`", zh: "`\"station\": \"Hill\"`" },
        { hu: "Egy új véletlen UUID", en: "A new random UUID", zh: "一个新的随机 UUID" }
      ],
      answer: 0,
      explain: {
        hu: "A JSON-RPC 2.0 specifikáció megköveteli az eredeti `id` visszaadását minden válaszban.",
        en: "JSON-RPC 2.0 requires echoing the exact request `id` so multiplexed tool calls never collide.",
        zh: "JSON-RPC 2.0 规定必须原样返回请求 `id`，防止并发工具调用串台。"
      }
    },
    {
      id: "m3",
      title: { hu: "Active Record `pgvector` Hasonlósági Keresés", en: "Active Record `pgvector` Nearest Neighbor", zh: "Active Record `pgvector` 近邻检索" },
      code: `Document.nearest_neighbors(:embedding, query_vec, distance: "cosine").first(5)`,
      question: {
        hu: "Miért fontos a `.first(5)` (vagy `.limit(5)`) korlát a RAG kontextus összeállításánál?",
        en: "Why is `.first(5)` (or `.limit(5)`) critical when assembling RAG context for a Rails agent?",
        zh: "在为 Rails 智能体装配 RAG 上下文时，为什么必须加上 `.first(5)`（或 `.limit(5)`）？"
      },
      options: [
        { hu: "Korlátozza a token-költséget, a válaszidőt és kiszűri az irreleváns zajt a promptból", en: "Caps token cost, keeps latency low, and avoids flooding the LLM context window with irrelevant chunks", zh: "控制 Token 成本与延迟，避免无关文档噪音淹没大模型上下文窗口" },
        { hu: "A PostgreSQL nem tud 5-nél több sort tárolni", en: "PostgreSQL cannot store more than 5 rows", zh: "PostgreSQL 最多只能存 5 行" },
        { hu: "Nincs jelentősége", en: "It has no effect", zh: "没有任何影响" }
      ],
      answer: 0,
      explain: {
        hu: "A Top-K visszakeresés HNSW indexszel villámgyors és pontos marad a prompt-költségkereten belül.",
        en: "Top-K retrieval backed by an HNSW index delivers fast, high-precision grounding within strict token budgets.",
        zh: "配合 HNSW 索引的 Top-K 召回能在严格预算内提供极速且精准的事实依据。"
      }
    }
  ]
};
