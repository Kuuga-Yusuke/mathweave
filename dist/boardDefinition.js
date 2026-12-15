'use strict';
// Parameterise the moving point in the principal frame, so a lesson survives
// axis changes, translations, reflections and changes of equation form.
function gbCheckDemo(v,bad){
 const d=v.demo;if(d==null)return;
 if(['join','point','line'].includes(v.kind)||!d||typeof d!=='object'||Array.isArray(d)||
    !['definition','axes','distance'].every(k=>typeof d[k]==='boolean')||
    d.closed!=null&&typeof d.closed!=='boolean'||!finite(d.t)||abs(d.t)>1e7||![1,-1].includes(d.branch))bad()
}
function gbAxes(o){
 const tall=!o.par&&!o.circ&&!o.hyp&&o.b>o.a;
 const a=tall?o.b:o.a,b=tall?o.a:o.b;
 const c=o.par?o.a:o.circ?0:Math.sqrt(o.hyp?a*a+b*b:Math.max(0,a*a-b*b));
 return {a,b,c,first:tall?o.toWorld(0,a):o.toWorld(a,0),second:tall?o.toWorld(b,0):o.toWorld(0,b)}
}
function gbLengthNumber(x,digits=5){
 if(prefs.exact!==false&&x>=0&&!drag?.moved&&!anim&&rangeFinger==null){
  // Only simplify roots whose squared value is a small integer.
  const q=x*x,n=Math.round(q);
  if(n>1&&n<1e6&&abs(n-q)<32*Number.EPSILON*n&&!Number.isInteger(Math.sqrt(n))){
   let h=1;for(let k=2;k*k<=n;k++)if(n%(k*k)===0)h=k;
   return (h===1?'':h)+'√'+n/(h*h)
  }
 }
 return pretty(x,digits)
}
function gbDemoSyncType(n){
 // A single focus/directrix construction can cross e = 1. An angle
 // in degrees must never be reused as a hyperbola/parabola parameter.
 const d=n.item.demo,o=n.conic;
 if(!d||!o)return;
 if(d.closed!=null&&d.closed!==o.closed)d.t=o.closed?52:.8;
 d.closed=o.closed
}
function gbDemoTools(n){
 return gbFreeButton(n)+gbReflectButtons(n)+gbDemoPanel(n)
}
function gbSyncDemoTools(n){
 const slot=$('gbDemoTools');
 if(!slot||slot.dataset.curve===(n.conic?.type||''))return;
 slot.dataset.curve=n.conic?.type||'';
 slot.innerHTML=gbDemoTools(n);
 localize(slot);stepInputs(slot)
}
function gbDemoShape(n){
 const o=n.conic,d=n.item.demo;if(!d||!o)return;
 const {a,b,c,first,second}=gbAxes(o);
 const C=o.toWorld(0,0),fs=o.fs.length?o.fs:[C,C];
 const t=d.t,theta=t*PI/180;
 const P=o.par?o.toWorld(o.a*t*t,2*o.a*t):
  o.hyp?o.toWorld(d.branch*o.a*Math.hypot(1,t),o.b*t):o.toWorld(o.a*Math.cos(theta),o.b*Math.sin(theta));
 const targets=o.circ?[C]:o.par?[fs[0],o.toWorld(-o.a,2*o.a*t)]:fs;
 const lengths=targets.map(point=>locDist(P,point));
 const [l,r]=lengths;
 return {P,C,fs,targets,lengths,a,b,c,first,second,
  value:o.circ||o.par?l:o.hyp?abs(l-r):l+r,constant:o.circ?a:o.par?r:2*a}
}
function gbDemoToggle(key){
 const n=gbCurrent();if(!n?.conic||!['definition','axes','distance','branch'].includes(key))return;
 saveUndo();
 const d=n.item.demo??={closed:n.conic.closed,t:n.conic.closed?52:.8,definition:false,distance:false,axes:false,branch:1};
 if(key==='branch')d.branch*=-1;
 else d[key]=!d[key];
 if(d[key]){
  n.item.hidden=false;S.tool='pan'
 }
 render();extra.gbPicked=n.id
}
function gbDemoPanel(n){
 const o=n.conic;if(!o)return '';
 const d=n.item.demo;
 const mode=(key,label,icon='')=>'<button class="'+(d?.[key]?'on':'')+'" data-act="gbDemo:'+key+'" aria-pressed="'+!!d?.[key]+'">'+
  (icon?I(icon,15):'')+label+'</button>';
 let out='<div class="gb-demo-tools">'+mode('definition',L('课本定义','Definition'),'book-open')+
  (o.circ?'':mode('distance',o.par?L('顶焦距','VF'):L('焦距','Focal distance')))+
  (o.par||o.circ?'':mode('axes',L('半轴','Semi-axes')))+'</div>';
 if(!d?.definition)return out;
 const key=gbItemPath(n.item)+'demo.t';
 const adjust=o.closed?slider(key,'θ',0,360,1,L('动点位置 °','Point angle °')):
  slider(key,'t',-2,2,.02,L('动点位置','Moving point'));
 return out+'<section class="gb-definition" id="gbDefinition"><div id="gbRelation"></div>'+
  (o.hyp?button('gbDemo:branch','',L('切换到另一支','Switch branch'),'tiny-action'):'')+
  adjust+'</section>'
}
function gbDemoNames(n){
 const o=n.conic;
 const tag=(key,fallback)=>gbNamed(gbPointKey(n,key),fallback);
 const p=tag('probe','P');
 return {p,to:o.circ?[tag('center','O')]:o.par?[tag('focus0','F'),'H']:
  [tag('focus0','F₁'),tag('focus1','F₂')]}
}
function gbDemoReport(n){
 const r=n.relation,o=n.conic;if(!r||!o)return '';
 const {p,to}=gbDemoNames(n),[x,y]=to.map(k=>p+k);
 const [u,v]=r.lengths.map(t=>pretty(t,5));
 const text=o.circ?L('圆上任一点到圆心的距离等于半径。','Every point on a circle is one radius from the centre.'):
  o.par?L('抛物线上的点到焦点与到准线的距离相等。H 为垂足。','A point on a parabola is equally far from the focus and directrix. H is the perpendicular foot.'):
  o.hyp?L('双曲线上的点到两焦点的距离差的绝对值为定值，且小于焦距。','The absolute difference of the focal distances is constant and less than the distance between the foci.'):
  o.fs.length?L('椭圆上的点到两焦点的距离之和为定值，且大于焦距。','The sum of the focal distances is constant and exceeds the distance between the foci.'):
  L('两焦点重合时，椭圆成为圆。','When the foci coincide, the ellipse is a circle.');
 const rule=o.circ?x+' = R':o.par?x+' = '+y:o.hyp?'|'+x+' − '+y+'| = 2a':x+' + '+y+' = 2a';
 const measured=o.hyp?abs(Number(u)-Number(v)):Number(u)+Number(v);
 const approx=abs(measured-r.constant)<1e-10?' = ':' ≈ ';
 const values=o.circ?u:o.par?u+' = '+v:(o.hyp?'|'+u+' − '+v+'|':u+' + '+v)+approx+pretty(r.constant,5);
 return '<p>'+text+'</p><strong data-no-i18n>'+esc(rule)+'</strong>'+
  '<div class="gb-distance-values" data-no-i18n>'+values+'</div>'+
  '<div class="small">'+L('拖动图上的 ','Drag ')+esc(p)+L('，或播放下方滑块。',' on the curve or press play.')+'</div>'
}
function gbDemoMetrics(o){
 const {a,b,c}=gbAxes(o);
 if(o.par)return fact(L('顶点到焦点','Vertex to focus'),gbLengthNumber(c));
 if(o.circ)return '';
 const len=x=>{const text=gbLengthNumber(x);return text.includes('√')?text+' ≈ '+pretty(x,5):text};
 return fact(L('焦距 2c','Focal distance 2c'),len(2*c))+
  fact(o.hyp?L('实半轴 a · 虚半轴 b','Semi-axes a · b'):L('长半轴 a · 短半轴 b','Semi-major a · semi-minor b'),
   len(a)+' · '+len(b))
}


