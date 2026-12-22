import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { MathBlock } from '@/components/math/MathBlock';
import { MatrixEditor } from '@/components/math/MatrixEditor';
import {
  gradeAugmentedRank,
  gradeEigenvector,
  gradeMatrix,
  gradeScalar,
  gradeSubspaceAnswer,
  type GradeResult,
} from '@/math/grader';
import type { QInput } from '@/math/rational';
import { getSectionMasterySummary } from '@/store/mastery';
import { useAppStore } from '@/store/useAppStore';

/* -------------------------------------------------------------------------- */
/* 1. PredictionChallenge: 预测 -> 验证 -> 解释                                */
/* -------------------------------------------------------------------------- */
export interface PredictionOption {
  id: string;
  label: string;
  math?: string;
}

interface PredictionChallengeProps {
  title: string;
  prompt: string;
  promptMath?: string;
  options: PredictionOption[];
  correctId: string;
  explanation: string;
  onUnlockVisual?: () => void;
}

export const PredictionChallenge: React.FC<PredictionChallengeProps> = ({
  title,
  prompt,
  promptMath,
  options,
  correctId,
  explanation,
  onUnlockVisual,
}) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const isCorrect = selected === correctId;

  const handleConfirm = () => {
    if (!selected) return;
    setRevealed(true);
    onUnlockVisual?.();
  };

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-slate-900/90 to-slate-900/95 p-5 shadow-lg">
      <div className="flex items-center gap-2 text-amber-300">
        <Compass className="h-4 w-4 shrink-0" />
        <span className="text-xs font-semibold tracking-wider">{title}</span>
      </div>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{prompt}</p>
      {promptMath && (
        <div className="my-3 rounded-xl bg-slate-950/70 px-4 py-2.5">
          <MathBlock display math={promptMath} />
        </div>
      )}

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {options.map((opt) => {
          const isChosen = selected === opt.id;
          let cls =
            'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-amber-400/50 hover:text-white';
          if (revealed) {
            if (opt.id === correctId) {
              cls = 'border-emerald-400 bg-emerald-500/15 text-emerald-100';
            } else if (isChosen) {
              cls = 'border-rose-400 bg-rose-500/15 text-rose-100';
            }
          } else if (isChosen) {
            cls = 'border-amber-400 bg-amber-500/15 text-amber-100';
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={revealed}
              onClick={() => setSelected(opt.id)}
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
            >
              <span className="font-medium">{opt.label}</span>
              {opt.math && <MathBlock math={opt.math} />}
            </button>
          );
        })}
      </div>

      {!revealed ? (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            disabled={!selected}
            onClick={handleConfirm}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Play className="h-3.5 w-3.5" />
            验证
          </button>
        </div>
      ) : (
        <div
          className={`mt-4 rounded-xl border p-3.5 text-sm leading-relaxed ${
            isCorrect
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100'
              : 'border-cyan-500/30 bg-cyan-500/10 text-slate-200'
          }`}
        >
          <div className="mb-1 flex items-center gap-1.5 font-semibold">
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>正确</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 text-cyan-400" />
                <span>解析</span>
              </>
            )}
          </div>
          <p className="text-xs leading-relaxed text-slate-300">{explanation}</p>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. StepProofReveal: 可交互分步公式推导                                      */
/* -------------------------------------------------------------------------- */
export interface ProofStepItem {
  id: string;
  statement: string;
  math?: string;
  reasonTitle: string;
  reasonDetail: string;
}

