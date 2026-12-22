import React, { useMemo, useState } from 'react';
import {
  DefinitionBlock,
  GeoIntuitionBlock,
  LessonDeck,
  MethodTabs,
  PitfallNote,
  Prose,
  type LessonSlide,
  type MethodTabItem,
} from '@/components/learning/LessonDeck';
import {
  ExamProblemCard,
  ExerciseCard,
  MasteryQuiz,
  PredictionChallenge,
  StepProofReveal,
} from '@/components/learning/InteractiveBuildingBlocks';
import { FactoryProfitRamp } from '@/components/learning/BeginnerRamps';
import { CoreTask2_2Card } from '@/components/learning/MasteryCoreTasks';
import { MathBlock } from '@/components/math/MathBlock';
import { Matrix2DTransformLab } from '@/components/viz/Matrix2DTransformLab';
import { DotProductLinker, type DotProductPresetId } from '@/components/viz/DotProductLinker';
import { TransposeGeoLab, TransposeTable } from '@/components/viz/TransposeGeoLab';
import type { AppRoute } from '@/components/layout/AppShell';
import {
  MODULE_2_2_EXAM_PROBLEMS,
  MODULE_2_2_EXERCISES,
  MODULE_2_2_PROOFS,
  MODULE_2_2_QUIZ,
} from '@/data/module2_2';

const METHODS_2_2: MethodTabItem[] = [
  {
    id: 'm1',
    shortTitle: '矩阵乘法',
    title: '方法 1：矩阵乘法三查',
    when: '任意矩阵乘法计算',
    steps: [
      { text: '查维数：左列数必须等于右行数，先写明结果的型 m×n。' },
      { text: '查顺序：一般不可交换因子；取转置或求逆时顺序要倒置。' },
      { text: '逐元计算 cᵢⱼ = A 的第 i 行 · B 的第 j 列，算完任选一格回代复算。' },
    ],
    tip: '左行右列，先定型再动笔。',
  },
  {
    id: 'm2',
    shortTitle: '方阵的幂 Aⁿ',
    title: '方法 2：求 Aⁿ 的四条路线',
    when: '高阶或一般正整数幂 Aⁿ',
    steps: [
      { text: '秩 1 矩阵：拆成 αβᵀ，利用结合律先算中间的数 βᵀα。', math: 'A^n=(\\beta^T\\alpha)^{n-1}A' },
      { text: '拆成 λE + N（其中 N 幂零，即某次幂 Nᵏ = O）：因为 λE 与 N 可交换，可用二项式定理展开。' },
      { text: '分块对角矩阵：各对角子块分别求幂（§2.5）。' },
      { text: '可相似对角化：若 A = PΛP⁻¹，则 Aⁿ = PΛⁿP⁻¹（§5.3）。' },
    ],
    tip: '先看能不能拆成 αβᵀ 或 λE + N，不要一上来硬算高次幂。',
  },
  {
    id: 'm3',
    shortTitle: '|kA| 与 |A*|',
    title: '方法 3：行列式与伴随矩阵计算',
    when: '已知 n 阶方阵 |A|，求含 kA、A*、Aᵀ、A⁻¹ 的行列式',
    steps: [
      { text: '提数乘因子：n 阶方阵每行都提一个 k，故 |kM| = kⁿ|M|。' },
      { text: '拆乘积：对同阶方阵 M、N，|MN| = |M||N|；且 |Mᵀ| = |M|。' },
      { text: '用伴随公式：n ≥ 2 时 |A*| = |A|ⁿ⁻¹；当 |A| ≠ 0 时还可写成 A* = |A|A⁻¹。' },
    ],
    tip: '数乘提公因子按方阵阶数提 n 次，不是 1 次。',
  },
  {
    id: 'm4',
    shortTitle: '对称阵证明',
    title: '方法 4：判定 / 证明矩阵对称',
    when: '证明方阵表达式对称或反对称',
    steps: [
      { text: '对表达式整体取转置。' },
      { text: '用 (AB)ᵀ = BᵀAᵀ 及已知条件 Aᵀ = ±A 化简。' },
      { text: '结果等于原式则对称，等于原式相反数则反对称。' },
    ],
    tip: '条件结论：若 A、B 为同阶对称方阵，则 AB 对称 ⟺ AB = BA。',
  },
];