function gbDemoShows(n){return !!n?.item.demo&&(n.item.demo.definition||n.item.demo.distance)}
function gbPaintDemo(n){
 const o=n.conic,d=n.item.demo,r=n.relation;if(!o||!r)return;
 const root='grip_'+n.id+'_',violet='#7844ba',green='#008372',orange='#cf5215';
 const {P,C,fs,targets,lengths}=r;
 const note=(k,a,b,s,color,loc,dx=0,dy=0)=>{
  const pts=[.5,.65,.35,.8,.2].map(t=>[G.x(a.x*(1-t)+b.x*t)+dx,G.y(a.y*(1-t)+b.y*t)+dy]);
  gbTag(root+k,...pts[0],s,color,loc,true,'','',pts)
 };
 if(d.axes&&!o.circ&&!o.par){
  for(const [i,V] of [r.first,r.second].entries()){
   const color=i?'#16816e':'#235bd4',sym=i?'b':'a',value=i?r.b:r.a;
   segment(C.x,C.y,V.x,V.y,color,2.4,[6,4]);
   graphDot(V.x,V.y,color);
   note(sym,C,V,sym+' = '+gbLengthNumber(value,4),color,i?'w':'n')
  }
 }
 if(d.distance&&!o.circ){
  const a=o.par?C:fs[0],b=o.par?fs[0]:fs[1];
  const dir=locUnit({x:b.x-a.x,y:b.y-a.y})||{x:1,y:0};
  const sign=dir.x<0?-1:1,x=-dir.y*sign,y=-dir.x*sign,t=d.axes?14:8;
  const [x1,y1,x2,y2]=[G.x(a.x),G.y(a.y),G.x(b.x),G.y(b.y)];
  path(x1+x*t,y1+y*t,x2+x*t,y2+y*t,violet,1.7);
  for(const [u,v] of [[x1,y1],[x2,y2]])path(u+x*2,v+y*2,u+x*(t+5),v+y*(t+5),violet,1.5);
  note('distance',a,b,(o.par?'VF':'2c')+' = '+gbLengthNumber(o.par?r.c:2*r.c,4),violet,abs(x)>.7?'e':'n',x*t,y*t)
 }
 if(!d.definition)return;
 const {p,to}=gbDemoNames(n);
 if(o.par){
  const H=targets[1],t=o.rotated(0,1);
  if(!n.data.focus)gbGuide(o.toWorld(-o.a,0),t);
  gbRightMark(H,o.rotated(1,0),t,green);
  graphDot(H.x,H.y,green);
  if(S.board.names)gbTag(root+'foot',G.x(H.x),G.y(H.y),'H',green,'nw')
 }
 for(const [i,q] of targets.entries()){
  const color=i?green:orange;
  segment(P.x,P.y,q.x,q.y,color,2.35,i&&o.par?[5,3]:[]);
  const val=gbLengthNumber(lengths[i],4);
  note('len'+i,P,q,(S.board.names?p+to[i]+' = ':'')+val,color,i?'se':'nw')
 }
 const X=G.x(P.x),Y=G.y(P.y);
 occupied.push([X-10,Y-10,X+10,Y+10]);
 circ(X,Y,11,green+'32');circ(X,Y,7,green,'white',2)
}
function gbProbeAt(p){
 let hit,limit=p.touch?20:12;
 for(const n of cache.gb.nodes){
  if(!n.relation||!n.item.demo.definition)continue;
  const d=locDist(n.relation.P,p)*G.u;
  if(d<=limit){limit=d;hit={key:'gbDemo',id:n.id}}
 }
 return hit
}
function gbMoveProbe(n,d,p){
 const o=n.conic;if(!o)return;
 const near=snapEnabled()&&!p.alt&&nearestGeoSpot(p,cache.gb.points.filter(q=>
   q.curves.includes(n.id)&&!q.kinds.includes('probe')&&abs(o.field(q.x,q.y))<1e-7),d.read);
 const hit=near||gbCurveFoot(n,p);
 if(!hit)return;
 d.read=near||null;
 const q=o.local(hit),v=n.item.demo;
 v.t=o.closed?gbMod(gbToAngle(q.x/o.a,q.y/o.b),360):clamp(q.y/(o.par?2*o.a:o.b),-1e7,1e7);
 if(o.hyp)v.branch=q.x<0?-1:1;
 if(S.board.selected!==n.id){
  S.board.curve=S.board.selected=n.id;S.tool='pan';paintPanel()
 }
 extra.gbPicked=n.id
}
actions.gbDemo=gbDemoToggle;
