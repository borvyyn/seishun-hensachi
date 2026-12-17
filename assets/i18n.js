// UI text for every page. {name} placeholders are filled in by DD.t().
window.I18N = {
  tagline: {
    en: "Small daily games. Made by AI, fully vibe coded. Play if you want to.",
    ja: "毎日更新のミニゲーム。AI製・完全バイブコーディング。気が向いたらどうぞ。",
    zh: "每日更新的小遊戲。AI 製作、完全 vibe coding。想玩再玩就好。"
  },
  aboutTitle: { en: "About", ja: "このサイトについて", zh: "關於本站" },
  aboutBody: {
    en: "Every game here was made by AI and is fully vibe coded. Nobody has to play them. New puzzles appear at midnight your time.",
    ja: "ここのゲームはすべてAIが作った、完全バイブコーディング作品です。遊ばなくても大丈夫。毎日0時に新しい問題が出ます。",
    zh: "這裡的遊戲全部由 AI 製作，完全 vibe coding。不玩也沒關係。每天午夜會出新題目。"
  },
  aboutSolo: {
    en: "This game was made by AI and is fully vibe coded. You don't have to play it. But if you want to, have fun.",
    ja: "このゲームはAIが作った、完全バイブコーディング作品です。遊ばなくても大丈夫。遊びたい人はどうぞ。",
    zh: "這個遊戲由 AI 製作，完全 vibe coding。不玩也沒關係，想玩就玩吧。"
  },
  games: { en: "Games", ja: "ゲーム", zh: "遊戲" },
  home: { en: "Home", ja: "ホーム", zh: "首頁" },
  play: { en: "Play", ja: "遊ぶ", zh: "開始玩" },
  playAgain: { en: "Play again", ja: "もう一度", zh: "再玩一次" },
  played: { en: "Played", ja: "プレイ済み", zh: "已完成" },
  today: { en: "today", ja: "今日", zh: "今天" },
  start: { en: "Start", ja: "スタート", zh: "開始" },
  submit: { en: "Check", ja: "答え合わせ", zh: "對答案" },
  retake: { en: "Take it again", ja: "もう一度やる", zh: "再測一次" },
  nextIn: { en: "Next puzzle in {time}", ja: "次の問題まで {time}", zh: "下一題倒數 {time}" },
  streak: { en: "Streak: {n}", ja: "連続 {n}日", zh: "連續 {n} 天" },
  shareOnX: { en: "Post on X", ja: "Xでポスト", zh: "分享到 X" },
  shareOnThreads: { en: "Post on Threads", ja: "Threadsに投稿", zh: "分享到 Threads" },
  copy: { en: "Copy", ja: "コピー", zh: "複製" },
  copied: { en: "Copied", ja: "コピーしました", zh: "已複製" },
  shareMore: { en: "Share", ja: "共有", zh: "分享" },
  number: { en: "#{n}", ja: "第{n}回", zh: "第 {n} 期" },
  todayTheme: { en: "Today's theme", ja: "今日のテーマ", zh: "今日主題" },
  otherGames: { en: "More games", ja: "他のゲーム", zh: "其他遊戲" },

  // Japanese result games (content is Japanese only)
  shukatsuName: { en: "就活ガチャ", ja: "就活ガチャ", zh: "就活ガチャ" },
  shukatsuDesc: { en: "Japanese only. Reroll your whole job hunt.", ja: "大学、ES、面接、内定先、年収、残業。就活を丸ごとガチャで決める。", zh: "日文遊戲。用轉蛋決定你的求職人生。" },
  seishunName: { en: "青春偏差値診断", ja: "青春偏差値診断", zh: "青春偏差値診断" },
  seishunDesc: { en: "Japanese only. 10 questions score your school life.", ja: "10問であなたの青春を偏差値で判定。上位何％かもわかる。", zh: "日文遊戲。10 題測出你的青春偏差值。" },
  oshikatsuName: { en: "推し活人生シミュ", ja: "推し活人生シミュ", zh: "推し活人生シミュ" },
  oshikatsuDesc: { en: "Japanese only. Simulate your life as a fan.", ja: "推しのジャンル、推し活費、チケット運、認知、そして結末。", zh: "日文遊戲。模擬你的追星人生。" },
  tsugakuName: { en: "通学ガチャ", ja: "通学ガチャ", zh: "通学ガチャ" },
  tsugakuDesc: { en: "Japanese only. Roll your commute and school life.", ja: "通学時間、手段、毎朝の出来事、隣の席、そして学校。", zh: "日文遊戲。用轉蛋決定你的通學生活。" },

  // Daily 7 (trivia)
  triviaName: { en: "Daily 7", ja: "デイリー7", zh: "每日七題" },
  triviaDesc: { en: "7 questions. 15 seconds each.", ja: "全7問・各15秒の早押しクイズ", zh: "7 題快問快答，每題 15 秒" },
  question: { en: "Question {i} of 7", ja: "第{i}問 / 全7問", zh: "第 {i} 題 / 共 7 題" },
  timeUp: { en: "Time's up.", ja: "時間切れ。", zh: "時間到。" },
  correct: { en: "Correct.", ja: "正解。", zh: "答對了。" },
  wrong: { en: "Not quite.", ja: "残念。", zh: "答錯了。" },
  answerWas: { en: "Answer: {a}", ja: "正解：{a}", zh: "答案：{a}" },
  scoreLine: { en: "{s}/7 in {t}s", ja: "{s}/7問正解・{t}秒", zh: "答對 {s}/7・{t} 秒" },
  triviaRank: {
    en: ["Warming up", "Getting there", "Sharp", "Genius"],
    ja: ["ウォーミングアップ", "なかなか", "鋭い", "天才"],
    zh: ["暖身中", "還不錯", "很強", "天才"]
  },

  // Order Up (timeline)
  timelineName: { en: "Order Up", ja: "年代ならべ", zh: "時間排序王" },
  timelineDesc: { en: "Put 6 things in order, oldest to newest. 2 tries.", ja: "6つを古い順にならべよう。チャンスは2回", zh: "把 6 件事由舊到新排好，有 2 次機會" },
  oldest: { en: "Oldest", ja: "古い", zh: "最早" },
  newest: { en: "Newest", ja: "新しい", zh: "最新" },
  tapToPlace: {
    en: "Tap items to place them, oldest first. Tap a slot to take it back.",
    ja: "古い順にタップして並べよう。枠をタップで戻せます",
    zh: "從最早的開始點選排入，點格子可以取回"
  },
  tryN: { en: "Try {n} of 2", ja: "{n}回目 / 2回", zh: "第 {n} 次 / 共 2 次" },
  greenLocked: { en: "Black ones are right and locked. Fix the rest.", ja: "黒は正解で固定。残りを直そう。", zh: "黑色的已經正確並鎖定，調整其他的。" },
  perfect: { en: "Perfect order.", ja: "完璧な順番。", zh: "完美排序。" },
  solved2: { en: "Got it on try 2.", ja: "2回目で正解。", zh: "第二次就答對。" },
  notThisTime: { en: "Not this time. Here's the answer.", ja: "今回は残念。正解はこちら。", zh: "這次差一點，正確答案是：" },

  // Internet Age (shindan)
  shindanName: { en: "Internet Age", ja: "ネット年齢診断", zh: "網路年齡測驗" },
  shindanDesc: { en: "8 questions reveal which internet era your soul is from.", ja: "8問であなたの「ネットの魂」が何年生まれかバレる", zh: "8 題測出你的網路靈魂是哪一年出生的" },
  shindanYear: { en: "Your internet soul was born in", ja: "あなたのネット魂の生まれ年は", zh: "你的網路靈魂誕生於" },
  shindanShare: {
    en: "My internet age: {y}, {title}. What's yours?",
    ja: "私のネット年齢は {y}年生まれ「{title}」でした。あなたは？",
    zh: "我的網路年齡是 {y} 年出生的「{title}」。你呢？"
  },

  // Daily Oracle
  oracleName: { en: "Daily Oracle", ja: "デイリー占い", zh: "每日占卜" },
  oracleDesc: { en: "Draw your fortune for today. One draw per day.", ja: "今日の運勢をひこう。1日1回。", zh: "抽出你今天的運勢，一天一次。" },
  oracleDraw: { en: "Draw today's fortune", ja: "今日の運勢をひく", zh: "抽今天的運勢" },
  oracleLuckyItem: { en: "Lucky item", ja: "ラッキーアイテム", zh: "幸運物" },
  oracleLuckyNumber: { en: "Lucky number", ja: "ラッキーナンバー", zh: "幸運數字" },
  oracleLuckyTime: { en: "Lucky time", ja: "ラッキータイム", zh: "幸運時段" },
  oracleAdvice: { en: "Advice", ja: "ひとこと", zh: "今日建議" },
  oracleNote: { en: "For fun only. Written by AI.", ja: "お遊びです。AIが書いています。", zh: "僅供娛樂，內容由 AI 撰寫。" },

  // Daily Platformer
  platformerName: { en: "Daily Platformer", ja: "デイリー・スピードラン", zh: "每日速通" },
  platformerDesc: { en: "One new level a day, same for everyone. Speedrun it.", ja: "毎日1ステージ、全員同じ。最速クリアを目指そう。", zh: "每天一關，大家都一樣。挑戰最快通關。" },
  controlsDesk: { en: "Arrow keys or A/D to move. Space or W to jump. R to restart.", ja: "矢印キーかA/Dで移動、スペースかWでジャンプ、Rでやり直し", zh: "方向鍵或 A/D 移動，空白鍵或 W 跳躍，R 重來" },
  controlsTouch: { en: "Use the buttons below. Hold jump to jump higher.", ja: "下のボタンで操作。長押しで高くジャンプ。", zh: "用下方按鈕操作，長按跳更高。" },
  best: { en: "Best", ja: "ベスト", zh: "最佳" },
  attempts: { en: "Attempts", ja: "挑戦回数", zh: "嘗試次數" },
  time: { en: "Time", ja: "タイム", zh: "時間" },
  cleared: { en: "Cleared in {t}s", ja: "{t}秒でクリア", zh: "{t} 秒通關" },
  restart: { en: "Restart", ja: "やり直し", zh: "重來" },
  pressToStart: { en: "Move to start the clock", ja: "動くとタイマースタート", zh: "移動後開始計時" },

  // Posting helper
  postTitle: { en: "Today's posts", ja: "今日の投稿", zh: "今日貼文" },
  postHelp: {
    en: "Tap a button to open the post with the text filled in, then hit Post.",
    ja: "ボタンを押すと本文入りで投稿画面が開きます。確認してポストしてください。",
    zh: "點按鈕會開啟已填好文字的貼文畫面，確認後送出即可。"
  },
  prevDay: { en: "Previous day", ja: "前日", zh: "前一天" },
  nextDay: { en: "Next day", ja: "翌日", zh: "後一天" },
  backToToday: { en: "Back to today", ja: "今日に戻る", zh: "回到今天" }
};
