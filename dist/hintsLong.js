'use strict';
addGuides(String.raw`
@h18l-17
1 1-2 从 B 向 AD 作垂线。先用 $45^\circ$ 确定高，再把目标角放到以 BD 为斜边的直角三角形中。~Drop the perpendicular from B to AD. Use the 45-degree angle to find its height and read the requested cosine in the right triangle with hypotenuse BD.
2 3-4 过 B 作 AD 的平行线，截取 DC 上的一段。将第一问求出的水平距离搬到新的直角三角形中。~Draw the parallel to AD through B. Carry the horizontal distance from part 1 to the right triangle cut from DC.
@h18l-19
1 1-2 用长、短半轴算出焦点。把竖直弦的横坐标固定，别漏掉 A 在横轴两侧的两种选择。~Find the focus from the semiaxes. Fix the abscissa of the chord and keep both choices for A.
2 3-6 水平弦单独判断。其余直线写成以 $y$ 为自变量的式子，把等角转化成两条斜率之和为 0，再用韦达定理。~Treat the horizontal chord separately. For the rest, express $x$ in terms of $y$, translate equal angles into opposite slopes and use the root relations.
@h18l-20
1 1-3 先写二项分布的概率，把组合数当常数。求导后只保留能改变符号的因子，检查峰值。~Write the binomial probability. Differentiate, keeping track of the factor that changes sign, and check the peak.
2 4-6 分开已支出的抽检费和剩余次品的赔偿。先求剩余次品数的期望，再把两个方案都换成总费用比较。~Separate inspection costs already paid from compensation for remaining defects. Use the expected defect count to compare total costs on the same basis.
@h18l-21
1 1-4 在 $x>0$ 上，把导数符号改写为水平线与 $x+1/x$ 高低的比较。分相离、相切、相交三种情形。~On $x>0$ compare the level $a$ with $x+1/x$. Distinguish no intersection, tangency and two intersections.
2 5-8 两个极值点的横坐标互为倒数，函数值又互为相反数。用一个变量表示割线斜率，将差化成从 1 起研究单调性的不等式。~The critical inputs are reciprocal and their values are opposite. Reduce the secant slope to one variable and study the difference starting at one.
@h18l-22
1 1 把 $\rho^2$ 和 $\rho\cos\theta$ 分别换成直角坐标量，配方读圆心和半径。~Replace the squared radius and horizontal projection by Cartesian expressions. Complete the square to read the centre and radius.
2 2-6 两条射线合计有三个交点，必有一支相切。分左右两支列关于 $|x|$ 的方程，除了判别式还要检查根为正。~Three intersections require tangency on one ray. Write a quadratic in $|x|$ for each ray. Check root signs as well as discriminants.
@h18l-23
1 1-2 先标绝对值内部的两个零点，分段去掉绝对值，再读出折线高于水平线的区间。~Split at the two sign changes. Remove the absolute values on each piece and read where the graph is above the level.
2 3-5 在给定正区间消去 $x$ 项，把剩余的绝对值拆成双边约束。靠近右端时区分“趋近”和“取到”。~Cancel the matching terms for positive inputs. Replace the remaining absolute value by two bounds and check whether the open endpoint is attained.
@h18w-17
1 1 分别代入 $n=1,2$ 求原数列前三项，再逐项除以序号。~Use $n=1,2$ to obtain the first three original terms, then divide each by its index.
2 2-3 把相邻两项都改写成 $b$ 的形式。用递推式说明任意一步的倍数关系，不能只看前三项。~Rewrite both neighbouring terms using $b$. Prove a constant ratio for every step of the recurrence.
3 4 先写出等比数列通项，再把先前除去的序号乘回来。~Write the geometric term, then restore the index factor you divided out.
@h18w-19
1 1 纵轴是频率除以组距，核对所有矩形的面积之和是否为 1。~Divide each relative frequency by the bin width. The rectangle areas should sum to one.
2 2 找到 $0.35$ 所在的一组。先加前面完整矩形的面积，再补上这一组左边的相应部分。~Locate the bin containing $0.35$. Sum full rectangles to the left, then add the relevant fraction of that bin.
3 3-4 用组中值乘频数算两个日均量，先作差，再按天数折算一年。~Multiply midpoints by frequencies to estimate both daily means. Subtract before scaling to a year.
@h18w-20
1 1-2 固定 $x=2$ 解出两种纵坐标，分别连到 B，写点斜式。~Fix $x=2$, solve for the two ordinates and join each possible point to B.
2 3-6 把割线写成 $x$ 关于 $y$ 的式子，用根的和与积化简两条斜率的和。最后确认两点都在 B 的同一侧。~Express $x$ in terms of $y$ and use the two root relations to simplify the sum of the slopes. Check that both endpoints are on the same side of B.
@h18w-21
1 1-2 极值点给出 $f'(2)=0$。解出参数后，用二阶导数判断一阶导数怎样变号。~Use $f'(2)=0$ to recover the parameter. Use the second derivative to check the sign change of the first.
2 3-6 这里只用第二问的新条件。固定 $x$ 后先找使函数值最小的参数，再研究临界参数所对应曲线的最低点。~Start afresh with the new condition. At fixed $x$ minimize over the parameter, then find the lowest point of the boundary curve.
@h19l-17
1 1-2 用正弦定理把所有正弦换成同一比例下的边长。展开平方，对照余弦定理找夹角。~Use the sine rule to replace the sines by proportional sides. Expand the square and compare with the cosine rule.
2 3-4 只求角的正弦，可以把 $c$ 归一化。用第一问的角和新条件消去一条边，筛去不合三角形条件的根。~Normalize $c$ because angles are scale invariant. Use part 1 and the new condition to eliminate a side, then check admissible roots.
@h19l-19
1 1-3 用横截距作参数。抛物线定义把焦半径之和转成两个横坐标的和，联立后用韦达定理求参数。~Use the horizontal intercept as parameter. Translate the sum of focal radii into a sum of abscissas and use the root relations.
2 4-6 向量比例在纵轴上仍成立，而 P 的纵坐标为 0。结合两根之和求纵向跨度，再用斜率还原弦长。~Project the division ratio onto the vertical axis where P has zero height. Use the root sum for vertical separation and the slope for chord length.
@h19l-20
1 1-3 要找的是导函数的极大值点。继续求导，先证明二阶导数严格递减，再看它在哪一段从正变负。~The maximum concerns the derivative. Show that the second derivative decreases strictly, then locate its sign change.
2 4-8 从 $f'(0)=0$ 出发，利用第一问划分原函数的单调区间。越过 $\pi/2$ 后再用正弦的上界控制远处的零点。~Start at $f'(0)=0$. Use part 1 to split the monotone regions of the original function. Beyond $\pi/2$, also apply the upper bound on sine.
@h19l-21
1 1 列出只有甲成功、只有乙成功、两人结果相同三种互斥事件，利用独立性分别计算。~Separate success by A alone, by B alone and matching outcomes. Use independence to assign the three probabilities.
2a 2-4 代入各得分概率，利用三项概率和为 1，移项得到两段相邻概率差的关系。用相邻两项的比验证等比性质。~Substitute the scoring probabilities. Use their sum of one to relate two neighbouring differences. Check that their ratio stays constant.
2b 5-7 把从 0 到 4 的四段概率差相加，用全部八段之和归一化。再对照双方成功率解释这套规则更容易选出谁。~Sum the first four increments and normalize by all eight. Compare the resulting preference with the two success rates.
@h19l-22
1 1-3 将 $x$ 与 $y/2$ 平方相加，消参后反查有限参数漏掉的点。直线只需换两个极坐标投影。~Square and add $x$ and $y/2$. Check for a missing point when the parameter is finite. Replace the two polar projections in the line.
2 4-5 用椭圆的三角参数表示点到直线的距离。把正弦和余弦合成一个波，再检查最低点是不是漏点。~Use a trigonometric point on the ellipse. Combine sine and cosine in the distance into one wave and verify the minimizing point was not excluded.
@h19l-23
1 1-2 借助 $abc=1$ 把每个倒数换成另外两个量的积。再尝试把两边的差写成平方和。~Use $abc=1$ to replace each reciprocal by a product. Express the difference between the sides as a sum of squares.
2 3-4 先对三个立方用均值不等式，再把每个两数之和同它们的几何平均数比较。检查等号条件能否同时满足。~Use AM–GM on the three cubes and again on each pair sum. Check simultaneous equality.
@h19w-17
1 1 分别在两个人群内部算满意比例，确认每个分母只对应本组。~Compute satisfaction within each group using its own group size.
2 2-4 在独立假设下先算四格期望数。比较观察数与期望数的差，最后把统计量与临界值比较。~Find the four expected counts under independence. Use deviations from those counts and compare the statistic with the critical value.
@h19w-18
1 1-2 首尾配对，用中间项表示前九项和。再由第三项到第五项的距离求公差。~Pair extremes to express the nine-term sum via the central term. Use the gap from the third to the fifth term for the difference.
2 3-4 保留公共条件给出的第五项关系，重新用 $a_1$ 表示公差。将不等式化为只含 $n$ 的式子，取正整数。~Keep only the shared fifth-term relation. Express the difference using $a_1$ and solve the resulting inequality for positive integer indices.
@h19w-20
1 1-2 二阶导数在区间中间变号，先判断一阶导数的增减，再利用端点和峰值数零点。~Use the second-derivative sign change to locate the rise and fall of the first derivative. Count its zeros from the endpoint and peak values.
2 3-6 代入右端点，先得到参数的必要限制。借第一问判断曲线最低在哪里，再证明这个限制足够。~Use the right endpoint for a necessary bound. Locate the minimum with part 1 and check sufficiency.
@h19w-21
1 1-3 圆心在弦的垂直平分线上。把到切线的距离与半径相等写成方程，注意可能存在两个圆心。~The centre lies on the perpendicular bisector. Equate the radius with the distance to the tangent, allowing two centres.
2 4-5 去掉 A 在特定直线上的限制，设动圆圆心为 $(x,y)$。先求它的轨迹，再试用焦点与准线的定义定位 P。~Release the initial restriction on A. Derive the locus of the moving centre and use the focus-directrix definition to locate P.
`);
addGuides(String.raw`
@h20l-17
1 1 将等差中项条件换成两倍中项等于两端之和，再用首项和公比表示各项。排除题目禁止的公比。~Double the arithmetic middle term and equate it to the sum of its neighbours. Express everything using the first term and ratio, then exclude the forbidden ratio.
2 2-4 先保留字母 $q$。把原和与乘上公比的和错开一位相减，中间会留下等比和，首尾两项要单独检查。~Keep $q$ symbolic. Subtract the shifted sum multiplied by $q$ to leave a geometric sum. Inspect the two ends separately.
@h20l-19
1 1 列清甲连胜时四场的对手。每场胜率相同，沿这条路径相乘。~List the opponents along the four-win path. Multiply the win probabilities along that path.
2 2-3 从两场后的负场数入手。先求恰好四场结束需要怎样的胜负组合，再取补事件。~Track each loss count after two games. Identify the sequence required to finish in four and take the complement.
3 4-6 丙在第二场才出场。先按这一场的胜负分支，记录丙还有几次失利机会，再利用全概率相加。~Branch on the third player's first appearance in game two. Track remaining losses allowed, then combine the conditional probabilities.
@h20l-20
1 1 写出三个顶点的坐标。注意两个向量的纵向分量方向相反，点积条件只剩一个未知量。~Write the three vertex coordinates. The two vertical components have opposite signs, leaving one unknown in the dot product.
2 2-6 用 P 的纵坐标作参数。两条割线各有一个已知交点，除去对应因子找 C、D。比较弦的不同位置，再用共线关系验证猜到的点。~Vary the ordinate of P. Remove the known root on each secant to find C and D. Guess the common point by comparing chords, then verify collinearity.
@h20l-21
1 1 固定参数后研究导数的单调性。先试原点，再看导数两侧的符号。~Fix the parameter and study the derivative as a monotone function. Test zero and compare the signs on both sides.
2 2-7 在 $x=0$ 单独验算。对正数分离参数，把恒成立化成求辅助函数的上界。求导后尝试提出 $x-2$，最后代回检查等号。~Check zero separately. For positive inputs isolate the parameter and find a supremum. Factor out $x-2$ after differentiating and verify equality in the original inequality.
@h20l-22
1 1 把两个坐标分别平方再相加。除了消去参数，还要说明参数能走遍所得曲线。~Square and add the coordinates. Check that the parameter traces the entire resulting curve.
2 2-6 两个四次幂都非负。用 $u=\sin^2t$ 把两坐标写成一个变量的式子，将极坐标直线化成普通方程后联立，只保留 $0\le u\le1$ 的解。~Use $u=\sin^2t$ to express both fourth powers. Convert the polar line, substitute and retain only roots in $[0,1]$.
@h20l-23
1 1 标出两个绝对值内部的零点。逐段判号写一次式，核对折点处左右高度是否相同。~Mark the two sign changes. Write the linear expression on each interval and check the heights on both sides at the joins.
2 2-5 将原图左移一个单位。把两图的所有折点排在同一条轴上，分段比较高度，严格不等式要去掉交点。~Shift the curve left by one. Sort the breakpoints of both graphs on one axis and compare heights on each piece, excluding equalities.
@h20w-17
1 1 在两个分厂各自的样本中，计算 A 级频数占本厂样本量的比例。~Divide the count of grade A by the sample size of each plant separately.
2 2-3 先把 D 级赔偿写成负收入，再对每一级扣除本厂成本。按频数求加权平均后作选择。~Treat compensation as negative revenue and deduct the plant cost from every grade. Compare the frequency-weighted profits.
@h20w-18
1 1-2 B 为钝角，余弦为负。用两边的比例和余弦定理解出邻边，再用夹角正弦求面积。~The given angle is obtuse. Use its negative cosine and the side ratio to get the adjacent lengths, then use its sine for the area.
2 3-4 只保留公共角 B。将 A 改写成 $30^\circ-C$，用和差公式化简，再由 C 所在的小区间筛解。~Keep only the common angle B. Replace A by $30^\circ-C$, expand and restrict C to its short interval.
@h20w-20
1 1 把 $a=1$ 代进导数，用指数曲线和水平线的交点分段。~Set $a=1$ in the derivative. Split at the intersection of the exponential and the horizontal line.
2 2-5 把零点变成过定点的直线与指数曲线的交点。先排查非正斜率，再考察正斜率下极小值何时低于 0。~Compare the exponential with a line through a fixed point. Check nonpositive slopes first, then determine when the positive-slope case gives a negative minimum.
@h20s-17
all 1-2 三个条件任选一个。先只用公共条件，由正弦定理得到边比，再用余弦定理确定三角形的形状。~Choose just one condition. First use the sine and cosine rules on the shared data to determine the shape.
1 3 已知一个边长乘积。用共同条件得到的边比把乘积改成含 $c^2$ 的式子，取正根。~Use the common ratio of sides to express the given product in terms of $c^2$, taking the positive root.
2 4 形状确定后 $\sin A$ 已知。用它求缩放后的长度，再确认边长能够实现。~The shape fixes $\sin A$. Solve for the scale and check the resulting length.
3 5 比较给出的 $c/b$ 与共同条件强制得到的比值。整体放大能改变这个比吗？~Compare the proposed $c/b$ with the ratio forced by the common data. Could changing scale affect it?
@h20s-18
1 1-2 从第三项分别向左、向右走一步，把相邻两项写成含 $q$ 的式子。用 $q>1$ 筛根后倒推首项。~Step one place either side of the third term to express its neighbours in $q$. Apply $q>1$ and recover the first term.
2 3-4 把交替符号也算进新数列的通项。相邻两个乘积相除时，两个因子的变化都要算进去。~Include the alternating sign in the new term. When dividing consecutive products account for both factors changing.
@h20s-19
1 1 将行列分界放在两个上限处。框出同时满足条件的格子，累加后除以总天数。~Draw the two threshold lines. Sum the cells satisfying both conditions and divide by the total number of days.
2 2-4 依照是否越过各自界限重新合并成四格，先核对边际合计，再将检验值与题给临界值比较。~Regroup by whether each threshold is exceeded. Check the margins of the four cells before comparing the statistic with its critical value.
@h20s-21
1 1-2 先求切点高度和斜率，再求切线与两坐标轴的截距。面积用两截距绝对值的乘积的一半。~Find the point and slope first. Compute the two intercepts and take half the product of their magnitudes.
2 3-6 先从 $x=1$ 找必要条件。固定 $x$ 考察参数增大时函数值的变化，把充分性归结到边界参数的最小值。~Get a necessary bound at $x=1$. Study how the value changes with the parameter for fixed $x$, then minimize at the boundary parameter.
@h20s-22
1 1 用离心率的平方确定半轴平方比，代入 A 的坐标确定整体大小。~Use the squared eccentricity for the ratio of squared semiaxes, then fix the scale with A.
2 2-6 以 A 为新原点，沿 AD 和它的垂线表示弦端点。把直角条件变成两个参数的乘积关系，对垂足坐标配方找圆心。~Use A as origin and resolve the chord along AD and its perpendicular. The right angle fixes a product of parameters. Complete squares in the foot coordinates to find the centre.
@h21-17
1 1 把连续两次递推合并，观察偶数项每次增加多少。用最初两个偶数项核对通项的起点。~Combine two successive updates. Find the increment between even terms and check the first two even indices.
2 2-3 从每个偶数项退回到前一个奇数项。把前 20 项两两分组，注意组数和项数不同。~Recover each preceding odd term from the even one. Sum the first twenty terms in pairs, counting groups rather than individual terms.
@h21-18
1 1-2 按先答 A 的规则画树，首题错误时立即停止。沿每条路径相乘，检查所有得分的概率之和为 1。~Draw a tree starting with A. Stop after a wrong first answer. Multiply along each path and check that the probabilities sum to one.
2 3-4 交换先后次序，重画得分分布。比较两种策略的加权平均分，别只比较满分的机会。~Reverse the order, rebuild the score distribution and compare expected scores, including partial credit.
@h21-19
1 1 用正弦定理把 $\sin C/\sin B$ 换成边长的比，再代入 $b^2=ac$。~Use the sine rule to convert $\sin C/\sin B$ into a side ratio and substitute $b^2=ac$.
2 2-5 利用相似缩放令 $AC=3$。第一问固定了 BD，写出距离关系后消去点 B 的坐标，剔除退化三角形。~Scale the triangle to $AC=3$. Use the fixed BD from part 1 to eliminate the coordinates of B. Discard degenerate solutions.
@h21-21
1 1 先看距离差的正负，确定是双曲线的哪一支。用给定的差和两个焦点计算半轴。~Use the sign of the distance difference to choose a branch. Obtain the semiaxes from the difference and the foci.
2 2-6 以 T 为基点、水平增量为参数，对每条割线计算两个距离的乘积。相等后消去公共因子，利用斜率不同化简。~Measure horizontal displacements from T on each secant. Equate the distance products and cancel common factors using the distinct slopes.
@h21-22
1 1 先标出对数的定义域。乘积求导后化简，在数轴上画出导数符号。~Mark the logarithm domain. Apply the product rule, simplify and draw the derivative sign chart.
2 2-7 把条件除以 $ab$，令 $u=1/a,v=1/b$，转成函数图上的两个等高点。下界看左点关于 1 的反射，上界用函数值比较右点与 $e$ 之间的距离。~Divide by $ab$ and use $u=1/a,v=1/b$ to get equal heights. Compare the right point with the two candidate locations $2-u$ and $e-u$.
@h22-17
1 1-3 等差数列是比值。先写出 $S_n/a_n$ 的通项，再用相邻两和之差得到相邻项的比，逐项相乘。~The ratio is arithmetic. Write its general term and difference consecutive sums to obtain a ratio of adjacent terms. Multiply these ratios.
2 4 把通项的倒数拆成相邻分式之差。相加时保留最后一个负项，严格小于就从这里来。~Split each reciprocal into a difference of consecutive fractions. Keep the last negative term when telescoping to obtain a strict bound.
@h22-18
1 1-2 先把右边化成正切，左边用半角关系化简。结合角的范围确定关系，再代入 C 的给定值。~Simplify the right side to a tangent and use a half-angle identity on the left. Resolve the angle ranges before inserting C.
2 3-5 放开第一问给定的 C。用正弦定理把边长比换成角的式子，整理成两个正项的和，再检查等号对应的角在范围内。~Release the first condition on C. Convert side ratios into sines and reduce to a sum of positive terms. Verify that the equality angle is admissible.
@h22-20
1 1 先核对两行、两列的合计。将四格数据代入检验统计量，按题设的 1% 临界值判断。~Check row and column totals, then compare the four-cell statistic with the given one-percent threshold.
2a 2-3 用四格联合概率展开条件概率，先按列约分再改成按行作比，找出相同的交叉乘积。~Expand in the four joint probabilities. Cancel by columns, regroup by rows and identify the same cross product.
2b 4 估计时按病例组和对照组分别选分母。先求两个组内频率，再代入刚证明的比值式。~Use each sampling group as its own denominator. Estimate the two within-group frequencies and substitute into the ratio just proved.
@h22-21
1 1-3 先用 A 求双曲线参数。将两条过 A 的直线斜率写成 $k,-k$，分别去掉已知交点，计算 PQ 的斜率。~Find the hyperbola parameter from A. Use $k,-k$ for the slopes, remove the known intersection and compute the slope of PQ.
2 4-6 夹角正切给出候选斜率。平方可能增加根，结合两条射线的点积检查角的锐钝，再由两个向量求面积。~Solve for candidate slopes from the angle tangent. Use the ray dot product to check for extraneous roots before finding the area.
@h22-22
1 1-2 两个函数都要能取到最小值，先限制参数符号。把各自的极小值写出，用单调性说明相等条件的解唯一。~First require attained minima for both functions. Express each minimum and use monotonicity to prove uniqueness of the equality parameter.
2 3-6 先找两条曲线的公共点，再通过指数与对数互为反函数的关系配出另外两个等高点。检验它们的间距和交点总数。~Locate a shared point, then pair two further points at its height using the inverse relation of exponential and logarithm. Verify the spacing and the total number of points.
`);
addGuides(String.raw`
@h23-17
1 1-2 先把角的倍数关系代入内角和。再把 $\sin B$ 写成 $\sin(A+C)$，展开后确定 A 的正弦与余弦之比。~Combine the angle relation with their sum. Expand $\sin B=\sin(A+C)$ to determine the ratio of sine and cosine of A.
2 3-4 AB 已知，用正弦定理先找 AC。过 C 向 AB 作高，使用第一问的正弦把 AC 投影到垂直方向。~Use the sine rule with AB to obtain AC. Drop the altitude from C and use the sine from part 1 for the vertical projection.
@h23-19
1 1-2 由 $f'(x)=ae^x-1$ 看参数的符号。先判断导数能否为零，再找两侧的增减方向。~In $f'(x)=ae^x-1$, first check the sign of the parameter. Decide whether the derivative can vanish and test both sides.
2 3-6 分两次找最小值。先固定 $a$，用第一问找到最低点。再把最低点与目标下界的差当作 $a$ 的函数来研究。~Minimize twice. For fixed $a$ use part 1 to find the lowest point. Then minimize its gap from the proposed bound as a function of $a$.
@h23-20
1 1-2 用首项和公差改写三个相邻项，从第一条关系消去首项。算出两个前三项和后，记得按 $d>1$ 筛根。~Write the first three terms using the first term and common difference. Eliminate the first term, use both sums and keep $d>1$.
2 3-5 第二问另起条件。两个一次式的乘积是 $n(n+1)$，按两个零点分配因子。再用 99 项的平均值就是第 50 项。~Start with the new assumptions. The two linear terms multiply to $n(n+1)$. Assign the two roots in both ways and use the middle term of each 99-term sum.
@h23-21
1 1 画出第二投轮到乙的两条路径，分别从甲先投和乙先投入手。~Trace both paths to the second shot belonging to B, one from each starting player.
2 2-4 把第 $i$ 投轮到甲的概率记成 $p_i$，按命中和交接列递推式。减去递推的不动点后看相邻项的比。~Condition on a hit or a change of player to get a recurrence for $p_i$. Subtract its fixed point to uncover a geometric progression.
3 5 每一投只记录是否轮到甲，用 0 或 1 表示。次数是这些量的和，所以可把第二问的概率逐项相加。~Use a zero-one indicator for each turn. The total count is their sum, so add the probabilities from part 2.
@h23-22
1 1 从 P 向横轴作垂线。将垂线段长度与 PF 相等写成平方关系，观察哪一项能消掉。~Drop a perpendicular to the axis. Square the equality of its length and PF and identify the cancelling terms.
2 2-6 取连续三个顶点，借抛物线把两条弦的斜率写成端点横坐标之和。比较水平投影和实际边长，求下界时检查取等会不会让边长为零。~Choose three consecutive vertices. Express secant slopes as sums of abscissas. Bound lengths by horizontal projections and check whether equality would collapse a side.
@h24-15
1 1-2 将平方关系与余弦定理比较，先找 C。再由正弦和余弦之间的条件确定 B。~Compare the squared sides with the cosine rule to find C, then use the sine-cosine relation to obtain B.
2 3-4 角已经固定，用正弦定理把与面积有关的另一条边写成 $c$ 的倍数，再用夹角求面积。~With the angles fixed, express the other side as a multiple of $c$ using the sine rule, then use the area with the included angle.
@h24-16
1 1 A 恰在纵轴上，先定短半轴。代入 P 求长半轴，再由 $e^2=1-b^2/a^2$ 计算。~A lies on the vertical axis, fixing the minor semiaxis. Substitute P for the major semiaxis and use $e^2=1-b^2/a^2$.
2 2-5 取 AP 为固定底边。等面积意味着 B 在两条平行线之一上。筛掉与椭圆不相交的一侧，再逐个连接 P 和剩余交点，留意竖直线。~Use AP as a fixed base. The height condition places B on one of two parallels. Discard the line missing the ellipse and join the remaining points to P, including a possible vertical line.
@h24-18
1 1-2 先确定对数的定义域。把导数写成常数 $a$ 加一个正分式，看分母何时最大。~Find the log domain. Write the derivative as $a$ plus a positive fraction and maximize its denominator.
2 3 观察定义域关于 1 对称。把 $x$ 换成 $2-x$ 后两式相加，看哪些项成对抵消。~Reflect the input about one. Add the expressions at $x$ and $2-x$ and check which terms cancel.
3 4-7 用连续性确定分界点的函数值，再用中心对称只看右半段。令 $t=x-1$，研究导数因子在 $t$ 接近 0 时和整个区间上的符号。~Use continuity to fix the boundary value and symmetry to work on the right half. Put $t=x-1$ and inspect the derivative factor near zero and over the full interval.
@h24-19
1 1 公差非零，四个数能否成等差只看下标。从 6 个位置中选 4 个等距下标，先限制最大步长。~Nonzero difference lets you work with indices. Bound the step size for four equally spaced positions among six.
2 2-3 先单独处理最小情形的前 14 项。删掉指定两项后，试按模 3 的余数分组，后续部分每四项接成一组。~Start with the first fourteen positions. After the two deletions, group by residues modulo three. Append consecutive blocks of four.
3 4-8 只需给出足够多的可分对。先数删后各段长度均为 4 的倍数的情形，再用第二问的分组方法补一类不重叠的构造。~A lower bound suffices. Count deletions leaving runs of lengths divisible by four, then extend the construction from part 2 to a disjoint second family.
@h25-15
1 1 条件指定的是检查异常。先只看异常这一列，再找其中患病者所占的比例。~Condition on an abnormal test. Restrict the denominator to that column before counting affected people.
2 2-3 回到完整四格表，先核对合计。按独立假设计算统计量，再与题目给出的临界值相比较。~Return to the full table. Verify the margins and compute the independence statistic before comparing with the supplied threshold.
@h25-16
1 1 两边同乘 $n(n+1)$，让相邻两项前面的系数恰好等于各自的下标。将它们移到同一边看差。~Multiply by $n(n+1)$ so each term is weighted by its index. Move them to one side and inspect the difference.
2 2-4 多项式逐项求导产生的系数就是第一问的数列。代入 $-2$，再将所得和乘以 $-2$ 错位相减，留意末项。~Termwise differentiation produces the sequence from part 1. Substitute $-2$, shift the sum by multiplying by $-2$ and subtract, keeping the last term.
@h25-18
1 1 离心率给出半轴比，AB 给出半轴平方和。结合上下顶点、左右顶点的位置列两式。~Use eccentricity to fix the semiaxis ratio and the segment AB to fix the sum of their squares.
2a 2 R 在射线 AP 上，先把 $\vec{AR}$ 写成 $\vec{AP}$ 的正倍数。由距离乘积定倍数，最后加回 A 的位置向量。~R is on ray AP. Express AR as a positive multiple of AP. Find the scale from the distance product and add back the position of A.
2b 3-6 把 R 代回斜率条件，求出 P 的圆轨迹。固定 Q 沿圆心连线找最远的 P，再让 Q 在椭圆上运动。检查等号时 P 是否避开纵轴。~The slope condition gives a circle for P. For fixed Q extend the radius away from Q, then optimize as Q moves on the ellipse. Verify that the maximizing P is off the vertical axis.
@h25-19
1 1-3 求导后做和差化积。利用区间固定一个因子的符号，靠另一个因子的零点分段，再与端点一起比较。~Factor the derivative using sum-to-product. One factor keeps its sign on the interval. Find the zeros of the other and compare with the endpoints.
2 4-5 画出水平线 $y=\cos\theta$。比较余弦曲线严格高于它的开区间长度和题中闭区间长度，关键在两个端点。~Draw the level $\cos\theta$. Compare the length of each open interval above it with the closed interval in the question. Consider its endpoints carefully.
3 6-11 先用第二问为任意相位找一个足够高的函数值，得到共同下界。再选定相位，令 $u=\cos x$，在整个 $[-1,1]$ 上验证这个界能取到。~Use part 2 to obtain a common lower bound for the peak at any phase. Choose a phase and set $u=\cos x$ to verify attainability over all of $[-1,1]$.
@h26-16
1 1-2 先利用角 B 及其邻边求 AC。三边齐全后，第二次使用余弦定理求角 A 的余弦。~Use the sides enclosing B to obtain AC. Apply the cosine rule again with all three sides to find the cosine of A.
2 3-5 以 A 为原点、AC 为横轴。D 在 BA 的延长线上，E 在过 A 的垂线上。用 DE 的方向和已知长度确定它的水平、竖直分量。~Use A as origin and AC as the horizontal axis. Locate D on the extension of BA and E on the perpendicular through A. Resolve DE using its length and direction.
@h26-17
1 1-2 逐次区分首次投中和到达投篮上限。到了最后一次，无论命中与否，实际次数都相同。~Distinguish stopping on a hit from reaching the cap. At the last allowed attempt, either outcome gives the same count.
2a 3 在 $k<N$ 时，实际投篮次数超过 $k$ 等价于前 $k$ 次全部投失。将这几个独立事件的概率相乘。~When $k<N$, more than $k$ attempts means missing the first $k$ shots. Multiply their probabilities by independence.
2b 4 两个尾事件有包含关系，用条件概率的比消去开头那 $k$ 次。检查 $k+m$ 没有达到强制停止的上限。~The two tail events are nested. Cancel the first $k$ trials in the conditional probability, checking that $k+m$ stays below the cap.
@h26-18
1 1 左焦点给出 $c$，用 $e=c/a$ 反求长半轴。再由椭圆的半轴关系求短半轴。~Read $c$ from the left focus and use $e=c/a$ to recover the major semiaxis. Then find the minor one.
2a 2-8 先用中心对称和等高三角形把面积比变成 $PF:FQ$。以 F 为原点记横向位移，借韦达定理把分点比转成斜率条件。~Use central symmetry and equal altitudes to get $PF:FQ$. Measure horizontal displacements from F and use the root relations to determine the slope.
2b 9-11 解除面积限制。把 P、Q 所满足的椭圆方程相减，利用 R 与 P 的对称关系求两条弦斜率的乘积。将夹角正切写成两正数之和。~Release the area constraint. Subtract the ellipse equations at P and Q and use the symmetry of P and R to relate the chord slopes. Express the tangent as a sum of two positive terms.
@h26-19
1 1-2 画过起点的水平线，先找曲线上比它高的终点。把终点横坐标减去起点横坐标，才是所求位移。~Find the endpoints lying above the starting height. Subtract the initial abscissa to get displacements.
2 3-7 只用第二问的奇性补出原点与右支，分别写出正、负起点的位移集合。按同号、异号检查包含方向。~Use odd symmetry to complete the graph for part 2. Find displacement sets from negative and positive inputs, then check inclusion for like and unlike signs.
3a 8-9 放下奇函数条件。反设 $f(0)<1$，在负半轴找一个高度超过原点的点。从该点和从原点做相同的小幅右移，检查集合包含关系。~Drop odd symmetry. If $f(0)<1$, find a point on the left above the origin. Test the same small right shift from both points against the inclusion.
3b 10-12 先把正半轴上靠近 0 的函数值限制在非正范围，再把限制推广到任意正数。最后对 $0<x<y$ 取位移 $y-x$，把负半轴上的上升传到正半轴。~Control the right-hand values near zero first, then extend the nonpositive bound to all positive inputs. For $0<x<y$ use the shift $y-x$ to transfer a rise from the negative side.
`);
addGuides(String.raw`
@h25-19（1）
1 1-3 对两个余弦分别求导，做和差化积。将符合区间的驻点、两个端点放在一起比较函数值。~Differentiate the two cosines and use sum-to-product. Compare the interior critical values with both endpoints.
@h25-19（3）
3 1-6 先对任意相位利用第二问的区间结论，给出上界不能再低的理由。再选具体相位，在完整周期上验证。~Use the interval result from part 2 to force a bound for any phase. Then choose a specific phase and verify it over a full period.
@h24-16（1）
1 1-4 从纵轴顶点读出短半轴，利用另一个点固定长半轴，再取半焦距与长半轴的比。~Use the vertex to find the minor semiaxis, the other point to find the major semiaxis and the focal distance to form their eccentricity ratio.
@h24-16（2）
2 1-6 固定 AP 后，面积条件只限制 B 到 AP 的距离。画两条平行线与椭圆相交，逐点连回 P，检查竖直方向。~For fixed AP, the area fixes the distance from B to AP. Intersect the two parallels with the ellipse, then connect each candidate back to P and check the vertical case.
@h23-19（1）
1 1-3 先按 $a$ 的符号讨论导数能否为零。对可取零的一类，再结合指数函数的单调性给出两侧的变化方向。~Separate parameter signs according to whether the derivative can vanish. Where a zero exists, use exponential monotonicity to find the signs on both sides.
@h23-19（2）
2 1-5 不等式涉及两个变量。先在给定参数下找函数最低点，再研究最低点与目标之间的差随参数的变化。~Minimize over the input at fixed parameter. Then study how the gap above the proposed bound depends on the parameter.
@h20a-22（1）
1 1-4 利用基本三角恒等式消参。转动参数绕行一周，核对代数方程包含的点是否都能达到。~Eliminate the parameter using the basic trigonometric identity. Trace one turn to check coverage of the Cartesian locus.
@h20a-22（2）
2 1-5 利用非负性开平方降次。把直线的两个极径投影换成 $x,y$，再引入取值在 $[0,1]$ 的参数，避免多算根。~Use nonnegativity to take square roots. Convert the polar projections to Cartesian coordinates and restrict the new parameter to the unit interval.
@h20b-22（1）
1 1-5 第一条曲线用平方和，第二条用平方差。分别检查坐标范围和参数能否反解，别把线段画成整条直线。~Add squares in the first formula and use a difference of squares in the second. Check ranges and reverse substitution to distinguish a segment from a full line.
@h20b-22（2）
2 1-5 先在线段范围内求出 P。圆心在横轴上，且到 P 和原点的距离相同，由此先定直角坐标方程再换成极坐标。~Find P on the segment. The centre is on the horizontal axis and equally distant from P and the origin. Determine the circle before changing coordinates.
@g25-17
0 1-5 将被积函数拆成一次分母和二次分母两项，二次项分子再分成分母导数的倍数与常数。配方后分别寻找对数与反正切。~Use partial fractions. Write the linear numerator over the quadratic as a multiple of its derivative plus a constant. Complete the square for logarithms and arctangents.
@g24-17
0 1-5 固定 $y$ 后对 $x$ 积分。观察分子和根号内二次式导数的关系，利用圆弧边界简化下限，再处理剩下的单积分。~Integrate in $x$ at fixed $y$. Relate the numerator to the derivative inside the radical, simplify the circular endpoint and evaluate the remaining integral.
@g24-18（1）
1 1-4 固定一个自变量，沿另一个方向取截线切向量。用两条切向量找法向量，再把给定点代入平面方程。~Take tangent vectors to the two coordinate sections. Use them to find a normal and pass the plane through the given point.
@g23-19（1）
1 1-4 把无穷端先截在 $R$，用倒数换元把远处压到有限区间。改变积分限时检查负号，最后取极限。~Cut off the integral at $R$. Use a reciprocal substitution, track the reversed limits and then pass to the limit.
@g23-20
0 1-5 两条射线先定角度。将两条边界化为极坐标，比较同一方向上两极径的比。记得面积元带有 $r$。~Read the angles from the rays and express both boundaries in polar coordinates. Compare the radii along the same ray and include the polar area factor.
@g26-19
0 1-6 先解两个偏导同时为零的方程。不同方向的截面可以排除鞍点处的极值，剩余驻点还要用二阶充分条件确认。~Solve for the simultaneous gradient zeros. Opposite behaviour in two sections rules out an extremum. Classify the remaining point using the second derivative test.
`);
