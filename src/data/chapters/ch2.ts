import type { ExerciseQuestion } from '@/components/learning/InteractiveBuildingBlocks';
import type { SectionModuleSpec } from '@/data/sectionTypes';

/* ========================================================================== */
/* 2.1 线性方程组和矩阵                                                        */
/* ========================================================================== */
const EX_2_1: ExerciseQuestion[] = [
  {
    id: 'ex-2-1-1',
    sectionId: '2.1',
    type: 'matrix',
    title: '写出线性方程组的增广矩阵',
    prompt: '请写出下方线性方程组的 2×4 增广矩阵 B = (A | b)（注意缺项未知数的系数为 0）：',
    promptLatex: '\\begin{cases} 2x_1 - x_3 = 5 \\\\ x_1 + 3x_2 + 4x_3 = -2 \\end{cases}',
    expected: [
      [2, 0, -1, 5],
      [1, 3, 4, -2],
    ],
    explanation: '第一式缺 x₂，对应系数写 0，得第 1 行 (2, 0, −1, 5)；第二式得第 2 行 (1, 3, 4, −2)。',
    errorTag: 'edge-case',
  },
  {
    id: 'ex-2-1-2',
    sectionId: '2.1',
    type: 'choice',
    title: '从几何列向量识别线性变换矩阵',
    prompt: '平面上某个线性变换把单位基向量 e₁=(1,0)ᵀ 送到 (0,1)ᵀ，把 e₂=(0,1)ᵀ 送到 (−1,0)ᵀ（逆时针旋转 90°）。它对应的 2×2 矩阵是？',
    options: [
      { id: 'a', text: '第 1 行为 (0,1)，第 2 行为 (−1,0)', latex: '\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}' },
      { id: 'b', text: '单位矩阵', latex: '\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}' },
      { id: 'c', text: '第 1 列为 (0,1)ᵀ，第 2 列为 (−1,0)ᵀ', latex: '\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}' },
      { id: 'd', text: '交换两个坐标', latex: '\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}' },
    ],
    correctId: 'c',
    explanation: '线性变换矩阵的黄金法则：第 1 列就是 e₁ 变换后的落点，第 2 列就是 e₂ 变换后的落点。',
    errorTag: 'concept',
  },
];

const QUIZ_2_1: ExerciseQuestion[] = [
  {
    id: 'quiz-2-1-1',
    sectionId: '2.1',
    type: 'choice',
    title: '矩阵与行列式的本质区别',
    prompt: '关于矩阵 A 与行列式 |A| 的区别，下面说法正确的是？',
    options: [
      { id: 'a', text: '矩阵是一张 m×n 的数表（不必是方的），行列式是由 n 阶方阵算出的一个数' },
      { id: 'b', text: '矩阵和行列式都是数，只是括号形状不同' },
      { id: 'c', text: '任意 2×3 矩阵都可以计算它的行列式' },
      { id: 'd', text: '只有方阵才能被称为矩阵' },
    ],
    correctId: 'a',
    explanation: '矩阵是数表（可长方、可方），行列式只能针对 n×n 方阵定义且结果是一个标量。',
    errorTag: 'concept',
  },
  {
    id: 'quiz-2-1-2',
    sectionId: '2.1',
    type: 'matrix',
    title: '构造 2×2 缩放变换矩阵',
    prompt: '构造一个 2×2 对角矩阵，使平面横坐标拉伸为原来的 3 倍、纵坐标压缩为原来的 1/2（输入分数 1/2）：',
    expected: [
      [3, 0],
      [0, '1/2'],
    ],
    explanation: 'e₁=(1,0)ᵀ 变为 (3,0)ᵀ 作第 1 列，e₂=(0,1)ᵀ 变为 (0, 1/2)ᵀ 作第 2 列。',
    errorTag: 'concept',
  },
];

