"use strict";

const icons = {
  vision: '<path d="M3 7h5l2-3h4l2 3h5v13H3Z"/><circle cx="12" cy="13" r="4"/>',
  ramen: '<path d="M2 11h20c-1 6-5 9-10 9S3 17 2 11ZM8 21h8M7 11V6l14-4M7 8l15-2M10 7v4m3-4v4"/>',
  motor: '<circle cx="12" cy="12" r="10"/><path d="M7 16V8l5 6 5-6v8"/>',
  restaurant: '<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18M20 21V3c-3 1.7-5 5.6-5 9h5"/>',
  drink: '<path d="M5 8h14l-2 13H7L5 8Zm8 0 2-5h4M4 8h16M8 13h8"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h18M11 10v11"/>',
  activity: '<path d="M2 12h4l3-7 4 14 3-7h6"/>',
  clipboard: '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="m9 14 2 2 4-4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2-3 4m.1 3h.01"/>',
  radio: '<circle cx="12" cy="12" r="2"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9m9-9a6.4 6.4 0 0 1 0 9M4.5 4.5a10.6 10.6 0 0 0 0 15m15-15a10.6 10.6 0 0 1 0 15"/>',
  reset: '<path d="M3 11a9 9 0 1 1 2.6 7.4M3 4v7h7"/>',
  play: '<path d="m8 5 12 7-12 7Z"/>',
  pause: '<path d="M9 5v14m6-14v14"/>',
  box: '<path d="m3 7 9-4 9 4v10l-9 4-9-4Zm0 0 9 4 9-4m-9 4v10M8 5l9 4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  wallet: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M21 10h-6a2 2 0 0 0 0 4h6m-5-2h.01"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  "arrow-up": '<path d="M12 20V5m-6 6 6-6 6 6"/>',
  sliders: '<path d="M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-6 2v4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  temp: '<path d="M9 14V6a3 3 0 0 1 6 0v8a5 5 0 1 1-6 0Zm3-5v8"/><circle cx="12" cy="17" r="1"/>',
  humidity: '<path d="M12 3c3 5 7 8 7 12a7 7 0 0 1-14 0c0-4 4-7 7-12Zm-3 13a3 3 0 0 0 3 2"/>',
  hot: '<path d="M12 2c4 5 8 8 8 13a8 8 0 0 1-16 0c0-3 1-5 3-7 .5 3 1.5 4 3 5 2-3 3-7 2-11Z"/>',
  door: '<path d="M5 21V4h14v17M3 21h18m-7-9h.01M9 4v17"/>',
  wash: '<path d="M3 14c2 0 2-2 5-2s3 2 5 2 3-2 6-2h2M3 19c2 0 2-2 5-2s3 2 5 2 3-2 6-2h2M12 3c2 2 3 3 3 4a3 3 0 0 1-6 0c0-1 1-2 3-4Z"/>',
  air: '<path d="M3 8h12a2 2 0 1 0-2-2M3 12h16a2 2 0 1 1-2 2M3 16h8a2 2 0 1 1-2 2"/>',
  brew: '<path d="M5 9h12v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9Zm12 1h2a2 2 0 0 1 0 4h-2M8 6V3m4 3V2m4 4V3"/>',
  filter: '<path d="M4 4h16l-6 8v6l-4 2v-8L4 4Zm2 3h12"/>',
  brix: '<path d="M12 3c3 5 7 8 7 12a7 7 0 0 1-14 0c0-4 4-7 7-12Zm-3 10h.01M15 16h.01m-6 3 6-8"/>',
  seal: '<path d="M5 17h14l-1 4H6l-1-4Zm0-7h14M8 10v3m8-3v3M12 3v4m-2-2 2 2 2-2"/>',
  grip: '<path d="M9 5h.01m6 0h.01M9 12h.01m6 0h.01M9 19h.01m6 0h.01" stroke-width="3.3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  close: '<path d="m6 6 12 12m0-12L6 18"/>'
};

