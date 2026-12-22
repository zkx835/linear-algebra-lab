import type { ExamProblemSpec, ExerciseQuestion, ProofStepItem } from '@/components/learning/InteractiveBuildingBlocks';

export const MODULE_2_2_PROOFS: {
  transposeProduct: ProofStepItem[];
  adjugateIdentity: ProofStepItem[];
} = {
  transposeProduct: [
    {
      id: 'tp-1',
      statement: '设 A 为 m×s 矩阵，B 为 s×n 矩阵，先确认乘积与转置的维度是否匹配。',
      math: '(AB)^T \\text{ 与 } B^T A^T \\text{ 均为 } n \\times m \\text{ 矩阵}',
      reasonTitle: '同型检验',
      reasonDetail: 'AB 是 m×n 矩阵，转置后为 n×m；B^T 是 n×s，A^T 是 s×m，相乘后恰好也是 n×m。',
    },
    {
      id: 'tp-2',
      statement: '考察左边矩阵 (AB)^T 的第 (i, j) 元，它等于 AB 的第 (j, i) 元。',
      math: '\\big((AB)^T\\big)_{ij} = (AB)_{ji} = \\sum_{k=1}^{s} a_{jk} b_{ki}',
      reasonTitle: '转置与乘法定义',
      reasonDetail: '矩阵转置把行号和列号对调；(AB)_{ji} 是 A 的第 j 行与 B 的第 i 列做内积。',
    },
    {
      id: 'tp-3',
      statement: '考察右边矩阵 B^T A^T 的第 (i, j) 元，改写为 B^T 的第 i 行与 A^T 的第 j 列内积。',
      math: '(B^T A^T)_{ij} = \\sum_{k=1}^{s} (B^T)_{ik} (A^T)_{kj} = \\sum_{k=1}^{s} b_{ki} a_{jk} = \\sum_{k=1}^{s} a_{jk} b_{ki}',
      reasonTitle: '实数乘法可交换',
      reasonDetail: '矩阵元素是普通实数，实数乘法满足 b_{ki} a_{jk} = a_{jk} b_{ki}。左右两式逐元相等，故 (AB)^T = B^T A^T。',
    },
  ],
  adjugateIdentity: [
    {
      id: 'adj-1',
      statement: '写出伴随矩阵 A* 的定义：将行列式 |A| 各元素的代数余子式 A_{ij} 按“转置位置”排列。',
      math: '(A^*)_{kj} = A_{jk} \\quad (\\text{注意下标 } j, k \\text{ 互换！})',
      reasonTitle: '伴随矩阵定义易错点',
      reasonDetail: '第 j 行第 k 列元素 a_{jk} 的代数余子式 A_{jk} 必须放在 A* 的第 k 行第 j 列，千万不要忘记转置。',
    },
    {
      id: 'adj-2',
      statement: '计算乘积 AA* 的第 (i, j) 元：用 A 的第 i 行乘以 A* 的第 j 列。',
      math: '(AA^*)_{ij} = \\sum_{k=1}^{n} a_{ik} (A^*)_{kj} = \\sum_{k=1}^{n} a_{ik} A_{jk}',
      reasonTitle: '矩阵乘法定义',
      reasonDetail: '代入伴随矩阵位置关系 (A^*)_{kj} = A_{jk}。',
    },
    {
      id: 'adj-3',
      statement: '利用行列式按行展开定理及其异行推论合并结果。',
      math: '\\sum_{k=1}^{n} a_{ik} A_{jk} = \\begin{cases} |A|, & i = j \\\\ 0, & i \\ne j \\end{cases} \\implies AA^* = |A|E',
      reasonTitle: '第一章 §5 展开定理推论',
      reasonDetail: '同行元素与代数余子式乘积和等于 |A|，异行元素与另一行代数余子式乘积和恒等于 0，正好凑成对角元全为 |A| 的数量阵 |A|E。',
    },
  ],
};

