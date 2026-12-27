"use strict";

const guide = (() => {
  // 每个引导步骤独立计数。旧版只记错误数，不能据此推断首答或完成情况。
  const storageKey = id => "gaoshutong.guide.v2."+id;
  const memory = new Map();
  const count = n=>Number.isSafeInteger(n)&&n>0?n:0;
  function read(id) {
    let saved,old;
    try {
      saved=JSON.parse(localStorage.getItem(storageKey(id)));
      if(!saved) old=JSON.parse(localStorage.getItem("gaoshutong.guide.v1."+id));
    } catch { $("#warning").hidden=false; }
    return Object.fromEntries(guideLessons[id].map(({id:key})=>{
      const row=memory.get(id)?.[key]??saved?.[key];
      return [key,{
        first:typeof row?.first==="boolean"?row.first:null,
        errors:count(row?.errors??old?.[key]), hints:count(row?.hints),
        done:!!row?.done, attempts:count(row?.attempts), updated:count(row?.updated)
      }];
    }));
  }
  function record(id,key,correct) {
    const rows=read(id),row=rows[key];
    row.updated=Date.now();
    if(correct===undefined) row.hints++;
    else {
      row.first??=correct;
      row.attempts++;
      if(correct) row.done=true;
      else row.errors++;
    }
    session.guide.rows=rows;
    try { localStorage.setItem(storageKey(id),JSON.stringify(rows)); memory.delete(id); }
    catch { memory.set(id,rows); $("#warning").hidden=false; }
  }
  function totals(rows) {
    const values=Object.values(rows);
    return {
      first:values.filter(r=>r.first===true).length,
      tried:values.filter(r=>r.first!==null).length,
      errors:values.reduce((sum,r)=>sum+r.errors,0),
      hints:values.reduce((sum,r)=>sum+r.hints,0),
      completed:values.filter(r=>r.done).length,
      size:values.length
    };
  }
  function statsPanel() {
    const groups=sprint.aggregate(paperIndex,state.history);
    const lessons=groups.map(t=>({t,items:t.questions.filter(q=>guideLessons[q.id]).map(q=>totals(read(q.id)))})).filter(g=>g.items.length);
    const all=lessons.flatMap(g=>g.items);
    const sum=k=>all.reduce((n,r)=>n+r[k],0);
    const done=list=>list.filter(r=>r.completed===r.size).length;
    return `<section class="sheet gd-stats"><h3>引导学习</h3>
      <p>完成 ${done(all)} / ${all.length} 道引导，已通过 ${sum("completed")} / ${sum("size")} 步</p>
      <div class="reports">
        <section><b>步骤首答正确率</b><strong>${sum("tried")?Math.round(100*sum("first")/sum("tried"))+"%":"—"}</strong>已答 ${sum("tried")} 步，首答正确 ${sum("first")} 步</section>
        <section><b>使用提示</b><strong>${sum("hints")} 次</strong>选错 ${sum("errors")} 次</section>
      </div>
      ${lessons.map(({t,items})=>`<a class="row" href="#sprint/${t.key}"><span>${t.name}</span><span>${done(items)} / ${items.length} 题</span>${icon("right")}</a>`).join("")}
      <p class="fine">按本浏览器记录统计。每步首次选择决定首答结果，重试不会覆盖。答对即通过该步，全部步骤通过即完成本题。提示按展开次数统计。旧版仅保留已知错次。引导数据不计入独立练习。</p></section>`;
  }
  function modes(q) {
    if(!guideLessons[q.id]) return "";
    const on=session.guiding;
    return `<div class="gd-modes" role="group" aria-label="学习模式">
      <button data-guide="solo" aria-pressed="${!on}">${icon("target")}独立练习</button>
      <button data-guide="learn" aria-pressed="${on}">${icon("cap")}引导学习</button>
    </div>`;
  }

  function complete(q,steps,g) {
    const info=totals(g.rows);
    const trouble=steps.map((s,i)=>g.rows[s.id].errors ?
      `<button data-guide="review" data-index="${i}"><span>第 ${i+1} 步 · ${s.title}</span>
       <span>答错 ${g.rows[s.id].errors} 次 ${icon("right")}</span></button>`:"").join("");
    return `<section class="gd-body gd-finish" tabindex="-1">
      <div class="gd-done">${icon("check")}已完成 ${steps.length} 步引导</div>
      <h3>现在，试试自己做一遍</h3>
      <p>引导学习不计入独立作答成绩。重新作答会清空本题当前输入。</p>
      <div class="gd-cta"><button data-guide="retry" class="primary">重新独立作答 ${icon("arrow")}</button>
      <button data-guide="restart" class="link">再学一遍</button></div>
      <div class="gd-totals">首答正确 ${info.first} / ${info.tried} 步　·　使用提示 ${info.hints} 次</div>
      ${trouble?`<div class="gd-review"><h4>易错步骤 · 本机累计</h4>${trouble}</div>`:""}
      ${solution(q,viewFor(q),false)}
      <details class="gd-log"><summary>每步学习记录</summary>
        ${steps.map((s,i)=>{
          const row=g.rows[s.id];
          return `<div><b>${i+1}. ${s.title}</b><span>${row.done?"已通过":"待完成"}</span>
            <small>${row.first===null?"暂无首答":row.first?"首答正确":"首答有误"}　·　错 ${row.errors} 次　·　提示 ${row.hints} 次</small></div>`;
        }).join("")}
      </details>
    </section>`;
  }

  function body(q) {
    const steps=guideLessons[q.id],g=session.guide;
    if(g.index===steps.length) return complete(q,steps,g);
    const s=steps[g.index], chosen=s.options[g.pick], ok=!!chosen?.correct;
    const count=g.rows[s.id].errors||0;
    const help=(id,name,symbol,value)=>`<button class="link" data-guide="${id}" aria-expanded="${g.help===id}" aria-controls="gd-help">
       ${icon(symbol)}${g.help===id?"收起"+name:value}</button>`;
    return `<section class="gd-body" tabindex="-1" aria-label="引导学习">
      ${q.id==="b1-2-24"?`<details class="gd-original"><summary>查看原题四个等式</summary>${(viewFor(q)?.options??q.options).map((o,i)=>`<div>${letters[i]}　${o}</div>`).join("")}</details>`:""}
      <div class="gd-status"><span>第 ${g.index+1} / ${steps.length} 步</span>${s.title}
        ${count?`<small>本步累计错 ${count} 次</small>`:""}</div>
      <div class="gd-track" aria-hidden="true">${steps.map((_,i)=>`<i class="${i<g.index||(i===g.index&&ok)?"past":i===g.index?"now":""}"></i>`).join("")}</div>
      <h3 id="gd-ask">${s.ask}</h3>${s.diagram||""}
      <div class="gd-choices" role="group" aria-labelledby="gd-ask">
        ${s.options.map((o,i)=>`<button data-guide="choose" data-index="${i}" aria-pressed="${i===g.pick}"
          class="${i!==g.pick?"":ok?"gd-yes":"gd-no"}" ${ok?"disabled":""}>
          <b>${letters[i]}</b><span>${o.label}</span>${i===g.pick?icon(ok?"check":"close"):""}</button>`).join("")}
      </div>
      <div class="gd-tools">${help("hint","提示","bulb","获取提示")}${help("formula","公式","book","相关公式")}</div>
      <div id="gd-help" ${g.help?"":"hidden"}>${g.help==="hint"?s.hint:g.help==="formula"?s.formula:""}</div>
      <div id="gd-response" role="status" tabindex="-1">
        ${chosen?`<div class="gd-reply ${ok?"gd-good":"gd-try"}">
          <strong>${icon(ok?"check":"bulb")}${ok?"答对了":"再想一想"}</strong>
          <div>${chosen.why}</div>
          ${ok?"":"<small>可以直接改选，再试一次。</small>"}</div>`:""}
      </div>
      <div class="gd-bottom">
        <button class="back" data-guide="prev" ${g.index?"":"disabled"}>${icon("back")}上一步</button>
        ${ok?`<button class="primary" data-guide="next">${g.index===steps.length-1?"完成引导":"下一步"}${icon("arrow")}</button>`:
         chosen?'<button class="gd-again" data-guide="again">再试一次</button>':'<small>选择后即可查看反馈</small>'}
      </div>
    </section>`;
  }

  function act(button) {
    const q=current(),steps=guideLessons[q.id],action=button.dataset.guide;
    const index=Number(button.dataset.index);
    if(!steps) return;
    if(action==="solo" || action==="learn") {
      if(session.guiding===(action==="learn")) return;
      session.guiding=action==="learn";
      session.guide ??= {index:0,pick:null,help:null,rows:read(q.id)};
      renderQuestion();
      $('.gd-modes [aria-pressed="true"]').focus({preventScroll:true});
      return;
    }
    if(!session.guiding) return;
    const g=session.guide,step=steps[g.index];
    const move=i=>Object.assign(g,{index:i,pick:null,help:null});
    let focus=".gd-body";
    if(action==="retry") {
      // 已提交过的独立作答仍保留在历史中。当前这轮的汇总只保留重做后的结果。
      if(session.graded) {
        if(subjective(q)) session.reviews[session.rating]--;
        else if(isCorrect(q)) session.score--;
      }
      resetResponse();
      renderQuestion();
      $(".gd-modes button").focus({preventScroll:true});
      return;
    }
    if(action==="restart") move(0);
    else if(action==="review" && steps[index] && !step) move(index);
    else if(!step) return;
    else if(action==="choose") {
      if(step.options[g.pick]?.correct || !step.options[index] || g.pick===index) return;
      g.pick=index;
      record(q.id,step.id,step.options[index].correct);
      focus="#gd-response";
    } else if(action==="next" && step.options[g.pick]?.correct) move(g.index+1);
    else if(action==="prev" && g.index>0) move(g.index-1);
    else if(action==="again") { g.pick=null; focus=".gd-choices button"; }
    else if(action==="hint" || action==="formula") {
      g.help=g.help===action?null:action;
      if(g.help==="hint") record(q.id,step.id);
      focus=`[data-guide="${action}"]`;
    } else return;

    const expanded=$(".gd-original")?.open;
    $(".gd-body").outerHTML=body(q);
    if(expanded && $(".gd-original")) $(".gd-original").open=true;
    $(focus).focus({preventScroll:true});
    const target=focus==="#gd-response"?$(".gd-bottom"):focus===".gd-body"?$(".gd-status")||$(".gd-done"):
      g.help && action!=="again"?$("#gd-help"):$(focus);
    target.scrollIntoView({block:"nearest"});
  }
  return {modes,body,act,statsPanel};
})();
