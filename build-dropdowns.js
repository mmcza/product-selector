/* Derives index-dropdowns.html from index.html.
   Run after editing index.html:  node build-dropdowns.js            */
const fs = require('fs');
let s = fs.readFileSync('index.html', 'utf8');

const swaps = [
  // every parameter becomes a <select>, however few values it has
  ['BIG=9, INLINE_MAX=8;', 'BIG=9, INLINE_MAX=0;'],
  // one-line controls are compact, so the same width fits more columns
  ['var COLS=[[1750,4],[1250,3],[760,2],[0,1]];', 'var COLS=[[1560,4],[1120,3],[700,2],[0,1]];'],
  ['minmax(228px,1fr)', 'minmax(210px,1fr)'],
  ['.param{padding:10px 0 4px;', '.param{padding:9px 0 3px;'],
];

for (const [a, b] of swaps) {
  if (!s.includes(a)) { console.error('build failed — not found in index.html: ' + a); process.exit(1); }
  s = s.split(a).join(b);
}

fs.writeFileSync('index-dropdowns.html', s);
console.log('index-dropdowns.html written from index.html');