export const MODULE_2_2_EXAM_PROBLEMS: ExamProblemSpec[] = [
  {
    id: 'exam-2-2-1',
    tag: '基础巩固',
    title: '矩阵乘法的“非典型”反例构造（概念辨析必考）',
    questionText:
      '已知非零矩阵 A，能否构造两个不相等的非零矩阵 B ≠ C，使得 AB = AC？这说明了什么？',
    questionLatex:
      'A = \\begin{pmatrix} 1 & 1 \\\\ -1 & -1 \\end{pmatrix},\\quad B = \\begin{pmatrix} 1 & -2 \\\\ -1 & 2 \\end{pmatrix},\\quad C = \\begin{pmatrix} 2 & 3 \\\\ -2 & -3 \\end{pmatrix}',
    hint: '让 B 和 C 的列向量都落在能被 A 压缩成零向量的方向上（即让 AB = O 且 AC = O）。',
    solutionSteps: [
      {
        label: '分别计算 AB 与 AC',
        latex:
          'AB = \\begin{pmatrix} 1-1 & -2+2 \\\\ -1+1 & 2-2 \\end{pmatrix} = O, \\qquad AC = \\begin{pmatrix} 2-2 & 3-3 \\\\ -2+2 & -3+3 \\end{pmatrix} = O',
      },
      {
        label: '对比结论',
        note: '虽然 A ≠ O 且 AB = AC，但 B ≠ C！这证明矩阵乘法不满足消去律，也不能由 AB = O 推出 A = O 或 B = O。',
      },
    ],
    pitfall:
      '考研概念选择题最常考陷阱：看到 AB = AC 就直接约去 A 得 B = C。只有当 A 可逆（或列满秩）时才能左消去！',
    labPresetLabel: '在点积联动仪中观察零因子',
  },
  {
    id: 'exam-2-2-2',
    tag: '期末高频',
    title: '秩 1 矩阵的任意高次幂 Aⁿ 计算（αβᵀ 拆解法）',
    questionText: '设矩阵 A 如下，求 Aⁿ（n 为正整数）。',
    questionLatex:
      'A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ -1 & -2 & -3 \\end{pmatrix}',
    hint: '观察发现每行成比例，可把 A 拆成一个列向量 α 乘以一个行向量 βᵀ：A = αβᵀ，再利用乘法结合律！',
    solutionSteps: [
      {
        label: '将矩阵拆分为列向量与行向量的外积',
        latex:
          'A = \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix} \\begin{pmatrix} 1 & 2 & 3 \\end{pmatrix} = \\alpha \\beta^T',
      },
      {
        label: '利用矩阵乘法结合律，先算中间的标量 βᵀα',
        latex:
          '\\beta^T \\alpha = \\begin{pmatrix} 1 & 2 & 3 \\end{pmatrix} \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix} = 1 + 4 - 3 = 2',
      },
      {
        label: '展开 Aⁿ 并合并标量因子',
        latex:
          'A^n = (\\alpha \\beta^T)^n = \\alpha (\\beta^T \\alpha)^{n-1} \\beta^T = 2^{n-1} \\alpha \\beta^T = 2^{n-1} A',
      },
    ],
    pitfall:
      '注意结果指数是 2^{n-1} 而不是 2ⁿ！当 n=1 时必须验证 2^{1-1} A = A 成立。不要盲目硬算 A²、A³ 再猜规律，结合律一步到位。',
  },
  {
    id: 'exam-2-2-3',
    tag: '考研真题风格',
    title: '方阵行列式与伴随矩阵 A* 综合计算（|kA| 与 |A*| 公式链）',
    questionText:
      '设 A 为 3 阶方阵且 |A| = 2，求 |3A| 与 |(2A)*| 的值。',
    questionLatex: '|A| = 2 \\;(n=3),\\quad \\text{求 } |3A| \\text{ 与 } |(2A)^*|',
    hint: '牢记数乘提公因子规律：行列式每行都提一个 k，共 n 行故 |kA| = kⁿ|A|；由 AA* = |A|E 两边取行列式推导 |A*|。',
    solutionSteps: [
      {
        label: '计算 |3A|（易错点：不是 3|A|）',
        latex: '|3A| = 3^3 |A| = 27 \\times 2 = 54',
      },
      {
        label: '推导并使用伴随矩阵行列式公式 |M*| = |M|^{n-1}',
        latex:
          'M M^* = |M|E \\implies |M||M^*| = ||M|E| = |M|^n \\xrightarrow{|M|\\ne 0} |M^*| = |M|^{n-1}',
      },
      {
        label: '令 M = 2A，代入公式计算 |(2A)*|',
        latex:
          '|2A| = 2^3 |A| = 8 \\times 2 = 16, \\quad |(2A)^*| = |2A|^{3-1} = 16^2 = 256',
        note: '另一种算法：(2A)* = 2^{n-1}A* = 4A*，故 |(2A)*| = 4³|A*| = 64 × |A|² = 64 × 4 = 256，结果一致。',
      },
    ],
    pitfall:
      '两大高频失分点：① 把 |kA| 错写成 k|A|（漏掉 n 次方）；② 混淆 (kA)* = k^{n-1} A* 与 |(kA)*| = (kⁿ|A|)^{n-1} 的幂次。',
  },
];

