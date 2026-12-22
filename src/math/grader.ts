import {
  ExactMatrix,
  matDet,
  matDims,
  matFrom,
  matFromCols,
  matIsZero,
  matMul,
  matScale,
  matSub,
  matSubmatrix,
} from './matrix';
import { Q, QInput, isZero, qEquals, qToString, tryParseQ } from './rational';
import {
  areVectorSetsEquivalent,
  areVectorsLinearlyIndependent,
  isValidFundamentalSolutionSet,
  isValidMaximalIndependentSubset,
} from './subspace';
import { RowOp, applyRowOp, isRowEchelonForm, matRank } from './rref';

export interface GradeResult {
  correct: boolean;
  feedback: string;
  inputError?: boolean;
  diagnosticTag?: 'concept' | 'calculation' | 'edge-case' | 'logic';
  wrongCells?: Array<{ row: number; col: number }>;
}

/**
 * Grade a single rational scalar input (supports integers, fractions like -3/5, decimals like 0.25).
 */
export function gradeScalar(studentInput: string, expected: QInput): GradeResult {
  const parsed = tryParseQ(studentInput);
  if (!parsed.ok) {
    return {
      correct: false,
      inputError: true,
      feedback: `输入格式无法识别：${parsed.error}。可输入整数、小数或分数（如 -2/3）。`,
      diagnosticTag: 'calculation',
    };
  }
  const expParsed = tryParseQ(String(expected));
  if (!expParsed.ok) {
    return { correct: false, inputError: true, feedback: '本题参考答案格式异常，暂时无法核对。' };
  }
  if (qEquals(parsed.value, expParsed.value)) {
    return { correct: true, feedback: '回答正确！' };
  }
  return {
    correct: false,
    feedback: `数值不匹配：你的输入等价于 ${qToString(parsed.value)}，请检查计算或符号。`,
    diagnosticTag: 'calculation',
  };
}

/**
 * Grade a matrix filled by student (as string[][] or QInput[][]).
 */
export function gradeMatrix(studentGrid: string[][], expectedGrid: QInput[][]): GradeResult {
  const exp = matFrom(expectedGrid);
  const expDims = matDims(exp);

  if (studentGrid.length !== expDims.rows || studentGrid[0]?.length !== expDims.cols) {
    return {
      correct: false,
      feedback: `矩阵维度应为 ${expDims.rows}×${expDims.cols}，当前为 ${studentGrid.length}×${studentGrid[0]?.length ?? 0}。`,
      diagnosticTag: 'concept',
    };
  }

  const parsedRows: Q[][] = [];
  for (let i = 0; i < expDims.rows; i++) {
    const row: Q[] = [];
    for (let j = 0; j < expDims.cols; j++) {
      const res = tryParseQ(studentGrid[i][j] ?? '');
      if (!res.ok) {
        return {
          correct: false,
          inputError: true,
          feedback: `第 ${i + 1} 行第 ${j + 1} 列输入无效：${res.error}`,
          diagnosticTag: 'calculation',
          wrongCells: [{ row: i, col: j }],
        };
      }
      row.push(res.value);
    }
    parsedRows.push(row);
  }

  const wrongCells: Array<{ row: number; col: number }> = [];
  for (let i = 0; i < expDims.rows; i++) {
    for (let j = 0; j < expDims.cols; j++) {
      if (!qEquals(parsedRows[i][j], exp[i][j])) {
        wrongCells.push({ row: i, col: j });
      }
    }
  }

  if (wrongCells.length === 0) {
    return { correct: true, feedback: '矩阵每个元素均完全正确！' };
  }

  const first = wrongCells[0];
  return {
    correct: false,
    feedback: `共有 ${wrongCells.length} 个位置数值有误（例如第 ${first.row + 1} 行第 ${first.col + 1} 列），请核对行列乘法或符号。`,
    diagnosticTag: 'calculation',
    wrongCells,
  };
}

/**
 * Grade non-unique eigenvector for a given matrix A and eigenvalue lambda:
 * checks v != 0 and A*v == lambda*v.
 */
