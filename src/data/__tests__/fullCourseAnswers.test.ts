import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { CURRICULUM, getAdjacentSections, getAllSections } from '@/data/curriculum';
import { ALL_DECLARATIVE_MODULES, SECTION_MODULES } from '@/data/chapters';
import { PUBLIC_PRACTICE_QUESTIONS, QUESTION_BY_ID, getQuestionById } from '@/data/questionRegistry';
import { matDet, matFrom, matInverse, matMul } from '@/math/matrix';
import { toRREF } from '@/math/rref';
import { gradeEigenvector, gradeScalar, gradeSubspaceAnswer } from '@/math/grader';
import { q, qEquals } from '@/math/rational';
import { guidedExamples } from '@/data/guidedExamples';

describe('Full-Course v1 (1.1–5.7) structural & registry integrity', () => {
  it('每节依次包含八个学习环节，掌握检测必须包含实际计算', () => {
    const keys = new Set<string>();
    for (const section of ALL_DECLARATIVE_MODULES) {
      const stages = section.slides.map(slide => slide.stage);
      expect([...new Set(stages)], section.sectionId).toEqual([
        'intuition', 'explore', 'definition', 'derivation', 'examples', 'methods', 'practice', 'mastery',
      ]);
      expect(new Set(section.slides.map(slide => slide.id)).size).toBe(section.slides.length);
      expect(section.quiz.filter(question => question.type === 'choice').length)
        .toBeLessThan(Math.ceil(section.quiz.length * 0.75));
      for (const question of [...section.quiz, ...section.exercises]) {
        if (question.type !== 'choice') continue;
        keys.add(question.correctId);
        expect(question.options.filter(option => option.id === question.correctId)).toHaveLength(1);
      }
    }
    expect(keys).toEqual(new Set(['a', 'b', 'c', 'd']));
  });

  it('章节公式、分步推导、例题和检测题均可由 KaTeX 渲染', () => {
    function verify(value: unknown, path: string) {
      if (typeof value === 'string') {
        const formulas = /\.(math|formula|[a-z]*latex)$/i.test(path)
          ? [value]
          : [...value.matchAll(/\$([^$]+)\$/g)].map(match => match[1]);
        for (const formula of formulas) {
          expect(() => katex.renderToString(formula, { throwOnError: true, strict: false }), path).not.toThrow();
        }
      } else if (value && typeof value === 'object') {
        for (const [key, child] of Object.entries(value)) verify(child, path + '.' + key);
      }
    }
    for (const section of ALL_DECLARATIVE_MODULES) verify(section.slides, section.sectionId);
    for (const [id, example] of Object.entries(guidedExamples)) {
      verify({ math: example.problem, formula: example.check }, id);
      for (const step of example.steps) verify({ ...step, math: step.result }, id);
    }
  });

  it('含参跟算的两个临界点和一般值与增广矩阵的秩一致', () => {
    const steps = guidedExamples['parameter-cases'].steps;
    const classify = (a: number) => {
      const aug = matFrom([[1, 1, 1], [1, a * a - 3 * a + 3, a]]);
      return [toRREF(aug.map(row => row.slice(0, 2))).rank, toRREF(aug).rank];
    };
    expect(classify(1)).toEqual([1, 1]);
    expect(classify(2)).toEqual([1, 2]);
    expect(classify(4)).toEqual([2, 2]);
    expect(steps.map(step => step.answer)).toEqual([3 - 1, 1 - 1, 2 - 1, 1 / (4 - 2)]);
    expect(gradeScalar('1/2', steps[3].answer).correct).toBe(true);
  });

  it('四元方程的两次消元、特解与两个变化方向都能代回原方程', () => {
    const a = [[1, 1, -1, 2], [2, 2, -1, 3], [1, 1, 1, 0]];
    const b = [1, 3, 3];
    const aug = matFrom(a.map((row, i) => [...row, b[i]]));
    expect(toRREF(aug).result).toEqual(matFrom([[1,1,0,1,2], [0,0,1,-1,1], [0,0,0,0,0]]));
    const [x, dx, dz, last] = guidedExamples['affine-solution'].steps.map(step => step.answer);
    const solutions = matFrom([[x, dx, -1, last], [0, 1, 0, 2], [1, 0, dz, 0], [0, 0, 1, -1]]);
    expect(matMul(matFrom(a), solutions)).toEqual(matFrom(b.map(value => [value, 0, 0, value])));
  });

  it('正交化的投影系数、内积和长度平方可独立复算', () => {
    const u = [-1, 1, 0];
    const v = [-1, 0, 1];
    const dot = (a: number[], b: number[]) => a.reduce((total, x, i) => total + x * b[i], 0);
    const c = dot(u, v) / dot(u, u);
    const w = v.map((x, i) => 2 * (x - c * u[i]));
    expect(guidedExamples['orthogonal-pair'].steps.map(step => step.answer))
      .toEqual([dot(u, v), c, dot(u, w), dot(w, w)]);
    expect(dot(u, w)).toBe(0);
    expect(dot(w, [1, 1, 1])).toBe(0);
  });

  it('新题接受换基与非零倍数，拒绝特解混入、重复方向和零向量', () => {
    const check = (id: string, vectors: string[][]) => {
      const question = getQuestionById(id);
      if (question?.type !== 'subspace-vectors' || question.mode !== 'fundamental-solution') {
        throw new Error(id);
      }
      expect(vectors.length).toBe(question.vectorCount);
      expect(vectors.every(v => v.length === question.vectorDim)).toBe(true);
      return gradeSubspaceAnswer(vectors, { mode: question.mode, A: question.matrixData }).correct;
    };
    const u = ['-4', '2', '0', '0'];
    expect(check('ex-4-5-3', [u, ['-1', '1', '-2', '1']])).toBe(true);
    expect(check('ex-4-5-3', [u, ['3', '0', '5', '0']])).toBe(false);
    expect(check('ex-4-5-3', [u, u])).toBe(false);
    expect(check('ex-5-4-3', [['-1/2', '1', '-1/2']])).toBe(true);
    expect(check('ex-5-4-3', [['0', '0', '0']])).toBe(false);
    expect(check('ex-5-4-3', [['1', '0', '-1']])).toBe(false);
  });

  it('covers all 25 sections with slides (1.1–5.3) and extension (5.4–5.7) scope tags', () => {
    const all = getAllSections();
    expect(all).toHaveLength(25);
    expect(CURRICULUM).toHaveLength(5);

    const slidesScope = all.filter((s) => s.sourceScope === 'slides');
    const extScope = all.filter((s) => s.sourceScope === 'extension');
    expect(slidesScope).toHaveLength(21);
    expect(extScope.map((s) => s.id)).toEqual(['5.4', '5.5', '5.6', '5.7']);

    for (const sec of all) {
      expect(sec.status).toBe('ready');
      expect(sec.route).toBe(`/learn/${sec.id}`);
      if (sec.id !== '2.2' && sec.id !== '3.2') {
        expect(SECTION_MODULES[sec.id]).toBeDefined();
      }
    }
    expect(ALL_DECLARATIVE_MODULES).toHaveLength(23);
  });

  it('connects adjacent navigation continuously from 1.1 through 5.7', () => {
    const first = getAdjacentSections('1.1');
    expect(first.prev).toBeNull();
    expect(first.next?.id).toBe('1.2');

    const across22 = getAdjacentSections('2.2');
    expect(across22.prev?.id).toBe('2.1');
    expect(across22.next?.id).toBe('2.3');

    const across32 = getAdjacentSections('3.2');
    expect(across32.prev?.id).toBe('3.1');
    expect(across32.next?.id).toBe('3.3');

    const acrossExt = getAdjacentSections('5.3');
    expect(acrossExt.next?.id).toBe('5.4');

    const last = getAdjacentSections('5.7');
    expect(last.prev?.id).toBe('5.6');
    expect(last.next).toBeNull();
  });

  it('ensures every declarative section has lab, example, >=2 exercises, >=2 quizzes and unique IDs', () => {
    const seenIds = new Set<string>();
    for (const mod of ALL_DECLARATIVE_MODULES) {
      expect(mod.slides.some((s) => s.kind === 'lab')).toBe(true);
      expect(mod.slides.some((s) => s.kind === 'example')).toBe(true);
      expect(mod.exercises.length).toBeGreaterThanOrEqual(2);
      expect(mod.quiz.length).toBeGreaterThanOrEqual(2);

      for (const question of [...mod.exercises, ...mod.quiz]) {
        expect(seenIds.has(question.id)).toBe(false);
        seenIds.add(question.id);
        expect(getQuestionById(question.id)).toBeDefined();
      }
    }
    expect(Object.keys(QUESTION_BY_ID).length).toBeGreaterThan(PUBLIC_PRACTICE_QUESTIONS.length);
  });
});

