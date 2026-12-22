import type { SectionModuleSpec } from '@/data/sectionTypes';
import { CH1_MODULES } from './ch1';
import { CH2_MODULES } from './ch2';
import { CH3_MODULES } from './ch3';
import { CH4_MODULES } from './ch4';
import { CH5_CORE_MODULES } from './ch5_core';
import { CH5_EXT_MODULES } from './ch5_ext';

export const ALL_DECLARATIVE_MODULES: SectionModuleSpec[] = [
  ...CH1_MODULES,
  ...CH2_MODULES,
  ...CH3_MODULES,
  ...CH4_MODULES,
  ...CH5_CORE_MODULES,
  ...CH5_EXT_MODULES,
];

export const SECTION_MODULES: Record<string, SectionModuleSpec> = Object.fromEntries(
  ALL_DECLARATIVE_MODULES.map((m) => [m.sectionId, m]),
);
