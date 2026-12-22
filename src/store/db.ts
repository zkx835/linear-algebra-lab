import Dexie, { type EntityTable } from 'dexie';

export interface SectionProgressRecord {
  sectionId: string;
  visitedSteps: string[];
  completedExercises: string[];
  /** 新版「已掌握」汇总标记（同时要求 regularQuizPassed && coreTaskPassed）；旧版备份中仅反映常规检测 */
  quizPassed: boolean;
  quizScore: number;
  /** 常规检测是否达标（用于兼容保留旧版常规成绩） */
  regularQuizPassed?: boolean;
  regularQuizScore?: number;
  /** 新版必过核心实操任务是否独立通过（旧版备份中缺省为 false） */
  coreTaskPassed?: boolean;
  /** 进度结构版本号（2 表示启用必过核心任务门槛） */
  masteryVersion?: number;
  lastVisitedAt: number;
}

export type MistakeErrorTag = 'concept' | 'calculation' | 'edge-case' | 'logic';

export interface MistakeRecord {
  id?: number;
  problemId: string;
  sectionId: string;
  title: string;
  prompt: string;
  userAnswerSummary: string;
  expectedSummary: string;
  errorTag: MistakeErrorTag;
  note: string;
  createdAt: number;
  nextReviewAt: number;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
}

export interface StudyNoteRecord {
  sectionId: string;
  content: string;
  updatedAt: number;
}

class LinearAlgebraLabDB extends Dexie {
  progress!: EntityTable<SectionProgressRecord, 'sectionId'>;
  mistakes!: EntityTable<MistakeRecord, 'id'>;
  notes!: EntityTable<StudyNoteRecord, 'sectionId'>;

  constructor() {
    super('LinearAlgebraLabDB');
    this.version(1).stores({
      progress: 'sectionId, quizPassed, lastVisitedAt',
      mistakes: '++id, problemId, sectionId, nextReviewAt, createdAt',
      notes: 'sectionId, updatedAt',
    });
  }
}

export const db = new LinearAlgebraLabDB();

export interface ExportPayload {
  app: 'linear-algebra-lab';
  version: 1;
  exportedAt: string;
  progress: SectionProgressRecord[];
  mistakes: MistakeRecord[];
  notes: StudyNoteRecord[];
}
