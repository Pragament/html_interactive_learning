/* Blockly UI and quiz-parent bridge. */
(() => {
  'use strict';
  const $=id=>document.getElementById(id), M=window.MathGarden;
  const params=new URLSearchParams(location.search);
  let workspace, current, lastResult=null, initialized=false, livePreview=false, timer, restoring=false, clueKey=null, cluesUsed=0;
  const notice=message=>{$('notice').textContent=message;$('notice').hidden=!message;};
  if(!window.Blockly || !M){notice('The block tray could not load. Check your internet connection and reload this page.');for(const id of ['run','check','example','add-hint','show-clue','reset'])$(id).disabled=true;return;}
  let allowedParent=null;
  try {
    if(params.has('parentOrigin')){
      const url=new URL(params.get('parentOrigin'));
      if(!/^https?:$/.test(url.protocol)||url.origin!==params.get('parentOrigin'))throw new Error('Use an exact HTTP/HTTPS parentOrigin, for example https://quiz.example.com.');
      allowedParent=url.origin;
    }
  }catch(error){notice(error.message);allowedParent='blocked';}
  let embed;
  try{embed=M.embedOptions(Object.fromEntries(params));}catch(error){notice(error.message);embed={hideLevel:true,hideMode:true,hideInput:true};}
  for(const [value,{label}] of Object.entries(M.LEVELS))$('level').add(new Option(label,value));
  for(const [value,[label]] of Object.entries(M.MODES))$('mode').add(new Option(label,value));
  try{current=M.config(Object.fromEntries(params));}catch(error){current=M.config();notice(error.message);}
  const launchConfig={...current,numbers:[...current.numbers]};
  const definitions=Object.entries(M.BLOCKS).map(([type,[label,tooltip,colour]])=>{
    const def={type:'garden_'+type,message0:label,colour,tooltip,helpUrl:''};
    if(type!=='start')def.previousStatement=null;
    if(type!=='stop')def.nextStatement=null;
    if(type==='repeat'){def.message0+=' %1 do %2';def.args0=[{type:'input_dummy'},{type:'input_statement',name:'DO'}];}
    return def;
  });
  Blockly.defineBlocksWithJsonArray(definitions);
  const theme=Blockly.Theme.defineTheme('garden',{base:Blockly.Themes.Classic,componentStyles:{workspaceBackgroundColour:'#fcfdf8',toolboxBackgroundColour:'#f0f4ea',flyoutBackgroundColour:'#f0f4ea',flyoutOpacity:1,scrollbarColour:'#bbcdb1',insertionMarkerColour:'#dcad40',insertionMarkerOpacity:0.5},fontStyle:{family:'Nunito, sans-serif',weight:'bold',size:13},startHats:true});
  function toolbox(){return {kind:'flyoutToolbox',contents:M.trayTypes(current).map(type=>({kind:'block',type:'garden_'+type}))};}
  workspace=Blockly.inject('workspace',{media:'https://cdn.jsdelivr.net/npm/blockly@12.3.1/media/',toolbox:toolbox(),horizontalLayout:window.matchMedia('(max-width: 650px)').matches,toolboxPosition:'start',theme,renderer:'zelos',trashcan:true,scrollbars:true,grid:{spacing:24,length:2,colour:'#dce5d4',snap:true},zoom:{controls:true,wheel:true,startScale:.88,maxScale:1.5,minScale:.45,scaleSpeed:1.1},move:{scrollbars:true,drag:true,wheel:true},sounds:false,maxBlocks:80});
  function chain(block){const result=[];let count=0;while(block){if(++count>80)throw new Error('Use fewer than 80 blocks.');const node={type:block.isEnabled()?block.type.replace(/^garden_/,''):'disabled'};const child=block.getInputTargetBlock('DO');if(child)node.children=chain(child);result.push(node);block=block.getNextBlock();}return result;}
  function program(){const tops=workspace.getTopBlocks(true),starts=tops.filter(b=>b.type==='garden_start');const root=starts[0];return {nodes:root?chain(root):[],extra:tops.length-(root?1:0)};}
  function assessment(){const p=program();return M.validate(p.nodes,current,p.extra);}
  function clearResult(){lastResult=null;$('output').replaceChildren();const p=document.createElement('p');p.className='empty';p.textContent='Your results will bloom here. Build your blocks, then press Run!';$('output').append(p);$('trace').replaceChildren();}
  function writeRecipe(){const p=program();$('recipe').textContent=M.flatten(p.nodes).map(n=>'  '.repeat(n.depth)+(n.type==='input'?`INPUT numbers = [${current.numbers.join(', ')}], end = ${current.end}`:n.type==='repeat'?`FOR i = 1 TO ${current.end}`:M.BLOCKS[n.type]?.[0]||n.type)).join('\n')+(p.extra?'\n\n(Some blocks are not connected to START.)':'');}
  function hideClue(){
    clueKey=null;$('clue-panel').hidden=true;$('hint').textContent='';
    $('show-clue').setAttribute('aria-expanded','false');
  }
  function updateClueControls(status=assessment()){
    const allowance=M.clueAllowance(current,cluesUsed);
    const noClues=allowance.limit===0;
    $('show-clue').hidden=noClues;
    $('show-clue').disabled=status.complete||!allowance.available;
    $('show-clue').textContent=allowance.available?'💡 Ask for a clue':'No clues left';
    $('clue-budget').hidden=noClues;
    $('clue-budget').textContent=allowance.remaining===null?'Clues are here if you need them.':`${allowance.remaining} ${allowance.remaining===1?'clue':'clues'} left for this adventure`;
    $('example').hidden=!M.LEVELS[current.level].example;
  }
  function nextClueKey(status){return JSON.stringify([current,status.matched,status.next,program()]);}
  function update(){
    if(restoring)return;
    const status=assessment();
    $('progress').max=status.total;$('progress').value=status.matched;
    $('feedback').textContent=status.complete?'Beautiful building! Your blocks are ready to run.':`${status.matched} of ${status.total} blocks ready. ${M.clueAllowance(current,cluesUsed).available?'Try your ideas, or ask for a clue.':'Try your ideas and check the connections.'}`;
    if(clueKey!==nextClueKey(status))hideClue();
    updateClueControls(status);
    $('add-hint').disabled=!status.next;
    writeRecipe();
  }
  function showClue(){
    const status=assessment();if(status.complete)return;
    if(clueKey===nextClueKey(status)&&!$('clue-panel').hidden)return;
    if(!M.clueAllowance(current,cluesUsed).available)return;
    cluesUsed++;
    $('hint').textContent=status.next?`${M.BLOCKS[status.next.type][0]}. ${M.BLOCKS[status.next.type][1]}${status.next.depth?' Snap this INSIDE Repeat, not underneath it.':''}`:'Remove or connect the floating extra blocks, then check again.';
    clueKey=nextClueKey(status);$('clue-panel').hidden=false;
    $('show-clue').setAttribute('aria-expanded','true');update();
  }
  function newBlock(type){const block=workspace.newBlock('garden_'+type);block.initSvg();block.render();return block;}
  function seed(){restoring=true;Blockly.Events.disable();try{workspace.clear();workspace.updateToolbox(toolbox());hideClue();const b=newBlock('start');b.moveBy(32,36);}finally{Blockly.Events.enable();restoring=false;}clearResult();update();}
  function updateEndSetting(mode){
    const usesMultiples=['multiples','lcm-multiples'].includes(mode);
    $('end-field').hidden=!usesMultiples;
    $('end').disabled=!usesMultiples;
    $('end-label').textContent=mode==='lcm-multiples'?'Multiples per number':'How many multiples?';
    $('settings').classList.toggle('no-range',!usesMultiples);
    $('end-field').hidden=!usesMultiples||embed.hideInput;
    $('end').disabled=!usesMultiples||embed.hideInput;
  }
  function refreshConfig(){
    $('level').value=current.level;
    $('level-field').hidden=embed.hideLevel;$('level').disabled=embed.hideLevel;
    $('mode-field').hidden=embed.hideMode;$('mode').disabled=embed.hideMode;
    $('numbers-field').hidden=embed.hideInput;$('numbers').disabled=embed.hideInput;
    $('number-help').hidden=embed.hideInput;
    $('settings').hidden=embed.hideLevel&&embed.hideMode&&embed.hideInput;
    $('mode').value=current.mode;$('numbers').value=current.numbers.join(', ');$('end').value=current.end;
    $('mission-title').textContent=M.MODES[current.mode][1];$('mission-description').textContent=M.MODES[current.mode][2];
    updateEndSetting(current.mode);
    workspace.updateToolbox(toolbox());
    updateClueControls();
    $('challenge-summary').textContent=`${M.LEVELS[current.level].label} · Numbers: ${current.numbers.join(', ')}${['multiples','lcm-multiples'].includes(current.mode)?' · Multiples per number: '+current.end:''}`;
  }
  function resultRow(title,values){const row=document.createElement('div');row.className='number-row';const label=document.createElement('strong');label.textContent=title;const chips=document.createElement('div');chips.className='chips';for(const value of values){const span=document.createElement('span');span.className='chip';span.textContent=value;chips.append(span);}row.append(label,chips);return row;}
  function run(){
    clearTimeout(timer);update();
    try{const p=program();if(!M.validate(p.nodes,current,p.extra).complete)throw new Error('Your recipe is not ready yet. Check the order and connections.'+(M.clueAllowance(current,cluesUsed).available?' You can ask for a clue.':''));lastResult=M.solve(p.nodes,current,p.extra);$('output').replaceChildren();
      lastResult.lists.forEach((list,i)=>$('output').append(resultRow(`${current.mode==='factors'||current.mode==='hcf-factors'?'Factors':'Multiples'} of ${current.numbers[i]}`,list)));
      if(lastResult.common.length)$('output').append(resultRow('Shared by all our numbers',lastResult.common));
      if(lastResult.answer!==null){const answer=document.createElement('div');answer.className='answer';answer.textContent=`${current.mode.startsWith('lcm')?'LCM':'HCF'} = ${lastResult.answer}`;$('output').append(answer);}
      const celebration=document.createElement('p');celebration.className='success';celebration.textContent='✦ You grew a number discovery!';$('output').append(celebration);$('trace').replaceChildren();lastResult.trace.forEach(line=>{const li=document.createElement('li');li.textContent=line;$('trace').append(li);});$('feedback').textContent='You did it! Read the thinking steps to explain your answer.';
    }catch(error){lastResult=null;$('feedback').textContent=error.message;$('output').replaceChildren();const p=document.createElement('p');p.textContent=error.message;$('output').append(p);$('trace').replaceChildren();}
  }
  function addSuggested(){
    const status=assessment();if(!status.next||$('clue-panel').hidden||clueKey!==nextClueKey(status))return;
    const {nodes}=program();const actual=M.flatten(nodes);
    if(status.matched<actual.length){$('feedback').textContent='Move the unexpected block away or delete it first. The guide will help you rebuild from there.';return;}
    const type=status.next.type, b=newBlock(type);
    if(type==='start')b.moveBy(32,36);
    else if(status.next.depth){const repeat=workspace.getAllBlocks(false).find(b=>b.type==='garden_repeat');repeat.getInput('DO').connection.connect(b.previousConnection);}
    else{let tail=workspace.getTopBlocks(true).find(b=>b.type==='garden_start');while(tail?.getNextBlock())tail=tail.getNextBlock();if(tail?.nextConnection)tail.nextConnection.connect(b.previousConnection);else b.moveBy(60,60);}
    b.select();update();
  }
  function workedExample(){if(!M.LEVELS[current.level].example)return;restoring=true;Blockly.Events.disable();try{workspace.clear();let tail=null;for(const n of M.recipe(current)){const b=newBlock(n.type);if(tail)tail.nextConnection.connect(b.previousConnection);else b.moveBy(32,36);if(n.children){const child=newBlock(n.children[0].type);b.getInput('DO').connection.connect(child.previousConnection);}tail=b;}}finally{Blockly.Events.enable();restoring=false;}clearResult();update();$('feedback').textContent='Here is a worked example. Run it, read the steps, then Start over and try building it yourself!';}
  function snapshot(){return JSON.stringify({app:'number-garden',version:1,config:current,cluesUsed,workspace:Blockly.serialization.workspaces.save(workspace)});}
  function restore(code){
    clearTimeout(settingsTimer);
    if(typeof code!=='string'||code.length>100000)throw new Error('The saved block program must be a JSON string under 100 KB.');
    if(!code.trim()){seed();return;}
    const saved=JSON.parse(code);if(saved.app!=='number-garden'||saved.version!==1||!saved.workspace||typeof saved.workspace!=='object')throw new Error('Please send a Number Garden version 1 block program, not HTML or JavaScript.');
    const savedConfig={level:current.level,...saved.config};
    if(embed.hideLevel)savedConfig.level=launchConfig.level;
    if(embed.hideMode)savedConfig.mode=launchConfig.mode;
    if(embed.hideInput){savedConfig.numbers=launchConfig.numbers;savedConfig.end=launchConfig.end;}
    const next=M.config(savedConfig);
    const savedUsage=saved.cluesUsed??0;
    if(!Number.isSafeInteger(savedUsage)||savedUsage<0||savedUsage>100000)throw new Error('The saved clue count is invalid.');
    const nextUsage=JSON.stringify(next)===JSON.stringify(current)?Math.max(cluesUsed,savedUsage):savedUsage;
    let count=0;
    function inspect(value,depth=0){if(depth>180)throw new Error('The saved program is too deeply nested.');if(!value||typeof value!=='object')return;if(Array.isArray(value)){value.forEach(v=>inspect(v,depth+1));return;}if('type' in value){if(typeof value.type!=='string'||!Object.hasOwn(M.BLOCKS,value.type.replace(/^garden_/,''))||!value.type.startsWith('garden_'))throw new Error('The saved program contains an unsupported block.');if(++count>80)throw new Error('The saved program has too many blocks.');}for(const v of Object.values(value))inspect(v,depth+1);}
    if(Object.keys(saved.workspace).some(key=>key!=='blocks'))throw new Error('Only block workspace data is supported.');inspect(saved.workspace);
    // Verify deserialization in an isolated workspace before replacing the student's work.
    const test=new Blockly.Workspace();try{Blockly.serialization.workspaces.load(saved.workspace,test);}finally{test.dispose();}
    const backup=Blockly.serialization.workspaces.save(workspace),previous=current;
    restoring=true;Blockly.Events.disable();try{current=next;refreshConfig();Blockly.serialization.workspaces.load(saved.workspace,workspace);}catch(error){current=previous;refreshConfig();Blockly.serialization.workspaces.load(backup,workspace);throw error;}finally{Blockly.Events.enable();restoring=false;}
    cluesUsed=nextUsage;hideClue();clearResult();update();
  }
  let settingsTimer;
  function applySettings(){
    clearTimeout(settingsTimer);
    updateEndSetting($('mode').value);
    try{
      const next=M.config({mode:embed.hideMode?launchConfig.mode:$('mode').value,level:embed.hideLevel?launchConfig.level:$('level').value,numbers:embed.hideInput?launchConfig.numbers:$('numbers').value,end:embed.hideInput?launchConfig.end:$('end').value});
      notice('');
      if(JSON.stringify(next)===JSON.stringify(current))return;
      clearTimeout(timer);
      cluesUsed=0;current=next;refreshConfig();seed();
      const url=new URL(location.href);
      url.searchParams.set('level',current.level);
      url.searchParams.set('mode',current.mode);
      url.searchParams.set('numbers',current.numbers.join(','));
      url.searchParams.set('end',current.end);
      try{history.replaceState(null,'',url);}catch{ /* Parent sandboxes may restrict history changes. */ }
    }catch(error){notice(error.message);}
  }
  $('level').addEventListener('change',applySettings);
  $('mode').addEventListener('change',applySettings);
  for(const id of ['numbers','end']){
    $(id).addEventListener('input',()=>{clearTimeout(settingsTimer);settingsTimer=setTimeout(applySettings,500);});
    $(id).addEventListener('change',applySettings);
  }
  $('settings').addEventListener('submit',event=>{event.preventDefault();applySettings();});
  $('show-clue').addEventListener('click',showClue);
  $('run').addEventListener('click',run);$('check').addEventListener('click',update);$('reset').addEventListener('click',seed);$('example').addEventListener('click',workedExample);$('add-hint').addEventListener('click',addSuggested);
  workspace.addChangeListener(event=>{if(restoring||event.isUiEvent)return;clearTimeout(timer);clearResult();update();if(livePreview&&assessment().complete)timer=setTimeout(run,450);});
  new ResizeObserver(()=>Blockly.svgResize(workspace)).observe($('workspace'));
  refreshConfig();seed();
  window.addEventListener('message',event=>{
    if(window.parent===window||event.source!==window.parent||!/^https?:\/\//.test(event.origin)||(allowedParent&&event.origin!==allowedParent))return;
    const data=event.data;
    if(data?.type==='LEVELUP_CODE_INIT'&&typeof data.code==='string'&&!initialized){
      try{restore(data.code);initialized=true;livePreview=data.livePreview===true;notice('');if(assessment().complete)run();event.source.postMessage({type:'LEVELUP_CODE_INIT_ACK',ok:true},event.origin);}catch(error){notice('Could not open quiz blocks: '+error.message);event.source.postMessage({type:'LEVELUP_CODE_INIT_ACK',ok:false,error:error.message},event.origin);}return;
    }
    if(data?.type!=='LEVELUP_CODE_REQUEST'||!Number.isSafeInteger(data.requestId))return;
    event.source.postMessage({type:'LEVELUP_CODE_RESPONSE',requestId:data.requestId,code:snapshot(),config:current,clueUsage:M.clueAllowance(current,cluesUsed),assessment:assessment(),result:lastResult},event.origin);
  });
  // Optional readiness extension for parents that initialise editors asynchronously.
  // Without an allowlisted parent origin, the parent can use the iframe load event.
  if(window.parent!==window&&allowedParent&&allowedParent!=='blocked')window.parent.postMessage({type:'LEVELUP_CODE_READY',app:'number-garden',version:1},allowedParent);
})();
