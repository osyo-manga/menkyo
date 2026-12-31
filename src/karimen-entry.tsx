import { karimen } from './exams/karimen';
import { mount } from './mount';
import { createRoundPicker } from './pick';
import { Quiz } from './Quiz';

mount(<Quiz title="仮免の練習問題" pickRound={createRoundPicker(karimen)} />);
