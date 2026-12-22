import React, { useMemo, useState } from 'react';
import { MathBlock } from '@/components/math/MathBlock';

/* -------------------------------------------------------------------------- */
/* 5.1 施密特正交化投影拆解演示                                                 */
/* -------------------------------------------------------------------------- */
export const GramSchmidtLab: React.FC = () => {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  // a1 = (2, 0), a2 = (2, 2) => proj = (2, 0), b2 = (0, 2), e1=(1,0), e2=(0,1)
  const scale = 42;
  const cx = 135;
  const cy = 195;
  const toSvg = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

  const pA1 = toSvg(2, 0);
  const pA2 = toSvg(2, 2);
  const pB2 = toSvg(0, 2);
  const pE1 = toSvg(1, 0);
  const pE2 = toSvg(0, 1);

  return (
    <div className="grid min-w-0 gap-5 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5 lg:grid-cols-[310px_1fr]">
      <svg viewBox="0 0 300 260" className="w-full max-w-[310px] rounded-xl border border-slate-800 bg-slate-950">
        {[-2, -1, 0, 1, 2, 3].map((g) => (
          <line key={`vx${g}`} x1={cx + g * scale} y1={12} x2={cx + g * scale} y2={248} stroke={g === 0 ? '#475569' : '#1e293b'} />
        ))}
        {[-1, 0, 1, 2, 3].map((g) => (
          <line key={`vy${g}`} x1={12} y1={cy - g * scale} x2={288} y2={cy - g * scale} stroke={g === 0 ? '#475569' : '#1e293b'} />
        ))}
        {/* Unit circle in step 2 */}
        {step === 2 && <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#475569" strokeDasharray="4 3" />}
        {/* Original a1, a2 */}
        <line x1={cx} y1={cy} x2={pA1.x} y2={pA1.y} stroke="#22d3ee" strokeWidth={2.5} opacity={step === 2 ? 0.35 : 1} />
        <line x1={cx} y1={cy} x2={pA2.x} y2={pA2.y} stroke="#fbbf24" strokeWidth={2.5} opacity={step >= 1 ? 0.35 : 1} />
        {step >= 1 && (
          <>
            {/* Projection drop */}
            <line x1={pA2.x} y1={pA2.y} x2={pA1.x} y2={pA1.y} stroke="#f43f5e" strokeWidth={1.8} strokeDasharray="4 3" />
            {/* Orthogonal b2 */}
            <line x1={cx} y1={cy} x2={pB2.x} y2={pB2.y} stroke="#34d399" strokeWidth={2.8} opacity={step === 2 ? 0.4 : 1} />
            {/* Right-angle marker */}
            <rect x={cx} y={cy - 12} width={12} height={12} fill="none" stroke="#34d399" strokeWidth={1.5} />
          </>
        )}
        {step === 2 && (
          <>
            <line x1={cx} y1={cy} x2={pE1.x} y2={pE1.y} stroke="#22d3ee" strokeWidth={3.2} />
            <line x1={cx} y1={cy} x2={pE2.x} y2={pE2.y} stroke="#34d399" strokeWidth={3.2} />
          </>
        )}
      </svg>

      <div className="min-w-0 space-y-4">
        <div className="flex flex-wrap gap-2 text-xs">
          {[
            [0, '1. 原始斜交基 a₁, a₂'],
            [1, '2. 减去投影得正交 b₂'],
            [2, '3. 单位化得标准正交基 e₁, e₂'],
          ].map(([s, label]) => (
            <button
              key={s}
              type="button"
              onClick={() => setStep(s as 0 | 1 | 2)}
              className={`rounded-lg px-3 py-1.5 font-medium ${step === s ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40' : 'border border-slate-700 text-slate-300'}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5">
          {step === 0 && (
            <MathBlock display math={`a_1 = \\begin{pmatrix}2\\\\0\\end{pmatrix},\\quad a_2 = \\begin{pmatrix}2\\\\2\\end{pmatrix},\\quad [a_1, a_2] = 4 \\neq 0`} />
          )}
          {step === 1 && (
            <MathBlock display math={`b_1 = a_1 = \\begin{pmatrix}2\\\\0\\end{pmatrix},\\quad b_2 = a_2 - \\frac{[a_2, b_1]}{[b_1, b_1]}b_1 = \\begin{pmatrix}2\\\\2\\end{pmatrix} - \\frac{4}{4}\\begin{pmatrix}2\\\\0\\end{pmatrix} = \\begin{pmatrix}0\\\\2\\end{pmatrix}`} />
          )}
          {step === 2 && (
            <MathBlock display math={`e_1 = \\frac{b_1}{\\|b_1\\|} = \\begin{pmatrix}1\\\\0\\end{pmatrix},\\quad e_2 = \\frac{b_2}{\\|b_2\\|} = \\begin{pmatrix}0\\\\1\\end{pmatrix},\\quad [e_1,e_2]=0,\\;\\|e_i\\|=1`} />
          )}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5.2 特征方向罗盘                                                            */
/* -------------------------------------------------------------------------- */
export const EigenRadarLab: React.FC = () => {
  // A = [[3, 1], [1, 3]] => eigenvalues 4 along 45 deg (1,1), 2 along 135 deg (-1,1)
  const [deg, setDeg] = useState(20);
  const rad = (deg * Math.PI) / 180;
  const vx = Math.cos(rad);
  const vy = Math.sin(rad);
  const avx = 3 * vx + 1 * vy;
  const avy = 1 * vx + 3 * vy;

  const cross = Math.abs(vx * avy - vy * avx);
  const aligned = cross < 0.14;
  const rayleigh = vx * avx + vy * avy;

  const scale = 28;
  const cx = 155;
  const cy = 155;
  const toSvg = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });
  const pV = toSvg(vx, vy);
  const pAV = toSvg(avx, avy);

  return (
    <div className="grid min-w-0 gap-5 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5 lg:grid-cols-[310px_1fr]">
      <svg viewBox="0 0 310 310" className="w-full max-w-[310px] rounded-xl border border-slate-800 bg-slate-950">
        <line x1={15} y1={cy} x2={295} y2={cy} stroke="#334155" />
        <line x1={cx} y1={15} x2={cx} y2={295} stroke="#334155" />
        <circle cx={cx} cy={cy} r={scale} fill="none" stroke="#334155" strokeDasharray="3 3" />
        {/* Eigen-axes faint guides */}
        <line x1={cx - 125} y1={cy + 125} x2={cx + 125} y2={cy - 125} stroke="#1e293b" strokeDasharray="4 4" />
        <line x1={cx - 125} y1={cy - 125} x2={cx + 125} y2={cy + 125} stroke="#1e293b" strokeDasharray="4 4" />
        {/* Av */}
        <line x1={cx} y1={cy} x2={pAV.x} y2={pAV.y} stroke={aligned ? '#34d399' : '#fbbf24'} strokeWidth={2.8} />
        <circle cx={pAV.x} cy={pAV.y} r={4.5} fill={aligned ? '#34d399' : '#fbbf24'} />
        {/* v */}
        <line x1={cx} y1={cy} x2={pV.x} y2={pV.y} stroke="#22d3ee" strokeWidth={2.8} />
        <circle cx={pV.x} cy={pV.y} r={4.5} fill="#22d3ee" />
      </svg>

      <div className="min-w-0 space-y-4">
        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3">
          <MathBlock display math={`A = \\begin{pmatrix}3 & 1\\\\ 1 & 3\\end{pmatrix}`} />
        </div>

        <label className="block text-xs text-slate-300">
          <div className="flex justify-between">
            <span>旋转输入向量 v 的角度</span>
            <span className="font-mono text-cyan-300">{deg}°</span>
          </div>
          <input type="range" min={0} max={180} step={1} value={deg} onChange={(e) => setDeg(Number(e.target.value))} className="mt-1.5 w-full accent-cyan-400" />
        </label>

        <div className="flex flex-wrap gap-2 text-xs">
          <button type="button" onClick={() => setDeg(45)} className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-emerald-200">
            锁到 45°（特征方向 λ=4）
          </button>
          <button type="button" onClick={() => setDeg(135)} className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-emerald-200">
            锁到 135°（特征方向 λ=2）
          </button>
        </div>

        <div className={`rounded-xl border px-3.5 py-2.5 text-xs leading-6 ${aligned ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100' : 'border-slate-800 bg-slate-950/60 text-slate-300'}`}>
          {aligned
            ? `方向锁定！Av 与 v 共线，伸缩倍数 λ ≈ ${rayleigh.toFixed(1)}，这就是特征方向。`
            : `当前 Av 被偏转离开了 v 所在直线（叉积偏差 ${cross.toFixed(2)}），继续拖动角度寻找共线方向。`}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5.3 相似对角化三步曲 A = PΛP⁻¹                                              */
/* -------------------------------------------------------------------------- */
export const SimilarDecompLab: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [k, setK] = useState(4);

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5">
      <div className="flex flex-wrap gap-2 text-xs">
        {[
          [1, '① P⁻¹：换到特征基坐标'],
          [2, '② Λᵏ：沿特征轴各自独立乘方'],
          [3, '③ P：换回原坐标系'],
        ].map(([s, label]) => (
          <button
            key={s}
            type="button"
            onClick={() => setStep(s as 1 | 2 | 3)}
            className={`rounded-lg px-3 py-1.5 font-medium ${step === s ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40' : 'border border-slate-700 text-slate-300'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <label className="flex max-w-xs items-center gap-3 text-xs text-slate-300">
        <span>幂次 k = {k}</span>
        <input type="range" min={1} max={6} value={k} onChange={(e) => setK(Number(e.target.value))} className="flex-1 accent-cyan-400" />
      </label>

      <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5">
        <MathBlock
          display
          math={`A = P\\Lambda P^{-1},\\quad P=\\begin{pmatrix}1 & -1\\\\1 & 1\\end{pmatrix},\\quad \\Lambda=\\begin{pmatrix}3 & 0\\\\0 & 1\\end{pmatrix}`}
        />
        {step === 1 && (
          <p className="mt-2 text-xs text-cyan-200">
            第一步 P⁻¹x 把原向量拆解成特征向量基 (1, 1)ᵀ 与 (−1, 1)ᵀ 下的坐标，消除坐标轴间的交叉耦合。
          </p>
        )}
        {step === 2 && (
          <MathBlock display math={`\\Lambda^{${k}} = \\begin{pmatrix}3^{${k}} & 0\\\\0 & 1^{${k}}\\end{pmatrix} = \\begin{pmatrix}${3 ** k} & 0\\\\0 & 1\\end{pmatrix}`} />
        )}
        {step === 3 && (
          <MathBlock
            display
            math={`A^{${k}} = P\\Lambda^{${k}}P^{-1} = \\frac{1}{2}\\begin{pmatrix}${3 ** k + 1} & ${3 ** k - 1}\\\\${3 ** k - 1} & ${3 ** k + 1}\\end{pmatrix}`}
          />
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5.4 实对称矩阵正交主轴演示                                                   */
/* -------------------------------------------------------------------------- */
export const SymmetricAxesLab: React.FC = () => {
  const [rotated, setRotated] = useState(false);

  return (
    <div className="grid min-w-0 gap-5 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5 lg:grid-cols-[280px_1fr]">
      <svg viewBox="0 0 280 280" className="w-full max-w-[280px] rounded-xl border border-slate-800 bg-slate-950">
        <line x1={15} y1={140} x2={265} y2={140} stroke="#334155" />
        <line x1={140} y1={15} x2={140} y2={265} stroke="#334155" />
        <g transform={`translate(140,140) rotate(${rotated ? 0 : -45})`}>
          <ellipse cx={0} cy={0} rx={60} ry={60 * Math.SQRT2} fill="rgba(34,211,238,0.16)" stroke="#22d3ee" strokeWidth={2.2} />
          <line x1={0} y1={0} x2={60} y2={0} stroke="#34d399" strokeWidth={2.5} />
          <line x1={0} y1={0} x2={0} y2={-60 * Math.SQRT2} stroke="#fbbf24" strokeWidth={2.5} />
          <rect x={0} y={-10} width={10} height={10} fill="none" stroke="#94a3b8" />
        </g>
      </svg>

      <div className="min-w-0 space-y-4">
        <div className="flex gap-2 text-xs">
          <button
            type="button"
            onClick={() => setRotated(false)}
            className={`rounded-lg px-3 py-1.5 font-medium ${!rotated ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40' : 'border border-slate-700 text-slate-300'}`}
          >
            原坐标系（带交叉项）
          </button>
          <button
            type="button"
            onClick={() => setRotated(true)}
            className={`rounded-lg px-3 py-1.5 font-medium ${rotated ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-500/40' : 'border border-slate-700 text-slate-300'}`}
          >
            正交旋转 QᵀAQ = Λ（对齐主轴）
          </button>
        </div>

        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5">
          <MathBlock
            display
            math={
              rotated
                ? `Q^T A Q = \\begin{pmatrix}4 & 0\\\\0 & 2\\end{pmatrix},\\quad Q=\\frac{1}{\\sqrt{2}}\\begin{pmatrix}1 & -1\\\\1 & 1\\end{pmatrix}`
                : `A = \\begin{pmatrix}3 & 1\\\\1 & 3\\end{pmatrix}\\;(\\text{实对称阵：两特征方向天生垂直})`
            }
          />
        </div>
        <p className="text-xs leading-6 text-slate-300">
          图中画的是 xᵀAx = 1。对齐后得到 4y₁² + 2y₂² = 1。令 y₂ = 0，绿色半轴长为 1/2。令 y₁ = 0，黄色半轴长为 1/√2。系数越大，走到同一条曲线所需的距离越短。
        </p>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5.5 / 5.6 / 5.7 二次型等高线与正定性判别仪                                   */
/* -------------------------------------------------------------------------- */
export const QuadraticContourLab: React.FC = () => {
  const [a, setA] = useState(2);
  const [b, setB] = useState(1); // cross term 2*b*x1*x2
  const [c, setC] = useState(2);

  // Eigenvalues of [[a, b], [b, c]]
  const tr = a + c;
  const detVal = a * c - b * b;
  const disc = Math.sqrt(Math.max(0, (a - c) * (a - c) + 4 * b * b));
  const lam1 = (tr + disc) / 2;
  const lam2 = (tr - disc) / 2;
  const eps = 1e-6;
  const posIdx = (lam1 > eps ? 1 : 0) + (lam2 > eps ? 1 : 0);
  const negIdx = (lam1 < -eps ? 1 : 0) + (lam2 < -eps ? 1 : 0);

  const verdict =
    a === 0 && b === 0 && c === 0
      ? { label: '零二次型，f 恒为 0，图中没有 ±1 等高线', cls: 'border-slate-700 text-slate-200' }
    : a > 0 && detVal > 0
      ? { label: '正定（椭圆封闭等高线，开口向上碗面）', cls: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200' }
      : a < 0 && detVal > 0
        ? { label: '负定（倒扣碗面）', cls: 'border-violet-500/40 bg-violet-500/10 text-violet-200' }
        : detVal < 0
          ? { label: '不定（双曲线等高线，马鞍面）', cls: 'border-rose-500/40 bg-rose-500/10 text-rose-200' }
          : { label: '半定 / 退化（平行直线槽面）', cls: 'border-amber-500/40 bg-amber-500/10 text-amber-200' };

  // Sample points on f(x,y) = a x^2 + 2b xy + c y^2 = 1 for simple contour visualization
  const dots = useMemo(() => {
    const pts: Array<{ x: number; y: number; sign: 1 | -1 }> = [];
    for (let i = 0; i < 120; i++) {
      const th = (i / 120) * Math.PI * 2;
      const ux = Math.cos(th);
      const uy = Math.sin(th);
      const q = a * ux * ux + 2 * b * ux * uy + c * uy * uy;
      if (Math.abs(q) > 0.08) {
        const r = 1 / Math.sqrt(Math.abs(q));
        if (r <= 2.6) {
          pts.push({ x: r * ux, y: r * uy, sign: q > 0 ? 1 : -1 });
        }
      }
    }
    return pts;
  }, [a, b, c]);

  const scale = 44;
  const cx = 140;
  const cy = 140;

  return (
    <div className="grid min-w-0 gap-5 rounded-2xl border border-slate-800 bg-slate-900/65 p-4 sm:p-5 lg:grid-cols-[290px_1fr]">
      <svg viewBox="0 0 280 280" className="w-full max-w-[290px] rounded-xl border border-slate-800 bg-slate-950">
        <line x1={15} y1={cy} x2={265} y2={cy} stroke="#334155" />
        <line x1={cx} y1={15} x2={cx} y2={265} stroke="#334155" />
        {dots.map((p, i) => (
          <circle
            key={i}
            cx={cx + p.x * scale}
            cy={cy - p.y * scale}
            r={2.2}
            fill={p.sign > 0 ? '#22d3ee' : '#fb7185'}
          />
        ))}
      </svg>

      <div className="min-w-0 space-y-4">
        <div className="flex flex-wrap gap-1.5 text-xs">
          <button type="button" onClick={() => { setA(2); setB(1); setC(2); }} className="rounded-lg border border-slate-700 px-2.5 py-1 text-emerald-200">
            正定椭圆
          </button>
          <button type="button" onClick={() => { setA(1); setB(2); setC(1); }} className="rounded-lg border border-slate-700 px-2.5 py-1 text-rose-200">
            不定双曲线
          </button>
          <button type="button" onClick={() => { setA(1); setB(1); setC(1); }} className="rounded-lg border border-slate-700 px-2.5 py-1 text-amber-200">
            半正定退化
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-xs">
          {[
            { label: 'a (x₁²)', val: a, set: setA },
            { label: 'b (2bx₁x₂)', val: b, set: setB },
            { label: 'c (x₂²)', val: c, set: setC },
          ].map((item) => (
            <label key={item.label} className="rounded-xl border border-slate-800 bg-slate-950/70 p-2">
              <div className="flex justify-between text-slate-400">
                <span>{item.label}</span>
                <span className="font-mono text-white">{item.val}</span>
              </div>
              <input type="range" min={-3} max={3} step={1} value={item.val} onChange={(e) => item.set(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
          ))}
        </div>

        <div className="min-w-0 rounded-xl border border-slate-800 bg-slate-950/75 p-3">
          <MathBlock
            display
            math={`f = ${a}x_1^2 ${2 * b >= 0 ? '+' : ''}${2 * b}x_1x_2 ${c >= 0 ? '+' : ''}${c}x_2^2,\\quad A = \\begin{pmatrix}${a}&${b}\\\\${b}&${c}\\end{pmatrix}`}
          />
          <div className="mt-2 flex flex-wrap gap-3 font-mono text-xs text-slate-300">
            <span>顺序主子式 D₁={a}, D₂={detVal}</span>
            <span>特征值 λ₁={lam1.toFixed(2)}, λ₂={lam2.toFixed(2)}</span>
            <span>惯性指数 (p,q)=({posIdx},{negIdx})</span>
          </div>
        </div>

        <div className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${verdict.cls}`}>
          {verdict.label}（青点表示 f = +1，红点表示 f = −1）
        </div>
      </div>
    </div>
  );
};
