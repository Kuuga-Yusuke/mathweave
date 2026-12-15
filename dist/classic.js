'use strict';
// Walk-throughs for previously released Paper I experiments.
// A slider is local to its review diagram and never changes the source experiment.
liveLabs.unit20={
 label:['拖动角度，观察坐标投影','Change the angle to see both projections'],key:'t/π',min:0,max:2,step:.005,value:1/3,
 snap:u=>Math.abs(u*6-Math.round(u*6))<.045?Math.round(u*6)/6:u,
 read:u=>'P = ('+pretty(Math.cos(u*PI),3)+', '+pretty(Math.sin(u*PI),3)+')',
 paint(f,u){
  const t=u*PI,x=Math.cos(t),y=Math.sin(t);
  f.circle(0,0,1,1,royal,2.7);
  f.param(k=>[.25*Math.cos(k),.25*Math.sin(k)],0,t,violetInk,2.1);
  f.line(x,0,x,y,berry,1.7,dashGap);f.line(0,y,x,y,sea,1.7,dashGap);
  f.line(0,0,x,0,berry,3.8);f.line(0,0,0,y,sea,3.8);
  f.line(0,0,x,y,indigoInk,2.4);f.dot(x,y,'P',royal,x<0?'w':'e')
 }
};
liveLabs.fourth20={
 label:['沿四次幂轨迹移动','Trace the fourth-power curve'],key:'t/π',min:0,max:.5,step:.0025,value:.25,
 snap:u=>Math.abs(u-.25)<.01?.25:u,
 read:u=>'4x − 16y + 3 = '+pretty(4*Math.cos(u*PI)**4-16*Math.sin(u*PI)**4+3,4),
 paint(f,u){
  const x=Math.cos(PI*u)**4,y=Math.sin(PI*u)**4;
  plotStrokes(f,'p (1-x)^2 x^2 0 1 b;f x/4+3/16 -.19 1.22 r;a .85 .4 C₂ r n;a .073 .533 C₁ b e');
  f.line(0,y,x,y,sea,1.75,dashGap);f.line(x,0,x,y,sea,1.75,dashGap);
  f.dot(x,y,u===.25?'(1/4, 1/4)':'P',u===.25?sea:royal,'ne')
 }
};

attachWalk(tex`
@h20a-22（1） pol+c+t
:-1.34 1.34 -1.34 1.34 e~d 0 0 O k sw;d 1 0 t=0 b e;l 0 0 1 0 b
令 $k=1$。把角 t 的终边与单位圆的交点记作 P，在两轴上作投影。~With $k=1$, let P be the point on the unit circle at angle t. Project P onto each axis.~P=(\cos t,\sin t)~l 0 0 .5 sqrt(3)/2 k;l 0 0 .5 0 r;l 0 0 0 sqrt(3)/2 g;U p .5 0 .5 sqrt(3)/2 0 sqrt(3)/2;arc 0 0 .26 .26 0 pi/3 p;a .29 .18 t p ne;d .5 sqrt(3)/2 P b ne;a .35 0 cos_t r s;a 0 .5 sin_t g w
两坐标的平方和不变，P 到原点的距离恒为 1。先让 t 转过半圈。~The sum of the squared coordinates is constant, so P stays one unit from the origin. Trace a half-turn first.~OP^2=\cos^2t+\sin^2t=1~p cos(x) sin(x) 0 pi b;M cos(x) sin(x) 0 pi b π w
继续转到 $2\pi$ 会经过下半圆。反过来，圆上任一点的方位角都能作为 t，因此没有漏点。~Continuing to $2\pi$ traces the lower half. Conversely, every point on the circle has an angle t, so no point is missing.~C_1:\quad x^2+y^2=1~p cos(x) sin(x) pi 2*pi b;M cos(x) sin(x) pi 2*pi g;d 0 -1 3π/2 g s
拖动 t 检验各象限。投影的正负会改变，半径始终为 1。~Move t through the four quadrants. The projections change sign while the radius stays one.~x=\cos t,\qquad y=\sin t~!;special live unit20
@h20a-22（2） pol
:-.22 1.23 -.22 1.23 e~d 1 0 t=0 b s;d 0 1 π/2 b w
四次方非负，开平方后得到两个平方项。令 $u=\sqrt y$，它在 0 到 1 间的每个值都能取到。~The fourth powers are nonnegative, so their square roots are squares. Put $u=\sqrt y$, which covers the full unit interval.~\sqrt x+\sqrt y=1,\quad (x,y)=((1-u)^2,u^2)~p (1-x)^2 x^2 0 1 b;M (1-x)^2 x^2 0 1 g;a .49 .09 C₁ b ne
用极径在两轴上的投影替换极坐标，第二条曲线就变成直线。~Replace the polar expressions by horizontal and vertical projections. The second curve becomes a line.~\rho\cos\theta=x,\quad\rho\sin\theta=y\Rightarrow y=\frac x4+\frac3{16}~f x/4+3/16 -.2 1.2 r;a .85 .4 C₂ r n;d 0 3/16 3/16 r w
把第一条曲线的坐标代入直线，改用 u 作横轴。只有绿色区间里的零点能对应原题的交点。~Substitute the parametrisation into the line and use u as the horizontal variable. Only zeros in the green strip can give intersections.~4(1-u)^2-16u^2+3=0\iff12u^2+8u-7=0~!-1.55 1.24 -10 12 xy u y;b 0 1 g;f 12*x^2+8*x-7 -1.52 1 b
因式分解后，一根为负，不可能是平方根；另一根在允许范围内。~After factoring, discard the negative root since u is a square root. The other root is admissible.~(2u-1)(6u+7)=0\Rightarrow u=\tfrac12~o -7/6 0 −7/6 r n;d .5 0 1/2 g n
回到原图。取 $t=\pi/4$ 就能到达唯一交点。拖动参数，观察直线方程的左端何时为 0。~Return to the plane. The unique intersection is reached at $t=\pi/4$. Move t and watch for a zero residual in the line equation.~x=(1-\tfrac12)^2=\tfrac14,\qquad y=(\tfrac12)^2=\tfrac14~!-.22 1.23 -.22 1.23 e;special live fourth20
`);

