const TYPES = [
  {
    id: "kikyo",
    name: "気虚タイプ",
    shortName: "気虚",
    color: "#b9d3bf",
    summary: "エネルギー不足で、疲れやすさや冷え、胃腸の弱さが出やすい傾向です。",
    advice: "無理な運動や冷たいものを控え、温かく消化にやさしい食事と休息を意識しましょう。",
    items: [
      "疲れやすい・体がだるい",
      "運動すると諸症状が悪化する",
      "血圧が低い",
      "漏れ出すような汗をかく",
      "よく息切れをする",
      "風邪をひきやすい",
      "花粉症",
      "食欲不振や胃もたれしやすい",
      "月経がだらだら続く",
      "軟便や下痢をしやすい",
      "冷え性でよく寒がる",
      "舌の色が薄く、ぼってりしていて、歯形がついている",
    ],
  },
  {
    id: "kitai",
    name: "気滞タイプ",
    shortName: "気滞",
    color: "#e5c1bf",
    summary: "気のめぐりが滞り、イライラ、落ち込み、張り感などが出やすい傾向です。",
    advice: "深呼吸、軽い散歩、香りのよい食材などで、気分と体をゆるめる時間を作りましょう。",
    items: [
      "よくイライラする",
      "よく気分が落ち込む",
      "ため息をよくつく",
      "眠れない・夢が多い",
      "一定しない痛みがある",
      "うつ・情緒不安定・自律神経失調症",
      "ストレスで諸症状が悪化する",
      "ゲップやおならがでる",
      "月経前に胸やお腹が張ったり調子が悪くなる",
      "喉が詰まった感じがよくある",
      "月経不順（いつくるかわからない）",
      "舌の両端が赤い",
    ],
  },
  {
    id: "inkyo",
    name: "陰虚タイプ",
    shortName: "陰虚",
    color: "#c9c9ec",
    summary: "体をうるおす力が不足し、ほてり、乾燥、寝汗などが出やすい傾向です。",
    advice: "夜更かしや辛いものを控え、うるおいを補う食材と睡眠を大切にしましょう。",
    items: [
      "体が熱っぽい",
      "午後になると微熱が出る",
      "のぼせがある",
      "手足がほてる",
      "口や喉、鼻がよく乾燥する",
      "喉風邪をひきやすい",
      "便が硬く、コロコロしている",
      "寝汗をよくかく",
      "皮膚・毛髪が乾燥している",
      "おしっこに行く回数が少ない",
      "舌は赤くて苔がほとんどなく、舌表面に裂け目が多い",
    ],
  },
  {
    id: "tanshitsu",
    name: "痰湿タイプ",
    shortName: "痰湿",
    color: "#e8edf2",
    summary: "余分な水分や重だるさがたまり、むくみ、胃の重さ、痰などが出やすい傾向です。",
    advice: "甘いもの、脂っこいもの、冷たい飲み物を控え、体を動かして水分代謝を助けましょう。",
    items: [
      "体が重だるい",
      "体がむくみやすい",
      "口臭・体臭が気になる",
      "肥満。または水太りタイプ",
      "脂性肌・吹き出物が多い",
      "腰痛・関節痛が気になる",
      "よく痰がでる",
      "よく吐き気やめまいがある",
      "下痢しやすい",
      "胃がぽちゃぽちゃする",
      "雨の日に体調を崩しやすい",
      "おりものが多い",
      "舌の苔がべったり厚い",
    ],
  },
  {
    id: "kekkyo",
    name: "血虚タイプ",
    shortName: "血虚",
    color: "#e8e3bf",
    summary: "血の不足により、顔色、めまい、しびれ、乾燥、不眠などが出やすい傾向です。",
    advice: "栄養を抜きすぎず、鉄分やたんぱく質を含む食事と睡眠で回復を支えましょう。",
    items: [
      "顔色が白く、艶がない",
      "めまい・立ちくらみがある",
      "手足がよく痺れる",
      "髪が細く、元気がない",
      "肌の乾燥感",
      "爪が割れやすい",
      "皮膚が薄い",
      "集中力が弱く、物忘れが多い",
      "月経周期がよく乱れる",
      "月経出血が少ない",
      "不眠",
    ],
  },
  {
    id: "oketsu",
    name: "瘀血タイプ",
    shortName: "瘀血",
    color: "#edc6d2",
    summary: "血のめぐりが滞り、刺すような痛み、肩こり、シミ、月経痛などが出やすい傾向です。",
    advice: "体を冷やさず、軽い運動や入浴で巡りを助ける習慣を増やしましょう。",
    items: [
      "目の下のクマやシミが気になる",
      "肩こり・頭痛が起きやすい",
      "手足がよく痺れる",
      "脚の静脈が浮き上がっている",
      "不整脈や胸に痛みがよく起こる",
      "月経痛がひどい",
      "経血にレバー状の塊がある",
      "高血圧・高脂血症",
      "顔色や唇の色が暗い",
      "舌の色が紫色、暗い斑点がある",
      "舌の裏に紫色の静脈が出ている",
      "しこり・筋腫などの腫瘍を形成しやすい",
    ],
  },
];