export const MODULE_2_2_EXERCISES: ExerciseQuestion[] = [
  {
    id: 'ex-2-2-1',
    sectionId: '2.2',
    type: 'choice',
    title: '矩阵乘法反常性质辨析',
    prompt: '设 A, B, C 均为 n 阶方阵（n ≥ 2），下列命题中一定成立的是（ ）。',
    options: [
      { id: 'a', text: '若 AB = O，则 A = O 或 B = O' },
      { id: 'b', text: '若 AB = AC 且 A ≠ O，则 B = C' },
      { id: 'c', text: '(A + B)² = A² + 2AB + B²' },
      { id: 'd', text: '若 A 和 B 均为对称矩阵，则 AB + BA 必为对称矩阵' },
    ],
    correctId: 'd',
    errorTag: 'concept',
    explanation:
      '(AB + BA)ᵀ = (AB)ᵀ + (BA)ᵀ = BᵀAᵀ + AᵀBᵀ = BA + AB = AB + BA，故必对称！A、B 忽略了零因子与无消去律，C 需要 AB = BA 可交换才成立。',
  },
  {
    id: 'ex-2-2-2',
    sectionId: '2.2',
    type: 'matrix',
    title: '精确分数矩阵乘法计算',
    prompt: '计算以下两个 2×2 矩阵的乘积 AB（支持输入分数，如 -4/3）：',
    promptLatex:
      'A = \\begin{pmatrix} 1/3 & 2/3 \\\\ -1/2 & 3 \\end{pmatrix}, \\quad B = \\begin{pmatrix} 3 & -6 \\\\ 3/2 & 1 \\end{pmatrix}',
    expected: [
      ['2', '-4/3'],
      ['3', '6'],
    ],
    errorTag: 'calculation',
    explanation:
      'c₁₁ = (1/3)·3 + (2/3)·(3/2) = 1 + 1 = 2；c₁₂ = (1/3)·(-6) + (2/3)·1 = -2 + 2/3 = -4/3；c₂₁ = (-1/2)·3 + 3·(3/2) = -3/2 + 9/2 = 3；c₂₂ = (-1/2)·(-6) + 3·1 = 3 + 3 = 6。',
  },
  {
    id: 'ex-2-2-3',
    sectionId: '2.2',
    type: 'scalar',
    title: '方阵数乘与伴随矩阵行列式计算',
    prompt: '设 3 阶方阵 A 满足 |A| = -2，求 |2A*| 的值：',
    promptLatex: '\\text{已知 } A \\text{ 为 3 阶方阵且 } |A| = -2,\\quad \\text{求 } |2A^*| = \\; ?',
    expected: 32,
    placeholder: '输入整数',
    errorTag: 'edge-case',
    explanation:
      '注意先提数乘因子 2：因为 A* 是 3 阶方阵，所以 |2A*| = 2³|A*| = 8 · |A|³⁻¹ = 8 × (-2)² = 8 × 4 = 32。常见错误是写成 2 × (-2)² = 8！',
  },
  {
    id: 'ex-2-2-4',
    sectionId: '2.2',
    type: 'matrix',
    title: '利用定义手算 2 阶伴随矩阵',
    prompt: '写出矩阵 A 的伴随矩阵 A*（牢记“二阶伴随口诀：主对角换位，副对角变号”）：',
    promptLatex: 'A = \\begin{pmatrix} 3 & -5 \\\\ 1 & 2 \\end{pmatrix}',
    expected: [
      ['2', '5'],
      ['-1', '3'],
    ],
    errorTag: 'concept',
    explanation:
      'A₁₁ = 2, A₁₂ = -1, A₂₁ = 5, A₂₂ = 3；伴随矩阵需要转置：A* 第一行放 A₁₁, A₂₁ 即 (2, 5)，第二行放 A₁₂, A₂₂ 即 (-1, 3)。可验算 AA* = 11E = |A|E。',
  },
];

