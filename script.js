/**
 * 🤖 めざせ！ロボット開発の達人 - メインプログラム
 * 
 * 【SE（システムエンジニア）の仕事とは？】
 * お客さんの「こんなロボットがほしい！」という願いを聞いて、
 * お金（予算）や完成させる日（納期）を守りながら、
 * チームで協力してロボットを作るリーダーの仕事です。
 */

// ----------------------------------------------------
// お客さんデータ（5人のお客さん）
// ----------------------------------------------------
const clientTypes = [
  {
    id: 0,
    name: "病院の院長さん",
    avatar: "👨‍⚕️",
    tag: "⭐ 品質（出来ばえ）重視",
    dialogue: "「患者さんのために、とにかく安全で絶対に故障しないロボットがほしいんだ。」",
    pref: "quality", // 品質重視
    hints: [
      "💡 ヒント：失敗が許されない場所で使うから『出来ばえ（品質）の高さ』を一番よろこぶよ！",
      "💡 ヒント：お金や日数がかかっても、高性能なAIや丈夫な体を選ぶと大満足するよ。"
    ],
    budget: 130, days: 35, quality: 85
  },
  {
    id: 1,
    name: "ファミレスの店長さん",
    avatar: "👨‍🍳",
    tag: "⏱️ 納期（日数）重視",
    dialogue: "「新店舗のオープン日に間に合わせたい！配膳ロボットを急ぎで頼むよ！」",
    pref: "days", // 納期重視
    hints: [
      "💡 ヒント：オープン日が決まっているから『約束の日数（納期）』を守ることが何より大事！",
      "💡 ヒント：機能がシンプルでも、とにかく早く届けると大満足するよ。"
    ],
    budget: 95, days: 22, quality: 60
  },
  {
    id: 2,
    name: "テーマパークの支配人さん",
    avatar: "🎩",
    tag: "💰 コスト（お金）重視",
    dialogue: "「子供たちが喜ぶカッコいいマスコットロボットを作ってほしいんだ！」",
    pref: "cost", // コスト・安さ重視
    hints: [
      "💡 ヒント：見た目が華やかなパーツが好き！でも『予算の安さ・残るお金』を気にするよ。",
      "💡 ヒント：無駄なお金をかけずに安く作ってあげると、とても感謝されるよ。"
    ],
    budget: 105, days: 28, quality: 70
  },
  {
    id: 3,
    name: "宇宙ベンチャー社長さん",
    avatar: "🚀",
    tag: "🔥 上級者向け（高い挑戦）",
    dialogue: "「月面探査用ロボットの開発だ！過酷な環境に耐える最高スペックを頼む！」",
    pref: "quality",
    hints: [
      "💡 ヒント：超高いレベル！天才プログラマーと最高パーツの組み合わせが必要だ。",
      "💡 ヒント：お金・日数・出来ばえのすべてが高いレベルで必要な難しいチャレンジだよ。"
    ],
    budget: 160, days: 30, quality: 95
  },
  {
    id: 4,
    name: "商店街の会長さん",
    avatar: "🏪",
    tag: "🔰 初心者向け（安心）",
    dialogue: "「地域のみんなを笑顔にする挨拶ロボットを作ってくれないかね？」",
    pref: "days",
    hints: [
      "💡 ヒント：お金は控えめだけど、親しみやすいパーツとおしゃべりAIで喜んでくれるよ！",
      "💡 ヒント：日数はたっぷりあるから、はじめて遊ぶときにおすすめだよ。"
    ],
    budget: 85, days: 40, quality: 50
  }
];

const faces = ["😐", "🙂", "😄"]; // 質問すると顔が笑う（0:ふつう -> 1:にっこり -> 2:大笑顔）

// ----------------------------------------------------
// ロボットのパーツとスタッフ（作る人）データ
// ----------------------------------------------------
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
let gameState = { satisfaction: 100, cost: 0, days: 0, quality: 0, questionCount: 0, qcdTotal: 0 };
let hintIndex = 0;

// 画面が開かれたときに最初に動く処理
window.onload = function() {
  renderClientSelectCards();
  renderRankingTable();
};

// お客さん選択カードを表示する
function renderClientSelectCards() {
  const container = document.getElementById('client-list-container');
  container.innerHTML = "";

  clientTypes.forEach(client => {
    const card = document.createElement('div');
    card.className = "client-select-card";
    card.innerHTML = `
      <div class="client-info-left">
        <span class="avatar-icon">${client.avatar}</span>
        <div>
          <span class="client-tag">${client.tag}</span>
          <strong style="display:block; font-size:1rem; margin-top:2px;">${client.name}</strong>
          <small style="color:#666;">💰${client.budget}万 / ⏱️${client.days}日 / ⭐${client.quality}点</small>
        </div>
      </div>
      <button class="btn btn-primary" style="width:auto; padding:6px 12px; font-size:0.85rem;" onclick="selectClient(${client.id})">この依頼を受ける</button>
    `;
    container.appendChild(card);
  });
}