liveLabs.axis23={
 label:['改变参数，寻找临界位置','Find the limiting vertex position'],key:'a',min:-.5,max:3.4,step:.01,value:2,
 snap:a=>Math.abs(a-2)<.04?2:a,
 read:a=>'a/2 = '+pretty(a/2,3)+'   ·   '+(a>=2?L('全段递减','Decreasing throughout'):L('有上升段','Contains an increasing segment')),
 paint(f,a){
  const y=x=>Math.pow(2,x*(x-a)),v=a/2;
  f.band(0,1,royal);f.curve(y,-.3,1.93,'#a8b8d2',2);
  if(v>0)f.curve(y,0,Math.min(v,1),sea,3.3);
  if(v<1)f.curve(y,Math.max(0,v),1,berry,3.3);
  f.line(v,.04,v,2.9,violetInk,1.7,dashGap);
  f.dot(v,y(v),'a/2',violetInk,'s');
  f.dot(0,1,'0',indigoInk,'w',true);f.dot(1,y(1),'1',indigoInk,'e',true)
 }
};
liveLabs.foci23={
 label:['调节蓝色椭圆的长半轴','Adjust the blue semi-major axis'],key:'a',min:1.01,max:2.45,step:.002,value:2/Math.sqrt(3),
 snap:a=>Math.abs(a-2/Math.sqrt(3))<.014?2/Math.sqrt(3):a,
 read:a=>'√3 e₁ = '+pretty(Math.sqrt(3*(1-1/a**2)),4)+'  ·  e₂ = '+pretty(Math.sqrt(3)/2,4),
 paint(f,a){
  const c=Math.sqrt(a*a-1);
  f.circle(0,0,2,1,sea,2.5,dashGap);f.circle(0,0,a,1,royal,2.9);
  f.line(0,0,0,1,indigoInk,2.3);f.line(0,1,c,0,royal,2.2);f.line(0,0,c,0,royal,2.9);
  f.dot(0,1,'1',indigoInk,'n');
  for(let s of [-1,1]){
   f.dot(s*Math.sqrt(3),0,s===1?'c₂':'',sea,'s');
   f.dot(s*c,0,s===1?'c₁':'',royal,'n')
  }
 }
};
// From P=(0,−2) to centre C=(2,0), the contact chord meets PC at (3/4,−5/4).
specialChalk.contact23=(f,t,mode)=>{
 const p=[0,-2],c=[2,0],h=Math.sqrt(15)/4,alpha=Math.atan(Math.sqrt(5/3));
 const a=[.75-h,-1.25+h],b=[.75+h,-1.25-h];
 const ray=(start,end,r,k,w)=>f.line(...start,...end.map((x,i)=>start[i]+r*(x-start[i])),k,w);
 if(mode==='tangent'){
   for(const [point,name,loc] of [[a,'T','nw'],[b,'U','s']]){
    ray(p,point,t,berry,2.8);ray(c,point,t,royal,2.45);
    if(t>.85){
     f.dot(...point,name,berry,loc);
     const q=p.map((x,i)=>.19*(x-point[i])/Math.sqrt(3));
     const v=c.map((x,i)=>.19*(x-point[i])/Math.sqrt(5));
     const m=point.map((x,i)=>x+q[i]),n=point.map((x,i)=>x+v[i]),z=m.map((x,i)=>x+v[i]);
     f.line(...m,...z,indigoInk,1.55);f.line(...z,...n,indigoInk,1.55)
    }
   }
   f.at(a[0]/2,(a[1]-2)/2,'√3',berry,'w');f.at((a[0]+2)/2,a[1]/2,'√5',royal,'n')
 }else if(mode==='half'){
   g.globalAlpha*=t;
   f.region([p,a,c],sea,2.1,sea+'1d');f.region([p,b,c],violetInk,2.1,violetInk+'10');
   for(const s of [-1,1]){
    const r=s<0?.48:.64;
    f.param(u=>[r*Math.cos(u),-2+r*Math.sin(u)],PI/4,PI/4+s*alpha*t,s<0?violetInk:sea,2.6)
   }
   f.at(.25,-1.32,'α/2',sea,'w')
 }else{
   f.param(u=>[Math.cos(u),-2+Math.sin(u)],PI/4-alpha,PI/4-alpha+2*alpha*t,berry,3.3);
   f.at(.95,-1.05,'α',berry,'n')
 }
};
liveLabs.zeros23={
 label:['改变频率，注意闭区间端点','Vary frequency and watch both endpoints'],key:'ω',min:.5,max:4,step:.01,value:2,
 snap:w=>Math.abs(w-Math.round(w))<.035?Math.round(w):w,
 read:w=>L('区间内零点数 ','Zeros in the interval ')+(Math.floor(w)+1),
 paint(f,w){
  const n=Math.floor(w);
  f.band(0,TAU,royal);f.curve(x=>Math.cos(w*x)-1,0,TAU,royal,2.7);
  for(let k=0;k<=n;k++)f.dot(TAU*k/w,0,'k='+k,n===2?sea:berry,'n');
  f.at(TAU,-1.92,'2π',indigoInk,'e')
 }
};

