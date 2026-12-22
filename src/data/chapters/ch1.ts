import type { ExerciseQuestion } from '@/components/learning/InteractiveBuildingBlocks';
import type { SectionModuleSpec } from '@/data/sectionTypes';

/* ========================================================================== */
/* 1.1 二阶与三阶行列式                                                         */
/* ========================================================================== */
const EX_1_1: ExerciseQuestion[] = [
  {
    id: 'ex-1-1-1',
    sectionId: '1.1',
    type: 'scalar',
    title: '计算二阶行列式',
    prompt: '利用二阶行列式对角线法则，计算下方行列式的值：',
    promptLatex: 'D = \\begin{vmatrix} 5 & -2 \\\\ 3 & 4 \\end{vmatrix}',
    expected: 26,
    explanation: '主对角线乘积减去副对角线乘积：5×4 − (−2)×3 = 20 − (−6) = 26。',
    errorTag: 'calculation',
  },
  {
    id: 'ex-1-1-2',
    sectionId: '1.1',
    type: 'scalar',
    title: '计算三阶行列式',
    prompt: '利用三阶对角线法则（右下方向相加，左下方向相减），计算下方三阶行列式：',
    promptLatex: 'D = \\begin{vmatrix} 1 & 2 & 0 \\\\ 3 & -1 & 2 \\\\ 2 & 0 & 4 \\end{vmatrix}',
    expected: -20,
    explanation:
      '正项：1×(−1)×4 + 2×2×2 + 0×3×0 = −4 + 8 + 0 = 4；负项：0×(−1)×2 + 1×2×0 + 2×3×4 = 24；结果 D = 4 − 24 = −20。',
    errorTag: 'calculation',
  },
];

const QUIZ_1_1: ExerciseQuestion[] = [
  {
    id: 'quiz-1-1-1',
    sectionId: '1.1',
    type: 'scalar',
    title: '二阶行列式反号验证',
    prompt: '求下列二阶行列式的值：',
    promptLatex: 'D = \\begin{vmatrix} 2 & 7 \\\\ 3 & 5 \\end{vmatrix}',
    expected: -11,
    explanation: 'D = 2×5 − 7×3 = 10 − 21 = −11。负号表示两列向量构成的平行四边形定向翻转。',
    errorTag: 'calculation',
  },
  {
    id: 'quiz-1-1-2',
    sectionId: '1.1',
    type: 'scalar',
    title: '含参数二阶行列式为零',
    prompt: '当二阶行列式等于 0 时，求实数 x 的精确值（支持分数）：',
    promptLatex: '\\begin{vmatrix} 3x & 4 \\\\ 2 & 5 \\end{vmatrix} = 0',
    expected: '8/15',
    explanation: '展开得 15x − 8 = 0，解得 x = 8/15。',
    errorTag: 'calculation',
  },
  {
    id: 'quiz-1-1-3',
    sectionId: '1.1',
    type: 'choice',
    title: '对角线法则的适用边界',
    prompt: '关于对角线法则（沙路法则），下面哪句话是正确的？',
    options: [
      { id: 'a', text: '四阶行列式只需画 4 条正斜线和 4 条负斜线即可' },
      { id: 'b', text: '仅适用于二阶和三阶行列式，四阶及以上不能套用对角线法则' },
      { id: 'c', text: '二阶行列式为 0 说明所有元素都必须为 0' },
      { id: 'd', text: '交换二阶行列式的两列，数值保持不变' },
    ],
    correctId: 'b',
    explanation:
      '四阶行列式展开共有 4! = 24 项，而简单斜线只有 8 项，漏掉了 16 项，因此对角线法则只适用于二阶与三阶。',
    errorTag: 'concept',
  },
];

