"use strict";

// 只排版内置题库的静态文案。输入框、判分、存储均使用原始数据。
const textbookLayout = (() => {
  const cache = new WeakMap();
  const upright = ["arcsin","arctan","sin","cos","tan","ln","exp"];
  const supers = {"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"−","⁺":"+","ˣ":"x","ᵘ":"u"};
  const subs = {"₀":"0","₁":"1","₂":"2","₅":"5","ₓ":"x","ᵧ":"y"};
  const signs = {"-":"−","＜":"<","＞":">","∣":"|"};
  const rel = "=≠∼≈→≤≥<>∈";
  const digit = s => s >= "0" && s <= "9";
  const esc = s => s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  const row = s => `<mrow>${s}</mrow>`;
  const op = s => "()[]|".includes(s) ? `<mo lspace="0" rspace="0">${s}</mo>` : `<mo>${esc(s)}</mo>`;
  const mi = s => `<mi${s==="e" || s==="d" || upright.includes(s) ? ' mathvariant="normal"' : ''}>${esc(s)}</mi>`;
  const mn = s => `<mn>${s}</mn>`;
  const gap = '<mspace width="0.17em"></mspace>';
  const math = (body,display="inline") => `<math display="${display}">${row(body)}</math>`;
  const frac = (a,b) => `<mfrac>${row(a)}${row(b)}</mfrac>`;
  const power = (a,b) => `<msup>${a}${row(b)}</msup>`;
  const script = s => Array.from(s,c=>digit(c)?mn(c):"+−".includes(c)?op(c):mi(c)).join("");

  // 先递归读出完整的括号、绝对值、根式、幂和微分，再按因子、项、等式分层。
  // 分式的左右两侧各取完整乘积；显式乘号分隔独立因子。
  function expression(source) {
    const s = Array.from(source,c=>signs[c]||c).join("").replaceAll(" ","");
    let i=0;
    function takeScripts(map) {
      let out="";
      while (map[s[i]]) out+=map[s[i++]];
      return script(out);
    }
    function atom() {
      const start=i, c=s[i++];
      let html, inside, kind="value";
      if (c==="(" || c==="[" || c==="|") {
        const body=sequence(c);
        const end=s[i++];
        if (!(c==="|" ? end==="|" : end===")" || end==="]")) throw Error("括号未闭合 "+source);
        inside=body.map(t=>t.html).join("");
        html=row(op(c)+inside+op(end));
        if(c==="|" || end!== (c==="("?")":"]") || body.some(t=>t.sign===",")) inside=null;
      } else if (c==="√" || c==="∛") {
        const a=atom(), body=row(a.inside || a.html);
        html=c==="√" ? `<msqrt>${body}</msqrt>` : `<mroot>${body}<mn>3</mn></mroot>`;
      } else if (digit(c)) {
        while (digit(s[i])) i++;
        if (s[i]==="." && digit(s[i+1])) {
          i++; while (digit(s[i])) i++;
        }
        html=mn(s.slice(start,i));
      } else if (c==="½") html=frac(mn("1"),mn("2"));
      else if (c==="∫") {
        const lo=takeScripts(subs), hi=takeScripts(supers);
        if (!!lo!==!!hi) throw Error("缺少积分限 "+source);
        html=lo?`<msubsup>${op(c)}${row(lo)}${row(hi)}</msubsup>`:op(c);
        kind="prefix";
      } else if (s.startsWith("lim",start)) {
        // 原创第 1 题，原文在紧随其后的括号中注明 x → 0。
        i=start+3;
        html=`<munder><mo>lim</mo>${row(mi("x")+op("→")+mn("0"))}</munder>`;
        kind="prefix";
      } else if (c==="∞" || c==="⋯") html=op(c);
      else if (c==="d" && "xyuvt".includes(s[i])) {
        html=row(mi("d")+mi(s[i++])); kind="diff";
      } else {
        const fn=upright.find(f=>s.startsWith(f,start));
        if (fn) { i=start+fn.length; html=mi(fn); kind="fn"; }
        else if (c && /[a-zA-ZΔεηξπφ]/u.test(c)) html=mi(c);
        else throw Error("未识别的符号 "+source+" @"+start);
      }
      while(i<s.length) {
        if (s[i]==="^") {
          i++;
          const exp=atom();
          html=power(html,exp.inside || exp.html);
        } else if (supers[s[i]]) html=power(html,takeScripts(supers));
        else if (subs[s[i]]) html=`<msub>${html}${row(takeScripts(subs))}</msub>`;
        else if (s[i]==="′" || s[i]==="″") html=power(html,op(s[i++]));
        else if (s[i]==="!") html+=op(s[i++]);
        else break;
        inside=null;
      }
      if (kind==="fn" && (s[i]==="(" || s[i]==="[")) html+='<mo>&ApplyFunction;</mo>';
      else if (kind==="fn" && i<s.length) html+=gap;
      return {html,inside,kind};
    }
    function sequence(open) {
      const parts=[];
      let factors=[], numerator=null, grouped=null;
      const product=()=>factors.length===1 && grouped ? grouped : factors.join("");
      function flush() {
        if(!factors.length && !numerator) return;
        if(numerator && !factors.length) throw Error("缺少分母 "+source);
        let html=factors.join("");
        if(numerator) html=frac(numerator,product());
        parts.push({html}); factors=[]; numerator=null;
      }
      while(i<s.length) {
        const c=s[i];
        if (c===")" || c==="]" || (open==="|" && c==="|")) break;
        if (rel.includes(c) || "+−±,·×".includes(c)) {
          flush(); parts.push({sign:c,html:op(c)}); i++; continue;
        }
        if(c==="/") {
          if(!factors.length || numerator) throw Error("分数需要明确分组 "+source);
          numerator=product(); factors=[]; i++; continue;
        }
        const a=atom();
        if(a.kind==="prefix") {
          flush(); parts.push(a);
        } else {
          if(a.kind==="diff" && (factors.length || parts.at(-1)?.kind==="prefix")) {
            // 积分末尾的 dx 不属于被积函数的分母。
            if(numerator && factors.length) flush();
            factors.push(gap);
          }
          if(a.kind==="fn" && factors.length) factors.push(gap);
          grouped=a.inside;
          factors.push(a.html);
        }
      }
      flush();
      return parts;
    }
    const parts=sequence();
    if(i!==s.length) throw Error("多余的括号 "+source);
    return parts;
  }

  // 只在等式或和差的最外层提供断行位置，绝不从分子、根号或指数内部断开。
  function equation(parts,tail="") {
    const runs=[];
    let run="";
    for(const p of parts) {
      if(run && p.sign && (rel.includes(p.sign) || "+−".includes(p.sign)) && !run.endsWith("</mo>") && !run.endsWith("</msubsup>")) {
        runs.push(run); run="";
      }
      run+=p.html;
    }
    runs.push(run);
    const chunks=runs.map((r,i)=>math(r+(tail && i===runs.length-1?`<mtext>${tail}</mtext>`:""),"block"));
    return `<span class="math-line derivation">${chunks.join("")}</span>`;
  }

  // 中文与数学分开扫描。坐标中的逗号、数值小数点留在数学片段内。
  function prose(text,mode="body") {
    let html="",i=0;
    const simple = mode==="option" || mode==="short";
    const isToken = c => c && /[A-Za-z0-9Δεηξπφ∞√∛∫½′″∣⁰¹²³⁴⁵⁶⁷⁹⁺⁻ˣᵘ₀₁₂₅ₓᵧ!^|()[\]+×⋯±·/∈=<>＜＞≤≥∼≈≠→−-]/u.test(c);
    while(i<text.length) {
      if(!isToken(text[i])) { html+=esc(text[i++]); continue; }
      const start=i;
      let depth=0;
      while(i<text.length) {
        const c=text[i];
        if(c==="(" || c==="[") depth++;
        if(c===")" || c==="]") depth--;
        if(!isToken(c) && c!==" " && !(c==="," && depth) && !(c==="." && digit(text[i+1]))) break;
        i++;
      }
      const value=text.slice(start,i).trim();
      if(["A","B","D"].includes(value) && (text[i]==="项" || text[start-1]==="选")) {
        html+=value; continue;
      }
      const parts=expression(value);
      const body=parts.map(p=>p.html).join("");
      const length=value.replaceAll(" ","").length;
      const display=!simple && ((mode==="answer" && value===text.trim()) ||
        length>=15 || value.includes("∫") || value.startsWith("lim") || (value.includes("/") && length>=7)
        || (length>=10 && parts.some(p=>p.sign && rel.includes(p.sign))));
      if(display) {
        const tail="。，；、".includes(text[i]) ? text[i++] : "";
        html+=equation(parts,tail);
      } else html+=math(body,mode==="option"?"block":"inline");
    }
    return html;
  }

  // 已有 MathML 只调整字形、间距和分段表格的列，保留原分子、分母及上下限。
  const ns="http://www.w3.org/1998/Math/MathML";
  function polish(m) {
    for(const id of m.querySelectorAll("mi")) {
      const fn=upright.includes(id.textContent);
      if(fn || ["e","d"].includes(id.textContent)) id.setAttribute("mathvariant","normal");
      if(!fn) continue;
      const base=id.parentElement.localName==="msup" && id.parentElement.firstElementChild===id ? id.parentElement : id;
      const before=base.previousElementSibling, after=base.nextElementSibling;
      if(before && ["mi","mn","msup","msqrt","mfrac"].includes(before.localName))
        base.insertAdjacentHTML("beforebegin",gap);
      if(after && !["(","["].includes(after.textContent) && !upright.includes(after.textContent))
        base.insertAdjacentHTML("afterend",gap);
    }
    for(const tr of m.querySelectorAll("mtr")) {
      const group=tr.querySelector("mtd > mrow");
      const comma=Array.from(group.children).find(c=>c.textContent===",");
      if(!comma) continue;
      const cell=document.createElementNS(ns,"mtd");
      const condition=document.createElementNS(ns,"mrow");
      while(comma.nextSibling) condition.append(comma.nextSibling);
      cell.append(condition); tr.append(cell);
      tr.closest("mtable").setAttribute("columnalign","left left");
    }
    for(const prime of m.querySelectorAll("mo")) {
      if(!["′","″"].includes(prime.textContent)) continue;
      const id=prime.previousElementSibling;
      if(id?.localName!=="mi") continue;
      const sup=document.createElementNS(ns,"msup");
      id.before(sup); sup.append(id,prime);
    }
    // 括号只应随本组内容伸缩，避免 f(x) 的括号被右侧的分段表格撑高。
    for (const group of m.querySelectorAll("mrow")) {
      const stack=[];
      for(const child of [...group.children]) {
        if(child.localName!=="mo") continue;
        if("()[]|".includes(child.textContent)) {
          child.setAttribute("lspace","0"); child.setAttribute("rspace","0");
        }
        if(["(","["].includes(child.textContent)) stack.push(child);
        if([")","]"].includes(child.textContent) && stack.length) {
          const left=stack.pop(), wrapper=document.createElementNS(ns,"mrow");
          left.before(wrapper);
          while(wrapper.nextSibling!==child) wrapper.append(wrapper.nextSibling);
          wrapper.append(child);
        }
      }
    }
    return m;
  }
  function fragment(html) {
    const t=document.createElement("template");
    t.innerHTML=html;
    for(const m of t.content.querySelectorAll("math")) polish(m);
    return t.content;
  }

  // 长题干将完整的原公式移到标题下方。@ 后的数字索引原题中的数学节点。
  const headings={
    22:["下列函数满足拉格朗日中值定理条件的区间是（　）。",0],
    23:["已知下列等式，则 @1（　）。",0],
    27:["求下列曲线的拐点坐标，依次填入横、纵坐标。",0],
    29:["计算下列定积分。",0],
    32:["求下列方程所确定的隐函数 @1 的导数。",0],
    33:["求下列函数的单调区间。",0],
    35:["证明下列方程在区间 @1 内至少有一个实根。",0],
    37:["下列函数在 @1 处是（　）。",0],
    38:["下列函数在 @1 处（　）。",0],
    42:["设 @0 在闭区间 @1 上连续，则下式的值（　）。",2],
    44:["下列函数在区间 [−1,2] 上的最大值为 3，最小值为 −29，又 @1，则（　）。",0],
    46:["下列函数在 @1 处连续，求常数 @2 的值。",0],
    47:["已知下列函数，求 @1______ 。",0],
    48:["求下列椭圆上横坐标与纵坐标相等的点处的切线斜率。",0],
    50:["设 @0 由下列方程确定，则 @2______ 。",1],
    51:["设 @0 的一个原函数为 @1，求下列不定积分。",2],
    54:["已知下列函数，求 @1。",0],
    56:["下列函数在 @1 处可导，求 @2 的值。",0],
    59:["下列函数在 @1 处连续，那么 k 等于（　）。",0],
    60:["若函数 @0 在点 @1 可导，则下列极限等于（　）。",2],
    64:["已知下列等式，则 @1（　）。",0],
    65:["下列曲线有（　）条渐近线。",0],
    66:["计算下列极限。",0],
    67:["下列函数在 @1 处连续，求 @2 的值。",0],
    71:["设 @0 的一个原函数为 @1，求下列不定积分。",2],
    72:["求下列函数的单调减少区间，分别填入两个端点。",0],
    73:["设 @0 由下列方程确定，则 @2______ 。",1],
    "75.1":["已知下列函数，求 @1。",0],
    "75.2":["设函数 @0 由下列方程确定，求 @2。",1],
    80:["已知下列分段函数，则 @1 的值为（　）。",0],
    82:["下列三次曲线在 @1 处取极大值，点 (0,1) 是拐点，则（　）。",0],
    85:["求下列函数的可去间断点。",0],
    86:["已知 @0，求下列极限。",1],
    87:["已知下列函数，则 @1______ 。只填 dx 的系数。",0],
    89:["求下列曲线的渐近线方程，按竖直、水平的顺序填写常数。",0],
    92:["已知下列函数，求 @1。",0],
    94:["求下列曲线在 @1 处的切线方程。",0],
    95:["讨论下列函数在 @1 处的连续性与可导性。",0],
    97:["设函数 @0 在 [0,1] 上满足 @1，试证明下列不等式。",2],
    100:["已知下列分段函数，则 @1（　）。",0],
    102:["下列三次曲线在 @1 处取极大值，点 (0,3) 是拐点，则（　）。",0],
    105:["求下列函数的无穷间断点。",0],
    106:["已知 @0，求下列极限。",1],
    107:["已知下列函数，则 @1______ 。只填 dx 的系数。",0],
    109:["求下列曲线的渐近线方程，按竖直、水平的顺序填写常数。",0],
    112:["已知下列函数，求 @1。",0],
    114:["求下列曲线在 @1 处的切线方程。",0],
    115:["若下列函数处处可导，试确定 @1 的值。",0],
    117:["设函数 @0 在 @1 上连续，在 @2 内可导，且 @3。证明存在 @4，使得下式成立。",5]
  };

  function question(q) {
    const stem=fragment(q.prompt), nodes=[...stem.querySelectorAll("math")];
    const ref=q.part ? q.number+"."+q.part : q.number;
    const heading=headings[ref] || headings[q.number];
    if(heading) {
      const [title,index]=heading;
      const prompt=title.split("@").map((p,j)=>j ? nodes[Number(p[0])].outerHTML+prose(p.slice(1),"short") : prose(p,"short")).join("");
      nodes[index].setAttribute("display","block");
      return {prompt,formula:nodes[index].outerHTML};
    }
    const prompt=Array.from(stem.childNodes,el=>el.nodeType===3 ?
      prose(el.textContent.replaceAll(".", "。").replaceAll(",直线","，直线"),"short") :
      el.querySelector("math").outerHTML).join("");
    const formulas=[...fragment(q.formula || "").querySelectorAll("math")];
    if(q.number===52 || q.number===68) {
      const group=formulas[0].firstElementChild;
      const comma=Array.from(group.children).find(c=>c.textContent===",");
      const extra=document.createElementNS(ns,"math");
      extra.setAttribute("display","block");
      const body=document.createElementNS(ns,"mrow");
      while(comma.nextSibling) body.append(comma.nextSibling);
      comma.remove(); extra.append(body); formulas.push(extra);
    }
    return {prompt,formula:formulas.map(m=>m.outerHTML).join("")};
  }

  // 标题逐题对应原解析的步骤，不参与判分。
  const titles = {
    "1": ["判断类型","分别替换","约去公因子"],
    "2": ["写出条件","分子有理化","约分后取极限"],
    "3": ["两边求导","解出导数","代入切点"],
    "4": ["使用乘积法则","使用链式法则","代入指定点"],
    "5": ["核对条件","计算平均变化率","解中值方程"],
    "6": ["求驻点","判断导数符号","求极小值"],
    "7": ["选择新变量","计算积分","换回原变量"],
    "8": ["确定分部积分的两项","代入公式","合并同类项"],
    "9": ["引入变上限函数","分别求导","计算导数值"],
    "10": ["确定交点","比较曲线高度","代入上下限"],
    "11": ["分子有理化","约去公因子","代入求极限"],
    "12": ["求切线斜率","求切点纵坐标","确定截距"],
    "13": ["选取分部积分的两项","代入并化简","求导检查"],
    "14": ["换元并确定积分限","计算新积分","代入上下限"],
    "15": ["构造连续函数","证明根存在","证明根唯一"],
    "16": ["核对定理条件","引入中值","比较分母大小"],
    "b1-1-1": ["A项","B项","C项","D项"],
    "b1-1-2": ["代入间断点","分解并约分","分别考察左右极限","判断间断类型"],
    "b1-1-3": ["拆开乘积","求一阶导数","求二阶导数","代入原点"],
    "b1-1-4": ["写出差商","展开立方","求右导数","求左导数"],
    "b1-1-5": ["引入变上限函数","找到内层函数","求外层导数","使用链式法则"],
    "b1-1-6": ["确认原函数","逐项求导","分别积分","加上积分常数"],
    "b1-1-7": ["比较最高次项","同除最高次幂","判断各项极限","计算比值"],
    "b1-1-8": ["回顾基本极限","代入指数变量","拆出常数因子","确定参数"],
    "b1-1-9": ["求二阶导数","找候选点","检查凹凸性变化","求拐点纵坐标"],
    "b1-1-10": ["求导并分解","确定区间端点","比较导数符号","写出递减区间"],
    "b1-1-13.1": ["判断极限类型","乘以共轭式","拆分乘积","利用正弦基本极限"],
    "b1-1-13.2": ["设定新变量","两边取对数","凑出基本极限","求对数的极限","还原指数"],
    "b1-1-13.3": ["检查未定式","使用洛必达法则","用半角公式化简","配出基本极限","计算结果"],
    "b1-1-13.4": ["判断右侧定义域","拆分比值","合并两个对数","求正切之比","取极限"],
    "b1-1-14": ["确定对应点","区分自变量与因变量","使用乘积法则","解出导数","代入已知点"],
    "b1-1-15": ["确定切点","求切线斜率","写切线方程","求法线斜率","写法线方程"],
    "b1-1-16.1": ["选择换元方式","替换分母和微分","按幂函数积分","代回根式"],
    "b1-1-16.2": ["对内层求微分","整体换元","计算原函数","换回原变量"],
    "b1-1-16.3": ["写分部积分公式","分别求微分和原函数","代入公式","继续积分并合并"],
    "b1-1-16.4": ["换元并改上下限","化简被积函数","做多项式除法","逐项积分","代入上下限"],
    "b1-1-16.5": ["选择分部积分的两项","代入公式","计算边界项","计算剩余积分","合并两项"],
    "b1-1-17": ["求导并分解","求驻点","判断导数符号","计算极大值","计算极小值"],
    "b1-1-18.1": ["求左端点","确定右边界","比较上下边界","计算面积"],
    "b1-1-18.2": ["确定积分区间","求截面半径","写圆盘面积","计算体积"],
    "b1-2-21": ["区分增量与微分","构造比值","利用可微条件"],
    "b1-2-22": ["核对定理条件","排除含零区间","验证剩余选项"],
    "b1-2-23": ["两边求导","对指数项求导","合并结果"],
    "b1-2-24": ["写出原函数","验证求导结果","检查积分常数","区分导数和微分"],
    "b1-2-25": ["化简分子","化简分母","计算比值"],
    "b1-2-26": ["求导","判断单调性","比较函数值"],
    "b1-2-27": ["求二阶导数","找变号点","求纵坐标"],
    "b1-2-28": ["求导","计算导数值","乘以自变量增量"],
    "b1-2-29": ["记被积函数","检查奇偶性","利用对称区间"],
    "b1-2-30": ["先算积分","代回原式","利用导数定义"],
    "b1-2-31.1": ["分解分子","分解分母","约分并代入"],
    "b1-2-31.2": ["取对数","拆成两个因子","处理对数与变量的乘积","还原指数"],
    "b1-2-31.3": ["拆出两个基本极限","证明正切等价式","计算常数因子"],
    "b1-2-31.4": ["判断极限类型","对分子求导","对分母求导","约分并取极限"],
    "b1-2-32": ["对隐函数求导","检查指数项的符号","解出导数"],
    "b1-2-33": ["求导并分解","求驻点","判断符号","确定单调区间"],
    "b1-2-35": ["构造辅助函数","检查连续性和左端点","计算右端点","应用零点定理"],
    "b1-2-36.1": ["求积分区间","写出高度","计算面积"],
    "b1-2-36.2": ["确定纵坐标范围","求圆环面积","积分求体积"],
    "b1-3-37": ["检查定义域","分解并约分","判断极限"],
    "b1-3-38": ["检查连续性","写出差商","求差商极限","判断可导性"],
    "b1-3-39": ["写出差商","右侧趋近","左侧趋近"],
    "b1-3-40": ["检查第一项","比较符号","验证其余两项"],
    "b1-3-41": ["求一阶导数","再次求导","代入原点"],
    "b1-3-42": ["比较积分区间","更换积分变量","两项相减"],
    "b1-3-43": ["求导","逐项积分","合并积分常数"],
    "b1-3-44": ["求导并判断符号","确定最大值","比较端点","反求参数"],
    "b1-3-45": ["化简分子","化简分母","取极限"],
    "b1-3-46": ["计算分界点函数值","求左右极限","用连续条件定参"],
    "b1-3-47": ["识别内层函数","使用链式法则","代入指定点"],
    "b1-3-48": ["求两个切点","隐函数求导","计算斜率"],
    "b1-3-49": ["判断分子奇偶性","检查分母","利用区间对称性"],
    "b1-3-50": ["求对应的纵坐标","两边求导","代入并解出导数"],
    "b1-3-51": ["由原函数求导","换元积分","代回并化简"],
    "b1-3-52": ["拆出首个因子","使用乘积法则","识别阶乘"],
    "b1-3-53.1": ["分母有理化","应用平方差公式","约分并取极限"],
    "b1-3-53.2": ["化简分母","使用洛必达法则","代入基本极限"],
    "b1-3-53.3": ["判断极限类型","对两个积分求导","约分并取极限"],
    "b1-3-54.1": ["拆分复合函数","分层求导","相乘后写出微分"],
    "b1-3-54.2": ["两边取对数","求导","解出原函数的导数"],
    "b1-3-55.1": ["换元求微分","按幂函数积分","还原变量"],
    "b1-3-56": ["利用连续性","求右导数","求左导数","解出参数"],
    "b1-3-57.1": ["确定交点","写出高度","计算面积"],
    "b1-3-57.2": ["确定积分上下限","求圆盘面积","利用对称性","代入端点"],
    "b1-3-57.3": ["确定纵坐标范围","求圆盘半径","计算体积"],
    "b1-4-59": ["分子有理化","约去公因子","用连续条件定参"],
    "b1-4-60": ["对齐自变量增量","提取系数","引用导数定义"],
    "b1-4-61": ["比较三次幂","用正切恒等式化简","确定同阶条件"],
    "b1-4-62": ["曲线在横轴上方","曲线在横轴下方","用绝对值统一表示"],
    "b1-4-63": ["核对定理条件","计算割线斜率","求中值"],
    "b1-4-64": ["两边求导","对指数项求导","合并结果"],
    "b1-4-65": ["找竖直渐近线","做多项式除法","找斜渐近线","统计条数"],
    "b1-4-66": ["估计分子","估计比值","使用夹逼定理"],
    "b1-4-67": ["分界点取值","化简右侧表达式","利用连续条件"],
    "b1-4-68": ["求出函数表达式","计算内层函数值","代入外层函数"],
    "b1-4-69": ["分别对参数求导","计算导数之比","检查特殊端点"],
    "b1-4-70": ["判断幂函数奇偶性","判断正弦项奇偶性","使用区间对称性"],
    "b1-4-71": ["写出原函数","使用链式法则","利用求导与积分的关系"],
    "b1-4-72": ["对变上限积分求导","令导数为负","求解区间"],
    "b1-4-73": ["计算对应函数值","两边求导","代入并求解"],
    "b1-4-74.1": ["分解分母","分子有理化","约分求极限"],
    "b1-4-74.2": ["判断极限类型","第一次求导","第二次求导","约分并取极限"],
    "b1-4-74.3": ["检查两个极限","求分子和分母的导数","凑出正弦基本极限"],
    "b1-4-75.1": ["使用乘积法则","提取公因式","再次求导"],
    "b1-4-75.2": ["对乘积求导","对指数项求导","展开并合并","解出导数"],
    "b1-4-76.1": ["选取新变量","计算指数积分","代回原变量"],
    "b1-4-76.2": ["记根式并求导","化简对数的导数","使用分部积分","识别剩余积分"],
    "b1-4-76.3": ["换元并调整积分限","化简被积函数","求原函数并代入","计算两端之差"],
    "b1-4-77": ["构造辅助函数","证明存在性","判断单调性","得出唯一性"],
    "b1-4-78.1": ["求交点","确定上下边界","写出积分","代入上下限"],
    "b1-5-79": ["检查前两项","判断第三项","核对对数项"],
    "b1-5-80": ["求左极限","求右极限","比较单侧极限"],
    "b1-5-81": ["假设可导","考察函数增量","利用矛盾得出结论"],
    "b1-5-82": ["利用已知点","利用拐点条件","利用极大值条件"],
    "b1-5-83": ["识别被积函数","写出求导法则","代入上限"],
    "b1-5-84": ["对复合函数求导","换元积分","换回原变量"],
    "b1-5-85": ["寻找分母零点","考察零点附近","处理另一处间断","判断可去性"],
    "b1-5-86": ["替换增量","配出差商","代入导数值"],
    "b1-5-87": ["对数拆成差","分别求导","代入并求微分"],
    "b1-5-88": ["求一阶导数","求二阶导数","判断凹凸性"],
    "b1-5-89": ["确定竖直渐近线","分项取极限","确定水平渐近线"],
    "b1-5-90": ["判断分子奇偶性","检查分母","利用对称区间"],
    "b1-5-91.1": ["乘以共轭式","整理分式","提取最高次项","求极限"],
    "b1-5-91.2": ["化简分母","使用洛必达法则","代入基本极限"],
    "b1-5-92.1": ["求指数项的导数","用幂函数求导","合并并写微分"],
    "b1-5-92.2": ["拆成三个因子","使用乘积法则","通分","展开并合并"],
    "b1-5-93.2": ["根号内提取公因式","利用偶函数对称性","换元并调整积分限","代入求值"],
    "b1-5-94": ["求切点","分别对参数求导","求切线斜率","写出点斜式"],
    "b1-5-95": ["计算分界点函数值","检查连续性","求左导数","求右导数"],
    "b1-5-96": ["表示价格和销量","建立净收入函数","展开合并","配方求最大值"],
    "b1-5-97": ["核对定理条件","建立中值等式","证明导数递增","比较两端的导数"],
    "b1-5-98.1": ["确定积分区间","确定高度","积分求面积"],
    "b1-5-98.2": ["确定积分区间","计算截面积","积分求体积"],
    "b1-6-99": ["判断第一项","考察余弦项","排除其余选项"],
    "b1-6-100": ["求左极限","求右极限","比较单侧极限"],
    "b1-6-101": ["写出可微条件","两边除以增量","求差商极限"],
    "b1-6-102": ["代入已知点","利用拐点条件","利用极大值条件"],
    "b1-6-103": ["判断极限类型","对分子和分母求导","约分并取极限"],
    "b1-6-104": ["求复合函数的导数","换元积分","换回原变量"],
    "b1-6-105": ["求分母零点","考察零点附近","排除可去间断点"],
    "b1-6-106": ["替换增量","配出差商","利用导数定义"],
    "b1-6-107": ["拆分对数","使用链式法则","代入求微分"],
    "b1-6-108": ["确定定义域","使用乘积法则","判断二阶导数符号"],
    "b1-6-109": ["确定竖直渐近线","拆分并求极限","确定水平渐近线"],
    "b1-6-110": ["检查函数定义","判断奇偶性","利用对称区间"],
    "b1-6-111.1": ["提取公分母","计算等差数列之和","化简并取极限"],
    "b1-6-111.2": ["化简分子","约去公因子","使用平方差公式","代入求极限"],
    "b1-6-112.1": ["求指数项的导数","对幂函数求导","合并并写微分"],
    "b1-6-112.2": ["分解成三个因子","使用乘积法则","通分","展开并合并"],
    "b1-6-113.1": ["确定分部积分的两项","代入公式","拆分剩余的分式","代回并合并"],
    "b1-6-113.2": ["换元并改上下限","化简被积函数","代入上下限"],
    "b1-6-114": ["计算切点","对参数求导","求切线斜率","写出点斜式"],
    "b1-6-115": ["用连续条件定参","求左导数","求右导数","令两侧导数相等"],
    "b1-6-117": ["改写目标等式","构造辅助函数","核对罗尔定理条件","得出结论"],
    "b1-6-118.1": ["确定积分区间","写出竖条高度","计算面积"],
    "b1-6-118.2": ["确定圆盘半径","求圆盘面积","积分求体积"]
  };

  function layout(q) {
    if(q.pending) return;
    if(cache.has(q)) return cache.get(q);
    const same={"b1-3-55.2":"b1-2-34.2","b1-3-55.3":"b1-2-34.5","b1-4-58":"b1-2-20","b1-5-93.1":"b1-2-34.2"};
    const sample=mathSamples[same[q.id] || q.id];
    const view=sample || {
      ...question(q),
      options:q.options?.map(s=>s.includes("<math") ? fragment(s).querySelector("math").outerHTML : prose(s,"option")),
      hint:prose(q.hint),
      result:q.result && prose(q.result,"answer"),
      steps:q.steps.map((s,i)=>{
        if(q.id===1) s=s.replace("（x → 0）","");
        const title=titles[q.id]?.[i];
        if(!title) return prose(s);
        if(s.startsWith(title+"。")) s=s.slice(title.length+1);
        if(q.id==="b1-1-1") s=s.slice("A 项。".length);
        return "<strong>"+title+"</strong>"+prose(s);
      }),
      verification:q.verification && prose(q.verification),
      note:prose(q.note),
      labels:q.blanks?.map(b=>prose(b.label,"short")),
      answers:q.blanks?.map(b=>prose(String(b.answer),"short"))
    };
    cache.set(q,view);
    return view;
  }
  // 仅给内置教学数据中显式标记的公式使用，与原题的分词逻辑一致。
  layout.inline = source => math(expression(source).map(part=>part.html).join(""));
  return layout;
})();
