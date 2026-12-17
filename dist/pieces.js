'use strict';
// A cases node alternates expression and condition, with an optional final fallback.
// A point outside every branch stays undefined. Never evaluate an inactive branch.
const relationOps=new Set(['<','<=','>','>=','==','!=']);
const otherwiseRow=s=>/^(?:else|otherwise|other|其他|其它|其余|其他情况|其余情况|否则)$/i.test(s.trim());
const hasRelation=s=>/(?:[<>≤≥≠]|\\(?:le|ge|ne|lt|gt|in)\b|\\(?:geq|leq|neq|leqslant|geqslant)|[!=]=|(?:^|[\s,，:：;；&({])x\s*=|∈)/i.test(s);
function piecesSource(text){
 const s=text.replace(/^\s*\$*/,'').replace(/\$*\s*$/,'').replace(/^\\\[|\\\]$/g,'').replace(/^\s*(?:y|[a-z]\s*\(\s*x\s*\))\s*=(?!=)/i,'').trim();
 if(/^(?:cases|piecewise|分段)\s*[\{(]|\\begin\s*\{(?:d?cases|array)\}/i.test(s))return s;
 if(/[;；\n:：]/.test(s)&&hasRelation(s))return s;
 if(hasRelation(s)&&splitTop(s,',，').length===2)return s;
 return ''
}
function splitTop(s,delimiter){
 let depth=0,last=0,parts=[];
 for(let i=0;i<s.length;i++){
  if('([{'.includes(s[i]))depth++;
  if(')]}'.includes(s[i]))depth--;
  if(depth===0&&delimiter.includes(s[i])){
   parts.push(s.slice(last,i).trim());last=i+1
  }
 }
 parts.push(s.slice(last).trim());
 return parts
}
function rawRows(s){
 const rows=[];
 function pair(a,b){
  a=(a||'').trim();b=(b||'').trim();
  if((hasRelation(a)||otherwiseRow(a))&&!hasRelation(b)&&!otherwiseRow(b))[a,b]=[b,a];
  return [a,b]
 }
 s=s.trim().replace(/^\\left\s*\\\{(?!\s*\\begin)([\s\S]+)\\right\s*\\\}$/,'{$1}')
  .replace(/\\(?:left|right)\s*\\?[{}.](?=\s*\\begin|\s*$)/g,'')
  .replace(/\\begin\s*\{(?:d?cases|array)\}(?:\{[lcr| ]+\})?|\\end\s*\{(?:d?cases|array)\}/g,'')
  .replace(/\\(?:text|mathrm)\s*\{\s*(if|otherwise|else|当|若|其他|其它|其余|否则|其他情况|其余情况)\s*\}/gi,' $1 ')
  .replace(/\\(?:quad|qquad|displaystyle)\b/g,' ').replace(/\\[,;!]/g,' ')
  .replace(/[；]/g,';').replace(/，/g,',').replace(/：/g,':').replace(/＝/g,'=')
  .replace(/(,|&)\s*(?:if\b(?!\s*\()|当|若)\s*/gi,'$1').trim();
 s=s.replace(/^\\(?:left\s*\\)?\{/,'{').replace(/\\(?:right\s*\\)?\}$/,'}');
 const wrapper=s.match(/^(?:piecewise|cases|分段)\s*([({])([\s\S]*)[)}]$/i);
 if(wrapper)s=wrapper[2].trim();
 // In pasted cases the first brace may start a power and the last close
 // a fraction. Only strip braces surrounding the whole list of branches.
 else if(s.startsWith('{')&&s.endsWith('}')&&splitTop(s,'&,;:\n').length===1)s=s.slice(1,-1).trim();
 // Also accept condition:value blocks and compact conditional expressions.
 if(!wrapper&&!/[;\n]/.test(s)){
  const parts=splitTop(s,'?:');
  if(s.includes('?')&&parts.length>=3&&parts.length%2===1){
   for(let k=0;k<parts.length-1;k+=2)rows.push([parts[k+1],parts[k]]);
   rows.push([parts.at(-1),'otherwise'])
  }else if(s.includes(':')){
   const branches=splitTop(s,',');
   if(branches.length>1&&branches.slice(0,-1).every(v=>splitTop(v,':').length===2)){
     if(!branches.at(-1).includes(':'))branches[branches.length-1]+=',otherwise';
     s=branches.join(';')
   }
  }
 }
 if(rows.length){/* already split at each conditional */}
 else if(wrapper&&!/[;:\n]/.test(s)){
   const cells=splitTop(s,',');
   if(cells.length<2)throw Error(L('至少需要一段公式和条件','Enter an expression and its condition'));
   for(let j=0;j<cells.length;j+=2)rows.push(j===cells.length-1?[cells[j],'otherwise']:pair(cells[j],cells[j+1]));
 }else{
  s=s.replace(/\\\\(?:\[[^\]]*\])?/g,';').replace(/\r?\n/g,';');
  for(let line of s.split(/;+/)){
   line=line.replace(/^[\s,]+|[\s,。]+$/g,'').trim();if(!line)continue;
   let fields=splitTop(line.replace(/\s*,?\s*(?<!&)&(?!&)\s*,?\s*/g,','),',:');
   fields=fields.map(a=>a.trim().replace(/^(?:if\b(?!\s*\()|当|若)\s*/i,'').replace(/时$/,'').trim());
   if(fields.length!==2)throw Error(L('每行填写一个表达式和条件，用逗号分隔','Use one expression and one condition per row, separated by a comma'));
   rows.push(pair(...fields))
  }
 }
 if(!rows.length||rows.length>12)throw Error(L('可输入 1 到 12 段','Enter 1 to 12 branches'));
 return rows
}
function pieceCondition(raw){
 let s=raw.trim().replace(/\\(?:leqslant|leq|le)(?![a-z])/g,'<=').replace(/\\(?:geqslant|geq|ge)(?![a-z])/g,'>=')
  .replace(/\\lt\b/g,'<').replace(/\\gt\b/g,'>').replace(/≠|\\neq?/g,'!=').replace(/≤/g,'<=').replace(/≥/g,'>=')
  .replace(/(?<![=!<>])=(?!=)/g,'==').replace(/\\infty|∞/g,'inf').replace(/\\in\b|∈/g,' in ');
 const interval=s.match(/^\s*x\s+in\s+([[(])\s*(.+?)\s*,\s*(.+?)\s*([\])])\s*$/i);
 if(interval){
  let [,left,a,b,right]=interval,tests=[];
  if(!/^[-−]inf$/i.test(a))tests.push(a+(left==='['?'<=':'<')+'x');
  if(!/^\+?inf$/i.test(b))tests.push('x'+(right===']'?'<=':'<')+b);
  if(!tests.length)return ['==','x','x'];
  s=tests.join('&&')
 }
 const tests=s.split(/&&|\\land\b|且|\band\b/i);
 if(tests.some(t=>!t.trim())||tests.length>6)throw Error(L('请检查分段条件','Check the conditions'));
 const parts=tests.map(t=>{
  const a=parseMath(t);
  if(!Array.isArray(a)||!relationOps.has(a[0])&&a[0]!=='and')throw Error(L('条件可写成 x < 0 或 0 ≤ x < 2','Use a condition such as x < 0 or 0 ≤ x < 2'));
  return a
 });
 return parts.reduce((a,b)=>['and',a,b])
}
function parsePieces(s){
 if(s.length>1000)throw Error(L('分段公式过长，请简化输入','Please shorten the piecewise expression'));
 const rows=rawRows(s),node=['cases'];
 rows.forEach(([value,condition],i)=>{
  try{
   if(!value||!condition)throw Error(L('请填入公式和适用条件','Provide the formula and condition'));
   const a=parseMath(value);node.push(a);
   if(otherwiseRow(condition)){
    if(i!==rows.length-1)throw Error(L('“其他”只能放在最后一段','Otherwise must be last'))
   }else node.push(pieceCondition(condition))
  }catch(e){throw Error(L('第 '+(i+1)+' 段 · ','Branch '+(i+1)+' · ')+e.message)}
 });
 return node
}
function casesTex(t,sub){
 const lines=[];
 for(let j=1;j<t.length;j+=2){
  const rhs=t[j+1]===undefined?'\\text{'+L('其他','otherwise')+'}':toTex(t[j+1],sub);
  lines.push(toTex(t[j],sub)+' & '+rhs)
 }
 return '\\begin{cases}'+lines.join('\\\\[2pt]')+'\\end{cases}'
}
function compileCases(t,build){
 const branches=[];
 for(let j=1;j<t.length;j+=2)branches.push([build(t[j]),j+1<t.length?build(t[j+1]):null]);
 return env=>{
  for(const [fn,test] of branches)if(!test||test(env))return fn(env);
  return NaN
 }
}
function hasBranch(t){
 if(!Array.isArray(t))return false;
 return t[0]==='cases'||t[0]==='if'||t.slice(1).some(hasBranch)
}


// Pick the locally active formula on each side of a possible join. A singleton
// branch controls f(c), but can't supply higher derivatives on its own.
function localFormula(node,x){
 if(!Array.isArray(node))return node;
 const [op,a,b,c]=node;
 if(op==='if')return localFormula(realNode(a)(x)?b:c,x);
 if(op==='cases'){
   for(let j=1;j<node.length;j+=2){
    if(j+1===node.length||realNode(node[j+1])(x))return localFormula(node[j],x)
   }
   return NaN
 }
 return [op,...node.slice(1).map(t=>localFormula(t,x))]
}
function taylorCoefficients(f,ast,x,n){
 const value=f(x);
 if(!finite(value))return [];
 if(n===0)return [value];
 function series(a){return localSeries(a,x,n)}
 if(!hasBranch(ast)){
  if(!finite(slope(f,x)))return [];
  const a=series(ast);
  if(a.length!==n+1||!sameHeight(a[0],value))return [];
  a[0]=value;return a
 }
 const scale=Math.max(1,abs(x)),probe=1e-5*scale;
 const cuts=structuralPoints(ast,x-probe,x+probe);
 const step=cuts.reduce((h,p)=>sameX(p.x,x)?h:Math.min(h,abs(p.x-x)/4),probe);
 const a=series(localFormula(ast,x-step)),b=series(localFormula(ast,x+step));
 if(a.length!==n+1||a.length!==b.length||!sameHeight(a[0],value)||!sameHeight(b[0],value))return [];
 if(!finite(f(x-step)+f(x+step))||a.some((v,i)=>abs(v-b[i])>1e-10*(1+abs(v)+abs(b[i]))))return [];
 a[0]=value;return a
}
