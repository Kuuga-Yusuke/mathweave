'use strict';
const modules={
  plot:['函数绘图','chart-spline','基础','用图像读懂函数，探索参数和交点'],
  geo:['解析几何','compass','高中','直线与圆锥曲线的位置关系'],
  calc:['微积分','integral','高中 · 大学','从切线与极限到定积分、牛莱定理'],
  space:['三维空间','box','大学','探索曲面、二重积分与两类曲线积分'],
  complex:['复变函数','orbit','大学','用颜色读出模与辐角'],
  signal:['工程变换','audio-lines','工程','在时域与频域之间建立联系'],
  kit:['工具箱','blocks','实用','计算、方程、矩阵、向量与统计']
};
const colors=['#2864f6','#ff723c','#10a381','#9956ea','#e3447d','#c68a13','#0095bd','#5c66ae'];
const params='abcdhkmnpqrsuvw';
const variations={
  plot:{plot:'函数绘图'},
  geo:{ellipse:'椭圆',hyperbola:'双曲线',parabola:'抛物线',circle:'圆'},
  calc:{diff:'导数',area:'定积分',limit:'极限',taylor:'泰勒展开'},
  space:{surface:'曲面',double:'二重积分',solid:'空间几何',param:'参数曲面'},
  complex:{domain:'复变函数'},
  signal:{fourier:'傅里叶变换',series:'傅里叶级数',laplace:'拉普拉斯变换'},
  kit:{compute:'科学计算',equation:'解方程',matrix:'矩阵',vector:'向量',stats:'数据统计',coord:'坐标转换'}
};
const examples={};
function example(mod,type,name,hint,steps,data){
  (examples[mod]??=[]).push({mod,type,name,hint,steps:steps.replace(/\|([abt])\|/g,'∣$1∣').split('|'),data})
}
function fx(name,expr,p,hint,steps,extend={}){
  // Only built-in examples start with the comparison curves folded away.
  // Exercises, imported files and expressions added by hand own their visibility.
  example('plot','plot',name,hint,steps,{curves:expr.map((raw,i)=>({raw,color:colors[i],hidden:i>0})),p,...extend})
}
fx('正弦曲线与直线',['a sin(bx)','0.5x+0.5'],{a:2,b:1},'增大频率 b，交点会变多吗？','播放参数 b，看波峰如何靠拢。一个完整周期的长度是 2π / |b|。|把 b 调到 2。直线没有变化，同一段区间里能容纳更多波峰。|再调小振幅 a。只有直线落在 −|a| 到 |a| 之间的部分才可能产生交点。试试让交点只剩一个。');
fx('一次函数的斜率',['kx+b','x'],{k:-1,b:2},'改变截距，直线会转动吗？','固定 k，改变 b。直线经过 y 轴上 (0, b) 这一点。|设 k = 1，观察两条线何时平行，何时重合。');
fx('抛物线的平移',['a(x-h)^2+k','1'],{a:1,h:-1,k:-2},'怎样让抛物线恰好碰到水平线？','顶点是 (h, k)。先固定开口，移动 h，看顶点怎样平移。|把 k 调为 1，此时顶点在水平线上。再改变 a，观察开口方向。');
fx('三次函数与零点',['a x^3-b x','0.5x+1'],{a:0.1,b:1.5},'极大值和极小值如何影响交点个数？','在分析菜单中显示极值，观察左右两个转折点。|联立两式相当于寻找差函数的零点。调节 b，观察两个交点合并的瞬间。');
fx('指数与对数',['a^x','log(x,a)','x'],{a:2},'为什么这两条曲线关于 y = x 对称？','指数函数上 (1, a) 与对数函数上 (a, 1) 的横纵坐标互换。|换一个正底数，例如 0.5。底数不能为 1。');
fx('反比例函数',['a/x','x+b'],{a:3,b:0},'两支曲线为什么在原点附近断开？','在 x = 0 时分母为零。放大观察两支曲线怎样靠近坐标轴。|让 a 变为负数，看看两支曲线所在的象限。');
fx('含参不等式',['ln(x)','a(x-1)'],{a:1},'如何用切线说明 ln x ≤ x − 1？','取 a = 1，用切线工具点选 x = 1 附近的对数曲线。|差函数 x − 1 − ln x 的导数是 1 − 1/x，先负后正，所以最小值为 0。');
fx('分段与绝对值',['if(x<0,-x,sqrt(x))','abs(x-1)'],{},'左右两段怎样在原点相接？','点第一条表达式旁的铅笔。if 依次填写条件、满足时的值和其余情况的值。|在原点比较两侧的斜率。曲线连续也可能没有导数。');
fx('正弦的相位',['a sin(bx+c)+d','sin(x)'],{a:1.8,b:1,c:1,d:0},'调节相位 c，会向哪边平移？','先令 b = 1。c 增大时，相同的波峰向左移动。|令 b = 2。横向位移为 −c/b，纵向位移由 d 决定。');
const geoEx=(type,name,a,b,m,c,hint,steps,ext={})=>example('geo',type,name,hint,steps,{a,b,m,c,...ext});
for(const [id,label,a,b] of [['ellipse','椭圆',4,2.5],['hyperbola','双曲线',2.5,1.6],['parabola','抛物线',1,1],['circle','圆',3,3]]){
  geoEx(id,label+'与割线',a,b,id==='parabola'?.5:.45,.6,'直线移动时，交点去了哪里？','选中“调直线”，拖动两枚控制点。两点靠近时，弦的长度在变小。|把直线代入曲线方程，查看下方的判别式。最高次项为零时需要单独讨论。');
  geoEx(id,'寻找切线',a,b,1,id==='parabola'?1:id==='hyperbola'?Math.sqrt(a*a-b*b):Math.hypot(a,id==='circle'?a:b),'切线与曲线只有一个公共点吗？','使用“作切线”并在曲线上拖动，观察切线方向。|二次方程具有重根时，判别式为零。注意，降为一次方程时一个交点未必意味着相切。');
  geoEx(id,'过原点的直线',a,b,-.75,0,'沿着原点转动直线会发生什么？','固定截距为 0，播放斜率。|留意交点的对称性，再试着把直线切换为竖直线。');
}
function cal(type,name,raw,hint,steps,extra={}){example('calc',type,name,hint,steps,{raw,...extra})}
cal('diff','割线逼近切线','x^2/2','让两点越来越近，斜率会靠近多少？','拖动蓝色点 P，确定求导的位置。橙色点 Q 与 P 的横坐标差为 h。|让 h 趋近于 0，割线斜率趋近导数。对这个函数，导数正好是 x。');
cal('diff','三次函数的单调性','x^3/4-2x','导数为负时，原函数在上升还是下降？','勾选显示导函数。导函数在横轴下方时，原函数随 x 增大而减小。|寻找导数由正变负的位置，这里是局部极大值。',{x0:0,deriv:true});
cal('diff','尖点的左右斜率','abs(x)','原点处能画出唯一的切线吗？','分别把 h 调为正值、负值，观察割线。|原点处左右斜率分别为 −1 和 1，导数不存在。',{x0:0});
cal('area','半个正弦波','sin(x)','矩形越多，总面积会更接近 2 吗？','蓝色部分在 x 轴上方，按正值计入积分。|增大矩形数，用中点矩形的总面积逼近曲边面积。|把右端改成 2π，观察正负两部分相消。',{lo:0,hi:PI});
cal('area','正负面积抵消','x^3/4-x','积分为零意味着没有面积吗？','观察原点两侧。两个部分关于原点对称。|定积分带有符号，几何面积则需要对被积函数取绝对值。',{lo:-2,hi:2});
cal('area','抛物线下的面积','x^2','分别用左端和右端的高度会怎样？','在递增区间，左端矩形低估面积，右端矩形高估面积。|比较两种方法，增大分割数。真实积分是 8/3。',{lo:0,hi:2});
cal('limit','重要极限','sin(x)/x','原点处没有定义，极限也不存在吗？','让 h 缩小，从两边看函数值。|左右都靠近 1。极限关心的是附近的趋势，允许这一点没有定义。',{x0:0,h:.5});
cal('limit','跳跃间断','if(x<0,-1,1)','两边接近同一个值吗？','左边一直是 −1，右边一直是 1。|单侧极限不相等，所以双侧极限不存在。',{x0:0});
cal('limit','可去间断','(x^2-1)/(x-1)','为什么在 x = 1 附近像一条直线？','对分子因式分解，再约去 x − 1。|当 x ≠ 1 时，原式等于 x + 1，极限为 2。',{x0:1});
for(const [name,raw] of [['正弦函数','sin(x)'],['指数函数','exp(x)'],['自然对数','ln(1+x)'],['几何级数','1/(1-x)']]){
  cal('taylor',name+'的展开',raw,'增加阶数，近似在哪一带更准确？','橙色多项式在展开点附近与蓝色函数吻合。|提高阶数，比较远处的差异。高阶展开也可能只在有限的区间内收敛。',{x0:0,n:3});
}
const spatial=(type,name,raw,hint,steps,extra={})=>example('space',type,name,hint,steps,{raw,...extra});
spatial('surface','波纹曲面','3sinc(sqrt(x^2+y^2)/pi)','从上方看，等高线是什么形状？','按住图面旋转，或点“俯视”沿 z 轴观察。|开启水平截面，移动高度。相同高度上的点形成同心圆。',{span:7});
spatial('surface','马鞍面','(x^2-y^2)/5','原点是最高点还是最低点？','沿 x 轴观察，截线向上弯。沿 y 轴观察，截线向下弯。|同一点沿不同方向有不同趋势，这就是鞍点。',{span:4,yaw:.31,pitch:.72});
spatial('surface','高斯曲面','3exp(-(x^2+y^2)/3)','高度减半时，截面的半径怎样变化？','开启截面并向上拖动。|俯视观察，等高线越密，坡度越大。',{span:4});
spatial('surface','双向波浪','sin(x)cos(y)','如何找到重复单元？','俯视并比较两个方向的周期。|用 z = 0 截面找出所有过零的网格线。',{span:6});
spatial('double','矩形区域上的体积','(x^2+y^2)/4','小柱体的体积如何拼成二重积分？','底面的颜色对应函数值，侧面连接到 z = 0。|调高分割数，对比柱体中点求和与数值积分。|如果曲面穿过底面，底面下方的部分按负值计算。',{x1:-2,x2:2,low:'-2',high:'2'});
spatial('double','三角形积分域','x+y','上边界随 x 改变，内层积分怎么写？','固定一个 x，从 y = 0 沿着 y 轴走到 y = 3 − x。|再让 x 从 0 走到 3。积分域的俯视图是一个直角三角形。',{x1:0,x2:3,low:'0',high:'3-x'});
spatial('double','圆盘与极坐标','4-(x^2+y^2)','为什么极坐标里要多乘一个 r？','俯视每个小扇形，离圆心越远，同样的角度对应越长的弧。|小扇形面积近似 r dr dθ。这里积分等于 8π。',{polar:true,x1:0,x2:TAU,low:'0',high:'2'});
spatial('double','上下界之间','1+x/2','夹在两条曲线之间的区域是什么形状？','切换到俯视，观察 y = x² 和 y = 2x 之间的区域。|这两条曲线在 x = 0 和 2 相交，它们给出了外层积分范围。',{x1:0,x2:2,low:'x^2',high:'2x'});
for(const [name,r,u,v,d] of [['斜截球体',3,.5,.4,1],['球的切平面',2.5,0,0,2.5],['过球心的平面',3,-.8,.5,0]]){
  spatial('solid',name,'','平面远离球心时，截圆有什么变化？','转动球体，观察截圆所在的平面。|设球心到平面的距离为 D，根据勾股定理，截圆半径为 √(R² − D²)。|改变截距，观察相交、相切和相离。',{r,u,v,d});
}
for(const [name,X,Y,Z,v1] of [['圆环面','(3+cos(v))cos(u)','(3+cos(v))sin(u)','sin(v)',TAU],['椭球面','4sin(v)cos(u)','2sin(v)sin(u)','3cos(v)',PI],['螺旋面','v cos(2u)','v sin(2u)','u-3',3]]){
  spatial('param',name,'','两个参数怎样铺出一个曲面？','固定一个参数，另一个参数变化，得到一条曲线。|改变两个参数的上界，看看曲面怎样逐步展开。',{X,Y,Z,v1});
}
for(const [name,raw,hint] of [['平方映射','z^2','绕原点一圈，颜色会重复几次？'],['倒数映射','1/z','为什么靠近原点会越来越亮？'],['零点与极点','(z^3-1)/(z^2+1)','哪些位置接近黑色，哪些接近白色？'],['指数映射','exp(z)','沿虚轴移动，颜色多久重复一次？'],['复对数','ln(z)','负实轴两侧为何会有颜色跳变？'],['平方根主值','sqrt(z)','辐角减半后还会出现所有颜色吗？']]){
  example('complex','domain',name,hint,'点选复平面上的一点，读出输入 z 和输出 w。|颜色表示输出的辐角。从正实轴出发，逆时针转一圈就是 2π。|明暗表示模的大小。零点附近趋于黑，极点附近趋于白。对数和根号使用主值。',{raw});
}
function signalEx(type,name,raw,hint,steps,ext={}){example('signal',type,name,hint,steps,{raw,...ext})}
signalEx('fourier','两个音符的叠加','sin(2pi t)+0.5sin(6pi t)','频谱上的两座峰分别对应什么？','蓝线里叠加了每秒 1 次和 3 次的振动。点击下方频谱，在这两个位置分别选中一个频率。|观察时域的橙色参考波。信号与同频波越匹配，投影越强。|增大观测半宽 T，频率峰会变窄。这里显示有限时间内的双侧变换。');
signalEx('fourier','矩形脉冲','rect(t)','短脉冲为什么需要很多频率？','观察两边的小波瓣。宽为 1 的矩形脉冲在非零整数频率处有零点。|改成 rect(2t)，脉冲宽度减半，第一个频谱零点的位置变为原来的两倍。',{T:3,freq:.5});
signalEx('fourier','高斯脉冲','exp(-pi t^2)','高斯函数的频谱还是高斯形吗？','用 0 Hz 观察直流分量，即脉冲的积分。|和矩形脉冲比较，平滑的边缘让高频成分衰减得更快。',{freq:0});
for(const [name,raw] of [['方波','sign(sin(pi t))'],['三角波','2abs(t)-1'],['锯齿波','t']]){
  signalEx('series',name+'的合成',raw,'叠加更多正弦、余弦项，能还原波形吗？','蓝线是给定一个周期后重复的函数，橙线是有限项合成。|逐步增加谐波数，观察平滑处和转折处的区别。|有跳跃时，附近的振荡范围会变窄，最大过冲却不会消失。');
}
for(const [name,raw,bound,transform] of [['指数衰减','exp(-t)',-1,'1/(s+1)'],['持续振动','sin(2t)',0,'2/(s^2+4)'],['指数增长','exp(t)',1,'1/(s-1)'],['单位阶跃','1',0,'1/s'],['斜坡信号','t',0,'1/s^2']]){
  signalEx('laplace',name,raw,'给信号加上指数权重后，它能收敛吗？','上图从 t = 0 开始。增加 σ，用指数因子压低后面的信号。|下图固定 σ，沿虚部 ω 扫描。竖线指示当前选中的角频率。|比较有限时间的积分与收敛域内的理论值。即使有限区间得到数字，也不能断定无穷积分收敛。',{sigma:bound+1,omega:0,bound,transform,known:raw,T:6});
}
function kitEx(type,name,data,hint,steps){example('kit',type,name,hint,steps,data)}
for(const [name,raw] of [['三角恒等式','sin(pi/3)^2+cos(pi/3)^2'],['黄金分割','(1+sqrt(5))/2'],['组合数','10!/(3!7!)']])kitEx('compute',name,{raw},'怎样把课本里的式子输入计算器？','点击公式进行编辑，可以粘贴 LaTeX，也可直接输入普通数学表达式。|三角函数默认使用弧度。用 π 表示半周，或切换到角度制。');
for(const [name,A,B,C] of [['两个实根',1,-5,6],['重根',1,4,4],['共轭复根',1,2,5]])kitEx('equation',name,{A,B,C},'判别式的正负意味着什么？','二次项系数不为零时，比较 b² − 4ac 与 0 的大小。|正、零、负分别对应两个不同实根、一个二重实根、一对共轭复根。');
for(const [name,ma,mb] of [['平面旋转','0 -1\n1 0','1 2\n0 1'],['不可逆矩阵','1 2\n2 4','1 0\n0 1'],['三元线性方程','2 1 0\n1 2 1\n0 1 2','4\n8\n8']])kitEx('matrix',name,{ma,mb},'矩阵的每一行起什么作用？','每行用空格分列，按回车换行。尝试把 A 和 B 相乘。|观察行列式是否为零。可逆时可以求出 AX = B 的唯一解。');
for(const [name,va,vb] of [['垂直向量','1 0 0','0 1 0'],['平行向量','1 2 3','2 4 6'],['空间夹角','2 1 3','1 4 -1']])kitEx('vector',name,{va,vb},'如何判断两个方向是否垂直？','点积为零且两个向量都非零时，夹角是直角。|叉积垂直于两向量，模等于它们张成的平行四边形的面积。');
for(const [name,values] of [['考试成绩','72 83 88 90 92 95 100'],['离群点','1 2 2 3 4 5 30'],['重复观测','3 3 3 3 3']])kitEx('stats',name,{values},'平均数和中位数谁更容易受极端值影响？','从数据末尾增加一个远大于其他数的值。|样本标准差使用 n−1 作分母，总体标准差使用 n。');
for(const [name,X,Y] of [['勾股三角形',3,4],['第二象限',-1,1],['负虚轴',0,-2]])kitEx('coord',name,{X,Y},'角度和两条直角边如何互相转换？','半径由勾股定理得到，方位角从正 x 轴逆时针量起。|改变横纵坐标的符号，对比角度和所在象限。');
function fromExample(mod,i=0){
  const e=examples[mod][i];
  const base={
    plot:{p:{},ranges:{},curves:[],marks:[],lines:[],analysis:'cross',selected:0,tool:'pan'},
    geo:{h:0,k:0,vertical:false,focus:true,showLine:true,tool:'line'},
    calc:{x0:1,h:1.5,secant:true,deriv:false,n:8,method:'mid',rect:true,areaMode:'sum',travel:62,offset:0,bandWidth:10,showBand:true},
    space:{px:1,py:1,surfaceStyle:'color',density:'normal',scan:false,cut:60,yaw:.78,pitch:.53,scale:1,offX:0,offY:0,span:5,mesh:true,slice:false,height:1,spin:false,tool:'rotate',blocks:false,n:10,x1:-2,x2:2,low:'-2',high:'2',u1:TAU,polar:false},
    complex:{re:1,im:1,rings:true},
    signal:{freq:1,T:2,N:5,period:2,mode:'mag',compare:true,omega:0,sigma:1},
    kit:{degrees:false,history:[]}
  };
  return {mod,type:e.type,index:i,view:{x:0,y:0,z:1},...base[mod],...structuredClone(e.data)};
}