attachWalk(tex`
@h23-2 z+v
:-1.33 2.5 -1.42 2.53 c~v 0 0 1 -1 b;v 0 0 2 2 p;d 1 -1 1−i b se;d 2 2 2+2i p n
分子分母同乘 $1-i$ 消去分母的虚部。商在负虚轴上，离原点半个单位。~Multiply top and bottom by $1-i$ to make the denominator real. The quotient lies half a unit down the imaginary axis.~z=\frac{(1-i)^2}{2(1+i)(1-i)}=\frac{-2i}{4}=-\frac i2~v 0 0 0 -.5 r;d 0 -.5 z=−i/2 r w
把 z 关于实轴翻折。两个点横坐标相同，纵坐标互为相反数。~Reflect z in the real axis. The points have equal real parts and opposite imaginary parts.~\bar z=\frac i2~!-.95 .95 -1.3 1 c;d 0 -.5 z=−i/2 r e;arc 0 0 .5 .5 -pi/2 pi/2 p;d 0 .5 z̄=i/2 p w;d 0 0 O k w
从共轭点指向 z，再把向量平移到原点。方向竖直向下，长度为 1。~Draw the vector from the conjugate to z, then translate it to the origin. It points straight down one unit.~z-\bar z=-\tfrac i2-\tfrac i2=-i~v -.37 .5 -.37 -.5 p;u 0 .5 -.37 .5 p;u 0 -.5 -.37 -.5 p;v 0 0 0 -1 g;d 0 -1 −i g s
@h23-4 x+i
:-.4 2.05 -1.46 2.2 xy x g~b 0 1 b;f x^2-x -.38 2.04 s;a 1.59 .9386 a=1 s e
底数 2 大于 1，外层指数函数保留大小关系。只需使内层二次函数递减。配方后标出对称轴。~Base 2 is greater than one, so exponentiation preserves order. Complete the square to locate the axis of the inner quadratic.~g(x)=x(x-a)=(x-a/2)^2-a^2/4~u .5 -1.32 .5 2.1 p;d .5 -.25 a/2 p s
若顶点在 1 左侧，区间内就留有一段上升曲线。图示 $a=1$，橙色部分给出了反例。~If the vertex is left of 1, a rising segment remains in the interval. The orange segment shows the failure for $a=1$.~a/2<1\Rightarrow g'(x)=2x-a>0\quad(\max(0,a/2)<x<1)~f x^2-x 0 .5 g 4;f x^2-x .5 1 r 4;o 0 0 0 k n;o 1 0 1 k n
把对称轴移到 1 处。此时区间内部的每个点都在顶点左侧，所以等号也符合。~Move the axis to 1. Every interior point is now to the left of the vertex, so equality works too.~\frac a2\ge1\iff a\ge2~!;b 0 1 b;f x^2-2*x -.34 1.99 b;f x^2-2*x 0 1 g 4;u 1 -1.3 1 2.08 p;o 0 0 0 k n;o 1 -1 1 p s
回到原函数。拖动 a，看阴影区间里的上升段何时完全消失。~Return to the original function. Change a to see when the rising segment disappears from the shaded interval.~2^{x(x-a)}\ \text{on}\ (0,1),\qquad a\in[2,+\infty)~!-.37 1.97 -.36 3.05 xy x y;special live axis23
@h23-5 o
:-2.64 2.64 -1.47 1.47 e~e 0 0 2 1 g;d 2 0 2 g e;d 0 1 1 k n;d 0 0 O k sw
两椭圆的短半轴都是 1。先用已知长半轴为 2 的椭圆，求出焦点到中心的距离。~Both semi-minor axes equal 1. The second ellipse has semi-major axis 2, so its focal distance from the centre is known.~c_2^2=2^2-1=3,\qquad e_2=\frac{\sqrt3}2~L g 0 0 0 1 sqrt(3) 0 0 0;d sqrt(3) 0 c₂ g s;d -sqrt(3) 0 - g;a .86 .5 2 g ne
将离心率的倍数关系反过来读。第一椭圆的焦距是长轴长的一半，右焦点便在中心与右顶点的正中间。~Read the eccentricity relation in reverse. The first right focus is halfway from the centre to its right vertex.~e_1=\frac{e_2}{\sqrt3}=\frac12,\qquad c_1=\frac a2~l 0 0 2/sqrt(3) 0 b 3;d 1/sqrt(3) 0 c₁ b s;d 2/sqrt(3) 0 a b n
用短半轴、半焦距和长半轴组成直角三角形。由 $a>1$ 取正根。~The semi-minor axis, focal distance and semi-major axis form a right triangle. Take the positive root since $a>1$.~a^2=1+\left(\tfrac a2\right)^2\Rightarrow a=\frac{2\sqrt3}3~R b 0 0 0 1 1/sqrt(3) 0;e 0 0 2/sqrt(3) 1 b;a .28 .5 a b w
拖动 a，比较两椭圆的离心率。绿色椭圆固定，蓝色椭圆在答案附近会吸附到精确值。~Vary a and compare the eccentricities. The green ellipse stays fixed and the blue one snaps to the exact solution.~e_1=\sqrt{1-\frac1{a^2}},\qquad \sqrt3e_1=e_2~!;special live foci23
@h23-6 c+tri+t
:-1.38 4.87 -2.91 2.75 e~e 2 0 sqrt(5) sqrt(5) b;d 0 -2 P k sw
配方定位圆心 C，连接外点 P 与 C。因为 $PC$ 大于半径，所以可以作两条切线。~Complete the square to locate the centre C. Join P to C. The distance exceeds the radius, so there are two tangents.~(x-2)^2+y^2=5,\quad C=(2,0),\quad PC=\sqrt{2^2+2^2}=2\sqrt2~d 2 0 C b ne;u 0 -2 2 0 k;a 1.24 -.76 2√2 k se
作切线 PT、PU。切点处半径垂直于切线，已知斜边 PC 和一条直角边 CT，就能求出切线长。~Draw tangents PT and PU. The radius is perpendicular to each tangent, so the hypotenuse PC and leg CT give the tangent length.~PT=\sqrt{PC^2-CT^2}=\sqrt{8-5}=\sqrt3~special contact23 tangent
两个直角三角形的斜边相同，半径相等，因此全等。PC 平分夹角，可以从同一个三角形读出半角的正弦和余弦。~The right triangles share a hypotenuse and have equal radii, so they are congruent. PC bisects the angle, giving both half-angle ratios.~\sin\frac\alpha2=\frac{\sqrt5}{2\sqrt2},\quad\cos\frac\alpha2=\frac{\sqrt3}{2\sqrt2}~special contact23 half
用二倍角公式把半角的两个比值合成原夹角的正弦。~Combine the two ratios by the double-angle formula to recover the sine of the full angle.~\sin\alpha=2\sin\frac\alpha2\cos\frac\alpha2=\frac{\sqrt{15}}4~special contact23 whole
@h23-15 t+x+i
:-.42 6.73 -2.33 .66 xy x y~b 0 2*pi b;f cos(2.5*x)-1 0 2*pi b;a 2*pi -1.91 2π k e;a 3.75 -2 ω=2.5 b s
余弦的最大值是 1，图像只有在波峰处才到达横轴。图示 $\omega=2.5$。~Cosine reaches one only at a peak. The example uses $\omega=2.5$, so mark the peaks on the axis.~\cos(\omega x)=1\iff x_k=\frac{2k\pi}{\omega},\quad k=0,1,2,\ldots~d 0 0 k=0 g n;d 4*pi/5 0 k=1 g n;d 8*pi/5 0 k=2 g n
闭区间包含原点，第三个零点对应 $k=2$。它恰好落到右端点时，仍然计数。~The closed interval counts zero, so the third zero is indexed by $k=2$. It still counts at the right endpoint.~x_2=\frac{4\pi}{\omega}\le2\pi\iff\omega\ge2~!;b 0 2*pi b;f cos(2*x)-1 0 2*pi b;d 0 0 k=0 g n;d pi 0 k=1 g n;d 2*pi 0 k=2 g n;a 2*pi -1.91 2π k e;a pi/2 -2 ω=2 b s
第四个零点必须在右端点之外。若 $\omega=3$，它就在端点上，已有四个零点。~The fourth zero must lie beyond the right endpoint. At $\omega=3$ it lands exactly on the endpoint, giving four zeros.~x_3=\frac{6\pi}{\omega}>2\pi\iff\omega<3~!;b 0 2*pi b;f cos(3*x)-1 0 2*pi b;d 0 0 k=0 g n;d 2*pi/3 0 k=1 g n;d 4*pi/3 0 k=2 g n;d 2*pi 0 k=3 r n;a 2*pi -1.91 2π r e;a pi -2 ω=3 b s
合并两端的条件。拖频率滑块经过 2 和 3，观察零点个数的跳变。~Combine the two restrictions. Slide the frequency across 2 and 3 to see the count change.~2\le\omega<3~!;special live zeros23
`);

