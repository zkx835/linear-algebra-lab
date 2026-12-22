import React, { useMemo, useState } from 'react';
import { MathBlock } from '@/components/math/MathBlock';

type Mat2 = [[number, number], [number, number]];
type Vec2 = [number, number];

type DemoKind = 'same-x' | 'inner-product';

interface TransposePreset {
  id: 'symmetric' | 'rotate' | 'shear' | 'duality';
  label: string;
  kind: DemoKind;
  observePrompt: string;
  whatChanged: string;
  conditionNote: string;
  A: Mat2;
  /** 显示用的精确 LaTeX（例如旋转用真 cos/sin 符号） */
  aLatex: string;
  atLatex: string;
  x: Vec2;
  y?: Vec2;
}

// 60° 旋转使用真正的 Math.cos / Math.sin 计算，仅在文字展示时四舍五入
const COS60 = Math.cos(Math.PI / 3); // 0.5
const SIN60 = Math.sin(Math.PI / 3); // √3 / 2 ≈ 0.8660254...

const PRESETS: TransposePreset[] = [
  {
    id: 'symmetric',
    label: '对称矩阵（A = Aᵀ）',
    kind: 'same-x',
    observePrompt: '两幅图输入同一个向量 x = (1.2, 0.4)。观察左右两幅图的绿色输出箭头 Ax 与 Aᵀx 是否完全重合。',
    whatChanged: '哪都没变：对称矩阵满足 Aᵀ = A，所以同一个输入 x 经 A 与 Aᵀ 得到的输出箭头和网格完全重合。',
    conditionNote: '结论条件：当且仅当矩阵对称（A = Aᵀ）时，对任意向量 x 恒有 Ax = Aᵀx。',
    A: [
      [1.4, 0.5],
      [0.5, 1.4],
    ],
    aLatex: '\\begin{pmatrix} 1.4 & 0.5 \\\\ 0.5 & 1.4 \\end{pmatrix}',
    atLatex: '\\begin{pmatrix} 1.4 & 0.5 \\\\ 0.5 & 1.4 \\end{pmatrix}',
    x: [1.2, 0.4],
  },
  {
    id: 'rotate',
    label: '60° 旋转（特例：Aᵀ = A⁻¹）',
    kind: 'same-x',
    observePrompt: '两幅图输入同一个向量 x = (1.4, 0.4)。观察 A 把 x 逆时针转 60°，Aᵀ 把 x 顺时针转 60°。',
    whatChanged: '旋转方向相反，但长度不变。若再对 Ax 施加 Aᵀ，恰好回到原点出发的 x（AᵀAx = x）。',
    conditionNote: '适用条件：仅对旋转矩阵（更一般地，正交矩阵）有 Aᵀ = A⁻¹；一般矩阵不能把转置当成逆变换！',
    A: [
      [COS60, -SIN60],
      [SIN60, COS60],
    ],
    aLatex: '\\begin{pmatrix} \\cos 60^\\circ & -\\sin 60^\\circ \\\\ \\sin 60^\\circ & \\cos 60^\\circ \\end{pmatrix}',
    atLatex: '\\begin{pmatrix} \\cos 60^\\circ & \\sin 60^\\circ \\\\ -\\sin 60^\\circ & \\cos 60^\\circ \\end{pmatrix}',
    x: [1.4, 0.4],
  },
  {
    id: 'shear',
    label: '水平剪切（反例：Aᵀ ≠ A⁻¹）',
    kind: 'same-x',
    observePrompt: '两幅图输入同一个向量 x = (1, 1)。对比 A（水平右剪）与 Aᵀ（竖直上剪）的结果，验证 Aᵀ 并不是撤销 A。',
    whatChanged: '左图把 x = (1, 1) 水平右推到 Ax = (2, 1)；右图把 x 竖直上推到 Aᵀx = (1, 2)。撤销水平剪切需要逆矩阵 A⁻¹ = (1 −1; 0 1)，而不是 Aᵀ！',
    conditionNote: '反例结论：对一般非正交矩阵，Aᵀ 与 A⁻¹ 并不相同，AᵀAx = (2, 3) ≠ (1, 1) = x。',
    A: [
      [1, 1],
      [0, 1],
    ],
    aLatex: '\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}',
    atLatex: '\\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\end{pmatrix}',
    x: [1, 1],
  },
  {
    id: 'duality',
    label: '学完 5.1 再看 · 内积恒等式',
    kind: 'inner-product',
    observePrompt: '这里取水平剪切 A 和两个不同向量 x = (1, 1)、y = (1, 0.5)。不要期待绿色箭头重合，请直接对比下方两边算出的内积数值。',
    whatChanged: '左图输出 Ax = (2, 1)，右图输出 Aᵀy = (1, 1.5)，两根绿色箭头方向与长度都不同；但左图 (Ax)·y 与右图 x·(Aᵀy) 算出的内积数值完全相等！',
    conditionNote: '若 A 有 m 行 n 列，x 有 n 个分量，y 有 m 个分量，两边就都能做内积，并且 (Ax)·y = x·(Aᵀy)。',
    A: [
      [1, 1],
      [0, 1],
    ],
    aLatex: '\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}',
    atLatex: '\\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\end{pmatrix}',
    x: [1, 1],
    y: [1, 0.5],
  },
];

