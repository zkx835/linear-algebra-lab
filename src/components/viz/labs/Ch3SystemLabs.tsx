import React, { useMemo, useState } from 'react';
import { MathBlock } from '@/components/math/MathBlock';
import { matFrom, matMul, matToLatex } from '@/math/matrix';
import { toRREF } from '@/math/rref';

/* -------------------------------------------------------------------------- */
/* 3.1 初等矩阵“左行右列”联动器                                                 */
/* -------------------------------------------------------------------------- */
export const ElementaryLeftRightLab: React.FC = () => {
  const [side, setSide] = useState<'left' | 'right'>('left');
  const [op, setOp] = useState<'swap' | 'scale' | 'add'>('add');

  const A = useMemo(
    () =>
      matFrom([
        [1, 2, 0],
        [3, 1, 2],
        [0, 1, 1],
      ]),
    [],
  );

  const E = useMemo(() => {
    if (op === 'swap') {
      return matFrom([
        [0, 1, 0],
        [1, 0, 0],
        [0, 0, 1],
      ]);
    }
    if (op === 'scale') {
      return matFrom([
        [1, 0, 0],
        [0, 2, 0],
        [0, 0, 1],
      ]);
    }
    return matFrom([
      [1, 0, 0],
      [-3, 1, 0],
      [0, 0, 1],
    ]);
  }, [op]);

  const prod = useMemo(() => (side === 'left' ? matMul(E, A) : matMul(A, E)), [side, E, A]);

  const explain: Record<'left' | 'right', Record<typeof op, string>> = {
    left: {
      swap: '左乘 E(1,2)：把 A 的第 1 行与第 2 行互换。',
      scale: '左乘 E(2(2))：把 A 的第 2 行整体乘以 2。',
      add: '左乘 E(2,1(-3))：把 A 的第 1 行的 −3 倍加到第 2 行（r₂ − 3r₁），正好消去第 2 行第 1 列的 3！',
    },
    right: {
      swap: '右乘 E(1,2)：把 A 的第 1 列与第 2 列互换。',
      scale: '右乘 E(2(2))：把 A 的第 2 列整体乘以 2。',
      add: '右乘 E(2,1(-3))：注意倍加方向！右乘时把第 2 列的 −3 倍加到第 1 列（c₁ − 3c₂）。',
    },
  };

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
      <div className="flex flex-wrap gap-2 text-xs">
        <button
          type="button"
          onClick={() => setSide('left')}
          className={`rounded-lg px-3 py-1.5 font-medium ${side === 'left' ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40' : 'border border-slate-700 text-slate-300'}`}
        >
          左乘 PA（行变换）
        </button>
        <button
          type="button"
          onClick={() => setSide('right')}
          className={`rounded-lg px-3 py-1.5 font-medium ${side === 'right' ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-500/40' : 'border border-slate-700 text-slate-300'}`}
        >
          右乘 AQ（列变换）
        </button>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        {(
          [
            ['add', '倍加初等阵'],
            ['swap', '互换初等阵'],
            ['scale', '数乘初等阵'],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setOp(k)}
            className={`rounded-lg px-3 py-1.5 ${op === k ? 'bg-slate-700 text-white' : 'border border-slate-700 text-slate-400'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5">
        <MathBlock
          display
          math={
            side === 'left'
              ? `${matToLatex(E)} ${matToLatex(A)} = ${matToLatex(prod)}`
              : `${matToLatex(A)} ${matToLatex(E)} = ${matToLatex(prod)}`
          }
        />
      </div>

      <p className="rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-2.5 text-xs leading-6 text-slate-200">
        {explain[side][op]}
      </p>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3.3 含参线性方程组相变模拟器                                                 */
/* -------------------------------------------------------------------------- */
export const SystemParamPhaseLab: React.FC = () => {
  const [lam, setLam] = useState(1);

  // 方程组：
  // x1 + x2 + x3 = 1
  // x1 + λx2 + x3 = λ
  // x1 + x2 + λx3 = λ^2
  // 系数行列式 |A| = (λ - 1)^2, 临界点 λ = 1 (无穷多解) 与修改右边观察无解
  const [b3Offset, setB3Offset] = useState(0);

  const aug = useMemo(
    () =>
      matFrom([
        [1, 1, 1, 1],
        [1, lam, 1, lam],
        [1, 1, lam, lam * lam + b3Offset],
      ]),
    [lam, b3Offset],
  );
  const coef = useMemo(() => aug.map((row) => row.slice(0, 3)), [aug]);
  const rA = useMemo(() => toRREF(coef).rank, [coef]);
  const rAug = useMemo(() => toRREF(aug).rank, [aug]);
  const augRref = useMemo(() => toRREF(aug).result, [aug]);

  const status =
    rA < rAug
      ? { label: '无解', cls: 'text-rose-300 bg-rose-500/15 border-rose-500/30', desc: 'R(A) < R(A|b)，阶梯形出现矛盾行 0 = 非零常数。' }
      : rA === 3
        ? { label: '唯一解', cls: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30', desc: 'R(A) = R(A|b) = n = 3，没有自由变量，解唯一确定。' }
        : { label: '无穷多解', cls: 'text-cyan-300 bg-cyan-500/15 border-cyan-500/30', desc: `R(A) = R(A|b) = ${rA} < 3，存在 ${3 - rA} 个自由变量。` };

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-4 text-xs">
        <label className="flex items-center gap-2 text-slate-300">
          <span>参数 λ = <strong className="font-mono text-cyan-300">{lam}</strong></span>
          <input type="range" min={-2} max={3} step={1} value={lam} onChange={(e) => setLam(Number(e.target.value))} className="w-32 accent-cyan-400" />
        </label>
        <label className="flex items-center gap-2 text-slate-300">
          <span>右端扰动 δ = <strong className="font-mono text-amber-300">{b3Offset}</strong></span>
          <input type="range" min={0} max={2} step={1} value={b3Offset} onChange={(e) => setB3Offset(Number(e.target.value))} className="w-24 accent-amber-400" />
        </label>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => { setLam(1); setB3Offset(0); }} className="rounded-lg border border-slate-700 px-2.5 py-1 text-slate-300 hover:border-cyan-400">
            λ=1, δ=0（无穷多解）
          </button>
          <button type="button" onClick={() => { setLam(1); setB3Offset(1); }} className="rounded-lg border border-slate-700 px-2.5 py-1 text-slate-300 hover:border-rose-400">
            λ=1, δ=1（无解）
          </button>
          <button type="button" onClick={() => { setLam(2); setB3Offset(0); }} className="rounded-lg border border-slate-700 px-2.5 py-1 text-slate-300 hover:border-emerald-400">
            λ=2（唯一解）
          </button>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3">
          <div className="text-[11px] text-slate-400">增广矩阵 (A | b)</div>
          <MathBlock display math={matToLatex(aug, { partitionCol: 3 })} />
        </div>
        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3">
          <div className="text-[11px] text-cyan-300">行最简形</div>
          <MathBlock display math={matToLatex(augRref, { partitionCol: 3 })} />
        </div>
      </div>

      <div className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${status.cls}`}>
        <span className="font-mono font-semibold">
          R(A) = {rA}，R(A | b) = {rAug}，未知数 n = 3 ⟹ {status.label}
        </span>
        <span className="text-slate-200">{status.desc}</span>
      </div>
    </div>
  );
};
