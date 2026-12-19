// Ruby on Rails Academy — Complete Trilingual Curriculum Part 1 (Lessons 1–27: Foundations, MVC & Active Record, Hotwire & Solid Trifecta, Auth & Kamal 2)
window.RAILS_ACADEMY_LESSONS_PART1 = [
  {
    id: "hello-rails", num: 1, track: "foundations", tier: "free",
    title: { hu: "Hello, Ruby & Rails 8!", en: "Hello, Ruby & Rails 8!", zh: "你好，Ruby 与 Rails 8！" },
    summary: {
      hu: "Ismerd meg a Ruby kifejező szintaxisát és az első Rails 8 alkalmazás felépítését az első `puts`-tól.",
      en: "Meet Ruby's expressive syntax and trace your first Rails 8 greeting from code to terminal.",
      zh: "体验 Ruby 优雅的语法，从第一行 `puts` 开始认识 Rails 8 应用。"
    },
    agenticNote: {
      hu: "A Ruby olvasható, tömör szintaxisa kevesebb tokent fogyaszt az LLM-ek kontextusablakában, miközben tiszta üzleti szándékot fejez ki.",
      en: "Ruby's concise, expressive syntax uses fewer LLM context tokens while making business intent unmistakably clear to coding agents.",
      zh: "Ruby 简洁清晰的语法在 LLM 上下文中消耗更少 Token，同时让编码智能体一眼读懂业务逻辑。"
    },
    code: `framework = "Ruby on Rails 8"\nputs "Welcome to #{framework}!"\nputs "Convention over Configuration ready."`,
    steps: [
      { line: 0, state: [{ k: "framework", v: "\"Ruby on Rails 8\" (String)" }], out: [], explain: { hu: "A `framework` lokális változó automatikusan `String` objektumot kap — típusdeklaráció nélkül.", en: "`framework` binds directly to a `String` object with clean dynamic typing.", zh: "`framework` 直接绑定为一个 `String` 对象，无需繁琐类型声明。" } },
      { line: 1, state: [{ k: "interpolated", v: "Welcome to Ruby on Rails 8!" }], out: ["Welcome to Ruby on Rails 8!"], explain: { hu: "A dupla idézőjelben lévő `#{...}` behelyettesíti a Ruby kifejezés értékét, a `puts` pedig új sort zár.", en: "`#{...}` inside double quotes interpolates any Ruby expression; `puts` prints with a newline.", zh: "双引号内的 `#{...}` 可直接插值任意 Ruby 表达式，`puts` 打印并换行。" } },
      { line: 2, state: [{ k: "stdout", v: "2 lines · exit 0" }], out: ["Welcome to Ruby on Rails 8!", "Convention over Configuration ready."], explain: { hu: "A második sor is kiíródik, a szkript pedig tisztán befejeződik.", en: "The second `puts` prints on a new line and the script exits cleanly.", zh: "第二行输出完成，脚本以状态 0 正常结束。" } }
    ],
    quiz: {
      q: { hu: "Melyik idézőjel támogatja a `#{variable}` sztring-interpolációt Rubyban?", en: "Which quotes support `#{variable}` string interpolation in Ruby?", zh: "Ruby 中哪种引号支持 `#{variable}` 字符串插值？" },
      opts: [{ hu: "Dupla idézőjel (`\"...\"`)", en: "Double quotes (`\"...\"`)", zh: "双引号（`\"...\"`）" }, { hu: "Szimpla idézőjel (`'...'`)", en: "Single quotes (`'...'`)", zh: "单引号（`'...'`）" }, { hu: "Egyik sem", en: "Neither", zh: "都不支持" }],
      ans: 0,
      exp: { hu: "A dupla idézőjelek kiértékelik a `#{...}` kifejezéseket, a szimpla idézőjelek literálisan hagyják őket.", en: "Double-quoted strings evaluate `#{...}`; single quotes keep characters literal.", zh: "双引号会求值 `#{...}`，单引号则按原样保留字符。" }
    }
  },
  {
    id: "objects-symbols", num: 2, track: "foundations", tier: "free",
    title: { hu: "Objektumok és Szimbólumok", en: "Objects and Symbols", zh: "一切皆对象与符号（Symbols）" },
    summary: {
      hu: "Rubyban még a számok és `nil` is objektumok; a `:symbol` pedig memóriatakarékos, megváltoztathatatlan azonosító.",
      en: "In Ruby even integers and `nil` are objects, and `:symbols` are immutable, memory-efficient identifiers.",
      zh: "在 Ruby 中连整数和 `nil` 都是对象，而 `:symbol` 是不可变且节省内存的轻量标识符。"
    },
    agenticNote: {
      hu: "A Rails szinte minden DSL opcióhoz (`:status`, `:created_at`, `:agents`) szimbólumokat használ, csökkentve az elgépelési hibákat.",
      en: "Rails uses symbols across routes, Active Record scopes, and job queues (`:agents`, `:status`) for crisp, allocation-free keys.",
      zh: "Rails 在路由、模型选项和队列名称中广泛使用 Symbol，兼顾高性能与清晰语义。"
    },
    code: `status = :published\nputs status.class\nputs :published.object_id == status.object_id\nputs 42.even?`,
    steps: [
      { line: 0, state: [{ k: "status", v: ":published (Symbol)" }], out: [], explain: { hu: "A kettősponttal kezdődő `:published` egyetlen, megosztott `Symbol` példány a memóriában.", en: "`:published` is an immutable `Symbol` interned once in Ruby's symbol table.", zh: "以冒号开头的 `:published` 是全局唯一的不可变 `Symbol`。" } },
      { line: 1, state: [{ k: "status.class", v: "Symbol" }], out: ["Symbol"], explain: { hu: "Minden Ruby érték válaszol a `.class` metódusra.", en: "Every value in Ruby is an object that responds to `.class`.", zh: "Ruby 中的任何值都响应 `.class` 方法。" } },
      { line: 2, state: [{ k: "same object_id", v: "true" }], out: ["Symbol", "true"], explain: { hu: "Két azonos nevű szimbólum mindig pontosan ugyanarra a memória-azonosítóra (`object_id`) mutat.", en: "Identical symbols always share the exact same `object_id`, unlike newly allocated strings.", zh: "同名 Symbol 永远共享相同的 `object_id`，避免重复分配。" } },
      { line: 3, state: [{ k: "42.even?", v: "true" }], out: ["Symbol", "true", "true"], explain: { hu: "Még a `42` egész szám is teljes jogú objektum saját metódusokkal (`even?`, `times`, `days`).", en: "Even `42` is a full object with rich predicate methods like `.even?`.", zh: "连整数 `42` 也是完整对象，可直接调用 `.even?` 等方法。" } }
    ],
    quiz: {
      q: { hu: "Miért használ a Rails `:user_id` szimbólumokat Hash kulcsokhoz szövegek helyett?", en: "Why does Rails prefer `:user_id` symbols for internal Hash keys?", zh: "为什么 Rails 偏爱使用 `:user_id` 符号作为内部哈希键？" },
      opts: [{ hu: "Megváltoztathatatlanok és azonos névnél egyetlen objektumként tárolódnak", en: "They are immutable and interned once for fast identity comparison", zh: "不可变且全局唯一，比较速度极快且省内存" }, { hu: "Csak szimbólum lehet Hash kulcs Rubyban", en: "Only symbols can be Hash keys in Ruby", zh: "Ruby 哈希只允许 Symbol 作键" }, { hu: "Automatikusan titkosítva vannak", en: "They are automatically encrypted", zh: "它们会自动加密" }],
      ans: 0,
      exp: { hu: "A szimbólumok gyorsabbak összehasonlításnál és kevesebb memóriát foglalnak ismétlődő kulcsoknál.", en: "Symbols avoid repeated string allocations and compare in O(1) pointer time.", zh: "Symbol 避免重复字符串分配，并以 O(1) 指针比较完成查找。" }
    }
  },
  {
    id: "blocks-procs-lambdas", num: 3, track: "foundations", tier: "free",
    title: { hu: "Blokkok, Proc-ok és Lambdák", en: "Blocks, Procs & Lambdas", zh: "代码块、Proc 与 Lambda" },
    summary: {
      hu: "A Ruby szíve: `do...end` blokkok, `yield`, `->` stabby lambda és szigorú argumentumszám-ellenőrzés.",
      en: "The heart of Ruby: `do...end` blocks, `yield`, stabby `->` lambdas, and strict arity checks.",
      zh: "Ruby 的灵魂：`do...end` 代码块、`yield`、箭头 `->` Lambda 及严格参数校验。"
    },
    agenticNote: {
      hu: "A Rails `scope :recent, -> { ... }` és a `Solid Queue` kulcsgenerátorok mind stabby lambdákra (`->`) épülnek.",
      en: "Rails Active Record scopes (`-> { where(...) }`) and Solid Queue concurrency keys rely directly on stabby lambdas.",
      zh: "Rails 的 Active Record 作用域（`scope`）和 Solid Queue 并发键全依赖 `->` Lambda。"
    },
    code: `double = ->(x) { x * 2 }\n[10, 20, 30].map(&double).each do |val|\n  puts "scaled=#{val}"\nend`,
    steps: [
      { line: 0, state: [{ k: "double", v: "Proc (lambda: true)" }], out: [], explain: { hu: "A `->(x) { x * 2 }` létrehoz egy szigorú argumentumszámú lambdát.", en: "`->(x) { x * 2 }` creates a lambda with strict argument checking.", zh: "`->(x) { x * 2 }` 创建一个严格校验参数数量的 Lambda。" } },
      { line: 1, state: [{ k: "mapped", v: "[20, 40, 60]" }], out: [], explain: { hu: "Az `&double` operátor a lambdát átadja a `.map` blokkjaként, létrehozva a `[20, 40, 60]` tömböt.", en: "`&double` converts the lambda into a block for `.map`, yielding `[20, 40, 60]`.", zh: "`&double` 将 Lambda 转为代码块传给 `.map`，得到 `[20, 40, 60]`。" } },
      { line: 2, state: [{ k: "iterated", v: "3 items" }], out: ["scaled=20", "scaled=40", "scaled=60"], explain: { hu: "Az `.each do |val|` blokk sorban kiírja az összes skálázott értéket.", en: "The `each` block prints every transformed value cleanly.", zh: "`each` 代码块依次打印所有转换后的数值。" } }
    ],
    quiz: {
      q: { hu: "Miben különbözik a `lambda` (`->`) egy sima `Proc.new`-tól Rubyban?", en: "How does a `lambda` (`->`) differ from `Proc.new` in Ruby?", zh: "Ruby 中 `lambda`（`->`）与普通 `Proc.new` 的核心区别是什么？" },
      opts: [{ hu: "A lambda ellenőrzi az argumentumok számát, és a `return` csak a lambdából tér vissza", en: "Lambdas check argument count strictly and `return` only exits the lambda", zh: "Lambda 严格检查参数个数，且 `return` 仅从 Lambda 自身返回" }, { hu: "A lambda nem fogad paramétert", en: "Lambdas cannot accept arguments", zh: "Lambda 不能接收参数" }, { hu: "Nincs különbség", en: "There is no difference", zh: "两者没有区别" }],
      ans: 0,
      exp: { hu: "A lambda biztonságosabb függvényként viselkedik, ezért a Rails DSL-ek szinte mindig `->` lambdát várnak.", en: "Lambdas behave predictably like methods, which is why Rails scopes require `->`.", zh: "Lambda 行为更接近方法，因此 Rails 作用域普遍要求使用 `->`。" }
    }
  },
  {
    id: "control-flow-unless", num: 4, track: "foundations", tier: "free",
    title: { hu: "Vezérlés és `unless` őrfeltételek", en: "Control Flow & `unless` Guards", zh: "流程控制与 `unless` 守卫语句" },
    summary: {
      hu: "Olvasható Ruby feltételek: `if`, `unless`, korai visszatérés (guard clause) és a truthiness szabály.",
      en: "Readable Ruby branching: `if`, `unless`, early-return guard clauses, and Ruby truthiness.",
      zh: "高可读性的 Ruby 条件判断：`if`、`unless`、提前返回守卫语句及真值规则。"
    },
    agenticNote: {
      hu: "A tiszta guard clause-ok (`return unless user.active?`) megakadályozzák a mélyen beágyazott spagetti kódot ágens-generált szolgáltatásokban.",
      en: "Guard clauses (`return unless authorized?`) keep AI-generated Rails service objects flat and easy to audit.",
      zh: "守卫语句（`return unless authorized?`）让智能体生成的服务对象保持扁平易审。"
    },
    code: `def deploy_status(tests_green, retries)\n  return "BLOCKED" unless tests_green\n  retries == 0 ? "CLEAN DEPLOY" : "DEPLOYED (retries=#{retries})"\nend\nputs deploy_status(true, 0)`,
    steps: [
      { line: 1, state: [{ k: "tests_green", v: "true" }], out: [], explain: { hu: "Az `unless tests_green` csak akkor lép be, ha `tests_green` `false` vagy `nil`. Mivel `true`, továbbmegyünk.", en: "`unless tests_green` triggers only if `tests_green` is `false` or `nil`. Since it is `true`, execution continues.", zh: "`unless tests_green` 仅在条件为 `false` 或 `nil` 时生效，此处为真故继续执行。" } },
      { line: 2, state: [{ k: "return", v: "\"CLEAN DEPLOY\"" }], out: [], explain: { hu: "Rubyban a metódus utolsó kiértékelt kifejezése automatikusan a visszatérési érték — nincs szükség felesleges `return`-re.", en: "Ruby implicitly returns the last evaluated expression in a method.", zh: "Ruby 会隐式返回方法体中最后一个求值表达式。" } },
      { line: 4, state: [{ k: "output", v: "CLEAN DEPLOY" }], out: ["CLEAN DEPLOY"], explain: { hu: "A `deploy_status(true, 0)` eredménye megjelenik a konzolon.", en: "`deploy_status(true, 0)` prints `CLEAN DEPLOY`.", zh: "终端输出 `CLEAN DEPLOY`。" } }
    ],
    quiz: {
      q: { hu: "Melyik két érték HAMIS (falsy) a Ruby nyelvben?", en: "Which are the ONLY two falsy values in Ruby?", zh: "Ruby 中唯二的假值（falsy）是哪两个？" },
      opts: [{ hu: "`false` és `nil` (még a `0` és `\"\"` is igaz!)", en: "`false` and `nil` (even `0` and `\"\"` are truthy!)", zh: "`false` 与 `nil`（连 `0` 和空字符串 `\"\"` 都是真值！）" }, { hu: "`0`, `\"\"`, `[]` és `nil`", en: "`0`, `\"\"`, `[]`, and `nil`", zh: "`0`、`\"\"`、`[]` 与 `nil`" }, { hu: "Csak a `false`", en: "Only `false`", zh: "只有 `false`" }],
      ans: 0,
      exp: { hu: "Ez kritikus Ruby szabály: a `0` truthy, így a `0°C` hőmérséklet sosem keveredik össze a `nil` értékkel!", en: "Crucial Ruby rule: `0` is truthy, so `0°C` never acts falsy like `nil`!", zh: "这是关键规则：`0` 为真值，因此 `0°C` 永远不会被误当成 `nil`！" }
    }
  },
  {
    id: "arrays-hashes", num: 5, track: "foundations", tier: "free",
    title: { hu: "Tömbök, Hash-ek és Enumerable", en: "Arrays, Hashes & Enumerable", zh: "数组、哈希与 Enumerable 集合" },
    summary: {
      hu: "Kifejező adatfeldolgozás: `select`, `map`, `tally`, `fetch` és rövidített Hash szintaxis (Ruby 3.1+).",
      en: "Expressive data pipelines with `select`, `map`, `tally`, `fetch`, and Ruby 3.1+ hash shorthand.",
      zh: "使用 `select`、`map`、`tally`、`fetch` 与 Ruby 3.1+ 哈希简写高效处理集合数据。"
    },
    agenticNote: {
      hu: "A `Hash#fetch` azonnali `KeyError`-t dob hiányzó konfigurációs kulcsnál a csendes `nil` helyett — kulcsfontosságú AI API kulcsoknál.",
      en: "`Hash#fetch` raises immediately on missing keys instead of returning silent `nil`—essential when reading LLM tool arguments.",
      zh: "`Hash#fetch` 在缺少键时立即抛出 `KeyError` 而非静默返回 `nil`，是解析智能体参数的利器。"
    },
    code: `jobs = [{ q: :agents, ms: 40 }, { q: :mailers, ms: 15 }, { q: :agents, ms: 60 }]\nagent_ms = jobs.select { |j| j[:q] == :agents }.sum { |j| j.fetch(:ms) }\nputs "agent_total=#{agent_ms}ms"`,
    steps: [
      { line: 0, state: [{ k: "jobs.size", v: "3" }], out: [], explain: { hu: "Három háttérfeladat-metrikát tárolunk Hash elemekből álló tömbben.", en: "An Array of three job telemetry Hashes with symbol keys.", zh: "用包含符号键的哈希数组存储 3 条任务耗时记录。" } },
      { line: 1, state: [{ k: "agent_ms", v: "100" }], out: [], explain: { hu: "A `select` leszűri az `:agents` sorokat, a `sum` + `fetch(:ms)` pedig összeadja (40 + 60 = 100).", en: "`select` filters `:agents` jobs and `.sum` totals `fetch(:ms)` → 100.", zh: "`select` 筛选 `:agents` 队列，`.sum` 结合 `fetch(:ms)` 汇总得到 100。" } },
      { line: 2, state: [{ k: "stdout", v: "agent_total=100ms" }], out: ["agent_total=100ms"], explain: { hu: "Kiírjuk az összesített ágens-futási időt.", en: "Prints the aggregated agent execution time.", zh: "打印智能体总耗时。" } }
    ],
    quiz: {
      q: { hu: "Mi a különbség a `hash[:api_key]` és a `hash.fetch(:api_key)` között, ha hiányzik a kulcs?", en: "What is the difference between `hash[:api_key]` and `hash.fetch(:api_key)` when the key is missing?", zh: "键不存在时，`hash[:api_key]` 与 `hash.fetch(:api_key)` 有何区别？" },
      opts: [{ hu: "A `[:api_key]` `nil`-t ad, a `.fetch(:api_key)` pedig `KeyError` kivételt dob", en: "`[:api_key]` returns `nil`, whereas `.fetch(:api_key)` raises `KeyError`", zh: "`[:api_key]` 返回 `nil`，而 `.fetch(:api_key)` 立即抛出 `KeyError`" }, { hu: "Mindkettő `false`-t ad", en: "Both return `false`", zh: "两者都返回 `false`" }, { hu: "A `.fetch` létrehozza a kulcsot", en: "`.fetch` creates the key", zh: "`.fetch` 会自动创建键" }],
      ans: 0,
      exp: { hu: "A `fetch` segít korán (fail-fast) elkapni a hiányzó kötelező paramétereket.", en: "`fetch` fails fast on missing required keys (or lets you provide an explicit default).", zh: "`fetch` 遵循快速失败原则，也可提供显式默认值。" }
    }
  },
  {
    id: "classes-modules-mixins", num: 6, track: "foundations", tier: "free",
    title: { hu: "Osztályok, Modulok és Mixin-ek", en: "Classes, Modules & Mixins", zh: "类、模块与 Mixin 混入" },
    summary: {
      hu: "Hogyan oszt meg viselkedést a Ruby `include` / `extend` modulokkal és Rails `ActiveSupport::Concern`-nel.",
      en: "Share clean behavior across classes with Ruby `include` / `extend` modules and Rails Concerns.",
      zh: "通过 `include` / `extend` 模块与 Rails Concern 在多个类间优雅复用行为。"
    },
    agenticNote: {
      hu: "A Rails `app/models/concerns/` modulok (pl. `Auditable`, `Embeddable`) teszik lehetővé, hogy egy ágens egyetlen sorral adjon képességeket modellekhez.",
      en: "Rails Concerns (`include Embeddable`, `include Auditable`) let engineers and agents compose capabilities cleanly without deep inheritance trees.",
      zh: "Rails Concern（如 `include Auditable`）避免深层继承树，让能力组合清晰模块化。"
    },
    code: `module Auditable\n  def audit_tag = "[AUDIT:#{self.class.name}]"\nend\n\nclass Invoice\n  include Auditable\nend\n\nputs Invoice.new.audit_tag`,
    steps: [
      { line: 0, state: [{ k: "module", v: "Auditable" }], out: [], explain: { hu: "Az `Auditable` modul újrafelhasználható viselkedést definiál Ruby 3 egysoros metódussal.", en: "`Auditable` defines a reusable method using Ruby 3 endless method syntax.", zh: "`Auditable` 模块使用 Ruby 3 单行方法语法定义可复用行为。" } },
      { line: 5, state: [{ k: "Invoice.ancestors", v: "[Invoice, Auditable, Object...]" }], out: [], explain: { hu: "Az `include Auditable` beilleszti a modult az `Invoice` példánymetódusai közé.", en: "`include Auditable` mixes `audit_tag` into `Invoice` instances.", zh: "`include Auditable` 将模块方法混入 `Invoice` 实例中。" } },
      { line: 8, state: [{ k: "result", v: "[AUDIT:Invoice]" }], out: ["[AUDIT:Invoice]"], explain: { hu: "A `self.class.name` dinamikusan az `Invoice` osztálynevet adja vissza.", en: "`self.class.name` dynamically resolves to `Invoice`.", zh: "`self.class.name` 动态解析为当前类名 `Invoice`。" } }
    ],
    quiz: {
      q: { hu: "Mi a különbség az `include MyModule` és az `extend MyModule` között?", en: "What is the difference between `include MyModule` and `extend MyModule`?", zh: "`include MyModule` 与 `extend MyModule` 的区别是什么？" },
      opts: [{ hu: "`include` példánymetódusokat, `extend` osztálymetódusokat ad hozzá", en: "`include` adds instance methods; `extend` adds class methods", zh: "`include` 添加实例方法，`extend` 添加类方法" }, { hu: "Ugyanazt csinálják", en: "They are identical", zh: "完全相同" }, { hu: "`extend` csak tesztekben működik", en: "`extend` only works in tests", zh: "`extend` 仅限测试使用" }],
      ans: 0,
      exp: { hu: "Az `include` a példányokra, az `extend` magára az osztályra (vagy egyedi objektumra) fűzi rá a metódusokat.", en: "`include` mixes into instances while `extend` mixes directly into the class receiver.", zh: "`include` 作用于实例，`extend` 直接扩展类本身。" }
    }
  },
  {
    id: "nil-safe-navigation", num: 7, track: "foundations", tier: "free",
    title: { hu: "`nil` biztonság és `&.` Safe Navigation", en: "`nil` Safety & Safe Navigation `&.`", zh: "`nil` 空安全与安全导航符 `&.`" },
    summary: {
      hu: "Kerüld el a `NoMethodError for nil` hibát az `&.` operátorral, `.compact`-tal és `presence` segédmetódussal.",
      en: "Eliminate `NoMethodError for nil` crashes with `&.`, `.compact`, and Active Support `.presence`.",
      zh: "用 `&.`、`.compact` 与 Active Support 的 `.presence` 彻底远离 `NoMethodError for nil`。"
    },
    agenticNote: {
      hu: "LLM JSON válaszokban gyakran hiányoznak opcionális beágyazott kulcsok — a `dig` + `&.` megvédi a Rails munkaszálat az összeomlástól.",
      en: "LLM JSON payloads frequently omit optional nested fields—combining `Hash#dig` and `&.` keeps Rails workers crash-free.",
      zh: "大模型返回的 JSON 常省略可选嵌套字段，`Hash#dig` 搭配 `&.` 可防止后台任务崩溃。"
    },
    code: `response = { usage: nil }\ntokens = response.dig(:usage, :total_tokens)\nlabel = tokens&.to_s || "unknown"\nputs "tokens=#{label}"`,
    steps: [
      { line: 0, state: [{ k: "response", v: "{ usage: nil }" }], out: [], explain: { hu: "A `:usage` kulcs értéke `nil` (hiányzó telemetria).", en: "`:usage` is `nil` in this partial API response.", zh: "该局部响应中的 `:usage` 值为 `nil`。" } },
      { line: 1, state: [{ k: "tokens", v: "nil" }], out: [], explain: { hu: "A `.dig(:usage, :total_tokens)` nem dob hibát `nil`-en, hanem biztonságosan `nil`-t ad vissza.", en: "`.dig` safely short-circuits on `nil` without raising `NoMethodError`.", zh: "`.dig` 遇到 `nil` 时安全短路并返回 `nil`，不会抛出异常。" } },
      { line: 2, state: [{ k: "label", v: "\"unknown\"" }], out: [], explain: { hu: "Az `&.` kihagyja a `.to_s` hívást `nil` esetén, így a `|| \"unknown\"` alapértelmezett lép életbe.", en: "`&.` skips `.to_s` on `nil`, letting `|| \"unknown\"` supply the fallback.", zh: "`&.` 对 `nil` 跳过 `.to_s`，随后由 `|| \"unknown\"` 提供兜底文案。" } },
      { line: 3, state: [{ k: "stdout", v: "tokens=unknown" }], out: ["tokens=unknown"], explain: { hu: "Tiszta, összeomlásmentes kimenet.", en: "Clean, panic-free output.", zh: "优雅输出，全程无崩溃。" } }
    ],
    quiz: {
      q: { hu: "Miért veszélyes vakon `.to_i`-t hívni egy `nil` hőmérsékletre?", en: "Why is blindly calling `.to_i` on a `nil` temperature dangerous?", zh: "为什么对可能为 `nil` 的温度值盲目调用 `.to_i` 很危险？" },
      opts: [{ hu: "Mert `nil.to_i == 0`, ami valódi 0 °C-nak hamisítja a hiányzó adatot!", en: "Because `nil.to_i` silently returns `0`, fabricating a fake 0°C reading!", zh: "因为 `nil.to_i` 会静默返回 `0`，把离线传感器伪造成真实的 0°C！" }, { hu: "Kivételt dob", en: "It raises an exception", zh: "会抛出异常" }, { hu: "`-1`-et ad vissza", en: "It returns `-1`", zh: "会返回 `-1`" }],
      ans: 0,
      exp: { hu: "Soha ne keverd a hiányzó adatot (`nil`) a valódi nullával (`0`). Szűrj `.compact`-tal vagy `where.not(temp_c: nil)`-lel!", en: "Never conflate missing data (`nil`) with zero (`0`). Always check `nil?` or use `.compact`.", zh: "永远区分缺失值 `nil` 与真实零度 `0`，先用 `nil?` 或 `.compact` 过滤。" }
    }
  },
  {
    id: "pattern-matching", num: 8, track: "foundations", tier: "free",
    title: { hu: "Ruby Pattern Matching (`case/in`)", en: "Ruby Pattern Matching (`case/in`)", zh: "Ruby 模式匹配（`case/in`）" },
    summary: {
      hu: "Modern Ruby 3+ mintaillesztés strukturált Hash és tömb adatok elegáns kibontásához.",
      en: "Modern Ruby 3+ structural pattern matching with `case/in` for nested JSON and events.",
      zh: "现代 Ruby 3+ 的 `case/in` 结构化模式匹配，优雅解构嵌套 JSON 与事件。"
    },
    agenticNote: {
      hu: "A `case/in` tökéletes JSON-RPC 2.0 MCP üzenetek és LLM tool-call payload-ok szigorú, deklaratív elágaztatására.",
      en: "`case/in` is tailor-made for dispatching JSON-RPC 2.0 MCP envelopes and LLM tool-call payloads cleanly.",
      zh: "`case/in` 极其适合声明式分发 MCP JSON-RPC 2.0 消息与大模型工具调用载荷。"
    },
    code: `event = { type: "tool_call", name: "run_tests", args: { fast: true } }\ncase event\nin { type: "tool_call", name:, args: { fast: true } }\n  puts "Fast tool: #{name}"\nelse\n  puts "Unhandled event"\nend`,
    steps: [
      { line: 0, state: [{ k: "event", v: "{ type: \"tool_call\", ... }" }], out: [], explain: { hu: "Beérkezik egy beágyazott ágens esemény Hash.", en: "An incoming nested agent event Hash.", zh: "收到一条嵌套结构的智能体事件哈希。" } },
      { line: 2, state: [{ k: "matched", v: "true" }, { k: "name", v: "\"run_tests\"" }], out: [], explain: { hu: "Az `in` ág egyszerre ellenőrzi a struktúrát (`type`, `fast: true`) és kinyeri a `name` változót.", en: "The `in` branch validates structure (`type`, `fast: true`) and binds `name` in one step.", zh: "`in` 分支同时校验结构并直接解构绑定 `name` 变量。" } },
      { line: 3, state: [{ k: "stdout", v: "Fast tool: run_tests" }], out: ["Fast tool: run_tests"], explain: { hu: "A célzott ág lefut, hibás forma esetén az `else` fogja el.", en: "The matching branch runs cleanly while unexpected shapes hit `else`.", zh: "命中分支执行，未知结构则落入 `else`。" } }
    ],
    quiz: {
      q: { hu: "Mi történik, ha egy `case ... in` blokkban egyetlen minta sem illeszkedik és nincs `else` ág?", en: "What happens if no `in` branch matches and there is no `else` clause?", zh: "如果 `case ... in` 中没有任何分支匹配且没有 `else`，会发生什么？" },
      opts: [{ hu: "`NoMatchingPatternError` kivételt dob (teljesség-biztonság)", en: "Ruby raises `NoMatchingPatternError` (fail-fast exhaustiveness)", zh: "抛出 `NoMatchingPatternError`（快速失败保障）" }, { hu: "Csendben `true`-t ad", en: "Silently returns `true`", zh: "静默返回 `true`" }, { hu: "Újraindítja a ciklust", en: "Restarts the loop", zh: "重新开始循环" }],
      ans: 0,
      exp: { hu: "A `case/in` szándékosan szigorú, így nem nyeli el csendben a váratlan JSON struktúrákat.", en: "`case/in` fails loudly on unexpected shapes, catching schema drift early.", zh: "`case/in` 对异常结构显式报错，帮助及早发现 Schema 漂移。" }
    }
  },
  {
    id: "exceptions-rescue", num: 9, track: "foundations", tier: "free",
    title: { hu: "Kivételek és célzott `rescue`", en: "Exceptions & Targeted `rescue`", zh: "异常处理与精准 `rescue`" },
    summary: {
      hu: "Kezelj specifikus hibákat (`StandardError`, `Timeout::Error`), és takaríts `ensure` blokkban.",
      en: "Rescue specific exception classes, avoid bare `rescue Exception`, and clean up with `ensure`.",
      zh: "精准捕获特定异常类，避免裸 `rescue Exception`，并用 `ensure` 释放资源。"
    },
    agenticNote: {
      hu: "Külső LLM API-k időnként 429-et vagy timeoutot adnak — célzott `rescue Net::ReadTimeout` + exponenciális backoff tartja életben az ágenst.",
      en: "External LLM APIs occasionally time out or rate-limit—targeted `rescue` + retries keep Rails agent jobs resilient.",
      zh: "外部大模型 API 偶尔超时或限流，精准 `rescue` 配合重试机制让 Rails 智能体任务稳健运行。"
    },
    code: `class RateLimitError < StandardError; end\nbegin\n  raise RateLimitError, "429 retry after 2s"\nrescue RateLimitError => e\n  puts "Backoff: #{e.message}"\nensure\n  puts "Telemetry flushed"\nend`,
    steps: [
      { line: 2, state: [{ k: "raised", v: "RateLimitError" }], out: [], explain: { hu: "A `raise` elindít egy egyedi, `StandardError`-ból származtatott hibát.", en: "`raise` throws a domain-specific `RateLimitError` inheriting from `StandardError`.", zh: "`raise` 抛出继承自 `StandardError` 的领域异常。" } },
      { line: 4, state: [{ k: "rescued", v: "e.message" }], out: ["Backoff: 429 retry after 2s"], explain: { hu: "A célzott `rescue RateLimitError` elkapja a hibát és szabályozott várakozást indít.", en: "The targeted `rescue` handles only `RateLimitError` cleanly.", zh: "精准 `rescue` 捕获限流异常并触发退避策略。" } },
      { line: 6, state: [{ k: "ensure", v: "always runs" }], out: ["Backoff: 429 retry after 2s", "Telemetry flushed"], explain: { hu: "Az `ensure` blokk hiba esetén és sikeres futáskor is garantáltan lefut.", en: "`ensure` always executes to release locks or flush metrics.", zh: "`ensure` 无论是否出错都会执行，用于释放资源或刷新指标。" } }
    ],
    quiz: {
      q: { hu: "Melyik alaposztályból örökölj saját alkalmazás-kivételek készítésekor Rubyban?", en: "Which base class should custom Ruby application exceptions inherit from?", zh: "自定义 Ruby 应用异常应继承哪个基类？" },
      opts: [{ hu: "`StandardError`", en: "`StandardError`", zh: "`StandardError`" }, { hu: "`Exception`", en: "`Exception`", zh: "`Exception`" }, { hu: "`Object`", en: "`Object`", zh: "`Object`" }],
      ans: 0,
      exp: { hu: "Az `Exception` elkapná a Ctrl+C (`Interrupt`) és memóriahibákat is; mindig `StandardError`-t használj!", en: "Rescuing `Exception` catches `SignalException` (Ctrl+C) and syntax errors; always inherit from `StandardError`.", zh: "捕获 `Exception` 会吞掉 Ctrl+C 与系统级错误，始终应继承 `StandardError`。" }
    }
  },
  {
    id: "rails-philosophy", num: 10, track: "foundations", tier: "free",
    title: { hu: "A Rails Filozófia (CoC & Omakase)", en: "Rails Philosophy (CoC & Omakase)", zh: "Rails 哲学（约定优于配置）" },
    summary: {
      hu: "Convention over Configuration, DRY, és a Rails 8 „No-PaaS” egy-fejlesztős (One-Person Framework) szuperképességei.",
      en: "Convention over Configuration, DRY, and Rails 8's No-PaaS One-Person Framework stack.",
      zh: "约定优于配置（CoC）、DRY 原则以及 Rails 8“单人全栈框架”与 No-PaaS 理念。"
    },
    agenticNote: {
      hu: "A szigorú Rails könyvtárkonvenció (`app/models`, `app/controllers`, `app/jobs`) hatalmas előny AI ágenseknek: azonnal tudják, hol keressenek bármit!",
      en: "Strict Rails directory conventions (`app/models`, `app/controllers`, `app/jobs`) are a massive multiplier for coding agents—they immediately know where every file belongs.",
      zh: "统一的 Rails 目录约定让 AI 编码智能体无需猜测，瞬间定位模型、控制器与后台任务。"
    },
    code: `# Naming conventions eliminate boilerplate config:\nmodel = "Reading"\ntable = "readings"        # automatic plural\nfile  = "app/models/reading.rb"\nputs "#{model} -> #{table} (#{file})"`,
    steps: [
      { line: 1, state: [{ k: "Model", v: "Reading (singular)" }], out: [], explain: { hu: "A modell neve egyes számú CamelCase (`Reading`).", en: "Models use singular CamelCase (`Reading`).", zh: "模型名遵循单数大驼峰（`Reading`）。" } },
      { line: 2, state: [{ k: "Table", v: "readings (plural)" }, { k: "File", v: "app/models/reading.rb" }], out: [], explain: { hu: "A Rails automatikusan a `readings` táblához és az `app/models/reading.rb` fájlhoz köti XML/YAML konfiguráció nélkül.", en: "Rails automatically maps `Reading` to table `readings` and `app/models/reading.rb` with zero glue config.", zh: "Rails 自动映射到 `readings` 表和对应文件，零胶水配置。" } },
      { line: 4, state: [{ k: "CoC", v: "Zero boilerplate" }], out: ["Reading -> readings (app/models/reading.rb)"], explain: { hu: "Ugyanez igaz az összes projektre — minden Rails fejlesztő és AI ágens azonnal otthon érzi magát.", en: "Every Rails codebase shares this exact map, letting humans and AI agents ship on day one.", zh: "所有 Rails 项目共享同一套地图，人类与 AI 智能体都能第一天高效交付。" } }
    ],
    quiz: {
      q: { hu: "Ha a Rails modelled neve `WeatherStation`, mi az alapértelmezett adatbázistábla neve?", en: "If your Rails model is `WeatherStation`, what is the default database table name?", zh: "如果 Rails 模型名为 `WeatherStation`，默认数据表名是什么？" },
      opts: [{ hu: "`weather_stations`", en: "`weather_stations`", zh: "`weather_stations`" }, { hu: "`WeatherStation`", en: "`WeatherStation`", zh: "`WeatherStation`" }, { hu: "`tbl_station`", en: "`tbl_station`", zh: "`tbl_station`" }],
      ans: 0,
      exp: { hu: "A Rails `tableize` konvenciója snake_case + többes számot használ: `weather_stations`.", en: "Rails converts CamelCase models to plural `snake_case` tables: `weather_stations`.", zh: "Rails 自动将大驼峰模型转为复数蛇形表名：`weather_stations`。" }
    }
  },
  // === TRACK 2: RAILS MVC & ACTIVE RECORD (11–18) ===
  {
    id: "restful-routes", num: 11, track: "mvc", tier: "free",
    title: { hu: "RESTful útvonalak (`config/routes.rb`)", en: "RESTful Routes (`config/routes.rb`)", zh: "RESTful 路由（`config/routes.rb`）" },
    summary: {
      hu: "Egyetlen `resources :readings` sor 7 szabványos HTTP végpontot és útvonal-segédet generál.",
      en: "A single `resources :readings` line maps all 7 standard REST endpoints and path helpers.",
      zh: "一行 `resources :readings` 即可自动生成 7 个标准 REST 接口与路径助手。"
    },
    agenticNote: {
      hu: "A RESTful erőforrás-modell (új kontroller ahelyett, hogy egyedi akciókat halmoznál) tiszta API-t ad az MCP és kliens ágenseknek.",
      en: "Modeling state changes as REST resources gives web clients and AI agents predictable URLs and HTTP semantics.",
      zh: "将状态变更建模为标准 REST 资源，让前端与 AI 智能体拥有高度可预测的接口语义。"
    },
    code: `# config/routes.rb\nRails.application.routes.draw do\n  resources :stations do\n    resources :readings, only: %i[index create]\n  end\n  get "up" => "rails/health#show", as: :rails_health_check\nend`,
    steps: [
      { line: 2, state: [{ k: "route", v: "GET /stations -> stations#index" }], out: [], explain: { hu: "A `resources :stations` létrehozza az index, show, new, create, edit, update, destroy útvonalakat.", en: "`resources :stations` creates all 7 RESTful actions automatically.", zh: "`resources :stations` 自动注册 7 个标准 REST 动作。" } },
      { line: 3, state: [{ k: "nested", v: "POST /stations/:station_id/readings" }], out: ["POST /stations/:station_id/readings -> readings#create"], explain: { hu: "A beágyazott erőforrás csak a szükséges `:index` és `:create` akciókat nyitja meg.", en: "Nested `only: %i[index create]` keeps the API surface minimal and explicit.", zh: "嵌套路由配合 `only:` 精确收敛接口暴露面。" } },
      { line: 5, state: [{ k: "health", v: "GET /up -> 200 OK" }], out: ["POST /stations/:station_id/readings -> readings#create", "GET /up -> 200 OK (Kamal 2 ready)"], explain: { hu: "A beépített `/up` végpontot a Rails 8 Kamal 2 használja nulla állásidejű telepítéshez.", en: "Rails 8 ships `/up` out of the box for Kamal 2 zero-downtime health checks.", zh: "Rails 8 内置 `/up` 健康检查端点，供 Kamal 2 零停机部署探测。" } }
    ],
    quiz: {
      q: { hu: "Melyik kontroller-akcióra irányít a `POST /stations` kérés `resources :stations` esetén?", en: "Which controller action handles `POST /stations` under `resources :stations`?", zh: "在 `resources :stations` 下，`POST /stations` 会路由到哪个控制器动作？" },
      opts: [{ hu: "`StationsController#create`", en: "`StationsController#create`", zh: "`StationsController#create`" }, { hu: "`StationsController#new`", en: "`StationsController#new`", zh: "`StationsController#new`" }, { hu: "`StationsController#update`", en: "`StationsController#update`", zh: "`StationsController#update`" }],
      ans: 0,
      exp: { hu: "A `GET /stations/new` az űrlapot adja, a `POST /stations` pedig a `#create` akcióval menti az új rekordot.", en: "`GET /new` renders the form; `POST /stations` invokes `#create` to persist the record.", zh: "`GET /new` 渲染表单，`POST /stations` 调用 `#create` 创建记录。" }
    }
  },
  {
    id: "controllers-strong-params", num: 12, track: "mvc", tier: "free",
    title: { hu: "Kontrollerek és Strong Parameters", en: "Controllers & Strong Parameters", zh: "控制器与强参数（Strong Parameters）" },
    summary: {
      hu: "Kérések feldolgozása, `before_action` és a Rails 8 új `params.expect` tömeges értékadás elleni védelme.",
      en: "Handle HTTP requests, `before_action` callbacks, and Rails 8's stricter `params.expect`.",
      zh: "处理 HTTP 请求、`before_action` 过滤器，以及 Rails 8 更安全的 `params.expect`。"
    },
    agenticNote: {
      hu: "A Rails 8 `params.expect` még hibás típusú (pl. tömb helyett sztring) JSON payload esetén is 400-at ad 500-as összeomlás helyett.",
      en: "Rails 8 `params.expect` prevents 500 crashes from malformed LLM/API payloads by returning clean 400 Bad Request errors.",
      zh: "Rails 8 的 `params.expect` 对畸形参数返回 400 而非 500 崩溃，大幅提升接口健壮性。"
    },
    code: `class ReadingsController < ApplicationController\n  def create\n    @reading = Reading.new(reading_params)\n    if @reading.save\n      redirect_to @reading, notice: "Saved!"\n    else\n      render :new, status: :unprocessable_entity\n    end\n  end\n\n  private\n    def reading_params = params.expect(reading: [ :station_id, :temp_c ])\nend`,
    steps: [
      { line: 2, state: [{ k: "permitted", v: "[:station_id, :temp_c]" }], out: [], explain: { hu: "A `reading_params` csak a `station_id` és `temp_c` mezőket engedi át — minden extra (pl. `admin`) kulcs eldobódik.", en: "`reading_params` permits only `station_id` and `temp_c`, dropping any injected fields.", zh: "`reading_params` 仅放行白名单字段，丢弃所有注入参数。" } },
      { line: 4, state: [{ k: "HTTP", v: "302 Found" }], out: ["Redirected to /readings/42 (Saved!)"], explain: { hu: "Sikeres mentéskor PRG (Post/Redirect/Get) minta szerint átirányítunk.", en: "On valid save, Post/Redirect/Get prevents duplicate submissions.", zh: "保存成功后采用 PRG 模式重定向，防止重复提交。" } },
      { line: 6, state: [{ k: "HTTP", v: "422 Unprocessable Entity" }], out: ["Rendered readings/new (422 Unprocessable Entity)"], explain: { hu: "Validációs hibánál a 422-es státuszkód jelzi a Turbo-nak, hogy újra kell rajzolni az űrlapot a hibákkal.", en: "Returning `422` tells Hotwire Turbo to re-render the form with validation errors.", zh: "返回 422 状态码通知 Hotwire Turbo 重新渲染带错误提示的表单。" } }
    ],
    quiz: {
      q: { hu: "Miért fontos `status: :unprocessable_entity` (422) kódot visszaadni hibás `render :new` esetén Rails 8 + Turbo-ban?", en: "Why must failed `create` actions render with `status: :unprocessable_entity` (422) in Turbo?", zh: "在 Rails 8 + Turbo 中，创建失败时为何必须返回 `status: :unprocessable_entity`（422）？" },
      opts: [{ hu: "A Turbo csak 422/5xx esetén cseréli le a DOM-ot űrlap-hibákkal, 200-nál nem", en: "Turbo expects a 422 (or 4xx/5xx) response to render form validation errors", zh: "Turbo 需要 422 状态码才会渲染表单校验错误" }, { hu: "Különben törlődik az adatbázis", en: "Otherwise the database drops", zh: "否则数据库会被清空" }, { hu: "Csak JSON API-hoz kell", en: "Only needed for JSON APIs", zh: "仅 JSON API 需要" }],
      ans: 0,
      exp: { hu: "A Turbo Drive a 422 státuszból tudja, hogy a form nem volt sikeres és be kell tölteni a hibaüzeneteket.", en: "Turbo Drive requires 422 to display invalid form responses after a POST submission.", zh: "Turbo Drive 依据 422 状态码识别表单校验失败并更新页面错误提示。" }
    }
  },
  {
    id: "active-record-migrations", num: 13, track: "mvc", tier: "free",
    title: { hu: "Active Record Modellek és Migrációk", en: "Active Record Models & Migrations", zh: "Active Record 模型与数据库迁移" },
    summary: {
      hu: "Verziókövetett sémaváltozások (`bin/rails db:migrate`), `null: false` megszorítások és indexek.",
      en: "Version-controlled schema evolution with migrations, `null: false` constraints, and indexes.",
      zh: "通过迁移文件进行版本化表结构演进，善用 `null: false` 约束与索引。"
    },
    agenticNote: {
      hu: "Az adatbázis-szintű `null: false` és `index ..., unique: true` megvédi az adatokat akkor is, ha két ágens egyszerre ír.",
      en: "Database-level `null: false` and unique indexes protect integrity even when parallel agent workers race.",
      zh: "数据库层的 `null: false` 与唯一索引即使在多智能体并发写入时也能守住数据一致性。"
    },
    code: `class CreateStations < ActiveRecord::Migration[8.0]\n  def change\n    create_table :stations do |t|\n      t.string :code, null: false\n      t.string :name, null: false\n      t.timestamps\n    end\n    add_index :stations, :code, unique: true\n  end\nend`,
    steps: [
      { line: 2, state: [{ k: "SQL", v: "CREATE TABLE stations" }], out: [], explain: { hu: "A `create_table` automatikusan létrehozza az `id` elsődleges kulcsot és a `created_at`/`updated_at` oszlopokat.", en: "`create_table` automatically adds primary key `id` plus `t.timestamps`.", zh: "`create_table` 自动创建主键 `id` 以及 `created_at`/`updated_at` 时间戳。" } },
      { line: 3, state: [{ k: "constraint", v: "code NOT NULL" }], out: [], explain: { hu: "A `null: false` adatbázis-szinten tiltja az üres állomáskódot.", en: "`null: false` enforces non-nullability right inside SQLite/PostgreSQL.", zh: "`null: false` 在数据库层禁止空值写入。" } },
      { line: 7, state: [{ k: "index", v: "UNIQUE(code)" }], out: ["== CreateStations: migrated (0.0042s) =="], explain: { hu: "Az egyedi index gyorsítja a keresést és kizárja a duplikált állomáskódokat.", en: "The unique index guarantees fast lookups and zero duplicate codes.", zh: "唯一索引同时加速查询并杜绝重复站点代码。" } }
    ],
    quiz: {
      q: { hu: "Miért érdemes `add_index :stations, :code, unique: true`-t tenni a modell `validates :code, uniqueness: true` mellé?", en: "Why add a DB unique index alongside `validates :code, uniqueness: true`?", zh: "为什么除了模型层的 `uniqueness` 校验，还必须加数据库唯一索引？" },
      opts: [{ hu: "Mert két párhuzamos kérés kijátszhatja a Ruby validációt (race condition), a DB index viszont atomi", en: "Parallel requests can race past Ruby validation, while a DB unique index is atomic", zh: "并发请求可能绕过 Ruby 层校验（竞态条件），而数据库唯一索引是原子级的" }, { hu: "A Rails kötelezővé teszi minden oszlopra", en: "Rails requires it on every column", zh: "Rails 强制每列都要加" }, { hu: "Csak fejlesztői módban számít", en: "Only matters in development", zh: "只在开发环境有用" }],
      ans: 0,
      exp: { hu: "A race condition ellen csak az adatbázis egyedi megszorítása nyújt 100%-os garanciát.", en: "Only a database unique constraint guarantees zero duplicates under concurrency.", zh: "只有数据库唯一约束才能在高并发下 100% 防止重复数据。" }
    }
  },
  {
    id: "associations", num: 14, track: "mvc", tier: "free",
    title: { hu: "Kapcsolatok (`has_many` / `belongs_to`)", en: "Associations (`has_many` / `belongs_to`)", zh: "模型关联（`has_many` / `belongs_to`）" },
    summary: {
      hu: "Relációs modellezés: `has_many`, `belongs_to`, `dependent: :destroy` és idegen kulcsok.",
      en: "Express relational graphs cleanly with `has_many`, `belongs_to`, and `dependent: :destroy`.",
      zh: "用 `has_many`、`belongs_to` 与 `dependent: :destroy` 优雅表达表间关系。"
    },
    agenticNote: {
      hu: "Az explicit `dependent: :destroy` vagy `:delete_all` megelőzi az árva rekordokat, amikor egy ügyfél törli a fiókját (GDPR / App Store megfelelés).",
      en: "Explicit `dependent: :destroy` guarantees zero orphaned records during account deletion flows.",
      zh: "显式声明 `dependent: :destroy` 可在账号注销时避免孤儿数据残留。"
    },
    code: `class Station < ApplicationRecord\n  has_many :readings, dependent: :destroy\nend\n\nclass Reading < ApplicationRecord\n  belongs_to :station\nend\n# station.readings.create!(temp_c: 21)`,
    steps: [
      { line: 1, state: [{ k: "Station", v: "has_many :readings" }], out: [], explain: { hu: "Egy állomáshoz sok mérés tartozhat; törléskor a hozzátartozó mérések is biztonságosan törlődnek.", en: "One station owns many readings and cascades cleanup on destroy.", zh: "一个站点拥有多条读数，并在删除时级联清理。" } },
      { line: 5, state: [{ k: "Reading", v: "belongs_to :station (required: true)" }], out: [], explain: { hu: "Rails-ben a `belongs_to` alapértelmezés szerint megköveteli a szülő `station` létezését.", en: "`belongs_to` requires a valid parent `station` by default in modern Rails.", zh: "现代 Rails 中 `belongs_to` 默认要求父记录必须存在。" } },
      { line: 7, state: [{ k: "SQL", v: "INSERT INTO readings (station_id, temp_c)" }], out: ["#<Reading id: 1, station_id: 3, temp_c: 21>"], explain: { hu: "A `station.readings.create!` automatikusan kitölti a `station_id` idegen kulcsot.", en: "`station.readings.create!` sets `station_id` automatically.", zh: "`station.readings.create!` 自动填充外键 `station_id`。" } }
    ],
    quiz: {
      q: { hu: "Melyik táblában van a `station_id` idegen kulcs oszlop?", en: "Which database table holds the `station_id` foreign key column?", zh: "`station_id` 外键列位于哪张数据表中？" },
      opts: [{ hu: "A `readings` táblában (ahol a `belongs_to` van)", en: "The `readings` table (the model declaring `belongs_to`)", zh: "`readings` 表（声明 `belongs_to` 的一方）" }, { hu: "A `stations` táblában", en: "The `stations` table", zh: "`stations` 表" }, { hu: "Mindkettőben", en: "Both tables", zh: "两张表都有" }],
      ans: 0,
      exp: { hu: "Alapszabály: az idegen kulcs mindig annál a modellnél van, amelyik `belongs_to`-t deklarál.", en: "Rule of thumb: the foreign key always lives on the `belongs_to` table.", zh: "铁律：外键永远存放在声明 `belongs_to` 的表里。" }
    }
  },
  {
    id: "validations-callbacks", num: 15, track: "mvc", tier: "free",
    title: { hu: "Validációk és Callback-ek", en: "Validations & Callbacks", zh: "数据校验与生命周期回调" },
    summary: {
      hu: "Védjük az üzleti invariánsokat `validates` szabályokkal, és tartsuk tisztán a `normalizes` / `before_validation` horgokat.",
      en: "Protect domain invariants with `validates`, Rails 7.1+/8 `normalizes`, and restrained callbacks.",
      zh: "用 `validates` 与 Rails 8 的 `normalizes` 守护业务不变量，克制使用回调。"
    },
    agenticNote: {
      hu: "A Rails `normalizes :email, with: ->(e) { e.strip.downcase }` automatikusan normalizálja az űrlap- és ágens-bemeneteket még kereséskor is!",
      en: "Rails `normalizes` cleans emails and slugs automatically on both writes AND `find_by` queries—no silent mismatches.",
      zh: "Rails 的 `normalizes` 在写入与 `find_by` 查询时自动规范化字段，消除大小写或空格不匹配。"
    },
    code: `class User < ApplicationRecord\n  normalizes :email, with: ->(e) { e.strip.downcase }\n  validates :email, presence: true, uniqueness: true\nend\n\nu = User.new(email: "  Ada@Rails.DEV ")\nputs u.email`,
    steps: [
      { line: 1, state: [{ k: "normalizer", v: "strip + downcase" }], out: [], explain: { hu: "A `normalizes` deklaratív lambdával tisztítja az e-mail címet minden értékadáskor.", en: "`normalizes` declaratively strips and lowercases `:email` on assignment.", zh: "`normalizes` 在赋值时自动去空格并转小写。" } },
      { line: 5, state: [{ k: "u.email", v: "\"ada@rails.dev\"" }], out: [], explain: { hu: "A szóközök és nagybetűk azonnal normalizálódnak, még `save` előtt.", en: "Whitespace and uppercase normalize immediately before saving.", zh: "无需等到保存，赋值瞬间即完成规范化。" } },
      { line: 6, state: [{ k: "valid?", v: "true" }], out: ["ada@rails.dev"], explain: { hu: "Ráadásul `User.find_by(email: \"ADA@RAILS.DEV\")` is megtalálja a rekordot!", en: "Even `User.find_by(email: \"ADA@RAILS.DEV\")` automatically normalizes the query!", zh: "连 `User.find_by(email: \"ADA@RAILS.DEV\")` 也会自动应用规范化查询！" } }
    ],
    quiz: {
      q: { hu: "Mi történik `u.save!` (felkiáltójellel) esetén, ha a validáció elbukik?", en: "What happens when `u.save!` (bang method) fails validation?", zh: "当校验失败时，带感叹号的 `u.save!` 会做什么？" },
      opts: [{ hu: "`ActiveRecord::RecordInvalid` kivételt dob", en: "It raises `ActiveRecord::RecordInvalid`", zh: "抛出 `ActiveRecord::RecordInvalid` 异常" }, { hu: "Csendben `false`-t ad vissza", en: "It silently returns `false`", zh: "静默返回 `false`" }, { hu: "Átugorja a validációt", en: "It skips validation", zh: "跳过校验" }],
      ans: 0,
      exp: { hu: "A `save` `false`-t ad (kontrollerekhez ideális), míg a `save!` kivételt dob (háttérfeladatokhoz és tranzakciókhoz ideális).", en: "`save` returns `false` for controllers; `save!` raises loudly inside background jobs and transactions.", zh: "`save` 返回 `false` 适合控制器分支，`save!` 抛出异常适合后台任务与事务。" }
    }
  },
  {
    id: "scopes-n-plus-one", num: 16, track: "mvc", tier: "free",
    title: { hu: "Scope-ok és N+1 megelőzés (`includes`)", en: "Scopes & N+1 Prevention (`includes`)", zh: "作用域（Scopes）与防止 N+1（`includes`）" },
    summary: {
      hu: "Láncolható Active Record lekérdezések és az N+1 SQL csapda kiiktatása `includes` / `strict_loading`-gal.",
      en: "Build composable Active Record scopes and crush N+1 queries using `includes` and `strict_loading`.",
      zh: "编写可组合的 Active Record 作用域，并用 `includes` 与 `strict_loading` 根除 N+1 查询。"
    },
    agenticNote: {
      hu: "Kapcsold be a `strict_loading` módot fejlesztésben, hogy az AI kódoló ágens azonnal hibát kapjon, ha véletlenül N+1 lekérdezést vezet be!",
      en: "Enabling `strict_loading` turns accidental N+1 queries into immediate exceptions that coding agents catch in `bin/rails test`.",
      zh: "开启 `strict_loading` 后，任何意外的 N+1 懒加载都会在测试中立即报错，让智能体自动修复。"
    },
    code: `class Reading < ApplicationRecord\n  belongs_to :station\n  scope :online, -> { where.not(temp_c: nil) }\n  scope :recent, -> { order(recorded_at: :desc) }\nend\n\n# 2 queries total instead of N+1:\nrows = Reading.online.recent.includes(:station).limit(20)`,
    steps: [
      { line: 2, state: [{ k: "scope :online", v: "WHERE temp_c IS NOT NULL" }], out: [], explain: { hu: "Az `:online` scope megőrzi a `0°C` értékeket és kiszűri az offline `NULL` sorokat.", en: "`:online` keeps `0°C` readings while filtering out `NULL` offline sensors.", zh: "`:online` 保留 `0°C` 并过滤掉 `NULL` 离线记录。" } },
      { line: 7, state: [{ k: "SQL count", v: "2 queries (eager loaded)" }], out: ["SELECT * FROM readings WHERE temp_c IS NOT NULL LIMIT 20", "SELECT * FROM stations WHERE id IN (1, 2, 3)"], explain: { hu: "Az `includes(:station)` egyetlen extra `IN (...)` lekérdezéssel betölti az összes állomást.", en: "`includes(:station)` preloads every referenced station in one batched `IN (...)` query.", zh: "`includes(:station)` 用一条批量 `IN (...)` 预加载所有关联站点。" } }
    ],
    quiz: {
      q: { hu: "Hány SQL lekérdezést futtat `Reading.includes(:station).limit(50)` + `r.station.name` minden elemre?", en: "How many SQL queries run for `Reading.includes(:station).limit(50)` when iterating `r.station.name`?", zh: "遍历 `Reading.includes(:station).limit(50)` 并读取 `r.station.name` 共执行几条 SQL？" },
      opts: [{ hu: "2 lekérdezés (51 helyett!)", en: "2 queries (instead of 51!)", zh: "2 条 SQL（而非 51 条！）" }, { hu: "51 lekérdezés", en: "51 queries", zh: "51 条" }, { hu: "100 lekérdezés", en: "100 queries", zh: "100 条" }],
      ans: 0,
      exp: { hu: "Egy lekérdezés a 50 méréshez és egyetlen `WHERE id IN (...)` a hozzájuk tartozó állomásokhoz.", en: "One query for the 50 readings plus one batched query for all unique stations.", zh: "1 条查 50 条读数，加 1 条批量查关联站点。" }
    }
  },
  {
    id: "erb-views-partials", num: 17, track: "mvc", tier: "free",
    title: { hu: "ERB nézetek és Partial komponensek", en: "ERB Views & Partials", zh: "ERB 视图与局部模板（Partials）" },
    summary: {
      hu: "XSS-biztos HTML sablonok `<%= ... %>` segítségével, újrafelhasználható `_reading.html.erb` partialök és gyűjtemény-renderelés.",
      en: "Auto-escaped `<%= ... %>` HTML templates, reusable `_reading.html.erb` partials, and collection rendering.",
      zh: "自动防 XSS 转义的 `<%= ... %>` 模板、可复用 `_reading.html.erb` 局部视图与集合渲染。"
    },
    agenticNote: {
      hu: "A Rails ERB alapból HTML-escape-eli a `<%= ... %>` kimenetet — ez véd az AI által generált tartalmakban megbúvó XSS támadások ellen!",
      en: "Rails ERB auto-escapes `<%= ... %>` by default, blocking XSS even when displaying untrusted LLM output.",
      zh: "Rails ERB 默认对 `<%= ... %>` 做 HTML 转义，即使渲染大模型生成的文本也能有效防御 XSS。"
    },
    code: `<%# app/views/readings/index.html.erb %>\n<section id="readings">\n  <%= render @readings %>\n</section>\n<%# Renders app/views/readings/_reading.html.erb per item %>`,
    steps: [
      { line: 1, state: [{ k: "container", v: "<section id='readings'>" }], out: [], explain: { hu: "A szekció `id=\"readings\"` célpontként szolgálhat majd a Turbo Streams frissítésekhez is.", en: "Giving the list a stable DOM `id` prepares it directly for Turbo Streams updates.", zh: "稳定的 DOM `id` 让该列表可直接对接 Turbo Streams 实时更新。" } },
      { line: 2, state: [{ k: "partial", v: "_reading.html.erb" }], out: ["Rendered collection of readings/_reading.html.erb (1.4ms)"], explain: { hu: "A `render @readings` egyetlen hívással, gyorsítótárazhatóan rendereli az összes partialt!", en: "`render @readings` renders the whole collection in one fast, cacheable call.", zh: "`render @readings` 一行代码高效渲染整个集合的局部模板。" } }
    ],
    quiz: {
      q: { hu: "Milyen fájlnév-konvenciót vár a Rails egy partial nézethez?", en: "What filename prefix convention does Rails expect for a view partial?", zh: "Rails 规定局部视图（Partial）的文件名必须以什么开头？" },
      opts: [{ hu: "Alulvonás (`_reading.html.erb`)", en: "Leading underscore (`_reading.html.erb`)", zh: "下划线前缀（`_reading.html.erb`）" }, { hu: "`partial-reading.erb`", en: "`partial-reading.erb`", zh: "`partial-reading.erb`" }, { hu: "`component.rb`", en: "`component.rb`", zh: "`component.rb`" }],
      ans: 0,
      exp: { hu: "A partialök mindig alulvonással (`_`) kezdődnek a fájlrendszerben, de rendereléskor nélküle hivatkozunk rájuk.", en: "Partial files start with `_` on disk, while `render \"reading\"` omits the underscore.", zh: "磁盘文件名以下划线开头，调用 `render` 时省略下划线。" }
    }
  },
  {
    id: "rails-console-generators", num: 18, track: "mvc", tier: "free",
    title: { hu: "Rails Console (`rails c`) és Generátorok", en: "Rails Console & Generators", zh: "Rails 控制台（`rails c`）与代码生成器" },
    summary: {
      hu: "Villámgyors vázépítés `bin/rails generate`-tel és biztonságos éles hibakeresés `bin/rails console --sandbox`-szal.",
      en: "Scaffold vertical slices with `bin/rails g` and inspect production safely with `bin/rails c --sandbox`.",
      zh: "用 `bin/rails g` 秒建垂直切片，并用 `bin/rails c --sandbox` 安全排查线上数据。"
    },
    agenticNote: {
      hu: "A `bin/rails console --sandbox` minden adatbázis-módosítást automatikusan visszagörget kilépéskor — tökéletes biztonsági háló teszteléshez.",
      en: "`bin/rails c --sandbox` wraps your entire session in a rolled-back transaction—zero accidental production mutations.",
      zh: "`bin/rails c --sandbox` 在退出时自动回滚所有写操作，是排查生产的绝佳安全网。"
    },
    code: `$ bin/rails g model Reading station:references temp_c:integer\n$ bin/rails db:migrate\n$ bin/rails console --sandbox\nirb(main)> Reading.count`,
    steps: [
      { line: 0, state: [{ k: "generated", v: "model + migration + test" }], out: ["create app/models/reading.rb", "create db/migrate/..._create_readings.rb"], explain: { hu: "A generátor egyszerre hozza létre a modellt, a migrációt, a fixture-t és a Minitest fájlt.", en: "One generator creates the model, migration, fixtures, and test skeleton together.", zh: "一条命令同时生成模型、迁移文件、测试夹具与单元测试骨架。" } },
      { line: 2, state: [{ k: "mode", v: "SANDBOX TRANSACTION" }], out: ["Any modifications you make will be rolled back on exit"], explain: { hu: "A `--sandbox` zászló megóvja az adatbázist kísérletezés közben.", en: "`--sandbox` guarantees every write rolls back cleanly on exit.", zh: "`--sandbox` 确保退出控制台时所有修改自动回滚。" } },
      { line: 3, state: [{ k: "Reading.count", v: "0" }], out: ["=> 0"], explain: { hu: "Élő Ruby objektumokkal kérdezhetjük le és tesztelhetjük a modelleket azonnal.", en: "Run live Active Record queries interactively right against your app.", zh: "直接在交互式控制台里运行 Active Record 查询并验证逻辑。" } }
    ],
    quiz: {
      q: { hu: "Mit csinál a `bin/rails console --sandbox` kapcsoló?", en: "What does `bin/rails console --sandbox` do?", zh: "`bin/rails console --sandbox` 参数的作用是什么？" },
      opts: [{ hu: "Kilépéskor automatikusan visszagörgeti (ROLLBACK) az összes adatbázis-módosítást", en: "Automatically rolls back every database change when you exit the console", zh: "退出控制台时自动回滚（ROLLBACK）本次会话的全部数据库变更" }, { hu: "Letiltja a Ruby nyelvet", en: "Disables Ruby evaluation", zh: "禁用 Ruby 执行" }, { hu: "Törli a táblákat", en: "Drops all tables", zh: "删除所有表" }],
      ans: 0,
      exp: { hu: "A `--sandbox` egy tranzakcióba csomagolja a teljes konzolos munkamenetet.", en: "`--sandbox` wraps the entire console session inside a rolled-back DB transaction.", zh: "`--sandbox` 将整场控制台会话包裹在一个最终回滚的事务中。" }
    }
  },
  // === TRACK 3: HOTWIRE & SOLID TRIFECTA (19–25) ===
  {
    id: "turbo-drive-frames", num: 19, track: "hotwire", tier: "free",
    title: { hu: "Turbo Drive és Turbo Frames", en: "Turbo Drive & Turbo Frames", zh: "Turbo Drive 与 Turbo Frames" },
    summary: {
      hu: "SPA-szerű sebesség egyetlen sor egyedi JavaScript nélkül: részleges oldalfrissítés `<turbo-frame>`-mel.",
      en: "SPA-speed navigation and scoped partial updates with `<turbo-frame>`—zero custom JS required.",
      zh: "零手写前端 JS 实现 SPA 级体验：Turbo Drive 加速导航与 `<turbo-frame>` 局部替换。"
    },
    agenticNote: {
      hu: "Kevesebb kliensoldali állapotkezelő kód = kevesebb szinkronizációs bug, amikor AI ágensek teljes full-stack funkciókat fejlesztenek.",
      en: "Eliminating redundant client state stores dramatically reduces sync bugs when AI agents ship full-stack features.",
      zh: "减少冗余前端状态同步代码，让 AI 智能体交付全栈功能时大幅降低出错率。"
    },
    code: `<%= turbo_frame_tag dom_id(@reading) do %>\n  <div class="card">\n    <strong><%= @reading.temp_c %>°C</strong>\n    <%= link_to "Edit", edit_reading_path(@reading) %>\n  </div>\n<% end %>`,
    steps: [
      { line: 0, state: [{ k: "frame_id", v: "reading_42" }], out: [], explain: { hu: "A `turbo_frame_tag` egyedi `id`-val körülhatárolja a kártyát a DOM-ban.", en: "`turbo_frame_tag` scopes navigation inside `<turbo-frame id=\"reading_42\">`.", zh: "`turbo_frame_tag` 为卡片划定独立的局部更新边界。" } },
      { line: 3, state: [{ k: "fetch", v: "GET /readings/42/edit" }], out: ["Turbo replaced only <turbo-frame id='reading_42'> (14ms)"], explain: { hu: "Az Edit kattintásra a Turbo csak ezt az egy keretet cseréli ki a szerkesztő űrlapra — a többi oldal érintetlen marad!", en: "Clicking Edit swaps only this frame with the edit form while keeping scroll position and page state intact.", zh: "点击 Edit 后仅替换该 Frame 内部内容，页面其余部分与滚动位置完全保持不变。" } }
    ],
    quiz: {
      q: { hu: "Mi szükséges ahhoz, hogy egy link kattintása csak a `<turbo-frame id=\"card_1\">` belsejét cserélje ki?", en: "What must the server response contain to replace `<turbo-frame id=\"card_1\">`?", zh: "服务端响应需要包含什么才能正确替换 `<turbo-frame id=\"card_1\">`？" },
      opts: [{ hu: "Egy azonos `id=\"card_1\"` attribútumú `<turbo-frame>` elemet", en: "A matching `<turbo-frame id=\"card_1\">` element", zh: "带有相同 `id=\"card_1\"` 的 `<turbo-frame>` 元素" }, { hu: "Egy React Redux store-t", en: "A React Redux store", zh: "一个 React Redux store" }, { hu: "JSON-RPC fejlécet", en: "A JSON-RPC header", zh: "JSON-RPC 响应头" }],
      ans: 0,
      exp: { hu: "A Turbo a beérkező HTML-ből kiveszi az egyező `id`-jú `<turbo-frame>` tartalmát és beilleszti helyben.", en: "Turbo extracts the matching `<turbo-frame>` from the HTML response and swaps it in place.", zh: "Turbo 从 HTML 响应中精准提取同 `id` 的 Frame 进行局部替换。" }
    }
  },
  {
    id: "turbo-streams", num: 20, track: "hotwire", tier: "free",
    title: { hu: "Turbo Streams valós idejű UI", en: "Turbo Streams Real-Time UI", zh: "Turbo Streams 实时界面推送" },
    summary: {
      hu: "Több DOM elem élő frissítése (`append`, `replace`, `remove`) HTTP válaszból vagy WebSocket broadcastból.",
      en: "Push live DOM mutations (`append`, `replace`, `remove`) over HTTP or Action Cable broadcasts.",
      zh: "通过 HTTP 或 WebSocket 广播直接执行 `append`、`replace`、`remove` 等实时 DOM 更新。"
    },
    agenticNote: {
      hu: "A Turbo Streams a legtisztább módja az LLM tokenek és többágensű lépések valós idejű megjelenítésének Rails 8-ban!",
      en: "Turbo Streams is the cleanest way to stream LLM tokens and multi-agent progress live into Rails 8 views.",
      zh: "Turbo Streams 是在 Rails 8 中实时流式展示大模型输出与多智能体进度的最佳利器。"
    },
    code: `# app/models/reading.rb\nclass Reading < ApplicationRecord\n  after_create_commit -> {\n    broadcast_prepend_to :weather_desk, target: "readings"\n  }\nend`,
    steps: [
      { line: 2, state: [{ k: "hook", v: "after_create_commit" }], out: [], explain: { hu: "Az `after_create_commit` megvárja az adatbázis tranzakció véglegesítését a közvetítés előtt.", en: "`after_create_commit` ensures the row is committed before broadcasting to clients.", zh: "`after_create_commit` 确保事务提交后再广播，防止前端读到未提交数据。" } },
      { line: 3, state: [{ k: "stream", v: "<turbo-stream action='prepend' target='readings'>" }], out: ["Broadcasted readings/_reading to :weather_desk (3 clients)"], explain: { hu: "Minden feliratkozott böngésző azonnal beszúrja az új mérést a lista tetejére oldalfrissítés nélkül.", en: "Every subscribed browser instantly prepends the new reading partial with zero manual WebSocket plumbing.", zh: "所有订阅客户端立即在列表顶部插入新读数，无需手写 WebSocket 代码。" } }
    ],
    quiz: {
      q: { hu: "Miért használunk `after_create_commit`-ot `after_create` helyett Turbo Stream broadcastnál?", en: "Why use `after_create_commit` instead of `after_create` for broadcasts?", zh: "为什么 Turbo Stream 广播应使用 `after_create_commit` 而非 `after_create`？" },
      opts: [{ hu: "Mert csak commit után biztos, hogy a rekord nem görgetődik vissza és látható más szálaknak", en: "Only after commit is the record durable and visible to background jobs and clients", zh: "只有事务提交后记录才真正持久可见，避免回滚导致幽灵消息" }, { hu: "Az `after_create` nem létezik", en: "`after_create` does not exist", zh: "`after_create` 不存在" }, { hu: "Kisebb a HTML mérete", en: "Smaller HTML payload", zh: "HTML 体积更小" }],
      ans: 0,
      exp: { hu: "Tranzakción belüli `after_create` esetén hiba és rollback után a kliensek nem létező adatot látnának.", en: "Broadcasting before commit risks sending phantom UI updates if the transaction rolls back.", zh: "在提交前广播可能因后续异常回滚而向用户推送幽灵数据。" }
    }
  },
  {
    id: "stimulus-controllers", num: 21, track: "hotwire", tier: "free",
    title: { hu: "Stimulus JS Kontrollerek", en: "Stimulus JS Controllers", zh: "Stimulus JS 轻量控制器" },
    summary: {
      hu: "Kicsi, HTML-attribútumokhoz kötött JavaScript viselkedések (`data-controller`, `data-action`, `targets`) bonyolult build nélkül.",
      en: "Modest, HTML-driven JavaScript sprinkles (`data-controller`, `data-action`, `targets`) with zero bundler bloat.",
      zh: "通过 `data-controller`、`data-action` 与 `targets` 为服务端 HTML 注入精炼交互。"
    },
    agenticNote: {
      hu: "Mivel a Stimulus kontrollerek 20–40 soros, önálló modulok, az AI ágensek hibamentesen tudják őket írni és tesztelni.",
      en: "Because Stimulus controllers are focused 20–40 line modules, coding agents generate and maintain them with near-zero regressions.",
      zh: "Stimulus 控制器通常只有几十行且职责单一，AI 智能体极易编写与维护。"
    },
    code: `// app/javascript/controllers/clipboard_controller.js\nimport { Controller } from "@hotwired/stimulus"\n\nexport default class extends Controller {\n  static targets = ["source"]\n  copy() {\n    navigator.clipboard.writeText(this.sourceTarget.textContent)\n  }\n}`,
    steps: [
      { line: 4, state: [{ k: "target", v: "data-clipboard-target='source'" }], out: [], explain: { hu: "A `static targets = [\"source\"]` automatikusan létrehozza a `this.sourceTarget` tulajdonságot.", en: "Declaring `static targets` automatically wires `this.sourceTarget` from HTML.", zh: "声明 `static targets` 自动将 HTML 元素绑定为 `this.sourceTarget`。" } },
      { line: 6, state: [{ k: "action", v: "click->clipboard#copy" }], out: ["Copied snippet to clipboard!"], explain: { hu: "Amikor a felhasználó a `data-action=\"clipboard#copy\"` gombra kattint, a metódus azonnal fut — Turbo frissítés után is!", en: "Triggering `data-action=\"clipboard#copy\"` works automatically even on newly streamed Turbo HTML.", zh: "点击触发 `clipboard#copy`，即使元素由 Turbo 动态插入也会自动生效。" } }
    ],
    quiz: {
      q: { hu: "Hogyan kötsz egy gomb kattintását a `clipboard` kontroller `copy` metódusához?", en: "How do you bind a button click to `clipboard#copy` in Stimulus?", zh: "在 Stimulus 中如何将按钮点击绑定到 `clipboard` 控制器的 `copy` 方法？" },
      opts: [{ hu: "`data-action=\"click->clipboard#copy\"`", en: "`data-action=\"click->clipboard#copy\"`", zh: "`data-action=\"click->clipboard#copy\"`" }, { hu: "`onclick=\"Stimulus.run()\"`", en: "`onclick=\"Stimulus.run()\"`", zh: "`onclick=\"Stimulus.run()\"`" }, { hu: "`v-on:click=\"copy\"`", en: "`v-on:click=\"copy\"`", zh: "`v-on:click=\"copy\"`" }],
      ans: 0,
      exp: { hu: "A Stimulus `event->identifier#method` szintaxist használ (gomboknál a `click->` akár el is hagyható).", en: "Stimulus uses `event->controller#method` (and defaults to `click` on buttons).", zh: "Stimulus 采用 `事件->控制器#方法` 语法（按钮可省略 `click->`）。" }
    }
  },
  {
    id: "active-job-solid-queue", num: 22, track: "hotwire", tier: "free",
    title: { hu: "Active Job & Solid Queue (Rails 8)", en: "Active Job & Solid Queue (Rails 8)", zh: "Active Job 与 Solid Queue（Rails 8）" },
    summary: {
      hu: "Alapértelmezett, Redis nélküli háttérfeladat-kezelés Rails 8-ban: újrapróbálkozás, időzítés és `limits_concurrency`.",
      en: "Rails 8's default database-backed job engine—zero Redis, built-in retries, cron schedules, and concurrency controls.",
      zh: "Rails 8 默认的数据库驱动任务队列——零 Redis 依赖，内置重试、定时任务与并发控制。"
    },
    agenticNote: {
      hu: "Az AI ágens-futtatásokat mindig `Solid Queue` jobokba tedd `retry_on` és `limits_concurrency` védelemmel!",
      en: "Run long LLM agent turns inside Solid Queue jobs with `retry_on` and `limits_concurrency` to protect API quotas.",
      zh: "将耗时的大模型智能体任务放入 Solid Queue，用 `retry_on` 与并发限流保护接口配额。"
    },
    code: `class SummarizeWeatherJob < ApplicationJob\n  queue_as :agents\n  retry_on Net::ReadTimeout, wait: :polynomially_longer, attempts: 4\n\n  def perform(station_id)\n    station = Station.find(station_id)\n    puts "Summarized #{station.name} via Solid Queue"\n  end\nend`,
    steps: [
      { line: 1, state: [{ k: "queue", v: ":agents (Solid Queue)" }], out: [], explain: { hu: "A `queue_as :agents` elkülöníti az AI feladatokat a gyors tranzakciós e-mailektől.", en: "`queue_as :agents` isolates slower AI workloads from urgent transactional queues.", zh: "`queue_as :agents` 将较慢的智能体任务与高优先级业务队列隔离。" } },
      { line: 2, state: [{ k: "retry", v: "polynomial backoff (max 4)" }], out: [], explain: { hu: "Időtúllépésnél a Rails exponenciálisan növekvő várakozással újrapróbálja a jobot.", en: "On network timeouts, Active Job automatically backs off and retries cleanly.", zh: "网络超时时自动采用多项式退避重试。" } },
      { line: 6, state: [{ k: "status", v: "Completed" }], out: ["Summarized Hill Station via Solid Queue"], explain: { hu: "Mindez sima SQLite vagy PostgreSQL táblákon fut, külső Redis szerver nélkül!", en: "Backed cleanly by SQLite or PostgreSQL via `FOR UPDATE SKIP LOCKED`—zero Redis required.", zh: "直接依托 SQLite 或 PostgreSQL 运行，彻底告别 Redis 运维负担。" } }
    ],
    quiz: {
      q: { hu: "Miért érdemes `station_id`-t (vagy GlobalID-t) átadni a `perform_later`-nek egy hatalmas Hash helyett?", en: "Why pass `station_id` (or an Active Record object via GlobalID) to `perform_later` instead of a giant snapshot Hash?", zh: "为什么向 `perform_later` 传递 `station_id`（或模型对象）优于传递庞大快照哈希？" },
      opts: [{ hu: "A job futásakor mindig a friss adatbázis-állapotot olvassa be és kicsi a sor-payload", en: "The worker always loads fresh DB state and keeps queue payloads tiny", zh: "执行时读取最新数据库状态，且队列载荷极小" }, { hu: "Az Active Job nem támogatja a számokat", en: "Active Job does not support numbers", zh: "Active Job 不支持数字" }, { hu: "Csak így működik a CSS", en: "Only way CSS works", zh: "只有这样 CSS 才生效" }],
      ans: 0,
      exp: { hu: "Az Active Record objektumok GlobalID-ként szerializálódnak, így a worker mindig friss rekorddal dolgozik.", en: "Active Job serializes models via GlobalID so workers never act on stale snapshots.", zh: "Active Job 通过 GlobalID 序列化模型，防止消费过期数据。" }
    }
  },
  {
    id: "action-mailer-text", num: 23, track: "hotwire", tier: "free",
    title: { hu: "Action Mailer és Action Text", en: "Action Mailer & Action Text", zh: "Action Mailer 邮件与 Action Text 富文本" },
    summary: {
      hu: "Tranzakciós e-mailek aszinkron küldése (`deliver_later`) és gazdag szerkesztés Trix / Action Text-tel.",
      en: "Send asynchronous transactional emails (`deliver_later`) and store rich content with Action Text.",
      zh: "用 `deliver_later` 异步发送事务邮件，并用 Action Text 轻松实现富文本编辑。"
    },
    agenticNote: {
      hu: "Egy autonóm SaaS auditor ágens `deliver_later`-rel küldhet heti biztonsági összefoglalót a fejlesztőcsapatnak.",
      en: "An autonomous SaaS auditor agent can dispatch weekly digest emails effortlessly via `deliver_later`.",
      zh: "自主 SaaS 审计智能体可通过 `deliver_later` 自动向团队发送周报。"
    },
    code: `class AlertMailer < ApplicationMailer\n  def freeze_warning(user, station)\n    @station = station\n    mail(to: user.email, subject: "Freeze alert: #{station.name}")\n  end\nend\n# AlertMailer.freeze_warning(user, hill).deliver_later`,
    steps: [
      { line: 1, state: [{ k: "mailer", v: "AlertMailer#freeze_warning" }], out: [], explain: { hu: "Az Action Mailer pont olyan MVC mintát követ, mint a kontrollerek és nézetek.", en: "Action Mailer mirrors Rails controllers, rendering HTML + text templates cleanly.", zh: "Action Mailer 沿用控制器与视图约定，同时渲染 HTML 与纯文本邮件。" } },
      { line: 6, state: [{ k: "enqueued", v: "Solid Queue mailers" }], out: ["Enqueued ActionMailer::MailDeliveryJob (queue: mailers)"], explain: { hu: "A `deliver_later` a háttérsorba teszi a levelet, így a HTTP válasz azonnal visszatér.", en: "`deliver_later` offloads SMTP delivery to Solid Queue so web requests stay instant.", zh: "`deliver_later` 将发信交给后台队列，避免阻塞 Web 请求。" } }
    ],
    quiz: {
      q: { hu: "Melyik metódust használd éles webes kérésben e-mail küldésre?", en: "Which method should you use to send email during a live web request?", zh: "在在线 Web 请求中发送邮件应调用哪个方法？" },
      opts: [{ hu: "`deliver_later` (háttérfeladatban)", en: "`deliver_later` (via Active Job)", zh: "`deliver_later`（后台异步发送）" }, { hu: "`deliver_now` (blokkolva a kérést)", en: "`deliver_now` (blocking the request)", zh: "`deliver_now`（同步阻塞）" }, { hu: "`sleep 10`", en: "`sleep 10`", zh: "`sleep 10`" }],
      ans: 0,
      exp: { hu: "A `deliver_later` nem blokkolja a felhasználót és automatikusan újrapróbálkozik SMTP hiba esetén.", en: "`deliver_later` keeps requests fast and retries automatically on transient SMTP errors.", zh: "`deliver_later` 既不阻塞响应，还能在 SMTP 抖动时自动重试。" }
    }
  },
  {
    id: "action-cable", num: 24, track: "hotwire", tier: "free",
    title: { hu: "Action Cable & Solid Cable WebSockets", en: "Action Cable & Solid Cable WebSockets", zh: "Action Cable 与 Solid Cable 实时通信" },
    summary: {
      hu: "Kétirányú WebSocket csatornák autentikált kapcsolattal, Rails 8-ban alapértelmezetten Solid Cable adapterrel.",
      en: "Bidirectional WebSockets with authenticated connections powered by Rails 8's Redis-free Solid Cable.",
      zh: "带身份认证的双向 WebSocket 通道，Rails 8 默认由零 Redis 的 Solid Cable 驱动。"
    },
    agenticNote: {
      hu: "A Solid Cable adatbázis-alapú pub/sub üzenetsorral szinkronizálja az AI chat és ágens terminál streameket több Puma worker között.",
      en: "Solid Cable relays real-time AI chat tokens across Puma processes using your existing database—zero extra infrastructure.",
      zh: "Solid Cable 直接通过现有数据库在多个 Puma 进程间转发 AI 实时流，无需额外中间件。"
    },
    code: `class AgentChannel < ApplicationCable::Channel\n  def subscribed\n    run = current_user.agent_runs.find(params[:run_id])\n    stream_for run\n  end\nend`,
    steps: [
      { line: 2, state: [{ k: "auth", v: "current_user.agent_runs.find(...)" }], out: [], explain: { hu: "Mindig a `current_user` hatókörén belül keresd a csatorna erőforrását, hogy más ne hallgathasson le!", en: "Always scope `find` through `current_user` to prevent unauthorized WebSocket eavesdropping.", zh: "务必通过 `current_user` 作用域查询记录，防止越权窃听实时流。" } },
      { line: 3, state: [{ k: "stream", v: "agent_run:99 (Solid Cable)" }], out: ["AgentChannel is streaming from agent_run:99"], explain: { hu: "A `stream_for run` összeköti a kliens WebSocketjét az adott ágens-futás eseményeivel.", en: "`stream_for run` subscribes this socket strictly to that agent run's broadcasts.", zh: "`stream_for run` 将当前连接精准绑定至该智能体运行实例的广播。" } }
    ],
    quiz: {
      q: { hu: "Miért újítás a Rails 8-ban a Solid Cable?", en: "What makes Solid Cable notable in Rails 8?", zh: "Rails 8 中的 Solid Cable 有何核心优势？" },
      opts: [{ hu: "Redis nélkül, közvetlenül SQLite/PostgreSQL adatbázison át futtatja a WebSocket pub/sub-ot", en: "It runs WebSocket pub/sub via SQLite/Postgres with zero Redis required", zh: "无需 Redis，直接基于 SQLite/PostgreSQL 提供 WebSocket 发布订阅" }, { hu: "Lecseréli a HTTP-t", en: "It replaces HTTP", zh: "完全取代 HTTP" }, { hu: "Csak offline működik", en: "Works only offline", zh: "仅支持离线" }],
      ans: 0,
      exp: { hu: "A Solid Trifecta (Solid Queue, Solid Cache, Solid Cable) eltünteti a Redis üzemeltetési költségét.", en: "The Solid Trifecta (Queue, Cache, Cable) eliminates Redis for the vast majority of Rails 8 apps.", zh: "Solid 三件套让绝大多数 Rails 8 应用彻底告别 Redis。" }
    }
  },
  {
    id: "solid-cache-russian-doll", num: 25, track: "hotwire", tier: "free",
    title: { hu: "Solid Cache & Russian Doll Caching", en: "Solid Cache & Russian Doll Caching", zh: "Solid Cache 与俄罗斯套娃缓存" },
    summary: {
      hu: "Lemezalapú nagy kapacitású Solid Cache és önmagát érvénytelenítő töredék-gyorsítótárazás `touch: true`-val.",
      en: "Disk-backed Solid Cache and self-expiring nested fragment caching using `cache` + `touch: true`.",
      zh: "大容量磁盘级 Solid Cache 与借助 `touch: true` 自动失效的嵌套片段缓存。"
    },
    agenticNote: {
      hu: "A `Rails.cache.fetch` remekül gyorsítótárazza a drága LLM összefoglalókat és embedding lekérdezéseket is!",
      en: "`Rails.cache.fetch` backed by Solid Cache lets you cache expensive LLM summaries for days at pennies per GB.",
      zh: "依托 Solid Cache 的 `Rails.cache.fetch` 可低成本长期缓存昂贵的大模型摘要结果。"
    },
    code: `# app/models/reading.rb\nclass Reading < ApplicationRecord\n  belongs_to :station, touch: true\nend\n\n# View: <% cache @station do %> ... <% end %>\n# Cache key includes station.updated_at automatically!`,
    steps: [
      { line: 2, state: [{ k: "touch", v: "station.updated_at bumped" }], out: [], explain: { hu: "Új mérés mentésekor a `touch: true` frissíti a szülő `station.updated_at` időbélyegét.", en: "`touch: true` automatically bumps `station.updated_at` whenever a child reading changes.", zh: "子记录更新时，`touch: true` 自动刷新父站点 `updated_at` 时间戳。" } },
      { line: 5, state: [{ k: "cache_key", v: "stations/3-20261219140000" }], out: ["Cache HIT: views/stations/3-20261219140000 (0.3ms)"], explain: { hu: "Mivel a kulcs tartalmazza az `updated_at`-et, sosem kell kézzel törölni a cache-t!", en: "Key-based expiration automatically invalidates stale HTML with zero manual cache busting.", zh: "基于时间戳的缓存键自动实现失效更新，彻底摆脱手动清理缓存的烦恼。" } }
    ],
    quiz: {
      q: { hu: "Hogyan érvényteleníti automatikusan a Rails Russian Doll Caching a régi HTML töredéket?", en: "How does Rails Russian Doll Caching expire stale HTML automatically?", zh: "Rails 俄罗斯套娃缓存如何自动令旧 HTML 片段失效？" },
      opts: [{ hu: "A modell `cache_key_with_version` kulcsa tartalmazza az `updated_at` időbélyeget", en: "The cache key includes `updated_at` (via `cache_key_with_version`), so updates create a new key", zh: "缓存键内嵌 `updated_at` 时间戳，数据更新即生成新键" }, { hu: "Percenként törli a szervert", en: "Reboots the server every minute", zh: "每分钟重启服务器" }, { hu: "Kézi SQL törléssel", en: "Manual SQL deletes", zh: "手动 SQL 删除" }],
      ans: 0,
      exp: { hu: "A kulcsalapú lejárat + `touch: true` az egyik legrobosztusabb webes gyorsítótár-minta.", en: "Key-based expiration with `touch: true` avoids race conditions and manual invalidation bugs.", zh: "基于键的自动失效配合 `touch: true` 是极其稳健的 Web 缓存方案。" }
    }
  },
  // === TRACK 4: PRODUCTION RAILS 8 (26–27 in Part 1) ===
  {
    id: "rails8-authentication", num: 26, track: "production", tier: "free",
    title: { hu: "Rails 8 Beépített Autentikáció", en: "Rails 8 Built-in Authentication", zh: "Rails 8 原生内置身份认证" },
    summary: {
      hu: "Külső gem nélküli, adatbázis-alapú munkamenetek, `has_secure_password`, `Current.session` és rate limiting.",
      en: "Zero-dependency authentication via `bin/rails g authentication`, `has_secure_password`, and `Current.session`.",
      zh: "无需第三方依赖，通过 `bin/rails g authentication` 一键生成安全会话与密码认证。"
    },
    agenticNote: {
      hu: "Mivel az autentikációs kód teljes egészében a saját repódban él (`app/controllers/concerns/authentication.rb`), a coding ágensek 100%-ban látják és kiterjeszthetik!",
      en: "Because Rails 8 generates transparent auth code right in your repo, AI coding agents can inspect and extend it without fighting black-box gems.",
      zh: "Rails 8 将认证代码直接生成在项目仓库内，编码智能体可完全透明地阅读和扩展。"
    },
    code: `$ bin/rails generate authentication\n# Generates Session, User, Current, SessionsController\nclass SessionsController < ApplicationController\n  rate_limit to: 10, within: 3.minutes, only: :create\n  def create\n    if user = User.authenticate_by(params.permit(:email_address, :password))\n      start_new_session_for(user)\n    end\n  end\nend`,
    steps: [
      { line: 0, state: [{ k: "generated", v: "User + Session + Current" }], out: ["create app/models/session.rb", "create app/controllers/sessions_controller.rb"], explain: { hu: "Egyetlen parancs létrehozza a teljes bcrypt + HTTP-only aláírt sütis bejelentkezési rendszert.", en: "One command generates database-backed sessions, bcrypt passwords, and signed HTTP-only cookies.", zh: "一条命令生成数据库会话、bcrypt 加密与签名 Cookie 完整认证流。" } },
      { line: 3, state: [{ k: "rate_limit", v: "10 req / 3 min" }], out: ["Rate limit armed for SessionsController#create"], explain: { hu: "A Rails 8 beépített `rate_limit` védi a belépési végpontot brute-force támadások ellen.", en: "Built-in Rails 8 `rate_limit` blocks credential stuffing right inside the controller.", zh: "Rails 8 内置 `rate_limit` 直接在控制器层拦截暴力破解。" } },
      { line: 5, state: [{ k: "auth", v: "timing-attack safe" }], out: ["Authenticated -> Current.session active"], explain: { hu: "Az `authenticate_by` konstans idejű jelszóellenőrzéssel védi a felhasználók e-mailjeit az időzítéses támadástól.", en: "`User.authenticate_by` protects against timing attacks that enumerate valid email addresses.", zh: "`User.authenticate_by` 具备恒定时间校验特性，防止邮箱枚举计时攻击。" } }
    ],
    quiz: {
      q: { hu: "Miért jobb a `User.authenticate_by` mint a kézi `find_by` + `authenticate`?", en: "Why is `User.authenticate_by` safer than manual `find_by` + `authenticate`?", zh: "为什么 `User.authenticate_by` 比手写 `find_by` 加 `authenticate` 更安全？" },
      opts: [{ hu: "Megelőzi az időzítéses (timing) e-mail enumerációs támadásokat", en: "It mitigates timing attacks that leak whether an email exists", zh: "防范通过响应时间差探测邮箱是否存在的计时攻击" }, { hu: "Nem használ jelszót", en: "It skips passwords", zh: "不需要密码" }, { hu: "Plaintextben tárolja a jelszót", en: "Stores plaintext passwords", zh: "明文存储密码" }],
      ans: 0,
      exp: { hu: "Hiányzó felhasználónál is futtatja a hash-kalkulációt, így a válaszidő azonos marad.", en: "It runs password hashing even when no user is found so response latency leaks nothing.", zh: "即使用户不存在也会执行等耗时哈希计算，消除响应时间差异。" }
    }
  },
  {
    id: "kamal2-deploy", num: 27, track: "production", tier: "free",
    title: { hu: "Kamal 2 Nulla Állásidejű Telepítés", en: "Kamal 2 Zero-Downtime Deploy", zh: "Kamal 2 零停机容器部署" },
    summary: {
      hu: "Telepítsd a Rails 8 konténert bármilyen Linux VPS-re automatikus Let's Encrypt SSL-lel és `kamal-proxy`-val.",
      en: "Deploy Dockerized Rails 8 to any Linux server with automatic Let's Encrypt TLS via `kamal-proxy`.",
      zh: "使用 `kamal-proxy` 将 Docker 化的 Rails 8 一键部署到任意 Linux 服务器，自带免费 SSL。"
    },
    agenticNote: {
      hu: "A Rails 8 alapértelmezett `Dockerfile` + `config/deploy.yml` lehetővé teszi, hogy az ágensed CI-ből megbízhatóan ellenőrizze a production buildet.",
      en: "Rails 8 ships a tuned multi-stage `Dockerfile` and `config/deploy.yml` ready for zero-downtime `kamal deploy`.",
      zh: "Rails 8 内置优化后的 `Dockerfile` 与 `config/deploy.yml`，一条 `kamal deploy` 即可丝滑上线。"
    },
    code: `# config/deploy.yml\nservice: rails-academy\nimage: ngdgabi/rails-academy\nservers:\n  web: [ 203.0.113.10 ]\nproxy:\n  ssl: true\n  host: rails-academy.dev\n# $ kamal deploy`,
    steps: [
      { line: 2, state: [{ k: "image", v: "ngdgabi/rails-academy" }], out: [], explain: { hu: "A Kamal megépíti a produkciós Docker image-et és feltölti a registry-be.", en: "Kamal builds your production Docker image and pushes it to your container registry.", zh: "Kamal 构建生产镜像并推送到镜像仓库。" } },
      { line: 6, state: [{ k: "TLS", v: "Let's Encrypt auto SSL" }], out: ["kamal-proxy verified GET /up -> 200 OK"], explain: { hu: "A `kamal-proxy` csak azután váltja át a forgalmat az új konténerre, hogy a `/up` 200 OK-t adott!", en: "`kamal-proxy` waits for `/up` to return 200 OK before draining old traffic with zero dropped requests.", zh: "`kamal-proxy` 确认 `/up` 返回 200 OK 后才无缝切流，实现零中断发布。" } },
      { line: 8, state: [{ k: "deploy", v: "LIVE (0ms downtime)" }], out: ["kamal-proxy verified GET /up -> 200 OK", "Deployed rails-academy in 18.4s"], explain: { hu: "PaaS-díjak nélkül, percek alatt élesítheted saját SaaS alkalmazásodat!", en: "Ship production SaaS on affordable VPS hardware with zero PaaS lock-in.", zh: "摆脱高昂 PaaS 锁定，在任意云主机上优雅运行生产级 SaaS。" } }
    ],
    quiz: {
      q: { hu: "Hogyan garantálja a Kamal 2 a nulla állásidőt telepítés közben?", en: "How does Kamal 2 guarantee zero downtime during deployments?", zh: "Kamal 2 在发布期间如何保证零停机？" },
      opts: [{ hu: "Elindítja az új konténert, ellenőrzi a `/up` health-checket, majd átirányítja a `kamal-proxy` forgalmát", en: "Boots the new container, verifies `/up`, then atomically switches `kamal-proxy` traffic", zh: "启动新容器并验证 `/up` 健康检查通过后，由 `kamal-proxy` 原子切流" }, { hu: "Előbb leállítja a régi szervert 5 percre", en: "Stops the old server for 5 minutes first", zh: "先关闭旧服务 5 分钟" }, { hu: "Nem használ Docker konténereket", en: "Does not use Docker", zh: "不使用 Docker" }],
      ans: 0,
      exp: { hu: "Ha az új konténer `/up` ellenőrzése elbukik, a régi verzió zavartalanul tovább szolgálja a felhasználókat.", en: "If the new container fails `/up`, traffic never leaves the healthy previous container.", zh: "若新容器未通过 `/up` 检测，流量完全留在健康的旧容器上。" }
    }
  }
];
