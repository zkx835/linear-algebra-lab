import React, { useMemo, useState } from 'react';
import { MathBlock } from '@/components/math/MathBlock';
import { matFrom, matToLatex } from '@/math/matrix';
import { toRREF } from '@/math/rref';
import { qToString } from '@/math/rational';

/* -------------------------------------------------------------------------- */
/* 4.1 向量线性组合与张成拼图器                                                 */
/* -------------------------------------------------------------------------- */
export const VectorSpanLab: React.FC = () => {
  const [collinear, setCollinear] = useState(false);
  const [k1, setK1] = useState(1);
  const [k2, setK2] = useState(2);

  const a1 = [1, 1];
  const a2 = collinear ? [2, 2] : [1, -1];
  const target = [3, 1]; // = 2*(1,1) + 1*(1,-1) when non-collinear
  const cur = [k1 * a1[0] + k2 * a2[0], k1 * a1[1] + k2 * a2[1]];
  const hit = cur[0] === target[0] && cur[1] === target[1];

  const scale = 28;
  const cx = 160;
  const cy = 160;
  const toSvg = (x: number, y: number) => ({
    x: Math.min(305, Math.max(15, cx + x * scale)),
    y: Math.min(305, Math.max(15, cy - y * scale)),
  });

  const p1 = toSvg(k1 * a1[0], k1 * a1[1]);
  const pCur = toSvg(cur[0], cur[1]);
  const pTarget = toSvg(target[0], target[1]);

  return (
    <div className="grid min-w-0 gap-5 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5 lg:grid-cols-[320px_1fr]">
      <svg viewBox="0 0 320 320" className="w-full max-w-[320px] rounded-xl border border-slate-800 bg-slate-950">
        {[-4, -2, 0, 2, 4].map((g) => (
          <g key={g}>
            <line x1={cx + g * scale} y1={12} x2={cx + g * scale} y2={308} stroke={g === 0 ? '#475569' : '#1e293b'} />
            <line x1={12} y1={cy - g * scale} x2={308} y2={cy - g * scale} stroke={g === 0 ? '#475569' : '#1e293b'} />
          </g>
        ))}
        {/* k1*a1 */}
        <line x1={cx} y1={cy} x2={p1.x} y2={p1.y} stroke="#22d3ee" strokeWidth={2.2} strokeDasharray="4 3" />
        {/* k2*a2 from tip of k1*a1 */}
        <line x1={p1.x} y1={p1.y} x2={pCur.x} y2={pCur.y} stroke="#fbbf24" strokeWidth={2.2} strokeDasharray="4 3" />
        {/* Result vector */}
        <line x1={cx} y1={cy} x2={pCur.x} y2={pCur.y} stroke={hit ? '#34d399' : '#a78bfa'} strokeWidth={3} />
        <circle cx={pCur.x} cy={pCur.y} r={5} fill={hit ? '#34d399' : '#a78bfa'} />
        {/* Target point */}
        <circle cx={pTarget.x} cy={pTarget.y} r={6} fill="none" stroke="#f43f5e" strokeWidth={2} />
        <text x={Math.min(255, pTarget.x + 8)} y={Math.max(24, pTarget.y - 6)} fill="#fda4af" fontSize={11} fontFamily="monospace">
          b=(3,1)
        </text>
      </svg>

      <div className="min-w-0 space-y-4">
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            onClick={() => setCollinear(false)}
            className={`rounded-lg px-3 py-1.5 font-medium ${!collinear ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40' : 'border border-slate-700 text-slate-300'}`}
          >
            不共线：α₁=(1,1), α₂=(1,−1)
          </button>
          <button
            type="button"
            onClick={() => setCollinear(true)}
            className={`rounded-lg px-3 py-1.5 font-medium ${collinear ? 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-500/40' : 'border border-slate-700 text-slate-300'}`}
          >
            共线反例：α₁=(1,1), α₂=(2,2)
          </button>
        </div>

        <div className="grid max-w-md grid-cols-2 gap-3 text-xs">
          <label className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
            <div className="flex justify-between text-slate-400">
              <span>系数 k₁</span>
              <span className="font-mono text-cyan-300">{k1}</span>
            </div>
            <input type="range" min={-3} max={4} step={1} value={k1} onChange={(e) => setK1(Number(e.target.value))} className="w-full accent-cyan-400" />
          </label>
          <label className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
            <div className="flex justify-between text-slate-400">
              <span>系数 k₂</span>
              <span className="font-mono text-amber-300">{k2}</span>
            </div>
            <input type="range" min={-3} max={4} step={1} value={k2} onChange={(e) => setK2(Number(e.target.value))} className="w-full accent-amber-400" />
          </label>
        </div>

        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3">
          <MathBlock
            display
            math={`${k1}\\begin{pmatrix}${a1[0]}\\\\${a1[1]}\\end{pmatrix} + (${k2})\\begin{pmatrix}${a2[0]}\\\\${a2[1]}\\end{pmatrix} = \\begin{pmatrix}${cur[0]}\\\\${cur[1]}\\end{pmatrix}`}
          />
        </div>

        <p className={`rounded-xl border px-3.5 py-2.5 text-xs leading-6 ${hit ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200' : 'border-slate-800 bg-slate-950/60 text-slate-300'}`}>
          {collinear
            ? '无论怎么调 k₁、k₂，合成向量始终落在直线 y = x 上，永远够不到目标 b = (3, 1)：此时 b 不能由 α₁, α₂ 线性表示（R(A)=1 < R(A|b)=2）。'
            : hit
              ? '命中目标！b = 2α₁ + 1α₂，即线性方程组 (α₁, α₂)x = b 有解 (2, 1)ᵀ。'
              : '拖动 k₁、k₂ 尝试把紫色合向量送到红色圆圈 b = (3, 1) 处（提示：试试 k₁=2, k₂=1）。'}
        </p>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4.2 向量组线性相关性检测器                                                   */
/* -------------------------------------------------------------------------- */
export const LinearIndependenceLab: React.FC = () => {
  const [preset, setPreset] = useState<'indep2' | 'dep2' | 'moreThanDim' | 'indep3'>('indep2');

  const cases: Record<
    typeof preset,
    { label: string; cols: number[][]; note: string }
  > = {
    indep2: {
      label: '2 个 3 维不共线向量',
      cols: [
        [1, 0, 1],
        [0, 1, 1],
      ],
      note: '两向量不成比例，R(A) = 2 = 向量个数 m，谁也替代不了谁 ⟹ 线性无关。',
    },
    dep2: {
      label: '3 个共面向量（存在冗余）',
      cols: [
        [1, 0, 1],
        [0, 1, 1],
        [1, 1, 2],
      ],
      note: 'α₃ = α₁ + α₂，新加的 α₃ 落在前两向量张成的平面内，R(A) = 2 < 3 ⟹ 线性相关。',
    },
    moreThanDim: {
      label: '3 个 2 维向量（个数 > 维数）',
      cols: [
        [1, 0],
        [0, 1],
        [2, -1],
      ],
      note: '二维平面最多容纳 2 个线性无关向量，个数 3 > 维数 2 时必线性相关！',
    },
    indep3: {
      label: '3 个 3 维非共面向量',
      cols: [
        [1, 0, 0],
        [1, 1, 0],
        [1, 1, 1],
      ],
      note: '行列式 |A| = 1 ≠ 0，R(A) = 3 = m，线性无关。',
    },
  };

  const cur = cases[preset];
  const mat = useMemo(() => {
    const rows = cur.cols[0].length;
    const m = Array.from({ length: rows }, (_, r) => cur.cols.map((c) => c[r]));
    return matFrom(m);
  }, [cur]);
  const res = useMemo(() => toRREF(mat), [mat]);
  const mCount = cur.cols.length;
  const indep = res.rank === mCount;

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
      <div className="flex flex-wrap gap-2 text-xs">
        {(Object.keys(cases) as Array<keyof typeof cases>).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setPreset(k)}
            className={`rounded-lg px-3 py-1.5 font-medium ${preset === k ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40' : 'border border-slate-700 text-slate-300'}`}
          >
            {cases[k].label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3">
          <div className="text-[11px] text-slate-400">以向量为列拼成矩阵 A</div>
          <MathBlock display math={matToLatex(mat)} />
        </div>
        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3">
          <div className="text-[11px] text-cyan-300">行最简形（R(A) = {res.rank}，向量个数 m = {mCount}）</div>
          <MathBlock display math={matToLatex(res.result)} />
        </div>
      </div>

      <div className={`rounded-xl border px-3.5 py-2.5 text-xs leading-6 ${indep ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-100' : 'border-amber-500/35 bg-amber-500/10 text-amber-100'}`}>
        <strong>{indep ? '判定结果：线性无关' : '判定结果：线性相关（含冗余向量）'}</strong> — {cur.note}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4.3 行最简形保列线性关系透视器                                               */
/* -------------------------------------------------------------------------- */
export const RrefColumnRelationLab: React.FC = () => {
  const A = useMemo(
    () =>
      matFrom([
        [1, 2, 1, 3],
        [2, 4, 3, 7],
        [1, 2, 2, 4],
      ]),
    [],
  );
  const res = useMemo(() => toRREF(A), [A]);
  const [inspectCol, setInspectCol] = useState<1 | 3>(3);

  const c1 = qToString(res.result[0][inspectCol]);
  const c2 = qToString(res.result[1][inspectCol]);

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
      <p className="text-xs leading-6 text-slate-300">
        初等行变换后，主元列是第 1 列与第 3 列（极大无关组：α₁, α₃）。点击任意非主元列，直接从行最简形读出它用主元列线性表示的精确系数：
      </p>

      <div className="flex flex-wrap gap-2 text-xs">
        <button
          type="button"
          onClick={() => setInspectCol(1)}
          className={`rounded-lg px-3 py-1.5 font-medium ${inspectCol === 1 ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-500/40' : 'border border-slate-700 text-slate-300'}`}
        >
          查看第 2 列 α₂ 的表示
        </button>
        <button
          type="button"
          onClick={() => setInspectCol(3)}
          className={`rounded-lg px-3 py-1.5 font-medium ${inspectCol === 3 ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-500/40' : 'border border-slate-700 text-slate-300'}`}
        >
          查看第 4 列 α₄ 的表示
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3">
          <div className="text-[11px] text-slate-400">原矩阵 A = (α₁, α₂, α₃, α₄)</div>
          <MathBlock display math={matToLatex(A)} />
        </div>
        <div className="min-w-0 rounded-xl border border-cyan-500/30 bg-slate-950/75 p-3">
          <div className="text-[11px] text-cyan-300">行最简形 B（主元列：第 1、3 列）</div>
          <MathBlock display math={matToLatex(res.result)} />
        </div>
      </div>

      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs leading-6 text-emerald-100">
        从行最简形第 {inspectCol + 1} 列直接读出系数 ({c1}, {c2})ᵀ：
        <span className="ml-1 font-mono font-semibold text-white">
          α_{inspectCol + 1} = ({c1})α₁ + ({c2})α₃
        </span>
        。回代原矩阵 A 的列验证，完全成立！
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4.4 斜交基坐标系与基下坐标转换器                                             */
/* -------------------------------------------------------------------------- */
export const BasisCoordsLab: React.FC = () => {
  const [vx, setVx] = useState(3);
  const [vy, setVy] = useState(1);
  // 基 a1 = (1, 1), a2 = (1, -1) => x1 = (vx + vy)/2, x2 = (vx - vy)/2
  const x1Num = vx + vy;
  const x2Num = vx - vy;
  const fmtHalf = (n: number) => (n % 2 === 0 ? `${n / 2}` : `${n}/2`);

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
      <p className="text-xs leading-6 text-slate-300">
        同一个几何向量 v，在自然基 (e₁, e₂) 下的坐标是 ({vx}, {vy})ᵀ；换成新基 α₁=(1,1)ᵀ、α₂=(1,−1)ᵀ 后，向量本身没动，但坐标随之改变：
      </p>
      <div className="grid max-w-md grid-cols-2 gap-3 text-xs">
        <label className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
          <div className="flex justify-between text-slate-400">
            <span>自然坐标 v₁</span>
            <span className="font-mono text-white">{vx}</span>
          </div>
          <input type="range" min={-4} max={4} value={vx} onChange={(e) => setVx(Number(e.target.value))} className="w-full accent-cyan-400" />
        </label>
        <label className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
          <div className="flex justify-between text-slate-400">
            <span>自然坐标 v₂</span>
            <span className="font-mono text-white">{vy}</span>
          </div>
          <input type="range" min={-4} max={4} value={vy} onChange={(e) => setVy(Number(e.target.value))} className="w-full accent-amber-400" />
        </label>
      </div>

      <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5">
        <MathBlock
          display
          math={`v = \\begin{pmatrix}${vx}\\\\${vy}\\end{pmatrix} = \\left(${fmtHalf(x1Num)}\\right)\\begin{pmatrix}1\\\\1\\end{pmatrix} + \\left(${fmtHalf(x2Num)}\\right)\\begin{pmatrix}1\\\\-1\\end{pmatrix} \\implies \\text{在基 }(\\alpha_1,\\alpha_2)\\text{ 下的坐标为 }\\begin{pmatrix}${fmtHalf(x1Num)}\\\\${fmtHalf(x2Num)}\\end{pmatrix}`}
        />
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4.5 齐次解空间 vs 非齐次仿射平移演示仪                                       */
/* -------------------------------------------------------------------------- */
export const SolutionAffineLab: React.FC = () => {
  const [c, setC] = useState(1);
  // 方程：x1 - 2x2 = 0 (齐次解空间：c*(2,1)) vs x1 - 2x2 = 2 (特解 (2,0) + c*(2,1))
  const homPt = [2 * c, c];
  const nonHomPt = [2 + 2 * c, c];

  const scale = 24;
  const cx = 155;
  const cy = 155;
  const toSvg = (x: number, y: number) => ({
    x: Math.min(295, Math.max(15, cx + x * scale)),
    y: Math.min(295, Math.max(15, cy - y * scale)),
  });

  const h1 = toSvg(-6, -3);
  const h2 = toSvg(6, 3);
  const n1 = toSvg(-4, -3);
  const n2 = toSvg(6, 2);
  const pH = toSvg(homPt[0], homPt[1]);
  const pN = toSvg(nonHomPt[0], nonHomPt[1]);
  const pStar = toSvg(2, 0);

  return (
    <div className="grid min-w-0 gap-5 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5 lg:grid-cols-[310px_1fr]">
      <svg viewBox="0 0 310 310" className="w-full max-w-[310px] rounded-xl border border-slate-800 bg-slate-950">
        {[-4, -2, 0, 2, 4].map((g) => (
          <g key={g}>
            <line x1={cx + g * scale} y1={12} x2={cx + g * scale} y2={298} stroke={g === 0 ? '#475569' : '#1e293b'} />
            <line x1={12} y1={cy - g * scale} x2={298} y2={cy - g * scale} stroke={g === 0 ? '#475569' : '#1e293b'} />
          </g>
        ))}
        {/* Homogeneous line through origin */}
        <line x1={h1.x} y1={h1.y} x2={h2.x} y2={h2.y} stroke="#22d3ee" strokeWidth={2.2} />
        {/* Non-homogeneous parallel shifted line */}
        <line x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y} stroke="#fbbf24" strokeWidth={2.2} />
        {/* Shift arrow eta* */}
        <line x1={cx} y1={cy} x2={pStar.x} y2={pStar.y} stroke="#f43f5e" strokeWidth={2} strokeDasharray="3 2" />
        <circle cx={pH.x} cy={pH.y} r={5} fill="#22d3ee" />
        <circle cx={pN.x} cy={pN.y} r={5} fill="#fbbf24" />
      </svg>

      <div className="min-w-0 space-y-4">
        <label className="block max-w-sm rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
          <div className="flex justify-between text-slate-300">
            <span>自由常数 c（沿基础解系 ξ=(2,1)ᵀ 滑动）</span>
            <span className="font-mono text-cyan-300">{c}</span>
          </div>
          <input type="range" min={-2} max={2} step={1} value={c} onChange={(e) => setC(Number(e.target.value))} className="mt-1.5 w-full accent-cyan-400" />
        </label>

        <div className="min-w-0 space-y-2 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 text-xs leading-6">
          <div className="text-cyan-300">
            青色直线（齐次 x₁ − 2x₂ = 0）：过原点，当前点 = ({homPt[0]}, {homPt[1]})ᵀ，对加法和数乘封闭。
          </div>
          <div className="text-amber-300">
            琥珀直线（非齐次 x₁ − 2x₂ = 2）：把青色直线整体平移特解 η* = (2, 0)ᵀ，当前点 = ({nonHomPt[0]}, {nonHomPt[1]})ᵀ。
          </div>
          <div className="text-slate-400">
            因为不过原点，两个非齐次解相加会变成 Ax = 2b，所以不是子空间；但两非齐次解相减一定落回青色齐次直线上！
          </div>
        </div>
      </div>
    </div>
  );
};
