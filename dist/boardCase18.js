'use strict';
// The exam activity is a normal, exportable board with a point-angle line.
// A and B follow the direction of the angle through the vertical position.
function gbCaseButton(q){
 return q?.id==='h18l-19'?button('gbCase18','gbLink',L('转动焦点弦 · 联动 MA、MB','Rotate the chord and link MA, MB'),'outline full gb-case-entry'):''
}
function gbCaseNode(){
 return compiled.gb?.find(n=>n.join&&n.item.case18&&gbNode(n.item.lineId)?.item.form==='normal')
}
function gbCaseLine(n){
 return n?.item.form==='normal'&&gbCaseNode()?.item.lineId===n.id
}
function gbCaseOrder(pair){
 if(!pair.cut||!gbCaseLine(pair.b))return;
 const t=gbRadians(pair.b.item.args.angle);
 const rank=q=>q.x*Math.cos(t)+q.y*Math.sin(t);
 pair.hits.sort((u,v)=>rank(v)-rank(u))
}
let gbCaseReturn=null;
function gbFocalView(){return {x:.29,y:0,z:W<620?2.35:2.95}}
function gbCase18(){
 const resume=S.exam==='h18l-19'?{s:structuredClone(S),undos,redos,practiceBackup,hash:location.hash}:
  gbEnabled()&&gbCaseNode()?gbCaseReturn:null;
 if(S.exam)exitExam();
 if(modal.open)modal.close();
 // Preserve the existing board on Undo, even when arriving from a different module.
 if(S.mod!=='geo'&&saved.geo)openModule('geo');
 openModule('geo',0);
 gbCaseReturn=resume;
 S.custom=true;S.showLine=true;
 S.board={...gbDefaults(S),items:[],selected:null,line:null,curve:null,special:false};
 const ellipse=gbInsert({kind:'ellipse',h:0,k:0,a:Math.SQRT2,b:1,angle:0,focus:false},{locked:true,color:'#285cdd'});
 const secant=gbInsert(gbPack('line','normal',{x1:1,y1:0,angle:gbToAngle(1,2)}),{color:'#8b43c7',width:2.7});
 const point=gbInsert({kind:'point',x:2,y:0},{locked:true,color:'#cc4c1b'},false);
 gbInsert({kind:'join',curveId:ellipse.id,lineId:secant.id,pointId:point.id,segments:false,case18:true},{width:2.4,color:'#e26323'},false);
 const b=S.board;
 for(const [key,name] of [[gbPointKey(point,'fixed'),'M'],[gbPointKey(ellipse,'focus1'),'F'],[gbPointKey(ellipse,'center'),'O'],
  [gbPairKey({a:ellipse,b:secant},'cross0'),'A'],[gbPairKey({a:ellipse,b:secant},'cross1'),'B']])b.tags[key]={name};
 S.view=gbFocalView();
 render(true);extra.gbPicked=secant.id
}
function gbBack18(){
 if(!gbCaseReturn)return loadExam('h18l-19');
 stopMotion();
 if(gbCaseReturn.hash?.startsWith('#exam/'))setStudyHash(gbCaseReturn.hash);
 ({s:S,undos,redos,practiceBackup}=gbCaseReturn);gbCaseReturn=null;render(true)
}
function gbCasePanel(){
 const group=gbCaseNode();if(!group)return '';
 const n=gbNode(group.item.lineId),key=gbItemPath(n.item)+'args.angle';
 return `<section class="gb-case" aria-label="${L('焦点弦实验','Focal chord experiment')}">
  <div class="between"><strong>${L('2018 全国Ⅰ卷 · 理科第 19 题','2018 Paper I · Science Q19')}</strong>${button('gbBack18','book-open',L('看原题','Question'),'tiny-action','',14)}</div>
  <p>${L('拖动任一交点，观察从定点引出的两条线。','Drag either intersection and watch the lines through the fixed point.')}</p>
  <div class="sliders smart-sliders">${slider(key,'θ',0,180,.5,L('割线倾角 °','Inclination °'))}</div>
  <div class="gb-case-choices">${[[0,L('水平','Horizontal')],[45,'45°'],[90,L('竖直','Vertical')],[135,'135°']].map(([i,name])=>button('gbCaseAngle:'+i,'',name)).join('')}</div>
  <div class="gb-slope"><label for="gbCaseSlope">${L('割线斜率','Slope')} k</label><input id="gbCaseSlope" autocomplete="off" spellcheck="false" placeholder="${L('不存在','undefined')}"><span id="gbCaseEquation"></span></div>
  <div id="gbCaseReport" aria-live="polite"></div>
 </section>`
}
function gbShowCase(){
 const node=gbCaseNode(),t=node?.info;
 if(!t||!$('gbCaseReport'))return;
 const line=t.line;
 const sliderInput=$('gbCaseSlope');
 if(sliderInput!==document.activeElement)sliderInput.value=line.line?.vertical?'':pretty(line.line?.k||0,6).replaceAll('−','-');
 $('gbCaseEquation').textContent=line.line?gbPlainEquation(line):'';
 const angle=gbJoinAngles(t),label=t.parts.map(a=>a.title);
 const name=gbNamed(gbPointKey(t.curve,'center'),'O');
 const details=angle?'<div class="gb-case-angles">'+angle.delta.map((d,i)=>'<span data-no-i18n>∠'+esc(name+label[i])+' = '+pretty(abs(d)*180/PI,3)+'°</span>').join('')+'</div>':'';
 syncHTML($('gbCaseReport'),gbJoinValue(node)+details);
 for(const el of $$('.gb-case-choices button'))el.classList.toggle('active',abs(+el.dataset.act.split(':')[1]-line.item.args.angle)<1e-7)
}
function gbCaseAngle(angle){
 const group=gbCaseNode();if(!group)return;
 const n=gbNode(group.item.lineId);
 if(gbLocked(n.item))return toast(L('请先解锁割线。','Unlock the secant first.'));
 stopMotion();saveUndo();
 n.item.args.angle=angle;
 S.showLine=true;
 S.board.curve=group.item.curveId;
 S.board.line=S.board.selected=n.id;
 S.tool='line';render();extra.gbPicked=n.id
}
function gbCaseWedges(){
 if(!S.board.angleLabels)return;
 const group=gbCaseNode(),t=group?.info,a=gbJoinAngles(t);
 if(!a||!gbVisible(group.item)||!gbVisible(t.point.item)||!gbVisibleParts(t).length)return;
 const {P,O,base,delta}=a;
 segment(O.x,O.y,P.x,P.y,'#256d82',1.8,[5,4]);
 const x=G.x(P.x),y=G.y(P.y),r=Math.min(68,G.u*.36);
 for(const [i,d] of delta.entries()){
  if(abs(d)<1e-8||!gbLinkVisible(group.item,i))continue;
  const color=i?'#198368':'#007b93';
  g.save();g.beginPath();g.moveTo(x,y);g.arc(x,y,r,-base,-base-d,d>0);g.closePath();g.fillStyle=color+'24';g.fill();
  g.beginPath();g.arc(x,y,r,-base,-base-d,d>0);g.lineWidth=2;g.strokeStyle=color;g.stroke();g.restore();
  const mid=base+d/2;
  gbTag('angle_'+group.id+'_case'+i,x+(r+8)*Math.cos(mid),y-(r+8)*Math.sin(mid),pretty(abs(d)*180/PI,2)+'°',color,Math.sin(mid)>0?'nw':'sw',true)
 }
}
document.addEventListener('change',e=>{
 if(e.target.id!=='gbCaseSlope'||!gbEnabled())return;
 try{
  const val=parseValue(e.target.value);
  if(!finite(val)||abs(val)>1e7)throw Error();
  gbCaseAngle(gbMod(gbToAngle(1,val),180))
 }catch{toast(L('请输入有效斜率，竖直线请点「竖直」。','Enter a valid slope or choose Vertical.'));gbShowCase()}
});
Object.assign(actions,{gbCase18,gbBack18,gbCaseAngle:angle=>gbCaseAngle(+angle)});


// In point–slope and point–angle form an endpoint drag rotates the line
// about the supplied point, including the vertical limit.
function gbTurningLine(n,moving){
 const pivot=gbPoint(n.item.args,1),d=gbSnapLine(pivot,n.id);
 d.targets.points=d.targets.points.filter(q=>!q.ids.includes(n.id));
 return {...d,pivot,moving}
}
function gbTurnAround(d,p){
 const n=gbNode(d.id),l=gbSecondPoint(d,p);
 if(!n||!l)return;
 if(n.item.form==='pointSlope'&&!l.vertical)n.item.args.m=l.k;
 else{
  n.item.form='normal';
  n.item.args={x1:d.pivot.x,y1:d.pivot.y,angle:l.vertical?90:gbMod(gbToAngle(1,l.k),180)}
 }
 if(S.board.selected!==n.id||S.tool!=='line'){
  S.board.selected=S.board.line=n.id;S.tool='line';paintPanel()
 }
 extra.gbPicked=n.id;gbRefresh(n)
}
