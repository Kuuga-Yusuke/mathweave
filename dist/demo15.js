'use strict';
// Append only. Existing JSON projects still refer to the original example indices.
const pieceIndex=examples.plot.length;
fx('分段函数与开闭端点',['a-x, x<a\n(x-a)^2+1, a<=x<a+2\n3, x>=a+2'],{a:-1},
 '空心点和实心点，哪个才是函数值？',
 '拖动 a，三段一起改变位置。每到一处分界，先找有等号的条件，实心点才是这一点的函数值。|在 x=a 处，左侧趋近 0，右侧趋近 1，此时函数值为 1。|在 x=a+2 处，左侧趋近 5，右侧趋近 3。点表达式旁的铅笔，把最后一段的 3 改成 5，观察这处跳跃怎样消失。',
 {analysis:'none',ranges:{a:[-3,2,.05]},spotlight:true,view:{x:0,y:1.5,z:1.1}});
examplesEN.plot.push(['Piecewise graph and endpoints','Which endpoint gives the value of the function?',
 'Move a. All three branches shift together. At a boundary the condition with equality determines the filled point.',
 'At x=a the left limit is 0 and the right limit is 1. The function value is 1.',
 'At x=a+2 the limits are 5 and 3. Use the pencil beside the expression to change the last branch to 5. Does the jump disappear?']);
fx('单点改值与可去间断',['x+1, x!=1\na, x=1'],{a:-1},
 '只改变一个点，能让函数变连续吗？',
 '实心点是 f(1)，横坐标固定。沿直线从两侧靠近空心点，函数值都趋近 2。|把 a 调到 2，两点重合。图像在此处连续，此时导数仍是 1。|再把 a 调到 0，这个点成为零点，但函数在此处不连续。',
 {analysis:'none',ranges:{a:[-3,4,.05]},spotlight:true});
examplesEN.plot.push(['A removable discontinuity','Can moving one point restore continuity?',
 'The filled point is f(1). The graph approaches 2 from both sides along the line.',
 'Set a to 2. The points coincide, the function is continuous and its derivative is 1.',
 'Now set a to 0. The point is a zero, but continuity is lost.']);
cal('diff','分段点的左右斜率','-x, x<0\nx^2, x>=0',
 '两段相接时，必有切线吗？',
 '把 P 拖到原点。左边是斜率 −1 的直线，右边是开口向上的抛物线。|让 h 为负，再切换到正数并逐次减半。左右极限分别为 −1、0，故原点不可导。|关闭割线，再打开导函数。观察原点处的两个空心点。',
 {x0:0,h:-1,deriv:true,spotlight:true});
examplesEN.calc.push(['Slopes at a join','Does a continuous join guarantee a tangent?',
 'Place P at the origin. A line with slope −1 joins an upward parabola.',
 'Compare negative and positive h as you halve the distance. The limiting slopes −1 and 0 disagree.',
 'Hide the secant and display the derivative. Look for the two open endpoints at x=0.']);
cal('area','在间断点拆分积分','x, x<0\nx+1, x>=0',
 '跳过一格的函数，积分怎样算？',
 '先把上限 b 吸附到 0。负半轴上的三角形给出 −2。|将 b 拖回 2。右段梯形面积是 4，所以有向积分是 2，几何面积是 6。|把分界点的等号移到左段。单个点的取值不改变这两个面积，但可能改变有限个矩形的和。',
 {lo:-2,hi:2,rect:false,spotlight:true,tool:'pick'});
examplesEN.calc.push(['Split an integral at a jump','How can you integrate across a jump?',
 'Snap the upper limit b to 0. The triangle below the axis contributes −2.',
 'Move b to 2. The right trapezoid adds 4, so the signed integral is 2 and the geometric area is 6.',
 'Assign the endpoint to the left branch. A single value cannot change the areas but can change a finite rectangle sum.']);
spatial('surface','山峰的等高线','4exp(-x^2/5-y^2/2)',
 '等高线越密，山坡越陡吗？',
 '点俯视，切换「颜色」「纯等高线」「颜色＋等高线」，图像的朝向保持不变。|在相同的高度差下，沿 y 方向到达下一条线的距离更短，所以这里沿 y 方向下降更快。|打开水平截面，改变截面高度，观察截线与对应高度等高线的关系。',
 {span:4,surfaceStyle:'both',mesh:false,density:'normal',height:2,spotlight:true});
examplesEN.space.push(['Contour lines on a hill','What does closer spacing tell you about slope?',
 'Switch to top view and compare Colour, Contours and Both. The camera stays in place.',
 'For equal height changes, the distance to the next contour is shorter on the y-axis. The drop along that axis is steeper.',
 'Enable a horizontal section. Vary its height and compare the section with the corresponding contour.']);
