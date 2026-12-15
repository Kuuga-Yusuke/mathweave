'use strict';
addBook(tex`
@19l.1 set+i C 两段开区间的交集~Intersect two open intervals
集合 $M=\{x:-4<x<2\},N=\{x:x^2-x-6<0\}$。求 $M\cap N$。~For $M=(-4,2)$ and $N=\{x:x^2-x-6<0\}$, find $M\cap N$.
?(-4,3);(-4,-2);(-2,2);(2,3)
=M\cap N=(-2,2)
:-5.5 4 0 5 n~w -4 2 4 () b −4 2;t -5 4 M b
分解二次式，开口向上，负值在两根之间。~Factor the upward quadratic. It is negative between its two roots.~(x+2)(x-3)<0\iff-2<x<3~w -2 3 2.6 () p −2 3;t -5 2.6 N p
将两行重叠的部分向下投影，左端选较大的，右端选较小的。~Project the overlap. Use the larger lower bound and the smaller upper bound.~\max(-4,-2)=-2,\quad\min(2,3)=2~u -2 4 -2 1 s;u 2 4 2 1 s;r -2 4 2 1 g
原条件都是严格不等式，端点用空心表示。~Both conditions are strict. Draw open endpoints.~-2<x<2~w -2 2 1 () g −2 2;t -5 1 M∩N g
@19l.2 z+c C 模长固定的轨迹~Fixed modulus as a locus
复数 $z$ 对应点 $(x,y)$。若 $|z-i|=1$，求该点满足的方程。~The complex number $z$ corresponds to $(x,y)$. If $|z-i|=1$, which equation holds?
?(x+1)^2+y^2=1;(x-1)^2+y^2=1;x^2+(y-1)^2=1;x^2+(y+1)^2=1
=x^2+(y-1)^2=1
:-2 2 -.65 2.75 c~d 0 0 O k sw;d 0 1 i p w
虚数单位对应纵轴上的 $(0,1)$。把它作为起点，复数差对应指向 z 的向量。~Start at $i=(0,1)$. The difference is the displacement from that point to $z$.~z-i=x+(y-1)i~v 0 1 .8 1.6 r;d .8 1.6 z r
保持向量长度为 1 转一圈，所有终点组成圆。~Rotate the unit displacement around its starting point. The endpoints trace a circle.~|z-i|^2=x^2+(y-1)^2=1~e 0 1 1 1 g;M cos(x) 1+sin(x) 0 2*pi g 1
@19l.3,19w.3 x B 以 0 和 1 为分界比较大小~Use zero and one as benchmarks
比较 $a=\log_2 0.2,\ b=2^{0.2},\ c=0.2^{0.3}$。~Order $a=\log_2 0.2,\ b=2^{0.2},\ c=0.2^{0.3}$.
?a<b<c;a<c<b;c<a<b;b<c<a
=a<c<b
:-2.9 1.9 -1 1 n~v -2.8 0 1.8 0 k;d 0 0 0 k s;d 1 0 1 k s
底数 2 大于 1。真数小于 1，故对应的对数为负。~The logarithm has base greater than one and argument below one, so it is negative.~a<\log_2 1=0~d -2.321928 0 a≈−2.32 b n
正指数使大于 1 的底数得到大于 1 的幂。~A base above 1 raised to a positive power gives a result above 1.~b>2^0=1~d 1.148698 0 b≈1.15 r ne
$0.2$ 在 0 与 1 之间，取正次幂后仍在这个区间。~A positive power of a base between 0 and 1 remains between those endpoints.~a<0<c<1<b~r 0 -.1 1 .1 g;d .617034 0 c≈0.62 g nw
@19l.4,19w.4 app+i B 用两次黄金分割估身高~Two golden sections
令 $r=(\sqrt5-1)/2\approx0.618$。某人头顶至肚脐与肚脐至足底的长度比是 $r$，头顶至咽喉与咽喉至肚脐的长度比也是 $r$。腿长 105 cm，头顶至颈部下端 26 cm。肚脐高于腿根，咽喉高于颈部下端。身高可能是多少？~Let $r=(\sqrt5-1)/2$. The crown-to-navel length divided by the navel-to-sole length is $r$. The crown-to-throat length divided by the throat-to-navel length is also $r$. The legs measure 105 cm and the crown to the base of the neck measures 26 cm. The navel is above the legs and the throat above the base of the neck. Which height is possible?
?165\,\mathrm{cm};175\,\mathrm{cm};185\,\mathrm{cm};190\,\mathrm{cm}
=H=175\,\mathrm{cm}
:0 10 -12 196 n~l 5 0 5 175 k;d 5 0 足底|Soles k s;d 5 175 头顶|Crown k n;B 1.9 0 2.4 105 s;a 2.15 50 105 k w;B 7.6 149 8.1 175 s;a 7.9 162 26 k e
设身高为 H。黄金比例满足 $r+r^2=1$，第一次分割使肚脐距地面 $rH$，必须比腿长大。~Let height be H. Since $r+r^2=1$, the navel is at height $rH$, above the legs.~H>105/r\approx169.9~l 5 0 5 108.156 g 6;d 5 108.156 肚脐|Navel g e;u 2 105 5 105 s;a 5 60 rH g w
头顶到肚脐为 $r^2H$。在这段上再取一次较短部分，头顶到咽喉为 $r^4H$，小于 26。图以 175 为例。~The upper section has length $r^2H$. Taking its shorter part again gives $r^4H<26$. The illustration uses 175.~H<26/r^4\approx178.2~l 5 149.467 5 175 p 6;d 5 149.467 咽喉|Throat p w;u 5 149 8 149 s
换到身高数轴。四个候选数中只有 175 在两个界限之间。~On the height axis only 175 lies strictly between the two bounds.~169.89\ldots<H<178.206\ldots~!161 194 -1 1 n;v 162 0 193 0 k;w 169.89357 178.20665 0 () g;d 165 0 165 s s;d 175 0 175 g n;d 185 0 185 s s;d 190 0 190 s s
@19l.5,19w.5 x+t D 看对称性和特殊点选图~Choose a graph by symmetry and a test value
判断 $f(x)=\frac{\sin x+x}{\cos x+x^2}$ 在 $[-\pi,\pi]$ 上的图形。四幅选项按原图特征重绘。~Choose the graph of $f(x)=(\sin x+x)/(\cos x+x^2)$ on $[-\pi,\pi]$. The four sketches reproduce the features of the original choices.
?左端为正，过零前下凹到负值~Positive left end, dips below zero;右侧波峰低于 1~Right peak below 1;右侧为负~Negative on the right;右侧为正且峰值大于 1~Positive right side, peak above 1
=f(-x)=-f(x),\quad f(1)>1
:-3.5 3.5 -1.8 1.8 e~u -pi -1.5 -pi 1.5 s;u pi -1.5 pi 1.5 s;d 0 0 O k sw
$|x|\le1$ 时余弦为正，$|x|>1$ 时平方超过 1，分母总为正。分子奇、分母偶，故图像关于原点对称，排除 A。~For $|x|\le1$ cosine is positive. Outside it $x^2>1$. The denominator is positive and even, the numerator odd. Origin symmetry rules out A.~f(-x)=-f(x)~d pi pi/(pi^2-1) f(π) p;d -pi -pi/(pi^2-1) f(−π) p sw;u -pi -pi/(pi^2-1) pi pi/(pi^2-1) p
在 $0<x\le\pi$，分子为正，故蓝线在横轴上方，排除 C。~For $0<x\le\pi$ the numerator is positive, ruling out C.~f(x)>0\quad(0<x\le\pi)~f (sin(x)+x)/(cos(x)+x^2) 0 pi b
因为 $\pi/4<1<\pi/2$，有 $\sin1>\cos1$，蓝线在 1 处超过高度 1，排除 B。~Since $\pi/4<1<\pi/2$, we have $\sin1>\cos1$. The height at 1 exceeds 1, eliminating B.~f(1)=\frac{\sin1+1}{\cos1+1}>1~l -3.5 1 3.5 1 r;d 1 1.195526 f(1)>1 g;f (sin(x)+x)/(cos(x)+x^2) -pi 0 b
@19l.6 p+b A 六个位置恰有三个阳爻~Three solid lines among six
六个爻位各有阴、阳两种可能。在所有重卦中等可能抽取一个，恰有三个阳爻的概率是多少？~Each of six positions is a broken or solid line. Choose uniformly among all patterns. What is the probability of three solid lines?
?\frac5{16};\frac{11}{32};\frac{21}{32};\frac{11}{16}
=P=\frac5{16}
:0 10 0 7 n~cells b 2.5 1 5.8 1 2 3 4 5 6;t 5 4.2 阴或阳|Broken_or_solid k
每一位独立地有两种选择。图中标出一种可能的排列，实线表示阳。~There are two choices at each position. One possible arrangement is shown, with unbroken lines for solid positions.~|\Omega|=2^6=64~cells p 2.5 1 3 — ┄ — ┄ ┄ —;t 5 1.6 64 k 21
选出三个阳爻位置后其他位被确定。横轴按阳爻个数排列，柱高等于对应的排列数。~Choosing the three solid positions fixes the others. The bars count patterns by the number of solid lines.~N_k=\binom6k,\quad N_3=20~!-1 7 0 24 xy k N;bars b 0 1 0 1 6 15 20:g 15 6 1;d 3 20 20 g
用中间一柱的数量除以所有柱之和。~Divide the central count by the sum of all counts.~P=20/64=5/16~b 2.5 3.5 g;a 3 10 20/64 g
@19l.7,19w.8 v B 垂直条件化为投影~Perpendicularity as a projection
非零向量 $a,b$ 满足 $|a|=2|b|,\ (a-b)\perp b$。求夹角。~Nonzero vectors $a,b$ satisfy $|a|=2|b|$ and $(a-b)\perp b$. Find their angle.
?\frac\pi6;\frac\pi3;\frac{2\pi}3;\frac{5\pi}6
=\theta=\pi/3
:-.5 2.4 -.5 2.2 q~v 0 0 1 0 b;a .5 0 b b s;v 0 0 1 sqrt(3) p;a .44 .77 a p w
把两个向量的起点重合，连接终点，差向量与底边垂直。~Place both tails together. The difference joins the tips and is perpendicular to the base.~a\cdot b=|b|^2~v 1 0 1 sqrt(3) r;a 1 .86 a−b r e;L k .89 0 .89 .11 1 .11
斜边是底边的两倍。用投影除以斜边就得到夹角的余弦。~The hypotenuse is twice the base. Divide the projected length by the hypotenuse.~\cos\theta=\frac{|b|}{|a|}=\frac12~arc 0 0 .43 .43 0 pi/3 g;a .43 .21 60° g e
@19l.8,19w.9 algo+n A 从里往外写连分数~Build a continued fraction
流程从 $A=1/2,\ k=1$ 开始。只要 $k\le2$，先更新 A 再把 k 加一，最后输出 $\frac1{2+\frac1{2+\frac12}}$。空框如何更新 A？~Start with $A=1/2,k=1$. While $k\le2$, update A, then increment k. The required output is $1/(2+1/(2+1/2))$. Which update goes in the blank?
?A=\frac1{2+A};A=2+\frac1A;A=\frac1{1+2A};A=1+\frac1{2A}
=A\leftarrow\frac1{2+A}
:0 12 0 6 n~r .45 2.4 3.2 3.6 b;t 1.8 3 A=1/2 b;t 1.8 4.35 k=1 k;v 3.25 3 4.45 3 s;r 4.5 2.4 7.35 3.6 p;t 5.92 3 ? p;v 7.42 3 8.65 3 s;r 8.7 2.4 11.5 3.6 g;t 10.1 3 ? g
把最内层当成旧值。往外套一层要先加二，再整体取倒数。~Treat the inner fraction as the old value. Add 2 and take the reciprocal to wrap it in one more layer.~T(A)=\frac1{2+A}~a 3.9 3 T r n;t 3.9 1.7 +2_→_1/□ r
第一次更新后 k 为 2，因此还要循环一次。~After one update k is 2, so perform the loop once more.~T(1/2)=2/5~!;cells b 2 4 3 1/2 2/5:p ?:s;t 2 4.7 k=1 b;t 6 4.7 k=2 p;v 3.45 2 4.55 2 r
第二次更新后 k 为 3，循环终止。输出与目标连分数一致。~After the second update k is 3 and the loop ends. The output matches the continued fraction.~T(2/5)=\frac1{2+2/5}=\frac5{12}~cells g 10 4 3 5/12;t 10 4.7 k=3 g;v 7.45 2 8.55 2 r
`);
addBook(tex`
@19l.9 n A 中间两项确定公差~Find the difference from a central pair
等差数列的前 $n$ 项和记为 $S_n$。已知 $S_4=0,\ a_5=5$。选出正确表达式。~An arithmetic sequence has $S_4=0$ and $a_5=5$, where $S_n$ is the partial sum. Choose the true formula.
?a_n=2n-5;a_n=3n-10;S_n=2n^2-8n;S_n=n^2/2-2n
=a_n=2n-5
:0 6 -5 7 xy n aₙ~d 5 5 a₅=5 b n
前四项的均值为零。把各项视作直线上等间距的点，横坐标的均值为 2.5。~The first four terms average zero. Their equally spaced points on a line have mean abscissa 2.5.~\tfrac12(a_2+a_3)=0~d 2.5 0 (2.5,0) p se
直线每向右走一步的高度差就是公差。~The rise for one step to the right is the common difference.~d=\frac{5-0}{5-2.5}=2~L r 2.5 0 5 0 5 5;u 0 -5 6 7 b
从第 5 项向前回推 4 步，首项为 $-3$，并可核对前四项抵消。~Move four steps back from term 5 to get $-3$. The first four terms cancel in pairs.~a_n=5+2(n-5)=2n-5~seq g 1 1 0 -3 -1 1 3 5;d 1 -3 −3 g sw
@19l.10,19w.12 o B 从弦长比例反求椭圆~An ellipse from a chord ratio
椭圆焦点为 $F_1(-1,0),F_2(1,0)$。过 $F_2$ 的弦 $AB$ 满足 $AF_2=2F_2B,\ AB=BF_1$。求椭圆方程。~An ellipse has foci $F_1=(-1,0)$ and $F_2=(1,0)$. A chord through $F_2$ satisfies $AF_2=2F_2B$ and $AB=BF_1$. Find the ellipse.
?\frac{x^2}2+y^2=1;\frac{x^2}3+\frac{y^2}2=1;\frac{x^2}4+\frac{y^2}3=1;\frac{x^2}5+\frac{y^2}4=1
=\frac{x^2}3+\frac{y^2}2=1
:-2.45 2.45 -2.05 2.05 e~d -1 0 F₁ p sw;d 1 0 F₂ p ne;d 0 0 O k s
令短段 $F_2B=t$，则 $AB=3t=BF_1$。用点 B 写出两条焦半径之和。~Set $F_2B=t$. Then $AB=BF_1=3t$. Use the focal sum at B.~2a=BF_1+BF_2=4t~l 0 sqrt(2) 1.5 -sqrt(2)/2 b;d 0 sqrt(2) A b n;d 1.5 -sqrt(2)/2 B b se;l -1 0 1.5 -sqrt(2)/2 r;a .32 -.37 3t r s
同一个和在 A 点也成立，所以 A 距离两焦点一样远，必在纵轴上。不妨取上顶点。~At A the same sum makes the two focal distances equal. A lies on the vertical axis. Take the upper vertex by symmetry.~AF_1=4t-2t=2t=AF_2\Rightarrow A=(0,b)~l -1 0 0 sqrt(2) g;l 0 sqrt(2) 1 0 g;a -.5 .72 2t g w;a .5 .72 2t g e
$F_2$ 将 AB 按 $2:1$ 分割。用向量定位 B。~The focus divides the chord in a two-to-one ratio. Use that vector relation to locate B.~B=F_2+\tfrac12(F_2-A)=(\tfrac32,-\tfrac b2)~u 1.5 -sqrt(2)/2 1.5 0 s;u 1.5 -sqrt(2)/2 0 -sqrt(2)/2 s
把 B 代入椭圆方程，纵坐标项直接化为 $1/4$，再由焦距参数求短半轴。~Substitute B. The vertical term reduces to $1/4$. Use the focal distance to recover the other semiaxis.~\frac9{4a^2}+\frac14=1\Rightarrow a^2=3,\quad b^2=3-1=2~e 0 0 sqrt(3) sqrt(2) b;d -sqrt(3) 0 −√3 b nw
@19l.11 t+x C 两种绝对值放在哪里~Two different absolute values
$f(x)=\sin|x|+|\sin x|$。判断 ① 函数为偶函数，② 在 $(\pi/2,\pi)$ 递增，③ 在 $[-\pi,\pi]$ 上有 4 个零点，④ 最大值为 2。选出所有正确判断的组合。~For $f(x)=\sin|x|+|\sin x|$, consider ① even symmetry, ② increasing on $(\pi/2,\pi)$, ③ four zeros on $[-\pi,\pi]$, ④ maximum 2. Choose the list of all true statements.
?\text{(1)(2)(4)};\text{(2)(4)};\text{(1)(4)};\text{(1)(3)}
=\text{(1)(4)}
:-6.8 6.8 -.65 2.7~F abs(sin(x)) -6.7 6.7 s
两项在 $x$ 变号后都不变，① 成立。先在正半轴叠加，再向左镜像。~Each term is unchanged by negating $x$. This proves ①. Add on the positive axis, then reflect.~f(-x)=f(x)~f sin(x)+abs(sin(x)) 0 6.65 b;f sin(abs(x))+abs(sin(x)) -6.65 0 b
在 $0\le x\le\pi$，函数等于 $2\sin x$，越过峰顶后递减，② 错。~Between 0 and $\pi$ the function is $2\sin x$. It falls after the peak, so ② is false.~f'(x)=2\cos x<0\quad(\pi/2<x<\pi)~f 2*sin(x) pi/2 pi r 4;v 1.8 2.18 3.12 .44 r
闭区间上只有左右端点与原点三个零点，③ 错。~There are exactly three zeros in the closed interval, the two endpoints and the origin. This rules out ③.~x=-\pi,\ 0,\ \pi~b -pi pi b;d -pi 0 −π k s;d 0 0 0 k s;d pi 0 π k s
每一项至多为 1，在 $\pi/2$ 能同时取到，④ 成立。~Each term is at most 1 and both attain it at $\pi/2$, proving ④.~f(x)\le2=f(\pi/2)~l -6.7 2 6.7 2 g;d pi/2 2 2 g n;d -pi/2 2 - g
@19l.13,19w.13 x - 指数乘积在原点的切线~Tangent to an exponential product
求 $y=3(x^2+x)e^x$ 在 $(0,0)$ 的切线方程。~Find the tangent to $y=3(x^2+x)e^x$ at $(0,0)$.
=y=3x
:-2.5 1.1 -3.5 4~f 3*(x^2+x)*exp(x) -2.5 1.2;d 0 0 O k nw
用乘积法则求导。橙色是导函数，切线斜率要读它在零处的值。~Differentiate the product. Read the slope from the orange derivative at zero.~y'=3(x^2+3x+1)e^x~F 3*(x^2+3*x+1)*exp(x) -2.5 .3 r;d 0 3 y′(0)=3 r w
把切点和斜率代入点斜式。注意两条曲线在这里有不同纵坐标。~Use the point and slope. The original function and its derivative have different heights here.~y-0=3(x-0)~l -1.18 -3.54 1.1 3.3 g;a .8 2.4 y=3x g e
@19l.14 n #121/3 平方关系锁定公比~Determine a geometric ratio
等比数列首项 $a_1=1/3$，满足 $a_4^2=a_6$。求前五项和 $S_5$。~A geometric sequence starts at $1/3$ and satisfies $a_4^2=a_6$. Find $S_5$.
=S_5=\frac{121}3
:0 6 0 46 xy n y~d 1 1/3 1/3 b
设非零公比为 q。等式两边含有同一因子 $q^5$，约去就得到公比。~With nonzero common ratio q, cancel the shared factor $q^5$.~q^6/9=q^5/3\Rightarrow q=3~seq b 2 1 0 1 3 9 27;d 5 27 a₅=27 b
绿色折线累计蓝点对应的项，用等比求和公式确认结果。~The green line accumulates the blue terms. Confirm with the geometric sum formula.~S_5=\tfrac13\frac{3^5-1}{3-1}=\frac{121}3~L g 1 1/3 2 4/3 3 13/3 4 40/3 5 121/3;d 5 121/3 121/3 g w
@19l.15 p #.18 七场四胜，最后一场必须赢~Winning a series in five games
篮球决赛先赢 4 场即结束。甲队依次主、主、客、客、主、客、主，主场胜率 0.6，客场胜率 0.5，各场独立。求甲以 $4:1$ 获胜的概率。~A best-of-seven series ends at four wins. A plays home, home, away, away, home, away, home. Games are independent with win probabilities 0.6 at home and 0.5 away. Find the probability A wins 4 to 1.
=P=0.18
:0 10 0 6 n~cells b 2 1 5.2 主|H 主|H 客|A:p 客|A:p 主|H 客|A:p 主|H
系列赛在第 5 场结束，所以最后一场必须赢。前四场恰有一负，后两场不进行。~The series ends in game five, which A must win. There is exactly one loss among the first four and no games six or seven.~P=P(3\text{ wins in }4)\times0.6~cells b 2 1 4.1 ? ? ? ? 胜|W:g ×:s ×:s
若唯一一负来自两个主场之一，两个客场都赢。~If the only loss occurs in one of the two home games, both away games are won.~P_1=2(0.4)(0.6)(0.5)^2=0.12~cells b 2 1 3 负|L:r 胜|W:g 胜|W:g 胜|W:g;t 7 3 ×2→0.12 r
若负在客场，两个主场都要赢。两类互斥，可以相加。~An away loss requires two home wins. The cases are mutually exclusive.~P_2=2(0.5)^2(0.6)^2=0.18~cells g 2 1 1.95 胜|W 胜|W 负|L:r 胜|W;t 7 1.95 ×2→0.18 p
最后乘上第 5 场主场取胜的概率，不能把输的那一场放到第 5 场。~Include the final home win. The lone loss cannot be game five.~P=(0.12+0.18)\times0.6=0.18~r 5.54 3.63 6.45 5.67 g;t 5 .72 0.30×0.60=0.18 g 18
@19l.16 o+v #2 中点与直径圆决定渐近线~A midpoint and a diameter circle
双曲线 $x^2/a^2-y^2/b^2=1$ 的焦点为 $F_1,F_2$，从左至右排列。过 $F_1$ 的直线分别交两条渐近线于 A、B，满足 $\overrightarrow{F_1A}=\overrightarrow{AB}$，$\overrightarrow{F_1B}\cdot\overrightarrow{F_2B}=0$。求离心率。~A line through the left focus $F_1$ of $x^2/a^2-y^2/b^2=1$ meets the asymptotes at A and B. With right focus $F_2$, $\overrightarrow{F_1A}=\overrightarrow{AB}$ and $\overrightarrow{F_1B}\cdot\overrightarrow{F_2B}=0$. Find the eccentricity.
=e=2
:-2.9 2.9 -2.6 2.6 e~d -2 0 F₁ k sw;d 2 0 F₂ k se;F sqrt(3)*x -1.55 1.55 s;F -sqrt(3)*x -1.55 1.55 s
令 $k=b/a$，不妨取 $B=(u,ku)$。由向量等式，A 是 $F_1B$ 中点。图中以 $c=2$ 归一化。~Let $k=b/a$ and take $B=(u,ku)$ by symmetry. The vector equality makes A the midpoint of $F_1B$. Scale the illustration to $c=2$.~A=((u-c)/2,ku/2)~l -2 0 1 sqrt(3) b;d 1 sqrt(3) B b;d -.5 sqrt(3)/2 A b nw
把中点代入另一条渐近线 $y=-kx$，得到 B 的横坐标。~A is on the other asymptote $y=-kx$. This fixes the horizontal coordinate of B.~ku=-k(u-c)\Rightarrow u=c/2~u 1 sqrt(3) 1 0 p;d 1 0 c/2 p s
点积为零，B 在以焦距为直径的圆上，故 $OB=c$。~The zero dot product puts B on the circle with the foci as diameter endpoints, giving $OB=c$.~u^2(1+k^2)=c^2~e 0 0 2 2 r;l 2 0 1 sqrt(3) r;l 0 0 1 sqrt(3) g;a .5 .866 c g w
代入横坐标后，根式正好是双曲线的离心率。~Substitution gives exactly the expression for the eccentricity.~e=\frac ca=\sqrt{1+\frac{b^2}{a^2}}=2~p sqrt(1+x^2/3) x -2.6 2.6 b;p -sqrt(1+x^2/3) x -2.6 2.6 b;d -1 0 −a b s
@19l.17 tri - 先定角，再定边比~Fix the angle before the side ratio
在三角形 ABC 中，$(\sin B-\sin C)^2=\sin^2 A-\sin B\sin C$。① 求 A。② 若 $\sqrt2a+b=2c$，求 $\sin C$。~In triangle ABC, $(\sin B-\sin C)^2=\sin^2 A-\sin B\sin C$. (i) Find A. (ii) Given $\sqrt2a+b=2c$, find $\sin C$.
=A=\pi/3,\quad\sin C=\frac{\sqrt6+\sqrt2}4
:-.3 1.35 -.37 1.1 q~L b 0 0 1 0 .3660254 .6339746 0 0;d 0 0 A k sw;d 1 0 B k se;d .3660254 .6339746 C k n
用正弦定理把角的正弦统一换成边长的同一倍数。~Use the sine rule to replace the sines by a common multiple of the side lengths.~(b-c)^2=a^2-bc\Rightarrow a^2=b^2+c^2-bc~a .18 .32 b b w;a .5 0 c b s;a .68 .32 a b e
和余弦定理比较，夹角唯一确定。~Compare with the cosine rule to determine the included angle.~2bc\cos A=bc\Rightarrow A=60^\circ~arc 0 0 .24 .24 0 pi/3 r;a .25 .12 60° r e
角度与比例不受缩放影响，取 $c=1$。平方后整理，负根舍去。~Scale to $c=1$. Square the extra relation and discard the negative root.~2(b^2+1-b)=(2-b)^2\Rightarrow b=\sqrt3-1~l 0 0 1 0 g 4;l 0 0 .3660254 .6339746 p 4
由 $a=(3-\sqrt3)/\sqrt2$ 回到正弦定理，代入并有理化。~Use $a=(3-\sqrt3)/\sqrt2$ in the sine rule and rationalise.~\sin C=\frac{c\sin A}{a}=\frac{\sqrt6+\sqrt2}4~arc .3660254 .6339746 .18 .18 4*pi/3 7*pi/4 g;u .3660254 .6339746 .3660254 0 r
`);
addBook(tex`
@19l.19 o - 焦半径之和与弦的分点~Focal distances and a chord division
抛物线 $y^2=3x$ 的焦点为 F，斜率 $3/2$ 的直线与抛物线交于 A、B，与横轴交于 P。① $AF+BF=4$ 时求直线方程。② 若 $\overrightarrow{AP}=3\overrightarrow{PB}$，求 $AB$。~A line of slope $3/2$ cuts $y^2=3x$ at A and B and the horizontal axis at P. Let F be the focus. (i) Find the line given $AF+BF=4$. (ii) Find $AB$ when $\overrightarrow{AP}=3\overrightarrow{PB}$.
=y=\tfrac32 x-\tfrac78,\quad AB=\frac{4\sqrt{13}}3
%两问条件独立。第二问需要重新定位 P。~The two conditions are independent. Recalculate P for part (ii).
:-1.4 4 -2.05 3.6 e~p x^2/3 x -2.2 3.7;d .75 0 F p se
设 $P=(h,0)$。先联立求两交点纵坐标之和，再带回直线求横坐标之和。~Write $P=(h,0)$. Eliminate $x$ to sum the ordinates, then use the line to sum the abscissae.~x=\tfrac23y+h,\quad y^2-2y-3h=0~f 1.5*x-.875 -.85 3 r;d .583333 0 P r nw;d 2.355542 2.658312 A r;d .144458 -.658312 B r sw
由抛物线定义，每条焦半径等于到准线的水平距离。~By the parabola definition each focal distance equals the horizontal distance to the directrix.~AF+BF=x_A+x_B+\tfrac32~u -.75 -2 -.75 3.6 k;u -.75 2.658312 2.355542 2.658312 g;u -.75 -.658312 .144458 -.658312 g;l .75 0 2.355542 2.658312 p;l .75 0 .144458 -.658312 p
两纵坐标之和为 2，故 $x_A+x_B=4/3+2h$，解出横截距，再写方程。~The ordinates sum to 2, giving $x_A+x_B=4/3+2h$. Solve for the intercept, then write the equation.~\tfrac43+2h+\tfrac32=4\Rightarrow h=\tfrac7{12}~a 1.49 1.36 y=1.5x−7/8 r e
第二问换成分点条件，按纵坐标分解向量。P 在横轴上，故 $-y_A=3y_B$。~Part (ii) changes the intercept. Take vertical components and use the zero ordinate of P.~y_A+y_B=2,\quad y_A=-3y_B\Rightarrow (y_A,y_B)=(3,-1)~^d 3 3 A r;d 1/3 -1 B r sw;d 1 0 P g;v 3 3 1 0 r;v 1 0 1/3 -1 g
纵向跨度为 4，由斜率知横向跨度为 $8/3$，两直角边给出弦长。~The vertical span is 4, so the slope gives a horizontal span $8/3$. Use Pythagoras.~AB=\sqrt{4^2+(8/3)^2}=\frac{4\sqrt{13}}3~U s 1/3 -1 3 -1 3 3;a 1.66 -1 8/3 p s;a 3 1 4 p e
@19l.20 x - 从导函数的峰顶数零点~Count zeros via a derivative peak
$f(x)=\sin x-\ln(1+x)$。① 证明 $f'$ 在 $(-1,\pi/2)$ 恰有一个极大值点。② 证明 $f$ 在定义域内恰有两个零点。~Let $f(x)=\sin x-\ln(1+x)$. (i) Prove that $f'$ has exactly one local maximum on $(-1,\pi/2)$. (ii) Prove that $f$ has exactly two zeros on its entire domain.
=f'\!:\ \exists!\,x_0\in(0,\pi/2),\quad x_0\approx0.47652~$x_0$ 是导函数的极大值点。~The derivative peaks at $x_0$.
=f(x)=0\iff x=0\ \text{or}\ x=\xi~$\pi/2<\xi<e-1$，约为 $1.69681$。~$\pi/2<\xi<e-1$ with $\xi\approx1.69681$.
!把 $f'$ 看作一条新曲线。要确定它何时由升转降，需再求一次导。~Treat $f'$ as a new graph. Differentiate again to find where it switches from rising to falling.
%原函数的定义域超过一个三角周期，必须说明右侧不再产生零点。~The domain extends beyond one trigonometric cycle. Rule out additional roots in the tail.
:-.78 1.85 -.75 .45 xy x f′~f cos(x)-1/(1+x) -.79 1.57 b;d 0 0 O k sw
导数为 $\cos x-1/(1+x)$。要判断它的增减，画出二阶导数，利用 $(-1,\pi/2)$ 上余弦为正。~The derivative is $\cos x-1/(1+x)$. Plot the second derivative. Cosine is positive throughout $(-1,\pi/2)$.~f''(x)=-\sin x+(1+x)^{-2}~!-.95 1.75 -1.3 2.3 xy x f″;f -sin(x)+1/(1+x)^2 -.94 pi/2 p
二阶导数严格递减，从 $x=0$ 到 $\pi/2$ 由正变负，故只有一个零点 $x_0$。~The second derivative decreases strictly, changing from positive at 0 to negative at $\pi/2$. Thus it has exactly one zero $x_0$.~f'''(x)=-\cos x-\frac2{(1+x)^3}<0~d 0 1 1 p;d pi/2 -1+1/(1+pi/2)^2 - r;d .476522 0 x₀ g
转回 $f'$。它在 $x_0$ 左边递增、右边递减，只有这一个极大值点。~Return to $f'$. It increases up to $x_0$ and decreases afterwards. This proves the unique maximum.~f''>0\ \longrightarrow\ f''<0~!-.8 1.74 -.65 .41 xy x f′;f cos(x)-1/(1+x) -.78 .476522 g;f cos(x)-1/(1+x) .476522 pi/2 r;d .476522 .211328 x₀ g n
$f'(0)=0$，而 $f'(\pi/2)<0$，所以导函数在峰顶之后还有唯一一个零点 $u$。~Since $f'(0)=0$ and $f'(\pi/2)<0$, exactly one further derivative zero $u$ occurs after the peak.~f':\quad -\ \big|_0\ +\ \big|_u\ -~d 0 0 0 b s;d 1.065379 0 u r ne;b 0 1.065379 g
原函数在 $(-1,0)$ 递减至 0，随后递增到 $u$，又递减到 $\pi/2$。终点仍为正，所以这段只有零点 0。~The original function decreases to 0, increases to $u$, then decreases to $\pi/2$. This last height is positive, so 0 is the only root so far.~f(\pi/2)=1-\ln(1+\pi/2)>0~!-.7 2 -.16 .3;f sin(x)-ln(1+x) -.68 pi/2 b;d 0 0 0 g s;d 1.065379 .149659 u p n;d pi/2 .055784 f(π/2)>0 b e
在 $[\pi/2,e-1]$，余弦非正，$f'<0$，右端函数值严格为负，故存在且仅存在一个新零点。~On $[\pi/2,e-1]$ cosine is nonpositive, so $f'<0$. The right endpoint is negative, giving precisely one more root.~f(e-1)=\sin(e-1)-1<0~!1.53 1.79 -.055 .085;f sin(x)-ln(1+x) 1.53 1.79 r;b pi/2 1.718282 b;d 1.696812 0 ξ g;d 1.718282 -.010856 e−1 r s
再往右，对数严格超过 1，而正弦永远不超过 1。两图从此不会再相交。~Farther right the logarithm is strictly above 1 and sine never exceeds 1. No further crossings occur.~x>e-1\Rightarrow\sin x\le1<\ln(1+x)~!-1 8 -1.7 2.65;f sin(x) -.99 8 b;f ln(1+x) -.98 8 r;u -1 1 8 1 s;b 1.718282 8 g;d 0 0 0 g sw;d 1.696812 .99207 ξ g n;a 6.3 1.99 ln(1+x) r;a 4.71 -1 sin_x b s
@19l.21 p+n - 九个分数状态与等比差分~Nine score states and geometric differences
每轮甲乙各有一次独立试验，成功率 $\alpha,\beta$，各轮独立。只有甲成功则甲得 $+1$，只有乙成功则甲得 $-1$，其余为 0。① 求甲每轮得分 X 的分布。② 从 4 分出发，先到 8 分判甲优，先到 0 分判乙优。设从 i 分判甲优的概率为 $p_i$，已知 $p_0=0,p_8=1$，$p_i=ap_{i-1}+bp_i+cp_{i+1}$，其中 $a,b,c$ 依次为得 $-1,0,1$ 分的概率。取 $\alpha=0.5,\beta=0.8$，证明相邻差为等比数列，求 $p_4$ 并说明方案的合理性。~Each independent round consists of two independent trials with success rates $\alpha,\beta$. A scores $+1$ if only A succeeds, $-1$ if only B succeeds, otherwise 0. (i) Find the score distribution. (ii) Start at 4. Reaching 8 first favours A and reaching 0 first favours B. From score i let $p_i$ be the probability of favouring A. Given $p_0=0,p_8=1$ and $p_i=ap_{i-1}+bp_i+cp_{i+1}$ with $a,b,c$ the probabilities of scores $-1,0,1$, put $\alpha=0.5,\beta=0.8$. Prove the successive differences are geometric, find $p_4$ and assess the rule.
=P(X=-1)=(1-\alpha)\beta
=P(X=0)=\alpha\beta+(1-\alpha)(1-\beta)
=P(X=1)=\alpha(1-\beta)
=q=4,\quad p_4=1/257~在题设参数下判乙优的概率为 $256/257$。~At the given rates B is favoured with probability $256/257$.
:-.9 8.9 0 4.5 n~cells b 0 1 2 0:r 1 2 3 4:g 5 6 7 8:g;t 4 3.45 起点|Start g
第一问列出两种单方成功事件，同成或同败合并到 0 分。~For part (i), separate the two single successes and group equal outcomes at zero.~(a,b,c)=((1-\alpha)\beta,1-a-c,\alpha(1-\beta))~v 4 2.65 3 2.65 r;v 4 2.65 5 2.65 g;t 3 3.12 a r;t 5 3.12 c g;t 4 1.12 b p
代入数值。若从 i 分出发，下一步的三个概率如柱高所示。~Insert the rates. The bars show the next-step probabilities from any interior score i.~a=0.4,\quad b=0.5,\quad c=0.1~!-2 2 -.1 .64 xy X P;bars p -1 1 0 .4:r .5 .1:g;t -1 .45 0.4 r;t 0 .55 0.5 p;t 1 .15 0.1 g
用 $a+b+c=1$ 把原递推改写为两段概率差的关系，留在原位的项消去。~Use the unit sum of probabilities to cancel the stay-put term. Compare adjacent changes in probability.~c(p_{i+1}-p_i)=a(p_i-p_{i-1})~!0 10 0 6 n;cells b 2 3 3 pᵢ₋₁ pᵢ pᵢ₊₁;v 2 4 5 4 p;v 5 4 8 4 r;t 3.5 4.6 Δᵢ p;t 6.5 4.6 Δᵢ₊₁ r
令 $\Delta_i=p_i-p_{i-1}$。相邻差逐次乘 4。图中各格用首差为单位，所有差之和是 1，故首差为正。~Set $\Delta_i=p_i-p_{i-1}$. Differences grow by a factor of 4. The cells are multiples of the first difference, which is positive because all changes sum to 1.~\Delta_{i+1}=4\Delta_i,\quad \sum_{i=1}^{8}\Delta_i=1~!0 9 0 4 n;cells b 1 1 2 1 4 16 64 256 1024 4096 16384;t 4.5 3 q=4 p
前四项之和占全部八项之和的比例就是 $p_4$。后四项恰是前四项逐项乘 $4^4$。~The first four differences sum to $p_4$. Each of the last four is $4^4$ times its partner in the first four.~p_4=\frac{4^4-1}{4^8-1}=\frac1{257}~r .51 1.5 4.49 2.5 g;r 4.51 1.5 8.49 2.5 r;t 2.5 1 1 g;t 6.5 1 256 r
在题设成功率下，乙的成功率更高，方案判乙优的概率约为 99.61%。这只检验了给定参数下的表现。~B has the higher success rate and is favoured about 99.61% of the time. This assessment is specific to the stated rates.~1-p_4=\frac{256}{257}\approx0.9961~!-.5 8.7 -.05 1.1 xy i pᵢ;seq b 0 1 0 0 3/65535 15/65535 63/65535 1/257:g 1023/65535 4095/65535 16383/65535 1;d 4 1/257 p₄≈0.00389 g n;d 8 1 1 b w
`);
addBook(tex`
@19l.22,19w.22 pol+o - 缺一个点的椭圆与最短距离~A punctured ellipse and a minimum distance
曲线 $C$ 由 $x=\frac{1-t^2}{1+t^2}, y=\frac{4t}{1+t^2}$ 给出，$t\in\mathbb R$。标准极坐标下直线 $\ell:2\rho\cos\theta+\sqrt3\rho\sin\theta+11=0$。① 写出两者直角坐标方程。② 求 C 上点到直线的最短距离。~A curve is given by $x=(1-t^2)/(1+t^2), y=4t/(1+t^2)$ for real $t$. A line in standard polar coordinates is $2\rho\cos\theta+\sqrt3\rho\sin\theta+11=0$. (i) Find both Cartesian equations. (ii) Find the minimum distance from the curve to the line.
=C:x^2+y^2/4=1,\quad x\ne-1
=\ell:2x+\sqrt3y+11=0,\quad d_{\min}=\sqrt7
!先看 $x+1$ 能否等于零，再考虑距离公式的分子怎样变化。~Check whether $x+1$ can vanish, then minimise the numerator of the distance formula.
%代数消元可能扩大取值范围。检查取最小值时的点能否由有限参数得到。~Elimination may add points. Check that a finite parameter reaches the minimiser.
:-3 3 -2.8 2.8 e~d 1 0 t=0 b ne;d 0 2 t=1 p n;d 0 -2 t=−1 p s
把横坐标和纵坐标的一半分别平方相加，分子恰为分母的平方。~Square the first coordinate and half the second. Their numerators sum to the squared denominator.~x^2+\frac{y^2}4=\frac{(1-t^2)^2+4t^2}{(1+t^2)^2}=1~e 0 0 1 2 b
有限的 t 使 $x+1>0$。其余点都可由 $t=y/[2(1+x)]$ 反解，所以左端点必须画空心。~For finite t, $x+1>0$. Every other point has inverse parameter $t=y/[2(1+x)]$, so remove the left vertex.~x+1=\frac2{1+t^2}>0~o -1 0 (−1,0) r w
极坐标中的两个投影分别是 $x,y$。把直线和椭圆放在同一坐标系。~The two polar projections are $x,y$. Place the line and the ellipse on the same axes.~\ell:2x+\sqrt3y+11=0~!-6 2.5 -5.3 2.7 e;e 0 0 1 2 b;o -1 0 - r;f (-11-2*x)/sqrt(3) -6.5 1 p;a -4.9 -.693 ℓ p sw
令 $(x,y)=(\cos u,2\sin u)$，$-\pi<u<\pi$。距离公式的分子最低为 7，恒为正。~Use $(x,y)=(\cos u,2\sin u)$ with $-\pi<u<\pi$. The numerator is at least 7 and stays positive.~d=\frac{|11+4\cos(u-\pi/3)|}{\sqrt7}~l 1 0 -19/7 -13*sqrt(3)/7 s;d 1 0 u=0 s
余弦等于 $-1$ 时取得最小值。对应 $t=-\sqrt3$，避开了被删去的点。绿色线段垂直于原直线。~Cosine reaches $-1$ at $u=-2\pi/3$. The parameter $t=-\sqrt3$ is finite. The green perpendicular is shortest.~P=(-\tfrac12,-\sqrt3),\quad d_{\min}=7/\sqrt7=\sqrt7~!-6.6 2.6 -5.3 3.7 e;special live near19
@19l.23,19w.23 i - 从平方差到三个和的乘积~Squares and the product of three sums
$a,b,c>0,\ abc=1$。证明 ① $\frac1a+\frac1b+\frac1c\le a^2+b^2+c^2$，② $(a+b)^3+(b+c)^3+(c+a)^3\ge24$。~Let $a,b,c>0$ satisfy $abc=1$. Prove (i) $1/a+1/b+1/c\le a^2+b^2+c^2$ and (ii) $(a+b)^3+(b+c)^3+(c+a)^3\ge24$.
=a^2+b^2+c^2\ge ab+bc+ca
=\sum_{\rm cyc}(a+b)^3\ge24~两问都在且仅在 $a=b=c=1$ 时取等。~In each part equality holds exactly at $a=b=c=1$.
:0 10 0 5 n~cells b 2 3 3.6 a=2 b=1 c=0.5;t 5 1.8 abc=1 k 20
利用乘积为 1，把三个倒数换成两两乘积。图取 $2,1,1/2$ 示意。~Use the product condition to replace reciprocals with pair products. The illustration uses $2,1,1/2$.~1/a=bc,\quad1/b=ca,\quad1/c=ab~cells p 2 3 .8 bc=0.5 ca=1 ab=2
把右边减去左边，配成三个非负的平方项。三个方块的面积对应三项。~Subtract the left side from the right and complete squares. The three squares show the three nonnegative terms.~2\left(\sum a^2-\sum ab\right)=(a-b)^2+(b-c)^2+(c-a)^2\ge0~!0 6 -.7 2.6 q;r .35 0 1.35 1 b;r 2.2 0 2.7 .5 p;r 3.75 0 5.25 1.5 g;t .85 -.32 (a−b)² b;t 2.45 -.32 (b−c)² p;t 4.5 -.32 (c−a)² g
第二问先对三个立方用均值不等式，和的下界变成乘积。~Apply the arithmetic–geometric mean inequality to the three cubes. This changes a sum into a product.~\sum_{\rm cyc}(a+b)^3\ge3(a+b)(b+c)(c+a)~!0 10 0 5 n;cells b 2 3 3.6 (a+b)³ (b+c)³ (c+a)³;t 5 2.5 ≥ k 20;t 5 1.4 3(a+b)(b+c)(c+a) g 18
每一对正数又有 $a+b\ge2\sqrt{ab}$。相乘得到下界 8，乘 3 得 24。两问等号都要求三数相同。~For each pair apply $a+b\ge2\sqrt{ab}$. The product is at least 8. Multiply by 3. Equality in either proof forces equal inputs.~3\cdot 8\sqrt{ab\cdot bc\cdot ca}=24abc=24~!0 10 0 5 n;cells g 2 3 3.7 2√ab 2√bc 2√ca;t 5 2.45 3×8abc=24 g 19;t 5 1 a=b=c=1 p 17
@19w.1 z C 先取模还是先相除~Modulus of a quotient
$z=\frac{3-i}{1+2i}$，求 $|z|$。~Find the modulus of $z=(3-i)/(1+2i)$.
?2;\sqrt3;\sqrt2;1
=|z|=\sqrt2
:-2.5 4 -2.4 3 c~d 3 -1 3−i b;d 1 2 1+2i p
从原点连到分子与分母对应的点，用勾股定理求长度。~Draw radii to the numerator and denominator. Use their Cartesian lengths.~|3-i|=\sqrt{10},\quad |1+2i|=\sqrt5~v 0 0 3 -1 b;v 0 0 1 2 p;a 1.5 -.5 √10 b s;a .5 1 √5 p w
商的模等于模的商。用共轭有理化还可检验绿色终点为 $(1/5,-7/5)$。~The modulus of the quotient is the ratio of the lengths. Rationalising confirms the green endpoint $(1/5,-7/5)$.~|z|=\sqrt{10}/\sqrt5=\sqrt2~e 0 0 sqrt(2) sqrt(2) g;v 0 0 .2 -1.4 g;d .2 -1.4 z g s
@19w.2 set C 先取补集再筛选~Complement, then intersection
全集 $U=\{1,2,\ldots,7\}$，$A=\{2,3,4,5\},B=\{2,3,6,7\}$。求 $B\cap(\complement_U A)$。~For $U=\{1,2,\ldots,7\}$, $A=\{2,3,4,5\}$ and $B=\{2,3,6,7\}$, find $B\cap(U\setminus A)$.
?\{1,6\};\{1,7\};\{6,7\};\{1,6,7\}
=B\setminus A=\{6,7\}
:-1 8 0 5 n~cells s 1 1 4 1 2:b 3:b 4:b 5:b 6 7;t 0 4 U k
全集中去掉蓝色的 A，得到三个数。~Remove the blue members of A from the universe. Three remain.~U\setminus A=\{1,6,7\}~cells p 1 1 2.75 1 - - - - 6 7;t 0 2.75 Aᶜ p
把 B 对齐，取两行都有的数。~Align B and retain entries present in both rows.~B\cap A^\complement=\{6,7\}~cells g 1 1 1.45 - 2 3 - - 6 7;t 0 1.45 B g;r 5.5 .85 7.5 3.29 g
@19w.6 s+n C 系统抽样看余数~Systematic sampling by remainder
1000 名新生编号为 1 到 1000，等距系统抽样 100 名。已知 46 号入样，下面哪个编号也入样？~Use equally spaced systematic sampling to select 100 out of 1,000 students numbered from 1 to 1,000. Given that 46 is selected, which other number is selected?
?8;200;616;815
=616
:0 11 0 5 n~cells s 1 1 4 41 42 43 44 45 46:b 47 48 49 50
用总体容量除以样本容量，确定抽样间距。每一行表示一组。~Divide population size by sample size for the spacing. Each row is a block.~k=1000/100=10~cells s 1 1 2.7 51 52 53 54 55 56:b 57 58 59 60;r 5.5 2.19 6.5 4.52 b
46 是本组第 6 个，其他入样编号也必须在同一列。~Number 46 occupies the sixth slot, so all selected numbers are in the same column.~616-46=57\times10~cells s 1 1 1 611 612 613 614 615 616:g 617 618 619 620;r 5.5 .46 6.5 1.54 g
@19w.7 t D 把第三象限转回锐角~Return to an acute angle
求 $\tan255^\circ$。~Evaluate $\tan255^\circ$.
?-2-\sqrt3;-2+\sqrt3;2-\sqrt3;2+\sqrt3
=\tan255^\circ=2+\sqrt3
:-1.65 1.65 -1.45 1.55 e~e 0 0 1 1 s;v 0 0 -.258819 -.965926 b;d -.258819 -.965926 255° b sw
正切的周期是 $180^\circ$，反向延长同一直线，斜率不变。~Tangent has period $180^\circ$. Extend the ray in the opposite direction without changing the slope.~\tan255^\circ=\tan75^\circ~v 0 0 .258819 .965926 g;d .258819 .965926 75° g;arc 0 0 .55 .55 0 5*pi/12 g
把 $75^\circ$ 拆成两个特殊角，分子分母同乘 $\sqrt3$ 后有理化。~Split 75 degrees into two standard angles, then rationalise the fraction.~\tan(45^\circ+30^\circ)=\frac{\sqrt3+1}{\sqrt3-1}=2+\sqrt3~u 0 0 1 1 p;arc 0 0 .8 .8 pi/4 5*pi/12 r;a .56 .71 30° r e
@19w.10 o+t D 渐近线的倾角与离心率~An asymptote angle and eccentricity
双曲线 $x^2/a^2-y^2/b^2=1$ 的一条渐近线倾斜角为 $130^\circ$，求离心率。~An asymptote of $x^2/a^2-y^2/b^2=1$ has inclination $130^\circ$. Find the eccentricity.
?2\sin40^\circ;2\cos40^\circ;\frac1{\sin50^\circ};\frac1{\cos50^\circ}
=e=\frac1{\cos50^\circ}
:-2.8 2.8 -2.3 2.3 e~F -1.19175359*x -2 2 p;arc 0 0 .67 .67 0 13*pi/18 p;a -.45 .5 130° p nw
另一条渐近线关于纵轴对称，和正横轴夹角为 $50^\circ$。~Reflect the asymptote in the vertical axis to get an inclination of $50^\circ$.~b/a=\tan50^\circ~f 1.19175359*x -2 2 b;arc 0 0 1 1 0 5*pi/18 b;a .94 .46 50° b e
在渐近线上取 $(a,b)$，构造两直角边为 $a,b$ 的三角形。其斜边长等于 $c$。~The point $(a,b)$ on the asymptote gives a right triangle with hypotenuse $c$.~c^2=a^2+b^2,\quad a/c=\cos50^\circ~R g 0 0 1.25 0 1.25 1.489692;d 1.25 1.489692 (a,b) g;a .6 0 a g s
离心率是这个余弦的倒数。~Eccentricity is the reciprocal of this cosine.~e=c/a=\sec50^\circ~p 1.25*sqrt(1+x^2/1.489692^2) x -2.5 2.5 r;p -1.25*sqrt(1+x^2/1.489692^2) x -2.5 2.5 r;d 1.94465 0 F r s
@19w.11 tri A 正弦定理与余弦定理联用~Combine the sine and cosine rules
在三角形 ABC 中，$a\sin A-b\sin B=4c\sin C,\ \cos A=-1/4$。求 $b/c$。~In triangle ABC, $a\sin A-b\sin B=4c\sin C$ and $\cos A=-1/4$. Find $b/c$.
?6;5;4;3
=b/c=6
:-2.6 2 -.8 6.7 q~L b 0 0 1 0 -1.5 5.809475 0 0;d 0 0 A k sw;d 1 0 B k se;d -1.5 5.809475 C k n
由正弦定理，各个正弦与其对边成比例，第一式就化成边长平方的关系。~Replace each sine by a common multiple of the opposite side using the sine rule.~a^2-b^2=4c^2~l 1 0 -1.5 5.809475 r 4;a -.25 2.9 a r e
余弦定理给出另一条含同一个平方差的等式，注意 A 是钝角。~The cosine rule gives the same squared difference in a second form. A is obtuse.~a^2-b^2=c^2-2bc\cos A=c^2+\tfrac12bc~arc 0 0 .72 .72 0 1.823477 g;a .1 .73 A g e
两式相减，除以正数 $c^2$，读出边长比。~Equate the expressions and divide by the positive number $c^2$.~3c^2=\tfrac12bc\Rightarrow b/c=6~l 0 0 -1.5 5.809475 g 4;l 0 0 1 0 p 4;a -.75 2.9 b=6c g w;a .5 0 c p s
`);
addBook(tex`
@19w.14 n #5/8 交错的等比部分和~Alternating geometric sums
等比数列满足 $a_1=1$，前三项之和为 $3/4$。求前四项之和。~A geometric sequence starts at 1 and its first three terms sum to $3/4$. Find the sum of the first four terms.
=S_4=5/8
:-1.8 .8 -.3 1.7 xy q y~f 1+x+x^2 -1.8 .8 b;u -1.8 .75 .8 .75 r
把前三项和写成公比的二次函数。水平线恰切于顶点，公比只有一种。~Express the first sum as a quadratic in the ratio. The level touches at the vertex, leaving one possible ratio.~1+q+q^2=3/4\Rightarrow (q+1/2)^2=0~d -.5 .75 q=−1/2 g s
公比为负，第四项为负，部分和下降。~The ratio is negative. The fourth term lowers the partial sum.~a_4=(-1/2)^3=-1/8~!0 5 -.62 1.3 xy n y;seq b 1 1 0 1 -.5 .25 -.125:r;d 4 -.125 −1/8 r s
把第四项加到已知的前三项和上，绿线依次表示部分和。~Add term four to the known sum. Green shows the running total.~S_4=3/4-1/8=5/8~L g 1 1 2 .5 3 .75 4 .625;d 4 .625 5/8 g n
@19w.15 t+x #-4 余弦代换后的闭区间~The interval after a cosine substitution
求 $f(x)=\sin(2x+3\pi/2)-3\cos x$ 的最小值。~Find the minimum of $f(x)=\sin(2x+3\pi/2)-3\cos x$.
=\min f=-4
:-4 4 -5 3~f sin(2*x+3*pi/2)-3*cos(x) -4 4 b
利用诱导公式把不同频率统一成 $\cos x$。引入新变量时写清范围。~Convert both frequencies to powers of cosine. Retain the range of the new variable.~u=\cos x\in[-1,1],\quad f=1-2u^2-3u~!-1.45 1.42 -5 3 xy u f;f 1-2*x^2-3*x -1.4 1.35 b;b -1 1 p
新抛物线开口向下，闭区间最小值在端点。比较两端数值。~The quadratic opens downward, so its minimum on a closed interval is at an endpoint. Compare both.~f|_{u=-1}=2,\quad f|_{u=1}=-4~d -1 2 (−1,2) r;d 1 -4 (1,−4) g w
换回原函数，$x=2k\pi$ 能取到 $u=1$。~Return to the original variable. At multiples of $2\pi$, cosine reaches 1.~f(2k\pi)=-4,\quad k\in\mathbb Z~!-7 7 -5 3;f sin(2*x+3*pi/2)-3*cos(x) -7 7 b;l -7 -4 7 -4 g;D g -2*pi -4 0 -4 2*pi -4;a 0 -4 −4 g s
@19w.17 s+p - 满意率相差二十个百分点~A twenty-point satisfaction gap
商场随机调查男女顾客各 50 人。满意、不满意人数分别为男 $(40,10)$、女 $(30,20)$。① 分别估计男女满意概率。② 按列联表检验，能否以 95% 把握认为两群体评价有差异？5% 临界值为 3.841。~A shop samples 50 men and 50 women. Satisfied and unsatisfied counts are $(40,10)$ and $(30,20)$ respectively. (i) Estimate both satisfaction probabilities. (ii) Test for a difference at 5% using the critical value 3.841.
=\hat p_M=0.8,\quad\hat p_F=0.6
=K^2=\frac{100}{21}>3.841~在 5% 水平拒绝独立性假设，有差异的统计证据。~Reject independence at 5%. The data support a difference.
%显著性检验只提供关联证据，不能说明因果。~The test gives evidence of association, without establishing causation.
:0 10 0 6 n~B 1 4 7.4 5 b;B 7.4 4 9 5 r;B 1 2 5.8 3 b;B 5.8 2 9 3 r;t .55 4.5 男|M;t .55 2.5 女|F;t 4 4.5 40;t 4 2.5 30;t 8.2 4.5 10;t 7.4 2.5 20;t 5 1 蓝色为满意|Blue_means_satisfied b
分母都是各组的 50 人。两条蓝色条带的占比相差 0.2。~Use each group size as its own denominator. The blue shares differ by 0.2.~40/50=0.8,\quad30/50=0.6~a 4 5 80% b n;a 3.5 2 60% b s
若评价与组别独立，合并满意率 $70/100$ 给出各组期望人数 35 和 15，虚线标出期望分界。~Under independence the pooled share is 70%. Each row would have expected counts 35 and 15. The dashed line marks the split.~E_{ij}=\frac{n_{i\cdot}n_{\cdot j}}{100}~u 6.6 1.7 6.6 5.5 k;a 6.6 3.5 70% k e
四格观测数与期望数之差的绝对值都是 5。平方后除以各自期望数再求和。~All four absolute deviations are 5. Sum squared deviations divided by their expected counts.~K^2=2\left(\frac{25}{35}+\frac{25}{15}\right)=\frac{100}{21}~!0 10 0 4 n;cells p 2 2 2 25/35 25/15 25/35 25/15;t 5 3.32 K²≈4.762 p 18
统计量越过 3.841 进入拒绝域，所以按题给标准可以认为有差异。~The statistic exceeds 3.841 and lies in the rejection region, supporting a difference under the stated test.~4.762>3.841~!0 8 0 2 n;v .2 .9 7.8 .9 k;w 3.841 7.6 .9 [- r 3.841;d 4.7619 .9 4.762 g s;t 6.5 1.35 拒绝域|Reject r
@19w.18 n+i - 中心项为零的等差数列~An arithmetic sequence centred at zero
等差数列满足 $S_9=-a_5$。① 已知 $a_3=4$，求通项。② 若 $a_1>0$，求所有使 $S_n\ge a_n$ 的正整数 $n$。~An arithmetic sequence satisfies $S_9=-a_5$. (i) Given $a_3=4$, find its general term. (ii) Assuming $a_1>0$, find all positive integers $n$ with $S_n\ge a_n$.
=a_n=10-2n,\qquad n\in\{1,2,\ldots,10\}
:0 10 -10 10 xy n aₙ~u 5 -9 5 9 s
前九项首尾配对，均值就是第五项。与题设合并，确定中心项。~Pair outer terms. The average of the first nine is the fifth term. Combine this with the given condition.~S_9=9a_5=-a_5\Rightarrow a_5=0~d 5 0 a₅=0 k s
第一问从第 3 项到第 5 项相差两步，公差为 $-2$。~In part (i), two equal steps separate terms 3 and 5, so the difference is $-2$.~d=(0-4)/2=-2,\quad a_n=10-2n~seq b 1 1 0 8 6 4 2 0 -2 -4 -6 -8;u 0 10 10 -10 b;d 3 4 a₃=4 b
第二问只用 $a_1>0$ 与 $a_5=0$。取 $d=-a_1/4$，不等式等价于前 $n-1$ 项和非负，规定 $S_0=0$。~Part (ii) uses only $a_1>0$ and $a_5=0$, giving $d=-a_1/4$. Subtract the last term and set $S_0=0$.~S_n-a_n=S_{n-1}=\frac{a_1}8(n-1)(10-n)~!0 12 -3.2 3.3 xy n Sₙ₋₁/a₁;F (x-1)*(10-x)/8 .1 12 s;seq b 1 1 0 0 1 1.75 2.25 2.5 2.5 2.25 1.75 1 0 -1.25 -2.75
区间内只读整数点，首尾因允许等号都保留。~Read only integer indices. Both endpoints are allowed by the weak inequality.~1\le n\le10,\quad n\in\mathbb N^*~b 1 10 g;d 1 0 1 g s;d 10 0 10 g s
@19w.20 x+t - 端点相同，怎样证明整体非负~Two equal endpoint values
$f(x)=2\sin x-x\cos x-x$。① 证明 $f'$ 在 $(0,\pi)$ 只有一个零点。② 若 $[0,\pi]$ 上总有 $f(x)\ge ax$，求 $a$ 的范围。~For $f(x)=2\sin x-x\cos x-x$, (i) prove $f'$ has a unique zero in $(0,\pi)$. (ii) Find all $a$ such that $f(x)\ge ax$ on $[0,\pi]$.
=\exists!\,u\in(\pi/2,\pi):f'(u)=0
=a\le0
:0 3.55 -2.4 1.5 xy x f′~f cos(x)+x*sin(x)-1 0 pi b
第一问研究导数。连续求导后，二阶导数的正负只取决于余弦。~Study the derivative first. On the open interval the sign of the second derivative depends only on cosine.~f'(x)=\cos x+x\sin x-1,\quad f''(x)=x\cos x~b 0 pi/2 g;b pi/2 pi r;u pi/2 -2.3 pi/2 1.36 s
$f'$ 从零严格上升到正数，再严格下降到负数。端点 0 被排除，所以只有后半段的一个零点。~The derivative starts at zero, rises strictly to a positive peak, then decreases strictly to a negative value. The endpoint 0 is excluded.~f'(0)=0,\quad f'(\pi/2)=\pi/2-1,\quad f'(\pi)=-2~o 0 0 0 s;d pi/2 .570796 π/2 p n;d pi -2 −2 r;d 2.331122 0 u g s
第二问先代 $x=\pi$，得到必要条件。~For part (ii) start at the right endpoint for a necessary bound.~f(\pi)=0\ge a\pi\Rightarrow a\le0~!-.15 3.6 -.7 1.13;f 2*sin(x)-x*cos(x)-x 0 pi b;d pi 0 (π,0) g s;F .25*x 0 pi r
用第一问得原函数先升后降，且两个端点均为零，因此整段非负。~The sign pattern of the derivative makes the function rise and fall between two zero endpoint values. Hence it is nonnegative.~f(x)\ge\min\{f(0),f(\pi)\}=0~i 2*sin(x)-x*cos(x)-x 0 pi b;d 0 0 0 g s;d 2.331122 .724611 u p
$a\le0$ 时直线在横轴下方或与之重合，故必要条件也充分。~For $a\le0$ the line lies on or below the axis, showing sufficiency.~ax\le0\le f(x)~l 0 0 pi 0 g 4;l 0 0 pi -.628319 g;a 2 -.4 a<0 g s
@19w.21 c+o - 动圆圆心的轨迹和定点~A moving circle and a fixed point
A、B 关于原点对称，$AB=4$，圆 M 经过两点并与 $x=-2$ 相切。① 若 A 还在 $x+y=0$ 上，求半径。② 随 A 运动，是否存在定点 P 使 $MA-MP$ 恒定？说明理由。~Points A and B are symmetric about the origin with $AB=4$. A circle centred at M passes through both and touches $x=-2$. (i) Find its radius when A lies on $x+y=0$. (ii) As A moves, is there a fixed P making $MA-MP$ constant? Justify.
=r=2\ \text{or}\ 6
=P=(1,0),\quad MA-MP=1
!先把动点 A 藏起来。用弦心距和切线距离分别表示半径。~Eliminate A first. Express the radius using the half-chord and again using the tangent line.
%圆心可以正好是原点，这时 AB 是直径。若一开始就除以圆心横坐标，会漏掉半径 2。~M can be the origin, making AB a diameter. Dividing by its abscissa too early loses radius 2.
:-3 6 -3.5 6 e~u -2 -3.2 -2 6 k;l -sqrt(2) sqrt(2) sqrt(2) -sqrt(2) b;d -sqrt(2) sqrt(2) A b nw;d sqrt(2) -sqrt(2) B b se;d 0 0 O k sw
第一问中圆心在弦的垂直平分线 $y=x$ 上。设 $M=(m,m)$，用到切线的距离表示半径。~In part (i) the centre is on the perpendicular bisector $y=x$. Write $M=(m,m)$ and use its distance to the tangent.~r=|m+2|,\quad r^2=OM^2+OA^2=2m^2+4~F x -3 6 p;d 4 4 M p;l 4 4 -2 4 r;l 4 4 -sqrt(2) sqrt(2) p
联立得 $m=0$ 或 4。先画圆心在原点的情形，AB 正好是直径。~Solving gives $m=0$ or 4. For the centre at the origin, AB is a diameter.~(m+2)^2=2m^2+4\Rightarrow m(m-4)=0~^e 0 0 2 2 g;l 0 0 -2 0 g;a -1 0 r=2 g s
另一个圆心是 $(4,4)$，半径为 6。放宽视野核对两个圆都与同一直线相切。~The other centre is $(4,4)$, with radius 6. Zoom out to see that both circles touch the same line.~r\in\{2,6\}~!-4 11 -3 11 e;u -2 -3 -2 11 k;e 0 0 2 2 g;e 4 4 6 6 b;d 0 0 O g s;d 4 4 M b;l -2 4 4 4 b;a 1 4 r=6 b;D r -sqrt(2) sqrt(2) sqrt(2) -sqrt(2)
第二问令 $M=(x,y)$，无论弦怎样转，半弦长仍为 2。消去半径得到抛物线。~For a general centre $(x,y)$ the half-chord still has length 2. Eliminate the radius to find a parabola.~(x+2)^2=x^2+y^2+4\iff y^2=4x~!-3.2 7.5 -5 5.8 e;u -2 -5 -2 5.8 s;p x^2/4 x -5 5.5 b;M x^2/4 x -4 2 p M
以抛物线焦点为 P，其准线为 $x=-1$。焦半径比圆半径恰好少 1，且 $x\ge0$，无需负号分支。~Take the focus P of this parabola. Its directrix is $x=-1$. Since $x\ge0$, the focal distance is exactly one less than the circle radius.~MA-MP=(x+2)-(x+1)=1~!-3.3 8.6 -6.3 6.3 e;special live circle19
`);
