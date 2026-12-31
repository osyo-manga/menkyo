import { honmen } from './exams/honmen';
import { mount } from './mount';
import { createRoundPicker } from './pick';
import { Quiz } from './Quiz';

mount(<Quiz title="本免の練習問題" pickRound={createRoundPicker(honmen)} />);
