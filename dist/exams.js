'use strict';
// Source identifiers and paraphrased tasks. The experiments are independent of answer checking.
const papers={
 h25:['2025 高考全国Ⅰ卷','https://gaokaohub.com/q/item/966630984776376.html'],
 h24:['2024 高考新课标Ⅰ卷','https://gaokaohub.com/paper/2024-xinkebiao-i-math-97579-test.html'],
 h23:['2023 高考新课标Ⅰ卷','https://m.jszs.com/uploads/file/202312/05/1701770434952811.pdf'],
 g25:['2025 考研数学一','https://www.guojiya.cn/exam/neem_math1_2025'],
 g24:['2024 考研数学一','https://www.shuatigo.com/exams/math1/years/2024/preview'],
 g23:['2023 考研数学二','https://www.guojiya.cn/exam/neem_math2_2023'],
 g22:['2022 考研数学二','https://www.guojiya.cn/exam/neem_math2_2022?layout=long']
};
const questions=[];
function task(id,title,topic,setup,prompt,observe,hint,steps,answer,trap,options){
  const [paper,num]=id.split('-');
  questions.push({id,paper,num,level:paper[0],title,topic,setup,prompt,observe,hint,steps:steps.split(/\|(?=(?:[^$]*\$[^$]*\$)*[^$]*$)/),answer,trap,options})
}
const view=(x,y,z)=>({x,y,z});
function experiment(mod,type,data={}){
  const st=fromExample(mod,examples[mod].findIndex(e=>e.type===type));
  return Object.assign(st,data)
}
function curves(raw,p={},data={}){
  return experiment('plot','plot',{curves:raw.map((s,i)=>({raw:s,color:colors[i]})),p,analysis:'none',...data})
}
const areaCase=(raw,lo,hi,data={})=>experiment('calc','area',{raw,lo,hi,n:12,...data});
const tex=String.raw;
task('h24-7','一个周期里有几个交点','三角函数',
  curves(['sin(x)','2sin(3x-pi/6)'],{},{analysis:'cross',hideFeatures:true,window:[0,TAU],view:view(PI,0,1.31)}),
  tex`在 $[0,2\pi]$ 内，$y=\sin x$ 与 $y=2\sin(3x-\pi/6)$ 有几个交点？`,
  '只看蓝色背景内的区间，先数橙色曲线有几段穿过蓝线，再打开交点标记。',
  '蓝线只在 −1 到 1 之间。只需检查橙线经过这条带状区域的部分。',
  tex`令 $u=3x-\pi/6$。橙线在整个区间内走过 3 个完整周期。|每周期有两段满足 $|2\sin u|\le1$，每段的两端分别是 1 和 −1。两端的高低关系保证至少有一个交点。|在这些段上，橙线斜率的绝对值至少为 $3\sqrt3$，大于蓝线的最大斜率绝对值 1。差函数严格单调，每段恰好一个。|所以一共有 $3\times2=6$ 个交点。`,6,'图像能帮助猜数量。要排除漏掉的交点，还需说明每段至多一个。');
task('h25-19（1）','五倍角函数的最大值','函数与导数',
  curves(['5cos(x)-cos(5x)'],{},{analysis:'peak',window:[0,PI/4],view:view(.39,4.65,3.25)}),
  tex`求 $5\cos x-\cos 5x$ 在 $[0,\pi/4]$ 上的最大值。`,
  '在蓝色区间内作切线，观察切线由向上倾斜到向下倾斜的位置。',
  '先求导，再对 sin 5x − sin x 使用和差化积。',
  tex`导数为 $5(\sin5x-\sin x)=10\cos3x\sin2x$。|在区间内部 $\sin2x>0$，故只需考察 $\cos3x$ 的符号。|导数在 $\pi/6$ 左边为正、右边为负，最大值为 $f(\pi/6)=3\sqrt3$。`,
  3*Math.sqrt(3),'题目要最大值，不能只答取得最大值的横坐标。');
task('h25-19（3）','相位变化与最小上界','三角函数',
  curves(['5cos(x)-cos(5x+a)','b'],{a:1,b:5.5},{ranges:{a:[-PI,PI,.01],b:[4,7,.01]},view:view(0,0,.67)}),
  tex`若某个固定相位 $t$ 使 $5\cos x-\cos(5x+t)\le b$ 对所有实数 x 成立，最小的 b 是多少？`,
  '图上 a 代表相位 t。拖动 a，再把水平线 b 降到刚好能盖住全部波峰。',
  '先证明不论相位怎样变化，总有一个足够高的点，再用 t = 0 验证这个下界可以达到。',
  tex`只看 $|x|\le\pi/6$，这里 $5\cos x\ge5\sqrt3/2$。|此时 $5x+t$ 扫过长度 $5\pi/3$ 的闭区间。使 $\cos y>-\sqrt3/2$ 的每段开区间恰好这么长，因此必能取到 $\cos(5x+t)\le-\sqrt3/2$。|所以任意相位都需要 $b\ge3\sqrt3$。令 $t=0$，求导得 $10\cos3x\sin2x$。|在一个周期内，驻点由 $x=k\pi/2$ 或 $x=\pi/6+k\pi/3$ 给出。代入比较，最大值正是 $3\sqrt3$，故下界能取到。`,3*Math.sqrt(3),'量词次序很关键。只能选一个相位给所有 x 使用。');
task('h24-3','垂直条件化成零点','向量',
  curves(['4+x(x-4)'],{},{analysis:'root',view:view(2,2,1.4)}),
  tex`已知 $\vec a=(0,1)$、$\vec b=(2,x)$，若 $\vec b\perp(\vec b-4\vec a)$，求 x。`,
  '蓝线表示两个向量的点积，寻找它与横轴的接触点。',
  '把垂直关系写为点积等于零，再把坐标逐项相乘。',
  tex`先算 $\vec b-4\vec a=(2,x-4)$。|于是 $4+x(x-4)=0$，即 $(x-2)^2=0$。|所以 $x=2$。图上这个重根对应相切。`,2,'相切时函数值不变号，只看正负变化会漏掉重根。');
task('h24-6','分段函数的单调性','函数与导数',
  curves(['if(x<0,-x^2-2a x-a,exp(x)+ln(1+x))'],{a:-.5},{ranges:{a:[-2,1,.05]},view:view(-.5,1,1.55)}),
  tex`函数在 $x<0$ 时为 $-x^2-2ax-a$，在 $x\ge0$ 时为 $e^x+\ln(1+x)$。若在实数轴上严格递增，求 a 的范围。`,
  '让 a 从 −1.5 变到 0.5。重点看 0 左侧的走势和两段衔接时的高度。',
  '要同时满足每段递增、从左段走到右段不倒退。',
  tex`右段导数 $e^x+1/(1+x)>0$。|左段导数 $-2x-2a$ 在所有负数处非负，要求 $a\le0$。|左极限为 $-a$，不能高于 $f(0)=1$，所以 $a\ge-1$。|两条件取交集，得到 $[-1,0]$。`,1,'严格递增允许向上跳跃。衔接处无需强求连续。',['a ≤ 0','−1 ≤ a ≤ 0','−1 < a < 0','a ≥ 0']);
