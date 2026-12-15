'use strict';
// Animations for the original graduate exam cards. Keep their original answers and scenes.
{
 const ratio=x=>Math.expm1(x*Math.log(x))/(Math.log(x)*Math.log1p(-x));
 liveLabs.gradR25={
  label:['从右边靠近零','Approach zero from the right'],key:'−log₁₀ x',min:.1,max:7,step:.02,value:2,
  read:p=>'x = 10^(' + pretty(-p,2) + ')    ·    R ≈ '+pretty(ratio(10**-p),7),
  paint(f,p){
   f.curve(z=>ratio(10**-z),.1,7,royal,2.9);
   f.line(0,-1,7.3,-1,sea,2,dashGap);f.at(1.05,-1,'−1',sea,'s');
   f.line(p,0,p,ratio(10**-p),berry,1.6,dashGap);f.dot(p,ratio(10**-p),'R',berry,'n')
  }
 };
 function sineTerms(n){
   const coeff=[];
   for(let k=1;k<=n;k++){
    const a=k*PI,primitive=x=>-x*x*Math.cos(a*x)/a+2*x*Math.sin(a*x)/(a*a)+2*Math.cos(a*x)/(a*a*a);
    coeff.push(2*(primitive(1)-primitive(.5)))
   }
   return x=>coeff.reduce((sum,b,k)=>sum+b*Math.sin((k+1)*PI*x),0)
 }
 liveLabs.gradS25={
  label:['正弦级数的截断项数','Terms in the partial sum'],key:'N',min:2,max:180,step:1,value:30,
  read:n=>'Sₙ(1/2) ≈ '+pretty(sineTerms(n)(.5),6)+'   ·   S(1/2) = 1/8',
  paint(f,n){
   plotStrokes(f,'l .25 0 .5 0 b;f x^2 .5 .75 b;o .5 0 0 b s;d .5 .25 ¼ b n;u .5 0 .5 .25 s');
   const fn=sineTerms(n);
   f.curve(fn,.25,.75,violetInk,2.1);f.dot(.5,.125,'1/8',sea,'w');f.dot(.5,fn(.5),'Sₙ',violetInk,'e')
  }
 };
 specialChalk.gradOdd25=(f,t)=>{
  for(let j=0;j<=2;j++){
   const c=-2*j,x=c+.5;
   f.curve(z=>(z-c)**2,x,c+1,royal,2.6);f.line(c,0,x,0,royal,2.6);
   if(j===2)continue;
   f.curve(z=>-((z-c)**2),c-1,c-.5,violetInk,2.6);f.line(c-.5,0,c,0,violetInk,2.6)
  }
  for(let i=0;i<=2;i++){const x=.5-2*i;f.line(x,0,x,.25,berry,1.4,dashGap);f.dot(x,.125,['1/2','−3/2','−7/2'][i],sea,'nw')}
  f.vector(-3.5,.68,-3.5+2*t,.68,berry,2.6);f.vector(-1.5,.68,-1.5+2*t,.68,berry,2.6)
 };
}
attachWalk(tex`
@g25-11
:-.06 .91 -.45 .64 xy x y~f exp(x*ln(x))-1 .0001 .89 b;f ln(x)*ln(1-x) .0001 .89 r;o 0 0 O s nw;a .55 -.28 xˣ−1 b s;a .52 .48 ln_x·ln(1−x) r n
先把幂写成指数。蓝线的指数 $u=x\ln x$ 在零的右侧趋于零，因为令 $x=e^{-s}$ 后指数衰减快于一次增长。~Write the power as an exponential. Its exponent tends to zero from below since exponential decay outweighs linear growth after setting $x=e^{-s}$.~u=x\ln x=-se^{-s}\to0\quad(s\to+\infty)~!-.07 1.07 -.46 .12 xy x u;f x*ln(x) .000001 1 b;o 0 0 0 b sw;d 1/exp(1) -1/exp(1) −1/e b s;m x*ln(x) .35 .003 g
在 $u=0$ 附近，指数曲线减去 1 后与其切线同阶且比值趋于 1。~Near zero, subtract one from the exponential and compare the result with its tangent. Their ratio tends to one.~\lim_{u\to0}\frac{e^u-1}{u}=1~!-.43 .13 -.46 .2 xy u y;f exp(x)-1 -.43 .13 b;f x -.43 .13 g;i exp(x)-1 -.42 0 p x;d 0 0 O k se;a -.35 -.35 u g s;a -.25 exp(-.25)-1 eᵘ−1 b n
分母还含有 $\ln(1-x)$。它在原点的切线斜率为负，不能丢掉负号。~The denominator contains a logarithm. Its tangent at the origin has negative slope, so retain the minus sign.~\ln(1-x)=-x+o(x)~!-.07 .85 -1.84 .17;f ln(1-x) 0 .83 b;f -x 0 .83 r;i -x 0 .83 r ln(1-x);d 0 0 O k ne;a .65 -.65 −x r n;a .63 ln(.37) ln(1−x) b s
把原式拆成两个极限的乘积。横轴每向右一格，x 缩为原来的十分之一，观察比值靠近负一。~Separate the quotient into two factors. Each horizontal unit divides x by ten and brings the value closer to minus one.~\frac{e^u-1}{u}\cdot\frac{x}{\ln(1-x)}\longrightarrow1\cdot(-1)=-1~!-.13 7.38 -1.19 .12 xy −log₁₀x R;special live gradR25
@g25-12
:-.18 1.14 -.18 1.18 xy x f~l 0 0 .5 0 b;f x^2 .5 1 b;d 0 0 O k sw;o .5 0 - b;d .5 .25 ¼ b nw;d 1 1 1 b n
每项都是 $\sin(n\pi x)$ 的倍数。先在负半轴作奇延拓，图中紫色部分由正半轴绕原点旋转半周得到。~Each term is proportional to $\sin(n\pi x)$. Rotate the positive half through half a turn about the origin to form the odd extension in purple.~F(-x)=-F(x)\quad(0<x<1)~!-1.15 1.15 -1.24 1.24;f x^2 .5 1 b;f -x^2 -1 -.5 p;l -.5 0 .5 0 b;o .5 0 - b;o -.5 0 - p;d .5 .25 ¼ b nw;d -.5 -.25 −¼ p se;u -.5 -.25 .5 .25 s
按长度 2 周期延拓。将目标位置向右移两个周期，级数各项都保持不变。绿点表示同一个跳跃点在不同周期的位置。~Repeat every two units. Shifting right by two periods leaves every sine term unchanged. Green marks corresponding jumps.~S(-7/2)=S(-7/2+4)=S(1/2)~!-4.3 1.24 -1.2 1.25;special gradOdd25
放大跳跃处。右边的实心点是原函数值，计算级数的和要同时读取左右极限。~Zoom in at the jump. The filled point gives the function value, but the series uses both one-sided limits.~F(1/2-)=0,\qquad F(1/2+)=1/4~!.22 .78 -.08 .64 xy x F;l .25 0 .5 0 b;f x^2 .5 .75 b;o .5 0 0 b s;d .5 .25 ¼ b n;u .5 0 .5 .25 s;v .29 0 .468 0 g;m x^2 .72 .525 r
奇延拓后分段光滑。狄利克雷收敛定理给出两侧高度的平均值。改变项数，观察紫色部分和在跳点附近的振荡。~The extension is piecewise smooth. Dirichlet's theorem gives the midpoint of the jump. Change the number of terms to inspect the purple partial sum near the jump.~S(-7/2)=\frac{0+1/4}2=\frac18~!;special live gradS25
@g25-13
:0 4 -.4 3.8 n~cells k 1 1 3.2 x y z;cells b 1 1 2.25 1 1 1;cells p 1 1 1 2 2 −1
先求梯度。对某个变量求偏导时，其余变量暂时固定，三根柱子给出在指定点的三个偏导数。~Hold the other variables fixed when differentiating each component. The bars give the partial derivatives at the specified point.~\nabla u=(y^2z^3,2xyz^3,3xy^2z^2)\big|_{(1,1,1)}=(1,2,3)~!0 4 -.6 3.95 n;bars b 1 1 0 1 2 3;cells b 1 1 -.33 ∂u/∂x ∂u/∂y ∂u/∂z;t 1 1.33 1 b;t 2 2.33 2 b;t 3 3.33 3 b
方向导数按单位长度计。将每个分量除以同一个长度，方向不变。紫色表示原向量，绿色表示单位向量。~A directional derivative is measured per unit distance. Divide all components by the length. Purple shows the given direction and green its unit vector.~\|\mathbf v\|=\sqrt{4+4+1}=3,\qquad\mathbf e=(2/3,2/3,-1/3)~!0 4.66 -1.8 2.96 n;l .2 0 4.4 0 s;bars p .76 1.42 0 2 2 -1;bars g 1.32 1.42 0 2/3 2/3 -1/3;t 1.04 2.45 x k;t 2.46 2.45 y k;t 3.88 -1.48 z k
逐项相乘再相加。注意第三个方向分量为负，因此要减去一部分变化率。~Multiply corresponding components and add. The third component points in the negative direction and subtracts from the total rate.~\nabla u\cdot\mathbf e=1\cdot\frac23+2\cdot\frac23-3\cdot\frac13=1~!0 5 -.53 2.69 n;v .4 0 1.7 2/3 b;v 1.7 2/3 3 2 b;v 3 2 4.3 1 r;u .4 0 4.55 0 s;l .4 1 4.3 1 g;t 1 .63 +⅔ b;t 2.08 1.68 +4/3 b;t 3.92 1.91 −1 r;t .96 1.28 Σ=1 g
在梯度和方向向量张成的平面内，以单位方向为水平轴。梯度向该轴的有向投影长度就是所求变化率。~In the plane spanned by the gradient and the direction, put the unit direction horizontally. The signed projection of the gradient gives the requested rate.~D_{\mathbf e}u=\|\nabla u\|\cos\alpha=1~!-1 2.74 -.73 4.28 q;l -.88 0 2.56 0 s;v 0 0 1 sqrt(13) b;v 0 0 1 0 g;u 1 sqrt(13) 1 0 p;L p .78 0 .78 .22 1 .22;arc 0 0 .55 .55 0 atan(sqrt(13)) g;d 0 0 O k sw;a 1 sqrt(13) ∇u b n;a .5 0 1 g s;a 1.95 0 e g n;a 1 1.81 √13 p e
`);