const Section2_2Page: React.FC<{ onNavigate?: (route: AppRoute) => void }> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [dotExternalPreset, setDotExternalPreset] = useState<{
    id: DotProductPresetId;
    nonce: number;
  } | null>(null);

  const slides: LessonSlide[] = useMemo(() => {
    const examProblems = MODULE_2_2_EXAM_PROBLEMS.map((p) =>
      p.id === 'exam-2-2-1'
        ? {
            ...p,
            onSendToLab: () => {
              setDotExternalPreset({ id: 'zero-divisor', nonce: Date.now() });
              setActiveIndex(5);
            },
          }
        : p,
    );

    return [
      /* ---------------------- 01 直观理解 ---------------------- */
      {
        id: '2.2-intuition-0',
        stage: 'intuition',
        title: '总利润 27 在矩阵乘法里是哪一格？',
        render: () => <FactoryProfitRamp />,
      },
      {
        id: '2.2-intuition-1',
        stage: 'intuition',
        title: '为什么左取一行、右取一列，且中间维数必须相同？',
        render: () => (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/55 px-3 py-3 sm:px-5">
              <MathBlock
                display
                math="A_{4\times 3} = \begin{pmatrix} 1 & 0 & 2 \\ \mathbf{3} & \mathbf{2} & \mathbf{1} \\ 0 & 4 & 1 \\ 2 & 1 & 0 \end{pmatrix}, \qquad B_{3\times 2} = \begin{pmatrix} \mathbf{5} & 2 \\ \mathbf{3} & 4 \\ \mathbf{6} & 1 \end{pmatrix} \implies C_{4\times 2} = AB = \begin{pmatrix} 17 & 4 \\ \mathbf{27} & 15 \\ 18 & 17 \\ 13 & 8 \end{pmatrix}"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-cyan-500/25 bg-cyan-500/[0.05] p-4 text-xs leading-6 text-slate-300">
                <div className="font-semibold text-cyan-200">为什么左取一行、右取一列？</div>
                <p className="mt-1.5">
                  左矩阵 <MathBlock math="A" /> 的第 <MathBlock math="i" /> 行装着“工厂 <MathBlock math="i" /> 的 3 种产品产量”；右矩阵{' '}
                  <MathBlock math="B" /> 的第 <MathBlock math="j" /> 列装着“3 种产品的第 <MathBlock math="j" /> 项单件指标（第 1 列利润、第 2 列存储空间）”。把它们按产品一一对应相乘再相加，就得到“工厂 <MathBlock math="i" /> 的第 <MathBlock math="j" /> 项总指标” <MathBlock math="c_{ij}" />。
                </p>
              </div>
              <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.05] p-4 text-xs leading-6 text-slate-300">
                <div className="font-semibold text-amber-200">为什么中间维数必须相同？</div>
                <p className="mt-1.5">
                  在 <MathBlock math="A_{4\times \mathbf{3}} B_{\mathbf{3}\times 2} = C_{4\times 2}" /> 中，左列数 <strong>3</strong> 和右行数 <strong>3</strong> 指的都是这 <strong>3 种产品</strong>。如果产品个数对不上，就无法逐项配对；相乘后中间维数消去，结果保留外侧的 <MathBlock math="4\times 2" />（4 家工厂 × 2 项总指标）。
                </p>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: '2.2-intuition-2',
        stage: 'intuition',
        title: '为什么 AB 表示“先做 B，再做 A”？',
        render: () => (
          <Prose>
            <p>
              把平面上的点写成列向量 <MathBlock math="\boldsymbol{x}=\binom{x}{y}" />。用一个 <MathBlock math="2\times 2" /> 矩阵左乘 <MathBlock math="\boldsymbol{x}" />，会把平面上每个点送到新位置，这就是一次<strong className="text-cyan-200">线性变换</strong>（例如旋转、拉伸或剪切）。
            </p>
            <p>
              如果对 <MathBlock math="\boldsymbol{x}" /> 先施加变换 <MathBlock math="B" />，得到新向量 <MathBlock math="B\boldsymbol{x}" />；再对这个结果施加变换 <MathBlock math="A" />，就得到 <MathBlock math="A(B\boldsymbol{x})" />。因为矩阵乘法满足结合律，这两步接力等价于用乘积矩阵 <MathBlock math="AB" /> 一次完成：
            </p>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 px-4 py-3">
              <MathBlock display math="(AB)\boldsymbol{x} = A\big(B\boldsymbol{x}\big)" />
            </div>
            <p>
              列向量 <MathBlock math="\boldsymbol{x}" /> 写在最右边，离它最近的 <MathBlock math="B" /> 先作用，外层的 <MathBlock math="A" /> 后作用——所以 <strong className="text-white">AB 必须从右往左读：先 B 后 A</strong>。
            </p>
          </Prose>
        ),
      },
      {
        id: '2.2-intuition-3',
        stage: 'intuition',
        title: '旋转和剪切交换顺序，结果还一样吗？',
        render: () => (
          <PredictionChallenge
            title="交换顺序结果相同吗？"
            prompt="设 B 为逆时针旋转 90°，A 为水平剪切。先旋转再剪切（AB）与先剪切再旋转（BA）结果是否相同？"
            promptMath="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix},\quad B = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}"
            options={[
              { id: 'same', label: '相同（AB = BA）' },
              { id: 'diff', label: '不同（AB ≠ BA）' },
            ]}
            correctId="diff"
            explanation="AB = (1 −1; 1 0)，BA = (0 −1; 1 1)，两者不同。先旋转 90° 后，水平剪切作用在已经转过的图形上，所以最终位置完全不同。"
          />
        ),
      },

      /* ---------------------- 02 交互探索 ---------------------- */
      {
        id: '2.2-explore-1',
        stage: 'explore',
        title: '实验：先 B 后 A 与先 A 后 B 差在哪里？',
        wide: true,
        render: () => <Matrix2DTransformLab mode="compose" />,
      },
      {
        id: '2.2-explore-2',
        stage: 'explore',
        title: '实验：每个格子 cᵢⱼ 是怎么算出来的？',
        wide: true,
        render: () => <DotProductLinker externalPreset={dotExternalPreset} />,
      },

      /* ---------------------- 03 数学定义 ---------------------- */
      {
        id: '2.2-def-1',
        stage: 'definition',
        title: '矩阵加法和数乘分别对应什么几何变化？',
        render: () => (
          <div className="space-y-4">
            <GeoIntuitionBlock title="几何意义 · 均匀缩放与向量相加">
              <p>
                • <strong>数乘 <MathBlock math="\lambda A" /></strong>：先对空间做变换 <MathBlock math="A" />，再把结果沿所有方向均匀缩放 <MathBlock math="\lambda" /> 倍（<MathBlock math="\lambda < 0" /> 时反向翻转）。
              </p>
              <p className="mt-1.5">
                • <strong>加法 <MathBlock math="A + B" /></strong>：对同一输入 <MathBlock math="\boldsymbol{x}" />，把两个输出向量 <MathBlock math="A\boldsymbol{x}" /> 与 <MathBlock math="B\boldsymbol{x}" /> 按平行四边形法则相加得 <MathBlock math="(A+B)\boldsymbol{x}" />。只有当 <MathBlock math="A, B" /> 的行数和列数都相等（同型矩阵）时，两个输出向量才在同一个空间里，才能相加。
              </p>
            </GeoIntuitionBlock>
            <DefinitionBlock
              label="定义 1 · 线性运算"
              title="同型矩阵的加法与数乘"
              math="A+B=(a_{ij}+b_{ij}),\qquad \lambda A=(\lambda a_{ij})"
            >
              设 <MathBlock math="A=(a_{ij}),\ B=(b_{ij})" /> 均为 <MathBlock math="m\times n" /> 矩阵。加法与数乘满足交换律、结合律与分配律。
            </DefinitionBlock>
          </div>
        ),
      },
      {
        id: '2.2-def-2',
        stage: 'definition',
        title: '矩阵乘法 AB 的严格定义是什么？',
        render: () => (
          <div className="space-y-4">
            <GeoIntuitionBlock title="几何意义 · 追踪基向量的两次落点">
              <MathBlock math="B" /> 的第 <MathBlock math="j" /> 列 <MathBlock math="\boldsymbol{b}_j" /> 是第 <MathBlock math="j" /> 个坐标基向量经 <MathBlock math="B" /> 后的落点；再施加 <MathBlock math="A" /> 得 <MathBlock math="A\boldsymbol{b}_j" />，它就是 <MathBlock math="AB" /> 的第 <MathBlock math="j" /> 列。因为 <MathBlock math="B" /> 的输出维数必须等于 <MathBlock math="A" /> 能接收的输入维数，所以要求左列数 = 右行数。
            </GeoIntuitionBlock>
            <DefinitionBlock
              label="定义 2 · 矩阵乘法"
              title="维度匹配与逐元公式"
              math="A_{m\times s}B_{s\times n}=C_{m\times n},\qquad c_{ij}=\sum_{k=1}^{s}a_{ik}b_{kj}=a_{i1}b_{1j}+\cdots+a_{is}b_{sj}"
            >
              满足<strong>结合律</strong> <MathBlock math="(AB)C=A(BC)" />、<strong>分配律</strong>，以及 <MathBlock math="E_m A_{m\times n} = A E_n = A" />。
            </DefinitionBlock>
          </div>
        ),
      },
      {
        id: '2.2-def-3',
        stage: 'definition',
        title: '为什么矩阵乘法没有交换律和消去律？',
        render: () => (
          <div className="space-y-3">
            <GeoIntuitionBlock title="几何意义 · 多维空间变换和数轴伸缩的本质区别">
              实数乘法只是数轴上的伸缩，顺序不影响结果，也不会把非零数乘成 0；而矩阵是多维变换——不同方向的操作顺序不同结果往往不同，两次降维压缩也能接力把整个空间压成原点。
            </GeoIntuitionBlock>
            <PitfallNote title="① 无交换律（变换顺序会改变最终位置）">
              一般 <MathBlock math="AB \ne BA" />，甚至 <MathBlock math="AB" /> 有意义时 <MathBlock math="BA" /> 可能维数不匹配。
              <MathBlock math="(A+B)^2 = A^2 + AB + BA + B^2" />，当且仅当 <MathBlock math="AB=BA" /> 时才等于 <MathBlock math="A^2+2AB+B^2" />。
            </PitfallNote>
            <PitfallNote title="② 有零因子（两步降维可以接力归零）">
              若 <MathBlock math="B" /> 先把平面压到一条直线上，<MathBlock math="A" /> 再把那条直线压到原点，就有 <MathBlock math="AB=O" /> 但 <MathBlock math="A \ne O,\ B \ne O" />。
            </PitfallNote>
            <PitfallNote title="③ 无消去律（信息压扁后无法反推）">
              由 <MathBlock math="AB = AC,\ A \ne O" /> 不能推出 <MathBlock math="B = C" />。适用条件：只有当 <MathBlock math="A" /> 为可逆方阵，或更一般地 <MathBlock math="A" /> 列满秩且位于乘积左侧时，才可以左消去。
            </PitfallNote>
          </div>
        ),
      },
      {
        id: '2.2-def-4',
        stage: 'definition',
        title: '为什么只有方阵能算幂，何时能拆开 (AB)ᵏ？',
        render: () => (
          <div className="space-y-4">
            <GeoIntuitionBlock title="几何意义 · 把同一个变换连续重复 k 次">
              若 <MathBlock math="A" /> 为旋转 <MathBlock math="30^\circ" />，则 <MathBlock math="A^3" /> 是连续转 3 次（<MathBlock math="90^\circ" />）。因为每次变换的输出必须回到同一个空间才能再变一次，所以<strong>只有行数等于列数的方阵才能定义幂</strong>。
            </GeoIntuitionBlock>
            <DefinitionBlock
              label="定义 3 · 方阵的幂"
              title="幂运算律与拆幂的充分条件"
              math="A^1=A,\ A^{k+1}=A^kA,\qquad A^kA^l=A^{k+l},\ (A^k)^l=A^{kl}"
            >
              只有方阵才能连乘定义幂。若 <MathBlock math="AB = BA" />，则对任意正整数 <MathBlock math="k" />，
              <MathBlock math="(AB)^k = A^k B^k" />；一般情况下不能直接拆幂。
            </DefinitionBlock>
          </div>
        ),
      },
      {
        id: '2.2-def-4b',
        stage: 'definition',
        title: '转置 Aᵀ 究竟把矩阵和向量变成了什么？',
        wide: true,
        render: () => (
          <div className="space-y-4">
            <TransposeTable />
            <p className="text-sm leading-7 text-slate-300">接下来选同样大小的方阵，才能把原矩阵和转置作用在同一个向量上。先看对称矩阵，再试旋转和剪切。观察转置能否把变换后的向量送回原位。</p>

            <TransposeGeoLab />

            <DefinitionBlock
              label="定义 4 · 转置与对称矩阵"
              title="行列互换与转置运算律"
              math="(A^T)^T=A,\quad (A+B)^T=A^T+B^T,\quad (\lambda A)^T=\lambda A^T,\quad (AB)^T=B^TA^T"
            >
              把矩阵 <MathBlock math="A" /> 的第 <MathBlock math="i" /> 行放到第 <MathBlock math="i" /> 列得到转置矩阵 <MathBlock math="A^T" />（即 <MathBlock math="(A^T)_{ji} = a_{ij}" />）。满足 <MathBlock math="A^T=A" /> 的方阵称为<strong>对称矩阵</strong>；满足 <MathBlock math="A^T=-A" /> 的方阵称为<strong>反对称矩阵</strong>（主对角元必全为 0）。
            </DefinitionBlock>
          </div>
        ),
      },
      {
        id: '2.2-def-5',
        stage: 'definition',
        title: '为什么 |λA| = λⁿ|A| 且 |AB| = |A||B|？',
        render: () => (
          <div className="space-y-4">
            <GeoIntuitionBlock title="几何意义 · 有向面积 / 体积的缩放倍率">
              <p>
                对 <MathBlock math="n" /> 阶方阵，<MathBlock math="|A|" /> 衡量变换对面积（2D）或体积（3D）的缩放倍率（负号表示定向反转，0 表示降维压扁）：
              </p>
              <p className="mt-1.5">
                • <MathBlock math="|\lambda A|=\lambda^n|A|" />：把 <MathBlock math="n" /> 条坐标轴同时缩放 <MathBlock math="\lambda" /> 倍，体积缩放 <MathBlock math="\lambda^n" /> 倍（代数上对应 <MathBlock math="n" /> 行每行提一个 <MathBlock math="\lambda" />）。
                <br />• <MathBlock math="|AB|=|A||B|" />：连续施加 <MathBlock math="B" /> 和 <MathBlock math="A" />，体积缩放倍率直接相乘。
                <br />• <MathBlock math="|A^T|=|A|" />：由第一章行列式性质 1，行与列互换不改变行列式的值。
              </p>
            </GeoIntuitionBlock>
            <DefinitionBlock
              label="定义 5 · 方阵的行列式"
              title="仅对同阶方阵适用的三条法则"
              math="|A^T|=|A|,\qquad |\lambda A|=\lambda^n|A|,\qquad |AB|=|A||B|"
            >
              对同阶方阵 <MathBlock math="A, B" />，虽一般 <MathBlock math="AB \ne BA" />，但恒有 <MathBlock math="|AB|=|BA|" />。
            </DefinitionBlock>
          </div>
        ),
      },
      {
        id: '2.2-def-6',
        stage: 'definition',
        title: '伴随矩阵 A* 乘以 A 为什么恰好等于 |A|E？',
        render: () => (
          <div className="space-y-4">
            <GeoIntuitionBlock
              title="几何意义 · 抵消扭曲，只留各向均匀缩放 |A| 倍"
              math="A A^* = A^* A = |A| E"
            >
              <MathBlock math="A^*" /> 把 <MathBlock math="A" /> 造成的旋转、剪切和各方向拉伸差异全部抵消，让复合变换变成简单的各向均匀缩放 <MathBlock math="|A|" /> 倍（即 <MathBlock math="|A|E" />）。当 <MathBlock math="|A|\ne 0" /> 时，再除以标量 <MathBlock math="|A|" /> 就得到逆矩阵 <MathBlock math="A^{-1} = \frac{1}{|A|}A^*" />。
            </GeoIntuitionBlock>
            <DefinitionBlock
              label="定义 6 · 伴随矩阵 A*"
              title="代数余子式按转置位置排列"
              math="A^*=\begin{pmatrix} A_{11} & A_{21} & \cdots & A_{n1} \\ A_{12} & A_{22} & \cdots & A_{n2} \\ \vdots & \vdots & & \vdots \\ A_{1n} & A_{2n} & \cdots & A_{nn} \end{pmatrix},\qquad AA^*=A^*A=|A|E"
            >
              第 <MathBlock math="i" /> 行第 <MathBlock math="j" /> 列的代数余子式 <MathBlock math="A_{ij}" /> 要放在 <MathBlock math="A^*" /> 的第 <MathBlock math="j" /> 行第 <MathBlock math="i" /> 列。二阶伴随口诀：<strong>主对角换位，副对角变号</strong>。
            </DefinitionBlock>
          </div>
        ),
      },

      /* ---------------------- 04 公式推导 ---------------------- */
      {
        id: '2.2-proof-1',
        stage: 'derivation',
        title: '推导：为什么 (AB)ᵀ 要把顺序反过来写成 BᵀAᵀ？',
        render: () => (
          <div className="space-y-4">
            <GeoIntuitionBlock title="先看内积直觉：为什么顺序必须倒置？">
              把 <MathBlock math="AB" /> 一步步从内积左边搬到右边：先搬最外层的 <MathBlock math="A" /> 得 <MathBlock math="(B\boldsymbol{x})\cdot(A^T\boldsymbol{y})" />，再搬内层的 <MathBlock math="B" /> 得 <MathBlock math="\boldsymbol{x}\cdot(B^T A^T\boldsymbol{y})" />，顺序自然反过来。下面用逐元计算给出严格证明。
            </GeoIntuitionBlock>
            <StepProofReveal
              title="求证：(AB)ᵀ = BᵀAᵀ"
              goalLatex="(AB)^T = B^T A^T"
              steps={MODULE_2_2_PROOFS.transposeProduct}
            />
          </div>
        ),
      },
      {
        id: '2.2-proof-2',
        stage: 'derivation',
        title: '推导：为什么 AA* = |A|E？',
        render: () => (
          <div className="min-w-0 space-y-4">
            <StepProofReveal
              title="求证：AA* = |A|E"
              goalLatex="AA^* = A^*A = |A|E"
              steps={MODULE_2_2_PROOFS.adjugateIdentity}
            />
            <div className="min-w-0 rounded-2xl border border-slate-800 bg-slate-900/50 p-4 text-sm text-slate-300 sm:p-5">
              <div className="text-xs font-semibold text-cyan-300">推论（n ≥ 2 阶方阵）</div>
              <MathBlock display math="|A||A^*|=\big||A|E\big|=|A|^n\ \xrightarrow{|A|\ne 0}\ |A^*|=|A|^{n-1}" />
              <MathBlock display math="(\lambda A)^*=\lambda^{n-1}A^*,\qquad (A^T)^*=(A^*)^T" />
              <p className="mt-1 text-xs leading-6 text-slate-400">
                当 <MathBlock math="|A|=0" /> 且 <MathBlock math="n\ge 2" /> 时，由 <MathBlock math="R(A)\le n-1" /> 可另行验证 <MathBlock math="|A^*|=0=|A|^{n-1}" /> 依然成立。
              </p>
            </div>
          </div>
        ),
      },

      /* ---------------------- 05 典型例题 ---------------------- */
      ...examProblems.map((problem, idx) => ({
        id: `2.2-exam-${idx + 1}`,
        stage: 'examples' as const,
        title: `例题 ${idx + 1}：${problem.title}`,
        render: () => <ExamProblemCard problem={problem} />,
      })),

      /* ---------------------- 06 解题方法 ---------------------- */
      {
        id: '2.2-methods',
        stage: 'methods',
        title: '解题方法（4 类题型）',
        render: () => <MethodTabs items={METHODS_2_2} />,
      },

      /* ---------------------- 07 独立练习 ---------------------- */
      ...MODULE_2_2_EXERCISES.map((q, idx) => ({
        id: `2.2-ex-${idx + 1}`,
        stage: 'practice' as const,
        title: `练习 ${idx + 1}：${q.title}`,
        render: () => <ExerciseCard question={q} index={idx} />,
      })),

      /* ---------------------- 08 掌握检测 ---------------------- */
      {
        id: '2.2-mastery',
        stage: 'mastery',
        title: '掌握检测',
        render: () => (
          <MasteryQuiz
            sectionId="2.2"
            sectionTitle="2.2 矩阵的运算"
            questions={MODULE_2_2_QUIZ}
            coreTask={{
              title: '完整计算矩阵乘积并说明元素来源',
              render: (onResult) => <CoreTask2_2Card onResult={onResult} />,
            }}
          />
        ),
      },
    ];
  }, [dotExternalPreset]);

  return (
    <LessonDeck
      sectionId="2.2"
      chapterLabel="第二章 · §2"
      title="矩阵的运算"
      subtitle="线性运算 · 矩阵乘法 · 方阵的幂 · 转置与对称矩阵 · 行列式 · 伴随矩阵"
      sourceNote="同济第七版 第二章 §2"
      slides={slides}
      activeIndex={activeIndex}
      onIndexChange={setActiveIndex}
      onNavigate={onNavigate}
    />
  );
};

export default Section2_2Page;