const form = document.querySelector("#diagnosisForm");
const checkedCount = document.querySelector("#checkedCount");
const result = document.querySelector("#result");
const resultTitle = document.querySelector("#resultTitle");
const resultSummary = document.querySelector("#resultSummary");
const topTypes = document.querySelector("#topTypes");
const scoreboard = document.querySelector("#scoreboard");
const customerName = document.querySelector("#customerName");
const copyStatus = document.querySelector("#copyStatus");
const saveImageButton = document.querySelector("#saveImage");
const imagePreview = document.querySelector("#imagePreview");
const resultImage = document.querySelector("#resultImage");
const downloadImage = document.querySelector("#downloadImage");
let latestScores = [];
let latestLeaders = [];

function renderForm() {
  form.innerHTML = TYPES.map(
    (type) => `
      <fieldset class="type-card" style="--type-color: ${type.color}">
        <div class="type-card__head">
          <legend class="type-card__name">${type.name}</legend>
          <span class="badge" id="badge-${type.id}">0個</span>
        </div>
        <div class="check-list">
          ${type.items
            .map(
              (item, index) => `
                <label class="check-item">
                  <input type="checkbox" name="${type.id}" value="${index}" />
                  <span>${item}</span>
                </label>
              `,
            )
            .join("")}
        </div>
      </fieldset>
    `,
  ).join("");
}

function getScores() {
  return TYPES.map((type) => {
    const score = form.querySelectorAll(`input[name="${type.id}"]:checked`).length;
    return { ...type, score };
  });
}

function updateCounts() {
  const scores = getScores();
  const total = scores.reduce((sum, type) => sum + type.score, 0);
  checkedCount.textContent = total;
  scores.forEach((type) => {
    document.querySelector(`#badge-${type.id}`).textContent = `${type.score}個`;
  });
}

