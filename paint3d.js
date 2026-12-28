(function(){
 const faces=['U','R','F','D','L','B'];
 const normals={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]};
 function point(f,r,c){
  const u=c-1,v=1-r;
  return ({U:[u,1,-v],R:[1,v,-u],F:[u,v,1],D:[u,-1,v],L:[-1,v,u],B:[-u,v,-1]})[f];
 }
 window.createPaintCube=function(canvas,getColor,paint){
  const ctx=canvas.getContext('2d');if(!ctx)return {draw(){}};
  let yaw=.65,pitch=.5,drag=null,hits=[];
  function transform(v){
   const [x,y,z]=v,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
   const X=cy*x-sy*z,Z=sy*x+cy*z;
   return [X,cp*y-sp*Z,sp*y+cp*Z];
  }
  function draw(){
   const w=canvas.clientWidth||350,h=canvas.clientHeight||320,dpr=Math.min(window.devicePixelRatio||1,2);
   if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
   const scale=Math.min(w,h)*.19,project=v=>{let p=transform(v);return [w/2+p[0]*scale,h/2-p[1]*scale]};
   function poly(pts,color){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=color;ctx.fill()}
   let polys=[];
   faces.forEach((f,fi)=>{
    const n=normals[f];if(transform(n)[2]<=.001)return;
    const a=n.findIndex(q=>q!==0),u=(a+1)%3,v=(a+2)%3;
    for(let r=0;r<3;r++)for(let c=0;c<3;c++){
     const p=point(f,r,c),center=p.map((q,i)=>q+n[i]*.5);
     const corners=rad=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{let q=[...center];q[u]+=i*rad;q[v]+=j*rad;return project(q)});
     const index=fi*9+r*3+c,color=getColor(index),outer=corners(.502),inner=corners(.425);
     polys.push({index,outer,inner,color:color||'#65778a',depth:transform(center)[2],face:f,center:project(center),label:r===1&&c===1});
    }
   });
   polys.sort((a,b)=>a.depth-b.depth);hits=polys;
   for(const p of polys){
    poly(p.outer,'#18232f');poly(p.inner,p.color);
    if(p.label){ctx.fillStyle='#18232f';ctx.font='bold '+Math.max(12,scale*.43)+'px Segoe UI, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(p.face,p.center[0],p.center[1])}
   }
  }
  function inside(x,y,pts){
   let yes=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){
    const [xi,yi]=pts[i],[xj,yj]=pts[j];
    if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)yes=!yes;
   }return yes;
  }
  canvas.addEventListener('pointerdown',e=>{
   if(drag)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,moved:false};
   canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)drag.moved=true;
   if(drag.moved){yaw-=(e.clientX-drag.lastX)*.012;pitch+=(e.clientY-drag.lastY)*.012;canvas.classList.add('dragging');draw()}
   drag.lastX=e.clientX;drag.lastY=e.clientY;
  });
  canvas.addEventListener('pointerup',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(!drag.moved){
    const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
    const hit=[...hits].reverse().find(p=>inside(x,y,p.outer));if(hit)paint(hit.index);
   }
   drag=null;canvas.classList.remove('dragging');draw();
  });
  function end(){drag=null;canvas.classList.remove('dragging')}
  canvas.addEventListener('pointercancel',end);canvas.addEventListener('lostpointercapture',end);
  canvas.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();
   yaw+=e.key==='ArrowLeft'?.2:e.key==='ArrowRight'?-.2:0;
   pitch+=e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0;draw();
  });
  const reset=document.getElementById('resetPaintView');if(reset)reset.onclick=()=>{yaw=.65;pitch=.5;draw()};
  if('ResizeObserver' in window)new ResizeObserver(draw).observe(canvas);else window.addEventListener('resize',draw);
  draw();return {draw};
 };
})();
