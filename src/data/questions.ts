import { paper1 } from './paper1';
import { paper2 } from './paper2';
import { paper3 } from './paper3';
import { paper4 } from './paper4';
import { paper5 } from './paper5';
import { paper6 } from './paper6';
import { paper7 } from './paper7';
import { repeatedSet } from './repeated';

export { paper1, paper2, paper3, paper4, paper5, paper6, paper7, repeatedSet };

export interface Question {
  id: string;
  text: string;
  options: string[];
  answer: string;
}

export function getRandomQuestions(count: number): Question[] {
  const pool = [...paper1, ...paper2, ...paper3, ...paper4, ...paper5, ...paper6, ...paper7, ...repeatedSet];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}
