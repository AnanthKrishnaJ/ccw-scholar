const fs = require('fs');
const content = fs.readFileSync('parse_papers.cjs', 'utf-8');
const dec24txt = fs.readFileSync('dec2024.txt', 'utf-8');

// The original script has answers marked. Let's extract the correct answers for paper 4.
const parseString = (rawStr) => {
  const questions = [];
  let currentQ = null;
  for (const line of rawStr.split('\n')) {
     const trimmed = line.trim();
     if (!trimmed) continue;
     const qMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
     if (qMatch) {
        if(currentQ) questions.push(currentQ);
        currentQ = { num: qMatch[1], answer: '' };
        continue;
     }
     const optMatch = trimmed.match(/^(✅\s*)?([a-d]\))\s+(.*)$/i);
     if (optMatch && currentQ) {
        const isCorrect = !!optMatch[1];
        if (isCorrect) currentQ.answer = optMatch[2].toLowerCase();
     }
  }
  if (currentQ) questions.push(currentQ);
  return questions;
}

const extractQ = (str, label) => {
  const regex = new RegExp(`const ${label} = \\\`([\\s\\S]*?)\\\`;`);
  const match = str.match(regex);
  return match ? match[1] : '';
}

const oldRaw = extractQ(content, 'rawDec2024');
const questions = parseString(oldRaw);
const ansMap = {};
for(let q of questions) {
  ansMap[q.num] = q.answer; // like 'a)'
}

console.log(ansMap);

// Now parse dec2024.txt and generate new raw 
let newRaw = '';
let currentNum = '';
for (const line of dec24txt.split('\n')) {
  const trimmed = line.trimEnd();
  if(!trimmed) {
    newRaw += '\n';
    continue;
  }
  const qMatch = trimmed.match(/^(\d+)\.\s+/);
  if (qMatch) {
    currentNum = qMatch[1];
    newRaw += trimmed.replace(/^(\d+)\.\s+(.*)$/, '$1. **$2**') + '\n';
  } else {
    const optMatch = trimmed.match(/^([a-d]\))\s+(.*)$/i);
    // console.log("Matching option length", trimmed, ansMap[currentNum], optMatch?.[1].toLowerCase());
    if(optMatch && ansMap[currentNum] === optMatch[1].toLowerCase()) {
       newRaw += '   ✅ ' + trimmed + '\n';
    } else if (optMatch) {
       newRaw += '   ' + trimmed + '\n';
    } else {
       newRaw += trimmed + '\n';
    }
  }
}

newRaw = newRaw.replace(/\n+$/, '') + '\n';

const newFile = content.replace(/const rawDec2024 = `[\s\S]*?`;/, 'const rawDec2024 = `\n' + newRaw + '`;');
fs.writeFileSync('parse_papers.cjs', newFile);
