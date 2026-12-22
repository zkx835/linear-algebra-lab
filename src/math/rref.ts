import {
  ExactMatrix,
  matClone,
  matDet,
  matDims,
  matHStack,
  matIdentity,
  matSubmatrix,
  matTranspose,
} from './matrix';
import {
  Q,
  Q_NEG_ONE,
  Q_ONE,
  Q_ZERO,
  isNegative,
  isOne,
  isZero,
  qAbs,
  qAdd,
  qDiv,
  qMul,
  qNeg,
  qToLatex,
} from './rational';

export type RowOp =
  | { type: 'swap'; i: number; j: number }
  | { type: 'scale'; i: number; k: Q }
  | { type: 'add'; target: number; source: number; k: Q };

export interface EliminationStep {
  op: RowOp;
  opLatex: string;
  explanation: string;
  matrixBefore: ExactMatrix;
  matrixAfter: ExactMatrix;
}

export interface PivotPosition {
  row: number;
  col: number;
}

export interface RREFResult {
  result: ExactMatrix;
  steps: EliminationStep[];
  rank: number;
  pivots: PivotPosition[];
  elementaryMatrices: ExactMatrix[];
  detMultiplier: Q; // det(result) = detMultiplier * det(original) for square matrices
}

export function rowOpToLatex(op: RowOp): string {
  if (op.type === 'swap') {
    return `r_{${op.i + 1}} \\leftrightarrow r_{${op.j + 1}}`;
  }
  if (op.type === 'scale') {
    return `r_{${op.i + 1}} \\times ${qToLatex(op.k)}`;
  }
  const absK = qAbs(op.k);
  const sign = isNegative(op.k) ? '-' : '+';
  const coeff = isOne(absK) ? '' : qToLatex(absK);
  return `r_{${op.target + 1}} ${sign} ${coeff}r_{${op.source + 1}}`;
}

export function rowOpToChinese(op: RowOp): string {
  if (op.type === 'swap') {
    return `交换第 ${op.i + 1} 行与第 ${op.j + 1} 行`;
  }
  if (op.type === 'scale') {
    return `第 ${op.i + 1} 行乘以 ${qToLatex(op.k)}`;
  }
  const absK = qAbs(op.k);
  const action = isNegative(op.k) ? '减去' : '加上';
  return `第 ${op.target + 1} 行${action}第 ${op.source + 1} 行的 ${qToLatex(absK)} 倍`;
}

export function applyRowOp(A: ExactMatrix, op: RowOp): ExactMatrix {
  const { rows, cols } = matDims(A);
  const M = matClone(A);

  if (op.type === 'swap') {
    if (op.i < 0 || op.i >= rows || op.j < 0 || op.j >= rows) {
      throw new Error(`行交换索引越界: ${op.i + 1}, ${op.j + 1}`);
    }
    [M[op.i], M[op.j]] = [M[op.j], M[op.i]];
    return M;
  }

  if (op.type === 'scale') {
    if (op.i < 0 || op.i >= rows) {
      throw new Error(`行倍乘索引越界: ${op.i + 1}`);
    }
    if (isZero(op.k)) {
      throw new Error('初等行变换的数乘倍数 k 不能为零');
    }
    for (let c = 0; c < cols; c++) {
      M[op.i][c] = qMul(M[op.i][c], op.k);
    }
    return M;
  }

  if (op.target < 0 || op.target >= rows || op.source < 0 || op.source >= rows) {
    throw new Error(`行倍加索引越界: ${op.target + 1}, ${op.source + 1}`);
  }
  if (op.target === op.source) {
    throw new Error('倍加变换的目标行与源行不能相同（否则等价于数乘，且 k=-1 时会违法清零整行）');
  }
  for (let c = 0; c < cols; c++) {
    M[op.target][c] = qAdd(M[op.target][c], qMul(op.k, M[op.source][c]));
  }
  return M;
}

export function elementaryMatrix(n: number, op: RowOp): ExactMatrix {
  return applyRowOp(matIdentity(n), op);
}

/**
 * Compute Row Echelon Form (行阶梯形) using only swaps and row-additions
 * (preserving determinant magnitude, only flipping sign on row swaps).
 */
