const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./math.js');

test('every LCM and HCF method agrees for pairs, multiple inputs, primes, duplicates and 1',()=>{
  const cases=[[4,6],[12,18],[8,12,20],[1,1],[1,7],[7,11],[16,16],[24,36,48,60],[5,10,15]];
  for(const mode of Object.keys(M.MODES)){
    if(!mode.startsWith('lcm')&&!mode.startsWith('hcf'))continue;
    for(const numbers of cases){
      const c=M.config({mode,numbers,end:100});
      const result=M.solve(M.recipe(c),c);
      const operation=mode.startsWith('lcm')?M.lcm:M.gcd;
      assert.equal(result.answer,numbers.reduce(operation),`${mode}: ${numbers}`);
    }
  }
});
test('multiples and factors are actual lists for every input',()=>{
  let c=M.config({mode:'multiples',numbers:[4,6],end:6});
  assert.deepEqual(M.solve(M.recipe(c),c).lists,[[4,8,12,16,20,24],[6,12,18,24,30,36]]);
  c=M.config({mode:'factors',numbers:[1,12]});
  assert.deepEqual(M.solve(M.recipe(c),c).lists,[[1],[1,2,3,4,6,12]]);
});
test('short multiple lists never silently produce a wrong LCM',()=>{
  const c=M.config({mode:'lcm-multiples',numbers:[7,11],end:2});
  assert.throws(()=>M.solve(M.recipe(c),c),/Increase/);
});
test('validation catches missing, floating, misordered and incorrectly nested blocks',()=>{
  const c=M.config();const nodes=M.recipe(c);
  assert.equal(M.validate(nodes,c).complete,true);
  assert.equal(M.validate(nodes,c,1).complete,false);
  assert.equal(M.validate(nodes.slice(0,-1),c).complete,false);
  const wrong=structuredClone(nodes);wrong[3].children=[];
  assert.equal(M.validate(wrong,c).complete,false);
  assert.throws(()=>M.solve(wrong,c));
  const moved=structuredClone(nodes);moved[3].children=[];moved.splice(4,0,{type:'add_to_list'});
  assert.equal(M.validate(moved,c).complete,false);
});
test('configuration rejects invalid or excessively large lessons',()=>{
  for(const numbers of ['4,','0','-1','2.5','Infinity','abc','1,2,3,4,5'])assert.throws(()=>M.config({numbers}));
  assert.throws(()=>M.config({mode:'lcm-division',numbers:[4]}));
  assert.throws(()=>M.config({end:101}));
  assert.throws(()=>M.config({mode:'unknown'}));
  assert.equal(M.config({mode:'gcd',numbers:[4,6]}).mode,'hcf-factors');
});
test('expensive brute-force searches stop with useful guidance',()=>{
  const c=M.config({mode:'lcm-brute-force',numbers:[89,97,83,79]});
  assert.throws(()=>M.solve(M.recipe(c),c),/division ladder/);
});

test('all nine levels have the requested tray, example and clue policies',()=>{
  const expected=[
    ['tutorial',false,0,true,null],['beginner',true,0,true,null],
    ['easy',true,1,true,null],['normal',true,2,true,null],['medium',true,3,true,null],
    ['hard',true,3,false,3],['expert',true,3,false,2],['master',true,3,false,1],['legendary',true,3,false,0]
  ];
  assert.deepEqual(Object.keys(M.LEVELS),expected.map(row=>row[0]));
  for(const [level,shuffle,extras,example,clues] of expected){
    assert.deepEqual(M.LEVELS[level],{label:level[0].toUpperCase()+level.slice(1),shuffle,extras,example,clues});
    for(const mode of Object.keys(M.MODES)){
      const c=M.config({mode,level});
      const ordered=[...new Set(M.flatten(M.recipe(c)).map(n=>n.type))].filter(t=>t!=='start');
      // Deterministic random source makes failures repeatable.
      const tray=M.trayTypes(c,()=>.99);
      assert.equal(tray.length,ordered.length+extras,`${mode}/${level}`);
      assert.equal(new Set(tray).size,tray.length);
      assert.ok(ordered.every(t=>tray.includes(t)));
      assert.ok(tray.every(t=>Object.hasOwn(M.BLOCKS,t)&&t!=='start'));
      assert.equal(tray.filter(t=>!ordered.includes(t)).length,extras);
      if(shuffle)assert.notDeepEqual(tray,ordered);
      else assert.deepEqual(tray,ordered);
      for(const distractor of tray.filter(t=>!ordered.includes(t))){
        const wrong=M.recipe(c);wrong.splice(2,0,{type:distractor});
        assert.equal(M.validate(wrong,c).complete,false);
      }
    }
  }
});
test('level parsing defaults to Beginner and rejects unknown levels',()=>{
  assert.equal(M.config().level,'beginner');
  assert.equal(M.config({level:'HARD'}).level,'hard');
  assert.equal(M.config({challengeLevel:'expert'}).level,'expert');
  assert.throws(()=>M.config({level:'impossible'}));
  assert.throws(()=>M.config({level:'__proto__'}));
});
test('embed switches accept only documented booleans',()=>{
  assert.deepEqual(M.embedOptions(),{hideLevel:false,hideMode:false,hideInput:false});
  assert.deepEqual(M.embedOptions({hideLevel:'true',hideMode:'1',hideInput:true}),{hideLevel:true,hideMode:true,hideInput:true});
  assert.deepEqual(M.embedOptions({hideLevel:'false',hideMode:'0',hideInput:false}),{hideLevel:false,hideMode:false,hideInput:false});
  assert.throws(()=>M.embedOptions({hideLevel:'yes'}));
});
test('clue budgets cannot go below zero and unlimited levels stay unlimited',()=>{
  for(const level of Object.keys(M.LEVELS)){
    const c=M.config({level}),limit=M.LEVELS[level].clues;
    assert.equal(M.clueAllowance(c,0).limit,limit);
    if(limit===null){assert.equal(M.clueAllowance(c,500).available,true);assert.equal(M.clueAllowance(c,500).remaining,null);}
    else{assert.equal(M.clueAllowance(c,limit).available,false);assert.equal(M.clueAllowance(c,limit+5).remaining,0);if(limit)assert.equal(M.clueAllowance(c,limit-1).remaining,1);}
  }
});
