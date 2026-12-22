import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Sparkles, Undo2, Wand2 } from 'lucide-react';
import { MathBlock } from '@/components/math/MathBlock';
import { MatrixEditor } from '@/components/math/MatrixEditor';
import { ExactMatrix, matFrom, matSubmatrix, matToLatex } from '@/math/matrix';
import {
  RowOp,
  applyRowOp,
  findHighestNonzeroMinor,
  isRowEchelonForm,
  matRank,
  rowOpToLatex,
  toRREF,
  toRowEchelon,
} from '@/math/rref';
import { isZero, qToString, tryParseQ } from '@/math/rational';

interface SandboxPreset {
  label: string;
  M: string[][];
  augmentedCol: number | null;
}

const PRESETS: SandboxPreset[] = [
  {
    label: '教材 3×5 矩阵',
    M: [
      ['1', '2', '3', '-1', '1'],
      ['2', '4', '6', '-2', '2'],
      ['1', '3', '4', '0', '2'],
    ],
    augmentedCol: null,
  },
  {
    label: '增广矩阵 (A|b) 例题',
    M: [
      ['1', '-1', '2', '1'],
      ['2', '-1', '3', '3'],
      ['1', '0', '1', '5'],
    ],
    augmentedCol: 3,
  },
  {
    label: '左上角为 0 的 4×4 矩阵',
    M: [
      ['0', '0', '1', '2'],
      ['0', '0', '2', '4'],
      ['1', '3', '0', '1'],
      ['2', '6', '1', '4'],
    ],
    augmentedCol: null,
  },
  {
    label: '含分数行阶梯演示',
    M: [
      ['2', '1', '-1'],
      ['1', '2', '1'],
      ['3', '3', '0'],
    ],
    augmentedCol: null,
  },
];

interface HistoryEntry {
  matrix: ExactMatrix;
  opLatex: string;
}

export interface EliminationSandboxProps {
  externalMatrix?: string[][];
  /** 当外部载入增广矩阵 (A|b) 时传入系数矩阵列数（如 3 表示前 3 列是 A、第 4 列是 b） */
  externalAugmentedCol?: number | null;
}