task('h24-12','双曲线的焦点弦','圆锥曲线',
  experiment('geo','hyperbola',{a:4,b:Math.sqrt(20),vertical:true,c:6,tool:'pan',view:view(0,0,.58)}),
  tex`标准横轴双曲线的左右焦点记为 $F_1,F_2$。过 $F_2$ 作竖直弦 AB。若 $|F_1A|=13$、$|AB|=10$，求离心率。`,
  '标出焦点和弦的中点，连接 F₁A。观察哪三个点能组成直角三角形。',
  '先利用对称性把弦长减半，再分别用双曲线定义和勾股定理。',
  tex`上下对称，因此 $|F_2A|=5$。|由焦距差的绝对值 $2a=13-5=8$，得 $a=4$。|在直角三角形中，$2c=\sqrt{13^2-5^2}=12$。|离心率 $e=c/a=3/2$。`,1.5,'焦点间距等于 2c，双曲线的距离差等于 2a。');
task('h24-13','两条曲线的公切线','函数与导数',
  curves(['exp(x)+x','ln(x+1)+a'],{a:1.15},{ranges:{a:[0,1.5,.001]},lines:[{kind:'tangent',i:0,x:0,color:colors[2]}],view:view(0,1,2.2)}),
  tex`$y=e^x+x$ 在 $(0,1)$ 处的切线也与 $y=\ln(1+x)+a$ 相切，求 a。`,
  '绿色虚线是第一条曲线的切线。移动 a，让橙色曲线刚好接触这条线。',
  '公切线在两条曲线上的切点通常不同。先让斜率相等，再让切点落在直线上。',
  tex`第一条曲线在 0 处斜率为 2，所以切线是 $y=2x+1$。|第二条曲线的切点设为 u，则 $1/(1+u)=2$，解出 $u=-1/2$。|对应的直线高度是 0。因此 $\ln(1/2)+a=0$，即 $a=\ln2$。`,Math.log(2),'仅有斜率相同只能说明两条切线平行或重合，还需要核对截距。');
task('h24-16（1）','由两点确定椭圆','圆锥曲线',
  experiment('geo','ellipse',{a:3.8,b:3,m:-.5,c:3,tool:'pan'}),
  tex`标准椭圆 $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ 经过 $A(0,3),P(3,3/2)$，且 $a>b>0$，求离心率。`,
  '固定短半轴 b = 3，改变长半轴，让右边交点落在 P 上。',
  '先用坐标中带零的点，减少一个未知量。',
  tex`由 A 在椭圆上得 $b=3$。|代入 P 得 $9/a^2+1/4=1$，所以 $a^2=12$。|再由 $c^2=a^2-b^2=3$，得到 $e=c/a=1/2$。`,.5,'这里长轴在 x 轴上，计算离心率要除以长半轴。');
task('h24-16（2）','定点动弦与三角形面积','圆锥曲线',
  experiment('geo','ellipse',{a:Math.sqrt(12),b:3,m:.9,c:-1.2,tool:'line',pivot:[3,1.5],triangle:true,focus:false}),
  tex`标准椭圆（长轴在 x 轴上）过 $A(0,3),P(3,3/2)$。直线经过 P，再交椭圆于 B。若三角形 ABP 面积为 9，找出所有可能的直线。`,
  '拖动橙色点，让直线绕 P 旋转。面积达到 9 时记下斜率，再找另一个解。',
  '把 AP 当作固定的底。面积固定意味着 B 到直线 AP 的距离固定。',
  tex`椭圆为 $x^2/12+y^2/9=1$。记 $B=(u,v)$，由两向量行列式得 $S=\frac32|v+u/2-3|$。|令面积为 9，得到 $v+u/2=9$ 或 $-3$。因 $|u|<4, |v|\le3$，前一种不可能。|将 $v=-3-u/2$ 代入椭圆得 $u(u+3)=0$，所以 B 为 $(0,-3)$ 或 $(-3,-3/2)$。|分别连接 P，直线为 $y=3x/2-3$ 和 $y=x/2$。`,2,'直接假定斜率存在会遗漏竖直线的可能性。固定底边后先求 B，能自然覆盖这种情况。',['只有 y = x/2','只有 y = 3x/2 − 3','两条都有','还包括竖直线 x = 3']);
task('h23-2','共轭复数的几何意义','复数',
  experiment('complex','domain',{raw:'z-conj(z)',re:0,im:-.5}),
  tex`给定 $z=(1-i)/(2+2i)$，求 $z-\bar z$。`,
  '图上画的是 z 减去其共轭。水平拖动黑点，再竖直拖动，比较映射结果。',
  '复数相减后实部消失，只剩两倍的虚部乘以 i。',
  tex`分子分母同乘 $1-i$，得到 $z=-i/2$。|共轭为 $i/2$，两者之差为 $-i$。`,0,'虚部指实数系数，写复数时还要乘上 i。',['−i','i','0','1']);
task('h23-4','指数函数与对称轴','函数与导数',
  curves(['2^(x(x-a))'],{a:1.4},{ranges:{a:[-1,4,.05]},window:[0,1],view:view(.5,.9,3.2)}),
  tex`若 $2^{x(x-a)}$ 在 $(0,1)$ 内单调递减，实数 a 应怎样取值？`,
  '移动 a，找出谷底恰好移出蓝色区间右边界的时刻。',
  '底数大于 1，只需研究指数部分的二次函数。',
  tex`指数是 $x^2-ax$，对称轴为 $x=a/2$，开口向上。|要在整个 $(0,1)$ 上递减，顶点横坐标至少为 1。|因此 $a\ge2$，等号也成立。`,2,'定义区间是开区间，顶点可以落在右端点。',['a ≤ 0','a > 2','a ≥ 2','0 < a ≤ 2']);
task('h23-5','两个椭圆的离心率','圆锥曲线',
  experiment('geo','ellipse',{a:1.7,b:1,m:0,c:0,tool:'pan',view:view(0,0,2)}),
  tex`两椭圆 $x^2/a^2+y^2=1$ 和 $x^2/4+y^2=1$ 的离心率满足 $e_2=\sqrt3e_1$，其中 $a>1$，求 a。`,
  '虚线是第二个椭圆。移动第一个椭圆的长半轴，观察两焦点的距离。',
  '先由固定椭圆求 e₂，再把 e₁ 写成含 a 的式子。',
  tex`第二个椭圆的离心率为 $\sqrt3/2$，所以 $e_1=1/2$。|由 $e_1^2=1-1/a^2=1/4$ 得 $a=2/\sqrt3$。`,2/Math.sqrt(3),'椭圆方程分母是半轴长的平方。');
task('h23-6','圆外一点引两条切线','圆锥曲线',
  experiment('geo','circle',{a:Math.sqrt(5),h:2,k:0,m:.3,c:-2,pivot:[0,-2],tool:'line',view:view(1,0,1.2)}),
  tex`过 $P(0,-2)$ 向圆 $x^2+y^2-4x-1=0$ 作两条切线，设夹角为 $\alpha$，求 $\sin\alpha$。`,
  '拖动橙色控制点，让两个交点合并。浅绿色辅助线表示两条相切的极限位置。',
  '连接圆心与切点、圆心与 P。切线长和半径构成直角三角形。',
  tex`配方得圆心 O 为 $(2,0)$，半径 $\sqrt5$，$OP=2\sqrt2$。|设切点为 T，则 $PT=\sqrt{8-5}=\sqrt3$。|由半角的正弦和余弦，$\sin\alpha=2\sqrt5\sqrt3/8=\sqrt{15}/4$。`,Math.sqrt(15)/4,'两条切线形成的角互为补角，正弦值相同。');
