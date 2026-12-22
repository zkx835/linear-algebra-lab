import type { ExamProblemSpec, ExerciseQuestion, ProofStepItem } from '@/components/learning/InteractiveBuildingBlocks';

export const MODULE_3_2_PROOFS: {
  rrefPreservesRank: ProofStepItem[];
  rankInequalityExample: ProofStepItem[];
} = {
  rrefPreservesRank: [
    {
      id: 'rr-1',
      statement: '为什么只需证明“一次初等行变换不改变矩阵的秩”，即能说明化为行阶梯形后非零行数就是 R(A)？',
      math: 'A \\xrightarrow{r} B \\implies R(A) = R(B)',
      reasonTitle: '归纳传递性',
      reasonDetail: '只要单步初等变换保持秩不变，有限次变换后得到的行阶梯形矩阵与原矩阵必同秩；而行阶梯形矩阵非零行首非零元构成的非零子式阶数正好等于非零行数。',
    },
    {
      id: 'rr-2',
      statement: '先看对某一行乘非零数 k、交换两行，或某行加上另一行 k 倍时，A 中任一 t 阶子式在 B 中的变化。',
      math: '\\text{若 } A \\text{ 中所有 } t \\text{ 阶子式全为零，则 } B \\text{ 中所有 } t \\text{ 阶子式也全为零}',
      reasonTitle: '行列式线性性质',
      reasonDetail: '初等行变换后 B 的任意 t 阶子式要么等于 A 的某个 t 阶子式乘以常数，要么是 A 的两个 t 阶子式的线性组合（按性质 5 拆分）。因此全零性被完全保留！',
    },
    {
      id: 'rr-3',
      statement: '由于初等变换是可逆的（B 也能经一次初等变换变回 A），反向同样成立，故最高阶非零子式阶数必相等。',
      math: 'R(B) \\le R(A) \\; \\text{且} \\; R(A) \\le R(B) \\implies R(A) = R(B)',
      reasonTitle: '双向挟逼（互逆性）',
      reasonDetail: '这是线性代数证明不变性的典型技巧：证明单向 ≤，再由逆变换直接得到反向 ≤，从而必相等！',
    },
  ],
  rankInequalityExample: [
    {
      id: 'ri-1',
      statement: '求证：对任意 n 阶矩阵 A，必有 R(A + E) + R(A - E) ≥ n。',
      math: 'R(A + E) + R(A - E) \\ge n',
      reasonTitle: '考研高频证明母题',
      reasonDetail: '当看到两个矩阵秩的和大于等于 n 时，优先联想次加性不等式 R(X) + R(Y) ≥ R(X + Y)，凑出一个满秩阵（如 2E）！',
    },
    {
      id: 'ri-2',
      statement: '构造恒等式消去矩阵 A，凑出数量矩阵 2E。',
      math: '(A + E) + (E - A) = 2E',
      reasonTitle: '符号构造技巧',
      reasonDetail: '直接相加 (A+E)+(A-E)=2A 消不掉 A，需要把 A-E 取负变为 E-A，因为负号不改变矩阵的秩！',
    },
    {
      id: 'ri-3',
      statement: '应用 R(X + Y) ≤ R(X) + R(Y) 与 R(-M) = R(M)。',
      math: 'R(A+E) + R(A-E) = R(A+E) + R(E-A) \\ge R((A+E)+(E-A)) = R(2E) = n',
      reasonTitle: '满秩基准',
      reasonDetail: '2E 是 n 阶对角线上全为 2 的可逆方阵，其秩恒等于 n，不等式立即得证。',
    },
  ],
};

export interface RankPropertyItem {
  id: string;
  formula: string;
  title: string;
  intuition: string;
  examTip: string;
}

