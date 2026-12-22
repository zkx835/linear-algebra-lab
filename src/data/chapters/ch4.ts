import type { ExerciseQuestion } from '@/components/learning/InteractiveBuildingBlocks';
import type { SectionModuleSpec } from '@/data/sectionTypes';

/* ========================================================================== */
/* 4.1 向量组及其线性组合                                                      */
/* ========================================================================== */
const EX_4_1: ExerciseQuestion[] = [
  {
    id: 'ex-4-1-1',
    sectionId: '4.1',
    type: 'augmented-rank',
    title: '判定 β 能否由 α₁, α₂ 线性表示',
    prompt: '将 α₁=(1, 2, 1)ᵀ, α₂=(2, 5, 3)ᵀ 与目标向量 β=(1, 1, 0)ᵀ 拼成增广矩阵 (A | β)，求 R(A)、R(A|β) 并判断 β 能否由 α₁, α₂ 线性表示（“有解”代表能线性表示）：',
    promptLatex: '(A \\mid \\beta) = \\left(\\begin{array}{cc|c} 1 & 2 & 1 \\\\ 2 & 5 & 1 \\\\ 1 & 3 & 0 \\end{array}\\right)',
    expectedRankA: 2,
    expectedRankAug: 2,
    expectedSolvable: true,
    explanation:
      'r₂−2r₁ 得 (0,1|−1)，r₃−r₁ 得 (0,1|−1)，r₃−r₂ 得全零行。故 R(A)=R(A|β)=2，能线性表示（且具体表示式为 β = 3α₁ − α₂）。',
    errorTag: 'calculation',
  },
  {
    id: 'ex-4-1-2',
    sectionId: '4.1',
    type: 'choice',
    title: '向量组等价的三秩相等判据',
    prompt: '设有两个同维向量组 A 与 B，下列哪一个条件是“向量组 A 与向量组 B 等价”的充要条件？',
    options: [
      { id: 'a', text: 'R(A) = R(B)（仅两矩阵秩相等就够）' },
      { id: 'b', text: 'A 与 B 所含向量个数必须相同' },
      { id: 'c', text: '矩阵 A 与 B 同型' },
      { id: 'd', text: 'R(A) = R(B) = R(A, B)' },
    ],
    correctId: 'd',
    explanation: '只满足 R(A)=R(B) 叫矩阵等价，但两个向量组张成的子空间可能根本不同（例如 x 轴与 y 轴）；必须三秩相等 R(A)=R(B)=R(A,B) 才能互相线性表示。',
    errorTag: 'concept',
  },
];

const QUIZ_4_1: ExerciseQuestion[] = [
  {
    id: 'quiz-4-1-1',
    sectionId: '4.1',
    type: 'scalar',
    title: '求线性表示的参数条件',
    prompt: '已知 β = (1, 2, a)ᵀ 能由 α₁ = (1, 0, 1)ᵀ, α₂ = (0, 1, 2)ᵀ 线性表示，求实数 a 的值：',
    expected: 5,
    explanation: '由前两分量直接得系数 k₁ = 1, k₂ = 2，代入第 3 分量得 a = 1×1 + 2×2 = 5。',
    errorTag: 'calculation',
  },
  {
    id: 'quiz-4-1-2',
    sectionId: '4.1',
    type: 'choice',
    title: '矩阵乘法视角下的线性表示',
    prompt: '若矩阵等式 B = AC 成立，则下面哪种说法一定正确？',
    options: [
      { id: 'a', text: 'B 的列向量组可由 A 的列向量组线性表示，且 R(B) ≤ R(A)' },
      { id: 'b', text: 'A 的列向量组可由 B 的列向量组线性表示' },
      { id: 'c', text: 'B 的行向量组可由 A 的行向量组线性表示' },
      { id: 'd', text: 'R(B) = R(A)' },
    ],
    correctId: 'a',
    explanation: '左乘矩阵决定列表示：B 的每一列都是 A 各列的线性组合（系数在 C 的对应列）；而 B 的每一行是 C 各行的线性组合。',
    errorTag: 'concept',
  },
];

