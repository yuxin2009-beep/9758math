window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["1.2"] = {
  topicId: "1.2",
  topicTitle: "Topic 1.2 Graphs and Transformations",
  skills: [
    {
      id: "1.2.1",
      title: "Rational Functions & Algebraic Range Analysis",
      desc: "Finding vertical, horizontal, and oblique asymptotes, axial intercepts, stationary points, and proving prohibited $y$-intervals via discriminant or differentiation.",
      prereq: null,
      interactiveLink: "interactives/1_2_lesson1.html",
      interactiveLabel: "Open Lesson 1: Rational Curve & Asymptote Explorer"
    },
    {
      id: "1.2.2",
      title: "Conics & Parametric Curves (Cartesian Form)",
      desc: "Determining centre, vertices, asymptotes, and Cartesian equations for circles, ellipses, hyperbolas, and algebraic parametric curves (excluding trigonometric forms).",
      prereq: "1.2.1",
      interactiveLink: "interactives/1_2_lesson2.html",
      interactiveLabel: "Open Lesson 2: Conics & Parametric Lab"
    },
    {
      id: "1.2.3",
      title: "Sequence of Transformations & Feature Mapping",
      desc: "Identifying sequences of translations, scalings, and reflections, order of operations, and mapping coordinates, gradients, and asymptotes.",
      prereq: "1.2.1",
      interactiveLink: "interactives/1_2_lesson3.html",
      interactiveLabel: "Open Lesson 3: Transformation Pipeline Simulator"
    },
    {
      id: "1.2.4",
      title: "Derived Graphs: Reciprocal, Modulus & Derivative",
      desc: "Deducing asymptotes, turning points, and axial intercepts for $y = \\frac{1}{f(x)}$, $y = |f(x)|$, $y = f(|x|)$, and $y = f'(x)$.",
      prereq: "1.2.1",
      interactiveLink: "interactives/1_2_lesson4.html",
      interactiveLabel: "Open Lesson 4: Derived Graph Visualizer"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 1.2.1: RATIONAL FUNCTIONS & ALGEBRAIC RANGE ANALYSIS (11 QUESTIONS)
    // =========================================================================
    {
      id: "ACJC-2025-P1-Q2",
      skillId: "1.2.1",
      source: "ACJC Prelim 2025 P1 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `The graph of $$y = \\frac{ax^2 + bx + c}{x + d}$$ has a vertical asymptote with equation $x = -1$ and an oblique asymptote with equation $y = 2x + 2$, where $c \\neq 2$.<br>Find the values of $a$, $b$, and $d$, and determine the range of values of $c$ if the graph has no stationary points.`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $d =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Denominator = 0 at the vertical asymptote x = -1",
          symbols: [],
          accepted: ["1"],
          traps: [
            {
              match: ["-1"],
              msg: "Sign Trap: Since $x + d = 0$ gives $x = -1$, we have $-1 + d = 0 \\Rightarrow d = 1$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Values of $a$ and $b$ (format: a,b):",
          type: "text",
          placeholder: "e.g. 2,4",
          hint: "Expand (2x + 2)(x + 1)",
          symbols: [],
          accepted: ["2,4", "a=2,b=4"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Range of values of $c$ for no stationary points:",
          type: "text",
          placeholder: "Enter inequality for c",
          hint: "Rewrite as y = 2x + 2 + (c - 2)/(x + 1) and set dy/dx = 0",
          symbols: ["<", ">"],
          accepted: ["c<2", "(-∞,2)", "(-inf,2)"],
          traps: [
            {
              match: ["c<=2", "c≤2", "(-∞,2]"],
              msg: "Boundary Trap: The question states $c \\neq 2$ (if $c = 2$, the graph degenerates into a straight line with a removable discontinuity)."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> Vertical asymptote $x = -1 \\Rightarrow -1 + d = 0 \\Rightarrow d = 1$.<br><strong>(b)</strong> Since $y = 2x + 2 + \\frac{R}{x + 1}$, $(2x + 2)(x + 1) + R = 2x^2 + 4x + (2 + R)$, giving $a = 2$ and $b = 4$.<br><strong>(c)</strong> $y = 2x + 2 + \\frac{c - 2}{x + 1} \\Rightarrow \\frac{\\mathrm{d}y}{\\mathrm{d}x} = 2 - \\frac{c - 2}{(x + 1)^2}$. For no stationary points, $\\frac{c - 2}{2} < 0 \\Rightarrow c < 2$.`
    },
    {
      id: "MI-2025-P1-Q2",
      skillId: "1.2.1",
      source: "MI Prelim 2025 P1 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve with equation $$y = f(x) = \\frac{x^2 + px + q}{x - 2}$$ passes through $(0, -1.5)$ and has asymptotes $y = x - 1$ and $x = r$.<br>Find the values of $r$, $p$, and $q$, and solve the inequality $f(x) > \\frac{7}{2}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Values of $r, p, q$ (format: r,p,q):",
          type: "text",
          placeholder: "e.g. 2,-3,3",
          hint: "Use f(0) = -1.5 to find q, and oblique asymptote y = x - 1 to find p",
          symbols: ["-"],
          accepted: ["2,-3,3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Solution to $f(x) > \\frac{7}{2}$:",
          type: "text",
          placeholder: "Enter inequality",
          hint: "Format: 2<x<5/2 or x>4",
          symbols: ["<", ">", "∪"],
          accepted: ["2<x<5/2 or x>4", "2<x<2.5 or x>4", "(2,5/2)∪(4,∞)", "(2,2.5)∪(4,∞)"],
          traps: [
            {
              match: ["x<5/2 or x>4", "x<2.5 or x>4"],
              msg: "Denominator Sign Trap: Never cross-multiply by $(x - 2)$ without checking its sign! When $x < 2$, $x - 2 < 0$, so $f(x)$ is negative."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> Vertical asymptote is $x = 2 \\Rightarrow r = 2$. At $(0, -1.5)$, $\\frac{q}{-2} = -\\frac{3}{2} \\Rightarrow q = 3$. Writing $f(x) = (x - 1) + \\frac{R}{x - 2}$ gives $(x - 1)(x - 2) + R = x^2 - 3x + (2 + R)$, so $p = -3$.<br><strong>(b)</strong> $\\frac{x^2 - 3x + 3}{x - 2} - \\frac{7}{2} > 0 \\Rightarrow \\frac{(2x - 5)(x - 4)}{2(x - 2)} > 0 \\Rightarrow 2 < x < 2.5$ or $x > 4$.`
    },
    {
      id: "ASRJC-2025-P1-Q5a",
      skillId: "1.2.1",
      source: "ASRJC Prelim 2025 P1 Q5",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $C$ has equation $$y = \\frac{1 + 3x - 18x^2}{9x + 3}.$$<br>Find the equations of the asymptotes of $C$ and determine the exact range of values that $y$ can take.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equations of asymptotes (vertical, oblique):",
          type: "text",
          placeholder: "e.g. x=-1/3, y=-2x+1",
          hint: "Perform polynomial long division on (-18x² + 3x + 1)/(9x + 3)",
          symbols: ["=", "-"],
          accepted: ["x=-1/3,y=-2x+1", "x=-1/3,y=1-2x"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Set of values that $y$ can take:",
          type: "text",
          placeholder: "Enter inequality or interval",
          hint: "Format: y<=1/3 or y>=3",
          symbols: ["≤", "≥", "<=", ">=", "∪", "∞", "-∞"],
          accepted: ["y<=1/3 or y>=3", "y≤1/3 or y≥3", "(-∞,1/3]∪[3,∞)", "(-inf,1/3]u[3,inf)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Dividing gives $y = -2x + 1 - \\frac{2}{9x + 3}$, so asymptotes are $x = -\\frac{1}{3}$ and $y = -2x + 1$.<br><strong>(b)</strong> Rearranging $18x^2 + (9y - 3)x + (3y - 1) = 0$. For real $x$, $\\Delta = (9y - 3)^2 - 72(3y - 1) \\ge 0 \\Rightarrow 9(3y - 1)(y - 3) \\ge 0 \\Rightarrow y \\le \\frac{1}{3}$ or $y \\ge 3$.`
    },
    {
      id: "JPJC-2025-Promo-Q3",
      skillId: "1.2.1",
      source: "JPJC Promo 2025 Q3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve has equation $$y = \\frac{(x - 1)^2}{x + 2}, \\quad x \\neq -2.$$<br>Using an algebraic method, find the exact set of values that $y$ can take.`,
      parts: [
        {
          id: "p1",
          label: "Set of values of $y$:",
          type: "text",
          placeholder: "Enter inequality or interval notation",
          hint: "Form a quadratic in x and apply b² - 4ac ≥ 0",
          symbols: ["≤", "≥", "<=", ">=", "∪", "∞", "-∞"],
          accepted: ["y<=-12 or y>=0", "y≤-12 or y≥0", "(-∞,-12]∪[0,∞)", "(-inf,-12]u[0,inf)"],
          traps: [
            {
              match: ["-12<=y<=0", "-12≤y≤0", "[-12,0]"],
              msg: "Inequality Direction Trap: For real roots, discriminant $\\Delta = (y + 2)^2 - 4(1 - 2y) = y(y + 12) \\ge 0$, which gives $y \\le -12$ or $y \\ge 0$ (the outer intervals, not between $-12$ and $0$!)."
            }
          ]
        }
      ],
      solutionHtml: `Cross-multiplying gives $x^2 - (2 + y)x + (1 - 2y) = 0$. Since $x \\in \\mathbb{R}$, $\\Delta = (2 + y)^2 - 4(1 - 2y) = y^2 + 12y = y(y + 12) \\ge 0 \\Rightarrow y \\le -12$ or $y \\ge 0$.`
    },
    {
      id: "RVHS-2025-P1-Q9",
      skillId: "1.2.1",
      source: "RVHS Prelim 2025 P1 Q9",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C$ has equation $$y = ax + b + \\frac{b - 2a}{x + 2},$$ where $a > 0$, $a \\neq \\frac{1}{2}b$, and $x \\neq -2$.<br>(a) Find the condition relating $a$ and $b$ for $C$ to have stationary points.<br>(b) When $a = 1$ and $b = 3$, state the open interval of values that $y$ <strong>cannot</strong> take.`,
      parts: [
        {
          id: "p1",
          label: "(a) Relationship between $a$ and $b$:",
          type: "text",
          placeholder: "Enter inequality",
          hint: "Set dy/dx = 0 and require (x + 2)² > 0",
          symbols: ["<", ">"],
          accepted: ["b-2a>0", "b>2a", "2a<b"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Open interval of values $y$ cannot take when $a=1, b=3$:",
          type: "text",
          placeholder: "Enter open interval",
          hint: "Format: (min, max)",
          symbols: ["(", ")", "-"],
          accepted: ["(-1,3)", "-1<y<3"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = a - \\frac{b - 2a}{(x + 2)^2} = 0 \\Rightarrow (x + 2)^2 = \\frac{b - 2a}{a}$. Since $a > 0$, stationary points exist iff $b - 2a > 0$.<br><strong>(b)</strong> When $a = 1, b = 3$, $y = x + 3 + \\frac{1}{x + 2} \\Rightarrow x^2 + (5 - y)x + (7 - 2y) = 0$. For no real $x$, $\\Delta = (5 - y)^2 - 4(7 - 2y) = y^2 - 2y - 3 < 0 \\Rightarrow -1 < y < 3$.`
    },
    {
      id: "NJC-2025-P1-Q5",
      skillId: "1.2.1",
      source: "NJC Prelim 2025 P1 Q5",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $C$ has equation $$y = \\frac{2x^2 + kx + 8}{x + p},$$ where $k$ and $p$ are constants. It is given that $C$ has a vertical asymptote $x = 2$ and a stationary point at $x = -4$.<br>Find the values of $p$ and $k$, and state the equation of the oblique asymptote of $C$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $p =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Denominator = 0 at x = 2",
          symbols: ["-"],
          accepted: ["-2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Value of $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Differentiate y = 2x + (k + 4) + (2k + 16)/(x - 2) and substitute x = -4",
          symbols: [],
          accepted: ["28"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Equation of oblique asymptote:",
          type: "text",
          placeholder: "Enter equation y = ...",
          hint: "Format: y = 2x + c",
          symbols: ["="],
          accepted: ["y=2x+32"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Vertical asymptote $x = 2 \\Rightarrow p = -2$.<br><strong>(b)</strong> Polynomial division gives $y = 2x + (k + 4) + \\frac{2k + 16}{x - 2}$. Then $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 2 - \\frac{2k + 16}{(x - 2)^2}$. At $x = -4$, $2 - \\frac{2k + 16}{36} = 0 \\Rightarrow 2k + 16 = 72 \\Rightarrow k = 28$.<br><strong>(c)</strong> Oblique asymptote is $y = 2x + (28 + 4) = 2x + 32$.`
    },
    {
      id: "VJC-2025-Promo-Q9ab",
      skillId: "1.2.1",
      source: "VJC Promo 2025 Q9",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C$ has equation $$y = \\frac{x^2 - 4x + 1}{x + 1}, \\quad x \\neq -1.$$<br>Prove algebraically that $y$ cannot lie between two exact constants $a$ and $b$ ($a < b$). Find the exact values of $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact value of $a =$",
          type: "text",
          placeholder: "Enter exact surd expression",
          hint: "Solve y² + 12y + 12 = 0",
          symbols: ["√", "-"],
          accepted: ["-6-2√6", "-6-2sqrt(6)", "-6-√24", "-6-sqrt(24)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact value of $b =$",
          type: "text",
          placeholder: "Enter exact surd expression",
          hint: "Larger root of y² + 12y + 12 = 0",
          symbols: ["√", "-"],
          accepted: ["-6+2√6", "-6+2sqrt(6)", "2√6-6", "2sqrt(6)-6"],
          traps: []
        }
      ],
      solutionHtml: `Rearranging gives $x^2 - (4 + y)x + (1 - y) = 0$. For no real roots, $\\Delta = (4 + y)^2 - 4(1 - y) < 0 \\Rightarrow y^2 + 12y + 12 < 0 \\Rightarrow -6 - 2\\sqrt{6} < y < -6 + 2\\sqrt{6}$.`
    },
    {
      id: "ACJC-2023-P1-Q10i",
      skillId: "1.2.1",
      source: "ACJC Prelim 2023 P1 Q10",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that the curve $C$ has equation $$y = \\frac{-4x^2 - 6x - 11}{2x + 2}, \\quad x \\in \\mathbb{R},\\; x \\neq -1.$$<br>Without using a calculator, find the exact set of values that $y$ <strong>cannot</strong> take.`,
      parts: [
        {
          id: "p1",
          label: "Set of values $y$ cannot take:",
          type: "text",
          placeholder: "Enter inequality or open interval",
          hint: "Format: -5<y<7 or (-5, 7)",
          symbols: ["(", ")", "<", "-"],
          accepted: ["-5<y<7", "(-5,7)"],
          traps: [
            {
              match: ["y<-5 or y>7", "(-∞,-5)∪(7,∞)"],
              msg: "Question Focus Trap: The question asks for the values that $y$ CANNOT take (i.e., where $\\Delta < 0$), not the range of $y$!"
            }
          ]
        }
      ],
      solutionHtml: `Cross-multiplying gives $4x^2 + (2y + 6)x + (2y + 11) = 0$. For $y$ to not be attained, $\\Delta = (2y + 6)^2 - 16(2y + 11) < 0 \\Rightarrow 4y^2 - 8y - 140 < 0 \\Rightarrow (y + 5)(y - 7) < 0 \\Rightarrow -5 < y < 7$.`
    },
    {
      id: "TJC-2025-Promo-Q8ad",
      skillId: "1.2.1",
      source: "TJC Promo 2025 Q8",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ is given by the equation $$y = x + 1 + \\frac{k}{x - 2},$$ where $k$ is a real constant.<br>(a) Find the range of values of $k$ for which $C$ has <strong>both</strong> two distinct $x$-intercepts and two stationary points.<br>(b) When $k = 1$, find the range of values of $m$ for which the line $y = mx$ intersects $C$ at two distinct points.`,
      parts: [
        {
          id: "p1",
          label: "(a) Range of values of $k$:",
          type: "text",
          placeholder: "Enter inequality or interval",
          hint: "Combine k > 0 (for turning points) with Δ > 0 for (x + 1)(x - 2) + k = 0",
          symbols: ["<", "(", ")"],
          accepted: ["0<k<9/4", "0<k<2.25", "(0,9/4)", "(0,2.25)"],
          traps: [
            {
              match: ["k<9/4", "k<2.25"],
              msg: "Stationary Point Condition Trap: For two stationary points, $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 1 - \\frac{k}{(x-2)^2} = 0$ requires $k > 0$! Combining $k > 0$ and $k < \\frac{9}{4}$ gives $0 < k < \\frac{9}{4}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Range of values of $m$ when $k = 1$:",
          type: "text",
          placeholder: "Enter condition on m",
          hint: "Check when the quadratic (1 - m)x² + (2m - 1)x - 1 = 0 has Δ > 0 and m ≠ 1",
          symbols: ["≠", "!="],
          accepted: ["m!=1", "m≠1", "(-∞,1)∪(1,∞)", "(-inf,1)u(1,inf)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Stationary points require $k > 0$. Setting $y = 0 \\Rightarrow x^2 - x + (k - 2) = 0$; two $x$-intercepts require $\\Delta = 1 - 4(k - 2) > 0 \\Rightarrow k < \\frac{9}{4}$. Hence $0 < k < \\frac{9}{4}$.<br><strong>(b)</strong> When $k = 1$, $x + 1 + \\frac{1}{x - 2} = mx \\Rightarrow (1 - m)x^2 + (2m - 1)x - 1 = 0$. For $m \\neq 1$, $\\Delta = (2m - 1)^2 + 4(1 - m) = 4m^2 - 8m + 5 = 4(m - 1)^2 + 1 > 0$ always, so $m \\in \\mathbb{R},\\; m \\neq 1$.`
    },
    {
      id: "SAJC-2023-P1-Q6i",
      skillId: "1.2.1",
      source: "SAJC Prelim 2023 P1 Q6",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The curve $C_1$ has equation $$y = \\frac{x(x - a)}{x + a},$$ where $a$ is a positive real constant.<br>Find algebraically, in terms of $a$, the set of values that $y$ can take.`,
      parts: [
        {
          id: "p1",
          label: "Set of values of $y$ in terms of $a$:",
          type: "text",
          placeholder: "Enter inequality in terms of a",
          hint: "Format: y<=(-3-2√2)a or y>=(-3+2√2)a",
          symbols: ["≤", "≥", "<=", ">=", "√", "-"],
          accepted: ["y<=(-3-2√2)a or y>=(-3+2√2)a", "y≤(-3-2√2)a or y≥(-3+2√2)a", "y<=(-3-2sqrt(2))a or y>=(-3+2sqrt(2))a"],
          traps: []
        }
      ],
      solutionHtml: `Cross-multiplying gives $x^2 - (a + y)x - ay = 0$. For real $x$, $\\Delta = (a + y)^2 + 4ay = y^2 + 6ay + a^2 \\ge 0$. Since $a > 0$, solving $y^2 + 6ay + a^2 = 0$ gives $y = (-3 \\pm 2\\sqrt{2})a$, so $y \\le (-3 - 2\\sqrt{2})a$ or $y \\ge (-3 + 2\\sqrt{2})a$.`
    },
    {
      id: "DHS-2023-P1-Q2b",
      skillId: "1.2.1",
      source: "DHS Prelim 2023 P1 Q2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The curve $C$ has equation $$y = \\frac{x^2 - 3x + 3}{1 - x}, \\quad x \\neq 1.$$<br>Determine the exact range of values of $k$ such that $C$ and the line $y = kx$ intersect at two distinct points.`,
      parts: [
        {
          id: "p1",
          label: "Range of values of $k$:",
          type: "text",
          placeholder: "Enter inequality for k",
          hint: "Equate y = kx and check both Δ > 0 and the leading x² coefficient ≠ 0",
          symbols: ["<", ">", "√", "≠", "!=", "-"],
          accepted: ["k<3-2√3 or k>3+2√3, k!=-1", "k<3-2√3 or k>3+2√3, k≠-1", "k<3-2sqrt(3) or k>3+2sqrt(3), k!=-1"],
          traps: [
            {
              match: ["k<3-2√3 or k>3+2√3", "k<3-2sqrt(3) or k>3+2sqrt(3)"],
              msg: "Parallel Oblique Asymptote Trap: When $k = -1$, $y = -x$ is parallel to the oblique asymptote $y = -x + 2$, reducing the quadratic $(k + 1)x^2 - (k + 3)x + 3 = 0$ to a linear equation with only ONE intersection! You must exclude $k = -1$."
            }
          ]
        }
      ],
      solutionHtml: `Setting $\\frac{x^2 - 3x + 3}{1 - x} = kx \\Rightarrow (k + 1)x^2 - (k + 3)x + 3 = 0$. For two distinct roots, $k + 1 \\neq 0 \\Rightarrow k \\neq -1$, and $\\Delta = (k + 3)^2 - 12(k + 1) = k^2 - 6k - 3 > 0 \\Rightarrow k < 3 - 2\\sqrt{3}$ or $k > 3 + 2\\sqrt{3}$ (note $3 - 2\\sqrt{3} \\approx -0.464 > -1$, so $k = -1$ lies in the left branch and must be excluded).`
    },

    // =========================================================================
    // SKILL 1.2.2: CONICS & PARAMETRIC CURVES (CARTESIAN FORM) (11 QUESTIONS)
    // =========================================================================
    {
      id: "CJC-2025-P1-Q1",
      skillId: "1.2.2",
      source: "CJC Prelim 2025 P1 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `The hyperbola $C$ has equation $$\\frac{(x + p)^2}{r} - \\frac{(y + q)^2}{9} = 1,$$ where $p, q, r$ are constants. Its vertices are $(-5, 3)$ and $(-1, 3)$, and its asymptotes are $y = \\frac{3}{2}x + \\frac{15}{2}$ and $y = -\\frac{3}{2}x - \\frac{3}{2}$.<br>(a) Find the values of $p, q$, and $r$.<br>(b) Curve $D$ has equation $(x + 3)^2 + m(y - 3)^2 = m$ ($m > 0$). Find the range of values of $m$ for which $C$ and $D$ do not intersect.`,
      parts: [
        {
          id: "p1",
          label: "(a) Values of $p, q, r$ (format: p,q,r):",
          type: "text",
          placeholder: "e.g. 3,-3,4",
          hint: "Centre is the midpoint of the vertices (-5, 3) and (-1, 3)",
          symbols: ["-"],
          accepted: ["3,-3,4"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of values of $m$ for no intersection:",
          type: "text",
          placeholder: "Enter inequality for m",
          hint: "Rewrite D as (x + 3)²/m + (y - 3)² = 1 and compare semi-major axis √m with 2",
          symbols: ["<", "(", ")"],
          accepted: ["0<m<4", "(0,4)"],
          traps: [
            {
              match: ["0<m<=4", "0<m≤4", "(0,4]"],
              msg: "Vertex Contact Trap: When $m = 4$, the horizontal semi-axis of ellipse $D$ is $\\sqrt{4} = 2$, touching the hyperbola $C$ at its vertices $(-5, 3)$ and $(-1, 3)$! For no intersection, $0 < m < 4$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> Centre is $\\left(\\frac{-5 + (-1)}{2}, 3\\right) = (-3, 3)$, so $p = 3$ and $q = -3$. Semi-transverse axis $a = 2 \\Rightarrow r = a^2 = 4$.<br><strong>(b)</strong> Ellipse $D$: $\\frac{(x + 3)^2}{m} + \\frac{(y - 3)^2}{1} = 1$ shares centre $(-3, 3)$ with horizontal semi-axis $\\sqrt{m}$. It avoids $C$ iff $\\sqrt{m} < 2 \\Rightarrow 0 < m < 4$.`
    },
    {
      id: "VJC-2025-P1-Q5c",
      skillId: "1.2.2",
      source: "VJC Prelim 2025 P1 Q5",
      tier: 1,
      ao: "AO1",
      promptHtml: `The hyperbola $C$ has equation $$\\frac{(y - 3)^2}{a^2} - (x + 2)^2 = 1,$$ where $a$ is a positive real constant.<br>State the equations of the two asymptotes of $C$ in terms of $a$.`,
      parts: [
        {
          id: "p1",
          label: "Equations of asymptotes (comma-separated):",
          type: "text",
          placeholder: "e.g. y=3+a(x+2), y=3-a(x+2)",
          hint: "Replace 1 with 0 and take square roots",
          symbols: ["=", "(", ")"],
          accepted: ["y=3+a(x+2),y=3-a(x+2)", "y=a(x+2)+3,y=-a(x+2)+3", "y=ax+2a+3,y=-ax-2a+3"],
          traps: [
            {
              match: ["y=3+(1/a)(x+2),y=3-(1/a)(x+2)"],
              msg: "Slope Inversion Trap: Since $(y - 3)^2 / a^2 = (x + 2)^2$, we get $y - 3 = \\pm a(x + 2)$, so the gradient is $\\pm a$, not $\\pm \\frac{1}{a}$."
            }
          ]
        }
      ],
      solutionHtml: `Setting $\\frac{(y - 3)^2}{a^2} - (x + 2)^2 = 0 \\Rightarrow y - 3 = \\pm a(x + 2)$, giving asymptotes $y = 3 + a(x + 2)$ and $y = 3 - a(x + 2)$.`
    },
    {
      id: "JPJC-2025-P1-Q5a",
      skillId: "1.2.2",
      source: "JPJC Prelim 2025 P1 Q5",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curves $C_1$ and $C_2$ have equations $$\\frac{x^2}{9} - \\frac{y^2}{4} = 1 \\qquad \\text{and} \\qquad x^2 + y^2 = k^2,$$ where $k$ is a positive constant.<br>(a) State the equations of the asymptotes of $C_1$.<br>(b) State the range of values of $k$ for $C_1$ and $C_2$ to intersect.`,
      parts: [
        {
          id: "p1",
          label: "(a) Asymptotes of $C_1$:",
          type: "text",
          placeholder: "e.g. y=(2/3)x, y=-(2/3)x",
          hint: "Format: y=2x/3, y=-2x/3",
          symbols: ["=", "-"],
          accepted: ["y=2x/3,y=-2x/3", "y=(2/3)x,y=-(2/3)x", "y=±(2/3)x", "y=±2x/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of values of $k$:",
          type: "text",
          placeholder: "Enter inequality for k",
          hint: "Vertices of C₁ are at (±3, 0)",
          symbols: ["≥", ">=", "[", ")"],
          accepted: ["k>=3", "k≥3", "[3,∞)", "[3,inf)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{x^2}{9} - \\frac{y^2}{4} = 0 \\Rightarrow y = \\pm \\frac{2}{3}x$.<br><strong>(b)</strong> $C_1$ has vertices at $(\\pm 3, 0)$ (closest points to origin). Circle $C_2$ has radius $k$ centred at $(0, 0)$, so they intersect iff $k \\ge 3$.`
    },
    {
      id: "HCI-2025-Promo-Q4",
      skillId: "1.2.2",
      source: "HCI Promo 2025 Q4",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C_1$ has equation $$(ky)^2 - 8ky - x^2 + 2x = -11,$$ where $k > 0$.<br>(a) Express $C_1$ in the standard form $\\alpha\\left(y - \\frac{4}{k}\\right)^2 - \\beta(x - 1)^2 = 1$ and state $\\alpha$ (in terms of $k$) and $\\beta$.<br>(b) Given that one asymptote of $C_1$ is $y = \\frac{1}{2}x + \\frac{3}{2}$, find the value of $k$ and the equation of the other asymptote.`,
      parts: [
        {
          id: "p1",
          label: "(a) Values of $\\alpha$ and $\\beta$ (format: α,β):",
          type: "text",
          placeholder: "e.g. k^2/4, 1/4",
          hint: "Complete the square in ky and x, then divide by 4",
          symbols: ["^2"],
          accepted: ["k^2/4,1/4", "(k^2)/4,1/4", "0.25k^2,0.25"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Value of $k =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Asymptote gradient is ±(1/k)",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Equation of the other asymptote:",
          type: "text",
          placeholder: "Enter equation y = ...",
          hint: "Passes through centre (1, 2) with gradient -1/2",
          symbols: ["=", "-"],
          accepted: ["y=-1/2x+5/2", "y=-x/2+5/2", "y=-(1/2)x+5/2", "y=-0.5x+2.5"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(ky - 4)^2 - 16 - (x - 1)^2 + 1 = -11 \\Rightarrow k^2\\left(y - \\frac{4}{k}\\right)^2 - (x - 1)^2 = 4 \\Rightarrow \\frac{k^2}{4}\\left(y - \\frac{4}{k}\\right)^2 - \\frac{1}{4}(x - 1)^2 = 1$, so $\\alpha = \\frac{k^2}{4}$ and $\\beta = \\frac{1}{4}$.<br><strong>(b)</strong> Asymptote slope is $\\frac{1}{k} = \\frac{1}{2} \\Rightarrow k = 2$, giving centre $(1, 2)$. The other asymptote is $y - 2 = -\\frac{1}{2}(x - 1) \\Rightarrow y = -\\frac{1}{2}x + \\frac{5}{2}$.`
    },
    {
      id: "DHS-2024-Promo-Q4b",
      skillId: "1.2.2",
      source: "DHS Promo 2024 Q4",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $C$ has parametric equations $$x = -\\frac{2}{t - 1}, \\qquad y = \\frac{4}{t + 1}$$ for $t < 1,\\; t \\neq -1$.<br>Find the Cartesian equation of $C$ in the form $y = a + \\frac{b}{x - c}$ and state the exact domain restriction on $x$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Cartesian equation $y =$",
          type: "text",
          placeholder: "e.g. 2 + 2/(x - 1)",
          hint: "Express t in terms of x from x = -2/(t - 1) and substitute into y",
          symbols: ["(", ")"],
          accepted: ["2+2/(x-1)", "2x/(x-1)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Domain restriction on $x$:",
          type: "text",
          placeholder: "e.g. x > 0, x != 1",
          hint: "Map t < 1, t ≠ -1 through x = -2/(t - 1)",
          symbols: [">", "≠", "!="],
          accepted: ["x>0,x!=1", "x>0,x≠1", "(0,1)∪(1,∞)", "(0,1)∪(1,inf)"],
          traps: [
            {
              match: ["x>0"],
              msg: "Hole Restriction Trap: Since $t \\neq -1$ in the parameter domain, $x = -\\frac{2}{-1 - 1} = 1$ is also excluded! Thus $x > 0,\\; x \\neq 1$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $t - 1 = -\\frac{2}{x} \\Rightarrow t = 1 - \\frac{2}{x} = \\frac{x - 2}{x}$. Substituting into $y$: $y = \\frac{4}{\\frac{x - 2}{x} + 1} = \\frac{4x}{2x - 2} = \\frac{2x}{x - 1} = 2 + \\frac{2}{x - 1}$.<br><strong>(b)</strong> For $t < 1$, $t - 1 < 0 \\Rightarrow x = -\\frac{2}{t - 1} > 0$, and $t \\neq -1 \\Rightarrow x \\neq 1$.`
    },
    {
      id: "VJC-2025-Promo-Q2",
      skillId: "1.2.2",
      source: "VJC Promo 2025 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The hyperbola $C_1$ has equation $$\\frac{(x - 1)^2}{16} - \\frac{(y + 3)^2}{4} = 1.$$<br>(a) State the coordinates of the vertices of $C_1$.<br>(b) The circle $C_2$ has equation $x^2 - 4x + y^2 + 6y + 13 = a^2$ ($a > 0$). Find the range of values of $a$ for which $C_1$ and $C_2$ intersect at <strong>exactly two</strong> points.`,
      parts: [
        {
          id: "p1",
          label: "(a) Vertices of $C_1$ (comma-separated):",
          type: "text",
          placeholder: "e.g. (-3,-3), (5,-3)",
          hint: "Centre is (1, -3) and horizontal semi-axis is 4",
          symbols: ["(", ")", "-"],
          accepted: ["(-3,-3),(5,-3)", "(5,-3),(-3,-3)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of values of $a$:",
          type: "text",
          placeholder: "Enter inequality for a",
          hint: "Circle C₂ is (x - 2)² + (y + 3)² = a²; compare distance from (2, -3) to both vertices (-3, -3) and (5, -3)",
          symbols: ["<", "(", ")"],
          accepted: ["3<a<5", "(3,5)"],
          traps: [
            {
              match: ["3<=a<=5", "3≤a≤5", "[3,5]"],
              msg: "Endpoint Count Trap: At $a = 3$, the circle touches the right branch at $(5, -3)$ (1 intersection). At $a = 5$, it touches the left branch at $(-3, -3)$ and cuts the right branch twice (3 intersections). Strictly between $3$ and $5$ gives 2 intersections."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> Centre $(1, -3)$ and $a_{\\text{hyp}} = 4 \\Rightarrow$ vertices $(1 \\pm 4, -3) = (-3, -3)$ and $(5, -3)$.<br><strong>(b)</strong> $C_2$ is $(x - 2)^2 + (y + 3)^2 = a^2$, a circle centred at $(2, -3)$ with radius $a$. Distances from $(2, -3)$ to $(5, -3)$ and $(-3, -3)$ are $3$ and $5$ respectively. Thus $C_1$ and $C_2$ cut twice iff $3 < a < 5$.`
    },
    {
      id: "YIJC-2025-Promo-Q9",
      skillId: "1.2.2",
      source: "YIJC Promo 2025 Q9",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C$ has parametric equations $$x = at(t + 2), \\qquad y = a(t^2 + 1)$$ for $t \\ge -2$, where $a > 0$.<br>(a) State the coordinates of the point where $C$ cuts the $y$-axis (for $t \\ge -2$).<br>(b) When $a = 1$, find the equation of the normal to $C$ at $t = 1$, and the equation of the tangent to $C$ parallel to the $y$-axis.`,
      parts: [
        {
          id: "p1",
          label: "(a) $y$-intercept coordinates:",
          type: "text",
          placeholder: "e.g. (0, a)",
          hint: "Solve x = at(t + 2) = 0 for t ≥ -2",
          symbols: ["(", ")"],
          accepted: ["(0,a),(0,5a)", "(0,5a),(0,a)"],
          traps: [
            {
              match: ["(0,a)"],
              msg: "Parameter Domain Check: $x = at(t + 2) = 0$ gives TWO parameter values in $t \\ge -2$: $t = 0 \\Rightarrow (0, a)$ AND $t = -2 \\Rightarrow (0, 5a)$!"
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Equation of normal at $t = 1$ (when $a = 1$):",
          type: "text",
          placeholder: "Enter equation y = ...",
          hint: "At t = 1, point is (3, 2) and dy/dx = 2t/(2t + 2) = 1/2",
          symbols: ["=", "-"],
          accepted: ["y=-2x+8", "y=8-2x"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Tangent parallel to $y$-axis (when $a = 1$):",
          type: "text",
          placeholder: "Enter equation x = ...",
          hint: "Set dx/dt = 2t + 2 = 0",
          symbols: ["=", "-"],
          accepted: ["x=-1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $x = 0 \\Rightarrow t = 0$ or $t = -2$, both in $[-2, \\infty)$, giving $(0, a)$ and $(0, 5a)$.<br><strong>(b)</strong> At $t = 1$ ($a = 1$): $(x, y) = (3, 2)$, $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{2t}{2t + 2} = \\frac{1}{2} \\Rightarrow$ normal slope $-2$, so $y - 2 = -2(x - 3) \\Rightarrow y = -2x + 8$.<br><strong>(c)</strong> Vertical tangent: $\\frac{\\mathrm{d}x}{\\mathrm{d}t} = 2t + 2 = 0 \\Rightarrow t = -1 \\Rightarrow x = (-1)(1) = -1$.`
    },
    {
      id: "NJC-2024-P1-Q9b",
      skillId: "1.2.2",
      source: "NJC Prelim 2024 P1 Q9",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curves $C_1$ and $C_2$ have equations $$x^2 + 4y^2 - 6x - 7 = 0 \\qquad \\text{and} \\qquad y = \\frac{2x - 3}{x - 1}.$$<br>(a) Express $C_1$ in the form $\\frac{(x - p)^2}{a^2} + \\frac{(y - q)^2}{b^2} = 1$ ($a, b > 0$) and state $(p, q, a, b)$.<br>(b) Find the exact coordinates of the points of intersection of $C_1$ and $C_2$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Values of $p, q, a, b$ (format: p,q,a,b):",
          type: "text",
          placeholder: "e.g. 3,0,4,2",
          hint: "Complete the square: (x - 3)² + 4y² = 16",
          symbols: [],
          accepted: ["3,0,4,2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Points of intersection (comma-separated):",
          type: "text",
          placeholder: "e.g. (-1,5/2), (3,3/2)",
          hint: "Notice both C₁ and C₂ are symmetric about (3, 0) and (1, 2)? Substitute y = (2x - 3)/(x - 1) into C₁",
          symbols: ["(", ")", "-"],
          accepted: ["(-1,5/2),(3,3/2)", "(3,3/2),(-1,5/2)", "(-1,2.5),(3,1.5)", "(3,1.5),(-1,2.5)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(x - 3)^2 + 4y^2 = 16 \\Rightarrow \\frac{(x - 3)^2}{4^2} + \\frac{y^2}{2^2} = 1$, so $(p, q, a, b) = (3, 0, 4, 2)$.<br><strong>(b)</strong> Substituting $y = \\frac{2x - 3}{x - 1}$ into $(x - 3)^2 + 4y^2 = 16$ gives $(x - 3)^2(x - 1)^2 + 4(2x - 3)^2 = 16(x - 1)^2$, which factorises to $(x - 3)(x + 1)(x^2 - 6x + 1) = 0$. Checking roots: $x = -1 \\Rightarrow (-1, \\frac{5}{2})$ and $x = 3 \\Rightarrow (3, \\frac{3}{2})$ (roots of $x^2 - 6x + 1 = 0$ give $x = 3 \\pm 2\\sqrt{2}$ where $(x - 3)^2 = 8$, which would require $4y^2 = 8$, inconsistent with $y = 2 - \\frac{1}{x-1}$).`
    },
    {
      id: "YIJC-2025-P1-Q4",
      skillId: "1.2.2",
      source: "YIJC Prelim 2025 P1 Q4",
      tier: 3,
      ao: "AO2",
      promptHtml: `A curve has parametric equations $$x = \\frac{4t^3}{3} - t, \\qquad y = t - 3t^2.$$<br>(a) For the part of the curve where $x > 0$, find the equation of the tangent parallel to the $y$-axis.<br>(b) Find the exact coordinates of the point where this tangent meets the curve again.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of vertical tangent (for $x > 0$):",
          type: "text",
          placeholder: "Enter equation x = ...",
          hint: "Solve dx/dt = 4t² - 1 = 0 and check which t gives x > 0",
          symbols: ["="],
          accepted: ["x=1/3"],
          traps: [
            {
              match: ["x=-1/3"],
              msg: "Domain Filter Trap: $\\frac{\\mathrm{d}x}{\\mathrm{d}t} = 4t^2 - 1 = 0 \\Rightarrow t = \\pm \\frac{1}{2}$. At $t = \\frac{1}{2}$, $x = -\\frac{1}{3} < 0$ (reject). At $t = -\\frac{1}{2}$, $x = +\\frac{1}{3} > 0$!"
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Coordinates where tangent meets curve again:",
          type: "text",
          placeholder: "e.g. (1/3, -2)",
          hint: "Factorise 4t³/3 - t = 1/3 using (2t + 1)² as a repeated factor",
          symbols: ["(", ")", "-"],
          accepted: ["(1/3,-2)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{\\mathrm{d}x}{\\mathrm{d}t} = 4t^2 - 1 = 0 \\Rightarrow t = \\pm \\frac{1}{2}$. For $x > 0$, take $t = -\\frac{1}{2}$, giving $x = \\frac{4(-1/8)}{3} - (-\\frac{1}{2}) = \\frac{1}{3}$.<br><strong>(b)</strong> Setting $\\frac{4t^3}{3} - t = \\frac{1}{3} \\Rightarrow 4t^3 - 3t - 1 = 0 \\Rightarrow (2t + 1)^2(t - 1) = 0$. The other root is $t = 1$, giving $y = 1 - 3(1)^2 = -2$, so $( \\frac{1}{3}, -2 )$.`
    },
    {
      id: "NJC-2025-Promo-Q8",
      skillId: "1.2.2",
      source: "NJC Promo 2025 Q8",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The curve $C_1$ has equation $$y = \\frac{x}{\\sqrt{3}} + \\frac{\\sqrt{3}}{x}.$$<br>(a) State the equations of the asymptotes of $C_1$ and the equation of its line of symmetry $l$ passing through the origin.<br>(b) When $C_1$ is rotated clockwise about the origin by an acute angle $\\theta$, the resulting curve $C_2$ is a hyperbola symmetrical about both coordinate axes. State $\\theta$ (in radians) and the Cartesian equation of $C_2$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Asymptotes and line of symmetry $l$ (format: asymptote1, asymptote2, l):",
          type: "text",
          placeholder: "e.g. x=0, y=x/√3, y=√3x",
          hint: "Line of symmetry bisects the angle between x = 0 and y = x/√3",
          symbols: ["=", "√"],
          accepted: ["x=0,y=x/√3,y=√3x", "x=0,y=x/sqrt(3),y=sqrt(3)x", "x=0,y=(1/√3)x,y=√3x"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Angle $\\theta$ and Cartesian equation of $C_2$ (format: θ, equation):",
          type: "text",
          placeholder: "e.g. π/3, x^2/6 - y^2/2 = 1",
          hint: "Rotate line of symmetry y = √3 x (angle π/3 with x-axis) clockwise onto the x-axis; shortest distance to origin is √6",
          symbols: ["π", "^2", "=", "-"],
          accepted: ["π/3,x^2/6-y^2/2=1", "pi/3,x^2/6-y^2/2=1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Asymptotes are $x = 0$ and $y = \\frac{x}{\\sqrt{3}}$. Since $y = \\frac{x}{\\sqrt{3}}$ makes angle $\\frac{\\pi}{6}$ with the $x$-axis and $x = 0$ makes $\\frac{\\pi}{2}$, the angle bisector $l$ makes angle $\\frac{\\pi}{3}$, so $y = \\sqrt{3}x$.<br><strong>(b)</strong> Rotating clockwise by $\\theta = \\frac{\\pi}{3}$ aligns $l$ with the $x$-axis. The vertices on $l$ are at distance $\\sqrt{6}$ from $O$ ($a = \\sqrt{6}$), and the asymptote angle with the transverse axis is $\\frac{\\pi}{6} \\Rightarrow \\frac{b}{a} = \\tan\\frac{\\pi}{6} = \\frac{1}{\\sqrt{3}} \\Rightarrow b = \\sqrt{2}$. Hence $\\frac{x^2}{6} - \\frac{y^2}{2} = 1$.`
    },
    {
      id: "EJC-2023-P1-Q7",
      skillId: "1.2.2",
      source: "EJC Prelim 2023 P1 Q7",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The curve $C_1$ has parametric equations $$x = 3t^3 + 2t^2, \\qquad y = -t^3 + 2t^2 + 1$$ for $-1 \\le t \\le 1$.<br>Another curve $C_2$ is the circle $x^2 + (y - 1)^2 = k$ ($k > 0$).<br>State the exact coordinates of the endpoints of $C_1$, and list all possible numbers of intersection points between $C_1$ and $C_2$ as $k$ varies.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact endpoints of $C_1$ at $t = -1$ and $t = 1$:",
          type: "text",
          placeholder: "e.g. (-1,4), (5,2)",
          hint: "Substitute t = -1 and t = 1",
          symbols: ["(", ")", "-"],
          accepted: ["(-1,4),(5,2)", "(5,2),(-1,4)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) All possible numbers of intersections (comma-separated):",
          type: "text",
          placeholder: "e.g. 0, 1, 2",
          hint: "Express squared distance r²(t) = x² + (y - 1)² = 10t⁴ + 8t⁵ + 10t⁶ from circle centre (0, 1)",
          symbols: [],
          accepted: ["0,1,2", "0, 1, 2"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> At $t = -1$: $(-1, 4)$; at $t = 1$: $(5, 2)$.<br><strong>(b)</strong> Squared distance from circle centre $(0, 1)$ is $r^2(t) = (3t^3 + 2t^2)^2 + (-t^3 + 2t^2)^2 = 10t^6 + 8t^5 + 8t^4$. Since $\\frac{\\mathrm{d}(r^2)}{\\mathrm{d}t} = 4t^3(15t^2 + 10t + 8) = 0$ only at $t = 0$ (as $15t^2 + 10t + 8 > 0$), $r^2(t)$ strictly decreases on $[-1, 0]$ from $10$ to $0$ and strictly increases on $[0, 1]$ from $0$ to $26$. Thus a circle of radius $\\sqrt{k}$ cuts $C_1$ at $0$, $1$, or $2$ points.`
    },

    // =========================================================================
    // SKILL 1.2.3: SEQUENCE OF TRANSFORMATIONS & FEATURE MAPPING (11 QUESTIONS)
    // =========================================================================
    {
      id: "ACJC-2025-Promo-Q6b",
      skillId: "1.2.3",
      source: "ACJC Promo 2025 Q6",
      tier: 1,
      ao: "AO1",
      promptHtml: `The graph of $y = x^2$ is transformed onto the graph of $y = 4x^2 - 4x + 1 = (2x - 1)^2$ by two transformations in the order:<br>1. Translation of $a$ units in the positive $x$-direction,<br>2. Scaling parallel to the $x$-axis by scale factor $b$.<br>State the exact values of $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $a =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Translate first: x → x - a, then scale: x → x/b",
          symbols: [],
          accepted: ["1"],
          traps: [
            {
              match: ["1/2", "0.5"],
              msg: "Order of Operations Trap: Because translation happens BEFORE scaling, $x \\mapsto x - a$ followed by $x \\mapsto \\frac{x}{b}$ gives $\\frac{x}{b} - a = 2x - 1$, so $b = \\frac{1}{2}$ and $a = 1$ (not $\\frac{1}{2}$!)."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Scale factor $b =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Format: 1/k",
          symbols: [],
          accepted: ["1/2", "0.5"],
          traps: []
        }
      ],
      solutionHtml: `Step 1 ($x \\mapsto x - 1$): $y = (x - 1)^2$.<br>Step 2 ($x \\mapsto 2x$, scale factor $\\frac{1}{2}$ parallel to $x$-axis): $y = (2x - 1)^2$. Thus $a = 1$ and $b = \\frac{1}{2}$.`
    },
    {
      id: "JPJC-2025-P1-Q10b",
      skillId: "1.2.3",
      source: "JPJC Prelim 2025 P1 Q10",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $y = f(x)$ passes through $P(a, b)$ ($b \\neq 0$), where the tangent has gradient $5$.<br>Find the coordinates of the corresponding point $R$ and the gradient of the curve at $R$ for:<br>(a) $g(x) = 2f(x - 1)$<br>(b) $g(x) = \\frac{1}{f(x)}$`,
      parts: [
        {
          id: "p1",
          label: "(a) Point $R$ and gradient for $g(x) = 2f(x - 1)$ (format: (x,y), grad):",
          type: "text",
          placeholder: "e.g. (a+1,2b), 10",
          hint: "Horizontal shift +1, vertical stretch ×2",
          symbols: ["(", ")"],
          accepted: ["(a+1,2b),10"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Point $R$ and gradient for $g(x) = \\frac{1}{f(x)}$ (format: (x,y), grad):",
          type: "text",
          placeholder: "e.g. (a,1/b), -5/b^2",
          hint: "Differentiate 1/f(x) using chain rule: -f'(x)/[f(x)]²",
          symbols: ["(", ")", "^2", "-"],
          accepted: ["(a,1/b),-5/b^2", "(a,1/b),-5/(b^2)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $x - 1 = a \\Rightarrow x = a + 1$, $y = 2b$; $g'(a + 1) = 2f'(a) = 10$.<br><strong>(b)</strong> Point is $\\left(a, \\frac{1}{b}\\right)$; $g'(a) = -\\frac{f'(a)}{[f(a)]^2} = -\\frac{5}{b^2}$.`
    },
    {
      id: "MI-2025-P2-Q1a",
      skillId: "1.2.3",
      source: "MI Prelim 2025 P2 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $y = f(x)$ passes through $P(p, 0)$, $Q(q, 0)$, and $R(0, r)$.<br>When $y = f(x)$ is transformed onto $y = f(2x - 1)$, state the coordinates of the corresponding points $P'$, $Q'$, and $R'$.`,
      parts: [
        {
          id: "p1",
          label: "Coordinates of $P', Q', R'$ (comma-separated):",
          type: "text",
          placeholder: "e.g. ((p+1)/2,0), ((q+1)/2,0), (1/2,r)",
          hint: "Set 2x' - 1 = x_old for each point",
          symbols: ["(", ")"],
          accepted: ["((p+1)/2,0),((q+1)/2,0),(1/2,r)", "(0.5p+0.5,0),(0.5q+0.5,0),(0.5,r)", "(p/2+1/2,0),(q/2+1/2,0),(1/2,r)"],
          traps: []
        }
      ],
      solutionHtml: `Solving $2x' - 1 = x_{\\text{old}}$ gives $x' = \\frac{x_{\\text{old}} + 1}{2}$ while $y$ remains unchanged: $P'\\left(\\frac{p+1}{2}, 0\\right)$, $Q'\\left(\\frac{q+1}{2}, 0\\right)$, and $R'\\left(\\frac{1}{2}, r\\right)$.`
    },
    {
      id: "SAJC-2025-P1-Q6",
      skillId: "1.2.3",
      source: "SAJC Prelim 2025 P1 Q6",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The graph of $y = f(x)$ cuts the $x$-axis at $(6, 0)$ with $f'(6) = 4$, and has stationary points at $(0, 0)$ and $(3, -5)$.<br>The transformed graph $y = g(x) = af(bx + c) + d$ cuts the $x$-axis at $(2, 0)$ and has stationary points at $(0, 0)$ and $(1, 5)$.<br>State the values of $a, b, c, d$ and find the exact value of $g'(2)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Values of $a, b, c, d$ (format: a,b,c,d):",
          type: "text",
          placeholder: "e.g. -1,3,0,0",
          hint: "Compare (3, -5) → (1, 5) and (6, 0) → (2, 0)",
          symbols: ["-"],
          accepted: ["-1,3,0,0"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact value of $g'(2) =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "g'(x) = -3f'(3x)",
          symbols: ["-"],
          accepted: ["-12"],
          traps: [
            {
              match: ["12", "-4/3"],
              msg: "Chain Rule Trap: Since $g(x) = -f(3x)$, differentiating gives $g'(x) = -3f'(3x)$, so $g'(2) = -3f'(6) = -3(4) = -12$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $x$-coordinates are scaled by $\\frac{1}{3}$ ($b = 3, c = 0$) and $y$-coordinates are reflected in the $x$-axis ($a = -1, d = 0$), so $g(x) = -f(3x)$.<br><strong>(b)</strong> $g'(2) = -3f'(6) = -12$.`
    },
    {
      id: "VJC-2025-P1-Q8a",
      skillId: "1.2.3",
      source: "VJC Prelim 2025 P1 Q8",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C$ with equation $y = f(x)$ undergoes in succession:<br>A: A reflection in the $x$-axis,<br>B: A stretch parallel to the $x$-axis with scale factor $\\frac{1}{2}$ ($y$-axis invariant).<br>The resulting curve has equation $y = ax^2 + \\frac{b}{x}$. Given that $\\left(-1, \\frac{1}{3}\\right)$ is a turning point of $y = \\frac{1}{f(x)}$, find the values of $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "Values of $a$ and $b$ (format: a,b):",
          type: "text",
          placeholder: "e.g. -4,1",
          hint: "(-1, 1/3) on 1/f(x) means (-1, 3) is a turning point on y = f(x)",
          symbols: ["-"],
          accepted: ["-4,1"],
          traps: []
        }
      ],
      solutionHtml: `Work backwards from $y = ax^2 + \\frac{b}{x}$: reversing B ($x \\mapsto \\frac{x}{2}$) gives $y = \\frac{a}{4}x^2 + \\frac{2b}{x}$; reversing A ($y \\mapsto -y$) gives $f(x) = -\\frac{a}{4}x^2 - \\frac{2b}{x}$. Since $(-1, \\frac{1}{3})$ is a turning point of $y = \\frac{1}{f(x)}$, $(-1, 3)$ is a turning point of $y = f(x)$: $f(-1) = -\\frac{a}{4} + 2b = 3$ and $f'(-1) = \\frac{a}{2} + 2b = 0 \\Rightarrow a = -4,\\; b = 1$.`
    },
    {
      id: "EJC-2024-P1-Q3",
      skillId: "1.2.3",
      source: "EJC Prelim 2024 P1 Q3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $y = p - \\frac{1}{x + q}$ is transformed by:<br>1. Reflection in the $x$-axis,<br>2. Translation of $3$ units in the negative $y$-direction,<br>3. Stretch of scale factor $4$ parallel to the $x$-axis.<br>The point $\\left(-\\frac{3}{4}, -3\\right)$ on the original curve maps to $P'$, and the resulting curve has asymptotes $x = -1$ and $y = 2$.<br>Find the coordinates of $P'$ and the values of $p$ and $q$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Resulting coordinates $P' =$",
          type: "text",
          placeholder: "e.g. (-3,0)",
          hint: "Apply the three geometric steps directly to (-3/4, -3)",
          symbols: ["(", ")", "-"],
          accepted: ["(-3,0)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Values of $p$ and $q$ (format: p,q):",
          type: "text",
          placeholder: "e.g. -5,1/4",
          hint: "Original asymptotes x = -q and y = p map to x = -1 and y = 2",
          symbols: ["-"],
          accepted: ["-5,1/4", "-5,0.25"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\left(-\\frac{3}{4}, -3\\right) \\xrightarrow{\\text{reflect } x} \\left(-\\frac{3}{4}, 3\\right) \\xrightarrow{-3y} \\left(-\\frac{3}{4}, 0\\right) \\xrightarrow{\\times 4x} (-3, 0)$.<br><strong>(b)</strong> Original asymptotes $x = -q$ and $y = p$ transform to $x = -4q = -1 \\Rightarrow q = \\frac{1}{4}$ and $y = -p - 3 = 2 \\Rightarrow p = -5$.`
    },
    {
      id: "VJC-2024-P1-Q8b",
      skillId: "1.2.3",
      source: "VJC Prelim 2024 P1 Q8",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $C_1$ undergoes in succession:<br>1. Translation of $2$ units in the negative $x$-direction,<br>2. Stretch parallel to the $x$-axis, scale factor $2$ ($y$-axis invariant),<br>3. Translation of $1$ unit in the positive $y$-direction.<br>The resulting curve $C_2$ has equation $y = \\frac{x^2 + 9x + 22}{x + 4}$ ($x \\neq -4$).<br>Find the simplified equation of $C_1$ in the form $y = ax + \\frac{b}{x}$.`,
      parts: [
        {
          id: "p1",
          label: "Equation of $C_1$:",
          type: "text",
          placeholder: "e.g. y = 2x + 1/x",
          hint: "First simplify C₂ by polynomial division: y = x + 5 + 2/(x + 4), then reverse steps 3, 2, 1",
          symbols: ["="],
          accepted: ["y=2x+1/x", "y=(2x^2+1)/x"],
          traps: []
        }
      ],
      solutionHtml: `Rewriting $C_2$: $y = x + 5 + \\frac{2}{x + 4}$. Reversing in reverse order:<br>3. Translate $1$ unit in $-y$: $y = x + 4 + \\frac{2}{x + 4}$.<br>2. Stretch parallel to $x$, factor $\\frac{1}{2}$ ($x \\mapsto 2x$): $y = 2x + 4 + \\frac{2}{2x + 4} = 2x + 4 + \\frac{1}{x + 2}$.<br>1. Translate $2$ units in $+x$ ($x \\mapsto x - 2$): $y = 2(x - 2) + 4 + \\frac{1}{x} = 2x + \\frac{1}{x}$.`
    },
    {
      id: "HCI-2024-Promo-Q7ab",
      skillId: "1.2.3",
      source: "HCI Promo 2024 Q7",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The graph of $y = f(x)$ has turning points $(0, 0)$ and $(2, 4)$ and asymptotes $x = 1$ and $y = x + \\lambda$.<br>After transforming onto $y = f(\\alpha x + \\beta)$ ($\\alpha, \\beta > 0$), the turning points become $(-2, 0)$ and $(2, 4)$, and the vertical asymptote becomes $x = 0$.<br>Find the exact values of $\\alpha$ and $\\beta$.`,
      parts: [
        {
          id: "p1",
          label: "Values of $\\alpha$ and $\\beta$ (format: α,β):",
          type: "text",
          placeholder: "e.g. 1/2, 1",
          hint: "Substitute x_new = -2 → α(-2) + β = 0 and x_new = 2 → α(2) + β = 2",
          symbols: [],
          accepted: ["1/2,1", "0.5,1"],
          traps: []
        }
      ],
      solutionHtml: `Solving $\\alpha(-2) + \\beta = 0$ and $\\alpha(2) + \\beta = 2$ simultaneously gives $2\\beta = 2 \\Rightarrow \\beta = 1$ and $\\alpha = \\frac{1}{2}$ (which also maps $x = 0$ to $\\frac{1}{2}(0) + 1 = 1$, matching the vertical asymptote).`
    },
    {
      id: "HCI-2023-P1-Q5",
      skillId: "1.2.3",
      source: "HCI Prelim 2023 P1 Q5",
      tier: 3,
      ao: "AO2",
      promptHtml: `A curve $G$ has equation $y = f(3x - 2) + a$, where $a > 0$.<br>A point on $G$ with coordinates $(b, 0)$ is mapped onto the point $(c, d)$ on the curve $y = \\frac{1}{f(x)}$.<br>Find $c$ and $d$ in terms of $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $c =$",
          type: "text",
          placeholder: "Enter expression in terms of b",
          hint: "Since (b, 0) lies on G, f(3b - 2) + a = 0",
          symbols: ["-"],
          accepted: ["3b-2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Value of $d =$",
          type: "text",
          placeholder: "Enter expression in terms of a",
          hint: "Find f(3b - 2) first, then take its reciprocal",
          symbols: ["-"],
          accepted: ["-1/a"],
          traps: [
            {
              match: ["1/a"],
              msg: "Sign Trap: Since $(b, 0)$ lies on $G$, $f(3b - 2) + a = 0 \\Rightarrow f(3b - 2) = -a$, so $d = \\frac{1}{f(3b - 2)} = -\\frac{1}{a}$."
            }
          ]
        }
      ],
      solutionHtml: `Since $(b, 0)$ lies on $y = f(3x - 2) + a$, we have $f(3b - 2) + a = 0 \\Rightarrow f(3b - 2) = -a$. Thus $(3b - 2, -a)$ lies on $y = f(x)$, which maps to $\\left(3b - 2, -\\frac{1}{a}\\right)$ on $y = \\frac{1}{f(x)}$.`
    },
    {
      id: "NJC-2025-Promo-Q7b",
      skillId: "1.2.3",
      source: "NJC Promo 2025 Q7",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The point $B(8, 0)$ on the curve $y = f(x)$ corresponds to the point $B'$ on the curve $$y = f(a(a + x)) + 2a,$$ where $a \\neq 0$.<br>Find the Cartesian equation of the locus traced out by $B'$ as $a$ varies, in the form $x = \\frac{P - y^2}{Qy}$.`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation of locus ($x =$):",
          type: "text",
          placeholder: "e.g. x = (32 - y^2)/(2y)",
          hint: "Set a(a + x) = 8 and y = 0 + 2a, then eliminate a",
          symbols: ["=", "^2", "(", ")", "-"],
          accepted: ["x=(32-y^2)/(2y)", "x=(32-y^2)/2y", "x=16/y-y/2"],
          traps: []
        }
      ],
      solutionHtml: `For $B(8, 0)$ to correspond to $B'(x, y)$, we require $a(a + x) = 8$ and $y = 2a \\Rightarrow a = \\frac{y}{2}$. Substituting $a = \\frac{y}{2}$ gives $\\frac{y}{2}\\left(\\frac{y}{2} + x\\right) = 8 \\Rightarrow x = \\frac{16}{y} - \\frac{y}{2} = \\frac{32 - y^2}{2y}$ ($y \\neq 0$).`
    },
    {
      id: "NJC-2024-Promo-Q4b",
      skillId: "1.2.3",
      source: "NJC Promo 2024 Q4",
      tier: 3,
      ao: "AO2",
      promptHtml: `A curve with equation $y = h(x)$ undergoes in succession:<br>Step 1: Translation of $2$ units in the positive $x$-direction,<br>Step 2: Scaling parallel to the $x$-axis by scale factor $3$,<br>Step 3: Reflection in the $y$-axis.<br>The resultant curve has equation $y = -\\frac{x^2}{6x + 45}$.<br>Find $h(x)$ in simplified rational form.`,
      parts: [
        {
          id: "p1",
          label: "$h(x) =$",
          type: "text",
          placeholder: "Enter rational expression in x",
          hint: "Reverse Steps 3, 2, 1 carefully",
          symbols: ["^2", "(", ")", "-"],
          accepted: ["(x+2)^2/(2x-1)", "(x^2+4x+4)/(2x-1)"],
          traps: []
        }
      ],
      solutionHtml: `Reverse Step 3 ($x \\mapsto -x$): $y = -\\frac{(-x)^2}{6(-x) + 45} = \\frac{x^2}{6x - 45}$.<br>Reverse Step 2 (scale factor $\\frac{1}{3}$, $x \\mapsto 3x$): $y = \\frac{(3x)^2}{6(3x) - 45} = \\frac{9x^2}{18x - 45} = \\frac{x^2}{2x - 5}$.<br>Reverse Step 1 (translate $2$ units in $-x$, $x \\mapsto x + 2$): $h(x) = \\frac{(x + 2)^2}{2(x + 2) - 5} = \\frac{(x + 2)^2}{2x - 1}$.`
    },

    // =========================================================================
    // SKILL 1.2.4: DERIVED GRAPHS — RECIPROCAL, MODULUS & DERIVATIVE (11 QUESTIONS)
    // =========================================================================
    {
      id: "MI-2025-Promo-Q2",
      skillId: "1.2.4",
      source: "MI Promo 2025 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `The graph of $y = f(x)$ has vertical asymptote $x = -2$, horizontal asymptote $y = 2$, axial intercepts $(-3, 0)$ and $(0, 3)$, and a local minimum turning point at $(3, 1)$.<br>For the reciprocal graph $y = \\frac{1}{f(x)}$, state:<br>(a) the equations of all asymptotes,<br>(b) the coordinates of the turning point and axial intercept.`,
      parts: [
        {
          id: "p1",
          label: "(a) Asymptotes of $y = \\frac{1}{f(x)}$ (comma-separated):",
          type: "text",
          placeholder: "e.g. x=-3, y=1/2",
          hint: "x-intercept of f becomes vertical asymptote; x = -2 becomes a hole (-2, 0)",
          symbols: ["=", "-"],
          accepted: ["x=-3,y=1/2", "x=-3,y=0.5", "y=1/2,x=-3", "y=0.5,x=-3"],
          traps: [
            {
              match: ["x=-3,x=-2,y=1/2", "x=-2,x=-3,y=1/2"],
              msg: "Hole vs Asymptote Trap: Since $x = -2$ was a vertical asymptote of $y = f(x)$ ($f(x) \\to \\pm\\infty$), $\\frac{1}{f(x)} \\to 0$ as $x \\to -2$, creating an open hole at $(-2, 0)$, NOT a vertical asymptote!"
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Turning point and $y$-intercept (format: TP, y-int):",
          type: "text",
          placeholder: "e.g. (3,1), (0,1/3)",
          hint: "A local minimum at (3, 1) becomes a local maximum at (3, 1/1)",
          symbols: ["(", ")"],
          accepted: ["(3,1),(0,1/3)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $x$-intercept $(-3, 0)$ becomes vertical asymptote $x = -3$; horizontal asymptote $y = 2$ becomes $y = \\frac{1}{2}$ (while $x = -2$ becomes an open hole at $(-2, 0)$).<br><strong>(b)</strong> Local minimum $(3, 1)$ becomes local maximum $(3, 1)$, and $(0, 3)$ becomes $\\left(0, \\frac{1}{3}\\right)$.`
    },
    {
      id: "JPJC-2023-P2-Q3c",
      skillId: "1.2.4",
      source: "JPJC Prelim 2023 P2 Q3",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $y = f(x)$ cuts the axes at $(a, 0)$ and $(0, b)$, and has asymptotes $x = c$ and $y = d$ ($a, b, c, d \\neq 0$).<br>State the equations of the asymptotes and the coordinates of the axial intercept of $y = \\frac{1}{f(x)}$.`,
      parts: [
        {
          id: "p1",
          label: "Asymptotes and axial intercept (format: vert, horiz, intercept):",
          type: "text",
          placeholder: "e.g. x=a, y=1/d, (0,1/b)",
          hint: "No x-intercept exists because 1/f(x) ≠ 0",
          symbols: ["=", "(", ")"],
          accepted: ["x=a,y=1/d,(0,1/b)"],
          traps: []
        }
      ],
      solutionHtml: `The $x$-intercept $(a, 0)$ maps to the vertical asymptote $x = a$, $y = d$ maps to $y = \\frac{1}{d}$, and the $y$-intercept $(0, b)$ maps to $\\left(0, \\frac{1}{b}\\right)$.`
    },
    {
      id: "RI-2024-P1-Q6a",
      skillId: "1.2.4",
      source: "RI Prelim 2024 P1 Q6",
      tier: 1,
      ao: "AO1",
      promptHtml: `The graph of $y = f(x)$ cuts the $x$-axis at $A(5, 0)$, has a local minimum turning point at $B(12, k)$ ($k < 0$), and has asymptotes $x = 0$ and $y = 0$.<br>For the derivative graph $y = f'(x)$, state the equations of all asymptotes and the coordinates of the $x$-intercept.`,
      parts: [
        {
          id: "p1",
          label: "Asymptotes and $x$-intercept of $y = f'(x)$ (format: vert, horiz, x-int):",
          type: "text",
          placeholder: "e.g. x=0, y=0, (12,0)",
          hint: "Turning point x = 12 of f(x) gives f'(12) = 0",
          symbols: ["=", "(", ")"],
          accepted: ["x=0,y=0,(12,0)"],
          traps: [
            {
              match: ["x=0,y=0,(5,0)"],
              msg: "Root vs Turning Point Trap: $x = 5$ is an $x$-intercept of $f(x)$, NOT a stationary point! The turning point at $x = 12$ gives $f'(12) = 0$, so $(12, 0)$ is the $x$-intercept of $y = f'(x)$."
            }
          ]
        }
      ],
      solutionHtml: `As $x \\to 0^+$ or $x \\to \\infty$, the gradient $f'(x) \\to -\\infty$ or $0$, preserving asymptotes $x = 0$ and $y = 0$. The turning point at $x = 12$ yields $f'(12) = 0$, so the $x$-intercept is $(12, 0)$.`
    },
    {
      id: "CJC-2025-P2-Q1",
      skillId: "1.2.4",
      source: "CJC Prelim 2025 P2 Q1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The graph of $y = f(|x|)$ has turning points at $(-3, 4)$ and $(3, 4)$, $x$-intercepts at $(-2, 0)$ and $(2, 0)$, and asymptotes $x = -1$, $x = 1$, and $y = 2$.<br>(a) For the original graph $y = f(x)$ (which has only one vertical asymptote), state its asymptotes, turning point, and $x$-intercept.<br>(b) For $y = -f(|x - 1|)$, state the coordinates of its two turning points.`,
      parts: [
        {
          id: "p1",
          label: "(a) Asymptotes, TP, and $x$-intercept of $y = f(x)$:",
          type: "text",
          placeholder: "e.g. x=1, y=2, (3,4), (2,0)",
          hint: "y = f(|x|) keeps the x ≥ 0 branch of y = f(x) and reflects it to x < 0",
          symbols: ["=", "(", ")"],
          accepted: ["x=1,y=2,(3,4),(2,0)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Turning points of $y = -f(|x - 1|)$ (comma-separated):",
          type: "text",
          placeholder: "e.g. (-2,-4), (4,-4)",
          hint: "Reflect y = f(|x|) in the x-axis, then translate 1 unit right",
          symbols: ["(", ")", "-"],
          accepted: ["(-2,-4),(4,-4)", "(4,-4),(-2,-4)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Keeping the $x \\ge 0$ half of $y = f(|x|)$ gives asymptotes $x = 1$ and $y = 2$, turning point $(3, 4)$, and $x$-intercept $(2, 0)$.<br><strong>(b)</strong> Reflecting $(\\pm 3, 4)$ in the $x$-axis gives $(\\pm 3, -4)$; translating $1$ unit in the $+x$ direction gives $(-2, -4)$ and $(4, -4)$.`
    },
    {
      id: "DHS-2025-P1-Q5",
      skillId: "1.2.4",
      source: "DHS Prelim 2025 P1 Q5",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `From the graphs of $y = f'(x)$ and $y = |f(x)|$:<br>• $y = f'(x)$ has vertical asymptote $x = 0$, horizontal asymptote $y = 1$, $x$-intercepts at $(-2, 0)$ and $(1.5, 0)$, is positive for $x < -2$ and $x > 1.5$, and negative for $-2 < x < 0$ and $0 < x < 1.5$.<br>• $y = |f(x)|$ has turning points at $(-2, 2)$ and $(1.5, 1)$, and $x$-intercept at $(2.5, 0)$.<br>State the coordinates and nature of the turning points of $y = f(x)$, and the range of values of $x$ where $f$ is decreasing.`,
      parts: [
        {
          id: "p1",
          label: "(a) Turning points with nature (format: max (x,y), min (x,y)):",
          type: "text",
          placeholder: "e.g. max (-2,-2), min (1.5,-1)",
          hint: "Check sign of f'(x) around x = -2 and x = 1.5 to find whether f(x) < 0",
          symbols: ["(", ")", "-"],
          accepted: ["max (-2,-2), min (1.5,-1)", "max(-2,-2),min(1.5,-1)"],
          traps: [
            {
              match: ["max (-2,2), min (1.5,1)", "max(-2,2),min(1.5,1)"],
              msg: "Modulus Reflection Trap: Since $f'(x) > 0$ for $x < -2$ and $f'(x) < 0$ for $-2 < x < 0$, $x = -2$ is a LOCAL MAXIMUM on $y = f(x)$ (which became a local minimum on $y = |f(x)|$ after reflection!). Hence $f(-2) = -2$ and $f(1.5) = -1$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Range of $x$ where $f$ is decreasing:",
          type: "text",
          placeholder: "e.g. -2<=x<0 or 0<x<=1.5",
          hint: "Exclude the vertical asymptote x = 0",
          symbols: ["≤", "<=", "<"],
          accepted: ["-2<=x<0 or 0<x<=1.5", "-2≤x<0 or 0<x≤1.5", "[-2,0)∪(0,1.5]"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> At $x = -2$, $f'$ changes $+ \\to -$, so $x = -2$ is a maximum; since $|f(-2)| = 2$ and $f$ increases to $0$ as $x \\to 0^-$? Actually as $x \\to \\infty$, $f'(x) \\to 1$ and $f(2.5) = 0$, so for $x < 2.5$ ($x > 0$), $f(x) < 0$, giving min at $(1.5, -1)$ and max at $(-2, -2)$.<br><strong>(b)</strong> $f'(x) \\le 0$ for $-2 \\le x < 0$ or $0 < x \\le 1.5$.`
    },
    {
      id: "NJC-2025-Promo-Q7a",
      skillId: "1.2.4",
      source: "NJC Promo 2025 Q7",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $y = f(x)$ crosses the $y$-axis at $A(0, 5)$ and has a stationary point of inflection at $B(8, 0)$. Its asymptotes are $x = 4$ and $y = 4$.<br>For $g: x \\mapsto f(x)$ ($x \\ge 0,\\; x \\neq 4, 8$), state the range of values of $k$ such that the equation $$f(|x|) = \\frac{1}{g(x)} + k$$ has <strong>exactly two</strong> real solutions.`,
      parts: [
        {
          id: "p1",
          label: "Range of values of $k$:",
          type: "text",
          placeholder: "Enter inequality for k",
          hint: "Note f(|x|) = f(x) for x ≥ 0; find turning point of y = f(x) - 1/f(x) or compare graphs",
          symbols: ["<", "≥", ">=", "∪"],
          accepted: ["k<15/4 or k>=24/5", "k<3.75 or k>=4.8", "k<3.75 or k≥4.8", "(-∞,3.75)∪[4.8,∞)"],
          traps: []
        }
      ],
      solutionHtml: `Since $D_g$ restricts $x \\ge 0$, $f(|x|) = f(x)$, so we solve $f(x) - \\frac{1}{f(x)} = k$ for $x \\ge 0$. At $x = 0$, $5 - \\frac{1}{5} = 4.8$; as $x \\to 4^-$, $\\to \\infty$; as $x \\to 4^+$, $\\to -\\infty$; as $x \\to 8^-$, $\\to -\\infty$; as $x \\to 8^+$, $\\to +\\infty$; as $x \\to \\infty$, $4 - \\frac{1}{4} = 3.75$. Two intersections occur when $k < 3.75$ or $k \\ge 4.8$.`
    },
    {
      id: "DHS-2024-Promo-Q6b",
      skillId: "1.2.4",
      source: "DHS Promo 2024 Q6",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $y = f(x)$ has asymptotes $x = -2$, $x = 2$, and $y = \\frac{3}{2}x$, turning points at $(-3, -5)$ and $(3, 5)$, and a stationary point of inflection at $(0, 0)$.<br>(a) State the range of values of $x$ for which $y = f(x)$ is concave downwards.<br>(b) For $y = \\frac{1}{f(x)}$, state the equations of all asymptotes and the coordinates of its turning points.`,
      parts: [
        {
          id: "p1",
          label: "(a) Range of $x$ where $y = f(x)$ is concave downwards:",
          type: "text",
          placeholder: "e.g. x<-2 or 0<x<2",
          hint: "Check where f''(x) < 0 (i.e. where gradient f'(x) is decreasing)",
          symbols: ["<", "∪"],
          accepted: ["x<-2 or 0<x<2", "(-∞,-2)∪(0,2)", "(-inf,-2)u(0,2)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Asymptotes and turning points of $y = \\frac{1}{f(x)}$:",
          type: "text",
          placeholder: "e.g. x=0, y=0, (-3,-1/5), (3,1/5)",
          hint: "Oblique asymptote y = 3x/2 becomes y = 0 as x → ±∞",
          symbols: ["=", "(", ")", "-"],
          accepted: ["x=0,y=0,(-3,-1/5),(3,1/5)", "x=0,y=0,(-3,-0.2),(3,0.2)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> On $(-\\infty, -2)$, $f$ rises to max $(-3, -5)$ then falls to $-\\infty$ (concave down). On $(-2, 2)$, $f$ rises from $-\\infty$ to $(0, 0)$ (concave up) then rises to $+\\infty$ (concave down on $(0, 2)$). Thus $x < -2$ or $0 < x < 2$.<br><strong>(b)</strong> Asymptotes: $x = 0$ (from $(0, 0)$) and $y = 0$ (from $y = \\frac{3}{2}x$); turning points: $\\left(-3, -\\frac{1}{5}\\right)$ and $\\left(3, \\frac{1}{5}\\right)$.`
    },
    {
      id: "SAJC-2024-Promo-Q4a",
      skillId: "1.2.4",
      source: "SAJC Promo 2024 Q4",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $y = f(x)$ has a maximum point at $\\left(\\frac{5}{2}, 3\\right)$, cuts the $x$-axis at $(a, 0)$ and $(b, 0)$ ($-2 < a < 0$, $2 < b < \\frac{5}{2}$), cuts the $y$-axis at $(0, -1)$ with gradient $-\\frac{1}{2}$, and has asymptotes $y = 2$, $x = -2$, and $x = 2$.<br>For the derivative graph $y = f'(x)$, state the equations of all asymptotes and the coordinates of all axial intercepts.`,
      parts: [
        {
          id: "p1",
          label: "Asymptotes and axial intercepts of $y = f'(x)$:",
          type: "text",
          placeholder: "e.g. x=-2, x=2, y=0, (5/2,0), (0,-1/2)",
          hint: "Use f'(0) = -1/2 for the y-intercept and turning point x = 5/2 for the x-intercept",
          symbols: ["=", "(", ")", "-"],
          accepted: ["x=-2,x=2,y=0,(5/2,0),(0,-1/2)", "x=-2,x=2,y=0,(2.5,0),(0,-0.5)"],
          traps: []
        }
      ],
      solutionHtml: `Vertical asymptotes remain $x = -2$ and $x = 2$; horizontal asymptote becomes $y = 0$. The stationary point at $x = \\frac{5}{2}$ gives $x$-intercept $\\left(\\frac{5}{2}, 0\\right)$, and the gradient $-\\frac{1}{2}$ at $x = 0$ gives $y$-intercept $\\left(0, -\\frac{1}{2}\\right)$.`
    },
    {
      id: "RI-2023-P1-Q4b",
      skillId: "1.2.4",
      source: "RI Prelim 2023 P1 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A point $P(a, b)$ is said to be <em>R-invariant</em> if it lies on both $y = f(x)$ and $y = \\frac{1}{f(x)}$.<br>(a) State the two exact $y$-values that any R-invariant point must have.<br>(b) If $f$ is defined for all $x \\in \\mathbb{R}$, $f'(x) < 0$ for all $x \\in \\mathbb{R}$, and $y = f(x)$ has <strong>no</strong> R-invariant points, which open interval must contain the entire range $R_f$?`,
      parts: [
        {
          id: "p1",
          label: "(a) Possible $y$-values of an R-invariant point (comma-separated):",
          type: "text",
          placeholder: "e.g. -1, 1",
          hint: "Solve b = 1/b",
          symbols: ["-"],
          accepted: ["-1,1", "1,-1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Open interval containing $R_f$:",
          type: "text",
          placeholder: "e.g. (-1, 1)",
          hint: "A continuous strictly decreasing function on R cannot cross y = 1 or y = -1",
          symbols: ["(", ")", "-"],
          accepted: ["(-1,1)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $b = \\frac{1}{b} \\Rightarrow b^2 = 1 \\Rightarrow b = \\pm 1$.<br><strong>(b)</strong> Since $f$ is continuous and strictly decreasing on $\\mathbb{R}$ and never attains $y = 1$ or $y = -1$, by the Intermediate Value Theorem its entire graph must lie strictly between $y = -1$ and $y = 1$, i.e., $R_f \\subseteq (-1, 1)$.`
    },
    {
      id: "VJC-2025-P1-Q8b",
      skillId: "1.2.4",
      source: "VJC Prelim 2025 P1 Q8",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The curve $y = g(x)$ has a minimum point at $(-2, -3)$, crosses the $x$-axis at $(-4, 0)$ and $(-1, 0)$, and has asymptotes $x = 2$ and $y = 3$.<br>Find the exact area of the region bounded by the derivative graph $y = g'(x)$, the lines $x = -4$ and $x = -2$, and the $x$-axis.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "On [-4, -2], g'(x) ≤ 0, so Area = -∫_{-4}^{-2} g'(x) dx = -[g(-2) - g(-4)]",
          symbols: [],
          accepted: ["3"],
          traps: [
            {
              match: ["-3"],
              msg: "Area Sign Trap: Between $x = -4$ and $x = -2$, $g(x)$ is decreasing from $0$ to $-3$, so $g'(x) \\le 0$ (below the $x$-axis). Area $= -\\int_{-4}^{-2} g'(x)\\,\\mathrm{d}x = g(-4) - g(-2) = 0 - (-3) = 3$."
            }
          ]
        }
      ],
      solutionHtml: `Since $g$ decreases on $[-4, -2]$, $g'(x) \\le 0$. Thus $\\text{Area} = -\\int_{-4}^{-2} g'(x)\\,\\mathrm{d}x = -[g(-2) - g(-4)] = -[-3 - 0] = 3$.`
    },
    {
      id: "MI-2023-P1-Q9b",
      skillId: "1.2.4",
      source: "MI Prelim 2023 P1 Q9",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The periodic function $f$ is defined by $$f(x) = \\begin{cases} \\sqrt{x} & \\text{for } 0 \\le x \\le 1, \\\\ -\\frac{1}{2}x + \\frac{3}{2} & \\text{for } 1 < x \\le 3, \\end{cases}$$ and $f(x) = f(x + 3)$ for all $x \\in \\mathbb{R}$.<br>Using periodicity and areas under $y = f(x)$, find the exact value of $$\\int_{-3}^{5} f(x)\\,\\mathrm{d}x.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $\\int_{-3}^{5} f(x)\\,\\mathrm{d}x =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Area of one period [0, 3] is ∫_0^1 √x dx + triangle(base 2, height 1) = 2/3 + 1 = 5/3",
          symbols: [],
          accepted: ["19/4", "4.75"],
          traps: []
        }
      ],
      solutionHtml: `Area over one period $[0, 3]$: $\\int_0^1 \\sqrt{x}\\,\\mathrm{d}x + \\frac{1}{2}(2)(1) = \\frac{2}{3} + 1 = \\frac{5}{3}$.<br>Now $\\int_{-3}^5 f(x)\\,\\mathrm{d}x = \\int_{-3}^0 f(x)\\,\\mathrm{d}x + \\int_0^3 f(x)\\,\\mathrm{d}x + \\int_3^5 f(x)\\,\\mathrm{d}x = \\frac{5}{3} + \\frac{5}{3} + \\int_0^2 f(x)\\,\\mathrm{d}x$.<br>For $[0, 2]$, $\\int_0^1 \\sqrt{x}\\,\\mathrm{d}x + \\text{trapezium}(1, 0.5, \\text{width } 1) = \\frac{2}{3} + \\frac{3}{4} = \\frac{17}{12}$.<br>Total $= \\frac{10}{3} + \\frac{17}{12} = \\frac{57}{12} = \\frac{19}{4} = 4.75$.`
    }
  ]
};
