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

## When does a horizontal line touch the curve?

Open **Examples → Graphs → Checkmark curve and a level line**. Only the blue **f(x)** appears at first. Ask students to find the turning points. Then select the eye next to **g(x)** to show the level line and turn on **Asymptote**. How many times will the horizontal line meet the curve as it descends?

![The line y = 2.5 meets y = x + 1/x at A and B. M marks the minimum of the right branch and N the maximum of the left.](docs/checkmark-en.png)

Keep `a = 1`. Select the orange **g(x)** expression. Its controls and the handle on the graph appear together. Drag the line up or down and watch `k` change. Select **f(x)** to return to the blue curve. Use the pencil beside an expression to edit it.

| Level | On screen | On paper |
| --- | --- | --- |
| `k = 2.5` | The two x-coordinates are 0.5 and 2 | Why is their product exactly 1? |
| `k = 2` | The points meet at M | The equation becomes `(x − 1)² = 0` |
| `k = 1.5` | The line passes between the branches | The discriminant `k² − 4` is negative |
| `k = −2` | The line touches the left branch at N | Explain this using symmetry |

Press **Esc** or choose **Pan** to return to the lesson. Change `a` to 4. Write down the two new heights before choosing **Left tangent** and **Right tangent** to check. For `a > 0`, the equation for the intersections is `x² − kx + a = 0`. Its repeated roots occur at levels `±2√a`. Select **Try 2018 Science · Q21** to see how this graph helps with an exam question. In that question the letter a takes the role of the slider k.

Select the eye beside **g(x)** again to hide the level line and its intersections. Use **Asymptote** and **Extrema labels** independently. Hiding the coordinates keeps the names M and N. For readings, open [Rulers](docs/rulers-en.png) above the graph.

## Which point stays fixed on an exponential graph?

Open **Exponential and logarithm**. With **Snap** on, move the pointer near the y-axis crossing to see **y-intercept (0, 1)**. Change the base from 2 to 0.5. The curve now falls as x increases. Why does the intercept stay put? Use **Labels** above the graph to hide the answer while students think. The eyes beside the other expressions reveal the logarithm and the line `y = x`.

![The pointer snaps to the y-intercept (0, 1). Only the exponential curve is visible.](docs/intercept-en.png)

## Which dot gives the function value?

Open **Piecewise graph and endpoints** and set `a = −1`. Follow the parabola towards `x = 1` from the left. Its height approaches 5, yet the value at 1 is 3. Which inequality includes the endpoint?

![Open and filled dots at x = −1 and x = 1. At the right boundary the left-hand limit is 5 and the function value is 3.](docs/piece-en.png)

Snap the vertical ruler to `x = 1` and read the coordinates of both dots. Use the pencil beside the expression to change the last branch from 3 to 5. The jump on the right disappears. What happens at the left boundary? Choose **Cases** to build a new function with one expression and condition per row.

<details>
<summary>Three more experiments with points, parameters and coordinates</summary>

- **Can moving one point change the limit?** In **A removable discontinuity**, move `a` from −1 to 2 and then to 0. The filled point moves. The line still approaches height 2 from either side of `x = 1`. When is the function continuous? When is 1 a root?
- **Does adding π to the phase shift the curve by π?** In **Phase of a sine wave**, set `a = 1`, `b = 2` and `d = 0`. Follow one crest as `c` changes from 0 to `pi`. Since `2x + π = 2(x + π/2)`, the shift is π/2 to the left.
- **Can you draw the same ellipse in two ways?** In **Parametric ellipse**, run `t` from 0 to 2π. In **Implicit**, enter `x²/16 + y²/4 = 1`. Eliminate the parameter to explain the matching graphs. Try **Polar → A four-petal rose** next. Where does the point go when the radius becomes negative?

</details>

## What is the slope when the two points coincide?

1. In **Examples → Calculus → From secant to tangent**, open `f(x) = x²/2`. Set the x-coordinate of P to 1.
2. Ask for a prediction. Set the horizontal step h to 1 and then −1. The secant slopes are 1.5 and 0.5. Drag the orange point Q towards P from both sides.
3. Q snaps to P. At h = 0 the difference quotient is undefined. Pull Q slightly away and observe the slopes approaching 1 from either side. Choose **Hide secant** to leave the tangent on screen. Ask why the derivative is 1.

## Can you keep applying L’Hôpital’s rule?

In **Calculus → Derivative → L’Hôpital’s rule**, try a question of your own or choose **Two slopes** or **An endless loop**. All three are also in **Examples → Calculus**.

**Try a custom limit.** Select **Custom**, enter `exp(x)-1-x` above `x^2` and let `x → 0`. Choose **One more**. The new numerator `eˣ − 1` and denominator `2x` both tend to zero. Choose **One more** again. The ratio is now `eˣ/2`, with limit `1/2`.

![The strip along the bottom shows the original ratio and two steps. The solid blue and dashed orange curves both approach one half near zero.](docs/custom-en.png)

Drag the sample to `x = 0`. The orange curve from the previous step has a hole there. The current blue curve has a value. How can the limits agree? Choose **Back** to compare steps or **Parts** to plot the numerator and denominator separately. Then change the numerator to `abs(x)` and the denominator to `x`. What happens on either side of zero?

