import type { ExerciseQuestion } from '@/components/learning/InteractiveBuildingBlocks';
import type { SectionModuleSpec } from '@/data/sectionTypes';

/* ========================================================================== */
/* 5.4 对称矩阵的对角化（考纲补充）                                             */
/* ========================================================================== */
const EX_5_4: ExerciseQuestion[] = [
  {
    id: 'ex-5-4-1',
    sectionId: '5.4',
    type: 'scalar',
    title: '利用实对称阵不同特征值特征向量正交求参数',
    prompt: '已知实对称矩阵 A 对应于特征值 λ₁ = 1 的特征向量为 p₁ = (1, 2, −1)ᵀ，对应于另一特征值 λ₂ = 4 的特征向量为 p₂ = (2, a, 4)ᵀ，求实数 a 的值：',
    expected: 1,
    explanation: '实对称矩阵属于不同特征值的特征向量必正交：[p₁, p₂] = 1×2 + 2a + (−1)×4 = 2a − 2 = 0 ⟹ a = 1。',
    errorTag: 'concept',
  },
  {
    id: 'ex-5-4-2',
    sectionId: '5.4',
    type: 'choice',
    title: '实对称矩阵重特征子空间的正交化处理',
    prompt: '对 3 阶实对称矩阵 A 求正交矩阵 Q 使 QᵀAQ = Λ 时，若 λ = 2 是二重特征值，求出的两个线性无关特征向量 p₁, p₂ 彼此不垂直，下一步该怎么做？',
    options: [
      { id: 'a', text: '说明该实对称矩阵不能正交对角化' },
      { id: 'b', text: '直接把 p₁, p₂ 单位化拼入 Q 即可，无需正交化' },
      { id: 'c', text: '必须对所有 3 个特征向量一起重新正交化，因为它们之间本来也不垂直' },
      { id: 'd', text: '仅对同属 λ = 2 的 p₁, p₂ 做施密特正交化，再将全部 3 个向量单位化拼成 Q' },
    ],
    correctId: 'd',
    explanation: '不同特征值的特征向量已经自动正交，只需在同一个重特征值的解空间内部用 5.1 的施密特正交化掰垂直，最后统一单位化！',
    errorTag: 'logic',
  },
  {
    id: 'ex-5-4-3',
    sectionId: '5.4',
    type: 'subspace-vectors',
    mode: 'fundamental-solution',
    title: '独立找出与已知方向垂直的特征向量',
    prompt: 'A 是三阶全 1 矩阵。在特征值 0 对应的平面上，已选 u = (1,0,−1)ᵀ。再找一个与 u 垂直的非零向量 v。下面两式分别表示 Av = 0 和 uᵀv = 0，无需单位化。',
    promptLatex: '\\begin{cases}v_1+v_2+v_3=0\\\\v_1-v_3=0\\end{cases}',
    matrixData: [[1, 1, 1], [1, 0, -1]],
    vectorCount: 1,
    vectorDim: 3,
    explanation: '第二式给出 v₃ = v₁，代入第一式得 v₂ = −2v₁。因此 (1,−2,1)ᵀ 的任意非零倍数都可以。选它本身时，除以 √6 就得到单位向量。',
    errorTag: 'logic',
  },
];

const QUIZ_5_4: ExerciseQuestion[] = [
  {
    id: 'quiz-5-4-1',
    sectionId: '5.4',
    type: 'choice',
    title: '实对称矩阵的核心三大保证',
    prompt: '对于任意实对称矩阵 A（Aᵀ = A），下面哪项性质一定成立？',
    options: [
      { id: 'a', text: '所有特征值一定互不相等' },
      { id: 'b', text: '所有特征值一定都大于 0' },
      { id: 'c', text: '特征值全为实数，且必存在正交矩阵 Q 使 QᵀAQ = Λ（必可对角化）' },
      { id: 'd', text: '一定可逆（|A| ≠ 0）' },
    ],
    correctId: 'c',
    explanation: '实对称矩阵可有重特征值、也可有 0 或负特征值（如零矩阵 O），但它的特征值必为实数且永远可以正交相似对角化！',
    errorTag: 'concept',
  },
  {
    id: 'quiz-5-4-2',
    sectionId: '5.4',
    type: 'eigenvector',
    title: '求实对称矩阵对应 λ = −1 的特征向量',
    prompt: '已知实对称矩阵 A = [[0, 1], [1, 0]]，写出对应于特征值 λ = −1 的一个非零特征向量（任意非零倍均可）：',
    matrixA: [
      [0, 1],
      [1, 0],
    ],
    lambda: -1,
    vectorDim: 2,
    explanation: 'A − (−1)E = [[1, 1], [1, 1]]，解 x₁ + x₂ = 0 得 (1, −1)ᵀ（注意它与 λ=1 的特征向量 (1, 1)ᵀ 恰好正交）。',
    errorTag: 'calculation',
  },
];

