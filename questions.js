"use strict";

// 使用原生 MathML 排版，无须联网下载字体或脚本。
const chapters = [
  ["函数与极限", "等价无穷小、函数连续性"],
  ["导数与微分", "隐函数求导、复合函数求导"],
  ["导数的应用", "中值定理、函数极值"],
  ["不定积分", "换元积分法、分部积分法"],
  ["定积分", "变限积分求导、换元积分法"],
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
    },
    {
      id: 11, type: "fill", chapter: 1, topic: "根式有理化", level: "基础",
      prompt: "求下列极限，结果用分数表示。",
      formula: math(limit + frac("<msqrt><mn>9</mn><mo>+</mo><mn>5</mn>" + x + "</msqrt><mo>−</mo><mn>3</mn>", "<mn>5</mn>" + x)),
      blanks: [{label:"极限值", answer:"1/6"}],
      hint: "用分子的共轭式把根号消掉。",
      steps: [
        "直接代入得到 0/0。把分子和分母同乘 √(9 + 5x) + 3。",
        "分子化为 9 + 5x − 9 = 5x。在 x ≠ 0 时，约去分子分母的 5x。",
        "剩下 1 / [√(9 + 5x) + 3]。令 x 趋于 0，得到 1 / (3 + 3) = 1/6。"
      ], note: "循环小数请用精确分数作答，避免舍入误差。"
    },
    {
      id: 12, type: "fill", chapter: 2, topic: "切线方程", level: "基础",
      prompt: "曲线在 x = 2 处的切线写成 y = kx + b。依次填写斜率 k 和截距 b。",
      formula: math("<mi>y</mi><mo>=</mo>" + frac(square("x"),"<mn>2</mn>") + "<mo>+</mo><mn>3</mn>" + x + "<mo>+</mo><mn>1</mn>"),
      blanks: [{label:"斜率 k",answer:"5"}, {label:"截距 b",answer:"-1"}],
      hint: "导数给出斜率，原函数给出切点的纵坐标。",
      steps: [
        "对原式求导得到 y′ = x + 3，因此 k = 2 + 3 = 5。",
        "原函数在 x = 2 处的值为 2 + 6 + 1 = 9，切点是 (2, 9)。",
        "代入直线方程 9 = 5 × 2 + b，得到 b = −1。"
      ], note: "切点的纵坐标是 9，截距要通过直线方程求出。"
    },
    {
      id: 13, type: "calculation", chapter: 4, topic: "分部积分法", level: "进阶",
      prompt: "计算下列不定积分，并对结果求导检验。",
      formula: math(integral + "<mo>(</mo><mn>2</mn>" + x + "<mo>−</mo><mn>1</mn><mo>)</mo><mi>cos</mi>" + x + dx),
      result: "(2x − 1) sin x + 2 cos x + C",
      hint: "把 2x − 1 作为 u，把 cos x dx 作为 dv。",
      steps: [
        "由 u = 2x − 1、dv = cos x dx 得 du = 2 dx、v = sin x。",
        "用分部积分公式，原式等于 (2x − 1) sin x − 2∫ sin x dx，整理得 (2x − 1) sin x + 2 cos x + C。",
        "求导检查。2 sin x 与 −2 sin x 抵消，只剩 (2x − 1) cos x，与被积函数相符。"
      ], note: "自查分部积分的负号、积分常数 C 和求导验证。"
    },
    {
      id: 14, type: "calculation", chapter: 5, topic: "换元法求定积分", level: "进阶",
      prompt: "用换元法求下列定积分，写出换元后的积分上下限。",
      formula: math("<msubsup>" + integral + "<mn>0</mn><mn>2</mn></msubsup>" +
        frac("<mn>3</mn>" + x, "<msqrt><mn>5</mn><mo>+</mo>" + square("x") + "</msqrt>") + dx),
      result: "3(3 − √5)",
      hint: "令 u = 5 + x²，留意 x dx 与 du 之间的系数。",
      steps: [
        "令 u = 5 + x²，则 du = 2x dx。x 从 0 变到 2 时，u 从 5 变到 9。",
        "原积分化为 (3/2)∫₅⁹ 1/√u du。对 1/√u 积分得 2√u。",
        "代入上下限得 3(√9 − √5) = 3(3 − √5)。"
      ], note: "检查换限、微分系数和最后的上限值减下限值。"
    },
    {
      id: 15, type: "proof", chapter: 3, topic: "零点存在与唯一性", level: "进阶",
      prompt: "证明下面的方程在开区间 (0, 1) 内有且仅有一个实根。",
      formula: math("<msup>" + x + "<mn>3</mn></msup><mo>+</mo><mn>4</mn>" + x + "<mo>=</mo><mn>2</mn>"),
      result: "在 (0, 1) 内恰有一个实根。",
      hint: "将两边相减构造函数，分别证明根存在、根唯一。",
      steps: [
        "令 g(x) = x³ + 4x − 2。多项式在 [0, 1] 上连续。",
        "g(0) = −2，g(1) = 3。两端异号，由零点定理，至少有一个零点位于 (0, 1)。",
        "g′(x) = 3x² + 4 > 0，所以 g 在区间内严格递增，至多有一个零点。结合存在性，原方程恰有一个实根。"
      ], note: "证明中要同时交代连续性、端点异号和单调性。"
    },
    {
      id: 16, type: "proof", chapter: 3, topic: "拉格朗日中值定理", level: "挑战",
      prompt: "用拉格朗日中值定理证明，当 x > 0 时，下列不等式成立。",
      formula: math(frac(x, "<mn>1</mn><mo>+</mo>" + x) + "<mo>&lt;</mo><mi>ln</mi><mo>(</mo><mn>1</mn><mo>+</mo>" + x + "<mo>)</mo><mo>&lt;</mo>" + x),
      result: "x / (1 + x) < ln(1 + x) < x",
      hint: "在区间 [0, x] 上对 f(t) = ln(1 + t) 使用中值定理。",
      steps: [
        "任取 x > 0。f(t) = ln(1 + t) 在 [0, x] 上连续，在 (0, x) 内可导。",
        "由拉格朗日中值定理，存在 ξ ∈ (0, x)，使 ln(1 + x) − ln 1 = x / (1 + ξ)。",
        "由 1 < 1 + ξ < 1 + x，取倒数后两边同乘正数 x，得 x / (1 + x) < x / (1 + ξ) < x，代入即证。"
      ], note: "自查定理条件、中值点所在的开区间和取倒数时的不等号方向。"
    }
  ];
})();

