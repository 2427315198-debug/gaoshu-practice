"use strict";

const $ = selector => document.querySelector(selector);
const icons = {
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
const state = { history: {}, days: [] };
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved?.history && Array.isArray(saved.days)) Object.assign(state, saved);
} catch { $("#warning").hidden = false; }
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
  const entries = questions.map(q => state.history[q.id]).filter(Boolean);
  const total = entries.reduce((n,entry) => n+entry.count,0);
  const correct = entries.reduce((n,entry) => n+entry.correct,0);
  return { done: entries.length, total, correct, streak, rate: total ? Math.round(correct*100/total)+"%" : "—" };
}
const mistakes = () => questions.filter(q => state.history[q.id]?.wrong);
const group = n => questions.filter(q => q.chapter === n);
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
    ["book","已刷题目",done,"/ "+questions.length,"stats"],
    ["target","答题正确率",rate,"","stats"],
    ["flag","待复习错题",mistakes().length,"道","mistakes"],
    ["fire","连续学习",streak,"天","stats"]
  ].map(([symbol,name,value,unit,route],i)=>`<a class="stat c${[0,2,1,3][i]}" href="#${route}">
    <span class="badge">${icon(symbol)}</span><span>${name}<strong>${value} <small>${unit}</small></strong></span></a>`).join("");
  $("#begin span").textContent = (done && done<questions.length) ? "继续刷题" : "开始刷题";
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
function showStats() {
  const {done,total,correct,rate,streak} = stats();
  show(`${backLink()}<h2>学习统计</h2>
    <div class="sheet"><h3>已练习 ${done} / ${questions.length} 道题</h3>
    <p>共提交 ${total} 次，答对 ${correct} 次，正确率 ${rate}。连续学习 ${streak} 天。</p>
    ${chapters.map(([title],i)=>{
      const list = group(i+1), count = completed(list);
      return `<button class="row c${i}" data-start="${i+1}">${title}${meter(count,list.length)}${count} / ${list.length} ${icon("right")}</button>`;
    }).join("")}
    <p class="fine">章节进度按已作答的不同题目计算。正确率计入重复练习。记录仅保存在本浏览器中。</p></div>`);
}
function showMistakes() {
  const list = mistakes();
  show(`${backLink()}<h2>错题本</h2><div class="sheet">${list.length ? `
    <h3>待复习 · ${list.length} 道</h3><p>重新答对后，题目会自动移出错题本。</p>
    ${list.map(q=>`<button class="row" data-start="q${q.id}">第 ${q.chapter} 章 · ${q.topic}${icon("right")}</button>`).join("")}
    <button class="primary" data-start="wrong">全部重练 ${icon("arrow")}</button>` :
    '<h3>暂无待复习的错题</h3><p>答错的题目会自动收录在这里。</p><button data-start="all" class="primary">开始刷题</button>'}</div>`);
}

function start(mode) {
  let list, title, back = backLink();
  if (mode === "random") {
    list = [...questions];
    for (let i=list.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [list[i],list[j]] = [list[j],list[i]];
    }
    title = "随机刷题";
  } else if (mode==="wrong" || mode.startsWith("q")) {
    list = mode==="wrong" ? mistakes() : questions.filter(q=>"q"+q.id===mode);
    title = "错题重练";
    back = backLink("mistakes","返回错题本");
  } else {
    const all = mode === "all";
    list = all ? questions : group(Number(mode));
    const pending = list.filter(q=>!state.history[q.id]);
    if (pending.length) list = pending;
    title = all ? "综合练习" : chapters[Number(mode)-1][0];
    if (!all) back = backLink("chapters","返回章节");
  }
  if (!list.length) return;
  session = {list,title,back,mode,index:0,score:0,selection:null,graded:false};
  if (location.hash==="#practice") route();
  else location.hash="practice";
}