task('h23-15','端点也算零点吗','三角函数',
  curves(['cos(bx)-1'],{b:2.3},{analysis:'root',ranges:{b:[.5,4,.05]},window:[0,TAU],view:view(PI,-.8,1.4)}),
  tex`$\cos(\omega x)-1$ 在 $[0,2\pi]$ 恰有 3 个零点，且 $\omega>0$，求其范围。`,
  '图中 b 代表 ω。试试 b 恰好等于 2 或 3，观察右端点是否成为新的零点。',
  '把 x = 0 单独数进去，另两个零点分别对应一周和两周。',
  tex`零点满足 $\omega x=2k\pi$，即 $x=2k\pi/\omega$。|闭区间内要有 $k=0,1,2$，不能有 $k=3$。|等价于 $4\pi/\omega\le2\pi<6\pi/\omega$，解得 $2\le\omega<3$。`,1,'左端点必为零点。漏掉它会把整个答案错移一个单位。',['1 ≤ ω < 2','2 ≤ ω < 3','2 < ω ≤ 3','3 ≤ ω < 4']);
task('h23-19（1）','带参数的指数函数','函数与导数',
  curves(['a(exp(x)+a)-x','a exp(x)-1'],{a:.65},{ranges:{a:[-1.5,2,.01]},analysis:'none'}),
  tex`讨论 $f(x)=a(e^x+a)-x$ 在实数轴上的单调性。`,
  '蓝线是原函数，橙线是导数。让 a 穿过 0，观察导数是否还有零点。',
  '先判断 a 的符号。只有正数才可以直接取自然对数。',
  tex`求导得 $f'(x)=ae^x-1$。|若 $a\le0$，导数恒负，函数在整个实数轴递减。|若 $a>0$，导数在 $x=-\ln a$ 处变号。该点左侧递减，右侧递增。`,1,'对参数取对数之前必须先处理非正的情况。',['始终递增','a ≤ 0 时递减，a > 0 时先减后增','a < 0 时先增后减','始终递减']);
task('h23-19（2）','用两次最小值证明不等式','函数与导数',
  curves(['a(exp(x)+a)-x','2ln(a)+1.5'],{a:.72},{ranges:{a:[.1,2,.01]},analysis:'peak',view:view(0,1.1,1.8)}),
  tex`当 $a>0$ 时，证明 $a(e^x+a)-x>2\ln a+3/2$ 对所有实数 x 成立。`,
  '水平线是待证明的下界。调节 a，观察蓝线最低点与橙线的间隙。',
  '先对 x 找最小值，消去 x。接着把余下的差看成 a 的函数。',
  tex`由导数可得函数在 $x=-\ln a$ 取最小值 $1+a^2+\ln a$。|减去右边，剩下 $q(a)=a^2-\ln a-1/2$。|由 $q'(a)=2a-1/a$ 得最小值在 $a=1/\sqrt2$ 处，为 $(\ln2)/2>0$。|最小差仍然为正，所以原不等式严格成立。`,Math.log(2)/2,'图上看到不相交只是一条线索。证明需要对所有正参数给出统一下界。');


task('g25-11','右极限与等价无穷小','极限',
  experiment('calc','limit',{raw:'(x^x-1)/(ln(x)ln(1-x))',x0:0,h:.1,view:view(.45,-.68,3.4),rightOnly:true}),
  tex`计算 $\displaystyle\lim_{x\to0^+}\frac{x^x-1}{\ln x\cdot\ln(1-x)}$。`,
  '缩小 h，只看 0 右边的采样值。原点左侧没有实数对数。',
  '将 x 的 x 次方改写成以 e 为底的指数，确定指数是否趋于零。',
  tex`当 $x\to0^+$ 时，$x\ln x\to0$。|因此 $x^x-1=e^{x\ln x}-1\sim x\ln x$，而 $\ln(1-x)\sim-x$。|约去相同因子，得到极限 $-1$。`,-1,'右极限只需从正数方向逼近，不能把 ln(1−x) 的负号漏掉。');
task('g25-12','跳跃点的傅里叶级数','傅里叶级数',
  experiment('signal','series',{raw:'if(abs(t)<0.5,0,sign(t)t^2)',N:9,period:2}),
  tex`在 $[0,1/2)$ 上 f 为 0，$[1/2,1]$ 上为 $x^2$。其傅里叶正弦级数的和记为 S，求 $S(-7/2)$。`,
  '蓝线已经作了奇延拓。提高谐波数，盯住 x = 0.5 的跳跃点，看合成值靠近哪里。',
  '正弦级数对应周期为 2 的奇延拓。先将给定位置移回一个周期。',
  tex`由周期性，$S(-7/2)=S(1/2)$。|在 $1/2$ 处，延拓函数左极限是 0，右极限为 $1/4$。|按狄利克雷收敛定理，和函数取左右极限的平均值，即 $1/8$。`,1/8,'跳跃点处原函数给定的函数值与级数收敛值可能不同。');
task('g25-13','梯度在指定方向上的投影','向量',
  experiment('kit','vector',{va:'1 2 3',vb:'2 2 -1'}),
  tex`对 $u=xy^2z^3$，在 $(1,1,1)$ 沿向量 $(2,2,-1)$ 的方向导数是多少？`,
  '向量 a 是该点的梯度，b 是方向。把 b 的三个分量同时乘以 2，比较夹角和点积。',
  '方向导数是梯度与单位方向向量的点积。',
  tex`分别求偏导并代入，梯度为 $(1,2,3)$。|方向向量长 3，故单位向量为 $(2,2,-1)/3$。|计算 $(2+4-3)/3=1$。`,1,'方向向量的长度不影响方向导数，需要先归一化。');
task('g25-14','沿抛物线的有向积分','定积分',
  areaCase('1-5x^2+cos(x)-2x cos(1-x^2)',1,-1,{view:view(0,-.4,1.2)}),
  tex`沿 $y=1-x^2$ 从 $(1,0)$ 到 $(-1,0)$，求 $\int_L(y+\cos x)\,dx+(2x+\cos y)\,dy$。`,
  '图中横轴是参数 x，曲线是代入后的被积函数。调换积分上下限，比较积分值的符号。',
  '用 x 参数化，dy = −2x dx。注意起点的横坐标为 1。',
  tex`代入后，被积函数化为 $1-5x^2+\cos x-2x\cos(1-x^2)$。|最后一项为奇函数，在对称区间积分为 0。|其余部分取原函数 $x-5x^3/3+\sin x$，从 1 积到 −1，得 $4/3-2\sin1$。`,4/3-2*Math.sin(1),'第二类曲线积分跟路径方向有关。不能随意把积分上下限从小到大排列。');
task('g25-17','有理函数的拆分','定积分',
  areaCase('1/((x+1)(x^2-2x+2))',0,1,{view:view(.5,.27,4.1)}),
  tex`求定积分 $\displaystyle\int_0^1\frac{dx}{(x+1)(x^2-2x+2)}$。`,
  '先看函数值大致在哪个范围，用矩形估计结果，再检查解析计算的数量级。',
  '二次因子可写成 (x−1)²+1。分式拆开后会出现对数和反正切。',
  tex`把被积函数乘以 5，拆成 $1/(x+1)+(3-x)/[(x-1)^2+1]$。|第二项令 $u=x-1$，变为 $(2-u)/(u^2+1)$。|三部分积分依次为 $\ln2$、$\pi/2$、$(\ln2)/2$。|最后除以 5，得 $(3\ln2+\pi)/10$。`,(3*Math.log(2)+PI)/10,'先分解再积分。拆分后可重新通分，核对分子是否正确。');
