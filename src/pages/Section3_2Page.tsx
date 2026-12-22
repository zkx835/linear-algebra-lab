import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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
import { FirstRowEliminationRamp } from '@/components/learning/BeginnerRamps';
import { CoreTask3_2Card } from '@/components/learning/MasteryCoreTasks';
import { MathBlock } from '@/components/math/MathBlock';
import { RankCollapse3DLab } from '@/components/viz/RankCollapse3DLab';
import { EliminationSandbox } from '@/components/viz/EliminationSandbox';
import type { AppRoute } from '@/components/layout/AppShell';
import {
  MODULE_3_2_EXAM_PROBLEMS,
  MODULE_3_2_EXERCISES,
  MODULE_3_2_PROOFS,
  MODULE_3_2_PROPERTIES,
  MODULE_3_2_QUIZ,
} from '@/data/module3_2';

const RankPropertyStepper: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const current = MODULE_3_2_PROPERTIES[idx];

  return (
    <div className="min-w-0 space-y-5">
      <div className="flex flex-wrap gap-1.5">
        {MODULE_3_2_PROPERTIES.map((prop, i) => {
          const active = i === idx;
          return (
            <button
              key={prop.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                active
                  ? 'bg-cyan-400/20 text-cyan-100 ring-1 ring-cyan-400/50'
                  : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              性质 {i + 1} · {prop.title.split('（')[0]}
            </button>
          );
        })}
      </div>

      <div key={current.id} className="animate-page-enter min-w-0 rounded-2xl border border-slate-800 bg-slate-900/55 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <span className="font-mono font-semibold text-cyan-300">
            性质 {idx + 1} / {MODULE_3_2_PROPERTIES.length}
          </span>
          <span>{current.title}</span>
        </div>

        <div className="my-4 min-w-0 rounded-xl bg-slate-950/70 px-3 py-3 sm:px-4">
          <MathBlock display math={current.formula} />
        </div>

        <div className="space-y-3 text-sm leading-7">
          <p className="text-slate-200">
            <span className="mr-1.5 rounded bg-amber-500/15 px-1.5 py-0.5 text-xs font-semibold text-amber-200">
              几何意义
            </span>
            {current.intuition}
          </p>
          <p className="text-slate-300">
            <span className="mr-1.5 rounded bg-violet-500/15 px-1.5 py-0.5 text-xs font-semibold text-violet-200">
              适用条件与考法
            </span>
            {current.examTip}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-800 px-3 py-1.5 text-slate-300 hover:border-slate-600 disabled:opacity-30"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> 上一条
          </button>
          <button
            type="button"
            disabled={idx === MODULE_3_2_PROPERTIES.length - 1}
            onClick={() => setIdx((i) => Math.min(MODULE_3_2_PROPERTIES.length - 1, i + 1))}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-cyan-200 hover:bg-slate-700 disabled:opacity-30"
          >
            下一条 <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

const METHODS_3_2: MethodTabItem[] = [
  {
    id: 'r1',
    shortTitle: '初等行变换求秩',
    title: '方法 1：初等行变换求秩（含增广矩阵 (A|b)）',
    when: '数字矩阵求秩、找最高阶非零子式、同时求 R(A) 与 R(A|b)',
    steps: [
      { text: '只作初等行变换化为行阶梯形（无需化到行最简形）。' },
      { text: '非零行数 r 即 R(A)；对增广矩阵 (A|b) 做一轮消元可同时读出 R(A) 与 R(A|b)，据此判断 Ax=b 是否有解。' },
      { text: '找最高阶非零子式时，取行阶梯形首非零元所在 r 列回原矩阵 A，再选 r 个线性无关行即可。' },
    ],
    tip: '对 (A|b) 只能作初等行变换，不可作列变换；连接记号用“~”不用“=”。',
  },
  {
    id: 'r2',
    shortTitle: '含参方阵求秩',
    title: '方法 2：含参数方阵的秩',
    when: 'n 阶含参方阵讨论 R(A)',
    steps: [
      { text: '先算 |A|，解出所有使 |A| = 0 的临界参数值。', math: '|A|\\ne0\\iff R(A)=n' },
      { text: '把每个临界值逐一代回原矩阵 A，用行变换求秩。' },
      { text: '分情况写结论，剔除使秩降到 ≤ n−2 的增根。' },
    ],
    tip: '先算行列式定临界值，再逐个代回检验。',
  },
  {
    id: 'r3',
    shortTitle: '含参长方阵',
    title: '方法 3：含参数长方形矩阵的秩',
    when: '非方阵或行列式难算',
    steps: [
      { text: '直接作初等行变换，把含参行尽量换到右下角。' },
      { text: '不可直接除以可能为 0 的含参式子，须先单独讨论其为 0 的情形。' },
      { text: '按阶梯形右下角含参元素是否为 0 分情况定秩。' },
    ],
    tip: '除以含参式子前先分类讨论零点。',
  },
  {
    id: 'r4',
    shortTitle: '秩的不等式证明',
    title: '方法 4：抽象矩阵秩的等式 / 不等式证明',
    when: '抽象矩阵证明题',
    steps: [
      { text: 'AB = O：用 R(A) + R(B) ≤ n（n 为 A 列数 / B 行数）。' },
      { text: '两秩之和 ≥ n：凑 X + Y = 满秩阵（如 2E），用 R(X + Y) ≤ R(X) + R(Y)。' },
      {
        text: '可逆方阵因子 P、Q 左右乘均可消去：R(PAQ) = R(A)；列满秩矩阵在左侧（A_{m×n}, R(A)=n）可左消去得 R(AB)=R(B)；行满秩矩阵在右侧（B_{n×l}, R(B)=n）可右消去得 R(AB)=R(A)（位置不可颠倒）。',
      },
      { text: '证明等式常用双向挟逼（≤ 且 ≥）。' },
    ],
    tip: '伴随矩阵秩（n ≥ 3）：R(A)=n ⟹ n；R(A)=n−1 ⟹ 1；R(A)<n−1 ⟹ 0。',
  },
];

const Section3_2Page: React.FC<{ onNavigate?: (route: AppRoute) => void }> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [elimPreset, setElimPreset] = useState<{
    matrix: string[][];
    augmentedCol: number | null;
  } | null>(null);
  const [rankPreset, setRankPreset] = useState<string[][] | undefined>(undefined);

  const slides: LessonSlide[] = useMemo(() => {
    const examProblems = MODULE_3_2_EXAM_PROBLEMS.map((p) => {
      if (p.id === 'exam-3-2-1') {
        return {
          ...p,
          onSendToLab: () => {
            setElimPreset({
              matrix: [
                ['1', '2', '3', '-1', '1'],
                ['2', '4', '6', '-2', '2'],
                ['1', '3', '4', '0', '2'],
              ],
              augmentedCol: null,
            });
            setActiveIndex(4);
          },
        };
      }
      if (p.id === 'exam-3-2-2') {
        return {
          ...p,
          labPresetLabel: '在 3D 探测仪中查看 t = 1',
          onSendToLab: () => {
            setRankPreset([
              ['1', '-2', '3'],
              ['-1', '2', '-3'],
              ['1', '-2', '3'],
            ]);
            setActiveIndex(2);
          },
        };
      }
      if (p.id === 'exam-3-2-4') {
        return {
          ...p,
          onSendToLab: () => {
            setElimPreset({
              matrix: [
                ['1', '-1', '2', '1'],
                ['2', '-1', '3', '3'],
                ['1', '0', '1', '5'],
              ],
              augmentedCol: 3,
            });
            setActiveIndex(4);
          },
        };
      }
      return p;
    });

    return [
      /* ---------------------- 01 直观理解 ---------------------- */
      {
        id: '3.2-intuition-1',
        stage: 'intuition',
        title: '行列式为 0 时，怎么知道空间被压成了面还是线？',
        render: () => (
          <Prose>
            <p>
              3 阶矩阵把三维空间映射到三维空间，但变换后的结果可能是三维体，也可能被压扁成<strong className="text-cyan-200">平面</strong>、<strong className="text-cyan-200">直线</strong>或<strong className="text-cyan-200">原点</strong>。
            </p>
            <p>
              <MathBlock math="|A|=0" /> 只告诉我们体积变成了 0（发生了降维），却没说出降到了几维。<strong>矩阵的秩 R(A)</strong> 给出的就是变换后输出空间的真实维数：
            </p>
            <div className="rounded-2xl border border-cyan-500/25 bg-cyan-500/[0.06] px-5 py-4 text-sm text-cyan-100">
              <strong>R(A) = 变换后输出空间的维数</strong>
              <span className="mt-1 block text-xs text-slate-400">
                三维体 → R=3 · 平面 → R=2 · 直线 → R=1 · 原点 → R=0
              </span>
            </div>
          </Prose>
        ),
      },
      {
        id: '3.2-intuition-2',
        stage: 'intuition',
        title: '这个 3×3 矩阵把三维空间压成了几维？',
        render: () => (
          <PredictionChallenge
            title="输出空间是几维？"
            prompt="下列矩阵的第 3 列等于第 1 列与第 2 列之和，它把三维空间映射到什么？"
            promptMath="A=\begin{pmatrix}1&0&1\\0&1&1\\1&1&2\end{pmatrix}"
            options={[
              { id: 'space', label: '整个三维空间（R = 3）' },
              { id: 'plane', label: '过原点的平面（R = 2）' },
              { id: 'line', label: '过原点的直线（R = 1）' },
              { id: 'point', label: '原点（R = 0）' },
            ]}
            correctId="plane"
            explanation="输出向量均为三列的线性组合；第 3 列可以由前两列相加得到，不提供新方向，前两列张成平面，故 R(A) = 2，|A| = 0。"
          />
        ),
      },

      /* ---------------------- 02 交互探索 ---------------------- */
      {
        id: '3.2-explore-1',
        stage: 'explore',
        title: '实验：三维立方体如何坍缩成面、线或原点？',
        wide: true,
        render: () => <RankCollapse3DLab externalMatrix={rankPreset} />,
      },
      {
        id: '3.2-explore-ramp',
        stage: 'explore',
        title: '为什么把第 2 行减去第 1 行的 2 倍，秩不会变？',
        render: () => <FirstRowEliminationRamp />,
      },
      {
        id: '3.2-explore-2',
        stage: 'explore',
        title: '实验：用初等行变换化行阶梯形求秩',
        wide: true,
        render: () => (
          <EliminationSandbox
            externalMatrix={elimPreset?.matrix}
            externalAugmentedCol={elimPreset?.augmentedCol ?? null}
          />
        ),
      },

      /* ---------------------- 03 数学定义 ---------------------- */
      {
        id: '3.2-def-1',
        stage: 'definition',
        title: '什么是 k 阶子式？它为什么能定义秩 R(A)？',
        render: () => (
          <div className="space-y-4">
            <GeoIntuitionBlock title="几何意义 · k 维坐标投影体积">
              <p>
                从矩阵 <MathBlock math="A" /> 中挑出 <MathBlock math="k" /> 列，相当于看这 <MathBlock math="k" /> 个输出列向量张成的 <MathBlock math="k" /> 维体；再挑出 <MathBlock math="k" /> 行，相当于把它投影到选定的 <MathBlock math="k" /> 条坐标轴上——<strong>k 阶子式的绝对值就是这个投影的 k 维体积</strong>。
              </p>
              <p className="mt-1.5">
                输出空间维数为 <MathBlock math="r" /> 时，必存在非零 <MathBlock math="r" /> 维投影体积（存在 <MathBlock math="r" /> 阶非零子式），而所有 <MathBlock math="(r+1)" /> 维投影体积全为 0。
              </p>
            </GeoIntuitionBlock>
            <DefinitionBlock label="定义 1 · k 阶子式" title="任取 k 行 k 列交叉元素构成 k 阶行列式">
              在 <MathBlock math="m\times n" /> 矩阵 <MathBlock math="A" /> 中任取 <MathBlock math="k" /> 行 <MathBlock math="k" /> 列（<MathBlock math="k\le\min\{m,n\}" />），按原位置次序组成的 <MathBlock math="k" /> 阶行列式称为 <MathBlock math="A" /> 的 <strong>k 阶子式</strong>（共 <MathBlock math="C_m^k C_n^k" /> 个）。
            </DefinitionBlock>
            <DefinitionBlock
              label="定义 2 · 矩阵的秩"
              title="最高阶非零子式的阶数"
              math="R(A)=r\iff \text{存在 } r \text{ 阶非零子式 } D,\ \text{且所有 } r+1 \text{ 阶子式（若存在）全为 } 0"
            >
              规定零矩阵的秩为 0。存在 <MathBlock math="s" /> 阶非零子式 <MathBlock math="\implies R(A)\ge s" />；所有 <MathBlock math="t" /> 阶子式全为 0 <MathBlock math="\implies R(A)<t" />。
            </DefinitionBlock>
          </div>
        ),
      },
      {
        id: '3.2-def-2',
        stage: 'definition',
        title: '列满秩、行满秩与方阵可逆有什么区别？',
        render: () => (
          <div className="space-y-4">
            <GeoIntuitionBlock title="几何意义 · 不丢维度（单射）vs 铺满目标空间（满射）">
              <p>
                • <strong>列满秩（<MathBlock math="R(A)=n,\ m\ge n" />）</strong>：输入空间的 <MathBlock math="n" /> 个独立方向全部保留，不同输入不会撞到同一点（单射）。
                <br />• <strong>行满秩（<MathBlock math="R(A)=m,\ m\le n" />）</strong>：输出像空间铺满整个 <MathBlock math="m" /> 维目标空间，每个目标点都可达（满射）。
                <br />• <strong>方阵满秩（<MathBlock math="m=n=R(A)" />）</strong>：既单射又满射，一一对应，故仅方阵满秩才存在逆矩阵。
              </p>
            </GeoIntuitionBlock>
            <DefinitionBlock
              label="定义 3 · 满秩与降秩"
              title="方阵可逆的充要条件"
              math="A_{n\times n}\ \text{可逆}\iff |A|\ne0\iff R(A)=n"
            >
              对 <MathBlock math="m\times n" /> 矩阵，<MathBlock math="R(A)=\min\{m,n\}" /> 称满秩（<MathBlock math="R(A)=m" /> 行满秩，<MathBlock math="R(A)=n" /> 列满秩），否则降秩。长方阵即使满秩也不可逆。
            </DefinitionBlock>
            <PitfallNote title="|A| = 0 不等于 R(A) = n − 1">
              <MathBlock math="|A|=0" /> 只保证 <MathBlock math="R(A)\le n-1" />；题目要求 <MathBlock math="R(A)=n-1" /> 时，解出参数须逐个代回，剔除使秩更低的增根。
            </PitfallNote>
          </div>
        ),
      },
      {
        id: '3.2-def-3',
        stage: 'definition',
        title: '为什么初等行变换不改变秩，且能同时判解？',
        render: () => (
          <div className="space-y-4">
            <GeoIntuitionBlock title="几何意义 · 换坐标系不改变空间维数">
              <p>
                左乘可逆方阵 <MathBlock math="P" />（初等行变换）是对输出空间换坐标系，右乘可逆方阵 <MathBlock math="Q" />（初等列变换）是对输入空间换基；坐标系变化不改变像空间的真实维数，故 <MathBlock math="R(PAQ)=R(A)" />。
              </p>
              <p className="mt-1.5">
                • <strong>增广矩阵 <MathBlock math="(A\mid b)" /></strong>（竖线左为未知数系数矩阵 <MathBlock math="A" />，右为等号右侧常数列 <MathBlock math="\boldsymbol{b}" />）：若 <MathBlock math="R(A\mid b)=R(A)" />，说明 <MathBlock math="\boldsymbol{b}" /> 落在 <MathBlock math="A" /> 的列空间里（<strong>有解</strong>）；若 <MathBlock math="R(A\mid b)=R(A)+1" />，说明 <MathBlock math="\boldsymbol{b}" /> 戳出了列空间，消元必出现 <MathBlock math="0=c\;(c\ne 0)" /> 的矛盾行（<strong>无解</strong>）。
              </p>
            </GeoIntuitionBlock>
            <DefinitionBlock
              label="定理 2 · 初等变换保秩"
              title="行阶梯形非零行数即 R(A)"
              math="A\sim B\ \Longrightarrow\ R(A)=R(B);\qquad P,Q\ \text{为可逆方阵}\Longrightarrow R(PAQ)=R(A)"
            >
              只作初等行变换化为<strong>行阶梯形</strong>，非零行数即为 <MathBlock math="R(A)" />；对增广矩阵 <MathBlock math="(A\mid b)" /> 做一轮初等行消元即可同时读出 <MathBlock math="R(A)" /> 与 <MathBlock math="R(A\mid b)" />。
            </DefinitionBlock>
            <PitfallNote title="最高阶非零子式不唯一">
              只作初等行变换时，阶梯形首非零元所在<strong>列号</strong>可直接回原矩阵取列，行号须在原矩阵中确认线性无关。
            </PitfallNote>
          </div>
        ),
      },

      /* ---------------------- 04 公式推导 ---------------------- */
      {
        id: '3.2-proof-1',
        stage: 'derivation',
        title: '推导：初等行变换为什么一定保秩？',
        render: () => (
          <StepProofReveal
            title="求证：初等行变换不改变矩阵的秩"
            goalLatex="A\stackrel{r}{\sim}B\ \Longrightarrow\ R(A)=R(B)"
            steps={MODULE_3_2_PROOFS.rrefPreservesRank}
          />
        ),
      },
      {
        id: '3.2-proof-2',
        stage: 'derivation',
        title: '推导：如何证明 R(A+E) + R(A−E) ≥ n？',
        render: () => (
          <StepProofReveal
            title="求证：R(A + E) + R(A − E) ≥ n"
            goalLatex="R(A+E)+R(A-E)\ge n"
            steps={MODULE_3_2_PROOFS.rankInequalityExample}
          />
        ),
      },
      {
        id: '3.2-proof-3',
        stage: 'derivation',
        title: '秩的 8 条常用性质与适用条件',
        render: () => <RankPropertyStepper />,
      },

      /* ---------------------- 05 典型例题 ---------------------- */
      ...examProblems.map((problem, idx) => ({
        id: `3.2-exam-${idx + 1}`,
        stage: 'examples' as const,
        title: `例题 ${idx + 1}：${problem.title}`,
        render: () =>
          problem.id === 'exam-3-2-4' ? (
            <div className="space-y-4">
              <ExamProblemCard problem={problem} />
              <PredictionChallenge
                title="变式预测：把最后一行的 3 改成 0 会怎样？"
                prompt="如果保持消元后的其他数字不变，只把最后一行 (0, 0, 0 | 3) 右边的 3 改成 0，这一行还矛盾吗？两个秩各是多少？能断定有唯一解吗？"
                promptMath="\left(\begin{array}{ccc|c} 1 & -1 & 2 & 1 \\ 0 & 1 & -1 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right)"
                options={[
                  { id: 'no-sol', label: '仍然矛盾，方程组无解' },
                  { id: 'unique', label: '不再矛盾，R(A) = R(A|b) = 2，且有唯一解' },
                  { id: 'infinite', label: '不再矛盾，R(A) = R(A|b) = 2，有解但不是唯一解（无穷多解）' },
                  { id: 'rank3', label: 'R(A) = 2, R(A|b) = 3，方程组有解' },
                ]}
                correctId="infinite"
                explanation="最后一行变为 (0, 0, 0 | 0)，说的是 0x₁ + 0x₂ + 0x₃ = 0，不再矛盾。此时遮住或露出右边一列，非零行都是 2 行，故 R(A) = R(A|b) = 2，方程组有解。但不能断定有唯一解：本题共有 3 个未知数，只提供了 2 个独立方程，还剩 3 − 2 = 1 个自由变量，所以有无穷多解。"
              />
            </div>
          ) : (
            <ExamProblemCard problem={problem} />
          ),
      })),

      /* ---------------------- 06 解题方法 ---------------------- */
      {
        id: '3.2-methods',
        stage: 'methods',
        title: '解题方法（4 类题型）',
        render: () => <MethodTabs items={METHODS_3_2} />,
      },

      /* ---------------------- 07 独立练习 ---------------------- */
      ...MODULE_3_2_EXERCISES.map((q, idx) => ({
        id: `3.2-ex-${idx + 1}`,
        stage: 'practice' as const,
        title: `练习 ${idx + 1}：${q.title}`,
        render: () => <ExerciseCard question={q} index={idx} />,
      })),

      /* ---------------------- 08 掌握检测 ---------------------- */
      {
        id: '3.2-mastery',
        stage: 'mastery',
        title: '掌握检测',
        render: () => (
          <MasteryQuiz
            sectionId="3.2"
            sectionTitle="3.2 矩阵的秩"
            questions={MODULE_3_2_QUIZ}
            coreTask={{
              title: '初等行消元求秩并选出最高阶非零子式',
              render: (onResult) => <CoreTask3_2Card onResult={onResult} />,
            }}
          />
        ),
      },
    ];
  }, [elimPreset, rankPreset]);

  return (
    <LessonDeck
      sectionId="3.2"
      chapterLabel="第三章 · §2"
      title="矩阵的秩"
      subtitle="输出空间维数 · k 阶子式 · 行阶梯形 · 增广矩阵 (A|b) · 秩的性质与不等式"
      sourceNote="同济第七版 第三章 §2"
      slides={slides}
      activeIndex={activeIndex}
      onIndexChange={setActiveIndex}
      onNavigate={onNavigate}
    />
  );
};

export default Section3_2Page;
