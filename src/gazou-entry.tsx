import { gazou } from './exams/gazou';
import { mount } from './mount';
import { createRoundPicker } from './pick';
import { Quiz } from './Quiz';

mount(<Quiz title="画像問題の練習" pickRound={createRoundPicker(gazou)} />);
