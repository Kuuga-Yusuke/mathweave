'use strict';
const PI=Math.PI, TAU=PI*2, abs=Math.abs, finite=Number.isFinite;
const clamp=(t,a,b)=>Math.min(b,Math.max(a,t));
function fmt(x,n=3){
  if(!finite(x))return '未定义';
  if(abs(x)<1e-12)return '0';
  if(abs(x)>=1e7 || abs(x)<.5*10**-n)return x.toExponential(Math.min(n,4)).replace(/\.?0+e/,'e');
  return String(+x.toFixed(n));
}
const pretty=(v,n=3)=>fmt(v,n).replace(/-/g,'−');
const signed=(v,n=3)=>v<0?' − '+fmt(-v,n):' + '+fmt(v,n);
const texNum=(v,n=4)=>fmt(v,n).replace(/e([+\-\d]+)/,'\\times 10^{$1}');
function lineTex(k,c,x='x'){
  if(!finite(k)||!finite(c))return '\\text{斜率未定义}';
  if(abs(k)<1e-10)return texNum(c,5);
  return (abs(k-1)<1e-9?'':abs(k+1)<1e-9?'-':texNum(k,5))+x+(abs(c)<1e-9?'':(c<0?'-':'+')+texNum(abs(c),5));
}
const numericFns={
  sin:Math.sin,cos:Math.cos,tan:x=>abs(Math.cos(x))<1e-14?NaN:Math.tan(x),
  cot:x=>abs(Math.sin(x))<1e-14?NaN:1/Math.tan(x),
  sec:x=>abs(Math.cos(x))<1e-14?NaN:1/Math.cos(x),
  csc:x=>abs(Math.sin(x))<1e-14?NaN:1/Math.sin(x),
  asin:Math.asin,acos:Math.acos,atan:Math.atan,sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,
  sqrt:Math.sqrt,cbrt:Math.cbrt,abs,ln:Math.log,log:Math.log,lg:Math.log10,exp:Math.exp,
  floor:Math.floor,ceil:Math.ceil,round:Math.round,sign:Math.sign,
  step:x=>x<0?0:x===0?.5:1,rect:x=>abs(x)===.5?.5:+(abs(x)<.5),sinc:x=>x===0?1:Math.sin(PI*x)/(PI*x),
  min:Math.min,max:Math.max,atan2:Math.atan2,mod:(x,y)=>x%y,pow:Math.pow,
  root:(v,n)=>v<0&&abs(n%2)===1?-Math.pow(-v,1/n):Math.pow(v,1/n),
  logbase:(x,b)=>b===1?NaN:Math.log(x)/Math.log(b),if:(test,a,b)=>test?a:b,
  fact:n=>{if(n<0||n>170||!Number.isInteger(n))return NaN;let x=1;for(let i=2;i<=n;i++)x*=i;return x}
};
const fnNames=[...Object.keys(numericFns),'conj','re','im','arg'].sort((x,y)=>y.length-x.length);
const constant={pi:PI,e:Math.E};
function unwrapTex(raw){
  let s=raw.trim().replace(/\*\*/g,'^').replace(/\$/g,'').replace(/\\[\[\]]/g,'').replace(/\\(?:left|right|displaystyle|bigg?|quad|qquad)\b/g,'')
  .replace(/\\[,;:!\s]/g,' ').replace(/\\(?:cdot|times)|[×·⋅]/g,'*').replace(/[÷]/g,'/')
  .replace(/\\(?:dfrac|tfrac)/g,'\\frac').replace(/\\(?:lvert|rvert|vert)/g,'|')
  .replace(/\\operatorname\{([a-z]+)\}|\\mathrm\{([a-z]+)\}/gi,(_,a,b)=>a||b)
  .replace(/\\(?:varphi|phi)|[φϕ]/g,' p ').replace(/\\rho|ρ/g,'r').replace(/π/g,'pi').replace(/θ/g,'q').replace(/ω/g,'w').replace(/α/g,'a').replace(/β/g,'b')
  .replace(/\\theta/g,' q ').replace(/\\omega/g,' w ').replace(/\\alpha/g,' a ').replace(/\\beta/g,' b ')
  .replace(/[−–—]/g,'-').replace(/²/g,'^2').replace(/³/g,'^3').replace(/⁴/g,'^4').replace(/√/g,'sqrt')
  .replace(/（/g,'(').replace(/）/g,')').replace(/，/g,',').replace(/＝/g,'=')
  .replace(/\\geq?|≥/g,'>=').replace(/\\leq?|≤/g,'<=').replace(/arcsin/g,'asin').replace(/arccos/g,'acos').replace(/arctan/g,'atan');
  if(s.length>500)throw Error('公式过长，请分成几条输入');
  s=s.replace(/^\s*(?:[a-z]\s*\([^=]*?\)|y|z|w|r)\s*=(?!=)/i,'').toLowerCase();
  let i=0;
  function skip(){while(i<s.length&&/\s/.test(s[i]))i++}
  function group(){
    skip();if(i>=s.length)throw Error('分数或根号后缺少内容');
    if(s[i]==='{'||s[i]==='('||s[i]==='['){let end={"{":"}","(":")","[":"]"}[s[i++]];return parse(end)}
    return one();
  }
  function one(){
    if(s[i]!=='\\')return s[i++];
    i++;let word=s.slice(i).match(/^[a-z]+/)?.[0]||'';i+=word.length;
    if(word==='frac')return '(('+group()+')/('+group()+'))';
    if(word==='sqrt'){skip();if(s[i]==='['){const n=group();return 'root('+group()+','+n+')'}return 'sqrt('+group()+')'}
    if(!word||!fnNames.includes(word)&&word!=='pi')throw Error('暂不支持命令 \\'+word+'，请查看输入帮助');
    return ' '+word+' ';
  }
  function parse(end){
    let str='';while(i<s.length&&s[i]!==end){
      if(s[i]==='{'||s[i]==='('||s[i]==='[')str+='('+group()+')';
      else str+=one();
    }
    if(end){if(i===s.length)throw Error('括号还没有闭合');i++}
    return str;
  }
  let str=parse().replace(/\s+/g,' ');
  let open=false;
  str=str.replace(/\|/g,()=>{open=!open;return open?'abs(':')'});
  if(open)throw Error('绝对值符号需要成对出现');
  return str;
}
function tokens(raw){
  let s=unwrapTex(raw), t=[];
  while(s){
    s=s.trimStart();if(!s)break;
    let n=s.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/);
    if(n){t.push(+n[0]);s=s.slice(n[0].length);continue}
    let w=['pi',...fnNames,'<=','>=','==','!='].find(w=>s.startsWith(w))||s[0];
    if(!/^[a-z_+\-*/^(),!<>]/.test(w)&&w!=='==')throw Error('无法识别 “'+w+'”');
    t.push(w);s=s.slice(w.length)
  }
  if(t.length>250)throw Error('表达式结构过于复杂');
  return t;
}
const isVar=w=>typeof w==='string'&&/^(?:[a-z]|pi)$/.test(w);
const priority={'+':2,'-':2,'*':3,'/':3,'neg':4,'^':5,'<':1,'>':1,'<=':1,'>=':1,'==':1,'!=':1};
function parseMath(raw){
  if(typeof raw==='string'&&/[,:;，：；\n]|cases|piecewise|分段|\\\\begin/.test(raw)){
    const pieces=piecesSource(raw);if(pieces)return parsePieces(pieces)
  }
  const t=tokens(raw);let i=0;
  if(!t.length)throw Error('请输入表达式');
  function argumentsList(){
    let args=[];i++;
    for(;;){
      args.push(expr(1));if(t[i]!==',')break;i++;
    }
    if(t[i++]!==')')throw Error('请检查括号和逗号的位置');return args;
  }
  function expr(low){
    let k=t[i++],node;
    if(typeof k==='number'||isVar(k))node=k;
    else if(k==='+'||k==='-'){let v=expr(4);node=k==='-'?['neg',v]:v}
    else if(k==='('){node=expr(1);if(t[i++]!==')')throw Error('请补上右括号')}
    else if(fnNames.includes(k)){
      let power=null,base=null;
      if(k==='log'&&t[i]==='_'){
        i++;base=isVar(t[i])||typeof t[i]==='number'?t[i++]:expr(6)
      }
      if(t[i]==='^'){i++;power=expr(6)}
      let args;
      if(t[i]==='(')args=argumentsList();
      else{
        let value=expr(4);
        while(isVar(t[i]))value=['*',value,expr(4)];
        args=[value]
      }
      if(base!==null)args.push(base);
      if(k==='log'&&args.length===2)k='logbase';
      let count=k==='if'?3:['min','max','logbase','root','atan2','mod','pow'].includes(k)?2:1;
      if(args.length!==count)throw Error(k+' 需要 '+count+' 个参数');
      node=[k,...args];if(power!==null)node=['^',node,power];
    }else throw Error(k===undefined?'末尾还缺少一项':'请检查 “'+k+'” 附近的写法');
    while(i<t.length){
      let op=t[i];
      if(op==='!'){i++;node=['fact',node];continue}
      let implicit=op==='('||isVar(op)||fnNames.includes(op)||typeof op==='number';
      if(implicit&&typeof t[i-1]==='number'&&typeof op==='number')throw Error('两个数字之间需要运算符');
      if(implicit)op='*';
      if(!priority[op]||priority[op]<low)break;
      if(!implicit)i++;
      const right=expr(priority[op]+(op==='^'?0:1));
      if(priority[op]===1&&Array.isArray(node)&&(priority[node[0]]===1||node[0]==='and')){
        const previous=node[0]==='and'?node[2]:node;
        node=['and',node,[op,previous[2],right]]
      }else node=[op,node,right];
    }
    return node;
  }
  const ast=expr(1);if(i<t.length)throw Error('请检查 “'+t[i]+'” 附近的写法');
  return ast;
}
function toTex(t,sub={},level=0,format){
  if(typeof t==='number'){
    if(format)return format(t,level);
    let s=texNum(t,10);
    if(finite(t)&&abs(t)>.01&&abs(t)<1000&&!Number.isInteger(t)){
      for(let d=1;d<=24;d++){
        const n=Math.round(t*d/PI);
        if(n!==0&&abs(t-n*PI/d)<2e-12){
          const top=(abs(n)===1?'':abs(n))+'\\pi ';
          s=(n<0?'-':'')+(d===1?top:'\\frac{'+top+'}{'+d+'}');break
        }
      }
    }
    return t<0&&level>=4?'('+s+')':s}
  if(typeof t==='string')return t==='pi'?'\\pi ':Object.hasOwn(sub,t)?(sub[t]<0?'('+texNum(sub[t],5)+')':texNum(sub[t],5)):t;
  const [op,a,b,c]=t, prec=priority[op]||7;
  const tx=(x,l=0)=>toTex(x,sub,l,format);
  let s;
  switch(op){
    case 'cases':return casesTex(t,sub);
    case 'and':{
      if(Array.isArray(a)&&relationOps.has(a[0])&&relationOps.has(b?.[0])&&JSON.stringify(a[2])===JSON.stringify(b[1])){
        return tx(a)+({'<=':'\\le ','>=':'\\ge ','==':'=','!=':'\\ne '}[b[0]]||b[0])+tx(b[2],2)
      }
      return tx(a)+'\\land '+tx(b)
    }
    case 'neg':s='-'+tx(a,4);break;
    case '/':return '\\frac{'+tx(a)+'}{'+tx(b)+'}';
    case '^':s='{'+tx(a,6)+'}^{'+tx(b)+'}';break;
    case '*':{
      let A=tx(a,3),B=tx(b,4);
      if(typeof a==='string'&&Object.hasOwn(sub,a)&&sub[a]===1)return B;
      if(typeof a==='string'&&Object.hasOwn(sub,a)&&sub[a]===-1)return '-'+B;
      s=A+(/^\d/.test(B)||/^[{]\d/.test(B)||/^\{?\(/.test(B)&&/^\d.*\d$/.test(A)?'\\cdot ':' ')+B;break
    }
    case '+':case '-':case '<':case '>':case '<=':case '>=':case '==':case '!=':
      s=tx(a,prec)+({'<=':'\\le ','>=':'\\ge ','==':'=','!=':'\\ne '}[op]||op)+tx(b,prec+1);break;
    case 'exp':if(format)return 'e^{'+tx(a)+'}';return '\\operatorname{exp}\\left('+tx(a)+'\\right)';
    case 'sqrt':return '\\sqrt{'+tx(a)+'}';
    case 'root':case 'cbrt':return '\\sqrt['+(op==='cbrt'?3:tx(b))+']{'+tx(a)+'}';
    case 'abs':return '\\left|'+tx(a)+'\\right|';
    case 'logbase':return '\\log_{'+tx(b)+'}('+tx(a)+')';
    case 'fact':return tx(a,6)+'!';
    default:s='\\operatorname{'+({asin:'arcsin',acos:'arccos',atan:'arctan'}[op]||op)+'}\\left('+t.slice(1).map(x=>tx(x)).join(',')+'\\right)';
  }
  return prec<level?'\\left('+s+'\\right)':s;
}
const binary={
  '+':(a,b)=>a+b,'-':(a,b)=>a-b,'*':(a,b)=>a*b,'/':(a,b)=>a/b,'^':Math.pow,
  '<':(a,b)=>+(a<b),'>':(a,b)=>+(a>b),'==':(a,b)=>+(a===b),'!=':(a,b)=>+(a!==b),'<=':(a,b)=>+(a<=b),'>=':(a,b)=>+(a>=b)
};
const cmOps={'+':'add','-':'sub','*':'mul','/':'div','^':'pow','pow':'pow',ln:'log',conj:'conjugate'};
function compileTree(ast,vars,complex=false,degrees=false){
  const used=new Set();
  function build(n){
    if(typeof n==='string'&&!Object.hasOwn(constant,n)&&!(complex&&n==='i')){
      if(!vars.includes(n))throw Error('此处不能使用 '+n+'。可用变量为 '+(vars.split('').join('、')||'无'));
      used.add(n);return env=>env[n];
    }
    if(!Array.isArray(n)){
      let k=typeof n==='number'?n:constant[n];
      if(complex)k=n==='i'?new Complex(0,1):new Complex(k,0);
      return ()=>k;
    }
    if(n[0]==='cases'){
      if(complex)throw Error(L('分段条件需要实变量','Piecewise conditions need a real variable'));
      return compileCases(n,build)
    }
    let op=n[0];let [u,v,w]=n.slice(1).map(build);
    if(complex){
      if((op==='^'||op==='pow')&&Number.isInteger(n[2])&&n[2]>=1&&n[2]<=10){
        return e=>{let z=u(e),r=z;for(let j=1;j<n[2];j++)r=r.mul(z);return r}
      }
      if(op==='re'||op==='im')return e=>new Complex(u(e)[op],0);
      if(op==='arg'||op==='abs')return e=>new Complex(u(e)[op](),0);
      if(op==='neg')return e=>u(e).neg();
      let method=cmOps[op]||op;
      if(!['add','sub','mul','div','pow','sqrt','sin','cos','tan','asin','acos','atan','sinh','cosh','tanh','log','exp','cot','sec','csc','conjugate'].includes(method))throw Error('复数模式暂不支持 '+op);
      return v?e=>u(e)[method](v(e)):e=>u(e)[method]();
    }
    if(op==='neg')return e=>-u(e);
    if(op==='^'&&Array.isArray(n[2])&&n[2][0]==='/'&&Number.isInteger(n[2][1])&&Number.isInteger(n[2][2])&&n[2][2]%2===1){
      return e=>{let x=u(e),power=v(e);return x<0?(n[2][1]%2?-1:1)*Math.pow(-x,power):Math.pow(x,power)}
    }
    if(op==='and')return e=>+(u(e)&&v(e));
    if(op==='if')return e=>u(e)?v(e):w(e);
    const f=binary[op]||numericFns[op];
    if(!f)throw Error(op+' 只用于复数');
    if(degrees&&['sin','cos','tan','cot','sec','csc'].includes(op))return e=>f(u(e)*PI/180);
    if(degrees&&['asin','acos','atan'].includes(op))return e=>f(u(e))*180/PI;
    return v?e=>f(u(e),v(e)):e=>f(u(e));
  }
  const evalAt=build(ast);
  return {ast,evalAt,used:[...used],tex:toTex(ast)};
}
function compile(raw,vars='x',complex=false,degrees=false){return compileTree(parseMath(raw),vars,complex,degrees)}
function parseValue(s){
  let n=compile(String(s),'').evalAt({});
  if(!finite(n))throw Error('请输入有限数值');return n
}
// Symbolic chain, product, and quotient rules, simplified for display.
function derivativeTree(t,v='x',extend){
  const mul=(a,b)=>a===0||b===0?0:a===1?b:b===1?a:typeof a==='number'&&typeof b==='number'?a*b:['*',a,b];
  const add=(a,b)=>a===0?b:b===0?a:['+',a,b];
  const neg=a=>a===0?0:['neg',a];
  const sub=(a,b)=>b===0?a:a===0?neg(b):['-',a,b];
  const div=(a,b)=>b===1?a:['/',a,b];
  const pow=(a,b)=>b===0?1:b===1?a:['^',a,b];
  function D(x){
    if(!Array.isArray(x))return +(x===v);
    if(x[0]==='cases'||x[0]==='if')throw Error('使用数值导数');
    const [op,a,b]=x, A=D(a),B=b===undefined?0:D(b);
    if(A===0&&B===0&&x.length<4)return 0;
    if(extend){const out=extend(x,A,B);if(out!==undefined)return out}
    switch(op){
      case 'neg':return neg(A);
      case '+':return add(A,B);
      case '-':return sub(A,B);
      case '*':return add(mul(A,b),mul(a,B));
      case '/':return div(sub(mul(A,b),mul(a,B)),pow(b,2));
      case '^':case 'pow':
        if(!B)return mul(mul(b,pow(a,typeof b==='number'?b-1:sub(b,1))),A);
        if(a==='e')return mul(x,B);
        return mul(x,add(mul(B,['ln',a]),div(mul(b,A),a)));
      case 'sin':return mul(['cos',a],A);
      case 'cos':return neg(mul(['sin',a],A));
      case 'tan':return div(A,pow(['cos',a],2));
      case 'exp':return mul(x,A);
      case 'log':case 'ln':return div(A,a);
      case 'sqrt':return div(A,mul(2,x));
      case 'atan':return div(A,add(1,pow(a,2)));
      case 'abs':return mul(div(a,x),A);
      default:throw Error('使用数值导数');
    }
  }
  try{const result=D(t);return JSON.stringify(result).length<1800?result:null}catch{return null}
}
function slope(fn,x){
  const v=fn(x);
  if(!finite(v))return NaN;
  const exact=fn.exactSlope?.(x);
  if(finite(exact))return exact;
  // Extrapolate both one-sided slopes separately. At a C1 join the two
  // curvatures need not agree, so a single centred difference can be biased.
  const h=1e-5*Math.max(1,abs(x));
  const l=(v-fn(x-h))/h,r=(fn(x+h)-v)/h;
  const l1=(v-fn(x-h/4))*4/h,r1=(fn(x+h/4)-v)*4/h;
  if(!finite(l+r+l1+r1))return NaN;
  const left=(4*l1-l)/3,right=(4*r1-r)/3;
  const err=64*Number.EPSILON*(1+abs(v))/h;
  if(abs(left-right)>err+2e-6*(1+abs(left)+abs(right)))return NaN;
  if(abs((l1+r1)-(l+r))>err+.002*(1+abs(l+r)))return NaN;
  return (left+right)/2
}
function roots(f,a,b,count=1100){
  if(!finite(a+b)||a>=b)return [];
  let dx=(b-a)/count,res=[],prev=f(a),pp=NaN;
  function keep(x,scale){
    const y=abs(f(x));
    if(finite(y)&&y<=Math.max(1e-11,Math.min(1e-6,scale*1e-7))&&!res.some(v=>abs(v-x)<dx/2000))res.push(abs(x)<1e-8&&f(0)===0?0:x)
  }
  for(let i=1;i<=count;i++){
    let X=a+i*dx,y=f(X);
    if(finite(prev)&&finite(y)){
      if(prev===0&&y!==0&&(i===1||pp!==0))keep(X-dx,abs(y));
      if(i===count&&y===0&&prev!==0)keep(X,abs(prev));
      if(prev*y<0){
        let lo=X-dx,hi=X,sign=prev<0;
        for(let n=0;n<56;n++){let m=(lo+hi)/2;if((f(m)<0)===sign)lo=m;else hi=m}
        keep((lo+hi)/2,abs(y-prev));
      }
      if(finite(pp)&&prev!==0&&abs(prev)<abs(pp)&&abs(prev)<=abs(y)&&pp*y>0){
        let l=X-2*dx,r=X;
        for(let k=0;k<48;k++){let u=(2*l+r)/3,v=(2*r+l)/3;if(abs(f(u))<abs(f(v)))r=v;else l=u}
        keep((l+r)/2,Math.max(abs(pp),abs(y)));
      }
    }
    pp=prev;prev=y;if(res.length>=100)break;
  }
  return res.sort((a,b)=>a-b)
}
function simpson(f,a,b,n=512){
  if(a===b)return 0;
  n=2*Math.ceil(n/2);let h=(b-a)/n,sum=f(a)+f(b);
  for(let i=1;i<n;i++)sum+=(i%2?4:2)*f(a+i*h);
  return sum*h/3;
}
// Endpoint clustering retains finite endpoint samples, including square roots.
// A non-finite endpoint is never treated as an ordinary proper integral.
function clusteredSimpson(f,a,b,n){
  if(!finite(f(a))||!finite(f(b)))return NaN;
  const d=b-a,l=Math.min(a,b),r=Math.max(a,b);
  return simpson(t=>{
    if(t===0||t===PI/2)return 0;
    const s=Math.sin(t),c=Math.cos(t);
    const x=clamp(t<=PI/4?a+d*s*s:b-d*c*c,l,r);
    return f(x)*2*d*s*c
  },0,PI/2,n)
}
function integrate(f,a,b){
  if(a===b)return 0;
  let v=simpson(f,a,b,254);if(!finite(v))return NaN;
  for(let n=512;n<=8192;n*=2){
    let q=simpson(f,a,b,n);
    if(!finite(q))return NaN;
    if(abs(q-v)<1e-8*(1+abs(q)))return q;
    v=q
  }
  let alt=clusteredSimpson(f,a,b,256);
  for(let n=512;n<=16384;n*=2){
    const q=clusteredSimpson(f,a,b,n);
    if(!finite(q))return NaN;
    if(abs(q-alt)<1e-8*(1+abs(q))&&abs(v-q)<.00005*(1+abs(q)))return q;
    alt=q
  }
  return NaN
}
function complexText(z,n=4){
  if(!z||!finite(z.re+z.im))return '未定义';
  if(abs(z.im)<1e-11)return pretty(z.re,n);
  return (abs(z.re)<1e-11?(z.im<0?'−':''):pretty(z.re,n)+(z.im<0?' − ':' + '))+(abs(abs(z.im)-1)<1e-12?'':fmt(abs(z.im),n))+'i'
}
