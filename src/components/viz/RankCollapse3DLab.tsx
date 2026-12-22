import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Grid, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { AlertTriangle, Pause, Play, RotateCcw } from 'lucide-react';
import { MatrixEditor } from '@/components/math/MatrixEditor';
import { MathBlock } from '@/components/math/MathBlock';
import { evaluateRank3DMatrix, type ValidRank3DState } from './rank3dModel';

const PRESETS: Array<{ label: string; desc: string; M: string[][] }> = [
  {
    label: '满秩（秩 = 3 · 三维体积）',
    desc: '三列线性无关，单位正方体被映射为非退化平行六面体',
    M: [
      ['1.5', '0.5', '0'],
      ['0', '1.2', '0.5'],
      ['0.2', '0', '1.3'],
    ],
  },
  {
    label: '降秩为 2（坍缩为平面）',
    desc: '第 3 列 = 第 1 列 + 第 2 列，体积压扁为 0，所有输出落在同一张平面上',
    M: [
      ['1', '0', '1'],
      ['0', '1', '1'],
      ['1', '1', '2'],
    ],
  },
  {
    label: '降秩为 1（坍缩为直线）',
    desc: '第 2、3 列均与第 1 列成比例，整个三维空间被压成一条穿过原点的直线',
    M: [
      ['1', '2', '-1'],
      ['1', '2', '-1'],
      ['1', '2', '-1'],
    ],
  },
  {
    label: '零矩阵（秩 = 0 · 坍缩为原点）',
    desc: '所有向量全部映射为零向量',
    M: [
      ['0', '0', '0'],
      ['0', '0', '0'],
      ['0', '0', '0'],
    ],
  },
];

interface Arrow3DProps {
  to: [number, number, number];
  color: string;
  label: string;
}

