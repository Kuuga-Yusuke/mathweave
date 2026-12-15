'use strict';
// A temporary lesson uses the selected circle and secant without mutating
// the original construction. Angles in the saved controls are in degrees.
const gbLessonTitles={
 bisect:['垂径定理','Perpendicular diameter'],diameter:['直径与直角','Thales’ theorem'],
 angle:['圆周角定理','Inscribed angles'],equal:['等弦与等弧','Equal chords'],
 tangent:['半径与切线','Radius and tangent'],outside:['切线长定理','Tangent lengths']
};
const gbMod=(a,m)=>((a%m)+m)%m;
const gbRadians=v=>v*PI/180;
function gbCheckLesson(l,items,bad){
 if(!Object.hasOwn(gbLessonTitles,l.mode)||l.id!=null&&!items.some(v=>v.id===l.id)||
  ![l.a,l.b,l.p,l.distance,l.view?.x,l.view?.y,l.view?.z].every(v=>finite(v)&&abs(v)<=1e7)||
  !(l.distance>1&&l.distance<=10&&l.view.z>=.003&&l.view.z<=4000)||!['shift','line','pan','draw','measure','tangent'].includes(l.tool))bad()
}
function gbCircleObject(){
 const n=gbNode(S.board.lesson?.id);
 return n?.conic?.circ?n.conic:gbConic('circle',0,0,3,3)
}
function gbLessonView(){
 const o=gbCircleObject();
 S.view={x:o.h,y:o.k,z:clamp((S.board.lesson.mode==='outside'?2.1:3.05)/o.a,.003,4000)}
}
function gbCircle(id){
 const n=gbNode(+id);
 if(n&&!n.conic?.circ)return;
 saveUndo();
 const b=S.board;
 let [a,c,p]=[145,35,247];
 const pair=n&&gbPairFor(n,gbRuler());
 if(pair?.length){
  const {h,k}=n.conic;
  [a,c]=pair.visible.map(q=>gbToAngle(q.x-h,q.y-k));
  p=gbToAngle(pair.arcs[1].x-h,pair.arcs[1].y-k)
 }
 b.lesson={id:n?.id??null,mode:'bisect',a,b:c,p,distance:1.7,view:{...S.view},tool:S.tool||'pan'};
 S.tool='lesson';gbLessonView();render(true)
}
function gbEndLesson(){
 const b=S.board,l=b.lesson;if(!l)return;
 saveUndo();S.tool=l.tool;S.view=l.view;delete b.lesson;render(true)
}
function gbLessonMode(mode){
 if(!Object.hasOwn(gbLessonTitles,mode))return;
 saveUndo();S.board.lesson.mode=mode;gbLessonView();render(true)
}
function gbLessonPanel(){
 const l=S.board.lesson,n=gbNode(l.id),m=l.mode;
 const tips={
  bisect:['拖动 A 或 B，观察垂直于弦 AB 的直径 DE。','Move A or B. Watch diameter DE stay perpendicular to chord AB.'],
  diameter:['拖动 P。A、B 始终是同一直径的两个端点。','Drag P. A and B remain opposite ends of a diameter.'],
  angle:['拖动 P 到弦的另一侧，观察所对的弧如何变化。','Drag P across the chord to change the intercepted arc.'],
  equal:['移动 A、B 或 C。第二条弦 CD 始终与 AB 等长。','Move A, B or C. Chord CD stays as long as AB.'],
  tangent:['沿圆周拖动 T，比较半径方向与切线方向。','Drag T around the circle. Compare the radius and tangent.'],
  outside:['在圆外拖动 P。两条切线分别与圆相切于 A、B。','Move P outside the circle. The two tangents touch at A and B.']
 };
 const controls=Object.keys(gbLessonTitles).map(key=>button('gbMode:'+key,'',L(...gbLessonTitles[key]),key===m?'active':'')).join('');
 const slide=(key,label)=>slider('board.lesson.'+key,gbLabName(label),-180,180,1,L('位置角 °','Position °'));
 const angles=(m==='outside'?slider('board.lesson.distance','d',1.05,2.2,.01,gbLabText(L('OP 与半径之比','OP / radius'))):slide('a',m==='tangent'?'T':'A'))+
  (['angle','bisect','equal'].includes(m)?slide('b','B'):'')+
  (['angle','diameter','outside','equal'].includes(m)?slide('p',m==='equal'?'C':'P'):'');
 return '<div class="gb-lesson">'+button('gbEnd','arrow-left',L('返回画板','Return to board'),'outline full')+
  section(L('圆的定理','Circle lab'),button('gbNames','tag',L('点名','Labels'),'tiny-action'))+
  '<div class="gb-lessons">'+controls+'</div><p class="small">'+gbLabText(L(...tips[m]))+'</p><div id="gbProof"></div>'+
  '<div class="sliders smart-sliders">'+angles+'</div></div>'
}
function gbLessonData(){
 const l=S.board.lesson,{mode:m}=l,o=gbCircleObject(),r=o.a,O={x:o.h,y:o.k};
 const at=(a,d=1)=>({x:o.h+d*r*Math.cos(a),y:o.k+d*r*Math.sin(a)});
 const a=gbRadians(l.a),b=m==='diameter'?a+PI:gbRadians(l.b),p=gbRadians(l.p);
 const A=at(a),B=at(b),P=at(p,m==='outside'?l.distance:1);
 const span=gbMod(b-a,TAU),small=Math.min(span,TAU-span);
 const abort=locDist(A,B)<1e-8*r&&['bisect','angle','equal'].includes(m)||
  ['angle','diameter'].includes(m)&&Math.min(locDist(P,A),locDist(P,B))<1e-8*r;
 const data={m,o,O,r,a,b,p,at,A,B,P,span,small,abort};
 if(abort)return data;
 if(m==='bisect'){
  const [D,E]=gbArcMids(o,A,B),M={x:(A.x+B.x)/2,y:(A.y+B.y)/2};
  Object.assign(data,{M,D,E,d:Math.atan2(D.y-O.y,D.x-O.x),semi:locDist(M,O)<1e-10*r})
 }else if(m==='angle'||m==='diameter'){
  const intercepted=gbMod(p-a,TAU)<span?span-TAU:span;
  const theta=Math.atan2(abs((A.x-P.x)*(B.y-P.y)-(A.y-P.y)*(B.x-P.x)),(A.x-P.x)*(B.x-P.x)+(A.y-P.y)*(B.y-P.y));
  Object.assign(data,{intercepted,theta})
 }else if(m==='equal'){
  Object.assign(data,{C:at(p),D:at(p+small)})
 }else if(m==='outside'){
  const da=Math.acos(1/l.distance);
  Object.assign(data,{A:at(p+da),B:at(p-da)})
 }
 return data
}
function gbLessonExplain(d){
 const {m,r,O,A,B,P,C,D,small,intercepted,theta,semi,M}=d;
 const title=L(...gbLessonTitles[m]);
 const text=(zh,en)=>'<p>'+gbLabText(L(zh,en))+'</p>';
 const proofMath=s=>formula(gbLabText(s,true)),proofFact=(s,t)=>fact(gbLabText(s),t);
 const deg=t=>pretty(t*180/PI,3)+'°',length=x=>pretty(x,5);
 let s='';
 if(d.abort)return result(L('两点重合，角或弦没有定义。请拖开重合点。','Coincident points. Separate the points to define the angle or chord.'),true);
 if(m==='bisect'){
  s=text('垂直于弦的直径平分这条弦，也平分弦所对的两条弧。','A diameter perpendicular to a chord bisects the chord and both arcs.')+
   proofMath('DE\\perp AB,\\quad AM=MB')+proofMath('\\widehat{AD}=\\widehat{DB},\\quad\\widehat{AE}=\\widehat{EB}')+
   proofFact('AM = MB',length(locDist(A,M)))+proofFact('∠AOD = ∠DOB',deg(small/2))+
   proofFact(L('弧长 AD = DB','Arcs AD = DB'),length(r*small/2))+proofFact(L('弧长 AE = EB','Arcs AE = EB'),length(r*(TAU-small)/2))+
   (semi?text('此时 M 与 O 重合，AB 也是直径。不能仅凭平分直径推出垂直。','Here M coincides with O. Bisecting a diameter alone does not imply perpendicularity.'):
    text('连接 OA、OB。两直角三角形斜边相等、OM 共用，因此全等。','OA and OB are equal hypotenuses. The right triangles share OM, so they are congruent.'))
 }else if(m==='diameter'){
  s=text('直径所对的圆周角是直角。反过来，圆周角是直角时，它所对的弦就是直径。','A diameter subtends a right angle. Conversely, a chord subtending a right angle on the circle is a diameter.')+
   proofMath('\\angle APB=\\tfrac12\\times180^\\circ=90^\\circ')+
   proofFact('AP² + BP²',length(locDist(A,P)**2+locDist(B,P)**2))+proofFact('AB²',length(4*r*r))
 }else if(m==='angle'){
  s=text('圆周角等于它所对弧的圆心角的一半。所对弧不经过 P。','An inscribed angle is half the central angle of the arc that excludes P.')+
   proofMath('\\angle APB=\\tfrac12\\,\\theta')+
   proofFact('θ',deg(abs(intercepted)))+proofFact('∠APB',deg(theta))+
   proofFact(L('所对弧长','Intercepted length'),length(r*abs(intercepted)))+
   (abs(intercepted)>PI+1e-9?text('P 在劣弧上，此时 θ 是大于 180° 的优角。','P lies on the minor arc. The matching central angle is reflex.'):'')
 }else if(m==='equal'){
  s=text('在同圆或等圆中，等弦所对的劣弧相等，所对的圆心角也相等。','In the same or equal circles, equal chords intercept equal minor arcs and equal central angles.')+
   proofMath('AB=CD=2R\\sin(\\theta/2)')+proofFact('AB = CD',length(locDist(A,B)))+proofFact('∠AOB = ∠COD',deg(small))+proofFact(L('弧长 AB = CD','Arcs AB = CD'),length(r*small))
 }else if(m==='tangent'){
  s=text('经过半径外端点且与这条半径垂直的直线是圆的切线。切线到圆心的距离等于半径。','The line through T perpendicular to OT is tangent. The distance from O to this line equals the radius.')+
   proofMath('OT\\perp\\ell,\\qquad d(O,\\ell)=R')+proofMath(gbLineTex(gbTangentAt(d)))+proofFact('OT',length(r))
 }else{
  s=text('从圆外一点引出的两条切线段相等，圆心与该点的连线平分两条切线的夹角。','Tangent segments from the same external point are equal. OP bisects their angle.')+
   proofMath('PA=PB=\\sqrt{OP^2-R^2}')+proofFact('PA = PB',length(locDist(P,A)))+proofFact('∠APO = ∠OPB',deg(Math.asin(r/locDist(O,P))))
 }
 return '<div class="gb-theorem"><strong>'+title+'</strong>'+s+'</div>'
}
function gbTangentAt({o,O,A}){
 const u=locUnit({x:A.x-O.x,y:A.y-O.y});
 return gbABC(abs(u.x)<1e-12?0:u.x,abs(u.y)<1e-12?0:u.y,-u.x*A.x-u.y*A.y)
}
function gbPaintArc(o,t,delta,color,width=5,radius=o.a*G.u,fill=false){
 const x=G.x(o.h),y=G.y(o.k);
 g.save();g.beginPath();
 if(fill)g.moveTo(x,y);
 g.arc(x,y,radius,-t,-t-delta,delta>0);
 if(fill){g.closePath();g.fillStyle=color+'24';g.fill()}
 g.lineWidth=width;g.strokeStyle=color;g.stroke();g.restore()
}
function gbDrawLesson(){
 setToolbar('<div class="toolbar gb-bar gb-lab-bar">'+tool('gbEnd','arrow-left',L('画板','Board'))+rule+
 tool('gbStyle','sliders-horizontal',L('绘图调整','Style'))+snapTool()+'</div>');
 viewport(12,10);grid();gbLabelsBar();gbBeginLabels();
 const data=cache.lesson=gbLessonData();
 const {m,o,O,r,a,b,at,A,B,P,C,D,E,M,small,intercepted,theta,semi}=data;
 const hue='#2663dc',hot='#e9692f',teal='#00876c',plum='#8854ca',soft='#8396b2';
 const sub=(p,q)=>({x:p.x-q.x,y:p.y-q.y});
 const seg=(p,q,c=soft,w=2,dash=[])=>segment(p.x,p.y,q.x,q.y,c,w,dash);
 cache.labPoints=[];
 const dot=(p,s,color=hue)=>{
  graphDot(p.x,p.y,color,'','ne',true);
  gbLabPoint(p,s,'#23324b',p===O?'sw':p===M?'nw':'ne',p===O&&semi?'M':'')
 };
 const control=(p,s,k)=>{
  grabDot(p.x,p.y,k==='p'?plum:hue,'','lesson'+k);
  gbLabPoint(p,s,'#23324b',p.x>O.x?'ne':'nw')
 };
 const alpha=(p,q)=>Math.atan2(p.y-q.y,p.x-q.x);
 let angleNo=0,chordNo=0;
 const tag=(p,s,c=teal,loc='n')=>gbTag(gbLabKey(s.endsWith('°')?'angle'+angleNo++:'length'+chordNo++),G.x(p.x),G.y(p.y),s,c,loc,true);
 const right=(p,x,y)=>{if(S.board.angleLabels)gbRightMark(p,sub(x,p),sub(y,p))};
 const wedge=(t,delta,color,size=43)=>{
  if(S.board.angleLabels)gbPaintArc(o,t,delta,color,2.3,Math.min(size,r*G.u*.4),true)
 };
 const equalMark=(u,v)=>{
  const d=locUnit(sub(u,v));if(!d)return;
  const x=G.x((u.x+v.x)/2),y=G.y((u.y+v.y)/2);
  path(x-6*d.y,y-6*d.x,x+6*d.y,y+6*d.x,'#33445c',2.2)
 };
 const length=(u,v)=>{if(S.board.chordLabels)tag({x:.72*u.x+.28*v.x,y:.72*u.y+.28*v.y},L('弦长 ','Chord ')+pretty(locDist(u,v),4),hot)};
 for(const q of [O,A,B,C,D,E,M,P].filter(Boolean)){
  const x=G.x(q.x),y=G.y(q.y);occupied.push([x-8,y-8,x+8,y+8])
 }
 gbPaintArc(o,0,TAU,hue,2.8);
 if(!data.abort){
  if(m==='bisect'){
   const half=small/2,d=data.d;
   gbPaintArc(o,d,-half,teal);gbPaintArc(o,d,half,teal);
   gbPaintArc(o,d+half,PI-half,plum,3.4);gbPaintArc(o,d-half,half-PI,plum,3.4);
   seg(D,E,teal,2.2);seg(A,B,hot,3.4);seg(O,A,soft,1.7,[6,4]);seg(O,B,soft,1.7,[6,4]);
   right(M,D,A);wedge(d,half,teal);wedge(d,-half,teal);
   equalMark(A,M);equalMark(M,B);
   if(S.board.angleLabels&&small>.66){
    const text=pretty(half*180/PI,2)+'°';
    const scale=Math.min(.62,Math.max(.32,89/(G.u*r)));
    tag(at(d+half*.54,scale),text,teal,'middle');tag(at(d-half*.54,scale),text,teal,'middle')
   }
   length(A,B);
   dot(D,'D',teal);dot(E,'E',plum);if(!semi)dot(M,'M',hot);
   cache.lesson.targets=[M,D,E]
  }else if(m==='diameter'||m==='angle'){
   gbPaintArc(o,a,intercepted,teal,5);
   seg(A,P,hot,2.8);seg(B,P,hot,2.8);seg(A,B,hue,2.2,m==='diameter'?[]:[6,4]);
   if(m==='diameter')right(P,A,B);
   else{
    seg(O,A,teal,2.3);seg(O,B,teal,2.3);
    wedge(a,intercepted,teal);
    if(S.board.angleLabels){
     const start=alpha(A,P),delta=gbMod(alpha(B,P)-start+PI,TAU)-PI;
     gbPaintArc({h:P.x,k:P.y},start,delta,hot,2.2,Math.min(36,G.u*Math.min(locDist(P,A),locDist(P,B))*.45),true);
     tag(at(a+intercepted/2,.36),pretty(abs(intercepted)*180/PI,2)+'°',teal,'middle')
    }
   }
   if(S.board.angleLabels)tag(P,pretty(theta*180/PI,2)+'°',hot)
  }else if(m==='equal'){
   const d=data.span>PI?-small:small;
   gbPaintArc(o,a,d,teal);gbPaintArc(o,data.p,small,plum);
   for(const q of [A,B,C,D])seg(O,q,soft,1.6,[5,4]);
   for(const [x,y,c] of [[A,B,teal],[C,D,plum]]){seg(x,y,c,3.2);equalMark(x,y);length(x,y)}
   wedge(a,d,teal);wedge(data.p,small,plum);
   dot(D,'D',plum)
  }else if(m==='tangent'){
   const l=gbTangentAt(data);straight(l.vertical?Infinity:l.k,l.c,hot,3);
   seg(O,A,teal,2.8);
   right(A,O,{x:A.x-Math.sin(a),y:A.y+Math.cos(a)});
   if(S.board.angleLabels)tag(A,'90°',teal)
  }else{
   seg(P,O,soft,1.8,[6,5]);
   for(const [q,s] of [[A,'A'],[B,'B']]){
    seg(O,q,teal,2.4);seg(q,P,hot,3);right(q,O,P);equalMark(q,P);dot(q,s,teal)
   }
  }
 }
 dot(O,'O',teal);
 if(m!=='outside')control(A,m==='tangent'?'T':'A','a');
 if(['bisect','angle','equal'].includes(m))control(B,'B','b');
 if(m==='diameter')dot(B,'B');
 if(['angle','diameter','outside','equal'].includes(m))control(m==='equal'?C:P,m==='equal'?'C':'P','p');
 if(S.board.equations)gbTag(gbLabKey('eq'),G.x(O.x),G.y(O.y-r),gbPlainEquation({conic:o,tree:o.tree}),hue,'s');
 if($('gbProof'))syncHTML($('gbProof'),gbLessonExplain(data));
 setReadout(m==='bisect'&&!data.abort?'<div class="gb-jumps">'+[L('定位中点 M','Midpoint M'),D.label,E.label].map((s,i)=>button('gbLessonLocate:'+i,'locate',gbLabText(s),'tiny-action','',14)).join('')+'</div>':'');
 setCursor(hover&&handleAt(hover.px,hover.py)?'move':'grab');gbFinishLabels()
}
function gbLessonDown(p){
 delete extra.gbPin;
 const h=handleAt(p.px,p.py);
 if(h?.key.startsWith('lesson'))return {key:h.key}
}
function gbLessonDrag(d,p){
 const l=S.board.lesson,o=gbCircleObject(),dx=p.x-o.h,dy=p.y-o.k;
 let v=gbToAngle(dx,dy);
 if(snapEnabled()&&!p.alt){
  const near=Math.round(v/15)*15;
  if(abs(gbRadians(v-near))*o.a*G.u<geoRadius(p))v=near;
  if(d.key==='lessonp'&&['angle','diameter','equal'].includes(l.mode)){
   const {A,B,abort}=cache.lesson;
   for(const q of abort?[]:gbArcMids(o,A,B)){
    const a=gbToAngle(q.x-o.h,q.y-o.k);
    if(abs(gbMod(gbToAngle(dx,dy)-a+180,360)-180)*PI/180*o.a*G.u<geoRadius(p)){
     v=a;break
    }
   }
  }
 }
 l[d.key.at(-1)]=+v.toFixed(6);
 if(l.mode==='outside')l.distance=clamp(Math.hypot(dx,dy)/o.a,1.05,2.2);
 updateRanges()
}
Object.assign(actions,{gbCircle,gbEnd:gbEndLesson,gbMode:gbLessonMode,gbLessonLocate(i){
 const d=cache.lesson,p=d?.targets?.[i];if(p)gbGoto(p,p.label||L('弦中点 M','Chord midpoint M'))
}})

