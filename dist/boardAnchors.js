'use strict';
// A slot describes a geometric role in the source object's own axes.
// Drawing and binding use the same points. The hidden flag affects only
// discovery, so hiding a guide or a source never freezes its dependants.
function gbConicMarks(n){
 const o=n.conic,marks=[];
 function put(slot,p,kind,label,on,weight,base='',hidden=false){
  marks.push({slot,p,kind,label,on,weight,base,hidden})
 }
 gbDefiningPoints(n).forEach((p,i)=>{
  const role=p.label.startsWith('F')?L('给定焦点','Given focus'):p.label==='V'?L('给定顶点','Given vertex'):L('给定点','Given point');
  put('given'+(i+1),p,'given',role,false,3,p.label)
 });
 if(!o)return marks;
 if(n.relation)put('probe',n.relation.P,'probe',L('定义动点','Moving point'),true,7,'P',!n.item.demo.definition);
 if(o.par){
  put('vertex0',o.toWorld(0,0),'vertex',L('顶点','Vertex'),true,4,'V');
  const hidden=n.data.focus===false;
  put('directrix0',o.toWorld(-o.a,0),'directrix',L('准线与轴交点','Axis and directrix'),false,4,'',hidden);
  for(const [i,s] of [-1,1].entries())put('latus'+i,o.toWorld(o.a,2*s*o.a),'latus',locusLabel('latus'),true,4,'',hidden)
 }else{
  put('center',o.toWorld(0,0),'center',o.circ?L('圆心','Centre'):L('中心','Centre'),false,5,'O');
  const vertices=[[-o.a,0],[o.a,0],...(o.hyp?[]:[[0,-o.b],[0,o.b]])];
  vertices.forEach(([x,y],i)=>put('vertex'+i,o.toWorld(x,y),'vertex',o.circ?L('圆的轴端点','Cardinal point'):locusLabel('vertex'),
   true,4,(o.circ?'E':'V')+gbIndex(i+1)))
 }
 o.fs.forEach((p,i)=>put('focus'+i,p,'focus',L('焦点','Focus'),false,5,o.fs.length===1?'F':'F'+gbIndex(i+1)));
 return marks
}
function gbSourceKey(ref,index=ref.index){
 const a={id:ref.a};
 return ref.b==null?gbPointKey(a,ref.slot):gbPairKey({a,b:{id:ref.b}},ref.slot||'cross'+index)
}
function gbSourceIds(ref){return ref.b==null?[ref.a]:[ref.a,ref.b]}
function gbSourceValid(ref,byId){
 if(!ref||typeof ref!=='object'||Array.isArray(ref))return false;
 const a=byId.get(ref.a),b=byId.get(ref.b),s=ref.slot;
 if(!a||a.kind==='join'||ref.a===ref.b)return false;
 if(s===undefined){
  // Original 1.9.1 intersection files have an index and no slot.
  return b&&!['point','join'].includes(b.kind)&&a.kind!=='point'&&
   Number.isSafeInteger(ref.index)&&ref.index>=0&&ref.index<4096&&
   (ref.roots==null||Array.isArray(ref.roots)&&ref.roots.length>=1&&ref.roots.length<=4&&
    ref.roots.every(p=>p&&finite(p.x)&&finite(p.y)&&(p.missing==null||typeof p.missing==='boolean')))
 }
 if(typeof s!=='string'||ref.index!==undefined||ref.roots!==undefined)return false;
 if(s==='fixed'||a.kind==='point')return s==='fixed'&&a.kind==='point'&&ref.b===undefined;
 // An equation may change type later. An unavailable slot pauses the line.
 if(ref.b!==undefined)return b&&!['point','join'].includes(b.kind)&&/^(mid|arc[01])$/.test(s);
 return /^(center|focus[01]|vertex[0-3]|given[1-5]|probe|directrix0|latus[01]|single|[xy]Axis[01]?)$/.test(s)
}
function gbSingleSource(n,s){
 if(s==='fixed')return n.fixed;
 if(s==='single')return n.single;
 if(s.includes('Axis')){
  const axis={vertical:s[0]==='y',k:0,c:0};
  if(s.length===5&&n.line)return planeMeet(normalLine(n.line),normalLine(axis));
  if(s.length===6&&n.conic){
   const cut=gbCut(n.conic,axis);
   return cut.hits[cut.tangent?0:+s[5]]
  }
  return
 }
 return n.marks?.find(q=>q.slot===s)?.p
}
function gbPairSource(ref,view){
 const a=gbNode(ref.a),b=gbNode(ref.b);
 if(!a.conic||!b.line)return;
 const {hits}=gbCachedPair(a,b,view);
 if(hits.length!==2)return;
 const [p,q]=hits;
 if(ref.slot==='mid')return {x:(p.x+q.x)/2,y:(p.y+q.y)/2};
 if(a.conic.circ)return gbArcMids(a.conic,p,q)[+ref.slot[3]]
}
function gbSourceLabel(ref,key){
 const a=gbNode(ref.a),s=ref.slot;
 let label,base='';
 if(s==='fixed'){label=L('定点','Fixed point');base='P'}
 else if(!s){label=L('交点','Intersection');base=gbKey(ref.index)}
 else if(s==='mid'){label=L('弦中点','Chord midpoint');base='M'}
 else if(s.startsWith('arc')){label=L('弧中点','Arc midpoint');base=s==='arc0'?'D':'E'}
 else if(s.includes('Axis'))label=locusLabel(s[0]==='y'?'axisY':'axisX');
 else if(s==='single')label=L('退化点','Single point');
 else{
  const mark=a?.marks?.find(m=>m.slot===s);
  label=mark?.label||gbName(a);base=mark?.base||''
 }
 const record=cache.gb?.records.get(key);
 const name=S.board.tags[key]?.name||(record?.q.key===key?record.q.pointName:record?.base)||base;
 return (record?.role||label)+(name?' '+name:'')
}