export function gradeEigenvector(
  AInput: QInput[][],
  lambdaInput: QInput,
  studentVecStr: string[],
): GradeResult {
  const A = matFrom(AInput);
  const { rows, cols } = matDims(A);
  if (rows !== cols) throw new Error('特征向量判定仅适用于方阵');
  if (studentVecStr.length !== rows) {
    return { correct: false, feedback: `特征向量应为 ${rows} 维列向量`, diagnosticTag: 'concept' };
  }

  const parsedVec: Q[] = [];
  for (let i = 0; i < studentVecStr.length; i++) {
    const res = tryParseQ(studentVecStr[i]);
    if (!res.ok) {
      return { correct: false, inputError: true, feedback: `第 ${i + 1} 分量格式错误：${res.error}`, diagnosticTag: 'calculation' };
    }
    parsedVec.push(res.value);
  }

  const vMat = matFromCols([parsedVec]);
  if (matIsZero(vMat)) {
    return {
      correct: false,
      feedback: '零向量不能作为特征向量！（定义要求特征向量必须是非零向量）',
      diagnosticTag: 'edge-case',
    };
  }

  const lam = tryParseQ(String(lambdaInput));
  if (!lam.ok) throw new Error('标准特征值配置错误');
  const Av = matMul(A, vMat);
  const lv = matScale(lam.value, vMat);
  if (matIsZero(matSub(Av, lv))) {
    return { correct: true, feedback: '完全正确！（任意非零常数倍均等价有效）' };
  }

  return {
    correct: false,
    feedback: `不满足定义 Av = λv（代入所给向量后 Av ≠ ${qToString(lam.value)}v），请重新检查齐次方程 (A - λE)x = 0 的求解。`,
    diagnosticTag: 'calculation',
  };
}

/**
 * Grade non-unique vector set answers:
 * - fundamental solution set of Ax = 0
 * - maximal linearly independent subset
 * - general basis spanning the same subspace
 */
export function gradeSubspaceAnswer(
  studentVecColsStr: string[][],
  config:
    | { mode: 'fundamental-solution'; A: QInput[][] }
    | { mode: 'maximal-independent'; originalCols: QInput[][]; mustBeExactColumns?: boolean }
    | { mode: 'span-equivalence'; referenceCols: QInput[][]; requireIndependent?: boolean },
): GradeResult {
  const parsedCols: Q[][] = [];
  for (let c = 0; c < studentVecColsStr.length; c++) {
    const col: Q[] = [];
    for (let r = 0; r < studentVecColsStr[c].length; r++) {
      const res = tryParseQ(studentVecColsStr[c][r]);
      if (!res.ok) {
        return {
          correct: false,
          inputError: true,
          feedback: `第 ${c + 1} 个向量的第 ${r + 1} 个分量格式有误：${res.error}`,
          diagnosticTag: 'calculation',
        };
      }
      col.push(res.value);
    }
    parsedCols.push(col);
  }

  if (config.mode === 'fundamental-solution') {
    const res = isValidFundamentalSolutionSet(matFrom(config.A), parsedCols);
    return res.valid
      ? { correct: true, feedback: '完全正确！你的基础解系与标准解空间完全等价。' }
      : { correct: false, feedback: res.reason ?? '基础解系不正确', diagnosticTag: 'concept' };
  }

  if (config.mode === 'maximal-independent') {
    const origMat = matFromCols(config.originalCols);
    const res = isValidMaximalIndependentSubset(origMat, parsedCols, {
      mustBeExactColumnsOfOriginal: config.mustBeExactColumns ?? true,
    });
    return res.valid
      ? { correct: true, feedback: '完全正确！极大线性无关组一般不唯一，你的选法完全合法。' }
      : { correct: false, feedback: res.reason ?? '极大无关组不正确', diagnosticTag: 'concept' };
  }

  if (parsedCols.length === 0) {
    return { correct: false, feedback: '请至少提交一个向量', diagnosticTag: 'concept' };
  }
  const refMat = matFromCols(config.referenceCols);
  const stuMat = matFromCols(parsedCols);
  if (config.requireIndependent && !areVectorsLinearlyIndependent(parsedCols)) {
    return { correct: false, feedback: '所提交向量组线性相关，不符合基的无关性要求', diagnosticTag: 'concept' };
  }
  if (areVectorSetsEquivalent(refMat, stuMat)) {
    return { correct: true, feedback: '完全正确！所提交向量组张成了等价的向量空间。' };
  }
  return { correct: false, feedback: '所提交向量组张成的空间与目标空间不一致', diagnosticTag: 'concept' };
}

