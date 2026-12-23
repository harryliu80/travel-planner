// 错峰出行 · 北京出发全年旅行规划
const REGION_ORDER = ["国内", "东南亚", "南亚", "中亚·中东", "欧洲", "北美", "拉美", "非洲"];
const THEMES = ["景色", "文化", "历史", "美食", "运动"];
const DURATIONS = { "短途": "3–4天", "中途": "7–10天", "长线": "约2周" };
const CROWD_TEXT = { 1: "人少", 2: "人流适中", 3: "热门" };
const MONEY = { 1: "经济", 2: "中等", 3: "偏高" };

const ICON_PATHS = {
  plane: '<path d="M21 15.5v-2l-8-5V3.8a1.3 1.3 0 0 0-2.6 0v4.7l-8 5v2l8-2.4v5.2L8.5 20v1.5l3.2-1 3.2 1V20L13 18.3v-5.2z"/>',
  passport: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><circle cx="12" cy="10.5" r="3.5"/><path d="M9 17h6"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M6 6l10-3v3M16.5 13h.5"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.6 3-5.5 6-5.5s5.4 1.900 6 5.500M16 5.200a3 3 0 0 1 0 5.700M17.5 14.800c2 .7 3.2 2.500 3.500 5.200"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',
  warning: '<path d="M10.3 4.3L2.8 17.5A2 2 0 0 0 4.5 20.500h15a2 2 0 0 0 1.700-3L13.7 4.300a2 2 0 0 0-3.400 0zM12 9.500v4M12 17h.01"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.300 1 2.100h5c0-.8.400-1.600 1-2.100A6 6 0 0 0 12 3z"/>',
  pin: '<path d="M12 21s-7-5.600-7-11.500a7 7 0 0 1 14 0C19 15.400 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  bed: '<path d="M3 19V5M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="10.500" r="2"/>',
  cash: '<rect x="2.500" y="6" width="19" height="12" rx="2.500"/><circle cx="12" cy="12" r="2.800"/>',
  chart: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.200 3 14.800 0 18M12 3c-3 3.200-3 14.800 0 18"/>',
  sliders: '<path d="M4 7h9M19 7h1M4 17h3M13 17h7"/><circle cx="16" cy="7" r="2.500"/><circle cx="10" cy="17" r="2.500"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  diamond: '<path d="M7 4h10l4 5-9 11L3 9zM3 9h18"/>',
  "景色": '<path d="M2.500 19L9 8l4 6.500 2.500-3.500 6 8z"/><circle cx="17" cy="6" r="2"/>',
  "文化": '<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.200-.6-1.400.2-2.800 1.800-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10z"/><path d="M7.500 12h.01M9.500 7.500h.01M14.500 7.500h.01"/>',
  "历史": '<path d="M3 9l9-5.500L21 9zM5.500 12v6M10 12v6M14 12v6M18.500 12v6M3 21h18"/>',
  "美食": '<path d="M6 3v7a2.500 2.500 0 0 0 5 0V3M8.500 3v18M18 21V3c-2.500 1.500-3.500 4.500-3.500 9H18"/>',
  "运动": '<path d="M2.500 8c2.400-2.500 4.700-2.500 7.100 0s4.700 2.500 7.100 0c1.600-1.700 3.200-2 4.800-1M2.500 16c2.400-2.500 4.700-2.500 7.100 0s4.700 2.500 7.100 0c1.600-1.700 3.200-2 4.800-1"/>'
};
const icon = name => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[name]}</svg>`;

const MONTH_TIPS = {
  1: "元旦过后至春节前是全年最便宜的出行窗口之一，国际机票常有白菜价。",
  2: "2027年春节为2月6日：节前一周到节后两周，国内及热门出境地机酒大幅溢价，尽量避开1/30–2/20。",
  3: "春节后的3月是传统淡季，机票酒店处于全年低位，错峰首选月。",
  4: "清明小长假与东南亚泼水节（4月中）前后人流上升，选工作日出发。",
  5: "五一（5/1–5/5）国内溢价高；5月中下旬是初夏淡季好窗口。",
  6: "6月上中旬国内淡季；注意新加坡/马来学校假期开始，东南亚亲子客流增加。",
  7: "暑假开始，国内热门地全面涨价；选小众方向或立刻转向国外淡季目的地。",
  8: "暑期+欧美假期叠加顶峰，欧洲与海岛全年最贵；8月下旬开始回落。",
  9: "开学后的9月是全年最佳错峰月：天气好、人少、价格低，几乎去哪都对。",
  10: "国庆（10/1–10/8）溢价全年之最；10月中下旬错峰性价比极高。",
  11: "11月全面淡季，适合东南亚入冬首发与欧洲城市慢游。",
  12: "圣诞+新年欧美及海岛涨价；12月上中旬出发可完美避开。"
};

let DB = null, SIGHTS = {}, IMG = { hero: {}, sights: {} };
const state = {
  month: new Date().getMonth() + 1,
  region: "全部", dur: "全部", theme: "全部",
  visaOnly: false, nicheOnly: false, cheapOnly: false
};
let view = "", homeScroll = 0, tabScroll = 0;

const app = document.getElementById("app");
const sheet = document.getElementById("sheet");

async function loadData() {
  if (DB) return DB;
  const jget = (u) => fetch(u, { cache: "no-store" }).then(r => r.json()).catch(() => null);
  const [cn, intl, sights, img] = await Promise.all([
    jget("data/destinations-cn.json"), jget("data/destinations-intl.json"),
    jget("data/sights.json"), jget("data/images.json")
  ]);
  DB = [...(cn || []), ...(intl || [])];
  SIGHTS = sights || {};
  if (img) IMG = img;
  return DB;
}

// ---------- helpers ----------
function monthMatch(d, m) {
  if (d.best.includes(m)) return 2;
  if (d.ok && d.ok.includes(m)) return 1;
  return 0;
}
function avoidReasons(d, m) {
  return (d.avoid || []).filter(a => a.m.includes(m)).map(a => a.r);
}
function visaLabel(d) {
  if (!d.visa) return "无需签证";
  return d.visa.t === "签证" ? "需签证" : d.visa.t;
}
const heroImg = d => IMG.hero && IMG.hero[d.id];
const durText = d => d.dur.map(x => DURATIONS[x]).join(" / ");

function filtered() {
  return DB
    .map(d => ({ d, match: monthMatch(d, state.month) }))
    .filter(({ d, match }) => {
      if (!match) return false;
      if (state.region !== "全部" && d.region !== state.region) return false;
      if (state.dur !== "全部" && !d.dur.includes(state.dur)) return false;
      if (state.theme !== "全部" && !d.themes.includes(state.theme)) return false;
      if (state.visaOnly && !(d.region === "国内" || (d.visa && (d.visa.t === "免签" || d.visa.t === "落地签")))) return false;
      if (state.nicheOnly && !d.niche) return false;
      if (state.cheapOnly && d.budget.level > 1) return false;
      return true;
    });
}
function filterCount() {
  return [state.dur !== "全部", state.theme !== "全部", state.visaOnly, state.nicheOnly, state.cheapOnly].filter(Boolean).length;
}
function resetFilters() {
  Object.assign(state, { dur: "全部", theme: "全部", visaOnly: false, nicheOnly: false, cheapOnly: false });
}

// 只滚动横向容器本身，避免 scrollIntoView 带动整页
function centerIn(bar, el) {
  if (bar && el) bar.scrollLeft = el.offsetLeft - (bar.clientWidth - el.offsetWidth) / 2;
}

// ---------- home ----------
function renderHome(animate = true) {
  const list = filtered();
  const count = filterCount();

  const months = Array.from({ length: 12 }, (_, i) => i + 1).map(m =>
    `<button class="month-chip${m === state.month ? " active" : ""}" data-month="${m}" aria-pressed="${m === state.month}">${m}月</button>`).join("");
  const tabs = ["全部", ...REGION_ORDER].map(r =>
    `<button class="tab${state.region === r ? " active" : ""}" data-region="${r}" aria-pressed="${state.region === r}">${r}</button>`).join("");

  let n = 0;
  const groups = REGION_ORDER
    .map(region => ({ region, items: list.filter(x => x.d.region === region).sort((a, b) => b.match - a.match || a.d.budget.level - b.d.budget.level) }))
    .filter(g => g.items.length)
    .map(g => `
      <section class="region-group">
        <h2 class="region-title">${g.region}<small>${g.items.length}</small></h2>
        <div class="grid">${g.items.map(({ d, match }) => renderCard(d, match, animate ? n++ : -1)).join("")}</div>
      </section>`).join("");

  app.innerHTML = `
    <div class="intro">
      <h1>${state.month}月，<span>去哪儿？</span></h1>
      <p>${MONTH_TIPS[state.month]}</p>
    </div>
    <div class="scroller month-bar">${months}</div>
    <div class="toolbar">
      <div class="scroller region-tabs">${tabs}</div>
      <button class="filter-btn" id="open-filter">${icon("sliders")}筛选${count ? `<b>${count}</b>` : ""}</button>
    </div>
    ${groups || `<div class="empty">这个组合暂时没有推荐<button class="text-btn" id="reset">清除筛选条件</button></div>`}`;

  centerIn(app.querySelector(".month-bar"), app.querySelector(".month-chip.active"));
  const tabBar = app.querySelector(".region-tabs");
  tabBar.scrollLeft = tabScroll;

  app.querySelectorAll("[data-month]").forEach(el => el.addEventListener("click", () => {
    state.month = Number(el.dataset.month); renderHome();
  }));
  app.querySelectorAll("[data-region]").forEach(el => el.addEventListener("click", () => {
    tabScroll = tabBar.scrollLeft;
    state.region = el.dataset.region; renderHome();
  }));
  app.querySelector("#open-filter").addEventListener("click", () => { renderSheet(); sheet.showModal(); });
  app.querySelector("#reset")?.addEventListener("click", () => { resetFilters(); state.region = "全部"; renderHome(); });
}

function renderCard(d, match, i) {
  const avoid = avoidReasons(d, state.month);
  const hero = heroImg(d);
  const enter = i >= 0 && i < 6 ? ` enter" style="animation-delay:${i * 60}ms` : "";
  return `
  <a class="card${enter}" href="#/d/${d.id}">
    <div class="card-media">
      ${hero ? `<img src="${hero}" alt="" loading="lazy" decoding="async">` : `<div class="media-empty">${icon("pin")}</div>`}
      <div class="pills">
        ${d.visa ? `<span class="pill">${icon("passport")}${visaLabel(d)}</span>` : ""}
        ${d.niche ? `<span class="pill">${icon("diamond")}小众</span>` : ""}
        ${match === 1 ? `<span class="pill">次佳月份</span>` : ""}
      </div>
    </div>
    <div class="card-body">
      <div class="eyebrow">${d.country}</div>
      <h3>${d.name}</h3>
      <div class="meta">
        <span>${icon("wallet")}预算${MONEY[d.budget.level]}</span>
        <span class="crowd${d.crowd.level}">${icon("users")}${CROWD_TEXT[d.crowd.level]}</span>
        <span>${icon("clock")}${durText(d)}</span>
      </div>
      <div class="meta">${d.themes.map(t => `<span>${icon(t)}${t}</span>`).join("")}</div>
      <div class="line">${icon("plane")}<span>${d.fly}</span></div>
      <div class="line">${icon("sun")}<span>${d.climate}</span></div>
      ${avoid.length ? `<div class="line warn">${icon("warning")}<span>${avoid[0]}</span></div>` : ""}
    </div>
  </a>`;
}

// ---------- filter sheet ----------
function renderSheet() {
  const scroll = sheet.scrollTop;
  const durations = [["全部", "全部", "不限"], ...Object.entries(DURATIONS).map(([k, v]) => [k, k, v])]
    .map(([value, label, sub]) => `<button class="${state.dur === value ? "active" : ""}" data-set="dur" data-v="${value}" aria-pressed="${state.dur === value}">${label}<small>${sub}</small></button>`).join("");
  const themes = ["全部", ...THEMES].map(t =>
    `<button class="${state.theme === t ? "active" : ""}" data-set="theme" data-v="${t}" aria-pressed="${state.theme === t}">${t === "全部" ? "不限" : icon(t) + t}</button>`).join("");
  const switches = [["visaOnly", "只看免签 / 落地签"], ["nicheOnly", "只看小众目的地"], ["cheapOnly", "经济优先"]]
    .map(([key, label]) => `<button class="switch-row" role="switch" aria-checked="${state[key]}" data-toggle="${key}">${label}<span class="switch"></span></button>`).join("");

  sheet.innerHTML = `
    <div class="sheet-head">
      <button class="text-btn" data-act="reset">清除</button>
      <h2>筛选</h2>
      <button class="text-btn" data-act="close">完成</button>
    </div>
    <div class="sheet-body">
      <h3>旅行时长</h3><div class="segmented">${durations}</div>
      <h3>主题</h3><div class="theme-grid">${themes}</div>
      <h3>偏好</h3><div class="group">${switches}</div>
      <button class="primary" data-act="close">查看 ${filtered().length} 个目的地</button>
    </div>`;
  sheet.scrollTop = scroll;
}

sheet.addEventListener("click", e => {
  if (e.target === sheet) { sheet.close(); return; }
  const btn = e.target.closest("button");
  if (!btn) return;
  const { set, v, toggle, act } = btn.dataset;
  if (act === "close") { sheet.close(); return; }
  if (act === "reset") resetFilters();
  if (set) state[set] = v;
  if (toggle) state[toggle] = !state[toggle];
  renderHome(false);
  renderSheet();
  const selector = set ? `[data-set="${set}"][data-v="${v}"]` : toggle ? `[data-toggle="${toggle}"]` : '[data-act="reset"]';
  sheet.querySelector(selector)?.focus({ preventScroll: true });
});

// ---------- detail ----------
function row(name, label, value) {
  return `<div>${icon(name)}<dl><dt>${label}</dt><dd>${value}</dd></dl></div>`;
}
function stat(name, label, value) {
  return `<div class="stat">${icon(name)}<small>${label}</small><strong>${value}</strong></div>`;
}

function renderDetail(id) {
  const d = DB.find(x => x.id === id);
  if (!d) { app.innerHTML = `<div class="empty">未找到该目的地<a class="text-btn" href="#/">返回首页</a></div>`; return; }

  const strip = Array.from({ length: 12 }, (_, i) => {
    const m = i + 1;
    let cls = "";
    if (d.best.includes(m)) cls = " ms-best";
    else if (d.ok && d.ok.includes(m)) cls = " ms-ok";
    else if ((d.avoid || []).some(a => a.m.includes(m))) cls = " ms-avoid";
    return `<div class="ms-cell${cls}">${m}月</div>`;
  }).join("");

  const avoidList = (d.avoid || []).map(a =>
    `<li>${icon("warning")}<span>${a.m.map(m => m + "月").join("、")}：${a.r}</span></li>`).join("");

  const hero = heroImg(d);
  const sightImgs = (IMG.sights && IMG.sights[d.id]) || {};
  const sightsData = (SIGHTS[d.id] && SIGHTS[d.id].s) || d.sights.map(n => ({ n, d: "" }));
  const sights = sightsData.map((s, i) => {
    const img = sightImgs[String(i)];
    return `
    <li class="sight">
      ${img ? `<img class="sight-img" src="${img}" alt="${s.n}" loading="lazy" decoding="async">` : `<div class="sight-img sight-noimg">${icon("pin")}</div>`}
      <div class="sight-text"><h3>${s.n}</h3>${s.d ? `<p>${s.d}</p>` : ""}</div>
    </li>`;
  }).join("");

  app.innerHTML = `
    <a class="back-link" href="#/">${icon("back")}${state.month}月推荐</a>
    <article class="enter">
      <div class="detail-hero">
        ${hero ? `<img src="${hero}" alt="${d.name}">` : ""}
        <div class="detail-hero-title">
          <p>${d.country} · ${d.region}${d.niche ? " · 小众推荐" : ""}</p>
          <h1>${d.name}</h1>
        </div>
      </div>

      <div class="stats">
        ${stat("passport", "签证", visaLabel(d))}
        ${stat("wallet", "预算档次", MONEY[d.budget.level])}
        ${stat("users", "人流", CROWD_TEXT[d.crowd.level])}
        ${stat("clock", "建议时长", durText(d))}
      </div>
      <div class="tags">${d.themes.map(t => `<span class="tag">${icon(t)}${t}</span>`).join("")}</div>

      <section class="section">
        <h2>什么时候去</h2>
        <div class="panel">
          <div class="month-strip">${strip}</div>
          <div class="legend">
            <span><i style="background:var(--green-solid)"></i>最佳</span>
            <span><i style="background:var(--green-soft)"></i>次佳</span>
            <span><i style="background:var(--red-soft)"></i>注意避开</span>
          </div>
          ${avoidList ? `<ul class="avoid-list">${avoidList}</ul>` : ""}
        </div>
      </section>

      <div class="columns">
        <section class="section">
          <h2>出行信息</h2>
          <div class="panel rows">
            ${row("plane", "交通", d.fly)}
            ${d.visa ? row("passport", "签证", d.visa.d) : ""}
            ${row("sun", "气候", d.climate)}
          </div>
        </section>
        <section class="section">
          <h2>预算</h2>
          <div class="panel rows">
            ${row("plane", "机票（淡季往返）", d.budget.flight)}
            ${row("bed", "住宿", d.budget.hotel)}
            ${row("cash", "每日花费", d.budget.daily)}
          </div>
        </section>
      </div>

      <section class="section">
        <h2>人流与客源</h2>
        <div class="panel rows">
          ${row("chart", "高峰时段", d.crowd.peak)}
          ${row("globe", "主要客源", d.crowd.source)}
        </div>
      </section>

      <section class="section">
        <h2>景点与体验</h2>
        <ul class="sight-grid">${sights}</ul>
      </section>

      <div class="tip">${icon("bulb")}<div><h2>错峰建议</h2><p>${d.tips}</p></div></div>
      <div class="img-credit">图片来自 <a href="https://commons.wikimedia.org" target="_blank" rel="noopener">Wikipedia / Wikimedia Commons</a>（自由版权协议）</div>
    </article>`;
}

// ---------- about ----------
function renderAbout() {
  const list = items => `<div class="panel"><ul>${items.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
  const table = rows => `<div class="panel"><table>${rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table></div>`;
  const section = (title, body) => `<section class="section"><h2>${title}</h2>${body}</section>`;

  app.innerHTML = `
  <article class="about enter">
    <div class="intro">
      <h1>少花钱，<span>玩得更好。</span></h1>
      <p>按出发月份挑目的地，避开高峰，把预算花在体验上。</p>
    </div>
    ${section("怎么用", list([
      "按<b>出发月份</b>浏览推荐，优先考虑免签目的地；橙色提示是该月需要注意的事。",
      "三个时长档位：<b>短途 3–4天</b>（周末加一两天假）、<b>中途 7–10天</b>、<b>长线约2周</b>（拼长假）。",
      "在「筛选」里打开「经济优先」只看日花费低的目的地，打开「只看小众」发现冷门去处。"
    ]))}
    ${section("错峰省钱五原则", list([
      "<b>躲开三座大山</b>：春节（2027年2/6前后两周）、国庆（10/1–10/8）、暑假（7月中–8月中）。同一目的地价差可达2–5倍。",
      "<b>瞄准黄金淡季</b>：3月、5月下旬、9月、10月中下旬、11月、12月上旬，天气不差，价格腰斩。",
      "<b>也要躲别人的假期</b>：圣诞新年（欧美与海岛）、复活节（欧洲、约旦）、斋月（中东体验打折）、美国春假（3月坎昆）、新加坡/马来学校假期（6月、11–12月东南亚）、日本黄金周（4月底夏威夷）、俄罗斯新年（1月初普吉三亚）。",
      "<b>机票</b>：提前6–10周买国际票；周二三出发比周五日便宜15–30%；盯住中东三大航与国泰转机促销；红眼与非热门时段显著便宜。",
      "<b>酒店</b>：旺季交界时段房价常为峰值一半；大城市住地铁沿线非核心区；海岛选「居民岛/镇上 + 1晚体验级」组合。"
    ]))}
    ${section("全年错峰日历", table([
      ["1月", "东南亚避寒（春节前出发）、哈尔滨冰雪、滑雪、斯里兰卡、埃及"],
      ["2月", "春节假期结束后出发：泰国、宿务、坎昆、墨西哥城、安达卢西亚"],
      ["3月", "全年最佳淡季：婺源林芝花季、日月湾冲浪、马尔代夫平价档、约旦摩洛哥"],
      ["4月", "山西古建、霞浦、伊犁杏花、土耳其、乌兹别克斯坦、美东樱花"],
      ["5月", "敦煌、青海、巴厘岛、希腊（避暑假前）、秘鲁旱季开场、毛里求斯"],
      ["6月", "伊犁草原、甘南、青海湖（暑假前）、仙本那、格鲁吉亚、瑞士初夏"],
      ["7–8月", "国内去冷门避暑（贵州、甘南）、肯尼亚大迁徙、吉尔吉斯徒步、阿拉木图"],
      ["9月", "全年之王：喀纳斯、稻城、南疆、希腊、意大利、冰岛、加拿大落基山"],
      ["10月", "国庆后错峰：额济纳胡杨、稻城秋色、土耳其、摩洛哥、墨西哥亡灵节"],
      ["11月", "东南亚开季（清迈水灯节）、腾冲银杏、埃及、南非、巴塔哥尼亚开季"],
      ["12月", "上中旬出发：哈尔滨冰雪、三亚、西双版纳、斯里兰卡、极光（圣诞前）"]
    ]))}
    ${section("签证速查", table([
      ["免签", "泰国、新加坡、马来西亚、阿联酋、卡塔尔、哈萨克斯坦、乌兹别克斯坦、格鲁吉亚、伊朗、塞尔维亚、波黑、阿尔巴尼亚（旺季）、摩洛哥、突尼斯、毛里求斯、塞舌尔、古巴、富国岛（越南）"],
      ["落地签", "尼泊尔、马尔代夫、斯里兰卡、老挝、柬埔寨、埃及、约旦、坦桑尼亚、纳米比亚（含免费电子签）"],
      ["持美签", "墨西哥、秘鲁（申根等亦可）、智利、阿根廷（电子签）、部分中美洲"],
      ["需办签", "申根（欧洲多国通用）、美国、加拿大、英国、澳新、巴西、南非、印度（电子签）"]
    ]))}
    ${section("数据口径与免责", list([
      "机票为北京往返经济舱<b>淡季估算</b>；酒店为双人间人均参考价；随汇率与季节浮动。",
      "签证信息截至2025年底。政策变动频繁，出发前以使领馆及移民局官方信息为准。",
      "2027年春节为2月6日；农历节日每年日期不同，注意换算。",
      "目的地与景点图片来自 Wikipedia / Wikimedia Commons（自由版权协议）。"
    ]))}
  </article>`;
}

// ---------- router ----------
function setNav(page) {
  document.querySelectorAll("[data-nav]").forEach(a =>
    a.classList.toggle("active", a.dataset.nav === page));
}

async function route() {
  await loadData();
  const hash = location.hash || "#/";
  const next = hash.startsWith("#/d/") ? "detail" : hash === "#/about" ? "about" : "home";
  const prev = view;
  if (prev === "home" && next !== "home") homeScroll = window.scrollY;
  view = next;
  if (sheet.open) sheet.close();

  setNav(next === "detail" ? "" : next);
  if (next === "detail") renderDetail(hash.slice(4));
  else if (next === "about") renderAbout();
  else renderHome(prev !== "detail");
  window.scrollTo(0, next === "home" && prev === "detail" ? homeScroll : 0);
}

history.scrollRestoration = "manual";
window.addEventListener("hashchange", route);
route();
