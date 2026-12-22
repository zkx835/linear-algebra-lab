import type { SectionProgressRecord } from './db';

export type SectionMasteryStatus = 'mastered' | 'needs-core-task' | 'in-progress' | 'not-started';

export interface MasterySummary {
  status: SectionMasteryStatus;
  regularPassed: boolean;
  regularScore: number;
  coreTaskPassed: boolean;
}

/**
 * 统一判定任意章节的新版掌握状态（供首页、章节大纲、掌握检测页共同调用，保证三处状态严格一致）：
 * - 新版「已掌握」必须同时满足：常规检测达标 (regularPassed) 且 必过核心实操任务通过 (coreTaskPassed)。
 * - 旧版记录（未带 coreTaskPassed 或 coreTaskPassed !== true）即便 quizPassed=true / quizScore=75，
 *   也会保留阅读进度、错题与既有常规成绩，状态判定为 'needs-core-task'（待补核心任务），绝不跳过核心任务。
 */
export function getSectionMasterySummary(record?: SectionProgressRecord): MasterySummary {
  if (!record) {
    return {
      status: 'not-started',
      regularPassed: false,
      regularScore: 0,
      coreTaskPassed: false,
    };
  }

  const regularPassed =
    typeof record.regularQuizPassed === 'boolean'
      ? record.regularQuizPassed
      : Boolean(record.quizPassed);

  const regularScore =
    typeof record.regularQuizScore === 'number' ? record.regularQuizScore : record.quizScore ?? 0;

  const coreTaskPassed = record.coreTaskPassed === true;

  if (regularPassed && coreTaskPassed) {
    return { status: 'mastered', regularPassed, regularScore, coreTaskPassed };
  }
  if (regularPassed && !coreTaskPassed) {
    return { status: 'needs-core-task', regularPassed, regularScore, coreTaskPassed };
  }
  if (
    coreTaskPassed ||
    record.visitedSteps.length > 0 ||
    record.completedExercises.length > 0 ||
    regularScore > 0
  ) {
    return { status: 'in-progress', regularPassed, regularScore, coreTaskPassed };
  }

  return { status: 'not-started', regularPassed, regularScore, coreTaskPassed };
}

export function isSectionMastered(record?: SectionProgressRecord): boolean {
  return getSectionMasterySummary(record).status === 'mastered';
}

/**
 * 规范化导入或读取的进度记录：
 * - 保留所有既有阅读进度、练习记录与常规成绩；
 * - 旧版备份缺少 coreTaskPassed 时显式补为 false，防止被误认为新版已掌握。
 */
export function normalizeProgressRecord(raw: SectionProgressRecord): SectionProgressRecord {
  const regularPassed =
    typeof raw.regularQuizPassed === 'boolean' ? raw.regularQuizPassed : Boolean(raw.quizPassed);
  const regularScore =
    typeof raw.regularQuizScore === 'number' ? raw.regularQuizScore : raw.quizScore ?? 0;
  const coreTaskPassed = raw.coreTaskPassed === true;

  return {
    ...raw,
    visitedSteps: Array.isArray(raw.visitedSteps) ? raw.visitedSteps : [],
    completedExercises: Array.isArray(raw.completedExercises) ? raw.completedExercises : [],
    regularQuizPassed: regularPassed,
    regularQuizScore: regularScore,
    coreTaskPassed,
    masteryVersion: 2,
    quizPassed: regularPassed && coreTaskPassed,
    quizScore: Math.max(raw.quizScore ?? 0, regularScore),
    lastVisitedAt: raw.lastVisitedAt ?? Date.now(),
  };
}