const transpose2 = (M: Mat2): Mat2 => [
  [M[0][0], M[1][0]],
  [M[0][1], M[1][1]],
];

const apply2 = (M: Mat2, v: Vec2): Vec2 => [
  M[0][0] * v[0] + M[0][1] * v[1],
  M[1][0] * v[0] + M[1][1] * v[1],
];

const dot2 = (u: Vec2, v: Vec2): number => u[0] * v[0] + u[1] * v[1];

const fmt = (n: number): string => {
  const r = Math.round(n * 100) / 100;
  return Object.is(r, -0) ? '0' : String(r);
};

const MiniPlaneSVG: React.FC<{
  title: string;
  accent: string;
  M: Mat2;
  dashedVec: Vec2;
  dashedLabel: string;
  dashedColor?: string;
  solidVec: Vec2;
  solidLabel: string;
}> = ({
  title,
  accent,
  M,
  dashedVec,
  dashedLabel,
  dashedColor = '#94a3b8',
  solidVec,
  solidLabel,
}) => {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const scale = 38;
  const toSvg = (v: Vec2): [number, number] => [cx + v[0] * scale, cy - v[1] * scale];

  const iHat = apply2(M, [1, 0]);
  const jHat = apply2(M, [0, 1]);
  const sqPts = [
    toSvg([0, 0]),
    toSvg(iHat),
    toSvg([iHat[0] + jHat[0], iHat[1] + jHat[1]]),
    toSvg(jHat),
  ]
    .map(([px, py]) => `${px},${py}`)
    .join(' ');

  const [dX, dY] = toSvg(dashedVec);
  const [sX, sY] = toSvg(solidVec);
  const [iX, iY] = toSvg(iHat);
  const [jX, jY] = toSvg(jHat);

  return (
    <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3">
      <div className={`mb-2 text-center text-xs font-semibold ${accent}`}>{title}</div>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="mx-auto block w-full max-w-[220px] rounded-lg bg-[#080d18]"
        role="img"
        aria-label={title}
      >
        {[-2, -1, 0, 1, 2].map((g) => (
          <React.Fragment key={g}>
            <line
              x1={cx + g * scale}
              y1={0}
              x2={cx + g * scale}
              y2={size}
              stroke={g === 0 ? '#334155' : '#1e293b'}
              strokeWidth={g === 0 ? 1.2 : 0.7}
            />
            <line
              x1={0}
              y1={cy - g * scale}
              x2={size}
              y2={cy - g * scale}
              stroke={g === 0 ? '#334155' : '#1e293b'}
              strokeWidth={g === 0 ? 1.2 : 0.7}
            />
          </React.Fragment>
        ))}

        {/* Original unit square outline */}
        <rect
          x={cx}
          y={cy - scale}
          width={scale}
          height={scale}
          fill="none"
          stroke="#475569"
          strokeDasharray="3 3"
          strokeWidth={1}
        />

        {/* Transformed unit square */}
        <polygon
          points={sqPts}
          fill="#22d3ee"
          fillOpacity={0.14}
          stroke="#38bdf8"
          strokeOpacity={0.55}
          strokeWidth={1.2}
        />

        {/* Basis vectors i', j' */}
        <line x1={cx} y1={cy} x2={iX} y2={iY} stroke="#22d3ee" strokeWidth={2} />
        <line x1={cx} y1={cy} x2={jX} y2={jY} stroke="#fbbf24" strokeWidth={2} />

        {/* Dashed reference vector (x or y) */}
        <line
          x1={cx}
          y1={cy}
          x2={dX}
          y2={dY}
          stroke={dashedColor}
          strokeDasharray="4 2"
          strokeWidth={1.8}
        />
        <circle cx={dX} cy={dY} r={3} fill={dashedColor} />
        <text x={dX + 5} y={dY - 4} fill={dashedColor} fontSize="10" fontFamily="monospace">
          {dashedLabel}
        </text>

        {/* Solid output vector (Ax or Aᵀx / Aᵀy) */}
        <line x1={cx} y1={cy} x2={sX} y2={sY} stroke="#34d399" strokeWidth={2.5} />
        <circle cx={sX} cy={sY} r={3.5} fill="#34d399" />
        <text x={sX - 5} y={sY - 9} textAnchor="end" fill="#6ee7b7" fontSize="10" fontFamily="monospace">
          {solidLabel}
        </text>
      </svg>
    </div>
  );
};