Pause typing or press Enter to check the current step. The lab flags failed conditions and loops, and stops when it cannot verify a step. The graph provides visual evidence only. [Read about inputs and checks](GUIDE.md#custom-limits)

**Start with two slopes.** Open **Two slopes**. Drag Q towards the origin from either side or choose **Approach 0**. The orange secant has slope `sin h / h` and the green tangent has slope `cos h`. Choose **Parallel** to find a tangent parallel to the secant between O and Q. Its point of contact must approach the origin too. Switch to **Ratios**. Which graph has a hole at `x = 0`?

![The purple tangent is parallel to the orange secant. The green tangent touches the sine curve at Q. The panel compares the slopes.](docs/slopes-en.png)

**Try An endless loop.** Select **One more** twice, then **Run loop**. Each differentiation changes the sign in front of `e⁻ˣ`, swapping the numerator and denominator. Two points on opposite sides of `y = 1` take turns lighting up.

![After one step the reciprocal is active. At x = 0.8, A and B have heights of about 0.664 and 1.506.](docs/loop-en.png)

The loop alone tells us no limit. Choose **Break the loop** to divide both parts by `eˣ`, then drag to the right. The purple curve `e⁻²ˣ` tends to 0 and both ratios approach 1. Why is seeing `0/0` or `∞/∞` only the first step? Open **When does the rule apply?** to check the hypotheses.

## Which two lengths add up to a constant?

In **Geometry**, add an **Ellipse**. Turn on **Definition**, **Focal distance** and **Semi-axes**. Or choose **Export → Open project** and load [Definition of an ellipse](boards/ellipse-definition.json).

Drag the green point P or play the slider. One segment grows as the other shrinks. Their lengths add up to 8. Change the semi-major axis from 4 to 5, leaving the semi-minor axis at 3. Ask students to predict the new sum and the distance between the foci before checking the labels.

![The two distances from P are about 5.629 and 2.371. The semi-axes are 4 and 3 and the foci are 2√7 apart.](docs/definition-en.png)

## Can a single secant move two other lines?

Use **Export → Open project** to load [Fixed point, intersection and midpoint](boards/mixed-points.json). Drag a handle on the orange secant AB or change its slope.

- **The purple line PA** follows intersection A while passing through the fixed point P. Move P and see which end changes.
- **The dashed line OM** passes through the centre O and the chord midpoint M. The protractor reads 90°. Set the intercept to 0 so AB passes through the centre. Why does OM disappear? Set the intercept back to 1.5.

![The protractor shows a right angle between the orange secant AB and the dashed diameter OM. The purple line joins P to the moving intersection A.](docs/mixed-en.png)

To draw your own, enable **Snap**, choose **Draw line** and tap two points or drag from one to the other. Mix fixed points, intersections, centres, foci, vertices and chord midpoints. Where several points share a position, use the panel to choose which one to follow. Choose **Detach** to keep the line in its current position.

## What happens to a common chord as the circle moves?

Open [Common chord of a circle and an ellipse](boards/bound-intersections.json) and drag the centre of the orange circle. The green line follows A and B. Pull the circle clear of the ellipse and bring it back. Why does a single point of contact fail to determine this line?

Select an existing line and choose **Bind two points**. Once bound, use **Repick** to replace one of the two intersections with a focus of the ellipse.

![A green line through the two intersections of a blue ellipse and an orange circle. The panel shows the equation and both coordinates.](docs/binding-en.png)

## Which angles stay equal as the chord turns?

Open **Exams → 2018 Paper I, Science Q19 → Rotate the chord and link MA, MB** or load [the focal chord board](boards/focal-chord.json).

Drag A or B. The purple line turns around the right focus F, and the orange lines MA and MB keep passing through M. Predict the sum of their slopes. Try **Horizontal** and **Vertical**. Why do MA and MB still have slopes when the secant is vertical? Select **Question** to return to the proof.

![A purple chord through F and two orange lines through M. The slopes of MA and MB add to zero.](docs/focal-en.png)

To build your own experiment, draw a secant and select **Link to point → Pick point on graph**. Select the linked pair, choose **Triangle** and turn on **Label linked lines**. Hide the curve, the secant, MA or MB and ask students to reconstruct the missing part.

## Ten classroom boards

The offline ZIP includes ten classroom boards. Choose **Export → Open project** and select a file from `boards`.

| Topic | Boards |
| --- | --- |
| Curves | [Circle family](boards/circle-family.json) · [Definition of an ellipse](boards/ellipse-definition.json) · [Common chord of a circle and an ellipse](boards/bound-intersections.json) |
| Measuring and labelling | [Chord and arc midpoints](boards/chord.json) · [Line angles](boards/angles.json) · [Labels and exact chord length](boards/labels.json) |
| Linked lines | [Moving secant](boards/linked-secants.json) · [2018 focal chord](boards/focal-chord.json) · [Hyperbola and triangle](boards/hyperbola-triangle.json) · [Fixed point, intersection and midpoint](boards/mixed-points.json) |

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

![A hill in MathWeave. White contours join points at the same height. The panel controls their spacing and display.](docs/surface-en.png)

| Question | Experiment |
| --- | --- |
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
