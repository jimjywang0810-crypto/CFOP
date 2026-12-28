(function(){
 const normals={U:[0,1,0],D:[0,-1,0],R:[1,0,0],L:[-1,0,0],F:[0,0,1],B:[0,0,-1]};
 const colors={U:'#f5d43c',D:'#f1f1e8',R:'#29b765',L:'#3583dc',F:'#e74b42',B:'#f28b32'};
 function rotate(v,a){const [x,y,z]=v;return a===0?[x,-z,y]:a===1?[z,y,-x]:[-y,x,z]}
 function solved(){
  const out=[];
  for(const [face,n] of Object.entries(normals)){
   const a=n.findIndex(x=>x!==0);
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    const p=[0,0,0];p[a]=n[a];p[(a+1)%3]=i;p[(a+2)%3]=j;
    out.push({p,n:[...n],color:face});
   }
  }
  return out;
 }
 function parse(s){
  const tok=s.match(/[URFDLBMESxyzurfdlb](?:2'?|')?|[()]|[0-9]+/g)||[];let i=0;
  function seq(){
   let out=[];
   while(i<tok.length&&tok[i]!==')'){
    let t=tok[i++];
    if(t==='('){let inner=seq();if(tok[i]===')')i++;let n=/^\d+$/.test(tok[i]||'')?Math.min(20,Number(tok[i++])):1;for(let j=0;j<n;j++)out.push(...inner)}
    else if(!/^\d+$/.test(t))out.push(t);
   }
   return out;
  }
  return seq();
 }
 function specFor(f){return {
   R:[0,[1],-1],L:[0,[-1],1],U:[1,[1],-1],D:[1,[-1],1],F:[2,[1],-1],B:[2,[-1],1],
   M:[0,[0],1],E:[1,[0],1],S:[2,[0],-1],
   x:[0,[-1,0,1],-1],y:[1,[-1,0,1],-1],z:[2,[-1,0,1],-1],
   r:[0,[0,1],-1],l:[0,[-1,0],1],u:[1,[0,1],-1],d:[1,[-1,0],1],f:[2,[0,1],-1],b:[2,[-1,0],1]
  }[f]}
 function move(st,t,inverse){
  const spec=specFor(t[0]);
  if(!spec)return;
  const [a,layers,dir]=spec;let n=t.includes('2')?2:t.includes("'")?-1:1;
  if(inverse)n=-n;
  const steps=((dir*n)%4+4)%4;
  for(const s of st)if(layers.includes(s.p[a]))for(let k=0;k<steps;k++){s.p=rotate(s.p,a);s.n=rotate(s.n,a)}
 }
 function inverse(alg){
  return parse(alg).reverse().map(t=>t.includes('2')?t[0]+'2':t.includes("'")?t[0]:t[0]+"'").join(' ');
 }
 function state(alg){const s=solved();for(const t of parse(alg).reverse())move(s,t,true);return s}
 function init(canvas,entry){
  const ctx=canvas.getContext('2d');if(!ctx)return;
  let stickers=entry.kind==='SCRAMBLE'||entry.startSolved?solved():state(entry.notation);
  if(entry.kind==='SCRAMBLE'&&!entry.startSolved)for(const t of parse(entry.notation))move(stickers,t,false);
  let yaw=0.65,pitch=0.5,drag=null,turn=null;
  function spin(v,a,angle){
   const [x,y,z]=v,c=Math.cos(angle),s=Math.sin(angle);
   return a===0?[x,c*y-s*z,s*y+c*z]:a===1?[c*x+s*z,y,-s*x+c*z]:[c*x-s*y,s*x+c*y,z];
  }
  function during(v,p){return turn&&turn.layers.includes(p[turn.axis])?spin(v,turn.axis,turn.angle):v}

  function transform(v){
   const [x,y,z]=v,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
   const X=cy*x-sy*z,Z=sy*x+cy*z;
   return [X,cp*y-sp*Z,sp*y+cp*Z];
  }
  function draw(){
   const w=canvas.clientWidth||230,h=canvas.clientHeight||190,dpr=Math.min(window.devicePixelRatio||1,2);
   if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
   const scale=Math.min(w,h)*0.19;
   const project=p=>[w/2+p[0]*scale,h/2-p[1]*scale];
   function polygon(points,color){
    ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=color;ctx.fill();
   }
   let visible=[];
   for(const s of stickers){
    const n=transform(during(s.n,s.p));if(n[2]<=0.001)continue;
    const a=s.n.findIndex(q=>q!==0),u=(a+1)%3,v=(a+2)%3;
    const center=s.p.map((q,i)=>q+s.n[i]*0.5);
    function corners(rad){
     return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{
      const p=[...center];p[u]+=i*rad;p[v]+=j*rad;return project(transform(during(p,s.p)));
     });
    }
    let color=(entry.faceColors||colors)[s.color]||colors[s.color];
    const onTop=s.p[1]===1;
    if(entry.kind==='OLL')color=s.color==='U'&&onTop?'#f5d43c':'#737e89';
    if(entry.kind==='PLL'&&!onTop)color='#737e89';
    visible.push({depth:transform(during(center,s.p))[2],outer:corners(.502),inner:corners(.425),color});
   }
   if(turn&&turn.layers.length<3){
    for(const boundary of [-.5,.5]){
     const low=Math.floor(boundary),high=Math.ceil(boundary);
     if(turn.layers.includes(low)===turn.layers.includes(high))continue;
     for(const direction of [-1,1]){
      const a=turn.axis,u=(a+1)%3,v=(a+2)%3,n=[0,0,0];n[a]=direction;
      const moving=turn.layers.includes(direction===1?low:high);
      const conv=q=>moving?spin(q,a,turn.angle):q;
      if(transform(conv(n))[2]<=0)continue;
      const center=[0,0,0];center[a]=boundary;
      const pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{let q=[...center];q[u]=i*1.49;q[v]=j*1.49;return project(transform(conv(q)))});
      visible.push({depth:transform(conv(center))[2],outer:pts,inner:pts,color:'#202a34'});
     }
    }
   }
   visible.sort((a,b)=>a.depth-b.depth);
   for(const p of visible){polygon(p.outer,'#202a34');polygon(p.inner,p.color)}
  }
  canvas.addEventListener('pointerdown',e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);canvas.classList.add('dragging')});
  canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;yaw-=(e.clientX-drag.x)*.012;pitch+=(e.clientY-drag.y)*.012;drag.x=e.clientX;drag.y=e.clientY;draw()});
  function end(){drag=null;canvas.classList.remove('dragging')}
  canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);canvas.addEventListener('lostpointercapture',end);
  canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();yaw+=e.key==='ArrowLeft'?.2:e.key==='ArrowRight'?-.2:0;pitch+=e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0;draw()});
  const reset=canvas.parentElement.querySelector('.cube-reset');
  if(reset)reset.onclick=()=>{yaw=.65;pitch=.5;draw()};
  draw();
  return {
   position(moves,index,token,fraction){
    stickers=entry.startSolved?solved():state(entry.notation);
    for(let i=0;i<index;i++)move(stickers,moves[i],false);
    turn=null;
    if(token&&fraction>0){
     const spec=specFor(token[0]);
     if(spec){let [axis,layers,dir]=spec;let n=token.includes('2')?2:token.includes("'")?-1:1;
      turn={axis,layers,angle:dir*n*Math.PI/2*fraction};}
    }
    draw();
   },
   redraw:draw
  };
 }
 window.createCubeDemoViewer=init;
 window.parseCubeMoves=parse;
 window.inverseCubeMoves=inverse;
 let observer;
 window.updateScrambleCube=function(notation){
  const holder=document.getElementById('scrambleCube');if(!holder)return;
  const old=holder.querySelector('canvas'),canvas=old.cloneNode(false);old.replaceWith(canvas);
  init(canvas,{kind:'SCRAMBLE',notation});
 };
 window.mountCubeViewers=function(){
  if(observer)observer.disconnect();
  const canvases=document.querySelectorAll('canvas[data-case]');
  if('IntersectionObserver' in window){
   observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){init(e.target,CFOP_CASES[+e.target.dataset.case]);observer.unobserve(e.target)}},{rootMargin:'300px'});
   canvases.forEach(c=>observer.observe(c));
  }else canvases.forEach(c=>init(c,CFOP_CASES[+c.dataset.case]));
 };
})();

