import { describe, expect, it } from 'vitest';
import { evaluateRank3DMatrix } from '@/components/viz/rank3dModel';
import { DOT_PRODUCT_PRESETS } from '@/components/viz/DotProductLinker';
import { CORE_TASK_2_2, MODULE_2_2_EXERCISES } from '@/data/module2_2';
import { CORE_TASK_3_2, MODULE_3_2_EXERCISES } from '@/data/module3_2';
import { PUBLIC_PRACTICE_QUESTIONS, getQuestionById } from '@/data/questionRegistry';
import {
  gradeAugmentedRank,
  gradeCoreTask2_2,
  gradeHighestMinorSelection,
  gradeMatrix,
} from '@/math/grader';
import { matFrom, matIsZero, matMul, matSubmatrix } from '@/math/matrix';
import { q, qToString } from '@/math/rational';
import { applyRowOp, isRowEchelonForm, matRank } from '@/math/rref';
import {
  getSectionMasterySummary,
  isSectionMastered,
  normalizeProgressRecord,
} from '@/store/mastery';

it('增广矩阵漏选和格式错误只提示补全，完整的错误答案才判错', () => {
  const ranks = {
    rankAInput: '2', rankAugInput: '2',
    expectedRankA: 2, expectedRankAug: 2, expectedSolvable: true,
  };
  expect(gradeAugmentedRank({ ...ranks, solvabilityChoice: '' }).inputError).toBe(true);
  expect(gradeAugmentedRank({ ...ranks, rankAInput: '2 0', solvabilityChoice: 'solvable' }).inputError).toBe(true);
  const incorrect = gradeAugmentedRank({ ...ranks, solvabilityChoice: 'unsolvable' });
  expect(incorrect.correct).toBe(false);
  expect(incorrect.inputError).toBeFalsy();
});

describe('验收回归 1：3D 秩实验输入校验（秩 0/1/2/3 与 1/0 非法输入恢复）', () => {
  it('正确识别合法的秩 3 / 2 / 1 / 0 矩阵', () => {
    const r3 = evaluateRank3DMatrix(
      [
        ['1.5', '0.5', '0'],
        ['0', '1.2', '0.5'],
        ['0.2', '0', '1.3'],
      ],
      null,
    );
    expect(r3.status).toBe('valid');
    if (r3.status === 'valid') expect(r3.current.rank).toBe(3);

    const r2 = evaluateRank3DMatrix(
      [
        ['1', '0', '1'],
        ['0', '1', '1'],
        ['1', '1', '2'],
      ],
      null,
    );
    expect(r2.status).toBe('valid');
    if (r2.status === 'valid') {
      expect(r2.current.rank).toBe(2);
      expect(r2.current.detStr).toBe('0');
    }

    const r1 = evaluateRank3DMatrix(
      [
        ['1', '2', '-1'],
        ['1', '2', '-1'],
        ['1', '2', '-1'],
      ],
      null,
    );
    expect(r1.status).toBe('valid');
    if (r1.status === 'valid') expect(r1.current.rank).toBe(1);

    const r0 = evaluateRank3DMatrix(
      [
        ['0', '0', '0'],
        ['0', '0', '0'],
        ['0', '0', '0'],
      ],
      null,
    );
    expect(r0.status).toBe('valid');
    if (r0.status === 'valid') {
      expect(r0.current.rank).toBe(0);
      expect(r0.current.detStr).toBe('0');
    }
  });

  it('降秩为 2 时输入 1/0 不得误报 R(A)=0，应定位单元格并保留上一有效状态，恢复后立即同步', () => {
    const validRank2 = evaluateRank3DMatrix(
      [
        ['1', '0', '1'],
        ['0', '1', '1'],
        ['1', '1', '2'],
      ],
      null,
    );
    expect(validRank2.status).toBe('valid');
    const lastValid = validRank2.status === 'valid' ? validRank2.current : null;

    // 改为非法输入 1/0
    const invalid = evaluateRank3DMatrix(
      [
        ['1/0', '0', '1'],
        ['0', '1', '1'],
        ['1', '1', '2'],
      ],
      lastValid,
    );
    expect(invalid.status).toBe('invalid');
    if (invalid.status !== 'valid') {
      expect(invalid.retained?.rank).toBe(2);
      expect(invalid.issues).toHaveLength(1);
      expect(invalid.issues[0]).toMatchObject({
        row: 0,
        col: 0,
        kind: 'invalid',
        reason: '分母不能为零',
      });
    }

    // 编辑中的空值或半成品输入
    const editing = evaluateRank3DMatrix(
      [
        ['', '0', '1'],
        ['0', '1/', '1'],
        ['1', '1', '2'],
      ],
      lastValid,
    );
    expect(editing.status).toBe('incomplete');
    if (editing.status !== 'valid') {
      expect(editing.retained?.rank).toBe(2);
      expect(editing.issues).toHaveLength(2);
    }

    // 恢复为有效输入（变为满秩 3）后立即同步
    const recovered = evaluateRank3DMatrix(
      [
        ['2', '0', '1'],
        ['0', '1', '1'],
        ['1', '1', '2'],
      ],
      lastValid,
    );
    expect(recovered.status).toBe('valid');
    if (recovered.status === 'valid') {
      expect(recovered.current.rank).toBe(3);
      expect(recovered.current.detStr).toBe('1');
    }
  });
});

