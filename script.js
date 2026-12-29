const targetOrder = { budget: 100, days: 30, quality: 70 };

const partsData = {
  body: [
    { name: "ノーマルボディ", cost: 20, days: 5, quality: 20 },
    { name: "ハイパワーボディ", cost: 40, days: 10, quality: 40 }
  ],
  ai: [
    { name: "おそうじAI", cost: 20, days: 6, quality: 25 },
    { name: "おしゃべりAI", cost: 30, days: 8, quality: 35 },
    { name: "万能AI", cost: 45, days: 12, quality: 50 }
  ],
  arm: [
    { name: "キャスター足", cost: 15, days: 4, quality: 15 },
    { name: "ハンドアーム", cost: 25, days: 7, quality: 30 }
  ],
  staff: [
    { name: "ひよこエンジニア", cost: 10, days: 3, quality: 0 },
    { name: "ベテランエンジニア", cost: 25, days: 0, quality: 10 },
    { name: "天才プログラマー", cost: 45, days: -3, quality: 20 }
  ]
};

let selectedParts = { body: null, ai: null, arm: null, staff: null };
let gameState = { satisfaction: 100, currentCost: 0, currentDays: 0, currentQuality: 0, eventHappened: false };

function startGame() {
  showScreen('screen-select');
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

  gameState.currentCost = cost;
  gameState.currentDays = days;
  gameState.currentQuality = quality;

  document.getElementById('total-cost').textContent = `${cost}万円`;
  document.getElementById('total-days').textContent = `${days}日`;
  document.getElementById('total-quality').textContent = `${quality}点`;

  const isReady = selectedParts.body && selectedParts.ai && selectedParts.arm && selectedParts.staff;
  document.getElementById('btn-develop').disabled = !isReady;
}

function startDevelopment() {
  showScreen('screen-dev');
  let day = 0;
  const totalDays = gameState.currentDays;
  const progressBar = document.getElementById('progress-bar');
  const dayText = document.getElementById('current-day');

  const timer = setInterval(() => {
    day++;
    dayText.textContent = day;
    progressBar.style.width = `${Math.min(100, (day / totalDays) * 100)}%`;

    if (day === Math.floor(totalDays / 2) && !gameState.eventHappened) {
      clearInterval(timer);
      triggerRandomEvent(() => startDevelopmentResume(day, totalDays));
    } else if (day >= totalDays) {
      clearInterval(timer);
      setTimeout(showResult, 400);
    }
  }, 150);
}

function startDevelopmentResume(startDay, totalDays) {
  let day = startDay;
  const progressBar = document.getElementById('progress-bar');
  const dayText = document.getElementById('current-day');

  const timer = setInterval(() => {
    day++;
    dayText.textContent = day;
    progressBar.style.width = `${Math.min(100, (day / totalDays) * 100)}%`;

    if (day >= totalDays) {
      clearInterval(timer);
      setTimeout(showResult, 400);
    }
  }, 150);
}

function triggerRandomEvent(callback) {
  gameState.eventHappened = true;
  const events = [
    { title: "🚨 スタッフが病気で休んだ！", desc: "メインの開発スタッフが風邪で休んでしまいました。このままだと納期が5日伸びてしまいます！" },
    { title: "🚨 お客さんの急な要望！", desc: "お客さんから『やっぱり空飛ぶ機能も追加してほしい！』と言われました。（追加費用30万円/7日必要）" },
    { title: "🚨 会社から予算カットの命令！", desc: "会社の都合で使える予算が20万円減らされることになりました！" }
  ];

  const ev = events[Math.floor(Math.random() * events.length)];
  document.getElementById('event-title').textContent = ev.title;
  document.getElementById('event-desc').textContent = ev.desc;

  document.getElementById('modal-event').classList.add('active');
  window.eventCallback = callback;
}

function handleChoice(type) {
  document.getElementById('modal-event').classList.remove('active');

  if (type === 'A') {
    gameState.satisfaction += 15;
    gameState.currentDays += 5;
    gameState.currentCost += 20;
  } else if (type === 'B') {
    const isSuccess = Math.random() < 0.7;
    if (isSuccess) {
      alert("🤝 交渉成功！お互いに納得できる条件でまとめました。（満足度キープ！）");
      gameState.currentDays += 2;
    } else {
      alert("😢 交渉失敗... お客さんが少し不満そうです。（満足度-10%）");
      gameState.satisfaction -= 10;
      gameState.currentDays += 4;
    }
  } else if (type === 'C') {
    alert("🙅‍♂️ 断りました！計画通り進めますが、お客さんの満足度が下がりました。（満足度-25%）");
    gameState.satisfaction -= 25;
  }

  if (window.eventCallback) window.eventCallback();
}

function showResult() {
  showScreen('screen-result');

  const profit = targetOrder.budget - gameState.currentCost;
  const isDaysOk = gameState.currentDays <= targetOrder.days;
  const isQualityOk = gameState.currentQuality >= targetOrder.quality;
  const isProfitOk = profit >= 0;

  document.getElementById('res-satisfaction').textContent = `${Math.max(0, gameState.satisfaction)}%`;
  document.getElementById('res-profit').textContent = `${profit}万円`;
  document.getElementById('res-days').textContent = `${gameState.currentDays}日（約束: ${targetOrder.days}日以内）`;

  let rank = "Bランク";
  let comment = "無事に完成しました！少し反省点もありますがナイスチャレンジ！";

  if (isDaysOk && isQualityOk && isProfitOk && gameState.satisfaction >= 90) {
    rank = "👑 Sランク（伝説のリーダー）";
    comment = "すばらしい！納期・予算・品質を完璧に守り、お客さんも大喜びです！";
  } else if (isDaysOk && isQualityOk && isProfitOk) {
    rank = "🥇 Aランク（プロのリーダー）";
    comment = "見事な開発管理です！しっかり利益を出して完成させました！";
  } else if (!isDaysOk || !isProfitOk) {
    rank = "⚠️ Cランク（赤字または遅延）";
    comment = "納期が遅れたか、予算オーバーになってしまいました... 次は頑張ろう！";
  }

  document.getElementById('res-rank').textContent = rank;
  document.getElementById('res-comment').textContent = comment;
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function resetGame() {
  selectedParts = { body: null, ai: null, arm: null, staff: null };
  gameState = { satisfaction: 100, currentCost: 0, currentDays: 0, currentQuality: 0, eventHappened: false };
  document.querySelectorAll('.opt-btn').forEach(btn => btn.classList.remove('selected'));
  showScreen('screen-title');
}