export const StepProofReveal: React.FC<{
  title: string;
  goalLatex?: string;
  steps: ProofStepItem[];
}> = ({ title, goalLatex, steps }) => {
  const [visibleCount, setVisibleCount] = useState(1);
  const [openReasons, setOpenReasons] = useState<Record<string, boolean>>({});

  const toggleReason = (id: string) => {
    setOpenReasons((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-w-0 rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="min-w-0 text-base font-semibold text-white">{title}</h4>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setVisibleCount(steps.length)}
            className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:border-cyan-500/50 hover:text-cyan-200"
          >
            展开全部
          </button>
          <button
            type="button"
            onClick={() => {
              setVisibleCount(1);
              setOpenReasons({});
            }}
            className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-400 hover:text-slate-200"
          >
            重置
          </button>
        </div>
      </div>

      {goalLatex && (
        <div className="mt-3 min-w-0 rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2 sm:px-4">
          <MathBlock display math={goalLatex} />
        </div>
      )}

      <div className="mt-4 space-y-3">
        {steps.slice(0, visibleCount).map((step, idx) => (
          <div
            key={step.id}
            className="min-w-0 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3.5 transition"
          >
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex min-w-0 flex-1 items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 font-mono text-xs font-semibold text-cyan-300">
                  {idx + 1}
                </span>
                <p className="min-w-0 flex-1 break-words text-sm leading-6 text-slate-200">
                  {step.statement}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleReason(step.id)}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1 text-xs text-cyan-300 hover:border-cyan-400/50"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                依据
              </button>
            </div>
            {step.math && (
              <div className="mt-2 min-w-0 w-full rounded-lg bg-slate-900/50 px-2.5 py-1 sm:px-3">
                <MathBlock display math={step.math} />
              </div>
            )}
            {openReasons[step.id] && (
              <div className="mt-2.5 rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-2 text-xs leading-relaxed text-cyan-100 sm:ml-7">
                <span className="font-semibold">{step.reasonTitle}：</span>
                {step.reasonDetail}
              </div>
            )}
          </div>
        ))}
      </div>

      {visibleCount < steps.length && (
        <button
          type="button"
          onClick={() => setVisibleCount((c) => Math.min(steps.length, c + 1))}
          className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/20 px-4 py-2 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-500/30"
        >
          下一步推导（{visibleCount}/{steps.length}）
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. ExamProblemCard: 典型考题精讲（提示 + 分步解析 + 易错点 + 实验室联动）    */
/* -------------------------------------------------------------------------- */
export interface ExamProblemSpec {
  id: string;
  tag: '基础巩固' | '期末高频' | '考研真题风格';
  title: string;
  questionText: string;
  questionLatex?: string;
  hint: string;
  solutionSteps: Array<{ label: string; latex?: string; note?: string }>;
  pitfall: string;
  labPresetLabel?: string;
  onSendToLab?: () => void;
}

export const ExamProblemCard: React.FC<{ problem: ExamProblemSpec }> = ({ problem }) => {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const badgeStyle =
    problem.tag === '考研真题风格'
      ? 'bg-violet-500/20 text-violet-200 border-violet-500/30'
      : problem.tag === '期末高频'
        ? 'bg-cyan-500/20 text-cyan-200 border-cyan-500/30'
        : 'bg-emerald-500/20 text-emerald-200 border-emerald-500/30';

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}>
            {problem.tag}
          </span>
          <h4 className="text-sm font-semibold text-white">{problem.title}</h4>
        </div>
        {problem.onSendToLab && (
          <button
            type="button"
            onClick={problem.onSendToLab}
            className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-2.5 py-1 text-xs font-medium text-cyan-200 hover:bg-cyan-500/25"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {problem.labPresetLabel ?? '在上方实验室载入本题'}
          </button>
        )}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-200">{problem.questionText}</p>
      {problem.questionLatex && (
        <div className="my-2.5 rounded-xl bg-slate-950/75 px-4 py-2">
          <MathBlock display math={problem.questionLatex} />
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setShowHint((v) => !v)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs text-amber-200 hover:border-amber-400/50"
        >
          <Lightbulb className="h-3.5 w-3.5" />
          {showHint ? '收起思路提示' : '查看思路提示'}
        </button>
        <button
          type="button"
          onClick={() => setShowSolution((v) => !v)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs text-cyan-200 hover:border-cyan-400/50"
        >
          {showSolution ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
          {showSolution ? '收起分步解答' : '展开分步解答与易错点'}
        </button>
      </div>

      {showHint && (
        <div className="mt-3 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-100">
          <strong className="font-semibold">破题思路：</strong>
          {problem.hint}
        </div>
      )}

      {showSolution && (
        <div className="mt-3 min-w-0 space-y-2.5 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 sm:p-4">
          {problem.solutionSteps.map((st, idx) => (
            <div key={idx} className="min-w-0 text-sm text-slate-200">
              <div className="flex min-w-0 items-start gap-2">
                <span className="mt-0.5 shrink-0 font-mono text-xs text-cyan-400">[{idx + 1}]</span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-300">{st.label}</p>
                  {st.latex && <MathBlock display math={st.latex} />}
                  {st.note && <p className="text-xs leading-relaxed text-slate-400">{st.note}</p>}
                </div>
              </div>
            </div>
          ))}
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-100">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            <div className="min-w-0">
              <strong>易错点警示：</strong>
              {problem.pitfall}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. ExerciseItem & ExerciseCard: 独立练习（支持选择 / 标量 / 矩阵 / 非唯一向量） */
/* -------------------------------------------------------------------------- */
export type ExerciseQuestion =
  | {
      id: string;
      sectionId: string;
      type: 'choice';
      title: string;
      prompt: string;
      promptLatex?: string;
      options: Array<{ id: string; text: string; latex?: string }>;
      correctId: string;
      explanation: string;
      errorTag?: 'concept' | 'calculation' | 'edge-case' | 'logic';
    }
  | {
      id: string;
      sectionId: string;
      type: 'scalar';
      title: string;
      prompt: string;
      promptLatex?: string;
      expected: QInput;
      placeholder?: string;
      explanation: string;
      errorTag?: 'concept' | 'calculation' | 'edge-case' | 'logic';
    }
  | {
      id: string;
      sectionId: string;
      type: 'matrix';
      title: string;
      prompt: string;
      promptLatex?: string;
      expected: QInput[][];
      fieldLabels?: string[];
      explanation: string;
      errorTag?: 'concept' | 'calculation' | 'edge-case' | 'logic';
    }
  | {
      id: string;
      sectionId: string;
      type: 'subspace-vectors';
      title: string;
      prompt: string;
      promptLatex?: string;
      mode: 'maximal-independent' | 'fundamental-solution';
      matrixData: QInput[][]; // for maximal-independent: originalCols; for fundamental-solution: A
      vectorCount: number;
      vectorDim: number;
      explanation: string;
      errorTag?: 'concept' | 'calculation' | 'edge-case' | 'logic';
    }
  | {
      id: string;
      sectionId: string;
      type: 'augmented-rank';
      title: string;
      prompt: string;
      promptLatex?: string;
      expectedRankA: number;
      expectedRankAug: number;
      expectedSolvable: boolean;
      explanation: string;
      errorTag?: 'concept' | 'calculation' | 'edge-case' | 'logic';
    }
  | {
      id: string;
      sectionId: string;
      type: 'eigenvector';
      title: string;
      prompt: string;
      promptLatex?: string;
      matrixA: QInput[][];
      lambda: QInput;
      vectorDim: number;
      explanation: string;
      errorTag?: 'concept' | 'calculation' | 'edge-case' | 'logic';
    };

export const ExerciseCard: React.FC<{
  question: ExerciseQuestion;
  index: number;
  onResult?: (correct: boolean) => void;
  hideExplanationUntilSubmit?: boolean;
  /** 错题本内嵌重做模式：无外框重复标题，默认隐藏参考答案与解析，允许独立提交重做 */
  redoMode?: boolean;
}> = ({
  question,
  index,
  onResult,
  hideExplanationUntilSubmit = false,
  redoMode = false,
}) => {
  const { markExerciseCompleted, addMistake, progressMap } = useAppStore();
  const isAlreadyDone = progressMap[question.sectionId]?.completedExercises.includes(question.id);

  const [choiceVal, setChoiceVal] = useState<string>('');
  const [scalarVal, setScalarVal] = useState<string>('');
  const [matrixVal, setMatrixVal] = useState<string[][]>(() =>
    question.type === 'matrix'
      ? question.expected.map((row) => row.map(() => ''))
      : [],
  );
  const [vecColsVal, setVecColsVal] = useState<string[][]>(() =>
    question.type === 'subspace-vectors'
      ? Array.from({ length: question.vectorCount }, () =>
          Array.from({ length: question.vectorDim }, () => ''),
        )
      : [],
  );
  const [augRankA, setAugRankA] = useState('');
  const [augRankB, setAugRankB] = useState('');
  const [augSolvable, setAugSolvable] = useState<'solvable' | 'unsolvable' | ''>('');
  const [eigenVecVal, setEigenVecVal] = useState<string[]>(() =>
    question.type === 'eigenvector' ? Array.from({ length: question.vectorDim }, () => '') : [],
  );

  const [result, setResult] = useState<GradeResult | null>(null);
  const [showSolution, setShowSolution] = useState(false);

  const handleSubmit = async () => {
    let grade: GradeResult;
    let userSummary = '';
    let expectedSummary = '';

    if (question.type === 'choice') {
      if (!choiceVal) {
        setResult({ correct: false, inputError: true, feedback: '请先选择一个选项。' });
        return;
      }
      const ok = choiceVal === question.correctId;
      const chosenOpt = question.options.find((o) => o.id === choiceVal);
      const correctOpt = question.options.find((o) => o.id === question.correctId);
      grade = {
        correct: ok,
        feedback: ok ? '选择正确！' : '答案有误，请查看下方解析或重新思考概念条件。',
        diagnosticTag: question.errorTag ?? 'concept',
      };
      userSummary = chosenOpt ? chosenOpt.text : choiceVal;
      expectedSummary = correctOpt ? correctOpt.text : question.correctId;
    } else if (question.type === 'scalar') {
      grade = gradeScalar(scalarVal, question.expected);
      userSummary = scalarVal || '(空)';
      expectedSummary = String(question.expected);
    } else if (question.type === 'matrix') {
      grade = gradeMatrix(matrixVal, question.expected);
      if (question.fieldLabels && grade.correct) {
        grade.feedback = '三个顺序主子式和正定性判断都正确。';
      }
      if (question.fieldLabels && grade.wrongCells?.length) {
        const field = question.fieldLabels[grade.wrongCells[0].col];
        grade.feedback = '请检查「' + field + '」这一格的数值或格式。';
      }
      userSummary = JSON.stringify(matrixVal);
      expectedSummary = JSON.stringify(question.expected);
    } else if (question.type === 'subspace-vectors') {
      grade = gradeSubspaceAnswer(
        vecColsVal,
        question.mode === 'maximal-independent'
          ? { mode: 'maximal-independent', originalCols: question.matrixData }
          : { mode: 'fundamental-solution', A: question.matrixData },
      );
      userSummary = JSON.stringify(vecColsVal);
      expectedSummary = '与标准子空间等价的线性无关向量组';
    } else if (question.type === 'eigenvector') {
      grade = gradeEigenvector(question.matrixA, question.lambda, eigenVecVal);
      userSummary = `[${eigenVecVal.join(', ')}]ᵀ`;
      expectedSummary = `满足 (A - (${question.lambda})E)x = 0 的任意非零列向量`;
    } else {
      grade = gradeAugmentedRank({
        rankAInput: augRankA,
        rankAugInput: augRankB,
        solvabilityChoice: augSolvable,
        expectedRankA: question.expectedRankA,
        expectedRankAug: question.expectedRankAug,
        expectedSolvable: question.expectedSolvable,
      });
      userSummary = `R(A)=${augRankA || '?'}, R(A|b)=${augRankB || '?'}, ${
        augSolvable === 'solvable' ? '有解' : augSolvable === 'unsolvable' ? '无解' : '未选'
      }`;
      expectedSummary = `R(A)=${question.expectedRankA}, R(A|b)=${question.expectedRankAug}, ${
        question.expectedSolvable ? '有解' : '无解'
      }`;
    }

    setResult(grade);
    if (grade.inputError) return;
    onResult?.(grade.correct);

    if (grade.correct) {
      await markExerciseCompleted(question.sectionId, question.id);
    } else {
      await addMistake({
        problemId: question.id,
        sectionId: question.sectionId,
        title: question.title,
        prompt: question.prompt,
        userAnswerSummary: userSummary,
        expectedSummary,
        errorTag: grade.diagnosticTag ?? question.errorTag ?? 'calculation',
      });
    }
  };

  const handleReset = () => {
    setResult(null);
    setShowSolution(false);
    setChoiceVal('');
    setScalarVal('');
    setAugRankA('');
    setAugRankB('');
    setAugSolvable('');
    if (question.type === 'matrix') {
      setMatrixVal(question.expected.map((row) => row.map(() => '')));
    }
    if (question.type === 'subspace-vectors') {
      setVecColsVal(
        Array.from({ length: question.vectorCount }, () =>
          Array.from({ length: question.vectorDim }, () => ''),
        ),
      );
    }
    if (question.type === 'eigenvector') {
      setEigenVecVal(Array.from({ length: question.vectorDim }, () => ''));
    }
  };

  const wrapperCls = redoMode
    ? 'min-w-0 space-y-3'
    : 'min-w-0 rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5';

  return (
    <div className={wrapperCls}>
      {!redoMode && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 rounded-md bg-slate-800 px-2 py-0.5 font-mono text-xs text-cyan-300">
              练习 {index + 1}
            </span>
            <h4 className="min-w-0 break-words text-sm font-semibold text-white">{question.title}</h4>
          </div>
          {isAlreadyDone && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
              <CheckCircle2 className="h-3 w-3" /> 已攻克
            </span>
          )}
        </div>
      )}

      <p className={`${redoMode ? '' : 'mt-2.5'} text-sm leading-relaxed text-slate-200`}>
        {question.prompt}
      </p>
      {question.promptLatex && (
        <div className="my-2.5 min-w-0 rounded-xl bg-slate-950/75 px-3 py-2 sm:px-4">
          <MathBlock display math={question.promptLatex} />
        </div>
      )}

      {/* Answer input area */}
      <fieldset
        className="mt-3 min-w-0"
        disabled={hideExplanationUntilSubmit && !!result && !result.inputError}
        onChange={() => setResult(null)}
      >
        {question.type === 'choice' && (
          <div className="grid gap-2">
            {question.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => { setChoiceVal(opt.id); setResult(null); }}
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                  choiceVal === opt.id
                    ? 'border-cyan-400 bg-cyan-500/15 text-cyan-100'
                    : 'border-slate-700/80 bg-slate-950/50 text-slate-300 hover:border-slate-500'
                }`}
              >
                <span className="shrink-0 font-mono text-xs uppercase text-slate-400">{opt.id}.</span>
                <span className="min-w-0 break-words">{opt.text}</span>
                {opt.latex && <MathBlock math={opt.latex} />}
              </button>
            ))}
          </div>
        )}

        {question.type === 'scalar' && (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={scalarVal}
              onChange={(e) => setScalarVal(e.target.value)}
              placeholder={question.placeholder ?? '输入整数或分数（如 -2/3）'}
              className="w-full max-w-xs rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 font-mono text-sm text-white outline-none focus:border-cyan-400"
            />
          </div>
        )}

        {question.type === 'matrix' && question.fieldLabels && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {question.fieldLabels.map((label, index) => (
              <label key={label} className="text-sm text-slate-300">
                {label}
                <input type="text" value={matrixVal[0][index]}
                  aria-invalid={result?.wrongCells?.some(cell => cell.col === index)}
                  onChange={event => {
                    setMatrixVal([matrixVal[0].map((value, column) => column === index ? event.target.value : value)]);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 p-2 text-center font-mono focus:border-cyan-300 aria-invalid:border-rose-400"
                />
              </label>
            ))}
          </div>
        )}
        {question.type === 'matrix' && !question.fieldLabels && (
          <div className="max-w-full overflow-x-auto">
            <MatrixEditor
              label="填写答案矩阵"
              value={matrixVal}
              onChange={setMatrixVal}
              wrongCells={result?.wrongCells ?? []}
            />
          </div>
        )}

        {question.type === 'subspace-vectors' && (
          <div className="flex flex-wrap gap-4">
            {vecColsVal.map((col, vIdx) => (
              <MatrixEditor
                key={vIdx}
                label={`向量 ${vIdx + 1}`}
                value={col.map((v) => [v])}
                onChange={(next) => {
                  const copy = vecColsVal.map((c, idx) =>
                    idx === vIdx ? next.map((row) => row[0]) : c,
                  );
                  setVecColsVal(copy);
                }}
              />
            ))}
          </div>
        )}

        {question.type === 'eigenvector' && (
          <div className="space-y-2">
            <MatrixEditor
              label="填写非零特征列向量（支持分数，任意非零倍均可）"
              value={eigenVecVal.map((v) => [v])}
              onChange={(next) => setEigenVecVal(next.map((row) => row[0]))}
            />
          </div>
        )}

        {question.type === 'augmented-rank' && (
          <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <label className="inline-flex items-center gap-2 text-slate-300">
                <span className="font-mono">R(A) =</span>
                <input
                  type="text"
                  aria-label="R(A)"
                  value={augRankA}
                  onChange={(e) => setAugRankA(e.target.value)}
                  placeholder="整数"
                  className="w-20 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-center font-mono text-sm text-white outline-none focus:border-cyan-400"
                />
              </label>
              <label className="inline-flex items-center gap-2 text-slate-300">
                <span className="font-mono">R(A | b) =</span>
                <input
                  type="text"
                  aria-label="R(A|b)"
                  value={augRankB}
                  onChange={(e) => setAugRankB(e.target.value)}
                  placeholder="整数"
                  className="w-20 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-center font-mono text-sm text-white outline-none focus:border-cyan-400"
                />
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-400">方程组 Ax = b：</span>
              <button
                type="button"
                onClick={() => { setAugSolvable('solvable'); setResult(null); }}
                className={`rounded-lg border px-3 py-1.5 font-medium transition ${
                  augSolvable === 'solvable'
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                    : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                }`}
              >
                有解（R(A) = R(A|b)）
              </button>
              <button
                type="button"
                onClick={() => { setAugSolvable('unsolvable'); setResult(null); }}
                className={`rounded-lg border px-3 py-1.5 font-medium transition ${
                  augSolvable === 'unsolvable'
                    ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                    : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                }`}
              >
                无解（R(A) &lt; R(A|b)）
              </button>
            </div>
          </div>
        )}
      </fieldset>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleSubmit}
          hidden={hideExplanationUntilSubmit && !!result && !result.inputError}
          className="rounded-xl bg-cyan-500 px-4 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          {redoMode ? '重做并判题' : '提交判题'}
        </button>
        {!hideExplanationUntilSubmit && (
          <button
            type="button"
            onClick={() => setShowSolution((v) => !v)}
            className="rounded-xl border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:border-slate-500"
          >
            {showSolution ? '收起解析' : redoMode ? '查看参考答案与解析' : '查看解析'}
          </button>
        )}
        {result && !hideExplanationUntilSubmit && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-700 px-3 py-1.5 text-xs text-slate-400 hover:text-slate-200"
          >
            <RotateCcw className="h-3 w-3" />
            {redoMode ? '清空重写' : '重做'}
          </button>
        )}
      </div>

      {result && (
        <div
          className={`mt-3 rounded-xl border p-3 text-xs leading-relaxed ${
            result.correct
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-100'
          }`}
        >
          <div className="flex items-start gap-1.5 font-semibold">
            {result.correct ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            )}
            <span>{result.feedback}</span>
          </div>
          {!result.correct && !result.inputError && !redoMode && (
            <p className="mt-1 text-[11px] text-rose-200/80">已收录至错题本。</p>
          )}
        </div>
      )}

      {(showSolution || (result && !result.inputError && hideExplanationUntilSubmit)) && (
        <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 text-xs leading-relaxed text-slate-300">
          <strong className="text-cyan-300">解析：</strong>
          {question.explanation}
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. MasteryQuiz: 逐题通关检测 + 必过核心实操任务                               */
/* -------------------------------------------------------------------------- */
export const MasteryQuiz: React.FC<{
  sectionId: string;
  sectionTitle: string;
  questions: ExerciseQuestion[];
  coreTask?: {
    title: string;
    render: (onResult: (passed: boolean) => void) => React.ReactNode;
  };
}> = ({ sectionId, sectionTitle, questions, coreTask }) => {
  const { recordQuizResult, recordCoreTaskPassed, progressMap } = useAppStore();
  const progress = progressMap[sectionId];
  const mastery = getSectionMasterySummary(progress);

  const hasCore = Boolean(coreTask);
  const totalSteps = questions.length + (hasCore ? 1 : 0);

  const [results, setResults] = useState<Record<string, boolean>>({});
  const [coreStatus, setCoreStatus] = useState<'pending' | 'passed' | 'failed'>(() =>
    mastery.coreTaskPassed ? 'passed' : 'pending',
  );
  // 若检测到旧版已通过常规题但待补核心任务，直接定位到核心任务页
  const [currentIdx, setCurrentIdx] = useState<number>(() =>
    hasCore && mastery.status === 'needs-core-task' ? questions.length : 0,
  );
  const [showSummary, setShowSummary] = useState(false);
  const [coreResetKey, setCoreResetKey] = useState(0);
  const [sessionRestarted, setSessionRestarted] = useState(false);

  const isCoreStep = hasCore && currentIdx === questions.length;

  const answeredCount = Object.keys(results).length;
  const correctCount = Object.values(results).filter(Boolean).length;
  const passThreshold = Math.ceil(questions.length * 0.75);
  const currentQ = !isCoreStep ? questions[currentIdx] : null;
  const effectiveCorePassed = coreStatus === 'passed';
  const usePastScore = !sessionRestarted && answeredCount === 0 && mastery.regularPassed;
  const regularCompleted = answeredCount === questions.length;
  const effectiveRegularPassed = usePastScore || (regularCompleted && correctCount >= passThreshold);

  const currentAnswered = isCoreStep
    ? coreStatus !== 'pending'
    : currentQ
      ? currentQ.id in results
      : false;

  const handleQuestionResult = async (id: string, ok: boolean) => {
    const next = { ...results, [id]: ok };
    setResults(next);
    if (Object.keys(next).length === questions.length) {
      const regularCorrect = Object.values(next).filter(Boolean).length;
      const regularScore = Math.round((regularCorrect / questions.length) * 100);
      const regularPassed = regularCorrect >= passThreshold;
      const corePassedForStore = hasCore ? effectiveCorePassed : regularPassed;
      await recordQuizResult(sectionId, regularScore, regularPassed, corePassedForStore);
    }
  };

  const handleCoreResult = async (ok: boolean) => {
    const nextCore = ok ? 'passed' : 'failed';
    setCoreStatus(nextCore);
    if (ok) {
      await recordCoreTaskPassed(sectionId, true);
    }
  };

  const handleRestart = () => {
    setSessionRestarted(true);
    setResults({});
    setCoreStatus('pending');
    setCoreResetKey((k) => k + 1);
    setCurrentIdx(0);
    setShowSummary(false);
  };

  const allCompleted = (regularCompleted || usePastScore) && (!hasCore || coreStatus !== 'pending');
  const passedAll = effectiveRegularPassed && (!hasCore || effectiveCorePassed);

  if (showSummary) {
    const displayRegularScore =
      answeredCount === questions.length
        ? Math.round((correctCount / questions.length) * 100)
        : mastery.regularScore;
    return (
      <div className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-center sm:p-8">
        <Award className={`mx-auto h-10 w-10 ${passedAll ? 'text-emerald-400' : 'text-amber-400'}`} />
        <div className="space-y-1.5">
          <h3 className="text-xl font-bold text-white">
            {passedAll ? '已通过本节掌握检测' : '暂未达到「已掌握」标准'}
          </h3>
          <p className="text-sm text-slate-400">
            {sectionTitle} · 常规检测得分 <strong className="text-white">{displayRegularScore}%</strong>
            {hasCore && (
              <>
                {' '}· 核心任务：
                <strong className={effectiveCorePassed ? 'text-emerald-300' : 'text-rose-300'}>
                  {effectiveCorePassed ? '已通过' : '未通过'}
                </strong>
              </>
            )}
          </p>
        </div>
        <p className="mx-auto max-w-md text-xs leading-relaxed text-slate-400">
          {passedAll
            ? hasCore
              ? '常规检测与核心实操任务均已通过，首页、章节页与检测页已同步为「已掌握」。'
              : '你已通过本节掌握检测，首页、章节页与检测页已同步为「已掌握」。'
            : hasCore && !effectiveCorePassed
              ? '通过检测必须独立完成并通过「核心任务」。'
              : `常规检测需答对至少 ${passThreshold} 题，错题已收录至错题本。`}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {hasCore && !effectiveCorePassed && (
            <button
              type="button"
              onClick={() => {
                setShowSummary(false);
                setCurrentIdx(questions.length);
              }}
              className="rounded-xl bg-violet-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-violet-300"
            >
              前往完成核心任务
            </button>
          )}
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 重新检测
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-5">
      {/* Legacy migration banner when regular quiz passed in old backup but core task is pending */}
      {hasCore && mastery.status === 'needs-core-task' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-100">
          <div>
            <strong className="text-amber-200">待补核心任务：</strong>
            你已保留常规检测通过记录（得分 {mastery.regularScore}%）、阅读进度与错题；只需补做下方「核心任务」，即可升级为新版「已掌握」状态。
          </div>
          {!isCoreStep && (
            <button
              type="button"
              onClick={() => setCurrentIdx(questions.length)}
              className="shrink-0 rounded-lg bg-amber-400 px-3 py-1.5 font-semibold text-slate-950 hover:bg-amber-300"
            >
              直接补做核心任务
            </button>
          )}
        </div>
      )}

      {/* Compact quiz progress header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
          <Award className="h-4 w-4 shrink-0 text-violet-300" />
          <span>
            本轮每题提交一次，需答对 <strong className="text-white">{passThreshold}/{questions.length}</strong>
            {hasCore && (
              <>
                {' '}且 <strong className="text-violet-200">核心任务</strong> 通过即「已掌握」
              </>
            )}
          </span>
          {mastery.status === 'mastered' && (
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
              历史最佳 {mastery.regularScore}%{hasCore && ' · 曾通过核心任务'}
            </span>
          )}
          {mastery.status === 'needs-core-task' && (
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-200">
              待补核心任务（常规 {mastery.regularScore}%）
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {questions.map((qItem, i) => {
            const state = results[qItem.id];
            const isCurr = i === currentIdx;
            const dotCls =
              state === true
                ? 'bg-emerald-400 text-slate-950'
                : state === false
                  ? 'bg-rose-400 text-slate-950'
                  : isCurr
                    ? 'bg-cyan-400 text-slate-950'
                    : 'bg-slate-800 text-slate-400';
            return (
              <button
                key={qItem.id}
                type="button"
                onClick={() => setCurrentIdx(i)}
                className={`flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] font-semibold transition ${dotCls}`}
              >
                {i + 1}
              </button>
            );
          })}
          {hasCore && (
            <button
              type="button"
              onClick={() => setCurrentIdx(questions.length)}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                effectiveCorePassed
                  ? 'bg-emerald-400 text-slate-950'
                  : coreStatus === 'failed'
                    ? 'bg-rose-400 text-slate-950'
                    : isCoreStep
                      ? 'bg-violet-400 text-slate-950'
                      : 'bg-slate-800 text-violet-200'
              }`}
            >
              核心任务
            </button>
          )}
        </div>
      </div>

      {/* Regular quiz cards (kept mounted via hidden so student inputs don't reset when switching dots) */}
      {questions.map((qItem, i) => (
        <div
          key={`${qItem.id}-${coreResetKey}`}
          className={i === currentIdx ? 'animate-page-enter' : 'hidden'}
        >
          <ExerciseCard
            question={qItem}
            index={i}
            hideExplanationUntilSubmit
            onResult={(ok) => handleQuestionResult(qItem.id, ok)}
          />
        </div>
      ))}

      {/* Mandatory Core Task (kept mounted via hidden so elimination steps / matrix aren't lost) */}
      {coreTask && (
        <div key={coreResetKey} className={isCoreStep ? 'animate-page-enter' : 'hidden'}>
          {coreTask.render((ok) => void handleCoreResult(ok))}
        </div>
      )}

      {/* Next quiz question button */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          className="rounded-lg border border-slate-800 px-3 py-1.5 text-slate-400 hover:text-slate-200 disabled:opacity-30"
        >
          上一检测项
        </button>

        {currentIdx < totalSteps - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentIdx((i) => Math.min(totalSteps - 1, i + 1))}
            className={`inline-flex items-center gap-1 rounded-lg px-4 py-1.5 font-semibold transition ${
              currentAnswered
                ? 'bg-violet-400 text-slate-950 hover:bg-violet-300'
                : 'border border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            {currentIdx === questions.length - 1 && hasCore
              ? '进入必过核心任务'
              : `下一检测题 (${currentIdx + 2}/${questions.length})`}
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            disabled={!allCompleted}
            onClick={() => setShowSummary(true)}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-400 px-4 py-1.5 font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            查看检测结果
          </button>
        )}
      </div>
    </div>
  );
};
