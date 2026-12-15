'use strict';
// Existing 2022–23 graduate exercises and the previously included 2020 Paper II experiment.
{
 const left=x=>Math.log1p(x)-x+2*x*x;
 const right=x=>Math.expm1(x*x)+2*Math.sin(x/2)**2;
 const ratio=x=>left(x)/right(x);
 liveLabs.ratioG23={
  label:['从两侧靠近原点','Approach zero from both sides'],key:'h',min:.001,max:.36,step:.001,value:.16,
  read:h=>'R(−h) ≈ '+pretty(ratio(-h),5)+'    R(h) ≈ '+pretty(ratio(h),5),
  paint(f,h){
   f.line(-.41,1,.41,1,sea,1.8,dashGap);
   for(const sign of [-1,1]){
    let x=sign*h,c=x<0?royal:berry;
    f.curve(ratio,sign*.4,sign*.0001,c,2.5);
    f.line(x,.82,x,ratio(x),c,1.7,dashGap);f.dot(x,ratio(x),x<0?'R(−h)':'R(h)',c,x<0?'sw':'ne')
   }
   f.dot(0,1,'1',sea,'nw',true)
  }
 };
 // The parameterisation x = √3 sin u avoids round-off at the endpoints.
 specialChalk.lengthG23=(f,t)=>{
   f.param(u=>[Math.sqrt(3)*Math.sin(u),1.5*(u+PI/2+Math.sin(2*u)/2)],-PI/2,PI*(t-.5),royal,2.8);
   f.dot(-Math.sqrt(3),0,'−√3',royal,'s');
   if(t>.96)f.dot(Math.sqrt(3),1.5*PI,'3π/2',royal,'nw')
 };
 specialChalk.sectorG23=(f,t)=>{
   const pts=Array.from({length:101},(_,i)=>{let a=PI/6+2*PI*t*i/300;return [2*Math.cos(a),2*Math.sin(a)]});
   f.region([[0,0],...pts],violetInk,2.1)
 };
 liveLabs.tailG23={
  label:['移动原积分的截断点','Move the original cutoff'],key:'R',min:1,max:60,step:.1,value:6,
  read:R=>L('未计面积 ≈ ','Tail ≈ ')+pretty(Math.asinh(1/R),5),
  paint(f,R){
   const fn=u=>1/Math.hypot(1,u),k=1/R;
   f.area(fn,0,k,berry);f.area(fn,k,1,royal);f.curve(fn,0,1,royal);
   f.line(k,0,k,fn(k),berry,1.8,dashGap);f.dot(k,fn(k),'1/R',berry,'n');
   f.line(1,0,1,fn(1),royal);f.at(.72,.42,'A(R)',royal,'n')
  }
 };
 const ellG23=(u,b=1)=>{
  const c=Math.cos(u),s=Math.sin(u),r=Math.sqrt(b/(1-s*c));return [r*c,r*s]
 };
 specialChalk.ringG23=(f,t)=>{
   const pts=(v)=>Array.from({length:121},(_,i)=>ellG23(PI*t*i/360,v));
   f.region([...pts(1),...pts(2).reverse()],royal,2.3)
 };
 liveLabs.polarG23={
  label:['旋转积分射线','Rotate the radial slice'],key:'θ/π',min:0,max:1/3,step:.001,value:.25,
  read:u=>{const r=Math.hypot(...ellG23(PI*u));return 'r₁ ≈ '+pretty(r,3)+'    r₂ ≈ '+pretty(Math.SQRT2*r,3)+'    r₂/r₁ = √2'},
  paint(f,u){
   const P=ellG23(PI*u),Q=ellG23(PI*u,2);
   specialChalk.ringG23(f,1);
   f.line(0,0,...P,indigoInk,1.75,dashGap);f.line(...P,...Q,berry,4.6);
   f.dot(...P,'r₁',sea,'nw');f.dot(...Q,'r₂',berry,'ne');
   f.param(t=>[.36*Math.cos(t),.36*Math.sin(t)],0,u*PI,sea,2.2)
  }
 };
}
attachWalk(tex`
@g23-11
:-.55 .55 -.15 .57 xy x y~f exp(x^2)-cos(x) -.52 .52 b;a .46 .347 G b e;d 0 0 O k se
把左式记为 F，右式记为 G。先找 G 的首个非零项。常数 1 抵消，蓝线在原点附近贴近二次曲线。~Call the left expression F and the right G. The constants cancel in G. Its first nonzero term gives the dashed parabola.~G=(1+x^2)-(1-x^2/2)+o(x^2)=\tfrac32 x^2+o(x^2)~F 1.5*x^2 -.52 .52 p;a -.46 .317 3x²/2 p nw
展开 F。若一次项还在，F 的切线就会倾斜，除以二次量后不能趋于 1。橙线以 $a=0,b=2$ 为例。~Expand F. A nonzero linear term gives a nonhorizontal tangent, preventing a ratio of one. The orange example uses $a=0,b=2$.~F=(a+1)x+(b-\tfrac12)x^2+o(x^2)\Rightarrow a=-1~f ln(1+x)+2*x^2 -.35 .36 r;u -.15 -.15 .44 .44 r;d 0 0 - k
消去一次项后，二次项系数也要相同。缩小横坐标范围，对照两个函数的贴合程度。~After cancellation, match the quadratic coefficients. Zoom near zero to compare the two curves.~b-\tfrac12=\tfrac32\Rightarrow b=2~!-.235 .235 -.009 .086 xy x y;f exp(x^2)-cos(x) -.22 .22 b 4;F ln(1+x)-x+2*x^2 -.22 .22 r 2.5;a -.19 .055 G b nw;a .19 .056 F r ne
最后看比值。拖动 h，左右两侧的比值都趋近 1，空心点表示原点处的商没有定义。~Slide h toward zero. Both ratios tend to one. The open point marks the undefined quotient at zero.~R(x)=\frac{F(x)}{G(x)}\to1,\qquad ab=(-1)\cdot2=-2~!-.43 .43 .82 1.12 xy x R;special live ratioG23

@g23-12
:-2.35 2.35 -.55 5.4 xy x y~special lengthG23
根号限定了积分上限。按变上限积分求导，曲线在原点的斜率为 $\sqrt3$。~The square root restricts the upper limit. Differentiate with respect to it. The slope at zero is $\sqrt3$.~- \sqrt3\le x\le\sqrt3,\qquad y'=\sqrt{3-x^2}~b -sqrt(3) sqrt(3) b;d 0 3*pi/4 P p nw;f sqrt(3)*x+3*pi/4 -1.15 1.15 p
放大切线上的直角三角形。用勾股定理把水平增量和竖直增量合成一小段长度。~On the tangent triangle the horizontal and vertical changes combine by Pythagoras to give the arc length element.~ds=\sqrt{1+(y')^2}\,dx=\sqrt{4-x^2}\,dx~R g 0 3*pi/4 .84 3*pi/4 .84 3*pi/4+.84*sqrt(3);a .42 3*pi/4 dx g s;a .84 3*pi/4+.42*sqrt(3) dy g e;a .42 3*pi/4+.42*sqrt(3) ds p nw
现在画弧长的被积函数。它是半径 2 的上半圆，两端的高度都是 1。所求弧长等于蓝色面积。~Graph the new integrand. It lies on the upper semicircle of radius 2. The endpoint heights are both 1. The blue area is the required arc length.~L=\int_{-\sqrt3}^{\sqrt3}\sqrt{4-x^2}\,dx~!-2.5 2.5 -.45 2.4 e x ds/dx;arc 0 0 2 2 0 pi s;i sqrt(4-x^2) -sqrt(3) sqrt(3) b;arc 0 0 2 2 pi/6 5*pi/6 b;d -sqrt(3) 1 A b nw;d sqrt(3) 1 B b ne;d 0 0 O k s
连接圆心和两端。半径与正横轴的夹角分别为 $5\pi/6$ 和 $\pi/6$，相减得到紫色扇形的圆心角。~Join the endpoints to the centre. Subtract the angles $5\pi/6$ and $\pi/6$ to find the central angle of the purple sector.~S_1=\tfrac12\cdot2^2\cdot\tfrac{2\pi}{3}=\tfrac{4\pi}{3}~special sectorG23;arc 0 0 .53 .53 pi/6 5*pi/6 p;a 0 .8 2π/3 p n
补上两侧的直角三角形。每个的底为 $\sqrt3$，高为 1。~Add the two right triangles, each with base $\sqrt3$ and height one.~L=\tfrac{4\pi}{3}+2\cdot\tfrac12\sqrt3\cdot1=\tfrac{4\pi}{3}+\sqrt3~R g 0 0 sqrt(3) 0 sqrt(3) 1;R g 0 0 -sqrt(3) 0 -sqrt(3) 1;a sqrt(3)/2 0 √3 g s;a sqrt(3) .5 1 g e

@g23-19（1）
:0 8.8 -.075 .86 xy x y~f 1/(x*sqrt(1+x^2)) 1 8.6 b;l 1 0 1 1/sqrt(2) b;d 1 1/sqrt(2) A b n
先在 R 处截断。蓝色面积有限，右侧还有延伸到无穷远的尾部。图中取 $R=6$。~Cut the region off at R. The blue part stops there, leaving an infinite tail to its right. Here $R=6$.~A(R)=\int_1^R\frac{dx}{x\sqrt{1+x^2}}~i 1/(x*sqrt(1+x^2)) 1 6 b;u 6 0 6 .46 r;d 6 0 R r s;i 1/(x*sqrt(1+x^2)) 6 8.6 r
用倒数换元，把无穷远移到原点。当 x 从 1 增至 R，u 从 1 递减到 $1/R$。~The reciprocal maps infinity to zero. Moving right on the x-axis sends u down from 1 to $1/R$.~u=1/x,\quad dx=-du/u^2,\quad\sqrt{1+x^2}=\sqrt{1+u^2}/u~!0 7.4 -.2 1.32 xy x u;f 1/x 1 7.2 p;d 1 1 (1,1) p ne;d 6 1/6 (R,1/R) r ne;u 6 0 6 1/6 r;u 0 1/6 6 1/6 r;m 1/x 1 6 g
交换上下限消去负号。拖动 R 观察被截去的部分在新坐标中缩到左端。~Reverse the integration limits to cancel the minus sign. Increase R and see the missing tail shrink against the left endpoint.~A(R)=\int_{1/R}^{1}\frac{du}{\sqrt{1+u^2}}~!-.12 1.17 -.14 1.24 xy u y;special live tailG23
令 R 趋于无穷。新函数在零点连续，积分下限可取 0。对数原函数在 0 处的值也为 0。~As R tends to infinity the lower limit tends to zero. The new integrand is continuous there, and the logarithmic primitive vanishes there.~A=\left[\ln(u+\sqrt{1+u^2})\right]_0^1=\ln(1+\sqrt2)~!;i 1/sqrt(1+x^2) 0 1 g;f 1/sqrt(1+x^2) 0 1 g;l 1 0 1 1/sqrt(2) g;d 0 1 (0,1) g ne;d 1 1/sqrt(2) (1,1/√2) g ne

@g23-20
:-.25 2.25 -.24 2.06 e~special ringG23;d 0 0 O k sw
两条直线先定方向。把二次型写成半径平方乘角度因子，这个因子始终为正。~The lines fix the angles. Write the quadratic form as a squared radius times a positive angular factor.~0\le\theta\le\pi/3,\quad x^2+y^2-xy=r^2q,\quad q=1-\sin\theta\cos\theta\ge\tfrac12~l 0 0 2.1 0 p;l 0 0 1.12 1.12*sqrt(3) p;arc 0 0 .51 .51 0 pi/3 p;a .47 .23 π/3 p e
把两条椭圆的常数分别代入。转动射线，内外半径都变，但它们的比值不变。~Substitute each ellipse constant. Rotate the ray. Both radii change but their ratio stays fixed.~r_1=1/\sqrt q,\quad r_2=\sqrt{2/q},\quad r_2/r_1=\sqrt2~!;special live polarG23
在角度与半径的坐标图中，竖线代表原图里的一条射线。极坐标面积元中的 r 消掉分母的一个 r。~Each vertical slice here corresponds to a ray in the plane. The polar area factor r cancels one power of r in the denominator.~\frac{dx\,dy}{3x^2+y^2}=\frac{dr\,d\theta}{r(3\cos^2\theta+\sin^2\theta)}~!-.08 1.21 -.18 2.36 xy θ r;i sqrt(2/(1-sin(x)*cos(x))) 0 pi/3 b 1/sqrt(1-sin(x)*cos(x));f sqrt(2/(1-sin(x)*cos(x))) 0 pi/3 b;f 1/sqrt(1-sin(x)*cos(x)) 0 pi/3 b;l pi/4 sqrt(2) pi/4 2 r 4;d pi/4 sqrt(2) r₁ r s;d pi/4 2 r₂ r n;a pi/3 0 π/3 b s
先对 r 积分，变动的端点只以比值出现，留下一个与角度无关的常数。蓝色面积表示剩下的积分。~Integrate in r first. Only the ratio of the changing endpoints remains, giving a constant. The blue area represents the remaining integral.~\int_{r_1}^{r_2}\frac{dr}{r}=\ln\sqrt2,\qquad I=\frac{\ln2}{2}\int_0^{\pi/3}\frac{d\theta}{3\cos^2\theta+\sin^2\theta}~!-.08 1.18 -.03 .29 xy θ y;i ln(2)/(2*(3*cos(x)^2+sin(x)^2)) 0 pi/3 b;f ln(2)/(2*(3*cos(x)^2+sin(x)^2)) 0 pi/3 b;u pi/3 0 pi/3 ln(2)/3 b;a pi/3 0 π/3 b s
令 $t=\tan\theta$，用 $d\theta=\cos^2\theta\,dt$ 约去余弦平方。新上限是 $\sqrt3$，反正切的终值为 $\pi/4$。~Set $t=\tan\theta$ and use $d\theta=\cos^2\theta\,dt$ to cancel the cosine factor. The new upper limit is $\sqrt3$, so the arctangent reaches $\pi/4$.~I=\frac{\ln2}{2}\int_0^{\sqrt3}\frac{dt}{3+t^2}=\frac{\ln2}{2\sqrt3}\left[\arctan\frac{t}{\sqrt3}\right]_0^{\sqrt3}=\frac{\pi\ln2}{8\sqrt3}~!-.13 1.98 -.017 .15 xy t y;i ln(2)/(2*(3+x^2)) 0 sqrt(3) g;f ln(2)/(2*(3+x^2)) 0 sqrt(3) g;u sqrt(3) 0 sqrt(3) ln(2)/12 g;a sqrt(3) 0 √3 g s
`);