describe('Full-Course v1 exact mathematical answer verification', () => {
  it('verifies Ch1 determinant answers (1.1, 1.3, 1.4, 1.5)', () => {
    // ex-1-1-1
    expect(qEquals(matDet(matFrom([[5, -2], [3, 4]])), q(26))).toBe(true);
    // ex-1-1-2
    expect(qEquals(matDet(matFrom([[1, 2, 0], [3, -1, 2], [2, 0, 4]])), q(-20))).toBe(true);
    // ex-1-3-1
    expect(
      qEquals(
        matDet(
          matFrom([
            [0, 0, 0, 2],
            [0, 0, 3, 0],
            [0, 1, 0, 0],
            [5, 0, 0, 0],
          ]),
        ),
        q(30),
      ),
    ).toBe(true);
    // exam-1-4-1
    expect(
      qEquals(
        matDet(
          matFrom([
            [3, 1, -1, 2],
            [-5, 1, 3, -4],
            [2, 0, 1, -1],
            [1, -5, 3, -3],
          ]),
        ),
        q(40),
      ),
    ).toBe(true);
    // ex-1-4-1 & ex-1-4-2
    expect(qEquals(matDet(matFrom([[1, 2, 3], [2, 5, 7], [3, 7, 12]])), q(2))).toBe(true);
    expect(qEquals(matDet(matFrom([[4, 1, 1], [1, 4, 1], [1, 1, 4]])), q(54))).toBe(true);
    // exam-1-5-1
    expect(
      qEquals(
        matDet(
          matFrom([
            [1, 2, 0, 1],
            [0, 3, 1, -1],
            [4, 5, 6, 7],
            [2, 1, 0, 2],
          ]),
        ),
        q(-27),
      ),
    ).toBe(true);
    expect(
      qEquals(
        matDet(
          matFrom([
            [1, 2, 0, 1],
            [0, 3, 1, -1],
            [2, -1, 0, 1],
            [2, 1, 0, 2],
          ]),
        ),
        q(3),
      ),
    ).toBe(true);
    // ex-1-5-2 Vandermonde
    expect(
      qEquals(
        matDet(
          matFrom([
            [1, 1, 1, 1],
            [1, 2, 3, 4],
            [1, 4, 9, 16],
            [1, 8, 27, 64],
          ]),
        ),
        q(12),
      ),
    ).toBe(true);
  });

  it('verifies Ch2 & Ch3 inverses, RREF and augmented ranks (2.3, 2.5, 3.1, 3.3)', () => {
    // ex-2-3-1
    const inv23 = matInverse(matFrom([[2, 1], [5, 4]]));
    expect(qEquals(inv23[0][0], q('4/3'))).toBe(true);
    expect(qEquals(inv23[0][1], q('-1/3'))).toBe(true);
    expect(qEquals(inv23[1][0], q('-5/3'))).toBe(true);
    expect(qEquals(inv23[1][1], q('2/3'))).toBe(true);

    // ex-2-5-2
    expect(
      qEquals(
        matDet(
          matFrom([
            [2, 1, 7, 9],
            [1, 3, -4, 8],
            [0, 0, 4, 1],
            [0, 0, 2, 2],
          ]),
        ),
        q(30),
      ),
    ).toBe(true);

    // ex-3-1-1
    const a31 = matFrom([
      [1, 2, 1],
      [0, 1, 3],
      [0, 0, 1],
    ]);
    const inv31 = matInverse(a31);
    const expected31 = matFrom([
      [1, -2, 5],
      [0, 1, -3],
      [0, 0, 1],
    ]);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        expect(qEquals(inv31[r][c], expected31[r][c])).toBe(true);
      }
    }

    // quiz-3-1-2
    const r31 = toRREF(matFrom([[1, 2, 5], [2, 5, 12]]));
    expect(qEquals(r31.result[0][2], q(1))).toBe(true);
    expect(qEquals(r31.result[1][2], q(2))).toBe(true);

    // ex-3-3-1
    const aug33 = matFrom([
      [1, 1, -1, 2],
      [2, 3, 1, 5],
      [1, 2, 2, 3],
    ]);
    const coef33 = aug33.map((row) => row.slice(0, 3));
    expect(toRREF(coef33).rank).toBe(2);
    expect(toRREF(aug33).rank).toBe(2);
  });

  it('verifies Ch4 & Ch5 non-unique subspaces, eigenvectors and quadratic forms', () => {
    // ex-4-3-1 accepts equivalent maximal independent subsets (α1, α3) AND (α1, α4) using real question data
    const q43 = getQuestionById('ex-4-3-1');
    expect(q43?.type).toBe('subspace-vectors');
    if (q43?.type === 'subspace-vectors') {
      expect(
        gradeSubspaceAnswer(
          [
            ['1', '2', '1'],
            ['1', '3', '2'],
          ],
          { mode: 'maximal-independent', originalCols: q43.matrixData },
        ).correct,
      ).toBe(true);
      expect(
        gradeSubspaceAnswer(
          [
            ['1', '2', '1'],
            ['0', '1', '1'],
          ],
          { mode: 'maximal-independent', originalCols: q43.matrixData },
        ).correct,
      ).toBe(true);
    }

    // ex-4-5-1 accepts scaled/combined fundamental solution sets
    expect(
      gradeSubspaceAnswer(
        [
          ['-2', '1', '0'],
          ['1', '0', '1'],
        ],
        { mode: 'fundamental-solution', A: [[1, 2, -1]] },
      ).correct,
    ).toBe(true);
    expect(
      gradeSubspaceAnswer(
        [
          ['-4', '2', '0'],
          ['-1', '1', '1'],
        ],
        { mode: 'fundamental-solution', A: [[1, 2, -1]] },
      ).correct,
    ).toBe(true);

    // ex-5-2-1 accepts arbitrary non-zero scalar multiples of eigenvector (1,1)^T and rejects 0 vector
    const a52 = [[3, 1], [1, 3]];
    expect(gradeEigenvector(a52, 4, ['1', '1']).correct).toBe(true);
    expect(gradeEigenvector(a52, 4, ['-3/2', '-3/2']).correct).toBe(true);
    expect(gradeEigenvector(a52, 4, ['0', '0']).correct).toBe(false);

    // quiz-5-3-2 P * Λ^2 * P^-1
    const P = matFrom([[1, 0], [1, 1]]);
    const L2 = matFrom([[4, 0], [0, 1]]);
    const A2 = matMul(matMul(P, L2), matInverse(P));
    expect(qEquals(A2[0][0], q(4))).toBe(true);
    expect(qEquals(A2[1][0], q(3))).toBe(true);
    expect(qEquals(A2[1][1], q(1))).toBe(true);

    // ex-5-7-1 leading principal minors of [[2,1,0],[1,2,1],[0,1,2]]
    expect(qEquals(matDet(matFrom([[2, 1], [1, 2]])), q(3))).toBe(true);
    expect(
      qEquals(
        matDet(
          matFrom([
            [2, 1, 0],
            [1, 2, 1],
            [0, 1, 2],
          ]),
        ),
        q(4),
      ),
    ).toBe(true);
  });
});
