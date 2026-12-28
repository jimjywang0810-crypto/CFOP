const $=id=>document.getElementById(id);
const pages={timer:'計時練習',stages:'CFOP 階段',alg:'公式庫',history:'練習紀錄',solver:'自訂解方'};
function navigate(p){document.querySelectorAll('.page').forEach(e=>e.classList.toggle('hidden',e.id!==p));document.querySelectorAll('.nav').forEach(e=>e.classList.toggle('active',e.dataset.page===p));$('heading').textContent=pages[p];}
document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>navigate(b.dataset.page));$('all').onclick=()=>navigate('history');
let scramble='', solves=[];try{solves=JSON.parse(localStorage.getItem('turnlab-solves')||'[]')}catch{}
function save(){localStorage.setItem('turnlab-solves',JSON.stringify(solves))}
const faces=['U','R','F','D','L','B'], axis={U:1,D:1,R:0,L:0,F:2,B:2}, sign={U:1,D:-1,R:1,L:-1,F:1,B:-1};
function makeScramble(){let a=[],last=-1;for(let i=0;i<20;i++){let f;do{f=faces[Math.floor(Math.random()*6)]}while(axis[f]===last);last=axis[f];a.push(f+['',"'",'2'][Math.floor(Math.random()*3)])}scramble=a.join(' ');$('scramble').textContent=scramble;drawCube()}
function initial(){let s=[];for(const f of faces)for(let r=0;r<3;r++)for(let c=0;c<3;c++){let u=c-1,v=1-r,p=({U:[u,1,-v],D:[u,-1,v],F:[u,v,1],B:[-u,v,-1],R:[1,v,-u],L:[-1,v,u]})[f],n=[0,0,0];n[axis[f]]=sign[f];s.push({p,n,f})}return s}
function rotate(v,a){let [x,y,z]=v;return a===0?[x,-z,y]:a===1?[z,y,-x]:[-y,x,z]}
function drawCube(){window.updateScrambleCube(scramble)}
let running=false,held=false,started=0,frame=0,lastIndex=-1,downAt=0;
function fmt(n){return (n/1000).toFixed(2)}
function tick(){if(!running)return;$('time').textContent=fmt(performance.now()-started);frame=requestAnimationFrame(tick)}
function start(){running=true;started=performance.now();$('pad').classList.add('running');$('pad').classList.remove('armed');$('status').textContent='TIMING';$('hint').textContent='按空白鍵或點擊停止';$('touch').textContent='停止計時';$('new').disabled=true;tick()}
function stop(){if(!running)return;let ms=Math.round(performance.now()-started);running=false;cancelAnimationFrame(frame);$('time').textContent=fmt(ms);$('pad').classList.remove('running','armed');$('status').textContent='SOLVE SAVED';$('hint').textContent='按住空白鍵準備下一次';$('touch').textContent='開始計時';$('new').disabled=false;solves.push({ms,scramble,date:new Date().toISOString(),penalty:0});lastIndex=solves.length-1;save();makeScramble();render()}
function press(){if(held)return;held=true;if(running){stop();return}downAt=performance.now();$('pad').classList.add('armed');$('status').textContent='RELEASE TO START'}
function release(){if(!held)return;held=false;if(!running&&$('pad').classList.contains('armed')){if(performance.now()-downAt>=250)start();else{$('pad').classList.remove('armed');$('status').textContent='READY TO TRAIN'}}}
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&& !$('timer').classList.contains('hidden')&&!['INPUT','SELECT','BUTTON'].includes(document.activeElement.tagName)){e.preventDefault();press()}});
document.addEventListener('keyup',e=>{if(e.code==='Space'&&held){e.preventDefault();release()}});
$('pad').addEventListener('pointerdown',e=>{e.preventDefault();$('pad').setPointerCapture(e.pointerId);press()});$('pad').addEventListener('pointerup',release);$('pad').addEventListener('pointercancel',()=>{held=false;$('pad').classList.remove('armed')});
$('touch').onclick=()=>running?stop():start();$('new').onclick=()=>{makeScramble();$('status').textContent='READY TO TRAIN'};
function value(s){return s.penalty==='DNF'?Infinity:s.ms+(s.penalty===2?2000:0)}
function display(s){return s.penalty==='DNF'?'DNF':fmt(value(s))+(s.penalty===2?'+':'')}
function average(n){if(solves.length<n)return '—';let a=solves.slice(-n).map(value).sort((x,y)=>x-y);a=a.slice(1,-1);return a.some(x=>!Number.isFinite(x))?'DNF':fmt(a.reduce((x,y)=>x+y,0)/a.length)}
function rows(arr){return arr.length?arr.map(({s,i})=>'<div class="row"><span>#'+(i+1)+'</span><b>'+display(s)+'</b><span class="scr">'+s.scramble+'</span><span>'+new Date(s.date).toLocaleDateString('zh-TW')+'</span></div>').join(''):'<div class="empty">尚無紀錄，完成一次計時後會顯示在這裡。</div>'}
function render(){let vals=solves.map(value).filter(Number.isFinite);$('best').textContent=vals.length?fmt(Math.min(...vals)):'—';$('ao5').textContent=average(5);$('ao12').textContent=average(12);$('count').textContent=solves.length;let a=solves.map((s,i)=>({s,i})).reverse();$('recent').innerHTML=rows(a.slice(0,5));$('historyList').innerHTML=rows(a);$('dnf').disabled=$('penalty').disabled=lastIndex<0||running}
$('dnf').onclick=()=>{if(lastIndex>=0){solves[lastIndex].penalty=solves[lastIndex].penalty==='DNF'?0:'DNF';save();render()}};
$('penalty').onclick=()=>{if(lastIndex>=0){solves[lastIndex].penalty=solves[lastIndex].penalty===2?0:2;save();render()}};
$('clear').onclick=()=>{if(confirm('確定清除所有練習紀錄？此動作無法復原。')){solves=[];lastIndex=-1;save();render()}};
const stages=[
['Cross','底層十字','先選定底面，在 15 秒觀察時間內規劃四個邊塊的路徑。','練習時先慢轉，觀察每個邊塊與側面中心的配色，嘗試在底面完成十字。'],
['F2L','前兩層','將一個角塊與對應邊塊配對，再一起放入槽位。','先找角塊，再找對應邊塊。練習減少轉體，並在放入當前組合時尋找下一組。'],
['OLL','頂層定向','讓頂層所有貼紙朝上，完成頂面顏色。','先辨識頂面圖案，再練習公式。可以從兩步 OLL 開始。'],
['PLL','頂層置換','交換頂層塊的位置，完成整顆方塊。','觀察側面圖案，辨識置換類型並調整頂層方向。先從 Ua、Ub、T、J 等常見公式開始。']];
function selectStage(i){$('stageList').innerHTML=stages.map((s,j)=>'<button class="stage '+(i===j?'selected':'')+'" data-i="'+j+'"><span>STEP 0'+(j+1)+'</span><b>'+s[0]+'</b><span>'+s[1]+'</span></button>').join('');$('stageList').querySelectorAll('button').forEach(b=>b.onclick=()=>selectStage(+b.dataset.i));let s=stages[i];$('stageDetail').innerHTML='<div class="eyebrow">TRAINING FOCUS</div><h2>'+s[0]+' · '+s[1]+'</h2><p>'+s[2]+'</p><h3>練習重點</h3><p>'+s[3]+'</p><button class="primary" id="goTimer">前往計時練習</button>';$('goTimer').onclick=()=>navigate('timer')}

