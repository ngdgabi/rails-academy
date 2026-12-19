// Ruby on Rails Academy — Complete Trilingual Curriculum Part 2 (Lessons 28–54: Production Rails 8, LLM SDKs, Weather Capstone, Agentic Rails & Pro SaaS Extensions)
window.RAILS_ACADEMY_LESSONS_PART2 = [
  {
    id: "active-storage", num: 28, track: "production", tier: "free",
    title: { hu: "Active Storage és Fájlfeltöltések", en: "Active Storage & Files", zh: "Active Storage 文件存储与上传" },
    summary: { hu: "Közvetlen S3/R2/helyi fájlcsatolás (`has_one_attached`), képvariánsok és biztonságos aláírt URL-ek.", en: "Direct uploads to S3/R2/local disk with `has_one_attached`, image variants, and signed URLs.", zh: "用 `has_one_attached` 直传 S3/R2/本地存储，并支持图片变体与签名访问链接。" },
    agenticNote: { hu: "PDF dokumentumokat és képernyőképeket Active Storage-ban tárolva az ágens háttérjobja közvetlenül feldolgozhatja őket RAG-hoz.", en: "Store uploaded PDFs and screenshots in Active Storage so Solid Queue RAG agents can index them cleanly.", zh: "将用户上传的 PDF 与截图存入 Active Storage，方便后台 RAG 智能体异步解析。" },
    code: `class Report < ApplicationRecord\n  has_one_attached :pdf\n  validates :pdf, presence: true\nend\n\n# report.pdf.attach(io: File.open("audit.pdf"), filename: "audit.pdf")\nputs "Attached signed blob via Active Storage"`,
    steps: [
      { line: 1, state: [{ k: "attachment", v: "has_one_attached :pdf" }], out: [], explain: { hu: "Egyetlen sor hozzákapcsolja a polimorf Active Storage blob és attachment táblákat.", en: "One macro links polymorphic `active_storage_blobs` and `attachments` tables.", zh: "一行宏即可关联多态的 Blob 与附件元数据表。" } },
      { line: 6, state: [{ k: "storage", v: "S3 / R2 / Local Disk" }], out: ["Attached signed blob via Active Storage"], explain: { hu: "Ugyanaz a Ruby kód fut fejlesztésben helyi lemezen és élesben Cloudflare R2-n vagy Amazon S3-on!", en: "The exact same Ruby API runs on local disk in dev and S3/R2 in production!", zh: "同一套 Ruby 代码在本地开发环境走磁盘，上线无缝切换至 S3 或 R2。" } }
    ],
    quiz: {
      q: { hu: "Miért érdemes Direct Uploads-ot használni nagy fájloknál Active Storage-ban?", en: "Why use Direct Uploads for large files in Active Storage?", zh: "为什么大文件上传应启用 Active Storage 的 Direct Uploads？" },
      opts: [{ hu: "A böngésző közvetlenül S3/R2-re tölt, így nem blokkolja a Rails Puma szerver szálait", en: "The browser uploads straight to S3/R2 without tying up Rails Puma threads", zh: "浏览器直接上传至对象存储，不占用 Rails Puma 工作线程" }, { hu: "Kisebb lesz a fájl mérete", en: "Compresses the file automatically", zh: "自动压缩文件" }, { hu: "Nincs szükség internetre", en: "Works without internet", zh: "不需要网络" }],
      ans: 0,
      exp: { hu: "A közvetlen feltöltés felszabadítja a Puma folyamatokat nagy fájlok (PDF, videó) esetén.", en: "Direct uploads offload heavy bandwidth straight to object storage.", zh: "直传将大流量带宽卸载到云存储，保障 Web 服务吞吐量。" }
    }
  },
  {
    id: "rails-api-json", num: 29, track: "production", tier: "free",
    title: { hu: "Rails API mód és JSON válaszok", en: "Rails API Mode & JSON", zh: "Rails API 模式与 JSON 序列化" },
    summary: { hu: "Karcsú JSON API végpontok, `render json:`, HTTP státuszkódok és Bearer token hitelesítés.", en: "Build lean JSON endpoints with `render json:`, semantic HTTP status codes, and Bearer auth.", zh: "使用 `render json:`、语义化状态码与 Bearer 令牌打造高速 JSON API。" },
    agenticNote: { hu: "A Rails API végpontok tiszta OpenAPI/JSON szerződést adnak mobilappoknak és külső AI ágenseknek egyaránt.", en: "Clean JSON serializers and status codes let mobile clients and external AI agents integrate predictably.", zh: "规范的 JSON 响应与状态码让移动端和外部 AI 智能体稳定对接。" },
    code: `class Api::V1::ReadingsController < ActionController::API\n  def show\n    reading = Reading.find(params[:id])\n    render json: { id: reading.id, temp_c: reading.temp_c }, status: :ok\n  rescue ActiveRecord::RecordNotFound\n    render json: { error: "not_found" }, status: :not_found\n  end\nend`,
    steps: [
      { line: 0, state: [{ k: "base", v: "ActionController::API" }], out: [], explain: { hu: "Az `ActionController::API` elhagyja a sütiket és HTML nézet-réteget a villámgyors JSON kiszolgáláshoz.", en: "`ActionController::API` strips browser-only middleware for faster JSON APIs.", zh: "`ActionController::API` 精简了浏览器专用中间件，专注高性能 JSON 接口。" } },
      { line: 3, state: [{ k: "HTTP", v: "200 OK" }], out: ["200 OK {\"id\":1,\"temp_c\":19}"], explain: { hu: "Explicit mező-kiválasztással csak a publikus mezők hagyják el a szervert (soha ne küldj `password_digest`-et!).", en: "Explicit JSON keys guarantee sensitive columns like `password_digest` never leak.", zh: "显式挑出返回字段，确保 `password_digest` 等敏感列绝不泄露。" } },
      { line: 5, state: [{ k: "HTTP", v: "404 Not Found" }], out: ["404 Not Found {\"error\":\"not_found\"}"], explain: { hu: "Hiányzó rekordnál strukturált 404 JSON hibát küldünk.", en: "Missing records return a clean machine-readable 404 JSON error.", zh: "记录不存在时返回机器可读的结构化 404 JSON。" } }
    ],
    quiz: {
      q: { hu: "Miért veszélyes vakon `render json: @user`-t írni mezőszűrés nélkül?", en: "Why is bare `render json: @user` without field filtering risky?", zh: "为什么不加过滤直接写 `render json: @user` 存在安全隐患？" },
      opts: [{ hu: "Véletlenül kiszivárogtathat belső oszlopokat (pl. `password_digest`, tokenek)", en: "It can accidentally expose internal columns like tokens or `password_digest`", zh: "可能意外暴露内部敏感字段（如密码哈希或内部令牌）" }, { hu: "A JSON nem támogatja a felhasználókat", en: "JSON doesn't support users", zh: "JSON 不支持用户对象" }, { hu: "Lassabb a CSS", en: "Slows down CSS", zh: "拖慢 CSS" }],
      ans: 0,
      exp: { hu: "Mindig explicit Hash-t, Jbuilder-t vagy serializer osztályt használj a publikus API szerződéshez.", en: "Always whitelist exposed JSON keys via explicit Hashes, Jbuilder, or serializers.", zh: "务必通过显式哈希、Jbuilder 或序列化器严格白名单输出字段。" }
    }
  },
  {
    id: "net-http-faraday", num: 30, track: "production", tier: "free",
    title: { hu: "HTTP kérések (`Net::HTTP` / Faraday)", en: "HTTP Clients (`Net::HTTP` / Faraday)", zh: "HTTP 客户端（`Net::HTTP` / Faraday）" },
    summary: { hu: "Külső REST API-k hívása explicit `open_timeout`/`read_timeout` időkorlátokkal és JSON dekódolással.", en: "Call external APIs cleanly with explicit connect/read timeouts, status checks, and JSON parsing.", zh: "带显式连接/读取超时与状态码检查的外部 API 调用。" },
    agenticNote: { hu: "Minden külső ágens HTTP hívásra kötelező timeoutot tenni — egy lógó harmadik fél API percek alatt kimerítheti a Puma szálakat!", en: "Always set explicit HTTP timeouts on external tool calls so a stalled upstream API can never exhaust Puma workers.", zh: "每个外部工具 HTTP 请求都必须设置超时，防止上游卡死拖垮整个应用。" },
    code: `require "net/http"\nrequire "json"\n\nuri = URI("https://api.rails-academy.dev/health")\nhttp = Net::HTTP.new(uri.host, uri.port)\nhttp.use_ssl = true\nhttp.open_timeout = 3; http.read_timeout = 5\nputs "Configured safe HTTPS client (timeout=5s)"`,
    steps: [
      { line: 5, state: [{ k: "TLS", v: "use_ssl = true" }], out: [], explain: { hu: "HTTPS kapcsolatnál engedélyezzük a TLS tanúsítvány-ellenőrzést.", en: "`use_ssl = true` enforces full TLS verification.", zh: "开启完整 HTTPS TLS 证书校验。" } },
      { line: 6, state: [{ k: "timeouts", v: "open=3s, read=5s" }], out: ["Configured safe HTTPS client (timeout=5s)"], explain: { hu: "A `3s` csatlakozási és `5s` olvasási timeout megakadályozza a végtelen várakozást.", en: "Explicit `open_timeout` and `read_timeout` guarantee bounded latency.", zh: "显式设置连接与读取超时，彻底杜绝无限期挂起。" } }
    ],
    quiz: {
      q: { hu: "Mi történhet éles Rails alkalmazásban, ha külső HTTP kérésnél nincs beállítva `read_timeout`?", en: "What can happen in production if an external HTTP call omits `read_timeout`?", zh: "生产环境中若外部 HTTP 请求未设置 `read_timeout` 会导致什么后果？" },
      opts: [{ hu: "A lassú API lefoglalja az összes web/worker szálat és leállítja az alkalmazást", en: "A hung upstream API can exhaust all web/worker threads and cause an outage", zh: "上游挂起会耗尽所有工作线程并引发服务雪崩" }, { hu: "Gyorsabb lesz a válasz", en: "Responses get faster", zh: "响应变快" }, { hu: "Semmi", en: "Nothing", zh: "没有任何影响" }],
      ans: 0,
      exp: { hu: "Mindig használj explicit timeoutot (`open_timeout`, `read_timeout`) és futtasd lassú hívásokat Solid Queue jobban.", en: "Always configure strict timeouts and move slow API calls into Solid Queue jobs.", zh: "始终配置严格超时，并将慢请求转移到 Solid Queue 后台队列。" }
    }
  },
  {
    id: "multi-tenant-scopes", num: 31, track: "production", tier: "free",
    title: { hu: "Multi-Tenant Scope-ok (`Current.account`)", en: "Multi-Tenant Scopes (`Current.account`)", zh: "多租户隔离作用域（`Current.account`）" },
    summary: { hu: "B2B SaaS adatelkülönítés `ActiveSupport::CurrentAttributes` és szigorú fiók-alapú lekérdezésekkel.", en: "Isolate B2B SaaS customer data cleanly with `ActiveSupport::CurrentAttributes` and account-scoped queries.", zh: "借助 `ActiveSupport::CurrentAttributes` 与租户作用域确保 B2B SaaS 数据绝对隔离。" },
    agenticNote: { hu: "Többügyfeles AI SaaS-nál minden RAG keresést és MCP eszközt kötelező `Current.account` alá szűkíteni!", en: "In multi-tenant AI SaaS, scoping every MCP tool and RAG query to `Current.account` eliminates cross-tenant data leaks.", zh: "在多租户 AI SaaS 中，所有 MCP 工具与 RAG 检索都必须绑定 `Current.account`。" },
    code: `class Current < ActiveSupport::CurrentAttributes\n  attribute :account, :user\nend\n\n# Always scope through the active tenant:\n# Current.account.stations.find(params[:id])\nputs "Tenant isolation active via Current.account"`,
    steps: [
      { line: 0, state: [{ k: "Current", v: "thread-isolated attributes" }], out: [], explain: { hu: "A `Current` szálbiztosan tárolja az aktuális kérés ügyfelét, és kérés végén automatikusan törli.", en: "`CurrentAttributes` stores request-scoped tenant state and resets automatically after each request.", zh: "`CurrentAttributes` 按请求隔离存储当前租户，并在请求结束自动清空。" } },
      { line: 5, state: [{ k: "SQL", v: "WHERE account_id = ? AND id = ?" }], out: ["Tenant isolation active via Current.account"], explain: { hu: "Így egy másik ügyfél ID-jának találgatása (IDOR) automatikusan 404-et ad!", en: "Guessing another tenant's record ID automatically returns 404 Not Found (blocks IDOR).", zh: "即便猜测其他租户的 ID 也会直接返回 404，彻底阻断越权访问。" } }
    ],
    quiz: {
      q: { hu: "Melyik lekérdezés véd az IDOR (másik ügyfél rekordjának elérése) ellen multi-tenant SaaS-ban?", en: "Which query prevents IDOR (cross-tenant access) in a multi-tenant Rails app?", zh: "在多租户 Rails 应用中，哪种查询能有效防御越权访问（IDOR）？" },
      opts: [{ hu: "`Current.account.stations.find(params[:id])`", en: "`Current.account.stations.find(params[:id])`", zh: "`Current.account.stations.find(params[:id])`" }, { hu: "`Station.find(params[:id])`", en: "`Station.find(params[:id])`", zh: "`Station.find(params[:id])`" }, { hu: "`Station.last`", en: "`Station.last`", zh: "`Station.last`" }],
      ans: 0,
      exp: { hu: "A reláción keresztül történő `find` garantálja az `account_id` feltételt a generált SQL-ben.", en: "Scoping through the tenant association adds `WHERE account_id = ?` automatically.", zh: "通过租户关联查询会自动附加 `WHERE account_id = ?`。" }
    }
  },
  {
    id: "trilingual-i18n", num: 32, track: "production", tier: "free",
    title: { hu: "Trilingvális Rails I18n (`config/locales`)", en: "Trilingual Rails I18n (`config/locales`)", zh: "三语 Rails 国际化（`config/locales`）" },
    summary: { hu: "Magyar (`hu.yml`), angol (`en.yml`) és kínai (`zh-CN.yml`) fordítások `I18n.with_locale`-lal.", en: "Serve Hungarian (`hu`), English (`en`), and Chinese (`zh-CN`) cleanly with `I18n.with_locale`.", zh: "使用 `I18n.with_locale` 线程安全地支持匈牙利语、英语与简体中文。" },
    agenticNote: { hu: "A `I18n.with_locale` szálbiztosan vált nyelvet, így a Solid Queue háttérjobok is a felhasználó saját nyelvén küldhetnek értesítést!", en: "`I18n.with_locale` is thread-safe, letting Solid Queue jobs and AI mentors reply in each user's chosen language.", zh: "`I18n.with_locale` 具备线程安全性，后台任务与 AI 导师也能按用户偏好语言回复。" },
    code: `# config/locales/hu.yml -> hu: { greeting: "Szia, %{name}!" }\nlocales = { hu: "Szia", en: "Hello", zh: "你好" }\n[:hu, :en, :zh].each do |loc|\n  puts "[#{loc}] #{locales[loc]}, Rails Academy!"\nend`,
    steps: [
      { line: 1, state: [{ k: "locales", v: "[:hu, :en, :zh]" }], out: [], explain: { hu: "Rails-ben a fordítások a `config/locales/*.yml` fájlokban élnek, és a `t('.greeting', name: ...)` hívással érhetők el.", en: "Rails loads YAML dictionaries from `config/locales/` and interpolates keys via `t('greeting', name: ...)`.", zh: "Rails 从 `config/locales/` 加载 YAML 词典，并通过 `t(...)` 插值渲染。" } },
      { line: 3, state: [{ k: "rendered", v: "3 languages" }], out: ["[hu] Szia, Rails Academy!", "[en] Hello, Rails Academy!", "[zh] 你好, Rails Academy!"], explain: { hu: "Mindhárom nyelv ugyanabból a nézetből, tiszta kulcsokkal jelenik meg.", en: "All three languages render cleanly from one shared view.", zh: "一套视图即可优雅支持三种语言输出。" } }
    ],
    quiz: {
      q: { hu: "Miért használd az `I18n.with_locale(user.locale) { ... }` blokkot `I18n.locale =` helyett egy kontrollerben?", en: "Why prefer `I18n.with_locale(user.locale) { ... }` over bare `I18n.locale =`?", zh: "为什么在控制器中应优先使用 `I18n.with_locale { ... }` 而非直接赋值 `I18n.locale =`？" },
      opts: [{ hu: "A blokk végén automatikusan visszaállítja az alapértelmezett nyelvet, így nem szivárog át a következő kérésre", en: "It automatically restores the previous locale after the block, preventing locale leaks across requests", zh: "代码块结束后自动恢复原语言，防止污染同一线程的后续请求" }, { hu: "Csak 2 nyelvet támogat", en: "Supports only 2 languages", zh: "仅支持两种语言" }, { hu: "Gyorsítja az SQL-t", en: "Speeds up SQL", zh: "加速 SQL" }],
      ans: 0,
      exp: { hu: "Többszálú Puma szerveren a `with_locale` garantálja a tiszta nyelv-izolációt minden kérés között.", en: "Under multi-threaded Puma, `with_locale` guarantees clean request-to-request isolation.", zh: "在多线程 Puma 下，`with_locale` 确保每次请求语言完全隔离。" }
    }
  },
  {
    id: "service-form-objects", num: 33, track: "production", tier: "free",
    title: { hu: "Service és Form Objektumok", en: "Service & Form Objects", zh: "服务对象与表单对象（PORO）" },
    summary: { hu: "Tartsuk karcsún a kontrollereket és modelleket: tiszta Ruby osztályok (`ActiveModel::Model`) összetett munkafolyamatokhoz.", en: "Keep controllers and models lean by extracting multi-step workflows into `ActiveModel::Model` objects.", zh: "用基于 `ActiveModel::Model` 的服务与表单对象封装复杂流程，保持控制器精简。" },
    agenticNote: { hu: "A `Result = Data.define(:ok?, :value, :error)` mintával visszaadott Service objektumok tökéletesen illeszkednek az ágens tool-dispatcherekhez.", en: "Service objects returning immutable `Data.define` results compose cleanly into agentic tool dispatchers.", zh: "返回不可变 `Data.define` 结果的服务对象极易接入智能体工具分发器。" },
    code: `class RecordReading\n  Result = Data.define(:ok, :reading, :error)\n  def self.call(station:, temp_c:)\n    return Result.new(ok: false, reading: nil, error: "Invalid") if temp_c && temp_c < -90\n    Result.new(ok: true, reading: { station:, temp_c: }, error: nil)\n  end\nend\nputs RecordReading.call(station: "Hill", temp_c: -7).inspect`,
    steps: [
      { line: 1, state: [{ k: "Result", v: "Data.define(:ok, :reading, :error)" }], out: [], explain: { hu: "A Ruby 3.2+ `Data.define` megváltoztathatatlan érték-objektumot ad a szolgáltatás eredményéhez.", en: "Ruby 3.2+ `Data.define` creates an immutable value object for structured service results.", zh: "Ruby 3.2+ 的 `Data.define` 创建不可变值对象作为结构化返回值。" } },
      { line: 7, state: [{ k: "ok", v: "true" }], out: ["#<data RecordReading::Result ok=true, reading={station: \"Hill\", temp_c: -7}, error=nil>"], explain: { hu: "A hívó (kontroller, job vagy MCP eszköz) egységes, tesztelhető választ kap.", en: "Controllers, Solid Queue jobs, and MCP tools all consume the same clean interface.", zh: "控制器、后台任务与 MCP 工具均可复用同一套清晰接口。" } }
    ],
    quiz: {
      q: { hu: "Mikor érdemes egy üzleti folyamatot külön Service vagy Form objektumba kiszervezni?", en: "When should you extract business logic into a Service or Form object?", zh: "何时应该将业务逻辑抽离到服务对象或表单对象中？" },
      opts: [{ hu: "Ha a művelet több modellt, külső API-t vagy összetett lépéseket koordinál", en: "When an operation orchestrates multiple models, external APIs, or complex workflows", zh: "当业务需要编排多个模型、外部 API 或多步校验流程时" }, { hu: "Minden egyes 1 soros `User.find`-hoz", en: "For every single one-line `User.find`", zh: "每一行 `User.find` 都要抽离" }, { hu: "Soha", en: "Never", zh: "永远不要" }],
      ans: 0,
      exp: { hu: "Kis CRUD maradjon a Rails konvenciónál; összetett orchestráció kerüljön tiszta Ruby Service objektumba.", en: "Keep simple CRUD idiomatic; reach for Service/Form objects when workflows span multiple boundaries.", zh: "简单 CRUD 保持原生 Rails 风格，跨边界编排再抽离服务对象。" }
    }
  },
  {
    id: "minitest-rspec-system", num: 34, track: "production", tier: "free",
    title: { hu: "Minitest, RSpec és System Tesztek", en: "Minitest, RSpec & System Tests", zh: "Minitest、RSpec 与端到端系统测试" },
    summary: { hu: "Gyors modell- és kontroller-tesztek párhuzamos futtatással (`parallelize`) + böngészős system tesztek.", en: "Fast parallel Minitest/RSpec suites plus Capybara system tests that verify full Hotwire flows.", zh: "并行加速的 Minitest/RSpec 单元测试，以及验证完整 Hotwire 交互的 Capybara 系统测试。" },
    agenticNote: { hu: "A `bin/rails test` az AI kódoló ágens legfontosabb igazság-orákuluma: ha zöld, bizonyítottan nem tört el a viselkedés!", en: "`bin/rails test` is a coding agent's primary truth oracle—fast tests unlock confident autonomous refactoring.", zh: "`bin/rails test` 是编码智能体最核心的真理验证器，测试越快自修复越强。" },
    code: `class WeatherReportTest < ActiveSupport::TestCase\n  test "ignores nil sensors during cold snap" do\n    readings = [ { name: "Hill", temp_c: -7 }, { name: "Lake", temp_c: nil } ]\n    winner = readings.reject { |r| r[:temp_c].nil? }.max_by { |r| r[:temp_c] }\n    assert_equal "Hill", winner[:name]\n  end\nend`,
    steps: [
      { line: 2, state: [{ k: "fixture", v: "Hill=-7°C, Lake=nil" }], out: [], explain: { hu: "Fagyhullám teszteset: a hiányzó tópart nem nyerhet `0`-ként!", en: "Regression test ensuring an offline sensor never beats a sub-zero active sensor.", zh: "回归测试：确保离线站点绝不会在寒潮中误胜零下站点。" } },
      { line: 4, state: [{ k: "assert_equal", v: "PASS (1 assertion)" }], out: ["1 runs, 1 assertions, 0 failures, 0 errors (0.01s)"], explain: { hu: "A teszt 10 ms alatt lefut és örökre megvédi a kódbázist a `nil.to_i` hibától.", en: "Runs in 10ms and locks in the `nil` vs `0°C` invariant forever.", zh: "10 毫秒完成验证，永久锁死 `nil` 与 `0°C` 边界不变量。" } }
    ],
    quiz: {
      q: { hu: "Melyik parancs futtatja a teljes Rails 8 tesztkészletet párhuzamosan?", en: "Which command runs your Rails 8 Minitest suite?", zh: "哪条命令用于运行 Rails 8 的完整 Minitest 测试套件？" },
      opts: [{ hu: "`bin/rails test`", en: "`bin/rails test`", zh: "`bin/rails test`" }, { hu: "`bin/rails drop`", en: "`bin/rails drop`", zh: "`bin/rails drop`" }, { hu: "`ruby --check`", en: "`ruby --check`", zh: "`ruby --check`" }],
      ans: 0,
      exp: { hu: "A `bin/rails test` automatikusan párhuzamosítja a teszteket az összes CPU magon.", en: "`bin/rails test` runs model, controller, and integration tests in parallel across CPU cores.", zh: "`bin/rails test` 自动利用多核并行运行模型、控制器与集成测试。" }
    }
  },
  {
    id: "custom-error-handling", num: 35, track: "production", tier: "free",
    title: { hu: "Egyedi Hibakezelés (`rescue_from` & `Rails.error`)", en: "Custom Error Handling (`rescue_from` & `Rails.error`)", zh: "自定义错误处理（`rescue_from` 与 `Rails.error`）" },
    summary: { hu: "Központi kontroller hibakezelés (`rescue_from`) és egységes megfigyelhetőség a `Rails.error.report`-tal.", en: "Centralize HTTP error mapping with `rescue_from` and report anomalies cleanly via `Rails.error`.", zh: "用 `rescue_from` 统一映射 HTTP 错误码，并借助 `Rails.error` 标准化上报异常。" },
    agenticNote: { hu: "A `Rails.error.handle(context: { agent_run_id: ... })` automatikusan strukturált kontextust csatol minden hibajelentéshez.", en: "`Rails.error.handle(context: { agent_run_id: ... })` enriches every crash report with exact agent telemetry.", zh: "`Rails.error.handle` 可为每条异常自动附加智能体上下文，便于快速溯源。" },
    code: `class ApplicationController < ActionController::Base\n  rescue_from Pundit::NotAuthorizedError do\n    render json: { error: "forbidden" }, status: :forbidden\n  end\nend\n# Rails.error.report(err, context: { tenant: Current.account&.id })`,
    steps: [
      { line: 1, state: [{ k: "rescue_from", v: "Pundit::NotAuthorizedError" }], out: [], explain: { hu: "A `rescue_from` egyetlen helyen kezeli a jogosultsági hibákat az összes kontrollerben.", en: "`rescue_from` catches authorization failures consistently across every controller.", zh: "`rescue_from` 在基类控制器中统一拦截所有权限拒绝异常。" } },
      { line: 2, state: [{ k: "HTTP", v: "403 Forbidden" }], out: ["403 Forbidden {\"error\":\"forbidden\"}"], explain: { hu: "Tiszta 403-as válasz stack trace szivárgása nélkül.", en: "Returns a clean 403 response without leaking stack traces.", zh: "返回标准 403 响应，绝不向客户端暴露内部堆栈。" } }
    ],
    quiz: {
      q: { hu: "Mire való a Rails 7+/8 `Rails.error.report(error, context: ...)` API?", en: "What is the purpose of Rails' `Rails.error.report(error, context: ...)`?", zh: "Rails 的 `Rails.error.report(error, context: ...)` API 有何作用？" },
      opts: [{ hu: "Egységes felületen jelenti a hibákat bármelyik bekötött figyelőnek (Sentry, Honeybadger, stb.)", en: "Reports exceptions through one unified interface to any subscribed tracker (Sentry, Honeybadger, etc.)", zh: "通过统一抽象接口将异常与上下文上报给任意监控平台（如 Sentry）" }, { hu: "Kijavítja a szintaktikai hibákat", en: "Fixes syntax errors", zh: "修复语法错误" }, { hu: "Törli a logokat", en: "Deletes log files", zh: "删除日志文件" }],
      ans: 0,
      exp: { hu: "A `Rails.error` függetleníti az alkalmazáskódot az egyes hibanaplózó szolgáltatóktól.", en: "`Rails.error` decouples your app and gems from vendor-specific error trackers.", zh: "`Rails.error` 将业务代码与具体监控厂商解耦。" }
    }
  },
  {
    id: "sqlite-production", num: 36, track: "production", tier: "free",
    title: { hu: "SQLite Élesben (WAL Mód & Rails 8)", en: "SQLite in Production (WAL Mode & Rails 8)", zh: "生产级 SQLite（WAL 模式与 Rails 8）" },
    summary: { hu: "Hogyan teszi a Rails 8 a SQLite-ot éles-kész adatbázissá WAL naplózással, `busy_timeout`-tal és külön Solid DB-kkel.", en: "How Rails 8 makes SQLite production-ready with WAL mode, `busy_timeout`, and dedicated Solid databases.", zh: "Rails 8 如何通过 WAL 日志模式、`busy_timeout` 与独立 Solid 库让 SQLite 胜任生产环境。" },
    agenticNote: { hu: "Egyetlen szerveren futó AI ágens eszközöknek és mikro-SaaS-oknak a Rails 8 + SQLite WAL zéró hálózati késleltetést (0.1 ms lekérdezés!) ad.", en: "On single-node AI tools and micro-SaaS apps, Rails 8 + SQLite WAL delivers sub-millisecond reads with zero network hops.", zh: "单机部署的 AI 工具与微型 SaaS 使用 SQLite WAL 可实现零网络跳数的亚毫秒级查询。" },
    code: `# config/database.yml (Rails 8 production defaults)\n# pragma journal_mode = WAL\n# pragma busy_timeout = 5000\n# pragma synchronous = NORMAL\nputs "SQLite WAL enabled: concurrent reads + safe writes!"`,
    steps: [
      { line: 1, state: [{ k: "journal_mode", v: "WAL (Write-Ahead Log)" }], out: [], explain: { hu: "A WAL mód lehetővé teszi, hogy olvasók és egy író egyidejűleg dolgozzanak blokkolás nélkül.", en: "WAL mode lets concurrent readers query while a writer commits without blocking.", zh: "WAL 模式支持读写并发，读操作不再被写入阻塞。" } },
      { line: 2, state: [{ k: "busy_timeout", v: "5000ms" }], out: ["SQLite WAL enabled: concurrent reads + safe writes!"], explain: { hu: "A Rails 8 alapból beállítja a 5 másodperces `busy_timeout`-ot és külön fájlba teszi a `queue`, `cache`, `cable` DB-ket.", en: "Rails 8 sets `busy_timeout: 5000` and splits primary, queue, cache, and cable into separate SQLite files.", zh: "Rails 8 默认配置 5 秒锁等待超时，并将主库、队列、缓存与通道拆分为独立 SQLite 文件。" } }
    ],
    quiz: {
      q: { hu: "Miért osztja a Rails 8 külön SQLite fájlokra a fő DB-t, a Solid Queue-t és a Solid Cache-t?", en: "Why does Rails 8 split primary, Solid Queue, and Solid Cache into separate SQLite files?", zh: "为什么 Rails 8 将主库、Solid Queue 与 Solid Cache 拆分为独立 SQLite 文件？" },
      opts: [{ hu: "Mert minden SQLite fájlnak saját írási zárja van, így a háttérsor nem lassítja a fő adatbázis írásait", en: "Each SQLite file gets its own write lock, preventing queue/cache churn from contending with primary writes", zh: "每个 SQLite 文件拥有独立写锁，避免队列与缓存写入阻塞主业务库" }, { hu: "Mert egy fájl max 1 MB lehet", en: "Files are limited to 1 MB", zh: "单文件限制 1MB" }, { hu: "Csak Windows miatt", en: "Windows compatibility only", zh: "仅为了兼容 Windows" }],
      ans: 0,
      exp: { hu: "Külön SQLite adatbázisokkal a write lock verseny gyakorlatilag eltűnik kis- és közepes terhelésnél.", en: "Separate SQLite files give each subsystem independent write throughput.", zh: "拆库隔离写锁，大幅提升单机并发吞吐能力。" }
    }
  },
  // === TRACK 5: AI SDKs & STREAMING IN RUBY (37–39) ===
  {
    id: "anthropic-ruby-sdk", num: 37, track: "llm", tier: "free",
    title: { hu: "Anthropic Ruby SDK (Claude API)", en: "Anthropic Ruby SDK (Claude API)", zh: "Anthropic Ruby SDK（Claude 接口）" },
    summary: { hu: "Claude hívása hivatalos Ruby SDK-val, `Rails.application.credentials` titokkezeléssel és token-követéssel.", en: "Call Claude from Ruby with `Rails.application.credentials`, typed message arrays, and token accounting.", zh: "在 Ruby 中调用 Claude API，配合加密凭据管理与精准 Token 计量。" },
    agenticNote: { hu: "Mindig `Rails.application.credentials.dig(:anthropic, :api_key)` segítségével olvasd az API kulcsot — sosem hardcode-olva!", en: "Always pull secrets from `Rails.application.credentials`—never commit API keys to Git.", zh: "始终从加密凭据读取 API Key，绝不硬编码提交至代码仓库。" },
    code: `# client = Anthropic::Client.new(api_key: Rails.application.credentials.anthropic_key)\nreq = { model: "claude-sonnet-4-20250514", max_tokens: 512,\n        messages: [{ role: "user", content: "Explain Rails N+1 in 1 sentence." }] }\nputs "Claude request ready: model=#{req[:model]} max=#{req[:max_tokens]}"`,
    steps: [
      { line: 0, state: [{ k: "secret", v: "Rails.application.credentials" }], out: [], explain: { hu: "A Rails titkosított credentials tára biztonságosan kezeli az Anthropic kulcsot.", en: "Encrypted Rails credentials keep your Anthropic API key out of source control.", zh: "Rails 加密凭据安全托管密钥，不暴露明文。" } },
      { line: 3, state: [{ k: "max_tokens", v: "512" }], out: ["Claude request ready: model=claude-sonnet-4-20250514 max=512"], explain: { hu: "Az explicit `max_tokens` korlátozza a kimeneti költséget minden kérésnél.", en: "Setting explicit `max_tokens` caps per-turn output cost deterministically.", zh: "显式设置 `max_tokens` 可确定性控制单次调用输出成本。" } }
    ],
    quiz: {
      q: { hu: "Hol érdemes tárolni az Anthropic / OpenAI API kulcsokat egy Rails 8 projektben?", en: "Where should you store Anthropic / OpenAI API keys in Rails 8?", zh: "在 Rails 8 项目中，Anthropic / OpenAI API 密钥应存放在哪里？" },
      opts: [{ hu: "`Rails.application.credentials` vagy környezeti változók (`ENV.fetch`) útján", en: "In encrypted `Rails.application.credentials` or environment variables (`ENV.fetch`)", zh: "加密的 `Rails.application.credentials` 或环境变量（`ENV.fetch`）" }, { hu: "A `public/keys.js` fájlban", en: "Inside `public/keys.js`", zh: "写在 `public/keys.js` 里" }, { hu: "A `README.md`-ben", en: "Inside `README.md`", zh: "写在 `README.md` 里" }],
      ans: 0,
      exp: { hu: "A kulcsokat sosem szabad a böngészőbe vagy nyilvános Git repóba tenni.", en: "Never expose provider keys in client JavaScript or committed plaintext files.", zh: "绝不可将模型密钥暴露给浏览器前端或提交明文到 Git。" }
    }
  },
  {
    id: "openai-rubyllm-streaming", num: 38, track: "llm", tier: "free",
    title: { hu: "OpenAI / RubyLLM Streaming Turbo Streams-be", en: "OpenAI / RubyLLM Streaming into Turbo Streams", zh: "OpenAI / RubyLLM 流式推送至 Turbo Streams" },
    summary: { hu: "Valós idejű token-streaming háttérfeladatból közvetlenül a böngésző DOM-jába JavaScript WebSocket kód nélkül.", en: "Stream live LLM chunks from a Solid Queue job straight into the browser via Turbo Streams.", zh: "从 Solid Queue 后台任务直接将大模型流式片段实时推送到浏览器，零手写前端流代码。" },
    agenticNote: { hu: "A `RubyLLM` + `Turbo::StreamsChannel.broadcast_append_to` kombinációval 15 sor Ruby-ból élő ChatGPT-szintű streaming felület épül!", en: "`RubyLLM` + `broadcast_append_to` gives you live token streaming in ~15 lines of pure Ruby.", zh: "仅需十几行 Ruby 代码，`RubyLLM` 配合 `broadcast_append_to` 即可实现丝滑打字机流。" },
    code: `chunks = ["Rails 8 ", "streams ", "AI tokens ", "live!"]\nchunks.each do |chunk|\n  # Turbo::StreamsChannel.broadcast_append_to(chat, target: "reply", html: chunk)\n  print chunk\nend\nputs ""`,
    steps: [
      { line: 0, state: [{ k: "chunks", v: "4 streamed deltas" }], out: [], explain: { hu: "Az LLM API apró szövegrészletekben (delta chunks) küldi vissza a választ.", en: "Streaming APIs emit incremental text deltas as tokens are generated.", zh: "流式接口按生成的 Token 增量返回文本片段。" } },
      { line: 3, state: [{ k: "target", v: "#reply (Turbo Stream)" }], out: ["Rails 8 streams AI tokens live!"], explain: { hu: "Minden beérkező darabka azonnal megjelenik a felhasználónál, radikálisan csökkentve az érzékelt késleltetést (TTFT).", en: "Each chunk broadcasts immediately to `#reply`, slashing perceived time-to-first-token.", zh: "每个片段即时广播到页面 `#reply` 容器，大幅降低首字等待感知延迟。" } }
    ],
    quiz: {
      q: { hu: "Mi a fő UX előnye az LLM válaszok Turbo Streams-en keresztüli streamelésének?", en: "What is the main UX advantage of streaming LLM responses via Turbo Streams?", zh: "通过 Turbo Streams 流式传输大模型响应的核心体验优势是什么？" },
      opts: [{ hu: "A felhasználó már 300 ms után látja az első szavakat ahelyett, hogy 15 másodpercig üres spinnerre várna", en: "Users see the first tokens in ~300ms instead of staring at a spinner for 15 seconds", zh: "用户约 300 毫秒即可看到首字输出，无需干等 15 秒加载动画" }, { hu: "Kevesebb tokent számláz az API", en: "API charges zero tokens", zh: "API 免收 Token 费用" }, { hu: "Kikapcsolja a TLS-t", en: "Disables TLS", zh: "关闭 TLS" }],
      ans: 0,
      exp: { hu: "A streaming csökkenti a Time-To-First-Token időt és elkerüli a HTTP proxy timeoutokat is.", en: "Streaming improves perceived responsiveness and prevents reverse-proxy timeouts.", zh: "流式输出显著提升响应体感，同时规避反向代理超时。" }
    }
  },
  {
    id: "structured-json-tools", num: 39, track: "llm", tier: "free",
    title: { hu: "Strukturált JSON Tool Sémák Rubyban", en: "Structured JSON Tool Schemas in Ruby", zh: "Ruby 中的结构化 JSON 工具 Schema" },
    summary: { hu: "Szigorú JSON Schema definíciók `additionalProperties: false` szabállyal, hogy a modell ne hallucináljon mezőket.", en: "Define strict JSON Schemas (`additionalProperties: false`) so LLMs emit valid, parseable tool calls.", zh: "用严格的 JSON Schema（`additionalProperties: false`）约束大模型输出合法工具调用。" },
    agenticNote: { hu: "A Ruby Hash-ekből egyenesen generált `strict: true` JSON Schema szavatolja a megbízható eszközhívásokat.", en: "Ruby Hashes map 1-to-1 onto JSON Schema tool definitions enforced by Claude and OpenAI.", zh: "Ruby 哈希可直接映射为 Claude 和 OpenAI 支持的严格 JSON Schema 工具定义。" },
    code: `TOOL_SCHEMA = {\n  name: "warmest_station",\n  input_schema: {\n    type: "object",\n    properties: { region: { type: "string" } },\n    required: ["region"],\n    additionalProperties: false\n  }\n}\nputs "Tool schema ready: #{TOOL_SCHEMA[:name]}"`,
    steps: [
      { line: 5, state: [{ k: "required", v: "[\"region\"]" }], out: [], explain: { hu: "A `required` és `additionalProperties: false` kizárja a hiányzó vagy kitalált kulcsokat.", en: "`required` + `additionalProperties: false` locks down the exact contract the model must obey.", zh: "`required` 配合 `additionalProperties: false` 严格锁定模型参数契约。" } },
      { line: 9, state: [{ k: "tool", v: "warmest_station" }], out: ["Tool schema ready: warmest_station"], explain: { hu: "A validált JSON argumentumok biztonságosan átadhatók az Active Record scope-nak.", en: "Validated arguments pass cleanly straight into your Active Record service.", zh: "校验通过的参数可直接安全传入 Active Record 服务层。" } }
    ],
    quiz: {
      q: { hu: "Mit akadályoz meg az `additionalProperties: false` egy AI Tool JSON sémában?", en: "What does `additionalProperties: false` block in an AI Tool JSON Schema?", zh: "AI 工具 JSON Schema 中的 `additionalProperties: false` 用于阻止什么？" },
      opts: [{ hu: "Megtiltja, hogy az LLM nem deklarált (hallucinált) extra mezőket küldjön", en: "Prevents the LLM from passing undeclared (hallucinated) extra keys", zh: "禁止大模型传入未声明的幻觉多余字段" }, { hu: "Letiltja a string mezőket", en: "Disables string fields", zh: "禁用字符串字段" }, { hu: "Törli a választ", en: "Deletes the response", zh: "删除响应" }],
      ans: 0,
      exp: { hu: "A szigorú sémák párosítva a Ruby `Hash#fetch`-csel garantálják a kiszámítható ágens viselkedést.", en: "Strict schemas paired with Ruby `fetch` make agent tool boundaries rock solid.", zh: "严格 Schema 搭配 Ruby `fetch` 让智能体工具边界坚如磐石。" }
    }
  },
  // === TRACK 4 CAPSTONE: 6-PART WEATHER REPORT ACTIVERECORD CAPSTONE (40–45) ===
  {
    id: "weather-arrays-ranges", num: 40, track: "production", tier: "free",
    title: { hu: "Időjárás 1/6: Tömbök és Tartományok (`Range`)", en: "Weather 1/6: Arrays & Ranges", zh: "气象站 1/6：数组与范围（Range）" },
    summary: { hu: "Mérési ablakok szeletelése Ruby tartományokkal (`1..2`, `1...3`) és fagyhatár-tartomány (`-40..0`) vizsgálata.", en: "Slice sensor windows with Ruby ranges (`1..2`, `1...3`) and classify freezing bands with `cover?`.", zh: "用 Ruby 范围（`..` 与 `...`）切片传感器窗口并用 `cover?` 判断冰冻区间。" },
    agenticNote: { hu: "A Ruby `Range` (pl. `1.day.ago..Time.current`) közvetlenül SQL `BETWEEN` lekérdezéssé fordul Active Recordban!", en: "Ruby `Range` objects (`1.day.ago..Time.current`) translate straight into indexed SQL `BETWEEN` queries in Active Record!", zh: "Ruby `Range` 在 Active Record 中可直接编译为走索引的 SQL `BETWEEN` 查询！" },
    code: `temps = [-7, -2, 0, 14]\nmid_window = temps[1..2]\nfreezing = (-50..0)\nputs "window=#{mid_window.inspect} zero_freezes=#{freezing.cover?(0)}"`,
    steps: [
      { line: 1, state: [{ k: "mid_window", v: "[-2, 0]" }], out: [], explain: { hu: "A kétpontos `1..2` zárt tartomány: az 1-es ÉS 2-es indexet is tartalmazza (`[-2, 0]`).", en: "Two dots `1..2` is inclusive on both ends → `[-2, 0]`.", zh: "两点 `1..2` 为闭区间，同时包含索引 1 与 2。" } },
      { line: 3, state: [{ k: "freezing.cover?(0)", v: "true" }], out: ["window=[-2, 0] zero_freezes=true"], explain: { hu: "A `cover?` O(1) időben ellenőrzi, hogy a `0°C` a fagyási tartományba esik-e.", en: "`cover?` checks in O(1) time that `0°C` falls inside the freezing band.", zh: "`cover?` 以 O(1) 复杂度确认 `0°C` 处于冰点区间。" } }
    ],
    quiz: {
      q: { hu: "Mi a különbség az `1..3` és az `1...3` tartomány között Rubyban?", en: "What is the difference between `1..3` and `1...3` in Ruby?", zh: "Ruby 中 `1..3` 与 `1...3` 有什么区别？" },
      opts: [{ hu: "`1..3` tartalmazza a 3-at (`[1,2,3]`), míg `1...3` kizárja a felső határt (`[1,2]`)", en: "`1..3` includes 3 (`[1,2,3]`), while `1...3` excludes 3 (`[1,2]`)", zh: "`1..3` 包含 3（`[1,2,3]`），`1...3` 不包含上界 3（`[1,2]`）" }, { hu: "Fordítva", en: "The opposite", zh: "正好相反" }, { hu: "Nincs különbség", en: "No difference", zh: "没有区别" }],
      ans: 0,
      exp: { hu: "Emlékeztető: három pont = kizárja a végét (`...` ellöki a felső határt).", en: "Mnemonic: three dots `...` exclude the end value.", zh: "记忆口诀：三个点把右边界推开（左闭右开）。" }
    }
  },
  {
    id: "weather-data-define", num: 41, track: "production", tier: "free",
    title: { hu: "Időjárás 2/6: `Data.define` Érték-struktúrák", en: "Weather 2/6: `Data.define` Value Structs", zh: "气象站 2/6：`Data.define` 不可变值结构体" },
    summary: { hu: "Modellezzük a szenzorméréseket megváltoztathatatlan, fagyasztott Ruby 3.2+ `Data.define` objektumként.", en: "Model sensor readings as immutable, frozen Ruby 3.2+ `Data.define` value objects.", zh: "使用 Ruby 3.2+ 不可变 `Data.define` 值对象建模气象站点读数。" },
    agenticNote: { hu: "A `Data.define` beépített érték-egyenlőséget (`==`) és pattern matchinget ad — tökéletes tiszta domain-réteghez.", en: "`Data.define` gives you value equality, immutability, and `case/in` pattern matching for zero-bug domain models.", zh: "`Data.define` 自带值相等、不可变性与模式匹配，打造零副作用领域层。" },
    code: `StationReading = Data.define(:name, :temp_c) do\n  def online? = !temp_c.nil?\nend\n\nhill = StationReading.new(name: "Hill", temp_c: 0)\nputs "#{hill.name}: online=#{hill.online?} frozen=#{hill.frozen?}"`,
    steps: [
      { line: 0, state: [{ k: "Data class", v: "StationReading(:name, :temp_c)" }], out: [], explain: { hu: "A `Data.define` automatikusan fagyasztott (`frozen? == true`) és kulcsszavas konstruktorú osztályt hoz létre.", en: "`Data.define` creates an immutable value class with keyword arguments and `.with(...)` copying.", zh: "`Data.define` 自动生成支持关键字参数的不可变值类。" } },
      { line: 5, state: [{ k: "hill.online?", v: "true (0°C is online!)" }], out: ["Hill: online=true frozen=true"], explain: { hu: "Figyeld meg: `0°C` esetén `online?` értéke `true`!", en: "Notice that at `0°C`, `online?` is unmistakably `true`!", zh: "注意：`0°C` 时 `online?` 明确为 `true`！" } }
    ],
    quiz: {
      q: { hu: "Miért előnyös a `Data.define` a régi `Struct.new`-val szemben érték-objektumoknál?", en: "Why prefer `Data.define` over `Struct.new` for value objects in Ruby 3.2+?", zh: "在 Ruby 3.2+ 中，为什么值对象更推荐使用 `Data.define` 而非旧版 `Struct.new`？" },
      opts: [{ hu: "Alapértelmezés szerint megváltoztathatatlan (`frozen`), így kizárja a véletlen mellékhatásokat", en: "Instances are frozen (immutable) by default, preventing accidental state mutation", zh: "实例默认冻结不可变，杜绝意外状态篡改" }, { hu: "Nem fogad mezőneveket", en: "Takes no field names", zh: "不需要字段名" }, { hu: "Csak számokat tárol", en: "Stores numbers only", zh: "仅存数字" }],
      ans: 0,
      exp: { hu: "A `Data.define` a modern Ruby érték-típusa: módosítás helyett új másolatot készít `.with(temp_c: 5)`-tel.", en: "`Data.define` favors immutable copies via `.with(...)` over in-place mutation.", zh: "`Data.define` 倡导通过 `.with(...)` 生成新副本而非原地修改。" }
    }
  },
  {
    id: "weather-nil-vs-zero", num: 42, track: "production", tier: "free",
    title: { hu: "Időjárás 3/6: Hiányzó érték (`nil` vs `0°C`) & `.compact`", en: "Weather 3/6: Missing Values (`nil` vs `0°C`) & `.compact`", zh: "气象站 3/6：缺失值（`nil` 对比 `0°C`）与 `.compact`" },
    summary: { hu: "A fagyhullám-csapda megoldása Rubyban: miért rontja el a `nil.to_i`, és hogyan véd a `.compact` / `reject(&:nil?)`.", en: "Solve the cold-snap bug in Ruby: why `nil.to_i` lies and how `.compact` keeps `0°C` intact.", zh: "攻克寒潮经典 Bug：为什么 `nil.to_i` 会撒谎，以及 `.compact` 如何保真 `0°C`。" },
    agenticNote: { hu: "Soha ne engedd, hogy az LLM `|| 0`-val vagy `.to_i`-vel helyettesítse a hiányzó szenzoradatokat — mindig tartsd meg a `nil`-t!", en: "Never let an agent replace missing metrics with `|| 0` or `.to_i`—preserve `nil` until explicit filtering.", zh: "绝不要让智能体用 `|| 0` 或 `.to_i` 填补缺失传感器读数，必须保留 `nil` 并显式过滤。" },
    code: `raw = { hill: -7, park: -2, lake: nil }\nbuggy = raw.max_by { |_k, v| v.to_i }\nsafe  = raw.compact.max_by { |_k, v| v }\nputs "buggy=#{buggy.inspect} | safe=#{safe.inspect}"`,
    steps: [
      { line: 1, state: [{ k: "buggy", v: "[:lake, nil] (WRONG!)" }], out: [], explain: { hu: "A `nil.to_i` `0`-vá változtatta a kikapcsolt tópartot, így tévesen megverte a `-2°C`-os parkot!", en: "`nil.to_i` turned the offline lake into `0`, falsely beating `-2°C` in the park!", zh: "`nil.to_i` 把离线的湖畔站变成 `0`，错误击败了 `-2°C` 的公园站！" } },
      { line: 2, state: [{ k: "safe", v: "[:park, -2] (CORRECT!)" }], out: ["buggy=[:lake, nil] | safe=[:park, -2]"], explain: { hu: "A `Hash#compact` eltávolítja a `nil` értékű kulcsokat, de érintetlenül hagyja a `0°C`-t és a negatív számokat!", en: "`Hash#compact` strips `nil` values while preserving `0°C` and negative temperatures!", zh: "`Hash#compact` 精准剔除 `nil`，同时完整保留 `0°C` 与零下温度！" } }
    ],
    quiz: {
      q: { hu: "Mit ad vissza `{ hill: 0, park: -4, lake: nil }.compact` Rubyban?", en: "What does `{ hill: 0, park: -4, lake: nil }.compact` return in Ruby?", zh: "`{ hill: 0, park: -4, lake: nil }.compact` 在 Ruby 中返回什么？" },
      opts: [{ hu: "`{ hill: 0, park: -4 }`", en: "`{ hill: 0, park: -4 }`", zh: "`{ hill: 0, park: -4 }`" }, { hu: "`{ park: -4 }`", en: "`{ park: -4 }`", zh: "`{ park: -4 }`" }, { hu: "`{}`", en: "`{}`", zh: "`{}`" }],
      ans: 0,
      exp: { hu: "A `.compact` kizárólag a `nil` értékeket távolítja el — a `0` megmarad!", en: "`.compact` removes ONLY `nil` values—`0` is preserved faithfully.", zh: "`.compact` 仅移除 `nil`，真实零度 `0` 完好保留。" }
    }
  },
  {
    id: "weather-model-scopes", num: 43, track: "production", tier: "free",
    title: { hu: "Időjárás 4/6: Active Record Modell Metódusok és Scope-ok", en: "Weather 4/6: Model Methods & Active Record Scopes", zh: "气象站 4/6：模型方法与 Active Record 作用域" },
    summary: { hu: "Írjuk át a tiszta Ruby logikát SQL-kompatibilis `Reading.online` és `warmest_first` Active Record scope-okra.", en: "Translate the clean Ruby logic into SQL-backed `Reading.online` and `warmest_first` scopes.", zh: "将纯 Ruby 过滤逻辑升级为数据库层 `Reading.online` 与 `warmest_first` 作用域。" },
    agenticNote: { hu: "Az Active Record scope-ok az adatbázisban szűrnek és rendeznek, így millió soros mérési táblánál sem töltik tele a memóriát.", en: "Pushing filtering and ordering into Active Record scopes avoids loading millions of rows into Ruby memory.", zh: "将过滤与排序下推至数据库作用域，百万级气象数据也不会撑爆 Ruby 内存。" },
    code: `class Reading < ApplicationRecord\n  scope :online,        -> { where.not(temp_c: nil) }\n  scope :warmest_first, -> { order(temp_c: :desc, station_name: :asc) }\n  def self.warmest = online.warmest_first.first\nend\nputs "SQL: SELECT * FROM readings WHERE temp_c IS NOT NULL ORDER BY temp_c DESC LIMIT 1"`,
    steps: [
      { line: 1, state: [{ k: "SQL WHERE", v: "temp_c IS NOT NULL" }], out: [], explain: { hu: "A `where.not(temp_c: nil)` generálja a szabványos SQL `IS NOT NULL` feltételt.", en: "`where.not(temp_c: nil)` emits standard SQL `IS NOT NULL`.", zh: "`where.not(temp_c: nil)` 生成标准 SQL `IS NOT NULL` 条件。" } },
      { line: 3, state: [{ k: "warmest", v: "Reading or nil" }], out: ["SQL: SELECT * FROM readings WHERE temp_c IS NOT NULL ORDER BY temp_c DESC LIMIT 1"], explain: { hu: "Teljes áramszünet (minden `NULL`) esetén `.first` tisztán `nil`-t ad vissza kivétel nélkül!", en: "On total outage (all `NULL`), `.first` cleanly returns `nil` with zero crashes.", zh: "全部离线时 `.first` 优雅返回 `nil`，绝不崩溃。" } }
    ],
    quiz: {
      q: { hu: "Mit ad vissza `Reading.online.warmest_first.first`, ha minden állomás offline (`temp_c: nil`)?", en: "What does `Reading.online.warmest_first.first` return when every sensor is offline (`temp_c: nil`)?", zh: "当所有站点均离线（`temp_c: nil`）时，`Reading.online.warmest_first.first` 返回什么？" },
      opts: [{ hu: "`nil` (biztonságosan, kivétel nélkül)", en: "`nil` (safely, without raising)", zh: "`nil`（安全返回，不抛异常）" }, { hu: "`0`", en: "`0`", zh: "`0`" }, { hu: "`ActiveRecord::RecordNotFound`", en: "`ActiveRecord::RecordNotFound`", zh: "`ActiveRecord::RecordNotFound`" }],
      ans: 0,
      exp: { hu: "A `.first` `nil`-t ad üres eredményhalmaznál (szemben a `.first!`-tel, ami kivételt dob).", en: "`.first` returns `nil` on empty relations, while `.first!` raises `RecordNotFound`.", zh: "`.first` 在空结果时返回 `nil`，而 `.first!` 会抛出异常。" }
    }
  },
  {
    id: "weather-sort-by-ties", num: 44, track: "production", tier: "free",
    title: { hu: "Időjárás 5/6: `.sort_by` és Determinisztikus Döntetlen-feloldás", en: "Weather 5/6: `.sort_by` & Deterministic Tie-Breaking", zh: "气象站 5/6：`.sort_by` 与确定性平局决胜" },
    summary: { hu: "Két állomás egyaránt `18°C`? Használj többkulcsos rendezést (`[-temp_c, name]`) a 100%-ban megismételhető sorrendért!", en: "Two stations tied at `18°C`? Use tuple keys (`[-temp_c, name]`) for 100% deterministic ordering!", zh: "两站同为 `18°C`？用复合排序键 `[-temp_c, name]` 实现百分百确定性排名！" },
    agenticNote: { hu: "A determinisztikus rendezés elengedhetetlen az AI értékelésekhez (evals) és a megismételhető Minitest snapshotokhoz.", en: "Deterministic tie-breaking prevents flaky Minitest runs and unstable LLM evaluation rankings.", zh: "确定性平局排序可彻底消除脆弱测试与不稳定的大模型评测排名。" },
    code: `stations = [\n  { name: "Park", temp_c: 18 },\n  { name: "Hill", temp_c: 18 },\n  { name: "Lake", temp_c: 12 }\n]\nranked = stations.sort_by { |s| [-s[:temp_c], s[:name]] }\nputs ranked.map { |s| "#{s[:name]}=#{s[:temp_c]}C" }.join(" > ")`,
    steps: [
      { line: 5, state: [{ k: "sort key", v: "[-temp_c, name]" }], out: [], explain: { hu: "A `-s[:temp_c]` csökkenő hőmérsékletet ad, egyenlőségnél pedig a `s[:name]` ábécé-sorrend dönt (`Hill` < `Park`).", en: "`-temp_c` sorts warmest first, and `name` breaks ties alphabetically (`Hill` before `Park`).", zh: "`-temp_c` 实现温度降序，平局时由站点名称按字母顺序决定先后。" } },
      { line: 6, state: [{ k: "winner", v: "Hill=18C" }], out: ["Hill=18C > Park=18C > Lake=12C"], explain: { hu: "Akármilyen sorrendben érkeznek a mérések a hálózatról, a rangsor mindig pontosan azonos marad.", en: "Regardless of network arrival order, the output ranking is 100% deterministic.", zh: "无论网络数据包到达顺序如何，最终排名永远一致。" } }
    ],
    quiz: {
      q: { hu: "Mit ér el a `sort_by { |s| [-s[:temp_c], s[:name]] }` kifejezés?", en: "What ordering does `sort_by { |s| [-s[:temp_c], s[:name]] }` produce?", zh: "`sort_by { |s| [-s[:temp_c], s[:name]] }` 产生什么排序结果？" },
      opts: [{ hu: "Legmelegebbtől leghidegebbig, döntetlennél név szerint A–Z sorrendben", en: "Warmest to coldest, breaking ties alphabetically by name A–Z", zh: "按温度从高到低，平局按名称 A–Z 升序" }, { hu: "Leghidegebbtől legmelegebbig", en: "Coldest to warmest", zh: "从冷到热" }, { hu: "Véletlen sorrendet", en: "Random order", zh: "随机顺序" }],
      ans: 0,
      exp: { hu: "A negált szám csökkenő sorrendet ad, a második tömbelem pedig stabil másodlagos kulcs.", en: "Negating the numeric score sorts descending while the second tuple element breaks ties cleanly.", zh: "取负实现降序，元组第二项作为确定性次级排序键。" }
    }
  },
  {
    id: "weather-report", num: 45, track: "production", tier: "free",
    title: { hu: "Időjárás 6/6: Teljes Rails Időjárás-jelentés Záróprojekt", en: "Weather 6/6: Build the Rails Weather Report", zh: "气象站 6/6：构建完整 Rails 气象报告" },
    summary: { hu: "Összerakjuk mind a 6 részt: `Data.define`, `nil`-biztos `.compact`, determinisztikus `.sort_by` és teljes áramszünet-kezelés.", en: "Bring all 6 parts together: `Data.define`, `nil`-safe filtering, deterministic tie-breaking, and outage handling.", zh: "融会贯通前 5 节：`Data.define`、空值过滤、确定性平局决胜与全站离线容错。" },
    agenticNote: { hu: "Próbáld ki ezt élőben a Játékterem **Weather Desk `nil` vs `0°C` Szimulátorában** különböző csúszka-állásokkal!", en: "Test every edge case live in the Arcade **Weather Desk `nil` vs `0°C` Simulator** below!", zh: "立即在下方互动实验场的 **Weather Desk 模拟器** 中拖动滑块测试所有极端场景！" },
    code: `Reading = Data.define(:station, :temp_c)\ndef warmest(readings)\n  readings.reject { |r| r.temp_c.nil? }\n          .min_by { |r| [-r.temp_c, r.station] }\nend\n\nreport = [Reading.new("Hill", -7), Reading.new("Park", -2), Reading.new("Lake", nil)]\nwinner = warmest(report)\nputs winner ? "Warmest: #{winner.station} (#{winner.temp_c}°C)" : "No online stations"`,
    steps: [
      { line: 2, state: [{ k: "online", v: "[Hill(-7), Park(-2)]" }], out: [], explain: { hu: "A `reject { |r| r.temp_c.nil? }` kiszűri az offline `Lake`-et, de megőrzi a `0°C` és negatív méréseket.", en: "`reject { |r| r.temp_c.nil? }` drops offline `Lake` while preserving `0°C` and sub-zero values.", zh: "`reject` 剔除离线的湖畔站，完整保留零度及零下有效读数。" } },
      { line: 3, state: [{ k: "winner", v: "Reading(Park, -2)" }], out: [], explain: { hu: "A `min_by { |r| [-r.temp_c, r.station] }` O(n) időben megtalálja a legmelegebbet és feloldja a döntetleneket.", en: "`min_by { |r| [-r.temp_c, r.station] }` picks the warmest in O(n) time with alphabetical tie-breaking.", zh: "`min_by` 以 O(n) 复杂度找出最暖站点并按名称决胜平局。" } },
      { line: 8, state: [{ k: "stdout", v: "Warmest: Park (-2°C)" }], out: ["Warmest: Park (-2°C)"], explain: { hu: "Az offline tópart nem verte meg a `-2°C`-os parkot — a Weather Report élesre kész!", en: "The offline lake never beats `-2°C` in the park—your Rails Weather Report is production-proof!", zh: "离线站点绝不会误胜 `-2°C` 的公园站——气象报告大功告成！" } }
    ],
    quiz: {
      q: { hu: "Mi történik a `warmest(report)` függvénnyel, ha az összes állomás `temp_c: nil`?", en: "What does `warmest(report)` return if every station has `temp_c: nil`?", zh: "若全部站点的 `temp_c` 均为 `nil`，`warmest(report)` 返回什么？" },
      opts: [{ hu: "`nil`, így a ternáris ág biztonságosan kiírja: `No online stations`", en: "`nil`, so the ternary safely prints `No online stations`", zh: "返回 `nil`，三元分支安全输出 `No online stations`" }, { hu: "`0°C`", en: "`0°C`", zh: "`0°C`" }, { hu: "Kivételt dob", en: "Raises an error", zh: "抛出异常" }],
      ans: 0,
      exp: { hu: "Az üres tömbön hívott `.min_by` tisztán `nil`-t ad vissza Rubyban.", en: "Calling `.min_by` on an empty Array cleanly returns `nil` in Ruby.", zh: "空数组调用 `.min_by` 会优雅返回 `nil`。" }
    }
  },
  // === TRACK 6: AGENTIC RAILS SYSTEMS (46–51, NEW) ===
  {
    id: "react-agent-loop", num: 46, track: "agentic", tier: "free",
    title: { hu: "ReAct & Tool-Calling Ágens Ciklus Rubyban", en: "ReAct & Tool-Calling Agent Loop in Ruby", zh: "Ruby 中的 ReAct 与工具调用智能体循环" },
    summary: { hu: "Építs korlátozott lépésszámú (`MAX_STEPS`) Reason → Act → Observe ciklust tiszta Ruby eszköz-regiszterrel.", en: "Build a bounded (`MAX_STEPS`) Reason → Act → Observe loop with an explicit Ruby tool registry.", zh: "用显式 Ruby 工具注册表构建带步数上限（`MAX_STEPS`）的推理-行动-观察闭环。" },
    agenticNote: { hu: "Ez minden autonóm Rails ágens motorja: szigorú lépéskorlát, fehérlistázott eszközök és strukturált megfigyelések.", en: "This bounded loop powers every autonomous Rails agent: capped turns, allowlisted tools, and structured observations.", zh: "这是所有自主 Rails 智能体的核心引擎：有界步数、白名单工具与结构化观测。" },
    code: `TOOLS = { "station_count" => ->(_args) { { count: 3 } } }\nMAX_STEPS = 4\n\nstep = 1\ntool_name = "station_count"\nobs = TOOLS.fetch(tool_name).call({})\nputs "Step #{step}/#{MAX_STEPS} -> #{obs.inspect}"`,
    steps: [
      { line: 0, state: [{ k: "TOOLS", v: "Allowlist { station_count }" }], out: [], explain: { hu: "A `TOOLS` Hash explicit fehérlistát alkot — a modell nem hívhat tetszőleges Ruby metódust (`send` tiltva!).", en: "`TOOLS` is an explicit allowlist—the LLM can never invoke arbitrary Ruby methods via `send`.", zh: "`TOOLS` 哈希充当显式白名单，严禁将模型输出直接传给 `public_send`。" } },
      { line: 5, state: [{ k: "obs", v: "{ count: 3 }" }], out: [], explain: { hu: "A `.fetch(tool_name)` ismeretlen eszköz esetén azonnal `KeyError`-t dob, a biztonságos lambda pedig eredményt ad.", en: "`.fetch` rejects hallucinated tool names immediately before executing the lambda.", zh: "`.fetch` 立即拦截幻觉工具名，仅放行已注册的确定性 Lambda。" } },
      { line: 6, state: [{ k: "loop", v: "Step 1 / 4" }], out: ["Step 1/4 -> {:count=>3}"], explain: { hu: "A megfigyelés visszakerül az üzenetlistába, amíg az ágens végleges választ nem ad vagy el nem éri a `MAX_STEPS`-t.", en: "The observation appends back to conversation state until a final answer or `MAX_STEPS`.", zh: "观测结果写回对话历史，直到产出最终答案或触及步数上限。" } }
    ],
    quiz: {
      q: { hu: "Miért veszélyes `Object#public_send(llm_tool_name)`-et használni egy explicit `TOOLS` Hash helyett?", en: "Why is `public_send(llm_tool_name)` dangerous compared to an explicit `TOOLS` Hash?", zh: "为什么使用 `public_send(llm_tool_name)` 比显式 `TOOLS` 白名单哈希危险？" },
      opts: [{ hu: "Prompt injection segítségével támadó tetszőleges metódust (pl. `destroy_all`, `system`) hívhatna meg", en: "Prompt injection could invoke dangerous methods like `system`, `eval`, or `destroy_all`", zh: "提示词注入可借此调用 `system`、`eval` 或 `destroy_all` 等高危方法" }, { hu: "Lassabb 1 ms-mal", en: "1ms slower", zh: "慢 1 毫秒" }, { hu: "Nem működik Ruby 3-ban", en: "Removed in Ruby 3", zh: "Ruby 3 已移除" }],
      ans: 0,
      exp: { hu: "Mindig explicit fehérlistás Hash-ből (`.fetch`) futtass ágens eszközöket!", en: "Always dispatch agent tools through an explicit allowlist Hash.", zh: "务必通过显式白名单哈希分发智能体工具。" }
    }
  },
  {
    id: "ruby-rails-mcp-server", num: 47, track: "agentic", tier: "free",
    title: { hu: "MCP Szerver Építése Ruby / Rails-ben", en: "Building an MCP Server in Ruby / Rails", zh: "用 Ruby / Rails 构建 MCP 服务器" },
    summary: { hu: "Exponáld a Rails modelledet szabványos Model Context Protocol (JSON-RPC 2.0) eszközként Antigravity és Claude számára.", en: "Expose your Rails models as standard Model Context Protocol (JSON-RPC 2.0) tools for Antigravity & Claude.", zh: "将 Rails 业务模型封装为标准 MCP JSON-RPC 2.0 工具，供 Antigravity 与 Claude 直接调用。" },
    agenticNote: { hu: "A teljes, másolható Rails 8 MCP szerver kódot megtalálod alább az **Ágens Stúdióban**!", en: "Grab the full copy-ready Rails 8 MCP dispatcher blueprint inside the **Agentic Studio** below!", zh: "可在下方 **智能体工坊** 一键复制完整的 Rails 8 MCP 服务器模板！" },
    code: `req = { "jsonrpc" => "2.0", "id" => 9, "method" => "tools/list" }\nres = case req["method"]\nwhen "tools/list"\n  { jsonrpc: "2.0", id: req["id"], result: { tools: [{ name: "warmest_station" }] } }\nend\nputs res.to_json`,
    steps: [
      { line: 0, state: [{ k: "method", v: "tools/list (id=9)" }], out: [], explain: { hu: "A kliens ágens MCP handshake után lekéri a Rails szerver által kínált eszközöket.", en: "After MCP initialization, the host agent discovers available Rails tools via `tools/list`.", zh: "握手完成后，宿主智能体通过 `tools/list` 发现 Rails 暴露的工具。" } },
      { line: 5, state: [{ k: "JSON-RPC", v: "id=9 matched" }], out: ["{\"jsonrpc\":\"2.0\",\"id\":9,\"result\":{\"tools\":[{\"name\":\"warmest_station\"}]}}"], explain: { hu: "A Rails kontroller vagy stdio bináris visszaadja a szabványos JSON-RPC 2.0 csomagot.", en: "Your Rails endpoint returns a standard JSON-RPC 2.0 envelope preserving `id: 9`.", zh: "Rails 端点原样携带 `id: 9` 返回标准 JSON-RPC 2.0 响应。" } }
    ],
    quiz: {
      q: { hu: "Melyik MCP metódussal kérdezi le egy kliens ágens a Rails szerver elérhető eszközeit?", en: "Which MCP JSON-RPC method lists available tools on your Rails server?", zh: "宿主智能体调用哪个 MCP 方法获取 Rails 服务器上的可用工具列表？" },
      opts: [{ hu: "`tools/list`", en: "`tools/list`", zh: "`tools/list`" }, { hu: "`db/migrate`", en: "`db/migrate`", zh: "`db/migrate`" }, { hu: "`rails/routes`", en: "`rails/routes`", zh: "`rails/routes`" }],
      ans: 0,
      exp: { hu: "Az MCP protokollban `tools/list` hirdeti az eszközöket, és `tools/call` hajtja végre őket.", en: "`tools/list` advertises tool schemas and `tools/call` invokes a chosen tool.", zh: "`tools/list` 声明工具清单，`tools/call` 执行具体工具。" }
    }
  },
  {
    id: "multi-agent-solid-queue", num: 48, track: "agentic", tier: "free",
    title: { hu: "Többágensű Solid Queue Orkestráció & Költségkeret", en: "Multi-Agent Solid Queue Orchestration & Budgets", zh: "多智能体 Solid Queue 编排与预算控制" },
    summary: { hu: "Planner, Coder és Verifier munkafolyamatok futtatása Solid Queue-ban `limits_concurrency`-vel és adatbázis-alapú token-budgettel.", en: "Orchestrate Planner, Coder, and Verifier jobs on Solid Queue with `limits_concurrency` and DB token budgets.", zh: "在 Solid Queue 上编排规划、编码与验证多智能体，结合并发限制与数据库 Token 预算。" },
    agenticNote: { hu: "A `with_lock` tranzakcióval frissített `tokens_used` biztosítja, hogy két párhuzamos worker sose lépje túl a fiók költségkeretét.", en: "Updating `tokens_used` inside `with_lock` guarantees concurrent workers never overshoot an account's budget.", zh: "在 `with_lock` 内扣减 `tokens_used`，确保并发智能体绝不超支。" },
    code: `budget = 2000; used = 650\ndef enqueue_next?(used, budget)\n  used < budget\nend\nputs "Next agent job allowed? #{enqueue_next?(used, budget)} (remaining=#{budget - used})"`,
    steps: [
      { line: 0, state: [{ k: "budget", v: "2000 tokens" }, { k: "used", v: "650 tokens" }], out: [], explain: { hu: "Minden ágens-futás (`AgentRun`) tárolja az elhasznált és engedélyezett tokeneket az adatbázisban.", en: "Each `AgentRun` record tracks cumulative `tokens_used` against `token_budget`.", zh: "每条 `AgentRun` 记录在数据库中持久化累计消耗与预算上限。" } },
      { line: 4, state: [{ k: "remaining", v: "1350 tokens" }], out: ["Next agent job allowed? true (remaining=1350)"], explain: { hu: "Csak akkor ütemezzük a következő Solid Queue lépést, ha van szabad keret — nulla elszabadult számla!", en: "The supervisor enqueues the next Solid Queue step only while budget remains.", zh: "仅在预算充足时入队下一步任务，杜绝账单失控。" } }
    ],
    quiz: {
      q: { hu: "Melyik Solid Queue beállítás akadályozza meg, hogy egy ügyfél 100 párhuzamos ágens-jobbal elárassza a munkaszálakat?", en: "Which Solid Queue feature prevents one tenant from flooding workers with 100 concurrent agent jobs?", zh: "Solid Queue 的哪项功能可防止单一租户同时发起 100 个智能体任务打满队列？" },
      opts: [{ hu: "`limits_concurrency to: 3, key: ->(run) { run.account_id }`", en: "`limits_concurrency to: 3, key: ->(run) { run.account_id }`", zh: "`limits_concurrency to: 3, key: ->(run) { run.account_id }`" }, { hu: "`skip_before_action`", en: "`skip_before_action`", zh: "`skip_before_action`" }, { hu: "`sleep 60`", en: "`sleep 60`", zh: "`sleep 60`" }],
      ans: 0,
      exp: { hu: "A `limits_concurrency` beépített Solid Queue szuperképesség per-tenant throttlinghoz!", en: "`limits_concurrency` provides native per-tenant concurrency caps right in Solid Queue.", zh: "`limits_concurrency` 原生提供按租户限流能力。" }
    }
  },
  {
    id: "test-driven-self-healing", num: 49, track: "agentic", tier: "free",
    title: { hu: "Teszt-vezérelt Önjavító Ágensek (`bin/rails test` + RuboCop)", en: "Test-Driven Self-Healing Agents (`bin/rails test` + RuboCop)", zh: "测试驱动自修复智能体（`bin/rails test` + RuboCop）" },
    summary: { hu: "Determinisztikus javítási hurok: Minitest + RuboCop + Brakeman kimenetek visszacsatolása az ágensnek.", en: "Build a deterministic repair loop feeding Minitest, RuboCop, and Brakeman output straight back to the agent.", zh: "构建确定性自修复闭环，将 Minitest、RuboCop 与 Brakeman 诊断回传智能体。" },
    agenticNote: { hu: "Három determinisztikus kapu (`bin/rails test`, `bin/rubocop`, `bin/brakeman`) biztosítja, hogy az AI-által írt Rails kód megfeleljen a senior szabványnak!", en: "Three deterministic gates—Minitest, RuboCop Omakase, and Brakeman—keep AI-authored Rails PRs production-grade.", zh: "测试、RuboCop 与 Brakeman 三道确定性门禁确保 AI 编写的 Rails 代码达到资深水准。" },
    code: `gates = [\n  { name: "bin/rails test", ok: true },\n  { name: "bin/rubocop", ok: true },\n  { name: "bin/brakeman", ok: true }\n]\nputs gates.all? { |g| g[:ok] } ? "PR VERIFIED GREEN" : "TRIGGER REPAIR LOOP"`,
    steps: [
      { line: 0, state: [{ k: "gates", v: "test + rubocop + brakeman" }], out: [], explain: { hu: "Mindhárom kapu fut minden kódmódosítás után.", en: "All three automated verification gates execute after every agent patch.", zh: "每次补丁后自动运行三道校验关卡。" } },
      { line: 5, state: [{ k: "verdict", v: "PR VERIFIED GREEN" }], out: ["PR VERIFIED GREEN"], explain: { hu: "Ha bármelyik piros, a hibaüzenet visszakerül a javító körbe (legfeljebb 3 iterációig).", en: "If any gate fails, only the failing output feeds back into the repair loop (max 3 rounds).", zh: "若任一关卡失败，则将精简错误日志回传修复（最多 3 轮）。" } }
    ],
    quiz: {
      q: { hu: "Mit ellenőriz a `bin/brakeman` egy Rails 8 projektben?", en: "What does `bin/brakeman` inspect in a Rails 8 repository?", zh: "`bin/brakeman` 在 Rails 8 仓库中负责检查什么？" },
      opts: [{ hu: "Statikus biztonsági réseket (SQLi, XSS, mass assignment, unsafe redirects)", en: "Static security vulnerabilities (SQLi, XSS, mass assignment, unsafe redirects)", zh: "静态安全漏洞（SQL 注入、XSS、批量赋值、不安全重定向等）" }, { hu: "CSS színeket", en: "CSS colors", zh: "CSS 颜色" }, { hu: "Adatbázis backup méretet", en: "Database backup size", zh: "数据库备份体积" }],
      ans: 0,
      exp: { hu: "A Rails 8 alapértelmezett CI-ben (`bin/ci`) szállítja a Brakeman biztonsági elemzőt!", en: "Rails 8 ships Brakeman by default so humans and AI agents catch security bugs before merge.", zh: "Rails 8 默认集成 Brakeman，在合并前拦截安全缺陷。" }
    }
  },
  {
    id: "pgvector-local-rag", num: 50, track: "agentic", tier: "pro",
    title: { hu: "[PRO] `pgvector` és Helyi RAG Active Recordban", en: "[PRO] `pgvector` & Local RAG in Active Record", zh: "[PRO] Active Record 中的 `pgvector` 与本地 RAG" },
    summary: { hu: "Vektoros szemantikus keresés közvetlenül PostgreSQL-ben a `neighbor` gemmel, HNSW indexszel és tenant-szűréssel (Pro Labor).", en: "Vector similarity search right inside PostgreSQL with `neighbor`, HNSW indexes, and tenant scoping (Pro Lab).", zh: "在 PostgreSQL 中借助 `neighbor` gem、HNSW 索引与租户隔离实现毫秒级 RAG 检索（Pro 实验）。" },
    agenticNote: { hu: "Pro Labor: Nincs szükség külön vektor-adatbázisra — a tudásbázis embeddingjei egy tranzakcióban élnek a Rails modelljeiddel!", en: "Pro Lab: Skip external vector DB sprawl—keep embeddings transactional right beside your Active Record models.", zh: "Pro 实验：无需引入额外向量数据库，向量与业务表共享同一 PostgreSQL 事务一致性。" },
    code: `# Migration: add_column :chunks, :embedding, :vector, limit: 1536\n# add_index :chunks, :embedding, using: :hnsw, opclass: :vector_cosine_ops\nclass Chunk < ApplicationRecord\n  has_neighbors :embedding\nend\nputs "pgvector HNSW Top-5 retrieval ready (tenant-scoped)"`,
    steps: [
      { line: 1, state: [{ k: "index", v: "HNSW vector_cosine_ops" }], out: [], explain: { hu: "A HNSW index millimásodperc alatti közelítő legközelebbi szomszéd keresést biztosít százezres dokumentumtáron is.", en: "HNSW indexing gives sub-millisecond approximate nearest-neighbor lookups at scale.", zh: "HNSW 索引让十万级向量库也能实现亚毫秒级近邻召回。" } },
      { line: 5, state: [{ k: "RAG", v: "Top-5 grounded citations" }], out: ["pgvector HNSW Top-5 retrieval ready (tenant-scoped)"], explain: { hu: "A `Current.account.chunks.nearest_neighbors(...)` garantálja, hogy az ágens csak a saját ügyfél dokumentumaiból idézzen.", en: "Scoping via `Current.account.chunks.nearest_neighbors` guarantees zero cross-tenant RAG leakage.", zh: "通过 `Current.account.chunks.nearest_neighbors` 彻底杜绝跨租户知识串话。" } }
    ],
    quiz: {
      q: { hu: "Melyik Ruby gem integrálja zökkenőmentesen a PostgreSQL `pgvector`-t az Active Recorddal?", en: "Which Ruby gem integrates PostgreSQL `pgvector` seamlessly with Active Record?", zh: "哪个 Ruby gem 与 Active Record 无缝集成 PostgreSQL `pgvector`？" },
      opts: [{ hu: "`neighbor` (`has_neighbors :embedding`)", en: "`neighbor` (`has_neighbors :embedding`)", zh: "`neighbor`（`has_neighbors :embedding`）" }, { hu: "`bcrypt`", en: "`bcrypt`", zh: "`bcrypt`" }, { hu: "`puma`", en: "`puma`", zh: "`puma`" }],
      ans: 0,
      exp: { hu: "A `neighbor` gem natív `nearest_neighbors` scope-ot ad Active Record modellekhez.", en: "The `neighbor` gem adds clean `nearest_neighbors` Active Record scopes for `pgvector`.", zh: "`neighbor` 为 Active Record 模型提供优雅的 `nearest_neighbors` 查询作用域。" }
    }
  },
  {
    id: "sandboxed-pundit-policies", num: 51, track: "agentic", tier: "pro",
    title: { hu: "[PRO] Izolált Ágens Műveletek & Pundit Policy-k", en: "[PRO] Sandboxed Agent Actions & Pundit Policies", zh: "[PRO] 沙箱化智能体动作与 Pundit 零信任权限" },
    summary: { hu: "Zero-trust jogosultság-ellenőrzés, emberi jóváhagyási kapu és változtathatatlan `AuditLog` minden autonóm írási művelethez (Pro Labor).", en: "Enforce zero-trust Pundit policies, human-approval gates, and immutable audit logs on every agent action (Pro Lab).", zh: "为每次自主写操作施加 Pundit 零信任鉴权、人工审批闸门与不可篡改审计日志（Pro 实验）。" },
    agenticNote: { hu: "Pro Labor: Prompt injection esetén is a szerveroldali Pundit policy dönt — a modell sosem lépheti át a felhasználó jogosultságait!", en: "Pro Lab: Even under prompt injection, Pundit enforces server-side authorization boundaries the LLM cannot bypass.", zh: "Pro 实验：即便遭遇提示词注入，服务端 Pundit 策略依然牢不可破。" },
    code: `class AgentActionPolicy\n  def initialize(user, action) = (@user = user; @action = action)\n  def invoke?\n    return false unless @user[:active]\n    @action[:destructive] ? (@user[:admin] && @action[:approved]) : true\n  end\nend\nputs AgentActionPolicy.new({ active: true, admin: false }, { destructive: true, approved: false }).invoke?`,
    steps: [
      { line: 4, state: [{ k: "destructive", v: "requires admin + human approval" }], out: [], explain: { hu: "Destruktív eszközöknél (`refund`, `delete`) egyszerre kell admin jog ÉS emberi jóváhagyás.", en: "Destructive tools require both admin role AND explicit human approval.", zh: "高危写工具同时要求管理员权限与明确人工批准。" } },
      { line: 7, state: [{ k: "invoke?", v: "false (BLOCKED)" }], out: ["false"], explain: { hu: "A Pundit policy azonnal blokkolta a jogosulatlan destruktív ágens-kérést!", en: "The Pundit policy immediately blocked the unauthorized destructive agent call!", zh: "Pundit 策略瞬间拦截了越权高危调用！" } }
    ],
    quiz: {
      q: { hu: "Miért nem elegendő a system promptba írni, hogy „ne törölj számlákat”?", en: "Why is writing 'never delete invoices' in the system prompt insufficient security?", zh: "为什么仅在系统提示词里写“不要删除发票”远远不够安全？" },
      opts: [{ hu: "Mert a prompt nem determinisztikus biztonsági határ; kódszintű Pundit policy + emberi jóváhagyás kell", en: "Prompts are probabilistic, not security boundaries—code-level Pundit policies & approval gates are required", zh: "提示词是概率性的而非安全边界，必须依靠服务端代码级 Pundit 策略与审批闸门" }, { hu: "Mert a promptok nem támogatják az angolt", en: "Prompts don't support English", zh: "提示词不支持英文" }, { hu: "Mert túl gyors", en: "Too fast", zh: "太快了" }],
      ans: 0,
      exp: { hu: "A védelem mélysége (defense in depth) megköveteli, hogy az engedélyezés mindig a Rails backendben dőljön el.", en: "Defense in depth means authorization always lives in deterministic Rails backend code.", zh: "纵深防御要求权限边界永远由确定性的 Rails 后端代码把守。" }
    }
  },
  // === TRACK 7: INDUSTRIAL SAAS PRO EXTENSIONS (52–54, NEW) ===
  {
    id: "rails8-perf-indexing", num: 52, track: "extensions", tier: "pro",
    title: { hu: "[PRO] Nagy Terhelésű Rails 8 Teljesítmény & Indexelés", en: "[PRO] High-Throughput Rails 8 Performance & Indexing", zh: "[PRO] 高并发 Rails 8 性能优化与复合索引" },
    summary: { hu: "Összetett B-tree indexek, részleges indexek (`where: 'temp_c IS NOT NULL'`), `EXPLAIN ANALYZE` és YJIT gyorsítás (Pro Labor).", en: "Composite & partial DB indexes, `EXPLAIN ANALYZE`, batch `insert_all`, and Ruby YJIT acceleration (Pro Lab).", zh: "复合索引与部分索引、`EXPLAIN ANALYZE`、批量 `insert_all` 与 Ruby YJIT 加速（Pro 实验）。" },
    agenticNote: { hu: "Pro Labor: A `RUBY_YJIT_ENABLE=1` (Rails 8-ban alapértelmezett!) és egyetlen jó összetett index 10–50× gyorsíthatja az ágens API-t.", en: "Pro Lab: Ruby YJIT (enabled by default in Rails 8!) plus one right composite index can speed up hot APIs 10–50x.", zh: "Pro 实验：Rails 8 默认开启的 Ruby YJIT 搭配精准复合索引，可将热点接口提速 10–50 倍。" },
    code: `# Partial composite index for Weather Desk queries:\n# add_index :readings, [:account_id, :temp_c],\n#   where: "temp_c IS NOT NULL",\n#   order: { temp_c: :desc }\nputs "Index Only Scan: 0.18ms (YJIT=#{defined?(RubyVM::YJIT) ? 'ON' : 'READY'})"`,
    steps: [
      { line: 1, state: [{ k: "index", v: "(account_id, temp_c DESC) WHERE NOT NULL" }], out: [], explain: { hu: "A részleges összetett index kihagyja a `NULL` sorokat és pontosan illeszkedik a tenant + legmelegebb lekérdezéshez!", en: "A partial composite index skips `NULL` rows and matches the exact tenant + warmest query shape!", zh: "部分复合索引自动跳过 `NULL` 行，完美匹配租户加最暖站点查询！" } },
      { line: 4, state: [{ k: "latency", v: "0.18ms Index Only Scan" }], out: ["Index Only Scan: 0.18ms (YJIT=READY)"], explain: { hu: "A teljes tábla-olvasás (Seq Scan) helyett az adatbázis 0.18 ms alatt ad választ!", en: "Replaces full sequential table scans with a sub-millisecond Index Only Scan.", zh: "彻底取代全表扫描，查询耗时降至 0.18 毫秒。" } }
    ],
    quiz: {
      q: { hu: "Milyen sorrendben érdemes az oszlopokat tenni egy `(account_id, temp_c)` összetett B-tree indexbe?", en: "What column order belongs in a composite B-tree index for `WHERE account_id = ? ORDER BY temp_c DESC`?", zh: "针对 `WHERE account_id = ? ORDER BY temp_c DESC`，复合 B-tree 索引列顺序应如何排列？" },
      opts: [{ hu: "Elöl az egyenlőségi szűrő (`account_id`), utána a tartomány/rendezési oszlop (`temp_c`)", en: "Equality column first (`account_id`), range/sort column second (`temp_c`)", zh: "等值过滤列（`account_id`）在前，范围或排序列（`temp_c`）在后" }, { hu: "Fordítva", en: "Reversed", zh: "反过来" }, { hu: "Mindegy", en: "Order never matters", zh: "顺序无关" }],
      ans: 0,
      exp: { hu: "A B-tree bal-előtag szabálya miatt az egyenlőségi oszlop elöl maximalizálja az index-kihasználtságot.", en: "B-tree leftmost-prefix ordering means equality predicates come before range/order columns.", zh: "遵循 B-tree 最左前缀原则，等值条件列置前才能完整命中索引。" }
    }
  },
  {
    id: "stripe-pay-saas", num: 53, track: "extensions", tier: "pro",
    title: { hu: "[PRO] Stripe Számlázás & Pay Gem SaaS Architektúra", en: "[PRO] Stripe Billing & Pay Gem SaaS Architecture", zh: "[PRO] Stripe 计费与 Pay Gem SaaS 架构" },
    summary: { hu: "Előfizetések, kuponkódok, Stripe Webhook aláírás-ellenőrzés és idempotens jogosultság-frissítés Rails 8-ban (Pro Labor).", en: "Subscriptions, promo codes, verified Stripe webhooks, and idempotent entitlements in Rails 8 (Pro Lab).", zh: "Rails 8 订阅支付、优惠码、Stripe Webhook 签名验签与幂等权益同步（Pro 实验）。" },
    agenticNote: { hu: "Pro Labor: Ennek az akadémiának a `/billing` mappája pontosan ezt a Stripe Checkout + Webhook mintát valósítja meg!", en: "Pro Lab: This academy's own `/billing` folder implements this exact Stripe Checkout + Webhook architecture!", zh: "Pro 实验：本学院自带的 `/billing` 目录正是这套 Stripe Checkout 与 Webhook 架构的实战范本！" },
    code: `# app/models/account.rb (with pay gem)\n# pay_customer stripe_attributes: ->(a) { { metadata: { account_id: a.id } } }\nplan_entitlements = { free: %i[core], pro: %i[core rag pundit], team: %i[core rag pundit lms] }\nputs "Pro entitlements -> #{plan_entitlements[:pro].join(', ')}"`,
    steps: [
      { line: 1, state: [{ k: "webhook", v: "HMAC-SHA256 verified" }], out: [], explain: { hu: "Mindig ellenőrizd a `Stripe-Signature` fejlécet és kezeld idempotensen az ismétlődő webhook eseményeket!", en: "Always verify `Stripe-Signature` and process webhook events idempotently.", zh: "务必校验 `Stripe-Signature` 并保证 Webhook 回调幂等处理。" } },
      { line: 3, state: [{ k: "tier", v: "pro -> core, rag, pundit" }], out: ["Pro entitlements -> core, rag, pundit"], explain: { hu: "Az előfizetési státusz közvetlenül a Rails jogosultsági réteget vezérli.", en: "Subscription state drives clean feature entitlements across lessons, agents, and APIs.", zh: "订阅状态直接驱动课程、智能体与 API 的权限开关。" } }
    ],
    quiz: {
      q: { hu: "Miért kötelező a Stripe webhook feldolgozásának idempotensnek lennie?", en: "Why must Stripe webhook handlers be idempotent?", zh: "为什么 Stripe Webhook 处理器必须实现幂等性？" },
      opts: [{ hu: "Mert a Stripe hálózati hiba esetén többször is elküldheti ugyanazt az eseményt, duplikált jóváírás nem történhet", en: "Stripe retries delivery on timeouts, so receiving the same event twice must never double-grant or fail", zh: "网络抖动时 Stripe 会重投同一事件，必须确保重复接收不重复发权益或报错" }, { hu: "Csak hétvégén fut", en: "Only runs on weekends", zh: "仅周末运行" }, { hu: "Nincs rá szükség", en: "Not needed", zh: "不需要" }],
      ans: 0,
      exp: { hu: "Tárolj egyedi `stripe_event_id`-t vagy használj `upsert`-öt, hogy az ismételt kézbesítés biztonságos legyen.", en: "Record processed `event.id` values or use upserts so retries are completely safe.", zh: "记录已处理的 `event.id` 或使用 Upsert，确保重试绝对安全。" }
    }
  },
  {
    id: "capstone-saas-auditor", num: 54, track: "extensions", tier: "pro",
    title: { hu: "[PRO] Záróprojekt: Autonóm Rails SaaS Auditor Ágens", en: "[PRO] Capstone: Autonomous Rails SaaS Auditor Agent", zh: "[PRO] 终极综合项目：自主 Rails SaaS 审计智能体" },
    summary: { hu: "Teljes végponttól végpontig Rails 8 ágens: MCP szerver + Solid Queue + Brakeman/RuboCop + Pundit + Turbo Streams riport (Pro Záróprojekt).", en: "Combine MCP tools, Solid Queue budgets, Minitest/RuboCop/Brakeman, and Pundit into a production SaaS Auditor Agent.", zh: "融合 MCP 工具、Solid Queue 预算、测试/RuboCop/Brakeman 与 Pundit，打造生产级 SaaS 审计智能体。" },
    agenticNote: { hu: "Teljesítsd ezt a záróprojektet, és töltsd le a személyre szabott **Ruby on Rails Academy Pro Tanúsítványodat**!", en: "Complete this capstone to unlock your personalized **Ruby on Rails Academy Pro Certificate**!", zh: "完成本终极项目，即可生成你的专属 **Ruby on Rails Academy Pro 结业证书**！" },
    code: `AuditReport = Data.define(:n_plus_one, :brakeman_warnings, :tests_green, :rubocop_clean) do\n  def grade\n    (n_plus_one == 0 && brakeman_warnings == 0 && tests_green && rubocop_clean) ? "A+ KAMAL DEPLOY READY" : "NEEDS FIX"\n  end\nend\n\nrep = AuditReport.new(n_plus_one: 0, brakeman_warnings: 0, tests_green: true, rubocop_clean: true)\nputs "Rails Academy Audit -> #{rep.grade}"`,
    steps: [
      { line: 2, state: [{ k: "gates", v: "0 N+1 · 0 Brakeman · Tests & RuboCop OK" }], out: [], explain: { hu: "Az autonóm auditor ellenőrzi a teljes Rails 8 minőségi mátrixot telepítés előtt.", en: "The autonomous auditor verifies zero N+1, zero Brakeman warnings, green tests, and clean RuboCop.", zh: "审计智能体在上线前核验零 N+1、零安全警告、测试与规范全绿。" } },
      { line: 7, state: [{ k: "grade", v: "A+ KAMAL DEPLOY READY" }], out: ["Rails Academy Audit -> A+ KAMAL DEPLOY READY"], explain: { hu: "Gratulálunk! Eljutottál az első `puts`-tól a produkciós, ágens-natív Rails 8 SaaS mérnökségig!", en: "Congratulations! You went from your first `puts` to production Agentic Rails 8 SaaS engineering!", zh: "恭喜通关！你已从第一行 `puts` 成长为生产级智能体 Rails 8 全栈工程师！" } }
    ],
    quiz: {
      q: { hu: "Melyik 4 pillér adja a Rails Academy SaaS Auditor „A+ KAMAL DEPLOY READY” minősítését?", en: "Which 4 checks earn the SaaS Auditor's 'A+ KAMAL DEPLOY READY' grade?", zh: "SaaS 审计智能体给出“A+ KAMAL DEPLOY READY”评级需要满足哪 4 项？" },
      opts: [{ hu: "0 N+1 lekérdezés, 0 Brakeman figyelmeztetés, zöld `bin/rails test` és tiszta RuboCop", en: "Zero N+1 queries, zero Brakeman warnings, green `bin/rails test`, and clean RuboCop", zh: "零 N+1 查询、零 Brakeman 警告、`bin/rails test` 全绿且 RuboCop 零违规" }, { hu: "Csak szép CSS", en: "Pretty CSS only", zh: "仅外观好看" }, { hu: "Tesztek kikapcsolása", en: "Skipping all tests", zh: "跳过所有测试" }],
      ans: 0,
      exp: { hu: "A teljesítmény, a biztonság, a teszt-lefedettség és a tiszta kód együtt teszik megbízhatóvá a Rails 8 SaaS-t.", en: "Performance, security, tests, and clean style together make Rails 8 SaaS deployments bulletproof.", zh: "性能、安全、测试与规范四位一体，铸就坚不可摧的 Rails 8 SaaS。" }
    }
  }
];

window.RAILS_ACADEMY_LESSONS = [
  ...window.RAILS_ACADEMY_LESSONS_PART1,
  ...window.RAILS_ACADEMY_LESSONS_PART2
];
