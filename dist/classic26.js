'use strict';
// This transcription includes both blanks of Q13 and the z−i and S=3 options in Q9 and Q11.
// The existing six experiments share their answer records and comparison graphs with these walks.
specialChalk.secant26=(f,t)=>{
  const h=.76-.735*t,x=1+h,y=5*x+8*Math.log(x),m=(y-5)/h;
  f.line(.08,5-.92*m,1.89,5+.89*m,berry,2.4);
  f.line(1,5,x,5,sea,1.9,dashGap); f.line(x,5,x,y,sea,1.9,dashGap);
  f.dot(x,y,'Q',berry,'e');f.at(.48,5-.52*m,'k ≈ '+pretty(m,3),berry,'se')
};
liveLabs.sec26={
  label:['让 Q 从两侧趋近切点','Approach the tangent point from either side'],key:'h',min:-.65,max:.8,step:.005,value:0,
  read:h=>h?'k ≈ '+pretty(5+8*Math.log1p(h)/h,5):L('切线斜率 = 13','Tangent slope = 13'),
  paint(f,h){
    plotStrokes(f,'f 5*x+8*ln(x) .17 1.97 b;f 13*x-8 .04 1.87 g;d 1 5 T b nw');
    if(h){
      const m=5+8*Math.log1p(h)/h;
      f.line(.05,5-.95*m,1.88,5+.88*m,berry,2,dashGap);
      f.dot(1+h,5+h*m,'Q',berry,h>0?'e':'w')
    }else plotStrokes(f,'R g 1 5 1.2 5 1.2 7.6;a 1.1 5 0.2 g s;a 1.2 6.3 2.6 g e')
  }
};
liveLabs.bound26={
  label:['改变分母中的 a','Change a in the denominator'],key:'a',min:.35,max:2,step:.01,value:1,
  read:a=>a===1?L('在 x = 0 达到 1','Reaches 1 at x = 0'):a<1?L('f(0) > 1，越过上界','f(0) > 1, above the limit'):L('所有函数值都小于 1','All values are below 1'),
  paint(f,a){
    const fn=x=>(x+2)/(Math.exp(x)+a);
    f.line(-3.2,1,4.1,1,berry,2.4);f.curve(fn,-3.2,4.1,royal,3);
    f.at(3.35,1,'y = 1',berry,'n');f.dot(0,fn(0),'f(0) = '+pretty(fn(0),3),a===1?sea:royal,'ne');

  }
};
function chordLesson26(f,m,b,t=1,mode='normal',color=berry){
  const rows=chordData(m,b);
  f.line(-2.3,-2.3*m+b,2.3,2.3*m+b,color,1.7,dashGap);
  for(const [i,r] of rows.entries()){
    const {x,y,u,v,foot,length}=r;
    if(mode!=='justLine'){
      const c=[royal,sea,violetInk][i];
      f.line(x,y,x+t*(foot[0]-x),y+t*(foot[1]-y),c,2,dashGap);
      if(length&&mode==='detail')f.line(x,y,x+t*(v[0]-x),y+t*(v[1]-y),c,1.75);
      if(length)f.dot(...foot,mode==='detail'&&i===0?'M':'',c,'n');
      else if(i===1)f.dot(...foot,L('切点','Contact'),color,'e')
    }
    if(length)f.line(...u,u[0]+t*(v[0]-u[0]),u[1]+t*(v[1]-u[1]),color,4.1);
  }
}
const circleSet26='e -1 0 1 1 b;e 1 0 1 1 g;e 0 sqrt(3) 1 1 p;d -1 0 O₁ b sw;d 1 0 O₂ g se;d 0 sqrt(3) O₃ p n';
specialChalk.triple26=(f,t,key)=>{
  const s=Math.sqrt(3);
  if(key==='a')return chordLesson26(f,1/s,1/s,t);
  if(key==='b'){
    for(const [i,[m,b]] of [[0,s/2],[s,0],[-s,0]].entries()){
      if(3*t>i)chordLesson26(f,m,b,Math.min(3*t-i,1),'justLine',i?berry:violetInk)
    }return
  }
  if(key==='c'){
    for(const [i,m] of [s,-s,Math.sqrt(171)/5,-Math.sqrt(171)/5].entries()){
      if(4*t>i)chordLesson26(f,m,0,Math.min(4*t-i,1),'justLine',i<2?berry:sea)
    }return
  }
  if(key==='start')return chordLesson26(f,.08,.82,t,'justLine');
  if(key==='through')return chordLesson26(f,2.65,0,t,'normal');
  chordLesson26(f,.08,.82,t,'detail')
};
const chordTargets26=[Math.sqrt(3),Math.sqrt(17)/2,Math.sqrt(171)/5];
liveLabs.sum26={
 label:['转动过原点的直线','Rotate the line through the origin'],key:'k',min:1.415,max:3.7,step:.003,value:chordTargets26[1],
 snap:k=>chordTargets26.find(n=>Math.abs(k-n)<.022)??k,
 read:k=>{const S=chordData(k,0).reduce((z,r)=>z+r.length,0);return 'S ≈ '+pretty(S,5)+(k===chordTargets26[1]?L(' · 最大值',' · maximum'):chordTargets26.includes(k)?' · S = 3':'')},
 paint(f,k){
   plotStrokes(f,circleSet26);
   chordLesson26(f,k,0);
   const i=chordTargets26.indexOf(k);
   if(i>=0)f.at(1.78,1.83,'k = '+['√3','√17/2','√171/5'][i],berry,'n')
 }
};
specialChalk.baseTriple26=(f,t)=>plotStrokes(f,circleSet26);
attachWalk(tex`
@h26-4 x
:.05 1.91 -7.3 15 xy~f 5*x+8*ln(x) .17 1.96 b;d 1 5 T(1,5) b nw
四个选项都经过 T。沿曲线把 Q 移向 T，割线斜率的极限给出要找的方向。~All four lines pass through T. Move Q towards T on the curve. The secant slope tends to the slope we need.~k_{TQ}=5+\frac{8\ln(1+h)}h,\quad h=x_Q-1~special secant26
对函数求导，将切点横坐标代入。图中横向增加 0.2，沿切线升高 2.6。~Differentiate and substitute the abscissa of T. The tangent rises by 2.6 over a run of 0.2.~f'(x)=5+\frac8x,\qquad f'(1)=13~^R g 1 5 1.2 5 1.2 7.6;a 1.1 5 0.2 g s;a 1.2 6.3 2.6 g e;l 1 5 1.2 7.6 g
用点斜式把直线固定在 T 上，解得 D。拖动 h，检查两侧的割线是否都趋向这条绿线。~Anchor the line at T using point–slope form. This gives D. Vary h to see the secants converge from both sides.~y-5=13(x-1)\ \Longrightarrow\ y=13x-8~!;special live sec26
@h26-5 o
:-2.4 6.8 -2 9.5 e~d 4 8 P(4,8) k nw;d 0 0 O k sw
先用 P 确定开口向右的抛物线。标准式中 x 的系数等于焦距参数的两倍。~Use P to fix the right-opening parabola. The coefficient of x is twice the parameter in the given form.~8^2=2p_1\cdot4\ \Rightarrow\ p_1=8,\quad y^2=16x~p x^2/16 x -2 9.6 b;u 4 0 4 8 b
再代入开口向上的抛物线，得到第二个参数。两条曲线都经过 P。~Repeat with the upward-opening parabola. Both curves pass through P.~4^2=2p_2\cdot8\ \Rightarrow\ p_2=1,\quad x^2=2y~f x^2/2 -2.43 4.4 r;u 0 8 4 8 r
对称轴由一次项的变量决定。每个焦点到顶点的距离为相应参数的一半。~The linear variable identifies the axis. Each focus is half the corresponding parameter away from the vertex.~F_1=(p_1/2,0)=(4,0),\quad F_2=(0,p_2/2)=(0,1/2)~l 0 0 4 0 b;l 0 0 0 .5 r;d 4 0 F₁ b se;d 0 .5 F₂ r nw
放大焦点附近。两焦点与原点组成直角三角形，斜边正是所求距离，选 D。~Zoom in on the foci. Together with the origin they form a right triangle. Its hypotenuse is the required distance, giving D.~F_1F_2=\sqrt{4^2+(1/2)^2}=\frac{\sqrt{65}}2~!-.85 4.82 -.86 1.7 e;p x^2/16 x -1.52 2.55 b;f x^2/2 -1.35 2.4 r;R p 0 0 4 0 0 .5;d 4 0 F₁(4,0) b se;d 0 .5 F₂(0,½) r nw;d 0 0 O k sw;l 4 0 0 .5 p;a 2 .25 √65/2 p n
@h26-6 x+i
:-3.2 4.1 -.42 1.65 xy~l -3.2 1 4.1 1 r;a 3.3 1 y=1 r n
曲线要碰到上界，不能穿过它。若在 u 处取到 1，则分子与分母相等且不为零。图示几个候选参数。~The curve must touch the bound without crossing it. At a maximiser u the numerator and denominator are equal and nonzero. Compare the trial parameters.~u+2=e^u+a\ne0~F (x+2)/(exp(x)+.5) -3.2 4.1 p;f (x+2)/(exp(x)+1) -3.2 4.1 b;F (x+2)/(exp(x)+1.5) -3.2 4.1 s;a -.76 1.23 a=½ p n;a 1.2 .675 a=1.5 s s
分母在 u 处非零，因此该点在定义域内部。最大值点的切线水平，利用上一步等式约去一个公因子。~The nonzero denominator gives an interior point. Its tangent is horizontal. Use the preceding equality to simplify the quotient rule.~0=f'(u)=\frac{(e^u+a)-(u+2)e^u}{(e^u+a)^2}=\frac{1-e^u}{u+2}~^f (x+2)/(exp(x)+1) -3.2 4.1 b;l -1.14 1 1.14 1 g 4;d 0 1 (u,1) g n
分子等于零迫使 u 为零，代回可得 a。要确认最大值，再比较指数曲线与它在原点横坐标处的切线。~The numerator must vanish. Find u and then a. To check the global maximum, compare the exponential with its tangent at zero.~e^u=1\Rightarrow u=0,\quad a=2-e^0=1~!-2.4 1.7 -1.52 5.6 xy;f exp(x) -2.4 1.7 b;f x+1 -2.4 1.7 g;i exp(x) -2.4 1.7 b x+1;d 0 1 (0,1) g nw;a 1.24 3.46 eˣ b nw;a 1.43 2.43 x+1 g s
指数曲线除切点外都在切线上方。分母恒正，故函数不超过 1，且在 0 处取等，选 B。~The exponential lies above its tangent except at contact. The denominator is positive, giving an upper bound attained at zero. Choose B.~e^x\ge1+x\ \Rightarrow\ \frac{x+2}{e^x+1}\le1,\quad f(0)=1~!-3.2 4.1 -.42 1.65 xy;special live bound26
@h26-9 z
:-1.2 5 -3.7 3.7 c~v 0 0 3 2 b;d 3 2 z b ne
A 项。把蓝点关于实轴反射，实部保持不变，虚部反号。~A. Reflect the blue point in the real axis. The real part stays fixed while the imaginary part changes sign.~\overline{3+2i}=3-2i~u 3 2 3 -2 s;v 0 0 3 -2 g;d 3 -2 3−2i g se
B 项。模是原点到蓝点的直线距离。用直角三角形的两条直角边计算，排除 B。~B. The modulus is the straight-line distance from the origin. Use the two perpendicular legs to rule out B.~|z|=\sqrt{3^2+2^2}=\sqrt{13}\ne5~^R p 0 0 3 0 3 2;a 1.5 0 3 p s;a 3 1 2 p e;a 1.5 1 √13 b nw
C 项。平方后模变成原来的平方，辐角加倍，展开可核实新点坐标。~C. Squaring squares the modulus and doubles the argument. Expand to check the new coordinates.~z^2=9+12i+4i^2=5+12i~!-3 8 -1.35 14.2 c;v 0 0 3 2 b;d 3 2 z b e;arc 0 0 1.8 1.8 0 atan(2/3) b;arc 0 0 2.53 2.53 0 2*atan(2/3) g;v 0 0 5 12 g;d 5 12 5+12i g nw
D 项。分子与分母对应的箭头同向，前者恰为后者的两倍，商落在实轴上。故选 A、C、D。~D. The numerator points in the same direction as the denominator and is twice as long. The quotient lies on the real axis. Choose A, C and D.~\frac{z+3}{z-i}=\frac{6+2i}{3+i}=2\in\mathbb R~!-1.5 7.3 -1.5 3.8 c;v 0 0 6 2 p;d 6 2 z+3 p n;v 0 0 3 1 r;d 3 1 z−i r nw;d 2 0 2 g s

@h26-11 c+geo+i
:-2.3 2.3 -1.38 3.06 e~special baseTriple26;special triple26 start
作圆心到弦的垂线，它把弦平分。记第 i 个圆心到直线的距离为 $d_i$，用半径为 1 的直角三角形求弦长。~Drop perpendiculars from the centres. Each bisects its chord. Let $d_i$ be the distance from centre i to the line. The hypotenuse is a unit radius.~d_i<1,\qquad s_i=2\sqrt{1-d_i^2}~!;special baseTriple26;special triple26 detail
A 项。取图中的斜率，直线垂直于 $O_2O_3$。两圆心在法线方向上相距 2，平移直线无法让两个距离都小于 1。~A. Choose this slope so the line is perpendicular to $O_2O_3$. These centres are 2 apart along the normal, so translating the line cannot make both distances less than 1.~k=1/\sqrt3\ \Rightarrow\ d_2+d_3\ge2~!;special baseTriple26;l 1 0 0 sqrt(3) k;special triple26 a
B 项。等弦要求三心等距。必有两个在同侧，连线平行于所求直线，第三个在另一侧。各取一条边与对顶点之间的中位线。~B. Equal chords require equal distances. Two centres must be on the same side and form a parallel segment, with the third opposite. This gives the three midlines.~d_i=\sqrt3/2<1,\qquad s_i=1~!;special baseTriple26;U s -1 0 1 0 0 sqrt(3) -1 0;special triple26 b
C、D 都可以先取过原点的直线。用 u 表示直线倾斜角余弦的绝对值，上方圆也要被截出非零弦。~For C and D take lines through the origin. Set u to the absolute cosine of the inclination. The top chord must also be nonzero.~u=\frac1{\sqrt{1+k^2}},\quad d_1=d_2=|k|u,\quad d_3=\sqrt3u<1~!;special baseTriple26;special triple26 through
下方两圆的弦长都是 $2u$。将三段相加。要求总长为 3，可以找总长曲线与水平线的交点。~Both lower chords have length $2u$. Add all three lengths. Intersect the graph with the horizontal line to find when the sum is 3.~S=4u+2\sqrt{1-3u^2}=3~!-.04 .63 1.75 3.36 xy u S;p sin(x)/sqrt(3) 4*sin(x)/sqrt(3)+2*cos(x) 0 pi/2 b;l 0 3 .6 3 r;o 0 2 - b;o 1/sqrt(3) 4/sqrt(3) - b
把 $4u$ 移到右边，两边非负，平方后分解因式。两个根均在允许区间内，代回原式都成立。~Move $4u$ to the right. Both sides are nonnegative, so square and factor. Both roots are in range and satisfy the original equation.~(2u-1)(14u-5)=0\Rightarrow u=\tfrac12,\ \tfrac5{14}~u 5/14 1.75 5/14 3 g;u .5 1.75 .5 3 g;d 5/14 3 5/14 g nw;d .5 3 1/2 g ne
每个 u 对应一正一负两个斜率，画出四条不同的直线就足以证实 C。~Each u gives a positive and a negative slope. Four distinct lines suffice to prove C.~k^2=\frac1{u^2}-1\Rightarrow k=\pm\sqrt3,\ \pm\frac{\sqrt{171}}5~!-2.3 2.3 -1.38 3.06 e;special baseTriple26;special triple26 c
D 项。将总长写成常向量与单位向量的点积。单位向量与常向量同向时，投影最长。~D. Write the total as the dot product of a fixed vector and a unit vector. The projection is longest when both point in the same direction.~S=(4/\sqrt3,2)\cdot(\sqrt3u,\sqrt{1-3u^2})\le\frac{2\sqrt{21}}3~!-.4 2.7 -.35 2.32 e;arc 0 0 1 1 0 pi/2 s;v 0 0 4/sqrt(3) 2 p;d 4/sqrt(3) 2 (4/√3,2) p nw;v 0 0 2/sqrt(7) sqrt(3/7) g;d 2/sqrt(7) sqrt(3/7) 单位向量|Unit_vector g nw
同向时的 u 满足相交限制，等号能取到。故选 B、C、D。拖动正斜率，比较两个总长为 3 的位置与最大值的位置。~The alignment satisfies the intersection constraints, so equality is attained. Choose B, C and D. Vary the positive slope to compare both totals of 3 with the maximum.~u=\frac2{\sqrt{21}}\Rightarrow |k|=\frac{\sqrt{17}}2,\qquad S_{\max}=\frac{2\sqrt{21}}3~!-2.3 2.3 -1.38 3.06 e;special live sum26
@h26-13 t+x
:-3.35 3.35 -2.6 2.6 xy~b 0 pi/2 b;a pi/2 0 π/2 b s
严格递增先排除 $a=0$。展开和角公式，偶函数在相反横坐标处高度相等，正弦项必须消失。图示两个候选相位，暂取 $a=1$。~Strict increase rules out $a=0$. Expand the sum. Opposite inputs of an even function have equal heights, so the sine term vanishes. Both possible phases are shown for $a=1$.~f(x)-f(-x)=4\cos\theta\sin(ax)\equiv0\Rightarrow\cos\theta=0~f 2*cos(x) -3.35 3.35 r;f -2*cos(x) -3.35 3.35 b;d 0 2 θ=π/2 r nw;d 0 -2 θ=3π/2 b sw
相位为 $\pi/2$ 时从波峰起步，右侧先降。要让右侧先升，必须从波谷出发。~Phase $\pi/2$ starts at a peak and initially falls to the right. The required increase selects the trough.~\theta=3\pi/2,\qquad f(x)=-2\cos(ax)~f 2*cos(x) 0 pi/2 r 4;m 2*cos(x) 0 pi/2 r;f -2*cos(x) 0 pi/2 g 4;m -2*cos(x) 0 pi/2 g
第一个正波峰不能落在蓝色区间内部。橙色虚线取 $|a|=3$，它在区间内先升后降。更高的频率也会提前转向。~The first positive peak cannot be inside the blue interval. For $|a|=3$ the dashed orange curve turns too soon. Higher frequencies turn even earlier.~\pi/|a|\ge\pi/2\quad\Longrightarrow\quad |a|\in\{1,2\}~^F -2*cos(3*x) -.45 2.3 r;d pi/3 2 π/3 r n;u pi/3 0 pi/3 2 r;f -2*cos(3*x) pi/3 pi/2 r 3
两个允许的频率都在指定区间内递增。在 $x=2\pi/3$ 处作竖线，两幅图的交点高度相同。~Both allowed frequencies give increasing curves on the required interval. Draw the vertical at $x=2\pi/3$. Both graphs meet at the same height.~\cos(2\pi/3)=\cos(4\pi/3)=-1/2,\quad f(2\pi/3)=1~^f -2*cos(x) -3.35 3.35 b;f -2*cos(2*x) -3.35 3.35 p;u 2*pi/3 -2.36 2*pi/3 2.36 g;u 0 1 2*pi/3 1 g;d 2*pi/3 1 (2π/3,1) g ne;a -2.7 1.81 ∣a∣=1 b n;a -1.57 2 ∣a∣=2 p n
`);


