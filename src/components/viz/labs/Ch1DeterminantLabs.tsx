import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MathBlock } from '@/components/math/MathBlock';
import { matDet, matFrom, matMinorMatrix } from '@/math/matrix';
import { qNeg, qToString } from '@/math/rational';

/* -------------------------------------------------------------------------- */
/* 1.1 二阶行列式有向面积缩放器                                                 */
/* -------------------------------------------------------------------------- */
export const DetAreaLab: React.FC = () => {
  const [a, setA] = useState(2);
  const [b, setB] = useState(1);
  const [c, setC] = useState(1);
  const [d, setD] = useState(2);

  const detVal = a * d - b * c;
  // 自适应画布坐标范围，确保任意取值都不裁切
  const maxCoord = Math.max(4, Math.abs(a) + Math.abs(b) + 1.2, Math.abs(c) + Math.abs(d) + 1.2);
  const scale = 135 / maxCoord;
  const cx = 175;
  const cy = 175;
  const toSvg = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

  const O = toSvg(0, 0);
  const V1 = toSvg(a, c);
  const V2 = toSvg(b, d);
  const Vsum = toSvg(a + b, c + d);

  const fill =
    detVal > 0
      ? 'rgba(34,211,238,0.22)'
      : detVal < 0
        ? 'rgba(244,63,94,0.24)'
        : 'rgba(148,163,184,0.18)';
  const stroke = detVal > 0 ? '#22d3ee' : detVal < 0 ? '#fb7185' : '#94a3b8';

  const presets = [
    { label: '正向平行四边形', vals: [2, 1, 1, 2] },
    { label: '交换两列（反号）', vals: [1, 2, 2, 1] },
    { label: '两列共线（面积=0）', vals: [2, 4, 1, 2] },
    { label: '90° 旋转（面积=1）', vals: [0, -1, 1, 0] },
  ];

  return (
    <div className="grid min-w-0 gap-5 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="min-w-0 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setA(p.vals[0]);
                setB(p.vals[1]);
                setC(p.vals[2]);
                setD(p.vals[3]);
              }}
              className="rounded-lg border border-slate-700 bg-slate-950/70 px-2.5 py-1 text-xs text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200"
            >
              {p.label}
            </button>
          ))}
        </div>

        <svg viewBox="0 0 350 350" className="w-full max-w-[380px] rounded-xl border border-slate-800 bg-slate-950">
          {/* Grid */}
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((g) => {
            const px = cx + g * scale;
            const py = cy - g * scale;
            return (
              <g key={g}>
                <line x1={px} y1={15} x2={px} y2={335} stroke={g === 0 ? '#475569' : '#1e293b'} strokeWidth={g === 0 ? 1.4 : 0.8} />
                <line x1={15} y1={py} x2={335} y2={py} stroke={g === 0 ? '#475569' : '#1e293b'} strokeWidth={g === 0 ? 1.4 : 0.8} />
              </g>
            );
          })}
          {/* Parallelogram */}
          <polygon
            points={`${O.x},${O.y} ${V1.x},${V1.y} ${Vsum.x},${Vsum.y} ${V2.x},${V2.y}`}
            fill={fill}
            stroke={stroke}
            strokeWidth={1.5}
          />
          {/* Column 1 */}
          <line x1={O.x} y1={O.y} x2={V1.x} y2={V1.y} stroke="#22d3ee" strokeWidth={2.5} />
          <circle cx={V1.x} cy={V1.y} r={4} fill="#22d3ee" />
          <text x={Math.min(310, Math.max(25, V1.x + 8))} y={Math.min(330, Math.max(25, V1.y - 6))} fill="#67e8f9" fontSize={11} fontFamily="monospace">
            c₁=({a},{c})
          </text>
          {/* Column 2 */}
          <line x1={O.x} y1={O.y} x2={V2.x} y2={V2.y} stroke="#fbbf24" strokeWidth={2.5} />
          <circle cx={V2.x} cy={V2.y} r={4} fill="#fbbf24" />
          <text x={Math.min(310, Math.max(25, V2.x + 8))} y={Math.min(330, Math.max(25, V2.y + 14))} fill="#fde68a" fontSize={11} fontFamily="monospace">
            c₂=({b},{d})
          </text>
        </svg>
      </div>

      <div className="min-w-0 space-y-4">
        <div className="grid grid-cols-2 gap-3 text-xs">
          {[
            { label: 'a₁₁ (c₁ 横坐标)', val: a, set: setA },
            { label: 'a₁₂ (c₂ 横坐标)', val: b, set: setB },
            { label: 'a₂₁ (c₁ 纵坐标)', val: c, set: setC },
            { label: 'a₂₂ (c₂ 纵坐标)', val: d, set: setD },
          ].map((item) => (
            <label key={item.label} className="space-y-1 rounded-xl border border-slate-800 bg-slate-950/60 p-2.5">
              <div className="flex justify-between text-slate-400">
                <span>{item.label}</span>
                <span className="font-mono text-white">{item.val}</span>
              </div>
              <input
                type="range"
                min={-4}
                max={4}
                step={1}
                value={item.val}
                onChange={(e) => item.set(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </label>
          ))}
        </div>

        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5">
          <MathBlock
            display
            math={`D = \\begin{vmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{vmatrix} = (${a})(${d}) - (${b})(${c}) = ${detVal}`}
          />
          <p className="mt-2 text-xs leading-6 text-slate-300">
            {detVal > 0
              ? `有向面积为 +${detVal}：从第一列 c₁ 逆时针转到第二列 c₂，平面定向保持不变。`
              : detVal < 0
                ? `有向面积为 ${detVal}：第一列与第二列的相对顺逆时针翻转了，平面被“翻面”。`
                : '有向面积为 0：两列向量共线，平行四边形被压扁成一条直线。'}
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 1.2 全排列逆序数与对换交互器                                                 */
/* -------------------------------------------------------------------------- */
export const PermutationLab: React.FC = () => {
  const [perm, setPerm] = useState<number[]>([3, 2, 5, 1, 4]);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [swapCount, setSwapCount] = useState(0);

  const inversions = useMemo(() => {
    const pairs: Array<[number, number]> = [];
    for (let i = 0; i < perm.length; i++) {
      for (let j = i + 1; j < perm.length; j++) {
        if (perm[i] > perm[j]) pairs.push([perm[i], perm[j]]);
      }
    }
    return pairs;
  }, [perm]);

  const handleClick = (idx: number) => {
    if (selectedIdx === null) {
      setSelectedIdx(idx);
      return;
    }
    if (selectedIdx === idx) {
      setSelectedIdx(null);
      return;
    }
    const next = [...perm];
    [next[selectedIdx], next[idx]] = [next[idx], next[selectedIdx]];
    setPerm(next);
    setSelectedIdx(null);
    setSwapCount((c) => c + 1);
  };

  const isOdd = inversions.length % 2 === 1;

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <span>依次点击任意两个数字完成一次“对换”，观察逆序数奇偶性的变化：</span>
        <button
          type="button"
          onClick={() => {
            setPerm([3, 2, 5, 1, 4]);
            setSelectedIdx(null);
            setSwapCount(0);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-slate-300 hover:border-cyan-400/50"
        >
          <RotateCcw className="h-3 w-3" /> 重置为 3 2 5 1 4
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 py-2">
        {perm.map((num, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <button
              key={`${idx}-${num}`}
              type="button"
              onClick={() => handleClick(idx)}
              className={`flex h-14 w-14 flex-col items-center justify-center rounded-2xl border font-mono text-xl font-bold transition ${
                isSelected
                  ? 'border-amber-400 bg-amber-500/20 text-amber-200 ring-2 ring-amber-400/40'
                  : 'border-slate-700 bg-slate-950 text-white hover:border-cyan-400/60'
              }`}
            >
              <span>{num}</span>
              <span className="text-[10px] font-normal text-slate-500">位{idx + 1}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-center">
          <div className="text-[11px] text-slate-400">逆序数 τ</div>
          <div className="mt-1 font-mono text-2xl font-bold text-cyan-300">{inversions.length}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-center">
          <div className="text-[11px] text-slate-400">奇偶性与符号</div>
          <div className={`mt-1 text-sm font-bold ${isOdd ? 'text-rose-300' : 'text-emerald-300'}`}>
            {isOdd ? '奇排列（−1）' : '偶排列（+1）'}
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-center">
          <div className="text-[11px] text-slate-400">已执行对换次数</div>
          <div className="mt-1 font-mono text-2xl font-bold text-amber-300">{swapCount}</div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-300">
        <span className="font-semibold text-slate-200">全部逆序对（前大后小）：</span>
        {inversions.length === 0 ? (
          <span className="text-emerald-300">无（标准自然排列 1 2 3 4 5）</span>
        ) : (
          <span className="font-mono text-cyan-200">
            {inversions.map(([x, y]) => `(${x},${y})`).join('、')}
          </span>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 1.3 n 阶行列式棋盘选子模拟器                                                 */
/* -------------------------------------------------------------------------- */
const PERMS_3: number[][] = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
];

function invCount(arr: number[]): number {
  let c = 0;
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] > arr[j]) c++;
    }
  }
  return c;
}

const sarrusRows = [[1, 2, 3], [0, 4, 5], [2, 1, 3]];
const diagonals = [0, 1, 2, 2, 3, 4].map((start, index) => {
  const direction = index < 3 ? 1 : -1;
  const columns = sarrusRows.map((_, row) => start + row * direction);
  const factors = sarrusRows.map((row, index) => row[columns[index] % 3]);
  return { columns, factors, product: factors.reduce((product, value) => product * value, 1) };
});

export function SarrusLab() {
  const [selected, setSelected] = useState(0);
  const diagonal = diagonals[selected];
  const positive = selected < 3;
  const sum = (start: number) => diagonals.slice(start, start + 3).reduce((total, line) => total + line.product, 0);
  return (
    <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="mx-auto grid max-w-xs grid-cols-5 gap-1 rounded-xl bg-slate-950 p-2 font-mono">
        {sarrusRows.map((row, rowIndex) => [...row, ...row.slice(0, 2)].map((number, column) => {
          const active = diagonal.columns[rowIndex] === column;
          const tone = positive ? 'bg-cyan-300 text-slate-950' : 'bg-amber-300 text-slate-950';
          return (
            <span key={rowIndex * 5 + column}
              className={`grid h-11 place-items-center rounded-md ${column === 3 ? 'border-l-2 border-dashed border-slate-500' : ''} ${active ? tone : column > 2 ? 'text-slate-400' : 'text-white'}`}>
              {number}
            </span>
          );
        }))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {diagonals.map((line, index) => (
          <button key={index} type="button" aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className={`rounded-lg border border-slate-700 px-1 py-3 text-sm aria-pressed:border-current ${index < 3 ? 'text-cyan-200' : 'text-amber-200'}`}>
            {index < 3 ? '↘ 加' : '↙ 减'} {line.product}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="text-center text-sm text-slate-200">
        从上往下读，{diagonal.factors.join(' × ')} = {diagonal.product}。这一项要{positive ? '加上' : '减去'}。
      </p>
      <div className="rounded-xl bg-slate-950/70 p-3 text-center text-sm leading-7">
        <p className="text-cyan-200">↘ {diagonals.slice(0, 3).map(line => line.product).join(' + ')} = {sum(0)}</p>
        <p className="text-amber-200">↙ {diagonals.slice(3).map(line => line.product).join(' + ')} = {sum(3)}</p>
        <p className="text-white">行列式 = {sum(0)} − {sum(3)} = {sum(0) - sum(3)}</p>
      </div>
    </div>
  );
}

export const DetChessboardLab: React.FC = () => {
  const [upperOnly, setUpperOnly] = useState(false);
  const [permIdx, setPermIdx] = useState(0);

  const mat = upperOnly
    ? [
        [2, 5, -3],
        [0, -4, 7],
        [0, 0, 3],
      ]
    : [
        [1, 2, 0],
        [3, -1, 2],
        [2, 0, 4],
      ];

  const activePerm = PERMS_3[permIdx];
  const terms = PERMS_3.map((p) => {
    const t = invCount(p);
    const sign = t % 2 === 0 ? 1 : -1;
    const vals = [mat[0][p[0]], mat[1][p[1]], mat[2][p[2]]];
    const prod = sign * vals[0] * vals[1] * vals[2];
    return { p, t, sign, vals, prod };
  });
  const total = terms.reduce((acc, item) => acc + item.prod, 0);

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2 text-xs">
          <button
            type="button"
            onClick={() => setUpperOnly(false)}
            className={`rounded-lg px-3 py-1.5 font-medium ${!upperOnly ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40' : 'border border-slate-700 text-slate-400'}`}
          >
            一般 3 阶行列式
          </button>
          <button
            type="button"
            onClick={() => setUpperOnly(true)}
            className={`rounded-lg px-3 py-1.5 font-medium ${upperOnly ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40' : 'border border-slate-700 text-slate-400'}`}
          >
            上三角行列式（看哪些项归零）
          </button>
        </div>
        <div className="font-mono text-xs text-emerald-300">总和 D = {total}</div>
      </div>

      <div className="grid gap-4 md:grid-cols-[220px_1fr]">
        <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-800 bg-slate-950 p-3">
          {mat.map((row, r) =>
            row.map((val, c) => {
              const picked = activePerm[r] === c;
              return (
                <div
                  key={`${r}-${c}`}
                  className={`flex h-12 items-center justify-center rounded-lg border font-mono text-sm font-semibold transition ${
                    picked
                      ? 'border-cyan-400 bg-cyan-500/25 text-white ring-1 ring-cyan-400/50'
                      : 'border-slate-800 bg-slate-900/70 text-slate-400'
                  }`}
                >
                  {val}
                </div>
              );
            }),
          )}
        </div>

        <div className="grid gap-1.5 sm:grid-cols-2">
          {terms.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setPermIdx(idx)}
              className={`rounded-xl border px-3 py-2 text-left font-mono text-xs transition ${
                idx === permIdx
                  ? 'border-cyan-400 bg-cyan-500/15 text-cyan-100'
                  : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600'
              }`}
            >
              <div>
                列标 ({item.p.map((x) => x + 1).join('')}) · τ={item.t} · {item.sign > 0 ? '+' : '−'}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-300">
                {item.sign > 0 ? '+' : '−'}({item.vals.join('×')}) ={' '}
                <strong className={item.prod === 0 ? 'text-slate-500' : 'text-white'}>{item.prod}</strong>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 1.4 行列式性质几何剪切验证器                                                 */
/* -------------------------------------------------------------------------- */
export const DetPropertiesLab: React.FC = () => {
  const [op, setOp] = useState<'base' | 'shear' | 'scale' | 'swap' | 'proportional'>('base');
  const [k, setK] = useState(2);

  const base = [
    [2, 1],
    [1, 3],
  ];
  const mat = useMemo(() => {
    if (op === 'base') return base;
    if (op === 'shear') return [[base[0][0], base[0][1]], [base[1][0] + k * base[0][0], base[1][1] + k * base[0][1]]];
    if (op === 'scale') return [[k * base[0][0], k * base[0][1]], base[1]];
    if (op === 'swap') return [base[1], base[0]];
    return [base[0], [2 * base[0][0], 2 * base[0][1]]];
  }, [op, k]);

  const d0 = base[0][0] * base[1][1] - base[0][1] * base[1][0];
  const d1 = mat[0][0] * mat[1][1] - mat[0][1] * mat[1][0];

  const msg: Record<typeof op, string> = {
    base: '初始矩阵两行分别为 r₁=(2,1)、r₂=(1,3)，有向面积 D = 5。',
    shear: `执行 r₂ + (${k})r₁：r₂ 沿 r₁ 方向平移（几何剪切），底和高都未变，行列式仍为 ${d1}！`,
    scale: `执行 (${k})r₁：第一行拉伸 ${k} 倍，有向面积变为 ${k}×${d0} = ${d1}。`,
    swap: `互换两行 r₁ ↔ r₂：平行四边形翻转定向，行列式变号为 ${d1} = −(${d0})。`,
    proportional: '令 r₂ = 2r₁：两行成比例共线，平行四边形面积压扁为 0。',
  };

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
      <div className="flex flex-wrap gap-2 text-xs">
        {(
          [
            ['base', '初始矩阵'],
            ['shear', '倍加 r₂ + kr₁（不变）'],
            ['scale', '数乘 kr₁（×k）'],
            ['swap', '互换 r₁ ↔ r₂（变号）'],
            ['proportional', '两行成比例（=0）'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setOp(id)}
            className={`rounded-lg px-3 py-1.5 font-medium transition ${
              op === id
                ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40'
                : 'border border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {(op === 'shear' || op === 'scale') && (
        <label className="flex max-w-xs items-center gap-3 text-xs text-slate-300">
          <span>参数 k = {k}</span>
          <input
            type="range"
            min={-3}
            max={3}
            step={1}
            value={k}
            onChange={(e) => setK(Number(e.target.value))}
            className="flex-1 accent-cyan-400"
          />
        </label>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3">
          <div className="text-[11px] text-slate-400">原行列式</div>
          <MathBlock display math={`D_0 = \\begin{vmatrix} 2 & 1 \\\\ 1 & 3 \\end{vmatrix} = ${d0}`} />
        </div>
        <div className="min-w-0 rounded-xl border border-cyan-500/30 bg-slate-950/75 p-3">
          <div className="text-[11px] text-cyan-300">变换后行列式</div>
          <MathBlock
            display
            math={`D_1 = \\begin{vmatrix} ${mat[0][0]} & ${mat[0][1]} \\\\ ${mat[1][0]} & ${mat[1][1]} \\end{vmatrix} = ${d1}`}
          />
        </div>
      </div>

      <p className="rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-2.5 text-xs leading-6 text-slate-200">
        {msg[op]}
      </p>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 1.5 余子式与按行展开透视镜                                                   */
/* -------------------------------------------------------------------------- */
const EXPAND_MAT = [
  [1, 2, -1],
  [0, 3, 2],
  [2, 0, 1],
];

export const CofactorExpanderLab: React.FC = () => {
  const [selRow, setSelRow] = useState(1);
  const [selCol, setSelCol] = useState(0);

  const qMat = useMemo(() => matFrom(EXPAND_MAT), []);
  const mSub = useMemo(() => matMinorMatrix(qMat, selRow, selCol), [qMat, selRow, selCol]);
  const mVal = useMemo(() => matDet(mSub), [mSub]);
  const sign = (selRow + selCol) % 2 === 0 ? 1 : -1;
  const aij = sign === 1 ? mVal : qNeg(mVal);
  const fullDet = useMemo(() => matDet(qMat), [qMat]);

  const rowTerms = EXPAND_MAT[selRow].map((v, c) => {
    const sub = matMinorMatrix(qMat, selRow, c);
    const mv = matDet(sub);
    const s = (selRow + c) % 2 === 0 ? 1 : -1;
    const cVal = Number(qToString(mv)) * s;
    return { v, c, cVal, prod: v * cVal };
  });

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
      <p className="text-xs text-slate-400">
        点击任意元素划去所在行与列，查看它的余子式 Mᵢⱼ、棋盘符号 (−1)ⁱ⁺ʲ、代数余子式 Aᵢⱼ，以及按该行展开的结果：
      </p>

      <div className="grid gap-4 md:grid-cols-[230px_1fr]">
        <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-800 bg-slate-950 p-3">
          {EXPAND_MAT.map((row, r) =>
            row.map((val, c) => {
              const isSelected = r === selRow && c === selCol;
              const crossed = r === selRow || c === selCol;
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => {
                    setSelRow(r);
                    setSelCol(c);
                  }}
                  className={`flex h-12 flex-col items-center justify-center rounded-lg border font-mono text-sm font-semibold transition ${
                    isSelected
                      ? 'border-amber-400 bg-amber-500/25 text-amber-100'
                      : crossed
                        ? 'border-rose-500/30 bg-rose-500/10 text-slate-500 line-through'
                        : 'border-cyan-500/35 bg-cyan-500/10 text-cyan-100'
                  }`}
                >
                  <span>{val}</span>
                  <span className="text-[9px] font-normal text-slate-400">
                    {(r + c) % 2 === 0 ? '+' : '−'}
                  </span>
                </button>
              );
            }),
          )}
        </div>

        <div className="min-w-0 space-y-3">
          <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3">
            <MathBlock
              display
              math={`M_{${selRow + 1}${selCol + 1}} = \\begin{vmatrix} ${qToString(mSub[0][0])} & ${qToString(mSub[0][1])} \\\\ ${qToString(mSub[1][0])} & ${qToString(mSub[1][1])} \\end{vmatrix} = ${qToString(mVal)}, \\quad A_{${selRow + 1}${selCol + 1}} = (-1)^{${selRow + 1}+${selCol + 1}} M_{${selRow + 1}${selCol + 1}} = ${qToString(aij)}`}
            />
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs leading-6 text-slate-200">
            <div className="font-semibold text-cyan-300">按第 {selRow + 1} 行展开（含 0 越省力）：</div>
            <div className="mt-1 font-mono text-slate-300">
              D = {rowTerms.map((t) => `(${t.v})×(${t.cVal})`).join(' + ')} ={' '}
              <strong className="text-emerald-300">{qToString(fullDet)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
