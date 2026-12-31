import { hazardQuestions } from '../data/hazards';
import { honmenQuestions } from '../data/honmen';
import { motorcycleQuestions } from '../data/motorcycle';
import { honmenSigns } from '../data/signs';
import type { Exam } from '../pick';

export const honmen: Exam = {
  name: '本免',
  plan: { text: 6, motorcycle: 1, sign: 2, hazard: 1 },
  pools: { texts: honmenQuestions, motorcycles: motorcycleQuestions, signs: honmenSigns, hazards: hazardQuestions },
};
