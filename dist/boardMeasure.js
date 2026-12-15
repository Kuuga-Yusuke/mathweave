'use strict';
// A line is unoriented. Its angle is modulo 180°, including vertical lines.
function gbMeasureLines(){
 const lines=cache.gb.nodes.filter(n=>n.line).concat(cache.gb.aux);
 return [...lines,...[-1,-2].map(id=>({id,item:{kind:'line',color:'#526685'},line:{k:0,c:0,vertical:id===-2}}))]
}
function gbMeasureName(n){return n.id===-1?L('x 轴','x-axis'):n.id===-2?L('y 轴','y-axis'):gbPartName(n)}
function gbInclination(n){
 if(!n)return;
 if(n.line.vertical)return 90;
 return (Math.atan(n.line.k)*180/PI+180)%180
}
function gbMeasure(){
 const b=S.board;
 if(b.measure){
  delete b.measure;
  if(S.tool==='measure')S.tool='pan'
 }else{
  const ids=cache.gb.nodes.filter(n=>n.line).map(n=>n.id);
  const first=ids.includes(b.selected)?b.selected:ids.includes(b.line)?b.line:ids[0];
  const last=ids.filter(id=>id!==first).pop()||-1;
  b.angleLabels=true;
  b.measure={ids:[first,last].filter(Boolean),other:false};
  if(ids.length)S.tool='measure';
  else S.tool='draw'
 }
 render()
}
function gbMeasureSelect(id){
 const m=S.board.measure;
 if(!m||!gbMeasureLines().some(n=>n.id===id))return;
 const a=m.ids;
 if(!a.length||a.length>=2)m.ids=[id];
 else if(a[0]!==id)m.ids.push(id);
 persist();requestDraw()
}
function gbAngle(){
 const m=S.board.measure;if(!m||!cache.gb)return;
 const lines=gbMeasureLines(),[a,b]=m.ids.map(id=>lines.find(n=>n.id===id));
 if(!a||!b||a===b)return;
 const u=normalLine(a.line),v=normalLine(b.line),p=planeMeet(u,v);
 let start=Math.atan2(-u.nx,u.ny),delta=Math.atan2(u.nx*v.ny-u.ny*v.nx,u.nx*v.nx+u.ny*v.ny);
 if(delta>PI/2)delta-=PI;
 if(delta<-PI/2)delta+=PI;
 const acute=p?abs(delta)*180/PI:0;
 if(m.other&&p)delta+=delta>0?-PI:PI;
 const angle=m.other&&p?180-acute:acute;
 if(Math.cos(start+delta/2)<0)start+=PI;
 const coincident=!p&&abs(u.c-(u.nx*v.nx+u.ny*v.ny>0?v.c:-v.c))<1e-9;
 return {a,b,p,start,delta,angle,acute,coincident}
}
function gbMeasurePanel(){
 const m=S.board.measure;if(!m)return '';
 const lines=gbMeasureLines(),angle=gbAngle();
 const choose=i=>'<select data-gb-angle="'+i+'" aria-label="'+L('测量直线 ','Measure line ')+(i+1)+'"><option value="">'+L('选直线','Select line')+'</option>'+lines.filter(n=>n.id!==m.ids[1-i]).map(n=>'<option value="'+n.id+'" '+(n.id===m.ids[i]?'selected':'')+'>'+gbMeasureName(n)+'</option>').join('')+'</select>';
 const actions=button('gbReMeasure','mouse-pointer-2',L('点选两线','Pick lines'),'tiny-action','',14)+ib('gbMeasure','x',L('关闭量角器','Close protractor'),'',16);
 let body='<div class="gb-measure"><div class="between"><strong>'+I('gbProtractor',17)+L('量角器','Protractor')+'</strong>'+row(actions,'gb-small')+'</div>'+row(choose(0)+I('cross',14)+choose(1),'gb-pair');
 if(angle){
  const {p,angle:deg,coincident}=angle;
  const name=p?m.other?L('补角','Supplement'):L('两直线夹角','Line angle'):coincident?L('重合','Coincident'):L('平行','Parallel');
  body+='<div class="between"><b>'+name+' '+pretty(deg,4)+'°</b>'+(p?row(button('gbSupplement','',m.other?L('看夹角','Smaller'):L('看补角','Supplement'),'tiny-action')+ib('gbAimAngle','locate',L('定位角顶点','Locate vertex'),'',16),'gb-small'):'')+'</div>';
  const axis=[-1,-2].includes(angle.a.id)?angle.a:[-1,-2].includes(angle.b.id)?angle.b:null;
  if(axis){
   const line=axis===angle.a?angle.b:angle.a;
   if(line.id>0||line.aux)body+='<p class="small">'+L('直线倾角（从 x 轴正向逆时针）','Inclination from positive x, anticlockwise')+' '+pretty(gbInclination(line),4)+'°</p>'
  }
  if(p&&(gbClipped(angle.a,p)||gbClipped(angle.b,p)))body+='<small>'+L('按弦所在直线的延长线测量。','Measured on the extended lines.')+'</small>'
 }else body+='<p class="small">'+(lines.length===2?L('绘制直线后可测量它和坐标轴的夹角。','Draw a line to measure its angle with an axis.'):L('依次点选直线或坐标轴。','Pick lines or coordinate axes.'))+'</p>';
 return body+'</div>'
}
function gbPaintAngle(){
 const A=gbAngle();if(!A?.p)return;
 const {p,start,delta,angle}=A,X=G.x(p.x),Y=G.y(p.y);
 if(X<0||X>W||Y<0||Y>H)return;
 const R=W<500?49:70,hue='#086a89',at=(t,r=R)=>[X+r*Math.cos(t),Y-r*Math.sin(t)];
 const theta=start+delta,mid=start+delta/2;
 for(const n of [A.a,A.b])if((n.id===-1||n.id===-2)&&!prefs.axis)straight(n.line.vertical?Infinity:0,0,'#9caec5',1.5,[4,4]);
 for(const [n,t] of [[A.a,start],[A.b,theta]])if(gbClipped(n,p)&&n.clip?.length){
  const q=n.clip.reduce((a,b)=>locDist(a,p)<locDist(b,p)?a:b);
  segment(p.x,p.y,q.x,q.y,n.item.color,1.2,[4,4])
 }
 g.save();g.beginPath();g.moveTo(X,Y);g.arc(X,Y,R,-start,-theta,delta>0);g.closePath();g.fillStyle='#15b0c423';g.fill();
 g.beginPath();g.arc(X,Y,R,-start,-theta,delta>0);g.strokeStyle=hue;g.lineWidth=2.2;g.stroke();
 for(let i=5;i<angle-.1;i+=5){
  const t=start+Math.sign(delta)*i*PI/180;
  path(...at(t),...at(t,R-(i%15?4:9)),hue,1.2)
 }
 if(abs(angle-90)<1e-8)gbRightMark(p,{x:Math.cos(start),y:Math.sin(start)},{x:Math.cos(theta),y:Math.sin(theta)},hue);
 g.restore();
 const id=n=>n.id===-1?'x':n.id===-2?'y':gbNoteId(n.id);
 gbTag('angle_'+[id(A.a),id(A.b)].sort().join('_'),...at(mid,R+6),pretty(angle,2)+'°',hue,Math.sin(mid)>0?'ne':'se',true)
}
function gbRightMark(p,a,b,color='#15866d'){
 const u=locUnit(a),v=locUnit(b);if(!u||!v)return;
 const r=Math.min(17,W*.03)/G.u;
 poly([[u.x,u.y],[u.x+v.x,u.y+v.y],[v.x,v.y]].map(([x,y])=>[G.x(p.x+r*x),G.y(p.y+r*y)]),color,2)
}
Object.assign(actions,{gbMeasure,gbReMeasure(){S.board.measure.ids=[];S.tool='measure';render()},
 gbSupplement(){const m=S.board.measure;m.other=!m.other;requestDraw();persist()},
 gbAimAngle(){gbGoto(gbAngle()?.p,L('角顶点','Angle vertex'))}
});
document.addEventListener('change',ev=>{
 const idx=ev.target.dataset.gbAngle;if(idx==null||!gbEnabled())return;
 const a=S.board.measure.ids;
 a[+idx]=+ev.target.value;S.board.measure.ids=a.filter(Boolean);
 requestDraw();persist()
})
