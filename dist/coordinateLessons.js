'use strict';
// 两道往年选考题按原卷小问分别建立实验，改写题意，提供独立推导与自测。
papers.h20a=['2020 高考全国Ⅰ卷','https://5135665.s21i.faiusr.com/61/ABUIABA9GAAgy8PlgAYoq_WcgwQ.pdf#page=5'];
papers.h20b=['2020 高考全国Ⅱ卷','https://zsb.sxfu.cn/__local/2/E7/39/95C74546E71FF43C8B67BA6ABC4_5D516178_1FECFE5.pdf?e=.pdf#page=15'];
const coordinateTopic='极坐标与参数方程';
const powOrbit=(k,showLine)=>experiment('plot','param2',{X:'cos(t)^k',Y:'sin(t)^k',t:PI/6,p:{k},ranges:{k:[1,4,1]},showLine,view:k===1?view(0,0,3.8):view(.48,.42,7.1),inset:false});
const pqOrbit={X:'4cos(t)^2',Y:'4sin(t)^2',t0:0,t1:PI/2,t:PI/6,view:view(2,2,1.85),inset:false};
const pAngle=Math.atan2(3,5);
task('h20a-22（1）','参数 t 描出什么轨迹','极坐标与参数方程',
  powOrbit(1,false),
  tex`往年选考题。曲线 $C_1$ 满足 $x=\cos^k t$、$y=\sin^k t$。取 $k=1$ 时，判断 $C_1$ 的形状。`,
  '播放 t，观察动点到原点的距离。再与平方、四次方比较，注意哪些象限还有轨迹。',
  '将两个分量平方相加。还要确认圆上每个点能否取到。',
  tex`取 $k=1$，直接得到 $x^2+y^2=\cos^2 t+\sin^2 t=1$。|反过来，单位圆上的任一点都有一个方位角 $t$，可写成 $(\cos t,\sin t)$。|所以轨迹为以原点为圆心、半径为 1 的整圆。`,
  1,'只证明动点到原点的距离恒定，还要说明能否走完整个圆。',['单位圆的上半圆','单位圆','直线 x+y=1','线段 x+y=1']);
task('h20a-22（2）','四次幂曲线与一条极坐标直线',coordinateTopic,
  powOrbit(4,true),
  tex`往年选考题。已知 $C_1:x=\cos^4t,\ y=\sin^4t$，$C_2:4\rho\cos\theta-16\rho\sin\theta+3=0$。求公共点的直角坐标。`,
  '蓝线沿参数 t 移动，橙线是极坐标式对应的直线。移动蓝点，观察它到橙线的距离。',
  '两式分别开平方，再把极径在两个轴上的投影换成 x 和 y。',
  tex`四次方保证坐标非负。$\sqrt x=\cos^2t$，$\sqrt y=\sin^2t$，故 $\sqrt x+\sqrt y=1$。|把 $\rho\cos\theta,\rho\sin\theta$ 换成 $x,y$，得到 $4x-16y+3=0$。|设 $u=\sqrt y$，则 $0\le u\le1$ 且 $x=(1-u)^2$。代入得 $12u^2+8u-7=0$。|根为 $1/2$ 和 $-7/6$，舍去负根。得 $x=y=1/4$，取 $t=\pi/4$ 即可验证。`,
  2,'四次幂开平方得到平方，直接写成 x²+y²=1 会改变轨迹。',['(1/2, 1/2)','(1/4, 1/2)','(1/4, 1/4)','(1, 0)']);