// The full paper includes a second blank in Q13. Check both entries as a single attempt.
earlierQuestions.find(q=>q.id==='h26-13').blanks=[['θ',1.5*PI],['f(2π/3)',1]];
function pairedBlankDialog(q,previous=null){
  const fields=q.blanks.map(([label],i)=>`<label class="row"><span>${label} =</span><input id="${i?'attempt2':'attempt'}" class="grow" aria-label="${label}" autocomplete="off" placeholder="${L('可填 π 或分式','π or an expression')}"></label>`).join('');
  let resultState=previous;
  showDialog('试着作答',`<div class="stack"><span class="small">${qaMeta(q)}</span><div class="prompt">${rich(q.prompt)}</div>${fields}<div id="feedback" role="status"></div><p class="small">${L('两空一起核对。近似值请至少保留 4 位小数。','Check both blanks together. Keep at least four decimals for approximations.')}</p></div>
    <div class="dialog-foot">${button('close','','再看图','outline')+button('checkPair','check','核对','primary')+button('solution','list-checks','查看推导','light')}</div>`,false,()=>pairedBlankDialog(q,resultState));
  const inputs=[$('attempt'),$('attempt2')],feedback=$('feedback');
  const display=()=>{
    if(!resultState){feedback.textContent='';return}
    const ok=resultState.every(Boolean);
    feedback.innerHTML=result(resultState.map((valid,i)=>q.blanks[i][0]+(valid?' ✓':' ×')).join('　')+(ok?'':'　'+L('请检查标有 × 的答案。','Check the entries marked ×.')),!ok)+(ok?solutionBox(q):'')
  };
  display();
  for(const input of inputs)input.oninput=()=>{resultState=null;display()};
  inputs[0].onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();inputs[1].focus()}};
  inputs[0].focus();
  modal.querySelector('[data-act="checkPair"]').onclick=()=>{
    const matches=[];
    for(const [i,input] of inputs.entries()){
      try{
        const value=parseValue(input.value),goal=q.blanks[i][1];
        matches.push(Math.abs(value-goal)<.0001*Math.max(1,Math.abs(goal)))
      }catch{
        input.focus();resultState=null;
        feedback.textContent=L('请填写两空，检查括号和运算符。','Fill both entries and check the expression syntax.');return
      }
    }
    resultState=matches;display();
    const rec=progress[q.id]??={};rec.correct=matches.every(Boolean);rec.attempts=(rec.attempts||0)+1;
    if(!rec.correct)rec.flag=true;
    progressSave();syncFlag()
  }
}
{
  const singleAnswerDialog=actions.answer;
  actions.answer=()=>currentQuestion()?.id==='h26-13'?pairedBlankDialog(currentQuestion()):singleAnswerDialog()
}
