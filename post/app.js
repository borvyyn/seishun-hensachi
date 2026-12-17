// Posting helper: each day's ready-to-post text, with buttons that open X or Threads
// with the text filled in. Every post says the game is made by AI and fully vibe coded.
// On a standalone game site it shows only that game's posts.
(function () {
  const { t, el, dayIndex, pick, seededShuffle, xIntent, threadsIntent, copy, gameUrl } = DD;
  const app = document.getElementById("app");
  const params = new URLSearchParams(location.search);
  const offset = Number(params.get("day") || 0);
  const idx = dayIndex() + offset;
  const n = idx + 1;
  document.title = t("postTitle");
  DD.shell("post", t("postTitle"));

  const DISCLOSE = {
    en: "Full disclosure: this game was made by AI and is fully vibe coded. You don't have to play it. But if you want to, it's here:",
    ja: "このゲームはAIが作った、完全バイブコーディングです。遊ばなくても全然大丈夫。でも、遊びたい人はどうぞ。",
    zh: "先說清楚：這個遊戲是 AI 做的，完全 vibe coding。不玩也沒關係，想玩的話在這裡："
  };
  const WHERE = { en: "X", ja: "X", zh: "Threads" };

  // Japanese result games: several hooks each, rotating by day.
  const JA_HOOKS = {
    shukatsu: { tag: "#就活ガチャ", hooks: [
      "就活を丸ごとガチャで決めるゲーム\n外資コンサルに行けるのは全人生の2%\nSSR引けた人はリプで教えて",
      "大学、ES、面接、内定先、初任給、残業\n全部ガチャで決まる就活\n家に帰れない会社を引いた人はリプで教えて",
      "ES全落ちから総合商社に行ける世界線、あります\n就活ガチャ、何回で納得いく内定出た？"
    ] },
    seishun: { tag: "#青春偏差値", hooks: [
      "10問で青春を偏差値で判定する診断\n上位何％かまでわかります\n偏差値70超えた人はリプで教えて",
      "あなたの青春、偏差値いくつ？\n帰宅部でも省エネ青春として判定します\n結果をリプで教えて",
      "修学旅行の夜、先に寝た派？朝まで語った派？\nその答えで青春偏差値が決まります"
    ] },
    oshikatsu: { tag: "#推し活人生シミュ", hooks: [
      "推し活人生をシミュレーションするゲーム\n推しにフォローされる確率は1%\n最前列引けた人はリプで教えて",
      "推し、推し歴、推し活費、チケット運、認知、結末\n全部ガチャで決まる推し活人生\n推しと仕事する側になれた人はリプで教えて",
      "推しが近所の猫になる確率5%\nあなたの推し活人生、どうなった？"
    ] },
    tsugaku: { tag: "#通学ガチャ", hooks: [
      "通学生活をガチャで決めるゲーム\n屋上に出られる学校は2%\n徒歩3分引けた人はリプで教えて",
      "通学時間、手段、毎朝の出来事、隣の席、学校\n全部ガチャで決まる通学生活\n船通学を引いた人はリプで教えて",
      "曲がり角でぶつかった人が隣の席の転校生\nそんな通学、引けるまで回してみて"
    ] }
  };

  const SHINDAN_HOOKS = {
    en: ["The apps you grew up with give away your internet age. 8 questions.", "MySpace, Tumblr or TikTok first? This quiz guesses your internet age in 8 questions.", "Your internet soul has a birth year. Find yours in 8 questions."],
    ja: ["使ってたアプリでネット年齢がバレる診断。全8問。", "前略プロフ派？mixi派？インスタ派？8問でネット年齢を診断します。", "ｗｗｗ派か草派かで世代がバレる？ネット年齢診断、全8問。"],
    zh: ["你用過的 App 會洩漏你的網路年齡。8 題。", "無名小站、臉書，還是 IG 限動？8 題測出你是哪個網路世代。", "打「XDDD」還是「笑死」？光這題就洩漏年紀了。"]
  };

  // Each game: which languages it posts in, and the post text for a language.
  const POSTS = {
    trivia: { name: "Daily 7 / デイリー7 / 每日七題", langs: ["en", "ja", "zh"], text: (lang) => {
      const tr = pick(TRIVIA.days, idx);
      const head = { en: `Daily 7 #${n}: ${tr.theme.en}\nQ1: ${tr.questions[0].q.en}`, ja: `デイリー7 第${n}回「${tr.theme.ja}」\nQ1. ${tr.questions[0].q.ja}`, zh: `每日七題 第 ${n} 期｜${tr.theme.zh}\nQ1：${tr.questions[0].q.zh}` }[lang];
      return `${head}\n\n${DISCLOSE[lang]}\n${gameUrl("trivia", lang)}`;
    } },
    timeline: { name: "Order Up / 年代ならべ / 時間排序王", langs: ["en", "ja", "zh"], text: (lang) => {
      const tl = getTimelinePuzzle(idx, lang);
      const sorted = tl.items.slice().sort((a, b) => a.y - b.y);
      const [a, b] = seededShuffle([sorted[2].label, sorted[3].label], idx);
      const head = { en: `Order Up #${n}: ${tl.title}\nWhich came first, ${a} or ${b}?`, ja: `年代ならべ 第${n}回「${tl.title}」\n「${a}」と「${b}」、先なのはどっち？`, zh: `時間排序王 第 ${n} 期｜${tl.title}\n「${a}」和「${b}」，哪個比較早？` }[lang];
      return `${head}\n\n${DISCLOSE[lang]}\n${gameUrl("timeline", lang)}`;
    } },
    shindan: { name: "Internet Age / ネット年齢診断 / 網路年齡測驗", langs: ["en", "ja", "zh"], text: (lang) =>
      `${pick(SHINDAN_HOOKS[lang], idx)}\n\n${DISCLOSE[lang]}\n${gameUrl("shindan", lang)}` },
    shukatsu: { name: "就活ガチャ", langs: ["ja"] },
    seishun: { name: "青春偏差値診断", langs: ["ja"] },
    oshikatsu: { name: "推し活人生シミュ", langs: ["ja"] },
    tsugaku: { name: "通学ガチャ", langs: ["ja"] }
  };
  for (const [id, h] of Object.entries(JA_HOOKS)) {
    POSTS[id].text = () => `${pick(h.hooks, idx)}\n\n${DISCLOSE.ja}\n${gameUrl(id, "ja")}\n${h.tag}`;
  }

  function card(title, text, lang) {
    const xBtn = el("a", { class: "btn", href: xIntent(text), target: "_blank", rel: "noopener" }, t("shareOnX"));
    const thBtn = el("a", { class: "btn btn-outline", href: threadsIntent(text), target: "_blank", rel: "noopener" }, t("shareOnThreads"));
    return el("div", { class: "box" },
      el("strong", {}, title),
      el("div", { class: "post-text", lang: lang === "zh" ? "zh-Hant" : lang }, text),
      el("div", { class: "actions" },
        WHERE[lang] === "X" ? [xBtn, thBtn] : [thBtn, xBtn],
        el("button", { class: "btn btn-outline", onclick: () => copy(text) }, t("copy"))
      )
    );
  }

  const date = new Date();
  date.setDate(date.getDate() + offset);
  const navLink = (dd, label) => {
    const u = new URL(location.href);
    if (dd === 0) u.searchParams.delete("day"); else u.searchParams.set("day", dd);
    return el("a", { class: "btn btn-outline", href: u.href }, label);
  };

  app.append(
    el("div", { class: "box" },
      el("h1", {}, t("postTitle")),
      el("p", { class: "meta" }, t("postHelp")),
      el("div", { class: "day-nav" },
        navLink(offset - 1, t("prevDay")),
        el("strong", {}, date.toLocaleDateString(DD.lang === "zh" ? "zh-TW" : DD.lang) + ` · #${n}`),
        navLink(offset + 1, t("nextDay"))
      ),
      offset !== 0 ? el("div", { class: "actions center" }, navLink(0, t("backToToday"))) : null
    )
  );

  const ids = DD.STANDALONE ? [CONFIG.game] : DD.GAMES.map((g) => g.id);
  for (const id of ids) {
    const p = POSTS[id];
    if (!DD.STANDALONE) app.append(el("div", { class: "section-title" }, p.name));
    for (const lang of p.langs) {
      const label = { en: "English", ja: "日本語", zh: "繁體中文" }[lang] + " · " + WHERE[lang];
      app.append(card(label, p.text(lang), lang));
    }
  }
})();
