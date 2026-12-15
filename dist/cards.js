'use strict';
const formulaCards=[
 {
  "group": 0,
  "type": "plot",
  "title": "四个参数的正弦波",
  "entries": {
   "raw": "a\\sin(bx+c)+d"
  },
  "fields": {
   "p.a": 2,
   "p.b": 2,
   "p.c": 0,
   "p.d": 0
  },
  "note": "点「调形」上下拖蓝点、左右拖绿点。初始振幅 2，周期 π。锁定这条曲线后平移视角，形状应保持不变。"
 },
 {
  "group": 0,
  "type": "plot",
  "title": "随距离衰减的振荡",
  "entries": {
   "raw": "3e^{-\\frac{x^2}{8}}\\cos(5x)"
  },
  "fields": {},
  "note": "关于 y 轴对称，中心峰值为 3。向两侧看，同样密的波峰越来越低。"
 },
 {
  "group": 0,
  "type": "plot",
  "title": "分式与断点",
  "entries": {
   "raw": "\\frac{x^2-1}{x^2-4}"
  },
  "fields": {},
  "note": "零点是 −1 和 1。x = ±2 处应断开，远处逐渐靠近 y = 1。"
 },
 {
  "group": 0,
  "type": "plot",
  "title": "根式与定义域",
  "entries": {
   "raw": "\\sqrt{9-x^2}"
  },
  "fields": {},
  "note": "只画出半径为 3 的上半圆。x 超出 [−3, 3] 时没有实数值。"
 },
 {
  "group": 0,
  "type": "polar",
  "title": "五瓣玫瑰线",
  "entries": {
   "raw": "4\\cos(5\\theta)"
  },
  "fields": {
   "t0": "0",
   "t1": "2\\pi"
  },
  "note": "共有五瓣。勾选「只画已经走过的部分」再播放 θ，观察负半径的方向。"
 },
 {
  "group": 0,
  "type": "polar",
  "title": "心形线",
  "entries": {
   "raw": "2(1-\\cos(\\theta))"
  },
  "fields": {
   "t0": 0,
   "t1": "2\\pi"
  },
  "note": "尖点在原点，最左点是 (−4, 0)。将减号改成加号可左右翻转。"
 },
 {
  "group": 0,
  "type": "param2",
  "title": "李萨如曲线",
  "entries": {
   "X": "4\\sin(3t)",
   "Y": "3\\sin(2t)"
  },
  "fields": {
   "t0": 0,
   "t1": "2\\pi"
  },
  "note": "两行分别填入 x(t) 和 y(t)。播放 t，横向振荡三次、纵向两次后回到起点。"
 },
 {
  "group": 0,
  "type": "param2",
  "title": "四尖星形线",
  "entries": {
   "X": "4\\cos^3(t)",
   "Y": "4\\sin^3(t)"
  },
  "fields": {
   "t0": 0,
   "t1": "2\\pi"
  },
  "note": "四个尖点分别在两条坐标轴上，到原点的距离都是 4。"
 },
 {
  "group": 1,
  "type": "implicit",
  "title": "椭圆和水平切线",
  "entries": {
   "raw": "\\frac{x^2}{16}+\\frac{y^2}{9}=1"
  },
  "fields": {},
  "note": "横向半轴 4，纵向半轴 3。在「解析几何 → 椭圆」设 a=4、b=3，中心 (0,0)，斜率 m=0，纵截距 c=3，得到上方切线。"
 },
 {
  "group": 1,
  "type": "implicit",
  "title": "双曲线与渐近线",
  "entries": {
   "raw": "\\frac{x^2}{9}-\\frac{y^2}{4}=1"
  },
  "fields": {},
  "note": "顶点在 (±3, 0)。在「解析几何 → 双曲线」设 a=3、b=2，中心 (0,0)，勾选焦点与渐近线，斜率应为 ±2/3。"
 },
 {
  "group": 1,
  "type": "implicit",
  "title": "抛物线与焦点弦",
  "entries": {
   "raw": "y^2=8x"
  },
  "fields": {},
  "note": "焦点 (2,0)。在「解析几何 → 抛物线」把焦距参数 a 设为 2，顶点 (0,0)，勾选竖直线并把横坐标设为 2，可看到 (2, ±4)。"
 },
 {
  "group": 1,
  "type": "implicit",
  "title": "平移后的圆",
  "entries": {
   "raw": "(x-1)^2+(y+1)^2=4"
  },
  "fields": {},
  "note": "圆心是 (1, −1)，半径是 2。在「解析几何 → 圆」按这三个数设置，直线 y=1 和它相切。"
 },
 {
  "group": 1,
  "type": "implicit",
  "title": "隐式心形曲线",
  "entries": {
   "raw": "(x^2+y^2-1)^3=x^2y^3"
  },
  "fields": {},
  "note": "关于 y 轴对称。放大原点附近，观察上方凹口和下方尖点。",
  "view": [
   0,
   0.15,
   2.45
  ]
 },
 {
  "group": 1,
  "type": "implicit",
  "title": "横向双纽线",
  "entries": {
   "raw": "(x^2+y^2)^2=12(x^2-y^2)"
  },
  "fields": {},
  "note": "在原点相交成横放的 8 字。交叉点是奇点，不能把它当作普通光滑点求唯一切线。",
  "view": [
   0,
   0,
   1.35
  ]
 },
 {
  "group": 2,
  "type": "diff",
  "title": "切线与导数",
  "entries": {
   "raw": "x^3-3x"
  },
  "fields": {
   "x0": 0,
   "h": 0.5
  },
  "note": "原点处切线为 y=−3x。连续点「让 h 减半」，割线斜率趋近 −3。",
  "view": [
   0,
   0,
   1.4
  ]
 },
 {
  "group": 2,
  "type": "diff",
  "title": "尖点处的左右斜率",
  "entries": {
   "raw": "\\left|x\\right|"
  },
  "fields": {
   "x0": 0,
   "h": 0.5
  },
  "note": "点「换到另一侧」。右斜率为 1，左斜率为 −1，原点不可导。"
 },
 {
  "group": 2,
  "type": "limit",
  "title": "三角函数的重要极限",
  "entries": {
   "raw": "\\frac{1-\\cos(x)}{x^2}"
  },
  "fields": {
   "x0": 0,
   "h": 0.1
  },
  "note": "原点处没有定义。缩小取样距离，左右两边都靠近 0.5。",
  "view": [
   0,
   0.4,
   1.65
  ]
 },
 {
  "group": 2,
  "type": "limit",
  "title": "指数函数的极限",
  "entries": {
   "raw": "\\frac{e^x-1}{x}"
  },
  "fields": {
   "x0": 0,
   "h": 0.1
  },
  "note": "左右两边都靠近 1，一边略小，一边略大。"
 },
 {
  "group": 2,
  "type": "area",
  "title": "反正切的积分",
  "entries": {
   "raw": "\\frac{1}{1+x^2}"
  },
  "fields": {
   "lo": -1,
   "hi": 1
  },
  "note": "积分值为 π/2，约 1.570796。增加矩形数，比较中点求和与数值积分。",
  "view": [
   0,
   0.65,
   2.2
  ]
 },
 {
  "group": 2,
  "type": "area",
  "title": "正负面积抵消",
  "entries": {
   "raw": "\\sin(x)"
  },
  "fields": {
   "lo": 0,
   "hi": "2\\pi"
  },
  "note": "一个完整周期的定积分是 0，几何面积为 4。",
  "view": [
   3.141592653589793,
   0,
   1.48
  ]
 },
 {
  "group": 2,
  "type": "taylor",
  "title": "指数函数的近似",
  "entries": {
   "raw": "e^x"
  },
  "fields": {
   "x0": 0,
   "n": 5
  },
  "note": "在 0 处展开。调高阶数，橙色多项式与蓝线在原点附近贴得更紧。"
 },
 {
  "group": 3,
  "type": "surface",
  "title": "鞍面",
  "entries": {
   "raw": "\\frac{x^2-y^2}{4}"
  },
  "fields": {
   "span": 4
  },
  "note": "沿 x 方向向上，沿 y 方向向下。打开水平截面并取高度 0，得到两条交叉直线。"
 },
 {
  "group": 3,
  "type": "surface",
  "title": "墨西哥帽",
  "entries": {
   "raw": "3(1-\\frac{x^2+y^2}{2})e^{-\\frac{x^2+y^2}{2}}"
  },
  "fields": {
   "span": 4
  },
  "note": "中心高度为 3，周围有环形低谷。半径为 √2 的圆上高度为 0。"
 },
 {
  "group": 3,
  "type": "surface",
  "title": "旋转波纹",
  "entries": {
   "raw": "2\\cos(\\sqrt{x^2+y^2})"
  },
  "fields": {
   "span": 8
  },
  "note": "从俯视图看是同心圆。绕 z 轴旋转时，图形保持轴对称。"
 },
 {
  "group": 3,
  "type": "surface",
  "title": "双向波浪",
  "entries": {
   "raw": "2\\sin(x)\\cos(y)"
  },
  "fields": {
   "span": 5
  },
  "note": "两个方向都有周期性，峰高 2、谷低 −2。"
 },
 {
  "group": 3,
  "type": "double",
  "title": "三角形区域上的二重积分",
  "entries": {
   "raw": "x+y",
   "low": "0",
   "high": "2-x"
  },
  "fields": {
   "x1": 0,
   "x2": 2
  },
  "note": "使用直角坐标，外层 x，内层 y。俯视为直角三角形，积分值为 8/3，约 2.666667。",
  "view": null,
  "mode": "xy"
 },
 {
  "group": 3,
  "type": "double",
  "title": "圆盘上的抛物面体积",
  "entries": {
   "raw": "4-x^2-y^2",
   "low": "0",
   "high": "2"
  },
  "fields": {
   "x1": 0,
   "x2": "2\\pi"
  },
  "note": "先开启「使用极坐标」。系统会计入面积元中的 r，公式里无需再乘。体积为 8π，约 25.132741。",
  "view": null,
  "mode": "polar"
 },
 {
  "group": 3,
  "type": "double",
  "title": "圆弧与直线之间",
  "entries": {
   "raw": "\\frac{x}{\\sqrt{x^2+y^2}}",
   "low": "\\sqrt{1-y^2}",
   "high": "1"
  },
  "fields": {
   "x1": -1,
   "x2": 1
  },
  "note": "用直角坐标并勾选「先对 x 积分」。俯视时位于右半圆的外侧、x=1 左侧，积分约 0.295587。",
  "view": null,
  "mode": "yx"
 },
 {
  "group": 3,
  "type": "param",
  "title": "圆环面",
  "entries": {
   "X": "(3+\\cos(v))\\cos(u)",
   "Y": "(3+\\cos(v))\\sin(u)",
   "Z": "\\sin(v)"
  },
  "fields": {
   "u1": "2\\pi",
   "v1": "2\\pi"
  },
  "note": "在三个输入框分别粘贴。主半径为 3，管半径为 1。缩小 u 的上界能把圆环打开。"
 },
 {
  "group": 3,
  "type": "param",
  "title": "椭球面",
  "entries": {
   "X": "4\\sin(v)\\cos(u)",
   "Y": "2\\sin(v)\\sin(u)",
   "Z": "3\\cos(v)"
  },
  "fields": {
   "u1": "2\\pi",
   "v1": "\\pi"
  },
  "note": "x、y、z 方向的三个半轴长分别为 4、2、3。切换三种标准视图比较。"
 },
 {
  "group": 3,
  "type": "solid",
  "title": "平面截球",
  "entries": {},
  "fields": {
   "r": "3",
   "u": "0",
   "v": "0",
   "d": "\\sqrt{5}"
  },
  "note": "在参数框逐个填写。球半径为 3，水平面高度 √5，截圆半径为 2。把截距改成 3，截圆缩成切点。"
 },
 {
  "group": 4,
  "type": "domain",
  "title": "三次映射",
  "entries": {
   "raw": "z^3"
  },
  "fields": {
   "re": 1,
   "im": 1
  },
  "note": "输入 1+i，输出 −2+2i。沿原点绕一圈，颜色循环三次。"
 },
 {
  "group": 4,
  "type": "domain",
  "title": "零点和极点",
  "entries": {
   "raw": "\\frac{z^3-1}{z^2+1}"
  },
  "fields": {
   "re": 1,
   "im": 0
  },
  "note": "z=1 处输出为 0。分母在 i 和 −i 为零，附近颜色趋亮。"
 },
 {
  "group": 4,
  "type": "domain",
  "title": "分式线性映射",
  "entries": {
   "raw": "\\frac{z-1}{z+1}"
  },
  "fields": {
   "re": 0,
   "im": 1
  },
  "note": "输入 i，输出 i。沿虚轴移动时，输出的模保持为 1。"
 },
 {
  "group": 4,
  "type": "domain",
  "title": "复指数",
  "entries": {
   "raw": "e^z"
  },
  "fields": {
   "re": 0,
   "im": "\\pi"
  },
  "note": "输入 πi，输出约为 −1。沿虚轴方向移动 2π，颜色和亮度重复。"
 },
 {
  "group": 4,
  "type": "domain",
  "title": "平方根主值",
  "entries": {
   "raw": "\\sqrt{z}"
  },
  "fields": {
   "re": 0,
   "im": 2
  },
  "note": "输入 2i，输出为 1+i。比较负实轴上下两侧的颜色。"
 },
 {
  "group": 5,
  "type": "fourier",
  "title": "两种频率的叠加",
  "entries": {
   "raw": "\\sin(2\\pi t)+\\frac{1}{2}\\cos(6\\pi t)"
  },
  "fields": {
   "T": 2,
   "freq": 1
  },
  "note": "频谱在 ±1 和 ±3 Hz 附近出现峰。分别选中 1 Hz 与 3 Hz，幅值约为 2 和 1。"
 },
 {
  "group": 5,
  "type": "fourier",
  "title": "高斯脉冲",
  "entries": {
   "raw": "e^{-\\pi t^2}"
  },
  "fields": {
   "T": 3,
   "freq": 0
  },
  "note": "时域和频域都是钟形，零频处的幅值接近 1。"
 },
 {
  "group": 5,
  "type": "fourier",
  "title": "矩形脉冲",
  "entries": {
   "raw": "\\operatorname{rect}(t)"
  },
  "fields": {
   "T": 2,
   "freq": 1
  },
  "note": "宽度为 1 的矩形脉冲，频谱在 ±1 Hz 附近第一次降到 0。"
 },
 {
  "group": 5,
  "type": "series",
  "title": "方波重建",
  "entries": {
   "raw": "\\operatorname{sign}(\\sin(\\pi t))"
  },
  "fields": {
   "period": 2,
   "N": 15
  },
  "note": "从低阶调到 15 阶。主要是奇次谐波，跳变附近的过冲逐渐变窄。"
 },
 {
  "group": 5,
  "type": "series",
  "title": "三角波重建",
  "entries": {
   "raw": "2\\left|t\\right|-1"
  },
  "fields": {
   "period": 2,
   "N": 9
  },
  "note": "一个周期取 [−1,1]，周期延拓后为三角波。与方波比较，高阶系数衰减更快。"
 },
 {
  "group": 5,
  "type": "laplace",
  "title": "指数衰减",
  "entries": {
   "raw": "e^{-t}"
  },
  "fields": {
   "sigma": 1,
   "omega": 0,
   "T": 8
  },
  "note": "在 s = 1 处，有限窗数值接近 1/2。将 σ 增大，衰减更快。"
 },
 {
  "group": 5,
  "type": "laplace",
  "title": "先升后降的脉冲",
  "entries": {
   "raw": "t e^{-t}"
  },
  "fields": {
   "sigma": 1,
   "omega": 0,
   "T": 8
  },
  "note": "在 s = 1 处，有限窗数值接近 1/4。原信号在 t = 1 处最高。"
 },
 {
  "group": 5,
  "type": "laplace",
  "title": "阻尼振荡",
  "entries": {
   "raw": "e^{-t}\\sin(3t)"
  },
  "fields": {
   "sigma": 1,
   "omega": 0,
   "T": 8
  },
  "note": "在 s = 1 处，有限窗数值接近 3/13，约 0.230769。扫动 ω 比较复数读数。"
 },
 {
  "group": 6,
  "type": "compute",
  "title": "嵌套分式和根号",
  "entries": {
   "raw": "\\frac{1+\\sqrt{5}}{2}"
  },
  "fields": {},
  "note": "黄金比例，约 1.618034。"
 },
 {
  "group": 6,
  "type": "compute",
  "title": "三角恒等式",
  "entries": {
   "raw": "\\sin^2(\\frac{\\pi}{7})+\\cos^2(\\frac{\\pi}{7})"
  },
  "fields": {},
  "note": "结果应为 1。这里使用弧度制。"
 },
 {
  "group": 6,
  "type": "compute",
  "title": "对数下标",
  "entries": {
   "raw": "\\log_{2}(32)"
  },
  "fields": {},
  "note": "以 2 为底，结果应为 5。"
 },
 {
  "group": 6,
  "type": "compute",
  "title": "阶乘与组合数",
  "entries": {
   "raw": "\\frac{10!}{3!7!}"
  },
  "fields": {},
  "note": "从 10 个对象中取 3 个，结果应为 120。"
 },
 {
  "group": 6,
  "type": "equation",
  "title": "一元二次方程",
  "entries": {},
  "fields": {
   "A": "1",
   "B": "-\\sqrt{2}",
   "C": "-4"
  },
  "note": "逐一填入三个系数。两个根为 2√2 与 −√2。"
 },
 {
  "group": 6,
  "type": "matrix",
  "title": "验证旋转矩阵",
  "entries": {
   "ma": "\\frac{1}{2} -\\frac{\\sqrt{3}}{2}\n\\frac{\\sqrt{3}}{2} \\frac{1}{2}",
   "mb": "1\n0"
  },
  "fields": {},
  "note": "空格分列，换行分行。A 的行列式为 1，A 乘 B 得到 (1/2, √3/2) 的列向量。"
 },
 {
  "group": 6,
  "type": "vector",
  "title": "点积和夹角",
  "entries": {
   "va": "\\sqrt{3} 1",
   "vb": "-1 \\sqrt{3}"
  },
  "fields": {},
  "note": "两向量长都为 2，点积是 0，夹角是 90°。"
 },
 {
  "group": 6,
  "type": "stats",
  "title": "样本统计",
  "entries": {
   "values": "1 2 \\sqrt{9} 4 5"
  },
  "fields": {},
  "note": "平均数和中位数都应为 3。"
 },
 {
  "group": 6,
  "type": "coord",
  "title": "平面坐标转换",
  "entries": {},
  "fields": {
   "X": "1",
   "Y": "\\sqrt{3}"
  },
  "note": "极径 2，方向角为 π/3，也就是 60°。"
 },
 {
  "group": 0,
  "type": "plot",
  "title": "斜率与截距",
  "entries": {
   "raw": "\\frac{3x-2}{2}"
  },
  "fields": {},
  "note": "点曲线，应识别斜率 1.5、截距 −1。选择「调形」拖两个彩色点，比较转动和平移。"
 },
 {
  "group": 0,
  "type": "plot",
  "title": "相位和水平平移",
  "entries": {
   "raw": "2\\sin(3x+\\frac{\\pi}{2})"
  },
  "fields": {},
  "note": "初相位为 π/2，图像相对 2sin(3x) 左移 π/6。试着把水平平移再设成 π/6。"
 },
 {
  "group": 0,
  "type": "plot",
  "title": "指数系数",
  "entries": {
   "raw": "2e^{-\\frac{x}{2}}+1"
  },
  "fields": {},
  "note": "初始函数递减，在 (0, 3) 穿过纵轴。把指数系数调为正数再观察。"
 },
 {
  "group": 0,
  "type": "plot",
  "title": "底数小于 1 的对数",
  "entries": {
   "raw": "\\log_{\\frac{1}{2}}(x+2)"
  },
  "fields": {},
  "note": "定义域为 x>−2，零点为 −1。改为底数 2，图像关于 x 轴翻转。"
 },
 {
  "group": 0,
  "type": "polar",
  "title": "过极点的圆",
  "entries": {
   "raw": "4\\cos\\theta"
  },
  "fields": {
   "t0": 0,
   "t1": "2\\pi"
  },
  "note": "令 θ=π，极径为 −4，点仍在 (4, 0)。试试「化为参数方程」。"
 },
 {
  "group": 0,
  "type": "polar",
  "title": "从焦点看离心率",
  "entries": {
   "raw": "\\frac{2}{1+0.6\\cos\\theta}"
  },
  "fields": {
   "t0": 0,
   "t1": "2\\pi"
  },
  "note": "依次输入 e=0、0.6、1、1.3。可以看到圆、椭圆、抛物线和双曲线。"
 },
 {
  "group": 0,
  "type": "param2",
  "title": "联动椭圆的两个半轴",
  "entries": {
   "X": "4\\cos(t)",
   "Y": "2\\sin(t)"
  },
  "fields": {
   "t0": 0,
   "t1": "2\\pi"
  },
  "note": "把离心率改为 0.6。水平半轴仍为 4，竖直半轴应为 3.2。"
 },
 {
  "group": 0,
  "type": "param2",
  "title": "直线参数的几何意义",
  "entries": {
   "X": "1+t\\cos(a)",
   "Y": "-1+t\\sin(a)"
  },
  "fields": {
   "t0": -5,
   "t1": 5,
   "p.a": "\\frac{\\pi}{4}"
  },
  "note": "取 t=3，动点距 (1,−1) 为 3。切换 t 的正负只改变位移方向。"
 },
 {
  "group": 1,
  "type": "implicit",
  "title": "竖直长轴的椭圆",
  "entries": {
   "raw": "\\frac{(x-1)^2}{4}+\\frac{(y+1)^2}{16}=1"
  },
  "fields": {},
  "note": "中心 (1,−1)，长半轴 4。把 e 改成 0.6，横向半轴应成为 3.2。"
 },
 {
  "group": 2,
  "type": "diff",
  "title": "相位和切线斜率",
  "entries": {
   "raw": "a\\sin(2x)"
  },
  "fields": {
   "x0": 0,
   "h": 0.4,
   "p.a": 2
  },
  "note": "在原点的导数为 4。把相位调到 π/2，此处切线变成水平线。"
 },
 {
  "group": 3,
  "type": "surface",
  "title": "实时改变曲率",
  "entries": {
   "raw": "2x^2-y^2"
  },
  "fields": {
   "span": 3
  },
  "note": "保持 y² 系数为负，把 x² 系数从 2 调到 −1。观察鞍面如何变成开口向下的曲面。"
 },
 {
  "group": 4,
  "type": "domain",
  "title": "复平面上的平移",
  "entries": {
   "raw": "(z-1)^2"
  },
  "fields": {
   "re": 1,
   "im": 0
  },
  "note": "输入点 1 映射到 0。沿实轴再向右平移 1，颜色汇聚点也应移到 2。"
 },
 {
  "group": 5,
  "type": "fourier",
  "title": "正弦波的幅值与相位",
  "entries": {
   "raw": "2\\sin(2\\pi t)"
  },
  "fields": {
   "T": 2,
   "freq": 1
  },
  "note": "整周期的观测窗口内，改变相位，比较 1 Hz 处的幅值和相位。"
 }
];