{
 // Evaluate through log1p/expm1 to avoid cancellation on the approach to zero.
 const powerG22=x=>Math.exp(Math.log1p(Math.expm1(x)/2)/Math.tan(x));
 liveLabs.powerG22={
  label:['比较左右极限','Compare the two sides'],key:'h',min:.001,max:.83,step:.001,value:.42,
  read:h=>'F(−h) ≈ '+pretty(powerG22(-h),5)+'   F(h) ≈ '+pretty(powerG22(h),5),
  paint(f,h){
   const root=Math.sqrt(Math.E);f.line(-1,root,1,root,sea,1.8,dashGap);
   for(let sign of [-1,1]){
    let x=sign*h,y=powerG22(x),c=sign<0?royal:berry;
    f.curve(powerG22,sign*.96,sign*.0001,c,2.7);f.line(x,1.15,x,y,c,1.6,dashGap);f.dot(x,y,sign<0?'F(−h)':'F(h)',c,sign<0?'sw':'ne')
   }
   f.dot(0,root,'√e',sea,'nw',true)
  }
 };
 const roseG22=t=>[Math.sin(3*t)*Math.cos(t),Math.sin(3*t)*Math.sin(t)];
 const sweepG22=(f,u)=>{
  const pts=Array.from({length:121},(_,j)=>roseG22(u*j/120));
  if(u>0)f.region(pts,royal,2.3);
  const p=roseG22(u);f.line(0,0,...p,berry,3.4);
  if(u>.001&&u<PI/3-.001)f.dot(...p,'P',berry,'ne')
 };
 specialChalk.petalG22=(f,t)=>sweepG22(f,t*PI/3);
 liveLabs.roseG22={
  label:['扫过一瓣','Sweep a single petal'],key:'θ/π',min:0,max:1/3,step:1/300,value:1/6,
  read:u=>'r ≈ '+pretty(Math.sin(3*u*PI),4)+'    S ≈ '+pretty(u*PI/4-Math.sin(6*PI*u)/24,5),
  paint(f,u){
   f.param(roseG22,0,PI/3,royal,2,dashGap);
   f.line(0,0,1.08,0,indigoInk,1.5,dashGap);f.line(0,0,.54,.54*Math.sqrt(3),indigoInk,1.5,dashGap);
   f.dot(0,0,'O',indigoInk,'sw');sweepG22(f,u*PI)
  }
 };
}
attachWalk(tex`
@g22-11
:-1.25 1.25 -.15 2.18 xy x y~f (1+exp(x))/2 -1.14 1.14 b;d 0 1 (0,1) b nw
底数趋于 1，指数却在两侧分别趋于正负无穷。底数恒正，取对数能把幂化成乘积。~The base tends to 1 while the exponent diverges with opposite signs. The positive base permits a logarithm, turning the power into a product.~F(x)=\left(\tfrac{1+e^x}{2}\right)^{\cot x},\quad\ln F=\frac{\ln((1+e^x)/2)}{\tan x}~!-1.12 1.12 -1.75 1.75 xy x y;f ln((1+exp(x))/2) -1 1 b;f tan(x) -1 1 r;a .9 .55 ln((1+eˣ)/2) b se;a .96 1.44 tan_x r nw
分子和分母的图像都经过原点，比较原点切线的斜率。分子导数在 0 处是 $1/2$，分母导数为 1。~Both curves pass through zero. Their tangents have slopes $1/2$ and 1 at zero.~u(x)=\ln\tfrac{1+e^x}{2},\quad u'(x)=\frac{e^x}{1+e^x},\quad u'(0)=\tfrac12~F x/2 -1.1 1.1 b;F x -1.1 1.1 r;L g 0 0 .7 0 .7 .35;d .7 .35 - g;d .7 .7 - r;u .7 .35 .7 .7 r
把分子分母都除以 x，利用导数定义得到商的极限。图中空心点是对数极限。~Divide numerator and denominator by x. The derivative definition gives the limit of the quotient. The open point is the logarithmic limit.~\ln F=\frac{u(x)/x}{\tan x/x}\longrightarrow\frac{u'(0)}{\tan'(0)}=\frac12~!-1.1 1.1 .16 .62 xy x ln_F;f ln((1+exp(x))/2)/tan(x) -.98 -.0001 p;f ln((1+exp(x))/2)/tan(x) .0001 .98 p;u -1 .5 1 .5 g;o 0 .5 1/2 g nw
取指数还原。减小 h，观察原函数的左右取值都接近同一高度。~Exponentiate to return to the original function. Reduce h and watch both sides approach the same height.~\lim_{x\to0} F(x)=e^{1/2}=\sqrt e~!-1.12 1.12 1.14 1.92 xy x F;special live powerG22

@g22-13
:-.1 1.12 -.65 6.72 xy x y~i (2*x+3)/(x^2-x+1) 0 1 b;f (2*x+3)/(x^2-x+1) 0 1 b;d 0 3 3 b w;d 1 5 5 b e
记分母为 D。它的导数是 $2x-1$，分子只多了 4。图中橙线与绿线的高度逐点相加就是蓝线。~Write D for the denominator. The numerator exceeds its derivative by 4. At each x add the orange and green heights to recover the blue one.~D=x^2-x+1,\qquad \frac{2x+3}{D}=\frac{D'}D+\frac4D~!-.13 1.14 -1.56 6.75 xy x y;F (2*x+3)/(x^2-x+1) 0 1 b;f (2*x-1)/(x^2-x+1) 0 1 r;f 4/(x^2-x+1) 0 1 g;a .86 .82 D′/D r n;a .18 4.7 4/D g n
单看第一项，左右两块有向面积互相抵消。用对数原函数核对，两个端点的分母都是 1。~Isolate the first term. Its signed areas cancel. The logarithmic primitive confirms this because D is 1 at both endpoints.~\int_0^1\frac{D'}{D}\,dx=\ln D(1)-\ln D(0)=0~!-.09 1.1 -1.35 1.35 xy x y;i (2*x-1)/(x^2-x+1) 0 .5 r;i (2*x-1)/(x^2-x+1) .5 1 b;f (2*x-1)/(x^2-x+1) 0 1 k;d .5 0 (½,0) k nw;t .16 -.29 − r;t .84 .29 + b
分母配方，剩下的正面积关于 $x=1/2$ 对称。把中心移到零点并缩放，使分母含 $1+t^2$。~Complete the square. The remaining area is symmetric about $x=1/2$. Recentre and rescale to obtain a factor $1+t^2$.~D=(x-\tfrac12)^2+\tfrac34,\qquad t=\frac{2x-1}{\sqrt3}~!-.12 1.13 -.48 6.3 xy x y;i 4/(x^2-x+1) 0 1 g;f 4/(x^2-x+1) 0 1 g;u .5 0 .5 16/3 p;d .5 16/3 (½,16/3) g n
代入 $dx=\sqrt3\,dt/2$，上下限变成互为相反数的两个数。反正切在两端的值分别为 $\pm\pi/6$。~Use $dx=\sqrt3\,dt/2$. The new limits are opposites. The arctangent gives endpoint values $\pm\pi/6$.~I=\frac8{\sqrt3}\big[\arctan t\big]_{-1/\sqrt3}^{1/\sqrt3}=\frac{8\pi}{3\sqrt3}~!-.94 .94 -.89 .89 e t arctan_t;f atan(x) -.92 .92 p;f atan(x) -1/sqrt(3) 1/sqrt(3) g 4;U s -1/sqrt(3) 0 -1/sqrt(3) -pi/6 0 -pi/6;U s 1/sqrt(3) 0 1/sqrt(3) pi/6 0 pi/6;d -1/sqrt(3) -pi/6 −π/6 r sw;d 1/sqrt(3) pi/6 π/6 g ne

@g22-15
:-1.16 1.16 -1.16 1.16 e~p sin(3*x)*cos(x) sin(3*x)*sin(x) 0 pi s;d 0 0 O k w
只看两条射线之间。半径从 0 增至 1 再降回 0，且内部始终为正，因而只描出一瓣。~Restrict the angle to the two rays. The radius rises from zero to 1 and returns to zero. It stays positive inside the interval and traces just one petal.~0\le3\theta\le\pi,\quad r(0)=r(\pi/3)=0,\quad r(\pi/6)=1~u 0 0 1.1 0 p;u 0 0 .55 .55*sqrt(3) p;special petalG22;d sqrt(3)/2 .5 r=1 b n
把花瓣切成许多小扇形，半径随角度变化。拖动射线，观察已扫过的面积。~Subdivide the petal into thin sectors with a varying radius. Drag the ray and watch the swept area.~dS=\tfrac12r^2\,d\theta,\quad S=\tfrac12\int_0^{\pi/3}\sin^2(3\theta)\,d\theta~!-.17 1.24 -.18 1.09 e;special live roseG22
改画单位角度对应的面积。用降幂公式，绿色虚线是常数部分，余弦项在这里刚好走完一个周期。~Plot the area per unit angle. The double-angle identity gives the green constant level and one complete cosine period.~\frac{dS}{d\theta}=\tfrac14(1-\cos6\theta)~!-.08 1.18 -.09 .6 xy θ dS/dθ;f sin(3*x)^2/2 0 pi/3 b;i sin(3*x)^2/2 0 pi/3 b;u 0 .25 pi/3 .25 g;d pi/6 .5 (π/6,½) b n;d pi/3 0 π/3 b s
高于平均线的面积正好补足两边的缺口。因此总面积等于宽 $\pi/3$、高 $1/4$ 的矩形面积。~The excess above the mean fills the two gaps below it. The total is the area of a rectangle of width $\pi/3$ and height $1/4$.~S=\left[\frac{\theta}{4}-\frac{\sin6\theta}{24}\right]_0^{\pi/3}=\frac\pi{12}~r 0 0 pi/3 .25 g;i .25 0 pi/12 r sin(3*x)^2/2;i .25 pi/4 pi/3 r sin(3*x)^2/2;i sin(3*x)^2/2 pi/12 pi/4 g .25;a 0 .25 ¼ g w

@g22-16
:0 6 0 5 n~t 3 4.52 B k 18;cells b 2 1 3.4 −2 1 −1;cells b 2 1 2.4 1 −1 0;cells b 2 1 1.4 −1 0 0
逆序撤销操作。最后改的是第一列，先把第二列加回第一列，新第一列标为橙色。~Undo the operations in reverse. Add column two back to column one. The new first column is orange.~C_1\gets C_1+C_2:\quad (-2,1,-1)^T+(1,-1,0)^T=(-1,0,-1)^T~!;t 3 4.52 C₁_+_C₂ k 17;cells b 2 1 3.4 −1:r 1:p −1;cells b 2 1 2.4 0:r −1:p 0;cells b 2 1 1.4 −1:r 0:p 0
再把第二行与第三行交换。得到 A，下面两行各只有一个非零元素，适合直接求解线性方程组。~Swap rows two and three to recover A. Each of its lower rows has only one nonzero entry, so solve the system directly.~A=\begin{pmatrix}-1&1&-1\\-1&0&0\\0&-1&0\end{pmatrix}~!;t 3 4.52 A k 18;cells b 2 1 3.4 −1 1 −1;cells g 2 1 2.4 −1 0 0;cells p 2 1 1.4 0 −1 0;v 4.8 1.4 4.8 2.4 g;v 5.25 2.4 5.25 1.4 p
设 $Ax=y$，则 $x=A^{-1}y$。由后两行读出 $x_1,x_2$，把它们对各个 y 分量的系数填进逆矩阵的前两行。~In $Ax=y$ we want $x=A^{-1}y$. The last two equations give the first two coordinates of x. Their coefficients form the first two rows of the inverse.~ -x_1=y_2,\quad -x_2=y_3~!;cells k 2 1 4.35 y₁ y₂ y₃;cells g 1 1 3.3 x₁ 0 −1 0;cells p 1 1 2.3 x₂ 0 0 −1;cells s 1 1 1.3 x₃ ? ? ?;t 5.24 2.3 A⁻¹ k 16
代回第一行就得到 $x_3$。任给 y 都唯一确定 x，所以逆矩阵存在。~Back-substitute in the first row to obtain the third coordinate. Every y determines a unique x, so the inverse exists.~-x_1+x_2-x_3=y_1\Rightarrow x_3=-y_1+y_2-y_3~!;cells k 2 1 4.35 y₁ y₂ y₃;cells g 1 1 3.3 x₁ 0 −1 0;cells p 1 1 2.3 x₂ 0 0 −1;cells b 1 1 1.3 x₃ −1 1 −1;t 5.24 2.3 A⁻¹ k 16
迹只取主对角线。沿橙色格子从左上到右下相加。~The trace uses just the diagonal. Add the orange entries from top left to bottom right.~\operatorname{tr}(A^{-1})=0+0+(-1)=-1~!;t 3 4.52 A⁻¹ k 18;cells s 2 1 3.4 0:r −1 0;cells s 2 1 2.4 0 0:r −1;cells s 2 1 1.4 −1 1 −1:r;t 3 .39 tr_=_−1 r 16
`);

