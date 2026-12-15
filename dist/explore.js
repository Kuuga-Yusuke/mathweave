'use strict';
// Follow a proof with a small experiment. Equations in the proof stay fixed.
function appendExperiment(id,lab,box,zh,en,expr){
 const q=questions.find(v=>v.id===id);
 if(!q||!liveLabs[lab])throw Error(id+' / '+lab);
 q.frames.push({zh,en,expr,ink:'!'+box+';special live '+lab});
 localiseBook(q)
}
function markLevel(f,a,x1,x2,name='a'){
 f.line(x1,a,x2,a,berry,2.6);
 f.at(x2-(x2-x1)*.08,a,name,berry,'n')
}
const snapTo=(x0,tol=.015)=>x=>Math.abs(x-x0)<tol?x0:x;
function checkRoots18(a){
 if(a<2)return [];
 if(a===2)return [1];
 const t=(a+Math.sqrt(a*a-4))/2;
 return [1/t,t]
}
liveLabs.cross18={
 label:['平移直线，数导数的零点','Slide the line and count stationary points'],key:'a',min:1,max:4.2,step:.01,value:2.5,snap:snapTo(2,.025),
 read:a=>a<2?L('无驻点，严格递减','No stationary point'):a===2?L('一个驻点，无极值','Stationary, no extremum'):'x₁ = '+pretty(checkRoots18(a)[0],3)+' · x₂ = '+pretty(checkRoots18(a)[1],3),
 paint(f,a){
  const roots=checkRoots18(a);
  if(roots.length===2)f.band(...roots,sea);
  f.curve(x=>x+1/x,.18,4.5,royal,2.8);markLevel(f,a,0,4.52);
  roots.forEach((x,i)=>{f.line(x,a,x,0,sea,1.8,dashGap);f.dot(x,a,a===2?'(1, 2)':i?'x₂':'x₁',sea,i?'ne':'nw')})
 }
};
appendExperiment('h18l-21','cross18','-.25 4.6 -.45 5.46 xy x y',
 '回到导数的符号。拖动 a 穿过 2，观察对勾函数与水平线的交点怎样合并。绿色区间里原函数递增，相切时导数没有变号。',
 'Move a through 2. The green strip is where the original function increases. The two intersections merge at a tangent with no derivative sign change.',
 'xf\'(x)=a-(x+1/x),\\qquad x>0');
function hits18(k){
 const pts=[];
 for(const side of [-1,1]){
  const b=4*k+2*side,A=1+k*k,d=b*b-4*A;
  if(b>=0||d< -1e-9)continue;
  for(const delta of Math.abs(d)<1e-9?[0]:[-Math.sqrt(d),Math.sqrt(d)]){
    const s=(delta-b)/(2*A);
    pts.push([side*s,2+k*s])
  }
 }
 return pts
}
liveLabs.rays18={
 label:['转动两条射线','Rotate the two rays'],key:'k',min:-2.7,max:.45,step:.01,value:-4/3,snap:k=>Math.abs(k)<.02?0:snapTo(-4/3,.035)(k),
 read:k=>L('交点数  ','Intersections  ')+hits18(k).length+(k===-4/3?'   ·   k = −4/3':''),
 paint(f,k){
   f.circle(-1,0,2,2,royal,2.8);f.dot(-1,0,'C',royal,'sw');f.dot(0,2,'P',indigoInk,'ne');
   f.curve(x=>2+k*Math.abs(x),-3.5,2.3,berry,2.6);
   hits18(k).forEach(([x,y])=>{
    if(k===-4/3&&x>0)f.line(-1,0,x,y,sea,2.1,dashGap);
    f.dot(x,y,k===-4/3&&x>0?'T':'',sea,'e')
   })
 }
};
appendExperiment('h18l-22','rays18','-3.57 2.34 -2.52 2.81 e',
 '拖动 k，数两条射线与圆的交点。滑块在右支恰好相切处吸附。试试 k 为零，观察此时切点在哪一侧。',
 'Vary k and count the intersections. The slider snaps to right-hand tangency. At zero, check which half contains the point of contact.',
 'k=-4/3:\\quad 2+1=3');