/**
 * 【ステップ1：要件定義（ようけんていぎ）】
 * お客さんを選んで、どんなロボットを作るか話し合いを始めます。
 */
function selectClient(id) {
  currentClient = clientTypes.find(c => c.id === id);
  
  document.getElementById('client-avatar').textContent = currentClient.avatar;
  document.getElementById('client-name').textContent = currentClient.name;
  document.getElementById('client-dialogue').textContent = currentClient.dialogue;
  document.getElementById('target-budget').textContent = `${currentClient.budget}万円`;
  document.getElementById('target-days').textContent = `${currentClient.days}日以内`;
  document.getElementById('target-quality').textContent = `${currentClient.quality}点以上`;
  
  gameState.questionCount = 0;
  gameState.satisfaction = 100;
  document.getElementById('client-face').textContent = faces[0];
  document.getElementById('ask-count-text').textContent = "あと2回";
  document.getElementById('btn-ask').disabled = false;
  document.getElementById('hint-text').textContent = "質問すると、隠された好みや性格のヒントが聞けて満足度がアップします！";
  hintIndex = 0;

  resetSelectedParts(); // 計画をリセット（0にする）
  showScreen('screen-phase1');
}

// ヒアリング（質問）をしてお客さんの本音を聞き出す
function askClient() {
  if (gameState.questionCount >= 2) return;

  gameState.questionCount++;
  gameState.satisfaction += 5; // 丁寧なヒアリングでお客さんの満足度+5%
  
  document.getElementById('client-face').textContent = faces[gameState.questionCount];
  const remain = 2 - gameState.questionCount;
  document.getElementById('ask-count-text').textContent = remain > 0 ? `あと${remain}回` : "質問終了";

  if (gameState.questionCount >= 2) {
    document.getElementById('btn-ask').disabled = true;
  }

  document.getElementById('hint-text').textContent = `${currentClient.hints[hintIndex % currentClient.hints.length]} （ごきげん度アップ！満足度+5%）`;
  hintIndex++;
}

// パーツやスタッフを選択する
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

// 現在選んでいるパーツの合計（費用・日数・品質）を計算する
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

  // 4つのパーツ・スタッフがすべて選ばれたら「つぎへ」ボタンを押せるようにする
  const isReady = selectedParts.body && selectedParts.ai && selectedParts.arm && selectedParts.staff;
  document.getElementById('btn-to-phase2').disabled = !isReady;
}

/**
 * 【要件定義 〜 設計への進捗バー】
 * 話し合った内容をもとに「設計図（つくり方の計画書）」を描きます。
 */
function startPhase1To2Transition() {
  showScreen('screen-transition-1-2');
  let p = 0;
  const bar = document.getElementById('transition-bar');
  const timer = setInterval(() => {
    p += 10;
    bar.style.width = `${p}%`;
    if (p >= 100) {
      clearInterval(timer);
      setTimeout(goToPhase2, 300);
    }
  }, 100);
}

/**
 * 【ステップ2：基本設計（きほんせっけい）】
 * 設計図のチェック中に起きたトラブルを解決します。
 */
function goToPhase2() {
  showScreen('screen-phase2');
  setupRandomDesignEvent();
}

function setupRandomDesignEvent() {
  const box = document.getElementById('design-event-box');
  const title = document.getElementById('design-event-title');
  const desc = document.getElementById('design-event-desc');
  const choices = document.getElementById('design-choices');
  choices.innerHTML = "";

  const isBudgetCut = Math.random() < 0.5;

  if (isBudgetCut) {
    title.textContent = "🚨 会社の予算カット（お金の削減）命令！";
    desc.textContent = "会社の都合により、プロジェクトで使えるお金を15万円減らすように命令されました！";
    choices.innerHTML = `
      <button class="btn btn-choice" onclick="handleDesignChoice('budget_A')">【A】設計を見直して安くする（費用-15万円 / 日数+2日）</button>
      <button class="btn btn-choice" onclick="handleDesignChoice('budget_B')">【B】会社と交渉してお金を守る（成功率50%！失敗すると遅れが発生）</button>
    `;
  } else {
    title.textContent = "🚨 設計段階でパーツの相性トラブル発生！";
    desc.textContent = "選んだパーツ同士の組み合わせに問題が見つかり、このままだと壊れる危険があります！";
    choices.innerHTML = `
      <button class="btn btn-choice" onclick="handleDesignChoice('quality_A')">【A】日数を伸ばしてじっくり直す（日数+4日 / 品質+10点）</button>
      <button class="btn btn-choice" onclick="handleDesignChoice('quality_B')">【B】このまま進めてスピード優先（品質-15点）</button>
      <button class="btn btn-choice" onclick="handleDesignChoice('quality_C')">【C】追加のお金で専門家に頼む（費用+15万円）</button>
    `;
  }
}

