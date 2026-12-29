const clientTypes = [
  {
    name: "病院の院長さん",
    avatar: "👨‍⚕️",
    dialogue: "「患者さんのために、とにかく安全で絶対に故障しないロボットがほしいんだ。」",
    pref: "quality",
    hints: [
      "💡 ヒント：失敗が許されない場所で使うから『品質の高さ』を一番評価してくれるよ！",
      "💡 ヒント：予算や日数がある程度かかっても、高性能なAIや頑丈な作りを喜ぶ性格だ。"
    ],
    budget: 130, days: 35, quality: 85
  },
  {
    name: "ファミレスの店長さん",
    avatar: "👨‍🍳",
    dialogue: "「新店舗のオープン日に間に合わせたい！配膳ロボットを急ぎで頼むよ！」",
    pref: "days",
    hints: [
      "💡 ヒント：オープン日が決まっているから『約束の納期』を守ることが何より大事！",
      "💡 ヒント：機能がシンプルでも、とにかく早く納品されると大満足する性格だ。"
    ],
    budget: 95, days: 22, quality: 60
  },
  {
    name: "テーマパークの支配人さん",
    avatar: "🎩",
    dialogue: "「子供たちが喜ぶカッコいいマスコットロボットを作ってほしいんだ！」",
    pref: "cost",
    hints: [
      "💡 ヒント：見た目が華やかなパーツが好き！でも『予算の安さ・利益』をかなり気にするよ。",
      "💡 ヒント：無駄なコストを抑えて安く作ってあげると、とても感謝される性格だ。"
    ],
    budget: 105, days: 28, quality: 70
  }
];

const faces = ["😐", "🙂", "😄"];

const partsData = {
  body: [
    { name: "ノーマルボディ", cost: 20, days: 5, quality: 20, icon: "🚙" },
    { name: "ハイパワーボディ", cost: 40, days: 10, quality: 40, icon: "🛡️" }
  ],
  ai: [
    { name: "おそうじAI", cost: 20, days: 6, quality: 25, icon: "🧹" },
    { name: "おしゃべりAI", cost: 30, days: 8, quality: 35, icon: "💬" },
    { name: "万能AI", cost: 45, days: 12, quality: 50, icon: "🌟" }
  ],
  arm: [
    { name: "プラスチックの腕＆キャスター足", cost: 15, days: 4, quality: 15, icon: "🦿" },
    { name: "メカアーム＆万能キャタピラー", cost: 25, days: 7, quality: 30, icon: "🦾" }
  ],
  staff: [
    { name: "ひよこエンジニア", cost: 10, days: 3, quality: 0, icon: "🐣" },
    { name: "ベテランエンジニア", cost: 25, days: 0, quality: 10, icon: "👔" },
    { name: "天才プログラマー", cost: 45, days: -3, quality: 20, icon: "⚡" }
  ]
};

let currentClient = null;
let selectedParts = { body: null, ai: null, arm: null, staff: null };
let gameState = { satisfaction: 100, cost: 0, days: 0, quality: 0, questionCount: 0 };
let hintIndex = 0;

function startGame() {
  currentClient = clientTypes[Math.floor(Math.random() * clientTypes.length)];
  document.getElementById('client-avatar').textContent = currentClient.avatar;
  document.getElementById('client-name').textContent = currentClient.name;
  document.getElementById('client-dialogue').textContent = currentClient.dialogue;
  document.getElementById('target-budget').textContent = `${currentClient.budget}万円`;
  document.getElementById('target-days').textContent = `${currentClient.days}日以内`;
  document.getElementById('target-quality').textContent = `${currentClient.quality}点以上`;
  
  // 初期リセット
  gameState.questionCount = 0;
  gameState.satisfaction = 100;
  document.getElementById('client-face').textContent = faces[0];
  document.getElementById('ask-count-text').textContent = "あと2回";
  document.getElementById('btn-ask').disabled = false;
  document.getElementById('hint-text').textContent = "質問すると、隠された好みや性格のヒントが聞けて満足度がアップします！";
  hintIndex = 0;

  resetSelectedParts();
  showScreen('screen-phase1');
}