task('g24-1','变上限积分的奇偶性','定积分',
  areaCase('exp(cos(x))',0,1.5,{view:view(0,1,1.4)}),
  tex`判断 $\int_0^x e^{\cos t}dt$ 与 $\int_0^{\sin x} e^{t^2}dt$ 的奇偶性。`,
  '把上限 b 从正数拖到它的相反数。比较两个积分的大小和符号。',
  '一个偶函数从 0 积到 x 得到奇函数。第二个积分还要考虑上限是 sin x。',
  tex`令 $H(x)=\int_0^x h(t)dt$。若 h 为偶函数，换元 $t=-u$ 可得 $H(-x)=-H(x)$。|两个被积函数都是偶函数，第一式直接满足结论。|第二式是奇函数 H 与奇函数 $\sin x$ 的复合，仍然是奇函数。`,2,'被积函数和变上限积分函数是两个不同的对象。',['一奇一偶','一偶一奇','都是奇函数','都是偶函数']);
task('g24-11','从极限反求参数','极限',
  curves(['((1+a x^2)^sin(x)-1)/x^3','6'],{a:4},{ranges:{a:[0,10,.1]},view:view(0,5,1.8)}),
  tex`已知 $\displaystyle\lim_{x\to0}\frac{(1+ax^2)^{\sin x}-1}{x^3}=6$，求 a。`,
  '调节 a，让蓝线在 0 附近趋近橙线的高度。放大时注意浮点相减的精度。',
  '把幂写成指数，先求指数相对 x³ 的极限。',
  tex`设 $u=\sin x\ln(1+ax^2)$。当 x 趋于 0 时，$u=ax^3+o(x^3)$。|因为 $e^u-1=u+o(u)$，分子为 $ax^3+o(x^3)$。|所以原极限等于 a，答案为 6。`,6,'接近零的两个数相减会损失有效数字。极小范围的波动不能代替极限证明。');
task('g24-13','余弦系数的衰减','傅里叶级数',
  experiment('signal','series',{raw:'abs(t)+1',period:TAU,N:7}),
  tex`在 $[0,\pi]$ 将 $x+1$ 展为 $a_0/2+\sum_{n\ge1}a_n\cos nx$，求 $\lim_{n\to\infty}n^2\sin a_{2n-1}$。`,
  '观察偶延拓后的三角波。逐步增加 N，比较奇数阶和偶数阶的系数。',
  '用分部积分求余弦系数，然后把序号换成 2n−1。',
  tex`当 $k\ge1$，常数部分投影为 0。对 $x\cos kx$ 分部积分得到 $a_k=2[(-1)^k-1]/(\pi k^2)$。|于是 $a_{2n-1}=-4/[\pi(2n-1)^2]$。|系数趋于 0，可用 $\sin t\sim t$，且 $n^2/(2n-1)^2\to1/4$。|所求值为 $-1/\pi$。`,-1/PI,'频谱柱高表示幅值。带符号的余弦系数可能为负。');
task('g24-17','弧形边界里的二重积分','二重积分',
  experiment('space','double',{raw:'x/sqrt(x^2+y^2)',x1:-1,x2:1,low:'sqrt(1-y^2)',high:'1',swap:true,n:16}),
  tex`区域 D 满足 $-1\le y\le1$ 且 $\sqrt{1-y^2}\le x\le1$。求 $\iint_D x/\sqrt{x^2+y^2}\,dx\,dy$。`,
  '俯视积分域。固定 y，想象从圆弧向右走到 x = 1。观察上下两部分是否对称。',
  '内层积分的分子与根号内关于 x 的导数相配。先积 x 可以直接得到一个根式。',
  tex`内层原函数为 $\sqrt{x^2+y^2}$。代入两条边界得到 $\sqrt{1+y^2}-1$。|利用偶性，将外层改写成 $2\int_0^1(\sqrt{1+y^2}-1)dy$。|根式积分用双曲换元或分部积分，结果为 $\sqrt2+\ln(1+\sqrt2)-2$。`,Math.SQRT2+Math.log(1+Math.SQRT2)-2,'注意积分域在右半圆弧外侧。直接画成半圆盘会把上下界弄反。');
task('g24-18（1）','曲面的切平面','多元微分',
  experiment('space','surface',{raw:'x^3+y^3-(x+y)^2+3',span:1.6,tangentPlane:true,scale:.98}),
  tex`曲面 $z=x^3+y^3-(x+y)^2+3$ 在 $(1,1,1)$ 处的切平面是什么？`,
  '橙色网格为切平面。旋转到正视和侧视，分别观察沿 x、y 方向的坡度。',
  '两个偏导数分别决定切平面沿两个坐标方向的变化率。',
  tex`求偏导 $f_x=3x^2-2(x+y)$，$f_y=3y^2-2(x+y)$。|代入 $(1,1)$，两者均为 −1。|所以 $z-1=-(x-1)-(y-1)$，即 $x+y+z=3$。`,0,'平面方向确定后，还需代入给定的切点确定常数。',['x + y + z = 3','x + y − z = 1','x − y + z = 1','x + y + z = 1']);
task('g23-11','等价无穷小的系数匹配','极限',
  curves(['a x+b x^2+ln(1+x)','exp(x^2)-cos(x)'],{a:-.7,b:1},{view:view(0,.32,4)}),
  tex`当 x 趋于 0，若 $ax+bx^2+\ln(1+x)$ 与 $e^{x^2}-\cos x$ 等价，求 ab。`,
  '先调 a 使两条曲线在原点有相同切线，再调 b，让弯曲程度也贴近。',
  '右边从二次项开始，所以左边的一次项要消失，两边二次项系数还要相同。',
  tex`左边展开为 $(a+1)x+(b-1/2)x^2+o(x^2)$。|右边展开为 $(3/2)x^2+o(x^2)$。|比较首个非零项可得 $a=-1,b=2$，故 $ab=-2$。`,-2,'同阶只要求比值趋于非零常数，等价还要求这个常数等于 1。');
task('g23-12','变上限积分曲线的弧长','定积分',
  areaCase('sqrt(4-x^2)',-Math.sqrt(3),Math.sqrt(3),{view:view(0,1,1.9)}),
  tex`求曲线 $y=\int_{-\sqrt3}^x\sqrt{3-t^2}\,dt$ 在整个定义域内的弧长。`,
  '图中画的是弧长公式里的被积函数。试着把阴影分成一个扇形和两块直角三角形。',
  '求弧长只需用到导数，先用微积分基本定理对变上限求导。',
  tex`定义域是 $[-\sqrt3,\sqrt3]$，导数为 $\sqrt{3-x^2}$。|弧长微元为 $\sqrt{1+(y\prime)^2}\,dx=\sqrt{4-x^2}\,dx$。|圆的半径为 2，中央扇形的圆心角为 $2\pi/3$，面积 $4\pi/3$。|两块直角三角形总面积为 $\sqrt3$，所以弧长为 $4\pi/3+\sqrt3$。`,4*PI/3+Math.sqrt(3),'弧长要积的是根号下 1 加导数的平方，不能直接积原函数。');
task('g23-19（1）','无穷区域的面积','定积分',
  areaCase('1/(x sqrt(1+x^2))',1,5,{view:view(3,.5,1.6)}),
  tex`第一象限中，$x\ge1$，$0\le y\le1/(x\sqrt{1+x^2})$。求这片无界区域的面积。`,
  '把上限 b 从 5 改成 10、100，观察面积增长是否越来越慢。图中始终是有限截断。',
  '令 u = 1/x，把无穷区间改成有限区间。',
  tex`原面积为 $\int_1^\infty dx/(x\sqrt{1+x^2})$。|换元 $u=1/x$，注意上下限对调，得 $\int_0^1du/\sqrt{1+u^2}$。|代入原函数 $\ln(u+\sqrt{1+u^2})$，面积为 $\ln(1+\sqrt2)$。`,Math.log(1+Math.SQRT2),'无界区域可能有有限面积。给出截断值后还要取极限。');
