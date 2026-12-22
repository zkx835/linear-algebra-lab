import { useState } from 'react';
import { ChevronDown, Lightbulb } from 'lucide-react';
import { concepts, type ConceptId } from '@/data/concepts';
import { ConceptFigure } from './ConceptFigure';

export function ConceptIntro({ id }: { id: ConceptId }) {
  const [index, setIndex] = useState(0);
  const { meaning, views, question, answer } = concepts[id];
  const [label, explanation] = views[index];
  return (
    <section aria-label="看图理解概念" className="space-y-4">
      <p className="text-[15px] leading-7 text-slate-200 sm:text-base sm:leading-8">{meaning}</p>
      <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900/75">
        <div className="grid items-center gap-4 p-3 sm:grid-cols-[1.05fr_1fr] sm:gap-5 sm:p-4">
          <ConceptFigure id={id} index={index} description={label + '。' + explanation} />
          <div className="min-w-0 space-y-3 sm:pr-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium tracking-wide text-cyan-300">切换图形看变化</span>
              <span className="font-mono text-slate-400">0{index+1} / 0{views.length}</span>
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="切换图形">
              {views.map(([name], i) => (
                <button key={name} type="button" aria-pressed={index===i} onClick={() => setIndex(i)}
                  className={`min-h-10 rounded-lg border px-2.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${index===i
                    ? 'border-cyan-300/60 bg-cyan-400/15 text-cyan-100'
                    : 'border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-400'}`}>
                  {name}
                </button>
              ))}
            </div>
            <p aria-live="polite" aria-atomic="true" className="text-sm leading-7 text-slate-200">{explanation}</p>
          </div>
        </div>
        <details className="group border-t border-slate-700/70 text-sm">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 leading-6 text-amber-100 hover:bg-slate-800/60">
            <Lightbulb aria-hidden className="h-4 w-4 shrink-0 text-amber-300"/>
            <span>{question}</span>
            <ChevronDown aria-hidden className="ml-auto h-4 w-4 shrink-0 transition-transform group-open:rotate-180"/>
          </summary>
          <p className="px-4 pb-4 leading-7 text-slate-300 sm:pl-10">{answer}</p>
        </details>
      </div>
    </section>
  );
}