liveLabs.bound18={
 label:['比较每条曲线和下界','Compare each curve to its bound'],key:'a',min:.12,max:.85,step:.005,value:1/Math.E,snap:snapTo(1/Math.E),
 read:a=>'f(1) = '+pretty(a*Math.E-1,4)+(a<1/Math.E?L('  低于零','  Below zero'):L('  满足条件','  Valid')),
 paint(f,a){
   const h=x=>a*Math.exp(x)-Math.log(x)-1;
   f.curve(x=>Math.exp(x-1)-Math.log(x)-1,.012,3.07,sea,2.15,dashGap);
   f.curve(h,.012,3.07,royal,2.9);f.line(1,0,1,h(1),berry,3.2);
   f.dot(1,h(1),'f(1)',a<1/Math.E?berry:sea,'se')
 }
};
appendExperiment('h18w-21','bound18','-.16 3.15 -1.3 3.4',
 '把参数从临界值往两边调。大于临界值时曲线整体高于绿色虚线，小于临界值时只代入 1 就能发现反例。',
 'Vary the coefficient. Above the threshold the whole graph lies above the dashed bound. Below it the input 1 gives a counterexample.',
 'f(1)=ae-1,\\quad a_0=1/e');
function chord19(h){
 const d=Math.sqrt(1+3*h);
 const y=1+d,z=1-d;return [[y*y/3,y],[z*z/3,z]]
}
liveLabs.chord19={
 label:['移动横截距，切换两个条件','Slide the intercept to meet either condition'],key:'h',min:.12,max:1.47,step:.005,value:1,snap:h=>snapTo(1)(snapTo(7/12)(h)),
 read:h=>'AF + BF = '+pretty(17/6+2*h,4)+'   ·   AP / PB = '+pretty(-chord19(h)[0][1]/chord19(h)[1][1],4),
 paint(f,h){
  const [a,b]=chord19(h),p=[h,0];
  plotStrokes(f,'p x^2/3 x -2.35 3.83 b;d .75 0 F p sw');
  f.line(...a,...p,berry,3);f.line(...p,...b,sea,3);
  for(let [pt,name,loc] of [[a,'A','nw'],[b,'B','sw']]){
    f.line(.75,0,...pt,violetInk,1.9,dashGap);f.dot(...pt,name,royal,loc)
  }
  f.dot(...p,'P',berry,'se')
 }
};
appendExperiment('h19l-19','chord19','-1 4.8 -2.2 4.15 e',
 '平移直线，分别找到焦半径之和等于 4 和分点比等于 3 的位置。滑块在这两处吸附，两问的截距不同。',
 'Translate the line. It snaps at focal sum 4 and division ratio 3. The two conditions give different intercepts.',
 'AF+BF=4\\iff h=7/12,\\quad AP=3PB\\iff h=1');
liveLabs.score19={
 label:['固定甲为 0.5，改变乙的成功率','Keep A at 0.5 and vary B'],key:'β',min:.05,max:.95,step:.005,value:.8,
 read:b=>'p₄ = '+pretty(1/(1+(b/(1-b))**4),6),
 paint(f,b){
  const r=b/(1-b),prob=i=>r===1?i/8:(r**i-1)/(r**8-1);
  for(let i=0;i<=8;i++){
    const y=prob(i);
    if(i)f.line(i-1,prob(i-1),i,y,royal,1.7,dashGap);
    f.line(i,0,i,y,i===4?berry:royal+'66',3);
    f.dot(i,y,i===4?'p₄':i===8?'1':'',i===4?berry:royal,'n')
  }
 }
};
appendExperiment('h19l-21','score19','-.45 8.65 -.14 1.24 xy i pᵢ',
 '将乙的成功率调到 0.5，此时每一段差相同。再调到 0.8，观察后几段差如何放大，起点 4 对应的概率如何降低。',
 'Set the second rate to 0.5. All gaps are equal. Return to 0.8 and watch the later gaps expand and the probability at score 4 fall.',
 'r=\\beta/(1-\\beta),\\qquad p_4=1/(1+r^4)');

