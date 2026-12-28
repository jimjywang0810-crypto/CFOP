(function(){
 const dialog=document.createElement('dialog');
 dialog.className='demo-dialog';
 dialog.innerHTML='<div class="demo-shell"><div class="demo-head"><div><div class="eyebrow">ALGORITHM DEMO</div><h2 id="demoTitle">示範動畫</h2></div><button class="demo-close outline" type="button" aria-label="關閉動畫">✕</button></div><div class="demo-stage cube-view"><canvas tabindex="0" aria-label="示範方塊，可拖曳旋轉"></canvas><button class="cube-reset" type="button">重設視角</button></div><div class="demo-formula formula" id="demoFormula"></div><div class="demo-moves" aria-label="逐步轉法"></div><div class="demo-progress"><input type="range" min="0" max="1" value="0" aria-label="播放進度"><span class="demo-count"></span></div><div class="demo-controls"><button class="outline demo-start" type="button">↺</button><button class="outline demo-prev" type="button" aria-label="上一步">◀</button><button class="primary demo-play" type="button">▶ 播放</button><button class="outline demo-next" type="button" aria-label="下一步">▶</button><select class="demo-speed" aria-label="播放速度"><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></div><p class="muted">拖曳方塊可旋轉視角。點選轉法可跳至該步之前。</p></div>';
 document.body.appendChild(dialog);
 const $=s=>dialog.querySelector(s);
 let viewer=null,moves=[],pos=0,playing=false,raf=0,last=0;
 const duration=420;
 function pause(){playing=false;cancelAnimationFrame(raf);last=0;$('.demo-play').textContent='▶ 播放'}
 function paint(){
  if(!viewer)return;
  const index=Math.min(moves.length,Math.floor(pos+1e-8)),fraction=index<moves.length?Math.max(0,pos-index):0;
  viewer.position(moves,index,moves[index],fraction);
  $('.demo-progress input').value=pos;
  $('.demo-count').textContent=index+' / '+moves.length;
  dialog.querySelectorAll('.demo-move').forEach((b,i)=>{b.classList.toggle('done',i<index);b.classList.toggle('current',i===index)});
  $('.demo-prev').disabled=pos<=0;$('.demo-next').disabled=pos>=moves.length;
 }
 function tick(now){
  if(!playing)return;
  if(last)pos+=Math.min(100,now-last)*Number($('.demo-speed').value)/duration;
  last=now;
  if(pos>=moves.length){pos=moves.length;paint();pause();return}
  paint();raf=requestAnimationFrame(tick);
 }
 function play(){if(playing){pause();return}if(pos>=moves.length)pos=0;playing=true;last=0;$('.demo-play').textContent='Ⅱ 暫停';raf=requestAnimationFrame(tick)}
 function seek(n){pause();pos=Math.max(0,Math.min(moves.length,n));paint()}
 function open(index,alt,setup){
  pause();
  const item=typeof index==='object'?index:CFOP_CASES[index];if(!item)return;
  const original=alt&&item.alternative?item.alternative:item.notation;
  const notation=setup?window.inverseCubeMoves(original):original;
  moves=window.parseCubeMoves(notation);pos=0;
  const old=$('canvas'),canvas=old.cloneNode(false);old.replaceWith(canvas);
  $('#demoTitle').textContent=item.label+(alt?' · 替代公式':'')+(setup?' · 從已解狀態':'')+' 示範';
  $('#demoFormula').textContent=notation;
  $('.demo-moves').replaceChildren(...moves.map((m,i)=>{
   const b=document.createElement('button');b.type='button';b.className='demo-move';b.textContent=m;b.onclick=()=>seek(i);return b;
  }));
  $('.demo-progress input').max=moves.length;$('.demo-progress input').step='.01';
  dialog.showModal();
  viewer=window.createCubeDemoViewer(canvas,{kind:setup?'SCRAMBLE':item.kind,notation,faceColors:item.faceColors,startSolved:!!setup});
  paint();play();
 }
 window.openCustomCubeDemo=function(notation,faceColors){open({label:'自訂解法',kind:'CUSTOM',notation,faceColors},false,false)};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-demo]');if(b)open(+b.dataset.demo,!!b.dataset.alt,!!b.dataset.setup)});
 $('.demo-close').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{pause();viewer=null});
 $('.demo-play').onclick=play;
 $('.demo-start').onclick=()=>seek(0);
 $('.demo-prev').onclick=()=>seek(Math.ceil(pos)-1);
 $('.demo-next').onclick=()=>seek(Math.floor(pos)+1);
 $('.demo-progress input').oninput=e=>seek(Number(e.target.value));
})();
