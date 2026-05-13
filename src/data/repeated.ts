import { paper1 } from './paper1';
import { paper2 } from './paper2';
import { paper3 } from './paper3';
import { paper4 } from './paper4';
import { paper5 } from './paper5';
import { paper6 } from './paper6';

// A selection of highly repeated or representative questions across the papers
export const repeatedSet = [
  ...paper1.slice(0, 5),
  ...paper2.slice(0, 5),
  ...paper3.slice(0, 5),
  ...paper4.slice(0, 5),
  ...paper5.slice(0, 5),
  ...paper6.slice(0, 5),
  {
    id: 'rep_31',
    text: 'What is the function of an Artificial Intelligence “Agent”?',
    options: ['Mapping of goal sequence to an action', 'Work without the direct interference of the people', 'Mapping of percept sequence to an action', 'Mapping of environment sequence to an action'],
    answer: 'Mapping of percept sequence to an action'
  },
  {
    id: 'rep_32',
    text: 'Which system perceives through sensors and acts through actuators?',
    options: ['Actuators', 'Sensor', 'Agents/AI systems', 'User'],
    answer: 'Agents/AI systems'
  },
  {
    id: 'rep_33',
    text: 'Which is the most optimal scheduling algorithm?',
    options: ['FCFS – First come First served', 'SJF – Shortest Job First', 'RR – Round Robin', 'None of the mentioned'],
    answer: 'SJF – Shortest Job First'
  },
  {
    id: 'rep_34',
    text: 'Banker\'s algorithm is used for deadlock:',
    options: ['Prevention', 'Avoidance', 'Detection', 'Recovery'],
    answer: 'Avoidance'
  },
  {
    id: 'rep_35',
    text: 'The process of context switching is:',
    options: ['Very fast', 'Overhead', 'Necessary for single tasking', 'None'],
    answer: 'Overhead'
  },
  {
    id: 'rep_36',
    text: 'Who is known as the father of Artificial Intelligence?',
    options: ['Alan Turing', 'John McCarthy', 'Geoffrey Hinton', 'Andrew Ng'],
    answer: 'John McCarthy'
  },
  {
    id: 'rep_37',
    text: 'Which search strategy explores the deepest node first?',
    options: ['Breadth-First Search (BFS)', 'Depth-First Search (DFS)', 'Uniform Cost Search', 'Greedy Search'],
    answer: 'Depth-First Search (DFS)'
  },
  {
    id: 'rep_38',
    text: 'A foreign key is used to establish a link between:',
    options: ['Two columns in the same table', 'Two tables', 'Two databases', 'Two users'],
    answer: 'Two tables'
  },
  {
    id: 'rep_39',
    text: 'The process of making a database consistent and reducing redundancy is:',
    options: ['Hashing', 'Indexing', 'Normalization', 'Encryption'],
    answer: 'Normalization'
  },
  {
    id: 'rep_40',
    text: 'A many-to-many relationship in an ER diagram is converted into:',
    options: ['One table', 'Two tables', 'Three tables (including a bridge table)', 'None'],
    answer: 'Three tables (including a bridge table)'
  }
];