function handleDesignChoice(type) {
  const box = document.getElementById('design-event-box');

  if (type === 'budget_A') {
    gameState.cost -= 15;
    gameState.days += 2;
    alert("👌 設計を見直してコスト削減に成功！ですが調整に2日多くかかりました。");
  } else if (type === 'budget_B') {
    if (Math.random() < 0.5) {
      alert("🎉 会社との交渉に成功！予算を削られずに済みました！");
    } else {
      alert("😭 交渉失敗... 会社から怒られて開発が遅れました。（日数+3日 / 満足度-10%）");
      gameState.days += 3;
      gameState.satisfaction -= 10;
    }
  } else if (type === 'quality_A') {
    gameState.days += 4;
    gameState.quality += 10;
    alert("🔧 丁寧に修正を行ったため、品質（出来ばえ）が10点上がりました！（日数+4日）");
  } else if (type === 'quality_B') {
    gameState.quality -= 15;
    alert("⚡ スケジュールを優先してそのまま進めました。（品質-15点）");
  } else if (type === 'quality_C') {
    gameState.cost += 15;
    alert("💰 専門家のサポートを受け、出来ばえを保ったまま設計完了！（費用+15万円）");
  }

  box.style.display = 'none';
  document.getElementById('btn-to-phase3').style.display = 'block';
}

/**
 * 【ステップ3：開発（かいはつ）】
 * プログラミングや組み立てを行い、実際にロボットを作ります。
 */
