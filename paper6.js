"use strict";

// 第6套。沿用目录 ID，待核验项不含原文和答案。
const paper6Units = {
  "b1-6-99": {
    "pending": false,
    "level": "基础",
    "prompt": "当<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></math></span>时，下列哪一个变量是比<span class=\"expr\"><math display=\"inline\"><mrow><mi>sin</mi><mi>x</mi></mrow></math></span>高阶的无穷小（ ）",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><mi>tan</mi><mi>x</mi></mrow></math>",
      "<math display=\"block\"><mrow><mn>1</mn><mo>−</mo><mi>cos</mi><mi>x</mi></mrow></math>",
      "<math display=\"block\"><mrow><mi>arcsin</mi><mi>x</mi></mrow></math>",
      "<math display=\"block\"><mrow><mi>ln</mi><mo>(</mo><mn>1</mn><mo>+</mo><mi>x</mi><mo>)</mo></mrow></math>"
    ],
    "answer": 1,
    "gradingMode": "choice",
    "hint": "用每个选项除以 sin x，看哪个比值趋于零。",
    "steps": [
      "A 项 tan x/sin x=1/cos x→1，故与正弦同阶。",
      "B 项 (1−cos x)/sin x 同乘 1+cos x，分子化成 sin²x，约分得 sin x/(1+cos x)→0。",
      "C 项 arcsin x 与 x 等价，D 项 ln(1+x) 也与 x 等价。两项分别除以 sin x 都趋于 1，故选 B。"
    ],
    "verification": "当 x→0 时，1−cos x 与 x²/2 等价，sin x 与 x 等价，B 的比值与 x/2 等价，确实趋于 0。",
    "note": "高阶要求比值趋于 0，仅凭两个量都趋于 0 无法判断。"
  },
  "b1-6-100": {
    "pending": false,
    "level": "基础",
    "prompt": "设<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo stretchy=\"true\">{</mo><mtable columnalign=\"left\"><mtr><mtd><mrow><msup><mi>e</mi><mi>x</mi></msup><mo>−</mo><mn>1</mn><mo>,</mo><mo>−</mo><mn>1</mn><mo>&lt;</mo><mi>x</mi><mo>≤</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mi>x</mi><mo>,</mo><mn>0</mn><mo>&lt;</mo><mi>x</mi><mo>≤</mo><mn>1</mn></mrow></mtd></mtr></mtable></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo></mrow></math></span>（ ）.",
    "formula": "",
    "options": [
      "-1",
      "1",
      "0",
      "不存在"
    ],
    "answer": 2,
    "gradingMode": "choice",
    "hint": "在分界点分别计算两个单侧极限。",
    "steps": [
      "左侧表达式为 e^x−1，令 x→0⁻，得到 e⁰−1=0。",
      "右侧表达式为 x，令 x→0⁺，也得到 0。",
      "两个单侧极限相同，所以双侧极限存在且为 0，选 C。"
    ],
    "verification": "在两侧，f(x)/x 都趋于 1，故 f(x) 与 x 等价，必然趋于 0。",
    "note": "不同分支可以有相同的极限，不能一看到分段就认定不存在。"
  },
  "b1-6-101": {
    "pending": false,
    "level": "基础",
    "prompt": "若函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>在点<span class=\"expr\"><math display=\"inline\"><mrow><msub><mi>x</mi><mn>0</mn></msub></mrow></math></span>处可微，则<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><msub><mi>x</mi><mn>0</mn></msub></mrow></math></span>处（ ）.",
    "formula": "",
    "options": [
      "必定可导",
      "必不可导",
      "未必可导",
      "未必连续"
    ],
    "answer": 0,
    "gradingMode": "choice",
    "hint": "对一元函数使用可微的定义。",
    "steps": [
      "设增量为 h。可微意味着存在常数 A，使 f(x₀+h)−f(x₀)=Ah+o(h)，其中 o(h)/h→0。",
      "当 h≠0 时把两边除以 h，差商等于 A+o(h)/h。",
      "令 h→0，差商趋于有限数 A，所以 f′(x₀)=A，选 A。"
    ],
    "verification": "由增量公式还可见增量趋于 0，函数一定连续，排除 D；导数已经由差商唯一确定，也排除 B、C。",
    "note": "一元函数可微与可导等价，连续只是必要条件。"
  },
  "b1-6-102": {
    "pending": false,
    "level": "进阶",
    "prompt": "设三次曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><mn>3</mn><mi>a</mi><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>3</mn><mi>b</mi><mi>x</mi><mo>+</mo><mi>c</mi></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mo>−</mo><mn>1</mn></mrow></math></span>处取极大值，点(0, 3)是拐点，则（ ）.",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><mi>a</mi><mo>=</mo><mo>−</mo><mn>1</mn><mo>,</mo><mi>b</mi><mo>=</mo><mn>0</mn><mo>,</mo><mi>c</mi><mo>=</mo><mn>3</mn></mrow></math>",
      "<math display=\"block\"><mrow><mi>a</mi><mo>=</mo><mn>0</mn><mo>,</mo><mi>b</mi><mo>=</mo><mo>−</mo><mn>1</mn><mo>,</mo><mi>c</mi><mo>=</mo><mn>3</mn></mrow></math>",
      "<math display=\"block\"><mrow><mi>a</mi><mo>=</mo><mn>3</mn><mo>,</mo><mi>b</mi><mo>=</mo><mo>−</mo><mn>1</mn><mo>,</mo><mi>c</mi><mo>=</mo><mn>0</mn></mrow></math>",
      "以上均不对"
    ],
    "answer": 1,
    "gradingMode": "choice",
    "hint": "先代入拐点，再处理极大值条件。",
    "steps": [
      "代入 (0,3) 得 c=3。求导得 y′=3x²+6ax+3b，y″=6x+6a。",
      "在 x=0 处有拐点，二阶导数连续又变号，故 6a=0，解得 a=0。",
      "在 x=−1 处取极大值，故 y′(−1)=3+3b=0，得 b=−1，选 B。"
    ],
    "verification": "代回 y″=6x，在 0 两侧变号，且 y″(−1)=−6＜0，确认拐点和极大值都成立。",
    "note": "这道题的拐点纵坐标是 3。相似题的参数和选项顺序不能照搬。"
  },
  "b1-6-103": {
    "pending": false,
    "level": "进阶",
    "prompt": "下列极限的值为（　）。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><msubsup><mo>∫</mo><mn>0</mn><mi>x</mi></msubsup><mi>t</mi><mi>sin</mi><mi>t</mi><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi></mrow><mrow><msubsup><mo>∫</mo><mn>0</mn><mi>x</mi></msubsup><msup><mi>t</mi><mn>2</mn></msup><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi></mrow></mfrac></mrow></math>",
    "options": [
      "<math display=\"block\"><mrow><mn>0</mn></mrow></math>",
      "<math display=\"block\"><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>",
      "<math display=\"block\"><mrow><mn>1</mn></mrow></math>",
      "<math display=\"block\"><mrow><mn>2</mn></mrow></math>"
    ],
    "answer": 2,
    "gradingMode": "choice",
    "hint": "变上限积分在原点都为零，先分别求导。",
    "steps": [
      "积分区间随 x→0 缩到一个点，分子、分母均趋于 0。",
      "分子的导数为 x sin x，分母的导数为 x²，后者在 x≠0 时不为零。",
      "由洛必达法则，原极限等于 sin x/x 的极限 1，选 C。"
    ],
    "verification": "分子用分部积分化为 sin x−x cos x。展开到三次，得到 x³/3+o(x³)。分母直接积分为 x³/3，所以比值趋于 1。",
    "note": "分子函数是 t sin t，不能误读为 sin(t²)。"
  },
  "b1-6-104": {
    "pending": false,
    "level": "基础",
    "prompt": "设函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>sin</mi><msup><mi>x</mi><mn>2</mn></msup></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><mo>∫</mo><mi>f</mi><mo>′</mo><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo></mrow></math></span>（ ）.",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><mo>−</mo><mn>2</mn><mi>x</mi><mi>cos</mi><msup><mi>x</mi><mn>2</mn></msup></mrow></math>",
      "<math display=\"block\"><mrow><mi>sin</mi><msup><mi>x</mi><mn>2</mn></msup></mrow></math>",
      "<math display=\"block\"><mrow><mo>−</mo><mn>2</mn><mi>x</mi><mi>cos</mi><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>C</mi></mrow></math>",
      "<math display=\"block\"><mrow><mi>sin</mi><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>C</mi></mrow></math>"
    ],
    "answer": 3,
    "gradingMode": "choice",
    "hint": "找出 f′ 的全部原函数。",
    "steps": [
      "对 f(x)=sin(x²) 求导，得到 f′(x)=2x cos(x²)。",
      "令 u=x²，du=2x dx，积分化为 ∫cos u du。",
      "结果为 sin u+C，代回是 sin(x²)+C，选 D。"
    ],
    "verification": "对 D 求导为 2x cos(x²)，正是被积函数。B 仅对应 C 取零时的一个原函数。",
    "note": "sin(x²) 的导数没有负号，不定积分还需写任意常数。"
  },
  "b1-6-105": {
    "pending": false,
    "level": "进阶",
    "prompt": "函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mrow><msup><mi>e</mi><mi>x</mi></msup><mo>−</mo><mi>e</mi></mrow><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mi>x</mi></mrow></mfrac></mrow></math></span>的无穷间断点为<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo></mrow></math></span>______.",
    "formula": "",
    "blanks": [
      {
        "label": "x",
        "answer": "0"
      }
    ],
    "gradingMode": "numeric",
    "hint": "分母有两个零点，要判断哪一个会使商发散。",
    "steps": [
      "由 x²−x=x(x−1)=0 得候选点 0 和 1。",
      "在 0 处分子趋于 1−e＜0，分母从左边趋于正的零、从右边趋于负的零，函数分别趋于负无穷与正无穷。",
      "在 1 处用 (e^x−e)/(x−1)→e，再乘 1/x→1，可得有限极限 e。故无穷间断点只有 x=0。"
    ],
    "verification": "当 x→0，x f(x)=(e^x−e)/(x−1)→e−1，非零，故 f(x) 的主要行为为 (e−1)/x。",
    "note": "题目问无穷间断点，x=1 是可去间断点。"
  },
  "b1-6-106": {
    "pending": false,
    "level": "基础",
    "prompt": "已知<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>′</mo><mo>(</mo><mn>1</mn><mo>)</mo><mo>=</mo><mn>2</mn></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>f</mi><mo>(</mo><mn>1</mn><mo>−</mo><mi>x</mi><mo>)</mo><mo>−</mo><mi>f</mi><mo>(</mo><mn>1</mn><mo>)</mo></mrow><mrow><mn>2</mn><mi>x</mi></mrow></mfrac><mo>=</mo></mrow></math></span>______.",
    "formula": "",
    "blanks": [
      {
        "label": "极限",
        "answer": "-1"
      }
    ],
    "gradingMode": "numeric",
    "hint": "对照 f 在 1 处的导数定义配分母。",
    "steps": [
      "令 h=−x，则 1−x=1+h，分母 2x=−2h。",
      "原分式写成 (−1/2)·[f(1+h)−f(1)]/h。",
      "当 h→0 时差商趋于 f′(1)=2，乘系数得 −1。"
    ],
    "verification": "由可导性有 f(1−x)=f(1)−2x+o(x)，相减再除以 2x 得 −1+o(1)。",
    "note": "增量是 −x，原分母却是 2x，要同时处理负号和 2。"
  },
  "b1-6-107": {
    "pending": false,
    "level": "进阶",
    "prompt": "设<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mi>ln</mi><mfrac><mrow><mn>1</mn><mo>−</mo><mi>sin</mi><mi>x</mi></mrow><mrow><mn>1</mn><mo>+</mo><mi>sin</mi><mi>x</mi></mrow></mfrac></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>y</mi></mrow><msub><mo>|</mo><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></msub><mo>=</mo></mrow></math></span>______. 只填 dx 的系数。",
    "formula": "",
    "blanks": [
      {
        "label": "dx 的系数",
        "answer": "-2"
      }
    ],
    "gradingMode": "numeric",
    "hint": "把对数拆开，格外留意分子的负号。",
    "steps": [
      "在 0 附近，y=ln(1−sin x)−ln(1+sin x)。",
      "用复合函数求导，得 y′=−cos x/(1−sin x)−cos x/(1+sin x)。",
      "在 0 处两项均为 −1，所以 y′(0)=−2，完整微分为 dy=−2 dx。"
    ],
    "verification": "通分得到 −2cos x/(1−sin²x)=−2/cos x，代入 0 仍得 −2。",
    "note": "分子是 1−sin x，交换分子和分母会使答案变号。"
  },
  "b1-6-108": {
    "pending": false,
    "level": "基础",
    "prompt": "曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mi>x</mi><mi>ln</mi><mi>x</mi></mrow></math></span>的凹区间是______.",
    "formula": "",
    "result": "(0,+∞)",
    "gradingMode": "self",
    "hint": "按复习大纲，二阶导数为正时曲线为凹。",
    "steps": [
      "ln x 要求 x＞0，先把定义域限定在正半轴。",
      "对 x ln x 用乘积法则，得到 y′=ln x+x·(1/x)=ln x+1。",
      "再求导得 y″=1/x，在定义域内恒正，故整个 (0,+∞) 都是凹区间。"
    ],
    "verification": "当 0＜a＜b 时，切线斜率差为 ln b−ln a=ln(b/a)＞0，斜率一直增大，与下凸形状一致。",
    "note": "不能因为代入 0 时极限存在，就把 0 纳入原函数定义域。"
  },
  "b1-6-109": {
    "pending": false,
    "level": "进阶",
    "prompt": "曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mfrac><mrow><mi>x</mi><mo>+</mo><mn>1</mn></mrow><mrow><msup><mi>x</mi><mn>2</mn></msup></mrow></mfrac><mo>+</mo><mn>1</mn></mrow></math></span>的渐近线方程为______. 按竖直、水平的顺序填写常数。",
    "formula": "",
    "blanks": [
      {
        "label": "竖直线 x",
        "answer": "0"
      },
      {
        "label": "水平线 y",
        "answer": "1"
      }
    ],
    "gradingMode": "numeric",
    "hint": "分别考察分母为 0 的位置及无穷远处。",
    "steps": [
      "分母在 x=0 处为零而分子趋于 1，分式两侧均趋于正无穷，故有竖直线 x=0。",
      "把函数写成 1/x+1/x²+1。趋于正负无穷时前两项都趋于 0。",
      "所以水平渐近线为 y=1，函数不再有非水平的斜渐近线。"
    ],
    "verification": "x²y=x+1+x² 在 0 处趋于 1，确认发散。取 x=100，y=1.0101，接近 1。",
    "note": "写成完整方程时，应分别写 x=0 和 y=1，不要把常数的位置写反。"
  },
  "b1-6-110": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mrow><mo>−</mo><mn>1</mn></mrow><mn>1</mn></msubsup><mfrac><mrow><mi>sin</mi><mi>x</mi><mi>tan</mi><msup><mi>x</mi><mn>2</mn></msup></mrow><mrow><mi>cos</mi><mi>x</mi><mo>+</mo><mn>1</mn></mrow></mfrac><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo></mrow></math>",
    "blanks": [
      {
        "label": "积分值",
        "answer": "0"
      }
    ],
    "gradingMode": "numeric",
    "hint": "注意 tan 的自变量是 x²。",
    "steps": [
      "在 [−1,1] 上，0≤x²≤1＜π/2，正切有定义，且 cos x+1 恒正。",
      "tan(x²) 为偶函数，sin x 为奇函数，分母为偶函数，所以整个商是连续奇函数。",
      "在对称区间 [−1,1] 上，奇函数的定积分为 0。"
    ],
    "verification": "令 x=−t 替换整个积分变量，换限后被积式变成相反数，得到 I=−I，故 I=0。",
    "note": "判奇偶前要先确认正切没有越过不连续点。"
  },
  "b1-6-111.1": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>n</mi><mo>→</mo><mo>∞</mo></mrow></munder><mo>(</mo><mfrac><mrow><mn>1</mn></mrow><mrow><msup><mi>n</mi><mn>2</mn></msup></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>2</mn></mrow><mrow><msup><mi>n</mi><mn>2</mn></msup></mrow></mfrac><mo>+</mo><mo>⋯</mo><mo>+</mo><mfrac><mrow><mi>n</mi></mrow><mrow><msup><mi>n</mi><mn>2</mn></msup></mrow></mfrac><mo>)</mo></mrow></math>",
    "result": "1/2",
    "gradingMode": "self",
    "hint": "先把 n 项相加，再对整体求极限。",
    "steps": [
      "每一项分母都是 n²，所以和为 (1+2+⋯+n)/n²。",
      "将分子正序和倒序相加，每对为 n+1，共 n 对。原分子为 n(n+1)/2。",
      "除以 n² 得 (n+1)/(2n)=1/2+1/(2n)，令 n→∞ 得 1/2。"
    ],
    "verification": "原和也等于每段宽 1/n、右端点为 k/n 的矩形面积之和，极限为从 0 到 1 的 x 积分，即 1/2。",
    "note": "项数也随 n 增加，不能逐项取零再相加。"
  },
  "b1-6-111.2": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>sin</mi><mi>x</mi><mo>−</mo><mi>tan</mi><mi>x</mi></mrow><mrow><msup><mi>sin</mi><mn>3</mn></msup><mi>x</mi></mrow></mfrac></mrow></math>",
    "result": "−1/2",
    "gradingMode": "self",
    "hint": "先把正切改写成正弦除以余弦。",
    "steps": [
      "分子 sin x−tan x=sin x(cos x−1)/cos x。",
      "约去分母中的一因子 sin x，余下 (cos x−1)/(cos x sin²x)。",
      "利用 sin²x=(1−cos x)(1+cos x) 约分，得 −1/[cos x(1+cos x)]。",
      "令 x→0，得到 −1/(1×2)=−1/2。"
    ],
    "verification": "展开 sin x=x−x³/6+o(x³)，tan x=x+x³/3+o(x³)，相减得 −x³/2+o(x³)，分母与 x³ 等价。",
    "note": "分子是正弦减正切，化简后保留负号。"
  },
  "b1-6-112.1": {
    "pending": false,
    "level": "进阶",
    "prompt": "求下列函数的导数或微分.已知<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>e</mi><mrow><mi>sin</mi><mi>x</mi></mrow></msup><mo>+</mo><mi>x</mi><msqrt><mrow><mi>x</mi></mrow></msqrt></mrow></math></span>，求<span class=\"expr\"><math display=\"inline\"><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>y</mi></mrow></math></span>.",
    "formula": "",
    "result": "dy=[e^(sin x)cos x+(3/2)√x] dx",
    "gradingMode": "self",
    "hint": "分别处理指数的复合和根式幂函数。",
    "steps": [
      "先令 u=sin x，u′=cos x，因此第一项导数为 e^(sin x)cos x。",
      "第二项 x√x=x^(3/2)，按幂函数求导得 (3/2)√x。",
      "两项相加得到 y′，再乘 dx 得微分。双侧求导取 x＞0，0 处右导数为 1。"
    ],
    "verification": "用乘积法则对 x√x 求导，得到 √x+x/(2√x)=(3/2)√x。原点右差商中这一项为 √x，趋于 0。",
    "note": "指数是 sin x，它的导数 cos x 要乘在指数函数外面。"
  },
  "b1-6-112.2": {
    "pending": false,
    "level": "挑战",
    "prompt": "求下列函数的导数或微分.设<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mfrac><mrow><mo>(</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>1</mn><mo>)</mo><msqrt><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow></msqrt></mrow><mrow><msup><mrow><mo>(</mo><mi>x</mi><mo>−</mo><mn>1</mn><mo>)</mo></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math></span>，求<span class=\"expr\"><math display=\"inline\"><mrow><mfrac><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>y</mi></mrow><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></mfrac></mrow></math></span>.",
    "formula": "",
    "result": "y′=(−2x²−x+15)/[2√(x−2)(x−1)³]，x＞2",
    "gradingMode": "self",
    "hint": "把分母写成负次幂，然后用三个因子的乘积求导。",
    "steps": [
      "设 y=(2x+1)√(x−2)(x−1)^(−2)，三个因子的导数依次为 2、1/[2√(x−2)]、−2/(x−1)³。",
      "逐个因子求导得到 2√(x−2)/(x−1)²+(2x+1)/[2√(x−2)(x−1)²]−2(2x+1)√(x−2)/(x−1)³。",
      "通分到 2√(x−2)(x−1)³，分子为 4(x−2)(x−1)+(2x+1)(x−1)−4(2x+1)(x−2)。",
      "展开分子为 (4x²−12x+8)+(2x²−x−1)+(−8x²+12x+8)，合并得 −2x²−x+15。"
    ],
    "verification": "用对数求导得 y′/y=2/(2x+1)+1/[2(x−2)]−2/(x−1)。当 x=3 时，乘以 y=7/4 得 −3/8，与原结果相符。",
    "note": "根号在 x=2 时为零，此点右差商无有限极限，不能直接代入导数式。"
  },
  "b1-6-113.1": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><mo>∫</mo><mi>x</mi><mi>arctan</mi><mi>x</mi><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "[(x²+1)arctan x−x]/2+C",
    "gradingMode": "self",
    "hint": "对反正切求导，再把剩余分式拆开。",
    "steps": [
      "令 u=arctan x，dv=x dx，则 du=dx/(1+x²)，v=x²/2。",
      "分部积分得 (x²/2)arctan x−(1/2)∫x²/(1+x²)dx。",
      "将 x² 写成 (1+x²)−1，商变成 1−1/(1+x²)。它的原函数为 x−arctan x。",
      "代回得到 (x²/2)arctan x−x/2+(1/2)arctan x+C，合并即得结果。"
    ],
    "verification": "求导得 x arctan x+(x²+1)/[2(1+x²)]−1/2=x arctan x。",
    "note": "分部积分的减号作用于整个括号，最后的反正切项为正。"
  },
  "b1-6-113.2": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mn>4</mn><mn>9</mn></msubsup><mfrac><mrow><msqrt><mrow><mi>x</mi></mrow></msqrt></mrow><mrow><mi>x</mi><mo>(</mo><msqrt><mrow><mi>x</mi></mrow></msqrt><mo>+</mo><mn>1</mn><mo>)</mo></mrow></mfrac><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "2 ln(4/3)",
    "gradingMode": "self",
    "hint": "把 √x 换成 u 同步简化分子、分母和 dx。",
    "steps": [
      "令 u=√x，则 x=u²，dx=2u du。下限 4 对应 2，上限 9 对应 3。",
      "原分式乘微分变为 [u/(u²(u+1))]·2u du=2 du/(u+1)。",
      "从 2 到 3 积分，原函数为 2 ln(u+1)。上限减下限为 2 ln 4−2 ln 3=2 ln(4/3)。"
    ],
    "verification": "对 2 ln(√x+1) 求导得 1/[√x(√x+1)]。分子分母同乘 √x，正好得到题中分式。",
    "note": "分母为 x 乘以整个括号，换元后 x 应换成 u²。"
  },
  "b1-6-114": {
    "pending": false,
    "level": "进阶",
    "prompt": "求曲线<span class=\"expr\"><math display=\"inline\"><mrow><mo stretchy=\"true\">{</mo><mtable columnalign=\"left\"><mtr><mtd><mrow><mi>x</mi><mo>=</mo><mi>sin</mi><mi>t</mi></mrow></mtd></mtr><mtr><mtd><mrow><mi>y</mi><mo>=</mo><mi>cos</mi><mn>2</mn><mi>t</mi></mrow></mtd></mtr></mtable></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mi>t</mi><mo>=</mo><mfrac><mrow><mi>π</mi></mrow><mrow><mn>4</mn></mrow></mfrac></mrow></math></span>处的切线方程.",
    "formula": "",
    "result": "y=−2√2 x+2",
    "gradingMode": "self",
    "hint": "先用 t 求切点和两坐标变化率。",
    "steps": [
      "当 t=π/4，x=sin(π/4)=√2/2，y=cos(π/2)=0。",
      "对 t 求导，dx/dt=cos t，dy/dt=−2sin(2t)。",
      "代入得斜率 k=−2/(√2/2)=−2√2。",
      "用点斜式写出 y−0=−2√2(x−√2/2)，展开得到 y=−2√2 x+2。"
    ],
    "verification": "由 cos(2t)=1−2sin²t 消去 t，得 y=1−2x²，求导为 −4x。在切点代入也得 −2√2。",
    "note": "求 cos(2t) 的导数时要乘 2。切线要经过参数所确定的点。"
  },
  "b1-6-115": {
    "pending": false,
    "level": "进阶",
    "prompt": "如果<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo stretchy=\"true\">{</mo><mtable columnalign=\"left\"><mtr><mtd><mrow><msup><mi>e</mi><mrow><mi>a</mi><mi>x</mi></mrow></msup><mo>,</mo><mi>x</mi><mo>≤</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mi>b</mi><mo>(</mo><mn>1</mn><mo>−</mo><msup><mi>x</mi><mn>2</mn></msup><mo>)</mo><mo>,</mo><mi>x</mi><mo>&gt;</mo><mn>0</mn></mrow></mtd></mtr></mtable></mrow></math></span>处处可导，试确定<span class=\"expr\"><math display=\"inline\"><mrow><mi>a</mi><mo>,</mo><mi>b</mi></mrow></math></span>的值.",
    "formula": "",
    "result": "a=0，b=1",
    "gradingMode": "self",
    "hint": "两段各自光滑，只需保证在 0 处接得上且斜率相同。",
    "steps": [
      "在 0 处，f(0)=e⁰=1。右极限为 b(1−0)=b。可导必连续，故 b=1。",
      "左边函数 e^(ax) 的导数为 a e^(ax)，在 0 处左导数为 a。",
      "右边代入 b=1 后是 1−x²，右差商为 [(1−h²)−1]/h=−h，趋于 0。",
      "令左右导数相同，得到 a=0。其余点两段均可导，条件充分。"
    ],
    "verification": "代回后左支恒为 1，右支为 1−x²。在 0 处两支差为 x²，除以 x 后趋于 0，确认一阶相接。",
    "note": "先用连续性确定 b，不能把零点处左右两个表达式当成天然相等。"
  },
  "b1-6-116": {
    "pending": true,
    "reviewStatus": "verify"
  },
  "b1-6-117": {
    "pending": false,
    "level": "挑战",
    "prompt": "设函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mo>[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>]</mo></mrow></math></span>上连续，在<span class=\"expr\"><math display=\"inline\"><mrow><mo>(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>)</mo></mrow></math></span>内可导，且<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mn>1</mn><mo>)</mo><mo>=</mo><mn>0</mn></mrow></math></span>.证明：存在<span class=\"expr\"><math display=\"inline\"><mrow><mi>ξ</mi><mo>∈</mo><mo>(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>)</mo></mrow></math></span>，使得<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>′</mo><mo>(</mo><mi>ξ</mi><mo>)</mo><mo>=</mo><mo>−</mo><mfrac><mrow><mi>f</mi><mo>(</mo><mi>ξ</mi><mo>)</mo></mrow><mrow><mi>ξ</mi></mrow></mfrac></mrow></math></span>.",
    "formula": "",
    "result": "存在 ξ∈(0,1)，使 f′(ξ)=−f(ξ)/ξ",
    "gradingMode": "self",
    "hint": "把目标等式改写成乘积的导数为 0。",
    "steps": [
      "因为 ξ 在 (0,1) 内，可以同乘 ξ，目标变为 f(ξ)+ξ f′(ξ)=0。",
      "由乘积法则构造 g(x)=x f(x)，则 g′(x)=f(x)+x f′(x)。",
      "由题设 g 在 [0,1] 连续，在 (0,1) 可导，且 g(0)=0·f(0)=0，g(1)=f(1)=0。",
      "两端函数值相等，应用罗尔定理可得 ξ∈(0,1)，使 g′(ξ)=0。移项后除以 ξ，即得结论。"
    ],
    "verification": "另用拉格朗日中值定理，g 的割线斜率为 (0−0)/(1−0)=0，故某内点的导数必为 0。此时分母 ξ 确实非零。",
    "note": "不要求 f(0)=0。乘上 x 的作用就是让辅助函数在左端点也取零。"
  },
  "b1-6-118.1": {
    "pending": false,
    "level": "进阶",
    "prompt": "设平面图形D是由曲线<span class=\"expr\"><math display=\"inline\"><mrow><msup><mi>y</mi><mn>2</mn></msup><mo>=</mo><mn>2</mn><mi>x</mi></mrow></math></span>,直线<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>2</mn></mrow></math></span>与<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>轴所围成.计算该平面图形D的面积<span class=\"expr\"><math display=\"inline\"><mrow><mi>S</mi></mrow></math></span>；",
    "formula": "",
    "result": "S=8/3",
    "gradingMode": "self",
    "hint": "以 x 轴为边界，选取上半支与直线围成的一块。下半支与它对称。",
    "steps": [
      "由 y²=2x 得上半支 y=√(2x)，与 x 轴交于 (0,0)。在 x=2 时 y=2。",
      "竖直小条高度为 √(2x)，x 从 0 到 2。令 u=2x，得 dx=du/2，积分上下限换成 0 和 4。",
      "面积为从 0 到 4 的 √u 积分再乘 1/2，得到 (1/2)×(2/3)×4√4=8/3。"
    ],
    "verification": "用水平小条，y 从 0 到 2，宽度为 2−y²/2，积分得到 2y−y³/6，上限减下限为 4−8/6=8/3。",
    "note": "题目把 x 轴列为边界。任选上、下对称区域中的一块，面积相同，不要把两块相加。"
  },
  "b1-6-118.2": {
    "pending": false,
    "level": "进阶",
    "prompt": "设平面图形D是由曲线<span class=\"expr\"><math display=\"inline\"><mrow><msup><mi>y</mi><mn>2</mn></msup><mo>=</mo><mn>2</mn><mi>x</mi></mrow></math></span>,直线<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>2</mn></mrow></math></span>与<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>轴所围成.计算该平面图形D绕<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>轴旋转一周所得旋转体的体积<span class=\"expr\"><math display=\"inline\"><mrow><mi>V</mi></mrow></math></span>.",
    "formula": "",
    "result": "V=4π",
    "gradingMode": "self",
    "hint": "用竖直线段绕 x 轴生成圆盘，直接利用半径的平方。",
    "steps": [
      "曲线在 x 轴上的交点为原点，右端为 x=2。对 0≤x≤2，转动半径为 ∣y∣=√(2x)。",
      "圆盘面积为 πr²=π(√(2x))²=2πx。",
      "从 0 到 2 积分，原函数为 πx²，代入得 π×4−0=4π。"
    ],
    "verification": "水平壳半径为 y，长度为 2−y²/2，y 从 0 到 2。按壳法体积为 2π 乘以 y²−y⁴/8 的上下限差，即 2π(4−2)=4π。",
    "note": "y²=2x 已经给出半径的平方。上下两支绕 x 轴生成同一实体。"
  }
};