function askClient() {
  if (gameState.questionCount >= 2) return;

  gameState.questionCount++;
  gameState.satisfaction += 5; // 丁寧なヒアリングで満足度+5%
  
  // 表情の変化 ( 0:😐 -> 1:🙂 -> 2:😄 )
  document.getElementById('client-face').textContent = faces[gameState.questionCount];
  
  const remain = 2 - gameState.questionCount;
  document.getElementById('ask-count-text').textContent = remain > 0 ? `あと${remain}回` : "質問終了";

  if (gameState.questionCount >= 2) {
    document.getElementById('btn-ask').disabled = true;
  }

  document.getElementById('hint-text').textContent = `${currentClient.hints[hintIndex % currentClient.hints.length]} （ごきげん度アップ！満足度+5%）`;
  hintIndex++;
}

function selectPart(type, index) {
  selectedParts[type] = partsData[type][index];
  
  const groupIdx = type === 'body' ? 0 : type === 'ai' ? 1 : type === 'arm' ? 2 : 3;
  const partGroups = document.querySelectorAll('.part-group');
  const buttons = partGroups[groupIdx].querySelectorAll('.opt-btn');

  buttons.forEach((btn, idx) => {
    if (idx === index) btn.classList.add('selected');
    else btn.classList.remove('selected');
  });

  updateSummary();
}

function updateSummary() {
  let cost = 0, days = 0, quality = 0;
  if (selectedParts.body) { cost += selectedParts.body.cost; days += selectedParts.body.days; quality += selectedParts.body.quality; }
  if (selectedParts.ai) { cost += selectedParts.ai.cost; days += selectedParts.ai.days; quality += selectedParts.ai.quality; }
  if (selectedParts.arm) { cost += selectedParts.arm.cost; days += selectedParts.arm.days; quality += selectedParts.arm.quality; }
  if (selectedParts.staff) { cost += selectedParts.staff.cost; days += selectedParts.staff.days; quality += selectedParts.staff.quality; }

  days = Math.max(1, days);
  gameState.cost = cost;
  gameState.days = days;
  gameState.quality = quality;

  document.getElementById('total-cost').textContent = `${cost}万円`;
  document.getElementById('total-days').textContent = `${days}日`;
  document.getElementById('total-quality').textContent = `${quality}点`;

  const isReady = selectedParts.body && selectedParts.ai && selectedParts.arm && selectedParts.staff;
  document.getElementById('btn-to-phase2').disabled = !isReady;
}

function goToPhase2() {
  showScreen('screen-phase2');
}

function handleDesignChoice(choice) {
  const box = document.getElementById('design-event-box');
  if (choice === 'A') {
    gameState.cost -= 15;
    gameState.days += 2;
    alert("👌 設計を見直して15万円のコスト削減に成功！でも調整に2日余計にかかりました。");
  } else if (choice === 'B') {
    if (Math.random() < 0.5) {
      alert("🎉 会社との交渉に成功！予算を削られずに済みました！");
    } else {
      alert("😭 交渉失敗... 会社から怒られて開発が遅れ、満足度も少し下がりました。（納期+3日 / 満足度-10%）");
      gameState.days += 3;
      gameState.satisfaction -= 10;
    }
  }
  box.style.display = 'none';
  document.getElementById('btn-to-phase3').style.display = 'block';
}

function goToPhase3() {
  showScreen('screen-phase3');
  
  // 開発中のロボット表示の更新
  const robotText = `${selectedParts.body.icon} ${selectedParts.body.name} + ${selectedParts.ai.icon} ${selectedParts.ai.name} + ${selectedParts.arm.icon} ${selectedParts.arm.name}`;
  document.getElementById('dev-robot-parts-text').textContent = robotText;

  let day = 0;
  const totalDays = gameState.days;
  const progressBar = document.getElementById('progress-bar');
  const dayText = document.getElementById('current-day');

  const timer = setInterval(() => {
    day++;
    dayText.textContent = day;
    progressBar.style.width = `${Math.min(100, (day / totalDays) * 100)}%`;

    if (day >= totalDays) {
      clearInterval(timer);
      setTimeout(goToPhase4, 500);
    }
  }, 120);
}