const budget = 8000;
const storeKey = "restaurant-iot-layout-v1";
const starter = { cold: "temp", pantry: "humidity" };
const devices = {
  temp: { name: "冷藏溫度感測器", short: "冷藏溫度", cost: 1200, unit: "°C", base: 4, spread: .9, threshold: 7, limit: "低於 7 °C", high: true, digits: 1 },
  humidity: { name: "環境濕度感測器", short: "環境濕度", cost: 950, unit: "%", base: 49, spread: 6, threshold: 65, limit: "低於 65 %RH", high: true, digits: 0 },
  hot: { name: "熱藏溫度探針", short: "熱藏溫度", cost: 1800, unit: "°C", base: 66, spread: 2.5, threshold: 60, limit: "高於 60 °C", high: false, digits: 1 },
  door: { name: "門磁感測器", short: "門磁", cost: 850, unit: "秒", base: 2, spread: 2, threshold: 30, limit: "開門少於 30 秒", high: true, digits: 0 },
  wash: { name: "漏水感測器", short: "漏水水位", cost: 1500, unit: "cm", base: .1, spread: .12, threshold: .5, limit: "低於 0.5 cm", high: true, digits: 1 },
  air: { name: "二氧化碳感測器", short: "CO₂ 濃度", cost: 2100, unit: "ppm", base: 720, spread: 80, threshold: 1000, limit: "低於 1,000 ppm", high: true, digits: 0 }
};
const zones = {
  cold: { name: "冷藏區", fits: ["temp", "door"], fixtures: ["fridge", "fridge"] },
  pantry: { name: "乾貨區", fits: ["humidity"], fixtures: ["shelf", "shelf"] },
  kitchen: { name: "烹調區", fits: ["hot"], fixtures: ["stove", "stove"] },
  pass: { name: "出餐保溫區", fits: ["hot"], fixtures: ["counter"] },
  clean: { name: "清洗區", fits: ["wash"], fixtures: ["sink"] },
  dining: { name: "用餐區", fits: ["air"], fixtures: ["table", "table", "table", "table"] }
};
const scenarios = {
  cold: {
    name: "午餐尖峰 · 冷藏門未關", zone: "cold",
    description: "尖峰時段頻繁取用食材。比較冷藏溫度與開門時間各能看出什麼。",
    faults: { temp: 11, door: 66 },
    options: ["關門後直接使用這批食材", "關好門、暫停使用受影響食材，查核時間與溫度紀錄", "關掉警示，等打烊再處理"],
    correct: 1, explanation: "冷藏回溫需要時間。保留紀錄、隔離並評估食材，才能決定是否使用。門磁能提示開門情形，食材溫度仍需另外確認。"
  },
  damp: {
    name: "梅雨季 · 乾貨區受潮", zone: "pantry",
    description: "雨天後門附近變得潮濕。觀察乾貨區的濕度變化。",
    faults: { humidity: 78 },
    options: ["隔離受潮疑慮品、檢查包裝與水氣來源，再除濕", "將受潮包裝混進乾燥庫存", "把乾貨袋打開晾乾後繼續販售"],
    correct: 0, explanation: "濕度升高提示包材與乾貨有受潮風險。先隔離並檢查庫存，再處理水氣來源。"
  },
  heat: {
    name: "供餐中 · 保溫設備降溫", zone: "pass",
    description: "出餐保溫設備運轉異常。比較出餐區和烹調區的讀值。",
    faults: { hot: 51 },
    options: ["調高保溫設定後繼續供餐", "以食物外觀看起來正常為準", "暫停供應受影響餐點，以探針與紀錄確認時間、溫度，再評估處理"],
    correct: 2, explanation: "保溫下降時應暫停供應、確認實際食品溫度和暴露時間，依作業程序決定如何處理。"
  },
  leak: {
    name: "清洗作業 · 工作區積水", zone: "clean",
    description: "清洗設備下方出現積水。比較感測器警示與現場巡檢通報提供的資訊。",
    observation: "巡檢人員發現水槽下方有積水。",
    faults: { wash: 1.6 },
    options: ["隔離積水區、停用漏水設備，通報並依程序清潔", "用紙箱蓋住積水", "讓人員繼續在積水區工作"],
    correct: 0, explanation: "積水可能帶來滑倒與污染風險，應限制進入、處理漏水源並清潔。"
  },
  air: {
    name: "客滿時段 · 用餐區通風不足", zone: "dining",
    description: "人數增加時，觀察用餐區 CO₂ 濃度是否持續上升。",
    faults: { air: 1410 },
    options: ["以 CO₂ 讀值判定餐點保存良好", "檢查換氣設備、增加通風並持續觀察讀值", "任由數值升高，打烊後再檢查"],
    correct: 1, explanation: "CO₂ 可作為通風狀況的線索。改善換氣後持續複測，食品保存則應查核相應的時間與溫度紀錄。"
  }
};

const questions = [
  ["要直接監測冷藏區是否升溫，應部署哪個設備？", ["門磁感測器", "冷藏溫度感測器", "二氧化碳感測器"], 1, "冷藏溫度感測器可追蹤溫度。門磁紀錄門的開關，只能作為查找升溫原因的線索。"],
  ["冷藏區出現超溫警示，下一步應怎麼做？", ["壓低警示音，繼續備餐", "待溫度回復便直接使用食材", "隔離受影響食材，查核溫度和暴露時間"], 2, "應先管制受影響批次並保留紀錄，依管理程序評估。"],
  ["想掌握供餐期間熱食的保溫狀況，探針應優先放在哪裡？", ["出餐保溫區", "用餐區", "乾貨區"], 0, "出餐保溫區的探針能追蹤等待上菜的餐點是否持續保溫。"],
  ["濕度警示出現在乾貨區時，哪個處置適當？", ["將受潮品混入其他庫存", "檢查包裝並隔離疑似受潮品", "只把警示濕度調高"], 1, "找出受潮來源並檢查庫存，可減少品質損失和污染風險。"],
  ["預算只夠再買一台設備，應如何決定優先順序？", ["先買外觀最醒目的設備", "先買最昂貴的設備", "先補上風險較高、又缺乏監測的位置"], 2, "用風險和監測缺口安排支出，例如優先處理已發現的冷藏或熱藏管控問題。"]
];