export const MODULE_3_2_PROPERTIES: RankPropertyItem[] = [
  {
    id: 'rp-1',
    formula: '0 \\le R(A_{m\\times n}) \\le \\min(m, n)',
    title: '维度上界',
    intuition: 'm 维空间里的 n 个向量，张成的空间维度既不可能超过向量个数 n，也不可能突破所在空间维数 m。',
    examTip: 'R(A)=0 当且仅当 A=O。',
  },
  {
    id: 'rp-2',
    formula: 'R(A^T) = R(A)',
    title: '转置不变（行秩=列秩）',
    intuition: '行子式与列子式一一转置对应相等，所以矩阵“行独立维数”和“列独立维数”永远相同。',
    examTip: '列满秩、行满秩转化证明题常对式子整体取转置。',
  },
  {
    id: 'rp-3',
    formula: 'R(PAQ) = R(A) \\quad (P, Q \\text{ 可逆})',
    title: '可逆矩阵不改变秩',
    intuition: '可逆矩阵只是对输出空间或输入空间做了无压缩的可逆“扭转/重编基”，不会丢失任何维度！',
    examTip: '等价标准形定理的直接推论，化简含可逆阵的秩表达式神技。',
  },
  {
    id: 'rp-4',
    formula: '\\max\\{R(A), R(B)\\} \\le R(A, B) \\le R(A) + R(B)',
    title: '拼块增广秩界',
    intuition: '把两批向量拼在一起，总张成维度至少不低于其中较大那批，至多是两者独立维度直接相加。',
    examTip: '特别地，加一列 b 时：R(A) ≤ R(A, b) ≤ R(A) + 1（方程组相容性核心！）。',
  },
  {
    id: 'rp-5',
    formula: 'R(A + B) \\le R(A) + R(B)',
    title: '矩阵加法的次可加性',
    intuition: '两个低维输出图像叠加后的像空间，包含于两者像空间的和空间中。',
    examTip: '证明 R(·) + R(·) ≥ n 类不等式（如 R(A+E)+R(A-E)≥n）的首选工具。',
  },
  {
    id: 'rp-6',
    formula: 'R(AB) \\le \\min\\{R(A), R(B)\\}',
    title: '越乘秩越小（维度只能萎缩或保持）',
    intuition: '信息流经两次线性变换 A(Bx)，如果第一关 B 已经把 3D 压成 2D 平面，后面 A 再神通广大也变不回 3D！',
    examTip: '若左侧矩阵 A 列满秩（R(A)=n），则 R(AB)=R(B)；若右侧矩阵 B 行满秩（R(B)=n），则 R(AB)=R(A)。注意位置不可颠倒！',
  },
  {
    id: 'rp-7',
    formula: 'A_{m\\times n} B_{n\\times l} = O \\implies R(A) + R(B) \\le n',
    title: '西尔维斯特乘积零化不等式',
    intuition: 'B 的输出空间全部落在被 A 压成零的“零空间（维度 n - R(A)）”里，所以 R(B) ≤ n - R(A)！',
    examTip: '见到 AB=O 或 A²=O（即 R(A)+R(A)≤n ⟹ R(A)≤n/2）立刻套用！',
  },
  {
    id: 'rp-8',
    formula: 'R(A^T A) = R(A) \\quad (A \\text{ 为实矩阵})',
    title: '格拉姆矩阵保秩定理（实矩阵）',
    intuition: '对实矩阵 A，Ax=0 与 AᵀAx=0 同解（左乘 xᵀ 得 ||Ax||²=0），两齐次方程组解空间同维，从而秩必相等！',
    examTip: '考研证明高频结论，证明实矩阵 A=O ⟺ AᵀA=O 同样基于此（复矩阵需改用共轭转置 AᴴA）。',
  },
];

