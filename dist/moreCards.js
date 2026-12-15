'use strict';
// Card numbers are permanent so old bookmarks and completion records remain valid.
function extraIntegralCard(type,preset,entries,fields,zh,en){
  formulaCards.push({group:type==='area'?2:3,type,preset,entries,fields,title:zh[0],note:zh[1],mode:type==='double'?'xy':undefined});
  cardsEN.push(en)
}
extraIntegralCard('area','ftc',{raw:'2x-2'},{lo:'0',hi:'2'},
  ['端点同高，积分为零','让 t 走到 1，原函数先下降到最低点。走到 2 时，两段有向面积相消。上下平移原函数，端点差仍为 0。'],
  ['Equal endpoint heights','Move t to 1 to reach the minimum of the antiderivative. At 2 the signed areas cancel. Change C and verify that the endpoint difference stays zero.']);
extraIntegralCard('area','ftc',{raw:'\\sqrt{x}'},{lo:'0',hi:'1'},
  ['从零开始的根号函数','原函数可取 2x^(3/2)/3。从 0 到 1，原函数上升 2/3。把紫带调窄，比较平均高度和局部斜率。'],
  ['A square root from zero','Use 2x^(3/2)/3 as an antiderivative. From 0 to 1 it rises by 2/3. Narrow the purple strip to compare the mean height with the local slope.']);
extraIntegralCard('area','ftc',{raw:'e^{-x^2}'},{lo:'1',hi:'-1'},
  ['倒着积高斯函数','即使没有初等原函数，也能从累计积分画出下图。先从 1 走到 −1，得到约 −1.493648，交换上下限再看符号。'],
  ['Integrating a Gaussian backwards','The lower graph uses accumulated area even without an elementary antiderivative. Moving from 1 to −1 gives about −1.493648. Swap the limits and check the sign.']);
extraIntegralCard('double','wedge',{raw:'x+y',low:'0',high:'2-2x'},{x1:'0',x2:'1'},
  ['同一个三角形的三种积分写法','先积 y，再切到先积 x，最后换成极坐标。底面与高度保持一致，积分始终为 1。切片图会随之改变。'],
  ['Three descriptions of a triangle','Integrate in y first, then x first, then switch to polar coordinates. The slice graph changes, but the region, height and integral of 1 are preserved.']);
extraIntegralCard('pathInt','wire',{X:'2\\cos t',Y:'2\\sin t',Z:'0',weight:'1+\\frac{x}{4}'},{t0:'0',t1:'2\\pi'},
  ['第一类曲线积分 · 细环质量','半径 2，右半圈比左半圈重。密度中的 x 项因对称性相消，质量为 4π。反向不改变结果。'],
  ['Line density on a ring','The right half of this ring of radius 2 is heavier. The x term cancels by symmetry, giving mass 4π in either direction.']);
extraIntegralCard('pathInt','curl',{X:'\\cos t',Y:'\\sin t',Z:'0',vx:'-y',vy:'x',vz:'0'},{t0:'0',t1:'2\\pi'},
  ['第二类曲线积分 · 环流','沿单位圆逆时针走，力与单位切向相同，功为 2π。点击反向，功变为 −2π。'],
  ['Circulation around a circle','On the anticlockwise unit circle the force equals the unit tangent. The work is 2π. Reverse the path for −2π.']);
extraIntegralCard('pathInt','coil',{X:'\\cos t',Y:'\\sin t',Z:'\\frac{t}{\\pi}',weight:'1'},{t0:'0',t1:'2\\pi'},
  ['空间曲线 · 路程与功','沿螺线爬升 2，路程为 √(4π²+4)。换成第二类，单位向下的力所做的功只有 −2。'],
  ['A helix · Length and work','Climb 2 units along a helix of length √(4π² + 4). Switch to work. A unit downward force does work −2.']);
extraIntegralCard('surfInt','sheet',{raw:'1+x',weight:'1'},{},
  ['第一类曲面积分 · 斜片','投影选单位圆盘。斜面与水平面成 45°，真实面积是投影的 √2 倍，面积为 π√2。翻转法向后不变。'],
  ['Surface area of a tilted sheet','Use the unit disc as the projection. At 45° the sheet has area π√2, or √2 times its projection. Flipping the normal preserves area.']);
extraIntegralCard('surfInt','flux',{raw:'2-x^2-y^2',vx:'0',vy:'0',vz:'2'},{},
  ['第二类曲面积分 · 穿过穹顶','投影为单位圆盘，流速竖直向上且大小为 2。向上通量为 2π，翻转法向后得到 −2π。'],
  ['Flux through a dome','The dome projects onto a unit disc. The vertical upward flow has speed 2. The upward flux is 2π. Flip the normal to obtain −2π.']);
extraIntegralCard('surfInt','saddle',{raw:'x^2-y^2',vx:'1',vy:'0',vz:'0'},{},
  ['通量为零，流速也为零吗','取投影正方形 [−1,1]²。风始终朝右，逐格看法向分量，左右两侧正负抵消，总通量为 0。'],
  ['Can a moving fluid have zero net flux?','Project onto the square [−1,1]². The wind blows right throughout. Inspect matching cells on opposite sides. Their contributions cancel to give zero net flux.']);