describe('验收回归 4：增广矩阵 (A|b) 例题与独立练习校验', () => {
  it('exam-3-2-4 例题：R(A)=2, R(A|b)=3，方程组无解', () => {
    const A = matFrom([
      [1, -1, 2],
      [2, -1, 3],
      [1, 0, 1],
    ]);
    const B = matFrom([
      [1, -1, 2, 1],
      [2, -1, 3, 3],
      [1, 0, 1, 5],
    ]);
    expect(matRank(A)).toBe(2);
    expect(matRank(B)).toBe(3);
  });

  it('ex-3-2-5 独立练习：R(A)=2, R(A|b)=2，方程组有解且判题准确', () => {
    const A = matFrom([
      [1, 2, -1],
      [2, 5, 1],
      [1, 1, -4],
    ]);
    const B = matFrom([
      [1, 2, -1, 2],
      [2, 5, 1, 7],
      [1, 1, -4, -1],
    ]);
    expect(matRank(A)).toBe(2);
    expect(matRank(B)).toBe(2);

    const ex = MODULE_3_2_EXERCISES.find((qItem) => qItem.id === 'ex-3-2-5');
    expect(ex?.type).toBe('augmented-rank');
    if (ex?.type === 'augmented-rank') {
      expect(
        gradeAugmentedRank({
          rankAInput: '2',
          rankAugInput: '2',
          solvabilityChoice: 'solvable',
          expectedRankA: ex.expectedRankA,
          expectedRankAug: ex.expectedRankAug,
          expectedSolvable: ex.expectedSolvable,
        }).correct,
      ).toBe(true);
      expect(
        gradeAugmentedRank({
          rankAInput: '2',
          rankAugInput: '2',
          solvabilityChoice: 'unsolvable',
          expectedRankA: ex.expectedRankA,
          expectedRankAug: ex.expectedRankAug,
          expectedSolvable: ex.expectedSolvable,
        }).correct,
      ).toBe(false);
    }
  });
});