const SPEC_1_1: SectionModuleSpec = {
  sectionId: '1.1',
  chapterLabel: '第一章 · §1',
  title: '二阶与三阶行列式',
  subtitle: '消元公式中的分母、有向面积与对角线法则',
  sourceNote: '同济第七版 第一章 §1（课件同步）',
  exercises: EX_1_1,
  quiz: QUIZ_1_1,
  slides: [
    {
      id: '1.1-area-proof',
      stage: 'intuition',
      title: '不背公式，怎样看出这块面积是 3？',
      kind: 'lab',
      labId: 'area-proof',
      wide: false,
    },
    {
      id: '1.1-intuition',
      stage: 'intuition',
      title: '沿两支箭头各走几份，能到达 (5, 4)？',
      kind: 'lab',
      labId: 'elimination',
      wide: false,
      intro: '蓝箭头每份向右 2 格、向上 1 格，黄箭头每份向右 1 格、向上 2 格。把两种份数叫作 $x$ 和 $y$。要到达 $(5,4)$，向右的距离加起来得是 5，向上的距离加起来得是 4。这就是下面两个方程的来历。先消掉 $y$，看看刚才的面积 3 会出现在哪里。',
    },
    {
      id: '1.1-coefficients',
      stage: 'intuition',
      title: '把四个系数变成一个数',
      kind: 'prose',
      paragraphs: [
        '上一页的两行是 $2x+y=5$ 和 $x+2y=4$。每个未知数前面的倍数叫作**系数**。单独一个 $y$ 就是 $1y$，所以两行的系数依次是 $(2,1)$ 和 $(1,2)$。',
        '把系数按原来的位置写在两条竖线中间。二阶表示有两行两列。先算左上乘右下，再减去右上乘左下。',
      ],
      formula: '\\begin{vmatrix}2&1\\\\1&2\\end{vmatrix}=2\\times2-1\\times1=3',
      highlight: {
        title: '如果算出来是 0 呢？',
        body: '试试 $x+y=3$ 和 $2x+2y=6$。第二式只是第一式的两倍，消元得到 $0=0$，有无穷多组解。把 6 改成 7 就会得到矛盾。两次行列式都是 0，都不能唯一确定两个未知数。',
      },
    },
    {
      id: '1.1-lab',
      stage: 'explore',
      title: '交换两列，面积和符号各发生了什么变化？',
      kind: 'lab',
      intro: '把每一列看成一支箭头。第一列 $(2,1)$ 表示向右走 2 格、向上走 1 格。两支箭头围出的平行四边形面积是行列式的绝对值。先点“交换两列”，再点“两列共线”，观察数值怎样从 3 变成 −3、再变成 0。',
      labId: 'det-area',
    },
    {
      id: '1.1-sarrus',
      stage: 'explore',
      title: '三行三列时，六条斜线从哪里来？',
      kind: 'lab',
      labId: 'sarrus',
      wide: false,
      intro: '左边三列是原来的数表，虚线右边只是把前两列再抄一次，方便沿斜线读数。依次点下面六个按钮，看每次圈出哪三个数。把向右下的三个乘积相加，再减去向左下的三个乘积之和。',
    },
    {
      id: '1.1-def',
      stage: 'definition',
      title: '二阶与三阶行列式的对角线法则',
      kind: 'definition',
      geoIntuition: {
        title: '三阶行列式的几何意义：有向体积',
        body: '三阶行列式的三列对应三维空间中的三个向量，其绝对值等于这三个向量张成的平行六面体的体积；若三向量共面，体积为 $0$，行列式也为 $0$。',
      },
      definitions: [
        {
          label: '从数字到字母',
          title: '二阶行列式与下标',
          body: '把四个位置分别命名。$a_{ij}$ 中第一个下标是行号，第二个是列号。例如 $a_{12}$ 指第 1 行第 2 列，也就是右上角。仍按刚才的两条对角线计算。',
          math: '\\begin{vmatrix}a_{11}&a_{12}\\\\a_{21}&a_{22}\\end{vmatrix}=a_{11}a_{22}-a_{12}a_{21}',
        },
        {
          label: '增加一行一列',
          title: '三阶行列式与沙路（对角线）法则',
          body: '和上一页的六条斜线一一对应。每个乘积从三行各取一个数。先加沿右下方向读出的三项，再减去沿左下方向读出的三项之和。',
          math: '\\begin{vmatrix} a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33} \\end{vmatrix} = (a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}) - (a_{13}a_{22}a_{31} + a_{12}a_{21}a_{33} + a_{11}a_{23}a_{32})',
        },
      ],
      pitfalls: [
        {
          title: '千万别把对角线法则搬到四阶及以上！',
          body: '二阶有 2 项，三阶有 6 项。四阶应有 24 项，照着刚才的办法却只能画出 8 条斜线。下一节用排列来数清全部的项。',
        },
      ],
    },
    {
      id: '1.1-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '消去 y 后，为什么会出现两个乘积之差？',
      proofTitle: '对齐系数',
      steps: [
        {
          id: 'step-1',
          statement: '把两式写成 ax+by=p 和 cx+dy=q。第一式乘 d，第二式乘 b。',
          math: 'adx+bdy=pd,\\quad bcx+bdy=bq',
          reasonTitle: '对齐系数',
          reasonDetail: '两式里的 y 都带有系数 bd，可以通过相减把这一项消去。',
        },
        {
          id: 'step-2',
          statement: '第一式减第二式，合并含 x 的两项。',
          math: '(ad-bc)x=pd-bq',
          reasonTitle: '提取公因子',
          reasonDetail: '从 adx 和 bcx 中都能提取 x。代回前面的数字，系数恰好是 2×2−1×1。',
        },
        {
          id: 'step-3',
          statement: '当 ad−bc 不为零，就能把两边同除以它。',
          math: 'x=\\frac{pd-bq}{ad-bc}',
          reasonTitle: '除法的条件',
          reasonDetail: '如果它为零，这一步不能做。还要回到原方程，检查两个条件是否冲突。',
        },
      ],
    },
    {
      id: '1.1-numeric',
      stage: 'examples',
      title: '先手算一次带负数的二阶行列式',
      kind: 'example',
      problem: {
        id: 'example-1-1-numeric',
        tag: '基础巩固',
        hint: '把右上角的 −1 连同负号一起相乘。',
        pitfall: '第二个积是负数，做减法时要把它括起来。',
        title: '右上角有负号时怎么减？',
        questionText: '先分别算出两条对角线上的乘积，再做减法。',
        questionLatex: '\\begin{vmatrix}3&-1\\\\2&4\\end{vmatrix}',
        solutionSteps: [
          { label: '从左上走到右下', latex: '3\\times4=12' },
          { label: '从右上走到左下，带上负号', latex: '(-1)\\times2=-2' },
          { label: '用第一个积减去第二个积', latex: '12-(-2)=14', note: '减去一个负数等于加上它的相反数。这里要加 2。' },
        ],
      },
    },
    {
      id: '1.1-ex1',
      stage: 'examples',
      title: '例题：用三阶对角线法则求解含参行列式',
      kind: 'example',
      problem: {
        id: 'exam-1-1-1',
        tag: '基础巩固',
        title: '计算三阶行列式并解方程 D = 0',
        questionText: '求满足下方三阶行列式等于 0 的实数 x：',
        questionLatex: '\\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 3 & x \\\\ 4 & 9 & x^2 \\end{vmatrix} = 0',
        hint: '按三阶对角线法则写出全部 6 项，再把关于 x 的二次多项式因式分解。',
        solutionSteps: [
          {
            label: '写出三条主斜线（正号项）之积',
            latex: '1\\cdot 3\\cdot x^2 + 1\\cdot x\\cdot 4 + 1\\cdot 2\\cdot 9 = 3x^2 + 4x + 18',
          },
          {
            label: '写出三条副斜线（负号项）之积',
            latex: '1\\cdot 3\\cdot 4 + 1\\cdot 2\\cdot x^2 + 1\\cdot x\\cdot 9 = 12 + 2x^2 + 9x',
          },
          {
            label: '正项减负项并因式分解',
            latex: 'D = (3x^2 + 4x + 18) - (2x^2 + 9x + 12) = x^2 - 5x + 6 = (x - 2)(x - 3) = 0',
            note: '由此解得 x = 2 或 x = 3。直觉印证：当 x = 2 时第 3 列与第 1 列相同；当 x = 3 时第 3 列与第 2 列相同，平行六面体压扁，体积自然为 0！',
          },
        ],
        pitfall: '算负号项时要整体加括号再相减，最常见失误是只给第一项变号、忘了后两项也要变号。',
      },
    },
    {
      id: '1.1-methods',
      stage: 'methods',
      title: '二阶与三阶行列式计算要领',
      kind: 'methods',
      items: [
        {
          id: 'm1',
          shortTitle: '三阶对角线防错法',
          title: '在右侧虚抄前两列，避免斜线拐弯出错',
          when: '手算一般 3×3 数字行列式（零元素不多时）',
          steps: [
            { text: '草稿纸上把第 1 列和第 2 列轻抄在行列式右侧，变成 3×5 的数阵。' },
            { text: '从左上角出发画 3 条向右下的直斜线，乘积全部相加。' },
            { text: '从右上角出发画 3 条向左下的直斜线，乘积之和整体减去。' },
          ],
          tip: '如果某一行或某一列有两个 0，学完 1.5 按行展开后会算得更快！',
        },
      ],
    },
    ...EX_1_1.map((q, idx) => ({
      id: `1.1-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '1.1-mastery',
      stage: 'mastery',
      title: '1.1 掌握检测',
      kind: 'mastery',
      questions: QUIZ_1_1,
    },
  ],
};

/* ========================================================================== */
/* 1.2 全排列和对换                                                            */
/* ========================================================================== */
const EX_1_2: ExerciseQuestion[] = [
  {
    id: 'ex-1-2-1',
    sectionId: '1.2',
    type: 'scalar',
    title: '计算 5 级排列的逆序数',
    prompt: '求排列 4 2 5 1 3 的逆序数 τ(42513)：',
    expected: 6,
    explanation:
      '逐个向右数比当前数小的元素个数（或向左数比它大的）：4 后有 2,1,3 共 3 个；2 后有 1 共 1 个；5 后有 1,3 共 2 个；1 后 0 个；总计 3+1+2 = 6（偶排列）。',
    errorTag: 'calculation',
  },
  {
    id: 'ex-1-2-2',
    sectionId: '1.2',
    type: 'choice',
    title: '由对换判定奇偶性',
    prompt: '已知 6 级排列 1 5 3 2 6 4 是偶排列，若只将数字 5 与 4 对换位置，新排列的奇偶性是？',
    options: [
      { id: 'a', text: '一定是偶排列' },
      { id: 'b', text: '取决于 5 和 4 之间隔了几个数字' },
      { id: 'c', text: '无法确定' },
      { id: 'd', text: '一定是奇排列' },
    ],
    correctId: 'd',
    explanation: '对换定理：一个排列中的任意两个元素对换（无论是否相邻），排列改变奇偶性。偶排列经一次对换必变为奇排列。',
    errorTag: 'concept',
  },
];

const QUIZ_1_2: ExerciseQuestion[] = [
  {
    id: 'quiz-1-2-1',
    sectionId: '1.2',
    type: 'scalar',
    title: '求 4 级排列逆序数',
    prompt: '求排列 3 4 1 2 的逆序数 τ(3412)：',
    expected: 4,
    explanation: '逆序对为 (3,1), (3,2), (4,1), (4,2)，共 4 个。',
    errorTag: 'calculation',
  },
  {
    id: 'quiz-1-2-2',
    sectionId: '1.2',
    type: 'scalar',
    title: '反序排列的逆序数',
    prompt: '求反序排列 5 4 3 2 1 的逆序数：',
    expected: 10,
    explanation: 'n 级反序排列的逆序数为 n(n−1)/2，当 n = 5 时为 5×4/2 = 10。',
    errorTag: 'calculation',
  },
  {
    id: 'quiz-1-2-3',
    sectionId: '1.2',
    type: 'choice',
    title: '奇偶排列的数目关系',
    prompt: '当 n ≥ 2 时，在全部 n! 个 n 级全排列中，奇排列与偶排列各有多少个？',
    options: [
      { id: 'a', text: '各占一半，均为 n! / 2 个' },
      { id: 'b', text: '偶排列比奇排列多 1 个' },
      { id: 'c', text: '奇排列比偶排列多 1 个' },
      { id: 'd', text: '当 n 为奇数时偶排列更多' },
    ],
    correctId: 'a',
    explanation: '把所有排列的前两个元素互换，就建立了奇排列与偶排列的一一对应，因此两者数目严格相等，各占 n!/2。',
    errorTag: 'concept',
  },
];

const SPEC_1_2: SectionModuleSpec = {
  sectionId: '1.2',
  chapterLabel: '第一章 · §2',
  title: '全排列和对换',
  subtitle: '如何给 n 阶行列式的每一项准确分配正负号',
  sourceNote: '同济第七版 第一章 §2（课件同步）',
  exercises: EX_1_2,
  quiz: QUIZ_1_2,
  slides: [
    {
      id: '1.2-intuition',
      stage: 'intuition',
      title: '三阶行列式 6 项里，谁决定了哪些取正、哪些取负？',
      kind: 'prose',
      paragraphs: [
        '回头看 1.1 的三阶展开式，把每一项按行标 $1, 2, 3$ 排好，只盯着列标：$a_{11}a_{22}a_{33}$ 的列标是 $(1,2,3)$，取正号；$a_{13}a_{22}a_{31}$ 的列标是 $(3,2,1)$，取负号。',
        '3 个正项的列标分别是 $123, 231, 312$，3 个负项的列标分别是 $321, 213, 132$。区分它们的统一标尺正是“排在前面的大数个数”——逆序数。',
      ],
      highlight: {
        title: '直观理解：逆序数衡量“打乱程度”',
        body: '把 $1,2,\\dots,n$ 从小到大排好叫标准次序。每有一对“大数排在小数前面”，就记作一个逆序。交换任意两个位置（对换）一定会翻转“打乱次数的奇偶性”，这正是下一节定义高阶行列式符号与“交换两行变号”的根源。',
      },
    },
    {
      id: '1.2-lab',
      stage: 'explore',
      title: '点击任意两个数字对换，验证奇偶性是否每次必翻转',
      kind: 'lab',
      intro: '分别尝试交换相邻两个数（如 3 和 2）与相隔很远的两个数（如 3 和 4），观察逆序数 $\\tau$ 的奇偶性变化。',
      labId: 'permutation',
    },
    {
      id: '1.2-def',
      stage: 'definition',
      title: '全排列、逆序数与对换定理',
      kind: 'definition',
      definitions: [
        {
          label: '定义',
          title: '逆序数与奇偶排列',
          body: '把 $1,2,\\dots,n$ 排成一列称为一个 $n$ 级全排列，共有 $n!$ 种。排列中所有“前大后小”的数对总数称为该排列的逆序数，记作 $\\tau(p_1p_2\\cdots p_n)$。逆序数为奇数叫奇排列，偶数叫偶排列。',
          math: '\\tau(p_1p_2\\cdots p_n) = \\sum_{i=1}^{n} |\\{j > i : p_i > p_j\\}|',
        },
        {
          label: '核心定理',
          title: '对换改变排列的奇偶性',
          body: '对换排列中任意两个元素（无论是否相邻），奇排列必变为偶排列，偶排列必变为奇排列。推论：任一排列经有限次对换可化为自然排列 $12\\cdots n$，所需对换次数的奇偶性与原排列奇偶性相同。',
        },
      ],
    },
    {
      id: '1.2-proof',
      stage: 'derivation',
      title: '为什么间隔 m 个元素的对换也会改变奇偶性？',
      kind: 'proof',
      proofTitle: '将一般对换拆解为奇数次相邻对换',
      goalLatex: '(\\cdots a, b_1, \\dots, b_m, c \\cdots) \\xrightarrow{2m+1\\text{ 次相邻对换}} (\\cdots c, b_1, \\dots, b_m, a \\cdots)',
      steps: [
        {
          id: 'p1',
          statement: '先看相邻对换：交换紧挨着的两个数 a 和 b，其它元素与 a, b 的相对前后顺序全都不变，只有 (a, b) 这一对的逆序关系反转。',
          reasonTitle: '逆序数增减 1',
          reasonDetail: '若原为 a<b 则逆序数 +1；若原为 a>b 则逆序数 −1。无论哪种，奇偶性必然翻转。',
        },
        {
          id: 'p2',
          statement: '再看间隔 m 个元素的一般对换：先把 a 逐步向右跨过 b₁,…,bₘ 和 c，共需 m+1 次相邻对换。',
          reasonTitle: '把 a 送到 c 的位置',
          reasonDetail: '此时 c 位于 bₘ 右侧紧邻处，a 已到位。',
        },
        {
          id: 'p3',
          statement: '再把 c 逐步向左跨过 bₘ,…,b₁ 回到原来 a 的位置，共需 m 次相邻对换。',
          reasonTitle: '总计 2m+1 次相邻对换',
          reasonDetail: '因为 2m+1 恒为奇数，每次相邻对换翻转一次奇偶性，翻转奇数次后奇偶性必然改变。',
        },
        {
          id: 'p4',
          statement: '当 n 至少是 2 时，把每个排列的前两个数交换。所有排列恰好能两两配对。',
          math: 'n_{\\text{奇}}=n_{\\text{偶}}=n!/2',
          reasonTitle: '为什么每一对恰好一奇一偶？',
          reasonDetail: '交换后奇偶性翻转，再交换一次就回到原排列。每个排列都有且只有一个搭档。只有一个数时无法交换，因此要限定 n 至少是 2。',
        },
      ],
    },
    {
      id: '1.2-count',
      stage: 'examples',
      title: '例题 · 32514 里藏着几个逆序对？',
      kind: 'example',
      problem: {
        id: 'exam-1-2-count',
        pitfall: '比较的是数字大小与先后顺序。只数相邻的逆序会漏掉 (3,1)、(2,1) 和 (5,4)。',
        tag: '基础巩固',
        title: '按右端的数字分组',
        questionText: '求排列 32514 的逆序数，并判断排列的奇偶性。',
        hint: '从左往右读。每读到一个数，就数一数它前面有几个数比它大。',
        solutionSteps: [
          { label: '读到 3 和 2', note: '3 前面没有数，记 0。2 前面有一个 3 比它大，记 1，对应 (3,2)。' },
          { label: '读到 5 和 1', note: '5 比前面的数都大，记 0。1 前面的 3、2、5 都比它大，记 3，对应 (3,1)、(2,1)、(5,1)。' },
          { label: '读到末尾的 4', note: '只有 5 大于 4，记 1，对应 (5,4)。每对只在读到右边那个数时计算一次。' },
          { label: '把五次计数相加', latex: '\\tau(32514)=0+1+0+3+1=5', note: '5 是奇数，所以 32514 是奇排列。' },
        ],
      },
    },
    {
      id: '1.2-ex1',
      stage: 'examples',
      title: '例题：用逆序数补全偶排列',
      kind: 'example',
      problem: {
        id: 'exam-1-2-1',
        tag: '期末高频',
        title: '确定 i, j 使 9 级排列成为偶排列',
        questionText: '选择 i 和 j 的值，使排列 1 2 7 4 i 5 6 j 9 成为偶排列。',
        hint: '先找 1~9 中缺少哪两个数字，只有两种填法；再用对换定理，只需算一种的逆序数即可立刻判断另一种！',
        solutionSteps: [
          {
            label: '找出缺失的两个数字',
            note: '1~9 中已出现 1,2,4,5,6,7,9，缺 3 和 8，所以 {i, j} = {3, 8}。',
          },
          {
            label: '先试填 i = 3, j = 8，得排列 1 2 7 4 3 5 6 8 9',
            latex: '\\tau(127435689) = 0 + 0 + 4 + 1 + 0 + 0 + 0 + 0 + 0 = 5 \\quad (\\text{奇排列})',
            note: '数每个数后面比它小的个数：7 后面有 4,3,5,6 共 4 个；4 后面有 3 共 1 个；其余后面都比自己大。',
          },
          {
            label: '利用对换定理交换 3 和 8',
            note: '一次对换改变奇偶性，所以把 i = 8, j = 3 填入后，奇排列必变为偶排列（不必重新从头数一遍！）。故 i = 8, j = 3。',
          },
        ],
        pitfall: '数逆序数时要固定一个方向（要么全向右找更小的，要么全向左找更大的），中途换方向极易重复或漏数。',
      },
    },
    {
      id: '1.2-method',
      stage: 'methods',
      kind: 'methods',
      title: '怎样数逆序对才不会重复？',
      items: [
        {
          id: '1.2-guide',
          shortTitle: '数逆序对',
          title: '怎样数逆序对才不会重复？',
          when: '给出一个排列，要求逆序数或奇偶性。',
          steps: [
            { text: '从第一个数开始，只看它右边比它小的数。' },
            { text: '例如 3142 中，3 右边有 1 和 2，贡献 2 对。1 贡献 0 对，4 贡献 1 对，2 贡献 0 对。' },
            { text: '总数为 3，所以这是奇排列。若只交换两个位置，奇偶性翻转。' },
          ],
          tip: 'n 个数最多有 n(n−1)/2 对逆序。超过这个数就说明有重复。',
        },
      ],
    },
    ...EX_1_2.map((q, idx) => ({
      id: `1.2-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '1.2-mastery',
      stage: 'mastery',
      title: '1.2 掌握检测',
      kind: 'mastery',
      questions: QUIZ_1_2,
    },
  ],
};

/* ========================================================================== */
/* 1.3 n 阶行列式的定义                                                        */
/* ========================================================================== */
const EX_1_3: ExerciseQuestion[] = [
  {
    id: 'ex-1-3-1',
    sectionId: '1.3',
    type: 'scalar',
    title: '用定义计算副对角线行列式',
    prompt: '由 n 阶行列式定义（只有一条非零选法）计算下方 4 阶行列式：',
    promptLatex: 'D = \\begin{vmatrix} 0 & 0 & 0 & 2 \\\\ 0 & 0 & 3 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 5 & 0 & 0 & 0 \\end{vmatrix}',
    expected: 30,
    explanation:
      '唯一非零项为 a₁₄a₂₃a₃₂a₄₁，列标排列 4321 的逆序数 τ(4321) = 4×3/2 = 6（偶数），符号为 (−1)⁶ = +1，故 D = +2×3×1×5 = 30。',
    errorTag: 'edge-case',
  },
  {
    id: 'ex-1-3-2',
    sectionId: '1.3',
    type: 'scalar',
    title: '上三角行列式的值',
    prompt: '计算下方 4 阶上三角行列式：',
    promptLatex: 'D = \\begin{vmatrix} 2 & 7 & -1 & 9 \\\\ 0 & -3 & 5 & 4 \\\\ 0 & 0 & 1 & 8 \\\\ 0 & 0 & 0 & 4 \\end{vmatrix}',
    expected: -24,
    explanation: '上三角行列式等于主对角线元素之积：2 × (−3) × 1 × 4 = −24。',
    errorTag: 'calculation',
  },
];

const QUIZ_1_3: ExerciseQuestion[] = [
  {
    id: 'quiz-1-3-1',
    sectionId: '1.3',
    type: 'choice',
    title: '判断展开项的符号',
    prompt: '在 4 阶行列式展开式中，项 a₁₂ a₂₄ a₃₁ a₄₃ 前面应带的符号是？',
    options: [
      { id: 'a', text: '正号（+），因为 τ(2413) = 2 为偶数' },
      { id: 'b', text: '正号（+），因为行标是 1234' },
      { id: 'c', text: '负号（−），因为 τ(2413) = 3 为奇数' },
      { id: 'd', text: '该项不是行列式的展开项' },
    ],
    correctId: 'c',
    explanation: '行标已按 1,2,3,4 排好，列标 2413 的逆序对为 (2,1), (4,1), (4,3)，共 3 个，故符号为 (−1)³ = −1。',
    errorTag: 'calculation',
  },
  {
    id: 'quiz-1-3-2',
    sectionId: '1.3',
    type: 'scalar',
    title: '求展开式中 x³ 的系数',
    prompt: '在下方 4 阶行列式展开式中，x³ 项的系数是多少？',
    promptLatex: 'f(x) = \\begin{vmatrix} x & 1 & 2 & 0 \\\\ 1 & x & 3 & 1 \\\\ 0 & 2 & x & 4 \\\\ 1 & 0 & 0 & 2 \\end{vmatrix}',
    expected: 2,
    explanation:
      '含 x³ 的项只能从第 1、2、3 行全选 x（即 a₁₁, a₂₂, a₃₃），剩下第 4 行第 4 列被迫选 2，列标排列 1234 逆序数为 0，所以 x³ 项为 +2x³，系数为 2。',
    errorTag: 'logic',
  },
];

const SPEC_1_3: SectionModuleSpec = {
  sectionId: '1.3',
  chapterLabel: '第一章 · §3',
  title: 'n 阶行列式的定义',
  subtitle: '不同行不同列选子求积、符号规则与三角行列式',
  sourceNote: '同济第七版 第一章 §3（课件同步）',
  exercises: EX_1_3,
  quiz: QUIZ_1_3,
  slides: [
    {
      id: '1.3-intuition',
      stage: 'intuition',
      title: '把行列式想象成 n×n 棋盘上放 n 个互不攻击的“车”',
      kind: 'prose',
      paragraphs: [
        '回顾 1.1 的二阶和三阶展开式，每一项都有一条铁律：从每一行恰好挑 1 个数、每一列也恰好挑 1 个数相乘——就像在 $n\\times n$ 棋盘上放 $n$ 个互不攻击的国际象棋“车”。',
        '行标按 $1,2,\\dots,n$ 固定，列标 $(p_1,p_2,\\dots,p_n)$ 恰好构成一个 $n$ 级全排列（共 $n!$ 种放法）。再用 1.2 的逆序数赋予符号 $(-1)^{\\tau(p_1\\cdots p_n)}$，就得到了对任意阶数都统一的 $n$ 阶行列式定义！',
      ],
      formula: 'D = \\sum_{(p_1p_2\\cdots p_n)} (-1)^{\\tau(p_1p_2\\cdots p_n)} a_{1p_1}a_{2p_2}\\cdots a_{np_n}',
      highlight: {
        title: '几何意义：n 维有向体积缩放因子',
        body: '与二维有向面积、三维有向体积一脉相承，$n$ 阶行列式的绝对值衡量 $n$ 维单位超立方体经变换后的体积伸缩倍数，符号衡量空间定向是否翻转。',
      },
    },
    {
      id: '1.3-lab',
      stage: 'explore',
      title: '切换“上三角模式”，看为什么 6 项里 5 项瞬间归零',
      kind: 'lab',
      intro: '点击右侧 6 个排列项，观察棋盘上不同行不同列的选子；再切换到“上三角行列式”，直观验证为何只剩主对角线一项存活。',
      labId: 'det-chessboard',
    },
    {
      id: '1.3-def',
      stage: 'definition',
      title: '四大基础型行列式（直接读答案）',
      kind: 'definition',
      definitions: [
        {
          label: '核心结论 1',
          title: '对角、上三角与下三角行列式',
          body: '只要主对角线一侧全为 $0$，想凑出非零乘积，第 $n$ 行（或第 $1$ 行）只能选对角线元素，步步锁定只剩主对角线一项，且 $\\tau(12\\cdots n)=0$。',
          math: '\\begin{vmatrix} a_{11} & a_{12} & \\cdots & a_{1n} \\\\ 0 & a_{22} & \\cdots & a_{2n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ 0 & 0 & \\cdots & a_{nn} \\end{vmatrix} = a_{11}a_{22}\\cdots a_{nn}',
        },
        {
          label: '核心结论 2',
          title: '副对角线行列式（务必带符号！）',
          body: '只有副对角线上的数可能非零时，按行读到的列号是 $n,n-1,\\ldots,1$，逆序数为 $n(n-1)/2$。所以要把副对角线各数的乘积乘上 $(-1)^{n(n-1)/2}$。以三阶为例，列号 3、2、1 一共有三对逆序。',
          math: '\\begin{vmatrix}0&0&a\\\\0&b&0\\\\c&0&0\\end{vmatrix}=(-1)^3abc=-abc',
        },
      ],
      pitfalls: [
        {
          title: '副对角线符号不是 (−1)ⁿ！',
          body: 'n=2 时 $(-1)^1=-1$，n=3 时 $(-1)^3=-1$，但 n=4 时 $(-1)^6=+1$。务必套用 $(-1)^{n(n-1)/2}$。',
        },
      ],
    },
    {
      id: '1.3-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '副对角线前的负号是怎么数出来的？',
      proofTitle: '按行读列号',
      steps: [
        {
          id: 'step-1',
          statement: '依次从每行取副对角线上的数。四阶时列号为 4、3、2、1。',
          reasonTitle: '按行读列号',
          reasonDetail: '每行每列只能选一次。副对角线以外都是零时，其他选法的乘积都为零。',
        },
        {
          id: 'step-2',
          statement: '4 后面有三个更小的数，3 后面有两个，2 后面有一个。',
          math: '(n-1)+(n-2)+\\cdots+1=\\frac{n(n-1)}2',
          reasonTitle: '逆序数',
          reasonDetail: '一般地，第一个数贡献 n−1 对，第二个贡献 n−2 对，直到最后一个贡献零对。',
        },
        {
          id: 'step-3',
          statement: '每个逆序贡献一次负号。四阶有六对，符号为正。',
          math: '(-1)^{n(n-1)/2}',
          reasonTitle: '检验小阶数',
          reasonDetail: '二阶有一对，符号为负，正好与二阶公式的减号一致。',
        },
      ],
    },
    {
      id: '1.3-ex1',
      stage: 'examples',
      title: '例题：零元素很多时直接用定义求多项式系数',
      kind: 'example',
      problem: {
        id: 'exam-1-3-1',
        tag: '期末高频',
        title: '求四阶行列式展开中 x⁴ 与 x³ 的系数',
        questionText: '求下方行列式展开式中 x⁴ 和 x³ 的系数：',
        questionLatex: 'f(x) = \\begin{vmatrix} 2x & 1 & 0 & 3 \\\\ 1 & x & 2 & 0 \\\\ 0 & 1 & x & 1 \\\\ 2 & 0 & 1 & x \\end{vmatrix}',
        hint: '不要全部展开 24 项！要得到 x⁴ 必须选齐 4 个含 x 的位置；要得到 x³ 必须选 3 个 x 和 1 个常数，检查剩余那一行那一列是否落在主对角线上。',
        solutionSteps: [
          {
            label: '找 x⁴ 项：唯一办法是全选主对角线',
            latex: '(+1)\\cdot (2x)\\cdot x\\cdot x\\cdot x = 2x^4 \\implies x^4 \\text{ 系数为 } 2',
          },
          {
            label: '找 x³ 项：若选了任意 3 个主对角线元素，第 4 个元素的位置已经被唯一锁定在主对角线上！',
            note: '这就是最难跨过去的一步：因为“不同行不同列”，选走 3 个主对角线上的行与列后，剩下的那一行和那一列编号必然相同，还是主对角线元素（含 x）！因此根本凑不出“3 个 x 乘 1 个常数”。',
          },
          {
            label: '得出结论',
            latex: 'x^3 \\text{ 项的系数为 } 0',
          },
        ],
        pitfall: '容易误以为任选 3 个对角线 x 再随便挑一个常数就行，忘了行标和列标都只能各用一次。',
      },
    },
    {
      id: '1.3-method',
      stage: 'methods',
      kind: 'methods',
      title: '有很多零时，先从哪一行选？',
      items: [
        {
          id: '1.3-guide',
          shortTitle: '筛选非零项',
          title: '有很多零时，先从哪一行选？',
          when: '需要找出特定乘积、最高次项或判断符号。',
          steps: [
            { text: '圈出可选位置最少的一行，先选其中一个非零数。' },
            { text: '划掉它所在的行和列。若剩下某行全为零，放弃这条选法并回退。' },
            { text: '将完整选法按行号排序，读出列号，再按逆序数决定正负。' },
          ],
          tip: '同一次数可能有多项贡献。先合并它们的系数，再判断次数。',
        },
      ],
    },
    ...EX_1_3.map((q, idx) => ({
      id: `1.3-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '1.3-mastery',
      stage: 'mastery',
      title: '1.3 掌握检测',
      kind: 'mastery',
      questions: QUIZ_1_3,
    },
  ],
};

/* ========================================================================== */
/* 1.4 行列式的性质                                                            */
/* ========================================================================== */
const EX_1_4: ExerciseQuestion[] = [
  {
    id: 'ex-1-4-1',
    sectionId: '1.4',
    type: 'scalar',
    title: '化上三角形计算三阶行列式',
    prompt: '利用“倍加不变”性质把下方行列式化为上三角形，求出其精确值：',
    promptLatex: 'D = \\begin{vmatrix} 1 & 2 & 3 \\\\ 2 & 5 & 7 \\\\ 3 & 7 & 12 \\end{vmatrix}',
    expected: 2,
    explanation:
      'r₂ − 2r₁ 得第 2 行为 (0, 1, 1)；r₃ − 3r₁ 得第 3 行为 (0, 1, 3)；再作 r₃ − r₂ 得第 3 行为 (0, 0, 2)。上三角主对角线相乘：1×1×2 = 2。',
    errorTag: 'calculation',
  },
  {
    id: 'ex-1-4-2',
    sectionId: '1.4',
    type: 'scalar',
    title: '行和相等技巧（爪型 / 全加到第一列）',
    prompt: '观察每一行的元素之和，计算下方三阶行列式：',
    promptLatex: 'D = \\begin{vmatrix} 4 & 1 & 1 \\\\ 1 & 4 & 1 \\\\ 1 & 1 & 4 \\end{vmatrix}',
    expected: 54,
    explanation:
      '每行之和都是 6：把第 2、3 列加到第 1 列并提公因子 6，第 1 列变成 (1,1,1)ᵀ；再令 r₂−r₁、r₃−r₁ 得上三角对角元 1, 3, 3，故 D = 6×1×3×3 = 54。',
    errorTag: 'calculation',
  },
];

const QUIZ_1_4: ExerciseQuestion[] = [
  {
    id: 'quiz-1-4-1',
    sectionId: '1.4',
    type: 'scalar',
    title: '性质综合变形',
    prompt: '已知下方三阶行列式的值为 5，求变形后新行列式的值：',
    promptLatex: '\\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix} = 5,\\quad \\text{求 } \\begin{vmatrix} 2a_1 & 2a_2 & 2a_3 \\\\ b_1 + 3c_1 & b_2 + 3c_2 & b_3 + 3c_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}',
    expected: 10,
    explanation: '第 2 行加上第 3 行的 3 倍不改变行列式的值；第 1 行整体提公因子 2，故结果为 2×5 = 10。',
    errorTag: 'concept',
  },
  {
    id: 'quiz-1-4-2',
    sectionId: '1.4',
    type: 'scalar',
    title: '反对称奇数阶行列式',
    prompt: '利用转置不变性（Dᵀ = D）求任意 3 阶反对称行列式的值：',
    promptLatex: 'D = \\begin{vmatrix} 0 & 7 & -9 \\\\ -7 & 0 & 4 \\\\ 9 & -4 & 0 \\end{vmatrix}',
    expected: 0,
    explanation: 'D = Dᵀ = (−1)³D = −D，因此 2D = 0 ⟹ D = 0。所有奇数阶反对称行列式恒为 0。',
    errorTag: 'concept',
  },
  {
    id: 'quiz-1-4-3',
    sectionId: '1.4',
    type: 'choice',
    title: '数乘与行列式缩放辨析',
    prompt: '把一个 3 阶行列式的每一行都乘以 2，行列式的值变成原来的多少倍？',
    options: [
      { id: 'a', text: '2 倍' },
      { id: 'b', text: '8 倍（2³ 倍）' },
      { id: 'c', text: '6 倍' },
      { id: 'd', text: '不变' },
    ],
    correctId: 'b',
    explanation: '行列式提公因子是“一行提一次”，3 行各提一个 2，共提出 2³ = 8 倍（几何上相当于三维体积长宽高各放大 2 倍）。',
    errorTag: 'edge-case',
  },
];

const SPEC_1_4: SectionModuleSpec = {
  sectionId: '1.4',
  chapterLabel: '第一章 · §4',
  title: '行列式的性质',
  subtitle: '几何剪切保面积与化上三角形计算法',
  sourceNote: '同济第七版 第一章 §4（课件同步）',
  exercises: EX_1_4,
  quiz: QUIZ_1_4,
  slides: [
    {
      id: '1.4-intuition',
      stage: 'intuition',
      title: '10 阶行列式有 362 万项，怎样 1 分钟算出结果？',
      kind: 'prose',
      paragraphs: [
        '硬用 1.3 的定义展开，10 阶行列式有 $10! = 3,628,800$ 项，根本算不动。但上三角行列式只需要把主对角线 10 个数乘起来。',
        '如果我们有一套“不破坏面积（行列式值）或只产生已知倍数变化”的变形工具，把任意行列式悄悄磨成上三角形，高阶计算就迎刃而解了！',
      ],
      highlight: {
        title: '核心几何直觉：剪切不改面积',
        body: '把一摞扑克牌推斜，底面没变、高度没变，总体积分毫不差。在行列式里，“把某一行乘 $k$ 加到另一行”正是沿着基向量的几何剪切——行列式的值严格不变！',
      },
    },
    {
      id: '1.4-lab',
      stage: 'explore',
      title: '点击对比 4 种行操作：看谁不变、谁变号、谁倍增、谁归零',
      kind: 'lab',
      intro: '重点对比“倍加 $r_2 + kr_1$”和“数乘 $kr_1$”，滑动参数 $k$ 观察两者的本质区别。',
      labId: 'det-properties',
    },
    {
      id: '1.4-def',
      stage: 'definition',
      title: '行列式六大核心性质（行与列完全对称）',
      kind: 'definition',
      definitions: [
        {
          label: '性质 1–3',
          title: '转置、互换与数乘',
          body: '① 转置不变：$D^T = D$（因此凡对行成立的性质，对列同样成立）。② 互换两行（列）变号；推论：两行相同则 $D=0$。③ 某一行（列）乘 $k$，行列式乘 $k$；推论：两行成比例或某行全为 $0$，则 $D=0$。',
        },
        {
          label: '性质 4–5（最常用！）',
          title: '单行拆分与倍加不变',
          body: '④ 若某一行元素都是两数之和，可拆为两个行列式之和（注意其余各行照抄，不能所有行一起拆）。⑤ 把某一行（列）的 $k$ 倍加到另一行（列），行列式的值不变。',
          math: 'r_i + k r_j \\implies D \\text{ 严格不变}',
        },
      ],
      pitfalls: [
        {
          title: '不要把 “r₂ − 2r₁” 错写成 “2r₁ − r₂” 却忘变号',
          body: '“加到被改动行”时，被改动行本身的系数必须是 $+1$（即 $r_2 + kr_1$）。如果把 $r_2$ 乘了 $-1$ 再加 $2r_1$，相当于多做了一次数乘 $-1$，行列式会悄悄反号！',
        },
      ],
    },
    {
      id: '1.4-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '给一行加上另一行的倍数，为什么值不变？',
      proofTitle: '行列式按一行可加',
      steps: [
        {
          id: 'step-1',
          statement: '只看被修改的第 2 行。把新行拆成原来的第 2 行与 k 倍第 1 行。',
          math: 'D(r_1,r_2+kr_1)=D(r_1,r_2)+kD(r_1,r_1)',
          reasonTitle: '行列式按一行可加',
          reasonDetail: '展开的每项只取这一行的一个元素。分配律把每项分成两项，合起来就是两个行列式。',
        },
        {
          id: 'step-2',
          statement: '第二个行列式有两行相同，所以为零。',
          math: 'D(r_1,r_2+kr_1)=D(r_1,r_2)',
          reasonTitle: '交换两行变号',
          reasonDetail: '交换两条相同的行，结果既不变又变号，只能为零。其他行即使还有很多，也不影响这个理由。',
        },
      ],
    },
    {
      id: '1.4-ex1',
      stage: 'examples',
      title: '例题：用“倍加不变”把四阶行列式化为上三角形',
      kind: 'example',
      problem: {
        id: 'exam-1-4-1',
        tag: '期末高频',
        title: '计算四阶数字行列式',
        questionText: '用初等行性质化为上三角形，计算下列四阶行列式：',
        questionLatex: 'D = \\begin{vmatrix} 3 & 1 & -1 & 2 \\\\ -5 & 1 & 3 & -4 \\\\ 2 & 0 & 1 & -1 \\\\ 1 & -5 & 3 & -3 \\end{vmatrix}',
        hint: '第 1 列左上角是 3，直接消元会出现分数；先互换第 1 行和第 4 行（记得加负号！），把 1 换到左上角。',
        solutionSteps: [
          {
            label: '先把含 1 的行换到第 1 行（r₁ ↔ r₄，提一个负号）',
            latex: 'D = -\\begin{vmatrix} 1 & -5 & 3 & -3 \\\\ -5 & 1 & 3 & -4 \\\\ 2 & 0 & 1 & -1 \\\\ 3 & 1 & -1 & 2 \\end{vmatrix}',
          },
          {
            label: '用第 1 行把第 1 列下方全消成 0（r₂+5r₁, r₃−2r₁, r₄−3r₁，值不变）',
            latex: '= -\\begin{vmatrix} 1 & -5 & 3 & -3 \\\\ 0 & -24 & 18 & -19 \\\\ 0 & 10 & -5 & 5 \\\\ 0 & 16 & -10 & 11 \\end{vmatrix}',
          },
          {
            label: '把第 3 行公因子 5 提到外面（化出较小的数字 2），继续消元化上三角',
            latex: '= -5\\begin{vmatrix} 1 & -5 & 3 & -3 \\\\ 0 & -24 & 18 & -19 \\\\ 0 & 2 & -1 & 1 \\\\ 0 & 16 & -10 & 11 \\end{vmatrix} = 5\\begin{vmatrix} 1 & -5 & 3 & -3 \\\\ 0 & 2 & -1 & 1 \\\\ 0 & -24 & 18 & -19 \\\\ 0 & 16 & -10 & 11 \\end{vmatrix}',
            note: '这里互换了 r₂ 与 r₃，负负得正变成 +5。',
          },
          {
            label: '用新的 r₂ 消去下方两行（r₃+12r₂, r₄−8r₂），再消 r₄+r₃/3',
            latex: '= 5\\begin{vmatrix} 1 & -5 & 3 & -3 \\\\ 0 & 2 & -1 & 1 \\\\ 0 & 0 & 6 & -7 \\\\ 0 & 0 & -2 & 3 \\end{vmatrix} = 5\\begin{vmatrix} 1 & -5 & 3 & -3 \\\\ 0 & 2 & -1 & 1 \\\\ 0 & 0 & 6 & -7 \\\\ 0 & 0 & 0 & \\frac{2}{3} \\end{vmatrix} = 5\\cdot 1\\cdot 2\\cdot 6\\cdot \\frac{2}{3} = 40',
          },
        ],
        pitfall: '互换两行一定要在等号前面补负号；提公因子只对单行生效，不要忘了乘回去。',
      },
    },
    {
      id: '1.4-sum',
      stage: 'examples',
      title: '例题 · 每行的和都相等，怎样少算几步？',
      kind: 'example',
      problem: {
        id: 'exam-1-4-sum',
        pitfall: '算的是每一行的和，所以要把其余列加到同一列。若把所有列都改成行和，原行列式的值就可能改变。',
        tag: '基础巩固',
        title: '先把相同的行和放进同一列',
        questionText: '计算下面的三阶行列式。可以先算算每一行的和。',
        questionLatex: 'D=\\begin{vmatrix}3&1&1\\\\1&3&1\\\\1&1&3\\end{vmatrix}',
        hint: '把第 2 列和第 3 列依次加到第 1 列。它们自己保持不变。',
        solutionSteps: [
          {
            label: '第一列都是 5，提一次公因子',
            latex: 'D=5\\begin{vmatrix}1&1&1\\\\1&3&1\\\\1&1&3\\end{vmatrix}',
            note: '第一列从上到下分别是 3+1+1、1+3+1、1+1+3。只从一列提出 5，外面只乘一次 5。',
          },
          {
            label: '第 2、3 行各减去第 1 行',
            latex: 'D=5\\begin{vmatrix}1&1&1\\\\0&2&0\\\\0&0&2\\end{vmatrix}=5\\cdot1\\cdot2\\cdot2=20',
            note: '同样的操作用在 n 阶、对角全为 a、其余全为 b 的行列式上，第一列提出的是 a+(n−1)b，后面 n−1 个对角元都是 a−b。',
          },
          {
            label: '推广到 n 阶，再看行和为零的情形',
            latex: 'D_n=[a+(n-1)b](a-b)^{n-1}',
            note: '如果行和是零，第一列已经全是零，直接得 D = 0。不要除以行和。',
          },
        ],
      },
    },
    {
      id: '1.4-methods',
      stage: 'methods',
      title: '如何选择行列式的化简方法？',
      kind: 'methods',
      items: [
        {
          id: 'm1',
          shortTitle: '化上三角形',
          title: '通用策略：逐列造零',
          when: '一般数字行列式',
          steps: [
            { text: '优先通过换行/换列把 1 或 −1 放到当前主元位置（记好符号）。' },
            { text: '用主元行向下逐行做倍加消零，绝不改主元行。' },
            { text: '化完上三角后，把外面提过的符号与公因子一并乘上对角线乘积。' },
          ],
        },
        {
          id: 'm2',
          shortTitle: '行和相等法',
          title: '把其余各列加到第 1 列，再提公因子',
          when: '各行元素之和（或各列之和）全都相等',
          steps: [
            { text: '把第 2 到第 n 列都加到第 1 列。第一列变成相同的行和 s。若 s = 0，行列式直接为零。' },
            { text: '提出 s 后第 1 列变为全 1，再用 rᵢ − r₁ 瞬间造出大量 0。' },
          ],
          tip: '若相等的是各列的和，就把其余各行加到第一行，按相同思路做。',
        },
      ],
    },
    ...EX_1_4.map((q, idx) => ({
      id: `1.4-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '1.4-mastery',
      stage: 'mastery',
      title: '1.4 掌握检测',
      kind: 'mastery',
      questions: QUIZ_1_4,
    },
  ],
};

/* ========================================================================== */
/* 1.5 行列式按行（列）展开                                                     */
/* ========================================================================== */
const EX_1_5: ExerciseQuestion[] = [
  {
    id: 'ex-1-5-1',
    sectionId: '1.5',
    type: 'scalar',
    title: '巧用异行代数余子式乘积之和',
    prompt: '已知四阶行列式 D 如下，设 A₄ⱼ 为第 4 行第 j 列元素的代数余子式，不展开原行列式，求 A₄₁ + 2A₄₂ + 0·A₄₃ + 3A₄₄ 的值：',
    promptLatex: 'D = \\begin{vmatrix} 1 & 2 & 0 & 3 \\\\ 3 & -1 & 4 & 2 \\\\ 5 & 0 & 2 & 1 \\\\ 7 & 8 & 9 & 6 \\end{vmatrix}',
    expected: 0,
    explanation:
      '把原行列式第 4 行替换成系数 (1, 2, 0, 3)，恰好与第 1 行完全相同！由“第 1 行元素乘第 4 行代数余子式之和恒为 0”（等价于两行相同的行列式），直接得 0。',
    errorTag: 'concept',
  },
  {
    id: 'ex-1-5-2',
    sectionId: '1.5',
    type: 'scalar',
    title: '应用范德蒙德行列式公式',
    prompt: '利用范德蒙德行列式公式计算下方 4 阶行列式：',
    promptLatex: 'D_4 = \\begin{vmatrix} 1 & 1 & 1 & 1 \\\\ 1 & 2 & 3 & 4 \\\\ 1 & 4 & 9 & 16 \\\\ 1 & 8 & 27 & 64 \\end{vmatrix}',
    expected: 12,
    explanation:
      'x₁=1, x₂=2, x₃=3, x₄=4，所有大下标减小下标的差连乘：(4−3)(4−2)(4−1)(3−2)(3−1)(2−1) = 1×2×3×1×2×1 = 12。',
    errorTag: 'calculation',
  },
];

const QUIZ_1_5: ExerciseQuestion[] = [
  {
    id: 'quiz-1-5-1',
    sectionId: '1.5',
    type: 'scalar',
    title: '求指定元素的代数余子式 A₂₃',
    prompt: '求下方三阶行列式中元素 a₂₃ = 2 的代数余子式 A₂₃：',
    promptLatex: 'D = \\begin{vmatrix} 1 & 3 & -1 \\\\ 0 & 4 & 2 \\\\ 2 & -1 & 5 \\end{vmatrix}',
    expected: 7,
    explanation: '划去第 2 行第 3 列得余子式 M₂₃ = 1×(−1) − 3×2 = −7；符号 (−1)^(2+3) = −1，故 A₂₃ = −(−7) = 7。',
    errorTag: 'edge-case',
  },
  {
    id: 'quiz-1-5-2',
    sectionId: '1.5',
    type: 'scalar',
    title: '利用异行替换求代数余子式组合',
    prompt: '设三阶行列式如下，求第 3 行代数余子式的组合 A₃₁ + A₃₂ + A₃₃：',
    promptLatex: 'D = \\begin{vmatrix} 2 & 1 & 0 \\\\ 0 & 3 & 1 \\\\ 9 & 8 & 7 \\end{vmatrix}',
    expected: 5,
    explanation:
      '把第 3 行换成 (1, 1, 1) 再算行列式即可：按第 1 列展开，2×(3×1−1×1) + 1×(1×1−0×3) = 4 + 1 = 5。',
    errorTag: 'logic',
  },
];

const SPEC_1_5: SectionModuleSpec = {
  sectionId: '1.5',
  chapterLabel: '第一章 · §5',
  title: '行列式按行（列）展开',
  subtitle: '降阶法、异行乘积归零法则与范德蒙德行列式',
  sourceNote: '同济第七版 第一章 §5（课件同步）',
  exercises: EX_1_5,
  quiz: QUIZ_1_5,
  slides: [
    {
      id: '1.5-intuition',
      stage: 'intuition',
      title: '如果一行里只剩 1 个非零数，高阶行列式能直接“降一阶”吗？',
      kind: 'prose',
      paragraphs: [
        '把 1.4 的“倍加造零”用到极致：假如我们把第 1 列消得只剩 $a_{11}$ 非零，下面全是 $0$，那么所有跨行跨列的选法里，第 1 列只能选 $a_{11}$，剩下的 $n-1$ 行与 $n-1$ 列正好构成一个 $(n-1)$ 阶行列式！',
        '这个“划去所在行和列后剩下的子行列式”就是余子式 $M_{ij}$；带上由位置决定的棋盘正负号 $(-1)^{i+j}$，就是贯穿全书（后续 2.2 伴随矩阵 $A^*$ 和 2.3 求逆矩阵都会直接用到）的代数余子式 $A_{ij}$。',
      ],
      highlight: {
        title: '承上启下的关键桥梁',
        body: '本节的“本行展开得 $D$、异行展开得 $0$”，正是第二章推导 $AA^* = |A|E$ 和逆矩阵公式 $A^{-1} = A^*/|A|$ 的唯一代数基石！',
      },
    },
    {
      id: '1.5-lab',
      stage: 'explore',
      title: '点击矩阵任意格子，透视余子式、棋盘符号与按行展开',
      kind: 'lab',
      intro: '分别点击第 1 行、第 2 行和第 3 行的元素，注意含 $0$ 的行展开时少算一整项。',
      labId: 'cofactor-expander',
    },
    {
      id: '1.5-def',
      stage: 'definition',
      title: '拉普拉斯按行（列）展开定理与异行归零',
      kind: 'definition',
      definitions: [
        {
          label: '核心定理',
          title: '本行展开得 D，异行乘积和恒为 0',
          body: '设 $A_{ij} = (-1)^{i+j}M_{ij}$ 是元素 $a_{ij}$ 的代数余子式。重要观察：$A_{ij}$ 只与划去第 $i$ 行第 $j$ 列后的其余元素有关，与第 $i$ 行本身写什么数无关！',
          math: '\\sum_{k=1}^{n} a_{ik}A_{jk} = \\begin{cases} D, & i = j \\\\ 0, & i \\neq j \\end{cases}',
        },
        {
          label: '经典公式',
          title: '范德蒙德（Vandermonde）行列式',
          body: '第 1 行为全 $1$，第 2 行为 $x_1,\\dots,x_n$，往下逐行升幂至 $n-1$ 次方。结果等于所有“右减左”（大下标减小下标）的差之连乘积。',
          math: 'D_n = \\prod_{1 \\le j < i \\le n} (x_i - x_j)',
        },
      ],
    },
    {
      id: '1.5-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '为什么用另一行的代数余子式会算出零？',
      proofTitle: '删行后剩下什么',
      steps: [
        {
          id: 'step-1',
          statement: '把第 2 行替换成第 1 行。沿新的第 2 行展开。',
          reasonTitle: '删行后剩下什么',
          reasonDetail: '算 A₂ⱼ 时本来就会删掉第 2 行，因此这次替换不改变任何一个 A₂ⱼ。',
        },
        {
          id: 'step-2',
          statement: '新的行列式有两行相同，所以展开的总和为零。',
          math: 'a_{11}A_{21}+\\cdots+a_{1n}A_{2n}=0',
          reasonTitle: '对应原式',
          reasonDetail: '新第 2 行的数来自第 1 行，乘的仍是第 2 行的代数余子式。',
        },
      ],
    },
    {
      id: '1.5-vandermonde',
      stage: 'derivation',
      kind: 'proof',
      title: '范德蒙德行列式的每个差是从哪儿来的？',
      proofTitle: '从三阶看出一般规律',
      goalLatex: '\\begin{vmatrix}1&1&1\\\\a&b&c\\\\a^2&b^2&c^2\\end{vmatrix}=(b-a)(c-a)(c-b)',
      steps: [
        {
          id: 'eliminate',
          statement: '从下往上，每行减去上一行的 a 倍。先改第三行，再改第二行。',
          math: '\\begin{vmatrix}1&1&1\\\\0&b-a&c-a\\\\0&b(b-a)&c(c-a)\\end{vmatrix}',
          reasonTitle: '为什么从下往上？',
          reasonDetail: '算第三行时需要原来的第二行。例如中间一项是 b² − ab。先动第二行就会改掉要用的数。',
        },
        {
          id: 'expand',
          statement: '沿第一列展开，只剩一个二阶行列式。分别从两列提出 b−a 和 c−a。',
          math: '(b-a)(c-a)\\begin{vmatrix}1&1\\\\b&c\\end{vmatrix}=(b-a)(c-a)(c-b)',
          reasonTitle: '为什么最后是 c−b？',
          reasonDetail: '剩下的二阶行列式是 1×c − 1×b。若有两个数相同，原式有两列相同，结果就是零。',
        },
        {
          id: 'reduce',
          statement: '推广到 n 阶，第一列用 x₁ 的幂。做同样的减法，每个其余列都能提出一个差。',
          math: 'D_n=\\left[\\prod_{j=2}^n(x_j-x_1)\\right]D_{n-1}(x_2,\\ldots,x_n)',
          reasonTitle: '为什么能一直做下去？',
          reasonDetail: '提出公因子后，剩下的行仍从全 1 开始逐行升幂。每次少一列，直到二阶为止，每一对数的差恰好出现一次。',
        },
      ],
    },
    {
      id: '1.5-ex1',
      stage: 'examples',
      title: '例题：先造零再展开（降阶法）+ 代数余子式替换法',
      kind: 'example',
      problem: {
        id: 'exam-1-5-1',
        tag: '考研真题风格',
        title: '求四阶行列式的值并求第 3 行代数余子式线性组合',
        questionText: '计算下方四阶行列式 D，并求 2A₃₁ − A₃₂ + 0·A₃₃ + A₃₄ 的值：',
        questionLatex: 'D = \\begin{vmatrix} 1 & 2 & 0 & 1 \\\\ 0 & 3 & 1 & -1 \\\\ 4 & 5 & 6 & 7 \\\\ 2 & 1 & 0 & 2 \\end{vmatrix}',
        hint: '观察第 3 列有两个 0，先用 r₃ − 6r₂ 把第 3 列只留 1 个非零数再展开！求第二问时，直接把第 3 行替换成 (2, −1, 0, 1) 算新行列式。',
        solutionSteps: [
          {
            label: '求 D：选含零最多的第 3 列，做 r₃ − 6r₂ 使第 3 列只剩 a₂₃ = 1',
            latex: 'D = \\begin{vmatrix} 1 & 2 & 0 & 1 \\\\ 0 & 3 & 1 & -1 \\\\ 4 & -13 & 0 & 13 \\\\ 2 & 1 & 0 & 2 \\end{vmatrix} = (-1)^{2+3}\\cdot 1\\cdot \\begin{vmatrix} 1 & 2 & 1 \\\\ 4 & -13 & 13 \\\\ 2 & 1 & 2 \\end{vmatrix}',
            note: '这一步把 4 阶瞬间降为 3 阶！注意第 2 行第 3 列的棋盘符号是 (−1)^(2+3) = −1。',
          },
          {
            label: '在 3 阶行列式中令 c₃ − c₁，使第 3 列出现两个 0，再次降阶',
            latex: 'D = -\\begin{vmatrix} 1 & 2 & 0 \\\\ 4 & -13 & 9 \\\\ 2 & 1 & 0 \\end{vmatrix} = -\\big[(-1)^{2+3}\\cdot 9\\cdot (1\\cdot 1 - 2\\cdot 2)\\big] = 9\\cdot (-3) = -27',
          },
          {
            label: '求 2A₃₁ − A₃₂ + A₃₄：因为第 3 行代数余子式与第 3 行原元素无关，把第 3 行直接换为 (2, −1, 0, 1)',
            latex: '\\begin{vmatrix} 1 & 2 & 0 & 1 \\\\ 0 & 3 & 1 & -1 \\\\ 2 & -1 & 0 & 1 \\\\ 2 & 1 & 0 & 2 \\end{vmatrix} = (-1)^{2+3}\\begin{vmatrix} 1 & 2 & 1 \\\\ 2 & -1 & 1 \\\\ 2 & 1 & 2 \\end{vmatrix} = -(-3) = 3',
          },
        ],
        pitfall: '降阶展开时最容易忘写棋盘符号 (−1)^(i+j)，尤其是第 2 行第 3 列（2+3=5 为奇数，要变号）。',
      },
    },
    {
      id: '1.5-method',
      stage: 'methods',
      kind: 'methods',
      title: '怎样选择展开的行或列？',
      items: [
        {
          id: '1.5-guide',
          shortTitle: '降阶',
          title: '怎样选择展开的行或列？',
          when: '直接展开会得到多个子行列式。',
          steps: [
            { text: '先找零最多的一行或一列。若没有零，可用倍加法先造零。' },
            { text: '对每个非零元素，划掉它的行和列。按原行号加原列号的奇偶确定正负。' },
            { text: '把元素、符号和余子式相乘，再把各项相加。' },
          ],
          tip: '若题目给出的已经是代数余子式 Aᵢⱼ，符号已经包含在里面。',
        },
      ],
    },
    ...EX_1_5.map((q, idx) => ({
      id: `1.5-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '1.5-mastery',
      stage: 'mastery',
      title: '1.5 掌握检测',
      kind: 'mastery',
      questions: QUIZ_1_5,
    },
  ],
};

export const CH1_MODULES: SectionModuleSpec[] = [SPEC_1_1, SPEC_1_2, SPEC_1_3, SPEC_1_4, SPEC_1_5];