liveLabs.turn23={
 label:['改变 a，观察极小点','Change a to track the minimum'],key:'a',min:-1,max:1.6,step:.01,value:.5,
 snap:a=>Math.abs(a)<.02?0:a,
 read:a=>a>0?'x₀ = '+pretty(-Math.log(a),4)+'  ·  min f ≈ '+pretty(1+a*a+Math.log(a),4):L('在整个实轴上递减','Decreasing on the entire line'),
 paint(f,a){
  const y=x=>a*(Math.exp(x)+a)-x,v=a>0?-Math.log(a):5;
  f.curve(y,-3.5,v,royal,2.7);
  if(a>0){
   f.curve(y,v,5,sea,2.7);f.line(v,-4.3,v,y(v),violetInk,1.8,dashGap);
   f.dot(v,y(v),L('最低点','Minimum'),berry,'n')
  }
 }
};
liveLabs.gap23={
 label:['检查每个 a 的最小差','Check the smallest gap at each a'],key:'a',min:.18,max:1.5,step:.005,value:Math.SQRT1_2,
 snap:a=>Math.abs(a-Math.SQRT1_2)<.018?Math.SQRT1_2:a,
 read:a=>'q(a) ≈ '+pretty(a*a-Math.log(a)-.5,5)+'  ≥  (ln 2)/2',
 paint(f,a){
  const u=-Math.log(a),y=x=>a*(Math.exp(x)+a)-x,z=2*Math.log(a)+1.5;
  f.curve(y,-2.68,3.55,royal,2.75);f.line(-2.68,z,3.55,z,berry,2.4);
  f.line(u,z,u,y(u),sea,3.6);f.dot(u,z,'',berry);f.dot(u,y(u),'min f',royal,'n');
  f.at(u,(z+y(u))/2,'q(a)',sea,'e')
 }
};
liveLabs.perp24={
 label:['移动向量端点','Move the vector tips'],key:'x',min:0,max:4,step:.025,value:2,
 snap:u=>Math.abs(u-2)<.045?2:u,
 read:u=>L('数量积 = ','Dot product = ')+pretty((u-2)**2,5),
 paint(f,u){
  f.line(2,u,2,u-4,violetInk,1.8,dashGap);
  f.vector(0,0,2,u,royal,3);f.vector(0,0,2,u-4,berry,3);
  f.at(2,u,'b',royal,'ne');f.at(2,u-4,'b−4a',berry,'se');
  if(u===2)plotStrokes(f,'L g .25 .25 .5 0 .25 -.25')
 }
};
liveLabs.join24={
 label:['调节 a，检查左段和接点','Adjust a and check the join'],key:'a',min:-1.5,max:.8,step:.01,value:-.5,
 snap:u=>Math.abs(u+1)<.03?-1:Math.abs(u)<.03?0:u,
 read:u=>u<-1?L('接点向下跳','Downward jump'):u>0?L('左段有下降部分','Left piece falls near zero'):L('两段合起来严格递增','Strictly increasing throughout'),
 paint(f,a){
  const y=x=>-x*x-2*a*x-a;
  f.curve(y,-2.5,0,royal,2.75);f.curve(x=>Math.exp(x)+Math.log1p(x),0,1.22,sea,2.75);
  if(a>0){f.curve(y,-a,0,berry,3.4);f.dot(-a,y(-a),L('顶点','Vertex'),berry,'n')}
  if(a!==-1){
   f.line(0,-a,0,1,a<-1?berry:violetInk,2.5,dashGap);
   f.dot(0,-a,'−a',royal,'w',true)
  }
  f.dot(0,1,'(0, 1)',sea,'e')
 }
};

