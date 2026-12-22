import { describe, expect, it } from 'vitest';
import {
  matAdjugate,
  matDet,
  matEquals,
  matFrom,
  matFromCols,
  matIdentity,
  matInverse,
  matIsSkewSymmetric,
  matIsSymmetric,
  matIsZero,
  matMul,
  matMulWithTrace,
  matPow,
  matScale,
  matTrace,
  matTranspose,
  matZero,
} from '../matrix';
import { isZero, q, qEquals, qToLatex, qToString } from '../rational';
import {
  applyRowOp,
  findHighestNonzeroMinor,
  matRank,
  solveLinearSystem,
  toRREF,
  toRowEchelon,
} from '../rref';
import {
  areVectorSetsEquivalent,
  areVectorsLinearlyIndependent,
  canLinearlyRepresent,
  gramSchmidtOrthogonal,
} from '../subspace';
import {
  gradeEigenvector,
  gradeMatrix,
  gradeRowOpAttempt,
  gradeScalar,
  gradeSubspaceAnswer,
} from '../grader';

describe('rational.ts - 精确有理数解析与运算', () => {
  it('允许分数线两侧留白，拒绝将相邻数字拼接为答案', () => {
    expect(gradeScalar(' − 2 / 6 ', '-1/3').correct).toBe(true);
    expect(gradeScalar('2 6', 26).correct).toBe(false);
    expect(gradeScalar('1 1/2', '11/2').correct).toBe(false);
    expect(gradeMatrix([['2　6']], [[26]]).correct).toBe(false);
    expect(gradeScalar('3', '1/0').correct).toBe(false);
  });
  it('正确解析整数、小数、分数与负号变体', () => {
    expect(qToString(q('1/3'))).toBe('1/3');
    expect(qToString(q(' −2 / 6 '))).toBe('-1/3');
    expect(qEquals(q('0.25'), q('1/4'))).toBe(true);
    expect(isZero(q('-0'))).toBe(true);
    expect(qToLatex(q('-3/5'))).toBe('-\\frac{3}{5}');
  });

  it('拒绝非法输入与零分母', () => {
    expect(() => q('1/0')).toThrow();
    expect(() => q('')).toThrow();
    expect(() => q('abc')).toThrow();
    expect(() => q(Infinity)).toThrow();
  });
});

describe('matrix.ts - 矩阵运算、特殊情况与边界测试', () => {
  it('1阶方阵行列式区分于绝对值符号，且满足 A * A* = |A|E', () => {
    const A = matFrom([[-5]]);
    expect(qToString(matDet(A))).toBe('-5');
    const adj = matAdjugate(A);
    expect(matEquals(matMul(A, adj), matScale(-5, matIdentity(1)))).toBe(true);
    expect(matEquals(matInverse(A), matFrom([['-1/5']]))).toBe(true);
  });

  it('矩阵乘法无交换律、无消去律且存在零因子', () => {
    const A = matFrom([
      [1, 1],
      [-1, -1],
    ]);
    const B = matFrom([
      [1, -2],
      [-1, 2],
    ]);
    const C = matFrom([
      [2, 3],
      [-2, -3],
    ]);
    // 零因子：A != O, B != O 但 AB = O
    expect(matIsZero(A)).toBe(false);
    expect(matIsZero(B)).toBe(false);
    expect(matIsZero(matMul(A, B))).toBe(true);
    // 无消去律：AB = AC = O 但 B != C
    expect(matIsZero(matMul(A, C))).toBe(true);
    expect(matEquals(B, C)).toBe(false);
    // 无交换律：BA != AB
    expect(matEquals(matMul(B, A), matMul(A, B))).toBe(false);
  });

  it('矩阵乘法步骤追踪与分数运算无精度丢失', () => {
    const A = matFrom([
      ['1/3', '2/3'],
      ['-1/2', '3'],
    ]);
    const B = matFrom([
      [3, -6],
      ['3/2', 1],
    ]);
    const { result, steps } = matMulWithTrace(A, B);
    expect(qToString(result[0][0])).toBe('2');
    expect(qToString(result[0][1])).toBe('-4/3');
    expect(qToString(result[1][0])).toBe('3');
    expect(qToString(result[1][1])).toBe('6');
    expect(steps[0][1].termsLatex).toContain('\\frac{1}{3}');
  });

  it('维度不匹配时抛出明确错误', () => {
    const A = matFrom([[1, 2, 3]]);
    const B = matFrom([[1, 2]]);
    expect(() => matMul(A, B)).toThrow();
    expect(() => matDet(A)).toThrow();
    expect(() => matTrace(A)).toThrow();
  });

  it('奇异矩阵与可逆矩阵均满足 A * A* = |A| E，且可逆矩阵满足精确求逆', () => {
    const singular = matFrom([
      [1, 2, 3],
      [2, 4, 6],
      [1, 1, 1],
    ]);
    expect(isZero(matDet(singular))).toBe(true);
    expect(matIsZero(matMul(singular, matAdjugate(singular)))).toBe(true);
    expect(() => matInverse(singular)).toThrow();

    const invertible = matFrom([
      [1, 2, 3],
      [2, 2, 1],
      [3, 4, 3],
    ]);
    const inv = matInverse(invertible);
    expect(matEquals(matMul(invertible, inv), matIdentity(3))).toBe(true);
    expect(matEquals(matPow(invertible, 0), matIdentity(3))).toBe(true);
    expect(matEquals(matPow(invertible, -2), matMul(inv, inv))).toBe(true);
  });

  it('Householder 矩阵对称性及反对称阵校验', () => {
    const x = matFrom([['1/3'], ['2/3'], ['2/3']]); // x^T x = 1
    const H = matFrom([
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ]);
    const xxT = matMul(x, matTranspose(x));
    const result = matFrom(
      H.map((row, i) => row.map((v, j) => v.sub(xxT[i][j].mul(2)))),
    );
    expect(matIsSymmetric(result)).toBe(true);
    expect(matEquals(matMul(result, result), matIdentity(3))).toBe(true);

    const skew = matFrom([
      [0, 2, -3],
      [-2, 0, 5],
      [3, -5, 0],
    ]);
    expect(matIsSkewSymmetric(skew)).toBe(true);
  });
});

