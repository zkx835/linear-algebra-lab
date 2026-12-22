import type { ExerciseQuestion } from '@/components/learning/InteractiveBuildingBlocks';
import type { SectionModuleSpec } from '@/data/sectionTypes';

/* ========================================================================== */
/* 3.1 矩阵的初等变换                                                          */
/* ========================================================================== */
const EX_3_1: ExerciseQuestion[] = [
  {
    id: 'ex-3-1-1',
    sectionId: '3.1',
    type: 'matrix',
    title: '用初等行变换 (A | E) → (E | A⁻¹) 求三阶逆矩阵',
    prompt: '请用初等行变换法求出下方上三角矩阵 A 的逆矩阵 A⁻¹：',
    promptLatex: 'A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 1 \\end{pmatrix}',
    expected: [
      [1, -2, 5],
      [0, 1, -3],
      [0, 0, 1],
    ],
    explanation:
      '对 (A|E) 依次做 r₁−r₃、r₂−3r₃ 得左半为 [[1,2,0],[0,1,0],[0,0,1]]、右半为 [[1,0,−1],[0,1,−3],[0,0,1]]；再做 r₁−2r₂ 得右半 [[1,−2,5],[0,1,−3],[0,0,1]]。',
    errorTag: 'calculation',
  },
  {
    id: 'ex-3-1-2',
    sectionId: '3.1',
    type: 'matrix',
    title: '写出初等矩阵（左行右列验证）',
    prompt: '写出一个 3 阶初等矩阵 P，使得 PA 的效果是“把 3 阶矩阵 A 的第 1 行的 −2 倍加到第 3 行（r₃ − 2r₁）”：',
    expected: [
      [1, 0, 0],
      [0, 1, 0],
      [-2, 0, 1],
    ],
    explanation: '对 3 阶单位矩阵 E 做同样的初等行变换 r₃ − 2r₁，即把第 3 行第 1 列改为 −2，得 P = [[1,0,0],[0,1,0],[−2,0,1]]。',
    errorTag: 'concept',
  },
];

const QUIZ_3_1: ExerciseQuestion[] = [
  {
    id: 'quiz-3-1-1',
    sectionId: '3.1',
    type: 'choice',
    title: '左行右列与矩阵等价',
    prompt: '设 P 是把单位矩阵 E 的第 1、2 行互换得到的初等矩阵，则对任意 3 阶矩阵 A，乘积 AP 的几何/运算效果是？',
    options: [
      { id: 'a', text: '把 A 的第 1 行与第 2 行互换' },
      { id: 'b', text: '把 A 的第 1 列与第 2 列互换' },
      { id: 'c', text: '把 A 取转置' },
      { id: 'd', text: '把 A 的行列式不变号' },
    ],
    correctId: 'b',
    explanation: '口诀“左行右列”：初等矩阵在左边乘（PA）做行变换，在右边乘（AP）做列变换。',
    errorTag: 'concept',
  },
  {
    id: 'quiz-3-1-2',
    sectionId: '3.1',
    type: 'matrix',
    title: '求 2×3 矩阵的行最简形',
    prompt: '将下方矩阵化为行最简形（RREF：每行首非零元为 1，且该列其余元素全为 0）：',
    promptLatex: 'A = \\begin{pmatrix} 1 & 2 & 5 \\\\ 2 & 5 & 12 \\end{pmatrix}',
    expected: [
      [1, 0, 1],
      [0, 1, 2],
    ],
    explanation: '先做 r₂ − 2r₁ 得 [[1, 2, 5], [0, 1, 2]]；再做 r₁ − 2r₂ 把第 2 列上方消为 0，得 [[1, 0, 1], [0, 1, 2]]。',
    errorTag: 'calculation',
  },
  {
    id: 'quiz-3-1-3',
    sectionId: '3.1',
    type: 'choice',
    title: '初等矩阵的逆矩阵',
    prompt: '把单位矩阵 E 的第 1 行乘以 3 加到第 2 行得到初等矩阵 E(2,1(3))，它的逆矩阵是？',
    options: [
      { id: 'a', text: '把第 2 行乘以 −3 加到第 1 行得到的 E(1,2(−3))' },
      { id: 'b', text: '把第 1 行乘以 1/3 加到第 2 行' },
      { id: 'c', text: '把第 1 行乘以 −3 加到第 2 行得到的 E(2,1(−3))' },
      { id: 'd', text: '初等矩阵本身不可逆' },
    ],
    correctId: 'c',
    explanation: '要撤销“第 2 行加 3 倍第 1 行”，只需“第 2 行减 3 倍第 1 行”，即 E(2,1(−3))。',
    errorTag: 'concept',
  },
];

