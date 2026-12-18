# 数境mathweave

[简体中文](README.md) · **English**

> Dedicated to those three bitter, unforgettable years of my life.
>
> High school was hard. My school has since been torn down. Even if all I wanted was to sit in that classroom for a little while, I could never go back.

> 回不去了，以前的村子再也回不去    ----《迪迦奥特曼》
>
> “We can’t go back. We can never go back to the village as it was.” — *Ultraman Tiga* (translated from Chinese)

MathWeave is a maths graphing lab for teachers and students. Move a point and see what changes and what stays fixed. Draw a solution one step at a time in class, then take the same graph home to explore.

**[Download the offline lab](https://github.com/Kuuga-Yusuke/mathweave/releases/latest/download/MathWeave-offline.zip)** · [English guide](GUIDE.md#mathweave-in-english) · [Exam index in Chinese](真题目录.md) · [Releases](https://github.com/Kuuga-Yusuke/mathweave/releases)

Unzip the folder, open **数境-数学实验室.html** in a browser and choose **EN** at the top right. No installation, account or internet connection is needed. If you downloaded the source, open `dist/index.html`.

## Move a horizontal line and watch the intersections

Open **Examples → Graphs → Checkmark curve and a level line**. Set `a = 1`, select the eye beside **g(x)** to reveal the line, then select its expression. Drag the line up and down to see where it meets `f(x) = x + 1/x`.

![The line y = 2.5 meets the curve at A and B. M marks the minimum on the right branch and N the maximum on the left.](docs/checkmark-en.png)

| Level | On the graph | On paper |
| --- | --- | --- |
| `k = 2.5` | The two x-coordinates are 0.5 and 2 | `x² − 2.5x + 1 = 0` |
| `k = 2` | The points meet at M, where the line is tangent | `(x − 1)² = 0` |
| `k = 1.5` | The line passes between the branches without touching either | `k² − 4 < 0` |

Press **Esc** to finish adjusting the line. Change `a` to 4 and predict the heights of the two horizontal tangents. Choose **Left tangent** and **Right tangent** to check. For `f(x) = x + a/x` with `a > 0`, setting the discriminant of `x² − kx + a = 0` to zero gives `k = ±2√a`.

Use **Analyse** above the graph to label intersections, roots, extrema or y-intercepts with names and coordinates. If labels are crowded, select a result and zoom in. Drag the [rulers](docs/rulers-en.png) to compare points with the same x- or y-coordinate.

## Rotate a focal chord in an exam problem

Open **Exams → 2018 Paper I, Science Q19 → Rotate the chord and link MA, MB**. Drag A or B to turn the purple secant about the right focus F. The orange lines MA and MB follow the moving intersections. Turn the secant until it is vertical and watch the sum of the slopes of MA and MB.

![The purple chord AB passes through F. The orange lines pass through M and their slopes add to zero.](docs/focal-en.png)

Choose **Question** to return to the proof. Read a hint for each option or part, then use **Prev**, **Next** or **Play** to follow the construction lines, points and formulas.

The **exam bank** covers 13 papers from the 2018–2026 Chinese National I series. It includes 224 problems and 846 illustrated steps, with solid geometry excluded and duplicate questions from the arts and science papers combined. The main list features 179 problems. Choose **Full bank** or **By paper** for the rest. The adapted questions, diagrams and translations are unofficial teaching materials. [Browse the questions and source papers](真题目录.md)

## Choose an experiment

| Topic | Try it |
| --- | --- |
| [Piecewise functions](docs/piece-en.png) | Open **Piecewise graph and endpoints** and set `a = −1`. Drag the vertical ruler to `x = 1`. Compare the left-hand limit of 5 with the function value of 3. |
| [Derivatives and limits](GUIDE.md#custom-limits) | In **L’Hôpital’s rule → Custom**, enter `exp(x)-1-x` over `x^2` with `x → 0`. Select **One more** twice and compare the graphs with the limit `1/2`. |
| [Geometry](docs/definition-en.png) | Load the **Definition of an ellipse** board and drag P. Check whether the distances from P to the two foci still add up to 8. |
| [3D graphs](docs/surface-en.png) | Open **Contour lines on a hill** and choose **Top**. Compare slopes where the contours are close together and far apart, keeping the height interval fixed. |

<details>
<summary>Open the 10 classroom boards in the offline download</summary>

Choose **Export → Open project** and select a file from the `boards` folder.

| Topic | Boards |
| --- | --- |
| Curves | [Circle family](boards/circle-family.json) · [Definition of an ellipse](boards/ellipse-definition.json) · [Common chord of a circle and an ellipse](boards/bound-intersections.json) |
| Measuring and labelling | [Chord and arc midpoints](boards/chord.json) · [Line angles](boards/angles.json) · [Labels and exact chord length](boards/labels.json) |
| Linked lines | [Moving secant](boards/linked-secants.json) · [2018 focal chord](boards/focal-chord.json) · [Hyperbola and triangle](boards/hyperbola-triangle.json) · [Fixed point, intersection and midpoint](boards/mixed-points.json) |

</details>

## Before and after class

- **Enter a formula.** Use **Alt + ↑ / ↓** to recall recent formulas. Or open **数境-LaTeX试绘卡.html** in the same folder, choose **EN** and try one of the 76 cards.
- **Reset the view.** Select the house icon or press **0** on the canvas to keep your parameters, drawings and solution steps. **Reset** in the panel starts the activity over.
- **Save your work.** Export a PNG for slides or a JSON project to continue on another device. Answers, formula history and card progress stay in the current browser.
- **Check the result.** Sampling and rounding can hide discontinuities, repeated roots and rapid oscillations. Use the graph to form a conjecture, then verify it using definitions and a proof.

## Get involved

[Report a mistake or share a teaching idea](https://github.com/Kuuga-Yusuke/mathweave/issues/new/choose). Please remove names, student IDs and school details from public reports. See [Contributing](CONTRIBUTING.md) for development instructions and [Security](SECURITY.md) for private reports.

The original code and documentation are available under the [MIT licence](LICENSE). See [Sources and third-party notices](THIRD_PARTY_NOTICES.md) for the libraries, fonts, exam references and quotation.
