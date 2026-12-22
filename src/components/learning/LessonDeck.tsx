import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookMarked,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  FlaskConical,
  Hammer,
  Lightbulb,
  List,
  ListChecks,
  PenLine,
  Sigma,
  X,
} from 'lucide-react';
import { MathBlock } from '@/components/math/MathBlock';
import type { AppRoute } from '@/components/layout/AppShell';
import { getAdjacentSections, getSectionById } from '@/data/curriculum';
import { getSectionMasterySummary } from '@/store/mastery';
import { useAppStore } from '@/store/useAppStore';
import { concepts, type ConceptId } from '@/data/concepts';
import { ConceptIntro } from './ConceptIntro';

/* -------------------------------------------------------------------------- */
/* 8 个逻辑学习阶段定义                                                        */
/* -------------------------------------------------------------------------- */
export type LearningStageId =
  | 'intuition'
  | 'explore'
  | 'definition'
  | 'derivation'
  | 'examples'
  | 'methods'
  | 'practice'
  | 'mastery';

export const LEARNING_STAGES: Array<{
  id: LearningStageId;
  num: string;
  label: string;
  icon: React.ReactNode;
}> = [
  { id: 'intuition', num: '01', label: '直观理解', icon: <Eye className="h-3.5 w-3.5" /> },
  { id: 'explore', num: '02', label: '交互探索', icon: <FlaskConical className="h-3.5 w-3.5" /> },
  { id: 'definition', num: '03', label: '数学定义', icon: <BookMarked className="h-3.5 w-3.5" /> },
  { id: 'derivation', num: '04', label: '公式推导', icon: <Sigma className="h-3.5 w-3.5" /> },
  { id: 'examples', num: '05', label: '典型例题', icon: <PenLine className="h-3.5 w-3.5" /> },
  { id: 'methods', num: '06', label: '解题方法', icon: <Hammer className="h-3.5 w-3.5" /> },
  { id: 'practice', num: '07', label: '独立练习', icon: <ListChecks className="h-3.5 w-3.5" /> },
  { id: 'mastery', num: '08', label: '掌握检测', icon: <Award className="h-3.5 w-3.5" /> },
];

export interface LessonSlide {
  id: string;
  stage: LearningStageId;
  title: string;
  summary?: string;
  /** 交互实验室等需要宽画布的页面设为 true */
  wide?: boolean;
  render: () => React.ReactNode;
}

interface LessonDeckProps {
  sectionId: string;
  chapterLabel: string;
  title: string;
  subtitle: string;
  sourceNote: string;
  slides: LessonSlide[];
  /** 受控页码：-1 表示「本节大纲」封面页，0..slides.length-1 表示对应正文章节页 */
  activeIndex: number;
  onIndexChange: (index: number) => void;
  onNavigate?: (route: AppRoute) => void;
}