attachWalk(tex`
@g25-14
:-1.34 1.34 -.52 1.4 e~f 1-x^2 -1 1 b;d 1 0 A(1,0) b se;d -1 0 B(−1,0) b sw
起点在右，终点在左。用 x 作参数，随着点沿抛物线移动，x 从 1 递减到 $-1$。~The path starts on the right. Parametrise by x, which decreases from 1 to $-1$ along the parabola.~y=1-x^2,\qquad dy=-2x\,dx,\qquad x:1\to-1~f 1-x^2 1 -1 g 4;m 1-x^2 1 -1 g;v .69 .5239 .52 .7585 g;v -.48 .7696 -.65 .6065 g;v 1 -.31 -1 -.31 r
代入两个微分项，先把被积式收集到同一个 $dx$ 下。绿色箭头保留原来的积分方向。~Substitute into both differential terms and combine the coefficients of $dx$. The green arrow keeps the orientation visible.~I=\int_1^{-1}[1-5x^2+\cos x-2x\cos(1-x^2)]\,dx~!-1.25 1.25 -6.76 2.97;f 1-5*x^2+cos(x)-2*x*cos(1-x^2) -1 1 b;v 1 -6.14 -1 -6.14 g;u 1 0 1 cos(1)-6 s;u -1 0 -1 -2+cos(1) s
把最后一项单独画出。余弦中的 $1-x^2$ 为偶函数，前面乘 x 后成为奇函数，两侧带符号的面积正好抵消。~Isolate the last term. The cosine factor is even, so multiplication by x makes the product odd. Its two signed areas cancel.~\int_1^{-1}-2x\cos(1-x^2)\,dx=0~!-1.23 1.23 -2.5 2.5;i -2*x*cos(1-x^2) -1 0 b;i -2*x*cos(1-x^2) 0 1 r;f -2*x*cos(1-x^2) -1 1 p;u -.8 1.6*cos(.36) .8 -1.6*cos(.36) s;d -.8 1.6*cos(.36) - b;d .8 -1.6*cos(.36) - r
剩余部分是偶函数。把上下限对调时补上负号，再把右半侧的积分乘 2。~For the remaining even part, reversing the bounds contributes a minus sign. Double the integral on the right half.~I=-2\int_0^1(1-5x^2+\cos x)\,dx~!-1.22 1.22 -4.56 2.73;f 1-5*x^2+cos(x) -1 1 b;i 1-5*x^2+cos(x) 0 1 g;v 0 -4.06 1 -4.06 p;a .5 -4.06 ×(−2) p n
画出原函数。把 1 和 0 处的高度相减，再按上一步乘以 $-2$。~Plot an antiderivative. Subtract its height at 0 from its height at 1 and multiply by $-2$.~I=-2[x-\tfrac53x^3+\sin x]_0^1=\tfrac43-2\sin1~!-.1 1.14 -.24 1.04 xy x F;f x-5*x^3/3+sin(x) 0 1 b;d 0 0 O k sw;d 1 sin(1)-2/3 F(1) g ne;u 0 sin(1)-2/3 1 sin(1)-2/3 g;v 1 0 1 sin(1)-2/3 g
@g25-17
:-.14 1.16 -.13 .82 xy x h~f 1/((x+1)*(1+(x-1)^2)) 0 1 b;i 1/((x+1)*(1+(x-1)^2)) 0 1 b;d 0 .5 ½ b nw;d 1 .5 ½ b ne
分母由一次因子和不可约二次因子组成。将积分乘 5，通分所需的两个分子恰好相加为 5。~The denominator factors into a linear and an irreducible quadratic term. Multiply by five and look for two numerators that add to five over a common denominator.~(x-1)^2+1+(3-x)(x+1)=5~!-.2 1.2 -.43 5.9;f (x-1)^2+1 0 1 b;i (x-1)^2+1 0 1 b;l 0 5 1 5 p;i 5 0 1 g (x-1)^2+1;a .5 .65 (x−1)²+1 b s;a .5 3.27 (3−x)(x+1) g n;d 1 5 5 p n
把恒等式除以原来的分母。蓝色部分直接积分，剩下的绿色部分先配方。~Divide the identity by the original denominator. Integrate the blue term directly and complete the square in the green part.~5I=\ln2+\int_0^1\frac{3-x}{(x-1)^2+1}\,dx~!-.17 1.18 -.22 3.19;f 5/((1+x)*((x-1)^2+1)) 0 1 p;i 1/(1+x) 0 1 b;f 1/(1+x) 0 1 b;i 5/((1+x)*((x-1)^2+1)) 0 1 g 1/(1+x);a .51 .34 ln_2 b n;a .46 1.62 J g n
令 $u=x-1$。积分区间左移一格，分子变成 $2-u$。绿色取常数 2 对应的部分，橙色取 $-u$。~Set $u=x-1$. Shift the interval left by one. Split the numerator $2-u$ into a constant part in green and the $-u$ part in orange.~J=\int_{-1}^0\frac2{1+u^2}\,du+\int_{-1}^0\frac{-u}{1+u^2}\,du~!-1.15 .17 -.18 2.57 xy u y;f (2-x)/(1+x^2) -1 0 b;f 2/(1+x^2) -1 0 g;i 2/(1+x^2) -1 0 g;i (2-x)/(1+x^2) -1 0 r 2/(1+x^2);d -1 0 −1 k s;d 0 0 0 k s
前者用反正切，后者的分子是分母导数的 $-1/2$ 倍。分别代上下限，两个面积都为正。~Use arctangent for the first term. The other numerator is minus half the derivative of the denominator. Both integrals are positive.~J=[2\arctan u-\tfrac12\ln(1+u^2)]_{-1}^0=\frac\pi2+\frac{\ln2}2~a -.54 .86 π/2 g n;a -.8 1.46 (ln_2)/2 r n
三个面积先相加，再除以先前乘入的 5。~Add the three areas, then divide by the factor of five introduced earlier.~I=\frac{\ln2+\pi/2+(\ln2)/2}5=\frac{3\ln2+\pi}{10}~!0 4 0 3.18 n;B .4 .35 3.6 .35+ln(2) b;B .4 .35+ln(2) 3.6 .35+ln(2)+pi/2 g;B .4 .35+ln(2)+pi/2 3.6 .35+1.5*ln(2)+pi/2 r;t 2 .7 ln_2 k;t 2 1.85 π/2 k;t 2 2.79 (ln_2)/2 k
`);