const critical20=(7-Math.exp(2))/4;
liveLabs.remainder20={
 label:['检验边界参数','Test the threshold'],key:'a',min:-.3,max:.24,step:.001,value:critical20,snap:snapTo(critical20,.006),
 read:a=>'f(2) − 5 = '+pretty(4*(a-critical20),5)+(a<critical20?L('  不满足','  Violated'):L('  满足','  Valid')),
 paint(f,a){
   const h=x=>Math.expm1(x)-x+x*x*(a-x/2);
   f.curve(x=>Math.expm1(x)-x+x*x*(critical20-x/2),0,3.55,sea,2.2,dashGap);
   f.curve(h,0,3.55,royal,2.8);
   f.line(2,0,2,h(2),berry,3.1);
   f.dot(0,0,'O',indigoInk,'sw');f.dot(2,h(2),'x=2',a<critical20?berry:sea,'s')
 }
};
appendExperiment('h20l-21','remainder20','-.31 3.61 -1.39 1.87 xy x Δ',
 '移动 a 看差值图。原点始终取等，在临界值处还出现第二个切点。再向下调，横坐标 2 处立即违反条件。',
 'Vary a in the difference plot. Equality holds at zero throughout. At the threshold a second tangency appears. Any decrease violates the bound at 2.',
 '\\Delta=f(x)-1-x^3/2,\\quad a_0=(7-e^2)/4');
appendExperiment('h20l-22','fourth20','-.22 1.23 -.22 1.23 e',
 '让参数沿第一象限变化。交点出现时，页面上方程左边的读数恰为零。其他象限的对称角也给出相同的四次方坐标。',
 'Trace the first quadrant. At the intersection the displayed residual vanishes. Reflected angles give the same fourth powers.',
 't=\\pi/4\\Rightarrow (x,y)=(1/4,1/4)');
appendExperiment('h23-19','gap23','-2.7 3.6 -2.42 5.3 xy x f',
 '移动参数 a，观察最低点到目标直线的竖直距离。最接近时仍相隔一个严格为正的常数。',
 'Vary a. Even the smallest vertical gap between the minimum and the target line is strictly positive.',
 '\\min_x f(x)-2\\ln a-3/2\\ge (\\ln 2)/2');


function rootBetween(fn,left,right){
 const isNeg=fn(left)<0;
 for(let i=0;i<53;i++){
  const mid=(left+right)/2;
  if(fn(mid)===0)return mid;
  if((fn(mid)<0)===isNeg)left=mid;else right=mid
 }
 return (left+right)/2
}
const wave19=x=>Math.sin(x)-Math.log1p(x),waveZero19=rootBetween(wave19,PI/2,Math.E-1);
liveLabs.wave19={
 label:['沿原曲线移动切点','Slide the tangent along the graph'],key:'x',min:-.45,max:2.4,step:.005,value:waveZero19,snap:x=>snapTo(0)(snapTo(waveZero19)(x)),
 read:x=>'f(x) = '+pretty(wave19(x),5)+'   ·   f′(x) = '+pretty(Math.cos(x)-1/(x+1),4),
 paint(f,x){
  const y=wave19(x),m=Math.cos(x)-1/(1+x);
  f.curve(wave19,-.56,2.52,royal,2.8);
  f.line(x-.46,y-.46*m,x+.46,y+.46*m,berry,2.6);
  f.dot(0,0,'O',sea,'sw');f.dot(waveZero19,0,'ξ',sea,'ne');f.dot(x,y,'',berry)
 }
};
appendExperiment('h19l-20','wave19','-.6 2.6 -.35 .41 xy x f',
 '把切点先移到原点，再移到第二个零点。原点处切线水平，曲线接触横轴后折返。第二个零点处斜率为负，曲线穿过横轴。',
 'Compare the two zeros. The graph turns at the origin with a horizontal tangent. At the other zero the negative slope takes the curve through the axis.',
 'f(0)=f\'(0)=0,\\quad f(\\xi)=0,\\quad f\'(\\xi)<0');
