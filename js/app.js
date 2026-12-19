// Ruby on Rails Academy — Main Interactive Application Controller
(function () {
  const I18N = window.RAILS_ACADEMY_I18N;
  const LESSONS = window.RAILS_ACADEMY_LESSONS;
  const GAMES = window.RAILS_ACADEMY_GAMES;
  const BLUEPRINTS = window.RAILS_AGENTIC_BLUEPRINTS;
  const LOGOS = window.RAILS_ACADEMY_LOGOS;
  const BILLING = window.RAILS_ACADEMY_BILLING;

  const PROGRESS_KEY = "rails_academy_progress_v1";
  const LANG_KEY = "rails_academy_lang_v1";
  const THEME_KEY = "rails_academy_theme_v1";

  const state = {
    lang: (() => {
      const urlLang = new URLSearchParams(window.location.search).get("lang");
      if (urlLang && I18N[urlLang]) return urlLang;
      const saved = localStorage.getItem(LANG_KEY);
      return saved && I18N[saved] ? saved : "hu";
    })(),
    theme: localStorage.getItem(THEME_KEY) || "dark",
    trackFilter: "all",
    searchQuery: "",
    activeLessonId: "hello-rails",
    stepIdx: 0,
    playTimer: null,
    heroStepIdx: 0,
    arcadeTab: "weather",
    arcadeScore: 0,
    arcadeStreak: 0,
    gameIndex: { predict: 0, builder: 0, activerecord: 0, agentRouter: 0, mcpLab: 0 },
    builderOrder: [],
    weather: {
      hill: { online: true, temp: -7 },
      park: { online: true, temp: -2 },
      lake: { online: false, temp: 0 }
    },
    activeBlueprintId: "rails-mcp-server",
    bpTab: "code",
    billingCycle: "annual",
    progress: (() => {
      try {
        const raw = localStorage.getItem(PROGRESS_KEY);
        if (raw) return JSON.parse(raw);
      } catch (_) {}
      return { completed: [], xp: 0 };
    })()
  };

  function saveProgress() {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.progress)); } catch (_) {}
  }

  function t(path) {
    const parts = path.split(".");
    let cur = I18N[state.lang];
    for (const p of parts) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, p)) cur = cur[p];
      else return path;
    }
    return cur;
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Single-pass Ruby / Rails / ERB tokenizer (safe against corrupting HTML tags)
  const RUBY_TOKEN_RE = /(#.*$|\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(:[a-zA-Z_]\w*[?!]?)|\b(def|end|class|module|do|if|unless|else|elsif|case|when|in|begin|rescue|ensure|return|yield|require|include|extend|private|protected|public|has_many|belongs_to|has_one_attached|has_neighbors|validates|normalizes|scope|before_action|after_create_commit|rescue_from|rate_limit|render|redirect_to|params|self|true|false|nil|puts|print|raise|queue_as|retry_on|limits_concurrency|gem|source|ruby|group|test|assert_equal|export|default|import|from|static)\b|\b([A-Z][A-Za-z0-9_]*)\b|\b(-?\d+(?:\.\d+)?)\b/g;

  function highlightRuby(line) {
    let out = "";
    let last = 0;
    RUBY_TOKEN_RE.lastIndex = 0;
    let m;
    while ((m = RUBY_TOKEN_RE.exec(line)) !== null) {
      if (m.index > last) out += escapeHtml(line.slice(last, m.index));
      const tok = escapeHtml(m[0]);
      if (m[1]) out += `<span class="cmt">${tok}</span>`;
      else if (m[2]) out += `<span class="str">${tok}</span>`;
      else if (m[3]) out += `<span class="sym">${tok}</span>`;
      else if (m[4]) out += `<span class="kw">${tok}</span>`;
      else if (m[5]) out += `<span class="typ">${tok}</span>`;
      else if (m[6]) out += `<span class="num">${tok}</span>`;
      else out += tok;
      last = m.index + m[0].length;
    }
    if (last < line.length) out += escapeHtml(line.slice(last));
    return out;
  }

  function renderCodeLines(code, activeLine) {
    return code.split("\n").map((ln, idx) => {
      const cls = idx === activeLine ? "code-line active" : "code-line";
      return `<div class="${cls}"><span class="line-num">${idx + 1}</span><span>${highlightRuby(ln)}</span></div>`;
    }).join("");
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("themeToggle").textContent = state.theme === "dark" ? "☀" : "☾";
    try { localStorage.setItem(THEME_KEY, state.theme); } catch (_) {}
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (typeof val === "string") el.textContent = val;
    });
    document.getElementById("lessonSearch").placeholder = t("tracks.searchPlaceholder");
    document.getElementById("mentorInput").placeholder = t("workbench.mentorPlaceholder");
    document.getElementById("waitlistEmail").placeholder = t("pricing.emailPlaceholder");
    document.getElementById("couponInput").placeholder = t("pricing.couponPlaceholder");
    document.getElementById("certNameInput").placeholder = t("cert.namePlaceholder");

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });

    updateHeaderStatus();
    renderHeroStage();
    renderVisualTracks();
    renderTrackFilters();
    renderCurriculumGrid();
    renderWorkbench();
    renderArcadeTabs();
    renderArcadeStage();
    renderAgenticStudio();
    renderPricing();
    renderEcosystem();
  }

  function updateHeaderStatus() {
    document.getElementById("xpDisplay").textContent = `⚡ ${state.progress.xp} XP`;
    const unlocked = BILLING.hasProAccess();
    const pill = document.getElementById("proStatusBtn");
    pill.textContent = unlocked ? "PRO UNLOCKED ✓" : "FREE · PRO ↗";
    pill.classList.toggle("unlocked", unlocked);

    const completedCount = state.progress.completed.length;
    const pct = Math.round((completedCount / LESSONS.length) * 100);
    document.getElementById("progressText").textContent = `${completedCount} / ${LESSONS.length} ${t("tracks.completedOf")}`;
    document.getElementById("progressFill").style.width = `${pct}%`;
    document.getElementById("progressPct").textContent = `${pct}%`;
  }

  // === HERO LIVE PREVIEW DEBUGGER ===
  function renderHeroStage() {
    const lesson = LESSONS.find((l) => l.id === "weather-report") || LESSONS[0];
    const step = lesson.steps[state.heroStepIdx % lesson.steps.length];
    document.getElementById("heroStepLabel").textContent = `${(state.heroStepIdx % lesson.steps.length) + 1} / ${lesson.steps.length}`;
    document.getElementById("heroCodeView").innerHTML = renderCodeLines(lesson.code, step.line);
    document.getElementById("heroExplainText").textContent = step.explain[state.lang];
    document.getElementById("heroTermPreview").textContent = step.out.length ? `irb> ${step.out[step.out.length - 1]}` : "irb> bin/rails runner weather_report.rb";
  }

  // === 4 ILLUSTRATED VISUAL PILLAR CARDS ===
  function renderVisualTracks() {
    const cards = [
      { filter: "mvc", img: "./assets/track-rails-mvc.jpg", tag: "1–25 · MVC & HOTWIRE", title: t("tracks.list.mvc.name"), desc: t("tracks.list.mvc.desc"), agentic: false },
      { filter: "production", img: "./assets/track-rails-weather.jpg", tag: "26–45 · CAPSTONE", title: t("tracks.list.production.name"), desc: t("tracks.list.production.desc"), agentic: false },
      { filter: "agentic", img: "./assets/track-rails-agentic.jpg", tag: "46–51 · AGENTIC AI", title: t("tracks.list.agentic.name"), desc: t("tracks.list.agentic.desc"), agentic: true },
      { filter: "extensions", img: "./assets/pro-rails-vault.jpg", tag: "50–54 · PRO SAAS", title: t("tracks.list.extensions.name"), desc: t("tracks.list.extensions.desc"), agentic: false }
    ];
    document.getElementById("visualTracksGrid").innerHTML = cards.map((c) => `
      <div class="visual-track-card ${c.agentic ? "agentic-card" : ""}" data-jump-track="${c.filter}">
        <div class="visual-track-img"><img src="${c.img}" alt="${escapeHtml(c.title)}" loading="lazy" /></div>
        <div class="visual-track-body">
          <span class="badge ${c.agentic ? "badge-agentic" : "badge-free"}" style="align-self:flex-start;">${c.tag}</span>
          <h3>${escapeHtml(c.title)}</h3>
          <p>${escapeHtml(c.desc)}</p>
        </div>
      </div>
    `).join("");

    document.querySelectorAll("[data-jump-track]").forEach((el) => {
      el.addEventListener("click", () => {
        state.trackFilter = el.getAttribute("data-jump-track");
        renderTrackFilters();
        renderCurriculumGrid();
        document.getElementById("lessonGrid").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function renderTrackFilters() {
    const trackKeys = ["all", "foundations", "mvc", "hotwire", "production", "llm", "agentic", "extensions"];
    const labels = {
      all: t("tracks.allTracks"),
      foundations: t("tracks.list.foundations.name"),
      mvc: t("tracks.list.mvc.name"),
      hotwire: t("tracks.list.hotwire.name"),
      production: t("tracks.list.production.name"),
      llm: t("tracks.list.llm.name"),
      agentic: t("tracks.list.agentic.name"),
      extensions: t("tracks.list.extensions.name")
    };
    document.getElementById("trackFilterPills").innerHTML = trackKeys.map((k) => {
      const cls = `pill ${k === "agentic" ? "teal-pill" : ""} ${state.trackFilter === k ? "active" : ""}`;
      return `<button class="${cls}" data-track="${k}" type="button">${escapeHtml(labels[k])}</button>`;
    }).join("");

    document.querySelectorAll("[data-track]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.trackFilter = btn.dataset.track;
        renderTrackFilters();
        renderCurriculumGrid();
      });
    });
  }

  function renderCurriculumGrid() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = LESSONS.filter((l) => {
      if (state.trackFilter !== "all" && l.track !== state.trackFilter) return false;
      if (q) {
        const hay = `${l.title.hu} ${l.title.en} ${l.title.zh} ${l.summary[state.lang]} ${l.id} ${l.track}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const proUnlocked = BILLING.hasProAccess();
    document.getElementById("lessonGrid").innerHTML = filtered.map((l) => {
      const isDone = state.progress.completed.includes(l.id);
      const isAgentic = l.track === "agentic" || l.track === "llm";
      const isActive = l.id === state.activeLessonId;
      const tierBadge = l.tier === "pro"
        ? `<span class="badge badge-pro">${proUnlocked ? "PRO ✓" : "🔒 PRO"}</span>`
        : `<span class="badge badge-free">${t("tracks.freeBadge")}</span>`;
      const agentBadge = isAgentic ? `<span class="badge badge-agentic">${t("tracks.agenticBadge")}</span>` : "";
      const doneBadge = isDone ? `<span class="badge badge-done">${t("tracks.doneBadge")}</span>` : "";

      return `
        <button class="lesson-card ${isAgentic ? "is-agentic" : ""} ${isActive ? "is-active" : ""}" data-open-lesson="${l.id}" type="button">
          <div class="lesson-card-top">
            <span class="lesson-num">#${String(l.num).padStart(2, "0")} · ${l.steps.length} ${t("tracks.stepCount")}</span>
            <span class="badges">${agentBadge}${tierBadge}${doneBadge}</span>
          </div>
          <h3>${escapeHtml(l.title[state.lang])}</h3>
          <p>${escapeHtml(l.summary[state.lang])}</p>
        </button>
      `;
    }).join("");

    document.querySelectorAll("[data-open-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLesson(btn.getAttribute("data-open-lesson"));
        document.getElementById("workbench").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function openLesson(id) {
    stopAutoPlay();
    state.activeLessonId = id;
    state.stepIdx = 0;
    renderCurriculumGrid();
    renderWorkbench();
  }

  function stopAutoPlay() {
    if (state.playTimer) {
      clearInterval(state.playTimer);
      state.playTimer = null;
    }
  }

  function renderWorkbench() {
    const lesson = LESSONS.find((l) => l.id === state.activeLessonId) || LESSONS[0];
    const isLocked = lesson.tier === "pro" && !BILLING.hasProAccess();
    const isDone = state.progress.completed.includes(lesson.id);

    document.getElementById("wbTitle").textContent = `${lesson.num}. ${lesson.title[state.lang]}`;
    document.getElementById("wbSummary").textContent = lesson.summary[state.lang];
    document.getElementById("wbEyebrow").className = (lesson.track === "agentic" || lesson.track === "llm") ? "eyebrow teal" : "eyebrow";

    const completeBtn = document.getElementById("wbCompleteBtn");
    completeBtn.textContent = isDone ? t("workbench.completedLabel") : t("workbench.markComplete");

    document.getElementById("wbProGate").style.display = isLocked ? "block" : "none";
    document.getElementById("wbBody").style.display = isLocked ? "none" : "grid";
    if (isLocked) return;

    const step = lesson.steps[Math.min(state.stepIdx, lesson.steps.length - 1)];
    document.getElementById("wbStepCounter").textContent = `${state.stepIdx + 1} / ${lesson.steps.length}`;
    document.getElementById("wbCodeView").innerHTML = renderCodeLines(lesson.code, step.line);
    document.getElementById("wbStateChips").innerHTML = step.state.map((st) => `<span class="state-chip"><b>${escapeHtml(st.k)}:</b> ${escapeHtml(st.v)}</span>`).join("");
    document.getElementById("wbTerminalOut").textContent = step.out.length ? step.out.map((o) => `irb> ${o}`).join("\n") : "irb> (no output yet — press Step →)";
    document.getElementById("wbExplainText").textContent = step.explain[state.lang];
    document.getElementById("wbAgenticNote").textContent = lesson.agenticNote[state.lang];
    document.getElementById("wbPlayToggle").textContent = state.playTimer ? t("workbench.btnPause") : t("workbench.btnPlay");

    // Quiz
    const q = lesson.quiz;
    document.getElementById("wbQuizQuestion").textContent = q.q[state.lang];
    const fb = document.getElementById("wbQuizFeedback");
    fb.style.display = "none";
    document.getElementById("wbQuizOptions").innerHTML = q.opts.map((opt, idx) =>
      `<button class="quiz-opt" data-qidx="${idx}" type="button">${escapeHtml(opt[state.lang])}</button>`
    ).join("");
    document.querySelectorAll("#wbQuizOptions .quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = Number(btn.dataset.qidx);
        document.querySelectorAll("#wbQuizOptions .quiz-opt").forEach((b) => b.classList.remove("correct", "wrong"));
        if (picked === q.ans) {
          btn.classList.add("correct");
          fb.style.display = "block";
          fb.style.color = "#4ade80";
          fb.textContent = `${t("workbench.quizCorrect")} — ${q.exp[state.lang]}`;
          markLessonDone(lesson.id, 25);
        } else {
          btn.classList.add("wrong");
          fb.style.display = "block";
          fb.style.color = "#f87171";
          fb.textContent = `${t("workbench.quizWrong")} ${q.exp[state.lang]}`;
        }
      });
    });

    // Mentor quick buttons
    const ma = t("workbench.mentorActions");
    document.getElementById("mentorQuickBtns").innerHTML = Object.entries(ma).map(([k, label]) =>
      `<button class="pill" data-mentor-act="${k}" type="button">${escapeHtml(label)}</button>`
    ).join("");
    document.querySelectorAll("[data-mentor-act]").forEach((btn) => {
      btn.addEventListener("click", () => runRailsMentor(btn.dataset.mentorAct, lesson));
    });
  }

  function markLessonDone(id, bonusXp = 15) {
    if (!state.progress.completed.includes(id)) {
      state.progress.completed.push(id);
      state.progress.xp += bonusXp;
      saveProgress();
      updateHeaderStatus();
      renderCurriculumGrid();
      document.getElementById("wbCompleteBtn").textContent = t("workbench.completedLabel");
    }
  }

  // === RAILS AGENT MENTOR (Deterministic Trilingual + Optional Live BYOK LLM) ===
  async function runRailsMentor(modeOrPrompt, lesson) {
    const out = document.getElementById("mentorResponse");
    const byokUrl = document.getElementById("byokUrl").value.trim();
    const byokKey = document.getElementById("byokKey").value.trim();
    const byokModel = document.getElementById("byokModel").value.trim() || "gpt-4o-mini";

    if (byokUrl && modeOrPrompt.length > 12 && !["mvc", "agentic", "agentsMd", "audit"].includes(modeOrPrompt)) {
      out.textContent = "💎 Connecting to BYOK endpoint...";
      try {
        const res = await fetch(byokUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(byokKey ? { Authorization: `Bearer ${byokKey}` } : {})
          },
          body: JSON.stringify({
            model: byokModel,
            messages: [
              { role: "system", content: `You are the Ruby on Rails 8 Academy Agent Mentor. Reply in ${state.lang}. Current lesson: ${lesson.title[state.lang]}. Code:\n${lesson.code}` },
              { role: "user", content: modeOrPrompt }
            ]
          })
        });
        const data = await res.json();
        const reply = data?.choices?.[0]?.message?.content;
        if (reply) { out.textContent = `💎 ${reply}`; return; }
      } catch (err) {
        out.textContent = `💎 BYOK offline (${err.message}). Falling back to built-in mentor:\n\n`;
      }
    }

    const toolConst = lesson.id.replace(/[^a-z0-9]+/gi, "_");
    const responses = {
      mvc: {
        hu: `💎 Rails 8 MVC & ActiveRecord elemzés (${lesson.title.hu}):\n• Tartsd vékonyan a kontrollereket: bemenet szűrése \`params.expect\`-tel, domain logika modellben/service-ben.\n• Kapcsolt rekordoknál mindig használj \`includes(...)\`-t az N+1 SQL elkerülésére.\n• Tipp: Futtass \`bin/rails console --sandbox\` parancsot élő próbákhoz biztonságosan!`,
        en: `💎 Rails 8 MVC & ActiveRecord Analysis (${lesson.title.en}):\n• Keep controllers skinny: whitelist input with \`params.expect\`, push domain logic into models or Service objects.\n• Prevent N+1 SQL queries with \`includes(...)\` and \`strict_loading\`.\n• Tip: Test queries safely inside \`bin/rails console --sandbox\`!`,
        zh: `💎 Rails 8 MVC 与 ActiveRecord 解析（${lesson.title.zh}）：\n• 保持控制器精简：用 \`params.expect\` 严格过滤参数，将业务逻辑下沉到模型或服务对象。\n• 使用 \`includes(...)\` 与 \`strict_loading\` 杜绝 N+1 SQL。\n• 提示：用 \`bin/rails console --sandbox\` 安全排查线上查询！`
      },
      agentic: {
        hu: `💎 MCP / Solid Queue Eszköz sablon (${lesson.id}):\nTOOLS["${toolConst}"] = ->(args) {\n  # Tenant-szűrt Active Record művelet\n  { ok: true, tool: "${toolConst}", account_id: Current.account&.id }\n}\n\nFuttasd hosszú hívásokat \`ApplicationJob\` (Solid Queue) alatt, és streamelj Turbo Streams-szel!`,
        en: `💎 MCP / Solid Queue Tool Wrapper (${lesson.id}):\nTOOLS["${toolConst}"] = ->(args) {\n  # Tenant-scoped Active Record operation\n  { ok: true, tool: "${toolConst}", account_id: Current.account&.id }\n}\n\nDispatch slow runs via Solid Queue \`ApplicationJob\` and stream results via Turbo Streams!`,
        zh: `💎 MCP / Solid Queue 工具封装（${lesson.id}）：\nTOOLS["${toolConst}"] = ->(args) {\n  # 租户隔离的 Active Record 操作\n  { ok: true, tool: "${toolConst}", account_id: Current.account&.id }\n}\n\n耗时调用放入 Solid Queue 后台任务，并通过 Turbo Streams 实时推送！`
      },
      agentsMd: {
        hu: `💎 Generált AGENTS.md Rails szabály:\n## Rails 8 Academy Rule (${lesson.id})\n- Minden módosítás után futtasd: \`bin/rails test && bin/rubocop && bin/brakeman --no-pager\`.\n- Használj \`params.expect\`, \`where.not(..., nil)\` és \`Current.account\` tenant-szűrést.\n- Kontextus: ${lesson.agenticNote.hu}`,
        en: `💎 Generated AGENTS.md Rails Rule:\n## Rails 8 Academy Rule (${lesson.id})\n- Verify every edit with: \`bin/rails test && bin/rubocop && bin/brakeman --no-pager\`.\n- Enforce \`params.expect\`, \`where.not(..., nil)\`, and \`Current.account\` tenant scoping.\n- Context: ${lesson.agenticNote.en}`,
        zh: `💎 生成的 AGENTS.md Rails 规范：\n## Rails 8 Academy Rule (${lesson.id})\n- 每次修改必须运行：\`bin/rails test && bin/rubocop && bin/brakeman --no-pager\`。\n- 强制使用 \`params.expect\`、\`where.not(..., nil)\` 与 \`Current.account\` 租户作用域。\n- 场景：${lesson.agenticNote.zh}`
      },
      audit: {
        hu: `💎 Rails Biztonsági & N+1 Audit (${lesson.id}):\n• \`.to_i\` előfordulások (nil->0 kockázat): ${(lesson.code.match(/\.to_i\b/g) || []).length}\n• Nyers \`public_send\` / \`eval\` találatok: ${(lesson.code.match(/\b(public_send|eval)\b/g) || []).length}\n• Javaslat: Ellenőrizd a Strong Parameters-t (\`params.expect\`), a \`where.not(col: nil)\` szűrést és a Pundit policy-kat!`,
        en: `💎 Rails Security & N+1 Audit (${lesson.id}):\n• \`.to_i\` occurrences (nil→0 trap check): ${(lesson.code.match(/\.to_i\b/g) || []).length}\n• Raw \`public_send\` / \`eval\` hits: ${(lesson.code.match(/\b(public_send|eval)\b/g) || []).length}\n• Recommendation: Enforce \`params.expect\`, \`includes(...)\`, \`where.not(col: nil)\`, and Pundit policies!`,
        zh: `💎 Rails 安全与 N+1 审计（${lesson.id}）：\n• \`.to_i\` 出现次数（排查 nil→0 陷阱）：${(lesson.code.match(/\.to_i\b/g) || []).length}\n• 高危 \`public_send\` / \`eval\` 次数：${(lesson.code.match(/\b(public_send|eval)\b/g) || []).length}\n• 建议：坚持使用 \`params.expect\`、\`includes(...)\`、\`where.not(col: nil)\` 与 Pundit 鉴权！`
      }
    };

    if (responses[modeOrPrompt]) {
      out.textContent = responses[modeOrPrompt][state.lang];
    } else {
      out.textContent = `💎 [${lesson.title[state.lang]}] ${lesson.agenticNote[state.lang]}\n\n→ Query: "${modeOrPrompt}"\n→ Tip: Configure a local LM Studio (127.0.0.1:1234) or OpenAI-compatible BYOK URL below for live conversational answers!`;
    }
  }

  // === INTERACTIVE ARCADE (6 Playable Modes) ===
  function renderArcadeTabs() {
    const tabs = t("arcade.tabs");
    document.getElementById("arcadeTabs").innerHTML = Object.entries(tabs).map(([k, label]) =>
      `<button class="pill ${k === "agentRouter" || k === "mcpLab" ? "teal-pill" : ""} ${state.arcadeTab === k ? "active" : ""}" data-atab="${k}" type="button">${escapeHtml(label)}</button>`
    ).join("");
    document.querySelectorAll("[data-atab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.arcadeTab = btn.dataset.atab;
        renderArcadeTabs();
        renderArcadeStage();
      });
    });
    document.getElementById("arcadeScorePill").textContent = `🏆 ${state.arcadeScore}`;
    document.getElementById("arcadeStreakPill").textContent = `🔥 ${state.arcadeStreak}`;
  }

  function renderArcadeStage() {
    const stage = document.getElementById("arcadeStage");
    if (state.arcadeTab === "weather") return renderWeatherDesk(stage);
    if (state.arcadeTab === "builder") return renderCodeBuilder(stage);
    if (state.arcadeTab === "predict") return renderQuizGame(stage, "predict");
    if (state.arcadeTab === "activerecord") return renderQuizGame(stage, "activerecord");
    if (state.arcadeTab === "agentRouter") return renderQuizGame(stage, "agentRouter");
    if (state.arcadeTab === "mcpLab") return renderQuizGame(stage, "mcpLab");
  }

  function renderWeatherDesk(stage) {
    const w = state.weather;
    const wt = t("arcade.weather");
    const stations = [
      { key: "hill", label: wt.hill, rubyName: "Hill" },
      { key: "park", label: wt.park, rubyName: "Park" },
      { key: "lake", label: wt.lake, rubyName: "Lake" }
    ];

    const active = stations
      .filter((s) => w[s.key].online)
      .map((s) => ({ name: s.label, rubyName: s.rubyName, temp: w[s.key].temp }));
    // Deterministic Ruby sort_by { |r| [-r.temp_c, r.station] }
    active.sort((a, b) => (b.temp - a.temp) || a.rubyName.localeCompare(b.rubyName));
    const winner = active.length ? active[0] : null;
    const ties = winner ? active.filter((a) => a.temp === winner.temp) : [];

    const rubyLiteral = stations.map((s) => {
      const st = w[s.key];
      return `  StationReading.new(station: "${s.rubyName}", temp_c: ${st.online ? st.temp : "nil"}),`;
    }).join("\n");

    const liveCode = `readings = [\n${rubyLiteral}\n]\nwinner = readings.reject { |r| r.temp_c.nil? }.min_by { |r| [-r.temp_c, r.station] }\n# ActiveRecord: Reading.where.not(temp_c: nil).order(temp_c: :desc, station: :asc).first\n# => ${winner ? `#<data StationReading station="${winner.rubyName}", temp_c=${winner.temp}>` : "nil"}`;

    stage.innerHTML = `
      <div style="margin-bottom:20px;">
        <h3 style="margin:0 0 6px; font-size:22px; font-weight:500;">${escapeHtml(wt.title)}</h3>
        <p style="margin:0 0 14px; color:var(--color-muted); font-size:14.5px;">${escapeHtml(wt.desc)}</p>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button class="pill" data-wpreset="cold" type="button">${escapeHtml(wt.presetCold)}</button>
          <button class="pill" data-wpreset="tie" type="button">${escapeHtml(wt.presetTie)}</button>
          <button class="pill" data-wpreset="zero" type="button">${escapeHtml(wt.presetZero)}</button>
          <button class="pill teal-pill" data-wpreset="outage" type="button">${escapeHtml(wt.presetOutage)}</button>
        </div>
      </div>

      <div class="weather-grid">
        <div>
          ${stations.map((s) => {
            const st = w[s.key];
            return `
              <div class="sensor-card">
                <div class="sensor-head">
                  <strong>${escapeHtml(s.label)}</strong>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span class="mono" style="font-size:13px; color:${st.online ? "var(--color-scarlet)" : "var(--color-subtle)"};">
                      ${st.online ? `${st.temp}°C` : "nil"}
                    </span>
                    <button class="pill ${st.online ? "active" : ""}" data-wtoggle="${s.key}" type="button">
                      ${st.online ? escapeHtml(wt.online) : escapeHtml(wt.offline)}
                    </button>
                  </div>
                </div>
                <input class="sensor-slider" type="range" min="-20" max="40" value="${st.temp}" ${st.online ? "" : "disabled"} data-wslider="${s.key}" />
              </div>
            `;
          }).join("")}
        </div>

        <div>
          <div class="winner-banner ${winner ? "" : "outage"}">
            <div class="mono" style="font-size:11px; text-transform:uppercase; color:var(--color-muted);">${escapeHtml(wt.winnerLabel)}</div>
            <div style="font-size:22px; font-weight:500; margin-top:4px;">
              ${winner ? `${escapeHtml(winner.name)} · ${winner.temp}°C ${ties.length > 1 ? "(Tie — A–Z sort_by)" : ""}` : escapeHtml(wt.noData)}
            </div>
          </div>
          <div class="code-viewer" style="border-radius:8px; border:1px solid var(--color-rule);">${renderCodeLines(liveCode, 5)}</div>
          <p style="margin:12px 0 0; font-size:13px; color:var(--color-muted); line-height:1.55;">💡 ${escapeHtml(wt.bugNote)}</p>
        </div>
      </div>
    `;

    stage.querySelectorAll("[data-wtoggle]").forEach((b) => {
      b.addEventListener("click", () => {
        const k = b.dataset.wtoggle;
        state.weather[k].online = !state.weather[k].online;
        renderArcadeStage();
      });
    });
    stage.querySelectorAll("[data-wslider]").forEach((sl) => {
      sl.addEventListener("input", () => {
        state.weather[sl.dataset.wslider].temp = Number(sl.value);
        renderArcadeStage();
      });
    });
    stage.querySelectorAll("[data-wpreset]").forEach((b) => {
      b.addEventListener("click", () => {
        const p = b.dataset.wpreset;
        if (p === "cold") state.weather = { hill: { online: true, temp: -7 }, park: { online: true, temp: -2 }, lake: { online: false, temp: 0 } };
        if (p === "tie") state.weather = { hill: { online: true, temp: 18 }, park: { online: true, temp: 18 }, lake: { online: true, temp: 12 } };
        if (p === "zero") state.weather = { hill: { online: true, temp: 0 }, park: { online: true, temp: -4 }, lake: { online: false, temp: 0 } };
        if (p === "outage") state.weather = { hill: { online: false, temp: 0 }, park: { online: false, temp: 0 }, lake: { online: false, temp: 0 } };
        renderArcadeStage();
      });
    });
  }

  function renderCodeBuilder(stage) {
    const idx = state.gameIndex.builder % GAMES.builder.length;
    const item = GAMES.builder[idx];
    if (state.builderOrder.length !== item.correctLines.length) {
      state.builderOrder = [...item.scrambledOrder];
    }
    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <h3 style="margin:0; font-size:20px; font-weight:500;">${escapeHtml(item.title[state.lang])} (${idx + 1}/${GAMES.builder.length})</h3>
        <button class="btn-secondary btn-sm" id="cbNext" type="button">${escapeHtml(t("arcade.nextChallenge"))} →</button>
      </div>
      <div id="cbRows">
        ${state.builderOrder.map((origIdx, pos) => `
          <div class="builder-row">
            <span>${highlightRuby(item.correctLines[origIdx])}</span>
            <div style="display:flex; gap:6px;">
              <button class="btn-secondary btn-sm" data-move-up="${pos}" type="button">↑</button>
              <button class="btn-secondary btn-sm" data-move-dn="${pos}" type="button">↓</button>
            </div>
          </div>
        `).join("")}
      </div>
      <div style="display:flex; gap:10px; margin-top:14px; align-items:center; flex-wrap:wrap;">
        <button class="btn-primary btn-sm" id="cbCheck" type="button">${escapeHtml(t("arcade.checkAnswer"))}</button>
        <span style="font-size:13px; color:var(--color-muted);">💡 ${escapeHtml(item.hint[state.lang])}</span>
      </div>
      <div id="cbResult" style="margin-top:12px; font-size:14px;"></div>
    `;

    stage.querySelectorAll("[data-move-up]").forEach((b) => {
      b.addEventListener("click", () => {
        const p = Number(b.dataset.moveUp);
        if (p > 0) {
          [state.builderOrder[p - 1], state.builderOrder[p]] = [state.builderOrder[p], state.builderOrder[p - 1]];
          renderArcadeStage();
        }
      });
    });
    stage.querySelectorAll("[data-move-dn]").forEach((b) => {
      b.addEventListener("click", () => {
        const p = Number(b.dataset.moveDn);
        if (p < state.builderOrder.length - 1) {
          [state.builderOrder[p + 1], state.builderOrder[p]] = [state.builderOrder[p], state.builderOrder[p + 1]];
          renderArcadeStage();
        }
      });
    });
    document.getElementById("cbCheck").addEventListener("click", () => {
      const ok = state.builderOrder.every((v, i) => v === i);
      const res = document.getElementById("cbResult");
      if (ok) {
        state.arcadeScore += 20;
        state.arcadeStreak += 1;
        state.progress.xp += 20;
        saveProgress();
        updateHeaderStatus();
        renderArcadeTabs();
        res.style.color = "#4ade80";
        res.textContent = "✓ Idiomatic Rails 8! +20 XP";
      } else {
        state.arcadeStreak = 0;
        renderArcadeTabs();
        res.style.color = "#f87171";
        res.textContent = "✕ Not in valid Ruby/Rails order yet — check class, method & end nesting!";
      }
    });
    document.getElementById("cbNext").addEventListener("click", () => {
      state.gameIndex.builder += 1;
      state.builderOrder = [];
      renderArcadeStage();
    });
  }

  function renderQuizGame(stage, kind) {
    const bank = GAMES[kind];
    const idx = state.gameIndex[kind] % bank.length;
    const item = bank[idx];
    const promptText = item.prompt ? item.prompt[state.lang] : (item.scenario ? item.scenario[state.lang] : (item.question ? item.question[state.lang] : ""));
    const titleText = item.title ? item.title[state.lang] : `${t("arcade.tabs." + kind)} #${idx + 1}`;

    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <h3 style="margin:0; font-size:20px; font-weight:500;">${escapeHtml(titleText)} (${idx + 1}/${bank.length})</h3>
        <button class="btn-secondary btn-sm" id="qgNext" type="button">${escapeHtml(t("arcade.nextChallenge"))} →</button>
      </div>
      ${promptText ? `<p style="margin:0 0 14px; font-size:15px;">${escapeHtml(promptText)}</p>` : ""}
      ${item.code ? `<div class="code-viewer" style="border-radius:8px; margin-bottom:16px; border:1px solid var(--color-rule);">${renderCodeLines(item.code, -1)}</div>` : ""}
      <div class="quiz-options">
        ${item.options.map((opt, i) => {
          const lbl = typeof opt === "string" ? opt : opt[state.lang];
          return `<button class="quiz-opt" data-gopt="${i}" type="button">${escapeHtml(lbl)}</button>`;
        }).join("")}
      </div>
      <div id="qgFeedback" style="margin-top:14px; font-size:14px;"></div>
    `;

    stage.querySelectorAll("[data-gopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = Number(btn.dataset.gopt);
        const fb = document.getElementById("qgFeedback");
        stage.querySelectorAll("[data-gopt]").forEach((b) => b.classList.remove("correct", "wrong"));
        if (picked === item.answer) {
          btn.classList.add("correct");
          state.arcadeScore += 15;
          state.arcadeStreak += 1;
          state.progress.xp += 15;
          saveProgress();
          updateHeaderStatus();
          renderArcadeTabs();
          fb.style.color = "#4ade80";
          fb.textContent = `✓ +15 XP — ${item.explain[state.lang]}`;
        } else {
          btn.classList.add("wrong");
          state.arcadeStreak = 0;
          renderArcadeTabs();
          fb.style.color = "#f87171";
          fb.textContent = `✕ ${item.explain[state.lang]}`;
        }
      });
    });

    document.getElementById("qgNext").addEventListener("click", () => {
      state.gameIndex[kind] += 1;
      renderArcadeStage();
    });
  }

  // === AGENTIC RAILS BLUEPRINT STUDIO ===
  function renderAgenticStudio() {
    const proUnlocked = BILLING.hasProAccess();
    document.getElementById("blueprintList").innerHTML = BLUEPRINTS.map((bp) => `
      <button class="blueprint-item ${bp.id === state.activeBlueprintId ? "active" : ""}" data-bp="${bp.id}" type="button">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span class="badge ${bp.tier === "pro" ? "badge-pro" : "badge-agentic"}">${escapeHtml(bp.tag)}</span>
          ${bp.tier === "pro" ? `<span class="mono" style="font-size:11px; color:#fbbf24;">${proUnlocked ? "PRO ✓" : "🔒 PRO"}</span>` : ""}
        </div>
        <strong style="display:block; font-size:15px; font-weight:500; margin-bottom:4px;">${escapeHtml(bp.title[state.lang])}</strong>
        <span style="font-size:12.5px; color:var(--color-muted);">${escapeHtml(bp.summary[state.lang])}</span>
      </button>
    `).join("");

    document.querySelectorAll("[data-bp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeBlueprintId = btn.dataset.bp;
        renderAgenticStudio();
      });
    });

    const bp = BLUEPRINTS.find((b) => b.id === state.activeBlueprintId) || BLUEPRINTS[0];
    document.getElementById("bpWindowTitle").textContent = `${bp.id} · ${bp.tag}`;

    const tabs = [
      { id: "code", label: t("agenticStudio.tabCode") },
      { id: "gemfile", label: t("agenticStudio.tabGemfile") },
      { id: "agents", label: t("agenticStudio.tabAgents") },
      { id: "flow", label: t("agenticStudio.tabArch") }
    ];
    document.getElementById("bpTabs").innerHTML = tabs.map((tb) =>
      `<button class="bp-tab ${state.bpTab === tb.id ? "active" : ""}" data-bptab="${tb.id}" type="button">${escapeHtml(tb.label)}</button>`
    ).join("");
    document.querySelectorAll("[data-bptab]").forEach((b) => {
      b.addEventListener("click", () => {
        state.bpTab = b.dataset.bptab;
        renderAgenticStudio();
      });
    });

    const area = document.getElementById("bpContentArea");
    if (bp.tier === "pro" && !proUnlocked) {
      area.innerHTML = `
        <div style="padding:36px; text-align:center;">
          <span class="badge badge-pro">PRO BLUEPRINT KIT</span>
          <h4 style="margin:12px 0 8px; font-size:20px; font-weight:500;">${escapeHtml(bp.title[state.lang])}</h4>
          <p style="color:var(--color-muted); max-width:480px; margin:0 auto 18px; font-size:14px;">${escapeHtml(t("agenticStudio.proKitNote"))}</p>
          <button class="btn-primary btn-sm" id="bpUnlockBtn" type="button">${escapeHtml(t("workbench.proUnlockBtn"))}</button>
        </div>
      `;
      document.getElementById("bpUnlockBtn").addEventListener("click", openUpgradeModal);
      return;
    }

    if (state.bpTab === "flow") {
      area.innerHTML = `<div class="flow-steps">${bp.flow[state.lang].map((s) => `<div class="flow-step-box">${escapeHtml(s)}</div>`).join("")}</div>`;
    } else {
      const src = state.bpTab === "gemfile" ? bp.gemfile : (state.bpTab === "agents" ? bp.agentsMd : bp.code);
      area.innerHTML = `<div class="code-viewer">${renderCodeLines(src, -1)}</div>`;
    }
  }

  // === PRICING & PAID LAUNCH RENDERING ===
  function renderPricing() {
    const unlocked = BILLING.hasProAccess();
    const cb = document.getElementById("founderPreviewCheckbox");
    cb.checked = BILLING.getState().founderPreview;
    document.getElementById("founderStateText").textContent = unlocked ? t("pricing.founderActive") : t("pricing.founderInactive");
    document.getElementById("founderStateText").style.color = unlocked ? "var(--color-teal-signal)" : "var(--color-muted)";

    document.getElementById("billMonthly").classList.toggle("active", state.billingCycle === "monthly");
    document.getElementById("billAnnual").classList.toggle("active", state.billingCycle === "annual");

    const plans = [
      { key: "free", rec: false },
      { key: "pro", rec: true },
      { key: "team", rec: false }
    ];
    document.getElementById("planGrid").innerHTML = plans.map(({ key, rec }) => {
      const p = t(`pricing.plans.${key}`);
      const price = state.billingCycle === "annual" ? p.priceYr : p.priceMo;
      return `
        <div class="plan-card ${rec ? "recommended" : ""}">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:18px; font-weight:500;">${escapeHtml(p.name)}</strong>
              ${p.badge ? `<span class="badge badge-pro">${escapeHtml(p.badge)}</span>` : ""}
            </div>
            <p style="margin:6px 0 0; font-size:13px; color:var(--color-muted);">${escapeHtml(p.audience)}</p>
          </div>
          <div>
            <span class="plan-price">${escapeHtml(price)}</span>
            <span style="font-size:13px; color:var(--color-muted);"> ${escapeHtml(p.period)}</span>
          </div>
          <button class="plan-action" data-select-plan="${key}" type="button">${escapeHtml(p.cta)}</button>
          <div style="font-size:12px; color:var(--color-subtle);">${escapeHtml(p.helper)}</div>
          <hr style="border:0; border-top:1px solid var(--color-rule); margin:0;" />
          <ul class="plan-features">${p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
        </div>
      `;
    }).join("");

    document.querySelectorAll("[data-select-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.selectPlan === "free") {
          document.getElementById("curriculum").scrollIntoView({ behavior: "smooth" });
        } else {
          openUpgradeModal();
        }
      });
    });

    const rows = [
      ["Core Ruby & Rails 8 Curriculum (49 free lessons)", "✓", "✓", "✓"],
      ["Trilingual UI (HU / EN / 中文)", "✓", "✓", "✓"],
      ["Weather Desk nil vs 0°C Simulator & 6-Lab Arcade", "✓", "✓", "✓"],
      ["Agentic Rails Foundations (ReAct, MCP, Solid Queue, Minitest Loop)", "✓", "✓", "✓"],
      ["Pro Labs (pgvector RAG, Pundit Policy, Perf Indexing, Stripe/Pay, SaaS Auditor)", "—", "✓", "✓"],
      ["Rails AI Mentor (BYOK + Cloud Proxy Ready)", "BYOK", "Unlimited", "Unlimited"],
      ["Verified Trilingual Certificate (SVG / Print)", "—", "✓", "✓"],
      ["Team LMS Analytics, Custom Tracks & SSO/SAML", "—", "—", "✓"]
    ];
    document.getElementById("compareTable").innerHTML = `
      <thead><tr><th>Capability</th><th>Community</th><th>Pro Builder</th><th>Team / Academy</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td style="color:var(--color-scarlet);">${r[2]}</td><td style="color:var(--color-teal-signal);">${r[3]}</td></tr>`).join("")}</tbody>
    `;
  }

  // === OFFICIAL ECOSYSTEM & SOCIAL LOGOS ===
  function renderEcosystem() {
    const orgs = [
      { logo: "ruby", name: "Ruby 3.4", desc: "ruby-lang.org · Expressive Core & YJIT", url: "https://www.ruby-lang.org/" },
      { logo: "rails", name: "Ruby on Rails 8", desc: "rubyonrails.org · Official Guides", url: "https://guides.rubyonrails.org/" },
      { logo: "hotwire", name: "Hotwire (Turbo & Stimulus)", desc: "HTML-over-the-Wire Reactive UI", url: "https://hotwired.dev/" },
      { logo: "kamal", name: "Kamal 2", desc: "Zero-Downtime Docker Deploy", url: "https://kamal-deploy.org/" },
      { logo: "postgres", name: "PostgreSQL & pgvector", desc: "Production RDBMS & Active Record RAG", url: "https://www.postgresql.org/" },
      { logo: "sqlite", name: "SQLite WAL", desc: "Rails 8 Default Production & Solid Trifecta", url: "https://www.sqlite.org/" },
      { logo: "mcp", name: "Model Context Protocol", desc: "Open Agent Tool Standard", url: "https://modelcontextprotocol.io/" },
      { logo: "anthropic", name: "Anthropic Claude", desc: "Official Ruby SDK & Tool Schemas", url: "https://www.anthropic.com/" },
      { logo: "openai", name: "OpenAI / RubyLLM", desc: "Streaming Completions & Turbo UI", url: "https://platform.openai.com/" },
      { logo: "stripe", name: "Stripe & Pay Gem", desc: "Paid Launch Checkout & Webhooks", url: "https://stripe.com/" },
      { logo: "figma", name: "Figma Design System", desc: "Rails Academy UI Tokens & Screens", url: "https://www.figma.com/design/VNVxE4joyfd9GcjyYGfdf1" },
      { logo: "refero", name: "Refero Design", desc: "Sourcegraph Crimson Obsidian Craft", url: "https://refero.design/" },
      { logo: "github", name: "GitHub Repository", desc: "ngdgabi/rails-academy Open Source", url: "https://github.com/ngdgabi/rails-academy" }
    ];
    document.getElementById("ecosystemGrid").innerHTML = orgs.map((o) => `
      <a class="org-card" href="${o.url}" target="_blank" rel="noopener">
        <span class="org-logo">${LOGOS[o.logo]}</span>
        <span class="org-meta"><b>${escapeHtml(o.name)}</b><span>${escapeHtml(o.desc)}</span></span>
      </a>
    `).join("");

    const socials = [
      { logo: "github", name: "GitHub", url: "https://github.com/ngdgabi/rails-academy" },
      { logo: "youtube", name: "Rails World YouTube", url: "https://www.youtube.com/@RubyonRails" },
      { logo: "discord", name: "Ruby on Rails Discord", url: "https://discord.gg/rubyonrails" },
      { logo: "x", name: "X / Twitter", url: "https://x.com/rails" },
      { logo: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/company/rails-foundation/" }
    ];
    document.getElementById("footerSocials").innerHTML = socials.map((s) =>
      `<a class="social-pill" href="${s.url}" target="_blank" rel="noopener" title="${s.name}" aria-label="${s.name}">${LOGOS[s.logo]}</a>`
    ).join("");
    document.getElementById("footerOrgLinks").innerHTML = socials.map((s) =>
      `<li><a href="${s.url}" target="_blank" rel="noopener">${LOGOS[s.logo]} <span>${s.name}</span></a></li>`
    ).join("");
  }

  // === CERTIFICATE SVG GENERATOR (PRO FEATURE) ===
  function downloadCertificate() {
    if (!BILLING.hasProAccess()) {
      openUpgradeModal();
      return;
    }
    const name = document.getElementById("certNameInput").value.trim() || "Rails Academy Builder";
    const completed = state.progress.completed.length;
    const dateStr = new Date().toISOString().slice(0, 10);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <rect width="1200" height="800" fill="#0c090a"/>
      <rect x="36" y="36" width="1128" height="728" fill="#161113" stroke="#cc0000" stroke-width="2.5"/>
      <rect x="52" y="52" width="1096" height="696" fill="none" stroke="rgba(244,63,94,0.28)" stroke-width="1"/>
      <text x="600" y="150" fill="#f43f5e" font-family="monospace" font-size="20" text-anchor="middle" letter-spacing="6">RUBY ON RAILS ACADEMY · HU / EN / 中文</text>
      <text x="600" y="240" fill="#faf6f7" font-family="sans-serif" font-size="48" font-weight="600" text-anchor="middle">Certificate of Completion</text>
      <text x="600" y="320" fill="#c2b6ba" font-family="sans-serif" font-size="22" text-anchor="middle">Awarded for Ruby on Rails 8 &amp; Agentic SaaS Engineering to</text>
      <text x="600" y="420" fill="#faf6f7" font-family="sans-serif" font-size="56" font-weight="500" text-anchor="middle">${escapeHtml(name)}</text>
      <line x1="300" y1="455" x2="900" y2="455" stroke="#14b8a6" stroke-width="2"/>
      <text x="600" y="525" fill="#5eead4" font-family="monospace" font-size="20" text-anchor="middle">Progress: ${completed}/54 Lessons · ${state.progress.xp} XP · Issued ${dateStr}</text>
      <text x="600" y="670" fill="#8f8085" font-family="monospace" font-size="16" text-anchor="middle">RAILS ACADEMY PRO VERIFIED · github.com/ngdgabi/rails-academy</text>
    </svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rails-academy-certificate-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function openUpgradeModal() {
    document.getElementById("upgradeModal").classList.add("open");
  }

  function closeUpgradeModal() {
    document.getElementById("upgradeModal").classList.remove("open");
  }

  // === INITIALIZE EVENTS ===
  function init() {
    document.getElementById("brandLogoSlot").innerHTML = LOGOS.ruby;
    document.getElementById("footerLogoSlot").innerHTML = LOGOS.ruby;

    applyTheme();
    applyI18n();

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        try { localStorage.setItem(LANG_KEY, state.lang); } catch (_) {}
        applyI18n();
      });
    });

    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
    });

    document.getElementById("heroStartBtn").addEventListener("click", () => {
      openLesson("hello-rails");
      document.getElementById("workbench").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("heroStepBtn").addEventListener("click", () => {
      state.heroStepIdx += 1;
      renderHeroStage();
    });

    document.getElementById("heroOpenWeatherBtn").addEventListener("click", () => {
      state.arcadeTab = "weather";
      renderArcadeTabs();
      renderArcadeStage();
      document.getElementById("arcade").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("lessonSearch").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCurriculumGrid();
    });

    document.getElementById("exportProgressBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state.progress, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "rails-academy-progress.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      state.progress = { completed: [], xp: 0 };
      saveProgress();
      updateHeaderStatus();
      renderCurriculumGrid();
      renderWorkbench();
    });

    // Workbench step controls
    document.getElementById("wbStepNext").addEventListener("click", () => {
      const l = LESSONS.find((x) => x.id === state.activeLessonId);
      state.stepIdx = (state.stepIdx + 1) % l.steps.length;
      renderWorkbench();
    });
    document.getElementById("wbStepBack").addEventListener("click", () => {
      const l = LESSONS.find((x) => x.id === state.activeLessonId);
      state.stepIdx = (state.stepIdx - 1 + l.steps.length) % l.steps.length;
      renderWorkbench();
    });
    document.getElementById("wbResetSteps").addEventListener("click", () => {
      stopAutoPlay();
      state.stepIdx = 0;
      renderWorkbench();
    });
    document.getElementById("wbPlayToggle").addEventListener("click", () => {
      if (state.playTimer) {
        stopAutoPlay();
        renderWorkbench();
      } else {
        const l = LESSONS.find((x) => x.id === state.activeLessonId);
        state.playTimer = setInterval(() => {
          state.stepIdx = (state.stepIdx + 1) % l.steps.length;
          renderWorkbench();
        }, 1700);
        renderWorkbench();
      }
    });
    document.getElementById("wbCopyBtn").addEventListener("click", () => {
      const l = LESSONS.find((x) => x.id === state.activeLessonId);
      navigator.clipboard?.writeText(l.code);
      const b = document.getElementById("wbCopyBtn");
      b.textContent = t("workbench.copied");
      setTimeout(() => { b.textContent = t("workbench.btnCopy"); }, 1200);
    });
    document.getElementById("wbPrevLesson").addEventListener("click", () => {
      const idx = LESSONS.findIndex((x) => x.id === state.activeLessonId);
      openLesson(LESSONS[(idx - 1 + LESSONS.length) % LESSONS.length].id);
    });
    document.getElementById("wbNextLesson").addEventListener("click", () => {
      const idx = LESSONS.findIndex((x) => x.id === state.activeLessonId);
      openLesson(LESSONS[(idx + 1) % LESSONS.length].id);
    });
    document.getElementById("wbCompleteBtn").addEventListener("click", () => {
      markLessonDone(state.activeLessonId, 15);
    });
    document.getElementById("wbOpenUpgradeBtn").addEventListener("click", openUpgradeModal);

    // Mentor send
    document.getElementById("mentorSendBtn").addEventListener("click", () => {
      const input = document.getElementById("mentorInput");
      const val = input.value.trim();
      if (!val) return;
      const l = LESSONS.find((x) => x.id === state.activeLessonId);
      runRailsMentor(val, l);
      input.value = "";
    });

    // Blueprint copy
    document.getElementById("bpCopyBtn").addEventListener("click", () => {
      const bp = BLUEPRINTS.find((b) => b.id === state.activeBlueprintId);
      const src = state.bpTab === "gemfile" ? bp.gemfile : (state.bpTab === "agents" ? bp.agentsMd : bp.code);
      navigator.clipboard?.writeText(src);
      const b = document.getElementById("bpCopyBtn");
      b.textContent = t("workbench.copied");
      setTimeout(() => { b.textContent = t("agenticStudio.copySnippet"); }, 1200);
    });

    // Pricing & Founder Preview
    document.getElementById("billMonthly").addEventListener("click", () => { state.billingCycle = "monthly"; renderPricing(); });
    document.getElementById("billAnnual").addEventListener("click", () => { state.billingCycle = "annual"; renderPricing(); });
    document.getElementById("founderPreviewCheckbox").addEventListener("change", (e) => {
      BILLING.setFounderPreview(e.target.checked);
      updateHeaderStatus();
      renderCurriculumGrid();
      renderWorkbench();
      renderAgenticStudio();
      renderPricing();
    });

    // Modal
    document.getElementById("proStatusBtn").addEventListener("click", openUpgradeModal);
    document.getElementById("footerOpenModalLink").addEventListener("click", (e) => { e.preventDefault(); openUpgradeModal(); });
    document.getElementById("modalCloseBtn").addEventListener("click", closeUpgradeModal);
    document.getElementById("upgradeModal").addEventListener("click", (e) => {
      if (e.target.id === "upgradeModal") closeUpgradeModal();
    });
    document.getElementById("applyCouponBtn").addEventListener("click", () => {
      const hit = BILLING.validateCoupon(document.getElementById("couponInput").value);
      const st = document.getElementById("couponStatus");
      if (hit) {
        st.style.color = "#4ade80";
        st.textContent = `✓ ${t("pricing.couponApplied")} (${hit.label})`;
      } else {
        st.style.color = "#f87171";
        st.textContent = t("pricing.couponInvalid");
      }
    });
    document.getElementById("joinWaitlistBtn").addEventListener("click", async () => {
      const email = document.getElementById("waitlistEmail").value.trim() || "early-access@rails-academy.dev";
      await BILLING.startCheckout("pro", state.billingCycle, email);
      document.getElementById("waitlistFeedback").textContent = `✓ ${t("pricing.waitlistSuccess")}`;
    });
    document.getElementById("unlockDemoBtn").addEventListener("click", () => {
      BILLING.setFounderPreview(true);
      updateHeaderStatus();
      renderCurriculumGrid();
      renderWorkbench();
      renderAgenticStudio();
      renderPricing();
      closeUpgradeModal();
    });

    document.getElementById("certDownloadBtn").addEventListener("click", downloadCertificate);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