const modes = {
  restaurant: {
    name: "餐廳", intro: "在有限預算內部署感測設備，找出異常，守護餐廳的食品品質。",
    flow: "將設備放到適合的區域", firstScenario: "cold",
    reference: "https://www.fda.gov.tw/TC/siteContent.aspx?sid=2572",
    guide: "冷藏與熱藏界線參考食藥署資料。濕度、開門時間、漏水水位與 CO₂ 警戒值為本課程的模擬設定。",
    budget, storeKey, starter, devices, zones, scenarios, questions
  },
  ramen: createRamen(devices),
  coffee: createCoffee(),
  "drink-shop": createDrinkShop(devices)
};

const $ = (selector) => document.querySelector(selector);
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const tile = (type) => `<span class="tile ${type}">${icon(type)}</span>`;
const money = (value) => value.toLocaleString("en-US");
const spent = (layout, catalog = mode.devices) => Object.values(layout).reduce((total, type) => total + catalog[type].cost, 0);
const modeKey = "food-service-iot-mode-v1";

function loadLayout(mode) {
  try {
    const saved = JSON.parse(localStorage.getItem(mode.storeKey));
    if (saved && typeof saved === "object") {
      const valid = Object.fromEntries(Object.entries(mode.zones).filter(([zone, spec]) => spec.fits.includes(saved[zone])).map(([zone]) => [zone, saved[zone]]));
      if (spent(valid, mode.devices) <= mode.budget) return valid;
    }
  } catch {
    // Continue with the starter layout if browser storage is unavailable.
  }
  return { ...mode.starter };
}

const modeStates = Object.fromEntries(Object.entries(modes).map(([id, config]) => [id, {
  layout: loadLayout(config), samples: null, events: [], scenario: config.firstScenario,
  minute: 0, timer: null, fixed: false, selection: null, score: null, answers: []
}]));
let mode;
let state;
let dragging = null;
let toastTimer;
let eventNumber = 0;
let dialogReturn;
const dialog = $("#dialog");

