'use strict';
addBook(tex`
@18l.1,18w.2 z C 复商沿虚轴移动~A quotient on the imaginary axis
设 $z=\frac{1-i}{1+i}+2i$，求 $|z|$。~Find $|z|$ for $z=\frac{1-i}{1+i}+2i$.
?0;\frac12;1;\sqrt2
=|z|=1
:-2.2 2.2 -2.1 2.4 c~v 0 0 1 -1;d 1 -1 1−i;v 0 0 1 1 p;d 1 1 1+i p
分子分母同乘分母的共轭，商正好落在负虚轴。~Multiply both parts of the fraction by the conjugate of the denominator. The quotient lies on the negative imaginary axis.~\frac{(1-i)^2}{2}=-i~v 0 0 0 -1 r;d 0 -1 −i r sw
加上 $2i$，沿虚轴向上走两格。~Adding $2i$ moves the point two units up.~z=-i+2i=i~v 0 -1 0 1 g;d 0 1 i g nw
模是点到原点的距离。绿色终点落在单位圆上。~The modulus is the distance to the origin. The green endpoint lies on the unit circle.~|z|=\sqrt{0^2+1^2}=1~E 0 0 1 1 g;l 0 0 0 1 g 4;a 0 .4 1 g w
@18l.2 set+i B 看清补集的两个端点~Endpoints of a complement
实数集中，$A=\{x:x^2-x-2>0\}$，求 $A$ 的补集。~Find the complement in $\mathbb R$ of $A=\{x:x^2-x-2>0\}$.
?(-1,2);[-1,2];(-\infty,-1)\cup(2,\infty);(-\infty,-1]\cup[2,\infty)
=[-1,2]
:-3 4 -3 5~f x^2-x-2 -2.6 3.6
因式分解，找到图像与横轴的两个交点。~Factor to locate the two intercepts.~x^2-x-2=(x+1)(x-2)~d -1 0 −1 b nw;d 2 0 2
开口向上，图像在外侧才高于横轴，原集合不含端点。~The upward parabola is positive outside the roots. Both endpoints are excluded from the given set.~A=(-\infty,-1)\cup(2,\infty)~w -3 -1 0 -( r;w 2 4 0 )- r
取补集就要保留中间和两个零点。~Keep the interval between the roots and include both zeros.~x^2-x-2\le0~i x^2-x-2 -1 2 g;w -1 2 0 [] g
@18l.3,18w.3 s A 收入翻番，份额如何读~When the total doubles
全村总收入翻倍。按种植、养殖、第三产业、其他的顺序，前后占比分别为 $(60,30,6,4)\%$ 和 $(37,30,28,5)\%$。哪项说法错误？~Total rural income doubled. The shares of crops, livestock, services and other income changed from $(60,30,6,4)\%$ to $(37,30,28,5)\%$. Which claim is false?
?种植金额下降~Crop income fell;其他收入增长超过一倍~Other income more than doubled;养殖收入正好翻倍~Livestock income doubled;后来养殖与第三产业合计过半~Livestock and services together now exceed half the total
=60\longrightarrow74~种植收入增加，A 错。~Crop income rose, so A is false.
:0 10 0 92 n~l .4 12 9.6 12 s;bars b 1.2 2.3 12 60 30 6 4;t 1.55 6 种植|Crops;t 3.85 6 养殖|Livestock;t 6.15 6 三产|Services;t 8.45 6 其他|Other;t 2 87 蓝：之前|Blue_before b
把原总收入设为 100。新总收入是 200，种植占比虽降，实际金额却增加。~Take the original total as 100. With the new total at 200 the crop share fell but its value rose.~2\times37=74>60~B 1.65 12 2.3 86 r;t 1.2 76 60 b;t 2.65 85 74 r;t 7.6 87 橙：之后|Orange_after r
养殖翻倍，其他收入是原来的 2.5 倍，排除 B 和 C。~Livestock doubled. Other income is now 2.5 times as large. This confirms B and C.~\frac{60}{30}=2,\quad\frac{10}{4}=2.5~B 3.95 12 4.6 72 r;B 8.55 12 9.2 22 r;t 4.28 77 60 r;t 8.9 27 10 r
新总收入中，养殖和第三产业占 58%，所以 D 也成立。~The two sectors now make up 58% of the total. D is true as well.~30\%+28\%=58\%>50\%~B 6.25 12 6.9 68 r;t 6.6 73 56 r;u 4.32 81 6.65 81 g;t 5.55 87 58% g
@18l.4 n B 等差数列的前缀和~Arithmetic partial sums
等差数列首项为 $2$，前 $n$ 项和为 $S_n$，且 $3S_3=S_2+S_4$。求第 5 项。~An arithmetic sequence starts at 2. Its partial sums satisfy $3S_3=S_2+S_4$. Find term 5.
?-12;-10;10;12
=a_5=-10
:0 6 -12 5 xy n aₙ~d 1 2 2
因为相邻两和之差就是新加的一项，把等式化成一次差分。~Consecutive sums differ by one term. Subtract $2S_3$ to expose the common difference.~S_3=(S_4-S_3)-(S_3-S_2)=a_4-a_3=d~a 2.6 2 S₃=d p
前三项相加，得公差为负，所以各项沿直线向下排。~Sum the first three terms. A negative common difference places the terms on a descending line.~6+3d=d\Rightarrow d=-3~seq b 2 1 0 -1 -4 -7;u 1 2 5 -10 b
从第 1 项到第 5 项共走四步。~Term 5 is four steps from the first term.~a_5=2+4(-3)=-10~L g 4 -7 5 -7 5 -10;d 5 -10 −10 g
@18l.5,18w.6 x D 奇函数在原点的切线~Tangent to an odd cubic
$f(x)=x^3+(a-1)x^2+ax$ 是奇函数。求原点处切线。~The function $f(x)=x^3+(a-1)x^2+ax$ is odd. Find its tangent at the origin.
?y=-2x;y=-x;y=2x;y=x
=y=x
:-2 2 -4 4~d 0 0 O k se;F x^3+x^2+2x -2 2 s;a .83 3 a=2 s w
偶次项在 $x$ 换成 $-x$ 时不变，系数必须为零，曲线恢复中心对称。~An even power is unchanged under reflection of the input. Its coefficient must vanish to restore origin symmetry.~a-1=0\Rightarrow f(x)=x^3+x~f x^3+x -2 2 b;d 1 2 A;d -1 -2 −A b sw
导数在零点的值就是切线斜率。~Evaluate the derivative at zero for the slope.~f'(0)=(3x^2+1)|_{x=0}=1~L r 0 0 1 0 1 1;a 1 .5 1 r e
过原点、斜率为 1 的直线与蓝线在这里相切。~The slope-one line through the origin touches the blue curve here.~y-0=1(x-0)~l -2 -2 2 2 g;a 1.77 1.77 y=x g se
@18l.6,18w.7 v A 连续两个中点~Two successive midpoints
在 $\triangle ABC$ 中，$D$ 是 $BC$ 中点，$E$ 是 $AD$ 中点。记 $u=\overrightarrow{AB},v=\overrightarrow{AC}$，求 $\overrightarrow{EB}$。~In $\triangle ABC$, $D$ bisects $BC$ and $E$ bisects $AD$. With $u=\overrightarrow{AB},v=\overrightarrow{AC}$, find $\overrightarrow{EB}$.
?\frac34u-\frac14v;\frac14u-\frac34v;\frac34u+\frac14v;\frac14u+\frac34v
=\overrightarrow{EB}=\frac34u-\frac14v
:-1 7 -1 5 q~L s 2 4 0 0 6 0 2 4;d 2 4 A k n;d 0 0 B k sw;d 6 0 C k se
取 A 为共同起点，底边中点对应两个向量的平均。~Use A as the common origin. The midpoint of the base is the average of the endpoint vectors.~\overrightarrow{AD}=\frac{u+v}{2}~v 2 4 3 0;d 3 0 D b s
再取一次中点，系数还要减半。~Halve both coefficients again to reach E.~\overrightarrow{AE}=\frac{u+v}{4}~v 2 4 2.5 2 p;d 2.5 2 E p e
从 E 到 B，要用 B 的位置向量减去 E 的位置向量。~Subtract the position of E from that of B. The green arrow starts at E.~\overrightarrow{EB}=u-\frac{u+v}{4}~v 2 4 0 0 r;v 2.5 2 0 0 g
@18l.8 o+v D 抛物线弦与焦点向量~A focal dot product
$F$ 是 $y^2=4x$ 的焦点。斜率为 $2/3$ 的直线过 $(-2,0)$，截抛物线于 $M,N$。求 $\overrightarrow{FM}\cdot\overrightarrow{FN}$。~A line of slope $2/3$ through $(-2,0)$ meets $y^2=4x$ at $M,N$. For the focus $F$, find $\overrightarrow{FM}\cdot\overrightarrow{FN}$.
?5;6;7;8
=\overrightarrow{FM}\cdot\overrightarrow{FN}=8
:-3 5.4 -1.5 5 e~p x^2/4 x -2.3 5;d -2 0 (−2,0) k sw;d 1 0 F p s
由标准式读出焦点。用纵坐标表示横坐标便于代入。~Read the focus from standard form. Express the line in terms of $y$ to substitute directly.~F=(1,0),\quad x=\tfrac32y-2~l -3 -.666667 5.5 5 r
联立后得到两个纵坐标，再回代求横坐标。~Solve the quadratic for the ordinates and substitute back.~y^2-6y+8=0\Rightarrow y=2,4~d 1 2 M(1,2) r w;d 4 4 N(4,4) r se
从 F 画两个向量。第一个向量横分量为 0，点积只剩纵分量乘积。~Draw both vectors from F. The first has zero horizontal component, so only the vertical product remains.~(0,2)\cdot(3,4)=8~v 1 0 1 2 g;v 1 0 4 4 g
@18l.9 x C 分段函数的两个零点~One root on each branch
令 $f(x)=\begin{cases}e^x&x\le0\\\ln x&x>0\end{cases}$。若 $g(x)=f(x)+x+a$ 有两个零点，求 $a$ 的范围。~Let $f(x)=\begin{cases}e^x&x\le0\\\ln x&x>0\end{cases}$. For which $a$ does $g(x)=f(x)+x+a$ have two zeros?
?[-1,0);[0,\infty);[-1,\infty);[1,\infty)
=a\in[-1,\infty)
:-3.4 3.4 -3.5 4~f exp(x)+x -3.5 0 b;f ln(x)+x .012 3.5 p;d 0 1 (0,1) b nw
改看水平线与 $f(x)+x$ 的交点。右支严格递增，从负无穷走到正无穷，总能交一次。~Look for intersections with a horizontal level. The right branch increases from negative to positive infinity, so it always contributes one root.~f(x)+x=-a~l -3.5 0 3.5 0 r;d .567143 0 - r;a 2.7 0 a=0 r
左支也严格递增，但其最大值为 1，且能取到。让水平线正好经过端点。~The left branch increases to the attained maximum 1. Move the level through the endpoint.~x\le0:\quad x+e^x\in(-\infty,1]~^l -3.5 1 3.5 1 r;d 0 1 - r;d 1 1 (1,1) r se;a 2.7 1 −a=1 r
水平线至多高到 1 才有两个交点。乘负号后不等号反向。~The level must be at most 1 to intersect both branches. Negating reverses the inequality.~-a\le1\iff a\ge-1~r -3.4 1 3.4 -3.5 g
`);
addBook(tex`
@18l.10 geo+p A 两片月牙与三角形~Two lunes and a triangle
用直角三角形三条边各作直径画半圆，如图。Ⅰ 是三角形，Ⅱ 是两片月牙，Ⅲ 是另外两段弓形。在整幅图内均匀取点，落在三类区域的概率分别为 $p_1,p_2,p_3$。哪个等式一定成立？~Draw semicircles on the sides of a right triangle as shown. A uniform random point falls in the triangle I, the pair of lunes II or the two remaining segments III with probabilities $p_1,p_2,p_3$. Which identity must hold?
?p_1=p_2;p_1=p_3;p_2=p_3;p_1=p_2+p_3
=p_1=p_2
:-3 3 -.55 3.1 q~special lunes base
半圆面积与直径的平方成正比。橙色两半圆的面积为月牙与弓形之和。~Semicircle area is proportional to the squared diameter. The two smaller semicircles contain the lunes and the circular segments.~S_{\rm II}+S_{\rm III}=\tfrac{\pi}{8}(AB^2+AC^2)~special lunes legs
勾股定理把两个平方合成一个。蓝色大半圆由三角形和弓形组成。~By Pythagoras the two squares sum to the square of the hypotenuse. The large semicircle contains the triangle and the same segments.~S_{\rm I}+S_{\rm III}=\tfrac{\pi}{8}BC^2~special lunes hyp
两边减去相同的绿色弓形面积，剩下两块总面积相等。~Subtract the common green segments from equal areas.~AB^2+AC^2=BC^2\Rightarrow S_{\rm I}=S_{\rm II}~^special lunes common
均匀取点时概率之比就是面积之比。这个推理与图中直角边是否等长无关。~For uniform sampling, probability ratios equal area ratios. The reasoning works for unequal legs too.~\frac{p_1}{p_2}=\frac{S_{\rm I}}{S_{\rm II}}=1~^special lunes end
@18l.11 o B 直角落在哪个顶点~Where is the right angle?
双曲线 $\frac{x^2}{3}-y^2=1$ 的右焦点为 $F$。过 $F$ 的直线与两条渐近线分别交于 $M,N$。若 $\triangle OMN$ 为直角三角形，求 $MN$ 长。~A line through the right focus of $x^2/3-y^2=1$ meets the asymptotes at $M,N$. If $OMN$ is right-angled at a vertex, find $MN$.
?\frac32;3;2\sqrt3;4
=|MN|=3
:-1 4.6 -2.7 2.7 e~p sqrt(3+3*x^2) x -2.6 2.6;d 0 0 O k w
由标准式读出半焦距和两条渐近线。两渐近线斜率之积为 $-1/3$，不垂直。~Read off the focal distance and the two asymptotes. Their slope product is $-1/3$, so they are not perpendicular.~F=(2,0),\quad y=\pm x/\sqrt3~d 2 0 F p se;F x/sqrt(3) -1 4.6 k;F -x/sqrt(3) -1 4.6 k
直角只能在 M 或 N。利用对称性，设直线垂直于正斜率渐近线。~The right angle is at M or N. By symmetry take the line perpendicular to the positive-slope asymptote.~y=-\sqrt3(x-2)~f -sqrt(3)*(x-2) .5 3.5 r
分别联立两条渐近线，得到端点。~Intersect the line with each asymptote to locate the endpoints.~M=(\tfrac32,\tfrac{\sqrt3}2),\ N=(3,-\sqrt3)~d 1.5 sqrt(3)/2 M r;d 3 -sqrt(3) N r se;R s 0 0 1.5 sqrt(3)/2 3 -sqrt(3)
斜率的绝对值为 $\sqrt3$，实际长度是横向距离的两倍。~The absolute slope is $\sqrt3$, so the segment length is twice its horizontal span.~|MN|=(3-\tfrac32)\sqrt{1+3}=3~l 1.5 sqrt(3)/2 3 -sqrt(3) g 4;a 2.5 -.866 MN=3 g e
@18l.13,18w.14 i #6 在可行域上平移直线~Slide a line over a feasible region
已知 $x-2y\le2,\ x-y\ge-1,\ y\le0$。求 $3x+2y$ 的最大值。~Maximise $3x+2y$ under $x-2y\le2,\ x-y\ge-1,\ y\le0$.
=\max(3x+2y)=6
:-5 3 -4 2 e~f x/2-1 -5 3 s;f x+1 -5 3 s;l -5 0 3 0 k
把三个条件改写成纵坐标的上下界，公共区域正好是一个三角形。~Rewrite all constraints as upper or lower bounds for $y$. Their intersection is a triangle.~\frac{x}{2}-1\le y\le\min(x+1,0)~R b -4 -3 -1 0 2 0;d -4 -3 (−4,−3) b s;d -1 0 (−1,0) b n;d 2 0 (2,0) b s
同一个目标值对应一条斜率固定的直线。沿法向量方向移动，目标值逐渐增大。~Each objective value defines a line of fixed slope. Moving it in the normal direction increases that value.~y=-\tfrac32x+\tfrac z2~F -1.5*x-2 -4 2 r;v -1 -0.5 .5 .5 r
三个顶点的目标值分别为 $-18,-3,6$，最后接触的是最右端。~At the vertices the values are $-18,-3,6$. The support line last touches the rightmost vertex.~z_{\max}=3\cdot2+2\cdot0=6~f -1.5*x+3 .45 3.4 g;d 2 0 z=6 g n
@18l.14 n #-63 从部分和还原各项~Recover terms from partial sums
已知 $S_n=\sum_{j=1}^na_j=2a_n+1$，求 $S_6$。~If $S_n=\sum_{j=1}^n a_j=2a_n+1$, find $S_6$.
=S_6=-63
:0 7 -68 8 xy n Sₙ~d 0 0 S₀ k
首项要单独代入，注意它是负的。~Start at $n=1$. The first term is negative.~a_1=S_1=2a_1+1\Rightarrow a_1=-1~d 1 -1 −1 b s
相邻两个等式作差，常数 1 消失，后项是前项的两倍。蓝点表示各项。~Subtract adjacent equations to cancel the constant. Each term is twice the previous one. Blue dots show the terms.~a_n=2a_n-2a_{n-1}\Rightarrow a_n=2a_{n-1}~seq b 2 1 0 -2 -4 -8 -16 -32;d 6 -32 a₆=−32 b e
把各项累加成绿色的部分和，也可直接代回题设。~Accumulate the terms to get the green partial sums, or use the given identity.~S_6=2(-32)+1=-63~L g 0 0 1 -1 2 -3 3 -7 4 -15 5 -31 6 -63;d 6 -63 S₆=−63 g w
@18l.15 p #16 至少一人入选~At least one girl
从 2 名女生与 4 名男生中选出 3 人参赛。要求女生至少 1 人，有多少种选法？~Choose a team of three from two girls and four boys. How many teams include at least one girl?
=16
:0 12 0 6 n~cells b 3.5 1 5 G₁ G₂ B₁:p B₂:p B₃:p B₄:p
先列出所有不计次序的三人组。每个格子表示一种选法。~First count unordered teams of three. Each cell stands for one team.~\binom63=20~cells b 1.5 1 3.6 1 2 3 4 5 6 7 8 9 10;cells b 1.5 1 2.5 11 12 13 14 15 16 17 18 19 20
反面是一个女生也不选，这时只能从四名男生中挑三名。把这四组放在最后。~The complement consists of teams of three boys. Put these four teams last.~\binom43=4~cells r 7.5 1 2.5 × × × ×
除去橙色四组。也可按女生人数分成 1 人和 2 人两类交叉核算。~Remove the four orange teams. As a check, count teams with one girl and with two girls separately.~20-4=2\binom42+\binom22\binom41=16~r 1 3.15 11 4.05 g;r 1 2.05 7 2.95 g;t 6 1 12+4=16 g 19
@18l.16 t+x #-3*sqrt(3)/2 一个周期的最低点~Lowest point in one period
求 $f(x)=2\sin x+\sin 2x$ 在实数集上的最小值。~Find the global minimum of $f(x)=2\sin x+\sin 2x$.
=\min f=-\frac{3\sqrt3}{2}
:-.5 6.8 -3.5 3.5~f 2*sin(x)+sin(2*x) -.5 6.8 b
函数以 $2\pi$ 为周期，只需在一个完整周期内比较。~It suffices to compare values in one full period of length $2\pi$.~0\le x\le2\pi~b 0 2*pi b
导数用和差化积。令它为零，找出所有内部候选点。~Factor the derivative with a sum-to-product identity and locate all interior stationary points.~f'(x)=4\cos\tfrac{3x}2\cos\tfrac x2~d pi/3 3*sqrt(3)/2 π/3 r;d pi 0 π r;d 5*pi/3 -3*sqrt(3)/2 5π/3 r
端点及 $\pi$ 处都是零，另两点互为相反数。取最低的一点。~Both endpoints and $\pi$ give zero. The other two values are opposites. Select the lower one.~f(5\pi/3)=-\sqrt3-\tfrac{\sqrt3}2~d 0 0 - k;d 2*pi 0 - k;l 0 -3*sqrt(3)/2 2*pi -3*sqrt(3)/2 g;d 5*pi/3 -3*sqrt(3)/2 −3√3/2 g s
@18l.17 tri - 作高线求四边形的边~Drop a perpendicular in a quadrilateral
平面四边形 $ABCD$ 中，$\angle ADC=90^\circ,\angle DAB=45^\circ,AB=2,BD=5$。① 求 $\cos\angle ADB$。② 若 $DC=2\sqrt2$，求 $BC$。~In quadrilateral $ABCD$, $\angle ADC=90^\circ,\angle DAB=45^\circ,AB=2,BD=5$. (i) Find $\cos\angle ADB$. (ii) Find $BC$ when $DC=2\sqrt2$.
=\cos\angle ADB=\frac{\sqrt{23}}5,\quad BC=5
:-1 7.4 -1 3.8 q~L b 0 0 sqrt(2) sqrt(2) 6.210045 2.828427 6.210045 0 0 0;d 0 0 A k sw;d sqrt(2) sqrt(2) B k n;d 6.210045 2.828427 C k ne;d 6.210045 0 D k se;u sqrt(2) sqrt(2) 6.210045 0 s
从 B 向 AD 作垂线，记垂足为 H。左侧出现等腰直角三角形。~Drop $BH$ perpendicular to $AD$. The left triangle is isosceles and right-angled.~AH=BH=2\sin45^\circ=\sqrt2~l sqrt(2) sqrt(2) sqrt(2) 0 r;d sqrt(2) 0 H r s;R r 0 0 sqrt(2) 0 sqrt(2) sqrt(2)
在三角形 BHD 中用勾股定理，取邻边与斜边之比。~Apply Pythagoras in BHD, then divide the adjacent side by the hypotenuse.~HD=\sqrt{25-2},\quad\cos\angle ADB=\frac{HD}{5}~l sqrt(2) 0 6.210045 0 g 4;a 3.8 0 √23 g s
过 B 作 AD 的平行线交 DC 于 E。高度差正好也等于 $\sqrt2$。~Draw $BE$ parallel to $AD$, meeting $DC$ at E. The remaining height also equals $\sqrt2$.~BE=HD,\quad CE=DC-BH=\sqrt2~u sqrt(2) sqrt(2) 6.210045 sqrt(2) p;d 6.210045 sqrt(2) E p e
直角三角形 BEC 的两直角边和 BHD 对应相等。~The legs of BEC match the legs of BHD.~BC=\sqrt{23+2}=5~l sqrt(2) sqrt(2) 6.210045 2.828427 g 4;a 3.8 2.12 BC=5 g n
`);
addBook(tex`
@18l.19 o - 焦点弦两端为何等角~Equal angles from a focal chord
椭圆 $\frac{x^2}2+y^2=1$ 的右焦点为 $F$，过 F 作直线交椭圆于 $A,B$，另有 $M(2,0)$。① 弦竖直时求直线 $AM$。② 对所有这样的弦证明 $\angle OMA=\angle OMB$。~A line through the right focus $F$ of $x^2/2+y^2=1$ cuts it at $A,B$. Let $M=(2,0)$. (i) Find $AM$ for a vertical chord. (ii) Prove $\angle OMA=\angle OMB$ for every such chord.
=y=\pm\frac{\sqrt2}2(x-2)
=k_{MA}+k_{MB}=0\Rightarrow\angle OMA=\angle OMB
!以纵坐标为自变量写过 F 的弦，这样就能兼顾竖直弦。~Write the chord through F using the ordinate as the independent variable. This also covers vertical chords.
%水平弦需另行说明。两条斜率互为相反数时，还要确认两端都在 M 左边。~Handle the horizontal chord separately. Opposite slopes give the required ray angles because both points lie to the left of M.
:-1.9 2.6 -1.45 1.45 e~e 0 0 sqrt(2) 1 b;d 0 0 O k sw;d 2 0 M k e
由半轴长找到 $F$。竖直弦的两个端点只差一个纵坐标的符号。~Locate F from the semiaxes. The endpoints of the vertical chord have opposite ordinates.~c=\sqrt{2-1}=1,\quad x=1,\quad y=\pm1/\sqrt2~d 1 0 F p sw;l 1 -1.18 1 1.18 p;d 1 sqrt(2)/2 A p;d 1 -sqrt(2)/2 B p se
A 可以是任一端点，连接到 M 就得到两条可能的直线。~Either endpoint can be A. Connect each one to M to obtain the two possible lines.~k_{AM}=\frac{\pm1/\sqrt2}{1-2}=\mp\frac{\sqrt2}2~f (2-x)/sqrt(2) .15 2.46 g;f (x-2)/sqrt(2) .15 2.46 g
水平弦时两角均为零。其余弦写成 $x=1+ky$，图中取 $k=1/2$ 展示。~A horizontal chord gives two zero angles. Write every other chord as $x=1+ky$. The diagram uses $k=1/2$.~(1+ky)^2+2y^2=2~^d 1 0 F p sw;p 1+x/2 x -1.25 1.25 p;d 1.240253 .480506 A p;d .537525 -.924951 B p s
联立后以 $y$ 为未知量。只需要两根的和与积，无需分别求根。~Elimination gives a quadratic in $y$. Only the sum and product of the roots are needed.~(k^2+2)y^2+2ky-1=0~u 1.240253 .480506 0 .480506 s;u .537525 -.924951 0 -.924951 s;a 0 .480506 y₁ s w;a 0 -.924951 y₂ s w
等角可以转成两条斜率相加等于零。通分后观察分子。~Translate equal angles into opposite slopes. Combine the fractions and inspect the numerator.~k_{MA}+k_{MB}=\frac{2ky_1y_2-(y_1+y_2)}{(x_1-2)(x_2-2)}~l 2 0 1.240253 .480506 r;l 2 0 .537525 -.924951 r
韦达定理使分子两项相等。椭圆最右点也在 M 左侧，所以分母非零，两线段夹着同一条向左的射线。~By Viète the numerator vanishes. Since both points are left of M, neither denominator vanishes and both angles are measured from the same leftward ray.~2ky_1y_2=\frac{-2k}{k^2+2}=y_1+y_2~!;special live chord18
@18l.20 p+s - 先估计次品率，再决定是否全检~Estimate defects before inspecting the rest
一箱 200 件，次品相互独立，概率均为 $p\in(0,1)$，检出的次品一律换好。① 抽查 20 件，恰有 2 件次品的概率在哪个 $p_0$ 最大？② 实际抽检正好查出 2 件，取 $p=p_0$。每检一件花 2 元，每漏出一件赔 25 元。若到此为止，求检验与赔偿总费用 $X$ 的期望，再据此决定是否检完剩余的货。~A box holds 200 independent items, each defective with probability $p\in(0,1)$. Detected defects are replaced. (i) Which $p_0$ maximises the probability of exactly two defects in 20 checks? (ii) Two are found. Put $p=p_0$. Inspection costs 2 per item and each missed defect costs 25. Find the expected total cost $X$ if inspection stops and decide whether to check the rest.
=p_0=0.1,\quad E(X)=490
=400<490~按期望费用，应检查剩余 180 件。~Minimise expected cost by checking the remaining 180 items.
:0 .6 0 .34 xy p P~seq b 0 1 0 0
选出 2 件次品的位置，再把各件独立的概率相乘。~Choose the two defective positions and multiply the independent probabilities.~f(p)=\binom{20}2 p^2(1-p)^{18}~f 190*x^2*(1-x)^18 0 .62 b
把导数的正因子提出，剩下的因子只在 $0.1$ 变号。~Remove the positive factors of the derivative. The remaining linear factor changes sign only at 0.1.~f'(p)=380p(1-p)^{17}(1-10p)~b 0 .1 g;b .1 .6 r;t .05 .163 + g;t .24 .16 − r
先升后降，所以峰值对应的概率参数是 $0.1$。~The curve rises then falls. The maximising parameter is 0.1.~p_0=0.1,\quad f(p_0)\approx0.2852~u .1 0 .1 .28518 g;d .1 .28518 p₀=0.1 g
抽检费用已经产生。独立性给出余下次品数 Y 的期望。每个蓝格代表 20 件，橙格是已检的部分。~The first inspection cost is sunk. Independence gives the expected number Y left defective. Each cell stands for 20 items, with orange already inspected.~Y\sim B(180,0.1),\quad E(Y)=18~!0 11 0 5 n;cells b 1 1 3 20:r 20 20 20 20 20 20 20 20 20;t 6 1 180×0.1=18 b 20
若停检，按期望计算赔偿，别漏了最初的 40 元。~If inspection stops, add expected compensation to the initial cost of 40.~E(X)=40+25\times18=490~!0 10 0 600 n;B 1 68 4 108 b;B 1 108 4 558 r;t 2.5 38 停检|Stop k;t 2.5 312 450+40=490 k 17
若全检则没有赔偿，两种方案按同一口径比较，绿色比橙蓝合计少 90 元。~A full inspection leaves no liability. On the same cost basis the green option saves 90 in expectation.~200\times2=400<490~B 6 68 9 468 g;t 7.5 38 全检|All k;t 7.5 285 400 k 17;u 4 558 9 558 r;a 7.5 490 −90 g
@18l.21 x+i - 两极值点之间的割线~A secant between two extrema
$f(x)=\frac1x-x+a\ln x$。① 随 $a$ 讨论单调性。② 若有两个极值点 $x_1,x_2$，证明 $\frac{f(x_1)-f(x_2)}{x_1-x_2}<a-2$。~For $f(x)=1/x-x+a\ln x$, (i) classify monotonicity by $a$. (ii) If it has two extrema at $x_1,x_2$, prove the secant slope is less than $a-2$.
=a\le2:\ f\searrow\ (0,\infty)
=a>2:\ x_{1,2}=\frac{a\mp\sqrt{a^2-4}}2~先减到 $x_1$，再增至 $x_2$，之后递减。~Decreasing up to $x_1$, increasing to $x_2$, then decreasing.
=\frac{f(x_2)-f(x_1)}{x_2-x_1}<a-2
!求导后把 $a$ 与 $x+1/x$ 比较。两个交点的积是多少？~Use the derivative to compare $a$ with $x+1/x$. What is the product of the two intersection abscissae?
%割线斜率小于原点右侧 $x=1$ 处的切线斜率，单靠一张图或中值定理不能直接推出。~The graph suggests the comparison with the tangent at 1. The mean value theorem alone does not establish it.
:0 4.4 0 5 xy x y~f x+1/x .18 4.4 b;a 3.3 3.6 x+1/x b
定义域为正半轴。把导数乘以正数 $x$，就能用水平线与对勾函数的高低判断符号。~On the positive axis multiply the derivative by $x>0$. Compare a horizontal line with the reciprocal sum.~xf'(x)=a-(x+\tfrac1x)~l 0 1.6 4.4 1.6 r;a 3.75 1.6 a=1.6 r
对勾函数在 1 处最小。$a\le2$ 时导数非正，至多在一点为零，故原函数严格递减。~The reciprocal sum has its minimum at 1. For $a\le2$ the derivative is nonpositive with at most one isolated zero, giving strict decrease.~x+\tfrac1x-2=\tfrac{(x-1)^2}{x}\ge0~^l 0 2 4.4 2 r;d 1 2 (1,2) g s
$a>2$ 时有两个正根，按左右排列。图取 $a=5/2$，绿色带内导数为正，两侧为负。~For $a>2$ there are two positive roots in order. With $a=5/2$ the derivative is positive in the green band and negative on either side.~x_{1,2}=\frac{a\mp\sqrt{a^2-4}}2,\quad x_1x_2=1~^l 0 2.5 4.4 2.5 r;b .5 2 g;d .5 2.5 x₁ r nw;d 2 2.5 x₂ r ne
回到原函数，图示先减、再增、后减。两个极值点互为倒数，令 $x_2=t>1$。~Back on the original graph, the slope signs are negative, positive, negative. Write the reciprocal pair using $t=x_2>1$.~x_1=1/t,\quad a=t+1/t~!0 3.6 -.52 .52;f 1/x-x+2.5*ln(x) .2 3.7 b;d .5 -.232868 x₁ r s;d 2 .232868 x₂ r n;d 1 0 (1,0) p se
倒数替换会令函数值变号。把两端点连成割线，直接写出斜率。~Reciprocating the input reverses the sign. Connect the extrema and write the secant slope.~K=\frac{2f(t)}{t-1/t}=-2+\frac{2a\ln t}{t-1/t}~l .5 -.232868 2 .232868 r 3;a 1.5 .08 K r se
题目右侧是 $f'(1)$。由于 $a>0$ 且 $t>1$，约去正因子后只剩一个对数不等式。~The target bound equals $f'(1)$. Both $a$ and $t-1/t$ are positive, so cancellation leaves a logarithmic inequality.~K<a-2\iff t-1/t-2\ln t>0~f .5*(x-1) .1 2.05 g;a 1.8 .4 f′(1) g w
令左边为 $H(t)$。从 $H(1)=0$ 出发，导数在 $t>1$ 恒正，严格不等式就得到证明。~Call the difference $H(t)$. Starting at zero at 1 it has positive derivative for every $t>1$. This proves the strict bound.~H'(t)=\frac{(t-1)^2}{t^2}>0\quad(t>1)~!0.8 4 -.1 1.1 xy t H;i x-1/x-2*ln(x) 1 4 g;f x-1/x-2*ln(x) 1 4 g;d 1 0 H(1)=0 k;d 2 .113706 H(2)>0 g
@18l.22,18w.22 pol+c - 三个交点，哪一支相切~Which ray gives the third contact?
直角坐标中 $C_1:y=k|x|+2$。以原点为极点、正 $x$ 轴为极轴，$C_2:\rho^2+2\rho\cos\theta-3=0$。① 化 $C_2$ 为直角坐标方程。② 若两曲线恰有三个公共点，求 $C_1$。~Let $C_1$ be $y=k|x|+2$. In standard polar coordinates $C_2$ is $\rho^2+2\rho\cos\theta-3=0$. (i) Convert $C_2$ to Cartesian form. (ii) Determine $C_1$ if there are exactly three intersections.
=C_2:(x+1)^2+y^2=4
=C_1:y=2-\tfrac43|x|
!把两条射线都从顶点向外参数化，特别注意参数只能为正。~Measure distance horizontally from the vertex on each ray. Only positive parameters count.
%判别式为零只说明所在直线相切，切点还要落在指定的射线上。~A zero discriminant gives a tangent line. The point must lie on the intended ray.
:-3.8 2.6 -2.65 2.9 e~d 0 2 P k n;v 0 0 1.2 .9 p;d 1.2 .9 (ρ,θ) p
把极径平方与横向投影换成直角坐标，配方得到圆。~Convert squared radius and horizontal projection, then complete the square.~x^2+y^2+2x=3\iff(x+1)^2+y^2=4~!;e -1 0 2 2 b;d -1 0 C b sw;d 0 2 P k n
顶点 P 在圆外，向上或水平的射线碰不到圆。想得到三个交点，必须一条射线割圆，另一条相切。~The vertex is outside. Horizontal and upward rays miss the circle. Three contacts require one secant and one tangent.~CP=\sqrt5>2,\quad k<0~u -1 0 0 2 s;l 0 2 -3.5 -1.5 r;l 0 2 2.5 -.5 r
取 $s=|x|>0$，左、右支分别用负、正号。图示 $k=-1$ 时左支先与圆相交。~Put $s=|x|>0$. Use minus for the left ray and plus for the right. At the illustrated $k=-1$, the left ray already cuts the circle.~(1+k^2)s^2+(4k\pm2)s+1=0~d -.177124 1.822876 - r;d -2.822876 -.822876 - r
首尾系数均正。一次项系数低于临界值有两个正根，等于它有一个。左支系数更小，只能右切左割。~Both outer coefficients are positive. Below the threshold there are two positive roots and at equality one. The left coefficient is smaller, so the right must be tangent.~4k-2< -2\sqrt{1+k^2}=4k+2~!;e -1 0 2 2 b;d -1 0 C b sw;d 0 2 P k n;l 0 2 2.6 -1.46667 r;d .6 1.2 T r ne;u -1 0 .6 1.2 s
平方得到 $k=0$ 或 $-4/3$，正根条件排除 0。半径 CT 与右支垂直，左支有两个交点，满足题意。~Squaring gives 0 or $-4/3$. Only the latter satisfies the negative-coefficient condition. CT is perpendicular to the right ray, and the left has two contacts.~k(3k+4)=0,\quad k=-\tfrac43~l 0 2 -3.4 -2.53333 g;d -.144245 1.807673 A g nw;d -2.495755 -1.32767 B g sw
@18l.23,18w.23 i+x - 绝对值与开区间端点~Absolute values on an open interval
$f(x)=|x+1|-|ax-1|$。① $a=1$ 时解 $f(x)>1$。② 对每个 $x\in(0,1)$ 都有 $f(x)>x$，求 $a$ 的范围。~Let $f(x)=|x+1|-|ax-1|$. (i) Solve $f(x)>1$ at $a=1$. (ii) Find all $a$ for which $f(x)>x$ throughout $(0,1)$.
=x\in(\tfrac12,\infty),\qquad a\in(0,2]
:-2.7 3.3 -2.7 2.7~f abs(x+1)-abs(x-1) -2.8 3.4 b
按绝对值内的零点分段，三段依次为常数、斜线、常数。~The zeros inside the absolute values split the graph into two flat parts and one sloping part.~f(x)=\begin{cases}-2&x\le-1\\2x&-1<x<1\\2&x\ge1\end{cases}~d -1 -2 −1 b;d 1 2 1 b
画 $y=1$，寻找在它上方的蓝线，交点本身要去掉。~Draw $y=1$ and take the portion strictly above it. Exclude the crossing.~2x>1\Rightarrow x>\tfrac12~l -2.7 1 3.3 1 r;b .5 3.3 g;o .5 1 1/2 g s
第二问在正半轴。消去 $x$ 后，改看直线 $u=ax$ 能否始终处于两条水平线之间。~For the second part $x>0$. Cancel $x$ and ask whether $u=ax$ stays between the two levels.~|ax-1|<1\iff0<ax<2~!-.3 1.35 -.5 2.7 xy x u;r 0 0 1 2 g;u 0 2 1.3 2 k;u 1 0 1 2.55 k;f 1.25*x 0 1 b
$a\le0$ 不合下界。$a>2$ 时，$x=2/a$ 已经在开区间里碰到上界。~Nonpositive slopes fail the lower bound. If $a>2$, the line hits 2 at an interior point $2/a$.~a>2\Rightarrow0<2/a<1~f 2.5*x 0 1 r;d .8 2 2/a r
$a=2$ 只在区间外的端点碰到上界，故能取等。所有更小的正斜率也满足。~At slope 2 the upper boundary is reached only at the excluded endpoint. All smaller positive slopes work as well.~0<a\le2~f 2*x 0 1 g;o 1 2 (1,2) g se;o 0 0 - g
`);
addBook(tex`
@18w.1 set A 两个集合的公共元素~What belongs to both sets?
已知 $A=\{0,2\}$，$B=\{-2,-1,0,1,2\}$。求 $A\cap B$。~Given $A=\{0,2\}$ and $B=\{-2,-1,0,1,2\}$, find $A\cap B$.
?\{0,2\};\{1,2\};\{0\};\{-2,-1,0,1,2\}
=A\cap B=\{0,2\}
:-3.6 3 0 5 n~t -3 3.9 A b;cells b -2 1 3.9 - - 0 - 2;t -3 2.5 B p;cells p -2 1 2.5 −2 −1 0 1 2
在同一列对齐相同的数。A 中的每个元素在 B 中都能找到。~Align equal numbers in columns. Every entry in A also occurs in B.~0\in B,\quad2\in B~r -.5 2 .5 4.4 g;r 1.5 2 2.5 4.4 g
取交集只保留两行都出现的列。~Keep only the columns present in both rows.~A\subseteq B\Rightarrow A\cap B=A~t -3 1 A∩B g;cells g 0 1 1 0 - 2
@18w.4 o C 焦点决定长半轴~The focus determines the major semiaxis
椭圆 $\frac{x^2}{a^2}+\frac{y^2}4=1$ 有焦点 $(2,0)$，求离心率。~One focus of $x^2/a^2+y^2/4=1$ is $(2,0)$. Find its eccentricity.
?\frac13;\frac12;\frac{\sqrt2}2;\frac{2\sqrt2}3
=e=\frac{\sqrt2}{2}
:-3.5 3.5 -2.8 2.8 e~d 2 0 F(2,0) r s;d 0 2 B(0,2) b n;d 0 0 O k sw
焦点在横轴，竖直半轴是短半轴。把焦点与上顶点相连。~The horizontal focal axis makes the vertical semiaxis the minor one. Join the focus to the upper vertex.~b=c=2~L r 0 2 0 0 2 0;u 0 2 2 0 p
直角三角形 OBF 的斜边等于长半轴，勾股定理确定 $a$。~The hypotenuse of OBF has length equal to the major semiaxis. Use Pythagoras.~a^2=b^2+c^2=8~e 0 0 sqrt(8) 2 b;a 1 1 a=2√2 p
比较焦点距中心的距离和长半轴长。~Divide the focal distance from the centre by the major semiaxis.~e=c/a=2/\sqrt8~l 0 0 sqrt(8) 0 g 4;d sqrt(8) 0 A g
@18w.8 t B 降幂读周期与最大值~Reduce powers to read the period
$f(x)=2\cos^2x-\sin^2x+2$。以下哪组是最小正周期 $T$ 和最大值 $M$？~For $f(x)=2\cos^2x-\sin^2x+2$, choose the least positive period $T$ and maximum $M$ in that order.
?(\pi,3);(\pi,4);(2\pi,3);(2\pi,4)
=T=\pi,\quad M=4
:-3.8 6.6 -.3 5~f 2*cos(x)^2-sin(x)^2+2 -3.8 6.6 b
用平方和为 1 消去正弦项，先看最大、最小高度。~Eliminate sine using the Pythagorean identity. Read the extreme heights first.~f(x)=1+3\cos^2x\in[1,4]~l -3.8 1 6.6 1 s;l -3.8 4 6.6 4 g;d 0 4 4 g
降幂后角频率为 2，连续两峰之间就是最小正周期。~After power reduction the angular frequency is 2. Consecutive peaks are one fundamental period apart.~f(x)=\tfrac52+\tfrac32\cos2x~b 0 pi b;d pi 4 π g;d pi/2 1 1 p s
标出一个完整周期，检查两个端点都达到最大值 4。~Mark a full cycle. Both endpoints reach the maximum 4.~T=2\pi/2=\pi,\quad M=4~v 0 4.45 pi 4.45 g;a pi/2 4.45 T=π g n
@18w.11 t B 同一终边的两个纵坐标~Two points on one terminal ray
角 $\alpha$ 从正 $x$ 轴量起。$A(1,a),B(2,b)$ 在终边上，$\cos 2\alpha=\frac23$。求 $|a-b|$。~The terminal ray of an angle $\alpha$ measured from the positive $x$ axis contains $A=(1,a)$ and $B=(2,b)$. If $\cos2\alpha=2/3$, find $|a-b|$.
?\frac15;\frac{\sqrt5}5;\frac{2\sqrt5}5;1
=|a-b|=\frac{\sqrt5}{5}
:-.5 3 -1.6 1.65 e~d 0 0 O k sw;u 1 -1.32 1 1.32 s;u 2 -1.32 2 1.32 s
同一射线有相同的斜率。图中先画上方一种可能。~Points on one ray have the same slope. Start with the upper possibility.~a=\tan\alpha,\quad b=2a~l 0 0 3 3/sqrt(5) b;d 1 1/sqrt(5) A b;d 2 2/sqrt(5) B b
倍角公式可以直接解出斜率的平方。还存在关于横轴对称的情形。~The double-angle formula gives the squared slope. A reflected ray is possible too.~\tan^2\alpha=\frac{1-\cos2\alpha}{1+\cos2\alpha}=\frac15~l 0 0 3 -3/sqrt(5) p;D p 1 -1/sqrt(5) 2 -2/sqrt(5)
两种情况下高度差的绝对值相同。~The vertical difference has the same magnitude in both cases.~|a-b|=|a|=1/\sqrt5~u 1 1/sqrt(5) 2 1/sqrt(5) g;l 2 1/sqrt(5) 2 2/sqrt(5) g 4;a 2 .67 |a| g e
@18w.12 x+i D 比较分段函数的两次输入~Ordering two inputs on a plateau
$f(u)=\begin{cases}2^{-u}&u\le0\\1&u>0\end{cases}$。求使 $f(x+1)<f(2x)$ 的所有 $x$。~For $f(u)=\begin{cases}2^{-u}&u\le0\\1&u>0\end{cases}$, solve $f(x+1)<f(2x)$.
?(-\infty,-1];(0,\infty);(-1,0);(-\infty,0)
=x\in(-\infty,0)
:-3 3 -.4 5 xy u f~f 2^(-x) -3 0;f 1 0 3
函数在负半轴严格递减，从零起恒为 1。若 $x\ge0$，两个输入都落在平段。~The function decreases strictly to the left of zero and is flat from zero onwards. Both inputs are on the plateau if $x\ge0$.~x\ge0\Rightarrow f(x+1)=f(2x)=1~b 0 3 s;d 1 1 2x r s;d 1.5 1 x+1 p
若 $x<0$，则 $2x$ 落在严格递减的一段，而 $x+1$ 在它右方，函数值必然更小。图取 $x=-1/2$。~For $x<0$, the point $2x$ lies on the falling branch and $x+1$ lies farther right, so its value is smaller. Here $x=-1/2$.~2x<0,\quad x+1-2x=1-x>0~^d -1 2 2x r nw;d .5 1 x+1 p;u -1 2 .5 2 s;v .5 2 .5 1 g
汇总时回到未知数 $x$ 的数轴。零点两值相等，不能取。~Return to the number line for $x$. Equality at zero excludes the endpoint.~f(x+1)<f(2x)\iff x<0~!-3 3 -1 1 n;v -3 0 3 0 k;w -3 0 0 -) g - 0;t -1.5 .35 x<0 g;t 2 -.2 x k
@18w.13 x #-7 对数值反推真数~Invert a logarithmic condition
$f(x)=\log_2(x^2+a)$ 且 $f(3)=1$。求 $a$。~Find $a$ if $f(x)=\log_2(x^2+a)$ and $f(3)=1$.
=a=-7
:0 4 -3 3~d 3 1 (3,1) g
在对数曲线上，纵坐标为 1 对应的真数正好是 2。~On a base-two logarithm, the height 1 corresponds to argument 2.~\log_2 u=1\iff u=2~!0 5 -3 3 xy u y;f ln(x)/ln(2) .1 5;d 2 1 (2,1) r;u 2 1 2 0 r
把输入 3 代入真数，得到唯一的参数。回到原图检查真数为正。~Insert 3 in the argument to determine the parameter. The resulting curve passes through the required point with positive argument.~9+a=2\Rightarrow a=-7~!1.9 4.1 -3.3 3.7;f ln(x^2-7)/ln(2) 2.647 4.2 b;u sqrt(7) -3.3 sqrt(7) 3.7 s;d 3 1 (3,1) g
@18w.15 c #2sqrt(2) 弦心距和半弦长~A chord from its distance to the centre
直线 $y=x+1$ 截圆 $x^2+y^2+2y-3=0$ 于 A、B。求 $|AB|$。~The line $y=x+1$ cuts the circle $x^2+y^2+2y-3=0$ at A and B. Find $|AB|$.
=|AB|=2\sqrt2
:-3 3 -3.6 2.2 e~f x+1 -3 2 r
配方读出圆心和半径，再看弦的位置。~Complete the square to locate the centre and radius.~x^2+(y+1)^2=4,\quad C=(0,-1)~e 0 -1 2 2 b;d 0 -1 C b e;d -2 -1 A r w;d 0 1 B r ne
圆心向弦作垂线，弦被平分。用点到直线的距离公式。~The perpendicular from the centre bisects the chord. Use the point-to-line distance formula.~CH=\frac{|0-(-1)+1|}{\sqrt2}=\sqrt2~l 0 -1 -1 0 p;d -1 0 H p nw
半径、半弦长与弦心距构成直角三角形，最后记得乘二。~Radius, half-chord and perpendicular distance form a right triangle. Double the half-chord.~AB=2\sqrt{2^2-(\sqrt2)^2}~R g 0 -1 -1 0 0 1;l -2 -1 0 1 g 4
@18w.16 tri #2/sqrt(3) 面积由角和边积确定~Area from an angle and a product
$\triangle ABC$ 中各角对边为 $a,b,c$。若 $b\sin C+c\sin B=4a\sin B\sin C$，$b^2+c^2-a^2=8$，求面积。~With usual triangle notation, $b\sin C+c\sin B=4a\sin B\sin C$ and $b^2+c^2-a^2=8$. Find the area.
=S=\frac{2\sqrt3}{3}
:-.5 3.3 -.65 1.9 q~L b 0 0 2.14914 0 1.86121 1.07457 0 0;d 0 0 A k sw;d 2.14914 0 B k se;d 1.86121 1.07457 C k n
由正弦定理把边都换成角的正弦，约去正因子，得到两种角度可能。~Use the sine rule to replace the sides. Cancel positive factors to obtain two possible angles.~2=4\sin A\Rightarrow A=30^\circ\ \text{or}\ 150^\circ~arc 0 0 .75 .75 0 pi/6 r;a .67 .18 A r s
余弦定理给出正的余弦值，排除钝角。图画出符合条件的一例。~The cosine rule forces a positive cosine and rules out the obtuse case. One valid triangle is shown.~2bc\cos A=8>0\Rightarrow A=30^\circ~l 0 0 1.86121 1.07457 g;l 0 0 2.14914 0 g;a 1 .577 b g nw;a 1.3 0 c g s
不必分别求出两条边。把面积与已知的余弦项相除，留下正切。~The sides need not be found separately. Divide the area expression by the known cosine product.~S=\tfrac12bc\sin A=2\tan A=\tfrac2{\sqrt3}~R g 0 0 2.14914 0 1.86121 1.07457;u 1.86121 1.07457 1.86121 0 p
`);
addBook(tex`
@18w.17 n - 除以序号，发现等比~Divide by the index
$a_1=1,\ n a_{n+1}=2(n+1)a_n$，令 $b_n=a_n/n$。① 求 $b_1,b_2,b_3$。② 判断 $b_n$ 是否成等比数列并说明理由。③ 求 $a_n$ 的通项。~Given $a_1=1$ and $n a_{n+1}=2(n+1)a_n$, put $b_n=a_n/n$. (i) Find the first three values of $b_n$. (ii) Is it geometric? Justify. (iii) Find $a_n$.
=(b_1,b_2,b_3)=(1,2,4)
=b_n=2^{n-1},\qquad a_n=n2^{n-1}
:0 6 0 16 xy n y~d 1 1 1
先代入 $n=1,2$ 得前三项，再逐项除以所在位置。~Apply the recurrence at 1 and 2, then divide each term by its index.~a_1=1,\ a_2=4,\ a_3=12~seq b 1 1 0 1 4 12;d 3 12 a₃=12 b
绿色各项看似翻倍，不能只根据三项下结论。~The green terms suggest doubling. Three terms alone are not a proof.~b_1=1,\quad b_2=2,\quad b_3=4~seq g 1 1 0 1 2 4;d 3 4 b₃=4 g
原等式两边除以 $n(n+1)$，就把猜想变成对每个 n 都成立的递推式。~Divide by $n(n+1)$ to establish the doubling law at every index.~\frac{a_{n+1}}{n+1}=2\frac{a_n}n\Rightarrow b_{n+1}=2b_n~seq g 4 1 0 8 16;F 2^(x-1) 1 5 g
$b_n$ 首项为 1，公比为 2。把之前除掉的序号乘回来。~The geometric sequence starts at 1 with ratio 2. Multiply by the index to recover the original terms.~a_n=nb_n=n2^{n-1}~!0 6 0 90 xy n y;seq g 1 1 0 1 2 4 8 16;seq b 1 1 0 1 4 12 32 80;d 5 80 a₅=80 b w;d 5 16 b₅=16 g e
@18w.19 s+p - 直方图估计节水量~Estimate water savings from a histogram
换节水龙头前后各观测 50 天。用水量从 0 起，按组距 $0.1\,\mathrm{m^3}$ 左闭右开分组。前、后频数依次是 $(1,3,2,4,9,26,5)$ 与 $(1,5,13,10,16,5,0)$。① 画更换后的频率分布直方图。② 估计日用量小于 $0.35$ 的概率。③ 用组中值估计一年 365 天节水量。~Observe 50 days before and 50 after changing taps. Bin daily volume from 0 in left-closed, right-open intervals of width $0.1\,\mathrm{m^3}$. Counts before and after are $(1,3,2,4,9,26,5)$ and $(1,5,13,10,16,5,0)$. (i) Draw the new relative-frequency histogram. (ii) Estimate the probability of using under 0.35 per day. (iii) Estimate annual savings from class midpoints over 365 days.
=h=(0.2,1,2.6,2,3.2,1)
=P\approx0.48,\quad \Delta V\approx47.45\,\mathrm{m^3}
%直方图的高度是频率除以组距，概率由面积给出。组内分布均匀是估计时的假设。~Histogram height is relative frequency per unit width. Area gives probability. The within-bin uniformity is an estimate.
:0 .72 0 3.75 xy m³ 密度|Density~u .1 0 .1 3.55 f;u .2 0 .2 3.55 f;u .3 0 .3 3.55 f;u .4 0 .4 3.55 f;u .5 0 .5 3.55 f;u .6 0 .6 3.55 f
每个矩形的面积等于该组频率，因此柱高等于频数除以 5。~The area of each rectangle is its relative frequency. Divide each count by 5 to get its height.~h_i=\frac{n_i}{50\times0.1}=\frac{n_i}5~r 0 0 .1 .2 b;r .1 0 .2 1 b;r .2 0 .3 2.6 b;r .3 0 .4 2 b;r .4 0 .5 3.2 b;r .5 0 .6 1 b;t .05 .43 0.2 b;t .15 1.22 1 b;t .25 2.82 2.6 b;t .35 2.22 2 b;t .45 3.42 3.2 b;t .55 1.22 1 b
标出 $0.35$。前三组全取，第 4 组按区间长度取一半。~Mark 0.35. Include all of the first three bins and half the fourth by width.~P\approx\frac{1+5+13+10/2}{50}=0.48~B 0 0 .1 .2 g;B .1 0 .2 1 g;B .2 0 .3 2.6 g;B .3 0 .35 2 g;u .35 0 .35 3.6 r;a .35 2.8 0.35 r
用组中值近似每一天的用量，按频数加权。蓝点和绿点是前后两组均值。~Multiply each midpoint by its frequency and divide the totals by 50. Blue and green show the old and new means.~\bar x_{\rm old}=\frac{24}{50}=0.48,\quad\bar x_{\rm new}=\frac{17.5}{50}=0.35~!0 .72 0 31 xy m³ 天|Days;bars b .037 .1 0 1 3 2 4 9 26 5;seq g .063 .1 0 1 5 13 10 16 5 0;u .48 0 .48 30 b;u .35 0 .35 30 g;d .48 28 0.48 b ne;d .35 28 0.35 g nw
两均值相差 $0.13$ 立方米，乘全年天数得到节水量估计。~The gap between the means is $0.13$ cubic metres per day. Multiply by the number of days.~365(0.48-0.35)=47.45~v .48 22 .35 22 r;a .415 22 0.13 r n
@18w.20 o - 抛物线弦与一对等角~A parabolic chord and equal angles
$C:y^2=2x$，$A(2,0), B(-2,0)$。过 A 的直线与 C 相交于 $M,N$。① 直线竖直时求 $BM$。② 证明 $\angle ABM=\angle ABN$。~A line through $A=(2,0)$ meets $y^2=2x$ in two points $M,N$, and $B=(-2,0)$. (i) Find the line $BM$ for a vertical chord. (ii) Prove $\angle ABM=\angle ABN$.
=y=\pm\frac{x+2}2
=k_{BM}+k_{BN}=0\Rightarrow \angle ABM=\angle ABN
:-3 9 -3.5 5 e~p x^2/2 x -4 4.3 b;d 2 0 A p s;d -2 0 B k w
取 $x=2$，代入抛物线方程。上、下两个点都有可能叫 M。~Set $x=2$ in the parabola. Either intersection could be named M.~M=(2,\pm2)~l 2 -3 2 4.5 p;d 2 2 M p;d 2 -2 N p se
两点式给出过 B 的直线。~Use the two points to find the line through B.~k_{BM}=\pm 2/4=\pm\tfrac12~f (x+2)/2 -3 6 g;f -(x+2)/2 -3 5 g
水平线与此抛物线只有一个交点。其余直线可统一写成 $x=2+ky$，图示取 $k=1.5$。~A horizontal line has only one intersection. For all other chords write $x=2+ky$. The example uses $k=1.5$.~y^2-2ky-4=0~^p 2+1.5*x x -2.5 4.5 p;d 8 4 M p;d .5 -1 N p se
记录两个纵坐标的和与积，积为负意味着两点分居横轴两侧。~Use the sum and product of the ordinates. Their negative product puts them on opposite sides of the axis.~y_1+y_2=2k,\quad y_1y_2=-4~u 8 4 0 4 s;u .5 -1 0 -1 s;a 0 4 y₁ s w;a 0 -1 y₂ s w
连接 BM、BN，斜率各为 $y_i/(4+ky_i)$。通分时分子两项正好抵消。~Draw BM and BN. Their slopes are $y_i/(4+ky_i)$. The combined numerator vanishes.~4(y_1+y_2)+2ky_1y_2=8k-8k=0~l -2 0 8 4 r;l -2 0 .5 -1 r
两交点的横坐标都非负，均在 B 右侧。斜率互为相反数，夹角相等。~Both abscissae are nonnegative, placing both endpoints to the right of B. Opposite slopes now imply equal angles.~\angle ABM=\angle ABN~!-3 9.4 -4.9 4.9 e;special live parab18
@18w.21 x+i - 从给定极值点到整体非负~From a turning point to a global bound
$f(x)=ae^x-\ln x-1$。① 若 $x=2$ 为极值点，求 $a$ 和单调区间。② 若 $a\ge1/e$，证明 $f(x)\ge0$。~Let $f(x)=ae^x-\ln x-1$. (i) Given an extremum at $x=2$, find $a$ and the intervals of monotonicity. (ii) Prove $f(x)\ge0$ for $a\ge1/e$.
=a=\frac1{2e^2}~第一问在 $(0,2)$ 递减，在 $(2,\infty)$ 递增。~In part (i) it decreases on $(0,2)$ and increases on $(2,\infty)$.
=a\ge1/e\Rightarrow f(x)\ge f_{1/e}(1)=0
:0 4.6 -2.2 3.3~u 2 -2.1 2 3.1 s;a 2 .1 x=2 s
定义域为 $x>0$，函数可导，内部极值点的导数必为零。~The domain is $x>0$. At an interior extremum the derivative must vanish.~f'(2)=ae^2-\tfrac12=0\Rightarrow a=\tfrac1{2e^2}~f exp(x-2)/2-ln(x)-1 .02 4.6 b;d 2 -1.193147 P b s
第一问的 $a$ 为正，二阶导数始终为正，所以导数过零后由负转正。~With this positive value of $a$ the second derivative is positive throughout. The derivative crosses zero from below.~f''(x)=ae^x+1/x^2>0~f exp(x-2)/2-1/x .35 4.4 r;d 2 0 - r;b 0 2 r;b 2 4.55 g
第二问的参数条件已经改变。固定正的 $x$，函数值随 $a$ 增大而增大，先研究下界对应的曲线。~The second part changes the parameter. At each fixed positive $x$, increasing $a$ raises the graph. Start with the smallest allowed coefficient.~f(x)\ge g(x)=e^{x-1}-\ln x-1~!0 3.2 -.6 3.3;f exp(x-1)-ln(x)-1 .025 3.2 b;F .5*exp(x)-ln(x)-1 .025 3.2 s;i .5*exp(x)-ln(x)-1 .1 2.3 g exp(x-1)-ln(x)-1
同样用二阶导数判断导数严格递增。这次导数的零点在 1。~Again the second derivative is positive. Now the strictly increasing derivative vanishes at 1.~g''(x)>0,\quad g'(1)=1-1=0~f exp(x-1)-1/x .45 2.35 r;d 1 0 (1,0) r s
因此蓝线先减后增，在 $x=1$ 与横轴相切。其他允许的曲线都在其上方。~The blue curve falls then rises and touches the axis at 1. No allowed curve lies below it.~f(x)\ge g(x)\ge g(1)=0~l .32 0 1.88 0 g 4;d 1 0 min=0 g n
`);