{
 const accum=(x,k)=>k?simpson(t=>Math.exp(t*t),0,Math.sin(x),72):simpson(t=>Math.exp(Math.cos(t)),0,x,72);
 function showOdd(f,x,k){
  const y=accum(x,k),ink=k?violetInk:royal;
  f.curve(t=>accum(t,k),-3.22,3.22,ink,2.8,[],230);
  f.line(-x,-y,x,y,sea,1.8,dashGap);
  f.dot(x,y,k?'g(x)':'f(x)',ink,'se');f.dot(-x,-y,k?'g(−x)':'f(−x)',ink,'nw')
 }
 specialChalk.gradOdd24=(f,t)=>showOdd(f,1.4*t,0);
 liveLabs.gradBoth24={
  label:['同时移动一对对称点','Move the two opposite inputs'],key:'x',min:.22,max:3.1,step:.01,value:2.1,
  read:x=>'f(±x) ≈ ±'+pretty(accum(x,0),4)+'    ·    g(±x) ≈ ±'+pretty(accum(x,1),4),
  paint(f,x){showOdd(f,x,0);showOdd(f,x,1);f.dot(0,0,'O',indigoInk,'sw')}
 };
 const ratio24=(a,x)=>Math.expm1(Math.sin(x)*Math.log1p(a*x*x))/(x*x*x);
 liveLabs.gradLimit24={
  label:['看极限随参数变化','Vary the limiting value'],key:'a',min:0,max:8,step:.1,value:6,
  read:a=>'R(−0.01) ≈ '+pretty(ratio24(a,-.01),4)+'   ·   R(0.01) ≈ '+pretty(ratio24(a,.01),4),
  paint(f,a){
    const fn=x=>ratio24(a,x);
    f.curve(fn,-.33,-.00001,royal,2.75);
    f.curve(fn,.00001,.33,royal,2.75);
    f.line(-.33,6,.33,6,sea,1.9,dashGap);
    f.dot(0,a,'a',berry,'ne',true);f.at(.26,6,'6',sea,'n')
  }
 };
 specialChalk.gradFreq24=(f,t)=>{
  for(let n=1;n<=30*t;n++){
   const v=n*n*Math.sin(-4/(PI*(2*n-1)**2));
   f.line(n,-1/PI,n,v,royal+'6f',1.5);f.dot(n,v,'',royal)
  }
  f.line(0,-1/PI,31,-1/PI,sea,2,dashGap);f.at(17,-1/PI,'−1/π',sea,'n')
 };
}
attachWalk(tex`
@g24-1
:-2.73 2.73 -.62 3.35 xy t h~f exp(cos(x)) -2.7 2.7 b;f exp(x^2) -1.05 1.05 p;a 1.9 exp(cos(1.9)) exp(cos_t) b n;a -.95 exp(.95^2) exp(t²) p nw
余弦与平方都是偶函数，因此两种被积函数关于纵轴对称。先看蓝线，左右面积相等。~Cosine and the square are even. Both integrands are symmetric about the vertical axis. Under the blue curve the two areas are equal.~h(-t)=h(t)\Rightarrow\int_{-x}^0 h(t)\,dt=\int_0^x h(t)\,dt~i exp(cos(x)) -1.4 0 b;i exp(cos(x)) 0 1.4 b;u -1.4 0 -1.4 exp(cos(1.4)) b;u 1.4 0 1.4 exp(cos(1.4)) b
从 0 走到负端点时，换元 $t=-u$ 会多出一个负号。~To reach a negative endpoint from zero, the substitution $t=-u$ supplies a minus sign.~H(-x)=\int_0^{-x}h(t)\,dt=-\int_0^x h(-u)\,du=-H(x)~v 0 -.28 -1.4 -.28 r;v 0 -.28 1.4 -.28 g;a -.69 .62 −A r n;a .69 .62 +A g n
对第一式直接应用这一结论。横纵坐标同时变号，两个点的连线经过原点。~Apply this to the first integral. Both coordinates change sign and the joining segment passes through the origin.~f(-x)=-f(x)~!-3.45 3.45 -4.62 4.62 xy x y;special gradOdd24;d 0 0 O k se
第二式的上限是正弦。将 x 换成 $-x$，上限也变为相反数，紫色曲线同样关于原点对称。两者均为奇函数。~The sine upper limit also changes sign with x. Its purple curve has the same central symmetry. Both functions are odd.~g(-x)=H(\sin(-x))=H(-\sin x)=-g(x)~!;special live gradBoth24
@g24-11
:-.58 .58 -.74 1.22 xy x y~f sin(x) -.56 .56 b;f ln(1+6*x^2) -.56 .56 p;a -.42 sin(-.42) sin_x b s;a .39 ln(1+6*.39^2) ln(1+6x²) p ne
把幂改写成指数。固定 a 时，靠近 0 的底数总为正。图取 $a=6$，两因子都趋于零。~Rewrite the power as an exponential. For fixed a the base is positive near zero. Both factors vanish there, illustrated with $a=6$.~(1+ax^2)^{\sin x}=e^u,\quad u=\sin x\ln(1+ax^2)~f x -.52 .52 g;F 6*x^2 -.44 .44 r;a .3 .54 6x² r se
正弦的一阶项与对数的二阶项相乘，三次项系数就是 a。蓝色为 u，橙色虚线为它的三次近似。~The linear sine term times the quadratic logarithmic term gives cubic coefficient a. Compare u in blue with the dashed cubic.~u=(x+o(x))(ax^2+o(x^2))=ax^3+o(x^3)~!-.37 .37 -.3 .3 xy x u;f sin(x)*ln(1+6*x^2) -.36 .36 b;F 6*x^3 -.36 .36 r;a .33 6*.33^3 6x³ r w;d 0 0 O k nw
指数在原点附近满足 $e^u-1=u+O(u^2)$。因为 $u=O(x^3)$，新出现的余项不会改变三次项系数。~The error in replacing $e^u-1$ by u is quadratic in u. Since $u=O(x^3)$ it cannot affect the cubic coefficient.~e^u-1=ax^3+o(x^3)~f exp(sin(x)*ln(1+6*x^2))-1 -.36 .36 g;a -.31 exp(sin(-.31)*ln(1+6*.31^2))-1 eᵘ−1 g e
除以 $x^3$ 后取极限。移动 a，空心点表示极限，绿色水平线表示目标高度。~Divide by $x^3$ and take the limit. Vary a to move the open point onto the required green level.~\lim_{x\to0}\frac{e^u-1}{x^3}=a\quad\Rightarrow\quad a=6~!-.36 .36 -.65 9.35 xy x R;special live gradLimit24
`);