describe('rref.ts & subspace.ts - 初等行变换、秩、非零子式与线性方程组', () => {
  it('拒绝非法初等行变换（数乘0、同目标源行倍加）', () => {
    const A = matIdentity(3);
    expect(() => applyRowOp(A, { type: 'scale', i: 0, k: q(0) })).toThrow();
    expect(() => applyRowOp(A, { type: 'add', target: 1, source: 1, k: q(-1) })).toThrow();
  });

  it('零矩阵秩为 0，长方形降秩矩阵准确求秩与最高阶非零子式', () => {
    expect(matRank(matZero(3, 4))).toBe(0);
    expect(findHighestNonzeroMinor(matZero(2, 3)).rank).toBe(0);

    // 左上角 2x2 子式为 0 的陷阱矩阵，第4行 = 2*第3行 + 第1行，真实秩为 2
    const tricky = matFrom([
      [0, 0, 1, 2],
      [0, 0, 2, 4],
      [1, 3, 0, 1],
      [2, 6, 1, 4],
    ]);
    expect(matRank(tricky)).toBe(2);
    const minorInfo = findHighestNonzeroMinor(tricky);
    expect(minorInfo.rank).toBe(2);
    expect(minorInfo.submatrix).not.toBeNull();
    expect(isZero(minorInfo.det)).toBe(false);
  });

  it('行最简形连乘初等矩阵严格还原 RREF(A)', () => {
    const A = matFrom([
      [1, 2, -1, 1],
      [2, 4, -2, 2],
      [1, 3, 0, 2],
    ]);
    const rrefRes = toRREF(A);
    expect(rrefRes.rank).toBe(2);
    let leftProd = matIdentity(3);
    for (const E of rrefRes.elementaryMatrices) {
      leftProd = matMul(E, leftProd);
    }
    expect(matEquals(matMul(leftProd, A), rrefRes.result)).toBe(true);
  });

  it('求解无解、唯一解、无穷多解线性方程组', () => {
    // 无解
    const A1 = matFrom([
      [1, 1],
      [2, 2],
    ]);
    const sol1 = solveLinearSystem(A1, [q(1), q(3)]);
    expect(sol1.status).toBe('inconsistent');

    // 无穷多解（4元2秩，含2个基础解系向量）
    const A2 = matFrom([
      [1, 1, -1, -1],
      [2, -5, 3, 2],
      [7, -7, 3, 1],
    ]);
    const sol2 = solveLinearSystem(A2);
    expect(sol2.status).toBe('infinite');
    expect(sol2.rankA).toBe(2);
    expect(sol2.basis.length).toBe(2);
    for (const v of sol2.basis) {
      expect(matIsZero(matMul(A2, matFromCols([v])))).toBe(true);
    }
  });

  it('施密特正交化精确分数输出两两正交', () => {
    const steps = gramSchmidtOrthogonal([
      [q(1), q(1), q(0)],
      [q(1), q(0), q(1)],
      [q(0), q(1), q(1)],
    ]);
    const b0 = steps[0].orthogonalVector;
    const b1 = steps[1].orthogonalVector;
    const b2 = steps[2].orthogonalVector;
    // 验证两两内积为 0
    const dot = (u: typeof b0, v: typeof b0) => u.reduce((acc, ui, idx) => acc.add(ui.mul(v[idx])), q(0));
    expect(isZero(dot(b0, b1))).toBe(true);
    expect(isZero(dot(b0, b2))).toBe(true);
    expect(isZero(dot(b1, b2))).toBe(true);
  });

  it('向量组线性表示与等价性判定', () => {
    const A = matFromCols([
      [q(1), q(0), q(1)],
      [q(0), q(1), q(1)],
    ]);
    expect(canLinearlyRepresent(A, [q(2), q(-3), q(-1)])).toBe(true);
    expect(canLinearlyRepresent(A, [q(1), q(1), q(0)])).toBe(false);
    expect(areVectorsLinearlyIndependent([[q(1), q(2)], [q(2), q(4)]])).toBe(false);
    expect(
      areVectorSetsEquivalent(
        A,
        matFromCols([
          [q(1), q(1), q(2)],
          [q(1), q(-1), q(0)],
        ]),
      ),
    ).toBe(true);
  });
});