function formulaCardState(id){
  const card=formulaCards[id];
  if(!card)throw Error('没有这个试绘示例');
  const {type,entries,fields,group}=card;
  let mod=['plot','plot','calc','space','complex','signal','kit'][group];
  const i=card.preset==='ftc'?examples.calc.findIndex(e=>e.data.areaMode==='ftc'):card.preset==='wedge'?wedgeExample:studyIds[card.preset]??examples[mod].findIndex(e=>e.type===type);
  let st=fromExample(mod,i);
  if(type==='plot'){
    st.curves=[{raw:entries.raw,color:colors[0]}];st.p={};st.analysis='none';
    if(id===0)st.tool='adjust'
  }else if(type==='implicit'){
    const a=entries.raw.split('=');
    st.raw=a.length===2?'('+a[0]+')-('+a[1]+')':a[0];st.level=0
  }else Object.assign(st,entries);
  if(type==='double'){st.polar=card.mode==='polar';st.swap=card.mode==='yx'}
  if(type==='param2'&&st.X==='1+t\\cos(a)')st.ranges={a:[-3.15,3.15,.01]};
  st.p??={};st.initial={};
  for(const [k,v] of Object.entries(fields)){
    let n=parseValue(v);
    set(k,n,st);
    if(k.startsWith('p.'))st.initial[k.slice(2)]=n
  }
  if(type==='plot')st.curves[0].initial={...st.initial};
  if(card.view){let [x,y,z]=card.view;st.view={x,y,z}}
  st.card=id;st.custom=true;return st
}
function openFormulaCard(id){
  if(!formulaCards[id])return;
  if(modal.open)modal.close();if(S.exam)exitExam();
  stopMotion();saveUndo();rememberPlane();
  const next=formulaCardState(+id);
  if(next.mod!==S.mod)saved[S.mod]=structuredClone(S);
  S=next;render(true)
}
function cardBrowser(group){
  const groups=['函数绘图','解析几何','微积分','三维空间','复变函数','工程变换','工具箱'];
  const choices='<div class="cardnav">'+groups.map((name,i)=>button('formulaCards:'+i,'',name,i===group?'active':'')).join('')+'</div>';
  const cards=formulaCards.map((card,i)=>{
    if(card.group!==group||card.type==='stats')return '';
    const preview=Object.entries(card.entries).map(([k,v])=>esc((k!=='raw'?k.toLowerCase()+' = ':'')+v)).join('<br>')||Object.entries(card.fields).map(([k,v])=>esc(k+' = '+v)).join('　');
    return `<button class="study-formula" data-act="card:${i}"><span><b>${i+1}. ${esc(card.title)}</b><code>${preview}</code><small>${esc(card.note)}</small></span>${I('chevron-right',17)}</button>`
  }).join('');
  showDialog('LaTeX 试绘卡','<div class="stack">'+choices+'<p class="small">选择一张卡，即可把公式和测试参数一起载入。点撤销可返回原图。</p><div class="cardlist">'+cards+'</div></div>',true)
}
function cardTip(){
  const card=formulaCards[S.card];if(!card)return '';
  return '<button class="tipcard" data-act="formulaCards:'+card.group+'"><b>'+I('lightbulb',17)+'试绘 '+(S.card+1)+' · '+esc(card.title)+'</b><span class="question">'+esc(card.note)+'</span><span class="moretip">更多试绘卡 '+I('chevron-right',14)+'</span></button>'
}
Object.assign(actions,{card:i=>openFormulaCard(+i),formulaCards:i=>cardBrowser(+(i??Object.keys(modules).indexOf(S.mod)))});
