"use strict";

// 第5套。沿用目录 ID，待核验项不含原文和答案。
const paper5Units = {
  "b1-5-79": {
    "pending": false,
    "level": "进阶",
    "prompt": "当<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></math></span>时，下列哪一个变量是比<span class=\"expr\"><math display=\"inline\"><mrow><msup><mi>x</mi><mn>2</mn></msup></mrow></math></span>高阶的无穷小（ ）",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><mi>sin</mi><msup><mi>x</mi><mn>2</mn></msup></mrow></math>",
      "<math display=\"block\"><mrow><mn>1</mn><mo>−</mo><mi>cos</mi><mi>x</mi></mrow></math>",
      "<math display=\"block\"><mrow><mi>x</mi><mo>−</mo><mi>sin</mi><mi>x</mi></mrow></math>",
      "<math display=\"block\"><mrow><mi>ln</mi><mo>(</mo><mn>1</mn><mo>+</mo><msup><mi>x</mi><mn>2</mn></msup><mo>)</mo></mrow></math>"
    ],
    "answer": 2,
    "gradingMode": "choice",
    "hint": "分别除以 x²，只有比值趋于 0 才是高阶。",
    "steps": [
      "A 的比值为 sin(x²)/x²，由基本极限趋于 1。B 的比值为 (1−cos x)/x²，利用半角公式得到极限 1/2。",
      "C 的比值为 (x−sin x)/x²，属于 0/0 型。分别求导得 (1−cos x)/(2x)，它与 x/4 等价，趋于 0。",
      "D 令 u=x²，得到 ln(1+u)/u→1。所以仅 C 是高阶。"
    ],
    "verification": "用 sin x=x−x³/6+o(x³)，可知 C 的首项为 x³/6，除以 x² 后确实趋于零。",
    "note": "不能在差中直接以 x 替换 sin x，否则无法看出真正的阶数。"
  },
  "b1-5-80": {
    "pending": false,
    "level": "基础",
    "prompt": "设<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo stretchy=\"true\">{</mo><mtable columnalign=\"left\"><mtr><mtd><mrow><mi>x</mi><mo>−</mo><mn>1</mn><mo>,</mo><mo>−</mo><mn>1</mn><mo>&lt;</mo><mi>x</mi><mo>≤</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mi>x</mi><mo>,</mo><mn>0</mn><mo>&lt;</mo><mi>x</mi><mo>≤</mo><mn>1</mn></mrow></mtd></mtr></mtable></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>的值为（ ）.",
    "formula": "",
    "options": [
      "-1",
      "1",
      "0",
      "不存在"
    ],
    "answer": 3,
    "gradingMode": "choice",
    "hint": "按分段条件分别求左、右极限。",
    "steps": [
      "x 从负方向趋于 0 时使用 x−1，左极限为 −1。",
      "x 从正方向趋于 0 时使用 x，右极限为 0。",
      "左、右极限不相等，所以双侧极限不存在，选 D。"
    ],
    "verification": "取两列自变量 −1/n 与 1/n，函数值分别趋于 −1 和 0，验证了极限不唯一。",
    "note": "虽然 f(0)=−1，但单点函数值不能决定双侧极限。"
  },
  "b1-5-81": {
    "pending": false,
    "level": "基础",
    "prompt": "若函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>在点<span class=\"expr\"><math display=\"inline\"><mrow><msub><mi>x</mi><mn>0</mn></msub></mrow></math></span>不连续，则<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><msub><mi>x</mi><mn>0</mn></msub></mrow></math></span>处（ ）.",
    "formula": "",
    "options": [
      "必不可导",
      "必定可导",
      "不一定可导",
      "必无定义"
    ],
    "answer": 0,
    "gradingMode": "choice",
    "hint": "使用“可导必连续”的逆否命题。",
    "steps": [
      "假设函数在该点有有限导数，则差商 [f(x₀+h)−f(x₀)]/h 趋于有限数。",
      "把函数增量写成差商乘 h。由于 h→0，增量必趋于 0，故函数连续。",
      "这与题设不连续矛盾，所以该点必不可导，选 A。"
    ],
    "verification": "例如函数在 0 以外恒为 1，而在 0 指定为 0。它有定义但不连续，差商 1/h 无极限，排除“必无定义”。",
    "note": "连续未必可导，但不连续一定不可导。"
  },
  "b1-5-82": {
    "pending": false,
    "level": "进阶",
    "prompt": "设三次曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><mn>3</mn><mi>a</mi><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>3</mn><mi>b</mi><mi>x</mi><mo>+</mo><mi>c</mi></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mo>−</mo><mn>1</mn></mrow></math></span>处取极大值，点(0, 1)是拐点，则（ ）.",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><mi>a</mi><mo>=</mo><mn>0</mn><mo>,</mo><mi>b</mi><mo>=</mo><mo>−</mo><mn>1</mn><mo>,</mo><mi>c</mi><mo>=</mo><mn>1</mn></mrow></math>",
      "<math display=\"block\"><mrow><mi>a</mi><mo>=</mo><mo>−</mo><mn>1</mn><mo>,</mo><mi>b</mi><mo>=</mo><mn>0</mn><mo>,</mo><mi>c</mi><mo>=</mo><mn>1</mn></mrow></math>",
      "<math display=\"block\"><mrow><mi>a</mi><mo>=</mo><mn>3</mn><mo>,</mo><mi>b</mi><mo>=</mo><mo>−</mo><mn>1</mn><mo>,</mo><mi>c</mi><mo>=</mo><mn>0</mn></mrow></math>",
      "以上均不对"
    ],
    "answer": 0,
    "gradingMode": "choice",
    "hint": "把拐点坐标和极大值位置分别化为方程。",
    "steps": [
      "曲线经过 (0,1)，代入得 c=1。求导得 y′=3x²+6ax+3b，y″=6x+6a。",
      "多项式在 0 处有拐点，故 y″(0)=6a=0，即 a=0。此时 y″=6x 在 0 两侧变号。",
      "在 x=−1 处有极值，代入 y′(−1)=3+3b=0，解得 b=−1，选 A。"
    ],
    "verification": "代入后 y′=3(x+1)(x−1)，通过 −1 时导数由正转负，确为极大值。",
    "note": "不能把拐点条件写成一阶导数为 0，还要核对极值的类型。"
  },
  "b1-5-83": {
    "pending": false,
    "level": "基础",
    "prompt": "下列变上限积分的导数为（　）。",
    "formula": "<math display=\"block\"><mrow><mfrac><mrow><mi>d</mi></mrow><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></mfrac><msubsup><mo>∫</mo><mi>a</mi><mi>x</mi></msubsup><mi>sin</mi><msup><mi>t</mi><mn>2</mn></msup><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi></mrow></math>",
    "options": [
      "<math display=\"block\"><mrow><mi>cos</mi><msup><mi>a</mi><mn>2</mn></msup><mo>−</mo><mi>cos</mi><msup><mi>x</mi><mn>2</mn></msup></mrow></math>",
      "<math display=\"block\"><mrow><mo>−</mo><mi>cos</mi><msup><mi>x</mi><mn>2</mn></msup></mrow></math>",
      "<math display=\"block\"><mrow><mi>sin</mi><msup><mi>x</mi><mn>2</mn></msup></mrow></math>",
      "<math display=\"block\"><mrow><mn>2</mn><mi>x</mi><mi>sin</mi><mi>x</mi></mrow></math>"
    ],
    "answer": 2,
    "gradingMode": "choice",
    "hint": "先看清积分上限是 x。",
    "steps": [
      "设 g(t)=sin(t²)，它处处连续。下限 a 是常数。",
      "变上限积分的导数等于上限处的函数值乘上限的导数。",
      "代入 t=x，乘以 x′=1，得到 sin(x²)，所以选 C。"
    ],
    "verification": "差商为从 x 到 x+h 对 g 的积分再除以 h，由积分中值定理等于 g 在区间内某点的值，极限为 g(x)。",
    "note": "平方在被积函数内部，不能额外乘 2x。"
  },
  "b1-5-84": {
    "pending": false,
    "level": "基础",
    "prompt": "设函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><msup><mi>e</mi><mrow><msup><mi>x</mi><mn>2</mn></msup></mrow></msup></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><mo>∫</mo><mi>f</mi><mo>′</mo><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo></mrow></math></span>（ ）.",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><msup><mi>e</mi><mrow><msup><mi>x</mi><mn>2</mn></msup></mrow></msup></mrow></math>",
      "<math display=\"block\"><mrow><msup><mi>e</mi><mrow><msup><mi>x</mi><mn>2</mn></msup></mrow></msup><mo>+</mo><mi>C</mi></mrow></math>",
      "<math display=\"block\"><mrow><mn>2</mn><mi>x</mi><msup><mi>e</mi><mrow><msup><mi>x</mi><mn>2</mn></msup></mrow></msup><mo>+</mo><mi>C</mi></mrow></math>",
      "<math display=\"block\"><mrow><mn>2</mn><mi>x</mi><msup><mi>e</mi><mrow><msup><mi>x</mi><mn>2</mn></msup></mrow></msup></mrow></math>"
    ],
    "answer": 1,
    "gradingMode": "choice",
    "hint": "先求导再积分会恢复原函数族。",
    "steps": [
      "已知 f(x)=e^(x²)，故 f′(x)=2xe^(x²)。",
      "令 u=x²，du=2x dx，所求积分化为 ∫e^u du。",
      "结果为 e^u+C，代回得到 e^(x²)+C，选 B。"
    ],
    "verification": "对 B 求导，常数项消失，得到 2xe^(x²)，等于 f′(x)。",
    "note": "A 少写常数，C 与 D 都仍包含求导时的因子 2x。"
  },
  "b1-5-85": {
    "pending": false,
    "level": "进阶",
    "prompt": "函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mrow><msup><mi>e</mi><mi>x</mi></msup><mo>−</mo><mi>e</mi></mrow><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mi>x</mi></mrow></mfrac></mrow></math></span>的可去间断点为<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo></mrow></math></span>______.",
    "formula": "",
    "blanks": [
      {
        "label": "x",
        "answer": "1"
      }
    ],
    "gradingMode": "numeric",
    "hint": "先找分母为零的点，再分别检查极限。",
    "steps": [
      "分母 x²−x=x(x−1)，两个候选点为 0 和 1。",
      "在 0 处分子趋于 1−e≠0，分母趋于 0，极限不可能有限。",
      "在 1 附近，把函数写成 [(e^x−e)/(x−1)]·(1/x)。方括号是 e^x 在 1 的差商，趋于 e。",
      "因此 x=1 处极限为 e 而原式没有定义，可补值消除间断。"
    ],
    "verification": "在 1 处对分子分母用洛必达法则，得到 e^x/(2x−1)→e。",
    "note": "空格要填横坐标 1，不能填补定义的函数值 e。"
  },
  "b1-5-86": {
    "pending": false,
    "level": "基础",
    "prompt": "已知<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>′</mo><mo>(</mo><mn>3</mn><mo>)</mo><mo>=</mo><mn>2</mn></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>f</mi><mo>(</mo><mn>3</mn><mo>−</mo><mi>x</mi><mo>)</mo><mo>−</mo><mi>f</mi><mo>(</mo><mn>3</mn><mo>)</mo></mrow><mrow><mn>2</mn><mi>x</mi></mrow></mfrac><mo>=</mo></mrow></math></span>______.",
    "formula": "",
    "blanks": [
      {
        "label": "极限",
        "answer": "-1"
      }
    ],
    "gradingMode": "numeric",
    "hint": "把 3−x 看成 3 加上增量 −x。",
    "steps": [
      "令 h=−x，则 x→0 时 h→0，分母 2x=−2h。",
      "分式化为 (−1/2)·[f(3+h)−f(3)]/h。",
      "方括号对应的差商趋于 f′(3)=2。乘 −1/2 得 −1。"
    ],
    "verification": "用可导展开 f(3−x)=f(3)−2x+o(x)，除以 2x 后极限为 −1。",
    "note": "导数定义的增量是 −x，负号不要丢。"
  },
  "b1-5-87": {
    "pending": false,
    "level": "进阶",
    "prompt": "设<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mi>ln</mi><mfrac><mrow><mn>1</mn><mo>+</mo><mi>sin</mi><mi>x</mi></mrow><mrow><mn>1</mn><mo>−</mo><mi>sin</mi><mi>x</mi></mrow></mfrac></mrow></math></span>，则<span class=\"expr\"><math display=\"inline\"><mrow><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>y</mi></mrow><msub><mo>|</mo><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></msub><mo>=</mo></mrow></math></span>______. 只填 dx 的系数。",
    "formula": "",
    "blanks": [
      {
        "label": "dx 的系数",
        "answer": "2"
      }
    ],
    "gradingMode": "numeric",
    "hint": "先将商的对数拆成两个对数之差，再求微分。",
    "steps": [
      "在 0 附近，y=ln(1+sin x)−ln(1−sin x)。",
      "第一项的导数为 cos x/(1+sin x)，第二项算上前面的负号后得到 +cos x/(1−sin x)。",
      "代入 x=0，两项均为 1，故 y′(0)=2。乘 dx，完整答案为 dy=2 dx。"
    ],
    "verification": "两项通分得 2cos x/(1−sin²x)=2/cos x，代入 0 得 2。",
    "note": "完整微分要带 dx。答题框只填它前面的系数。"
  },
  "b1-5-88": {
    "pending": false,
    "level": "进阶",
    "prompt": "曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mi>x</mi><msup><mi>e</mi><mi>x</mi></msup></mrow></math></span>的凸区间是______.",
    "formula": "",
    "result": "(−∞,−2)",
    "gradingMode": "self",
    "hint": "按本卷大纲，二阶导数为负的区间称为凸区间。",
    "steps": [
      "对 x e^x 求导，得 y′=e^x+xe^x=(1+x)e^x。",
      "再求导得 y″=e^x+(1+x)e^x=(x+2)e^x。",
      "因为 e^x 恒正，二阶导数为负等价于 x+2＜0，解得 x＜−2。"
    ],
    "verification": "分别代入 −3 和 −1，二阶导数为 −e^(−3) 和 e^(−1)，在 −2 两侧确实变号。",
    "note": "不同教材对凹、凸用词可能相反。这里依大纲采用上凸即 y″＜0。"
  },
  "b1-5-89": {
    "pending": false,
    "level": "进阶",
    "prompt": "曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mfrac><mrow><mn>3</mn><mi>x</mi><mo>−</mo><mn>1</mn></mrow><mrow><msup><mi>x</mi><mn>2</mn></msup></mrow></mfrac><mo>+</mo><mn>2</mn></mrow></math></span>的渐近线方程为______. 按竖直、水平的顺序填写常数。",
    "formula": "",
    "blanks": [
      {
        "label": "竖直线 x",
        "answer": "0"
      },
      {
        "label": "水平线 y",
        "answer": "2"
      }
    ],
    "gradingMode": "numeric",
    "hint": "先找分母零点，再求无穷远处极限。",
    "steps": [
      "分母 x² 只在 0 处为 0。此时分子趋于 −1，两侧分式都趋于负无穷，故竖直渐近线为 x=0。",
      "把原式拆成 3/x−1/x²+2。当 x 趋于正负无穷，前两项都趋于 0。",
      "故水平渐近线为 y=2。两端已有有限极限，没有斜率非零的斜渐近线。"
    ],
    "verification": "x²y=3x−1+2x² 在 0 处趋于 −1，确认函数发散。令 x=100，y=2.0299，接近水平线。",
    "note": "两条渐近线应写成方程。作答时按 x、y 顺序填写常数。"
  },
  "b1-5-90": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mrow><mo>−</mo><mn>1</mn></mrow><mn>1</mn></msubsup><mfrac><mrow><mi>x</mi><mi>sin</mi><msup><mi>x</mi><mn>2</mn></msup></mrow><mrow><mi>cos</mi><mi>x</mi><mo>+</mo><mn>1</mn></mrow></mfrac><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo></mrow></math>",
    "blanks": [
      {
        "label": "积分值",
        "answer": "0"
      }
    ],
    "gradingMode": "numeric",
    "hint": "先看 sin(x²) 在 x 变号时是否变化。",
    "steps": [
      "因为 (−x)²=x²，sin(x²) 是偶函数，乘 x 后分子为奇函数。",
      "cos x+1 是偶函数，在 [−1,1] 上恒正，故整个商连续且为奇函数。",
      "区间关于 0 对称，所以定积分等于 0。"
    ],
    "verification": "将两半合并为从 0 到 1 对 [x sin(x²)−x sin(x²)]/(cos x+1) 积分，分子恒为 0。",
    "note": "判断复合函数奇偶性时，要把整个自变量换成 −x。"
  },
  "b1-5-91.1": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>n</mi><mo>→</mo><mo>∞</mo></mrow></munder><mi>n</mi><mo>(</mo><msqrt><mrow><msup><mi>n</mi><mn>2</mn></msup><mo>+</mo><mn>1</mn></mrow></msqrt><mo>−</mo><msqrt><mrow><msup><mi>n</mi><mn>2</mn></msup><mo>−</mo><mn>1</mn></mrow></msqrt><mo>)</mo></mrow></math>",
    "result": "1",
    "gradingMode": "self",
    "hint": "两个接近的根式相减时，乘共轭式。",
    "steps": [
      "把根式差乘以两根式之和，再除以同样的和。分子由平方差化为 (n²+1)−(n²−1)=2。",
      "原式等于 2n/[√(n²+1)+√(n²−1)]。",
      "n 为正整数，两根式分别提出 n，同除后得到 2/[√(1+1/n²)+√(1−1/n²)]。",
      "令 n→∞，两根式均趋于 1，故极限为 2/(1+1)=1。"
    ],
    "verification": "分母中的和夹在两倍小根式与两倍大根式之间，原式因此夹在 n/√(n²+1) 和 n/√(n²−1) 之间，两端都趋于 1。",
    "note": "前面的 n 在有理化后仍要保留。"
  },
  "b1-5-91.2": {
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
  "b1-5-92.1": {
    "pending": false,
    "level": "进阶",
    "prompt": "求下列函数的导数或微分.已知<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>e</mi><mrow><mi>cos</mi><mi>x</mi></mrow></msup><mo>+</mo><msup><mi>x</mi><mn>2</mn></msup><msqrt><mrow><mi>x</mi></mrow></msqrt></mrow></math></span>，求<span class=\"expr\"><math display=\"inline\"><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>y</mi></mrow></math></span>.",
    "formula": "",
    "result": "dy=[−e^(cos x)sin x+(5/2)x√x] dx",
    "gradingMode": "self",
    "hint": "将和式分成指数函数与幂函数分别求导。",
    "steps": [
      "令 u=cos x，u′=−sin x。所以 e^(cos x) 的导数为 −e^(cos x)sin x。",
      "x²√x=x^(5/2)，求导得 (5/2)x^(3/2)=(5/2)x√x。",
      "把两项相加得到 y′，再乘 dx。上述双侧求导在 x＞0 成立，0 处按右侧计算系数为 0。"
    ],
    "verification": "用乘积法则复核第二项，2x√x+x²/(2√x)=(5/2)x√x，与幂函数求导一致。",
    "note": "余弦求导有负号。最后求的是 dy。"
  },
  "b1-5-92.2": {
    "pending": false,
    "level": "挑战",
    "prompt": "求下列函数的导数或微分.设<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><mfrac><mrow><mo>(</mo><mn>2</mn><mi>x</mi><mo>−</mo><mn>1</mn><mo>)</mo><msqrt><mrow><mi>x</mi><mo>−</mo><mn>3</mn></mrow></msqrt></mrow><mrow><msup><mrow><mo>(</mo><mi>x</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math></span>，求<span class=\"expr\"><math display=\"inline\"><mrow><mfrac><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>y</mi></mrow><mrow><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></mfrac></mrow></math></span>.",
    "formula": "",
    "result": "y′=(−2x²+21x−25)/[2√(x−3)(x+1)³]，x＞3",
    "gradingMode": "self",
    "hint": "拆成三个因子逐一求导，最后通分。",
    "steps": [
      "写成 y=(2x−1)√(x−3)(x+1)^(−2)。三个因子导数分别为 2、1/[2√(x−3)]、−2/(x+1)³。",
      "乘积求导得到 2√(x−3)/(x+1)²+(2x−1)/[2√(x−3)(x+1)²]−2(2x−1)√(x−3)/(x+1)³。",
      "取公分母 2√(x−3)(x+1)³。分子为 4(x−3)(x+1)+(2x−1)(x+1)−4(2x−1)(x−3)。",
      "展开三项得到 4x²−8x−12、2x²+x−1、−8x²+28x−12，相加为 −2x²+21x−25。"
    ],
    "verification": "用对数求导得 y′/y=2/(2x−1)+1/[2(x−3)]−2/(x+1)。在 x=4 处乘 y=7/25，得 y′=27/250，与结果一致。",
    "note": "函数在 x=3 有定义，但根式的右差商趋于无穷，导数公式只在 x＞3 使用。"
  },
  "b1-5-93.1": {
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
  "b1-5-93.2": {
    "pending": false,
    "level": "挑战",
    "prompt": "计算下列积分。",
    "formula": "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mrow><mo>−</mo><mfrac><mrow><mi>π</mi></mrow><mrow><mn>2</mn></mrow></mfrac></mrow><mrow><mfrac><mrow><mi>π</mi></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></msubsup><msqrt><mrow><mi>cos</mi><mi>x</mi><mo>−</mo><msup><mi>cos</mi><mn>3</mn></msup><mi>x</mi></mrow></msqrt><mspace width=\"0.12em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "4/3",
    "gradingMode": "self",
    "hint": "先提取公因子 cos x，再处理平方根中的平方。",
    "steps": [
      "cos x−cos³x=cos x(1−cos²x)=cos x sin²x。在 [−π/2,π/2] 上 cos x≥0，根式等于 √(cos x)·∣sin x∣。",
      "这是偶函数。取 [0,π/2] 积分再乘 2，此时 sin x≥0，可去掉绝对值。",
      "令 u=cos x，du=−sin x dx，上下限依次是 1 和 0。交换上下限后得到 2 倍从 0 到 1 的 √u 积分。",
      "原函数为 (2/3)u√u，代入得到 2×2/3=4/3。"
    ],
    "verification": "在负半区 sin x≤0，令 u=cos x 则 −sin x dx=du，直接得到从 0 到 1 的 √u 积分 2/3。两半相等。",
    "note": "√(sin²x) 等于 ∣sin x∣，漏掉绝对值会把面积误算成零。"
  },
  "b1-5-94": {
    "pending": false,
    "level": "进阶",
    "prompt": "求曲线<span class=\"expr\"><math display=\"inline\"><mrow><mo stretchy=\"true\">{</mo><mtable columnalign=\"left\"><mtr><mtd><mrow><mi>x</mi><mo>=</mo><mi>ln</mi><msqrt><mrow><mn>1</mn><mo>+</mo><msup><mi>t</mi><mn>2</mn></msup></mrow></msqrt></mrow></mtd></mtr><mtr><mtd><mrow><mi>y</mi><mo>=</mo><mi>arctan</mi><mi>t</mi></mrow></mtd></mtr></mtable></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mi>t</mi><mo>=</mo><mn>1</mn></mrow></math></span>处的切线方程.",
    "formula": "",
    "result": "y−π/4=x−(ln 2)/2",
    "gradingMode": "self",
    "hint": "参数方程的切点和斜率都由 t=1 确定。",
    "steps": [
      "把 t=1 代入得到 x=ln√2=(ln 2)/2，y=arctan 1=π/4。",
      "将 x 写成 (1/2)ln(1+t²)，故 dx/dt=t/(1+t²)，而 dy/dt=1/(1+t²)。",
      "切线斜率为 (dy/dt)/(dx/dt)=1/t，代入 1 得 1。",
      "点斜式给出 y−π/4=1·[x−(ln 2)/2]。"
    ],
    "verification": "t=1 时两个坐标的变化率都为 1/2，切向量平行于 (1,1)，所求直线也经过切点。",
    "note": "参数 t=1 并不表示横坐标为 1，根号转成对数时有系数 1/2。"
  },
  "b1-5-95": {
    "pending": false,
    "level": "进阶",
    "prompt": "讨论函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo stretchy=\"true\">{</mo><mtable columnalign=\"left\"><mtr><mtd><mrow><msup><mi>x</mi><mn>2</mn></msup><mi>sin</mi><mfrac><mrow><mn>1</mn></mrow><mrow><mi>x</mi></mrow></mfrac><mo>,</mo><mi>x</mi><mo>&gt;</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mn>0</mn><mo>,</mo><mi>x</mi><mo>≤</mo><mn>0</mn></mrow></mtd></mtr></mtable></mrow></math></span>在<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></math></span>处的连续性与可导性.",
    "formula": "",
    "result": "在 0 处连续且可导，f′(0)=0",
    "gradingMode": "self",
    "hint": "先核对函数值与两侧极限，再看两侧差商。",
    "steps": [
      "零点属于第二段，f(0)=0，左极限也是 0。",
      "x＞0 时 ∣x²sin(1/x)∣≤x²→0，右极限为 0，所以函数在 0 连续。",
      "左侧差商为 (0−0)/h=0，左导数为 0。",
      "右侧差商为 h²sin(1/h)/h=h sin(1/h)，其绝对值不超过 h，趋于 0。两侧导数相同，所以可导。"
    ],
    "verification": "两侧均满足 ∣f(h)−f(0)−0·h∣≤h²，除以 ∣h∣ 后趋于 0，符合可微定义。",
    "note": "不能在 sin(1/x) 中直接代入 0。振荡因子有界，可以用夹逼法。"
  },
  "b1-5-96": {
    "pending": false,
    "level": "进阶",
    "prompt": "某销售公司有50件同样的商品要出售.当每件商品销售价格定为1000元时， 商品全部售出；当销售价格每增加50元时， 就会多一件商品销售不出去， 而销售不出去的每件商品需花费100元的仓储费.试问每件商品销售价格定为多少元可获最大收入？",
    "formula": "",
    "result": "每件定价 1700 元，最大净收入 59800 元",
    "gradingMode": "self",
    "hint": "用涨价次数同时表示价格、销量和仓储费。",
    "steps": [
      "设涨价 k 次，每次涨 50 元，0≤k≤50 且 k 为整数。单价为 1000+50k，售出 50−k 件，库存 k 件。",
      "扣除仓储费后的收入为 R(k)=(1000+50k)(50−k)−100k。",
      "展开得 50000+2500k−1000k−50k²−100k=50000+1400k−50k²。",
      "配方得到 R(k)=59800−50(k−14)²。平方最小为 0，k=14 符合整数条件，单价为 1000+50×14=1700 元。"
    ],
    "verification": "售出 36 件，收入 1700×36=61200 元，减 1400 元仓储费得 59800 元。相邻 k=13 和 15 都只有 59750 元。",
    "note": "题目给出了库存成本，按销售额扣除仓储费来算，最终问的是单价。"
  },
  "b1-5-97": {
    "pending": false,
    "level": "挑战",
    "prompt": "设函数<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></math></span>在[0, 1]上满足<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>″</mo><mo>(</mo><mi>x</mi><mo>)</mo><mo>&gt;</mo><mn>0</mn></mrow></math></span>，试证明：<span class=\"expr\"><math display=\"inline\"><mrow><mi>f</mi><mo>′</mo><mo>(</mo><mn>0</mn><mo>)</mo><mo>&lt;</mo><mi>f</mi><mo>(</mo><mn>1</mn><mo>)</mo><mo>−</mo><mi>f</mi><mo>(</mo><mn>0</mn><mo>)</mo><mo>&lt;</mo><mi>f</mi><mo>′</mo><mo>(</mo><mn>1</mn><mo>)</mo></mrow></math></span>.",
    "formula": "",
    "result": "f′(0)＜f(1)−f(0)＜f′(1)",
    "gradingMode": "self",
    "hint": "把中间的差写成割线斜率，再用二阶导数判断斜率的变化。",
    "steps": [
      "按题设，f 二阶可导，故 f 在 [0,1] 上连续、在内部可导，f′ 满足中值定理的相应条件。",
      "对 f 用拉格朗日中值定理，存在 ξ∈(0,1)，使 f′(ξ)=[f(1)−f(0)]/(1−0)=f(1)−f(0)。",
      "任取 0≤a＜b≤1，对 f′ 用中值定理，得到 f′(b)−f′(a)=f″(η)(b−a)，其中 η∈(a,b)。两因子均正，故 f′ 严格递增。",
      "由 0＜ξ＜1 得 f′(0)＜f′(ξ)＜f′(1)，代回等式即得结论。"
    ],
    "verification": "分别比较 f(x)−xf′(0) 与 xf′(1)−f(x)。二者在内部的导数分别为 f′(x)−f′(0) 和 f′(1)−f′(x)，均为正。将两端函数值比较，分别得到左右两个不等式。",
    "note": "要说明严格递增的是 f′，仅凭 f″ 为正不能说 f 本身处处递增。"
  },
  "b1-5-98.1": {
    "pending": false,
    "level": "基础",
    "prompt": "设平面图形D是由曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>3</mn></msup></mrow></math></span>,直线<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>1</mn></mrow></math></span>与<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>轴所围成.计算该平面图形D的面积<span class=\"expr\"><math display=\"inline\"><mrow><mi>S</mi></mrow></math></span>；",
    "formula": "",
    "result": "S=1/4",
    "gradingMode": "self",
    "hint": "求出三次曲线与 x 轴的交点，再作竖直切片。",
    "steps": [
      "令 x³=0 得左端 x=0，题设直线给出右端 x=1。",
      "区间内曲线在横轴上方，高度为 x³−0。",
      "从 0 到 1 积分，原函数为 x⁴/4，故面积为 1⁴/4−0=1/4。"
    ],
    "verification": "按 y 切片，宽为 1−∛y，y 从 0 到 1。积分得到 1−3/4=1/4。",
    "note": "先确认曲线是三次幂，不是平方。"
  },
  "b1-5-98.2": {
    "pending": false,
    "level": "进阶",
    "prompt": "设平面图形D是由曲线<span class=\"expr\"><math display=\"inline\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>3</mn></msup></mrow></math></span>,直线<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi><mo>=</mo><mn>1</mn></mrow></math></span>与<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>轴所围成.计算该平面图形D绕<span class=\"expr\"><math display=\"inline\"><mrow><mi>x</mi></mrow></math></span>轴旋转一周所得旋转体的体积<span class=\"expr\"><math display=\"inline\"><mrow><mi>V</mi></mrow></math></span>.",
    "formula": "",
    "result": "V=π/7",
    "gradingMode": "self",
    "hint": "将到 x 轴的距离作为截面半径。",
    "steps": [
      "由 x³=0 与 x=1 可知横坐标范围为 [0,1]。",
      "小线段绕 x 轴旋转形成实心圆盘，半径为 x³，因此面积为 π(x³)²=πx⁶。",
      "从 0 到 1 积分，原函数为 πx⁷/7，上下限相减得 π/7。"
    ],
    "verification": "用水平圆柱壳，半径 y，长度 1−∛y。从 0 到 1 积分得 2π(1/2−3/7)=π/7。",
    "note": "体积公式要平方半径，并保留 π。"
  }
};