describe('grader.ts - 智能判题与多正确答案等价验收', () => {
  it('标量判题兼容分数、小数与负号空格', () => {
    expect(gradeScalar('0.5', '1/2').correct).toBe(true);
    expect(gradeScalar(' −3 / 6 ', '-1/2').correct).toBe(true);
    expect(gradeScalar('1/3', '0.333').correct).toBe(false);
  });

  it('矩阵判题给出精确到单元格的诊断反馈', () => {
    const res = gradeMatrix(
      [
        ['1', '2'],
        ['3', '99'],
      ],
      [
        [1, 2],
        [3, 4],
      ],
    );
    expect(res.correct).toBe(false);
    expect(res.wrongCells).toEqual([{ row: 1, col: 1 }]);
  });

  it('基础解系判题：不同自由变量选法与常数倍均判定正确，相关或非解被拦截', () => {
    const A = [
      [1, 1, -1, -1],
      [2, 2, -2, -2],
    ];
    // R(A) = 1, 基础解系维数 = 3
    // 正确解集1：标准取 x2, x3, x4 为自由变量
    expect(
      gradeSubspaceAnswer(
        [
          ['-1', '1', '0', '0'],
          ['1', '0', '1', '0'],
          ['1', '0', '0', '1'],
        ],
        { mode: 'fundamental-solution', A },
      ).correct,
    ).toBe(true);

    // 正确解集2：完全不同的线性组合与缩放（非唯一正确答案）
    expect(
      gradeSubspaceAnswer(
        [
          ['0', '1', '1', '0'],
          ['2', '0', '1', '1'],
          ['-3', '3', '0', '0'],
        ],
        { mode: 'fundamental-solution', A },
      ).correct,
    ).toBe(true);

    // 错误：3个向量虽然都满足 Ax=0，但彼此线性相关
    const dep = gradeSubspaceAnswer(
      [
        ['-1', '1', '0', '0'],
        ['1', '0', '1', '0'],
        ['0', '1', '1', '0'],
      ],
      { mode: 'fundamental-solution', A },
    );
    expect(dep.correct).toBe(false);

    // 错误：存在非解向量
    const nonSol = gradeSubspaceAnswer(
      [
        ['1', '1', '0', '0'],
        ['1', '0', '1', '0'],
        ['1', '0', '0', '1'],
      ],
      { mode: 'fundamental-solution', A },
    );
    expect(nonSol.correct).toBe(false);
  });

  it('极大无关组判题：接受任意合法列组合，拒绝相关子集', () => {
    const origCols = [
      [1, 0, 1],
      [0, 1, 1],
      [2, 0, 2],
      [1, 1, 2],
    ];
    // 选 (a1, a2) 正确
    expect(
      gradeSubspaceAnswer(
        [
          ['1', '0', '1'],
          ['0', '1', '1'],
        ],
        { mode: 'maximal-independent', originalCols: origCols },
      ).correct,
    ).toBe(true);

    // 选 (a3, a4) 同样正确（等价极大无关组）
    expect(
      gradeSubspaceAnswer(
        [
          ['2', '0', '2'],
          ['1', '1', '2'],
        ],
        { mode: 'maximal-independent', originalCols: origCols },
      ).correct,
    ).toBe(true);

    // 选 (a1, a3) 线性相关，必须判错
    expect(
      gradeSubspaceAnswer(
        [
          ['1', '0', '1'],
          ['2', '0', '2'],
        ],
        { mode: 'maximal-independent', originalCols: origCols },
      ).correct,
    ).toBe(false);
  });

  it('特征向量判题：拒绝零向量，接受任意非零常数倍', () => {
    const A = [
      [2, 1],
      [1, 2],
    ];
    // lambda = 3 对应特征向量为 k*(1, 1)^T
    expect(gradeEigenvector(A, 3, ['1', '1']).correct).toBe(true);
    expect(gradeEigenvector(A, 3, ['-5/2', '-5/2']).correct).toBe(true);
    const zeroRes = gradeEigenvector(A, 3, ['0', '0']);
    expect(zeroRes.correct).toBe(false);
    expect(zeroRes.diagnosticTag).toBe('edge-case');
  });

  it('分步高斯消元尝试判题正确识别行阶梯完成状态', () => {
    const A = matFrom([
      [1, 2],
      [2, 4],
    ]);
    const step = gradeRowOpAttempt(A, { type: 'add', target: 1, source: 0, k: q(-2) });
    expect(step.valid).toBe(true);
    expect(step.isEchelon).toBe(true);
    expect(toRowEchelon(A).rank).toBe(1);
  });
});
