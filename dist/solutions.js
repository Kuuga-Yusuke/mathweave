'use strict';
// Original option order; prompt text and explanations are independently written.
// The first value per row is the index among the published A–D options.
const originalOptions={
  'h24-7':[2,'3','4','6','8'],
  'h24-3':[3,'-2','-1','1','2'],
  'h24-6':[1,tex`(-\infty,0]`,'[-1,0]','[-1,1]',tex`[0,+\infty)`],
  'h23-2':[0,'-i','i','0','1'],
  'h23-4':[3,tex`(-\infty,-2]`,'[-2,0)','(0,2]',tex`[2,+\infty)`],
  'h23-5':[0,tex`\frac{2\sqrt3}{3}`,tex`\sqrt2`,tex`\sqrt3`,tex`\sqrt6`],
  'h23-6':[1,'1',tex`\frac{\sqrt{15}}4`,tex`\frac{\sqrt{10}}4`,tex`\frac{\sqrt6}4`],
  'g24-1':[2,['f 奇、g 偶','f odd, g even'],['f 偶、g 奇','f even, g odd'],['两者均为奇函数','Both odd'],['两者均为偶函数','Both even']],
  'h26-4':[3,'y=3x+2','y=5x','y=8x-3','y=13x-8'],
  'h26-5':[3,'12',tex`4\sqrt5`,'6',tex`\frac{\sqrt{65}}2`],
  'h26-6':[1,tex`\frac12`,'1',tex`\frac32`,'2'],
  'h26-9':[[0,2,3],tex`\bar z=3-2i`,tex`|z|=5`,tex`z^2=5+12i`,tex`\frac{z+3}{z-i}\in\mathbb R`],
  'h26-11':[[1,2,3],['k 可以取任意实数','Every real slope k is possible.'],['三弦等长的直线恰有 3 条','Exactly three lines give equal chords.'],['使 S = 3 的直线超过 3 条','More than three lines give S = 3.'],[tex`$b=0$ 时，$S$ 的最大值为 $\frac{2\sqrt{21}}3$`,tex`For $b=0$, the maximum of $S$ is $\frac{2\sqrt{21}}3$.`]]
};
for(const q of questions){
  const published=originalOptions[q.id];
  if(published){
    q.paperChoice=true;q.answer=published[0];q.options=published.slice(1).map(v=>Array.isArray(v)?v[0]:'$'+v+'$')
  }
  if(q.id==='g24-1')q.prompt=tex`判断 $f(x)=\int_0^x e^{\cos t}\,dt$ 与 $g(x)=\int_0^{\sin x} e^{t^2}\,dt$ 的奇偶性。`;
  if(q.id==='h26-11')q.prompt=tex`三个单位圆的圆心依次为 $(-1,0),(1,0),(0,\sqrt3)$。直线 $y=kx+b$ 与每个圆都有两个交点。用 $S$ 表示三条弦长之和，选出全部正确判断。`;
  if(q.id==='h23-5')q.setup.showLine=false;
  if(q.id==='g25-14')q.topic='曲线积分'
}
const solutions={};
function answerKey(id,formula,short,zh,en,side='',sideEn=''){
  solutions[id]={formula,short,zh,en,side,sideEn}
}
answerKey('h24-7','6','6','蓝橙两线在闭区间内共有六个交点。六个圆点分别标出三次上升穿过与三次下降穿过。','Six marked crossings lie in the interval. The orange curve crosses the blue one three times in each direction.');
answerKey('h25-19（1）',tex`f(\pi/6)=3\sqrt3`,'3√3','峰顶的切线水平。把峰顶和区间两端比较，左端与右端都更低。','Compare the horizontal tangent at the peak with the two lower endpoints.');
answerKey('h25-19（3）',tex`b_{\min}=3\sqrt3,\quad t=0`,'3√3','取相位 0，两个等高峰恰好顶住上界。换为相位 π，波峰超过这条线。','At phase 0, two peaks touch the proposed upper bound. At phase π, a peak rises above it.','t = 0|t = π','t = 0|t = π');
answerKey('h24-3','x=2','x = 2','纵坐标是两个向量的点积。唯一的零点是抛物线顶点，恰好对应垂直。','The vertical coordinate is the dot product. It vanishes only at the vertex, exactly when the vectors are perpendicular.');
answerKey('h24-6',tex`a\in[-1,0]`,'[−1, 0]','左端值让两段接上，右端值使左段顶点落在分界点。中间参数允许向上跳。','At one endpoint the pieces meet. At the other the left vertex reaches the join. An upward jump is allowed in between.','a = −1|a = −0.5|a = 0','a = −1|a = −0.5|a = 0');
answerKey('h24-12',tex`e=\frac32`,'e = 3/2','焦点三角形的直角边长为 12 和 5，斜边长为 13。因此 c = 6，a = 4。','The focal triangle has legs 12 and 5 and hypotenuse 13. This gives c = 6 and a = 4.');
answerKey('h24-13',tex`a=\ln 2`,'a = ln 2','同一条直线在 (0,1) 和 (−1/2,0) 处分别接触两条曲线，斜率都为 2。','The same line touches the curves at (0,1) and (−1/2,0). Both tangents have slope 2.');
answerKey('h24-16（1）',tex`e=\frac12`,'e = 1/2','椭圆同时经过 A 与 P。水平半轴 2√3，中心到右焦点的距离 √3，二者之比给出离心率。','The ellipse goes through A and P. The focal distance from the centre is √3, half the length of the semi-major axis 2√3.');
answerKey('h24-16（2）',tex`y=\frac{x}{2}\quad\text{或}\quad y=\frac{3x}{2}-3`,'y = x/2   ·   y = 3x/2 − 3','两个 B 在同一条与 AP 平行的虚线上。保持底边不变，换一个 B，面积仍为 9。','Both positions of B lie on the same line parallel to AP. The triangles have the same base and height, so both areas are 9.','两解同看|B₁|B₂','Both lines|B₁|B₂');
answerKey('h23-2',tex`z-\bar z=-i`,'−i','把共轭点指向 z 的竖直向量平移到原点。它在虚轴上向下一格。','Translate the vector from the conjugate to z to start at the origin. It goes one unit down the imaginary axis.');
answerKey('h23-4',tex`a\in[2,+\infty)`,'a ≥ 2','对称轴在区间右侧或恰好经过右端点时，整个阴影区间都在下降。','The curve decreases throughout the shaded interval when the axis of symmetry lies at or beyond its right endpoint.','a = 2|a = 3|反例 a = 1','a = 2|a = 3|Counterexample');
answerKey('h23-5',tex`a=\frac{2\sqrt3}{3}`,'a = 2√3/3','两椭圆共用同一短半轴。蓝椭圆离心率为 1/2，绿椭圆为 √3/2。','Both ellipses share a semi-minor axis. The blue one has eccentricity 1/2 and the green one √3/2.');
answerKey('h23-6',tex`\sin\alpha=\frac{\sqrt{15}}4`,'sin α = √15/4','两条切线在 P 相遇。圆心到切点的半径垂直于切线，直角三角形的两直角边是 √5 和 √3。','The tangents meet at P. Each radius is perpendicular to a tangent, giving right triangles with legs √5 and √3.');
answerKey('h23-15',tex`2\le\omega<3`,'2 ≤ ω < 3','ω = 2 时第三个零点落在右端。到 3 时多出第四个零点，所以要包含 2、排除 3。','At ω = 2 the third zero is the right endpoint. At 3 a fourth zero enters, so 2 is included and 3 is excluded.','ω = 2|ω = 2.5|ω = 3','ω = 2|ω = 2.5|ω = 3');
answerKey('h23-19（1）',tex`a>0:\ x_0=-\ln a`,'x₀ = −ln a  (a > 0)','当 a ≤ 0，全程递减。当 a > 0，函数在 −ln a 左侧递减，右侧递增。橙色导函数的符号解释了两种情形。','For a ≤ 0, f decreases everywhere. For a > 0 it decreases up to −ln a and increases thereafter. Follow the sign of the orange derivative.','a ≤ 0|a > 0','a ≤ 0|a > 0');
answerKey('h23-19（2）',tex`\min\big(f-2\ln a-\tfrac32\big)=\tfrac{\ln2}{2}`,'min Δ = ln 2 / 2','当 a = 1/√2，横坐标为 (ln 2)/2 时，两边的差最小。竖直线段仍有正长度，因此严格不等式成立。','The smallest gap occurs at a = 1/√2 and x = (ln 2)/2. The highlighted segment still has positive length, proving the strict bound.');
answerKey('h26-4','y=13x-8','y = 13x − 8','绿色切线通过 (1,5)。小三角形的横向增量为 0.2，纵向增量为 2.6，斜率为 13。','The tangent passes through (1,5). A run of 0.2 produces a rise of 2.6, giving slope 13.');
answerKey('h26-5',tex`|F_1 F_2|=\frac{\sqrt{65}}2`,'√65/2','两条抛物线都过 (4,8)。焦点与原点组成直角三角形，紫色线段是斜边。','Both parabolas pass through (4,8). The foci and the origin form a right triangle. Its hypotenuse is purple.');
answerKey('h26-6','a=1','a = 1','曲线在 (0,1) 碰到上界，其他位置都在上界下方。','The curve reaches the upper bound at (0,1) and stays strictly below it everywhere else.');
answerKey('h26-9',tex`\begin{gathered}\bar z=3-2i,\quad z^2=5+12i\\(z+3)/(z-i)=2\end{gathered}`,'A, C, D','A、C、D 正确。共轭点关于实轴对称，平方使辐角加倍。模为 √13，分子是分母的 2 倍。','A, C and D are true. Conjugation reflects across the real axis and squaring doubles the argument. The modulus is √13. The numerator is twice the denominator.','A · 共轭|B · 模|C · 平方|D · 商','A · Conjugate|B · Modulus|C · Square|D · Quotient');
answerKey('h26-11',tex`\begin{gathered}s_1=s_2=s_3=1\\S_{\max}|_{b=0}=\tfrac{2\sqrt{21}}3\end{gathered}`,'B, C, D','B、C、D 正确。等弦直线恰有 3 条。取 b = 0 时有 4 条直线使总长为 3，最大总长在斜率 ±√17/2 取得。','B, C and D are true. Exactly three lines give equal chords. With b = 0, four lines give a total of 3 and the maximum occurs at slopes ±√17/2.','B · 三条线|D · 最大值|A · 反例|C · 总长为 3','B · Three lines|D · Maximum|A · Counterexample|C · Total of 3');
answerKey('h26-13',tex`\theta=\frac{3\pi}2,\quad f\left(\frac{2\pi}3\right)=1`,'3π/2, 1','曲线从谷底开始向右递增。取 |a| = 1 或 2 时都满足条件，两条曲线在 (2π/3, 1) 相交。','The graph rises from a trough. Both |a| = 1 and 2 work and the curves meet at (2π/3, 1).','a = 1|a = 2','a = 1|a = 2');
answerKey('h20a-22（1）','x^2+y^2=1','x² + y² = 1','动点到原点的距离恒为 1，参数走满一周就覆盖整个单位圆。','The distance to the origin stays at 1. One complete turn covers the entire unit circle.');
answerKey('h20a-22（2）',tex`P=(\tfrac14,\tfrac14)`,'P = (1/4, 1/4)','第一象限的蓝色轨迹与橙色直线只交于一点。代入 t = π/4，两分量都等于 1/4。','The first-quadrant curve meets the orange line once. At t = π/4 both coordinates are 1/4.');
answerKey('h20b-22（1）',tex`\begin{gathered}x+y=4\ (0\le x\le 4)\\x^2-y^2=4\end{gathered}`,'x + y = 4  ·  x² − y² = 4','第一条轨迹只包含蓝色线段，两个端点都能取到。第二条轨迹在参数正负两侧各有一支。','The first locus is only the blue segment, including both endpoints. Positive and negative parameters trace the two hyperbola branches.');
answerKey('h20b-22（2）',tex`\rho=\frac{17}{5}\cos\theta`,'ρ = (17/5) cos θ','圆心在 (17/10,0)。分别连到极点和交点 (5/2,3/2)，两条半径等长。','The centre is (17/10,0). The segments to the pole and to (5/2,3/2) are equal radii.');