function saveLayout() {
  try {
    localStorage.setItem(mode.storeKey, JSON.stringify(state.layout));
  } catch {
    // The current session remains playable without browser storage.
  }
}
function notify(message) {
  $("#toast").textContent = message;
  $("#toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $("#toast").hidden = true; }, 3800);
}
function time(minute = state.minute) {
  const total = (720 + minute) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}
function isWarning(type, value) {
  const device = mode.devices[type];
  if (device.upper !== undefined) return value < device.threshold || value > device.upper;
  return device.high ? value >= device.threshold : value <= device.threshold;
}
function createSample(zone, type, vary) {
  const device = mode.devices[type];
  const scenario = mode.scenarios[state.scenario];
  const anomaly = !state.fixed && state.minute >= 3 && scenario.zone === zone ? scenario.faults[type] : undefined;
  const base = anomaly ?? device.base;
  const noise = vary ? (Math.random() * 2 - 1) * device.spread : 0;
  return { minute: state.minute, value: Number(Math.max(0, base + noise).toFixed(device.digits)) };
}

function seedReadings() {
  state.samples = Object.fromEntries(Object.entries(state.layout).map(([zone, type]) => [zone, [createSample(zone, type, false)]]));
}
function sampleAll() {
  for (const [zone, type] of Object.entries(state.layout)) {
    state.samples[zone].push(createSample(zone, type, true));
    if (state.samples[zone].length > 12) state.samples[zone].shift();
  }
}
function formatValue(type, sample) {
  const device = mode.devices[type];
  return `${sample.value.toFixed(device.digits)} ${device.unit}`;
}
function readingMarkup(zone, type) {
  const sample = state.samples[zone].at(-1);
  const warning = isWarning(type, sample.value);
  return `<div class="reading">${tile(type)}<div class="reading-name"><strong>${mode.devices[type].short}</strong><small>${mode.zones[zone].name} · ${warning ? "超出設定範圍" : "正常"}</small></div><span class="reading-value${warning ? " warn" : ""}">${formatValue(type, sample)}</span></div>`;
}
function trendMarkup(zone, type) {
  const history = state.samples[zone];
  const device = mode.devices[type];
  const values = history.map(({ value }) => value);
  const limits = device.upper === undefined ? [device.threshold] : [device.threshold, device.upper];
  const min = Math.min(...values, ...limits) - device.spread;
  const max = Math.max(...values, ...limits) + device.spread;
  const y = (value) => 52 - (value - min) * 44 / (max - min);
  const points = values.map((value, index) => [8 + 284 * index / Math.max(values.length - 1, 1), y(value)]);
  const [lastX, lastY] = points.at(-1);
  const warning = isWarning(type, values.at(-1));
  return `<article class="trend-card">${readingMarkup(zone, type)}
    <svg class="spark${warning ? " warn" : ""}" viewBox="0 0 300 60" preserveAspectRatio="none" role="img" aria-label="最近 ${history.length} 筆讀值，最新 ${formatValue(type, history.at(-1))}，正常範圍 ${device.limit}">
      ${limits.map((limit) => `<line x1="8" x2="292" y1="${y(limit)}" y2="${y(limit)}" stroke="#ad744c" stroke-dasharray="4 4"/>`).join("")}
      <polyline points="${points.map((pair) => pair.join(",")).join(" ")}" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/>
      <circle cx="${lastX}" cy="${lastY}" r="3" fill="currentColor"/>
    </svg>
    <div class="chart-axis"><span>${time(history[0].minute)}</span><span>${time(history.at(-1).minute)}</span></div>
    <p>正常範圍 ${device.limit} · 虛線為警戒值</p></article>`;
}
function readingsView() {
  const entries = Object.entries(mode.zones).filter(([zone]) => state.layout[zone]).map(([zone]) => [zone, state.layout[zone]]);
  const first = [...entries].sort(([a, aType], [b, bType]) =>
    Number(isWarning(bType, state.samples[b].at(-1).value)) - Number(isWarning(aType, state.samples[a].at(-1).value)));
  $("#quick-readings").innerHTML = first.length ? first.slice(0, 2).map(([zone, type]) => readingMarkup(zone, type)).join("") : '<p class="empty">部署設備後顯示讀值。</p>';
  $("#all-readings").innerHTML = entries.length ? entries.map(([zone, type]) => trendMarkup(zone, type)).join("") : '<p class="empty">請先在平面圖上部署設備。</p>';
  $("#monitor-clock").textContent = `模擬時間 ${time()}`;
}
function activeEvents() {
  return state.events.filter((event) => event.status === "待處置");
}
function recordAlert(zone, type = null, sample = null) {
  state.events.unshift({
    id: ++eventNumber, zone, type, sample, minute: state.minute, scenario: state.scenario, status: "待處置"
  });
}
function detectAlerts() {
  let changed = false;
  for (const [zone, type] of Object.entries(state.layout)) {
    const latest = state.samples[zone].at(-1);
    if (!isWarning(type, latest.value) || activeEvents().some((event) => event.zone === zone)) continue;
    recordAlert(zone, type, latest);
    changed = true;
  }
  const { zone, observation } = mode.scenarios[state.scenario];
  if (observation && !state.fixed && state.minute >= 3 && !state.layout[zone] && !activeEvents().some((event) => event.zone === zone)) {
    recordAlert(zone);
    changed = true;
  }
  return changed;
}
function eventMarkup(event) {
  const source = event.sample ? mode.devices[event.type].short : "現場通報";
  const detail = event.sample ? formatValue(event.type, event.sample) : "未測量水位";
  return `<button type="button" class="event${event.status === "待處置" ? "" : " closed"}" data-event="${event.id}"><span><strong>${mode.zones[event.zone].name} · ${source}</strong><small>${time(event.minute)} · ${detail} · ${event.status}</small></span>${icon("arrow")}</button>`;
}
function eventsView() {
  const active = activeEvents();
  const count = $("#alert-count");
  count.textContent = active.length;
  count.classList.toggle("active", active.length > 0);
  $("#quick-alerts").innerHTML = active.length ? active.map(eventMarkup).join("") : `<p class="empty">${icon("check")}${state.events[0]?.status === "已處置" ? "目前無未處置警示，請持續觀察。" : "目前沒有異常警示"}</p>`;
  $("#all-alerts").innerHTML = state.events.length ? state.events.map(eventMarkup).join("") : '<p class="empty">感測器警示和現場通報會顯示在這裡。</p>';
}

function layoutView() {
  const used = spent(state.layout);
  $("#budget-value").innerHTML = `<small>NT$</small>${money(mode.budget - used)}<span class="sr-only"> 剩餘預算</span>`;
  $("#budget-spent").textContent = `已用 NT$ ${money(used)}`;
  $("#budget-progress").setAttribute("aria-valuenow", used);
  $("#budget-bar").style.width = `${used / mode.budget * 100}%`;
  $("#map-count").textContent = `${Object.keys(state.layout).length} / ${Object.keys(mode.zones).length} 區已部署`;
  for (const button of $("#catalog").children) {
    const type = button.dataset.device;
    button.setAttribute("aria-pressed", String(state.selection?.type === type && !state.selection.from));
  }
  mapView();
}
function mapView() {
  const line = $("#line-status");
  line.hidden = mode !== modes.ramen;
  if (!line.hidden) {
    const zone = mode.scenarios[state.scenario].zone;
    const monitored = Boolean(state.layout[zone]);
    line.textContent = activeEvents().length ? "出餐暫停 · 請處理警示"
      : !monitored ? "監控缺口 · 請部署" + mode.devices[mode.zones[zone].fits[0]].name
      : state.fixed ? "復機 · " + ["注湯加料", "送入取餐櫃", "等待取餐"][Math.min(2, state.minute - state.resumedAt)]
      : "出餐線 · " + ["等待訂單", "自動投麵", "煮麵中"][Math.min(2, state.minute)];
  }
  for (const button of $("#floor").children) {
    const zone = button.dataset.zone;
    const type = state.layout[zone];
    const issue = activeEvents().find((event) => event.zone === zone);
    const canPlace = state.selection && !type && mode.zones[zone].fits.includes(state.selection.type);
    button.classList.toggle("issue", !!issue);
    button.classList.toggle("suitable", !!canPlace);
    button.draggable = !!type;
    const marker = button.querySelector(".marker");
    const label = issue ? (issue.sample ? "異常警示" : "現場通報") : type ? mode.devices[type].short : "放置設備";
    marker.className = `marker${type ? " installed" : ""}${issue ? " alerting" : ""}`;
    if (marker.textContent !== label) marker.innerHTML = icon(issue ? "bell" : type || "plus") + label;
    button.setAttribute("aria-label", `${mode.zones[zone].name}，${label}`);
  }
}
function setSelection(selection) {
  state.selection = selection;
  const type = selection?.type;
  const action = selection?.from ? "移動" : "放置";
  $("#placement").innerHTML = type
    ? `${icon("target")} <span>已選擇${mode.devices[type].name}。點選空區${action}。 <button type="button" class="inline" data-action="cancel">取消</button></span>`
    : `${icon("info")} <span>每區可放置一台設備。設備拆除後會退還預算。</span>`;
  layoutView();
}

function place(selection, zone) {
  if (!selection || selection.from === zone) return;
  const { type, from } = selection;
  if (from && state.layout[from] !== type) return;
  if (state.layout[zone]) {
    notify(`${mode.zones[zone].name}已有設備，請先移除或選擇其他區域。`);
    return;
  }
  if (!mode.zones[zone].fits.includes(type)) {
    notify(`${mode.devices[type].name}適合配置於${Object.values(mode.zones).filter((spec) => spec.fits.includes(type)).map((spec) => spec.name).join("、")}。`);
    return;
  }
  if (!from && spent(state.layout) + mode.devices[type].cost > mode.budget) {
    notify("預算不足。請拆除一台設備，或選擇較低價的配置。");
    return;
  }
  if (from) removeFromLayout(from);
  state.layout[zone] = type;
  state.samples[zone] = [createSample(zone, type, false)];
  saveLayout();
  setSelection(null);
  detectAlerts();
  eventsView();
  mapView();
  readingsView();
  summaryView();
  notify(`已${from ? "移動" : "部署"}${mode.devices[type].name}至${mode.zones[zone].name}。`);
}
function removeFromLayout(zone) {
  delete state.layout[zone];
  delete state.samples[zone];
  for (const event of activeEvents()) {
    if (event.zone === zone && event.sample) event.status = "停止監測";
  }
}

function updateRun() {
  const running = state.timer !== null;
  const run = $("#run");
  const label = running ? "暫停模擬" : state.minute ? "繼續模擬" : "開始模擬";
  if (run.textContent !== label) run.innerHTML = `<i>${icon(running ? "pause" : "play")}</i>${label}`;
  const status = $("#live-state");
  status.classList.toggle("running", running);
  status.innerHTML = `<b class="dot ${running ? "green" : "vacant"}"></b>${running ? time() : state.minute ? "已暫停" : "待啟動"}`;
}
function stop() {
  clearInterval(state.timer);
  state.timer = null;
  updateRun();
}
function tick() {
  state.minute += 1;
  sampleAll();
  if (detectAlerts()) eventsView();
  mapView();
  readingsView();
  updateRun();
}
function changeScenario(id) {
  stop();
  for (const event of activeEvents()) event.status = "情境已切換";
  state.scenario = id;
  state.minute = 0;
  state.fixed = false;
  scenarioView();
  seedReadings();
  updateRun();
  readingsView();
  eventsView();
  mapView();
}
function scenarioView() {
  $("#scenario").value = state.scenario;
  $("#scenario-description").textContent = mode.scenarios[state.scenario].description;
}
function openDialog(title, body) {
  if (!dialog.open) dialogReturn = document.activeElement;
  dialog.innerHTML = `<div class="dialog-head"><h2 id="dialog-title">${title}</h2><button type="button" class="dialog-close" aria-label="關閉" data-action="close">${icon("close")}</button></div><div class="dialog-body">${body}</div>`;
  if (!dialog.open) dialog.showModal();
}
function viewZone(zone) {
  const type = state.layout[zone];
  const active = activeEvents().find((event) => event.zone === zone);
  if (!type) {
    if (active) {
      viewEvent(active.id);
      return;
    }
    const names = mode.zones[zone].fits.map((fit) => mode.devices[fit].name).join("、");
    openDialog(mode.zones[zone].name, `<p>適合配置 ${names}。選擇設備後，再點選這個區域。</p>
      <div class="dialog-actions">${mode.zones[zone].fits.map((fit) => `<button type="button" class="button secondary" data-choice="${fit}">${mode.devices[fit].name}</button>`).join("")}</div>`);
    return;
  }
  openDialog(mode.zones[zone].name, `<p><strong>${mode.devices[type].name}</strong> · 最新讀值 ${formatValue(type, state.samples[zone].at(-1))}</p>
    <p>正常範圍 ${mode.devices[type].limit}。拆除後退回 NT$ ${money(mode.devices[type].cost)}。</p>
    <div class="dialog-actions">
      ${active ? `<button type="button" class="button primary" data-event="${active.id}">處置警示</button>` : ""}
      ${Object.values(mode.zones).filter((spec) => spec.fits.includes(type)).length > 1 ? `<button type="button" class="button secondary" data-move="${zone}">移動設備</button>` : ""}
      <button type="button" class="button secondary" data-remove="${zone}">拆除設備</button>
    </div>`);
}
function viewEvent(id) {
  const event = state.events.find((entry) => entry.id === Number(id));
  if (!event) return;
  const scenario = mode.scenarios[event.scenario];
  const report = event.sample
    ? `${mode.zones[event.zone].name}的${mode.devices[event.type].name}讀到 <strong>${formatValue(event.type, event.sample)}</strong>，正常範圍為${mode.devices[event.type].limit}。`
    : `${scenario.observation} 通報時沒有部署漏水感測器，無水位讀值。`;
  const details = `<p>${scenario.name} · ${time(event.minute)}</p><p>${report}</p>`;
  const response = event.status === "待處置"
    ? `<p class="response-prompt"><strong>你會採取哪個處置？</strong></p>
      ${scenario.options.map((option, index) => `<button type="button" class="action-option" data-response="${index}" data-id="${id}">${option}</button>`).join("")}
      <p id="response-feedback" class="feedback wrong" role="status"></p>`
    : `<p class="feedback"><strong>${event.status}。</strong> ${scenario.explanation}</p>`;
  openDialog(event.sample ? "異常警示" : "現場通報", details + response);
}
function handleResponse(id, choice) {
  const event = activeEvents().find((entry) => entry.id === Number(id));
  if (!event) {
    viewEvent(id);
    return;
  }
  if (Number(choice) !== mode.scenarios[event.scenario].correct) {
    $("#response-feedback").textContent = "這個做法還不能控制風險。先想想如何避免受影響的食材、環境或設備繼續造成問題。";
    return;
  }
  event.status = "已處置";
  state.fixed = true;
  state.resumedAt = state.minute;
  sampleAll();
  readingsView();
  eventsView();
  mapView();
  summaryView();
  viewEvent(id);
  dialog.querySelector(".dialog-close").focus();
}

function quizView() {
  $("#quiz-form").innerHTML = mode.questions.map(([prompt, options], number) => `<fieldset>
    <legend>${number + 1}. ${prompt}</legend>
    ${options.map((answer, index) => `<label class="option"><input type="radio" name="q${number}" value="${index}" required${state.answers[number] === index ? " checked" : ""}> ${answer}</label>`).join("")}
    <p class="feedback" id="feedback-${number}" hidden></p></fieldset>`).join("") + `<div class="quiz-actions">
      <button type="submit" class="button primary">送出評量</button>
      <button type="button" class="button secondary" data-action="retry" hidden>重新作答</button>
      <strong id="quiz-score" class="score" role="status"></strong>
    </div>`;
  if (state.score !== null) quizResultView();
}
function gradeQuiz(event) {
  event.preventDefault();
  if (state.score !== null) return;
  const answers = new FormData(event.currentTarget);
  if (mode.questions.some((_, number) => !answers.has(`q${number}`))) return;
  state.answers = mode.questions.map((_, number) => Number(answers.get(`q${number}`)));
  state.score = mode.questions.filter(([, , correct], number) => state.answers[number] === correct).length * 20;
  quizResultView();
  summaryView();
  $('[data-action="retry"]').focus();
}
function quizResultView() {
  mode.questions.forEach(([, options, correct, explanation], number) => {
    const right = state.answers[number] === correct;
    const feedback = $(`#feedback-${number}`);
    feedback.textContent = right ? `答對了。 ${explanation}` : `正確答案是「${options[correct]}」。 ${explanation}`;
    feedback.classList.toggle("wrong", !right);
    feedback.hidden = false;
  });
  for (const fieldset of $("#quiz-form").querySelectorAll("fieldset")) fieldset.disabled = true;
  $("#quiz-form button[type=submit]").hidden = true;
  $('[data-action="retry"]').hidden = false;
  $("#quiz-score").textContent = `本次得分 ${state.score} / 100`;
}
function summaryView() {
  const handled = state.events.filter((event) => event.status === "已處置").length;
  $("#quiz-summary").innerHTML = `<dl class="stats">
    <div><dt>已部署區域</dt><dd>${Object.keys(state.layout).length} / ${Object.keys(mode.zones).length}</dd></div>
    <div><dt>剩餘預算</dt><dd>NT$ ${money(mode.budget - spent(state.layout))}</dd></div>
    <div><dt>已處置異常</dt><dd>${handled} 件</dd></div>
    <div><dt>評量分數</dt><dd>${state.score === null ? "尚未作答" : `${state.score} / 100`}</dd></div>
  </dl>`;
}
function route() {
  const tabs = ["deploy", "monitor", "quiz"];
  const raw = location.hash.slice(1);
  const current = tabs.includes(raw) ? raw : "deploy";
  for (const tab of tabs) {
    $(`#${tab}-view`).hidden = current !== tab;
    const link = $(`[data-tab="${tab}"]`);
    if (current === tab) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  $("#scenario-panel").hidden = current === "quiz";
}

function resetPractice() {
  state.layout = { ...mode.starter };
  state.events = [];
  state.score = null;
  state.answers = [];
  saveLayout();
  changeScenario(mode.firstScenario);
  setSelection(null);
  quizView();
  summaryView();
  dialog.close();
  notify(`智慧${mode.name}練習已重置，並恢復示範設備。`);
}

function switchMode(id) {
  if (!Object.hasOwn(modes, id) || mode === modes[id]) return;
  if (state) stop();
  mode = modes[id];
  state = modeStates[id];
  dragging = null;
  try {
    localStorage.setItem(modeKey, id);
  } catch {
    // Switching modes still works without persistent storage.
  }
  document.body.dataset.activeMode = id;
  $(".intro p").textContent = mode.intro;
  $("#map-title").textContent = `${mode.name}平面圖`;
  $("#mode-flow").textContent = mode.flow;
  $("#entrance-label").textContent = `${mode.name}入口`;
  $("#quiz-title").textContent = mode.quizTitle ?? (id === "restaurant" ? "食品安全情境測驗" : "飲品品質與衛生測驗");
  $("#safety-reference").href = mode.reference;
  $("#budget-total").textContent = `總額 NT$ ${money(mode.budget)}`;
  $("#budget-progress").setAttribute("aria-valuemax", mode.budget);
  for (const button of document.querySelectorAll(".mode-option")) {
    button.setAttribute("aria-pressed", String(button.dataset.mode === id));
  }
  $("#catalog").innerHTML = Object.entries(mode.devices).map(([type, device]) =>
    `<button type="button" class="device" draggable="true" data-device="${type}" aria-pressed="false">
      ${tile(type)}<span><strong class="device-name">${device.name}</strong><small class="device-price">NT$ ${money(device.cost)}</small></span><span class="grip">${icon("grip")}</span></button>`).join("");
  $("#floor").innerHTML = Object.entries(mode.zones).map(([zone, spec]) => `<button type="button" class="zone ${zone}" data-zone="${zone}">
    <span class="zone-title">${spec.name}</span><span class="furniture" aria-hidden="true">${spec.fixtures.map((fixture) => `<span class="fixture ${fixture}"></span>`).join("")}</span>
    <span class="marker"></span></button>`).join("");
  $("#scenario").innerHTML = Object.entries(mode.scenarios).map(([id, scenario]) => `<option value="${id}">${scenario.name}</option>`).join("");
  if (!state.samples) seedReadings();
  scenarioView();
  setSelection(null);
  updateRun();
  readingsView();
  eventsView();
  quizView();
  summaryView();
}

function initialize() {
  for (const node of document.querySelectorAll("[data-icon]")) node.innerHTML = icon(node.dataset.icon);
  let lastMode;
  try {
    lastMode = localStorage.getItem(modeKey);
  } catch {
    // Use restaurant mode when the browser cannot read its preference.
  }
  switchMode(Object.hasOwn(modes, lastMode) ? lastMode : "restaurant");
  route();
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const { device, zone, move, remove, choice, event: eventId, response, id, action } = button.dataset;
  if (button.dataset.mode) switchMode(button.dataset.mode);
  else if (device) setSelection(state.selection?.type === device && !state.selection.from ? null : { type: device });
  else if (zone) {
    if (state.selection) place(state.selection, zone);
    else viewZone(zone);
  } else if (choice) {
    setSelection({ type: choice });
    dialog.close();
  } else if (move) {
    setSelection({ type: state.layout[move], from: move });
    dialog.close();
  } else if (remove) {
    const type = state.layout[remove];
    removeFromLayout(remove);
    saveLayout();
    detectAlerts();
    setSelection(null);
    readingsView();
    eventsView();
    summaryView();
    dialog.close();
    notify(`設備已拆除，退回 NT$ ${money(mode.devices[type].cost)}。`);
  } else if (eventId) viewEvent(eventId);
  else if (response !== undefined) handleResponse(id, response);
  else if (action === "cancel") {
    const focusTarget = state.selection.from
      ? $(`[data-zone="${state.selection.from}"]`)
      : $(`[data-device="${state.selection.type}"]`);
    setSelection(null);
    focusTarget.focus();
  } else if (action === "close") dialog.close();
  else if (action === "reset") resetPractice();
  else if (action === "retry") {
    state.score = null;
    state.answers = [];
    quizView();
    summaryView();
    $("#quiz-form input").focus();
  }
});

document.addEventListener("dragstart", (event) => {
  const device = event.target.closest("[data-device]")?.dataset.device;
  const from = event.target.closest("[data-zone]")?.dataset.zone;
  const type = device || state.layout[from];
  if (!type) return;
  dragging = { type, from };
  event.dataTransfer.effectAllowed = from ? "move" : "copy";
  event.dataTransfer.setData("text/plain", mode.devices[type].name);
  setSelection(dragging);
});
$("#floor").addEventListener("dragover", (event) => {
  const button = event.target.closest("[data-zone]");
  if (!dragging || !button) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = dragging.from ? "move" : "copy";
  button.classList.toggle("drop-target", button.classList.contains("suitable"));
});
$("#floor").addEventListener("dragleave", (event) => {
  const button = event.target.closest("[data-zone]");
  if (button && !button.contains(event.relatedTarget)) button.classList.remove("drop-target");
});
$("#floor").addEventListener("drop", (event) => {
  const button = event.target.closest("[data-zone]");
  if (!dragging || !button) return;
  event.preventDefault();
  button.classList.remove("drop-target");
  place(dragging, button.dataset.zone);
});
document.addEventListener("dragend", () => {
  dragging = null;
  for (const button of $("#floor").children) button.classList.remove("drop-target");
  if (state.selection) setSelection(null);
});
$("#run").addEventListener("click", () => {
  if (state.timer !== null) stop();
  else {
    if (state.minute === 0) {
      notify("模擬已開始。請觀察讀值變化，並留意異常警示。");
    }
    state.timer = setInterval(tick, 1600);
    updateRun();
  }
});
$("#scenario").addEventListener("change", (event) => {
  changeScenario(event.target.value);
  notify("已切換情境。按「開始模擬」觀察變化。");
});
$("#help").addEventListener("click", () => openDialog("操作指南", `
  <ol>
    <li><strong>選擇營業模式。</strong>三種場域各有預算、情境及評量。切換會暫停目前的模擬，切回後可繼續。</li>
    <li><strong>配置設備。</strong>智慧${mode.name}共有 NT$ ${money(mode.budget)}，初始配置包含${Object.values(mode.starter).map((type) => mode.devices[type].name).join("及")}。拖曳設備，或先點選設備再點選空區。</li>
    <li><strong>選擇情境並開始。</strong>約三個模擬分鐘後會出現變化。感測器會回報超限讀值。若水槽漏水時未部署感測器，會由巡檢人員通報積水。</li>
    <li><strong>判讀與處置。</strong>在即時監控比對讀值與警戒值，點開警示選擇處置。切換情境會暫停模擬並重設讀值，事件仍可回顧。</li>
    <li><strong>完成評量。</strong>到學習評量作答，提交後查看分數與解析。</li>
  </ol><p>${mode.guide} 設備配置儲存在目前瀏覽器。</p>`));
$("#reset").addEventListener("click", () => openDialog("重置練習", `<p>重置將恢復智慧${mode.name}的初始配置，並清除這個模式的異常事件與評量結果。</p>
  <div class="dialog-actions"><button type="button" class="button secondary" data-action="close">繼續練習</button><button type="button" class="button primary" data-action="reset">確認重置</button></div>`));
dialog.addEventListener("close", () => {
  if (dialogReturn?.isConnected) dialogReturn.focus();
  else if (location.hash === "#monitor") $('[data-tab="monitor"]').focus();
  else $('[data-tab="deploy"]').focus();
});
$("#quiz-form").addEventListener("submit", gradeQuiz);
$("#quiz-form").addEventListener("change", (event) => {
  const answer = event.target;
  if (answer.matches('input[type="radio"]')) state.answers[Number(answer.name.slice(1))] = Number(answer.value);
});
window.addEventListener("hashchange", route);
initialize();
