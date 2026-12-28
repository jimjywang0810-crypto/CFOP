(function(){
 const $=id=>document.getElementById(id);
 const faces=['U','R','F','D','L','B'];
 const colors={
  U:{name:'黃',hex:'#f5d43c'},R:{name:'紅',hex:'#e74b42'},F:{name:'綠',hex:'#29b765'},
  D:{name:'白',hex:'#f1f1e8'},L:{name:'橙',hex:'#f28b32'},B:{name:'藍',hex:'#3583dc'}
 };
 const faceNames={U:'上 U',R:'右 R',F:'前 F',D:'下 D',L:'左 L',B:'後 B'};
 const defaultColor={U:'U',D:'D',R:'F',L:'B',F:'R',B:'L'};
 let cells=Array(54).fill(null),selected='U',undo=[],worker=null,workerUrl=null,working=false,solution='',paintViewer=null,solutionColors=null;
 function initial(){let a=Array(54).fill(null);faces.forEach((f,i)=>a[i*9+4]=defaultColor[f]);return a}
 cells=initial();
 function remember(){undo.push([...cells]);if(undo.length>100)undo.shift()}
 function changed(){
  solution='';$('solveResult').classList.add('hidden');$('solveStatus').textContent='';
  if(working)cancel('方塊狀態已變更，已取消求解。');
  refresh();
 }
 const palette=$('palette'),net=$('cubeNet');
 for(const f of faces){
  const b=document.createElement('button');b.type='button';b.dataset.color=f;b.className='paint-color';
  b.innerHTML='<span class="color-chip" style="background:'+colors[f].hex+'"></span>'+colors[f].name+' <small></small>';
  b.onclick=()=>{selected=f;refreshPalette()};palette.appendChild(b);
 }
 for(const f of faces){
  const face=document.createElement('div');face.className='net-face net-'+f;
  const label=document.createElement('div');label.className='net-label';label.textContent=faceNames[f];face.appendChild(label);
  const grid=document.createElement('div');grid.className='net-grid';
  for(let j=0;j<9;j++){
   const index=faces.indexOf(f)*9+j,b=document.createElement('button');b.type='button';b.className='net-cell';b.dataset.index=index;
   b.onclick=()=>{if(cells[index]===selected)return;remember();cells[index]=selected;changed()};
   b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&e.buttons===1&&cells[index]!==selected){remember();cells[index]=selected;changed()}});
   grid.appendChild(b);
  }
  face.appendChild(grid);net.appendChild(face);
 }
 function counts(){return Object.fromEntries(faces.map(f=>[f,cells.filter(c=>c===f).length]))}
 function refreshPalette(){
  const count=counts();
  palette.querySelectorAll('button').forEach(b=>{
   const f=b.dataset.color;b.classList.toggle('selected',f===selected);b.setAttribute('aria-pressed',String(f===selected));b.querySelector('small').textContent=count[f]+'/9';
  });
 }
 function refresh(){
  net.querySelectorAll('.net-cell').forEach(b=>{
   const i=+b.dataset.index,c=cells[i];b.style.background=c?colors[c].hex:'';
   b.classList.toggle('center-cell',i%9===4);b.classList.toggle('blank-cell',!c);
   b.setAttribute('aria-label',faceNames[faces[Math.floor(i/9)]]+' 第 '+(i%9+1)+' 格，'+(c?colors[c].name:'未填'));
  });
  $('undoPaint').disabled=undo.length===0;refreshPalette();if(paintViewer)paintViewer.draw();
 }
 $('undoPaint').onclick=()=>{if(undo.length){cells=undo.pop();changed()}};
 $('solvedPaint').onclick=()=>{remember();cells=faces.flatMap(f=>Array(9).fill(defaultColor[f]));changed()};
 $('clearPaint').onclick=()=>{remember();cells=initial();changed()};
 function status(t){$('solveStatus').textContent=t}
 function setWorking(v){working=v;$('solveCube').disabled=v;$('cancelSolve').classList.toggle('hidden',!v)}
 function cancel(message){
  if(worker){worker.terminate();worker=null}
  if(workerUrl){URL.revokeObjectURL(workerUrl);workerUrl=null}
  setWorking(false);status(message||'已取消求解。');
 }
 // This function runs in a worker so table generation and search leave the interface responsive.
 function workerHandler(){
  let initialized=false;
  function parity(p){let n=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(p[i]>p[j])n^=1;return n}
  self.onmessage=e=>{
   try{
    const str=e.data,c=Cube.fromString(str);
    if(c.asString()!==str||new Set(c.cp).size!==8||new Set(c.ep).size!==12)throw new Error('角塊或邊塊組合不正確，請核對相鄰面的顏色。');
    if(c.co.reduce((a,b)=>a+b,0)%3!==0)throw new Error('角塊方向不合法，請檢查是否有角塊顏色填反。');
    if(c.eo.reduce((a,b)=>a+b,0)%2!==0)throw new Error('邊塊方向不合法，請檢查是否有邊塊顏色填反。');
    if(parity(c.cp)!==parity(c.ep))throw new Error('角塊與邊塊置換不一致，請核對輸入。');
    if(c.isSolved()){self.postMessage({type:'result',solution:''});return}
    if(!initialized){self.postMessage({type:'status',message:'正在準備求解資料，第一次可能需要幾秒鐘…'});Cube.initSolver();initialized=true}
    self.postMessage({type:'status',message:'正在搜尋解法…'});
    const result=c.solve(24);
    if(typeof result!=='string'||!c.clone().move(result).isSolved())throw new Error('在搜尋範圍內找不到解法，請再次確認輸入。');
    self.postMessage({type:'result',solution:result.trim()});
   }catch(err){self.postMessage({type:'error',message:err.message||'求解失敗。'})}
  };
 }
 function getWorker(){
  if(worker)return worker;
  const source=CUBE_SOLVER_SOURCE+'\n;('+workerHandler.toString()+')();';
  workerUrl=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
  worker=new Worker(workerUrl);
  worker.onmessage=e=>{
   const d=e.data;
   if(d.type==='status'){status(d.message);return}
   setWorking(false);
   if(d.type==='error'){status(d.message);return}
   solution=d.solution;$('solutionMoves').textContent=solution||'已完成，無需轉動。';
   $('solutionCount').textContent='共 '+(solution?solution.split(/\s+/).length:0)+' 步';
   $('demoSolution').disabled=$('copySolution').disabled=!solution;
   $('solveResult').classList.remove('hidden');status('狀態檢查通過。');
  };
  worker.onerror=()=>cancel('無法啟動離線求解器。請使用支援 Web Worker 的現代瀏覽器開啟網站。');
  return worker;
 }
 $('solveCube').onclick=()=>{
  const count=counts();
  if(cells.some(c=>!c)){status('請先填完全部 54 格。');return}
  if(faces.some(f=>count[f]!==9)){status('每種顏色必須各有 9 格，請檢查上方數量。');return}
  const centers=faces.map((f,i)=>cells[i*9+4]);
  if(new Set(centers).size!==6){status('六個中心色必須各不相同。');return}
  solutionColors=Object.fromEntries(centers.map((c,i)=>[faces[i],colors[c].hex]));
  const map=Object.fromEntries(centers.map((c,i)=>[c,faces[i]]));
  const str=cells.map(c=>map[c]).join('');
  $('solveResult').classList.add('hidden');solution='';setWorking(true);status('正在檢查方塊狀態…');
  try{getWorker().postMessage(str)}catch{cancel('無法啟動離線求解器。請使用支援 Web Worker 的瀏覽器。')}
 };
 $('cancelSolve').onclick=()=>cancel();
 $('demoSolution').onclick=()=>{if(solution)window.openCustomCubeDemo(solution,solutionColors)};
 $('copySolution').onclick=async()=>{
  try{await navigator.clipboard.writeText(solution);$('copySolution').textContent='已複製'}
  catch{const t=document.createElement('textarea');t.value=solution;document.body.appendChild(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();$('copySolution').textContent=ok?'已複製':'請選取公式複製'}
  setTimeout(()=>$('copySolution').textContent='複製解法',1800);
 };
 paintViewer=window.createPaintCube($('paintCube'),i=>cells[i]?colors[cells[i]].hex:null,i=>{if(cells[i]!==selected){remember();cells[i]=selected;changed()}});
 refresh();
})();
