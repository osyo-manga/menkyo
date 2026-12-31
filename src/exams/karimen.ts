import { karimenQuestions } from '../data/karimen';
import { karimenSigns } from '../data/signs';
import type { Exam } from '../pick';

export const karimen: Exam = {
  name: '仮免',
  plan: { text: 8, motorcycle: 0, sign: 2, hazard: 0 },
  pools: { texts: karimenQuestions, motorcycles: [], signs: karimenSigns, hazards: [] },
};