task('g23-20','椭圆环扇形与极坐标','二重积分',
  experiment('space','double',{raw:'1/(3x^2+y^2)',polar:true,x1:0,x2:PI/3,low:'1/sqrt(1-sin(q)cos(q))',high:'sqrt(2/(1-sin(q)cos(q)))',n:12}),
  tex`D 在第一象限，由 $x^2+y^2-xy=1,2$ 和 $y=0,y=\sqrt3x$ 围成。求 $\iint_D(3x^2+y^2)^{-1}\,dx\,dy$。`,
  '切换俯视，再开启小柱体。沿任一条射线，外半径和内半径的比值是否相同？',
  '先沿半径积分。两个边界形状相似，取对数后与角度有关的部分会相消。',
  tex`设 $q=1-\sin\theta\cos\theta$，则半径从 $1/\sqrt q$ 到 $\sqrt{2/q}$，角度从 0 到 $\pi/3$。|加入面积元 r 后，径向积分为 $\int dr/r=(\ln2)/2$。|角度积分令 $t=\tan\theta$，得到 $\int_0^{\sqrt3}dt/(3+t^2)=\pi/(4\sqrt3)$。|相乘得 $\pi\ln2/(8\sqrt3)$。`,PI*Math.log(2)/(8*Math.sqrt(3)),'椭圆型边界并不妨碍用极坐标。半径界必须跟随角度变化。');
task('g22-11','幂指函数的极限','极限',
  experiment('calc','limit',{raw:'((1+exp(x))/2)^cot(x)',x0:0,h:.28,view:view(0,1.6,2.4)}),
  tex`计算 $\displaystyle\lim_{x\to0}\left(\frac{1+e^x}{2}\right)^{\cot x}$。`,
  '减小取样距离，观察左右极限。注意底数靠近 1 和指数绝对值变大这两个过程。',
  '先取自然对数，把幂变成乘积，再求一次极限。',
  tex`取对数，得到 $\cot x\ln[1+(e^x-1)/2]$。|当 x 趋于 0，$\cot x\sim1/x$，对数部分等价于 $x/2$。|对数的极限为 $1/2$。回到原式得到 $\sqrt e$。`,Math.sqrt(Math.E),'取对数后算出的极限要再取指数。');
task('g22-13','拆出分母的导数','定积分',
  areaCase('(2x+3)/(x^2-x+1)',0,1,{view:view(.5,3,1.2)}),
  tex`计算 $\displaystyle\int_0^1\frac{2x+3}{x^2-x+1}\,dx$。`,
  '调整矩形分割数，先估计结果。分母在整个区间里都为正。',
  '分子可以写成 (2x−1)+4。第一项恰好是分母的导数。',
  tex`第一部分积分为 $\ln(x^2-x+1)$ 在 0 到 1 的差，等于 0。|分母配方为 $(x-1/2)^2+3/4$。|余下积分为 $(8/\sqrt3)[\arctan((2x-1)/\sqrt3)]_0^1=8\pi/(3\sqrt3)$。`,8*PI/(3*Math.sqrt(3)),'配方后别丢掉反正切公式中的尺度系数。');
task('g22-15','玫瑰线的一瓣','二重积分',
  experiment('space','double',{raw:'1',polar:true,x1:0,x2:PI/3,low:'0',high:'sin(3q)',n:12,yaw:0,pitch:PI/2,scale:1.25}),
  tex`极坐标曲线 $r=\sin3\theta$ 在 $0\le\theta\le\pi/3$ 围成的区域面积是多少？`,
  '俯视看到的是一片花瓣。被积函数取 1，所以柱体的体积正好等于底面积。',
  '把每个小扇形的面积写为半径平方乘角度微元的一半。',
  tex`在题设范围内半径非负，不会重复扫过同一部分。|面积为 $\frac12\int_0^{\pi/3}\sin^2(3\theta)\,d\theta$。|用降幂公式，余弦项积分为 0，结果为 $\pi/12$。`,PI/12,'角度只跑过一瓣，不应再乘以整条玫瑰线的瓣数。');
task('g22-16','还原矩阵与逆矩阵的迹','线性代数',
  experiment('kit','matrix',{ma:'-2 1 -1\n1 -1 0\n-1 0 0',mb:'1 0 0\n0 1 0\n0 0 1'}),
  tex`A 的第 2、3 行交换后，再用第 1 列减第 2 列替换第 1 列，得到 $B=\begin{pmatrix}-2&1&-1\\1&-1&0\\-1&0&0\end{pmatrix}$。求 $\mathrm{tr}(A^{-1})$。`,
  '计算区 A 框目前放的是题中结果矩阵 B。先撤销列变换，再交换两行，观察所得逆矩阵的对角线。',
  '按相反顺序撤销操作。最后把逆矩阵三个对角元相加。',
  tex`第 1 列加回第 2 列，再交换第 2、3 行，得到 $A=\begin{pmatrix}-1&1&-1\\-1&0&0\\0&-1&0\end{pmatrix}$。|从 $Ax=y$ 读出 $x_1=-y_2,x_2=-y_3$，再代回第一行。|得到 $x_3=-y_1+y_2-y_3$，所以逆矩阵对角元依次为 0、0、−1。|迹为 $-1$。`,-1,'两步初等变换需要各自取逆，不能直接求题给矩阵的逆。');


