'use strict';
addBook(tex`
@26.1 s B 排序后找中位数~Find the middle after sorting
样本包含 $6,8,4,5,12$。其中位数是多少？~Find the median of the sample $6,8,4,5,12$.
?5;6;8;9
=\operatorname{Med}=6
:0 6 0 5 n~special median26 raw
沿虚线把数据从小到大重排。中位数取决于排序后的位置。~Follow the dashed paths to put the data in increasing order. The median uses the new ranks.~4<5<6<8<12~!;special median26 sort
共有五个数，第三个数的左右各有两个观测值。~Among the five values, the third has two observations on each side.~\frac{5+1}2=3,\quad x_{(3)}=6~r 2.62 .85 3.38 2.43 g;t 1.45 .55 两个|Two b;t 4.55 .55 两个|Two b
@26.2 v A 两个不共线方向的系数~Coefficients in two independent directions
已知平面向量 $\vec a,\vec b$ 不共线，$2\vec a+y\vec b=x\vec a-3\vec b$。求 $(x,y)$。~Nonparallel planar vectors satisfy $2\vec a+y\vec b=x\vec a-3\vec b$. Find $(x,y)$.
?(2,-3);(-2,3);(2,3);(-2,-3)
=x=2,\quad y=-3
:-2.55 4.3 -4.35 1.85 q~d 0 0 O k nw;v 0 0 1.7 .4 b;v 0 0 .64 1.24 p;a 1.7 .4 a b e;a .64 1.24 b p n
试取 $x=2,y=-3$。把蓝色分量加倍，再沿紫色向量的反向走三步。等式两边都到达目标点。~Try $x=2,y=-3$. Double the blue vector and take three steps opposite the purple one. Both sides now reach the target.~\vec u=2\vec a-3\vec b~v 0 0 3.4 .8 b;v 3.4 .8 1.48 -2.92 p;v 0 0 1.48 -2.92 g;a 3.4 .8 2a b n;a 2.44 -1.06 −3b p e;d 1.48 -2.92 u g s
如果另有系数组合，移项后两个方向就有非零的公共向量。这与不共线矛盾，所以两个系数必须分别相等。~A different pair would give a nonzero vector along both directions after rearrangement. Independence forces each coefficient to agree.~(2-x)\vec a=(-3-y)\vec b=\vec0\ \Rightarrow\ x=2,\ y=-3~v 0 0 -1.92 -3.72 p;v -1.92 -3.72 1.48 -2.92 b;a -.55 -3.4 2a b n;a -.88 -1.7 −3b p w
@26.3 set+t C 单位圆上的读数与交集~Unit circle and a set intersection
设 $A=\{\sin(7\pi/6),\cos(5\pi/3),\tan(5\pi/4)\}$，$B=\{-\sqrt3/2,-1/2,1\}$。求 $A\cap B$。~Let $A=\{\sin(7\pi/6),\cos(5\pi/3),\tan(5\pi/4)\}$ and $B=\{-\sqrt3/2,-1/2,1\}$. Find $A\cap B$.
?\{-\sqrt3/2,-1/2\};\{-\sqrt3/2,1\};\{-1/2,1\};\{-\sqrt3/2,-1/2,1\}
=A\cap B=\{-1/2,1\}
:-1.62 1.62 -1.45 1.45 e~e 0 0 1 1 s
正弦读纵坐标，余弦读横坐标。分别从第三、第四象限向相应的坐标轴投影。~Sine gives the vertical coordinate and cosine the horizontal one. Project from the third and fourth quadrants onto the appropriate axes.~\sin(7\pi/6)=-\tfrac12,\quad \cos(5\pi/3)=\tfrac12~v 0 0 -sqrt(3)/2 -.5 b;d -sqrt(3)/2 -.5 7π/6 b w;u -sqrt(3)/2 -.5 0 -.5 b;d 0 -.5 −½ b e;v 0 0 .5 -sqrt(3)/2 p;d .5 -sqrt(3)/2 5π/3 p se;u .5 -sqrt(3)/2 .5 0 p;d .5 0 ½ p n
正切读斜率，第三象限这条射线的横、纵坐标相等。~Tangent is the slope. The two coordinates on this third-quadrant ray are equal.~\tan(5\pi/4)=\frac{-\sqrt2/2}{-\sqrt2/2}=1~F x -1.2 1.17 r;d -sqrt(2)/2 -sqrt(2)/2 5π/4 r s;L r 0 0 1 0 1 1;d 1 1 (1,1) r n
把两集合中的数按相同的值对齐，保留两行都出现的列。~Line up equal values and keep the columns filled in both rows.~A=\{-\tfrac12,\tfrac12,1\},\quad A\cap B=\{-\tfrac12,1\}~!0 6 0 4 n;cells b 1 1 3 A - −½ ½ 1;cells p 1 1 2 B −√3/2 −½ - 1;cells g 1 1 1 A∩B - −½ - 1
`);
addBook(tex`
@26.7 n+algo B 一百零八塔的等差分组~Pair the rows of the 108 pagodas
108 座塔分 12 行。前五行依次有 $1,3,3,5,5$ 座，第 6 至 12 行的塔数从 7 起每行增加 2。把这 12 个数两两分成六组，六个组和可排成公差 $d>0$ 的等差数列。求 d。~The 108 pagodas stand in 12 rows. The first five counts are $1,3,3,5,5$. Counts for rows 6 to 12 start at 7 and increase by 2. Pair the 12 counts so the six sums form an arithmetic progression with positive difference d. Find d.
?2;4;6;8
=d=4
!每组的和都是偶数。先用总数确定六个组和的平均数。~Each pair has even sum. Use the total to find the mean of the six sums.
:-12 13 0 13 n~special towers26
各行都是奇数，所以组和都是偶数。六个组和平均为 18，位于中间两项的正中间。图示 $d=2$ 时组和全为奇数。~Each row count is odd, so pair sums are even. The mean of 18 lies midway between the central pair of sums. The trial $d=2$ gives odd sums.~s_i=18+(i-\tfrac72)d,\quad i=1,\ldots,6~!0 7 -4 42 xy i sᵢ;u .3 18 6.7 18 p;d 3.5 18 18 p n;F 18+2*(x-3.5) 1 6 s;seq s 1 1 0 13 15 17 19 21 23
第三项必须是偶数，因此 d 是 4 的倍数。若 d 达到 8，第一项已经为负。~The third term must be even, forcing d to be a multiple of four. If d reaches eight the first term is already negative.~18-\tfrac d2\in2\mathbb Z,\quad 18-\tfrac52 d>0\ \Rightarrow\ d=4~!;u .3 18 6.7 18 p;F 18+8*(x-3.5) 1 6 r;d 1 -2 −2 r e;F 18+4*(x-3.5) 1 6 g;seq g 1 1 0 8 12 16 20 24 28;d 3 16 16 g w
最后验证真的能配对。上两行按列相加，十二个数恰好都用一次。~Check attainability. Add the two entries in each column. Every row count is used exactly once.~3+5=8,\quad 3+9=12,\quad \ldots,\quad13+15=28~!0 7 0 5 n;cells b 1 1 4 3 3 5 1 7 13;cells p 1 1 3 5 9 11 19 17 15;l .48 2.35 6.52 2.35 k;cells g 1 1 1.6 8 12 16 20 24 28;t 3.5 .56 d_=_4 g
@26.8 p+s A 删去一个样本后的期望~Expectation after deleting one outcome
三个坐标各取 $\{-2,-1,1,2\}$ 中的值。去掉 $(1,1,1)$ 后，从剩下的有序三元组中等可能取一个，令 $X=x_1+x_2+x_3$。求 $E(X)$。~Each of three coordinates is chosen from $\{-2,-1,1,2\}$. Exclude $(1,1,1)$ and draw uniformly from the remaining ordered triples. Find the expectation of $X=x_1+x_2+x_3$.
?-\frac1{21};-\frac1{63};0;\frac17
=E(X)=-\frac1{21}
:-7.05 7.05 -1.2 10.6 xy X 频数|Count~bars b -6 1 0 1 3 3 4 9 9 6 9 9 4 3 3 1
先补回被删掉的点。对每个三元组，把三个坐标同时取反就得到唯一的伙伴，两个 X 互相抵消。~Restore the missing point. Negating all three coordinates pairs each triple with a unique partner whose value cancels its own.~|U|=4^3=64,\quad \sum_U X=0~u -3 4 3 4 p;d -3 4 −3 p n;d 3 4 +3 p n;u 0 .1 0 10 p
删去的样本贡献为 3，所以横坐标 3 处的频数少一，总和变为负数。~The deleted outcome contributes 3. Its bar loses one count and the total becomes negative.~\sum_{\Omega}X=0-(1+1+1)=-3~!;bars b -6 1 0 1 3 3 4 9 9 6 9 9 3:g 3 3 1;r 2.63 3 3.37 4 r;a 3 4 −1 r n
每个剩余样本的概率是 $1/63$。用总和除以新的样本数。~Each remaining outcome has probability $1/63$. Divide the new total by the new count.~E(X)=\frac{-3}{64-1}=-\frac1{21}~!-4 4 0 3.4 n;cells s -2.5 1.65 2.6 组别|Group 个数|Count 总和|Sum 平均|Mean;cells b -2.5 1.65 1.65 U 64 0 0;cells g -2.5 1.65 .7 Ω 63 −3 −1/21
@26.12 o #sqrt(11/6) 用半轴构造焦距~Construct the focal distance from the axes
求双曲线 $5x^2-6y^2=1$ 的离心率。~Find the eccentricity of $5x^2-6y^2=1$.
=e=\sqrt{\tfrac{11}{6}}=\tfrac{\sqrt{66}}6
:-1.35 1.35 -1 1 e~p sqrt((1+6*x^2)/5) x -1 1 b;p -sqrt((1+6*x^2)/5) x -1 1 b
改写成标准式，分母给出两个半轴长的平方。以右顶点为直角顶点作两条直角边。~Put the equation in standard form to read off the squared semi-axes. Draw a right angle at the right vertex.~\frac{x^2}{1/5}-\frac{y^2}{1/6}=1,\quad a^2=1/5,\ b^2=1/6~l 0 0 sqrt(1/5) 0 r;l sqrt(1/5) 0 sqrt(1/5) sqrt(1/6) p;a .22 0 a r s;a sqrt(1/5) .2 b p e;d 0 0 O k sw
双曲线中 $c^2=a^2+b^2$，所以这个三角形的斜边长就是半焦距。~For a hyperbola $c^2=a^2+b^2$. This hypotenuse has length c.~c^2=\frac15+\frac16=\frac{11}{30}~l 0 0 sqrt(1/5) sqrt(1/6) g;a .22 .2 c g nw;arc 0 0 sqrt(11/30) sqrt(11/30) .73988 0 g
将斜边转到实轴上，标出焦点。以实半轴长为单位衡量焦点到中心的距离。~Swing the hypotenuse onto the transverse axis to mark the foci. Measure the distance from a focus to the centre in units of a.~e=\frac ca=\sqrt{\frac{11/30}{1/5}}=\sqrt{\frac{11}{6}}>1~d sqrt(11/30) 0 F₂ g se;d -sqrt(11/30) 0 F₁ g sw;v 0 0 -sqrt(11/30) 0 g
`);
addBook(tex`
@26.14 n #((3/2)^(1/3)) 九项窗口中的完整三元组~Complete triples within nine consecutive terms
数列满足 $\sum_{i=1}^{3n}a_i=n^2+n$，其中 n 遍历正整数。若某连续九项 $a_k,\ldots,a_{k+8}$ 成公比为 q 的等比数列，求 q 的最大值。~A sequence satisfies $\sum_{i=1}^{3n}a_i=n^2+n$ for all positive integers n. Nine consecutive terms $a_k,\ldots,a_{k+8}$ form a geometric sequence with ratio q. Find the largest possible q.
=q_{\max}=\sqrt[3]{\frac32}
!前缀和每次覆盖三项。连续九项能盖住几组完整的三项？~The given prefix sums come three terms apart. How many whole triples fit in the window?
%求得上界后，要构造一个能取等号的数列。~After bounding the ratio, construct a sequence attaining it.
:0 6 0 34 xy n S₃ₙ~seq b 1 1 0 2 6 12 20 30
把相邻两个已知的前缀和相减。从首项起，每三项一组，第 n 组的和就是 $2n$。~Subtract consecutive prefix sums. In triples counted from the first term, block n has sum $2n$.~B_n=S_{3n}-S_{3n-3}=n(n+1)-(n-1)n=2n~!0 6 0 13 xy n Bₙ;bars b 1 1 0 2 4 6 8 10;d 1 2 2 b n;d 2 4 4 b n;d 3 6 6 b n;d 4 8 8 b n;d 5 10 10 b n
将九项窗口平移。如果覆盖三个完整组，后组和与前组和之比都应为 $q^3$，但三个连续偶数不成等比。~Slide the nine-term window. Three whole blocks would require equal successive ratios of $q^3$, impossible for three consecutive even numbers.~\frac{B_{n+1}}{B_n}=1+\frac1n>1+\frac1{n+1}=\frac{B_{n+2}}{B_{n+1}}~!0 19 0 5.3 n;cells r 2.5 3.5 3.75 2 4 6 8:s 10:s;r .8 3.14 11.15 4.36 r;t 9.5 2 4/2_≠_6/4 r
未对齐的窗口只覆盖两个完整组，首个完整组最早是第 2 组。两组中对应的项相隔三位，故组和相差 $q^3$ 倍。~An unaligned window covers two whole blocks, starting no earlier than block 2. Corresponding terms are three places apart, so the sums have ratio $q^3$.~q^3=\frac{2(n+1)}{2n}=1+\frac1n\le\frac32~!;special live blocks26
取 $k=2$，让第 4 项为 A。蓝色九项按公比 q 向两边生成，第 2、3 组的和正好为 4、6。~Choose $k=2$ and set the fourth term to A. Extend the nine blue terms in both directions with ratio q. Blocks 2 and 3 then sum to 4 and 6.~q=\sqrt[3]{3/2},\quad A=\frac4{1+q+q^2},\quad a_j=Aq^{j-4}\ (2\le j\le10)~!0 5 0 5.8 n;cells b 1 1 4.8 - A/q² A/q;cells b 1 1 3.6 A Aq Aq² 4:g;cells b 1 1 2.4 Aq³ Aq⁴ Aq⁵ 6:g;cells b 1 1 1.2 Aq⁶ - -
用剩余项补齐各组。取 $a_{11}=0$，第 5 组起每组用 $0,0,2n$ 即可。上界可以达到。~Fill the gaps. Set $a_{11}=0$ and use $0,0,2n$ in every block from the fifth onwards. The bound is attained.~a_1=2-a_2-a_3,\quad a_{12}=8-a_{10},\quad q_{\max}=\sqrt[3]{3/2}~cells p 1 1 4.8 a₁ - - 2:g;cells p 1 1 1.2 - 0 a₁₂ 8:g
@26.16 tri+v - 用垂线定位延长线上的点~Perpendiculars and a point on an extension
在 $\triangle ABC$ 中，$AB=3,\ BC=2\sqrt3,\ \cos B=\sqrt3/3$。① 求 $\cos A$。② D 在 BA 的延长线上，$DE\parallel BC,\ AE\perp AC$，且 $DE=\sqrt6$。求 CE。~In triangle ABC, $AB=3,\ BC=2\sqrt3,\ \cos B=\sqrt3/3$. Find $\cos A$. Extend BA beyond A to D and choose E so $DE\parallel BC,\ AE\perp AC$ and $DE=\sqrt6$. Find CE.
=\cos A=\frac13,\quad CE=3\sqrt5
:-.8 3.8 -.72 3.64 q~d 0 0 A k sw;d 3 0 C k se;d 1 2*sqrt(2) B k n;l 0 0 1 2*sqrt(2) b;l 1 2*sqrt(2) 3 0 b;a .5 1.41 3 b w;a 2 1.41 2√3 b e
角 B 的两条邻边都已知，先用余弦定理求对边，得到 $AC=AB$。~Both sides enclosing B are known. The cosine rule gives its opposite side, revealing $AC=AB$.~AC^2=3^2+(2\sqrt3)^2-2\cdot3\cdot2\sqrt3\cdot\tfrac{\sqrt3}3=9~l 0 0 3 0 g;a 1.5 0 3 g s;arc 1 2*sqrt(2) .46 .46 -1.910633 -0.955317 p
再对角 A 用余弦定理。向 AC 作垂线 BH，就能把 $\cos A$ 转换成已知投影。~Apply the cosine rule at A. Drop BH onto AC to turn $\cos A$ into a projection.~\cos A=\frac{9+9-12}{2\cdot3\cdot3}=\frac13,\quad AH=1,\ BH=2\sqrt2~u 1 2*sqrt(2) 1 0 p;d 1 0 H p s;L p .79 0 .79 .21 1 .21;arc 0 0 .6 .6 0 1.230959 g
以 A 为原点，AC 为横轴正向。D 在 B 的反向射线上，E 在纵轴上，由此只需一个正参数 t 来定位 D。~Place A at the origin with AC along the positive x-axis. D lies opposite B and E lies on the y-axis. One positive parameter locates D.~B=(1,2\sqrt2),\quad C=(3,0),\quad D=(-t,-2\sqrt2\,t),\quad t>0~!-2.6 4.2 -6.9 3.9 e;L b 0 0 1 2*sqrt(2) 3 0 0 0;d 0 0 A k w;d 1 2*sqrt(2) B b n;d 3 0 C b e;l 0 0 -sqrt(2) -4 p;d -sqrt(2) -4 D p w;u 0 0 0 -6.6 s
从 D 向 E 的横向增量为正，所以向量 DE 和 BC 同向。由长度比可知横向增量就是 $\sqrt2$。~The displacement from D to E has positive horizontal component. Thus DE and BC point the same way. Their length ratio fixes this component at $\sqrt2$.~\vec{DE}=\frac{\sqrt6}{2\sqrt3}\vec{BC}=(\sqrt2,-2),\quad t=\sqrt2~v 1 2*sqrt(2) 3 0 r;v -sqrt(2) -4 0 -6 r;d 0 -6 E r s;U p -sqrt(2) -4 0 -4 0 -6;a -.707 -4 √2 p n
D 的纵坐标为 $-4$，再下降 2 即到 E。在直角三角形 ACE 中用勾股定理。~D lies at height $-4$. Drop two further units to E. Apply Pythagoras to right triangle ACE.~E=(0,-6),\qquad CE=\sqrt{3^2+6^2}=3\sqrt5~R g 0 0 3 0 0 -6;L g .42 0 .42 -.42 0 -.42;a 1.5 -3 3√5 g e
`);
addBook(tex`
@26.17 p+n - 首次命中与截断的等待时间~First hit with a limit on attempts
独立投篮，每次命中概率 $0<p<1$。首次命中立即停止，最多投 $N\ge2$ 次，记实际次数为 X。① $N=4,p=1/3$ 时求分布列。② k、m 为自然数，求 $k\le N-1$ 时的 $P(X>k)$。若 $k+m\le N-1$，证明 $P(X>k+m\mid X>k)=P(X>m)$。~Independent shots hit with probability $0<p<1$. Stop at the first hit or after $N\ge2$ attempts. Find the distribution of the number X of attempts for $N=4,p=1/3$. For nonnegative integers k and m, find $P(X>k)$ when $k\le N-1$ and prove $P(X>k+m\mid X>k)=P(X>m)$ when $k+m\le N-1$.
=(P(X=j))_{j=1}^4=\big( \tfrac13,\ \tfrac29,\ \tfrac4{27},\ \tfrac8{27}\big)
=P(X>k)=(1-p)^k
=P(X>k+m\mid X>k)=(1-p)^m=P(X>m)
%最后一次可能命中，也可能没中。到达最后一次投篮的概率已经是该项的全部概率。~The last shot may hit or miss. Reaching the limit already determines the last mass.
:0 6 0 5.7 n~cells s 1 1 5 1 2 3 4 P
前三个时点要停下，必须先连续投失，再命中。圈表示命中，叉表示投失。~To stop at one of the first three times, miss each prior shot and then hit. A circle means a hit and a cross means a miss.~P(X=j)=(2/3)^{j-1}/3,\quad j=1,2,3~cells b 1 1 4 ○:g - - - 1/3;cells b 1 1 3 × ○:g - - 2/9;cells b 1 1 2 × × ○:g - 4/27
只要前三次都没中，第四次无论结果如何都会停止。四个概率之和为 1。~Three misses force a fourth and final shot regardless of its result. The four masses sum to one.~P(X=4)=(2/3)^3=8/27,\quad (9+6+4+8)/27=1~cells b 1 1 1 × × × ○/×:p 8/27:g
推广到一般 N。次数超过 k，等价于前 k 次投失。图中用 $N=4,k=1$ 示范保留右边三根柱子。~For general N, more than k attempts means k initial misses. With $N=4,k=1$ retain the three bars to the right.~P(X>k)=(1-p)^k,\quad 0\le k<N~!0 5 -.04 .53 xy X P;bars b 1 1 0 1/3:s 2/9 4/27 8/27;b 1.5 4.5 b;d 2 2/9 2/9 b n;d 3 4/27 4/27 b n;d 4 8/27 8/27 b n
因为事件嵌套，条件概率就是两个尾概率之比。移动 p，观察 $k=1,m=2$ 时绿柱占后三柱的比例。~The events are nested, so take the ratio of their tail probabilities. For $k=1,m=2$, vary p and compare the green bar to the combined last three bars.~\frac{P(X>k+m)}{P(X>k)}=\frac{(1-p)^{k+m}}{(1-p)^k}=(1-p)^m=P(X>m)~!0 5 -.05 1.36 xy X P;special live shots26
`);
addBook(tex`
@26.18 o+v+i - 焦点弦的面积比与最小视角~Area ratios and the angle at a focal chord
椭圆 $x^2/a^2+y^2/b^2=1$ 的左焦点为 $F(-1,0)$，$a>b>0$，离心率为 $1/2$。① 求椭圆方程。② 过 F 的正斜率直线 $\ell$ 截椭圆于 P、Q，Q 在第三象限。O 为原点，直线 PO 再交椭圆于 R。若 $S_{PQR}=3S_{PFO}$，求 $\ell$。再求直线转动时 $\tan\angle PQR$ 的最小值。~An ellipse $x^2/a^2+y^2/b^2=1$ with $a>b>0$ has left focus $F(-1,0)$ and eccentricity $1/2$. Find its equation. A positive-slope line through F meets the ellipse at P and Q, with Q in quadrant III. PO through the origin O meets it again at R. Find the line when $S_{PQR}=3S_{PFO}$. As the line rotates, minimise $\tan\angle PQR$.
=\frac{x^2}4+\frac{y^2}3=1
=\ell:\ y=\tfrac{\sqrt5}{2}(x+1)
=\min\tan\angle PQR=4\sqrt3,\quad m=\sqrt3/2
!先连 FR。观察 O 是哪条线段的中点，再把面积比改写成同高三角形的底边比。~Join FR. Identify the segment bisected by O, then use bases of triangles with a common altitude.
%面积比只用于求第一条直线。求角的最值时要让斜率重新变化。~The area constraint applies only to the first line. Let the slope vary again to optimise the angle.
:-2.67 2.67 -2.24 2.24 e~d -1 0 F r nw;d 0 0 O k ne;l -1 0 0 0 r
① 焦点给出半焦距，离心率决定长半轴。由勾股关系补出短半轴，画出椭圆。~The focus gives c and the eccentricity fixes a. Compute the minor radius and draw the ellipse.~c=1,\quad a=c/e=2,\quad b^2=a^2-c^2=3~e 0 0 2 sqrt(3) b;L p -1 0 0 sqrt(3) 0 0;d 0 sqrt(3) b=√3 p ne;d 2 0 a=2 b e
② 过 F 画斜率为 m 的弦。以 F 为参照记横向位移 $u=x+1$，这样两段长度都只差一个公共比例因子。~Draw the line of slope m through F. Measure horizontal displacement $u=x+1$ from F so that both distances have the same scale factor.~\ell:y=m(x+1),\quad m>0,\quad PF:FQ=u_1:(-u_2)~!;special chord26 line
延长 PO。椭圆关于原点中心对称，R 正好是 P 的对称点，故 O 平分 PR。~Extend PO. By central symmetry R is opposite P and O bisects PR.~R=(-x_P,-y_P),\quad PO=OR~!;special chord26 diameter
连接 FR。绿色两块的底边分别是 PO、OR，高都等于 F 到 PR 的距离，所以面积相等。~Join FR. The two green triangles have equal bases PO and OR and share the altitude from F to PR.~S_{PFR}=2S_{PFO}~!;special chord26 halves
由题设，剩下橙色三角形的面积等于一块绿色面积。改用同一条直线上的 PF、FQ 作底，高相同，底边比就是面积比。~The remaining orange triangle has the area of one green triangle. Use bases PF and FQ with the same altitude from R.~PF:FQ=S_{PFR}:S_{QFR}=2:1~!;special chord26 compare
把 $x=u-1,y=mu$ 代入椭圆，整理成一元二次方程。图中两段水平投影方向相反，根的符号也相反。~Substitute $x=u-1,y=mu$ in the ellipse. Opposite projections give roots with opposite signs.~Au^2-6u-9=0,\quad A=3+4m^2,\quad u_1>0>u_2~!;special chord26 coords
记 $u_1=2s,u_2=-s$。两根之和为 $s$，乘积为 $-2s^2$。用韦达定理消去 s，得到 $A=8$。~Write the roots as $2s,-s$. Use their sum and product to eliminate s, giving $A=8$.~s=6/A,\quad 2s^2=9/A\ \Rightarrow\ A=8~l -1 0 .5 0 g 4;l -1.75 0 -1 0 p 4;d -.25 0 - g
取正斜率。拖动弦，比较面积比与焦点分弦的比值。滑块会吸附到题设的面积比。~Choose the positive slope. Rotate the chord and compare the two ratios. The slider snaps to the given area ratio.~3+4m^2=8\ \Rightarrow\ \ell:y=\frac{\sqrt5}2(x+1)~!;special live area26
解除面积限制，连接 QR。将 P、Q 的椭圆方程相减并作平方差分解。由于 $R=-P$，和式的比值正是 QR 的斜率。~Release the area constraint and join QR. Subtract the two ellipse equations and factor. Since $R=-P$, the ratio of the sums gives the slope of QR.~3(x_P^2-x_Q^2)+4(y_P^2-y_Q^2)=0\Rightarrow m k_{QR}=-3/4~!;special chord26 angle
两条射线都向右，因为 $x_R-x_Q=2-6/A>0$。又 $1+mk_{QR}=1/4>0$，故夹角为锐角。用两角差的正切公式转为一元函数最值。~Both rays point right since $x_R-x_Q=2-6/A>0$. Also $1+mk_{QR}=1/4>0$, so the angle is acute. Apply the tangent difference formula.~\tan\angle PQR=\frac{m+3/(4m)}{1-3/4}=4m+\frac3m~!-.24 3.68 4.8 18 xy m tan_θ;f 4*x+3/x .178 3.54 b;F 4*x 1.2 3.5 p;F 3/x .18 .62 r;d sqrt(3)/2 4*sqrt(3) - g
两项乘积恒为 12，和在两项相等时最小。把斜率调到这个值，再观察角度。~The product of the two terms is 12. Their sum is smallest at equality. Rotate the chord to verify the angle.~4m+3/m\ge 4\sqrt3,\qquad m=\sqrt3/2~!-2.67 2.67 -2.24 2.24 e;special live angle26
`);
addBook(tex`
@26.19 x+set+i - 从上升位移集合反推单调性~Increasing shifts and monotonicity
$f$ 定义在实轴上，负半轴上 $f(x)=2^x$。记 $D(x)=\{d\mid f(x+d)>f(x)\}$。① 若 $x\ge0$ 时 $f(x)=1-x$，求 $D(-1)$。② 若 $f$ 为奇函数，证明对非零的 $u,v$，$f(u)\le f(v)$ 推出 $D(v)\subseteq D(u)$。③ 另设这一推论对所有实数 $u,v$ 均成立，且 $0<x<1$ 时 $f(x)<f(0)$。证明 $f(0)\ge1$，并证明 $f$ 在正半轴严格递增。~A real function equals $2^x$ for $x<0$. Define $D(x)=\{d\mid f(x+d)>f(x)\}$. Find $D(-1)$ if $f(x)=1-x$ for nonnegative x. For odd f show that $f(u)\le f(v)$ implies $D(v)\subseteq D(u)$ for nonzero u and v. Finally assume this implication for all real u and v, with $f(x)<f(0)$ for $0<x<1$. Prove $f(0)\ge1$ and strict increase on the positive half-line.
=D(-1)=(0,3/2)
=f(u)\le f(v)\ \Longrightarrow\ D(v)\subseteq D(u)~第二问限非零起点。~In part two both starting points are nonzero.
=f(0)\ge1,\quad 0<x<y\ \Rightarrow\ f(x)<f(y)
!把 d 看成从起点向左或向右走的距离，保留终点比起点高的那些位移。~Use a signed horizontal step d. Keep the steps whose endpoints lie higher than their starting points.
%三问分别给条件。第三问不再假设奇函数，也不能假设连续。~The assumptions change. The last part requires neither oddness nor continuity.
:-3.15 2.55 -1.42 1.56 xy x y~f 2^x -3.1 0 b;o 0 1 - b;d -1 .5 A r nw
① 补上右侧直线。过起点作水平线，找出高于它的曲线段。左右两段分别在 $-1$ 和 $1/2$ 处达到同一高度。~Complete the graph with the right-hand line. The horizontal through A meets the graph at two inputs. Keep the portion strictly above it.~f(-1)=\tfrac12,\quad f(z)>\tfrac12\iff -1<z<\tfrac12~!;f 2^x -3.1 0 b;f 1-x 0 2.32 b;u -3 .5 2.44 .5 r;f 2^x -1 0 g 4;f 1-x 0 .5 g 4;d -1 .5 A r nw;d .5 .5 B r ne
这里求的是位移。从终点横坐标减去起点横坐标，相当于把整个开区间向右平移 1。~Subtract the starting input from each endpoint. This shifts the open interval one unit to the right.~z=-1+d\ \Rightarrow\ 0<d<\tfrac32~w -1 .5 -.48 () b −1 ½;w 0 1.5 -1.08 () g 0 3/2;v -1 -.53 0 -1.02 p;v .5 -.53 1.5 -1.02 p
② 现在改用奇函数条件。左支绕原点转半圈得到右支，注意原点处的函数值单独为零。~Switch to oddness. Rotate the left branch by half a turn. The value at zero is separate.~f(0)=0,\qquad f(x)=-2^{-x}\quad(x>0)~!-3.4 3.4 -1.46 1.46 xy x y;f 2^x -3.28 0 b;f -2^(-x) 0 3.28 p;d 0 0 O k ne;o 0 1 - b;o 0 -1 - p;u -1 .5 1 -.5 s;d -1 .5 A b nw;d 1 -.5 −A p se
从负数出发，只能在左支向右走，不能走到 0。从正数出发，可向右走，也可向左走到非正半轴。拖动起点，底部绿段表示 d。~From a negative start move right but stop before zero. From a positive start move right or land at a nonpositive input. The lower green intervals show shifts d.~D(x)=\begin{cases}(0,-x)&x<0\\(-\infty,-x]\cup(0,\infty)&x>0\end{cases}~!-3.4 3.4 -2.25 1.56 xy x y;special live increment26
同号时各分支都严格递增，所以 $u\le v$。在两条位移数轴上，较大的起点对应更小的集合。图示两个负起点。~Both branches increase, so same-sign starts satisfy $u\le v$. The larger start gives a smaller shift set. Here both starts are negative.~u\le v\ \Rightarrow\ -v\le-u,\quad D(v)\subseteq D(u)~!-3.4 3.4 0 4 n;t -2 3.35 u=−2 b;t -2 1.52 v=−1 g;w 0 2 3 () b 0 2;w 0 1 1.2 () g 0 1;u 1 1.2 1 3 p
若二者都为正，右边的正位移部分完全相同。左边的闭端点从 $-u$ 移到 $-v$，只会向左收缩。~For two positive starts the positive shifts coincide. The closed endpoint for negative shifts moves left from $-u$ to $-v$.~0<u\le v\ \Rightarrow\ (-\infty,-v]\subseteq(-\infty,-u]~!;w -3 -1 3 -] b - −1;w 0 3 3 (- b 0 -;w -3 -2 1.2 -] g - −2;w 0 3 1.2 (- g 0 -;t 1.75 3.7 u=1 b;t 1.75 .6 v=2 g
异号时，正半轴上的函数值更低，所以只能 $u>0>v$。从 v 出发的上升位移全为正，必定也适用于 u。~With opposite signs the lower value is on the positive side. Every increasing shift from v is positive, hence works from u too.~u>0>v:\ D(v)\subset(0,\infty)\subset D(u)~!;w -3 -1 3 -] b - −1;w 0 3 3 (- b 0 -;w 0 2 1.2 () g 0 2;t 1.75 3.7 u=1 b;t 1 .55 v=−2 g
③ 只保留题设的负半轴和两条新条件。若 $f(0)<1$，由左支趋近 1，可取 $a<0$ 使 $2^a>f(0)$。图中橙点是假设的位置。~Keep only the negative branch and the new hypotheses. If $f(0)<1$, approach zero from the left to find a higher point. The orange point is hypothetical.~f(0)<f(a)\ \Rightarrow\ D(a)\subseteq D(0)~!-1.35 1.23 -.3 1.4 xy x y;f 2^x -1.31 0 b;o 0 1 1 b nw;d 0 .6 f(0) r se;d -.5 1/sqrt(2) f(a) g nw;u -1.25 .6 1.14 .6 r;b 0 1 r
选足够小的正位移 d。从 a 向右仍在左支，必上升。从 0 向右却按条件下降，违反包含关系。~Choose a small positive shift. It raises the value at a on the left branch, but lowers it at zero by assumption, contradicting inclusion.~0<d<\min(1,-a)\Rightarrow d\in D(a)\setminus D(0)\ \bot\quad\therefore f(0)\ge1~v -.5 .45 -.22 .45 g;v 0 .15 .28 .15 r;u -.22 .45 -.22 2^(-.22) g;d -.22 2^(-.22) - g;a .14 .15 d r s
先控制原点右侧的一小段。若 $0<s<1$ 且 $f(s)>0$，取充分负的 a 使 $2^a<f(s)$。从 s 走到 0 会上升，同样的负位移从 a 出发却会下降。~For $0<s<1$, suppose $f(s)>0$. Take a far enough left with $2^a<f(s)$. The step back to zero raises f from s, but the same step from a lowers it.~{-s}\in D(s)\subseteq D(a)\ \bot\quad\Rightarrow f(s)\le0~!-4.5 1.6 -.38 1.43 xy x y;f 2^x -4.4 0 b;d 0 1.1 f(0) k nw;d .74 .62 f(s) r e;v .74 .62 0 1.1 r;d -2 .25 a b n;v -2 .25 -2.74 2^(-2.74) p;d -2.74 2^(-2.74) a−s p sw
推广到任意 $x>0$。若 $f(x)>0$，取 $a<0$ 使 $f(a)<f(x)$，令 $d=x-a$。将箭头整体左移，使终点落在 $s\in(0,\min\{1,x\})$。新起点 $b=s-d<a$ 更低，同样的位移也必须上升，矛盾。~If $f(x)>0$ at a positive x, choose a negative a with $f(a)<f(x)$ and let $d=x-a$. Shift the arrow left to end at $0<s<\min(1,x)$. The new start $b=s-d<a$ is lower, so the shift must still raise f, a contradiction.~d\in D(a)\subseteq D(b)\Rightarrow f(s)>2^b>0\ \bot~!-4.5 3.5 -.45 1.5 xy x y;f 2^x -4.45 0 b;b 0 1 g;d -2 .25 a b nw;d 2.25 .8 x r n;v -2 .25 2.25 .8 r;v -3.75 .97 .5 .97 p;a -3.75 .97 b p nw;a .5 .97 s p ne;u .5 .97 .5 0 p;u -3.75 .97 -3.75 2^(-3.75) p;d -3.75 2^(-3.75) - b;t .51 -.22 f(s)≤0 g
最后任给 $0<x<y$，设 $d=y-x$，从 $a=-2d$ 向右走 d 仍在负半轴，必上升。因为 $f(x)\le0<f(a)$，这一步从 x 出发也必上升。图中两支箭头只表示位移。~Given $0<x<y$, put $d=y-x$. From $a=-2d$ this step stays on the increasing negative branch. Since $f(x)\le0<f(a)$, the same step raises the value at x. Arrows show displacements only.~d\in D(a)\subseteq D(x)\ \Rightarrow\ f(y)>f(x)~!-3.7 3.7 -1.1 1.53 xy x y;f 2^x -3.6 0 b;o 0 1 - b;d -2.6 2^(-2.6) a b s;d -1.3 2^(-1.3) a+d g nw;v -2.6 .96 -1.3 .96 b;v .87 -.55 2.17 -.55 g;u -2.6 .96 -2.6 2^(-2.6) b;u -1.3 .96 -1.3 2^(-1.3) b;a -1.95 .96 d b n;a 1.52 -.55 d g n;a .87 -.55 x g s;a 2.17 -.55 y g s;t 1.77 .65 f(y)>f(x) g
`);
