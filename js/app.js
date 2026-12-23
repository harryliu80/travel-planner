// 错峰出行 · 北京出发全年旅行规划
const REGION_ORDER = ["国内", "东南亚", "南亚", "中亚·中东", "欧洲", "北美", "拉美", "非洲"];
const REGION_ICONS = { "国内": "🏮", "东南亚": "🌴", "南亚": "🛕", "中亚·中东": "🕌", "欧洲": "🏰", "北美": "🗽", "拉美": "💃", "非洲": "🦁" };
const THEMES = ["景色", "文化", "历史", "美食", "运动"];
const THEME_ICONS = { "景色": "🏞️", "文化": "🎭", "历史": "🏛️", "美食": "🍜", "运动": "🏄" };
const DURATIONS = [["短途", "短途 3–4天"], ["中途", "中途 7–10天"], ["长线", "长线 2周±"]];
const VISA_CLASS = { "免签": "v-free", "落地签": "v-voa", "电子签": "v-evisa", "签证": "v-visa" };
const CROWD_TEXT = { 1: "人少", 2: "适中", 3: "热门" };
const MONEY = { 1: "¥ 经济", 2: "¥¥ 中等", 3: "¥¥¥ 偏高" };

const MONTH_TIPS = {
  1: "元旦过后至春节前是全年最便宜的出行窗口之一，国际机票常有白菜价。",
  2: "2026年春节为2月17日：前后两周国内及热门出境地机酒大幅溢价，尽量避开2/10–3/1。",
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

const app = document.getElementById("app");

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
function visaBadge(d) {
  if (!d.visa) return "";
  const cls = VISA_CLASS[d.visa.t] || "v-visa";
  const label = d.visa.t === "签证" ? "需签证" : d.visa.t;
  return `<span class="badge ${cls}">🛂 ${label}</span>`;
}
function heroImg(d) { return IMG.hero && IMG.hero[d.id]; }
function themeChips(d) {
  return d.themes.map(t => `<span class="badge b-theme">${THEME_ICONS[t] || ""} ${t}</span>`).join("");
}

// ---------- home ----------
function renderHome() {
  const monthChips = Array.from({ length: 12 }, (_, i) => {
    const m = i + 1;
    return `<button class="month-chip${m === state.month ? " active" : ""}" data-month="${m}">${m}月</button>`;
  }).join("");

  const regionChips = ["全部", ...REGION_ORDER].map(r =>
    `<button class="chip${state.region === r ? " active" : ""}" data-f="region" data-v="${r}">${r === "全部" ? "全部" : (REGION_ICONS[r] + " " + r)}</button>`).join("");
  const durChips = [["全部", "全部"], ...DURATIONS].map(([v, label]) =>
    `<button class="chip${state.dur === v ? " active" : ""}" data-f="dur" data-v="${v}">${label === "全部" ? "全部" : "⏱ " + label}</button>`).join("");
  const themeChipsF = ["全部", ...THEMES].map(t =>
    `<button class="chip${state.theme === t ? " active" : ""}" data-f="theme" data-v="${t}">${t === "全部" ? "全部" : (THEME_ICONS[t] + " " + t)}</button>`).join("");
  const toggles = `
    <button class="chip toggle${state.visaOnly ? " active" : ""}" data-f="visaOnly">🛂 免签/落地签</button>
    <button class="chip toggle${state.nicheOnly ? " active" : ""}" data-f="nicheOnly">💎 只看小众</button>
    <button class="chip toggle${state.cheapOnly ? " active" : ""}" data-f="cheapOnly">💰 经济优先</button>`;

  const list = DB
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

  const groups = REGION_ORDER
    .map(region => ({ region, items: list.filter(x => x.d.region === region).sort((a, b) => b.match - a.match || a.d.budget.level - b.d.budget.level) }))
    .filter(g => g.items.length);

  const cards = groups.map(g => `
    <section class="region-group">
      <h2 class="region-title">${REGION_ICONS[g.region]} ${g.region} <small>${g.items.length} 个推荐</small></h2>
      ${g.items.map(({ d, match }) => renderCard(d, match)).join("")}
    </section>`).join("");

  app.innerHTML = `
    <div class="month-bar">${monthChips}</div>
    <div class="month-tip">💡 ${MONTH_TIPS[state.month]}</div>
    <div class="filters">
      <div class="filter-row"><span class="filter-label">🌍 地区</span>${regionChips}</div>
      <div class="filter-row"><span class="filter-label">⏱ 时长</span>${durChips}</div>
      <div class="filter-row"><span class="filter-label">🎯 主题</span>${themeChipsF}</div>
      <div class="filter-row"><span class="filter-label">✨ 偏好</span>${toggles}</div>
    </div>
    <div class="result-count">📅 ${state.month}月共 ${list.length} 个推荐目的地</div>
    ${cards || `<div class="empty">该组合下暂无推荐，试试放宽筛选条件</div>`}`;

  app.querySelectorAll("[data-month]").forEach(el => el.addEventListener("click", () => {
    state.month = Number(el.dataset.month); renderHome();
    const active = app.querySelector(".month-chip.active");
    if (active) active.scrollIntoView({ inline: "center", block: "nearest" });
  }));
  app.querySelectorAll("[data-f]").forEach(el => el.addEventListener("click", () => {
    const f = el.dataset.f;
    if (f === "visaOnly" || f === "nicheOnly" || f === "cheapOnly") state[f] = !state[f];
    else state[f] = el.dataset.v;
    renderHome();
  }));
}

function renderCard(d, match) {
  const avoid = avoidReasons(d, state.month);
  const durBadges = d.dur.map(x => `<span class="badge">⏱ ${DURATIONS.find(t => t[0] === x)[1]}</span>`).join("");
  const hero = heroImg(d);
  return `
  <a class="card${hero ? " has-img" : ""}" href="#/d/${d.id}">
    <div class="card-body">
      <div class="card-top">
        <span class="dname">${d.name}</span>
        <span class="country">${d.country}</span>
        ${d.niche ? `<span class="tag-niche">💎 小众</span>` : ""}
        ${match === 1 ? `<span class="tag-ok">次佳月份</span>` : ""}
      </div>
      <div class="badges">
        ${visaBadge(d)}
        <span class="badge b-money">${MONEY[d.budget.level]}</span>
        <span class="badge b-crowd${d.crowd.level}">👥 ${CROWD_TEXT[d.crowd.level]}</span>
        ${durBadges}
        <span class="badge">✈️ ${d.fly}</span>
      </div>
      <div class="badges">${themeChips(d)}</div>
      <div class="climate">🌤 ${d.climate}</div>
      ${avoid.length ? `<div class="avoid-note">⚠️ ${avoid[0]}</div>` : ""}
    </div>
    ${hero ? `<div class="card-img"><img src="${hero}" alt="${d.name}" loading="lazy"></div>` : ""}
  </a>`;
}

// ---------- detail ----------
function renderDetail(id) {
  const d = DB.find(x => x.id === id);
  if (!d) { app.innerHTML = `<div class="empty">未找到该目的地</div>`; return; }

  const strip = Array.from({ length: 12 }, (_, i) => {
    const m = i + 1;
    let cls = "";
    if (d.best.includes(m)) cls = "ms-best";
    else if (d.ok && d.ok.includes(m)) cls = "ms-ok";
    else if ((d.avoid || []).some(a => a.m.includes(m))) cls = "ms-avoid";
    return `<div class="ms-cell ${cls}">${m}</div>`;
  }).join("");

  const avoidList = (d.avoid || []).map(a =>
    `<li>${a.m.map(m => m + "月").join("、")}：${a.r}</li>`).join("");

  const hero = heroImg(d);
  const sightImgs = (IMG.sights && IMG.sights[d.id]) || {};
  const sightsData = (SIGHTS[d.id] && SIGHTS[d.id].s) || d.sights.map(n => ({ n, d: "" }));
  const sightsHtml = sightsData.map((s, i) => {
    const img = sightImgs[String(i)];
    return `
    <li class="sight-item">
      ${img ? `<img class="sight-img" src="${img}" alt="${s.n}" loading="lazy">` : `<div class="sight-img sight-noimg">📍</div>`}
      <div class="sight-text">
        <div class="sight-name">${s.n}</div>
        ${s.d ? `<div class="sight-desc">${s.d}</div>` : ""}
      </div>
    </li>`;
  }).join("");

  app.innerHTML = `
    <a class="back-link" href="#/">← 返回 ${state.month}月推荐</a>
    <article class="detail">
      ${hero ? `<div class="detail-hero"><img src="${hero}" alt="${d.name}"><div class="detail-hero-title"><h1>${d.name}</h1><div>${REGION_ICONS[d.region]} ${d.country} · ${d.region} ${d.niche ? "· 💎 小众推荐" : ""}</div></div></div>` : ""}
      <div class="detail-body">
      ${hero ? "" : `<h1>${d.name}</h1><div class="sub">${REGION_ICONS[d.region]} ${d.country} · ${d.region} ${d.niche ? "· 💎 小众推荐" : ""} · ${d.en}</div>`}
      <div class="badges">
        ${visaBadge(d)}
        <span class="badge b-money">${MONEY[d.budget.level]}</span>
        <span class="badge b-crowd${d.crowd.level}">👥 人流·${CROWD_TEXT[d.crowd.level]}</span>
        ${themeChips(d)}
      </div>

      <h2>📅 最佳月份</h2>
      <div class="ms-legend">■ 绿=最佳 · 黄=次佳 · 红=注意/避开</div>
      <div class="month-strip">${strip}</div>
      ${avoidList ? `<ul class="avoid-list">${avoidList}</ul>` : ""}

      <h2>🌤 气候</h2>
      <p>${d.climate}</p>

      <h2>ℹ️ 基本信息</h2>
      <dl class="kv">
        <dt>✈️ 交通</dt><dd>${d.fly}</dd>
        ${d.visa ? `<dt>🛂 签证</dt><dd>${d.visa.d}</dd>` : ""}
        <dt>⏱ 时长</dt><dd>${d.dur.map(x => DURATIONS.find(t => t[0] === x)[1]).join(" / ")}</dd>
      </dl>

      <h2>💰 预算估算（淡季 / 人均）</h2>
      <dl class="kv">
        <dt>✈️ 机票</dt><dd>${d.budget.flight}</dd>
        <dt>🏨 住宿</dt><dd>${d.budget.hotel}</dd>
        <dt>💵 日花费</dt><dd>${d.budget.daily}</dd>
      </dl>

      <h2>👥 人流与客源</h2>
      <dl class="kv">
        <dt>📈 高峰</dt><dd>${d.crowd.peak}</dd>
        <dt>🌍 客源</dt><dd>${d.crowd.source}</dd>
      </dl>

      <h2>📍 主要景点 / 体验</h2>
      <ul class="sight-list">${sightsHtml}</ul>

      <h2>💡 错峰建议</h2>
      <div class="tips-box">${d.tips}</div>
      <div class="img-credit">图片来自 <a href="https://commons.wikimedia.org" target="_blank" rel="noopener">Wikipedia / Wikimedia Commons</a>（自由版权协议）</div>
      </div>
    </article>`;
  window.scrollTo(0, 0);
}

// ---------- about ----------
function renderAbout() {
  app.innerHTML = `
  <article class="about">
    <h1>攻略说明 · 用最少的钱玩到最好</h1>

    <h2>📖 怎么用这个站</h2>
    <ul>
      <li>按<b>出发月份</b>浏览推荐，绿色徽章「🛂 免签」优先考虑，⚠️ 提示该月的坑。</li>
      <li>三个时长档位：<b>短途3–4天</b>（周末+1~2天假）、<b>中途7–10天</b>、<b>长线2周±</b>（拼长假）。</li>
      <li>「💰 经济优先」只看人均日花费低的目的地；「💎 只看小众」发现冷门宝藏。</li>
    </ul>

    <h2>💸 错峰省钱五原则</h2>
    <ul>
      <li><b>躲开三座大山</b>：春节（2026年2/17前后两周）、国庆（10/1–10/8）、暑假（7月中–8月中）。同一目的地价差可达2–5倍。</li>
      <li><b>瞄准黄金淡季</b>：3月、5月下旬、9月、10月中下旬、11月、12月上旬——天气不差、价格腰斩。</li>
      <li><b>也要躲别人的假期</b>：圣诞新年（欧美与海岛）、复活节（欧洲、约旦）、斋月（中东体验打折）、美国春假（3月坎昆）、新加坡/马来学校假期（6月、11–12月东南亚）、日本黄金周（4月底夏威夷）、俄罗斯新年（1月初普吉三亚）。</li>
      <li><b>机票</b>：提前6–10周买国际票；周二三出发比周五日便宜15–30%；盯住中东三大航与国泰转机促销；红眼与非热门时段显著便宜。</li>
      <li><b>酒店</b>：旺季交界的「shoulder season」房价常为峰值一半；大城市住地铁沿线非核心区；海岛选「居民岛/镇上+1晚体验级」组合。</li>
    </ul>

    <h2>🗓 全年错峰日历（北京出发）</h2>
    <table>
      <tr><th>月份</th><th>优先方向</th></tr>
      <tr><td>1月</td><td>东南亚避寒（春节前出发）、哈尔滨冰雪、滑雪、斯里兰卡、埃及</td></tr>
      <tr><td>2月</td><td>春节后半段立即出发：泰国、宿务、坎昆、墨西哥城、安达卢西亚</td></tr>
      <tr><td>3月</td><td>全年最佳淡季：婺源林芝花季、日月湾冲浪、马尔代夫平价档、约旦摩洛哥</td></tr>
      <tr><td>4月</td><td>山西古建、霞浦、伊犁杏花、土耳其、乌兹别克斯坦、美东樱花</td></tr>
      <tr><td>5月</td><td>敦煌、青海、巴厘岛、希腊（避暑假前）、秘鲁旱季开场、毛里求斯</td></tr>
      <tr><td>6月</td><td>伊犁草原、甘南、青海湖（暑假前）、仙本那、格鲁吉亚、瑞士初夏</td></tr>
      <tr><td>7–8月</td><td>国内去冷门避暑（贵州、甘南）、肯尼亚大迁徙、吉尔吉斯徒步、阿拉木图</td></tr>
      <tr><td>9月</td><td>全年之王：喀纳斯、稻城、南疆、希腊、意大利、冰岛、加拿大落基山</td></tr>
      <tr><td>10月</td><td>国庆后错峰：额济纳胡杨、稻城秋色、土耳其、摩洛哥、墨西哥亡灵节</td></tr>
      <tr><td>11月</td><td>东南亚开季（清迈水灯节）、腾冲银杏、埃及、南非、巴塔哥尼亚开季</td></tr>
      <tr><td>12月</td><td>上中旬出发：哈尔滨冰雪、三亚、西双版纳、斯里兰卡、极光（圣诞前）</td></tr>
    </table>

    <h2>🛂 签证速查（截至2025年底，出行前核实）</h2>
    <ul>
      <li><b>免签</b>：泰国、新加坡、马来西亚、阿联酋、卡塔尔、哈萨克斯坦、乌兹别克斯坦、格鲁吉亚、伊朗、塞尔维亚、波黑、阿尔巴尼亚（旺季）、摩洛哥、突尼斯、毛里求斯、塞舌尔、古巴、富国岛（越南）</li>
      <li><b>落地签/免费电子签</b>：尼泊尔、马尔代夫、斯里兰卡、老挝、柬埔寨、埃及、约旦、坦桑尼亚、纳米比亚</li>
      <li><b>持美签附赠</b>：墨西哥、秘鲁（+申根等）、智利、阿根廷（电子签）、部分中美洲</li>
      <li><b>需办签证</b>：申根（欧洲多国通用）、美国、加拿大、英国、澳新、巴西、南非、印度（电子签）</li>
    </ul>

    <h2>⚖️ 数据口径与免责</h2>
    <ul>
      <li>机票为北京往返经济舱<b>淡季估算</b>；酒店为双人间人均参考价；随汇率与季节浮动。</li>
      <li>签证与入境政策变动频繁，出发前以使领馆及移民局官方信息为准。</li>
      <li>2026年春节为2月17日；每年农历节日日期不同，注意换算。</li>
      <li>目的地与景点图片来自 Wikipedia / Wikimedia Commons（自由版权协议）。</li>
    </ul>
  </article>`;
  window.scrollTo(0, 0);
}

// ---------- router ----------
function setNav(page) {
  document.querySelectorAll("[data-nav]").forEach(a =>
    a.classList.toggle("active", a.dataset.nav === page));
}

async function route() {
  await loadData();
  const hash = location.hash || "#/";
  if (hash.startsWith("#/d/")) { setNav(""); renderDetail(hash.slice(4)); }
  else if (hash === "#/about") { setNav("about"); renderAbout(); }
  else { setNav("home"); renderHome(); }
}

window.addEventListener("hashchange", route);
route();
