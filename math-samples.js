// 第二套的七个排版样例。仅组合手写的 MathML，题目、判分和学习记录仍使用原题库。
const mathSamples = (() => {
  const row = a => `<mrow>${a}</mrow>`;
  const name = a => `<mi>${a}</mi>`;
  const num = a => `<mn>${a}</mn>`;
  const op = a => `<mo>${a === "<" ? "&lt;" : a}</mo>`;
  const upright = a => `<mi mathvariant="normal">${a}</mi>`;
  const frac = (a,b) => `<mfrac>${row(a)}${row(b)}</mfrac>`;
  const pow = (a,b) => `<msup>${row(a)}${row(b)}</msup>`;
  const sqrt = a => `<msqrt>${row(a)}</msqrt>`;
  const par = a => row(op("(")+a+op(")"));
  const abs = a => row(op("|")+a+op("|"));
  const gap = '<mspace width="0.2em"></mspace>';
  const fn = (f,a) => upright(f)+'<mo>&ApplyFunction;</mo>'+(a === x ? gap : "")+a;
  const ln = a => fn("ln",a);
  const math = (a,mode) => `<math display="${mode}">${row(a)}</math>`;
  const inline = a => math(a,"inline");
  const block = a => math(a,"block");
  const line = a => `<span class="math-line">${block(a)}</span>`;
  const step = (title,body) => `<strong>${title}</strong>${body}`;

  const [x,u,v,y,C,n,G] = Array.from("xuvyCnG",name);
  const [zero,one,two,three,four,five] = [0,1,2,3,4,5].map(num);
  const [eq,plus,minus,dot,lt,gt,le,ne,to,inf] = Array.from("=+−·<>≤≠→∞",op);
  const sq = a => pow(a,two);
  const half = frac(one,two), x2 = sq(x), h = frac(x2,two);
  const d = upright("d"), dx = d+x, du = d+u;
  const integral = (f,diff,lo,hi) => (lo == null ? op("∫")
    : `<msubsup>${op("∫")}${row(lo)}${row(hi)}</msubsup>`) + f + gap + diff;
  const at = (f,lo,hi) => `<msubsup>${row(op("[")+f+op("]"))}${row(lo)}${row(hi)}</msubsup>`;
  const limit = (target,body) => `<munder><mo>lim</mo>${row(x+to+target)}</munder>${body}`;
  const derivative = a => pow(par(a),op("′"));
  const sinX = fn("sin",x), cosTerm = fn("cos",par(frac(two,x)));
  const product = sinX+dot+cosTerm, eps = name("ε");
  const factor = x+minus+two, denom = x2+minus+four+x+plus+four;
  const reduced = frac(one,factor);
  const expX = pow(upright("e"),x2), expU = pow(upright("e"),u);
  const logTerm = h+gap+ln(x), quarter = frac(x2,four);
  const root = sqrt(one+plus+x), rootMinus = sqrt(one+minus+x);
  const poly = sq(u)+minus+one, cubic = frac(two+pow(u,three),three);
  const part = (a,b) => `<mtr><mtd>${a}</mtd><mtd>${b}</mtd></mtr>`;
  const cases = abs(x)+eq+'<mo stretchy="true">{</mo><mtable columnalign="left left">'
    +part(minus+x+op(","),minus+one+le+x+lt+zero)
    +part(x+op(","),zero+le+x+le+two)+'</mtable>';
  const lower = frac(three,four), sum = one+plus+u;
  const primitive = two+u+minus+two+ln(par(sum));
  const logAnswer = one+minus+two+ln(par(frac(three,two)));

  return {
    "b1-2-19": {
      formula: block(limit(zero,product)),
      options: [inline(inf),"不存在",inline(one),inline(zero)],
      hint: `先看 ${inline(cosTerm)} 的取值范围，再想想哪个因子会趋于零。`,
      steps: [
        step("估计余弦的大小",`当 ${inline(x+ne+zero)} 时，余弦的自变量虽在变化，但总有`
          +line(abs(cosTerm)+le+one)),
        step("给乘积找上界",`两边乘以非负数 ${inline(abs(sinX))}，再用正弦不等式。`
          +line(abs(product)+le+abs(sinX))+line(abs(sinX)+le+abs(x))),
        step("用夹逼定理求极限",`原式介于 ${inline(minus+abs(x))} 和 ${inline(abs(x))} 之间。两端都趋于零，所以`
          +line(limit(zero,product)+eq+zero))
      ],
      verification: `给定任意 ${inline(eps+gt+zero)}，只要 ${inline(zero+lt+abs(x)+lt+eps)}，就有`
        +line(abs(product)+le+abs(x)+lt+eps),
      note: "余弦因子本身没有极限，整个乘积仍然可能趋于零。"
    },
    "b1-2-20": {
      prompt: `下列函数在 ${inline(x+eq+two)} 处是（　）。`,
      formula: block(y+eq+frac(factor,denom)),
      hint: `试着把分母 ${inline(denom)} 写成完全平方式，看看约分后分母还剩什么。`,
      steps: [
        step("分解分母",`在 ${inline(x+eq+two)} 处，原函数的分母为零，函数无定义。`
          +line(denom+eq+sq(par(factor)))),
        step("约去公因式",`只在 ${inline(x+ne+two)} 时，才能约去一个 ${inline(factor)}。`
          +line(y+eq+frac(factor,sq(par(factor)))+eq+reduced)),
        step("分别求左右极限","从左侧靠近时分母为负，从右侧靠近时分母为正，且都趋于零。"
          +line(limit(pow(two,minus),reduced)+eq+minus+inf)
          +line(limit(pow(two,plus),reduced)+eq+plus+inf)
          +"两侧都没有有限极限，因此这里是第二类间断点。")
      ],
      verification: `取正整数 ${inline(n)}，从两侧选点代入。`
        +line(x+eq+two+op("±")+frac(one,n)+op("⇒")+y+eq+op("±")+n)
        +`当 ${inline(n+to+plus+inf)} 时，函数值的绝对值越来越大。`,
      note: "分子、分母同时为零，不能直接判为可去间断点。约分后分母仍会趋于零。"
    },
    "b1-2-34.1": {
      formula: block(integral(x+expX,dx)),
      result: line(frac(expX,two)+plus+C),
      hint: `观察指数 ${inline(x2)}。它的导数 ${inline(two+x)} 和指数函数前的 ${inline(x)} 只差一个常数因子。`,
      steps: [
        step("把指数换成新变量",`令 ${inline(u+eq+x2)}，两边取微分。`
          +line(du+eq+two+x+gap+dx)+line(x+gap+dx+eq+half+du)),
        step("换元后积分",`把 ${inline(half)} 提到积分号外，${inline(expU)} 的原函数仍是它本身。`
          +line(half+integral(expU,du)+eq+frac(expU,two)+plus+C)),
        step("换回原变量",`将 ${inline(u)} 换回 ${inline(x2)}，得到`+line(frac(expX,two)+plus+C))
      ],
      verification: "对结果求导，利用链式法则。"
        +line(derivative(frac(expX,two)+plus+C)+eq+frac(expX+dot+two+x,two)+eq+x+expX),
      note: `换元时要保留系数 ${inline(half)}，不定积分还要加上常数 ${inline(C)}。`
    },
    "b1-2-34.2": {
      formula: block(integral(x+gap+ln(x),dx)),
      result: line(logTerm+minus+quarter+plus+C+op(",")+gap+x+gt+zero),
      hint: `对 ${inline(ln(x))} 求导会得到 ${inline(frac(one,x))}，正好能约去一个 ${inline(x)}。`,
      steps: [
        step("选择分部积分的两项",`令 ${inline(u+eq+ln(x))}，${inline(d+v+eq+x+gap+dx)}。分别求微分和原函数。`
          +line(du+eq+frac(one,x)+gap+dx+op(",")+gap+v+eq+h)),
        step("代入分部积分公式",line(integral(u,d+v)+eq+u+v+minus+integral(v,du))
          +"代入上一步的结果，原式变为"+line(logTerm+minus+integral(h+dot+frac(one,x),dx))),
        step("约分后逐项积分",`约去一个 ${inline(x)}，剩下的被积函数为 ${inline(frac(x,two))}。`
          +line(integral(frac(x,two),dx)+eq+quarter+plus+C)
          +"代回并合并任意常数，得到"+line(logTerm+minus+quarter+plus+C))
      ],
      verification: "对第一项用乘积法则，再减去第二项的导数。"
        +line(x+gap+ln(x)+plus+frac(x,two)+minus+frac(x,two)+eq+x+gap+ln(x)),
      note: `分部积分公式的第二项前是减号。${inline(ln(x))} 要求 ${inline(x+gt+zero)}。`
    },
    "b1-2-34.3": {
      formula: block(integral(frac(x,root),dx)),
      result: line(frac(two,three)+par(one+plus+x)+root+minus+two+root+plus+C),
      hint: `令 ${inline(u+eq+root)}。别忘了把分子 ${inline(x)} 和微分 ${inline(dx)} 一起换掉。`,
      steps: [
        step("用根式换元",`当 ${inline(x+gt+minus+one)} 时，令 ${inline(u+eq+root)}。两边平方，再取微分。`
          +line(sq(u)+eq+one+plus+x+op("⇒")+x+eq+poly)+line(dx+eq+two+u+gap+du)),
        step("代入并约分",`因为 ${inline(u+gt+zero)}，可以约去分母中的 ${inline(u)}。`
          +line(integral(frac(poly,u)+dot+two+u,du))+line(eq+two+integral(par(poly),du))),
        step("逐项积分再回代",line(two+integral(par(poly),du)+eq+cubic+minus+two+u+plus+C)
          +`利用 ${inline(pow(u,three)+eq+sq(u)+dot+u)}，把三次项写成`
          +line(pow(u,three)+eq+par(one+plus+x)+root)
          +`将一次项中的 ${inline(u)} 也换回 ${inline(root)}，就得到参考答案。`)
      ],
      verification: "对结果求导，第一项用乘积法则，合并后通分。"
        +line(root+minus+frac(one,root)+eq+frac(one+plus+x+minus+one,root))
        +line(eq+frac(x,root)),
      note: `根号在分母上，必须有 ${inline(one+plus+x+gt+zero)}，不能取 ${inline(x+eq+minus+one)}。`
    },
    "b1-2-34.4": {
      formula: block(integral(abs(x),dx,minus+one,two)),
      result: line(frac(five,two)),
      hint: `在 ${inline(x+eq+zero)} 处分开积分，分别考虑左右两侧的 ${inline(abs(x))}。`,
      steps: [
        step("按符号去掉绝对值","在积分区间内，负数的绝对值等于它的相反数。"+line(cases)),
        step("算左半段",line(integral(par(minus+x),dx,minus+one,zero)+eq+at(minus+h,minus+one,zero))
          +line(eq+zero+minus+par(minus+half)+eq+half)),
        step("算右半段",line(integral(x,dx,zero,two)+eq+at(h,zero,two))
          +line(eq+frac(four,two)+minus+zero+eq+two)),
        step("两段相加",line(half+plus+two+eq+frac(five,two)))
      ],
      verification: `图像与 ${inline(x)} 轴围成两个直角三角形。分别用底乘高再除以二，面积之和为`
        +line(frac(one+op("×")+one,two)+plus+frac(two+op("×")+two,two)+eq+frac(five,two)),
      note: `区间 ${inline(op("[")+minus+one+op(",")+two+op("]"))} 关于原点不对称，不能只算一边再乘二。`
    },
    "b1-2-34.5": {
      formula: block(integral(frac(one,rootMinus+plus+one),dx,lower,one)),
      result: line(logAnswer),
      hint: `令 ${inline(u+eq+rootMinus)}。随着 ${inline(x)} 增大，${inline(u)} 会减小，注意新积分的上下限。`,
      steps: [
        step("用根式换元",`令 ${inline(u+eq+rootMinus)}。两边平方，解出 ${inline(x)}，再取微分。`
          +line(x+eq+one+minus+sq(u)+op(",")+gap+dx+eq+minus+two+u+gap+du)),
        step("重新计算上下限",line(x+eq+lower+op("⇒")+u+eq+sqrt(one+minus+lower)+eq+half)
          +line(x+eq+one+op("⇒")+u+eq+sqrt(one+minus+one)+eq+zero)
          +"代入后交换积分上下限，抵消微分里的负号。"
          +line(integral(frac(minus+two+u,sum),du,half,zero)+eq+integral(frac(two+u,sum),du,zero,half))),
        step("拆开分式",`把分子写成 ${inline(two+par(sum)+minus+two)}，再分别除以分母。`
          +line(frac(two+u,sum)+eq+two+minus+frac(two,sum))),
        step("求原函数并代入两端",line(at(primitive,zero,half))
          +"上限代入后得到"+line(two+dot+half+minus+two+ln(par(one+plus+half)))+line(eq+logAnswer)
          +`下限代入后为 ${inline(zero+minus+two+ln(one)+eq+zero)}。两者相减就得到参考答案。`)
      ],
      verification: `把 ${inline(u+eq+rootMinus)} 代回，取`
        +line(G+par(x)+eq+minus+two+u+plus+two+ln(par(sum)))
        +`当 ${inline(x+lt+one)} 时，由链式法则可得`
        +line(pow(G,op("′"))+par(x)+eq+par(minus+two+plus+frac(two,sum))+dot+par(minus+frac(one,two+u)))
        +line(eq+frac(one,sum)+eq+frac(one,rootMinus+plus+one))
        +`两端代入得到 ${inline(G+par(one)+eq+zero)}，`
        +line(G+par(lower)+eq+minus+one+plus+two+ln(par(frac(three,two))))
        +"上限值减去下限值，与参考答案一致。",
      note: `分母是 ${inline(rootMinus+plus+one)}，最后的 ${inline(plus+one)} 在根号外。`
    }
  };
})();
