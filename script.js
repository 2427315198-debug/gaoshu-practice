"use strict";

const $ = selector => document.querySelector(selector);
const icons = {
  star: "M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5-4.7-4.6 6.5-.9z",
  paper: "M6 2.5h8L19 8v13.5H5V2.5z M14 3v5h5 M9 12h6 M9 16h4",
  cap: "M2 9l10-5 10 5-10 5z M6 11v6q6 4 12 0v-6 M22 9v7",
  shuffle: "M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3",
  arrow: "M4 12h16m-7-7 7 7-7 7", back: "M20 12H4m7-7-7 7 7 7",
  down: "M6 9l6 6 6-6", right: "M9 6l6 6-6 6", check: "M5 12l5 5 9-10",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  target: "M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 6-6m-1 1V4l3-2v2h2l-2 3z",
  flag: "M6 21V5q3-3 7-1t8 0v10q-4 2-8 0t-7 1",
  fire: "M12 22c-8 0-10-9-5-14q0 3 2 4c-1-4 4-6 3-10 5 3 9 9 7 15q-2 5-7 5z M12 22q-5-2 0-8 5 6 0 8z",
  bulb: "M9 17c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8zM10 21h4",
  close: "M6 6l12 12M6 18 18 6"
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
document.querySelectorAll("[data-icon]").forEach(el => el.innerHTML = icon(el.dataset.icon));

// 以同一个曲面函数生成两组网格线，视口变化时由 SVG 等比调整细节。
function drawSurface() {
  const point = (u,v) => {
    const x = 930*u + 140*v - 65;
    const y = 288 + 130*v - (215 - 88*v)*Math.exp(-(((u-.65+.26*v)/.19)**2))
      + 36*Math.sin(9*u+2*v) - 82*Math.exp(-(((u-1.02)/.13)**2));
    return x.toFixed(1) + " " + y.toFixed(1);
  };
  let svg = `<defs>
    <linearGradient id="ink"><stop stop-color="#459aff" stop-opacity="0"/><stop offset=".38" stop-color="#2989ff"/><stop offset=".72" stop-color="#006dff"/><stop offset="1" stop-color="#44c7ff"/></linearGradient>
    <linearGradient id="wash" x2="0" y2="1"><stop stop-color="#238aff" stop-opacity=".32"/><stop offset="1" stop-color="#63cfff" stop-opacity=".01"/></linearGradient>
    <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" fill="none" stroke="#83b9fc" stroke-width=".85"/></pattern>
    </defs><rect width="900" height="450" fill="url(#grid)" opacity=".48"/>`;
  const line = (fn,n) => "M" + Array.from({length:n+1},(_,i) => fn(i/n)).join("L");
  svg += `<path d="${line(u=>point(u,0),180)}V450H0Z" fill="url(#wash)"/><g fill="none" stroke="url(#ink)">`;
  for (let i=0;i<=44;i++) svg += `<path d="${line(u=>point(u,i/44),180)}" stroke-width="${i===0?2.3:1}" opacity=".72"/>`;
  svg += '</g><g fill="none" stroke="#3289ff" stroke-width=".85" opacity=".43">';
  for (let i=0;i<=95;i++) svg += `<path d="${line(v=>point(i/95,v),70)}"/>`;
  svg += '</g>';
  const [px,py] = point(.56,0).split(" ").map(Number);
  $("#surface").innerHTML = svg + `<g stroke="#347fee">
    <path d="M${px} ${py}V368" stroke-dasharray="4 5" opacity=".6"/>
    <circle cx="${px}" cy="${py}" r="13" fill="#297eff" opacity=".13"/>
    <circle cx="${px}" cy="${py}" r="6.5" fill="#0071ee" stroke="white" stroke-width="3"/>
    </g><g font-family="Cambria, Georgia, serif" font-style="italic" fill="#166ed8">
    <text x="${px-70}" y="${py-27}" font-size="28">f(x)</text>
    <text x="686" y="111" font-size="29" opacity=".85">∫ f(x) dx</text></g>`;
}
drawSurface();

const graphs = [
  '<path d="M12 86Q19 42 47 34T112 25M12 24H113" /><circle cx="47" cy="34" r="4"/>',
  '<path d="M9 85Q57 101 105 5M28.2 97L111 28"/><circle cx="57" cy="73" r="4"/>',
  '<path d="M3 90Q17 18 32 18C48 18 61 77 80 77Q96 77 112 9"/><circle cx="32" cy="18" r="4"/><circle cx="80" cy="77" r="4"/>',
  '<path d="M5 77Q23 0 57 53T113 20"/><path d="M7 94Q25 17 59 70T115 37" opacity=".55"/>',
  '<path d="M26 82V49Q60-17 94 49V82Z" fill="currentColor" fill-opacity=".15"/><path d="M9 90Q18 65 26 49M94 49Q102 65 111 90"/>',
  '<path d="M13 81Q59-59 109 81Q64 5 13 81Z" fill="currentColor" fill-opacity=".18"/>'
];
function diagram(index) {
  return `<svg class="diagram" aria-hidden="true" viewBox="0 0 120 104" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path opacity=".12" d="M12 25H111M12 44H111M12 63H111M37 8V94M56 8V94M75 8V94M94 8V94"/>
    <path opacity=".55" stroke-width="1.6" d="M4 82H116l-5-3m5 3-5 3M18 96V6l-3 5m3-5 3 5"/>
    <g stroke-width="2.6">${graphs[index]}</g></svg>`;
}

const key = "gaoshutong.v1";
const state = { history: {}, days: [], favorites: [] };
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved?.history && Array.isArray(saved.days)) Object.assign(state, saved);
} catch { $("#warning").hidden = false; }
if (!Array.isArray(state.favorites)) state.favorites=[];
function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); }
  catch { $("#warning").hidden = false; }
}
function day(offset=0) {
  const date = new Date();
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()+offset).toDateString();
}
function stats() {
  let streak = 0, offset = state.days.includes(day()) ? 0 : -1;
  while (state.days.includes(day(offset--))) streak++;
  const entries = playable.filter(q=>!subjective(q)).map(q => state.history[q.id]).filter(Boolean);
  const total = entries.reduce((n,entry) => n+entry.count,0);
  const correct = entries.reduce((n,entry) => n+entry.correct,0);
  return { done: completed(playable), total, correct, streak, rate: total ? Math.round(correct*100/total)+"%" : "—" };
}
const mistakes = () => playable.filter(q => state.history[q.id]?.wrong);
const group = n => playable.filter(q => q.chapter === n);
const completed = list => list.filter(q => state.history[q.id]).length;
const meter = (done,total) => `<span class="meter"><i style="width:${100*done/total}%"></i></span>`;
let filter = "all";
function renderCards() {
  document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.filter === filter));
  $("#cards").innerHTML = chapters.map(([title,topics],i) => {
    const list = group(i+1), done = completed(list), full = done === list.length;
    if ((filter==="done" && !full) || (filter==="todo" && full)) return "";
    return `<button class="chapter c${i}" data-start="${i+1}">
      ${diagram(i)}
      <span class="number">第${"一二三四五六"[i]}章</span>
      <strong>${title}</strong><span class="topics">${topics}</span>
      <span class="track">${meter(done,list.length)}${done} / ${list.length} 题</span>
    </button>`;
  }).join("") || `<div class="empty">${filter==="done"?"还没有完成的章节，先选一章开始练习吧。":"所有章节均已完成。"}<button class="link" data-filter="all">查看全部</button></div>`;
}
function dashboard() {
  const {done,rate,streak} = stats();
  $("#overview").innerHTML = [
    ["book","已刷题目",done,"/ "+playable.length,"stats"],
    ["target","客观题正确率",rate,"","stats"],
    ["flag","待复习错题",mistakes().length,"道","mistakes"],
    ["fire","连续学习",streak,"天","stats"]
  ].map(([symbol,name,value,unit,route],i)=>`<a class="stat c${[0,2,1,3][i]}" href="#${route}">
    <span class="badge">${icon(symbol)}</span><span>${name}<strong>${value} <small>${unit}</small></strong></span></a>`).join("");
  $("#begin span").textContent = (done && done<playable.length) ? "继续刷题" : "开始刷题";
  renderCards();
}

