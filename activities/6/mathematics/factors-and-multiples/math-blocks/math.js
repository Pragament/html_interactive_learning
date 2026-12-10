/* Pure maths and lesson model. No generated student code is evaluated. */
(function (root) {
  'use strict';
  const BLOCKS = {
    start: ['🌱 START', 'Every adventure needs a beginning.', 145],
    input: ['📥 Read our numbers', 'Read the numbers shown in your adventure.', 190],
    empty_lists: ['Make an empty list for each number', 'We need a place to keep the multiples.', 260],
    repeat: ['Repeat i = 1 to end', 'Count from 1 to your chosen end. Put Add to list inside.', 35],
    add_to_list: ['Add number × i to each list', 'Multiply each number by i and save the answer.', 260],
    factor_lists: ['List all factors of each number', 'Try dividing by 1, 2, 3… Keep the numbers that divide exactly.', 260],
    intersection: ['Keep the common numbers ∩', 'Keep only numbers found in every list.', 260],
    minimum: ['Choose the SMALLEST common number', 'The first shared multiple is the LCM.', 280],
    maximum: ['Choose the GREATEST common number', 'The biggest shared factor is the HCF.', 280],
    ladder_lcm: ['Divide by primes until all are 1', 'Divide any numbers that divide exactly. Keep the other numbers unchanged.', 210],
    ladder_hcf: ['Divide only when ALL divide exactly', 'A common divisor must divide every number.', 210],
    product: ['Multiply the saved divisors', 'Multiply the rungs of your division ladder.', 280],
    prime_factors: ['Split each number into prime factors', 'Keep dividing by prime numbers: 2, 3, 5, 7…', 210],
    factor_tree: ['Grow a prime factor tree', 'Split a number into two factors, then split again until every leaf is prime.', 210],
    max_powers: ['Take the MOST of each prime; multiply', 'LCM needs enough copies of every prime for every number.', 280],
    min_powers: ['Take the SHARED primes; multiply', 'HCF uses only copies of primes that every number shares.', 280],
    euclid: ['Repeat division; keep the remainder', 'Replace a, b with b, remainder until the remainder is zero.', 210],
    subtraction: ['Subtract smaller from larger until equal', 'Keep subtracting. The matching numbers give the HCF.', 210],
    binary: ['Halve evens; subtract odds to find HCF', 'Save shared twos, halve even numbers, then subtract odd numbers.', 210],
    relationship_lcm: ['LCM = a × b ÷ HCF (pair by pair)', 'Use the HCF to remove the repeated part of the product.', 280],
    relationship_hcf: ['HCF = a × b ÷ LCM (pair by pair)', 'For each pair, divide their product by their LCM.', 280],
    incremental: ['Hop by the biggest until all divide', 'Try multiples of the largest number until every number divides exactly.', 210],
    brute: ['Try 1, 2, 3… until all divide', 'Test each positive number. Stop at the first shared multiple.', 210],
    pairwise: ['Find LCM of two; repeat with the next', 'Combine two numbers at a time until all numbers are included.', 210],
    coprime: ['Divide by HCF; multiply reduced parts × HCF', 'Remove the common part, then multiply the two different parts and the common part.', 210],
    print: ['📣 Print my discovery', 'Show your lists or your answer on the results card.', 320],
    stop: ['🏁 STOP', 'Your number adventure is complete!', 145]
  };
  const MODES = {
    multiples: ['Multiples', 'Let’s grow some multiples!', 'Multiply each number by 1, 2, 3… What pattern can you spot?', ['empty_lists', 'repeat', 'print']],
    factors: ['Factors', 'Find the perfect fits!', 'A factor divides a number exactly, with nothing left over.', ['factor_lists', 'print']],
    'lcm-multiples': ['LCM · listing multiples', 'Where do our number hops meet?', 'Build lists of multiples. The smallest shared number is the least common multiple (LCM).', ['empty_lists', 'repeat', 'intersection', 'minimum', 'print']],
    'lcm-division': ['LCM · division ladder', 'Climb the LCM ladder!', 'Divide by primes until every number becomes 1. Multiply the divisors you used.', ['ladder_lcm', 'product', 'print']],
    'lcm-prime-factor': ['LCM · prime factors', 'Meet the building blocks of numbers!', 'Split numbers into primes. Take the most copies of each prime to build the LCM.', ['prime_factors', 'max_powers', 'print']],
    'hcf-factors': ['HCF · listing factors', 'Find the biggest shared fit!', 'List each number’s factors, find the shared ones, and choose the greatest.', ['factor_lists', 'intersection', 'maximum', 'print']],
    'hcf-division': ['HCF · common division', 'Climb together to find the HCF!', 'Divide only when the same prime divides ALL numbers. Multiply these common divisors.', ['ladder_hcf', 'product', 'print']],
    'hcf-prime-factor': ['HCF · prime factors', 'Which prime pieces do we share?', 'Use only the prime factors shared by every number, with the fewest copies.', ['prime_factors', 'min_powers', 'print']],
    'lcm-factor-tree': ['LCM · factor trees', 'Grow an LCM factor forest!', 'Split numbers into factor pairs. Use the most copies of each prime leaf.', ['factor_tree', 'max_powers', 'print']],
    'hcf-factor-tree': ['HCF · factor trees', 'Grow a shared-factor forest!', 'Split into factor pairs. Keep only the prime leaves all trees share.', ['factor_tree', 'min_powers', 'print']],
    'hcf-euclidean': ['HCF · remainders (extra)', 'Follow the remainders!', 'Divide, keep the remainder, and repeat. The last non-zero divisor is the HCF.', ['euclid', 'print']],
    'lcm-euclidean': ['LCM · remainders (extra)', 'Use an HCF shortcut!', 'Find the HCF using remainders, then use LCM = a × b ÷ HCF for each pair.', ['euclid', 'relationship_lcm', 'print']],
    'hcf-subtraction': ['HCF · subtraction (extra)', 'Subtract your way to a shared factor!', 'Subtract the smaller number from the bigger one until they match.', ['subtraction', 'print']],
    'lcm-subtraction': ['LCM · subtraction (extra)', 'Subtract, then build an LCM!', 'Find the HCF by subtraction, then use the product relationship for each pair.', ['subtraction', 'relationship_lcm', 'print']],
    'hcf-binary': ['HCF · halves & differences (extra)', 'Halve, subtract, discover!', 'Save shared twos, halve evens, and subtract odds. This is an extra challenge.', ['binary', 'print']],
    'lcm-binary': ['LCM · halves & differences (extra)', 'Build an LCM with halves!', 'Find each pair’s HCF using halves and differences, then use the LCM relationship.', ['binary', 'relationship_lcm', 'print']],
    'hcf-lcm-relationship': ['HCF · LCM relationship (extra)', 'Turn an LCM into an HCF!', 'Find each pair’s LCM, then divide the product of the pair by that LCM.', ['pairwise', 'relationship_hcf', 'print']],
    'lcm-coprime': ['LCM · coprime reduction (extra)', 'Separate the shared pieces!', 'For each pair, divide both numbers by their HCF. Multiply the reduced parts and that HCF.', ['coprime', 'print']],
    'lcm-incremental': ['LCM · biggest-number hops', 'Hop to a common landing!', 'Start at the biggest number and hop by that amount until every number divides exactly.', ['incremental', 'print']],
    'lcm-pairwise': ['LCM · two at a time', 'Team up two numbers at a time!', 'Find the LCM of a pair, then team that answer up with the next number.', ['pairwise', 'print']],
    'lcm-brute-force': ['LCM · try every number (extra)', 'Become a number detective!', 'Test 1, 2, 3… and stop at the first number that every input divides.', ['brute', 'print']]
  };
  const LEVELS = {
    tutorial: {label:'Tutorial',shuffle:false,extras:0,example:true,clues:null},
    beginner: {label:'Beginner',shuffle:true,extras:0,example:true,clues:null},
    easy: {label:'Easy',shuffle:true,extras:1,example:true,clues:null},
    normal: {label:'Normal',shuffle:true,extras:2,example:true,clues:null},
    medium: {label:'Medium',shuffle:true,extras:3,example:true,clues:null},
    hard: {label:'Hard',shuffle:true,extras:3,example:false,clues:3},
    expert: {label:'Expert',shuffle:true,extras:3,example:false,clues:2},
    master: {label:'Master',shuffle:true,extras:3,example:false,clues:1},
    legendary: {label:'Legendary',shuffle:true,extras:3,example:false,clues:0}
  };
  function embedOptions(input={}) {
    const flag=name=>{
      const value=input[name];
      if(value==null||value===false||value==='false'||value==='0')return false;
      if(value===true||value==='true'||value==='1')return true;
      throw new Error(`${name} must be true or false (or 1 or 0).`);
    };
    return {hideLevel:flag('hideLevel'),hideMode:flag('hideMode'),hideInput:flag('hideInput')};
  }
  function trayTypes(c,random=Math.random) {
    const level=LEVELS[c.level||'beginner'];
    const ordered=[...new Set(flatten(recipe(c)).map(n=>n.type))].filter(t=>t!=='start');
    function shuffle(items){for(let i=items.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}return items;}
    const pool=shuffle(Object.keys(BLOCKS).filter(type=>type!=='start'&&!ordered.includes(type)));
    const types=[...ordered,...pool.slice(0,level.extras)];
    if(level.shuffle){shuffle(types);if(types.every((type,i)=>type===ordered[i]))types.push(types.shift());}
    return types;
  }
  function clueAllowance(c,used=0) {
    const limit=LEVELS[c.level||'beginner'].clues;
    const remaining=limit===null?null:Math.max(0,limit-used);
    return {used,limit,remaining,available:remaining===null||remaining>0};
  }
  const ALIASES = {'hcf-listing':'hcf-factors','hcf-set-intersection':'hcf-factors','lcm-set-multiples':'lcm-multiples','gcd':'hcf-factors','hcf-euclidean-division':'hcf-euclidean','lcm-prime-factorisation':'lcm-prime-factor','hcf-prime-factorisation':'hcf-prime-factor'};
  function config(input = {}) {
    const mode = ALIASES[input.mode] || input.mode || 'multiples';
    if (!Object.hasOwn(MODES,mode)) throw new Error('Choose an adventure from the menu. That mode is not supported.');
    const raw = input.numbers == null ? (mode === 'multiples' || mode === 'factors' ? [4] : [4,6]) : input.numbers;
    const numbers = Array.isArray(raw) ? raw.map(Number) : String(raw).split(',').map(s => s.trim() === '' ? NaN : Number(s));
    if (!numbers.length || numbers.length > 4 || numbers.some(n => !Number.isInteger(n) || n < 1 || n > 100)) throw new Error('Choose 1 to 4 whole numbers from 1 to 100, separated by commas.');
    if (mode !== 'multiples' && mode !== 'factors' && numbers.length < 2) throw new Error('Choose at least two numbers for an LCM or HCF adventure.');
    const end = input.end == null ? 12 : Number(input.end);
    if (!Number.isInteger(end) || end < 1 || end > 100) throw new Error('Choose an end from 1 to 100. It tells us how many multiples to make.');
    const level=String(input.level ?? input.challengeLevel ?? 'beginner').toLowerCase();
    if(!Object.hasOwn(LEVELS,level))throw new Error('Choose a challenge level from Tutorial to Legendary.');
    return {mode,numbers,end,level};
  }
  function recipe(c) { return ['start','input',...MODES[c.mode][3],'stop'].map(type => type === 'repeat' ? {type,children:[{type:'add_to_list'}]} : {type}); }
  function flatten(nodes, depth = 0) { return nodes.flatMap(n => [{type:n.type,depth},...flatten(n.children || [],depth+1)]); }
  function validate(nodes,c,extra=0) {
    const expected=flatten(recipe(c)), actual=flatten(nodes); let matched=0;
    while(matched<actual.length && matched<expected.length && actual[matched].type===expected[matched].type && actual[matched].depth===expected[matched].depth) matched++;
    const complete=matched===expected.length && actual.length===expected.length && !extra;
    let message;
    if(complete) message='Beautiful building! Your blocks are ready to run.';
    else if(matched<actual.length) message=`Let’s look at block ${matched+1}. ${expected[matched] ? 'Try “'+BLOCKS[expected[matched].type][0]+'”'+(expected[matched].depth?' inside the Repeat block':' in the main chain')+'.' : 'There are extra blocks after STOP.'}`;
    else if(extra) message='Some blocks are floating. Join them to START, or remove the extras.';
    else message=`${matched} of ${expected.length} blocks ready. Keep growing!`;
    return {complete,matched,total:expected.length,next:expected[matched]||null,message};
  }
  const gcd=(a,b)=>{while(b){const r=a%b;a=b;b=r;}return a;};
  const lcm=(a,b)=>a/gcd(a,b)*b;
  function primes(n) {const out=[];for(let p=2;p*p<=n;p++)while(n%p===0){out.push(p);n/=p;}if(n>1)out.push(n);return out;}
  function solve(nodes,c,extra=0) {
    const checked=validate(nodes,c,extra); if(!checked.complete) throw new Error(checked.message);
    const trace=[], state={lists:[],common:[],answer:null,factors:[],divisors:[],printed:false};
    let budget=250000;
    const tick=()=>{if(--budget<0)throw new Error('That search needs lots of hops! Try the division ladder or prime factors for these numbers.');};
    const note=s=>{if(trace.length<240)trace.push(s);};
    function pairGcd(a,b,method) {
      const original=`${a} and ${b}`;
      if(method==='subtraction') {while(a!==b){tick();if(a>b){note(`${a} − ${b} = ${a-b}`);a-=b;}else{note(`${b} − ${a} = ${b-a}`);b-=a;}}}
      else if(method==='binary') {let twos=1;while(a%2===0&&b%2===0){tick();a/=2;b/=2;twos*=2;note(`Both even: halve both; saved twos = ${twos}.`);}while(a%2===0)a/=2;while(b){tick();while(b%2===0)b/=2;if(a>b)[a,b]=[b,a];note(`Odd difference: ${b} − ${a} = ${b-a}`);b-=a;}a*=twos;}
      else {while(b){tick();const r=a%b;note(`${a} ÷ ${b} leaves ${r}`);a=b;b=r;}}
      note(`HCF of ${original} = ${a}`);return a;
    }
    function pairLcm(a,b,method='euclid') {const g=pairGcd(a,b,method);const value=a/g*b;note(`LCM: ${a} × ${b} ÷ ${g} = ${value}`);return value;}
    function tree(n) {if(n===1){note('1 has no prime factors.');return [];}for(let p=2;p*p<=n;p++)if(n%p===0){note(`${n} splits into ${p} × ${n/p}`);return [...tree(p),...tree(n/p)];}note(`${n} is a prime leaf.`);return [n];}
    function execute(node) {
      tick();const ns=c.numbers;
      switch(node.type) {
        case 'start': note('START — let’s explore!');break;
        case 'input': note(`Our numbers: ${ns.join(', ')}. End = ${c.end}.`);break;
        case 'empty_lists': state.lists=ns.map(()=>[]);note('Make an empty list for each number.');break;
        case 'repeat': for(let i=1;i<=c.end;i++){state.i=i;node.children.forEach(execute);}break;
        case 'add_to_list': ns.forEach((n,j)=>{const value=n*state.i;state.lists[j].push(value);note(`${n} × ${state.i} = ${value} → add to list ${j+1}`);});break;
        case 'factor_lists': state.lists=ns.map(n=>{const list=[];for(let i=1;i<=n;i++)if(n%i===0)list.push(i);note(`Factors of ${n}: ${list.join(', ')}`);return list;});break;
        case 'intersection': state.common=state.lists[0].filter(v=>state.lists.every(list=>list.includes(v)));note(`Common numbers: ${state.common.join(', ')||'none in these lists yet'}`);break;
        case 'minimum': if(!state.common.length)throw new Error('These lists do not meet yet. Increase “How many multiples?” and try again. The LCM may need longer lists.');state.answer=Math.min(...state.common);note(`Smallest shared multiple = ${state.answer}`);break;
        case 'maximum': state.answer=Math.max(...state.common);note(`Greatest shared factor = ${state.answer}`);break;
        case 'ladder_lcm': case 'ladder_hcf': {
          let remaining=[...ns];const all=node.type==='ladder_hcf';state.divisors=[];
          for(let p=2;remaining.some(n=>n>1)&&p<=Math.max(...remaining);){tick();const divides=n=>n%p===0;if(all?remaining.every(divides):remaining.some(divides)){const before=remaining.join(', ');remaining=remaining.map(n=>divides(n)?n/p:n);state.divisors.push(p);note(`÷ ${p}: [${before}] → [${remaining.join(', ')}]`);}else p++;}
          if(!state.divisors.length)note('No shared prime divisor. The empty product is 1.');break;
        }
        case 'product': state.answer=state.divisors.reduce((a,b)=>a*b,1);note(`${state.divisors.join(' × ')||'Empty product'} = ${state.answer}`);break;
        case 'prime_factors': case 'factor_tree': state.factors=ns.map(n=>{const f=node.type==='factor_tree'?tree(n):primes(n);note(`${n} = ${f.join(' × ')||'1 (no prime factors)'}`);return f;});break;
        case 'max_powers': case 'min_powers': {
          const counts=state.factors.map(fs=>fs.reduce((acc,p)=>(acc[p]=(acc[p]||0)+1,acc),{}));
          const ps=[...new Set(state.factors.flat())];let answer=1;
          for(const p of ps){const powers=counts.map(m=>m[p]||0);const power=node.type==='max_powers'?Math.max(...powers):Math.min(...powers);answer*=p**power;note(`Prime ${p}: use ${power} ${power===1?'copy':'copies'} (${node.type==='max_powers'?'most':'shared minimum'}).`);}state.answer=answer;break;
        }
        case 'euclid': case 'subtraction': case 'binary':
          // For LCM, retain the method: each pair needs its own HCF.
          state.gcdMethod=node.type;
          if(c.mode.startsWith('hcf'))state.answer=ns.slice(1).reduce((a,b)=>pairGcd(a,b,node.type),ns[0]);
          else note(`Use ${node.type} to find the HCF of each pair in the next block.`);break;
        case 'relationship_lcm': state.answer=ns.slice(1).reduce((a,b)=>pairLcm(a,b,state.gcdMethod),ns[0]);break;
        case 'pairwise':
          if(c.mode==='hcf-lcm-relationship'){state.pairLcms=[];let a=ns[0];for(const b of ns.slice(1)){const multiple=pairLcm(a,b);state.pairLcms.push({a,b,multiple});a=a*b/multiple;}}
          else state.answer=ns.slice(1).reduce((a,b)=>pairLcm(a,b),ns[0]);break;
        case 'relationship_hcf': for(const {a,b,multiple} of state.pairLcms){state.answer=a*b/multiple;note(`HCF: ${a} × ${b} ÷ ${multiple} = ${state.answer}`);}break;
        case 'coprime': state.answer=ns.slice(1).reduce((a,b)=>{const g=pairGcd(a,b,'euclid'),r=a/g,s=b/g,v=r*s*g;note(`${a} ÷ ${g} = ${r}; ${b} ÷ ${g} = ${s}; ${r} × ${s} × ${g} = ${v}`);return v;},ns[0]);break;
        case 'incremental': case 'brute': {const step=node.type==='incremental'?Math.max(...ns):1;let candidate=step;while(!ns.every(n=>candidate%n===0)){tick();if(trace.length<60)note(`${candidate} is not shared by every number.`);candidate+=step;}state.answer=candidate;note(`Every number divides ${candidate} exactly!`);break;}
        case 'print': state.printed=true;note(state.answer===null?'Print the lists.':`Print ${c.mode.startsWith('lcm')?'LCM':'HCF'} = ${state.answer}`);break;
        case 'stop': note('STOP — discovery complete!');break;
        default: throw new Error('This block is not part of this adventure.');
      }
    }
    nodes.forEach(execute);
    return {answer:state.answer,lists:state.lists,common:state.common,trace,mode:c.mode,numbers:[...c.numbers]};
  }
  const api={BLOCKS,MODES,LEVELS,embedOptions,trayTypes,clueAllowance,config,recipe,flatten,validate,solve,gcd,lcm};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.MathGarden=api;
})(typeof globalThis!=='undefined'?globalThis:this);
