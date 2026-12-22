import {
  Q,
  QInput,
  Q_ONE,
  Q_ZERO,
  isZero,
  q,
  qAdd,
  qDiv,
  qEquals,
  qMul,
  qNeg,
  qSub,
  qToLatex,
  qToNumber,
} from './rational';

export type ExactMatrix = Q[][];

export function matFrom(rows: QInput[][]): ExactMatrix {
  if (!rows.length || !rows[0].length) {
    throw new Error('矩阵不能为空');
  }
  const cols = rows[0].length;
  return rows.map((row, rIdx) => {
    if (row.length !== cols) {
      throw new Error(`第 ${rIdx + 1} 行列数 (${row.length}) 与第 1 行 (${cols}) 不一致`);
    }
    return row.map((cell) => q(cell));
  });
}

export function matDims(A: ExactMatrix): { rows: number; cols: number } {
  if (!A.length || !A[0].length) {
    throw new Error('矩阵不能为空');
  }
  return { rows: A.length, cols: A[0].length };
}

export function matClone(A: ExactMatrix): ExactMatrix {
  return A.map((row) => row.map((cell) => cell.clone()));
}

export function matZero(rows: number, cols: number): ExactMatrix {
  if (rows <= 0 || cols <= 0) throw new Error('矩阵维度必须为正整数');
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => Q_ZERO.clone()));
}

export function matIdentity(n: number): ExactMatrix {
  if (n <= 0) throw new Error('单位矩阵阶数必须为正整数');
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (__, j) => (i === j ? Q_ONE.clone() : Q_ZERO.clone())),
  );
}

export function matDiag(diag: QInput[]): ExactMatrix {
  const n = diag.length;
  if (n <= 0) throw new Error('对角阵阶数必须为正整数');
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (__, j) => (i === j ? q(diag[i]) : Q_ZERO.clone())),
  );
}

export function matEquals(A: ExactMatrix, B: ExactMatrix): boolean {
  const dA = matDims(A);
  const dB = matDims(B);
  if (dA.rows !== dB.rows || dA.cols !== dB.cols) return false;
  for (let i = 0; i < dA.rows; i++) {
    for (let j = 0; j < dA.cols; j++) {
      if (!qEquals(A[i][j], B[i][j])) return false;
    }
  }
  return true;
}

export function matIsZero(A: ExactMatrix): boolean {
  return A.every((row) => row.every((cell) => isZero(cell)));
}

export function matIsSquare(A: ExactMatrix): boolean {
  const { rows, cols } = matDims(A);
  return rows === cols;
}

export function matIsSymmetric(A: ExactMatrix): boolean {
  const { rows, cols } = matDims(A);
  if (rows !== cols) return false;
  for (let i = 0; i < rows; i++) {
    for (let j = i + 1; j < cols; j++) {
      if (!qEquals(A[i][j], A[j][i])) return false;
    }
  }
  return true;
}

export function matIsSkewSymmetric(A: ExactMatrix): boolean {
  const { rows, cols } = matDims(A);
  if (rows !== cols) return false;
  for (let i = 0; i < rows; i++) {
    if (!isZero(A[i][i])) return false;
    for (let j = i + 1; j < cols; j++) {
      if (!qEquals(A[i][j], qNeg(A[j][i]))) return false;
    }
  }
  return true;
}

export function matAdd(A: ExactMatrix, B: ExactMatrix): ExactMatrix {
  const dA = matDims(A);
  const dB = matDims(B);
  if (dA.rows !== dB.rows || dA.cols !== dB.cols) {
    throw new Error(`矩阵加法要求同型矩阵，当前为 ${dA.rows}×${dA.cols} 与 ${dB.rows}×${dB.cols}`);
  }
  return A.map((row, i) => row.map((cell, j) => qAdd(cell, B[i][j])));
}

export function matSub(A: ExactMatrix, B: ExactMatrix): ExactMatrix {
  const dA = matDims(A);
  const dB = matDims(B);
  if (dA.rows !== dB.rows || dA.cols !== dB.cols) {
    throw new Error(`矩阵减法要求同型矩阵，当前为 ${dA.rows}×${dA.cols} 与 ${dB.rows}×${dB.cols}`);
  }
  return A.map((row, i) => row.map((cell, j) => qSub(cell, B[i][j])));
}

export function matScale(k: QInput, A: ExactMatrix): ExactMatrix {
  const scalar = q(k);
  return A.map((row) => row.map((cell) => qMul(scalar, cell)));
}

export function matTranspose(A: ExactMatrix): ExactMatrix {
  const { rows, cols } = matDims(A);
  return Array.from({ length: cols }, (_, j) => Array.from({ length: rows }, (__, i) => A[i][j].clone()));
}

