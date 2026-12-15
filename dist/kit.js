'use strict';
function kitPanel(){
  switch(S.type){
    case 'compute':return eq('raw','')+modelPanel(true)+check('degrees','角度制（DEG）')+button('computeLog','history','记入计算历史','light')+'<p class="small">点击上方表达式打开数学键盘。支持分式、三角函数、阶乘、指数与对数。</p>';
    case 'equation':return formula('ax^2+bx+c=0')+slider('A','a',-5,5,.05,'二次项系数')+slider('B','b',-8,8,.05,'一次项系数')+slider('C','c',-8,8,.05,'常数项')+'<p class="small">令 a = 0 还可以解一元一次方程。</p>';
    case 'matrix':return areaInput('ma','矩阵 A')+areaInput('mb','矩阵 B')+button('swapMatrices','repeat-2','交换 A 与 B','light')+'<p class="small">空格或逗号分列，换行分行，支持 1 到 5 阶。B 为列向量时可求解线性方程组。</p>';
    case 'vector':return areaInput('va','向量 a')+areaInput('vb','向量 b')+'<p class="small">输入两个或三个分量。二维向量会自动补零。</p>';
    case 'stats':return areaInput('values','样本数据')+'<p class="small">空格、逗号或换行分隔。可以输入分数、根号或 π。</p>';
    case 'coord':return slider('X','x',-10,10,.1,'横坐标')+slider('Y','y',-10,10,.1,'纵坐标')+button('inputPolar','radar','从极坐标输入','outline')+button('pointPolar','route','在极坐标画布查看','light');
  }
}
function numbers(s){
  if(!s.trim())throw Error('请先填写数据。');
  const items=s.trim().split(/[\s,，;；]+/);if(items.length>5000)throw Error('一次最多处理 5000 个数。');
  return items.map(v=>{let n=parseValue(v);if(abs(n)>1e50)throw Error('数值过大');return n})
}
function matrix(s){
  const lines=s.trim().split(/\n|;|；/).filter(a=>a.trim());if(!lines.length)throw Error('请先填写矩阵。');
  const a=lines.map(numbers);if(a.some(r=>r.length!==a[0].length))throw Error('每一行的数字个数需相同。');
  if(a.length>5||a[0].length>5)throw Error('最多支持 5 行、5 列。');return a
}
function matTex(a){
  return '\\begin{pmatrix}'+a.map(row=>row.map(x=>texNum(x,6)).join('&')).join('\\\\')+'\\end{pmatrix}'
}
function eliminate(a){
  const n=a.length,m=a[0].length,rows=a.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>+(i===j))]);
  let rank=0,det=1;
  for(let j=0;j<m&&rank<n;j++){
    let pivot=rank;
    for(let i=rank+1;i<n;i++)if(abs(rows[i][j])>abs(rows[pivot][j]))pivot=i;
    if(abs(rows[pivot][j])<1e-12)continue;
    if(pivot!==rank){[rows[rank],rows[pivot]]=[rows[pivot],rows[rank]];det*=-1}
    let scale=rows[rank][j];det*=scale;
    rows[rank]=rows[rank].map(x=>x/scale);
    for(let i=0;i<n;i++){
      if(i===rank)continue;
      const k=rows[i][j];rows[i]=rows[i].map((x,c)=>x-k*rows[rank][c])
    }
    rank++
  }
  return {rank,det:n===rank?det:0,inv:rank===n&&n===m?rows.map(r=>r.slice(m)):null,rref:rows.map(r=>r.slice(0,m))}
}
const matMul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((v,x,i)=>v+x*b[i][j],0)));
function matrixSheet(){
  let A=matrix(S.ma),B=matrix(S.mb),data=eliminate(A),m=A.length,n=A[0].length;
  let html=formula('A='+matTex(A)+'\\qquad B='+matTex(B))+fact('A 的秩',data.rank)+
    (m===n?fact('det(A)',pretty(data.det,8)):'')+formula('\\operatorname{rref}(A)='+matTex(data.rref));
  if(data.inv)html+=formula('A^{-1}='+matTex(data.inv));else if(m===n)html+=result('A 不可逆。');
  if(n===B.length)html+=formula('AB='+matTex(matMul(A,B)));
  if(m===B.length&&n===B[0].length)html+=formula('A+B='+matTex(A.map((r,i)=>r.map((x,j)=>x+B[i][j]))));
  if(m===B.length){
    let aug=eliminate(A.map((r,i)=>r.concat(B[i])));
    html+=section('求解 AX = B');
    if(aug.rank>data.rank)html+=result('增广矩阵的秩更高，方程组无解。',true);
    else if(data.rank<n)html+=result('方程组有无穷多解。');
    else html+=result(formula('X='+matTex(aug.rref.slice(0,n).map(r=>r.slice(n)))));
  }
  return html+'<p class="small">采用带主元的高斯消元。绝对值小于 10⁻¹² 的主元视作零，接近奇异时请复核。</p>'
}
function quadSheet(){
  const {A:a,B:b,C:c}=S;
  if(!a)return b?result(formula('x='+texNum(-c/b,8))):result(c?'方程无解。':'任意实数均成立。');
  let D=b*b-4*a*c,h=-b/(2*a),k=c-b*b/(4*a);
  let html=formula(texNum(a)+'x^2'+signed(b)+'x'+signed(c)+'=0')+formula('\\Delta=b^2-4ac='+texNum(D,9))+
    formula('x=\\frac{-b\\pm\\sqrt{\\Delta}}{2a}');
  if(abs(D)<1e-12)html+=result('二重实根'+formula('x_1=x_2='+texNum(h,9)));
  else if(D<0)html+=result('一对共轭复根'+formula('x_{1,2}='+texNum(h,9)+'\\pm '+texNum(Math.sqrt(-D)/abs(2*a),9)+'i'));
  else{
    let q=-.5*(b+Math.sign(b||1)*Math.sqrt(D));
    html+=result('两个不同实根'+formula('x_1='+texNum(q/a,9)+',\\quad x_2='+texNum(c/q,9)))
  }
  return html+fact('抛物线顶点',coordText(h,k,6))+button('toCurve','chart-spline','在函数绘图中查看','outline')
}
function vectorSheet(){
  let [a,b]=[S.va,S.vb].map(numbers);for(const v of [a,b]){if(v.length===2)v.push(0);if(v.length!==3)throw Error('请填写 2 或 3 个分量。')}
  let dot=dot3(a,b),cross=cross3(a,b),l=Math.hypot(...a),r=Math.hypot(...b),angle=Math.acos(clamp(dot/l/r,-1,1));
  return formula('\\vec a=('+a.join(',')+'),\\quad\\vec b=('+b.join(',')+')')+fact('长度 |a|',pretty(l,7))+fact('长度 |b|',pretty(r,7))+fact('点积 a · b',pretty(dot,7))+
    result(formula('\\cos\\theta=\\frac{\\vec a\\cdot\\vec b}{|\\vec a|\\,|\\vec b|}')+(finite(angle)?'夹角约为 '+pretty(angle*180/PI,6)+'°':'零向量没有确定方向。'))+
    fact('叉积 a × b','('+cross.map(x=>pretty(x,6)).join(', ')+')')+fact('平行四边形面积',pretty(Math.hypot(...cross),7))
}
function statsSheet(){
  let a=numbers(S.values).sort((x,y)=>x-y),n=a.length,mean=a.reduce((s,x)=>s+x,0)/n,med=(a[(n-1)>>1]+a[n>>1])/2,total=a.reduce((s,x)=>s+(x-mean)**2,0);
  let bins=Array(10).fill(0),lo=a[0],hi=a[n-1];
  for(let v of a)bins[hi===lo?4:clamp(Math.floor((v-lo)/(hi-lo)*10),0,9)]++;
  const max=Math.max(...bins);
  return fact('样本数',n)+fact('平均数',pretty(mean,8))+fact('中位数',pretty(med,8))+fact('总体方差',pretty(total/n,8))+fact('总体标准差',pretty(Math.sqrt(total/n),8))+
    fact('样本标准差',n>1?pretty(Math.sqrt(total/(n-1)),8):'至少需要两个数')+
    '<h3>频数分布</h3><div class="hist">'+bins.map((v,i)=>`<div style="height:${v/max*85}%" title="${pretty(lo+i*(hi-lo)/10)} 至 ${pretty(lo+(i+1)*(hi-lo)/10)}"><span>${v}</span></div>`).join('')+'</div><div class="between small"><span>'+pretty(lo)+'</span><span>'+pretty(hi)+'</span></div>'
}
function polarSheet(){
  const {X,Y}=S,theta=Math.atan2(Y,X),r=Math.hypot(X,Y),u=r?92/r:1;
  return `<svg role="img" aria-label="点的直角坐标和极坐标" viewBox="0 0 400 240" width="100%" style="max-height:300px"><path d="M10 120H390M200 10V230" stroke="#97a5bc"/><circle cx="200" cy="120" r="${r*u}" stroke="#b5caf8" fill="#f2f6ff44" stroke-dasharray="4 3"/><path d="M200 120L${200+X*u} ${120-Y*u}" stroke="#255ff4" stroke-width="2.5"/><circle cx="${200+X*u}" cy="${120-Y*u}" r="5" fill="#255ff4"/></svg>`+
    fact('直角坐标',coordText(X,Y,6))+fact('半径 r',pretty(r,7))+fact('方位角 θ',r?pretty(theta,7)+' rad':'未定义')+fact('角度',r?pretty(180*theta/PI,6)+'°':'未定义')+result(formula('x=r\\cos\\theta,\\quad y=r\\sin\\theta'))
}
function computeSheet(){
  refreshModels();syncModelEquations();let m=compileTree(compiled.model.num,'',false,S.degrees),val=m.evalAt({});extra.calcValue=val;
  return formula(m.tex)+result(finite(val)?'<strong style="font-size:1.7rem">= '+pretty(val,11)+'</strong>':'请检查定义域或计算范围。',!finite(val))+
    (S.history.length?section('计算历史',button('clearLog','trash-2','清除'))+S.history.map(item=>fact(K(item.tex),esc(item.value))).join(''):'')
}
function kitDraw(){
  if(!$('kitcontent'))$('stage').insertAdjacentHTML('beforeend','<div id="kitcontent"></div>');
  let html='';
  try{html=({matrix:matrixSheet,equation:quadSheet,compute:computeSheet,stats:statsSheet,vector:vectorSheet,coord:polarSheet})[S.type]()}
  catch(e){html=result(esc(e.message),true)}
  syncHTML($('kitcontent'),'<article class="sheet stack"><h1>'+variations.kit[S.type]+'</h1>'+html+'</article>')
}
pages.kit={prepare(){if(S.type==='compute')setupModels([smartExpression(S.raw,'','tune',{noMove:true,title:'数值表达式'})])},panel:kitPanel,draw:kitDraw,spec:()=>({label:'',vars:params,placeholder:'例如 2sin(pi/3) 或 sqrt(2)'})};
Object.assign(actions,{
  computeLog(){
    if(!finite(extra.calcValue))return toast('当前结果不能记录');
    saveUndo();S.history.unshift({tex:compiled.model.numTex,value:pretty(extra.calcValue,10)+(S.degrees?' · DEG':'')});S.history.length=Math.min(18,S.history.length);requestDraw();persist()
  },
  clearLog(){saveUndo();S.history=[];requestDraw();persist()},
  swapMatrices(){saveUndo();[S.ma,S.mb]=[S.mb,S.ma];render()},
  toCurve(){
    const raw=S.A+'x^2'+signed(S.B,9)+'x'+signed(S.C,9);openModule('plot');saveUndo();S=fromExample('plot',2);S.p={};S.curves=[{raw,color:colors[0]}];S.analysis='root';render()
  },
  pointPolar(){
    const p=polarOf(S.X,S.Y);
    gotoPlane('polar',{raw:fmt(p.rho,10),t:p.phi||0,view:view(0,0,clamp(4.1/Math.max(1,p.rho),.003,4))})
  },
  inputPolar(){showDialog('极坐标转直角坐标','<div class="grid"><label class="field">有向极径 r<input id="polR" value="5"></label><label class="field">方位角（弧度）<input id="polT" value="pi/3"></label></div><div id="polError" class="small danger"></div><div class="dialog-foot">'+button('fromPolar','check','确认','primary')+'</div>')},
  fromPolar(){try{
    let r=parseValue($('polR').value),t=parseValue($('polT').value);if(abs(r)>1e7)throw Error('极径的绝对值不超过一千万');
    saveUndo();S.X=r*Math.cos(t);S.Y=r*Math.sin(t);modal.close();render()
  }catch(e){$('polError').textContent=e.message}}
});
