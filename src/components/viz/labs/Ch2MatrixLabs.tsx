import React, { useMemo, useState } from 'react';
import { MathBlock } from '@/components/math/MathBlock';
import { Matrix2DTransformLab } from '@/components/viz/Matrix2DTransformLab';
import { matDet, matFrom, matInverse, matToLatex } from '@/math/matrix';
import { isZero, qToString } from '@/math/rational';

/* -------------------------------------------------------------------------- */
/* 2.1 单矩阵 2D 线性变换网格器（复用现有成熟变换组件）                           */
/* -------------------------------------------------------------------------- */
export const Matrix2DSingleLab: React.FC = () => <Matrix2DTransformLab mode="single" />;

/* -------------------------------------------------------------------------- */
/* 2.3 逆矩阵：变换回退与奇异坍缩演示仪                                         */
/* -------------------------------------------------------------------------- */
export const InverseCollapseLab: React.FC = () => {
  const [preset, setPreset] = useState<'invertible' | 'shear' | 'singular'>('invertible');
  const [stage, setStage] = useState<'orig' | 'applied' | 'reverted'>('orig');

  const mats: Record<typeof preset, { label: string; m: number[][] }> = {
    invertible: { label: '可逆拉伸+剪切', m: [[2, 1], [1, 2]] },
    shear: { label: '水平剪切（|A|=1）', m: [[1, 1], [0, 1]] },
    singular: { label: '奇异坍缩（|A|=0）', m: [[1, 2], [2, 4]] },
  };

  const A = mats[preset].m;
  const qA = useMemo(() => matFrom(A), [A]);
  const dA = useMemo(() => matDet(qA), [qA]);
  const qInv = useMemo(() => (isZero(dA) ? null : matInverse(qA)), [qA, dA]);

  const pts = [
    { x: 1, y: 0, color: '#22d3ee', name: 'e₁' },
    { x: 0, y: 1, color: '#fbbf24', name: 'e₂' },
    { x: 1, y: 1, color: '#a78bfa', name: 'p' },
  ];

  const mapped = pts.map((p) => {
    if (stage === 'orig' || (stage === 'reverted' && qInv)) return p;
    return {
      ...p,
      x: A[0][0] * p.x + A[0][1] * p.y,
      y: A[1][0] * p.x + A[1][1] * p.y,
    };
  });

  const maxC = Math.max(4, ...mapped.flatMap((p) => [Math.abs(p.x) + 1, Math.abs(p.y) + 1]));
  const scale = 120 / maxC;
  const cx = 155;
  const cy = 155;
  const toSvg = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

  return (
    <div className="grid min-w-0 gap-5 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5 lg:grid-cols-[320px_1fr]">
      <svg viewBox="0 0 310 310" className="w-full max-w-[320px] rounded-xl border border-slate-800 bg-slate-950">
        {[-4, -2, 0, 2, 4].map((g) => (
          <g key={g}>
            <line x1={cx + g * scale} y1={15} x2={cx + g * scale} y2={295} stroke={g === 0 ? '#475569' : '#1e293b'} />
            <line x1={15} y1={cy - g * scale} x2={295} y2={cy - g * scale} stroke={g === 0 ? '#475569' : '#1e293b'} />
          </g>
        ))}
        <polygon
          points={`${cx},${cy} ${toSvg(mapped[0].x, mapped[0].y).x},${toSvg(mapped[0].x, mapped[0].y).y} ${toSvg(mapped[2].x, mapped[2].y).x},${toSvg(mapped[2].x, mapped[2].y).y} ${toSvg(mapped[1].x, mapped[1].y).x},${toSvg(mapped[1].x, mapped[1].y).y}`}
          fill={qInv ? 'rgba(34,211,238,0.18)' : 'rgba(244,63,94,0.22)'}
          stroke={qInv ? '#22d3ee' : '#fb7185'}
          strokeWidth={1.5}
        />
        {mapped.map((p) => {
          const t = toSvg(p.x, p.y);
          return (
            <g key={p.name}>
              <line x1={cx} y1={cy} x2={t.x} y2={t.y} stroke={p.color} strokeWidth={2.4} />
              <circle cx={t.x} cy={t.y} r={4} fill={p.color} />
            </g>
          );
        })}
      </svg>

      <div className="min-w-0 space-y-4">
        <div className="flex flex-wrap gap-2 text-xs">
          {(Object.keys(mats) as Array<keyof typeof mats>).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setPreset(k);
                setStage('applied');
              }}
              className={`rounded-lg px-3 py-1.5 font-medium ${
                preset === k
                  ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40'
                  : 'border border-slate-700 text-slate-300'
              }`}
            >
              {mats[k].label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            onClick={() => setStage('orig')}
            className={`rounded-lg px-3 py-1.5 ${stage === 'orig' ? 'bg-slate-700 text-white' : 'border border-slate-700 text-slate-400'}`}
          >
            1. 原始网格
          </button>
          <button
            type="button"
            onClick={() => setStage('applied')}
            className={`rounded-lg px-3 py-1.5 ${stage === 'applied' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'border border-slate-700 text-slate-300'}`}
          >
            2. 施加变换 A
          </button>
          <button
            type="button"
            disabled={!qInv}
            onClick={() => setStage('reverted')}
            className={`rounded-lg px-3 py-1.5 ${
              stage === 'reverted'
                ? 'bg-emerald-400 text-slate-950 font-semibold'
                : 'border border-slate-700 text-emerald-300 disabled:cursor-not-allowed disabled:opacity-35'
            }`}
          >
            3. 施加 A⁻¹ 送回原位
          </button>
        </div>

        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5">
          <MathBlock
            display
            math={
              qInv
                ? `A = ${matToLatex(qA)},\\; |A| = ${qToString(dA)} \\neq 0 \\implies A^{-1} = ${matToLatex(qInv)}`
                : `A = ${matToLatex(qA)},\\; |A| = 0 \\implies A\\text{ 不可逆（压成一条直线，无法复原）}`
            }
          />
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2.4 克拉默法则面积比值图解                                                   */
/* -------------------------------------------------------------------------- */
export const CramerAreaLab: React.FC = () => {
  const [b1, setB1] = useState(5);
  const [b2, setB2] = useState(4);
  // 2x1 + 1x2 = b1, 1x1 + 2x2 = b2 => D = 3
  const D = 2 * 2 - 1 * 1;
  const D1 = b1 * 2 - 1 * b2;
  const D2 = 2 * b2 - b1 * 1;

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
      <p className="text-xs leading-6 text-slate-300">
        调节右端常数列 b = (b₁, b₂)ᵀ，观察替换第 1 列 / 第 2 列后行列式 D₁、D₂ 与解 (x₁, x₂) 的精确分数比值：
      </p>
      <div className="grid max-w-md grid-cols-2 gap-3 text-xs">
        <label className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
          <div className="flex justify-between text-slate-400">
            <span>b₁</span>
            <span className="font-mono text-white">{b1}</span>
          </div>
          <input type="range" min={-6} max={6} value={b1} onChange={(e) => setB1(Number(e.target.value))} className="w-full accent-cyan-400" />
        </label>
        <label className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
          <div className="flex justify-between text-slate-400">
            <span>b₂</span>
            <span className="font-mono text-white">{b2}</span>
          </div>
          <input type="range" min={-6} max={6} value={b2} onChange={(e) => setB2(Number(e.target.value))} className="w-full accent-amber-400" />
        </label>
      </div>

      <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5">
        <MathBlock
          display
          math={`D = \\begin{vmatrix} 2 & 1 \\\\ 1 & 2 \\end{vmatrix} = ${D},\\quad D_1 = \\begin{vmatrix} ${b1} & 1 \\\\ ${b2} & 2 \\end{vmatrix} = ${D1},\\quad D_2 = \\begin{vmatrix} 2 & ${b1} \\\\ 1 & ${b2} \\end{vmatrix} = ${D2}`}
        />
        <MathBlock
          display
          math={`x_1 = \\frac{D_1}{D} = \\frac{${D1}}{${D}},\\qquad x_2 = \\frac{D_2}{D} = \\frac{${D2}}{${D}}`}
        />
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2.5 分块对角矩阵交互板                                                      */
/* -------------------------------------------------------------------------- */
export const BlockMatrixLab: React.FC = () => {
  const [mode, setMode] = useState<'inv' | 'det' | 'pow'>('inv');
  const [power, setPower] = useState(3);

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
      <div className="flex flex-wrap gap-2 text-xs">
        {(
          [
            ['inv', '分块对角求逆'],
            ['det', '分块对角行列式'],
            ['pow', '分块对角高次幂'],
          ] as const
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-lg px-3 py-1.5 font-medium ${
              mode === m ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40' : 'border border-slate-700 text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === 'pow' && (
        <label className="flex max-w-xs items-center gap-3 text-xs text-slate-300">
          <span>幂次 k = {power}</span>
          <input type="range" min={1} max={5} value={power} onChange={(e) => setPower(Number(e.target.value))} className="flex-1 accent-cyan-400" />
        </label>
      )}

      <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5">
        <MathBlock
          display
          math={`A = \\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix} = \\begin{pmatrix} A_1 & O \\\\ O & A_2 \\end{pmatrix},\\quad A_1 = (2),\\; A_2 = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}`}
        />
        {mode === 'inv' && (
          <MathBlock
            display
            math={`A^{-1} = \\begin{pmatrix} A_1^{-1} & O \\\\ O & A_2^{-1} \\end{pmatrix} = \\begin{pmatrix} \\frac{1}{2} & 0 & 0 \\\\ 0 & 1 & -1 \\\\ 0 & 0 & 1 \\end{pmatrix}`}
          />
        )}
        {mode === 'det' && (
          <MathBlock display math={`|A| = |A_1|\\cdot |A_2| = 2 \\times 1 = 2`} />
        )}
        {mode === 'pow' && (
          <MathBlock
            display
            math={`A^{${power}} = \\begin{pmatrix} A_1^{${power}} & O \\\\ O & A_2^{${power}} \\end{pmatrix} = \\begin{pmatrix} ${2 ** power} & 0 & 0 \\\\ 0 & 1 & ${power} \\\\ 0 & 0 & 1 \\end{pmatrix}`}
          />
        )}
      </div>
    </div>
  );
};
