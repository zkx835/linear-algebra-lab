import type {
  ExamProblemSpec,
  ExerciseQuestion,
  PredictionOption,
  ProofStepItem,
} from '@/components/learning/InteractiveBuildingBlocks';
import type { LearningStageId, MethodTabItem } from '@/components/learning/LessonDeck';

export type CourseLabId =
  | 'area-proof'
  | 'elimination'
  | 'square'
  | 'parameter-cases'
  | 'affine-solution'
  | 'orthogonal-pair'
  | 'det-area'
  | 'sarrus'
  | 'permutation'
  | 'det-chessboard'
  | 'det-properties'
  | 'cofactor-expander'
  | 'matrix-2d-single'
  | 'inverse-collapse'
  | 'cramer-area'
  | 'block-matrix'
  | 'elementary-left-right'
  | 'system-param-phase'
  | 'vector-span'
  | 'linear-independence'
  | 'rref-column-relation'
  | 'basis-coords'
  | 'solution-affine'
  | 'gram-schmidt'
  | 'eigen-radar'
  | 'similar-decomp'
  | 'symmetric-axes'
  | 'quadratic-contour';

export type DeclarativeSlide =
  | {
      id: string;
      stage: LearningStageId;
      title: string;
      kind: 'prose';
      paragraphs: string[];
      formula?: string;
      highlight?: { title: string; body: string };
    }
  | {
      id: string;
      stage: LearningStageId;
      title: string;
      kind: 'prediction';
      challengeTitle: string;
      prompt: string;
      promptMath?: string;
      options: PredictionOption[];
      correctId: string;
      explanation: string;
    }
  | {
      id: string;
      stage: LearningStageId;
      title: string;
      kind: 'lab';
      wide?: boolean;
      intro?: string;
      labId: CourseLabId;
    }
  | {
      id: string;
      stage: LearningStageId;
      title: string;
      kind: 'definition';
      geoIntuition?: { title?: string; body: string; math?: string };
      definitions: Array<{ label?: string; title: string; body: string; math?: string }>;
      pitfalls?: Array<{ title: string; body: string }>;
    }
  | {
      id: string;
      stage: LearningStageId;
      title: string;
      kind: 'proof';
      geoIntuition?: { title?: string; body: string; math?: string };
      proofTitle: string;
      goalLatex?: string;
      steps: ProofStepItem[];
      corollary?: { title: string; math: string; note?: string };
    }
  | {
      id: string;
      stage: LearningStageId;
      title: string;
      kind: 'example';
      problem: ExamProblemSpec;
      followUp?: {
        title: string;
        prompt: string;
        promptMath?: string;
        options: PredictionOption[];
        correctId: string;
        explanation: string;
      };
    }
  | {
      id: string;
      stage: LearningStageId;
      title: string;
      kind: 'methods';
      items: MethodTabItem[];
    }
  | {
      id: string;
      stage: LearningStageId;
      title: string;
      kind: 'exercise';
      exerciseIndex: number;
      question: ExerciseQuestion;
    }
  | {
      id: string;
      stage: LearningStageId;
      title: string;
      kind: 'mastery';
      questions: ExerciseQuestion[];
    };

export interface SectionModuleSpec {
  sectionId: string;
  chapterLabel: string;
  title: string;
  subtitle: string;
  sourceNote: string;
  slides: DeclarativeSlide[];
  exercises: ExerciseQuestion[];
  quiz: ExerciseQuestion[];
}
