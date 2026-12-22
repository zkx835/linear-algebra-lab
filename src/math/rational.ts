import Fraction from 'fraction.js';

export type Q = Fraction;
export type QInput = Fraction | number | string | bigint;

/**
 * Parse a rational number from string, number, bigint, or Fraction.
 * Normalizes Unicode minus, whitespace, and rejects NaN / Infinity / zero denominator.
 */
export function q(input: QInput): Q {
  if (input instanceof Fraction) {
    return input.clone();
  }
  if (typeof input === 'number') {
    if (!Number.isFinite(input)) {
      throw new Error(`非法数值输入: ${input}`);
    }
    return new Fraction(input);
  }
  if (typeof input === 'bigint') {
    return new Fraction(input);
  }
  const cleaned = input
    .trim()
    .replace(/−/g, '-')
    .replace(/\s*\/\s*/g, '/')
    .replace(/(^|\/)([+-])\s+/g, '$1$2');
  if (/\s/.test(cleaned)) {
    throw new Error('数字中间不能有空格');
  }
  if (!cleaned) {
    throw new Error('输入不能为空');
  }
  // Support simple "a/b" where a or b might be negative or decimals
  if (cleaned.includes('/')) {
    const parts = cleaned.split('/');
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      throw new Error(`无法解析分数表达式: "${input}"`);
    }
    const num = new Fraction(parts[0]);
    const den = new Fraction(parts[1]);
    if (den.n === 0n) {
      throw new Error('分母不能为零');
    }
    return num.div(den);
  }
  try {
    return new Fraction(cleaned);
  } catch {
    throw new Error(`无法解析有理数: "${input}"`);
  }
}

export function tryParseQ(input: string): { ok: true; value: Q } | { ok: false; error: string } {
  try {
    return { ok: true, value: q(input) };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : '格式错误' };
  }
}

export const Q_ZERO = new Fraction(0);
export const Q_ONE = new Fraction(1);
export const Q_NEG_ONE = new Fraction(-1);

export function isZero(x: Q): boolean {
  return x.n === 0n;
}

export function isOne(x: Q): boolean {
  return x.s === 1n && x.n === 1n && x.d === 1n;
}

export function isNegOne(x: Q): boolean {
  return x.s === -1n && x.n === 1n && x.d === 1n;
}

export function isNegative(x: Q): boolean {
  return x.n !== 0n && x.s < 0n;
}

export function qEquals(a: Q, b: Q): boolean {
  return a.equals(b);
}

export function qAdd(a: Q, b: Q): Q {
  return a.add(b);
}

export function qSub(a: Q, b: Q): Q {
  return a.sub(b);
}

export function qMul(a: Q, b: Q): Q {
  return a.mul(b);
}

export function qDiv(a: Q, b: Q): Q {
  if (isZero(b)) {
    throw new Error('除以零错误');
  }
  return a.div(b);
}

export function qNeg(a: Q): Q {
  return a.neg();
}

export function qAbs(a: Q): Q {
  return a.abs();
}

export function qInv(a: Q): Q {
  if (isZero(a)) {
    throw new Error('零没有倒数');
  }
  return a.inverse();
}

export function qToNumber(a: Q): number {
  return a.valueOf();
}

export function qToString(a: Q): string {
  if (a.n === 0n) return '0';
  const sign = a.s < 0n ? '-' : '';
  if (a.d === 1n) return `${sign}${a.n.toString()}`;
  return `${sign}${a.n.toString()}/${a.d.toString()}`;
}

export function qToLatex(a: Q): string {
  if (a.n === 0n) return '0';
  const sign = a.s < 0n ? '-' : '';
  if (a.d === 1n) return `${sign}${a.n.toString()}`;
  return `${sign}\\frac{${a.n.toString()}}{${a.d.toString()}}`;
}

/**
 * Format signed term for LaTeX expressions, e.g. "+ 2x" or "- \frac{1}{2}x".
 */
export function qToSignedFactorLatex(a: Q, symbol: string, isFirst = false): string {
  if (isZero(a)) return '';
  const neg = isNegative(a);
  const absVal = qAbs(a);
  const absLatex = isOne(absVal) ? '' : qToLatex(absVal);
  if (isFirst) {
    return `${neg ? '-' : ''}${absLatex}${symbol}`;
  }
  return `${neg ? ' - ' : ' + '}${absLatex}${symbol}`;
}
