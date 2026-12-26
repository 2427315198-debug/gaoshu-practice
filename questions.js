"use strict";

// 使用原生 MathML 排版，无须联网下载字体或脚本。
const chapters = [
  ["函数与极限", "等价无穷小、函数连续性"],
  ["导数与微分", "隐函数求导、复合函数求导"],
  ["导数的应用", "中值定理、函数极值"],
  ["不定积分", "换元积分法、分部积分法"],
  ["定积分", "变限积分求导"],
  ["定积分的应用", "平面图形的面积"]
];

const questions = (() => {
  const math = body => `<math display="block"><mrow>${body}</mrow></math>`;
  const x = "<mi>x</mi>";
  const square = v => `<msup><mi>${v}</mi><mn>2</mn></msup>`;
  const frac = (a,b) => `<mfrac><mrow>${a}</mrow><mrow>${b}</mrow></mfrac>`;
  const limit = "<munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder>";
  const integral = "<mo>∫</mo>";
  const e = "<msup><mi>e</mi><mi>x</mi></msup>";
  const dx = "<mspace width='0.2em'/><mi>d</mi><mi>x</mi>";
  const log = "<mi>ln</mi><mo>(</mo><mn>1</mn><mo>+</mo>" + square("x") + "<mo>)</mo>";
  const scaled = (n, op) => `<mo>(</mo>${x}<mo>${op}</mo><mn>${n}</mn><mo>)</mo>${e}<mo>+</mo><mi>C</mi>`;
  // answer 从 0 开始，0、1、2、3 分别代表 A、B、C、D。
  return [
    {
      id: 1, chapter: 1, topic: "等价无穷小", level: "基础",
      prompt: "求下列极限。", formula: math(limit + frac("<mi>sin</mi><mn>3</mn>" + x, "<mi>ln</mi><mo>(</mo><mn>1</mn><mo>+</mo><mn>2</mn>" + x + "<mo>)</mo>")),
      options: ["0", "1", math(frac("<mn>3</mn>","<mn>2</mn>")), math(frac("<mn>2</mn>","<mn>3</mn>"))], answer: 2,
      hint: "把 3x 和 2x 分别看成一个整体，回忆 sin u 与 ln(1 + u) 的等价无穷小。",
      steps: [
        "判断类型。x 趋于 0 时，分子和分母都趋于 0，直接代入会得到 0/0，不能直接相除。",
        "分别替换。由 sin u ∼ u 和 ln(1 + u) ∼ u，可得 sin(3x) ∼ 3x，ln(1 + 2x) ∼ 2x。",
        "约去公因子。极限变为 lim (3x)/(2x)（x → 0）。在 0 附近且 x ≠ 0 时，比值恒为 3/2。"
      ], note: "替换时要保留自变量前的系数，分子和分母中的系数并不相同。"
    },
    {
      id: 2, chapter: 1, topic: "函数连续性", level: "进阶",
      prompt: "当 x ≠ 0 时，函数如下。若补充定义 f(0) = a，使它在 x = 0 处连续，a 应取何值？",
      formula: math("<mi>f</mi><mo>(</mo>" + x + "<mo>)</mo><mo>=</mo>" + frac("<msqrt><mn>4</mn><mo>+</mo><mn>5</mn>" + x + "</msqrt><mo>−</mo><mn>2</mn>", x)),
      options: ["5/4", "5/2", "0", "1/4"], answer: 0,
      hint: "连续要求极限等于函数值。试着给分子、分母同乘根式的共轭式。",
      steps: [
        "写出条件。要在 0 处连续，a 必须等于 x → 0 时 f(x) 的极限。",
        "分子有理化。上下同乘 √(4 + 5x) + 2，分子变为 (4 + 5x) − 4 = 5x。",
        "当 x ≠ 0 时约去 x，得到 5 / [√(4 + 5x) + 2]。令 x 趋于 0，得到 5 / (2 + 2) = 5/4。"
      ], note: "约去 x 只用于求极限。原式在 0 处没有定义，补上函数值才能连续。"
    },
    {
      id: 3, chapter: 2, topic: "隐函数求导", level: "基础",
      prompt: "下面的曲线在点 (1, 2) 处的切线斜率是多少？",
      formula: math(square("x") + "<mo>+</mo>" + x + "<mi>y</mi><mo>+</mo>" + square("y") + "<mo>=</mo><mn>7</mn>"),
      options: ["−5/4", "−4/5", "4/5", "−1/2"], answer: 1,
      hint: "把 y 看成 x 的函数。对 xy 求导时，要用乘积法则。",
      steps: [
        "等式两边对 x 求导。x² 的导数是 2x，xy 的导数是 y + xy′，y² 的导数是 2yy′，常数 7 的导数是 0。",
        "合并含 y′ 的项，得 (x + 2y)y′ = −(2x + y)，所以 y′ = −(2x + y)/(x + 2y)。",
        "代入 (1, 2)，切线斜率为 −(2 + 2)/(1 + 4) = −4/5。"
      ], note: "先求导再代入坐标。y 会随 x 变化，不能把 y 当成常数。"
    },
    {
      id: 4, chapter: 2, topic: "复合函数求导", level: "基础",
      prompt: "设函数如下，求 f′(1)。", formula: math("<mi>f</mi><mo>(</mo>" + x + "<mo>)</mo><mo>=</mo>" + x + log),
      options: ["1", "ln 2", "2 + ln 2", "1 + ln 2"], answer: 3,
      hint: "先对两个因子的乘积求导，再处理对数里面的 1 + x²。",
      steps: [
        "将函数看成 x 与 ln(1 + x²) 的乘积。按乘积法则，f′(x) = ln(1 + x²) + x · [ln(1 + x²)]′。",
        "使用链式法则。内层 1 + x² 的导数是 2x，因此对数部分的导数为 2x/(1 + x²)。",
        "合并后代入 x = 1，得 f′(1) = ln 2 + 2/(1 + 1) = 1 + ln 2。"
      ], note: "只对第二个因子求导会漏掉第一项 ln 2。"
    },
    {
      id: 5, chapter: 3, topic: "拉格朗日中值定理", level: "进阶",
      prompt: "对下列函数在区间 [1, 4] 上应用拉格朗日中值定理，满足定理的 ξ 是多少？",
      formula: math("<mi>f</mi><mo>(</mo>" + x + "<mo>)</mo><mo>=</mo><msqrt>" + x + "</msqrt>"),
      options: ["3/2", "2", "9/4", "5/2"], answer: 2,
      hint: "先求区间两端连成的割线斜率，再找切线斜率等于它的点。",
      steps: [
        "核对条件。√x 在 [1, 4] 上连续，在 (1, 4) 内可导，可以使用拉格朗日中值定理。",
        "计算平均变化率。[f(4) − f(1)] / (4 − 1) = (2 − 1)/3 = 1/3。",
        "令 f′(ξ) = 1/(2√ξ) = 1/3，解得 √ξ = 3/2，所以 ξ = 9/4，确实落在 (1, 4) 内。"
      ], note: "ξ 是横坐标。求出 √ξ 后还需要平方。"
    },
    {
      id: 6, chapter: 3, topic: "函数极值", level: "基础",
      prompt: "求下列函数的局部极小值。", formula: math("<mi>f</mi><mo>(</mo>" + x + "<mo>)</mo><mo>=</mo><msup>" + x + "<mn>3</mn></msup><mo>−</mo><mn>3</mn>" + square("x") + "<mo>+</mo><mn>1</mn>"),
      options: ["−3", "0", "1", "2"], answer: 0,
      hint: "先找导数为 0 的点，再观察导数在哪个点从负变正。",
      steps: [
        "求导并因式分解，f′(x) = 3x² − 6x = 3x(x − 2)。令导数为 0，得到 x = 0 或 2。",
        "在 (−∞, 0)、(0, 2)、(2, +∞) 上，导数符号依次为正、负、正。函数在 x = 2 处由减变增。",
        "把 x = 2 代回原函数，得到局部极小值 f(2) = 8 − 12 + 1 = −3。"
      ], note: "2 是极小值点的横坐标，题目问的是该点对应的函数值。"
    },
    {
      id: 7, chapter: 4, topic: "第一类换元积分法", level: "基础",
      prompt: "求下列不定积分，其中 C 为任意常数。",
      formula: math(integral + frac("<mn>4</mn>" + x,"<mn>1</mn><mo>+</mo><mn>2</mn>" + square("x")) + dx),
      options: ["2 ln(1 + 2x²) + C", "ln(1 + 2x²) + C", "½ ln(1 + 2x²) + C", "4/(1 + 2x²) + C"], answer: 1,
      hint: "对分母求导，再对比分子，你发现了什么？",
      steps: [
        "令 u = 1 + 2x²，求微分得到 du = 4x dx，刚好对应分子与 dx 的乘积。",
        "换元后原式变为 ∫ (1/u) du = ln|u| + C。",
        "代回 u。因为 1 + 2x² 始终大于 0，所以结果可写为 ln(1 + 2x²) + C。"
      ], note: "4x 已全部包含在 du 中，无须再乘系数。"
    },
    {
      id: 8, chapter: 4, topic: "分部积分法", level: "进阶",
      prompt: "求下列不定积分，其中 C 为任意常数。",
      formula: math(integral + "<mo>(</mo>" + x + "<mo>+</mo><mn>2</mn><mo>)</mo>" + e + dx),
      options: [math(scaled(2,"+")), math(scaled(1,"−")), math(scaled(3,"+")), math(scaled(1,"+"))], answer: 3,
      hint: "令多项式为 u，指数部分与 dx 合在一起作为 dv。",
      steps: [
        "取 u = x + 2，dv = eˣ dx，则 du = dx，v = eˣ。",
        "套用 ∫ u dv = uv − ∫ v du，得到 (x + 2)eˣ − ∫ eˣ dx。",
        "继续积分并合并，得到 (x + 2)eˣ − eˣ + C = (x + 1)eˣ + C。"
      ], note: "可以对结果求导验算。由乘积法则，[(x + 1)eˣ]′ = (x + 2)eˣ。"
    },
    {
      id: 9, chapter: 5, topic: "变限积分求导", level: "挑战",
      prompt: "设 F(x) 如下，求 F′(2)。",
      formula: math("<mi>F</mi><mo>(</mo>" + x + "<mo>)</mo><mo>=</mo><msubsup>" + integral + x + square("x") + "</msubsup><mo>(</mo><mn>1</mn><mo>+</mo>" + square("t") + "<mo>)</mo><mspace width='0.2em'/><mi>d</mi><mi>t</mi>"),
      options: ["12", "68", "63", "73"], answer: 2,
      hint: "上下限都含 x。可以用 0 作为固定端点，将原式拆为两个变上限积分之差。",
      steps: [
        "设 G(u) = ∫₀ᵘ (1 + t²) dt，则 G′(u) = 1 + u²。原函数可写成 F(x) = G(x²) − G(x)。",
        "分别求导。上限 x² 的导数为 2x，下限 x 的导数为 1，因此 F′(x) = 2x(1 + x⁴) − (1 + x²)。",
        "代入 x = 2，可得 F′(2) = 4 × 17 − 5 = 63。"
      ], note: "上限代入后还要乘上限的导数，下限贡献的那一项前面是减号。"
    },
    {
      id: 10, chapter: 6, topic: "平面图形的面积", level: "进阶",
      prompt: "求下列两条曲线围成的有界平面图形的面积。",
      formula: math("<mi>y</mi><mo>=</mo><mn>2</mn>" + x + "<mo>,</mo><mspace width='1em'/><mi>y</mi><mo>=</mo>" + square("x")),
      options: ["2/3", "4/3", "8/3", "4"], answer: 1,
      hint: "先联立方程找交点，再在两个交点之间取 x = 1 判断哪条曲线在上方。",
      steps: [
        "由 2x = x² 得 x(x − 2) = 0，两个交点的横坐标为 0 和 2。",
        "在 [0, 2] 内，2x − x² = x(2 − x) ≥ 0，所以上方是直线，下方是抛物线。面积为 ∫₀² (2x − x²) dx。",
        "原函数为 x² − x³/3。代入上下限相减，得 (4 − 8/3) − 0 = 4/3。"
      ], note: "对 x 积分时，每个竖条的高度等于上方函数值减去下方函数值。"
    }
  ];
})();