export function toRowEchelon(A: ExactMatrix): RREFResult {
  const { rows, cols } = matDims(A);
  let M = matClone(A);
  const steps: EliminationStep[] = [];
  const elementaryMatrices: ExactMatrix[] = [];
  const pivots: PivotPosition[] = [];
  let detMultiplier = Q_ONE.clone();

  let pivotRow = 0;
  for (let col = 0; col < cols && pivotRow < rows; col++) {
    let found = -1;
    for (let r = pivotRow; r < rows; r++) {
      if (!isZero(M[r][col])) {
        found = r;
        break;
      }
    }
    if (found === -1) continue;

    if (found !== pivotRow) {
      const op: RowOp = { type: 'swap', i: pivotRow, j: found };
      const next = applyRowOp(M, op);
      steps.push({
        op,
        opLatex: rowOpToLatex(op),
        explanation: `第 ${pivotRow + 1} 行第 ${col + 1} 列为 0，与下方非零行（第 ${found + 1} 行）交换`,
        matrixBefore: M,
        matrixAfter: next,
      });
      elementaryMatrices.push(elementaryMatrix(rows, op));
      detMultiplier = qNeg(detMultiplier);
      M = next;
    }

    const pivotVal = M[pivotRow][col];
    for (let r = pivotRow + 1; r < rows; r++) {
      if (isZero(M[r][col])) continue;
      const k = qNeg(qDiv(M[r][col], pivotVal));
      const op: RowOp = { type: 'add', target: r, source: pivotRow, k };
      const next = applyRowOp(M, op);
      steps.push({
        op,
        opLatex: rowOpToLatex(op),
        explanation: `消去第 ${r + 1} 行第 ${col + 1} 列的非零元`,
        matrixBefore: M,
        matrixAfter: next,
      });
      elementaryMatrices.push(elementaryMatrix(rows, op));
      M = next;
    }

    pivots.push({ row: pivotRow, col });
    pivotRow++;
  }

  return {
    result: M,
    steps,
    rank: pivots.length,
    pivots,
    elementaryMatrices,
    detMultiplier,
  };
}

/**
 * Compute Reduced Row Echelon Form (行最简形) with full step trace.
 */
export function toRREF(A: ExactMatrix): RREFResult {
  const { rows } = matDims(A);
  const echelon = toRowEchelon(A);
  let M = matClone(echelon.result);
  const steps = [...echelon.steps];
  const elementaryMatrices = [...echelon.elementaryMatrices];
  let detMultiplier = echelon.detMultiplier.clone();

  // Scale pivot rows to 1 and eliminate entries above pivots (bottom-up)
  for (let idx = echelon.pivots.length - 1; idx >= 0; idx--) {
    const { row, col } = echelon.pivots[idx];
    const pivotVal = M[row][col];
    if (!isOne(pivotVal)) {
      const k = qDiv(Q_ONE, pivotVal);
      const op: RowOp = { type: 'scale', i: row, k };
      const next = applyRowOp(M, op);
      steps.push({
        op,
        opLatex: rowOpToLatex(op),
        explanation: `将第 ${row + 1} 行的首非零元化为 1`,
        matrixBefore: M,
        matrixAfter: next,
      });
      elementaryMatrices.push(elementaryMatrix(rows, op));
      detMultiplier = qMul(detMultiplier, k);
      M = next;
    }

    for (let r = 0; r < row; r++) {
      if (isZero(M[r][col])) continue;
      const k = qNeg(M[r][col]);
      const op: RowOp = { type: 'add', target: r, source: row, k };
      const next = applyRowOp(M, op);
      steps.push({
        op,
        opLatex: rowOpToLatex(op),
        explanation: `将主元所在列（第 ${col + 1} 列）上方第 ${r + 1} 行元素化为 0`,
        matrixBefore: M,
        matrixAfter: next,
      });
      elementaryMatrices.push(elementaryMatrix(rows, op));
      M = next;
    }
  }

  return {
    result: M,
    steps,
    rank: echelon.rank,
    pivots: echelon.pivots,
    elementaryMatrices,
    detMultiplier,
  };
}

/**
 * Structurally verify whether matrix A is in valid Row Echelon Form (行阶梯形):
 * - All zero rows appear at the bottom.
 * - Each non-zero row's leading entry (pivot) is strictly to the right of the previous row's pivot.
 */