/**
 * Evaluate a student's elementary row operation in a step-by-step elimination task.
 */
export function gradeRowOpAttempt(
  currentMatrix: ExactMatrix,
  op: RowOp,
): { valid: boolean; nextMatrix?: ExactMatrix; isEchelon: boolean; feedback: string } {
  try {
    const next = applyRowOp(currentMatrix, op);
    const isEchelon = isRowEchelonForm(next);
    return {
      valid: true,
      nextMatrix: next,
      isEchelon,
      feedback: isEchelon ? '已化为行阶梯形矩阵！' : '合法初等行变换，矩阵秩保持不变。',
    };
  } catch (err) {
    return {
      valid: false,
      isEchelon: false,
      feedback: err instanceof Error ? err.message : '非法初等变换',
    };
  }
}

/**
 * Grade a student's selection of a highest-order nonzero minor in original matrix A.
 * Accepts ANY non-unique valid combination of r rows and r columns whose submatrix has nonzero determinant.
 */
export function gradeHighestMinorSelection(
  AInput: QInput[][] | ExactMatrix,
  selectedRows: number[],
  selectedCols: number[],
): GradeResult & { detStr?: string } {
  const A = matFrom(AInput as QInput[][]);
  const { rows, cols } = matDims(A);
  const rank = matRank(A);

  const uniqRows = Array.from(new Set(selectedRows)).sort((a, b) => a - b);
  const uniqCols = Array.from(new Set(selectedCols)).sort((a, b) => a - b);

  if (uniqRows.some((r) => r < 0 || r >= rows) || uniqCols.some((c) => c < 0 || c >= cols)) {
    return {
      correct: false,
      feedback: '所选行号或列号超出矩阵范围。',
      diagnosticTag: 'concept',
    };
  }

  if (uniqRows.length === 0 || uniqCols.length === 0) {
    return {
      correct: false,
      feedback: `请在原矩阵中勾选 ${rank} 行和 ${rank} 列组成一个 ${rank} 阶子式。`,
      diagnosticTag: 'concept',
    };
  }

  if (uniqRows.length !== uniqCols.length) {
    return {
      correct: false,
      feedback: `子式必须是方阵行列式：当前选了 ${uniqRows.length} 行、${uniqCols.length} 列，行数与列数不相等。`,
      diagnosticTag: 'concept',
    };
  }

  if (uniqRows.length !== rank) {
    return {
      correct: false,
      feedback: `最高阶非零子式的阶数必须等于矩阵的秩 R(A) = ${rank}，当前选的是 ${uniqRows.length} 阶子式。`,
      diagnosticTag: 'concept',
    };
  }

  const sub = matSubmatrix(A, uniqRows, uniqCols);
  const det = matDet(sub);
  const detStr = qToString(det);

  if (isZero(det)) {
    return {
      correct: false,
      detStr,
      feedback: `所选第 {${uniqRows.map((r) => r + 1).join(', ')}} 行与第 {${uniqCols.map((c) => c + 1).join(', ')}} 列构成的 ${rank} 阶子式行列式为 0（这些行或列线性相关），请重新挑选非零子式！`,
      diagnosticTag: 'edge-case',
    };
  }

  return {
    correct: true,
    detStr,
    feedback: `完全正确！第 {${uniqRows.map((r) => r + 1).join(', ')}} 行与第 {${uniqCols.map((c) => c + 1).join(', ')}} 列构成的 ${rank} 阶子式行列式为 ${detStr} ≠ 0（最高阶非零子式不唯一，你的选法合法有效）。`,
  };
}

/**
 * Grade Section 2.2 mandatory mastery core task:
 * 1) Full exact product matrix C = AB
 * 2) Row/column provenance of a designated entry c_{targetRow+1, targetCol+1}
 */
