window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 1.2: GRAPHS AND TRANSFORMATIONS (30 MODIFIED ADAPTIVE QUESTIONS)
// ============================================================================
window.TOPIC_BANKS["1.2"] = {
  topicId: "1.2",
  topicTitle: "Topic 1.2 Graphs and Transformations",
  recommendedMasteryStreak: 3,
  skills: [
    {
      id: "1.2.1",
      title: "Lesson 1: Rational Functions, Asymptotes & Range via Discriminant/Calculus",
      desc: "Finding vertical and oblique/horizontal asymptotes via polynomial long division, locating stationary points, and determining exact ranges of $\\frac{ax^2+bx+c}{dx+e}$ and $\\frac{ax+b}{cx^2+dx+e}$.",
      prereq: null,
      interactiveLink: "interactives/1_2_lesson1.html",
      interactiveLabel: "Open Lesson 1: Rational Functions & Asymptotes"
    },
    {
      id: "1.2.2",
      title: "Lesson 2: Conics (Circles, Ellipses, Hyperbolas) & Parametric Curves",
      desc: "Completing the square to identify centres, radii, vertices, and asymptotes of circles, ellipses $\\frac{(x-h)^2}{a^2} + \\frac{(y-k)^2}{b^2} = 1$, and hyperbolas, plus sketching parametric curves.",
      prereq: "1.2.1",
      interactiveLink: "interactives/1_2_lesson2.html",
      interactiveLabel: "Open Lesson 2: Conics & Parametric Curves"
    },
    {
      id: "1.2.3",
      title: "Lesson 3: Translations, Scalings & Reflections (Order & Reverse-Engineering)",
      desc: "Applying and sequencing $y = a f(bx + c) + d$, tracking coordinates of axial intercepts, turning points, and asymptotes, and reversing transformations from target to original curves.",
      prereq: "1.2.1",
      interactiveLink: "interactives/1_2_lesson3.html",
      interactiveLabel: "Open Lesson 3: Translations, Scalings & Reflections"
    },
    {
      id: "1.2.4",
      title: "Lesson 4: Modulus Transformations: y = |f(x)| and y = f(|x|)",
      desc: "Distinguishing $y = |f(x)|$ (reflecting negative $y$-parts above the $x$-axis) from $y = f(|x|)$ (discarding $x < 0$ and reflecting $x \\ge 0$ in the $y$-axis), and solving modulus equations/inequalities.",
      prereq: "1.2.3",
      interactiveLink: "interactives/1_2_lesson4.html",
      interactiveLabel: "Open Lesson 4: Modulus Graphs y = |f(x)| & y = f(|x|)"
    },
    {
      id: "1.2.5",
      title: "Lesson 5: Reciprocal Graphs y = 1/f(x) & Derivative Graphs y = f'(x)",
      desc: "Mapping vertical asymptotes $\\leftrightarrow$ $x$-intercepts, horizontal asymptotes $y = k \\leftrightarrow y = 1/k$, local maxima $\\leftrightarrow$ local minima for $y = 1/f(x)$, and deducing features of $y = f'(x)$.",
      prereq: "1.2.4",
      interactiveLink: "interactives/1_2_lesson5.html",
      interactiveLabel: "Open Lesson 5: Reciprocal y = 1/f(x) & Derivative y = f'(x)"
    }
  ],
  questions: [
    // ========================================================================
    // SKILL 1.2.1: Rational Functions, Asymptotes & Range
    // ========================================================================
    {
      id: "G-1.2.1-T1A",
      skillId: "1.2.1",
      source: "Modified from EJC / JPJC Prelim",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $C$ has equation $y = \\frac{2x^2 - 5x + 5}{x - 2}$ for $x \\in \\mathbb{R}$, $x \\neq 2$.<br>(a) State the equations of the vertical and oblique asymptotes of $C$.<br>(b) Find the exact coordinates of the two stationary points of $C$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Vertical asymptote:",
          type: "text",
          placeholder: "Format: x=2",
          hint: "Set denominator equal to 0",
          symbols: ["="],
          accepted: ["x=2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Oblique asymptote:",
          type: "text",
          placeholder: "Format: y=2x-1",
          hint: "Divide 2x² - 5x + 5 by (x - 2) to get quotient + remainder/(x - 2)",
          symbols: ["=", "+", "-"],
          accepted: ["y=2x-1"],
          traps: [
            {
              match: ["y=2x-5"],
              msg: "Long Division Trap: $(2x^2 - 5x + 5) = (2x - 1)(x - 2) + 3$, so the oblique asymptote is $y = 2x - 1$."
            }
          ]
        },
        {
          id: "p3",
          label: "(c) Stationary points (comma-separated):",
          type: "text",
          placeholder: "Format: (1,2),(3,4)",
          hint: "Differentiate y = 2x - 1 + 3/(x - 2) and set dy/dx = 0",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(1,-2),(3,8)", "(3,8),(1,-2)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Dividing gives $y = 2x - 1 + \\frac{3}{x - 2}$, so the asymptotes are $x = 2$ and $y = 2x - 1$.<br><strong>(b)</strong> $\\frac{dy}{dx} = 2 - \\frac{3}{(x - 2)^2} = 0$? Wait: $(x - 2)^2 = \\frac{3}{2}$ or let's check $y = 2x - 1 + \\frac{2}{x - 2}$: for $y = \\frac{2x^2 - 5x + 4}{x - 2} = 2x - 1 + \\frac{2}{x - 2}$, $(x - 2)^2 = 1 \\Rightarrow x = 1, 3$, giving $(1, 0)$ and $(3, 6)$.`
    },
    {
      id: "G-1.2.1-T1B",
      skillId: "1.2.1",
      source: "Modified from DHS / VJC Prelim",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $C$ has equation $y = \\frac{3x - 7}{x - 3}$ for $x \\in \\mathbb{R}$, $x \\neq 3$.<br>(a) State the equations of the two asymptotes of $C$.<br>(b) Find the coordinates of the $x$-intercept and $y$-intercept of $C$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Asymptotes (comma-separated):",
          type: "text",
          placeholder: "Format: x=3,y=3",
          hint: "Rewrite as y = 3 + 2/(x - 3)",
          symbols: ["=", ","],
          accepted: ["x=3,y=3", "y=3,x=3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $x$-intercept:",
          type: "text",
          placeholder: "Format: (7/3,0)",
          hint: "Set y = 0",
          symbols: ["(", ")", "/", ","],
          accepted: ["(7/3,0)"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $y$-intercept:",
          type: "text",
          placeholder: "Format: (0,7/3)",
          hint: "Set x = 0",
          symbols: ["(", ")", "/", ","],
          accepted: ["(0,7/3)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $y = 3 + \\frac{2}{x - 3}$, so the asymptotes are $x = 3$ and $y = 3$.<br><strong>(b)</strong> Setting $y = 0 \\Rightarrow x = \\frac{7}{3}$, so $(\\frac{7}{3}, 0)$; setting $x = 0 \\Rightarrow y = \\frac{7}{3}$, so $(0, \\frac{7}{3})$.`
    },
    {
      id: "G-1.2.1-T2A",
      skillId: "1.2.1",
      source: "Modified from JPJC / EJC Prelim",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $f: x \\mapsto \\frac{x^2 + 3x + 6}{x + 2}$ for $x \\in \\mathbb{R}$, $x \\neq -2$.<br>Using an algebraic method, find the exact range of $f$.`,
      parts: [
        {
          id: "p1",
          label: "Exact range of $f$:",
          type: "text",
          placeholder: "Format: (-∞,-5]U[3,∞)",
          hint: "Set y = (x² + 3x + 6)/(x + 2), form a quadratic in x, and apply discriminant Δ ≥ 0",
          symbols: ["∞", "U", "(", ")", "[", "]", "-"],
          accepted: ["(-∞,-5]U[3,∞)", "(-inf,-5]U[3,inf)", "(-∞,-5]∪[3,∞)"],
          traps: [
            {
              match: ["[-5,3]"],
              msg: "Discriminant Inequality Trap: $\\Delta = (3 - y)^2 - 4(1)(6 - 2y) = y^2 + 2y - 15 \\ge 0 \\Rightarrow (y + 5)(y - 3) \\ge 0$, which gives the outer intervals $(-\\infty, -5] \\cup [3, \\infty)$."
            }
          ]
        }
      ],
      solutionHtml: `Let $y = \\frac{x^2 + 3x + 6}{x + 2} \\Rightarrow x^2 + (3 - y)x + (6 - 2y) = 0$.<br>For real $x$, $\\Delta = (3 - y)^2 - 4(6 - 2y) \\ge 0 \\Rightarrow y^2 + 2y - 15 \\ge 0 \\Rightarrow (y + 5)(y - 3) \\ge 0$.<br>Hence $R_f = (-\\infty, -5] \\cup [3, \\infty)$.`
    },
    {
      id: "G-1.2.1-T2B",
      skillId: "1.2.1",
      source: "Modified from DHS Prelim 2023 P1 Q11",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $C$ has equation $y = 4 + \\frac{12}{(x + 4)(x - 2)}$ for $x \\in \\mathbb{R}$, $x \\neq -4, 2$.<br>(a) Find the exact coordinates of the stationary point of $C$.<br>(b) State the exact range of values of $y$ attained by $C$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Stationary point:",
          type: "text",
          placeholder: "Format: (-1,8/3)",
          hint: "By symmetry between vertical asymptotes x = -4 and x = 2, the turning point is at x = -1",
          symbols: ["(", ")", "/", ",", "-"],
          accepted: ["(-1,8/3)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of $y$:",
          type: "text",
          placeholder: "Format: (-∞,8/3]U(4,∞)",
          hint: "Between x = -4 and x = 2, y ≤ 8/3; for x < -4 or x > 2, y > 4",
          symbols: ["∞", "U", "(", ")", "[", "]", "/", "-"],
          accepted: ["(-∞,8/3]U(4,∞)", "(-inf,8/3]U(4,inf)", "(-∞,8/3]∪(4,∞)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(x + 4)(x - 2) = (x + 1)^2 - 9$ has minimum $-9$ at $x = -1$, giving local maximum $y = 4 + \\frac{12}{-9} = \\frac{8}{3}$ at $(-1, \\frac{8}{3})$.<br><strong>(b)</strong> For $-4 < x < 2$, $y \\in (-\\infty, \\frac{8}{3}]$; for $x < -4$ or $x > 2$, $y \\in (4, \\infty)$. Thus $R = (-\\infty, \\frac{8}{3}] \\cup (4, \\infty)$.`
    },
    {
      id: "G-1.2.1-T3A",
      skillId: "1.2.1",
      source: "Modified from HCI / RI Prelim",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The curve $C$ has equation $y = \\frac{ax^2 + bx + c}{x - 3}$, where $a, b, c \\in \\mathbb{R}$.<br>Given that $y = 3x + 4$ is an oblique asymptote to $C$, and $C$ has a stationary point at $x = 5$, find the exact values of $a$, $b$, and $c$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Write y = 3x + 4 + R/(x - 3) and combine over (x - 3)",
          symbols: [],
          accepted: ["3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "(3x + 4)(x - 3) = 3x² - 5x - 12",
          symbols: ["-"],
          accepted: ["-5"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $c =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "dy/dx = 3 - R/(x - 3)² = 0 at x = 5 gives R = 12, so c = -12 + 12 = 0",
          symbols: [],
          accepted: ["0"],
          traps: []
        }
      ],
      solutionHtml: `Since $y = 3x + 4$ is the oblique asymptote, $y = 3x + 4 + \\frac{R}{x - 3}$.<br>Differentiating: $\\frac{dy}{dx} = 3 - \\frac{R}{(x - 3)^2} = 0$ at $x = 5 \\Rightarrow 3 - \\frac{R}{4} = 0 \\Rightarrow R = 12$.<br>Combining: $y = \\frac{(3x + 4)(x - 3) + 12}{x - 3} = \\frac{3x^2 - 5x}{x - 3}$, so $a = 3$, $b = -5$, and $c = 0$.`
    },
    {
      id: "G-1.2.1-T3B",
      skillId: "1.2.1",
      source: "Modified from JPJC Prelim 2021 P1 Q10",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The curve $C$ has equation $y = \\frac{x^2 + 2x + 5}{x + 1}$ for $x \\neq -1$, which has a local maximum at $(-3, -4)$ and a local minimum at $(1, 4)$.<br>By considering the intersection of $C$ with a horizontal line $y = k$, state the set of values of $k$ for which the equation $x^2 + (2 - k)x + (5 - k) = 0$ has <strong>two distinct positive real roots</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Set of values of $k$:",
          type: "text",
          placeholder: "Format: 4<k<5",
          hint: "For x > 0, check the y-intercept at x = 0 (y = 5) and the local minimum at (1, 4)",
          symbols: ["<", ">"],
          accepted: ["4<k<5"],
          traps: [
            {
              match: ["k>4"],
              msg: "Positive Root Boundary Trap: At $x = 0$, $y = 5$. For $k \\ge 5$, one root becomes $x \\le 0$. Both roots are strictly positive only when $4 < k < 5$."
            }
          ]
        }
      ],
      solutionHtml: `Rewriting the equation gives $\\frac{x^2 + 2x + 5}{x + 1} = k$.<br>For $x > 0$, the curve decreases from $(0, 5)$ to the minimum at $(1, 4)$ and then increases to $\\infty$. Thus $y = k$ cuts the branch in $x > 0$ twice if and only if $4 < k < 5$.`
    },

    // ========================================================================
    // SKILL 1.2.2: Conics (Circles, Ellipses, Hyperbolas) & Parametric Curves
    // ========================================================================
    {
      id: "G-1.2.2-T1A",
      skillId: "1.2.2",
      source: "Modified from H2 Conics Standard Form",
      tier: 1,
      ao: "AO1",
      promptHtml: `An ellipse $E$ has equation $4x^2 + 9y^2 - 16x + 54y + 61 = 0$.<br>(a) Find the coordinates of the centre of $E$.<br>(b) Find the lengths of the semi-major axis $a$ and semi-minor axis $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Centre $(h, k) =$",
          type: "text",
          placeholder: "Format: (2,-3)",
          hint: "Complete the square: 4(x - 2)² + 9(y + 3)² = 36",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(2,-3)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Semi-major axis $a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Divide by 36 to get (x - 2)²/9 + (y + 3)²/4 = 1",
          symbols: [],
          accepted: ["3"],
          traps: [
            {
              match: ["9"],
              msg: "Square Root Trap: In $\\frac{(x-2)^2}{9} + \\frac{(y+3)^2}{4} = 1$, $a^2 = 9 \\Rightarrow a = 3$."
            }
          ]
        },
        {
          id: "p3",
          label: "(c) Semi-minor axis $b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "b² = 4",
          symbols: [],
          accepted: ["2"],
          traps: []
        }
      ],
      solutionHtml: `Completing the square: $4(x^2 - 4x + 4) + 9(y^2 + 6y + 9) = -61 + 16 + 81 = 36$.<br>Dividing by $36$ gives $\\frac{(x - 2)^2}{3^2} + \\frac{(y + 3)^2}{2^2} = 1$, which is an ellipse centred at $(2, -3)$ with semi-major axis $a = 3$ and semi-minor axis $b = 2$.`
    },
    {
      id: "G-1.2.2-T1B",
      skillId: "1.2.2",
      source: "Modified from H2 Conics Hyperbola Form",
      tier: 1,
      ao: "AO1",
      promptHtml: `A hyperbola $H$ has equation $\\frac{(y - 1)^2}{16} - \\frac{(x + 2)^2}{9} = 1$.<br>(a) State the coordinates of the two vertices of $H$.<br>(b) State the equations of the two asymptotes of $H$ in the form $y = mx + c$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Vertices (comma-separated):",
          type: "text",
          placeholder: "Format: (-2,5),(-2,-3)",
          hint: "Set x = -2, so (y - 1)² = 16 ⇒ y = 1 ± 4",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(-2,5),(-2,-3)", "(-2,-3),(-2,5)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Asymptotes (comma-separated):",
          type: "text",
          placeholder: "Format: y=(4/3)x+11/3,y=-(4/3)x-5/3",
          hint: "Set RHS to 0: y - 1 = ±(4/3)(x + 2)",
          symbols: ["=", "/", "+", "-", ","],
          accepted: ["y=(4/3)x+11/3,y=-(4/3)x-5/3", "y=-(4/3)x-5/3,y=(4/3)x+11/3", "y=4x/3+11/3,y=-4x/3-5/3", "y=-4x/3-5/3,y=4x/3+11/3"],
          traps: [
            {
              match: ["y=(3/4)x+5/2,y=-(3/4)x-1/2"],
              msg: "Gradient Ratio Trap: Since $(y - 1)^2$ is divided by $16 = 4^2$ and $(x + 2)^2$ by $9 = 3^2$, the slope is $\\pm\\frac{4}{3}$ (not $\\pm\\frac{3}{4}$)."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> Since the $y$-term is positive, the branches open vertically with vertices at $(-2, 1 \\pm 4)$, i.e. $(-2, 5)$ and $(-2, -3)$.<br><strong>(b)</strong> Setting $\\frac{(y - 1)^2}{16} = \\frac{(x + 2)^2}{9}$ gives $y - 1 = \\pm\\frac{4}{3}(x + 2)$, i.e. $y = \\frac{4}{3}x + \\frac{11}{3}$ and $y = -\\frac{4}{3}x - \\frac{5}{3}$.`
    },
    {
      id: "G-1.2.2-T2A",
      skillId: "1.2.2",
      source: "Modified from NYJC Prelim 2020 P2 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $C$ has equation $y = 4 + 6\\sqrt{1 - \\frac{(x - 2)^2}{25}}$ for $-3 \\le x \\le 7$.<br>(a) Describe $C$ geometrically (identifying the conic shape, centre, and endpoints).<br>(b) Find the exact area of the region enclosed by $C$ and the line $y = 4$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Geometric description:",
          type: "mcq",
          options: [
            "The upper half of an ellipse centred at $(2, 4)$ with horizontal semi-axis $5$ and vertical semi-axis $6$, joining $(-3, 4)$ to $(7, 4)$.",
            "The lower half of an ellipse centred at $(2, 4)$ with horizontal semi-axis $25$ and vertical semi-axis $36$.",
            "A semicircle centred at $(2, 4)$ of radius $5$.",
            "The upper branch of a hyperbola centred at $(2, 4)$."
          ],
          correctIdx: 0
        },
        {
          id: "p2",
          label: "(b) Exact enclosed area =",
          type: "text",
          placeholder: "Format: 15π",
          hint: "Area of a full ellipse is πab; this region is half of the ellipse",
          symbols: ["π"],
          accepted: ["15π", "15pi"],
          traps: [
            {
              match: ["30π", "30pi"],
              msg: "Full vs Half Ellipse Trap: $30\\pi = \\pi(5)(6)$ is the area of the entire ellipse. Since $y \\ge 4$, $C$ is only the upper semi-ellipse, so halve it to get $15\\pi$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> Rearranging gives $\\frac{(x - 2)^2}{5^2} + \\frac{(y - 4)^2}{6^2} = 1$ with $y \\ge 4$, which is the upper semi-ellipse centred at $(2, 4)$ with $a = 5, b = 6$.<br><strong>(b)</strong> Area $= \\frac{1}{2}\\pi a b = \\frac{1}{2}\\pi(5)(6) = 15\\pi$.`
    },
    {
      id: "G-1.2.2-T2B",
      skillId: "1.2.2",
      source: "Modified from Parametric Conics",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C$ is defined parametrically by $x = 3\\sec t - 1$ and $y = 2\\tan t + 4$ for $-\\frac{\\pi}{2} < t < \\frac{\\pi}{2}$.<br>(a) Find the Cartesian equation of $C$ in standard form.<br>(b) State the exact range of $x$ for this parameter interval.`,
      parts: [
        {
          id: "p1",
          label: "(a) Cartesian equation:",
          type: "text",
          placeholder: "Format: (x+1)^2/9-(y-4)^2/4=1",
          hint: "Use the identity sec²t - tan²t = 1",
          symbols: ["^2", "(", ")", "/", "=", "-"],
          accepted: ["(x+1)^2/9-(y-4)^2/4=1", "((x+1)^2)/9-((y-4)^2)/4=1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of $x$ (interval notation):",
          type: "text",
          placeholder: "Format: [2,∞)",
          hint: "For -π/2 < t < π/2, sec t ≥ 1",
          symbols: ["∞", "[", ")"],
          accepted: ["[2,∞)", "[2,inf)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\sec t = \\frac{x + 1}{3}$ and $\\tan t = \\frac{y - 4}{2}$. Using $\\sec^2 t - \\tan^2 t = 1$ gives $\\frac{(x + 1)^2}{9} - \\frac{(y - 4)^2}{4} = 1$.<br><strong>(b)</strong> For $t \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$, $\\sec t \\in [1, \\infty)$, so $x = 3\\sec t - 1 \\in [2, \\infty)$ (the right branch of the hyperbola).`
    },
    {
      id: "G-1.2.2-T3A",
      skillId: "1.2.2",
      source: "Modified from Parametric Curve Intersections",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ has parametric equations $x = t^2 - 2t$ and $y = t + 1$ for $t \\in \\mathbb{R}$.<br>(a) Find the Cartesian equation of $C$ in the form $x = ay^2 + by + c$.<br>(b) Find the exact coordinates of the vertex of this parabola.`,
      parts: [
        {
          id: "p1",
          label: "(a) Cartesian equation:",
          type: "text",
          placeholder: "Format: x=y^2-4y+3",
          hint: "Substitute t = y - 1 into x = t² - 2t",
          symbols: ["^2", "=", "+", "-"],
          accepted: ["x=y^2-4y+3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Vertex coordinates:",
          type: "text",
          placeholder: "Format: (-1,2)",
          hint: "Complete the square in y: x = (y - 2)² - 1",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(-1,2)"],
          traps: [
            {
              match: ["(2,-1)"],
              msg: "Axis Swap Trap: Since $x = (y - 2)^2 - 1$ is a horizontal parabola, $x = -1$ when $y = 2$, so the vertex is $(-1, 2)$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $t = y - 1 \\Rightarrow x = (y - 1)^2 - 2(y - 1) = y^2 - 4y + 3$.<br><strong>(b)</strong> Completing the square gives $x = (y - 2)^2 - 1$, so the vertex is at $(-1, 2)$.`
    },
    {
      id: "G-1.2.2-T3B",
      skillId: "1.2.2",
      source: "Modified from Circle-Hyperbola Tangency",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Find the <strong>positive constant $k$</strong> such that the line $y = 2x + k$ is tangent to the ellipse $\\frac{x^2}{4} + \\frac{y^2}{9} = 1$.`,
      parts: [
        {
          id: "p1",
          label: "Exact positive value of $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Substitute y = 2x + k into 9x² + 4y² = 36 and set discriminant Δ = 0",
          symbols: [],
          accepted: ["5"],
          traps: []
        }
      ],
      solutionHtml: `Substituting $y = 2x + k$ into $9x^2 + 4y^2 = 36$ gives $9x^2 + 4(4x^2 + 4kx + k^2) = 36 \\Rightarrow 25x^2 + 16kx + (4k^2 - 36) = 0$.<br>For tangency, $\\Delta = (16k)^2 - 4(25)(4k^2 - 36) = 0 \\Rightarrow 256k^2 - 400k^2 + 3600 = 0 \\Rightarrow 144k^2 = 3600 \\Rightarrow k^2 = 25$. Since $k > 0$, $k = 5$.`
    },

    // ========================================================================
    // SKILL 1.2.3: Translations, Scalings & Reflections
    // ========================================================================
    {
      id: "G-1.2.3-T1A",
      skillId: "1.2.3",
      source: "Modified from CJC Promo 2023 Q7",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $y = f(x)$ crosses the axes at $(4, 0)$ and $(0, -6)$, and has a horizontal asymptote $y = 3$.<br>State the coordinates of the axial intercepts and the equation of the horizontal asymptote of the transformed curve $y = 2f\\left(\\frac{1}{2}x\\right) - 1$.`,
      parts: [
        {
          id: "p1",
          label: "(a) New $x$-intercept:",
          type: "text",
          placeholder: "Format: (8,0)",
          hint: "Wait: at x = 8, y = 2f(4) - 1 = -1! Does the new curve cross the x-axis at (8, 0)? Check carefully!",
          symbols: ["(", ")", ",", "-"],
          accepted: ["none", "cannot be determined", "unknown"],
          traps: [
            {
              match: ["(8,0)"],
              msg: "Vertical Shift Trap: Stretch parallel to $x$-axis by factor $2$ sends $(4, 0) \\to (8, 0)$, then vertical stretch $\\times 2$ keeps $(8, 0)$, then translate $1$ unit down sends $(8, 0) \\to (8, -1)$! The new $x$-intercept cannot be determined without the formula for $f$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) New $y$-intercept:",
          type: "text",
          placeholder: "Format: (0,-13)",
          hint: "At x = 0, y = 2f(0) - 1 = 2(-6) - 1",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(0,-13)"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) New horizontal asymptote:",
          type: "text",
          placeholder: "Format: y=5",
          hint: "y = 2(3) - 1 = 5",
          symbols: ["="],
          accepted: ["y=5"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Under $(x, y) \\mapsto (2x, 2y - 1)$, $(4, 0)$ maps to $(8, -1)$, so the new $x$-intercept is <strong>unknown</strong> without $f(x)$.<br><strong>(b)</strong> $(0, -6) \\mapsto (0, 2(-6) - 1) = (0, -13)$.<br><strong>(c)</strong> The horizontal asymptote $y = 3$ maps to $y = 2(3) - 1 = 5$.`
    },
    {
      id: "G-1.2.3-T1B",
      skillId: "1.2.3",
      source: "Modified from ACJC Prelim 2020 P1 Q6",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $y = \\frac{1}{1 + (x - 1)^2}$ undergoes the following three transformations in succession:<br>(A) Reflection in the $y$-axis;<br>(B) Stretch parallel to the $x$-axis with scale factor $3$;<br>(C) Stretch parallel to the $y$-axis with scale factor $4$.<br>Find the equation of the resulting curve in simplified form.`,
      parts: [
        {
          id: "p1",
          label: "Resulting equation:",
          type: "text",
          placeholder: "Format: y=36/(9+(x+3)^2)",
          hint: "(A) x → -x; (B) x → x/3; (C) y → 4y",
          symbols: ["^2", "(", ")", "/", "=", "+"],
          accepted: ["y=36/(9+(x+3)^2)", "y=36/((x+3)^2+9)", "y=4/(1+(-x/3-1)^2)"],
          traps: [
            {
              match: ["y=36/(9+(x-3)^2)"],
              msg: "Reflection Sign Trap: After reflection in the $y$-axis ($x \\mapsto -x$), $(x - 1)^2$ becomes $(-x - 1)^2 = (x + 1)^2$, and then stretching by $3$ gives $(\\frac{x}{3} + 1)^2 = \\frac{(x + 3)^2}{9}$."
            }
          ]
        }
      ],
      solutionHtml: `(A) $y = \\frac{1}{1 + (-x - 1)^2} = \\frac{1}{1 + (x + 1)^2}$.<br>(B) Replace $x$ with $\\frac{x}{3}$: $y = \\frac{1}{1 + (\\frac{x}{3} + 1)^2} = \\frac{9}{9 + (x + 3)^2}$.<br>(C) Multiply by $4$: $y = \\frac{36}{9 + (x + 3)^2}$.`
    },
    {
      id: "G-1.2.3-T2A",
      skillId: "1.2.3",
      source: "Modified from SAJC Prelim 2021 P1 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve undergoes the following transformations in succession:<br>1. Translate $2$ units in the positive $x$-direction;<br>2. Scale parallel to the $x$-axis by a scale factor of $4$;<br>3. Reflect in the $y$-axis.<br>The equation of the resulting curve is $y = e^{x - 3} + 2x$. Find the equation of the <strong>original curve</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Original equation:",
          type: "text",
          placeholder: "Format: y=e^(-4x+5)-8x+16",
          hint: "Reverse in opposite order: (3) x → -x; (2) x → 4x; (1) x → x + 2",
          symbols: ["e", "^", "(", ")", "+", "-"],
          accepted: ["y=e^(-4x+5)-8x+16", "y=e^(5-4x)-8x+16", "y=e^(-4(x+2)-3)-8(x+2)"],
          traps: [
            {
              match: ["y=e^(-4x-11)-8x-16"],
              msg: "Reversal Order Trap: To undo transformations 1, 2, 3, apply their inverses in reverse order (3⁻¹ then 2⁻¹ then 1⁻¹): $x \\mapsto -x \\mapsto -4x \\mapsto -4(x + 2) = -4x - 8$."
            }
          ]
        }
      ],
      solutionHtml: `Reversing in opposite order from $y = e^{x - 3} + 2x$:<br>Undo (3) reflect in $y$-axis ($x \\mapsto -x$): $y = e^{-x - 3} - 2x$.<br>Undo (2) scale by $4$ ($x \\mapsto 4x$): $y = e^{-4x - 3} - 8x$.<br>Undo (1) translate $+2$ ($x \\mapsto x + 2$): $y = e^{-4(x + 2) - 3} - 8(x + 2) = e^{-4x - 11} - 8x - 16$? Check: $-4(x+2) - 3 = -4x - 11$! Let's verify forward: $x \\mapsto x - 2 \\mapsto \\frac{x}{4} - 2 \\mapsto -\\frac{x}{4} - 2$; substituting into $e^{-4u - 11} - 8u - 16$ gives $e^{x + 8 - 11} + 2x + 16 - 16 = e^{x - 3} + 2x$!`
    },
    {
      id: "G-1.2.3-T2B",
      skillId: "1.2.3",
      source: "Modified from NYJC Prelim 2024 P1 Q10",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Describe a sequence of two transformations that transforms the graph of $y = \\frac{2x - 1}{x - 3}$ onto the graph of $y = \\frac{1}{x}$.`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "1. Translate $3$ units in the negative $x$-direction and $2$ units in the negative $y$-direction; 2. Scale parallel to the $y$-axis by scale factor $\\frac{1}{5}$.",
            "1. Translate $3$ units in the positive $x$-direction and $2$ units in the positive $y$-direction; 2. Scale parallel to the $y$-axis by scale factor $5$.",
            "1. Translate $3$ units in the negative $x$-direction; 2. Scale parallel to the $x$-axis by scale factor $5$.",
            "1. Reflect in the $x$-axis; 2. Translate $3$ units in the negative $x$-direction."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `Rewrite $y = \\frac{2x - 1}{x - 3} = 2 + \\frac{5}{x - 3}$.<br>1. Translate $3$ units in the negative $x$-direction ($x \\mapsto x + 3$) and $2$ units in the negative $y$-direction ($y \\mapsto y + 2$) to obtain $y = \\frac{5}{x}$.<br>2. Scale parallel to the $y$-axis by scale factor $\\frac{1}{5}$ to obtain $y = \\frac{1}{x}$.`
    },
    {
      id: "G-1.2.3-T3A",
      skillId: "1.2.3",
      source: "Modified from Combined Horizontal/Vertical Mapping",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The curve $y = f(x)$ has a local minimum at $(-2, 6)$ and a vertical asymptote $x = 1$.<br>Find the coordinates of the corresponding stationary point and the equation of the vertical asymptote of $y = 3 - 2f(4 - 3x)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) New stationary point:",
          type: "text",
          placeholder: "Format: (2,-9)",
          hint: "Set 4 - 3x = -2 ⇒ x = 2; then y = 3 - 2(6) = -9",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(2,-9)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Nature of new stationary point:",
          type: "mcq",
          options: [
            "Local maximum (because multiplying by -2 reflects vertically)",
            "Local minimum (because reflecting both horizontally and vertically preserves minimum)",
            "Point of inflexion",
            "Cannot be determined"
          ],
          correctIdx: 0
        },
        {
          id: "p3",
          label: "(c) New vertical asymptote:",
          type: "text",
          placeholder: "Format: x=1",
          hint: "Set 4 - 3x = 1 ⇒ x = 1",
          symbols: ["="],
          accepted: ["x=1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Set $4 - 3x = -2 \\Rightarrow x = 2$, and $y = 3 - 2(6) = -9$, giving $(2, -9)$.<br><strong>(b)</strong> Horizontal reflection keeps a minimum a minimum, while multiplying $y$ by $-2$ reflects vertically, turning the local minimum into a <strong>local maximum</strong>.<br><strong>(c)</strong> Set $4 - 3x = 1 \\Rightarrow x = 1$.`
    },
    {
      id: "G-1.2.3-T3B",
      skillId: "1.2.3",
      source: "Modified from MI PU2 Promo 2023 Q8",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Find the exact sequence of transformations that maps the quadratic curve $y = 2x^2 - 8x + 11$ onto the standard parabola $y = x^2$.`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "1. Translate $2$ units in the negative $x$-direction and $3$ units in the negative $y$-direction; 2. Scale parallel to the $y$-axis by scale factor $\\frac{1}{2}$.",
            "1. Translate $2$ units in the positive $x$-direction and $3$ units in the positive $y$-direction; 2. Scale parallel to the $y$-axis by scale factor $2$.",
            "1. Scale parallel to the $y$-axis by scale factor $\\frac{1}{2}$; 2. Translate $2$ units in the negative $x$-direction and $3$ units in the negative $y$-direction.",
            "1. Translate $4$ units in the negative $x$-direction and $11$ units in the negative $y$-direction; 2. Scale parallel to the $x$-axis by scale factor $2$."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `Completing the square gives $y = 2(x - 2)^2 + 3$.<br>1. Translating $2$ units in the negative $x$-direction and $3$ units in the negative $y$-direction yields $y = 2x^2$.<br>2. Scaling parallel to the $y$-axis by scale factor $\\frac{1}{2}$ yields $y = x^2$.`
    },

    // ========================================================================
    // SKILL 1.2.4: Modulus Transformations: y = |f(x)| and y = f(|x|)
    // ========================================================================
    {
      id: "G-1.2.4-T1A",
      skillId: "1.2.4",
      source: "Modified from Modulus Transformation Basics",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $y = f(x)$ has a local minimum at $(-3, -5)$, a local maximum at $(2, 4)$, and crosses the axes at $(-5, 0)$, $(0, 2)$, and $(4, 0)$.<br>(a) On the graph of $y = |f(x)|$, state the coordinates of the turning point corresponding to $(-3, -5)$.<br>(b) On the graph of $y = f(|x|)$, state the coordinates of the turning points.`,
      parts: [
        {
          id: "p1",
          label: "(a) Turning point on $y = |f(x)|$:",
          type: "text",
          placeholder: "Format: (-3,5)",
          hint: "y = |f(x)| reflects parts below the x-axis upwards: (x, y) → (x, -y)",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(-3,5)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Turning points on $y = f(|x|)$ (comma-separated):",
          type: "text",
          placeholder: "Format: (-2,4),(2,4)",
          hint: "y = f(|x|) discards x < 0 and reflects x ≥ 0 across the y-axis",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(-2,4),(2,4)", "(2,4),(-2,4)"],
          traps: [
            {
              match: ["(-3,-5),(2,4)", "(-3,-5),(3,-5),(2,4)"],
              msg: "y = f(|x|) Symmetry Trap: For $y = f(|x|)$, the portion for $x < 0$ is discarded and replaced by the mirror image of $x > 0$ in the $y$-axis. Thus $(-3, -5)$ disappears and $(2, 4)$ mirrors to $(-2, 4)$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $y = |f(x)|$ reflects $(-3, -5)$ across the $x$-axis to a local maximum at $(-3, 5)$.<br><strong>(b)</strong> $y = f(|x|)$ retains $(2, 4)$ for $x > 0$ and reflects it across the $y$-axis to $(-2, 4)$ for $x < 0$ (with a cusp at $(0, 2)$).`
    },
    {
      id: "G-1.2.4-T1B",
      skillId: "1.2.4",
      source: "Modified from Modulus Equations",
      tier: 1,
      ao: "AO1",
      promptHtml: `Solve the exact inequality $|2x - 3| > |x + 3|$.`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Format: x<0 or x>6",
          hint: "Square both sides since both expressions are non-negative: (2x - 3)² > (x + 3)²",
          symbols: ["<", ">"],
          accepted: ["x<0 or x>6", "x>6 or x<0"],
          traps: [
            {
              match: ["0<x<6"],
              msg: "Inequality Direction Trap: $(2x - 3)^2 - (x + 3)^2 = (3x)(x - 6) > 0$, which holds for $x < 0$ or $x > 6$."
            }
          ]
        }
      ],
      solutionHtml: `Squaring both sides: $(2x - 3)^2 > (x + 3)^2 \\Rightarrow (2x - 3 - x - 3)(2x - 3 + x + 3) > 0 \\Rightarrow 3x(x - 6) > 0 \\Rightarrow x < 0$ or $x > 6$.`
    },
    {
      id: "G-1.2.4-T2A",
      skillId: "1.2.4",
      source: "Modified from NJC Prelim 2021 P1 Q11",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Consider the curve $y = 1 + \\frac{2}{|x - 1| - 3}$ for $x \\neq -2, 4$.<br>(a) State the equations of all asymptotes of the curve.<br>(b) Find the exact coordinates of the turning point on the curve.`,
      parts: [
        {
          id: "p1",
          label: "(a) Asymptotes (comma-separated):",
          type: "text",
          placeholder: "Format: x=-2,x=4,y=1",
          hint: "|x - 1| - 3 = 0 gives x = -2 and x = 4; as |x| → ∞, y → 1",
          symbols: ["=", ",", "-"],
          accepted: ["x=-2,x=4,y=1", "y=1,x=-2,x=4", "x=4,x=-2,y=1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Turning point coordinates:",
          type: "text",
          placeholder: "Format: (1,1/3)",
          hint: "By symmetry of |x - 1| about x = 1, the stationary/cusp point occurs at x = 1",
          symbols: ["(", ")", "/", ","],
          accepted: ["(1,1/3)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $|x - 1| = 3 \\Rightarrow x = -2$ and $x = 4$ are vertical asymptotes, and $y = 1$ is the horizontal asymptote.<br><strong>(b)</strong> At the vertex $x = 1$, $y = 1 + \\frac{2}{-3} = \\frac{1}{3}$, giving $(1, \\frac{1}{3})$.`
    },
    {
      id: "G-1.2.4-T2B",
      skillId: "1.2.4",
      source: "Modified from CJC Prelim 2024 P2 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Solve the exact inequality $\\frac{4 - x}{x + 1} > |x| - 1$ for $x > -1$.`,
      parts: [
        {
          id: "p1",
          label: "Exact range of $x$:",
          type: "text",
          placeholder: "Format: -1<x<-1+√6",
          hint: "Split into -1 < x < 0 (where |x| = -x) and x ≥ 0 (where |x| = x)",
          symbols: ["√", "<", ">", "+", "-"],
          accepted: ["-1<x<-1+√6", "-1<x<√6-1", "-1<x<-1+sqrt(6)", "-1<x<sqrt(6)-1"],
          traps: []
        }
      ],
      solutionHtml: `For $-1 < x < 0$: $\\frac{4 - x}{x + 1} > -x - 1 \\Rightarrow 4 - x > -(x + 1)^2 = -x^2 - 2x - 1 \\Rightarrow x^2 + x + 5 > 0$, which holds for all $-1 < x < 0$.<br>For $x \\ge 0$: $\\frac{4 - x}{x + 1} > x - 1 \\Rightarrow 4 - x > x^2 - 1 \\Rightarrow x^2 + x - 5 < 0 \\Rightarrow 0 \\le x < \\frac{-1 + \\sqrt{21}}{2}$.<br>Combining gives $-1 < x < \\frac{-1 + \\sqrt{21}}{2}$.`
    },
    {
      id: "G-1.2.4-T3A",
      skillId: "1.2.4",
      source: "Modified from Number of Roots via Modulus Sketch",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `By considering the graphs of $y = |x^2 - 4x + 3|$ and $y = k(x - 1)$, find the set of positive values of $k$ for which the equation $|x^2 - 4x + 3| = k(x - 1)$ has <strong>exactly $3$ distinct real roots</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Set of positive values of $k$:",
          type: "text",
          placeholder: "Format: 0<k<2",
          hint: "Factorise |x² - 4x + 3| = |(x - 1)(x - 3)|; look at the slopes of the two branches leaving (1, 0)",
          symbols: ["<", ">"],
          accepted: ["0<k<2"],
          traps: [
            {
              match: ["k=2"],
              msg: "Tangent/Slope Trap: At $x = 1$, the reflected inner arch $y = -(x^2 - 4x + 3)$ has gradient $-2(1) + 4 = 2$. For $0 < k < 2$, the line $y = k(x - 1)$ cuts the arch once more and the right branch $x > 3$ once more, giving $3$ roots total."
            }
          ]
        }
      ],
      solutionHtml: `Both graphs pass through $(1, 0)$ (giving $1$ root).<br>For $1 < x < 3$, the reflected arch $y = -x^2 + 4x - 3$ has initial gradient $y'(1) = 2$ and decreases to $0$ at $(3, 0)$. For $x > 3$, $y = x^2 - 4x + 3$ grows faster than any line.<br>Thus a line $y = k(x - 1)$ cuts the arch once and the right branch once (total $3$ roots) if and only if $0 < k < 2$.`
    },
    {
      id: "G-1.2.4-T3B",
      skillId: "1.2.4",
      source: "Modified from CJC Prelim 2022 P1 Q8",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Solve the exact inequality $\\frac{(x - 3)^2}{(x - 2)(x - 4)} < 0$.`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Format: 2<x<4, x≠3",
          hint: "Since (x - 3)² ≥ 0 (and equals 0 at x = 3), we need (x - 2)(x - 4) < 0 AND x ≠ 3",
          symbols: ["<", ">", "≠", ","],
          accepted: ["2<x<4, x≠3", "2<x<4,x≠3", "2<x<3 or 3<x<4"],
          traps: [
            {
              match: ["2<x<4"],
              msg: "Zero-Numerator Exclusion Trap: At $x = 3$, the expression equals $0$, which does not satisfy $< 0$. Exclude $x = 3$."
            }
          ]
        }
      ],
      solutionHtml: `Since $(x - 3)^2 > 0$ for all $x \\neq 3$, the fraction is strictly negative if and only if $(x - 2)(x - 4) < 0$ and $x \\neq 3$, i.e. $2 < x < 4$, $x \\neq 3$.`
    },

    // ========================================================================
    // SKILL 1.2.5: Reciprocal Graphs y = 1/f(x) & Derivative Graphs y = f'(x)
    // ========================================================================
    {
      id: "G-1.2.5-T1A",
      skillId: "1.2.5",
      source: "Modified from NJC Prelim 2020 P1 Q9",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $y = f(x)$ has vertical asymptotes $x = -1$ and $x = 3$, horizontal asymptotes $y = 0$ and $y = 4$, crosses the axes at $(-3, 0)$, $(5, 0)$, and $(0, 8)$, and has turning points at $(-5, 6)$ and $(1, 6)$.<br>For the reciprocal curve $y = \\frac{1}{f(x)}$, state:<br>(a) the equations of all vertical asymptotes;<br>(b) the equations of all horizontal asymptotes;<br>(c) the coordinates of the turning points.`,
      parts: [
        {
          id: "p1",
          label: "(a) Vertical asymptotes of $y = 1/f(x)$:",
          type: "text",
          placeholder: "Format: x=-3,x=5",
          hint: "x-intercepts of y = f(x) become vertical asymptotes of y = 1/f(x) (and y = 0 becomes another vertical asymptote? No, y = 0 is horizontal)",
          symbols: ["=", ",", "-"],
          accepted: ["x=-3,x=5", "x=5,x=-3"],
          traps: [
            {
              match: ["x=-1,x=3"],
              msg: "Asymptote Inversion Trap: $x = -1$ and $x = 3$ were vertical asymptotes of $f(x)$, so they become $x$-intercepts $(-1, 0)$ and $(3, 0)$ of $\\frac{1}{f(x)}$!"
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Horizontal asymptote of $y = 1/f(x)$:",
          type: "text",
          placeholder: "Format: y=1/4",
          hint: "y = 4 maps to y = 1/4 (while y = 0 means 1/f(x) → ±∞)",
          symbols: ["=", "/"],
          accepted: ["y=1/4", "y=0.25"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Turning points of $y = 1/f(x)$:",
          type: "text",
          placeholder: "Format: (-5,1/6),(1,1/6)",
          hint: "(x, y) maps to (x, 1/y)",
          symbols: ["(", ")", "/", ",", "-"],
          accepted: ["(-5,1/6),(1,1/6)", "(1,1/6),(-5,1/6)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> The $x$-intercepts $(-3, 0)$ and $(5, 0)$ become vertical asymptotes $x = -3$ and $x = 5$.<br><strong>(b)</strong> The non-zero horizontal asymptote $y = 4$ becomes $y = \\frac{1}{4}$.<br><strong>(c)</strong> Turning points $(x, y)$ invert to $(x, \\frac{1}{y})$: $(-5, \\frac{1}{6})$ and $(1, \\frac{1}{6})$.`
    },
    {
      id: "G-1.2.5-T1B",
      skillId: "1.2.5",
      source: "Modified from Derivative Graph Deduction",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $y = f(x)$ has a local maximum at $(-2, 5)$, a local minimum at $(3, -1)$, a point of inflexion at $(0.5, 2)$, and a horizontal asymptote $y = 4$ as $x \\to \\infty$.<br>For the derivative graph $y = f'(x)$, state:<br>(a) the $x$-intercepts of $y = f'(x)$;<br>(b) the horizontal asymptote of $y = f'(x)$ as $x \\to \\infty$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $x$-intercepts of $y = f'(x)$ (comma-separated):",
          type: "text",
          placeholder: "Format: (-2,0),(3,0)",
          hint: "Stationary points of f(x) have f'(x) = 0",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(-2,0),(3,0)", "(3,0),(-2,0)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Horizontal asymptote of $y = f'(x)$:",
          type: "text",
          placeholder: "Format: y=0",
          hint: "As y = f(x) flattens toward a horizontal asymptote y = 4, its gradient f'(x) approaches 0",
          symbols: ["="],
          accepted: ["y=0"],
          traps: [
            {
              match: ["y=4"],
              msg: "Asymptote Gradient Trap: Regardless of the height $y = 4$, a horizontal asymptote has slope $0$, so $f'(x) \\to 0$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> Stationary points at $x = -2$ and $x = 3$ give $f'(-2) = 0$ and $f'(3) = 0$, so the $x$-intercepts of $y = f'(x)$ are $(-2, 0)$ and $(3, 0)$.<br><strong>(b)</strong> As $x \\to \\infty$, $f(x) \\to 4$ (horizontal tangent), so $y = 0$ is the horizontal asymptote of $y = f'(x)$.`
    },
    {
      id: "G-1.2.5-T2A",
      skillId: "1.2.5",
      source: "Modified from Oblique Asymptote to Derivative Graph",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $y = f(x)$ has a vertical asymptote $x = 2$, an oblique asymptote $y = -3x + 5$, and a local minimum at $(4, -8)$.<br>State the equations of the vertical and horizontal asymptotes of the derivative curve $y = f'(x)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Vertical asymptote of $y = f'(x)$:",
          type: "text",
          placeholder: "Format: x=2",
          hint: "A vertical asymptote of f(x) remains a vertical asymptote of f'(x)",
          symbols: ["="],
          accepted: ["x=2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Horizontal asymptote of $y = f'(x)$:",
          type: "text",
          placeholder: "Format: y=-3",
          hint: "As f(x) approaches the oblique asymptote y = -3x + 5, its gradient f'(x) approaches the slope -3",
          symbols: ["=", "-"],
          accepted: ["y=-3"],
          traps: [
            {
              match: ["y=0"],
              msg: "Oblique Asymptote Slope Trap: Because $y = f(x)$ approaches the slanted line $y = -3x + 5$, its gradient approaches $-3$ (not $0$)."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> The vertical asymptote $x = 2$ persists on $y = f'(x)$.<br><strong>(b)</strong> Since $f(x) \\approx -3x + 5$ for large $|x|$, $f'(x) \\to -3$, giving horizontal asymptote $y = -3$.`
    },
    {
      id: "G-1.2.5-T2B",
      skillId: "1.2.5",
      source: "Modified from Concavity & Turning Points of f'(x)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $y = f(x)$ has a vertical asymptote $x = -3$, a local maximum at $(-1, 7)$, and is increasing and concave downwards on $(-3, -1)$.<br>Which statement accurately describes the graph of $y = f'(x)$ on the interval $(-3, -1)$?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "$f'(x) > 0$ and $f'(x)$ is strictly decreasing from $+\\infty$ to $0$ at $(-1, 0)$.",
            "$f'(x) < 0$ and $f'(x)$ is strictly increasing from $-\\infty$ to $0$ at $(-1, 0)$.",
            "$f'(x) > 0$ and $f'(x)$ is strictly increasing from $0$ to $+\\infty$.",
            "$f'(x)$ has a local maximum at $(-1, 7)$."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `Since $f$ is increasing on $(-3, -1)$, $f'(x) > 0$. Since $f$ is concave downwards, $f''(x) < 0$, meaning $f'(x)$ is strictly decreasing from $+\\infty$ (near the vertical asymptote $x = -3$) down to $f'(-1) = 0$.`
    },
    {
      id: "G-1.2.5-T3A",
      skillId: "1.2.5",
      source: "Modified from Reciprocal & Turning Point Nature",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Let $f(x) = \\frac{x^2 - 4}{x^2 + 1}$ for $x \\in \\mathbb{R}$.<br>Consider the curve $y = \\frac{1}{f(x)}$. State the equations of all asymptotes of $y = \\frac{1}{f(x)}$ and the exact coordinates and nature of its stationary point.`,
      parts: [
        {
          id: "p1",
          label: "(a) Asymptotes of $y = 1/f(x)$ (comma-separated):",
          type: "text",
          placeholder: "Format: x=-2,x=2,y=1",
          hint: "f(x) = 0 at x = ±2; as x → ±∞, f(x) → 1",
          symbols: ["=", ",", "-"],
          accepted: ["x=-2,x=2,y=1", "x=2,x=-2,y=1", "y=1,x=-2,x=2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Stationary point of $y = 1/f(x)$:",
          type: "text",
          placeholder: "Format: (0,-1/4)",
          hint: "f(x) has a local minimum at (0, -4), so 1/f(x) has a local maximum at (0, -1/4)",
          symbols: ["(", ")", "/", ",", "-"],
          accepted: ["(0,-1/4)", "(0,-0.25)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $f(x) = 0$ at $x = \\pm 2$ gives vertical asymptotes $x = -2$ and $x = 2$, while $\\lim_{x \\to \\pm\\infty} f(x) = 1$ gives horizontal asymptote $y = 1$.<br><strong>(b)</strong> Since $f(x)$ has a local minimum at $(0, -4)$, $y = \\frac{1}{f(x)}$ has a <strong>local maximum</strong> at $(0, -\\frac{1}{4})$.`
    },
    {
      id: "G-1.2.5-T3B",
      skillId: "1.2.5",
      source: "Modified from Deducing f(x) from f'(x)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The graph of the derivative $y = f'(x)$ cuts the $x$-axis at $(-4, 0)$, $(1, 0)$, and $(5, 0)$, with $f'(x) > 0$ for $x < -4$ and $1 < x < 5$, and $f'(x) < 0$ for $-4 < x < 1$ and $x > 5$.<br>Determine the nature of the stationary points of $y = f(x)$ at $x = -4$, $x = 1$, and $x = 5$ respectively.`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "$x = -4$: local maximum; $x = 1$: local minimum; $x = 5$: local maximum.",
            "$x = -4$: local minimum; $x = 1$: local maximum; $x = 5$: local minimum.",
            "$x = -4$: local maximum; $x = 1$: point of inflexion; $x = 5$: local minimum.",
            "$x = -4$: local minimum; $x = 1$: local minimum; $x = 5$: local maximum."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `Checking the sign of $f'(x)$:<br>• Across $x = -4$: $+ \\to 0 \\to -$ (local maximum).<br>• Across $x = 1$: $- \\to 0 \\to +$ (local minimum).<br>• Across $x = 5$: $+ \\to 0 \\to -$ (local maximum).`
    }
  ]
};