function gbLabKey(letter){
 const l=S.board.lesson;
 return 'lab_'+(l.id||0)+'_'+l.mode+'_'+letter
}
function gbLabName(letter){return S.board.tags[gbLabKey(letter)]?.name||letter}
function gbLabText(value,math=false){
 return value.replace(/(?<![a-zA-Z\\])([ABCDEOMPT]+)(?![a-zA-Z])/g,(word,i)=>{
  if(word==='A'&&i===0&&/^A [a-z]/.test(value))return word;
  return [...word].map(letter=>{
   const name=gbLabName(letter);
   if(!math||name===letter)return name;
   return /^[A-Za-z]$/.test(name)?name:'\\text{'+name.replaceAll('_','\\_')+'}'
  }).join('')
 })
}
function gbLabPoint(p,s,color,loc,also=''){
 const b=S.board,key=gbLabKey(s),name=gbLabName(s),center=s==='O';
 const role=center?L('圆心','Centre'):s==='M'?L('弦中点','Midpoint'):s==='T'?L('切点','Tangency'):L('演示点','Point');
 const q={x:p.x,y:p.y,key,kind:'lab',kinds:['lab'],pointName:name,custom:b.tags[key]?.name||'',role,label:role+' '+name};
 cache.labPoints.push(q);
 const pinned=extra.gbPin&&locDist(extra.gbPin,p)<1e-7;
 const text=[b.names&&(name+(also?' = '+gbLabName(also):'')),b.special&&(center&&b.centers||pinned)&&pointCanvas(q,4)].filter(Boolean).join(' ');
 if(text)gbTag(key,G.x(q.x),G.y(q.y),text,color,loc,false,key,b.names?name:'')
}
