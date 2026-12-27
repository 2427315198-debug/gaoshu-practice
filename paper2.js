"use strict";

// 第2套。沿用目录 ID，待核验项不含原文和答案。
const paper2Units = {
  "b1-2-19": {
    "pending": false,
    "level": "基础",
    "prompt": "下列极限的值为（　）。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mi>sin</mi><mi>x</mi><mo>·</mo><mi>cos</mi><mfrac><mrow><mn>2</mn></mrow><mrow><mi>x</mi></mrow></mfrac></mrow></math>",
    "options": [
      "<math display=\"block\"><mrow><mo>∞</mo></mrow></math>",
      "不存在",
      "1",
      "0"
    ],
    "answer": 3,
    "gradingMode": "choice",
    "hint": "把振荡的余弦夹在两个常数之间。",
    "steps": [
      "当 x≠0 时，2/x 虽然可能很大，但 ∣cos(2/x)∣≤1。",
      "于是乘积的绝对值不超过 ∣sin x∣，而 ∣sin x∣≤∣x∣。",
      "原式落在 −∣x∣ 与 ∣x∣ 之间。两端同时趋于 0，由夹逼定理选 D。"
    ],
    "verification": "若给定误差 ε＞0，只需让 0＜∣x∣＜ε，乘积的绝对值也小于 ε。",
    "note": "不能因为余弦本身没有极限，就断定整个乘积没有极限。"
  },
  "b1-2-20": {
    "pending": false,
    "level": "基础",
    "prompt": "函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mfrac><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>x</mi><mo>+</mo><mn>4</mn></mrow></mfrac></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>2</mn></mrow></math></span>处是（ ）.",
    "formula": "",
    "options": [
      "连续点",
      "可去间断点",
      "跳跃间断点",
      "第二类间断点"
    ],
    "answer": 3,
    "gradingMode": "choice",
    "hint": "把分母写成完全平方。",
    "steps": [
      "分母 x²−4x+4=(x−2)²，在 2 处为零，函数无定义。",
      "x≠2 时可约去一个 x−2，得到 1/(x−2)。",
      "从左侧趋近时分母为负且趋于零，从右侧趋近时为正且趋于零，两侧分别趋于负、正无穷。"
    ],
    "verification": "取 x=2±1/n，函数值为 ±n，随 n 增大没有有限极限，故是第二类间断点。",
    "note": "分子、分母都为零不代表可去，要看约分后还剩几个零因子。"
  },
  "b1-2-21": {
    "pending": false,
    "level": "基础",
    "prompt": "若<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>是可微函数，当<span class=\"expr\"><math display=\"inline\"><mrow><mi>Δ</mi><mi>x</mi><mo>→</mo><mn>0</mn></mrow></math></span>时，在点<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>处的<span class=\"expr\"><math display=\"inline\"><mrow><mi>Δ</mi><mi>y</mi><mo>−</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>y</mi></mrow></math></span>是关于<span class=\"expr\"><math display=\"inline\"><mrow><mi>Δ</mi><mi>x</mi></mrow></math></span>的（ ）.",
    "formula": "",
    "options": [
      "高阶无穷小",
      "等价无穷小",
      "低阶无穷小",
      "不可比较"
    ],
    "answer": 0,
    "gradingMode": "choice",
    "hint": "按可微的定义写出增量与微分。",
    "steps": [
      "Δy=f(x+Δx)−f(x)，微分 dy=f′(x)Δx，是增量的线性部分。",
      "两者相减并除以 Δx，得到 Δy/Δx−f′(x)。",
      "当 Δx→0，第一项按导数定义趋于 f′(x)，差趋于 0，因此余项比 Δx 高阶。"
    ],
    "verification": "例如 y=x² 时，Δy=2xΔx+(Δx)²，减去 dy 后再除以 Δx 得 Δx→0。",
    "note": "比较的是差与 Δx 的比值，不能把 Δy 和 dy 直接写成相等。"
  },
  "b1-2-22": {
    "pending": false,
    "level": "基础",
    "prompt": "函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mi>x</mi></mrow></mfrac></mrow></math></span>满足拉格朗日中值定理条件的区间是（ ）.",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><mo>[</mo><mo>−</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo>]</mo></mrow></math>",
      "<math display=\"block\"><mrow><mo>[</mo><mo>−</mo><mn>2</mn><mo>,</mo><mn>0</mn><mo>]</mo></mrow></math>",
      "<math display=\"block\"><mrow><mo>[</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>]</mo></mrow></math>",
      "<math display=\"block\"><mrow><mo>[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>]</mo></mrow></math>"
    ],
    "answer": 2,
    "gradingMode": "choice",
    "hint": "先找出 1/x 唯一没有定义的点。",
    "steps": [
      "拉格朗日中值定理要求闭区间上连续，开区间内可导。",
      "x=0 处分母为零。A 的内部含 0，B 和 D 的一个端点是 0，都不满足连续条件。",
      "C 的区间远离 0。函数在 [1,2] 上连续，在 (1,2) 内导数为 −1/x²，故选 C。"
    ],
    "verification": "割线斜率为 (1/2−1)/(2−1)=−1/2。解 −1/ξ²=−1/2 得 ξ=√2，确在区间内部。",
    "note": "端点可以不要求可导，但必须有定义且满足单侧连续。"
  },
  "b1-2-23": {
    "pending": false,
    "level": "基础",
    "prompt": "若<span class=\"expr\"><math display=\"inline\"><mrow><mo>∫</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo><msup><mi>e</mi><mrow><mn>2</mn><mi>x</mi></mrow></msup><mo>+</mo><mi>x</mi><mo>+</mo><mi>C</mi></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo></mrow></math></span>（ ）.",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><mn>2</mn><mi>x</mi><msup><mi>e</mi><mrow><mn>2</mn><mi>x</mi></mrow></msup><mo>(</mo><mn>1</mn><mo>+</mo><mi>x</mi><mo>)</mo></mrow></math>",
      "<math display=\"block\"><mrow><mn>2</mn><msup><mi>e</mi><mrow><mn>2</mn><mi>x</mi></mrow></msup></mrow></math>",
      "<math display=\"block\"><mrow><msup><mi>e</mi><mrow><mn>2</mn><mi>x</mi></mrow></msup></mrow></math>",
      "<math display=\"block\"><mrow><mn>2</mn><msup><mi>e</mi><mrow><mn>2</mn><mi>x</mi></mrow></msup><mo>+</mo><mn>1</mn></mrow></math>"
    ],
    "answer": 3,
    "gradingMode": "choice",
    "hint": "对不定积分等式两边求导。",
    "steps": [
      "左边求导后还原为被积函数 f(x)。",
      "右边指数为 2x，导数为 2，所以 e^(2x) 的导数是 2e^(2x)。",
      "x 的导数为 1，常数 C 的导数为 0。相加得 f(x)=2e^(2x)+1。"
    ],
    "verification": "令 u=2x，2 dx=du，积分 2e^(2x) 得 e^(2x)，再积分 1 得 x，补上 C 后与原式一致。",
    "note": "求导时既要乘内层导数 2，也要保留 x 求导产生的 1。"
  },
  "b1-2-24": {
    "pending": false,
    "level": "进阶",
    "prompt": "在下列等式中，正确的结果是（ ）.",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><mo>∫</mo><mi>f</mi><mo>′</mo><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math>",
      "<math display=\"block\"><mrow><mo>∫</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math>",
      "<math display=\"block\"><mrow><mfrac><mrow><mi>d</mi></mrow><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></mfrac><mo>∫</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math>",
      "<math display=\"block\"><mrow><mi>d</mi><mo>∫</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math>"
    ],
    "answer": 2,
    "gradingMode": "choice",
    "hint": "区别求导符号 d/dx 与微分符号 d。",
    "steps": [
      "设 F′(x)=f(x)，则 ∫f(x)dx=F(x)+C。",
      "对这个式子求导得 F′(x)+0=f(x)，所以 C 正确。",
      "A 与 B 的不定积分都应写成 f(x)+C，省略了任意常数。",
      "D 对原函数取微分应得到 f(x)dx，右侧少了 dx。"
    ],
    "verification": "取 f(x)=x，则 ∫x dx=x²/2+C，求导是 x，取微分是 x dx，二者不同。",
    "note": "一个原函数和全部原函数的集合要区分。"
  },
  "b1-2-25": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>n</mi><mo>→</mo><mo>∞</mo></mrow></munder><mfrac><mrow><mn>6</mn><mi>n</mi><mo>+</mo><mn>4</mn></mrow><mrow><mn>2</mn><mi>n</mi><mo>−</mo><mn>1</mn></mrow></mfrac></mrow></math>",
    "blanks": [
      {
        "label": "极限",
        "answer": "3"
      }
    ],
    "gradingMode": "numeric",
    "hint": "把分子和分母同除以 n。",
    "steps": [
      "分子 (6n+4)/n=6+4/n。",
      "分母 (2n−1)/n=2−1/n。n→∞ 时，两个含 1/n 的项都趋于 0。",
      "分母极限为 2，可以直接相除，得到 6/2=3。"
    ],
    "verification": "原分式减去 3 得 7/(2n−1)，差趋于 0。",
    "note": "常数项要一起除以 n。"
  },
  "b1-2-26": {
    "pending": false,
    "level": "进阶",
    "prompt": "函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mi>ln</mi><mi>x</mi><mo>−</mo><mi>x</mi></mrow></math></span>在区间<span class=\"expr\"><math display=\"inline\"><mrow><mo>(</mo><mn>0</mn><mo>,</mo><mi>e</mi><mo>]</mo></mrow></math></span>上的最大值为______.",
    "formula": "",
    "blanks": [
      {
        "label": "最大值",
        "answer": "-1"
      }
    ],
    "gradingMode": "numeric",
    "hint": "在定义域内通过导数判断先增还是先减。",
    "steps": [
      "对 ln x−x 求导得 1/x−1=(1−x)/x。",
      "在 (0,1) 上分子为正，函数递增。在 (1,e] 上分子为负，函数递减。",
      "最大值出现在 x=1，代回得到 ln 1−1=−1。"
    ],
    "verification": "左端趋近 0 时函数趋于负无穷，右端为 1−e，约为 −1.718，也小于 −1。",
    "note": "题目要最大值，不能把取得最大值的位置 1 填进去。"
  },
  "b1-2-27": {
    "pending": false,
    "level": "进阶",
    "prompt": "曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>3</mn></msup><mo>−</mo><mn>5</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>3</mn><mi>x</mi><mo>+</mo><mn>5</mn></mrow></math></span>的拐点坐标为______. 请依次填入横、纵坐标。",
    "formula": "",
    "blanks": [
      {
        "label": "横坐标",
        "answer": "5/3"
      },
      {
        "label": "纵坐标",
        "answer": "20/27"
      }
    ],
    "gradingMode": "numeric",
    "hint": "找二阶导数变号的位置，再代回原函数。",
    "steps": [
      "逐项求导得 y′=3x²−10x+3，继续求导得 y″=6x−10。",
      "令 6x−10=0，解得 x=5/3。它左边二阶导数为负，右边为正，凹凸性改变。",
      "代回得 125/27−125/9+5+5=(125−375+270)/27=20/27。"
    ],
    "verification": "令 t=x−5/3，展开得 y=t³−(16/3)t+20/27。三次项在 t=0 两侧变号，曲线穿过该点切线。",
    "note": "求纵坐标时，−5×(5/3)² 的分母是 9。"
  },
  "b1-2-28": {
    "pending": false,
    "level": "基础",
    "prompt": "函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>3</mn></msup></mrow></math></span>当<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>2</mn><mo>,</mo><mi>Δ</mi><mi>x</mi><mo>=</mo><mn>0.01</mn></mrow></math></span>时的微分为______.",
    "formula": "",
    "blanks": [
      {
        "label": "dy",
        "answer": "0.12"
      }
    ],
    "gradingMode": "numeric",
    "hint": "微分等于导数乘以自变量的增量。",
    "steps": [
      "y=x³，故 y′=3x²。",
      "在 x=2 处，导数为 3×2²=12。",
      "令 dx=Δx=0.01，得到 dy=12×0.01=0.12。"
    ],
    "verification": "精确增量 (2.01)³−8=0.120601，去掉二次和三次项 0.000601 后恰好为 0.12。",
    "note": "dy 只保留一次项，与实际增量 Δy 有微小差别。"
  },
  "b1-2-29": {
    "pending": false,
    "level": "基础",
    "prompt": "定积分<span class=\"expr\"><math display=\"inline\"><mrow><msubsup><mo>∫</mo><mrow><mo>−</mo><mi>π</mi></mrow><mrow><mi>π</mi></mrow></msubsup><msup><mi>x</mi><mn>2</mn></msup><mi>sin</mi><mi>x</mi><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math></span>的值为______.",
    "formula": "",
    "blanks": [
      {
        "label": "积分值",
        "answer": "0"
      }
    ],
    "gradingMode": "numeric",
    "hint": "先检查积分区间是否关于 0 对称。",
    "steps": [
      "令 g(x)=x² sin x。平方是偶函数，正弦是奇函数。",
      "g(−x)=(−x)²sin(−x)=−x²sin x=−g(x)。",
      "区间 [−π,π] 对称且 g 连续，左右两段贡献互相抵消，积分为 0。"
    ],
    "verification": "左半段令 u=−x，换限后得到从 0 到 π 的 −u²sin u 积分，与右半段正好相反。",
    "note": "只有上下限互为相反数时才能直接套用这一结论。"
  },
  "b1-2-30": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><msubsup><mo>∫</mo><mn>0</mn><mi>x</mi></msubsup><msup><mi>e</mi><mi>t</mi></msup><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi></mrow><mrow><mi>x</mi></mrow></mfrac></mrow></math>",
    "blanks": [
      {
        "label": "极限",
        "answer": "1"
      }
    ],
    "gradingMode": "numeric",
    "hint": "先算上限为 x 的定积分。",
    "steps": [
      "e^t 的导数仍为 e^t，因此从 0 到 x 积分得到 e^x−e⁰=e^x−1。",
      "把结果代入原分式，得到 (e^x−1)/x。",
      "这正是 e^x 在 0 点的差商，其极限为 e⁰=1。"
    ],
    "verification": "也可用洛必达法则。分子分母都趋于 0，分别求导得 e^x 和 1，比值趋于 1。",
    "note": "积分下限代入给出 1，不能把这一项漏掉。"
  },
  "b1-2-31.1": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>1</mn></mrow></munder><mfrac><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>3</mn><mi>x</mi><mo>+</mo><mn>2</mn></mrow><mrow><mn>1</mn><mo>−</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></mfrac></mrow></math>",
    "result": "1/2",
    "gradingMode": "self",
    "hint": "利用平方差分解并约去零因子。",
    "steps": [
      "x=1 时分子分母都为零。分子分解为 (x−1)(x−2)。",
      "分母 1−x²=(1−x)(1+x)=−(x−1)(1+x)。",
      "在 x≠1 时约分得 (2−x)/(1+x)，再令 x→1 得 1/2。"
    ],
    "verification": "使用洛必达法则得到 (2x−3)/(−2x)，代入 1 为 (−1)/(−2)=1/2。",
    "note": "分母是 1−x²，约分时多出一个负号。"
  },
  "b1-2-31.2": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mrow><msup><mn>0</mn><mo>+</mo></msup></mrow></mrow></munder><msup><mi>x</mi><mrow><mi>sin</mi><mi>x</mi></mrow></msup></mrow></math>",
    "result": "1",
    "gradingMode": "self",
    "hint": "对正数取自然对数，把指数移到前面。",
    "steps": [
      "x 从右边趋于 0，令 y=x^(sin x)，则 ln y=sin x·ln x。",
      "将它改写为 (sin x/x)·(x ln x)，第一个因子趋于 1。",
      "把 x ln x 写成 ln x/(1/x)。它属于无穷比无穷，分别求导得到 (1/x)/(−1/x²)=−x→0。",
      "故 ln y→0，取指数得 y→e⁰=1。"
    ],
    "verification": "在 0 与 1 之间有 0＜sin x＜x，从而 x^x≤y≤1。由 x ln x→0，左端也趋于 1。",
    "note": "0 的 0 次幂型需先算极限，且实对数要求从右边趋近。"
  },
  "b1-2-31.3": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>tan</mi><mi>x</mi></mrow><mrow><mi>tan</mi><mn>3</mn><mi>x</mi></mrow></mfrac></mrow></math>",
    "result": "1/3",
    "gradingMode": "self",
    "hint": "分别补出 tan u/u 的标准极限。",
    "steps": [
      "将原式写成 [tan x/x]·[3x/tan(3x)]·(1/3)。",
      "因为 tan u/u=(sin u/u)/cos u→1，前两个因子都趋于 1。",
      "因此原极限为 1×1×1/3=1/3。"
    ],
    "verification": "分子分母同趋于 0，分别求导得到 [1/cos²x]/[3/cos²(3x)]，代入 0 仍为 1/3。",
    "note": "分母是 tan(3x)，自变量的系数 3 不能丢。"
  },
  "b1-2-31.4": {
    "pending": false,
    "level": "挑战",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><msubsup><mo>∫</mo><mn>0</mn><mrow><msup><mi>x</mi><mn>2</mn></msup></mrow></msubsup><msup><mi>e</mi><mrow><msup><mi>t</mi><mn>2</mn></msup></mrow></msup><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi></mrow><mrow><msubsup><mo>∫</mo><mn>0</mn><mi>x</mi></msubsup><mi>t</mi><msup><mi>e</mi><mrow><mn>2</mn><msup><mi>t</mi><mn>2</mn></msup></mrow></msup><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi></mrow></mfrac></mrow></math>",
    "result": "2",
    "gradingMode": "self",
    "hint": "先识别 0/0 型，再分别求两个积分的导数。",
    "steps": [
      "当 x→0 时两个积分区间都缩到零，分子分母都趋于 0。",
      "分子上限是 x²，先把 t 换成 x²，再乘上限的导数 2x，得到 2x e^(x⁴)。",
      "分母上限是 x，导数为 x e^(2x²)，在去掉 0 的邻域内不为 0。",
      "由洛必达法则，约去 x 得 2e^(x⁴−2x²)，令 x→0 得 2。"
    ],
    "verification": "分子除以 x² 是 e^(t²) 在短区间的平均值，趋于 1。分母直接积分为 (e^(2x²)−1)/4，与 x²/2 等价，故比值趋于 2。",
    "note": "分子里出现的是 (x²)²，分母被积函数前还有 t。"
  },
  "b1-2-32": {
    "pending": false,
    "level": "进阶",
    "prompt": "求由方程<span class=\"expr\"><math display=\"inline\"><mrow><msup><mi>e</mi><mi>y</mi></msup><mo>+</mo><mi>x</mi><mi>y</mi><mo>−</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>x</mi></mrow></msup><mo>=</mo><mn>0</mn></mrow></math></span>所确定的隐函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>的导数.",
    "formula": "",
    "result": "y′=−(y+e^(−x))/(e^y+x)",
    "gradingMode": "self",
    "hint": "求导时把 y 看成随 x 变化的函数。",
    "steps": [
      "e^y 的导数为 e^y·y′，乘积 xy 的导数为 y+xy′。",
      "−e^(−x) 求导得到 +e^(−x)。等号右边常数 0 的导数为 0。",
      "整理得 (e^y+x)y′=−y−e^(−x)。在 e^y+x≠0 处两边同除得到所求导数。"
    ],
    "verification": "把结论代入导数等式，左边为 −y−e^(−x)+y+e^(−x)=0。",
    "note": "负指数求导有负号，与原式前的负号抵消。"
  },
  "b1-2-33": {
    "pending": false,
    "level": "进阶",
    "prompt": "求函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mn>2</mn><msup><mi>x</mi><mn>3</mn></msup><mo>−</mo><mn>9</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>12</mn><mi>x</mi><mo>−</mo><mn>3</mn></mrow></math></span>的单调区间.",
    "formula": "",
    "result": "递增区间 (−∞,1)、(2,+∞)，递减区间 (1,2)",
    "gradingMode": "self",
    "hint": "先求驻点，再分段判断导数符号。",
    "steps": [
      "求导得 f′(x)=6x²−18x+12=6(x−1)(x−2)。",
      "令导数等于 0，解得 1、2。它们将数轴分成三段。",
      "x＜1 时两因子均负，乘积为正。1＜x＜2 时一正一负，乘积为负。x＞2 时两因子均正。",
      "因此左右两段递增，中间一段递减，各段可在相邻端纳入驻点。"
    ],
    "verification": "在三段各取 0、3/2、3，导数依次为 12、−3/2、12，符合判断。",
    "note": "两个递增区间要分别列出，不能说函数在它们的并集上整体递增。"
  },
  "b1-2-34.1": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><mo>∫</mo><mi>x</mi><msup><mi>e</mi><mrow><msup><mi>x</mi><mn>2</mn></msup></mrow></msup><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "e^(x²)/2+C",
    "gradingMode": "self",
    "hint": "指数 x² 的微分正好含因子 x。",
    "steps": [
      "令 u=x²，求微分得 du=2x dx。",
      "所以 x dx=du/2，积分化为 (1/2)∫e^u du。",
      "e^u 的原函数为 e^u，代回得到 e^(x²)/2+C。"
    ],
    "verification": "对结果求导，得 e^(x²)·2x/2=xe^(x²)。",
    "note": "换元后需保留 1/2，并补上积分常数。"
  },
  "b1-2-34.2": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><mo>∫</mo><mi>x</mi><mi>ln</mi><mi>x</mi><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "x² ln x/2−x²/4+C，x＞0",
    "gradingMode": "self",
    "hint": "把 ln x 求导，让它与 x² 约分。",
    "steps": [
      "令 u=ln x，dv=x dx，则 du=dx/x，v=x²/2。",
      "按 ∫u dv=uv−∫v du，得到 (x²/2)ln x−∫(x²/2)(1/x)dx。",
      "余下的积分是 ∫(x/2)dx=x²/4，故结果为 (x²/2)ln x−x²/4+C。"
    ],
    "verification": "求导得到 x ln x+x/2−x/2=x ln x。",
    "note": "分部积分中第二项前面是减号，且 ln x 要求 x＞0。"
  },
  "b1-2-34.3": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><mo>∫</mo><mfrac><mrow><mi>x</mi></mrow><mrow><msqrt><mrow><mn>1</mn><mo>+</mo><mi>x</mi></mrow></msqrt></mrow></mfrac><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "(2/3)(1+x)√(1+x)−2√(1+x)+C",
    "gradingMode": "self",
    "hint": "令根号整体等于 u，同时替换 x 和 dx。",
    "steps": [
      "在 x＞−1 上令 u=√(1+x)，则 x=u²−1，dx=2u du。",
      "代入得 ∫[(u²−1)/u]·2u du=2∫(u²−1)du。",
      "逐项积分得 2u³/3−2u+C，代回 u=√(1+x) 即为结果。"
    ],
    "verification": "直接求导得 √(1+x)−1/√(1+x)，通分后恰为 x/√(1+x)。",
    "note": "根号在分母，x=−1 不能取。"
  },
  "b1-2-34.4": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mrow><mo>−</mo><mn>1</mn></mrow><mn>2</mn></msubsup><mo>∣</mo><mi>x</mi><mo>∣</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "5/2",
    "gradingMode": "self",
    "hint": "在绝对值内的式子变号处拆开积分。",
    "steps": [
      "在 [−1,0] 内 ∣x∣=−x，在 [0,2] 内 ∣x∣=x。",
      "左段原函数是 −x²/2，代入上、下限相减为 0−(−1/2)=1/2。",
      "右段原函数是 x²/2，代入得 4/2−0=2。相加得 1/2+2=5/2。"
    ],
    "verification": "图形是两个直角三角形，面积分别是 1×1/2 和 2×2/2，总面积为 5/2。",
    "note": "区间两边长度不同，不能只算一段再乘 2。"
  },
  "b1-2-34.5": {
    "pending": false,
    "level": "挑战",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mrow><mfrac><mrow><mn>3</mn></mrow><mrow><mn>4</mn></mrow></mfrac></mrow><mn>1</mn></msubsup><mfrac><mrow><mn>1</mn></mrow><mrow><msqrt><mrow><mn>1</mn><mo>−</mo><mi>x</mi></mrow></msqrt><mo>+</mo><mn>1</mn></mrow></mfrac><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "1−2 ln(3/2)",
    "gradingMode": "self",
    "hint": "把 √(1−x) 换成 u，上下限随之反向。",
    "steps": [
      "令 u=√(1−x)，于是 x=1−u²，dx=−2u du。",
      "下限 x=3/4 对应 u=1/2，上限 x=1 对应 u=0。交换上下限消掉负号。",
      "新积分从 0 到 1/2，被积函数为 2u/(1+u)=2−2/(1+u)。",
      "原函数为 2u−2 ln(1+u)，上限给出 1−2 ln(3/2)，下限为 0。"
    ],
    "verification": "取 G(x)=−2√(1−x)+2 ln(1+√(1−x))。令 u=√(1−x)，有 G′=(−2+2/(1+u))·(−1/(2u))=1/(1+u)，两端差也相符。",
    "note": "分母是 √(1−x)+1，最后的 1 在根号外。"
  },
  "b1-2-35": {
    "pending": false,
    "level": "进阶",
    "prompt": "证明方程<span class=\"expr\"><math display=\"inline\"><mrow><msup><mi>x</mi><mn>5</mn></msup><mo>−</mo><mn>3</mn><mi>x</mi><mo>=</mo><mn>1</mn></mrow></math></span>在区间<span class=\"expr\"><math display=\"inline\"><mrow><mo>[</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>]</mo></mrow></math></span>至少有一个实根.",
    "formula": "",
    "result": "存在 ξ∈(1,2)，使 ξ⁵−3ξ=1",
    "gradingMode": "self",
    "hint": "把问题改写成连续函数是否经过零点。",
    "steps": [
      "令 g(x)=x⁵−3x−1。原方程成立等价于 g(x)=0。",
      "多项式在 [1,2] 上连续。代入左端得 g(1)=1−3−1=−3。",
      "代入右端得 g(2)=32−6−1=25。两端异号，0 在两个函数值之间。",
      "由零点定理，存在 ξ∈(1,2) 满足 g(ξ)=0，移项即得原结论。"
    ],
    "verification": "g(1.3)=−1.18707，g(1.4)=0.17824，根还可定位在更小区间 (1.3,1.4)。",
    "note": "端点异号要配合区间上的连续性，不能只列两个数就结束。"
  },
  "b1-2-36.1": {
    "pending": false,
    "level": "基础",
    "prompt": "设平面图形D是由曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></math></span>,直线<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>2</mn></mrow></math></span>与<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>轴所围成：计算该平面图形D的面积<span class=\"expr\"><math display=\"inline\"><mrow><mi>S</mi></mrow></math></span>；",
    "formula": "",
    "result": "S=8/3",
    "gradingMode": "self",
    "hint": "使用竖直小条，先找抛物线与横轴的交点。",
    "steps": [
      "令 x²=0 得 x=0，另一条边界是 x=2，横坐标范围为 [0,2]。",
      "上边界为 x²，下边界为 0，所以面积为从 0 到 2 对 x² 积分。",
      "原函数为 x³/3，上限代入为 8/3，下限为 0，相减得 8/3。"
    ],
    "verification": "按 y 切片，y 从 0 到 4，宽为 2−√y。积分得 2y−(2/3)y√y，代入得到 8−16/3=8/3。",
    "note": "区域只在第一象限，不能把另一支抛物线也算进去。"
  },
  "b1-2-36.2": {
    "pending": false,
    "level": "进阶",
    "prompt": "设平面图形D是由曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></math></span>,直线<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>2</mn></mrow></math></span>与<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>轴所围成：计算该平面图形D绕<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi></mrow></math></span>轴旋转一周所得的旋转体体积<span class=\"expr\"><math display=\"inline\"><mrow><mi>V</mi></mrow></math></span>.",
    "formula": "",
    "result": "V=8π",
    "gradingMode": "self",
    "hint": "绕 y 轴旋转时，用水平小条形成圆环。",
    "steps": [
      "在原图形中，y 从 0 到 4。固定 y 后，x 从 √y 到 2。",
      "绕 y 轴转一周，外半径是 2，内半径是 √y，所以圆环面积为 π(4−y)。",
      "从 0 到 4 积分，原函数为 π(4y−y²/2)，代入得 π(16−8)=8π。"
    ],
    "verification": "竖直小条形成圆柱壳。半径 x、高 x²，体积为 2π 乘以从 0 到 2 的 x³ 积分，即 2π×16/4=8π。",
    "note": "旋转轴是 y 轴。水平截面中间有孔，须减去内圆面积。"
  }
};
