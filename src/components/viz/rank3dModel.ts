import { matDet, matFrom, matToNumbers } from '@/math/matrix';
import { qToString, tryParseQ } from '@/math/rational';
import { matRank } from '@/math/rref';

export interface Rank3DCellIssue {
  row: number; // 0-indexed
  col: number; // 0-indexed
  raw: string;
  kind: 'incomplete' | 'invalid';
  reason: string;
}

export interface ValidRank3DState {
  rank: number;
  detStr: string;
  num: number[][];
}

export type Rank3DEvaluation =
  | {
      status: 'valid';
      current: ValidRank3DState;
      issues: [];
    }
  | {
      status: 'incomplete' | 'invalid';
      /** 暂停数值与图形更新，保留上一幅有效状态（若有） */
      retained: ValidRank3DState | null;
      issues: Rank3DCellIssue[];
    };

/**
 * 区分合法零矩阵、编辑中的空值/半成品输入，以及非法表达式（如 1/0、字母等）。
 * 只有当 3×3 全部单元格均为合法有理数时才计算并更新秩、行列式与三维图形。
 */
export function evaluateRank3DMatrix(
  matrixStr: string[][],
  lastValid: ValidRank3DState | null,
): Rank3DEvaluation {
  const issues: Rank3DCellIssue[] = [];

  for (let r = 0; r < matrixStr.length; r++) {
    for (let c = 0; c < (matrixStr[r]?.length ?? 0); c++) {
      const raw = matrixStr[r][c] ?? '';
      const trimmed = raw.trim().replace(/−/g, '-');

      if (trimmed === '') {
        issues.push({
          row: r,
          col: c,
          raw,
          kind: 'incomplete',
          reason: '单元格为空（正在编辑）',
        });
        continue;
      }

      if (trimmed === '-' || trimmed === '+' || /^[+-]?\d+(\.\d*)?\/$/.test(trimmed) || /^[+-]?\d+\.$/.test(trimmed)) {
        issues.push({
          row: r,
          col: c,
          raw,
          kind: 'incomplete',
          reason: '数值尚未输入完整（请补全数字或分母）',
        });
        continue;
      }

      const parsed = tryParseQ(trimmed);
      if (!parsed.ok) {
        issues.push({
          row: r,
          col: c,
          raw,
          kind: 'invalid',
          reason: parsed.error,
        });
      }
    }
  }

  if (issues.length > 0) {
    const hasInvalid = issues.some((i) => i.kind === 'invalid');
    return {
      status: hasInvalid ? 'invalid' : 'incomplete',
      retained: lastValid,
      issues,
    };
  }

  const exact = matFrom(matrixStr);
  const rank = matRank(exact);
  const det = matDet(exact);
  const num = matToNumbers(exact);

  return {
    status: 'valid',
    current: {
      rank,
      detStr: qToString(det),
      num,
    },
    issues: [],
  };
}
