import type { ExerciseQuestion } from '@/components/learning/InteractiveBuildingBlocks';
import type { SectionModuleSpec } from '@/data/sectionTypes';

/* ========================================================================== */
/* 5.1 向量的内积、长度及正交性                                                  */
/* ========================================================================== */
const EX_5_1: ExerciseQuestion[] = [
  {
    id: 'ex-5-1-angle',
    sectionId: '5.1',
    type: 'scalar',
    title: '由内积算夹角的余弦',
    prompt: '已知 u=(3,4)ᵀ，v=(0,2)ᵀ。求两向量夹角的余弦值，可以填写分数。',
    expected: '4/5',
    explanation: '内积为 3×0+4×2=8。两向量长度分别是 5 和 2，所以余弦为 8/(5×2)=4/5。结果为正，说明夹角是锐角。',
  },
  {
    id: 'ex-5-1-1',
    sectionId: '5.1',
    type: 'scalar',
    title: '利用正交条件求未知分量',
    prompt: '已知向量 α = (1, −2, 3)ᵀ 与 β = (2, k, 2)ᵀ 正交（即内积 [α, β] = 0），求实数 k 的值：',
    expected: 4,
    explanation: '[α, β] = 1×2 + (−2)×k + 3×2 = 8 − 2k = 0，解得 k = 4。',
    errorTag: 'calculation',
  },
  {
    id: 'ex-5-1-2',
    sectionId: '5.1',
    type: 'matrix',
    title: '施密特正交化核心第一步：减去投影',
    prompt: '已知 a₁ = (1, 1, 0)ᵀ, a₂ = (2, 0, 1)ᵀ。令 b₁ = a₁，用施密特公式 b₂ = a₂ − ([a₂, b₁]/[b₁, b₁])b₁ 求出与 b₁ 正交的列向量 b₂（3×1 矩阵）：',
    expected: [[1], [-1], [1]],
    explanation: '[a₂, b₁] = 2×1 + 0×1 + 1×0 = 2，[b₁, b₁] = 1+1+0 = 2，故 b₂ = (2,0,1)ᵀ − (2/2)(1,1,0)ᵀ = (1, −1, 1)ᵀ。验算 [b₁, b₂] = 1−1+0 = 0！',
    errorTag: 'calculation',
  },
];

const QUIZ_5_1: ExerciseQuestion[] = [
  {
    id: 'quiz-5-1-1',
    sectionId: '5.1',
    type: 'choice',
    title: '正交矩阵的等价特征与行列式',
    prompt: '关于 n 阶正交矩阵 A（满足 AᵀA = E），下列结论中哪一个是错误的？',
    options: [
      { id: 'a', text: 'A⁻¹ = Aᵀ' },
      { id: 'b', text: '|A| 只能等于 1' },
      { id: 'c', text: 'A 的各列构成 ℝⁿ 的一组标准正交基' },
      { id: 'd', text: '若 x 经正交变换 y = Ax，则向量长度保持不变（‖Ax‖ = ‖x‖）' },
    ],
    correctId: 'b',
    explanation: '由 |AᵀA| = |A|² = 1 得 |A| = ±1。例如把平面上每个点的横坐标改成相反数，得到的正交矩阵 diag(−1,1) 的行列式就等于 −1。',
    errorTag: 'edge-case',
  },
  {
    id: 'quiz-5-1-2',
    sectionId: '5.1',
    type: 'scalar',
    title: '求正交向量组的内积',
    prompt: '求向量 α = (1, 2, −1, 3)ᵀ 与 β = (2, −1, 4, 1)ᵀ 的内积 [α, β]：',
    expected: -1,
    explanation: '[α, β] = 1×2 + 2×(−1) + (−1)×4 + 3×1 = 2 − 2 − 4 + 3 = −1。',
    errorTag: 'calculation',
  },
];