export function matTrace(A: ExactMatrix): Q {
  const { rows, cols } = matDims(A);
  if (rows !== cols) throw new Error('只有方阵才能计算迹 tr(A)');
  let sum = Q_ZERO.clone();
  for (let i = 0; i < rows; i++) {
    sum = qAdd(sum, A[i][i]);
  }
  return sum;
}

export interface DotProductStep {
  row: number;
  col: number;
  termsLatex: string;
  value: Q;
}

export function matMulWithTrace(
  A: ExactMatrix,
  B: ExactMatrix,
): { result: ExactMatrix; steps: DotProductStep[][] } {
  const dA = matDims(A);
  const dB = matDims(B);
  if (dA.cols !== dB.rows) {
    throw new Error(`矩阵不可相乘：左矩阵列数 (${dA.cols}) 不等于右矩阵行数 (${dB.rows})`);
  }
  const result = matZero(dA.rows, dB.cols);
  const steps: DotProductStep[][] = [];

  for (let i = 0; i < dA.rows; i++) {
    const rowSteps: DotProductStep[] = [];
    for (let j = 0; j < dB.cols; j++) {
      let acc = Q_ZERO.clone();
      const termParts: string[] = [];
      for (let k = 0; k < dA.cols; k++) {
        const aVal = A[i][k];
        const bVal = B[k][j];
        acc = qAdd(acc, qMul(aVal, bVal));
        const aStr = aVal.s < 0n && aVal.n !== 0n ? `(${qToLatex(aVal)})` : qToLatex(aVal);
        const bStr = bVal.s < 0n && bVal.n !== 0n ? `(${qToLatex(bVal)})` : qToLatex(bVal);
        termParts.push(`${aStr} \\cdot ${bStr}`);
      }
      result[i][j] = acc;
      rowSteps.push({
        row: i,
        col: j,
        termsLatex: `${termParts.join(' + ')} = ${qToLatex(acc)}`,
        value: acc,
      });
    }
    steps.push(rowSteps);
  }

  return { result, steps };
}

export function matMul(A: ExactMatrix, B: ExactMatrix): ExactMatrix {
  return matMulWithTrace(A, B).result;
}

export function matPow(A: ExactMatrix, power: number): ExactMatrix {
  const { rows, cols } = matDims(A);
  if (rows !== cols) throw new Error('只有方阵才能计算幂');
  if (!Number.isInteger(power)) throw new Error('矩阵幂次必须为整数');
  if (power === 0) return matIdentity(rows);
  if (power < 0) {
    const inv = matInverse(A);
    return matPow(inv, -power);
  }
  let res = matIdentity(rows);
  let base = matClone(A);
  let exp = power;
  while (exp > 0) {
    if (exp % 2 === 1) res = matMul(res, base);
    exp = Math.floor(exp / 2);
    if (exp > 0) base = matMul(base, base);
  }
  return res;
}

export function matHStack(A: ExactMatrix, B: ExactMatrix): ExactMatrix {
  const dA = matDims(A);
  const dB = matDims(B);
  if (dA.rows !== dB.rows) {
    throw new Error(`水平拼接要求行数相同，当前为 ${dA.rows} 与 ${dB.rows}`);
  }
  return A.map((row, i) => [...row.map((c) => c.clone()), ...B[i].map((c) => c.clone())]);
}

export function matVStack(A: ExactMatrix, B: ExactMatrix): ExactMatrix {
  const dA = matDims(A);
  const dB = matDims(B);
  if (dA.cols !== dB.cols) {
    throw new Error(`垂直拼接要求列数相同，当前为 ${dA.cols} 与 ${dB.cols}`);
  }
  return [...matClone(A), ...matClone(B)];
}

export function matSubmatrix(A: ExactMatrix, rowIndices: number[], colIndices: number[]): ExactMatrix {
  return rowIndices.map((r) => colIndices.map((c) => A[r][c].clone()));
}

export function matMinorMatrix(A: ExactMatrix, removeRow: number, removeCol: number): ExactMatrix {
  const { rows, cols } = matDims(A);
  if (rows <= 1 || cols <= 1) throw new Error('1 阶矩阵没有余子式');
  const rIdx = Array.from({ length: rows }, (_, i) => i).filter((i) => i !== removeRow);
  const cIdx = Array.from({ length: cols }, (_, j) => j).filter((j) => j !== removeCol);
  return matSubmatrix(A, rIdx, cIdx);
}

/**
 * Exact determinant via upper-triangular elimination with row-swap sign tracking.
 * Handles 1x1 matrices properly: det([[a]]) = a (not |a| absolute value!).
 */