const sourceRows = [[1, 2, 3], [4, 5, 6]];

export function TransposeTable() {
  const [placed, setPlaced] = useState(0);
  const [missed, setMissed] = useState(false);
  const done = placed === sourceRows.length;
  const rowNumber = placed + 1;

  function place(column: number) {
    setMissed(column !== placed);
    if (column === placed) setPlaced(placed + 1);
  }

  return (
    <section className="space-y-4 rounded-2xl border border-slate-700 bg-slate-900/60 p-4 text-sm leading-6">
      <p>横着读一行，竖着写成一列，数字的先后顺序照旧。A 有两行，每行三个数，所以 Aᵀ 有两列，每列三个数。</p>
      <div className="flex flex-wrap items-center justify-center gap-6 rounded-xl bg-slate-950/80 p-3 font-mono">
        <div className="space-y-2 text-center">
          <div className="text-slate-400">A · 2×3</div>
          {sourceRows.map((row, index) => (
            <div key={index} className={`flex rounded-lg ${index === placed ? 'bg-cyan-400/15 text-cyan-200 ring-1 ring-cyan-400' : 'text-slate-300'}`}>
              {row.map(number => <span key={number} className="w-9 py-1">{number}</span>)}
            </div>
          ))}
        </div>
        <div className="space-y-2 text-center">
          <div className="text-slate-400">Aᵀ · 3×2</div>
          <div className="flex gap-2">
            {sourceRows.map((row, column) => (
              <button key={column} type="button" aria-label={`转置矩阵第 ${column + 1} 列`}
                disabled={done} onClick={() => place(column)}
                className={`flex w-11 flex-col rounded-lg border py-1 enabled:hover:border-cyan-300 ${column < placed ? 'border-emerald-500/50 text-emerald-200' : 'border-dashed border-slate-500 text-slate-400'}`}>
                {row.map(number => <span key={number} className="w-full py-1">{column < placed ? number : '·'}</span>)}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-start justify-between gap-3">
        <p role="status" className={missed ? 'text-amber-200' : 'text-cyan-200'}>
          {done ? '放对了。原来第 1 行第 3 列的 3，现在位于第 3 行第 1 列。再转置一次，每个数都会回到原位。'
            : missed ? `行号变成列号。第 ${rowNumber} 行要放进第 ${rowNumber} 列，再试一次。`
            : `请点击 Aᵀ 中应该放入第 ${rowNumber} 行（${sourceRows[placed].join('，')}）的那一列。`}
        </p>
        <button type="button" className="shrink-0 text-xs text-slate-300" onClick={() => { setPlaced(0); setMissed(false); }}>重来</button>
      </div>
    </section>
  );
}

export const TransposeGeoLab: React.FC = () => {
  const [presetId, setPresetId] = useState<TransposePreset['id']>('symmetric');
  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const computed = useMemo(() => {
    const AT = transpose2(preset.A);
    const Ax = apply2(preset.A, preset.x);
    const ATx = apply2(AT, preset.x);
    const ATAx = apply2(AT, Ax);
    const y = preset.y ?? preset.x;
    const ATy = apply2(AT, y);
    const lhsDot = dot2(Ax, y);
    const rhsDot = dot2(preset.x, ATy);
    return { AT, Ax, ATx, ATAx, y, ATy, lhsDot, rhsDot };
  }, [preset]);

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
      {/* Preset tabs */}
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
              p.id === preset.id
                ? 'bg-cyan-400/20 text-cyan-100 ring-1 ring-cyan-400/50'
                : 'border border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Explicit observation task BEFORE looking at canvases */}
      <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-3.5 py-2.5 text-xs leading-6 text-amber-100">
        <strong>观察目标：</strong>
        {preset.observePrompt}
      </div>

      {/* Exact Matrices A and Aᵀ */}
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
        <MathBlock display math={`A = ${preset.aLatex}, \\qquad A^T = ${preset.atLatex}`} />
      </div>

      {/* Side-by-side diagrams */}
      {preset.kind === 'same-x' ? (
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <MiniPlaneSVG
            title={`左图：原变换 A 作用在 x = (${fmt(preset.x[0])}, ${fmt(preset.x[1])})`}
            accent="text-cyan-300"
            M={preset.A}
            dashedVec={preset.x}
            dashedLabel="x"
            solidVec={computed.Ax}
            solidLabel={`Ax (${fmt(computed.Ax[0])},${fmt(computed.Ax[1])})`}
          />
          <MiniPlaneSVG
            title={`右图：转置 Aᵀ 作用在同一个 x = (${fmt(preset.x[0])}, ${fmt(preset.x[1])})`}
            accent="text-violet-300"
            M={computed.AT}
            dashedVec={preset.x}
            dashedLabel="x"
            solidVec={computed.ATx}
            solidLabel={`Aᵀx (${fmt(computed.ATx[0])},${fmt(computed.ATx[1])})`}
          />
        </div>
      ) : (
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <MiniPlaneSVG
            title="左图：Ax（绿）与 y（紫虚线）做内积"
            accent="text-cyan-300"
            M={preset.A}
            dashedVec={computed.y}
            dashedLabel={`y (${fmt(computed.y[0])},${fmt(computed.y[1])})`}
            dashedColor="#c4b5fd"
            solidVec={computed.Ax}
            solidLabel={`Ax (${fmt(computed.Ax[0])},${fmt(computed.Ax[1])})`}
          />
          <MiniPlaneSVG
            title="右图：x（青虚线）与 Aᵀy（绿）做内积"
            accent="text-violet-300"
            M={computed.AT}
            dashedVec={preset.x}
            dashedLabel={`x (${fmt(preset.x[0])},${fmt(preset.x[1])})`}
            dashedColor="#67e8f9"
            solidVec={computed.ATy}
            solidLabel={`Aᵀy (${fmt(computed.ATy[0])},${fmt(computed.ATy[1])})`}
          />
        </div>
      )}

      {/* Matching numeric verification readout */}
      <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-3 text-xs leading-6 text-slate-300">
        {preset.kind === 'same-x' ? (
          <div className="space-y-1 font-mono text-[11px] text-slate-200">
            <div>
              Ax = ({fmt(computed.Ax[0])}, {fmt(computed.Ax[1])})ᵀ ，Aᵀx = ({fmt(computed.ATx[0])},{' '}
              {fmt(computed.ATx[1])})ᵀ
            </div>
            {(preset.id === 'rotate' || preset.id === 'shear') && (
              <div className={preset.id === 'rotate' ? 'text-emerald-300' : 'text-rose-300'}>
                再检验 Aᵀ(Ax) = ({fmt(computed.ATAx[0])}, {fmt(computed.ATAx[1])})ᵀ{' '}
                {preset.id === 'rotate'
                  ? '= x（精确还原，Aᵀ = A⁻¹）'
                  : `≠ (${fmt(preset.x[0])}, ${fmt(preset.x[1])})ᵀ = x（没有还原，Aᵀ ≠ A⁻¹）`}
              </div>
            )}
          </div>
        ) : (
          <MathBlock
            display
            math={`(A\\boldsymbol{x})\\cdot\\boldsymbol{y} = ${fmt(computed.Ax[0])}\\times ${fmt(computed.y[0])} + ${fmt(computed.Ax[1])}\\times ${fmt(computed.y[1])} = ${fmt(computed.lhsDot)} \\;=\\; ${fmt(preset.x[0])}\\times ${fmt(computed.ATy[0])} + ${fmt(preset.x[1])}\\times ${fmt(computed.ATy[1])} = \\boldsymbol{x}\\cdot(A^T\\boldsymbol{y})`}
          />
        )}
        <p className="text-slate-200">{preset.whatChanged}</p>
        <p className="text-cyan-200">{preset.conditionNote}</p>
      </div>
    </div>
  );
};
