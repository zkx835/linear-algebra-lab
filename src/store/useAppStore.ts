import { create } from 'zustand';
import {
  db,
  type ExportPayload,
  type MistakeErrorTag,
  type MistakeRecord,
  type SectionProgressRecord,
  type StudyNoteRecord,
} from './db';
import { normalizeProgressRecord } from './mastery';

/**
 * Standard SM-2 spaced repetition calculation.
 * quality: 0 (total blackout) to 5 (perfect recall).
 */
export function computeSM2(
  prev: Pick<MistakeRecord, 'intervalDays' | 'easeFactor' | 'repetitions'>,
  quality: number,
  now = Date.now(),
): Pick<MistakeRecord, 'intervalDays' | 'easeFactor' | 'repetitions' | 'nextReviewAt'> {
  const q = Math.max(0, Math.min(5, Math.round(quality)));
  let { intervalDays, easeFactor, repetitions } = prev;

  if (q < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }
    repetitions += 1;
  }

  easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  const nextReviewAt = now + intervalDays * 24 * 60 * 60 * 1000;

  return { intervalDays, easeFactor, repetitions, nextReviewAt };
}

interface AppState {
  hydrated: boolean;
  progressMap: Record<string, SectionProgressRecord>;
  mistakes: MistakeRecord[];
  notesMap: Record<string, StudyNoteRecord>;

  hydrate: () => Promise<void>;
  markStepVisited: (sectionId: string, stepId: string) => Promise<void>;
  markExerciseCompleted: (sectionId: string, problemId: string) => Promise<void>;
  recordQuizResult: (
    sectionId: string,
    regularScore: number,
    regularPassed: boolean,
    coreTaskPassed?: boolean,
  ) => Promise<void>;
  recordCoreTaskPassed: (sectionId: string, passed: boolean) => Promise<void>;

  addMistake: (entry: {
    problemId: string;
    sectionId: string;
    title: string;
    prompt: string;
    userAnswerSummary: string;
    expectedSummary: string;
    errorTag?: MistakeErrorTag;
    note?: string;
  }) => Promise<void>;
  reviewMistake: (id: number, quality: number) => Promise<void>;
  updateMistakeNote: (id: number, note: string, errorTag: MistakeErrorTag) => Promise<void>;
  deleteMistake: (id: number) => Promise<void>;

  saveNote: (sectionId: string, content: string) => Promise<void>;

  exportData: () => Promise<ExportPayload>;
  importData: (payload: ExportPayload) => Promise<void>;
  clearAllData: () => Promise<void>;
}

const defaultProgress = (sectionId: string): SectionProgressRecord => ({
  sectionId,
  visitedSteps: [],
  completedExercises: [],
  quizPassed: false,
  quizScore: 0,
  regularQuizPassed: false,
  regularQuizScore: 0,
  coreTaskPassed: false,
  masteryVersion: 2,
  lastVisitedAt: Date.now(),
});

