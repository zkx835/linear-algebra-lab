import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { ExerciseCard, type ExerciseQuestion } from '@/components/learning/InteractiveBuildingBlocks';
import type { AppRoute } from '@/components/layout/AppShell';
import { PUBLIC_PRACTICE_QUESTIONS, getQuestionById } from '@/data/questionRegistry';
import { getSectionById } from '@/data/curriculum';
import type { ExportPayload, MistakeErrorTag, MistakeRecord } from '@/store/db';
import { useAppStore } from '@/store/useAppStore';

interface PracticePageProps {
  onNavigate: (route: AppRoute) => void;
}

type PracticeTab = 'bank' | 'mistakes' | 'backup';

const ERROR_TAG_LABELS: Record<MistakeErrorTag, string> = {
  concept: '概念混淆',
  calculation: '计算失误',
  'edge-case': '条件/增根遗漏',
  logic: '推理逻辑',
};

function formatRelativeDue(ts: number): string {
  const diff = ts - Date.now();
  if (diff <= 0) return '今日待复习';
  const hours = Math.ceil(diff / (1000 * 60 * 60));
  if (hours < 24) return `${hours} 小时后复习`;
  const days = Math.ceil(hours / 24);
  return `${days} 天后复习`;
}

const MistakeItemCard: React.FC<{
  item: MistakeRecord;
  onNavigate: (route: AppRoute) => void;
}> = ({ item, onNavigate }) => {
  const { reviewMistake, updateMistakeNote, deleteMistake } = useAppStore();
  const [note, setNote] = useState(item.note);
  const [tag, setTag] = useState<MistakeErrorTag>(item.errorTag);
  const [savedHint, setSavedHint] = useState(false);
  const [showPrevRecord, setShowPrevRecord] = useState(false);
  const [redoPassed, setRedoPassed] = useState(false);

  const sourceQuestion = useMemo(() => getQuestionById(item.problemId), [item.problemId]);

  const isDue = item.nextReviewAt <= Date.now();
  const sectionMeta = getSectionById(item.sectionId);
  const sectionRoute: AppRoute | null = sectionMeta ? sectionMeta.route : null;

  const handleSaveMeta = async () => {
    if (item.id === undefined) return;
    await updateMistakeNote(item.id, note, tag);
    setSavedHint(true);
    setTimeout(() => setSavedHint(false), 1500);
  };

  const handleRedoResult = (ok: boolean) => {
    setRedoPassed(ok);
  };

  return (
    <div className="min-w-0 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="shrink-0 rounded-md bg-slate-800 px-2 py-0.5 font-mono text-xs text-cyan-300">
            §{item.sectionId}
          </span>
          <h4 className="min-w-0 break-words text-sm font-semibold text-white">{item.title}</h4>
          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              isDue
                ? 'bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/30'
                : 'bg-emerald-500/15 text-emerald-300'
            }`}
          >
            <Clock className="h-3 w-3" />
            {formatRelativeDue(item.nextReviewAt)}
          </span>
          {redoPassed && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
              <CheckCircle2 className="h-3 w-3" /> 本次重做正确
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {sectionRoute && (
            <button
              type="button"
              onClick={() => onNavigate(sectionRoute)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-cyan-300 hover:border-cyan-500/50"
            >
              回看讲义 <ExternalLink className="h-3 w-3" />
            </button>
          )}
          <button
            type="button"
            onClick={() => item.id !== undefined && void deleteMistake(item.id)}
            className="rounded-lg border border-slate-800 p-1.5 text-slate-400 hover:border-rose-500/40 hover:text-rose-300"
            title="移出错题本"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Full restored question + inline redo UI (answer & explanation collapsed by default) */}
      {sourceQuestion ? (
        <div className="min-w-0 rounded-xl border border-slate-800/90 bg-slate-950/50 p-3.5 sm:p-4">
          <ExerciseCard
            question={sourceQuestion}
            index={0}
            redoMode
            onResult={handleRedoResult}
          />
        </div>
      ) : (
        <p className="text-sm leading-relaxed text-slate-300">{item.prompt}</p>
      )}

      {/* Collapsed previous wrong submission & reference summary (hidden by default!) */}
      <div className="min-w-0">
        <button
          type="button"
          onClick={() => setShowPrevRecord((v) => !v)}
          className="inline-flex items-center gap-1 text-xs text-slate-400 transition hover:text-slate-200"
        >
          {showPrevRecord ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
          <span>{showPrevRecord ? '收起上次错题记录与参考答案' : '展开上次错误提交与参考答案'}</span>
        </button>

        {showPrevRecord && (
          <div className="mt-2 grid gap-2 text-xs sm:grid-cols-2">
            <div className="min-w-0 rounded-xl border border-rose-500/25 bg-rose-500/10 p-3 text-rose-100">
              <div className="font-semibold text-rose-300">上次错误提交</div>
              <div className="mt-1 break-all font-mono">{item.userAnswerSummary}</div>
            </div>
            <div className="min-w-0 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-emerald-100">
              <div className="font-semibold text-emerald-300">参考答案摘要</div>
              <div className="mt-1 break-all font-mono">{item.expectedSummary}</div>
            </div>
          </div>
        )}
      </div>

      {/* Tag & Reflection note */}
      <div className="flex flex-col gap-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3 sm:flex-row sm:items-center">
        <select
          value={tag}
          onChange={(e) => setTag(e.target.value as MistakeErrorTag)}
          className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-200 focus:border-cyan-400 focus:outline-none"
        >
          {(Object.keys(ERROR_TAG_LABELS) as MistakeErrorTag[]).map((k) => (
            <option key={k} value={k}>
              错因：{ERROR_TAG_LABELS[k]}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="记录错因复盘笔记（例如：忘了 |kA| 要提 k 的 n 次方）..."
          className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 focus:border-cyan-400 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => void handleSaveMeta()}
          className="shrink-0 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200"
        >
          {savedHint ? '已保存' : '保存复盘'}
        </button>
      </div>

      {/* SM-2 review buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
        <span className="text-[11px] text-slate-400">
          SM-2 间隔重复（已连续掌握 {item.repetitions} 次 · 当前间隔 {item.intervalDays} 天）：
        </span>
        <div className="flex flex-wrap gap-1.5">
          {[
            { q: 1, label: '仍不会 (重来)', cls: 'border-rose-500/40 text-rose-200 hover:bg-rose-500/20' },
            { q: 3, label: '有点模糊', cls: 'border-amber-500/40 text-amber-200 hover:bg-amber-500/20' },
            { q: 4, label: '顺利想起', cls: 'border-cyan-500/40 text-cyan-200 hover:bg-cyan-500/20' },
            { q: 5, label: '完全掌握', cls: 'border-emerald-500/40 text-emerald-200 hover:bg-emerald-500/20' },
          ].map((btn) => (
            <button
              key={btn.q}
              type="button"
              onClick={() => item.id !== undefined && void reviewMistake(item.id, btn.q)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${btn.cls}`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const PracticePage: React.FC<PracticePageProps> = ({ onNavigate }) => {
  const { mistakes, progressMap, exportData, importData, clearAllData } = useAppStore();
  const [tab, setTab] = useState<PracticeTab>('bank');
  const [chapterFilter, setChapterFilter] = useState<'all' | '1' | '2' | '3' | '4' | '5'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | ExerciseQuestion['type']>('all');
  const [onlyDue, setOnlyDue] = useState(false);
  const [backupMsg, setBackupMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const dueCount = mistakes.filter((m) => m.nextReviewAt <= Date.now()).length;

  const filteredQuestions = useMemo(
    () =>
      PUBLIC_PRACTICE_QUESTIONS.filter((q) => {
        if (chapterFilter !== 'all' && !q.sectionId.startsWith(`${chapterFilter}.`)) return false;
        if (typeFilter !== 'all' && q.type !== typeFilter) return false;
        return true;
      }),
    [chapterFilter, typeFilter],
  );

  const filteredMistakes = useMemo(
    () => (onlyDue ? mistakes.filter((m) => m.nextReviewAt <= Date.now()) : mistakes),
    [mistakes, onlyDue],
  );

  const publicIdSet = useMemo(() => new Set(PUBLIC_PRACTICE_QUESTIONS.map((q) => q.id)), []);
  const completedPublicTotal = Object.values(progressMap).reduce(
    (acc, p) => acc + p.completedExercises.filter((id) => publicIdSet.has(id)).length,
    0,
  );

  const handleExport = async () => {
    try {
      const payload = await exportData();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `linear-algebra-lab-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      // 延迟释放 blob URL，避免浏览器异步下载尚未读取前就失效导致下载中断
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setBackupMsg({ ok: true, text: '已导出本地学习进度、错题本与随堂笔记 JSON 文件。' });
    } catch (err) {
      setBackupMsg({ ok: false, text: err instanceof Error ? err.message : '导出失败' });
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as ExportPayload;
      await importData(parsed);
      setBackupMsg({ ok: true, text: '备份恢复成功！学习进度与错题本已同步。' });
    } catch (err) {
      setBackupMsg({ ok: false, text: err instanceof Error ? err.message : '导入文件格式无效' });
    } finally {
      e.target.value = '';
    }
  };

  const handleClear = async () => {
    if (!window.confirm('确定清空本地所有学习进度、错题本与随堂笔记吗？建议先导出备份。')) return;
    await clearAllData();
    setBackupMsg({ ok: true, text: '已清空本地所有学习数据。' });
  };

  return (
    <div className="min-w-0 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-white">练习与错题本</h1>
          <p className="mt-1 text-xs text-slate-400">
            已完成 <strong className="font-mono text-emerald-300">{completedPublicTotal}/{PUBLIC_PRACTICE_QUESTIONS.length}</strong> · 错题{' '}
            <strong className="font-mono text-amber-300">{mistakes.length}</strong>（待复习{' '}
            <strong className="font-mono text-rose-300">{dueCount}</strong>）
          </p>
        </div>

        <div className="flex flex-wrap rounded-xl border border-slate-800 bg-slate-900 p-1 text-xs">
          <button
            type="button"
            onClick={() => setTab('bank')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium transition sm:px-3.5 ${
              tab === 'bank' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            专题练习 ({PUBLIC_PRACTICE_QUESTIONS.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('mistakes')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium transition sm:px-3.5 ${
              tab === 'mistakes' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            <AlertCircle className="h-3.5 w-3.5" />
            错题本 ({mistakes.length})
            {dueCount > 0 && (
              <span className="rounded-full bg-rose-500 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                {dueCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setTab('backup')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-medium transition sm:px-3.5 ${
              tab === 'backup' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            数据备份
          </button>
        </div>
      </div>

      {/* Tab 1: Question Bank (independent exercises only — quiz questions stay exclusive to MasteryQuiz) */}
      {tab === 'bank' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-400">章节：</span>
              {(
                [
                  ['all', '全部'],
                  ['1', '第 1 章 行列式'],
                  ['2', '第 2 章 矩阵'],
                  ['3', '第 3 章 初等变换与方程组'],
                  ['4', '第 4 章 向量组'],
                  ['5', '第 5 章 相似与二次型'],
                ] as const
              ).map(([ch, label]) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChapterFilter(ch)}
                  className={`rounded-lg px-2.5 py-1 font-medium transition ${
                    chapterFilter === ch
                      ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/40'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-400">题型：</span>
              {(
                [
                  ['all', '全部'],
                  ['choice', '概念选择'],
                  ['scalar', '精确数值/分数'],
                  ['matrix', '矩阵填写'],
                  ['subspace-vectors', '非唯一向量组'],
                  ['augmented-rank', '增广矩阵求秩'],
                  ['eigenvector', '特征向量'],
                ] as const
              ).map(([t, label]) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={`rounded-lg px-2.5 py-1 font-medium transition ${
                    typeFilter === t
                      ? 'bg-violet-500/20 text-violet-200 ring-1 ring-violet-500/40'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <span className="w-full text-[11px] text-slate-500">
              掌握检测题仅在对应章节通关页作答。
            </span>
          </div>

          <div className="space-y-4">
            {filteredQuestions.map((q, idx) => (
              <ExerciseCard key={q.id} question={q} index={idx} />
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Mistakes & SM-2 */}
      {tab === 'mistakes' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-end gap-2 text-xs">
            <label className="inline-flex cursor-pointer items-center gap-2 text-slate-300">
              <input
                type="checkbox"
                checked={onlyDue}
                onChange={(e) => setOnlyDue(e.target.checked)}
                className="accent-cyan-400"
              />
              仅看今日待复习（{dueCount}）
            </label>
          </div>

          {filteredMistakes.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-10 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-400" />
              <p className="mt-3 text-sm font-medium text-white">
                {mistakes.length === 0 ? '目前还没有错题记录' : '今日待复习错题已全部清空！'}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                前往「专题练习」或课程章节做题，错题会自动同步到这里并支持完整还原重做。
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredMistakes.map((item) => (
                <MistakeItemCard key={item.id ?? item.problemId} item={item} onNavigate={onNavigate} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Backup */}
      {tab === 'backup' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 sm:p-6">
          <h2 className="text-base font-semibold text-white">纯本地数据备份与迁移（Zero-Backend）</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            本网站不依赖任何云端账号或付费 API，你的所有学习进度、错题本、SM-2 复习计划与随堂笔记均安全保存在本机浏览器的
            IndexedDB 中。你可以随时导出为 JSON 文件，在另一台设备导入继续学习。
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void handleExport()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
            >
              <Download className="h-4 w-4" />
              导出备份 JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/50"
            >
              <Upload className="h-4 w-4" />
              从 JSON 恢复备份
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={(e) => void handleImportFile(e)}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => void handleClear()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
            >
              <RotateCcw className="h-4 w-4" />
              清空本地数据
            </button>
          </div>

          {backupMsg && (
            <div
              className={`mt-4 rounded-xl border px-4 py-2.5 text-xs ${
                backupMsg.ok
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                  : 'border-rose-500/30 bg-rose-500/10 text-rose-200'
              }`}
            >
              {backupMsg.text}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PracticePage;
