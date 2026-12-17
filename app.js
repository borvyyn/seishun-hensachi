// 青春偏差値診断: 10 questions, each answer worth 0-3 points, turned into a 偏差値 and a "top X%".
(function () {
  const { el, url, save, load } = DD;
  const AI_NOTE = "（AI製・完全バイブコーディング）";
  const TAG = "#青春偏差値";
  const app = document.getElementById("app");
  document.title = "青春偏差値診断";
  DD.shell("seishun");

  const QUESTIONS = [
    { q: "部活は？", o: [["帰宅部", 0], ["ゆるい文化部", 1], ["ガチの文化部", 2], ["運動部で上を目指した", 3]] },
    { q: "文化祭では？", o: [["家で寝てた", 0], ["見て回るだけ", 1], ["クラスTシャツを着た", 2], ["ステージに立った", 3]] },
    { q: "放課後は？", o: [["即帰宅", 0], ["コンビニに寄る", 1], ["ファミレスで何時間も話す", 2], ["夕方の河川敷にいる", 3]] },
    { q: "スマホの写真フォルダは？", o: [["スクショだらけ", 0], ["ご飯の写真が多い", 1], ["友達とのプリが多い", 2], ["青春の動画で容量がいっぱい", 3]] },
    { q: "クラスのグループLINEは？", o: [["入ってない", 0], ["通知オフ", 1], ["たまに発言する", 2], ["深夜まで盛り上がる", 3]] },
    { q: "夏休みは？", o: [["エアコンの前から動かない", 0], ["宿題に追われる", 1], ["夏祭りに行く", 2], ["海で花火をする", 3]] },
    { q: "修学旅行の夜は？", o: [["誰よりも先に寝る", 0], ["布団でこっそりスマホ", 1], ["枕投げ", 2], ["朝まで語り合う", 3]] },
    { q: "恋愛は？", o: [["推しがいれば十分", 1], ["恋愛より友情", 2], ["ずっと片思い", 2], ["告白した・された", 3]] },
    { q: "卒業式（または想像）では？", o: [["早く帰りたい", 0], ["とりあえず写真を撮る", 1], ["ちょっと泣く", 2], ["号泣して寄せ書きを交換", 3]] },
    { q: "急な雨の日は？", o: [["休む理由になる", 0], ["普通に傘をさす", 1], ["傘を忘れて全力で走る", 2], ["誰かの傘に入れてもらう", 3]] }
  ];
  const MAX = QUESTIONS.length * 3;

  const TIERS = [
    { min: 0, title: "省エネ青春", desc: "家と自分の時間を大切にするタイプ。静かに過ごす日々も、立派な青春です。" },
    { min: 40, title: "日常系の主人公", desc: "大事件はなくても、なんでもない毎日が楽しい。後から一番思い出すのはこういう日々。" },
    { min: 50, title: "ちょうどいい青春", desc: "友達もイベントもほどよく楽しむバランス型。誰とでも思い出を作れる人。" },
    { min: 60, title: "青春の主人公", desc: "あなたの周りではいつも何かが起きている。卒業アルバムに何度も出てくるタイプ。" },
    { min: 70, title: "青春の擬人化", desc: "もはや青春そのもの。夕日と河川敷が似合いすぎる。ドラマ化を待っています。" }
  ];

  // Share of people with a higher 偏差値 (normal distribution, mean 50, sd 10).
  function topPercent(h) {
    const z = (h - 50) / 10;
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp((-z * z) / 2);
    let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    if (z < 0) p = 1 - p;
    return p * 100;
  }

  const saved = load("seishun:result");
  if (saved) result(saved.score);
  else intro();

  function intro() {
    app.replaceChildren(
      el("div", { class: "box" },
        el("div", { class: "meta" }, TAG + " · " + AI_NOTE),
        el("h1", {}, "青春偏差値診断"),
        el("p", {}, "10問に答えるだけで、あなたの青春を偏差値で判定します。上位何％かもわかります。"),
        el("button", { class: "btn btn-block", onclick: () => ask(0, 0) }, "診断スタート")
      ),
      DD.otherGames("seishun")
    );
  }

  function ask(i, score) {
    if (i >= QUESTIONS.length) {
      save("seishun:result", { score });
      return result(score);
    }
    const q = QUESTIONS[i];
    app.replaceChildren(
      el("div", { class: "box" },
        el("div", { class: "meta" }, `${i + 1} / ${QUESTIONS.length}`),
        el("div", { class: "bar" }, el("div", { style: `width:${(i / QUESTIONS.length) * 100}%` })),
        el("h2", {}, q.q),
        el("div", { class: "options" }, q.o.map(([label, pts]) => el("button", { class: "option", onclick: () => ask(i + 1, score + pts) }, label)))
      )
    );
  }

  function result(score) {
    const h = Math.round(28 + (score / MAX) * 47);
    const top = topPercent(h);
    const topText = top >= 10 ? top.toFixed(0) : top.toFixed(1);
    const tier = [...TIERS].reverse().find((t) => h >= t.min);
    const shareText = [
      `青春偏差値 ${h}（上位${topText}%）`,
      `「${tier.title}」でした`,
      "偏差値70超えた人はリプで教えて",
      DD.gameUrl("seishun"),
      TAG,
      AI_NOTE
    ].join("\n");

    app.replaceChildren(
      el("div", { class: "box center" },
        el("div", { class: "meta" }, "あなたの青春偏差値は"),
        el("div", { class: "big" }, h),
        el("p", {}, el("strong", {}, `上位${topText}%`)),
        el("h2", {}, tier.title),
        el("p", {}, tier.desc),
        DD.shareButtons(shareText),
        el("div", { class: "share-preview" }, shareText),
        el("div", { class: "actions center" },
          el("button", { class: "btn btn-outline", onclick: () => { localStorage.removeItem("dd:seishun:result"); intro(); } }, "もう一度診断する"))
      ),
      DD.otherGames("seishun")
    );
  }
})();