function renderQuestion() {
  const {list,title,index,back,selection,graded} = session;
  const q = list[index];
  show(`<div class="between">${back}<span>${title}</span></div>
    <div class="sheet quiz">
      <div class="between"><b>第 ${index+1} / ${list.length} 题</b><span>单选题 · ${q.level}</span></div>
      ${meter(index+Number(graded),list.length)}
      <p class="topic">第 ${q.chapter} 章　/　${q.topic}</p>
      <h2>${q.prompt}</h2><div class="formula">${q.formula}</div>
      <div class="options" role="group" aria-label="选择一个答案">
        ${q.options.map((value,i)=>`<button data-pick="${i}" aria-pressed="${i===selection}"><b>${letters[i]}</b>${value}</button>`).join("")}
      </div>
      <div id="controls" class="between">
        <button class="link" id="hint" aria-expanded="false" aria-controls="clue">${icon("bulb")}解题提示</button>
        <button class="primary" id="grade" ${selection===null?"disabled":""}>提交答案</button>
      </div>
      <p id="clue" hidden>${q.hint}</p><div id="feedback" aria-live="polite"></div>
    </div>`);
  if (graded) feedback(q);
}

function grade() {
  const {list,index,selection,graded} = session;
  if (selection===null || graded) return;
  const q = list[index], right = selection===q.answer;
  session.graded = true;
  if (right) session.score++;
  const record = state.history[q.id] ??= { count:0, correct:0 };
  record.count++;
  record.correct += Number(right);
  record.wrong = !right;
  if (!state.days.includes(day())) state.days.push(day());
  save();
  feedback(q);
  $("#feedback").scrollIntoView({block:"nearest"});
  $("#next").focus({preventScroll:true});
}
function feedback(q) {
  const {selection,index,list} = session, right = selection === q.answer;
  $("#controls").hidden = $("#clue").hidden = true;
  $(".quiz .meter i").style.width = (index+1)*100/list.length+"%";
  document.querySelectorAll("[data-pick]").forEach((b,i)=>{
    b.disabled = true;
    if (i===q.answer) b.classList.add("correct");
    else if (i===selection) b.classList.add("incorrect");
  });
  $("#feedback").innerHTML = `<div class="result ${right?"correct":"incorrect"}">
    ${icon(right?"check":"close")}${right ? "回答正确" : "回答错误，已加入错题本"} · 正确答案 ${letters[q.answer]}</div>
    <details open><summary>分步解析</summary><ol>${q.steps.map(step=>`<li>${step}</li>`).join("")}</ol>
    <p class="note"><b>易错提醒</b>　${q.note}</p></details>
    <button class="primary" id="next">${index===list.length-1?"查看结果":"下一题"} ${icon("arrow")}</button>`;
}
function nextQuestion() {
  if (!session.graded) return;
  session.index++;
  if (session.index===session.list.length) return summary();
  session.graded = false;
  session.selection = null;
  renderQuestion();
}
function summary() {
  const {title,list,score} = session;
  show(`${backLink()}<div class="sheet summary">
    <div class="badge">${icon("check")}</div><h2>${title}已完成</h2>
    <p>本轮共 ${list.length} 道题，答对 ${score} 道，正确率 ${Math.round(100*score/list.length)}%。</p>
    <div class="actions"><button id="repeat" class="primary">再练一次</button>
    <a class="link" href="${score<list.length?"#mistakes":"#chapters"}">${score<list.length?"复习错题":"选择章节"}${icon("right")}</a></div></div>`);
}
function route() {
  let page = location.hash.slice(1);
  if (!["chapters","stats","mistakes","practice"].includes(page) || (page==="practice" && !session)) page = "home";
  const home = page==="home" || page==="chapters";
  $("#home").hidden = !home;
  panel.hidden = home;
  document.querySelectorAll("nav a").forEach(a => {
    if (a.hash==="#"+page) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  if (home) {
    dashboard();
    if (page==="chapters") $("#chapters").scrollIntoView();
    else window.scrollTo(0,0);
  } else if (page==="stats") showStats();
  else if (page==="mistakes") showMistakes();
  else if (session.index===session.list.length) summary();
  else renderQuestion();
}

document.addEventListener("click",event=>{
  const button = event.target.closest("button");
  if (!button || button.disabled) return;
  const {start:mode,filter:choice,pick} = button.dataset;
  if (mode) start(mode);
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
    Object.assign(session,{index:0,score:0,selection:null,graded:false});
    renderQuestion();
  }
});
window.addEventListener("hashchange",route);
route();
