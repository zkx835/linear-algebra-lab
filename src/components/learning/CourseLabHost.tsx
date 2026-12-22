import React from 'react';
import type { CourseLabId } from '@/data/sectionTypes';
import { GuidedCalculation } from './GuidedCalculation';
import { ConceptIntro } from './ConceptIntro';
import {
  CofactorExpanderLab,
  DetAreaLab,
  DetChessboardLab,
  DetPropertiesLab,
  PermutationLab,
  SarrusLab,
} from '@/components/viz/labs/Ch1DeterminantLabs';
import {
  BlockMatrixLab,
  CramerAreaLab,
  InverseCollapseLab,
  Matrix2DSingleLab,
} from '@/components/viz/labs/Ch2MatrixLabs';
import {
  ElementaryLeftRightLab,
  SystemParamPhaseLab,
} from '@/components/viz/labs/Ch3SystemLabs';
import {
  BasisCoordsLab,
  LinearIndependenceLab,
  RrefColumnRelationLab,
  SolutionAffineLab,
  VectorSpanLab,
} from '@/components/viz/labs/Ch4VectorLabs';
import {
  EigenRadarLab,
  GramSchmidtLab,
  QuadraticContourLab,
  SimilarDecompLab,
  SymmetricAxesLab,
} from '@/components/viz/labs/Ch5EigenQuadLabs';

export const CourseLabHost: React.FC<{ labId: CourseLabId }> = ({ labId }) => {
  switch (labId) {
    case 'area-proof':
      return <ConceptIntro id="area-proof" />;
    case 'elimination':
    case 'square':
    case 'parameter-cases':
    case 'affine-solution':
    case 'orthogonal-pair':
      return <GuidedCalculation key={labId} kind={labId} />;
    case 'det-area':
      return <DetAreaLab />;
    case 'sarrus':
      return <SarrusLab />;
    case 'permutation':
      return <PermutationLab />;
    case 'det-chessboard':
      return <DetChessboardLab />;
    case 'det-properties':
      return <DetPropertiesLab />;
    case 'cofactor-expander':
      return <CofactorExpanderLab />;
    case 'matrix-2d-single':
      return <Matrix2DSingleLab />;
    case 'inverse-collapse':
      return <InverseCollapseLab />;
    case 'cramer-area':
      return <CramerAreaLab />;
    case 'block-matrix':
      return <BlockMatrixLab />;
    case 'elementary-left-right':
      return <ElementaryLeftRightLab />;
    case 'system-param-phase':
      return <SystemParamPhaseLab />;
    case 'vector-span':
      return <VectorSpanLab />;
    case 'linear-independence':
      return <LinearIndependenceLab />;
    case 'rref-column-relation':
      return <RrefColumnRelationLab />;
    case 'basis-coords':
      return <BasisCoordsLab />;
    case 'solution-affine':
      return <SolutionAffineLab />;
    case 'gram-schmidt':
      return <GramSchmidtLab />;
    case 'eigen-radar':
      return <EigenRadarLab />;
    case 'similar-decomp':
      return <SimilarDecompLab />;
    case 'symmetric-axes':
      return <SymmetricAxesLab />;
    case 'quadratic-contour':
      return <QuadraticContourLab />;
  }
};
