export type Question = {
  id: string;
  text: string;
  /** true = ○, false = × */
  answer: boolean;
  explanation: string;
  /** 根拠(「交通の方法に関する教則」の章・節、または法令の条文) */
  source: string;
  image?: QuestionImage;
};

/** alt には見た目だけを書き、標識の名前や意味(答えの手がかり)は書かない */
export type QuestionImage = { src: string; alt: string };

/** 危険予測問題。3つの設問にすべて正解すると、1問正解になる */
export type HazardQuestion = {
  id: string;
  /** 場面の説明 */
  situation: string;
  image: QuestionImage;
  statements: { id: string; text: string; answer: boolean; explanation: string }[];
  source: string;
};

/** 問題の内容を原文と照合した法令の時点 */
export const LAW_AS_OF = '2026年12月';
