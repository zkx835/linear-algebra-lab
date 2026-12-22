import { describe, expect, it } from 'vitest';
import { matAdjugate, matDet, matFrom, matMul, matPow, matTranspose } from '@/math/matrix';
import { matRank } from '@/math/rref';
import { qToString } from '@/math/rational';
import { MODULE_2_2_EXERCISES, MODULE_2_2_QUIZ } from '@/data/module2_2';
import { MODULE_3_2_EXERCISES, MODULE_3_2_QUIZ } from '@/data/module3_2';

/**
 * 内容答案校验：用精确有理数内核重新计算题库中的标准答案，
 * 防止人工编写题目时出现计算错误（教学内容零容错）。
 */
const find = <T extends { id: string }>(list: T[], id: string): T => {
  const item = list.find((x) => x.id === id);
  if (!item) throw new Error(`missing ${id}`);
  return item;
};

const toStr = (M: ReturnType<typeof matFrom>) => M.map((r) => r.map(qToString));

describe('2.2 题库答案校验', () => {
  it('ex-2-2-2 分数矩阵乘法', () => {
    const q = find(MODULE_2_2_EXERCISES, 'ex-2-2-2');
    if (q.type !== 'matrix') throw new Error('type');
    const A = matFrom([
      ['1/3', '2/3'],
      ['-1/2', '3'],
    ]);
    const B = matFrom([
      ['3', '-6'],
      ['3/2', '1'],
    ]);
    expect(toStr(matMul(A, B))).toEqual(q.expected.map((r) => r.map(String)));
  });

  it('ex-2-2-4 二阶伴随矩阵', () => {
    const q = find(MODULE_2_2_EXERCISES, 'ex-2-2-4');
    if (q.type !== 'matrix') throw new Error('type');
    const A = matFrom([
      [3, -5],
      [1, 2],
    ]);
    expect(toStr(matAdjugate(A))).toEqual(q.expected.map((r) => r.map(String)));
  });

  it('quiz-2-2-2 秩 1 矩阵幂次 (A^4)_11', () => {
    const q = find(MODULE_2_2_QUIZ, 'quiz-2-2-2');
    if (q.type !== 'scalar') throw new Error('type');
    const alpha = matFrom([[1], [-1], [2]]);
    const beta = matFrom([[2], [1], [1]]);
    const A = matMul(alpha, matTranspose(beta));
    expect(qToString(matPow(A, 4)[0][0])).toBe(String(q.expected));
  });

  it('|kA| 与 |A*| 公式链（以具体矩阵验证）', () => {
    // 取 |A| = -2 的 3 阶矩阵验证 |2A*| = 32
    const A = matFrom([
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, -2],
    ]);
    const twoAdj = matAdjugate(A).map((r) => r.map((x) => x.mul(2)));
    expect(qToString(matDet(twoAdj))).toBe('32');
  });
});

describe('3.2 题库答案校验', () => {
  it('ex-3-2-1 求秩', () => {
    const q = find(MODULE_3_2_EXERCISES, 'ex-3-2-1');
    if (q.type !== 'scalar') throw new Error('type');
    const A = matFrom([
      [1, 2, -1, 1],
      [2, 4, -2, 2],
      [1, 3, 0, 2],
    ]);
    expect(matRank(A)).toBe(Number(q.expected));
  });

  it('quiz-3-2-1 求秩', () => {
    const q = find(MODULE_3_2_QUIZ, 'quiz-3-2-1');
    if (q.type !== 'scalar') throw new Error('type');
    const A = matFrom([
      [0, 0, 1, 2],
      [0, 0, 2, 4],
      [1, 3, 0, 1],
      [2, 6, 1, 4],
    ]);
    expect(matRank(A)).toBe(Number(q.expected));
  });

  it('exam-3-2-2 参数 t：仅 t = -2 使 R(A) = 2', () => {
    const build = (t: number) =>
      matFrom([
        [1, -2, 3 * t],
        [-1, 2 * t, -3],
        [t, -2, 3],
      ]);
    for (const t of [-3, -2, -1, 0, 1, 2, 3]) {
      const expectedDet = -6 * t ** 3 + 18 * t - 12;
      expect(qToString(matDet(build(t)))).toBe(String(expectedDet));
    }
    expect(matRank(build(1))).toBe(1);
    expect(matRank(build(-2))).toBe(2);
    expect(matRank(build(-1))).toBe(3);
  });

  it('ex-3-2-2 a = -1/2 时秩为 2，a = 1 时秩为 1', () => {
    const build = (a: string) =>
      matFrom([
        ['1', a, a],
        [a, '1', a],
        [a, a, '1'],
      ]);
    expect(matRank(build('-1/2'))).toBe(2);
    expect(matRank(build('1'))).toBe(1);
  });
});