export function isRowEchelonForm(A: ExactMatrix): boolean {
  const { rows, cols } = matDims(A);
  let prevPivotCol = -1;
  let seenZeroRow = false;

  for (let r = 0; r < rows; r++) {
    let leadCol = -1;
    for (let c = 0; c < cols; c++) {
      if (!isZero(A[r][c])) {
        leadCol = c;
        break;
      }
    }
    if (leadCol === -1) {
      seenZeroRow = true;
    } else {
      if (seenZeroRow) return false;
      if (leadCol <= prevPivotCol) return false;
      prevPivotCol = leadCol;
    }
  }
  return true;
}

export function matRank(A: ExactMatrix): number {
  return toRowEchelon(A).rank;
}

export interface HighestMinorResult {
  rank: number;
  rowIndices: number[];
  colIndices: number[];
  submatrix: ExactMatrix | null;
  det: Q;
}

/**
 * Find an exact r × r nonzero minor of A (matching Tongji 3.2 method:
 * pivot columns of A give independent columns; pivot columns of A^T give independent rows).
 */
export function findHighestNonzeroMinor(A: ExactMatrix): HighestMinorResult {
  const colRref = toRowEchelon(A);
  const rank = colRref.rank;
  if (rank === 0) {
    return { rank: 0, rowIndices: [], colIndices: [], submatrix: null, det: Q_ZERO.clone() };
  }
  const colIndices = colRref.pivots.map((p) => p.col);
  const rowRref = toRowEchelon(matTranspose(A));
  const rowIndices = rowRref.pivots.map((p) => p.col);

  const submatrix = matSubmatrix(A, rowIndices, colIndices);
  const det = matDet(submatrix);

  return {
    rank,
    rowIndices,
    colIndices,
    submatrix,
    det,
  };
}

export interface LinearSystemSolution {
  status: 'inconsistent' | 'unique' | 'infinite';
  rankA: number;
  rankAugmented: number;
  numVars: number;
  pivotCols: number[];
  freeCols: number[];
  particular: Q[] | null;
  basis: Q[][]; // Fundamental solution set for Ax = 0
}

export function solveLinearSystem(A: ExactMatrix, b?: Q[]): LinearSystemSolution {
  const { rows, cols } = matDims(A);
  const rhs: ExactMatrix = b
    ? b.map((val) => [val.clone()])
    : Array.from({ length: rows }, () => [Q_ZERO.clone()]);

  if (rhs.length !== rows) {
    throw new Error(`常数列向量维数 (${rhs.length}) 与矩阵行数 (${rows}) 不匹配`);
  }

  const augmented = matHStack(A, rhs);
  const rrefAug = toRREF(augmented);

  const pivotCols: number[] = [];
  let inconsistent = false;
  for (const p of rrefAug.pivots) {
    if (p.col === cols) {
      inconsistent = true;
    } else {
      pivotCols.push(p.col);
    }
  }

  const rankA = pivotCols.length;
  const rankAugmented = rrefAug.pivots.length;

  if (inconsistent) {
    return {
      status: 'inconsistent',
      rankA,
      rankAugmented,
      numVars: cols,
      pivotCols,
      freeCols: [],
      particular: null,
      basis: [],
    };
  }

  const pivotSet = new Set(pivotCols);
  const freeCols: number[] = [];
  for (let c = 0; c < cols; c++) {
    if (!pivotSet.has(c)) freeCols.push(c);
  }

  // Particular solution: set all free variables = 0
  const particular: Q[] = Array.from({ length: cols }, () => Q_ZERO.clone());
  for (let r = 0; r < pivotCols.length; r++) {
    const pCol = pivotCols[r];
    particular[pCol] = rrefAug.result[r][cols].clone();
  }

  // Fundamental solution set (基础解系): set freeCols[k] = 1, others = 0
  const basis: Q[][] = freeCols.map((freeCol) => {
    const vec: Q[] = Array.from({ length: cols }, () => Q_ZERO.clone());
    vec[freeCol] = Q_ONE.clone();
    for (let r = 0; r < pivotCols.length; r++) {
      const pCol = pivotCols[r];
      vec[pCol] = qMul(Q_NEG_ONE, rrefAug.result[r][freeCol]);
    }
    return vec;
  });

  return {
    status: freeCols.length === 0 ? 'unique' : 'infinite',
    rankA,
    rankAugmented,
    numVars: cols,
    pivotCols,
    freeCols,
    particular,
    basis,
  };
}
