import {
  ExactMatrix,
  matDims,
  matFromCols,
  matHStack,
  matIsZero,
  matMul,
  matToCols,
} from './matrix';
import { Q, Q_ZERO, qAdd, qDiv, qMul, qSub, isZero } from './rational';
import { matRank } from './rref';

/**
 * Check whether column vectors (each Q[] of length n) are linearly independent.
 */
export function areVectorsLinearlyIndependent(vectors: Q[][]): boolean {
  if (vectors.length === 0) return true;
  const M = matFromCols(vectors);
  return matRank(M) === vectors.length;
}

/**
 * Check whether vector b can be linearly represented by column vectors of A.
 */
export function canLinearlyRepresent(A: ExactMatrix, b: Q[]): boolean {
  const { rows } = matDims(A);
  if (b.length !== rows) {
    throw new Error(`向量维数 (${b.length}) 与矩阵行数 (${rows}) 不一致`);
  }
  const bCol = b.map((x) => [x.clone()]);
  return matRank(A) === matRank(matHStack(A, bCol));
}

/**
 * Check whether two column vector sets (represented as matrices A, B) are equivalent
 * (span the exact same subspace): R(A) == R(B) == R(A, B).
 */
export function areVectorSetsEquivalent(A: ExactMatrix, B: ExactMatrix): boolean {
  const dA = matDims(A);
  const dB = matDims(B);
  if (dA.rows !== dB.rows) return false;
  const rA = matRank(A);
  const rB = matRank(B);
  if (rA !== rB) return false;
  const rAB = matRank(matHStack(A, B));
  return rA === rAB;
}

/**
 * Verify if student's vectors form a valid fundamental solution set (基础解系) of Ax = 0.
 * Checks:
 *  1) Non-empty (unless Ax=0 only has zero solution and student gave 0 vectors)
 *  2) Dimension match
 *  3) Every vector satisfies A * v = 0
 *  4) Vectors are linearly independent
 *  5) Count equals n - R(A)
 */
export function isValidFundamentalSolutionSet(
  A: ExactMatrix,
  studentVectors: Q[][],
): { valid: boolean; reason?: string } {
  const { cols } = matDims(A);
  const rankA = matRank(A);
  const expectedDim = cols - rankA;

  if (expectedDim === 0) {
    if (studentVectors.length === 0) return { valid: true };
    return { valid: false, reason: '该齐次方程组只有零解，不存在非零基础解系' };
  }

  if (studentVectors.length !== expectedDim) {
    return {
      valid: false,
      reason: `基础解系应包含 n - R(A) = ${cols} - ${rankA} = ${expectedDim} 个线性无关解向量，你提交了 ${studentVectors.length} 个`,
    };
  }

  for (let idx = 0; idx < studentVectors.length; idx++) {
    if (studentVectors[idx].length !== cols) {
      return { valid: false, reason: `第 ${idx + 1} 个向量的维数应为 ${cols}` };
    }
  }

  const S = matFromCols(studentVectors);
  const prod = matMul(A, S);
  if (!matIsZero(prod)) {
    return { valid: false, reason: '提交的向量中存在不满足 Ax = 0 的非解向量' };
  }

  if (!areVectorsLinearlyIndependent(studentVectors)) {
    return { valid: false, reason: '提交的解向量之间存在线性相关，不能构成基础解系' };
  }

  return { valid: true };
}

/**
 * Verify if student's chosen vectors form a valid maximal linearly independent subset (极大线性无关组)
 * of the original column vectors in A (must come from span(A), be independent, and have size R(A)).
 */
export function isValidMaximalIndependentSubset(
  originalColsMatrix: ExactMatrix,
  candidateVectors: Q[][],
  options?: { mustBeExactColumnsOfOriginal?: boolean },
): { valid: boolean; reason?: string } {
  const { rows } = matDims(originalColsMatrix);
  const targetRank = matRank(originalColsMatrix);

  if (targetRank === 0) {
    return candidateVectors.length === 0
      ? { valid: true }
      : { valid: false, reason: '零向量组不存在非零极大无关组' };
  }

  if (candidateVectors.length !== targetRank) {
    return {
      valid: false,
      reason: `极大无关组所含向量个数应等于向量组的秩 ${targetRank}，当前为 ${candidateVectors.length}`,
    };
  }

  for (const v of candidateVectors) {
    if (v.length !== rows) {
      return { valid: false, reason: `向量维数应为 ${rows}` };
    }
  }

  if (options?.mustBeExactColumnsOfOriginal) {
    const origCols = matToCols(originalColsMatrix);
    for (let i = 0; i < candidateVectors.length; i++) {
      const cand = candidateVectors[i];
      const matchesOrig = origCols.some((oc) => oc.every((val, r) => val.equals(cand[r])));
      if (!matchesOrig) {
        return { valid: false, reason: `第 ${i + 1} 个向量不是原向量组中的成员` };
      }
    }
  }

  if (!areVectorsLinearlyIndependent(candidateVectors)) {
    return { valid: false, reason: '选出的向量组自身线性相关，不能作为极大无关组' };
  }

  const candMat = matFromCols(candidateVectors);
  if (!areVectorSetsEquivalent(originalColsMatrix, candMat)) {
    return { valid: false, reason: '选出的向量组与原向量组不等价（不能表出原向量组）' };
  }

  return { valid: true };
}

export function dotProduct(a: Q[], b: Q[]): Q {
  if (a.length !== b.length) throw new Error('内积要求两个向量维数相同');
  let sum = Q_ZERO.clone();
  for (let i = 0; i < a.length; i++) {
    sum = qAdd(sum, qMul(a[i], b[i]));
  }
  return sum;
}

export interface GramSchmidtStep {
  index: number;
  orthogonalVector: Q[];
  projections: Array<{ ontoIndex: number; coeff: Q }>;
}

/**
 * Exact rational Gram-Schmidt orthogonalization (before unit normalization).
 */
export function gramSchmidtOrthogonal(vectors: Q[][]): GramSchmidtStep[] {
  if (!areVectorsLinearlyIndependent(vectors)) {
    throw new Error('施密特正交化要求输入向量组线性无关');
  }

  const ortho: Q[][] = [];
  const steps: GramSchmidtStep[] = [];

  for (let k = 0; k < vectors.length; k++) {
    let b = vectors[k].map((x) => x.clone());
    const projections: Array<{ ontoIndex: number; coeff: Q }> = [];

    for (let j = 0; j < k; j++) {
      const denom = dotProduct(ortho[j], ortho[j]);
      if (isZero(denom)) throw new Error('正交化过程中出现零向量');
      const coeff = qDiv(dotProduct(vectors[k], ortho[j]), denom);
      projections.push({ ontoIndex: j, coeff });
      b = b.map((val, r) => qSub(val, qMul(coeff, ortho[j][r])));
    }

    ortho.push(b);
    steps.push({ index: k, orthogonalVector: b, projections });
  }

  return steps;
}
