"use strict";

// 统计层只接收题目与练习记录。将来可以把同一份结果用于教学或任务推荐。
const sprint = (() => {
  const tiers = ["核心","高频","重点","补充"];
  const tierOf = n => n>=6 ? 0 : n===5 ? 1 : n>=3 ? 2 : 3;
  const filters = {tier:"all",chapter:"",progress:"",page:1};
  const perPage = 6;
  const ref = q => String(q.number)+(q.part?"（"+q.part+"）":"");
  const order = (a,b) => a.paper-b.paper || a.number-b.number || (a.part||0)-(b.part||0);
  const lessonKey = t => t.chapter+"/"+t.name;

  function aggregate(bank, history) {
    const groups = new Map(), seen = new Set();
    for(const q of bank) {
      if(!q.paper || q.pending || seen.has(q.id)) continue;
      seen.add(q.id);
      const key=q.chapter+"/"+q.topic;
      if(!groups.has(key)) groups.set(key,{chapter:q.chapter,name:q.topic,questions:[],papers:new Set()});
      const t=groups.get(key);
      t.questions.push(q);
      t.papers.add(q.paper);
    }
    const topics=[...groups.values()];
    for(const t of topics) {
      t.questions.sort(order);
      t.key=t.questions[0].id;
      t.coverage=t.papers.size;
      t.tier=tierOf(t.coverage);
      t.size=t.questions.length;
      t.mastered=t.review=t.auto=t.correct=t.self=t.confident=0;
      for(const q of t.questions) {
        const r=history[q.id];
        if(!r) continue;
        if(subjective(q)) {
          if(![0,1,2].includes(r.lastRating)) continue;
          t.self++;
          if(r.lastRating===2) t.confident++;
        } else {
          if(!r.count) continue;
          t.auto++;
          if(r.wrong===false) t.correct++;
        }
      }
      t.done=t.auto+t.self;
      t.mastered=t.correct+t.confident;
      t.review=t.done-t.mastered;
    }
    topics.sort((a,b)=>b.coverage-a.coverage || b.size-a.size || order(a.questions[0],b.questions[0]));
    topics.forEach((t,i)=>t.rank=i+1);
    return topics;
  }

  const collect = () => aggregate(paperIndex,state.history);
  function practice(mode) {
    const [,id,item]=mode.split(":");
    const topics=collect(), topic=topics.find(t=>t.key===id);
    if(id==="core") {
      const all=topics.filter(t=>t.tier===0).flatMap(t=>t.questions);
      const remaining=all.filter(q=>!state.history[q.id] || state.history[q.id].wrong);
      return {list:remaining.length?remaining:all,title:"核心考点训练",back:backLink("sprint","返回期末冲刺")};
    }
    if(!topic) return;
    const list=item?topic.questions.filter(q=>q.id===item):topic.questions.slice();
    return {list,title:item?"历年真题":"专项训练",back:backLink("sprint/"+topic.key,"返回考点")};
  }
  const badge = t => `<span class="sp-badge tier-${t.tier}">${tiers[t.tier]}考点</span>`;
  function progress(t) {
    return `<div class="sp-progress">
      <div><span>已练 ${t.done} / ${t.size} 题</span><span>${!t.done?"未开始":"已掌握 "+t.mastered+" · 待复习 "+t.review}</span></div>
      ${meter(t.done,t.size)}</div>`;
  }

  function banner(topics) {
    const core=topics.filter(t=>t.tier===0);
    const sum=(ts,k)=>ts.reduce((n,t)=>n+t[k],0);
    const done=sum(core,"done"),total=sum(core,"size"),remaining=total-sum(core,"mastered");
    const count=new Set(topics.flatMap(t=>[...t.papers])).size;
    return `<section class="sp-hero">
      ${summit()}
      <div class="sp-copy">
        <p class="sp-eyebrow">${icon("paper")}${count} 套历年试卷 <i></i> ${sum(topics,"size")} 道真题</p>
        <h1>期末冲刺</h1>
        <p>从 ${core.length} 个核心考点开始，练透 ${total} 道历年真题。</p>
        <div class="sp-go">
        <button class="primary" data-start="sprint:core" ${total?"":"disabled"}>${!done?"开始核心训练":remaining?"继续核心训练":"再练核心考点"} ${icon("arrow")}</button>
        <div class="sp-progress"><div><span>核心题进度</span><b>${done} / ${total}</b></div>${meter(done,total)}</div>
        </div>
        ${done&&remaining?`<small>继续练习未做和待复习的 ${remaining} 道题</small>`:""}
      </div></section>`;
  }

  function card(t) {
    const url="#sprint/"+t.key;
    return `<article class="sp-card tier-${t.tier}">
      <div class="sp-flex"><div class="sp-meta">${badge(t)}<span>第 ${t.chapter} 章 · ${chapters[t.chapter-1][0]}</span></div>
        <b class="sp-order" aria-label="排名 ${t.rank}">${two(t.rank)}</b></div>
      <h3><a href="${url}">${t.name}</a></h3>
      <div class="sp-coverage"><span aria-hidden="true">${papers.map((_,i)=>`<i class="${t.papers.has(i+1)?"hit":""}"></i>`).join("")}</span>
        覆盖 ${t.coverage} / ${papers.length} 套<span>·</span>${t.size} 道真题</div>
      ${progress(t)}
      <div class="sp-flex sp-actions"><a href="${url}">${icon("book")}${sprintLessons[lessonKey(t)]?"考点讲解":"查看真题"}${icon("right")}</a>
        <button data-start="sprint:${t.key}" aria-label="${t.name}，开始专项训练">专项训练 ${icon("arrow")}</button></div>
    </article>`;
  }

  const select = (key,label,options) => `<select data-sprint-filter="${key}" aria-label="${label}">
    <option value="">${label}</option>${options.map(([v,s])=>`<option value="${v}" ${String(v)===filters[key]?"selected":""}>${s}</option>`).join("")}</select>`;
  function results(topics) {
    const picked=topics.filter(t=>
      (filters.tier==="all" || t.tier===Number(filters.tier)) &&
      (!filters.chapter || t.chapter===Number(filters.chapter)) &&
      (!filters.progress || ({new:!t.done,ongoing:t.done>0 && t.mastered<t.size,
        review:t.review>0,mastered:t.mastered===t.size})[filters.progress]));
    const pages=Math.ceil(picked.length/perPage);
    filters.page=Math.max(1,Math.min(filters.page,pages));
    const begin=(filters.page-1)*perPage;
    const pageButton=(dir,text)=>`<button data-sprint-filter="page" value="${dir}" ${filters.page+dir<1||filters.page+dir>pages?"disabled":""}>${text}</button>`;
    return `<div class="sp-flex sp-heading"><div><h2>考点排行</h2><span aria-live="polite">${picked.length} 个考点</span></div>
      <div class="sp-selects">${select("chapter","全部章节",chapters.map(([name],i)=>[i+1,"第 "+(i+1)+" 章 · "+name]))}
      ${select("progress","全部进度",[["new","未开始"],["ongoing","学习中"],["review","待复习"],["mastered","已掌握"]])}</div></div>
      <div class="sp-tabs" role="group" aria-label="考点优先级">
      ${["全部",...tiers].map((name,i)=>{
        const v=i?String(i-1):"all",n=i?topics.filter(t=>t.tier===i-1).length:topics.length;
        return `<button class="tier-${v}" data-sprint-filter="tier" value="${v}" aria-pressed="${filters.tier===v}">${i?"<i></i>":""}${name} <span>${n}</span></button>`;
      }).join("")}</div>
      <details class="sp-info"><summary>${icon("target")}按历史试卷覆盖数排名，仅反映过往考查情况。<span>统计说明</span>${icon("down")}</summary>
        <p>只统计已开放的历年题。同一考点在一套卷中只计一次覆盖，小问分别计入题量。覆盖 6 套为核心，5 套为高频，3 至 4 套为重点，1 至 2 套为补充。同档先按覆盖套数、再按题量从多到少排列，完全相同时按题号排列。</p>
        <p>进度按练过的不同题目计算。客观题最近一次答对、主观题最近一次自评已掌握，计入已掌握题数。其余已练题列为待复习。全部题目掌握后，该考点才标为已掌握。学习中的考点也可能包含待复习题。</p>
      </details>
      <div class="sp-grid">${picked.slice(begin,begin+perPage).map(card).join("")}</div>
      ${!pages?'<div class="empty">没有符合条件的考点。<button class="link" data-sprint-filter="reset">清除筛选</button></div>':""}
      ${pages>1?`<div class="pager">${pageButton(-1,"上一页")}<span>${filters.page} / ${pages}</span>${pageButton(1,"下一页")}</div>`:""}`;
  }

  function change(control) {
    const key=control.dataset.sprintFilter,value=control.value;
    if(key==="reset") Object.assign(filters,{tier:"all",chapter:"",progress:"",page:1});
    else if(key==="page") filters.page+=Number(value);
    else { filters[key]=value; filters.page=1; }
    const area=$("#sp-results");
    const info=area.querySelector("details").open;
    area.innerHTML=results(collect());
    area.querySelector("details").open=info;
    if(key==="page"||key==="reset") {
      area.focus({preventScroll:true}); area.scrollIntoView({block:"start"});
    } else {
      const controls=area.querySelectorAll("[data-sprint-filter]");
      [...controls].find(c=>c.dataset.sprintFilter===key && c.value===value)?.focus({preventScroll:true});
    }
  }

  function outline(t) {
    const lesson=sprintLessons[lessonKey(t)];
    const rows=t.questions.map(q=>`<button data-start="sprint:${t.key}:${q.id}" class="sp-question">
      <span><strong>卷 ${two(q.paper)} · 第 ${ref(q)} 题</strong><small>${typeNames[typeOf(q)]} · ${q.level}</small></span>
      <span>${statusOf(q)} ${icon("right")}</span></button>`).join("");
    return `${backLink("sprint","返回考点排行")}
      <div class="sp-detail-head sp-flex">
        <div><div class="sp-meta">${badge(t)} 第 ${t.chapter} 章 · ${chapters[t.chapter-1][0]}</div>
        <h1>${t.name}</h1></div>
        <button class="primary" data-start="sprint:${t.key}">开始专项训练 ${icon("arrow")}</button>
      </div>
      <div class="sp-detail ${lesson?"":"sp-plain"}">
        ${lesson?`<article class="sp-lesson">
          <h2>${icon("book")}核心讲解</h2><p>${lesson.intro}</p>
          <section class="sp-formulas"><h3>必背公式</h3>${lesson.formulas}</section>
          <h2>${icon("target")}${lesson.method}</h2>
          ${lesson.steps.map(([title,body],i)=>`<section class="sp-step"><b>${i+1}</b><div><h3>${title}</h3><p>${body}</p></div></section>`).join("")}
          <section class="sp-caution"><h3>易错提醒</h3><p>${lesson.note}</p></section>
        </article>`:""}
        <aside><section class="sp-box"><h2>我的掌握情况</h2>${progress(t)}
          ${t.questions.some(q=>!subjective(q))?`<p>客观题最近答对 <b>${t.auto?t.correct+" / "+t.auto:"未练习"}</b></p>`:""}
          ${t.questions.some(subjective)?`<p>主观题自评掌握 <b>${t.self?t.confident+" / "+t.self:"未练习"}</b></p>`:""}
          <small>按各题最近一次记录统计，分母为已练题数。</small></section>
          <section class="sp-box sp-list"><h2>对应真题 <small>${t.coverage} 套 · ${t.size} 题</small></h2>${rows}</section></aside>
      </div>`;
  }
  function open(page) {
    const topics=collect(), topic=topics.find(t=>"sprint/"+t.key===page);
    show(topic ? outline(topic) : banner(topics)+`<section id="sp-results" tabindex="-1">${results(topics)}</section>`);
  }

  // 用同一条高斯曲线绘制山脊、网格和路标，随容器缩放。
  function summit() {
    const point=(t,z=0)=>{
      const x=660*t, h=(u,w)=>Math.exp(-(((x-u)/w)**2));
      return [(x+z*110).toFixed(1),(280-197*h(436,138)-54*h(190,82)-32*h(690,90)+z*(98+45*h(460,96))).toFixed(1)];
    };
    const ridge=z=>Array.from({length:101},(_,i)=>point(i/100,z)).join(" ");
    const grid=Array.from({length:28},(_,i)=>`<polyline points="${ridge(i/27)}"/>`).join("")+
      Array.from({length:60},(_,i)=>`<polyline points="${point(i/59)} ${point(i/59,1)}"/>`).join("");
    const flags=[.29,.49,.66].map((t,i)=>{
      const [x,y]=point(t);
      return `<g transform="translate(${x} ${y})">${i===2?'<path d="M0 0V-60" stroke="#1556ba" stroke-width="3.5" stroke-linecap="round"/><path d="M1-59C20-70 31-42 59-54L51-39L58-27C34-14 21-44 1-30Z" fill="url(#sp-flag)"/>':""}
        <circle r="15" fill="#2987ff" opacity=".14"/><circle r="7" fill="#1479fa" stroke="white" stroke-width="4"/></g>`;
    }).join("");
    return `<svg viewBox="0 0 660 320" class="sp-art" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="sp-slope" x2=".35" y2="1"><stop stop-color="#abdfff"/><stop offset=".55" stop-color="#50a0ff"/><stop offset="1" stop-color="#1669ec"/></linearGradient>
        <linearGradient id="sp-flag" x2="1" y2=".5"><stop stop-color="#0455d4"/><stop offset=".6" stop-color="#248fff"/><stop offset="1" stop-color="#0066e3"/></linearGradient>
        <linearGradient id="sp-base" x2="0" y2="1"><stop stop-color="#0786fa"/><stop offset="1" stop-color="#00309d"/></linearGradient>
        <pattern id="sp-dots" width="21" height="21" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.1" fill="#337fee" opacity=".22"/></pattern>
      </defs>
      <rect x="50" width="610" height="320" fill="url(#sp-dots)"/>
      <circle cx="445" cy="144" r="128" fill="#fff" opacity=".39"/>
      <path d="M0 290 Q110 260 230 164 T440 203 Q576 80 660 123 V320 H0Z" fill="#a0d2ff" opacity=".34"/>
      <path d="M0 302Q135 128 340 210T660 157V320H0Z" fill="#a2d5ff" opacity=".55"/>
      <polygon points="${ridge(0)} 660,330 0,330" fill="url(#sp-slope)"/>
      <g stroke="#f2fbff" stroke-width="1.1" opacity=".46">${grid}</g>
      <polyline points="${ridge(0)}" stroke="#fff" stroke-width="4"/>
      <polyline points="${ridge(0)}" stroke="#057cff" stroke-width="2.2" stroke-dasharray="5 6"/>
      <path d="M120 328Q230 255 340 269C490 285 566 143 665 161V328Z" fill="url(#sp-base)" opacity=".7"/>
      ${Array.from({length:14},(_,i)=>`<path transform="translate(0 ${i*9})" d="M120 328Q230 255 340 269C490 285 566 143 665 161" stroke="#ffffff" opacity=".22"/>`).join("")}
      ${flags}
    </svg>`;
  }
  return {aggregate,practice,open,change};
})();