liveLabs.gradSlice24={
 label:['上下移动水平切片','Slide the horizontal slice'],key:'y',min:-1,max:1,step:.01,value:.8,
 read:y=>'x ∈ ['+pretty(Math.sqrt(Math.max(0,1-y*y)),4)+', 1]    ·    A(y) ≈ '+pretty(Math.hypot(1,y)-1,5),
 paint(f,y){
  const x=Math.sqrt(Math.max(0,1-y*y));
  plotStrokes(f,'i 1 0 1 b sqrt(1-x^2);i -1 0 1 b -sqrt(1-x^2);arc 0 0 1 1 -pi/2 pi/2 b;L b 0 1 1 1 1 -1 0 -1');
  f.line(0,0,x,y,violetInk,2,dashGap);f.line(0,0,1,y,sea,2,dashGap);
  f.line(x,y,1,y,berry,4);f.dot(x,y,'P',berry,'w');f.dot(1,y,'Q',berry,'e');f.dot(0,0,'O',indigoInk,'sw')
 }
};
attachWalk(tex`
@g24-13
:-.2 3.39 -.87 4.7 xy x y~f x+1 0 pi b;d 0 1 1 b nw;d pi 1+pi π+1 b nw
取整数 $k\ge1$。常数项与 $\cos(kx)$ 的内积为零，蓝橙两部分抵消。图示 $k=1$。~For integer $k\ge1$ the constant term has zero inner product with cosine. Opposite coloured areas cancel, shown for $k=1$.~a_k=\frac2\pi\int_0^\pi(x+1)\cos(kx)\,dx,\qquad\int_0^\pi\cos(kx)\,dx=0~!-.23 3.43 -1.43 1.43;f cos(x) 0 pi b;i cos(x) 0 pi/2 b;i cos(x) pi/2 pi r;d pi/2 0 π/2 k n
只剩 $x\cos(kx)$。分部积分，端点处正弦都为零，余下的余弦在两端给出差值。~For $x\cos(kx)$ integrate by parts. Sine vanishes at each endpoint, leaving the difference of cosine values.~a_k=\frac2\pi\left[\frac{x\sin(kx)}k+\frac{\cos(kx)}{k^2}\right]_0^\pi=\frac{2((-1)^k-1)}{\pi k^2}~!-.24 3.45 -3.72 1.32;f x*cos(x) 0 pi p;i x*cos(x) 0 pi/2 b;i x*cos(x) pi/2 pi r;d pi -pi −π p sw;d 0 0 O k sw
当 k 为偶数，系数为零。只保留奇数位置的负系数，绝对值按平方反比衰减。~Even coefficients vanish. The remaining odd coefficients are negative and decay in magnitude as the inverse square.~a_{2n-1}=-\frac4{\pi(2n-1)^2}\to0~!0 10 -1.48 .23 xy k aₖ;seq b 1 1 0 -4/pi 0 -4/(9*pi) 0 -4/(25*pi) 0 -4/(49*pi) 0 -4/(81*pi);a 1 -4/pi −4/π b e
用 $\sin t/t\to1$。蓝点为乘回 $n^2$ 后的原数列，点列从下方靠近绿色水平线。~Use the small-angle limit. The blue sequence after rescaling by $n^2$ approaches the green level from below.~n^2\sin a_{2n-1}=\frac{\sin a_{2n-1}}{a_{2n-1}}\frac{-4n^2}{\pi(2n-1)^2}\longrightarrow-\frac1\pi~!0 31 -1.14 .06 xy n y;special gradFreq24
@g24-17
:-.38 1.47 -1.33 1.33 e~arc 0 0 1 1 -pi/2 pi/2 b;L b 0 1 1 1 1 -1 0 -1;d 0 1 1 b nw;d 0 -1 −1 b sw;d 1 0 1 b se
固定 y，从右半圆弧沿水平方向走到直线 $x=1$。阴影在半圆外，因而原点不在积分域内。~Fix y and move horizontally from the right semicircle to $x=1$. The shaded region lies outside the disk and excludes the origin.~I=\int_{-1}^1\int_{\sqrt{1-y^2}}^1\frac{x}{\sqrt{x^2+y^2}}\,dx\,dy~i 1 0 1 b sqrt(1-x^2);i -1 0 1 b -sqrt(1-x^2);v .6 .8 1 .8 r;d .6 .8 P r nw;d 1 .8 Q r ne
对 x 求原函数，恰好是点到原点的距离。内层积分就是两端的径向距离之差，移动切片验证。~An antiderivative in x is the distance to the origin. Move the slice to compare its endpoint radii.~A(y)=\left[\sqrt{x^2+y^2}\right]_{\sqrt{1-y^2}}^1=OQ-OP=\sqrt{1+y^2}-1~!;special live gradSlice24
改用 y 作横轴，纵轴画出内层积分。两半等高对称，取右侧乘 2，再把常数项积掉。~Plot the inner integral against y. Symmetry doubles the right half. Integrate the constant separately.~I=2J-2,\qquad J=\int_0^1\sqrt{1+y^2}\,dy~!-1.2 1.2 -.102 .57 xy y A(y);f sqrt(1+x^2)-1 -1 1 b;i sqrt(1+x^2)-1 -1 0 p;i sqrt(1+x^2)-1 0 1 g;d 1 sqrt(2)-1 √2−1 g nw;d 0 0 O k s
对 J 分部积分。把分子 $y^2$ 写成 $(1+y^2)-1$，得到一个可以移回左边的 J。记剩下的绿色面积为 K。~Integrate J by parts. Write $y^2=(1+y^2)-1$ in the numerator to obtain a second copy of J. Call the green area K.~J=\sqrt2-\int_0^1\frac{y^2}{\sqrt{1+y^2}}dy=\sqrt2-J+\int_0^1\frac{dy}{\sqrt{1+y^2}}~!-.14 1.14 -.21 1.79 xy y z;f sqrt(1+x^2) 0 1 b;f 1/sqrt(1+x^2) 0 1 g;i 1/sqrt(1+x^2) 0 1 g;i sqrt(1+x^2) 0 1 p 1/sqrt(1+x^2);a .72 1.01 J−K p n;a .5 .44 K g n
绿色面积 K 的原函数可直接求导验证。结合上一步 $2J=\sqrt2+K$，回到原积分。~Differentiate the logarithm to check the antiderivative for green area K. Substitute it into $2J=\sqrt2+K$ and return to I.~K=[\ln(y+\sqrt{1+y^2})]_0^1,\quad I=\sqrt2+\ln(1+\sqrt2)-2~!-.14 1.14 -.17 1.28 xy y z;f 1/sqrt(1+x^2) 0 1 g;i 1/sqrt(1+x^2) 0 1 g;f ln(x+sqrt(1+x^2)) 0 1 p;d 1 ln(1+sqrt(2)) ln(1+√2) p nw;d 0 0 O k sw;a .37 .15 K g n
`);