export function matDet(A: ExactMatrix): Q {
  const { rows, cols } = matDims(A);
  if (rows !== cols) throw new Error('只有方阵才能计算行列式');
  if (rows === 1) return A[0][0].clone();
  if (rows === 2) {
    return qSub(qMul(A[0][0], A[1][1]), qMul(A[0][1], A[1][0]));
  }

  const M = matClone(A);
  let sign = 1;
  let det = Q_ONE.clone();

  for (let col = 0; col < rows; col++) {
    let pivotRow = -1;
    for (let r = col; r < rows; r++) {
      if (!isZero(M[r][col])) {
        pivotRow = r;
        break;
      }
    }
    if (pivotRow === -1) return Q_ZERO.clone();
    if (pivotRow !== col) {
      [M[col], M[pivotRow]] = [M[pivotRow], M[col]];
      sign = -sign;
    }
    const pivot = M[col][col];
    det = qMul(det, pivot);

    for (let r = col + 1; r < rows; r++) {
      if (isZero(M[r][col])) continue;
      const factor = qDiv(M[r][col], pivot);
      for (let c = col; c < rows; c++) {
        M[r][c] = qSub(M[r][c], qMul(factor, M[col][c]));
      }
    }
  }
  return sign < 0 ? qNeg(det) : det;
}

export function matCofactor(A: ExactMatrix, row: number, col: number): Q {
  const { rows, cols } = matDims(A);
  if (rows !== cols) throw new Error('只有方阵才能计算代数余子式');
  if (rows === 1) return Q_ONE.clone();
  const minorDet = matDet(matMinorMatrix(A, row, col));
  return (row + col) % 2 === 0 ? minorDet : qNeg(minorDet);
}

/**
 * Adjugate matrix A*: (A*)_{ij} = A_{ji} (transpose of cofactor matrix!).
 */
export function matAdjugate(A: ExactMatrix): ExactMatrix {
  const { rows, cols } = matDims(A);
  if (rows !== cols) throw new Error('只有方阵才有伴随矩阵');
  if (rows === 1) return [[Q_ONE.clone()]];
  return Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (__, j) => matCofactor(A, j, i)),
  );
}

export function matInverse(A: ExactMatrix): ExactMatrix {
  const { rows, cols } = matDims(A);
  if (rows !== cols) throw new Error('只有方阵才能求逆矩阵');
  const det = matDet(A);
  if (isZero(det)) {
    throw new Error('矩阵行列式为零（奇异矩阵），不可逆');
  }
  const adj = matAdjugate(A);
  return matScale(qDiv(Q_ONE, det), adj);
}

export function matToNumbers(A: ExactMatrix): number[][] {
  return A.map((row) => row.map((cell) => qToNumber(cell)));
}

export function matFromCols(cols: QInput[][]): ExactMatrix {
  if (!cols.length) throw new Error('列向量组不能为空');
  const dim = cols[0].length;
  if (dim === 0) throw new Error('向量维数不能为零');
  for (let j = 0; j < cols.length; j++) {
    if (cols[j].length !== dim) {
      throw new Error(`第 ${j + 1} 个列向量维数 (${cols[j].length}) 与第 1 个 (${dim}) 不一致`);
    }
  }
  return Array.from({ length: dim }, (_, i) =>
    Array.from({ length: cols.length }, (__, j) => q(cols[j][i])),
  );
}

export function matToCols(A: ExactMatrix): Q[][] {
  const { rows, cols } = matDims(A);
  return Array.from({ length: cols }, (_, j) =>
    Array.from({ length: rows }, (__, i) => A[i][j].clone()),
  );
}

export function matToLatex(
  A: ExactMatrix,
  opts?: { env?: 'pmatrix' | 'bmatrix' | 'vmatrix'; partitionCol?: number },
): string {
  const env = opts?.env ?? 'pmatrix';
  const partitionCol = opts?.partitionCol;
  const cols = A[0]?.length ?? 0;

  if (partitionCol !== undefined && partitionCol > 0 && partitionCol < cols) {
    const colSpec = 'c'.repeat(partitionCol) + '|' + 'c'.repeat(cols - partitionCol);
    const body = A.map((row) => row.map((c) => qToLatex(c)).join(' & ')).join(' \\\\ ');
    const leftDelim = env === 'bmatrix' ? '[' : env === 'vmatrix' ? '|' : '(';
    const rightDelim = env === 'bmatrix' ? ']' : env === 'vmatrix' ? '|' : ')';
    return `\\left${leftDelim}\\begin{array}{${colSpec}}${body}\\end{array}\\right${rightDelim}`;
  }

  const body = A.map((row) => row.map((c) => qToLatex(c)).join(' & ')).join(' \\\\ ');
  return `\\begin{${env}}${body}\\end{${env}}`;
}
