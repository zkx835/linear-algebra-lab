interface CalculationStep {
  prompt: string;
  formula: string;
  answer: number;
  hint: string;
  result: string;
}

const elimination: CalculationStep[] = [
  {
    prompt: '想消掉 y，先让两行里的 y 一样多。第一式两边都乘 2，右边变成多少？',
    formula: '2x+y=5 \\quad\\Longrightarrow\\quad 4x+2y=\\square',
    answer: 10,
    hint: '等号左边乘了 2，右边的 5 也要乘 2。',
    result: '4x+2y=10',
  },
  {
    prompt: '用新式子减去第二式。两个 2y 抵消了，左边还剩几个 x？',
    formula: '(4x+2y)-(x+2y)=10-4',
    answer: 3,
    hint: 'x 前面省略的系数是 1。只看左边，算 4 减 1。',
    result: '(4-1)x=6\\quad\\Rightarrow\\quad 3x=6',
  },
  {
    prompt: '现在可以求出 x 了。把等式两边都除以 3，x 等于多少？',
    formula: 'x=6\\div 3',
    answer: 2,
    hint: '找一个数，让它乘以 3 等于 6。',
    result: 'x=2,\\qquad y=5-2\\times 2=1',
  },
];

const completingSquare: CalculationStep[] = [
  {
    prompt: '先配出交叉项。展开括号会得到两个相同的乘积，合起来是 2a 倍的 x₁x₂。要得到 6 倍，a 应该是多少？',
    formula: '(x_1+a x_2)^2=x_1^2+2a x_1x_2+a^2x_2^2',
    answer: 3,
    hint: '比较交叉项的系数，解 2a = 6。',
    result: '(x_1+3x_2)^2=x_1^2+6x_1x_2+9x_2^2',
  },
  {
    prompt: '括号里已经包含 9 份 x₂²，原式里有 11 份。括号外还要补几份？',
    formula: 'f=(x_1+3x_2)^2+\\square\\,x_2^2',
    answer: 2,
    hint: '把括号重新展开，9 加上你填的数应该等于 11。',
    result: 'f=(x_1+3x_2)^2+2x_2^2',
  },
];

interface GuidedExample {
  problem: string;
  steps: CalculationStep[];
  takeaway: string;
  check: string;
  explanation: string;
}

