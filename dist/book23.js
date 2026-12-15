'use strict';
addBook(tex`
@23.1 set+i C 二次不等式的公共整数点~Shared integers of a quadratic inequality
给定 $M=\{-2,-1,0,1,2\}$，$N=\{x:x^2-x-6\ge0\}$。求 $M\cap N$。~For $M=\{-2,-1,0,1,2\}$ and $N=\{x:x^2-x-6\ge0\}$, find $M\cap N$.
?\{-2,-1,0,1\};\{0,1,2\};\{-2\};\{2\}
=M\cap N=\{-2\}
:-3.65 4.35 -8.8 8~D p -2 0 -1 0 0 0 1 0 2 0
因式分解得到两个零点，抛物线开口向上。~Factor at the two zeros and note that the parabola opens upward.~x^2-x-6=(x+2)(x-3)~f x^2-x-6 -3.45 4.3 b;d -2 0 −2 b sw;d 3 0 3 b se
保留曲线在横轴及上方的范围。M 只有最左端一个点落在里面。~Keep the regions on or above the axis. Only the leftmost point of M remains.~N=(-\infty,-2]\cup[3,\infty)~b -3.65 -2 g;b 3 4.35 g;d -2 0 −2 g ne;D s -1 0 0 0 1 0 2 0
@23.3 v D 在正交基下判断垂直~Perpendicular vectors in an orthogonal basis
$\vec a=(1,1),\vec b=(1,-1)$，若 $\vec a+\lambda\vec b$ 和 $\vec a+\mu\vec b$ 垂直，判断参数关系。~Let $\vec a=(1,1)$ and $\vec b=(1,-1)$. If $\vec a+\lambda\vec b$ and $\vec a+\mu\vec b$ are perpendicular, which relation holds?
?\lambda+\mu=1;\lambda+\mu=-1;\lambda\mu=1;\lambda\mu=-1
=\lambda\mu=-1
:-1.3 3 -1.55 2.55 e~d 0 0 O k sw;v 0 0 1 1 b;v 0 0 1 -1 p;a 1 1 a b n;a 1 -1 b p e
两条基向量正交且等长。展开点积时，交叉项为零。~The basis vectors are perpendicular and equally long. The cross terms in the dot product vanish.~\vec a\cdot\vec b=0,\quad|\vec a|^2=|\vec b|^2=2~L b .2 .2 .4 0 .2 -.2
示意取 $\lambda=1.5$，从 a 的终点分别沿 b 的方向和反方向延长。~For illustration take $\lambda=1.5$. From the tip of a, move along b and opposite b.~0=(\vec a+\lambda\vec b)\cdot(\vec a+\mu\vec b)=2+2\lambda\mu~v 1 1 2.5 -.5 r;v 1 1 1/3 5/3 g
两结果向量垂直，给出参数互为负倒数。~Perpendicularity makes the parameters negative reciprocals.~\lambda\mu=-1,\quad \lambda=3/2\Rightarrow\mu=-2/3~v 0 0 2.5 -.5 r;v 0 0 1/3 5/3 g;d 2.5 -.5 λ=1.5 r n;d 1/3 5/3 μ=−2/3 g n
@23.7 n+set C 前 n 项的平均数也是等差数列吗~Arithmetic progressions and running means
$S_n$ 为数列 $a_n$ 的前 n 项和。甲表示 $a_n$ 是等差数列，乙表示 $S_n/n$ 是等差数列。甲对乙是什么条件？~Let $S_n$ sum the first n terms of $a_n$. Statement P says $a_n$ is arithmetic. Q says $S_n/n$ is arithmetic. How does P relate to Q?
?充分但不必要~Sufficient only;必要但不充分~Necessary only;充分且必要~Both necessary and sufficient;既不充分也不必要~Neither
=\text{P}\iff\text{Q}
:0 7 -.5 13 xy n y~seq b 1 1 0 1 3 5 7 9 11
甲推乙。等差数列的前 n 项平均数为首末两项的平均数，公差减半。~For P implying Q, the running mean is the midpoint of the first and last terms. Its common difference is halved.~a_n=u+(n-1)d\Rightarrow S_n/n=u+(n-1)d/2~seq g 1 1 0 1 2 3 4 5 6;F 2*x-1 1 6 b;F x 1 6 g;a 5 9 aₙ b nw;a 5 5 Sₙ/n g se
乙推甲。设平均数首项 u、公差 h，先恢复 $S_n$。示意取 $u=h=1$。~For Q implying P, give the means first term u and difference h, then recover $S_n$. The illustration has $u=h=1$.~S_n=n[u+(n-1)h]~!0 7 -3 44 xy n Sₙ;bars g 1 1 0 1 4 9 16 25 36;F x^2 0 6.5 g
相邻和作差，得到公差 $2h$。令 $S_0=0$，首项也符合，所以两个方向都成立。~Subtract successive sums for common difference $2h$. With $S_0=0$ this includes the first term. Both implications hold.~a_n=S_n-S_{n-1}=u+2(n-1)h~B .65 0 1.35 1 b;B 1.65 1 2.35 4 b;B 2.65 4 3.35 9 b;B 3.65 9 4.35 16 b;B 4.65 16 5.35 25 b;B 5.65 25 6.35 36 b;a 6 36 +11 b n
@23.8 t B 从差角到和角~From an angle difference to a sum
已知 $\sin(\alpha-\beta)=1/3,\ \cos\alpha\sin\beta=1/6$。求 $\cos(2\alpha+2\beta)$。~Given $\sin(\alpha-\beta)=1/3$ and $\cos\alpha\sin\beta=1/6$, find $\cos(2\alpha+2\beta)$.
?\frac79;\frac19;-\frac19;-\frac79
=\cos(2\alpha+2\beta)=\frac19
:-1.55 1.55 -1.38 1.48 e~e 0 0 1 1 b;d 0 0 O k sw
和角与差角的正弦只差一项的符号。相减后就能直接用已知乘积。~Sum and difference expansions differ by one sign. Subtract to use the given product.~\sin(\alpha+\beta)=\sin(\alpha-\beta)+2\cos\alpha\sin\beta=\tfrac23~l -1.26 2/3 1.26 2/3 g;d sqrt(5)/3 2/3 P g ne;d -sqrt(5)/3 2/3 P′ g nw
单位圆上有两个可能的点，余弦异号、平方相同，因此二倍角余弦唯一。~Two unit-circle points fit. The cosine can change sign but its square stays fixed, so the double-angle cosine is unique.~\theta=\alpha+\beta,\quad\cos2\theta=1-2\sin^2\theta=1/9~U p 1/9 -4*sqrt(5)/9 1/9 4*sqrt(5)/9;v 0 0 1/9 4*sqrt(5)/9 r;v 0 0 1/9 -4*sqrt(5)/9 r;d 1/9 0 1/9 r e
@23.9 s BD 去掉最大值与最小值~Removing both extremes
六个数 $x_1,\ldots,x_6$ 中 $x_1$ 最小、$x_6$ 最大。各去掉这两个数一次后，与原样本相比必有何变化？~Among six observations $x_1,\ldots,x_6$, the first is a minimum and the last a maximum. Remove these two observations once each. What is guaranteed?
?平均数不变~Mean unchanged;中位数不变~Median unchanged;标准差不减~Standard deviation does not decrease;极差不增~Range does not increase
=M'=M,\qquad R'\le R
:0 7 .1 4.8 n~cells b 1 1 3.74 0:r 1 1 1 1 8:r
用这组六个数作反例。原均值为 2，删后为 1，所以 A 不成立。~Use the example shown. The mean drops from 2 to 1, disproving A.~\bar x=(0+4+8)/6=2,\qquad \bar x'=1~cells g 1 1 2.6 - 1 1 1 1;t 3.5 1.1 2_→_1 r
一般情形先排序成 $y_1\le\cdots\le y_6$。去掉两端后，最中间的两个位置仍对应原来的第三、四个数，B 成立。~In general sort as $y_1\le\cdots\le y_6$. Removing the extremes leaves the same central pair, proving B.~M=M'=(y_3+y_4)/2~!;cells b 1 1 3.7 y₁ y₂ y₃:g y₄:g y₅ y₆;cells p 1 1 2.38 - y₂ y₃:g y₄:g y₅;r 2.52 1.9 4.48 4.15 g
回看反例，删后四个数都等于 1，标准差由正数降到 0，C 错。~In the example all four remaining values are 1. The standard deviation falls to zero, so C fails.~s>0,\quad s'=0~!;cells b 1 1 3.74 0:r 1 1 1 1 8:r;cells g 1 1 2.6 - 1 1 1 1;t 3.5 1.2 s′=0 g
去掉两端后，最小值只能不变或变大，最大值只能不变或变小，D 成立。~The new minimum cannot fall, and the new maximum cannot rise. This proves D.~R'=y_5-y_2\le y_6-y_1=R~!;w .65 6.35 3.4 [] b y₁ y₆;w 1.75 5.25 1.6 [] g y₂ y₅;u 1.75 1.6 1.75 3.4 s;u 5.25 1.6 5.25 3.4 s
@23.10 x+app+i ACD 声压级相差多少分贝~Pressure ratios from decibel differences
声压级 $L=20\lg(p/p_0)$，基准声压 $p_0>0$。距汽车 10 m，燃油车、混动车、电动车声压级分别为 $[60,90],[50,60],40$ dB，对应声压 $p_1,p_2,p_3$。哪些关系必定成立？~Sound level is $L=20\log_{10}(p/p_0)$ with $p_0>0$. At 10 m the levels for petrol, hybrid and electric cars are $[60,90],[50,60],40$ dB, with pressures $p_1,p_2,p_3$. Which relations always hold?
?p_1\ge p_2;p_2>10p_3;p_3=100p_0;p_1\le100p_2
=p_1\ge p_2,\qquad p_3=100p_0,\qquad p_1/p_2\le100
:30 100 0 5 n~w 60 90 4 [] b 60 90;w 50 60 2.6 [] p 50 60;d 40 1.2 40 g n;a 35 4 p₁ b w;a 35 2.6 p₂ p w;a 35 1.2 p₃ g w
声压级随声压增大。燃油车的下限就是混动车的上限，所以 A 对。~Sound level rises with pressure. The petrol minimum is the hybrid maximum. A holds.~L_1\ge60\ge L_2\Rightarrow p_1\ge p_2~u 60 .65 60 4.4 r
把分贝差换成比值。混动车与电动车相差 10 到 20 dB，最大只到 10 倍，B 错。~Convert level differences to ratios. Hybrid and electric levels differ by 10 to 20 dB, giving a ratio at most 10. B fails.~p_i/p_j=10^{(L_i-L_j)/20}\Rightarrow\sqrt{10}\le p_2/p_3\le10~u 40 1.2 40 2.6 s;v 40 1.77 60 1.77 r;a 50 1.77 20_dB r s
电动车声压级固定为 40 dB，C 成立。~The fixed 40 dB level gives C directly.~p_3/p_0=10^{40/20}=100~^t 72 1.2 p₃=100p₀ g
燃油车取上限、混动车取下限，最大差为 40 dB，即 100 倍，D 成立。~Use the petrol maximum and hybrid minimum. The largest gap is 40 dB, a factor of 100, proving D.~p_1/p_2\le10^{(90-50)/20}=100~u 90 2.6 90 4 s;v 50 2.6 90 2.6 r;a 70 2.6 40_dB r s
`);
addBook(tex`
@23.11 x ABC 函数方程能推出极小值吗~Does the functional equation force a minimum?
实函数 f 对任意实数 x、y 满足 $f(xy)=y^2f(x)+x^2f(y)$。哪些结论必然成立？~A real function satisfies $f(xy)=y^2f(x)+x^2f(y)$ for all real x and y. Which conclusions follow?
?f(0)=0;f(1)=0;f 是偶函数~f is even;0 是 f 的极小值点~f has a local minimum at 0
=f(0)=f(1)=0,\quad f(-x)=f(x)
:-1.65 1.65 -.32 .84~l -1.53 0 1.53 0 s
先让 $x=y=0$，再令 $x=y=1$。前者直接得到 0，后者得到一个数等于它的两倍，A、B 成立。~Set both inputs to 0, then both to 1. At 0 both terms vanish. At 1 a value equals twice itself. A and B hold.~f(0)=0,\quad f(1)=2f(1)\Rightarrow f(1)=0~d 0 0 O b ne;d 1 0 (1,0) g n
再取 $x=y=-1$ 得 $2f(-1)=f(1)$，所以 $f(-1)=0$。只令 $y=-1$ 即有偶性，C 成立。~Taking both inputs as $-1$ yields $2f(-1)=f(1)$. Now put only $y=-1$ to prove C.~f(-x)=f(x)+x^2f(-1)=f(x)~d -1 0 (−1,0) g n;u 0 -.26 0 .68 p;v -.26 .36 .26 .36 p
判断 D 要看零点附近的符号。试取 $x\ne0$ 时 $f(x)=x^2\ln|x|$，令 $f(0)=0$。对非零输入由对数乘法公式验证，任一为零也满足。~To test D, try $f(x)=x^2\ln|x|$ away from zero and $f(0)=0$. The product law for logarithms verifies the equation for nonzero inputs, and zero inputs work directly.~x^2y^2\ln|xy|=y^2x^2\ln|x|+x^2y^2\ln|y|~f x^2*ln(abs(x)) -1.48 -.0001 b;f x^2*ln(abs(x)) .0001 1.48 b
这个例子在 0 两边都低于 0，给出反例，故极小值没有保证。~In this example both sides dip below the value at zero. A local minimum is not guaranteed.~0<|x|<1\Rightarrow f(x)<f(0)=0~i x^2*ln(abs(x)) -1 -.001 r;i x^2*ln(abs(x)) .001 1 r;d -.61 -.184 - r;d .61 -.184 - r
@23.13 p+b #64 两类选修课如何搭配~Choosing courses from two groups
体育、艺术选修课各 4 门。选 2 或 3 门，且两类至少各选 1 门。一共有多少种选法？~There are four sport and four art electives. Choose two or three, including at least one from each group. How many selections are possible?
=N=16+24+24=64
:0 5.9 -.1 4.7 n~t .72 3.9 体育|Sport b 14 1.28;cells b 1.9 1 3.9 S₁ S₂ S₃ S₄;t .72 2.93 艺术|Art p 14 1.28;cells p 1.9 1 2.93 A₁ A₂ A₃ A₄
选两门只能各取一门。两类独立选择，乘法计数。~Two courses means one per group. Multiply the numbers of choices.~N_{1,1}=\binom41\binom41=16~cells g 1 1.6 1.91 S+A 4×4 16
选三门时，体育可选两门。先从四门中取两门，不考虑顺序。~For three courses take two sports first. Their order does not matter.~N_{2,1}=\binom42\binom41=24~cells g 1 1.6 1.08 2S+A 6×4 24
或选两门艺术。三类互不重叠，分类相加。~Alternatively choose two arts. The three cases are disjoint, so add them.~N_{1,2}=4\cdot6=24,\quad N=16+24+24=64~cells g 1 1.6 .25 S+2A 4×6 24
@23.16 o+v #(3*sqrt(5)/5) 两个焦点和一组反向向量~Two foci and opposite vectors
双曲线 $x^2/a^2-y^2/b^2=1$ 的焦点为左 $F_1$、右 $F_2$。A 在曲线上，B 在 y 轴上，$\vec{F_1A}\perp\vec{F_1B}$，$\vec{F_2A}=-\frac23\vec{F_2B}$。求离心率。~The hyperbola $x^2/a^2-y^2/b^2=1$ has left and right foci $F_1,F_2$. A lies on it and B on the vertical axis. If $\vec{F_1A}\perp\vec{F_1B}$ and $\vec{F_2A}=-\frac23\vec{F_2B}$, find its eccentricity.
=e=\frac{3\sqrt5}5
:-2.75 2.75 -2.27 2.72 e~d -1 0 F₁ k sw;d 1 0 F₂ k se;d 0 2 B p n;d 5/3 -4/3 A b se
设 $F_{1,2}=(\mp c,0),\ B=(0,t)$。从右焦点出发反向走原向量的三分之二，得到 A。图示按 $c=1$ 缩放。~Set $F_{1,2}=(\mp c,0)$ and $B=(0,t)$. From the right focus go two thirds of the opposite vector to reach A. The drawing uses $c=1$.~A=(5c/3,-2t/3)~v 1 0 0 2 p;v 1 0 5/3 -4/3 b
在左焦点用点积为零。取 B 在上方，另一种情况关于横轴对称。~At the left focus use a zero dot product. Put B above the axis. Reflection gives the other case.~(8c/3,-2t/3)\cdot(c,t)=0\Rightarrow t^2=4c^2~L r 0 2 -1 0 5/3 -4/3;L r -.9 .2 -.7 .1 -.8 -.1
分别计算 A 到两焦点的距离。~Compute the two focal distances.~AF_1=\frac{4\sqrt5}3c,\qquad AF_2=\frac{2\sqrt5}3c~a .33 -.67 4√5c/3 r sw;a 1.33 -.67 2√5c/3 b ne
A 在右支，两条焦半径之差等于 $2a$。回代给出离心率。~A lies on the right branch. Its focal difference equals $2a$, giving the eccentricity.~2a=AF_1-AF_2=\frac{2\sqrt5}3c\Rightarrow e=c/a=3/\sqrt5~p sqrt(5)/3*sqrt(1+9*x^2/4) x -2.2 2.2 g;p -sqrt(5)/3*sqrt(1+9*x^2/4) x -2.2 2.2 g
@23.17 tri+t - 两个角关系确定底边上的高~Find an altitude from two angle conditions
$\triangle ABC$ 中 $A+B=3C$ 且 $2\sin(A-C)=\sin B$。求 $\sin A$。再设 $AB=5$，求 AB 边上的高。~Triangle ABC has $A+B=3C$ and $2\sin(A-C)=\sin B$. Find $\sin A$, then the altitude to AB if $AB=5$.
=\sin A=\frac{3\sqrt{10}}{10},\qquad h=6
:-1.55 6.45 -1.26 7.22 q~L b 0 0 5 0 2 6 0 0;d 0 0 A k sw;d 5 0 B k se;d 2 6 C k n
把第一个关系代入内角和，确定 C。再把 $\sin B$ 写成 $\sin(A+C)$。~The angle sum determines C. Then write $\sin B$ as $\sin(A+C)$.~4C=\pi,\quad C=\pi/4,\quad 2\sin(A-\pi/4)=\sin(A+\pi/4)~arc 2 6 1.18 1.18 -1.892547 -1.107149 p;a 2.12 4.78 45° p s
展开后得到 $\sin A=3\cos A$。正弦为正，所以 A 为锐角，用单位圆或直角三角形取值。~Expansion gives $\sin A=3\cos A$. A positive sine forces a positive cosine. Use the right triangle to normalise.~\tan A=3,\quad \sin A=3/\sqrt{10},\quad\cos A=1/\sqrt{10}~arc 0 0 1 1 0 1.249046 g;u 2 6 2 0 r;d 2 0 H r s
算出 $\sin B$，用正弦定理把已知的 AB 转换为 AC。~Find $\sin B$ and use the sine rule to convert AB to AC.~\sin B=\frac{\sin A+\cos A}{\sqrt2}=\frac2{\sqrt5},\quad AC=5\frac{\sin B}{\sin C}=2\sqrt{10}~l 0 0 2 6 g;a 1 3 2√10 g w;a 3.5 0 5 b s
在直角三角形 AHC 中，斜边乘 A 的正弦即为高。~In right triangle AHC multiply the hypotenuse by $\sin A$ for the altitude.~CH=AC\sin A=6~l 2 0 2 6 r;L r 2 .42 2.42 .42 2.42 0;a 2 3 6 r e
@23.19 x+i - 指数函数的单调性与严格下界~Monotonicity and a strict lower bound
设 $f(x)=a(e^x+a)-x$。① 随 a 的取值讨论单调性。② 当 $a>0$ 时，证明 $f(x)>2\ln a+3/2$。~Let $f(x)=a(e^x+a)-x$. Classify monotonicity by a, then prove $f(x)>2\ln a+3/2$ for every $a>0$.
=a\le0:\ f'<0~在整个实轴上递减。~Decreasing throughout the real line.
=a>0:\ f'(-\ln a)=0~先递减后递增，分界点为 $-\ln a$。~Decreasing up to $-\ln a$, then increasing.
=f(x)-2\ln a-\tfrac32\ge\tfrac12\ln2>0
:-3.4 2.32 -3.3 5.1~f -exp(x)+1-x -3.3 2 b;f -x -3.3 2.25 s;a -2 2.86 a=−1 b n;a -2 2 a=0 s s
对 x 求导。参数非正时，$ae^x$ 永远不大于 0，不需要寻找零点。~Differentiate in x. For a nonpositive parameter the exponential term never exceeds zero, so there is no critical point.~a\le0\Rightarrow f'(x)=ae^x-1\le-1~m 1-exp(x)-x -2.88 1.05 b;v -1 1 1 -1 s
参数为正时，导数在 $-\ln a$ 处由负变正，左右两段依次递减、递增。图示取 $a=1/2$。~For positive a the derivative changes from negative to positive at $-\ln a$. The graph falls then rises. The example uses $a=1/2$.~ae^x=1\iff x=-\ln a,\quad \min_x f(x)=1+a^2+\ln a~!-3.3 3 -.7 4.4;f .5*exp(x)+.25-x -3.3 ln(2) b;f .5*exp(x)+.25-x ln(2) 3 g;d ln(2) 1.25-ln(2) 最低点|Minimum g n;u ln(2) 0 ln(2) 1.25-ln(2) g
要证所有 x 都在水平线上方，只需看最低点离目标线的高度差。~To prove the graph stays above the level, compare only the lowest point to the target line.~q(a)=\min_x f(x)-(2\ln a+\tfrac32)=a^2-\ln a-\tfrac12~l -3.16 1.5-2*ln(2) 2.94 1.5-2*ln(2) r;v ln(2) 1.5-2*ln(2) ln(2) 1.25-ln(2) p;a ln(2) .33 q p e
现在把横轴改为 a。高度差先减后增，在 $a=1/\sqrt2$ 处最小。~Switch the horizontal axis to a. The gap falls then rises, taking its minimum at $1/\sqrt2$.~q'(a)=2a-\frac1a,\quad q'(a)=0\iff a=1/\sqrt2~!-.28 2.23 -.5 3.6 xy a q;f x^2-ln(x)-.5 .015 2.19 b;d 1/sqrt(2) ln(2)/2 1/√2 g n
连最小差也严格为正，所以原不等式不可能取等号。~Even the smallest gap is strictly positive, excluding equality in the original inequality.~q(a)\ge q(1/\sqrt2)=\frac{\ln2}2>0~l 0 ln(2)/2 2.2 ln(2)/2 g;i ln(2)/2 0 2.18 g;a 1.56 ln(2)/2 (ln2)/2 g n
`);
addBook(tex`
@23.20 n - 两个等差数列的乘积结构~Two arithmetic sequences linked by a product
等差数列 $a_n$ 的公差 $d>1$，定义 $b_n=n(n+1)/a_n$。两数列的前 n 项和依次为 $S_n,T_n$。① 若 $3a_2=3a_1+a_3,\ S_3+T_3=21$，求 $a_n$。② 另设 $b_n$ 也是等差数列且 $S_{99}-T_{99}=99$，求 d。~An arithmetic sequence $a_n$ has difference $d>1$. Set $b_n=n(n+1)/a_n$ and write $S_n,T_n$ for their partial sums. Find $a_n$ if $3a_2=3a_1+a_3$ and $S_3+T_3=21$. Separately, if $b_n$ is arithmetic and $S_{99}-T_{99}=99$, find d.
=(1)\ a_n=3n,\qquad (2)\ d=\frac{51}{50}
:0 5 0 4 n~cells b 1 1.5 2.93 a₁ a₁+d a₁+2d
第一问代入三个相邻项，得到首项等于公差。因此分子里的 n 可以约去。~Substitute the three consecutive terms. The first equals the difference, so n cancels from the numerator.~3(a_1+d)=4a_1+2d\Rightarrow a_1=d,\quad a_n=dn,\quad b_n=(n+1)/d~cells b 1 1.5 1.97 d 2d 3d;cells g 1 1.5 1 2/d 3/d 4/d
前三项分别求和后解方程。$d>1$ 排除较小根。~Sum the first three terms of each sequence. The condition $d>1$ excludes the smaller root.~6d+9/d=21\Rightarrow (2d-1)(d-3)=0,\quad a_n=3n~!-.1 4.5 -3 36 xy d y;f 6*x+9/x .25 4.5 b;l 0 21 4.5 21 r;d .5 21 ½ s sw;d 3 21 3 g n;b 1 4.5 g
第二问重新开始。两个等差数列都是 n 的一次式，乘积恒为 $n(n+1)$，所以一次因子只能对应 n 或 $n+1$。~Restart for part two. Both sequences are linear in n since their product has degree two. Equality for all positive integers is a polynomial identity. The factors must match n and $n+1$.~a_n=dn+u,\quad (dn+u)(vn+w)\equiv n(n+1)\Rightarrow u=0\ \text{or}\ d~!0 6 0 4 n;t 3 3.4 n(n+1) k;v 2.83 3.06 1.5 2.36 b;v 3.17 3.06 4.5 2.36 p;cells b 1.5 3 1.89 dn d(n+1):p;cells g 1.5 3 .9 (n+1)/d n/d
将和之差除以 99，就是两个均值之差。1 至 99 的平均数为 50。若 $a_n=dn$，则 $b_n=(n+1)/d$。~Dividing the difference of sums by 99 gives a difference of means. The mean index is 50. If $a_n=dn$, then $b_n=(n+1)/d$.~50d-51/d=1\Rightarrow (d+1)(50d-51)=0\Rightarrow d=51/50~r .18 .48 2.82 2.28 g
另一种分配给出 $d=1$ 或负数，都不满足 $d>1$。~The other assignment gives 1 or a negative number. Neither exceeds 1.~51d-50/d=1\Rightarrow (d-1)(51d+50)=0~l 3.42 .55 5.58 2.24 r;l 3.42 2.24 5.58 .55 r
@23.21 p+n+app - 投篮权转移与期望次数~Turn changes and expected attempts
甲、乙等可能先投。命中者继续，未中换人。无论此前结果，甲、乙每次命中概率为 0.6、0.8。① 第二投由乙完成的概率是多少？② 第 i 投轮到甲的概率是多少？③ 前 n 投中甲的出手次数记为 Y，求 $E(Y)$。可用指示变量和的期望等于相应概率之和。~A and B are equally likely to start. A hit keeps the turn, a miss switches it. Each shot succeeds with probability 0.6 for A and 0.8 for B regardless of history. Find the probability of B taking shot two, the probability of A taking shot i, and the expected number Y of A attempts in n shots. Expectations of indicators may be added.
=P(B_2)=0.6,\quad p_i=\frac13+\frac16\left(\frac25\right)^{i-1}
=E(Y)=\frac n3+\frac5{18}\left[1-\left(\frac25\right)^n\right]
:0 6 0 5 n~d 1 3.8 甲|A b w;d 1 1.2 乙|B p w;d 5 3.8 甲|A b e;d 5 1.2 乙|B p e
第二投由乙完成有两条路，甲先投未中，或乙先投命中。各路概率乘上起手概率再相加。~B takes shot two if A starts and misses or B starts and hits. Multiply each path by the starting probability and add.~P(B_2)=0.5(0.4)+0.5(0.8)=0.6~v 1 3.8 5 1.2 p;v 1 1.2 5 1.2 p;a 3 1.2 0.8 p s;a 3.97 1.87 0.4 p ne
令 $p_i=P(A_i)$。甲下次出手的两条路对应甲命中和乙未中。~Set $p_i=P(A_i)$. A takes the next shot after either A hits or B misses.~p_{i+1}=0.6p_i+0.2(1-p_i)=0.4p_i+0.2~v 1 3.8 5 3.8 b;v 1 1.2 5 3.8 b;a 3 3.8 0.6 b n;a 2 1.85 0.2 b nw
先找代入后不变的概率 $1/3$。每轮离它的距离都变为上一轮的 $2/5$。~Solve for the fixed probability $1/3$. At each turn the distance from it is multiplied by $2/5$.~p_{i+1}-\tfrac13=\tfrac25(p_i-\tfrac13),\quad p_1-\tfrac13=\tfrac16~!0 8.6 .27 .56 xy i pᵢ;l 0 1/3 8.47 1/3 p;d 1 .5 ½ b n;d 2 .4 .4 b e;v 1 .5 2 .4 g;a 7 1/3 1/3 p s
按等比数列求通项。~Use the geometric progression for the deviation.~p_i=\frac13+\frac16(2/5)^{i-1}~D g 3 .36 4 .344 5 .3376 6 .33504 7 .334016 8 .3336064;F 1/3+(2/5)^(x-1)/6 1 8.4 g
每次轮到甲就记 1，否则记 0。把 n 个指示变量的期望相加，无需假设各轮独立。柱高分为固定部分与几何衰减部分。~Use an indicator for each A attempt. Add expectations without assuming independence. Each column splits into a constant base and a geometric excess.~E(Y)=\sum_{i=1}^np_i=\frac n3+\frac16\frac{1-(2/5)^n}{1-2/5}~!0 8.8 -.05 .58 xy i pᵢ;bars b 1 1 0 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3;bars g 1 1 1/3 1/6 1/15 2/75 .0106667 .00426667 .001706667 .000682667 .000273067;u 0 1/3 8.64 1/3 p;a 7 1/3 1/3 p n
@23.22 o+i+geo - 三个顶点在抛物线上的矩形~A rectangle with three corners on a parabola
P 到 x 轴与到 $F(0,1/2)$ 的距离相等，轨迹记为 W。① 求 W 的方程。② 矩形 ABCD 有三个顶点落在 W 上，证明其周长严格大于 $3\sqrt3$。~Let W consist of points equally far from the x-axis and $F(0,1/2)$. Find W. A rectangle ABCD has three vertices on W. Prove its perimeter is strictly greater than $3\sqrt3$.
=W:y=x^2+\frac14,\qquad L>3\sqrt3
!不妨令 A、B、C 在抛物线上。相邻两条弦的斜率正好是各自两端横坐标之和。~Call the three consecutive vertices A, B and C. Each chord slope equals the sum of the endpoint abscissas.
%等号极限会让一条边缩成零。矩形必须有两条正长度的邻边。~The limiting equality would collapse one side. A rectangle has two positive adjacent side lengths.
:-2.36 2.36 -.62 3.65 e~d 0 .5 F p nw;l -2.19 0 2.19 0 p;d 1 1.25 P b ne
从 P 向横轴作垂线。把两段距离平方相等写出来，消去 $y^2$。~Drop a perpendicular from P to the horizontal axis. Equate squared distances and cancel $y^2$.~x^2+(y-\tfrac12)^2=y^2\iff y=x^2+\tfrac14~L r 0 .5 1 1.25 1 0;d 1 0 H r s;f x^2+.25 -1.83 1.83 b
重命名使 A、B、C 是曲线上相邻的三点。设 B 的横坐标为 t，选绝对值较大的邻边斜率为 k，$m=|k|\ge1$。弦不会竖直，另一斜率为 $-1/k$。~Relabel three consecutive vertices on W as A, B and C. Write $x_B=t$. Call the steeper slope k with $m=|k|\ge1$. A chord cannot be vertical, and the other slope is $-1/k$.~\frac{x_A^2-t^2}{x_A-t}=x_A+t=k,\quad x_C+t=-1/k~!;f x^2+.25 -1.83 1.83 b;L g sqrt(2) 2.25 1/sqrt(2) 2.75 -1/sqrt(2) .75;d sqrt(2) 2.25 A r e;d 0 .25 B k s;d -1/sqrt(2) .75 C p w;d 1/sqrt(2) 2.75 D g n;l 0 .25 sqrt(2) 2.25 r;l 0 .25 -1/sqrt(2) .75 p
把两条边都投影到横轴。两段投影长度之和至少等于 A、C 的水平间距，而这个间距与 t 无关。~Project both sides onto the x-axis. The total projected length is at least the horizontal span from A to C, independent of t.~u=|x_A-t|,\ v=|x_C-t|,\quad u+v\ge|x_A-x_C|=m+\frac1m~u sqrt(2) 2.25 sqrt(2) -.18 s;u -1/sqrt(2) .75 -1/sqrt(2) -.18 s;w 0 sqrt(2) -.18 [] r;w -1/sqrt(2) 0 -.18 [] p;a .71 -.18 u r s;a -.35 -.18 v p s
恢复实际长度时，把较大的伸长倍数降到较小的那个。若 $m>1$，因 $u>0$，这一步严格变小。~To recover lengths, replace the larger scale factor by the smaller. When $m>1$ the reduction is strict since $u>0$.~\tfrac L2=u\sqrt{1+m^2}+v\sqrt{1+m^{-2}}\ge(m+1/m)\sqrt{1+m^{-2}}=\frac{(m^2+1)^{3/2}}{m^2}~l 0 .25 sqrt(2) 2.25 r 5;l 0 .25 -1/sqrt(2) .75 p 5
令右端为 h。导数在 $\sqrt2$ 前负后正，故最小值为 $3\sqrt3/2$。此时上一不等式严格。若 $m=1$，已有 $h(1)=2\sqrt2>3\sqrt3/2$。~Call the bound h. Its derivative changes from negative to positive at $\sqrt2$, where the preceding inequality is strict. At $m=1$, $h(1)=2\sqrt2>3\sqrt3/2$.~h'(m)=\frac{(m^2-2)\sqrt{m^2+1}}{m^3},\qquad L>3\sqrt3~!.78 3.36 2.39 3.85 xy m h;f (x^2+1)^(3/2)/x^2 1 3.32 b;l .82 3*sqrt(3)/2 3.28 3*sqrt(3)/2 g;d sqrt(2) 3*sqrt(3)/2 3√3/2 g s;d 1 2*sqrt(2) 2√2 p n
取 $k=\sqrt2$，把 B 向 A 移动。周长可以逼近下界，但真正达到它时 AB 会消失，矩形已经退化。~Fix $k=\sqrt2$ and slide B toward A. The perimeter approaches its bound, but at equality AB would collapse and the rectangle would degenerate.~t\to(\sqrt2/2)^-\Rightarrow AB\to0^+,\quad L\to3\sqrt3~!-2.36 2.36 -.62 3.98 e;special live box23
`);
