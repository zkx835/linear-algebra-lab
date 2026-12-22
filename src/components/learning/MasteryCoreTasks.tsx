import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, Undo2, XCircle } from 'lucide-react';
import { MathBlock } from '@/components/math/MathBlock';
import { MatrixEditor } from '@/components/math/MatrixEditor';
import { CORE_TASK_2_2 } from '@/data/module2_2';
import { CORE_TASK_3_2 } from '@/data/module3_2';
import {
  gradeCoreTask2_2,
  gradeHighestMinorSelection,
  gradeScalar,
  type GradeResult,
} from '@/math/grader';
import { ExactMatrix, matFrom, matToLatex } from '@/math/matrix';
import { qToString, tryParseQ } from '@/math/rational';
import { applyRowOp, isRowEchelonForm, rowOpToLatex, type RowOp } from '@/math/rref';

/* -------------------------------------------------------------------------- */
/* 2.2 必过核心实操任务：完整矩阵乘积 + 指定元素行列来源说明                     */
/* -------------------------------------------------------------------------- */
export const CoreTask2_2Card: React.FC<{
  onResult: (passed: boolean) => void;
}> = ({ onResult }) => {
  const [grid, setGrid] = useState<string[][]>([
    ['', ''],
    ['', ''],
  ]);
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [selectedCol, setSelectedCol] = useState<number | null>(null);
  const [grade, setGrade] = useState<GradeResult | null>(null);

  const handleSubmit = () => {
    const res = gradeCoreTask2_2({
      A: CORE_TASK_2_2.A,
      B: CORE_TASK_2_2.B,
      studentMatrix: grid,
      targetRow: CORE_TASK_2_2.targetRow,
      targetCol: CORE_TASK_2_2.targetCol,
      selectedARow: selectedRow,
      selectedBCol: selectedCol,
    });
    setGrade(res);
    onResult(res.correct);
  };

  const handleReset = () => {
    setGrid([
      ['', ''],
      ['', ''],
    ]);
    setSelectedRow(null);
    setSelectedCol(null);
    setGrade(null);
  };

  return (
    <div className="min-w-0 space-y-5 rounded-2xl border border-violet-500/35 bg-slate-900/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-violet-200 ring-1 ring-violet-400/40">
            <Award className="h-3 w-3" /> 必过核心任务
          </span>
          <h4 className="text-sm font-semibold text-white">{CORE_TASK_2_2.title}</h4>
        </div>
        {grade?.correct && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" /> 核心任务已通过
          </span>
        )}
      </div>

      <p className="text-sm leading-relaxed text-slate-300">
        独立完成以下两步（支持分数输入，如 <code className="rounded bg-slate-800 px-1 font-mono text-xs text-cyan-200">17/2</code> 或等价分数）：
      </p>

      <div className="rounded-xl bg-slate-950/75 px-3 py-2">
        <MathBlock display math={CORE_TASK_2_2.promptLatex} />
      </div>

      {/* Step 1: Full Product Matrix */}
      <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
        <div className="text-xs font-semibold text-cyan-300">第 1 步：算出完整的 2×2 乘积矩阵 C = AB</div>
        <div className="flex justify-center overflow-x-auto py-1">
          <MatrixEditor
            label="填写 C = AB"
            value={grid}
            onChange={setGrid}
            wrongCells={grade?.wrongCells ?? []}
            accentColor="cyan"
          />
        </div>
      </div>

      {/* Step 2: Row & Col provenance */}
      <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
        <div className="text-xs font-semibold text-amber-300">
          第 2 步：说明结果元素 <MathBlock math="c_{21}" />（左下角元素）的来源
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <div className="text-xs text-slate-400">取自左矩阵 A 的：</div>
            <div className="flex flex-wrap gap-2">
              {[0, 1].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSelectedRow(r)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    selectedRow === r
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                      : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  A 的第 {r + 1} 行
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs text-slate-400">与右矩阵 B 的：</div>
            <div className="flex flex-wrap gap-2">
              {[0, 1].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedCol(c)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    selectedCol === c
                      ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                      : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  B 的第 {c + 1} 列
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleSubmit}
          className="rounded-xl bg-violet-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-violet-300"
        >
          提交核心任务判题
        </button>
        {grade && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:border-slate-500"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 清空重做
          </button>
        )}
      </div>

      {grade && (
        <div
          className={`flex items-start gap-2 rounded-xl border p-3.5 text-xs leading-relaxed ${
            grade.correct
              ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-100'
              : 'border-rose-500/35 bg-rose-500/10 text-rose-100'
          }`}
        >
          {grade.correct ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          ) : (
            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          )}
          <span>{grade.feedback}</span>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3.2 必过核心实操任务：自主行消元化阶梯形 + 给秩 + 选原矩阵最高阶非零子式       */
/* -------------------------------------------------------------------------- */
interface ElimHistoryItem {
  matrix: ExactMatrix;
  opLatex: string;
}

export const CoreTask3_2Card: React.FC<{
  onResult: (passed: boolean) => void;
}> = ({ onResult }) => {
  const baseMatrix = useMemo(() => matFrom(CORE_TASK_3_2.matrix), []);
  const [history, setHistory] = useState<ElimHistoryItem[]>([]);
  const [opType, setOpType] = useState<'swap' | 'scale' | 'add'>('add');
  const [rowA, setRowA] = useState(1);
  const [rowB, setRowB] = useState(0);
  const [scalarStr, setScalarStr] = useState('-2');
  const [opError, setOpError] = useState<string | null>(null);

  const [rankInput, setRankInput] = useState('');
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [selectedCols, setSelectedCols] = useState<number[]>([]);
  const [summaryFeedback, setSummaryFeedback] = useState<{
    correct: boolean;
    details: string[];
  } | null>(null);

  const currentMatrix = history.length > 0 ? history[history.length - 1].matrix : baseMatrix;
  const isEchelon = useMemo(() => isRowEchelonForm(currentMatrix), [currentMatrix]);
  const currentGrid = useMemo(
    () => currentMatrix.map((row) => row.map((cell) => qToString(cell))),
    [currentMatrix],
  );

  const toggleIndex = (
    idx: number,
    setter: React.Dispatch<React.SetStateAction<number[]>>,
  ) => {
    setter((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx].sort()));
  };

  const handleApplyOp = () => {
    setOpError(null);
    try {
      let op: RowOp;
      if (opType === 'swap') {
        op = { type: 'swap', i: rowA, j: rowB };
      } else if (opType === 'scale') {
        const parsed = tryParseQ(scalarStr);
        if (!parsed.ok) {
          setOpError(parsed.error);
          return;
        }
        op = { type: 'scale', i: rowA, k: parsed.value };
      } else {
        const parsed = tryParseQ(scalarStr);
        if (!parsed.ok) {
          setOpError(parsed.error);
          return;
        }
        op = { type: 'add', target: rowA, source: rowB, k: parsed.value };
      }
      const next = applyRowOp(currentMatrix, op);
      setHistory((prev) => [...prev, { matrix: next, opLatex: rowOpToLatex(op) }]);
    } catch (err) {
      setOpError(err instanceof Error ? err.message : '非法初等行变换');
    }
  };

  const handleSubmit = () => {
    const details: string[] = [];
    let allOk = true;

    // 1. Elimination check (accepts any valid path reaching valid Row Echelon Form)
    if (history.length === 0 || !isEchelon) {
      allOk = false;
      details.push(
        history.length === 0
          ? '✗ 第 1 步未完成：请先通过初等行变换将矩阵化为行阶梯形（支持任意合法消元路径）。'
          : '✗ 第 1 步未完成：当前矩阵尚未化为行阶梯形（全零行需位于底部，且各非零行首非零元列号严格递增）。',
      );
    } else {
      details.push(`✓ 第 1 步通过：已通过 ${history.length} 步有效初等行变换化为行阶梯形。`);
    }

    // 2. Rank check
    const rGrade = gradeScalar(rankInput, CORE_TASK_3_2.expectedRank);
    if (!rGrade.correct) {
      allOk = false;
      details.push(`✗ 第 2 步有误（秩）：${rGrade.feedback}`);
    } else {
      details.push(`✓ 第 2 步通过：R(A) = ${CORE_TASK_3_2.expectedRank} 正确。`);
    }

    // 3. Non-unique highest-order nonzero minor check in original matrix A
    const mGrade = gradeHighestMinorSelection(baseMatrix, selectedRows, selectedCols);
    if (!mGrade.correct) {
      allOk = false;
      details.push(`✗ 第 3 步有误（最高阶非零子式）：${mGrade.feedback}`);
    } else {
      details.push(`✓ 第 3 步通过：${mGrade.feedback}`);
    }

    setSummaryFeedback({ correct: allOk, details });
    onResult(allOk);
  };

  const handleReset = () => {
    setHistory([]);
    setOpError(null);
    setRankInput('');
    setSelectedRows([]);
    setSelectedCols([]);
    setSummaryFeedback(null);
  };

  return (
    <div className="min-w-0 space-y-5 rounded-2xl border border-violet-500/35 bg-slate-900/80 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-violet-200 ring-1 ring-violet-400/40">
            <Award className="h-3 w-3" /> 必过核心任务
          </span>
          <h4 className="text-sm font-semibold text-white">{CORE_TASK_3_2.title}</h4>
        </div>
        {summaryFeedback?.correct && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" /> 核心任务已通过
          </span>
        )}
      </div>

      <p className="text-xs leading-relaxed text-slate-400">
        不提供自动求解按钮：请独立完成以下 3 步。系统接受任意合法的初等行消元路径与任意合法的非唯一最高阶非零子式。
      </p>

      {/* Step 1: Independent Row Elimination */}
      <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-cyan-300">
            第 1 步：对矩阵 A 做初等行变换，化为行阶梯形
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              isEchelon && history.length > 0
                ? 'bg-emerald-500/15 text-emerald-300'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            {isEchelon && history.length > 0
              ? `✓ 已达行阶梯形（共 ${history.length} 步）`
              : `已执行 ${history.length} 步 · 尚未达行阶梯形`}
          </span>
        </div>

        <div className="flex justify-center overflow-x-auto py-1">
          <MatrixEditor label="当前消元矩阵" value={currentGrid} readOnly compact accentColor="cyan" />
        </div>

        {/* Row op selector */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            aria-label="初等行变换类型"
            value={opType}
            onChange={(e) => setOpType(e.target.value as 'swap' | 'scale' | 'add')}
            className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-slate-200 focus:border-cyan-400 focus:outline-none"
          >
            <option value="add">倍加：rᵢ + k·rⱼ</option>
            <option value="swap">互换：rᵢ ↔ rⱼ</option>
            <option value="scale">倍乘：k·rᵢ</option>
          </select>

          <select
            aria-label="目标行 i"
            value={rowA}
            onChange={(e) => setRowA(Number(e.target.value))}
            className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-slate-200"
          >
            {[0, 1, 2].map((r) => (
              <option key={r} value={r}>
                r{r + 1}
              </option>
            ))}
          </select>

          {opType !== 'swap' && (
            <input
              type="text"
              aria-label="倍数 k"
              value={scalarStr}
              onChange={(e) => setScalarStr(e.target.value)}
              placeholder="k"
              className="w-16 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-center font-mono text-white focus:border-cyan-400 focus:outline-none"
            />
          )}

          {opType !== 'scale' && (
            <select
              aria-label="源行 j"
              value={rowB}
              onChange={(e) => setRowB(Number(e.target.value))}
              className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-slate-200"
            >
              {[0, 1, 2].map((r) => (
                <option key={r} value={r}>
                  r{r + 1}
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={handleApplyOp}
            className="rounded-lg bg-cyan-500 px-3 py-1.5 font-semibold text-slate-950 hover:bg-cyan-400"
          >
            执行变换
          </button>

          {history.length > 0 && (
            <button
              type="button"
              onClick={() => setHistory((prev) => prev.slice(0, -1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-slate-300 hover:border-slate-500"
            >
              <Undo2 className="h-3.5 w-3.5" /> 撤销
            </button>
          )}
        </div>

        {opError && <p className="text-xs text-rose-300">{opError}</p>}

        {history.length > 0 && (
          <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2">
            <MathBlock
              display
              math={
                matToLatex(baseMatrix) +
                history.map((h) => `\\xrightarrow{${h.opLatex}} ${matToLatex(h.matrix)}`).join('')
              }
            />
          </div>
        )}
      </div>

      {/* Step 2: Rank Input */}
      <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
        <div className="text-xs font-semibold text-amber-300">第 2 步：根据行阶梯形给出矩阵的秩</div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono text-slate-300">R(A) =</span>
          <input
            type="text"
            aria-label="矩阵的秩 R(A)"
            value={rankInput}
            onChange={(e) => setRankInput(e.target.value)}
            placeholder="输入整数"
            className="w-28 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-sm text-white outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      {/* Step 3: Select Highest-order Nonzero Minor in ORIGINAL matrix A */}
      <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
        <div className="text-xs font-semibold text-emerald-300">
          第 3 步：在原矩阵 A 中勾选行号与列号，选出一个最高阶非零子式
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <div className="text-[11px] text-slate-400">选择行号（可多选）：</div>
            <div className="flex flex-wrap gap-1.5">
              {[0, 1, 2].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => toggleIndex(r, setSelectedRows)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    selectedRows.includes(r)
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                      : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  第 {r + 1} 行
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] text-slate-400">选择列号（可多选）：</div>
            <div className="flex flex-wrap gap-1.5">
              {[0, 1, 2, 3].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => toggleIndex(c, setSelectedCols)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    selectedCols.includes(c)
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                      : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  第 {c + 1} 列
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center overflow-x-auto py-1">
          <MatrixEditor
            label="原矩阵 A（绿色高亮即你选中的子式）"
            value={CORE_TASK_3_2.matrix}
            readOnly
            compact
            accentColor="emerald"
            highlightSubmatrix={
              selectedRows.length > 0 && selectedCols.length > 0
                ? { rows: new Set(selectedRows), cols: new Set(selectedCols) }
                : null
            }
          />
        </div>
      </div>

      {/* Submit */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleSubmit}
          className="rounded-xl bg-violet-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-violet-300"
        >
          提交核心任务判题
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:border-slate-500"
        >
          <RotateCcw className="h-3.5 w-3.5" /> 重置任务
        </button>
      </div>

      {summaryFeedback && (
        <div
          className={`space-y-1 rounded-xl border p-3.5 text-xs leading-relaxed ${
            summaryFeedback.correct
              ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-100'
              : 'border-rose-500/35 bg-rose-500/10 text-rose-100'
          }`}
        >
          {summaryFeedback.details.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      )}
    </div>
  );
};
