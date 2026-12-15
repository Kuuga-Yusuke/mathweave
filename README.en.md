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

![A hill in MathWeave. White contours join points at the same height. The panel controls their spacing and display.](docs/surface-en.png)

## Start a lesson with one question

**What happens to the slope of a secant when its two points coincide?**

1. In **Examples → Calculus → From secant to tangent**, open `f(x) = x²/2`. Set the x-coordinate of P to 1.
2. Ask for a prediction. Set the horizontal step h to 1 and then −1. The secant slopes are 1.5 and 0.5. Drag the orange point Q towards P from both sides.
3. Q snaps to P. At h = 0 the difference quotient is undefined. Pull Q slightly away and observe the slopes approaching 1 from either side. Choose **Hide secant** to leave the tangent on screen. Ask why the derivative is 1.

## Which two lengths add up to a constant?

In **Geometry**, add an **Ellipse**. Turn on **Definition**, **Focal distance** and **Semi-axes**. Or choose **Export → Open project** and load [Definition of an ellipse](boards/ellipse-definition.json).

Drag the green point P or play the slider. One segment grows as the other shrinks. Their lengths add up to 8. Change the semi-major axis from 4 to 5, leaving the semi-minor axis at 3. Ask students to predict the new sum and the distance between the foci before checking the labels.

![The two distances from P are about 5.629 and 2.371. The semi-axes are 4 and 3 and the foci are 2√7 apart.](docs/definition-en.png)

## What happens to a common chord as the circle moves?

Open [Common chord of a circle and an ellipse](boards/bound-intersections.json) and drag the centre of the orange circle. The green line follows A and B. Pull the circle clear of the ellipse and bring it back. Why does a single point of contact fail to determine this line?

With snapping on, choose **Draw line** and click the two intersections in turn. For an existing line, select **Bind intersections**. Choose **Detach** to keep the line in its current position.

![A green line through the two intersections of a blue ellipse and an orange circle. The panel shows the equation and both coordinates.](docs/binding-en.png)

## Which angles stay equal as the chord turns?

Open **Exams → 2018 Paper I, Science Q19 → Rotate the chord and link MA, MB** or load [the focal chord board](boards/focal-chord.json).

Drag A or B. The purple line turns around the right focus F, and the orange lines MA and MB keep passing through M. Predict the sum of their slopes. Try **Horizontal** and **Vertical**. Why do MA and MB still have slopes when the secant is vertical? Select **Question** to return to the proof.

![A purple chord through F and two orange lines through M. The slopes of MA and MB add to zero.](docs/focal-en.png)

To build your own experiment, draw a secant and select **Link to point → Pick point on graph**. Select the linked pair, choose **Triangle** and turn on **Label linked lines**. Hide the curve, the secant, MA or MB and ask students to reconstruct the missing part.

## Nine classroom boards

The offline ZIP includes nine classroom boards. Choose **Export → Open project** and select a file from `boards`.

| Topic | Boards |
| --- | --- |
| Curves | [Circle family](boards/circle-family.json) · [Definition of an ellipse](boards/ellipse-definition.json) · [Common chord of a circle and an ellipse](boards/bound-intersections.json) |
| Measuring and labelling | [Chord and arc midpoints](boards/chord.json) · [Line angles](boards/angles.json) · [Labels and exact chord length](boards/labels.json) |
| Linked lines | [Moving secant](boards/linked-secants.json) · [2018 focal chord](boards/focal-chord.json) · [Hyperbola and triangle](boards/hyperbola-triangle.json) |

## When does an equation describe a circle?

Open **Geometry → Equation**. Paste `x²+y²+2ax−4ay−10a=0` or choose **Circle family**, then select **Draw alone**.

![The completed square, centre and open intervals appear beside the circle at a = 1.](docs/family-en.png)

Move `a` from 1 to −1. Where did the circle go? Try the two boundary buttons. At `a = 0` only the origin remains. At `a = −2` the only point is `(2, −4)`. Completing the square gives a squared radius of `5a(a+2)`. The equation describes a circle precisely when **a < −2 or a > 0**.

Select the circle and switch **Original equation** to **Centre and radius** or **General**. You can edit the parameters in the new form and return to the original family later.

## One chord, three midpoints

In **Equation**, enter `x²+y²=25` and `y=3` on separate lines. Use **Shift + Enter** for the line break. Choose **Draw alone**, then **Chord only** to hide the extensions.

![The orange chord runs from (−4, 3) to (4, 3). Buttons locate its midpoint and the midpoints of both arcs.](docs/geometry-en.png)

- M, the midpoint of the chord, is `(0, 3)`. The arc midpoints D and E are `(0, 5)` and `(0, −5)`. Use the buttons to locate them, or move a point close enough to snap.
- Open **Circle lab** and drag A or B. Why are AM and MB equal? What about the angles AOD and DOB? **Return to board** restores the construction.
- Click a label to rename the point or drag the label out of the way. **Names**, **Intersections**, **Key points**, **Vertices**, **Chord** and **Angles** are independent. Leave just A and B visible while students work out the coordinates.
- Double-click a centre, focus or vertex to set coordinates directly. Try **Construct → Ellipse → Foci and eccentricity** and compare the curves as you change the eccentricity.

<details>
<summary>See the perpendicular diameter and try other constructions</summary>

![The diameter DE bisects chord AB at right angles. Two equal angles are marked at the centre.](docs/circle-en.png)

Choose **Construct** to make a circle through three points, a line through two, or a parabola from its focus and directrix. You can also fit a conic through five points. Inputs accept fractions and expressions such as `√2`. Pick an object to change its equation form or parameters.

**Protractor** measures two lines or a line and an axis. Try `y=−x` and the x-axis. The smaller angle is 45°, while the inclination is 135°.

**Style** changes colours, strokes and widths. It can display equations, centres and foci. Tap repeatedly where objects overlap to cycle through them. Hold **Alt** to bypass snapping.

</details>

## How far can you move an ellipse before two intersections become one?

Open **Parametric ellipse** in Examples. Choose **Keep copy** to fix the orange ellipse. Select **Adjust**, then drag the centre of the blue ellipse from the origin to `(0, 2)`. Switch to **Trace** and select the intersection on the left.

![The blue ellipse has moved up by two units. The left intersection has x-coordinate minus two times the square root of three.](docs/ellipse-en.png)

The panel shows `(−2√3, 1) ≈ (−3.464102, 1)`. Why does subtracting the two ellipse equations give `y = 1`? Ask students to predict the point of tangency when the centre reaches `(0, 4)`, then check their prediction on the graph.

- **Polar, Parametric and Implicit** graphs all have **Adjust** and **Key points**. Handles snap near the origin, axes, straight lines and integer coordinates. Hold **Alt** to place them freely.
- Simple radicals and fractions appear alongside decimal approximations. During a drag, or when the program cannot derive a simple exact form, it shows decimals. Turn off **Prefer exact coordinates** in **Graph settings** to keep decimal readings.

<details>
<summary>Why does squaring a complex number produce a bowl-shaped surface?</summary>

In **Complex → Squaring**, drag upwards with the middle mouse button or choose **3D modulus**. The base shows `z = x + iy`, the height is `|z²| = x² + y²`, and the hue shows the argument of the output. Click the surface to sample it, then middle-drag down to return to the same input on the plane.

![The modulus of the squaring map. The input is one plus i, the output is two i, and the height is two.](docs/complex-en.png)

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