function goToPhase4() {
  showScreen('screen-phase4');
}

function handleTestChoice(choice) {
  const box = document.getElementById('test-event-box');
  if (choice === 'A') {
    gameState.satisfaction += 20;
    gameState.days += 4;
    gameState.cost += 10;
    alert("😁 お客さんは大歓喜！（満足度大幅アップ！）ですが納期とコストが増えました。");
  } else if (choice === 'B') {
    if (Math.random() < 0.7) {
      alert("🤝 交渉成立！追加予算15万円と納期延長3日をもらいました！");
      currentClient.budget += 15;
      gameState.days += 3;
    } else {
      alert("😰 交渉失敗... 追加は諦めてもらいましたが満足度が下がりました。（満足度-15%）");
      gameState.satisfaction -= 15;
    }
  } else if (choice === 'C') {
    alert("🙅‍♂️ きっぱり断りました。計画通りの納期を守ります。（満足度-20%）");
    gameState.satisfaction -= 20;
  }
  box.style.display = 'none';
  document.getElementById('btn-to-result').style.display = 'block';
}

function goToResult() {
  showScreen('screen-result');

  let profit = currentClient.budget - gameState.cost;
  let finalSat = gameState.satisfaction;

  if (currentClient.pref === 'quality' && gameState.quality >= currentClient.quality) {
    finalSat += 15;
  } else if (currentClient.pref === 'days' && gameState.days <= currentClient.days) {
    finalSat += 15;
  } else if (currentClient.pref === 'cost' && profit >= 20) {
    finalSat += 15;
  }

  const isDaysOk = gameState.days <= currentClient.days;
  const isQualityOk = gameState.quality >= currentClient.quality;
  const isProfitOk = profit >= 0;

  // 完成イラスト・名称バッジの生成
  document.getElementById('final-robot-illustration').textContent = `${selectedParts.body.icon}${selectedParts.arm.icon}`;
  document.getElementById('final-robot-name').textContent = `「${selectedParts.body.name} × ${selectedParts.ai.name}」`;

  document.getElementById('res-satisfaction').textContent = `${Math.max(0, finalSat)}%`;
  document.getElementById('res-profit').textContent = `${profit}万円`;
  document.getElementById('res-days').textContent = `${gameState.days}日（目標:${currentClient.days}日）`;
  document.getElementById('res-quality').textContent = `${gameState.quality}点（目標:${currentClient.quality}点）`;

  let rank = "Bランク";
  let comment = "無事に納品できました！プロジェクト管理の基本はバッチリです！";

  if (isDaysOk && isQualityOk && isProfitOk && finalSat >= 95) {
    rank = "👑 Sランク（神SEリーダー）";
    comment = "完璧です！お客さんの隠されたニーズも見抜き、納期・予算・品質すべてで最高の成果を出しました！";
  } else if (isDaysOk && isQualityOk && isProfitOk) {
    rank = "🥇 Aランク（一流エンジニア）";
    comment = "素晴らしい！しっかり利益を残して要望通りのロボットを完成させました！";
  } else if (!isDaysOk || !isProfitOk) {
    rank = "⚠️ Cランク（赤字または納期遅れ）";
    comment = "納期遅れか予算オーバーが発生してしまいました... トラブル対応の計画を見直してみよう！";
  }

  document.getElementById('res-rank').textContent = rank;
  document.getElementById('res-comment').textContent = comment;
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
  }
}

function resetSelectedParts() {
  selectedParts = { body: null, ai: null, arm: null, staff: null };
  gameState.cost = 0;
  gameState.days = 0;
  gameState.quality = 0;
  document.querySelectorAll('.opt-btn').forEach(btn => btn.classList.remove('selected'));
  updateSummary(); // 画面の合計（費用・日数・品質）を0にクリアし、ボタンをdisabledに設定
}

function resetGame() {
  document.getElementById('design-event-box').style.display = 'block';
  document.getElementById('btn-to-phase3').style.display = 'none';
  document.getElementById('test-event-box').style.display = 'block';
  document.getElementById('btn-to-result').style.display = 'none';
  startGame();
}
