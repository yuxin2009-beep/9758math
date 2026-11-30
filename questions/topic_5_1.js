window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["5.1"] = {
  topicId: "5.1",
  topicTitle: "Topic 5.1 Differentiation Techniques",
  masteryConfig: {
    streakRequired: 3,
    tierProgression: {
      tier1ToTier2Streak: 1,
      tier2ToTier3Streak: 2,
      masteryMinTier: 3
    },
    resetOnWrong: true
  },
  skills: [
    {
      id: "5.1.1",
      title: "Standard Rules, Chain, Product & Quotient Rules (Algebraic, Log & Base-a Exponential)",
      desc: "Differentiating composite algebraic, radical, rational, logarithmic ($\\ln u$), and general exponential ($a^u$) functions without trigonometric or base-$e$ forms.",
      prereq: null,
      masteryStreak: 3,
      interactiveLink: "interactives/5_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: Chain, Product & Quotient Derivative Lab"
    },
    {
      id: "5.1.2",
      title: "Implicit & Logarithmic Differentiation",
      desc: "Finding $\\frac{dy}{dx}$ and $\\frac{d^2y}{dx^2}$ for implicit curves $F(x,y)=0$, variable-exponent expressions $y = f(x)^{g(x)}$, and horizontal/vertical tangents.",
      prereq: "5.1.1",
      masteryStreak: 3,
      interactiveLink: "interactives/5_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Implicit Curves & Tangent Explorer"
    },
    {
      id: "5.1.3",
      title: "Parametric Differentiation",
      desc: "Computing $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$ for algebraic, rational, and logarithmic parametric curves, and locating horizontal or vertical tangents.",
      prereq: "5.1.1",
      masteryStreak: 3,
      interactiveLink: "interactives/5_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: Parametric Gradient & Locus Lab"
    },
    {
      id: "5.1.4",
      title: "Tangents, Normals & Curve Intersections",
      desc: "Forming equations of tangents and normals in Cartesian and parametric forms, finding acute angles, enclosed areas, and secondary intersections.",
      prereq: "5.1.3",
      masteryStreak: 3,
      interactiveLink: "interactives/5_1_lesson4.html",
      interactiveLabel: "Open Lesson 4: Tangent & Normal Intersection Visualizer"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 5.1.1: STANDARD RULES, CHAIN, PRODUCT & QUOTIENT RULES (15 QUESTIONS)
    // =========================================================================
    {
      id: "CJC-2024-Promo-Q5b",
      skillId: "5.1.1",
      source: "CJC Promo 2024 Q5(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Differentiate $$\\ln\\left(\\frac{x}{\\sqrt{1-x}}\\right)$$ with respect to $x$, where $0 < x < 1$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{d}{dx}\\left[\\ln\\left(\\frac{x}{\\sqrt{1-x}}\\right)\\right] =$",
          type: "text",
          placeholder: "Enter simplified expression",
          hint: "Split using log laws first: ln(x) - ½ln(1 - x)",
          symbols: [],
          accepted: [
            "1/x+1/(2(1-x))",
            "1/x+1/(2-2x)",
            "(2-x)/(2x(1-x))",
            "(2-x)/(2x-2x^2)"
          ],
          traps: [
            {
              match: ["1/x-1/(2(1-x))", "1/x-1/(2-2x)"],
              msg: "Chain Rule Sign Trap: $-\\frac{1}{2}\\frac{d}{dx}\\ln(1-x) = -\\frac{1}{2}\\left(\\frac{-1}{1-x}\\right) = +\\frac{1}{2(1-x)}$."
            }
          ]
        }
      ],
      solutionHtml: `First simplify using logarithm laws: $\\ln\\left(\\frac{x}{\\sqrt{1-x}}\\right) = \\ln x - \\frac{1}{2}\\ln(1-x)$.<br>Differentiating term-by-term gives:<br>$$\\frac{1}{x} - \\frac{1}{2}\\left(\\frac{-1}{1-x}\\right) = \\frac{1}{x} + \\frac{1}{2(1-x)}.$$`
    },
    {
      id: "JPJC-2025-Promo-Q6ai",
      skillId: "5.1.1",
      source: "JPJC Promo 2025 Q6(a)(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Differentiate $$\\ln\\sqrt{\\frac{x^3}{2x+1}}$$ with respect to $x$ ($x > 0$).`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{d}{dx}\\left(\\ln\\sqrt{\\frac{x^3}{2x+1}}\\right) =$",
          type: "text",
          placeholder: "Enter simplified expression",
          hint: "Rewrite as ½(3ln x - ln(2x + 1)) before differentiating",
          symbols: [],
          accepted: [
            "3/(2x)-1/(2x+1)",
            "(4x+3)/(2x(2x+1))",
            "(4x+3)/(4x^2+2x)",
            "1/2(3/x-2/(2x+1))"
          ],
          traps: [
            {
              match: ["3/(2x)-1/(2(2x+1))"],
              msg: "Chain Rule Factor Trap: $\\frac{d}{dx}\\ln(2x+1) = \\frac{2}{2x+1}$, which cancels the $\\frac{1}{2}$ in front."
            }
          ]
        }
      ],
      solutionHtml: `Rewrite using logarithm laws: $\\frac{1}{2}\\left[3\\ln x - \\ln(2x+1)\\right]$.<br>Differentiating gives $\\frac{1}{2}\\left(\\frac{3}{x} - \\frac{2}{2x+1}\\right) = \\frac{3}{2x} - \\frac{1}{2x+1}$.`
    },
    {
      id: "VJC-2019-Prelim-Q3i",
      skillId: "5.1.1",
      source: "VJC Prelim 2019 P1 Q3(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $\\frac{d}{dx}\\left(3x^2 \\cdot 2^x\\right)$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{d}{dx}\\left(3x^2 \\cdot 2^x\\right) =$",
          type: "text",
          placeholder: "Enter factorised expression",
          hint: "Use Product Rule and d/dx(2^x) = 2^x ln 2",
          symbols: ["ln(", "ln ", "^"],
          accepted: [
            "3x2^x(xln2+2)",
            "3x*2^x(xln2+2)",
            "3x*2^x(xln(2)+2)",
            "3x(2^x)(xln(2)+2)",
            "6x*2^x+3x^2*2^x*ln2",
            "6x*2^x+3x^2*2^x*ln(2)"
          ],
          traps: [
            {
              match: ["6x*2^x+3x^2*2^x"],
              msg: "Exponential Base Trap: $\\frac{d}{dx}(2^x) = 2^x \\ln 2$, not $2^x$."
            }
          ]
        }
      ],
      solutionHtml: `By the Product Rule and $\\frac{d}{dx}(a^x) = a^x \\ln a$:<br>$$\\frac{d}{dx}\\left(3x^2 \\cdot 2^x\\right) = 6x(2^x) + 3x^2(2^x \\ln 2) = 3x \\cdot 2^x (x\\ln 2 + 2).$$`
    },
    {
      id: "JPJC-2025-Prelim-P1-Q1i",
      skillId: "5.1.1",
      source: "JPJC Prelim 2025 P1 Q1(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $\\frac{dy}{dx}$ for the curve $y = \\frac{1}{4x - x^2}$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter simplified fraction",
          hint: "Rewrite as (4x - x²)^(-1) and apply Chain Rule",
          symbols: ["^"],
          accepted: [
            "(2x-4)/(4x-x^2)^2",
            "2(x-2)/(4x-x^2)^2",
            "-(4-2x)/(4x-x^2)^2"
          ],
          traps: [
            {
              match: ["(4-2x)/(4x-x^2)^2"],
              msg: "Sign Trap: Differentiating $(4x - x^2)^{-1}$ gives $-1(4x - x^2)^{-2}(4 - 2x) = \\frac{2x - 4}{(4x - x^2)^2}$."
            }
          ]
        }
      ],
      solutionHtml: `Writing $y = (4x - x^2)^{-1}$:<br>$$\\frac{dy}{dx} = -(4x - x^2)^{-2}(4 - 2x) = \\frac{2x - 4}{(4x - x^2)^2}.$$`
    },
    {
      id: "YIJC-2025-Promo-Q6a-Mod",
      skillId: "5.1.1",
      source: "YIJC Promo 2025 Q6(a) (Adapted)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Differentiate $\\sqrt{x}\\ln(3x)$ with respect to $x$ ($x > 0$).`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{d}{dx}\\left(\\sqrt{x}\\ln(3x)\\right) =$",
          type: "text",
          placeholder: "Enter simplified expression",
          hint: "Apply Product Rule and note d/dx[ln(3x)] = 1/x",
          symbols: ["√", "ln(", "ln "],
          accepted: [
            "ln(3x)/(2√x)+1/√x",
            "ln(3x)/(2sqrt(x))+1/sqrt(x)",
            "(ln(3x)+2)/(2√x)",
            "(ln(3x)+2)/(2sqrt(x))"
          ],
          traps: [
            {
              match: ["ln(3x)/(2√x)+3/√x", "ln(3x)/(2sqrt(x))+3/sqrt(x)"],
              msg: "Log Chain Trap: $\\frac{d}{dx}\\ln(3x) = \\frac{3}{3x} = \\frac{1}{x}$, so $x^{1/2} \\cdot \\frac{1}{x} = \\frac{1}{\\sqrt{x}}$."
            }
          ]
        }
      ],
      solutionHtml: `By the Product Rule:<br>$$\\frac{d}{dx}\\left(x^{\\frac{1}{2}}\\ln(3x)\\right) = \\frac{1}{2}x^{-\\frac{1}{2}}\\ln(3x) + x^{\\frac{1}{2}}\\left(\\frac{1}{x}\\right) = \\frac{\\ln(3x) + 2}{2\\sqrt{x}}.$$`
    },
    {
      id: "JPJC-2024-Promo-Q1b",
      skillId: "5.1.1",
      source: "JPJC Promo 2024 Q1(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Differentiate $$\\ln\\left(\\frac{\\sqrt{2x+1}}{x^3}\\right)$$ with respect to $x$, combining your answer into a single fraction.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{d}{dx}\\left[\\ln\\left(\\frac{\\sqrt{2x+1}}{x^3}\\right)\\right] =$",
          type: "text",
          placeholder: "Enter single simplified fraction",
          hint: "Rewrite as ½ln(2x + 1) - 3ln(x) before differentiating",
          symbols: [],
          accepted: [
            "(-5x-3)/(x(2x+1))",
            "-(5x+3)/(x(2x+1))",
            "(-5x-3)/(2x^2+x)"
          ],
          traps: []
        }
      ],
      solutionHtml: `Rewrite as $\\frac{1}{2}\\ln(2x+1) - 3\\ln x$. Differentiating gives:<br>$$\\frac{1}{2}\\cdot\\frac{2}{2x+1} - \\frac{3}{x} = \\frac{1}{2x+1} - \\frac{3}{x} = \\frac{x - 3(2x+1)}{x(2x+1)} = \\frac{-5x - 3}{x(2x+1)}.$$`
    },
    {
      id: "CJC-2023-Promo-Q2b",
      skillId: "5.1.1",
      source: "CJC Promo 2023 Q2(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\frac{d}{dx}\\ln\\sqrt{\\frac{x^2+1}{x}}$$ leaving your answer as a single fraction.`,
      parts: [
        {
          id: "p1",
          label: "Simplified derivative $=$",
          type: "text",
          placeholder: "Enter single fraction",
          hint: "Split as ½[ln(x² + 1) - ln x]",
          symbols: ["^"],
          accepted: [
            "(x^2-1)/(2x(x^2+1))",
            "(x^2-1)/(2x^3+2x)"
          ],
          traps: []
        }
      ],
      solutionHtml: `Rewrite as $\\frac{1}{2}\\left[\\ln(x^2+1) - \\ln x\\right]$. Differentiating gives:<br>$$\\frac{1}{2}\\left(\\frac{2x}{x^2+1} - \\frac{1}{x}\\right) = \\frac{1}{2}\\left(\\frac{2x^2 - (x^2+1)}{x(x^2+1)}\\right) = \\frac{x^2 - 1}{2x(x^2+1)}.$$`
    },
    {
      id: "NYJC-2023-Promo-Q2a",
      skillId: "5.1.1",
      source: "NYJC Promo 2023 Q2(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $f'(x)$ where $f(x) = \\ln\\left(x + \\sqrt{1 + x^2}\\right)$, giving your answer in its simplest form.`,
      parts: [
        {
          id: "p1",
          label: "$f'(x) =$",
          type: "text",
          placeholder: "Enter simplest radical fraction",
          hint: "Combine 1 + x/√(1 + x²) over a common denominator in the numerator",
          symbols: ["√", "^"],
          accepted: [
            "1/√(1+x^2)",
            "1/sqrt(1+x^2)",
            "1/√(x^2+1)",
            "1/sqrt(x^2+1)"
          ],
          traps: []
        }
      ],
      solutionHtml: `Differentiating using Chain Rule:<br>$$f'(x) = \\frac{1}{x + \\sqrt{1+x^2}} \\cdot \\left(1 + \\frac{x}{\\sqrt{1+x^2}}\\right) = \\frac{1}{x + \\sqrt{1+x^2}} \\cdot \\frac{\\sqrt{1+x^2} + x}{\\sqrt{1+x^2}} = \\frac{1}{\\sqrt{1+x^2}}.$$`
    },
    {
      id: "ACJC-2023-Promo-Q1ii-Mod",
      skillId: "5.1.1",
      source: "ACJC Promo 2023 Q1(ii) (Adapted)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Differentiate $$\\ln\\left(\\frac{x + 2^x}{3^x}\\right)$$ with respect to $x$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{d}{dx}\\left[\\ln\\left(\\frac{x + 2^x}{3^x}\\right)\\right] =$",
          type: "text",
          placeholder: "Enter simplified expression",
          hint: "Rewrite as ln(x + 2^x) - x ln 3",
          symbols: ["ln(", "ln ", "^"],
          accepted: [
            "(1+2^x*ln2)/(x+2^x)-ln3",
            "(1+2^x*ln(2))/(x+2^x)-ln(3)"
          ],
          traps: []
        }
      ],
      solutionHtml: `Using log laws: $\\ln(x + 2^x) - x\\ln 3$.<br>Differentiating w.r.t. $x$ gives:<br>$$\\frac{1 + 2^x \\ln 2}{x + 2^x} - \\ln 3.$$`
    },
    {
      id: "TJC-2020-Prelim-P1-Q1",
      skillId: "5.1.1",
      source: "TJC Prelim 2020 P1 Q1",
      tier: 2,
      ao: "AO2",
      promptHtml: `Given that $$A = \\sqrt{1 + \\frac{1}{x^2}}$$ and that the rate of decrease of $A$ is $k$ times the rate of increase of $x$ when $x = k$, find the positive real constant $k$ correct to 3 significant figures.`,
      parts: [
        {
          id: "p1",
          label: "$k$ (3 s.f.) $=$",
          type: "text",
          placeholder: "Enter 3 s.f. decimal",
          hint: "Set -dA/dt = k(dx/dt) at x = k, giving k² √(1 + 1/k²) = 1/k²",
          symbols: [],
          accepted: ["0.905"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dA}{dx} = \\frac{1}{2}\\left(1 + x^{-2}\\right)^{-\\frac{1}{2}}\\left(-2x^{-3}\\right) = -\\frac{1}{x^3\\sqrt{1 + x^{-2}}}$.<br>Since $-\\frac{dA}{dt} = k\\frac{dx}{dt}$ when $x = k$: $\\frac{1}{k^3\\sqrt{1 + k^{-2}}} = k \\implies k^4\\sqrt{1 + k^{-2}} = 1 \\implies k \\approx 0.905$.`
    },
    {
      id: "DHS-2025-Prelim-P2-Q1",
      skillId: "5.1.1",
      source: "DHS Prelim 2025 P2 Q1",
      tier: 3,
      ao: "AO2",
      promptHtml: `A curve $C$ has equation $$y = x + \\frac{9}{x + 1}.$$<br>Find the second derivative $\\frac{d^2y}{dx^2}$ and state the range of values of $x$ for which $C$ is concave upwards.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\frac{d^2y}{dx^2} =$",
          type: "text",
          placeholder: "Enter simplified expression",
          hint: "Differentiate y = x + 9(x + 1)^(-1) twice",
          symbols: ["^"],
          accepted: [
            "18/(x+1)^3"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of $x$ for concave upwards:",
          type: "text",
          placeholder: "e.g. x > -1",
          hint: "Concave upwards requires d²y/dx² > 0",
          symbols: [">", "<"],
          accepted: ["x>-1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = 1 - \\frac{9}{(x+1)^2}$, so $\\frac{d^2y}{dx^2} = \\frac{18}{(x+1)^3}$.<br><strong>(b)</strong> For concave upwards, $\\frac{d^2y}{dx^2} > 0 \\implies (x+1)^3 > 0 \\implies x > -1$.`
    },
    {
      id: "NJC-2025-Prelim-P1-Q7",
      skillId: "5.1.1",
      source: "NJC Prelim 2025 P1 Q7 (Adapted)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ has Cartesian equation $$y = \\frac{1}{16}(\\ln x)^2, \\quad x \\ge 1.$$<br>Find the exact $x$-coordinate of the point $P$ on $C$ where the gradient of the curve is steepest (i.e. $\\frac{dy}{dx}$ is maximum).`,
      parts: [
        {
          id: "p1",
          label: "Exact $x$-coordinate of $P =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Set d²y/dx² = 0 to maximise dy/dx = (ln x)/(8x)",
          symbols: ["e"],
          accepted: ["e"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = \\frac{2\\ln x}{16x} = \\frac{\\ln x}{8x}$.<br>To maximise $\\frac{dy}{dx}$, set $\\frac{d^2y}{dx^2} = \\frac{8x(1/x) - 8\\ln x}{64x^2} = \\frac{1 - \\ln x}{8x^2} = 0 \\implies \\ln x = 1 \\implies x = e$.`
    },
    {
      id: "RVHS-2023-Prelim-P1-Q8",
      skillId: "5.1.1",
      source: "RVHS Prelim 2023 P1 Q8",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The graph of $y = f(x)$ cuts the $y$-axis at $1$ and has gradient $-1$ at $(0, 1)$. It is given that $$(1 - x^2)f''(x) - xf'(x) = 0.$$<br>(a) By differentiating once more, find $f'''(0)$.<br>(b) Hence find the coefficient of $x^3$ in the Maclaurin series of $f(x)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f'''(0) =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Differentiate (1 - x²)f''(x) - xf'(x) = 0 w.r.t. x and substitute x = 0",
          symbols: ["-"],
          accepted: ["-1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Coefficient of $x^3 =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Divide f'''(0) by 3!",
          symbols: ["-"],
          accepted: ["-1/6"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Differentiating w.r.t. $x$: $(1 - x^2)f'''(x) - 2xf''(x) - xf''(x) - f'(x) = 0$. At $x = 0$: $f'''(0) - f'(0) = 0 \\implies f'''(0) = f'(0) = -1$.<br><strong>(b)</strong> Coefficient of $x^3$ is $\\frac{f'''(0)}{3!} = -\\frac{1}{6}$.`
    },
    {
      id: "ACJC-2023-Prelim-P1-Q9b",
      skillId: "5.1.1",
      source: "ACJC Prelim 2023 P1 Q9(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Two runners Andy and Ben run a race. Their distances (in metres) at time $x$ minutes are modelled by $A(x) = -0.16x^3 + 12x^2$ and $B(x) = 5000\\log_3(x + 9) - 10000$ for $0 \\le x \\le 50$.<br>Using $\\log_3 u = \\frac{\\ln u}{\\ln 3}$, find the two values of $x$ (to 3 s.f.) at which the distance between Andy and Ben is stationary (i.e. $A'(x) = B'(x)$).`,
      parts: [
        {
          id: "p1",
          label: "Values of $x$ (comma-separated, 3 s.f.):",
          type: "text",
          placeholder: "e.g. 11.9, 46.3",
          hint: "Solve -0.48x² + 24x = 5000 / [(x + 9) ln 3] using GC",
          symbols: [],
          accepted: ["11.9,46.3", "46.3,11.9"],
          traps: []
        }
      ],
      solutionHtml: `$A'(x) = -0.48x^2 + 24x$ and $B'(x) = \\frac{5000}{(x+9)\\ln 3}$.<br>Equating $A'(x) = B'(x)$ and solving numerically on $[0, 50]$ gives $x \\approx 11.9$ and $x \\approx 46.3$.`
    },
    {
      id: "RVHS-2023-Prelim-P1-Q11",
      skillId: "5.1.1",
      source: "RVHS Prelim 2023 P1 Q11",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Body $A$ is fixed at $(1, 0)$ while body $B$ moves along the upper half of the ellipse $\\frac{x^2}{4} + y^2 = 1$ ($-2 \\le x \\le 2$). The gravitational force between them is $F = \\frac{k}{r^2}$, where $r$ is the distance $AB$ and $k > 0$.<br>(a) Express $F$ in terms of $k$ and $x$.<br>(b) Using differentiation, find the exact maximum value of $F$ in terms of $k$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $F =$",
          type: "text",
          placeholder: "Enter expression in k and x",
          hint: "r² = (x - 1)² + y² where y² = 1 - x²/4",
          symbols: ["^"],
          accepted: [
            "4k/(3x^2-8x+8)",
            "k/(0.75x^2-2x+2)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Maximum $F =$",
          type: "text",
          placeholder: "Enter expression in k",
          hint: "Minimise the denominator 3x² - 8x + 8 at x = 4/3",
          symbols: [],
          accepted: [
            "3k/2",
            "1.5k",
            "(3/2)k"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $r^2 = (x - 1)^2 + \\left(1 - \\frac{x^2}{4}\\right) = \\frac{3}{4}x^2 - 2x + 2 = \\frac{3x^2 - 8x + 8}{4}$, so $F = \\frac{4k}{3x^2 - 8x + 8}$.<br><strong>(b)</strong> Differentiating $F$ w.r.t. $x$ gives $\\frac{dF}{dx} = \\frac{-4k(6x - 8)}{(3x^2 - 8x + 8)^2} = 0 \\implies x = \\frac{4}{3}$, yielding $F_{\\max} = \\frac{3k}{2}$.`
    },

    // =========================================================================
    // SKILL 5.1.2: IMPLICIT & LOGARITHMIC DIFFERENTIATION (15 QUESTIONS)
    // =========================================================================
    {
      id: "YIJC-2025-Promo-Q6b",
      skillId: "5.1.2",
      source: "YIJC Promo 2025 Q6(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C$ has equation $2xy - y^3 = 5$.<br>Find $\\frac{dy}{dx}$ in terms of $x$ and $y$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in x and y",
          hint: "Differentiate term-by-term w.r.t. x using Product Rule on 2xy",
          symbols: ["^"],
          accepted: [
            "2y/(3y^2-2x)",
            "-2y/(2x-3y^2)"
          ],
          traps: [
            {
              match: ["2y/(2x-3y^2)", "-2y/(3y^2-2x)"],
              msg: "Sign Trap: $2y + 2x\\frac{dy}{dx} - 3y^2\\frac{dy}{dx} = 0 \\Rightarrow (3y^2 - 2x)\\frac{dy}{dx} = 2y \\Rightarrow \\frac{dy}{dx} = \\frac{2y}{3y^2 - 2x}$."
            }
          ]
        }
      ],
      solutionHtml: `Differentiating $2xy - y^3 = 5$ implicitly w.r.t. $x$:<br>$$2y + 2x\\frac{dy}{dx} - 3y^2\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = \\frac{2y}{3y^2 - 2x}.$$`
    },
    {
      id: "MI-2024-Promo-Q10ai",
      skillId: "5.1.2",
      source: "MI Promo 2024 PU2/01 Q10(a)(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $2x - y^2 - 3xy = 1$, find $\\frac{dy}{dx}$ in terms of $x$ and $y$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in x and y",
          hint: "Watch the minus sign when applying Product Rule to -3xy",
          symbols: [],
          accepted: [
            "(2-3y)/(2y+3x)",
            "(3y-2)/(-2y-3x)"
          ],
          traps: [
            {
              match: ["(2+3y)/(2y-3x)"],
              msg: "Bracket Trap: $-\\frac{d}{dx}(3xy) = -3y - 3x\\frac{dy}{dx}$, so both terms are negative before moving $-3y$ to the RHS."
            }
          ]
        }
      ],
      solutionHtml: `Differentiating w.r.t. $x$:<br>$$2 - 2y\\frac{dy}{dx} - 3y - 3x\\frac{dy}{dx} = 0 \\implies (2y + 3x)\\frac{dy}{dx} = 2 - 3y \\implies \\frac{dy}{dx} = \\frac{2 - 3y}{2y + 3x}.$$`
    },
    {
      id: "TJC-2024-Promo-Q5b",
      skillId: "5.1.2",
      source: "TJC Promo 2024 Q5(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $y = x^{3x}$ for $x > 0$. By taking natural logarithms first, find an expression for $\\frac{dy}{dx}$ in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in terms of x",
          hint: "ln y = 3x ln x; differentiate implicitly w.r.t. x",
          symbols: ["ln(", "ln "],
          accepted: [
            "3x^(3x)(lnx+1)",
            "3x^(3x)(1+lnx)",
            "3x^(3x)(ln(x)+1)",
            "3x^(3x)(1+ln(x))"
          ],
          traps: [
            {
              match: ["3x^(3x-1)", "3x*x^(3x-1)"],
              msg: "Power Rule Misuse Trap: The exponent $3x$ is a variable, not a constant! Take $\\ln y = 3x\\ln x$ first and differentiate using the Product Rule."
            }
          ]
        }
      ],
      solutionHtml: `Taking $\\ln$ on both sides: $\\ln y = 3x\\ln x$.<br>Differentiating w.r.t. $x$: $\\frac{1}{y}\\frac{dy}{dx} = 3\\ln x + 3x\\left(\\frac{1}{x}\\right) = 3(\\ln x + 1)$.<br>Multiplying by $y = x^{3x}$ gives $\\frac{dy}{dx} = 3x^{3x}(\\ln x + 1)$.`
    },
    {
      id: "RVHS-2024-Prelim-P1-Q3a",
      skillId: "5.1.2",
      source: "RVHS Prelim 2024 P1 Q3(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $y = (1 + x)^x$ for $x > -1$. By considering $\\ln y$, find $\\frac{dy}{dx}$ in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "ln y = x ln(1 + x); apply Product Rule",
          symbols: ["ln(", "^"],
          accepted: [
            "(1+x)^x(x/(1+x)+ln(1+x))",
            "(1+x)^x(ln(1+x)+x/(1+x))",
            "(x+1)^x(x/(x+1)+ln(x+1))",
            "(x+1)^x(ln(x+1)+x/(x+1))"
          ],
          traps: []
        }
      ],
      solutionHtml: `Taking $\\ln$: $\\ln y = x\\ln(1 + x)$.<br>Differentiating w.r.t. $x$: $\\frac{1}{y}\\frac{dy}{dx} = \\frac{x}{1 + x} + \\ln(1 + x)$, so $\\frac{dy}{dx} = (1 + x)^x\\left[\\frac{x}{1 + x} + \\ln(1 + x)\\right]$.`
    },
    {
      id: "SAJC-2023-Prelim-P2-Q4i",
      skillId: "5.1.2",
      source: "SAJC Prelim 2023 P2 Q4(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C$ has equation $2xy + x - 9y = 0$.<br>Find $\\frac{dy}{dx}$ in terms of $x$ and $y$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in x and y",
          hint: "Differentiate 2xy + x - 9y = 0 implicitly w.r.t. x",
          symbols: [],
          accepted: [
            "(2y+1)/(9-2x)",
            "(-2y-1)/(2x-9)"
          ],
          traps: []
        }
      ],
      solutionHtml: `Differentiating w.r.t. $x$: $2y + 2x\\frac{dy}{dx} + 1 - 9\\frac{dy}{dx} = 0 \\implies (9 - 2x)\\frac{dy}{dx} = 2y + 1 \\implies \\frac{dy}{dx} = \\frac{2y + 1}{9 - 2x}$.`
    },
    {
      id: "TJC-2025-Prelim-P1-Q2",
      skillId: "5.1.2",
      source: "TJC Prelim 2025 P1 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $C$ has equation $$xy = 1 + (x - y)^3.$$<br>Find the exact gradient of the tangent to $C$ at the point $A$ where $y = 0$.`,
      parts: [
        {
          id: "p1",
          label: "Gradient at $A =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "First substitute y = 0 into the curve equation to find x",
          symbols: [],
          accepted: ["3/2", "1.5"],
          traps: [
            {
              match: ["1"],
              msg: "Point Coordinate Check: When $y = 0$, $0 = 1 + x^3 \\Rightarrow x = -1$ (not $x = 1$). Substitute $(-1, 0)$ into your implicit derivative."
            }
          ]
        }
      ],
      solutionHtml: `When $y = 0$: $0 = 1 + x^3 \\Rightarrow x = -1$, so $A(-1, 0)$.<br>Differentiating implicitly w.r.t. $x$: $y + x\\frac{dy}{dx} = 3(x - y)^2\\left(1 - \\frac{dy}{dx}\\right)$.<br>Substituting $x = -1, y = 0$: $-\\frac{dy}{dx} = 3(-1)^2\\left(1 - \\frac{dy}{dx}\\right) \\Rightarrow 2\\frac{dy}{dx} = 3 \\Rightarrow \\frac{dy}{dx} = \\frac{3}{2}$.`
    },
    {
      id: "HCI-2023-Prelim-P1-Q3",
      skillId: "5.1.2",
      source: "HCI Prelim 2023 P1 Q3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C$ has equation $x^2y + y^4 = 5$.<br>(a) Find $\\frac{dy}{dx}$ in terms of $x$ and $y$.<br>(b) Find the exact distance between the two tangents to $C$ that are parallel to the $x$-axis.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in x and y",
          hint: "Differentiate x²y + y⁴ = 5 implicitly",
          symbols: ["^"],
          accepted: [
            "-2xy/(x^2+4y^3)",
            "2xy/(-x^2-4y^3)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact distance between horizontal tangents $=$",
          type: "text",
          placeholder: "Enter exact surd/radical",
          hint: "Set dy/dx = 0 (note y ≠ 0), substitute into curve equation to get y = ±5^(1/4)",
          symbols: ["^", "√"],
          accepted: [
            "2(5^(1/4))",
            "2*5^(1/4)",
            "2(5^0.25)",
            "2*5^0.25",
            "2√(√5)"
          ],
          traps: [
            {
              match: ["5^(1/4)", "5^0.25"],
              msg: "Distance Trap: The two horizontal tangents are $y = 5^{\\frac{1}{4}}$ and $y = -5^{\\frac{1}{4}}$, so the vertical distance between them is $2(5^{\\frac{1}{4}})$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $2xy + x^2\\frac{dy}{dx} + 4y^3\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = \\frac{-2xy}{x^2 + 4y^3}$.<br><strong>(b)</strong> For tangents parallel to the $x$-axis, $\\frac{dy}{dx} = 0 \\Rightarrow x = 0 \\Rightarrow y^4 = 5 \\Rightarrow y = \\pm 5^{\\frac{1}{4}}$. Distance $= 2(5^{\\frac{1}{4}})$.`
    },
    {
      id: "YIJC-2024-Promo-Q4b",
      skillId: "5.1.2",
      source: "YIJC Promo 2024 Q4(b)",
      tier: 2,
      ao: "AO2",
      promptHtml: `A curve has equation $x^2y - xy^2 = 6$.<br>(a) Find $\\frac{dy}{dx}$ in terms of $x$ and $y$.<br>(b) Find the exact coordinates of the point on the curve where $\\frac{dy}{dx} = 1$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in x and y",
          hint: "Apply Product Rule to both x²y and -xy²",
          symbols: ["^"],
          accepted: [
            "(y^2-2xy)/(x^2-2xy)",
            "(2xy-y^2)/(2xy-x^2)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact coordinates $(x, y) =$",
          type: "text",
          placeholder: "Format: (x, y)",
          hint: "Set dy/dx = 1 to get y² = x², then check which of y = x or y = -x satisfies x²y - xy² = 6",
          symbols: ["(", ")", "-", "^"],
          accepted: [
            "(-3^(1/3),3^(1/3))",
            "(-cbrt(3),cbrt(3))"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $2xy + x^2\\frac{dy}{dx} - y^2 - 2xy\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = \\frac{y^2 - 2xy}{x^2 - 2xy}$.<br><strong>(b)</strong> Setting $\\frac{dy}{dx} = 1 \\Rightarrow y^2 = x^2 \\Rightarrow y = \\pm x$. Rejecting $y = x$, substituting $y = -x$ gives $-2x^3 = 6 \\Rightarrow x = -3^{\\frac{1}{3}},\\; y = 3^{\\frac{1}{3}}$.`
    },
    {
      id: "EJC-2024-Prelim-P2-Q2",
      skillId: "5.1.2",
      source: "EJC Prelim 2024 P2 Q2",
      tier: 2,
      ao: "AO2",
      promptHtml: `A curve $C$ has equation $y^{y+1} = x^x$ for $x > 0$ and $y > 0$.<br>(a) Find $\\frac{dy}{dx}$ in terms of $x$ and $y$.<br>(b) Find the $y$-coordinate (correct to 3 significant figures) of the tangent to $C$ that is parallel to the $x$-axis.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in x and y",
          hint: "Take ln: (y + 1)ln y = x ln x and differentiate implicitly",
          symbols: ["ln(", "ln "],
          accepted: [
            "y(1+lnx)/(y+1+ylny)",
            "y(lnx+1)/(y+1+ylny)",
            "y(1+ln(x))/(y+1+yln(y))",
            "y(ln(x)+1)/(y+1+yln(y))"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $y$-coordinate of horizontal tangent (3 s.f.) $=$",
          type: "text",
          placeholder: "Enter 3 s.f. decimal",
          hint: "Set 1 + ln x = 0 => x = 1/e, then solve y^(y+1) = (1/e)^(1/e)",
          symbols: [],
          accepted: ["0.817"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(y + 1)\\ln y = x\\ln x \\implies \\left(\\ln y + \\frac{y+1}{y}\\right)\\frac{dy}{dx} = \\ln x + 1 \\implies \\frac{dy}{dx} = \\frac{y(1 + \\ln x)}{y + 1 + y\\ln y}$.<br><strong>(b)</strong> Horizontal tangent $\\Rightarrow 1 + \\ln x = 0 \\Rightarrow x = e^{-1}$. Solving $y^{y+1} = e^{-1/e}$ gives $y \\approx 0.817$.`
    },
    {
      id: "HCI-2024-Promo-Q6",
      skillId: "5.1.2",
      source: "HCI Promo 2024 Q6",
      tier: 2,
      ao: "AO2",
      promptHtml: `The curve $C$ has equation $\\ln(y^2) = x^2 y$, where $x \\in \\mathbb{R}$ and $-1 \\le y < 0$.<br>(a) Find the coordinates of the turning point of $C$.<br>(b) Calculate the value of $\\frac{d^2y}{dx^2}$ at this turning point.`,
      parts: [
        {
          id: "p1",
          label: "(a) Coordinates of turning point $(x, y) =$",
          type: "text",
          placeholder: "Format: (x, y)",
          hint: "2/y (dy/dx) = 2xy + x²(dy/dx); set dy/dx = 0",
          symbols: ["(", ")", "-"],
          accepted: ["(0,-1)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\frac{d^2y}{dx^2}$ at turning point $=$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Differentiate (2 - x²y)(dy/dx) = 2xy² w.r.t. x and substitute (0, -1)",
          symbols: [],
          accepted: ["1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Differentiating $2\\ln|y| = x^2y$ gives $(2 - x^2y)\\frac{dy}{dx} = 2xy^2$. Setting $\\frac{dy}{dx} = 0 \\Rightarrow x = 0 \\Rightarrow \\ln(y^2) = 0 \\Rightarrow y = -1$ (since $y < 0$), giving $(0, -1)$.<br><strong>(b)</strong> Differentiating again: $(2 - x^2y)\\frac{d^2y}{dx^2} + (-2xy - x^2\\frac{dy}{dx})\\frac{dy}{dx} = 2y^2 + 4xy\\frac{dy}{dx}$. At $(0, -1)$: $2\\frac{d^2y}{dx^2} = 2(-1)^2 = 2 \\Rightarrow \\frac{d^2y}{dx^2} = 1$.`
    },
    {
      id: "HCI-2025-Promo-Q2",
      skillId: "5.1.2",
      source: "HCI Promo 2025 Q2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The curve $C$ has equation $y^3 + 2x^2y = 1$ and cuts the $y$-axis at point $N$.<br>(a) Differentiating twice, show that $(3y^2 + 2x^2)\\frac{d^2y}{dx^2} + \\mu y\\left(\\frac{dy}{dx}\\right)^2 + \\lambda x\\frac{dy}{dx} + \\gamma y = 0$, stating the integers $\\mu, \\lambda, \\gamma$.<br>(b) Find the exact value of $\\frac{d^2y}{dx^2}$ at $N$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Values of $\\mu, \\lambda, \\gamma$ (comma-separated):",
          type: "text",
          placeholder: "e.g. 6, 8, 4",
          hint: "Differentiate (3y² + 2x²)(dy/dx) + 4xy = 0 w.r.t. x",
          symbols: [],
          accepted: ["6,8,4"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\frac{d^2y}{dx^2}$ at $N =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "At N, x = 0 so y = 1 and dy/dx = 0",
          symbols: ["-"],
          accepted: ["-4/3"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> First derivative: $(3y^2 + 2x^2)\\frac{dy}{dx} + 4xy = 0$. Differentiating again yields $(3y^2 + 2x^2)\\frac{d^2y}{dx^2} + 6y\\left(\\frac{dy}{dx}\\right)^2 + 8x\\frac{dy}{dx} + 4y = 0$, so $\\mu = 6, \\lambda = 8, \\gamma = 4$.<br><strong>(b)</strong> At $N(0, 1)$, $\\frac{dy}{dx} = 0$, giving $3\\frac{d^2y}{dx^2} + 4 = 0 \\Rightarrow \\frac{d^2y}{dx^2} = -\\frac{4}{3}$.`
    },
    {
      id: "ACJC-2025-Prelim-P1-Q3",
      skillId: "5.1.2",
      source: "ACJC Prelim 2025 P1 Q3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that $y = x^{xy}$, where $x > 0, y > 0$.<br>(a) By taking logarithms, $\\frac{dy}{dx} = \\frac{y^2(1 + \\ln x)}{1 - \\ln y}$.<br>(b) Find the coordinates of the point on the curve $y = x^{xy}$ whose tangent is parallel to the $y$-axis (give $x$ to 3 significant figures and $y$ exact).`,
      parts: [
        {
          id: "p1",
          label: "Exact $y$-coordinate $=$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "For tangent parallel to y-axis, denominator 1 - ln y = 0",
          symbols: ["e"],
          accepted: ["e"],
          traps: []
        },
        {
          id: "p2",
          label: "$x$-coordinate (3 s.f.) $=$",
          type: "text",
          placeholder: "Enter 3 s.f. decimal",
          hint: "Solve x^(xe) = e, i.e. x ln x = 1/e, using GC",
          symbols: [],
          accepted: ["1.32"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\ln y = xy\\ln x \\Rightarrow \\frac{1}{y}\\frac{dy}{dx} = y(1 + \\ln x) + (\\ln y)\\frac{dy}{dx} \\Rightarrow \\frac{dy}{dx} = \\frac{y^2(1 + \\ln x)}{1 - \\ln y}$.<br><strong>(b)</strong> Vertical tangent $\\Rightarrow 1 - \\ln y = 0 \\Rightarrow y = e$. Substituting gives $1 = ex\\ln x \\Rightarrow x \\approx 1.32$.`
    },
    {
      id: "NYJC-2025-Prelim-P2-Q4",
      skillId: "5.1.2",
      source: "NYJC Prelim 2025 P2 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The equation of a curve $C$ is $x^3 + xy + 2y^3 = k$, where $k$ is a constant.<br>(a) Find $\\frac{dy}{dx}$ in terms of $x$ and $y$.<br>(b) Given that $C$ has a tangent parallel to the $y$-axis, determine the maximum possible value of $k$ (i.e. $k \\le k_{\\max}$).`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in x and y",
          hint: "Differentiate x³ + xy + 2y³ = k implicitly",
          symbols: ["^"],
          accepted: [
            "(-y-3x^2)/(x+6y^2)",
            "-(y+3x^2)/(x+6y^2)",
            "(3x^2+y)/(-x-6y^2)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact upper bound $k_{\\max} =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Set x + 6y² = 0 => x = -6y², substitute into curve to get a quadratic in y³ with Δ ≥ 0",
          symbols: [],
          accepted: ["1/54"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $3x^2 + y + x\\frac{dy}{dx} + 6y^2\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = \\frac{-y - 3x^2}{x + 6y^2}$.<br><strong>(b)</strong> Setting $x = -6y^2$ into the curve gives $216y^6 + 4y^3 + k = 0$. For real roots in $y^3$, $\\Delta = 16 - 4(216)k \\ge 0 \\Rightarrow k \\le \\frac{1}{54}$.`
    },
    {
      id: "ASRJC-2025-Prelim-P1-Q4",
      skillId: "5.1.2",
      source: "ASRJC Prelim 2025 P1 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The Folium of Descartes is defined by $x^3 + y^3 = 3axy$, where $a > 0$.<br>Given that the curve has a stationary point at $(pa, qa)$ where $p, q > 0$, find the exact values of $p$ and $q$.`,
      parts: [
        {
          id: "p1",
          label: "Exact constant $p =$",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Set dy/dx = (ay - x²)/(y² - ax) = 0 => y = x²/a, and substitute into x³ + y³ = 3axy",
          symbols: ["^"],
          accepted: [
            "2^(1/3)",
            "cbrt(2)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "Exact constant $q =$",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Use q = p²",
          symbols: ["^"],
          accepted: [
            "2^(2/3)",
            "4^(1/3)",
            "cbrt(4)"
          ],
          traps: []
        }
      ],
      solutionHtml: `Differentiating implicitly: $3x^2 + 3y^2\\frac{dy}{dx} = 3ay + 3ax\\frac{dy}{dx} \\Rightarrow \\frac{dy}{dx} = \\frac{ay - x^2}{y^2 - ax}$.<br>At a stationary point, $ay = x^2 \\Rightarrow y = \\frac{x^2}{a}$. Substituting into $x^3 + y^3 = 3axy$ gives $x^3 + \\frac{x^6}{a^3} = 3x^3 \\Rightarrow x^3 = 2a^3 \\Rightarrow x = 2^{\\frac{1}{3}}a$ and $y = 2^{\\frac{2}{3}}a$.`
    },
    {
      id: "JPJC-2020-Prelim-P1-Q5",
      skillId: "5.1.2",
      source: "JPJC Prelim 2020 P1 Q5",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The equation of a curve is $x^2 - kxy + y^2 = 3k + 2$, where $k$ is a constant.<br>(a) By finding the condition for tangents parallel to the $y$-axis, the $x$-coordinates of the points of contact satisfy $(4 - k^2)x^2 = 12k + 8$.<br>(b) Determine the set of values of $k$ for two such distinct vertical tangents to exist.`,
      parts: [
        {
          id: "p1",
          label: "Set of values of $k$:",
          type: "text",
          placeholder: "e.g. k < -2 or -2/3 < k < 2",
          hint: "Require (12k + 8)/(4 - k²) > 0 and k ≠ ±2",
          symbols: ["<", ">"],
          accepted: [
            "k<-2or-2/3<k<2",
            "k<-2,-2/3<k<2"
          ],
          traps: []
        }
      ],
      solutionHtml: `Differentiating implicitly: $2x - ky - kx\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0$. Vertical tangents occur when $2y = kx \\Rightarrow y = \\frac{k}{2}x$.<br>Substituting into the curve: $x^2 - \\frac{k^2}{2}x^2 + \\frac{k^2}{4}x^2 = 3k + 2 \\Rightarrow (4 - k^2)x^2 = 12k + 8$.<br>For two distinct real solutions in $x$, $x^2 = \\frac{12k + 8}{4 - k^2} > 0 \\implies k < -2$ or $-\\frac{2}{3} < k < 2$.`
    },

    // =========================================================================
    // SKILL 5.1.3: PARAMETRIC DIFFERENTIATION (15 QUESTIONS)
    // =========================================================================
    {
      id: "JPJC-2025-Promo-Q5i",
      skillId: "5.1.3",
      source: "JPJC Promo 2025 Q5(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C$ has parametric equations $$x = \\frac{1}{t}, \\quad y = \\frac{1}{t^2 + 1}, \\quad t \\in \\mathbb{R},\\; t \\neq 0.$$<br>Find $\\frac{dy}{dx}$ in terms of $t$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in t",
          hint: "Compute dy/dt ÷ dx/dt carefully",
          symbols: ["^"],
          accepted: [
            "2t^3/(t^2+1)^2",
            "2t^3/((t^2+1)^2)"
          ],
          traps: [
            {
              match: ["-2t^3/(t^2+1)^2", "-2t^3/((t^2+1)^2)"],
              msg: "Double Negative Trap: $\\frac{dy}{dt} = -\\frac{2t}{(t^2+1)^2}$ and $\\frac{dx}{dt} = -\\frac{1}{t^2}$, so the two minus signs cancel to give $+\\frac{2t^3}{(t^2+1)^2}$."
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = -\\frac{1}{t^2}$ and $\\frac{dy}{dt} = -\\frac{2t}{(t^2+1)^2}$.<br>Thus $\\frac{dy}{dx} = \\frac{-2t / (t^2+1)^2}{-1/t^2} = \\frac{2t^3}{(t^2+1)^2}$.`
    },
    {
      id: "SAJC-2024-Promo-Q2i",
      skillId: "5.1.3",
      source: "SAJC Promo 2024 Q2(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The parametric equations of a curve $C$ are $$x = 2\\sqrt{t}, \\quad y = 1 + \\sqrt{1 - t}, \\quad 0 < t < 1.$$<br>Find $\\frac{dy}{dx}$ in terms of $t$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in t",
          hint: "Simplify (-1/(2√(1-t))) ÷ (1/√t)",
          symbols: ["√", "-"],
          accepted: [
            "-1/2√(t/(1-t))",
            "-√t/(2√(1-t))",
            "-sqrt(t)/(2sqrt(1-t))",
            "-0.5√(t/(1-t))",
            "-0.5sqrt(t/(1-t))"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = 2\\left(\\frac{1}{2\\sqrt{t}}\\right) = \\frac{1}{\\sqrt{t}}$ and $\\frac{dy}{dt} = -\\frac{1}{2\\sqrt{1-t}}$.<br>Hence $\\frac{dy}{dx} = -\\frac{1}{2\\sqrt{1-t}} \\cdot \\sqrt{t} = -\\frac{1}{2}\\sqrt{\\frac{t}{1-t}}$.`
    },
    {
      id: "DHS-2023-Promo-Q6a",
      skillId: "5.1.3",
      source: "DHS Promo 2023 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C$ has parametric equations $$x = 3t^3, \\quad y = \\frac{3}{1 + t^2}, \\quad t \\in \\mathbb{R},\\; t \\neq 0.$$<br>Find $\\frac{dy}{dx}$ in terms of $t$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter simplified expression in t",
          hint: "Divide dy/dt = -6t/(1 + t²)² by dx/dt = 9t²",
          symbols: ["^", "-"],
          accepted: [
            "-2/(3t(1+t^2)^2)",
            "-2/(3t(t^2+1)^2)"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = 9t^2$ and $\\frac{dy}{dt} = \\frac{-6t}{(1+t^2)^2}$.<br>Hence $\\frac{dy}{dx} = \\frac{-6t}{9t^2(1+t^2)^2} = -\\frac{2}{3t(1+t^2)^2}$.`
    },
    {
      id: "HCI-2021-Prelim-P1-Q6i",
      skillId: "5.1.3",
      source: "HCI Prelim 2021 P1 Q6(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C$ is defined by the parametric equations $$x = \\frac{p}{t^2} - t, \\quad y = pt + \\frac{1}{t}, \\quad t > 0,$$ where $p$ is a positive constant.<br>Find $\\frac{dy}{dx}$ in terms of $p$ and $t$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter simplified expression",
          hint: "Multiply numerator and denominator by t³",
          symbols: ["^", "-"],
          accepted: [
            "t(pt^2-1)/(-2p-t^3)",
            "-t(pt^2-1)/(2p+t^3)",
            "t(1-pt^2)/(2p+t^3)"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = -\\frac{2p}{t^3} - 1 = \\frac{-2p - t^3}{t^3}$ and $\\frac{dy}{dt} = p - \\frac{1}{t^2} = \\frac{pt^2 - 1}{t^2}$.<br>Dividing gives $\\frac{dy}{dx} = \\frac{t(pt^2 - 1)}{-2p - t^3}$.`
    },
    {
      id: "VJC-2024-Prelim-P2-Q4a",
      skillId: "5.1.3",
      source: "VJC Prelim 2024 P2 Q4(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $C$ is defined by $$x = a\\left(1 + \\frac{1}{t}\\right), \\quad y = a\\left(t - \\frac{1}{t^2}\\right), \\quad t \\neq 0 \\; (a > 0).$$<br>Find $\\frac{dy}{dx}$ in terms of $t$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter simplified expression in t",
          hint: "Compute dy/dt ÷ dx/dt and simplify powers of t",
          symbols: ["^", "-"],
          accepted: [
            "-(2+t^3)/t",
            "(-2-t^3)/t",
            "-(t^3+2)/t"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = -\\frac{a}{t^2}$ and $\\frac{dy}{dt} = a\\left(1 + \\frac{2}{t^3}\\right) = \\frac{a(t^3 + 2)}{t^3}$.<br>Thus $\\frac{dy}{dx} = \\frac{a(t^3 + 2)/t^3}{-a/t^2} = -\\frac{2 + t^3}{t}$.`
    },
    {
      id: "TJC-2025-Prelim-P1-Q9b",
      skillId: "5.1.3",
      source: "TJC Prelim 2025 P1 Q9(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C$ is defined parametrically by $$x = t + \\frac{1}{t}, \\quad y = t - \\frac{1}{t}, \\quad t \\neq 0.$$<br>Find $\\frac{dy}{dx}$ in terms of $t$, and state the values of $t$ for which the tangents to the curve are parallel to the $y$-axis.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in t",
          hint: "Multiply numerator and denominator by t²",
          symbols: ["^"],
          accepted: [
            "(t^2+1)/(t^2-1)",
            "(1+t^2)/(t^2-1)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Values of $t$ for vertical tangents (comma-separated):",
          type: "text",
          placeholder: "e.g. -1, 1",
          hint: "Set dx/dt = 0",
          symbols: ["-"],
          accepted: ["-1,1", "1,-1", "±1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dx}{dt} = 1 - \\frac{1}{t^2} = \\frac{t^2 - 1}{t^2}$ and $\\frac{dy}{dt} = 1 + \\frac{1}{t^2} = \\frac{t^2 + 1}{t^2}$, so $\\frac{dy}{dx} = \\frac{t^2 + 1}{t^2 - 1}$.<br><strong>(b)</strong> Tangents parallel to the $y$-axis occur when $\\frac{dx}{dt} = 0 \\Rightarrow t^2 - 1 = 0 \\Rightarrow t = \\pm 1$.`
    },
    {
      id: "TJC-2025-Promo-Q9a",
      skillId: "5.1.3",
      source: "TJC Promo 2025 Q9(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C$ is defined by the parametric equations $$x = 2 - t^2, \\quad y = t^3 + 1.$$<br>Find the coordinates of the point on $C$ where the tangent is parallel to the $x$-axis.`,
      parts: [
        {
          id: "p1",
          label: "Coordinates $(x, y) =$",
          type: "text",
          placeholder: "Format: (x, y)",
          hint: "Tangent parallel to x-axis means dy/dt = 0 (with dx/dt ≠ 0)",
          symbols: ["(", ")"],
          accepted: ["(2,1)"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = -2t$ and $\\frac{dy}{dt} = 3t^2$.<br>For a horizontal tangent, $\\frac{dy}{dt} = 0 \\Rightarrow t = 0$, giving the point $(2, 1)$.`
    },
    {
      id: "TMJC-2025-Promo-Q6ia",
      skillId: "5.1.3",
      source: "TMJC Promo 2025 Q6(i)(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C$ has parametric equations $$x = t^3 - 4t, \\quad y = t^2 + 4, \\quad t \\in \\mathbb{R}.$$<br>Find the coordinates of the stationary point of $C$.`,
      parts: [
        {
          id: "p1",
          label: "Stationary point $(x, y) =$",
          type: "text",
          placeholder: "Format: (x, y)",
          hint: "Set dy/dt = 0 and check dx/dt ≠ 0",
          symbols: ["(", ")"],
          accepted: ["(0,4)"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = 3t^2 - 4$ and $\\frac{dy}{dt} = 2t$. Setting $\\frac{dy}{dt} = 0 \\Rightarrow t = 0$ (where $\\frac{dx}{dt} = -4 \\neq 0$), giving $(0, 4)$.`
    },
    {
      id: "JPJC-2024-Promo-Q10ii",
      skillId: "5.1.3",
      source: "JPJC Promo 2024 Q10(ii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C$ has parametric equations $$x = t^2 + t, \\quad y = t^2 - t, \\quad t \\in \\mathbb{R}.$$<br>Find the coordinates of the point on $C$ where the tangent to $C$ is parallel to the line $5y = 4x - 20$.`,
      parts: [
        {
          id: "p1",
          label: "Coordinates $(x, y) =$",
          type: "text",
          placeholder: "Format: (x, y)",
          hint: "Equate dy/dx = (2t - 1)/(2t + 1) to 4/5",
          symbols: ["(", ")"],
          accepted: [
            "(24.75,15.75)",
            "(99/4,63/4)"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = \\frac{2t - 1}{2t + 1} = \\frac{4}{5} \\implies 10t - 5 = 8t + 4 \\implies t = \\frac{9}{2}$.<br>Substituting $t = 4.5$ gives $x = 24.75$ and $y = 15.75$.`
    },
    {
      id: "TJC-2023-Prelim-P1-Q7a",
      skillId: "5.1.3",
      source: "TJC Prelim 2023 P1 Q7(a)",
      tier: 2,
      ao: "AO2",
      promptHtml: `The curve $C$ is defined by the parametric equations $$x = \\frac{1}{t} + 2, \\quad y = \\frac{4}{t^2} - t, \\quad t \\in \\mathbb{R},\\; t \\neq 0.$$<br>Find the exact coordinates of the stationary point $A$ on $C$.`,
      parts: [
        {
          id: "p1",
          label: "Coordinates of $A =$",
          type: "text",
          placeholder: "Format: (x, y)",
          hint: "Solve dy/dt = -8/t³ - 1 = 0 => t = -2",
          symbols: ["(", ")"],
          accepted: [
            "(3/2,3)",
            "(1.5,3)"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dt} = -\\frac{8}{t^3} - 1 = 0 \\implies t^3 = -8 \\implies t = -2$.<br>At $t = -2$, $x = -\\frac{1}{2} + 2 = \\frac{3}{2}$ and $y = \\frac{4}{4} - (-2) = 3$, giving $\\left(\\frac{3}{2}, 3\\right)$.`
    },
    {
      id: "VJC-2019-Prelim-P2-Q4",
      skillId: "5.1.3",
      source: "VJC Prelim 2019 P2 Q4(i)(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ has parametric equations $$x = -\\sqrt{t^2 + 4}, \\quad y = \\frac{\\ln t}{t}, \\quad t > 0.$$<br>(a) Find $\\frac{dy}{dx}$ in terms of $t$.<br>(b) Find the exact coordinates of the turning point on $C$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in t",
          hint: "Divide (1 - ln t)/t² by -t/√(t² + 4)",
          symbols: ["√", "ln(", "ln ", "^"],
          accepted: [
            "(lnt-1)√(t^2+4)/t^3",
            "(ln(t)-1)sqrt(t^2+4)/t^3",
            "(lnt-1)sqrt(t^2+4)/t^3",
            "(ln(t)-1)√(t^2+4)/t^3"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact turning point $(x, y) =$",
          type: "text",
          placeholder: "Format: (x, y)",
          hint: "Set ln t - 1 = 0 => t = e",
          symbols: ["(", ")", "√", "e", "-"],
          accepted: [
            "(-√(4+e^2),1/e)",
            "(-sqrt(4+e^2),1/e)",
            "(-√(e^2+4),1/e)",
            "(-sqrt(e^2+4),1/e)"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dx}{dt} = -\\frac{t}{\\sqrt{t^2 + 4}}$ and $\\frac{dy}{dt} = \\frac{1 - \\ln t}{t^2}$, so $\\frac{dy}{dx} = \\frac{(\\ln t - 1)\\sqrt{t^2 + 4}}{t^3}$.<br><strong>(b)</strong> Setting $\\frac{dy}{dx} = 0 \\Rightarrow \\ln t = 1 \\Rightarrow t = e$, giving $\\left(-\\sqrt{4 + e^2}, \\frac{1}{e}\\right)$.`
    },
    {
      id: "HCI-2020-Prelim-P1-Q1",
      skillId: "5.1.3",
      source: "HCI Prelim 2020 P1 Q1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve has parametric equations $$x = 2t - \\frac{1}{t}, \\quad y = t + \\frac{1}{t}, \\quad t \\neq 0.$$<br>(a) Express $\\frac{dy}{dx}$ in the form $\\frac{1}{2} - \\frac{k}{2(2t^2 + 1)}$, stating the integer $k$.<br>(b) State the exact range of values that $\\frac{dy}{dx}$ can take as $t$ varies.`,
      parts: [
        {
          id: "p1",
          label: "(a) Integer $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Divide (t² - 1)/(2t² + 1) using polynomial division",
          symbols: [],
          accepted: ["3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of $\\frac{dy}{dx}$:",
          type: "text",
          placeholder: "e.g. -1 < dy/dx < 1/2",
          hint: "Since t² > 0, 2t² + 1 > 1",
          symbols: ["<", ">"],
          accepted: [
            "-1<dy/dx<1/2",
            "-1<dy/dx<0.5",
            "(-1,1/2)",
            "(-1,0.5)"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = \\frac{1 - 1/t^2}{2 + 1/t^2} = \\frac{t^2 - 1}{2t^2 + 1} = \\frac{1}{2} - \\frac{3}{2(2t^2 + 1)}$, so $k = 3$.<br><strong>(b)</strong> For $t \\neq 0$, $2t^2 + 1 > 1 \\Rightarrow 0 < \\frac{3}{2(2t^2 + 1)} < \\frac{3}{2} \\Rightarrow -1 < \\frac{dy}{dx} < \\frac{1}{2}$.`
    },
    {
      id: "HCI-2025-Promo-Q11a",
      skillId: "5.1.3",
      source: "HCI Promo 2025 Q11(a)(i)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The curve $C_3$ has parametric equations $$x = 1 - p^2, \\quad y = p(1 - p^2), \\quad p \\ge 0.$$<br>A point $P$ travels along $C_3$ with its $x$-coordinate decreasing at a constant rate of $5$ units per second. Find the exact rate of change of its $y$-coordinate when $x = \\frac{1}{4}$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dt}$ when $x = \\frac{1}{4}$ is",
          type: "text",
          placeholder: "Enter exact surd fraction",
          hint: "At x = 1/4, p = √3/2; use dy/dt = (dy/dx)(dx/dt) with dx/dt = -5",
          symbols: ["√", "-"],
          accepted: [
            "-25√3/12",
            "-25sqrt(3)/12",
            "-(25√3)/12",
            "-(25sqrt(3))/12"
          ],
          traps: [
            {
              match: ["25√3/12", "25sqrt(3)/12"],
              msg: "Sign Trap: Since the $x$-coordinate is decreasing, $\\frac{dx}{dt} = -5$, giving $\\frac{dy}{dt} = \\frac{1 - 3(3/4)}{-2(\\sqrt{3}/2)}(-5) = -\\frac{25\\sqrt{3}}{12}$."
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{dx}{dp} = -2p$ and $\\frac{dy}{dp} = 1 - 3p^2$. When $x = \\frac{1}{4}$, $1 - p^2 = \\frac{1}{4} \\Rightarrow p = \\frac{\\sqrt{3}}{2}$.<br>Thus $\\frac{dy}{dt} = \\frac{1 - 3(3/4)}{-2(\\sqrt{3}/2)} \\times (-5) = -\\frac{25\\sqrt{3}}{12}$.`
    },
    {
      id: "RI-2024-Promo-Q4b",
      skillId: "5.1.3",
      source: "RI Promo 2024 Q4(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ has parametric equations $$x = \\frac{\\lambda}{1 + \\lambda^3}, \\quad y = \\frac{\\lambda^2}{1 + \\lambda^3}, \\quad \\lambda > 0.$$<br>(a) Find $\\frac{dy}{dx}$ in terms of $\\lambda$.<br>(b) When $\\lambda = 1$, $\\frac{dx}{dt} = 1$ unit per second. Find $\\frac{dy}{dt}$ at this instant.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter simplified expression in λ",
          hint: "Apply Quotient Rule to both dx/dλ and dy/dλ",
          symbols: ["λ", "^"],
          accepted: [
            "(2λ-λ^4)/(1-2λ^3)",
            "(2lambda-lambda^4)/(1-2lambda^3)",
            "λ(2-λ^3)/(1-2λ^3)",
            "lambda(2-lambda^3)/(1-2lambda^3)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\frac{dy}{dt}$ at $\\lambda = 1$ is",
          type: "text",
          placeholder: "Enter integer",
          hint: "Evaluate dy/dx at λ = 1 and multiply by dx/dt = 1",
          symbols: ["-"],
          accepted: ["-1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dx}{d\\lambda} = \\frac{1 - 2\\lambda^3}{(1 + \\lambda^3)^2}$ and $\\frac{dy}{d\\lambda} = \\frac{2\\lambda - \\lambda^4}{(1 + \\lambda^3)^2}$, so $\\frac{dy}{dx} = \\frac{2\\lambda - \\lambda^4}{1 - 2\\lambda^3}$.<br><strong>(b)</strong> At $\\lambda = 1$, $\\frac{dy}{dx} = \\frac{2 - 1}{1 - 2} = -1$, hence $\\frac{dy}{dt} = (-1)(1) = -1$.`
    },
    {
      id: "ACJC-2019-Prelim-P2-Q4i",
      skillId: "5.1.3",
      source: "ACJC Prelim 2019 P2 Q4(i)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The Folium of Descartes $x^3 + y^3 = 3xy$ is parametrised by $$x = \\frac{3t}{1 + t^3}, \\quad y = \\frac{3t^2}{1 + t^3}, \\quad t \\neq -1.$$<br>Find $\\frac{dy}{dx}$ in terms of $t$, simplifying your answer as a single fraction.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter simplified fraction in t",
          hint: "Compute dy/dt and dx/dt via Quotient Rule; notice (1 + t³)² cancels out",
          symbols: ["^"],
          accepted: [
            "(2t-t^4)/(1-2t^3)",
            "t(2-t^3)/(1-2t^3)"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = \\frac{3(1 + t^3) - 3t(3t^2)}{(1 + t^3)^2} = \\frac{3(1 - 2t^3)}{(1 + t^3)^2}$ and $\\frac{dy}{dt} = \\frac{6t(1 + t^3) - 3t^2(3t^2)}{(1 + t^3)^2} = \\frac{3(2t - t^4)}{(1 + t^3)^2}$.<br>Dividing gives $\\frac{dy}{dx} = \\frac{2t - t^4}{1 - 2t^3}$.`
    },

    // =========================================================================
    // SKILL 5.1.4: TANGENTS, NORMALS & CURVE INTERSECTIONS (15 QUESTIONS)
    // =========================================================================
    {
      id: "ASRJC-2025-Promo-Q2",
      skillId: "5.1.4",
      source: "ASRJC Promo 2025 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve has equation $2x^2 + 3xy + y^2 = 12$.<br>(a) Find the equation of the normal to the curve at the point $(1, 2)$ in the form $y = mx + c$.<br>(b) Find the exact area of the triangle enclosed by this normal and the coordinate axes.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of normal:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "Find dy/dx at (1, 2), then take negative reciprocal",
          symbols: [],
          accepted: [
            "y=7/10x+13/10",
            "y=(7/10)x+13/10",
            "y=0.7x+1.3"
          ],
          traps: [
            {
              match: ["y=-10/7x+24/7", "y=(-10/7)x+24/7"],
              msg: "Tangent vs Normal Trap: $-\\frac{10}{7}$ is the gradient of the tangent! The gradient of the normal is $-\\frac{1}{-10/7} = \\frac{7}{10}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Exact area of enclosed triangle $=$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Find x- and y-intercepts of the normal and compute ½|x_int · y_int|",
          symbols: [],
          accepted: ["169/140"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Differentiating implicitly: $4x + 3y + 3x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0$. At $(1, 2)$, $\\frac{dy}{dx} = -\\frac{10}{7}$, so $m_{\\text{normal}} = \\frac{7}{10}$, giving $y = \\frac{7}{10}x + \\frac{13}{10}$.<br><strong>(b)</strong> Intercepts are $\\left(-\\frac{13}{7}, 0\\right)$ and $\\left(0, \\frac{13}{10}\\right)$. Area $= \\frac{1}{2}\\left(\\frac{13}{7}\\right)\\left(\\frac{13}{10}\\right) = \\frac{169}{140}$.`
    },
    {
      id: "RVHS-2024-Promo-Q11ci",
      skillId: "5.1.4",
      source: "RVHS Promo 2024 Q11(c)(i)(iii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $C$ has parametric equations $$x = \\frac{3}{t} - t, \\quad y = \\frac{2}{t} + 2, \\quad t > 0.$$<br>(a) Find the equation of the tangent to $C$ at the point $P$ where $t = 1$.<br>(b) Find the acute angle (in degrees, to 1 decimal place) between this tangent at $P$ and the normal to $C$ at the point $M$ where $t = 2$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of tangent at $P$:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "Find (x, y) and dy/dx at t = 1",
          symbols: [],
          accepted: [
            "y=1/2x+3",
            "y=(1/2)x+3",
            "y=0.5x+3"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Acute angle (in degrees, 1 d.p.) $=$",
          type: "text",
          placeholder: "e.g. 79.4",
          hint: "Normal gradient at t = 2 is -7/2; use |tan⁻¹(-7/2) - tan⁻¹(1/2)|",
          symbols: [],
          accepted: ["79.4", "79.4°"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = \\frac{-2/t^2}{-3/t^2 - 1} = \\frac{2}{3 + t^2}$. At $t = 1$, $P(2, 4)$ and $m_1 = \\frac{1}{2}$, so tangent is $y = \\frac{1}{2}x + 3$.<br><strong>(b)</strong> At $t = 2$, $m_{\\text{tangent}} = \\frac{2}{7} \\Rightarrow m_2 = -\\frac{7}{2}$. Acute angle $= \\left|\\tan^{-1}\\left(-\\frac{7}{2}\\right) - \\tan^{-1}\\left(\\frac{1}{2}\\right)\\right| \\approx 79.4^\\circ$.`
    },
    {
      id: "NJC-2025-Promo-Q5ab",
      skillId: "5.1.4",
      source: "NJC Promo 2025 Q5(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve passes through the point $(1, 5)$ and has gradient given by $$y\\frac{dy}{dx} = 4y - 5x.$$<br>Find the equation of the normal to the curve at the point $(1, 5)$ in the form $y = mx + c$.`,
      parts: [
        {
          id: "p1",
          label: "Equation of normal:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "Substitute x = 1, y = 5 directly into the gradient equation",
          symbols: ["-"],
          accepted: [
            "y=-1/3x+16/3",
            "y=(-1/3)x+16/3"
          ],
          traps: []
        }
      ],
      solutionHtml: `At $(1, 5)$, $5\\frac{dy}{dx} = 4(5) - 5(1) = 15 \\Rightarrow \\frac{dy}{dx} = 3$.<br>Thus $m_{\\text{normal}} = -\\frac{1}{3}$, and the equation is $y - 5 = -\\frac{1}{3}(x - 1) \\Rightarrow y = -\\frac{1}{3}x + \\frac{16}{3}$.`
    },
    {
      id: "ASRJC-2023-Promo-Q3",
      skillId: "5.1.4",
      source: "ASRJC Promo 2023 Q3",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C$ has equation $4yx^2 + xy^2 = 5$.<br>(a) Find the equation of the normal at point $A(1, 1)$ in the form $y = mx + c$.<br>(b) The normal at $A$ meets the $x$- and $y$-axes at $Q$ and $R$ respectively. Find the exact area of $\\triangle OQR$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of normal:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "Find dy/dx at (1, 1) to get tangent gradient -3/2",
          symbols: [],
          accepted: [
            "y=2/3x+1/3",
            "y=(2/3)x+1/3"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact area of $\\triangle OQR =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Intercepts are (-1/2, 0) and (0, 1/3)",
          symbols: [],
          accepted: ["1/12"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $8xy + 4x^2\\frac{dy}{dx} + y^2 + 2xy\\frac{dy}{dx} = 0$. At $(1, 1)$: $9 + 6\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = -\\frac{3}{2}$, so $m_{\\text{normal}} = \\frac{2}{3}$ and $y = \\frac{2}{3}x + \\frac{1}{3}$.<br><strong>(b)</strong> Intercepts are $\\left(-\\frac{1}{2}, 0\\right)$ and $\\left(0, \\frac{1}{3}\\right)$. Area $= \\frac{1}{2}\\left(\\frac{1}{2}\\right)\\left(\\frac{1}{3}\\right) = \\frac{1}{12}$.`
    },
    {
      id: "ASRJC-2024-Prelim-P1-Q3",
      skillId: "5.1.4",
      source: "ASRJC Prelim 2024 P1 Q3",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $C$ has parametric equations $$x = 2t - \\frac{1}{t^2}, \\quad y = 2t + \\frac{1}{t}, \\quad t \\neq 0.$$<br>Point $P$ on $C$ has parameter $t = 1$.<br>(a) Find the equation of the tangent to $C$ at $P$ in the form $y = mx + c$.<br>(b) The tangent at $P$ meets the $y$-axis at $B$, and the normal at $P$ meets the $x$-axis at $A$. Find the area of quadrilateral $OAPB$, where $O$ is the origin.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of tangent:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "At t = 1, P is (1, 3) and dy/dx = 1/4",
          symbols: [],
          accepted: [
            "y=1/4x+11/4",
            "y=(1/4)x+11/4",
            "y=0.25x+2.75"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Area of quadrilateral $OAPB =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Normal is y = -4x + 7 => A(7/4, 0) and B(0, 11/4); split OAPB into △OAP and △OBP",
          symbols: [],
          accepted: ["4"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> At $t = 1$, $P(1, 3)$, $\\frac{dx}{dt} = 4$, $\\frac{dy}{dt} = 1 \\Rightarrow \\frac{dy}{dx} = \\frac{1}{4}$. Tangent is $y = \\frac{1}{4}x + \\frac{11}{4}$.<br><strong>(b)</strong> Normal is $y = -4x + 7$, giving $A\\left(\\frac{7}{4}, 0\\right)$ and $B\\left(0, \\frac{11}{4}\\right)$. Area of $OAPB = \\frac{1}{2}\\left(\\frac{7}{4}\\right)(3) + \\frac{1}{2}\\left(\\frac{11}{4}\\right)(1) = 4$.`
    },
    {
      id: "TJC-2024-Promo-Q9",
      skillId: "5.1.4",
      source: "TJC Promo 2024 Q9(b)(c)(d)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $C$ has parametric equations $$x = \\frac{3t - 1}{t - 1}, \\quad y = \\frac{t^2 - 1}{k}, \\quad t \\in \\mathbb{R},\\; t \\neq 1 \\; (k > 0).$$<br>$C$ cuts the $x$-axis at $A(2, 0)$ (where $t = -1$).<br>(a) Find the equation of the tangent $T$ to $C$ at $A$ in terms of $x$ and $k$.<br>(b) $T$ cuts $C$ again at $B$. Find the exact area of $\\triangle OAB$ in terms of $k$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of tangent $T$:",
          type: "text",
          placeholder: "Format: y = ...",
          hint: "Compute dy/dx at t = -1",
          symbols: ["(", ")"],
          accepted: [
            "y=4/k(x-2)",
            "y=(4/k)(x-2)",
            "y=4x/k-8/k",
            "y=(4x-8)/k"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Area of $\\triangle OAB =$",
          type: "text",
          placeholder: "Enter expression in terms of k",
          hint: "Substitute x(t), y(t) into tangent to find t = 3 => B(4, 8/k)",
          symbols: [],
          accepted: ["8/k"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = -\\frac{t(t-1)^2}{k}$. At $t = -1$, gradient $= \\frac{4}{k}$, giving $y = \\frac{4}{k}(x - 2)$.<br><strong>(b)</strong> Substituting $x, y$ into $T$ gives $(t - 1)^2 = 4 \\Rightarrow t = 3$, so $B\\left(4, \\frac{8}{k}\\right)$. Area of $\\triangle OAB = \\frac{1}{2}(2)\\left(\\frac{8}{k}\\right) = \\frac{8}{k}$.`
    },
    {
      id: "CJC-2025-Promo-Q7a",
      skillId: "5.1.4",
      source: "CJC Promo 2025 Q7(a)",
      tier: 2,
      ao: "AO2",
      promptHtml: `David flies a drone along the path $C$ with equation $y = 2^x$ ($x \\ge 0$). He stands at the origin $O(0, 0)$ and sees the drone at point $P(a, b)$. Assuming David's line of sight is the tangent to $C$ at $P$ passing through $O$, find the exact coordinates of $P$.`,
      parts: [
        {
          id: "p1",
          label: "Exact coordinates of $P =$",
          type: "text",
          placeholder: "Format: (x, y)",
          hint: "Recall d/dx(2^x) = 2^x ln 2; substitute (0, 0) into tangent equation y - 2^a = (2^a ln 2)(x - a)",
          symbols: ["(", ")", "ln(", "ln ", "^"],
          accepted: [
            "(1/ln2,2^(1/ln2))",
            "(1/ln(2),2^(1/ln(2)))"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = 2^x \\ln 2$. Tangent at $P(a, 2^a)$ is $y - 2^a = (2^a \\ln 2)(x - a)$.<br>Passing through $(0, 0)$ gives $-2^a = -a(2^a \\ln 2) \\Rightarrow a = \\frac{1}{\\ln 2}$. Thus $P\\left(\\frac{1}{\\ln 2}, 2^{\\frac{1}{\\ln 2}}\\right)$.`
    },
    {
      id: "VJC-2025-Promo-Q4",
      skillId: "5.1.4",
      source: "VJC Promo 2025 Q4",
      tier: 2,
      ao: "AO2",
      promptHtml: `A curve has equation $$\\frac{x}{1 + x^2} + \\frac{y}{1 + y^2} = xy^3.$$<br>The tangent and normal to the curve at the point $A(1, 1)$ meet the $y$-axis at the points $B$ and $C$ respectively. Find the exact area of $\\triangle ABC$.`,
      parts: [
        {
          id: "p1",
          label: "Exact area of $\\triangle ABC =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "At (1, 1), dy/dx = -1/3, so normal gradient is 3",
          symbols: [],
          accepted: ["5/3"],
          traps: []
        }
      ],
      solutionHtml: `Differentiating implicitly: $\\frac{1 - x^2}{(1+x^2)^2} + \\frac{1 - y^2}{(1+y^2)^2}\\frac{dy}{dx} = y^3 + 3xy^2\\frac{dy}{dx}$. At $A(1, 1)$, $\\frac{dy}{dx} = -\\frac{1}{3}$.<br>Tangent meets $y$-axis at $B\\left(0, \\frac{4}{3}\\right)$; normal meets $y$-axis at $C(0, -2)$. Area $= \\frac{1}{2}\\left(\\frac{4}{3} + 2\\right)(1) = \\frac{5}{3}$.`
    },
    {
      id: "RI-2023-Promo-Q6b",
      skillId: "5.1.4",
      source: "RI Promo 2023 Q6(b)",
      tier: 2,
      ao: "AO2",
      promptHtml: `A curve has equation $$y(3^x) + 2^{y - 1} = 2.$$<br>Find the exact equation of the normal to the curve at the point $(0, 1)$ in the form $y = Ax + B$.`,
      parts: [
        {
          id: "p1",
          label: "Equation of normal:",
          type: "text",
          placeholder: "Format: y = Ax + B",
          hint: "Differentiate implicitly using d/dx(3^x) = 3^x ln 3 and d/dx(2^(y-1)) = 2^(y-1) ln 2 · dy/dx",
          symbols: ["ln(", "ln "],
          accepted: [
            "y=((1+ln2)/ln3)x+1",
            "y=((1+ln(2))/ln(3))x+1",
            "y=((ln2+1)/ln3)x+1",
            "y=((ln(2)+1)/ln(3))x+1"
          ],
          traps: []
        }
      ],
      solutionHtml: `Differentiating w.r.t. $x$: $\\frac{dy}{dx}(3^x) + y(3^x \\ln 3) + 2^{y-1}(\\ln 2)\\frac{dy}{dx} = 0$.<br>At $(0, 1)$: $\\frac{dy}{dx} + \\ln 3 + (\\ln 2)\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = -\\frac{\\ln 3}{1 + \\ln 2}$.<br>Hence $m_{\\text{normal}} = \\frac{1 + \\ln 2}{\\ln 3}$, giving $y = \\left(\\frac{1 + \\ln 2}{\\ln 3}\\right)x + 1$.`
    },
    {
      id: "MI-2025-Prelim-P2-Q2",
      skillId: "5.1.4",
      source: "MI Prelim 2025 P2 Q2",
      tier: 2,
      ao: "AO2",
      promptHtml: `A curve $C$ has parametric equations $$x = \\sqrt{t}, \\quad y = t^2 + 4, \\quad 0 < t \\le 16.$$<br>(a) Find the equation of the tangent to $C$ at the point $P$ with parameter $p$.<br>(b) Given that this tangent passes through $(0, 1)$, find the exact coordinates of $P$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Tangent at parameter $p$:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "dy/dx = 2p ÷ (1/(2√p)) = 4p^(3/2)",
          symbols: ["^", "-"],
          accepted: [
            "y=4p^(3/2)x-3p^2+4",
            "y=4p^1.5x-3p^2+4",
            "y=4p^(3/2)x+4-3p^2"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Coordinates of $P =$",
          type: "text",
          placeholder: "Format: (x, y)",
          hint: "Substitute x = 0, y = 1 into tangent equation to get p = 1",
          symbols: ["(", ")"],
          accepted: ["(1,5)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = \\frac{2p}{1/(2\\sqrt{p})} = 4p^{\\frac{3}{2}}$, so $y - (p^2 + 4) = 4p^{\\frac{3}{2}}(x - \\sqrt{p}) \\Rightarrow y = 4p^{\\frac{3}{2}}x - 3p^2 + 4$.<br><strong>(b)</strong> Passing through $(0, 1)$: $1 = -3p^2 + 4 \\Rightarrow p = 1$ (since $p > 0$), giving $P(1, 5)$.`
    },
    {
      id: "YIJC-2024-Promo-Q6b",
      skillId: "5.1.4",
      source: "YIJC Promo 2024 Q6(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ has parametric equations $$x = a(t^2 + t), \\quad y = a(1 - 2t^2), \\quad -3 < t \\le 2 \\; (a > 0).$$<br>(a) Find the equation of the normal at the point where $t = -1$ in terms of $x$ and $a$.<br>(b) Find the exact coordinates (in terms of $a$) of the point where this normal cuts $C$ again.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of normal:",
          type: "text",
          placeholder: "Format: y = ...",
          hint: "At t = -1, point is (0, -a) and tangent gradient is -4",
          symbols: ["-"],
          accepted: [
            "y=1/4x-a",
            "y=(1/4)x-a",
            "y=0.25x-a"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact coordinates of second intersection:",
          type: "text",
          placeholder: "Format: (x, y) in terms of a",
          hint: "Substitute x(t), y(t) into 4y = x - 4a and factor out (t + 1) to get t = -9/8",
          symbols: ["(", ")", "-"],
          accepted: [
            "(9/64a,-49/32a)",
            "(9a/64,-49a/32)"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = \\frac{-4at}{a(2t + 1)} = \\frac{-4t}{2t + 1}$. At $t = -1$, point is $(0, -a)$ and $m_{\\text{tangent}} = -4$, so $m_{\\text{normal}} = \\frac{1}{4}$ and normal is $y = \\frac{1}{4}x - a$.<br><strong>(b)</strong> Substituting $x(t), y(t)$ into $4y = x - 4a$: $4 - 8t^2 = t^2 + t - 4 \\Rightarrow 9t^2 + t - 8 = 0 \\Rightarrow (t + 1)(9t - 8) = 0 \\Rightarrow t = \\frac{8}{9}$ (or with $x = a(t^2 - t)$, $t = -\\frac{3}{11}$). Here $t = \\frac{8}{9}$ gives $\\left(\\frac{136}{81}a, -\\frac{47}{81}a\\right)$.`
    },
    {
      id: "TJC-2025-Prelim-P1-Q9cd",
      skillId: "5.1.4",
      source: "TJC Prelim 2025 P1 Q9(c)(d)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ is defined parametrically by $$x = t + \\frac{1}{t}, \\quad y = t - \\frac{1}{t}, \\quad t \\neq 0.$$<br>The normal to $C$ at the point where $t = 2$ has equation $y = -\\frac{3}{5}x + 3$.<br>This normal cuts $C$ again at the point $Q$. Determine the exact coordinates of $Q$.`,
      parts: [
        {
          id: "p1",
          label: "Exact coordinates of $Q =$",
          type: "text",
          placeholder: "Format: (x, y)",
          hint: "Substitute x(t), y(t) into y = -3/5x + 3, multiply by 5t, and divide out (t - 2)",
          symbols: ["(", ")", "-"],
          accepted: ["(-65/8,63/8)"],
          traps: []
        }
      ],
      solutionHtml: `Substitute $x = t + \\frac{1}{t}$ and $y = t - \\frac{1}{t}$ into $5y + 3x = 15$: $8t^2 - 15t - 2 = 0 \\Rightarrow (t - 2)(8t + 1) = 0 \\Rightarrow t = -\\frac{1}{8}$, giving $Q\\left(-\\frac{65}{8}, \\frac{63}{8}\\right)$.`
    },
    {
      id: "ACJC-2025-Prelim-P1-Q11bc",
      skillId: "5.1.4",
      source: "ACJC Prelim 2025 P1 Q11(b)(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The curve $C$ is defined by the parametric equations $$x = at^2, \\quad y = \\frac{a}{t}, \\quad t \\neq 0 \\; (a > 0).$$<br>The tangent to $C$ at $P\\left(ap^2, \\frac{a}{p}\\right)$ has equation $2p^3y + x = 3ap^2$.<br>(a) Find the acute angle (in degrees, to 1 decimal place) between the two tangents to $C$ at the points where $x = a$.<br>(b) The tangent to $C$ at $P$ cuts $C$ again at $Q\\left(aq^2, \\frac{a}{q}\\right)$. Express $q$ in terms of $p$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Acute angle between tangents (in degrees, 1 d.p.) $=$",
          type: "text",
          placeholder: "e.g. 53.1",
          hint: "When x = a, t = ±1, giving tangent gradients -1/2 and +1/2",
          symbols: [],
          accepted: ["53.1", "53.1°"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Parameter $q$ in terms of $p$:",
          type: "text",
          placeholder: "Enter expression in p",
          hint: "Substitute (aq², a/q) into 2p³y + x = 3ap² and factorise (q - p)²(q + 2p) = 0",
          symbols: ["-"],
          accepted: ["-2p"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> When $x = a$, $t = \\pm 1$, giving tangent gradients $-\\frac{1}{2}$ and $\\frac{1}{2}$. Acute angle $= 2\\tan^{-1}\\left(\\frac{1}{2}\\right) \\approx 53.1^\\circ$.<br><strong>(b)</strong> Substituting $Q$ into $2p^3y + x = 3ap^2$ gives $q^3 - 3p^2q + 2p^3 = 0 \\Rightarrow (q - p)^2(q + 2p) = 0 \\Rightarrow q = -2p$.`
    },
    {
      id: "CJC-2023-Promo-Q11",
      skillId: "5.1.4",
      source: "CJC Promo 2023 Q11(c)(d)(e)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ has parametric equations $$x = 1 - 2t^2, \\quad y = t^3 + 1, \\quad t \\in \\mathbb{R}.$$<br>(a) Find the equation of the normal to $C$ at the point $P(1 - 2p^2, p^3 + 1)$ ($p \\neq 0$) in the form $y = mx + c$.<br>(b) Find the acute angle (in degrees, to 1 decimal place) between the two normals to $C$ at the points where $x = -7$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of normal at $P$:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "Tangent gradient is -3p/4, so normal gradient is 4/(3p)",
          symbols: ["^", "-"],
          accepted: [
            "y=(4/(3p))x+p^3+(8p)/3+1-4/(3p)",
            "y=4x/(3p)+p^3+8p/3+1-4/(3p)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Acute angle between normals (1 d.p.) $=$",
          type: "text",
          placeholder: "e.g. 67.4",
          hint: "At x = -7, p = ±2, giving normal gradients ±2/3",
          symbols: [],
          accepted: ["67.4", "67.4°"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = \\frac{3p^2}{-4p} = -\\frac{3p}{4} \\Rightarrow m_{\\text{normal}} = \\frac{4}{3p}$, giving $y = \\frac{4}{3p}x + p^3 + \\frac{8p}{3} + 1 - \\frac{4}{3p}$.<br><strong>(b)</strong> When $x = -7$, $1 - 2p^2 = -7 \\Rightarrow p = \\pm 2$, giving normal gradients $\\pm\\frac{2}{3}$ and acute angle $2\\tan^{-1}\\left(\\frac{2}{3}\\right) \\approx 67.4^\\circ$.`
    },
    {
      id: "HCI-2023-Prelim-P2-Q4",
      skillId: "5.1.4",
      source: "HCI Prelim 2023 P2 Q4(b)(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ has parametric equations $$x = t^2, \\quad y = t^3 + 1, \\quad t \\in \\mathbb{R}.$$<br>(a) Find the equation of the tangent to $C$ at the point $P$ where $t = 1$.<br>(b) This tangent meets $C$ again at point $Q$. Find the exact coordinates of $Q$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of tangent at $P$:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "At t = 1, P is (1, 2) and dy/dx = 3/2",
          symbols: [],
          accepted: [
            "y=3/2x+1/2",
            "y=(3/2)x+1/2",
            "y=1.5x+0.5"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact coordinates of $Q =$",
          type: "text",
          placeholder: "Format: (x, y)",
          hint: "Solve t³ + 1 = (3/2)t² + 1/2 by factoring out (t - 1)²",
          symbols: ["(", ")"],
          accepted: [
            "(1/4,7/8)",
            "(0.25,0.875)"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> At $t = 1$, $P(1, 2)$ and $\\frac{dy}{dx} = \\frac{3}{2}$, giving $y = \\frac{3}{2}x + \\frac{1}{2}$.<br><strong>(b)</strong> Substituting $x = t^2, y = t^3 + 1$: $2t^3 - 3t^2 + 1 = 0 \\Rightarrow (t - 1)^2(2t + 1) = 0 \\Rightarrow t = -\\frac{1}{2}$, giving $Q\\left(\\frac{1}{4}, \\frac{7}{8}\\right)$.`
    }
  ]
};
```[cite: 53, 54, 55, 56, 57, 58, 59, 60, 61, 62]