export const MODULE_3_2_EXAM_PROBLEMS: ExamProblemSpec[] = [
  {
    id: 'exam-3-2-1',
    tag: '基础巩固',
    title: '化行阶梯形求矩阵的秩，并找出一个最高阶非零子式',
    questionText:
      '已知矩阵 A（含 3 行 5 列），先求 R(A)，再在原矩阵 A 中指明一个 3 阶或 2 阶最高阶非零子式。',
    questionLatex:
      'A = \\begin{pmatrix} 1 & 2 & 3 & -1 & 1 \\\\ 2 & 4 & 6 & -2 & 2 \\\\ 1 & 3 & 4 & 0 & 2 \\end{pmatrix}',
    hint: '切忌在 10 个 3 阶子式中盲目乱试！先只作初等行变换化为行阶梯形，直接看“首非零元所在列”对应原矩阵的列！',
    solutionSteps: [
      {
        label: '作初等行变换化为行阶梯形',
        latex:
          'A \\xrightarrow{\\substack{r_2 - 2r_1 \\\\ r_3 - r_1}} \\begin{pmatrix} 1 & 2 & 3 & -1 & 1 \\\\ 0 & 0 & 0 & 0 & 0 \\\\ 0 & 1 & 1 & 1 & 1 \\end{pmatrix} \\xrightarrow{r_2 \\leftrightarrow r_3} \\begin{pmatrix} 1 & 2 & 3 & -1 & 1 \\\\ 0 & 1 & 1 & 1 & 1 \\\\ 0 & 0 & 0 & 0 & 0 \\end{pmatrix}',
      },
      {
        label: '读取矩阵的秩并定位非零子式',
        note: '行阶梯形有 2 个非零行，故 R(A) = 2。两个非零行的首非零元分别位于第 1 列和第 2 列。',
      },
      {
        label: '取原矩阵 A 的第 1、2 列和第 1、3 行（因为第 2 行与第 1 行成比例）检验子式',
        latex:
          '\\begin{vmatrix} 1 & 2 \\\\ 1 & 3 \\end{vmatrix} = 1 \\neq 0',
        note: '这就是 A 的一个最高阶（2 阶）非零子式！',
      },
    ],
    pitfall:
      '如果只作了初等行变换，选取阶梯形首非零元对应的“列号”回到原矩阵一定线性无关，但对应的“行”需要小心可能被交换过（需挑选前几步中实际提供非零主元的原行）。',
    labPresetLabel: '在消元沙盒中演示此题',
  },
  {
    id: 'exam-3-2-2',
    tag: '期末高频',
    title: '已知矩阵降秩，反求未知参数的值',
    questionText: '设 3 阶矩阵 A 的秩为 2（即 R(A) = 2），求参数 t 的值。',
    questionLatex:
      'A = \\begin{pmatrix} 1 & -2 & 3t \\\\ -1 & 2t & -3 \\\\ t & -2 & 3 \\end{pmatrix}',
    hint: '由于 A 是 3 阶方阵，R(A) = 2 < 3 意味着 |A| = 0（降秩），且至少存在一个 2 阶非零子式（注意不能掉进“秩变成 1”的坑！）。',
    solutionSteps: [
      {
        label: '先利用方阵降秩条件 |A| = 0 列出方程',
        latex:
          '|A| = \\begin{vmatrix} 1 & -2 & 3t \\\\ -1 & 2t & -3 \\\\ t & -2 & 3 \\end{vmatrix} = -6t^3 + 18t - 12 = -6(t - 1)^2(t + 2) = 0',
      },
      {
        label: '求出候选解并逐一代回检验 R(A) 是否恰好等于 2！',
        note: '候选解为 t = 1 或 t = -2。当 t = 1 时，三行分别为 (1,-2,3), (-1,2,-3), (1,-2,3)，彼此成比例，R(A) = 1 ≠ 2（必须舍去！）。当 t = -2 时，左上角 2 阶子式 |1 -2; -1 -4| = -6 ≠ 0，R(A) = 2。故 t = -2。',
      },
    ],
    pitfall:
      '经典陷阱！方阵 |A| = 0 只能保证 R(A) ≤ n - 1，绝不能保证 R(A) = n - 1！题目明确给出 R(A) = 2 时，解出参数后必须代回剔除使 R(A) ≤ 1 的增根（本例中 t = 1）。可在「秩维度探测仪」中输入 t = 1 与 t = -2 对应的矩阵亲眼对比。',
  },
  {
    id: 'exam-3-2-3',
    tag: '考研真题风格',
    title: '列满秩矩阵的乘法消去律与秩等式',
    questionText:
      '设 A 为 m×n 矩阵，B 为 n×l 矩阵，满足 AB = C，且已知 R(A) = n（列满秩）。试证明：R(B) = R(C)。',
    questionLatex: 'A_{m\\times n} B_{n\\times l} = C, \\quad R(A) = n \\implies R(B) = R(C)',
    hint: '因为 R(A) = n，A 的行最简形只有前 n 行是 Eₙ，下面全是零行！用可逆矩阵 P 左乘把 A 变成这个分块形式。',
    solutionSteps: [
      {
        label: '写出列满秩矩阵 A 的行最简形（当 m = n 时下方零块为空，即 PA = Eₙ）',
        latex:
          '\\text{存在 } m \\text{ 阶可逆阵 } P, \\text{ 使得 } PA = \\begin{pmatrix} E_n \\\\ O_{(m-n)\\times n} \\end{pmatrix}',
      },
      {
        label: '用 P 左乘等式 AB = C（利用可逆方阵左乘不改变秩）',
        latex:
          'R(C) = R(PC) = R(PAB) = R\\begin{pmatrix} B \\\\ O \\end{pmatrix} = R(B)',
      },
    ],
    pitfall:
      '注意两点：① 不要把长方阵的“列满秩”与方阵的“可逆”混为一谈（m > n 时 A 不可逆但仍满足 R(A)=n）；② 此结论仅限列满秩矩阵在乘积左侧左乘！若列满秩矩阵放在右侧，一般不能消去（右侧消去需要行满秩）。',
  },
  {
    id: 'exam-3-2-4',
    tag: '期末高频',
    title: '为什么多出来的这一列，能告诉我们方程无解？',
    questionText:
      '把线性方程组写成增广矩阵 B = (A | b)——竖线左边是 3 个未知数的系数矩阵 A，右边是等号右侧的常数列 b。对整张增广矩阵做一轮初等行消元，同时读出系数矩阵的秩 R(A) 与增广矩阵的秩 R(A | b)，并判断方程组 Ax = b 是否有解。',
    questionLatex:
      'B = (A \\mid b) = \\left(\\begin{array}{ccc|c} 1 & -1 & 2 & 1 \\\\ 2 & -1 & 3 & 3 \\\\ 1 & 0 & 1 & 5 \\end{array}\\right)',
    hint: '把竖线左右看成同一个方程组的系数与常数：每一步行变换都同时作用在整行上，先把第 1 列主元下方的 2 和 1 消成 0，再消去第 2 列主元下方的 1，最后直接读最后一行。',
    solutionSteps: [
      {
        label: '对整张增广矩阵做一轮初等行消元（共 3 步：r₂−2r₁，r₃−r₁，再 r₃−r₂）',
        latex:
          '\\left(\\begin{array}{ccc|c} 1 & -1 & 2 & 1 \\\\ 2 & -1 & 3 & 3 \\\\ 1 & 0 & 1 & 5 \\end{array}\\right) \\xrightarrow{\\substack{r_2 - 2r_1 \\\\ r_3 - r_1}} \\left(\\begin{array}{ccc|c} 1 & -1 & 2 & 1 \\\\ 0 & 1 & -1 & 1 \\\\ 0 & 1 & -1 & 4 \\end{array}\\right) \\xrightarrow{r_3 - r_2} \\left(\\begin{array}{ccc|c} 1 & -1 & 2 & 1 \\\\ 0 & 1 & -1 & 1 \\\\ 0 & 0 & 0 & 3 \\end{array}\\right)',
        note: '先用第 1 行把第 2、3 行的首元消成 0（第 2 行减 2 倍第 1 行，第 3 行减 1 倍第 1 行），再用新的第 2 行消去第 3 行的第 2 个数，共 3 步化为行阶梯形。',
      },
      {
        label: '先读最后一行 (0, 0, 0 | 3)，直接看出矛盾',
        note: '竖线左边三个 0 是三个未知数的系数，右边的 3 是常数，所以这一行说的是 0x₁ + 0x₂ + 0x₃ = 3。无论给三个未知数取什么值，左边始终是 0，这个方程不可能成立。因此原方程组无解。',
      },
      {
        label: '再看两个秩：为什么相差的那 1 行就是矛盾本身',
        note: '遮住竖线右边，左边的阶梯形矩阵有两行非零，所以系数矩阵的秩 R(A) = 2。把右边一列露出来，原先的零行变成了 (0, 0, 0 | 3)，整张表有三行非零，所以增广矩阵的秩 R(A | b) = 3。两个秩相差的这一行，正好就是刚才发现的矛盾。',
      },
    ],
    pitfall:
      '对增广矩阵 (A | b) 消元时，只能作初等行变换（相当于方程之间做加减或交换顺序），绝不能作初等列变换把常数列 b 混进系数矩阵 A 的列中。',
    labPresetLabel: '在消元沙盒中演示此增广矩阵',
  },
];