export const MODULE_2_2_QUIZ: ExerciseQuestion[] = [
  {
    id: 'quiz-2-2-1',
    sectionId: '2.2',
    type: 'choice',
    title: '几何复合顺序理解',
    prompt: '平面向量 x 先经过矩阵 B 变换，再经过矩阵 A 变换，最终结果向量对应的总变换矩阵是（ ）。',
    options: [
      { id: 'a', text: 'BA' },
      { id: 'b', text: 'AB' },
      { id: 'c', text: 'A + B' },
      { id: 'd', text: 'AᵀB' },
    ],
    correctId: 'b',
    errorTag: 'concept',
    explanation: '向量在右侧，作用顺序是从右往左：先算 Bx，再算 A(Bx) = (AB)x。',
  },
  {
    id: 'quiz-2-2-2',
    sectionId: '2.2',
    type: 'scalar',
    title: '秩 1 矩阵的幂次计算',
    prompt: '设 α = (1, -1, 2)ᵀ, β = (2, 1, 1)ᵀ，记 A = αβᵀ，求 A⁴ 中第 (1, 1) 位置的元素值：',
    promptLatex: 'A = \\alpha \\beta^T,\\quad (A^4)_{11} = \\; ?',
    expected: 54,
    placeholder: '输入整数',
    errorTag: 'calculation',
    explanation:
      '先算 βᵀα = 1×2 + (-1)×1 + 2×1 = 3。故 A⁴ = (βᵀα)³ A = 27 A。而 A₁₁ = α₁β₁ = 1×2 = 2，所以 (A⁴)₁₁ = 27 × 2 = 54。',
  },
  {
    id: 'quiz-2-2-3',
    sectionId: '2.2',
    type: 'choice',
    title: '转置与对称矩阵判断',
    prompt: '设 A 为任意 m×n 矩阵，则关于矩阵 AᵀA 与 AAᵀ 的说法正确的是（ ）。',
    options: [
      { id: 'a', text: '两者同阶但不一定对称' },
      { id: 'b', text: '两者同阶且都对称' },
      { id: 'c', text: '只有当 m = n 时它们才是对称阵' },
      { id: 'd', text: '它们一般不同阶，但各自必为对称方阵' },
    ],
    correctId: 'd',
    errorTag: 'concept',
    explanation:
      'AᵀA 是 n×n 方阵，AAᵀ 是 m×m 方阵（一般不同阶），且 (AᵀA)ᵀ = Aᵀ(Aᵀ)ᵀ = AᵀA，故各自恒为对称阵。',
  },
  {
    id: 'quiz-2-2-4',
    sectionId: '2.2',
    type: 'scalar',
    title: '行列式乘积与数乘综合',
    prompt: '设 A, B 均为 4 阶方阵，|A| = 3, |B| = -1/2，求 |2ABᵀ| 的值：',
    promptLatex: '|2AB^T| = \\; ?',
    expected: -24,
    placeholder: '输入整数或分数',
    errorTag: 'edge-case',
    explanation: '|2ABᵀ| = 2⁴ |A| |Bᵀ| = 16 × 3 × (-1/2) = -24。',
  },
];

export const CORE_TASK_2_2 = {
  id: 'core-2-2',
  sectionId: '2.2',
  title: '核心实操任务：完整计算矩阵乘积并说明元素来源',
  A: [
    ['2', '-1', '3'],
    ['1/2', '2', '-2'],
  ],
  B: [
    ['1', '-2'],
    ['3', '2'],
    ['-1', '1/3'],
  ],
  expectedC: [
    ['-4', '-5'],
    ['17/2', '7/3'],
  ],
  targetRow: 1, // 0-indexed -> 第 2 行 (c_{21})
  targetCol: 0, // 0-indexed -> 第 1 列 (c_{21})
  promptLatex:
    'A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 1/2 & 2 & -2 \\end{pmatrix}, \\quad B = \\begin{pmatrix} 1 & -2 \\\\ 3 & 2 \\\\ -1 & 1/3 \\end{pmatrix}',
};
