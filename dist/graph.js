'use strict';
let W=0,H=0,dpr=1,G,occupied=[],handles=[];
function size(){
  let stage=$('stage');
  W=stage.clientWidth;H=stage.clientHeight;dpr=Math.min(2.5,Math.max(1,devicePixelRatio));
  if(!W||!H)return;
  if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){
    canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);clearFloat()
  }
  requestDraw()
}
function nice(step){
  let exp=10**Math.floor(Math.log10(step));
  return [1,2,5,10].find(v=>v*exp>=step)*exp
}
function viewport(width=14,minHeight=9,offsetY=0){
  const {x,y,z}=S.view;
  let u=Math.min(W/width,H/minHeight)*z;
  if(W<620)u=Math.min(W/(width*.79),H/minHeight)*z;
  const cx=W/2-x*u,cy=H/2+(y+offsetY)*u;
  G={cx,cy,u,x:t=>cx+t*u,y:t=>cy-t*u,X:p=>(p-cx)/u,Y:p=>(cy-p)/u,left:-cx/u,right:(W-cx)/u,bottom:(cy-H)/u,top:cy/u};
  occupied=[];handles=[];
  const toolbarW=$('tools').offsetWidth;
  if(toolbarW)occupied.push([W/2-toolbarW/2-4,0,W/2+toolbarW/2+4,76]);
  occupied.push([W-74,0,W,mobile()?127:71],[W-70,H-212,W,H],[0,H-52,170,H]);
  return G
}
function path(x1,y1,x2,y2,color='#75859b',width=1,dash=[]){
  if(!finite(x1+y1+x2+y2))return;
  g.beginPath();g.strokeStyle=color;g.lineWidth=width;g.setLineDash(dash);g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.setLineDash([])
}
function poly(points,color,width=2,fill=null,dash=[]){
  if(!points.length)return;
  g.beginPath();let pen=false;for(const p of points){
    if(!p||!finite(p[0]+p[1])){pen=false;continue}
    if(!pen){g.moveTo(...p);pen=true}else g.lineTo(...p)
  }
  if(fill){g.fillStyle=fill;g.fill()}
  if(color){g.lineWidth=width;g.strokeStyle=color;g.setLineDash(dash);g.stroke();g.setLineDash([])}
}
function print(txt,x,y,color='#33445f',font='14px "Segoe UI","Microsoft YaHei",sans-serif',align='left',baseline='middle'){
  g.fillStyle=color;g.font=font;g.textAlign=align;g.textBaseline=baseline;g.fillText(tr(txt),x,y)
}
function circ(x,y,r,fill,stroke,lw=2){
  if(!finite(x+y+r))return;g.beginPath();g.arc(x,y,r,0,TAU);
  if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.lineWidth=lw;g.strokeStyle=stroke;g.stroke()}
}
function rounded(x,y,w,h,r,fill,border){
  g.beginPath();g.roundRect(x,y,w,h,r);
  if(fill){g.fillStyle=fill;g.fill()}if(border){g.lineWidth=1;g.strokeStyle=border;g.stroke()}
}
function grid(dark=false,xName='x',yName='y'){
  const {cx,cy,u,x,y,left,right,bottom,top}=G;
  let compact=W<560||H<430;
  const step=nice((compact?30:49)/u);
  const thin=step/(step/10**Math.floor(Math.log10(step))===2?4:5);
  const lineColor=dark?'#ffffffae':'#525e73',textColor=dark?'#fff':'#536177';
  const font=(compact?'12':'14')+'px "Segoe UI", Arial, sans-serif';
  function drawSet(t,color,lw){
    g.beginPath();g.strokeStyle=color;g.lineWidth=lw;
    for(let i=Math.floor(left/t);i<=Math.ceil(right/t);i++){const p=Math.round(x(i*t)*dpr)/dpr+.5/dpr;g.moveTo(p,0);g.lineTo(p,H)}
    for(let i=Math.floor(bottom/t);i<=Math.ceil(top/t);i++){const q=Math.round(y(i*t)*dpr)/dpr+.5/dpr;g.moveTo(0,q);g.lineTo(W,q)}
    g.stroke()
  }
  if(prefs.grid){
    if(prefs.minor&&!dark&&thin*u>8)drawSet(thin,'#eff2f7',.78);
    drawSet(step,dark?'#ffffff3d':'#dce3ee',1);
  }
  if(!prefs.axis)return;
  if(dark){g.shadowColor='#172339bb';g.shadowBlur=3}
  path(0,cy,W-5,cy,lineColor,1.32);path(cx,H,cx,5,lineColor,1.32);
  if(cy>0&&cy<H){
    poly([[W-13,cy-4],[W-3,cy],[W-13,cy+4],[W-11,cy]],null,0,lineColor);
    print(xName,W-16,cy-18,textColor,'italic 19px Georgia,serif','center');
  }
  if(cx>0&&cx<W){
    poly([[cx-4,13],[cx,3],[cx+4,13],[cx,11]],null,0,lineColor);
    const box=$('tools'),under=box.offsetWidth>0&&abs(cx-W/2)<box.offsetWidth/2+20;
    print(yName,cx+17,under?box.offsetTop+box.offsetHeight+17:19,textColor,'italic 19px Georgia,serif','center');
  }
  let lx=clamp(cx-11,36,W-7),ly=clamp(cy+19,11,H-12);
  for(let i=Math.ceil(left/step);i<=Math.floor(right/step);i++){
    const p=x(i*step),t=pretty(i*step,Math.max(3,-Math.floor(Math.log10(step))+1));
    if(!i||p>W-17||p<12||t.length*7>u*step&&i%2)continue;
    if(cy>0&&cy<H)path(p,cy,p,cy+4,lineColor,1.05);
    print(t,p,ly,textColor,font,'center')
  }
  for(let i=Math.ceil(bottom/step);i<=Math.floor(top/step);i++){
    const q=y(i*step);if(!i||q<17||q>H-12||$('tools').offsetWidth&&abs(cx-W/2)<$('tools').offsetWidth/2+10&&q<$('tools').offsetTop+$('tools').offsetHeight+11)continue;
    if(cx>0&&cx<W)path(cx-4,q,cx,q,lineColor,1.05);
    print(pretty(i*step,Math.max(3,-Math.floor(Math.log10(step))+1)),lx,q,textColor,font,'right')
  }
  if(cx>4&&cx<W&&cy>0&&cy<H)print('0',cx-10,cy+17,textColor,font,'right');
  g.shadowBlur=0
}
function isFree(x,y,w,h){
  return x>4&&y>4&&x+w<W-4&&y+h<H-4&&!occupied.some(([a,b,c,d])=>x<c&&x+w>a&&y<d&&y+h>b)
}
function chip(px,py,txt,color='#1f2c43',loc='ne',bold=false){
  if(!finite(px+py)||px<0||py<0||px>W||py>H)return;
  const small=W<600, font=(bold?'600 ':'500 ')+(small?12:14)+'px "Segoe UI","Microsoft YaHei",Arial,sans-serif';
  g.font=font;let w=Math.ceil(g.measureText(tr(txt)).width)+(small?14:21),h=small?25:31;
  let opts={ne:[12,-h-13],nw:[-w-12,-h-13],se:[12,13],sw:[-w-12,13],n:[-w/2,-h-18],s:[-w/2,18],e:[18,-h/2],w:[-w-18,-h/2],farW:[-w-34,-h/2-5],farE:[34,-h/2+5]};
  const positions=[];
  if(loc==='above'||loc==='below'){
    // Keep coordinates close to the point, then stagger crowded rows.
    const center=clamp(-w/2,7-px,W-7-px-w);
    for(let row=0;row<5;row++){
      const gap=14+row*(h+8),up=-h-gap,down=gap+(abs(py-G.cy)<5?14:0);
      for(const y of loc==='above'?[up,down]:[down,up]){
        positions.push([center,y,true]);
        // Allow a point at the right edge to label beside the zoom controls.
        if(px+center+w>W-74)positions.push([W-78-w-px,y,true]);
        if(row)positions.push([-w-10,y,true],[10,y,true])
      }
    }
  }else positions.push(loc==='middle'?[-w/2,-h/2]:opts[loc]||opts.ne);
  positions.push(...Object.values(opts));
  for(let offset of positions){
    const l=Math.round(px+offset[0]),t=Math.round(py+offset[1]);
    if(!isFree(l,t,w,h))continue;
    if(offset[2]){
      const x=clamp(px,l+7,l+w-7),y=t>py?t:t+h,d=Math.hypot(x-px,y-py);
      path(px+8*(x-px)/d,py+8*(y-py)/d,x,y,'#63758e99',1.05)
    }
    if(offset===opts.farW||offset===opts.farE)path(px,py,offset===opts.farE?l:l+w,t+h/2,'#63758e99',1.05);
    occupied.push([l-3,t-3,l+w+3,t+h+3]);g.shadowColor='#192e4c1d';g.shadowBlur=8;g.shadowOffsetY=2;
    rounded(l+.5,t+.5,w,h,7,'#fffffff7');g.shadowBlur=0;g.shadowOffsetY=0;
    rounded(l+.5,t+.5,w,h,7,null,'#dce3ed');print(txt,l+w/2,t+h/2+.5,color,font,'center');return true
  }
}
function graphDot(x,y,color=colors[0],name='',loc,filled=false){
  let px=G.x(x),py=G.y(y);
  if(!finite(px+py))return;
  circ(px,py,filled?8:9,color+'22');circ(px,py,filled?5.8:5.2,filled?color:'white',filled?'white':color,filled?2:2.6);
  if(name&&prefs.labels)chip(px,py,name,'#23324b',loc);
}
function grabDot(x,y,color,name,key,loc='ne'){
  const px=G.x(x),py=G.y(y);if(!finite(px+py))return;
  handles.push({px,py,key,x,y});circ(px,py,12,color+'26');circ(px,py,7,color,'white',2.2);
  if(name)chip(px,py,name,color,loc,true)
}
function handleAt(px,py){return handles.find(h=>Math.hypot(px-h.px,py-h.py)<(mobile()?21:14))}
const coordText=(x,y,d=2)=>'('+pretty(x,d)+', '+pretty(y,d)+')';
function segment(x1,y1,x2,y2,c,w,d){path(G.x(x1),G.y(y1),G.x(x2),G.y(y2),c,w,d)}
function straight(k,b,color=colors[1],width=2.5,dash=[]){
  if(!finite(k))segment(b,G.bottom,b,G.top,color,width,dash);
  else if(abs(k)<1.2)segment(G.left,k*G.left+b,G.right,k*G.right+b,color,width,dash);
  else segment((G.bottom-b)/k,G.bottom,(G.top-b)/k,G.top,color,width,dash)
}
function graphCurve(f,color,lw=3,dash=[],start=G.left,end=G.right){
  if(!f.edges||start>=end)return traceCurve(f,color,lw,dash,start,end);
  const cuts=f.edges(start,end);
  for(const part of curveParts(f,start,end,cuts))traceCurve(part.fn,color,lw,dash,part.a,part.b);
  graphEnds(cuts,color)
}
function traceCurve(f,color,lw=3,dash=[],start=G.left,end=G.right){
  if(start>end)return;
  let stride=drag||anim?1.35:.85;
  let n=Math.min(5500,Math.ceil((end-start)*G.u/stride));if(n<1)return;
  g.beginPath();g.lineWidth=lw;g.strokeStyle=color;g.setLineDash(dash);
  let prev=NaN;
  // Refine the last valid point at a real-domain boundary, e.g. the two branches of a parabola.
  const step=(end-start)/n;
  function boundary(inX,outX){
    let a=inX,b=outX;
    for(let i=0;i<22;i++){let mid=(a+b)/2;if(finite(G.y(f(mid))))a=mid;else b=mid}
    return [G.x(a),clamp(G.y(f(a)),-5*H,6*H)]
  }
  for(let i=0;i<=n;i++){
    let x=start+(end-start)*i/n,v=f(x),q=G.y(v),p=G.x(x);
    if(!finite(q)){
      if(finite(prev))g.lineTo(...boundary(start+(end-start)*(i-1)/n,x));
      prev=NaN;continue
    }
    let join=finite(prev);
    if(i&&!join){g.moveTo(...boundary(x,x-step));join=true}
    if(join&&abs(q-prev)>Math.max(16,H*.06)){
      const mid=G.y(f(x-(end-start)/n*.5));
      if(!finite(mid)||abs(mid-(q+prev)/2)>Math.max(4,abs(q-prev)*.28))join=false;
    }
    const pos=clamp(q,-H*5,H*6);
    if(!join)g.moveTo(p,pos);else g.lineTo(p,pos);
    prev=q;
  }
  g.stroke();g.setLineDash([])
}
function curveName(f,color,name,idx=0){
  if(!prefs.labels)return;
  const font='italic '+(W<600?17:21)+'px Georgia,"Times New Roman",serif';g.font=font;let w=g.measureText(tr(name)).width;
  for(let frac of (idx%2?[.83,.76,.69,.29,.17,.91,.47,.37]:[.86,.79,.68,.34,.21,.12,.47,.94])){
    let x=G.X(frac*W),v=f(x),y=G.y(v),p=G.x(x);
    if(!finite(y)||abs(y-G.cy)<29||y<82||y>H-43||W<480&&p>W-62&&y<157)continue;
    let up=idx%2||v>0;
    let q=y+(up?-24:25);
    if(!isFree(p-w/2-4,q-11,w+8,22))continue;
    if(abs(G.y(f(G.X(p-w/2)))-q)<10||abs(G.y(f(G.X(p+w/2)))-q)<10)continue;
    occupied.push([p-w/2-4,q-11,p+w/2+4,q+11]);
    g.textAlign='center';g.textBaseline='middle';g.strokeStyle='white';g.lineWidth=5;g.strokeText(name,p,q);
    print(name,p,q,color,font,'center');break
  }
}
function probe(x,y,color=colors[0],label){
  let px=G.x(x),py=G.y(y);
  if(!finite(px+py))return;
  path(G.cx,py,px,py,'#7b8aa9',1.2,[4,5]);path(px,G.cy,px,py,'#7b8aa9',1.2,[4,5]);
  graphDot(x,y,color,label||coordText(x,y,3),'ne',true)
}
function fitView(mult,px=W/2,py=H/2){
  if(drawingOverlay())return zoomAnswer(mult,px,py);
  if(liftReady()){S.liftZoom=clamp(S.liftZoom*mult,.2,8);requestDraw();return}
  if(S.mod==='space'){S.scale=clamp(S.scale*mult,.12,12);requestDraw();return}
  if(!G||!['plot','calc','geo','complex'].includes(S.mod))return;
  const z=clamp(S.view.z*mult,.003,4000),f=1-S.view.z/z;
  S.view.x+=(px-W/2)/G.u*f;S.view.y-=(py-H/2)/G.u*f;S.view.z=z;
  clearFloat();requestDraw()
}
function resetView(){
  delete extra.geoTap;delete extra.gbPin;closeMenu();closeMotionTag();clearSnap();
  if(inLH()&&S.lh==='custom'){lhCustomHome();clearFloat();hover=null;requestDraw();persist();return}
  if(gbEnabled()&&S.board.lesson){gbLessonView();hover=null;requestDraw();persist();return}
  if(gbEnabled()&&(S.boardOrigin||gbCaseNode())){
   S.view=S.boardOrigin?{...S.boardOrigin.view}:gbFocalView();clearFloat();hover=null;requestDraw();persist();return}
  if(drawingOverlay()){S.figureView={x:0,y:0,z:1};requestDraw();persist();return}
  const init=S.card!=null&&formulaCards[S.card]?formulaCardState(S.card):currentQuestion()?.setup||examples[S.mod][S.index].data;
  if(S.mod==='complex')liftCameraHome();
  S.view={x:0,y:0,z:1,...init.view};if(S.mod==='space')Object.assign(S,{yaw:init.yaw??.78,pitch:init.pitch??.53,scale:init.scale??1,offX:0,offY:0,spin:false});
  clearFloat();hover=null;requestDraw();persist()
}
function pointer(ev){
  const r=canvas.getBoundingClientRect(),px=ev.clientX-r.left,py=ev.clientY-r.top;
  return {px,py,x:G?.X(px),y:G?.Y(py),shift:ev.shiftKey||ev.button===2,middle:ev.button===1,alt:ev.altKey,touch:ev.pointerType==='touch'}
}