answerKey('g25-11','-1','−1','看右侧采样点沿曲线向空心点靠近。空心点表示极限，原式在 0 处没有定义。','The samples approach the open circle from the right. It marks the limit, not a function value at 0.');
answerKey('g25-12',tex`S(-7/2)=S(1/2)=\tfrac18`,'S(−7/2) = 1/8','平移两个周期后看 x = 1/2。两个单侧极限是 0 与 1/4，绿色点恰好落在中间。','Shift by two periods to x = 1/2. The green dot is halfway between the one-sided limits 0 and 1/4.');
answerKey('g25-13',tex`D_{\mathbf u}f=1`,'Dᵤ f = 1','在梯度与给定方向张成的平面上看投影。梯度长 √14，沿单位方向的有向投影长 1。','View the plane spanned by the gradient and the given direction. The gradient has length √14 and its signed projection on the unit direction is 1.');
answerKey('g25-14',tex`\frac43-2\sin 1`,'4/3 − 2 sin 1','先沿抛物线从右向左走，再看代入后的函数。橙色部分表示负贡献，合计约 −0.349609。','Follow the parabola from right to left, then see the integral in the path parameter. Orange marks negative contributions. The total is about −0.349609.','原路径|代入后','Path|In one variable');
answerKey('g25-17',tex`\frac{3\ln2+\pi}{10}`,'(3 ln 2 + π) / 10','蓝色面积约为 0.522103。把被积函数拆成两项后，两部分的面积相加还原同一区域。','The blue area is about 0.522103. The two partial fractions split the same area into two contributions.','总面积|拆成两项','Total|Split the area');
answerKey('g24-1',tex`\begin{gathered}f(-x)=-f(x)\\g(-x)=-g(x)\end{gathered}`,'f(−x) = −f(x)  ·  g(−x) = −g(x)','两者均为奇函数。图中画出的是积分函数本身。取相反的横坐标，两点关于原点对称。','Both functions are odd. The plot shows the integral itself. Opposite inputs give points symmetric about the origin.','上限 x|上限 sin x','Upper limit x|Upper limit sin x');
answerKey('g24-11','a=6','a = 6','取 a = 6，曲线从两侧逼近高度 6。水平虚线与空心点标出同一个极限。','For a = 6, the curve approaches height 6 from both sides. The dashed line and open circle mark the same limit.');
answerKey('g24-13',tex`-\frac1\pi`,'−1/π','散点表示 n² sin(a₂ₙ₋₁)，虚线表示 −1/π。偶次余弦系数为零，这里只取奇次项。','The points are n² sin(a₂ₙ₋₁), and the dashed line is −1/π. The even cosine coefficients vanish. Only odd harmonics enter this sequence.');
answerKey('g24-17',tex`\sqrt2+\ln(1+\sqrt2)-2`,'√2 + ln(1 + √2) − 2','橙线从圆弧到 x = 1。先沿水平方向积分，再把每片的结果画成第二幅图，阴影面积约 0.295587。','The orange slice runs from the arc to x = 1. Integrate horizontally first. The second plot shows the resulting slice function with area about 0.295587.','积分域|内层结果','Region|Slice function');
answerKey('g24-18（1）','x+y+z=3','x + y + z = 3','在切点处沿 x 和 y 方向分别剖开，两个截面的切线斜率都是 −1，确定了切平面。','Take sections along the x and y directions through the point. Both tangent slopes equal −1 and together determine the tangent plane.','固定 y = 1|固定 x = 1','Hold y = 1|Hold x = 1');
answerKey('g23-11','a=-1,\\quad b=2,\\quad ab=-2','ab = −2','两条曲线在原点有相同的二次主项。再看比值，空心点的高度为 1。','The curves share the same leading quadratic term near the origin. Their ratio approaches the open circle at height 1.','两条曲线|看比值','Functions|Ratio');
answerKey('g23-12',tex`\frac{4\pi}3+\sqrt3`,'4π/3 + √3','原曲线的长度等于第二幅图中阴影的面积。这块面积由一个扇形和两个直角三角形组成。','The arc length of the original curve equals the shaded area in the second diagram. It splits into a circular sector and two right triangles.','原曲线|弧长转面积','Original curve|Area for arc length');
answerKey('g23-19（1）',tex`\ln(1+\sqrt2)`,'ln(1 + √2)','第一幅图截到 x = 6，仍有尾部。用 u = 1/x 换元后，第二幅图在有限区间上画出全部面积。','The first view stops at x = 6 and leaves a tail. After substituting u = 1/x the second view shows the full area on a finite interval.','原区域|换元后的全部面积','Truncated|Full area');
answerKey('g23-20',tex`\frac{\pi\ln2}{8\sqrt3}`,'π ln 2 / (8√3)','两条边界沿同一条射线的半径之比是 √2。内层积分化为常数乘角度函数，第二幅图的面积即答案。','The outer radius divided by the inner radius on each ray is √2. The radial integral gives a function of angle. The area under it is the answer.','椭圆环扇形|积完半径','Elliptic sector|After integrating r');
answerKey('g22-11',tex`\sqrt e`,'√e','两侧都趋于 √e。原幂指函数在 0 处没有定义，用空心点表示趋近的位置。','Both sides approach √e. The expression is undefined at 0, so the limiting point is open.');
answerKey('g22-13',tex`\frac{8\pi}{3\sqrt3}`,'8π / (3√3)','拆出的第一项关于 x = 1/2 中心对称，正负面积抵消。只需计算剩余的正面积。','The first term is point-symmetric about (1/2,0). Its signed areas cancel. Only the positive remainder contributes.','总面积|相消项|剩余项','Total|Cancelling term|Remainder');
answerKey('g22-15',tex`\frac{\pi}{12}`,'π/12','角度从 0 到 π/3，半径先增至 1 再回到 0，蓝色区域只覆盖一瓣。','From 0 to π/3 the radius increases to 1 and returns to 0. The blue region covers exactly one petal.');
answerKey('g22-16',tex`\operatorname{tr}(A^{-1})=-1`,'tr(A⁻¹) = −1','先还原列，再还原行。右边逆矩阵被标出的三个主对角元是 0、0、−1，和为 −1。','Undo the column operation first, then the row swap. The highlighted diagonal entries of the inverse on the right are 0, 0 and −1. They sum to −1.');
answerKey('g26-11','0','0','中点两侧的阴影一正一负，绝对值均为 1/64，积分为 0。','The signed areas on either side of the midpoint are +1/64 and −1/64. Their sum is 0.');
answerKey('g26-12','1','1','通分后的两个单侧值都向 1 靠近。空心点表示极限，与直接代入不同。','After combining the fractions, the values approach 1 from both sides. The open point denotes the limit.');
answerKey('g26-14',tex`y=1+e^{2x}-e^x`,'y = 1 + e²ˣ − eˣ','蓝线经过 (0,1)，在该点与橙线 y = 1 + x 相切，两个初始条件同时满足。','The blue solution passes through (0,1) and is tangent there to y = 1 + x. Both initial conditions are satisfied.');
answerKey('g26-19',tex`f(-2,0)=\frac8{e^2}`,'max (local) = 8/e²','只有极大值 8/e²，没有极小值。在 (−2,0) 两方向都向下弯，在 (0,0) 两个方向一升一降，是鞍点。','There is one local maximum, 8/e², and no local minimum. Both sections bend down at (−2,0). Opposite signs near (0,0) reveal a saddle.','极大值点|鞍点','Local maximum|Saddle');
function solutionInfo(q){
  const a=solutions[q.id];
  const labels=(english?a.sideEn:a.side).split('|');
  const expr=english?a.formula.replace('\\text{或}','\\text{or}'):a.formula;
  return {...a,labels,expr,note:L(a.zh,a.en)}
}
const answerLetter=q=>q.paperChoice?[q.answer].flat().map(i=>'ABCD'[i]).join(', '):'';
function publishedOption(q,i){
  let x=originalOptions[q.id]?.[i+1];
  return Array.isArray(x)?L(...x):q.options[i]
}
function isWritten(q){return q.written??(parseInt(q.num)>=(q.level==='g'||q.paper==='h23'?17:15))}
function examCategory(q){
  if(q.paperChoice)return Array.isArray(q.answer)?L('多选','Multiple answers'):L('单选','Single answer');
  return !isWritten(q)?L('填空','Fill in'):L('解答','Written')
}
function answerOpen(){return !!S.exam&&Number.isInteger(S.figurePage)&&!!solutions[S.exam]}
function solutionBox(q){
  if(q.data)return bookSolution(q);
  const v=solutionInfo(q),letter=answerLetter(q);
  return `<div class="key-box"><div class="key-head">${I('circle-check',17)}<b>${L('参考答案','Answer')}${letter?'　'+letter:''}</b></div>${formula(v.expr)}<p>${esc(v.note)}</p></div>`
}
function questionOptions(q,dialog=false){
  if(!q.options||!dialog&&!q.paperChoice)return '';
  const multi=Array.isArray(q.answer);
  let opts=q.options.map((opt,i)=>{
    const correct=!dialog&&(answerOpen()||storyEnd(q))&&[q.answer].flat().includes(i);
    const label=q.paperChoice?publishedOption(q,i):opt;
    const act=dialog?(multi?'selectAnswer:':'grade:'):'tryChoice:';
    return `<button class="judgement outline${correct?' correct':''}" data-act="${act}${i}" aria-pressed="false"><b>${'ABCD'[i]}</b><span>${choiceVisuals[q.id]?.(i)||''}${rich(label)}</span></button>`
  }).join('');
  return `<div class="choice-header">${q.paperChoice?examCategory(q)+' · '+L('原卷选项','Paper options'):L('配套自测 · 原题为非选择题','Practice check · not an original multiple-choice question')}</div><div class="paper-grid ${dialog?'choices':''} ${multi?'multi long':''} ${q.id==='g24-1'?'long':''} ${!q.paperChoice?'long':''}">${opts}</div>`
}
// This problem has both a one-variable graph and an oriented path in a field.
function inWorkDemo(s=S){
  return s.exam==='g25-14'&&s.type==='pathInt'&&s.mod==='space'&&s.index===studyIds.parabola
}
function workButton(q){
  if(q.id!=='g25-14')return '';
  return inWorkDemo()?button('workBack','arrow-left',L('回到之前的图','Return to my previous graph'),'outline full'):
    button('workDemo','route',L('沿抛物线看力做功','Follow the force along the parabola'),'outline full')
}
function examExplore(q){
  const along=inWorkDemo(),msg=along?L('从 (1, 0) 出发，沿路径滑动。看力在前进方向上的分量，再点「反向走」观察功的符号。','Start at (1, 0) and move along the path. Watch the force component along the tangent, then reverse the path to check the sign of the work.'):q.observe;
  return '<div class="observe">'+I('mouse-pointer-2',16)+'<span>'+esc(msg)+'</span></div>'+(along?'':compareButtons(q))+workButton(q)
}
actions.workDemo=()=>{
  if(S.exam!=='g25-14'||inWorkDemo())return;
  stopMotion();saveUndo();
  const workSource=structuredClone(S);
  S=fromExample('space',studyIds.parabola);S.exam='g25-14';S.workSource=workSource;
  render(true)
};
actions.workBack=()=>{
  if(!inWorkDemo())return;
  if(!S.workSource)return loadExam('g25-14');
  stopMotion();saveUndo();S=structuredClone(S.workSource);render(true)
};
function figureButtons(q){
  const a=solutionInfo(q);
  return (a.labels.length>1?'<div class="trial figure-picks">'+a.labels.map((v,i)=>button('figurePage:'+i,'',v,S.figurePage===i?'active':'')).join('')+'</div>':'')+
    workButton(q)
}
function answerVisit(index=0){
  if(currentQuestion()?.data)return walkAdvance(currentQuestion().frames.length);
  if(walkOpen())walkExit();
  stopMotion();if(modal.open)modal.close();const q=currentQuestion();if(!q)return;
  saveUndo();S.figurePage=clamp(+index||0,0,solutionInfo(q).labels.length-1);
  S.figureView={x:0,y:0,z:1};render(true)
}
function leaveAnswer(){
  if(!answerOpen())return;
  saveUndo();delete S.figurePage;delete S.figureView;render(true)
}
Object.assign(actions,{
  figure:()=>answerVisit(0),figurePage:answerVisit,leaveFigure:leaveAnswer,
  tryChoice(i){
    const q=currentQuestion();solveDialog(q);
    if(Array.isArray(q.answer))actions.selectAnswer(i,null,modal.querySelector('[data-act="selectAnswer:'+i+'"]'));
    else grade(+i)
  }
});
