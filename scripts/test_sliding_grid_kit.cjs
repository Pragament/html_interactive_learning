const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, '../activities/6/mathematics/factors-and-multiples/sliding-grid-kit/index.html'), 'utf8');
const runtime = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(runtime);
// Inspect the real embedded course data; no duplicate fixture bank.
const data = runtime.slice(runtime.indexOf('const courseQuestions='), runtime.indexOf('let courseActive='));
const {questions, stages} = vm.runInNewContext(data + ';JSON.parse(JSON.stringify({questions:courseQuestions,stages:courseStages}))');
const ids = stages.flatMap(s => s.questions);
assert.deepEqual(Array.from(stages, s=>s.title), ['Multiples','Common multiples','LCM','Factors','Common factors','HCF','Prime and composite numbers','Co-prime numbers','Prime factorisation']);
assert.equal(ids.length, 42);
assert.equal(new Set(ids).size, 42);
for (let i=1;i<=42;i++) assert.ok(ids.includes(i), `Missing question ${i}`);
for (const q of questions) {
  assert.equal(q.choices.length, 4);
  assert.equal(new Set(q.choices).size, 4, `Duplicate choices in ${q.id}`);
  assert.equal(q.choices.filter(c=>c===q.answer).length, 1);
  assert.ok(q.hint && q.steps && q.prompt);
  for (const pos of q.positions) assert.ok(pos.length===2 && pos.every(v=>Number.isInteger(v) && v>=1 && v<=12), `Unreachable grid position in ${q.id}`);
}
const answer = id=>questions.find(q=>q.id===id).answer;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(...ns)=>ns.reduce((a,b)=>a*b/gcd(a,b),1);
const firstNumber=id=>Number(answer(id).match(/\d+/)[0]);
for(const [id,ns] of [[1,[6,8]],[2,[4,6]],[3,[6,8]],[4,[6,8,12]],[5,[8,12]],[6,[8,12]],[7,[4,6,8]]]) assert.equal(firstNumber(id),lcm(...ns));
for(const [id,a,b] of [[8,24,36],[9,20,30],[10,24,36],[11,48,60],[12,18,24],[34,24,36]]) assert.equal(firstNumber(id),gcd(a,b));
const factors=n=>Array.from({length:n},(_,i)=>i+1).filter(x=>n%x===0);
for(const [id,n] of [[15,18],[17,20]]) assert.deepEqual(answer(id).split(', ').map(Number),factors(n));
for(const [id,n] of [[26,60],[27,36],[28,72]]) {
 const primes=answer(id).split(' × ').map(Number);
 assert.equal(primes.reduce((a,b)=>a*b,1),n);
 assert.ok(primes.every(p=>factors(p).length===2));
}
assert.equal(firstNumber(32),lcm(4,6,8)+1);
assert.equal(firstNumber(33),lcm(3,4,5)+2);
let square=1;while(square*square%6 || square*square%8)square++;
assert.equal(firstNumber(35),square*square);
assert.deepEqual(answer(38).split(', ').map(Number),Array.from({length:36},(_,i)=>i+1).filter(n=>n%4===0&&n%6===0));
assert.deepEqual(answer(40).split(', ').map(Number),factors(18).filter(n=>24%n===0));
assert.equal(gcd(9,16),1); assert.equal(gcd(8,9),1);
const htmlIds=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(htmlIds).size,htmlIds.length,'Duplicate HTML IDs');
console.log('Passed course sequence, 42-question coverage, guide bounds, choices, independent LCM/HCF/factorisation checks, and runtime syntax.');