task('h20b-22（1）','消元后，整条直线都能取到吗',coordinateTopic,
  experiment('plot','param2',{...pqOrbit,companion:'hyperbola'}),
  tex`往年选考题。$C_1$ 用 $(4\cos^2\theta,4\sin^2\theta)$ 表示，$C_2$ 用 $(t+1/t,t-1/t)$ 表示。求两条曲线的普通方程并保留取值限制。`,
  '先沿蓝色线段移动。切换参数方程，观察双曲线在参数取正值和负值时的不同分支。',
  '第一组坐标相加。第二组用平方差分解，观察两式的和与差。',
  tex`由 $\cos^2\theta+\sin^2\theta=1$ 得 $C_1:x+y=4$。两个平方均在 $[0,1]$，所以 $0\le x\le4$，轨迹为闭线段。|对 $C_2$ 有 $x+y=2t$ 且 $x-y=2/t$，其中 $t\ne0$。相乘即得 $x^2-y^2=4$。|反过来，双曲线上 $x+y$ 不可能为零。取 $t=(x+y)/2$ 即能还原原式，所以两支均保留。`,
  0,'要把参数限制转化为坐标限制。正负两个参数区间在双曲线上都有对应点。',['线段与双曲线两支','整条直线与两支','线段与右支','整条直线与右支']);
task('h20b-22（2）','从交点找到过极点的圆',coordinateTopic,
  experiment('plot','polar',{raw:'a cos(q)',p:{a:2.6},ranges:{a:[.2,6,.02]},t:pAngle,t0:-PI/2,t1:PI/2,view:view(1.65,.85,1.8),inset:false,companion:'both'}),
  tex`往年选考题。上一问两条轨迹 $x+y=4\ (0\le x\le4)$ 与 $x^2-y^2=4$ 交于 $P$。圆心在极轴上，圆经过极点与 $P$。写出极坐标方程，并填写 $\rho=a\cos\theta$ 中的 $a$。`,
  '紫点是两条轨迹的交点。调节 a，让蓝圆经过紫点。观察此时圆心的横坐标与 a 的关系。',
  '先由平方差算交点，再用圆心到两点距离相等，或直接把交点代入圆的直角坐标式。',
  tex`由 $x+y=4$ 和 $(x+y)(x-y)=4$，得 $x-y=1$，所以 $P=(5/2,3/2)$。|圆心设为 $(c,0)$。圆过原点，故 $(x-c)^2+y^2=c^2$，即 $x^2+y^2=2cx$。|代入 $P$ 得 $17/2=5c$，故 $c=17/10$。|换成极坐标得 $\rho^2=2c\rho\cos\theta$。原点可由 $\theta=\pi/2$ 取到，所以圆为 $\rho=(17/5)\cos\theta$。`,
  17/5,'a 是这只圆的直径。约去极径前要单独检查极点。');
comparisons['h20a-22（1）']=[
 ['一次幂',{'p.k':1,t:5*PI/4},'走到第三象限，两个分量此时都是负数。'],
 ['平方',{'p.k':2,t:5*PI/4},'两坐标都非负，平方和恒等式把它们限制在线段上。'],
 ['四次方',{'p.k':4,t:5*PI/4},'再平方一次，轨迹向原点弯曲。']
];
comparisons['h20a-22（2）']=[
 ['靠近横轴',{t:PI/8},'比较动点在橙线上方还是下方。'],
 ['两个分量相等',{t:PI/4},'在这个角度，检验两坐标是否也满足直线方程。'],
 ['靠近纵轴',{t:3*PI/8},'动点已移动到直线的另一侧。']
];
comparisons['h20b-22（1）']=[
 ['线段端点',{t:0},'当前以 t 表示第一条曲线的角参数。它走到 (4, 0) 后不会再向右。'],
 ['右支',{X:'t+1/t',Y:'t-1/t',t0:.14,t1:6,t:2,companion:'segment',view:view(2,1,1.28)},'现在 t 是第二式的参数。正参数给出正横坐标，t = 2 时经过线段。'],
 ['左支',{X:'t+1/t',Y:'t-1/t',t0:-6,t1:-.14,t:-2,companion:'segment',view:view(0,0,1.05)},'负参数只对应左支。注意 t = 0 不在定义域内。']
];
comparisons['h20b-22（2）']=[
 ['较小的圆',{'p.a':2.3},'沿着交点所在的射线，先遇到蓝圆，再遇到交点。'],
 ['恰好经过 P',{'p.a':3.4},'蓝点与 P 重合。比较极轴上的圆心位置与 a。'],
 ['较大的圆',{'p.a':4.5},'交点进入圆内。固定 θ 时，极径随 a 成比例改变。']
];


