'use strict';
// A symbolic completing-the-square step is only valid when the leading
// coefficient is a nonzero constant and there is no xy term.
function gbCircleInfo(tree){
 const v=gbQuadratic(tree);if(!v)return;
 const {A,B,C,D,E,F}=v,j=rawNum(A);
 if(!finite(j)||!j||rawNum(B)!==0||j!==rawNum(C))return;
 const h=mulTerm(-.5/j,D),k=mulTerm(-.5/j,E);
 const sq=sumTerm(sumTerm(square(h),square(k)),mulTerm(-1/j,F));
 const letters=[...params].filter(n=>dependsOn(tree,n));
 if(!letters.length){
  const x=rawNum(h),y=rawNum(k),r2=x*x+y*y-rawNum(F)/j;
  if(finite(x+y+r2))return {x,y,r2};
  return
 }
 if(letters.length!==1)return;
 const name=letters[0];
 const poly=t=>polynomial(t,name,2)?.map(rawNum),p=poly(h),q=poly(k),r=poly(sq);
 if(!p||!q||!r||![...p,...q,...r].every(finite))return;
 function simplify(a){
  return a.reduceRight((t,u,i)=>u?sumTerm(t,u<0?negTerm(mulTerm(-u,powerTerm(name,i))):mulTerm(u,powerTerm(name,i))):t,0)
 }
 const H=simplify(p),K=simplify(q),R=simplify(r);
 const sub=(x,t)=>t===0?x:sumTerm(x,negTerm(t));
 const tex=shortExpr(sumTerm(square(sub('x',H)),square(sub('y',K))))+'='+shortExpr(R);
 const [a=0,b=0,c=0]=r;
 const zeros=geoRoots(c,b,a).sort((x,y)=>x-y);
 const root=x=>texNum(niceZero(x),8);
 const all=name+'\\in\\mathbb R',empty='\\varnothing';
 let domain,exact=true;
 if(c){
  if(zeros.length===2){
   const [l,u]=zeros.map(root);
   domain=c>0?name+'<'+l+'\\quad\\text{'+L('或','or')+'}\\quad '+name+'>'+u:l+'<'+name+'<'+u
  }else if(zeros.length)domain=c>0?name+'\\ne '+root(zeros[0]):empty;
  else domain=c>0?all:empty
 }else if(b)domain=name+(b>0?'>':'<')+root(-a/b);
 else domain=a>0?all:empty;
 if(zeros.some(v=>abs(v-+fmt(v,8))>2e-12))exact=false;
 return {name,tex,domain,exact,zeros,center:'O=('+shortExpr(H)+','+shortExpr(K)+')',condition:'R^2='+shortExpr(R)+'>0'}
}
function gbDegenerate(node){
 const c=gbCircleInfo(node.tree);if(!c||!finite(c.r2))return;
 node.circleInfo=c;
 if(node.symbolic?.zeros.some(x=>abs(node.data.p[node.symbolic.name]-x)<=Number.EPSILON*8*Math.max(1,abs(x))))c.r2=0;
 if(c.r2>0)return;
 if(c.r2===0)node.single={x:c.x,y:c.y};
 node.problem=c.r2<0?L('R² < 0，无实点','R² < 0. No real points.'):L('R² = 0，退化为一点','R² = 0. The circle degenerates to a point.');
 node.conic=null
}
function gbFamilyNote(node){
 const info=node.symbolic;
 let note=node.problem?result(esc(node.problem)+(node.single?' '+coordText(node.single.x,node.single.y,5):''),true):'';
 if(!info)return note;
 const c=node.circleInfo;
 const buttons=info.zeros.filter(x=>finite(x)&&abs(x)<=1e7).map(x=>button('gbBound:'+niceZero(x),'',info.name+' = '+pretty(x,6),'tiny-action')).join('');
 return '<div class="gb-complete"><strong>'+L('配方与取值范围','Complete the square')+'</strong>'+formula(info.tex)+formula(info.center)+
 (c?'<div class="small">'+L('当前圆心 ','Centre ')+coordText(c.x,c.y,5)+'　R² = '+pretty(c.r2,6)+'</div>':'')+
 note+'<div class="small">'+L('表示非退化圆时','For a nondegenerate circle')+'</div>'+formula(info.condition)+
 (info.exact?'':'<small>'+L('边界为近似值','Approximate endpoints')+'</small>')+formula(info.domain)+(buttons?row(buttons,'gb-bounds'):'')+'</div>'
}
function gbEquationSummary(n){
 const kind=gbEffective(n),o=n.conic,l=n.line,form=gbMethod(n),v=n.item.args;
 const num=t=>texNum(t,6),sub=(x,t)=>shortExpr(sumTerm(x,-t));
 if(n.problem)return n.tex;
 if(n.model)return shortExpr(sumTerm(n.model.ast,-n.data.level))+'=0';
 if(!v)return n.tex;
 if(form==='general'||form==='circleDEF')return shortExpr(gbPolyTree(form==='general'?v:{...v,A:1,B:0,C:1}))+'=0';
 if(form==='lineABC')return shortExpr(gbPolyTree({A:0,B:0,C:0,D:v.A,E:v.B,F:v.C}))+'=0';
 if(form==='pointSlope')return sub('y',v.y1)+'='+num(v.m)+'('+sub('x',v.x1)+')';
 if(form==='intercepts')return '\\frac{x}{'+num(v.u)+'}+\\frac{y}{'+num(v.v)+'}=1';
 if(form==='through')return '('+sub('y',v.y1)+')('+num(v.x2-v.x1)+')=('+sub('x',v.x1)+')('+num(v.y2-v.y1)+')';
 if(form==='normal')return '('+sub('y',v.y1)+')\\cos('+num(v.angle)+'^\\circ)=('+sub('x',v.x1)+')\\sin('+num(v.angle)+'^\\circ)';
 if(form==='diameter')return '('+sub('x',v.x1)+')('+sub('x',v.x2)+')+('+sub('y',v.y1)+')('+sub('y',v.y2)+')=0';
 if(form==='foci'||form==='focusPoint')return (kind==='hyperbola'?'|PF_1-PF_2|':'PF_1+PF_2')+'='+num(v.length??2*o.a);
 if(form==='eccAxes'||form==='eccFoci')return 'e='+num(v.e)+',\\quad a='+num(o.a)+',\\quad b='+num(o.b)+',\\quad c='+num(v.e*o.a);
 if(form==='eccLine')return 'PF='+num(v.e)+'\\,d(P,\\ell),\\quad\\ell:\\;'+shortExpr(gbPolyTree({A:0,B:0,C:0,D:v.A,E:v.B,F:v.C}))+'=0';
 if(form==='vertexFocus'||form==='directrix')return 'PF=d(P,\\ell)';
 return n.tex
}
function gbLiveTex(node){
 const tex=gbEquationSummary(node);
 const standard=node.line?gbLineTex(node.line):node.conic?.tex;
 const changed=standard&&tex!==standard;
 return formula(tex)+(changed?'<div class="gb-equals">'+I('chevron-down',14)+L('等价式','Equivalent form')+'</div>'+formula(standard):'')
}
function gbMethodArgs(item,kind,form){
 const q=item?.form===form&&item.args;
 if(q)return q;
 if(form==='eccLine'){
  if(kind==='ellipse')return {x1:-1,y1:0,A:1,B:0,C:4,e:.5};
  if(kind==='hyperbola')return {x1:4,y1:0,A:1,B:0,C:-1,e:2}
 }
 const v=gbDefault(kind);
 if(['eccAxes','eccFoci','foci','focusPoint'].includes(form)){
  if(kind==='ellipse')Object.assign(v,{a:5,b:4});
  if(kind==='hyperbola')Object.assign(v,{a:4,b:3})
 }
 return gbArgs(gbFromData(v),form)
}
function gbFormulaPreview(s,target){
 const rows=gbInputRows(s);
 if(target&&rows.length!==1)throw Error(L('编辑时请只输入一个方程','Edit one equation at a time'));
 const entries=rows.map(raw=>{
  const parsed=gbParse(raw),v=gbConvertEquation(raw,target);
  let label=gbKindLabel(v.kind),extra='';
  if(v.kind==='implicit'){
   const m=gbBuildImplicit(v),c=conicData(m.num),family=gbCircleInfo(m.ast);
   if(family?.name){label=gbKindLabel('circle');extra=formula(family.tex)}
   else if(c)label=gbKindLabel(c.type);
   else if(family&&family.r2<=0)label=family.r2?L('无实点','No real points'):L('一点','Single point');
   if(m.letters.length)label+=' · '+m.letters.join(', ')
  }
  return {v,html:'<div class="gb-preview"><b>'+esc(label)+'</b>'+formula(parsed.tex)+extra+'</div>'}
 });
 return {entries,html:'<div class="gb-previews">'+entries.map(v=>v.html).join('')+'</div>'}
}
function gbInputRows(s){
 const a=s.split(/[\n;；]+/).map(x=>x.trim()).filter(Boolean);
 if(!a.length||a.length>12)throw Error(L('一次可输入 1 至 12 个方程，每行一条','Enter 1 to 12 equations, one per line'));
 return a
}
function gbFinish(raw,solo=false){
 const target=gbNode(editSpec.gbId);
 try{
  const {entries}=gbFormulaPreview(raw,target?.item);
  if(!solo&&!target&&S.board.items.length+entries.length>48)throw Error(L('画板最多容纳 48 个图形','A board holds at most 48 objects'));
  saveUndo();
  if(solo){S.board={...gbDefaults(S),items:[]};S.showLine=true;S.custom=true}
  for(const {v} of entries){
   if(target)gbReplace(target,v);
   else gbInsert(v)
  }
  modal.close();render(true);if(solo&&entries.length>1&&compiled.gb.some(n=>n.conic))gbFit(true);else gbBringIntoView(gbCurrent())
 }catch(e){toast(e.message)}
}
// Textbook templates with indexed points or capital E and F are parsed
// before ordinary variables are lowercased (lowercase e is Euler's number).
function gbTextbook(source,previous){
 const clean=source.replace(/\s|\*|·|\\cdot|\\left|\\right/g,'').replace(/[−—–]/g,'-').replaceAll('²','^2').replace(/_\{?(\d)\}?/g,'$1').replaceAll('^{2}','^2');
 const form=(kind,key,args,tex)=>{
  if(previous?.form===key)args={...args,...previous.args};
  const v=gbPack(kind,key,args);
  return {given:v,used:[],tex:tex||gbPattern(kind,key)}
 };
 if(/^x\^2\+y\^2\+Dx\+Ey\+F(?:=0)?$/i.test(clean))return form('circle','circleDEF',{D:-2,E:2,F:-7});
 if(/^Ax\^2\+Bxy\+Cy\^2\+Dx\+Ey\+F(?:=0)?$/i.test(clean))return form('ellipse','general',{A:1,B:0,C:2,D:0,E:0,F:-9});
 if(/^Ax\+By\+C(?:=0)?$/i.test(clean))return form('line','lineABC',{A:1,B:-2,C:2});
 if(/^y-y[01]=[km]\(x-x[01]\)$/i.test(clean)){
  const letter=clean.includes('k')?'k':'m';
  return form('line','pointSlope',{x1:1,y1:2,m:.5},'y-y_1='+letter+'(x-x_1)')
 }
 if(['(y-y1)/(y2-y1)=(x-x1)/(x2-x1)','(x-x1)/(x2-x1)=(y-y1)/(y2-y1)','(y-y1)(x2-x1)=(x-x1)(y2-y1)'].includes(clean))return form('line','through',{x1:-2,y1:-1,x2:2,y2:2});
 if(/^(?:x\/a\+y\/b|\\frac\{x\}\{a\}\+\\frac\{y\}\{b\})=1$/.test(clean))return form('line','intercepts',{u:4,v:2},'x/a+y/b=1')
}
function gbDirectForm(o,source){
 const eq=unwrapTex(source.split('=')[0]).replace(/\s/g,'');
 const lhs=source.split('=')[0],rhs=source.split('=')[1];
 if(!rhs||o.type!=='line'||o.vertical)return;
 try{
  const left=polynomial(parseMath(lhs),'y',1),q=parseMath(rhs);
  if(left?.[1]===1&&isOp(q,'*')&&isOp(q[2],'+','-')&&eq!=='y'){
   const a=polynomial(q[2],'x',1),x=-rawNum(a[0]),y=-rawNum(left[0]);
   if(a[1]===1&&finite(x+y))return gbPack('line','pointSlope',{x1:x,y1:y,m:o.slope})
  }
  const raw=parseMath(lhs);
  if(isOp(raw,'+')&&isOp(raw[1],'/')&&isOp(raw[2],'/')&&o.slope&&o.intercept){
   return gbPack('line','intercepts',{u:-o.intercept/o.slope,v:o.intercept})
  }
 }catch{}
}
