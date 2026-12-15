'use strict';
addBook(tex`
@21.1 set B 数轴上保留共同元素~Common elements on a number line
若 $A=(-2,4)$，$B=\{2,3,4,5\}$，求 $A\cap B$。~Given $A=(-2,4)$ and $B=\{2,3,4,5\}$, find their intersection.
?\{2\};\{2,3\};\{3,4\};\{2,3,4\}
=A\cap B=\{2,3\}
:-3 6 -.4 3.6 n~w -2 4 2.7 () b −2 4;a -2 2.7 A b w
在同一刻度下列出 B 的四个点。A 两端为空心，4 在右端点上，5 在它的右侧。~Plot the four members of B on the same scale. A has open ends. The value 4 is at the right end and 5 lies beyond it.~4\notin A,\quad 5\notin A~a -2 1.6 B p w;d 2 1.6 2 p s;d 3 1.6 3 p s;d 4 1.6 4 p s;d 5 1.6 5 p s;u 4 1.6 4 2.7 r
留下落在开区间里面的两个点。~Keep the two points inside the open interval.~ -2<2<3<4~u 2 2.7 2 .35 g;u 3 2.7 3 .35 g;d 2 .35 2 g s;d 3 .35 3 g s;a -2 .35 A∩B g w
@21.2 z C 先取共轭再相乘~Conjugate before multiplying
取 $z=2-i$，求 $z(\overline z+i)$。~Evaluate $z(\overline z+i)$ for $z=2-i$.
?6-2i;4-2i;6+2i;4+2i
=z(\overline z+i)=6+2i
:-1 7 -2.5 3.4 c~v 0 0 2 -1 b;d 2 -1 z b se
共轭把点映到实轴另一侧，再加 i 就是向上走一个单位。~Conjugation reflects across the real axis. Adding i then moves one unit up.~\bar z=2+i,\quad \bar z+i=2+2i~u 2 -1 2 1 p;d 2 1 z̄ p e;v 2 1 2 2 r;d 2 2 2+2i r n
展开乘法，用 $i^2=-1$。乘积向量的终点给出实部和虚部。~Expand using $i^2=-1$. The endpoint gives the real and imaginary parts.~(2-i)(2+2i)=4+2i-2i^2=6+2i~v 0 0 6 2 g;u 6 2 6 0 g;u 6 2 0 2 g;d 6 2 6+2i g n
@21.4 t+x A 在四段中找完整的上升段~Find an entire increasing interval
在哪个区间上，$7\sin(x-\pi/6)$ 始终递增？~On which interval is $7\sin(x-\pi/6)$ increasing throughout?
?(0,\frac\pi2);(\frac\pi2,\pi);(\pi,\frac{3\pi}2);(\frac{3\pi}2,2\pi)
=(0,\pi/2)
:-1.45 6.87 -9.7 9.7~f 7*sin(x-pi/6) -1.45 6.87 b;u pi/2 -8.15 pi/2 8.15 s;u pi -8.15 pi 8.15 s;u 3*pi/2 -8.15 3*pi/2 8.15 s
把正弦的递增区间向右移 $\pi/6$。正的倍数 7 不影响增减。~Shift the increasing arc of sine to the right by $\pi/6$. The positive factor 7 preserves monotonicity.~-\frac\pi3+2k\pi\le x\le\frac{2\pi}3+2k\pi,\quad k\in\mathbb Z~f 7*sin(x-pi/6) -pi/3 2*pi/3 g 4;f 7*sin(x-pi/6) 5*pi/3 6.87 g 4;d 2*pi/3 7 2π/3 g n;d 5*pi/3 -7 5π/3 g s
比较四段，B 含极大点，C 递减，D 含极小点，只有 A 全在上升段。~B contains a maximum, C falls, and D contains a minimum. Only A is entirely on a rising arc.~(0,\pi/2)\subset[-\pi/3,2\pi/3]~b 0 pi/2 g;w 0 pi/2 -6.8 () g 0 π/2;m 7*sin(x-pi/6) 0 pi/2 r
@21.5 o+i C 两条焦半径之积~Product of focal distances
M 沿椭圆 $x^2/9+y^2/4=1$ 运动，焦点为 $F_1,F_2$。求 $|MF_1|\,|MF_2|$ 的最大值。~For M on $x^2/9+y^2/4=1$ with foci $F_1,F_2$, maximise $|MF_1|\,|MF_2|$.
?13;12;9;6
=\max |MF_1|\,|MF_2|=9
:-3.9 3.9 -2.95 2.95 e~e 0 0 3 2 b;d -sqrt(5) 0 F₁ p s;d sqrt(5) 0 F₂ p s;d 1.5 sqrt(3) M b ne
由椭圆的定义，从 M 连到两个焦点的线段长度之和不变。~By the definition of the ellipse, the two distances have a fixed sum.~u+v=|MF_1|+|MF_2|=2a=6~l -sqrt(5) 0 1.5 sqrt(3) r;l sqrt(5) 0 1.5 sqrt(3) g;a -.37 .865 u r nw;a 1.868 .865 v g ne
和固定时，两数越接近乘积越大。M 在短轴端点时两段等长，确实能达到上界。~For fixed sum the product rises as the lengths get closer. Both minor vertices attain equality.~uv=9-\frac{(u-v)^2}4\le9~!;e 0 0 3 2 b;L g -sqrt(5) 0 0 2 sqrt(5) 0;U g -sqrt(5) 0 0 -2 sqrt(5) 0;d 0 2 M(0,2) g n;d 0 -2 (0,−2) g s;a -1.12 1 3 g nw;a 1.12 1 3 g ne
拖动 M，观察两段长度和乘积。~Move M and compare the distances with their product.~|MF_{1,2}|=3\pm\sqrt5\cos\theta~!;special live foci21
@21.6 t C 用一个平方消去二倍角~Eliminate a double angle with a square
已知 $\tan\theta=-2$，计算 $\dfrac{\sin\theta(1+\sin 2\theta)}{\sin\theta+\cos\theta}$。~Given $\tan\theta=-2$, evaluate $\dfrac{\sin\theta(1+\sin 2\theta)}{\sin\theta+\cos\theta}$.
?-\frac65;-\frac25;\frac25;\frac65
=\frac25
:-1.6 1.6 -1.4 1.4 e~e 0 0 1 1 b;f -2*x -.65 .65 s
斜率为 $-2$ 的直线和单位圆交于相反两点，分别给出余弦、正弦的值。~The line of slope $-2$ cuts the unit circle at opposite points. Their coordinates are cosine and sine.~(\cos\theta,\sin\theta)=\pm(1,-2)/\sqrt5~d 1/sqrt(5) -2/sqrt(5) P g se;d -1/sqrt(5) 2/sqrt(5) −P p nw;U r 0 0 1/sqrt(5) 0 1/sqrt(5) -2/sqrt(5)
用平方和展开，$\tan\theta\ne-1$ 保证可约去分母。~Expand a square. The denominator is nonzero because $\tan\theta\ne-1$.~1+\sin 2\theta=(\sin\theta+\cos\theta)^2~v 0 0 1/sqrt(5) -2/sqrt(5) g;v 0 0 -1/sqrt(5) 2/sqrt(5) p
两坐标一同变号，乘积不变。把两项用有向长度表示。~Reversing both coordinates preserves the product. Compare the directed lengths.~\sin\theta(\sin\theta+\cos\theta)=\frac{(-2)(-2+1)}5=\frac25~!-1.3 1.3 -.4 3 n;v 0 2.2 -2/sqrt(5) 2.2 b;v -2/sqrt(5) 2.2 -1/sqrt(5) 2.2 r;v 0 1.3 -1/sqrt(5) 1.3 g;v 0 .4 1/sqrt(5) .4 p;a 0 2.2 sin_θ_+_cos_θ b e;a 0 1.3 −1/√5 g e;a 0 .4 1/√5 p w
@21.7 x D 过一点能作几条指数曲线的切线~How many exponential tangents pass through P?
若 $P(a,b)$ 能引出 $y=e^x$ 的两条不同切线，必有哪一个条件？~Two distinct tangents to $y=e^x$ pass through $P(a,b)$. Which condition must hold?
?e^b<a;e^a<b;0<a<e^b;0<b<e^a
=0<b<e^a
!把未知切点横坐标 t 作为变量，看有几个 t 满足切线过 P。~Use the contact coordinate t as the variable and count the solutions of the incidence condition.
:-4 1.5 -1 3.5~f exp(x) -4 1.5 b;d 0 .6 P p se
以切点横坐标 t 写出切线，令 $x=a$。图中示范 $a=0$。~Write the tangent at t and substitute $x=a$. The illustration uses $a=0$.~y=e^t(1+x-t),\qquad b=e^t(1+a-t)=g(t)~f (1+x+1.376421342)/exp(1.376421342) -4 1.5 r;d -1.376421342 exp(-1.376421342) T₁ r n
换到 t 轴。$g$ 在 a 左侧递增、右侧递减，峰值为 $e^a$，左端趋近 0 且不取到，右支过零。~Switch to t. The curve rises to $e^a$ at a and then falls. Its left tail approaches zero from above. Its right branch crosses zero.~g'(t)=e^t(a-t),\qquad g(a+1)=0~!-5 1.6 -.5 1.45 xy t g(t);f exp(x)*(1-x) -5 0 b;f exp(x)*(1-x) 0 1.5 p;d 0 1 eᵃ g n;d 1 0 a+1 p s
水平线必须同时截到左右两支。达到峰值时两个切点重合，非正时只能截到右支。~The horizontal line must cross both branches. At the peak the contacts merge. Nonpositive levels can meet only the right branch.~0<b<e^a~l -5 .6 1.55 .6 r;d -1.376421342 .6 t₁ r nw;d .70291654 .6 t₂ r ne
回到原曲线。拖动外点高度，比较穿过 0、1 时切线条数的变化。~Return to the exponential curve. Vary the height of P through 0 and 1 to count the tangents.~a=0\Rightarrow 0<b<1~!-4 1.6 -1.2 3.6;special live tangent21
`);
addBook(tex`
@21.8 p B 在 36 个格子里判断独立性~Independence on a grid of 36 outcomes
从编号 1 到 6 的六个球中等可能、有放回地抽两次。甲为首次得 1，乙为第二次得 2，丙为和为 8，丁为和为 7。哪一对事件独立？图中横、纵轴为两次结果，格内为和。~Draw twice with replacement from balls 1–6 with equal chances. E is first draw 1, F is second draw 2, G is sum 8 and H is sum 7. Which pair is independent? The axes are the two draws and each cell gives the sum.
?甲和丙~E and G;甲和丁~E and H;乙和丙~F and G;丙和丁~G and H
=P(X_1=1,\ X_1+X_2=7)=\frac1{36}=\frac16\cdot\frac16~首次为 1 与和为 7 独立。~The first draw being 1 and the sum being 7 are independent.
:0 7 0 7 e 首次|First 第二次|Second~special grid21 none
独立要求交集概率等于概率乘积。甲是第一列，丙是和为 8 的斜线，均可能发生却没有重叠。~Independence requires the intersection probability to equal the product. The first column E and the sum-8 diagonal G have positive probabilities but no overlap.~0\ne(6/36)(5/36)~!;special grid21 0
把斜线改成和为 7。共六格，其中恰有一格在第一列。~Switch to the sum-7 diagonal H. It has six cells, exactly one in the first column.~\frac1{36}=\frac6{36}\cdot\frac6{36}~!;special grid21 1
乙与丙在 $(6,2)$ 相交，但丙只有五格，乘积对不上。~F and G meet at $(6,2)$, but G contains only five cells, so the product differs.~\frac1{36}\ne\frac6{36}\cdot\frac5{36}~!;special grid21 2
两条和的斜线互斥，且各自都可能发生，因而不独立。~The diagonals G and H are disjoint and each has positive probability, ruling out independence.~0\ne\frac5{36}\cdot\frac6{36}~!;special grid21 3
@21.9 s CD 数据平移后哪些量不变~Which statistics survive translation?
样本中的每个 $x_i$ 都加上同一个非零常数 c，得到 $y_i=x_i+c$。哪些统计量一定保持原值？~Every observation changes from $x_i$ to $y_i=x_i+c$ for the same nonzero c. Which statistics must stay unchanged?
?平均数~Mean;中位数~Median;标准差~Standard deviation;极差~Range
=s_y=s_x,\quad R_y=R_x
:0 12 -.35 4.6 n~l .5 1 11.5 1 s;D b 1 1 2 1 4 1 5 1 8 1;a 1 1 x b s
把五个数 1、2、4、5、8 同时加 2。所有次序和间距不变，中心跟着移动，故 A、B 不成立。~Add 2 to 1, 2, 4, 5 and 8. Ranks and gaps stay fixed while the centre shifts. A and B fail.~\bar y=\bar x+c,\qquad M_y=M_x+c~l .5 3.3 11.5 3.3 s;D p 3 3.3 4 3.3 6 3.3 7 3.3 10 3.3;v 1 1 3 3.3 s;v 4 1 6 3.3 r;v 8 1 10 3.3 s;a 4 1 4 r s;a 6 3.3 6 r n
观察每个数与均值的差。平移量相消，所有离差的平方也不变，C 正确。~Subtract the mean. The shift cancels in every deviation, preserving the sum of squares and hence C.~y_i-\bar y=x_i-\bar x~w 4 8 1.43 [] g;w 6 10 3.73 [] g;t 6 1.86 4 g;t 8 4.14 4 g
最大和最小值同时增加 c，跨度保持原值，D 正确。~The maximum and minimum both shift by c, leaving their span unchanged. D also holds.~R_y=(x_{\max}+c)-(x_{\min}+c)=R_x~!;w 1 8 1 [] b 1 8;w 3 10 3 [] g 3 10;t 4.5 .55 7 b;t 6.5 2.55 7 g
@21.10 v+t AC 单位圆上的方向角和点积~Angles and dot products on the unit circle
以 O 为原点，$A=(1,0)$，$P_1=(\cos\alpha,\sin\alpha)$，$P_2=(\cos\beta,-\sin\beta)$，$P_3=(\cos(\alpha+\beta),\sin(\alpha+\beta))$。对任意角，哪些等式恒成立？~Let O be the origin and $A=(1,0)$, $P_1=(\cos\alpha,\sin\alpha)$, $P_2=(\cos\beta,-\sin\beta)$, $P_3=(\cos(\alpha+\beta),\sin(\alpha+\beta))$. Which equations hold for all angles?
?|OP_1|=|OP_2|;|AP_1|=|AP_2|;\vec{OA}\cdot\vec{OP_3}=\vec{OP_1}\cdot\vec{OP_2};\vec{OA}\cdot\vec{OP_1}=\vec{OP_2}\cdot\vec{OP_3}
=|OP_1|=|OP_2|=1,\quad\vec{OA}\cdot\vec{OP_3}=\vec{OP_1}\cdot\vec{OP_2}
:-1.55 1.55 -1.45 1.45 e~e 0 0 1 1 s;d 0 0 O k sw;d 1 0 A k e;d sqrt(3)/2 .5 P₁ b ne;d .5 -sqrt(3)/2 P₂ p se;d 0 1 P₃ g n
三点在单位圆上。注意 $P_2$ 的方向角是 $-\beta$。半径等长，A 成立。~All points are on the unit circle. The angle of $P_2$ is $-\beta$. The radii match, proving A.~|OP_j|^2=\cos^2\theta_j+\sin^2\theta_j=1~v 0 0 sqrt(3)/2 .5 b;v 0 0 .5 -sqrt(3)/2 p;v 0 0 0 1 g
图中取 $\alpha=\pi/6,\ \beta=\pi/3$。从 A 连出的两条弦长不同，B 不恒成立。~The drawing uses $\alpha=\pi/6,\ \beta=\pi/3$. The two chords from A differ, disproving B.~AP_1^2=2-\sqrt3,\quad AP_2^2=1~l 1 0 sqrt(3)/2 .5 r;l 1 0 .5 -sqrt(3)/2 r
单位向量点积等于方向角之差的余弦。C 两边对应同一个角差。~A dot product of unit vectors is the cosine of the angle difference. Both sides in C use the same difference.~\cos(\alpha+\beta)=\cos(\alpha-(-\beta))~^v 0 0 1 0 k;v 0 0 sqrt(3)/2 .5 b;v 0 0 .5 -sqrt(3)/2 p;v 0 0 0 1 g;arc 0 0 .69 .69 0 pi/2 g;arc 0 0 .43 .43 -pi/3 pi/6 r
D 右边的角差是 $\alpha+2\beta$。图中的两个余弦一正一负。~The right side in D uses $\alpha+2\beta$. Here one cosine is positive and the other negative.~\cos(\pi/6)\ne\cos(5\pi/6)~^L b 1 0 0 0 sqrt(3)/2 .5;arc 0 0 .67 .67 0 pi/6 b;L r .5 -sqrt(3)/2 0 0 0 1;arc 0 0 .36 .36 -pi/3 pi/2 r
@21.11 c+geo ACD 圆上距离与视角的两个极端~Extreme distances and viewing angles on a circle
P 在 $(x-5)^2+(y-5)^2=16$ 上，$A(4,0),B(0,2)$。设 d 是 P 到直线 AB 的距离，判断正确说法。~Let P move on $(x-5)^2+(y-5)^2=16$ with $A(4,0),B(0,2)$. Write d for its distance to line AB. Select all true statements.
?d<10;d>2;当 $\angle PBA$ 最小时 $PB=3\sqrt2$~At minimum $\angle PBA$, $PB=3\sqrt2$;当 $\angle PBA$ 最大时 $PB=3\sqrt2$~At maximum $\angle PBA$, $PB=3\sqrt2$
=\frac{11}{\sqrt5}-4\le d\le\frac{11}{\sqrt5}+4,\quad PB_{\rm tangent}=3\sqrt2
:-1.4 10.5 -1.8 10.5 e~e 5 5 4 4 b;d 5 5 C b ne;d 4 0 A k se;d 0 2 B k nw;f 2-x/2 -1.2 7.4 k
从圆心 C 向 AB 作垂线。圆心到直线的距离大于半径，圆在直线一侧。~Drop the perpendicular from centre C to AB. The distance exceeds the radius, so the circle stays on one side.~AB:x+2y-4=0,\qquad CH=\frac{11}{\sqrt5}>4~l 5 5 2.8 .6 p;d 2.8 .6 H p sw
沿法线向两侧各走一个半径，得到 d 的端点。A 对，B 错。~Move a radius each way along the normal for the two endpoints. A holds and B fails.~d_{\min}\approx0.919,\qquad d_{\max}\approx8.919~l 2.8 .6 5+4/sqrt(5) 5+8/sqrt(5) g;d 5-4/sqrt(5) 5-8/sqrt(5) P₁ r e;d 5+4/sqrt(5) 5+8/sqrt(5) P₂ g ne
从 B 向圆看，射线 BA 在圆外。刚接触圆和最后离开圆的两条射线都是切线，对应角的两个极值。~From B, ray BA misses the circle. The first and last rays meeting it are tangents, giving both angular extremes.~BP_{\pm}\perp CP_{\pm}~^L r 0 2 4.14446142 1.0925643 5 5;L g 0 2 1.14965623 6.08390629 5 5;d 4.14446142 1.0925643 P₋ r se;d 1.14965623 6.08390629 P₊ g nw;arc 0 2 1.69 1.69 -.46364761 -.21554991 r;arc 0 2 1 1 -.46364761 1.29638891 g
连接 BC，两段切线等长，由勾股定理同时验证 C、D。~Join BC. Equal tangent lengths and Pythagoras verify both C and D.~BP_{\pm}=\sqrt{5^2+3^2-4^2}=3\sqrt2~u 0 2 5 5 p;a 2.5 3.5 √34 p nw;a 2.072 1.546 3√2 r n;a .575 4.042 3√2 g w
@21.13 x #1 奇因子怎样得到偶函数~When an odd factor yields an even product
函数 $f(x)=x^3(a\,2^x-2^{-x})$ 为偶函数。求 a。~What value of a makes $f(x)=x^3(a\,2^x-2^{-x})$ even?
=a=1
:-1.7 1.7 -2 15~f x^3*(2*2^x-2^(-x)) -1.7 1.7 s;a .52 12 示例_a=2|Example_a=2 s ne
偶函数在 $\pm1$ 两点必须等高。先从这个必要条件找出唯一候选值。~An even function has equal values at $\pm1$. Find the only possible parameter from this condition.~f(1)=2a-\tfrac12=f(-1)=2-\tfrac a2\Rightarrow a=1~d -1 1 f(−1) p nw;d 1 3.5 f(1) r ne;u -1 1 1 1 p
代回验证。两个奇函数相乘关于纵轴对称，所有 x 都符合。~Verify the candidate. The product of two odd functions is symmetric about the vertical axis for every x.~(-x)^3(2^{-x}-2^x)=x^3(2^x-2^{-x})~!;f x^3*(2^x-2^(-x)) -1.7 1.7 g;d 1 1.5 1.5 g se;d -1 1.5 1.5 g sw;u -1 1.5 1 1.5 g
@21.14 o+geo - 抛物线的焦点弦与直角~A focal chord and a right angle
抛物线 $y^2=2px\ (p>0)$ 上的 P 与焦点 F 满足 $PF\perp x$ 轴。Q 在横轴上，$PQ\perp OP$，$|FQ|=6$。O 为原点，求准线。~P lies on $y^2=2px$ with $p>0$ and PF is vertical through focus F. Q is on the x-axis with $PQ\perp OP$ and $|FQ|=6$. O is the origin. Find the directrix.
=x=-\frac32
:-2.6 8.6 -4.45 4.45 e~p x^2/6 x -4.4 4.4 b;d 0 0 O k sw;d 1.5 0 F p s;d 1.5 3 P b n;d 7.5 0 Q k se
把焦点横坐标代入抛物线。上下两点对称，取上方即可。~Substitute the focus coordinate. Reflection lets us choose the upper point.~F=(p/2,0),\quad P=(p/2,p),\quad PF=p~l 1.5 0 1.5 3 p;a 1.5 1.5 p p e;d 1.5 -3 P′ s se
连接 OP 与 PQ。PF 是直角三角形斜边上的高，两侧小三角形相似。~Draw OP and PQ. PF is the altitude to the hypotenuse. The two smaller triangles are similar.~PF^2=OF\cdot FQ\Rightarrow p^2=\frac p2\cdot6~L g 0 0 1.5 3 7.5 0;w 1.5 7.5 0 -- r;a 4.5 0 6 r s;L g 1.3211 2.6422 1.6789 2.4633 1.8578 2.8211
因为 p 为正，解得 3。准线到顶点的距离等于 OF，位于顶点左侧。~The positive solution is 3. The directrix is as far left of the vertex as F is to its right.~p=3,\quad x=-p/2=-3/2~l -1.5 -4.25 -1.5 4.25 r;d -1.5 0 −3/2 r sw;u -1.5 3 1.5 3 g
@21.15 x+i #1 绝对值折点与光滑极小点~A corner and a smooth minimum
求 $f(x)=|2x-1|-2\ln x$ 的最小值。~Find the minimum of $f(x)=|2x-1|-2\ln x$.
=f(1)=1
:-.35 3.65 -.5 5.2~f abs(2*x-1)-2*ln(x) .02 3.65 b
定义域是 $x>0$。折点在 $1/2$，它左侧两项都递减。~The domain is $x>0$. Both terms decrease to the left of the corner at $1/2$.~0<x<\tfrac12:\quad f'(x)=-2-\frac2x<0~u .5 0 .5 4.85 p;d .5 2*ln(2) 2ln2 p nw;f 1-2*x-2*ln(x) .08 .5 p 4
折点右侧继续下降，直到导数变为零，然后才上升。~Past the corner the curve keeps falling until the derivative vanishes, then rises.~x>\tfrac12:\quad f'(x)=2-\frac2x,\quad f'(1)=0~f 2*x-1-2*ln(x) .5 1 p 4;f 2*x-1-2*ln(x) 1 3.65 g 4
在最低点作水平切线。注意折点并非最小值点。~Draw the horizontal tangent at the lowest point. The corner is higher.~\min f=|2-1|-2\ln1=1~l 0 1 3.65 1 r;d 1 1 (1,1) r s
`);
addBook(tex`
@21.16 n+geo+app - 折纸后的规格与总面积~Folding paper and summing areas
把 $20\times12$ 的长方形纸沿对称轴反复对折，长度单位为 dm。每次可任选一边减半。第 k 次后所有不同规格各取一张，总面积记为 $S_k$，如 $S_1=240,\ S_2=180$。问折 4 次有几种规格，并求 $\sum_{k=1}^nS_k$。~Repeatedly fold a $20\times12$ dm rectangle in half along either symmetry axis. Let $S_k$ sum the areas of one copy of every distinct size after k folds, so $S_1=240$ and $S_2=180$. Count the sizes after four folds and find $\sum_{k=1}^n S_k$.
=5,\qquad\sum_{k=1}^n S_k=240\left(3-\frac{n+3}{2^n}\right)\mathrm{dm}^2
:0 9 -.3 4.9 n~special fold21 1
顺序不影响最终尺寸。例如先横后纵与先纵后横都得到 $10\times6$，两折只有三种。~Order does not affect size. One fold each way gives $10\times6$ in either order, so two folds give three sizes.~i=0,1,2:\quad (20/2^i,\ 12/2^{2-i})~!;special fold21 2
折四次，第一条边减半的次数 i 可取 0 到 4。两种边长的比含因子 5 与 3，互换方向也不会重复。~After four folds the first side can halve 0 to 4 times. The factors 5 and 3 prevent duplication even after a rotation.~i\in\{0,1,2,3,4\}\Rightarrow 5~!;special fold21 4
折 k 次共有 $k+1$ 种，每张的面积为初始面积的 $2^{-k}$。图示前六次的面积和。~After k folds there are $k+1$ sizes, each with $2^{-k}$ of the original area. The bars show the first six sums.~S_k=240\,(k+1)/2^k~!0 7 -30 278 xy k Sₖ;bars b 1 1 0 240 180 120 75:g 45 26.25;d 4 75 75 g n
把每项写成相邻两数之差，中间各项抵消，只剩首尾。~Write each term as a difference of neighbours. Cancellation leaves only the two ends.~\frac{S_k}{240}=\frac{k+2}{2^{k-1}}-\frac{k+3}{2^k}\Rightarrow \frac{\sum S_k}{240}=3-\frac{n+3}{2^n}~!0 6 0 4 n;cells b 1 1 3 3:g 4/2 5/4 …;cells p 1 1 2 - −4/2 −5/4 … −(n+3)/2ⁿ:r;cells s 1 1 .92 3:g 0 0 … −(n+3)/2ⁿ:r
@21.17 n - 两种步长交替的数列~A sequence with alternating increments
$a_1=1$。奇数 n 时 $a_{n+1}=a_n+1$，偶数 n 时 $a_{n+1}=a_n+2$。令 $b_n=a_{2n}$。写出 $b_1,b_2$ 并求通项，再求原数列前 20 项的和。~Start with $a_1=1$. To move from term n to the next, add 1 for odd n and 2 for even n. For $b_n=a_{2n}$ find $b_1,b_2$ and the general term. Sum the first 20 terms of the original sequence.
=b_1=2,\quad b_2=5,\quad b_n=3n-1,\quad S_{20}=300
:0 9 0 5 n~cells b 1 1 3.68 1 2 4 5 7 8 10 11
相邻两步总共增加 3。只看偶数下标，得到等差数列。~Two successive increments total 3. Even indices alone give an arithmetic progression.~b_1=2,\quad b_2=5,\quad b_{n+1}-b_n=2+1=3~cells g 1 1 2.44 - 2 - 5 - 8 - 11;v 2.46 2.44 3.53 2.44 g;v 4.46 2.44 5.53 2.44 g
从每个偶数项退回一步，得到对应的奇数项。~Step back one place from each even term to get the odd term.~a_{2n}=2+3(n-1)=3n-1,\quad a_{2n-1}=3n-2~cells r 1 1 1.26 1 - 4 - 7 - 10;u 1 1.62 2 2.08 s;u 3 1.62 4 2.08 s;u 5 1.62 6 2.08 s;u 7 1.62 8 2.08 s
每两项捆成一组，和为 $6n-3$。10 组的首尾分别为 3 和 57。~Pair neighbouring terms. The ten pair sums $6n-3$ start at 3 and end at 57.~S_{20}=\sum_{n=1}^{10}(6n-3)=10(3+57)/2=300~!0 11 -5 69 xy n Σ;bars g 1 1 0 3:r 9 15 21 27 33 39 45 51 57:r;d 1 3 3 r n;d 10 57 57 r n;l 0 30 10.75 30 p;a 5 30 平均_30|Mean_30 p n
@21.18 p+app - 知识竞赛先答哪一类~Which quiz category should come first?
两类题 A、B 答对各得 20、80 分，答错得 0 分。先随机答所选类别一题，答错即停，答对再随机答另一类一题后结束。各次答对概率分别为 0.8、0.6，与先后无关。① 先 A 时求总分 X 的分布列。② 怎样选能让期望总分最高？~A correct answer to A or B earns 20 or 80 respectively, a wrong one zero. Try a random question in the chosen category. Only a correct first answer unlocks one random question from the other category. Success rates are 0.8 for A and 0.6 for B regardless of order. Find the score distribution for A first, then maximise expected score.
=\begin{array}{c|ccc}X&0&20&100\\ \hline P&0.20&0.32&0.48\end{array}
=E_B=57.6>54.4=E_A~先答 B 类。~Choose B first.
:0 7.5 -.4 5.6 n~d .7 2.5 A b w
从 A 出发，首题错得 0，答对才有第二次机会。~Start with A. A first miss earns zero. Only a hit leads to B.~P(X=0)=0.2,\quad P(A_1)=0.8~l .7 2.5 3.2 1 r;l .7 2.5 3.2 3.8 b;d 3.2 1 0 r e;d 3.2 3.8 B b n;a 1.8 1.84 0.2 r sw;a 1.95 3.15 0.8 b nw
沿两条分支相乘。只对 A 与全对的得分分别为 20、100。~Multiply along each branch. Only A correct gives 20. Two correct answers give 100.~P(X=20)=0.8(0.4)=0.32,\quad P(X=100)=0.8(0.6)=0.48~l 3.2 3.8 5.55 2.63 p;l 3.2 3.8 5.55 4.9 g;d 5.55 2.63 20_·_0.32 p e;d 5.55 4.9 100_·_0.48 g e;a 4.4 3.2 0.4 p sw;a 4.4 4.36 0.6 g nw
用概率给得分加权。蓝色柱的高度依次表示三种结果的概率。~Weight each score by its probability. Blue bars show the three outcome probabilities.~E_A=20(0.32)+100(0.48)=54.4~!0 6.8 -.15 .65 n;bars b 1 1.5 0 .2 .32 0 .48;cells k 1 1.5 -.082 0 20 80 100;a 1 .2 0.2 b n;a 2.5 .32 0.32 b n;a 5.5 .48 0.48 b n
先 B 时，得 0、80、100 的概率为 $0.4,0.6\times0.2,0.6\times0.8$。全对的概率不变，只对首题贡献的期望分更高。~With B first the probabilities of 0, 80 and 100 are $0.4,0.6\times0.2,0.6\times0.8$. Full success is equally likely. The contribution from a first-only success rises.~E_B=80(0.12)+100(0.48)=57.6>54.4~!;bars b .8 1.5 0 .2 .32 0 .48;bars g 1.37 1.5 0 .4 0 .12 .48;cells k 1.1 1.5 -.082 0 20 80 100;t 1.5 .565 A_54.4 b;t 3.5 .565 B_57.6 g;a 4.37 .12 .12 g n;a 1.37 .4 .40 g n
@21.19 tri+v - 中线以外的劈边线~A cevian and two equal lengths
在 $\triangle ABC$ 中，$a,b,c$ 分别对角 A、B、C。已知 $b^2=ac$，D 在边 AC 上且 $BD\sin B=a\sin C$。① 证明 $BD=b$。② 若 $AD=2DC$，求 $\cos B$。~In ABC, sides $a,b,c$ oppose A, B and C. Suppose $b^2=ac$. Point D is on AC and $BD\sin B=a\sin C$. Prove $BD=b$. If $AD=2DC$, find $\cos B$.
=BD=b,\quad \cos B=\frac7{12}
:-.8 3.8 -.92 3.36 q~L b 0 0 .25 sqrt(95)/4 3 0 0 0;d 0 0 A k sw;d .25 sqrt(95)/4 B k n;d 3 0 C k se;d 2 0 D p s;l .25 sqrt(95)/4 2 0 p;a .125 1.218 c b w;a 1.625 1.218 a b ne
由正弦定理把角的比化成边的比，便能利用 $ac=b^2$。~Convert the ratio of sines to a ratio of sides. This lets us use $ac=b^2$.~BD=a\frac{\sin C}{\sin B}=\frac{ac}{b}=b~l 0 0 3 0 g;l .25 sqrt(95)/4 2 0 g;a 1.125 1.218 b g w;a 1 0 b g s
相似缩放令 $AC=3$，则 $AD=2,DC=1,BD=3$。以 A 为原点设 $B=(u,v)$。~Scale to $AC=3$, giving $AD=2,DC=1,BD=3$. Take A as origin and write $B=(u,v)$.~(u-2)^2+v^2=9,\quad ac=9~^u .25 sqrt(95)/4 .25 0 r;d .25 0 u r s;a 1 0 2 g s;a 2.5 0 1 g s;arc 2 0 3 3 1.145 2.61 g
用距离公式消去 $v^2$，再消去 u。图中 BD 长度固定。~Eliminate $v^2$ using the distances, then eliminate u. BD stays fixed.~c^2=5+4u,\quad a^2=14-2u\Rightarrow c^2+2a^2=33~l 0 0 .25 sqrt(95)/4 r;l 3 0 .25 sqrt(95)/4 p
令 $s=a^2$。代入 $c^2=81/s$。若 $s=3$，则 $c=3\sqrt3>a+b$，图中三段不能组成三角形。~Set $s=a^2$, so $c^2=81/s$. If $s=3$ then $c=3\sqrt3>a+b$. The lengths cannot close a triangle.~2s^2-33s+81=(s-3)(2s-27)=0~!-.6 6 -.3 3 n;w 0 sqrt(3) 1.85 [] b - a;w sqrt(3) 3+sqrt(3) 1.85 [] g - a+b;w 0 3*sqrt(3) .6 [] r - c;u 3+sqrt(3) .35 3+sqrt(3) 2.32 s
取另一根，回到合法的三角形，用余弦定理求角 B。~Take the other root. Return to the valid triangle and apply the cosine rule at B.~a^2=\frac{27}2,\quad c^2=6,\quad\cos B=\frac{a^2+c^2-9}{18}=\frac7{12}~!-.8 3.8 -.92 3.36 q;R b 0 0 .25 sqrt(95)/4 3 0;d 0 0 A k sw;d .25 sqrt(95)/4 B k n;d 3 0 C k se;d 2 0 D p s;l .25 sqrt(95)/4 2 0 p;arc .25 sqrt(95)/4 .64 .64 -1.673036 -.725 r
`);
addBook(tex`
@21.21 o - 双曲线同支两弦的斜率和~Secants of one hyperbola branch
$F_1=(-\sqrt{17},0),\ F_2=(\sqrt{17},0)$，M 满足 $|MF_1|-|MF_2|=2$。① 求轨迹 C。② T 在直线 $x=1/2$ 上，从 T 引两条不同直线，分别与 C 交于 A、B 和 P、Q。若 $TA\cdot TB=TP\cdot TQ$，求两直线斜率之和。~Let $F_1=(-\sqrt{17},0), F_2=(\sqrt{17},0)$. Find the locus C where $|MF_1|-|MF_2|=2$. Through T on $x=1/2$ two distinct lines cut C at A, B and at P, Q. Given $TA\cdot TB=TP\cdot TQ$, find the sum of their slopes.
=C:x^2-\frac{y^2}{16}=1,\quad x\ge1
=k_{AB}+k_{PQ}=0
%两条焦半径的差有符号。只取右支，才知道两个交点在 T 的同一侧。~The difference is signed. The right branch puts both intersections on the same side of T.
:-5.2 5.2 -4.6 4.6 e~d -sqrt(17) 0 F₁ k s;d sqrt(17) 0 F₂ k s;d 1.25 3 M b ne;L p -sqrt(17) 0 1.25 3 sqrt(17) 0
差为正，M 更靠近右焦点。半实轴 1，半虚轴由 $c^2-a^2$ 得到。~The positive difference places M closer to the right focus. Use $c^2-a^2$ for the squared conjugate radius.~2a=2,\quad b^2=17-1=16,\quad x^2-y^2/16=1,\ x\ge1~p sqrt(1+x^2/16) x -4.5 4.5 b;u .5 -4.5 .5 4.5 s;d 1 0 (1,0) b se
竖直线 $x=1/2$ 不交 C。设 $T=(1/2,m)$，用水平增量 s 表示割线上一点。两交点都满足 $s>0$。图示取 $m=0$，纵向压缩展示。~The vertical line misses C. Put $T=(1/2,m)$ and use horizontal displacement s. Both intersections have $s>0$. For clarity the illustration uses $m=0$ and a compressed vertical scale.~x=\tfrac12+s,\quad y=m+ks~!-.2 4.5 -15.9 15.9;p sqrt(1+x^2/16) x -15.9 15.9 b;u .5 -15.9 .5 15.9 s;d .5 0 T k w;f 4.58*(x-.5) .5 3.92 r;d 1.691707 5.458018 A r w;d 2.523469 9.267486 B r e
代入曲线后，常数项为负。两根同正，故二次项系数必为负，$k^2>16$。~Substitute into C. A negative constant with two positive roots forces a negative leading coefficient, so $k^2>16$.~(16-k^2)s^2+(16-2km)s-(12+m^2)=0~u 1.691707 5.458018 1.691707 0 p;u 2.523469 9.267486 2.523469 0 p;d 1.691707 0 s₁ p s;d 2.523469 0 s₂ p s
每段距离是水平增量乘 $\sqrt{1+k^2}$。两次相乘，用韦达定理消去两个根。~Each distance equals the horizontal displacement times $\sqrt{1+k^2}$. Use Vieta's formula to eliminate both roots.~TA\cdot TB=(1+k^2)s_1s_2=(12+m^2)\frac{1+k^2}{k^2-16}~L r .5 0 1.691707 0 1.691707 5.458018;l .5 0 2.523469 9.267486 r 4
对另一条弦作同样计算。公共因子消去，剩下的比值是 $1+17/(k^2-16)$，故两斜率平方相等。两直线不同，斜率只能互为相反数。~Repeat for the other secant. Cancel the common factor. Equality of $1+17/(k^2-16)$ forces equal squared slopes. Distinct lines through T must then have opposite slopes.~k_1^2=k_2^2,\ k_1\ne k_2\Rightarrow k_1+k_2=0~f -4.58*(x-.5) .5 3.92 g;d 1.691707 -5.458018 P g w;d 2.523469 -9.267486 Q g e
选择 $T=(1/2,0)$ 验证结论。转动两条割线，四个交点会同时移动。~Check the result with $T=(1/2,0)$. Rotate the two secants and watch all four intersections move.~m=0,\quad k_1=-k_2~!-.2 4.5 -16 16;special live chords21
@21.22 x+i - 等高两点的横坐标之和~The sum of two level-set coordinates
对 $f(x)=x(1-\ln x)$，① 讨论单调性。② 已知不同的正数 a、b 满足 $b\ln a-a\ln b=a-b$。证明 $2<1/a+1/b<e$。~For $f(x)=x(1-\ln x)$, find the intervals of monotonicity. If distinct positive a and b satisfy $b\ln a-a\ln b=a-b$, prove $2<1/a+1/b<e$.
=f'(x)=-\ln x~在 $(0,1)$ 递增，在 $(1,+\infty)$ 递减。~Increasing on $(0,1)$ and decreasing on $(1,+\infty)$.
=2<\frac1a+\frac1b<e
!将题设除以 ab，把两个倒数放到同一条曲线上。~Divide by ab to place both reciprocals on the same curve.
:-.25 3.15 -.58 1.4~f x*(1-ln(x)) .001 3.1 b;o 0 0 - b
定义域 $x>0$，导数在 1 左正右负。峰顶为 $(1,1)$，正零点为 e。~On $x>0$, the derivative changes from positive to negative at 1. The peak is $(1,1)$ and the positive zero is e.~f'=-\ln x,\qquad f(1)=1,\quad f(e)=0~f x*(1-ln(x)) .001 1 g 4;f x*(1-ln(x)) 1 3.1 p 4;d 1 1 (1,1) b n;d e 0 e p s
条件除以 ab 后移项，令 $u=1/a,\ v=1/b$，交换 a、b 可设 $u<v$。等高点必分居峰顶两侧，且左交点函数值为正。~Divide by ab and rearrange. Put $u=1/a,v=1/b$ and swap a and b if necessary so $u<v$. The points straddle the peak. The left height is positive.~\frac{1+\ln a}a=\frac{1+\ln b}b\Rightarrow f(u)=f(v),\quad 0<u<1<v<e~l .32 .684619 1.893531 .684619 k;d .32 .684619 u g nw;d 1.893531 .684619 v p ne;u .32 0 .32 .684619 g;u 1.893531 0 1.893531 .684619 p
要证 $v>2-u$，先将 u 关于 1 反射。比较两侧高度差 $H(t)=f(2-t)-f(t)$。在 $(0,1)$ 有 $t(2-t)<1$，所以 H 递减到零。~To prove $v>2-u$, reflect u in 1. Compare heights via $H(t)=f(2-t)-f(t)$. Since $t(2-t)<1$ on $(0,1)$, H decreases to zero.~H'(t)=\ln[t(2-t)]<0,\quad H(u)>H(1)=0~u 1 0 1 1 p;u 1.68 0 1.68 1.68*(1-ln(1.68)) r;d 1.68 1.68*(1-ln(1.68)) 2−u r n;v 1.68 .684619 1.68 1.68*(1-ln(1.68)) r
右支递减，反射点比等高线高，所以它在 v 的左边。~The right branch decreases. The reflected point is above the level line, so it lies to the left of v.~f(2-u)>f(v)\Rightarrow 2-u<v~w .32 1.68 -.2 [] r;w 1.68 1.893531 -.2 [] g;a 1 -.2 2−2u r s
再证上界。因 $u<1$，有 $u<f(u)$。在 e 处作切线 $y=e-t$。令 $J(t)=e-t-f(t)$，在 $(1,e)$ 递减至 0，说明曲线在切线下方。~For the upper bound, $u<1$ gives $u<f(u)$. Draw the tangent $y=e-t$ at e. The gap $J(t)=e-t-f(t)$ decreases to zero on $(1,e)$, putting the curve below its tangent.~J'(t)=\ln t-1<0,\quad J(e)=0\Rightarrow u<f(u)=f(v)<e-v~^f e-x 1.34 3.1 r;l .32 .684619 1.893531 .684619 g;d .32 .684619 u g nw;d 1.893531 .684619 v g sw;d e 0 e r s;v 1.893531 .684619 1.893531 e-1.893531 r
上界还可以这样看。在 $(v,e)$ 上 $\ln t<1$，所以蓝色面积小于宽 $e-v$、高 1 的矩形。~For another view of the upper bound, since $\ln t<1$ between v and e, the blue area is less than a rectangle of width $e-v$ and height 1.~u<f(u)=f(v)=f(v)-f(e)=\int_v^e\ln t\,dt<e-v~!.8 3 -.19 1.34 xy t y;r 1.893531 0 e 1 g;i ln(x) 1.893531 e b;f ln(x) 1 2.95 b;d 1.893531 0 v k s;d e 0 e k s;l 1 1 2.96 1 g;a 1.37 1 y=1 g n;a 2.25 .39 f(v) b n
拖动滑块，观察右交点 v 如何被两个端点夹住，以及横坐标之和怎样靠近 2 和 e。~Move the slider to see how the two bounds bracket v and how the sum approaches 2 and e.~2-u<v<e-u\iff 2<u+v<e~!-.25 3.15 -.58 1.4;special live bounds21
`);