function goToPhase3() {
  showScreen('screen-phase3');
  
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

/**
 * 【ステップ4：テスト】
 * できあがったロボットが正しく動くか動かして確かめます。
 */
function goToPhase4() {
  showScreen('screen-phase4');
}

function handleTestChoice(choice) {
  const box = document.getElementById('test-event-box');
  if (choice === 'A') {
    gameState.satisfaction += 20;
    gameState.days += 4;
    gameState.cost += 10;
    alert("😁 お客さんは大喜び！（満足度大幅アップ！）ですが日数とお金が増えました。");
  } else if (choice === 'B') {
    if (Math.random() < 0.7) {
      alert("🤝 交渉成立！追加のお金15万円と日数3日をもらいました！");
      currentClient.budget += 15;
      gameState.days += 3;
    } else {
      alert("😰 交渉失敗... 追加は諦めてもらいましたが満足度が下がりました。（満足度-15%）");
      gameState.satisfaction -= 15;
    }
  } else if (choice === 'C') {
    alert("🙅‍♂️ きっぱり断りました。約束通りの日数を守ります。（満足度-20%）");
    gameState.satisfaction -= 20;
  }
  box.style.display = 'none';
  document.getElementById('btn-to-result').style.display = 'block';
}

/**
 * 【結果発表・納品（のうひん）】
 * ロボットをお客さんに渡し、QCD（出来ばえ・お金・日数）の総合スコアを計算します。
 */
function goToResult() {
  showScreen('screen-result');

  let profit = currentClient.budget - gameState.cost;
  let finalSat = gameState.satisfaction;

  // お客さんの好みに合っていたらボーナス点！
  if (currentClient.pref === 'quality' && gameState.quality >= currentClient.quality) {
    finalSat += 15;
  } else if (currentClient.pref === 'days' && gameState.days <= currentClient.days) {
    finalSat += 15;
  } else if (currentClient.pref === 'cost' && profit >= 20) {
    finalSat += 15;
  }

  // --- QCD得点算出 ---
  // Quality(Q: 出来ばえ): 目標に対してどれくらい達成できたか (100点満点)
  let qScore = Math.min(100, Math.max(0, Math.round((gameState.quality / currentClient.quality) * 100)));
  
  // Cost(C: コスト): どれくらいお金（利益）を残せたか
  let cScore = Math.min(100, Math.max(0, 75 + Math.round(profit * 1.2)));

  // Delivery(D: 納期): 約束の日数を守れたか (遅れると1日につき-10点)
  let delay = Math.max(0, gameState.days - currentClient.days);
  let dScore = Math.min(100, Math.max(0, 100 - (delay * 10)));

  // QCDの平均点
  let qcdTotal = Math.round((qScore + cScore + dScore) / 3);
  gameState.qcdTotal = qcdTotal;

  document.getElementById('res-qcd-total').textContent = qcdTotal;
  document.getElementById('res-q-score').textContent = qScore;
  document.getElementById('res-c-score').textContent = cScore;
  document.getElementById('res-d-score').textContent = dScore;

  document.getElementById('final-robot-illustration').textContent = `${selectedParts.body.icon}${selectedParts.arm.icon}`;
  document.getElementById('final-robot-name').textContent = `「${selectedParts.body.name} × ${selectedParts.ai.name}」`;

  const isDaysOk = gameState.days <= currentClient.days;
  const isQualityOk = gameState.quality >= currentClient.quality;
  const isProfitOk = profit >= 0;

  document.getElementById('res-satisfaction').textContent = `${Math.max(0, finalSat)}%`;
  document.getElementById('res-profit').textContent = `${profit}万円`;
  document.getElementById('res-days').textContent = `${gameState.days}日（目標:${currentClient.days}日）`;
  document.getElementById('res-quality').textContent = `${gameState.quality}点（目標:${currentClient.quality}点）`;

  let rank = "Bランク";
  let comment = "無事に渡せました！プロジェクト管理の基本はバッチリです！";

  if (isDaysOk && isQualityOk && isProfitOk && finalSat >= 95) {
    rank = "👑 Sランク（伝説のリーダーSE）";
    comment = "素晴らしい！お客さんの隠された好みも見抜き、日数・お金・出来ばえすべてで最高の成果を出しました！";
  } else if (isDaysOk && isQualityOk && isProfitOk) {
    rank = "🥇 Aランク（プロのSE）";
    comment = "見事です！しっかり利益を残して要望通りのロボットを完成させました！";
  } else if (!isDaysOk || !isProfitOk) {
    rank = "⚠️ Cランク（赤字または遅れ）";
    comment = "日数が遅れたか、予算オーバーになってしまいました... トラブル対応の計画を見直してみよう！";
  }

  document.getElementById('res-rank').textContent = rank;
  document.getElementById('res-comment').textContent = comment;

  document.getElementById('ranking-form-box').style.display = 'block';
  renderRankingTable();
}

// ----------------------------------------------------
// ランキング機能 (ブラウザ内に保存)
// ----------------------------------------------------
function getRankingData() {
  const data = localStorage.getItem('robot_game_ranking_top10');
  if (!data) {
    return [
      { name: "ACE01", score: 95 },
      { name: "PRO02", score: 88 },
      { name: "ROBOT", score: 82 },
      { name: "HIYOK", score: 75 },
      { name: "GUEST", score: 65 }
    ];
  }
  return JSON.parse(data);
}

function submitScore() {
  const input = document.getElementById('player-name-input');
  let name = input.value.trim().toUpperCase();
  
  if (!name || name.length > 5) {
    alert("アルファベット5文字以内で入力してください（例: TAROU）");
    return;
  }

  let ranking = getRankingData();
  ranking.push({ name: name, score: gameState.qcdTotal });
  
  ranking.sort((a, b) => b.score - a.score);
  ranking = ranking.slice(0, 10);

  localStorage.setItem('robot_game_ranking_top10', JSON.stringify(ranking));
  
  alert(`🏅 ${name} さんのスコア (${gameState.qcdTotal}点) を登録しました！`);
  document.getElementById('ranking-form-box').style.display = 'none';
  renderRankingTable();
}

function renderRankingTable() {
  const ranking = getRankingData();
  const tbody = document.getElementById('ranking-table-body');
  if (!tbody) return;

  tbody.innerHTML = "";
  ranking.forEach((item, index) => {
    const tr = document.createElement('tr');
    let rankBadge = `${index + 1}位`;
    if (index === 0) rankBadge = "🥇 1位";
    else if (index === 1) rankBadge = "🥈 2位";
    else if (index === 2) rankBadge = "🥉 3位";

    tr.innerHTML = `
      <td style="font-weight:bold;">${rankBadge}</td>
      <td style="font-family:monospace; font-weight:bold; letter-spacing:1px;">${item.name}</td>
      <td style="color:#1d4ed8; font-weight:bold;">${item.score}点</td>
    `;
    tbody.appendChild(tr);
  });
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
  }
}

// 選択状態を完全にゼロリセットする
function resetSelectedParts() {
  selectedParts = { body: null, ai: null, arm: null, staff: null };
  gameState.cost = 0;
  gameState.days = 0;
  gameState.quality = 0;

  document.getElementById('total-cost').textContent = "0万円";
  document.getElementById('total-days').textContent = "0日";
  document.getElementById('total-quality').textContent = "0点";
  document.getElementById('btn-to-phase2').disabled = true;

  document.querySelectorAll('.opt-btn').forEach(btn => btn.classList.remove('selected'));
}

function resetGame() {
  document.getElementById('design-event-box').style.display = 'block';
  document.getElementById('btn-to-phase3').style.display = 'none';
  document.getElementById('test-event-box').style.display = 'block';
  document.getElementById('btn-to-result').style.display = 'none';
  showScreen('screen-client-select');
}
