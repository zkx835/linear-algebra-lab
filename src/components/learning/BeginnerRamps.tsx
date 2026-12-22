import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Undo2, XCircle } from 'lucide-react';
import { MathBlock } from '@/components/math/MathBlock';
import { gradeScalar } from '@/math/grader';

/* -------------------------------------------------------------------------- */
/* 2.2 引例：工厂产量 × 单件利润 → 矩阵乘积的一个格子                            */
/* -------------------------------------------------------------------------- */
export const FactoryProfitRamp: React.FC = () => {
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState<{ ok: boolean; msg: string } | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleCheck = () => {
    const res = gradeScalar(answer, 27);
    setChecked({
      ok: res.correct,
      msg: res.correct
        ? '正确：3×5 + 2×3 + 1×6 = 27。'
        : `${res.feedback}（将 3 种产品的产量与单件利润分别相乘再相加）`,
    });
    if (res.correct) setRevealed(true);
  };

  return (
    <div className="min-w-0 space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4">
          <div className="text-xs font-semibold text-cyan-300">工厂 2 产量（A 第 2 行）</div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
            {[
              { name: '产品 1', val: '3' },
              { name: '产品 2', val: '2' },
              { name: '产品 3', val: '1' },
            ].map((item) => (
              <div key={item.name} className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
                <div className="text-[11px] text-slate-400">{item.name}</div>
                <div className="mt-1 font-mono text-base font-bold text-cyan-200">{item.val}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-4">
          <div className="text-xs font-semibold text-amber-300">单件利润（B 第 1 列）</div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
            {[
              { name: '产品 1', val: '5' },
              { name: '产品 2', val: '3' },
              { name: '产品 3', val: '6' },
            ].map((item) => (
              <div key={item.name} className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
                <div className="text-[11px] text-slate-400">{item.name}</div>
                <div className="mt-1 font-mono text-base font-bold text-amber-200">{item.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
        <div className="text-sm font-medium text-white">计算工厂 2 的总利润：</div>

        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
            placeholder="输入整数"
            className="w-full max-w-[160px] rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 font-mono text-sm text-white outline-none focus:border-cyan-400"
          />
          <button
            type="button"
            onClick={handleCheck}
            className="rounded-xl bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            核对结果
          </button>
          {!revealed && (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="rounded-xl border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:border-slate-500"
            >
              查看矩阵表示
            </button>
          )}
        </div>

        {checked && (
          <div
            className={`mt-3 flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${
              checked.ok
                ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-100'
                : 'border-rose-500/35 bg-rose-500/10 text-rose-100'
            }`}
          >
            {checked.ok ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            )}
            <span>{checked.msg}</span>
          </div>
        )}
      </div>

      {revealed && (
        <div className="animate-page-enter rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-4 sm:p-5">
          <p className="text-sm leading-7 text-slate-200">
            总利润 <strong className="font-mono text-emerald-300">27</strong> 即结果矩阵{' '}
            <MathBlock math="C = AB" /> 的第 2 行第 1 列元素 <MathBlock math="c_{21}" />：
          </p>
          <MathBlock
            display
            math="c_{21} = \begin{pmatrix} 3 & 2 & 1 \end{pmatrix} \begin{pmatrix} 5 \\ 3 \\ 6 \end{pmatrix} = 3\times 5 + 2\times 3 + 1\times 6 = 27"
          />
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3.2 行消元：r₂ - 2r₁ 消零 + 逆转还原 + 行阶梯形                               */
/* -------------------------------------------------------------------------- */
type RampStage = 'initial' | 'eliminated' | 'reversed' | 'echelon';

export const FirstRowEliminationRamp: React.FC = () => {
  const [stage, setStage] = useState<RampStage>('initial');
  const [hasVerifiedReverse, setHasVerifiedReverse] = useState(false);

  const matrixLatex =
    stage === 'initial' || stage === 'reversed'
      ? '\\begin{pmatrix} 1 & 2 & -1 \\\\ 2 & 4 & -2 \\\\ 0 & 1 & 3 \\end{pmatrix}'
      : stage === 'eliminated'
        ? '\\begin{pmatrix} 1 & 2 & -1 \\\\ 0 & 0 & 0 \\\\ 0 & 1 & 3 \\end{pmatrix}'
        : '\\begin{pmatrix} 1 & 2 & -1 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 0 \\end{pmatrix}';

  return (
    <div className="min-w-0 space-y-4">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
        <p className="text-sm leading-7 text-slate-300">
          矩阵 <MathBlock math="A" /> 中，<strong className="text-cyan-200">第 2 行 = 2 × 第 1 行</strong>，不含新的独立信息。
        </p>

        <div className="my-4 rounded-xl border border-slate-800 bg-slate-950/75 px-4 py-3 text-center">
          <div className="mb-1 text-[11px] font-medium text-slate-400">
            {stage === 'initial' && '原矩阵 A'}
            {stage === 'eliminated' && 'r₂ − 2r₁：第 2 行化为零行'}
            {stage === 'reversed' && 'r₂ + 2r₁：无损还原为原矩阵 A'}
            {stage === 'echelon' && 'r₂ ↔ r₃：行阶梯形（非零行数 = 2）'}
          </div>
          <MathBlock display math={matrixLatex} />
        </div>

        <div className="flex flex-wrap gap-2.5">
          {(stage === 'initial' || stage === 'reversed') && (
            <button
              type="button"
              onClick={() => setStage('eliminated')}
              className="rounded-xl bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              ① 执行 r₂ − 2r₁
            </button>
          )}

          {stage === 'eliminated' && (
            <>
              <button
                type="button"
                onClick={() => {
                  setHasVerifiedReverse(true);
                  setStage('reversed');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-500/15 px-4 py-2 text-xs font-semibold text-amber-100 transition hover:bg-amber-500/25"
              >
                <Undo2 className="h-3.5 w-3.5" />
                ② 逆转还原 r₂ + 2r₁
              </button>
              <button
                type="button"
                onClick={() => setStage('echelon')}
                className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                ③ 交换 r₂ ↔ r₃ 化行阶梯形
              </button>
            </>
          )}

          {stage === 'echelon' && (
            <button
              type="button"
              onClick={() => {
                setStage('initial');
                setHasVerifiedReverse(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 px-3.5 py-2 text-xs text-slate-300 hover:border-slate-500"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              重置
            </button>
          )}
        </div>

        {stage === 'eliminated' && (
          <div className="animate-page-enter mt-4 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3.5 text-xs leading-6 text-cyan-100">
            <div className="font-mono text-[11px] text-cyan-200">
              r₂ − 2r₁ = (2−2, 4−4, −2+2) = (0, 0, 0)
            </div>
            <p className="mt-1">
              此操作可通过 <MathBlock math="r_2 + 2r_1" /> 逆转还原，因此独立信息量（秩）不变。
            </p>
          </div>
        )}

        {stage === 'reversed' && hasVerifiedReverse && (
          <div className="animate-page-enter mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs leading-6 text-amber-100">
            执行 <MathBlock math="r_2 + 2r_1" /> 后原矩阵完整还原——倍加、换行、乘非零数均可逆，不改变矩阵的秩。
          </div>
        )}

        {stage === 'echelon' && (
          <div className="animate-page-enter mt-4 space-y-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs leading-6 text-emerald-100">
            <div className="flex items-center gap-1.5 font-semibold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              行阶梯形与秩
            </div>
            <p>
              全零行位于底部，各非零行首非零元列号严格递增（第 1 列 → 第 2 列），称为<strong>行阶梯形</strong>。非零行共 2 行，故{' '}
              <strong className="font-mono text-emerald-200">R(A) = 2</strong>。
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
