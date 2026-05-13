import fs from 'fs';
import { paper1 } from './data/paper1.js';
import { paper2 } from './data/paper2.js';
import { paper3 } from './data/paper3.js';
import { paper4 } from './data/paper4.js';
import { paper5 } from './data/paper5.js';
import { paper6 } from './data/paper6.js';
import { paper7 } from './data/paper7.js';
import { Question } from './data/questions.js';

interface PaperDef {
  name: string;
  questions: Question[];
}

const allPapers: PaperDef[] = [
  { name: 'June 2023', questions: paper1 },
  { name: 'Jan 2024', questions: paper2 },
  { name: 'May 2024', questions: paper3 },
  { name: 'Dec 2024', questions: paper4 },
  { name: 'April 2025', questions: paper5 },
  { name: 'Dec 2025', questions: paper6 },
  { name: 'May 2026', questions: paper7 },
];

const questionMap = new Map<string, { q: Question, freq: number, papers: string[], subject: string }>();

function normalize(text: string) {
  return text.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
}

function determineSubject(text: string): string {
  const t = text.toLowerCase();
  
  if (t.match(/database|sql|relation|entity|query|schema|data definition|transaction|normalization|dbms|primary key|foreign key|table/)) {
    return 'Database Management Systems (DBMS)';
  }
  if (t.match(/process|schedul|deadlock|semaphore|memory management|os|operating system|paging|virtual memory|file system|fragmentation|thrashing|page fault|thread/)) {
    return 'Operating Systems (OS)';
  }
  if (t.match(/tree|queue|stack|array|linked list|node|postfix|traversal|graph|data structure|hash|binary search/)) {
    return 'Data Structures';
  }
  if (t.match(/instruction|alu|control unit|risc|cisc|address|pipelin|cache|architecture|flip flop|multiplexer|cpu|bus|memory|memory block|adder|processor/)) {
    return 'Computer Organization and Architecture (COA)';
  }
  if (t.match(/ai|artificial intelligence|machine learning|minimax|agent|state space|logic|supervised|learning|expert system|nlp|neural network|heuristic/)) {
    return 'Artificial Intelligence (AI)';
  }
  
  return 'Computer Organization and Architecture (COA)'; // Default fallback
}

for (const p of allPapers) {
  for (const q of p.questions) {
    const key = normalize(q.text);
    if (!questionMap.has(key)) {
      questionMap.set(key, { q, freq: 0, papers: [], subject: determineSubject(q.text) });
    }
    const entry = questionMap.get(key)!;
    entry.freq += 1;
    if (!entry.papers.includes(p.name)) {
      entry.papers.push(p.name);
    }
  }
}

const repeated = Array.from(questionMap.values())
  .filter(v => v.freq >= 2)
  .sort((a, b) => b.freq - a.freq);

let code = `import { Question } from './questions';\n\n`;
code += `export interface AnalyzedQuestion extends Question {\n  freq: number;\n  papers: string[];\n  subject: string;\n}\n\n`;
code += `export const mostAskedQuestions: AnalyzedQuestion[] = [\n`;
for (const r of repeated) {
  code += `  {\n`;
  code += `    id: ${JSON.stringify(r.q.id)},\n`;
  code += `    text: ${JSON.stringify(r.q.text)},\n`;
  code += `    options: ${JSON.stringify(r.q.options)},\n`;
  code += `    answer: ${JSON.stringify(r.q.answer)},\n`;
  code += `    freq: ${r.freq},\n`;
  code += `    papers: ${JSON.stringify(r.papers)},\n`;
  code += `    subject: ${JSON.stringify(r.subject)}\n`;
  code += `  },\n`;
}
code += `];\n`;

fs.writeFileSync('src/data/most_asked.ts', code);
console.log('Generated src/data/most_asked.ts with ' + repeated.length + ' questions.');

// Group all unique questions by subject
const subjectMap = new Map<string, any[]>();
for (const val of questionMap.values()) {
  if (!subjectMap.has(val.subject)) {
    subjectMap.set(val.subject, []);
  }
  subjectMap.get(val.subject)!.push(val);
}

let subCode = `import { Question } from './questions';\n\n`;
subCode += `export interface SubjectQuestion extends Question {\n  subject: string;\n}\n\n`;
subCode += `export const subjectQuestions: Record<string, SubjectQuestion[]> = {\n`;
for (const [subj, qs] of subjectMap.entries()) {
  subCode += `  ${JSON.stringify(subj)}: [\n`;
  for (const r of qs) {
    subCode += `    {\n`;
    subCode += `      id: ${JSON.stringify(r.q.id)},\n`;
    subCode += `      text: ${JSON.stringify(r.q.text)},\n`;
    subCode += `      options: ${JSON.stringify(r.q.options)},\n`;
    subCode += `      answer: ${JSON.stringify(r.q.answer)},\n`;
    subCode += `      subject: ${JSON.stringify(r.subject)}\n`;
    subCode += `    },\n`;
  }
  subCode += `  ],\n`;
}
subCode += `};\n`;

fs.writeFileSync('src/data/subject_questions.ts', subCode);
console.log('Generated src/data/subject_questions.ts with subjects.');

