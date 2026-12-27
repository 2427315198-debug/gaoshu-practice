"use strict";

// 第一套试卷。章节、题号和题型沿用目录，待更新项不发布答案。
const paper1Units = {
  "b1-1-1": {
    "pending": false,
    "level": "进阶",
    "prompt": "下列各式中的极限存在的是（　）。",
    "formula": "",
    "options": [
      "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mo>∞</mo></mrow></munder><mi mathvariant=\"normal\">sin</mi><mi>x</mi></mrow></math>",
      "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><msup><mi>e</mi><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mi>x</mi></mrow></mfrac></mrow></msup></mrow></math>",
      "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mo>∞</mo></mrow></munder><mfrac><mrow><mn>2</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>5</mn><mi>x</mi></mrow><mrow><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>1</mn></mrow></mfrac></mrow></math>",
      "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mn>1</mn></mrow><mrow><msup><mn>2</mn><mi>x</mi></msup><mo>−</mo><mn>1</mn></mrow></mfrac></mrow></math>"
    ],
    "answer": 2,
    "hint": "分别检查振荡、左右极限和最高次项。这里要找的是一个确定的有限值。",
    "steps": [
      "A 项。取 x=2nπ+π/2 和 x=2nπ+3π/2，n 为正整数。两列 x 都越来越大，正弦值却分别恒为 1 和 −1，无法趋近同一个数。",
      "B 项。x 从左边靠近 0 时，1/x 趋于负无穷，指数函数趋于 0。从右边靠近时，1/x 趋于正无穷，指数函数无限增大。",
      "C 项。分子分母同除以 x²，得到 (2+5/x)/(3−1/x²)。当 x 的绝对值越来越大，5/x 和 1/x² 都趋于 0，故极限为 2/3。",
      "D 项。2 的 x 次方随 x 增大而增大，在 0 处等于 1。从左边靠近 0 时分母为负且趋于 0，从右边靠近时分母为正且趋于 0，倒数分别趋于负无穷和正无穷。"
    ],
    "verification": "C 项减去 2/3，通分得 (15x+2)/[3(3x²−1)]。分子一次、分母二次，差确实趋于 0。",
    "note": "有界不代表收敛。sin x 始终在 −1 和 1 之间，仍会一直振荡。"
  },
  "b1-1-2": {
    "pending": false,
    "level": "基础",
    "prompt": "判断函数在 x=2 处的连续性或间断点类型。",
    "formula": "<math display=\"block\"><mrow><mi>y</mi><mo>=</mo><mfrac><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>1</mn></mrow><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>3</mn><mi>x</mi><mo>+</mo><mn>2</mn></mrow></mfrac></mrow></math>",
    "options": [
      "连续点",
      "可去间断点",
      "跳跃间断点",
      "第二类间断点"
    ],
    "answer": 3,
    "hint": "先分解因式，再看分母在题目指定的点能否消去。",
    "steps": [
      "把 2 代入，分子为 4−1=3，分母为 4−6+2=0，函数在这里没有定义。",
      "分子 x²−1=(x−1)(x+1)，分母 x²−3x+2=(x−1)(x−2)。在 2 附近且 x≠2 时，约去 x−1，得到 (x+1)/(x−2)。",
      "分子接近 3，分母在 2 的左边为负、右边为正。左极限为负无穷，右极限为正无穷。",
      "至少一个单侧极限不是有限数，所以是第二类中的无穷间断点。"
    ],
    "verification": "将分子写成 (x−2)+3，函数化为 1+3/(x−2)。取 x=1.99 与 2.01，分别得到 −299 与 301，方向一致。",
    "note": "能约掉的是 x−1。x=1 才是可去间断点，题目考查的是 x=2。"
  },
  "b1-1-3": {
    "pending": false,
    "level": "基础",
    "prompt": "设函数如下，求 y″(0)。",
    "formula": "<math display=\"block\"><mrow><mi>y</mi><mo>=</mo><mi>x</mi><mo>·</mo><mi mathvariant=\"normal\">sin</mi><mi>x</mi></mrow></math>",
    "options": [
      "<math display=\"block\"><mrow><mn>2</mn></mrow></math>",
      "<math display=\"block\"><mrow><mo>−</mo><mn>1</mn></mrow></math>",
      "<math display=\"block\"><mrow><mn>0</mn></mrow></math>",
      "<math display=\"block\"><mrow><mo>−</mo><mi>x</mi><mi mathvariant=\"normal\">sin</mi><mi>x</mi></mrow></math>"
    ],
    "answer": 0,
    "hint": "先求出二阶导函数，再把 x 换成 0。",
    "steps": [
      "乘积求导公式为 (uv)′=u′v+uv′。取 u=x，v=sin x，则 u′=1，v′=cos x。",
      "第一次求导得到 y′=sin x+x cos x。",
      "再求一次导数。sin x 的导数是 cos x，x cos x 的导数是 cos x−x sin x。相加得 y″=2 cos x−x sin x。",
      "代入 x=0，利用 cos 0=1、sin 0=0，得到 y″(0)=2×1−0=2。"
    ],
    "verification": "函数光滑，可用对称二阶差商。因 y(h)=y(−h)=h sin h，故 [y(h)−2y(0)+y(−h)]/h²=2 sin h/h，极限为 2。",
    "note": "x cos x 仍是乘积。第二次求导容易漏掉由 x 求导产生的 cos x。"
  },
  "b1-1-4": {
    "pending": false,
    "level": "进阶",
    "prompt": "求函数在 x=3 处的导数。",
    "formula": "<math display=\"block\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo>|</mo><msup><mi>x</mi><mn>3</mn></msup><mo>−</mo><mn>27</mn><mo>|</mo></mrow></math>",
    "options": [
      "1",
      "0",
      "<math display=\"block\"><mrow><mo>−</mo><mn>1</mn></mrow></math>",
      "不存在"
    ],
    "answer": 3,
    "hint": "用左右差商判断绝对值形成的折点。",
    "steps": [
      "f(3)=0。设 x=3+h，则导数所需的差商是 |(3+h)³−27|/h。",
      "展开立方，(3+h)³−27=27h+9h²+h³=h(27+9h+h²)。括号内在 h 接近 0 时为正。",
      "差商变成 (|h|/h)(27+9h+h²)。h 从右侧趋于 0 时，|h|/h=1，右导数为 27。",
      "h 从左侧趋于 0 时，|h|/h=−1，左导数为 −27。两侧不等，导数不存在。"
    ],
    "verification": "当 x 小于 3 时函数为 27−x³，斜率趋于 −27。当 x 大于 3 时函数为 x³−27，斜率趋于 27。",
    "note": "函数在这里连续且取最小值。只有确认可导之后，才能由内点极值推得导数为 0。"
  },
  "b1-1-5": {
    "pending": false,
    "level": "进阶",
    "prompt": "求下列变上限积分的导数，a 为常数。",
    "formula": "<math display=\"block\"><mrow><mfrac><mrow><mi mathvariant=\"normal\">d</mi></mrow><mrow><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></mfrac><msubsup><mo>∫</mo><mrow><mi>a</mi></mrow><mrow><msup><mi>x</mi><mn>2</mn></msup></mrow></msubsup><mi mathvariant=\"normal\">sin</mi><msup><mi>t</mi><mn>2</mn></msup><mspace width=\"0.2em\"/><mi mathvariant=\"normal\">d</mi><mi>t</mi></mrow></math>",
    "options": [
      "<math display=\"block\"><mrow><mi mathvariant=\"normal\">sin</mi><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mi mathvariant=\"normal\">sin</mi><msup><mi>a</mi><mn>2</mn></msup></mrow></math>",
      "<math display=\"block\"><mrow><mn>2</mn><mi>x</mi><mi mathvariant=\"normal\">cos</mi><msup><mi>x</mi><mn>2</mn></msup></mrow></math>",
      "<math display=\"block\"><mrow><mi mathvariant=\"normal\">sin</mi><msup><mi>x</mi><mn>2</mn></msup></mrow></math>",
      "<math display=\"block\"><mrow><mn>2</mn><mi>x</mi><mi mathvariant=\"normal\">sin</mi><msup><mi>x</mi><mn>4</mn></msup></mrow></math>"
    ],
    "answer": 3,
    "hint": "把积分看成外层函数，再乘以上限 x² 的导数。",
    "steps": [
      "令 F(u) 表示从 a 到 u 对 sin(t²) 积分。由于被积函数连续，变上限积分公式给出 F′(u)=sin(u²)。",
      "题目求的是 F(x²) 对 x 的导数。令 u=x²，则 du/dx=2x。",
      "先代上限，F′(x²)=sin((x²)²)=sin(x⁴)。",
      "按链式法则，所求为 F′(x²)·2x=2x sin(x⁴)。常数下限 a 对 x 的导数为 0。"
    ],
    "verification": "取 x=1，上限的变化率是 2，被积函数在上限的值为 sin 1，乘积为 2 sin 1。原积分关于 x 为偶函数，所得导数也符合奇函数的特征。",
    "note": "原式 sin t² 表示 sin(t²)。将 t 换成 x² 后还要平方一次，并且要乘 2x。"
  },
  "b1-1-6": {
    "pending": false,
    "level": "基础",
    "prompt": "设 f 如下，求其导函数的不定积分。",
    "formula": "<math display=\"block\"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mn>2</mn><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup></mrow></math><math display=\"block\"><mrow><mo>∫</mo><mi>f</mi><mo>′</mo><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.2em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi><mo>=</mo></mrow></math>",
    "options": [
      "<math display=\"block\"><mrow><mn>6</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>6</mn><mi>x</mi></mrow></math>",
      "<math display=\"block\"><mrow><mn>6</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>6</mn><mi>x</mi><mo>+</mo><mi>C</mi></mrow></math>",
      "<math display=\"block\"><mrow><mn>2</mn><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>C</mi></mrow></math>",
      "<math display=\"block\"><mrow><mn>2</mn><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup></mrow></math>"
    ],
    "answer": 2,
    "hint": "不定积分要列出所有原函数，它们之间相差一个常数。",
    "steps": [
      "题目给出 f(x)=2x³+3x²。所求积分的被积函数是 f′(x)。",
      "由幂函数求导公式，f′(x)=2×3x²+3×2x=6x²+6x。",
      "逐项积分，6x² 的一个原函数为 6x³/3=2x³，6x 的一个原函数为 6x²/2=3x²。",
      "加上任意常数 C，得到 2x³+3x²+C，对应选项 C。"
    ],
    "verification": "对 2x³+3x²+C 求导得到 6x²+6x，恰为 f′(x)。常数取任何值都不改变导数。",
    "note": "选项 D 只写出了一个原函数，漏掉了任意常数。"
  },
  "b1-1-7": {
    "pending": false,
    "level": "基础",
    "prompt": "求下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mo>∞</mo></mrow></munder><mfrac><mrow><mn>2</mn><msup><mi>x</mi><mn>3</mn></msup><mo>−</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>7</mn></mrow><mrow><mn>6</mn><msup><mi>x</mi><mn>3</mn></msup><mo>+</mo><mn>4</mn><mi>x</mi><mo>−</mo><mn>2</mn></mrow></mfrac></mrow></math>",
    "blanks": [
      {
        "label": "极限值",
        "answer": "1/3"
      }
    ],
    "hint": "把分子和分母同时除以最高次幂 x³。",
    "steps": [
      "分子、分母的最高次都是三次，直接代入会出现无穷比无穷。",
      "分子除以 x³ 得 2−2/x²+7/x³，分母除以 x³ 得 6+4/x²−2/x³。",
      "当 x 的绝对值越来越大时，1/x² 和 1/x³ 都趋于 0。分母的极限是 6，不为 0，可以直接相除。",
      "原极限为 (2−0+0)/(6+0−0)=2/6=1/3。"
    ],
    "verification": "原分式减去 1/3，得到 (−10x+23)/[3(6x³+4x−2)]。分子次数较低，差趋于 0。",
    "note": "要同除分子和分母里的每一项。最高次项系数直接相比的前提是最高次数相同。"
  },
  "b1-1-8": {
    "pending": false,
    "level": "基础",
    "prompt": "当 x→0 时，等价关系如下。求常数 a。",
    "formula": "<math display=\"block\"><mrow><mo>(</mo><msup><mi>e</mi><mrow><mn>3</mn><mi>x</mi></mrow></msup><mo>−</mo><mn>1</mn><mo>)</mo><mo>∼</mo><mi>a</mi><mi>x</mi></mrow></math>",
    "blanks": [
      {
        "label": "a",
        "answer": "3"
      }
    ],
    "hint": "等价无穷小的定义是两者之比趋于 1。",
    "steps": [
      "当 x→0 时，3x 也趋于 0。基本极限是当 u→0 时，(e^u−1)/u→1。",
      "把 u 换为 3x，得 (e^(3x)−1)/(3x)→1。",
      "题目要求 (e^(3x)−1)/(ax)→1。将左边写成 [(e^(3x)−1)/(3x)]·(3/a)，其中 a≠0。",
      "因此 3/a=1，两边乘 a 得 a=3。"
    ],
    "verification": "令 g(x)=e^(3x)，则 g(0)=1，g′(0)=3。由导数定义，(e^(3x)−1)/x 的极限就是 3。",
    "note": "若只要求同阶，比值可以是任意非零有限数。等价要求比值恰好趋于 1。"
  },
  "b1-1-9": {
    "pending": false,
    "level": "进阶",
    "prompt": "求曲线的拐点坐标，依次填写横坐标和纵坐标。",
    "formula": "<math display=\"block\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>3</mn></msup><mo>−</mo><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mi>x</mi></mrow></math>",
    "blanks": [
      {
        "label": "横坐标",
        "answer": "1"
      },
      {
        "label": "纵坐标",
        "answer": "-3"
      }
    ],
    "hint": "先找二阶导数为零的点，检查它两侧的凹凸性，再求纵坐标。",
    "steps": [
      "逐项求导得 y′=3x²−6x−1，再求导得 y″=6x−6=6(x−1)。",
      "令 y″=0，解得 x=1。多项式处处有二阶导数，没有其他候选点。",
      "当 x 小于 1 时，y″ 为负。当 x 大于 1 时，y″ 为正。曲线的凹凸性在这里发生改变。",
      "把 1 代回原函数，y(1)=1³−3×1²−1=−3，所以拐点为 (1, −3)。"
    ],
    "verification": "令 x=1+t，展开原函数得 y=−3−4t+t³。它与该点切线 y=−3−4t 的差为 t³，在 t=0 两侧变号。",
    "note": "只解出 y″=0 还不够。确认变号后，要把横坐标代回原函数求纵坐标。"
  },
  "b1-1-10": {
    "pending": false,
    "level": "基础",
    "prompt": "求函数的单调减少区间。按从小到大的顺序填写两个端点。",
    "formula": "<math display=\"block\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>3</mn></msup><mo>−</mo><mn>3</mn><mi>x</mi></mrow></math>",
    "blanks": [
      {
        "label": "左端点",
        "answer": "-1"
      },
      {
        "label": "右端点",
        "answer": "1"
      }
    ],
    "hint": "先求导数为负的范围，再检查端点是否影响单调性。",
    "steps": [
      "求导得 y′=3x²−3=3(x+1)(x−1)。",
      "令 y′=0 得 x=−1 和 x=1。这两个数把数轴分成三段。",
      "在 −1 左边，两因式都为负，乘积为正。在 −1 与 1 之间，两因式一正一负，乘积为负。在 1 右边，两因式都为正。",
      "因此导数为负的区间为 (−1, 1)。若要求最大严格递减区间，两个端点也可以纳入，写成 [−1, 1]。"
    ],
    "verification": "在闭区间内任选 a 小于 b。由中值定理，f(b)−f(a)=f′(ξ)(b−a)，其中 ξ 严格位于 −1 与 1 之间，故差为负。",
    "note": "原卷未说明端点写法。网站只核对两个端点，不根据圆括号或方括号判错。"
  },
  "b1-1-11": {
    "pending": true
  },
  "b1-1-12": {
    "pending": true
  },
  "b1-1-13.1": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><msqrt><mrow><mn>1</mn><mo>+</mo><mn>3</mn><mi>x</mi></mrow></msqrt><mo>−</mo><mn>1</mn></mrow><mrow><mi mathvariant=\"normal\">arcsin</mi><mi>x</mi></mrow></mfrac></mrow></math>",
    "result": "3/2",
    "hint": "分子是两个接近的数相减，乘共轭式，把根号差化成含 x 的乘积。",
    "steps": [
      "直接代入 x=0，分子为 √1−1=0，分母为 arcsin 0=0，得到 0/0 型。",
      "分子、分母同时乘 √(1+3x)+1。用 (a−b)(a+b)=a²−b²，分子化为 1+3x−1=3x。",
      "原式变成 [3/(√(1+3x)+1)]·[x/arcsin x]。第一项趋于 3/(1+1)=3/2。",
      "令 t=arcsin x，则 x=sin t。当 x→0 时，t→0，第二项 sin t/t→1。两项相乘得到 3/2。"
    ],
    "verification": "用洛必达法则，分子导数为 3/[2√(1+3x)]，分母导数为 1/√(1−x²)。两者相除后令 x→0，仍得 3/2。",
    "note": "共轭式要同时乘在分子和分母上。根号覆盖整个 1+3x，外面的 −1 不在根号里。"
  },
  "b1-1-13.2": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mn>2</mn><mi>x</mi><mo>)</mo></mrow><mrow><mo>−</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mi>x</mi></mrow></mfrac></mrow></msup></mrow></math>",
    "result": "e⁻⁶",
    "hint": "把含变量的指数移到对数前面，再使用 ln(1+u)/u 的极限。",
    "steps": [
      "在 0 附近，1+2x 为正。令 y=(1+2x)^(−3/x)，则 y 为正，可以取自然对数。",
      "用 ln(a^b)=b ln a，得 ln y=(−3/x) ln(1+2x)。",
      "为了让分母与对数里的增量 2x 对应，写成 ln y=−6·[ln(1+2x)/(2x)]。",
      "令 u=2x，则 u→0。由 ln(1+u)/u→1，得到 ln y→−6。",
      "还原原变量，y=e^(ln y)。指数函数连续，所以原极限为 e⁻⁶。"
    ],
    "verification": "直接改写成 [(1+2x)^(1/(2x))]^(−6)。中括号内由第二个重要极限趋于 e，外面的指数为 −6，结果一致。",
    "note": "原图指数前有负号，指数整体是 −3/x。−6 是对数的极限，最后还要取指数。"
  },
  "b1-1-13.3": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>x</mi><mo>−</mo><mi mathvariant=\"normal\">sin</mi><mi>x</mi></mrow><mrow><msup><mi>x</mi><mn>3</mn></msup></mrow></mfrac></mrow></math>",
    "result": "1/6",
    "hint": "分子中两个一次项抵消，先用一次洛必达法则，再利用半角公式。",
    "steps": [
      "当 x→0 时，x−sin x 和 x³ 都趋于 0，属于 0/0 型。分母导数 3x² 在 0 附近去掉 0 后不为零。",
      "分子、分母分别求导，转为求 (1−cos x)/(3x²) 的极限。",
      "由 1−cos x=2 sin²(x/2)，把式子写成 2 sin²(x/2)/(3x²)。",
      "因为 x²=4(x/2)²，上式等于 (1/6)·[sin(x/2)/(x/2)]²。",
      "当 x→0 时，方括号内趋于 1，最后得到 (1/6)×1²=1/6。"
    ],
    "verification": "从 (1−cos x)/(3x²) 再用一次洛必达法则，得到 sin x/(6x)。由 sin x/x→1，结果仍为 1/6。",
    "note": "不能在 x−sin x 里直接把 sin x 换成 x。这样会抹掉决定答案的三次项。"
  },
  "b1-1-13.4": {
    "pending": false,
    "level": "挑战",
    "prompt": "计算下列右极限。",
    "formula": "<math display=\"block\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><msup><mn>0</mn><mo>+</mo></msup></mrow></munder><mfrac><mrow><mi mathvariant=\"normal\">ln</mi><mi mathvariant=\"normal\">tan</mi><mn>7</mn><mi>x</mi></mrow><mrow><mi mathvariant=\"normal\">ln</mi><mi mathvariant=\"normal\">tan</mi><mn>2</mn><mi>x</mi></mrow></mfrac></mrow></math>",
    "result": "1",
    "hint": "比较两个对数的差。若差趋于有限数，而分母的绝对值无限增大，商就趋于 1。",
    "steps": [
      "x 从右侧趋于 0 时，tan(7x) 和 tan(2x) 都是接近 0 的正数，两个对数都有意义且都趋于负无穷。",
      "把分子写成分母加上差值，再除以分母，得 1+ [ln(tan(7x))−ln(tan(2x))]/ln(tan(2x))。",
      "利用 ln a−ln b=ln(a/b)，差值化为 ln[tan(7x)/tan(2x)]。",
      "将对数里的商写成 [tan(7x)/(7x)]·(7/2)·[2x/tan(2x)]，首尾两项都趋于 1，故商趋于 7/2。",
      "分子差值趋于有限数 ln(7/2)，分母趋于负无穷，附加的分式趋于 0。原极限为 1+0=1。"
    ],
    "verification": "对 ln(tan(kx)) 求导得 k/[sin(kx)cos(kx)]=2k/sin(2kx)。用洛必达法则，得到 (7/2)·sin(4x)/sin(14x)→(7/2)·(4/14)=1。",
    "note": "题目是两个对数相除。只有两个对数相减时才能合并成商的对数。注意 x→0⁺。"
  },
  "b1-1-14": {
    "pending": false,
    "level": "进阶",
    "prompt": "设 x 是 y 的函数，由下列方程确定。求 y=0 时的 dx/dy。",
    "formula": "<math display=\"block\"><mrow><mi>x</mi><mo>=</mo><mi>φ</mi><mo>(</mo><mi>y</mi><mo>)</mo></mrow></math><math display=\"block\"><mrow><msup><mi>e</mi><mi>x</mi></msup><mo>−</mo><msup><mi>e</mi><mi>y</mi></msup><mo>+</mo><mi>x</mi><mi>y</mi><mo>=</mo><mn>0</mn></mrow></math><math display=\"block\"><mrow><mrow><mi>x</mi><mo>′</mo></mrow><msub><mo>|</mo><mrow><mi>y</mi><mo>=</mo><mn>0</mn></mrow></msub></mrow></math>",
    "result": "x′(0)=1",
    "hint": "先用已知的 y 找 x，再把 x 视为随 y 变化的量，对等式两边求导。",
    "steps": [
      "令 y=0 得 e^x−1+0=0，即 e^x=1，所以 x=0。对应点为 (0,0)。",
      "记 x′=dx/dy。对 y 求导时，e^x 的导数为 e^x·x′，−e^y 的导数为 −e^y。",
      "乘积 xy 的导数为 x′y+x。等号右侧的 0 是常数，导数为 0，故 e^x·x′−e^y+yx′+x=0。",
      "将含 x′ 的项放到一起，(e^x+y)x′=e^y−x，解得 x′=(e^y−x)/(e^x+y)。",
      "在 (0,0) 处分母为 1，代入得 x′=(1−0)/(1+0)=1。"
    ],
    "verification": "在原点附近 e^x−1 与 x 同阶且等价，e^y−1 与 y 等价，xy 为高阶项。一次近似为 x−y=0，故切线为 x=y，斜率相符。",
    "note": "题目给的是 x=φ(y)，自变量为 y。若一开始就令 y=0 再求导，会丢掉函数变化的信息。"
  },
  "b1-1-15": {
    "pending": false,
    "level": "进阶",
    "prompt": "求曲线在指定横坐标处的切线方程和法线方程。",
    "formula": "<math display=\"block\"><mrow><mi>y</mi><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mi>x</mi></mrow></mfrac></mrow></math><math display=\"block\"><mrow><mi>x</mi><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></mrow></math>",
    "result": "切线 y=−4x+4，法线 y=x/4+15/8",
    "hint": "先算切点和切线斜率，再用两条直线互相垂直的关系求法线斜率。",
    "steps": [
      "把 x=1/2 代入 y=1/x，得 y=2，切点为 (1/2, 2)。",
      "写成 y=x^(−1)，求导得 y′=−1/x²。因此切线斜率为 −1/(1/2)²=−4。",
      "用点斜式 y−y₀=k(x−x₀)，得 y−2=−4(x−1/2)=−4x+2，所以切线为 y=−4x+4。",
      "法线经过切点并垂直于切线。设法线斜率为 k，则 (−4)k=−1，解得 k=1/4。",
      "法线为 y−2=(x−1/2)/4=x/4−1/8。两边加 2，得 y=x/4+15/8。"
    ],
    "verification": "当 x=1/2 时，切线上 y=−2+4=2，法线上 y=1/8+15/8=2。两斜率的乘积为 −4×1/4=−1。",
    "note": "法线斜率要取切线斜率的负倒数。展开法线方程时，常数项为 2−1/8。"
  },
  "b1-1-16.1": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列不定积分。",
    "formula": "<math display=\"block\"><mrow><mo>∫</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mi>x</mi><mroot><mrow><mi>x</mi></mrow><mn>3</mn></mroot></mrow></mfrac><mspace width=\"0.2em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "−3/∛x+C，x≠0",
    "hint": "用 u=∛x 去掉立方根，分母中 x 和 ∛x 两个因子都要替换。",
    "steps": [
      "原式分母是 x·∛x，故 x≠0。令 u=∛x，则 x=u³，dx=3u² du。",
      "用 u 代入分母得 x·∛x=u³·u=u⁴。因此积分变为 ∫(3u²/u⁴) du=3∫u^(−2) du。",
      "幂函数积分时，指数加 1，再除以新指数。这里 −2+1=−1，得到 3u^(−1)/(−1)+C=−3/u+C。",
      "代回 u=∛x，得 −3/∛x+C。零点两侧分别成立，积分常数可以不同。"
    ],
    "verification": "由 u³=x 可得 du/dx=1/(3u²)。对 −3/u 求导，得到 (3/u²)·1/(3u²)=1/u⁴=1/(x·∛x)，与被积函数相同。",
    "note": "根号左上角的 3 是根指数。实立方根允许负数，只有使分母为零的 x=0 必须排除。"
  },
  "b1-1-16.2": {
    "pending": false,
    "level": "基础",
    "prompt": "计算下列不定积分。",
    "formula": "<math display=\"block\"><mrow><mo>∫</mo><mn>3</mn><mi mathvariant=\"normal\">cos</mi><mo>(</mo><mn>3</mn><mi>x</mi><mo>+</mo><mn>1</mn><mo>)</mo><mspace width=\"0.2em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "sin(3x+1)+C",
    "hint": "观察余弦内部的 3x+1，它的导数恰好是外面的系数 3。",
    "steps": [
      "令 u=3x+1，对 x 求导得 du/dx=3，所以 du=3 dx。",
      "将 3 dx 整体替换为 du，原积分化为 ∫cos u du。",
      "因为 (sin u)′=cos u，所以积分是 sin u+C。",
      "把 u 换回 3x+1，得到 sin(3x+1)+C。"
    ],
    "verification": "求导得到 cos(3x+1)·3+0=3cos(3x+1)，正好回到原被积函数。",
    "note": "外面的 3 已经和 dx 一起换成 du，不能再多乘或多除一个 3。"
  },
  "b1-1-16.3": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列不定积分。",
    "formula": "<math display=\"block\"><mrow><mo>∫</mo><mi>x</mi><msup><mi>e</mi><mrow><mo>−</mo><mi>x</mi></mrow></msup><mspace width=\"0.2em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "−(x+1)e^(−x)+C",
    "hint": "用分部积分，把 x 求导变成 1，把 e^(−x) 积分。",
    "steps": [
      "分部积分的公式为 ∫u dv=uv−∫v du。选择 u=x，dv=e^(−x) dx。",
      "由 u=x 得 du=dx。因为 [−e^(−x)]′=e^(−x)，所以可取 v=−e^(−x)。",
      "代入公式得 −xe^(−x)−∫[−e^(−x)] dx=−xe^(−x)+∫e^(−x) dx。",
      "剩下的积分为 −e^(−x)+C。合并得到 −xe^(−x)−e^(−x)+C=−(x+1)e^(−x)+C。"
    ],
    "verification": "对结果用乘积法则求导，得 −e^(−x)+(x+1)e^(−x)=xe^(−x)。",
    "note": "积分 e^(−x) 时会出现一个负号。分部积分公式本身也带减号，应先写好括号。"
  },
  "b1-1-16.4": {
    "pending": false,
    "level": "挑战",
    "prompt": "计算下列定积分。",
    "formula": "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mrow><mn>4</mn></mrow><mrow><mn>9</mn></mrow></msubsup><mfrac><mrow><msqrt><mrow><mi>x</mi></mrow></msqrt></mrow><mrow><msqrt><mrow><mi>x</mi></mrow></msqrt><mo>−</mo><mn>1</mn></mrow></mfrac><mspace width=\"0.2em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "7+2 ln 2",
    "hint": "令 u=√x，把上下限一起换成 u 的值，再用多项式除法拆分。",
    "steps": [
      "原积分从 4 到 9。令 u=√x，则 x=u²，dx=2u du。x=4 时 u=2，x=9 时 u=3。",
      "分子变成 u，分母变成 u−1。再乘上 2u du，得到从 2 到 3 对 2u²/(u−1) 积分。",
      "因为 u²=(u−1)(u+1)+1，所以 2u²/(u−1)=2u+2+2/(u−1)。",
      "逐项积分得 u²+2u+2 ln|u−1|。在区间 [2,3] 上 u−1 为正，可以去掉绝对值。",
      "上限代入得 9+6+2 ln 2，下限代入得 4+4+2 ln 1=8。相减得 15+2 ln 2−8=7+2 ln 2。"
    ],
    "verification": "将原函数写回 x+2√x+2 ln(√x−1)。求导得 1+1/√x+1/[√x(√x−1)]=1+1/(√x−1)=√x/(√x−1)。",
    "note": "分母是 √x−1，减 1 在根号外。大纲的题号归类有出入，按卷面采用根式换元。"
  },
  "b1-1-16.5": {
    "pending": false,
    "level": "进阶",
    "prompt": "计算下列定积分。",
    "formula": "<math display=\"block\"><mrow><msubsup><mo>∫</mo><mrow><mn>0</mn></mrow><mrow><mi>π</mi></mrow></msubsup><mi>x</mi><mi mathvariant=\"normal\">sin</mi><mn>2</mn><mi>x</mi><mspace width=\"0.2em\"/><mi mathvariant=\"normal\">d</mi><mi>x</mi></mrow></math>",
    "result": "−π/2",
    "hint": "用分部积分把 x 求导。先求出 sin(2x) 的原函数，再代入上下限。",
    "steps": [
      "设 u=x，dv=sin(2x) dx，则 du=dx。因为 [cos(2x)]′=−2sin(2x)，可取 v=−cos(2x)/2。",
      "由分部积分公式，从 0 到 π 的原积分等于 [−x cos(2x)/2] 在上、下限的差，加上从 0 到 π 对 cos(2x)/2 的积分。",
      "第一项为 −π cos(2π)/2−0=−π/2，因为 cos(2π)=1。",
      "第二项的原函数为 sin(2x)/4。代入得 [sin(2π)−sin 0]/4=0。",
      "两项相加，所求定积分为 −π/2。"
    ],
    "verification": "把积分分成两个半段。后半段令 x=t+π/2，正弦变为 −sin(2t)。与前半段相加后只剩 −(π/2) 乘以从 0 到 π/2 的 sin(2t) 积分，该积分等于 1。",
    "note": "sin 2x 表示 sin(2x)，不能读成 sin²x。后半段的 x 更大，负值贡献也更大。"
  },
  "b1-1-17": {
    "pending": false,
    "level": "进阶",
    "prompt": "求曲线的极值。",
    "formula": "<math display=\"block\"><mrow><mi>y</mi><mo>=</mo><mn>2</mn><msup><mi>x</mi><mn>3</mn></msup><mo>−</mo><mn>6</mn><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>18</mn><mi>x</mi><mo>+</mo><mn>7</mn></mrow></math>",
    "result": "x=−1 时极大值为 17，x=3 时极小值为 −47",
    "hint": "先根据一阶导数变号判定极值类型，再将对应的 x 代回原式。",
    "steps": [
      "求导得 y′=6x²−12x−18=6(x²−2x−3)=6(x+1)(x−3)。",
      "令 y′=0 得 x=−1 或 x=3。导数在其余各点都有定义。",
      "在 −1 左侧，两个因子都为负，导数为正。两点之间导数为负，3 右侧导数为正。函数先增、再减、再增。",
      "在 x=−1 处由增转减，极大值为 2×(−1)³−6×(−1)²−18×(−1)+7=−2−6+18+7=17。",
      "在 x=3 处由减转增，极小值为 2×27−6×9−18×3+7=54−54−54+7=−47。"
    ],
    "verification": "二阶导数为 12x−12。在 −1 处为 −24，在 3 处为 24，分别确认极大与极小。再用嵌套式 [(2x−6)x−18]x+7 代入两点，也得 17 和 −47。",
    "note": "−1、3 是极值点的横坐标。题目要求极值，必须写出函数值，尤其要算准 −54+7。"
  },
  "b1-1-18.1": {
    "pending": false,
    "level": "基础",
    "prompt": "图形 D 由下列曲线、直线与 x 轴围成。求面积 S。",
    "formula": "<math display=\"block\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></math><math display=\"block\"><mrow><mi>x</mi><mo>=</mo><mn>2</mn></mrow></math>",
    "result": "S=8/3",
    "hint": "把区域切成许多竖直窄条，窄条的高度等于上边界减下边界。",
    "steps": [
      "x 轴的方程为 y=0。令 x²=0，得抛物线与 x 轴交于 (0,0)。",
      "直线 x=2 与 x 轴交于 (2,0)，与抛物线交于 (2,4)，所以横坐标从 0 到 2。",
      "在这段区间内，上边界为 y=x²，下边界为 y=0。窄条面积约为 x² 乘以宽度，故 S 等于从 0 到 2 对 x² 积分。",
      "x² 的一个原函数是 x³/3。代入上下限得到 S=2³/3−0³/3=8/3。"
    ],
    "verification": "改用水平窄条。y 从 0 到 4，左端 x=√y，右端 x=2。对 2−√y 积分得 2y−(2/3)y√y，上下限相减为 8−16/3=8/3。",
    "note": "x=2 是右边界，左边界由抛物线与 x 轴的交点确定。不要把 y 的上界 4 当成 x 的上界。"
  },
  "b1-1-18.2": {
    "pending": false,
    "level": "进阶",
    "prompt": "图形 D 由下列曲线、直线与 x 轴围成。求绕 x 轴旋转一周所得体积 V。",
    "formula": "<math display=\"block\"><mrow><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></math><math display=\"block\"><mrow><mi>x</mi><mo>=</mo><mn>2</mn></mrow></math>",
    "result": "V=32π/5",
    "hint": "沿 x 轴切片，每个截面都是圆盘。先算圆盘面积，再沿 x 轴积分。",
    "steps": [
      "由 x²=0 得左端 x=0，直线 x=2 给出右端。对每一个固定的 x，区域从 y=0 延伸至 y=x²。",
      "这段竖线绕 x 轴旋转一周形成圆盘。半径是到 x 轴的距离 r=x²，内半径为 0。",
      "圆盘面积为 A(x)=πr²=π(x²)²=πx⁴，故 V 等于从 0 到 2 对 πx⁴ 积分。",
      "x⁴ 的原函数为 x⁵/5，因此 V=π(2⁵/5−0⁵/5)=32π/5。"
    ],
    "verification": "用水平圆柱壳复核。y 从 0 到 4，壳半径为 y，长度为 2−√y。对 2πy(2−√y) 积分，得 2π[y²−(2/5)y²√y]，代入得到 2π(16−64/5)=32π/5。",
    "note": "半径已经是 x²，计算圆盘面积时还要平方一次。旋转轴为 x 轴，体积里要保留 π。"
  }
};