liveLabs.circleII20={
 label:['旋转过极点的射线','Rotate the polar ray'],key:'θ/π',min:-.5,max:.5,step:.001,value:Math.atan(.6)/PI,
 snap:u=>Math.abs(u-Math.atan(.6)/PI)<.009?Math.atan(.6)/PI:u,
 read:u=>'ρ ≈ '+pretty(3.4*Math.cos(PI*u),4)+'    CM = 1.7',
 paint(f,u){
  const a=u*PI,r=3.4*Math.cos(a),x=r*Math.cos(a),y=r*Math.sin(a),atP=Math.hypot(x-2.5,y-1.5)<1e-7;
  f.circle(1.7,0,1.7,1.7,royal);
  f.line(0,0,3.65*Math.cos(a),3.65*Math.sin(a),indigoInk,1.4,dashGap);
  f.line(0,0,x,y,berry,3.7);f.line(1.7,0,x,y,sea,2.7);
  f.dot(1.7,0,'C',sea,'s');f.dot(2.5,1.5,atP?'M = P':'P',royal,'ne');
  f.dot(0,0,r<1e-8?'M = O':'O',indigoInk,'w');if(r>1e-8&&!atP)f.dot(x,y,'M',berry,'ne')
 }
};
attachWalk(tex`
@h20b-22（1）
:-1.25 5.35 -1.25 5.35 e~d 4 0 θ=0 b s;d 0 4 θ=π/2 b w
先把两坐标相加，利用平方和为 1 消去角度。虚线给出可能的直线，还需检查哪些点能取到。~Add the two coordinates and use the Pythagorean identity. The dashed line is a candidate. Check which points are attained.~x+y=4(\cos^2\theta+\sin^2\theta)=4~F 4-x -1.07 5.07 s
两坐标非负。角度从 0 走到 $\pi/2$ 时，横坐标连续地从 4 减至 0，因此保留整条闭线段。~Both coordinates are nonnegative. As the angle moves from zero to $\pi/2$, x decreases continuously from 4 to zero. Both endpoints belong to the segment.~C_1:\quad x+y=4,\quad 0\le x\le4~p 4*cos(x)^2 4*sin(x)^2 0 pi/2 b;M 4*cos(x)^2 4*sin(x)^2 0 pi/2 b;d 2 2 θ=π/4 b ne
第二条曲线用和、差把 t 与倒数分离，相乘即可消掉 t。先画 $t>0$ 的分支。~For the second curve, the sum and difference separate t from its reciprocal. Multiply to eliminate t. Trace the positive branch first.~x+y=2t,\quad x-y=2/t\Rightarrow x^2-y^2=4~!-5.2 5.2 -4.6 4.6 e;F x -4.5 4.5 s;F -x -4.5 4.5 s;p x+1/x x-1/x .22 4.5 r;M x+1/x x-1/x .22 4.5 r;d 2 0 t=1 r e
负参数也满足题设，得到左支。反过来，双曲线上 $x+y$ 不可能为 0，故每个点都能还原一个非零 t。~Negative parameters trace the left branch. Conversely, the product 4 rules out a zero sum. Thus every point on the hyperbola has a nonzero parameter.~t=(x+y)/2\ne0,\qquad 1/t=(x-y)/2~p x+1/x x-1/x -4.5 -.22 p;M x+1/x x-1/x -4.5 -.22 p;d -2 0 t=−1 p w
把两条轨迹叠在一起。线性方程只保留第一象限内的部分和端点，双曲线的两支都保留。~Overlay the loci. The linear equation gives only the first-quadrant segment and endpoints. The hyperbola retains both branches.~C_1:\ y=4-x\ (0\le x\le4),\qquad C_2:\ x^2-y^2=4~l 4 0 0 4 b 3.4;d 4 0 (4,0) b s;d 0 4 (0,4) b w

@h20b-22（2）
:-.88 5.18 -2.28 4.6 e~l 0 4 4 0 b;d 0 4 - b;d 4 0 - b;p sqrt(x^2+4) x -2.16 4.44 p;d 0 0 O k sw
线段只会与双曲线右支相交。把平方差拆成和与差的积，就能直接读出 $x-y$。~Only the right branch meets the segment. Factor the difference of squares to find $x-y$ directly.~(x+y)(x-y)=4,\quad x+y=4\Rightarrow x-y=1~F x-1 -.78 4.8 g;d 2.5 1.5 P r n
把两条直线的方程相加、相减，得到交点。它满足线段的横坐标限制。~Add and subtract the two line equations. The resulting point lies on the permitted segment.~2x=5,\quad 2y=3\Rightarrow P=(5/2,3/2)~u 2.5 0 2.5 1.5 r;u 0 1.5 2.5 1.5 r;a 2.5 0 5/2 r s;a 0 1.5 3/2 r w
圆心在极轴上，且到 O、P 等距。作 OP 的垂直平分线，与横轴相交即得到 C。~The centre lies on the polar axis and is equidistant from O and P. Intersect that axis with the perpendicular bisector of OP.~C=(c,0),\quad CO^2=CP^2\Rightarrow c^2=(\tfrac52-c)^2+\tfrac94~!-.74 4.25 -2.12 2.36 e;d 0 0 O k sw;d 2.5 1.5 P b ne;l 0 0 2.5 1.5 b;d 1.25 .75 H p nw;F (17-10*x)/6 .44 2.85 p;d 1.7 0 C g s;l 0 0 1.7 0 g;l 1.7 0 2.5 1.5 g
解得圆心横坐标，也就是半径。展开圆方程，等号两边的半径平方抵消。~The centre coordinate equals the radius. Expand the circle equation and cancel the squared radius.~5c=\tfrac{17}2,\quad c=\tfrac{17}{10},\quad x^2+y^2=\tfrac{17}{5}x~e 1.7 0 1.7 1.7 b;d 3.4 0 17/5 b e;a .8 0 17/10 g s
代入极坐标，非零极径可以约去。射线转到 $\theta=\pi/2$ 时仍能取到极点，因此没有丢点。拖动射线观察交点 M。~Substitute polar coordinates and divide by the nonzero radius. The pole is still reached at $\theta=\pi/2$. Drag the ray to track M.~\rho^2=\tfrac{17}{5}\rho\cos\theta\Rightarrow\rho=\tfrac{17}{5}\cos\theta,\quad a=\tfrac{17}{5}~!-.7 4.18 -2.16 2.36 e;special live circleII20
`);