// In both local surface charts the central point is the projection origin.
// The thin mesh follows the exact surface. The translucent quadrilateral is the tangent plane.
specialChalk.gradSurface=(f,t,mode)=>{
 const hill=mode==='hill',size=hill?.85:.43;
 const height=hill?(a,b)=>(2*(a-2)**2-b*b)*Math.exp(a-2)-8/Math.exp(2):(a,b)=>-(a+b)+2*(a*a+b*b)-2*a*b+a**3+b**3;
 const tangent=hill?()=>0:(a,b)=>-a-b;
 const point=(x,y,h)=>[1.26*x-.83*y,.23*x+.42*y+h*(hill?2.1:1.13)];
 const uv=(x,y,fn=height)=>point(x,y,fn(x,y));
 const n=20,step=2*size/n;
 for(let row=0;row<n;row++){
  const a=size-row*step;
  for(let col=0;col<n;col++){
   const b=size-col*step;
   const high=height(a,b)>tangent(a,b);
   const c=high?royal:violetInk;
   f.region([uv(a,b),uv(a-step,b),uv(a-step,b-step),uv(a,b-step)],c+'71',.8,c+'13')
  }
 }
 const w=1.18*size*t;
 f.region([uv(w,w,tangent),uv(w,-w,tangent),uv(-w,-w,tangent),uv(-w,w,tangent)],sea,1.85,sea+'20');
 for(const [a,b,l,c] of [[w,0,'x',berry],[0,w,'y',royal]]){
   const p=uv(a,b,tangent),q=uv(-a,-b,tangent);
   f.vector(...q,...p,c,2.4);f.at(...p,l,c,a?'e':'w')
 }
 f.dot(0,0,hill?'M':'P',indigoInk,'n')
};
attachWalk(tex`
@g24-18（1）
:-.17 1.94 -.32 3.63 xy x z~f x^3+1-(x+1)^2+3 0 1.93 b;d 1 1 P k ne;a .46 1.96 y=1 b n
固定 $y=1$，沿 x 方向切开曲面。截线在切点 P 的斜率正是第一偏导数，橙线每向右走 1 就下降 1。~Fix $y=1$ and cut along x. The tangent to this section gives the first partial derivative, falling one unit per unit to the right.~f_x=3x^2-2(x+y),\quad f_x(1,1)=-1~f 2-x 0 1.92 r;U r 0 2 1 2 1 1;d 0 2 2 r nw;a .55 2 Δx=1 r n
换为固定 $x=1$。函数对 x 与 y 对称，另一条截线在 P 的切线斜率也为 $-1$。~Fix $x=1$ instead. Exchanging x and y leaves the formula unchanged, so the second tangent has the same slope.~f_y=3y^2-2(x+y),\quad f_y(1,1)=-1~!-.17 1.94 -.32 3.63 xy y z;f x^3+1-(x+1)^2+3 0 1.93 p;f 2-x 0 1.92 g;d 1 1 P k ne;U g .25 1.75 .25 1 1 1;a .65 1 Δy=0.75 g s;a .47 1.87 x=1 p n
两条切向量不平行，确定切平面的两个方向。取叉积可得法向量。图中箭头沿各自的切线，交于 P。~The two nonparallel tangents determine the plane. Their cross product is normal to it. The arrows intersect at P.~(1,0,-1)\times(0,1,-1)=(1,1,1)~!-1.34 1.34 -1.04 1.68 q;special gradSurface tangent
法向量与平面内从 P 指向任意点的向量垂直。写成点法式后，三个坐标轴截距都为 3。~The normal is orthogonal to every displacement in the plane from P. The resulting plane meets all axes at three.~(x-1)+(y-1)+(z-1)=0\Rightarrow x+y+z=3~!-2.5 2.5 -1.47 3.5 q;v 0 0 2.38 -1.07 k;v 0 0 -2.38 -1.07 k;v 0 0 0 3.36 k;R g 2 -.9 -2 -.9 0 3;d 0 .4 P(1,1,1) b e;d 2 -.9 x=3 r s;d -2 -.9 y=3 p s;d 0 3 z=3 g w;d 0 0 O k sw
`);