const SPEC_3_1: SectionModuleSpec = {
  sectionId: '3.1',
  chapterLabel: '第三章 · §1',
  title: '矩阵的初等变换',
  subtitle: '高斯消元的矩阵语言、行最简形、左行右列与初等变换求逆',
  sourceNote: '同济第七版 第三章 §1（课件同步）',
  exercises: EX_3_1,
  quiz: QUIZ_3_1,
  slides: [
    {
      id: '3.1-intuition',
      stage: 'intuition',
      title: '为什么解方程组的三个习惯动作，都是“可逆且不丢解”的？',
      kind: 'prose',
      paragraphs: [
        '中学解方程组时，你只用过三种操作：① 把两个方程调换顺序；② 给某个方程两边同乘非零常数 $k$；③ 把一个方程的 $k$ 倍加到另一个方程上。',
        '把方程组写成增广矩阵后，这三种动作就成了矩阵的三种初等行变换。更妙的是，每一步都能用“在左边乘一个初等矩阵”来表示，而且每一步都有逆动作，因此既不会丢失原方程组的解，也不会凭空制造增根！',
      ],
      highlight: {
        title: '几何意义：只换观察方式，不改解集本身',
        body: '初等行变换相当于对约束方程重新线性组合（或可逆变换输出坐标系），交点（解集）分毫未动，却能把错综复杂的方程组磨成一眼读出答案的“行最简形”。',
      },
    },
    {
      id: '3.1-lab',
      stage: 'explore',
      title: '切换左乘 PA 与右乘 AQ，亲眼验证“左行右列”规律',
      kind: 'lab',
      intro: '分别切换“左乘”与“右乘”以及三种初等矩阵，尤其注意“倍加初等阵”在右乘时哪一列加到了哪一列。',
      labId: 'elementary-left-right',
    },
    {
      id: '3.1-def',
      stage: 'definition',
      title: '行阶梯形、行最简形与初等矩阵基本定理',
      kind: 'definition',
      definitions: [
        {
          label: '目标形态',
          title: '行阶梯形 vs 行最简形（RREF）',
          body: '行阶梯形：零行全在底部，每个非零行首个非零元（主元）的列标严格向右递增。行最简形（唯一！）：在行阶梯形基础上，进一步要求每个主元都是 $1$，且主元所在列的其余元素全为 $0$。',
        },
        {
          label: '核心定理',
          title: '左行右列与初等变换求逆原理',
          body: '对单位阵 $E$ 做一次初等变换得到初等矩阵。对 $A$ 做初等行变换等价于左乘初等阵；做初等列变换等价于右乘初等阵。若对拼接矩阵 $(A\\mid E)$ 只做初等行变换把左边化成 $E$，相当于整体左乘了 $A^{-1}$：',
          math: '(A \\mid E) \\xrightarrow{\\text{左乘 } P = A^{-1}} (PA \\mid PE) = (E \\mid A^{-1})',
        },
      ],
      pitfalls: [
        {
          title: '用 (A | E) → (E | A⁻¹) 求逆时，绝对不能混用列变换！',
          body: '只做行变换相当于整体左乘同一个可逆矩阵 $P$；一旦混入列变换，左右两半乘的矩阵就不再一致，答案必错。',
        },
      ],
    },
    {
      id: '3.1-normal',
      stage: 'definition',
      title: '行最简形和标准形，差在哪一步？',
      kind: 'definition',
      definitions: [
        {
          title: '先看允许做哪些变换',
          body: '交换两行、用非零数乘一行、把另一行的倍数加到这一行，这三种操作都能撤销。只用它们能互相化出的两个矩阵叫行等价。把行换成列就得到列等价。两种变换都允许时，称为矩阵等价。',
          math: 'B=PAQ\\qquad (P,Q\\text{ 都可逆})',
        },
        {
          title: '允许再动列，就能把左上角整理成单位阵',
          body: '左边已经是行最简形。用第 2 列减去第 1 列的 2 倍，再交换第 2、3 列，就得到标准形。左上是单位阵，其余位置都是零。',
          math: '\\begin{pmatrix}1&2&0\\\\0&0&1\\end{pmatrix}\\longrightarrow\\begin{pmatrix}1&0&0\\\\0&1&0\\end{pmatrix}',
        },
        {
          title: '每一步可逆，整个过程也可逆',
          body: '若用初等行变换把方阵化成单位阵，倒着做就能从单位阵得到原矩阵。每一步对应一个初等矩阵，所以可逆矩阵都能写成若干初等矩阵的乘积。反过来这样的乘积也可逆。',
        },
      ],
      pitfalls: [{
        title: '解方程时，变量顺序不能丢',
        body: '交换系数矩阵的两列会交换两个未知数的位置。直接从增广矩阵读原方程的解时，用行变换就够了。',
      }],
    },
    {
      id: '3.1-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '为什么左半边化成单位阵，右半边就成了逆？',
      proofTitle: '同一整行一起改',
      steps: [
        {
          id: 'step-1',
          statement: '在 A 右边拼上单位阵 E。每做一次行变换，左右两边都乘同一个初等矩阵。',
          math: '(A\\mid E)\\longrightarrow(PA\\mid PE)',
          reasonTitle: '同一整行一起改',
          reasonDetail: '把所有初等矩阵按操作顺序依次左乘，合起来记作 P。',
        },
        {
          id: 'step-2',
          statement: '左边一旦变成 E，就说明 PA=E。于是右边的 PE 正是 A 的逆。',
          math: '(E\\mid P)=(E\\mid A^{-1})',
          reasonTitle: '方阵的逆',
          reasonDetail: 'P 是可逆的，因此 PA=E 给出 A=P⁻¹。若左边出现全零行，就无法化成单位阵。',
        },
      ],
    },
    {
      id: '3.1-ex1',
      stage: 'examples',
      title: '例题：用初等行变换一步求解矩阵方程 AX = B',
      kind: 'example',
      problem: {
        id: 'exam-3-1-1',
        tag: '期末高频',
        title: '用 (A | B) → (E | A⁻¹B) 直接解矩阵方程',
        questionText: '已知矩阵 A 和 B 如下，不单独求 A⁻¹，直接用初等行变换解矩阵方程 AX = B：',
        questionLatex: 'A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 7 \\end{pmatrix},\\quad B = \\begin{pmatrix} 1 & 0 \\\\ 2 & 3 \\end{pmatrix}',
        hint: '把 A 和 B 横向拼成 (A | B)，只用初等行变换把左边化为 E，右边自动变成 A⁻¹B = X！',
        solutionSteps: [
          {
            label: '构造增广块矩阵 (A | B)',
            latex: '(A \\mid B) = \\left(\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 3 & 7 & 2 & 3 \\end{array}\\right)',
          },
          {
            label: '执行 r₂ − 3r₁，消去左下角 3',
            latex: '\\xrightarrow{r_2 - 3r_1} \\left(\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 0 & 1 & -1 & 3 \\end{array}\\right)',
          },
          {
            label: '执行 r₁ − 2r₂，把左边化为单位阵 E',
            latex: '\\xrightarrow{r_1 - 2r_2} \\left(\\begin{array}{cc|cc} 1 & 0 & 3 & -6 \\\\ 0 & 1 & -1 & 3 \\end{array}\\right) \\implies X = \\begin{pmatrix} 3 & -6 \\\\ -1 & 3 \\end{pmatrix}',
            note: '如果解的是 XA = B，可以两边取转置化成 AᵀXᵀ = Bᵀ，再用同样的初等行变换！',
          },
        ],
        pitfall: '解 XA = B 时不能直接拼 (A|B) 做行变换，因为行变换只能实现左乘 A⁻¹；必须先转置成 AᵀXᵀ = Bᵀ 或改用纯列变换。',
      },
    },
    {
      id: '3.1-method',
      stage: 'methods',
      kind: 'methods',
      title: '从阶梯形走到行最简形',
      items: [
        {
          id: '3.1-guide',
          shortTitle: '消元',
          title: '从阶梯形走到行最简形',
          when: '求解方程组，或用同一套行变换求逆。',
          steps: [
            { text: '从左到右找主元。候选位置是零时，先找下方的非零数换上来。整列都为零就跳过。' },
            { text: '用主元清零它下方的数，再向右下移动。此时可以数出主元个数。' },
            { text: '从最后一个主元向上，把每个主元化成 1，再清掉它上方的数。' },
          ],
          tip: '做增广矩阵时，竖线两边都要参加同一次行运算。',
        },
      ],
    },
    ...EX_3_1.map((q, idx) => ({
      id: `3.1-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '3.1-mastery',
      stage: 'mastery',
      title: '3.1 掌握检测',
      kind: 'mastery',
      questions: QUIZ_3_1,
    },
  ],
};

/* ========================================================================== */
/* 3.3 线性方程组的解                                                          */
/* ========================================================================== */
const EX_3_3: ExerciseQuestion[] = [
  {
    id: 'ex-3-3-1',
    sectionId: '3.3',
    type: 'augmented-rank',
    title: '通过增广矩阵消元判定方程组有解性',
    prompt: '对下方非齐次方程组的增广矩阵做初等行变换，读出 R(A)、R(A|b) 并判断是否有解：',
    promptLatex: '(A \\mid b) = \\left(\\begin{array}{ccc|c} 1 & 1 & -1 & 2 \\\\ 2 & 3 & 1 & 5 \\\\ 1 & 2 & 2 & 3 \\end{array}\\right)',
    expectedRankA: 2,
    expectedRankAug: 2,
    expectedSolvable: true,
    explanation:
      'r₂−2r₁ 得 (0, 1, 3 | 1)；r₃−r₁ 得 (0, 1, 3 | 1)；再作 r₃−r₂ 得最后一行全 0 (0, 0, 0 | 0)。没有矛盾行，且 R(A) = R(A|b) = 2 < 3，故有无穷多解（有解）。',
    errorTag: 'calculation',
  },
  {
    id: 'ex-3-3-2',
    sectionId: '3.3',
    type: 'scalar',
    title: '含参数方程组无解的参数值',
    prompt: '已知增广矩阵经消元后化为下方行阶梯形，当 a 取何值时方程组无解？',
    promptLatex: '\\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 2 & 1 \\\\ 0 & 0 & a - 3 & 4 \\end{array}\\right)',
    expected: 3,
    explanation: '当 a − 3 = 0（即 a = 3）时，最后一行变为 (0, 0, 0 | 4)，表示 0 = 4 产生矛盾，此时 R(A) = 2 < R(A|b) = 3，方程组无解。',
    errorTag: 'concept',
  },
];

const QUIZ_3_3: ExerciseQuestion[] = [
  {
    id: 'quiz-3-3-1',
    sectionId: '3.3',
    type: 'choice',
    title: '齐次方程组有非零解的一般判据',
    prompt: '对含 m 个方程、n 个未知数的齐次线性方程组 Ax = 0，它存在非零解的充要条件是？',
    options: [
      { id: 'a', text: 'R(A) < m（秩小于方程个数）' },
      { id: 'b', text: 'R(A) = n' },
      { id: 'c', text: 'R(A) < n（系数矩阵的秩严格小于未知数个数）' },
      { id: 'd', text: 'm > n' },
    ],
    correctId: 'c',
    explanation: '自由变量个数为 n − R(A)。只要 R(A) < n，就至少有 1 个自由变量可取非零值，从而产生非零解；特别当方程数 m < 未知数 n 时，必有 R(A) ≤ m < n，故一定有非零解。',
    errorTag: 'concept',
  },
  {
    id: 'quiz-3-3-2',
    sectionId: '3.3',
    type: 'choice',
    title: '矩阵方程 AX = B 有解的充要条件',
    prompt: '设 A 为 m×n 矩阵、B 为 m×l 矩阵，矩阵方程 AX = B 有解的充要条件是？',
    options: [
      { id: 'a', text: 'A 必须是可逆方阵' },
      { id: 'b', text: 'R(A) = R(A, B)' },
      { id: 'c', text: 'R(A) = R(B)' },
      { id: 'd', text: 'R(A) = n' },
    ],
    correctId: 'b',
    explanation: '把 B 按列拆开，AX = B 等价于 l 个同系数非齐次方程组同时有解，每一列都属于 A 的列空间 ⟺ R(A) = R(A, B)。',
    errorTag: 'concept',
  },
  {
    id: 'quiz-3-3-3',
    sectionId: '3.3',
    type: 'scalar',
    title: '含参数有无穷多解的参数值',
    prompt: '下方阶梯形增广矩阵对应的方程组有无穷多解（而非无解或唯一解），求实数 k 的值：',
    promptLatex: '\\left(\\begin{array}{ccc|c} 1 & -1 & 2 & 1 \\\\ 0 & 2 & 1 & 3 \\\\ 0 & 0 & 0 & k + 5 \\end{array}\\right)',
    expected: -5,
    explanation: '左侧第 3 行已全为 0，要避免矛盾行必须使右端常数 k + 5 = 0，即 k = −5；此时 R(A) = R(A|b) = 2 < 3，有无穷多解。',
    errorTag: 'edge-case',
  },
];

const SPEC_3_3: SectionModuleSpec = {
  sectionId: '3.3',
  chapterLabel: '第三章 · §3',
  title: '线性方程组的解',
  subtitle: '用 R(A) 与 R(A|b) 彻底判定无解、唯一解与无穷多解',
  sourceNote: '同济第七版 第三章 §3（课件同步）',
  exercises: EX_3_3,
  quiz: QUIZ_3_3,
  slides: [
    {
      id: '3.3-intuition',
      stage: 'intuition',
      title: '拿到任意方程组（哪怕方程数 ≠ 未知数），怎样一眼看穿它的解？',
      kind: 'prose',
      paragraphs: [
        '在 2.4 学克拉默法则时，我们只能处理“方阵且 $|A|\\neq 0$”的理想情形。上一节 3.2 我们学会了同时对增广矩阵 $(A\\mid b)$ 消元读出两个数：$R(A)$（有效约束条数）和 $R(A\\mid b)$。',
        '先看消元后有没有出现 $0=3$ 这样的矛盾。有矛盾就无解。没有矛盾时，再看还有几个未知数可以自由选取。一个也没有，解就唯一。只要还能任选一个，就有无穷多解。',
      ],
      highlight: {
        title: '核心逻辑链：3.1 消元 → 3.2 读秩 → 3.3 判解',
        body: '把 $(A\\mid b)$ 化为行阶梯形后：① 若出现 $(0,\\dots,0\\mid c\\neq 0)$，说明 $R(A) < R(A\\mid b)$，矛盾无解；② 若无矛盾行，则 $R(A)=R(A\\mid b)=r$，剩下的 $n - r$ 个就是可以任意取值的自由未知数！',
      },
    },
    {
      id: '3.3-lab',
      stage: 'explore',
      title: '拖动 λ 和 δ，哪一次出现了矛盾行？',
      kind: 'lab',
      intro: '依次点击三个预设按钮，先找有没有左边全零、右边非零的行，再数左边的主元。注意，有矛盾时，矛盾行可能在全零行上方。',
      labId: 'system-param-phase',
    },
    {
      id: '3.3-def',
      stage: 'definition',
      title: '线性方程组有解判定定理（非齐次 & 齐次 & 矩阵方程）',
      kind: 'definition',
      definitions: [
        {
          label: '定理 7（全书最高频定理之一）',
          title: 'n 元非齐次线性方程组 Ax = b 解的三分法',
          body: '① 无解 $\\iff R(A) < R(A\\mid b)$；② 有唯一解 $\\iff R(A) = R(A\\mid b) = n$；③ 有无穷多解 $\\iff R(A) = R(A\\mid b) = r < n$（含 $n-r$ 个自由未知数）。',
        },
        {
          label: '重要推论',
          title: '齐次方程组与矩阵方程 AX = B',
          body: '齐次方程组 $Ax = 0$ 永不矛盾，故：仅有零解 $\\iff R(A) = n$；有非零解 $\\iff R(A) < n$（特别地，未知数多于方程数 $m < n$ 时必有非零解）。矩阵方程 $AX = B$ 有解 $\\iff R(A) = R(A, B)$。',
        },
      ],
    },
    {
      id: '3.3-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '为什么多出一个主元就意味着无解？',
      proofTitle: '主元是这一行第一个非零数',
      steps: [
        {
          id: 'step-1',
          statement: '把常数列接到最右边，整行消元。假设最后一列出现主元。',
          math: '(0\\;0\\;0\\mid 3)\\quad\\Rightarrow\\quad 0=3',
          reasonTitle: '主元是这一行第一个非零数',
          reasonDetail: '主元左边的系数只能全是零，右边却是非零常数，相当于说 0 等于一个非零数。',
        },
        {
          id: 'step-2',
          statement: '如果最后一列没有主元，所有非零行都能用来确定一个未知数。',
          math: 'R(A)=R(A\\mid b)=r\\quad\\Rightarrow\\quad n-r\\text{ 个自由变量}',
          reasonTitle: '从下向上回代',
          reasonDetail: '先任选非主元列对应的变量，再逐行解出主元变量。因此两秩相等时有解，剩余变量数是未知数个数减去主元数。',
        },
      ],
    },
    {
      id: '3.3-ex1',
      stage: 'examples',
      title: '例题 · 为什么有两个临界值，却没有无解的情况？',
      kind: 'example',
      problem: {
        id: 'exam-3-3-1',
        tag: '期末高频',
        title: '讨论 λ 取何值时方程组无解、唯一解或无穷多解，并写出通解',
        questionText: '讨论参数 λ 取何值时，下方线性方程组无解、有唯一解、有无穷多解？在有无穷多解时写出其通解：',
        questionLatex: '\\begin{cases} x_1 + x_2 + x_3 = 1 \\\\ x_1 + 2x_2 + \\lambda x_3 = 2 \\\\ x_1 + 4x_2 + \\lambda^2 x_3 = 4 \\end{cases}',
        hint: '直接对增广矩阵 (A|b) 做初等行变换，尽量不要做“除以含 λ 的式子”，直到化出阶梯形后再分类讨论使主元为 0 的临界值！',
        solutionSteps: [
          {
            label: '写出增广矩阵并消去第 1 列下方（r₂−r₁, r₃−r₁）',
            latex: '\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\\\ 0 & 1 & \\lambda-1 & 1 \\\\ 0 & 3 & \\lambda^2-1 & 3 \\end{array}\\right)',
          },
          {
            label: '用第 3 行减去第 2 行的 3 倍，把第 3 列的系数分解因式',
            latex: '\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\\\ 0 & 1 & \\lambda-1 & 1 \\\\ 0 & 0 & (\\lambda-1)(\\lambda-2) & 0 \\end{array}\\right)',
            note: '注意算第 3 行第 3 列：(λ²−1) − 3(λ−1) = (λ−1)(λ+1−3) = (λ−1)(λ−2)，右端 3 − 3×1 = 0！这里没有除以任何含 λ 的表达式，所以不漏任何讨论点。',
          },
          {
            label: '把最后一行读成方程，再分情况',
            note: '当 λ 不等于 1 和 2 时，最后一行迫使 x₃ = 0。代回第 2 行得到 x₂ = 1，再代回首行得到 x₁ = 0。若 λ 等于 1 或 2，最后一行变成 0 = 0，只剩两个主元，x₃ 可以任选。右端始终为零，所以两种情况都没有矛盾。',
          },
          {
            label: '取自由变量 x₃ = c 写出无穷多解时的通解',
            latex: '\\text{令 } x_3 = c:\\quad \\begin{cases} \\lambda=1: & x_2=1,\\; x_1=-c \\\\ \\lambda=2: & x_2=1-c,\\; x_1=0 \\end{cases}',
            note: '下一章 4.5 我们会把这种通解写成更规范的“特解 + c·基础解系”的向量形式！',
          },
        ],
        pitfall: '含参消元时切忌随手两边除以 (λ−1)——一旦 λ=1 就是除以 0，会把无穷多解或无解的临界点直接丢掉！',
      },
    },
    {
      id: '3.3-matrix-equation',
      stage: 'examples',
      title: '例题 · AX = B 的两列只解出一列，够吗？',
      kind: 'example',
      problem: {
        id: 'exam-3-3-columns',
        pitfall: '判断时要把 B 的全部列都拼到 A 右侧。只检查第一列，可能漏掉另一列带来的矛盾。',
        tag: '基础巩固',
        title: '同一个系数矩阵，两组不同的右端',
        questionText: '已知 A 和 B 如下，是否存在二阶矩阵 X，使 AX = B？',
        questionLatex: 'A=\\begin{pmatrix}1&1\\\\2&2\\end{pmatrix},\\quad B=\\begin{pmatrix}3&1\\\\6&3\\end{pmatrix}',
        hint: '把 X 看成两列 u、v，乘积 AX 的两列就是 Au、Av。',
        solutionSteps: [
          {
            label: '把 B 的两列一起接在 A 后面',
            latex: '(A\\mid B)=\\left(\\begin{array}{cc|cc}1&1&3&1\\\\2&2&6&3\\end{array}\\right)',
            note: '第一组要求 Au = (3,6)ᵀ，第二组要求 Av = (1,3)ᵀ。两组要同时有解才能拼成 X。',
          },
          {
            label: '第 2 行减去第 1 行的 2 倍',
            latex: '\\left(\\begin{array}{cc|cc}1&1&3&1\\\\0&0&0&1\\end{array}\\right)',
            note: '第一组的末行是 0 = 0，可以取 u = (3,0)ᵀ。第二组却要求 0 = 1，找不到 v。所以整个矩阵方程无解。',
          },
          {
            label: '用秩验算',
            latex: 'R(A)=1,\\qquad R(A,B)=2',
            note: '如果只把 B 右下角的 3 改为 2，矛盾就消失了。此时可取 v = (1,0)ᵀ，和 u 并排就得到一个解。',
          },
        ],
      },
    },
    {
      id: '3.3-guided',
      stage: 'examples',
      kind: 'lab',
      title: '动手跟算 · 一组方程怎样出现三种解？',
      intro: '换一道题，等号右边也带参数 a。每次都把 a 代入整行，尤其要检查等号右边。',
      labId: 'parameter-cases',
    },
    {
      id: '3.3-method',
      stage: 'methods',
      kind: 'methods',
      title: '遇到含参数的主元，怎样避免漏解？',
      items: [
        {
          id: '3.3-guide',
          shortTitle: '参数分类',
          title: '遇到含参数的主元，怎样避免漏解？',
          when: '阶梯形中出现随参数变化的系数。',
          steps: [
            { text: '先用常数主元消元，保留含参数的乘积。例如 (λ−1)(λ−2) 先不约掉。' },
            { text: '分别代入使主元为零的值。检查整行，左边全零而右边非零就无解。' },
            { text: '其余情况再除以非零主元。有解时数自由变量，零个对应唯一解，至少一个对应无穷多解。' },
          ],
          tip: '一行全零只说明这条约束重复。是否有自由变量，还要比较秩与未知数个数。',
        },
      ],
    },
    ...EX_3_3.map((q, idx) => ({
      id: `3.3-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '3.3-mastery',
      stage: 'mastery',
      title: '3.3 掌握检测',
      kind: 'mastery',
      questions: QUIZ_3_3,
    },
  ],
};

export const CH3_MODULES: SectionModuleSpec[] = [SPEC_3_1, SPEC_3_3];