let progress={},examFilter={level:'h',topic:'全部',paper:'',review:false},practiceBackup=null;
try{progress=JSON.parse(localStorage.getItem('mathscape.practice.v1')||'{}')||{}}catch{}
function progressSave(){try{localStorage.setItem('mathscape.practice.v1',JSON.stringify(progress))}catch{}}
function currentQuestion(){return questions.find(q=>q.id===S.exam)}
function rich(s){return s.split('$').map((p,i)=>i%2?K(p):esc(p)).join('')}
const soloMeta=q=>english?papers[q.paper][0]+' · Q'+q.num.replace('（','(').replace('）',')'):papers[q.paper][0]+' · 第 '+q.num.replace(/（.*$/,'')+' 题'+(q.num.match(/（.*$/)?.[0]||'');
function loadExam(id){
  const q=questions.find(q=>q.id===id);if(!q)return;
  if(!S.exam)practiceBackup={s:structuredClone(S),undos,redos};
  stopMotion();closeMenu();if(modal.open)modal.close();
  if(examFilter.level!==q.level)resetSearch(q.level)
  examFilter.level=q.level;
  if(location.hash.startsWith('#exam/'))setStudyHash(examHash(q));
  S=structuredClone(q.setup);S.exam=q.id;undos=[];redos=[];
  document.body.classList.remove('folded','tall');render(true)
}
function exitExam(){
  if(!S.exam)return;
  stopMotion();closeMenu();if(modal.open)modal.close();
  if(practiceBackup){S=practiceBackup.s;undos=practiceBackup.undos;redos=practiceBackup.redos}
  else{S=fromExample('plot');undos=[];redos=[]}
  practiceBackup=null;if(location.hash.startsWith('#exam/'))setStudyHash('');render(true)
}
function promptBox(q){
  if(walkOpen())return walkPrompt(q);
  let marked=progress[q.id]?.flag;
  return `<article class="taskbox"><div class="between"><button class="source-button" data-act="exams" title="选择其他真题">${I('notebook-pen',16)} ${qaMeta(q)}</button>${ib('flag',marked?'bookmark-check':'bookmark',marked?'移出待复习':'加入待复习',marked?'blue':'',17)}</div>
  <h2>${q.title}</h2>${legacyParts(q)}${walkMainCTA(q)}${gbCaseButton(q)}
  ${answerOpen()?solutionBox(q)+figureButtons(q):''}
  <div class="prompt">${rich(q.prompt)}</div>
  ${guideLinks(q)}${questionOptions(q)}
  ${answerOpen()?button('leaveFigure','arrow-left',L('回到我的探索','Back to my graph'),'light full'):button('figure','scan-eye',L('看答案图','Show the answer graph'),'light full')}
  ${answerOpen()?'':examExplore(q)}<div class="taskbuttons">${button('reason','route',L('自测','Quiz'),'light')+button('hint','lightbulb','提示','outline')+button('answer','pencil-line','作答','primary')+button('solution','list-checks','解析','outline')}</div>
  <div class="between"><a class="source" href="${papers[q.paper][1]}" target="_blank" rel="noopener noreferrer">核对原题 ${I('external-link',13)}</a>${row((location.protocol==='https:'?ib('copyExam','link','复制题目链接','',15):'')+button('reload','rotate-ccw',L('还原本题','Reset question'),'tiny')+button('nextExam','layers','下一题','tiny'))}</div>
  </article>`
}
function solveDialog(q){
  if(q.manual)return showSelf(q);
  let options=q.options,multi=Array.isArray(q.answer);
  let body=options?questionOptions(q,true)+(multi?'<p class="small">多选题，选齐所有正确的判断后再核对。</p>'+button('grade','check','核对所选项','primary full'):''):
  '<div class="row"><input id="attempt" placeholder="可填 1/2、sqrt(3)、π 等" aria-label="填写答案" autocomplete="off">'+button('grade','','核对','primary')+'</div>';
  showDialog('试着作答',`<div class="stack"><span class="small">${qaMeta(q)}</span><div class="prompt">${rich(q.prompt)}</div>${q.id==='h23-19（2）'?'<div class="result">自检小问　左侧与右侧之差的全局最小值是多少？完整证明见解析。</div>':''}${body}<div id="feedback" role="status"></div><p class="small">${q.paperChoice?'选项按原卷顺序排列。':q.options?'这里用选项检查理解，原题的完整答案和推导可直接查看。':'按数值核对，近似值请保留至少 4 位小数。推理步骤请对照解析复核。'}</p></div><div class="dialog-foot">${button('close','','再看图','outline')+button('figure','scan-eye','看答案图','primary')+button('solution','list-checks','查看推导','light')}</div>`);
  if(!options){$('attempt').focus();$('attempt').onkeydown=e=>{if(e.key==='Enter')grade()}}
}
actions.selectAnswer=(i,b,el)=>{
  const selected=el.getAttribute('aria-pressed')!=='true';
  el.setAttribute('aria-pressed',String(selected));el.classList.toggle('active',selected);
  el.firstElementChild.innerHTML=selected?I('check',14):'ABCD'[+i];
  $('feedback').textContent='';delete $('feedback').dataset.selected
};
function grade(index,replay=false){
  $('feedback').dataset.selected=index===undefined?'':JSON.stringify(index);
  let q=currentQuestion(),guess;
  const multi=Array.isArray(q.answer);
  try{
    if(multi){
      guess=Array.isArray(index)?index:$$('.multi button',modal).flatMap((b,i)=>b.getAttribute('aria-pressed')==='true'?[i]:[]);
      if(!guess.length){$('feedback').textContent='请先选择至少一项。';return}
    }else guess=q.options?+index:parseValue($('attempt').value)
  }catch{$('feedback').textContent='暂时读不出答案，请检查括号和运算符。';return}
  let ok=multi?guess.length===q.answer.length&&q.answer.every(k=>guess.includes(k)):abs(guess-q.answer)<.0001*Math.max(1,abs(q.answer));
  let rec=progress[q.id]??={};
  if(!replay){rec.correct=ok;rec.attempts=(rec.attempts||0)+1;if(!ok)rec.flag=true}
  if(q.options&&!multi)$$('.choices button').forEach((el,i)=>el.classList.toggle('active',+index===i));
  $('feedback').innerHTML=result(ok?'答对了。想一想，哪一步把图上的现象变成了可以验证的条件？':L('再试一次。'+rich(q.hint)+' 这道题已加入待复习。','Try again. '+rich(q.hint)+' Added to your review list.'),!ok)+solutionBox(q);
  progressSave();syncFlag()
}
function syncFlag(){
  let btn=document.querySelector('[data-act=flag]');if(!btn)return;
  let marked=progress[S.exam]?.flag;
  btn.outerHTML=ib('flag',marked?'bookmark-check':'bookmark',marked?'移出待复习':'加入待复习',marked?'blue':'',17)
}
function showSolution(){
  const q=currentQuestion();if(q.frames)return showWalkSteps(q);
  showDialog('从图像到推导',`<div class="stack"><span class="small">${qaMeta(q)}</span><h2>${q.title}</h2><div class="prompt">${rich(q.prompt)}</div>${questionOptions(q,false)}${solutionBox(q)}${button('figure','scan-eye','看答案图','primary full')}${result(q.hint)}
  <div class="steps derivation">${q.steps.map(s=>'<p><span>'+rich(s)+'</span></p>').join('')}</div>
  <div class="result warning"><b>容易失分的地方</b><p>${q.trap}</p></div><a class="source" href="${papers[q.paper][1]}" target="_blank" rel="noopener noreferrer">核对原题 ${I('external-link',13)}</a></div><div class="dialog-foot">${button('close','','回到图像','outline')+button('answer','pencil-line','作答','light')+button('nextExam','','下一题','primary')}</div>`);
}
function shadeWindow(){
  if(S.band){g.fillStyle='#0ca18b15';g.fillRect(0,G.y(S.band),W,2*S.band*G.u);for(let k of [1,-1])straight(0,k*S.band,'#1794799e',1.3,[5,5])}
  if(!S.window)return;
  let [a,b]=S.window;
  g.fillStyle='#2966ed0b';g.fillRect(G.x(a),0,(b-a)*G.u,H);
  for(const x of S.window)straight(Infinity,x,'#4775e79c',1.2,[6,4])
}
function geoOverlay(o){
  if(S.exam==='h23-5'){
    g.beginPath();g.ellipse(G.cx,G.cy,2*G.u,G.u,0,0,TAU);g.strokeStyle=colors[2];g.setLineDash([6,5]);g.lineWidth=2;g.stroke();g.setLineDash([])
  }
  if(S.exam==='h24-12'&&o.xy.length){
    const f=o.fs[0],a=o.xy[0];if(S.focusTriangle)poly([f,o.fs[1],[a.x,a.y],f].map(([x,y])=>[G.x(x),G.y(y)]),colors[2],1.5,'#10a38119');segment(...f,a.x,a.y,colors[2],2,[6,4]);
  }
  if(S.exam==='h23-6'){
    for(const m of [-4+Math.sqrt(15),-4-Math.sqrt(15)]){
      straight(m,-2,colors[2],1.8,[7,5]);
      let x=(2+2*m)/(1+m*m),y=m*x-2;segment(2,0,x,y,'#119b78',1.4,[4,5]);graphDot(x,y,colors[2])
    }
    graphDot(0,-2,colors[3],'P','sw',true)
  }
  if(S.triangle){
    let B=o.xy.find(p=>Math.hypot(p.x-3,p.y-1.5)>1e-6);
    let ps=[[0,3],[3,1.5],B?[B.x,B.y]:[3,1.5],[0,3]];
    poly(ps.map(([x,y])=>[G.x(x),G.y(y)]),'#14a18d',1.8,'#12bb8b21');
    if(S.altitude&&B){
      const {x,y}=B,t=(x+2*y-6)/5,xh=x-t,yh=y-2*t,d=Math.hypot(xh-x,yh-y);
      const green='#0c997b';
      for(const k of [-3,9])straight(-.5,k,'#9660da',2.4,[9,6]);
      straight(-.5,3,'#079275a9',1.9,[3,5]);
      straight(-.5,y+x/2,green,1.8,[5,5]);
      segment(x,y,xh,yh,'#077764',2.3,[5,3]);
      if(d*G.u>24){
        const s=10/(G.u*Math.sqrt(5)),r=Math.sign(t)*s;
        poly([[xh+2*s,yh-s],[xh+2*s+r,yh-s+2*r],[xh+r,yh+2*r]].map(([a,b])=>[G.x(a),G.y(b)]),'#077764',1.6);
        graphDot(xh,yh,green,'H','e',true);
        if(prefs.labels)chip(G.x((x+xh)/2),G.y((y+yh)/2),'高 ≈ '+pretty(d,3),'#05705d','w',true)
      }
    }
    graphDot(0,3,colors[2],'A (0, 3)','nw',true);
    graphDot(3,1.5,colors[3],'P (3, 1.5)','se',true);
    if(B)graphDot(B.x,B.y,'#1e364f','B '+coordText(B.x,B.y),'sw');
    const area=B?1.5*abs(B.y+.5*B.x-3):0;
    chip(W/2,Math.max(55,H-86),'三角形面积 ≈ '+pretty(area,4),abs(area-9)<.01?'#088666':colors[0],'n',true)
  }
}
Object.assign(actions,{
  exams:()=>showBank(),filter(k){examFilter.level=k;examFilter.topic='全部';examFilter.paper='';showBank()},
  review(){examFilter.review=!examFilter.review;showBank()},exam:loadExam,exitExam,
  hint(){const q=currentQuestion();showDialog('只看一步提示',result(rich(q.hint))+'<div class="dialog-foot">'+button('close','','回到图像','primary')+button('solution','list-checks','完整解析','outline')+'</div>')},
  answer:()=>solveDialog(currentQuestion()),grade,solution:showSolution,
  flag(){let rec=progress[S.exam]??={};rec.flag=!rec.flag;progressSave();syncFlag();toast(rec.flag?'已加入待复习':'已移出待复习')},
  nextExam(){
    const q=currentQuestion(),arr=filteredExams();
    if(arr.length<2){showBank();return}
    loadExam(arr[(arr.indexOf(canon(q))+1)%arr.length].id)
  }
});