function showResults() {
  const scores = getScores().sort((a, b) => b.score - a.score);
  const maxScore = scores[0].score;
  const leaders = scores.filter((type) => type.score === maxScore && maxScore > 0);
  const name = customerName.value.trim();
  const subject = name ? `${name}さん` : "あなた";

  if (maxScore === 0) {
    resultTitle.textContent = "まだチェックが入っていません";
    resultSummary.textContent = "気になる項目を選んでから、もう一度結果を見てください。";
    topTypes.innerHTML = "";
    scoreboard.innerHTML = renderScoreboard(scores);
  } else {
    const title = leaders.length === 1
      ? `${subject}は「${leaders[0].name}」の傾向が高めです`
      : `${subject}は複数タイプの傾向が同じくらい出ています`;
    resultTitle.textContent = title;
    resultSummary.textContent = `一番高い点数は ${maxScore} 個です。点数が高いタイプから、今の体調の整え方を見ていきましょう。`;
    topTypes.innerHTML = leaders.map(renderTopType).join("");
    scoreboard.innerHTML = renderScoreboard(scores);
  }

  latestScores = scores;
  latestLeaders = leaders;
  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderTopType(type) {
  return `
    <article class="top-type" style="--type-color: ${type.color}">
      <h3>${type.name}：${type.score}個</h3>
      <p>${type.summary}</p>
      <p><strong>おすすめ：</strong>${type.advice}</p>
    </article>
  `;
}

function renderScoreboard(scores) {
  const maxScore = Math.max(1, ...scores.map((type) => type.score));
  return scores
    .map((type) => {
      const width = Math.round((type.score / maxScore) * 100);
      return `
        <div class="score-row" style="--type-color: ${type.color}; --bar-width: ${width}%">
          <strong>${type.shortName}</strong>
          <div class="bar" aria-hidden="true"><span></span></div>
          <span>${type.score}個</span>
        </div>
      `;
    })
    .join("");
}

function resetForm() {
  form.reset();
  result.hidden = true;
  imagePreview.hidden = true;
  resultImage.removeAttribute("src");
  downloadImage.removeAttribute("href");
  copyStatus.textContent = "";
  updateCounts();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resultText() {
  const scores = getScores().sort((a, b) => b.score - a.score);
  const maxScore = scores[0].score;
  const leaders = scores.filter((type) => type.score === maxScore && maxScore > 0);
  const name = customerName.value.trim();
  const lines = [
    "農家の玉手箱「不調タイプ診断」",
    name ? `お名前：${name}` : "",
    maxScore > 0 ? `一番高いタイプ：${leaders.map((type) => type.name).join("、")}` : "一番高いタイプ：未判定",
    "",
    "点数",
    ...scores.map((type) => `${type.name}：${type.score}個`),
  ].filter(Boolean);
  return lines.join("\n");
}

async function copyResult() {
  try {
    await navigator.clipboard.writeText(resultText());
    copyStatus.textContent = "結果をコピーしました。";
  } catch {
    copyStatus.textContent = "コピーできませんでした。画面の結果を確認してください。";
  }
}

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const chars = [...text];
  const lines = [];
  let line = "";

  chars.forEach((char) => {
    const test = line + char;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = char;
    } else {
      line = test;
    }
  });

  if (line) lines.push(line);
  const visible = lines.slice(0, maxLines);
  visible.forEach((visibleLine, index) => {
    const suffix = index === maxLines - 1 && lines.length > maxLines ? "…" : "";
    ctx.fillText(visibleLine + suffix, x, y + index * lineHeight);
  });
  return visible.length * lineHeight;
}