const LabelSprite3D: React.FC<{
  position: [number, number, number];
  text: string;
  color: string;
}> = ({ position, text, color }) => {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 160;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.85)';
      ctx.beginPath();
      ctx.roundRect(8, 8, 144, 48, 12);
      ctx.fill();
      ctx.font = 'bold 28px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 80, 34);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [text, color]);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  return (
    <sprite position={position} scale={[0.72, 0.29, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
};

const Arrow3D: React.FC<Arrow3DProps> = ({ to, color, label }) => {
  const vec = useMemo(() => new THREE.Vector3(to[0], to[1], to[2]), [to]);
  const len = vec.length();
  const quat = useMemo(() => {
    const q = new THREE.Quaternion();
    if (len > 1e-4) {
      q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vec.clone().normalize());
    }
    return q;
  }, [vec, len]);

  if (len < 1e-3) {
    return <LabelSprite3D position={[0, 0.2, 0]} text={`${label}=0`} color="#94a3b8" />;
  }

  return (
    <group>
      <Line points={[[0, 0, 0], to]} color={color} lineWidth={3} />
      <mesh position={to} quaternion={quat}>
        <coneGeometry args={[0.08, 0.24, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} />
      </mesh>
      <LabelSprite3D position={[to[0] * 1.12, to[1] * 1.12, to[2] * 1.12]} text={label} color={color} />
    </group>
  );
};

interface ParallelepipedProps {
  cols: [[number, number, number], [number, number, number], [number, number, number]];
  rank: number;
}

const TransformedCubeMesh: React.FC<ParallelepipedProps> = ({ cols, rank }) => {
  const [c1, c2, c3] = cols;
  const corners = useMemo(() => {
    const v = (a: number, b: number, c: number): [number, number, number] => [
      a * c1[0] + b * c2[0] + c * c3[0],
      a * c1[1] + b * c2[1] + c * c3[1],
      a * c1[2] + b * c2[2] + c * c3[2],
    ];
    return [
      v(0, 0, 0),
      v(1, 0, 0),
      v(1, 1, 0),
      v(0, 1, 0),
      v(0, 0, 1),
      v(1, 0, 1),
      v(1, 1, 1),
      v(0, 1, 1),
    ];
  }, [c1, c2, c3]);

  const geometry = useMemo(() => {
    const faces = [
      [0, 1, 2, 0, 2, 3],
      [4, 5, 6, 4, 6, 7],
      [0, 1, 5, 0, 5, 4],
      [2, 3, 7, 2, 7, 6],
      [0, 3, 7, 0, 7, 4],
      [1, 2, 6, 1, 6, 5],
    ];
    const positions: number[] = [];
    for (const f of faces) {
      for (const idx of f) {
        positions.push(...corners[idx]);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.computeVertexNormals();
    return geo;
  }, [corners]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  const edgePairs: Array<[number, number]> = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];

  const fillColor = rank === 3 ? '#22d3ee' : rank === 2 ? '#fbbf24' : '#f472b6';

  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color={fillColor}
          transparent
          opacity={rank === 3 ? 0.22 : 0.32}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      {edgePairs.map(([a, b], idx) => (
        <Line
          key={idx}
          points={[corners[a], corners[b]]}
          color={fillColor}
          opacity={0.7}
          transparent
          lineWidth={1.5}
        />
      ))}
    </group>
  );
};

interface RankCollapse3DLabProps {
  externalMatrix?: string[][];
}

const FALLBACK_VALID: ValidRank3DState = {
  rank: 3,
  detStr: '1',
  num: [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ],
};

export const RankCollapse3DLab: React.FC<RankCollapse3DLabProps> = ({ externalMatrix }) => {
  const [matrixStr, setMatrixStr] = useState<string[][]>(externalMatrix ?? PRESETS[0].M);
  const [t, setT] = useState<number>(1);
  const [playing, setPlaying] = useState(false);

  // 保留最近一次有效计算结果，避免输入空值或非法值（如 1/0）时误显示为 R(A)=0
  const lastValidRef = useRef<ValidRank3DState | null>(null);

  useEffect(() => {
    if (externalMatrix) {
      const padded = Array.from({ length: 3 }, (_, r) =>
        Array.from({ length: 3 }, (__, c) => externalMatrix[r]?.[c] ?? '0'),
      );
      setMatrixStr(padded);
      setT(1);
    }
  }, [externalMatrix]);

  const evaluation = useMemo(() => {
    const res = evaluateRank3DMatrix(matrixStr, lastValidRef.current);
    if (res.status === 'valid') {
      lastValidRef.current = res.current;
    }
    return res;
  }, [matrixStr]);

  // 输入非法或编辑中时暂停动画
  useEffect(() => {
    if (evaluation.status !== 'valid' && playing) {
      setPlaying(false);
    }
  }, [evaluation.status, playing]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setT((prev) => {
        const next = prev + dt * 0.75;
        if (next >= 1) {
          setPlaying(false);
          return 1;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const visualState: ValidRank3DState =
    evaluation.status === 'valid'
      ? evaluation.current
      : (evaluation.retained ?? FALLBACK_VALID);

  const isPaused = evaluation.status !== 'valid';

  const interpCols: [[number, number, number], [number, number, number], [number, number, number]] =
    useMemo(() => {
      const M = visualState.num;
      const lerp = (a: number, b: number) => a + (b - a) * t;
      return [
        [lerp(1, M[0][0]), lerp(0, M[1][0]), lerp(0, M[2][0])],
        [lerp(0, M[0][1]), lerp(1, M[1][1]), lerp(0, M[2][1])],
        [lerp(0, M[0][2]), lerp(0, M[1][2]), lerp(0, M[2][2])],
      ];
    }, [visualState.num, t]);

  const rankBadge = (() => {
    if (evaluation.status !== 'valid') {
      return evaluation.status === 'invalid'
        ? {
            title: '输入无效 · 已暂停数值与图形更新',
            cls: 'border-rose-500/50 bg-rose-500/15 text-rose-200',
          }
        : {
            title: '编辑中 · 等待补全单元格后更新',
            cls: 'border-amber-500/50 bg-amber-500/15 text-amber-200',
          };
    }
    const r = evaluation.current.rank;
    if (r === 3) {
      return { title: 'R(A) = 3 · 满秩三维空间', cls: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-200' };
    }
    if (r === 2) {
      return { title: 'R(A) = 2 · 坍缩为二维平面', cls: 'border-amber-500/40 bg-amber-500/15 text-amber-200' };
    }
    if (r === 1) {
      return { title: 'R(A) = 1 · 坍缩为一维直线', cls: 'border-pink-500/40 bg-pink-500/15 text-pink-200' };
    }
    return { title: 'R(A) = 0 · 合法零矩阵（坍缩为零维原点）', cls: 'border-rose-500/40 bg-rose-500/15 text-rose-200' };
  })();

  const invalidCells = evaluation.issues.map((i) => ({ row: i.row, col: i.col }));

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setMatrixStr(p.M);
                setT(0);
                setPlaying(true);
              }}
              className="rounded-lg border border-slate-700 bg-slate-950/75 px-3 py-1.5 text-xs text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
            >
              {p.label}
            </button>
          ))}
        </div>
        <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${rankBadge.cls}`}>
          {rankBadge.title}
        </span>
      </div>

      {/* Invalid / Editing Diagnostic Banner */}
      {isPaused && (
        <div
          role="alert"
          className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
            evaluation.status === 'invalid'
              ? 'border-rose-500/45 bg-rose-500/10 text-rose-100'
              : 'border-amber-500/45 bg-amber-500/10 text-amber-100'
          }`}
        >
          <AlertTriangle
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              evaluation.status === 'invalid' ? 'text-rose-400' : 'text-amber-400'
            }`}
          />
          <div className="min-w-0 space-y-1">
            <div className="font-semibold">
              {evaluation.status === 'invalid'
                ? '矩阵输入存在非法表达式，已暂停数值与 3D 图形更新：'
                : '部分单元格正在编辑中，补全有效数值后将自动更新：'}
            </div>
            <ul className="space-y-0.5 text-[11px] opacity-90">
              {evaluation.issues.map((issue) => (
                <li key={`${issue.row}-${issue.col}`}>
                  • 第 {issue.row + 1} 行第 {issue.col + 1} 列
                  {issue.raw.trim() ? `（当前输入 “${issue.raw}”）` : ''}：{issue.reason}
                </li>
              ))}
            </ul>
            {evaluation.retained && (
              <div className="pt-0.5 text-[11px] text-slate-300">
                当前画布<strong>保留上一幅有效图形</strong>（上次有效结果：R(A) ={' '}
                {evaluation.retained.rank}，|A| = {evaluation.retained.detStr}）。
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid min-w-0 gap-4 lg:grid-cols-[1.6fr_1fr]">
        {/* 3D Canvas */}
        <div className="relative h-[320px] min-w-0 overflow-hidden rounded-xl border border-slate-800 bg-[#060a13] sm:h-[360px]">
          <Canvas camera={{ position: [3.6, 2.8, 4.2], fov: 45 }}>
            <ambientLight intensity={0.7} />
            <pointLight position={[6, 8, 6]} intensity={1.2} />
            <Grid
              args={[10, 10]}
              cellSize={0.5}
              cellColor="#1e293b"
              sectionSize={1}
              sectionColor="#334155"
              fadeDistance={14}
              position={[0, 0, 0]}
            />
            <Line points={[[-3, 0, 0], [3, 0, 0]]} color="#475569" lineWidth={1} />
            <Line points={[[0, -3, 0], [0, 3, 0]]} color="#475569" lineWidth={1} />
            <Line points={[[0, 0, -3], [0, 0, 3]]} color="#475569" lineWidth={1} />

            <TransformedCubeMesh cols={interpCols} rank={visualState.rank} />
            <Arrow3D to={interpCols[0]} color="#22d3ee" label="α₁" />
            <Arrow3D to={interpCols[1]} color="#fbbf24" label="α₂" />
            <Arrow3D to={interpCols[2]} color="#a78bfa" label="α₃" />

            <OrbitControls enableDamping dampingFactor={0.08} />
          </Canvas>

          {isPaused && (
            <div className="pointer-events-none absolute top-2.5 right-2.5 left-2.5 flex justify-center">
              <span className="rounded-lg border border-amber-500/40 bg-slate-950/90 px-3 py-1 text-[11px] font-medium text-amber-200 shadow-lg">
                已暂停更新 · 当前显示上一幅有效图形（R = {visualState.rank}）
              </span>
            </div>
          )}

          <div className="pointer-events-none absolute bottom-2 left-3 rounded-md bg-slate-950/80 px-2.5 py-1 text-[11px] text-slate-400">
            左键旋转视角 · 滚轮缩放 · 右键平移
          </div>
        </div>

        {/* Controls */}
        <div className="flex min-w-0 flex-col justify-between space-y-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <div className="flex max-w-full justify-center overflow-x-auto">
            <MatrixEditor
              label="3×3 矩阵 A（可输入整数或分数）"
              value={matrixStr}
              onChange={setMatrixStr}
              wrongCells={invalidCells}
              accentColor="cyan"
            />
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">空间变换过程 t</span>
              <span className="font-mono text-cyan-300">{Math.round(t * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={t}
              disabled={isPaused}
              onChange={(e) => {
                setPlaying(false);
                setT(Number(e.target.value));
              }}
              className="w-full accent-cyan-400 disabled:opacity-40"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={isPaused}
                onClick={() => {
                  setT(0);
                  setPlaying(true);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/20 px-3 py-1.5 text-cyan-200 hover:bg-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                播放坍缩过程
              </button>
              <button
                type="button"
                disabled={isPaused}
                onClick={() => {
                  setPlaying(false);
                  setT(1);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-slate-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                终态
              </button>
            </div>
          </div>

          <div className="space-y-1.5 rounded-xl border border-slate-800 bg-slate-900/90 p-3 text-xs">
            {evaluation.status === 'valid' ? (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">精确秩：</span>
                  <MathBlock math={`R(A) = ${evaluation.current.rank}`} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">体积缩放（行列式）：</span>
                  <MathBlock math={`|A| = ${evaluation.current.detStr}`} />
                </div>
                <p className="pt-1 text-[11px] leading-relaxed text-slate-400">
                  {evaluation.current.rank === 0
                    ? '当前为合法零矩阵，所有向量都被压缩到原点，输出空间维度 R(A) = 0。'
                    : evaluation.current.rank < 3
                      ? '行列式为 0 说明空间发生了降维坍缩，输出像空间的真正维度恰好等于 R(A)！'
                      : '三列向量张成完整三维空间，无维度丢失，R(A) = 3。'}
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">精确秩：</span>
                  <span className="font-mono text-rose-300">
                    已暂停{evaluation.retained ? `（上次 R = ${evaluation.retained.rank}）` : ''}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">体积缩放（行列式）：</span>
                  <span className="font-mono text-rose-300">
                    已暂停{evaluation.retained ? `（上次 |A| = ${evaluation.retained.detStr}）` : ''}
                  </span>
                </div>
                <p className="pt-1 text-[11px] leading-relaxed text-amber-200/90">
                  修正上方高亮单元格为合法整数、小数或分母非零的分数后，数值与 3D 图形会立即重新同步。
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