// Each comparison starts from the published problem's setup, never from a previous comparison.
const comparisons={
 'h24-7':[
  ['看振幅范围',{band:1},'蓝线的高度只在 −1 与 1 之间，带外的橙线不可能与它相交。'],
  ['核对交点',{hideFeatures:false},'只统计原区间内的孤立交点。分别观察橙线上升和下降穿过蓝线的次数。']],
 'h25-19（1）':[
  ['左侧切线',{'probeAt':.28},'此处斜率为正，增大 x 会使函数值上升。'],
  ['右侧切线',{'probeAt':.69},'切线已经向右下方倾斜。找出导数变号的位置，还要与端点比较。']],
 'h25-19（3）':[
  ['无相移',{'p.a':0,analysis:'peak'},'观察各个波峰的高度，尝试降低 b。'],
  ['相移 π',{'p.a':PI,analysis:'peak'},'一个波峰移到了原点正上方。这个相位需要的上界更高。']],
 'h24-3':[
  ['放大接触点',{view:view(2,.14,5)},'最低点恰好落在横轴上。零点两侧的函数值都为正。'],
  ['画切线',{probeAt:2},'接触点的切线与横轴重合。']],
 'h24-6':[
  ['两段衔接',{'p.a':-1},'两段在 x = 0 处正好接上，检查等号能否保留。'],
  ['出现下跳',{'p.a':-1.4},'左极限大于右段起点。即使两段各自递增，整体也不能递增。'],
  ['检查左段',{'p.a':.6},'顶点在负半轴，顶点右边的左段会下降。']],
 'h24-12':[
  ['看焦点三角形',{focus:true,focusTriangle:true},'竖直弦被横轴平分。以两焦点间的线段为底，是一个直角三角形。'],
  ['看渐近线',{focus:true,view:view(0,0,.4)},'双曲线远离原点的部分逐渐靠近渐近线。']],
 'h24-13':[
  ['上移',{'p.a':.95,analysis:'cross'},'把橙线与绿色直线单独比较，找它们的两个交点。'],
  ['下移',{'p.a':.45,analysis:'cross'},'橙线已与绿色直线分离。两次试验之间存在一个相切的临界位置。'],
  ['看临界位置',{'p.a':Math.log(2),analysis:'cross'},'切点在绿色直线与 x 轴的交点。试着用导数证明。']],
 'h24-16（1）':[
  ['缩短长轴',{a:3.1},'交点还没有到达 P。固定短轴后，右侧交点的横坐标随 a 改变。'],
  ['加长长轴',{a:4.2},'交点已经越过 P，试着在两种状态之间定位。']],
 'h24-16（2）':[
  ['第一种位置',{m:.5,c:0,altitude:true,focus:false},'看 B 的坐标，再计算对应直线的斜率和截距。'],
  ['另一种位置',{m:1.5,c:-3,altitude:true,focus:false},'B 移到了 y 轴，面积保持为 9。两个 B 的连线与 AP 平行。']],
 'h23-2':[
  ['向右平移',{re:1.5,im:-.5},'结果没有改变，说明实部已相消。'],
  ['关于实轴反射',{re:0,im:.5},'输入点反射后，输出变为原来的相反数。']],
 'h23-4':[
  ['顶点在区间内',{'p.a':1},'函数在顶点两边的单调性不同。'],
  ['顶点到达端点',{'p.a':2},'观察整个开区间，判断临界值能否取到。']],
 'h23-5':[
  ['接近圆',{a:1.05},'两个焦点接近中心，离心率很小。'],
  ['与参考椭圆重合',{a:2},'两椭圆的离心率相同，继续缩短蓝色椭圆的长轴。']],
 'h23-6':[
  ['第一条切线',{m:-4+Math.sqrt(15)},'从圆心连接到切点，半径垂直于切线。'],
  ['第二条切线',{m:-4-Math.sqrt(15)},'两条切线关于 OP 对称。试着在直角三角形里求半角。']],
 'h23-15':[
  ['ω = 2',{'p.b':2},'右端点恰好出现一个零点。闭区间要把它算进去。'],
  ['ω = 2.9',{'p.b':2.9},'最右边那个新的零点仍在区间以外。'],
  ['ω = 3',{'p.b':3},'右端点又出现一个零点。比较前两种情形。']],
 'h23-19（1）':[
  ['负参数',{'p.a':-.5},'橙线始终低于横轴，导数恒负。'],
  ['零参数',{'p.a':0},'指数项消失，蓝线变成一条直线。'],
  ['正参数',{'p.a':1.5},'导数有唯一零点，蓝线在此改变单调性。']],
 'h23-19（2）':[
  ['较小的 a',{'p.a':.25},'先找最低点，再比较该点与水平线的高度差。'],
  ['间距最小',{'p.a':1/Math.sqrt(2)},'即使在这个参数值，两者仍留有间隙。试着求出最小间隙。']],
 'g25-11':[
  ['h = 0.01',{h:.01},'观察右侧函数值与整数 −1 的距离。'],
  ['h = 0.0001',{h:.0001},'右侧继续逼近。考场上可以把幂写成指数后再作等价替换。']],
 'g25-12':[
  ['3 阶',{N:3},'橙线起伏明显。观察间断点处的值。'],
  ['15 阶',{N:15},'间断点附近的摆动更集中，位置没有变化。'],
  ['39 阶',{N:39},'查看左侧的部分和与左右极限均值的差。']],
 'g25-13':[
  ['方向加倍',{vb:'4 4 -2'},'点积和长度同时加倍，夹角不变。'],
  ['单位方向',{vb:'2/3 2/3 -1/3'},'现在长度为 1，点积就等于方向导数。']],
 'g25-14':[
  ['原方向',{lo:1,hi:-1},'参数 x 大小从 1 变到 −1。'],
  ['反方向',{lo:-1,hi:1},'反向积分的结果变号，几何面积不变。']],
 'g25-17':[
  ['粗分割',{n:4},'用四个中点矩形估算。'],
  ['细分割',{n:60},'核对数值积分与部分分式分解结果。']],
 'g24-1':[
  ['上限取负',{hi:-1.5},'换向后面积大小相同，带符号的积分值变号。'],
  ['第二个积分',{raw:'exp(x^2)',hi:Math.sin(1.5)},'取 x = 1.5，上限是 sin(1.5)。再将上限改成其相反数。']],
 'g24-11':[
  ['减小 a',{'p.a':2},'蓝线在 0 附近的高度也随之降低。'],
  ['增大 a',{'p.a':8},'蓝线在 0 附近高于目标值。把 a 调到两个状态之间。']],
 'g24-13':[
  ['偶次谐波',{N:6},'看第 6 阶的带符号余弦系数。'],
  ['奇次谐波',{N:7},'偶数阶趋近零，奇数阶系数为负。注意幅值柱本身没有符号。']],
 'g24-17':[
  ['俯视积分域',{yaw:0,pitch:PI/2,scan:true,cut:90},'拖动或播放切片。固定 y，橙线从右半圆弧走到竖直线。上下两片关于 x 轴对称。'],
  ['分割小柱体',{blocks:true,n:12},'每一排小柱在固定 y 下沿 x 排列。']],
 'g24-18（1）':[
  ['沿 x 看斜率',{yaw:0,pitch:0},'看橙色网格沿 x 的变化，判断对应偏导数的符号。'],
  ['沿 y 看斜率',{yaw:-PI/2,pitch:0},'比较另一个方向的变化率，平面由两条不平行的切线确定。']],
 'g23-11':[
  ['匹配一次项',{'p.a':-1,'p.b':1},'两条曲线在原点有相同切线。曲率仍不同。'],
  ['继续匹配二次项',{'p.a':-1,'p.b':2,view:view(0,.04,13)},'放大后两条曲线更接近。用展开式比较二次项。']],
 'g23-12':[
  ['看扇形',{rect:false,sector:true},'半径连接两端点。扇形以外还有两个对称的小三角形。'],
  ['数值核对',{n:36},'用矩形和复核几何分割后的面积。']],
 'g23-19（1）':[
  ['上限 10',{hi:10,view:view(5,0,1)},'注意左边靠近 1 的区域贡献最大。'],
  ['上限 100',{hi:100,n:100,rect:false},'只放大积分上限。比较两个值，再考虑如何换元取极限。']],
 'g23-20':[
  ['俯视边界',{yaw:0,pitch:PI/2,scale:1.24,scan:true,cut:38},'两条边界曲线沿射线的半径之比固定，因此先积 r。'],
  ['看扇形柱',{blocks:true,n:9,scale:1.35},'同样的角度对应不同弧长。别漏掉面积元中的 r。']],
 'g22-11':[
  ['近看',{h:.1},'从左边和右边分别取样。'],
  ['更近',{h:.0001},'两侧函数值向同一个正数靠拢。']],
 'g22-13':[
  ['看第一部分',{raw:'(2x-1)/(x^2-x+1)',view:view(.5,0,2.3)},'它关于 (0.5, 0) 中心对称，所以带符号积分为零。'],
  ['看剩余部分',{raw:'4/(x^2-x+1)',view:view(.5,2.6,1.3)},'这部分关于 x = 0.5 对称，适合配方后求积。']],
 'g22-15':[
  ['看整片花瓣',{yaw:0,pitch:PI/2,scan:true,cut:50},'半径在两个端点都为 0，中间达到 1。'],
  ['看极坐标柱',{blocks:true,n:9,pitch:.58,yaw:.58},'柱高恒为 1。所有小柱体积之和近似花瓣面积。']],
 'g22-16':[
  ['先还原列',{ma:'-1 1 -1\n0 -1 0\n-1 0 0'},'将第 2 列加回第 1 列，撤销最后一步操作。'],
  ['再还原行',{ma:'-1 1 -1\n-1 0 0\n0 -1 0'},'交换第 2 行与第 3 行。核对逆矩阵的三个对角元。']]
};
function compareButtons(q){
  const items=comparisons[q.id]||[];
  return '<div class="trial">'+items.map(([name],i)=>button('trial:'+i,'',name,S.trial===i?'active':'')).join('')+'</div>'+
    (S.trial!==undefined&&items[S.trial]?'<div class="small study-note">'+items[S.trial][2]+'</div>':'')
}
actions.trial=i=>{
  const q=currentQuestion(),cfg=comparisons[q.id][+i];if(!cfg)return;
  stopMotion();saveUndo();S=structuredClone(q.setup);S.exam=q.id;S.trial=+i;
  for(let [key,val] of Object.entries(cfg[1]))set(key,structuredClone(val));
  if(S.probeAt!==undefined)S.lines.push({kind:'tangent',i:0,x:S.probeAt,color:colors[2]});
  render()
};


