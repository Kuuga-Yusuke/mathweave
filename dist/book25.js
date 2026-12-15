'use strict';
addBook(tex`
@25.1 z C 乘以虚数单位后的虚部~Imaginary part after multiplying by i
求 $(1+5i)i$ 的虚部。~What is the imaginary part of $(1+5i)i$?
?-1;0;1;6
=\operatorname{Im}[(1+5i)i]=1
:-6.3 3.2 -1.6 6.3 c~v 0 0 1 5 b;d 1 5 1+5i b ne
复平面上乘以 i，向量绕原点逆时针旋转 $90^\circ$。~Multiplication by i rotates a vector a quarter turn anticlockwise.~(1+5i)i=i+5i^2=-5+i~arc 0 0 sqrt(26) sqrt(26) 1.373401 2.944197 p;v 0 0 -5 1 g;d -5 1 −5+i g n
虚部是纵坐标，即 i 前面的实数系数。~Read the vertical coordinate, the real coefficient of i.~\operatorname{Im}(-5+i)=1~u -5 1 0 1 r;d 0 1 1 r e
@25.2 set C 数补集中的元素~Count the complement
全集 U 由小于 9 的正整数组成。$A=\{1,3,5\}$，求 A 在 U 中的补集的元素个数。~U contains all positive integers below 9. How many elements are in the complement of $A=\{1,3,5\}$ in U?
?0;3;5;8
=|U\setminus A|=5
:0 9 0 4.6 n~cells b 1 1 3.75 1 2 3 4 5 6 7 8
从 1 数到 8，不能包括 0 和 9。先标出 A 中的三个数。~Count from 1 through 8, excluding 0 and 9. Mark the three elements of A.~|U|=8,\quad|A|=3~cells r 1 1 2.36 1 - 3 - 5
补集保留其余五个元素，包括奇数 7。~The complement keeps the five remaining elements, including the odd number 7.~U\setminus A=\{2,4,6,7,8\}~cells g 1 1 1 - 2 - 4 - 6 7 8
@25.3 o D 虚实轴之比与离心率~Conjugate axis and eccentricity
双曲线的虚轴长是实轴长的 $\sqrt7$ 倍，求离心率。~The conjugate axis of a hyperbola is $\sqrt7$ times its transverse axis. Find its eccentricity.
?\sqrt2;2;\sqrt7;2\sqrt2
=e=2\sqrt2
:-3.77 3.77 -3.47 3.47 e~p sqrt(1+x^2/7) x -3.4 3.4 b;p -sqrt(1+x^2/7) x -3.4 3.4 b
以实半轴为单位画图。长度同时除以 2 后，半轴比仍不变。~Use the transverse semi-axis as the unit. Halving both lengths preserves the ratio.~2b=\sqrt7\,(2a)\Rightarrow b/a=\sqrt7~l 0 0 1 0 r;l 1 0 1 sqrt(7) p;a .5 0 a r s;a 1 1.32 b p e
双曲线中，半焦距 c 是两半轴组成的直角三角形的斜边。~In a hyperbola the focal half-distance c is the hypotenuse of the right triangle formed by a and b.~c^2=a^2+b^2=8a^2~l 0 0 1 sqrt(7) g;a .5 1.32 c g nw;arc 0 0 sqrt(8) sqrt(8) 0 1.20943 g
把这段长度转到横轴，焦点比实顶点更远。~Swing this length to the horizontal axis. The foci are farther from the centre than the vertices.~e=c/a=\sqrt{1+(b/a)^2}=2\sqrt2~d sqrt(8) 0 F₂ g se;d -sqrt(8) 0 F₁ g sw;v 0 0 sqrt(8) 0 g
@25.4 t B 正切图像最近的正对称中心~First positive centre of a tangent graph
已知 $(a,0)$ 是 $y=2\tan(x-\pi/3)$ 的对称中心且 $a>0$，求最小的 a。~If $(a,0)$ is a centre of symmetry of $y=2\tan(x-\pi/3)$ with $a>0$, find the smallest a.
?\frac\pi6;\frac\pi3;\frac\pi2;\frac{4\pi}3
=a_{\min}=\frac\pi3
:-2.25 4.97 -5.2 5.2~f 2*tan(x-pi/3) -2.24 -.534 b;f 2*tan(x-pi/3) -.516 2.607 b;f 2*tan(x-pi/3) 2.628 4.96 b
过零点和竖直渐近线与横轴的交点都是中心。前者来自正切的奇性，后者两侧的函数值也互为相反数。~The zeros and the horizontal-axis points on vertical asymptotes are centres. Oddness gives the first, and opposite values on either side of a pole give the second.~\tan(\tfrac\pi2+u)=-\tan(\tfrac\pi2-u),\quad a=\tfrac\pi3+k\tfrac\pi2~u -pi/6 -5 -pi/6 5 p;u 5*pi/6 -5 5*pi/6 5 p;o -pi/6 0 −π/6 p sw;o 5*pi/6 0 5π/6 p se;d pi/3 0 π/3 g se
零点集合反射后必须仍是零点集合，所以没有其他中心。往左退半个周期就到了负数，最小正值为 $\pi/3$。~Reflection must preserve the set of zeros, excluding other centres. A half-period to the left gives a negative point. The first positive one is $\pi/3$.~2a-\pi/3=\pi/3+k\pi,\quad -\pi/6<0<\pi/3~v -pi/6 2.4 pi/3 2.4 g;u pi/3 0 pi/3 2.4 g;a pi/12 2.4 π/2 g n;d 4*pi/3 0 4π/3 s se
@25.5 x A 偶性、周期与折线~Evenness, periodicity and a line segment
f 是定义在实轴上的偶函数，周期为 2，且 $f(x)=5-2x\ (2\le x\le3)$。求 $f(-3/4)$。~An even function f on the real line has period 2 and $f(x)=5-2x$ for $2\le x\le3$. Find $f(-3/4)$.
?-\frac12;-\frac14;\frac14;\frac12
=f(-3/4)=-1/2
:-1.64 3.66 -1.7 1.65~l 2 1 3 -1 b;d 2 1 (2,1) b n;d 3 -1 (3,−1) b s;d -.75 0 −¾ r n
先用偶性把负的自变量反射到正半轴。~Use evenness to reflect the negative input across the vertical axis.~f(-3/4)=f(3/4)~v -.75 0 .75 0 r;d .75 0 ¾ r n
再向右移动一个周期，得到落在已知区间内的数。~Shift right by one period to land in the given interval.~f(3/4)=f(3/4+2)=f(11/4)~v .75 0 2.75 0 g;u 2.75 0 2.75 -.5 g;d 2.75 -.5 11/4 g e
代入线性表达式。将已知线段平移和反射，三个点等高。~Evaluate the linear rule. Translate and reflect the segment to see all three points at the same height.~5-2\cdot\frac{11}4=-\frac12~L g -1 -1 0 1 1 -1 2 1;u -.75 -.5 2.75 -.5 p;d -.75 -.5 −½ p sw;d .75 -.5 - p
@25.6 v+app A 帆船上的视风与真风~Apparent wind on a sailing boat
视风速度向量等于真风向量减去船速向量。按图，视风由 $(3,3)$ 指向 $(0,2)$，船速由 $(2,0)$ 指向 $(3,3)$，单位 m/s。根据对应风速区间判断真风名称。~Apparent wind equals true wind minus boat velocity. The apparent vector runs from $(3,3)$ to $(0,2)$ and the boat vector from $(2,0)$ to $(3,3)$ in m/s. Classify the true wind by its speed.
?轻风 $1.6$ 至 $3.3$~Light breeze $1.6$–$3.3$;微风 $3.4$ 至 $5.4$~Gentle breeze $3.4$–$5.4$;和风 $5.5$ 至 $7.9$~Moderate breeze $5.5$–$7.9$;劲风 $8.0$ 至 $10.7$~Fresh breeze $8.0$–$10.7$
=|\vec v_{\rm true}|=2\sqrt2\ \mathrm{m/s}~轻风，2 级。~Light breeze, force 2.
:-1.16 4.39 -1.13 4.45 e~v 2 0 3 3 b;v 3 3 0 2 p;a 2.5 1.5 船速|Boat b e;a 1.5 2.5 视风|Apparent p n;d 2 0 - b;d 3 3 - p
读每支箭头的终点减起点，不要直接把终点坐标当分量。~Subtract tail from tip for each arrow. Endpoint coordinates alone are not the components.~\vec v_{\rm app}=(-3,-1),\qquad\vec v_{\rm boat}=(1,3)~U b 2 0 3 0 3 3;U p 3 3 0 3 0 2
移项后真风是两向量之和。两支箭头已经首尾相接，直接连接起点与终点。~Rearrange to add the two vectors. They already lie tip to tail, so join the first start to the final tip.~\vec v_{\rm true}=\vec v_{\rm app}+\vec v_{\rm boat}=(-2,2)~v 2 0 0 2 g 3.8;a 1 1 真风|True g ne
取模得到实际风速，落在第一段区间。~Take the magnitude and locate it in the first interval.~\sqrt{(-2)^2+2^2}=2\sqrt2\approx2.83~!0 11.5 0 3 n;w 1.6 3.3 1 [] g 1.6 3.3;w 3.4 5.4 1 -- b;w 5.5 7.9 1 -- p;w 8 10.7 1 -- s;v 2*sqrt(2) 2.38 2*sqrt(2) 1.1 g;a 2*sqrt(2) 2.31 2.83 g n
@25.7 c B 恰好两个定距离的圆上点~Exactly two circle points at a given distance
半径为 r 的圆 $x^2+(y+2)^2=r^2$ 上，恰有两个点离直线 $y=\sqrt3 x+2$ 的距离为 1，求 $r>0$ 的范围。~Exactly two points of $x^2+(y+2)^2=r^2$ are one unit from $y=\sqrt3x+2$. Determine the allowed positive r.
?(0,1);(1,3);(3,+\infty);(0,+\infty)
=1<r<3
:-5.3 5 -6.9 3.55 e~f sqrt(3)*x+2 -5 1 k;d 0 -2 C b se
所有距离为 1 的点组成两条平行线。直线一般式的法向量长度为 2，故常数项改变 2。~Points at unit distance form two parallels. The normal has length 2, so change the constant by 2.~|\sqrt3 x-y+2|=2\Rightarrow y=\sqrt3x\ \text{or}\ \sqrt3x+4~F sqrt(3)*x -3.9 2 g;F sqrt(3)*x+4 -5 -.3 p
从圆心作公垂线，圆心到原直线距离为 2，到两条新直线分别为 1 和 3。~Drop a common perpendicular. The centre is 2 from the original line and 1 and 3 from the parallels.~d=\frac{|0-(-2)+2|}2=2,\qquad d_-=1,\ d_+=3~l 0 -2 -3*sqrt(3)/2 -.5 r;d -sqrt(3)/2 -1.5 1 g sw;d -3*sqrt(3)/2 -.5 3 p nw;E 0 -2 1 1 g;E 0 -2 3 3 p
半径从小到大，交点数依次为 0、1、2、3、4。一个相切、另一个不交或相交都不合要求。拖动 r 核对端点。~As r increases the counts are 0, 1, 2, 3 and 4. Tangency at either endpoint gives the wrong count. Move r to check.~d_-<r<d_+\Rightarrow 1<r<3~!;special live hit25
@25.8 x+i B 对数等式里不可能的排序~Impossible order in a logarithmic identity
正数 $x,y,z$ 满足 $2+\log_2 x=3+\log_3 y=5+\log_5 z$。以下哪种次序不可能？~Positive $x,y,z$ satisfy $2+\log_2 x=3+\log_3 y=5+\log_5 z$. Which order is impossible?
?x>y>z;x>z>y;y>x>z;y>z>x
=x>z>y~此顺序不可能成立。~This order is impossible.
:2.9 9.4 -3.8 8.35 xy t ln~f (x-2)*ln(2) 3 9.32 b;f (x-3)*ln(3) 3 9.32 p;f (x-5)*ln(5) 3 9.32 g;a 8.8 4.71 ln_x b se;a 8.8 6.37 ln_y p nw;a 5 0 ln_z g se
设公共值为 t。用对数纵轴把三个指数表达式变成直线，保持大小次序不变。~Call the common value t. Logarithms turn the three exponentials into straight lines without changing their order.~x=2^{t-2},\quad y=3^{t-3},\quad z=5^{t-5}~l 5 -3.4 5 7.95 s;d 5 ln(8) - b;d 5 ln(9) - p;d 5 0 - g
若 $t\le5$，则 $z/y$ 随 t 增大，最大仅为 $1/9$，故 $z<y$。~For $t\le5$, the ratio $z/y$ increases up to only $1/9$. Thus $z<y$.~z/y=\tfrac19(5/3)^{t-5}\le1/9~b 3 5 g;v 4 -ln(5) 4 ln(3) p
若 $t>5$，则 $y/x$ 已大于 1 且继续上升。两段都排除 $x>z>y$。~For $t>5$, the ratio $y/x$ already exceeds 1 and continues rising. Both ranges rule out $x>z>y$.~y/x=\tfrac98(3/2)^{t-5}>1~^b 5 9.25 p;v 8 ln(64) 8 ln(243) p
分别代入 4、5、8，其他三个顺序确实可以实现。~Test 4, 5 and 8 to realise the other three orders.~t=4,5,8:\quad (4,3,1/5),\ (8,9,1),\ (64,243,125)~!0 6 0 5 n;cells k 1 1 4 t x:b y:p z:g 序|Order;cells k 1 1 3 4 4:b 3:p 0.2:g A;cells k 1 1 2 5 8:b 9:p 1:g C;cells k 1 1 1 8 64:b 243:p 125:g D
`);
addBook(tex`
@25.10 o+geo ACD 焦点弦、准线和垂线~A focal chord, directrix and perpendicular
抛物线 $C:y^2=6x$ 的焦点为 F，过 F 的直线交 C 于 A、B。A 到准线 $\ell:x=-3/2$ 的垂足为 D，过 F 作 AB 的垂线交 $\ell$ 于 E。哪些关系恒成立？~The parabola $y^2=6x$ has focus F and a focal chord AB. Let D be the foot from A to the directrix $\ell:x=-3/2$. The perpendicular to AB through F meets $\ell$ at E. Which statements always hold?
?AD=AF;AE=AB;AB\ge6;AE\cdot BE\ge18
=AD=AF,\quad AB\ge6,\quad AE\cdot BE\ge18
:-3.3 7.2 -4.8 5.75 e~p x^2/6 x -4.78 5.75 b;u -1.5 -4.62 -1.5 5.68 k;d 1.5 0 F k se;d 3.375 4.5 A b ne;d 2/3 -2 B b se;d -1.5 4.5 D p w;d -1.5 1.25 E g w;l 3.375 4.5 2/3 -2 b
抛物线上任一点到焦点与到准线的距离相同。对 A 使用定义，直接得到 A 项。~The defining property equates focus and directrix distances at every point. Apply it at A for option A.~F=(3/2,0),\quad AD=x_A+3/2=AF~l 3.375 4.5 -1.5 4.5 p;l 3.375 4.5 1.5 0 p
过 F 的水平线不可能截出两点，可设 $x=my+3/2$。交点的纵坐标之和为 $6m$。焦点在 A、B 之间，两段相加得到 C。~The horizontal through F cannot cut twice. Write $x=my+3/2$. The y-roots sum to $6m$. F lies between the endpoints, so adding their focal distances proves C.~y^2-6my-9=0,\quad AB=x_A+x_B+3=6(1+m^2)\ge6~l 2/3 -2 -1.5 -2 p;l 2/3 -2 1.5 0 p
过 F 的垂线与准线相交于 $E=(-3/2,3m)$。以 AB 为底时，$EF=3\sqrt{1+m^2}$ 就是高。用正弦面积公式得到 D。~The perpendicular meets the directrix at $E=(-3/2,3m)$. With base AB, the altitude is $EF=3\sqrt{1+m^2}$. The sine area formula proves D.~AE\cdot BE\ge AE\cdot BE\sin\angle AEB=AB\cdot EF\ge18~R g 3.375 4.5 2/3 -2 -1.5 1.25;l 1.5 0 -1.5 1.25 r;a 0 .625 EF r n
转到 $m=0$ 时 $AB=6$，但 $AE=3\sqrt2$，B 项不成立。滑动观察 C、D 的下界何时同时取到。~At $m=0$, $AB=6$ but $AE=3\sqrt2$, disproving B. Rotate the chord to check where both bounds C and D are attained.~A=(3/2,3),\quad E=(-3/2,0),\quad AE=3\sqrt2\ne6~!-3.1 7.45 -7.34 7.34 e;special live focal25
@25.11 tri+t ABC 由两个三角恒等式识别直角~Detect a right angle from two identities
$\triangle ABC$ 的面积为 $1/4$。若 $\cos2A+\cos2B+2\sin C=2$，$\cos A\cos B\sin C=1/4$，判断哪些结论正确。~Triangle ABC has area $1/4$. Given $\cos2A+\cos2B+2\sin C=2$ and $\cos A\cos B\sin C=1/4$, select all true conclusions.
?\sin C=\sin^2 A+\sin^2 B;AB=\sqrt2;\sin A+\sin B=\frac{\sqrt6}2;AC^2+BC^2=3
=C=\pi/2,\quad AB=\sqrt2,\quad\sin A+\sin B=\sqrt6/2
%此题有不同选项顺序的整理版。按本卡原题链接的顺序作答，核对时请看选项内容。~Some copies reorder the alternatives. This card follows the linked edition. Compare the statements when using another copy.
:-.47 1.9 -.47 .98 q~L b 1.3660254 0 0 .3660254 0 0 1.3660254 0;d 1.3660254 0 A k e;d 0 .3660254 B k n;d 0 0 C k sw
把两个二倍角都换成正弦平方，得到 A。另由第二个条件知 $\cos A,\cos B$ 同号，三角形不可能有两个钝角，故均为锐角。~Expand both double angles to obtain A. The second condition gives cosines of like sign. Two obtuse angles are impossible, so A and B are acute.~\sin^2 A+\sin^2 B=\sin C=\sin(A+B)~arc 1.3660254 0 .47 .47 11*pi/12 pi r;arc 0 .3660254 .16 .16 -pi/2 -pi/12 g
展开 $\sin(A+B)$ 并移项。若 $A+B$ 大于或小于直角，则 $\sin A-\cos B$ 与 $\sin B-\cos A$ 同正或同负，和不可能为零。因此 C 为直角。~Expand the sum. If $A+B$ is above or below a right angle, the differences $\sin A-\cos B$ and $\sin B-\cos A$ are both positive or both negative. Cancellation requires a right angle at C.~\sin A(\sin A-\cos B)+\sin B(\sin B-\cos A)=0\Rightarrow C=\pi/2~L p .093 0 .093 .093 0 .093
令斜边为 c。因为 $B=\pi/2-A$，有 $\sin A\sin B=\cos A\cos B=1/4$。用面积解出 c，勾股定理同时排除 D。~Let c be the hypotenuse. Complementarity gives $\sin A\sin B=\cos A\cos B=1/4$. The area yields c and Pythagoras rules out D.~\frac14=\frac12 c^2\sin A\sin B=\frac{c^2}8\Rightarrow AB^2=AC^2+BC^2=2~R g 1.3660254 0 0 .3660254 0 0;l 1.3660254 0 0 .3660254 g;a .683 .183 √2 g n
最后对正弦和平方，再取正根，C 选项成立。图中两条直角边同时除以斜边，得到两个正弦。~Square the sine sum and take its positive root for option C. Divide each leg by the hypotenuse to obtain the two sines.~(\sin A+\sin B)^2=1+2\cdot\tfrac14=\tfrac32~l 0 .3660254 0 0 r;l 0 0 1.3660254 0 p;a 0 .183 c·sinA r w;a .683 0 c·sinB p s
@25.12 x #4 从已知切线确定竖直平移~Vertical shift from a given tangent
直线 $y=2x+5$ 与 $y=e^x+x+a$ 相切。求 a。~Find a if $y=2x+5$ is tangent to $y=e^x+x+a$.
=a=4
:-3.4 2.3 -2.7 11.4~f 2*x+5 -3.4 2.28 r;F exp(x)+x -3.4 2.21 s
竖直平移不改变导数。先用斜率 2 锁定切点横坐标。~A vertical shift preserves derivatives. Use slope 2 to locate the contact abscissa.~e^t+1=2\Rightarrow t=0~d 0 1 (0,1) s se;d 0 5 (0,5) r nw;u 0 1 0 5 p
曲线在这里要从 1 上移到 5。代入切点验证。~The height here must rise from 1 to 5. Verify by substitution.~e^0+0+a=5\Rightarrow a=4~v 0 1 0 5 p;a 0 3 +4 p e;f exp(x)+x+4 -3.4 1.98 g
@25.13 n #2 等比数列的两个四项块~Two blocks of a geometric sequence
正项等比数列的前四项和为 4，前八项和为 68。求公比。~A geometric sequence has positive terms. The first four sum to 4 and the first eight to 68. Find its ratio.
=q=2
%题设要求各项均为正，故负的四次方根不能保留。~Every term is positive, so the negative fourth root is excluded.
:0 9 -.3 4.2 n~cells b 1 1 2.5 a₁ a₂ a₃ a₄ a₅:p a₆:p a₇:p a₈:p;w 1 8 3.32 [] s;a 4.5 3.32 68 k n
把前八项切成两块，后四项之和直接用总和减去前四项和。~Split into two blocks of four. Subtract the first block from the total.~a_5+\cdots+a_8=68-4=64~w 1 4 1.62 [] b;w 5 8 1.62 [] p;a 2.5 1.62 4 b s;a 6.5 1.62 64 p s
向后错四位，每一项都乘了 $q^4$，整个块的和也如此。正项保证公比为正。~Every term shifts four positions by a factor of $q^4$. The block sum scales in the same way. Positivity fixes the sign.~q^4=\frac{64}{4}=16,\quad q>0\Rightarrow q=2~v 2.5 .35 6.5 .35 g;a 4.5 .35 ×16 g n
@25.14 p #(61/25) 三次取球能见到几个不同编号~How many distinct balls appear?
5 个球分别编号 1 至 5。每次等可能抽一个并放回，连续抽 3 次。X 表示至少出现一次的不同编号个数，求 $E(X)$。~Draw three times independently with replacement from five equally likely balls numbered 1 to 5. Let X count the distinct numbers seen. Find $E(X)$.
=E(X)=\frac{61}{25}=2.44
:0 6 -.3 4.15 n~cells b 1 1 3.34 1 2 3 4 5;cells s 2 1 2.32 2 2 5
示例中抽到 2、2、5，只有两个不同编号。给每个球单设一个是否出现的指示量。~The sample 2, 2, 5 has two distinct numbers. Give each ball its own indicator of appearing.~I_j=\mathbf1_{\{j\ \mathrm{seen}\}},\qquad X=I_1+\cdots+I_5~cells k 1 1 1.16 0 1:g 0 0 1:g;t 3 .23 X=2 g
对某个固定编号，一次抽不到的概率为 $4/5$。先求连续三次都没出现的概率，再取补集。~For a fixed label each draw misses it with probability $4/5$. Take the complement of three misses.~P(I_j=1)=1-(4/5)^3=\frac{61}{125}~!0 6 0 4 n;B .5 1.51 3.06 2.32 s;B 3.06 1.51 5.5 2.32 g;t 1.77 2.81 未出现|Missed s;t 4.28 2.81 出现|Seen g;t 1.77 1 64/125 s;t 4.28 1 61/125 g
用期望可加性把五个相同贡献相加。指示量之间无需独立。~Add the five equal contributions by linearity of expectation. The indicators need not be independent.~E(X)=5\cdot61/125=61/25~!0 6 0 4 n;cells g 1 1 2.82 61/125 61/125 61/125 61/125 61/125;v 3 2.33 3 1.63 g;t 3 1.04 E(X)=2.44 g 18
@25.15 s+p - 条件概率与独立性检验~Conditional probability and a test of independence
调查 1000 人。按超声检查正常、异常分列，患某病者为 $(20,180)$，未患者为 $(780,20)$。① 估计异常者中患病的概率。② 在 $\alpha=0.001$ 下作独立性检验，判断两分类是否有关。临界值 10.828。~Of 1,000 people classified by normal or abnormal ultrasound, counts are $(20,180)$ with a condition and $(780,20)$ without. Estimate the conditional probability of the condition given an abnormal scan. Test independence at $\alpha=0.001$ with critical value 10.828.
=\hat p=0.9,\qquad\chi^2=765.625>10.828~拒绝独立假设，样本提示有统计关联。~Reject independence. The sample supports a statistical association.
:0 5.2 0 5 n~cells k 2.2 1 4 正常|Normal 异常|Abn.;cells b 1.2 1 3 患病|Case 20 180;cells p 1.2 1 2 未患|Other 780 20
先圈出异常这一列，它是条件指定的样本空间。分母只算这一列的人数。~The abnormal column defines the conditioning event. Only people in this column belong in the denominator.~\hat p=\frac{180}{180+20}=0.9~r 2.69 1.5 3.71 4.44 g;cells g 3.2 1 1 200
写出合计，检验的原假设是两种分类相互独立。若独立，患病且异常的理论人数为 40，实际为 180。~Add totals under the null of independence. The expected number of cases with abnormal results would be 40, against 180 observed.~E_{12}=\frac{200\cdot200}{1000}=40~cells g 4.2 1 4 Σ;cells g 4.2 1 3 200;cells g 4.2 1 2 800;cells g 1.2 1 1 Σ 800 200 1000;cells r 3.2 1 3 180
代入四格表公式。统计量远超临界值，拒绝独立假设。~Apply the four-cell statistic. The result is far beyond the critical value, so reject independence.~\chi^2=\frac{1000(20\cdot20-180\cdot780)^2}{200\cdot800\cdot800\cdot200}=765.625~!0 5 0 4 n;t 1.3 3.53 临界值|Critical k;t 3.65 3.53 统计量|Statistic g;B .65 .6 1.95 .64 s;B 3 .6 4.3 3.05 g;t 1.3 1.09 10.828 k;t 3.65 .29 765.625 g
@25.16 n+x - 加权数列与多项式的导数~Weighted sequence and a polynomial derivative
$a_1=3$ 且 $\frac{a_{n+1}}n=\frac{a_n}{n+1}+\frac1{n(n+1)}$。① 证明 $na_n$ 构成等差数列。② 对正整数 m，令 $f(x)=\sum_{n=1}^m a_nx^n$，求 $f'(-2)$。~Let $a_1=3$ and $\frac{a_{n+1}}n=\frac{a_n}{n+1}+\frac1{n(n+1)}$. Show that $na_n$ is arithmetic. For a positive integer m and $f(x)=\sum_{n=1}^m a_n x^n$, find $f'(-2)$.
=na_n=n+2,\qquad f'(-2)=\frac{7-(3m+7)(-2)^m}9
:0 6.8 -1 10 xy n n·aₙ~d 1 3 3 b nw
同乘 $n(n+1)$，相邻两个加权项相差常数 1。~Multiply by $n(n+1)$. Successive weighted terms have constant difference 1.~(n+1)a_{n+1}-na_n=1\Rightarrow na_n=3+n-1=n+2~seq b 1 1 0 3 4 5 6 7 8;F x+2 1 6.36 g
逐项求导时产生的 n 正是这个权重。代入 $-2$ 后是等差项与等比项逐项相乘。~Termwise differentiation supplies precisely this weight n. At $-2$ we have products of arithmetic and geometric terms.~T=f'(-2)=\sum_{n=1}^{m}(n+2)(-2)^{n-1}~!0 6 -64 130 xy n Tₙ;bars b 1 1 0 3 -8:r 20 -48:r 112;d 5 112 112 b n
把 T 乘以 $-2$ 后与原式按幂对齐相减。中间每一列的系数只剩 1，最右端多出一项。图中列出各幂的系数。~Shift by multiplying T by $-2$ and subtract by powers. Each interior coefficient reduces to 1, with an extra end term. The grid shows coefficients.~3T=3+\sum_{k=1}^{m-1}(-2)^k-(m+2)(-2)^m~!0 7 0 5 n;cells k 1 1 4 0 1 2 … m−1 m;cells b 1 1 3 3 4 5 … m+2 -;cells p 1 1 2 - 3 4 … m+1 m+2;cells g 1 1 1 3 1 1 … 1 −(m+2)
中间按等比求和，整理得到通式。用前四个 m 的直接求和作复核。~Sum the geometric part and simplify. Check the first four partial sums against the result.~\sum_{k=1}^{m-1}(-2)^k=\frac{-2-(-2)^m}3,\qquad T=\frac{7-(3m+7)(-2)^m}9~!0 5 -43 24 xy m T;seq g 1 1 0 3 -5 15 -33;d 1 3 3 g n;d 2 -5 −5 p s;d 3 15 15 g n;d 4 -33 −33 p s
`);
addBook(tex`
@25.18 o+c+v - 反向延长半径求两动点最远距离~Two moving points and a farthest distance
标准椭圆 $x^2/a^2+y^2/b^2=1\ (a>b>0)$ 的离心率为 $2\sqrt2/3$，下顶点 A 与右顶点 B 满足 $AB=\sqrt{10}$。① 求方程。② 点 $P(m,n)$ 不在 y 轴上，R 在射线 AP 上且 $AP\cdot AR=3$。求 R 坐标。再令 Q 在椭圆上，O 是原点，若 $k_{OR}=3k_{OP}$，求 PQ 的最大值。~An ellipse $x^2/a^2+y^2/b^2=1$ with $a>b>0$ has eccentricity $2\sqrt2/3$. Its bottom vertex A and right vertex B are $\sqrt{10}$ apart. Find its equation. For $P(m,n)$ off the y-axis, R lies on ray AP with $AP\cdot AR=3$. Find R. If Q is on the ellipse and $k_{OR}=3k_{OP}$ with origin O, maximise PQ.
=\frac{x^2}{9}+y^2=1,\quad D=m^2+(n+1)^2
=R=\left(\frac{3m}D,\frac{3(n+1)}D-1\right)
=PQ_{\max}=3\sqrt2+3\sqrt3
!先把斜率条件化成 P 的轨迹，再固定 Q 看 P 在什么位置最远。~Find the locus of P first. Then hold Q fixed to locate the farthest P.
:-4 4 -2.6 2.6 e~d 0 -1 A b s;d 3 0 B b e;d 0 0 O k nw;l 0 -1 3 0 p
由离心率得到短长半轴之比，利用直角三角形 OAB 求尺度。~The eccentricity fixes the axis ratio. Use right triangle OAB to find the scale.~b^2/a^2=1-e^2=1/9,\quad a^2+b^2=10\Rightarrow a=3,\ b=1~L g 0 -1 0 0 3 0;e 0 0 3 1 b
A 的坐标为 $(0,-1)$。R 和 P 在 A 起始的同一射线上，向量按正比例缩放。示例取 $P=(3,-1)$。~Here $A=(0,-1)$. R and P lie on the same ray, so their displacements from A are positive multiples. Illustrate with $P=(3,-1)$.~\vec{AR}=\frac3{AP^2}\vec{AP}=\frac3D(m,n+1),\quad D=m^2+(n+1)^2~v 0 -1 3 -1 r;v 0 -1 1 -1 g;d 3 -1 P r se;d 1 -1 R g s
把 R 的坐标代入斜率条件。因 $m\ne0$ 可清分母，得到 $D=3-6n$，整理后 P 在以 H 为圆心的圆上，去掉纵轴两点。~Insert the coordinates of R. Since $m\ne0$ clear denominators to get $D=3-6n$. P lies on a circle centred at H with both vertical intercepts removed.~\frac{3(n+1)-D}{3m}=\frac{3n}m\Rightarrow m^2+(n+4)^2=18~!-5.65 5.65 -9.4 2 e;e 0 0 3 1 b;e 0 -4 3*sqrt(2) 3*sqrt(2) p;d 0 -4 H p w;d 0 0 O k nw;d 3 -1 P r e;d 1 -1 R g w;l 0 0 3 -1 r;l 0 0 1 -1 g;o 0 -4+3*sqrt(2) - p;o 0 -4-3*sqrt(2) - p
固定 Q 后用三角不等式。沿 QH 方向越过 H，把 P 放在最远端就能取等号，前提是该点不在 y 轴。~For fixed Q apply the triangle inequality. Extend QH beyond H to attain equality whenever the far endpoint is off the y-axis.~PQ\le PH+HQ=3\sqrt2+HQ~!;e 0 0 3 1 b;e 0 -4 3*sqrt(2) 3*sqrt(2) p;d 0 -4 H p w;d 3 0 Q b e;d -9*sqrt(2)/5 -4-12*sqrt(2)/5 P r sw;l 3 0 0 -4 b;l 0 -4 -9*sqrt(2)/5 -4-12*sqrt(2)/5 r
令 Q 的纵坐标为 s。用椭圆方程消去横坐标，配方得到 $HQ$ 的最大值。~Let s be the height of Q. Eliminate its horizontal coordinate and complete the square for the largest HQ.~HQ^2=9(1-s^2)+(s+4)^2=27-8(s-\tfrac12)^2~!-1.34 1.33 6 30 xy s HQ²;f 27-8*(x-.5)^2 -1 1 b;u .5 6 .5 27 g;d .5 27 (½,27) g n;d -1 9 - b;d 1 25 - b
当 $s=1/2$ 时 Q 的横坐标非零，反向延长得到的 P 满足限制。拖动 s，P 自动跟随到最远端，检验等号。~At $s=1/2$ Q has nonzero horizontal coordinate, so its farthest P is allowed. Move s to see P follow the far endpoint and check equality.~Q=(3\sqrt3/2,1/2),\quad \max PQ=3\sqrt2+3\sqrt3~!-5.65 5.65 -9.4 2 e;special live far25
`);
addBook(tex`
@25.19 t+x+i - 五倍角的峰值与最小上界~A fifth harmonic and its smallest upper bound
① 求 $f(x)=5\cos x-\cos5x$ 在 $[0,\pi/4]$ 上的最大值。② 任给实数 $a$ 和 $0<\theta<\pi$，证明在 $[a-\theta,a+\theta]$ 中能找到 $y$ 使 $\cos y\le\cos\theta$。③ 允许选定相位 $t$，使 $5\cos x-\cos(5x+t)\le b$ 对每个实数 $x$ 成立。求可行的最小 $b$。~Maximise $5\cos x-\cos5x$ on $[0,\pi/4]$. For real $a$ and $0<\theta<\pi$, show that some $y$ in $[a-\theta,a+\theta]$ satisfies $\cos y\le\cos\theta$. Find the least $b$ for which some fixed $t$ gives $5\cos x-\cos(5x+t)\le b$ for every real $x$.
=\max_{[0,\pi/4]} f=3\sqrt3,\quad x=\pi/6
=\min_t\max_x(5\cos x-\cos(5x+t))=3\sqrt3~取 $t=0$ 即可。~The choice $t=0$ works.
!从导数确定峰顶，再把第二问中的区间看成可平移的窗口。~Locate the peak from the derivative, then consider a moving interval.
%第一问只在小区间上求最大值。第三问还要给出任意相位都避不开的下界，并找到在全实轴上达到该界的相位。~Part one only covers a short interval. For the last part, bound every peak from below and exhibit a phase that attains the bound globally.
:-.075 .89 3.78 5.42 xy x f~b 0 pi/4 b;f 5*cos(x)-cos(5*x) 0 pi/4 b;d 0 4 4 b w;d pi/4 3*sqrt(2) 3√2 b e
② 作水平线，高度为 $\cos\theta$。余弦曲线严格高于这条线的部分投影成不相交的开区间，每段长 $2\theta$。图示 $\theta=\pi/3$。~Project the pieces strictly above the level onto the horizontal axis. They give disjoint open intervals of length $2\theta$. Here $\theta=\pi/3$.~\cos y>\cos\theta\iff |y-2k\pi|<\theta\quad(k\in\mathbb Z)~!-8.1 8.1 -1.6 1.64 xy y cos_y;f cos(x) -8 8 b;u -8 .5 8 .5 r;b -7*pi/3 -5*pi/3 g;b -pi/3 pi/3 g;b 5*pi/3 7*pi/3 g;o -pi/3 .5 −θ g nw;o pi/3 .5 θ g ne
若整个闭区间都在水平线上方，它只能落在同一个开区间中。但二者等长，即使刚好对齐，端点也会碰到水平线。~A closed interval entirely above the level must fit in one such open component. They have equal length, so even perfect alignment puts the endpoints on the level.~\exists\,y\in[a-\theta,a+\theta]:\quad\cos y\le\cos\theta~l -pi/3 -1.26 pi/3 -1.26 p 4;u -pi/3 -1.26 -pi/3 .5 p;u pi/3 -1.26 pi/3 .5 p;d -pi/3 .5 - r;d pi/3 .5 - r
③ 为了让两项的估计同时成立，取 $\theta=5\pi/6$，把窗口中心放在相位 $t$ 处。拖动窗口，找出其中余弦最小的点。~Take $\theta=5\pi/6$ and centre the window at phase $t$. Drag the window to locate its smallest cosine value.~y\in[t-5\pi/6,t+5\pi/6],\quad\cos y\le-\sqrt3/2~!-6.6 6.6 -1.57 1.77 xy y cos_y;special live window25
`);
// Share the standalone constructions with the full proof.
{
 const full=questions.find(q=>q.id==='h25-19');
 const part=n=>questions.find(q=>q.id==='h25-19（'+n+'）');
 const tail=part(3).frames;
 full.frames=[...part(1).frames,...full.frames.slice(0,2),tail[0],full.frames[2],...tail.slice(2)];
 localiseBook(full);
}