const SPEC_5_4: SectionModuleSpec = {
  sectionId: '5.4',
  chapterLabel: '第五章 · §4（考纲补充）',
  title: '对称矩阵的对角化',
  subtitle: '实对称矩阵必然可正交对角化：QᵀAQ = Λ',
  sourceNote: '同济第七版 第五章 §4（考纲补充）',
  exercises: EX_5_4,
  quiz: QUIZ_5_4,
  slides: [
    {
      id: '5.4-intuition',
      stage: 'intuition',
      title: '为什么实对称矩阵这么“听话”——永远能对角化，而且主轴天生垂直？',
      kind: 'prose',
      paragraphs: [
        '在 5.3 我们看到，一般矩阵既可能出现虚特征值，又可能在重特征值处凑不够特征向量而无法对角化。但只要矩阵满足对称条件 $A^T = A$（且元素全为实数），所有麻烦一扫而空！',
        '选一组互相垂直的单位特征向量作为坐标轴。沿每根轴，矩阵只把坐标乘以对应的特征值。正值保持方向，负值反向，零会把这个分量压到零。把这些向量按列排成 $Q$，就有 $Q^TAQ=\\Lambda$。',
      ],
      highlight: {
        title: '承前启后：打通 5.1 正交化、5.3 对角化与 5.5 二次型',
        body: '由于 $Q^T = Q^{-1}$，实对称矩阵既满足相似对角化 $Q^{-1}AQ=\\Lambda$，同时又满足下一节二次型所需的合同变换 $Q^TAQ=\\Lambda$——一石二鸟！',
      },
    },
    {
      id: '5.4-lab',
      stage: 'explore',
      title: '切换“正交旋转 QᵀAQ = Λ”，看倾斜椭圆主轴如何刚性转正',
      kind: 'lab',
      labId: 'symmetric-axes',
    },
    {
      id: '5.4-def',
      stage: 'definition',
      title: '实对称矩阵三大定理与正交对角化四步法',
      kind: 'definition',
      definitions: [
        {
          label: '核心定理 5–7',
          title: '实对称矩阵谱定理',
          body: '① 实对称矩阵的特征值全为实数；② 属于不同特征值的特征向量必正交；③ 对任一 $n$ 阶实对称矩阵 $A$，必存在正交矩阵 $Q$ 使 $Q^{-1}AQ = Q^T A Q = \\Lambda$。',
          math: 'A^T = A \\implies \\exists Q \\text{ 正交，使 } Q^T A Q = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n)',
        },
        {
          label: '四步实操流程（期末与考研大题必考！）',
          title: '求正交矩阵 Q 使 QᵀAQ = Λ',
          body: '① 求全部特征值 $\\lambda_i$；② 对每个 $\\lambda_i$ 解 $(A-\\lambda_i E)x=0$ 得基础解系；③ 若某 $\\lambda_i$ 为重根且求出的基础解系彼此不垂直，用 5.1 施密特正交化在内部掰垂直（单根之间已自动垂直！）；④ 把所有特征向量单位化并按列排成 $Q$。',
        },
      ],
    },
    {
      id: '5.4-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '不同特征值的特征向量为什么垂直？',
      proofTitle: '对称条件用在这里',
      steps: [
        {
          id: 'step-1',
          statement: '设实对称矩阵 A 满足 Au=λu、Av=μv。内积中把 A 移到另一边要取转置。',
          math: '\\lambda u^Tv=(Au)^Tv=u^TAv=\\mu u^Tv',
          reasonTitle: '对称条件用在这里',
          reasonDetail: '因为 Aᵀ=A，所以 (Au)ᵀv=uᵀAᵀv=uᵀAv。',
        },
        {
          id: 'step-2',
          statement: '两边相减。当 λ 和 μ 不相等时，内积只能为零。',
          math: '(\\lambda-\\mu)u^Tv=0',
          reasonTitle: '为什么重根要另看',
          reasonDetail: '若 λ=μ，等式自动成立，无法推出正交。此时可在同一特征空间内部做施密特正交化。',
        },
      ],
    },
    {
      id: '5.4-ex1',
      stage: 'examples',
      title: '例题 · 同一个特征值对应的两个方向怎样变得垂直？',
      kind: 'example',
      problem: {
        id: 'exam-5-4-1',
        tag: '考研真题风格',
        title: '求正交矩阵 Q 将 3 阶秩 1 实对称阵化为对角阵',
        questionText: '已知实对称矩阵 A 如下，求正交矩阵 Q 使 QᵀAQ = Λ 为对角阵：',
        questionLatex: 'A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix}',
        hint: '先试乘 (1,1,1)ᵀ，再试一个分量和为零的向量。注意 A 的每一行都在做相同的加法。',
        solutionSteps: [
          {
            label: '先看 A 乘一个向量时做了什么',
            latex: 'Ax=(x_1+x_2+x_3)\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix}',
            note: '把 (1,1,1)ᵀ 代入，结果是它的 3 倍。把分量和为 0 的任一非零向量代入，结果都是零向量，故另一个特征值是 0。',
          },
          {
            label: '从 x₁ = −x₂ − x₃ 取出两个独立方向',
            latex: 'u=(-1,1,0)^T,\\quad v=(-1,0,1)^T',
            note: '让 (x₂,x₃) 分别取 (1,0) 和 (0,1)。这两个方向加上前面的 (1,1,1)ᵀ，已有三个线性无关的特征向量，对应 3、0、0。注意 uᵀv = 1，它们还不垂直。',
          },
          {
            label: '保留 u，从 v 中减掉沿 u 的分量',
            latex: 'u^T(v-cu)=1-2c=0\\Rightarrow c=\\tfrac12',
            note: '减去一半的 u 后得到 (−1/2,−1/2,1)ᵀ。乘 2 得 w = (−1,−1,2)ᵀ。分量和仍是 0，所以它仍对应特征值 0。再算 uᵀw = 1 − 1 = 0。',
          },
          {
            label: '分别除以长度 √3、√2、√6，再按列排好',
            latex: 'Q=\\begin{pmatrix}1/\\sqrt3&-1/\\sqrt2&-1/\\sqrt6\\\\1/\\sqrt3&1/\\sqrt2&-1/\\sqrt6\\\\1/\\sqrt3&0&2/\\sqrt6\\end{pmatrix}',
            note: '三列长度都是 1，任意两列的内积为 0，因此 QᵀQ = E。第一列对应 3，后两列对应 0。',
          },
          {
            label: '按列核对 AQ，最后左乘 Qᵀ',
            latex: 'Q^TAQ=Q^TQ\\operatorname{diag}(3,0,0)=\\operatorname{diag}(3,0,0)',
            note: 'A 乘第一列得到它的 3 倍，乘后两列都得零。这就说明 AQ 是 Q 的各列按对应特征值缩放后的结果。',
          },
        ],
        pitfall: '同一个特征值下的向量可能已经垂直，先算内积再决定是否需要正交化。最后逐列检查长度。',
      },
    },
    {
      id: '5.4-guided',
      stage: 'examples',
      kind: 'lab',
      title: '动手跟算 · 要减去多少个 u？',
      intro: '沿用上例的三阶全 1 矩阵。先算内积，再把两个方向变成一对单位正交向量。',
      labId: 'orthogonal-pair',
    },
    {
      id: '5.4-method',
      stage: 'methods',
      kind: 'methods',
      title: '怎样把特征向量排成正交矩阵？',
      items: [
        {
          id: '5.4-guide',
          shortTitle: '正交对角化',
          title: '怎样把特征向量排成正交矩阵？',
          when: '已确认 A 是实对称矩阵。',
          steps: [
            { text: '分特征值求出各自的基础解系，同一个重根内部若有不垂直的向量，先做施密特正交化。' },
            { text: '每个向量都除以自己的长度，按列排成 Q，记录对应的特征值顺序。' },
            { text: '先验 QᵀQ=E，再验 AQ=QΛ。两项都成立，就有 QᵀAQ=Λ。' },
          ],
          tip: '不同特征值对应的向量若不垂直，先查特征值和消元过程。',
        },
      ],
    },
    ...EX_5_4.map((q, idx) => ({
      id: `5.4-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '5.4-mastery',
      stage: 'mastery',
      title: '5.4 掌握检测',
      kind: 'mastery',
      questions: QUIZ_5_4,
    },
  ],
};

/* ========================================================================== */
/* 5.5 二次型及其标准形（考纲补充）                                             */
/* ========================================================================== */
const EX_5_5: ExerciseQuestion[] = [
  {
    id: 'ex-5-5-1',
    sectionId: '5.5',
    type: 'matrix',
    title: '写出二次型的对称矩阵 A',
    prompt: '请写出三元二次型 f(x₁, x₂, x₃) = 2x₁² − x₂² + 3x₃² + 4x₁x₂ − 6x₁x₃ + 2x₂x₃ 对应的 3×3 实对称矩阵 A（交叉项系数别忘了除以 2！）：',
    expected: [
      [2, 2, -3],
      [2, -1, 1],
      [-3, 1, 3],
    ],
    explanation: '平方项系数直接写到主对角线 (2, −1, 3)；交叉项系数 4, −6, 2 各平分一半放到对称位置 a₁₂=a₂₁=2, a₁₃=a₃₁=−3, a₂₃=a₃₂=1。',
    errorTag: 'edge-case',
  },
  {
    id: 'ex-5-5-2',
    sectionId: '5.5',
    type: 'choice',
    title: '正交变换化二次型为标准形的系数来源',
    prompt: '用正交变换 x = Qy 把二次型 f = xᵀAx 化为标准形 d₁y₁² + d₂y₂² + d₃y₃²，则系数 d₁, d₂, d₃ 必然是？',
    options: [
      { id: 'a', text: 'A 的主对角线元素 a₁₁, a₂₂, a₃₃' },
      { id: 'b', text: 'A 的顺序主子式' },
      { id: 'c', text: '任意非零常数' },
      { id: 'd', text: '实对称矩阵 A 的三个特征值 λ₁, λ₂, λ₃' },
    ],
    correctId: 'd',
    explanation: '代入 x = Qy 得 f = yᵀ(QᵀAQ)y = yᵀΛy = λ₁y₁² + λ₂y₂² + λ₃y₃²，因为正交矩阵同时满足合同和相似！',
    errorTag: 'concept',
  },
];

const QUIZ_5_5: ExerciseQuestion[] = [
  {
    id: 'quiz-5-5-1',
    sectionId: '5.5',
    type: 'matrix',
    title: '写出缺平方项二次型的对称矩阵',
    prompt: '写出二元二次型 f(x₁, x₂) = x₁² − 6x₁x₂ + 5x₂² 对应的 2×2 实对称矩阵 A：',
    expected: [
      [1, -3],
      [-3, 5],
    ],
    explanation: '主对角线填 1, 5；交叉项 −6 平分后填到 a₁₂ = a₂₁ = −3。',
    errorTag: 'calculation',
  },
  {
    id: 'quiz-5-5-2',
    sectionId: '5.5',
    type: 'choice',
    title: '合同矩阵与二次型的秩',
    prompt: '若通过可逆线性变换 x = Cy 把二次型 f = xᵀAx 变为 g = yᵀBy（即 B = CᵀAC，称 A 与 B 合同），则下列量中一定不变的是？',
    options: [
      { id: 'a', text: '矩阵的秩 R(B) = R(A)（以及正负惯性指数）' },
      { id: 'b', text: '矩阵的特征值完全不变' },
      { id: 'c', text: '矩阵的迹完全不变' },
      { id: 'd', text: '行列式完全不变' },
    ],
    correctId: 'a',
    explanation: '一般可逆变换 x = Cy（非正交时）只做合同变换 CᵀAC，不再保持特征值和行列式（|CᵀAC| = |C|²|A|），但一定保持秩不变（且保持正负项个数不变）！',
    errorTag: 'concept',
  },
];

const SPEC_5_5: SectionModuleSpec = {
  sectionId: '5.5',
  chapterLabel: '第五章 · §5（考纲补充）',
  title: '二次型及其标准形',
  subtitle: '二次型对称矩阵表示、合同变换与正交变换消交叉项',
  sourceNote: '同济第七版 第五章 §5（考纲补充）',
  exercises: EX_5_5,
  quiz: QUIZ_5_5,
  slides: [
    {
      id: '5.5-intuition',
      stage: 'intuition',
      title: '曲线方程 3x₁² + 2x₁x₂ + 3x₂² = 1 歪歪扭扭的，怎么一眼认出它是什么图形？',
      kind: 'prose',
      paragraphs: [
        '解析几何里，只要方程里混进了交叉项 $2x_1x_2$，椭圆或双曲线就会歪斜着摆放，难以识别形状。只含二次齐次多项式的函数称为二次型，写成矩阵形式 $f(x) = x^T A x$（约定 $A$ 取对称矩阵，这样对应关系唯一！）。',
        '一旦用 5.4 刚学完的正交矩阵 $Q$ 做刚性旋转 $x = Qy$，交叉项瞬间清零，二次型变成纯平方和（标准形）$f = \\lambda_1 y_1^2 + \\lambda_2 y_2^2$：例如上面例子直接化为 $4y_1^2 + 2y_2^2 = 1$，立刻看穿它是一个正椭圆！',
      ],
      formula: 'f(x) = x^T A x \\xrightarrow{x = Qy} y^T (Q^T A Q) y = \\lambda_1 y_1^2 + \\lambda_2 y_2^2 + \\cdots + \\lambda_n y_n^2',
    },
    {
      id: '5.5-lab',
      stage: 'explore',
      title: '调节系数 a, b, c，观察二次曲线等高线随矩阵特征值如何变形',
      kind: 'lab',
      labId: 'quadratic-contour',
    },
    {
      id: '5.5-def',
      stage: 'definition',
      title: '二次型矩阵、合同变换与正交化标准形',
      kind: 'definition',
      definitions: [
        {
          label: '核心定义',
          title: '二次型的对称矩阵 A 与合同关系',
          body: '书写 $A$ 时：平方项 $a_{ii}x_i^2$ 照抄到主对角线；交叉项 $c x_i x_j$（$i\\neq j$）拆成两半 $c/2$ 分放于 $a_{ij}$ 与 $a_{ji}$。做可逆线性替换 $x = Cy$ 后，新矩阵为 $B = C^T A C$，称 $A$ 与 $B$ 合同。',
        },
        {
          label: '核心定理 8',
          title: '正交变换化二次型为标准形',
          body: '对任意实二次型 $f = x^T A x$，总存在正交变换 $x = Qy$，将其化为只含平方项的标准形，且平方项系数恰为 $A$ 的全部特征值。',
        },
      ],
    },
    {
      id: '5.5-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '交叉项的系数为什么要平分？',
      proofTitle: '按行乘列',
      steps: [
        {
          id: 'step-1',
          statement: '展开二阶实对称矩阵的二次型。两个对称位置各给出一次乘积。',
          math: 'x^TAx=ax_1^2+bx_1x_2+bx_2x_1+cx_2^2',
          reasonTitle: '按行乘列',
          reasonDetail: '第一行的 b 贡献 bx₁x₂，第二行的 b 贡献 bx₂x₁。',
        },
        {
          id: 'step-2',
          statement: '合并后系数是 2b。因此交叉项系数为 −6 时，两个位置都填 −3。',
          math: '-6x_1x_2\\quad\\Rightarrow\\quad a_{12}=a_{21}=-3',
          reasonTitle: '反向检查',
          reasonDetail: '把两格加起来要还原 −6。主对角线的项只出现一次，无须平分。',
        },
      ],
    },
    {
      id: '5.5-ex1',
      stage: 'examples',
      title: '例题：用正交变换化二元二次型为标准形并判断曲线类型',
      kind: 'example',
      problem: {
        id: 'exam-5-5-1',
        tag: '期末高频',
        title: '正交变换化 f = 2x₁² + 2x₁x₂ + 2x₂² 为标准形',
        questionText: '用正交变换 x = Qy 将二次型 f(x₁, x₂) = 2x₁² + 2x₁x₂ + 2x₂² 化为标准形，并说明曲线 f = 1 的几何形状。',
        hint: '先写对称阵 A（交叉项 2 除以 2 放对称位），再按 5.4 求特征值和单位正交特征向量拼成 Q。',
        solutionSteps: [
          {
            label: '写出二次型的实对称矩阵 A',
            latex: 'A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}',
          },
          {
            label: '求 A 的特征值与单位正交特征向量',
            latex: '|A-\\lambda E| = (2-\\lambda)^2 - 1 = (\\lambda-3)(\\lambda-1) = 0 \\implies \\lambda_1=3,\\; q_1=\\frac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\1\\end{pmatrix};\\quad \\lambda_2=1,\\; q_2=\\frac{1}{\\sqrt{2}}\\begin{pmatrix}-1\\\\1\\end{pmatrix}',
          },
          {
            label: '写出正交变换与标准形',
            latex: 'x = Qy = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}y,\\qquad f = 3y_1^2 + y_2^2',
            note: '于是方程 f = 1 变为 3y₁² + y₂² = 1，是一个半轴长为 1/√3 与 1 的倾斜椭圆！',
          },
        ],
        pitfall: '写二次型矩阵时最容易忘记把交叉项系数除以 2！比如把 2x₁x₂ 的 2 直接填成 a₁₂=a₂₁=2，那展开后会变成 4x₁x₂。',
      },
    },
    {
      id: '5.5-method',
      stage: 'methods',
      kind: 'methods',
      title: '怎样由二次型写出正交换元？',
      items: [
        {
          id: '5.5-guide',
          shortTitle: '消交叉项',
          title: '怎样由二次型写出正交换元？',
          when: '要求通过正交变换化为标准形。',
          steps: [
            { text: '把平方项系数放在主对角，交叉项系数平分给两个对称位置。' },
            { text: '求实对称矩阵的单位正交特征向量，按列拼成 Q，令 x=Qy。' },
            { text: '按列的顺序写出各特征值乘 yᵢ² 的和。检查这些系数之和是否等于原矩阵的迹。' },
          ],
          tip: '如果某个特征值为零，换元时仍然需要它对应的向量。',
        },
      ],
    },
    ...EX_5_5.map((q, idx) => ({
      id: `5.5-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '5.5-mastery',
      stage: 'mastery',
      title: '5.5 掌握检测',
      kind: 'mastery',
      questions: QUIZ_5_5,
    },
  ],
};

/* ========================================================================== */
/* 5.6 用配方法化二次型成标准形（考纲补充）                                      */
/* ========================================================================== */
const EX_5_6: ExerciseQuestion[] = [
  {
    id: 'ex-5-6-1',
    sectionId: '5.6',
    type: 'choice',
    title: '不含任何平方项时配方法的破局换元',
    prompt: '用拉格朗日配方法化二次型 f(x₁, x₂, x₃) = 2x₁x₂ + 4x₁x₃ − 6x₂x₃ 为标准形时，由于完全没有平方项，第一步应该做什么可逆换元？',
    options: [
      { id: 'a', text: '令 x₁ = y₁, x₂ = y₁, x₃ = y₃' },
      { id: 'b', text: '令 x₁ = y₁ + y₂, x₂ = y₁ − y₂, x₃ = y₃' },
      { id: 'c', text: '直接令 x₁ = 0 消去交叉项' },
      { id: 'd', text: '无平方项的二次型不能用配方法化为标准形' },
    ],
    correctId: 'b',
    explanation: '利用平方差公式 (y₁+y₂)(y₁−y₂) = y₁² − y₂² 制造平方项，且变换矩阵行列式为 −2 ≠ 0 保证可逆！',
    errorTag: 'logic',
  },
  {
    id: 'ex-5-6-2',
    sectionId: '5.6',
    type: 'choice',
    title: '配方法得到的标准形与规范形',
    prompt: '将 f(x₁, x₂) = x₁² + 4x₁x₂ + 3x₂² 配方得 (x₁ + 2x₂)² − x₂² = y₁² − y₂²。关于这一结果，说法正确的是？',
    options: [
      { id: 'a', text: 'y₁² − y₂² 的系数 1, −1 就是原矩阵 A 的特征值' },
      { id: 'b', text: '配方法得到的标准形系数是唯一的' },
      { id: 'c', text: '变换矩阵 C 是正交矩阵' },
      { id: 'd', text: '规范形为 z₁² − z₂²' },
    ],
    correctId: 'd',
    explanation: '配方法使用的是普通可逆线性变换（不一定是正交变换），因此平方项系数不一定是特征值、也不唯一，但正负项的个数（规范形）是唯一不变的！',
    errorTag: 'concept',
  },
];

const QUIZ_5_6: ExerciseQuestion[] = [
  {
    id: 'quiz-5-6-1',
    sectionId: '5.6',
    type: 'scalar',
    title: '配方后读出剩余平方项系数',
    prompt: '对 f(x₁, x₂) = x₁² + 6x₁x₂ + 11x₂² 配方写成 (x₁ + 3x₂)² + k·x₂²，求常数 k 的值：',
    expected: 2,
    explanation: '展开括号得到 9 份 x₂²，原式有 11 份。因此 k=11−9=2。',
    errorTag: 'calculation',
  },
  {
    id: 'quiz-5-6-negative',
    sectionId: '5.6',
    type: 'scalar',
    title: '负交叉项怎样配方？',
    prompt: '把 x₁² − 8x₁x₂ + 13x₂² 写成 (x₁ + ax₂)² + kx₂²。求剩余系数 k。',
    expected: -3,
    explanation: '2a=−8，所以 a=−4。展开 (x₁−4x₂)² 得到 16 份 x₂²，多出了 3 份。因此 k=13−16=−3。',
    errorTag: 'calculation',
  },
  {
    id: 'quiz-5-6-2',
    sectionId: '5.6',
    type: 'choice',
    title: '校验配方变换的可逆性',
    prompt: '配方得到 f = (x₁ + x₂)² + (x₂ − x₃)²，若设 y₁ = x₁ + x₂, y₂ = x₂ − x₃, 还需要补一个什么方程才能构成三元可逆线性变换？',
    options: [
      { id: 'a', text: '补 y₃ = x₃' },
      { id: 'b', text: '不需要补，只写 y₁ 和 y₂ 就够了' },
      { id: 'c', text: '补 y₃ = x₁ + x₃' },
      { id: 'd', text: '补 y₃ = 0' },
    ],
    correctId: 'a',
    explanation: '三元二次型必须配齐 3 个线性无关的新变量，补 y₃ = x₃ 得上三角行列式 1 ≠ 0；若补 y₃ = x₁ + x₃ 则恰好等于 y₁ − y₂，变换不可逆！',
    errorTag: 'edge-case',
  },
];

const SPEC_5_6: SectionModuleSpec = {
  sectionId: '5.6',
  chapterLabel: '第五章 · §6（考纲补充）',
  title: '用配方法化二次型成标准形',
  subtitle: '不必求特征值：拉格朗日配方法、无平方项破局与规范形',
  sourceNote: '同济第七版 第五章 §6（考纲补充）',
  exercises: EX_5_6,
  quiz: QUIZ_5_6,
  slides: [
    {
      id: '5.6-intuition',
      stage: 'intuition',
      title: '不想费劲解三次特征方程，能像初中配方一样直接化标准形吗？',
      kind: 'prose',
      paragraphs: [
        '如果题目**没有要求**用“正交变换”，只要求“用可逆线性变换化为标准形或求规范形”，我们根本不用去解高次特征方程——直接把含 $x_1$ 的所有项打包配成一个完全平方，就把 $x_1$ 彻底扫出了剩余式子！',
        '这就是拉格朗日（Lagrange）配方法：算起来比正交变换快得多。若最后再把每个正系数吸收进括号变成 $+1$、负系数吸收变成 $-1$，就得到了系数只含 $+1, -1, 0$ 的**规范形**。',
      ],
      highlight: {
        title: '唯一需要注意的两件事',
        body: '① 若遇到完全没有平方项的式子（如 $2x_1x_2 + \\dots$），先令 $x_1 = y_1 + y_2,\\; x_2 = y_1 - y_2$ 凭空造出平方项；② 最后一定要写出完整的可逆变换 $x = Cy$ 并顺手验一下 $|C| \\neq 0$！',
      },
    },
    {
      id: '5.6-lab',
      stage: 'explore',
      title: '亲手配方，消去交叉项',
      kind: 'lab',
      wide: false,
      labId: 'square',
    },
    {
      id: '5.6-definition',
      stage: 'definition',
      kind: 'definition',
      title: '标准形与规范形差在哪里？',
      definitions: [
        {
          title: '标准形只剩平方项',
          body: '用可逆换元消掉所有交叉项，得到的平方和可以带系数。例如 $y_1^2+2y_2^2$ 就是标准形。换元能倒推回原来的变量，才能保证没有丢掉任何方向。',
        },
        {
          title: '规范形再调整每一项的尺度',
          body: '令 $z_1=y_1$、$z_2=\\sqrt{2}y_2$，上式变成 $z_1^2+z_2^2$。一般地，把每个非零系数绝对值的平方根乘进变量，系数只剩 $1$ 或 $-1$。系数为零的变量也要保留在换元关系中。',
        },
      ],
    },
    {
      id: '5.6-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '怎样一次配掉所有含 x₁ 的交叉项？',
      proofTitle: '先匹配中间项',
      steps: [
        {
          id: 'step-1',
          statement: '把其他变量组成的一次式记为 L。把含 x₁ 的部分写成 ax₁²+2x₁L，其中 a 非零。',
          math: 'a(x_1+L/a)^2=ax_1^2+2x_1L+L^2/a',
          reasonTitle: '先匹配中间项',
          reasonDetail: '展开 a(x₁+L/a)² 时，中间项正好是 2x₁L，但多出 L²/a。',
        },
        {
          id: 'step-2',
          statement: '减掉多出来的部分。余下的式子只含其他变量，可以继续配方。',
          math: 'ax_1^2+2x_1L=a(x_1+L/a)^2-L^2/a',
          reasonTitle: '每一步减少一个变量',
          reasonDetail: '令 y₁=x₁+L/a，其余变量先原样保留。由 x₁=y₁−L/a 可知这一步可逆。',
        },
      ],
    },
    {
      id: '5.6-ex1',
      stage: 'examples',
      title: '例题：含平方项的三元二次型配方完整示范（含补齐可逆变换）',
      kind: 'example',
      problem: {
        id: 'exam-5-6-1',
        tag: '期末高频',
        title: '用配方法化 f = x₁² + 2x₂² + 5x₃² + 2x₁x₂ + 2x₁x₃ + 6x₂x₃ 为标准形与规范形',
        questionText: '用配方法将二次型 f = x₁² + 2x₂² + 5x₃² + 2x₁x₂ + 2x₁x₃ + 6x₂x₃ 化为标准形，写出所用可逆线性变换，并写出规范形。',
        hint: '把所有含 x₁ 的项 x₁² + 2x₁(x₂ + x₃) 一次性配成 (x₁ + x₂ + x₃)²，再对剩下的 x₂, x₃ 继续配方。',
        solutionSteps: [
          {
            label: '第一步：把含 x₁ 的全部项一次配净',
            latex: 'f = (x_1 + x_2 + x_3)^2 - (x_2 + x_3)^2 + 2x_2^2 + 5x_3^2 + 6x_2x_3 = (x_1 + x_2 + x_3)^2 + x_2^2 + 4x_2x_3 + 4x_3^2',
            note: '注意减掉展开多出来的 (x₂+x₃)² = x₂² + 2x₂x₃ + x₃²，剩下 x₂² + 4x₂x₃ + 4x₃² 恰好是一个完全平方！',
          },
          {
            label: '第二步：对剩余部分配方',
            latex: 'f = (x_1 + x_2 + x_3)^2 + (x_2 + 2x_3)^2',
          },
          {
            label: '第三步：设 y₁, y₂ 并补齐 y₃ = x₃，反解出 x = Cy',
            latex: '\\begin{cases} y_1 = x_1 + x_2 + x_3 \\\\ y_2 = x_2 + 2x_3 \\\\ y_3 = x_3 \\end{cases} \\iff \\begin{cases} x_1 = y_1 - y_2 + y_3 \\\\ x_2 = y_2 - 2y_3 \\\\ x_3 = y_3 \\end{cases},\\quad f = y_1^2 + y_2^2',
            note: '变换矩阵为上三角、主对角线全 1，|C| = 1 ≠ 0 严格可逆；规范形为 z₁² + z₂²（正惯性指数 p = 2，负惯性指数 q = 0，秩 r = 2）。',
          },
        ],
        pitfall: '配完后看到只剩 2 个平方项，千万不要忘了补写 y₃ = x₃，并且题目问“线性变换 x = Cy”时要反解成用 y 表示 x！',
      },
    },
    {
      id: '5.6-method',
      stage: 'methods',
      kind: 'methods',
      title: '三元二次型怎样逐个配方？',
      items: [
        {
          id: '5.6-guide',
          shortTitle: '配方',
          title: '三元二次型怎样逐个配方？',
          when: '允许使用任意可逆线性变换。',
          steps: [
            { text: '先选一个平方项系数非零的变量，收集所有含它的项。若只有交叉项，先把一对变量换成和与差。' },
            { text: '配出完全平方，减去多出来的项。对剩下的变量重复，直到交叉项消失。' },
            { text: '逐个命名新变量。即使只剩两个平方，三元换元仍要补出第三个独立变量。' },
          ],
          tip: '检查换元矩阵行列式非零，再把各平方展开，比对所有原系数。',
        },
      ],
    },
    ...EX_5_6.map((q, idx) => ({
      id: `5.6-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '5.6-mastery',
      stage: 'mastery',
      title: '5.6 掌握检测',
      kind: 'mastery',
      questions: QUIZ_5_6,
    },
  ],
};

/* ========================================================================== */
/* 5.7 正定二次型（考纲补充）                                                   */
/* ========================================================================== */
const EX_5_7: ExerciseQuestion[] = [
  {
    id: 'ex-5-7-1',
    sectionId: '5.7',
    type: 'choice',
    title: '用顺序主子式判定正定性',
    prompt: '判断下方对称矩阵 A 对应的二次型 f = xᵀAx 是否正定：',
    promptLatex: 'A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 1 & 2 & 1 \\\\ 0 & 1 & 2 \\end{pmatrix}',
    options: [
      { id: 'a', text: '不定' },
      { id: 'b', text: '半正定但不正定' },
      { id: 'c', text: '正定' },
      { id: 'd', text: '负定' },
    ],
    correctId: 'c',
    explanation: '逐阶计算顺序主子式：D₁ = 2 > 0；D₂ = 2×2−1 = 3 > 0；D₃ = 2×3 − 1×2 = 4 > 0，全部严格大于 0，故正定！',
    errorTag: 'calculation',
  },
  {
    id: 'ex-5-7-2',
    sectionId: '5.7',
    type: 'scalar',
    title: '求参数临界值使二次型正定',
    prompt: '若二元二次型 f = 2x₁² + 4x₁x₂ + tx₂² 为正定二次型，其充要条件为 t > k，求临界常数 k 的值：',
    expected: 2,
    explanation: '对称矩阵 A = [[2, 2], [2, t]]。D₁ = 2 > 0 已成立；要求 D₂ = 2t − 4 > 0 ⟹ t > 2，故临界值 k = 2。',
    errorTag: 'calculation',
  },
];

const QUIZ_5_7: ExerciseQuestion[] = [
  {
    id: 'quiz-5-7-minors',
    sectionId: '5.7',
    type: 'matrix',
    title: '逐阶计算，再判断正定性',
    prompt: '从左上角逐阶取方块，计算三个顺序主子式。根据结果判断矩阵是否正定，正定填 1，其余填 0。',
    fieldLabels: ['D₁', 'D₂', 'D₃', '是否正定'],
    promptLatex: 'A=\\begin{pmatrix}2&1&0\\\\1&2&2\\\\0&2&2\\end{pmatrix}',
    expected: [[2, 3, -2, 0]],
    explanation: 'D₁=2，D₂=2×2−1=3。按第一行展开得 D₃=2×(4−4)−1×(2−0)=−2。第三个顺序主子式为负，故不正定。最后一格填 0。',
  },
  {
    id: 'quiz-5-7-1',
    sectionId: '5.7',
    type: 'choice',
    title: '哪些条件能保证矩阵正定？',
    prompt: '设 A 为 n 阶实对称矩阵，下列条件中哪一个【不是】“A 为正定矩阵”的充要条件？',
    options: [
      { id: 'a', text: 'A 的全部特征值都严格大于 0' },
      { id: 'b', text: '行列式 |A| > 0 且主对角线元素全大于 0' },
      { id: 'c', text: 'A 的各阶顺序主子式全部大于 0（D₁>0, D₂>0, …, Dₙ>0）' },
      { id: 'd', text: '存在可逆矩阵 C 使 A = CᵀC（即 A 与单位阵 E 合同）' },
    ],
    correctId: 'b',
    explanation: '取主对角线全为 1、其余元素全为 2 的三阶矩阵。它的行列式为 5，但二阶顺序主子式为 1−4 = −3。代入 x=(1,−1,0)ᵀ 还会得到 xᵀAx=−2，因此不能只检查对角元和整个行列式。',
    errorTag: 'edge-case',
  },
  {
    id: 'quiz-5-7-2',
    sectionId: '5.7',
    type: 'choice',
    title: '惯性定理：不同标准形之间什么绝不会变？',
    prompt: '把同一个实二次型分别用正交变换和拉格朗日配方法化为两个不同的标准形，两者之间必然相同的是？',
    options: [
      { id: 'a', text: '每个平方项的具体数值系数' },
      { id: 'b', text: '变换矩阵的行列式' },
      { id: 'c', text: '所有特征向量的坐标' },
      { id: 'd', text: '正平方项个数 p 与负平方项个数 q（正负惯性指数）' },
    ],
    correctId: 'd',
    explanation: '西尔维斯特惯性定理：无论采用哪种可逆线性变换化为标准形，正平方项个数 p 和负平方项个数 q 是二次型的固有几何不变量，唯一确定！',
    errorTag: 'concept',
  },
];

const SPEC_5_7: SectionModuleSpec = {
  sectionId: '5.7',
  chapterLabel: '第五章 · §7（考纲补充）',
  title: '正定二次型',
  subtitle: '惯性定理、正定几何直觉与顺序主子式判定法',
  sourceNote: '同济第七版 第五章 §7（考纲补充）',
  exercises: EX_5_7,
  quiz: QUIZ_5_7,
  slides: [
    {
      id: '5.7-intuition',
      stage: 'intuition',
      title: '怎样不画图、不求特征值，一眼判断一个多变量函数是不是“严格开口向上的碗”？',
      kind: 'prose',
      paragraphs: [
        '在微积分极值、最优化和力学稳定性分析中，我们最关心能量函数 $f(x) = x^T A x$ 是否对**一切非零向量** $x \\neq 0$ 都严格满足 $f(x) > 0$——几何上它像一只在原点取唯一最低点、四面八方严格向上弯的“碗”（等高线是封闭椭圆），这就是**正定二次型**。',
        '对实对称矩阵，可以从左上角开始依次截取 1 阶、2 阶、直到 n 阶的方块。它们的行列式叫作**顺序主子式**。西尔维斯特判据告诉我们，所有这些数都严格大于零，恰好等价于正定。',
      ],
      highlight: {
        title: '沿一根坐标轴检查正定性',
        body: '对角化后，每个非零向量都要使函数值为正。只要有一个系数为零或负数，沿那一根坐标轴取一个非零向量，就会得到零或负数。',
      },
    },
    {
      id: '5.7-lab',
      stage: 'explore',
      title: '切换正定椭圆、不定双曲线与半正定退化，核对顺序主子式 D₁, D₂ 与惯性指数',
      kind: 'lab',
      labId: 'quadratic-contour',
    },
    {
      id: '5.7-def',
      stage: 'definition',
      title: '惯性定理与正定矩阵五个充要条件（压轴总表）',
      kind: 'definition',
      definitions: [
        {
          label: '定理 9（惯性定理）',
          title: '正负惯性指数与合同判据',
          body: '实二次型的正惯性指数 $p$ 与负惯性指数 $q$ 唯一确定，且 $p + q = R(A)$。两个同阶实对称矩阵合同 $\\iff$ 它们有相同的正、负惯性指数（即相同个数的正、负特征值）。',
        },
        {
          label: '定理 10（西尔维斯特判据）',
          title: '实对称矩阵 A 正定的五个充要条件',
          body: '① 对任意 $x\\neq 0$ 有 $x^TAx > 0$；② 正惯性指数 $p = n$；③ 全部特征值 $\\lambda_i > 0$；④ 与单位阵 $E$ 合同（存在可逆阵 $C$ 使 $A = C^TC$）；⑤ 各阶顺序主子式全大于零：',
          math: 'D_1 = a_{11} > 0,\\quad D_2 = \\begin{vmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\end{vmatrix} > 0,\\quad \\dots,\\quad D_n = |A| > 0',
        },
      ],
      pitfalls: [
        {
          title: '不要把“正定”和“行列式大于 0”混为一谈！',
          body: '正定要求**全部**顺序主子式都严格大于 0；同时正定必推出主对角线元素 $a_{ii} > 0$ 且 $|A| > 0$，但反过来不充分！',
        },
      ],
    },
    {
      id: '5.7-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '二阶正定为什么要检查两个顺序主子式？',
      proofTitle: '用上一节的方法',
      steps: [
        {
          id: 'step-1',
          statement: '先取 (1,0)ᵀ 代入，正定要求 a>0。接着把二次型配方。',
          math: 'a(x_1+\\tfrac ba x_2)^2+\\tfrac{ac-b^2}{a}x_2^2',
          reasonTitle: '用上一节的方法',
          reasonDetail: '原式是 ax₁²+2bx₁x₂+cx₂²。配方后第二项的系数为 c−b²/a。',
        },
        {
          id: 'step-2',
          statement: '若 ac−b² 不为正，取 x₂=1、x₁=−b/a，第一项为零，第二项就暴露了问题。',
          reasonTitle: '必要性',
          reasonDetail: '这个向量非零，但函数值小于或等于零，所以无法正定。',
        },
        {
          id: 'step-3',
          statement: '若两个系数都为正，两项同时为零就只能有 x₁=x₂=0。',
          math: 'D_1=a>0,\\qquad D_2=ac-b^2>0',
          reasonTitle: '充分性',
          reasonDetail: '于是对任何非零向量，至少一个平方项严格为正。这说明二阶情形检查以下两个数就够了。',
        },
      ],
    },
    {
      id: '5.7-ex1',
      stage: 'examples',
      title: '例题：用顺序主子式确定参数 t 的正定取值范围（考研经典）',
      kind: 'example',
      problem: {
        id: 'exam-5-7-1',
        tag: '考研真题风格',
        title: '求实数 t 的范围使三元二次型正定',
        questionText: '确定实数 t 的取值范围，使二次型 f(x₁, x₂, x₃) = x₁² + 2x₂² + tx₃² + 2x₁x₂ + 2x₁x₃ 为正定二次型。',
        hint: '先写实对称矩阵 A，再逐一列出 D₁ > 0、D₂ > 0、D₃ > 0 三个不等式求交集！',
        solutionSteps: [
          {
            label: '写出二次型的对称矩阵 A（交叉项系数除以 2）',
            latex: 'A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 0 \\\\ 1 & 0 & t \\end{pmatrix}',
          },
          {
            label: '逐阶计算三个顺序主子式并令其全大于 0',
            latex: 'D_1 = 1 > 0,\\qquad D_2 = \\begin{vmatrix} 1 & 1 \\\\ 1 & 2 \\end{vmatrix} = 1 > 0,\\qquad D_3 = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 0 \\\\ 1 & 0 & t \\end{vmatrix} = t - 2 > 0',
            note: '算 D₃：按第 3 行展开，1×(0−2) + t×(2−1) = t − 2。',
          },
          {
            label: '得出充要范围',
            latex: 'D_1 > 0,\\; D_2 > 0,\\; D_3 > 0 \\iff t > 2',
          },
        ],
        pitfall: '算顺序主子式前务必先确认写出的是对称矩阵 A（交叉项要除 2）；若某题 D₁ 或 D₂ 也含参数，三个不等式必须取交集，绝不能只算 D₃！',
      },
    },
    {
      id: '5.7-method',
      stage: 'methods',
      kind: 'methods',
      title: '含参数的正定范围怎样求？',
      items: [
        {
          id: '5.7-guide',
          shortTitle: '判正定',
          title: '含参数的正定范围怎样求？',
          when: '实对称矩阵或已经写成对称矩阵的二次型。',
          steps: [
            { text: '从左上角取 1 阶、2 阶直至 n 阶的方块，各算一个行列式。' },
            { text: '分别解出每个顺序主子式严格大于零时的参数范围。' },
            { text: '取所有范围的交集。代入一个范围内的值检查，再代入边界看哪一阶变为零。' },
          ],
          tip: '若某个顺序主子式为零，只能先判定不正定。还需要额外判断才能区分半正定与不定。',
        },
      ],
    },
    ...EX_5_7.map((q, idx) => ({
      id: `5.7-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '5.7-mastery',
      stage: 'mastery',
      title: '5.7 掌握检测',
      kind: 'mastery',
      questions: QUIZ_5_7,
    },
  ],
};

export const CH5_EXT_MODULES: SectionModuleSpec[] = [SPEC_5_4, SPEC_5_5, SPEC_5_6, SPEC_5_7];
