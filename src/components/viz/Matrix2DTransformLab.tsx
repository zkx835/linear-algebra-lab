import React, { useEffect, useMemo, useState } from 'react';
import { Coordinates, Line, Mafs, MovablePoint, Polygon, Text, Vector } from 'mafs';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { MathBlock } from '@/components/math/MathBlock';

interface Matrix2DTransformLabProps {
  mode: 'single' | 'compose';
  initialA?: [[number, number], [number, number]];
  initialB?: [[number, number], [number, number]];
  onMatricesChange?: (A: [[number, number], [number, number]], B: [[number, number], [number, number]]) => void;
}

type Mat2 = [[number, number], [number, number]];

const mul2 = (M: Mat2, N: Mat2): Mat2 => [
  [M[0][0] * N[0][0] + M[0][1] * N[1][0], M[0][0] * N[0][1] + M[0][1] * N[1][1]],
  [M[1][0] * N[0][0] + M[1][1] * N[1][0], M[1][0] * N[0][1] + M[1][1] * N[1][1]],
];

const apply2 = (M: Mat2, v: [number, number]): [number, number] => [
  M[0][0] * v[0] + M[0][1] * v[1],
  M[1][0] * v[0] + M[1][1] * v[1],
];

const lerpMat2 = (M: Mat2, N: Mat2, t: number): Mat2 => [
  [M[0][0] + (N[0][0] - M[0][0]) * t, M[0][1] + (N[0][1] - M[0][1]) * t],
  [M[1][0] + (N[1][0] - M[1][0]) * t, M[1][1] + (N[1][1] - M[1][1]) * t],
];

const ID2: Mat2 = [
  [1, 0],
  [0, 1],
];

const fmtNum = (n: number) => {
  const rounded = Math.round(n * 100) / 100;
  return Object.is(rounded, -0) ? '0' : String(rounded);
};

const COMPOSE_PRESETS: Array<{ name: string; desc: string; A: Mat2; B: Mat2 }> = [
  {
    name: '旋转 90° 与 水平剪切',
    desc: '经典非交换组合：先旋转再剪切 ≠ 先剪切再旋转',
    A: [
      [1, 1],
      [0, 1],
    ],
    B: [
      [0, -1],
      [1, 0],
    ],
  },
  {
    name: '垂直投影 与 镜面反射',
    desc: '奇异压缩遇上翻转，交换顺序完全不同',
    A: [
      [1, 0],
      [0, 0],
    ],
    B: [
      [0, 1],
      [1, 0],
    ],
  },
  {
    name: '双向拉伸（对角阵可交换）',
    desc: '特例！两个对角阵分别沿坐标轴缩放，AB = BA',
    A: [
      [2, 0],
      [0, 0.5],
    ],
    B: [
      [0.5, 0],
      [0, 2],
    ],
  },
];

const DEFAULT_A: Mat2 = [
  [1, 1],
  [0, 1],
];
const DEFAULT_B: Mat2 = [
  [0, -1],
  [1, 0],
];