export const LessonDeck: React.FC<LessonDeckProps> = ({
  sectionId,
  chapterLabel,
  title,
  subtitle,
  sourceNote,
  slides,
  activeIndex,
  onIndexChange,
  onNavigate,
}) => {
  const { progressMap, markStepVisited } = useAppStore();
  const [outlineOpen, setOutlineOpen] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const sectionMeta = useMemo(() => getSectionById(sectionId), [sectionId]);
  const adjacent = useMemo(() => getAdjacentSections(sectionId), [sectionId]);
  const prerequisiteMetas = useMemo(
    () =>
      (sectionMeta?.prerequisites ?? [])
        .map((id) => getSectionById(id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [sectionMeta],
  );

  const progress = progressMap[sectionId];
  const mastery = getSectionMasterySummary(progress);
  const visited = progress?.visitedSteps ?? [];

  const isOutlineCover = activeIndex < 0;
  const currentSlide = !isOutlineCover ? slides[activeIndex] : null;
  const currentStage = currentSlide
    ? LEARNING_STAGES.find((s) => s.id === currentSlide.stage)
    : null;

  // 将所有页面按 8 个逻辑阶段分组，用于大纲封面与抽屉
  const groupedOutline = useMemo(() => {
    return LEARNING_STAGES.map((stage) => ({
      stage,
      items: slides
        .map((slide, idx) => ({ slide, idx }))
        .filter((entry) => entry.slide.stage === stage.id),
    })).filter((g) => g.items.length > 0);
  }, [slides]);

  // 记录已学页面
  useEffect(() => {
    if (currentSlide) {
      void markStepVisited(sectionId, currentSlide.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionId, currentSlide?.id]);

  const goTo = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(-1, Math.min(slides.length - 1, nextIdx));
      onIndexChange(clamped);
      setOutlineOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [onIndexChange, slides.length],
  );

  // 键盘左右键翻页（输入框内不触发）
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight' && activeIndex < slides.length - 1) {
        goTo(activeIndex + 1);
      } else if (e.key === 'ArrowLeft' && activeIndex >= 0) {
        goTo(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, goTo, slides.length]);

  const visitedCount = slides.filter((s) => visited.includes(s.id)).length;
  const firstUnvisitedIndex = slides.findIndex((s) => !visited.includes(s.id));
  const resumeIndex = firstUnvisitedIndex >= 0 ? firstUnvisitedIndex : 0;

  return (
    <div ref={topRef} className="relative">
      {/* ================================================================== */}
      {/* 视图 A：第 0 页 —— 简洁大纲封面                                      */}
      {/* ================================================================== */}
      {isOutlineCover ? (
        <div className="mx-auto max-w-3xl space-y-10 py-4">
          {/* Minimal Hero */}
          <header className="space-y-4 border-b border-slate-800/80 pb-8">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
              <span className="font-mono font-semibold text-cyan-300">{chapterLabel}</span>
              <span>·</span>
              <span>{slides.length} 页</span>
              {sectionMeta?.sourceScope === 'extension' ? (
                <span className="rounded-full bg-violet-500/15 px-2 py-0.5 text-[11px] font-medium text-violet-200 ring-1 ring-violet-500/30">
                  考纲补充
                </span>
              ) : (
                <span className="rounded-full bg-slate-800/80 px-2 py-0.5 text-[11px] text-slate-300">
                  课件同步
                </span>
              )}
              {mastery.status === 'mastered' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" /> 已掌握
                </span>
              )}
              {mastery.status === 'needs-core-task' && (
                <button
                  type="button"
                  onClick={() => goTo(slides.length - 1)}
                  className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-amber-200 ring-1 ring-amber-400/40 hover:bg-amber-500/25"
                >
                  待补核心任务（旧版常规成绩 {mastery.regularScore}%）→
                </button>
              )}
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h1>
            {Object.hasOwn(concepts, sectionId) && <ConceptIntro key={sectionId} id={sectionId as ConceptId} />}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => goTo(0)}
                className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <span>{visitedCount > 0 ? '从头开始' : '开始学习'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {visitedCount > 0 && resumeIndex > 0 && (
                <button
                  type="button"
                  onClick={() => goTo(resumeIndex)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-200"
                >
                  <span>继续第 {resumeIndex + 1} 页</span>
                </button>
              )}

              <span className="ml-auto font-mono text-xs text-slate-500">
                {visitedCount} / {slides.length}
              </span>
            </div>

            {(prerequisiteMetas.length > 0 || (onNavigate && (adjacent.prev || adjacent.next))) && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-slate-400">
                <div className="flex flex-wrap items-center gap-1.5">
                  {prerequisiteMetas.length > 0 && (
                    <>
                      <span className="text-slate-500">前置知识：</span>
                      {prerequisiteMetas.map((pre) => (
                        <button
                          key={pre.id}
                          type="button"
                          onClick={() => onNavigate?.(pre.route)}
                          className="rounded-lg border border-slate-800 bg-slate-900/70 px-2 py-0.5 text-[11px] text-cyan-300 transition hover:border-cyan-500/40 hover:text-cyan-200"
                        >
                          §{pre.code} {pre.title}
                        </button>
                      ))}
                    </>
                  )}
                </div>
                {onNavigate && (
                  <div className="flex items-center gap-2">
                    {adjacent.prev && (
                      <button
                        type="button"
                        onClick={() => onNavigate(adjacent.prev!.route)}
                        className="inline-flex items-center gap-1 text-slate-400 transition hover:text-white"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span>上一节 {adjacent.prev.code}</span>
                      </button>
                    )}
                    {adjacent.prev && adjacent.next && <span className="text-slate-700">|</span>}
                    {adjacent.next && (
                      <button
                        type="button"
                        onClick={() => onNavigate(adjacent.next!.route)}
                        className="inline-flex items-center gap-1 text-cyan-300 transition hover:text-cyan-200"
                      >
                        <span>下一节 {adjacent.next.code}</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </header>

          {/* Structured Logical Outline */}
          <section aria-label="本节大纲" className="space-y-5">
            {subtitle && <p className="text-sm leading-relaxed text-slate-400">{subtitle}</p>}
            <div className="flex items-baseline justify-between">
              <h2 className="text-sm font-semibold tracking-wide text-slate-300">大纲</h2>
              {sourceNote && <span className="text-xs text-slate-500">{sourceNote}</span>}
            </div>

            <div className="space-y-6">
              {groupedOutline.map(({ stage, items }) => (
                <div key={stage.id} className="grid gap-3 sm:grid-cols-[140px_1fr]">
                  <div className="flex items-center gap-2 self-start pt-1.5 text-xs font-semibold text-slate-400">
                    <span className="font-mono text-cyan-400/80">{stage.num}</span>
                    <span>{stage.label}</span>
                  </div>
                  <div className="divide-y divide-slate-800/70 rounded-2xl border border-slate-800/80 bg-slate-900/40">
                    {items.map(({ slide, idx }) => {
                      const isDone = visited.includes(slide.id);
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => goTo(idx)}
                          className="group flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition first:rounded-t-2xl last:rounded-b-2xl hover:bg-slate-800/40"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-5 font-mono text-xs text-slate-500 group-hover:text-cyan-300">
                              {idx + 1}.
                            </span>
                            <div>
                              <div className="text-sm font-medium text-slate-200 group-hover:text-white">
                                {slide.title}
                              </div>
                              {slide.summary && (
                                <div className="mt-0.5 text-xs text-slate-500">{slide.summary}</div>
                              )}
                            </div>
                          </div>
                          {isDone ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400/80" />
                          ) : (
                            <ChevronRight className="h-4 w-4 shrink-0 text-slate-600 transition group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        /* ================================================================== */
        /* 视图 B：第 1..N 页 —— 极简专注单页模式                              */
        /* ================================================================== */
        <div className={`mx-auto min-w-0 transition-all ${currentSlide?.wide ? 'max-w-5xl' : 'max-w-3xl'}`}>
          {/* Slim top bar: Outline toggle + breadcrumb + progress */}
          <div className="mb-8 space-y-3">
            <div className="flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOutlineOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 font-medium text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-200"
                >
                  <List className="h-3.5 w-3.5 text-cyan-400" />
                  <span>大纲</span>
                </button>
                <button
                  type="button"
                  onClick={() => goTo(-1)}
                  className="hidden text-slate-500 transition hover:text-slate-300 sm:inline"
                >
                  {title}
                </button>
                {currentStage && (
                  <>
                    <span className="hidden text-slate-600 sm:inline">/</span>
                    <span className="inline-flex items-center gap-1 text-cyan-300">
                      <span className="font-mono">{currentStage.num}</span>
                      <span>{currentStage.label}</span>
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-3 text-slate-400">
                <span className="font-mono text-xs text-slate-300">
                  {activeIndex + 1} / {slides.length}
                </span>
              </div>
            </div>

            {/* Thin progress bar */}
            <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800/80">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 transition-all duration-300"
                style={{ width: `${((activeIndex + 1) / slides.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Focused Single-Page Canvas */}
          {currentSlide && (
            <article key={currentSlide.id} className="animate-page-enter min-h-[52vh] min-w-0 space-y-6">
              <header className="min-w-0">
                <h1 className="break-words text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {currentSlide.title}
                </h1>
              </header>

              <div className="min-w-0">{currentSlide.render()}</div>
            </article>
          )}

          {/* Slim Bottom Pager */}
          <nav
            aria-label="翻页导航"
            className="mt-12 grid grid-cols-2 items-stretch gap-2.5 border-t border-slate-800/80 pt-6 sm:flex sm:items-center sm:justify-between sm:gap-4"
          >
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              className="group inline-flex min-w-0 items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2.5 text-left text-xs text-slate-300 transition hover:border-slate-600 hover:text-white sm:px-4"
            >
              <ChevronLeft className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:-translate-x-0.5 group-hover:text-white" />
              <div className="min-w-0 flex-1">
                <div className="text-[10px] text-slate-500">
                  {activeIndex === 0 ? '返回' : '上一页'}
                </div>
                <div className="truncate font-medium sm:max-w-[220px]">
                  {activeIndex === 0 ? '本节大纲' : slides[activeIndex - 1].title}
                </div>
              </div>
            </button>

            {activeIndex < slides.length - 1 ? (
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                className="group inline-flex min-w-0 items-center justify-end gap-2 rounded-xl bg-cyan-400 px-3 py-2.5 text-right text-xs font-semibold text-slate-950 transition hover:bg-cyan-300 sm:px-5"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-normal text-slate-800">下一页</div>
                  <div className="truncate sm:max-w-[240px]">
                    {slides[activeIndex + 1].title}
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" />
              </button>
            ) : adjacent.next && onNavigate ? (
              <div className="flex min-w-0 items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => goTo(-1)}
                  className="hidden items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:text-white sm:inline-flex"
                >
                  <span>本节大纲</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(adjacent.next!.route)}
                  className="group inline-flex min-w-0 items-center justify-end gap-2 rounded-xl bg-emerald-400 px-3 py-2.5 text-right text-xs font-semibold text-slate-950 transition hover:bg-emerald-300 sm:px-5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-normal text-slate-800">进入下一节</div>
                    <div className="truncate sm:max-w-[220px]">
                      {adjacent.next.code} {adjacent.next.title}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => goTo(-1)}
                className="inline-flex min-w-0 items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25 sm:px-5"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span className="truncate">返回本节大纲</span>
              </button>
            )}
          </nav>
        </div>
      )}

      {/* ================================================================== */}
      {/* 随时可唤出的滑出式大纲目录抽屉                                       */}
      {/* ================================================================== */}
      {outlineOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/55 backdrop-blur-xs"
          onClick={() => setOutlineOpen(false)}
        >
          <aside
            className="flex h-full w-full max-w-sm flex-col border-r border-slate-800 bg-[#0b1120] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <div>
                <div className="font-mono text-[11px] text-cyan-400">{chapterLabel}</div>
                <h2 className="text-sm font-bold text-white">{title} · 大纲</h2>
              </div>
              <button
                type="button"
                onClick={() => setOutlineOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4">
              <button
                type="button"
                onClick={() => goTo(-1)}
                className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:border-cyan-500/40 hover:text-cyan-200"
              >
                <span>返回大纲封面总览</span>
                <span className="font-mono text-[11px] text-slate-500">
                  {visitedCount}/{slides.length}
                </span>
              </button>

              {groupedOutline.map(({ stage, items }) => (
                <div key={stage.id} className="space-y-1.5">
                  <div className="flex items-center gap-2 px-2 text-[11px] font-semibold text-slate-400">
                    <span className="font-mono text-cyan-400/80">{stage.num}</span>
                    <span>{stage.label}</span>
                  </div>
                  <div className="space-y-0.5">
                    {items.map(({ slide, idx }) => {
                      const active = idx === activeIndex;
                      const done = visited.includes(slide.id);
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => goTo(idx)}
                          className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                            active
                              ? 'bg-cyan-500/15 font-semibold text-cyan-200 ring-1 ring-cyan-500/40'
                              : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                          }`}
                        >
                          <span className="flex items-center gap-2 truncate">
                            <span className="w-4 font-mono text-[11px] text-slate-500">
                              {idx + 1}.
                            </span>
                            <span className="truncate">{slide.title}</span>
                          </span>
                          {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 极简讲义排版原语（留白充足，去冗余边框）                                     */
/* -------------------------------------------------------------------------- */
export const Prose: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="space-y-4 text-[15px] leading-8 text-slate-300">{children}</div>
);

export const GeoIntuitionBlock: React.FC<{
  title?: string;
  children: React.ReactNode;
  math?: string;
}> = ({ title = '几何意义', children, math }) => (
  <div className="min-w-0 rounded-2xl border border-cyan-500/25 border-l-4 border-l-cyan-400 bg-cyan-500/[0.06] p-4 sm:p-5">
    <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-cyan-300">
      <Eye className="h-3.5 w-3.5 shrink-0" />
      <span>{title}</span>
    </div>
    <div className="mt-2 break-words text-sm leading-7 text-slate-200">{children}</div>
    {math && (
      <div className="mt-2.5 min-w-0 rounded-xl bg-slate-950/65 px-3 py-2">
        <MathBlock display math={math} />
      </div>
    )}
  </div>
);

export const DefinitionBlock: React.FC<{
  label?: string;
  title: string;
  children: React.ReactNode;
  math?: string;
}> = ({ label, title, children, math }) => (
  <div className="min-w-0 rounded-2xl border border-slate-800 bg-slate-900/50 p-4 sm:p-6">
    {label && <div className="text-xs font-semibold tracking-wider text-cyan-300">{label}</div>}
    <h3 className="mt-1 text-base font-semibold text-white">{title}</h3>
    <div className="mt-2.5 break-words text-[15px] leading-7 text-slate-300">{children}</div>
    {math && (
      <div className="mt-4 min-w-0 rounded-xl bg-slate-950/70 px-3 py-2.5 sm:px-4">
        <MathBlock display math={math} />
      </div>
    )}
  </div>
);

export const PitfallNote: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <div className="flex gap-3 rounded-2xl border border-rose-500/25 bg-rose-500/[0.06] p-4">
    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
    <div>
      <div className="text-sm font-semibold text-rose-200">{title}</div>
      <div className="mt-1 text-xs leading-6 text-slate-300">{children}</div>
    </div>
  </div>
);

export const GuidedPrompt: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.05] px-4 py-3">
    <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-200">
      <Lightbulb className="h-3.5 w-3.5" /> 观察指引
    </div>
    <ul className="mt-1.5 space-y-1 text-xs leading-6 text-slate-300">
      {items.map((item, i) => (
        <li key={i}>• {item}</li>
      ))}
    </ul>
  </div>
);

export interface MethodTabItem {
  id: string;
  shortTitle: string;
  title: string;
  when: string;
  steps: Array<{ text: string; math?: string }>;
  tip?: string;
}

/** 一次只展示一种解题方法，避免四张卡片堆在同一页 */
export const MethodTabs: React.FC<{ items: MethodTabItem[] }> = ({ items }) => {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');
  const current = items.find((i) => i.id === activeId) ?? items[0];
  if (!current) return null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {items.length > 1 && items.map((item, idx) => {
          const active = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                active
                  ? 'bg-violet-400/20 text-violet-100 ring-1 ring-violet-400/50'
                  : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              {idx + 1}. {item.shortTitle}
            </button>
          );
        })}
      </div>

      <div key={current.id} className="animate-page-enter min-w-0 rounded-2xl border border-slate-800 bg-slate-900/55 p-4 sm:p-6">
        <h3 className="text-base font-semibold text-white">{items.length === 1 ? current.shortTitle : current.title}</h3>
        <p className="mt-1 text-xs text-slate-400">适用场景：{current.when}</p>
        <ol className="mt-5 space-y-3.5">
          {current.steps.map((s, i) => (
            <li key={i} className="flex min-w-0 gap-3 text-sm text-slate-200">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/20 font-mono text-[11px] font-semibold text-violet-200">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <span className="leading-6">{s.text}</span>
                {s.math && <MathBlock display math={s.math} />}
              </div>
            </li>
          ))}
        </ol>
        {current.tip && (
          <div className="mt-5 rounded-xl bg-slate-950/60 px-4 py-3 text-xs leading-6 text-amber-200">
            <strong>口诀 / 提醒：</strong>
            {current.tip}
          </div>
        )}
      </div>
    </div>
  );
};