export const MODULE_3_2_EXERCISES: ExerciseQuestion[] = [
  {
    id: 'ex-3-2-1',
    sectionId: '3.2',
    type: 'scalar',
    title: '手算长方形矩阵的秩',
    prompt: '对下面 3×4 矩阵做初等行变换化为行阶梯形，求 R(A)：',
    promptLatex:
      'A = \\begin{pmatrix} 1 & 2 & -1 & 1 \\\\ 2 & 4 & -2 & 2 \\\\ 1 & 3 & 0 & 2 \\end{pmatrix}',
    expected: 2,
    placeholder: '输入整数',
    errorTag: 'calculation',
    explanation: 'r₂ - 2r₁ 后第二行全零；r₃ - r₁ 得 (0, 1, 1, 1)，共有 2 个非零行，故 R(A) = 2。',
  },
  {
    id: 'ex-3-2-2',
    sectionId: '3.2',
    type: 'choice',
    title: '降秩反求参数的增根筛选',
    prompt:
      '已知 3 阶矩阵 A = [[1, a, a], [a, 1, a], [a, a, 1]] 的秩 R(A) = 2，则参数 a 的值为（ ）。',
    options: [
      { id: 'a', text: 'a = 1 或 a = -1/2' },
      { id: 'b', text: '仅 a = 1' },
      { id: 'c', text: '仅 a = -1/2' },
      { id: 'd', text: 'a = 0' },
    ],
    correctId: 'c',
    errorTag: 'edge-case',
    explanation:
      '行和相等全加第一列得 |A| = (1 + 2a)(1 - a)² = 0 ⟹ a = 1 或 a = -1/2。但 a = 1 时三行全为 (1, 1, 1)，R(A) = 1 ≠ 2！必须舍去 a = 1，故仅 a = -1/2。',
  },
  {
    id: 'ex-3-2-3',
    sectionId: '3.2',
    type: 'subspace-vectors',
    title: '非唯一解实战：挑选矩阵列向量组的一个极大线性无关组',
    prompt:
      '设 A 的 4 个列向量依次为 α₁=(1,0,1)ᵀ, α₂=(0,1,1)ᵀ, α₃=(2,0,2)ᵀ, α₄=(1,1,2)ᵀ。已知 R(A)=2，请从 A 中挑出 2 个列向量组成一个极大线性无关组（系统自动验证任意合法组合！）：',
    mode: 'maximal-independent',
    matrixData: [
      [1, 0, 1],
      [0, 1, 1],
      [2, 0, 2],
      [1, 1, 2],
    ],
    vectorCount: 2,
    vectorDim: 3,
    errorTag: 'concept',
    explanation:
      '极大线性无关组不唯一！例如 (α₁, α₂)、(α₁, α₄)、(α₂, α₃)、(α₃, α₄) 均合法有效；唯一不能选的是线性相关的 (α₁, α₃)。',
  },
  {
    id: 'ex-3-2-4',
    sectionId: '3.2',
    type: 'choice',
    title: '秩的不等式综合应用',
    prompt: '设 A 是 4×3 矩阵且 R(A) = 2，B 是 3 阶方阵满足 AB = O，则 R(B) 的最大可能值是（ ）。',
    options: [
      { id: 'a', text: '0' },
      { id: 'b', text: '1' },
      { id: 'c', text: '2' },
      { id: 'd', text: '3' },
    ],
    correctId: 'b',
    errorTag: 'logic',
    explanation: '由 AB = O 得 R(A) + R(B) ≤ n = 3。已知 R(A) = 2，故 R(B) ≤ 3 - 2 = 1，最大取 1。',
  },
  {
    id: 'ex-3-2-5',
    sectionId: '3.2',
    type: 'augmented-rank',
    title: '增广矩阵 (A|b) 同时求秩与解的判定',
    prompt:
      '对下面的增广矩阵 B = (A | b) 作初等行变换，同时求出 R(A) 与 R(A | b)，并判断线性方程组 Ax = b 是否有解：',
    promptLatex:
      'B = (A \\mid b) = \\left(\\begin{array}{ccc|c} 1 & 2 & -1 & 2 \\\\ 2 & 5 & 1 & 7 \\\\ 1 & 1 & -4 & -1 \\end{array}\\right)',
    expectedRankA: 2,
    expectedRankAug: 2,
    expectedSolvable: true,
    errorTag: 'concept',
    explanation:
      '作 r₂ - 2r₁ 得 (0, 1, 3 | 3)，r₃ - r₁ 得 (0, -1, -3 | -3)，再作 r₃ + r₂ 得全零行 (0, 0, 0 | 0)。行阶梯形左半部分 Ã 有 2 个非零行、整体 B̃ 也有 2 个非零行，故 R(A) = R(A|b) = 2。没有出现 0 = c (c≠0) 的矛盾行，因此方程组 Ax = b 有解（且因 2 < 3，有无穷多解）。',
  },
];