const SPEC_4_1: SectionModuleSpec = {
  sectionId: '4.1',
  chapterLabel: '第四章 · §1',
  title: '向量组及其线性组合',
  subtitle: '用向量拼出目标向量、方程组列视角与向量组等价',
  sourceNote: '同济第七版 第四章 §1（课件同步）',
  exercises: EX_4_1,
  quiz: QUIZ_4_1,
  slides: [
    {
      id: '4.1-intuition',
      stage: 'intuition',
      title: '“向量 β 能否由 α₁, α₂ 线性表示”其实就是换个说法问 Ax = b 有没有解？',
      kind: 'prose',
      paragraphs: [
        '把 3.3 的方程组 $Ax = b$ 按列写开：$x_1\\alpha_1 + x_2\\alpha_2 + \\cdots + x_m\\alpha_m = \\beta$。问“能不能找到系数 $x_1,\\dots,x_m$ 把 $\\alpha_1,\\dots,\\alpha_m$ 拼成 $\\beta$”，和问“增广矩阵 $(A\\mid \\beta)$ 对应的方程组有没有解”是完完全全的同一件事！',
        '几何上，$\\alpha_1, \\alpha_2$ 的所有线性组合铺成了它们“张成的空间”。目标 $\\beta$ 落在这个空间里就能拼出来；落到空间外面（比如两向量共线，目标在线外）就拼不出来。',
      ],
      highlight: {
        title: '一键打通第 3 章与第 4 章',
        body: '$\\beta$ 可由 $\\alpha_1,\\dots,\\alpha_m$ 线性表示 $\\iff$ 方程组 $Ax=\\beta$ 有解 $\\iff R(A) = R(A\\mid \\beta)$。',
      },
    },
    {
      id: '4.1-lab',
      stage: 'explore',
      title: '调节系数 k₁, k₂ 拼出目标向量 b，再切到共线反例体验“够不到”',
      kind: 'lab',
      labId: 'vector-span',
    },
    {
      id: '4.1-def',
      stage: 'definition',
      title: '线性表示、向量组等价与三秩相等定理',
      kind: 'definition',
      definitions: [
        {
          label: '核心定理 1–3',
          title: '单向量表示、向量组表示与等价',
          body: '① 单个向量 $\\beta$ 可由 $A$ 线性表示 $\\iff R(A) = R(A, \\beta)$。② 向量组 $B$ 可由 $A$ 线性表示 $\\iff$ 矩阵方程 $AX = B$ 有解 $\\iff R(A) = R(A, B)$（推论：$R(B) \\le R(A)$，说明“能被别人表示的组，秩不会更大”）。③ 两组能互相线性表示叫向量组等价：',
          math: 'A \\text{ 与 } B \\text{ 向量组等价} \\iff R(A) = R(B) = R(A, B)',
        },
      ],
      pitfalls: [
        {
          title: '矩阵等价 ≠ 向量组等价！',
          body: '两个同型矩阵只要 $R(A)=R(B)$ 就叫矩阵等价；但两个向量组等价要求它们张成同一个子空间，必须补上第三个等号 $= R(A, B)$！',
        },
      ],
    },
    {
      id: '4.1-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '为什么线性表示可以用增广矩阵来判断？',
      proofTitle: '按分量相等',
      steps: [
        {
          id: 'step-1',
          statement: '把向量按列放入 A，把要找的系数排成一列 x。',
          math: 'x_1\\alpha_1+\\cdots+x_m\\alpha_m=\\beta\\iff Ax=\\beta',
          reasonTitle: '按分量相等',
          reasonDetail: '每一个分量给出一个方程。两个向量相等，要求所有分量同时相等。',
        },
        {
          id: 'step-2',
          statement: '检查最后一列是否引入新主元。',
          math: 'R(A)=R(A\\mid\\beta)',
          reasonTitle: '沿用 3.3 的有解条件',
          reasonDetail: '有解时，每一组解都是一组表示系数。若增加主元，就有一个分量条件与其他条件冲突。',
        },
      ],
    },
    {
      id: '4.1-ex1',
      stage: 'examples',
      title: '例题：同时判定能否线性表示并求出全部表示系数',
      kind: 'example',
      problem: {
        id: 'exam-4-1-1',
        tag: '基础巩固',
        title: '把 β 写成 α₁, α₂, α₃ 的线性组合',
        questionText: '设 α₁=(1, 1, 1)ᵀ, α₂=(1, 2, 3)ᵀ, α₃=(1, 3, 5)ᵀ，判断 β=(2, 3, 4)ᵀ 能否由它们线性表示；若能，写出全部表示式。',
        hint: '把 α₁, α₂, α₃, β 竖着排成增广矩阵做行最简形，解出 (x₁, x₂, x₃)ᵀ 即可。',
        solutionSteps: [
          {
            label: '拼成增广矩阵 (α₁, α₂, α₃ | β) 并化行最简形',
            latex: '\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\\\ 1 & 2 & 3 & 3 \\\\ 1 & 3 & 5 & 4 \\end{array}\\right) \\to \\left(\\begin{array}{ccc|c} 1 & 0 & -1 & 1 \\\\ 0 & 1 & 2 & 1 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right)',
          },
          {
            label: '比较两个秩并读出通解',
            latex: 'R(A) = R(A \\mid \\beta) = 2 < 3 \\implies \\begin{cases} x_1 = 1 + c \\\\ x_2 = 1 - 2c \\\\ x_3 = c \\end{cases}',
            note: '因为有自由变量 c，所以表示法不唯一：β = (1+c)α₁ + (1−2c)α₂ + cα₃（c 为任意实数）。这也自然引出下一节的问题：为什么会有多余的自由度？因为 α₁, α₂, α₃ 内部存在冗余（线性相关）！',
          },
        ],
        pitfall: '写增广矩阵时，千万要把题干给的行形式向量“竖着放成列”，绝不能横着放成行！',
      },
    },
    {
      id: '4.1-method',
      stage: 'methods',
      kind: 'methods',
      title: '怎样判断目标向量能否拼出来？',
      items: [
        {
          id: '4.1-guide',
          shortTitle: '求表示系数',
          title: '怎样判断目标向量能否拼出来？',
          when: '给出若干向量和目标 β，要求线性表示。',
          steps: [
            { text: '把可用向量按列排成 A，把 β 放到竖线右侧。' },
            { text: '消元检查有无矛盾行。有解时把每个未知数理解为对应列的倍数。' },
            { text: '若有自由变量，取零先得到一种表示，再保留参数写出全部表示。' },
          ],
          tip: '把各列按所求系数相加，逐个分量与 β 比较。',
        },
      ],
    },
    ...EX_4_1.map((q, idx) => ({
      id: `4.1-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '4.1-mastery',
      stage: 'mastery',
      title: '4.1 掌握检测',
      kind: 'mastery',
      questions: QUIZ_4_1,
    },
  ],
};

/* ========================================================================== */
/* 4.2 向量组的线性相关性                                                      */
/* ========================================================================== */
const EX_4_2: ExerciseQuestion[] = [
  {
    id: 'ex-4-2-1',
    sectionId: '4.2',
    type: 'scalar',
    title: '求参数使 3 个三维向量线性相关',
    prompt: '已知向量 α₁=(1, 2, 1)ᵀ, α₂=(2, 5, 3)ᵀ, α₃=(1, 1, t)ᵀ 线性相关，求实数 t 的值：',
    expected: 0,
    explanation:
      '3 个 3 维向量线性相关 ⟺ 它们拼成的 3 阶行列式 |α₁, α₂, α₃| = 0。展开：1(5t−3) − 2(2t−3) + 1(2−5) = 5t−3−4t+6−3 = t = 0，故 t = 0。',
    errorTag: 'calculation',
  },
  {
    id: 'ex-4-2-2',
    sectionId: '4.2',
    type: 'choice',
    title: '部分与整体相关性推论辨析',
    prompt: '关于向量组线性相关性的推论，下面哪一句话是正确的？',
    options: [
      { id: 'a', text: '整体相关 ⟹ 任意部分必相关' },
      { id: 'b', text: '部分无关 ⟹ 整体必无关' },
      { id: 'c', text: '部分相关 ⟹ 整体必相关；整体无关 ⟹ 任意部分必无关' },
      { id: 'd', text: '4 个 3 维向量有可能线性无关' },
    ],
    correctId: 'c',
    explanation: '口诀“部分相关则整体相关，整体无关则部分无关；个数大于维数必相关（以少表多，多必相关）”。',
    errorTag: 'concept',
  },
];

const QUIZ_4_2: ExerciseQuestion[] = [
  {
    id: 'quiz-4-2-dependence',
    sectionId: '4.2',
    type: 'scalar',
    title: '用线性相关求参数',
    prompt: '向量 (2, 3)ᵀ 和 (6, t)ᵀ 线性相关。求 t。',
    expected: 9,
    explanation: '两向量都非零，线性相关时一个必是另一个的倍数。第一分量从 2 变为 6，倍数为 3，所以第二分量也要乘 3，得到 9。',
  },
  {
    id: 'quiz-4-2-1',
    sectionId: '4.2',
    type: 'choice',
    title: '抽象向量组无关性判定（过渡矩阵法）',
    prompt: '已知 α₁, α₂, α₃ 线性无关，判断向量组 β₁ = α₁ + α₂, β₂ = α₂ + α₃, β₃ = α₃ + α₁ 的线性相关性：',
    options: [
      { id: 'a', text: '线性无关（过渡矩阵行列式为 2 ≠ 0）' },
      { id: 'b', text: '线性相关（过渡矩阵行列式为 0）' },
      { id: 'c', text: '与 α₁, α₂, α₃ 的维数有关' },
      { id: 'd', text: '无法判定' },
    ],
    correctId: 'a',
    explanation: '(β₁, β₂, β₃) = (α₁, α₂, α₃)C，其中 C = [[1,0,1],[1,1,0],[0,1,1]]，计算 |C| = 1+1 = 2 ≠ 0，故 C 可逆，β₁, β₂, β₃ 线性无关。',
    errorTag: 'logic',
  },
  {
    id: 'quiz-4-2-2',
    sectionId: '4.2',
    type: 'choice',
    title: '接长无关与截短相关',
    prompt: '若一组三维向量 α₁, α₂ 已经线性无关，现在给每个向量底部各追加第 4 个分量变成四维向量 α₁\', α₂\'，则新向量组：',
    options: [
      { id: 'a', text: '可能变成线性相关' },
      { id: 'b', text: '只有追加的分量非零时才无关' },
      { id: 'c', text: '一定变成线性相关' },
      { id: 'd', text: '一定仍然线性无关' },
    ],
    correctId: 'd',
    explanation: '若 k₁α₁\' + k₂α₂\' = 0，单看前 3 个分量已有 k₁α₁ + k₂α₂ = 0，由原无关性立刻得 k₁ = k₂ = 0！口诀：“原无关，加分量（接长）仍无关”。',
    errorTag: 'concept',
  },
];

const SPEC_4_2: SectionModuleSpec = {
  sectionId: '4.2',
  chapterLabel: '第四章 · §2',
  title: '向量组的线性相关性',
  subtitle: '冗余判定四位一体等价链与抽象向量组证明双法',
  sourceNote: '同济第七版 第四章 §2（课件同步）',
  exercises: EX_4_2,
  quiz: QUIZ_4_2,
  slides: [
    {
      id: '4.2-intuition',
      stage: 'intuition',
      title: '给你的 3 个向量里，是不是有一个“纯属多余”？',
      kind: 'prose',
      paragraphs: [
        '假设手里有 3 根三维向量，其中第 3 根正好等于前两根相加：$\\alpha_3 = \\alpha_1 + \\alpha_2$。删掉 $\\alpha_3$ 后，能张成的空间丝毫没变——这种“队伍里存在多余队员（至少有一个能被其余线性表示）”的现象，就叫线性相关。',
        '反过来，谁也替代不了谁，把每个向量都删不得，就是线性无关。用方程写出来：如果 $k_1\\alpha_1 + \\dots + k_m\\alpha_m = 0$ 只能取全零系数 $k_1=\\dots=k_m=0$，说明谁都凑不出别人，线性无关！',
      ],
      highlight: {
        title: '几何直觉一览',
        body: '2 个向量相关 $\\iff$ 共线（成比例）；3 个向量相关 $\\iff$ 共面；在 $n$ 维空间里只要塞进超过 $n$ 个向量（$m > n$），空间装不下，必出现冗余（必然线性相关）！',
      },
    },
    {
      id: '4.2-lab',
      stage: 'explore',
      title: '切换四组向量，对比秩 R(A) 与向量个数 m 的关系',
      kind: 'lab',
      labId: 'linear-independence',
    },
    {
      id: '4.2-def',
      stage: 'definition',
      title: '怎样用方程组和秩判断线性相关？',
      kind: 'definition',
      definitions: [
        {
          label: '核心等价链（m 个向量构成矩阵 A）',
          title: '一条链打通所有考法',
          body: '向量组 $\\alpha_1,\\dots,\\alpha_m$ 线性相关 $\\iff$ 存在不全为零的 $k_1,\\dots,k_m$ 使 $\\sum k_i\\alpha_i = 0$ $\\iff$ 齐次方程组 $Ax=0$ 有非零解 $\\iff R(A) < m$（当 $m=n$ 方阵时 $\\iff |A| = 0$）。',
          math: '\\text{线性无关} \\iff R(A) = m \\quad (\\text{方阵时 } \\iff |A| \\neq 0)',
        },
        {
          label: '高频四大推论',
          title: '零向量、部分整体、维数比较、唯一表示',
          body: '① 含零向量必相关；② 部分相关⟹整体相关，整体无关⟹部分无关；③ 个数 $>$ 维数（$m>n$）必相关；④ 若 $\\alpha_1,\\dots,\\alpha_m$ 无关而加进 $\\beta$ 后相关，则 $\\beta$ 可由 $\\alpha_1,\\dots,\\alpha_m$ 唯一线性表示。',
        },
      ],
    },
    {
      id: '4.2-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '为什么有一个向量多余，整个向量组就相关？',
      proofTitle: '检查系数',
      steps: [
        {
          id: 'step-1',
          statement: '假如第三个向量能由前两个表示，把它移到等号左边。',
          math: '\\alpha_3=2\\alpha_1-\\alpha_2\\Rightarrow 2\\alpha_1-\\alpha_2-\\alpha_3=0',
          reasonTitle: '检查系数',
          reasonDetail: '第三个向量的系数为 −1，保证这组系数不全为零。',
        },
        {
          id: 'step-2',
          statement: '反过来，从不全为零的系数中挑一个非零的，移项再除以它。',
          math: 'k_3\\ne0\\Rightarrow\\alpha_3=-\\frac{k_1}{k_3}\\alpha_1-\\frac{k_2}{k_3}\\alpha_2',
          reasonTitle: '只有非零系数能作除数',
          reasonDetail: '若第三个系数恰好为零，就换一个非零系数来解。至少能选出一个。',
        },
      ],
    },
    {
      id: '4.2-ex1',
      stage: 'examples',
      title: '例题：抽象向量组相关性证明的两种标准模板',
      kind: 'example',
      problem: {
        id: 'exam-4-2-1',
        tag: '考研真题风格',
        title: '已知 α₁, α₂, α₃ 线性无关，判断 β₁=α₁−α₂, β₂=α₂−α₃, β₃=α₃−α₁ 的相关性',
        questionText: '设向量组 α₁, α₂, α₃ 线性无关，试判断 β₁ = α₁ − α₂，β₂ = α₂ − α₃，β₃ = α₃ − α₁ 是否线性相关。',
        hint: '既可以用“定义法”（设 k₁β₁+k₂β₂+k₃β₃=0 看系数），也可以直接写出过渡矩阵 C 算行列式 |C|！',
        solutionSteps: [
          {
            label: '方法一（定义法）：直接把三个式子相加观察',
            latex: '\\beta_1 + \\beta_2 + \\beta_3 = (\\alpha_1 - \\alpha_2) + (\\alpha_2 - \\alpha_3) + (\\alpha_3 - \\alpha_1) = 0',
            note: '找到了不全为零的系数 k₁=1, k₂=1, k₃=1 使 k₁β₁+k₂β₂+k₃β₃=0，直接判定线性相关！',
          },
          {
            label: '方法二（矩阵过渡法，通杀任意线性组合）：写成 B = AC',
            latex: '(\\beta_1, \\beta_2, \\beta_3) = (\\alpha_1, \\alpha_2, \\alpha_3)\\begin{pmatrix} 1 & 0 & -1 \\\\ -1 & 1 & 0 \\\\ 0 & -1 & 1 \\end{pmatrix} = A C',
            note: '注意 C 的每一列对应一个 β 的系数！算行列式 |C| = 0（每列之和全为 0），故 R(B) ≤ R(C) < 3，必线性相关。',
          },
        ],
        pitfall: '写过渡矩阵 C 时，如果把 β 的系数横着写成行而不是竖着写成列，得到的是 C 的转置。两者行列式相同，判断相关性时可能察觉不到错误，但代回 B = AC 就会发现列向量对不上。βᵢ 的系数应放在 C 的第 i 列。',
      },
    },
    {
      id: '4.2-method',
      stage: 'methods',
      kind: 'methods',
      title: '什么时候可以直接用行列式？',
      items: [
        {
          id: '4.2-guide',
          shortTitle: '相关性',
          title: '什么时候可以直接用行列式？',
          when: '判断 m 个 n 维向量是否线性相关。',
          steps: [
            { text: '先看有没有零向量或成比例的两列。若有，立即得到相关。' },
            { text: '若 m>n，列数超过最大可能的秩，必相关。若 m=n，可算行列式，非零即无关。' },
            { text: '其他情况把向量按列排成矩阵。每列都有主元才线性无关。' },
          ],
          tip: '向量个数少于维数时，也可能存在重复的方向。',
        },
      ],
    },
    ...EX_4_2.map((q, idx) => ({
      id: `4.2-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '4.2-mastery',
      stage: 'mastery',
      title: '4.2 掌握检测',
      kind: 'mastery',
      questions: QUIZ_4_2,
    },
  ],
};

/* ========================================================================== */
/* 4.3 向量组的秩                                                              */
/* ========================================================================== */
const EX_4_3: ExerciseQuestion[] = [
  {
    id: 'ex-4-3-1',
    sectionId: '4.3',
    type: 'subspace-vectors',
    mode: 'maximal-independent',
    title: '从原向量中选一个极大线性无关组',
    prompt: '已知向量组 α₁=(1, 2, 1)ᵀ, α₂=(2, 4, 2)ᵀ, α₃=(1, 3, 2)ᵀ, α₄=(0, 1, 1)ᵀ 的秩为 2。请从中任选 2 个原向量组成一个极大线性无关组（顺序不限）：',
    matrixData: [
      [1, 2, 1],
      [2, 4, 2],
      [1, 3, 2],
      [0, 1, 1],
    ],
    vectorCount: 2,
    vectorDim: 3,
    explanation:
      '对 A=(α₁,α₂,α₃,α₄) 作行最简形得主元列为第 1、3 列，故 (α₁, α₃) 是一个极大无关组（α₁, α₄ 或 α₂, α₃ 等任意 2 个不共线列向量同样正确）。',
    errorTag: 'logic',
  },
  {
    id: 'ex-4-3-2',
    sectionId: '4.3',
    type: 'scalar',
    title: '求 4 个三维向量组的秩',
    prompt: '求向量组 α₁=(1, 1, 2)ᵀ, α₂=(2, 2, 4)ᵀ, α₃=(1, 2, 3)ᵀ, α₄=(2, 3, 5)ᵀ 的秩：',
    expected: 2,
    explanation:
      'α₂ = 2α₁、α₄ = α₁ + α₃，且 α₁ 与 α₃ 不成比例，因此极大无关组含 2 个向量，向量组的秩为 2。',
    errorTag: 'calculation',
  },
];

const QUIZ_4_3: ExerciseQuestion[] = [
  {
    id: 'quiz-4-3-basis',
    sectionId: '4.3',
    type: 'subspace-vectors',
    mode: 'maximal-independent',
    title: '选出极大线性无关组',
    prompt: '从 (1,0,1)ᵀ、(0,1,1)ᵀ、(1,1,2)ᵀ、(2,0,2)ᵀ 中选出一个极大线性无关组。填入所选的两个原向量。',
    matrixData: [[1, 0, 1], [0, 1, 1], [1, 1, 2], [2, 0, 2]],
    vectorCount: 2,
    vectorDim: 3,
    explanation: '前两个向量不成比例。第三个是它们的和，第四个是第一个的两倍，故秩为 2。任选两个不成比例的原向量即可。',
  },
  {
    id: 'quiz-4-3-1',
    sectionId: '4.3',
    type: 'choice',
    title: '初等行变换到底保什么、不保什么？',
    prompt: '把列向量组拼成矩阵 A，对 A 做初等行变换化为行最简形 B 后，下面说法正确的是？',
    options: [
      { id: 'a', text: '可以直接拿 B 的主元列当作原向量组 A 的极大无关组' },
      { id: 'b', text: 'A 与 B 的列向量组具有完全相同的线性关系' },
      { id: 'c', text: 'A 的列秩和行秩可能不相等' },
      { id: 'd', text: '极大无关组一定是唯一的' },
    ],
    correctId: 'b',
    explanation: '行变换不改变齐次方程 Ax=0 的解，所以列的线性关系丝毫不变，但列向量本身已经变了！因此最后一定要回到原矩阵 A 取对应列作为极大无关组。',
    errorTag: 'edge-case',
  },
  {
    id: 'quiz-4-3-2',
    sectionId: '4.3',
    type: 'choice',
    title: '三秩相等定理',
    prompt: '设 A 是 3×5 矩阵，已知它的行向量组的秩为 2，则它的列向量组的秩为？',
    options: [
      { id: 'a', text: '2' },
      { id: 'b', text: '3' },
      { id: 'c', text: '5' },
      { id: 'd', text: '无法确定' },
    ],
    correctId: 'a',
    explanation: '同济核心定理：任何矩阵的行秩、列秩与矩阵的秩永远严格相等。',
    errorTag: 'concept',
  },
];

const SPEC_4_3: SectionModuleSpec = {
  sectionId: '4.3',
  chapterLabel: '第四章 · §3',
  title: '向量组的秩',
  subtitle: '剔除冗余留下“骨架”：极大线性无关组与三秩相等',
  sourceNote: '同济第七版 第四章 §3（课件同步）',
  exercises: EX_4_3,
  quiz: QUIZ_4_3,
  slides: [
    {
      id: '4.3-intuition',
      stage: 'intuition',
      title: '一堆有冗余的向量里，如何挑出最精简的“核心骨架”？',
      kind: 'prose',
      paragraphs: [
        '如果 4 个向量里有些是多余的，我们把多余的逐个剔除，直到留下的部分自身线性无关、但再塞回任何一个原向量都会变相关——这个“不能再扩充的精简代表队”，就是极大线性无关组。',
        '极大无关组虽然选法不唯一（就像在平面里可以任选两根不共线的向量），但所含向量的个数是唯一不变的，这个数就是向量组的秩！而且它恰好等于把它们拼成矩阵后算出的矩阵的秩。',
      ],
      highlight: {
        title: '为什么初等行变换能一箭双雕？',
        body: '对矩阵 $A=(\\alpha_1,\\dots,\\alpha_m)$ 做初等行变换化为行最简形 $B$，虽然列向量的数值变了，但齐次方程 $Ax=0$ 和 $Bx=0$ 同解——这意味着“哪几列无关、其余列怎么用它们表示”的系数在 $A$ 和 $B$ 里分毫不差！',
      },
    },
    {
      id: '4.3-lab',
      stage: 'explore',
      title: '点击非主元列，亲眼看行最简形如何直接报出线性表示系数',
      kind: 'lab',
      labId: 'rref-column-relation',
    },
    {
      id: '4.3-def',
      stage: 'definition',
      title: '极大无关组、三秩相等与标准求法',
      kind: 'definition',
      definitions: [
        {
          label: '核心定理',
          title: '矩阵的秩 = 行秩 = 列秩',
          body: '一个向量组与它的任一极大无关组等价。矩阵的行向量组的秩、列向量组的秩以及矩阵的秩三者恒相等，统称为 $R(A)$。',
        },
        {
          label: '三步标准算法',
          title: '求极大无关组并用它表示其余向量',
          body: '① 把所有向量按列排成矩阵 $A$；② 只做初等行变换化为行最简形 $B$；③ $B$ 的主元所在列编号对应回原矩阵 $A$ 的列即为极大无关组，$B$ 中非主元列的数字直接就是线性表示系数！',
        },
      ],
      pitfalls: [
        {
          title: '千万别拿行最简形 B 的列当答案！',
          body: '行变换改变了列向量本身（例如 $B$ 的主元列总是单位向量），答卷上必须写原矩阵 $A$ 对应的列向量 $\\alpha_{j_1}, \\alpha_{j_2}, \\dots$。',
        },
      ],
    },
    {
      id: '4.3-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '行变换改了列向量，为什么还能用它选列？',
      proofTitle: '矩阵乘法的分配律',
      steps: [
        {
          id: 'step-1',
          statement: '假设原矩阵第三列等于前两列的和。对三列同时做行变换，相当于同时左乘 P。',
          math: 'P\\alpha_3=P\\alpha_1+P\\alpha_2',
          reasonTitle: '矩阵乘法的分配律',
          reasonDetail: '第三列的数值变了，但它等于另外两列之和这个关系还在。',
        },
        {
          id: 'step-2',
          statement: '每一步行变换都能撤销，所以化简后看出的线性关系也能带回原矩阵。',
          math: 'Ax=0\\iff PAx=0',
          reasonTitle: '双向验证',
          reasonDetail: '对任意系数列 x，左乘 P 或它的逆就能在下面两式之间转换。由此可以用主元列的编号选原列。',
        },
      ],
    },
    {
      id: '4.3-ex1',
      stage: 'examples',
      title: '例题：求极大无关组并用其线性表示其余向量',
      kind: 'example',
      problem: {
        id: 'exam-4-3-1',
        tag: '期末高频',
        title: '一轮行最简形求极大无关组及全部表示式',
        questionText: '设 α₁=(1, 2, 1)ᵀ, α₂=(2, 4, 2)ᵀ, α₃=(1, 3, 2)ᵀ, α₄=(3, 7, 4)ᵀ，求该向量组的秩、一个极大线性无关组，并把其余向量用该极大无关组线性表示。',
        hint: '按列排成 3×4 矩阵，化为行最简形后直接读主元列和非主元列系数。',
        solutionSteps: [
          {
            label: '按列排成矩阵 A 并化为行最简形 B',
            latex: 'A = \\begin{pmatrix} 1 & 2 & 1 & 3 \\\\ 2 & 4 & 3 & 7 \\\\ 1 & 2 & 2 & 4 \\end{pmatrix} \\xrightarrow{r_2-2r_1,\\,r_3-r_1} \\begin{pmatrix} 1 & 2 & 1 & 3 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & 1 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 2 & 0 & 2 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix} = B',
          },
          {
            label: '读主元列：第 1 列与第 3 列含主元 1',
            note: '因此向量组的秩为 2；回到原向量组，(α₁, α₃) 是一个极大线性无关组。',
          },
          {
            label: '直接从 B 的第 2 列与第 4 列读出线性表示系数',
            latex: '\\alpha_2 = 2\\alpha_1 + 0\\alpha_3 = 2\\alpha_1,\\qquad \\alpha_4 = 2\\alpha_1 + 1\\alpha_3 = 2\\alpha_1 + \\alpha_3',
            note: '这一步之所以可以直接抄 B 的列元素，是因为 B 中 β₂ = 2β₁、β₄ = 2β₁ + β₃，而初等行变换严格保持列向量间的线性关系不变！',
          },
        ],
        pitfall: '如果只化到行阶梯形就停下，读表示系数会出错；要直接抄系数，必须化到“主元上方也为 0”的行最简形！',
      },
    },
    {
      id: '4.3-method',
      stage: 'methods',
      kind: 'methods',
      title: '怎样选一组向量并表示其余各列？',
      items: [
        {
          id: '4.3-guide',
          shortTitle: '选主元列',
          title: '怎样选一组向量并表示其余各列？',
          when: '需要同时给出秩、极大无关组和表示系数。',
          steps: [
            { text: '把原向量按列编号，用行变换化为行最简形。' },
            { text: '记下主元列的编号，回到原矩阵取相应列。取出的列数就是秩。' },
            { text: '按主元顺序读取非主元列在各主元行的数，依次作为表示系数。' },
          ],
          tip: '用原列复算。例如系数是 2 和 −1，就用第一根选中的向量乘 2，再减去第二根。',
        },
      ],
    },
    ...EX_4_3.map((q, idx) => ({
      id: `4.3-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '4.3-mastery',
      stage: 'mastery',
      title: '4.3 掌握检测',
      kind: 'mastery',
      questions: QUIZ_4_3,
    },
  ],
};

/* ========================================================================== */
/* 4.4 向量空间                                                                */
/* ========================================================================== */
const EX_4_4: ExerciseQuestion[] = [
  {
    id: 'ex-4-4-1',
    sectionId: '4.4',
    type: 'choice',
    title: '判断集合是否构成向量空间（封闭性检验）',
    prompt: '下面四个三维向量集合中，哪一个构成 ℝ³ 的子空间（对加法和数乘都封闭）？',
    options: [
      { id: 'a', text: 'V₂ = { (x₁, x₂, x₃)ᵀ | x₁ + x₂ + x₃ = 1 }（不过原点的平面）' },
      { id: 'b', text: 'V₃ = { (1, x₂, x₃)ᵀ | x₂, x₃ ∈ ℝ }' },
      { id: 'c', text: 'V₄ = { (x₁, x₂, x₃)ᵀ | x₁² + x₂² + x₃² = 1 }（单位球面）' },
      { id: 'd', text: 'V₁ = { (x₁, x₂, x₃)ᵀ | x₁ − 2x₂ + x₃ = 0 }（过原点的平面）' },
    ],
    correctId: 'd',
    explanation: '子空间必须包含零向量且对加法、数乘封闭：V₂、V₃、V₄ 连零向量 (0,0,0)ᵀ 都不在里面，直接排除；V₁ 是齐次方程解集，满足线性封闭。',
    errorTag: 'concept',
  },
  {
    id: 'ex-4-4-2',
    sectionId: '4.4',
    type: 'matrix',
    title: '求向量在给定基下的坐标',
    prompt: '已知 ℝ² 的一组基为 α₁=(1, 1)ᵀ, α₂=(1, −1)ᵀ，求向量 β=(4, 2)ᵀ 在基 (α₁, α₂) 下的列坐标（2×1 矩阵）：',
    expected: [[3], [1]],
    explanation: '解 k₁(1,1)ᵀ + k₂(1,−1)ᵀ = (4,2)ᵀ：两式相加得 2k₁ = 6 ⟹ k₁ = 3；相减得 2k₂ = 2 ⟹ k₂ = 1，坐标为 (3, 1)ᵀ。',
    errorTag: 'calculation',
  },
];

const QUIZ_4_4: ExerciseQuestion[] = [
  {
    id: 'quiz-4-4-1',
    sectionId: '4.4',
    type: 'scalar',
    title: '求张成子空间的维数',
    prompt: '求由向量 α₁=(1, 0, 1)ᵀ, α₂=(0, 1, 1)ᵀ, α₃=(1, 1, 2)ᵀ 张成的子空间 V = span{α₁, α₂, α₃} 的维数 dim(V)：',
    expected: 2,
    explanation: '子空间的维数等于生成向量组的秩。因为 α₃ = α₁ + α₂ 且 α₁, α₂ 线性无关，故 dim(V) = 2。',
    errorTag: 'concept',
  },
  {
    id: 'quiz-4-4-2',
    sectionId: '4.4',
    type: 'matrix',
    title: '求向量在新基下的坐标',
    prompt: '在 ℝ² 中取基 α₁=(1, 2)ᵀ, α₂=(0, 1)ᵀ，求向量 v=(3, 8)ᵀ 在该基下的坐标（2×1 矩阵）：',
    expected: [[3], [2]],
    explanation: 'k₁·1 + k₂·0 = 3 ⟹ k₁ = 3；2k₁ + k₂ = 8 ⟹ 6 + k₂ = 8 ⟹ k₂ = 2，坐标为 (3, 2)ᵀ。',
    errorTag: 'calculation',
  },
];

const SPEC_4_4: SectionModuleSpec = {
  sectionId: '4.4',
  chapterLabel: '第四章 · §4',
  title: '向量空间',
  subtitle: '封闭性、子空间、基与维数及同一向量在不同基下的坐标',
  sourceNote: '同济第七版 第四章 §4（课件同步）',
  exercises: EX_4_4,
  quiz: QUIZ_4_4,
  slides: [
    {
      id: '4.4-intuition',
      stage: 'intuition',
      title: '同一根箭头没动，为什么换了一组坐标轴，它的坐标数字全变了？',
      kind: 'prose',
      paragraphs: [
        '取平面内所有形如 $(t,2t)$ 的向量。两个这样的向量相加，第二个分量仍是第一个的两倍。把向量乘任意实数，这个关系也保留了。这样的非空集合对加法和数乘都封闭，是平面的一个向量子空间。',
        '这座世界里的极大线性无关组就是它的“基”（坐标系尺子），基中向量的个数就是“维数”。同一个几何向量 $v$，用不同的尺子量就会得到不同的坐标——这正是第 5 章“换到特征基把复杂矩阵变对角阵”的底层思想！',
      ],
      highlight: {
        title: '先检查零向量是否在集合里',
        body: '任何向量空间/子空间必然包含零向量 $0$（因为令数乘倍数 $k=0$ 必得 $0$）。凡是不过原点的直线、平面或球面，一眼就能判非子空间！',
      },
    },
    {
      id: '4.4-lab',
      stage: 'explore',
      title: '滑动自然坐标 (v₁, v₂)，实时观察在斜交基 (α₁, α₂) 下的新坐标',
      kind: 'lab',
      labId: 'basis-coords',
    },
    {
      id: '4.4-closure',
      stage: 'definition',
      title: '包含零向量就一定是子空间吗？',
      kind: 'definition',
      definitions: [
        {
          title: '给出一个反例，就能推翻封闭性',
          body: '取平面上两条坐标轴的并集。原点在里面，任意一个向量乘实数也仍在某条轴上。但从两条轴上各挑一个向量，它们的和可能跑到外面。',
          math: '(1,0)+(0,1)=(1,1)',
        },
        {
          title: '要证明封闭，就要覆盖任意取法',
          body: '向量空间中的非空子集 $W$，若对任意两个成员相加、任一成员乘任意实数都封闭，就叫子空间。可以把这两项合成一次检验。',
          math: 'u,v\\in W,\\ s,t\\in\\mathbb R\\Rightarrow su+tv\\in W',
        },
        {
          title: '为什么齐次方程的解总能组成子空间？',
          body: '零向量是解。再任取两个解 $u,v$，它们的任意线性组合仍是解，因此整个解集是子空间。这个结论下一节求通解时会用到。',
          math: 'A(su+tv)=sAu+tAv=0',
        },
      ],
    },
    {
      id: '4.4-def',
      stage: 'definition',
      title: '基、维数和坐标',
      kind: 'definition',
      definitions: [
        {
          label: '核心概念',
          title: '基与基下坐标的唯一性',
          body: '若 $\\alpha_1,\\dots,\\alpha_r$ 是向量空间 $V$ 的一组基（线性无关且能表示 $V$ 中所有向量），则 $r$ 称为 $V$ 的维数 $\\dim V$。$V$ 中任一向量 $v$ 都可以唯一表为 $v = x_1\\alpha_1 + \\dots + x_r\\alpha_r$，列向量 $x=(x_1,\\dots,x_r)^T$ 称为 $v$ 在该基下的坐标。',
          math: 'A=(\\alpha_1,\\ldots,\\alpha_r),\\qquad Ax=v',
        },
      ],
    },
    {
      id: '4.4-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '同一个向量在一组基下为什么只有一套坐标？',
      proofTitle: '同一个向量相减为零',
      steps: [
        {
          id: 'step-1',
          statement: '假设同一组基的两套坐标都能拼出 v。将两种表示相减。',
          math: '(x_1-y_1)\\alpha_1+\\cdots+(x_r-y_r)\\alpha_r=0',
          reasonTitle: '同一个向量相减为零',
          reasonDetail: '把对应基向量前面的系数合并，得到一个等于零向量的线性组合。',
        },
        {
          id: 'step-2',
          statement: '基向量线性无关，所以每个系数差都只能为零。',
          math: 'x_1=y_1,\\ldots,x_r=y_r',
          reasonTitle: '存在与唯一',
          reasonDetail: '基能张成整个空间，保证每个向量都有坐标。线性无关保证这套坐标唯一。',
        },
      ],
    },
    {
      id: '4.4-ex1',
      stage: 'examples',
      title: '例题：验证一组基并求向量在该基下的坐标',
      kind: 'example',
      problem: {
        id: 'exam-4-4-1',
        tag: '基础巩固',
        title: '验证 ℝ³ 的基并求 β 的坐标',
        questionText: '证明 α₁=(1, 0, 0)ᵀ, α₂=(1, 1, 0)ᵀ, α₃=(1, 1, 1)ᵀ 是 ℝ³ 的一组基，并求 β=(2, 5, 3)ᵀ 在这组基下的坐标。',
        hint: '验证 3 个三维向量构成 ℝ³ 的基只需看 |α₁, α₂, α₃| ≠ 0；再解 (α₁, α₂, α₃)x = β。',
        solutionSteps: [
          {
            label: '验证线性无关（上三角行列式）',
            latex: '|A| = \\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 1 \\end{vmatrix} = 1 \\neq 0 \\implies \\alpha_1,\\alpha_2,\\alpha_3 \\text{ 是 } \\mathbb{R}^3 \\text{ 的一组基}',
          },
          {
            label: '对增广矩阵 (A | β) 化行最简形求坐标 x',
            latex: '\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\\\ 0 & 1 & 1 & 5 \\\\ 0 & 0 & 1 & 3 \\end{array}\\right) \\xrightarrow{r_1-r_2,\\, r_2-r_3} \\left(\\begin{array}{ccc|c} 1 & 0 & 0 & -3 \\\\ 0 & 1 & 0 & 2 \\\\ 0 & 0 & 1 & 3 \\end{array}\\right)',
            note: '所以 β 在基 (α₁, α₂, α₃) 下的坐标为 (−3, 2, 3)ᵀ。验算：−3(1,0,0) + 2(1,1,0) + 3(1,1,1) = (2,5,3)ᵀ，完全正确！',
          },
        ],
        pitfall: '基的顺序不能随意打乱！基 (α₁, α₂, α₃) 和基 (α₂, α₁, α₃) 下同一向量的坐标顺序不同。',
      },
    },
    {
      id: '4.4-method',
      stage: 'methods',
      kind: 'methods',
      title: '同一向量换一组基，坐标怎样变？',
      items: [
        {
          id: '4.4-guide',
          shortTitle: '换基',
          title: '同一向量换一组基，坐标怎样变？',
          when: '已知旧基 B、旧坐标 x 和新基 C。',
          steps: [
            { text: '先按旧坐标把旧基的列加起来，恢复向量 v=Bx。' },
            { text: '按新基顺序列方程 Cy=v，解出来的 y 就是新坐标。' },
            { text: '验证 Cy=Bx。若 B、C 都是可逆方阵，可直接写 y=C⁻¹Bx。' },
          ],
          tip: '换基前后表示的是同一根箭头。改变基向量的顺序时，坐标也要跟着改。',
        },
      ],
    },
    ...EX_4_4.map((q, idx) => ({
      id: `4.4-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '4.4-mastery',
      stage: 'mastery',
      title: '4.4 掌握检测',
      kind: 'mastery',
      questions: QUIZ_4_4,
    },
  ],
};

/* ========================================================================== */
/* 4.5 线性方程组的解的结构                                                     */
/* ========================================================================== */
const EX_4_5: ExerciseQuestion[] = [
  {
    id: 'ex-4-5-1',
    sectionId: '4.5',
    type: 'subspace-vectors',
    mode: 'fundamental-solution',
    title: '求齐次线性方程组的基础解系（接受任意等价解系）',
    prompt: '求下方齐次线性方程组 Ax = 0 的基础解系（提示：R(A)=1，n=3，故基础解系含 2 个线性无关解向量，支持分数，任意等价基础解系均判对）：',
    promptLatex: 'x_1 + 2x_2 - x_3 = 0',
    matrixData: [[1, 2, -1]],
    vectorCount: 2,
    vectorDim: 3,
    explanation:
      '主元变量 x₁ = −2x₂ + x₃。分别令自由变量 (x₂, x₃) 取 (1, 0) 和 (0, 1)，得到一组基础解系 ξ₁=(−2, 1, 0)ᵀ, ξ₂=(1, 0, 1)ᵀ（任何与它们等价的 2 个线性无关解同样正确）。',
    errorTag: 'logic',
  },
  {
    id: 'ex-4-5-2',
    sectionId: '4.5',
    type: 'choice',
    title: '非齐次解的线性组合规则',
    prompt: '设 η₁, η₂ 是非齐次线性方程组 Ax = b 的两个不同特解，下面哪个向量一定是 Ax = b 的解？',
    options: [
      { id: 'a', text: 'η₁ + η₂' },
      { id: 'b', text: 'η₁ − η₂' },
      { id: 'c', text: '2η₁ − η₂' },
      { id: 'd', text: '3η₁' },
    ],
    correctId: 'c',
    explanation: 'A(c₁η₁ + c₂η₂) = (c₁+c₂)b：系数和为 1 时仍满足 Ax = b；系数和为 0（如 η₁ − η₂）时满足齐次方程 Ax = 0！',
    errorTag: 'concept',
  },
  {
    id: 'ex-4-5-3',
    sectionId: '4.5',
    type: 'subspace-vectors',
    mode: 'fundamental-solution',
    title: '从非齐次方程中提取两个变化方向',
    prompt: '下面给出化简后的原方程。请写出对应齐次方程的一组基础解系。只填两个方向向量，特解不用填。',
    promptLatex: '\\begin{cases}x_1+2x_2-x_4=3\\\\x_3+2x_4=5\\end{cases}',
    matrixData: [[1, 2, 0, -1], [0, 0, 1, 2]],
    vectorCount: 2,
    vectorDim: 4,
    explanation: '把右端的 3、5 改为 0。令 x₂ = s，x₄ = t，得到 x₁ = −2s + t，x₃ = −2t。分别取 (s,t) = (1,0)、(0,1)，得到 (−2,1,0,0)ᵀ 和 (1,0,−2,1)ᵀ。再加上特解 (3,0,5,0)ᵀ 就能写出原方程的通解。',
    errorTag: 'logic',
  },
];

const QUIZ_4_5: ExerciseQuestion[] = [
  {
    id: 'quiz-4-5-1',
    sectionId: '4.5',
    type: 'scalar',
    title: '计算基础解系所含解向量个数',
    prompt: '设 A 是 4×6 矩阵，且已知 R(A) = 2，则齐次方程组 Ax = 0 的解空间维数（基础解系含向量个数）是多少？',
    expected: 4,
    explanation: '解空间维数 = 未知数个数 n − R(A) = 6 − 2 = 4。',
    errorTag: 'concept',
  },
  {
    id: 'quiz-4-5-2',
    sectionId: '4.5',
    type: 'subspace-vectors',
    mode: 'fundamental-solution',
    title: '求 2×3 齐次方程组的基础解系',
    prompt: '求下方齐次方程组 Ax = 0 的基础解系（R(A) = 2，基础解系含 1 个非零解向量，任意非零倍均可）：',
    promptLatex: '\\begin{cases} x_1 + x_2 - x_3 = 0 \\\\ x_2 - 2x_3 = 0 \\end{cases}',
    matrixData: [
      [1, 1, -1],
      [0, 1, -2],
    ],
    vectorCount: 1,
    vectorDim: 3,
    explanation: '由第 2 式得 x₂ = 2x₃，代入第 1 式得 x₁ = −x₃。令 x₃ = 1 得 ξ = (−1, 2, 1)ᵀ（任意非零倍均正确）。',
    errorTag: 'calculation',
  },
];

const SPEC_4_5: SectionModuleSpec = {
  sectionId: '4.5',
  chapterLabel: '第四章 · §5',
  title: '线性方程组的解的结构',
  subtitle: '基础解系与“齐次解空间 + 特解平移”的通解结构',
  sourceNote: '同济第七版 第四章 §5（课件同步）',
  exercises: EX_4_5,
  quiz: QUIZ_4_5,
  slides: [
    {
      id: '4.5-intuition',
      stage: 'intuition',
      title: '无穷多个解乱糟糟的，怎样用有限几个向量全部打包写出来？',
      kind: 'prose',
      paragraphs: [
        '3.3 告诉我们当 $R(A)=r < n$ 时方程组有无穷多解。这一节我们用 4.4 刚学完的“向量空间的基”给这无穷多个解建立秩序！',
        '齐次方程组 $Ax = 0$ 的全体解对加法和数乘完全封闭，构成一个维数为 $n - r$ 的子空间——找到它的一组基（称为基础解系 $\\xi_1,\\dots,\\xi_{n-r}$），所有齐次解就是它们的线性组合 $c_1\\xi_1 + \\dots + c_{n-r}\\xi_{n-r}$。',
      ],
      highlight: {
        title: '几何意义：非齐次通解 = 过原点的齐次解空间 + 平移向量 η*',
        body: '给齐次解空间的每一个点都加上同一个非齐次特解 $\\eta^*$，整条直线（或平面）就平行平移到了非齐次解集上！',
      },
    },
    {
      id: '4.5-lab',
      stage: 'explore',
      title: '拖动自由常数 c，对比齐次过原点直线与非齐次平移直线',
      kind: 'lab',
      labId: 'solution-affine',
    },
    {
      id: '4.5-def',
      stage: 'definition',
      title: '基础解系与非齐次方程组通解结构定理',
      kind: 'definition',
      definitions: [
        {
          title: '基础解系要同时满足什么条件？',
          body: '它是一组齐次方程的解向量。它们要线性无关，还要能够线性表示每一个齐次解。若只有零解，解空间维数为 0，按本课件的说法没有基础解系。零向量自己不能作基。',
        },
        {
          label: '核心定理 6–7',
          title: '齐次与非齐次通解公式',
          body: '设 $R(A) = r < n$，则齐次方程组 $Ax = 0$ 的基础解系恰含 $n - r$ 个线性无关解向量 $\\xi_1,\\dots,\\xi_{n-r}$。若 $\\eta^*$ 是非齐次方程组 $Ax = b$ 的任意一个特解，则 $Ax = b$ 的全部解必可表为：',
          math: 'x = \\eta^* + c_1\\xi_1 + c_2\\xi_2 + \\cdots + c_{n-r}\\xi_{n-r} \\quad (c_1,\\dots,c_{n-r}\\in\\mathbb{R})',
        },
      ],
      pitfalls: [
        {
          title: '为什么两个解可以相减，却不能随意相加？',
          body: '假设 $b\\ne 0$。若 $\\eta_1, \\eta_2$ 是 $Ax=b$ 的解，则 $\\eta_1 - \\eta_2$ 是 $Ax=0$ 的解；$k_1\\eta_1 + k_2\\eta_2$ 是 $Ax=b$ 的解 $\\iff k_1 + k_2 = 1$。',
        },
      ],
    },
    {
      id: '4.5-reasoning',
      stage: 'derivation',
      kind: 'proof',
      title: '为什么一个特解加齐次通解就能找全所有解？',
      proofTitle: '两个解的差',
      steps: [
        {
          id: 'step-1',
          statement: '固定一个特解 η。把任意解 x 减去 η，右边的 b 同时被消掉。',
          math: 'A(x-\\eta)=Ax-A\\eta=b-b=0',
          reasonTitle: '两个解的差',
          reasonDetail: '两者代入原方程都得到 b，所以差向量一定属于齐次解空间。',
        },
        {
          id: 'step-2',
          statement: '反过来，把任意齐次解 ξ 加回 η，得到的向量一定满足原方程。',
          math: 'A(\\eta+\\xi)=b+0=b',
          reasonTitle: '两个方向都成立',
          reasonDetail: '第一步保证没有遗漏，第二步保证没有多余的解。用基础解系表示 ξ 就写出了通解。',
        },
      ],
    },
    {
      id: '4.5-ex1',
      stage: 'examples',
      title: '例题 · 四个未知数，为什么只要选两个数？',
      kind: 'example',
      problem: {
        id: 'exam-4-5-1',
        tag: '期末高频',
        title: '求四元非齐次线性方程组的通解',
        questionText: '求下方非齐次线性方程组的通解，并写明特解与导出组的基础解系：',
        questionLatex: '\\begin{cases} x_1 + x_2 - x_3 + 2x_4 = 1 \\\\ 2x_1 + 2x_2 - x_3 + 3x_4 = 3 \\\\ x_1 + x_2 + x_3 = 3 \\end{cases}',
        hint: '把增广矩阵化为行最简形，把非主元列对应的未知数选为自由变量；先全赋 0 得特解，再轮流赋 (1,0) 和 (0,1) 给齐次部分得基础解系！',
        solutionSteps: [
          {
            label: '先消掉第 2、3 行的 x₁，常数列也一起算',
            latex: '\\left(\\begin{array}{cccc|c} 1&1&-1&2&1\\\\0&0&1&-1&1\\\\0&0&2&-2&2\\end{array}\\right)',
            note: '第 2 行减去第 1 行的 2 倍，第 3 行减去第 1 行。以第 2 行为例，x₃ 的系数是 −1 − 2×(−1) = 1，右端是 3 − 2×1 = 1。',
          },
          {
            label: '第 3 行恰好是新第 2 行的两倍，消成零行',
            latex: '\\left(\\begin{array}{cccc|c}1&1&0&1&2\\\\0&0&1&-1&1\\\\0&0&0&0&0\\end{array}\\right)',
            note: '第 3 行减去新第 2 行的 2 倍。再把新第 2 行加到第 1 行，消去 −x₃。右端变成 1 + 1 = 2。',
          },
          {
            label: '区分主元变量与自由变量（最关键的过渡步）',
            latex: '\\begin{cases} x_1 = 2 - x_2 - x_4 \\\\ x_3 = 1 + x_4 \\end{cases}',
            note: '第 1、3 列是主元列，所以 x₁, x₃ 用自由变量 x₂, x₄ 表示。',
          },
          {
            label: '令 x₂ = s，x₄ = t，按未知数原来的顺序写出四个分量',
            latex: 'x=(2-s-t,\\ s,\\ 1+t,\\ t)^T',
            note: '取 s = t = 0 得一个特解。只看各分量里 s 的系数，依次是 −1、1、0、0。再读 t 的系数，依次是 −1、0、1、1。',
          },
          {
            label: '常数部分给出特解，两列系数给出齐次解',
            latex: '\\eta^* = \\begin{pmatrix} 2 \\\\ 0 \\\\ 1 \\\\ 0 \\end{pmatrix},\\quad \\xi_1 = \\begin{pmatrix} -1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix},\\quad \\xi_2 = \\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\\\ 1 \\end{pmatrix}',
          },
          {
            label: '把 s、t 改记为 c₁、c₂，代回原方程检查',
            note: '例如首式左边为 (2−s−t) + s − (1+t) + 2t = 1。第二式和第三式的左边也都等于 3，与 s、t 无关。',
            latex: 'x = \\begin{pmatrix} 2 \\\\ 0 \\\\ 1 \\\\ 0 \\end{pmatrix} + c_1\\begin{pmatrix} -1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + c_2\\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\\\ 1 \\end{pmatrix}\\quad (c_1, c_2 \\in \\mathbb{R})',
          },
        ],
        pitfall: '求基础解系 ξ₁, ξ₂ 时，一定要把右端常数项清零（用导出组 Ax=0）！常见错误是把特解的常数 2 和 1 混进了基础解系里。',
      },
    },
    {
      id: '4.5-guided',
      stage: 'examples',
      kind: 'lab',
      title: '动手跟算 · 从一个特解走到另一个解',
      intro: 'Δ 表示变化量，等于新值减原值。观察下面两条方程，试着一次只改变一个自由变量。',
      labId: 'affine-solution',
    },
    {
      id: '4.5-rank',
      stage: 'examples',
      kind: 'proof',
      title: '选学 · 两个乘积为零的矩阵，秩有什么限制？',
      proofTitle: '把 B 的每一列看作一个解',
      goalLatex: 'A_{m\\times n}B_{n\\times l}=O\\quad\\Rightarrow\\quad R(A)+R(B)\\le n',
      steps: [
        {
          id: 'columns',
          statement: '按列拆开 B。因为 AB 的每一列都是零，所以 B 的每一列都满足同一个齐次方程。',
          math: 'B=(b_1,\\ldots,b_l),\\quad Ab_j=0',
          reasonTitle: '为什么能逐列拆开？',
          reasonDetail: '矩阵乘法的第 j 列由 A 乘 B 的第 j 列得到。这里每个 bⱼ 都有 n 个分量，恰好可以作为 Ax = 0 的解。',
        },
        {
          id: 'bound',
          statement: '齐次解空间有 n−R(A) 个独立方向。B 的列全在这个空间里，所以独立的列最多有这么多。',
          math: 'R(B)\\le n-R(A)',
          reasonTitle: '如果 B 的列数很多呢？',
          reasonDetail: '例如 n = 4 且 R(A) = 2，所有解都能由两个基础解向量组合得到。即使 B 有一百列，也最多选出两列线性无关的向量。',
        },
      ],
      corollary: {
        title: '同样的思路还能比较同解方程组的秩',
        math: 'n-R(A)=n-R(C)\\quad\\Rightarrow\\quad R(A)=R(C)',
        note: '若 Ax = 0 和 Cx = 0 的未知数相同、解集也相同，那么解空间维数相等。反过来，维数相同的两个空间可能方向不同。',
      },
    },
    {
      id: '4.5-method',
      stage: 'methods',
      kind: 'methods',
      title: '一组自由变量怎样变成基础解系？',
      items: [
        {
          id: '4.5-guide',
          shortTitle: '写通解',
          title: '一组自由变量怎样变成基础解系？',
          when: '有解的方程组含有自由变量。',
          steps: [
            { text: '把每个主元变量写成自由变量的表达式，所有自由变量先取零，得到特解 η。' },
            { text: '把方程右边改成零。每次只令一个自由变量为 1，其余为 0，逐个得到方向向量。' },
            { text: '写出 η 加上各方向向量的任意线性组合，参数个数应为 n−R(A)。' },
          ],
          tip: '逐项验证 Aη=b、Aξᵢ=0。若没有自由变量，特解就是唯一解。',
        },
      ],
    },
    ...EX_4_5.map((q, idx) => ({
      id: `4.5-ex-${idx + 1}`,
      stage: 'practice' as const,
      title: `独立练习 ${idx + 1}：${q.title}`,
      kind: 'exercise' as const,
      exerciseIndex: idx,
      question: q,
    })),
    {
      id: '4.5-mastery',
      stage: 'mastery',
      title: '4.5 掌握检测',
      kind: 'mastery',
      questions: QUIZ_4_5,
    },
  ],
};

export const CH4_MODULES: SectionModuleSpec[] = [SPEC_4_1, SPEC_4_2, SPEC_4_3, SPEC_4_4, SPEC_4_5];