export const EliminationSandbox: React.FC<EliminationSandboxProps> = ({
  externalMatrix,
  externalAugmentedCol = null,
}) => {
  const [sourceStr, setSourceStr] = useState<string[][]>(externalMatrix ?? PRESETS[0].M);
  const [augmentedCol, setAugmentedCol] = useState<number | null>(
    externalMatrix ? externalAugmentedCol : PRESETS[0].augmentedCol,
  );
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [opType, setOpType] = useState<'swap' | 'scale' | 'add'>('add');
  const [rowA, setRowA] = useState(1);
  const [rowB, setRowB] = useState(0);
  const [scalarStr, setScalarStr] = useState('-2');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [highlightMinor, setHighlightMinor] = useState(true);

  React.useEffect(() => {
    if (externalMatrix) {
      setSourceStr(externalMatrix);
      setAugmentedCol(externalAugmentedCol ?? null);
      setHistory([]);
      setRowA(Math.min(1, externalMatrix.length - 1));
      setRowB(0);
      setErrorMsg(null);
    }
  }, [externalMatrix, externalAugmentedCol]);

  const baseExact = useMemo(() => {
    try {
      return { ok: true as const, mat: matFrom(sourceStr) };
    } catch (err) {
      return { ok: false as const, error: err instanceof Error ? err.message : '矩阵格式有误' };
    }
  }, [sourceStr]);

  const currentMatrix: ExactMatrix | null = useMemo(() => {
    if (!baseExact.ok) return null;
    if (history.length === 0) return baseExact.mat;
    return history[history.length - 1].matrix;
  }, [baseExact, history]);

  const isAugmented =
    augmentedCol !== null &&
    augmentedCol > 0 &&
    augmentedCol < (sourceStr[0]?.length ?? 0);

  const analysis = useMemo(() => {
    if (!currentMatrix || !baseExact.ok) return null;
    const echelonCheck = toRowEchelon(currentMatrix);
    const isEchelon = isRowEchelonForm(currentMatrix);
    const totalRank = echelonCheck.rank;

    if (isAugmented && augmentedCol !== null) {
      const rowIndices = currentMatrix.map((_, i) => i);
      const leftCols = Array.from({ length: augmentedCol }, (_, j) => j);
      const leftCurrent = matSubmatrix(currentMatrix, rowIndices, leftCols);
      const rankA = matRank(leftCurrent);
      const rankAug = totalRank;
      const leftEchelon = isRowEchelonForm(leftCurrent);

      // 查找形如 (0, ..., 0 | c) 且 c ≠ 0 的矛盾行
      let contradictionRow: { row: number; rhs: string } | null = null;
      for (let r = 0; r < currentMatrix.length; r++) {
        const leftAllZero = leftCols.every((c) => isZero(currentMatrix[r][c]));
        const rightVal = currentMatrix[r][augmentedCol];
        if (leftAllZero && !isZero(rightVal)) {
          contradictionRow = { row: r, rhs: qToString(rightVal) };
          break;
        }
      }

      return {
        isAugmented: true as const,
        isEchelon,
        leftEchelon,
        rankA,
        rankAug,
        unknowns: augmentedCol,
        solvable: rankA === rankAug,
        contradictionRow,
        minorInfo: null,
        nextAutoStep: echelonCheck.steps[0] ?? null,
      };
    }

    const minorInfo = findHighestNonzeroMinor(baseExact.mat);
    return {
      isAugmented: false as const,
      isEchelon,
      rank: totalRank,
      minorInfo,
      nextAutoStep: echelonCheck.steps[0] ?? null,
    };
  }, [currentMatrix, baseExact, isAugmented, augmentedCol]);

  const numRows = sourceStr.length;

  const handleApplyOp = () => {
    if (!currentMatrix) return;
    setErrorMsg(null);
    try {
      let op: RowOp;
      if (opType === 'swap') {
        op = { type: 'swap', i: rowA, j: rowB };
      } else if (opType === 'scale') {
        const parsed = tryParseQ(scalarStr);
        if (!parsed.ok) {
          setErrorMsg(parsed.error);
          return;
        }
        op = { type: 'scale', i: rowA, k: parsed.value };
      } else {
        const parsed = tryParseQ(scalarStr);
        if (!parsed.ok) {
          setErrorMsg(parsed.error);
          return;
        }
        op = { type: 'add', target: rowA, source: rowB, k: parsed.value };
      }
      const next = applyRowOp(currentMatrix, op);
      setHistory((prev) => [...prev, { matrix: next, opLatex: rowOpToLatex(op) }]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '非法初等变换');
    }
  };

  const handleAutoOneStep = () => {
    if (!currentMatrix || !analysis?.nextAutoStep) return;
    setErrorMsg(null);
    setHistory((prev) => [
      ...prev,
      { matrix: analysis.nextAutoStep!.matrixAfter, opLatex: analysis.nextAutoStep!.opLatex },
    ]);
  };

  const handleAutoRREF = () => {
    if (!currentMatrix) return;
    setErrorMsg(null);
    const rrefRes = toRREF(currentMatrix);
    const newEntries: HistoryEntry[] = rrefRes.steps.map((s) => ({
      matrix: s.matrixAfter,
      opLatex: s.opLatex,
    }));
    setHistory((prev) => [...prev, ...newEntries]);
  };

  const minorHighlightSet = useMemo(() => {
    if (isAugmented || !highlightMinor || !analysis || analysis.isAugmented || !analysis.minorInfo || analysis.minorInfo.rank === 0) {
      return null;
    }
    return {
      rows: new Set(analysis.minorInfo.rowIndices),
      cols: new Set(analysis.minorInfo.colIndices),
    };
  }, [isAugmented, highlightMinor, analysis]);

  const currentStrGrid = currentMatrix
    ? currentMatrix.map((row) => row.map((c) => qToString(c)))
    : sourceStr;

  const latexOpts = isAugmented && augmentedCol !== null ? { partitionCol: augmentedCol } : undefined;

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5">
      {/* Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setSourceStr(p.M);
                setAugmentedCol(p.augmentedCol);
                setHistory([]);
                setRowA(Math.min(1, p.M.length - 1));
                setRowB(0);
                setErrorMsg(null);
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs transition ${
                p.augmentedCol !== null && isAugmented
                  ? 'border-amber-400/60 bg-amber-500/15 text-amber-100'
                  : 'border-slate-700 bg-slate-950/75 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {!isAugmented ? (
          <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={highlightMinor}
              onChange={(e) => setHighlightMinor(e.target.checked)}
              className="accent-amber-400"
            />
            标出原矩阵的一个最高阶非零子式
          </label>
        ) : (
          <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-[11px] font-medium text-amber-200">
            增广矩阵模式：竖线左为系数矩阵 A，右为常数列 b
          </span>
        )}
      </div>

      {/* Original matrix vs current transformed matrix */}
      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 sm:p-4">
          <MatrixEditor
            label={
              isAugmented
                ? '原增广矩阵 B = (A | b)（修改元素将重置右侧步骤）'
                : '原矩阵 A（修改元素将重置右侧变换历史）'
            }
            value={sourceStr}
            onChange={(next) => {
              setSourceStr(next);
              setHistory([]);
              setErrorMsg(null);
            }}
            splitColIndex={isAugmented ? augmentedCol : null}
            highlightSubmatrix={minorHighlightSet}
            accentColor="amber"
            compact
          />
          {!isAugmented && highlightMinor && analysis && !analysis.isAugmented && analysis.minorInfo?.submatrix && (
            <div className="mt-2 text-center text-xs text-amber-200">
              高亮处为第{' '}
              <span className="font-mono">
                {analysis.minorInfo.rowIndices.map((r) => r + 1).join(',')}
              </span>{' '}
              行与第{' '}
              <span className="font-mono">
                {analysis.minorInfo.colIndices.map((c) => c + 1).join(',')}
              </span>{' '}
              列交叉的 {analysis.minorInfo.rank} 阶非零子式，行列式 ={' '}
              <strong className="font-mono">{qToString(analysis.minorInfo.det)} ≠ 0</strong>
            </div>
          )}
          {isAugmented && (
            <div className="mt-2 text-center text-[11px] text-slate-400">
              对整张增广矩阵同步作初等行变换，左半部分与整张矩阵的秩各自保持不变。
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 sm:p-4">
          <MatrixEditor
            label={
              isAugmented
                ? `当前等价增广矩阵（已执行 ${history.length} 步初等行变换）`
                : `当前等价矩阵（已执行 ${history.length} 步初等行变换）`
            }
            value={currentStrGrid}
            readOnly
            splitColIndex={isAugmented ? augmentedCol : null}
            accentColor="cyan"
            compact
          />

          {analysis && !analysis.isAugmented && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-medium ${
                  analysis.isEchelon
                    ? 'bg-emerald-500/20 text-emerald-200'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                {analysis.isEchelon ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> 已达行阶梯形 · 系数矩阵 R(A) = {analysis.rank}
                  </>
                ) : (
                  <>尚未化为行阶梯形 · 当前 R(A) = {analysis.rank}</>
                )}
              </span>
            </div>
          )}

          {analysis && analysis.isAugmented && (
            <div className="mt-3 w-full space-y-2 text-xs">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="rounded-full border border-cyan-500/40 bg-cyan-500/15 px-3 py-1 font-medium text-cyan-200">
                  系数矩阵的秩 R(A) = {analysis.rankA}
                </span>
                <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 font-medium text-amber-200">
                  增广矩阵的秩 R(A|b) = {analysis.rankAug}
                </span>
              </div>

              <div
                className={`rounded-xl border px-3 py-2 text-center leading-relaxed ${
                  analysis.solvable
                    ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-100'
                    : 'border-rose-500/35 bg-rose-500/10 text-rose-100'
                }`}
              >
                {analysis.solvable ? (
                  <>
                    <strong>R(A) = R(A|b) = {analysis.rankA} → 方程组有解</strong>
                    {analysis.rankA === analysis.unknowns
                      ? `（等于未知数个数 ${analysis.unknowns}，有唯一解）`
                      : `（未知数共 ${analysis.unknowns} 个，余 ${analysis.unknowns - analysis.rankA} 个自由变量，有无穷多解）`}
                  </>
                ) : (
                  <>
                    <strong>
                      R(A) = {analysis.rankA} &lt; {analysis.rankAug} = R(A|b) → 方程组无解
                    </strong>
                    {analysis.contradictionRow && (
                      <div className="mt-1 text-[11px] text-rose-200">
                        第 {analysis.contradictionRow.row + 1} 行已显露矛盾：0x₁ + 0x₂ + … ={' '}
                        {analysis.contradictionRow.rhs} 不可能成立。
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="text-center text-[11px] text-slate-400">
                {analysis.isEchelon
                  ? '✓ 已达行阶梯形：遮住竖线右侧数左半非零行得 R(A)，看整行得 R(A|b)。'
                  : '尚未化为行阶梯形（初等行变换保秩，因此上方两个秩在整个消元过程中始终不变）。'}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Elementary Row Operation Controls */}
      <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap rounded-lg border border-slate-700 bg-slate-900 p-0.5 text-xs">
            {[
              { id: 'add' as const, label: '倍加 rᵢ + k·rⱼ' },
              { id: 'swap' as const, label: '互换 rᵢ ↔ rⱼ' },
              { id: 'scale' as const, label: '倍乘 rᵢ × k' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setOpType(tab.id);
                  setErrorMsg(null);
                }}
                className={`rounded-md px-3 py-1.5 font-medium transition ${
                  opType === tab.id ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400">目标行:</span>
            <select
              aria-label="目标行"
              value={rowA}
              onChange={(e) => setRowA(Number(e.target.value))}
              className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-white"
            >
              {Array.from({ length: numRows }, (_, i) => (
                <option key={i} value={i}>
                  r{i + 1}
                </option>
              ))}
            </select>

            {opType !== 'scale' && (
              <>
                <span className="text-slate-400">{opType === 'swap' ? '交换行:' : '源行:'}</span>
                <select
                  aria-label="源行"
                  value={rowB}
                  onChange={(e) => setRowB(Number(e.target.value))}
                  className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-white"
                >
                  {Array.from({ length: numRows }, (_, i) => (
                    <option key={i} value={i}>
                      r{i + 1}
                    </option>
                  ))}
                </select>
              </>
            )}

            {opType !== 'swap' && (
              <>
                <span className="text-slate-400">倍数 k:</span>
                <input
                  type="text"
                  aria-label="倍数 k"
                  value={scalarStr}
                  onChange={(e) => setScalarStr(e.target.value)}
                  className="w-20 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-center font-mono text-white"
                />
              </>
            )}

            <button
              type="button"
              onClick={handleApplyOp}
              className="rounded-lg bg-cyan-500 px-3.5 py-1.5 font-semibold text-slate-950 hover:bg-cyan-400"
            >
              执行变换
            </button>
          </div>

          <div className="ml-auto flex flex-wrap gap-2 text-xs">
            <button
              type="button"
              disabled={!analysis?.nextAutoStep}
              onClick={handleAutoOneStep}
              className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-1.5 text-cyan-200 hover:bg-cyan-500/20 disabled:opacity-40"
            >
              <Sparkles className="h-3.5 w-3.5" />
              自动提示下一步
            </button>
            <button
              type="button"
              onClick={handleAutoRREF}
              className="inline-flex items-center gap-1 rounded-lg border border-violet-500/40 bg-violet-500/10 px-3 py-1.5 text-violet-200 hover:bg-violet-500/20"
            >
              <Wand2 className="h-3.5 w-3.5" />
              一键化行最简形
            </button>
            <button
              type="button"
              disabled={history.length === 0}
              onClick={() => setHistory((h) => h.slice(0, -1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-slate-300 disabled:opacity-40"
            >
              <Undo2 className="h-3.5 w-3.5" />
              撤销
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* History chain */}
        {history.length > 0 && baseExact.ok && (
          <div className="mt-4 border-t border-slate-800 pt-3">
            <div className="mb-2 text-xs font-medium text-slate-400">
              初等行变换轨迹（用等价号 <MathBlock math="\sim" /> 连接，不用等号 <MathBlock math="=" />）：
            </div>
            <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-1">
              <div className="rounded-lg bg-slate-900 px-2 py-1 text-xs">
                <MathBlock
                  math={`${isAugmented ? '(A\\mid b) = ' : 'A = '}${matToLatex(baseExact.mat, latexOpts)}`}
                />
              </div>
              {history.map((item, idx) => (
                <React.Fragment key={idx}>
                  <div className="px-1 text-xs text-cyan-300">
                    <MathBlock math={`\\xrightarrow{${item.opLatex}}`} />
                  </div>
                  <div className="rounded-lg bg-slate-900 px-2 py-1 text-xs">
                    <MathBlock math={matToLatex(item.matrix, latexOpts)} />
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