function drawResultImage() {
  const scores = latestScores.length ? latestScores : getScores().sort((a, b) => b.score - a.score);
  const maxScore = scores[0].score;
  const leaders = latestLeaders.length
    ? latestLeaders
    : scores.filter((type) => type.score === maxScore && maxScore > 0);
  const mainType = leaders[0];
  const width = 1080;
  const height = 1500;
  const canvas = document.createElement("canvas");
  const scale = 2;
  canvas.width = width * scale;
  canvas.height = height * scale;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  ctx.fillStyle = "#f7f0e7";
  ctx.fillRect(0, 0, width, height);

  const grad = ctx.createLinearGradient(0, 0, width, 360);
  grad.addColorStop(0, "#4a2a1d");
  grad.addColorStop(1, "#8a4f32");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, 360);

  ctx.fillStyle = "rgba(255,255,255,0.16)";
  for (let i = 0; i < 9; i += 1) {
    ctx.beginPath();
    ctx.arc(820 + i * 24, 70 + i * 16, 120 + i * 8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 34px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("農家の玉手箱", 64, 82);
  ctx.font = "900 72px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("不調タイプ診断", 64, 172);
  ctx.font = "700 34px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("セルフチェック結果", 64, 235);

  roundedRect(ctx, 48, 300, 984, 1120, 34);
  ctx.fillStyle = "#fffdfa";
  ctx.fill();

  ctx.fillStyle = "#7a452d";
  ctx.font = "900 34px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("一番高いタイプ", 90, 375);

  if (!mainType) {
    ctx.fillStyle = "#241c17";
    ctx.font = "900 56px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("未判定", 90, 460);
    ctx.font = "600 32px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("気になる項目をチェックしてから保存してください。", 90, 535);
  } else {
    roundedRect(ctx, 90, 410, 900, 286, 28);
    ctx.fillStyle = mainType.color;
    ctx.fill();
    ctx.fillStyle = "rgba(36,28,23,0.08)";
    ctx.fillRect(90, 410, 900, 286);
    ctx.fillStyle = "#241c17";
    ctx.font = "900 70px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(mainType.name, 128, 500);
    ctx.font = "900 42px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(`${mainType.score} 個`, 128, 575);
    ctx.font = "700 29px -apple-system, BlinkMacSystemFont, sans-serif";
    wrapText(ctx, mainType.summary, 128, 625, 820, 39, 3);
  }

  ctx.fillStyle = "#241c17";
  ctx.font = "900 38px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("タイプ別スコア", 90, 765);

  const imageMaxScore = Math.max(1, ...scores.map((type) => type.score));
  scores.forEach((type, index) => {
    const y = 825 + index * 82;
    ctx.fillStyle = "#241c17";
    ctx.font = "800 30px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(type.name, 90, y + 10);
    roundedRect(ctx, 295, y - 14, 580, 32, 16);
    ctx.fillStyle = "#e7d7c8";
    ctx.fill();
    if (type.score > 0) {
      roundedRect(ctx, 295, y - 14, Math.max(32, (type.score / imageMaxScore) * 580), 32, 16);
      ctx.fillStyle = type.color;
      ctx.fill();
      ctx.fillStyle = "rgba(36,28,23,0.10)";
      ctx.fill();
    }
    ctx.fillStyle = "#241c17";
    ctx.font = "900 30px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(`${type.score}個`, 905, y + 10);
  });

  const noteY = 1290;
  roundedRect(ctx, 90, noteY, 900, 92, 22);
  ctx.fillStyle = "#fff3d9";
  ctx.fill();
  ctx.fillStyle = "#4a2a1d";
  ctx.font = "700 25px -apple-system, BlinkMacSystemFont, sans-serif";
  wrapText(ctx, "この診断は医療診断ではなく、現在の体調傾向を知るセルフチェックです", 120, noteY + 40, 840, 34, 2);

  ctx.fillStyle = "#5f5249";
  ctx.font = "700 24px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("農家の玉手箱「不調タイプ診断」", 90, 1460);

  return canvas;
}

function canvasToBlob(canvas) {
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png", 0.95));
}

async function saveResultImage() {
  if (result.hidden) {
    showResults();
  }

  copyStatus.textContent = "結果画像を作成しています。";
  const canvas = drawResultImage();
  const blob = await canvasToBlob(canvas);
  const fileName = `不調タイプ診断結果-${new Date().toISOString().slice(0, 10)}.png`;
  const file = new File([blob], fileName, { type: "image/png" });
  const url = URL.createObjectURL(blob);

  resultImage.src = url;
  downloadImage.href = url;
  downloadImage.download = fileName;
  imagePreview.hidden = false;

  const looksMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (looksMobile && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: "不調タイプ診断結果",
        text: "農家の玉手箱「不調タイプ診断」の結果です。",
      });
      copyStatus.textContent = "共有メニューから画像を保存できます。";
      return;
    } catch (error) {
      if (error.name === "AbortError") {
        copyStatus.textContent = "画像を表示しました。長押しでも保存できます。";
        return;
      }
    }
  }

  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  copyStatus.textContent = "結果画像を作成しました。スマホでは画像の長押し保存も使えます。";
}

renderForm();
updateCounts();

form.addEventListener("change", updateCounts);
document.querySelector("#showResult").addEventListener("click", showResults);
document.querySelector("#resetTop").addEventListener("click", resetForm);
document.querySelector("#resetBottom").addEventListener("click", resetForm);
document.querySelector("#copyResult").addEventListener("click", copyResult);
document.querySelector("#printResult").addEventListener("click", () => window.print());
saveImageButton.addEventListener("click", saveResultImage);
