import React, { useState } from 'react';
import { Box, Calculator, Grid2x2, Layers } from 'lucide-react';
import { Matrix2DTransformLab } from '@/components/viz/Matrix2DTransformLab';
import { DotProductLinker } from '@/components/viz/DotProductLinker';
import { RankCollapse3DLab } from '@/components/viz/RankCollapse3DLab';
import { EliminationSandbox } from '@/components/viz/EliminationSandbox';

type SandboxTab = '2d' | 'dot' | '3d-rank' | 'rref';

const TABS: Array<{ id: SandboxTab; label: string; icon: React.ReactNode }> = [
  { id: '2d', label: '2D 变换与复合', icon: <Grid2x2 className="h-4 w-4" /> },
  { id: 'dot', label: '矩阵乘法点积', icon: <Calculator className="h-4 w-4" /> },
  { id: '3d-rank', label: '3D 秩与坍缩', icon: <Box className="h-4 w-4" /> },
  { id: 'rref', label: '初等行变换沙盒', icon: <Layers className="h-4 w-4" /> },
];

const SandboxPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SandboxTab>('2d');
  const [mode2D, setMode2D] = useState<'single' | 'compose'>('compose');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-white">自由实验室</h1>
        {activeTab === '2d' && (
          <div className="inline-flex rounded-xl border border-slate-800 bg-slate-900 p-1 text-xs">
            <button
              type="button"
              onClick={() => setMode2D('single')}
              className={`rounded-lg px-3 py-1 font-medium transition ${
                mode2D === 'single' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              单矩阵 A
            </button>
            <button
              type="button"
              onClick={() => setMode2D('compose')}
              className={`rounded-lg px-3 py-1 font-medium transition ${
                mode2D === 'compose' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              复合 AB vs BA
            </button>
          </div>
        )}
      </div>

      {/* Tab switcher */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                active
                  ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-100'
                  : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Lab Viewport */}
      <div>
        {activeTab === '2d' && <Matrix2DTransformLab mode={mode2D} />}
        {activeTab === 'dot' && <DotProductLinker />}
        {activeTab === '3d-rank' && <RankCollapse3DLab />}
        {activeTab === 'rref' && <EliminationSandbox />}
      </div>
    </div>
  );
};

export default SandboxPage;