reasoning['h20a-22（1）']=['证明 x²+y²=1 后，还要补哪一步？',2,0,
 ['只需代入一个角度','一个角度只能得到一个点。半圆上的点也满足同样的距离关系。'],
 ['证两个坐标都非负','正弦和余弦可以取负值。限制到第一象限会丢掉大部分轨迹。'],
 ['圆上的每个点都能由某个 t 取到','让参数从 0 到 2π 走一周，就能遍历单位圆。']];
reasoning['h20a-22（2）']=['怎样把两个四次幂联系到平方和恒等式？',1,1,
 ['将两式平方相加','这样得到八次幂的和，不能直接使用平方和恒等式。'],
 ['分别开平方再相加','因为 cos²t、sin²t 都非负，开方后得到它们本身。再相加恰好为 1。'],
 ['先设 x+y=1','第四次幂的和通常小于 1。把 t 取为 π/4 即可检验。']];
reasoning['h20b-22（1）']=['从 x+y=4 得到线段的关键限制是什么？',0,0,
 ['平方值在 0 到 1 之间','所以横坐标、纵坐标均在 0 到 4 之间。平方可以取到两个端点。'],
 ['参数角不能等于 0','角可以为零，这时对应线段的一个端点。'],
 ['所有参数都只能取正数','这与第二条曲线的倒数项容易混淆。即便参数角为负，平方仍然非负。']];
reasoning['h20b-22（2）']=['过极点、圆心为 (c, 0) 的圆，哪个量等于 2c？',1,1,
 ['交点 P 的极径','极径会随角度改变，沿正半轴时才会达到直径。'],
 ['极坐标方程中 cos θ 的系数','把 x²+y²=2cx 中的 x 换成 ρ cos θ，左侧换成 ρ²，再检查极点。'],
 ['圆心到极点的距离','圆心到极点的距离为半径 c，2c 是直径。']];
