const fs = require('fs');

const files = ['paper1.ts', 'paper2.ts', 'paper3.ts', 'paper4.ts', 'paper5.ts', 'paper6.ts'];

for (const file of files) {
  const content = fs.readFileSync('src/data/' + file, 'utf8');
  // simplistic parsing
  const regex = /options:\s*\[([\s\S]*?)\]/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
      let optsText = match[1];
      let opts;
      try {
          // Wrap with bracket to make it parsable by JSON.parse if it's strictly JSON,
          // but since it's JS with single quotes, let's use eval.
          opts = eval('[' + optsText + ']');
      } catch (e) {
          continue;
      }
      
      const set = new Set();
      let hasDupe = false;
      for (const opt of opts) {
          if (opt && set.has(opt)) {
              hasDupe = true;
          }
          set.add(opt);
      }
      if (hasDupe) {
          console.log('Duplicate in ' + file + ':', opts);
      }
  }
}
