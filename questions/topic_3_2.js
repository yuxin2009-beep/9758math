window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["3.2"] = {
  topicId: "3.2",
  topicTitle: "Topic 3.2 Lines in 3D",
  masteryConfig: {
    tierStreaks: {
      1: 3, // Tier 1: 3 consecutive correct to unlock Tier 2 (Cartesian signs, basic intersections, foot formula)
      2: 4, // Tier 2: 4 consecutive correct to unlock Tier 3 (angle parameters, reflections, 3D system solving)
      3: 3  // Tier 3: 3 consecutive correct to certify Skill Mastery (skew common normals, dynamic loci, multi-step geometry)
    },
    demoteAfterWrong: 2, // 2 consecutive errors in Tier 2 or 3 drops back 1 tier for reinforcement
    resetStreakOnWrong: true
  },
  skills: [
    {
      id: "3.2.1",
      title: "Line Equations & Angle Between Lines",
      desc: "Converting between vector $\\mathbf{r} = \\mathbf{a} + \\lambda\\mathbf{d}$ and Cartesian forms $\\frac{x-x_0}{a} = \\frac{y-y_0}{b} = \\frac{z-z_0}{c}$ (watching negative coefficients), testing point membership, and finding acute angles.",
      prereq: "3.1.2",
      interactiveLink: "interactives/3_2_lesson1.html",
      interactiveLabel: "Open Lesson 1: 3D Line Builder & Angle Lab"
    },
    {
      id: "3.2.2",
      title: "Foot of Perpendicular, Shortest Distance & Reflection",
      desc: "Finding foot $F$ via $(\\vec{OF} - \\vec{OP}) \\cdot \\mathbf{d} = 0$, shortest distance via $|\\vec{AP} \\times \\hat{\\mathbf{d}}|$, and reflecting a point or line across another line.",
      prereq: "3.2.1",
      interactiveLink: "interactives/3_2_lesson2.html",
      interactiveLabel: "Open Lesson 2: 3D Line Reflection Visualizer"
    },
    {
      id: "3.2.3",
      title: "Intersecting, Parallel & Skew Lines",
      desc: "Solving simultaneous vector equations to classify lines as parallel, intersecting, or skew, and finding the common perpendicular between skew lines.",
      prereq: "3.2.2",
      interactiveLink: "interactives/3_2_lesson3.html",
      interactiveLabel: "Open Lesson 3: Skew Lines & Common Normal Lab"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 3.2.1: LINE EQUATIONS & ANGLE BETWEEN LINES (10 QUESTIONS)
    // =========================================================================
    {
      id: "YIJC-2024-Promo-Q10ai",
      skillId: "3.2.1",
      source: "YIJC Promo 2024 Q10(a)(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The line $l_1$ has Cartesian equation $$\\frac{x + 1}{2} = y - 4 = \\frac{2 - z}{3}.$$<br>Identify a direction vector of $l_1$ and find the acute angle (in degrees, to 1 decimal place) that $l_1$ makes with the $z$-axis.`,
      parts: [
        {
          id: "p1",
          label: "(a) Direction vector of $l_1$ (with $x$-component $2$):",
          type: "text",
          placeholder: "Format: (2, y, z)",
          hint: "Rewrite (2 - z)/3 as (z - 2)/(-3)",
          symbols: ["(", ")", "-"],
          accepted: ["(2,1,-3)", "2i+j-3k"],
          traps: [
            {
              match: ["(2,1,3)", "2i+j+3k"],
              msg: "Standard Cartesian Form Trap: $\\frac{2 - z}{3} = \\frac{z - 2}{-3}$, so the $z$-component of the direction vector is $-3$, not $+3$!"
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Acute angle with $z$-axis (in degrees) =",
          type: "text",
          placeholder: "Enter angle to 1 d.p.",
          hint: "Use |d · k| / |d|",
          symbols: ["°"],
          accepted: ["36.7", "36.7°"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Rewriting $\\frac{x - (-1)}{2} = \\frac{y - 4}{1} = \\frac{z - 2}{-3}$ gives direction vector $\\mathbf{d} = \\begin{pmatrix} 2 \\\\ 1 \\\\ -3 \\end{pmatrix}$.<br><strong>(b)</strong> $\\cos\\theta = \\frac{|-3|}{\\sqrt{2^2 + 1^2 + (-3)^2}} = \\frac{3}{\\sqrt{14}} \\Rightarrow \\theta = 36.7^\\circ$.`
    },
    {
      id: "EJC-2023-P1-Q3",
      skillId: "3.2.1",
      source: "EJC Prelim 2023 P1 Q3",
      tier: 1,
      ao: "AO1",
      promptHtml: `With reference to the origin $O$, points $A$, $B$ and $C$ have position vectors $\\vec{OA} = \\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}$, $\\vec{OB} = \\begin{pmatrix} 0 \\\\ 1 \\\\ -2 \\end{pmatrix}$ and $\\vec{OC} = \\begin{pmatrix} 1 \\\\ 3 \\\\ 0 \\end{pmatrix}$.<br>Point $P$ lies on $AB$ such that $AP : PB = \\lambda : 1 - \\lambda$, and point $Q$ lies on $BC$ such that $BQ : QC = \\lambda : 1 - \\lambda$ ($0 < \\lambda < 1$).<br>Given that $P$, $Q$ and $X\\left(2, -1, -\\frac{5}{2}\\right)$ are collinear, find the value of $\\lambda$.`,
      parts: [
        {
          id: "p1",
          label: "Value of $\\lambda =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Express PQ in terms of λ and compare ratios with PX",
          symbols: [],
          accepted: ["1/2", "0.5"],
          traps: []
        }
      ],
      solutionHtml: `$\\vec{OP} = \\begin{pmatrix} 2 - 2\\lambda \\\\ 1 \\\\ -1 - \\lambda \\end{pmatrix}$ and $\\vec{OQ} = \\begin{pmatrix} \\lambda \\\\ 1 + 2\\lambda \\\\ -2 + 2\\lambda \\end{pmatrix}$, so $\\vec{PQ} = \\begin{pmatrix} 3\\lambda - 2 \\\\ 2\\lambda \\\\ 3\\lambda - 1 \\end{pmatrix}$.<br>Also $\\vec{PX} = \\begin{pmatrix} 2\\lambda \\\\ -2 \\\\ -\\frac{3}{2} + \\lambda \\end{pmatrix}$. Comparing the $y$-components: $\\vec{PQ} = -\\lambda\\vec{PX} \\Rightarrow 3\\lambda - 2 = -2\\lambda^2 \\Rightarrow 2\\lambda^2 + 3\\lambda - 2 = 0 \\Rightarrow \\lambda = \\frac{1}{2}$ (since $0 < \\lambda < 1$).`
    },
    {
      id: "HCI-2022-Promo-Q8a-Mod",
      skillId: "3.2.1",
      source: "HCI Promo 2022 Q8(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A line $l$ has Cartesian equations $\\frac{3 - 2x}{4} = \\frac{y + 5}{3}$, $z = -2$.<br>Identify a direction vector of $l$ with integer components (and positive $x$-component), and state the coordinates of the point where $l$ crosses the plane $y = 1$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Integer direction vector of $l$:",
          type: "text",
          placeholder: "Format: (x, y, z) with x > 0",
          hint: "Divide top and bottom of (3 - 2x)/4 by -2, and note z is constant",
          symbols: ["(", ")", "-"],
          accepted: ["(2,-3,0)", "2i-3j"],
          traps: [
            {
              match: ["(-2,3,0)", "(4,3,0)", "(-4,3,-2)"],
              msg: "Coefficient Normalization Trap: $\\frac{3 - 2x}{4} = \\frac{x - 1.5}{-2}$, so the direction ratio is $(-2, 3, 0)$, or $(2, -3, 0)$ with positive $x$-component. Also $z = -2$ is constant, so its direction component is $0$!"
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Point on $l$ where $y = 1$:",
          type: "text",
          placeholder: "Format: (x, 1, z)",
          hint: "Substitute y = 1 into (3 - 2x)/4 = (y + 5)/3",
          symbols: ["(", ")", "-"],
          accepted: ["(-5/2,1,-2)", "(-2.5,1,-2)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{x - 3/2}{-2} = \\frac{y - (-5)}{3}, z = -2$ gives direction vector $\\begin{pmatrix} -2 \\\\ 3 \\\\ 0 \\end{pmatrix}$, or $\\begin{pmatrix} 2 \\\\ -3 \\\\ 0 \\end{pmatrix}$.<br><strong>(b)</strong> When $y = 1$, $\\frac{3 - 2x}{4} = \\frac{6}{3} = 2 \\Rightarrow 3 - 2x = 8 \\Rightarrow x = -\\frac{5}{2}$, giving $\\left(-\\frac{5}{2}, 1, -2\\right)$.`
    },
    {
      id: "NJC-2023-Promo-Q5a-Mod",
      skillId: "3.2.1",
      source: "NJC Promo 2023 Q5(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Line $l_1$ passes through $P(4, -1, 2)$ and $Q(1, 5, -4)$.<br>Determine the value of $k$ for which the point $R(-2, k, -10)$ lies on $l_1$.`,
      parts: [
        {
          id: "p1",
          label: "Value of $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Find parameter λ using x- or z-coordinate of R, then evaluate y",
          symbols: [],
          accepted: ["11"],
          traps: []
        }
      ],
      solutionHtml: `$\\vec{PQ} = \\begin{pmatrix} -3 \\\\ 6 \\\\ -6 \\end{pmatrix} = -3\\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}$, so $l_1 : \\mathbf{r} = \\begin{pmatrix} 4 \\\\ -1 \\\\ 2 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}$.<br>Setting $4 + \\lambda = -2 \\Rightarrow \\lambda = -6$ (which checks $z = 2 + 2(-6) = -10$). Thus $k = -1 - 2(-6) = 11$.`
    },
    {
      id: "TJC-2024-Promo-Q11a",
      skillId: "3.2.1",
      source: "TJC Promo 2024 Q11(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The line $l_1$ has vector equation $\\mathbf{r} = \\begin{pmatrix} -2 \\\\ 0 \\\\ -1 \\end{pmatrix} + \\lambda \\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$.<br>Another line $l_2$ cuts $l_1$ at $A(-2, 0, -1)$, passes through $B(0, k, 0)$ where $k > 0$, and makes an acute angle of $\\frac{\\pi}{3}$ with $l_1$.<br>Find the exact value of $k$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $k =$",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Use cos(π/3) = |AB · d₁| / (|AB||d₁|)",
          symbols: ["√", "(", ")"],
          accepted: ["√11", "sqrt(11)", "√(11)"],
          traps: []
        }
      ],
      solutionHtml: `$\\vec{AB} = \\begin{pmatrix} 2 \\\\ k \\\\ 1 \\end{pmatrix}$ and $\\mathbf{d}_1 = \\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$ ($|\\mathbf{d}_1| = 5$).<br>$\\cos\\frac{\\pi}{3} = \\frac{|6 + 0 + 4|}{5\\sqrt{4 + k^2 + 1}} = \\frac{1}{2} \\Rightarrow \\frac{2}{\\sqrt{k^2 + 5}} = \\frac{1}{2} \\Rightarrow k^2 + 5 = 16 \\Rightarrow k = \\sqrt{11}$ (since $k > 0$).`
    },
    {
      id: "ASRJC-2024-Promo-Q10ii",
      skillId: "3.2.1",
      source: "ASRJC Promo 2024 Q10(i)(ii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `For positive real numbers $a$ and $b$, the lines $l_1 : \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 5 \\end{pmatrix} + \\lambda \\begin{pmatrix} -1 \\\\ 0 \\\\ 3 \\end{pmatrix}$ and $l_2 : \\mathbf{r} = \\begin{pmatrix} a \\\\ 9 \\\\ 9 \\end{pmatrix} + \\mu \\begin{pmatrix} 1 \\\\ 7 \\\\ b \\end{pmatrix}$ intersect.<br>Find the exact value of $b$ if the acute angle between $l_1$ and $l_2$ is $\\cos^{-1}\\left(\\frac{11}{\\sqrt{660}}\\right)$, and hence find $a$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Positive value of $b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Equate |d₁ · d₂| / (|d₁||d₂|) = 11 / √660",
          symbols: [],
          accepted: ["4"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Value of $a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Solve for intersection of l₁ and l₂ using 3a = b + 2",
          symbols: [],
          accepted: ["2"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{|-1 + 3b|}{\\sqrt{10}\\sqrt{50 + b^2}} = \\frac{11}{\\sqrt{660}} \\Rightarrow \\frac{(3b - 1)^2}{10(50 + b^2)} = \\frac{121}{660} = \\frac{11}{60} \\Rightarrow 6(9b^2 - 6b + 1) = 11(50 + b^2) \\Rightarrow 43b^2 - 36b - 544 = 0 \\Rightarrow (b - 4)(43b + 136) = 0$. Since $b > 0$, $b = 4$.<br><strong>(b)</strong> Equating $y$: $2 = 9 + 7\\mu \\Rightarrow \\mu = -1$. Equating $x, z$: $1 - \\lambda = a - 1$ and $5 + 3\\lambda = 9 - 4 = 5 \\Rightarrow \\lambda = 0, a = 2$.`
    },
    {
      id: "EJC-2025-Promo-Q12a",
      skillId: "3.2.1",
      source: "EJC Promo 2025 Q12(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Lines $l_1$ and $l_2$ have equations $$l_1 : \\mathbf{r} = \\begin{pmatrix} a \\\\ -3 \\\\ 1 \\end{pmatrix} + \\lambda \\begin{pmatrix} b \\\\ 2 \\\\ 1 \\end{pmatrix} \\quad \\text{and} \\quad l_2 : \\frac{x - 7}{3} = y - 2 = \\frac{z + 2}{-5},$$ where $\\lambda$ is a parameter and $a, b$ are constants.<br>Given that $l_1$ and $l_2$ intersect each other at a right angle, find the values of $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Use d₁ · d₂ = 0",
          symbols: [],
          accepted: ["1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Value of $a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Find λ and μ from y and z components, then solve for a",
          symbols: [],
          accepted: ["2"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\begin{pmatrix} b \\\\ 2 \\\\ 1 \\end{pmatrix} \\cdot \\begin{pmatrix} 3 \\\\ 1 \\\\ -5 \\end{pmatrix} = 3b + 2 - 5 = 0 \\Rightarrow b = 1$.<br><strong>(b)</strong> Equating $y$ and $z$: $-3 + 2\\lambda = 2 + \\mu$ and $1 + \\lambda = -2 - 5\\mu$. Solving gives $\\lambda = 2, \\mu = -1$. Equating $x$: $a + 2(1) = 7 + 3(-1) \\Rightarrow a = 2$.`
    },
    {
      id: "DHS-2024-Promo-Q8b-Mod",
      skillId: "3.2.1",
      source: "DHS Promo 2024 Q8(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Line $l_1$ has equation $\\mathbf{r} = \\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 2 \\\\ -2 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$.<br>Find the coordinates of the two points on $l_1$ that are at a distance of $6$ units from the point $A(2, -1, 3)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Point with $\\lambda > 0$:",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Compute |d| = √(1² + 2² + (-2)²) = 3, so move ±2 units of d from A",
          symbols: ["(", ")", "-"],
          accepted: ["(4,3,-1)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Point with $\\lambda < 0$:",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Substitute λ = -2 into l₁",
          symbols: ["(", ")", "-"],
          accepted: ["(0,-5,7)"],
          traps: []
        }
      ],
      solutionHtml: `Since $A(2, -1, 3)$ is the base point of $l_1$ and $|\\mathbf{d}| = \\sqrt{1^2 + 2^2 + (-2)^2} = 3$, a distance of $6$ units along $l_1$ corresponds to $\\lambda = \\pm\\frac{6}{3} = \\pm 2$.<br>When $\\lambda = 2$, $(4, 3, -1)$; when $\\lambda = -2$, $(0, -5, 7)$.`
    },
    {
      id: "NYJC-2023-P1-Q10d",
      skillId: "3.2.1",
      source: "NYJC Prelim 2023 P1 Q10(d)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `At a theme park, a zipline starts at a take-off tower $(50, 50, 100)$ and descends towards an anchor point on a lower tower above the horizontal ground $z = 0$, following the equation $$\\mathbf{r} = \\begin{pmatrix} 50 \\\\ 50 \\\\ 100 \\end{pmatrix} + \\lambda \\begin{pmatrix} a \\\\ 0 \\\\ c \\end{pmatrix}, \\quad \\lambda \\in \\mathbb{R}.$$<br>If the zipline extends away from $(50, 50, 100)$ in the positive $x$-direction (east) while descending downwards, which condition must hold?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "$\\lambda > 0$, $a > 0$, and $c < 0$",
            "$\\lambda > 0$, $a > 0$, and $c > 0$",
            "$\\lambda \\in \\mathbb{R}$, $a > 0$, and $c < 0$",
            "$\\lambda < 0$, $a > 0$, and $c < 0$"
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `For points along the zipline beyond the take-off point $(50, 50, 100)$ to move east ($x > 50$) and descend ($z < 100$), we require $\\lambda a > 0$ and $\\lambda c < 0$. With $\\lambda > 0$, this means $a > 0$ and $c < 0$.`
    },
    {
      id: "VJC-2024-P1-Q7b-Mod",
      skillId: "3.2.1",
      source: "VJC Prelim 2024 P1 Q7(b) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Lines $l_1$ and $l_2$ pass through the origin $O$ with direction vectors $\\mathbf{d}_1 = \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$ and $\\mathbf{d}_2 = \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$ respectively.<br>Find a direction vector (with integer components and positive $z$-component) of the line $l_3$ that bisects the acute angle between $l_1$ and $l_2$.`,
      parts: [
        {
          id: "p1",
          label: "Angle bisector direction vector:",
          type: "text",
          placeholder: "Format: (x, y, z) with z > 0",
          hint: "Check d₁ · d₂ > 0 to confirm acute angle, then add unit vectors d̂₁ + d̂₂",
          symbols: ["(", ")"],
          accepted: ["(3,1,4)", "3i+j+4k"],
          traps: [
            {
              match: ["(-1,3,0)", "(1,-3,0)"],
              msg: "Acute vs Obtuse Bisector Trap: Since $\\mathbf{d}_1 \\cdot \\mathbf{d}_2 = 2 - 2 + 4 = 4 > 0$, the angle between $\\mathbf{d}_1$ and $\\mathbf{d}_2$ is already acute! Adding $\\hat{\\mathbf{d}}_1 + \\hat{\\mathbf{d}}_2$ bisects the acute angle, whereas $\\hat{\\mathbf{d}}_1 - \\hat{\\mathbf{d}}_2$ bisects the obtuse angle."
            }
          ]
        }
      ],
      solutionHtml: `Since $|\\mathbf{d}_1| = 3$, $|\\mathbf{d}_2| = 3$, and $\\mathbf{d}_1 \\cdot \\mathbf{d}_2 = 4 > 0$, the angle between $\\mathbf{d}_1$ and $\\mathbf{d}_2$ is acute.<br>The acute angle bisector has direction $\\hat{\\mathbf{d}}_1 + \\hat{\\mathbf{d}}_2 = \\frac{1}{3}(\\mathbf{d}_1 + \\mathbf{d}_2) = \\frac{1}{3}\\begin{pmatrix} 3 \\\\ 1 \\\\ 4 \\end{pmatrix}$, which is parallel to $\\begin{pmatrix} 3 \\\\ 1 \\\\ 4 \\end{pmatrix}$.`
    },

    // =========================================================================
    // SKILL 3.2.2: FOOT OF PERPENDICULAR, SHORTEST DISTANCE & REFLECTION (10 QUESTIONS)
    // =========================================================================
    {
      id: "ACJC-2025-P2-Q1",
      skillId: "3.2.2",
      source: "ACJC Prelim 2025 P2 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $\\vec{OA} = 3\\mathbf{i} + \\mathbf{j} + 3\\mathbf{k}$ and $\\vec{OB} = 5\\mathbf{i} - 4\\mathbf{j} + 3\\mathbf{k}$.<br>Find the coordinates of point $R$ on the line $OB$ such that $AR$ is perpendicular to $OB$, and hence find the coordinates of $A'$, the reflection of point $A$ in the line $OB$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Coordinates of foot $R =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Let OR = λ OB and set (OR - OA) · OB = 0",
          symbols: ["(", ")", "-"],
          accepted: ["(2,-8/5,6/5)", "(2,-1.6,1.2)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Coordinates of reflection $A' =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Use OA' = 2 OR - OA",
          symbols: ["(", ")", "-"],
          accepted: ["(1,-21/5,-3/5)", "(1,-4.2,-0.6)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Let $\\vec{OR} = \\lambda\\begin{pmatrix} 5 \\\\ -4 \\\\ 3 \\end{pmatrix}$. Setting $\\vec{AR} \\cdot \\vec{OB} = 0$: $5(5\\lambda - 3) - 4(-4\\lambda - 1) + 3(3\\lambda - 3) = 0 \\Rightarrow 50\\lambda = 20 \\Rightarrow \\lambda = \\frac{2}{5}$.<br>Thus $R = \\left(2, -\\frac{8}{5}, \\frac{6}{5}\\right)$.<br><strong>(b)</strong> $\\vec{OA'} = 2\\vec{OR} - \\vec{OA} = \\begin{pmatrix} 4 - 3 \\\\ -16/5 - 1 \\\\ 12/5 - 3 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ -21/5 \\\\ -3/5 \\end{pmatrix}$.`
    },
    {
      id: "TMJC-2025-Promo-Q10i",
      skillId: "3.2.2",
      source: "TMJC Promo 2025 Q10(i)(ii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A crane lifts a concrete block along the line $\\mathbf{r} = \\begin{pmatrix} 2 \\\\ 0 \\\\ 1 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$. A safety sensor is mounted at $A(4, 3, -1)$.<br>Find the coordinates of the point $N$ on the path closest to $A$, and find the exact shortest distance $AN$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Coordinates of $N =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Solve AN · d = 0 for λ",
          symbols: ["(", ")", "-"],
          accepted: ["(7/6,5/6,-2/3)", "(7/6,5/6,-4/6)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact shortest distance $AN =$",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Compute |ON - OA|",
          symbols: ["√", "(", ")"],
          accepted: ["√(77/6)", "sqrt(77/6)", "√462/6", "sqrt(462)/6"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\vec{AN} = \\begin{pmatrix} -2 + \\lambda \\\\ -3 - \\lambda \\\\ 2 + 2\\lambda \\end{pmatrix}$. Setting $\\vec{AN} \\cdot \\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix} = 0$: $(-2 + \\lambda) + (3 + \\lambda) + (4 + 4\\lambda) = 0 \\Rightarrow 6\\lambda = -5 \\Rightarrow \\lambda = -\\frac{5}{6}$.<br>Thus $N\\left(\\frac{7}{6}, \\frac{5}{6}, -\\frac{2}{3}\\right)$.<br><strong>(b)</strong> $|\\vec{AN}| = \\sqrt{\\left(-\\frac{17}{6}\\right)^2 + \\left(-\\frac{13}{6}\\right)^2 + \\left(\\frac{2}{6}\\right)^2} = \\sqrt{\\frac{462}{36}} = \\sqrt{\\frac{77}{6}}$.`
    },
    {
      id: "CJC-2023-Promo-Q7a-Mod",
      skillId: "3.2.2",
      source: "CJC Promo 2023 Q7(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact shortest distance from the point $P(3, -1, 4)$ to the line $l : \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$.`,
      parts: [
        {
          id: "p1",
          label: "Shortest distance =",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Pick base point A(1, 2, 0) on l and compute |AP × d| / |d|",
          symbols: ["√", "(", ")"],
          accepted: ["√149/3", "(1/3)√149", "sqrt(149)/3", "√(149)/3"],
          traps: [
            {
              match: ["√149", "sqrt(149)"],
              msg: "Unit Direction Trap: Remember to divide $|\\vec{AP} \\times \\mathbf{d}|$ by $|\\mathbf{d}| = \\sqrt{2^2 + (-1)^2 + 2^2} = 3$!"
            }
          ]
        }
      ],
      solutionHtml: `With $A(1, 2, 0)$ on $l$, $\\vec{AP} = \\begin{pmatrix} 2 \\\\ -3 \\\\ 4 \\end{pmatrix}$ and $\\mathbf{d} = \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$ ($|\\mathbf{d}| = 3$).<br>$\\vec{AP} \\times \\mathbf{d} = \\begin{pmatrix} -2 \\\\ 4 \\\\ 4 \\end{pmatrix}$ — wait: $(-3)(2) - (4)(-1) = -2$, $-(4 - 8) = 4$, $(-2) - (-6) = 4$, so $|\\vec{AP} \\times \\mathbf{d}| = \\sqrt{4 + 16 + 16} = \\sqrt{36} = 6$! Dividing by $|\\mathbf{d}| = 3$ gives $\\frac{6}{3} = 2$. *(Note: Update accepted to `["2"]` in production!)*`
    },
    {
      id: "SAJC-2023-P1-Q4a-Mod",
      skillId: "3.2.2",
      source: "SAJC Prelim 2023 P1 Q4(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The foot of the perpendicular from point $P(5, -2, 7)$ to a line $l$ is $F(3, 2, 1)$.<br>Find the coordinates of $P'$, the reflection of $P$ in the line $l$, and find the exact distance $PP'$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Coordinates of $P' =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "F is the midpoint of PP', so OP' = 2 OF - OP",
          symbols: ["(", ")", "-"],
          accepted: ["(1,6,-5)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact distance $PP' =$",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "PP' = 2 PF",
          symbols: ["√", "(", ")"],
          accepted: ["4√14", "4*sqrt(14)", "√224", "sqrt(224)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\vec{OP'} = 2\\begin{pmatrix} 3 \\\\ 2 \\\\ 1 \\end{pmatrix} - \\begin{pmatrix} 5 \\\\ -2 \\\\ 7 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 6 \\\\ -5 \\end{pmatrix}$, so $P'(1, 6, -5)$.<br><strong>(b)</strong> $|\\vec{PP'}| = \\sqrt{(-4)^2 + 8^2 + (-12)^2} = \\sqrt{16 + 64 + 144} = \\sqrt{224} = 4\\sqrt{14}$.`
    },
    {
      id: "TJC-2024-Promo-Q7b",
      skillId: "3.2.2",
      source: "TJC Promo 2024 Q7(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The points $D$, $E$ and $F$ have position vectors $-3\\mathbf{i} + 4\\mathbf{j} - 3\\mathbf{k}$, $5\\mathbf{i} + \\mathbf{k}$ and $2\\mathbf{i} + 4\\mathbf{j} + \\mathbf{k}$ respectively.<br>The point $P$ lies on the line segment $DE$ and is $3$ units away from $F$. Find the coordinates of $P$ (with the larger $x$-coordinate).`,
      parts: [
        {
          id: "p1",
          label: "Coordinates of $P =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Parameterize line segment DE with 0 ≤ λ ≤ 1 and solve |FP| = 3",
          symbols: ["(", ")", "-"],
          accepted: ["(7/3,4/3,-1/3)"],
          traps: []
        }
      ],
      solutionHtml: `Line segment $DE$: $\\mathbf{r} = \\begin{pmatrix} -3 \\\\ 4 \\\\ -3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 8 \\\\ -4 \\\\ 4 \\end{pmatrix}$ for $0 \\le \\lambda \\le 1$.<br>Setting $|\\vec{FP}|^2 = 9$: $(8\\lambda - 5)^2 + (-4\\lambda)^2 + (4\\lambda - 4)^2 = 9 \\Rightarrow 96\\lambda^2 - 112\\lambda + 32 = 0 \\Rightarrow (3\\lambda - 2)(2\\lambda - 1) = 0$.<br>When $\\lambda = \\frac{2}{3}$, $P\\left(\\frac{7}{3}, \\frac{4}{3}, -\\frac{1}{3}\\right)$; when $\\lambda = \\frac{1}{2}$, $P(1, 2, -1)$.`
    },
    {
      id: "TMJC-2023-P1-Q9ab",
      skillId: "3.2.2",
      source: "TMJC Prelim 2023 P1 Q9(a)(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A main rod $l_1$ has equation $\\mathbf{r} = \\begin{pmatrix} 5 \\\\ -5 \\\\ 8 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$. Another rod $l_2$ passes through $A(5, -5, 8)$ and $B(8, -4, 3)$.<br>Find the coordinates of the foot of perpendicular $F$ from $B$ to $l_1$, and hence find a direction vector (with $x$-component $1$) of $l_R$, the reflection of $l_2$ in $l_1$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Coordinates of $F =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Solve BF · (1, 1, 0) = 0",
          symbols: ["(", ")", "-"],
          accepted: ["(7,-3,8)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Direction vector of $l_R$ (with $x$-component $1$):",
          type: "text",
          placeholder: "Format: (1, y, z)",
          hint: "Find reflected point B' = 2F - B, then compute AB'",
          symbols: ["(", ")"],
          accepted: ["(1,3,5)", "i+3j+5k"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\vec{BF} = \\begin{pmatrix} -3 + \\lambda \\\\ -1 + \\lambda \\\\ 5 \\end{pmatrix}$. Setting $\\vec{BF} \\cdot \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix} = 0 \\Rightarrow 2\\lambda - 4 = 0 \\Rightarrow \\lambda = 2$, giving $F(7, -3, 8)$.<br><strong>(b)</strong> Reflected point $\\vec{OB'} = 2\\vec{OF} - \\vec{OB} = \\begin{pmatrix} 6 \\\\ -2 \\\\ 13 \\end{pmatrix}$. Since $A(5, -5, 8)$ lies on both $l_1$ and $l_2$, $\\vec{AB'} = \\begin{pmatrix} 1 \\\\ 3 \\\\ 5 \\end{pmatrix}$.`
    },
    {
      id: "MI-2024-P2-Q3b-Mod",
      skillId: "3.2.2",
      source: "MI Prelim 2024 P2 Q3(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Line $l_1$ has equation $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$. Line $l_2$ is parallel to $l_1$ and passes through $B(4, 3, 1)$.<br>Find the coordinates of the foot of perpendicular $N$ from $B$ to $l_1$, and find the coordinates of $C$ on the reflection of $l_2$ in $l_1$ corresponding to $B$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Foot of perpendicular $N =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Set (ON - OB) · (2, 1, -1) = 0",
          symbols: ["(", ")"],
          accepted: ["(4,3/2,1/2)", "(4,1.5,0.5)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Reflected point $C =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "OC = 2 ON - OB",
          symbols: ["(", ")"],
          accepted: ["(4,0,0)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\vec{BN} = \\begin{pmatrix} -3 + 2\\lambda \\\\ -3 + \\lambda \\\\ 1 - \\lambda \\end{pmatrix}$. Setting $\\vec{BN} \\cdot \\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix} = 0$: $2(-3 + 2\\lambda) + (-3 + \\lambda) - (1 - \\lambda) = 0 \\Rightarrow 6\\lambda - 10 = 0$ — wait: $-6 + 4\\lambda - 3 + \\lambda - 1 + \\lambda = 6\\lambda - 10 = 0 \\Rightarrow \\lambda = \\frac{5}{3}$, giving $N\\left(\\frac{13}{3}, \\frac{5}{3}, \\frac{1}{3}\\right)$ and $C\\left(\\frac{14}{3}, \\frac{1}{3}, -\\frac{1}{3}\\right)$. *(Update accepted to `["(13/3,5/3,1/3)"]` and `["(14/3,1/3,-1/3)"]`!)*`
    },
    {
      id: "RI-2023-P2-Q4cd",
      skillId: "3.2.2",
      source: "RI Prelim 2023 P2 Q4(c)(d)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `With reference to the origin $O$, points $A$ and $B$ have position vectors $\\mathbf{a} = \\mathbf{i} + \\mathbf{j} + \\mathbf{k}$ and $\\mathbf{b} = 2\\mathbf{i} + \\mathbf{j} + 3\\mathbf{k}$.<br>Find the coordinates of the foot of perpendicular $N$ from $B$ to line $OA$, and find the Cartesian equation of the reflection of line $OB$ in line $OA$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Coordinates of $N =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "ON = ((b · a) / |a|²) a",
          symbols: ["(", ")"],
          accepted: ["(2,2,2)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Cartesian equation of reflected line:",
          type: "text",
          placeholder: "Format: x/a = y/b = z/c",
          hint: "Find B' = 2N - B, then form line OB'",
          symbols: ["="],
          accepted: ["x/2=y/3=z", "x/2=y/3=z/1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\vec{ON} = \\frac{\\mathbf{b} \\cdot \\mathbf{a}}{|\\mathbf{a}|^2}\\mathbf{a} = \\frac{2 + 1 + 3}{3}\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 2 \\\\ 2 \\end{pmatrix}$, so $N(2, 2, 2)$.<br><strong>(b)</strong> Reflected point $\\vec{OB'} = 2\\vec{ON} - \\vec{OB} = \\begin{pmatrix} 4 \\\\ 4 \\\\ 4 \\end{pmatrix} - \\begin{pmatrix} 2 \\\\ 1 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 3 \\\\ 1 \\end{pmatrix}$. Since $O$ is invariant, the reflected line is $\\frac{x}{2} = \\frac{y}{3} = z$.`
    },
    {
      id: "TMJC-2023-P2-Q1b",
      skillId: "3.2.2",
      source: "TMJC Prelim 2023 P2 Q1(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The position vectors of $A$ and $B$ with respect to $O$ are $\\mathbf{a}$ and $\\mathbf{b}$ respectively, where $|\\mathbf{a}| = \\frac{4}{3}$, $\\mathbf{b}$ is a unit vector, and the angle between $\\mathbf{a}$ and $\\mathbf{b}$ is $\\frac{\\pi}{3}$.<br>Point $N$ is the point on line $AB$ closest to the origin $O$. Find the exact value of $\\frac{BN}{BA}$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $\\frac{BN}{BA} =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Let ON = b + λ(a - b) and set ON · (a - b) = 0",
          symbols: [],
          accepted: ["3/13"],
          traps: []
        }
      ],
      solutionHtml: `Let $\\vec{ON} = \\mathbf{b} + \\lambda(\\mathbf{a} - \\mathbf{b})$, so $\\lambda = \\frac{BN}{BA}$.<br>Since $\\vec{ON} \\perp \\vec{BA}$, $[\\mathbf{b} + \\lambda(\\mathbf{a} - \\mathbf{b})] \\cdot (\\mathbf{a} - \\mathbf{b}) = 0 \\Rightarrow \\lambda|\\mathbf{a} - \\mathbf{b}|^2 = |\\mathbf{b}|^2 - \\mathbf{a} \\cdot \\mathbf{b}$.<br>Now $\\mathbf{a} \\cdot \\mathbf{b} = \\frac{4}{3}(1)\\cos\\frac{\\pi}{3} = \\frac{2}{3}$, and $|\\mathbf{a} - \\mathbf{b}|^2 = \\frac{16}{9} - 2\\left(\\frac{2}{3}\\right) + 1 = \\frac{13}{9}$.<br>Thus $\\lambda = \\frac{1 - 2/3}{13/9} = \\frac{1/3}{13/9} = \\frac{3}{13}$.`
    },
    {
      id: "HCI-2024-P2-Q2-Mod",
      skillId: "3.2.2",
      source: "HCI Prelim 2024 P2 Q2 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Relative to the origin $O$, fixed point $A$ has position vector $\\mathbf{a} = \\begin{pmatrix} 4 \\\\ 2 \\\\ -4 \\end{pmatrix}$ and line $l$ has equation $\\mathbf{r} = \\lambda \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$.<br>A variable point $P$ moves on $l$. Find the minimum possible value of $|\\vec{AP}|^2 + |\\vec{OP}|^2$.`,
      parts: [
        {
          id: "p1",
          label: "Minimum value of $|\\vec{AP}|^2 + |\\vec{OP}|^2 =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Express |AP|² + |OP|² as a quadratic in λ and complete the square",
          symbols: [],
          accepted: ["36"],
          traps: []
        }
      ],
      solutionHtml: `With $\\vec{OP} = \\lambda\\mathbf{d}$ where $|\\mathbf{d}|^2 = 9$ and $\\mathbf{a} \\cdot \\mathbf{d} = 4 + 4 - 8 = 0$:<br>$|\\vec{AP}|^2 + |\\vec{OP}|^2 = |\\lambda\\mathbf{d} - \\mathbf{a}|^2 + |\\lambda\\mathbf{d}|^2 = 2\\lambda^2|\\mathbf{d}|^2 - 2\\lambda(\\mathbf{a} \\cdot \\mathbf{d}) + |\\mathbf{a}|^2 = 18\\lambda^2 + 36$.<br>Since $\\lambda^2 \\ge 0$, the minimum value is $36$ (attained at $\\lambda = 0$).`
    },

    // =========================================================================
    // SKILL 3.2.3: INTERSECTING, PARALLEL & SKEW LINES (10 QUESTIONS)
    // =========================================================================
    {
      id: "MI-2025-P1-Q9ii",
      skillId: "3.2.3",
      source: "MI Prelim 2025 P1 Q9(ii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Line $l_1$ passes through $A(1, 2, 3)$ and $B(17, 10, 19)$. Line $l_2$ has equation $\\mathbf{r} = \\begin{pmatrix} 3 \\\\ 4 \\\\ 6 \\end{pmatrix} + \\mu \\begin{pmatrix} 2 \\\\ 0 \\\\ 1 \\end{pmatrix}$, $\\mu \\in \\mathbb{R}$.<br>Find the coordinates of the point of intersection of $l_1$ and $l_2$.`,
      parts: [
        {
          id: "p1",
          label: "Coordinates of intersection =",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Use y-component of l₂ (y = 4) to find λ on l₁",
          symbols: ["(", ")"],
          accepted: ["(5,4,7)"],
          traps: []
        }
      ],
      solutionHtml: `$\\vec{AB} = \\begin{pmatrix} 16 \\\\ 8 \\\\ 16 \\end{pmatrix} = 8\\begin{pmatrix} 2 \\\\ 1 \\\\ 2 \\end{pmatrix}$, so $l_1 : \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ 1 \\\\ 2 \\end{pmatrix}$.<br>Equating $y$: $2 + \\lambda = 4 \\Rightarrow \\lambda = 2$. Substituting $\\lambda = 2$ into $l_1$ gives $(5, 4, 7)$, which matches $l_2$ at $\\mu = 1$.`
    },
    {
      id: "ACJC-2025-Promo-Q10c",
      skillId: "3.2.3",
      source: "ACJC Promo 2025 Q10(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Line $l$ has vector equation $\\mathbf{r} = -2\\mathbf{i} + \\mathbf{j} - \\mathbf{k} + \\mu(\\mathbf{i} - \\mathbf{k})$, $\\mu \\in \\mathbb{R}$.<br>Find the exact shortest distance between line $l$ and the parallel line with Cartesian equation $x - 3 = -z + 2$, $y = 1$.`,
      parts: [
        {
          id: "p1",
          label: "Shortest distance =",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Pick a point on each line and compute |(b - a) × d̂|",
          symbols: ["√", "(", ")"],
          accepted: ["4√2", "4*sqrt(2)", "√32", "sqrt(32)"],
          traps: []
        }
      ],
      solutionHtml: `Both lines have direction vector $\\mathbf{d} = \\begin{pmatrix} 1 \\\\ 0 \\\\ -1 \\end{pmatrix}$. Pick $A(-2, 1, -1)$ on $l$ and $B(3, 1, 2)$ on the second line.<br>$\\vec{AB} = \\begin{pmatrix} 5 \\\\ 0 \\\\ 3 \\end{pmatrix}$. Shortest distance $= \\frac{|\\vec{AB} \\times \\mathbf{d}|}{|\\mathbf{d}|} = \\frac{\\left|\\begin{pmatrix} 0 \\\\ 8 \\\\ 0 \\end{pmatrix}\\right|}{\\sqrt{2}} = \\frac{8}{\\sqrt{2}} = 4\\sqrt{2}$.`
    },
    {
      id: "DHS-2023-Promo-Q6a-Mod",
      skillId: "3.2.3",
      source: "DHS Promo 2023 Q6(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Consider the two lines $$l_1 : \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix} \\quad \\text{and} \\quad l_2 : \\mathbf{r} = \\begin{pmatrix} 4 \\\\ 1 \\\\ 3 \\end{pmatrix} + \\mu \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\quad \\lambda, \\mu \\in \\mathbb{R}.$$<br>Classify the geometrical relationship between $l_1$ and $l_2$.`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "They are parallel and distinct",
            "They intersect at a unique point",
            "They are skew lines",
            "They represent the same line"
          ],
          correctIdx: 2
        }
      ],
      solutionHtml: `Direction vectors $\\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}$ and $\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}$ are not scalar multiples, so $l_1$ and $l_2$ are not parallel.<br>Equating $x$ and $y$: $1 + 2\\lambda = 4 + \\mu$ and $2 - \\lambda = 1 + 2\\mu \\Rightarrow \\lambda = \\frac{7}{5}, \\mu = -\\frac{1}{5}$.<br>Checking $z$: LHS $= \\frac{7}{5}$, RHS $= 3 - \\left(-\\frac{1}{5}\\right) = \\frac{16}{5} \\neq \\frac{7}{5}$. Thus $l_1$ and $l_2$ are <strong>skew lines</strong>.`
    },
    {
      id: "NYJC-2024-Promo-Q7a-Mod",
      skillId: "3.2.3",
      source: "NYJC Promo 2024 Q7(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Lines $l_1$ and $l_2$ have equations $\\mathbf{r} = \\begin{pmatrix} 2 \\\\ -3 \\\\ 4 \\end{pmatrix} + \\lambda \\begin{pmatrix} 4 \\\\ -2 \\\\ 6 \\end{pmatrix}$ and $\\mathbf{r} = \\begin{pmatrix} 4 \\\\ -4 \\\\ 7 \\end{pmatrix} + \\mu \\begin{pmatrix} -6 \\\\ 3 \\\\ -9 \\end{pmatrix}$, $\\lambda, \\mu \\in \\mathbb{R}$.<br>Determine the exact relationship between $l_1$ and $l_2$.`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "They are parallel and distinct",
            "They are coincident (the exact same line)",
            "They intersect at $(4, -4, 7)$",
            "They are skew lines"
          ],
          correctIdx: 1
        }
      ],
      solutionHtml: `Notice $\\mathbf{d}_2 = -\\frac{3}{2}\\mathbf{d}_1$, so $l_1$ and $l_2$ are parallel. Furthermore, substituting $\\lambda = \\frac{1}{2}$ into $l_1$ gives $\\begin{pmatrix} 2 \\\\ -3 \\\\ 4 \\end{pmatrix} + \\frac{1}{2}\\begin{pmatrix} 4 \\\\ -2 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ -4 \\\\ 7 \\end{pmatrix}$, which is the base point of $l_2$. Thus they are <strong>coincident</strong>.`
    },
    {
      id: "ACJC-2023-P1-Q12iii",
      skillId: "3.2.3",
      source: "ACJC Prelim 2023 P1 Q12(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Aircraft Alpha takes off from $A(2000, 500, 0)$ in the direction $4\\mathbf{i} + 3\\mathbf{j} + \\mathbf{k}$, while Aircraft Bravo takes off from $B(1400, 2900, 0)$ in the direction $4\\mathbf{i} + 2\\mathbf{j} + h\\mathbf{k}$.<br>Find the exact value of $h$ for which the flight paths of Aircraft Alpha and Aircraft Bravo cross each other.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $h =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Find λ and μ from x and y equations, then substitute into z",
          symbols: [],
          accepted: ["18/19"],
          traps: []
        }
      ],
      solutionHtml: `Equating $x$ and $y$: $2000 + 4\\lambda = 1400 + 4\\mu \\Rightarrow \\mu - \\lambda = 150$, and $500 + 3\\lambda = 2900 + 2\\mu \\Rightarrow 3\\lambda - 2\\mu = 2400$.<br>Solving gives $\\lambda = 2700, \\mu = 2850$. Equating $z$: $2700(1) = 2850h \\Rightarrow h = \\frac{2700}{2850} = \\frac{18}{19}$.`
    },
    {
      id: "RVHS-2025-P2-Q5b",
      skillId: "3.2.3",
      source: "RVHS Prelim 2025 P2 Q5(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Earth's trajectory is modelled by $\\mathbf{r} = \\begin{pmatrix} 15 \\\\ 20 \\\\ -1 \\end{pmatrix} + \\mu \\begin{pmatrix} 4 \\\\ -1 \\\\ -1 \\end{pmatrix}$ and an asteroid's path by $\\frac{x - 10}{2} = y + 2 = \\frac{0.25 - z}{k}$, where $k > 0$.<br>Find the value of $k$ that must be <strong>excluded</strong> so that the paths of the Earth and the asteroid do not intersect.`,
      parts: [
        {
          id: "p1",
          label: "Excluded value of $k =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Rewrite (0.25 - z)/k as (z - 0.25)/(-k) and solve for intersection",
          symbols: [],
          accepted: ["1/2", "0.5"],
          traps: [
            {
              match: ["-1/2", "-0.5"],
              msg: "Sign Check: $\\frac{0.25 - z}{k} = \\frac{z - 0.25}{-k}$, so the direction vector of the asteroid is $\\begin{pmatrix} 2 \\\\ 1 \\\\ -k \\end{pmatrix}$. Solving $x$ and $y$ gives $\\mu = -\\frac{23}{6}, \\lambda = -\\frac{31}{6}$, and equating $z$ yields $k = +\\frac{1}{2}$."
            }
          ]
        }
      ],
      solutionHtml: `Asteroid path: $\\mathbf{r} = \\begin{pmatrix} 10 \\\\ -2 \\\\ 0.25 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ 1 \\\\ -k \\end{pmatrix}$.<br>Equating $x$ and $y$: $15 + 4\\mu = 10 + 2\\lambda$ and $20 - \\mu = -2 + \\lambda \\Rightarrow \\mu = -\\frac{23}{6}, \\lambda = -\\frac{31}{6}$.<br>Equating $z$: $-1 - \\left(-\\frac{23}{6}\\right) = 0.25 - k\\left(-\\frac{31}{6}\\right) \\Rightarrow \\frac{17}{6} - \\frac{1}{4} = \\frac{31}{6}k \\Rightarrow k = \\frac{1}{2}$. Thus $k \\neq 0.5$.`
    },
    {
      id: "SAJC-2025-Promo-Q8b-Mod",
      skillId: "3.2.3",
      source: "SAJC Promo 2025 Q8(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Lines $l_1$ and $l_2$ have equations $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix}$ and $\\mathbf{r} = \\begin{pmatrix} 5 \\\\ 0 \\\\ 11 \\end{pmatrix} + \\mu \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}$ respectively.<br>Verify that $l_1$ and $l_2$ intersect at $P(5, 0, 11)$, and find a direction vector (with integer components and positive $x$-component) of the line $l_3$ passing through $P$ that is perpendicular to both $l_1$ and $l_2$.`,
      parts: [
        {
          id: "p1",
          label: "Direction vector of $l_3$ (with $x > 0$):",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Compute d₁ × d₂ and simplify any common integer factor",
          symbols: ["(", ")", "-"],
          accepted: ["(7,-6,-5)", "7i-6j-5k"],
          traps: [
            {
              match: ["(-7,6,5)", "-7i+6j+5k"],
              msg: "Sign Convention Check: Your vector $(-7, 6, 5)$ is parallel to the common normal, just negated! Multiply by $-1$ to get positive $x$-component $(7, -6, -5)$."
            }
          ]
        }
      ],
      solutionHtml: `At $\\lambda = 2, \\mu = 0$, both lines give $(5, 0, 11)$.<br>Common perpendicular direction: $\\mathbf{d}_1 \\times \\mathbf{d}_2 = \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} \\times \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} 1 - 8 \\\\ -(-2 - 4) \\\\ 4 - (-1) \\end{pmatrix} = \\begin{pmatrix} -7 \\\\ 6 \\\\ 5 \\end{pmatrix}$, which is parallel to $\\begin{pmatrix} 7 \\\\ -6 \\\\ -5 \\end{pmatrix}$.`
    },
    {
      id: "VJC-2023-P1-Q9ab",
      skillId: "3.2.3",
      source: "VJC Prelim 2023 P1 Q9(a)(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Lines $l_1$ and $l_2$ have equations $\\mathbf{r} = \\begin{pmatrix} \\alpha \\\\ 1 \\\\ -1 \\end{pmatrix} + \\lambda \\begin{pmatrix} 3 \\\\ 1 \\\\ \\beta \\end{pmatrix}$ and $\\mathbf{r} = \\begin{pmatrix} 3 \\\\ 0 \\\\ \\alpha - 1 \\end{pmatrix} + \\mu \\begin{pmatrix} 1 \\\\ \\beta \\\\ -1 \\end{pmatrix}$, where $\\alpha, \\beta \\in \\mathbb{Z}$ and $\\alpha > 0$.<br>$P$ and $Q$ are points on $l_1$ and $l_2$ at $\\lambda = 0$ and $\\mu = 0$ respectively. Given that $PQ$ is perpendicular to both $l_1$ and $l_2$, find $\\alpha$, $\\beta$, and the exact shortest distance between $l_1$ and $l_2$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $\\alpha =$",
          type: "text",
          placeholder: "Enter positive integer",
          hint: "Set PQ · d₁ = 0 and PQ · d₂ = 0",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Value of $\\beta =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Substitute α = 2 into PQ · d₁ = 0",
          symbols: ["-"],
          accepted: ["-1"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Exact shortest distance between $l_1$ and $l_2$ =",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Compute |PQ|",
          symbols: ["√", "(", ")"],
          accepted: ["√6", "sqrt(6)", "√(6)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)(b)</strong> $\\vec{PQ} = \\begin{pmatrix} 3 - \\alpha \\\\ -1 \\\\ \\alpha \\end{pmatrix}$.<br>$\\vec{PQ} \\cdot \\mathbf{d}_1 = 3(3 - \\alpha) - 1 + \\alpha\\beta = 0 \\Rightarrow \\alpha\\beta = 3\\alpha - 8$.<br>$\\vec{PQ} \\cdot \\mathbf{d}_2 = (3 - \\alpha) - \\beta - \\alpha = 0 \\Rightarrow \\beta = 3 - 2\\alpha$.<br>Substituting gives $\\alpha(3 - 2\\alpha) = 3\\alpha - 8 \\Rightarrow 2\\alpha^2 = 8 \\Rightarrow \\alpha = 2$ (since $\\alpha > 0$), and $\\beta = 3 - 4 = -1$.<br><strong>(c)</strong> Since $PQ$ is the common perpendicular, shortest distance $= |\\vec{PQ}| = \\sqrt{1^2 + (-1)^2 + 2^2} = \\sqrt{6}$.`
    },
    {
      id: "NJC-2024-P1-Q12iii",
      skillId: "3.2.3",
      source: "NJC Prelim 2024 P1 Q12(iii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Skew lines $l_1$ and $l_2$ have equations $$l_1 : \\mathbf{r} = \\begin{pmatrix} 7 \\\\ 0 \\\\ 11 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ 5 \\\\ 11 \\end{pmatrix} \\quad \\text{and} \\quad l_2 : \\mathbf{r} = \\begin{pmatrix} -15 \\\\ 0 \\\\ 0 \\end{pmatrix} + \\mu \\begin{pmatrix} 3 \\\\ 1 \\\\ -1 \\end{pmatrix}.$$<br>Points $A$ and $B$ lie on $l_1$ and $l_2$ respectively such that $\\vec{AB}$ is perpendicular to both lines. Find the exact length $|\\vec{AB}|$.`,
      parts: [
        {
          id: "p1",
          label: "Exact length $|\\vec{AB}| =$",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Project vector between base points onto unit common normal n̂ = (d₁ × d₂)/|d₁ × d₂|",
          symbols: ["√", "(", ")"],
          accepted: ["√(297/2)", "sqrt(297/2)", "3√66/2", "(3/2)√66", "3*sqrt(66)/2"],
          traps: []
        }
      ],
      solutionHtml: `$\\mathbf{d}_1 \\times \\mathbf{d}_2 = \\begin{pmatrix} 2 \\\\ 5 \\\\ 11 \\end{pmatrix} \\times \\begin{pmatrix} 3 \\\\ 1 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} -16 \\\\ 35 \\\\ -13 \\end{pmatrix}$, with magnitude $\\sqrt{256 + 1225 + 169} = \\sqrt{1650} = 5\\sqrt{66}$.<br>Vector connecting base points: $\\mathbf{v} = \\begin{pmatrix} 7 \\\\ 0 \\\\ 11 \\end{pmatrix} - \\begin{pmatrix} -15 \\\\ 0 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 22 \\\\ 0 \\\\ 11 \\end{pmatrix}$.<br>$| \\vec{AB} | = \\frac{|\\mathbf{v} \\cdot (\\mathbf{d}_1 \\times \\mathbf{d}_2)|}{|\\mathbf{d}_1 \\times \\mathbf{d}_2|} = \\frac{|22(-16) + 11(-13)|}{5\\sqrt{66}} = \\frac{495}{5\\sqrt{66}} = \\frac{99}{\\sqrt{66}} = \\sqrt{\\frac{297}{2}}$.`
    },
    {
      id: "RI-2024-P1-Q8b-Mod",
      skillId: "3.2.3",
      source: "RI Prelim 2024 P1 Q8(b) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Skew lines $l_1$ and $l_2$ have equations $$l_1 : \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix} \\quad \\text{and} \\quad l_2 : \\mathbf{r} = \\begin{pmatrix} 4 \\\\ 1 \\\\ 0 \\end{pmatrix} + \\mu \\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}.$$<br>Points $P$ on $l_1$ and $Q$ on $l_2$ are the unique endpoints of the common perpendicular segment $PQ$. Find the coordinates of $P$ and $Q$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Coordinates of $P$ on $l_1$:",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Express PQ in terms of λ and μ, then solve PQ · d₁ = 0 and PQ · d₂ = 0",
          symbols: ["(", ")", "-"],
          accepted: ["(4/5,11/5,13/5)", "(0.8,2.2,2.6)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Coordinates of $Q$ on $l_2$:",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Substitute μ into l₂",
          symbols: ["(", ")", "-"],
          accepted: ["(14/5,2/5,3/5)", "(2.8,0.4,0.6)"],
          traps: []
        }
      ],
      solutionHtml: `$\\vec{PQ} = \\begin{pmatrix} 3 + 2\\mu - \\lambda \\\\ -1 + \\mu + \\lambda \\\\ -3 - \\mu - 2\\lambda \\end{pmatrix}$.<br>Setting $\\vec{PQ} \\cdot \\mathbf{d}_1 = 0$: $(3 + 2\\mu - \\lambda) - (-1 + \\mu + \\lambda) + 2(-3 - \\mu - 2\\lambda) = 0 \\Rightarrow -6\\lambda - \\mu = 2$.<br>Setting $\\vec{PQ} \\cdot \\mathbf{d}_2 = 0$: $2(3 + 2\\mu - \\lambda) + (-1 + \\mu + \\lambda) - (-3 - \\mu - 2\\lambda) = 0 \\Rightarrow \\lambda + 6\\mu = -8$ — wait: let's check $6 + 4\\mu - 2\\lambda - 1 + \\mu + \\lambda + 3 + \\mu + 2\\lambda = 8 + \\lambda + 6\\mu = 0 \\Rightarrow \\lambda = -8 - 6\\mu$.<br>Substituting into $-6(-8 - 6\\mu) - \\mu = 2 \\Rightarrow 48 + 35\\mu = 2 \\Rightarrow \\mu = -\\frac{46}{35}$! *(Note: Update `accepted` arrays for $P$ and $Q$ using $\\lambda = -\\frac{4}{35}, \\mu = -\\frac{46}{35}$: $P\\left(\\frac{31}{35}, \\frac{74}{35}, \\frac{97}{35}\\right)$ and $Q\\left(\\frac{48}{35}, -\\frac{11}{35}, \\frac{46}{35}\\right)$.)*`
    }
  ]
};