const groupNames={'easy inserts':'簡易插入','disconnected pairs':'分離配對','connected pairs':'連接配對','corner in slot':'角塊在槽內','edge in slot':'邊塊在槽內','pair in slot':'配對在槽內','Cross Solved':'十字完成','Edges Only':'僅邊塊','Corners Only':'僅角塊'};
function escapeHtml(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function setupBlock(notation,index,alt){
 const setup=window.inverseCubeMoves(notation);
 return '<div class="setup-block"><div class="formula-label">從已解方塊轉到此狀態</div><div class="formula setup-formula">'+escapeHtml(setup)+'</div><div class="setup-actions"><button class="outline" type="button" data-copy-setup="'+escapeHtml(setup)+'">複製公式</button><button class="outline" type="button" data-demo="'+index+'" data-setup="1"'+(alt?' data-alt="1"':'')+'>▶ 打亂示範</button></div></div>';
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-copy-setup]');if(!b)return;
 const text=b.dataset.copySetup;
 try{
  if(!navigator.clipboard)throw new Error('Clipboard unavailable');
  await navigator.clipboard.writeText(text);
  b.textContent='已複製';
 }catch{
  const field=document.createElement('textarea');field.value=text;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();
  let ok=false;try{ok=document.execCommand('copy')}catch{}field.remove();
  b.textContent=ok?'已複製':'請選取公式複製';
 }
 setTimeout(()=>{b.textContent='複製公式'},1800);
});
function renderAlgs(){
 const cat=$('category').value,q=$('search').value.trim().toLowerCase();
 const list=CFOP_CASES.filter(c=>(cat==='all'||c.kind===cat)&&[c.label,c.name,c.notation,c.group,groupNames[c.group]||''].join(' ').toLowerCase().includes(q));
 $('caseCount').textContent='顯示 '+list.length+' / '+CFOP_CASES.length+' 組';
 $('algList').innerHTML=list.length?list.map(c=>{
  const index=CFOP_CASES.indexOf(c);
  return '<article class="alg-item"><div class="eyebrow">'+escapeHtml(c.label)+'</div><div class="case-image cube-view"><canvas tabindex="0" data-case="'+index+'" aria-label="'+escapeHtml(c.label)+' 立體方塊，拖曳或使用方向鍵旋轉"></canvas><button class="cube-reset" type="button">重設視角</button></div><h2>'+escapeHtml(c.name||c.label)+'</h2><div class="muted">'+escapeHtml(groupNames[c.group]||c.group)+'</div><div class="formula-label">解法公式</div><div class="formula">'+escapeHtml(c.notation)+'</div><button class="demo-open" type="button" data-demo="'+index+'">▶ 示範動畫</button>'+setupBlock(c.notation,index,false)+(c.alternative?'<details><summary>替代公式</summary><div class="formula">'+escapeHtml(c.alternative)+'</div><button class="demo-open secondary-demo" type="button" data-demo="'+index+'" data-alt="1">▶ 替代公式動畫</button>'+setupBlock(c.alternative,index,true)+'</details>':'')+'</article>';
 }).join(''):'<div class="empty">找不到符合的公式。</div>';
 window.mountCubeViewers();
}
$('category').onchange=renderAlgs;$('search').oninput=renderAlgs;
makeScramble();render();selectStage(0);renderAlgs();
