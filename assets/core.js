// Shared helpers for every page: language, dates, storage, sharing, page layout.
(function () {
  const LANGS = ["en", "ja", "zh"];
  const LANG_LABELS = { en: "EN", ja: "日本語", zh: "中文" };
  const GAMES = [
    { id: "shukatsu", path: "shukatsu/", name: "shukatsuName", desc: "shukatsuDesc", daily: false, ja: true },
    { id: "seishun", path: "seishun/", name: "seishunName", desc: "seishunDesc", daily: false, ja: true },
    { id: "oshikatsu", path: "oshikatsu/", name: "oshikatsuName", desc: "oshikatsuDesc", daily: false, ja: true },
    { id: "tsugaku", path: "tsugaku/", name: "tsugakuName", desc: "tsugakuDesc", daily: false, ja: true },
    { id: "trivia", path: "trivia/", name: "triviaName", desc: "triviaDesc", daily: true },
    { id: "timeline", path: "timeline/", name: "timelineName", desc: "timelineDesc", daily: true },
    { id: "shindan", path: "shindan/", name: "shindanName", desc: "shindanDesc", daily: false }
  ];
  const params = new URLSearchParams(location.search);

  // Pages written for one language set <body data-lang="ja">.
  const forcedLang = document.body && document.body.dataset.lang;
  // Set in a standalone site's config: the site holds one game at its root.
  const STANDALONE = !!(window.CONFIG && CONFIG.standalone);

  function detectLang() {
    if (forcedLang) return forcedLang;
    let l = params.get("lang") || localStorage.getItem("dd:lang");
    if (!l) {
      const n = (navigator.language || "en").toLowerCase();
      l = n.startsWith("ja") ? "ja" : n.startsWith("zh") ? "zh" : "en";
    }
    return LANGS.includes(l) ? l : "en";
  }

  const lang = detectLang();
  if (!forcedLang) localStorage.setItem("dd:lang", lang);
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang;

  function t(key, vars = {}) {
    const entry = window.I18N[key];
    let s = entry ? (entry[lang] ?? entry.en) : key;
    if (typeof s !== "string") return s;
    return s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
  }

  function L(v) {
    if (v && typeof v === "object" && !Array.isArray(v) && "en" in v) return v[lang] ?? v.en;
    return v;
  }

  function root() {
    return new URL(document.body.dataset.root || "./", location.href);
  }
  function url(path, l = lang) {
    const u = new URL(path, root());
    u.searchParams.set("lang", l);
    return u.href;
  }

  function dayIndex(date = new Date()) {
    const [y, m, d] = CONFIG.launchDate.split("-").map(Number);
    const a = Date.UTC(y, m - 1, d);
    const b = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    return Math.floor((b - a) / 86400000);
  }
  function pick(arr, i) {
    return arr[((i % arr.length) + arr.length) % arr.length];
  }

  function save(key, value) {
    localStorage.setItem("dd:" + key, JSON.stringify(value));
  }
  function load(key) {
    try { return JSON.parse(localStorage.getItem("dd:" + key)); } catch (e) { return null; }
  }

  function bumpStreak(game, idx) {
    const s = load(game + ":streak") || { last: null, count: 0, best: 0 };
    if (s.last === idx) return s;
    s.count = s.last === idx - 1 ? s.count + 1 : 1;
    s.last = idx;
    s.best = Math.max(s.best, s.count);
    save(game + ":streak", s);
    return s;
  }
  function streak(game) {
    const s = load(game + ":streak");
    if (!s) return 0;
    const idx = dayIndex();
    return s.last === idx || s.last === idx - 1 ? s.count : 0;
  }

  function msToMidnight() {
    const now = new Date();
    const m = new Date(now);
    m.setHours(24, 0, 0, 0);
    return m - now;
  }
  function fmtCountdown(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const p = (n) => String(n).padStart(2, "0");
    return `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
  }

  // Small seeded random generator (mulberry32). Same seed gives the same sequence.
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function seededShuffle(arr, seed) {
    const r = rng(seed * 7919 + 13);
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const xIntent = (text) => "https://x.com/intent/tweet?text=" + encodeURIComponent(text);
  const threadsIntent = (text) => "https://www.threads.net/intent/post?text=" + encodeURIComponent(text);

  function el(tag, attrs = {}, ...children) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children.flat()) {
      if (c == null || c === false) continue;
      e.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return e;
  }

  function toast(msg) {
    const n = el("div", { class: "toast" }, msg);
    document.body.append(n);
    setTimeout(() => n.classList.add("show"), 10);
    setTimeout(() => { n.classList.remove("show"); setTimeout(() => n.remove(), 300); }, 1600);
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = el("textarea", {}, text);
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    toast(t("copied"));
  }

  function shareButtons(text, align = "center") {
    const row = el("div", { class: "actions " + align });
    row.append(el("a", { class: "btn", href: xIntent(text), target: "_blank", rel: "noopener" }, t("shareOnX")));
    row.append(el("a", { class: "btn btn-outline", href: threadsIntent(text), target: "_blank", rel: "noopener" }, t("shareOnThreads")));
    row.append(el("button", { class: "btn btn-outline", onclick: () => copy(text) }, t("copy")));
    if (navigator.share) row.append(el("button", { class: "btn btn-outline", onclick: () => navigator.share({ text }).catch(() => {}) }, t("shareMore")));
    return row;
  }

  function countdown() {
    const p = el("p", { class: "meta countdown" });
    const tick = () => {
      const ms = msToMidnight();
      p.textContent = t("nextIn", { time: fmtCountdown(ms) });
      if (ms < 1000) setTimeout(() => location.reload(), 1500);
    };
    tick();
    setInterval(tick, 1000);
    return p;
  }

  // Builds the page frame: top bar, left nav (tabs on phones), content column, right "About" rail.
  function shell(active, subtitle) {
    const main = document.getElementById("app");

    const langSwitch = el("nav", { class: "lang", "aria-label": "Language" },
      LANGS.map((l) => {
        const u = new URL(location.href);
        u.searchParams.set("lang", l);
        return el("a", { href: u.href, class: l === lang ? "on" : "", lang: l === "zh" ? "zh-Hant" : l }, LANG_LABELS[l]);
      })
    );
    const top = el("header", { class: "top" },
      el("div", { class: "top-inner" },
        el("a", { class: "logo", href: url("./") }, el("span", { class: "logo-mark", "aria-hidden": "true" }), L(CONFIG.siteName)),
        subtitle ? el("span", { class: "top-sub" }, subtitle) : null,
        forcedLang ? el("span", { class: "lang-note" }, "日本語のみ / Japanese only") : langSwitch
      )
    );

    const soloGame = STANDALONE && GAMES.find((g) => g.id === CONFIG.game);
    const showClock = !STANDALONE || (soloGame && soloGame.daily);
    const about = el("section", { class: "box" },
      el("h3", {}, t("aboutTitle")),
      el("p", {}, STANDALONE ? t("aboutSolo") : t("aboutBody")),
      showClock ? el("p", { class: "meta" }, countdownText()) : null
    );

    // Standalone site: one game, one column, About box under the game.
    if (STANDALONE) {
      const layout = el("div", { class: "layout solo" }, el("div", { class: "content" }, main, el("div", { class: "solo-about" }, about)));
      document.body.prepend(top, layout);
      return;
    }

    const navItems = [{ id: "home", path: "./", name: "home" }, ...GAMES];
    const nav = el("nav", { class: "side", "aria-label": t("games") },
      el("div", { class: "side-label" }, t("games")),
      navItems.map((g) => el("a", { href: url(g.path), class: "side-link" + (g.id === active ? " on" : "") }, t(g.name)))
    );
    const rail = el("aside", { class: "rail" }, about);
    const layout = el("div", { class: "layout" }, nav, el("div", { class: "content" }, main), rail);
    document.body.prepend(top, layout);
  }

  // Link to a game's own page, in the combined site or a standalone site.
  function gameUrl(id, l = lang) {
    return STANDALONE ? url("./", l) : url(id + "/", l);
  }
  function countdownText() {
    const span = el("span", {});
    const tick = () => (span.textContent = t("nextIn", { time: fmtCountdown(msToMidnight()) }));
    tick();
    setInterval(tick, 1000);
    return span;
  }

  function otherGames(current) {
    if (STANDALONE) return document.createDocumentFragment();
    return el("section", { class: "box more" },
      el("h3", {}, t("otherGames")),
      GAMES.filter((g) => g.id !== current).map((g) =>
        el("a", { class: "more-link", href: url(g.path) }, el("strong", {}, t(g.name)), el("span", { class: "meta" }, t(g.desc))))
    );
  }

  window.DD = {
    LANGS, GAMES, lang, t, L, url, root, dayIndex, pick, save, load, bumpStreak, streak,
    msToMidnight, fmtCountdown, rng, seededShuffle, xIntent, threadsIntent, el, toast, copy,
    shareButtons, countdown, shell, otherGames, gameUrl, STANDALONE
  };
})();