function examHash(q){return '#exam/'+q.id.replace('（','-').replace('）','')}
function setStudyHash(hash){
  try{const url=new URL(location.href);url.hash=hash;history.replaceState(history.state,'',url.href)}catch{}
}
function applyRoute(){
  let hash=location.hash;
  const locale=hash.match(/^#(en|zh)\//);
  if(locale){
    if((locale[1]==='en')!==english)switchLanguage();
    hash=hash.replace(/^#(en|zh)\//,'#');setStudyHash(hash)
  }
  const card=hash.match(/^#card\/(\d+)$/);
  if(card&&formulaCards[+card[1]-1]){setStudyHash('');openFormulaCard(+card[1]-1);return}
  if(hash==='#atlas'){setStudyHash('');paperIndex();return}
  const lesson=['#lhopital','#lhopital-loop','#lhopital-custom'].indexOf(hash);
  if(lesson!==-1){setStudyHash('');openModule('calc',lhStart+lesson);return}
  if(hash==='#checkmark'){setStudyHash('');openModule('plot',checkmarkIndex);return}
  if(hash==='#exams'){setStudyHash('');showBank();return}
  const q=questions.find(v=>examHash(v)===hash);
  if(q){
    examFilter={level:q.level,topic:'全部',paper:'',review:false};
    if(!focusedQuestion(canon(q)))examFilter.full=true;
    if(S.exam!==q.id)loadExam(q.id);
    else if(modal.open)modal.close();
    return
  }
  let m=hash.match(/^#example\/([a-z]+)\/(\d+)$/);
  if(m&&Object.hasOwn(examples,m[1])&&examples[m[1]][+m[2]]){setStudyHash('');openModule(m[1],+m[2])}
}
actions.copyExam=async()=>{
  const q=currentQuestion(),url=new URL(location.href);
  url.search='';url.hash=examHash(q);
  try{await navigator.clipboard.writeText(url.href);toast('已复制本题链接，访问权限保持不变')}
  catch{showDialog('本题链接','<textarea readonly>'+esc(url.href)+'</textarea>')}
};
window.addEventListener('hashchange',applyRoute);
