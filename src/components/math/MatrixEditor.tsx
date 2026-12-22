import React from 'react';
import { tryParseQ } from '@/math/rational';

interface MatrixEditorProps {
  label?: string;
  value: string[][];
  onChange?: (next: string[][]) => void;
  readOnly?: boolean;
  highlightRow?: number | null;
  highlightCol?: number | null;
  highlightCell?: { row: number; col: number } | null;
  highlightSubmatrix?: { rows: Set<number>; cols: Set<number> } | null;
  /** 增广矩阵 (A|b) 竖向分隔线位置（在第 splitColIndex 列左侧绘制竖线，0-indexed） */
  splitColIndex?: number | null;
  wrongCells?: Array<{ row: number; col: number }>;
  onCellHover?: (pos: { row: number; col: number } | null) => void;
  onCellClick?: (pos: { row: number; col: number }) => void;
  compact?: boolean;
  accentColor?: 'cyan' | 'amber' | 'violet' | 'emerald';
}

const ACCENT_RING: Record<NonNullable<MatrixEditorProps['accentColor']>, string> = {
  cyan: 'border-cyan-400/70 bg-cyan-500/15 text-cyan-100',
  amber: 'border-amber-400/70 bg-amber-500/15 text-amber-100',
  violet: 'border-violet-400/70 bg-violet-500/15 text-violet-100',
  emerald: 'border-emerald-400/70 bg-emerald-500/15 text-emerald-100',
};

export const MatrixEditor: React.FC<MatrixEditorProps> = ({
  label,
  value,
  onChange,
  readOnly = false,
  highlightRow = null,
  highlightCol = null,
  highlightCell = null,
  highlightSubmatrix = null,
  splitColIndex = null,
  wrongCells = [],
  onCellHover,
  onCellClick,
  compact = false,
  accentColor = 'cyan',
}) => {
  const rows = value.length;
  const cols = value[0]?.length ?? 0;

  const wrongSet = new Set(wrongCells.map((w) => `${w.row}-${w.col}`));

  const handleChange = (r: number, c: number, raw: string) => {
    if (!onChange) return;
    const next = value.map((row, rIdx) =>
      row.map((cell, cIdx) => (rIdx === r && cIdx === c ? raw : cell)),
    );
    onChange(next);
  };

  return (
    <div className="inline-flex max-w-full flex-col items-center gap-1.5">
      {label && <span className="text-center text-xs font-medium tracking-wide text-slate-400">{label}</span>}
      <div className="max-w-full overflow-x-auto">
        <div className="relative inline-flex items-stretch px-2 py-1.5 sm:px-2.5">
          {/* Left bracket */}
          <div className="w-2 shrink-0 rounded-l-lg border-y-2 border-l-2 border-slate-400/70" />
          <div
            className="grid gap-1.5 px-1.5 py-0.5"
            style={{ gridTemplateColumns: `repeat(${cols}, auto)` }}
          >
            {value.map((row, r) =>
              row.map((cell, c) => {
                const isWrong = wrongSet.has(`${r}-${c}`);
                const isCellActive = highlightCell?.row === r && highlightCell?.col === c;
                const isRowActive = highlightRow === r;
                const isColActive = highlightCol === c;
                const isSub =
                  highlightSubmatrix && highlightSubmatrix.rows.has(r) && highlightSubmatrix.cols.has(c);
                const parsed = cell.trim() === '' ? { ok: true } : tryParseQ(cell);
                const isAfterSplit =
                  splitColIndex !== null && splitColIndex > 0 && splitColIndex < cols && c === splitColIndex;

                let cellStyle =
                  'border-slate-700/80 bg-slate-900/80 text-slate-100 hover:border-slate-500';
                if (isWrong || !parsed.ok) {
                  cellStyle = 'border-rose-500 bg-rose-500/20 text-rose-100';
                } else if (isCellActive || isSub) {
                  cellStyle = ACCENT_RING[accentColor];
                } else if (isRowActive || isColActive) {
                  cellStyle = ACCENT_RING[accentColor];
                } else if (isAfterSplit) {
                  cellStyle = 'border-amber-500/40 bg-amber-500/10 text-amber-100 hover:border-amber-400';
                }

                const sizeClass = compact ? 'h-8 w-11 text-xs sm:w-12' : 'h-9 w-12 text-xs sm:h-10 sm:w-14 sm:text-sm';

                const cellEl = readOnly ? (
                  <button
                    type="button"
                    onMouseEnter={() => onCellHover?.({ row: r, col: c })}
                    onMouseLeave={() => onCellHover?.(null)}
                    onClick={() => onCellClick?.({ row: r, col: c })}
                    className={`${sizeClass} flex items-center justify-center rounded-md border font-mono transition-all ${cellStyle} ${
                      onCellClick || onCellHover ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    {cell}
                  </button>
                ) : (
                  <input
                    type="text"
                    aria-label={`${label ?? '矩阵'} 第${r + 1}行第${c + 1}列`}
                    value={cell}
                    onChange={(e) => handleChange(r, c, e.target.value)}
                    onMouseEnter={() => onCellHover?.({ row: r, col: c })}
                    onMouseLeave={() => onCellHover?.(null)}
                    className={`${sizeClass} rounded-md border text-center font-mono outline-none transition-all focus:ring-2 focus:ring-cyan-400/50 ${cellStyle}`}
                  />
                );

                return (
                  <div
                    key={`${r}-${c}`}
                    className={
                      isAfterSplit
                        ? 'ml-1 border-l-2 border-dashed border-amber-400/80 pl-2'
                        : undefined
                    }
                  >
                    {cellEl}
                  </div>
                );
              }),
            )}
          </div>
          {/* Right bracket */}
          <div className="w-2 shrink-0 rounded-r-lg border-y-2 border-r-2 border-slate-400/70" />
        </div>
      </div>
      <span className="text-[11px] font-mono text-slate-500">
        {rows}×{cols}
      </span>
    </div>
  );
};