const panel = $("#panel");
const letters = "ABCD";
let session;
function show(content) {
  panel.innerHTML = content;
  panel.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function backLink(target="home",label="返回首页") {
  return `<a class="back" href="#${target}">${icon("back")}${label}</a>`;
}

// 目录允许提前收藏。所有学习入口和统计只使用已开放的题目。
const typeNames = {choice:"选择题", fill:"填空题", calculation:"计算题", proof:"证明题"};
const typeOf = q => q.type || "choice";
const subjective = q => q.gradingMode==="self" || ["calculation","proof"].includes(typeOf(q));
const ratings = ["未掌握","部分掌握","已掌握"];
const catalog = [...questions, ...paperIndex];
const playable = catalog.filter(q => !q.pending);
const two = n => String(n).padStart(2,"0");
const sourceLabel = q => q.paper
  ? `卷 ${two(q.paper)} · 第 ${q.number} 题${q.part ? "（"+q.part+"）" : ""}`
  : `原创 ${two(q.id)}`;
const isSaved = q => state.favorites.includes(String(q.id));
function star(q) {
  const on = isSaved(q);
  return `<button class="favorite" data-star="${q.id}" aria-pressed="${on}"
    aria-label="收藏 · ${sourceLabel(q)}" title="${on?"取消收藏":"收藏本题"}">${icon("star")}</button>`;
}
function toggleSaved(button) {
  const id = button.dataset.star;
  const q = catalog.find(item => String(item.id)===id);
  if (isSaved(q)) state.favorites = state.favorites.filter(v => v!==id);
  else state.favorites.push(id);
  save();
  if (location.hash==="#favorites") {
    renderCatalog();
  } else {
    button.setAttribute("aria-pressed",isSaved(q));
    button.title = isSaved(q)?"取消收藏":"收藏本题";
    if ($("#savedCount")) $("#savedCount").textContent = state.favorites.length;
  }
}
const query = {chapter:"", type:"", topic:"", page:1};
const pageSize = 12;
let libraryPage = "";
function resetQuery() {
  Object.assign(query,{chapter:"", type:"", topic:"", page:1});
}
function catalogSource() {
  if (libraryPage==="originals") return questions;
  if (libraryPage==="favorites") return catalog.filter(isSaved);
  if (libraryPage==="papers") return paperIndex;
  return paperIndex.filter(q=>q.paper===Number(libraryPage.slice(5)));
}
function matches() {
  return catalogSource().filter(q=>
    (!query.chapter || q.chapter===Number(query.chapter)) &&
    (!query.type || typeOf(q)===query.type) &&
    (!query.topic || q.topic===query.topic));
}
function statusOf(q) {
  const record=state.history[q.id];
  if (q.pending) return q.reviewStatus==="verify" ? "待核验" : "待更新";
  if (!record) return "未练习";
  if (subjective(q)) return ratings[record.lastRating];
  return record.wrong?"待复习":"已答对";
}
function filterMenu(key, title, options) {
  return `<select data-query="${key}" aria-label="按${title}筛选">
    <option value="">全部${title}</option>${options.map(([value,label])=>
      `<option value="${value}" ${String(value)===query[key]?"selected":""}>${label}</option>`).join("")}</select>`;
}
function showLibrary(page) {
  if (page!==libraryPage) resetQuery();
  libraryPage=page;
  const archives=page.startsWith("paper");
  const selected=Number(page.slice(5)) || 0;
  const tabs=[["papers","历年试卷"],["originals","原创练习"],["favorites",`我的收藏 <span id="savedCount">${state.favorites.length}</span>`]];
  const title = archives?"历年试卷":page==="originals"?"原创练习":"我的收藏";
  show(`${backLink()}<h2>${title}</h2>
    <div class="library-tabs">${tabs.map(([target,label])=>`<a href="#${target}" ${(target==="papers"?archives:page===target)?'aria-current="page"':""}>${label}</a>`).join("")}</div>
    ${archives ? `<p class="subtitle">六套试卷共开放 ${paperIndex.filter(q=>!q.pending).length} 个练习单元。待更新和待核验的题目可先收藏。</p>
    <div class="paper-grid">${papers.map(({first,last},i)=>{
      const active=selected===i+1;
      const entries=paperIndex.filter(q=>q.paper===i+1);
      const open=entries.filter(q=>!q.pending);
      return `<a class="paper c${i}" href="#paper${i+1}" ${active?'aria-current="true"':""}>
        <span class="badge">${icon("paper")}</span>
        <span><strong>试卷 ${two(i+1)}</strong><small>第 ${first}–${last} 题</small></span>
        <span class="paper-status">${!open.length?"待更新":open.length===entries.length?"已开放":"部分开放"}</span>
        <span class="paper-progress">${meter(completed(open),open.length || entries.length)}已练 ${completed(open)} / ${open.length || entries.length}</span></a>`;
    }).join("")}</div>` : ""}
    <div id="catalog">
      <div class="between"><h3>${selected?`试卷 ${two(selected)}`:archives?"全部试卷":"筛选题目"}</h3>
      ${selected?'<a class="link" href="#papers">查看全部试卷</a>':''}</div>
      <div class="menus">
      ${filterMenu("chapter","章节",chapters.map(([title],i)=>[i+1,title]))}
      ${filterMenu("type","题型",Object.entries(typeNames))}
      ${filterMenu("topic","知识点",[...new Set(catalogSource().map(q=>q.topic))].map(t=>[t,t]))}
      <button id="clear" class="link">重置</button></div>
      <div id="rows"></div>
    </div>`);
  renderCatalog();
  if (selected) $("#catalog").scrollIntoView({block:"start"});
}
function renderCatalog() {
  const result=matches(), available=result.filter(q=>!q.pending);
  const held=result.filter(q=>q.reviewStatus==="verify").length;
  const waiting=result.length-available.length-held;
  const progress=[available.length && `已练 ${completed(available)} / ${available.length} 题`, held && `${held} 项待核验`, waiting && `${waiting} 项待更新`].filter(Boolean).join(" · ");
  const pages=Math.max(1,Math.ceil(result.length/pageSize));
  query.page=Math.min(pages,Math.max(1,query.page));
  const from=(query.page-1)*pageSize;
  const savedEmpty=libraryPage==="favorites" && !state.favorites.length;
  if ($("#savedCount")) $("#savedCount").textContent=state.favorites.length;
  $("#rows").innerHTML=`<div class="between list-info">
    <span role="status">${progress || "0 项"}</span>
    ${available.length?'<button class="primary" data-start="filtered">开始练习</button>':archivesLink()}</div>
    ${available.length?meter(completed(available),available.length):""}
    ${result.slice(from,from+pageSize).map(q=>{
      const tag=q.pending?"div":"button";
      return `<div class="listing">
        <${tag} class="item" ${q.pending?"":`data-start="item-${q.id}"`}>
          ${q.reviewStatus==="verify" ? `<span><strong>${sourceLabel(q)}</strong></span>` :
            `<span><small>${sourceLabel(q)}　·　${typeNames[typeOf(q)]}</small><strong>${q.topic}</strong></span>`}
          <span class="item-state">${statusOf(q)}${q.pending?"":icon("right")}</span>
        </${tag}>${star(q)}</div>`;
    }).join("") || `<div class="empty">${savedEmpty?"点击题目旁的星标，就能在这里找到它。":"没有符合条件的题目，请调整筛选条件。"}</div>`}
    ${pages>1?`<div class="pager">
      <button data-turn="-1" ${query.page===1?"disabled":""}>上一页</button>
      ${query.page} / ${pages}
      <button data-turn="1" ${query.page===pages?"disabled":""}>下一页</button>
    </div>`:""}`;
  function archivesLink() {
    return libraryPage==="originals"?"":'<a class="link" href="#originals">去练原创题 →</a>';
  }
}
function showStats() {
  const {done,total,correct,rate,streak} = stats();
  const counts=ratings.map((_,i)=>playable.filter(subjective)
    .reduce((n,q)=>n+(state.history[q.id]?.reviews?.[i]||0),0));
  show(`${backLink()}<h2>学习统计</h2>
    <div class="sheet"><h3>已练习 ${done} / ${playable.length} 道题</h3>
    <p>连续学习 ${streak} 天　·　<a href="#favorites">我的收藏 ${state.favorites.length} →</a></p>
    <div class="reports">
      <section><b>客观题正确率</b><strong>${rate}</strong>提交 ${total} 次，答对 ${correct} 次</section>
      <section><b>主观题自评</b><strong>${counts.reduce((a,b)=>a+b,0)} 次</strong>
      ${ratings.map((label,i)=>label+" "+counts[i]).join(" · ")}</section>
    </div>
    ${chapters.map(([title],i)=>{
      const list = group(i+1), count = completed(list);
      return `<button class="row c${i}" data-start="${i+1}">${title}${meter(count,list.length)}${count} / ${list.length} ${icon("right")}</button>`;
    }).join("")}
    <p class="fine">进度包含原创题和已开放的试卷题，每道题提交或自评后只计一次。仅选择和数值填空计入正确率，表达式填空按步骤自评，重复提交按次统计。记录保存在本浏览器中。</p></div>${guide.statsPanel()}`);
}
function showMistakes() {
  const list = mistakes();
  show(`${backLink()}<h2>错题本</h2><div class="sheet">${list.length ? `
    <h3>待复习 · ${list.length} 道</h3><p>重新答对或自评为“已掌握”后，题目会自动移出。</p>
    ${list.map(q=>`<button class="row" data-start="q${q.id}">${q.paper ? sourceLabel(q)+" · " : ""}${typeNames[typeOf(q)]} · ${q.topic}${icon("right")}</button>`).join("")}
    <button class="primary" data-start="wrong">全部重练 ${icon("arrow")}</button>` :
    '<h3>暂无待复习的题目</h3><p>答错或自评尚未掌握的题目会收录在这里。</p><button data-start="all" class="primary">开始刷题</button>'}</div>`);
}

function start(mode) {
  let list, title, back = backLink();
  if (mode.startsWith("sprint:")) {
    const practice = sprint.practice(mode);
    if (!practice) return;
    ({list,title,back} = practice);
  } else if (mode === "random") {
    list = [...playable];
    for (let i=list.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [list[i],list[j]] = [list[j],list[i]];
    }
    title = "随机刷题";
  } else if (mode==="filtered" || mode.startsWith("item-")) {
    list = matches().filter(q => !q.pending && (mode==="filtered" || "item-"+q.id===mode));
    title = libraryPage==="favorites" ? "收藏练习" : libraryPage==="originals" ? "原创练习" : "历年试卷";
    back = backLink(libraryPage,"返回题目列表");
  } else if (mode==="wrong" || mode.startsWith("q")) {
    list = mode==="wrong" ? mistakes() : playable.filter(q=>"q"+q.id===mode);
    title = "错题重练";
    back = backLink("mistakes","返回错题本");
  } else {
    const all = mode === "all";
    list = all ? playable : group(Number(mode));
    const pending = list.filter(q=>!state.history[q.id]);
    if (pending.length) list = pending;
    title = all ? "综合练习" : chapters[Number(mode)-1][0];
    if (!all) back = backLink("chapters","返回章节");
  }
  if (!list.length) return;
  session = {list,title,back,mode,index:0,score:0,reviews:[0,0,0]};
  resetResponse();
  if (location.hash==="#practice") route();
  else location.hash="practice";
}

function resetResponse() {
  Object.assign(session,{selection:null,graded:false,values:[],draft:"",revealed:false,rating:null,guiding:false,guide:null});
}
const current = () => session.list[session.index];

// 十进制与分数均转为整数比，用交叉乘法精确比较。输入不会作为脚本或 HTML 执行。
function ratio(raw) {
  if (raw.length>64) return null;
  const s=raw.normalize("NFKC").trim().replace(/[−–]/g,"-").replace(/[⁄∕]/g,"/");
  const fraction=s.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
  if (fraction) {
    const denominator=BigInt(fraction[2]);
    return denominator===0n ? null : [BigInt(fraction[1]),denominator];
  }
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) return null;
  const decimals=(s.split(".")[1]||"").length;
  return [BigInt(s.replace(".","")),10n**BigInt(decimals)];
}
function sameValue(raw,answer) {
  const value=ratio(raw), expected=ratio(answer);
  return !!(value && expected && value[0]*expected[1]===value[1]*expected[0]);
}
function answerArea(q, view) {
  if (subjective(q)) return `<label class="work-label" for="draft">${q.type==="fill"?"表达式填空 · 对照答案自评":"我的解题过程"}</label>
    <textarea id="draft" rows="4" placeholder="在这里写下思路，或在纸上作答后查看解析。"></textarea>
    <small class="guidance">对照参考步骤后自评。草稿仅保留到本题结束。</small>`;
  if (q.type==="fill") return `<div class="blanks">${q.blanks.map(({label},i)=>`
    <label class="quiz-label">${view?.labels?.[i] ?? label}<input type="text" autocomplete="off" maxlength="64" data-blank="${i}" placeholder="输入数值或分数"></label>`).join("")}</div>
    <small class="guidance">支持整数、有限小数和等值分数，例如 3/4。所有空都答对才计为正确。</small>
    <p id="input-error" role="alert" hidden></p>`;
  return `<div class="options" role="group" aria-label="选择一个答案">
    ${(view?.options ?? q.options).map((value,i)=>`<button data-pick="${i}" aria-pressed="${i===session.selection}"><b>${letters[i]}</b>${value}</button>`).join("")}
    </div>`;
}
function ready(q) {
  if (subjective(q)) return true;
  if (q.type==="fill") return q.blanks.every((_,i)=>session.values[i]?.trim());
  return session.selection!==null;
}
// 排版只影响展示。题库、判分和收藏均始终引用原题对象。
function viewFor(q) {
  try {
    return textbookLayout(q);
  } catch (err) {
    console.warn("公式暂用原题显示",q.id,err);
    return undefined;
  }
}
function renderQuestion() {
  const {list,title,index,back,graded} = session;
  const q = current();
  const view = viewFor(q);
  const formula = view?.formula ?? q.formula;
  const guided = session.guiding && guideLessons[q.id];
  show(`<div class="between">${back}<span>${title}</span></div>
    <div class="sheet quiz${view ? " textbook" : ""}" data-question="${q.id}">
      <div class="between"><b>第 ${index+1} / ${list.length} 题</b><span>${typeNames[typeOf(q)]} · ${q.level}</span></div>
      ${meter(index+Number(graded),list.length)}
      ${guide.modes(q)}
      <div class="between question-head"><p class="topic">${sourceLabel(q)} · 第 ${q.chapter} 章 / ${q.topic}</p>${star(q)}</div>
      <h2>${view?.prompt ?? q.prompt}</h2>
      ${formula ? `<div class="formula" tabindex="0" aria-label="题目公式">${formula}</div>` : ""}
      ${guided ? guide.body(q) : `${answerArea(q, view)}
      <div id="controls" class="between">
        <button class="link" id="hint" aria-expanded="false" aria-controls="clue">${icon("bulb")}解题提示</button>
        <button class="primary" id="grade" ${ready(q)?"":"disabled"}>${subjective(q)?"查看参考解答":"提交答案"}</button>
      </div>
      <p id="clue" hidden>${view?.hint ?? q.hint}</p><div id="feedback" aria-live="polite"></div>`}
    </div>`);
  if (guided) return;
  document.querySelectorAll("[data-blank]").forEach((field,i)=>field.value=session.values[i]||"");
  if ($("#draft")) $("#draft").value=session.draft;
  if (graded || session.revealed) feedback(q);
}

