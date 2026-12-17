'use strict';
function rulerTool(){
 return tool('rulers','ruler',L('标尺','Rulers'),rulerAxes.some(rulerActive),
   L('水平标尺、竖直标尺和交点坐标','Horizontal and vertical rulers with intersection coordinates'))
}
function syncRulerMenu(){
 const box=$('rulerMenu');if(!box)return;
 // The toolbar is rebuilt when its button lights up. Keep the popover
 // anchored to the replacement button so the next click still closes it.
 popup.anchor=$('tools').querySelector('[data-act="rulers"]');
 const r=S.rulers||rulerDefaults();
 box.querySelector('[data-act="rulerReset"]').disabled=!rulerAxes.some(rulerActive);
 for(const input of box.querySelectorAll('[data-ruler-switch]'))input.checked=r[input.dataset.rulerSwitch];
 for(const axis of rulerAxes){
   const el=$('ruler-'+axis);
   el.disabled=!rulerActive(axis);
   if(el!==document.activeElement)el.value=fmt(r[axis],7)
 }
}
actions.rulers=(_,__,el)=>{
 const toggle=(key,label)=>'<input type="checkbox" data-ruler-switch="'+key+'" aria-label="'+label+'">';
 const rows=rulerAxes.map(a=>{
   const {flag,label,color}=rulerInfo[a],title=L(...label);
   return '<div class="ruler-row" style="--ink-ruler:'+color+'"><label><i class="ruler-'+a+'"></i>'+title+toggle(flag,title)+'</label>'+
    '<span>'+a+' =</span><input id="ruler-'+a+'" aria-label="'+title+' '+a+'" data-num="rulers.'+a+'" autocomplete="off" spellcheck="false"></div>'
 }).join('');
 const coords=L('交点坐标','Intersection coordinates');
 menu(el,'<div id="rulerMenu">'+rows+'<hr><label class="check">'+coords+toggle('labels',coords)+'</label>'+
   '<p>'+L('拖动虚线或数值标签。按住 Alt 可暂时取消吸附。','Drag a dashed line or its value. Hold Alt to bypass snapping.')+'</p>'+
   '<div class="row">'+button('rulerReset','locate',L('标尺归位','Reposition'),'light','',15)+button('rulerClose','check',L('完成','Done'),'outline','',15)+'</div></div>');
 const box=$('rulerMenu');if(!box)return;
 stepInputs(box);syncRulerMenu();
 box.onchange=e=>{
   const key=e.target.dataset.rulerSwitch;
   if(!key)return;
   const patch={[key]:e.target.checked},axis=rulerAxes.find(a=>rulerInfo[a].flag===key);
   if(axis&&patch[key]&&S.rulers&&!rulerInView(axis,S.rulers[axis]))patch[axis]=rulerDefaults()[axis];
   rulerChange(patch);syncRulerMenu()
 };
 box.onkeydown=e=>{
   if(e.key!=='Escape')return;
   e.preventDefault();e.stopPropagation();
   if(e.target.dataset.num)e.target.value=fmt(get(e.target.dataset.num),7);
   actions.rulerClose()
 };
 if(el.matches(':focus-visible'))box.querySelector('[data-ruler-switch]').focus({preventScroll:true})
};
actions.rulerReset=()=>{
 const {x,y}=rulerDefaults();
 if(rulerAxes.some(rulerActive))rulerChange({x,y});
 syncRulerMenu()
};
actions.rulerClose=()=>{
 const anchor=popup.anchor;closeMenu();anchor?.focus({preventScroll:true})
};

