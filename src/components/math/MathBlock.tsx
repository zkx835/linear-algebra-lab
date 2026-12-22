import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  math: string;
  display?: boolean;
  className?: string;
}

export const MathBlock: React.FC<MathBlockProps> = ({ math, display = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return math;
    }
  }, [math, display]);

  if (display) {
    return (
      <div
        className={`w-full max-w-full min-w-0 overflow-x-auto py-1 text-slate-100 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block max-w-full align-middle ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
