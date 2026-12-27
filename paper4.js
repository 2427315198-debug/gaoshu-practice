"use strict";

// 第4套。沿用目录 ID，待核验项不含原文和答案。
const paper4Units = {
  "b1-4-58": {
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
  "b1-4-59": {
    "pending": false,
    "level": "进阶",
    "prompt": "函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo stretchy=\"true\">{</mo><mtable columnalign=\"left\"><mtr><mtd><mrow><mfrac><mrow><msqrt><mrow><mn>1</mn><mo>+</mo><mi>x</mi></mrow></msqrt><mo>−</mo><msqrt><mrow><mn>1</mn><mo>−</mo><mi>x</mi></mrow></msqrt></mrow><mrow><mi>x</mi></mrow></mfrac><mo>,</mo><mi>x</mi><mo>≠</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mi>k</mi><mo>,</mo><mi>x</mi><mo>=</mo><mn>0</mn></mrow></mtd></mtr></mtable></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></math></span>处连续，那么k等于（ ）.",
    "formula": "",
    "options": [
      "0",
      "1",
      "<math display=\"block\"><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>",
      "2"
    ],
    "answer": 1,
    "gradingMode": "choice",
    "hint": "先把两个根号的差有理化。",
    "steps": [
      "在 x≠0 时，将分子分母同乘 √(1+x)+√(1−x)。",
      "分子为 (1+x)−(1−x)=2x，约掉分母的 x 后得到 2/[√(1+x)+√(1−x)]。",
      "令 x→0，极限为 2/(1+1)=1。连续要求 f(0)=k=1，故选 B。"
    ],
    "verification": "分别对原分子分母求导，得到 1/[2√(1+x)]+1/[2√(1−x)]，代入 0 也为 1。",
    "note": "减去第二个括号时，−x 变成了 +x。"
  },
  "b1-4-60": {
    "pending": false,
    "level": "进阶",
    "prompt": "若函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>在点<span class=\"expr\"><math display=\"inline\"><mrow><mi>a</mi></mrow></math></span>可导，则<span class=\"expr\"><math display=\"inline\"><mrow><munder><mo>lim</mo><mrow><mi>h</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>f</mi><mo>(</mo><mi>a</mi><mo>)</mo><mo>−</mo><mi>f</mi><mo>(</mo><mi>a</mi><mo>+</mo><mn>2</mn><mi>h</mi><mo>)</mo></mrow><mrow><mn>3</mn><mi>h</mi></mrow></mfrac><mo>=</mo></mrow></math></span>（ ）.",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><mo>−</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mi>f</mi><mo>′</mo><mo>(</mo><mi>a</mi><mo>)</mo></mrow></math>",
      "<math display=\"block\"><mrow><mo>−</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mi>f</mi><mo>′</mo><mo>(</mo><mi>a</mi><mo>)</mo></mrow></math>",
      "<math display=\"block\"><mrow><mfrac><mrow><mn>2</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mi>f</mi><mo>′</mo><mo>(</mo><mi>a</mi><mo>)</mo></mrow></math>",
      "<math display=\"block\"><mrow><mfrac><mrow><mn>3</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mi>f</mi><mo>′</mo><mo>(</mo><mi>a</mi><mo>)</mo></mrow></math>"
    ],
    "answer": 0,
    "gradingMode": "choice",
    "hint": "把分母配成真正的自变量增量 2h。",
    "steps": [
      "导数定义要求分子写为新函数值减旧函数值，先提取一个负号。",
      "原分式变成 (−2/3)·[f(a+2h)−f(a)]/(2h)。",
      "令 u=2h。随 h→0，u→0，后面的差商趋于 f′(a)，故选 A。"
    ],
    "verification": "代入线性函数 f(x)=x，原分式恒等于 −2h/(3h)=−2/3，正好对应系数 −2/3。",
    "note": "系数由增量 2h 除以 3h 得到，还要保留负号。"
  },
  "b1-4-61": {
    "pending": false,
    "level": "进阶",
    "prompt": "当<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></math></span>时，若<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>−</mo><mi>tan</mi><mi>x</mi></mrow></math></span>与<span class=\"expr\"><math display=\"inline\"><mrow><msup><mi>x</mi><mi>k</mi></msup></mrow></math></span>是同阶无穷小，则<span class=\"expr\"><math display=\"inline\"><mrow><mi>k</mi><mo>=</mo></mrow></math></span>（ ）.",
    "formula": "",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": 2,
    "gradingMode": "choice",
    "hint": "同阶要求两者相除趋于非零有限常数。",
    "steps": [
      "先尝试三次幂。对 (x−tan x)/x³ 用洛必达法则，得到 [1−1/cos²x]/(3x²)。",
      "利用 1/cos²x−1=tan²x，化为 −(1/3)(tan x/x)²，极限为 −1/3。",
      "一般的比值等于上述比值再乘 x^(3−k)。在四个选项中，只有 k=3 让它趋于非零有限数。"
    ],
    "verification": "用 tan x=x+x³/3+o(x³) 展开，差的首项为 −x³/3，再次确定是三阶。",
    "note": "同阶允许比值是负数，等价才要求比值为 1。"
  },
  "b1-4-62": {
    "pending": false,
    "level": "基础",
    "prompt": "设<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>在闭区间[a,b]上连续，则曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>与直线<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mi>a</mi><mo>,</mo><mi>x</mi><mo>=</mo><mi>b</mi></mrow></math></span>和<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math></span>所围成的平面图形的面积等于 （ ）.",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
      "<math display=\"block\"><mrow><mo>|</mo><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>|</mo></mrow></math>",
      "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mo>|</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>|</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
      "不确定"
    ],
    "answer": 2,
    "gradingMode": "choice",
    "hint": "将每个竖直小条的高度写为非负数。",
    "steps": [
      "在 f(x)≥0 的部分，图形在横轴上方，高度为 f(x)。",
      "在 f(x)＜0 的部分，高度为 0−f(x)=−f(x)。",
      "两种情况的高度都是 ∣f(x)∣，所以从 a 到 b 对 ∣f(x)∣ 积分，选择 C。"
    ],
    "verification": "用 f(x)=x、区间 [−1,1] 检查。两块三角形面积合计 1，而先积分再取绝对值会得到 0。",
    "note": "要在积分前对函数取绝对值，不能让上下两块先抵消。"
  },
  "b1-4-63": {
    "pending": false,
    "level": "基础",
    "prompt": "函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>ln</mi><mi>x</mi></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mo>[</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>]</mo></mrow></math></span>上满足拉格朗日定理结论的<span class=\"expr\"><math display=\"inline\"><mrow><mi>ξ</mi><mo>=</mo></mrow></math></span>（ ） .",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><mi>ln</mi><mn>2</mn></mrow></math>",
      "<math display=\"block\"><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mi>ln</mi><mn>2</mn></mrow></mfrac></mrow></math>",
      "1",
      "<math display=\"block\"><mrow><mo>−</mo><mi>ln</mi><mn>2</mn></mrow></math>"
    ],
    "answer": 1,
    "gradingMode": "choice",
    "hint": "用区间端点的割线斜率求中值。",
    "steps": [
      "ln x 在 [1,2] 上连续且在内部可导，导数为 1/x。",
      "割线斜率为 (ln 2−ln 1)/(2−1)=ln 2。",
      "中值定理给出 1/ξ=ln 2，故 ξ=1/ln 2，对应 B。"
    ],
    "verification": "ln 2≈0.6931，所以 ξ≈1.4427，位于 (1,2) 内，且倒数正是所需斜率。",
    "note": "ln 2 是斜率，要求的是横坐标 ξ。"
  },
  "b1-4-64": {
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
  "b1-4-65": {
    "pending": false,
    "level": "进阶",
    "prompt": "设曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mn>2</mn><mo>(</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo>)</mo><mo>(</mo><mi>x</mi><mo>+</mo><mn>3</mn><mo>)</mo></mrow><mrow><mi>x</mi><mo>−</mo><mn>1</mn></mrow></mfrac></mrow></math></span>，则其有（ ）条渐近线.",
    "formula": "",
    "options": [
      "0",
      "1      ",
      "2",
      "3"
    ],
    "answer": 2,
    "gradingMode": "choice",
    "hint": "分别找竖直和无穷远处的渐近线。",
    "steps": [
      "x=1 时分母为 0，分子为 2×(−1)×4=−8，故 x=1 是竖直渐近线。",
      "分子展开为 2x²+2x−12，写成 (x−1)(2x+4)−8。",
      "函数等于 2x+4−8/(x−1)。当 x 趋于正负无穷时，最后一项趋于 0，两端共用斜渐近线 y=2x+4。",
      "分母只有一个实根，且函数在两端都无界，没有水平渐近线，所以总共两条。"
    ],
    "verification": "斜率极限 f(x)/x→2，截距极限 f(x)−2x→4，与长除法一致。",
    "note": "同一条斜线在左右两端都接近时只能数一次。"
  },
  "b1-4-66": {
    "pending": false,
    "level": "基础",
    "prompt": "<span class=\"expr\"><math display=\"inline\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mo>∞</mo></mrow></munder><mfrac><mrow><mi>sin</mi><mi>x</mi></mrow><mrow><mi>x</mi></mrow></mfrac></mrow></math></span>的值为______.",
    "formula": "",
    "blanks": [
      {
        "label": "极限",
        "answer": "0"
      }
    ],
    "gradingMode": "numeric",
    "hint": "用分母无限增大压住正弦的振荡。",
    "steps": [
      "对任意实数 x 有 −1≤sin x≤1。",
      "取绝对值，得到 0≤∣sin x/x∣≤1/∣x∣。",
      "当 x 趋于无穷时，右边趋于 0，由夹逼定理原极限为 0。"
    ],
    "verification": "给定 ε＞0，当 ∣x∣＞1/ε 时，原分式的绝对值就小于 ε。",
    "note": "sin x/x 趋于 1 的条件是 x→0，本题趋于无穷。"
  },
  "b1-4-67": {
    "pending": false,
    "level": "进阶",
    "prompt": "设<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo stretchy=\"true\">{</mo><mtable columnalign=\"left\"><mtr><mtd><mrow><mfrac><mrow><msup><mi>e</mi><mrow><mn>2</mn><mi>x</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow><mrow><mi>k</mi><mi>x</mi></mrow></mfrac><mo>,</mo><mi>x</mi><mo>&gt;</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mn>1</mn><mo>−</mo><mi>x</mi><mo>,</mo><mi>x</mi><mo>≤</mo><mn>0</mn></mrow></mtd></mtr></mtable></mrow></math></span>在点<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></math></span>处连续，则<span class=\"expr\"><math display=\"inline\"><mrow><mi>k</mi></mrow></math></span>的值为______.",
    "formula": "",
    "blanks": [
      {
        "label": "k",
        "answer": "2"
      }
    ],
    "gradingMode": "numeric",
    "hint": "把右侧分式配成指数函数的基本极限。",
    "steps": [
      "0 属于第二段，f(0)=1−0=1，左极限也是 1。",
      "右侧分母为 kx，先要求 k≠0。将分式写成 (2/k)·[(e^(2x)−1)/(2x)]。",
      "当 x→0⁺ 时中括号趋于 1，右极限为 2/k。令 2/k=1，得 k=2。"
    ],
    "verification": "取 k=2，右侧分式是指数函数在 0 处、增量为 2x 的差商，趋于 1。",
    "note": "指数中的系数 2 也参与极限，不能漏掉。"
  },
  "b1-4-68": {
    "pending": false,
    "level": "进阶",
    "prompt": "求复合函数的值。",
    "formula": "<math display=\"block\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><msubsup><mo>∫</mo><mn>0</mn><mi>x</mi></msubsup><mi>sin</mi><mi>t</mi><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi><mo>,</mo><mtext>则</mtext><mi>f</mi><mo>[</mo><mi>f</mi><mo>(</mo><mfrac><mrow><mi>π</mi></mrow><mrow><mn>2</mn></mrow></mfrac><mo>)</mo><mo>]</mo><mtext>等</mtext><mtext>于</mtext></mrow></math>",
    "result": "1−cos 1",
    "gradingMode": "self",
    "hint": "先把积分函数算出来，再从里到外代入。",
    "steps": [
      "因为 −cos t 的导数为 sin t，故 f(x)=−cos x−(−cos 0)=1−cos x。",
      "内层 f(π/2)=1−cos(π/2)=1。",
      "再把 1 当作自变量，外层 f(1)=1−cos 1。"
    ],
    "verification": "直接将原积分上限换成 1，从 0 到 1 的正弦积分约为 0.459698，与答案一致。",
    "note": "两层 f 表示复合，不能当成相乘。角度采用弧度制。"
  },
  "b1-4-69": {
    "pending": false,
    "level": "进阶",
    "prompt": "已知参数方程，求下列导数。",
    "formula": "<math display=\"block\"><mrow><mo stretchy=\"true\">{</mo><mtable columnalign=\"left\"><mtr><mtd><mrow><mi>x</mi><mo>=</mo><mn>1</mn><mo>+</mo><msup><mi>t</mi><mn>2</mn></msup></mrow></mtd></mtr><mtr><mtd><mrow><mi>y</mi><mo>=</mo><mi>cos</mi><mi>t</mi></mrow></mtd></mtr></mtable></mrow></math><math display=\"block\"><mrow><mfrac><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>y</mi></mrow><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></mfrac><mo>=</mo></mrow></math>",
    "result": "dy/dx=−sin t/(2t)（t≠0），端点处右导数为 −1/2",
    "gradingMode": "self",
    "hint": "先分别对 t 求导，再用纵坐标变化率除以横坐标变化率。",
    "steps": [
      "由 x=1+t² 得 dx/dt=2t。由 y=cos t 得 dy/dt=−sin t。",
      "当 t≠0 时，可相除得到 dy/dx=(−sin t)/(2t)。",
      "t=0 时 x=1 为左端点。右差商为 (cos t−1)/t²，利用 1−cos t 与 t²/2 等价，得右导数 −1/2。"
    ],
    "verification": "消去参数得 y=cos(√(x−1))。求导得到 −sin(√(x−1))/(2√(x−1))，利用 sin t/t 为偶函数，两种参数符号都一致。",
    "note": "t=0 时 dx/dt=0，必须单独看差商，不能直接做除法。"
  },
  "b1-4-70": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mrow><mo>−</mo><mi>π</mi></mrow><mi>π</mi></msubsup><msup><mi>x</mi><mn>4</mn></msup><msup><mi>sin</mi><mn>3</mn></msup><mi>x</mi><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo></mrow></math>",
    "blanks": [
      {
        "label": "积分值",
        "answer": "0"
      }
    ],
    "gradingMode": "numeric",
    "hint": "判断四次幂与正弦三次幂的奇偶性。",
    "steps": [
      "x⁴ 在 x 变为 −x 时不变。",
      "sin³(−x)=[−sin x]³=−sin³x，乘上 x⁴ 后仍是奇函数。",
      "被积函数连续，积分区间 [−π,π] 对称，定积分等于 0。"
    ],
    "verification": "利用 sin³x=(3sin x−sin(3x))/4，拆出的两项乘 x⁴ 后也分别是奇函数，积分均为 0。",
    "note": "sin³x 指正弦值的三次方。"
  },
  "b1-4-71": {
    "pending": false,
    "level": "进阶",
    "prompt": "设<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>的一个原函数为<span class=\"expr\"><math display=\"inline\"><mrow><mi>ln</mi><msup><mi>x</mi><mn>2</mn></msup></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><mo>∫</mo><mi>f</mi><mo>′</mo><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo></mrow></math></span>______.",
    "formula": "",
    "result": "2/x+C，x≠0",
    "gradingMode": "self",
    "hint": "根据原函数条件先求出 f，再利用积分和求导互逆。",
    "steps": [
      "已知 F(x)=ln(x²)，它的定义域要求 x≠0。",
      "由链式法则，f(x)=F′(x)=2x/x²=2/x。",
      "因为 ∫f′(x)dx=f(x)+C，代入即得 2/x+C。零点两侧可分别选取常数。"
    ],
    "verification": "从 f(x)=2/x 求导得 −2/x²。按幂函数公式对 −2x^(−2) 积分，又得 2/x+C。",
    "note": "ln x² 是 ln(x²)，不要读成 (ln x)²。"
  },
  "b1-4-72": {
    "pending": false,
    "level": "进阶",
    "prompt": "函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>F</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><msubsup><mo>∫</mo><mn>1</mn><mi>x</mi></msubsup><mo>(</mo><mn>2</mn><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><msqrt><mrow><mi>t</mi></mrow></msqrt></mrow></mfrac><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi><mo>(</mo><mi>x</mi><mo>&gt;</mo><mn>0</mn><mo>)</mo></mrow></math></span>的单调减少区间为______. 分别填两个端点。",
    "formula": "",
    "blanks": [
      {
        "label": "左端点",
        "answer": "0"
      },
      {
        "label": "右端点",
        "answer": "1/4"
      }
    ],
    "gradingMode": "numeric",
    "hint": "先求变上限积分的导数，再解导数为负的不等式。",
    "steps": [
      "题设要求 x＞0。被积函数在正半轴连续，故 F′(x)=2−1/√x。",
      "要使 F′(x)＜0，须有 2＜1/√x。两边乘正数 √x 得 2√x＜1。",
      "所以 √x＜1/2，平方后为 x＜1/4。结合定义域，递减区间为 (0,1/4)，右端点也可纳入。"
    ],
    "verification": "先积分得 F(x)=2x−2√x，因为在 1 处该式为 0。求导仍得 2−1/√x，且取 x=1/16 时为 −2。",
    "note": "左端 0 不在原定义域内，填写端点数字不表示可取该点。"
  },
  "b1-4-73": {
    "pending": false,
    "level": "进阶",
    "prompt": "设函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>是由<span class=\"expr\"><math display=\"inline\"><mrow><mi>ln</mi><mi>y</mi><mo>=</mo><mi>x</mi><mi>y</mi><mo>+</mo><mi>cos</mi><mi>x</mi></mrow></math></span>确定,则<span class=\"expr\"><math display=\"inline\"><mrow><mrow><mi>y</mi><mo>′</mo></mrow><msub><mo>|</mo><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></msub><mo>=</mo></mrow></math></span>______.",
    "formula": "",
    "result": "e²",
    "gradingMode": "self",
    "hint": "先确定 x=0 对应的 y，再由隐函数方程求导。",
    "steps": [
      "令 x=0 得 ln y=cos 0=1，所以 y=e。",
      "对两边求导，左边为 y′/y，右边为 y+xy′−sin x。",
      "代入 (0,e)，得 y′/e=e，两边乘以 e 得 y′=e²。"
    ],
    "verification": "将方程整理成 y′=y(y−sin x)/(1−xy)，代入得 e(e−0)/(1−0)=e²。",
    "note": "ln y 的导数是 y′/y，xy 求导要用乘积法则。"
  },
  "b1-4-74.1": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>1</mn></mrow></munder><mfrac><mrow><msqrt><mrow><mi>x</mi><mo>+</mo><mn>3</mn></mrow></msqrt><mo>−</mo><mn>2</mn></mrow><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><mi>x</mi><mo>−</mo><mn>3</mn></mrow></mfrac></mrow></math>",
    "result": "1/16",
    "gradingMode": "self",
    "hint": "分母分解，分子有理化，找出共同的 x−1。",
    "steps": [
      "代入 1 是 0/0 型。先分解 x²+2x−3=(x−1)(x+3)。",
      "分子分母同乘 √(x+3)+2，分子变为 x+3−4=x−1。",
      "当 x≠1 时约去 x−1，剩下 1/[(x+3)(√(x+3)+2)]，代入 1 得 1/(4×4)=1/16。"
    ],
    "verification": "洛必达法则给出 [1/(2√(x+3))]/(2x+2)，在 1 处为 (1/4)/4=1/16。",
    "note": "分母原来的因子 x+3 不能随共轭式一起约掉。"
  },
  "b1-4-74.2": {
    "pending": false,
    "level": "挑战",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>x</mi><mo>(</mo><msup><mi>e</mi><mi>x</mi></msup><mo>+</mo><mn>1</mn><mo>)</mo><mo>−</mo><mn>2</mn><mo>(</mo><msup><mi>e</mi><mi>x</mi></msup><mo>−</mo><mn>1</mn><mo>)</mo></mrow><mrow><msup><mi>x</mi><mn>3</mn></msup></mrow></mfrac></mrow></math>",
    "result": "1/6",
    "gradingMode": "self",
    "hint": "先整体求导消去相减的低阶项。",
    "steps": [
      "分子分母都趋于 0。分子用乘积法则求导，得到 e^x+1+xe^x−2e^x=1+(x−1)e^x。",
      "分母求导为 3x²。代入 0 后仍是 0/0 型，可再用一次洛必达法则。",
      "分子再求导为 e^x+(x−1)e^x=xe^x，分母再求导为 6x。",
      "约掉 x，得到 e^x/6，极限为 1/6。"
    ],
    "verification": "把 e^x 展开至三次项，前一项为 2x+x²+x³/2+o(x³)，后一项为 2x+x²+x³/3+o(x³)。相减得首项 x³/6。",
    "note": "第一项是两个因子的乘积，每个都要轮流求导。"
  },
  "b1-4-74.3": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><msubsup><mo>∫</mo><mn>0</mn><mi>x</mi></msubsup><msup><mi>e</mi><mi>t</mi></msup><mi>sin</mi><msup><mi>t</mi><mn>2</mn></msup><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi></mrow><mrow><msup><mi>x</mi><mn>3</mn></msup></mrow></mfrac></mrow></math>",
    "result": "1/3",
    "gradingMode": "self",
    "hint": "用变上限积分求导把积分化成三角极限。",
    "steps": [
      "当 x→0 时，积分上下限重合，分母也趋于 0。",
      "分子导数为 e^x sin(x²)，分母导数为 3x²，在 x≠0 时非零。",
      "用洛必达法则后分式为 (e^x/3)·[sin(x²)/x²]，两个因子分别趋于 1/3 和 1。"
    ],
    "verification": "令 t=xu，除以 x³ 后在 [0,1] 上对 e^(xu)·u²·sin(x²u²)/(x²u²) 积分。两个额外因子一致趋于 1，剩下 u² 的积分为 1/3。",
    "note": "原式是 sin(t²)，上限求导无需再乘 2x。"
  },
  "b1-4-75.1": {
    "pending": false,
    "level": "进阶",
    "prompt": "求下列函数的导数或微分.<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>x</mi></mrow></msup><mi>sin</mi><mi>x</mi></mrow></math></span>，求<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>″</mo></mrow></math></span>.",
    "formula": "",
    "result": "y″=−2e^(−x)cos x",
    "gradingMode": "self",
    "hint": "把一阶导数先提取公因子，再做第二次乘积求导。",
    "steps": [
      "因为 (e^(−x))′=−e^(−x)，第一次求导得 y′=−e^(−x)sin x+e^(−x)cos x。",
      "整理为 y′=e^(−x)(cos x−sin x)。括号内导数为 −sin x−cos x。",
      "第二次求导得 y″=e^(−x)[−cos x+sin x−sin x−cos x]，化简为 −2e^(−x)cos x。"
    ],
    "verification": "用乘积二阶公式 u″v+2u′v′+uv″，第一项 e^(−x)sin x 与末项 −e^(−x)sin x 抵消，只余中间项。",
    "note": "第二次求导时指数函数仍应参与求导。"
  },
  "b1-4-75.2": {
    "pending": false,
    "level": "挑战",
    "prompt": "求下列函数的导数或微分.设函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>是由<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><msup><mi>y</mi><mn>2</mn></msup><mo>−</mo><msup><mi>e</mi><mrow><mi>x</mi><mi>y</mi></mrow></msup><mo>+</mo><mn>2</mn><mo>=</mo><mn>0</mn></mrow></math></span>确定,求<span class=\"expr\"><math display=\"inline\"><mrow><mfrac><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>y</mi></mrow><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></mfrac></mrow></math></span>.",
    "formula": "",
    "result": "y′=(y e^(xy)−y²)/(2xy−x e^(xy))，分母非零",
    "gradingMode": "self",
    "hint": "把含 y′ 的项收集到同一边。",
    "steps": [
      "对 xy² 用乘积法则，导数为 y²+2xyy′。",
      "对 −e^(xy) 用链式法则，导数为 −e^(xy)(y+xy′)。常数 2 的导数为 0。",
      "展开可得 y²+2xyy′−y e^(xy)−x e^(xy)y′=0。",
      "移项得到 (2xy−x e^(xy))y′=y e^(xy)−y²，系数非零时相除即得结果。"
    ],
    "verification": "记左端为 G，固定 y 求偏导得 Gₓ=y²−y e^(xy)，固定 x 求偏导得 Gᵧ=2xy−x e^(xy)。用 −Gₓ/Gᵧ 得到同式。",
    "note": "指数是整个 xy，求导时里面也要使用乘积法则。"
  },
  "b1-4-76.1": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><mo>∫</mo><msup><mi>e</mi><mrow><mi>sin</mi><mi>x</mi></mrow></msup><mi>cos</mi><mi>x</mi><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "e^(sin x)+C",
    "gradingMode": "self",
    "hint": "找到指数的导数作为换元因子。",
    "steps": [
      "令 u=sin x，则 du=cos x dx。",
      "原积分变为 ∫e^u du，其一个原函数为 e^u。",
      "把 u 换回 sin x，再加任意常数 C。"
    ],
    "verification": "对 e^(sin x)+C 求导得到 e^(sin x)cos x，回到原被积函数。",
    "note": "换完 du 后不再额外保留 cos x。"
  },
  "b1-4-76.2": {
    "pending": false,
    "level": "挑战",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><mo>∫</mo><mi>ln</mi><mo>(</mo><mi>x</mi><mo>+</mo><msqrt><mrow><mn>1</mn><mo>+</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></msqrt><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "x ln(x+√(1+x²))−√(1+x²)+C",
    "gradingMode": "self",
    "hint": "对对数做分部积分，先化简它的导数。",
    "steps": [
      "设 r=√(1+x²)，则 r＞∣x∣，所以 x+r 恒正。由链式法则 r′=x/r。",
      "令 u=ln(x+r)，则 u′=(1+x/r)/(x+r)=(r+x)/[r(x+r)]=1/r。",
      "取 dv=dx，v=x。用分部积分得到 x ln(x+r)−∫(x/r)dx。",
      "因为 r′=x/r，后一项的积分就是 r。换回 r 并补 C 得到结果。"
    ],
    "verification": "求导得到 ln(x+r)+x/r−r′，利用 r′=x/r，后两项抵消。",
    "note": "不要直接把对数拆成两项。对数的真数是整个和。"
  },
  "b1-4-76.3": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mn>0</mn><mn>4</mn></msubsup><mfrac><mrow><mi>x</mi><mo>+</mo><mn>2</mn></mrow><mrow><msqrt><mrow><mn>2</mn><mi>x</mi><mo>+</mo><mn>1</mn></mrow></msqrt></mrow></mfrac><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "22/3",
    "gradingMode": "self",
    "hint": "用根号本身换元，一次消去分母。",
    "steps": [
      "令 u=√(2x+1)，则 x=(u²−1)/2，dx=u du。下限 0 变成 1，上限 4 变成 3。",
      "分子 x+2=(u²+3)/2。分母的 u 与 dx 中的 u 相消，得到从 1 到 3 对 (u²+3)/2 积分。",
      "原函数为 u³/6+3u/2。上限得到 27/6+9/2=9，下限得到 1/6+3/2=5/3。",
      "相减为 9−5/3=22/3。"
    ],
    "verification": "把 x+2 写成 (2x+1)/2+3/2，拆开后分别积分可得 (2x+1)√(2x+1)/6+3√(2x+1)/2，代入 4 和 0 同样得到 22/3。",
    "note": "由 u²=2x+1 求微分得 2u du=2 dx，因此 dx 没有额外的 2。"
  },
  "b1-4-77": {
    "pending": false,
    "level": "进阶",
    "prompt": "证明方程<span class=\"expr\"><math display=\"inline\"><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>x</mi><mo>−</mo><mn>1</mn><mo>=</mo><mn>0</mn></mrow></math></span>有且只有一个小于<span class=\"expr\"><math display=\"inline\"><mrow><mn>1</mn></mrow></math></span>的正实根.",
    "formula": "",
    "result": "在 (0,1) 内有且仅有一个实根",
    "gradingMode": "self",
    "hint": "先用零点定理证明存在，再用单调性排除第二个根。",
    "steps": [
      "设 g(x)=x²+x−1。多项式在 [0,1] 连续，且 g(0)=−1，g(1)=1。",
      "两端异号，故存在 ξ∈(0,1) 使 g(ξ)=0。",
      "在 (0,1) 内有 g′(x)=2x+1＞0，故函数严格递增。若存在两个不同的根，右侧函数值应更大，不可能都为 0。",
      "结合存在性与至多一个根，即得唯一性。"
    ],
    "verification": "求根公式给出 (−1±√5)/2。因为 1＜√5＜3，正号对应的根在 (0,1)，负号对应负根。",
    "note": "只证明两端异号还不能说明根唯一。"
  },
  "b1-4-78.1": {
    "pending": false,
    "level": "进阶",
    "prompt": "求由曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></math></span>以及直线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mi>x</mi><mo>+</mo><mn>2</mn></mrow></math></span>所围的平面图形的面积.",
    "formula": "",
    "result": "S=9/2",
    "gradingMode": "self",
    "hint": "由两曲线交点确定积分范围，中间取一点判断上下。",
    "steps": [
      "令 x²=x+2，移项得到 (x−2)(x+1)=0，所以两个交点横坐标为 −1、2。",
      "在中间取 x=0，直线高度 2 大于抛物线高度 0，因此小条高度为 x+2−x²。",
      "从 −1 到 2 积分，原函数为 x²/2+2x−x³/3。",
      "上限给出 2+4−8/3=10/3，下限给出 1/2−2+1/3=−7/6。相减为 10/3+7/6=9/2。"
    ],
    "verification": "令 u=x+1，高度化为 u(3−u)。从 0 到 3 积分得到 3×9/2−27/3=9/2。",
    "note": "左端点是 −1，下限代入的整个结果要被减去。"
  },
  "b1-4-78.2": {
    "pending": true,
    "reviewStatus": "verify"
  }
};