export const useAppStore = create<AppState>((set, get) => ({
  hydrated: false,
  progressMap: {},
  mistakes: [],
  notesMap: {},

  hydrate: async () => {
    if (typeof window === 'undefined') return;
    try {
      const [progressList, mistakesList, notesList] = await Promise.all([
        db.progress.toArray(),
        db.mistakes.orderBy('createdAt').reverse().toArray(),
        db.notes.toArray(),
      ]);
      const progressMap: Record<string, SectionProgressRecord> = {};
      for (const p of progressList) {
        progressMap[p.sectionId] = normalizeProgressRecord(p);
      }
      const notesMap: Record<string, StudyNoteRecord> = {};
      for (const n of notesList) notesMap[n.sectionId] = n;

      set({
        hydrated: true,
        progressMap,
        mistakes: mistakesList,
        notesMap,
      });
    } catch {
      set({ hydrated: true });
    }
  },

  markStepVisited: async (sectionId, stepId) => {
    const existing = get().progressMap[sectionId] ?? defaultProgress(sectionId);
    const visitedSteps = existing.visitedSteps.includes(stepId)
      ? existing.visitedSteps
      : [...existing.visitedSteps, stepId];
    const updated: SectionProgressRecord = {
      ...existing,
      visitedSteps,
      lastVisitedAt: Date.now(),
    };
    set((s) => ({ progressMap: { ...s.progressMap, [sectionId]: updated } }));
    await db.progress.put(updated);
  },

  markExerciseCompleted: async (sectionId, problemId) => {
    const existing = get().progressMap[sectionId] ?? defaultProgress(sectionId);
    const completedExercises = existing.completedExercises.includes(problemId)
      ? existing.completedExercises
      : [...existing.completedExercises, problemId];
    const updated: SectionProgressRecord = {
      ...existing,
      completedExercises,
      lastVisitedAt: Date.now(),
    };
    set((s) => ({ progressMap: { ...s.progressMap, [sectionId]: updated } }));
    await db.progress.put(updated);
  },

  recordQuizResult: async (sectionId, regularScore, regularPassed, coreTaskPassed) => {
    const existing = normalizeProgressRecord(
      get().progressMap[sectionId] ?? defaultProgress(sectionId),
    );
    const nextRegularPassed = Boolean(existing.regularQuizPassed) || regularPassed;
    const nextRegularScore = Math.max(existing.regularQuizScore ?? 0, regularScore);
    const nextCorePassed =
      typeof coreTaskPassed === 'boolean'
        ? Boolean(existing.coreTaskPassed) || coreTaskPassed
        : Boolean(existing.coreTaskPassed);

    const updated: SectionProgressRecord = {
      ...existing,
      regularQuizPassed: nextRegularPassed,
      regularQuizScore: nextRegularScore,
      coreTaskPassed: nextCorePassed,
      masteryVersion: 2,
      quizPassed: nextRegularPassed && nextCorePassed,
      quizScore: Math.max(existing.quizScore, nextRegularScore),
      lastVisitedAt: Date.now(),
    };
    set((s) => ({ progressMap: { ...s.progressMap, [sectionId]: updated } }));
    await db.progress.put(updated);
  },

  recordCoreTaskPassed: async (sectionId, passed) => {
    const existing = normalizeProgressRecord(
      get().progressMap[sectionId] ?? defaultProgress(sectionId),
    );
    const nextCorePassed = Boolean(existing.coreTaskPassed) || passed;
    const nextRegularPassed = Boolean(existing.regularQuizPassed);
    const updated: SectionProgressRecord = {
      ...existing,
      coreTaskPassed: nextCorePassed,
      masteryVersion: 2,
      quizPassed: nextRegularPassed && nextCorePassed,
      lastVisitedAt: Date.now(),
    };
    set((s) => ({ progressMap: { ...s.progressMap, [sectionId]: updated } }));
    await db.progress.put(updated);
  },

  addMistake: async (entry) => {
    const now = Date.now();
    // Avoid duplicating exact same problem if unresolved recently, instead update it
    const existing = get().mistakes.find((m) => m.problemId === entry.problemId);
    if (existing && existing.id !== undefined) {
      const updated: MistakeRecord = {
        ...existing,
        userAnswerSummary: entry.userAnswerSummary,
        expectedSummary: entry.expectedSummary,
        errorTag: entry.errorTag ?? existing.errorTag,
        nextReviewAt: now,
        repetitions: 0,
        intervalDays: 1,
      };
      await db.mistakes.put(updated);
      set((s) => ({
        mistakes: s.mistakes.map((m) => (m.id === existing.id ? updated : m)),
      }));
      return;
    }

    const record: MistakeRecord = {
      problemId: entry.problemId,
      sectionId: entry.sectionId,
      title: entry.title,
      prompt: entry.prompt,
      userAnswerSummary: entry.userAnswerSummary,
      expectedSummary: entry.expectedSummary,
      errorTag: entry.errorTag ?? 'calculation',
      note: entry.note ?? '',
      createdAt: now,
      nextReviewAt: now,
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 0,
    };
    const id = await db.mistakes.add(record);
    set((s) => ({ mistakes: [{ ...record, id }, ...s.mistakes] }));
  },

  reviewMistake: async (id, quality) => {
    const target = get().mistakes.find((m) => m.id === id);
    if (!target) return;
    const sm2 = computeSM2(target, quality);
    const updated: MistakeRecord = { ...target, ...sm2 };
    await db.mistakes.put(updated);
    set((s) => ({
      mistakes: s.mistakes.map((m) => (m.id === id ? updated : m)),
    }));
  },

  updateMistakeNote: async (id, note, errorTag) => {
    const target = get().mistakes.find((m) => m.id === id);
    if (!target) return;
    const updated: MistakeRecord = { ...target, note, errorTag };
    await db.mistakes.put(updated);
    set((s) => ({
      mistakes: s.mistakes.map((m) => (m.id === id ? updated : m)),
    }));
  },

  deleteMistake: async (id) => {
    await db.mistakes.delete(id);
    set((s) => ({ mistakes: s.mistakes.filter((m) => m.id !== id) }));
  },

  saveNote: async (sectionId, content) => {
    const record: StudyNoteRecord = {
      sectionId,
      content,
      updatedAt: Date.now(),
    };
    await db.notes.put(record);
    set((s) => ({ notesMap: { ...s.notesMap, [sectionId]: record } }));
  },

  exportData: async () => {
    const [progress, mistakes, notes] = await Promise.all([
      db.progress.toArray(),
      db.mistakes.toArray(),
      db.notes.toArray(),
    ]);
    return {
      app: 'linear-algebra-lab',
      version: 1,
      exportedAt: new Date().toISOString(),
      progress,
      mistakes,
      notes,
    };
  },

  importData: async (payload) => {
    if (payload.app !== 'linear-algebra-lab' || payload.version !== 1) {
      throw new Error('无效的备份文件格式');
    }
    const normalizedProgress = (payload.progress ?? []).map(normalizeProgressRecord);
    await db.transaction('rw', db.progress, db.mistakes, db.notes, async () => {
      await db.progress.clear();
      await db.mistakes.clear();
      await db.notes.clear();
      if (normalizedProgress.length) await db.progress.bulkPut(normalizedProgress);
      if (payload.mistakes?.length) await db.mistakes.bulkPut(payload.mistakes);
      if (payload.notes?.length) await db.notes.bulkPut(payload.notes);
    });
    await get().hydrate();
  },

  clearAllData: async () => {
    await db.transaction('rw', db.progress, db.mistakes, db.notes, async () => {
      await db.progress.clear();
      await db.mistakes.clear();
      await db.notes.clear();
    });
    set({ progressMap: {}, mistakes: [], notesMap: {} });
  },
}));