export const Matrix2DTransformLab: React.FC<Matrix2DTransformLabProps> = ({
  mode,
  initialA = DEFAULT_A,
  initialB = DEFAULT_B,
  onMatricesChange,
}) => {
  const [A, setA] = useState<Mat2>(initialA);
  const [B, setB] = useState<Mat2>(initialB);
  const [probe, setProbe] = useState<[number, number]>([1, 1]);
  const [t, setT] = useState<number>(mode === 'single' ? 1 : 2);
  const [playing, setPlaying] = useState(false);

  // 仅当外部预设的“数值”真正变化时才重置（避免内联数组引用变化导致覆盖学生编辑）
  const initialKey = JSON.stringify([initialA, initialB]);
  useEffect(() => {
    setA(initialA);
    setB(initialB);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialKey]);

  useEffect(() => {
    onMatricesChange?.(A, B);
  }, [A, B, onMatricesChange]);

  const maxT = mode === 'single' ? 1 : 2;

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setT((prev) => {
        const next = prev + dt * 0.7;
        if (next >= maxT) {
          setPlaying(false);
          return maxT;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, maxT]);

  const startAnimation = () => {
    setT(0);
    setPlaying(true);
  };

  // Interpolated matrices
  const currentSingle = useMemo(() => lerpMat2(ID2, A, Math.min(1, Math.max(0, t))), [A, t]);

  // For compose mode:
  // Path 1 (AB): t in [0,1] -> lerp(I, B, t); t in [1,2] -> lerp(B, AB, t-1)
  // Path 2 (BA): t in [0,1] -> lerp(I, A, t); t in [1,2] -> lerp(A, BA, t-1)
  const AB = useMemo(() => mul2(A, B), [A, B]);
  const BA = useMemo(() => mul2(B, A), [A, B]);

  const currentAB = useMemo(() => {
    if (t <= 1) return lerpMat2(ID2, B, t);
    return lerpMat2(B, AB, t - 1);
  }, [B, AB, t]);

  const currentBA = useMemo(() => {
    if (t <= 1) return lerpMat2(ID2, A, t);
    return lerpMat2(A, BA, t - 1);
  }, [A, BA, t]);

  const isCommutative =
    Math.abs(AB[0][0] - BA[0][0]) < 1e-6 &&
    Math.abs(AB[0][1] - BA[0][1]) < 1e-6 &&
    Math.abs(AB[1][0] - BA[1][0]) < 1e-6 &&
    Math.abs(AB[1][1] - BA[1][1]) < 1e-6;

  const renderTransformedGrid = (M: Mat2) => {
    const gridLines: Array<{ from: [number, number]; to: [number, number]; key: string }> = [];
    for (let k = -3; k <= 3; k++) {
      gridLines.push({
        key: `v-${k}`,
        from: apply2(M, [k, -3]),
        to: apply2(M, [k, 3]),
      });
      gridLines.push({
        key: `h-${k}`,
        from: apply2(M, [-3, k]),
        to: apply2(M, [3, k]),
      });
    }
    const iHat = apply2(M, [1, 0]);
    const jHat = apply2(M, [0, 1]);
    const unitSquare: [number, number][] = [
      [0, 0],
      iHat,
      [iHat[0] + jHat[0], iHat[1] + jHat[1]],
      jHat,
    ];
    const probeOut = apply2(M, probe);

    return (
      <>
        {gridLines.map((l) => (
          <Line.Segment
            key={l.key}
            point1={l.from}
            point2={l.to}
            color="#38bdf8"
            opacity={0.3}
            weight={1.2}
          />
        ))}
        <Polygon points={unitSquare} color="#22d3ee" fillOpacity={0.16} strokeOpacity={0.5} />
        <Vector tail={[0, 0]} tip={iHat} color="#22d3ee" weight={2.8} />
        <Vector tail={[0, 0]} tip={jHat} color="#fbbf24" weight={2.8} />
        <Vector tail={[0, 0]} tip={probeOut} color="#34d399" weight={2.5} />
        <Text x={iHat[0]} y={iHat[1]} attach="ne" size={13} color="#67e8f9">
          i&apos;
        </Text>
        <Text x={jHat[0]} y={jHat[1]} attach="nw" size={13} color="#fde68a">
          j&apos;
        </Text>
        <Text x={probeOut[0]} y={probeOut[1]} attach="se" size={12} color="#6ee7b7">
          ({fmtNum(probeOut[0])}, {fmtNum(probeOut[1])})
        </Text>
      </>
    );
  };

  const renderMatInputs = (title: string, M: Mat2, setter: React.Dispatch<React.SetStateAction<Mat2>>, accent: string) => (
    <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3">
      <div className={`mb-2 text-xs font-semibold ${accent}`}>{title}</div>
      <div className="grid grid-cols-2 gap-1.5">
        {M.map((row, r) =>
          row.map((val, c) => (
            <input
              key={`${r}-${c}`}
              type="number"
              step={0.5}
              value={val}
              onChange={(e) => {
                const num = Number(e.target.value);
                if (Number.isNaN(num)) return;
                setter((prev) => {
                  const copy: Mat2 = [
                    [prev[0][0], prev[0][1]],
                    [prev[1][0], prev[1][1]],
                  ];
                  copy[r][c] = num;
                  return copy;
                });
              }}
              className="w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-center font-mono text-xs text-white focus:border-cyan-400 focus:outline-none"
            />
          )),
        )}
      </div>
    </div>
  );

  if (mode === 'single') {
    const detA = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    return (
      <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="overflow-hidden rounded-xl border border-slate-800">
            <Mafs height={340} viewBox={{ x: [-3.5, 3.5], y: [-3.5, 3.5] }}>
              <Coordinates.Cartesian subdivisions={2} />
              {renderTransformedGrid(currentSingle)}
              {t > 0.99 && (
                <>
                  <MovablePoint
                    point={[A[0][0], A[1][0]]}
                    color="#22d3ee"
                    onMove={([x, y]) =>
                      setA((prev) => [
                        [Math.round(x * 4) / 4, prev[0][1]],
                        [Math.round(y * 4) / 4, prev[1][1]],
                      ])
                    }
                  />
                  <MovablePoint
                    point={[A[0][1], A[1][1]]}
                    color="#fbbf24"
                    onMove={([x, y]) =>
                      setA((prev) => [
                        [prev[0][0], Math.round(x * 4) / 4],
                        [prev[1][0], Math.round(y * 4) / 4],
                      ])
                    }
                  />
                </>
              )}
            </Mafs>
          </div>

          <div className="space-y-3">
            {renderMatInputs('变换矩阵 A（可拖动青/黄点或直接修改）', A, setA, 'text-cyan-300')}
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">动画进度 t</span>
                <span className="font-mono text-cyan-300">{fmtNum(t)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={t}
                onChange={(e) => setT(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={startAnimation}
                  className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/20 px-3 py-1 text-cyan-200 hover:bg-cyan-500/30"
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  播放变换过程
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setA(initialA);
                    setT(1);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-slate-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  重置
                </button>
              </div>
              <div className="pt-1 text-slate-300">
                有向面积缩放：<span className="font-mono text-amber-300">|A| = {fmtNum(detA)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5">
      {/* Presets & Stage Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {COMPOSE_PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => {
                setA(p.A);
                setB(p.B);
                setT(2);
              }}
              className="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-1.5 text-xs text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-200"
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={startAnimation}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            分两步演示复合顺序
          </button>
          <button
            type="button"
            onClick={() => setT(2)}
            className="rounded-xl border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:border-slate-500"
          >
            直达终点
          </button>
        </div>
      </div>

      {/* Slider */}
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-300">
            复合阶段：
            <strong className="ml-1 text-cyan-300">
              {t <= 1 ? '第 1 步（先施加右侧矩阵）' : '第 2 步（再施加左侧矩阵）'}
            </strong>
          </span>
          <span className="font-mono text-slate-400">t = {fmtNum(t)} / 2.00</span>
        </div>
        <input
          type="range"
          min={0}
          max={2}
          step={0.02}
          value={t}
          onChange={(e) => {
            setPlaying(false);
            setT(Number(e.target.value));
          }}
          className="mt-2 w-full accent-cyan-400"
        />
      </div>

      {/* Dual Mafs Viewports */}
      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="text-xs font-semibold text-cyan-300">
              左视图：(AB)x = A(Bx) · 先 B 后 A
            </span>
            <MathBlock
              math={`AB = \\begin{pmatrix}${fmtNum(AB[0][0])} & ${fmtNum(AB[0][1])} \\\\ ${fmtNum(AB[1][0])} & ${fmtNum(AB[1][1])}\\end{pmatrix}`}
            />
          </div>
          <div className="overflow-hidden rounded-xl border border-cyan-500/30">
            <Mafs height={290} viewBox={{ x: [-3.5, 3.5], y: [-3.5, 3.5] }}>
              <Coordinates.Cartesian subdivisions={2} />
              {renderTransformedGrid(currentAB)}
              <MovablePoint
                point={probe}
                color="#34d399"
                onMove={([x, y]) => setProbe([Math.round(x * 4) / 4, Math.round(y * 4) / 4])}
              />
            </Mafs>
          </div>
        </div>

        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="text-xs font-semibold text-violet-300">
              右视图：(BA)x = B(Ax) · 先 A 后 B
            </span>
            <MathBlock
              math={`BA = \\begin{pmatrix}${fmtNum(BA[0][0])} & ${fmtNum(BA[0][1])} \\\\ ${fmtNum(BA[1][0])} & ${fmtNum(BA[1][1])}\\end{pmatrix}`}
            />
          </div>
          <div className="overflow-hidden rounded-xl border border-violet-500/30">
            <Mafs height={290} viewBox={{ x: [-3.5, 3.5], y: [-3.5, 3.5] }}>
              <Coordinates.Cartesian subdivisions={2} />
              {renderTransformedGrid(currentBA)}
              <MovablePoint
                point={probe}
                color="#34d399"
                onMove={([x, y]) => setProbe([Math.round(x * 4) / 4, Math.round(y * 4) / 4])}
              />
            </Mafs>
          </div>
        </div>
      </div>

      {/* Controls & Live Comparison */}
      <div className="grid gap-3 sm:grid-cols-3">
        {renderMatInputs('左侧变换矩阵 A', A, setA, 'text-cyan-300')}
        {renderMatInputs('右侧变换矩阵 B', B, setB, 'text-amber-300')}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-xs">
          <div>
            <div className="font-semibold text-emerald-300">绿色探针向量 x（可在图中拖动）</div>
            <div className="mt-1 font-mono text-slate-300">
              x = ({fmtNum(probe[0])}, {fmtNum(probe[1])})ᵀ
            </div>
          </div>
          <div
            className={`mt-2 rounded-lg border px-2.5 py-2 font-medium ${
              isCommutative
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                : 'border-rose-500/30 bg-rose-500/10 text-rose-200'
            }`}
          >
            {isCommutative
              ? '当前特例下 AB = BA（两变换可交换）'
              : '观察左右图：AB ≠ BA，变换顺序彻底改变终点！'}
          </div>
        </div>
      </div>
    </div>
  );
};
