'use strict';
const lhMain='#2458df',lhCompare='#d35418';
function lhSampleText(v){
 if(abs(v)===Infinity)return L('超出数值范围','Out of range');
 if(!finite(v))return L('无定义','Undefined');
 if(!v)return '0';
 return String(+v.toPrecision(7)).replace(/-/g,'−')
}
function lhBoundSample(x,at){
  return at.side==='left'?Math.min(at.value,x):at.side==='right'?Math.max(at.value,x):x
}
function lhCustomHome(){
 const at=lhProblem().at;
 const x=finite(at.value)?at.value+(at.side==='both'?0:at.dirs[0]*1.4):at.dirs[0]*3.65;
 S.view={x,y:.55,z:1};
 if(abs(S.lhX-x)<5)lhCustomFollow(true)
}
function lhAtSample(row,x,a){
 const f=x===a?row.f0:row.F(x),g=x===a?row.g0:row.G(x);
 let q=g&&finite(f)&&finite(g)?f/g:NaN;
 if(x!==a&&row.scaled&&(!finite(q)||!q&&f===0)){
  const scaled=row.scaled(x);
  if(!Number.isNaN(scaled))q=scaled
 }
 return {f,g,q}
}
function lhCustomFollow(home=false){
 if(!W||!H)return;
 const model=lhProblem(),x=S.lhX,v=S.view;
 const unit=Math.min(W/(W<620?9.4*.79:9.4),H/5.9),safe=H/2-Math.min(86,H*.25);
 if(!home&&abs(x-v.x)*unit*v.z>W/2-34)v.x=x;
 const {q,f,g}=lhAtSample(model.step(S.lhCount),x,model.at.value);
 const values=S.lhParts?[f,g]:[q];
 if(S.lhCount&&!S.lhParts)values.push(lhAtSample(model.step(S.lhCount-1),x,model.at.value).q);
 const visible=values.filter(t=>finite(t)&&abs(t)<1e7);
 if(!visible.some(t=>abs(t-v.y)*unit*v.z>safe))return;
 if(S.lhParts&&visible.every(t=>abs(t)<1000))visible.push(0);
 const lo=Math.min(...visible),hi=Math.max(...visible);
 if(hi-lo>2000){v.y=visible[0];return}
 v.y=(lo+hi)/2;
 if(hi>lo)v.z=clamp(Math.min(v.z,1.64*safe/((hi-lo)*unit)),.003,4000)
}
function lhCustomPick(p){
 const model=lhProblem(),a=model.at.value;
 let x=lhBoundSample(clamp(p.x,-1e7,1e7),model.at);
 const stop=snapEnabled()&&!p.alt?[a,Math.round(x)].find(v=>lhBoundSample(v,model.at)===v&&abs(x-v)*G.u<=(p.touch?11:6)&&abs(x-v)<.12):undefined;
 if(stop!==undefined){
  x=stop;
  const {q,f}=lhAtSample(model.step(S.lhCount),x,a),value=S.lhParts?f:q;
  setSnap({x,y:finite(value)?value:0,label:x===a?L('趋近点','Target'):L('整数','Integer')},'lhX',p.px,p.py)
 }else clearSnap();
 S.lhX=x;updateRanges();requestDraw()
}
function lhCustomTrail(model,n,row){
 const host=$('bottom');
 if(!$('lhTrail'))host.innerHTML='<div id="lhTrail"></div>';
 const trail=$('lhTrail'),compact=W<610;
 const pieces=[];
 const indices=compact?[n]:n>2?[0,n-1,n]:n?[...Array(n+1).keys()]:[0];
 for(const i of indices){
  const current=i===n,expr=current?row:model.step(i),tag=lhStepName(i);
  const eq=compact||!n?lhEquation(model.at,expr):'\\displaystyle '+expr.tex;
  const content='<span class="lc-trail-tag">'+tag+'</span>'+K(eq);
  pieces.push(current?'<div class="lc-now">'+content+'</div>':
   '<button data-act="lhJump:'+i+'" title="'+L('回到','Return to ')+tag+'">'+content+'</button>')
 }
 let html=pieces.join(I('arrow-right',15));
 if(!compact&&n>2)html=html.replace(I('arrow-right',15),'<span aria-hidden="true">…</span>');
 if(compact&&row.code!=='ready'&&!row.result){
  const tag=row.code==='split'?L('左右不同','Sides differ'):L('查看判断','Check');
  html+='<button class="lc-detail" data-act="lhDetails">'+tag+'</button>'
 }
 if(row.cycle)html+='<span class="lc-repeat">'+I('repeat-2',15)+L('周期 ','Period ')+row.cycle.period+'</span>';
 if(html!==trail._last){
  syncHTML(trail,html);
  const w=trail.clientWidth;
  if(trail.scrollWidth>w)trail.scrollLeft=trail.scrollWidth-w
 }
 const dx=trail.offsetWidth/2;
 occupied.push([W/2-dx-8,H-trail.offsetHeight-30,W/2+dx+8,H])
}
function lhCustomDraw(){
 const model=lhProblem(),n=S.lhCount,at=model.at,a=at.value,x=S.lhX;
 const row=model.step(n),prev=n?model.step(n-1):null,parts=S.lhParts,pan=S.tool==='pan';
 const primary=lhAtSample(row,x,a),old=prev&&lhAtSample(prev,x,a);
 const sample=cache.lh={x,n,row,...primary,previous:old?.q};
 const tools=tool('setCalcPan','hand',L('移动','Pan'),pan)+tool('calcPick','crosshair',L('取点','Sample'),!pan)+rule+
  tool('lhParts','chart-spline',parts?L('看比值','Ratio'):L('分子分母','Parts'),parts,L('切换比值和分子分母图像','Toggle ratio and parts'))+
  tool('lhStep:next','repeat-2',L('再洛一次','One more'))+rule+snapTool();
 setToolbar('<div class="toolbar lh-toolbar lc-tools">'+tools+'</div>');
 if(cache.lhShown!==row||cache.lhStep!==n||cache.lhLanguage!==english){
  lhShowStep(model,row,n);cache.lhShown=row;cache.lhStep=n;cache.lhLanguage=english
 }else lhSyncButtons();
 const first=parts?sample.f:sample.q,second=parts?sample.g:sample.previous;
 const name=parts?L('分子','Numerator'):lhStepName(n),other=parts?L('分母','Denominator'):lhStepName(n-1);
 const reading=v=>(finite(v)&&v!==0?'≈ ':'')+lhSampleText(v);
 const line=(key,c,label,value)=>`<div class="lh-number ${key}" style="--ink:${c}"><span>${label}</span><strong>${reading(value)}</strong></div>`;
 syncHTML($('lhValues'),line('chosen',lhMain,name,first)+
  (parts||prev?line(parts?'':'lc-dashed',lhCompare,other,second):''));
 viewport(9.4,5.9);
 grid();lhCustomTrail(model,n,row);
 const px=G.x(x),onLeft=x<a;
 // Split explicitly at the target. Never draw a vertical stroke across a jump.
 const curves=parts?[row.F,row.G]:[z=>lhAtSample(row,z,a).q,prev&&((z)=>lhAtSample(prev,z,a).q)];
 const drawSide=(fn,col,dash,lw)=>{
  if(!fn)return;
  const left=G.left,right=G.right;
  if(!finite(a)){graphCurve(fn,col,lw,dash,left,right);return}
  if(at.side!=='right'&&a>left)graphCurve(fn,col,lw,dash,left,Math.min(right,a));
  if(at.side!=='left'&&a<right)graphCurve(fn,col,lw,dash,Math.max(left,a),right)
 };
 if(finite(a)){
  const p=G.x(a);
  if(at.side!=='both'){
   g.fillStyle='#687ca50a';
   if(at.side==='right')g.fillRect(0,0,clamp(p,0,W),H);
   else g.fillRect(clamp(p,0,W),0,W,H)
  }
  if(a!==0)straight(Infinity,a,'#7786a6',1.55,[5,5])
 }
 if(!parts&&finite(row.result?.v))straight(0,row.result.v,'#00836d',1.6,[5,6]);
 drawSide(curves[0],lhMain,[],3.25);
 drawSide(curves[1],lhCompare,parts?[]:[7,5],parts?2.9:2.35);
 // Let the chip placement routine see the graph, not just earlier labels.
 if(prefs.labels){
  for(let p=6;p<W;p+=12){
   const t=G.X(p);
   if(lhBoundSample(t,at)!==t)continue;
   for(const fn of curves){
    if(!fn)continue;
    const y=G.y(fn(t));
    if(y>0&&y<H)occupied.push([p-7,y-4,p+7,y+4])
   }
  }
 }
 if(!parts&&finite(a)){
  for(const [r,c] of [[prev,lhCompare],[row,lhMain]]){
   if(!r||finite(lhAtSample(r,a,a).q))continue;
   const gaps=new Set(r.info.map(z=>z.q?.v).filter(finite));
   for(const y of gaps){
    graphDot(a,y,c);
    const current=lhAtSample(row,a,a).q;
    if(r===prev&&finite(current)&&abs(current-y)*G.u<6)circ(G.x(a),G.y(current),3.8,lhMain)
   }
  }
 }

 const vals=[first,second].filter(finite);
 if(vals.length){
  const ymin=Math.min(...vals,0),ymax=Math.max(...vals,0);
  segment(x,Math.max(G.bottom,ymin),x,Math.min(G.top,ymax),'#536fa9',1.55,[4,4]);
  if(finite(second))grabDot(x,second,lhCompare,'','lhX');
  if(finite(first))grabDot(x,first,lhMain,'','lhX');
  if(prefs.labels){
   if(finite(first))chip(px,G.y(first),name+'  '+reading(first),lhMain,first<second?'se':'ne',true);
   if(finite(second))chip(px,G.y(second),other+'  '+reading(second),lhCompare,second>first?'nw':'se',true)
  }
 }
 if(!vals.some(y=>G.y(y)>=0&&G.y(y)<=H)){
  const y=clamp(0,G.bottom+20/G.u,G.top-65/G.u);
  const py=G.y(y);
  handles.push({px,py,key:'lhX',x,y});
  path(px,78,px,H-32,'#536fa9',1.2,[4,4]);
  rounded(px-4,py-10,8,20,4,'#697d9a','#ffffff');
  if(prefs.labels)chip(px,py,vals.length?L('超出视图','Off screen'):L('无定义','Undefined'),'#465c80','ne')
 }
 if(prefs.labels){
  if(vals.length)chip(px,clamp(G.cy,95,H-48),'x = '+lhSampleText(x),'#37528a',onLeft?'sw':'se');
  if(finite(a)&&abs(a-x)*G.u>60)chip(G.x(a),clamp(G.cy+16,98,H-48),'x → '+lhSampleText(a)+(at.side==='both'?'':at.side==='left'?'⁻':'⁺'),'#465c80',onLeft?'se':'sw');
  if(!finite(a))chip(a>0?W-96:90,105,a>0?'x → +∞':'x → −∞','#465c80',a>0?'w':'e');
  if(!parts&&finite(row.result?.v))chip(W*.82,G.y(row.result.v),L('极限 ','Limit ')+lhSampleText(row.result.v),'#007261','n')
 }
 setCursor(pan?'grab':hover&&handleAt(hover.px,hover.py)?'ew-resize':'crosshair')
}