export const MODULE_3_2_QUIZ: ExerciseQuestion[] = [
  {
    id: 'quiz-3-2-1',
    sectionId: '3.2',
    type: 'scalar',
    title: '左上角子式为 0 的矩阵求秩',
    prompt: '求下面 4×4 矩阵的秩 R(A)：',
    promptLatex:
      'A = \\begin{pmatrix} 0 & 0 & 1 & 2 \\\\ 0 & 0 & 2 & 4 \\\\ 1 & 3 & 0 & 1 \\\\ 2 & 6 & 1 & 4 \\end{pmatrix}',
    expected: 2,
    placeholder: '输入整数',
    errorTag: 'calculation',
    explanation: '第 2 行 = 2×第 1 行；第 4 行 = 2×第 3 行 + 第 1 行；第 1、3 行线性无关，故 R(A) = 2。',
  },
  {
    id: 'quiz-3-2-2',
    sectionId: '3.2',
    type: 'choice',
    title: '输出空间维度直觉判断',
    prompt: '某 3×3 矩阵把三维空间中所有点都投影到平面 x + y + z = 0 上（且覆盖整张平面），则该矩阵的秩和行列式分别是（ ）。',
    options: [
      { id: 'a', text: 'R(A) = 3, |A| ≠ 0' },
      { id: 'b', text: 'R(A) = 2, |A| = 0' },
      { id: 'c', text: 'R(A) = 1, |A| = 0' },
      { id: 'd', text: 'R(A) = 2, |A| ≠ 0' },
    ],
    correctId: 'b',
    errorTag: 'concept',
    explanation: '像空间是二维平面，因此秩等于输出维度 2；三维被压成二维体积为 0，故 |A| = 0。',
  },
  {
    id: 'quiz-3-2-3',
    sectionId: '3.2',
    type: 'choice',
    title: '伴随矩阵 A* 的秩（考研核心分段结论）',
    prompt: '设 A 为 n 阶方阵（n ≥ 3），且 R(A) = n - 1，则其伴随矩阵的秩 R(A*) 等于（ ）。',
    options: [
      { id: 'a', text: '0' },
      { id: 'b', text: '1' },
      { id: 'c', text: 'n - 1' },
      { id: 'd', text: 'n' },
    ],
    correctId: 'b',
    errorTag: 'logic',
    explanation:
      '当 R(A) = n - 1 时，|A| = 0 但存在 (n-1) 阶非零余子式，故 A* ≠ O 从而 R(A*) ≥ 1；又 AA* = |A|E = O ⟹ R(A) + R(A*) ≤ n ⟹ R(A*) ≤ 1，两头挟逼必有 R(A*) = 1。',
  },
  {
    id: 'quiz-3-2-4',
    sectionId: '3.2',
    type: 'scalar',
    title: '含初等矩阵乘积的秩',
    prompt: '已知 3×4 矩阵 A 的秩 R(A) = 2，P 为 3 阶可逆矩阵，Q 为 4 阶初等矩阵，求 R(PAQ) = ？',
    expected: 2,
    placeholder: '输入整数',
    errorTag: 'concept',
    explanation: '初等矩阵必可逆，可逆矩阵左乘或右乘均不改变矩阵的秩，故 R(PAQ) = R(A) = 2。',
  },
];

export const CORE_TASK_3_2 = {
  id: 'core-3-2',
  sectionId: '3.2',
  title: '核心实操任务：初等行消元求秩并选出最高阶非零子式',
  matrix: [
    ['1', '2', '-1', '3'],
    ['2', '4', '-2', '6'],
    ['1', '2', '1', '5'],
  ],
  expectedRank: 2,
};
