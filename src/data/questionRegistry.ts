import type { ExerciseQuestion } from '@/components/learning/InteractiveBuildingBlocks';
import { ALL_DECLARATIVE_MODULES } from './chapters';
import { MODULE_2_2_EXERCISES, MODULE_2_2_QUIZ } from './module2_2';
import { MODULE_3_2_EXERCISES, MODULE_3_2_QUIZ } from './module3_2';

const DECLARATIVE_EXERCISES: ExerciseQuestion[] = ALL_DECLARATIVE_MODULES.flatMap(
  (m) => m.exercises,
);
const DECLARATIVE_QUIZZES: ExerciseQuestion[] = ALL_DECLARATIVE_MODULES.flatMap((m) => m.quiz);

/**
 * 公开专题题库：仅收录全部 25 节的独立练习题。
 * 掌握检测题（*_QUIZ）不直接暴露在公开题库中，防止提前查看解析绕过掌握检测。
 */
export const PUBLIC_PRACTICE_QUESTIONS: ExerciseQuestion[] = [
  ...MODULE_2_2_EXERCISES,
  ...MODULE_3_2_EXERCISES,
  ...DECLARATIVE_EXERCISES,
];

/**
 * 全量题目索引表（含练习题与检测题），用于在错题本中通过 problemId 完整还原题面、矩阵、公式与重做界面。
 */
const ALL_INDEXED_QUESTIONS: ExerciseQuestion[] = [
  ...MODULE_2_2_EXERCISES,
  ...MODULE_2_2_QUIZ,
  ...MODULE_3_2_EXERCISES,
  ...MODULE_3_2_QUIZ,
  ...DECLARATIVE_EXERCISES,
  ...DECLARATIVE_QUIZZES,
];

export const QUESTION_BY_ID: Record<string, ExerciseQuestion> = Object.fromEntries(
  ALL_INDEXED_QUESTIONS.map((q) => [q.id, q]),
);

export function getQuestionById(problemId: string): ExerciseQuestion | undefined {
  return QUESTION_BY_ID[problemId];
}