// 仅在客观题提交有效答案或主观题明确自评后写入一次记录。
function grade(rating) {
  const q=current();
  if (!q || session.guiding || session.graded || !ready(q)) return;
  if (subjective(q)) {
    if (!session.revealed) {
      session.revealed=true;
      feedback(q);
      $("#feedback").scrollIntoView({block:"start"});
      return;
    }
    if (!Number.isInteger(rating) || !ratings[rating]) return;
    session.rating=rating;
    session.reviews[rating]++;
    const record=state.history[q.id] ??= {reviews:[0,0,0]};
    record.reviews[rating]++;
    record.lastRating=rating;
    record.wrong=rating!==2;
  } else {
    if (q.type==="fill") {
      const invalid=q.blanks.findIndex((_,i)=>!ratio(session.values[i]));
      if (invalid!==-1) {
        $("#input-error").textContent=`第 ${invalid+1} 空请输入数值或分数，分母不能为 0。`;
        $("#input-error").hidden=false;
        $(`[data-blank="${invalid}"]`).focus();
        return;
      }
    }
    const right=isCorrect(q);
    if (right) session.score++;
    const record=state.history[q.id] ??= {count:0,correct:0};
    record.count++;
    record.correct+=Number(right);
    record.wrong=!right;
  }
  session.graded=true;
  if (!state.days.includes(day())) state.days.push(day());
  save();
  feedback(q);
  $(subjective(q)?"#self-result":"#feedback").scrollIntoView({block:"nearest"});
  $("#next").focus({preventScroll:true});
}
function isCorrect(q) {
  return q.type==="fill"
    ? q.blanks.every((blank,i)=>sameValue(session.values[i],blank.answer))
    : session.selection===q.answer;
}
function subjectiveControls() {
  if (session.graded) return `<div id="self-result" class="result neutral">
    ${icon("check")}自评 · ${ratings[session.rating]}${session.rating===2?"":"，已加入错题本"}</div>`;
  return `<section class="self-review"><h3>对照步骤，你掌握了多少？</h3>
    <p>选择后才记录进度。未完全掌握的题目会加入错题本，自评不计入客观题正确率。</p>
    <div>${ratings.map((label,i)=>`<button data-rate="${i}">${label}</button>`).join("")}</div>
    </section>`;
}
function feedback(q) {
  const view = viewFor(q);
  const {selection,index,list,graded}=session;
  $("#controls").hidden=$("#clue").hidden=true;
  $(".quiz .meter i").style.width=(index+Number(graded))*100/list.length+"%";
  let result;
  if (subjective(q)) {
    $("#draft").readOnly=true;
    result=view?.result ? `<div class="result neutral math-answer"><b>参考结论</b>${view.result}</div>`
      : `<div class="result neutral">参考结论　${q.result}</div>`;
  } else {
    const right=isCorrect(q);
    const answer=q.type==="fill"?q.blanks.map((b,i)=>`<span class="blank-result">${view?.labels?.[i] ?? b.label} = ${view?.answers?.[i] ?? b.answer}</span>`).join("，"):letters[q.answer];
    document.querySelectorAll("[data-pick]").forEach((b,i)=>{
      b.disabled=true;
      if (i===q.answer) b.classList.add("correct");
      else if (i===selection) b.classList.add("incorrect");
    });
    document.querySelectorAll("[data-blank]").forEach((el,i)=>{
      el.readOnly=true;
      const ok=sameValue(el.value,q.blanks[i].answer);
      el.classList.add(ok?"correct":"incorrect");
      el.setAttribute("aria-invalid",!ok);
      el.insertAdjacentHTML("afterend",`<small>第 ${i+1} 空${ok?"正确":"错误"}</small>`);
    });
    result=`<div class="result ${right?"correct":"incorrect"}">
      ${icon(right?"check":"close")}<span>${right?"回答正确":"回答错误，已加入错题本"} · 正确答案 ${answer}</span></div>`;
  }
  $("#feedback").innerHTML=`${result}
    ${solution(q,view)}
    ${subjective(q)?subjectiveControls():""}
    ${graded?`<button class="primary" id="next">${index===list.length-1?"查看结果":"下一题"} ${icon("arrow")}</button>`:""}`;
}
function solution(q,view,expanded=true) {
  const steps = view?.steps ?? q.steps;
  const verification = view?.verification ?? q.verification;
  const note = view?.note ?? q.note;
  return `<details ${expanded?"open":""}><summary>${expanded?"分步解析":"查看完整解析"}</summary><ol>${steps.map(step=>`<li>${step}</li>`).join("")}</ol>
    ${verification ? `<p><b>验算</b>　${verification}</p>` : ""}
    <p class="note"><b>易错提醒</b>　${note}</p></details>`;
}
function nextQuestion() {
  if (!session.graded) return;
  session.index++;
  if (session.index===session.list.length) return summary();
  resetResponse();
  renderQuestion();
}
function summary() {
  const {title,list,score,reviews,back}=session;
  const total=list.filter(q=>!subjective(q)).length;
  const review=score<total || reviews[0]+reviews[1]>0;
  show(`${back}<div class="sheet summary">
    <div class="badge">${icon("check")}</div><h2>${title}已完成</h2>
    ${total?`<p>客观题答对 ${score} / ${total} 道，正确率 ${Math.round(100*score/total)}%。</p>`:""}
    ${list.length>total?`<p>主观题自评　${ratings.map((s,i)=>s+" "+reviews[i]).join(" · ")}</p>`:""}
    <div class="actions"><button id="repeat" class="primary">再练一次</button>
    <a class="link" href="${review?"#mistakes":"#chapters"}">${review?"复习错题":"选择章节"}${icon("right")}</a></div></div>`);
}
function route() {
  let page = location.hash.slice(1);
  const library = /^(papers|paper[1-6]|originals|favorites)$/.test(page);
  const isSprint = page==="sprint" || page.startsWith("sprint/");
  if ((!library && !isSprint && !["chapters","stats","mistakes","practice"].includes(page)) || (page==="practice" && !session)) page = "home";
  const home = page==="home" || page==="chapters";
  $("#home").hidden = !home;
  panel.hidden = home;
  panel.classList.toggle("library",library);
  panel.classList.toggle("sprint",isSprint);
  const sprintActive = isSprint || (page==="practice" && session.mode.startsWith("sprint:"));
  document.querySelectorAll("nav a").forEach(a => {
    if (a.hash==="#"+(sprintActive?"sprint":library?"papers":page)) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  if (home) {
    dashboard();
    if (page==="chapters") $("#chapters").scrollIntoView();
    else window.scrollTo(0,0);
  } else if (isSprint) sprint.open(page);
  else if (library) showLibrary(page);
  else if (page==="stats") showStats();
  else if (page==="mistakes") showMistakes();
  else if (session.index===session.list.length) summary();
  else renderQuestion();
}

panel.addEventListener("change",({target})=>{
  if (target.dataset.sprintFilter) return sprint.change(target);
  if (!target.dataset.query) return;
  query[target.dataset.query]=target.value;
  query.page=1;
  renderCatalog();
});
panel.addEventListener("input",({target})=>{
  if (target.id==="draft") session.draft=target.value;
  if (target.hasAttribute("data-blank")) {
    session.values[Number(target.dataset.blank)]=target.value;
    $("#input-error").hidden=true;
    $("#grade").disabled=!ready(current());
  }
});
panel.addEventListener("keydown",event=>{
  if (event.key==="Enter" && !event.isComposing && event.target.hasAttribute("data-blank")) {
    event.preventDefault();
    if (!event.target.readOnly) $("#grade").click();
  }
});
document.addEventListener("click",event=>{
  const button = event.target.closest("button");
  if (!button || button.disabled) return;
  const {start:mode,filter:choice,pick} = button.dataset;
  if (button.dataset.guide) guide.act(button);
  else if (button.dataset.sprintFilter) sprint.change(button);
  else if (button.dataset.star) toggleSaved(button);
  else if (button.dataset.turn) {
    query.page+=Number(button.dataset.turn);
    renderCatalog();
    $("#catalog").scrollIntoView({block:"start"});
  } else if (button.id==="clear") {
    resetQuery();
    document.querySelectorAll("[data-query]").forEach(el=>el.value="");
    renderCatalog();
  } else if (button.dataset.rate!==undefined) grade(Number(button.dataset.rate));
  else if (mode) start(mode);
  else if (choice) { filter=choice; renderCards(); }
  else if (pick!==undefined && !session.graded) {
    session.selection = Number(pick);
    document.querySelectorAll("[data-pick]").forEach(b=>b.setAttribute("aria-pressed",b===button));
    $("#grade").disabled = false;
  } else if (button.id==="hint") {
    $("#clue").hidden = !$("#clue").hidden;
    button.setAttribute("aria-expanded", !$("#clue").hidden);
    if (!$("#clue").hidden) $("#clue").scrollIntoView({block:"nearest"});
  } else if (button.id==="grade") grade();
  else if (button.id==="next") nextQuestion();
  else if (button.id==="repeat") {
    if (session.mode==="random") return start("random");
    Object.assign(session,{index:0,score:0,reviews:[0,0,0]});
    resetResponse();
    renderQuestion();
  }
});
window.addEventListener("hashchange",route);
route();