liveLabs.edge19={
 label:['调整过原点的直线','Pivot the line about the origin'],key:'a',min:-.35,max:.36,step:.005,value:.15,snap:snapTo(0),
 read:a=>'aπ = '+pretty(a*PI,4)+(a>0?L('  右端点不满足','  Fails at π'):L('  整段成立','  Valid throughout')),
 paint(f,a){
  f.curve(x=>2*Math.sin(x)-x*Math.cos(x)-x,0,PI,royal,2.75);
  f.line(0,0,PI,a*PI,berry,2.6);f.line(PI,0,PI,a*PI,a>0?berry:sea,2.2,dashGap);
  f.dot(0,0,'O',royal,'sw');f.dot(PI,0,'π',royal,'e');
  f.dot(PI,a*PI,'aπ',a>0?berry:sea,a>0?'nw':'sw')
 }
};
appendExperiment('h19w-20','edge19','-.31 3.68 -1.58 1.55 xy x y',
 '绕原点旋转红线。只要斜率为正，右端点就能给出反例。斜率降到零时，红线贴着横轴，整条蓝线都在它上方或与它相接。',
 'Rotate the red line. The right endpoint rules out every positive slope. At slope zero the entire curve is on or above the line.',
 'a\\pi\\le f(\\pi)=0\\iff a\\le 0');


liveLabs.pivot20={
 label:['改变斜率，观察切点分裂','Vary the slope and watch the contact split'],key:'a',min:.15,max:1.6,step:.005,value:1/Math.E,snap:snapTo(1/Math.E),
 read:a=>'min f = '+pretty(-a*(1+Math.log(a)),5)+'   ·   '+(a<1/Math.E?0:a===1/Math.E?1:2)+L(' 个交点',' intersection(s)'),
 paint(f,a){
  const h=x=>Math.exp(x)-a*(x+2),u=Math.log(a);
  f.curve(Math.exp,-3.25,2.38,royal,2.8);
  f.line(-3.25,-1.25*a,2.38,4.38*a,berry,2.5);
  f.dot(-2,0,'P',indigoInk,'sw');f.line(u,a,u,a*(u+2),violetInk,2.7,dashGap);
  if(a===1/Math.E)f.dot(-1,a,'T',sea,'nw');
  if(a>1/Math.E){
   const l=rootBetween(h,-2,u),r=rootBetween(h,u,2.4);
   f.dot(l,Math.exp(l),'A',sea,'nw');f.dot(r,Math.exp(r),'B',sea,'se')
  }
 }
};
appendExperiment('h20w-20','pivot20','-3.3 2.48 -1.18 7.14 xy x y',
 '直线绕定点 P 旋转。观察正斜率从小到大时，交点由零个变为一个，再分裂成两个。紫色虚线对应两图在横坐标 ln a 处的高度差。',
 'Rotate the line about P. As its positive slope increases, a single contact appears and splits into two crossings. The dashed segment shows the gap at ln a.',
 'f(\\ln a)=-a(1+\\ln a),\\quad a>0');
liveLabs.floor20={
 label:['比较函数与直线 y = 1','Compare the graph with y = 1'],key:'a',min:.4,max:2,step:.005,value:1,snap:snapTo(1),
 read:a=>'f(1) = '+pretty(a+Math.log(a),4)+(a<1?L('  低于 1','  Below 1'):L('  满足条件','  Valid')),
 paint(f,a){
  const h=x=>a*Math.exp(x-1)-Math.log(x)+Math.log(a);
  f.curve(x=>Math.exp(x-1)-Math.log(x),.005,3.12,sea,2.1,dashGap);
  f.curve(h,.005,3.12,royal,2.8);markLevel(f,1,0,3.12,'y = 1');
  f.line(1,1,1,h(1),violetInk,2.3);f.dot(1,h(1),'f(1)',a<1?berry:sea,'se')
 }
};
appendExperiment('h20s-21','floor20','-.2 3.17 -1.3 5 xy x y',
 '在 a 等于 1 时，蓝线恰好与水平线相切。增大 a，蓝线在每一点都上移。减小 a，检查横坐标 1 处的读数便能排除这个参数。',
 'The curve at a = 1 touches the horizontal line. Increasing a raises every point. For a smaller value the reading at x = 1 gives a counterexample.',
 'f(1)=a+\\ln a,\\qquad f(1)\\ge 1\\iff a\\ge 1');
