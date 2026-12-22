import React from 'react';
import { MathBlock } from './MathBlock';

/**
 * 将包含 `$...$` 行内公式与 `**...**` 加粗的中文段落渲染为纯文本、加粗与 KaTeX 混排。
 */
export const InlineMathText: React.FC<{ text: string; className?: string }> = ({
  text,
  className,
}) => {
  const parts = text.split(/(\$[^$]+\$|\*\*[^*]+\*\*)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length >= 2) {
          const expr = part.slice(1, -1);
          return <MathBlock key={idx} math={expr} />;
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
          return (
            <strong key={idx} className="font-semibold text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
