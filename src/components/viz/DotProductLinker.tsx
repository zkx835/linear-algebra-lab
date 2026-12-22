import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, ChevronDown, ChevronRight } from 'lucide-react';
import { MathBlock } from '@/components/math/MathBlock';
import { MatrixEditor } from '@/components/math/MatrixEditor';
import { matFrom, matMulWithTrace } from '@/math/matrix';
import { qToString } from '@/math/rational';

export type DotProductPresetId = 'factory' | 'zero-divisor' | 'non-commutative' | 'fraction';

interface DotProductPreset {
  id: DotProductPresetId;
  label: string;
  desc: string;
  guideQuestion?: string;
  guideAnswer?: string;
  defaultCell: { row: number; col: number };
  A: string[][];
  B: string[][];
}

export const DOT_PRODUCT_PRESETS: DotProductPreset[] = [
  {
    id: 'factory',
    label: '工厂利润（4×3 × 3×2）',
    desc: '左矩阵 A（4×3）：4 家工厂的 3 种产品产量；右矩阵 B（3×2）：3 种产品的单件利润（第 1 列）与单件存储空间（第 2 列）。',
    guideQuestion: '点击结果矩阵 C 的第 2 行第 1 列（27），核对 A 第 2 行与 B 第 1 列如何算出工厂 2 的总利润。',
    defaultCell: { row: 1, col: 0 },
    A: [
      ['1', '0', '2'],
      ['3', '2', '1'],
      ['0', '4', '1'],
      ['2', '1', '0'],
    ],
    B: [
      ['5', '2'],
      ['3', '4'],
      ['6', '1'],
    ],
  },
  {
    id: 'zero-divisor',
    label: '零因子反例（2×2 × 2×2）',
    desc: '当前为两个非零 2×2 矩阵 A ≠ O、B ≠ O，但乘积 C = AB 为 2×2 零矩阵 O。',
    guideQuestion:
      '思考：B 的两列 (1, −1)ᵀ 与 (−2, 2)ᵀ 有什么共同特点？点击结果矩阵 C 中任意一格查看展开式，说说为什么 A 乘上其中任意一列，结果都是零向量？',
    guideAnswer:
      'B 的两列都满足“第 1 个分量与第 2 个分量互为相反数”（即 b₁ + b₂ = 0）。而 A 的第 1 行是 (1, 1)、第 2 行是 (−1, −1)，无论与 B 的哪一列做点积，都会出现正负恰好抵消得 0。因此两个非零矩阵相乘也能得到零矩阵！',
    defaultCell: { row: 0, col: 0 },
    A: [
      ['1', '1'],
      ['-1', '-1'],
    ],
    B: [
      ['1', '-2'],
      ['-1', '2'],
    ],
  },
  {
    id: 'non-commutative',
    label: '维数不对等（3×2 × 2×3）',
    desc: '左矩阵 A 为 3×2、右矩阵 B 为 2×3：乘积 AB 为 3×3 矩阵，而 BA 将是 2×2 矩阵，连同型都谈不上。',
    defaultCell: { row: 0, col: 0 },
    A: [
      ['1', '2'],
      ['0', '-1'],
      ['3', '1'],
    ],
    B: [
      ['2', '0', '-1'],
      ['1', '3', '2'],
    ],
  },
  {
    id: 'fraction',
    label: '分数精确乘法（2×2 × 2×2）',
    desc: '含分数的 2×2 矩阵乘法，每一步均以精确分数计算，无小数截断误差。',
    defaultCell: { row: 0, col: 1 },
    A: [
      ['1/3', '2/3'],
      ['-1/2', '3'],
    ],
    B: [
      ['3', '-6'],
      ['3/2', '1'],
    ],
  },
];

interface DotProductLinkerProps {
  initialPresetId?: DotProductPresetId;
  externalPreset?: { id: DotProductPresetId; nonce: number } | null;
}

