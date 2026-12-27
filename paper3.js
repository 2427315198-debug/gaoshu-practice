"use strict";

// 第3套。沿用目录 ID，待核验项不含原文和答案。
const paper3Units = {
  "b1-3-37": {
    "pending": false,
    "level": "基础",
    "prompt": "函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mfrac><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>1</mn></mrow><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>3</mn><mi>x</mi><mo>+</mo><mn>2</mn></mrow></mfrac></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>1</mn></mrow></math></span>处是（ ）.",
    "formula": "",
    "options": [
      "连续点",
      "可去间断点",
      "跳跃间断点",
      "第二类间断点"
    ],
    "answer": 1,
    "gradingMode": "choice",
    "hint": "查看零因子能否完全约掉。",
    "steps": [
      "x=1 时分子分母都为 0，原函数在这里无定义。",
      "因式分解得到 (x−1)(x+1)/[(x−1)(x−2)]。当 x 接近但不等于 1 时约去 x−1。",
      "将 1 代入剩下的 (x+1)/(x−2)，得 2/(−1)=−2。两侧极限相同且有限，选 B。"
    ],
    "verification": "补定义 f(1)=−2 后，函数在 1 附近等于连续函数 (x+1)/(x−2)，间断消失。",
    "note": "题目指定 x=1，分母另一零点 2 的类型不同。"
  },
  "b1-3-38": {
    "pending": false,
    "level": "进阶",
    "prompt": "函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo stretchy=\"true\">{</mo><mtable columnalign=\"left\"><mtr><mtd><mrow><mfrac><mrow><msup><mi>e</mi><mi>x</mi></msup><mo>−</mo><mn>1</mn></mrow><mrow><mi>x</mi></mrow></mfrac><mo>,</mo><mi>x</mi><mo>≠</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mn>1</mn><mo>,</mo><mi>x</mi><mo>=</mo><mn>0</mn></mrow></mtd></mtr></mtable></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></math></span>处（ ）.",
    "formula": "",
    "options": [
      "连续且取极大值",
      "连续且取极小值",
      "可导且导数为0",
      "可导且导数不为0"
    ],
    "answer": 3,
    "gradingMode": "choice",
    "hint": "先检查连续，再按定义求分界点导数。",
    "steps": [
      "由基本极限 (e^x−1)/x→1=f(0)，可知函数在 0 连续。",
      "在 0 处的差商为 [(e^h−1)/h−1]/h=(e^h−1−h)/h²。",
      "这是 0/0 型。由洛必达法则，分子分母分别求导得 (e^h−1)/(2h)，极限为 1/2。",
      "左右导数相同且非零，故选 D。"
    ],
    "verification": "泰勒展开 e^h=1+h+h²/2+o(h²)，代入差商只剩 1/2+o(1)。正斜率也排除极值点。",
    "note": "连续只表示函数值接得上，不能代替导数计算。"
  },
  "b1-3-39": {
    "pending": false,
    "level": "基础",
    "prompt": "<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo>|</mo><mi>x</mi><mo>−</mo><mn>2</mn><mo>|</mo></mrow></math></span>在点<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>2</mn></mrow></math></span>处的导数是（ ）.",
    "formula": "",
    "options": [
      "1",
      "0",
      "-1",
      "不存在"
    ],
    "answer": 3,
    "gradingMode": "choice",
    "hint": "分别计算尖点两侧的斜率。",
    "steps": [
      "f(2)=0，差商为 [f(2+h)−f(2)]/h=∣h∣/h。",
      "当 h＞0 时，分子等于 h，右导数为 1。",
      "当 h＜0 时，分子等于 −h，左导数为 −1。两边不同，选 D。"
    ],
    "verification": "2 的左侧是直线 y=2−x，右侧是 y=x−2，两条直线斜率恰为 −1 和 1。",
    "note": "函数值为零不表示导数为零。"
  },
  "b1-3-40": {
    "pending": false,
    "level": "基础",
    "prompt": "下列哪个函数不是<span class=\"expr\"><math display=\"inline\"><mrow><mi>sin</mi><mn>2</mn><mi>x</mi></mrow></math></span>的原函数（ ）.",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><msup><mi>cos</mi><mn>2</mn></msup><mi>x</mi></mrow></math>",
      "<math display=\"block\"><mrow><mo>−</mo><msup><mi>cos</mi><mn>2</mn></msup><mi>x</mi></mrow></math>",
      "<math display=\"block\"><mrow><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mi>cos</mi><mn>2</mn><mi>x</mi></mrow></math>",
      "<math display=\"block\"><mrow><msup><mi>sin</mi><mn>2</mn></msup><mi>x</mi></mrow></math>"
    ],
    "answer": 0,
    "gradingMode": "choice",
    "hint": "把四个候选函数逐个求导。",
    "steps": [
      "由二倍角公式 sin(2x)=2sin x cos x。A 的导数为 2cos x·(−sin x)=−sin(2x)。",
      "B 在 A 前多一个负号，故导数为 sin(2x)。",
      "C 的导数为 (−1/2)·[−2sin(2x)]=sin(2x)，D 的导数为 2sin x cos x，也符合。"
    ],
    "verification": "利用 sin²x=(1−cos(2x))/2 得 D=C+1/2，B=C−1/2，三者仅差常数。",
    "note": "题目问哪个不是原函数，要选不符合的一项。"
  },
  "b1-3-41": {
    "pending": false,
    "level": "基础",
    "prompt": "设<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mi>x</mi><mi>sin</mi><mi>x</mi></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>″</mo><mo>(</mo><mn>0</mn><mo>)</mo><mo>=</mo></mrow></math></span>（ ）.",
    "formula": "",
    "options": [
      "0",
      "-1",
      "2",
      "<math display=\"block\"><mrow><mo>−</mo><mi>x</mi><mi>sin</mi><mi>x</mi></mrow></math>"
    ],
    "answer": 2,
    "gradingMode": "choice",
    "hint": "对乘积连续求两次导数。",
    "steps": [
      "由 (uv)′=u′v+uv′ 得 y′=sin x+x cos x。",
      "再求导，第一项得 cos x，第二项得 cos x−x sin x，故 y″=2cos x−x sin x。",
      "令 x=0，得 2×1−0=2。本卷选项 C 为 2。"
    ],
    "verification": "用导数定义，[y′(h)−y′(0)]/h=sin h/h+cos h→1+1=2。",
    "note": "先完成两次求导，再代入 0。"
  },
  "b1-3-42": {
    "pending": false,
    "level": "基础",
    "prompt": "设<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>在闭区间<span class=\"expr\"><math display=\"inline\"><mrow><mo>[</mo><mi>a</mi><mo>,</mo><mi>b</mi><mo>]</mo></mrow></math></span>上连续，则<span class=\"expr\"><math display=\"inline\"><mrow><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>−</mo><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mi>f</mi><mo>(</mo><mi>t</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi></mrow></math></span>的值（ ）",
    "formula": "",
    "options": [
      "小于零",
      "等于零",
      "大于零",
      "不确定"
    ],
    "answer": 1,
    "gradingMode": "choice",
    "hint": "积分变量是临时的取值记号。",
    "steps": [
      "两项都是连续函数 f 在同一区间 [a,b] 上的定积分。",
      "把第一项里的 x 统一改名为 t，上下限和取值规则都不变。",
      "这时两项完全相同，同一个数减去自身为 0，选 B。"
    ],
    "verification": "若用同一组小区间和采样点作积分和，两组和逐项相减为零，取极限仍为零。",
    "note": "改名需要连同微分符号一起改，不能改变函数或积分区间。"
  },
  "b1-3-43": {
    "pending": false,
    "level": "基础",
    "prompt": "设函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mn>3</mn><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><mo>∫</mo><mi>f</mi><mo>′</mo><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo></mrow></math></span>（ ）.",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><mn>9</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><mi>x</mi></mrow></math>",
      "<math display=\"block\"><mrow><mn>9</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><mi>x</mi><mo>+</mo><mi>C</mi></mrow></math>",
      "<math display=\"block\"><mrow><mn>3</mn><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>C</mi></mrow></math>",
      "<math display=\"block\"><mrow><mn>3</mn><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></math>"
    ],
    "answer": 2,
    "gradingMode": "choice",
    "hint": "认清被积函数是 f′。",
    "steps": [
      "f(x)=3x³+x²，求导得 f′(x)=9x²+2x。",
      "逐项积分，∫9x² dx=3x³+C₁，∫2x dx=x²+C₂。",
      "常数相加仍为任意常数，得到 3x³+x²+C，选 C。"
    ],
    "verification": "对结果求导得到 9x²+2x，任意取 C 都成立。",
    "note": "D 只表示其中一个原函数。"
  },
  "b1-3-44": {
    "pending": false,
    "level": "进阶",
    "prompt": "设<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>a</mi><msup><mi>x</mi><mn>3</mn></msup><mo>−</mo><mn>6</mn><mi>a</mi><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>b</mi></mrow></math></span>在区间[-1,2]上的最大值为3，最小值为-29，又<span class=\"expr\"><math display=\"inline\"><mrow><mi>a</mi><mo>&gt;</mo><mn>0</mn></mrow></math></span>，则（ ）.",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><mi>a</mi><mo>=</mo><mn>2</mn><mo>,</mo><mi>b</mi><mo>=</mo><mo>−</mo><mn>29</mn></mrow></math>",
      "<span class=\"expr\"><math display=\"inline\"><mrow><mi>a</mi><mo>=</mo><mn>3</mn><mo>,</mo><mi>b</mi><mo>=</mo><mn>2</mn></mrow></math></span>",
      "<math display=\"block\"><mrow><mi>a</mi><mo>=</mo><mn>2</mn><mo>,</mo><mi>b</mi><mo>=</mo><mn>3</mn></mrow></math>",
      "以上都不对"
    ],
    "answer": 2,
    "gradingMode": "choice",
    "hint": "先判定函数增减，再比较两个端点。",
    "steps": [
      "求导得 f′=3ax²−12ax=3ax(x−4)。在 [−1,2] 上 x−4 为负，a 为正，导数符号与 x 相反。",
      "所以函数在 [−1,0] 递增，在 [0,2] 递减。最大值为 f(0)=b=3。",
      "两个端点分别为 f(−1)=b−7a，f(2)=b−16a。因为 a＞0，后者更小。",
      "由 3−16a=−29 得 16a=32，所以 a=2，故选 C。"
    ],
    "verification": "代回得到 f(−1)=−11、f(0)=3、f(2)=−29，符合最值要求。",
    "note": "另一个驻点 x=4 在区间外，不参与比较。"
  },
  "b1-3-45": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mo>∞</mo></mrow></munder><mfrac><mrow><mn>2</mn><msup><mi>x</mi><mn>3</mn></msup><mo>−</mo><mi>x</mi><mo>+</mo><mn>1</mn></mrow><mrow><mn>4</mn><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><mi>x</mi><mo>−</mo><mn>3</mn></mrow></mfrac></mrow></math>",
    "blanks": [
      {
        "label": "极限",
        "answer": "1/2"
      }
    ],
    "gradingMode": "numeric",
    "hint": "同除以最高次幂 x³。",
    "steps": [
      "分子除以 x³ 得 2−1/x²+1/x³。",
      "分母除以 x³ 得 4+1/x²−3/x³。",
      "当 x 趋于无穷，负次幂均趋于 0，故极限为 2/4=1/2。"
    ],
    "verification": "原分式减去 1/2 得 (−3x+5)/[2(4x³+x−3)]，差趋于零。",
    "note": "要确认分子分母次数相同再取系数比。"
  },
  "b1-3-46": {
    "pending": false,
    "level": "基础",
    "prompt": "函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo stretchy=\"true\">{</mo><mtable columnalign=\"left\"><mtr><mtd><mrow><mi>sin</mi><mn>2</mn><mi>x</mi><mo>,</mo><mi>x</mi><mo>&gt;</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mi>x</mi><mo>+</mo><mi>a</mi><mo>,</mo><mi>x</mi><mo>≤</mo><mn>0</mn></mrow></mtd></mtr></mtable></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></math></span>处连续，则常数<span class=\"expr\"><math display=\"inline\"><mrow><mi>a</mi></mrow></math></span>的值为______.",
    "formula": "",
    "blanks": [
      {
        "label": "a",
        "answer": "0"
      }
    ],
    "gradingMode": "numeric",
    "hint": "分界点两侧极限都应等于函数值。",
    "steps": [
      "0 属于 x≤0 的分支，故 f(0)=0+a=a。",
      "左极限为 0+a=a，右极限为 sin(2×0)=0。",
      "两侧相等要求 a=0，此时也等于 f(0)，满足连续条件。"
    ],
    "verification": "令 a=0，两侧都满足 ∣f(x)∣≤2∣x∣，所以极限为 0。",
    "note": "连续不要求左右斜率相等。"
  },
  "b1-3-47": {
    "pending": false,
    "level": "基础",
    "prompt": "设函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>sin</mi><mo>(</mo><mi>x</mi><mo>+</mo><mfrac><mrow><mi>π</mi></mrow><mrow><mn>4</mn></mrow></mfrac><mo>)</mo></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>′</mo><mo>(</mo><mfrac><mrow><mi>π</mi></mrow><mrow><mn>4</mn></mrow></mfrac><mo>)</mo><mo>=</mo></mrow></math></span>______.",
    "formula": "",
    "blanks": [
      {
        "label": "导数值",
        "answer": "0"
      }
    ],
    "gradingMode": "numeric",
    "hint": "先求复合函数导数，再代入角度。",
    "steps": [
      "令 u=x+π/4，则 u′=1。",
      "由链式法则，f′(x)=cos(x+π/4)·1。",
      "令 x=π/4，角度相加得 π/2，故导数为 cos(π/2)=0。"
    ],
    "verification": "该点差商为 [sin(π/2+h)−1]/h=(cos h−1)/h。由 1−cos h 与 h²/2 等价，差商趋于 0。",
    "note": "余弦中还要加上原来的 π/4。"
  },
  "b1-3-48": {
    "pending": false,
    "level": "进阶",
    "prompt": "椭圆<span class=\"expr\"><math display=\"inline\"><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><msup><mi>y</mi><mn>2</mn></msup><mo>=</mo><mn>27</mn></mrow></math></span>上横坐标与纵坐标相等的点处的切线斜率为______.",
    "formula": "",
    "blanks": [
      {
        "label": "斜率",
        "answer": "-1/2"
      }
    ],
    "gradingMode": "numeric",
    "hint": "先解出切点，再用隐函数求导。",
    "steps": [
      "在 x²+2y²=27 中令 x=y，得 3x²=27，两点为 (3,3) 和 (−3,−3)。",
      "等式两边对 x 求导得 2x+4yy′=0，移项后 y′=−x/(2y)。",
      "两点均满足 x=y≠0，约去共同因子得 −1/2。"
    ],
    "verification": "在这两点，椭圆法向量 (2x,4y) 与 (2,−1) 的点积为 4x−4y=0，后者的斜率正是 −1/2。",
    "note": "求 2y² 的导数不能漏 y′，也不能只检查正坐标点。"
  },
  "b1-3-49": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mrow><mo>−</mo><mi>π</mi></mrow><mi>π</mi></msubsup><mfrac><mrow><msup><mi>x</mi><mn>2</mn></msup><mi>sin</mi><mi>x</mi></mrow><mrow><mn>1</mn><mo>+</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></mfrac><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "blanks": [
      {
        "label": "积分值",
        "answer": "0"
      }
    ],
    "gradingMode": "numeric",
    "hint": "分开判断分子、分母的奇偶性。",
    "steps": [
      "x² 是偶函数，sin x 是奇函数，分子是奇函数。",
      "分母 1+x² 恒正且为偶函数，整个商连续且满足 g(−x)=−g(x)。",
      "区间 [−π,π] 对称，左右半段贡献抵消，积分为 0。"
    ],
    "verification": "左半段换元 t=−x，和右半段合并得到从 0 到 π 对 g(−t)+g(t)=0 积分。",
    "note": "先检查分母没有零点，确认积分存在。"
  },
  "b1-3-50": {
    "pending": false,
    "level": "进阶",
    "prompt": "设函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mi>y</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>是由<span class=\"expr\"><math display=\"inline\"><mrow><msup><mi>e</mi><mi>x</mi></msup><mo>−</mo><msup><mi>e</mi><mi>y</mi></msup><mo>=</mo><mi>sin</mi><mo>(</mo><mi>x</mi><mi>y</mi><mo>)</mo></mrow></math></span>确定,则<span class=\"expr\"><math display=\"inline\"><mrow><mrow><mi>y</mi><mo>′</mo></mrow><msub><mo>|</mo><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></msub><mo>=</mo></mrow></math></span>______.",
    "formula": "",
    "blanks": [
      {
        "label": "导数值",
        "answer": "1"
      }
    ],
    "gradingMode": "numeric",
    "hint": "先求 x=0 时的 y，再对方程求导。",
    "steps": [
      "代入 x=0 得 1−e^y=sin 0=0，故 e^y=1，y=0。",
      "左端求导得 e^x−e^y y′。右端先求 xy 的导数 y+xy′，再乘 cos(xy)。",
      "所以 e^x−e^y y′=cos(xy)(y+xy′)。代入 (0,0) 得 1−y′=0，故 y′=1。"
    ],
    "verification": "整理一般式 y′=[e^x−y cos(xy)]/[e^y+x cos(xy)]，原点分母和分子都为 1。",
    "note": "不能看到 x=0 就直接假设 y=0，应从原方程解出。"
  },
  "b1-3-51": {
    "pending": false,
    "level": "进阶",
    "prompt": "设函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>的一个原函数为<span class=\"expr\"><math display=\"inline\"><mrow><mi>cos</mi><mn>2</mn><mi>x</mi></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><mo>∫</mo><mi>f</mi><mo>′</mo><mo>(</mo><mn>2</mn><mi>x</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo></mrow></math></span>______.",
    "formula": "",
    "result": "−sin(4x)+C",
    "gradingMode": "self",
    "hint": "先确定 f，再处理自变量变成 2x 所带的系数。",
    "steps": [
      "已知 F(x)=cos(2x) 是 f 的一个原函数，故 f(x)=F′(x)=−2sin(2x)。",
      "令 u=2x，则 dx=du/2，所以 ∫f′(2x)dx=(1/2)∫f′(u)du。",
      "积分得 f(u)/2+C。代入 u=2x，得到 (−2sin(4x))/2+C=−sin(4x)+C。"
    ],
    "verification": "f′(x)=−4cos(2x)，故 f′(2x)=−4cos(4x)，恰为结果的导数。",
    "note": "f′(2x) 表示先求导再代入，与 f(2x) 对 x 求导相差因子 2。"
  },
  "b1-3-52": {
    "pending": false,
    "level": "进阶",
    "prompt": "求下列函数在 x=0 处的导数。",
    "formula": "<math display=\"block\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>x</mi><mo>(</mo><mi>x</mi><mo>+</mo><mn>1</mn><mo>)</mo><mo>(</mo><mi>x</mi><mo>+</mo><mn>2</mn><mo>)</mo><mo>⋯</mo><mo>(</mo><mi>x</mi><mo>+</mo><mi>n</mi><mo>)</mo><mo>,</mo><mi>n</mi><mo>∈</mo><mi>N</mi><mo>,</mo><mtext>则</mtext><mi>f</mi><mo>′</mo><mo>(</mo><mn>0</mn><mo>)</mo><mo>=</mo></mrow></math>",
    "result": "n!",
    "gradingMode": "self",
    "hint": "利用乘积中单独出现的因子 x。",
    "steps": [
      "把其余因子记为 g(x)=(x+1)(x+2)⋯(x+n)，于是 f(x)=xg(x)。",
      "乘积求导得 f′(x)=g(x)+xg′(x)。代入 0，第二项为 0。",
      "故 f′(0)=g(0)=1×2×⋯×n，按阶乘定义为 n!。"
    ],
    "verification": "由 f(0)=0 得差商 f(h)/h=(h+1)⋯(h+n)。令 h→0，结果也是 n!。",
    "note": "原函数值为 0 并不表示导数为 0。"
  },
  "b1-3-53.1": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>x</mi></mrow><mrow><msqrt><mrow><mn>1</mn><mo>+</mo><mi>x</mi></mrow></msqrt><mo>−</mo><mn>1</mn></mrow></mfrac></mrow></math>",
    "result": "2",
    "gradingMode": "self",
    "hint": "乘共轭式消去分母根号差。",
    "steps": [
      "直接代入为 0/0 型，分子分母同乘 √(1+x)+1。",
      "分母化为 (1+x)−1=x，分子为 x[√(1+x)+1]。",
      "当 x≠0 时约掉 x，剩下 √(1+x)+1，极限为 2。"
    ],
    "verification": "用洛必达法则得 1/[1/(2√(1+x))]，极限也为 2。",
    "note": "根号差在分母，不要把比值写反。"
  },
  "b1-3-53.2": {
    "pending": false,
    "level": "挑战",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>tan</mi><mi>x</mi><mo>−</mo><mi>x</mi></mrow><mrow><msup><mi>x</mi><mn>2</mn></msup><mi>tan</mi><mi>x</mi></mrow></mfrac></mrow></math>",
    "result": "1/3",
    "gradingMode": "self",
    "hint": "将分母写成 x³ 与 tan x/x 的乘积。",
    "steps": [
      "由 tan x/x→1，只需计算 (tan x−x)/x³ 的极限。",
      "这是 0/0 型。按洛必达法则分子求导得 1/cos²x−1=tan²x。",
      "分母求导得 3x²，比值为 (1/3)(tan x/x)²，故极限为 1/3。"
    ],
    "verification": "直接对原分子分母求导得 tan²x/[2x tan x+x²/cos²x]。同除 x² 后极限为 1/(2+1)。",
    "note": "分子有相减抵消，不能先用 x 替换 tan x。"
  },
  "b1-3-53.3": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><msubsup><mo>∫</mo><mn>0</mn><mi>x</mi></msubsup><mi>t</mi><mi>sin</mi><mi>t</mi><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi></mrow><mrow><msubsup><mo>∫</mo><mn>0</mn><mi>x</mi></msubsup><msup><mi>t</mi><mn>2</mn></msup><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi></mrow></mfrac></mrow></math>",
    "result": "1",
    "gradingMode": "self",
    "hint": "使用变上限积分求导。",
    "steps": [
      "分子和分母均趋于 0，分母导数为 x²，在去掉零点的邻域内非零。",
      "分子导数是上限处的被积函数值乘上限导数，即 x sin x。",
      "洛必达法则给出 x sin x/x²=sin x/x，极限为 1。"
    ],
    "verification": "分子等于对 t²·(sin t/t) 积分。补定义比值在 0 处为 1，积分中值定理给出比值等于某个中间点的 sin t/t，趋于 1。",
    "note": "上限求导只需代入上限，不要再对乘积求导。"
  },
  "b1-3-54.1": {
    "pending": false,
    "level": "进阶",
    "prompt": "求下列函数的导数或微分.<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>sin</mi><mn>2</mn></msup><mo>(</mo><mn>1</mn><mo>+</mo><mn>2</mn><msup><mi>x</mi><mn>2</mn></msup><mo>)</mo></mrow></math></span>，求<span class=\"expr\"><math display=\"inline\"><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>y</mi></mrow></math></span>.",
    "formula": "",
    "result": "dy=8x sin(1+2x²)cos(1+2x²) dx",
    "gradingMode": "self",
    "hint": "从外到内处理平方、正弦和二次多项式。",
    "steps": [
      "令 u=1+2x²，v=sin u，则 y=v²。",
      "三层导数分别为 dy/dv=2v，dv/du=cos u，du/dx=4x。",
      "相乘得 y′=2sin u·cos u·4x。把 u 换回并乘 dx，得到所求微分。"
    ],
    "verification": "由 sin²u=(1−cos(2u))/2 求导得 4x sin(2u)，展开二倍角后相同。",
    "note": "题目求微分，最终要乘 dx。"
  },
  "b1-3-54.2": {
    "pending": false,
    "level": "进阶",
    "prompt": "求下列函数的导数或微分.设函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mrow><mi>sin</mi><mi>x</mi></mrow></msup></mrow></math></span>，求<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>′</mo></mrow></math></span>.",
    "formula": "",
    "result": "y′=x^(sin x)[cos x·ln x+sin x/x]，x＞0",
    "gradingMode": "self",
    "hint": "底数、指数都在变，取对数后用乘积法则。",
    "steps": [
      "在 x＞0 时两边取对数，得 ln y=sin x·ln x。",
      "左端导数为 y′/y，右端导数为 cos x·ln x+sin x/x。",
      "等式两边乘 y，再将 y 换成原式即得结果。"
    ],
    "verification": "改写为 y=exp(sin x·ln x)，指数函数的导数为它自己乘指数的导数，也得到相同的两个因子。",
    "note": "不能把 sin x 当常数指数。求完 ln y 的导数后要乘回 y。"
  },
  "b1-3-55.1": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><mo>∫</mo><mi>x</mi><msup><mrow><mo>(</mo><mn>3</mn><mo>+</mo><mn>2</mn><msup><mi>x</mi><mn>2</mn></msup><mo>)</mo></mrow><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></mrow></msup><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "(3/16)(3+2x²)^(4/3)+C",
    "gradingMode": "self",
    "hint": "用括号内函数整体换元。",
    "steps": [
      "令 u=3+2x²，则 du=4x dx，故 x dx=du/4。",
      "原积分为 (1/4)∫u^(1/3)du。指数加 1 得 4/3，再除以 4/3。",
      "系数为 (1/4)×(3/4)=3/16，代回得 (3/16)(3+2x²)^(4/3)+C。"
    ],
    "verification": "求导时系数相乘为 (3/16)×(4/3)×4x=x，括号的指数为 1/3，符合原式。",
    "note": "原指数是 1/3，换元还要除以 4。"
  },
  "b1-3-55.2": {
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
  "b1-3-55.3": {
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
  "b1-3-56": {
    "pending": false,
    "level": "进阶",
    "prompt": "设函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo stretchy=\"true\">{</mo><mtable columnalign=\"left\"><mtr><mtd><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>,</mo><mi>x</mi><mo>≥</mo><mn>3</mn></mrow></mtd></mtr><mtr><mtd><mrow><mi>a</mi><mi>x</mi><mo>+</mo><mi>b</mi><mo>,</mo><mi>x</mi><mo>&lt;</mo><mn>3</mn></mrow></mtd></mtr></mtable></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>3</mn></mrow></math></span>处可导,求<span class=\"expr\"><math display=\"inline\"><mrow><mi>a</mi><mo>,</mo><mi>b</mi></mrow></math></span>的值.",
    "formula": "",
    "result": "a=6，b=−9",
    "gradingMode": "self",
    "hint": "先用连续性，再让两侧导数相等。",
    "steps": [
      "x=3 属于平方分支，f(3)=9。左极限为 3a+b，连续要求 3a+b=9。",
      "右侧差商为 [(3+h)²−9]/h=6+h，右导数为 6。",
      "左侧差商为 [3a+b+ah−9]/h。由连续条件消去常数项后余下 a，所以 a=6。",
      "代回 18+b=9，解出 b=−9。"
    ],
    "verification": "代入后右支与左支相差 x²−6x+9=(x−3)²，差及其一阶导数在 3 处均为零。",
    "note": "只令两侧斜率相等，无法保证两段曲线接上。"
  },
  "b1-3-57.1": {
    "pending": false,
    "level": "基础",
    "prompt": "设平面图形D由抛物线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mn>1</mn><mo>−</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></math></span>和<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>轴围成，试求：D的面积；",
    "formula": "",
    "result": "S=4/3",
    "gradingMode": "self",
    "hint": "先找交点，再利用左右对称。",
    "steps": [
      "令 1−x²=0 得 x=±1，两点之间曲线在 x 轴上方。",
      "高度为 1−x²，是偶函数，故只算从 0 到 1 的面积再乘 2。",
      "原函数为 x−x³/3，故面积为 2(1−1/3)=4/3。"
    ],
    "verification": "用水平条，宽 2√(1−y)，从 y=0 积到 1 得 2×2/3=4/3。",
    "note": "只算了右半边时，还要乘 2。"
  },
  "b1-3-57.2": {
    "pending": false,
    "level": "进阶",
    "prompt": "设平面图形D由抛物线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mn>1</mn><mo>−</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></math></span>和<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>轴围成，试求：D绕<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>轴旋转所得的旋转体的体积；",
    "formula": "",
    "result": "V=16π/15",
    "gradingMode": "self",
    "hint": "竖直线段绕 x 轴旋转形成实心圆盘。",
    "steps": [
      "令 1−x²=0 得 x 的范围为 [−1,1]。圆盘半径为 1−x²。",
      "截面积为 π(1−x²)²=π(1−2x²+x⁴)，它是偶函数。",
      "体积等于 2π 乘以从 0 到 1 的多项式积分，原函数为 x−2x³/3+x⁵/5。",
      "代入得到 2π(1−2/3+1/5)=2π(15−10+3)/15=16π/15。"
    ],
    "verification": "水平壳半径 y，长度 2√(1−y)。令 u=1−y，壳法得 4π 乘以 0 到 1 的 (√u−u√u) 积分，即 4π(2/3−2/5)=16π/15。",
    "note": "半径需要整体平方，展开后中间项为 −2x²。"
  },
  "b1-3-57.3": {
    "pending": false,
    "level": "进阶",
    "prompt": "设平面图形D由抛物线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mn>1</mn><mo>−</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></math></span>和<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>轴围成，试求：D绕<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi></mrow></math></span>轴旋转所得的旋转体的体积；",
    "formula": "",
    "result": "V=π/2",
    "gradingMode": "self",
    "hint": "绕 y 轴旋转时，使用水平截面避免重复。",
    "steps": [
      "抛物线顶点为 (0,1)，底边在 y=0，故 y 从 0 到 1。",
      "解得 x=±√(1−y)。水平线段跨过旋转轴，转一周形成半径 √(1−y) 的圆盘。",
      "圆盘面积为 π(1−y)。体积为 π 乘以 y−y²/2 在 0 和 1 之间的差，得到 π/2。"
    ],
    "verification": "只取右半边用壳法，体积是 2π 乘以从 0 到 1 的 x(1−x²) 积分，即 2π(1/2−1/4)=π/2。",
    "note": "左右两半绕 y 轴生成同一实体，不能重复相加。"
  }
};