const gridCode=runtime.slice(runtime.indexOf('const $='),runtime.indexOf('const wordMeanings='));
const gridResult=vm.runInNewContext(gridCode+`;
let sheet='multiply';
gridDimensions.multiply={rows:3,cols:8};
let view=currentSheet();
const rectangle=[view.rows.length,view.cols.length,view.value(view.rows[2],view.cols[7])];
ensureGridContains(6,2);
const expanded=[gridDimensions.multiply.rows,gridDimensions.multiply.cols];
gridDimensions.multiply={rows:1,cols:24};view=currentSheet();
const edge=[view.rows[0],view.cols[23],view.value(1,24)];
sheet='phonics';gridDimensions.phonics={rows:2,cols:3};view=currentSheet();
const cropped=[view.rows.length,view.cols.length,view.value(view.rows[0],view.cols[2])];
JSON.stringify({rectangle,expanded,edge,cropped,limits:gridLimits('coordinate')});`);
assert.deepEqual(JSON.parse(gridResult),{rectangle:[3,8,24],expanded:[7,8],edge:[1,24,24],cropped:[2,3,'cip'],limits:{rows:11,cols:11}});
console.log('Passed independent dimensions, expansion without shrinking the other axis, extended multiplication headers, and replacement-sheet cropping.');
const buttonCode=runtime.slice(runtime.indexOf('function courseButtonState('),runtime.indexOf('function syncCourseButtons('));
const buttonState=vm.runInNewContext(buttonCode+';courseButtonState');
const initial={selected:null,checked:null,attempted:false,revealed:false,solved:false,clueShown:false,answerShown:false,completed:false,finished:false};
const state=changes=>JSON.parse(JSON.stringify(buttonState({...initial,...changes})));
assert.deepEqual(state({}),{check:true,clue:false,reveal:true,retry:true,next:true,lock:false});
assert.equal(state({selected:'0'}).check,false);
assert.equal(state({selected:'0',checked:'0',attempted:true}).check,true);
assert.equal(state({selected:'1',checked:'0',attempted:true}).check,false);
assert.equal(state({attempted:true}).reveal,false);
assert.equal(state({attempted:true}).retry,false);
assert.equal(state({clueShown:true}).clue,true);
assert.deepEqual(state({selected:'0',checked:'0',attempted:true,solved:true,answerShown:true,completed:true}),{check:true,clue:true,reveal:true,retry:false,next:false,lock:true});
assert.deepEqual(state({attempted:true,revealed:true,answerShown:true}),{check:true,clue:true,reveal:true,retry:false,next:false,lock:true});
assert.equal(state({completed:true}).next,false);
assert.equal(state({completed:true,finished:true}).next,true);
console.log('Passed initial, selected, wrong-answer, changed-answer, clue, solved, revealed, retry and finished button states.');
const markerResult=JSON.parse(vm.runInNewContext(gridCode+`;
let sheet='multiply';const s=currentSheet();
const common=markerTargets(s,5,7,true,true,'common').map(key=>{const [i,j]=key.split(':').map(Number);return s.value(s.rows[i],s.cols[j]);});
const rowOnly=markerTargets(s,5,7,true,false,'even');
const both=markerTargets(s,5,7,true,true,'all');
const store=new Map();setCellMarker(store,'2:3','red',true);setCellMarker(store,'2:3','blue',true);setCellMarker(store,'2:3','red',false);
const colors=[...store.get('2:3')];setCellMarker(store,'2:3','blue',false);
JSON.stringify({common:[...new Set(common)].sort((a,b)=>a-b),rowOnly:rowOnly.length,both:both.length,unique:new Set(both).size,colors,removed:store.size,onePrime:isPrimeValue(1),twoPrime:isPrimeValue(2),composite:markerRuleMatches('composite',4,new Set()),oneComposite:markerRuleMatches('composite',1,new Set()),negativeOdd:markerRuleMatches('odd',-3,new Set()),decimalOdd:markerRuleMatches('odd',0.3,new Set()),noScope:markerTargets(s,5,7,false,false,'all').length,textPrime:markerRuleMatches('prime','cip',new Set())});`));
assert.deepEqual(markerResult,{common:[24,48,72],rowOnly:12,both:23,unique:23,colors:['blue'],removed:0,onePrime:false,twoPrime:true,composite:true,oneComposite:false,negativeOdd:true,decimalOdd:false,noScope:0,textPrime:false});
assert.ok(html.includes("showTask();tab('course')"),'Guided course should be the initial route');
console.log('Passed marker colors, independent removal, union/intersection rules, numeric classifications, empty scopes, and default course route.');
const wholeGrid=JSON.parse(vm.runInNewContext(gridCode+`;
let sheet='multiply';const grid=currentSheet();JSON.stringify({all:markerTargets(grid,5,7,false,false,'all',true).length,even:markerTargets(grid,5,7,false,false,'even',true).length,common:markerTargets(grid,5,7,false,false,'common',true).length,guideOnly:markerTargets(grid,5,7,true,true,'common').length});`));
assert.equal(wholeGrid.all,144);
assert.equal(wholeGrid.even,108);
assert.ok(wholeGrid.common>wholeGrid.guideOnly);
console.log('Passed whole-grid scope with both guides off, parity filtering, and common values beyond the selected guides.');
const fractionCode=runtime.slice(runtime.indexOf('const fractionBenchmarks='),runtime.indexOf('const tasks='));
const family=JSON.parse(vm.runInNewContext(fractionCode+`;JSON.stringify({presets:Object.values(fractionBenchmarks),examples:[1,2,3,4].map(k=>fractionEquivalent(3,4,k)),custom:fractionEquivalent(7,5,24),equal:fractionEquivalent(4,4,6)});`));
assert.deepEqual(family.examples,[{numerator:3,denominator:4},{numerator:6,denominator:8},{numerator:9,denominator:12},{numerator:12,denominator:16}]);
for(const preset of family.presets)for(let k=1;k<=24;k++){assert.ok(preset.n>=1&&preset.d>=1&&preset.n<=24&&preset.d<=24);assert.equal((preset.n*k)*preset.d,(preset.d*k)*preset.n);}
assert.deepEqual(family.custom,{numerator:168,denominator:120});
assert.deepEqual(family.equal,{numerator:24,denominator:24});
assert.ok(html.includes('data-tab="fraction"'));
console.log('Passed benchmark families, same-factor equivalence, custom improper and whole fractions, and reference navigation.');
const pdfCode=runtime.slice(runtime.indexOf('function buildGridPdf('),runtime.indexOf('function downloadGridPdf('));
const pdfBuilder=vm.runInNewContext(pdfCode+';buildGridPdf');
for(const coordinate of [false,true]){
 const headers=coordinate?[-1,0,1]:[1,2,3];
 const bytes=pdfBuilder({name:'Grid (PDF) \\ test',rows:headers.map(String),cols:headers.map(String),values:headers.map(a=>headers.map(b=>a*b)),row:1,col:1,coordinate,squares:!coordinate,fraction:null,markers:[{row:1,col:1,colors:['red','blue']},{row:20,col:20,colors:['red']}],colors:{red:'#bf3e42',blue:'#326ec4'},result:coordinate?'(x, y) = (0, 0)':'2 x 2 = 4'});
 const pdf=Buffer.from(bytes).toString('ascii');
 assert.ok(pdf.startsWith('%PDF-1.4\n')&&pdf.endsWith('%%EOF\n'));
 const xref=Number(pdf.match(/startxref\n(\d+)/)[1]);assert.equal(pdf.slice(xref,xref+4),'xref');
 const entries=pdf.slice(xref).split('\n').slice(3,8);
 entries.forEach((entry,i)=>assert.ok(pdf.slice(Number(entry.slice(0,10))).startsWith(`${i+1} 0 obj`)));
 const stream=pdf.match(/\/Length (\d+) >>\nstream\n([\s\S]*?)endstream/);assert.equal(Number(stream[1]),stream[2].length);
 assert.ok(pdf.includes('/MediaBox [0 0 595.28 841.89]'));
 assert.ok(!pdf.includes('NaN')&&!pdf.includes('undefined'));
}
console.log('Passed direct PDF structure, byte offsets, stream lengths, A4 bounds, and table/coordinate export.');
for(const coordinate of [false,true]){
 const snapshot={name:'HEADER SENTINEL',rows:['1','2'],cols:['1','2'],values:[[1,2],[2,4]],row:0,col:0,coordinate,squares:false,fraction:null,markers:[],colors:{},result:'RESULT SENTINEL'};
 const full=Buffer.from(pdfBuilder(snapshot)).toString('ascii');
 const grid=Buffer.from(pdfBuilder({...snapshot,gridOnly:true})).toString('ascii');
 assert.ok(full.includes('HEADER SENTINEL')&&full.includes('RESULT SENTINEL')&&full.includes('Marker colors:'));
 assert.ok(!grid.includes('SLIDE & DISCOVER')&&!grid.includes('HEADER SENTINEL')&&!grid.includes('RESULT SENTINEL')&&!grid.includes('Marker colors:'));
 assert.ok(grid.includes('(1) Tj')&&grid.includes('(2) Tj'));
 const xref=Number(grid.match(/startxref\n(\d+)/)[1]);assert.equal(grid.slice(xref,xref+4),'xref');
}
console.log('Passed grid-only PDF content omission, retained grid labels, and both coordinate/table export modes.');
for(const [rowCount,colCount] of [[2,7],[12,12],[24,12]]){
 const rows=Array.from({length:rowCount},(_,i)=>i+1),cols=Array.from({length:colCount},(_,i)=>i+1);
 const pdf=Buffer.from(pdfBuilder({gridOnly:true,name:'Page fit',rows:rows.map(String),cols:cols.map(String),values:rows.map(a=>cols.map(b=>a*b)),row:0,col:0,coordinate:false,squares:false,fraction:null,markers:[],colors:{},result:''})).toString('ascii');
 const cells=[...pdf.matchAll(/([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+) re B/g)].map(m=>m.slice(1).map(Number));
 assert.equal(cells.length,(rowCount+1)*(colCount+1));
 const left=Math.min(...cells.map(a=>a[0])),right=Math.max(...cells.map(a=>a[0]+a[2])),bottom=Math.min(...cells.map(a=>a[1])),top=Math.max(...cells.map(a=>a[1]+a[3]));
 for(const [actual,expected] of [[left,40],[right,555.28],[bottom,40],[top,801.89]])assert.ok(Math.abs(actual-expected)<.01);
 assert.notEqual(cells[0][2],cells[0][3],'Page-filling cells should be rectangular for these grid sizes');
}
console.log('Passed page-filling rectangular cells and retained PDF margins for square and asymmetric grids.');
const navCode=runtime.slice(runtime.indexOf('function courseNavigation('),runtime.indexOf('function navigateCourse('));
const navigate=vm.runInNewContext(navCode+';courseNavigation');
const nav=(s,q,d)=>JSON.parse(JSON.stringify(navigate(stages,s,q,d)));
assert.deepEqual(nav(0,0,-1),{stage:0,question:0,index:0,total:42});
assert.deepEqual(nav(0,4,1),{stage:1,question:0,index:5,total:42});
assert.deepEqual(nav(1,0,-1),{stage:0,question:4,index:4,total:42});
assert.deepEqual(nav(8,2,1),{stage:8,question:2,index:41,total:42});
for(let stage=0;stage<stages.length;stage++)for(let q=0;q<stages[stage].questions.length;q++){
 const position=nav(stage,q,0);if(position.index<41){const next=nav(stage,q,1);assert.equal(nav(next.stage,next.question,-1).index,position.index);}
}
console.log('Passed Previous/Next course navigation, stage transitions, boundaries and round trips across all questions.');
const rucsacKeys=['read','understand','choose','solve','answer','check'];
for(const q of questions){
 assert.deepEqual(Array.from(Object.keys(q.rucsac)),rucsacKeys,`RUCSAC sequence for question ${q.id}`);
 for(const key of rucsacKeys)assert.ok(q.rucsac[key].trim().length>12,`Missing ${key} clue for ${q.id}`);
 assert.notEqual(q.rucsac.answer,q.answer,`Answer prompt should not be the revealed answer for ${q.id}`);
}
const clue=id=>questions.find(q=>q.id===id).rucsac;
assert.match(clue(1).choose,/LCM/);assert.match(clue(1).check,/smaller positive/);assert.match(clue(1).answer,/minutes/);
assert.match(clue(8).choose,/HCF/);assert.match(clue(8).answer,/cm/);
assert.match(clue(14).check,/remainder from 0 to 5/);
assert.match(clue(30).understand,/not asking for a ringing time/);
assert.match(clue(33).check,/exceeds 5/);
assert.match(clue(35).read,/Zero is excluded/);
assert.match(clue(26).check,/recover 60/);
const rucsacSequence=vm.runInNewContext(data+';JSON.stringify(rucsacSteps)');
assert.deepEqual(JSON.parse(rucsacSequence).map(step=>step[0]),rucsacKeys);
console.log('Passed RUCSAC coverage for all 42 questions, six ordered steps, problem-specific checks, and answer scaffolds.');
