import React, { useMemo, useState } from 'react';
import type { AppRoute } from '@/components/layout/AppShell';
import {
  DefinitionBlock,
  GeoIntuitionBlock,
  LessonDeck,
  MethodTabs,
  PitfallNote,
  Prose,
  type LessonSlide,
} from '@/components/learning/LessonDeck';
import {
  ExamProblemCard,
  ExerciseCard,
  MasteryQuiz,
  PredictionChallenge,
  StepProofReveal,
} from '@/components/learning/InteractiveBuildingBlocks';
import { CourseLabHost } from '@/components/learning/CourseLabHost';
import { InlineMathText } from '@/components/math/InlineMathText';
import { MathBlock } from '@/components/math/MathBlock';
import { SECTION_MODULES } from '@/data/chapters';

interface GenericSectionPageProps {
  sectionId: string;
  onNavigate?: (route: AppRoute) => void;
}

const GenericSectionPage: React.FC<GenericSectionPageProps> = ({ sectionId, onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const spec = SECTION_MODULES[sectionId];

  const slides: LessonSlide[] = useMemo(() => {
    if (!spec) return [];
    return spec.slides.map((s) => {
      const base = {
        id: s.id,
        stage: s.stage,
        title: s.title,
        wide: s.kind === 'lab' ? (s.wide ?? true) : false,
      };

      switch (s.kind) {
        case 'prose':
          return {
            ...base,
            render: () => (
              <div className="min-w-0 space-y-5">
                <Prose>
                  {s.paragraphs.map((p, idx) => (
                    <p key={idx}>
                      <InlineMathText text={p} />
                    </p>
                  ))}
                </Prose>
                {s.formula && (
                  <div className="min-w-0 rounded-2xl border border-slate-800 bg-slate-950/75 px-4 py-3">
                    <MathBlock display math={s.formula} />
                  </div>
                )}
                {s.highlight && (
                  <GeoIntuitionBlock title={s.highlight.title}>
                    <InlineMathText text={s.highlight.body} />
                  </GeoIntuitionBlock>
                )}
              </div>
            ),
          };

        case 'prediction':
          return {
            ...base,
            render: () => (
              <PredictionChallenge
                title={s.challengeTitle}
                prompt={s.prompt}
                promptMath={s.promptMath}
                options={s.options}
                correctId={s.correctId}
                explanation={s.explanation}
              />
            ),
          };

        case 'lab':
          return {
            ...base,
            render: () => (
              <div className="min-w-0 space-y-4">
                {s.intro && (
                  <p className="text-sm leading-7 text-slate-300">
                    <InlineMathText text={s.intro} />
                  </p>
                )}
                <CourseLabHost labId={s.labId} />
              </div>
            ),
          };

        case 'definition':
          return {
            ...base,
            render: () => (
              <div className="min-w-0 space-y-5">
                {s.geoIntuition && (
                  <GeoIntuitionBlock title={s.geoIntuition.title ?? '几何意义'} math={s.geoIntuition.math}>
                    <InlineMathText text={s.geoIntuition.body} />
                  </GeoIntuitionBlock>
                )}
                {s.definitions.map((def, idx) => (
                  <DefinitionBlock key={idx} label={def.label} title={def.title} math={def.math}>
                    <InlineMathText text={def.body} />
                  </DefinitionBlock>
                ))}
                {s.pitfalls?.map((pit, idx) => (
                  <PitfallNote key={idx} title={pit.title}>
                    <InlineMathText text={pit.body} />
                  </PitfallNote>
                ))}
              </div>
            ),
          };

        case 'proof':
          return {
            ...base,
            render: () => (
              <div className="min-w-0 space-y-5">
                {s.geoIntuition && (
                  <GeoIntuitionBlock title={s.geoIntuition.title ?? '几何直觉'} math={s.geoIntuition.math}>
                    <InlineMathText text={s.geoIntuition.body} />
                  </GeoIntuitionBlock>
                )}
                <StepProofReveal title={s.proofTitle} goalLatex={s.goalLatex} steps={s.steps} />
                {s.corollary && (
                  <div className="min-w-0 rounded-2xl border border-slate-800 bg-slate-900/55 p-4 sm:p-5">
                    <div className="text-xs font-semibold text-cyan-300">{s.corollary.title}</div>
                    <div className="mt-2 min-w-0 rounded-xl bg-slate-950/70 px-3 py-2">
                      <MathBlock display math={s.corollary.math} />
                    </div>
                    {s.corollary.note && (
                      <p className="mt-2 text-xs leading-6 text-slate-400">
                        <InlineMathText text={s.corollary.note} />
                      </p>
                    )}
                  </div>
                )}
              </div>
            ),
          };

        case 'example':
          return {
            ...base,
            render: () => (
              <div className="min-w-0 space-y-5">
                <ExamProblemCard problem={s.problem} />
                {s.followUp && (
                  <PredictionChallenge
                    title={s.followUp.title}
                    prompt={s.followUp.prompt}
                    promptMath={s.followUp.promptMath}
                    options={s.followUp.options}
                    correctId={s.followUp.correctId}
                    explanation={s.followUp.explanation}
                  />
                )}
              </div>
            ),
          };

        case 'methods':
          return {
            ...base,
            render: () => <MethodTabs items={s.items} />,
          };

        case 'exercise':
          return {
            ...base,
            render: () => <ExerciseCard question={s.question} index={s.exerciseIndex} />,
          };

        case 'mastery':
          return {
            ...base,
            render: () => (
              <MasteryQuiz
                sectionId={spec.sectionId}
                sectionTitle={`${spec.sectionId} ${spec.title}`}
                questions={s.questions}
              />
            ),
          };
      }
    });
  }, [spec]);

  if (!spec) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center">
        <p className="text-sm text-slate-300">未找到章节 {sectionId} 的学习内容。</p>
        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="mt-4 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950"
          >
            返回课程目录
          </button>
        )}
      </div>
    );
  }

  return (
    <LessonDeck
      sectionId={spec.sectionId}
      chapterLabel={spec.chapterLabel}
      title={spec.title}
      subtitle={spec.subtitle}
      sourceNote={spec.sourceNote}
      slides={slides}
      activeIndex={activeIndex}
      onIndexChange={setActiveIndex}
      onNavigate={onNavigate}
    />
  );
};

export default GenericSectionPage;