attachWalk(tex`
@h23-19（1） x
:-3.6 2.9 -3.1 4 xy x f′~u -3.6 -1 2.9 -1 s;a 2.18 -1 −1 s s
单调性由导数符号决定。若 $a\le0$，指数项乘以 a 后不大于零，导数不可能变号。图示 $a=-1$ 和 $a=0$。~Start with the sign of the derivative. For $a\le0$ the exponential term is nonpositive, so the derivative stays negative. Compare $a=-1$ and $a=0$.~f'(x)=ae^x-1\le-1<0~f -exp(x)-1 -3.45 .72 b;f -1 -3.45 2.74 g;a 1.8 -1 a=0 g n;a 0 -2 a=−1 b sw
若 $a>0$，导数随 x 严格增加，只能穿过横轴一次。取 $a=1/2$，零点为 $\ln2$。~For $a>0$, the derivative is strictly increasing and crosses the axis exactly once. With $a=1/2$ the zero is $\ln2$.~ae^x-1=0\iff x=-\ln a~!;f .5*exp(x)-1 -3.45 ln(2) b;f .5*exp(x)-1 ln(2) 2.29 g;d ln(2) 0 ln2 p s;a -1.53 -.89 f′<0 b s;a 1.69 1.71 f′>0 g e
回到原函数。$a\le0$ 时在实轴递减。$a>0$ 时在分界点左侧递减、右侧递增。拖动滑块经过 0 作比较。~Return to the function. It decreases everywhere for $a\le0$. For $a>0$ it decreases to the left of the turning point and increases to the right. Move a across zero.~a>0:\quad x_0=-\ln a,\quad f(x_0)=1+a^2+\ln a~!-3.55 5.1 -4.5 6.5 xy x f;special live turn23
@h23-19（2） x+i
:-2.7 3.6 -2.42 5.3 xy x f~f .5*exp(x)+.25-x -2.6 2.78 b;f 1.5-2*ln(2) -2.6 3.48 r;a -1.52 1.88 a=1/2 b nw
固定正参数 a，先让 x 变化。导数从负变正的地方就是蓝线的最低点，图中取 $a=1/2$。~Fix a positive a and vary x. The derivative changes from negative to positive at the lowest point of the blue graph. Here $a=1/2$.~f'(x)=ae^x-1,\quad \min f=f(-\ln a)=1+a^2+\ln a~u ln(2) -2.2 ln(2) 1.25-ln(2) p;d ln(2) 1.25-ln(2) min_f b n
从最低点减去题中的目标高度。只要这段竖直间距对所有正 a 都大于零，就能证明原式。~Subtract the target from that minimum. A positive gap for every positive a proves the claim.~q(a)=1+a^2+\ln a-(2\ln a+\tfrac32)=a^2-\ln a-\tfrac12~l ln(2) 1.5-2*ln(2) ln(2) 1.25-ln(2) g 4;d ln(2) 1.5-2*ln(2) - r;a ln(2) .33 q(a) g e
这次横轴换为 a。求导后，分母为正，分子从负变正，确定间距的最小值位置。~Now plot against a. The denominator in the derivative is positive and its numerator changes from negative to positive. This locates the smallest gap.~q'(a)=\frac{2a^2-1}{a},\qquad a_0=\frac1{\sqrt2}~!-.21 2.21 -.53 3.51 xy a q;f x^2-ln(x)-.5 .022 1/sqrt(2) b;f x^2-ln(x)-.5 1/sqrt(2) 2.17 g;d 1/sqrt(2) ln(2)/2 1/√2 g n
代回得到的最小间距仍然严格为正。绿色窄带是所有参数都能保证的差值下界。~Substitution gives a strictly positive minimum. The green band shows the gap guaranteed for every parameter.~q(a)\ge q(1/\sqrt2)=\frac{\ln2}2>0~i ln(2)/2 .01 2.2 g;l 0 ln(2)/2 2.2 ln(2)/2 g;a 1.6 ln(2)/2 (ln2)/2 g n
因此原函数始终高于目标。拖动 a，观察最低点和目标线同步改变时，两者之间仍有间隔。~Thus the graph always stays above the target. Move a to see the minimum and the target change together with a gap between them.~f(x)\ge2\ln a+\frac32+\frac{\ln2}2>2\ln a+\frac32~!-2.7 3.6 -2.42 5.3 xy x f;special live gap23
@h24-3 v+x
:-1.1 3.75 -2.21 4.03 e~v 0 0 0 1 g;v 0 0 2 3 b;a 0 1 a g w;a 2 3 b b e
从向量 b 的终点向下平移 4 个单位，得到差向量的终点。图示先取 $x=3$。~Move the tip of b down four units to locate the tip of the difference. Start with the example $x=3$.~\vec b-4\vec a=(2,x-4)~v 2 3 2 -1 p;v 0 0 2 -1 r;a 2 1 −4a p e;a 2 -1 b−4a r e
两非零向量垂直等价于数量积为零。把数量积作为纵坐标，寻找与横轴相遇的位置。~The two nonzero vectors are perpendicular exactly when their dot product vanishes. Plot this product against x and seek a zero.~\vec b\cdot(\vec b-4\vec a)=4+x(x-4)=(x-2)^2~!-.42 4.48 -.82 5.2 xy x 数量积|Dot_product;f (x-2)^2 -.21 4.21 b;d 3 1 (3,1) p ne
平方数只有在底数为零时才为零，抛物线与横轴相切，所以只有一个解。~The square vanishes only when its base is zero. The parabola touches the axis at just one point.~(x-2)^2=0\iff x=2~l .24 0 3.77 0 g;u 2 0 2 4.7 p;d 2 0 (2,0) g s
代回两向量，方向恰好成直角。拖动 x，比较两侧的数量积。~Substitution gives a right angle. Move x to compare the dot product on either side.~x=2:\quad (2,2)\cdot(2,-2)=0~!-.92 3.83 -4.4 4.4 e;special live perp24
@h24-6 x+i
:-2.45 1.38 -3.3 4.5 xy x y~f -x^2+x+.5 -2.4 0 b;f exp(x)+ln(1+x) 0 1.26 g;o 0 .5 −a b w;d 0 1 1 g e
先把整轴拆成两段。右段与 a 无关，导数的两项均为正，因此它始终递增。图中左段先取 $a=-1/2$。~Split at zero. The right piece does not depend on a. Both derivative terms are positive, so this piece always rises. The left example uses $a=-1/2$.~x\ge0:\quad f'(x)=e^x+\frac1{1+x}>0~f exp(x)+ln(1+x) 0 1.23 g 4;m exp(x)+ln(1+x) 0 1.16 g f′>0 w
左段开口向下，顶点必须在分界点或右侧。若 $a>0$，如图取 $a=0.7$，靠近零的橙色部分就会下降。~The left parabola opens downward, so its vertex must be at or right of the join. With $a=0.7$ the orange segment falls before zero.~x<0:\quad -2(x+a)\ge0\ \text{for all }x<0\iff a\le0~!;f -x^2-1.4*x-.7 -2.32 -.7 b;f -x^2-1.4*x-.7 -.7 0 r 4;u -.7 -3 -.7 2 p;d -.7 -.21 −a p n;o 0 -.7 - r;f exp(x)+ln(1+x) 0 1.26 g;d 0 1 1 g e
再比接点两侧。左极限不能高于右段起点，否则即使每段都递增，跨过零也会下降，如图中 $a=-1.5$。~Compare the two sides at zero. A left limit above the right starting value produces a drop across the join even when each piece rises, as at $a=-1.5$.~\lim_{x\to0^-}f(x)=-a\le f(0)=1\iff a\ge-1~!;f -x^2+3*x+1.5 -2.4 0 b;f exp(x)+ln(1+x) 0 1.26 g;o 0 1.5 1.5 b w;d 0 1 1 g e;v .16 1.5 .16 1 r
在数轴上取两个条件的交集。左极限等于接点值也允许，因为左段取不到该极限。~Intersect the two restrictions. Equality at the join is allowed because the left piece never attains its limiting value.~a\le0,\quad a\ge-1\Rightarrow -1\le a\le0~!-2.25 1.28 0 4 n;w -2 0 3 -] b - 0;w -1 1 2 [- p −1 -;w -1 0 1 [] g −1 0;u -1 2 -1 1 s;u 0 3 0 1 s
拖动 a 检验两个边界。$a=-1$ 时两段相接，$a=0$ 时左边顶点的横坐标恰为 0。~Test the boundary values. At $a=-1$ the pieces meet. At $a=0$ the left vertex is exactly at the join in x.~a\in[-1,0]~!-2.45 1.38 -3.3 4.5 xy x y;special live join24
`);

