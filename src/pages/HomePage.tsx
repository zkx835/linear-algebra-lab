import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FlaskConical,
  Play,
} from 'lucide-react';
import { CURRICULUM, getAllSections } from '@/data/curriculum';
import { getSectionMasterySummary, isSectionMastered } from '@/store/mastery';
import { useAppStore } from '@/store/useAppStore';
import type { AppRoute } from '@/components/layout/AppShell';
import { ConceptIntro } from '@/components/learning/ConceptIntro';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { progressMap, mistakes } = useAppStore();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    ch1: true,
    ch2: true,
    ch3: true,
    ch4: true,
    ch5: true,
  });

  const allSections = useMemo(() => getAllSections(), []);
  const dueCount = mistakes.filter((m) => m.nextReviewAt <= Date.now()).length;
  const masteredCount = allSections.filter((s) => isSectionMastered(progressMap[s.id])).length;

  const { continueSection, hasHistory } = useMemo(() => {
    const visitedEntries = allSections
      .map((s) => ({ section: s, progress: progressMap[s.id] }))
      .filter((entry) => entry.progress && entry.progress.lastVisitedAt > 0);
    if (visitedEntries.length > 0) {
      visitedEntries.sort(
        (a, b) => (b.progress?.lastVisitedAt ?? 0) - (a.progress?.lastVisitedAt ?? 0),
      );
      return { continueSection: visitedEntries[0].section, hasHistory: true };
    }
    const firstUnmastered = allSections.find((s) => !isSectionMastered(progressMap[s.id]));
    return { continueSection: firstUnmastered ?? allSections[0], hasHistory: false };
  }, [allSections, progressMap]);

  const toggleChapter = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const slidesCount = allSections.filter((s) => s.sourceScope === 'slides').length;
  const extensionCount = allSections.filter((s) => s.sourceScope === 'extension').length;

  return (
    <div className="mx-auto max-w-3xl space-y-10 py-4">
      {/* Minimal Hero */}
      <section className="space-y-4 border-b border-slate-800/80 pb-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">线性代数在研究什么？</h1>
          <button type="button" onClick={() => {
            const outline = document.getElementById('course-outline');
            outline?.focus({ preventScroll: true });
            outline?.scrollIntoView();
          }} className="text-sm text-cyan-300 hover:underline">跳到课程目录 ↓</button>
        </div>
        <ConceptIntro id="home" />

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => onNavigate(continueSection.route)}
            className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>
              {hasHistory
                ? `继续学习：${continueSection.code} ${continueSection.title}`
                : '从 1.1 开始学习'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>

          {hasHistory && continueSection.id !== '1.1' && (
            <button
              type="button"
              onClick={() => onNavigate('/learn/1.1')}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-200"
            >
              <span>1.1 从头开始</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('/sandbox')}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm text-slate-400 transition hover:text-slate-200"
          >
            <FlaskConical className="h-4 w-4 text-amber-300" />
            <span>自由实验室</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 text-xs text-slate-500">
          <span>
            已掌握 <strong className="font-mono text-slate-200">{masteredCount}/{allSections.length}</strong>
          </span>
          <span>
            待复习错题 <strong className="font-mono text-slate-200">{dueCount}</strong>
            {dueCount > 0 && (
              <button
                type="button"
                onClick={() => onNavigate('/practice')}
                className="ml-2 text-cyan-300 hover:underline"
              >
                去复习 →
              </button>
            )}
          </span>
        </div>
      </section>

      {/* Full 5-Chapter / 25-Section Course Outline */}
      <section id="course-outline" tabIndex={-1} aria-label="课程大纲" className="scroll-mt-32 space-y-3 outline-none">
        <p className="text-xs text-slate-400">同济第七版 · 1–5 章（{slidesCount} 节课件同步 + {extensionCount} 节考纲补充）</p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold tracking-wide text-slate-300">课程目录</h2>
          <div className="flex items-center gap-3 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-cyan-400/70" />
              课件同步（1.1–5.3）
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-violet-400/70" />
              考纲补充（5.4–5.7）
            </span>
          </div>
        </div>

        <div className="divide-y divide-slate-800/80 rounded-2xl border border-slate-800/90 bg-slate-900/40">
          {CURRICULUM.map((chapter) => {
            const isOpen = !!expanded[chapter.id];
            const masteredInChapter = chapter.sections.filter((s) =>
              isSectionMastered(progressMap[s.id]),
            ).length;

            return (
              <div key={chapter.id}>
                <button
                  type="button"
                  onClick={() => toggleChapter(chapter.id)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-slate-800/30"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {isOpen ? (
                      <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                    ) : (
                      <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" />
                    )}
                    <span className="shrink-0 font-mono text-xs font-semibold text-cyan-400">
                      {chapter.number}
                    </span>
                    <span className="truncate text-sm font-semibold text-white">
                      {chapter.title}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 text-xs">
                    {masteredInChapter > 0 && (
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                        {masteredInChapter}/{chapter.sections.length}
                      </span>
                    )}
                    <span className="text-slate-500">{chapter.sections.length} 节</span>
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-800/60 bg-slate-950/35 px-3 py-2">
                    {chapter.sections.map((sec) => {
                      const mastery = getSectionMasterySummary(progressMap[sec.id]);
                      const isExt = sec.sourceScope === 'extension';

                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => onNavigate(sec.route)}
                          className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition hover:bg-slate-800/50"
                        >
                          <div className="flex min-w-0 items-baseline gap-3">
                            <span
                              className={`shrink-0 font-mono text-xs font-semibold ${
                                isExt ? 'text-violet-300' : 'text-cyan-300'
                              }`}
                            >
                              {sec.code}
                            </span>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-medium text-slate-100 group-hover:text-cyan-200">
                                  {sec.title}
                                </span>
                                {isExt ? (
                                  <span className="rounded bg-violet-500/15 px-1.5 py-0.5 text-[10px] font-medium text-violet-300">
                                    考纲补充
                                  </span>
                                ) : (
                                  <span className="rounded bg-slate-800/80 px-1.5 py-0.5 text-[10px] text-slate-400">
                                    课件
                                  </span>
                                )}
                              </div>
                              <div className="mt-0.5 text-xs text-slate-500">{sec.subtitle}</div>
                            </div>
                          </div>

                          {mastery.status === 'mastered' ? (
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-emerald-300">
                              <CheckCircle2 className="h-3.5 w-3.5" /> 已掌握
                            </span>
                          ) : mastery.status === 'needs-core-task' ? (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-medium text-amber-200">
                              待补核心任务
                            </span>
                          ) : (
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-cyan-300">
                              进入{' '}
                              <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