liveLabs.gradSym26={
 label:['移动配对的横坐标','Move both paired inputs'],key:'x',min:.015,max:.49,step:.005,value:.25,
 read:x=>'h(x) ≈ '+pretty(x*(x-1)*(x-.5),6)+'    ·    h(x) + h(1−x) = 0',
 paint(f,x){
  const h=t=>t*(t-1)*(t-.5);
  f.signedArea(h,0,1);f.line(x,h(x),1-x,-h(x),violetInk,1.8,dashGap);
  f.line(x,0,x,h(x),royal,4);f.line(1-x,0,1-x,-h(x),berry,4);
  f.dot(x,h(x),'h(x)',royal,'n');f.dot(1-x,-h(x),'h(1−x)',berry,'s');f.dot(.5,0,'½',indigoInk,'ne')
 }
};
specialChalk.gradQuot26=(f,t)=>{
 const sinc=x=>x===0?1:Math.sin(x)/x;
 const R=x=>(1/(Math.hypot(1,x)+1)+sinc(x/2)**2/2)/sinc(x);
 f.curve(R,-1.54,-1.54*(1-t),royal,2.7);f.curve(R,1.54,1.54*(1-t),royal,2.7);
 f.line(-1.54,1,1.54,1,sea,1.9,dashGap);f.dot(0,1,'1',berry,'n',true)
};
liveLabs.gradSlope26={
 label:['保持高度不变，调斜率','Keep the height and vary the slope'],key:'b',min:0,max:1.8,step:.01,value:1,
 snap:b=>Math.abs(b-1)<.035?1:b,
 read:b=>'y(0) = 1    ·    y′(0) = '+pretty(2*b-1,3),
 paint(f,b){
  const y=x=>2-b+b*Math.exp(2*x)-Math.exp(x);
  f.curve(y,-1.33,.87,royal,2.8);
  f.curve(x=>1+x,-1.33,.87,sea,2,dashGap);
  f.curve(x=>1+(2*b-1)*x,-.94,.84,berry,2.6);
  f.dot(0,1,'(0,1)',indigoInk,'nw');
  f.at(.69,1+(2*b-1)*.69,'2b−1',berry,'s')
 }
};
attachWalk(tex`
@g26-11
:-.13 1.13 -.076 .076~f x*(x-1)*(x-.5) 0 1 b;d 0 0 0 b sw;d .5 0 ½ k ne;d 1 0 1 b se
区间中点是 $1/2$。把左右等距的输入配对，前两个因子相乘保持不变，第三个因子恰好变号。~Pair inputs equidistant from the midpoint. The product of the first two factors stays unchanged and the third changes sign.~h(1-x)=(1-x)(-x)(\tfrac12-x)=-h(x)~u .5 -.07 .5 .07 p;u .25 3/64 .75 -3/64 s;d .25 3/64 3/64 b n;d .75 -3/64 −3/64 r s
用 $u=1-x$ 换元，微分和上下限同时反向。两侧阴影的面积相等，但在定积分中的符号相反。~Substituting $u=1-x$ reverses both the differential sign and the bounds. Equal shaded areas contribute opposite signs.~I=\int_0^1 h(1-u)\,du=-\int_0^1 h(u)\,du=-I~i x*(x-1)*(x-.5) 0 .5 b;i x*(x-1)*(x-.5) .5 1 r;f x*(x-1)*(x-.5) .5 1 r;a .24 .017 + b n;a .78 -.017 − r s
移项后得到零。移动 x，连接等距的两点，线段始终经过对称中心。~Rearranging gives zero. Move x and watch the chord pass through the centre of symmetry.~2I=0\quad\Rightarrow\quad I=0~!;special live gradSym26
@g26-12
:-1.24 1.24 -1.55 1.55~f sqrt(1+x^2) -1.1 1.1 b;f cos(x) -1.1 1.1 r;a .85 sqrt(1+.85^2) √(1+x²) b nw;a .9 cos(.9) cos_x r s
两个分式分别发散，直接减去共同主项会漏掉差值。先用余切恒等式通分，阴影厚度就是新分子。~Both fractions diverge. Subtracting their shared leading terms would lose the difference. Take a common denominator. The shaded gap is the new numerator.~R=\frac{\sqrt{1+x^2}-\cos x}{x\sin x}~i sqrt(1+x^2) -1.1 1.1 p cos(x);d 0 1 (0,1) k s
借助水平线 $y=1$ 把差拆成两块。上部乘以共轭式，提取一个 $x^2$。~Split the gap at height one. Rationalise the upper part to extract a factor of $x^2$.~\sqrt{1+x^2}-1=\frac{x^2}{\sqrt{1+x^2}+1}=\frac{x^2}2+o(x^2)~!;f sqrt(1+x^2) -1.1 1.1 b;f cos(x) -1.1 1.1 r;l -1.16 1 1.16 1 g;i sqrt(1+x^2) -1.1 1.1 b 1;a -.87 1.15 √(1+x²)−1 b n
下部用半角公式。由于 $\sin u/u\to1$，下部也相当于 $x^2/2$。~For the lower gap use the half-angle identity. The small-angle limit gives the same leading term.~1-\cos x=2\sin^2(x/2)=\frac{x^2}2+o(x^2)~i 1 -1.1 1.1 r cos(x);a .85 .83 1−cos_x r s;v 1 1 1 cos(1) r
两块相加。蓝色分子与橙色分母虽然在 0 相遇，主项都是 $x^2$，可同时约去。~Both numerator and denominator vanish at zero. Each has leading term $x^2$, which cancels in the ratio.~R=\frac{x^2+o(x^2)}{x^2+o(x^2)}~!-.99 .99 -.13 1.13;f sqrt(1+x^2)-cos(x) -.98 .98 b;F x*sin(x) -.98 .98 r;d 0 0 O k sw;F x^2 -.98 .98 s;a -.9 .81 x² s nw
左右极限相同。放大看原比值，空心点表示原式在零点没有定义。~Both sides agree. Zoom in on the quotient. Its open point marks an undefined value at zero.~\lim_{x\to0}R=1~!-1.63 1.63 .92 1.33 xy x R;special gradQuot26
`);