export const DotProductLinker: React.FC<DotProductLinkerProps> = ({
  initialPresetId = 'factory',
  externalPreset = null,
}) => {
  const startPreset =
    DOT_PRODUCT_PRESETS.find((p) => p.id === (externalPreset?.id ?? initialPresetId)) ??
    DOT_PRODUCT_PRESETS[0];

  const [activePresetId, setActivePresetId] = useState<DotProductPresetId | null>(startPreset.id);
  const [matA, setMatA] = useState<string[][]>(startPreset.A);
  const [matB, setMatB] = useState<string[][]>(startPreset.B);
  const [activeCell, setActiveCell] = useState<{ row: number; col: number }>(startPreset.defaultCell);
  const [showGuideAnswer, setShowGuideAnswer] = useState(false);

  useEffect(() => {
    if (!externalPreset) return;
    const found = DOT_PRODUCT_PRESETS.find((p) => p.id === externalPreset.id);
    if (!found) return;
    setActivePresetId(found.id);
    setMatA(found.A);
    setMatB(found.B);
    setActiveCell(found.defaultCell);
    setShowGuideAnswer(false);
  }, [externalPreset]);

  const activePreset = activePresetId
    ? DOT_PRODUCT_PRESETS.find((p) => p.id === activePresetId) ?? null
    : null;

  const computed = useMemo(() => {
    try {
      const A = matFrom(matA);
      const B = matFrom(matB);
      const { result, steps } = matMulWithTrace(A, B);
      return {
        ok: true as const,
        resultStr: result.map((r) => r.map((c) => qToString(c))),
        steps,
      };
    } catch (err) {
      return {
        ok: false as const,
        error: err instanceof Error ? err.message : '矩阵格式或维度不合法',
      };
    }
  }, [matA, matB]);

  const safeRow = computed.ok ? Math.min(activeCell.row, computed.resultStr.length - 1) : 0;
  const safeCol = computed.ok ? Math.min(activeCell.col, (computed.resultStr[0]?.length ?? 1) - 1) : 0;
  const activeTrace = computed.ok ? computed.steps[safeRow]?.[safeCol] : null;

  const selectPreset = (p: DotProductPreset) => {
    setActivePresetId(p.id);
    setMatA(p.A);
    setMatB(p.B);
    setActiveCell(p.defaultCell);
    setShowGuideAnswer(false);
  };

  const resizeMatrix = (
    setter: React.Dispatch<React.SetStateAction<string[][]>>,
    rows: number,
    cols: number,
  ) => {
    setActivePresetId(null);
    setShowGuideAnswer(false);
    setter((prev) =>
      Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (__, c) => prev[r]?.[c] ?? '0'),
      ),
    );
  };

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5">
      {/* Presets */}
      <div className="flex flex-wrap gap-2">
        {DOT_PRODUCT_PRESETS.map((p) => {
          const isCurrent = p.id === activePresetId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => selectPreset(p)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                isCurrent
                  ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-100'
                  : 'border-slate-700 bg-slate-950/75 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200'
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Synchronized Context Description & Guided Question */}
      <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/65 px-4 py-3 text-xs leading-6">
        <div className="text-slate-200">
          {activePreset
            ? activePreset.desc
            : `自定义矩阵：左矩阵 A（${matA.length}×${matA[0]?.length ?? 0}）× 右矩阵 B（${matB.length}×${matB[0]?.length ?? 0}）`}
        </div>
        {activePreset?.guideQuestion && (
          <div className="rounded-lg border border-amber-500/25 bg-amber-500/[0.06] px-3 py-2 text-amber-100">
            <div>{activePreset.guideQuestion}</div>
            {activePreset.guideAnswer && (
              <div className="mt-2">
                <button
                  type="button"
                  onClick={() => setShowGuideAnswer((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-md border border-amber-400/40 px-2.5 py-1 text-[11px] font-medium text-amber-200 hover:bg-amber-500/15"
                >
                  {showGuideAnswer ? (
                    <ChevronDown className="h-3 w-3" />
                  ) : (
                    <ChevronRight className="h-3 w-3" />
                  )}
                  {showGuideAnswer ? '收起解释' : '先点一格再查看解释'}
                </button>
                {showGuideAnswer && (
                  <p className="mt-2 text-slate-200">{activePreset.guideAnswer}</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Dimension adjusters */}
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-2 text-xs text-slate-300">
        <div className="flex flex-wrap items-center gap-2">
          <span>A 维度:</span>
          {[2, 3, 4].map((r) => (
            <button
              key={`ar-${r}`}
              type="button"
              onClick={() => resizeMatrix(setMatA, r, matA[0].length)}
              className={`rounded px-1.5 py-0.5 font-mono ${
                matA.length === r ? 'bg-cyan-500/30 text-cyan-200' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {r}行
            </button>
          ))}
          <span>×</span>
          {[2, 3, 4].map((c) => (
            <button
              key={`ac-${c}`}
              type="button"
              onClick={() => resizeMatrix(setMatA, matA.length, c)}
              className={`rounded px-1.5 py-0.5 font-mono ${
                matA[0].length === c ? 'bg-cyan-500/30 text-cyan-200' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {c}列
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span>B 维度:</span>
          {[2, 3, 4].map((r) => (
            <button
              key={`br-${r}`}
              type="button"
              onClick={() => resizeMatrix(setMatB, r, matB[0].length)}
              className={`rounded px-1.5 py-0.5 font-mono ${
                matB.length === r ? 'bg-amber-500/30 text-amber-200' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {r}行
            </button>
          ))}
          <span>×</span>
          {[2, 3, 4].map((c) => (
            <button
              key={`bc-${c}`}
              type="button"
              onClick={() => resizeMatrix(setMatB, matB.length, c)}
              className={`rounded px-1.5 py-0.5 font-mono ${
                matB[0].length === c ? 'bg-amber-500/30 text-amber-200' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {c}列
            </button>
          ))}
        </div>
      </div>

      {/* A * B = C interactive matrices */}
      <div className="flex flex-wrap items-center justify-center gap-4 py-2">
        <MatrixEditor
          label="左矩阵 A"
          value={matA}
          onChange={(next) => {
            setActivePresetId(null);
            setMatA(next);
          }}
          highlightRow={computed.ok ? safeRow : null}
          accentColor="cyan"
        />
        <span className="text-xl font-bold text-slate-400">×</span>
        <MatrixEditor
          label="右矩阵 B"
          value={matB}
          onChange={(next) => {
            setActivePresetId(null);
            setMatB(next);
          }}
          highlightCol={computed.ok ? safeCol : null}
          accentColor="amber"
        />
        <span className="text-xl font-bold text-slate-400">=</span>

        {computed.ok ? (
          <MatrixEditor
            label="乘积 C = AB（点击任意格子）"
            value={computed.resultStr}
            readOnly
            highlightCell={{ row: safeRow, col: safeCol }}
            onCellHover={(pos) => pos && setActiveCell(pos)}
            onCellClick={(pos) => setActiveCell(pos)}
            accentColor="emerald"
          />
        ) : (
          <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{computed.error}</span>
          </div>
        )}
      </div>

      {/* Live Dot Product Formula Linkage */}
      {computed.ok && activeTrace && (
        <div className="rounded-xl border border-emerald-500/30 bg-slate-950/80 px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
            <span>
              当前选中{' '}
              <strong className="font-mono text-emerald-300">
                c<sub>{safeRow + 1},{safeCol + 1}</sub>
              </strong>
              ：取 A 的<strong className="mx-1 text-cyan-300">第 {safeRow + 1} 行</strong>与 B 的
              <strong className="mx-1 text-amber-300">第 {safeCol + 1} 列</strong>对应相乘再相加
            </span>
          </div>
          <div className="mt-1">
            <MathBlock
              display
              math={`c_{${safeRow + 1},${safeCol + 1}} = ${activeTrace.termsLatex}`}
            />
          </div>
        </div>
      )}
    </div>
  );
};