const sineCrossings24=Array.from({length:6},(_,k)=>{
 const lo=k*PI/3,hi=lo+PI/9;
 // Each interval has opposite signs at its ends, and a strictly monotone difference.
 const gap=x=>2*Math.sin(3*x-PI/6)-Math.sin(x);
 let l=lo,r=hi;
 for(let i=0;i<46;i++){const m=(l+r)/2;if(gap(m)*gap(lo)>0)l=m;else r=m}
 return {lo,hi,x:(l+r)/2}
});
specialChalk.six24=(f,t,stage)=>{
 const b=x=>2*Math.sin(3*x-PI/6);
 for(const [k,{lo,hi,x}] of sineCrossings24.entries()){
  const u=clamp(6*t-k,0,1);if(u<=0)continue;
  if(stage==='band')f.band(lo,lo+u*(hi-lo),sea);
  if(stage==='slope'){
   f.curve(b,lo,lo+u*(hi-lo),k%2?violetInk:berry,3.7);
   if(u>.92){f.dot(lo,b(lo),'',indigoInk);f.dot(hi,b(hi),'',indigoInk)}
  }
  if(stage==='roots')f.dot(x,Math.sin(x),String(k+1),sea,k%2?'s':'n')
 }
};
liveLabs.phaseWindow25={
 label:['滑动相位窗口','Slide the phase interval'],key:'t',min:-PI,max:PI,step:.01,value:0,
 read:t=>'cos y = '+pretty(Math.cos(windowCos25(t).m),4),
 paint(f,t){
  const {l,r,m}=windowCos25(t);
  f.band(l,r,royal);f.curve(Math.cos,-6.45,6.45,royal,2.7);
  f.line(-6.35,-Math.sqrt(3)/2,6.35,-Math.sqrt(3)/2,sea,2.3,dashGap);
  f.line(l,1.24,r,1.24,violetInk,3.3);f.dot(l,1.24,'t−5π/6',violetInk,'n');f.dot(r,1.24,'t+5π/6',violetInk,'n');
  f.line(m,1.24,m,Math.cos(m),berry,1.7,dashGap);f.dot(m,Math.cos(m),'y',berry,'s')
 }
};
liveLabs.phaseBound25={
 ...liveLabs.wave25,read:t=>'max ≈ '+pretty(max25(t).mx,4)
};
liveLabs.meet24={
 label:['平移对数曲线，寻找共切','Shift the log graph to find a shared tangent'],key:'a',min:-.4,max:1.45,step:.005,value:Math.LN2,
 snap:a=>Math.abs(a-Math.LN2)<.025?Math.LN2:a,
 read:a=>'a − ln 2 = '+pretty(a-Math.LN2,5),
 paint(f,a){
  f.curve(x=>Math.exp(x)+x,-1.32,1.18,royal,2.65);f.curve(x=>Math.log1p(x)+a,-.995,1.24,berry,2.65);
  f.line(-1.28,-1.56,1.23,3.46,sea,2.55);
  const dy=a-Math.LN2;
  if(Math.abs(dy)>.0001){
   f.line(-1.18,-1.36+dy,.67,2.34+dy,violetInk,2.2,dashGap);
   f.line(-.5,0,-.5,dy,indigoInk,2.45);f.dot(-.5,0,'',sea)
  }
  f.dot(0,1,'A',royal,'nw');f.dot(-.5,dy,'B',berry,'se')
 }
};