function coordinateExamOverlay(p){
  if(!S.exam||!currentQuestion()||currentQuestion().topic!==coordinateTopic)return '';
  let note='';
  if(S.exam.startsWith('h20a')){
    if(S.showLine){
      straight(.25,3/16,colors[1],2.55);
      note=result(formula('4x-16y+3=0')+'动点到直线的距离 ≈ '+pretty(abs(4*p.x-16*p.y+3)/Math.sqrt(272),6))
    }else note=fact('动点到原点的距离',pretty(Math.hypot(p.x,p.y),6));
    return note
  }
  const companion=S.companion;
  if(companion==='segment'||companion==='both')segment(0,4,4,0,colors[1],2.55);
  if(companion==='hyperbola'||companion==='both'){
    for(let sign of [-1,1]){
      const pts=Array.from({length:550},(_,i)=>{const y=G.bottom+(G.top-G.bottom)*i/549;return [G.x(sign*Math.sqrt(4+y*y)),G.y(y)]});
      poly(pts,companion==='both'?colors[2]:colors[1],2.55)
    }
  }
  if(companion==='both'){
    if(S.raw==='a cos(q)'&&!compiled.model.changed()&&S.p.a>0){
      const c=S.p.a/2;
      segment(c,0,2.5,1.5,colors[3],1.5,[5,5]);graphDot(c,0,colors[0],'圆心 '+coordText(c,0,3),'s',true);
      note=fact('圆心到 P 的距离',pretty(Math.hypot(c-2.5,1.5),6))+fact('圆心到极点的距离',pretty(c,6))
    }
    graphDot(2.5,1.5,colors[3],'交点 P','ne',true)
  }else if(finite(p.x+p.y))note=fact('x + y',pretty(p.x+p.y,6))+fact('x² − y²',pretty(p.x*p.x-p.y*p.y,6));
  return note
}
actions.coordinateExams=()=>{resetSearch('h');examFilter.topic='pol';showBank()};
locusEx('polar','直角坐标里的圆',{raw:'4cos(q)',t:PI/4},'为什么半径 4 没有画出半径为 4 的圆？','将等式乘以 r，得到 x²+y²=4x。|配方得到圆心 (2,0)、半径 2。|试试转换到参数方程并比较两幅图。');
locusEx('polar','极坐标表示的直线',{raw:'3/(cos(q)+sin(q))',t:PI/6},'极径可变，为什么图像是一条直线？','等式两边乘分母，得到 r cos θ+r sin θ=3。|代入投影关系，得到 x+y=3。|分母为零的两条射线与这条直线平行。');
locusEx('polar','同一焦点的圆锥曲线',{raw:'2/(1+0.6cos(q))',t:PI/3},'离心率从 0 到 1 再越过 1，会发生什么？','先把离心率调为 0，半径恒定。|离心率从 0 到 1 之间得到椭圆，等于 1 时得到抛物线。|大于 1 时，有向极径描出双曲线两支。');
locusEx('param2','有向距离与直线',{X:'1+t*cos(a)',Y:'-1+t*sin(a)',p:{a:PI/4},ranges:{a:[-3.15,3.15,.01]},t:1.5,t1:5},'为什么 |t| 是点到 (1, −1) 的距离？','方向向量为 (cos a, sin a)，长度恒为 1。|由勾股定理，位移长度为 |t|。比较正、负参数的方向。');
examples.plot.at(-1).data.t0=-5;
locusEx('param2','圆周运动与相位',{X:'3cos(t)',Y:'3sin(t)',t:PI/4},'只改变 y 分量的相位，会让圆变成什么？','先看两个分量的对照图。|选择 y(t) 并把相位改为 π/2。两个分量相同，轨迹缩成一条线段。');
locusEx('param2','从参数消去 t',{X:'2t',Y:'t^2-2',t:1,t1:2.6},'如何从 x 求出 t，再代入 y？','从 x=2t 得 t=x/2。|代入 y=t²−2，得到抛物线 y=x²/4−2。|原参数区间限定了抛物线的横坐标范围。');
examples.plot.at(-1).data.t0=-2.6;
locusEx('implicit','平移后的圆',{raw:'(x-1)^2+(y+1)^2-9'},'半径变大时，圆心是否改变？','识别出圆心 (1,−1) 和半径 3。|调节半径，再展开平移中心。比较两种变化。');
locusEx('implicit','椭圆长轴与离心率',{raw:'x^2/16+y^2/9-1'},'椭圆越来越扁时，离心率变大还是变小？','保持较长半轴不变，把较短半轴缩小。|离心率越来越接近 1。试着让纵轴成为较长的一根。');
locusEx('implicit','双曲线的两个方向',{raw:'y^2/4-x^2/9-1'},'分式前面的正负号决定了什么？','先令 x 为 0 得到两个纵轴顶点。|尝试转成参数方程，在同一图像上观察两支。');
fx('正弦的初相位',['2sin(2x+pi/3)','2sin(2x)'],{},'相位增加 π/3，图像向左移动了多少？','固定频率系数为 2。|把 2x+π/3 写成 2(x+π/6)，得到向左平移 π/6。|改变频率系数，观察相同相位对应的横移量。',{analysis:'none'});
fx('指数的底数与系数',['2^(x-1)+1','1'],{},'把底数换成 1/2，函数怎样变化？','把底数从 2 改到 1/2，比较递增与递减。|观察水平渐近线 y=1。|改变纵向平移，比较渐近线位置。',{analysis:'none'});
fx('平移对数的定义域',['log(x+2,2)-1','ln(x)'],{},'平移时，定义域如何改变？','图像从 x+2>0 的区域开始。|把水平平移调为 3，真数变成 x−1。|底数须为正且不能等于 1。',{analysis:'none'});
fx('衰减振荡',['exp(-0.3x)sin(3x)','exp(-0.3x)','-exp(-0.3x)'],{},'频率和包络线各由什么决定？','改变正弦项的频率，观察振荡次数。|改变指数项系数，比较原来的两条包络线。',{analysis:'none',view:view(3,0,.9)});
