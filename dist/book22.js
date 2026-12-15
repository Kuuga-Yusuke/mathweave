'use strict';
addBook(tex`
@22.1 set+i D 根式与不等式的交集~Square root and inequality intersection
$M=\{x:\sqrt x<4\}$，$N=\{x:3x\ge1\}$，求 $M\cap N$。~Find the intersection of $M=\{x:\sqrt x<4\}$ and $N=\{x:3x\ge1\}$.
?[0,2);[\tfrac13,2);[3,16);[\tfrac13,16)
=M\cap N=[\tfrac13,16)
:-3 20 -.2 4.4 n~a -1.5 3.43 M b w;a -1.5 2.1 N p w
根号要求 $x\ge0$，两侧非负可平方。右端不能包含 16。~The radical requires $x\ge0$. Both sides are nonnegative, so squaring is valid. Exclude 16.~M=[0,16)~w 0 16 3.43 [) b 0 16
将 $3x\ge1$ 两侧同除以 3。两个区间重合的部分从 $1/3$ 开始。~Divide by 3. The common interval starts at $1/3$.~N=[1/3,+\infty)~w 1/3 19 2.1 [- p ⅓;v 18 2.1 19.5 2.1 p
交集保留左端实心、右端空心。~Include the left endpoint and leave the right one open.~\tfrac13\le x<16~u 1/3 2.1 1/3 .62 s;u 16 3.43 16 .62 s;w 1/3 16 .62 [) g ⅓ 16;a -1.5 .62 ∩ g w
@22.2 z D 共轭相加抵消虚部~Conjugate sums cancel the imaginary part
若 $i(1-z)=1$，求 $z+\overline z$。~Given $i(1-z)=1$, find $z+\overline z$.
?-2;-1;1;2
=z+\bar z=2
:-.9 2.9 -1.7 1.7 c~d 0 0 O k sw;d 1 0 1 b s
因为 $1/i=-i$，所以从实轴上的 1 向上移动一个单位就到 z。~Since $1/i=-i$, move up one unit from 1 to locate z.~1-z=-i\Rightarrow z=1+i~v 1 0 1 1 r;d 1 1 z r ne;v 0 0 1 1 b
共轭关于实轴对称，首尾相接时上下分量抵消。~The conjugate is the reflection across the real axis. Adding tip to tail cancels the vertical components.~z+\bar z=(1+i)+(1-i)=2~v 0 0 1 -1 p;d 1 -1 z̄ p se;v 1 1 2 0 p;v 0 0 2 0 g;d 2 0 2 g e
@22.3 v B 三等分点的向量~A trisection point in vectors
三角形 ABC 中 D 在 AB 上，$BD=2DA$。写 $\vec{CA}=\vec m,\ \vec{CD}=\vec n$，求 $\vec{CB}$。~D is on AB of triangle ABC with $BD=2DA$. If $\vec{CA}=\vec m$ and $\vec{CD}=\vec n$, find $\vec{CB}$.
?3\vec m-2\vec n;-2\vec m+3\vec n;3\vec m+2\vec n;2\vec m+3\vec n
=\vec{CB}=-2\vec m+3\vec n
:-1 6 -1.2 4.2 q~L s 0 0 .5 3 5.3 1.5 0 0;d 0 0 C k sw;d .5 3 A k nw;d 2.1 2.5 D k n;d 5.3 1.5 B k e
两条已知向量有共同起点，相减正好得到 AD。~The two known vectors start at C. Their difference gives AD.~\vec{AD}=\vec n-\vec m~v 0 0 .5 3 b;v 0 0 2.1 2.5 p;v .5 3 2.1 2.5 r;a .25 1.5 m b w;a 1.05 1.25 n p se
从 A 到 B 可以走三次 AD。~Travel three copies of AD from A to reach B.~\vec{AB}=3(\vec n-\vec m)~v 2.1 2.5 3.7 2 r;v 3.7 2 5.3 1.5 r;d 3.7 2 - r
沿 $C\to A\to B$ 相加后合并同类项。~Add along $C\to A\to B$ and collect terms.~\vec{CB}=\vec m+3(\vec n-\vec m)=-2\vec m+3\vec n~v 0 0 5.3 1.5 g;a 2.65 .75 3n−2m g s
@22.5 p D 两数互质的概率~Probability of a coprime pair
从 2 到 8 的七个整数里等可能地选出两个不同的数，求它们互质的概率。~Choose two distinct integers uniformly from 2 through 8. What is the chance they are coprime?
?\frac16;\frac13;\frac12;\frac23
=P=\frac{14}{21}=\frac23
:.1 9 .1 9 q~special coprime22 0
横轴取小数，纵轴取大数，共 $\binom72$ 对。先去掉两个数都是偶数的情形。~Use the smaller number horizontally and the larger vertically. Among $\binom72$ pairs, remove all pairs of even numbers.~\binom72=21,\qquad\binom42=6~!;special coprime22 1
还可能有公因子 3。只有 $(3,6)$，它没有与前六对重复。更大的质因子都只出现一次。~The only pair sharing 3 is $(3,6)$. It does not overlap the six removed pairs. Larger primes occur only once.~\gcd(3,6)=3~!;special coprime22 2
绿色的 14 格就是所有互质数对。~The 14 green cells are precisely the coprime pairs.~P=(21-6-1)/21=2/3~!;special coprime22 3;t 6.5 3 14/21 g
@22.6 t A 周期范围和对称中心~A period bound and a centre of symmetry
$f(x)=\sin(\omega x+\pi/4)+b,\ \omega>0$。已知最小正周期在 $(2\pi/3,\pi)$ 内，图像关于 $(3\pi/2,2)$ 中心对称。求 $f(\pi/2)$。~For $f(x)=\sin(\omega x+\pi/4)+b$ with $\omega>0$, the least positive period lies in $(2\pi/3,\pi)$ and the graph is centrally symmetric about $(3\pi/2,2)$. Find $f(\pi/2)$.
?1;\frac32;\frac52;3
=\omega=\frac52,\quad b=2,\quad f(\pi/2)=1
:-.5 6.87 -.34 3.8~d 3*pi/2 2 C p n
对称中心在正弦曲线的中线上。用周期公式确定频率范围。~The centre lies on the midline. Use the period formula to narrow the frequency.~b=2,\quad T=\frac{2\pi}{\omega}\Rightarrow 2<\omega<3~l 0 2 6.8 2 p;F 2+sin(2*x+pi/4) 0 6.8 s;F 2+sin(3*x+pi/4) 0 6.8 a
中心对应的相位是 $\pi$ 的整数倍。范围内只有 4 这个整数。~A centre occurs at a multiple of $\pi$. Only integer 4 lies in the allowed phase range.~k=\tfrac32\omega+\tfrac14\in(\tfrac{13}4,\tfrac{19}4)\Rightarrow \omega=\tfrac52~!2.5 5.5 0 2 n;w 3.25 4.75 1 () b 13/4 19/4;d 4 1 k=4 g s;d 3 1 3 s s;d 5 1 5 s s
画出确定的曲线。$x=\pi/2$ 对应第一个波谷。~Plot the determined function. At $x=\pi/2$ it reaches the first trough to the right of zero.~f(\pi/2)=\sin(3\pi/2)+2=1~!-.5 6.87 -.34 3.8;f 2+sin(2.5*x+pi/4) 0 6.8 b;u 0 2 6.8 2 p;d 3*pi/2 2 C p n;u pi/2 0 pi/2 1 r;d pi/2 1 (π/2,1) g s
@22.7 i+x C 很接近的三个小数如何排序~Order three close values rigorously
令 $a=0.1e^{0.1},\ b=1/9,\ c=-\ln0.9$。选择从小到大的次序。~Order $a=0.1e^{0.1}$, $b=1/9$ and $c=-\ln0.9$ from least to greatest.
?a<b<c;c<b<a;c<a<b;a<c<b
=c<a<b
%近似图用来提出猜测。严格大小关系要靠不等式。~The sketch suggests an order. Inequalities establish it exactly.
:0 .16 -.01 .19~f x*exp(x) 0 .155 b;f x/(1-x) 0 .155 g;f -ln(1-x) 0 .155 r;u .1 0 .1 .183 s
三数是三条曲线在 $t=0.1$ 的高度。为分开它们，考虑差 $H(t)=t+t^2+\ln(1-t)$。它从 0 递增到 $t=0.1$，所以 $c<0.11$。~The values are three heights at $t=0.1$. Separate them with $H(t)=t+t^2+\ln(1-t)$. It increases from 0 up to $t=0.1$, giving $c<0.11$.~H'(t)=\frac{t(1-2t)}{1-t}>0\quad(0<t\le0.1)~!-.01 .13 -.001 .008 xy t H;f x+x^2+ln(1-x) 0 .125 r;d 0 0 0 r sw;d .1 .11+ln(.9) H(0.1) r nw
指数曲线位于它在 $t=0$ 处的切线 $y=1+t$ 上方（$t\ne0$），因为差的导数 $e^t-1$ 左负右正。代入正的 0.1。~For $t\ne0$, the exponential lies above its tangent $y=1+t$ at zero, since the gap has derivative $e^t-1$ changing from negative to positive. Use positive 0.1.~a=0.1e^{0.1}>0.1(1+0.1)=0.11>c~!-.52 .52 .47 1.72 xy t y;f exp(x) -.5 .5 b;f 1+x -.5 .5 p;d 0 1 (0,1) k nw;d .1 exp(.1) e⁰·¹ b se
同一不等式用在 $-0.1$，两边取正数倒数后方向反转，得到 $a<b$。~Apply the same inequality at $-0.1$. Reciprocation reverses the inequality between positive values, giving $a<b$.~e^{-0.1}>0.9\Rightarrow a<0.1/0.9=b~d -.1 exp(-.1) e⁻⁰·¹ g sw;i exp(x) -.5 0 g 1+x
放大数轴看顺序，特别注意 a 和 b 虽十分靠近，仍有严格大小关系。~Zoom into the number line. Although a and b are very close, the order is strict.~0.10536\ldots<0.11051\ldots<0.11111\ldots~!.1045 .112 -.5 1.5 n;l .10465 .45 .1119 .45 s;d -ln(.9) .45 c r n;d .11 .45 0.11 s s;d .1*exp(.1) .45 a b n;d 1/9 .45 b g s
`);
addBook(tex`
@22.10 x AC 三次曲线的四个判断~Four claims about a cubic
对于 $f(x)=x^3-x+1$，哪些描述正确？~Which statements about $f(x)=x^3-x+1$ hold?
?恰有两个极值点~Exactly two local extrema;恰有三个零点~Exactly three zeros;图像关于 $(0,1)$ 中心对称~Centrally symmetric about $(0,1)$;直线 $y=2x$ 与图像相切~The line $y=2x$ is tangent
=f\left(\pm\frac1{\sqrt3}\right)=1\mp\frac2{3\sqrt3},\quad f(x)+f(-x)=2
:-1.94 1.98 -2 4~f x^3-x+1 -1.86 1.86 b
导数有两个异号零点，符号依次为正、负、正，分别得到极大和极小，A 对。~The derivative has signs positive, negative, positive around its two zeros, giving a maximum and a minimum. A holds.~f'(x)=3x^2-1,\quad x=\pm1/\sqrt3~d -1/sqrt(3) 1+2/(3*sqrt(3)) 极大|Max p nw;d 1/sqrt(3) 1-2/(3*sqrt(3)) 极小|Min g se;l -1.01 1+2/(3*sqrt(3)) -.14 1+2/(3*sqrt(3)) p;l .14 1-2/(3*sqrt(3)) 1.01 1-2/(3*sqrt(3)) g
极小值为正，最左侧上升段从负无穷升到正值，故只有一个零点，B 错。~The minimum is positive. Only the far-left increasing branch crosses zero, so B fails.~1-\frac2{3\sqrt3}>0~l -1.86 0 1.86 0 k;d -1.324717957 0 x≈−1.325 r se
减去 1 得到奇函数，所以中心为 $(0,1)$。任取相反的横坐标，中点不变。~Subtracting 1 gives an odd function. Points with opposite x-coordinates have midpoint $(0,1)$, proving C.~f(-x)+f(x)=2~^u -1.3 .103 1.3 1.897 p;d -1.3 .103 P p nw;d 1.3 1.897 P′ p se;d 0 1 (0,1) g n
若斜率为 2，则切点只能在 $x=\pm1$。两点的高度都是 1，都不在这条直线上，D 错。~A slope of 2 requires $x=\pm1$. Both heights equal 1, and neither point is on the proposed line. D fails.~3x^2-1=2\Rightarrow x=\pm1,\quad f(\pm1)\ne\pm2~^f 2*x -1 1.93 r;F 2*x+3 -1.8 .5 s;F 2*x-1 -.5 1.92 s;d -1 1 (−1,1) p nw;d 1 1 (1,1) p se
@22.11 o+geo BCD 抛物线外一点的弦长乘积~Secant products from outside a parabola
O 为原点，$A(1,1)$ 在抛物线 $C:x^2=2py,\ p>0$ 上。一条过 $B(0,-1)$ 的直线与 C 交于不同点 P、Q，判断下列说法。~O is the origin and $A(1,1)$ is on $C:x^2=2py$ with $p>0$. A line through $B(0,-1)$ meets C at distinct points P and Q. Select the true claims.
?准线为 $y=-1$~The directrix is $y=-1$;AB 与 C 相切~AB is tangent to C;|OP|\cdot|OQ|>|OA|^2;|BP|\cdot|BQ|>|BA|^2
=AB:y=2x-1,\quad OP\cdot OQ=|k|>2,\quad BP\cdot BQ=1+k^2>5
:-2.9 3.1 -1.75 4.85 e~f x^2 -2.25 2.25 b;d 1 1 A b e;d 0 -1 B k s;d 0 0 O k nw
由 A 求 $2p=1$。焦点到顶点的距离为 $p/2$，所以 A 项的准线位置偏低。~Substitute A to get $2p=1$. The focus is $p/2$ above the vertex, so option A puts the directrix too low.~C:y=x^2,\qquad y_{\rm dir}=-1/4~u -2.75 -.25 2.9 -.25 p;d 0 .25 F p nw;a -1.6 -.25 −1/4 p s
AB 斜率为 2，恰好等于曲线在 A 处的导数，B 正确。~AB has slope 2, which equals the derivative at A. B holds.~y=2x-1,\quad x^2=2x-1\iff(x-1)^2=0~f 2*x-1 -.35 2.85 g
竖直线只交一点。设割线为 $y=kx-1$，两个不同交点意味着判别式为正。~A vertical line meets only once. Write a secant as $y=kx-1$. Distinct intersections require a positive discriminant.~x^2-kx+1=0,\quad |k|>2,\quad x_1+x_2=k,\quad x_1x_2=1~^f 2.5*x-1 -.25 2.32 r;d .5 .25 P r e;d 2 4 Q r e
由 $OP^2=x_1^2(1+x_1^2)$，展开并利用根的和与积，得到 C。~Start with $OP^2=x_1^2(1+x_1^2)$. Expand using the sum and product of roots to prove C.~(OP\cdot OQ)^2=(1+x_1^2)(1+x_2^2)=k^2>4=OA^4~l 0 0 .5 .25 g;l 0 0 2 4 g;u 0 0 1 1 p
从 B 出发，沿直线的距离是横向距离乘 $\sqrt{1+k^2}$。D 也成立。调节 k，接近切线时两个严格不等式都趋近等号。~From B, each length is the horizontal distance times $\sqrt{1+k^2}$. D follows. Vary k toward tangency to see both inequalities approach equality.~BP\cdot BQ=(1+k^2)|x_1x_2|>5=BA^2~!-2.8 3.1 -1.6 6.8;special live secant22
@22.12 x BC 从两条对称轴推出导数零点~Two reflection axes and zeros of a derivative
$g=f'$，两者在实轴上都有定义。已知 $f(3/2-2x)$ 与 $g(2+x)$ 都是偶函数，哪些结论必然正确？~Both f and $g=f'$ are defined on the real line. If $f(3/2-2x)$ and $g(2+x)$ are even, which claims must hold?
?f(0)=0;g(-\tfrac12)=0;f(-1)=f(4);g(-1)=g(2)
=g(-\tfrac12)=0,\quad f(-1)=f(4)
:-2 5 -.75 3.86~f 2+sin(pi*x) -2 5 b;u 1.5 -.62 1.5 3.7 p;a 1.5 3.12 x=1.5 p n;a -.9 3.26 f=2+sin(πx) b n
由第一个偶性，任意距 $3/2$ 相等的两点函数值相等。图示为满足条件的一例。C 正确。~The first evenness gives equal values at equal distances from $3/2$. The sketch is one valid example. C holds.~f(3-x)=f(x)\Rightarrow f(-1)=f(4)~d -1 2 −1 g nw;d 4 2 4 g ne;u -1 2 4 2 g
对恒等式求导，g 关于 $(3/2,0)$ 中心对称。第二个偶性又给出 g 关于 $x=2$ 对称。~Differentiate the identity. The graph of g is centrally symmetric about $(3/2,0)$ and the other condition makes it symmetric about $x=2$.~g(3-x)=-g(x),\quad g(4-x)=g(x),\quad g(3/2)=0~!-2 5 -4.5 4.6;f pi*cos(pi*x) -2 5 p;d 1.5 0 1.5 r sw;u 2 -4.3 2 4.3 b;a 2 3.47 x=2 b n
把两次对称接起来，每隔 1 变一次号，零点便每隔 1 重现，B 正确。~Compose the two reflections. A shift by one flips the sign, so zeros recur one unit apart. B holds.~g(x+1)=g(3-x)=-g(x)\Rightarrow g(\tfrac12)=g(-\tfrac12)=0~d .5 0 0.5 g se;d -.5 0 −0.5 g sw;v 1.5 1 .5 1 g;v .5 1 -.5 1 g
反例取 $f=2+\sin(\pi x)$，它符合两条对称条件。此时 $f(0)=2$，且 $g(-1)$ 和 $g(2)$ 异号，故 A、D 不能保证。~The example $f=2+\sin(\pi x)$ obeys both symmetries. It has $f(0)=2$ and opposite derivative values at $-1$ and 2. This disproves A and D.~g(x)=\pi\cos(\pi x),\quad g(-1)=-\pi\ne g(2)=\pi~!;f pi*cos(pi*x) -2 5 p;d -1 -pi −π r s;d 2 pi π r ne;u -1 -pi -1 0 r;u 2 pi 2 0 r
@22.13 b #-28 两个二项式系数的差~Difference of binomial coefficients
求 $(1-y/x)(x+y)^8$ 中 $x^2y^6$ 的系数。~Find the coefficient of $x^2y^6$ in $(1-y/x)(x+y)^8$.
=\binom86-\binom85=-28
:-1 9 -24 85 xy k C(8,k)~bars b 0 1 0 1 8 28 56 70 56 28 8 1
柱的横坐标是 y 的指数。外层选 1 时，直接取 $k=6$。~Each column uses the exponent k of y. With the outer 1, take $k=6$.~\binom86 x^2y^6=28x^2y^6~bars g 6 1 0 28;d 6 28 28 g n
外层改选 $-y/x$ 时，乘法使 x 次数少 1、y 次数多 1，所以应从 $x^3y^5$ 取。~The factor $-y/x$ lowers the x exponent and raises the y exponent by one. Start at $x^3y^5$.~-\frac yx\binom85 x^3y^5=-56x^2y^6~bars r 5 1 0 56;d 5 56 56 r n;v 5 46 6 35 p
合并同类项，注意第二项带负号。~Combine the contributions, including the minus sign.~28-56=-28~!0 4 -70 46 n;l .25 0 3.75 0 s;bars g 1 1 0 28 -56:r -28:p;a 1 28 +28 g n;a 2 -56 −56 r s;a 3 -28 −28 p s
@22.14 c - 两个外切圆的公切线~Common tangents of touching circles
写出同时与 $x^2+y^2=1$ 和 $(x-3)^2+(y-4)^2=16$ 相切的任意一条直线。~Give one line tangent to both $x^2+y^2=1$ and $(x-3)^2+(y-4)^2=16$.
=x=-1\quad\text{or}\quad3x+4y=5\quad\text{or}\quad 7x-24y=25~任写一条即可。~Any one suffices.
:-2.7 8.3 -2.76 9 e~e 0 0 1 1 b;e 3 4 4 4 p;d 0 0 O b se;d 3 4 C p ne
比较两圆最左边的横坐标，都等于 $-1$。先找到一条竖直公切线。~Compare the leftmost coordinates. Both equal $-1$, giving a vertical common tangent.~0-1=3-4=-1\Rightarrow x=-1~l -1 -2.4 -1 8.7 g;l -1 0 0 0 g;l -1 4 3 4 g;d -1 0 T₁ g w;d -1 4 T₂ g w
两圆心相距 5，恰为半径之和。在公共点处画垂直于连心线的直线，也能满足要求。~The centre distance 5 equals the sum of radii. A perpendicular at the common point also works.~P=(3/5,4/5),\quad 3x+4y=5~u 0 0 3 4 s;f (5-3*x)/4 -2.4 5 r;d .6 .8 P r ne
第三条可用点到直线距离复核。代入两圆心得到距离恰为 1 和 4。~Verify a third line by distance. The centres are exactly 1 and 4 away.~7x-24y=25,\quad \frac{|21-96-25|}{25}=4~f (7*x-25)/24 -2.47 8 a;l 0 0 .28 -.96 a;l 3 4 4.12 .16 a;d .28 -.96 - a;d 4.12 .16 - a
@22.15 x - 两条过原点切线的参数范围~Two distinct tangents through the origin
求实数 a 的范围，使 $y=(x+a)e^x$ 恰有两条不同切线经过原点。~Find the real parameters a for which $y=(x+a)e^x$ has two distinct tangents through the origin.
=a\in(-\infty,-4)\cup(0,+\infty)
:-3 1.6 -1.52 4.2~f (x+1)*exp(x) -3 1.4 b;d 0 0 O k se;a -.2 3.3 示例_a=1|Example_a=1 b nw
设切点横坐标 t。切线过原点等价于纵截距为零，避免除以 t 时漏解。~Use contact abscissa t. Passing through the origin means zero vertical intercept. This avoids dividing by t.~f(t)-tf'(t)=0,\quad f'(t)=(t+a+1)e^t~f (2+.61803399)*exp(.61803399)*x -.3 .85 r;d .61803399 (1+.61803399)*exp(.61803399) T₁ r w
除以正数 $e^t$，切点条件成为一元二次方程。图中还可画出第二条切线。~Divide by positive $e^t$ to get a quadratic in t. The second tangent is shown for the example.~t+a-t(t+a+1)=0\iff t^2+at-a=0~f (2-1.61803399)*exp(-1.61803399)*x -3 1.35 g;d -1.61803399 (1-1.61803399)*exp(-1.61803399) T₂ g s
若两切点共用一直线，$f$ 减该直线在两端的导数都为零，且区间内部还会有极值点。这要求 $f′$ 三次取到同一斜率，但 $f′$ 先减后增，至多两次。~If a line touched twice, subtracting it would give stationary endpoints and an interior extremum. This requires three equal slopes, impossible since $f'$ first decreases and then increases.~f''(x)=(x+a+2)e^x,\quad x=-a-2~!-5 1 -.53 1.27 xy x f″;f (x+3)*exp(x) -5 1 p;d -3 0 −3 r s;a -1 .96 a=1 p n
所以判别式须严格大于零。两个端点都只有一个切点。~The discriminant must therefore be strictly positive. Both boundary cases have a single contact.~\Delta=a^2+4a=a(a+4)>0~!-6 2 -6.3 8 xy a Δ;f x*(x+4) -6 2 b;w -5.8 -4 0 -) g - −4;w 0 1.8 0 (- g 0;b -6 -4 g;b 0 2 g
调节 a 看切点方程的抛物线。横轴上的每个交点代表原曲线的一个切点。~Vary a and inspect the contact quadratic. Each zero represents one contact on the original curve.~t^2+at-a=0~!-2.65 4.63 -4.2 6.8 xy t h(t);special live delta22
`);
addBook(tex`
@22.16 o+geo #13 用垂直平分线换掉两条边~Replace two sides by focal distances
椭圆 $C:x^2/a^2+y^2/b^2=1\ (a>b>0)$ 的上顶点为 A，左、右焦点为 $F_1,F_2$，离心率为 $1/2$。过 $F_1$ 作垂直于 $AF_2$ 的弦 DE，弦长 6。求 $\triangle ADE$ 的周长。~An ellipse $x^2/a^2+y^2/b^2=1$ with $a>b>0$ has top vertex A, foci $F_1,F_2$ and eccentricity $1/2$. Chord DE through $F_1$ is perpendicular to $AF_2$ and has length 6. Find the perimeter of ADE.
=L=4a=13
!先看三角形 $AF_1F_2$，它的三边有什么关系？~Compare the three sides of triangle $AF_1F_2$ first.
:-4.45 4.45 -3.8 3.8 e~e 0 0 3.25 13*sqrt(3)/8 b;d 0 13*sqrt(3)/8 A b n;d -13/8 0 F₁ k s;d 13/8 0 F₂ k se;d 2.098076211 2.149519053 D p ne;d -3.098076211 -.850480947 E p sw;l -3.098076211 -.850480947 2.098076211 2.149519053 p
记半焦距为 c。因 $a=2c$，A 到两焦点的距离都为 $2c$，三个点组成等边三角形。~Write c for the focal half-distance. Since $a=2c$, A is $2c$ from each focus, giving an equilateral triangle.~a=2c,\quad b=\sqrt3 c,\qquad AF_1=AF_2=F_1F_2=2c~L g -13/8 0 0 13*sqrt(3)/8 13/8 0 -13/8 0
DE 也是 $AF_2$ 的垂直平分线。把 AD、AE 换成到右焦点的距离，DE 拆成到左焦点的两段。~DE bisects $AF_2$ perpendicularly. Replace AD and AE by distances to the right focus. Split DE at the left focus.~AD=DF_2,\quad AE=EF_2,\quad L=(DF_1+DF_2)+(EF_1+EF_2)=4a~L r 0 13*sqrt(3)/8 2.098076211 2.149519053 13/8 0 -3.098076211 -.850480947 0 13*sqrt(3)/8;d 13/16 13*sqrt(3)/16 H p s
还需由弦长定出尺度。DE 的斜率为 $1/\sqrt3$。把直线代入椭圆，求两根横坐标之差。~Now use the chord length to fix the scale. Substitute the line of slope $1/\sqrt3$ in the ellipse to compare the two x-coordinates.~y=\frac{x+c}{\sqrt3}\Rightarrow13x^2+8cx-32c^2=0,\quad|\Delta x|=\frac{24\sqrt3}{13}c~^U g -3.098076211 -.850480947 2.098076211 -.850480947 2.098076211 2.149519053;a -.5 -.85 Δx g s
把水平差换成实际弦长，即可求 c 和所求周长。~Convert horizontal separation to chord length and solve for c and the perimeter.~6=\sqrt{1+1/3}\,|\Delta x|=\frac{48c}{13}\Rightarrow c=\frac{13}8,\quad L=8c=13~R g 0 13*sqrt(3)/8 2.098076211 2.149519053 -3.098076211 -.850480947;a .38 1.16 DE=6 p se
@22.17 n+i - 前缀和之比与裂项相消~Ratios of partial sums and telescoping
数列首项 $a_1=1$，前 n 项和为 $S_n$，$S_n/a_n$ 构成公差为 $1/3$ 的等差数列。求 $a_n$，并证明 $\sum_{k=1}^n1/a_k<2$。~Let $a_1=1$ and let $S_n$ be the partial sums. The ratios $S_n/a_n$ form an arithmetic sequence of common difference $1/3$. Find $a_n$ and prove $\sum_{k=1}^n1/a_k<2$.
=a_n=\frac{n(n+1)}2,\qquad\sum_{k=1}^n\frac1{a_k}=2-\frac2{n+1}<2
:0 6.8 -.55 3.4 xy n Sₙ/aₙ~d 1 1 1 b n
首个比值为 1。等差关系先给出比值通项，再改写为和与项的关系。~The first ratio is 1. Express the progression, then rewrite it in terms of sums and terms.~\frac{S_n}{a_n}=1+\frac{n-1}3,\quad 3S_n=(n+2)a_n~seq b 1 1 0 1 4/3 5/3 2 7/3 8/3;F (x+2)/3 1 6 p
利用 $S_n-S_{n-1}=a_n$，消去前面共有的部分。~Use $S_n-S_{n-1}=a_n$ to cancel the shared prefix of the sums.~3a_n=(n+2)a_n-(n+1)a_{n-1}\Rightarrow\frac{a_n}{a_{n-1}}=\frac{n+1}{n-1}\ (n\ge2)~!0 6 0 4 n;cells b 1 1 2.7 a₁ a₂ … aₙ₋₁ aₙ:g;cells b 1 1 1.76 a₁ a₂ … aₙ₋₁;cells s 1 1 .78 0 0 0 0 aₙ:g
把相邻项的比从 2 乘到 n，约去公因子。图中前六项为三角数。~Multiply the ratios from 2 to n and cancel. The first six values are triangular numbers.~a_n=a_1\prod_{k=2}^n\frac{k+1}{k-1}=\frac{n(n+1)}2~!0 7 -3 24 xy n aₙ;bars b 1 1 0 1 3 6 10 15 21;d 6 21 21 g n
倒数可拆成相邻两项之差。每一项抵消下一项的一部分，有限项和始终在 2 下方。~Each reciprocal splits into a difference. Consecutive terms cancel, leaving the finite sum strictly below 2.~\frac1{a_k}=\frac2k-\frac2{k+1},\qquad \sum_{k=1}^n\frac1{a_k}=2-\frac2{n+1}<2~!0 9 -.2 2.5 xy n Σ;l 0 2 8.8 2 r;seq g 1 1 0 1 4/3 1.5 1.6 5/3 12/7 1.75 16/9;u 8 16/9 8 2 r;a 7 2 2 r n
@22.18 tri+t+i - 用角的约束化简边长比~Turn an angle constraint into a side ratio
在 $\triangle ABC$ 中，边 $a,b,c$ 分别对角 A、B、C，且 $\frac{\cos A}{1+\sin A}=\frac{\sin2B}{1+\cos2B}$。① 当 $C=2\pi/3$ 时求 B。② 只用原等式，求 $(a^2+b^2)/c^2$ 的最小值。~In triangle ABC, sides $a,b,c$ oppose A, B and C, and $\frac{\cos A}{1+\sin A}=\frac{\sin2B}{1+\cos2B}$. Find B when $C=2\pi/3$. Under just the original identity, minimise $(a^2+b^2)/c^2$.
=B=\frac\pi6,\qquad\min\frac{a^2+b^2}{c^2}=4\sqrt2-5
:-1 5 -1 2.55 q~L b 0 0 4 0 2 2/sqrt(3) 0 0;d 0 0 A k sw;d 4 0 B k se;d 2 2/sqrt(3) C k n
右边为 $\tan B$。若 A 或 B 为钝角，等式两侧异号，直角也不满足。用半角公式把左侧写成正切，两角都在第一象限。~The right side is $\tan B$. An obtuse A or B would give opposite signs, and right angles fail too. Half-angle identities put both arguments in the first quadrant.~\tan(\tfrac\pi4-\tfrac A2)=\tan B\Rightarrow A+2B=\tfrac\pi2~arc 0 0 .82 .82 0 pi/6 g;arc 4 0 .82 .82 5*pi/6 pi g
结合三角形内角和，$C=\pi/2+B$。第一问图中 $C=120^\circ$，故 B 为 $30^\circ$。~Adding the triangle angle sum gives $C=\pi/2+B$. In part one $C=120^\circ$, so B is $30^\circ$.~B=C-\frac\pi2=\frac\pi6~arc 2 2/sqrt(3) .52 .52 7*pi/6 11*pi/6 r;a 2 .41 120° r s;a 3 .07 30° g s
第二问让 B 变化。由正弦定理，分母含 $\sin^2 C=\cos^2 B$。令 $t=\tan^2 B$，由 A 为正得 $0<t<1$。~In part two B varies. The sine rule puts $\sin^2 C=\cos^2 B$ in the denominator. Set $t=\tan^2 B$. Positivity of A gives $0<t<1$.~\frac{a^2+b^2}{c^2}=\frac{\cos^2 2B+\sin^2 B}{\cos^2B}=\frac{(1-t)^2}{1+t}+t~!-.12 1.16 .43 1.26 xy t R;f (1-x)^2/(1+x)+x 0 1 b;o 0 1 - b;o 1 1 - b
将目标式改成两个乘积为常数的正项，再用均值不等式。~Rearrange the expression into two positive terms with fixed product and apply AM–GM.~2(1+t)+\frac4{1+t}-5\ge4\sqrt2-5~l 0 4*sqrt(2)-5 1 4*sqrt(2)-5 g;d sqrt(2)-1 4*sqrt(2)-5 最低点|Minimum g s
等号条件在允许范围内，确实有对应的三角形。~Equality occurs inside the admissible range, so the minimum is attained by a triangle.~1+t=\sqrt2,\quad B=\arctan\sqrt{\sqrt2-1}\in(0,\pi/4)~u sqrt(2)-1 .46 sqrt(2)-1 4*sqrt(2)-5 r;a sqrt(2)-1 .45 √2−1 r e;m (1-x)^2/(1+x)+x .95 sqrt(2)-1 r
@22.20 s+p+app - 从病例对照表计算比值比~Odds ratio in a case-control table
病例组与对照组各随机调查 100 人。卫生习惯不够好、良好的两列人数分别为病例 $(40,60)$，对照 $(10,90)$。① 用临界值 6.635 做 1% 的独立性检验。② 记 A 为习惯不够好，B 为患病，定义 $R=\frac{P(B|A)}{P(\bar B|A)}\div\frac{P(B|\bar A)}{P(\bar B|\bar A)}$。证明它等于 $\frac{P(A|B)}{P(\bar A|B)}\frac{P(\bar A|\bar B)}{P(A|\bar B)}$，再估计 $P(A|B),P(A|\bar B)$ 和 R。~Independent samples of 100 cases and 100 controls give counts of poor and good hygiene of $(40,60)$ and $(10,90)$ respectively. Test independence at 1% with critical value 6.635. Let A mean poor hygiene and B mean disease. Prove the odds ratio $R=\frac{P(B|A)}{P(\bar B|A)}\div\frac{P(B|\bar A)}{P(\bar B|\bar A)}$ equals $\frac{P(A|B)}{P(\bar A|B)}\frac{P(\bar A|\bar B)}{P(A|\bar B)}$. Estimate $P(A|B),P(A|\bar B)$ and R.
=K^2=24>6.635~拒绝独立假设，有统计差异。~Reject independence. There is a statistical difference.
=\widehat P(A|B)=0.4,\quad\widehat P(A|\bar B)=0.1,\quad\widehat R=6
%R 是比值比。病例和对照各抽 100 人，不能用这张表直接推算人群患病率。~R is an odds ratio. Equal sample sizes for cases and controls cannot directly give the population prevalence.
:0 5 0 5 n~cells k 2 1 4 A Ā;cells b 1 1 3 B 40 60;cells p 1 1 2 B̄ 10 90
补齐边际总数。将表中四个数代入题设统计量，结果超过 1% 临界值，拒绝独立性假设。~Complete the margins. The test statistic exceeds the 1% critical value, so reject independence.~K^2=\frac{200(40\cdot90-60\cdot10)^2}{100^2\cdot50\cdot150}=24>6.635~cells g 4 1 4 Σ;cells g 4 1 3 100;cells g 4 1 2 100;cells g 1 1 1 Σ 50 150 200
证明时先回到总体。令四格联合概率按行依次为 $p,q,r,s$。同列的两个条件概率分母相同，先约去。~Return to population probabilities. Denote the four joint probabilities row by row by $p,q,r,s$. Conditioning in a column gives common denominators which cancel.~R=\frac{p/r}{q/s}=\frac{ps}{qr}~!;cells k 2 1 4 A Ā;cells b 1 1 3 B p q;cells p 1 1 2 B̄ r s;r 1.52 1.5 2.48 3.5 g;r 2.52 1.5 3.48 3.5 r
再改成按行作比，正好是待证的条件概率式。~Regroup the same product as ratios within rows to recover the claimed conditional probabilities.~\frac{ps}{qr}=\frac pq\frac sr=\frac{P(A|B)}{P(\bar A|B)}\frac{P(\bar A|\bar B)}{P(A|\bar B)}~!;cells k 2 1 4 A Ā;cells b 1 1 3 B p q;cells p 1 1 2 B̄ r s;r 1.52 2.53 3.48 3.47 g;r 1.52 1.53 3.48 2.47 r
调查是按行抽样的，可用每行中 A 的频率估计对应条件概率。~Sampling was by rows. Use the proportion of A in each row to estimate the two conditional probabilities.~\hat P(A|B)=40/100,\quad\hat P(A|\bar B)=10/100,\quad\hat R=\frac{0.4\cdot0.9}{0.6\cdot0.1}=6~!;t .7 3.3 B k;t .7 2 B̄ k;B 1 3 2.4 3.6 b;B 2.4 3 4.5 3.6 s;B 1 1.7 1.35 2.3 b;B 1.35 1.7 4.5 2.3 s;t 1.7 4 40% b;t 1.17 1.32 10% b;t 3.5 .7 R=6 g
`);
addBook(tex`
@22.21 o+v+t - 对称斜率与双曲线弦~Opposite slopes and a hyperbolic chord
$A(2,1)$ 在双曲线 $C:x^2/a^2-y^2/(a^2-1)=1\ (a>1)$ 上。直线 $\ell$ 截 C 于 P、Q，AP、AQ 的斜率和为 0。① 求 $\ell$ 的斜率。② 若 $\tan\angle PAQ=2\sqrt2$，求三角形 PAQ 的面积。~A point $A(2,1)$ lies on $C:x^2/a^2-y^2/(a^2-1)=1$ with $a>1$. A line $\ell$ meets C at P and Q. The slopes of AP and AQ sum to zero. Find the slope of $\ell$, then the area of PAQ if $\tan\angle PAQ=2\sqrt2$.
=k_\ell=-1,\qquad S_{\triangle PAQ}=\frac{16\sqrt2}9
%平行于渐近线的直线通过 A 后不会再与曲线相交。利用这一点排除一个候选斜率。~A line through A parallel to an asymptote has no second intersection. This eliminates a candidate slope.
:-4.4 4.4 -3.8 3.8 e~d 2 1 A b ne
代入 A，解出唯一的 $a^2$。先画出双曲线和渐近线。~Substitute A to find the unique value of $a^2$. Plot both branches and the asymptotes.~4(a^2-1)-a^2=a^2(a^2-1)\Rightarrow(a^2-2)^2=0,\quad x^2-2y^2=2~p sqrt(2+2*x^2) x -3.5 3.5 b;p -sqrt(2+2*x^2) x -3.5 3.5 b;F x/sqrt(2) -4.3 4.3 s;F -x/sqrt(2) -4.3 4.3 s
交换 P、Q 可令 AP 的斜率 $k>0$。写 $P=A+s(1,k)$，代入并去掉已知交点 $s=0$。若 $1-2k^2=0$，没有第二个交点。~Swap P and Q so AP has positive slope k. Insert $P=A+s(1,k)$ and remove the known root $s=0$. A vanishing $1-2k^2$ would leave no second point.~s[(1-2k^2)s+4-4k]=0\Rightarrow s=\frac{4(k-1)}{1-2k^2}~!-.25 7.2 -5.4 2.35 e;p sqrt(2+2*x^2) x -5.3 2.2 b;d 2 1 A k ne;l 2 1 1.447715 .218951 r;d 1.447715 .218951 P r w;u 1.447715 .218951 1.447715 1 s;u 1.447715 1 2 1 s
将 k 换为 $-k$ 得 $Q=A+t(1,-k)$。用两点的坐标差求弦斜率，与 k 无关。~Replace k by $-k$ to get $Q=A+t(1,-k)$. Coordinate differences give a slope independent of k.~t=\frac{-4(k+1)}{1-2k^2},\quad k_\ell=\frac{k(s+t)}{s-t}=-1~l 2 1 5.218951 -3.552285 p;d 5.218951 -3.552285 Q p se;l 1.447715 .218951 5.218951 -3.552285 g;U g 1.447715 .218951 1.447715 -3.552285 5.218951 -3.552285
第二问给出两直线夹角的正切。平方后有两个候选值，$k^2=1/2$ 正好对应渐近线方向，舍去。~Square the tangent formula for the two lines. Of the two candidates, $k^2=1/2$ is an asymptotic direction and is excluded.~\left|\frac{2k}{1-k^2}\right|=2\sqrt2\Rightarrow(2k^2-1)(k^2-2)=0\Rightarrow k=\sqrt2~F 1+(x-2)/sqrt(2) -.2 3.65 s;F 1-(x-2)/sqrt(2) .35 7.1 s;arc 2 1 .39 .39 -2.186276 -0.955317 r
此时 $st<0$，两射线点积 $st(1-k^2)>0$，符合锐角。用行列式计算三角形面积。~Here $st<0$ and the dot product $st(1-k^2)$ is positive, giving the required acute angle. Use the determinant for area.~S=\tfrac12|s(-kt)-t(ks)|=k|st|=\frac{16\sqrt2}9~R g 2 1 1.447715 .218951 5.218951 -3.552285
改变 k，只保留第一问的约束。观察绿色弦平移时斜率一直为 $-1$。~Vary k while keeping the first constraint. The green chord slides with fixed slope $-1$.~k_{AP}+k_{AQ}=0\Rightarrow k_{PQ}=-1~!-.25 7.2 -5.4 2.35 e;special live slope22
@22.22 x+n - 两个最小值与三个等距交点~Equal minima and three equally spaced intersections
设 $f(x)=e^x-ax,\ g(x)=ax-\ln x$，两者有相同的最小值。① 求 a。② 证明可作水平线 $y=b$，它与两条曲线合计有三个不同交点，且按从左到右的次序，三个横坐标成等差数列。~Suppose $f(x)=e^x-ax$ and $g(x)=ax-\ln x$ share the same minimum value. Find a. Prove there is a horizontal line $y=b$ meeting the two graphs in exactly three distinct points whose x-coordinates form an arithmetic progression in left-to-right order.
=a=1,\quad c\in(0,1),\quad e^c-2c+\ln c=0
=b=e^c-c=c-\ln c,\qquad x_1=\ln c,\quad x_2=c,\quad x_3=e^c
!水平线通常交出四点。要让其中两点重合，可以先找两曲线的公共点。~A level line usually meets the graphs four times. Seek a common point to make two contacts coincide.
:-1.65 3 .38 3.35~f exp(x)-1.4*x -1.6 1.9 b;f 1.4*x-ln(x) .02 3 p;a -1.01 2.8 示例_a=1.4|Example_a=1.4 k n
若 $a\le0$，则 g 严格递减，没有最小值。故 $a>0$。两导数各有一个从负变正的零点，横坐标分别是 $\ln a,1/a$。~If $a\le0$, g decreases everywhere and has no minimum. With $a>0$, each derivative changes from negative to positive once, at $\ln a$ and $1/a$.~\min f=a-a\ln a,\quad\min g=1+\ln a~d ln(1.4) 1.4-1.4*ln(1.4) ln_a b sw;d 1/1.4 1+ln(1.4) 1/a p n
最小值相等给出 $H(a)=\ln a-(a-1)/(a+1)=0$。H 在正轴严格递增，且 $H(1)=0$。~Equal minima give $H(a)=\ln a-(a-1)/(a+1)=0$. H is strictly increasing for positive a and vanishes at 1.~H'(a)=\frac{a^2+1}{a(a+1)^2}>0\Rightarrow a=1~!-.2 3.4 -1.2 .82 xy a H;f ln(x)-(x-1)/(x+1) .12 3.4 b;d 1 0 (1,0) g s
此时两者最小值都为 1。f 在 0 处最低，g 在 1 处最低。区间 $(0,1)$ 内 f 递增、g 递减，靠近 0 时 g 更高，而 $f(1)>g(1)$，必有交点 c。~Both minima equal 1, attained at 0 for f and 1 for g. On $(0,1)$ f rises while g falls from infinity. Since $f(1)>g(1)$, the graphs cross at some c.~0<c<1,\quad b=f(c)=g(c)>1~!-1.23 2.25 .64 1.99;f exp(x)-x -1.22 1.24 b;f x-ln(x) .12 2.24 p;d 0 1 (0,1) b sw;d 1 1 (1,1) p se;d .527447268 1.167153653 (c,b) g n
寻找另两个交点。取对数与取指数恰好能交换两函数的表达式。~Find the two remaining intersections. Logarithm and exponential exchange the function expressions.~f(\ln c)=c-\ln c=b,\quad g(e^c)=e^c-c=b~l -1.17 1.167153653 2.13 1.167153653 g;d -.639706385 1.167153653 ln_c b nw;d 1.694600921 1.167153653 eᶜ p ne
每条曲线先减后增，故最多各有两交点。三点满足 $\ln c<0<c<1<e^c$，只有中点共用。左右两段长度都是 b。~Each graph decreases then increases, so each has at most two hits. Since $\ln c<0<c<1<e^c$, only the middle one is shared. Both gaps equal b.~c-\ln c=e^c-c=b\Rightarrow \ln c+e^c=2c~u -.639706385 1.167153653 -.639706385 .84 s;u .527447268 1.167153653 .527447268 .84 s;u 1.694600921 1.167153653 1.694600921 .84 s;w -.639706385 .527447268 .84 [] b;w .527447268 1.694600921 .84 [] p;a -.056 .84 b b s;a 1.111 .84 b p s
拖动水平线，记 g 的左根为 c，f 的右根为 d。接近公共高度时会吸附，观察四个点如何变成三个。~Move the level. Let c be the left root of g and d the right root of f. The level snaps to the common point as four intersections become three.~c=d\approx0.52745,\quad b\approx1.16715~!-1.4 2.8 .53 1.88;special live level22
`);
