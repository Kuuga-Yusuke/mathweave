'use strict';
addBook(tex`
@20l.1 z D 复数乘方与消去虚部~Squaring and cancelling an imaginary part
$z=1+i$，求 $|z^2-2z|$。~For $z=1+i$, find $|z^2-2z|$.
?0;1;\sqrt2;2
=|z^2-2z|=2
:-3 3 -1.2 3 c~v 0 0 1 1 b;d 1 1 z b
平方后实部抵消。画出 $z^2$ 与 $2z$，它们的虚部相同。~The real parts cancel on squaring. Plot $z^2$ and $2z$, which have the same imaginary part.~z^2=2i,\quad2z=2+2i~v 0 0 0 2 r;v 0 0 2 2 p;d 0 2 z² r nw;d 2 2 2z p
从 $2z$ 指向 $z^2$，差向量沿负实轴。平移到原点读出模长。~The vector from $2z$ to $z^2$ points left. Translate to the origin and read its length.~z^2-2z=-2\Rightarrow|-2|=2~v 2 2 0 2 g;v 0 0 -2 0 g;d -2 0 −2 g s
@20l.2 set+i B 用交集反推区间端点~Recover a moving endpoint
$A=\{x:x^2\le4\},B=\{x:2x+a\le0\}$，若 $A\cap B=[-2,1]$，求 a。~Let $A=\{x:x^2\le4\}$ and $B=\{x:2x+a\le0\}$. Given $A\cap B=[-2,1]$, find $a$.
?-4;-2;2;4
=a=-2
:-4 4 0 5 n~w -2 1 1 [] g −2 1;t -3.55 1 A∩B g
把平方不等式转为区间。A 的右端点本来是 2。~Solve the quadratic inequality. The right endpoint of A alone is 2.~A=[-2,2]~w -2 2 4 [] b −2 2;t -3.55 4 A b
B 在端点左侧延伸。交集提前在 1 截止，只能是 B 提供了这个端点。~B extends leftwards. Since the intersection stops at 1 instead of 2, B must impose that endpoint.~B=(-\infty,-a/2],\quad -a/2=1~w -3 1 2.5 -] r - −a/2;u 1 .8 1 4.3 r;t -3.55 2.5 B r
代回 $a=-2$，图中重叠部分与给定交集吻合。~Substitution gives the stated overlap.~2x-2\le0\iff x\le1~r -2 .62 1 4.25 g
@20l.4 o C 焦半径与到纵轴的距离~Two distances on a parabola
抛物线 $y^2=2px,\ p>0$ 上的点 A 到焦点距离为 12，到 $y$ 轴距离为 9。求 $p$。~On $y^2=2px$ with $p>0$, A is 12 units from the focus and 9 from the vertical axis. Find $p$.
?2;3;6;9
=p=6
:-5 13 -3 14 e~d 9 sqrt(108) A b;u 0 sqrt(108) 9 sqrt(108) b;a 4.5 sqrt(108) 9 b n
抛物线向右开口，所以横坐标是正的 9。焦点和准线到纵轴的距离均为 $p/2$。~The parabola opens right, hence $x_A=9$. Focus and directrix are each $p/2$ from the vertical axis.~F=(p/2,0),\quad \ell:x=-p/2~d 3 0 F r s;u -3 -3 -3 14 p;l 3 0 9 sqrt(108) r;a 6 5.2 12 r e
抛物线定义把斜着的焦半径换成水平距离。~Use the definition of a parabola to replace the sloping focal distance by a horizontal one.~AF=9+p/2=12~l -3 sqrt(108) 0 sqrt(108) g 4;a -1.5 sqrt(108) p/2 g n
由 $p/2=3$ 得参数，代回可见上下两点的距离条件相同。~The offset is 3. Both reflected positions have the same distances.~p=6,\quad y^2=12x~p x^2/12 x -4 13 b
@20l.5,20w.5 s+x D 散点的增速在变快还是变慢~Read a changing growth rate
原卷给出 20 组温度 $x$（℃）与种子发芽率 $y$。根据散点趋势，在 $10$ 到 $40$ ℃选最合适的回归模型。图中按原卷相对位置重绘，纵轴以百分数标度。~The paper plots 20 observations of temperature $x$ in degrees Celsius and germination rate $y$. Choose a regression family for the range 10 to 40. The sketch approximates the printed points with percentage units.
?y=a+bx;y=a+bx^2;y=a+be^x;y=a+b\ln x
=y=a+b\ln x,\quad b>0
%这里只在四个候选模型中比较趋势。不能把重绘的近似点当作精确观测去做参数估计。~The task compares four shapes. The reconstructed points are approximate and unsuitable for precise parameter fitting.
:7 41 0 103 xy °C %~D b 10 43 11 51 12 59 13 63 14 66 15 65 16.4 70 18.4 72 20 74 21 76 22 78 23 76 24.5 81 25.5 79 27 82 28.5 81 30 84 31.8 81 33.5 81 35 86
先比较相同温升带来的变化。左边上升较快，右边逐渐变平，直线的恒定斜率不合适。~Compare similar increases in temperature. The rise is steep on the left and shallow on the right. A fixed slope misses that change.~y'(x)>0,\quad y'(x)\ \searrow~l 10 43 15 66 r;l 30 82 35 85 r;F 1.35*x+41 9 38 s
若二次项或指数项的系数为正，在这个正区间里曲线越走越陡，与图相反。负系数又会导致下降。~With positive coefficients both the quadratic and exponential steepen on this positive interval. Negative coefficients would decrease.~(bx^2)''=2b>0,\quad(be^x)''=be^x>0~^f 42+.037*x^2 10 38 r;f 48+40*exp(x-35) 10 35 p
对数模型的增速随 x 增大而减小，符合散点整体趋势。绿线只用来展示曲率。~A positive logarithmic term has a declining growth rate. The green example illustrates this curvature.~(a+b\ln x)'=b/x,\quad y''=-b/x^2<0~^f 53+27*ln(x/10) 10 40 g;a 26 80 ln_x g s
@20l.6 x B 切点坐标与切线截距~Point of tangency and intercept
求 $f(x)=x^4-2x^3$ 在 $x=1$ 处的切线。~Find the tangent to $f(x)=x^4-2x^3$ at $x=1$.
?y=-2x-1;y=-2x+1;y=2x-3;y=2x+1
=y=-2x+1
:-1.4 2.8 -3.3 4~f x^4-2*x^3 -1.4 2.8
先把横坐标代入原函数，找到切点。~Evaluate the original function to locate the contact.~f(1)=1-2=-1~d 1 -1 (1,−1) b sw
再代入导函数读出斜率。横向走 1，切线应下降 2。~Use the derivative for the slope. Moving one unit right lowers the tangent by two.~f'(1)=(4x^3-6x^2)|_{x=1}=-2~L r 1 -1 2 -1 2 -3;a 2 -2 −2 r e
用点斜式化简，核对纵截距为 1。~Simplify the point-slope form and verify the intercept 1.~y+1=-2(x-1)~l -1.4 3.8 2.3 -3.6 g;d 0 1 (0,1) g
@20l.7,20w.7 t C 从上升零点反推周期~Period from a rising zero
$f(x)=\cos(\omega x+\pi/6)$ 在 $[-\pi,\pi]$ 的图像如图，$x=-4\pi/9$ 为原点左边最近的零点，曲线在原点附近向下。求最小正周期。~The graph of $f(x)=\cos(\omega x+\pi/6)$ on $[-\pi,\pi]$ is shown. Its closest zero left of the origin is $-4\pi/9$, and it decreases through $x=0$. Find its fundamental period.
?\frac{10\pi}9;\frac{7\pi}6;\frac{4\pi}3;\frac{3\pi}2
=T=\frac{4\pi}3
:-3.55 3.55 -1.6 1.6~f cos(1.5*x+pi/6) -pi pi b;d -4*pi/9 0 −4π/9 b sw
原点处斜率为负，由此确定 $\omega$ 为正。~The slope at zero is negative, which fixes the sign of $\omega$.~f'(0)=-\omega\sin(\pi/6)<0\Rightarrow\omega>0~d 0 sqrt(3)/2 - r;l -.4 1.166025 .6 .416025 r
从原点向左走时相位从 $\pi/6$ 减小，遇到的第一个余弦零点的相位是 $-\pi/2$。~Moving left decreases phase from $\pi/6$. The first cosine zero has phase $-\pi/2$.~-\frac{4\pi}9\omega+\frac\pi6=-\frac\pi2\Rightarrow\omega=\frac32~b -4*pi/9 0 p;v 0 -.5 -4*pi/9 -.5 p
再找下一个同向穿越的零点。两点之间正好是一个周期。~Locate the next rising crossing. The distance between the two rising zeros is one full period.~T=2\pi/\omega=4\pi/3~d 8*pi/9 0 8π/9 g se;v -4*pi/9 -1.25 8*pi/9 -1.25 g;a .7 -1.25 T g s
@20l.8 b C 目标项有两种来源~Two ways to obtain one monomial
求 $(x+\frac{y^2}x)(x+y)^5$ 中 $x^3y^3$ 的系数。~Find the coefficient of $x^3y^3$ in $(x+y^2/x)(x+y)^5$.
?5;10;15;20
=[x^3y^3]\,(x+y^2/x)(x+y)^5=15
:-.8 5.8 0 13 xy k C~bars s 0 1 0 1 5 10 10 5 1
横轴 k 表示从五个括号中选出 k 个 y。先用外面的 x，需要内部的 $y^3$ 项。~The index k counts the factors contributing y. Choosing the outer x requires three y factors inside.~x\cdot x^2y^3,\quad \binom53=10~B 2.62 0 3.38 10 b;d 3 10 10 b n
若外面选 $y^2/x$，内部只需一个 y，横坐标移到 1。~Choosing the outer $y^2/x$ requires only one y inside. Move to index 1.~\frac{y^2}{x}\cdot x^4 y,\quad\binom51=5~B .62 0 1.38 5 p;d 1 5 5 p n
核对两项的 x 幂都为 3，系数相加。~Both products also have x exponent 3, so add their coefficients.~10+5=15~U g 1 5 1 12 3 12 3 10;t 2 12 15 g
@20l.9 t A 从二倍角方程筛选余弦~Choose the admissible cosine
$0<\alpha<\pi$，且 $3\cos2\alpha-8\cos\alpha=5$。求 $\sin\alpha$。~Given $0<\alpha<\pi$ and $3\cos2\alpha-8\cos\alpha=5$, find $\sin\alpha$.
?\frac{\sqrt5}3;\frac23;\frac13;\frac{\sqrt5}9
=\sin\alpha=\frac{\sqrt5}3
:-1.5 2.7 -6 5 xy u y~b -1 1 b
令 $u=\cos\alpha$。用倍角公式把条件化成二次方程，注意可取范围。~Set $u=\cos\alpha$. The double-angle formula gives a quadratic with a restricted range.~3u^2-4u-4=(3u+2)(u-2)=0~f 3*x^2-4*x-4 -1.4 2.65 b;d -2/3 0 −2/3 g;d 2 0 2 r
根 2 超出范围。把 $-2/3$ 作为单位圆上的横坐标，由角的范围选上半圆。~Discard 2. Place $-2/3$ on the horizontal axis of the unit circle and choose the upper semicircle.~u=-2/3,\quad\sin\alpha>0~!-1.5 1.5 -.45 1.5 e;arc 0 0 1 1 0 pi b;u -2/3 0 -2/3 sqrt(5)/3 p;d -2/3 0 −2/3 p s
单位圆方程给出正的纵坐标。~The unit-circle equation gives the positive ordinate.~\sin\alpha=\sqrt{1-4/9}~l 0 0 -2/3 sqrt(5)/3 g;d -2/3 sqrt(5)/3 √5/3 g nw
`);
addBook(tex`
@20l.11 c+v D 切点弦的最优位置~Optimising the chord of contact
圆 $M:x^2+y^2-2x-2y-2=0$。P 在直线 $2x+y+2=0$ 上移动，从 P 作两条切线，切点为 A、B。求 $PM\cdot AB$ 最小时直线 AB 的方程。~From P on $2x+y+2=0$ draw tangents to the circle $x^2+y^2-2x-2y-2=0$ with centre M and contacts A and B. Find the line AB that minimises $PM\cdot AB$.
?2x-y-1=0;2x+y-1=0;2x-y+1=0;2x+y+1=0
=2x+y+1=0
!两量乘积看起来复杂。试把一半的乘积看成三角形的底乘高。~Interpret half the product as base times height in a right triangle.
:-3 3.75 -2.3 3.6 e~e 1 1 2 2 b;d 1 1 M b ne;f -2*x-2 -3 1 p
令 $H=PM\cap AB$。由两条切线等长，PM 垂直平分 AB。图取一个候选位置，下面证明它为何最优。~Let $H=PM\cap AB$. Equal tangents make PM the perpendicular bisector of AB. A candidate position is shown before proving its optimality.~M=(1,1),\quad MA=2,\quad AH=AB/2~d -1 0 P p sw;d -1 1 A r nw;d -.2 -.6 B r s;L r -1 1 -1 0 -.2 -.6;l -1 1 -.2 -.6 b;u -1 0 1 1 k;d -.6 .2 H k
直角三角形 PMA 的面积可用两组底和高计算。消掉 AH 后，目标只随 PM 增大而增大。~Compute the area of right triangle PMA using two bases. The product increases with PM.~PM\cdot AB=2MA\cdot PA=4\sqrt{PM^2-4}~R r -1 1 -1 0 1 1
点到直线的垂线段最短。由法向量 $(2,1)$ 得唯一垂足。~The shortest segment is perpendicular to the given line. Project using its normal $(2,1)$.~P=M-(2,1)=(-1,0),\quad PM=\sqrt5~l -1 0 1 1 g 4;a .46 .73 √5 g s
切点满足 $(A-M)\cdot(A-P)=0$，所以 $(A-M)\cdot(P-M)=4$，B 同理。代入即得弦线。~The tangent is perpendicular to the radius. Hence $(A-M)\cdot(P-M)=4$, with the same identity for B. Substitute the coordinates.~(-2,-1)\cdot(x-1,y-1)=4~f -2*x-1 -2.2 .72 g;a -1.25 1.5 AB g e
@20l.12 x+i B 构造同一个增函数~Compare using one increasing function
正数 $a,b$ 满足 $2^a+\log_2a=4^b+2\log_4b$。哪个关系必然成立？~Positive $a,b$ satisfy $2^a+\log_2 a=4^b+2\log_4 b$. Which comparison always holds?
?a>2b;a<2b;a>b^2;a<b^2
=a<2b
:0 2.55 -2 8~f 2^x+ln(x)/ln(2) .04 2.52 b;a 2.22 5.76 F(x) b
把右侧的幂和对数改成同一底数。定义 $F(x)=2^x+\log_2x$，图取 $b=1$ 作比较。~Use base two throughout. Define $F(x)=2^x+\log_2x$. The diagram illustrates $b=1$.~F(a)=2^{2b}+\log_2 b~l 0 4 2 4 r;a .38 4 F(a) r n
将 $2b$ 代入 F，多出一个 $\log_2 2$。~Substituting $2b$ in F adds exactly $\log_2 2$.~F(2b)=F(a)+1~d 2 5 F(2b) g;v 2 4 2 5 g;a 2 4.5 1 g e
两项都在正半轴严格递增，较小的函数值对应较小的自变量。~Both summands increase strictly for positive inputs. The lower output has the smaller input.~F(a)<F(2b)\Rightarrow a<2b~u 2 0 2 4 s;special f20inverse
@20l.13,20w.13 i #1 线性目标的最优顶点~Best vertex for a linear objective
满足 $2x+y\le2,\ x-y\ge1,\ y\ge-1$。求 $z=x+7y$ 的最大值。~Maximise $z=x+7y$ subject to $2x+y\le2$, $x-y\ge1$ and $y\ge-1$.
=\max z=1
:-.6 2.1 -1.65 .8 e~f 2-2*x .45 2 s;f x-1 -.7 2 s;l -.6 -1 2.1 -1 k
保留 $y=-1$ 上方且同时低于两条斜线的部分，标出两两交点。~Keep the region above $y=-1$ and below both oblique lines. Locate the vertices.~ -1\le y\le\min(x-1,2-2x)~R b 0 -1 1 0 1.5 -1;d 0 -1 (0,−1) b sw;d 1 0 (1,0) b n;d 1.5 -1 (1.5,−1) b se
目标等值线斜率为 $-1/7$。平行上移时 z 增大。~The objective lines have slope $-1/7$. Slide upwards to increase z.~y=-x/7+z/7~F (-x-4)/7 -.5 2 r;v .65 -.66 .73 -.1 r
三个顶点代入得 $-7,1,-5.5$，所以最后触及的顶点为 $(1,0)$。~The values at the vertices are $-7,1,-5.5$. The last contact is $(1,0)$.~z_{\max}=1+7\cdot0=1~f (1-x)/7 -.5 2.1 g;d 1 0 z=1 g se
@20l.14 v #sqrt(3) 单位向量的和与差~Sum and difference of unit vectors
单位向量 $a,b$ 满足 $|a+b|=1$。求 $|a-b|$。~Unit vectors $a,b$ satisfy $|a+b|=1$. Find $|a-b|$.
=|a-b|=\sqrt3
:-1.1 1.6 -.55 1.55 q~v 0 0 1 0 b;v 0 0 -.5 .866025 p;a .55 0 a b s;a -.25 .433 b p w
补出平行四边形，两个对角线长度分别是和、差的模。~Complete the parallelogram. Its diagonals represent the sum and difference.~|a+b|^2=|a|^2+|b|^2+2a\cdot b=1~U s 1 0 .5 .866025 -.5 .866025;v 0 0 .5 .866025 r;a .45 .68 1 r e
平方相加消去点积，第二条对角线的长度就能确定。~Add the squared lengths to cancel the dot products. This gives the other diagonal.~|a-b|^2=2(|a|^2+|b|^2)-1=3~v -.5 .866025 1 0 g;a .25 .433 √3 g ne
@20l.15 o #2 通径端点与顶点连线~From a vertex to the latus rectum
双曲线 $x^2/a^2-y^2/b^2=1$ 的右顶点为 A，右焦点为 F。B 在曲线上，$BF\perp x$ 轴，$AB$ 斜率为 3。求离心率。~On $x^2/a^2-y^2/b^2=1$, A is the right vertex and F the right focus. B lies on the curve directly above or below F. The slope of AB is 3. Find the eccentricity.
=e=2
:-.7 3.5 -.7 3.9 e~p sqrt(1+x^2/3) x -1 4.1 b;d 1 0 A b s;d 2 0 F p s
由 $x_B=c>a$ 和正斜率可知 B 在上方。把横坐标代回曲线。~Here $x_B=c>a$, so the positive slope places B above the axis. Substitute the abscissa.~y_B=b\sqrt{c^2/a^2-1}=b^2/a~l 2 0 2 3 p;d 2 3 B p;a 2 1.5 b²/a p e
横向增量为 $c-a$。在斜率式中用平方差分解 $b^2$。~The horizontal change is $c-a$. Factor $b^2$ as a difference of squares.~3=\frac{b^2}{a(c-a)}=\frac{c+a}{a}~l 1 0 2 3 g 3.7;a 1.48 1.5 k=3 g w
把比值 $c/a$ 识别为离心率。图中以 $a=1$ 为单位。~Identify $c/a$ as the eccentricity. The illustration scales $a$ to 1.~3=e+1\Rightarrow e=2~l 0 0 2 0 r 4;a .5 0 a r n;a 1.5 0 a r n
@20l.17 n - 负公比与错位相减~A negative ratio and shifted sums
等比数列公比不为 1，且 $a_1$ 是 $a_2,a_3$ 的等差中项。① 求公比。② 若 $a_1=1$，求 $T_n=\sum_{k=1}^nka_k$。~A geometric sequence has ratio other than 1 and $a_1$ is the arithmetic mean of $a_2$ and $a_3$. (i) Find the ratio. (ii) For $a_1=1$ evaluate $T_n=\sum_{k=1}^nka_k$.
=q=-2,\quad T_n=\frac{1-(3n+1)(-2)^n}{9}
:-3 2 -3.1 4 xy q y~f x^2+x-2 -3 2 b
把等差中项翻译为 $2a_1=a_2+a_3$，约去非零的首项，舍去题设排除的根。~Write the mean condition as $2a_1=a_2+a_3$. Divide by the nonzero first term and discard the excluded root.~q^2+q-2=0,\quad q=-2~o 1 0 1 r s;d -2 0 −2 g s
保留字母 q，将 $T_n$ 按 $q$ 的幂排列。图用 $n=5$ 展示系数，乘 q 后整体右移一格。~Keep q symbolic. With $n=5$ as an example, multiplying by q shifts the coefficients one position right.~T_n=1+2q+3q^2+\cdots+nq^{n-1}~!0 8 0 5 n;cells s 2 1 4.45 1 q q² q³ q⁴ q⁵;cells b 2 1 3.3 1 2 3 4 5;cells p 3 1 2.1 1 2 3 4 5;t .85 3.3 T b;t .85 2.1 qT p
上下相减，同次幂系数都化为 1，最后多出 $-nq^n$。~Subtract the shifted row. Matching powers have coefficient 1, leaving a final $-nq^n$.~(1-q)T_n=\frac{1-q^n}{1-q}-nq^n~cells g 2 1 .88 1 1 1 1 1 −5:r;t .87 .88 T−qT g
代入负公比，化简。图中点是代入前五个正整数所得的部分和，正负交替。~Substitute the negative ratio and simplify. The graph shows the first five alternating partial sums.~9T_n=1-(3n+1)(-2)^n~!0 6 -30 65 xy n Tₙ;seq g 1 1 0 1 -3 9 -23 57;d 5 57 57 g w
@20l.19 p - 双败赛制何时结束~When does a double-elimination contest end?
甲乙丙三人比赛，每场双方各有一半胜算。先由甲乙对阵，丙轮空。未淘汰时胜者对阵上一场轮空者，负者轮空。累计两负出局，余下二人继续到只剩一人。求 ① 甲连胜四场，② 需要第五场，③ 丙最终获胜的概率。~A, B and C play fair matches. A plays B first and C waits. Until an elimination the winner faces the waiting player and the loser sits out. Two losses eliminate a player. The last two continue until one remains. Find the probabilities that (i) A wins four straight, (ii) game five is needed and (iii) C wins the contest.
=P_1=\tfrac1{16},\quad P_2=\tfrac34,\quad P_3=\tfrac7{16}
:0 10 0 5 n~cells b 2 3 3.8 甲|A 乙|B 丙|C:p;t 3.5 2.6 首场|First k;t 8 2.6 轮空|Waiting p
若甲一路获胜，依次击败乙、丙、乙、丙。每场的条件胜率都是一半。~A wins four straight by beating B, C, B and C in order. Each conditional probability is one half.~P_1=(1/2)^4=1/16~cells g 2 2 1.25 甲胜乙|A>B 甲胜丙|A>C 甲胜乙|A>B 甲胜丙|A>C
两场之后，一人零负，其余各一负。第三场若零负者胜，则一人出局，否则三人各负一场。~After two games one player is unbeaten and two have one loss. If the unbeaten player wins game three someone leaves. Otherwise all have one loss.~(0,1,1)\longrightarrow (0,2,1)\ \text{or}\ (1,1,1)~!0 10 0 5 n;t 1.4 2.5 (0,1,1) b;v 2.4 2.5 4 3.7 g;v 2.4 2.5 4 1.3 r;t 5 3.7 (0,2,1) g;t 5 1.3 (1,1,1) r
四场结束恰需零负者连赢第三、四场，概率为 $1/4$。否则总负场分布为 $(2,1,1)$，必须再赛一场。~Four games suffice exactly when the unbeaten player wins both games three and four. Otherwise the losses are $(2,1,1)$ and a fifth game is needed.~P_2=1-\tfrac12\cdot\tfrac12=\tfrac34~v 6 3.7 7.5 4.4 g;v 6 3.7 7.5 2.6 r;v 6 1.3 7.5 2.6 r;t 8.6 4.4 结束|End g;t 8.6 2.6 第五场|Game_5 r
丙第二场才出场。若丙第二场输，第 3 场轮空，从第 4 场起必须连赢两场。~C first plays in game two. If C loses it, C waits in game three and must win games four and five.~P(C\text{ wins}\mid L_2)=1/4~!0 10 0 5 n;t 1 2.5 丙|C k;v 1.5 2.5 3.35 1.3 r;t 4.5 1.3 第二场负|Loss_2 r;v 5.7 1.3 7.45 1.3 r;t 8.3 1.3 1/4 r
若丙第二场赢，丙就是零负者。第三场胜后，余下对手已有一负，丙夺冠率 $3/4$。第三场负后，丙轮空且必进决胜场，胜率 $1/2$。~If C wins game two, C is unbeaten. Winning game three leaves C two chances against a one-loss rival, giving $3/4$. Losing game three sends C straight to a fair fifth game.~P(C\text{ wins}\mid W_2)=\tfrac12(\tfrac34+\tfrac12)=\tfrac58~v 1.5 2.5 3.35 3.7 g;t 4.5 3.7 第二场胜|Win_2 g;v 5.7 3.7 7.45 3.7 g;t 8.3 3.7 5/8 g
两条分支各占一半，把两个条件概率按权重相加。~Both branches have probability one half. Average their conditional probabilities.~P_3=\frac12\cdot\frac14+\frac12\cdot\frac58=\frac7{16}~t 7.7 2.5 7/16 b 21;u 8.3 3.25 8.3 2.82 b;u 8.3 1.75 8.3 2.21 b
`);
addBook(tex`
@20l.20,20w.21 o+v - 椭圆两条割线引出的定点~A fixed point from two secants
椭圆 $E:x^2/a^2+y^2=1$，$a>1$。A、B 为左、右顶点，G 为上顶点，$\overrightarrow{AG}\cdot\overrightarrow{GB}=8$。P 在直线 $x=6$ 上，PA、PB 与 E 的另一交点分别为 C、D。① 求 E。② 证明 CD 恒过定点。~Let $E:x^2/a^2+y^2=1$, $a>1$. Its left, right and top vertices are A, B and G. Given $\overrightarrow{AG}\cdot\overrightarrow{GB}=8$, P moves along $x=6$. Lines PA and PB meet E again at C and D. (i) Find E. (ii) Prove CD passes through a fixed point.
=E:\frac{x^2}9+y^2=1,\qquad Q=(\tfrac32,0)
!已知每条割线的一个交点，代入时先约去对应的因子。~One intersection is known on each secant. Factor it out after substitution.
%不要只讨论 CD 斜率存在的情况。当 $t=\pm\sqrt3$ 时 CD 竖直。~A slope-only argument may miss the vertical chord at $t=\pm\sqrt3$.
:-4 7.3 -2.65 3 e~e 0 0 3 1 b;d -3 0 A k sw;d 3 0 B k se;d 0 1 G b n;u 6 -3 6 3 s
写出两个向量，注意第二个向量的纵分量为负。~Write the two vectors in coordinates. The vertical component of GB is negative.~(a,1)\cdot(a,-1)=8\Rightarrow a=3~v -3 0 0 1 g;v 0 1 3 0 p
设 $P=(6,t)$，图取 $t=1$。用相同参数写两条割线，不用除以 t。~Write $P=(6,t)$, shown at $t=1$. Use a form that never divides by t.~PA:y=t(x+3)/9,\quad PB:y=t(x-3)/3~d 6 1 P p;u -3 0 6 1 g;u 0 -1 6 1 p
把 PA 代入椭圆，约去已知根对应的因子 $x+3$，解出另一点 C。~Substitute PA into the ellipse. Remove the known factor $x+3$ and solve for the second point C.~C=\left(\frac{3(9-t^2)}{9+t^2},\frac{6t}{9+t^2}\right)~l -3 0 6 1 g;d 2.4 .6 C g n
对 PB 约去 $x-3$。将两交点相连，观察它与横轴的交点。~For PB remove $x-3$. Join the two new intersections and examine the horizontal intercept.~D=\left(\frac{3(t^2-1)}{1+t^2},\frac{-2t}{1+t^2}\right)~l 0 -1 6 1 p;d 0 -1 D p s;l 2.4 .6 0 -1 r
令 C、D 的横坐标各减去 $3/2$，发现两点同时满足下面的直线方程。系数不可能同时为零。~Subtract $3/2$ from each abscissa. Both points satisfy this line equation by substitution. The coefficients never vanish together.~4t(x-3/2)=3(3-t^2)y~d 1.5 0 Q r se;u -.9 -1.6 4.05 1.7 r
代入 Q，两边恒为零，所以所有 CD 都经过它。拖动 P 的纵坐标，也能验证水平和竖直的边界情形。~At Q both sides vanish for every t. Vary the height of P to explore horizontal and near-vertical chords.~Q=(3/2,0)\in CD~!-4 7.1 -4 4 e;special live fixed20
@20l.21 x+i - 把恒成立化成求上界~A uniform bound from a maximum
设 $f(x)=e^x+ax^2-x$。① 当 $a=1$ 时讨论单调性。② 要使所有 $x\ge0$ 满足 $f(x)\ge x^3/2+1$，求 a 的范围。~Let $f(x)=e^x+ax^2-x$. (i) Find its monotonicity for $a=1$. (ii) Find all a such that $f(x)\ge x^3/2+1$ for every $x\ge0$.
=a=1:\quad f\searrow(-\infty,0),\quad f\nearrow(0,\infty)
=a\ge(7-e^2)/4
!零点先单独代入，再除以 $x^2$ 分离参数。~Treat zero separately before dividing by $x^2$ to isolate the parameter.
%证明上界时，既要证明小于该值的 a 不可行，也要验证等号能实现。~A sharp bound needs both necessity and sufficiency, including equality.
:-2.1 1.9 -3.8 7~f exp(x)+x^2-x -2.1 1.9 b
第一问中导数严格递增，唯一零点在 0。因此原函数先减后增，最低值为 1。~In part (i) the derivative increases strictly and vanishes at zero. The function decreases then increases with minimum 1.~f'(x)=e^x+2x-1,\quad f''(x)=e^x+2>0~f exp(x)+2*x-1 -2.05 1.9 r;d 0 0 f′(0)=0 r sw;d 0 1 min=1 b nw
第二问中 $x=0$ 恒取等号。正半轴上除以 $x^2$，问题变成找能压住整条曲线的最低水平线。~At zero equality always holds. For positive x divide by $x^2$. Seek the lowest horizontal line above the entire curve.~a\ge h(x)=\frac{1+x+x^3/2-e^x}{x^2}~!0 4.4 -.97 .17 xy x h;f (1+x+x^3/2-exp(x))/x^2 .015 4.31 b;o 0 -.5 - b;F .08 0 4.3 g
求导并合并项。三次式恰好也含有 $x-2$，把符号问题分解为两部分。~Differentiate and collect terms. Factoring the cubic isolates the sign-changing factor.~h'(x)=\frac{(2-x)(e^x-1-x-x^2/2)}{x^3}~u 2 -.95 2 .15 r;a 2 -.65 x=2 r e
记括号为 $g(x)$。$g(0)=g'(0)=0$，且 $g''(x)=e^x-1>0$，依次推出 $g'(x)>0$ 和 $g(x)>0$。~Call the bracket $g(x)$. With $g(0)=g'(0)=0$ and $g''(x)=e^x-1>0$, first $g'$ and then $g$ are positive.~x>0\Rightarrow e^x>1+x+\tfrac12x^2~!0 2.45 0 10 xy x y;f exp(x) 0 2.4 b;f 1+x+x^2/2 0 2.4 p;i exp(x) 0 2.4 g 1+x+x^2/2;a 2.1 8 eˣ b w
因此 $h'$ 在 2 左正右负，最大值就在 2。任何更小的 a 都会在 $x=2$ 失败。~Now $h'$ is positive to the left of 2 and negative to the right. Any smaller a fails at 2.~h_{\max}=h(2)=\frac{7-e^2}{4}~!0 4.3 -.87 .2 xy x h;f (1+x+x^3/2-exp(x))/x^2 .01 2 g;f (1+x+x^3/2-exp(x))/x^2 2 4.3 r;l 0 -.097264 4.3 -.097264 p;d 2 -.097264 h(2) g n
把临界参数代回，画原不等式两侧之差。它在 0 和 2 为零，其他位置为正。提高 a 只会加上非负项。~At the threshold the gap vanishes at 0 and 2 and is positive elsewhere. Increasing a only adds a nonnegative multiple of $x^2$.~a\in\left[\frac{7-e^2}4,\infty\right)~!-.15 2.77 -.08 .63 xy x Δ;f exp(x)+(7-exp(2))*x^2/4-x-x^3/2-1 0 2.8 g;i exp(x)+(7-exp(2))*x^2/4-x-x^3/2-1 0 2.8 g;d 0 0 0 b s;d 2 0 2 b s
@20l.22,20w.22 pol+c - 四次幂轨迹与极坐标直线~Fourth powers and a polar line
$C_1:x=\cos^k t,\ y=\sin^k t$，标准极坐标下 $C_2:4\rho\cos\theta-16\rho\sin\theta+3=0$。① $k=1$ 时 $C_1$ 是什么曲线？② $k=4$ 时求两曲线公共点的直角坐标。~Let $C_1$ have $x=\cos^k t,y=\sin^k t$, with $C_2$ given by $4\rho\cos\theta-16\rho\sin\theta+3=0$ in standard polar coordinates. (i) Identify $C_1$ for $k=1$. (ii) Find all intersections for $k=4$.
=k=1:\quad x^2+y^2=1
=k=4:\quad (x,y)=(1/4,1/4)
%令 $u=\cos^2t$ 后，辅助变量只能在 $[0,1]$ 中。~The substitution restricts the new variable to $[0,1]$.
:-1.55 1.55 -1.35 1.35 e~d 1 0 t=0 b;d 0 1 π/2 p
当 $k=1$，平方相加，参数转过一圈描出整个单位圆。~At $k=1$ add the two squares. A full rotation traces the entire unit circle.~\cos^2t+\sin^2t=1~p cos(x) sin(x) 0 2*pi b;M cos(x) sin(x) 0 2*pi g
当 $k=4$，两坐标均非负，分别开平方后相加为 1。每个 $u=\cos^2t\in[0,1]$ 都能取到。~With fourth powers both coordinates are nonnegative and their square roots sum to one. Every $u=\cos^2t\in[0,1]$ occurs.~x=u^2,\quad y=(1-u)^2~!-.24 1.27 -.21 1.24 e;p x^2 (1-x)^2 0 1 b;d 0 1 (0,1) b;d 1 0 (1,0) b se
把极径在两轴上的投影替换为横、纵坐标，得到直线。~Replace the polar projections by Cartesian coordinates to obtain a line.~4x-16y+3=0~f x/4+3/16 -.24 1.29 r;a .9 .4125 C₂ r n
将曲线参数代入直线，整理为二次方程，仅保留区间内的根。~Substitute the parameter into the line and keep only the root in the allowed interval.~12u^2-32u+13=0\Rightarrow u=\tfrac12\ \text{or}\ \tfrac{13}6~!-.1 2.6 -10 18 xy u y;b 0 1 g;f 12*x^2-32*x+13 -.1 2.6 b;d .5 0 1/2 g;o 13/6 0 13/6 r
$u=1/2$ 对应 $t=\pi/4$ 等角。参数可以反复到达同一坐标，因此只有一个交点。~The valid root is reached at $t=\pi/4$ and other angles. They all give the same point.~x=(1/2)^2,\quad y=(1-1/2)^2~!-.25 1.2 -.23 1.17 e;p x^2 (1-x)^2 0 1 b;f x/4+3/16 -.25 1.21 r;d .25 .25 (1/4,1/4) g ne;U g 0 .25 .25 .25 .25 0
@20l.23,20w.23 i+x - 比较折线与它的左移图像~Compare a graph with its shift
$f(x)=|3x+1|-2|x-1|$。① 画出函数图像。② 解不等式 $f(x)>f(x+1)$。~Let $f(x)=|3x+1|-2|x-1|$. (i) Sketch its graph. (ii) Solve $f(x)>f(x+1)$.
=f(x)=\begin{cases}-x-3&x\le-1/3\\5x-1&-1/3<x<1\\x+3&x\ge1\end{cases}
=x\in(-\infty,-7/6)
:-4 2.5 -4 6~u -1/3 -4 -1/3 6 s;u 1 -4 1 6 s
以绝对值里的两个零点分段，左右两段的斜率分别为 $-1,1$，中间斜率为 5。~Split at the two inner zeros. The outer slopes are $-1,1$, with slope 5 in the middle.~f(x):\quad -x-3,\quad5x-1,\quad x+3~f abs(3*x+1)-2*abs(x-1) -4 2.55 b;d -1/3 -8/3 −1/3 b s;d 1 4 1 b n
$x$ 换成 $x+1$，整条折线左移 1 个单位，两处折点也左移。~Replacing x by $x+1$ translates the graph one unit left. Both corners move with it.~-\tfrac13\mapsto-\tfrac43,\quad1\mapsto0~f abs(3*x+4)-2*abs(x) -4 2.55 r;v -1/3 -8/3 -4/3 -8/3 p;v 1 4 0 4 p
相交处用蓝线第一段与橙线第二段联立。交点落在两段的公共范围内。~Equate the first blue piece with the second orange piece. The solution lies on both pieces.~-x-3=5x+4\Rightarrow x=-7/6~d -7/6 -11/6 −7/6 g nw
按四个折点从左到右检查差值，五段依次如下。除第二段跨过零外，其余各段的符号固定。~Check the difference in the five intervals cut by the four corners. Only the second piece crosses zero.~f(x)-f(x+1):\quad1,\ -6x-7,\ -5,\ 4x-5,\ -1~!-3 2 -6 2 xy x Δ;f abs(3*x+1)-2*abs(x-1)-abs(3*x+4)+2*abs(x) -3 2 b;u -4/3 -6 -4/3 2 s;u -1/3 -6 -1/3 2 s;u 1 -6 1 2 s
取差值为正的部分，严格大于排除交点。~Take the strictly positive part. Exclude the point of equality.~x<-7/6~b -3 -7/6 g;w -3 -7/6 0 -) g - −7/6
`);
addBook(tex`
@20w.1 set+i D 离散集合落在哪个区间~Discrete points inside an interval
$A=\{x:x^2-3x-4<0\}$，$B=\{-4,1,3,5\}$。求交集。~Find the intersection of $A=\{x:x^2-3x-4<0\}$ and $B=\{-4,1,3,5\}$.
?\{-4,1\};\{1,5\};\{3,5\};\{1,3\}
=A\cap B=\{1,3\}
:-5 6 0 4 n~v -4.8 1.25 5.8 1.25 k;d -4 1.25 −4 s s;d 1 1.25 1 s s;d 3 1.25 3 s s;d 5 1.25 5 s s
分解为 $(x+1)(x-4)$，在两根之间乘积为负。~Factor as $(x+1)(x-4)$. The product is negative between the roots.~A=(-1,4)~w -1 4 3 () b −1 4;r -1 .9 4 3 b
将 B 中各点向上投影，只有 1 和 3 落在开区间中。~Project each point of B onto the interval. Only 1 and 3 land inside.~ -1<1<3<4~d 1 1.25 - g;d 3 1.25 - g;u 1 1.25 1 3 g;u 3 1.25 3 3 g
@20w.2 z C 虚数单位的三次幂~The third power of i
已知 $z=1+2i+i^3$，求模。~Find $|z|$ for $z=1+2i+i^3$.
?0;1;\sqrt2;2
=|z|=\sqrt2
:-1.4 2.5 -1.6 2.85 c~v 0 0 1 2 b;d 1 2 1+2i b
$i^2=-1$，所以加 $i^3$ 对应向下走一格。~As $i^2=-1$, adding $i^3$ moves one unit downward.~i^3=-i,\quad z=1+i~v 1 2 1 1 r;d 1 1 1+i r e
终点与原点构成的线段是单位正方形的对角线。~The radius to the endpoint is the diagonal of a unit square.~|z|=\sqrt{1^2+1^2}=\sqrt2~r 0 0 1 1 g;v 0 0 1 1 g;a .5 .5 √2 g nw
@20w.4 p+geo A 哪三点会共线~Which triples are collinear?
O 为正方形 ABCD 中心。从 O 和四个顶点中等可能地取 3 点，三点共线的概率是多少？~O is the centre of square ABCD. Choose three of the five points uniformly. What is the probability of collinearity?
?\frac15;\frac25;\frac12;\frac45
=P=\frac15
:-2 2 -2 2 q~L b -1.25 1.25 1.25 1.25 1.25 -1.25 -1.25 -1.25 -1.25 1.25;d -1.25 1.25 A b nw;d 1.25 1.25 B b ne;d 1.25 -1.25 C b se;d -1.25 -1.25 D b sw;d 0 0 O k s
无序选取共有 10 种。只选顶点必成三角形，所以要取到中心。~There are ten unordered triples. Any three vertices form a triangle, so O must be included.~\binom53=10~R s -1.25 1.25 1.25 1.25 1.25 -1.25
经过中心且含两个顶点的只有两条对角线，每条贡献一种。~Only the two diagonals pass through O and two vertices. Each gives one triple.~P=\frac{\#\{AOC,BOD\}}{10}=\frac2{10}~^l -1.25 1.25 1.25 -1.25 g 4;l 1.25 1.25 -1.25 -1.25 r 4
@20w.6 c B 过圆内定点的最短弦~Shortest chord through an interior point
过 $(1,2)$ 的直线截圆 $x^2+y^2-6x=0$。弦长最小值是多少？~A line through $(1,2)$ cuts $x^2+y^2-6x=0$. What is the shortest possible chord?
?1;2;3;4
=L_{\min}=2
:-1 7 -3.85 3.95 e~e 3 0 3 3 b;d 1 2 P r nw;d 3 0 C b se
圆心为 $(3,0)$，半径为 3。点到圆心的距离小于 3，因此每个方向都能截出弦。~The centre is $(3,0)$ and the radius is 3. The point lies inside, so every line through it gives a chord.~CP=\sqrt{(-2)^2+2^2}=2\sqrt2~u 3 0 1 2 r;l 3-sqrt(5) 2 3+sqrt(5) 2 s
若弦心距为 d，弦越短 d 就越大。而垂距不超过圆心到弦上任一点的距离。~A shorter chord requires a greater distance d from the centre. This perpendicular distance cannot exceed CP.~L=2\sqrt{9-d^2},\qquad d\le CP~u 3 0 3 2 p;d 3 2 d p n
使弦垂直于 CP，垂足恰是 P，便能达到上界。~Take the chord perpendicular to CP so that P is the foot. The bound is attained.~L_{\min}=2\sqrt{9-8}=2~l 1-1/sqrt(2) 2-1/sqrt(2) 1+1/sqrt(2) 2+1/sqrt(2) g 4;d 1-1/sqrt(2) 2-1/sqrt(2) A g sw;d 1+1/sqrt(2) 2+1/sqrt(2) B g ne
@20w.8 x B 换底后识别指数~Recognise an exponent after changing base
已知 $a\log_3 4=2$，求 $4^{-a}$。~Given $a\log_3 4=2$, find $4^{-a}$.
?\frac1{16};\frac19;\frac18;\frac16
=4^{-a}=\frac19
:-2.3 2.3 -.8 11 xy x y~f 4^x -2.4 2 b
将系数 a 移入对数的真数，画出蓝线达到的高度。~Move a into the argument of the logarithm. Mark the corresponding height on the blue exponential.~\log_3(4^a)=2\Rightarrow4^a=9~u 0 9 1.584963 9 s;d 1.584963 9 (a,9) r
指数变号时，函数值取倒数，新的点靠近横轴。~Negating the exponent reciprocates the value. The new point lies just above the axis.~4^{-a}=(4^a)^{-1}=1/9~d -1.584963 1/9 (−a,1/9) g;u -1.584963 1/9 -1.584963 9 p
@20w.9 algo+n C 奇数累加的停止条件~When does the odd-number loop stop?
流程初值 $n=1,S=0$。每轮先执行 $S\leftarrow S+n$，若 $S\le100$ 则令 $n\leftarrow n+2$ 后继续，否则输出 n。求输出值。~Start at $n=1,S=0$. Add n to S. While the updated $S\le100$, increase n by 2 and repeat the addition. Otherwise output n. What is printed?
?17;19;21;23
=n=21
:0 12 0 136 xy k S~l 0 100 12 100 r;a 2 100 S=100 r n
第 k 轮加的是第 k 个奇数。把累加值按轮次画出来，正好落在平方数上。~Iteration k adds odd number k in the ordered list. Running totals are squares.~n_k=2k-1,\quad S_k=1+3+\cdots+(2k-1)=k^2~seq b 1 1 0 1 4 9 16 25 36 49 64 81 100;F x^2 0 11.4 s
第 10 轮得到 100，判断框含等号，所以还要继续。~After ten additions S equals 100. Equality still passes the loop condition.~S_{10}=100,\quad n_{10}=19~d 10 100 100 r w
第 11 轮首次超过 100，输出的是此时的奇数。~Iteration 11 first exceeds 100. The output is the odd number just added.~S_{11}=121,\qquad n_{11}=2\cdot11-1=21~d 11 121 n=21 g w;u 11 0 11 121 g
@20w.10 n D 等比数列的三项窗口~Slide a three-term window
等比数列有 $a_1+a_2+a_3=1$，$a_2+a_3+a_4=2$。求 $a_6+a_7+a_8$。~A geometric sequence satisfies $a_1+a_2+a_3=1$ and $a_2+a_3+a_4=2$. Find $a_6+a_7+a_8$.
?12;24;30;32
=a_6+a_7+a_8=32
:0 9 0 5 n~cells s 1 1 4 a₁ a₂ a₃ a₄ a₅ a₆ a₇ a₈;r .5 3.5 3.5 4.5 b;t 2 2.95 1 b
把三个相邻项同时右移一格，每项都乘公比 q，因此和也乘 q。~Sliding the block one place right multiplies every term and hence the sum by q.~q=\frac{a_2+a_3+a_4}{a_1+a_2+a_3}=2~r 1.5 3.47 4.5 4.53 p;t 3 2.42 2 p;v 2 2.3 2.68 2.3 p
从首项为 $a_1$ 移至首项为 $a_6$，一共平移 5 次。~It takes five shifts to move the first index from 1 to 6.~1\cdot q^5=2^5=32~r 5.5 3.5 8.5 4.5 g;t 7 3 32 g 19;cells g 2 1 1 1 2 4 8 16 32
@20w.11 o+tri B 圆与双曲线的交点高度~Intersection height on a hyperbola
双曲线 $x^2-y^2/3=1$ 的两焦点为 $F_1,F_2$。若曲线上一点 P 与原点 O 的距离为 2，求 $\triangle PF_1F_2$ 的面积。~The foci of $x^2-y^2/3=1$ are $F_1,F_2$. If P lies on the hyperbola with $OP=2$, find the area of $PF_1F_2$.
?\frac72;3;\frac52;2
=S=3
:-3 3 -2.7 2.7 e~p sqrt(1+x^2/3) x -2.8 2.8 b;p -sqrt(1+x^2/3) x -2.8 2.8 b
焦距就是三角形的底。补出以原点为圆心、半径为 2 的圆。~The focal separation gives the base. Add the radius-two circle centred at O.~c=\sqrt{1+3}=2,\quad x_P^2+y_P^2=4~e 0 0 2 2 p;d -2 0 F₁ k w;d 2 0 F₂ k e
两式相减消去横坐标，四个候选点到横轴的距离相同。~Subtract the equations to eliminate the abscissa. All four points have the same distance to the horizontal axis.~\tfrac43 y_P^2=3\Rightarrow|y_P|=\tfrac32~D r sqrt(7)/2 1.5 -sqrt(7)/2 1.5 -sqrt(7)/2 -1.5 sqrt(7)/2 -1.5
任取其一作高，用底乘高的一半。~Drop the altitude from any one of the four points.~S=\frac12\cdot4\cdot\frac32=3~R g -2 0 2 0 sqrt(7)/2 1.5;u sqrt(7)/2 0 sqrt(7)/2 1.5 g;d sqrt(7)/2 1.5 P g
@20w.14 v #5 垂直向量的两个分量~Components of a perpendicular vector
向量 $a=(1,-1), b=(m+1,2m-4)$ 互相垂直，求 m。~Find m if $a=(1,-1)$ and $b=(m+1,2m-4)$ are perpendicular.
=m=5
:-2 8 -2.2 8 e~v 0 0 1 -1 b;d 1 -1 a b se;F 2*x-6 2 7 s
垂直方向斜率为 1，端点在 $y=x$ 上。灰线由 b 的两个分量消去 m 得到。~The perpendicular direction has slope 1. Eliminate m from the tip of b to obtain the grey line.~a\cdot b=0\iff(m+1)-(2m-4)=0~f x -1.5 7.7 p
解得 $m=5$，此时 b 的两个分量都等于 6。~Solving gives 5, so both components of b equal 6.~b=(6,6),\qquad 6-6=0~v 0 0 6 6 g;d 6 6 b(6,6) g nw
@20w.15 x - 从斜率找到对数曲线的切点~Locate the tangent by slope
曲线 $y=\ln x+x+1$ 有一条斜率为 2 的切线，写出方程。~Find the slope-two tangent to $y=\ln x+x+1$.
=y=2x
:0 4 -2 7~f ln(x)+x+1 .03 4 b
令导数等于已知斜率，正半轴上只有一个解。~Set the derivative equal to the given slope. There is a unique positive solution.~1/x+1=2\Rightarrow x=1~F 1/x+1 .11 4 p;u 0 2 4 2 s;d 1 2 (1,2) p
原曲线在 1 处的值也是 2，点斜式展开后常数项抵消。~The original function also has value 2 there. The constant terms cancel in point-slope form.~y-2=2(x-1)\Rightarrow y=2x~f 2*x 0 3.6 g;a 2.85 5.7 y=2x g nw
@20w.16 n #7 奇偶分组消去未知项~Split a recurrence by parity
数列满足 $a_{n+2}+(-1)^n a_n=3n-1$，$S_{16}=540$。求 $a_1$。~A sequence satisfies $a_{n+2}+(-1)^na_n=3n-1$ and $S_{16}=540$. Find $a_1$.
=a_1=7
:0 10 0 5 n~cells b 1.5 1 4 a₁ a₃ a₅ a₇ a₉ a₁₁ a₁₃ a₁₅;cells p 1.5 1 2.7 a₂ a₄ a₆ a₈ a₁₀ a₁₂ a₁₄ a₁₆
取偶数 $n=2,6,10,14$，第二行恰能两两配对，无需求 $a_2$。~Use even indices $2,6,10,14$ to pair every even term without finding $a_2$.~S_{\rm even}=5+17+29+41=92~r 1 2.2 3 3.2 p;r 3 2.2 5 3.2 p;r 5 2.2 7 3.2 p;r 7 2.2 9 3.2 p;cells p 2 2 1.4 5 17 29 41
奇数 n 对应差，依次加 $2,8,14,\ldots,38$。绿格记录每个奇数项超过首项的量。~Odd indices give differences. Add $2,8,14,\ldots,38$ successively. Green cells show offsets from term one.~a_{2j+1}-a_{2j-1}=6j-4~!0 10 0 5 n;cells b 1.5 1 4 a₁ a₃ a₅ a₇ a₉ a₁₁ a₁₃ a₁₅;cells g 1.5 1 2.7 0 2 10 24 44 70 102 140
八个偏移量相加得 392。把两行总和放回题设即可。~The eight offsets sum to 392. Recombine the two rows.~8a_1+392+92=540\Rightarrow a_1=7~t 5 1.45 8a₁+392+92=540 k 18;t 5 .58 a₁=7 g 17
`);
addBook(tex`
@20w.17 s+p - 收费高是否意味着利润高~Profit after costs and compensation
产品 A、B、C 级加工费为每件 90、50、20 元，D 级赔 50 元。甲、乙分厂每件成本分别为 25、20 元，各试做 100 件，按 A 到 D 的频数为甲 $(40,20,20,20)$，乙 $(28,17,34,21)$。① 估计两厂出 A 级品的概率。② 分别求样本平均利润，据此选厂。~Grades A, B and C earn 90, 50 and 20 per unit. Grade D incurs a penalty of 50. Costs per item are 25 at plant I and 20 at II. In 100 trials each, counts by grade are $(40,20,20,20)$ and $(28,17,34,21)$. (i) Estimate grade-A rates. (ii) Compare average profit per item and choose a plant.
=\hat p_1=0.40,\quad\hat p_2=0.28
=\bar X_1=15,\qquad\bar X_2=10~样本平均利润更高的是甲厂。~Choose plant I for its higher sample mean profit.
:0 10 -7 48 n~bars b 1 2.3 0 40 20 20 20;bars p 1.85 2.3 0 28 17 34 21;t 1.4 -3 A;t 3.7 -3 B;t 6 -3 C;t 8.3 -3 D;t 4.5 44 蓝：甲|Blue_I b;t 7.6 44 紫：乙|Violet_II p
每厂试做 100 件。用第一组柱高除以各自的总数，估计 A 级品率。~Divide the grade-A counts by their respective sample sizes.~40/100=0.40,\quad 28/100=0.28~a 1 40 40% b n;a 1.85 28 28% p ne
D 级记负收入，再对每个等级都扣除成本。两行是各等级的单位利润。~Treat grade D as negative revenue, then subtract cost from every grade. The rows show unit profits.~v_1=(65,25,-5,-75),\quad v_2=(70,30,0,-70)~!0 10 0 5 n;cells k 2 2 4 A B C D;cells b 2 2 2.7 65 25 −5:r −75:r;cells p 2 2 1.4 70 30 0 −70:r;t .6 2.7 甲|I b;t .6 1.4 乙|II p
按各自频数加权。甲总利润 1500 元，乙 1000 元。比较时统一折算成每件。~Weight by the respective counts. Totals are 1500 and 1000. Compare on a per-item basis.~\bar X_1=1500/100=15>1000/100=10=\bar X_2~!0 8 -3 20 n;B 1 0 3 15 g;B 5 0 7 10 p;t 2 -1.5 甲|I g;t 6 -1.5 乙|II p;t 2 17 15 g;t 6 12 10 p
@20w.18 tri+t - 钝角三角形的面积与角度~Area and angles with an obtuse vertex
三角形 ABC 中 $B=150^\circ$。① 若 $a=\sqrt3c,\ b=2\sqrt7$，求面积。② 若 $\sin A+\sqrt3\sin C=\sqrt2/2$，求 C。~In triangle ABC, $B=150^\circ$. (i) Find the area given $a=\sqrt3c$ and $b=2\sqrt7$. (ii) Find C if $\sin A+\sqrt3\sin C=\sqrt2/2$.
=S=\sqrt3,\qquad C=\pi/12
:-3.9 3.2 -.85 2.55 q~L b 2 0 0 0 -3 sqrt(3) 2 0;d 2 0 A k se;d 0 0 B k s;d -3 sqrt(3) C k nw;arc 0 0 .59 .59 0 5*pi/6 p
先看第一组条件。在 B 的两侧分别是长为 a、c 的边，注意余弦项为负。~In part (i) sides a and c enclose the obtuse angle, so the cosine is negative.~28=a^2+c^2-2ac\cos150^\circ=7c^2~a 1 0 c=2 b s;a -1.5 .866 a=2√3 p sw
由 $c=2$ 得 $a=2\sqrt3$。作底边延长线上的高，应用面积公式。~The lengths are $2$ and $2\sqrt3$. Drop the altitude to the extended base and use the area formula.~S=\tfrac12ac\sin B=\sqrt3~R g 0 0 2 0 -3 sqrt(3);U s 0 0 -3 0 -3 sqrt(3)
第二问中 $A+C=30^\circ$。用 $30^\circ-C$ 代入，合并为一个平移后的余弦。~Now $A+C=30^\circ$. Substitute $30^\circ-C$ and combine the terms into a shifted cosine.~\tfrac12\cos C+\tfrac{\sqrt3}2\sin C=\cos(C-\pi/3)~!-.05 .65 .4 1 xy C y;f cos(x-pi/3) 0 pi/6 b;b 0 pi/6 b
$0<C<\pi/6$，蓝线严格递增，只与水平线相交一次。对应 $C-\pi/3=-\pi/4$。~On $0<C<\pi/6$ the blue curve rises strictly and intersects the level only once. Here $C-\pi/3=-\pi/4$.~C=\pi/3-\pi/4=\pi/12~l 0 sqrt(2)/2 .63 sqrt(2)/2 p;d pi/12 sqrt(2)/2 π/12 g n;u pi/12 .4 pi/12 sqrt(2)/2 g
@20w.20 x+i - 指数曲线与过定点的直线~An exponential and a pivoting line
$f(x)=e^x-a(x+2)$。① $a=1$ 时讨论单调性。② 若有两个零点，求 a 的取值范围。~Let $f(x)=e^x-a(x+2)$. (i) Describe the monotonicity for $a=1$. (ii) For which a are there two zeros?
=a=1:\ f\searrow(-\infty,0),\quad f\nearrow(0,\infty)
=a>1/e
:-4 2.4 -2 4~f exp(x)-x-2 -4 2.4 b
$a=1$ 时导数为 $e^x-1$，零点左侧为负，右侧为正。~At $a=1$ the derivative is $e^x-1$, negative left of zero and positive to its right.~f'(x)=e^x-1,\quad f(0)=-1~f exp(x)-1 -4 1.6 p;d 0 -1 min=−1 b s;d 0 0 0 p
第二问可以看 $y=e^x$ 与过 $(-2,0)$ 的直线的交点。若 $a\le0$，原函数导数恒正，不可能两次过零。~For part (ii) compare $e^x$ with a line through $(-2,0)$. If $a\le0$, the derivative of the difference is positive and two crossings are impossible.~a\le0\Rightarrow e^x-a>0~!-4 2 -1 3.8;f exp(x) -4 1.7 b;d -2 0 P k s;f -.4*(x+2) -4 1 s
$a>0$ 时导数仅在 $\ln a$ 为零，先减后增且两端都趋向正无穷。恰有两根等价于最低点严格低于横轴。~For positive a, the difference falls then rises with a single minimum at $\ln a$ and tends to positive infinity at both ends. It needs a strictly negative minimum.~f(\ln a)=-a(1+\ln a)<0~f (x+2)/exp(1) -3.5 2 r;d -1 1/exp(1) a=1/e r nw
临界直线在 $x=-1$ 相切，只有一个交点。增大斜率至 $a>1/e$ 时产生两交点。图取 $a=1$。~The threshold gives tangency at $x=-1$, only one contact. Larger slopes give two intersections. The drawing uses $a=1$.~\ln a>-1\Rightarrow a>e^{-1}~f x+2 -2 1.8 g;d -1.8414057 .1585943 - g;d 1.146193 3.146193 - g
`);
addBook(tex`
@20s.1 set C 合并两个区间~Merge two intervals
$A=[1,3]$，$B=(2,4)$，求 $A\cup B$。~Find $A\cup B$ for $A=[1,3]$ and $B=(2,4)$.
?(2,3];[2,3];[1,4);(1,4)
=A\cup B=[1,4)
:0 5 0 5 n~w 1 3 4 [] b 1 3;t .45 4 A b;w 2 4 2.55 () p 2 4;t .45 2.55 B p
两个区间在 $2<x\le3$ 有重叠，合起来不会留下空隙。~Their overlap $2<x\le3$ means there is no gap in the union.~A\cap B=(2,3]~r 2 2.2 3 4.3 g
并集只需满足其中一个条件。1 包含在 A 内，4 两边都取不到。~A union requires membership in at least one set. A includes 1, but neither set includes 4.~1\le x<4~w 1 4 1 [) g 1 4;t .46 1 A∪B g
@20s.2 z D 商对应一次直角旋转~A quotient as a quarter-turn
计算 $\frac{2-i}{1+2i}$。~Evaluate $(2-i)/(1+2i)$.
?1;-1;i;-i
=\frac{2-i}{1+2i}=-i
:-2.7 2.7 -2.4 2.65 c~v 0 0 1 2 b;d 1 2 1+2i b;v 0 0 2 -1 p;d 2 -1 2−i p se
两向量等长且垂直。从分母到分子要顺时针转 $90^\circ$。~The vectors are equal in length and perpendicular. The denominator turns clockwise through a right angle to reach the numerator.~(1,2)\cdot(2,-1)=0~arc 0 0 1 1 1.1071487 -.4636476 g;E 0 0 sqrt(5) sqrt(5) s
顺时针转直角等于乘 $-i$。直接相乘验证。~A clockwise quarter-turn multiplies by $-i$. Verify by multiplication.~(-i)(1+2i)=2-i~v 0 0 0 -1 g;d 0 -1 −i g sw
@20s.3 p C 志愿者分到三个场馆~Assign volunteers to three venues
6 名同学各去一个场馆，甲、乙、丙分别要 1、2、3 人。有多少种安排？~Assign six students to three labelled venues needing one, two and three people. How many assignments are possible?
?120;90;60;30
=N=60
:0 10 0 5 n~cells b 2.5 1 4 1 2 3 4 5 6
先给只需一人的甲场馆选人，有六种。图中固定一个例子。~Choose the single volunteer for venue A in six ways. The picture fixes an example.~\binom61=6~r 2 3.5 3 4.5 p;v 2.5 3.4 2.5 2.2 p;t 2.5 1.6 甲|A p
在余下五人中无序选两人去乙。~Choose an unordered pair from the remaining five for B.~\binom52=10~r 3 3.5 5 4.5 r;v 4 3.4 4 2.2 r;t 4 1.6 乙|B r
其余三人自动去丙。场馆有区别，同一场馆内不用排队。~The remaining three go to C. Venues are distinct, with no ordering within each venue.~\binom61\binom52\binom33=60~r 5 3.5 8 4.5 g;v 6.5 3.4 6.5 2.2 g;t 6.5 1.6 丙|C g;t 5 .56 6×10×1=60 g 17
@20s.5 set+p C 两种运动都喜欢的比例~Overlap in sports preferences
某校 96% 的学生至少喜欢足球或游泳之一，喜欢足球和游泳的比例分别为 60% 和 82%。求两项都喜欢的比例。~At a school 96% like football or swimming or both. The individual percentages are 60% and 82%. What percentage like both?
?62\%;56\%;46\%;42\%
=P(F\cap S)=46\%
:0 100 0 5 n~r 0 1 100 4 s;t 50 4.5 100% k
把全校看成 100 份，蓝条表示喜欢足球的 60 份。~Take 100 units for the school. The blue bar covers the 60 who like football.~P(F)=0.60~B 0 2.9 60 3.8 b;t 30 3.35 60% k
游泳占 82 份，两条合起来只能覆盖 96 份。~Swimming takes 82 units. The union can span only 96.~P(F\cup S)=0.96~B 14 1.25 96 2.15 p;t 55 1.7 82% k;u 96 .8 96 4 k
重叠的部分被加了两次，减去并集便得到它。~Adding counts the overlap twice. Subtract the union to obtain the intersection.~60\%+82\%-96\%=46\%~r 14 .95 60 4 g;t 37 2.5 46% g 17;u 14 .95 14 4 g;u 60 .95 60 4 g
@20s.6 app+x B 指数模型的翻倍时间~Doubling time in an exponential model
原题用早期累计病例指数模型 $I(t)=e^{rt}$，并给出近似式 $R_0=1+rT$。取 $R_0=3.28,\ T=6$ 天，$\ln2\approx0.69$。按题设模型，累计数量翻倍约需几天？~The exam models an early cumulative case count by $I(t)=e^{rt}$ and uses $R_0\approx1+rT$. Take $R_0=3.28$, $T=6$ days and $\ln2\approx0.69$. What doubling time in days does this model give?
?1.2;1.8;2.5;3.5
=\Delta t\approx1.8~仅按试卷给定的近似模型计算。~This estimate applies to the stipulated model only.
:0 4.8 0 6.2 xy t I~d 0 1 1 b
用给定关系先还原指数中的常数。~Recover the exponential growth constant from the stated relation.~r=(3.28-1)/6=0.38~f exp(.38*x) 0 4.75 b
比较相隔 $\Delta t$ 的两次数量，起点 t 在比值里消去。~Compare two values separated by $\Delta t$. The starting time cancels.~I(t+\Delta t)/I(t)=e^{0.38\Delta t}=2~u 0 2 1.82407 2 r;d 1.82407 2 2 r nw;d 3.64814 4 4 p
取自然对数。图中从 1 到 2、再从 2 到 4 的水平间隔相同。~Take natural logarithms. The horizontal spans from 1 to 2 and from 2 to 4 are equal.~\Delta t=\ln2/0.38\approx1.8~v 0 .49 1.82407 .49 g;v 1.82407 .49 3.64814 .49 g;u 1.82407 .49 1.82407 2 g;u 3.64814 .49 3.64814 4 g
@20s.7 v+geo A 六边形内部的投影范围~Project the interior of a hexagon
边长 2 的正六边形 ABCDEF 内部有动点 P。求 $\overrightarrow{AP}\cdot\overrightarrow{AB}$ 的取值范围。~P lies strictly inside regular hexagon ABCDEF of side 2. Find the range of $\overrightarrow{AP}\cdot\overrightarrow{AB}$.
?(-2,6);(-6,2);(-2,4);(-4,6)
=(-2,6)
:-1.8 3.8 -1.3 4.2 q~R b 0 0 2 0 3 sqrt(3) 2 2*sqrt(3) 0 2*sqrt(3) -1 sqrt(3);d 0 0 A k sw;d 2 0 B k se;d 3 sqrt(3) C k e;d -1 sqrt(3) F k w
取 A 为原点，AB 为正横轴。点积只取决于 P 的横坐标。~Place A at the origin with AB horizontal. Only the horizontal coordinate of P contributes.~\overrightarrow{AB}=(2,0),\quad \overrightarrow{AP}=(x,y)~v 0 0 2 0 b;v 0 0 1.4 2.15 r;d 1.4 2.15 P r;u 1.4 2.15 1.4 0 r
两侧各多出半个边长，最左点 F 横坐标为 $-1$，最右点 C 为 3。P 不能到达边界。~Each sloping side extends the span by half a side length. The extreme abscissae are $-1$ and 3, both excluded.~ -1<x<3~u -1 1.732 -1 -.78 s;u 3 1.732 3 -.78 s;w -1 3 -.78 () p −1 3
把投影长度乘以向量 AB 的模，开区间仍然不含端点。~Multiply the signed projection by the length of AB. Both endpoints stay open.~\overrightarrow{AP}\cdot\overrightarrow{AB}=2x\in(-2,6)~l 0 0 1.4 0 g 4;t 1 3 −2<2x<6 g 17
@20s.8 x+i D 奇函数的符号与平移~Shift the signs of an odd function
实数上的奇函数 $f$ 在负半轴严格递减，且 $f(2)=0$。求 $xf(x-1)\ge0$ 的解集。图取一条符合条件的示意曲线。~An odd function on the real line decreases strictly on the negative half-line and satisfies $f(2)=0$. Solve $xf(x-1)\ge0$. The graph is one admissible example.
?[-1,1]\cup[3,\infty);[-3,-1]\cup[0,1];[-1,0]\cup[1,\infty);[-1,0]\cup[1,3]
=[-1,0]\cup[1,3]
:-4 5 -3 3~f -x-2 -4 0 b;o 0 -2 - b
奇性给出 $f(-2)=f(0)=0$。负半轴递减，绕原点反射得到正半轴的符号。原点不一定连续。~Oddness gives zeros at $-2$ and 0. Use strict decrease on the left and reflect through the origin. Continuity at zero is not assumed.~f(u)\ge0\iff u\le-2\ \text{or}\ 0\le u\le2~f 2-x 0 5 b;o 0 2 - b;d 0 0 0 k;d -2 0 −2 k s;d 2 0 2 k s
改成 $f(x-1)$，整条图向右移 1，三个零点也随之移动。~Replacing the input by $x-1$ moves the graph one unit right. All three zeros move with it.~x-1\in\{-2,0,2\}\iff x\in\{-1,1,3\}~!;f -x-1 -4 1 p;f 3-x 1 5 p;o 1 -2 - p;o 1 2 - p;d -1 0 −1 k s;d 1 0 1 k s;d 3 0 3 k s
当 $x<0$ 需要 $f(x-1)\le0$，$x=0$ 也必满足。~For negative x the shifted value must be nonpositive. Zero works automatically.~ -1\le x\le0~b -1 0 r;w -1 0 0 [] r
当 $x>0$ 只保留 $f(x-1)\ge0$ 的部分。与前段合并。~For positive x retain nonnegative shifted values. Combine the two intervals.~x\in[-1,0]\cup[1,3]~b 1 3 g;w 1 3 0 [] g
@20s.9 o+c ACD 二次曲线怎样退化~When a conic degenerates
判断 $C:mx^2+ny^2=1$ 的下列说法，可多选。~Select all true statements for $C:mx^2+ny^2=1$.
?$m>n>0$ 时是焦点在纵轴的椭圆~If $m>n>0$, the ellipse has a vertical focal axis;$m=n>0$ 时圆半径为 $\sqrt n$~If $m=n>0$, the radius is $\sqrt n$;$mn<0$ 时为双曲线，渐近线 $y=\pm\sqrt{-m/n}\,x$~If $mn<0$, the hyperbola has asymptotes $y=\pm\sqrt{-m/n}\,x$;$m=0,n>0$ 时为两条直线~If $m=0,n>0$, it is a pair of lines
=\mathrm{A,\ C,\ D}
:-3.3 3.3 -2.65 2.65 e~a 0 0 mx²+ny²=1 k n
A 中较小的系数对应较大的半轴，焦点在纵轴。图取 $m=1,n=1/4$。~For A the smaller coefficient gives the longer semiaxis. The foci are vertical. Here $m=1,n=1/4$.~1/\sqrt m<1/\sqrt n~!;e 0 0 1 2 b;D p 0 sqrt(3) 0 -sqrt(3);u 0 -2 0 2 p
B 把半径写反了。取 $m=n=4$，半径应为 $1/2$。~B inverts the radius incorrectly. At $m=n=4$ it is $1/2$.~x^2+y^2=1/n\Rightarrow R=1/\sqrt n~!;e 0 0 .5 .5 b;l 0 0 .5 0 r;a .25 0 1/2 r n;E 0 0 2 2 s
C 两系数异号。令二次项之和为零就得渐近线。~C has coefficients of opposite signs. Set the homogeneous quadratic to zero for the asymptotes.~mx^2+ny^2=0\Rightarrow y=\pm\sqrt{-m/n}\,x~!;p sqrt(1+x^2) x -2.8 2.8 b;p -sqrt(1+x^2) x -2.8 2.8 b;F x -3 3 p;F -x -3 3 p
D 中横坐标自由，纵坐标只有两值，图中取 $n=1$。~For D the horizontal coordinate is free and the vertical coordinate has two values. The picture uses $n=1$.~y=\pm1/\sqrt n~!;l -3.2 1 3.2 1 g;l -3.2 -1 3.2 -1 g;a 1.6 1 y=1 g n;a 1.6 -1 y=−1 g s
`);
addBook(tex`
@20s.10 t BC 同一条曲线的正弦和余弦写法~Two forms of the same wave
图中 $y=\sin(\omega x+\varphi)$ 在 $x=\pi/6$ 处向下过零，下一次过零为 $x=2\pi/3$。哪些表达式与它相同？~The graph of $y=\sin(\omega x+\varphi)$ crosses downwards at $x=\pi/6$. Its next zero is $2\pi/3$. Which expressions give the same function?
?\sin(x+\pi/3);\sin(\pi/3-2x);\cos(2x+\pi/6);\cos(5\pi/6-2x)
=\sin(\pi/3-2x)=\cos(2x+\pi/6)
:-.9 3.66 -1.6 1.55~f cos(2*x+pi/6) -.9 3.66 b;d pi/6 0 π/6 b ne;d 2*pi/3 0 2π/3 b nw
相邻零点间隔是半个周期，所以图中一周期为 $\pi$。A 的周期为 $2\pi$。~Consecutive zeros are half a period apart, giving a period of $\pi$. Option A instead has period $2\pi$.~\tfrac T2=\tfrac{2\pi}3-\tfrac\pi6=\tfrac\pi2~v pi/6 -1.26 2*pi/3 -1.26 g;F sin(x+pi/3) -.86 3.66 s
看 $x=0$ 处的高度为正，D 在此处为负，可排除。~The graph is positive at zero whereas D is negative there.~\cos(5\pi/6)=-\sqrt3/2<0~^F cos(5*pi/6-2*x) -.9 3.66 r;d 0 sqrt(3)/2 - b;d 0 -sqrt(3)/2 D r w
B 在第一个标记点相位为零且向下穿过横轴，频率也吻合。利用余角关系，C 与 B 恒等。~B has the required frequency and downward zero. The cofunction identity shows that C coincides with B.~\sin(\pi/3-2x)=\cos(\pi/6+2x)~^F sin(pi/3-2*x) -.9 3.66 g 4;a 1.4 -.96 B=C g s
@20s.11 i+x ABD 定和条件下的四个不等式~Four bounds with a fixed sum
$a,b>0,\ a+b=1$，选择所有恒真的不等式。~For $a,b>0$ with $a+b=1$, choose every inequality that always holds.
?a^2+b^2\ge\frac12;2^{a-b}>\frac12;\log_2a+\log_2b\ge-2;\sqrt a+\sqrt b\le\sqrt2
=\mathrm{A,\ B,\ D}
:-.08 1.1 0 1.2 xy a y~u 1 0 1 1.15 s
令 $b=1-a$，$0<a<1$。配方得 A 成立，等号在中点。~Set $b=1-a$ on the open unit interval. Complete the square. A is true with equality at the midpoint.~a^2+b^2=2(a-1/2)^2+1/2~f x^2+(1-x)^2 0 1 b;o 0 1 - b;o 1 1 - b;d .5 .5 min=1/2 g s
B 中 $a-b=2a-1>-1$，指数函数严格递增，左端空心，所以严格大于成立。~In B the exponent is strictly above $-1$. The excluded left endpoint makes the lower bound strict.~2^{a-b}>2^{-1}=1/2~!-.1 1.1 0 2.3 xy a y;f 2^(2*x-1) 0 1 b;o 0 .5 1/2 r;o 1 2 - b;u 0 .5 1 .5 r
C 方向写反。乘积至多为 $1/4$，除中点外对数和更小。~C reverses the bound. The product is at most $1/4$, so the log sum is smaller away from the midpoint.~\log_2(ab)\le\log_2(1/4)=-2~!-.1 1.1 -6.5 -1 xy a y;f ln(x*(1-x))/ln(2) .007 .993 r;d .5 -2 max=−2 r n;u 0 -2 1 -2 k
D 两边均正，平方比较。由 $ab\le1/4$ 得上界，故选 A、B、D。~Both sides of D are positive. Square and use $ab\le1/4$ to obtain the bound. A, B and D hold.~(\sqrt a+\sqrt b)^2=1+2\sqrt{ab}\le2~!-.1 1.1 .8 1.6 xy a y;f sqrt(x)+sqrt(1-x) 0 1 g;d .5 sqrt(2) √2 g n;u 0 sqrt(2) 1 sqrt(2) k;o 0 1 - g;o 1 1 - g
@20s.12 p+x AC 信息熵与合并事件~Entropy and merging outcomes
离散变量 X 有 n 个可能值，概率 $p_i>0$ 且总和为 1，$H(X)=-\sum p_i\log_2p_i$。当 $n=2m$ 时，把首尾依次配对，令 $P(Y=j)=p_j+p_{2m+1-j}$，$1\le j\le m$。选出正确说法。~X has n outcomes with positive probabilities $p_i$ summing to 1. Set $H(X)=-\sum p_i\log_2p_i$. For $n=2m$, pair extremes to form $P(Y=j)=p_j+p_{2m+1-j}$ for $1\le j\le m$. Which claims hold?
?$n=1$ 时 $H(X)=0$~For $n=1$, $H(X)=0$;$n=2$ 时熵随 $p_1$ 增大而增大~For $n=2$, entropy increases throughout with $p_1$;等概率时熵随 n 增大而增大~For equiprobable outcomes entropy increases with n;配对后 $H(X)\le H(Y)$~After pairing, $H(X)\le H(Y)$
=\mathrm{A,\ C}
:0 1.05 0 1.25 xy p H~d 1 0 p=1 b nw
只有一个可能值时没有不确定性。A 正确。~A single possible outcome leaves no uncertainty. A is true.~H=-1\log_2 1=0~l 0 0 1 0 g 3;a .55 0 H=0 g n
二元熵在 $p,1-p$ 互换时不变。从 0.5 再增到 0.75，熵反而下降，B 错。~Binary entropy is symmetric in $p,1-p$. Increasing from 0.5 to 0.75 lowers it, refuting B.~H(1/2)=1>H(3/4)\approx0.811~!-.08 1.08 -.1 1.25 xy p H;f -(x*ln(x)+(1-x)*ln(1-x))/ln(2) .0001 .9999 b;d .5 1 1 b n;d .75 .811278 0.811 r se
等概率时 n 项完全相同，可化成严格递增的对数，C 正确。~Equal probabilities give n identical terms, reducing to an increasing logarithm. C is true.~H=-n\frac1n\log_2\frac1n=\log_2 n~!0 9 -.2 3.6 xy n H;seq b 1 1 0 0 1 1.584963 2 2.321928 2.584963 2.807355 3;F ln(x)/ln(2) 1 8 g
用两个等概率结果作反例。配对后只剩一个结果，熵从 1 降到 0，D 错。~Pair two equally likely outcomes. Only one outcome remains, so entropy falls from 1 to 0. D is false.~n=2:\quad H(X)=1>0=H(Y)~!0 10 0 5 n;cells b 2 2 3.65 1/2 1/2;v 2 3.15 6.5 2.6 p;v 4 3.15 6.5 2.6 p;cells g 7.5 2 2.6 1;t 3 1.4 H(X)=1 b;t 7.5 1.4 H(Y)=0 g
@20s.13 o #16/3 抛物线焦点弦的长度~Length of a focal chord
过抛物线 $y^2=4x$ 焦点作斜率为 $\sqrt3$ 的直线，交点 A、B 间的距离是多少？~A line of slope $\sqrt3$ through the focus of $y^2=4x$ cuts it at A and B. Find the chord length.
=AB=16/3
:-1.75 4.5 -2.55 4.65 e~p x^2/4 x -2.65 4.6 b
焦点为 $(1,0)$，写出直线并代回抛物线方程。~The focus is $(1,0)$. Substitute the line through it into the parabola.~y=\sqrt3(x-1)\Rightarrow3x^2-10x+3=0~f sqrt(3)*(x-1) -.36 3.65 r;d 1 0 F r se
两交点的横坐标和为 $10/3$。用准线 $x=-1$ 表示两条焦半径。~The abscissae sum to $10/3$. Use the directrix $x=-1$ to measure both focal distances.~AF=x_A+1,\quad BF=x_B+1~u -1 -2.3 -1 4.55 k;d 3 2*sqrt(3) A b;d 1/3 -2/sqrt(3) B b sw;u -1 2*sqrt(3) 3 2*sqrt(3) g;u -1 -2/sqrt(3) 1/3 -2/sqrt(3) g
焦点位于两交点之间，所以两段之和正是弦长。~F lies between A and B. Add the two segments for the chord length.~AB=AF+BF=\tfrac{10}3+2=\tfrac{16}3~l 1/3 -2/sqrt(3) 3 2*sqrt(3) g 4;a 2 1.732 16/3 g e
@20s.14 n+set - 两列数的公共节拍~Common terms of two sequences
将 $2n-1$ 与 $3n-2$ 的公共项由小到大排列为 $a_n$。求前 n 项和。~List the common terms of $2n-1$ and $3n-2$ in increasing order as $a_n$. Find their first n terms' sum.
=S_n=n(3n-2)
:0 20 0 5 n~t 10 4.65 2n−1 b;cells b 1 1 3.9 1 - 3 - 5 - 7 - 9 - 11 - 13 - 15 - 17 - 19;t 10 3 3n−2 p;cells p 1 1 2.25 1 - - 4 - - 7 - - 10 - - 13 - - 16 - - 19
两列都从 1 开始，公差分别为 2 和 3。减去 1 后，公共项必须能被 2 和 3 同时整除。~Both start at 1 with steps 2 and 3. Subtract 1 and common terms must be divisible by both 2 and 3.~\operatorname{lcm}(2,3)=6~r .52 1.84 1.48 4.31 g;r 6.52 1.84 7.48 4.31 g;r 12.52 1.84 13.48 4.31 g;r 18.52 1.84 19.48 4.31 g
公共项每隔 6 出现一次，首项仍是 1。~A common term occurs every six units, with first term 1.~a_n=1+6(n-1)=6n-5~cells g 1 1 .87 1 - - - - - 7 - - - - - 13 - - - - - 19
首尾配对，用首末两项的平均值乘项数。~Pair the ends, then multiply their average by the number of terms.~S_n=n\frac{1+6n-5}2=3n^2-2n~!0 6 0 68 xy n Sₙ;seq g 1 1 0 1 8 21 40 65;d 4 40 S₄=40 g nw
@20s.15 geo+c #(4+5*pi/2) 切线定位圆心，分割阴影~Locate a centre and split the shading
如图，矩形 DEFG 中 $EF=12,DE=2$。A 到 DE、EF 距离均为 7。圆弧 AB 与 AG、BC 分别相切于 A、B，$BC\perp DG,\ BH\parallel DG,\ H\in AG$。圆心 O 也是半径 1 的圆孔中心，$\tan\angle ODC=3/5$。求 BH 上方零件的阴影面积，单位 $\mathrm{cm}^2$。~In rectangle DEFG, $EF=12,DE=2$. A is 7 from both DE and EF. Arc AB is tangent to AG at A and BC at B. Also $BC\perp DG$, $BH\parallel DG$, $H\in AG$. The arc and the radius-one hole share centre O, with $\tan\angle ODC=3/5$. Find the shaded area above BH in square centimetres.
=S=4+\frac{5\pi}2\ \mathrm{cm}^2
:-1.5 13.4 -1.25 9.2 q~special part20 base
以 E 为原点，以 EF 为横轴。A 和 G 的坐标给出切线 AG 的斜率为 $-1$，半径 OA 所在直线为 $y=x$。~Use E as origin and EF as horizontal axis. A and G give tangent slope $-1$, so radius OA lies on $y=x$.~A=(7,7),\quad G=(12,2),\quad O=(u,u)~L r 5 5 7 7 12 2;u 7 7 7 0 p;u 7 7 0 7 p
连接 DO。相对 D，O 的高度差为 $u-2$，水平差为 u，解出圆心和外半径。~Draw DO. From D to O the rise is $u-2$ and the run is u. Solve for the centre and outer radius.~\frac{u-2}{u}=\frac35\Rightarrow O=(5,5),\quad OA=2\sqrt2~l 0 2 5 5 g;u 5 2 5 5 g;arc 0 2 1.55 1.55 0 .54042 g
BH 经过圆心，把阴影补为扇形 OAB 和三角形 OAH。半径 OA 与水平线成 $45^\circ$，故扇形圆心角为 $135^\circ$。~BH passes through O. Split at radius OA. Its angle with the horizontal is $45^\circ$, so the sector angle is $135^\circ$.~S_{\rm sector}=\tfrac12(2\sqrt2)^2\cdot\tfrac{3\pi}4=3\pi~special part20 sector
OAH 为等腰直角三角形，两直角边都为 $2\sqrt2$。圆孔在 BH 上方只有一半。~OAH is an isosceles right triangle with legs $2\sqrt2$. Only half the hole is above BH.~S=3\pi+\tfrac12(2\sqrt2)^2-\tfrac\pi2=4+\tfrac{5\pi}2~special part20 triangle
`);
addBook(tex`
@20s.17 tri+t - 三个补充条件，哪些能成三角形~Three optional conditions for a triangle
在 $\triangle ABC$ 中边 $a,b,c$ 分别对角 $A,B,C$。已知 $\sin A=\sqrt3\sin B,\ C=\pi/6$。从 ① $ac=\sqrt3$、② $c\sin A=3$、③ $c=\sqrt3 b$ 任选一条，判断三角形是否存在。若存在则求 c，若不存在则解释原因。~In triangle ABC, sides $a,b,c$ oppose $A,B,C$. Given $\sin A=\sqrt3\sin B$ and $C=\pi/6$, choose one further condition. Decide whether a triangle exists, then find c or explain the impossibility. ① $ac=\sqrt3$ ② $c\sin A=3$ ③ $c=\sqrt3 b$.
=\text{(1)}\ c=1,\qquad \text{(2)}\ c=2\sqrt3
=\text{(3)}\ c=b\ne\sqrt3 b~第三种不存在。考试任选一条，这里演示三条。~The third is impossible. The exam requires only one case. All three are shown here.
:-.55 2.23 -.6 1.4 q~L b 1 0 0 0 1.5 sqrt(3)/2 1 0;arc 0 0 .38 .38 0 pi/6 p;d 0 0 C k w;d 1 0 A k s;d 1.5 sqrt(3)/2 B k ne;a .5 0 b s s;a .75 .433 a s nw;a 1.25 .433 c s se
先用公共条件定形。正弦定理给出边之比，再在 C 处用余弦定理，得到两条等边。~First fix the shape. Apply the sine rule to get the ratio, then the cosine rule at C to find two equal sides.~a=\sqrt3 b,\quad c^2=3b^2+b^2-3b^2=b^2~L g 0 0 1 0 1.5 sqrt(3)/2;l .5 -.07 .5 .07 g;l 1.19 .468 1.31 .398 g
于是 $B=C$，确定 A。固定形状后，题设只会改变尺寸或引起矛盾。~Now $B=C$, fixing A. Each extra condition sets the scale or contradicts the shape.~B=\frac\pi6,\quad A=\frac{2\pi}3,\quad \sin A=\frac{\sqrt3}2~arc 1 0 .26 .26 pi/3 pi r;arc 1.5 sqrt(3)/2 .32 .32 7*pi/6 4*pi/3 p
选 ① 时把 $a=\sqrt3 c$ 代回，边长取正根。~For ① insert $a=\sqrt3 c$ and take a positive length.~\sqrt3 c^2=\sqrt3\Rightarrow c=1~!-.7 6 -1 3.9 q;L b 0 0 1 0 1.5 sqrt(3)/2 0 0;d 1.25 .433 ①_c=1 b e
选 ② 时用刚才求出的正弦。绿色三角形与蓝色三角形相似。~For ② insert the sine just found. The green triangle is similar to the blue one.~c=\frac3{\sin A}=2\sqrt3~L g 0 0 2*sqrt(3) 0 3*sqrt(3) 3 0 0;d 2.598 1.5 ②_c=2√3 g nw
选 ③ 时，把要求的 c 和公共条件确定的 c 放在一起比。因为 $b>0$，两者不相等。~For ③ compare the required c with the common shape. They cannot match since $b>0$.~b=c=\sqrt3 b\Rightarrow b=0\quad(\times)~!-.4 2.35 -.3 2.2 n;w 0 1 1.4 [] g 0 c=b;w 0 sqrt(3) .5 [] r 0 c=√3b;u 1 .3 1 1.6 g
@20s.18 n - 从中间项向两侧找公比~Find a ratio from the middle term
等比数列的公比 $q>1$，$a_2+a_4=20,\ a_3=8$。求 $a_n$ 及 $S_n=\sum_{k=1}^n(-1)^{k-1}a_ka_{k+1}$。~A geometric sequence has $q>1$, $a_2+a_4=20$ and $a_3=8$. Find $a_n$ and $S_n=\sum_{k=1}^n(-1)^{k-1}a_ka_{k+1}$.
=a_n=2^n,\qquad S_n=\frac85[1-(-4)^n]
:0 5 -.3 3.6 n~cells b 1 1.5 1.8 8/q 8 8q;t 1 2.6 a₂ k;t 2.5 2.6 a₃ k;t 4 2.6 a₄ k
从第三项往左除、往右乘。解出的两根互为倒数，舍去小于 1 的根。~Divide to move left, multiply to move right. Reject the reciprocal root below one.~8/q+8q=20\Rightarrow(2q-1)(q-2)=0,\quad q=2~cells g 1 1.5 .75 4 8 16
第三项向前退两步得到首项。图上每一项都翻倍。~Step back twice from the third term. Each term doubles.~a_1=8/4=2,\qquad a_n=2\cdot2^{n-1}=2^n~!0 5.8 -4 36 xy n aₙ;seq b 1 1 0 2 4 8 16 32;d 3 8 8 g nw
把符号也放进新数列，两个相邻因子各乘 2，同时变号。~Include the sign in the new sequence. Both factors double and the sign flips.~b_k=(-1)^{k-1}2^{2k+1}=8(-4)^{k-1}~!0 4.8 -610 270 xy k bₖ;bars b 1 1 0 8 -32:r 128 -512:r
把和乘以 $-4$，错开一格，相减后中间各项抵消。~Multiply the sum by $-4$ to shift it one place. Subtraction cancels the middle terms.~5S_n=S_n-(-4)S_n=8-8(-4)^n~!0 7 0 4 n;cells b 1 1 2.8 8:g −32 128 … bₙ;cells p 1 1 1.9 - −32 128 … bₙ bₙ₊₁:r;cells s 1 1 .9 8:g 0 0 … 0 −bₙ₊₁:r
@20s.19 s+p+app - 两项污染指标是否有关~Are the two pollutant levels associated?
随机选取 100 天。PM2.5 分组上界依次为 35、75、115，$\mathrm{SO}_2$ 为 50、150、475（从 0 起，分界归前组，单位 $\mu\mathrm g/\mathrm m^3$）。按前者为行、后者为列，天数见图。估计两者分别不超过 75、150 的联合概率。按这两个界限作 $2\times2$ 表，判断能否在 99% 把握下认为有关。临界值为 6.635。~For 100 random days the PM2.5 rows have upper limits 35, 75, 115 and the $\mathrm{SO}_2$ columns 50, 150, 475 in $\mu\mathrm g/\mathrm m^3$. Bins start at 0 and include their upper endpoint. Use the grid to estimate the probability that both levels are at most 75 and 150 respectively. Regroup at these cutoffs into a $2\times2$ table and test for association at 1% using the critical value 6.635.
=\hat p=0.64,\quad\begin{pmatrix}64&16\\10&10\end{pmatrix}
=K^2\approx 7.484>6.635~按题设检验，两项浓度的分组有统计关联。~The test provides evidence of association between the two categories.
%关联不能直接说明一种污染物导致另一种污染物。~Association does not establish causation.
:0 5 0 5 n~t 1 4 PM₂.₅╲SO₂ k 13 1.3;cells p 2 1 4 [0,50] (50,150] (150,475];cells k 1 1 3 [0,35] 32 18 4;cells k 1 1 2 (35,75] 6 8 12;cells k 1 1 1 (75,115] 3 7 10
同时满足两个上限的日期落在左上四格。频数除以总天数即可估计联合概率。~Days meeting both limits are the four top-left counts. Divide their sum by the number of days.~\hat p=\frac{32+18+6+8}{100}=0.64~r 1.51 1.53 3.49 3.47 g
保留两条分界线，其余区域分别合并。右上是 $4+12$，左下是 $3+7$。~Keep the two cutoffs and merge the other regions. The upper right is $4+12$ and the lower left is $3+7$.~(a,b,c,d)=(64,16,10,10)~l 3.5 .62 3.5 4.4 r;l .5 1.5 4.5 1.5 r
核对行列合计，分母取四个边际合计的乘积。~Check the row and column totals. Their product is the denominator.~K^2=\frac{100(64\cdot10-16\cdot10)^2}{80\cdot20\cdot74\cdot26}\approx7.484~!;t 1 4 PM₂.₅╲SO₂ k 13 1.3;cells p 2 1 4 ≤150 >150 Σ;cells k 1 1 3 ≤75 64:g 16 80:p;cells k 1 1 2 >75 10 10 20:p;cells p 1 1 1 Σ 74 26 100
检验值在 1% 临界值右侧，拒绝两者独立的假设。~The statistic lies to the right of the 1% threshold. Reject independence.~7.484>6.635~!0 10 -1 2 n;w .2 6.635 0 -) s 0 6.635;w 6.635 9.7 0 [- r;t 8.2 1.38 拒绝域|Rejection_region r 14 3.3;v 7.484 1 7.484 .06 g;d 7.484 0 7.484 g s
`);
addBook(tex`
@20s.21 x+i - 切线三角形与恒成立的参数~Tangent triangle and a global bound
设 $f(x)=ae^{x-1}-\ln x+\ln a$。① $a=e$ 时，求 $x=1$ 处的切线与两坐标轴所围三角形的面积。② 若定义域上恒有 $f(x)\ge1$，求 a 的范围。~Let $f(x)=ae^{x-1}-\ln x+\ln a$. For $a=e$, find the area cut off by the tangent at $x=1$ and the two axes. Then find all a for which $f(x)\ge1$ on its entire domain.
=S=\frac2{e-1},\qquad a\in[1,+\infty)
!先在全称命题中取一个好算的 x，再单独验证边界参数。~Test one convenient x, then check that the boundary value of a works everywhere.
:-2 2.12 -1 7~f exp(x)-ln(x)+1 .005 2.12 b;d 1 e+1 P b nw
第一问中 $\ln e=1$。算点和斜率，过 P 作切线。~For part one $\ln e=1$. Compute the point and slope, then draw the tangent at P.~f(1)=e+1,\quad f'(1)=e-1,\quad y=(e-1)x+2~f (e-1)*x+2 -1.75 2 r;u 1 0 1 e+1 b
在两轴上分别令 y 或 x 为零。负的横截距取绝对值得到底。~Set y or x to zero. The base is the magnitude of the negative intercept.~S=\frac12\cdot\frac2{e-1}\cdot 2=\frac2{e-1}~R g 0 0 -2/(e-1) 0 0 2;d -2/(e-1) 0 −2/(e−1) g s;d 0 2 2 g w
第二问中 $a>0$。只看 $x=1$ 就有必要条件，图中横轴改为 a。$a+\ln a$ 严格递增，且在 1 处等于 1。~For the second part $a>0$. Test $x=1$. Now plot against a. The function $a+\ln a$ increases strictly and equals 1 at 1.~a+\ln a\ge1\Rightarrow a\ge1~!-.3 3 -3.2 4 xy a f(1);f x+ln(x) .02 3 b;l 0 1 3 1 r;d 1 1 (1,1) g se;b 1 3 g
验证是否足够。对固定 x，两项 $ae^{x-1}$ 和 $\ln a$ 都随 a 增大，故只需考察 $a=1$。~For each x, both $ae^{x-1}$ and $\ln a$ increase with a. It suffices to examine $a=1$.~f(x)\ge g(x)=e^{x-1}-\ln x~!-.3 3.15 -.45 5;f exp(x-1)-ln(x) .006 3.15 g;F 1.5*exp(x-1)-ln(x)+ln(1.5) .02 2.5 b;a 1.8 1.638 a=1 g se;a 1.75 3.021 a=1.5 b n
当 $x<1$ 时导数为负，$x>1$ 时为正。最低点恰好在水平线 $y=1$ 上，完成充分性验证。~The derivative is negative before 1 and positive after 1. The minimum touches $y=1$, proving sufficiency.~g'=e^{x-1}-1/x,\quad g(x)\ge g(1)=1~l 0 1 3.1 1 r;d 1 1 (1,1) g s;m exp(x-1)-ln(x) .12 1 g
@20s.22 o+v+c - 椭圆上直角三角形的垂足~The foot of an altitude on an elliptic chord
椭圆 $x^2/a^2+y^2/b^2=1\ (a>b>0)$ 过 $A(2,1)$，离心率为 $\sqrt2/2$。① 求方程。② 取椭圆上两点 M、N，使 $\angle MAN=90^\circ$。从 A 向 MN 作垂线，垂足 D。证明存在定点 Q 使 $|DQ|$ 恒定。~An ellipse $x^2/a^2+y^2/b^2=1\ (a>b>0)$ passes through $A(2,1)$ with eccentricity $\sqrt2/2$. Find its equation. For M and N on it with $\angle MAN=90^\circ$, let D be the foot from A to MN. Prove D stays at a constant distance from a fixed point Q.
=\frac{x^2}6+\frac{y^2}3=1
=Q\left(\frac43,\frac13\right),\qquad |DQ|=\frac{2\sqrt2}3
!把 A 当临时原点。D 的位置向量恰好给出弦 MN 的法向量。~Use A as a temporary origin. The position vector of D is then a normal to the chord.
%证明 D 在定圆上就够了，不必断定圆上每个点都能取到。~It is sufficient to prove containment in the circle. There is no need to claim that every point is attained.
:-3 3 -2.35 2.35 e~d 2 1 A b ne;d 0 0 O k sw
离心率的平方给出长短半轴之比，再代入 A。~Square the eccentricity to relate the two axes, then substitute A.~1-\frac{b^2}{a^2}=\frac12,\quad\frac4{a^2}+\frac1{b^2}=1\Rightarrow x^2+2y^2=6~e 0 0 sqrt(6) sqrt(3) b;u 2 0 2 1 b;u 0 1 2 1 b
以 A 为参照写 $D=A+(u,v)$。图示取一组水平、竖直的直角边，推导对任意允许的方向都成立。~Write $D=A+(u,v)$. The picture uses horizontal and vertical legs. The argument works for any admissible direction.~\mathbf d=(u,v)\ne\mathbf0,\quad\mathbf w=(-v,u)\perp\mathbf d~L p -2 1 2 1 2 -1;d -2 1 M p nw;d 2 -1 N p se;l -2 1 2 -1 b;v 2 1 1.2 -.6 r;d 1.2 -.6 D r s
用 $P=A+\mathbf d+t\mathbf w$ 表示 MN 上的点。两向量垂直且等长，直角条件把两个交点的参数积固定了。~Parametrise MN by $P=A+\mathbf d+t\mathbf w$. The two vectors are perpendicular and equal in length, so the right angle fixes the product of the two parameters.~0=\overrightarrow{AM}\cdot\overrightarrow{AN}=|\mathbf d|^2(1+t_1t_2)\Rightarrow t_1t_2=-1~v 1.2 -.6 -.4 .2 g;a .4 -.2 −w g sw;L r 1.92 1 1.92 .92 2 .92
代入椭圆方程，用韦达定理。常数项来自 D，二次项系数来自方向 $\mathbf w$，无需展开一次项。~Substitute in the ellipse and use Vieta's formula. D gives the constant term and the direction gives the leading coefficient. The linear term is unnecessary.~\frac{(2+u)^2+2(1+v)^2-6}{v^2+2u^2}=-1~l 1.2 -.6 -2 1 g 3.6;l 1.2 -.6 2 -1 g 3.6
移项配方。这个圆心是相对于 A 的，所以要加回 $(2,1)$。~Complete the squares. The centre is still relative to A, so add $(2,1)$ back.~3(u^2+v^2)+4(u+v)=0\Rightarrow(u+\tfrac23)^2+(v+\tfrac23)^2=\tfrac89~E 4/3 1/3 2*sqrt(2)/3 2*sqrt(2)/3 g;d 4/3 1/3 Q g nw;l 4/3 1/3 1.2 -.6 g
拖动滑块，同时转动两条互相垂直的边。看 D 如何沿绿色圆移动，并核对半径。~Use the slider to rotate the perpendicular legs together. Watch D move on the green circle and check its radius.~Q=A-(\tfrac23,\tfrac23),\qquad DQ=2\sqrt2/3~!-3 3 -2.35 2.35 e;special live foot20
`);