attachWalk(tex`
@h24-7 t+x
:-.35 6.73 -2.52 2.5 xy x y~f sin(x) 0 2*pi b;f 2*sin(3*x-pi/6) 0 2*pi r;d 0 0 0 b w;d 2*pi 0 2π b e
蓝线高度不超过 1，先画出上下边界。橙线只有进入这条水平带才可能和蓝线相交。~The blue curve stays between −1 and 1. Draw these boundaries. Only the parts of the orange curve inside the strip can cross the blue one.~u=3x-\frac\pi6,\qquad |2\sin u|\le1~u 0 1 2*pi 1 g;u 0 -1 2*pi -1 g;r 0 -1 2*pi 1 g;a -.13 1 1 g w;a -.13 -1 −1 g w
把 $|u-k\pi|\le\pi/6$ 换回 x，得到六段。另有孤立端点 $2\pi$，此处两函数值为 0 和 $-1$，并不相交。~Translate $|u-k\pi|\le\pi/6$ into x to get six intervals. At the isolated endpoint $2\pi$ the heights are zero and $-1$, so there is no crossing there.~I_k=\left[\frac{k\pi}3,\frac{k\pi}3+\frac\pi9\right],\quad k=0,\ldots,5~special six24 band;d 2*pi -1 −1 r e
记每段为 $[a,b]$。橙线两端各触及一条边界，蓝线始终在其间。连续性保证每段至少有一个交点。~On each interval $[a,b]$ the orange curve runs from one boundary to the other while the blue curve stays between them. Continuity gives at least one crossing.~g(x)=2\sin u-\sin x,\quad g(a)g(b)\le0~special six24 slope
在每一段内，橙线斜率不变号，绝对值还大于蓝线的最大斜率绝对值。因此差函数严格单调，不能第二次穿过零。~On each interval the orange slope keeps its sign and its magnitude exceeds every possible blue slope. The difference is strictly monotone and cannot cross zero twice.~|6\cos u|\ge3\sqrt3>1\ge|\cos x|~!-0.3 6.69 -7.36 7.36 xy x y′;f cos(x) 0 2*pi b;f 6*cos(3*x-pi/6) 0 2*pi r;special six24 band;u 0 3*sqrt(3) 2*pi 3*sqrt(3) p;u 0 -3*sqrt(3) 2*pi -3*sqrt(3) p;a 0 3*sqrt(3) 3√3 p w;a 0 -3*sqrt(3) −3√3 p w
回到两条原曲线。六段各有且仅有一个交点，依次标号核对。~Return to the original curves. Number the unique crossing in each of the six intervals.~N=6\times1=6~!-.35 6.73 -2.52 2.5 xy x y;f sin(x) 0 2*pi b;f 2*sin(3*x-pi/6) 0 2*pi r;special six24 roots
@h24-12 o+tri
:-8.5 8.5 -6.75 6.75 e~p 4*sqrt(1+x^2/20) x -6.71 6.71 b;p -4*sqrt(1+x^2/20) x -6.71 6.71 b;d -6 0 F₁ k sw;d 6 0 F₂ k e;l 6 5 6 -5 r;d 6 5 A r ne;d 6 -5 B r se
右焦点处的竖直弦关于 x 轴对称。因此焦点就是弦的中点，可以把 10 平分成两段。~The vertical focal chord is symmetric about the transverse axis. The right focus bisects the chord of length ten.~AF_2=BF_2=\frac{AB}{2}=5~l 6 0 6 5 g 3.4;a 6 2.5 5 g e;a 6 -2.5 5 r e
连接 A 和左焦点。A 在右支，两条焦半径之差就是实轴长。~Join A to the left focus. On the right branch the farther focal distance minus the nearer one equals the transverse axis length.~2a=AF_1-AF_2=13-5=8,\qquad a=4~l -6 0 6 5 p;a 0 2.5 13 p n;l -4 0 4 0 b 3;d -4 0 - b;d 4 0 - b;a 0 0 2a=8 b s
焦点连线垂直于这条弦，用勾股定理算出两焦点的距离。~The focal axis is perpendicular to the chord. Apply Pythagoras to find the distance between the foci.~(2c)^2=13^2-5^2=144,\qquad c=6~R g -6 0 6 0 6 5;L k 5.44 0 5.44 .56 6 .56;a -2.72 0 2c=12 g n
把半焦距和实半轴从同一原点量起。双曲线的半焦距更长，离心率应大于 1。~Measure both distances from the centre. The focus lies beyond the vertex, as expected for a hyperbola.~e=\frac ca=\frac64=\frac32~^l 0 0 4 0 b 4;d 0 0 O k sw;d 4 0 a=4 b s;u 0 0 0 1.5 g;u 6 0 6 1.5 g;l 0 1.5 6 1.5 g 3;a 3 1.5 c=6 g n
@h24-13 x
:-1.32 1.31 -1.58 3.63 xy x y~f exp(x)+x -1.3 1.03 b;d 0 1 A(0,1) b nw
对第一条曲线求导。切点横坐标为 0，得到斜率 2。用切点和斜率作出直线。~Differentiate the first curve. The slope at zero is two. Draw the tangent through the given point.~y'_1=e^x+1,\quad y'_1(0)=2\Rightarrow\ell:\ y=2x+1~f 2*x+1 -1.26 1.24 g;U p 0 1 .5 1 .5 2;a .25 1 1/2 p s;a .5 1.5 1 p e
上下平移不改变斜率。先在未平移的对数曲线上找到斜率也是 2 的点 B，再画出平行切线。~Vertical shifts leave slopes unchanged. Find B where the unshifted log curve has slope two and draw its parallel tangent.~\frac1{1+u}=2\Rightarrow u=-\frac12~f ln(1+x) -.989 1.29 r;F 2*x+1-ln(2) -.92 1.27 p;d -.5 -ln(2) B r se
共切时，B 要沿竖直方向到达绿色直线。直线在 $u=-1/2$ 处高度为零，所需上移量就是 a。~For tangency B must move vertically to the green line, whose height is zero at $u=-1/2$. Its required rise equals a.~\ln(\tfrac12)+a=0\Rightarrow a=\ln2~v -.5 -ln(2) -.5 0 g;d -.5 0 B′ g nw;a -.5 -.34657 ln2 g w;f ln(1+x)+ln(2) -.983 1.29 r
拖动 a，比较两条切线。只有当它们重合时，直线才同时与两条曲线相切。~Move a and compare the two tangents. A common tangent requires the two lines to coincide.~\ell:\ y=2x+1,\quad A=(0,1),\quad B'=(-\tfrac12,0)~!;special live meet24
`);
attachWalk(tex`
@h24-16（1） o
:-4.5 4.5 -3.91 3.91 e~d 0 3 A(0,3) b n;d 3 1.5 P(3,1.5) p e;d 0 0 O k sw
长轴沿 x 轴，A 的横坐标为 0，所以它是上顶点。连接 OA，读出短半轴。~The major axis is horizontal. Since A has horizontal coordinate zero, it is the upper vertex. Join OA to read off the semi-minor axis.~\frac{0^2}{a^2}+\frac{3^2}{b^2}=1\Rightarrow b=3~l 0 0 0 3 b;a 0 1.5 b=3 b w;d 0 -3 - b
作 P 到两轴的投影。把它的坐标代入方程，解出长半轴，即可画出椭圆。~Project P onto both axes and substitute its coordinates. Solve for the semi-major axis and draw the ellipse.~\frac9{a^2}+\frac{(3/2)^2}{9}=1\Rightarrow a^2=12~U p 0 1.5 3 1.5 3 0;e 0 0 sqrt(12) 3 b;l 0 0 sqrt(12) 0 p;d sqrt(12) 0 a p s
从上顶点到右焦点的距离为 a，直角三角形 OAF 给出半焦距。~The upper vertex is a units from the right focus. The right triangle OAF gives the focal distance from the centre.~c^2=a^2-b^2=12-9=3~R g 0 0 0 3 sqrt(3) 0;d sqrt(3) 0 F g se;d -sqrt(3) 0 F′ g sw;a .866 1.5 a g ne
比较从中心量出的两段长度。焦点恰好在中心与长轴端点的正中间。~Compare the two lengths from the centre. The focus is halfway from the centre to the end of the major axis.~e=\frac ca=\frac{\sqrt3}{\sqrt{12}}=\frac12~l 0 0 sqrt(3) 0 g 4;u 0 -1 sqrt(12) -1 p;u 0 0 0 -1 p;u sqrt(12) 0 sqrt(12) -1 p;a sqrt(3) -1 a=2c p s;a .866 0 c g s
@h24-16（2） o+v+c
:-4.73 4.73 -4.33 4.33 e~d 0 3 A k n;d 3 1.5 P p e
代入 A 得 $b=3$，再代入 P 得 $a^2=12$。固定 AP 为底，面积条件便确定了 B 到 AP 的距离。~Substitution gives $b=3$ from A and $a^2=12$ from P. With fixed base AP, the area fixes the distance from B to AP.~\frac{x^2}{12}+\frac{y^2}{9}=1,\quad AP=\frac{3\sqrt5}2,\quad h=\frac{18}{AP}=\frac{12}{\sqrt5}~e 0 0 sqrt(12) 3 b;l 0 3 3 1.5 p;F 3-x/2 -2.3 4.47 p
设 $B=(u,v)$。将点到直线的距离等于 h 写成绝对值方程，得到两条平行线。图上放大纵向范围以比较位置。~Let $B=(u,v)$. Equate its distance from the line to h. The resulting absolute value gives two parallels. Expand the view to compare them.~\frac{|u+2v-6|}{\sqrt5}=\frac{12}{\sqrt5}\Rightarrow u+2v=18\ \text{or}\ -6~!-7 7 -5.2 11.7 e;e 0 0 sqrt(12) 3 b;d 0 3 A k nw;d 3 1.5 P p e;f 3-x/2 -6.2 6.2 p;F 9-x/2 -4.4 6.2 r;F -3-x/2 -6.2 3.2 g;u 0 3 2.4 7.8 r;u 0 3 -2.4 -1.8 g;a 1.2 5.4 h r e;a -1.2 .6 h g w;a -1 9.5 18 r n;a -4 -1 −6 g s
椭圆上的横、纵坐标都有界，因此上方平行线不可能与椭圆相交，只保留下方一条。~The ellipse bounds both coordinates, ruling out the upper parallel. Only the lower one can meet it.~|u+2v|\le\sqrt{12}+6<18\Rightarrow v=-3-u/2~!-4.73 4.73 -4.33 4.33 e;e 0 0 sqrt(12) 3 b;d 0 3 A k n;d 3 1.5 P p e;F 3-x/2 -1.9 4.47 p;f -3-x/2 -4.42 2.3 g;r -sqrt(12) -3 sqrt(12) 3 s
联立剩下的直线与椭圆。两根分别给出 $B_1$ 和 $B_2$，都不与 P 重合。~Substitute the remaining line into the ellipse. The two roots give points distinct from P.~\frac{u^2}{12}+\frac{(-3-u/2)^2}{9}=1\Rightarrow u(u+3)=0~d 0 -3 B₁ g s;d -3 -1.5 B₂ g sw;l -3 -1.5 0 -3 g 4
分别连接 P 与 $(0,-3)$、$(-3,-3/2)$。两条直线各给出面积为 9 的三角形，已考虑所有可能的 B。~Join P to $(0,-3)$ and $(-3,-3/2)$. Each line gives a triangle of area nine, exhausting all possible positions of B.~\ell_1:\ y=\tfrac32x-3,\qquad\ell_2:\ y=\tfrac12x~!;e 0 0 sqrt(12) 3 b;d 0 3 A k n;d 3 1.5 P p e;d 0 -3 B₁ r s;d -3 -1.5 B₂ g sw;R r 0 3 3 1.5 0 -3;R g 0 3 3 1.5 -3 -1.5;f 1.5*x-3 -.7 4.38 r;f .5*x -4.36 4.36 g
沿椭圆移动 B。滑块在两个解处自动吸附，比较同底等高时的面积。~Move B around the ellipse. The slider snaps to both solutions so you can compare the areas for equal base and height.~B=(\sqrt{12}\cos\theta,3\sin\theta),\qquad S=\tfrac34|u+2v-6|~!;special live ell24
@h25-19（1） t+x
:-.075 .89 3.78 5.42 xy x f~b 0 pi/4 b;f 5*cos(x)-cos(5*x) 0 pi/4 b;d 0 4 4 b w;d pi/4 3*sqrt(2) 3√2 b e
比较两个余弦的变化率。求导后用和差化积，把差写成两个容易判断符号的因子。~Differentiate both cosines. A sum-to-product identity turns the difference into two factors with simple signs.~f'(x)=5(\sin5x-\sin x)=10\cos3x\sin2x~!-.065 .873 -7.9 4.2 xy x f′;b 0 pi/4 b;f 10*cos(3*x)*sin(2*x) 0 pi/4 p;d 0 0 0 k w;d pi/4 -5*sqrt(2) π/4 p e
区间内部 $\sin2x>0$。当 $3x$ 从 0 增至 $3\pi/4$，余弦在 $\pi/2$ 处变号，所以导数由正变负。~Inside the interval $\sin2x>0$. As $3x$ runs from zero to $3\pi/4$, cosine changes sign at $\pi/2$. Hence the derivative changes from positive to negative.~x_0=\frac\pi6,\qquad f':\quad +\ \to\ 0\ \to\ -~f 10*cos(3*x)*sin(2*x) 0 pi/6 g 3.5;f 10*cos(3*x)*sin(2*x) pi/6 pi/4 r 3.5;d pi/6 0 π/6 k n;a .2 3.21 f′>0 g n;a .68 -4.41 f′<0 r w
导数的正负给出原函数先增后减。标出唯一的内部极大点，水平切线同时给出全区间上界。~The derivative signs give a rise then a fall. Mark the sole interior peak. Its horizontal tangent is an upper bound on the interval.~f(\pi/6)=5\frac{\sqrt3}2-\left(-\frac{\sqrt3}2\right)=3\sqrt3~!-.075 .89 3.78 5.44 xy x f;f 5*cos(x)-cos(5*x) 0 pi/6 g;f 5*cos(x)-cos(5*x) pi/6 pi/4 r;u pi/6 3.8 pi/6 3*sqrt(3) p;l -.03 3*sqrt(3) .83 3*sqrt(3) g;d pi/6 3*sqrt(3) (π/6,3√3) g n;d 0 4 4 b w;d pi/4 3*sqrt(2) 3√2 b e
@h25-19（3） t+x+i
:-3.33 3.33 -6.8 6.8 xy x y~f 5*cos(x)-cos(5*x) -pi pi b;f 5*cos(x)+cos(5*x) -pi pi p;a 0 4 t=0 b s;a 0 6 t=π p n
相位改变会移动峰顶。要给任意固定相位找到一个必需的上界，先把 x 限制在第一项足够大的短区间。~The peaks shift with the phase. To obtain a necessary bound for every fixed phase, restrict x to an interval where the first term stays large.~|x|\le\frac\pi6\Rightarrow5\cos x\ge\frac{5\sqrt3}2~!-1 1 2.25 5.45 xy x y;f 5*cos(x) -.95 .95 b;b -pi/6 pi/6 g;u -.96 5*sqrt(3)/2 .96 5*sqrt(3)/2 g;d -pi/6 5*sqrt(3)/2 −π/6 g sw;d pi/6 5*sqrt(3)/2 π/6 g se
此时 $y=5x+t$ 扫过长 $5\pi/3$ 的闭区间。余弦严格高于阈值的每段开区间也只有这么长，无法容纳整个闭区间。~Then $y=5x+t$ sweeps a closed interval of length $5\pi/3$. Each open stretch with cosine strictly above the threshold has that same length and cannot contain the closed interval.~\exists y\in[t-5\pi/6,t+5\pi/6]:\quad \cos y\le-\frac{\sqrt3}2~!-6.6 6.6 -1.45 1.63 xy y cos_y;special live phaseWindow25
把找到的 y 换回 $x=(y-t)/5$，第一项和第二项的估计就在同一个 x 处成立。因此任何可行上界都不能小于这两个下界之和。~Return to $x=(y-t)/5$. Both bounds hold at that same x. Every admissible upper bound is at least the sum of these two lower estimates.~b\ge5\cos x-\cos y\ge\frac{5\sqrt3}2+\frac{\sqrt3}2=3\sqrt3~!0 5 0 6.5 n;B .65 .55 1.75 .55+5*sqrt(3)/2 b;B .65 .55+5*sqrt(3)/2 1.75 .55+3*sqrt(3) r;t 1.2 2.71 5√3/2 k;t 1.2 5.31 √3/2 k;u 1.75 .55+3*sqrt(3) 4.38 .55+3*sqrt(3) g;B 3.2 .55 4.3 .55+3*sqrt(3) g;t 3.75 3.15 3√3 k
再证明下界可以达到。取 $t=0$，令 $u=\cos x$，用五倍角公式把全实轴上的问题缩到 $[-1,1]$。~To attain the bound take $t=0$. Set $u=\cos x$ and use the quintuple-angle formula to reduce the real line to $[-1,1]$.~5\cos x-\cos5x=20u^3-16u^5=:H(u)~!-1.27 1.27 -6.7 6.7 xy u H;b -1 1 b;f 20*x^3-16*x^5 -1 1 b;d -1 -4 −4 b w;d 1 4 4 b e
导数为零时，$u=0$ 或 $u=\pm\sqrt3/2$。比较这三个点和两个端点，最高值恰好是所需下界。~The stationary points are $u=0$ and $u=\pm\sqrt3/2$. Compare all three with both endpoints. The largest value equals the necessary bound.~H'(u)=20u^2(3-4u^2),\quad H(\sqrt3/2)=3\sqrt3~d 0 0 0 p se;d -sqrt(3)/2 -3*sqrt(3) −3√3 p s;d sqrt(3)/2 3*sqrt(3) 3√3 g n;u -1.14 3*sqrt(3) 1.16 3*sqrt(3) g
取相位 0 即可。拖动相位，比较每个相位下的全局最大值与绿色虚线。~Phase zero works. Move the phase and compare the global maximum at each phase with the green dashed line.~b_{\min}=3\sqrt3,\qquad t=0~!-3.42 3.42 -6.85 6.85 xy x y;special live phaseBound25
`);
