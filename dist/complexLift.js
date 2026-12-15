'use strict';
// The input plane stays fixed. Tilt the camera and grow a height proportional
// to |f(z)|. Hue continues to encode the argument, even during the transition.
function liftReady(){return S.mod==='complex'&&S.lift>0&&!drawingOverlay()}
function liftCameraHome(){Object.assign(S,{liftYaw:.58,liftTilt:.96,liftZoom:1,liftX:0,liftY:0})}
function liftDefaults(){
 if(S.lift==null)S.lift=0;
 if(!finite(S.liftYaw))liftCameraHome()
}
function liftPanel(){
 return slider('lift',L('立体展开','Lift'),0,100,1,'%',false)+
  '<p class="small">'+L('按住中键上拖升起，下拖放平。高度表示模，颜色表示辐角。','Drag the middle button up to lift or down to flatten. Height shows modulus, hue shows argument.')+'</p>'
}
actions.complexLift=()=>{
 stopMotion();saveUndo();closeMotionTag();S.lift=S.lift>0?0:100;
 updateRanges();requestDraw();persist()
};
function liftToolbar(){
 const on=liftReady(),pick=S.tool==='pick',pan=S.tool==='liftPan';
 return toolbar((on?tool('tool:rotate','rotate-3d','旋转',!pan&&!pick)+tool('tool:liftPan','hand','平移',pan):
   tool('tool:pan','hand','移动',!pick))+tool('tool:pick','point','取点',pick)+rule+
   tool('complexLift',on?'cubeTop':'box',on?L('回到平面','2D plane'):L('模高曲面','3D modulus'),on,
    L('中键向上拖动升起曲面，向下拖动放平','Middle-drag up to lift, down to flatten')))
}
function sampleModulus(){
 const work=!!(anim||rangeFinger!=null&&document.activeElement?.dataset.range!=='lift'||pinch);
 const n=work?56:extra.exporting?188:W<570?96:136;
 const key=[W,H,n,S.view.x,S.view.y,S.view.z,S.rings,compiled.modelSig].join('|');
 if(cache.liftModel?.key===key)return cache.liftModel;
 // Always include the centre of an unshifted domain, in particular z=0.
 const nx=2*Math.max(12,Math.round(n/2*Math.min(1,W/H))),ny=2*Math.max(12,Math.round(n/2*Math.min(1,H/W)));
 const samples=[],heights=[],slots=[],faces=[];
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const x=S.view.x+(i/nx-.5)*W/G.u,y=S.view.y+(j/ny-.5)*H/G.u;
  const w=compiled.z(x,y),m=w?.abs();
  if(!finite(m)||!finite(w.re)||!finite(w.im))continue;
  const p=[x,y,m];p.col=i;p.row=j;p.modulus=m;
  p.rgb=domainColor(w,S.rings,true);
  slots[j*(nx+1)+i]=p;samples.push(p);heights.push(m)
 }
 heights.sort((a,b)=>a-b);
 // A pole can dwarf all neighbouring values. Cut the mesh at a labelled
 // height in that case instead of flattening the peaks into plateaux.
 const hi=heights.at(-1)||0,p94=heights[Math.floor(.94*heights.length)]||hi;
 const ceiling=hi>p94*4?Math.min(hi,nice(p94*2)):hi||1;
 const rise=.72*Math.min(W,H)/G.u;
 for(const p of samples)p[2]=rise*Math.min(8,p.modulus/ceiling);
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  const k=j*(nx+1)+i,pts=[slots[k],slots[k+1],slots[k+nx+2],slots[k+nx+1]];
  if(pts.every(Boolean)&&pts.some(p=>p.modulus<=ceiling))faces.push({pts})
 }
 return cache.liftModel={key,samples,faces,min:0,max:rise,ceiling,clipped:hi>ceiling,missing:(nx+1)*(ny+1)-samples.length}
}
// Orthographic projection. The inverse uses frontmost depth, so clicking a
// fold selects the visible input rather than a point on the plane behind it.
function liftProjection(model){
 const f=S.lift/100,yaw=S.liftYaw*f,tilt=S.liftTilt*f;
 const cs=Math.cos(yaw),sn=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt);
 const diameter=Math.hypot(W,H),rise=model.max*G.u;
 const fit=Math.min((W-Math.min(178,W*.275))/diameter,
    (H-Math.min(164,H*.32))/(diameter*Math.cos(S.liftTilt)+rise*Math.sin(S.liftTilt)));
 const unit=G.u*((1-f)+f*fit*S.liftZoom);
 const cx=W/2+f*S.liftX,cy=H/2+st*f*model.max*unit/2+f*(S.liftY+8);
 function project(x,y,h=0){
  const dx=x-S.view.x,dy=y-S.view.y,a=cs*dx-sn*dy,b=sn*dx+cs*dy,z=f*h;
  return [cx+unit*a,cy-unit*(ct*b+st*z),ct*z-st*b]
 }
 function unproject(px,py,depth){
  const a=(px-cx)/unit,b=ct*(cy-py)/unit-st*depth;
  return {x:S.view.x+cs*a+sn*b,y:S.view.y+cs*b-sn*a}
 }
 return {unit,cx,cy,yaw,tilt,cs,sn,st,ct,f,project,unproject}
}
function liftAt(p){
 if(!p||!liftReady())return null;
 const {raster,projection}=cache.liftScene||{};if(!raster)return null;
 const {width,height,sx,sy,depth}=raster;
 const u=Math.floor(p.px*sx),v=Math.floor(p.py*sy);
 if(u<0||u>=width||v<0||v>=height)return null;
 const d=depth[v*width+u];if(!finite(d))return null;
 return projection.unproject((u+.5)/sx,(v+.5)/sy,d)
}
function liftBase(model,proj){
 const {project,unit,sn,cs,f}=proj,{left,right,top,bottom}=G;
 const edgeX=sn>=0?left:right,edgeY=cs>=0?bottom:top;
 const corners=[[left,bottom],[right,bottom],[right,top],[left,top]].map(([x,y])=>project(x,y));
 g.save();g.globalAlpha=Math.min(1,f*3);
 g.beginPath();for(const p of corners)g.lineTo(p[0],p[1]);g.closePath();
 g.fillStyle='#f7faff';g.fill();g.strokeStyle='#ccd6e6';g.lineWidth=1;g.stroke();
 function segment(a,b,color,w){path(a[0],a[1],b[0],b[1],color,w)}
 const step=nice((W<540?52:60)/unit);
 const font=(W<540?'11':'12')+'px "Segoe UI",Arial,sans-serif';
 function baseGrid(low,high,alongX){
  const spacing=prefs.minor&&prefs.grid?step/4:step;
  const start=Math.ceil(low/spacing),end=Math.floor(high/spacing);
  if(!finite(start+end)||end-start>360||!Number.isSafeInteger(start)||!Number.isSafeInteger(end))return;
  for(let i=start;i<=end;i++){
   const v=i*spacing,axis=i===0&&prefs.axis;
   if(!prefs.grid&&!axis)continue;
   const major=!prefs.minor||i%4===0;
   const a=alongX?project(v,bottom):project(left,v),b=alongX?project(v,top):project(right,v);
   segment(a,b,axis?'#869bb8':major?'#d1deec':'#e7eef7',axis?1.6:1);
   if(!major||!prefs.axis||!prefs.grid||W<490)continue;
   const [x,y]=alongX?project(v,edgeY):project(edgeX,v);
   const text=pretty(v,Math.max(2,1-Math.floor(Math.log10(step))));
   if(isFree(x-17,y+5,34,20)){print(text,x,y+15,'#71839d',font,'center');occupied.push([x-17,y+5,x+17,y+25])}
  }
 }
 baseGrid(left,right,true);baseGrid(bottom,top,false);
 if(prefs.axis){
  const [x0,y0]=corners.reduce((a,b)=>a[0]<b[0]?a:b),cap=model.max*unit*proj.st*f;
  if(cap>32){
   path(x0,y0,x0,y0-cap,'#899db7',1.3);
   for(const t of [0,.5,1]){
    const y=y0-cap*t;path(x0-4,y,x0+4,y,'#899db7',1);
    if(!t||W<470&&t!==1||cap<76&&t!==1)continue;
    print(pretty(t*model.ceiling,W<440?1:3),x0-7,y,'#566d8c',font,'right')
   }
   print('|w|',x0,y0-cap-13,'#3e5778','600 13px "Segoe UI"','center')
  }
  for(const [name,where] of [['Re z',project((left+right)/2,edgeY)],['Im z',project(edgeX,(bottom+top)/2)]]){
   const [x,y]=where;print(name,x,y+(W<490?16:33),'#3b5276','600 13px "Segoe UI"','center')
  }
 }
 g.restore()
}
function paintModulus(){
 cache.colorKey=null;
 const model=sampleModulus(),projection=liftProjection(model),{unit,project,f,yaw,tilt}=projection;
 liftBase(model,projection);
 if(!model.faces.length){
  cache.liftScene=cache.liftRead=null;
  print(L('当前范围内没有可绘制的曲面','No surface in this window'),W/2,H/2,'#475877','15px "Segoe UI"','center');return
 }
 for(const p of model.samples)p.screen=project(p[0],p[1],p[2]);
 const raster=drawSmoothSurface(model,unit,{pitch:PI/2-tilt,yaw,mesh:false,rings:S.rings,
   active:drag?.key==='liftDrag'||extra.wheeling||pinch,key:[projection.cx,projection.cy,f].join(',')});
 cache.liftScene={model,projection,raster};
 cache.liftRead=liftAt(hover);
 const a=S.re,b=S.im,out=compiled.z(a,b),m=out?.abs();
 if(a>=G.left&&a<=G.right&&b>=G.bottom&&b<=G.top){
  const floor=project(a,b),valid=finite(m)&&m<=model.ceiling;
  const [x,y]=valid?project(a,b,model.max*m/model.ceiling):floor;
  if(valid){
   path(floor[0],floor[1],x,y,'#ffffffc9',3,[4,4]);path(floor[0],floor[1],x,y,'#253656',1.2,[4,4]);
   circ(floor[0],floor[1],3,'white','#253656',1.4)
  }
  handles.push({key:'z',px:x,py:y,x:a,y:b});
  if(hover&&handleAt(hover.px,hover.py))cache.liftRead={x:a,y:b};circ(x,y,11,'#25365635');
  circ(x,y,7,valid?'#253656':'white',valid?'white':'#253656',2.5);
  if(prefs.labels)chip(x,y,'z = '+complexText(new Complex(a,b),2),'#253656','ne',true)
 }
 if(cache.liftRead&&S.tool==='pick'&&!drag&&!handleAt(hover.px,hover.py))circ(hover.px,hover.py,4,'#ffffffcc','#24334e',1.5);
 setCursor(S.tool==='pick'?'crosshair':S.tool==='liftPan'?'grab':'move')
}
function liftDetails(m){
 const model=cache.liftModel;
 if(!model?.faces.length)return result(L('请检查函数的定义域。','Check the domain of the function.'),true);
 const clip=model.clipped?L('曲面截至 |w| = ','Surface clipped at |w| = ')+pretty(model.ceiling,4)+
  L('。读数仍按原函数计算。','. Readings use the original function.'):'';
 const note=!finite(m)?L('此点无定义，空心点标出输入位置。','Undefined here. The hollow marker shows the input.'):
  m>model.ceiling?L('该点超出显示高度，空心点标出输入位置。','Above the display limit. The hollow marker shows the input.'):
  S.re<G.left||S.re>G.right||S.im<G.bottom||S.im>G.top?L('输入点在当前范围外。','Input lies outside the current domain.'):'';
 return (note?result(note,true):'')+'<p class="small">'+clip+L('拖动旋转，按住 Shift 拖动平移。点曲面读取对应的 z。','Drag to rotate, Shift-drag to pan. Tap the surface to read z.')+'</p>'
}
function liftDown(p){
 if(p.middle)return {key:'liftDrag',lift:S.lift};
 if(liftReady()){
  if(p.shift||S.tool==='liftPan')return {key:'liftPan',camera:true};
  if(handleAt(p.px,p.py)||S.tool==='pick')return {key:'z'};
  return {key:'liftRotate',camera:true}
 }
 if(handleAt(p.px,p.py)||S.tool==='pick')return {key:'z'}
}
function rotateLift(dx,dy){
 S.liftYaw=(S.liftYaw+dx)%TAU;S.liftTilt=clamp(S.liftTilt+dy,.12,1.43)
}
function liftDrag(d,p){
 const dx=p.px-d.prev.px,dy=p.py-d.prev.py;
 if(d.key==='liftDrag'){
  const span=clamp(H*.38,110,230);
  S.lift=clamp(Math.round(d.lift+(d.start.py-p.py)*100/span),0,100);updateRanges()
 }else if(d.key==='liftRotate')rotateLift(.008*dx,.007*dy);
 else if(d.key==='liftPan'){S.liftX+=dx;S.liftY+=dy}
 else{const pos=liftReady()?liftAt(p):p;if(pos)chooseComplex(pos)}
}
function liftClick(p){
 if(liftReady()&&handleAt(p.px,p.py))return;
 const pos=liftReady()?liftAt(p):p;
 if(!pos||p.middle||p.shift&&liftReady())return;
 saveUndo();chooseComplex(pos);if(S.tool!=='pick'&&!S.exam)modelFocus('raw');flashMath('select',p)
}
