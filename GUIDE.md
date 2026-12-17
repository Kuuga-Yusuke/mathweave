# 数境 · 数学可视化实验室

**MathWeave 1.9.6**　[English guide](#mathweave-in-english)

离线包解压后双击 **数境-数学实验室.html**。使用源码时，用浏览器打开 **dist/index.html**。公式解析、绘图、中英切换和作答均在本机完成，无需注册、安装或联网。只有主动点击「核对原题」等来源链接时才会浏览外部网站。

- 右上方点 **EN** 进入英文版，点 **中文** 切回。语言偏好会保存在当前浏览器。切换时保留画布、参数、当前题目和公式输入。
- 进入 **示例库 → LaTeX 试绘卡** 即可整组载入。也可把 **数境-LaTeX试绘卡.html** 和主网页放在同一个文件夹，保留两个文件名。独立卡片页可以搜索中英文标题、复制公式、查看参考图、记录进度，再点「载入绘图」打开主网页。
- 练习和作品保存在当前浏览器。换设备、移动文件或清除缓存前，可先从「导出」保存 JSON 作品，再在另一台设备载入。作品文件只保存当前实验，答题历史和试绘卡进度各自独立。离线文件的存储权限和隔离方式取决于浏览器。
- 英文题目、推导、图注和提示按同一数学条件编写，保留试卷和题号。英文为教学译文。查看原题的链接指向中文来源。

## 1.9.2 解析几何画板

**载入课堂画板后**，点 **仅视角** 或按 **0** 回到文件里的视角，保留作图和调参。点 **还原** 恢复载入时的图形、参数和视角，可撤销。另存作品只包含当前画板，打开另存的文件后以它为还原起点。

### 按条件作图，再用手调图

- 快捷添加椭圆、双曲线时中心在原点，抛物线的顶点在原点。点画板列表中的方程，或点参数区上方的大公式，改写后按 **Enter** 或点勾号应用。按 **Esc** 取消。输入未完成或有误时，原图保留。锁定图形需先解锁，绑定线需先解除绑定。
- 试试 **按参数作图 → 圆 → 三点定圆**。在 **按原参数** 下，拖动圆心会同时平移三个点。切换到 **自由调整** 可拖圆心或半径端点。点 **三点定圆** 返回，三个点会随新圆心和半径更新。两焦点与离心率作出的椭圆也可这样平移和切换。自由调整时，拖焦点会沿焦轴移动，另一焦点保持对称。若两焦点重合，需先将曲线调回原作图条件允许的形状。
- 选中抛物线，**镜像开口** 保持顶点不动并反转方向。**关于 x 轴** 或 **关于 y 轴** 会把顶点、焦点和曲线一起反射。
- 用数值框右侧箭头或键盘 **↑ / ↓** 调整到相邻整数。比如 3.6 上调到 4，下调到 3。对于离心率等受限参数，整数越界时按小步长调整。直接输入仍可用分数、根号或 `pi`。
- 选择 **按参数作图 → 直线 → 水平线** 或 **竖直线**。选中直线后，沿 y 轴拖水平线的截距点，沿 x 轴拖竖直线的截距点。拖动两点式直线的一端可绕另一端转动，接近水平或竖直时自动吸附，参数面板随方向切换。按住 **Alt** 可暂时取消吸附。

### 一条直线跟随两个点

1. 载入[定点、交点与弦中点](boards/mixed-points.json)。拖动橙色割线 AB 的控制点。紫色直线经过定点 P 和交点 A，虚线经过圆心 O 和弦中点 M。观察量角器。把截距调到 0，O 和 M 重合，无法确定唯一的直线。把截距调回 1.5，OM 恢复。
2. 新建直线时，打开 **吸附**，选 **画直线**。依次点选两个特殊点，或从一个点拖到另一个点。可以组合定点、交点、圆心、中心、焦点、顶点、弦中点、圆的弧中点等。吸附到曲线上普通位置或整数刻度时，画出的直线不会自动跟随曲线。按住 **Alt** 可临时跳过吸附。
3. 选中已有直线，点 **绑定两点**。程序会尝试使用已有的两个端点或线上两个明确的点，其他情况请依次点选高亮点。已过一个定点时点 **绑定另一点**。可以用绑定线的交点继续作图，依赖于当前直线的点不会参与选择。
4. 多个特殊点在同一位置时，选中绑定线，在侧栏切换要跟随的对象。例如，直径的中点与圆心重合。分别选 **弦中点** 和 **圆心**，平移割线，比较结果。想换一对点，选 **重选两点**。按 **Esc** 可取消点选。
5. 载入[圆和椭圆的公共弦](boards/bound-intersections.json)。拖动圆心直到两图形相离，直线暂停显示。两点再次出现且不重合，直线恢复。隐藏原图形仍保留绑定。**解除绑定** 或删除来源图形会让直线留在最后一次有效的位置。

### 用动点验证课本定义

选中曲线，点 **课本定义**。拖动 P 或播放动点滑块，在画布和侧栏对照距离与数值。可独立开关 **焦距** 和 **半轴**。

| 图形 | 动点 P 满足的关系 | 建议操作 |
| --- | --- | --- |
| 椭圆 | `PF₁ + PF₂ = 2a > 2c` | 在[椭圆的定义](boards/ellipse-definition.json)中把长半轴改成 5，短半轴保留 3。距离和为 10，焦距为 8。 |
| 双曲线 | `PF₁ − PF₂` 的绝对值为 `2a`，小于焦距 `2c` | 切换到另一支，观察差的符号和绝对值。 |
| 抛物线 | `PF = PH`，H 是 P 到准线的垂足 | 反转开口，比较焦点和准线的位置。 |
| 圆 | `PO = R` | 拖动 P，比较不同方向的半径。 |

### 让割线和两条连线一起动

1. 在 **真题** 中打开 **2018 年全国Ⅰ卷理科第 19 题**，点 **转动焦点弦**。也可从下面的画板列表直接打开这个例子。已知椭圆 $x^2/2+y^2=1$、右焦点 $F(1,0)$ 和定点 $M(2,0)$。
2. 拖动交点 A、B 中的任意一个，或直接输入割线斜率。倾角滑块旁有播放键。先把 **角度** 关掉，请学生猜 $\angle OMA$ 与 $\angle OMB$ 的关系，再打开核对。
3. 选 **竖直**，割线为 $x=1$，两个交点的纵坐标是 $\pm\sqrt{2}/2$。选 **水平**，两条连线重合，两角都为零。其他位置可用 $x=1+ky$ 表示割线，这里的 k 是横坐标对纵坐标的变化率。点 **看原题** 回到证明。
4. 自己出题时，画一条与圆、椭圆、双曲线或抛物线交于两点的直线，在弦长旁点 **联动连线**。有一个可用定点时直接连接，多个时选择对应的点。没有定点时，填坐标或点 **在图上选定点**，靠近特殊点、坐标轴或整数位置可吸附。选中定点后点 **连接两个交点** 也能开始。联动线在列表里只占一行，可调样式、隐藏、删除或切到 **只看线段**。
5. 试着让割线相切再相离。相切时只画一条连线，无实交点时暂停绘制，重新相交后自动恢复。定点与某个交点重合时，这一条直线无法确定。隐藏定点会保留连线。删除构造所需的对象会同时移除相应的联动线，一次撤销可以全部恢复。
6. 打开[双曲线与三角形](boards/hyperbola-triangle.json)。**只看线段** 收起 MA、MB 的延长线，**只看三角形** 还将割线裁成 AB，并暂时隐藏原曲线。用眼睛按钮分别显示或隐藏曲线、割线、两条联动线，或只隐藏 MA、MB 中的一条。**标出联动线方程** 可单独开关两条连线的方程。选 **完整直线** 恢复延长部分。

### 从题干开始

离线包的 `boards` 文件夹里有十份课堂画板。点 **导出 → 打开作品文件**，任选一份开始。

| 课堂主题 | 画板 |
| --- | --- |
| 观察曲线 | [含参圆](boards/circle-family.json) · [椭圆的定义](boards/ellipse-definition.json) · [圆和椭圆的公共弦](boards/bound-intersections.json) |
| 测量与标注 | [弦和弧的中点](boards/chord.json) · [直线夹角与倾角](boards/angles.json) · [四类标注与精确弦长](boards/labels.json) |
| 联动连线 | [自由割线](boards/linked-secants.json) · [2018 焦点弦](boards/focal-chord.json) · [双曲线与三角形](boards/hyperbola-triangle.json) · [定点、交点与弦中点](boards/mixed-points.json) |

1. 点 **输入方程**。可以粘贴普通数学写法或 LaTeX，写等式两边，也可以只写等于零的左边。**Shift + Enter** 换行，最多一次 12 条。**添加并绘制** 会保留画板上的其他图形，**单独绘制** 会替换当前画板，按撤销可恢复。每张画板最多 48 个对象。
2. 试着输入 `x²+y²+2ax−4ay−10a=0`。拖动 a，或点播放。配方得到 `(x+a)²+(y−2a)²=5a²+10a`。圆心为 `(−a, 2a)`，半径平方必须大于零。在 −2 和 0 处各退化为一点，两者之间无实点。一个自由字母且半径平方可展开为至多二次多项式时，面板可给出临界值和范围。
3. 选择画布中的图形或侧栏条目切换对象。交叠处连续点选可轮换。图形名称旁的下拉框可换表达式，参数滑块随之改变。含参原式切换后可以按当前数值探索另一种形式，再选 **原式与参数** 恢复原来的参数族。画板上不同对象的同名字母分别调整。
4. 在 **函数绘图 → 隐式曲线** 里点 **加入解析几何画板**，带入当前曲线、等值高度及已有辅助直线。已识别的无字母圆锥曲线会直接转换为几何参数。点选画板对象后也可以送回隐式绘图，或查看参数式、极坐标表示。

### 直接操作点和标签

- 点快捷栏的 **定点**，填入名称和一对坐标，或点 **图上取点**。支持把 `P（√2，3/2）` 粘贴到坐标格中。选中定点后点 **过此点画直线**，再选一点。移动定点，直线随之改变。只经过一个定点时，调整斜率仍会经过它。点眼睛隐藏定点，点 **解除绑定** 可独立调整直线。参数框的 **填入定点坐标** 只复制当前数值。
- 在普通画板上双击圆心、焦点、顶点、定点或给定点，填入新坐标。灰色坐标由轴方向决定。改圆心会平移整个圆。快捷添加的椭圆和双曲线可以选择横向或竖向，沿轴拖动焦点，保持中心和离心率，另一焦点对称移动。接近整数刻度时会短暂停住。按住 Alt 暂停吸附。由给定点构造的曲线会依照原条件重算。
- 点图上的标签或侧栏 **点名**，把交点或特殊点改成 A、B、P 等。拖动标签可避开图线。点 **还原此标签位置** 或 **全部自动排布** 恢复。改名和位置随作品保存。由其他图形决定的交点应通过调整原图形移动。
- 点选对象后按 **Delete** 删除，**撤销** 可恢复。输入文字时 Delete 只编辑文字。**作切线** 会保留已画的直线。

### 已知条件不同，画法也可以不同

点 **按参数作图**，先选图形，再选已知条件。输入框支持 `1/3`、`√2` 和 `pi`。预览正确后点 **添加到画板**。想先放一个图形再修改，直接点顶部的图形名即可。

| 图形 | 可用条件 | 可以讨论的问题 |
| --- | --- | --- |
| 直线 | 两点、点斜式、斜截式、一般式、截距式、一点与倾角、水平线或竖直线 | 两点的横坐标相等时，为什么斜率不存在？ |
| 圆 | 圆心与半径、直径端点、三个不共线的点或一般式 | 三点共线时，两条垂直平分线还有交点吗？ |
| 椭圆和双曲线 | 中心与半轴、半轴与离心率、两焦点与离心率、焦点和准线与离心率、两焦点与定长、两焦点与一点或一般二次式 | 距离和要大于焦点间距。距离差的绝对值要大于零且小于焦点间距。 |
| 抛物线 | 顶点与焦距参数、顶点与焦点、焦点与准线或一般二次式 | 此处 p 是顶点到焦点的距离，局部方程为 `v²=4pu`。 |
| 五点定曲线 | 输入五对坐标。由实际解判定类型 | 重复点、共线点或退化二次式可能无法确定唯一的非退化圆锥曲线。 |

- **焦点、准线与离心率** 可用同一组条件比较三种曲线。焦点不在准线上时，0 < e < 1 是椭圆，e = 1 是抛物线，e > 1 是双曲线。
- **绘图调整** 可选对象、颜色、线宽、实线、虚线、点线和点划线。打开图形方程或中心、焦点坐标可直接标在图上。画布下方 **点名、交点坐标、特殊点坐标、顶点坐标、弦长、角度** 各管一类。新画板默认隐藏交点坐标、顶点坐标、弦长和角度。关闭坐标仍可保留点名。侧栏计算、点和曲线仍保留。
- **画直线** 可以点两次，也可以按住拖动。按 Esc 放弃第一点。点 **调直线** 后拖动控制点。靠近普通曲线、直线时轻吸附，特殊点和相切方向优先。按住 Alt 临时绕开吸附。磁铁关闭全部吸附。**绘图调整** 中也可单独关掉轻吸附。
- **量角器** 里选择两条直线或坐标轴，也可点 **点选两线** 再依次点图。垂直时显示 90°，平行或重合时夹角为 0°。点 **看补角** 比较另一个角。倾角从 x 轴正向逆时针量起，在 0° 到 180° 之间，包含 0°，不包含 180°。
- **只看弦** 适用于直线与圆或椭圆有两个交点的情形。多条线时在侧栏下方选择要研究的曲线与直线。点 **定位中点 M** 可把弦中点移到视野中央，缩放不变。仅圆还可以定位、吸附两段弧的中点 D、E。割线过圆心时，两段都是半圆。点 **恢复直线延长部分** 即可看整条直线。
- 开启 **优先显示精确坐标** 后，能从方程推出简单根式或分数时，弦长也采用精确值。例如给 `x²+y²=9` 和 `y=1.5` 作图，图上可读到 `3√3`，侧栏的 **位置关系** 同时给出近似值。拖动、播放和一般数值计算时保留小数。
- **圆的定理** 优先用所选圆和它的弦。没有圆时使用临时演示圆。可切换垂径定理、直径与直角、圆周角定理、等弦与等弧、半径与切线、切线长定理。拖动彩色点或播放位置角，观察对应的弦、弧和角。圆周角所对的弧不经过角的顶点。**返回画板** 会恢复原作图和视角。
- 图形太远时点画板标题旁的 **适应画板图形**。点小房子恢复示例视角。图上标注会避让其他文字和控制点，密集时请放大或在侧栏读数。
- 直线和标准圆锥曲线直接求交，普通隐式曲线按当前视窗数值求交。相切、奇点、过细的分支与接近重合的曲线需要放大复核。重合线没有离散交点列表。数值作图提供观察，证明仍需核对代数条件。

## 调曲线、读坐标

### 看一条曲线上的关键位置

打开「函数绘图」，选「极坐标」「参数方程」或「隐式曲线」。点 **特殊点** 可以直接定位，鼠标靠近或触屏轻点也能读坐标。绿色圆环表示已吸附。圆心、焦点可以单独查看，曲线上的 P 会保留原位。经过同一点的参数不止一个时，在坐标下方选择要看的那一次。

| 想做什么 | 操作 |
| --- | --- |
| 比较新旧两条曲线 | 点「保留参照」留下一条橙色曲线。修改公式或参数，观察与蓝色曲线的交点。点「移除参照」清除。 |
| 改极坐标图 | 选「调曲线」。拖动平移点移动整条曲线和极点，拖半径点缩放，拖紫点旋转。极点移到 (h, k) 后，横纵坐标分别为 h + r cos θ 和 k + r sin θ。 |
| 改参数图 | 椭圆可拖动半轴和中心。直线段可拖一个端点，另一个保持不动。参数滑块与对照图也能吸附到已经识别的特殊位置。 |
| 改隐式曲线 | 拖动中心、顶点或伸缩控制点。能识别的圆锥曲线可直接调整半径或半轴。数值等值线只在当前视窗采样。 |
| 画一条相切的直线 | 选「直线」后点两处，拖紫色控制点时，另一个点固定。方向靠近可达切线时会吸附。点面板的直线方程可编辑。 |
| 放到整数坐标 | 拖动接近原点、坐标轴、辅助直线、标记点或整数时会轻轻吸附。拖过这个小范围即可脱开。按住 Alt 取消吸附，按住 Shift 约束平移方向。也可以关掉磁铁。 |

**课堂实验**　打开「椭圆的参数方程」并保留参照。把中心从 (0, 0) 移到 (0, 2)。两个椭圆的方程为 `x²/16 + y²/4 = 1` 和 `x²/16 + (y−2)²/4 = 1`。相减得到 y = 1，代回得 x = ±2√3。再往上移 2 个单位时，切点在 (0, 2)。超过这个位置，交点消失。

### 根式和小数怎样对照

「图像设置 → 优先显示精确坐标」默认开启。简单分数、二次根式和部分常用角能从公式推出时，面板并列给出精确坐标与近似小数。比如参数椭圆在 t = π/4 处给出 `(2√2, √2) ≈ (2.82843, 1.41421)`。投影标签可直接读出根式。拖动、播放和无法识别的数值结果采用小数，显示方式不会更改输入。

特殊点和交点的搜索受视窗、参数范围和采样密度限制。重合曲线没有孤立交点。极短分支、高频振荡、重根和靠得很近的切点可能漏检或合并。代入原式检验参数、定义域及可能的增根，再写出证明。

### 从复平面升起曲面

复变函数默认显示平面图。按住鼠标中键向上拖，或用「模高曲面」和「立体展开」滑块。用底面表示输入 z = x + iy，用高度表示 |w|，用色相表示 Arg w。鼠标拖动旋转，按住 Shift 拖动平移，滚轮缩放，点曲面选取可见位置。按住中键下拖或点「回到平面」，当前输入点保持不变。

试试「平方映射」。在 z = 1 + i 处，w = 2i，高度为 2。绕原点转一圈，辐角的颜色转两圈。在「倒数映射」中，极点附近的模没有上界。曲面会标明显示上限并截去过高部分，读数仍由原函数计算。空心点标出无定义或高于上限的输入位置。

## 看图与读数

- **从割线到切线**　在「微积分 → 导数」中拖动橙色 Q、割线或 h 滑块，靠近 P 时会自动吸附，h 精确变为 0。两点重合时差商无定义。将它们重新拉开，比较左右两边的斜率。点画布上的「隐藏割线」可单独观察切线，再次显示会沿用上一个 h。切线是否存在要结合可导性判断。
- **解析几何**　鼠标沿曲线或直线移动可读坐标，触屏可轻点。开启吸附后，靠近焦点、中心、顶点、圆心、交点、切点或弦中点会出现绿色提示。拖动橙色直线控制点时，可以让直线经过特殊点，也可以靠近可达的切线方向。按住 Alt 暂时解除吸附。隐藏直线会一并隐藏相应的交点提示。
- **曲面与等高线**　「颜色＋等高线」用从靛蓝、青绿到浅金的渐变表示相对高度，各层等高线都用白色。「纯等高线」用深色线配白底。选中同一高度时线条加粗，颜色保持不变。切换到俯视，比较相同高度差下的水平间距。

## 常用操作

- **重复输入函数**　确认绘制过的公式会进入「历史输入」。编辑任一公式时，点右上角的「历史输入」，搜索公式内容或模块名称，然后点一条回填。在函数绘图中也可以点添加按钮旁的时钟图标。支持跨模块调用，变量不适用时可先修改。确认后才改变画布。想退出回填可点「撤回填入」。
- **键盘回填**　在公式输入框按 Alt + ↑ 找上一条可用公式，Alt + ↓ 向最近一条移动，再按一次回到原草稿。历史搜索中用 ↑ ↓ 选择条目，按 Enter 回填，未选时默认填入第一条。Esc 返回编辑。分段公式回填后仍可逐行编辑条件。
- **本机记录**　最近 30 条确认过的输入按时间排列，重复项移到首位。取消和未通过检查的公式不保存。点条目旁的 × 单独删除，或点「清空历史」后确认。清空不影响图上曲线、作答或已导出的作品。历史只保存输入文本和来源模块，调参后的完整状态可用导出作品保存。浏览器禁止本地存储时，仅本次打开期间可用。
- **只恢复视角**　点画布右侧小房子「仅视角」或在画布上按 0，恢复缩放与平移，三维还会恢复朝向。公式、作图、参数和真题步数保持原样。点面板顶端「还原」会回到本例、本卡或本题的起始状态，保留答题记录。误操作可按 Ctrl+Z。
- **特殊点吸附**　打开磁铁，选点或拖动积分边界、切点、割线点、展开点时，绿色标签会提示附近的零点、极值、视窗最值、不可导点、分段交界或断点。触屏的命中范围略宽。按住 Alt 可暂时略过，直接输入的数字保持原值。没有定义的横坐标可以用作边界，空心点不能当作函数值。
- **分段函数**　编辑一元实函数时选「分段」，逐行输入表达式和条件，或粘贴 `-x, x<0; x^2+1, x>=0`。也可输入 `0<=x<2`、`x∈[0,2)`、`x=1`、`x!=1` 以及 LaTeX 的 `\begin{cases}...\end{cases}`。最多 12 段，按从上到下第一条符合的条件取值。可用「否则」兜底，缺少覆盖的区间留空。在「分段函数与开闭端点」拖动 a，辨别实心点和空心点。
- **微积分**　关闭「显示割线与点 Q」保留切线，重新打开时沿用上次的 h。泰勒展开阶数可点上下箭头、按 ↑ ↓ 或直接输入 0 至 10 的整数。尝试在「分段点的左右斜率」比较两侧斜率，再用「在间断点拆分积分」把上限拖到 0。
- **三维图像**　在「山峰的等高线」点俯视，比较「颜色」「纯等高线」「颜色＋等高线」。后两种可选疏、中、密三档，点线可读出 z 并高亮等高的各段。水平截面和网格独立控制。纯线模式收起网格，切回颜色视图时保留网格选择。常值曲面的每一点都等高，纯线模式以外框标记范围。

## 最快上手

| 想做的事 | 在哪里操作 | 观察什么 |
| --- | --- | --- |
| 一边拖一边读公式 | 点表达式框切换到对应的函数，拖曲线或彩点 | 公式浮签实时更新，松手约 1.2 秒后淡出。灰色虚线保留拖动前的形状，虚线连接平移前后的对应点。两项可在画布设置中分别关闭。 |
| 同一个高度对应几个自变量 | 打开「标尺 → 水平标尺」，上下拖虚线 | 让横尺靠近极大值或极小值，数一数交点。再打开竖尺，左右移动读出每个交点的横坐标。 |
| 看懂左加右减 | 「调形 → 仅水平」，把曲线向右拖 2 | 横坐标变大 2，对应的原横坐标要减 2，得到 `g(x)=f(x−2)`。选「仅竖直」观察整体加减。按住 Shift 可在自由拖动时临时锁定方向。 |
| 避免误改 | 「移动」模式拖动，或点曲线旁的锁 | 拖空白处平移视图。拖动形状时，松手前按 Esc 可取消这次修改。触屏改用双指缩放也会撤回正在进行的调整。松手后可用 Ctrl+Z 撤销。 |
| 快速作切线 | 点曲线后选「作切线」，或用「切线」工具 | 浮签给出方程、斜率与切点 T。拖 T 改变位置，点切线公式精确输入。作普通直线可用「直线」点两次，包括竖直线。 |
| 只看圆锥曲线 | 「解析几何」顶部的眼睛按钮，或侧栏「显示直线」 | 隐藏直线时同时收起与它相关的交点、弦和控制点。重新显示后沿用之前的参数。 |
| 观察三维物体 | 打开「三维空间」拖动空白处，再切到俯视 | 拖动旋转，Shift 或鼠标右键拖动平移，滚轮或双指缩放。点复位或按 0 恢复初始视角。 |
| 查快捷键 | 按 ? | 在帮助窗口查看作图、参数、坐标变换和积分说明。 |

### 读懂操作时的浮签

- **微积分**　拖动割线上的 Q，比较割线斜率与切线斜率。拖动定积分边界可读上下限和有向积分的近似值。
- **复变函数**　拖动 z 观察 w 的变化，同时比较色相和亮度。当输出无定义时，另选附近的点检查。
- **工程变换**　点时域图看输入式，拖下图读谐波幅值、指定频率的有限窗傅里叶变换，或给定复频率下的有限窗拉普拉斯变换。复数值按当前的幅值、相位、实部或虚部模式显示。
- **三维空间**　点曲面看公式。点细线或曲面小格，读当地密度、切向分量或法向分量。图中的箭头只表示方向和相对大小。

## 导数进阶实验

**示例库 → 微积分 → 导数** 里有两个洛必达法则演示和一个自定义实验。也可以在普通导数面板下方直接打开。点 **导数实验** 回到常规绘图，点 **撤销** 可返回上一个实验状态。

### 自定义极限

[打开自定义实验](dist/index.html#lhopital-custom)。在 **分子** 和 **分母** 两格分别填式子。用 `x` 作变量，三角函数用弧度。可以写 `e^x`、`exp(x)`、`ln(x)`、`sin(x)`、`abs(x)`、`sqrt(x)`，也可以粘贴单个式子的 LaTeX。

1. 在 `x →` 后填写 `0`、`π/2`、`sqrt(2)` 等常数。下拉框可选双侧、左侧、右侧、正无穷或负无穷。也可以直接输入 `0+`、`0-`、`+∞`、`-inf`。暂停输入会自动检查。按回车或点 **检查** 可以立即查看结果。右边的列表按钮提供十道试题。
2. 先看 **本步判断**。条件允许时点 **再洛一次**，只对分子和分母分别求一次导。蓝色实线是当前的比值，橙色虚线是前一步的比值。点 **分子分母** 可分别画出当前的分子和分母。拖动取样点，或用 **距离减半**、**换侧** 比较数值。趋向无穷时可点 **横坐标加倍**。
3. 选 **上一步**、**回到原式**，或在宽屏画布下方点之前的式子。**仅视角** 保留进度。**导出 → 保存作品文件** 可保存题目、方向、当前步骤和视图，打开时会重新检查每一步。

| 分子 | 分母 | 趋近值 | 课堂观察 |
| --- | --- | --- | --- |
| `exp(x)-1-x` | `x^2` | `0` | 第一次仍是 `0/0`，第二次得到 `eˣ/2`，极限为 `1/2`。 |
| `x-sin(x)` | `x^3` | `0` | 每次先预测下一步的类型，第三次得到 `cos(x)/6`。 |
| `sqrt(x)` | `x` | `0+` | 从右侧趋近正无穷。选双侧时，左侧缺少实数定义区间。 |
| `abs(x)` | `x` | `0` | 左极限为 −1，右极限为 1，双侧极限不存在。 |
| `x^2` | `exp(x)` | `+∞` | 两次求导后得到 `2/eˣ`，极限为 0。 |
| `x` | `x+sin(x)` | `+∞` | 分母导数 `1+cos(x)` 反复为零，不能直接套用法则。 |
| `x+sin(x)` | `x` | `+∞` | 导数比在振荡。把原式写成 `1+sin(x)/x`，用夹逼可得极限为 1。 |

**怎样读提示**　“可以求导”表示通过了本步的前提检查，还要考察导数比的极限。“循环”会显示重复间隔。若仍需演示，可以继续点。程序识别相同或相差共同非零常数因子的表达式对。复杂恒等变换可能无法识别。遇到“暂无法确认”，请化简或分别考察左右两侧。

符号检查覆盖常见初等函数。输入长度、表达式复杂度和可显示的数值都有上限。每个式子最多 240 个字符，有限趋近值的绝对值不超过一百万。连续推导最多展开 32 步，完全重复的式子可以继续循环。图上的数值有舍入误差，不能代替极限证明。

### [从割线看极限](dist/index.html#lhopital)

1. 图上的蓝线是正弦曲线，横坐标用弧度。点 `Q = (h, sin h)` 和原点 O 连成的割线斜率为 `sin h / h`。分子分母分别求导，得到 `cos h / 1`，恰好是 Q 处的切线斜率。
2. 在数值框输入 `pi/2`。请学生比较橙线和绿线，此时两条斜率分别为 `2/π` 和 0。点 **让 h 减半**、**换到另一侧**，或左右拖动 Q。打开 **平行切线**，观察夹在 0 与 h 之间的横坐标 ξ 满足 `cos ξ = sin h / h`。随着 h 趋近 0，ξ 也趋近 0。
3. 点 **看比值 → 逼近 0**。原比值和导数比都趋近 1。停在 0 时，原比值没有定义，导数比等于 1。**局部放大** 会把观察区域移到取样点和极限点附近。用 **仅视角** 恢复视图，保留当前 h。

### [能一直洛吗？](dist/index.html#lhopital-loop)

1. 取 `x > 0`。当 x 趋向正无穷时，`A(x) = (eˣ − e⁻ˣ)/(eˣ + e⁻ˣ)` 是 ∞/∞ 型。点 **再洛一次**，上下分别求导后得到 `B(x) = 1/A(x)`。再来一次，回到 A。
2. 点 **连续洛**，横坐标保持不变，两个读数轮流高亮。点 **暂停**，先让学生说说求导第 101 次会得到什么。只在 A、B 之间循环，无法由此确定极限。
3. 点 **跳出循环**，分子分母同除以 `eˣ`。点 **向右逼近** 或向右拖动。紫线的高度 `e⁻²ˣ` 趋近 0，两个比值分别从 1 的下方和上方趋近 1。演示取样到 `x = 8`，极限由化简后的式子给出。

**使用条件**　先确认是 0/0 或 ∞/∞ 型。在所考察的一侧，除趋近点外，分子分母都可导，分母及其导数不为 0。若导数比有极限（可为正负无穷），原比值有相同极限。双侧极限应分别考察左右两侧。正弦示例假定已知正弦的导数。若求这个导数用到了所求极限，应另行证明原极限，避免循环论证。

## 从定积分到曲线与曲面积分

在「微积分」或「三维空间」点 **积分地图**。先把圆的半径从 1 改到 2，沿圆周走的长度变成 2 倍，铺满圆盘的面积变成 4 倍。选择一种积分时，先回答两个问题。在哪儿取小块？每一小块贡献多少？

| 对象 | 加起来的量 | 改变方向会怎样 | 试绘卡 |
| --- | --- | --- | --- |
| 区间 | 函数高度 × 有向宽度 `f(x)dx` | 对调上下限，积分变号 | 67–69 |
| 平面区域 | 高度或面密度 × 底面小格 `f(x,y)dA` | 满足换序条件且区域相同，换序后积分不变 | 70 |
| 曲线上的细线 | 线密度 × 弧长 `ρ ds` | 反向不变 | 71、73 |
| 有方向的路径 | 力的切向分量 × 弧长 `F·T ds` | 反向变号 | 72、73 |
| 薄膜 | 面密度 × 真实面元 `ρ dS` | 翻转法向不变 | 74 |
| 有方向的曲面 | 速度的法向分量 × 真实面元 `F·n dS` | 翻转法向变号 | 75、76 |

### 看懂牛顿–莱布尼茨公式

1. 打开 **微积分 → 定积分 → 牛莱定理**，或试绘卡 **67**。沿上图移动 t，下图的竖线会同步移动。上图阴影是从 a 到 t 的有向面积，下图绿色箭头是原函数的高度差。两图横轴对齐，纵轴分别缩放。
2. 让 `f(x)=2x−2`，从 0 走到 2。先在 1 停下，积分为 −1，原函数最低。走到 2 时，正负面积相消，两端高度相等，积分为 0。
3. 拖动常数 C，上下平移原函数，比较 `F(t)−F(a)`。缩小紫色窄带，比较带内平均高度与下图割线斜率。当 f 连续，宽度趋于零时，两者都趋向 `f(t)`。
4. 因此累计函数 `A(t)=∫ₐᵗ f(x)dx` 满足 `A′(t)=f(t)`。任意原函数 F 与 A 只差一个常数，利用 `A(a)=0` 得到 `∫ₐᵇ f(x)dx=F(b)−F(a)`。试绘卡 69 可以检验反向积分。

### 同一块三角形怎样换序

载入试绘卡 **70**。底面在第一象限，边界是 `2x+y=2` 和两条坐标轴，高度是 `x+y`。点击「看底面」「看切片」「堆小柱」，再拖动小图中的游标。橙线从空心端到实心端表示内层积分区间。

- **X 型**固定 x，沿竖线先积 y。外层 `0≤x≤1`，内层 `0≤y≤2−2x`。
- **Y 型**固定 y，沿横线先积 x。外层 `0≤y≤2`，内层 `0≤x≤1−y/2`。
- **极坐标**固定 θ，沿射线先积 r。外层 `0≤θ≤π/2`，内层 `0≤r≤2/(2cosθ+sinθ)`。面积元是 `r dr dθ`，软件自动乘入 r，输入高度仍写 `x+y`。

三种写法的积分都是 1。工具内置 10 个区域，已知边界支持相应换序，普通矩形可交换次序。遇到同一切片分成两段，或自定义区域未匹配到已知边界时，会保留原图并提示如何处理。自定义换序请自行核对上下限。

### 同一条路，什么会变号

载入卡 **73**。螺线转一圈上升 2，第一类取密度 1，路程为 `√(4π²+4)`。切换到第二类，在单位向下的恒力中，功是 −2。按「反向走」后，功变成 2，路程不变。再去「真题 → 考研数学 → 曲线积分」尝试 2025 年数学一第 14 题。点「沿抛物线看力做功」可以在有向路径与一元函数图之间往返。

## 推荐的探索顺序

1. 点蓝色正弦曲线，参数区显示振幅、频率系数和初相位。点相位旁的 π，选 π/2。再点橙色直线，改斜率和截距，观察两条曲线的交点。
2. 点「调形」。上下拖振幅点，左右拖频率系数点或紫色相位点。拖动曲线本身会整体平移，拖空白处只移动视图。切回「移动」或按 Esc 结束调形。点锁图标可固定当前形状。
3. 进入「示例库 → LaTeX 试绘卡」。试绘卡 54 至 66 专门演示调参和坐标变换。选一张卡就能载入公式与初值，用撤销返回。独立卡片页也能复制公式、勾选进度、放大参考图。将两个 HTML 放在同一个文件夹，保留原文件名，即可使用卡片的「载入绘图」链接。
4. 在「真题 → 高考数学」里按「极坐标与参数方程」筛选，试 2020 年全国Ⅰ卷第 22 题。将角参数调到 π/4，检查四次幂轨迹与直线的交点。
5. 大学阶段可试 2024 考研数学一第 17 题。俯视积分域、旋转观察体积、比较中点柱和与数值积分。进入工程变换后，点时域图调整原信号，点频谱图选择频率。

## 先看主曲线，再做比较

直角坐标示例打开时只显示第一条函数曲线。点其他表达式旁的眼睛，逐条显示或隐藏对照曲线。新输入的表达式会直接显示。**还原** 回到示例的初始状态，**仅视角** 保留当前选择。极坐标和参数方程示例可以在 **参数范围与轨迹** 里打开坐标投影和方向箭头，在工具栏打开对照图。

画布上方的 **标注** 控制图形文字，**吸附** 控制指针定位。开启两项后，将鼠标移到零点、纵截距、极值点或分段边界附近，可同时看到性质和坐标。空心点用 ○ 提示，竖直渐近线只提示对应的 x 值。试试指数函数 `2^x`，它的纵截距是 1。按住 **Alt** 可临时略过吸附。

在直角坐标图上，点上方的 **分析**，选择交点、零点、极值或纵截距。图上会直接标出点名和坐标，拖动曲线时同步更新。点太密时可放大图像，或在分析结果中点选坐标，将视图移到该点。

## 用标尺读交点

在「函数绘图」的直角坐标、极坐标、参数方程和隐式曲线页，点画布上方的 **标尺**。可同时开启两把尺。极坐标图上读出的仍是直角坐标 `(x, y)`。

1. **水平标尺** 上下移动，固定 `y`，读出曲线在这个高度的所有可见交点。**竖直标尺** 左右移动，固定 `x`，比较各条曲线在同一横坐标处的高度。拖动虚线或带箭头的数值标签。画直线、作切线或标点时，拖标签即可移动尺子。
2. 在标尺菜单的数值框里可以填 `-1/2`、`sqrt(2)` 或 `pi/2`，按回车确认。上下箭头调到相邻整数。**标尺归位** 把标尺移回当前视野。**仅视角** 保留它们的数值。按 Esc 取消正在进行的拖动，松手后可用撤销。保存作品会记住标尺的位置和开关。
3. 打开 **吸附**，标尺靠近极值、视窗内的最值、零点、不可导点、定义域边界或间断点时会短暂停住，并提示吸附到了哪里。还可对齐坐标轴、整数刻度和另一把尺的交点。按住 **Alt** 可临时略过吸附。关闭 **交点坐标** 可让学生先猜答案。

**在间断点上试一试。** 画 `(x^2-1)/(x-1)`，把竖尺拖到 `x = 1`。空心点在 `(1, 2)`，这里没有函数值。再画 `x+1,x!=1;-1,x=1`。竖尺停在同一处，这次函数值是 −1。

标尺只读取当前视窗内的交点。重合的水平段会单独提示。两尺互相交叉的位置会单列。交点密集时可滚动查看侧栏的读数，每把尺最多列出 60 个点。数值求交可能遗漏极近的根、很小的分支或高频振荡，放大后可再测一次。

## 怎样调节公式

- 在 **直角坐标** 页点函数表达式框的任意空白、公式或彩色图标进入「调形」。点另一个框时，参数和图上控制点一起切换。按 Tab 选中公式后也可以按 Enter 或空格。锁定或隐藏的曲线会保留原来的状态。点该行铅笔编辑公式，点省略号复制当前数值式或含参 LaTeX。任意数值框可精确填写 `pi/2`、`-1/3` 或 `sqrt(2)` 等，按 Enter 确认。
- 点播放键连续调节。点叠层图标显示原图的灰色虚线。点参数标题旁的回转箭头重置选中曲线。直线、抛物线、指数、对数等有各自的控制点和滑块。调整对数底数时，底数须大于零且不能为 1。
- 展开「平移图像」。把 h 设为 2、v 设为 −1，得到 `g(x)=f(x−2)−1`。正的 h 表示向右，正的 v 表示向上。对正弦 `A sin(ωx+φ)+D`，当 ω ≠ 0 时，相位本身还产生 −φ/ω 的水平位移。φ 的单位是弧度。
- 数字参数属于各自的曲线。新输入的显式函数与已有函数重用同名参数时，默认独立，可在面板中选择同名联动。内置示例和真题会保留教学所需的共享字母。锁定显式曲线后，字母值会冻结在当时的状态，解锁后恢复跟随。
- 手写标准式 `(x-h)^2/a^2+(y-k)^2/b^2=1`、`(x-h)^2+(y-k)^2=r^2` 也能得到几何参数。未赋值的命名椭圆示例采用 a=4、b=2.5、中心在原点，命名圆的半径取 3。椭圆调离心率时固定当前长半轴，双曲线固定实半轴。圆和抛物线的离心率分别恒为 0、1。
- 微积分、三维空间、复变函数、工程变换和科学计算在公式下有「参数控制」。多分量曲面与二重积分可分别选择高度函数、坐标分量或边界。勾选保留字母，可对照原来的符号结构。更改拉普拉斯信号后，原信号专属的理论值不再显示。

## 试试不同坐标

| 复制到绘图输入框 | 观察要点 |
| --- | --- |
| `2\sin(3x+\frac{\pi}{2})` | 点「调形」移动紫点。振幅为 2，周期为 2π/3，初始向左移 π/6。 |
| `\log_{\frac{1}{2}}(x+2)` | 定义域为 x > −2。改变底数，可以观察递增与递减。 |
| `\rho=4\cos\theta` | 乘以 r 后得到 x²+y²=4x。与半径 2、圆心 (2,0) 的圆对照。 |
| `4\rho\cos\theta-16\rho\sin\theta+3=0` | 将极径在 x、y 轴的投影代入，得到直线。 |
| `r=2/(1+0.6cos(q))` | 调节 e，比较椭圆、抛物线、双曲线。符号 q 代表极角。 |
| `x=4cos(t); y=2sin(t)` | 联合调半轴，也可分别选择 x(t)、y(t) 改初相位。 |
| `\begin{cases}x=t+1/t\\ y=t-1/t\end{cases}` | 展开范围并设为 −5 到 5。参数不得为 0，两段分别描出双曲线的两支。 |
| `x^2+xy+2y^2=8` | 识别主轴方向，拖动「调形」中的轴端点。 |

- 角度默认使用弧度。极坐标支持 θ、`\theta` 和 q。极径允许为负，此时点在极角射线的反方向。标准距离为非负数 ρ。图中方位角按象限换算到 [0, 2π)，原点的方位角不唯一。
- 拖动 P、播放 t 或 θ，也可以拖动左下角的「对照图」。自交点可能对应多个 t，在对照图中选 t 可以准确指定经过顺序。手机默认收起对照图，可在画布工具栏打开。
- 切换直角、极坐标和双网格只改变参照线。「看转换推导」或「消去参数」会说明使用的公式。常见直线、圆、椭圆等可以自动消元。一般形式保留参数表示。消元后的完整曲线有时比原轨迹长，须检查参数范围、分母、正负号和极点。
- 四个坐标标签分别记忆最近的画布。坐标转换会生成一幅新图，采用转换时的参数值。之后各图可独立修改。按撤销可以返回转换前的图。

## 用真题练习

选择 **真题 → 高考数学 → 逐卷索引**。点年份所在的卷名可以只看这份卷，点题号直接进入题目。也可查看[逐题目录及来源](真题目录.md)。示例库展示 128 个示例，保留原来的编号以兼容旧作品。样本统计不再列入示例库的推荐列表。独立试绘卡页仍可查到全部 76 张卡。

默认展示 179 道适合看图推导的全国Ⅰ卷真题，共 702 步。点「完整题库」或进入「逐卷索引」可查看基础集合、统计与概率等另外 45 道题。原来的复习记录仍可使用。

### 收录范围

- 2018–2025 年共 207 道独立题，765 步推导。2026 年 17 道，81 步。9 年合计 **224 道独立题，846 步推导**，每步都有对应的图形变化。48 道题还提供可以改变参数并读数的实验。
- 2018–2020 年全国Ⅰ卷分别列出理科和文科，另列 2020 年山东新高考Ⅰ卷。2021–2026 年按当年统一Ⅰ卷收录。13 份卷共 283 个题号，略去 37 个立体几何题号，收录 246 个。文理同题合并 22 个题号，两个入口共用推导和复习进度。
- 老全国卷取第 21 题为必考压轴，第 22、23 题均为选考。2018–2020 年文理卷的极坐标与参数方程各年同题，六个题号对应三组演示。新高考按最后一道题标记压轴。共 13 道压轴题、35 道圆锥曲线题，专题之间有交叉。
- 题干按原条件重述，配图重绘，解析、提示与英文译文按教学需要编写。每题可点「核对原题」。公开整理版本有差异，特别是 2026 年第 9、11、12、13、18 题，本版采用[学道真题收录的全国Ⅰ卷](https://www.xuedaozhenti.com/papers/5)的条件及选项顺序。第 18 题中 Q 在第三象限，比较的是三角形 PQR 与 PFO。遇有出入请以原卷为准。
- 保留原有分问实验和 22 个考研练习。旧的 2020 年全国Ⅱ卷第 22 题在筛选区底部「保留旧例」中，未计入全国Ⅰ卷。主库、旧分问以及考研共 256 个练习入口，989 步演示。

### 怎样分步看图

1. 按年份、科类、试卷、考点和题型选择，也可以搜题号或标题。上方快捷键可单独筛出压轴题、圆锥曲线、圆锥曲线大题、极坐标与参数方程、函数大题或全部选考题。按一次已亮起的标签可取消该条件。
   在选择题点「选项思路」中的字母，使用同一判断方法的选项合并讲解。多问解答题点「分问思路」选择对应小问。可以只看提示、展开对应推导，也可直接跳到演示起点。查看提示不会提交作答。
2. 先看题设图，试着预判要补哪条线、应选哪个点。点「下一步」对照图形和公式，点「上一步」回看。旧版的自由探索题先点「分步看推导」。点时间条或「全部步骤」中的任一步可以直接跳转。
3. 点「播放」让推导自动前进，点「暂停」停下来讨论。速度有 0.7、1、1.5、2 倍。末步点「重播」从头看。操作滑块时暂停，转到另一张图后使用对应的初值。
4. 键盘焦点在画布时，左右方向键翻步，空格播放或暂停，Home 回到题设，End 到结论。有滑块时先点击画布再用翻步快捷键。缩放或平移后点「仅视角」恢复视野。
5. 单选、多选和可计算的填空可直接核对。多选题需选齐，数值可输入 `ln(2)`、`sqrt(3)` 等写法。证明题、复杂表达式等用「写思路」记录草稿，对照参考解答自评。系统不自动批改证明过程。复习进度和作品分别保存在本机浏览器。
6. 点「退出真题」回到先前的作品。原有的思路自测、答案图和自由作图仍可使用，2025 年考研数学一第 14 题可在答案图与力场实验间往返。

### 从对勾函数到压轴题

在 **示例库 → 函数绘图** 选[对勾函数与水平线](dist/index.html#checkmark)。打开 **渐近线**，点 **g(x)** 旁的眼睛显示水平线。取 `a=1`，让 `k` 从 2.5 降到 2，再降到 1.5。两个交点先合并到 (1, 2)，随后消失。点「左支相切」看负半轴，或增大 a 观察两支的极值如何改变。相切和交点预设会自动显示水平线。

点 **g(x)** 旁的眼睛，水平线和相应交点会一起隐藏，**f(x)** 的斜渐近线和极值点 M、N 仍在。表达式下方的 **渐近线** 和 **极值点坐标** 可以分别开关。关掉坐标后，点和点名会保留，方便学生先在图上找位置，再核对数值。

点「试一试 · 2018 理科第 21 题」。这道题的字母 a 表示水平线高度，相当于刚才示例中的 k。把导数乘以正数 x 后，符号取决于 `a−(x+1/x)`。在最后一步把水平线移过 2，检查相切时原函数是否真的改变了单调性。

### 推荐路线

| 先观察什么 | 去哪里试 | 怎样将图形转成推导 |
| --- | --- | --- |
| 对勾函数与单调性 | [2018 理科第 21 题](dist/index.html#exam/h18l-21) | 对比临界值两侧，观察导数正区间何时出现。 |
| 余弦窗口 | [2025 年第 19 题](dist/index.html#exam/h25-19) | 先看闭区间和开区间的端点，再拖动相位确认下界。 |
| 焦点弦 | [2026 年第 18 题](dist/index.html#exam/h26-18) | 第 8 步检验面积比，第 11 步寻找夹角正切的最小值。 |
| 上升位移 | [2026 年第 19 题](dist/index.html#exam/h26-19) | 改变起点后，在数轴上比较对应的位移集合。 |
| 四次幂轨迹 | [2020 高考全国Ⅰ卷第 22 题](https://5135665.s21i.faiusr.com/61/ABUIABA9GAAgy8PlgAYoq_WcgwQ.pdf#page=5) | 比较一次、二次、四次幂，找出与极坐标直线的公共点。 |
| 交点与极坐标圆 | [2020 高考全国Ⅱ卷第 22 题](https://zsb.sxfu.cn/__local/2/E7/39/95C74546E71FF43C8B67BA6ABC4_5D516178_1FECFE5.pdf?e=.pdf#page=15) | 一个参数方程对应线段，另一个对应双曲线。利用交点和极点求圆心。 |
| 过定点的动弦 | [2024 高考新课标Ⅰ卷第 16 题](https://gaokaohub.com/q/item/255240416782221.html) | 保持 AP 不动，比较两个 B 的位置。显示垂线看三角形的高，再写出两条等距平行线。也可以勾选竖直线检验特殊情况。 |
| 直线和三个圆 | [2026 高考全国Ⅰ卷第 11 题](dist/index.html#exam/h26-11) | 拖动橙点。连圆心到弦的中点，用勾股定理表达半弦长。检查三个圆是不是都存在两交点。 |
| 二重积分上下界 | [2024 考研数学一第 17 题](https://www.shuatigo.com/exams/math1/years/2024/preview) | 选择「俯视积分域」，播放切片。空心点到实心点表示内层积分区间。转动图像可看截面，再把内层积分沿外层变量累加。 |
| 极坐标下的面积元 | [2023 考研数学二第 20 题](https://www.guojiya.cn/exam/neem_math2_2023) | 切换到俯视，观察每一条射线上的内外半径。内层积分显示的数值已经计入面积元的 r。 |
| 驻点与极值 | [2026 考研数学三第 19 题](https://www.shuatigo.com/exams/math3/years/2026/preview) | 比较两张水平切平面。考察附近的点在平面一侧还是两侧，然后用偏导数求证。 |

## 交互与输入

- 在顶栏点击「数境」打开学习地图。窄屏通过当前模块名称切换模块，滑动下方把手调整面板高度。
- 用绘图面板顶部的四个标签切换直角坐标、极坐标、参数方程和隐式曲线。点公式旁的铅笔编辑，支持常用 LaTeX 和普通输入。可以选择表达式的一部分，再用根号、分式键包裹。
- 常用写法包括 `a sin(bx)`、`\frac{1}{2}x^2`、`\sqrt{1+x^2}`、`if(x<0,-x,x)`、`log(x,2)`、`x^2+y^2=9`。角度默认弧度制。极坐标的 θ 可写成 q。`log` 单参数与 `ln` 都表示自然对数。`sinc(t)` 按 sin(πt)/(πt) 定义，在 0 处取 1。
- 直角坐标支持多条实函数叠加。工具「直线」点两次，「切线」点曲线，或用表达式右侧菜单精确指定横坐标。滚轮与双指捏合缩放，0 复位。三维图按住 Shift 或右键拖动可平移。
- 「导出」可保存 PNG 或 JSON。PNG 保存当前画布，工具箱只提供作品文件。JSON 保存当前模块的作品。浏览器本地记录与复习状态不会被上传，换设备或清理缓存前请导出。
- 真题区保留试卷年份、题号、数学条件和出处，采用题意简述及独立配套讲解。部分大题分小问练习，配套自测的选项用于辅助理解。作答核对数值或选项，证明步骤请自行对照。全国Ⅰ卷各卷的收录情况可查阅逐卷索引。

## 数学与数值边界

几何参数识别优先匹配标准式和常系数二次型。一般复合式提供字母、若干常数、整体缩放和平移。未自动识别的系数可在公式中改用 a、b、k 等字母。解析器用 e 表示欧拉常数，对极坐标焦点式可先输入数值离心率，再调节 e 滑块。2020 年老全国Ⅰ卷第 22 题为选考题。

表达式解析采用白名单语法和语法树。支持常见初等函数、条件、比较符、阶乘及部分复函数。LaTeX 只解析数学表达式的常用子集，不执行任意宏，也没有完整计算机代数系统。

- 显式图的交点、零点和极值在当前显示区间内数值查找。数值读数经过舍入，高频、重根、断点、很接近的根和超出视窗的点需放大或用代数复核。隐式曲线根据采样网格追踪，奇异点或孤立点可能遗漏。
- 解析几何模块使用标准圆锥曲线与直线联立，另行判断退化成一次方程的情况。斜率、判别式和微积分值受浮点精度影响。
- 导数优先用常用求导规则，必要时用差分。泰勒展开通过截断幂级数递推常见初等函数的系数，在分段点还会比较两侧系数。特殊复合形式可能无法展开。图中极限属于有限取样，不等同于证明。
- 一重和二重积分采用复合辛普森公式。二重积分支持直角坐标的两种积分次序和极坐标的 r 因子。小柱体使用中点求和。积分图主要面向有界、分段光滑的函数，对奇异或反常积分需单独分析。
- 牛莱定理展示连续函数的情形。能识别且通过数值检查的常见原函数会给出表达式，其余使用从 a 到 x 的累计积分作为一个原函数。动画和局部斜率用于直观解释，严谨论证需要连续性等条件。
- 曲线积分使用一条可编辑的参数路径。曲面积分实验采用 `z=g(x,y)`，投影可选圆盘、正方形或三角形。更一般的参数曲面可在参数曲面模块单独绘制。局部箭头用于表示方向和相对大小。计算用复合辛普森求积并检查不同细分的差异。收敛性需要另行论证。
- 三维采用正交投影和离散网格。曲面超出设置半宽 5 倍的高度会被裁去。等高线按网格边线性插值，鞍点按双线性插值分支。网格过稀时可能遗漏小范围变化。切平面使用数值偏导数，需先确认可微。复变图以色相表示主辐角、亮度表示模，复对数和平方根采用主值。
- 傅里叶变换采用带负号的 2πνt 核和有限对称时间窗。拉普拉斯变换从 0 开始，在可调上限处截断。内置的已知信号提供理论公式和收敛域，任意输入只作有限窗数值演示。频谱、级数采用 2048 个中点样本，需注意有限窗效应和混叠。
- 矩阵工具支持 1 至 5 阶，浮点消元用绝对主元容差。病态矩阵请额外核验。

## 源码

dist 下是可独立运行的完整网页。入口文件按顺序加载脚本，不依赖构建工具。

| 文件 | 分工 |
| --- | --- |
| index.html、style.css、logo.svg | 布局、样式与标志 |
| math.js | 表达式、公式排版转换、求根、求导、积分 |
| pieces.js、pieceEditor.js、series.js | 分段解析、逐行输入、局部泰勒系数 |
| landmarks.js、snap.js、placement.js | 特殊点、间断分类、控制点定位与吸附 |
| locusPoints.js、locusAdjust.js、locusUI.js | 极坐标、参数方程与隐式曲线的关键点、调形和取点 |
| reference.js、equality.js | 参照曲线、交点和精确坐标 |
| complexLift.js | 复变函数的模高曲面、投影与取点 |
| history.js、controls15.js | 最近输入、本例还原、视角快捷操作与阶数控制 |
| surface16.js、contours.js、demo15.js | 曲面光照、可见性、等高线与配套示例 |
| guide.js、hintsChoice.js、hintsLong.js | 选项与分问思路、对应推导和跳转 |
| smart.js、conics.js | 参数识别、滑块、半轴、离心率与调形 |
| coordinates.js、coordinateLessons.js、cards.js | 转换推导、坐标真题与试绘卡 |
| examples.js、exams.js、reason.js、year2026.js | 示例数据、真题、思路自测、解析及图形对照 |
| checkmark.js | 对勾函数、判别式、相切预设及真题入口 |
| atlas.js、shelf.js | 题目解析、逐卷索引、原题来源、同题合并与筛选 |
| book18.js 至 book26.js | 按年份保存的题意、选项、步骤、公式与图层 |
| walk.js、chalk.js | 翻步、播放、公式注解、画布图层 |
| board.js、board26.js、explore.js | 专用作图与参数实验 |
| classic.js、classic26.js、walkGradA.js、walkGradB.js | 原有真题与分问的分步演示 |
| graph.js、plot.js、locus.js | 通用画布和二维交互 |
| conics.js、geoProbe.js | 圆锥曲线、坐标读数、特殊点与切线吸附 |
| calculus.js、space.js | 微积分与三维渲染 |
| motion.js | 临时公式浮签与拖动对照 |
| accumulation.js、domains.js、integralMap.js | 定积分、牛莱定理、积分域和积分地图 |
| fieldIntegrals.js、fieldView.js、moreCards.js | 两类曲线和曲面积分、三维显示和新增卡片 |
| solutions.js、figures.js | 原卷选项、答案、答案图和力场往返 |
| language.js、locales.js、interface.en.js、lessons.en.js | 中英切换、界面词汇与双语教学内容 |
| other.js、kit.js | 复变、信号和计算工具 |
| ui.js、app.js | 输入、工具栏、历史、手势、存储和导出 |
| vendor/ | KaTeX 0.16.22、Lucide 0.468.0、Complex.js 2.4.2 及许可证 |

### 离线构建与测试

1. 解压源码包，使用浏览器打开 `dist/index.html` 即可使用。所有页面脚本、字体、词库、数据和许可证均在包内。使用网页版无需安装 Node.js。
2. 可在解压后的根目录执行 `node bundle.cjs` 和 `node makeSheet.cjs`。两个命令只用 Node.js 内置模块和随包数据，在根目录重建两个单文件网页。`new-cards.json` 含两种语言的卡片数据与预览图。
3. 开发测试使用 Node.js 22 或更高版本、本机 Chrome 和 `playwright-core` 1.66.0。在源码根目录运行 `npm ci --ignore-scripts` 安装开发依赖。`npm test` 运行全部检查，也可按[贡献指南](CONTRIBUTING.md)分别运行四组检查。单项可用 `node tests/integrals.cjs` 等。部分测试会在 tests 下写入检查记录和截图。
4. 修改绘图代码或卡片数据后，可执行 `npm run cards` 从离线画布刷新预览，再构建两份网页。不同浏览器版本的字体和抗锯齿可能造成参考图像的细微差异。

## MathWeave in English

Open **dist/index.html** in a recent browser or double-click **数境-数学实验室.html**. Click **EN** in the header. The switch then reads **中文**. Language changes preserve the graph, parameters, camera, current question and unfinished formula input. The site, its maths engine, fonts, translations and sample graphs work offline. Exam source links open external Chinese pages only when clicked.

For the separate card library, keep **数境-LaTeX试绘卡.html** next to the main HTML file with both filenames unchanged. Select **EN**, search in either language, then use **Open graph**. The cards are also available directly inside the lab. Cards 1–66 retain their original numbers and 67–76 introduce the new integral experiments.

### Geometry board in 1.9.2

**After opening a board**, choose **View** or press **0** to restore its camera and keep your edits. **Reset** restores the drawing and view as they were when opened. Undo is available. Saving a project exports only the current drawing. Opening that file makes it the new starting point.

**Edit the drawing.** Quick ellipses and hyperbolas start at the origin, as does the vertex of a quick parabola. Click an equation in the list or above the controls. Press **Enter** or click the tick to apply. **Esc** cancels. An incomplete equation leaves the graph intact. Unlock a locked object or detach a bound line before editing it.

- Try **Construct → Circle → Three points**. In **Construction**, dragging the centre moves all three points together. Choose **Free adjust** to drag the centre or radius. Return to **Three points** to see the updated coordinates. The same workflow works for an ellipse defined by two foci and its eccentricity. Return to a valid shape before switching back to a method requiring distinct foci.
- For a parabola, **Reverse** keeps the vertex fixed. **Across x** and **Across y** reflect the entire curve, vertex and focus.
- The arrows beside a number or **↑ / ↓** move to the next integer in that direction. From 3.6, up gives 4 and down gives 3. A restricted parameter such as eccentricity can take a smaller step. You can still type a fraction, a root or `pi`.
- Select **Construct → Line → Horizontal** or **Vertical**. Drag a horizontal line by its intercept on the y-axis, or a vertical line by its intercept on the x-axis. Turn a two-point line by dragging one end. Near the horizontal or vertical direction, it snaps into place and the controls follow. Hold **Alt** to bypass snapping.

**Bind a line to two points**

1. Open [Fixed point, intersection and midpoint](boards/mixed-points.json). Drag an orange handle on AB. The purple line passes through fixed P and moving intersection A. The dashed line goes through centre O and chord midpoint M. Watch the protractor. Set the intercept to 0 so O and M coincide. They no longer determine a unique line. Restore 1.5 to bring OM back.
2. Enable **Snap**, choose **Draw line** and tap two key points or drag from one to the other. Combine fixed points, intersections, centres, foci, vertices, chord midpoints and arc midpoints of circles. Snapping to an ordinary place on a curve or to a grid tick creates no such dependency. Hold **Alt** to bypass snapping.
3. For an existing line, choose **Bind two points**. MathWeave looks for two existing handles or an unambiguous pair on the line. Otherwise, choose two highlighted points. If one endpoint is pinned, choose **Bind second point**. You can construct more lines using intersections on bound lines. Points that depend on the current line are excluded.
4. When several points coincide, select the bound line and choose which point to follow in the panel. For instance, the midpoint of a diameter is the centre of the circle. Try choosing each role and translating the secant. **Repick** chooses a new pair. **Esc** cancels the selection.
5. Open [Common chord of a circle and an ellipse](boards/bound-intersections.json). Drag the circle away. The line pauses when an intersection is missing or the two endpoints coincide. Bring the points back to resume. Hiding a source keeps the binding active. **Detach** or delete a source to keep the last valid line in place.

**Explore a definition.** Choose **Definition** and drag P or play its slider. Switch the focal distance and semi-axes on independently.

| Curve | What to watch |
| --- | --- |
| Ellipse | `PF₁ + PF₂ = 2a > 2c`. In [Definition of an ellipse](boards/ellipse-definition.json) change the semi-major axis to 5, keeping the other at 3. The sum is 10 and the foci are 8 apart. |
| Hyperbola | The absolute difference of the distances is `2a`, less than `2c`. Change branches and check which distance is greater. |
| Parabola | `PF = PH` where H is the perpendicular foot on the directrix. Reverse the opening and compare the focus and directrix. |
| Circle | `PO = R`. Drag P to compare radii in different directions. |

**Explore a moving focal chord.** Open 2018 Paper I, Science Q19 in the exam bank and select **Rotate the chord and link MA, MB**. Drag A or B, type the secant slope or play the inclination slider. The line turns around F(1, 0). MA and MB pass through M(2, 0). Switch **Angles** on to compare the two angles at M. On the vertical chord the endpoint heights are ±√2/2. On the horizontal chord both angles vanish. Choose **Question** for the proof.

**Build another example.** Draw a secant of a conic. Choose **Link to point** beside the chord measurement. Use an existing point, enter coordinates or choose **Pick point on graph** to snap the point into place. Both connectors share one row. Select it to adjust the style or choose **Segments**. At tangency there is just one line. When there are no real intersections, the connectors disappear until the secant cuts the curve again. If the fixed point coincides with an endpoint, those two points cannot determine a unique line. Hiding the point keeps both connectors. Deleting an input removes the dependent pair. Undo restores them.

Try [Hyperbola and triangle](boards/hyperbola-triangle.json). **Segments** trims MA and MB. **Triangle** also trims the secant to AB and temporarily hides the curve. Use the eye buttons to show the curve, the secant, both connectors or either one separately. **Label linked lines** shows the two connector equations. Choose **Lines** to restore the extensions.

- Choose **Point** and enter a name and coordinates, paste `P(√2, 3/2)` or choose **Pick on graph**. Select **Draw line through point** and pick a second point. Moving the fixed point updates the line. With one fixed point, a slope edit preserves it. Use the eye to hide the point or **Detach** to free the line. **Copy point coordinates** copies the current values into a construction.
- Double-click a centre, focus, vertex or given point to set its coordinates. The axis determines the grey field. Standard ellipses and hyperbolas keep their orientation, centre and eccentricity while you drag a focus. The other focus moves symmetrically. Hold Alt to bypass snapping.
- Click a label or choose **Labels** to rename a point. Drag text away from the diagram. **Reset position** and **Reset all positions** restore automatic placement. Project files remember names and placement. Move an intersection by adjusting its parent objects.
- Click a line and press **Delete**. Undo restores it. Making a tangent preserves your existing lines.

The offline ZIP includes ten classroom boards. Choose **Export → Open project** and select a file from `boards`.

| Topic | Boards |
| --- | --- |
| Curves | [Circle family](boards/circle-family.json) · [Definition of an ellipse](boards/ellipse-definition.json) · [Common chord of a circle and an ellipse](boards/bound-intersections.json) |
| Measuring and labelling | [Chord and arc midpoints](boards/chord.json) · [Line angles](boards/angles.json) · [Labels and exact chord length](boards/labels.json) |
| Linked lines | [Moving secant](boards/linked-secants.json) · [2018 focal chord](boards/focal-chord.json) · [Hyperbola and triangle](boards/hyperbola-triangle.json) · [Fixed point, intersection and midpoint](boards/mixed-points.json) |

Choose **Equation** and enter an equality in plain maths or LaTeX. A single expression is set equal to zero. Use **Shift + Enter** for a new line, up to 12 equations per entry. Add them to the existing board, or choose **Draw alone** and use Undo to get the old board back. A board holds up to 48 objects.

Try `x²+y²+2ax−4ay−10a=0`. Completing the square gives `(x+a)²+(y−2a)²=5a²+10a`. The centre is `(−a, 2a)`. At −2 and 0 the radius vanishes. Between those values there are no real points. Use the boundary buttons and vary a. A single free parameter with a polynomial of degree at most two for the squared radius supports this interval analysis.

Pick an object in the list or on the canvas. Tap again at an overlap to cycle through the objects. The dropdown beside the name changes the equation form and its controls. For a family, explore an equivalent form at the current values, then choose **Original equation** to recover the original family. Identically named parameters on different objects are independent.

**Construct** accepts fractions, square roots and `pi`. Check the preview before adding the object.

| Object | Ways to construct it |
| --- | --- |
| Line | Two points, point and slope, slope and intercept, general form, intercepts, point and inclination, horizontal or vertical |
| Circle | Centre and radius, diameter endpoints, three noncollinear points, or general form |
| Ellipse and hyperbola | Centre and axes, axis and eccentricity, foci and eccentricity, focus with directrix and eccentricity, both foci with a distance sum or absolute difference, both foci with a point, or a general quadratic |
| Parabola | Vertex with focal length, vertex and focus, focus and directrix, or a general quadratic. Here `v²=4pu` uses p for the vertex-to-focus distance. |
| Five points | The preview identifies the resulting conic. Repeated points, collinearity or a degenerate quadratic can prevent a unique nondegenerate solution. |

- Under **Graphs → Implicit**, use **Add to geometry board** to bring in the current level curve and its guide lines. Numeric conics become editable geometric parameters. An object on the board can also go back to the implicit plot.
- With **Focus, directrix and e**, keep the focus off the directrix. For 0 < e < 1 you get an ellipse, for e = 1 a parabola and for e > 1 a hyperbola.
- In **Style**, set colour, stroke, width, equations, centres and foci. The six independent controls cover names, intersection coordinates, key point coordinates, vertices, chord lengths and angles. New boards hide intersection and vertex coordinates, chord lengths and angles. Leave names visible for a prediction exercise. Snapping and panel readings stay available.
- **Draw line** accepts two taps or a drag. Esc cancels an unfinished line. Choose **Move line** to drag its handles. Key points and tangent directions take priority over the gentler snap to a curve or line. Hold Alt to bypass snapping or use the magnet to turn it off. The gentle snap has a separate switch in **Style**.
- Choose two lines in **Protractor**, or choose an axis. **Pick lines** lets you select them on the canvas. Compare the smaller angle with its supplement. Inclination runs anticlockwise from the positive x-axis, from 0° inclusive to 180° exclusive.
- Choose a circle or ellipse and a secant. **Chord only** hides both extensions. Locate the midpoint M without changing the zoom. Circles also have two arc midpoints D and E. When the chord is a diameter, each arc is a semicircle.
- **Prefer exact coordinates** also applies to chord lengths. For example, plot `x²+y²=9` and `y=1.5` to see `3√3` on the graph and a decimal approximation under **Relative position**. Moving points and lengths without a verified simple form use decimals.
- **Circle lab** starts from the chosen circle and secant, or a temporary circle. Try a perpendicular diameter, Thales’ theorem, inscribed angles, equal chords, the radius and tangent, or equal tangent lengths. Drag a point or animate a position angle. **Return to board** restores your objects and view.
- Use **Fit objects** to frame the construction. Crowded labels may move or make way for handles. Zoom in or read the panel. General implicit curves use numerical intersections in the current window. Very small branches, singularities and near tangencies need checking. Coincident lines have no list of isolated crossings.

### Adjust and compare curves

In **Graphs**, choose **Polar**, **Parametric** or **Implicit**. Open **Key points** to locate a result or point at it on the graph. A green ring signals a snap. A centre or focus can be inspected without moving P off the curve. If several parameter values reach the same point, choose one to see the direction of travel.

- **Adjust** changes the curve directly. Move, turn or scale a polar graph. Move the centre or change an ellipse’s axes. Drag one endpoint of a parametric line segment while the opposite end stays fixed. The slider and comparison chart also snap to recognised parameter values.
- **Line** adds a guide through two taps. Drag a purple handle to approach a possible tangent through the fixed handle. Click the equation to edit the line. Handles catch near the origin, coordinate axes, guide lines and integer positions. Keep moving to release, hold **Alt** to bypass, or switch off the magnet. Hold **Shift** to constrain a translation.
- **Keep copy** fixes one orange reference curve. Try the parametric ellipse `x = 4 cos(t), y = 2 sin(t)`. Raise the blue ellipse by 2. Subtracting the two Cartesian equations gives y = 1, hence x = ±2√3. A total shift of 4 leaves one point of contact at (0, 2). Move higher and there are no intersections.
- In **Graph settings**, **Prefer exact coordinates** shows simple fractions and radicals with a decimal approximation when the formula permits it. At t = π/4 the original ellipse gives `(2√2, √2) ≈ (2.82843, 1.41421)`. Dragging and playback use decimals. Changing the display keeps the input intact.

Key points depend on the visible window, the parameter interval and sampling. Coincident arcs have no isolated intersections. Very short branches, rapid oscillations and nearly coincident roots may be missed or merged. Check the original equations and domain before writing a proof.

### Lift a complex graph

Start on the plane. Middle-drag up or use **3D modulus** and the **Lift** slider. The base shows the input z. Height represents |w|, and hue encodes Arg w. Drag to rotate, Shift-drag to pan and use the wheel to zoom. Tap the visible surface for a reading. Middle-drag down or choose **2D plane** to flatten the graph without changing the input point.

In **Squaring**, the input 1 + i gives 2i at height 2. Move around the origin once and the colours cycle twice. In **Reciprocal**, the height tends to infinity near zero. The mesh cuts off at a labelled display limit. Readings still use the original function. A hollow dot shows the input for an undefined or clipped value.

### Reading a graph

- In **Calculus**, drag Q, the secant or the h slider towards P. At the snap, h is exactly zero and the difference quotient is undefined. Pull the two points apart and compare the slopes on each side. **Hide secant** leaves the tangent visible where it exists. Showing the secant again preserves h.
- In **Geometry**, hover over a line or curve, or tap on a touch screen. A green marker identifies nearby foci, vertices, centres, points of intersection and tangency, and chord midpoints. Drag an orange line handle towards a special point or an available tangent direction. Hold Alt to bypass snapping. Hiding the line removes its intersection labels.
- In **3D space**, choose **Both** for white contours on a surface shaded by height. **Contours** uses dark lines against a light background. Choosing a height thickens its lines without changing their colour. Compare the spacing from the top view.

### Everyday controls

- Open **History** in the editor. Search by expression or module, select an input and confirm to draw. **Restore draft** returns to the previous input. In the editor, Alt + ↑ and Alt + ↓ browse compatible expressions. The last 30 confirmed inputs stay in this browser. Removing an entry or clearing the list leaves the graph intact.
- The house button or **0** resets only the view. **Reset** in the panel restores the exercise, card or example. It keeps your answers and can be undone.
- The magnet finds nearby zeros, extrema, joins and breaks. Hold Alt to bypass it. For a piecewise function choose **Cases**, or enter `-x, x<0; x^2+1, x>=0`. The first matching branch determines the value.
- Hide the secant and Q independently of the tangent. Step through Taylor orders 0–10 with arrows. Choose **Colour**, **Contours** or **Both** on a surface, change the density and select a contour to highlight its height.
- The default exam list shows 179 questions. Select **Full bank** for the other 45. Open **Option hints** or **Hints by part** to preview a method or jump to the relevant step without answering.

### Start with one curve

Cartesian examples open with the first curve visible. Select the eye beside each other expression to compare graphs. New expressions appear immediately. **Reset** restores the example and **View** keeps the current choices. In polar and parametric examples, you can turn on projections and direction arrows in the parameter controls or open the companion graph from the toolbar.

Use **Labels** above the graph to show or hide annotations. With **Snap** enabled, hover near a zero, a y-intercept, a turning point or a piecewise boundary to see its type and coordinates. An open circle indicates an excluded point. A vertical asymptote gives only the x-value. Try `2^x` at the y-axis and hold **Alt** to bypass snapping.

On a Cartesian graph, choose **Analyse** above the canvas to find intersections, roots, extrema or y-intercepts. Each label shows the point name and coordinates as you adjust a curve. If points are crowded, zoom in or select a result to centre the view on it.

### Read intersections with rulers

In **Graphs**, open **Rulers** above the canvas. Both rulers work on Cartesian, polar, parametric and implicit graphs. All four tabs show the intersections as Cartesian coordinates.

1. Drag the **Horizontal** ruler up or down to find points at a chosen height. Move the **Vertical** ruler left or right to compare heights at a single `x`. Drag the dashed line or its arrow label. Use the label while drawing a line, tangent or point.
2. Enter a value such as `-1/2`, `sqrt(2)` or `pi/2` and press Enter. The arrows step to adjacent integers. **Reposition** brings the rulers back into view. **View** keeps their values. Press Esc during a drag to cancel it or use Undo after releasing. Saved projects remember the rulers.
3. With **Snap** on, rulers catch near extrema, zeros, corners, endpoints and discontinuities. They also catch at axes, integer ticks and intersections on the other ruler. Hold **Alt** to pass through. Switch off **Intersection coordinates** to let the class predict the values.

Try `(x^2-1)/(x-1)`. The vertical ruler snaps to `x = 1`. The graph has a hole at `(1, 2)`, so the ruler finds no function value there. Now try `x+1,x!=1;-1,x=1`. The filled point gives the value −1.

The panel lists up to 60 visible intersections per ruler. It reports overlaps and the meeting point of the two rulers separately. Numerical sampling can miss nearby roots, narrow branches or rapid oscillations. Zoom in to check.

### Explore by moving one thing at a time

1. On the **Cartesian** tab, select the blue sine expression to enter **Adjust**. Click anywhere on another expression card to switch the controls and graph handles together. You can also Tab to a formula and press Enter or Space. Hidden and locked curves retain their settings. Use the pencil to edit the formula. The maths keyboard accepts common LaTeX expressions such as `2\sin(3x+\frac{\pi}{2})` and `\log_{\frac{1}{2}}(x+2)`.
2. Drag a handle or move a slider. Type an exact value such as `pi/2` or use the play button to animate a parameter. A temporary label shows the current formula and a dashed outline shows the previous graph. The label fades about 1.2 seconds after you let go. Both aids can be disabled separately in the graph settings.
3. Try **Horizontal** and drag right by 2. The point that used to have input x now has input x+2. To recover the old input in the new graph, evaluate `f(x−2)`. In **Free drag**, hold Shift to constrain the direction temporarily. Press Esc before releasing to cancel the adjustment. Starting a two-finger zoom also cancels an unfinished adjustment.
4. Choose **Pan** to move the view. Lock a curve to preserve its shape. For a tangent, select the curve and use its tangent action, then drag T or edit the tangent point. For a line, click two points. In Geometry, use the eye button to hide or restore the line and its intersections.
5. In 3D, drag to rotate, Shift-drag or right-drag to pan and use the wheel or pinch to zoom. Press **0** to reset the view. The slice inset in a double integral can be dragged without turning the camera.
6. For polar and parametric graphs, try `\rho=4\cos\theta` and `x=4cos(t); y=2sin(t)`. Use radians. A negative radius reverses the ray. At the origin the polar angle is undetermined. Eliminating a parameter may extend a curve beyond the range actually traced.

### Read the temporary labels

Drag Q in the derivative experiment to compare the secant and tangent slopes. Move an integration limit to see the signed integral. In the complex plane, the label pairs z with its image w. On the transforms screen, click the time plot for the input formula or drag the spectrum for a harmonic or finite-window transform value. Pick a point on a wire or a patch on a surface to inspect the density or the component that contributes to the integral.

### Exploring derivatives

Open **Examples → Calculus → Derivative** or scroll to **L’Hôpital’s rule** in an ordinary derivative experiment. Choose **Derivatives** to return to the standard graph. Undo brings back the preceding experiment.

### Custom limits

[Open the custom experiment](dist/index.html#en/lhopital-custom). Enter the numerator and denominator separately. Use `x`, radians, and expressions such as `e^x`, `exp(x)`, `ln(x)`, `sin(x)`, `abs(x)` or `sqrt(x)`. You can also paste a LaTeX expression into each field.

1. Enter a constant such as `0`, `π/2` or `sqrt(2)` after `x →`. Choose **Both**, **Left**, **Right**, **+∞** or **−∞**. You can type `0+`, `0-`, `+∞` or `-inf` directly. Pause typing for an automatic check, press Enter or select **Check**. The list button opens ten practice problems.
2. Read **Step check**. When ready, select **One more** to differentiate the two parts separately. The solid blue line shows the current ratio. The orange dashes show the preceding one. Choose **Parts** to plot the current numerator and denominator. Drag the sample or try **Halve gap**, **Switch side** or **Double |x|**.
3. Select **Back**, **Back to original** or a previous expression below the graph on wider screens. **View** keeps your progress. **Export → Save project** records the inputs, direction, step and view. Opening a project checks the steps again.

| Numerator | Denominator | Target | What to look for |
| --- | --- | --- | --- |
| `exp(x)-1-x` | `x^2` | `0` | The first step is still `0/0`. The second gives `eˣ/2`, with limit `1/2`. |
| `x-sin(x)` | `x^3` | `0` | Predict the form before each step. The third gives `cos(x)/6`. |
| `sqrt(x)` | `x` | `0+` | The right-hand limit is +∞. There is no real interval on the left. |
| `abs(x)` | `x` | `0` | The left and right limits are −1 and 1. No two-sided limit exists. |
| `x^2` | `exp(x)` | `+∞` | Two steps give `2/eˣ`, which tends to zero. |
| `x` | `x+sin(x)` | `+∞` | The denominator derivative `1+cos(x)` keeps reaching zero. |
| `x+sin(x)` | `x` | `+∞` | The derivative ratio oscillates. Rewrite the original as `1+sin(x)/x` and use a bound to get 1. |

**Reading the verdict**　“Ready” means the current prerequisites hold. The next ratio still needs a limit. The loop notice gives the period. You may keep stepping to demonstrate it. The lab recognises repeated pairs and common nonzero constant factors. More involved identities can go undetected. If the check is inconclusive, simplify or check the two sides separately.

The symbolic checks cover common elementary functions. There are limits on expression size, complexity and numerical range. Each expression accepts up to 240 characters. Finite targets must have magnitude at most one million. Up to 32 steps can be expanded. Exactly repeated pairs can continue cycling. Plotted values can round and do not prove a limit.

### Guided examples

**[Two slopes](dist/index.html#en/lhopital)**

1. The blue curve shows sine in radians. The secant from O to `Q = (h, sin h)` has slope `sin h / h`. Differentiating the top and bottom separately gives `cos h / 1`, the slope of the tangent at Q.
2. Enter `pi/2`. The orange and green slopes are `2/π` and 0. Choose **Halve h** or **Other side**, or drag Q. Turn on **Parallel**. The point of contact has a coordinate ξ between 0 and h with `cos ξ = sin h / h`. As h approaches 0, so does ξ.
3. Choose **Ratios → Approach 0**. Both values approach 1. At 0 the original quotient is undefined while the derivative ratio equals 1. **Zoom in** brings the sample and limit point into focus. **View** restores the camera and keeps h.

**[An endless loop](dist/index.html#en/lhopital-loop)**

1. For `x > 0`, consider `A(x) = (eˣ − e⁻ˣ)/(eˣ + e⁻ˣ)` as x tends to positive infinity. Both parts tend to infinity. Select **One more** to differentiate each part. The ratio becomes `B(x) = 1/A(x)`. Another step returns to A.
2. **Run loop** holds x fixed while the two values take turns lighting up. Choose **Pause** and predict which expression appears at step 101. The loop itself cannot determine the limit.
3. Choose **Break the loop** to divide both parts by `eˣ`. Choose **Move right** or drag right. As the purple graph `e⁻²ˣ` tends to 0, the two ratios approach 1 from below and above. Sampling stops at `x = 8`. The simplified formula gives the limit.

**When the rule applies**　Start with 0/0 or ∞/∞. On the side of approach, both functions must be differentiable away from the point. The denominator and its derivative must be nonzero. If the ratio of derivatives has a limit, possibly infinite, so does the original ratio, with the same limit. For a two-sided limit check both sides. The sine example assumes a known derivative. If that derivative relied on the same limit, prove the limit independently to avoid circular reasoning.

### What does an integral add up?

Start in **Calculus** or **3D space** and open the integral guide. Double the radius of a circle. Its circumference doubles and its area quadruples. This tells you why choosing the object of integration matters.

| Experiment | What to try | What to notice |
| --- | --- | --- |
| 67–69. Fundamental theorem | Scrub the same vertical marker in either chart. Change the constant C and narrow the purple strip. | The slope below equals the height above. For continuous f, the change in any antiderivative is the signed integral. The two charts share their horizontal scale and can have different vertical scales. |
| 70. Double integral | Use vertical slices, horizontal slices and polar rays on the same triangle. | Each strip changes, but the total of `x+y` is 1. The polar area factor r is included automatically. |
| 71–73. Line integrals | On the helix, compare a density of 1 with a downward unit force. Reverse the path. | Length is `√(4π²+4)` in either direction. Work changes from −2 to 2 because the tangential component reverses. |
| 74–76. Surface integrals | Compare area and flux, then flip the normal. | An area element has no sign. The normal component of a vector field changes sign. A nonzero field can have zero net flux. |

### Explore an exam problem

Open **Exams → By paper** for 2018–2026 National I. The 13 papers include both streams of the earlier exams and the 2020 Shandong paper. Of 283 numbered questions, 37 on solid geometry are omitted. Merging identical questions across the two streams leaves 224 distinct tasks with 846 illustrated steps. In 48 tasks, sliders also let you test a parameter. The [index](真题目录.md) links to every question and to the source papers. Prompts are paraphrased and the translations, diagrams and solutions are teaching materials. The earlier 2020 II example and 22 postgraduate exercises are kept separately.

Choose **Next**, **Prev** or **Play**. Older interactive exercises offer **Walk through the solution**. Select a marker or open **All steps** to jump. With focus on the canvas, use the arrow keys and space bar. Home returns to the givens and End jumps to the conclusion. Written proofs are self-assessed against the solution. Leaving an exam restores the previous experiment.

Try the [checkmark example](dist/index.html#en/checkmark). Turn on **Asymptote** and select the eye beside **g(x)**. Fix a = 1 and move the level k through 2. Each tangent or intersection preset also reveals the line. Follow the link to 2018 Science question 21. In the final step the horizontal level is called a. Compare the signs of the derivative on both sides of the point of contact.

Select the eye beside **g(x)** to hide the level line and its intersections. The slant asymptote of **f(x)** and the turning points M and N remain visible. Use **Asymptote** and **Extrema labels** below the expressions independently. Hide the coordinates to keep just the points and their names while students work out the values.

### Local data and limits

- Use Export to save a graph as PNG or a project as JSON. Quiz records and card progress stay in browser storage. Moving a file or clearing browser data may affect access to local records. Switching languages uses the same records.
- Formula input supports a subset of LaTeX and elementary functions. Use brackets to specify arguments, radians for angles and `log(x,2)` for base 2. Both `ln(x)` and `log(x)` denote the natural logarithm.
- Numerical results are approximate. Narrow features, oscillations, multiple roots, singularities and improper integrals need independent checks. An answer graph illustrates the reasoning. A proof or written solution still requires the indicated argument.
- The double integral tool changes order automatically for supported regions and rectangles. Other regions can require splitting or manual bounds. The surface integral lab accepts graphs `z=g(x,y)` over its listed projections. The separate parametric surface plotter handles more general shapes.
- Fourier and Laplace transforms use finite windows. Inspect the theoretical convergence conditions when supplied. A finite sample alone cannot establish convergence.
- The source archive includes all scripts, library licences and sample previews. Run `node bundle.cjs` and `node makeSheet.cjs` for a local rebuild using the included data. Browser tests need Node.js 22 or later, Chrome and `playwright-core` 1.66.0. Run `npm ci --ignore-scripts` and `npm test` for the complete suite. See [Contributing](CONTRIBUTING.md) to run one of the four suites. Use `npm run cards` to refresh the preview data from the live canvas.