export function gradeCoreTask2_2(params: {
  A: QInput[][];
  B: QInput[][];
  studentMatrix: string[][];
  targetRow: number; // 0-indexed
  targetCol: number; // 0-indexed
  selectedARow: number | null; // 0-indexed
  selectedBCol: number | null; // 0-indexed
}): GradeResult {
  const expected = matMul(matFrom(params.A), matFrom(params.B));
  const matGrade = gradeMatrix(params.studentMatrix, expected);

  const rowOk = params.selectedARow === params.targetRow;
  const colOk = params.selectedBCol === params.targetCol;

  if (!matGrade.correct) {
    return {
      ...matGrade,
      feedback: `乘积矩阵尚有错误：${matGrade.feedback}`,
    };
  }

  if (params.selectedARow === null || params.selectedBCol === null) {
    return {
      correct: false,
      feedback: `乘积矩阵已全部算对！请继续说明元素 c_{${params.targetRow + 1},${params.targetCol + 1}} 取自 A 的哪一行与 B 的哪一列。`,
      diagnosticTag: 'concept',
    };
  }

  if (!rowOk || !colOk) {
    return {
      correct: false,
      feedback: `乘积矩阵数值正确，但来源说明有误：c_{${params.targetRow + 1},${params.targetCol + 1}} 位于第 ${params.targetRow + 1} 行、第 ${params.targetCol + 1} 列，应取左矩阵 A 的第 ${params.targetRow + 1} 行与右矩阵 B 的第 ${params.targetCol + 1} 列。`,
      diagnosticTag: 'concept',
    };
  }

  return {
    correct: true,
    feedback: `核心任务全部通过！乘积矩阵 AB 精确无误，且准确掌握了 c_{${params.targetRow + 1},${params.targetCol + 1}} 由 A 的第 ${params.targetRow + 1} 行与 B 的第 ${params.targetCol + 1} 列点积得到。`,
  };
}

/**
 * Grade an augmented-matrix (A|b) rank & solvability question.
 */
export function gradeAugmentedRank(params: {
  rankAInput: string;
  rankAugInput: string;
  solvabilityChoice: 'solvable' | 'unsolvable' | '';
  expectedRankA: number;
  expectedRankAug: number;
  expectedSolvable: boolean;
}): GradeResult {
  const rA = tryParseQ(params.rankAInput);
  const rAug = tryParseQ(params.rankAugInput);
  if (!rA.ok) {
    return { correct: false, inputError: true, feedback: `R(A) 输入无效：${rA.error}`, diagnosticTag: 'calculation' };
  }
  if (!rAug.ok) {
    return { correct: false, inputError: true, feedback: `R(A|b) 输入无效：${rAug.error}`, diagnosticTag: 'calculation' };
  }
  if (!params.solvabilityChoice) {
    return { correct: false, inputError: true, feedback: '请选择方程组 Ax = b 是否有解。', diagnosticTag: 'concept' };
  }

  const okA = qEquals(rA.value, tryParseQ(String(params.expectedRankA)).ok ? (tryParseQ(String(params.expectedRankA)) as { ok: true; value: Q }).value : rA.value);
  const okAug = qEquals(rAug.value, tryParseQ(String(params.expectedRankAug)).ok ? (tryParseQ(String(params.expectedRankAug)) as { ok: true; value: Q }).value : rAug.value);
  const okSolve = (params.solvabilityChoice === 'solvable') === params.expectedSolvable;

  if (okA && okAug && okSolve) {
    return {
      correct: true,
      feedback: `完全正确！R(A) = ${params.expectedRankA}，R(A|b) = ${params.expectedRankAug}，故方程组 Ax = b ${params.expectedSolvable ? '有解' : '无解'}。`,
    };
  }

  const msgs: string[] = [];
  if (!okA) msgs.push(`R(A) 数值有误（当前为 ${qToString(rA.value)}）`);
  if (!okAug) msgs.push(`R(A|b) 数值有误（当前为 ${qToString(rAug.value)}）`);
  if (!okSolve) {
    msgs.push('方程组是否有解的判断有误（记住：R(A) = R(A|b) 时有解，R(A) < R(A|b) 时出现 0 = c 矛盾行而无解）');
  }
  return {
    correct: false,
    feedback: msgs.join('；') + '。',
    diagnosticTag: !okSolve ? 'concept' : 'calculation',
  };
}