// 用稳定的目录 ID 合并已校对内容，保留原有收藏和学习记录。
// 题号使用字符串，避免 16.1 和 16.10 这样的编号发生冲突。
const papers = [
  { first: 1, last: 18, choices: 6 },
  { first: 19, last: 36, choices: 6 },
  { first: 37, last: 57, choices: 8 },
  { first: 58, last: 78, choices: 8 },
  { first: 79, last: 98, choices: 6 },
  { first: 99, last: 118, choices: 6 }
];
const topicIndex = [
  // 1.1 函数与无穷小
  [1, "无穷小的阶与等价定参", "8 61 79 99"],
  [1, "有界量与无穷小的乘积", "19 66"],
  // 1.2 极限的计算
  [1, "极限存在性判断", "1"],
  [1, "有理式与最高次项比较", "7 25 45"],
  [1, "因式约分与根式有理化", "13.1 31.1 53.1 74.1 91.1"],
  [1, "幂指型极限", "13.2 31.2"],
  [1, "三角、对数与高阶消去", "13.3 13.4 31.3 53.2 74.2 91.2 111.2"],
  [1, "含变限积分的极限", "30 31.4 53.3 74.3 103"],
  [1, "数列求和后取极限", "111.1"],
  [1, "分段函数的左右极限", "80 100"],
  // 1.3 连续性与间断点
  [1, "间断点定位与分类", "2 20 37 58 85 105"],
  [1, "分段函数连续定参", "46 59 67"],
  // 2.1 导数与微分的概念
  [2, "导数定义的极限变形", "60 86 106"],
  [2, "分段或绝对值函数的可导性", "4 38 39 95"],
  [2, "连续、可导与可微的关系", "81 101"],
  [2, "微分与增量的关系", "21"],
  [2, "求指定点的微分", "28 87 107"],
  [2, "分段函数可导定参", "56 115"],
  // 2.2 求导运算
  [2, "乘积求导与高阶导数", "3 41 52 75.1"],
  [2, "复合函数与微分运算", "47 54.1 92.1 112.1"],
  [2, "隐函数求导", "14 32 50 73 75.2"],
  [2, "参数方程求导", "69"],
  [2, "对数求导与根式商求导", "54.2 92.2 112.2"],
  // 2.3 切线方程与法线方程
  [2, "切线斜率、切线与法线", "15 48 94 114"],
  // 2.4 微分中值定理与证明题
  [3, "拉格朗日定理条件与中值", "11 22 63"],
  [3, "方程根的存在性与唯一性", "35 77"],
  [3, "中值不等式证明", "97"],
  [3, "罗尔定理与辅助函数", "117"],
  // 2.5 单调性、极值、最值与凹凸性
  [3, "单调区间", "10 33 72"],
  [3, "求极值", "17"],
  [3, "区间最值与反求参数", "26 44"],
  [3, "实际问题最优化", "96 116"],
  [3, "拐点坐标", "9 27"],
  [3, "凹凸区间", "88 108"],
  [3, "极值与拐点联合定参", "82 102"],
  [3, "渐近线", "65 89 109"],
  // 3.1 不定积分的概念与性质
  [4, "已知原函数反求函数或导数", "12 23 64"],
  [4, "原函数判定", "40"],
  [4, "求导、微分与不定积分互逆", "6 24 43 71 84 104"],
  [4, "由原函数求复合积分", "51"],
  // 3.2 不定积分的计算方法
  [4, "幂函数直接积分", "16.1"],
  [4, "凑微分与线性换元", "16.2 34.1 55.1 76.1"],
  [4, "根式换元求不定积分", "34.3"],
  [4, "分部积分求不定积分", "16.3 34.2 55.2 76.2 93.1 113.1"],
  // 3.3 定积分的性质与计算
  [5, "变上限积分求导", "5 83"],
  [5, "变上限积分的函数复合", "68"],
  [5, "积分变量与定积分的值", "42"],
  [5, "对称区间的奇偶性", "29 49 70 90 110"],
  [5, "绝对值分段积分", "34.4"],
  [5, "根式换元求定积分", "16.4 34.5 55.3 76.3 113.2"],
  [5, "分部积分求定积分", "16.5"],
  [5, "三角化简与换元求定积分", "93.2"],
  // 3.4 定积分的几何应用
  [6, "平面图形面积", "18.1 36.1 57.1 62 78.1 98.1 118.1"],
  [6, "绕x轴的旋转体体积", "18.2 57.2 78.2 98.2 118.2"],
  [6, "绕y轴的旋转体体积", "36.2 57.3"],
];

const paperContent = [
  typeof paper1Units === "undefined" ? {} : paper1Units,
  typeof paper2Units === "undefined" ? {} : paper2Units,
  typeof paper3Units === "undefined" ? {} : paper3Units,
  typeof paper4Units === "undefined" ? {} : paper4Units,
  typeof paper5Units === "undefined" ? {} : paper5Units,
  typeof paper6Units === "undefined" ? {} : paper6Units,
];
const paperIndex = topicIndex.flatMap(([chapter, topic, numbers]) => {
  return numbers.split(" ").map(ref => {
    const [number, part] = ref.split(".").map(Number);
    const paper = papers.findIndex(p => p.first <= number && number <= p.last) + 1;
    const { first, choices } = papers[paper-1];
    const pos = number - first;
    const type = pos < choices ? "choice" : pos < 2*choices ? "fill"
      : [35,77,97,117].includes(number) ? "proof" : "calculation";
    const id = `b1-${paper}-${ref}`;
    const content = paperContent[paper-1]?.[id];
    return { id, paper, number, part, chapter, topic, type, pending: true, ...content };
  });
}).sort((a,b) => a.number - b.number || (a.part || 0) - (b.part || 0));