const SPEC_5_1: SectionModuleSpec = {
  sectionId: '5.1',
  chapterLabel: '第五章 · §1',
  title: '向量的内积、长度及正交性',
  subtitle: '引入长度与垂直、施密特正交化投影拆解与正交矩阵',
  sourceNote: '同济第七版 第五章 §1（课件同步）',
  exercises: EX_5_1,
  quiz: QUIZ_5_1,
  slides: [
    {
      id: '5.1-intuition',
      stage: 'intuition',
      title: '两支箭头之间的夹角怎么算？',
      kind: 'prose',
      paragraphs: [
        '从原点出发，一支箭头 $u=(2,0)^T$ 向右走 2 格。另一支 $v=(2,2)^T$ 向右走 2 格，再向上走 2 格。画出来，它们相差 $45^\\circ$。如果看不到图，怎样算出这个角？',
        '先把相同位置的数相乘，再把结果相加。这叫作**内积**，这里 $[u,v]=2\\times2+0\\times2=4$。自己和自己做内积得到长度的平方，所以 $\\|u\\|=2$，$\\|v\\|=\\sqrt{8}=2\\sqrt2$。',
        '同一支箭头拉长一倍，内积也会翻倍，夹角却没变。除以两支箭头的长度，就能消去长度的影响。下面这个比值是夹角的余弦。',
      ],
      formula: '\\cos\\theta=\\frac{[u,v]}{\\|u\\|\\|v\\|}=\\frac{4}{2\\cdot2\\sqrt2}=\\frac{\\sqrt2}{2}',
      highlight: {
        title: '什么时候可以谈夹角？',
        body: '这里 $\\theta=45^\\circ$。两个非零向量内积为零时，夹角是直角。零向量与任何向量的内积都为零，所以也称为正交，但它没有方向，不能代入夹角公式。',
      },
    },
    {
      id: '5.1-rules',
      stage: 'intuition',
      kind: 'prose',
      title: '向量的长度平方怎样展开？',
      paragraphs: [
        '实向量的内积是把同位置的数相乘再求和。交换两个向量，结果不变。一个向量乘实数 $t$，每项乘积也都乘 $t$。遇到加减法，同样可以分开算。',
        '例如把 $v-tu$ 和自己做内积。像展开两个括号那样，先让 $v$ 分别与 $v$、$-tu$ 做内积，再让 $-tu$ 分别与这两项做内积。中间两项各是 $-t[u,v]$。',
      ],
      formula: '\\|v-tu\\|^2=\\|v\\|^2-2t[u,v]+t^2\\|u\\|^2',
      highlight: {
        title: '用上页的数字试一次',
        body: '仍取 $u=(2,0)^T$、$v=(2,2)^T$。代入 $t=1$，右边等于 $8-8+4=4$。直接相减得到 $(0,2)^T$，长度平方也是 4。',
      },
    },
    {
      id: '5.1-angle',
      stage: 'intuition',
      kind: 'prose',
      title: '为什么这个比值总在 −1 和 1 之间？',
      paragraphs: [
        '对任意实向量，**柯西–施瓦茨不等式**给出 $|[u,v]|\\leq\\|u\\|\\,\\|v\\|$。两个向量都非零时，除以长度之积，结果就在余弦的取值范围内。',
        '取 $u\\ne0$。从 $v$ 减掉沿 $u$ 方向的一段 $tu$，剩下的长度平方总是非负。把内积展开，再令 $t=[u,v]/[u,u]$，就得到下面的不等式。',
      ],
      formula: '0\\leq\\|v-tu\\|^2=\\|v\\|^2-\\frac{[u,v]^2}{\\|u\\|^2}',
      highlight: {
        title: '把两边乘以正数 ‖u‖²',
        body: '整理得 $[u,v]^2\\leq\\|u\\|^2\\|v\\|^2$。等号成立时，剩下的向量恰好为零，即 $v=tu$。若 $u=0$，原不等式两边都为零，也成立。下一页用刚才的两支箭头观察这段投影。',
      },
    },
    {
      id: '5.1-lab',
      stage: 'explore',
      title: '分 3 步观察施密特正交化：保留 a₁ → 减投影得垂直 b₂ → 单位化',
      kind: 'lab',
      labId: 'gram-schmidt',
    },
    {
      id: '5.1-def',
      stage: 'definition',
      title: '施密特正交化公式与正交矩阵性质',
      kind: 'definition',
      definitions: [
        {
          label: '核心算法（必考计算）',
          title: '施密特正交化 + 单位化',
          body: '从线性无关组 $a_1, a_2, a_3$ 出发，先逐个减投影化为两两正交的 $b_1, b_2, b_3$，最后各自除以自身长度化为单位向量 $e_i = b_i / \\|b_i\\|$：',
          math: 'b_1 = a_1,\\quad b_2 = a_2 - \\frac{[a_2, b_1]}{[b_1, b_1]}b_1,\\quad b_3 = a_3 - \\frac{[a_3, b_1]}{[b_1, b_1]}b_1 - \\frac{[a_3, b_2]}{[b_2, b_2]}b_2',
        },
        {
          label: '核心定理',
          title: '正交矩阵的四大等价特征',
          body: '$A$ 是正交矩阵 $\\iff A^TA = E \\iff A^{-1} = A^T \\iff A$ 的列（行）向量组为单位正交向量组。推论：$|A| = \\pm 1$；正交矩阵的乘积与逆仍为正交矩阵。',
        },
      ],
      pitfalls: [
        {
          title: '先全部正交化，最后统一单位化！',
          body: '如果在算完 $b_1$ 后就急着带根号单位化，后面算 $b_2, b_3$ 时满纸根号极易算错；且两两正交的非零向量组必然线性无关（可直接用于证明题）。',
        },
      ],
    },
    {
      id: '5.1-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '减去多少个 u，剩下的向量才能垂直于 u？',
      proofTitle: '正交的定义',
      steps: [
        {
          id: 'step-1',
          statement: '设 u 非零，留下的向量是 v−tu。要求它和 u 的内积为零。',
          math: '[v-tu,u]=[v,u]-t[u,u]=0',
          reasonTitle: '正交的定义',
          reasonDetail: '沿 u 方向减掉的部分为 tu。内积对加法与数乘都满足线性关系。',
        },
        {
          id: 'step-2',
          statement: '解出 t。用实验中的 u=(2,0)ᵀ 与 v=(2,2)ᵀ 验算。',
          math: 't=\\frac{[v,u]}{[u,u]},\\quad b_2=v-tu',
          reasonTitle: '为什么分母是长度的平方',
          reasonDetail: '[u,u] 就是 u 的长度平方。这里 t=4/4=1，留下 (0,2)ᵀ，与 u 的内积确实为零。',
        },
      ],
    },
    {
      id: '5.1-ex1',
      stage: 'examples',
      title: '例题：用施密特正交化将 3 个三维向量化为标准正交基',
      kind: 'example',
      problem: {
        id: 'exam-5-1-1',
        tag: '期末高频',
        title: '施密特正交化完整计算',
        questionText: '用施密特正交化方法，把线性无关向量组 a₁=(1, 1, 0)ᵀ, a₂=(1, 0, 1)ᵀ, a₃=(0, 1, 1)ᵀ 化为标准正交向量组。',
        hint: '按 b₁ → b₂ → b₃ 顺序减投影；注意如果某个 bᵢ 出现分数，可以临时放大整倍方便下一步算投影，但最稳妥还是直接保留精确分数，最后一起单位化！',
        solutionSteps: [
          {
            label: '第一步：取 b₁ = a₁ = (1, 1, 0)ᵀ，计算 [b₁, b₁] = 2',
            latex: 'b_1 = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}',
          },
          {
            label: '第二步：从 a₂ 中减去它在 b₁ 上的投影',
            latex: 'b_2 = a_2 - \\frac{[a_2, b_1]}{[b_1, b_1]}b_1 = \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} - \\frac{1}{2}\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} \\frac{1}{2} \\\\ -\\frac{1}{2} \\\\ 1 \\end{pmatrix}',
            note: '验算：[b₁, b₂] = 1/2 − 1/2 + 0 = 0；顺手算 [b₂, b₂] = 1/4 + 1/4 + 1 = 3/2。',
          },
          {
            label: '第三步：从 a₃ 中同时减去它在 b₁ 和 b₂ 上的投影',
            latex: 'b_3 = a_3 - \\frac{1}{2}b_1 - \\frac{1/2}{3/2}b_2 = \\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix} - \\begin{pmatrix} \\frac{1}{2} \\\\ \\frac{1}{2} \\\\ 0 \\end{pmatrix} - \\frac{1}{3}\\begin{pmatrix} \\frac{1}{2} \\\\ -\\frac{1}{2} \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} -\\frac{2}{3} \\\\ \\frac{2}{3} \\\\ \\frac{2}{3} \\end{pmatrix}',
            note: '每算完一个 bᵢ 都立刻与前面的做内积验算，0 错漏！',
          },
          {
            label: '第四步：统一单位化（方向相同，除以各自长度）',
            latex: 'e_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix},\\quad e_2 = \\frac{1}{\\sqrt{6}}\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix},\\quad e_3 = \\frac{1}{\\sqrt{3}}\\begin{pmatrix} -1 \\\\ 1 \\\\ 1 \\end{pmatrix}',
          },
        ],
        pitfall: '算 b₃ 时分母一定是 [b₂, b₂]（新正交向量的平方长），千万别误代入 [a₂, a₂]！',
      },
    },
    {
      id: '5.1-method',
      stage: 'methods',
      kind: 'methods',
      title: '怎么检查投影有没有减干净？',
      items: [
        {
          id: '5.1-guide',
          shortTitle: '正交化',
          title: '怎么检查投影有没有减干净？',
          when: '把线性无关组变成标准正交组。',
          steps: [
            { text: '保留第一根向量。处理下一根时，分别算它在已经正交的各向量上的投影。' },
            { text: '逐项减去投影，用剩下的向量和每个已处理向量做内积，结果都应为零。' },
            { text: '将每根非零向量除以自己的长度。最后用 QᵀQ=E 检查各列。' },
          ],
          tip: '若减完得到零向量，原向量就在前面向量张成的空间里，不能再除以长度。',
        },
      ],
    },
    ...EX_5_1.map((q, idx) => ({
      id: q.id === 'ex-5-1-angle' ? '5.1-angle-practice' : `5.1-ex-${idx}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '5.1-mastery',
      stage: 'mastery',
      title: '5.1 掌握检测',
      kind: 'mastery',
      questions: QUIZ_5_1,
    },
  ],
};

/* ========================================================================== */
/* 5.2 方阵的特征值与特征向量                                                    */
/* ========================================================================== */
const EX_5_2: ExerciseQuestion[] = [
  {
    id: 'ex-5-2-1',
    sectionId: '5.2',
    type: 'eigenvector',
    title: '求特征值 λ = 4 对应的特征向量（任意非零倍均判对）',
    prompt: '已知矩阵 A 如下，且 λ = 4 是它的一个特征值。请通过解齐次方程组 (A − 4E)x = 0，写出 λ = 4 对应的一个非零特征向量（任意非零倍均判对）：',
    promptLatex: 'A = \\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix},\\quad \\lambda = 4',
    matrixA: [
      [3, 1],
      [1, 3],
    ],
    lambda: 4,
    vectorDim: 2,
    explanation: '(A − 4E) = [[−1, 1], [1, −1]]，解 −x₁ + x₂ = 0 得 x₁ = x₂，因此 (1, 1)ᵀ（或任意非零倍 c(1,1)ᵀ）都是对应特征向量。',
    errorTag: 'calculation',
  },
  {
    id: 'ex-5-2-2',
    sectionId: '5.2',
    type: 'scalar',
    title: '用迹求第三个特征值',
    prompt: '已知 3 阶方阵 A 的主对角线元素之和 tr(A) = 7，且已知它的两个特征值为 λ₁ = 2、λ₂ = −1，则第三个特征值 λ₃ 是多少？',
    expected: 6,
    explanation: '特征值之和等于矩阵的迹：λ₁ + λ₂ + λ₃ = tr(A) = 7，即 2 + (−1) + λ₃ = 7 ⟹ λ₃ = 6。',
    errorTag: 'concept',
  },
];

const QUIZ_5_2: ExerciseQuestion[] = [
  {
    id: 'quiz-5-2-1',
    sectionId: '5.2',
    type: 'scalar',
    title: '由特征值求多项式矩阵与行列式',
    prompt: '设 3 阶方阵 A 的三个特征值为 1, −2, 3，求矩阵 B = A² + 2E 的行列式 |B|：',
    expected: 198,
    explanation: 'A 的特征值为 λ ⟹ A² + 2E 的特征值为 λ² + 2，分别为 1+2=3、4+2=6、9+2=11；行列式等于特征值之积：3 × 6 × 11 = 198。',
    errorTag: 'logic',
  },
  {
    id: 'quiz-5-2-2',
    sectionId: '5.2',
    type: 'eigenvector',
    title: '求三阶三角矩阵对应 λ = 2 的特征向量',
    prompt: '写出下方矩阵 A 对应于特征值 λ = 2 的一个非零特征向量（任意非零倍均可）：',
    promptLatex: 'A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{pmatrix},\\quad \\lambda = 2',
    matrixA: [
      [1, 1, 0],
      [0, 2, 0],
      [0, 0, 3],
    ],
    lambda: 2,
    vectorDim: 3,
    explanation: 'A − 2E = [[−1, 1, 0], [0, 0, 0], [0, 0, 1]]，解得 x₃ = 0 且 x₁ = x₂，故 (1, 1, 0)ᵀ（及其任意非零倍）为特征向量。',
    errorTag: 'calculation',
  },
  {
    id: 'quiz-5-2-3',
    sectionId: '5.2',
    type: 'choice',
    title: '特征向量为何绝对不能是零向量？',
    prompt: '关于特征值与特征向量，下列哪项说法是正确的？',
    options: [
      { id: 'a', text: '特征向量必须是非零向量，但特征值 λ 可以等于 0（此时 |A| = 0）' },
      { id: 'b', text: '零向量是任何特征值对应的特征向量' },
      { id: 'c', text: '特征值绝对不能等于 0' },
      { id: 'd', text: '不同特征值对应的特征向量一定正交' },
    ],
    correctId: 'a',
    explanation: '零向量代入 A·0 = λ·0 对任何 λ 都成立，无法确定方向，故定义明确要求 p ≠ 0；而 λ = 0 完全合法（对应把非零向量压扁到原点的方向）。注意“不同特征值对应特征向量正交”对实对称矩阵一定成立，一般矩阵只保证线性无关。',
    errorTag: 'concept',
  },
];

const SPEC_5_2: SectionModuleSpec = {
  sectionId: '5.2',
  chapterLabel: '第五章 · §2',
  title: '方阵的特征值与特征向量',
  subtitle: '寻找变换中保持方向不变的轴线、特征方程与迹/行列式定理',
  sourceNote: '同济第七版 第五章 §2（课件同步）',
  exercises: EX_5_2,
  quiz: QUIZ_5_2,
  slides: [
    {
      id: '5.2-intuition',
      stage: 'intuition',
      title: '空间被矩阵 A 拧来拧去时，哪些非零向量竟然还停留在原来的直线上？',
      kind: 'prose',
      paragraphs: [
        '试着找一根非零向量 $p$，让它的像 $Ap$ 恰好是原向量的一个倍数，即 $Ap=\\lambda p$。倍数为正时方向相同，为负时方向相反，为零时就被送到原点。',
        '这些“定海神针”般的方向向量 $p$ 就叫特征向量，对应的伸缩倍数 $\\lambda$ 就叫特征值。例如在人口迁移（马尔可夫链）中，稳定不动的人口分布正是转移矩阵对应 $\\lambda=1$ 的特征向量！',
      ],
      formula: 'Ap = \\lambda p \\iff (A - \\lambda E)p = 0 \\quad (p \\neq 0)',
      highlight: {
        title: '一键衔接 2.4 与 4.5',
        body: '求非零解 $p \\neq 0$ 立刻回归熟悉的两步：① 由 2.4 齐次有非零解充要条件，解特征方程 $|A - \\lambda E| = 0$ 找全部 $\\lambda$；② 对每个 $\\lambda$，用 4.5 求齐次方程组 $(A-\\lambda E)x = 0$ 的基础解系！',
      },
    },
    {
      id: '5.2-lab',
      stage: 'explore',
      title: '旋转输入向量 v，亲手锁定 Av 与 v 共线的两个特征方向',
      kind: 'lab',
      intro: '缓慢拖动角度滑块，寻找绿色“方向锁定”出现的两个角度（45° 与 135°），并核对伸缩倍数 $\\lambda$。',
      labId: 'eigen-radar',
    },
    {
      id: '5.2-def',
      stage: 'definition',
      title: '特征值核心性质：迹、行列式、多项式映射与无关性',
      kind: 'definition',
      definitions: [
        {
          label: '计算与验算',
          title: '特征值的和与积',
          body: '设 $n$ 阶方阵 $A$ 的 $n$ 个特征值（在复数范围内计入重数）为 $\\lambda_1,\\dots,\\lambda_n$：',
          math: '\\sum_{i=1}^{n} \\lambda_i = \\operatorname{tr}(A) = \\sum_{i=1}^{n} a_{ii},\\qquad \\prod_{i=1}^{n} \\lambda_i = |A|',
        },
        {
          title: '转置和求逆分别会怎样改变特征值？',
          body: '行列式转置后数值不变，所以 $A^T$ 与 $A$ 有相同的特征多项式，特征值也相同。若特征值中有零，行列式就为零，矩阵不可逆。若矩阵可逆，在 $Ap=\\lambda p$ 两边左乘逆矩阵，得到 $A^{-1}p=(1/\\lambda)p$。',
          math: '|\\lambda E-A^T|=|(\\lambda E-A)^T|=|\\lambda E-A|',
        },
        {
          label: '核心定理 2',
          title: '互异特征值对应的特征向量线性无关',
          body: '若 $\\lambda_1,\\dots,\\lambda_m$ 互不相等，则对应的特征向量 $p_1,\\dots,p_m$ 必然线性无关。且若 $Ap=\\lambda p$，则对任意多项式 $f(A)$ 有 $f(A)p = f(\\lambda)p$。',
        },
      ],
    },
    {
      id: '5.2-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '特征方程为什么要让行列式等于零？',
      proofTitle: '用单位阵对齐类型',
      steps: [
        {
          id: 'step-1',
          statement: '把 λv 写成 λEv，再把两项移到等号同侧。',
          math: 'Av=\\lambda v\\iff(A-\\lambda E)v=0',
          reasonTitle: '用单位阵对齐类型',
          reasonDetail: 'E 乘 v 仍是 v。这样 A 和 λE 是同阶方阵，可以做减法。',
        },
        {
          id: 'step-2',
          statement: '要找的是非零向量。这个齐次方程必须有非零解。',
          math: '\\det(A-\\lambda E)=0',
          reasonTitle: '回到第 3 章',
          reasonDetail: '若系数矩阵可逆，两边乘它的逆只能得到零向量。方阵不可逆时秩小于列数，因此存在自由变量。',
        },
      ],
    },
    {
      id: '5.2-ex1',
      stage: 'examples',
      title: '例题：求三阶矩阵的全部特征值与特征向量（含重特征值标准步骤）',
      kind: 'example',
      problem: {
        id: 'exam-5-2-1',
        tag: '期末高频',
        title: '求三阶矩阵的特征值与线性无关特征向量',
        questionText: '求下方 3 阶方阵 A 的全部特征值与对应的全部特征向量：',
        questionLatex: 'A = \\begin{pmatrix} -1 & 1 & 0 \\\\ -4 & 3 & 0 \\\\ 1 & 0 & 2 \\end{pmatrix}',
        hint: '算 |A − λE| 时，观察第 3 列只有主对角线元素 2−λ 非零，直接按第 3 列展开因式分解，千万别全部乘开成三次多项式！',
        solutionSteps: [
          {
            label: '按第 3 列展开特征行列式 |A − λE| = 0（最省力的关键一步！）',
            latex: '|A - \\lambda E| = \\begin{vmatrix} -1-\\lambda & 1 & 0 \\\\ -4 & 3-\\lambda & 0 \\\\ 1 & 0 & 2-\\lambda \\end{vmatrix} = (2-\\lambda)[(-1-\\lambda)(3-\\lambda)+4] = (2-\\lambda)(\\lambda-1)^2 = 0',
            note: '直接得到特征值 λ₁ = 2（单根），λ₂ = λ₃ = 1（二重根）。顺手验算迹：−1+3+2 = 4 = 2+1+1，无误！',
          },
          {
            label: '当 λ₁ = 2 时，解 (A − 2E)x = 0',
            latex: 'A - 2E = \\begin{pmatrix} -3 & 1 & 0 \\\\ -4 & 1 & 0 \\\\ 1 & 0 & 0 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix} \\implies p_1 = \\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix}',
            note: '全部特征向量为 k₁p₁（k₁ ≠ 0）。',
          },
          {
            label: '当 λ₂ = λ₃ = 1 时，解 (A − E)x = 0',
            latex: 'A - E = \\begin{pmatrix} -2 & 1 & 0 \\\\ -4 & 2 & 0 \\\\ 1 & 0 & 1 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 2 \\\\ 0 & 0 & 0 \\end{pmatrix} \\implies p_2 = \\begin{pmatrix} -1 \\\\ -2 \\\\ 1 \\end{pmatrix}',
            note: '注意！二重特征值 λ = 1 对应的方程组秩为 2，基础解系竟然只有 3−2 = 1 个线性无关特征向量！这直接引出下一节 5.3“为什么有些矩阵不能相似对角化”的核心判定！',
          },
        ],
        pitfall: '答卷写“全部特征向量”时，务必注明非零系数条件（如 k₁p₁, k₁ ≠ 0），并且算完特征值一定要用“和等于主对角线之和”验算！',
      },
    },
    {
      id: '5.2-method',
      stage: 'methods',
      kind: 'methods',
      title: '求出特征值以后还要算什么？',
      items: [
        {
          id: '5.2-guide',
          shortTitle: '特征向量',
          title: '求出特征值以后还要算什么？',
          when: '已知方阵，要求所有特征向量。',
          steps: [
            { text: '解 |A−λE|=0，记下每个不同的根。' },
            { text: '逐个代入，解齐次方程 (A−λE)v=0，写出解空间的一组基。' },
            { text: '每个空间中所有非零线性组合都是该特征值对应的特征向量。取一个代入 Av=λv 验算。' },
          ],
          tip: 'λ 可以是 0。这时要找的是会被 A 送到零向量的非零向量。',
        },
      ],
    },
    ...EX_5_2.map((q, idx) => ({
      id: `5.2-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '5.2-mastery',
      stage: 'mastery',
      title: '5.2 掌握检测',
      kind: 'mastery',
      questions: QUIZ_5_2,
    },
  ],
};

/* ========================================================================== */
/* 5.3 相似矩阵                                                                */
/* ========================================================================== */
const EX_5_3: ExerciseQuestion[] = [
  {
    id: 'ex-5-3-1',
    sectionId: '5.3',
    type: 'choice',
    title: '判定含重特征值的矩阵能否相似对角化',
    prompt: '已知 3 阶方阵 A 的特征值为 λ₁ = 1（单根）、λ₂ = λ₃ = 2（二重根）。下面哪个条件等价于“A 可以相似对角化”？',
    options: [
      { id: 'a', text: 'R(A − 2E) = 2' },
      { id: 'b', text: '|A| ≠ 0（只要 A 可逆就能对角化）' },
      { id: 'c', text: 'R(A − 2E) = 1' },
      { id: 'd', text: '有重特征值的矩阵永远不能对角化' },
    ],
    correctId: 'c',
    explanation: '可对角化充要条件：每个 k 重特征值 λ 必须凑齐 k 个线性无关特征向量，即 n − R(A − λE) = k ⟺ R(A − 2E) = 3 − 2 = 1。',
    errorTag: 'concept',
  },
  {
    id: 'ex-5-3-2',
    sectionId: '5.3',
    type: 'scalar',
    title: '利用相似不变量求未知参数',
    prompt: '已知矩阵 A 与对角矩阵 Λ = diag(1, 2, 5) 相似，且 A 的主对角线元素为 (3, x, 4)，求实数 x 的值：',
    expected: 1,
    explanation: '相似矩阵具有相同的迹：tr(A) = tr(Λ) ⟹ 3 + x + 4 = 1 + 2 + 5 = 8，故 x = 1。',
    errorTag: 'calculation',
  },
];

const QUIZ_5_3: ExerciseQuestion[] = [
  {
    id: 'quiz-5-3-1',
    sectionId: '5.3',
    type: 'choice',
    title: '相似矩阵的四同不变量',
    prompt: '若 n 阶矩阵 A 与 B 相似（存在可逆阵 P 使 P⁻¹AP = B），下面哪一项不一定相等？',
    options: [
      { id: 'a', text: '特征多项式与全部特征值' },
      { id: 'b', text: '特征向量' },
      { id: 'c', text: '行列式 |A| = |B| 与迹 tr(A) = tr(B)' },
      { id: 'd', text: '矩阵的秩 R(A) = R(B)' },
    ],
    correctId: 'b',
    explanation: '相似矩阵同秩、同迹、同行列式、同特征多项式（同特征值），但坐标基换了，特征向量坐标由 p 变成了 P⁻¹p。',
    errorTag: 'concept',
  },
  {
    id: 'quiz-5-3-2',
    sectionId: '5.3',
    type: 'matrix',
    title: '由 P⁻¹AP = Λ 反求 A 的高次幂 A²',
    prompt: '已知 P = [[1, 0], [1, 1]] 且 P⁻¹AP = diag(2, 1)，求 A²（提示：先算 Λ² 再算 PΛ²P⁻¹）：',
    expected: [
      [4, 0],
      [3, 1],
    ],
    explanation: 'Λ² = [[4, 0], [0, 1]]，P⁻¹ = [[1, 0], [−1, 1]]，故 A² = PΛ²P⁻¹ = [[1,0],[1,1]][[4,0],[0,1]][[1,0],[−1,1]] = [[4,0],[4,1]][[1,0],[−1,1]] = [[4,0],[3,1]]。',
    errorTag: 'calculation',
  },
];

const SPEC_5_3: SectionModuleSpec = {
  sectionId: '5.3',
  chapterLabel: '第五章 · §3',
  title: '相似矩阵',
  subtitle: '换到特征基看纯拉伸、相似不变量与可对角化充要条件',
  sourceNote: '同济第七版 第五章 §3（课件同步）',
  exercises: EX_5_3,
  quiz: QUIZ_5_3,
  slides: [
    {
      id: '5.3-intuition',
      stage: 'intuition',
      title: '换一套坐标系观察同一个线性变换，复杂矩阵竟然能变成对角阵？',
      kind: 'prose',
      paragraphs: [
        '在 4.4 我们见过：同一个几何对象，换一组基会有不同的坐标。如果把 5.2 找到的 $n$ 个线性无关特征向量拼成可逆矩阵 $P=(p_1,\\dots,p_n)$ 作为新基，因为矩阵 $A$ 沿着每个特征基向量都只是纯伸缩 $\\lambda_i$ 倍，在新基下 $A$ 的样子就变成了极其简单的对角矩阵 $\\Lambda = \\mathrm{diag}(\\lambda_1,\\dots,\\lambda_n)$！',
        '用矩阵乘法写出来就是 $AP = P\\Lambda \\iff P^{-1}AP = \\Lambda$。这不仅看透了变换的本质，更让计算 $A^{100} = P\\Lambda^{100}P^{-1}$ 瞬间变得易如反掌！',
      ],
      highlight: {
        title: '相似的几何本质',
        body: '$B = P^{-1}AP$ 说的是：$A$ 和 $B$ 本质上是**同一个线性变换**在不同基下的矩阵表示——正因为变换本身没变，所以行列式、迹、秩、特征值全都不变！',
      },
    },
    {
      id: '5.3-lab',
      stage: 'explore',
      title: '改变幂次 k，观察对角化怎样简化 Aᵏ',
      kind: 'lab',
      labId: 'similar-decomp',
    },
    {
      id: '5.3-def',
      stage: 'definition',
      title: '相似矩阵性质与可相似对角化充要条件',
      kind: 'definition',
      definitions: [
        {
          title: '相似要用同一个可逆矩阵换进、换出',
          body: '存在可逆矩阵 $P$ 使 $B=P^{-1}AP$，就称 $A$ 与 $B$ 相似。把 $\\lambda E$ 写成 $P^{-1}(\\lambda E)P$，再利用行列式的乘法公式，左右的因子恰好抵消。所以相似矩阵的特征多项式相同。',
          math: '|\\lambda E-B|=|P^{-1}|\\,|\\lambda E-A|\\,|P|=|\\lambda E-A|',
        },
        {
          label: '核心定理 3–4',
          title: '可对角化的充要条件与充分条件',
          body: '在选定的数域内，$n$ 阶方阵能对角化，当且仅当能找到 $n$ 个线性无关的特征向量。先确认特征多项式在这个数域内能完全分解成一次因子，再逐个检查每个 $k$ 重根能否提供 $k$ 个独立方向，即 $n-R(A-\\lambda_i E)=k$。有 $n$ 个互异特征值时一定能对角化。',
          math: 'P = (p_1, p_2, \\dots, p_n) \\implies P^{-1}AP = \\operatorname{diag}(\\lambda_1, \\lambda_2, \\dots, \\lambda_n)',
        },
      ],
      pitfalls: [
        {
          title: '列顺序必须一一对齐！',
          body: '$P$ 的第 $i$ 列放谁的特征向量，$\\Lambda$ 的第 $i$ 个对角位置就必须放谁的特征值，顺序一一对应，不可错位！',
        },
      ],
    },
    {
      id: '5.3-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '为什么对角化能简化高次幂？',
      proofTitle: '相邻因子相消',
      steps: [
        {
          id: 'step-1',
          statement: '设 A=PΛP⁻¹，相乘两次时中间出现一对互逆矩阵。',
          math: 'A^2=P\\Lambda(P^{-1}P)\\Lambda P^{-1}=P\\Lambda^2P^{-1}',
          reasonTitle: '相邻因子相消',
          reasonDetail: '先算 P⁻¹P 得单位阵，剩下两个 Λ 相邻，次序始终没有交换。',
        },
        {
          id: 'step-2',
          statement: '每多乘一次 A，中间就再消掉一对。',
          math: 'A^k=P\\Lambda^kP^{-1}',
          reasonTitle: '对角阵相乘',
          reasonDetail: '对正整数 k，只需要把对角线上的每个数分别取 k 次方，再换回原坐标。',
        },
      ],
    },
    {
      id: '5.3-ex1',
      stage: 'examples',
      title: '例题：判断是否可对角化，并构造可逆阵 P 求出 Aⁿ',
      kind: 'example',
      problem: {
        id: 'exam-5-3-1',
        tag: '期末高频',
        title: '对角化二阶矩阵并求 Aⁿ',
        questionText: '设 A = [[3, 1], [1, 3]]，求可逆矩阵 P 使 P⁻¹AP = Λ 为对角阵，并计算 Aⁿ。',
        hint: '先求特征值与特征向量，按列拼成 P，记得 Λ 对角元素与 P 的列顺序一致！',
        solutionSteps: [
          {
            label: '求特征值与特征向量（5.2 结果）',
            latex: '|A-\\lambda E| = (3-\\lambda)^2 - 1 = (\\lambda-4)(\\lambda-2) = 0 \\implies \\lambda_1=4,\\; p_1=\\begin{pmatrix}1\\\\1\\end{pmatrix};\\quad \\lambda_2=2,\\; p_2=\\begin{pmatrix}-1\\\\1\\end{pmatrix}',
          },
          {
            label: '拼成可逆阵 P 并求 P⁻¹（注意对应顺序！）',
            latex: 'P = \\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix},\\quad \\Lambda = \\begin{pmatrix} 4 & 0 \\\\ 0 & 2 \\end{pmatrix},\\quad P^{-1} = \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ -1 & 1 \\end{pmatrix}',
          },
          {
            label: '利用 Aⁿ = PΛⁿP⁻¹ 写出任意正整数次幂',
            latex: 'A^n = P\\Lambda^n P^{-1} = \\frac{1}{2}\\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}\\begin{pmatrix} 4^n & 0 \\\\ 0 & 2^n \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ -1 & 1 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 4^n+2^n & 4^n-2^n \\\\ 4^n-2^n & 4^n+2^n \\end{pmatrix}',
            note: '带入 n = 1 立刻验算：[[(4+2)/2, (4−2)/2], [(4−2)/2, (4+2)/2]] = [[3, 1], [1, 3]] = A，百分之百准确！',
          },
        ],
        pitfall: '用 Aⁿ = PΛⁿP⁻¹ 时千万别把 P 和 P⁻¹ 写反（P⁻¹AP = Λ 移项后是 A = PΛP⁻¹，P 在左、P⁻¹ 在右）。',
      },
    },
    {
      id: '5.3-repeated',
      stage: 'examples',
      kind: 'example',
      title: '例题 · 特征值都一样，为什么只有一个能对角化？',
      problem: {
        id: 'exam-5-3-repeated',
        pitfall: '特征多项式相同是相似的必要条件。只比对特征值、迹和行列式，都无法区分本题这两个矩阵。',
        tag: '基础巩固',
        title: '同一个二重根，能提供几个独立方向？',
        questionText: '下面两个矩阵的特征值都是 2、2。它们相似吗？',
        questionLatex: 'A=\\begin{pmatrix}2&0\\\\0&2\\end{pmatrix},\\quad B=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}',
        hint: '分别从两个矩阵减去 2E。比较齐次方程有几个自由变量。',
        solutionSteps: [
          {
            label: 'A 的情形，两个变量都可以任选',
            latex: 'A-2E=O',
            note: '任意非零向量都是特征向量。可以选 (1,0)ᵀ 和 (0,1)ᵀ 作为一组基。A 本身就是对角阵。',
          },
          {
            label: 'B 的情形，第二个分量被迫等于零',
            latex: '(B-2E)x=\\begin{pmatrix}x_2\\\\0\\end{pmatrix}=0',
            note: '只有 x₁ 可以自由选。所有特征向量都是 (1,0)ᵀ 的非零倍数，拼不成可逆的二阶矩阵。',
          },
          {
            label: '用相似的定义再验一次',
            latex: 'P^{-1}AP=P^{-1}(2E)P=2E\\ne B',
            note: 'B 不能对角化，当然也不与 A 相似。遇到重根，必须数一数对应的独立方向够不够。',
          },
        ],
      },
    },
    {
      id: '5.3-method',
      stage: 'methods',
      kind: 'methods',
      title: '重复的特征值能提供几列？',
      items: [
        {
          id: '5.3-guide',
          shortTitle: '对角化',
          title: '重复的特征值能提供几列？',
          when: '判断实方阵能否在实数范围内对角化。',
          steps: [
            { text: '检查特征多项式是否能在实数范围内分解成一次因式，记录每个根的重数。' },
            { text: '对每个根求 n−R(A−λE)。如果小于它的重数，就凑不齐 n 个线性无关的特征向量。' },
            { text: '凑齐后把它们按列放入 P，按相同顺序填 Λ。用 AP=PΛ 验算。' },
          ],
          tip: '同一根特征向量乘两个不同常数，只能贡献一个独立方向。',
        },
      ],
    },
    ...EX_5_3.map((q, idx) => ({
      id: `5.3-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '5.3-mastery',
      stage: 'mastery',
      title: '5.3 掌握检测',
      kind: 'mastery',
      questions: QUIZ_5_3,
    },
  ],
};

export const CH5_CORE_MODULES: SectionModuleSpec[] = [SPEC_5_1, SPEC_5_2, SPEC_5_3];
