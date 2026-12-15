# 数境mathweave

[简体中文](README.md) · **English**

> Dedicated to those three bitter, unforgettable years of my life.
>
> High school was hard. My school has since been torn down. Even if all I wanted was to sit in that classroom for a little while, I could never go back.

> 回不去了，以前的村子再也回不去    ----《迪迦奥特曼》
>
> “We can’t go back. We can never go back to the village as it was.” — *Ultraman Tiga* (translated from Chinese)

MathWeave is an offline maths lab for teachers and students. Move a point and see what changes and what stays fixed. Draw a solution one step at a time in class, then take the same graph home to explore.

**[Download the offline lab](https://github.com/Kuuga-Yusuke/mathweave/releases/latest/download/MathWeave-offline.zip)** · [English guide](GUIDE.md#mathweave-in-english) · [Exam index in Chinese](真题目录.md) · [Releases](https://github.com/Kuuga-Yusuke/mathweave/releases)

Unzip the folder, open **数境-数学实验室.html** in a browser and choose **EN** at the top right. No installation, account or internet connection is needed. If you downloaded the source, open `dist/index.html`.

![A hill in MathWeave. White contours join points at the same height. The panel controls their spacing and display.](docs/surface-en.png)

## Start a lesson with one question

**What happens to the slope of a secant when its two points coincide?**

1. In **Examples → Calculus → From secant to tangent**, open `f(x) = x²/2`. Set the x-coordinate of P to 1.
2. Ask for a prediction. Set the horizontal step h to 1 and then −1. The secant slopes are 1.5 and 0.5. Drag the orange point Q towards P from both sides.
3. Q snaps to P. At h = 0 the difference quotient is undefined. Pull Q slightly away and observe the slopes approaching 1 from either side. Choose **Hide secant** to leave the tangent on screen. Ask why the derivative is 1.

In **Geometry**, hover over an ellipse to read off its foci, vertices and intersections. Drag an orange handle until the two intersections meet at a point of tangency. Toggle the magnet to turn snapping on or off, or hold Alt to bypass it temporarily.

<details>
<summary>See the focus and intersection coordinates on the graph</summary>

![A green marker shows the name and coordinates of the left focus of an ellipse.](docs/geometry-en.png)

</details>

## Try it yourself

| Question | Experiment |
| --- | --- |
| When does an intersection disappear? | Plot `y = x + 1/x` and the horizontal line `y = k`. Move k from 2.5 through 2 to 1.5. Watch the positive branch. |
| Which side of the hill is steeper? | Open **Contour lines on a hill** and select **Top**. Pick a white line to read its height. Switch to **Contours** and compare distances for equal changes in height. |
| Why draw that extra line? | Find a question in **Exams** by topic, year or paper. Read a hint for an option or part. Use **Prev**, **Next** or **Play** to follow the drawing. |
| How do I graph a formula? | Open **数境-LaTeX试绘卡.html** in the same folder. Select **EN**, load one of the 76 cards and change a parameter. |

**Exam coverage**　The 13 papers in the 2018–2026 Chinese National I series include the earlier arts and science streams and the 2020 Shandong paper. Removing solid geometry and merging duplicate questions leaves 224 problems with 846 illustrated steps. The main list shows 179. Open **Full bank** or **By paper** for the rest. The teaching prompts, diagrams and translations are unofficial. The [index](真题目录.md) links to the source papers.

## Before and after class

- The house button or **0** on the canvas resets the view while keeping parameters, drawings and solution steps. **Reset** in the panel starts the example or problem over.
- Use **Alt + ↑ / ↓** in the editor to recall recent formulas. The browser can remember up to 30 confirmed entries. Use **Cases** to enter a piecewise function one branch at a time.
- **Export PNG** for slides or save a **JSON project** to continue the current experiment on another device. Answers, formula history and card progress stay in browser storage. Moving the files or clearing browser data may affect these records.
- Sampling and rounding can hide discontinuities, repeated roots and rapid oscillations. Use the graph to form a conjecture, then check the definitions and write out the proof.

## Get involved

[Report a mistake or share a teaching idea](https://github.com/Kuuga-Yusuke/mathweave/issues/new/choose). Please remove names, student IDs and school details from public reports. See [Contributing](CONTRIBUTING.md) for development instructions and [Security](SECURITY.md) for private reports.

The original code and documentation are available under the [MIT licence](LICENSE). See [Sources and third-party notices](THIRD_PARTY_NOTICES.md) for the libraries, fonts, exam references and quotation.