function rulerHit(p){
 if(!p||!S.rulers||inInset(p))return;
 const pad=p.touch?5:1;
 for(const b of cache.rulerGrips||[]){
   if(rulerActive(b.axis)&&p.px>=b.x-pad&&p.px<=b.x+b.w+pad&&p.py>=b.y-pad&&p.py<=b.y+b.h+pad)return b.axis
 }
 // Never intercept a graph handle or either click of a construction.
 if(handleAt(p.px,p.py)||!['pan','adjust'].includes(S.tool))return;
 let picked,dist=p.touch?13:7;
 for(const a of rulerAxes){
   if(!rulerActive(a)||!rulerInView(a,S.rulers[a]))continue;
   const d=abs(p[a]-S.rulers[a])*G.u;
   if(d<dist){picked=a;dist=d}
 }
 return picked
}
function rulerGrip(axis,value,active,points){
 const vertical=axis==='x',pos=G[axis](value),color=rulerInfo[axis].color;
 const font='600 '+(W<520?12:14)+'px "Segoe UI",Arial,sans-serif';
 const text=axis+' = '+pretty(value,W<520?4:5);
 g.font=font;
 const h=mobile()?30:29,w=Math.ceil(g.measureText(text).width)+37;
 const x=clamp(pos-w/2,7,W-w-7),y=clamp(pos-h/2,7,H-h-7);
 const spots=vertical?[[x,H-h-12],[x,H-h-62],[x,82],[x,124],[x,H*.56]]:
    [[12,y],[12,y-42],[12,y+42],[W-w-12,y],[W-w-77,y],[W*.19,y],[W*.55,y],[W-w-12,y-42],[W-w-12,y+42]];
 const free=([x,y])=>isFree(x,y,w,h)&&!handles.some(p=>p.px>x-15&&p.px<x+w+15&&p.py>y-15&&p.py<y+h+15);
 const clear=([x,y])=>!points.some(p=>G.x(p.x)>x-14&&G.x(p.x)<x+w+14&&G.y(p.y)>y-14&&G.y(p.y)<y+h+14);
 const [l,t]=spots.find(v=>free(v)&&clear(v))||spots.find(free)||spots[0];
 if(!vertical&&t!==y)path(l+14,pos,l+14,t+h/2,color,1.4);
 cache.rulerGrips.push({axis,x:l,y:t,w,h});
 occupied.push([l-3,t-3,l+w+3,t+h+3]);
 rounded(l,t,w,h,8,active?color:'white',color);
 const ink=active?'white':color;
 const a=l+14,b=t+h/2;
 for(const sign of [-1,1]){
   const tip=sign*6,base=sign*2.5;
   poly(vertical?[[a+base,b-3],[a+tip,b],[a+base,b+3]]:[[a-3,b+base],[a,b+tip],[a+3,b+base]],ink,1.6)
 }
 print(text,l+27,b+.5,ink,font)
}
function rulerResults(row,labels){
 const {axis,value,points,view,overlap}=row,{color,label}=rulerInfo[axis];
 const n=points.length,unit=L(' 个交点',n===1?' point':' points');
 const count=!view?L('视野外','Off screen'):overlap.length&&!n?L('重合','Overlap'):n+unit;
 const head='<div class="between"><b style="color:'+color+'">'+L(...label)+'　'+axis+' = '+pretty(value,6)+'</b>'+
  '<span>'+count+'</span></div>';
 let body='';
 if(overlap.length)body+='<small>'+esc(overlap.join(', '))+L(' 与标尺重合',overlap.length===1?' overlaps the ruler':' overlap the ruler')+'</small>';
 if(labels)for(const {name,x,open} of row.gaps.slice(0,4)){
   const gap=open.length?L('空心点 ','Open point ')+open.map(y=>coordText(x,y,5)).join(' '):L('此处无定义','Undefined here');
   body+='<small>'+esc(name)+' · '+gap+'</small>'
 }
 if(labels&&points.length)body+='<div class="ruler-points">'+points.slice(0,60).map(p=>
   '<div><b style="color:'+p.color+'">'+esc(p.names.join(' / '))+'</b> '+pointReading(p,5)+'</div>').join('')+
   (points.length>60?'<small>'+L('仅列前 60 个交点','Showing the first 60 points')+'</small>':'')+'</div>';
 return '<div class="ruler-results">'+head+body+'</div>'
}
// Paint the long guides before labels and handles. A dashed stroke drawn
// last can cut through an existing coordinate or an endpoint symbol.
function drawRulerGuides(){
 for(const axis of rulerAxes){
   if(!rulerActive(axis)||!rulerInView(axis,S.rulers[axis]))continue;
   straight(axis==='x'?Infinity:0,S.rulers[axis],rulerInfo[axis].color,drag?.ruler===axis?2.4:1.85,[8,5])
 }
}
function rulerView(){
 syncRulerMenu();
 cache.rulerGrips=[];
 if(!rulerAxes.some(rulerActive))return '';
 const rows=rulerReadings(),labels=S.rulers.labels;
 const seen=[],points=rows.flatMap(r=>r.points),open=[];
 for(const row of rows)for(const gap of row.gaps)for(const y of gap.open){
   const q={x:gap.x,y,color:gap.color};
   if(!open.some(p=>locDist(p,q)*G.u<.5))open.push(q)
 }
 points.push(...open);
 if(rows.length===2)points.push(S.rulers);
 for(const p of points){
   const x=G.x(p.x),y=G.y(p.y);
   occupied.push([x-9,y-9,x+9,y+9])
 }
 for(const row of rows){
   if(!row.view)continue;
   const {axis,value}=row,active=drag?.ruler===axis;
   rulerGrip(axis,value,active,points)
 }
 // A ruler must not paint over an excluded endpoint or make a defined
 // value look like a hole. Keep the two symbols distinct at a jump.
 for(const [i,p] of open.entries()){
   const x=G.x(p.x),y=G.y(p.y);
   circ(x,y,5.1,'white',p.color,2.15);
   if(labels&&prefs.labels&&i<10)chip(x,y,'○ '+coordText(p.x,p.y,4),p.color,'nw')
 }
 const tick=W>=500&&checkmarkReady()&&S.tool!=='adjust'&&!S.hideFeatures&&S.p.a>0;
 for(const {points,axis} of rows){
   for(const [i,p] of points.entries()){
     if(seen.some(q=>locDist(p,q)*G.u<.5))continue;
     seen.push(p);
     const named=!isLocus()&&!S.hideFeatures&&cache.features.length<=6&&W>=510&&cache.features.some(q=>locDist(p,q)*G.u<.5);
     if(named)continue;
     if(tick&&abs(abs(p.x)-Math.sqrt(S.p.a))*G.u<.5&&abs(p.y-2*p.x)*G.u<.5)continue;
     const text=labels&&i<20?pointCanvas(p,4):'';
     graphDot(p.x,p.y,p.color,text,axis==='x'?(i%2?'nw':'ne'):(i%2?'ne':'sw'),true)
   }
 }
 let read=rows.map(row=>rulerResults(row,labels)).join('');
 if(labels&&rows.length===2&&rows.every(r=>r.view)){
   const {x,y}=S.rulers;
   const text=coordText(x,y,5);
   if(!rows.some(r=>r.gaps.length)&&!seen.some(p=>locDist(p,{x,y})*G.u<16)){
     const px=G.x(x),py=G.y(y);
     if(prefs.labels)chip(px,py,L('两尺 ','Rulers ')+text,'#475569','se')
   }
   read+='<div class="ruler-cross">'+L('两尺交点','Rulers meet at')+'　'+text+'</div>'
 }
 return read
}