export const guidedExamples = {
  elimination: {
    problem: '\\begin{cases}2x+y=5\\\\x+2y=4\\end{cases}',
    steps: elimination,
    takeaway: '回头看，3 是从哪里来的？',
    check: '\\begin{vmatrix}2&1\\\\1&2\\end{vmatrix}=2\\times2-1\\times1=3',
    explanation: '把两行里 x、y 的系数按原位写下来。主对角线乘得 4，另一条对角线乘得 1。两者相减，正好是消元时 x 前面的 3。两条竖线表示做这次计算，得到的数叫二阶行列式。只改等号右边的 5 和 4，行列式仍是 3。',
  },
  square: {
    problem: 'f=x_1^2+6x_1x_2+11x_2^2',
    steps: completingSquare,
    takeaway: '展开验算',
    check: 'x_1^2+6x_1x_2+(9+2)x_2^2=f',
    explanation: '令 y₁ = x₁ + 3x₂，y₂ = x₂，就得到 y₁² + 2y₂²。可以倒推 x₂ = y₂、x₁ = y₁ − 3y₂，因此换元可逆。',
  },
  'parameter-cases': {
    problem: '\\begin{cases}x+y=1\\\\x+(a^2-3a+3)y=a\\end{cases}',
    steps: [
      {
        prompt: '第二式减第一式，x 消掉了。y 的系数里，常数项还剩多少？',
        formula: '(a^2-3a+\\square)y=a-1',
        answer: 2,
        hint: '第一式的 y 就是 1 倍的 y。两个系数相减，常数项是 3 − 1。',
        result: '(a-1)(a-2)y=a-1',
      },
      {
        prompt: '先别约去 a−1。代入 a = 1 后，左边是 0，右边是多少？',
        formula: '0\\cdot y=1-1',
        answer: 0,
        hint: '把 a 换成 1。若右边也为零，这一行就没有限制 y。',
        result: 'a=1:\\quad 0=0,\\quad (x,y)=(1-t,t)',
      },
      {
        prompt: '再代入 a = 2。左边还是 0，这次右边是多少？',
        formula: '0\\cdot y=2-1',
        answer: 1,
        hint: '右边是 a−1。只要它不为零，这一行就出现了矛盾。',
        result: 'a=2:\\quad 0=1\\quad\\text{无解}',
      },
      {
        prompt: '最后试一个普通值 a = 4。此时可以除以 a−1，解出 y 是多少？可填分数。',
        formula: '(4-2)y=1',
        answer: 0.5,
        hint: '2 倍的 y 等于 1，等式两边都除以 2。',
        result: 'a=4:\\quad y=\\tfrac12,\\quad x=\\tfrac12',
      },
    ],
    takeaway: '其余所有 a 为什么都有唯一解？',
    check: 'a\\ne 1,2:\\quad y=\\frac1{a-2},\\quad x=1-y',
    explanation: '排除 1 和 2 后，两个因子都不为零，先解 y 再回代 x，各自只有一个值。若一开始就约去 a−1，便会漏掉 a = 1 时的无穷多解。',
  },
  'affine-solution': {
    problem: '\\begin{cases}x_1=2-x_2-x_4\\\\x_3=1+x_4\\end{cases}',
    steps: [
      {
        prompt: '先取 x₂ = x₄ = 0。这时 x₃ = 1，特解的第一个分量是多少？',
        formula: '\\eta=(\\square,0,1,0)^T',
        answer: 2,
        hint: '此时求的是原方程的解，保留常数 2 和 1。',
        result: '\\eta=(2,0,1,0)^T',
      },
      {
        prompt: '从特解出发，只把 x₂ 增加 1，x₄ 不动。x₁ 的变化量是多少？减少请填负数。',
        formula: '\\Delta x_1=-\\Delta x_2-\\Delta x_4',
        answer: -1,
        hint: 'x₁ 从 2 变到 1。变化量等于新值减原值。',
        result: '\\xi_1=(-1,1,0,0)^T',
      },
      {
        prompt: '回到特解，只把 x₄ 增加 1。此时 x₁ 减少 1，x₃ 的变化量是多少？',
        formula: '\\Delta x_3=(1+1)-(1+0)',
        answer: 1,
        hint: '常数 1 抵消，只剩 x₄ 的变化量。',
        result: '\\xi_2=(-1,0,1,1)^T',
      },
      {
        prompt: '令 x₂ = 2，x₄ = −1。把两个方向的变化加回特解，得到的 x₁ 是多少？',
        formula: 'x=\\eta+2\\xi_1-\\xi_2',
        answer: 1,
        hint: '只看第一分量，代入 2 − 2 − (−1)。',
        result: 'x=(1,2,0,-1)^T',
      },
    ],
    takeaway: '为什么这两个方向就够了？',
    check: 'x=\\eta+s\\xi_1+t\\xi_2,\\qquad s,t\\in\\mathbb R',
    explanation: 'ξ₁ 只改变两个自由变量中的 x₂，ξ₂ 只改变其中的 x₄。任取 s 和 t，就能让 x₂ = s、x₄ = t。其余两个分量由方程唯一确定，所以这样写能得到所有解。',
  },
  'orthogonal-pair': {
    problem: 'u=(-1,1,0)^T,\\quad v=(-1,0,1)^T',
    steps: [
      {
        prompt: '两向量都满足分量和为 0。它们已经垂直了吗？先填内积的值。',
        formula: 'u^Tv=(-1)(-1)+1\\cdot0+0\\cdot1',
        answer: 1,
        hint: '第一项是两个负数相乘，后两项都是 0。',
        result: 'u^Tv=1\\ne 0',
      },
      {
        prompt: '希望 v 减去 c 倍的 u 后垂直于 u。已知 u 的长度平方为 2，c 应该是多少？可填分数。',
        formula: 'u^T(v-cu)=1-2c=0',
        answer: 0.5,
        hint: '移项得到 2c = 1。这里除以的是长度的平方。',
        result: 'v-\\tfrac12u=(-\\tfrac12,-\\tfrac12,1)^T',
      },
      {
        prompt: '把刚才的向量乘 2 去掉分母，记为 w。检查它与 u 的内积是多少。',
        formula: 'u^Tw=(-1)(-1)+1(-1)+0\\cdot2',
        answer: 0,
        hint: '前两项一正一负，检查是否抵消。',
        result: 'w=(-1,-1,2)^T,\\quad u^Tw=0',
      },
      {
        prompt: '最后单位化。先填 w 的长度平方，开平方后才是要除的数。',
        formula: '\\|w\\|^2=(-1)^2+(-1)^2+2^2',
        answer: 6,
        hint: '每个分量各自平方后相加。负数平方也为正。',
        result: 'q_2=u/\\sqrt2,\\quad q_3=w/\\sqrt6',
      },
    ],
    takeaway: '换了方向，为什么特征值仍是零？',
    check: 'Aw=2Av-Au=0',
    explanation: '全 1 矩阵乘向量时，每一行都在求分量和。原来的 u、v 分量和为零，做线性组合后仍然如此。现在 q₂ 与 q₃ 相互垂直，长度也都是 1。',
  },
} satisfies Record<string, GuidedExample>;
