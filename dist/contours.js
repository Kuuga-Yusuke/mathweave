'use strict';
// Contour intersections are computed in world coordinates. Camera changes only reproject them.
const hasContourStyle=()=>S.mod==='space'&&['surface','param'].includes(S.type);
const contourMode=()=>hasContourStyle()?(S.surfaceStyle||'color'):'color';
function surfaceChoices(){
  const mode=contourMode(),style=[
    ['color','颜色','Colour','用颜色表示高度','Height by colour'],
    ['lines','纯等高线','Contours','只画相同高度的连线','Only lines of equal height'],
    ['both','颜色＋等高线','Both','在彩色曲面上叠加等高线','Draw contours on the coloured surface']
  ];
  let html='<div class="contour-choices"><div class="between"><b>'+L('图像样式','Surface style')+'</b>'+
    (mode==='color'?'':button('view:top','cubeTop',L('俯视','Top view'),'tiny',L('从上方看等高线','Look straight down'),15))+'</div>'+
    '<div class="contour-tabs" role="group" aria-label="'+L('图像样式','Surface style')+'">'+style.map(([k,zh,en,tip,hint])=>
      '<button class="contour-'+k+'" aria-pressed="'+(k===mode)+'" data-act="surfaceStyle:'+k+'" title="'+L(tip,hint)+'">'+
      '<svg width="25" height="19" viewBox="0 0 32 24" fill="none" aria-hidden="true">'+
      (k==='lines'?'':'<ellipse cx="16" cy="12" rx="15" ry="11" fill="#3f4eba"/><ellipse cx="16" cy="12" rx="11" ry="8" fill="#159eaf"/><ellipse cx="16" cy="12" rx="6" ry="4.5" fill="#f6d887"/>')+
      (k==='color'?'':'<g stroke="'+(k==='both'?'#fff':'currentColor')+'" stroke-width="1.6"><ellipse cx="16" cy="12" rx="15" ry="11"/><ellipse cx="16" cy="12" rx="11" ry="8"/><ellipse cx="16" cy="12" rx="6" ry="4.5"/></g>')+
      '</svg><span>'+L(zh,en)+'</span></button>').join('')+'</div>';
  if(mode!=='color'){
    html+='<div class="between level-adjust"><span>'+L('等高线密度','Line density')+'</span>'+seg('density',{low:L('疏','Low'),normal:L('中','Mid'),high:L('密','High')},S.density||'normal')+'</div>';
    html+='<div class="small" id="levelNote"></div>'
  }
  return html+'</div>'
}
actions.surfaceStyle=mode=>{
 if(!hasContourStyle()||!['color','lines','both'].includes(mode)||mode===contourMode())return;
 stopMotion();saveUndo();S.surfaceStyle=mode;render()
};
// Bilinear marching squares. Resolve alternating signs with an asymptotic decider.
// If the plane goes exactly through a saddle, both branches meet there.
function heightSegments(pts,z){
 const d=pts.map(p=>p[2]-z),hits=[];
 // A contour can coincide exactly with a sampled edge. At a grid-aligned
 // saddle (for example z = xy) keep the two arms instead of cutting a corner.
 if(d.some(v=>v===0)){
  if(d.every(v=>v===0))return [];
  const along=[];
  for(let i=0;i<4;i++){
   const j=(i+1)%4,k=(i+2)%4,l=(i+3)%4;
   if(d[i]!==0||d[j]!==0)continue;
   along.push([pts[i],pts[j]]);
   if(d[k]*d[l]<0){
     const ratio=d[l]/(d[l]-d[k]),a=interp3(pts[i],pts[j],ratio),b=interp3(pts[l],pts[k],ratio);
     a[2]=b[2]=z;along.push([a,b])
   }
  }
  if(along.length)return along
 }
 for(let i=0;i<4;i++){
  const j=(i+1)%4;
  if((d[i]>=0)===(d[j]>=0))continue;
  let p=interp3(pts[i],pts[j],d[i]/(d[i]-d[j]));p[2]=z;hits.push(p)
 }
 if(hits.length===2)return hits[0][0]===hits[1][0]&&hits[0][1]===hits[1][1]?[]:[hits];
 if(hits.length!==4)return [];
 const det=d[0]*d[2]-d[1]*d[3],tol=16*Number.EPSILON*(abs(d[0]*d[2])+abs(d[1]*d[3]));
 if(abs(det)<=tol){
  const s=d[0]-d[1]+d[2]-d[3],u=(d[0]-d[3])/s,v=(d[0]-d[1])/s;
  const center=interp3(interp3(pts[0],pts[1],u),interp3(pts[3],pts[2],u),v);center[2]=z;
  return hits.map(p=>[p,center])
 }
 return det>0?[[hits[0],hits[1]],[hits[2],hits[3]]]:[[hits[0],hits[3]],[hits[1],hits[2]]]
}
function heightLevels(min,max,density){
 if(!finite(min+max)||max-min<=Number.EPSILON*Math.max(1,abs(min),abs(max))*10)return [];
 const target=({low:5,normal:10,high:18})[density]||10;
 const rough=(max-min)/(target+1),unit=10**Math.floor(Math.log10(rough));
 const step=unit*[1,1.25,1.5,2,2.5,3,4,5,6,7.5,8,10].reduce((a,b)=>abs(b-rough/unit)<abs(a-rough/unit)?b:a,1);
 const vals=[];
 for(let k=Math.floor(min/step)+1;k*step<max-step*1e-7&&vals.length<28;k++){
  if(k*step>min+step*1e-7)vals.push(Number((k*step).toPrecision(14)));
  if(k+1===k)break
 }
 return vals
}
function contourData(model,mode,density){
 if(mode==='color'||model.invalid)return null;
 if(model.contours?.density===density)return model.contours;
 const levels=heightLevels(model.min,model.max,density),bands=levels.map(z=>({z,edges:[]}));
 if(!levels.length){
  // The level set of a constant function is the entire domain. Delineate
  // its boundary in line mode and label its single height.
  const ids=new Map(model.samples.map((p,i)=>[p,i])),perimeter=new Map();
  for(const f of model.faces){
    f.sections=null;if(f.style!=='surface')continue;
    for(let j=0;j<4;j++){
      const a=f.pts[j],b=f.pts[(j+1)%4],ia=ids.get(a),ib=ids.get(b),id=ia>ib?ib+':'+ia:ia+':'+ib;
      if(perimeter.has(id))perimeter.delete(id);else perimeter.set(id,{a,b,i:0,z:model.min})
    }
  }
  model.contours={density,levels,bands:[{z:model.min,edges:[...perimeter.values()]}],constant:true};
  return model.contours
 }
 for(const f of model.faces){
  f.sections=null;
  if(f.style!=='surface')continue;
  const zs=f.pts.map(p=>p[2]),low=Math.min(...zs),high=Math.max(...zs);
  for(let i=0;i<levels.length;i++){
   const z=levels[i];if(z<low||z>high)continue;
   for(const [a,b] of heightSegments(f.pts,z)){
    const edge={a,b,i,z};
    (f.sections??=[]).push(edge);bands[i].edges.push(edge)
   }
  }
 }
 model.contours={density,levels,bands};
 return model.contours
}
// The white stroke stays the same at every height, including z=0. Selection
// changes weight only. Fine outlines keep white visible on the sunlit ridges.
function levelInk(z,model,mode){return mode==='lines'?'#29559b':'#ffffff'}
function strokeContours(data,project,mode,raster){
 const normal=new Path2D(),highlight=new Path2D();
 let selected=false;
 for(const band of data.bands){
  const active=band.z===extra.pickedHeight,path=active?highlight:normal;
  if(active)selected=true;
  for(const e of band.edges){
   const a=project(e.a),b=project(e.b);
   e.xy=[a,b];e.visible=false;
   if(data.constant&&mode==='both')continue;
   if(Math.max(a[0],b[0])< -5||Math.min(a[0],b[0])>W+5||Math.max(a[1],b[1])< -5||Math.min(a[1],b[1])>H+5)continue;
   const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];
   const length=Math.hypot(dx,dy);
   if(length<.00001)continue;
   const count=raster?clamp(Math.ceil(length/2.8),1,100):1;
   let pen=false;
   for(let j=0;j<count;j++){
    const t=(j+.5)/count;
    if(raster&&!visibleOnSurface(raster,a[0]+dx*t,a[1]+dy*t,a[2]+dz*t)){pen=false;continue}
    if(!pen)path.moveTo(a[0]+dx*j/count,a[1]+dy*j/count);
    path.lineTo(a[0]+dx*(j+1)/count,a[1]+dy*(j+1)/count);pen=true;e.visible=true
   }
  }
 }
 g.save();g.lineJoin='round';g.lineCap='round';g.setLineDash([]);
 const base=mode==='lines'?1.8:1.55;
 function draw(path,on){
  if(mode==='both'){
   g.lineWidth=base+(on?4.6:1.65);g.strokeStyle=on?'#11205296':'#1220514d';g.stroke(path)
  }else if(on){g.lineWidth=base+6;g.strokeStyle='#407bd833';g.stroke(path)}
  g.lineWidth=base+(on?1.85:0);g.strokeStyle=levelInk(0,null,mode);g.stroke(path)
 }
 draw(normal,false);if(selected)draw(highlight,true);g.restore()
}
function labelLevels(data,mode,model){
 if(!data||!prefs.labels||S.spin||drag?.camera||data.constant&&mode==='both')return;
 const bands=data.bands.filter(t=>t.edges.length);
 const step=Math.max(1,Math.ceil(bands.length/(W<550?4:7)));
 const font='600 '+(W<500?11:12)+'px "Segoe UI",sans-serif';
 g.save();g.font=font;
 // One small inline height per sampled level. Prefer the visible topmost run at each side.
 for(let j=0;j<bands.length;j+=step){
  const band=bands[j],label=pretty(band.z,6),w=Math.ceil(g.measureText(label).width)+9,h=17;
  const angle=j/step*2.39996,dx=Math.cos(angle),dy=Math.sin(angle);
  let best=null,score=-Infinity;
  for(const e of band.edges){
    if(!e.visible)continue;
    const [a,b]=e.xy;const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;
    if(!isFree(x-w/2-6,y-h/2-6,w+12,h+12))continue;
    // On a shaded surface, only label a contour if the line is actually on top.
    const rank=(x-W/2)*dx+(y-H/2)*dy+(a[2]+b[2])*.15;
    if(rank>score){score=rank;best=[x,y]}
  }
  if(!best)continue;
  const [x,y]=best;
  if(mode==='both'&&!levelIsVisible(x,y,model,band.z))continue;
  occupied.push([x-w/2-15,y-h/2-9,x+w/2+15,y+h/2+9]);
  rounded(x-w/2,y-h/2,w,h,5,mode==='lines'?'#fffffffa':'#132950e8',mode==='lines'?'#d9e6fb':'#ffffffa6');
  print(label,x,y+.5,mode==='lines'?'#154578':'#ffffff',font,'center')
 }
 g.restore()
}
function levelIsVisible(x,y,model,z){
 // A point hidden by a nearer projected cell should not receive a floating label.
 for(let i=model.faces.length-1;i>=0;i--){
  const f=model.faces[i];
  let inside=false;
  for(let j=0;j<4;j++){
    const a=f.q[j],b=f.q[(j+1)%4];
    if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside
  }
  if(inside)return f.sections?.some(s=>s.z===z)
 }
 return false
}
function levelCaption(data,model){
 const el=$('levelNote');if(!el)return;
 const zs=data?.levels||[];
 let text='';
 if(!model.invalid){
  if(!zs.length)text=L('当前曲面各点等高，整片都位于 z = ','Constant surface at z = ')+pretty(model.min,6);
  else if(zs.length===1)text=L('等高线 ','Contour ')+'z = '+pretty(zs[0],7);
  else text=L('高度间隔 ','Level spacing ')+pretty(zs[1]-zs[0],7)+'　'+L('共 '+zs.length+' 层',''+zs.length+' levels')
 }
 if(finite(extra.pickedHeight))text+=L('　选中 z = ','　Selected z = ')+pretty(extra.pickedHeight,7);
 if(el.textContent!==text)el.textContent=text
}

function pickHeight(p,data,mode,model){
 const radius=p.touch||mobile()?11:7,candidates=[];
 for(const band of data.bands)for(const e of band.edges){
  if(!e.xy||!e.visible)continue;
  const [a,b]=e.xy,dx=b[0]-a[0],dy=b[1]-a[1],length=dx*dx+dy*dy;
  if(!length)continue;
  const t=clamp(((p.px-a[0])*dx+(p.py-a[1])*dy)/length,0,1);
  const x=a[0]+dx*t,y=a[1]+dy*t,d=Math.hypot(p.px-x,p.py-y);
  if(d<radius)candidates.push({x,y,t,d,e,depth:a[2]+(b[2]-a[2])*t})
 }
 candidates.sort((a,b)=>abs(a.d-b.d)>.04?a.d-b.d:b.depth-a.depth);
 for(const {x,y,t,e} of candidates.slice(0,28)){
  if(mode==='both'&&!levelIsVisible(x,y,model,e.z))continue;
  const v=interp3(e.a,e.b,t);v[2]=e.z;return v
 }
 return null
}
