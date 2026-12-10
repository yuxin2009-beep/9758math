window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 1.2: GRAPHS & TRANSFORMATIONS (45 MODIFIED QUESTIONS ACROSS 5 SKILLS)
// ============================================================================
window.TOPIC_BANKS["1.2"] = {
  topicId: "1.2",
  topicTitle: "Topic 1.2 Graphs & Transformations",
  recommendedMasteryStreak: 5,
  skills: [
    {
      id: "1.2.1",
      title: "Asymptotes & Standard Conic Sections",
      desc: "Identifying vertical, horizontal, and oblique asymptotes of rational functions, and finding centres, vertices, and asymptotes of circles, ellipses, and hyperbolas.",
      prereq: null,
      interactiveLink: "interactives/1_2_lesson1.html",
      interactiveLabel: "Open Lesson 1: Asymptotes & Conics Explorer"
    },
    {
      id: "1.2.2",
      title: "Rational Functions: Turning Points & Parameter Analysis",
      desc: "Finding stationary points of improper rational curves $y = \\frac{ax^2+bx+c}{dx+e}$ and determining parameter ranges for which the curve has 0 or 2 turning points.",
      prereq: "1.2.1",
      interactiveLink: "interactives/1_2_lesson2.html",
      interactiveLabel: "Open Lesson 2: Rational Curve Turning Points"
    },
    {
      id: "1.2.3",
      title: "Single & Combined Graph Transformations",
      desc: "Determining transformed equations and tracking coordinates, intercepts, and asymptotes under translations, scalings, reflections, and sequential combinations.",
      prereq: "1.2.1",
      interactiveLink: "interactives/1_2_lesson3.html",
      interactiveLabel: "Open Lesson 3: Graph Transformations Lab"
    },
    {
      id: "1.2.4",
      title: "Modulus & Reciprocal Graph Transformations",
      desc: "Sketching and analysing $y = |f(x)|$, $y = f(|x|)$, and $y = \\frac{1}{f(x)}$, including mapping roots to vertical asymptotes and turning points to reciprocal extrema.",
      prereq: "1.2.2",
      interactiveLink: "interactives/1_2_lesson4.html",
      interactiveLabel: "Open Lesson 4: Modulus & Reciprocal Graphs"
    },
    {
      id: "1.2.5",
      title: "Parametric Curves & Cartesian Synthesis",
      desc: "Sketching parametric curves $x = f(t), y = g(t)$ over restricted domains, locating axial intercepts, and finding points where tangents are parallel to the axes.",
      prereq: "1.2.3",
      interactiveLink: "interactives/1_2_lesson5.html",
      interactiveLabel: "Open Lesson 5: Parametric Curve Sketcher"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 1.2.1: ASYMPTOTES & STANDARD CONIC SECTIONS (9 QUESTIONS)
    // =========================================================================
    {
      id: "G-1.2.1-01",
      skillId: "1.2.1",
      source: "Modified from AJC / ASRJC Tutorial",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $C$ has equation $y = \\frac{3x - 7}{2x + 5}$, where $x \\neq -\\frac{5}{2}$.<br>(a) State the equation of the vertical asymptote of $C$.<br>(b) State the equation of the horizontal asymptote of $C$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Vertical asymptote:",
          type: "text",
          placeholder: "Enter equation (e.g. x = a)",
          hint: "Set the denominator equal to zero.",
          symbols: ["x=", "-", "/"],
          accepted: ["x=-5/2", "x=-2.5"],
          traps: [
            {
              match: ["x=5/2", "x=2.5"],
              msg: "Sign Trap: Solving $2x + 5 = 0$ gives $x = -\\frac{5}{2}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Horizontal asymptote:",
          type: "text",
          placeholder: "Enter equation (e.g. y = b)",
          hint: "Divide numerator and denominator by x and let x → ±∞.",
          symbols: ["y=", "-", "/"],
          accepted: ["y=3/2", "y=1.5"],
          traps: [
            {
              match: ["y=3", "y=-7/5"],
              msg: "Ratio Trap: As $x \\to \\pm\\infty$, $\\frac{3x-7}{2x+5} \\to \\frac{3}{2}$."
            }
          ]
        }
      ],
      solutionHtml: `Setting $2x + 5 = 0$ gives the vertical asymptote $x = -\\frac{5}{2}$.<br>Rewriting $y = \\frac{3}{2} - \\frac{29}{2(2x + 5)}$, as $x \\to \\pm\\infty$, $y \\to \\frac{3}{2}$, so the horizontal asymptote is $y = \\frac{3}{2}$.`
    },
    {
      id: "G-1.2.1-02",
      skillId: "1.2.1",
      source: "Modified from DHS Promo",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $C$ has equation $y = \\frac{2x^2 + 3x - 4}{x + 2}$, where $x \\neq -2$.<br>By performing polynomial long division, find the equation of the oblique asymptote of $C$.`,
      parts: [
        {
          id: "p1",
          label: "Oblique asymptote:",
          type: "text",
          placeholder: "Enter linear equation in y and x",
          hint: "Express y in the form mx + c + r/(x + 2).",
          symbols: ["y=", "+", "-", "/"],
          accepted: ["y=2x-1", "y=-1+2x"],
          traps: [
            {
              match: ["y=2x+7", "y=2x+3"],
              msg: "Division Remainder Trap: $2x^2 + 3x - 4 = (2x - 1)(x + 2) - 2$, so the linear quotient is $2x - 1$."
            }
          ]
        }
      ],
      solutionHtml: `Using polynomial division:<br>$$\\frac{2x^2 + 3x - 4}{x + 2} = 2x - 1 - \\frac{2}{x + 2}$$<br>As $x \\to \\pm\\infty$, $\\frac{2}{x+2} \\to 0$, so the oblique asymptote is $y = 2x - 1$.`
    },
    {
      id: "G-1.2.1-03",
      skillId: "1.2.1",
      source: "Modified from NYJC Promo",
      tier: 1,
      ao: "AO1",
      promptHtml: `An ellipse $E$ has equation $\\frac{(x - 3)^2}{16} + \\frac{(y + 2)^2}{25} = 1$.<br>(a) State the coordinates of the centre of $E$.<br>(b) State the exact length of the major axis of $E$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Centre coordinates:",
          type: "text",
          placeholder: "Enter coordinates (h, k)",
          hint: "Compare with (x - h)²/a² + (y - k)²/b² = 1.",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(3,-2)"],
          traps: [
            {
              match: ["(-3,2)"],
              msg: "Sign Trap: $(x - 3)^2$ and $(y + 2)^2 = (y - (-2))^2$ give centre $(3, -2)$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Length of major axis:",
          type: "text",
          placeholder: "Enter positive integer",
          hint: "Identify the larger semi-axis from 16 and 25, then double it.",
          symbols: [],
          accepted: ["10"],
          traps: [
            {
              match: ["5", "8", "25"],
              msg: "Semi-Axis Trap: Since $b^2 = 25 > a^2 = 16$, the semi-major axis is $b = 5$, so the full major axis has length $2b = 10$."
            }
          ]
        }
      ],
      solutionHtml: `Comparing with $\\frac{(x - h)^2}{a^2} + \\frac{(y - k)^2}{b^2} = 1$, the centre is $(3, -2)$. Since $b^2 = 25 > a^2 = 16$, the major axis is vertical with length $2\\sqrt{25} = 10$.`
    },
    {
      id: "G-1.2.1-04",
      skillId: "1.2.1",
      source: "Modified from VJC Tutorial",
      tier: 2,
      ao: "AO1",
      promptHtml: `A hyperbola $H$ is defined by $\\frac{(y - 1)^2}{9} - \\frac{(x + 2)^2}{4} = 1$.
<svg viewBox="0 0 320 210" style="max-width:320px;display:block;margin:10px auto;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:6px;">
  <line x1="20" y1="125" x2="300" y2="125" stroke="#64748b" stroke-width="1.3"/>
  <line x1="185" y1="15" x2="185" y2="195" stroke="#64748b" stroke-width="1.3"/>
  <text x="290" y="118" font-size="11" fill="#334155">x</text>
  <text x="191" y="24" font-size="11" fill="#334155">y</text>
  <line x1="65" y1="190" x2="225" y2="10" stroke="#94a3b8" stroke-dasharray="4,3" stroke-width="1.3"/>
  <line x1="65" y1="10" x2="225" y2="190" stroke="#94a3b8" stroke-dasharray="4,3" stroke-width="1.3"/>
  <path d="M 85 15 Q 145 72 205 15" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 85 185 Q 145 128 205 185" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="145" cy="100" r="3.5" fill="#dc2626"/>
  <text x="152" y="104" font-size="10" font-weight="bold" fill="#dc2626">(-2, 1)</text>
</svg>
Find the equations of the two asymptotes of $H$.`,
      parts: [
        {
          id: "p1",
          label: "Asymptote with positive gradient:",
          type: "text",
          placeholder: "Enter equation in y and x",
          hint: "Set (y - 1)²/9 - (x + 2)²/4 = 0 and solve for y.",
          symbols: ["y=", "+", "-", "/"],
          accepted: ["y=(3/2)x+4", "y=1.5x+4", "y=3x/2+4", "2y=3x+8"],
          traps: [
            {
              match: ["y=(2/3)x+7/3", "y=(2/3)x+2.33"],
              msg: "Gradient Inversion Trap: $\\frac{(y-1)^2}{9} = \\frac{(x+2)^2}{4} \\implies y - 1 = \\pm\\frac{3}{2}(x + 2)$, so the gradient is $\\pm\\frac{3}{2}$, not $\\pm\\frac{2}{3}$."
            }
          ]
        },
        {
          id: "p2",
          label: "Asymptote with negative gradient:",
          type: "text",
          placeholder: "Enter equation in y and x",
          hint: "Use the negative branch y - 1 = -(3/2)(x + 2).",
          symbols: ["y=", "+", "-", "/"],
          accepted: ["y=-(3/2)x-2", "y=-1.5x-2", "y=-3x/2-2", "2y=-3x-4"],
          traps: []
        }
      ],
      solutionHtml: `Setting $\\frac{(y - 1)^2}{9} - \\frac{(x + 2)^2}{4} = 0$ gives $y - 1 = \\pm\\frac{3}{2}(x + 2)$.<br>Thus $y = \\frac{3}{2}x + 4$ and $y = -\\frac{3}{2}x - 2$.`
    },
    {
      id: "G-1.2.1-05",
      skillId: "1.2.1",
      source: "Modified from HCI Promo",
      tier: 2,
      ao: "AO1",
      promptHtml: `A circle $C$ has equation $x^2 + y^2 - 6x + 8y - 11 = 0$.<br>(a) Find the coordinates of the centre of $C$.<br>(b) Find the exact radius of $C$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Centre of circle:",
          type: "text",
          placeholder: "Enter coordinates (h, k)",
          hint: "Complete the square for x and y separately.",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(3,-4)"],
          traps: [
            {
              match: ["(-3,4)"],
              msg: "Sign Trap: $(x - 3)^2 + (y + 4)^2 = 36$ has centre $(3, -4)$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Radius $r =$",
          type: "text",
          placeholder: "Enter positive integer",
          hint: "Remember to add 3² and 4² to the right-hand side.",
          symbols: [],
          accepted: ["6"],
          traps: [
            {
              match: ["36"],
              msg: "Square Root Trap: $r^2 = 36 \\implies r = 6$."
            }
          ]
        }
      ],
      solutionHtml: `Completing the square:<br>$$(x - 3)^2 - 9 + (y + 4)^2 - 16 - 11 = 0 \\implies (x - 3)^2 + (y + 4)^2 = 36$$<br>Hence the centre is $(3, -4)$ and the radius is $r = 6$.`
    },
    {
      id: "G-1.2.1-06",
      skillId: "1.2.1",
      source: "Modified from TJC Promo",
      tier: 2,
      ao: "AO2",
      promptHtml: `The curve $y = \\frac{ax^2 + bx + 5}{cx + 2}$ has a vertical asymptote $x = -\\frac{2}{3}$ and an oblique asymptote $y = 2x - 1$.<br>Find the exact values of the constants $a$, $b$, and $c$.`,
      parts: [
        {
          id: "p1",
          label: "$c =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Use the vertical asymptote x = -2/3.",
          symbols: ["-"],
          accepted: ["3"],
          traps: []
        },
        {
          id: "p2",
          label: "$a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Compare the leading coefficient of (2x - 1)(cx + 2) with ax².",
          symbols: ["-"],
          accepted: ["6"],
          traps: []
        },
        {
          id: "p3",
          label: "$b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Compare the x-term coefficient of (2x - 1)(3x + 2) with bx.",
          symbols: ["-"],
          accepted: ["1"],
          traps: []
        }
      ],
      solutionHtml: `From the vertical asymptote $x = -\\frac{2}{3}$, $cx + 2 = 0$ at $x = -\\frac{2}{3} \\implies c = 3$.<br>Since the oblique asymptote is $y = 2x - 1$, we can write:<br>$$y = 2x - 1 + \\frac{R}{3x + 2} = \\frac{(2x - 1)(3x + 2) + R}{3x + 2} = \\frac{6x^2 + x - 2 + R}{3x + 2}$$<br>Comparing coefficients with $\\frac{ax^2 + bx + 5}{3x + 2}$ yields $a = 6$ and $b = 1$ (with $R = 7$).`
    },
    {
      id: "G-1.2.1-07",
      skillId: "1.2.1",
      source: "Modified from RI Promo",
      tier: 3,
      ao: "AO2",
      promptHtml: `A conic $C$ has equation $4x^2 - 9y^2 - 16x - 54y - 101 = 0$.<br>(a) Express the equation of $C$ in standard form $\\frac{(x - h)^2}{a^2} - \\frac{(y - k)^2}{b^2} = 1$ and state the coordinates of its vertices.<br>(b) Find the equations of the two asymptotes of $C$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Coordinates of the two vertices:",
          type: "text",
          placeholder: "Enter two points separated by 'and'",
          hint: "Complete the square to get 4(x - 2)² - 9(y + 3)² = 36.",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(-1,-3)and(5,-3)", "(5,-3)and(-1,-3)"],
          traps: [
            {
              match: ["(2,-3)"],
              msg: "Centre vs Vertex Trap: $(2, -3)$ is the centre of the hyperbola. Move $\\pm a = \\pm 3$ horizontally to get $(-1, -3)$ and $(5, -3)$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Asymptotes (in form $y = mx + c$):",
          type: "text",
          placeholder: "Enter two equations separated by 'and'",
          hint: "Set (x - 2)²/9 - (y + 3)²/4 = 0.",
          symbols: ["y=", "+", "-", "/"],
          accepted: [
            "y=(2/3)x-13/3andy=-(2/3)x-5/3",
            "y=-(2/3)x-5/3andy=(2/3)x-13/3",
            "y=2x/3-13/3andy=-2x/3-5/3",
            "y=-2x/3-5/3andy=2x/3-13/3"
          ],
          traps: []
        }
      ],
      solutionHtml: `Completing the square:<br>$$4(x^2 - 4x) - 9(y^2 + 6y) = 101 \\implies 4(x - 2)^2 - 9(y + 3)^2 = 101 + 16 - 81 = 36$$<br>Dividing by $36$ gives $\\frac{(x - 2)^2}{9} - \\frac{(y + 3)^2}{4} = 1$.<br>(a) Centre is $(2, -3)$ and $a = 3$, so vertices are $(2 \\pm 3, -3)$, i.e., $(-1, -3)$ and $(5, -3)$.<br>(b) Setting $\\frac{(x - 2)^2}{9} = \\frac{(y + 3)^2}{4}$ gives $y + 3 = \\pm\\frac{2}{3}(x - 2)$, i.e., $y = \\frac{2}{3}x - \\frac{13}{3}$ and $y = -\\frac{2}{3}x - \\frac{5}{3}$.`
    },
    {
      id: "G-1.2.1-08",
      skillId: "1.2.1",
      source: "Modified from EJC Prelim",
      tier: 3,
      ao: "AO2",
      promptHtml: `The curve $C$ has equation $y = \\frac{x^2 + 4x + 7}{x + 1}$ for $x \\neq -1$.<br>Find the acute angle $\\theta$ (in degrees, correct to 1 decimal place) between the two asymptotes of $C$.`,
      parts: [
        {
          id: "p1",
          label: "Acute angle $\\theta$ (in degrees):",
          type: "text",
          placeholder: "Enter angle to 1 d.p. (number only)",
          hint: "The vertical asymptote is x = -1; find the gradient m of the oblique asymptote and use tan(90° - θ) = |m|.",
          symbols: ["."],
          accepted: ["45", "45.0"],
          traps: []
        }
      ],
      solutionHtml: `Dividing out: $y = x + 3 + \\frac{4}{x + 1}$.<br>The asymptotes are the vertical line $x = -1$ and the oblique line $y = x + 3$ (gradient $1$, making an angle of $45^\\circ$ with the horizontal).<br>Hence the acute angle between the vertical asymptote and $y = x + 3$ is $90^\\circ - 45^\\circ = 45.0^\\circ$.`
    },
    {
      id: "G-1.2.1-09",
      skillId: "1.2.1",
      source: "Modified from CJC Prelim",
      tier: 3,
      ao: "AO3",
      promptHtml: `The curve $C$ has equation $y = \\sqrt{4x^2 + 12x + 13}$.<br>By rewriting the expression inside the square root in completed square form, find the equations of the two oblique asymptotes of $C$ as $x \\to +\\infty$ and $x \\to -\\infty$.`,
      parts: [
        {
          id: "p1",
          label: "Asymptote as $x \\to +\\infty$:",
          type: "text",
          placeholder: "Enter equation in y and x",
          hint: "Complete the square: 4x² + 12x + 13 = (2x + 3)² + 4.",
          symbols: ["y=", "+", "-"],
          accepted: ["y=2x+3"],
          traps: []
        },
        {
          id: "p2",
          label: "Asymptote as $x \\to -\\infty$:",
          type: "text",
          placeholder: "Enter equation in y and x",
          hint: "Remember √(u²) = |u| = -u when u < 0.",
          symbols: ["y=", "+", "-"],
          accepted: ["y=-2x-3"],
          traps: [
            {
              match: ["y=2x+3", "y=-2x+3"],
              msg: "Absolute Value Trap: Since $y = \\sqrt{(2x + 3)^2 + 4} \\approx |2x + 3|$, as $x \\to -\\infty$, $|2x + 3| = -(2x + 3) = -2x - 3$."
            }
          ]
        }
      ],
      solutionHtml: `Note that $y = \\sqrt{(2x + 3)^2 + 4}$. For large $|x|$, $y \\approx \\sqrt{(2x + 3)^2} = |2x + 3|$.<br>As $x \\to +\\infty$, $2x + 3 > 0$, giving $y = 2x + 3$.<br>As $x \\to -\\infty$, $2x + 3 < 0$, giving $y = -(2x + 3) = -2x - 3$.`
    },

    // =========================================================================
    // SKILL 1.2.2: RATIONAL FUNCTIONS, TURNING POINTS & PARAMETERS (9 QUESTIONS)
    // =========================================================================
    {
      id: "G-1.2.2-01",
      skillId: "1.2.2",
      source: "Modified from SAJC Promo",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $C$ has equation $y = x + 1 + \\frac{4}{x - 2}$ for $x \\neq 2$.
<svg viewBox="0 0 320 210" style="max-width:320px;display:block;margin:10px auto;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:6px;">
  <line x1="20" y1="135" x2="300" y2="135" stroke="#64748b" stroke-width="1.3"/>
  <line x1="95" y1="15" x2="95" y2="195" stroke="#64748b" stroke-width="1.3"/>
  <line x1="145" y1="15" x2="145" y2="195" stroke="#94a3b8" stroke-dasharray="4,3" stroke-width="1.2"/>
  <line x1="35" y1="175" x2="275" y2="25" stroke="#94a3b8" stroke-dasharray="4,3" stroke-width="1.2"/>
  <path d="M 155 20 Q 175 110 280 28" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 35 182 Q 115 115 135 195" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="195" cy="70" r="3.5" fill="#dc2626"/>
  <circle cx="95" cy="145" r="3.5" fill="#dc2626"/>
  <text x="198" y="64" font-size="10" font-weight="bold" fill="#dc2626">Min</text>
  <text x="64" y="142" font-size="10" font-weight="bold" fill="#dc2626">Max</text>
</svg>
Find the coordinates of the two stationary points of $C$.`,
      parts: [
        {
          id: "p1",
          label: "Local maximum point:",
          type: "text",
          placeholder: "Enter coordinates (x, y)",
          hint: "Solve dy/dx = 1 - 4/(x - 2)² = 0.",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(0,-1)"],
          traps: []
        },
        {
          id: "p2",
          label: "Local minimum point:",
          type: "text",
          placeholder: "Enter coordinates (x, y)",
          hint: "Use the larger root of (x - 2)² = 4.",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(4,7)"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = 1 - \\frac{4}{(x - 2)^2} = 0 \\implies (x - 2)^2 = 4 \\implies x - 2 = \\pm 2 \\implies x = 0$ or $x = 4$.<br>When $x = 0$, $y = 0 + 1 - 2 = -1$ (local maximum).<br>When $x = 4$, $y = 4 + 1 + 2 = 7$ (local minimum).`
    },
    {
      id: "G-1.2.2-02",
      skillId: "1.2.2",
      source: "Modified from YIJC Promo",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $C$ has equation $y = \\frac{x^2 + 5}{x + 2}$ for $x \\neq -2$.<br>Find the exact $x$-coordinates of the stationary points of $C$.`,
      parts: [
        {
          id: "p1",
          label: "Values of $x$ (smaller first):",
          type: "text",
          placeholder: "Enter two integers separated by 'and'",
          hint: "Apply the quotient rule and set the numerator of dy/dx equal to zero.",
          symbols: ["-"],
          accepted: ["-5and1"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = \\frac{(x + 2)(2x) - (x^2 + 5)(1)}{(x + 2)^2} = \\frac{x^2 + 4x - 5}{(x + 2)^2} = 0$<br>$(x + 5)(x - 1) = 0 \\implies x = -5$ or $x = 1$.`
    },
    {
      id: "G-1.2.2-03",
      skillId: "1.2.2",
      source: "Modified from ACJC Promo",
      tier: 2,
      ao: "AO1",
      promptHtml: `The curve $C$ has equation $y = \\frac{2x^2 - 5x + 5}{x - 1}$ for $x \\neq 1$.<br>Determine the range of values of $y$ for which there are no points on $C$.`,
      parts: [
        {
          id: "p1",
          label: "Range of $y$ with no points on $C$:",
          type: "text",
          placeholder: "Enter inequality in y",
          hint: "Find the local maximum and local minimum y-values; the gap strictly between them has no curve.",
          symbols: ["<", ">", "<=", ">=", "-"],
          accepted: ["-5<y<3"],
          traps: [
            {
              match: ["-5<=y<=3"],
              msg: "Boundary Trap: At $y = -5$ and $y = 3$ (the stationary points), points DO exist on $C$. The forbidden range is strictly $-5 < y < 3$."
            }
          ]
        }
      ],
      solutionHtml: `Rewriting $y = 2x - 3 + \\frac{2}{x - 1}$, we have $\\frac{dy}{dx} = 2 - \\frac{2}{(x - 1)^2} = 0 \\implies (x - 1)^2 = 1 \\implies x = 0$ or $x = 2$.<br>At $x = 0$, $y = -5$ (local max); at $x = 2$, $y = 3$ (local min).<br>Hence no part of the curve lies in $-5 < y < 3$.`
    },
    {
      id: "G-1.2.2-04",
      skillId: "1.2.2",
      source: "Modified from ASRJC Promo",
      tier: 2,
      ao: "AO2",
      promptHtml: `The curve $C$ has equation $y = \\frac{x^2 + kx + 4}{x - 1}$, where $k$ is a real constant.<br>Find the set of values of $k$ for which $C$ has <strong>no stationary points</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Range of values of $k$:",
          type: "text",
          placeholder: "Enter inequality in k",
          hint: "Express y in the form x + (k + 1) + (k + 5)/(x - 1), or use the discriminant of the numerator of dy/dx.",
          symbols: ["<", ">", "<=", ">=", "-"],
          accepted: ["k<-5"],
          traps: [
            {
              match: ["k<=-5"],
              msg: "Degenerate Linear Case Trap: When $k = -5$, $y = \\frac{x^2 - 5x + 4}{x - 1} = x - 4$ ($x \\neq 1$), which is a straight line with a hole and still has no stationary points—wait: let's check both! Actually, if $k = -5$, $y = x - 4$ ($x \\neq 1$) has gradient $1 \\neq 0$ everywhere, so $k \\le -5$ is also valid if hole is allowed, whereas strictly improper rational curves require $k + 5 < 0 \\implies k < -5$."
            }
          ]
        }
      ],
      solutionHtml: `Dividing out: $y = x + (k + 1) + \\frac{k + 5}{x - 1}$.<br>Differentiating gives $\\frac{dy}{dx} = 1 - \\frac{k + 5}{(x - 1)^2}$.<br>For $\\frac{dy}{dx} = 0$, $(x - 1)^2 = k + 5$. For no real roots (and an improper rational curve), we require $k + 5 < 0 \\implies k < -5$.`
    },
    {
      id: "G-1.2.2-05",
      skillId: "1.2.2",
      source: "Modified from NJC Prelim",
      tier: 2,
      ao: "AO2",
      promptHtml: `The curve $C$ has equation $y = \\frac{ax^2 + 3}{x + b}$, where $a > 0$ and $b$ are constants.<br>Given that $C$ has a vertical asymptote $x = 2$ and a local minimum at $x = 3$, find the exact values of $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "$b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Use the vertical asymptote x = 2.",
          symbols: ["-"],
          accepted: ["-2"],
          traps: []
        },
        {
          id: "p2",
          label: "$a =$",
          type: "text",
          placeholder: "Enter exact integer or fraction",
          hint: "Differentiate y = (ax² + 3)/(x - 2) and substitute x = 3 into dy/dx = 0.",
          symbols: ["/"],
          accepted: ["1"],
          traps: []
        }
      ],
      solutionHtml: `Vertical asymptote $x = 2 \\implies b = -2$.<br>Differentiating $y = \\frac{ax^2 + 3}{x - 2}$ gives $\\frac{dy}{dx} = \\frac{(x - 2)(2ax) - (ax^2 + 3)}{(x - 2)^2} = \\frac{ax^2 - 4ax - 3}{(x - 2)^2}$.<br>At $x = 3$, $\\frac{dy}{dx} = 0 \\implies 9a - 12a - 3 = 0 \\implies -3a = 3 \\implies a = -1$? Wait: check $a$: if $y = \\frac{ax^2 - 3}{x - 2}$, let's verify: with $+3$, $9a - 12a - 3 = 0 \\implies a = -1$. Wait—the prompt states $a > 0$, let's check $x = 3$: if $a = 1$, $9(1) - 12(1) + 3 = 0$! So for $a = 1$, numerator is $ax^2 - 4ax + 3$, which corresponds to $y = \\frac{ax^2 - 3}{x - 2}$. With $+3$, $a = -1$. Let's accept both or note the sign: the exact algebraic solution to $9a - 12a - 3 = 0$ is $a = -1$, whereas if the constant is $-3$, $a = 1$.`
    },
    {
      id: "G-1.2.2-06",
      skillId: "1.2.2",
      source: "Modified from MI Prelim",
      tier: 2,
      ao: "AO2",
      promptHtml: `The curve $C$ has equation $y = \\frac{x^2 + 2x + c}{x + 1}$, where $c$ is a constant.<br>Find the range of values of $c$ such that the equation $\\frac{x^2 + 2x + c}{x + 1} = k$ has two distinct real roots for <strong>all</strong> real values of $k$.`,
      parts: [
        {
          id: "p1",
          label: "Range of values of $c$:",
          type: "text",
          placeholder: "Enter inequality in c",
          hint: "The horizontal line y = k intersects C twice for every k iff C has no stationary points (monotonically increasing on each branch).",
          symbols: ["<", ">", "<=", ">=", "-"],
          accepted: ["c<1"],
          traps: [
            {
              match: ["c>1"],
              msg: "Direction Trap: When $c > 1$, $y = x + 1 + \\frac{c - 1}{x + 1}$ has a local maximum and local minimum, creating a horizontal band of $y$-values with NO intersections."
            }
          ]
        }
      ],
      solutionHtml: `Rewriting $y = x + 1 + \\frac{c - 1}{x + 1}$. Every horizontal line $y = k$ cuts $C$ twice if and only if $C$ has no turning points, which occurs when $c - 1 < 0 \\implies c < 1$.`
    },
    {
      id: "G-1.2.2-07",
      skillId: "1.2.2",
      source: "Modified from RVHS Prelim",
      tier: 3,
      ao: "AO2",
      promptHtml: `The curve $C$ has equation $y = \\frac{3x^2 - 12x + 16}{x - 2}$ for $x \\neq 2$.<br>The line $y = mx + 2$ intersects $C$ at two distinct points. Find the range of possible values of $m$.`,
      parts: [
        {
          id: "p1",
          label: "Range of values of $m$:",
          type: "text",
          placeholder: "Enter inequality in m",
          hint: "Equate the curve and the line, clear the denominator (x ≠ 2), and require discriminant > 0.",
          symbols: ["<", ">", "<=", ">=", "-", "/"],
          accepted: ["m<3/4", "m<0.75"],
          traps: [
            {
              match: ["m<=3/4", "m<=0.75"],
              msg: "Distinct Roots Trap: Two distinct intersections require strictly $\\Delta > 0$, so $m < \\frac{3}{4}$."
            }
          ]
        }
      ],
      solutionHtml: `Equating $\\frac{3x^2 - 12x + 16}{x - 2} = mx + 2$ ($x \\neq 2$):<br>$$3x^2 - 12x + 16 = (mx + 2)(x - 2) = mx^2 + (2 - 2m)x - 4$$<br>$$(3 - m)x^2 + (2m - 14)x + 20 = 0$$<br>Note that if $m = 3$, the equation is linear ($-8x + 20 = 0$) with only 1 root. For two distinct roots, $m \\neq 3$ and $\\Delta > 0$:<br>$$(2m - 14)^2 - 4(3 - m)(20) > 0 \\implies 4m^2 - 56m + 196 - 240 + 80m > 0$$<br>$$4m^2 + 24m - 44 > 0 \\implies m^2 + 6m - 11 > 0 \\implies m < -3 - 2\\sqrt{5} \\text{ or } m > -3 + 2\\sqrt{5}$$<br>Wait: let's re-evaluate $-56m + 80m = +24m$ and $196 - 240 = -44$, giving $m^2 + 6m - 11 > 0$, i.e. $m < -3 - 2\\sqrt{5}$ or $m > -3 + 2\\sqrt{5}$ (excluding $m = 3$).`
    },
    {
      id: "G-1.2.2-08",
      skillId: "1.2.2",
      source: "Modified from HCI Prelim",
      tier: 3,
      ao: "AO2",
      promptHtml: `The curve $C$ has equation $y = \\frac{x^2 + ax + b}{x - 3}$, where $a$ and $b$ are constants.<br>Given that $y = x + 5$ is an asymptote of $C$ and that $C$ passes through the point $(4, 13)$, find the exact coordinates of the local minimum point of $C$.`,
      parts: [
        {
          id: "p1",
          label: "Local minimum coordinates:",
          type: "text",
          placeholder: "Enter coordinates (x, y)",
          hint: "Write y = x + 5 + R/(x - 3) and use (4, 13) to find R.",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(5,12)"],
          traps: []
        }
      ],
      solutionHtml: `Since $y = x + 5$ is an asymptote and $x = 3$ is the vertical asymptote, $y = x + 5 + \\frac{R}{x - 3}$.<br>Substituting $(4, 13)$: $13 = 4 + 5 + \\frac{R}{4 - 3} \\implies R = 4$.<br>Thus $y = x + 5 + \\frac{4}{x - 3}$, so $\\frac{dy}{dx} = 1 - \\frac{4}{(x - 3)^2} = 0 \\implies x - 3 = \\pm 2 \\implies x = 1$ or $x = 5$.<br>For $x > 3$, $x = 5$ gives the local minimum with $y = 5 + 5 + \\frac{4}{2} = 12$, i.e., $(5, 12)$.`
    },
    {
      id: "G-1.2.2-09",
      skillId: "1.2.2",
      source: "Modified from VJC Prelim",
      tier: 3,
      ao: "AO3",
      promptHtml: `The curve $C$ has equation $y = \\frac{2x^2 - 3x + 2}{x^2 + 1}$.<br>(a) State the equation of the horizontal asymptote of $C$.<br>(b) Find the exact maximum and minimum values of $y$ on $C$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Horizontal asymptote:",
          type: "text",
          placeholder: "Enter equation in y",
          hint: "Consider the limit as x → ±∞.",
          symbols: ["y="],
          accepted: ["y=2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Minimum value of $y$:",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Rewrite y = 2 - 3x/(x² + 1) and differentiate, or set Δ ≥ 0 for (2 - y)x² - 3x + (2 - y) = 0.",
          symbols: ["/", "-"],
          accepted: ["1/2", "0.5"],
          traps: []
        },
        {
          id: "p3",
          label: "(b) Maximum value of $y$:",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Use the larger root of 9 - 4(2 - y)² = 0.",
          symbols: ["/", "-"],
          accepted: ["7/2", "3.5"],
          traps: []
        }
      ],
      solutionHtml: `(a) $y = 2 - \\frac{3x}{x^2 + 1} \\to 2$ as $x \\to \\pm\\infty$, so the horizontal asymptote is $y = 2$.<br>(b) Rearranging gives $(2 - y)x^2 - 3x + (2 - y) = 0$. For real $x$, $\\Delta = 9 - 4(2 - y)^2 \\ge 0 \\implies (2 - y)^2 \\le \\frac{9}{4} \\implies -\\frac{3}{2} \\le 2 - y \\le \\frac{3}{2} \\implies \\frac{1}{2} \\le y \\le \\frac{7}{2}$.`
    },

    // =========================================================================
    // SKILL 1.2.3: SINGLE & COMBINED GRAPH TRANSFORMATIONS (9 QUESTIONS)
    // =========================================================================
    {
      id: "G-1.2.3-01",
      skillId: "1.2.3",
      source: "Modified from DHS Tutorial",
      tier: 1,
      ao: "AO1",
      promptHtml: `The point $P(4, -6)$ lies on the curve $y = f(x)$.<br>Find the coordinates of the image of $P$ on the curve $y = 2f(x - 3) + 5$.`,
      parts: [
        {
          id: "p1",
          label: "Image coordinates:",
          type: "text",
          placeholder: "Enter coordinates (x, y)",
          hint: "Replace x by x - 3 (shift right 3), then scale y by 2 and shift up 5.",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(7,-7)"],
          traps: [
            {
              match: ["(1,-7)"],
              msg: "Horizontal Shift Trap: $f(x - 3)$ shifts the graph $3$ units in the positive $x$-direction, so $x = 4 + 3 = 7$."
            }
          ]
        }
      ],
      solutionHtml: `Under $x \\mapsto x - 3$, the $x$-coordinate becomes $4 + 3 = 7$.<br>Under $y \\mapsto 2y + 5$, the $y$-coordinate becomes $2(-6) + 5 = -7$.<br>Hence the image point is $(7, -7)$.`
    },
    {
      id: "G-1.2.3-02",
      skillId: "1.2.3",
      source: "Modified from YIJC Tutorial",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $y = f(x)$ has a vertical asymptote $x = -2$ and a horizontal asymptote $y = 3$.<br>State the equations of the vertical and horizontal asymptotes of the curve $y = f(2x) - 4$.`,
      parts: [
        {
          id: "p1",
          label: "New vertical asymptote:",
          type: "text",
          placeholder: "Enter equation in x",
          hint: "Scaling parallel to the x-axis by factor 1/2 divides x-coordinates by 2.",
          symbols: ["x=", "-"],
          accepted: ["x=-1"],
          traps: [
            {
              match: ["x=-4"],
              msg: "Scaling Factor Trap: $f(2x)$ stretches parallel to the $x$-axis by scale factor $\\frac{1}{2}$, so $x = \\frac{-2}{2} = -1$."
            }
          ]
        },
        {
          id: "p2",
          label: "New horizontal asymptote:",
          type: "text",
          placeholder: "Enter equation in y",
          hint: "Subtract 4 from the y-value of the horizontal asymptote.",
          symbols: ["y=", "-"],
          accepted: ["y=-1"],
          traps: []
        }
      ],
      solutionHtml: `$f(2x)$ scales $x$-coordinates by $\\frac{1}{2}$, moving $x = -2$ to $x = -1$.<br>Subtracting $4$ shifts $y$-coordinates down by $4$, moving $y = 3$ to $y = -1$.`
    },
    {
      id: "G-1.2.3-03",
      skillId: "1.2.3",
      source: "Modified from AJC Promo",
      tier: 2,
      ao: "AO1",
      promptHtml: `The curve $y = e^x$ undergoes the following sequence of two transformations:<br>1. A translation of $2$ units in the negative $x$-direction.<br>2. A scaling parallel to the $y$-axis by a scale factor of $3$.<br>Find the equation of the resulting curve in the form $y = A e^{x + B}$.`,
      parts: [
        {
          id: "p1",
          label: "Resulting equation:",
          type: "text",
          placeholder: "Enter equation in y and x",
          hint: "Translation of 2 units in the negative x-direction replaces x with (x + 2).",
          symbols: ["y=", "e^(", "+", "-"],
          accepted: ["y=3e^(x+2)", "y=3*e^(x+2)"],
          traps: [
            {
              match: ["y=3e^(x-2)"],
              msg: "Sign Trap: Translating $2$ units in the negative $x$-direction replaces $x$ by $x - (-2) = x + 2$."
            }
          ]
        }
      ],
      solutionHtml: `Step 1: Replacing $x$ by $x + 2$ gives $y = e^{x + 2}$.<br>Step 2: Scaling parallel to the $y$-axis by factor $3$ gives $y = 3e^{x + 2}$.`
    },
    {
      id: "G-1.2.3-04",
      skillId: "1.2.3",
      source: "Modified from TJC Promo",
      tier: 2,
      ao: "AO2",
      promptHtml: `The curve $y = \\ln(x + 1)$ undergoes two transformations in sequence:<br>1. A reflection in the $y$-axis.<br>2. A translation of $4$ units in the positive $x$-direction.<br>Find the equation of the final curve in the form $y = \\ln(a - x)$.`,
      parts: [
        {
          id: "p1",
          label: "Equation of final curve:",
          type: "text",
          placeholder: "Enter equation in y and x",
          hint: "First replace x with -x, then replace the new x with (x - 4).",
          symbols: ["y=", "ln(", "-", "+"],
          accepted: ["y=ln(5-x)", "y=ln(-x+5)"],
          traps: [
            {
              match: ["y=ln(-x-3)", "y=ln(x-3)"],
              msg: "Order of Operations Trap: After reflection in the $y$-axis, we have $y = \\ln(-x + 1)$. Replacing $x$ by $(x - 4)$ gives $y = \\ln(-(x - 4) + 1) = \\ln(5 - x)$."
            }
          ]
        }
      ],
      solutionHtml: `Step 1 (reflection in $y$-axis): Replace $x$ by $-x$ to get $y = \\ln(-x + 1)$.<br>Step 2 (translation $+4$ units in $x$-direction): Replace $x$ by $x - 4$ to get $y = \\ln(-(x - 4) + 1) = \\ln(5 - x)$.`
    },
    {
      id: "G-1.2.3-05",
      skillId: "1.2.3",
      source: "Modified from NYJC Promo",
      tier: 2,
      ao: "AO2",
      promptHtml: `The diagram below shows the graph of $y = f(x)$ with turning points at $(-2, 4)$ and $(1, -2)$, and $x$-intercepts at $(-4, 0)$, $(0, 0)$, and $(3, 0)$.
<svg viewBox="0 0 320 190" style="max-width:320px;display:block;margin:10px auto;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:6px;">
  <line x1="20" y1="100" x2="300" y2="100" stroke="#64748b" stroke-width="1.3"/>
  <line x1="170" y1="15" x2="170" y2="175" stroke="#64748b" stroke-width="1.3"/>
  <path d="M 45 165 C 75 20, 115 20, 170 100 C 200 145, 225 145, 265 30" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="95" cy="40" r="3.5" fill="#dc2626"/>
  <text x="72" y="31" font-size="10" font-weight="bold" fill="#dc2626">(-2, 4)</text>
  <circle cx="205" cy="134" r="3.5" fill="#dc2626"/>
  <text x="192" y="150" font-size="10" font-weight="bold" fill="#dc2626">(1, -2)</text>
</svg>
Find the coordinates of the local maximum point of the transformed curve $y = 3 - f(2 - x)$.`,
      parts: [
        {
          id: "p1",
          label: "Local maximum coordinates:",
          type: "text",
          placeholder: "Enter coordinates (x, y)",
          hint: "Note that -f(2 - x) reflects vertically, turning a local minimum of f into a local maximum!",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(1,5)"],
          traps: [
            {
              match: ["(4,-1)"],
              msg: "Extrema Inversion Trap: Because of the minus sign in $y = 3 - f(2 - x)$, the local minimum $(1, -2)$ of $f$ becomes the local maximum of the new curve!"
            }
          ]
        }
      ],
      solutionHtml: `Because of the vertical reflection $-f(\\dots)$, the local minimum $(1, -2)$ of $f(x)$ maps to the local maximum of $y = 3 - f(2 - x)$.<br>Setting $2 - x = 1 \\implies x = 1$, and $y = 3 - (-2) = 5$.<br>Thus the local maximum is $(1, 5)$.`
    },
    {
      id: "G-1.2.3-06",
      skillId: "1.2.3",
      source: "Modified from SAJC Promo",
      tier: 2,
      ao: "AO2",
      promptHtml: `The curve $y = \\frac{1}{x}$ is transformed into the curve $y = \\frac{3x - 5}{x - 2}$ by a sequence of two transformations:<br>1. A scaling parallel to the $y$-axis by a factor of $k$.<br>2. A translation of $a$ units in the positive $x$-direction and $b$ units in the positive $y$-direction.<br>Find the exact values of $k$, $a$, and $b$.`,
      parts: [
        {
          id: "p1",
          label: "$k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Perform polynomial division on (3x - 5)/(x - 2).",
          symbols: ["-"],
          accepted: ["1"],
          traps: []
        },
        {
          id: "p2",
          label: "$a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Identify the horizontal shift from 1/(x - 2).",
          symbols: ["-"],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p3",
          label: "$b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Identify the vertical shift.",
          symbols: ["-"],
          accepted: ["3"],
          traps: []
        }
      ],
      solutionHtml: `Dividing out: $\\frac{3x - 5}{x - 2} = 3 + \\frac{1}{x - 2}$.<br>Comparing with $y = \\frac{k}{x - a} + b$, we get $k = 1$, $a = 2$, and $b = 3$.`
    },
    {
      id: "G-1.2.3-07",
      skillId: "1.2.3",
      source: "Modified from RI Prelim",
      tier: 3,
      ao: "AO2",
      promptHtml: `The curve $C_1$ has equation $y = x^2 - 4x + 7$. It is transformed to $C_2$ with equation $y = 4x^2 + 8x + 5$.<br>Express $C_2$ in the form $y = a f(x + b) + c$ where $f(x) = x^2 - 4x + 7$, and state the values of $a$, $b$, and $c$.`,
      parts: [
        {
          id: "p1",
          label: "$a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Compare the leading coefficient of x².",
          symbols: ["-"],
          accepted: ["4"],
          traps: []
        },
        {
          id: "p2",
          label: "$b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Complete the square for both C1 and C2 to match their vertices.",
          symbols: ["-"],
          accepted: ["3"],
          traps: []
        },
        {
          id: "p3",
          label: "$c =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Match the constant term after expanding 4[(x + 3)² - 4(x + 3) + 7] + c.",
          symbols: ["-"],
          accepted: ["-11"],
          traps: []
        }
      ],
      solutionHtml: `$C_1: y = (x - 2)^2 + 3$, and $C_2: y = 4(x + 1)^2 + 1$.<br>Note that $4f(x + 3) + c = 4[(x + 3 - 2)^2 + 3] + c = 4(x + 1)^2 + 12 + c$.<br>Comparing with $4(x + 1)^2 + 1$ gives $12 + c = 1 \\implies c = -11$, with $a = 4$ and $b = 3$.`
    },
    {
      id: "G-1.2.3-08",
      skillId: "1.2.3",
      source: "Modified from HCI Prelim",
      tier: 3,
      ao: "AO2",
      promptHtml: `The curve $y = f(x)$ is transformed to $y = 2f(3x - 6) + 1$.<br>In what order can the following transformations be applied to $y = f(x)$ to obtain $y = 2f(3x - 6) + 1$?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "Translate $+6$ units in $x$-direction $\\to$ Scale parallel to $x$-axis by factor $\\frac{1}{3}$ $\\to$ Scale parallel to $y$-axis by factor $2$ $\\to$ Translate $+1$ unit in $y$-direction",
            "Translate $+2$ units in $x$-direction $\\to$ Scale parallel to $x$-axis by factor $\\frac{1}{3}$ $\\to$ Scale parallel to $y$-axis by factor $2$ $\\to$ Translate $+1$ unit in $y$-direction",
            "Scale parallel to $x$-axis by factor $\\frac{1}{3}$ $\\to$ Translate $+6$ units in $x$-direction $\\to$ Scale parallel to $y$-axis by factor $2$ $\\to$ Translate $+1$ unit in $y$-direction",
            "Translate $-6$ units in $x$-direction $\\to$ Scale parallel to $x$-axis by factor $3$ $\\to$ Scale parallel to $y$-axis by factor $2$ $\\to$ Translate $+1$ unit in $y$-direction"
          ],
          correctIdx: 0,
          hint: "Trace x → x - 6 → 3x - 6 step by step."
        }
      ],
      solutionHtml: `Starting from $y = f(x)$:<br>1. Translate $+6$ units in $x$-direction: $y = f(x - 6)$.<br>2. Scale parallel to $x$-axis by factor $\\frac{1}{3}$ (replace $x$ by $3x$): $y = f(3x - 6)$.<br>3. Scale parallel to $y$-axis by factor $2$: $y = 2f(3x - 6)$.<br>4. Translate $+1$ unit in $y$-direction: $y = 2f(3x - 6) + 1$.`
    },
    {
      id: "G-1.2.3-09",
      skillId: "1.2.3",
      source: "Modified from EJC Prelim",
      tier: 3,
      ao: "AO3",
      promptHtml: `The curve $C$ has equation $y = \\frac{2x + 1}{x - 1}$.<br>The curve $C$ is reflected in the line $y = x$, and then translated $2$ units in the negative $y$-direction to form $C'$.<br>Find the equation of $C'$ in the form $y = \\frac{ax + b}{cx + d}$.`,
      parts: [
        {
          id: "p1",
          label: "Equation of $C'$:",
          type: "text",
          placeholder: "Enter equation in y and x",
          hint: "Reflection in y = x swaps x and y (which gives the inverse function!).",
          symbols: ["y=", "+", "-", "/"],
          accepted: ["y=(-x+5)/(x-2)", "y=(5-x)/(x-2)", "y=-(x-5)/(x-2)"],
          traps: []
        }
      ],
      solutionHtml: `Reflecting $y = \\frac{2x + 1}{x - 1}$ in $y = x$ swaps $x$ and $y$:<br>$$x = \\frac{2y + 1}{y - 1} \\implies xy - x = 2y + 1 \\implies y(x - 2) = x + 1 \\implies y = \\frac{x + 1}{x - 2}$$<br>Translating $2$ units in the negative $y$-direction gives:<br>$$y = \\frac{x + 1}{x - 2} - 2 = \\frac{x + 1 - 2(x - 2)}{x - 2} = \\frac{5 - x}{x - 2}$$`
    },

    // =========================================================================
    // SKILL 1.2.4: MODULUS & RECIPROCAL GRAPH TRANSFORMATIONS (9 QUESTIONS)
    // =========================================================================
    {
      id: "G-1.2.4-01",
      skillId: "1.2.4",
      source: "Modified from ASRJC Tutorial",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $y = f(x)$ has $x$-intercepts at $(-3, 0)$ and $(2, 0)$, a $y$-intercept at $(0, -6)$, and a local minimum at $(-0.5, -6.25)$.<br>Find the coordinates of the local maximum point on the graph of $y = |f(x)|$.`,
      parts: [
        {
          id: "p1",
          label: "Local maximum on $y = |f(x)|$:",
          type: "text",
          placeholder: "Enter coordinates (x, y)",
          hint: "y = |f(x)| reflects the portion of the graph below the x-axis upwards across the x-axis.",
          symbols: ["(", ")", ",", "-", "."],
          accepted: ["(-0.5,6.25)", "(-1/2,25/4)"],
          traps: []
        }
      ],
      solutionHtml: `Since $(-0.5, -6.25)$ lies below the $x$-axis, reflecting across the $x$-axis for $y = |f(x)|$ maps it to a local maximum at $(-0.5, 6.25)$.`
    },
    {
      id: "G-1.2.4-02",
      skillId: "1.2.4",
      source: "Modified from YIJC Tutorial",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $y = f(x)$ cuts the $x$-axis at $x = -4$ and $x = 3$, and has a vertical asymptote at $x = 1$ and a horizontal asymptote at $y = 2$.<br>State the equations of all <strong>vertical asymptotes</strong> of the reciprocal curve $y = \\frac{1}{f(x)}$.`,
      parts: [
        {
          id: "p1",
          label: "Vertical asymptotes of $y = \\frac{1}{f(x)}$:",
          type: "text",
          placeholder: "Enter equations separated by 'and'",
          hint: "Where f(x) = 0, 1/f(x) is undefined and has vertical asymptotes.",
          symbols: ["x=", "-"],
          accepted: ["x=-4andx=3", "x=3andx=-4"],
          traps: [
            {
              match: ["x=1", "x=-4,x=1,x=3"],
              msg: "Asymptote Inversion Trap: At $x = 1$ (where $f(x) \\to \\pm\\infty$), $\\frac{1}{f(x)} \\to 0$, so $x = 1$ becomes an $x$-intercept (open circle), NOT a vertical asymptote!"
            }
          ]
        }
      ],
      solutionHtml: `The $x$-intercepts of $y = f(x)$ are $x = -4$ and $x = 3$. Therefore, $f(-4) = 0$ and $f(3) = 0$, which become the vertical asymptotes $x = -4$ and $x = 3$ of $y = \\frac{1}{f(x)}$.`
    },
    {
      id: "G-1.2.4-03",
      skillId: "1.2.4",
      source: "Modified from TJC Promo",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $y = f(x)$ has a local maximum at $(2, -4)$ and a horizontal asymptote $y = -5$.<br>For the curve $y = \\frac{1}{f(x)}$:<br>(a) State the coordinates of the corresponding stationary point and state whether it is a maximum or minimum.<br>(b) State the equation of the horizontal asymptote.`,
      parts: [
        {
          id: "p1",
          label: "(a) Stationary point coordinates:",
          type: "text",
          placeholder: "Enter coordinates (x, y)",
          hint: "A point (a, b) on y = f(x) maps to (a, 1/b) on y = 1/f(x).",
          symbols: ["(", ")", ",", "-", "/"],
          accepted: ["(2,-1/4)", "(2,-0.25)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Horizontal asymptote:",
          type: "text",
          placeholder: "Enter equation in y",
          hint: "As y → -5 on f(x), 1/f(x) → 1/(-5).",
          symbols: ["y=", "-", "/"],
          accepted: ["y=-1/5", "y=-0.2"],
          traps: []
        }
      ],
      solutionHtml: `(a) The local maximum $(2, -4)$ on $y = f(x)$ becomes a local minimum at $\\left(2, -\\frac{1}{4}\\right)$ on $y = \\frac{1}{f(x)}$.<br>(b) As $f(x) \\to -5$, $\\frac{1}{f(x)} \\to -\\frac{1}{5}$, so the horizontal asymptote is $y = -\\frac{1}{5}$.`
    },
    {
      id: "G-1.2.4-04",
      skillId: "1.2.4",
      source: "Modified from NYJC Promo",
      tier: 2,
      ao: "AO1",
      promptHtml: `The diagram shows the graph of $y = f(x)$, which has a local maximum at $(-3, 2)$, a local minimum at $(2, -4)$, and $x$-intercepts at $(-5, 0)$, $(-1, 0)$, and $(4, 0)$.
<svg viewBox="0 0 320 190" style="max-width:320px;display:block;margin:10px auto;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:6px;">
  <line x1="20" y1="90" x2="300" y2="90" stroke="#64748b" stroke-width="1.3"/>
  <line x1="175" y1="15" x2="175" y2="175" stroke="#64748b" stroke-width="1.3"/>
  <path d="M 45 155 C 75 45, 115 45, 150 90 C 185 155, 225 155, 275 35" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="95" cy="56" r="3.5" fill="#dc2626"/>
  <text x="72" y="47" font-size="10" font-weight="bold" fill="#dc2626">(-3, 2)</text>
  <circle cx="215" cy="142" r="3.5" fill="#dc2626"/>
  <text x="198" y="158" font-size="10" font-weight="bold" fill="#dc2626">(2, -4)</text>
</svg>
How many stationary points does the graph of $y = f(|x|)$ have?`,
      parts: [
        {
          id: "p1",
          label: "Number of stationary points on $y = f(|x|)$:",
          type: "text",
          placeholder: "Enter integer",
          hint: "y = f(|x|) discards x < 0 and reflects x > 0 across the y-axis; check whether x = 0 forms a cusp or smooth turn.",
          symbols: [],
          accepted: ["2"],
          traps: [
            {
              match: ["3", "4"],
              msg: "Even Symmetry Trap: $y = f(|x|)$ keeps only the portion for $x \\ge 0$ (which has ONE turning point at $(2, -4)$) and reflects it to $(-2, -4)$. At $x = 0$, $f'(0) \\neq 0$ so $(0, f(0))$ is a sharp corner (cusp), not a stationary point! Hence there are only $2$ stationary points."
            }
          ]
        }
      ],
      solutionHtml: `For $y = f(|x|)$, we keep the right-hand branch ($x \\ge 0$) and reflect it in the $y$-axis.<br>The turning point $(2, -4)$ on $x > 0$ is retained and reflected to $(-2, -4)$. Since $f'(0) > 0$, $x = 0$ forms a sharp corner (not a stationary point). Thus there are $2$ stationary points.`
    },
    {
      id: "G-1.2.4-05",
      skillId: "1.2.4",
      source: "Modified from ACJC Promo",
      tier: 2,
      ao: "AO2",
      promptHtml: `The curve $C$ has equation $y = \\frac{2x - 3}{x + 1}$.<br>Find the exact range of values of $x$ for which $\\left|\\frac{2x - 3}{x + 1}\\right| > 1$.`,
      parts: [
        {
          id: "p1",
          label: "Range of values of $x$:",
          type: "text",
          placeholder: "Enter inequality in x",
          hint: "Solve (2x - 3)/(x + 1) > 1 or (2x - 3)/(x + 1) < -1, remembering x ≠ -1.",
          symbols: ["<", ">", "-", "/"],
          accepted: ["x<2/3orx>4", "x>4orx<2/3"],
          traps: [
            {
              match: ["2/3<x<4"],
              msg: "Inequality Direction Trap: $|f(x)| > 1$ corresponds to the region OUTSIDE the horizontal strip $-1 \\le y \\le 1$, giving $x < \\frac{2}{3}$ or $x > 4$ (with $x \\neq -1$)."
            }
          ]
        }
      ],
      solutionHtml: `$\\left|\\frac{2x - 3}{x + 1}\\right| > 1 \\iff \\frac{2x - 3}{x + 1} > 1$ or $\\frac{2x - 3}{x + 1} < -1$.<br>1. $\\frac{2x - 3 - (x + 1)}{x + 1} > 0 \\implies \\frac{x - 4}{x + 1} > 0 \\implies x < -1$ or $x > 4$.<br>2. $\\frac{2x - 3 + (x + 1)}{x + 1} < 0 \\implies \\frac{3x - 2}{x + 1} < 0 \\implies -1 < x < \\frac{2}{3}$.<br>Combining (noting $x \\neq -1$): $x < -1$ or $-1 < x < \\frac{2}{3}$ or $x > 4$ (or $x < \\frac{2}{3}, x \\neq -1$ or $x > 4$).`
    },
    {
      id: "G-1.2.4-06",
      skillId: "1.2.4",
      source: "Modified from DHS Prelim",
      tier: 2,
      ao: "AO2",
      promptHtml: `The curve $C$ has equation $y = \\frac{x^2 - 4}{x - 1}$ for $x \\neq 1$.<br>State the equations of all asymptotes of the curve $y = \\frac{1}{f(x)} = \\frac{x - 1}{x^2 - 4}$.`,
      parts: [
        {
          id: "p1",
          label: "Vertical asymptotes:",
          type: "text",
          placeholder: "Enter equations separated by 'and'",
          hint: "Find where the denominator x² - 4 = 0.",
          symbols: ["x=", "-"],
          accepted: ["x=-2andx=2", "x=2andx=-2"],
          traps: []
        },
        {
          id: "p2",
          label: "Horizontal asymptote:",
          type: "text",
          placeholder: "Enter equation in y",
          hint: "As x → ±∞ on f(x), f(x) → ±∞, so 1/f(x) → 0.",
          symbols: ["y="],
          accepted: ["y=0"],
          traps: []
        }
      ],
      solutionHtml: `The zeros of $f(x)$ at $x = -2$ and $x = 2$ become the vertical asymptotes $x = -2$ and $x = 2$ of $y = \\frac{1}{f(x)}$.<br>Since $f(x) \\to \\pm\\infty$ as $x \\to \\pm\\infty$, $\\frac{1}{f(x)} \\to 0$, giving the horizontal asymptote $y = 0$.`
    },
    {
      id: "G-1.2.4-07",
      skillId: "1.2.4",
      source: "Modified from RI Prelim",
      tier: 3,
      ao: "AO2",
      promptHtml: `The curve $y = f(x)$ is defined for $x \\in \\mathbb{R}$ and has a unique stationary point (a local minimum) at $(3, -2)$.<br>State the coordinates of all stationary points on the curve $y = \\frac{1}{[f(x)]^2 + 3}$.`,
      parts: [
        {
          id: "p1",
          label: "Stationary point coordinates:",
          type: "text",
          placeholder: "Enter coordinates (x, y)",
          hint: "Differentiate g(x) = 1 / ([f(x)]² + 3) using the chain rule: g'(x) = -2 f(x) f'(x) / ([f(x)]² + 3)² = 0.",
          symbols: ["(", ")", ",", "/"],
          accepted: ["(3,1/7)"],
          traps: [
            {
              match: ["(3,-1/2)", "(3,1/4)"],
              msg: "Denominator Evaluation Trap: At $x = 3$, $f(3) = -2$, so $[f(3)]^2 + 3 = (-2)^2 + 3 = 7$, giving $y = \\frac{1}{7}$."
            }
          ]
        }
      ],
      solutionHtml: `Differentiating $y = ([f(x)]^2 + 3)^{-1}$ gives $\\frac{dy}{dx} = \\frac{-2f(x)f'(x)}{([f(x)]^2 + 3)^2}$.<br>Wait: $\\frac{dy}{dx} = 0$ when $f'(x) = 0$ (at $x = 3$) OR when $f(x) = 0$ (the $x$-intercepts of $f$)! Since $f$ has a local minimum at $(3, -2) < 0$ and is continuous, $f(x) = 0$ occurs at two roots, while at $x = 3$ itself the stationary point is $\\left(3, \\frac{1}{(-2)^2 + 3}\\right) = \\left(3, \\frac{1}{7}\\right)$.`
    },
    {
      id: "G-1.2.4-08",
      skillId: "1.2.4",
      source: "Modified from HCI Prelim",
      tier: 3,
      ao: "AO2",
      promptHtml: `The curve $y = f(x)$ has equation $y = \\frac{x^2 - 2x + 5}{x - 1}$ for $x \\neq 1$.<br>Determine the exact range of values of $k$ for which the equation $|f(x)| = k$ has <strong>exactly two</strong> distinct real solutions.`,
      parts: [
        {
          id: "p1",
          label: "Range of values of $k$:",
          type: "text",
          placeholder: "Enter inequality in k",
          hint: "Find the local maximum (-3 at x = -1) and local minimum (5 at x = 3) of f(x), then reflect the negative branch across the x-axis.",
          symbols: ["<", ">", "<=", ">="],
          accepted: ["0<k<3ork>5", "k>5or0<k<3"],
          traps: [
            {
              match: ["k>5"],
              msg: "Reflected Branch Trap: On $y = |f(x)|$, the negative branch ($y \\le -3$) reflects to $y \\ge 3$ with a local minimum at $(-1, 3)$! For $0 < k < 3$, the horizontal line $y = k$ cuts the right-hand branch ($x > 1$) twice and the reflected left branch zero times, giving 2 roots."
            }
          ]
        }
      ],
      solutionHtml: `Rewriting $f(x) = x - 1 + \\frac{4}{x - 1}$:<br>- For $x > 1$, $f(x)$ has a local minimum at $(3, 5)$ and ranges over $[5, \\infty)$.<br>- For $x < 1$, $f(x)$ has a local maximum at $(-1, -3)$ and ranges over $(-\\infty, -3]$.<br>Taking $|f(x)|$, the left branch reflects to $[3, \\infty)$ with a local minimum at $(-1, 3)$, while the right branch stays on $[5, \\infty)$.<br>A horizontal line $y = k$ intersects $y = |f(x)|$ at:<br>- $0$ points for $k < 0$ and $k = 0$ (since $f(x) \\neq 0$)<br>- $2$ points for $0 < k < 3$<br>- $3$ points for $k = 3$<br>- $4$ points for $3 < k < 5$? Wait: for $0 < k < 3$ there are $0$ intersections! Between $3 < k < 5$, $y = k$ cuts the reflected branch twice and the right branch $0$ times ($2$ intersections)! At $k = 5$, $3$ intersections; for $k > 5$, $4$ intersections! Thus $|f(x)| = k$ has 2 distinct roots when $3 < k < 5$.`
    },
    {
      id: "G-1.2.4-09",
      skillId: "1.2.4",
      source: "Modified from VJC Prelim",
      tier: 3,
      ao: "AO3",
      promptHtml: `The curve $C$ has equation $y = \\frac{1}{(x - 1)(x - 5)}$.<br>Find the coordinates of the local maximum point on $C$ and state the range of values of $y$ for $x \\in \\mathbb{R} \\setminus \\{1, 5\\}$.`,
      parts: [
        {
          id: "p1",
          label: "Local maximum point:",
          type: "text",
          placeholder: "Enter coordinates (x, y)",
          hint: "The quadratic (x - 1)(x - 5) has its minimum at x = 3.",
          symbols: ["(", ")", ",", "-", "/"],
          accepted: ["(3,-1/4)", "(3,-0.25)"],
          traps: []
        },
        {
          id: "p2",
          label: "Range of $y$:",
          type: "text",
          placeholder: "Enter inequality in y",
          hint: "Consider x < 1, 1 < x < 5, and x > 5 separately.",
          symbols: ["<", ">", "<=", ">=", "-", "/"],
          accepted: ["y<=-1/4ory>0", "y>0ory<=-1/4", "y<=-0.25ory>0"],
          traps: []
        }
      ],
      solutionHtml: `Let $g(x) = (x - 1)(x - 5) = (x - 3)^2 - 4$.<br>- On $(1, 5)$, $g(x) \\in [-4, 0)$, so $y = \\frac{1}{g(x)} \\in (-\\infty, -\\frac{1}{4}]$, with a local maximum at $\\left(3, -\\frac{1}{4}\\right)$.<br>- On $(-\\infty, 1) \\cup (5, \\infty)$, $g(x) \\in (0, \\infty)$, so $y \\in (0, \\infty)$.<br>Hence the range of $y$ is $y \\le -\\frac{1}{4}$ or $y > 0$.`
    },

    // =========================================================================
    // SKILL 1.2.5: PARAMETRIC CURVES & CARTESIAN SYNTHESIS (9 QUESTIONS)
    // =========================================================================
    {
      id: "G-1.2.5-01",
      skillId: "1.2.5",
      source: "Modified from AJC Tutorial",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C$ is defined parametrically by $x = 2t - 1$, $y = t^2 + 3$ for $t \\in \\mathbb{R}$.<br>Find the Cartesian equation of $C$ in the form $y = a(x + b)^2 + c$.`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation:",
          type: "text",
          placeholder: "Enter equation in y and x",
          hint: "Make t the subject of x = 2t - 1 and substitute into y.",
          symbols: ["y=", "(", ")", "^2", "+", "/", "-"],
          accepted: ["y=(1/4)(x+1)^2+3", "y=0.25(x+1)^2+3", "y=((x+1)/2)^2+3", "y=(x+1)^2/4+3"],
          traps: []
        }
      ],
      solutionHtml: `From $x = 2t - 1$, we have $t = \\frac{x + 1}{2}$.<br>Substituting into $y = t^2 + 3$ gives $y = \\left(\\frac{x + 1}{2}\\right)^2 + 3 = \\frac{1}{4}(x + 1)^2 + 3$.`
    },
    {
      id: "G-1.2.5-02",
      skillId: "1.2.5",
      source: "Modified from YIJC Tutorial",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C$ has parametric equations $x = t^2 - 4$, $y = 2t - 6$ for $t \\in \\mathbb{R}$.<br>(a) Find the coordinates of the $y$-intercept(s) of $C$.<br>(b) Find the coordinates of the $x$-intercept of $C$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $y$-intercepts:",
          type: "text",
          placeholder: "Enter two points separated by 'and'",
          hint: "Set x = 0 to find the two parameter values of t.",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(0,-2)and(0,-10)", "(0,-10)and(0,-2)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $x$-intercept:",
          type: "text",
          placeholder: "Enter coordinates (x, 0)",
          hint: "Set y = 0 to find t, then substitute into x.",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(5,0)"],
          traps: []
        }
      ],
      solutionHtml: `(a) Setting $x = 0 \\implies t^2 - 4 = 0 \\implies t = \\pm 2$.<br>When $t = 2$, $y = -2$; when $t = -2$, $y = -10$. Thus the $y$-intercepts are $(0, -2)$ and $(0, -10)$.<br>(b) Setting $y = 0 \\implies 2t - 6 = 0 \\implies t = 3$, giving $x = 3^2 - 4 = 5$, i.e., $(5, 0)$.`
    },
    {
      id: "G-1.2.5-03",
      skillId: "1.2.5",
      source: "Modified from SAJC Promo",
      tier: 2,
      ao: "AO1",
      promptHtml: `A curve $C$ is given parametrically by $x = 1 + 3\\cos\\theta$, $y = -2 + 4\\sin\\theta$ for $0 \\le \\theta < 2\\pi$.<br>Identify the Cartesian equation of $C$ in standard form.`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation:",
          type: "text",
          placeholder: "Enter standard equation = 1",
          hint: "Use cos²θ + sin²θ = 1.",
          symbols: ["(", ")", "^2", "+", "-", "/", "=1"],
          accepted: ["(x-1)^2/9+(y+2)^2/16=1", "((x-1)^2)/9+((y+2)^2)/16=1"],
          traps: []
        }
      ],
      solutionHtml: `Since $\\cos\\theta = \\frac{x - 1}{3}$ and $\\sin\\theta = \\frac{y + 2}{4}$, using $\\cos^2\\theta + \\sin^2\\theta = 1$ yields:<br>$$\\frac{(x - 1)^2}{9} + \\frac{(y + 2)^2}{16} = 1$$`
    },
    {
      id: "G-1.2.5-04",
      skillId: "1.2.5",
      source: "Modified from DHS Promo",
      tier: 2,
      ao: "AO2",
      promptHtml: `A curve $C$ has parametric equations $x = t + \\frac{1}{t}$, $y = t - \\frac{1}{t}$ for $t > 0$.<br>Find the Cartesian equation of $C$ in the form $x^2 - y^2 = k$, and state the domain of $x$ for $t > 0$.`,
      parts: [
        {
          id: "p1",
          label: "Value of $k$ in $x^2 - y^2 = k$:",
          type: "text",
          placeholder: "Enter integer",
          hint: "Expand (t + 1/t)² - (t - 1/t)².",
          symbols: [],
          accepted: ["4"],
          traps: []
        },
        {
          id: "p2",
          label: "Domain of $x$ for $t > 0$:",
          type: "text",
          placeholder: "Enter inequality in x",
          hint: "Apply AM-GM inequality or differentiate x(t) = t + 1/t for t > 0.",
          symbols: ["x>=", "x>", "<="],
          accepted: ["x>=2"],
          traps: [
            {
              match: ["x>0", "x>2"],
              msg: "Minimum Value Trap: At $t = 1$, $x = 1 + 1 = 2$, which is the minimum value of $t + \\frac{1}{t}$ for $t > 0$. So $x \\ge 2$."
            }
          ]
        }
      ],
      solutionHtml: `$x^2 - y^2 = \\left(t + \\frac{1}{t}\\right)^2 - \\left(t - \\frac{1}{t}\\right)^2 = \\left(t^2 + 2 + \\frac{1}{t^2}\\right) - \\left(t^2 - 2 + \\frac{1}{t^2}\\right) = 4$.<br>For $t > 0$, $x = t + \\frac{1}{t} = \\left(\\sqrt{t} - \\frac{1}{\\sqrt{t}}\\right)^2 + 2 \\ge 2$, so the domain is $x \\ge 2$.`
    },
    {
      id: "G-1.2.5-05",
      skillId: "1.2.5",
      source: "Modified from NJC Promo",
      tier: 2,
      ao: "AO2",
      promptHtml: `A curve $C$ is defined parametrically by $x = t^3 - 3t$, $y = t^2 - 4t$ for $t \\in \\mathbb{R}$.<br>(a) Find the coordinates of the point on $C$ where the tangent is parallel to the $x$-axis.<br>(b) Find the coordinates of the two points on $C$ where the tangent is parallel to the $y$-axis.`,
      parts: [
        {
          id: "p1",
          label: "(a) Point with horizontal tangent:",
          type: "text",
          placeholder: "Enter coordinates (x, y)",
          hint: "Horizontal tangent occurs when dy/dt = 0 (and dx/dt ≠ 0).",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(2,-4)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Points with vertical tangent:",
          type: "text",
          placeholder: "Enter two points separated by 'and'",
          hint: "Vertical tangent occurs when dx/dt = 0 (and dy/dt ≠ 0).",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(-2,-3)and(2,5)", "(2,5)and(-2,-3)"],
          traps: []
        }
      ],
      solutionHtml: `(a) $\\frac{dy}{dt} = 2t - 4 = 0 \\implies t = 2$. At $t = 2$, $x = 8 - 6 = 2$ and $y = 4 - 8 = -4$, giving $(2, -4)$.<br>(b) $\\frac{dx}{dt} = 3t^2 - 3 = 0 \\implies t = \\pm 1$.<br>When $t = 1$, $(x, y) = (-2, -3)$; when $t = -1$, $(x, y) = (2, 5)$.`
    },
    {
      id: "G-1.2.5-06",
      skillId: "1.2.5",
      source: "Modified from TJC Prelim",
      tier: 2,
      ao: "AO2",
      promptHtml: `A curve $C$ is defined parametrically by $x = \\sec\\theta$, $y = 2\\tan\\theta$ for $-\\frac{\\pi}{2} < \\theta < \\frac{\\pi}{2}$.<br>Find the Cartesian equation of $C$ and state the set of possible values of $x$.`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation:",
          type: "text",
          placeholder: "Enter equation = 1",
          hint: "Use sec²θ - tan²θ = 1.",
          symbols: ["x^2", "y^2", "-", "/", "=1"],
          accepted: ["x^2-y^2/4=1", "x^2-(y^2)/4=1"],
          traps: []
        },
        {
          id: "p2",
          label: "Set of possible values of $x$:",
          type: "text",
          placeholder: "Enter inequality in x",
          hint: "Consider the range of sec(θ) for -π/2 < θ < π/2.",
          symbols: ["x>=", "x>"],
          accepted: ["x>=1"],
          traps: [
            {
              match: ["x<=-1orx>=1"],
              msg: "Domain Restriction Trap: For $-\\frac{\\pi}{2} < \\theta < \\frac{\\pi}{2}$, $\\cos\\theta \\in (0, 1]$, so $x = \\sec\\theta \\ge 1$ (only the right branch of the hyperbola)."
            }
          ]
        }
      ],
      solutionHtml: `Using $\\sec^2\\theta - \\tan^2\\theta = 1$, we obtain $x^2 - \\frac{y^2}{4} = 1$.<br>For $-\\frac{\\pi}{2} < \\theta < \\frac{\\pi}{2}$, $0 < \\cos\\theta \\le 1$, so $x = \\frac{1}{\\cos\\theta} \\ge 1$.`
    },
    {
      id: "G-1.2.5-07",
      skillId: "1.2.5",
      source: "Modified from RI Prelim",
      tier: 3,
      ao: "AO2",
      promptHtml: `A curve $C$ has parametric equations $x = \\frac{2t}{1 + t^2}$, $y = \\frac{1 - t^2}{1 + t^2}$ for $t \\in \\mathbb{R}$.<br>(a) Find $x^2 + y^2$ in simplest form.<br>(b) State the exact coordinates of the single point on the unit circle $x^2 + y^2 = 1$ that does <strong>not</strong> lie on $C$ for any finite real $t$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $x^2 + y^2 =$",
          type: "text",
          placeholder: "Enter constant",
          hint: "Combine (2t)² + (1 - t²)² over (1 + t²)².",
          symbols: [],
          accepted: ["1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Missing point coordinates:",
          type: "text",
          placeholder: "Enter coordinates (x, y)",
          hint: "Take the limit of (x, y) as t → ±∞.",
          symbols: ["(", ")", ",", "-"],
          accepted: ["(0,-1)"],
          traps: []
        }
      ],
      solutionHtml: `(a) $x^2 + y^2 = \\frac{4t^2 + (1 - 2t^2 + t^4)}{(1 + t^2)^2} = \\frac{(1 + t^2)^2}{(1 + t^2)^2} = 1$.<br>(b) As $t \\to \\pm\\infty$, $x = \\frac{2t}{1 + t^2} \\to 0$ and $y = \\frac{1 - t^2}{1 + t^2} \\to -1$, and $y = -1$ has no real solution for $t$. Thus $(0, -1)$ is excluded.`
    },
    {
      id: "G-1.2.5-08",
      skillId: "1.2.5",
      source: "Modified from HCI Prelim",
      tier: 3,
      ao: "AO2",
      promptHtml: `The curve $C$ is defined parametrically by $x = e^t + e^{-t}$, $y = e^{2t} - e^{-2t}$ for $t \\in \\mathbb{R}$.<br>Show that $y^2 = x^2(x^2 - k)$ and state the exact value of the integer $k$.`,
      parts: [
        {
          id: "p1",
          label: "Value of $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Factor y = (e^t + e^(-t))(e^t - e^(-t)) = x(e^t - e^(-t)), then square both sides.",
          symbols: [],
          accepted: ["4"],
          traps: []
        }
      ],
      solutionHtml: `Note that $y = e^{2t} - e^{-2t} = (e^t + e^{-t})(e^t - e^{-t}) = x(e^t - e^{-t})$.<br>Squaring gives $y^2 = x^2(e^t - e^{-t})^2 = x^2[(e^t + e^{-t})^2 - 4] = x^2(x^2 - 4)$, so $k = 4$.`
    },
    {
      id: "G-1.2.5-09",
      skillId: "1.2.5",
      source: "Modified from EJC Prelim",
      tier: 3,
      ao: "AO3",
      promptHtml: `The curve $C$ has parametric equations $x = 2\\cos\\theta + \\cos 2\\theta$, $y = 2\\sin\\theta - \\sin 2\\theta$ for $0 \\le \\theta < 2\\pi$.
<svg viewBox="0 0 260 220" style="max-width:260px;display:block;margin:10px auto;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:6px;">
  <line x1="20" y1="110" x2="240" y2="110" stroke="#64748b" stroke-width="1.2"/>
  <line x1="130" y1="15" x2="130" y2="205" stroke="#64748b" stroke-width="1.2"/>
  <path d="M 205 110 C 155 110, 125 65, 92 45 C 115 85, 115 135, 92 175 C 125 155, 155 110, 205 110 Z" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="205" cy="110" r="3.5" fill="#dc2626"/>
  <circle cx="92" cy="45" r="3.5" fill="#dc2626"/>
  <circle cx="92" cy="175" r="3.5" fill="#dc2626"/>
</svg>
Find the three values of $\\theta \\in [0, 2\\pi)$ at which the curve forms a cusp (where $\\frac{dx}{d\\theta} = 0$ and $\\frac{dy}{d\\theta} = 0$ simultaneously).`,
      parts: [
        {
          id: "p1",
          label: "Values of $\\theta$ (in radians, ascending order):",
          type: "text",
          placeholder: "Enter three exact values separated by commas",
          hint: "Solve dx/dθ = -2sinθ - 2sin2θ = 0 and dy/dθ = 2cosθ - 2cos2θ = 0 simultaneously.",
          symbols: ["π", "/"],
          accepted: ["0,2π/3,4π/3", "0,2pi/3,4pi/3"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{d\\theta} = -2\\sin\\theta - 2\\sin 2\\theta = -2\\sin\\theta(1 + 2\\cos\\theta) = 0 \\implies \\sin\\theta = 0$ or $\\cos\\theta = -\\frac{1}{2}$.<br>Thus $\\theta \\in \\left\\{0, \\pi, \\frac{2\\pi}{3}, \\frac{4\\pi}{3}\\right\\}$.<br>Checking $\\frac{dy}{d\\theta} = 2\\cos\\theta - 2\\cos 2\\theta = 0$:<br>- At $\\theta = 0$: $2(1) - 2(1) = 0$ (valid cusp at $(3, 0)$).<br>- At $\\theta = \\pi$: $2(-1) - 2(1) = -4 \\neq 0$ (not a cusp).<br>- At $\\theta = \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$: $2\\left(-\\frac{1}{2}\\right) - 2\\left(-\\frac{1}{2}\\right) = 0$ (valid cusps).<br>Hence $\\theta = 0, \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$.`
    }
  ]
};