describe('验收回归 6 & 7：题库隔离、错题题面恢复、等值分数与核心任务判题', () => {
  it('公开练习题库不泄露掌握检测题，但错题索引表可通过 ID 完整还原题面与矩阵', () => {
    expect(PUBLIC_PRACTICE_QUESTIONS.some((item) => item.id.startsWith('quiz-'))).toBe(false);

    const ex222 = getQuestionById('ex-2-2-2');
    expect(ex222).toBeDefined();
    expect(ex222?.promptLatex).toContain('1/3');
    expect(ex222?.promptLatex).toContain('3/2');
  });

  it('矩阵乘法重做判题：-8/6 与 -4/3 判定为完全等值', () => {
    const ex = MODULE_2_2_EXERCISES.find((item) => item.id === 'ex-2-2-2');
    expect(ex?.type).toBe('matrix');
    if (ex?.type === 'matrix') {
      const res = gradeMatrix(
        [
          ['2', '-8/6'],
          ['3', '6'],
        ],
        ex.expected,
      );
      expect(res.correct).toBe(true);
    }
  });

  it('2.2 必过核心任务：精确校验 AB 乘积（含等价分数）及 c_{21} 行列来源', () => {
    const computed = matMul(matFrom(CORE_TASK_2_2.A), matFrom(CORE_TASK_2_2.B));
    expect(computed.map((r) => r.map(qToString))).toEqual(CORE_TASK_2_2.expectedC);

    // 等价分数 34/4 == 17/2，14/6 == 7/3，且正确选出 A 第 2 行、B 第 1 列
    expect(
      gradeCoreTask2_2({
        A: CORE_TASK_2_2.A,
        B: CORE_TASK_2_2.B,
        studentMatrix: [
          ['-4', '-5'],
          ['34/4', '14/6'],
        ],
        targetRow: CORE_TASK_2_2.targetRow,
        targetCol: CORE_TASK_2_2.targetCol,
        selectedARow: 1,
        selectedBCol: 0,
      }).correct,
    ).toBe(true);

    // 乘积算对但行列来源选反 -> 不通过
    expect(
      gradeCoreTask2_2({
        A: CORE_TASK_2_2.A,
        B: CORE_TASK_2_2.B,
        studentMatrix: CORE_TASK_2_2.expectedC,
        targetRow: CORE_TASK_2_2.targetRow,
        targetCol: CORE_TASK_2_2.targetCol,
        selectedARow: 0,
        selectedBCol: 1,
      }).correct,
    ).toBe(false);
  });

  it('3.2 必过核心任务：接受不同合法消元路径与不同非唯一最高阶非零子式，拒绝零子式', () => {
    const A = matFrom(CORE_TASK_3_2.matrix);
    expect(matRank(A)).toBe(2);
    expect(isRowEchelonForm(A)).toBe(false);

    // 路径 A：r2 - 2r1 -> r3 - r1 -> r2 <-> r3
    let m1 = applyRowOp(A, { type: 'add', target: 1, source: 0, k: q(-2) });
    m1 = applyRowOp(m1, { type: 'add', target: 2, source: 0, k: q(-1) });
    m1 = applyRowOp(m1, { type: 'swap', i: 1, j: 2 });
    expect(isRowEchelonForm(m1)).toBe(true);

    // 路径 B：先缩放 r2 × (1/2)，再 r2 - r1，再 r3 - r1，再 r2 <-> r3
    let m2 = applyRowOp(A, { type: 'scale', i: 1, k: q('1/2') });
    m2 = applyRowOp(m2, { type: 'add', target: 1, source: 0, k: q(-1) });
    m2 = applyRowOp(m2, { type: 'add', target: 2, source: 0, k: q(-1) });
    m2 = applyRowOp(m2, { type: 'swap', i: 1, j: 2 });
    expect(isRowEchelonForm(m2)).toBe(true);

    // 多个不同的合法 2 阶非零子式均通过
    expect(gradeHighestMinorSelection(A, [0, 2], [0, 2]).correct).toBe(true);
    expect(gradeHighestMinorSelection(A, [1, 2], [0, 3]).correct).toBe(true);
    expect(gradeHighestMinorSelection(A, [0, 2], [2, 3]).correct).toBe(true);

    // 零子式（第 1、2 行成比例；第 1、2 列成比例）与错误阶数均被拒绝
    expect(gradeHighestMinorSelection(A, [0, 1], [0, 2]).correct).toBe(false);
    expect(gradeHighestMinorSelection(A, [0, 2], [0, 1]).correct).toBe(false);
    expect(gradeHighestMinorSelection(A, [0, 1, 2], [0, 2, 3]).correct).toBe(false);
  });
});