const SPEC_2_1: SectionModuleSpec = {
  sectionId: '2.1',
  chapterLabel: '第二章 · §1',
  title: '线性方程组和矩阵',
  subtitle: '从方程组数表到“矩阵即空间线性变换”的核心视角',
  sourceNote: '同济第七版 第二章 §1（课件同步）',
  exercises: EX_2_1,
  quiz: QUIZ_2_1,
  slides: [
    {
      id: '2.1-intuition',
      stage: 'intuition',
      title: '把方程写成数表，还能读回原式吗？',
      kind: 'prose',
      paragraphs: [
        '看两条方程，$2x+y=5$ 和 $x+3y=4$。先固定列的顺序，第一列放 $x$ 的系数，第二列放 $y$ 的系数。第一式里单独的 $y$ 就是 $1y$，所以第一行写 2 和 1。',
        '每条方程写一行，得到左边的**系数矩阵** $A$。再把等号右边的 5 和 4 按原顺序接在最右边，得到**增广矩阵**。字母 $b$ 代表新接上的这一列。',
      ],
      formula: 'A=\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}\\quad (A\\mid b)=\\left(\\begin{array}{cc|c}2&1&5\\\\1&3&4\\end{array}\\right)',
      highlight: {
        title: '试着读第二行',
        body: '看到 $(1,3\\mid4)$，读成 $1x+3y=4$。竖线提醒你，左边每个数要配一个未知数，右边是常数。增广矩阵有 3 列，但仍只有 2 个未知数。',
      },
    },
    {
      id: '2.1-missing',
      stage: 'intuition',
      title: '一项没写，另一项带负号，分别填什么？',
      kind: 'prediction',
      challengeTitle: '把一行方程翻译成一行数字',
      prompt: '三列系数按 x、y、z 排列，竖线右边放常数。下面这条方程对应哪一行？',
      promptMath: '2x-z=5',
      options: [
        { id: 'a', label: '把两个数靠左放', math: '(2,-1,0\\mid 5)' },
        { id: 'b', label: '给 y 留位，保留负号', math: '(2,0,-1\\mid 5)' },
        { id: 'c', label: '给 y 留位，z 的系数填 1', math: '(2,0,1\\mid 5)' },
      ],
      correctId: 'b',
      explanation: '把省略的部分补齐，原式就是 2x + 0y + (−1)z = 5。如果把 −1 提前到第二列，就会读成 2x − y = 5。如果漏掉负号，就会读成 2x + z = 5。',
    },
    {
      id: '2.1-columns',
      stage: 'intuition',
      title: '同一张表，按列读会看到什么？',
      kind: 'prose',
      paragraphs: [
        '回到最初两条方程。暂时只看左边的 $2x+y$ 和 $x+3y$，把两个计算结果依次当作新点的横、纵坐标。',
        '让输入点沿横轴走一步，即取 $(x,y)=(1,0)$。两个结果分别是 2 和 1，恰好组成 $A$ 的第一列。换成沿纵轴走一步，取 $(0,1)$，就会读出第二列。',
      ],
      formula: '\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}\\quad\\begin{aligned}(1,0)&\\mapsto(2,1)\\\\(0,1)&\\mapsto(1,3)\\end{aligned}',
      highlight: {
        title: '接下来在图上找这两支箭头',
        body: '沿两个坐标轴各走一步得到的箭头叫标准基向量。下一页改动矩阵第一列时，先猜猜哪一支箭头会跟着移动。',
      },
    },
    {
      id: '2.1-lab',
      stage: 'explore',
      title: '动手改变矩阵四格，观察二维网格如何随之变形',
      kind: 'lab',
      intro: '切换“旋转、剪切、缩放、投影”预设，重点盯住基向量 $\\hat{i}$、$\\hat{j}$ 落点与矩阵两列数字的一一对应。',
      labId: 'matrix-2d-single',
    },
    {
      id: '2.1-def',
      stage: 'definition',
      title: '矩阵的大小与常见特殊矩阵',
      kind: 'definition',
      definitions: [
        {
          label: '基本概念',
          title: 'm×n 矩阵、方阵、行/列矩阵与相等',
          body: '由 $m$ 行 $n$ 列排成的数表称为 $m\\times n$ 矩阵 $A=(a_{ij})$。$m=n$ 时称 $n$ 阶方阵；只有一行的叫行向量（行矩阵），只有一列的叫列向量。两个矩阵相等当且仅当它们行数、列数相同（同型）且对应位置元素全相等。',
        },
        {
          label: '高频特殊阵',
          title: '零矩阵 O、对角阵 Λ、单位阵 E',
          body: '全 0 的矩阵记作 $O$；非对角元素全为 0 的方阵叫对角矩阵 $\\mathrm{diag}(\\lambda_1,\\dots,\\lambda_n)$；主对角线全为 1、其余全为 0 的方阵叫单位矩阵 $E$（对应“什么都不做”的恒等变换）。',
          math: 'E_3 = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}',
        },
      ],
      pitfalls: [
        {
          title: '全是零，为什么还不能相等？',
          body: '不同阶数的零矩阵 $O_{2\\times 2}$ 与 $O_{2\\times 3}$ 并不同型，不能画等号。',
        },
      ],
    },
    {
      id: '2.1-reading',
      stage: 'definition',
      kind: 'definition',
      title: '读懂矩阵里的零，它们出现在哪里？',
      definitions: [
        {
          title: '看常数列，区分齐次与非齐次',
          body: '若增广矩阵竖线右边全是零，称为齐次方程组。把所有未知数都取零就一定满足每条方程，这叫零解。只要常数列里有一个数不为零，就是非齐次方程组，零解便不成立。',
          math: '\\left(\\begin{array}{cc|c}2&1&0\\\\1&3&0\\end{array}\\right)\\quad\\left(\\begin{array}{cc|c}2&1&5\\\\1&3&4\\end{array}\\right)',
        },
        {
          title: '看主对角线两侧，识别三角阵和数量阵',
          body: '方阵的主对角线下方全为零，叫上三角阵。上方全为零，叫下三角阵。两侧全为零，就成了对角阵。若对角元还全都相同，例如都是 3，就叫数量阵 $3E$。',
          math: '\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}\\quad\\begin{pmatrix}2&0\\\\1&3\\end{pmatrix}\\quad\\begin{pmatrix}3&0\\\\0&3\\end{pmatrix}',
        },
      ],
    },
    {
      id: '2.1-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '为什么看两支单位箭头就能写出矩阵？',
      proofTitle: '标准基',
      steps: [
        {
          id: 'step-1',
          statement: '先把 (3,2) 拆成向右 3 步和向上 2 步。',
          math: 'v=3e_1+2e_2',
          reasonTitle: '标准基',
          reasonDetail: 'e₁=(1,0)ᵀ，e₂=(0,1)ᵀ。任意平面向量都能这样拆开。',
        },
        {
          id: 'step-2',
          statement: '线性变换保留相加和数乘，因此只要知道两支单位箭头的新位置。',
          math: 'T(v)=3T(e_1)+2T(e_2)',
          reasonTitle: '按列记录',
          reasonDetail: '第一列放 T(e₁)，第二列放 T(e₂)。输入的两个数分别是这两列的倍数。',
        },
      ],
    },
    {
      id: '2.1-ex1',
      stage: 'examples',
      title: '例题：用线性变换矩阵把几何动作翻译成坐标公式',
      kind: 'example',
      problem: {
        id: 'exam-2-1-1',
        tag: '基础巩固',
        title: '写出投影与旋转变换的矩阵表示',
        questionText: '平面上变换 T 把任意点 (x₁, x₂)ᵀ 沿 x₁ 轴正投影到点 (x₁, 0)ᵀ。请写出 T 的系数矩阵 A，并判断经过变换后原平面面积缩放了几倍？',
        hint: '分别代入 e₁=(1,0)ᵀ 和 e₂=(0,1)ᵀ 看它们的落点，排成两列即可。',
        solutionSteps: [
          {
            label: '求两根基向量的像',
            latex: 'T(e_1) = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix},\\qquad T(e_2) = \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}',
          },
          {
            label: '按列拼成变换矩阵 A',
            latex: 'A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix},\\quad \\begin{pmatrix} y_1 \\\\ y_2 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = \\begin{pmatrix} x_1 \\\\ 0 \\end{pmatrix}',
          },
          {
            label: '衔接第一章：计算 |A| 看面积缩放',
            latex: '|A| = 1\\times 0 - 0\\times 0 = 0',
            note: '整个二维平面被拍扁到了 x₁ 轴上，面积变为 0——这也为下一节 2.2 矩阵乘法与 2.3 可逆性埋下伏笔。',
          },
        ],
        pitfall: '不要把基向量的落点横着写成行，必须竖着排成列。',
      },
    },
    {
      id: '2.1-method',
      stage: 'methods',
      kind: 'methods',
      title: '方程组怎样整理成一张数表？',
      items: [
        {
          id: '2.1-guide',
          shortTitle: '整理数表',
          title: '方程组怎样整理成一张数表？',
          when: '从含有缺项的方程组写出系数矩阵和增广矩阵。',
          steps: [
            { text: '先把未知数移到左边，常数移到右边。每行都按 x、y、z 的顺序排列。' },
            { text: '缺少某个未知数就填 0。例如 2x−z=5 写成 (2,0,−1 | 5)。' },
            { text: '竖线左边组成系数矩阵。连同右边的一列一起保留，得到增广矩阵。' },
          ],
          tip: '从数表读回一行方程，确认每一列始终指向同一个未知数。',
        },
      ],
    },
    ...EX_2_1.map((q, idx) => ({
      id: `2.1-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '2.1-mastery',
      stage: 'mastery',
      title: '2.1 掌握检测',
      kind: 'mastery',
      questions: QUIZ_2_1,
    },
  ],
};

/* ========================================================================== */
/* 2.3 逆矩阵                                                                  */
/* ========================================================================== */
const EX_2_3: ExerciseQuestion[] = [
  {
    id: 'ex-2-3-1',
    sectionId: '2.3',
    type: 'matrix',
    title: '用伴随公式求二阶逆矩阵',
    prompt: '利用“主对角互换、副对角变号，再除以行列式”求下方矩阵 A 的逆矩阵 A⁻¹（支持分数）：',
    promptLatex: 'A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 4 \\end{pmatrix}',
    expected: [
      ['4/3', '-1/3'],
      ['-5/3', '2/3'],
    ],
    explanation: '|A| = 2×4 − 1×5 = 3，A* = [[4, −1], [−5, 2]]，故 A⁻¹ = (1/3)A* = [[4/3, −1/3], [−5/3, 2/3]]。',
    errorTag: 'calculation',
  },
  {
    id: 'ex-2-3-2',
    sectionId: '2.3',
    type: 'matrix',
    title: '解矩阵方程 AX = B',
    prompt: '已知矩阵 A 与 B 如下，求满足 AX = B 的矩阵 X（提示：X = A⁻¹B，千万别写成 BA⁻¹）：',
    promptLatex: 'A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix},\\quad B = \\begin{pmatrix} 3 & 5 \\\\ 1 & 2 \\end{pmatrix}',
    expected: [
      [1, 1],
      [1, 2],
    ],
    explanation: 'A⁻¹ = [[1, −2], [0, 1]]，左乘 B 得 X = A⁻¹B = [[3−2, 5−4], [1, 2]] = [[1, 1], [1, 2]]。',
    errorTag: 'logic',
  },
];

const QUIZ_2_3: ExerciseQuestion[] = [
  {
    id: 'quiz-2-3-1',
    sectionId: '2.3',
    type: 'choice',
    title: '矩阵多项式配方求逆',
    prompt: '已知方阵 A 满足 A² − 3A + 2E = O，则矩阵 (A − 4E)⁻¹ 等于？',
    options: [
      { id: 'a', text: '1/6 · (A − E)' },
      { id: 'b', text: '−1/2 · (A + E)' },
      { id: 'c', text: '无法确定 A − 4E 是否可逆' },
      { id: 'd', text: '−1/6 · (A + E)' },
    ],
    correctId: 'd',
    explanation: '凑因子 (A − 4E)：(A − 4E)(A + E) = A² − 3A − 4E = (A² − 3A + 2E) − 6E = −6E，两边同除 −6 即得 (A − 4E)⁻¹ = −(1/6)(A + E)。',
    errorTag: 'logic',
  },
  {
    id: 'quiz-2-3-2',
    sectionId: '2.3',
    type: 'choice',
    title: '乘积的逆与穿脱原则',
    prompt: '设 A、B 均为 n 阶可逆矩阵，下列恒等式中哪一个是错误的？',
    options: [
      { id: 'a', text: '(AB)⁻¹ = B⁻¹A⁻¹' },
      { id: 'b', text: '(A + B)⁻¹ = A⁻¹ + B⁻¹' },
      { id: 'c', text: '(Aᵀ)⁻¹ = (A⁻¹)ᵀ' },
      { id: 'd', text: '|A⁻¹| = |A|⁻¹' },
    ],
    correctId: 'b',
    explanation: '矩阵求逆对加法没有分配律（如 A=E, B=E 时，(2E)⁻¹ = (1/2)E ≠ 2E），且 A+B 甚至未必可逆！',
    errorTag: 'concept',
  },
  {
    id: 'quiz-2-3-3',
    sectionId: '2.3',
    type: 'scalar',
    title: '伴随矩阵与逆矩阵的行列式',
    prompt: '设 3 阶方阵 A 满足 |A| = 2，求 |(2A)⁻¹| 的精确值（支持分数）：',
    expected: '1/16',
    explanation: '|(2A)⁻¹| = 1 / |2A| = 1 / (2³|A|) = 1 / (8×2) = 1/16。',
    errorTag: 'edge-case',
  },
];

const SPEC_2_3: SectionModuleSpec = {
  sectionId: '2.3',
  chapterLabel: '第二章 · §3',
  title: '逆矩阵',
  subtitle: '能否把空间送回原位、伴随求逆法与矩阵方程',
  sourceNote: '同济第七版 第二章 §3（课件同步）',
  exercises: EX_2_3,
  quiz: QUIZ_2_3,
  slides: [
    {
      id: '2.3-intuition',
      stage: 'intuition',
      title: '如果变换 A 把平面压成一条直线，还有办法把点送回原位吗？',
      kind: 'prose',
      paragraphs: [
        '做完一次线性变换 $y = Ax$ 后，我们常想问：能不能构造一个“倒带”变换 $A^{-1}$，把每个点 $y$ 唯一地送回它原来的位置 $x$？也就是说满足 $A^{-1}A = AA^{-1} = E$。',
        '几何上答案一目了然：如果变换 $A$ 没把空间压扁（面积/体积缩放因子 $|A| \\neq 0$），每个点都能一一找回原位，此时 $A$ 可逆；一旦 $|A| = 0$，无数个不同的点被拍到了同一点上，信息永久丢失，绝不可能倒带复原！',
      ],
      highlight: {
        title: '几何意义：可逆 ⟺ 空间未坍缩（|A| ≠ 0）',
        body: '可逆矩阵把二维平面仍映满二维平面；不可逆（奇异）矩阵会把平面压成直线或原点。',
      },
    },
    {
      id: '2.3-lab',
      stage: 'explore',
      title: '亲自施加 A 再点“施加 A⁻¹ 还原”，对比奇异阵为何无法复原',
      kind: 'lab',
      intro: '先用“可逆拉伸+剪切”走一遍 1→2→3，再切换到“奇异坍缩（|A|=0）”，观察为何还原按钮自动锁死。',
      labId: 'inverse-collapse',
    },
    {
      id: '2.3-def',
      stage: 'definition',
      title: '逆矩阵定义、唯一性与伴随求逆公式',
      kind: 'definition',
      definitions: [
        {
          label: '定义与唯一性',
          title: '逆矩阵的定义（仅对方阵）',
          body: '对 $n$ 阶方阵 $A$，若存在 $n$ 阶方阵 $B$ 使 $AB = BA = E$，则称 $A$ 可逆，称 $B$ 为 $A$ 的逆矩阵，记作 $A^{-1}$。若逆存在则唯一；而且对方阵来说，只需验证单侧 $AB = E$ 就足以推出 $BA = E$！',
        },
        {
          label: '核心定理（衔接 2.2 的 A*）',
          title: '可逆充要条件与伴随求逆公式',
          body: '回忆 2.2 证明的恒等式 $AA^* = A^*A = |A|E$。当且仅当 $|A| \\neq 0$ 时，两边除以 $|A|$ 立刻得逆矩阵公式：',
          math: 'A \\text{ 可逆} \\iff |A| \\neq 0,\\qquad A^{-1} = \\frac{1}{|A|} A^*',
        },
      ],
      pitfalls: [
        {
          title: '穿脱原则与二阶口诀',
          body: '$(AB)^{-1} = B^{-1}A^{-1}$（先脱外套再脱毛衣）。二阶逆矩阵秒记口诀：主对角互换，副对角变号，外面除以 $ad-bc$。',
        },
      ],
    },
    {
      id: '2.3-polynomial',
      stage: 'definition',
      title: '把数换成矩阵，常数项怎么写？',
      kind: 'definition',
      definitions: [
        {
          title: '常数要乘同阶单位阵',
          body: '从 $f(t)=t^2-t-2$ 出发，把 $t$ 换成方阵 $A$。平方是矩阵乘法 $AA$。为了让每一项都是同型矩阵，把常数写成 $-2E$，这就叫矩阵多项式。',
          math: 'f(A)=A^2-A-2E',
        },
        {
          title: '试算一个对角阵',
          body: '取主对角线为 2 和 −1 的对角阵。平方后对角线上是 4 和 1，再逐项相减。注意减去 $2E$ 只影响主对角线。',
          math: 'f(A)=\\begin{pmatrix}4-2-2&0\\\\0&1+1-2\\end{pmatrix}=O',
        },
        {
          title: '为什么可以像数一样分解因式？',
          body: '同一个方阵的各次幂相乘可以交换次序，单位阵也可以和它交换。因此可以合并同类项。把下面的乘积展开，两个中间项是 $A$ 和 $-2A$。',
          math: '(A-2E)(A+E)=A^2-A-2E',
        },
      ],
    },
    {
      id: '2.3-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '一个矩阵为什么至多有一个逆？',
      proofTitle: '单位阵的作用',
      steps: [
        {
          id: 'step-1',
          statement: '假设 B 和 C 都能把 A 还原成单位阵 E。把 B 写成 BE，再用 AC 代替 E。',
          math: 'B=BE=B(AC)',
          reasonTitle: '单位阵的作用',
          reasonDetail: '乘上单位阵不改变矩阵，且已知 AC=E。',
        },
        {
          id: 'step-2',
          statement: '只调整括号，先算 BA，得到 C。',
          math: 'B(AC)=(BA)C=EC=C',
          reasonTitle: '结合律',
          reasonDetail: '整个过程没有交换因子的顺序。BA=E，所以两个候选逆矩阵相等。',
        },
      ],
    },
    {
      id: '2.3-ex1',
      stage: 'examples',
      title: '例题：用多项式凑因子法求抽象矩阵的逆（考研经典）',
      kind: 'example',
      problem: {
        id: 'exam-2-3-1',
        tag: '考研真题风格',
        title: '由矩阵方程 A² − A − 2E = O 证明 A + 2E 可逆并求其逆',
        questionText: '设 n 阶方阵 A 满足 A² − A − 2E = O，证明 A + 2E 可逆，并求出 (A + 2E)⁻¹。',
        hint: '题目已经给出了 A 的平方与 A 的关系。试着凑出 (A + 2E)(某多项式) = 非零常数 · E。',
        solutionSteps: [
          {
            label: '用长除法把 A² − A − 2E 按 (A + 2E) 拆项',
            latex: 'A^2 - A - 2E = (A + 2E)(A - 3E) + 4E = O',
            note: '关键一步：先写 (A + 2E)(A + kE) = A² + (k+2)A + 2kE。要配出 −A，令 k+2 = −1 得 k = −3；此时常数项是 −6E，比题目里的 −2E 少了 4E，所以补上 +4E。',
          },
          {
            label: '把常数项移到等号右边并除以常数',
            latex: '(A + 2E)(A - 3E) = -4E \\implies (A + 2E)\\left[-\\frac{1}{4}(A - 3E)\\right] = E',
          },
          {
            label: '由逆矩阵单侧判定定理直接写出逆矩阵',
            latex: '(A + 2E)^{-1} = -\\frac{1}{4}(A - 3E) = \\frac{1}{4}(3E - A)',
          },
        ],
        pitfall: '凑因子时千万不要漏写单位矩阵 E（例如写成 A+2 而不是 A+2E），因为矩阵不能直接加实数！',
      },
    },
    {
      id: '2.3-methods',
      stage: 'methods',
      title: '求逆矩阵的三大路线总览',
      kind: 'methods',
      items: [
        {
          id: 'm1',
          shortTitle: '伴随公式法',
          title: 'A⁻¹ = (1/|A|) A*',
          when: '二阶方阵秒算，或理论推导伴随矩阵题',
          steps: [
            { text: '先算 |A|，确认 |A| ≠ 0。' },
            { text: '二阶直接主换副变号；三阶算 9 个代数余子式并注意转置（按行算、按列放）。' },
          ],
          tip: '三阶及以上具体数字求逆，学完 3.1 的初等行变换法 (A|E) → (E|A⁻¹) 会省一半计算量！',
        },
        {
          id: 'm2',
          shortTitle: '定义配凑法',
          title: '凑出 M·N = E',
          when: '抽象方阵满足某个多项式等式 f(A) = O',
          steps: [
            { text: '把已知等式按目标因子因式分解并留出余项 cE。' },
            { text: '移项除以 −c，直接读出逆矩阵。' },
          ],
        },
      ],
    },
    ...EX_2_3.map((q, idx) => ({
      id: `2.3-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '2.3-mastery',
      stage: 'mastery',
      title: '2.3 掌握检测',
      kind: 'mastery',
      questions: QUIZ_2_3,
    },
  ],
};

/* ========================================================================== */
/* 2.4 克拉默法则                                                              */
/* ========================================================================== */
const EX_2_4: ExerciseQuestion[] = [
  {
    id: 'ex-2-4-1',
    sectionId: '2.4',
    type: 'scalar',
    title: '用克拉默法则只求一个未知数 x₂',
    prompt: '不解整个方程组，直接用克拉默法则求出下方方程组中 x₂ 的精确值（支持分数）：',
    promptLatex: '\\begin{cases} 3x_1 + 2x_2 = 7 \\\\ x_1 + 4x_2 = 9 \\end{cases}',
    expected: 2,
    explanation: 'D = 3×4 − 2×1 = 10；把第 2 列换成常数列 (7, 9)ᵀ 得 D₂ = 3×9 − 7×1 = 20；故 x₂ = D₂/D = 20/10 = 2。',
    errorTag: 'calculation',
  },
  {
    id: 'ex-2-4-2',
    sectionId: '2.4',
    type: 'scalar',
    title: '齐次方程组有非零解的参数条件',
    prompt: '若下方齐次线性方程组有非零解，求参数 k 的值（已知解唯一）：',
    promptLatex: '\\begin{cases} 2x_1 + kx_2 = 0 \\\\ 3x_1 - 6x_2 = 0 \\end{cases}',
    expected: -4,
    explanation: '齐次方阵方程组有非零解 ⟺ D = 0。即 2×(−6) − 3k = 0 ⟹ −12 − 3k = 0 ⟹ k = −4。',
    errorTag: 'concept',
  },
];

const QUIZ_2_4: ExerciseQuestion[] = [
  {
    id: 'quiz-2-4-cramer',
    sectionId: '2.4',
    type: 'scalar',
    title: '换一列求未知数',
    prompt: '用克拉默法则求 x。先在纸上写出原行列式，再替换 x 所在的一列。',
    promptLatex: '\\begin{cases}2x+y=7\\\\x+3y=6\\end{cases}',
    expected: 3,
    explanation: '原行列式为 2×3−1×1=5。把第一列换成 (7,6)ᵀ 得 7×3−6×1=15，所以 x=15/5=3。回代得到 y=1，两个等式都成立。',
  },
  {
    id: 'quiz-2-4-1',
    sectionId: '2.4',
    type: 'choice',
    title: '克拉默法则的两个前提条件',
    prompt: '下面哪种线性方程组不能直接套用克拉默法则求唯一解？',
    options: [
      { id: 'a', text: '3 个方程 3 个未知数，且系数行列式 D = −5' },
      { id: 'b', text: '2 个方程 2 个未知数，且系数矩阵可逆' },
      { id: 'c', text: '3 个方程 4 个未知数（方程个数 ≠ 未知数个数）' },
      { id: 'd', text: '4 个方程 4 个未知数，且 D = 1' },
    ],
    correctId: 'c',
    explanation: '克拉默法则要求：① 方程个数等于未知数个数（系数阵是方阵）；② 系数行列式 D ≠ 0。',
    errorTag: 'concept',
  },
  {
    id: 'quiz-2-4-2',
    sectionId: '2.4',
    type: 'choice',
    title: '当非齐次方程组 D = 0 时能断定无解吗？',
    prompt: '对于 n 个方程 n 个未知数的非齐次方程组 Ax = b，若系数行列式 D = |A| = 0，则：',
    options: [
      { id: 'a', text: '可能无解，也可能有无穷多解' },
      { id: 'b', text: '一定无解' },
      { id: 'c', text: '一定有无穷多解' },
      { id: 'd', text: '一定有唯一零解' },
    ],
    correctId: 'a',
    explanation: 'D = 0 仅排除“唯一解”，但无法单独区分无解还是无穷多解，需要后续第 3 章比较 R(A) 与 R(A|b)。',
    errorTag: 'edge-case',
  },
];

const SPEC_2_4: SectionModuleSpec = {
  sectionId: '2.4',
  chapterLabel: '第二章 · §4',
  title: '克拉默法则',
  subtitle: '面积比值求唯一解与齐次方程组有非零解的判别',
  sourceNote: '同济第七版 第二章 §4（课件同步）',
  exercises: EX_2_4,
  quiz: QUIZ_2_4,
  slides: [
    {
      id: '2.4-intuition',
      stage: 'intuition',
      title: '为什么未知数 x₁ 恰好等于两个平行四边形面积的比值？',
      kind: 'prose',
      paragraphs: [
        '把 $Ax = b$ 写成 $x_1 c_1 + x_2 c_2 = b$。算 $D_1 = \\det(b, c_2)$ 时，把 $b = x_1 c_1 + x_2 c_2$ 代进去：由 1.4 性质“加另一列的倍数不改行列式”，$x_2 c_2$ 直接消掉，只剩下 $D_1 = \\det(x_1 c_1, c_2) = x_1 \\det(c_1, c_2) = x_1 D$！',
        '这就是克拉默法则的本质——既可从 1.4 行列式性质一眼看出，也能由 2.3 的 $x = A^{-1}b = \\frac{1}{|A|}A^*b$ 直接证明。',
      ],
      formula: 'x_j = \\frac{D_j}{D} \\quad (j = 1, 2, \\dots, n), \\quad \\text{要求 } A \\text{ 为 } n \\text{ 阶方阵且 } D = |A| \\neq 0',
      highlight: {
        title: '几何意义',
        body: '$D$ 是原基向量围成的有向面积/体积，$D_j$ 是把第 $j$ 根基向量换成目标向量 $b$ 后的新面积/体积，两者的比值精确锁定坐标 $x_j$。',
      },
    },
    {
      id: '2.4-lab',
      stage: 'explore',
      title: '拖动常数列 b，实时对比 D₁、D₂ 与解 (x₁, x₂) 的精确分数比',
      kind: 'lab',
      labId: 'cramer-area',
    },
    {
      id: '2.4-def',
      stage: 'definition',
      title: '克拉默法则与齐次方程组推论',
      kind: 'definition',
      definitions: [
        {
          label: '定理',
          title: '非齐次与齐次两种情形',
          body: '对 $n$ 个方程 $n$ 个未知数的方程组 $Ax=b$：当 $D=|A|\\neq 0$ 时有唯一解 $x_j = D_j/D$。特别地，对齐次方程组 $Ax=0$（此时右端全为 0，永远至少有零解）：',
          math: 'Ax = 0 \\text{ 仅有零解} \\iff |A| \\neq 0;\\qquad Ax = 0 \\text{ 有非零解} \\iff |A| = 0',
        },
      ],
    },
    {
      id: '2.4-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '用常数列替换第一列，为什么能求出 x₁？',
      proofTitle: '按列看方程',
      steps: [
        {
          id: 'step-1',
          statement: '把方程组写成两列向量的组合。将常数列 b 放到第一列。',
          math: 'b=x_1u+x_2v',
          reasonTitle: '按列看方程',
          reasonDetail: '设 A 的两列为 u 和 v。每行等式都说明 b 的对应分量是这两个分量的加权和。',
        },
        {
          id: 'step-2',
          statement: '把第一列拆开。含两列 v 的行列式为零。',
          math: 'D_1=\\det(b,v)=x_1\\det(u,v)+x_2\\det(v,v)',
          reasonTitle: '一列的线性性质',
          reasonDetail: '第一项保留原来的行列式，第二项有两列相同。',
        },
        {
          id: 'step-3',
          statement: '当 D 不为零，两边同除以 D。',
          math: 'D_1=x_1D\\quad\\Rightarrow\\quad x_1=D_1/D',
          reasonTitle: '推广到第 j 列',
          reasonDetail: '替换第 j 列时，除了原来第 j 列对应的那项，其余每一项都会出现重复列。',
        },
      ],
    },
    {
      id: '2.4-ex1',
      stage: 'examples',
      title: '例题：用齐次判别条件求参数 λ',
      kind: 'example',
      problem: {
        id: 'exam-2-4-1',
        tag: '期末高频',
        title: '求 λ 使三元齐次方程组有非零解',
        questionText: '当 λ 取何值时，下方齐次线性方程组有非零解？',
        questionLatex: '\\begin{cases} (\\lambda - 1)x_1 + x_2 + x_3 = 0 \\\\ x_1 + (\\lambda - 1)x_2 + x_3 = 0 \\\\ x_1 + x_2 + (\\lambda - 1)x_3 = 0 \\end{cases}',
        hint: '3 个方程 3 个未知数的齐次方程组有非零解 ⟺ |A| = 0。用 1.4 的“每行和相等”快速算行列式！',
        solutionSteps: [
          {
            label: '写出系数行列式并令其等于 0',
            latex: 'D = \\begin{vmatrix} \\lambda-1 & 1 & 1 \\\\ 1 & \\lambda-1 & 1 \\\\ 1 & 1 & \\lambda-1 \\end{vmatrix} = 0',
          },
          {
            label: '把第 2、3 列加到第 1 列（行和均为 λ+1）并提取公因子',
            latex: 'D = (\\lambda + 1)\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & \\lambda-1 & 1 \\\\ 1 & 1 & \\lambda-1 \\end{vmatrix} = (\\lambda + 1)(\\lambda - 2)^2 = 0',
            note: '令 r₂−r₁ 与 r₃−r₁ 后直接化成上三角，主对角线为 1, λ−2, λ−2。',
          },
          {
            label: '得出结论',
            note: '当 λ = −1 或 λ = 2 时，D = 0，原齐次方程组有非零解。',
          },
        ],
        pitfall: '仅当方程个数 = 未知数个数时，才可以用 |A| = 0 判定有非零解；若方程个数 ≠ 未知数个数，不能算行列式，要用第 3 章的秩判定！',
      },
    },
    {
      id: '2.4-method',
      stage: 'methods',
      kind: 'methods',
      title: '克拉默法则应该换哪一列？',
      items: [
        {
          id: '2.4-guide',
          shortTitle: '换列',
          title: '克拉默法则应该换哪一列？',
          when: '方程数与未知数个数相同，且只想求少数几个未知数。',
          steps: [
            { text: '按未知数顺序写出系数矩阵，先算 D。若 D=0，转用消元检查是否矛盾。' },
            { text: '要求第 j 个未知数，用常数列替换第 j 列，保留其他列的位置，算出 Dⱼ。' },
            { text: '计算 Dⱼ/D。若已求出所有分量，代回每一个原方程。' },
          ],
          tip: 'D=0 时不能做除法。齐次方阵方程组此时一定有非零解。',
        },
      ],
    },
    ...EX_2_4.map((q, idx) => ({
      id: `2.4-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '2.4-mastery',
      stage: 'mastery',
      title: '2.4 掌握检测',
      kind: 'mastery',
      questions: QUIZ_2_4,
    },
  ],
};

/* ========================================================================== */
/* 2.5 矩阵分块法                                                              */
/* ========================================================================== */
const EX_2_5: ExerciseQuestion[] = [
  {
    id: 'ex-2-5-1',
    sectionId: '2.5',
    type: 'matrix',
    title: '分块对角矩阵求逆',
    prompt: '把下方 3×3 矩阵按 (1+2) 切分成两个对角子块，求出它的逆矩阵 A⁻¹：',
    promptLatex: 'A = \\begin{pmatrix} 5 & 0 & 0 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 1 \\end{pmatrix}',
    expected: [
      ['1/5', 0, 0],
      [0, 1, -3],
      [0, 0, 1],
    ],
    explanation: '左上块 (5) 的逆为 (1/5)；右下块 [[1,3],[0,1]] 的逆为 [[1,−3],[0,1]]，拼回对角位置即得 A⁻¹。',
    errorTag: 'calculation',
  },
  {
    id: 'ex-2-5-2',
    sectionId: '2.5',
    type: 'scalar',
    title: '分块三角矩阵的行列式',
    prompt: '计算下方 4 阶分块上三角矩阵的行列式（利用拉普拉斯分块公式 |A|·|D|）：',
    promptLatex: '\\begin{vmatrix} 2 & 1 & 7 & 9 \\\\ 1 & 3 & -4 & 8 \\\\ 0 & 0 & 4 & 1 \\\\ 0 & 0 & 2 & 2 \\end{vmatrix}',
    expected: 30,
    explanation: '左下角是 2×2 零块，故整体行列式 = 左上 2×2 行列式 × 右下 2×2 行列式 = (6−1)×(8−2) = 5×6 = 30。',
    errorTag: 'calculation',
  },
];

const QUIZ_2_5: ExerciseQuestion[] = [
  {
    id: 'quiz-2-5-1',
    sectionId: '2.5',
    type: 'choice',
    title: '分块矩阵转置的常见陷阱',
    prompt: '若分块矩阵 M 写为 2×2 分块形式 [[A, B], [C, D]]，则 Mᵀ 等于？',
    options: [
      { id: 'a', text: '只交换 B 和 C 的位置，子块内部不变', latex: '\\begin{pmatrix} A & C \\\\ B & D \\end{pmatrix}' },
      { id: 'b', text: '大块位置不动，只把每个子块取转置', latex: '\\begin{pmatrix} A^T & B^T \\\\ C^T & D^T \\end{pmatrix}' },
      { id: 'c', text: '必须 A,B,C,D 都是方阵才能分块转置' },
      { id: 'd', text: '大块位置转置，且每个子块内部也要转置', latex: '\\begin{pmatrix} A^T & C^T \\\\ B^T & D^T \\end{pmatrix}' },
    ],
    correctId: 'd',
    explanation: '分块转置口诀：“外转内也转”——大块行列互换的同时，每个子块自身也取转置。',
    errorTag: 'concept',
  },
  {
    id: 'quiz-2-5-2',
    sectionId: '2.5',
    type: 'matrix',
    title: '副分块对角阵求逆（注意顺序！）',
    prompt: '设 A = [[0, 2], [1, 0]]（可视为 1×1 副分块对角阵），求 A⁻¹：',
    expected: [
      [0, 1],
      ['1/2', 0],
    ],
    explanation: '对于副分块对角阵 [[O, B], [C, O]]，其逆为 [[O, C⁻¹], [B⁻¹, O]]（注意 B⁻¹ 与 C⁻¹ 换了位置！）。此处 B=(2), C=(1)，故逆为 [[0, 1], [1/2, 0]]。',
    errorTag: 'edge-case',
  },
];

const SPEC_2_5: SectionModuleSpec = {
  sectionId: '2.5',
  chapterLabel: '第二章 · §5',
  title: '矩阵分块法',
  subtitle: '化大为小：分块乘法、转置与分块对角矩阵求逆',
  sourceNote: '同济第七版 第二章 §5（课件同步）',
  exercises: EX_2_5,
  quiz: QUIZ_2_5,
  slides: [
    {
      id: '2.5-intuition',
      stage: 'intuition',
      title: '一个 4×4 矩阵，什么时候能拆成小块来算？',
      kind: 'prose',
      paragraphs: [
        '当一个大矩阵里出现成片的 $0$ 或单位矩阵 $E$ 时，用横竖虚线把它切成几块，把每个子块当成一个“超级元素”做加减乘法，计算量会成倍下降。',
        '几何上，分块对角矩阵 $\\mathrm{diag}(A_1, A_2)$ 表示两个互不干扰的独立子空间各自做变换：对前几个坐标只施加 $A_1$，对后几个坐标只施加 $A_2$，因此求逆、求幂、算行列式都可以完全独立进行！',
      ],
      highlight: {
        title: '分块乘法的唯一铁律',
        body: '切分 $AB$ 时，左矩阵 $A$ 的列切法必须与右矩阵 $B$ 的行切法完全一致，确保相乘的子块维数匹配。',
      },
    },
    {
      id: '2.5-lab',
      stage: 'explore',
      title: '切换求逆、行列式与高次幂，观察分块对角阵的独立分解',
      kind: 'lab',
      labId: 'block-matrix',
    },
    {
      id: '2.5-transpose',
      stage: 'definition',
      kind: 'definition',
      title: '分块以后，转置要做哪两件事？',
      definitions: [
        {
          title: '先看整块，再看块里的数',
          body: '把下面的矩阵切成左右两块。转置后左块移到上面，右块移到下面。每一块内部也都要把行换成列。例如原来竖着的 3 和 6，现在横着排在最后一行。',
          math: '\\left(\\begin{array}{cc|c}1&2&3\\\\4&5&6\\end{array}\\right)^T=\\left(\\begin{array}{cc}1&4\\\\2&5\\\\\\hline 3&6\\end{array}\\right)',
        },
        {
          title: '用块的大小检查结果',
          body: '原来右边是 $2\\times1$ 的块，转置后就该占 $1\\times2$。如果只移动整块，行列数就对不上。一般的四块矩阵也遵守这个规则。',
          math: '\\begin{pmatrix}A&B\\\\C&D\\end{pmatrix}^T=\\begin{pmatrix}A^T&C^T\\\\B^T&D^T\\end{pmatrix}',
        },
        {
          title: '加法和数乘怎样处理？',
          body: '两个同型矩阵沿相同位置切开后，对应的块可以直接相加。数乘时，每一块都要乘同一个数。若切法不同，先把分界线对齐。',
        },
      ],
    },
    {
      id: '2.5-def',
      stage: 'definition',
      title: '分块矩阵核心公式',
      kind: 'definition',
      definitions: [
        {
          label: '核心公式 1',
          title: '分块三角阵的行列式',
          body: '若对角块 $A,D$ 都是方阵，且左下块全为零，那么行列式等于两个对角块的行列式相乘。原因是下方各行必须选右边的列才能得到非零项，留给上方各行的就只有左边的列。右上块全零时结论也成立。',
          math: '\\begin{vmatrix}A&B\\\\O&D\\end{vmatrix}=|A|\\,|D|',
        },
        {
          title: '分块对角阵与副分块对角阵求逆',
          body: '只要对角子块都可逆，整块就可逆。注意副分块对角阵求逆时，两个子块的逆矩阵要交换位置！',
          math: '\\begin{pmatrix} A & O \\\\ O & B \\end{pmatrix}^{-1} = \\begin{pmatrix} A^{-1} & O \\\\ O & B^{-1} \\end{pmatrix},\\qquad \\begin{pmatrix} O & A \\\\ B & O \\end{pmatrix}^{-1} = \\begin{pmatrix} O & B^{-1} \\\\ A^{-1} & O \\end{pmatrix}',
        },
        {
          label: '核心公式 2',
          title: '按列分块看线性方程组 Ax = b',
          body: '把 $A$ 按列分块为 $(\\alpha_1, \\alpha_2, \\dots, \\alpha_n)$，则 $Ax = x_1\\alpha_1 + x_2\\alpha_2 + \\dots + x_n\\alpha_n = b$。这一写法将直接打通第 4 章的向量组线性组合！',
        },
      ],
    },
    {
      id: '2.5-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '分块求逆时，两个逆块为什么要换位置？',
      proofTitle: '块行乘块列',
      steps: [
        {
          id: 'step-1',
          statement: '把原矩阵的两行块分别写成 (O,A) 与 (B,O)。要让左上角得到单位阵，逆矩阵的左下角必须放 A⁻¹。',
          reasonTitle: '块行乘块列',
          reasonDetail: '第一块行里只有 A 能贡献非零乘积。设 A、B 均为可逆方阵，零块的尺寸按相邻块确定。',
        },
        {
          id: 'step-2',
          statement: '同理，右下角要得到单位阵，右上角就要放 B⁻¹。',
          math: '\\begin{pmatrix}O&A\\\\B&O\\end{pmatrix}\\begin{pmatrix}O&B^{-1}\\\\A^{-1}&O\\end{pmatrix}=\\begin{pmatrix}E&O\\\\O&E\\end{pmatrix}',
          reasonTitle: '检查剩下两块',
          reasonDetail: '两个非对角块的每个乘积都含零块，所以结果恰好是单位阵。',
        },
      ],
    },
    {
      id: '2.5-ex1',
      stage: 'examples',
      title: '例题：用分块对角法快速求 4 阶矩阵的逆',
      kind: 'example',
      problem: {
        id: 'exam-2-5-1',
        tag: '期末高频',
        title: '求含副对角块的 4 阶矩阵逆矩阵',
        questionText: '将下方 4 阶矩阵分为 2×2 子块，求其逆矩阵 M⁻¹：',
        questionLatex: 'M = \\begin{pmatrix} 0 & 0 & 1 & 2 \\\\ 0 & 0 & 0 & 1 \\\\ 3 & 0 & 0 & 0 \\\\ 1 & 1 & 0 & 0 \\end{pmatrix}',
        hint: '写成副分块对角阵 [[O, A], [B, O]]，分别对 2×2 子块 A、B 用口诀求逆，再套用 [[O, B⁻¹], [A⁻¹, O]]。',
        solutionSteps: [
          {
            label: '识别两个 2×2 非零子块',
            latex: 'A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix},\\quad B = \\begin{pmatrix} 3 & 0 \\\\ 1 & 1 \\end{pmatrix}',
          },
          {
            label: '分别用二阶口诀求 A⁻¹ 与 B⁻¹',
            latex: 'A^{-1} = \\begin{pmatrix} 1 & -2 \\\\ 0 & 1 \\end{pmatrix},\\quad B^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & 0 \\\\ -1 & 3 \\end{pmatrix} = \\begin{pmatrix} \\frac{1}{3} & 0 \\\\ -\\frac{1}{3} & 1 \\end{pmatrix}',
          },
          {
            label: '注意位置互换：把 B⁻¹ 放右上角、A⁻¹ 放左下角',
            latex: 'M^{-1} = \\begin{pmatrix} O & B^{-1} \\\\ A^{-1} & O \\end{pmatrix} = \\begin{pmatrix} 0 & 0 & \\frac{1}{3} & 0 \\\\ 0 & 0 & -\\frac{1}{3} & 1 \\\\ 1 & -2 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            note: '现在用原矩阵左乘刚求出的逆矩阵。第一块行乘第一块列得到 AA⁻¹，第二块行乘第二块列得到 BB⁻¹。两个单位块都在主对角线上。',
          },
          {
            label: '验算乘积的四个块',
            latex: 'MM^{-1}=\\begin{pmatrix} AA^{-1} & O \\\\ O & BB^{-1} \\end{pmatrix}=\\begin{pmatrix} E_2 & O \\\\ O & E_2 \\end{pmatrix}=E_4',
          },
        ],
        pitfall: '把 A⁻¹ 和 B⁻¹ 放反位置是最常见的失分点——随手用矩阵乘法校验一下“左上块 = A·A⁻¹”立刻就能防错。',
      },
    },
    {
      id: '2.5-method',
      stage: 'methods',
      kind: 'methods',
      title: '分块相乘前怎样检查切法？',
      items: [
        {
          id: '2.5-guide',
          shortTitle: '检查尺寸',
          title: '分块相乘前怎样检查切法？',
          when: '大矩阵中出现整片零或重复的小矩阵。',
          steps: [
            { text: '标出左矩阵每一列块的宽度，依次对照右矩阵每一行块的高度。' },
            { text: '对齐后，用一块行乘一块列，把相应子矩阵的乘积相加。' },
            { text: '检查结果的块行高度来自左矩阵，块列宽度来自右矩阵。' },
          ],
          tip: '块本身也是矩阵。写乘积时保留原来的左右次序。',
        },
      ],
    },
    ...EX_2_5.map((q, idx) => ({
      id: `2.5-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '2.5-mastery',
      stage: 'mastery',
      title: '2.5 掌握检测',
      kind: 'mastery',
      questions: QUIZ_2_5,
    },
  ],
};

export const CH2_MODULES: SectionModuleSpec[] = [SPEC_2_1, SPEC_2_3, SPEC_2_4, SPEC_2_5];
