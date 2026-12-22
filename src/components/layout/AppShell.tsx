import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
  Home,
  NotebookPen,
  Sparkles,
  X,
} from 'lucide-react';
import { CURRICULUM, getSectionById } from '@/data/curriculum';
import { isSectionMastered } from '@/store/mastery';
import { useAppStore } from '@/store/useAppStore';

export type AppRoute = '/' | '/sandbox' | '/practice' | `/learn/${string}`;

interface AppShellProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ currentRoute, onNavigate, children }) => {
  const { mistakes, notesMap, progressMap, saveNote } = useAppStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const dueCount = mistakes.filter((m) => m.nextReviewAt <= Date.now()).length;
  const activeSection = currentRoute.startsWith('/learn/') ? currentRoute.replace('/learn/', '') : 'global';
  const activeSectionMeta = activeSection !== 'global' ? getSectionById(activeSection) : undefined;
  const noteContent = notesMap[activeSection]?.content ?? '';

  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [menuOpen]);

  const handleSelectSection = (route: AppRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div className="min-h-screen bg-[#090d16] bg-lab-grid text-slate-100">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090d16]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 font-mono text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20">
              LA
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-white">Linear Algebra Lab</div>
              <div className="text-[11px] text-slate-400">交互式线性代数自学实验室</div>
            </div>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                currentRoute === '/'
                  ? 'bg-cyan-500/15 text-cyan-200 ring-1 ring-cyan-500/40'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>课程目录</span>
            </button>

            {/* Quick Section Jump Popover */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                  currentRoute.startsWith('/learn/')
                    ? 'bg-cyan-500/15 text-cyan-200 ring-1 ring-cyan-500/40'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>
                  {activeSectionMeta
                    ? `${activeSectionMeta.code} ${activeSectionMeta.title}`
                    : '章节速跳'}
                </span>
                <ChevronDown className={`h-3.5 w-3.5 transition ${menuOpen ? 'rotate-180' : ''}`} />
              </button>

              {menuOpen && (
                <div className="absolute left-0 top-full mt-2 max-h-[75vh] w-[360px] overflow-y-auto rounded-2xl border border-slate-800 bg-[#0b1120] p-3 shadow-2xl">
                  <div className="space-y-3">
                    {CURRICULUM.map((chapter) => (
                      <div key={chapter.id} className="space-y-1">
                        <div className="flex items-center justify-between px-2 py-1 text-[11px] font-semibold text-slate-400">
                          <span>
                            {chapter.number} · {chapter.title}
                          </span>
                          <span className="font-mono text-[10px] text-slate-600">
                            {chapter.sections.length} 节
                          </span>
                        </div>
                        <div className="space-y-0.5">
                          {chapter.sections.map((sec) => {
                            const isActive = currentRoute === sec.route;
                            const mastered = isSectionMastered(progressMap[sec.id]);
                            return (
                              <button
                                key={sec.id}
                                type="button"
                                onClick={() => handleSelectSection(sec.route)}
                                className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                                  isActive
                                    ? 'bg-cyan-500/15 font-semibold text-cyan-200 ring-1 ring-cyan-500/40'
                                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2">
                                  <span className="w-6 shrink-0 font-mono text-[11px] text-cyan-400">
                                    {sec.code}
                                  </span>
                                  <span className="truncate">{sec.title}</span>
                                </span>
                                <span className="flex shrink-0 items-center gap-1.5">
                                  {sec.sourceScope === 'extension' && (
                                    <span className="rounded bg-violet-500/15 px-1.5 py-0.5 text-[10px] text-violet-300">
                                      补充
                                    </span>
                                  )}
                                  {mastered && (
                                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/sandbox')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                currentRoute === '/sandbox'
                  ? 'bg-cyan-500/15 text-cyan-200 ring-1 ring-cyan-500/40'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <FlaskConical className="h-4 w-4" />
              <span>自由实验室</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/practice')}
              className={`relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                currentRoute === '/practice'
                  ? 'bg-cyan-500/15 text-cyan-200 ring-1 ring-cyan-500/40'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              <span>练习与错题本</span>
              {dueCount > 0 && (
                <span className="ml-1 rounded-full bg-rose-500 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                  {dueCount}
                </span>
              )}
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <NotebookPen className="h-3.5 w-3.5 text-cyan-400" />
            <span>随堂笔记</span>
          </button>
        </div>

        {/* Mobile nav */}
        <div className="flex gap-1 overflow-x-auto border-t border-slate-800/70 px-3 py-2 md:hidden">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
              currentRoute === '/' ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400'
            }`}
          >
            <Home className="h-3.5 w-3.5" />
            <span>课程目录</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(activeSectionMeta ? activeSectionMeta.route : '/learn/1.1')}
            className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
              currentRoute.startsWith('/learn/') ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>{activeSectionMeta ? `§${activeSectionMeta.code}` : '开始 1.1'}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/sandbox')}
            className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
              currentRoute === '/sandbox' ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400'
            }`}
          >
            <FlaskConical className="h-3.5 w-3.5" />
            <span>实验室</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/practice')}
            className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
              currentRoute === '/practice' ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>练习与错题{dueCount > 0 ? `(${dueCount})` : ''}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">{children}</main>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-800/60 py-5 text-center text-[11px] text-slate-600">
        Linear Algebra Lab · 同济第七版 1–5 章全课程 · MIT
      </footer>

      {/* Study Note Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-[#0b1120] p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">
                  随堂笔记（{activeSection === 'global' ? '全局备忘' : `第 ${activeSection} 节`}）
                </h3>
                <p className="text-[11px] text-slate-400">自动保存至本地 IndexedDB，支持 JSON 备份</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <textarea
              value={noteContent}
              onChange={(e) => saveNote(activeSection, e.target.value)}
              placeholder="在这里记录你的直觉感悟、公式口诀或解题踩坑总结..."
              className="mt-4 flex-1 resize-none rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 text-sm leading-relaxed text-slate-200 outline-none focus:border-cyan-500/60"
            />
          </div>
        </div>
      )}
    </div>
  );
};