describe('本轮新增回归：增广矩阵沙盒、转置真三角值、零因子预设同步与旧版成绩迁移', () => {
  it('增广矩阵 (A|b) 消元后左半 R(A)=2、整体 R(A|b)=3，且最后一行 3 改为 0 后两秩均为 2', () => {
    const B = matFrom([
      [1, -1, 2, 1],
      [2, -1, 3, 3],
      [1, 0, 1, 5],
    ]);
    let cur = applyRowOp(B, { type: 'add', target: 1, source: 0, k: q(-2) });
    cur = applyRowOp(cur, { type: 'add', target: 2, source: 0, k: q(-1) });
    cur = applyRowOp(cur, { type: 'add', target: 2, source: 1, k: q(-1) });
    expect(isRowEchelonForm(cur)).toBe(true);
    expect(cur[2].map(qToString)).toEqual(['0', '0', '0', '3']);
    const leftA = matSubmatrix(cur, [0, 1, 2], [0, 1, 2]);
    expect(matRank(leftA)).toBe(2);
    expect(matRank(cur)).toBe(3);

    // 变式预测：最后一行右边的 3 改为 0
    const curVariant = matFrom([
      [1, -1, 2, 1],
      [0, 1, -1, 1],
      [0, 0, 0, 0],
    ]);
    expect(matRank(matSubmatrix(curVariant, [0, 1, 2], [0, 1, 2]))).toBe(2);
    expect(matRank(curVariant)).toBe(2);
  });

  it('转置真 sin/cos 60° 旋转满足 Aᵀ(Ax)=x，水平剪切满足 Aᵀ(Ax)≠x 且 (Ax)·y=x·(Aᵀy)', () => {
    const c = Math.cos(Math.PI / 3);
    const s = Math.sin(Math.PI / 3);
    const x: [number, number] = [1.4, 0.4];
    const rx: [number, number] = [c * x[0] - s * x[1], s * x[0] + c * x[1]];
    const rtrx: [number, number] = [c * rx[0] + s * rx[1], -s * rx[0] + c * rx[1]];
    expect(rtrx[0]).toBeCloseTo(x[0], 12);
    expect(rtrx[1]).toBeCloseTo(x[1], 12);

    // 水平剪切 A = [[1,1],[0,1]], Aᵀ = [[1,0],[1,1]]
    const sx: [number, number] = [1 + 1, 1]; // (2, 1)
    const stsx: [number, number] = [sx[0], sx[0] + sx[1]]; // (2, 3) ≠ (1, 1)
    expect(stsx).toEqual([2, 3]);

    const y: [number, number] = [1, 0.5];
    const sty: [number, number] = [y[0], y[0] + y[1]]; // (1, 1.5)
    expect(sx[0] * y[0] + sx[1] * y[1]).toBeCloseTo(1 * sty[0] + 1 * sty[1], 12);
  });

  it('点积联动仪预设同步：工厂利润 (4×3×3×2) 与零因子反例 (2×2×2×2) 维度与乘积准确', () => {
    const factory = DOT_PRODUCT_PRESETS.find((p) => p.id === 'factory')!;
    const prodFactory = matMul(matFrom(factory.A), matFrom(factory.B));
    expect(qToString(prodFactory[1][0])).toBe('27');

    const zeroDiv = DOT_PRODUCT_PRESETS.find((p) => p.id === 'zero-divisor')!;
    const A = matFrom(zeroDiv.A);
    const B = matFrom(zeroDiv.B);
    expect(matIsZero(A)).toBe(false);
    expect(matIsZero(B)).toBe(false);
    expect(matIsZero(matMul(A, B))).toBe(true);
  });

  it('旧版 75% 备份不跳过新版核心任务，补做核心任务后转为已掌握且导出再导入保留状态', () => {
    // 模拟旧版备份记录（无 coreTaskPassed / masteryVersion）
    const legacyRecord = {
      sectionId: '2.2',
      visitedSteps: ['2.2-intuition-0', '2.2-def-1'],
      completedExercises: ['ex-2-2-1'],
      quizPassed: true,
      quizScore: 75,
      lastVisitedAt: 1700000000000,
    };

    const normalizedLegacy = normalizeProgressRecord(legacyRecord);
    expect(normalizedLegacy.visitedSteps).toEqual(['2.2-intuition-0', '2.2-def-1']);
    expect(normalizedLegacy.completedExercises).toEqual(['ex-2-2-1']);
    expect(normalizedLegacy.regularQuizPassed).toBe(true);
    expect(normalizedLegacy.regularQuizScore).toBe(75);
    expect(normalizedLegacy.coreTaskPassed).toBe(false);
    expect(normalizedLegacy.quizPassed).toBe(false);

    const legacySummary = getSectionMasterySummary(normalizedLegacy);
    expect(legacySummary.status).toBe('needs-core-task');
    expect(isSectionMastered(normalizedLegacy)).toBe(false);

    // 仅补做核心任务通过后 -> 立即升级为新版「已掌握」
    const afterCoreTask = normalizeProgressRecord({
      ...normalizedLegacy,
      coreTaskPassed: true,
    });
    expect(getSectionMasterySummary(afterCoreTask).status).toBe('mastered');
    expect(isSectionMastered(afterCoreTask)).toBe(true);
    expect(afterCoreTask.regularQuizScore).toBe(75);

    // 导出再导入后仍保持「已掌握」
    const reimported = normalizeProgressRecord(JSON.parse(JSON.stringify(afterCoreTask)));
    expect(getSectionMasterySummary(reimported).status).toBe('mastered');
    expect(isSectionMastered(reimported)).toBe(true);
  });
});
