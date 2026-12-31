import { hazardQuestions } from '../data/hazards';
import { allSigns } from '../data/signs';
import type { Exam } from '../pick';

export const gazou: Exam = {
  name: '画像問題',
  plan: { text: 0, motorcycle: 0, sign: 9, hazard: 1 },
  pools: { texts: [], motorcycles: [], signs: allSigns, hazards: hazardQuestions },
};
