'use strict';
// Each construction is reversible. The input boxes and the live inspector
// share the same evaluator, including the degenerate cases.
const gbXY=n=>Array.from({length:n},(_,i)=>['x'+(i+1),'y'+(i+1)]).flat();
const gbFormDefs={
 slope:['斜截式','Slope–intercept',['m','c'],'y=mx+c'],
 through:['两点式','Two points',gbXY(2),'(y-y_1)(x_2-x_1)=(x-x_1)(y_2-y_1)'],
 pointSlope:['点斜式','Point–slope',['x1','y1','m'],'y-y_1=m(x-x_1)'],
 intercepts:['截距式','Intercepts',['u','v'],'x/u+y/v=1'],
 lineABC:['一般式','General',['A','B','C'],'Ax+By+C=0'],
 normal:['一点与倾角','Point and angle',['x1','y1','angle'],'(y-y_1)\\cos\\theta=(x-x_1)\\sin\\theta'],
 horizontal:['水平线','Horizontal',['c'],'y=c'],
 vertical:['竖直线','Vertical',['c'],'x=c'],
 radius:['圆心与半径','Centre and radius',['h','k','a'],'(x-h)^2+(y-k)^2=R^2'],
 triple:['三点定圆','Three points',gbXY(3),'OA=OB=OC=R'],
 diameter:['直径两端点','Diameter endpoints',gbXY(2),'(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0'],
 circleDEF:['一般式','General',['D','E','F'],'x^2+y^2+Dx+Ey+F=0'],
 axes:['中心与半轴','Centre and axes',['h','k','a','b','angle'],''],
 eccAxes:['半轴与离心率','Axis and eccentricity',['h','k','a','e','angle'],'e=c/a,\\quad b=a\\sqrt{|1-e^2|}'],
 eccFoci:['两焦点与离心率','Foci and eccentricity',[...gbXY(2),'e'],'2c=|F_1F_2|,\\quad a=c/e'],
 eccLine:['焦点、准线与离心率','Focus, directrix and e',['x1','y1','A','B','C','e'],'PF=e\\,d(P,\\ell),\\quad\\ell:Ax+By+C=0'],
 foci:['两焦点与定长','Foci and distance',['x1','y1','x2','y2','length'],''],
 focusPoint:['两焦点与一点','Foci and point',gbXY(3),''],
 vertex:['顶点与焦距参数','Vertex and focal length',['h','k','a','angle'],'v^2=4pu'],
 vertexFocus:['顶点与焦点','Vertex and focus',gbXY(2),'VF=p'],
 directrix:['焦点与准线','Focus and directrix',['x1','y1','A','B','C'],'PF=d(P,Ax+By+C=0)'],
 general:['一般二次式','General quadratic',['A','B','C','D','E','F'],'Ax^2+Bxy+Cy^2+Dx+Ey+F=0'],
 five:['五点定曲线','Five points',gbXY(5),'Ax^2+Bxy+Cy^2+Dx+Ey+F=0']
};
function gbForms(kind){
 if(kind==='line')return ['slope','through','pointSlope','lineABC','intercepts','normal','horizontal','vertical'];
 if(kind==='circle')return ['radius','triple','diameter','circleDEF'];
 if(kind==='parabola')return ['vertex','vertexFocus','directrix','eccLine','general','five'];
 if(kind==='ellipse'||kind==='hyperbola')return ['axes','eccAxes','foci','eccFoci','focusPoint','eccLine','general','five'];
 return []
}
function gbFormLabel(key){return L(...gbFormDefs[key].slice(0,2))}
function gbPattern(kind,form){
 if(form==='axes')return 'u^2/a^2'+(kind==='hyperbola'?'-':'+')+'v^2/b^2=1';
 if(form==='foci'||form==='focusPoint')return (kind==='hyperbola'?'|PF_1-PF_2|':'PF_1+PF_2')+(form==='foci'?'=L':'=2a');
 return gbFormDefs[form][3]
}
function gbPoint(v,j){return {x:v['x'+j],y:v['y'+j]}}
const gbToAngle=(x,y)=>Math.atan2(y,x)*180/PI;
function gbLineData(l,ends){
 if(!l)throw Error(L('两点重合，不能确定唯一直线','Two distinct points are required'));
 return {kind:'line',m:l.vertical?0:l.k,c:l.c,vertical:!!l.vertical,...(ends?{ends}:{})}
}
function gbABC(A,B,C){
 if(!A&&!B)throw Error(L('A 和 B 不能同时为 0','A and B cannot both vanish'));
 return {k:B?-A/B:0,vertical:!B,c:-C/(B||A)}
}
function gbStandard(o){
 if(o.type==='line')return gbLineData({k:o.slope,c:o.intercept,vertical:o.vertical});
 const angle=o.type==='circle'?0:o.t*180/PI;
 return {kind:o.type,h:o.h,k:o.k,a:o.a,b:o.b??o.a,angle:(angle+540)%360-180,focus:true}
}
function gbQuadratic(t){
 const x=polynomial(t,'x',2);if(!x)return;
 const y=x.map(row=>polynomial(row,'y',2));
 if(y.some((row,i)=>!row||row.some((v,j)=>i+j>2&&v!==0)))return;
 return {A:y[2]?.[0]??0,B:y[1]?.[1]??0,C:y[0]?.[2]??0,D:y[1]?.[0]??0,E:y[0]?.[1]??0,F:y[0]?.[0]??0}
}
function gbExpand(o){
 const {A:p,B:q,C:r,D:s,c,s:t,h,k}=o;
 let A=p*c*c+q*t*t,B=2*(p-q)*c*t,C=p*t*t+q*c*c;
 const D=r*c-2*A*h-B*k,E=r*t-2*C*k-B*h,F=s+A*h*h+B*h*k+C*k*k-r*(c*h+t*k);
 return {A,B,C,D,E,F}
}
function gbPolyTree({A,B,C,D,E,F}){
 const terms=[[A,square('x')],[B,['*','x','y']],[C,square('y')],[D,'x'],[E,'y']];
 return sumTerm(terms.reduce((t,[a,u])=>!a?t:sumTerm(t,a<0?negTerm(mulTerm(-a,u)):mulTerm(a,u)),0),F)
}
// Solve the 5 by 6 homogeneous system after centring and scaling the
// points. The free coefficient need not be the constant (F can be zero).
function gbFive(v){
 const pts=Array.from({length:5},(_,i)=>gbPoint(v,i+1));
 const h=pts.reduce((s,p)=>s+p.x,0)/5,k=pts.reduce((s,p)=>s+p.y,0)/5;
 const r=Math.max(...pts.map(p=>Math.hypot(p.x-h,p.y-k)));
 const bad=()=>{throw Error(L('五点不能确定唯一的非退化圆锥曲线。请检查重合点与共线点。','These points do not specify one nondegenerate conic. Check repeated or collinear points.'))};
 if(!r)bad();
 const M=pts.map(p=>{const x=(p.x-h)/r,y=(p.y-k)/r;return [x*x,x*y,y*y,x,y,1]});
 const pivots=[];
 for(let j=0;j<6&&pivots.length<5;j++){
  const i=pivots.length;
  let n=i;
  for(let m=i+1;m<5;m++)if(abs(M[m][j])>abs(M[n][j]))n=m;
  if(abs(M[n][j])<2e-11)continue;
  [M[n],M[i]]=[M[i],M[n]];
  const u=M[i][j];M[i]=M[i].map(t=>t/u);
  for(let m=0;m<5;m++)if(m!==i){
   const u=M[m][j];M[m]=M[m].map((t,s)=>t-u*M[i][s])
  }
  pivots.push(j)
 }
 if(pivots.length!==5)bad();
 const free=[0,1,2,3,4,5].find(i=>!pivots.includes(i));
 const q=[0,0,0,0,0,0];q[free]=1;pivots.forEach((j,i)=>q[j]=-M[i][free]);
 const [A,B,C,D,E,F]=q.map(t=>abs(t)<1e-12?0:t);
 const det=4*A*C*F+B*D*E-A*E*E-C*D*D-F*B*B;
 if(abs(det)<1e-12*Math.max(...q.map(abs))**3)bad();
 const o=conicData(gbPolyTree({A,B,C,D,E,F}));
 if(!o||o.type==='line')bad();
 const data=gbStandard(o);
 data.h=h+r*data.h;data.k=k+r*data.k;data.a*=r;data.b*=r;
 return data
}
function gbSolve(kind,form,v){
 const P=gbPoint(v,1),Q=gbPoint(v,2),T=gbPoint(v,3);
 const {A,B,C,D,E,F,m,c,angle=0}=v;
 const curve=(h,k,a,b=a,angle=0,kindOut=kind)=>{
  if(!(a>0&&b>0))throw Error(L('半径、半轴和焦距参数须大于 0','Radii, axes and focal lengths must be positive'));
  return {kind:kindOut,h,k,a,b,angle,focus:true}
 };
 const bisect=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
 const mid=bisect(P,Q),d=locDist(P,Q),axis=gbToAngle(Q.x-P.x,Q.y-P.y);
 switch(form){
  case 'slope':return gbLineData({k:m,c});
  case 'through':return gbLineData(planeLine(P,Q),[P,Q]);
  case 'pointSlope':return gbLineData({k:m,c:P.y-P.x*m});
  case 'normal':{
   const t=angle*PI/180,x=niceZero(Math.cos(t)),y=niceZero(Math.sin(t));
   return gbLineData(gbABC(-y,x,P.x*y-P.y*x))
  }
  case 'lineABC':return gbLineData(gbABC(A,B,C));
  case 'horizontal':return gbLineData({k:0,c});
  case 'vertical':return gbLineData({vertical:true,c});
  case 'intercepts':
   if(!v.u||!v.v)throw Error(L('两个截距都须非零','Both intercepts must be nonzero'));
   return gbLineData({k:-v.v/v.u,c:v.v});
  case 'radius':return curve(v.h,v.k,v.a);
  case 'diameter':return curve(mid.x,mid.y,d/2);
  case 'triple':{
   const x=Q.x-P.x,y=Q.y-P.y,u=T.x-P.x,w=T.y-P.y,r=locDist(P,T),den=2*(x*w-u*y);
   if(abs(den)<=1e-12*d*r)throw Error(L('三点共线或重合，无法确定唯一的圆','Collinear or repeated points do not determine a unique circle'));
   const i=(d*d*w-r*r*y)/den,j=(x*r*r-u*d*d)/den;
   return curve(niceZero(P.x+i),niceZero(P.y+j),Math.hypot(i,j))
  }
  case 'circleDEF':{
   const sq=(D*D+E*E)/4-F;
   if(sq<=0)throw Error(sq===0?L('半径为零，退化为一点','Zero radius gives a single point'):L('半径平方为负，无实点','Negative radius squared gives no real points'));
   return curve(-D/2,-E/2,Math.sqrt(sq))
  }
  case 'axes':return curve(v.h,v.k,v.a,v.b,angle);
  case 'eccAxes':case 'eccFoci':{
   const {e}=v,hyp=kind==='hyperbola';
   if(hyp?!(e>1):!(e>0&&e<1))throw Error(hyp?L('双曲线的离心率必须大于 1','A hyperbola needs e > 1'):L('椭圆的离心率需满足 0 < e < 1','An ellipse needs 0 < e < 1'));
   const fromFoci=form==='eccFoci';
   if(fromFoci&&d<1e-10)throw Error(L('两个焦点不能重合','The foci must be distinct'));
   const a=fromFoci?d/(2*e):v.a,b=a*Math.sqrt(abs((1-e)*(1+e)));
   return fromFoci?curve(mid.x,mid.y,a,b,axis):curve(v.h,v.k,a,b,angle)
  }
  case 'eccLine':{
   const {e}=v;
   if(!(e>0))throw Error(L('离心率必须大于 0','Use positive eccentricity'));
   const foot=lineFoot(P,normalLine(gbABC(A,B,C))),d=locDist(P,foot);
   if(d<1e-10)throw Error(L('焦点不能在准线上','The focus must lie off the directrix'));
   if(e===1)return gbSolve('parabola','directrix',v);
   // In coordinates measured from the foot toward the focus,
   // (u-d)^2 + v^2 = e^2 u^2 has centre u = d/(1-e^2).
   const m=(1-e)*(1+e),x=P.x-foot.x,y=P.y-foot.y,a=e*d/abs(m);
   return curve(foot.x+x/m,foot.y+y/m,a,a*Math.sqrt(abs(m)),gbToAngle(x,y),e<1?'ellipse':'hyperbola')
  }
  case 'vertex':return curve(v.h,v.k,v.a,v.a,angle);
  case 'foci':case 'focusPoint':{
   const hyp=kind==='hyperbola';
   const length=form==='foci'?v.length:abs(locDist(P,T)+(hyp?-1:1)*locDist(Q,T));
   if(hyp?length<=1e-12||length>=d-1e-12:length<=d+1e-12)
    throw Error(hyp?L('距离差的绝对值须大于零且小于两焦点间距','The absolute difference must be positive and less than the focal separation'):L('距离和须大于两焦点间距','The sum must exceed the focal separation'));
   const a=length/2;
   return curve(mid.x,mid.y,a,Math.sqrt(abs((length-d)*(length+d)))/2,axis,!d?'circle':kind)
  }
  case 'vertexFocus':return curve(P.x,P.y,d,d,axis);
  case 'directrix':{
   const foot=lineFoot(P,normalLine(gbABC(A,B,C))),V=bisect(P,foot),a=locDist(P,V);
   if(a<1e-12)throw Error(L('焦点不能在准线上','The focus must lie off the directrix'));
   return curve(V.x,V.y,a,a,gbToAngle(P.x-V.x,P.y-V.y))
  }
  case 'five':return gbFive(v);
  case 'general':{
   const q=conicData(gbPolyTree(v));
   if(!q||q.type==='line')throw Error(L('当前二次式退化或没有实曲线，可用公式输入查看原式','Degenerate or empty conic. Use equation input to plot the original relation.'));
   return gbStandard(q)
  }
 }
 throw Error(L('请选择绘制方法','Choose a construction'))
}
function gbCheckData(v){
 if(!v||Object.values(v).some(t=>typeof t==='number'&&(!finite(t)||abs(t)>1e7)))throw Error(L('参数超出可绘制范围','Values are outside the plotting range'));
 return v
}
function gbFromData(v){
 return v.kind==='line'?{line:{k:v.m,c:v.c,vertical:v.vertical},item:v}:
  {conic:gbConic(v.kind,v.h,v.k,v.a,v.b,v.angle),item:v}
}
function gbDefault(kind){
 const a={circle:3,ellipse:4,hyperbola:2,parabola:1}[kind]||1;
 return kind==='line'?{kind,m:.5,c:1,vertical:false}:{kind,h:0,k:0,a,b:kind==='ellipse'?3:kind==='hyperbola'?1.5:a,angle:0,focus:true}
}
function gbArgs(node,form){
 const {conic:o,line:l,item}=node;
 function pts(...q){return Object.fromEntries(q.flatMap(({x,y},j)=>[['x'+(j+1),x],['y'+(j+1),y]]))}
 if(l){
  const {k:m,c,vertical}=l;
  const P=vertical?{x:c,y:0}:{x:0,y:c};
  if(form==='vertical'||form==='horizontal')return {c};
  if(form==='through')return pts(...(item.ends||[-2,2].map(t=>vertical?{x:c,y:t}:{x:t,y:m*t+c})));
  if(form==='normal')return {...pts(P),angle:vertical?90:Math.atan(m)*180/PI};
  if(form==='lineABC')return vertical?{A:1,B:0,C:-c}:{A:m,B:-1,C:c};
  if(vertical)return;
  if(form==='pointSlope')return {...pts(P),m};
  if(form==='intercepts')return m&&c?{u:-c/m,v:c}:undefined;
  if(form==='slope')return {m,c};
  return
 }
 if(!o)return;
 const {h,k,a,b,t,fs,toWorld,par,hyp}=o,angle=t*180/PI;
 const major=hyp||a>=b?a:b,C={x:h,y:k};
 const first=toWorld(a,0),second=toWorld(-a,0),third=toWorld(0,b);
 switch(form){
  case 'radius':return {h,k,a};
  case 'axes':return {h,k,a,b,angle};
  case 'eccAxes':case 'eccFoci':case 'eccLine':{
   if(par)return {...gbArgs(node,'directrix'),e:1};
   if(fs.length!==2)return;
   const e=locDist(fs[0],fs[1])/(2*major),tall=!hyp&&b>a;
   if(form==='eccAxes')return {h,k,a:major,e,angle:gbMod(angle+(tall?90:0)+180,360)-180};
   if(form==='eccFoci')return {...pts(...fs),e};
   const A=tall?-o.s:o.c,B=tall?o.c:o.s;
   return {...pts(fs[hyp?1:0]),A,B,C:-A*h-B*k+(hyp?-1:1)*major/e,e}
  }
  case 'vertex':return {h,k,a,angle};
  case 'triple':return pts(first,third,second);
  case 'diameter':return pts(first,second);
  case 'circleDEF':return {D:-2*h,E:-2*k,F:h*h+k*k-(node.circleInfo?.r2??a*a)};
  case 'vertexFocus':return pts(C,fs[0]);
  case 'directrix':return {...pts(fs[0]),A:o.c,B:o.s,C:a-h*o.c-k*o.s};
  case 'foci':return {...pts(fs[0]||C,fs[1]||C),length:2*major};
  case 'focusPoint':return pts(fs[0]||C,fs[1]||C,hyp?toWorld(a*1.25,b*.75):toWorld(a*.6,b*.8));
  case 'general':return gbExpand(o);
  case 'five':return par?pts(...[-2,-1,0,1,2].map(t=>toWorld(a*t*t,2*a*t))):
   hyp?pts(first,second,toWorld(1.25*a,.75*b),toWorld(1.25*a,-.75*b),toWorld(-1.25*a,.75*b)):
   pts(first,third,second,toWorld(0,-b),toWorld(.6*a,.8*b))
 }
}
function gbPack(kind,form,args){
 const v=gbCheckData(gbSolve(kind,form,args));
 if(!['radius','axes','vertex','slope','vertical','horizontal'].includes(form))Object.assign(v,{form,args:{...args},basis:kind});
 return v
}
function gbItemPath(item){return 'board.items.'+S.board.items.indexOf(item)+'.'}
function gbEffective(n){return n.line?'line':n.conic?.type||n.item.kind}
function gbMethod(n){
 return n.item.form||(n.model?'source':n.line?.vertical?'vertical':n.line?.k===0&&!n.item.asSlope?'horizontal':gbForms(n.item.kind)[0])
}
function gbReplace(n,data,remember=false){
 const i=S.board.items.indexOf(n.item),old=n.item;
 const {id,color,dash,width,hidden,locked,clipTo}=old;
 const newItem={id,color,dash,width,hidden,locked,...data};
 if(old.demo&&data.kind!=='line'&&(data.kind===old.kind||remember))newItem.demo=old.demo;
 if(id<=2)newItem.local=true;
 if(clipTo&&data.kind==='line')newItem.clipTo=clipTo;
 if(remember){
  if(old.construction&&!data.form&&data.kind===old.kind&&!data.construction)newItem.construction=old.construction;
  if(n.model)newItem.family={kind:'implicit',raw:old.raw,p:{...old.p},tune:{...old.tune},level:old.level,focus:old.focus!==false};
  else if(old.family&&data.kind!=='implicit')newItem.family=old.family;
  if(typeof n.data.focus==='boolean'&&data.kind!=='line')newItem.focus=n.data.focus
 }
 if(data.kind!=='implicit'&&!['ellipse','circle'].includes(data.kind))for(const it of S.board.items)if(it.clipTo===id)delete it.clipTo;
 S.board.items[i]=newItem;
 S.board.selected=id;S.board[data.kind==='line'?'line':'curve']=id;
 if(data.kind!==old.kind)S.tool=data.kind==='line'?'line':'shift';
 return newItem
}
function gbSwitchForm(form){
 const n=gbCurrent();if(!n||gbLocked(n.item)||form===gbMethod(n))return;
 const kind=gbEffective(n),o=n.conic;
 let v;
 try{
  if(form==='source')v=n.item.family;
  else if(!n.problem&&(n.line||o)){
   if(form==='horizontal'&&(n.line?.vertical||n.line?.k!==0))throw Error(L('这条直线不水平','The line is not horizontal.'));
   if(form==='vertical'&&n.line&&!n.line.vertical)throw Error(L('这条线不竖直，不能等价改写为 x = 常数','A nonvertical line cannot be written as x = const.'));
   const args=gbArgs(n,form);
   if(!args)throw Error(L('当前直线不具备此形式的条件','This form is undefined for this line'));
   v=gbPack(kind,form,args);
   if(form==='slope'&&n.line?.k===0)v.asSlope=true
  }
  if(!v)throw Error(L('请先恢复有效参数','Restore valid parameters first'));
  saveUndo();gbReplace(n,v,true);render()
 }catch(e){toast(e.message);paintPanel()}
}
function gbRefreshArgs(node){
 const {item,data:v}=node;
 if(!item.form)return;
 const stamp=JSON.stringify(item.args);
 if(node.argStamp===stamp)return;
 node.argStamp=stamp;node.sig=null;node.problem=null;node.single=null;
 try{
  const val=gbCheckData(gbSolve(item.basis,item.form,item.args));
  item.kind=val.kind;delete val.kind;delete val.focus;
  Object.assign(v,val);
  if(!val.ends)delete item.ends
 }catch(e){
  node.problem=e.message;node.conic=node.line=node.field=null;
  node.tex=gbPattern(item.basis,item.form);
  if(item.form==='circleDEF'){
   const {D,E,F}=item.args;
   if((D*D+E*E)/4===F)node.single={x:-D/2,y:-E/2};
   node.tex=shortExpr(gbPolyTree({A:1,B:0,C:1,D,E,F}))+'=0'
  }
 }
}
function gbSyncArgs(node){
 const {item}=node;
 if(!item.form)return;
 const args=gbArgs(node,item.form);
 if(args){
  item.args=args;node.argStamp=JSON.stringify(args)
 }else{
  delete item.args;delete item.form;delete item.basis
 }
}
function gbAssertArgs(item,bad){
 if(item.form){
  if(!gbForms(item.basis).includes(item.form)||!item.args||typeof item.args!=='object'||Array.isArray(item.args))bad();
  for(const k of gbFormDefs[item.form][2])if(!finite(item.args[k])||abs(item.args[k])>1e7)bad();
  if((item.basis==='line')!==(item.kind==='line'))bad()
 }
 if(item.family){
  const v=item.family;
  if(v.kind!=='implicit'||typeof v.raw!=='string'||v.family||!finite(v.level))bad();
  for(const a of [v.tune,v.p])if(!a||typeof a!=='object'||Array.isArray(a)||!Object.values(a).every(finite))bad();
  gbBuildImplicit(structuredClone(v))
 }
}
