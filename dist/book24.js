'use strict';
addBook(tex`
@24.1 set A 逐点检查三次不等式~Testing a cubic inequality point by point
$A=\{x:-5<x^3<5\}$，$B=\{-3,-1,0,2,3\}$。求 $A\cap B$。~For $A=\{x:-5<x^3<5\}$ and $B=\{-3,-1,0,2,3\}$, find $A\cap B$.
?\{-1,0\};\{2,3\};\{-3,-1,0\};\{-1,0,2\}
=A\cap B=\{-1,0\}
:-3.78 3.75 -32 32~f x^3 -3.15 3.15 b;D k -3 0 -1 0 0 0 2 0 3 0
在三次曲线上截取纵坐标严格介于 $-5$ 和 5 的部分，端点用空心圆表示。~Keep the cubic strictly between heights $-5$ and 5, marking the endpoints as open.~-\sqrt[3]5<x<\sqrt[3]5~l -3.5 5 3.5 5 r;l -3.5 -5 3.5 -5 r;f x^3 -5^(1/3) 5^(1/3) g 4;o -5^(1/3) -5 - r;o 5^(1/3) 5 - r
计算五个候选值的立方，只有 $-1$ 与 0 符合。~Cube each of the five candidates. Only $-1$ and zero qualify.~(-27,-1,0,8,27)\ \Longrightarrow\ \{-1,0\}~d -3 -27 −27 r e;d -1 -1 −1 g nw;d 0 0 0 g se;d 2 8 8 r nw;d 3 27 27 r w
@24.2 z C 分式中的复数~A complex fractional equation
若 $\frac z{z-1}=1+i$，求 z。~Solve $\frac z{z-1}=1+i$ for z.
?-1-i;-1+i;1-i;1+i
=z=1-i
:-1.68 1.84 -1.7 1.72 c~d -1 -1 A s sw;d -1 1 B s nw;d 1 -1 C s se;d 1 1 D s ne
先排除 $z=1$，交叉相乘，消去等式两边的 z 项。~Exclude $z=1$ and cross-multiply. Cancel the common z term.~z=(1+i)z-(1+i)\Rightarrow iz=1+i~v 0 0 1 1 b;a .53 .53 iz b nw
除以 i 等于顺时针转 $90^\circ$，向量落在第四象限。~Division by i rotates clockwise through a right angle. The result lies in quadrant four.~z=(1+i)(-i)=1-i~arc 0 0 .72 .72 pi/4 -pi/4 p;v 0 0 1 -1 g;a .6 -.6 z g sw
@24.4 t A 把和角与差角余弦联系起来~Link cosines of a sum and a difference
$\cos(\alpha+\beta)=m$，$\tan\alpha\tan\beta=2$。求 $\cos(\alpha-\beta)$。~Given $\cos(\alpha+\beta)=m$ and $\tan\alpha\tan\beta=2$, determine $\cos(\alpha-\beta)$.
?-3m;-\frac m3;\frac m3;3m
=\cos(\alpha-\beta)=-3m
:-2 4 -.75 3.6 n~t 1 3.1 U=cosα_cosβ k;t 1 2.37 V=sinα_sinβ p
正切有定义，可把乘积关系改写为 $V=2U$。图以 U 为一个有向单位，比较各量的倍数。~Since both tangents exist, write $V=2U$. Use U as a directed unit and compare multiples.~\frac{\sin\alpha\sin\beta}{\cos\alpha\cos\beta}=2\Rightarrow V=2U~v 0 1.57 1 1.57 b;a 1 1.57 U b e;v 0 .67 2 .67 p;a 2 .67 V p e
和角余弦是 U 减 V，从 U 的终点逆向走两个单位。~The sum formula subtracts V from U. Move two units back from the tip of U.~m=U-V=-U~!;v 0 2.82 1 2.82 b;v 1 2.1 -1 2.1 p;u 1 2.82 1 2.1 s;v 0 1.38 -1 1.38 r;a -1 1.38 m r w
差角反而相加，结果是 m 的负三倍。~The difference formula adds the terms. The result is negative three times m.~\cos(\alpha-\beta)=U+V=3U=-3m~v 0 .53 1 .53 b;v 1 .53 3 .53 p;v 0 -.11 3 -.11 g;a 3 -.11 −3m g e
@24.8 x+n+i B 递推不等式能保证的下界~A guaranteed bound in a recurrence
实轴上的函数满足 $f(x)>f(x-1)+f(x-2)$，且 $x<3$ 时 $f(x)=x$。哪一项一定正确？~A function on the real line satisfies $f(x)>f(x-1)+f(x-2)$ with $f(x)=x$ for $x<3$. Which statement must hold?
?f(10)>100;f(20)>1000;f(10)<1000;f(20)<10000
=f(20)>10946>1000
:0 7 0 4 n~cells b 1 1 2.83 1 2;t 3.5 3.62 u₁=1,_u₂=2 b
先用等号递推做比较。因为每步严格大于前两项之和，所以从第三项起，$f(n)$ 都高于 $u_n$。~Use equality to create a comparison sequence. Each strict step puts $f(n)$ above $u_n$ from the third term on.~u_n=u_{n-1}+u_{n-2},\quad f(n)>u_n\quad(n\ge3)~cells g 1 1 2.83 - - 3 5 8 13;cells g 1 1 1.77 21 34 55 89 144 233;cells g 1 1 .71 377 610 987 1597 2584 4181
继续到 20，得到 B 正确，D 错误。图中标出 1000 和 10000 两个比较门槛。~Continue to 20. B follows and D fails. The plot marks both comparison levels.~u_{19}=6765,\quad u_{20}=10946,\quad f(20)>10946~!12.3 21.2 -500 12600 xy n uₙ;bars b 13 1 0 377 610 987 1597 2584 4181 6765 10946:g;l 12.5 1000 21 1000 r;l 12.5 10000 21 10000 p;d 20 10946 10946 g n
检验 A 和 C，用 $x\ge3$ 时递推多加正数 $\varepsilon$ 的函数。逐段定义即可覆盖所有实数，$x<3$ 时原不等式等价于 $x<3$。~To test A and C use equality plus a fixed $\varepsilon>0$ for $x\ge3$, extending one unit interval at a time. For $x<3$ the inequality reduces to $x<3$.~f(n)=f(n-1)+f(n-2)+\varepsilon\Rightarrow f(10)=89+54\varepsilon~!0 7 0 4 n;t 3.5 3.53 ε_的系数|Coefficients_of_ε k;cells b 1 1 2.6 0 0 1 2 4 7;cells g 1 1 1.47 12 20 33 54
取两个不同的正增量即可让第十项小于 100 或大于 1000。A、C 都没有保证。~Two positive increments put term ten below 100 or above 1000. Neither A nor C is guaranteed.~\varepsilon=0.1:\ 94.4,\qquad\varepsilon=20:\ 1169~!0 4 -170 1350 n;bars b 1.2 1.6 0 94.4 1169:r;l .12 100 3.88 100 p;l .12 1000 3.88 1000 p;a 1.2 94.4 94.4 b n;a 2.8 1169 1169 r n;t 1.2 -82 ε=0.1 b;t 2.8 -82 ε=20 r
@24.9 s+p+app BC 用正态分布比较亩收入~Comparing income under normal models
某种植区出口前亩收入 $X\sim N(1.8,0.1^2)$。出口后样本均值 2.1、方差 0.01，以 $Y\sim N(2.1,0.01)$ 建模，金额单位万元。已知正态变量低于均值加一个标准差的概率约为 0.8413。哪些结论正确？~Income per mu before exports follows $X\sim N(1.8,0.1^2)$. Model the later income using sample mean 2.1 and variance 0.01 as $Y\sim N(2.1,0.01)$ in units of 10,000 yuan. The normal probability below one standard deviation above the mean is about 0.8413. Which statements hold?
?P(X>2)>0.2;P(X>2)<0.5;P(Y>2)>0.5;P(Y>2)<0.8
=P(X>2)<0.1587\ldots,\qquad P(Y>2)\approx0.8413
:1.38 2.5 -.63 5.2 xy x p~f 10*exp(-50*(x-1.8)^2)/sqrt(2*pi) 1.4 2.5 b;f 10*exp(-50*(x-2.1)^2)/sqrt(2*pi) 1.4 2.5 p;a 1.8 3.99 X b n;a 2.1 3.99 Y p n
两组标准差都为 0.1，概率是竖线右边的面积。2 比原均值大两个标准差，比新均值小一个。~Both standard deviations are 0.1. Compare areas to the right of 2. The cutoff is two deviations above the old mean and one below the new.~z_X=2,\qquad z_Y=-1~l 2 0 2 4.88 k;u 1.8 0 1.8 4 b;u 2.1 0 2.1 4 p;d 2 0 2 k s
蓝色曲线的右尾比从 1.9 开始的尾部还小，所以 A 错、B 对。~The blue tail is smaller than the tail starting at 1.9. A fails and B holds.~P(X>2)<P(X>1.9)\approx1-0.8413=0.1587~i 10*exp(-50*(x-1.8)^2)/sqrt(2*pi) 1.9 2 s;i 10*exp(-50*(x-1.8)^2)/sqrt(2*pi) 2 2.45 b;u 1.9 0 1.9 2.44 s;a 1.9 0 1.9 s s
紫色曲线的右侧面积关于均值反射后，等于 2.2 左侧面积，C 对、D 错。~Reflect the purple right-hand area about its mean. It equals the area left of 2.2, proving C and disproving D.~P(Y>2)=P(Y<2.2)\approx0.8413~^i 10*exp(-50*(x-2.1)^2)/sqrt(2*pi) 2 2.5 p;l 2 0 2 4.88 k;u 2.2 0 2.2 2.42 p;u 2.1 0 2.1 4 p;d 2.2 0 2.2 p s
@24.10 x+i ACD 三次函数与自变量替换~A cubic under changes of input
已知 $f(x)=(x-1)^2(x-4)$，选出正确结论。~For $f(x)=(x-1)^2(x-4)$, choose all true statements.
?3 是极小值点~A local minimum occurs at 3;若 $0<x<1$，有 $f(x)<f(x^2)$~For $0<x<1$, $f(x)<f(x^2)$;若 $1<x<2$，有 $-4<f(2x-1)<0$~For $1<x<2$, $-4<f(2x-1)<0$;若 $-1<x<0$，有 $f(2-x)>f(x)$~For $-1<x<0$, $f(2-x)>f(x)$
=f(3)=-4,\quad f((1,3))=(-4,0),\quad f(2-x)-f(x)=2(1-x)^3
:-1.22 4.6 -8 3~f (x-1)^2*(x-4) -1.15 4.45 b
导数给出递增、递减、再递增三段。在 $x=3$ 处导数由负变正，A 成立。~The derivative gives rising, falling and rising intervals. It changes from negative to positive at 3. A holds.~f'=3(x-1)(x-3),\quad f(3)=-4~f (x-1)^2*(x-4) 1 3 p 4;d 1 0 极大|Max p n;d 3 -4 极小|Min g s
在 $(0,1)$ 上递增，但 $x^2<x$，所以 B 的大小关系恰好反了。示意取 $x=0.6$。~On $(0,1)$ the curve rises and $x^2<x$, reversing B. The example uses $x=0.6$.~f(x^2)<f(x)~!-.2 1.24 -4.5 .65;f (x-1)^2*(x-4) -.03 1.18 b;d .36 (.36-1)^2*(.36-4) f(x²) r nw;d .6 (.6-1)^2*(.6-4) f(x) g se;v .36 -1.49 .6 -.544 g
把 $1<x<2$ 变为 $1<2x-1<3$，正好扫过递减段。两个端点都取不到，C 正确。~Map $1<x<2$ to $1<2x-1<3$. This covers the falling arc without its endpoints, proving C.~f(3)<f(2x-1)<f(1)\iff-4<f(2x-1)<0~!-.6 4.66 -6.1 2;f (x-1)^2*(x-4) -.6 4.4 s;f (x-1)^2*(x-4) 1 3 g 4;o 1 0 (1,0) g n;o 3 -4 (3,−4) g s;u 0 -4 3 -4 s
令横坐标关于 1 对称，平方因子相同，只需比较剩余一次项。示意取 $x=-1/2$，D 正确。~Reflection across 1 preserves the squared factor, so compare the linear factors. At $x=-1/2$ the picture illustrates D.~f(2-x)-f(x)=2(1-x)^3>0\quad(-1<x<0)~!-1.4 4.28 -21 3;f (x-1)^2*(x-4) -1.1 4.23 b;u 1 -20 1 2 s;d -.5 -10.125 f(x) r se;d 2.5 -3.375 f(2−x) g s;u -.5 -10.125 2.5 -10.125 s;v 2.5 -10.125 2.5 -3.375 g
`);
addBook(tex`
@24.11 c+x+geo ABD 丝带曲线的距离积~A ribbon defined by a distance product
曲线 C 经过 O，点 $(x,y)$ 满足 $x>-2$，到 $F(2,0)$ 的距离与到直线 $x=a\ (a<0)$ 的距离之积为 4。判断正确结论。~Curve C passes through the origin. Its points have $x>-2$ and the product of distances to $F(2,0)$ and to line $x=a$ with $a<0$ equals 4. Which claims hold?
?a=-2;(2\sqrt2,0)\in C;第一象限内的最大纵坐标为 1~The largest first-quadrant height is 1;对任意点 $y\le4/(x+2)$~Every point has $y\le4/(x+2)$
=a=-2,\quad (x+2)\sqrt{(x-2)^2+y^2}=4,\quad y\le\frac4{x+2}
:-2.8 3.66 -2.64 2.64 e~f sqrt(16/(x+2)^2-(x-2)^2) -1.8 2*sqrt(2) b;f -sqrt(16/(x+2)^2-(x-2)^2) -1.8 2*sqrt(2) b;d 0 0 O k s;d 2 0 F p s
原点到 F 的距离为 2，故到直线的距离也是 2。利用 a 为负，A 正确。~The origin is two units from F, so its distance to the line must be two. The negative sign fixes a. A holds.~2|a|=4,\quad a=-2~l -2 -2.52 -2 2.52 p;l -2 0 0 0 g;l 0 0 2 0 g;a -2 1.7 x=−2 p w
代入 $y=0$，在横轴上测试右端点，乘积确实为 4，B 正确。~Test the right intercept at $y=0$. The product is 4, proving B.~(2\sqrt2+2)|2\sqrt2-2|=8-4=4~d 2*sqrt(2) 0 2√2 g se
检验 C 时放大上缘。$x=2$ 虽给出 $y=1$，但向左一点就能超过 1，例如 $x=1.8$。~Zoom in near the top. At $x=2$ the height is 1. A little to its left, for instance at $x=1.8$, the height exceeds 1. C fails.~y^2=\frac{16}{(x+2)^2}-(x-2)^2,\quad y(1.8)^2=\frac{400}{361}-\frac1{25}>1~!1.27 2.45 .875 1.084;f sqrt(16/(x+2)^2-(x-2)^2) 1.27 2.44 b;l 1.27 1 2.43 1 r;d 2 1 (2,1) r se;d 1.8 1.03345694 ≈1.033 g n
回到全图。$x+2>0$，到 F 的距离不小于纵坐标绝对值。绿色上界与曲线在 $(2,1)$ 相切，D 正确。~Return to the full view. Since $x+2>0$, distance to F bounds the absolute height. The green upper bound touches at $(2,1)$. D holds.~y\le|y|\le\sqrt{(x-2)^2+y^2}=\frac4{x+2}~!-2.8 3.66 -2.64 2.64 e;f sqrt(16/(x+2)^2-(x-2)^2) -1.8 2*sqrt(2) b;f -sqrt(16/(x+2)^2-(x-2)^2) -1.8 2*sqrt(2) b;f 4/(x+2) -1.8 3.56 g;d 2 1 (2,1) g ne;d 2 0 F p s;L p 2 0 1 sqrt(7)/3 1 0
@24.14 p #.5 奇偶牌的对称配对~A symmetry between card matchings
甲持 1、3、5、7，乙持 2、4、6、8。四轮中双方每次从手中均匀随机出一张并弃置，较大者得 1 分，另一人得 0 分。求甲总分至少为 2 的概率。~A holds 1, 3, 5, 7 and B holds 2, 4, 6, 8. In each of four rounds both play a uniformly random remaining card and discard it. The higher card earns one point. Find the probability that A scores at least two.
=P(X\ge2)=\frac{12}{24}=\frac12
!按甲的牌从小到大重排各轮，不影响胜负。试把 24 种匹配两两配对。~Order the rounds by A's card, preserving each result. Try pairing up the 24 possible matchings.
:0 7 0 6 n~special card24 14 0
按甲的牌排序后，乙的 24 个排列等可能。甲的 1 永远输，关键是后面三格。绿色表示甲赢，橙色表示甲输。~After sorting by A's cards, all 24 orders of B are equally likely. The 1 always loses. Green marks an A win and orange an A loss.~|\Omega|=4!=24,\quad X\in\{0,1,2,3\}~!;special card24 14 1
构造一一配对。乙的数字 y 全换成 $10-y$，同时在甲的后三个位置交换 3 和 7 所对应的对手牌。再做一次会还原。~Pair each matching with another. Replace every B value y by $10-y$ and swap the opponents of 3 and 7. Doing it twice restores the original.~x\in\{3,5,7\}:\quad (x,y)\longmapsto(10-x,10-y)~!;special card24 14 2
后三格胜负逐个翻转，首格仍输。故每对总分为 3，其中恰有一个排列使甲得至少 2 分。~The last three outcomes flip and the first stays a loss. Each pair of scores sums to three, so exactly one matching qualifies.~X+X'=3,\qquad P(X\ge2)=1/2~!;special card24 14 3
切换不同排列，逐对检验。上下两组的绿色格子合计始终是 3 个。~Step through the permutations. The two matchings always contain three green cells in total.~24/2=12~!;special live card24
@24.15 tri+t - 余弦定角，面积定边~Angles from cosines, sides from area
三角形 ABC 的边 $a,b,c$ 分别对角 A、B、C。若 $\sin C=\sqrt2\cos B$ 且 $a^2+b^2-c^2=\sqrt2 ab$，① 求 B。② 若面积 $S=3+\sqrt3$，求 c。~In triangle ABC, sides $a,b,c$ oppose A, B and C. Given $\sin C=\sqrt2\cos B$ and $a^2+b^2-c^2=\sqrt2 ab$, find B. If the area is $3+\sqrt3$, find c.
=B=\pi/3,\quad c=2\sqrt2
:-1 3.95 -.87 4.32 q~L b 0 0 2*sqrt(2) 0 .89657547 3.34606521 0 0;d 0 0 A k sw;d 2*sqrt(2) 0 B k se;d .89657547 3.34606521 C k n;a 1.43 0 c b s
将第二个条件和余弦定理对照，先确定夹角 C。~Compare the second condition with the cosine rule to identify the included angle C.~2ab\cos C=\sqrt2 ab\Rightarrow C=\pi/4~arc .89657547 3.34606521 .75 .75 -7*pi/12 -pi/3 p;a 1 2.5 45° p s
再用第一个条件求 B，内角范围内解唯一，A 随之确定。~The first condition now gives a unique interior B, hence A.~\cos B=\sin C/\sqrt2=\tfrac12\Rightarrow B=\pi/3,\quad A=5\pi/12~arc 2*sqrt(2) 0 .72 .72 2*pi/3 pi g;arc 0 0 .67 .67 0 5*pi/12 r;a 2.08 .39 60° g w;a .42 .48 75° r n
由正弦定理把 b 换成含 c 的量，这样面积只剩一个未知数。~Use the sine rule for b, leaving a single unknown in the area formula.~b=c\frac{\sin B}{\sin C}=\frac{\sqrt6}2 c,\qquad \sin A=\frac{\sqrt6+\sqrt2}4~l 0 0 .89657547 3.34606521 g;a .448 1.675 b g w;u .89657547 0 .89657547 3.34606521 r
代入面积公式后，等式两侧都有 $3+\sqrt3$，约去后取正根。~Substitute in the area formula, cancel $3+\sqrt3$ and take the positive root.~3+\sqrt3=\tfrac12bc\sin A=\frac{3+\sqrt3}8c^2\Rightarrow c=2\sqrt2~R g 0 0 2*sqrt(2) 0 .89657547 3.34606521;l 0 0 2*sqrt(2) 0 r 4
@24.16 o+c+v - 用平行线定位等面积三角形~Parallel lines for a given triangle area
椭圆 $C:x^2/a^2+y^2/b^2=1\ (a>b>0)$ 过 $A(0,3)$、$P(3,3/2)$。① 求离心率。② 过 P 的直线与 C 另一交点为 B。若 $\triangle ABP$ 面积为 9，求该直线所有可能的方程。~The ellipse $C:x^2/a^2+y^2/b^2=1$, $a>b>0$, contains $A(0,3)$ and $P(3,3/2)$. Find its eccentricity. A line through P meets C again at B. If triangle ABP has area 9, find all possible lines.
=e=\frac12,\quad C:\frac{x^2}{12}+\frac{y^2}9=1
=\ell_1:y=\frac32x-3,\qquad\ell_2:y=\frac12x
:-4.66 4.66 -4.36 4.36 e~d 0 3 A k n;d 3 1.5 P p e
从 A 确定短半轴，再代 P 求长半轴，标出焦点。~A fixes the minor radius. Substitute P to determine the major radius and mark the foci.~b=3,\quad \frac9{a^2}+\frac14=1\Rightarrow a^2=12,\quad e=\sqrt{1-9/12}=\frac12~e 0 0 sqrt(12) 3 b;d -sqrt(3) 0 F₁ b s;d sqrt(3) 0 F₂ b s
固定 AP 为底。B 的高固定，所以它必在平行于 AP 的两条线上。写出 $B=(u,v)$ 的行列式。~Fix AP as the base. The fixed altitude puts B on one of two parallels to AP. Write the determinant for $B=(u,v)$.~S=\frac12|3(v-3)+\tfrac32u|=9\Rightarrow u+2v=18\ \text{or}\ -6~l 0 3 3 1.5 p;u -2 4 4.5 .75 p;F -3-x/2 -4.6 2.6 g
椭圆上 $|u+2v|\le\sqrt{12}+6<18$，排除远处平行线。代入另一条线，得到两点。~On the ellipse $|u+2v|\le\sqrt{12}+6<18$, excluding the distant parallel. Substitute the other line to find two points.~v=-3-u/2,\quad u(u+3)=0\Rightarrow B_1=(0,-3),\ B_2=(-3,-3/2)~d 0 -3 B₁ g s;d -3 -1.5 B₂ g sw;l -3 -1.5 0 -3 g
连接 P 和两个候选点。两条直线的斜率不同，但三角形共底等高，面积都为 9。~Connect P to each candidate. The slopes differ, yet the triangles have the same base and height, both with area 9.~k_{PB_1}=\frac32,\quad k_{PB_2}=\frac12~R p 0 3 3 1.5 0 -3;R g 0 3 3 1.5 -3 -1.5;f 1.5*x-3 -.8 4.4 r;f .5*x -4.36 4.36 g
移动 B 看面积变化。靠近两个解时自动吸附，检验两种答案。~Move B to vary the area. The control snaps near both solutions so you can check each one.~B=(\sqrt{12}\cos\theta,3\sin\theta)~!;special live ell24
`);
addBook(tex`
@24.18 x+i - 对称中心与三次项的临界系数~Central symmetry and a critical cubic term
设 $f(x)=\ln\frac{x}{2-x}+ax+b(x-1)^3$。① 若 $b=0$ 且定义域内 $f'(x)\ge0$，求 a 的最小值。② 证明图像中心对称。③ 若 $f(x)>-2$ 当且仅当 $1<x<2$，求 b 的取值范围。~Let $f(x)=\ln\frac{x}{2-x}+ax+b(x-1)^3$. For $b=0$ find the least a with $f'\ge0$ everywhere on the domain. Prove central symmetry of the graph. If $f(x)>-2$ exactly when $1<x<2$, determine b.
=a_{\min}=-2,\qquad (1,a)
=a=-2,\qquad b\in[-2/3,+\infty)
!点 $x=1$ 既是对称位置，也是最后一问中不等式发生变化的分界。~The point $x=1$ is both the symmetry location and the transition in the final inequality.
:-.19 2.22 -.95 7 xy x f′~f 2/(x*(2-x)) .045 1.955 b;u 1 -.6 1 6.6 p
定义域为 $(0,2)$。当 $b=0$，导数是蓝色曲线加上 a。分母 $x(2-x)=1-(x-1)^2$ 在 1 处最大。~The domain is $(0,2)$. For $b=0$ the derivative is the blue graph shifted by a. The denominator $x(2-x)=1-(x-1)^2$ peaks at 1.~f'(x)=\frac2{x(2-x)}+a\ge2+a,\quad f'(1)=2+a~d 1 2 (1,2) b n;l .02 2 1.98 2 b
下移 2 时最低点恰好压在横轴上，再低就会出现负导数。~Lowering by 2 brings the minimum to the axis. A further drop gives a negative derivative.~2+a\ge0\iff a\ge-2~f 2/(x*(2-x))-2 .045 1.955 g;v 1 2 1 0 g;d 1 0 (1,0) g s
第二问恢复任意 a、b。用 $2-x$ 替换 x，对数项和三次项都变号，两点中点固定。图取 $a=1,b=0.5$。~Allow any a and b. Replacing x by $2-x$ flips the logarithm and the cubic. The midpoint stays fixed. Here $a=1,b=0.5$.~f(x)+f(2-x)=2a\Rightarrow (1,a)~!-.15 2.2 -3.5 5.5;f ln(x/(2-x))+x+.5*(x-1)^3 .018 1.982 b;u .5 .4375-ln(3) 1.5 1.5625+ln(3) p;d .5 .4375-ln(3) P p nw;d 1.5 1.5625+ln(3) P′ p se;d 1 1 (1,a) g e
第三问中 $f(1)\le-2$，从右侧由连续性又有 $f(1)\ge-2$，故 $a=-2$。根据对称性，只需研究右半段。~Now $f(1)\le-2$, while continuity from the right gives $f(1)\ge-2$. Thus $a=-2$. Symmetry reduces the problem to the right half.~f(1)=a=-2,\quad t=x-1\in(0,1)~!-.16 2.19 -3.5 -.45;l 0 -2 2 -2 p;b 1 2 g;f ln(x/(2-x))-2*x .01 1.99 b;d 1 -2 (1,−2) k sw
若 $b\ge-2/3$，括号内的量对 $0<t<1$ 严格为正，故右段严格上升，满足要求。~For $b\ge-2/3$ the bracket is strictly positive on $0<t<1$. The right half rises, which is sufficient.~f'(1+t)=t^2\left(\frac{2}{1-t^2}+3b\right)>0~!-.08 1.06 -1.36 3.4 xy t f′;f x^2*(2/(1-x^2)-2) 0 .98 g;d 0 0 0 g s;a .59 .371 b=−2/3 g nw
若 $b<-2/3$，在 $t=0$ 附近括号为负，右侧会先下降，出现反例。图中取 $b=-1$。~When $b<-2/3$ the bracket is negative near zero, so the curve first falls on the right. Here $b=-1$.~\lim_{t\to0^+}\left(\frac2{1-t^2}+3b\right)=2+3b<0~f x^2*(2/(1-x^2)-3) 0 .98 r;i x^2*(2/(1-x^2)-3) 0 1/sqrt(3) r;d 1/sqrt(3) 0 1/√3 r s;a .29 -.076 b=−1 r s
拖动 b 比较临界值两边。绿色表示右段满足要求，橙色标出右侧先下降的部分。~Slide b across the threshold. Green shows the valid right branch and orange marks an initial decrease on the right.~b\ge-\tfrac23~!-.09 2.09 -2.53 -1.47;special live bound24
@24.19 n+p+algo - 删掉两项，怎样分成等差四元组~Remove two terms and build groups of four
公差非零的等差数列有 $4m+2$ 项，$m\ge1$ 为整数。删去第 $i,j$ 项（$i<j$），若剩余项能分成 m 组，每组四项可排成等差数列，称为 $(i,j)$ 可分。① $m=1$ 时列出所有可分下标对。② 证明 $m\ge3$ 时 $(2,13)$ 可分。③ 等可能任选两个下标，证明可分概率 $P_m>1/8$。~An arithmetic sequence of nonzero difference has $4m+2$ terms, where m is a positive integer. A pair of indices $i<j$ works if deleting the two terms allows a partition into m groups of four, each forming an arithmetic progression in some order. List all pairs for $m=1$. Prove $(2,13)$ works for $m\ge3$. Show that a uniform random pair works with probability $P_m>1/8$.
=m=1:\quad(1,2),\ (1,6),\ (5,6)
=(1,4,7,10),\quad (3,6,9,12),\quad(5,8,11,14)~第二问从第 15 项起再依次四项一组。~For part two, group consecutively in fours from index 15 onward.
=P_m\ge\frac{m^2+m+1}{\binom{4m+2}2}>\frac18
!公差非零，四项是否成等差只需检查它们的下标。第三问只需构造足够多的成功删法。~Nonzero common difference lets us work with indices. For part three construct enough successful pairs for a lower bound.
:0 7 0 5 n~cells b 1 1 3.86 1 2 3 4 5 6
任意四个等距下标对应四个等差项，反之也成立。六个位置中四项的下标公差最多为 1，只可能保留连续四项。橙色为删去的两项。~Equally spaced indices correspond exactly to arithmetic terms. In six slots, four increasing indices can only have step one. Orange marks the two deletions.~3d\le5,\quad d\in\mathbb N^+\Rightarrow d=1~cells g 1 1 2.76 ×1:r ×2:r 3 4 5 6;cells g 1 1 1.73 ×1:r 2 3 4 5 ×6:r;cells g 1 1 .7 1 2 3 4 ×5:r ×6:r
第二问先只看前 14 项。按除以 3 的余数分组，删去 2 和 13 后，每类恰好四项，组内公差都是 3。~Start with the first 14 terms. Group by remainder modulo 3. Removing 2 and 13 leaves four terms per class, all with index step 3.~\{1,4,7,10\},\quad\{5,8,11,14\},\quad\{3,6,9,12\}~!0 9 0 8 n;special group24 3 2 13
剩下 $4(m-3)$ 项连续排在后面，每四项分一组。图中从 $m=3$ 扩展到 4。~The remaining $4(m-3)$ consecutive indices split into fours. The picture extends $m=3$ to 4.~15,16,17,18\quad|\quad19,20,21,22\quad|\quad\cdots~!;special group24 4 2 13
第三问先取第一类，删 $4r+1,4s+2$，其中 $0\le r\le s\le m$。删点前、中、后三段的长度全是 4 的倍数。图示删 5、14。~First delete $4r+1,4s+2$ with $0\le r\le s\le m$. The three runs before, between and after have lengths divisible by 4. Here delete 5 and 14.~4r,\quad4(s-r),\quad4(m-s)\quad\Rightarrow N_1=\frac{(m+1)(m+2)}2~!;special group24 4 5 14
反过来，第二类删 $4r+2,4s+1$，$s-r=n\ge2$。先截出 $4r+1$ 至 $4s+2$ 共 $4n+2$ 项，块内删第 2 和 $4n+1$ 项。其余两侧照旧连续分组。~For the reverse order delete $4r+2,4s+1$ with $s-r=n\ge2$. Isolate the block from $4r+1$ through $4s+2$. Inside the block remove positions 2 and $4n+1$. Group both outer runs in fours.~0\le r\le s-2,\quad s\le m,\quad N_2=\frac{m(m-1)}2~!;special group24 4 6 13
块内从 1 重新编号，按模 n 分组。以 1、2 开头的两列各有五项，分别去尾、去头，其余各列本来就有四项。图示 $m=n=4$。~Renumber the block from 1 and group modulo n. The columns starting at 1 and 2 have five entries. Remove the last in the first and the first in the second. Every other column already has four. Here $m=n=4$.~1,1+n,1+2n,1+3n;\quad 2+n,2+2n,2+3n,2+4n~!;special group24 4 2 17
横轴是 $4r+1$，纵轴是 $4s+2$。蓝色为第一类，绿色为第二类，灰格没有计入。两类互不重叠，成功数至少为它们的和。~Columns are $4r+1$ and rows $4s+2$. Blue cells are the first family, green the second. Grey cells are not counted. The two families are disjoint, giving a lower bound.~N_1+N_2=m^2+m+1,\quad 8(m^2+m+1)-\binom{4m+2}{2}=2m+7>0~!-.55 5.9 .1 6.33 q;special count24 2
等可能删法共 $\binom{4m+2}2$ 种。拖动滑块逐个查看 $m=4$ 时本证明构造的 21 种成功删法。图中 d 表示下标公差。~All $\binom{4m+2}2$ pairs are equally likely. Browse the 21 successful pairs constructed for $m=4$. The displayed d is the index step.~P_m\ge\frac{m^2+m+1}{(2m+1)(4m+1)}>\frac18~!0 9 0 8 n;special live group24
`);