attachWalk(tex`
@g26-14
:-1.4 1.14 -.83 5.74~d 0 1 P(0,1) k w;F 1+x -1.23 1 g;a .71 1.71 y=x+1 g se
先看齐次方程。将 $e^{rx}$ 代入，非零的指数因子可消去。两个不同的特征根给出两个线性无关的解。~Start with the homogeneous equation. Substitute $e^{rx}$ and cancel the nonzero exponential. The two distinct roots give independent solutions.~r(r-2)=0\Rightarrow y_h=a+be^{2x}~!-.61 2.62 -1.53 2.1 xy r p(r);f x*(x-2) -.57 2.57 b;d 0 0 0 g nw;d 2 0 2 g ne;d 1 -1 −1 b s
常数函数与二倍指数函数能叠加。右端的 $e^x$ 不在其中，试取同形式的特解，代回确定负号。~The constant and double exponential span the homogeneous family. Try a multiple of the forcing term and substitute to determine its sign.~y_p=Ce^x,\quad y_p''-2y_p'=-Ce^x=e^x\Rightarrow C=-1~!-1.4 1.02 -3.2 5.67;f 1 -1.38 .99 p;f exp(2*x) -1.38 .86 b;f -exp(x) -1.38 .99 r;a -.94 1 1 p n;a .61 exp(1.22) e²ˣ b w;a .79 -exp(.79) −eˣ r e
加上特解后，用第一个条件固定纵截距。图中三条候选曲线都过 P，仍有一个自由参数。~Add the particular solution. The first condition fixes the intercept. Three candidates pass through P but a free parameter remains.~y=a+be^{2x}-e^x,\quad a+b-1=1\Rightarrow a=2-b~!-1.4 .94 -1.22 6.2;f 1.8+.2*exp(2*x)-exp(x) -1.36 .87 p;f 1+exp(2*x)-exp(x) -1.36 .87 b;f .4+1.6*exp(2*x)-exp(x) -1.36 .81 r;d 0 1 P k sw;a .67 1.8+.2*exp(1.34)-exp(.67) b=0.2 p s;a .65 .4+1.6*exp(1.3)-exp(.65) b=1.6 r nw
第二个条件限定 P 处的斜率。水平向右走 1 时，切线恰好升高 1。~The second condition fixes the tangent slope at P. Each unit to the right raises the tangent by one.~y'=2be^{2x}-e^x,\quad 2b-1=1\Rightarrow b=1,\ a=1~l -1.3 -.3 .87 1.87 g;U g 0 1 .7 1 .7 1.7;a .35 1 0.7 g s;a .7 1.35 0.7 g e
代入得到唯一解。改变 b，观察橙色切线何时和给定绿色虚线重合。~Substitution gives the unique solution. Vary b until the orange tangent coincides with the prescribed dashed green line.~y=1+e^{2x}-e^x~!-1.4 .98 -1.53 8.61;special live gradSlope26
@g26-19
:-3.44 1.46 -1.77 1.77 e~d 0 0 O k sw
定义域为整个平面，函数处处可导，极值只能出现在梯度为零的位置。先让 y 偏导为零，候选点落在横轴上。~The function is differentiable on the whole plane, so an extremum must have zero gradient. Setting the y derivative to zero restricts candidates to the horizontal axis.~f_y=-2ye^x=0\iff y=0~l -3.42 0 1.43 0 g 3.5;a -2.65 0 y=0 g n
再令 x 偏导为零。紫线与绿色横轴的两个交点给出全部驻点，这两点的切平面都水平。~Set the x derivative to zero too. Its zero set meets the green axis at two stationary points, both with horizontal tangent planes.~f_x=(2x^2+4x-y^2)e^x=0,\quad y=0\Rightarrow x=-2,\ 0~p -1+sqrt(1+x^2/2) x -1.75 1.75 p;p -1-sqrt(1+x^2/2) x -1.75 1.75 p;d -2 0 M(−2,0) r nw;d 0 0 O g ne
先过原点分别沿 x、y 两轴切开。蓝线在零点两侧为正，橙线在两侧为负。任意小邻域中都有更大和更小的值，故原点是鞍点。~At the origin the x section is positive on either side, while the y section is negative. Every neighbourhood contains higher and lower values, giving a saddle.~f(h,0)=2h^2e^h>0,\quad f(0,h)=-h^2<0\quad(h\ne0)~!-.81 .81 -.85 2.66 xy h z;f 2*x^2*exp(x) -.77 .77 b;f -x^2 -.77 .77 r;d 0 0 O k nw;a .59 2*.59^2*exp(.59) f(h,0) b w;a .62 -(.62^2) f(0,h) r s
再过 M 切开。两条截线在附近都不超过中心高度，只看两条方向还不足以判定极大值。~Through M both axial sections stay below the central height nearby. These two directions alone cannot establish a local maximum.~f(-2,0)=8e^{-2},\quad f(-2,h)=(8-h^2)e^{-2}~!-1.15 1.15 .46 1.29 xy h z;f 2*(x-2)^2*exp(x-2) -1.1 1.1 b;f (8-x^2)*exp(-2) -1.1 1.1 r;u -1.13 8/exp(2) 1.13 8/exp(2) g;d 0 8/exp(2) 8/e² g n;a .94 2*(.94-2)^2*exp(.94-2) x b w;a .88 (8-.88^2)*exp(-2) y r e
在 M 处计算二阶偏导，混合项为零，两个对角元均负。图中任意非零方向 $(u,v)$ 的二次型都为负，故海森矩阵负定。~At M the mixed partial vanishes and both diagonal entries are negative. The Hessian quadratic form is negative in every nonzero direction.~H(M)=e^{-2}\begin{pmatrix}-4&0\\0&-2\end{pmatrix},\quad (u,v)H(M)(u,v)^T=-e^{-2}(4u^2+2v^2)~!-2 2 -1.82 1.82 e u v;e 0 0 .5 sqrt(2)/2 g;e 0 0 sqrt(2)/2 1 b;v 0 0 .5 sqrt(2)/2 b;v 0 0 -.5 0 g;d 0 0 O k sw;a .5 sqrt(2)/2 −2/e² b ne;a -.5 0 −1/e² g w
二阶充分条件说明 M 是严格局部极大点。绿色切平面位于附近曲面上方。另一驻点已排除，故不存在极小值。~The second derivative test gives a strict local maximum at M. Its green tangent plane lies above the nearby surface. With the other stationary point excluded, there is no local minimum.~f_{\mathrm{local\ max}}=8/e^2~!-2.35 2.35 -1.93 1.29 q;special gradSurface hill
`);
