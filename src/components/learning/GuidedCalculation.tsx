import { useState } from 'react';
import { MathBlock } from '@/components/math/MathBlock';
import { gradeScalar } from '@/math/grader';
import { guidedExamples } from '@/data/guidedExamples';

export function GuidedCalculation({ kind }: { kind: keyof typeof guidedExamples }) {
  const { problem, steps, takeaway, check, explanation } = guidedExamples[kind];
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState('');
  const [feedback, setFeedback] = useState('');
  const current = steps[index];

  function moveTo(next: number) {
    setValue('');
    setFeedback('');
    setIndex(next);
  }

  return (
    <div className="space-y-4 text-sm leading-7 text-slate-200">
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
        <MathBlock display math={problem} />
      </div>
      <div aria-live="polite" className="space-y-2">
        {steps.slice(0, index).map(step => (
          <div key={step.prompt} className="rounded-lg bg-emerald-500/10 px-2">
            <MathBlock display math={step.result} />
          </div>
        ))}
      </div>
      {current ? (
        <form className="space-y-3 rounded-xl border border-slate-700 bg-slate-900/60 p-4"
          onSubmit={event => {
            event.preventDefault();
            const grade = gradeScalar(value, current.answer);
            if (grade.correct) moveTo(index + 1);
            else setFeedback(grade.inputError ? grade.feedback : grade.feedback + ' ' + current.hint);
          }}>
          <label htmlFor="step-answer" className="block">
            <span className="mr-2 text-cyan-300">第 {index + 1} / {steps.length} 步</span>{current.prompt}
          </label>
          <MathBlock display math={current.formula} />
          <div className="flex flex-wrap gap-3">
            <input id="step-answer" type="text" value={value} autoComplete="off"
              className="w-24 rounded-lg border border-slate-600 bg-slate-950 p-2 text-center font-mono focus:border-cyan-400"
              onChange={event => { setValue(event.target.value); setFeedback(''); }} />
            <button className="rounded-lg bg-cyan-300 px-4 py-2 font-semibold text-slate-950">核对这一步</button>
          </div>
          <p role="status" className="text-amber-200">{feedback}</p>
          <details key={index}>
            <summary className="cursor-pointer text-cyan-300">需要提示</summary>
            {current.hint}
          </details>
        </form>
      ) : (
        <div className="space-y-2 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4" role="status">
          <strong>{takeaway}</strong>
          <MathBlock display math={check} />
          <p>{explanation}</p>
        </div>
      )}
      <button type="button" className="text-xs text-slate-300 hover:text-white" onClick={() => moveTo(0)}>重新计算</button>
    </div>
  );
}
