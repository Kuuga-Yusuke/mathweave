'use strict';
// Intercept handles translate a horizontal or vertical line. The two
// regular handles still rotate it about the opposite endpoint.
function gbHandleOrder(d,fixed,moving){
 return d.movingIndex===0?[moving,fixed]:[fixed,moving]
}
function gbIntercept(n){
 if(!n?.line||n.model||n.item.pins||n.item.binding||gbLocked(n.item)||gbCaseLine(n)||
    !gbVisible(n.item)||!n.line.vertical&&n.line.k!==0)return;
 const p=n.line.vertical?{x:n.line.c,y:0}:{x:0,y:n.line.c};
 if(!gbClipped(n,p))return p
}
function gbInterceptDrag(p){
 const n=gbRuler(),base=gbIntercept(n);
 if(!base||locDist(base,p)*G.u>(p.touch?18:11))return;
 const axis=n.line.vertical?[1,0]:[0,1],targets=gbTargets(n.id,base,axis);
 targets.points=targets.points.filter(q=>!q.ids.includes(n.id));
 return {key:'gbIntercept',axis,base,id:n.id,targets,ends:n.item.ends,args:n.item.args,vertical:n.line.vertical}
}
function gbMoveIntercept(n,d,p){
 const raw={x:d.base.x+p.x-d.start.x,y:d.base.y+p.y-d.start.y};
 const q=gbPlace(d,p,raw),v=n.item,c=d.vertical?q.x:q.y;
 if(!finite(c)||abs(c)>1e7)return;
 const value=d.read||q.planar?c:+c.toFixed(7),arg=d.vertical?'x':'y';
 if(v.form){
  const a=v.args={...d.args};
  if(v.form==='through')a[arg+'1']=a[arg+'2']=value;
  else if(v.form==='lineABC')a.C=-(d.vertical?a.A:a.B)*value;
  else if(v.form==='normal'||v.form==='pointSlope')a[arg+'1']=value;
  else a.c=value
 }else{
  n.data.c=value;
  if(d.ends)v.ends=d.ends.map(t=>({...t,[arg]:value}))
 }
 if(S.board.selected!==n.id){S.board.selected=n.id;paintPanel()}
 delete v.tangentTo;extra.gbPicked=n.id;gbRefresh(n)
}
function gbSnapDirection(d,p,t){
 if(p.alt||!snapEnabled()){delete d.aligned;return}
 // Give exact points and tangencies priority over angle assistance.
 if(d.read&&!d.read.edge){delete d.aligned;return}
 const x=abs(t.x-d.fixed.x),y=abs(t.y-d.fixed.y),axis=x<y?'x':'y';
 const capture=(p.touch?10:6)*(d.aligned===axis?1.55:1);
 if(Math.min(x,y)*G.u<=Math.min(capture,.2*Math.max(x,y)*G.u)){
  t[axis]=d.fixed[axis];d.aligned=axis;
  clearSnap();
  d.read={...t,kind:'alignment',label:axis==='x'?L('竖直','Vertical'):L('水平','Horizontal'),snapped:true}
 }else delete d.aligned
}
function gbTrackLineForm(n){
 const v=n.item,l=n.line;if(!l)return;
 if(v.form==='through'&&(l.vertical||l.k===0)){
  v.byEndpoints=true;delete v.args;delete v.basis;delete v.form
 }else if(v.byEndpoints&&!l.vertical&&l.k!==0){
  v.form='through';v.basis='line';v.args=gbArgs(n,'through');delete v.byEndpoints
 }
 if(v.asSlope&&l.k!==0)delete v.asSlope
}
function gbAxisHandle(n){
 const p=gbIntercept(n);if(!p)return;
 grabDot(p.x,p.y,'#0b8b80','','gbIntercept');
 const x=G.x(p.x),y=G.y(p.y),dx=n.line.vertical?3:0,dy=n.line.vertical?0:3;
 path(x-dx,y-dy,x+dx,y+dy,'white',1.8)
}
