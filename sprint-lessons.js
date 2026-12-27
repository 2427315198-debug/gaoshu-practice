"use strict";

// 以章节和题库知识点为键。讲解与练习记录解耦，不依赖排行名次。
const sprintLessons = (() => {
  const row = s => `<mrow>${s}</mrow>`;
  const id = s => `<mi>${s}</mi>`;
  const n = s => `<mn>${s}</mn>`;
  const op = s => `<mo>${s}</mo>`;
  const normal = s => `<mi mathvariant="normal">${s}</mi>`;
  const math = s => `<math display="inline">${row(s)}</math>`;
  const line = s => `<span class="sp-math"><math display="block">${row(s)}</math></span>`;
  const pow = (base,r) => `<msup>${base}${row(r)}</msup>`;
  const frac = (a,b) => `<mfrac>${row(a)}${row(b)}</mfrac>`;
  const par = a => row(op("(")+a+op(")"));
  const [x,a,b,f,g,F,u,v,C,S]=Array.from("xabfgFuvCS",id);
  const [zero,one,two,three,four,six,eight]=[0,1,2,3,4,6,8].map(n);
  const [eq,plus,minus,times,ne,arrow]=Array.from("=+−·≠→",op);
  const gap='<mspace width="0.18em"></mspace>';
  const square=s=>pow(s,two),prime=s=>pow(s,op("′"));
  const fn=(s,z=x)=>s+par(z), log=normal("ln")+gap+x;
  const dx=normal("d")+x,du=normal("d")+u,dv=normal("d")+v;
  const integral=(s,d=dx)=>op("∫")+s+gap+d;
  const bounded=(s,l,h)=>`<msubsup>${op("∫")}${row(l)}${row(h)}</msubsup>`+s+gap+dx;
  const limit=(t,s)=>`<munder><mo>lim</mo>${row(x+arrow+t)}</munder>`+s;
  const at=(s,l,h)=>`<msubsup>${row(op("[")+s+op("]"))}${row(l)}${row(h)}</msubsup>`;
  const sin=normal("sin")+gap+x,cos=normal("cos")+gap+x;
  const X=square(x),cube=pow(x,three);
  const P=two+cube+plus+three+X,dP=six+X+plus+six+x;
  const half=frac(X,two);
  const delta=k=>par(x+minus+k);
  const term=frac(x+plus+one,x+minus+two);
  // 图中横轴每单位 100，纵轴每单位 40。贝塞尔曲线为 y=x² 的精确参数化。
  const areaPlot=`<svg class="sp-plot" viewBox="0 0 340 222" role="img" aria-label="抛物线与横轴和直线 x 等于 2 围成的区域，用竖条示意面积">
    <defs><linearGradient id="area-color" x2="0" y2="1"><stop stop-color="#7cbcff"/><stop offset="1" stop-color="#e3f2ff"/></linearGradient></defs>
    <path d="M42 30H242M42 150H142V190" fill="none" stroke="#a5bdda" stroke-dasharray="4 4"/>
    <path d="M42 190Q142 190 242 30V190Z" fill="url(#area-color)"/>
    <path d="M192 100V190" stroke="#187bee" stroke-width="9" opacity=".65"/>
    <path d="M18 190H305l-7 -4m7 4-7 4M42 206V10l-4 7m4 -7 4 7" fill="none" stroke="#536981" stroke-width="1.4"/>
    <path d="M42 190Q147 190 252 13.6" fill="none" stroke="#006ee9" stroke-width="2.6"/>
    <path d="M242 30V190" stroke="#1454bc" stroke-width="2.5"/>
    <path d="M151 108L192 133" fill="none" stroke="#066add"/>
    <text x="24" y="207">0</text><text x="137" y="209">1</text><text x="237" y="209">2</text>
    <text x="23" y="155">1</text><text x="23" y="35">4</text>
    <text x="315" y="195">𝑥</text><text x="24" y="16">𝑦</text>
    <text x="155" y="59">𝑦 = 𝑥²</text><text x="252" y="96">𝑥 = 2</text>
    <text class="sp-label" x="68" y="105">竖条高为 𝑥²</text>
  </svg>`;
  return {
    "1/三角、对数与高阶消去":{
      intro:`两个量都趋于零时，直接相除常得到 ${math(frac(zero,zero))} 型。先看分子是否有相减。两个很接近的量相减后，剩下的部分可能比原来小得多。`,
      formulas:`当 ${math(x+arrow+zero)} 时，下面每对量的比值都趋于 1。三角函数使用弧度。`
        +line(sin+op("∼")+x+op(",")+gap+normal("ln")+par(one+plus+x)+op("∼")+x)
        +line(one+minus+cos+op("∼")+frac(X,two)),
      method:"用第 13（3）题练习相减后的极限",
      steps:[
        ["先检查能否直接代入",`分子和分母都趋于零。若直接把 ${math(sin)} 换成 ${math(x)}，会把关键的差抹掉。`+line(limit(zero,frac(x+minus+sin,cube)))],
        ["用洛必达法则分别求导",`分子、分母在零附近可导，且 ${math(x+ne+zero)} 时分母导数不为零。分子导数为 ${math(one+minus+cos)}，分母导数为 ${math(three+X)}。考察导数之比的极限。`+line(limit(zero,frac(one+minus+cos,three+X)))],
        ["用等价无穷小化简",`现在分子是一个整体，可以用上面的余弦公式替换。约去 ${math(X)}，导数之比的极限存在，原极限也等于它。`+line(limit(zero,frac(frac(X,two),three+X))+eq+frac(one,six))]
      ],
      note:"等价替换常用于乘除。遇到加减，先判断最低次项会不会抵消。遇到对数，还要检查真数为正。"
    },
    "6/平面图形面积":{
      intro:"把图形切成很多很窄的竖条。每一条的高等于上边界减下边界。把所有小条的面积加起来，取极限，就得到定积分。",
      formulas:`在区间 ${math(op("[")+a+op(",")+b+op("]"))} 上，若连续曲线 ${math(fn(f))} 始终在 ${math(fn(g))} 上方或与它重合，则`
        +line(S+eq+bounded(par(fn(f)+minus+fn(g)),a,b))
        +`若上下位置会交换，可在交点分段，也可以写成`
        +line(S+eq+bounded(op("|")+fn(f)+minus+fn(g)+op("|"),a,b)),
      method:"用第 18（1）题练习竖切法",
      steps:[
        ["找左右边界",`抛物线 ${math(id("y")+eq+X)} 与横轴相交时，${math(X+eq+zero)}，所以左端为 ${math(x+eq+zero)}。题设给出右端为 ${math(x+eq+two)}。`],
        ["用上边界减下边界",`在这段区间内，抛物线始终不低于横轴。小条的高为 ${math(X+minus+zero+eq+X)}，于是`+line(S+eq+bounded(X,zero,two))+areaPlot],
        ["先求原函数，再代入端点",`把幂次加一再除以新的幂次，得到 ${math(frac(cube,three))}。上限值减去下限值。`+line(S+eq+at(frac(cube,three),zero,two)+eq+frac(eight,three)+minus+zero+eq+frac(eight,three))]
      ],
      note:"面积不能为负。曲线穿过横轴时，直接对函数积分可能让正负两部分抵消。先画草图，标出每一段谁在上方。"
    },
    "1/间断点定位与分类":{
      intro:"想象沿着曲线从左边和右边走向同一点。先看两边分别靠近什么值，再看函数在该点有没有定义、定义值是否与极限相等。",
      formulas:`在点 ${math(a)} 处连续，要求函数值存在，且左右极限都等于它。`
        +line(limit(pow(a,minus),fn(f))+eq+fn(f,a))
        +line(limit(pow(a,plus),fn(f))+eq+fn(f,a))
        +"左右极限相等且有限，但函数值缺失或不等于极限，是可去间断。两个有限极限不同，是跳跃间断。至少一侧没有有限极限，属于第二类间断。",
      method:"用第 37 题判断可去间断",
      steps:[
        ["先保留原定义域的限制",`在 ${math(x+eq+one)} 处，分子、分母都为零，原函数没有定义。`+line(fn(f)+eq+frac(X+minus+one,X+minus+three+x+plus+two))],
        ["分解因式并约分",`只在 ${math(x+ne+one)} 且 ${math(x+ne+two)} 时，才可以这样改写。`+line(frac(delta(one)+par(x+plus+one),delta(one)+delta(two))+eq+term)],
        ["比较极限和原函数值",`化简后的分式在 1 附近分母不为零，左右两侧趋于同一个值。`+line(limit(one,term)+eq+frac(one+plus+one,one+minus+two)+eq+minus+two)+`原函数在这里缺了一个点。补上 ${math(fn(f,one)+eq+minus+two)} 后就连续了，所以这是可去间断点。`]
      ],
      note:`约分能帮你求极限，但不会自动补上原函数的定义。若考查 ${math(x+eq+two)}，分母约分后仍趋于零，要重新看左右极限。`
    },
    "4/求导、微分与不定积分互逆":{
      intro:`求导得到变化率，微分还要乘上 ${math(dx)}。不定积分要找的是所有满足条件的原函数。因为常数的导数为零，积分结果通常要加一个任意常数。`,
      formulas:`若 ${math(fn(prime(F))+eq+fn(f))}，则`
        +line(integral(fn(f))+eq+fn(F)+plus+C)
        +line(normal("d")+fn(F)+eq+fn(f)+gap+dx)
        +line(frac(normal("d"),dx)+integral(fn(f))+eq+fn(f)),
      method:"用第 6 题辨认运算顺序",
      steps:[
        ["看清积分号里是谁",`已知 ${math(fn(f)+eq+P)}，题目要对它的导函数积分。先把导数算出来。`+line(fn(prime(f))+eq+dP)],
        ["把两项分别积回去",`第一项的幂次从 2 变成 3，系数除以 3。第二项的幂次从 1 变成 2，系数除以 2。`+line(integral(par(dP)))+line(eq+frac(six+cube,three)+plus+frac(six+X,two)+plus+C)],
        ["合并常数，求导检查",`整理后恰好是原来的多项式加上任意常数。再求导，常数项消失，就得到原被积函数。`+line(integral(fn(prime(f)))+eq+P+plus+C)]
      ],
      note:`若 ${math(fn(F))} 是 ${math(fn(f))} 的原函数，对它求导得到 ${math(fn(f))}，取微分得到 ${math(fn(f)+gap+dx)}。写不定积分的结果时别漏掉 ${math(C)}。`
    },
    "4/分部积分求不定积分":{
      intro:"当两个函数相乘，其中一个求导后更简单，另一个容易积分时，可以尝试分部积分。把乘积求导公式倒过来用，就能把原积分换成更容易计算的积分。",
      formulas:`先写乘积的微分公式，再移项并积分。`
        +line(normal("d")+par(u+v)+eq+u+gap+dv+plus+v+gap+du)
        +line(integral(u,dv)+eq+u+v+minus+integral(v,du)),
      method:"用第 34（2）题练习选取两项",
      steps:[
        ["让对数去求导",`求 ${math(integral(x+gap+log))}，其中 ${math(x+op(">")+zero)}。对数求导后变成倒数，容易与另一项约分。`
          +line(u+eq+log+op(",")+gap+dv+eq+x+gap+dx)+line(du+eq+frac(one,x)+gap+dx+op(",")+gap+v+eq+half)],
        ["代入分部积分公式",`前一项是 ${math(u+v)}，后一项要减去 ${math(integral(v,du))}。代入后，原式变成`+line(half+gap+log+minus+integral(half+times+frac(one,x)))],
        ["约分后完成积分",`约掉一个 ${math(x)}，剩下的被积函数是 ${math(frac(x,two))}。它的一个原函数是 ${math(frac(X,four))}，最终得到`+line(half+gap+log+minus+frac(X,four)+plus+C)]
      ],
      note:`选取的是 ${math(dv)}，代入公式时用的是积分得到的 ${math(v)}。第二项前保留减号，最后只需写一次 ${math(plus+C)}。`
    }
  };
})();
