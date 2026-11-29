window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["5.2"] = {
  topicId: "5.2",
  topicTitle: "Topic 5.2 Maclaurin Series",
  skills: [
    {
      id: "5.2.1",
      title: "Maclaurin Series via Repeated Differentiation",
      desc: "Deriving Maclaurin expansions $f(x) = f(0) + f'(0)x + \\frac{f''(0)}{2!}x^2 + \\dots$ via implicit differential equations and evaluating derivatives at $x = 0$.",
      prereq: null,
      interactiveLink: "interactives/5_2_lesson1.html",
      interactiveLabel: "Open Lesson 1: Maclaurin Polynomial Approximator"
    },
    {
      id: "5.2.2",
      title: "Standard Series (MF27) & Algebraic Manipulation",
      desc: "Expanding composite functions, products, quotients, and binomials $(1+u)^n$ using standard series from MF27, and finding intervals of validity.",
      prereq: "5.2.1",
      interactiveLink: "interactives/5_2_lesson2.html",
      interactiveLabel: "Open Lesson 2: Standard Series Composition Lab"
    },
    {
      id: "5.2.3",
      title: "Differentiation & Integration of Series",
      desc: "Deducing new Maclaurin series by differentiating or integrating known series term-by-term, and estimating definite integrals.",
      prereq: "5.2.2",
      interactiveLink: "interactives/5_2_lesson3.html",
      interactiveLabel: "Open Lesson 3: Series Calculus & Error Explorer"
    },
    {
      id: "5.2.4",
      title: "Small-Angle & Geometric Approximations",
      desc: "Applying $\\sin\\theta \\approx \\theta$, $\\cos\\theta \\approx 1 - \\frac{1}{2}\\theta^2$, and $\\tan\\theta \\approx \\theta$ to triangles, sectors, and error bounds.",
      prereq: "5.2.2",
      interactiveLink: "interactives/5_2_lesson4.html",
      interactiveLabel: "Open Lesson 4: Small-Angle Geometry Visualizer"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 5.2.1: MACLAURIN SERIES VIA REPEATED DIFFERENTIATION (11 QUESTIONS)
    // =========================================================================
    {
      id: "ASRJC-2025-P2-Q3",
      skillId: "5.2.1",
      source: "ASRJC Prelim 2025 P2 Q3",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $y = \\tan^{-1}\\left(\\frac{1}{5}x\\right)$, satisfying $(25 + x^2)\\frac{d^2y}{dx^2} + 2x\\frac{dy}{dx} = 0$.<br>By further differentiation, find the Maclaurin series of $y$ up to and including the term in $x^3$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series for $y$ (up to $x^3$):",
          type: "text",
          placeholder: "Format: ax + bx^3",
          hint: "Differentiate (25 + x²)y'' + 2xy' = 0 once more to find y'''(0)",
          symbols: ["^3", "-"],
          accepted: [
            "1/5x-1/375x^3",
            "(1/5)x-(1/375)x^3",
            "x/5-x^3/375",
            "0.2x-1/375x^3"
          ],
          traps: [
            {
              match: ["1/5x-2/375x^3", "x/5-2x^3/375"],
              msg: "Factorial Trap: Don't forget to divide $y'''(0) = -\\frac{2}{125}$ by $3! = 6$, giving $-\\frac{2}{125 \\times 6} = -\\frac{1}{375}$."
            }
          ]
        }
      ],
      solutionHtml: `At $x = 0$: $y(0) = 0$, $\\frac{dy}{dx} = \\frac{1/5}{1 + x^2/25} = \\frac{5}{25 + x^2} \\Rightarrow y'(0) = \\frac{1}{5}$, and $y''(0) = 0$.<br>Differentiating $(25 + x^2)\\frac{d^2y}{dx^2} + 2x\\frac{dy}{dx} = 0$ w.r.t. $x$:<br>$$(25 + x^2)\\frac{d^3y}{dx^3} + 4x\\frac{d^2y}{dx^2} + 2\\frac{dy}{dx} = 0.$$<br>At $x = 0$: $25y'''(0) + 2\\left(\\frac{1}{5}\\right) = 0 \\Rightarrow y'''(0) = -\\frac{2}{125}$.<br>Thus $y = \\frac{1}{5}x + \\frac{-2/125}{3!}x^3 + \\dots = \\frac{1}{5}x - \\frac{1}{375}x^3 + \\dots$`
    },
    {
      id: "MI-2025-P1-Q8",
      skillId: "5.2.1",
      source: "MI Prelim 2025 P1 Q8",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $y = e^{2\\sin^{-1}x}$, which satisfies $\\sqrt{1 - x^2}\\frac{dy}{dx} = 2y$.<br>By further differentiation, find the Maclaurin series for $y$ up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series for $y$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Square both sides first to get (1 - x²)(dy/dx)² = 4y² before differentiating",
          symbols: ["^2"],
          accepted: [
            "1+2x+2x^2",
            "1+2x+2x^2+..."
          ],
          traps: [
            {
              match: ["1+2x+4x^2"],
              msg: "Factorial Trap: Divide $y''(0) = 4$ by $2! = 2$ to get $2x^2$, not $4x^2$."
            }
          ]
        }
      ],
      solutionHtml: `Squaring $\\sqrt{1 - x^2}\\frac{dy}{dx} = 2y$ gives $(1 - x^2)\\left(\\frac{dy}{dx}\\right)^2 = 4y^2$.<br>Differentiating w.r.t. $x$ and dividing by $2\\frac{dy}{dx}$ gives $(1 - x^2)\\frac{d^2y}{dx^2} - x\\frac{dy}{dx} = 4y$.<br>At $x = 0$: $y(0) = 1$, $y'(0) = 2$, and $y''(0) = 4$.<br>Hence $y = 1 + 2x + \\frac{4}{2!}x^2 + \\dots = 1 + 2x + 2x^2 + \\dots$`
    },
    {
      id: "TMJC-2025-Promo-Q7i",
      skillId: "5.2.1",
      source: "TMJC Promo 2025 Q7(i)(ii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $y = \\tan[\\ln(1 + x)]$, satisfying $(1 + x)\\frac{dy}{dx} = 1 + y^2$.<br>(a) Find the Maclaurin series for $y$ up to and including the term in $x^2$.<br>(b) Deduce the equation of the tangent to the curve $y = \\tan[\\ln(1 + x)]$ at $x = 0$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin series for $y$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: ax + bx^2",
          hint: "Differentiate (1 + x)dy/dx = 1 + y² w.r.t. x",
          symbols: ["^2", "-"],
          accepted: [
            "x-1/2x^2",
            "x-(1/2)x^2",
            "x-0.5x^2",
            "x-x^2/2"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Equation of tangent at $x = 0$:",
          type: "text",
          placeholder: "Format: y = ...",
          hint: "Take the linear part of the Maclaurin expansion",
          symbols: [],
          accepted: ["y=x"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Differentiating $(1 + x)\\frac{dy}{dx} = 1 + y^2$ gives $(1 + x)\\frac{d^2y}{dx^2} + \\frac{dy}{dx} = 2y\\frac{dy}{dx}$.<br>At $x = 0$: $y(0) = 0$, $y'(0) = 1$, and $y''(0) + 1 = 0 \\Rightarrow y''(0) = -1$.<br>Thus $y = x - \\frac{1}{2}x^2 + \\dots$<br><strong>(b)</strong> The linear approximation at $x = 0$ is the tangent line $y = x$.`
    },
    {
      id: "RVHS-2025-Promo-Q8ab",
      skillId: "5.2.1",
      source: "RVHS Promo 2025 Q8(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $y = \\sqrt{1 + \\ln(1 + 2x)}$, satisfying $y\\frac{dy}{dx} = \\frac{1}{1 + 2x}$.<br>By further differentiation, obtain the Maclaurin series of $y$ up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series for $y$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Multiply by (1 + 2x) first: (1 + 2x)y(dy/dx) = 1",
          symbols: ["^2", "-"],
          accepted: [
            "1+x-3/2x^2",
            "1+x-(3/2)x^2",
            "1+x-1.5x^2",
            "1+x-3x^2/2"
          ],
          traps: []
        }
      ],
      solutionHtml: `Rewrite as $(1 + 2x)y\\frac{dy}{dx} = 1$. Differentiating w.r.t. $x$:<br>$$2y\\frac{dy}{dx} + (1 + 2x)\\left(\\frac{dy}{dx}\\right)^2 + (1 + 2x)y\\frac{d^2y}{dx^2} = 0.$$<br>At $x = 0$: $y(0) = 1$, $y'(0) = 1$, so $2(1)(1) + 1(1)^2 + y''(0) = 0 \\Rightarrow y''(0) = -3$.<br>Hence $y = 1 + x - \\frac{3}{2}x^2 + \\dots$`
    },
    {
      id: "CJC-2025-P1-Q7ab",
      skillId: "5.2.1",
      source: "CJC Prelim 2025 P1 Q7(a)(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that the curve $y = f(x)$ satisfies $\\ln y = \\frac{\\pi}{4} - \\tan^{-1}(e^x)$, which yields $(1 + e^{2x})\\frac{dy}{dx} + ye^x = 0$.<br>Find the Maclaurin series for $y$, up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series for $y$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "At x = 0, ln y = π/4 - tan⁻¹(1) = 0 => y(0) = 1",
          symbols: ["^2", "-"],
          accepted: [
            "1-1/2x+1/8x^2",
            "1-(1/2)x+(1/8)x^2",
            "1-0.5x+0.125x^2",
            "1-x/2+x^2/8"
          ],
          traps: []
        }
      ],
      solutionHtml: `At $x = 0$: $\\ln y(0) = \\frac{\\pi}{4} - \\frac{\\pi}{4} = 0 \\Rightarrow y(0) = 1$.<br>From $2\\frac{dy}{dx} + 1 = 0$, $y'(0) = -\\frac{1}{2}$.<br>Differentiating $(1 + e^{2x})\\frac{dy}{dx} + ye^x = 0$:<br>$$2e^{2x}\\frac{dy}{dx} + (1 + e^{2x})\\frac{d^2y}{dx^2} + e^x\\frac{dy}{dx} + ye^x = 0.$$<br>At $x = 0$: $2\\left(-\\frac{1}{2}\\right) + 2y''(0) - \\frac{1}{2} + 1 = 0 \\Rightarrow y''(0) = \\frac{1}{4}$.<br>Thus $y = 1 - \\frac{1}{2}x + \\frac{1}{8}x^2 + \\dots$`
    },
    {
      id: "HCI-2025-P2-Q2a",
      skillId: "5.2.1",
      source: "HCI Prelim 2025 P2 Q2(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $y = \\ln\\left[\\sin\\left(x + \\frac{\\pi}{4}\\right)\\right]$ where $-\\frac{\\pi}{4} < x < \\frac{3\\pi}{4}$, satisfying $\\frac{d^2y}{dx^2} + \\left(\\frac{dy}{dx}\\right)^2 + 1 = 0$.<br>Find the first four non-zero terms of the Maclaurin expansion of $y$, leaving your answer in exact form.`,
      parts: [
        {
          id: "p1",
          label: "First four non-zero terms:",
          type: "text",
          placeholder: "Format: ln(1/√2) + bx + cx^2 + dx^3",
          hint: "Note ln(1/√2) = -½ln 2; differentiate y'' + (y')² + 1 = 0 once more for y'''(0)",
          symbols: ["ln(", "√", "^2", "^3", "-"],
          accepted: [
            "ln(1/√2)+x-x^2+2/3x^3",
            "ln(1/sqrt(2))+x-x^2+(2/3)x^3",
            "-1/2ln(2)+x-x^2+2/3x^3",
            "-0.5ln(2)+x-x^2+(2/3)x^3",
            "-ln(√2)+x-x^2+2/3x^3",
            "ln(√2/2)+x-x^2+2/3x^3"
          ],
          traps: []
        }
      ],
      solutionHtml: `At $x = 0$: $y(0) = \\ln\\left(\\frac{1}{\\sqrt{2}}\\right)$, $\\frac{dy}{dx} = \\cot\\left(x + \\frac{\\pi}{4}\\right) \\Rightarrow y'(0) = 1$, and $y''(0) = -(1)^2 - 1 = -2$.<br>Differentiating $\\frac{d^2y}{dx^2} + \\left(\\frac{dy}{dx}\\right)^2 + 1 = 0$ gives $\\frac{d^3y}{dx^3} + 2\\frac{dy}{dx}\\frac{d^2y}{dx^2} = 0$.<br>At $x = 0$: $y'''(0) + 2(1)(-2) = 0 \\Rightarrow y'''(0) = 4$.<br>Hence $y = \\ln\\left(\\frac{1}{\\sqrt{2}}\\right) + x - x^2 + \\frac{2}{3}x^3 + \\dots$`
    },
    {
      id: "RVHS-2025-P1-Q8ab",
      skillId: "5.2.1",
      source: "RVHS Prelim 2025 P1 Q8(a)(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $(1 + 9x^2)\\frac{dy}{dx} = 3y$, and the curve $y = f(x)$ passes through $(0, e^2)$, giving $(1 + 9x^2)\\frac{d^2y}{dx^2} + (18x - 3)\\frac{dy}{dx} = 0$.<br>Find the Maclaurin series for $y$, up to and including the term in $x^3$, leaving coefficients in exact form in terms of $e$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series for $y$ (up to $x^3$):",
          type: "text",
          placeholder: "Format: e^2 + ae^2x + ...",
          hint: "Differentiate (1 + 9x²)y'' + (18x - 3)y' = 0 once more",
          symbols: ["e^2", "^2", "^3", "-"],
          accepted: [
            "e^2+3e^2x+9/2e^2x^2-9/2e^2x^3",
            "e^2+3e^2x+(9/2)e^2x^2-(9/2)e^2x^3",
            "e^2(1+3x+9/2x^2-9/2x^3)",
            "e^2(1+3x+4.5x^2-4.5x^3)",
            "e^2+3e^2x+4.5e^2x^2-4.5e^2x^3"
          ],
          traps: []
        }
      ],
      solutionHtml: `At $x = 0$: $y(0) = e^2$, $y'(0) = 3e^2$, and $y''(0) - 3(3e^2) = 0 \\Rightarrow y''(0) = 9e^2$.<br>Differentiating $(1 + 9x^2)\\frac{d^2y}{dx^2} + (18x - 3)\\frac{dy}{dx} = 0$:<br>$$(1 + 9x^2)\\frac{d^3y}{dx^3} + (36x - 3)\\frac{d^2y}{dx^2} + 18\\frac{dy}{dx} = 0.$$<br>At $x = 0$: $y'''(0) - 3(9e^2) + 18(3e^2) = 0 \\Rightarrow y'''(0) = -27e^2$.<br>Thus $y = e^2 + 3e^2x + \\frac{9e^2}{2}x^2 - \\frac{9e^2}{2}x^3 + \\dots$`
    },
    {
      id: "YIJC-2025-P2-Q5ab",
      skillId: "5.2.1",
      source: "YIJC Prelim 2025 P2 Q5(a)(b)",
      tier: 2,
      ao: "AO2",
      promptHtml: `It is given that $e^y = 1 + e^x$, which satisfies $\\frac{d^2y}{dx^2} + \\left(\\frac{dy}{dx}\\right)^2 = \\frac{dy}{dx}$.<br>Find the first four non-zero terms of the Maclaurin series for $y$.`,
      parts: [
        {
          id: "p1",
          label: "First four non-zero terms:",
          type: "text",
          placeholder: "Format: ln 2 + bx + cx^2 + dx^4",
          hint: "Notice y'''(0) = 0, so you must differentiate up to the 4th derivative!",
          symbols: ["ln(", "ln ", "^2", "^4", "-"],
          accepted: [
            "ln2+1/2x+1/8x^2-1/192x^4",
            "ln(2)+(1/2)x+(1/8)x^2-(1/192)x^4",
            "ln(2)+0.5x+0.125x^2-1/192x^4",
            "ln2+x/2+x^2/8-x^4/192"
          ],
          traps: [
            {
              match: ["ln2+1/2x+1/8x^2", "ln(2)+0.5x+0.125x^2"],
              msg: "Zero-Term Trap: Since $y'''(0) = 0$, the $x^3$ term vanishes! Keep differentiating to find $y^{(4)}(0) = -\\frac{1}{8}$, giving $-\\frac{1}{8 \\times 4!}x^4 = -\\frac{1}{192}x^4$."
            }
          ]
        }
      ],
      solutionHtml: `At $x = 0$: $y(0) = \\ln 2$, $y'(0) = \\frac{1}{2}$, and $y''(0) = \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$.<br>Differentiating $\\frac{d^2y}{dx^2} + \\left(\\frac{dy}{dx}\\right)^2 = \\frac{dy}{dx}$ gives $\\frac{d^3y}{dx^3} + 2\\frac{dy}{dx}\\frac{d^2y}{dx^2} = \\frac{d^2y}{dx^2}$.<br>At $x = 0$: $y'''(0) + 2\\left(\\frac{1}{2}\\right)\\left(\\frac{1}{4}\\right) = \\frac{1}{4} \\Rightarrow y'''(0) = 0$.<br>Differentiating again: $\\frac{d^4y}{dx^4} + 2\\left(\\frac{d^2y}{dx^2}\\right)^2 + 2\\frac{dy}{dx}\\frac{d^3y}{dx^3} = \\frac{d^3y}{dx^3}$.<br>At $x = 0$: $y^{(4)}(0) + 2\\left(\\frac{1}{16}\\right) + 0 = 0 \\Rightarrow y^{(4)}(0) = -\\frac{1}{8}$.<br>Thus $y = \\ln 2 + \\frac{1}{2}x + \\frac{1}{8}x^2 - \\frac{1}{192}x^4 + \\dots$`
    },
    {
      id: "RI-2025-P2-Q2b",
      skillId: "5.2.1",
      source: "RI Prelim 2025 P2 Q2(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that $2xy + \\ln y = \\ln 3$, which satisfies $(2xy^2 + y)\\frac{d^2y}{dx^2} + 4y^2\\frac{dy}{dx} - \\left(\\frac{dy}{dx}\\right)^2 = 0$.<br>Find the Maclaurin series for $y$, up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series for $y$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "First differentiate 2xy + ln y = ln 3 once to find y'(0)",
          symbols: ["^2", "-"],
          accepted: [
            "3-18x+162x^2",
            "3-18x+162x^2+..."
          ],
          traps: []
        }
      ],
      solutionHtml: `At $x = 0$: $\\ln y(0) = \\ln 3 \\Rightarrow y(0) = 3$.<br>First differentiation of $2xy + \\ln y = \\ln 3$: $2y + 2x\\frac{dy}{dx} + \\frac{1}{y}\\frac{dy}{dx} = 0$.<br>At $x = 0$: $6 + \\frac{1}{3}y'(0) = 0 \\Rightarrow y'(0) = -18$.<br>Substituting into $(2xy^2 + y)\\frac{d^2y}{dx^2} + 4y^2\\frac{dy}{dx} - \\left(\\frac{dy}{dx}\\right)^2 = 0$ at $x = 0$:<br>$$3y''(0) + 4(9)(-18) - (-18)^2 = 0 \\implies 3y''(0) = 648 + 324 = 972 \\implies y''(0) = 324.$$<br>Hence $y = 3 - 18x + \\frac{324}{2!}x^2 + \\dots = 3 - 18x + 162x^2 + \\dots$`
    },
    {
      id: "DHS-2024-P2-Q2",
      skillId: "5.2.1",
      source: "DHS Prelim 2024 P2 Q2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that $y = f(x)$, where $y^3 + 8 = 3xy$.<br>(a) Find the Maclaurin series for $f(x)$ up to and including the term in $x^3$.<br>(b) Hence write down the equation of the normal to the curve $y = f(x)$ at $x = 0$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin series for $f(x)$ (up to $x^3$):",
          type: "text",
          placeholder: "Format: a + bx + cx^3",
          hint: "At x = 0, y³ + 8 = 0 => y(0) = -2",
          symbols: ["^3", "-"],
          accepted: [
            "-2-1/2x+1/96x^3",
            "-2-(1/2)x+(1/96)x^3",
            "-2-0.5x+1/96x^3",
            "-2-x/2+x^3/96"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Equation of normal at $x = 0$:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "Tangent gradient at x = 0 is -1/2, so normal gradient is +2",
          symbols: ["-"],
          accepted: ["y=2x-2", "y=-2+2x"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> At $x = 0$: $y(0) = -2$.<br>Differentiating $y^3 + 8 = 3xy$ gives $3y^2\\frac{dy}{dx} = 3y + 3x\\frac{dy}{dx} \\Rightarrow y^2\\frac{dy}{dx} = y + x\\frac{dy}{dx}$. At $x = 0$: $4y'(0) = -2 \\Rightarrow y'(0) = -\\frac{1}{2}$.<br>Differentiating again: $2y\\left(\\frac{dy}{dx}\\right)^2 + y^2\\frac{d^2y}{dx^2} = 2\\frac{dy}{dx} + x\\frac{d^2y}{dx^2}$. At $x = 0$: $2(-2)\\left(\\frac{1}{4}\\right) + 4y''(0) = 2\\left(-\\frac{1}{2}\\right) \\Rightarrow y''(0) = 0$.<br>Differentiating a third time: $2\\left(\\frac{dy}{dx}\\right)^3 + 6y\\frac{dy}{dx}\\frac{d^2y}{dx^2} + y^2\\frac{d^3y}{dx^3} = 3\\frac{d^2y}{dx^2} + x\\frac{d^3y}{dx^3}$. At $x = 0$: $2\\left(-\\frac{1}{8}\\right) + 0 + 4y'''(0) = 0 \\Rightarrow y'''(0) = \\frac{1}{16}$.<br>Thus $y = -2 - \\frac{1}{2}x + \\frac{1}{96}x^3 + \\dots$<br><strong>(b)</strong> At $(0, -2)$, $m_{\\text{tangent}} = -\\frac{1}{2} \\Rightarrow m_{\\text{normal}} = 2$, so $y = 2x - 2$.`
    },
    {
      id: "TMJC-2025-P1-Q11a",
      skillId: "5.2.1",
      source: "TMJC Prelim 2025 P1 Q11(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A flower bed is enclosed by the curve $C$ with equation $$\\left(\\frac{x + y}{2}\\right)^2 + \\left(\\frac{y - x}{4}\\right)^2 = 1.$$<br>(a) Find the Maclaurin series expansion of $y$ up to and including the term in $x^2$, where $y > 0$ (give exact coefficients).<br>(b) Using your expansion, approximate $\\int_0^{0.5} y\\,dx$ to 3 significant figures.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin series for $y$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Expand the equation to 5x² + 6xy + 5y² = 16 before differentiating",
          symbols: ["√", "^2", "-"],
          accepted: [
            "4/√5-3/5x-2/(5√5)x^2",
            "4/sqrt(5)-(3/5)x-2/(5sqrt(5))x^2",
            "4√5/5-3/5x-2√5/25x^2",
            "4sqrt(5)/5-0.6x-2sqrt(5)/25x^2"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Approximate area (3 s.f.) $=$",
          type: "text",
          placeholder: "Enter 3 s.f. decimal",
          hint: "Integrate your quadratic approximation from 0 to 0.5",
          symbols: [],
          accepted: ["0.812"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Clearing denominators: $4(x + y)^2 + (y - x)^2 = 16 \\Rightarrow 5x^2 + 6xy + 5y^2 = 16$.<br>At $x = 0$ ($y > 0$): $5y^2 = 16 \\Rightarrow y(0) = \\frac{4}{\\sqrt{5}}$.<br>Differentiating w.r.t. $x$: $10x + 6y + 6x\\frac{dy}{dx} + 10y\\frac{dy}{dx} = 0$. At $x = 0$: $6y + 10y\\frac{dy}{dx} = 0 \\Rightarrow y'(0) = -\\frac{3}{5}$.<br>Differentiating again: $10 + 12\\frac{dy}{dx} + 6x\\frac{d^2y}{dx^2} + 10\\left(\\frac{dy}{dx}\\right)^2 + 10y\\frac{d^2y}{dx^2} = 0$.<br>At $x = 0$: $10 - \\frac{36}{5} + \\frac{18}{5} + \\frac{40}{\\sqrt{5}}y''(0) = 0 \\Rightarrow y''(0) = -\\frac{4}{5\\sqrt{5}}$.<br>Thus $y = \\frac{4}{\\sqrt{5}} - \\frac{3}{5}x - \\frac{2}{5\\sqrt{5}}x^2 + \\dots$<br><strong>(b)</strong> $\\int_0^{0.5} \\left(\\frac{4}{\\sqrt{5}} - \\frac{3}{5}x - \\frac{2}{5\\sqrt{5}}x^2\\right)dx = \\frac{2}{\\sqrt{5}} - \\frac{3}{40} - \\frac{1}{60\\sqrt{5}} \\approx 0.812$.`
    },

    // =========================================================================
    // SKILL 5.2.2: STANDARD SERIES (MF27) & ALGEBRAIC MANIPULATION (11 QUESTIONS)
    // =========================================================================
    {
      id: "YIJC-2025-P1-Q3",
      skillId: "5.2.2",
      source: "YIJC Prelim 2025 P1 Q3",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $f(x) = \\frac{1}{\\sqrt{1 + 5x}}$.<br>(a) Find the series expansion of $f(x)$ up to and including the term in $x^2$.<br>(b) State the range of values of $x$ for which the expansion is valid.<br>(c) Using $x = \\frac{1}{20}$, obtain an exact rational approximation for $\\sqrt{5}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Series expansion (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Apply (1 + u)^(-1/2) with u = 5x",
          symbols: ["^2", "-"],
          accepted: [
            "1-5/2x+75/8x^2",
            "1-(5/2)x+(75/8)x^2",
            "1-2.5x+9.375x^2"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of validity:",
          type: "text",
          placeholder: "Format: -a < x < a",
          hint: "Require |5x| < 1",
          symbols: ["<", "-"],
          accepted: [
            "-1/5<x<1/5",
            "-0.2<x<0.2",
            "(-1/5,1/5)",
            "(-0.2,0.2)"
          ],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Rational approximation for $\\sqrt{5}$:",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Note 1/√(1 + 5/20) = 1/√(5/4) = 2/√5",
          symbols: [],
          accepted: ["575/256", "256/115"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(1 + 5x)^{-\\frac{1}{2}} = 1 + \\left(-\\frac{1}{2}\\right)(5x) + \\frac{(-1/2)(-3/2)}{2!}(5x)^2 + \\dots = 1 - \\frac{5}{2}x + \\frac{75}{8}x^2 + \\dots$<br><strong>(b)</strong> Valid for $|5x| < 1 \\Rightarrow -\\frac{1}{5} < x < \\frac{1}{5}$.<br><strong>(c)</strong> At $x = \\frac{1}{20}$, $\\frac{2}{\\sqrt{5}} \\approx 1 - \\frac{1}{8} + \\frac{3}{128} = \\frac{115}{128} \\Rightarrow \\sqrt{5} \\approx \\frac{256}{115}$ (or via $\\frac{\\sqrt{5}}{2} = \\frac{5}{4} \\cdot \\frac{2}{\\sqrt{5}} \\Rightarrow \\sqrt{5} \\approx \\frac{575}{256}$).`
    },
    {
      id: "MI-2025-P1-Q1",
      skillId: "5.2.2",
      source: "MI Prelim 2025 P1 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `Using expansions from the List of Formulae (MF27), find the Maclaurin expansion of $$f(\\theta) = \\frac{1}{3 - \\sin\\theta}$$ up to and including the term in $\\theta^2$.`,
      parts: [
        {
          id: "p1",
          label: "Series expansion (up to $\\theta^2$):",
          type: "text",
          placeholder: "Format: p + qθ + rθ^2",
          hint: "Factor out 1/3 first: (1/3)(1 - (sin θ)/3)^(-1)",
          symbols: ["θ", "^2"],
          accepted: [
            "1/3+1/9θ+1/27θ^2",
            "1/3+(1/9)θ+(1/27)θ^2",
            "1/3+1/9theta+1/27theta^2",
            "1/3+(1/9)theta+(1/27)theta^2"
          ],
          traps: [
            {
              match: ["1+1/3θ+1/9θ^2", "1+1/3theta+1/9theta^2"],
              msg: "Factor Trap: Remember to factor out $\\frac{1}{3}$ from $3 - \\sin\\theta = 3\\left(1 - \\frac{\\sin\\theta}{3}\\right)$!"
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{1}{3 - \\sin\\theta} = \\frac{1}{3}\\left(1 - \\frac{\\sin\\theta}{3}\\right)^{-1} \\approx \\frac{1}{3}\\left(1 - \\frac{\\theta}{3}\\right)^{-1} = \\frac{1}{3}\\left[1 + \\frac{\\theta}{3} + \\left(\\frac{\\theta}{3}\\right)^2 + \\dots\\right] = \\frac{1}{3} + \\frac{1}{9}\\theta + \\frac{1}{27}\\theta^2 + \\dots$`
    },
    {
      id: "VJC-2025-P2-Q1abc",
      skillId: "5.2.2",
      source: "VJC Prelim 2025 P2 Q1(a)(b)(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $f(x) = \\ln(a + x)$, where $a > 0$.<br>(a) Find the series expansion for $f(x)$ up to and including the term in $x^3$.<br>(b) When $a = 1$, deduce the Maclaurin series for $\\cos[f(x)]$ up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Series expansion for $\\ln(a + x)$ (up to $x^3$):",
          type: "text",
          placeholder: "Format: ln a + x/a - ...",
          hint: "Write ln(a + x) = ln a + ln(1 + x/a)",
          symbols: ["ln(", "ln ", "^2", "^3", "-"],
          accepted: [
            "lna+x/a-x^2/(2a^2)+x^3/(3a^3)",
            "ln(a)+x/a-x^2/(2a^2)+x^3/(3a^3)",
            "lna+1/ax-1/(2a^2)x^2+1/(3a^3)x^3"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Maclaurin series for $\\cos[\\ln(1 + x)]$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx^2",
          hint: "Substitute u = x - x²/2 + ... into cos u ≈ 1 - u²/2",
          symbols: ["^2", "-"],
          accepted: [
            "1-1/2x^2",
            "1-(1/2)x^2",
            "1-0.5x^2",
            "1-x^2/2"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\ln(a + x) = \\ln a + \\ln\\left(1 + \\frac{x}{a}\\right) = \\ln a + \\frac{x}{a} - \\frac{x^2}{2a^2} + \\frac{x^3}{3a^3} + \\dots$<br><strong>(b)</strong> For $a = 1$, $f(x) = x - \\frac{1}{2}x^2 + \\dots$, so $\\cos[f(x)] \\approx 1 - \\frac{1}{2}\\left(x - \\frac{1}{2}x^2\\right)^2 \\approx 1 - \\frac{1}{2}x^2$.`
    },
    {
      id: "NJC-2025-P1-Q8i-ii",
      skillId: "5.2.2",
      source: "NJC Prelim 2025 P1 Q8(i)(ii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $a > 0$.<br>(a) Find, in terms of $a$, the series expansion of $\\frac{a}{a - x} - 1$ in ascending powers of $x$, up to and including the term in $x^2$.<br>(b) Hence find the Maclaurin expansion of $e^{\\frac{a}{a - x} - 1}$ up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Expansion of $\\frac{a}{a - x} - 1$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: bx + cx^2",
          hint: "Write a/(a - x) - 1 = (1 - x/a)^(-1) - 1",
          symbols: ["^2"],
          accepted: [
            "x/a+x^2/a^2",
            "(1/a)x+(1/a^2)x^2",
            "1/ax+1/a^2x^2"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Expansion of $e^{\\frac{a}{a - x} - 1}$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: 1 + bx + cx^2",
          hint: "Substitute u = x/a + x²/a² into 1 + u + u²/2!",
          symbols: ["^2"],
          accepted: [
            "1+x/a+3x^2/(2a^2)",
            "1+(1/a)x+(3/(2a^2))x^2",
            "1+1/ax+3/(2a^2)x^2"
          ],
          traps: [
            {
              match: ["1+x/a+x^2/a^2", "1+(1/a)x+(1/a^2)x^2"],
              msg: "Composition Trap: In $1 + u + \\frac{u^2}{2!}$, both $u = \\frac{x}{a} + \\frac{x^2}{a^2}$ and $\\frac{u^2}{2!} \\approx \\frac{x^2}{2a^2}$ contribute $x^2$ terms, giving $\\frac{1}{a^2} + \\frac{1}{2a^2} = \\frac{3}{2a^2}$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{a}{a - x} - 1 = \\left(1 - \\frac{x}{a}\\right)^{-1} - 1 = \\frac{x}{a} + \\frac{x^2}{a^2} + \\dots$<br><strong>(b)</strong> $e^{\\frac{x}{a} + \\frac{x^2}{a^2} + \\dots} = 1 + \\left(\\frac{x}{a} + \\frac{x^2}{a^2}\\right) + \\frac{1}{2!}\\left(\\frac{x}{a}\\right)^2 + \\dots = 1 + \\frac{x}{a} + \\frac{3x^2}{2a^2} + \\dots$`
    },
    {
      id: "DHS-2025-P1-Q3",
      skillId: "5.2.2",
      source: "DHS Prelim 2025 P1 Q3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `(a) Find the first three non-zero terms in the Maclaurin series for $e^x\\sin(x + \\pi)$.<br>(b) These three terms are equal to the first three terms in the series expansion of $ax(1 + bx)^c$ for small $x$. Find the exact values of $a, b, c$ and hence the coefficient of $x^4$ in $ax(1 + bx)^c$.`,
      parts: [
        {
          id: "p1",
          label: "(a) First three non-zero terms:",
          type: "text",
          placeholder: "Format: -x - x^2 - ...",
          hint: "Recall sin(x + π) = -sin x",
          symbols: ["^2", "^3", "-"],
          accepted: [
            "-x-x^2-1/3x^3",
            "-x-x^2-(1/3)x^3",
            "-x-x^2-x^3/3"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact coefficient of $x^4$ in $ax(1 + bx)^c$:",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Match coefficients to get a = -1, b = 1/3, c = 3",
          symbols: ["-"],
          accepted: ["-1/27"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $e^x\\sin(x + \\pi) = -e^x\\sin x = -\\left(1 + x + \\frac{x^2}{2}\\right)\\left(x - \\frac{x^3}{6}\\right) + \\dots = -x - x^2 - \\frac{1}{3}x^3 + \\dots$<br><strong>(b)</strong> Comparing with $ax + abcx^2 + \\frac{ab^2c(c-1)}{2}x^3$: $a = -1$, $bc = 1$, $\\frac{b^2c(c-1)}{2} = \\frac{1}{3} \\Rightarrow \\frac{b(1-b)}{2} = \\frac{1}{3}$? Wait: $b(c-1) = \\frac{2}{3} \\Rightarrow 1 - b = \\frac{2}{3} \\Rightarrow b = \\frac{1}{3},\\; c = 3$. Then $ax(1 + bx)^c = -x\\left(1 + \\frac{1}{3}x\\right)^3$, whose $x^4$ term is $-x\\left(\\frac{1}{3}x\\right)^3 = -\\frac{1}{27}x^4$.`
    },
    {
      id: "TJC-2024-P2-Q2",
      skillId: "5.2.2",
      source: "TJC Prelim 2024 P2 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Consider the expression $$\\frac{(8 + x)^{\\frac{1}{3}}}{\\cos 2x}.$$<br>(a) Find its series expansion in ascending powers of $x$ up to and including the term in $x^2$.<br>(b) State the range of validity of $x$ for the expansion to be valid.`,
      parts: [
        {
          id: "p1",
          label: "(a) Series expansion (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Write (8 + x)^(1/3) = 2(1 + x/8)^(1/3) and 1/cos 2x ≈ (1 - 2x²)^(-1) ≈ 1 + 2x²",
          symbols: ["^2"],
          accepted: [
            "2+1/12x+1151/288x^2",
            "2+(1/12)x+(1151/288)x^2",
            "2+x/12+1151x^2/288",
            "2+1/8x+1151/288x^2"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of validity:",
          type: "text",
          placeholder: "Format: -a < x < a",
          hint: "Require |2x²| < 1 (or |x/8| < 1)",
          symbols: ["√", "<", "-"],
          accepted: [
            "-1/√2<x<1/√2",
            "-1/sqrt(2)<x<1/sqrt(2)",
            "-√2/2<x<√2/2",
            "-sqrt(2)/2<x<sqrt(2)/2",
            "-8<x<8"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(8 + x)^{\\frac{1}{3}} = 2\\left(1 + \\frac{x}{8}\\right)^{\\frac{1}{3}} = 2\\left(1 + \\frac{1}{24}x - \\frac{1}{576}x^2 + \\dots\\right) = 2 + \\frac{1}{12}x - \\frac{1}{288}x^2 + \\dots$<br>Multiplying by $(\\cos 2x)^{-1} \\approx (1 - 2x^2)^{-1} \\approx 1 + 2x^2$ gives $2 + \\frac{1}{12}x + \\left(4 - \\frac{1}{288}\\right)x^2 = 2 + \\frac{1}{12}x + \\frac{1151}{288}x^2 + \\dots$<br><strong>(b)</strong> Valid for $|x| < 8$ and $|2x^2| < 1 \\Rightarrow -\\frac{1}{\\sqrt{2}} < x < \\frac{1}{\\sqrt{2}}$.`
    },
    {
      id: "MI-2024-P2-Q5b",
      skillId: "5.2.2",
      source: "MI Prelim 2024 P2 Q5(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $f(x) = (1 - x)^{\\frac{1}{2}}\\ln\\sqrt{1 + x}$.<br>(a) Using standard series from MF27, expand $f(x)$ as far as the term in $x^3$.<br>(b) State the range of values of $x$ for which the expansion is valid.`,
      parts: [
        {
          id: "p1",
          label: "(a) Series expansion (up to $x^3$):",
          type: "text",
          placeholder: "Format: ax + bx^2 + cx^3",
          hint: "Write ln√(1 + x) = ½ln(1 + x) first",
          symbols: ["^2", "^3", "-"],
          accepted: [
            "1/2x-1/2x^2+11/48x^3",
            "(1/2)x-(1/2)x^2+(11/48)x^3",
            "0.5x-0.5x^2+11/48x^3",
            "x/2-x^2/2+11x^3/48"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of validity:",
          type: "text",
          placeholder: "Format: -1 < x < 1",
          hint: "Intersection of |x| < 1 and -1 < x ≤ 1",
          symbols: ["<", "-"],
          accepted: [
            "-1<x<1",
            "(-1,1)"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(1 - x)^{\\frac{1}{2}} = 1 - \\frac{1}{2}x - \\frac{1}{8}x^2 + \\dots$ and $\\frac{1}{2}\\ln(1 + x) = \\frac{1}{2}\\left(x - \\frac{1}{2}x^2 + \\frac{1}{3}x^3 + \\dots\\right)$.<br>Multiplying up to $x^3$: $\\frac{1}{2}x + \\left(-\\frac{1}{4} - \\frac{1}{4}\\right)x^2 + \\left(\\frac{1}{6} + \\frac{1}{8} - \\frac{1}{16}\\right)x^3 = \\frac{1}{2}x - \\frac{1}{2}x^2 + \\frac{11}{48}x^3 + \\dots$<br><strong>(b)</strong> Valid for $-1 < x < 1$.`
    },
    {
      id: "EJC-2025-Promo-Q10c",
      skillId: "5.2.2",
      source: "EJC Promo 2025 Q10(b)(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The first three non-zero terms of the Maclaurin expansion of $\\tan[\\ln(1 + 2x)]$ are $2x - 2x^2 + \\frac{16}{3}x^3$.<br>Given that these three terms are equal to the first three terms in the series expansion of $2x(1 + ax)^b$, find the exact values of the constants $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact value of $a =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Equate coefficients of x² and x³ in 2x + 2abx² + a²b(b - 1)x³",
          symbols: [],
          accepted: ["13/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact value of $b =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use ab = -1 once a is found",
          symbols: ["-"],
          accepted: ["-3/13"],
          traps: []
        }
      ],
      solutionHtml: `$2x(1 + ax)^b = 2x + 2abx^2 + a^2b(b - 1)x^3 + \\dots$<br>Comparing coefficients: $2ab = -2 \\Rightarrow ab = -1$, and $a^2b(b - 1) = \\frac{16}{3}$.<br>Substituting $ab = -1$: $-a(b - 1) = \\frac{16}{3} \\Rightarrow -ab + a = \\frac{16}{3} \\Rightarrow 1 + a = \\frac{16}{3} \\Rightarrow a = \\frac{13}{3}$, and $b = -\\frac{3}{13}$.`
    },
    {
      id: "HCI-2024-P2-Q5",
      skillId: "5.2.2",
      source: "HCI Prelim 2024 P2 Q5",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `(a) Using standard series from MF27, find the Maclaurin expansion of $$\\frac{1}{(1 + \\cos x)^2}$$ in ascending powers of $x$ up to and including the term in $x^4$.<br>(b) Using your graphing calculator, find the upper bound $k$ (to 3 s.f.) such that $\\frac{1}{(1 + \\cos x)^2}$ is within $\\pm 0.5$ of this polynomial on $0 \\le x \\le k < \\pi$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin expansion (up to $x^4$):",
          type: "text",
          placeholder: "Format: a + bx^2 + cx^4",
          hint: "Factor out 1/4: (1/4)(1 - x²/4 + x⁴/48)^(-2)",
          symbols: ["^2", "^4"],
          accepted: [
            "1/4+1/8x^2+7/192x^4",
            "(1/4)+(1/8)x^2+(7/192)x^4",
            "0.25+0.125x^2+7/192x^4",
            "1/4+x^2/8+7x^4/192"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Upper bound $k$ (3 s.f.) $=$",
          type: "text",
          placeholder: "Enter 3 s.f. decimal",
          hint: "Solve |f(x) - P₄(x)| = 0.5 on [0, π) via GC",
          symbols: [],
          accepted: ["1.75"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $1 + \\cos x = 2 - \\frac{x^2}{2} + \\frac{x^4}{24} + \\dots = 2\\left(1 - \\frac{x^2}{4} + \\frac{x^4}{48} + \\dots\\right)$.<br>Raising to power $-2$ and multiplying by $\\frac{1}{4}$:<br>$$\\frac{1}{4}\\left[1 - 2\\left(-\\frac{x^2}{4} + \\frac{x^4}{48}\\right) + 3\\left(-\\frac{x^2}{4}\\right)^2 + \\dots\\right] = \\frac{1}{4}\\left(1 + \\frac{x^2}{2} + \\frac{7x^4}{48}\\right) = \\frac{1}{4} + \\frac{1}{8}x^2 + \\frac{7}{192}x^4.$$<br><strong>(b)</strong> Solving $\\frac{1}{(1 + \\cos x)^2} - \\left(\\frac{1}{4} + \\frac{1}{8}x^2 + \\frac{7}{192}x^4\\right) = 0.5$ via GC gives $x \\approx 1.75$ (3 s.f.).`
    },
    {
      id: "VJC-2024-P2-Q1",
      skillId: "5.2.2",
      source: "VJC Prelim 2024 P2 Q1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Consider $$g(x) = \\frac{x^2}{\\sqrt{1 + x^2} - \\sqrt{1 - x^2}}, \\quad x \\neq 0.$$<br>(a) By rationalising the denominator, find the first two non-zero terms in the series expansion of $g(x)$ in ascending powers of $x$.<br>(b) These two terms are equal to the first two terms in the series expansion of $\\cos(ax^b)$, where $a > 0$. Find the exact values of $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) First two non-zero terms:",
          type: "text",
          placeholder: "Format: 1 + cx^4",
          hint: "Simplify g(x) = ½(√(1 + x²) + √(1 - x²)) before expanding",
          symbols: ["^4", "-"],
          accepted: [
            "1-1/8x^4",
            "1-(1/8)x^4",
            "1-0.125x^4",
            "1-x^4/8"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact positive constant $a =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Compare 1 - x⁴/8 with 1 - ½(ax^b)²",
          symbols: [],
          accepted: ["1/2", "0.5"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Rationalising gives $g(x) = \\frac{x^2(\\sqrt{1 + x^2} + \\sqrt{1 - x^2})}{(1 + x^2) - (1 - x^2)} = \\frac{1}{2}\\left(\\sqrt{1 + x^2} + \\sqrt{1 - x^2}\\right)$.<br>Expanding: $\\frac{1}{2}\\left[\\left(1 + \\frac{1}{2}x^2 - \\frac{1}{8}x^4\\right) + \\left(1 - \\frac{1}{2}x^2 - \\frac{1}{8}x^4\\right)\\right] = 1 - \\frac{1}{8}x^4 + \\dots$<br><strong>(b)</strong> $\\cos(ax^b) = 1 - \\frac{1}{2}a^2x^{2b} + \\dots \\Rightarrow 2b = 4 \\Rightarrow b = 2$ and $\\frac{1}{2}a^2 = \\frac{1}{8} \\Rightarrow a = \\frac{1}{2}$ (for $a > 0$).`
    },
    {
      id: "NYJC-2023-P1-Q2",
      skillId: "5.2.2",
      source: "NYJC Prelim 2023 P1 Q2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that $f(x) = \\frac{1}{\\sqrt{4 - x^2}}$, where $-2 < x < 2$.<br>(a) Find the binomial expansion for $f(x)$ up to and including the term in $x^4$.<br>(b) Hence find the first two non-zero terms of the Maclaurin expansion of $\\frac{\\sec 2x}{\\sqrt{4 - x^2}}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Expansion of $\\frac{1}{\\sqrt{4 - x^2}}$ (up to $x^4$):",
          type: "text",
          placeholder: "Format: a + bx^2 + cx^4",
          hint: "Write (4 - x²)^(-1/2) = ½(1 - x²/4)^(-1/2)",
          symbols: ["^2", "^4"],
          accepted: [
            "1/2+1/16x^2+3/256x^4",
            "(1/2)+(1/16)x^2+(3/256)x^4",
            "1/2+x^2/16+3x^4/256",
            "0.5+1/16x^2+3/256x^4"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) First two non-zero terms of $\\frac{\\sec 2x}{\\sqrt{4 - x^2}}$:",
          type: "text",
          placeholder: "Format: a + bx^2",
          hint: "Note sec 2x = (cos 2x)^(-1) ≈ (1 - 2x²)^(-1) ≈ 1 + 2x²",
          symbols: ["^2"],
          accepted: [
            "1/2+17/16x^2",
            "(1/2)+(17/16)x^2",
            "1/2+17x^2/16",
            "0.5+17/16x^2"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{1}{2}\\left(1 - \\frac{x^2}{4}\\right)^{-\\frac{1}{2}} = \\frac{1}{2}\\left(1 + \\frac{x^2}{8} + \\frac{3x^4}{128} + \\dots\\right) = \\frac{1}{2} + \\frac{x^2}{16} + \\frac{3x^4}{256} + \\dots$<br><strong>(b)</strong> $\\sec 2x = (\\cos 2x)^{-1} \\approx (1 - 2x^2)^{-1} \\approx 1 + 2x^2$.<br>Multiplying gives $\\left(\\frac{1}{2} + \\frac{x^2}{16}\\right)(1 + 2x^2) + \\dots = \\frac{1}{2} + \\left(1 + \\frac{1}{16}\\right)x^2 + \\dots = \\frac{1}{2} + \\frac{17}{16}x^2 + \\dots$`
    },

    // =========================================================================
    // SKILL 5.2.3: DIFFERENTIATION & INTEGRATION OF SERIES (11 QUESTIONS)
    // =========================================================================
    {
      id: "ACJC-2025-P2-Q2",
      skillId: "5.2.3",
      source: "ACJC Prelim 2025 P2 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $f(x) = \\frac{1}{\\sqrt{1 - 4x^2}}$ where $-\\frac{1}{2} < x < \\frac{1}{2}$.<br>(a) Find the Maclaurin expansion of $f(x)$ up to and including the term in $x^6$.<br>(b) Hence find the first four non-zero terms of the Maclaurin series for $\\sin^{-1} 2x$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Expansion of $\\frac{1}{\\sqrt{1 - 4x^2}}$ (up to $x^6$):",
          type: "text",
          placeholder: "Format: 1 + ax^2 + bx^4 + cx^6",
          hint: "Apply (1 + u)^(-1/2) with u = -4x²",
          symbols: ["^2", "^4", "^6"],
          accepted: [
            "1+2x^2+6x^4+20x^6",
            "1+2x^2+6x^4+20x^6+..."
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) First four non-zero terms of $\\sin^{-1} 2x$:",
          type: "text",
          placeholder: "Format: ax + bx^3 + cx^5 + dx^7",
          hint: "Integrate 2 · f(x) term-by-term from 0 to x",
          symbols: ["^3", "^5", "^7"],
          accepted: [
            "2x+4/3x^3+12/5x^5+40/7x^7",
            "2x+(4/3)x^3+(12/5)x^5+(40/7)x^7",
            "2x+4x^3/3+12x^5/5+40x^7/7"
          ],
          traps: [
            {
              match: ["x+2/3x^3+6/5x^5+20/7x^7"],
              msg: "Chain Rule Factor Trap: $\\frac{d}{dx}(\\sin^{-1} 2x) = \\frac{2}{\\sqrt{1 - 4x^2}} = 2f(x)$, so remember to multiply by $2$ before integrating!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(1 - 4x^2)^{-\\frac{1}{2}} = 1 + 2x^2 + 6x^4 + 20x^6 + \\dots$<br><strong>(b)</strong> Since $\\frac{d}{dx}(\\sin^{-1} 2x) = \\frac{2}{\\sqrt{1 - 4x^2}} = 2f(x)$ and $\\sin^{-1} 0 = 0$, integrating term-by-term gives:<br>$$\\sin^{-1} 2x = \\int_0^x 2(1 + 2t^2 + 6t^4 + 20t^6)\\,dt = 2x + \\frac{4}{3}x^3 + \\frac{12}{5}x^5 + \\frac{40}{7}x^7 + \\dots$$`
    },
    {
      id: "JPJC-2025-P1-Q9",
      skillId: "5.2.3",
      source: "JPJC Prelim 2025 P1 Q9",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $f(x) = \\frac{1}{4 + 9x^2}$.<br>(a) Find the binomial expansion for $f(x)$ up to and including the term in $x^4$.<br>(b) Hence find the Maclaurin series for $\\tan^{-1}\\left(\\frac{3x}{2}\\right)$ up to and including the term in $x^5$.<br>(c) Use your series to estimate $\\int_0^{0.5} \\tan^{-1}\\left(\\frac{3x}{2}\\right)dx$ correct to 3 decimal places.`,
      parts: [
        {
          id: "p1",
          label: "(a) Expansion of $\\frac{1}{4 + 9x^2}$ (up to $x^4$):",
          type: "text",
          placeholder: "Format: a + bx^2 + cx^4",
          hint: "Write 1/(4 + 9x²) = ¼(1 + 9x²/4)^(-1)",
          symbols: ["^2", "^4", "-"],
          accepted: [
            "1/4-9/16x^2+81/64x^4",
            "(1/4)-(9/16)x^2+(81/64)x^4",
            "1/4-9x^2/16+81x^4/64",
            "0.25-9/16x^2+81/64x^4"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Maclaurin series for $\\tan^{-1}\\left(\\frac{3x}{2}\\right)$ (up to $x^5$):",
          type: "text",
          placeholder: "Format: ax + bx^3 + cx^5",
          hint: "Integrate 6 · f(x) from 0 to x",
          symbols: ["^3", "^5", "-"],
          accepted: [
            "3/2x-9/8x^3+243/160x^5",
            "(3/2)x-(9/8)x^3+(243/160)x^5",
            "1.5x-1.125x^3+243/160x^5",
            "3x/2-9x^3/8+243x^5/160"
          ],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Estimated definite integral (3 d.p.) $=$",
          type: "text",
          placeholder: "Enter 3 d.p. decimal",
          hint: "Integrate your x⁵ polynomial from 0 to 0.5",
          symbols: [],
          accepted: ["0.174"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{1}{4}\\left(1 + \\frac{9}{4}x^2\\right)^{-1} = \\frac{1}{4} - \\frac{9}{16}x^2 + \\frac{81}{64}x^4 + \\dots$<br><strong>(b)</strong> Since $\\frac{d}{dx}\\tan^{-1}\\left(\\frac{3x}{2}\\right) = \\frac{3/2}{1 + 9x^2/4} = \\frac{6}{4 + 9x^2} = 6f(x)$, integrating gives $\\frac{3}{2}x - \\frac{9}{8}x^3 + \\frac{243}{160}x^5 + \\dots$<br><strong>(c)</strong> $\\int_0^{0.5} \\left(\\frac{3}{2}x - \\frac{9}{8}x^3 + \\frac{243}{160}x^5\\right)dx = \\left[\\frac{3}{4}x^2 - \\frac{9}{32}x^4 + \\frac{81}{320}x^6\\right]_0^{0.5} \\approx 0.174$.`
    },
    {
      id: "VJC-2025-Promo-Q5",
      skillId: "5.2.3",
      source: "VJC Promo 2025 Q5",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $f(x) = \\frac{e^x}{1 + 2e^x}$.<br>(a) Find the Maclaurin series for $f(x)$ up to and including the term in $x^2$.<br>(b) Hence find the first four non-zero terms of the Maclaurin series for $\\ln(1 + 2e^x)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin series for $f(x)$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Write e^x / (1 + 2e^x) = (1 + x + x²/2) / (3 + 2x + x²)",
          symbols: ["^2", "-"],
          accepted: [
            "1/3+1/9x-1/54x^2",
            "(1/3)+(1/9)x-(1/54)x^2",
            "1/3+x/9-x^2/54"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) First four non-zero terms of $\\ln(1 + 2e^x)$:",
          type: "text",
          placeholder: "Format: ln 3 + ax + bx^2 + cx^3",
          hint: "Note ∫ f(x) dx = ½ ln(1 + 2e^x) + C, and at x = 0 the value is ln 3",
          symbols: ["ln(", "ln ", "^2", "^3", "-"],
          accepted: [
            "ln3+2/3x+1/9x^2-1/81x^3",
            "ln(3)+(2/3)x+(1/9)x^2-(1/81)x^3",
            "ln3+2x/3+x^2/9-x^3/81"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $f(x) = \\frac{1 + x + \\frac{1}{2}x^2}{3\\left(1 + \\frac{2}{3}x + \\frac{1}{3}x^2\\right)} = \\frac{1}{3}\\left(1 + x + \\frac{1}{2}x^2\\right)\\left[1 - \\left(\\frac{2}{3}x + \\frac{1}{3}x^2\\right) + \\frac{4}{9}x^2\\right] = \\frac{1}{3} + \\frac{1}{9}x - \\frac{1}{54}x^2 + \\dots$<br><strong>(b)</strong> Since $\\ln(1 + 2e^x) = \\ln 3 + 2\\int_0^x f(t)\\,dt$, integrating gives $\\ln 3 + \\frac{2}{3}x + \\frac{1}{9}x^2 - \\frac{1}{81}x^3 + \\dots$`
    },
    {
      id: "JPJC-2023-P2-Q1",
      skillId: "5.2.3",
      source: "JPJC Prelim 2023 P2 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $f(x) = \\ln(1 + e^{-x})$.<br>(a) Find the first three non-zero terms in the Maclaurin series for $f(x)$.<br>(b) By differentiating your result in (a), find the Maclaurin expansion for $\\frac{1}{1 + e^x}$ up to and including the term in $x$.`,
      parts: [
        {
          id: "p1",
          label: "(a) First three non-zero terms of $\\ln(1 + e^{-x})$:",
          type: "text",
          placeholder: "Format: ln 2 + bx + cx^2",
          hint: "Write ln(1 + e^(-x)) = ln(2 - x + x²/2) = ln 2 + ln(1 - x/2 + x²/4)",
          symbols: ["ln(", "ln ", "^2", "-"],
          accepted: [
            "ln2-1/2x+1/8x^2",
            "ln(2)-(1/2)x+(1/8)x^2",
            "ln2-x/2+x^2/8",
            "ln(2)-0.5x+0.125x^2"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Expansion of $\\frac{1}{1 + e^x}$ (up to $x$):",
          type: "text",
          placeholder: "Format: a + bx",
          hint: "Note d/dx[ln(1 + e^(-x))] = -e^(-x)/(1 + e^(-x)) = -1/(1 + e^x)",
          symbols: ["-"],
          accepted: [
            "1/2-1/4x",
            "(1/2)-(1/4)x",
            "0.5-0.25x",
            "1/2-x/4"
          ],
          traps: [
            {
              match: ["-1/2+1/4x", "-0.5+0.25x"],
              msg: "Negative Sign Trap: $\\frac{d}{dx}\\ln(1 + e^{-x}) = \\frac{-e^{-x}}{1 + e^{-x}} = -\\frac{1}{1 + e^x}$, so negate the derivative of your series!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\ln(1 + e^{-x}) = \\ln\\left(2 - x + \\frac{x^2}{2}\\right) = \\ln 2 + \\ln\\left(1 - \\frac{x}{2} + \\frac{x^2}{4}\\right) = \\ln 2 - \\frac{1}{2}x + \\frac{1}{8}x^2 + \\dots$<br><strong>(b)</strong> Differentiating w.r.t. $x$: $-\\frac{1}{1 + e^x} = -\\frac{1}{2} + \\frac{1}{4}x + \\dots \\Rightarrow \\frac{1}{1 + e^x} = \\frac{1}{2} - \\frac{1}{4}x + \\dots$`
    },
    {
      id: "NYJC-2025-P1-Q10ab",
      skillId: "5.2.3",
      source: "NYJC Prelim 2025 P1 Q10(a)(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `(a) Find the Maclaurin series of $\\int_0^x t^2\\cos(t^3)\\,dt$ up to and including the term in $x^{15}$.<br>(b) Use your expansion to estimate $\\int_0^{0.1} t^2\\cos(t^3)\\,dt$ correct to 5 decimal places.`,
      parts: [
        {
          id: "p1",
          label: "(a) Series for $\\int_0^x t^2\\cos(t^3)\\,dt$ (up to $x^{15}$):",
          type: "text",
          placeholder: "Format: ax^3 + bx^9 + cx^15",
          hint: "Expand t² cos(t³) = t²(1 - t⁶/2! + t¹²/4!) first, then integrate",
          symbols: ["^3", "^9", "^15", "-"],
          accepted: [
            "1/3x^3-1/18x^9+1/360x^15",
            "(1/3)x^3-(1/18)x^9+(1/360)x^15",
            "x^3/3-x^9/18+x^15/360"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Estimated integral at $x = 0.1$ (5 d.p.) $=$",
          type: "text",
          placeholder: "Enter 5 d.p. decimal",
          hint: "Substitute x = 0.1 into your polynomial",
          symbols: [],
          accepted: ["0.00033"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $t^2\\cos(t^3) = t^2\\left(1 - \\frac{t^6}{2} + \\frac{t^{12}}{24} + \\dots\\right) = t^2 - \\frac{t^8}{2} + \\frac{t^{14}}{24} + \\dots$<br>Integrating from $0$ to $x$: $\\frac{x^3}{3} - \\frac{x^9}{18} + \\frac{x^{15}}{360} + \\dots$<br><strong>(b)</strong> At $x = 0.1$, $\\frac{0.1^3}{3} - \\frac{0.1^9}{18} + \\dots \\approx 0.00033$ (5 d.p.).`
    },
    {
      id: "YIJC-2025-P2-Q5c",
      skillId: "5.2.3",
      source: "YIJC Prelim 2025 P2 Q5(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that the Maclaurin series for $y = \\ln(1 + e^x)$ is $\\ln 2 + \\frac{1}{2}x + \\frac{1}{8}x^2 - \\frac{1}{192}x^4 + \\dots$, deduce the Maclaurin series for $$\\frac{e^{2x}}{1 + e^{2x}}$$ up to and including the term in $x^3$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series (up to $x^3$):",
          type: "text",
          placeholder: "Format: a + bx + cx^3",
          hint: "Note d/dx[ln(1 + e^(2x))] = 2e^(2x)/(1 + e^(2x)), so replace x by 2x and differentiate!",
          symbols: ["^3", "-"],
          accepted: [
            "1/2+1/2x-1/6x^3",
            "0.5+0.5x-1/6x^3",
            "1/2+x/2-x^3/6",
            "0.5+0.5x-(1/6)x^3"
          ],
          traps: [
            {
              match: ["1/2+1/2x+1/6x^3", "0.5+0.5x+1/6x^3"],
              msg: "Sign Check: Differentiating $-\\frac{1}{192}(2x)^4 = -\\frac{16}{192}x^4 = -\\frac{1}{12}x^4$ gives $-\\frac{4}{12}x^3 = -\\frac{1}{3}x^3$, and dividing by $2$ gives $-\\frac{1}{6}x^3$."
            }
          ]
        }
      ],
      solutionHtml: `Replacing $x$ with $2x$: $\\ln(1 + e^{2x}) = \\ln 2 + x + \\frac{1}{2}x^2 - \\frac{1}{12}x^4 + \\dots$<br>Differentiating w.r.t. $x$: $\\frac{2e^{2x}}{1 + e^{2x}} = 1 + x - \\frac{1}{3}x^3 + \\dots \\implies \\frac{e^{2x}}{1 + e^{2x}} = \\frac{1}{2} + \\frac{1}{2}x - \\frac{1}{6}x^3 + \\dots$`
    },
    {
      id: "EJC-2024-P1-Q7bc",
      skillId: "5.2.3",
      source: "EJC Prelim 2024 P1 Q7(b)(c)",
      tier: 2,
      ao: "AO2",
      promptHtml: `(a) Using standard series from MF27, find the Maclaurin series for $f(x) = (1 - \\sin x)^{-2}$ up to and including the term in $x^3$.<br>(b) By differentiating your result in (a), deduce the series expansion for $$\\frac{2\\cos x}{(1 - \\sin x)^3}$$ up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Expansion of $(1 - \\sin x)^{-2}$ (up to $x^3$):",
          type: "text",
          placeholder: "Format: 1 + ax + bx^2 + cx^3",
          hint: "Substitute u = -(x - x³/6) into 1 - 2u + 3u² - 4u³",
          symbols: ["^2", "^3"],
          accepted: [
            "1+2x+3x^2+11/3x^3",
            "1+2x+3x^2+(11/3)x^3",
            "1+2x+3x^2+11x^3/3"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Expansion of $\\frac{2\\cos x}{(1 - \\sin x)^3}$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Notice d/dx[(1 - sin x)^(-2)] = 2cos x / (1 - sin x)³",
          symbols: ["^2"],
          accepted: [
            "2+6x+11x^2",
            "2+6x+11x^2+..."
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(1 - \\sin x)^{-2} = 1 + 2\\sin x + 3\\sin^2 x + 4\\sin^3 x + \\dots \\approx 1 + 2\\left(x - \\frac{x^3}{6}\\right) + 3x^2 + 4x^3 = 1 + 2x + 3x^2 + \\frac{11}{3}x^3 + \\dots$<br><strong>(b)</strong> Differentiating w.r.t. $x$ gives $\\frac{2\\cos x}{(1 - \\sin x)^3} = 2 + 6x + 11x^2 + \\dots$`
    },
    {
      id: "SAJC-2024-P2-Q4ii-iii",
      skillId: "5.2.3",
      source: "SAJC Prelim 2024 P2 Q4(ii)(iii)",
      tier: 2,
      ao: "AO2",
      promptHtml: `Given that $\\ln(\\cos x) = -\\frac{1}{2}x^2 - \\frac{1}{12}x^4 + \\dots$, use this result and standard series from MF27 up to $x^4$ to find an approximate value for $$\\int_0^{0.08} \\ln\\left(\\frac{\\cos^3 x}{1 - x}\\right)dx,$$ giving your answer correct to 7 decimal places.`,
      parts: [
        {
          id: "p1",
          label: "Approximate integral (7 d.p.) $=$",
          type: "text",
          placeholder: "Enter 7 d.p. decimal",
          hint: "Split ln(cos³x / (1 - x)) = 3ln(cos x) - ln(1 - x) first",
          symbols: [],
          accepted: ["0.0030327"],
          traps: []
        }
      ],
      solutionHtml: `$\\ln\\left(\\frac{\\cos^3 x}{1 - x}\\right) = 3\\ln(\\cos x) - \\ln(1 - x) \\approx 3\\left(-\\frac{1}{2}x^2 - \\frac{1}{12}x^4\\right) - \\left(-x - \\frac{1}{2}x^2 - \\frac{1}{3}x^3 - \\frac{1}{4}x^4\\right) = x - x^2 + \\frac{1}{3}x^3 + \\dots$<br>Integrating from $0$ to $0.08$: $\\left[\\frac{1}{2}x^2 - \\frac{1}{3}x^3 + \\frac{1}{12}x^4\\right]_0^{0.08} \\approx 0.0030327$ (7 d.p.).`
    },
    {
      id: "EJC-2023-P1-Q9abc",
      skillId: "5.2.3",
      source: "EJC Prelim 2023 P1 Q9(a)(b)(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `(a) Using standard series, find the Maclaurin expansion of $\\frac{1}{\\sqrt{1 - x^2}}$ up to and including the term in $x^4$.<br>(b) Hence deduce the Maclaurin series for $\\cos^{-1} x$ up to and including the term in $x^5$.<br>(c) Using your result in (b), estimate $\\int_0^{0.5} \\cos^{-1} x\\,dx$ to 5 significant figures.`,
      parts: [
        {
          id: "p1",
          label: "(b) Maclaurin series for $\\cos^{-1} x$ (up to $x^5$):",
          type: "text",
          placeholder: "Format: π/2 - x - ...",
          hint: "Integrate -1/√(1 - t²) from 0 to x, noting cos⁻¹(0) = π/2",
          symbols: ["π", "^3", "^5", "-"],
          accepted: [
            "π/2-x-1/6x^3-3/40x^5",
            "pi/2-x-(1/6)x^3-(3/40)x^5",
            "π/2-x-x^3/6-3x^5/40",
            "pi/2-x-x^3/6-3x^5/40"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(c) Estimated integral (5 s.f.) $=$",
          type: "text",
          placeholder: "Enter 5 s.f. decimal",
          hint: "Integrate your x⁵ polynomial from 0 to 0.5",
          symbols: [],
          accepted: ["0.65760", "0.6576"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(1 - x^2)^{-\\frac{1}{2}} = 1 + \\frac{1}{2}x^2 + \\frac{3}{8}x^4 + \\dots$<br><strong>(b)</strong> Since $\\frac{d}{dx}(\\cos^{-1} x) = -\\frac{1}{\\sqrt{1 - x^2}}$ and $\\cos^{-1} 0 = \\frac{\\pi}{2}$:<br>$$\\cos^{-1} x = \\frac{\\pi}{2} - \\int_0^x \\left(1 + \\frac{1}{2}t^2 + \\frac{3}{8}t^4\\right)dt = \\frac{\\pi}{2} - x - \\frac{1}{6}x^3 - \\frac{3}{40}x^5 + \\dots$$<br><strong>(c)</strong> $\\int_0^{0.5} \\left(\\frac{\\pi}{2} - x - \\frac{1}{6}x^3 - \\frac{3}{40}x^5\\right)dx = \\left[\\frac{\\pi}{2}x - \\frac{1}{2}x^2 - \\frac{1}{24}x^4 - \\frac{1}{80}x^6\\right]_0^{0.5} \\approx 0.65760$ (5 s.f.).`
    },
    {
      id: "NJC-2024-P1-Q7ii-iii",
      skillId: "5.2.3",
      source: "NJC Prelim 2024 P1 Q7(ii)(iii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Given that the first four terms of the Maclaurin series for $y = \\csc\\left(2x + \\frac{\\pi}{4}\\right)$ are $\\sqrt{2} - 2\\sqrt{2}x + 6\\sqrt{2}x^2 - \\frac{44}{3}\\sqrt{2}x^3$, deduce an approximation for $$\\csc\\left(\\frac{13\\pi}{50}\\right)\\cot\\left(\\frac{13\\pi}{50}\\right)$$ in the form $\\sqrt{2}(p + q\\pi + r\\pi^2)$, stating the exact rational constants $p, q, r$.`,
      parts: [
        {
          id: "p1",
          label: "Exact rational values of $p, q, r$ (comma-separated):",
          type: "text",
          placeholder: "e.g. 1, -3/100, 11/20000",
          hint: "Differentiate y = cosec(2x + π/4) to get -2cosec(2x + π/4)cot(2x + π/4), then set 2x + π/4 = 13π/50 => x = π/200",
          symbols: ["-"],
          accepted: ["1,-3/100,11/20000"],
          traps: []
        }
      ],
      solutionHtml: `Differentiating $y = \\csc\\left(2x + \\frac{\\pi}{4}\\right)$ gives:<br>$$-2\\csc\\left(2x + \\frac{\\pi}{4}\\right)\\cot\\left(2x + \\frac{\\pi}{4}\\right) = -2\\sqrt{2} + 12\\sqrt{2}x - 44\\sqrt{2}x^2 + \\dots$$<br>Dividing by $-2$: $\\csc\\left(2x + \\frac{\\pi}{4}\\right)\\cot\\left(2x + \\frac{\\pi}{4}\\right) \\approx \\sqrt{2}(1 - 6x + 22x^2)$.<br>Set $2x + \\frac{\\pi}{4} = \\frac{13\\pi}{50} \\Rightarrow 2x = \\frac{\\pi}{100} \\Rightarrow x = \\frac{\\pi}{200}$.<br>Substituting $x = \\frac{\\pi}{200}$ gives $\\sqrt{2}\\left(1 - \\frac{3}{100}\\pi + \\frac{11}{20000}\\pi^2\\right)$, so $p = 1,\\; q = -\\frac{3}{100},\\; r = \\frac{11}{20000}$.`
    },
    {
      id: "DHS-2023-P1-Q6ab",
      skillId: "5.2.3",
      source: "DHS Prelim 2023 P1 Q6(a)(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `(a) Find the Maclaurin expansion of $f(x) = e^{\\sin 3x}$ in ascending powers of $x$ up to and including the term in $x^3$.<br>(b) Hence obtain an approximate value for $$\\int_{0.1}^{0.2} \\left(\\frac{2}{x}\\right)^2 e^{\\sin 3x}\\,dx$$ correct to 4 decimal places.`,
      parts: [
        {
          id: "p1",
          label: "(a) Expansion of $e^{\\sin 3x}$ (up to $x^3$):",
          type: "text",
          placeholder: "Format: 1 + ax + bx^2",
          hint: "Notice the x³ terms cancel out completely!",
          symbols: ["^2"],
          accepted: [
            "1+3x+9/2x^2",
            "1+3x+(9/2)x^2",
            "1+3x+4.5x^2",
            "1+3x+9x^2/2"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Approximate definite integral (4 d.p.) $=$",
          type: "text",
          placeholder: "Enter 4 d.p. decimal",
          hint: "Integrate 4(x^(-2) + 3x^(-1) + 9/2) from 0.1 to 0.2",
          symbols: [],
          accepted: ["30.1178"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $e^{\\sin 3x} = 1 + \\left(3x - \\frac{27}{6}x^3\\right) + \\frac{1}{2!}(3x)^2 + \\frac{1}{3!}(3x)^3 + \\dots = 1 + 3x + \\frac{9}{2}x^2 + 0x^3 + \\dots$<br><strong>(b)</strong> $\\int_{0.1}^{0.2} \\frac{4}{x^2}\\left(1 + 3x + \\frac{9}{2}x^2\\right)dx = 4\\left[-\\frac{1}{x} + 3\\ln x + \\frac{9}{2}x\\right]_{0.1}^{0.2} = 4\\left(5 + 3\\ln 2 + 0.45\\right) \\approx 30.1178$.`
    },

    // =========================================================================
    // SKILL 5.2.4: SMALL-ANGLE & GEOMETRIC APPROXIMATIONS (11 QUESTIONS)
    // =========================================================================
    {
      id: "ASRJC-2025-P1-Q3",
      skillId: "5.2.4",
      source: "ASRJC Prelim 2025 P1 Q3",
      tier: 1,
      ao: "AO1",
      promptHtml: `A circle has centre $O$ and radius $r$, with points $A$ and $B$ on the circumference such that $\\angle AOB = \\theta$ radians, where $\\theta$ is small. $AC$ is a tangent to the circle at $A$ and $OBC$ is a straight line.<br>Given that chord $AB \\approx r\\theta$, the perimeter of $\\triangle ABC$ is approximated by $r\\theta(a + b\\theta)$. Find the exact constants $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact constant $a =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Perimeter = AB + AC + BC = AB + r tan θ + (r sec θ - r)",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact constant $b =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use sec θ ≈ 1 + ½θ² and tan θ ≈ θ",
          symbols: [],
          accepted: ["1/2", "0.5"],
          traps: []
        }
      ],
      solutionHtml: `Since $\\angle OAC = \\frac{\\pi}{2}$, $AC = r\\tan\\theta$ and $OC = r\\sec\\theta \\Rightarrow BC = r(\\sec\\theta - 1)$.<br>Perimeter $= AB + AC + BC \\approx r\\theta + r\\theta + r\\left(1 + \\frac{1}{2}\\theta^2 - 1\\right) = r\\theta\\left(2 + \\frac{1}{2}\\theta\\right)$, so $a = 2$ and $b = \\frac{1}{2}$.`
    },
    {
      id: "VJC-2023-P1-Q3b",
      skillId: "5.2.4",
      source: "VJC Prelim 2023 P1 Q3(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $\\theta$ is a sufficiently small angle, simplify $$\\theta(\\sqrt{3} + \\sin 2\\theta) - 2\\cos\\left(\\frac{\\pi}{3} - \\theta\\right)$$ up to and including the term in $\\theta^2$.`,
      parts: [
        {
          id: "p1",
          label: "Quadratic approximation:",
          type: "text",
          placeholder: "Format: a + bθ^2",
          hint: "Expand cos(π/3 - θ) = ½cos θ + (√3/2)sin θ first",
          symbols: ["θ", "^2", "-"],
          accepted: [
            "-1+5/2θ^2",
            "5/2θ^2-1",
            "(5/2)θ^2-1",
            "2.5θ^2-1",
            "-1+2.5θ^2",
            "5/2theta^2-1",
            "-1+5/2theta^2"
          ],
          traps: []
        }
      ],
      solutionHtml: `$2\\cos\\left(\\frac{\\pi}{3} - \\theta\\right) = 2\\left(\\frac{1}{2}\\cos\\theta + \\frac{\\sqrt{3}}{2}\\sin\\theta\\right) \\approx \\left(1 - \\frac{1}{2}\\theta^2\\right) + \\sqrt{3}\\theta$.<br>Thus $\\theta(\\sqrt{3} + 2\\theta) - \\left(1 - \\frac{1}{2}\\theta^2 + \\sqrt{3}\\theta\\right) = \\frac{5}{2}\\theta^2 - 1$.`
    },
    {
      id: "MI-2024-P2-Q5a",
      skillId: "5.2.4",
      source: "MI Prelim 2024 P2 Q5(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $x$ is a sufficiently small angle, find the series expansion for $$\\frac{\\cos 2x}{(1 + \\tan x)^2}$$ up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "Quadratic approximation:",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Use cos 2x ≈ 1 - 2x² and (1 + x)^(-2) ≈ 1 - 2x + 3x²",
          symbols: ["^2", "-"],
          accepted: [
            "1-2x+x^2",
            "1-2x+x^2+..."
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{\\cos 2x}{(1 + \\tan x)^2} \\approx (1 - 2x^2)(1 + x)^{-2} \\approx (1 - 2x^2)(1 - 2x + 3x^2) \\approx 1 - 2x + (3 - 2)x^2 = 1 - 2x + x^2$.`
    },
    {
      id: "TJC-2023-P2-Q3a",
      skillId: "5.2.4",
      source: "TJC Prelim 2023 P2 Q3(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Using suitable small-angle approximations and standard series from MF27, find the Maclaurin series for $$\\frac{2\\cos 2x}{1 + \\sin 2x}$$ up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "Quadratic approximation:",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Use cos 2x ≈ 1 - 2x² and (1 + 2x)^(-1) ≈ 1 - 2x + 4x²",
          symbols: ["^2", "-"],
          accepted: [
            "2-4x+4x^2",
            "2-4x+4x^2+..."
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{2\\cos 2x}{1 + \\sin 2x} \\approx 2(1 - 2x^2)(1 + 2x)^{-1} \\approx 2(1 - 2x^2)(1 - 2x + 4x^2) \\approx 2(1 - 2x + 2x^2) = 2 - 4x + 4x^2$.`
    },
    {
      id: "RI-2025-P2-Q2a",
      skillId: "5.2.4",
      source: "RI Prelim 2025 P2 Q2(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In $\\triangle ABC$, $AB = 2$, $\\angle CAB = x$ radians, and $\\angle CBA = \\frac{\\pi}{6}$ radians, giving $$AC = \\frac{2}{\\cos x + \\sqrt{3}\\sin x}.$$<br>Given that $x$ is sufficiently small, $AC \\approx a + bx + cx^2$. Find the exact constants $a, b, c$.`,
      parts: [
        {
          id: "p1",
          label: "Exact constants $a, b, c$ (comma-separated):",
          type: "text",
          placeholder: "e.g. 2, -2√3, 7",
          hint: "Write 2(1 + √3 x - ½x²)^(-1) and expand up to x²",
          symbols: ["√", "-"],
          accepted: [
            "2,-2√3,7",
            "2,-2sqrt(3),7"
          ],
          traps: []
        }
      ],
      solutionHtml: `$AC \\approx 2\\left(1 + \\sqrt{3}x - \\frac{1}{2}x^2\\right)^{-1} \\approx 2\\left[1 - \\left(\\sqrt{3}x - \\frac{1}{2}x^2\\right) + (\\sqrt{3}x)^2\\right] = 2\\left(1 - \\sqrt{3}x + \\frac{7}{2}x^2\\right) = 2 - 2\\sqrt{3}x + 7x^2$.<br>Thus $a = 2,\\; b = -2\\sqrt{3},\\; c = 7$.`
    },
    {
      id: "EJC-2025-P1-Q3",
      skillId: "5.2.4",
      source: "EJC Prelim 2025 P1 Q3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In right-angled $\\triangle ABC$ with $\\angle C = \\frac{\\pi}{2}$, $AB = 13\\text{ cm}$, $BC = 5\\text{ cm}$, and $X$ lies on $BC$ such that $\\angle BAX = \\alpha$ radians, giving $$AX = \\frac{156}{12\\cos\\alpha + 5\\sin\\alpha}.$$<br>For sufficiently small $\\alpha$, $AX \\approx 13 + p\\alpha + q\\alpha^2$. Find the exact fractions $p$ and $q$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact fraction $p =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Factor out 12 from denominator: 13(1 + (5/12)α - ½α²)^(-1)",
          symbols: ["-"],
          accepted: ["-65/12"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact fraction $q =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Compute 13 × (1/2 + 25/144)",
          symbols: [],
          accepted: ["1261/144"],
          traps: []
        }
      ],
      solutionHtml: `$AX \\approx \\frac{156}{12}\\left(1 + \\frac{5}{12}\\alpha - \\frac{1}{2}\\alpha^2\\right)^{-1} = 13\\left[1 - \\left(\\frac{5}{12}\\alpha - \\frac{1}{2}\\alpha^2\\right) + \\frac{25}{144}\\alpha^2\\right] = 13 - \\frac{65}{12}\\alpha + \\frac{1261}{144}\\alpha^2$.<br>Hence $p = -\\frac{65}{12}$ and $q = \\frac{1261}{144}$.`
    },
    {
      id: "TJC-2025-P1-Q4",
      skillId: "5.2.4",
      source: "TJC Prelim 2025 P1 Q4",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In $\\triangle ABC$, $AC = 1$, $\\angle BAC = \\frac{\\pi}{3}$ radians, and $\\angle ABC = \\left(\\frac{\\pi}{6} + \\theta\\right)$ radians, giving $$BC = \\frac{\\sqrt{3}}{\\cos\\theta + \\sqrt{3}\\sin\\theta}.$$<br>For sufficiently small $\\theta$, $BC \\approx \\sqrt{3}(1 + a\\theta + b\\theta^2)$. Find the exact constants $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact constant $a =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Expand (1 + √3 θ - ½θ²)^(-1)",
          symbols: ["√", "-"],
          accepted: ["-√3", "-sqrt(3)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact constant $b =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Combine +½θ² and +(√3 θ)²",
          symbols: [],
          accepted: ["7/2", "3.5"],
          traps: []
        }
      ],
      solutionHtml: `$BC \\approx \\sqrt{3}\\left(1 + \\sqrt{3}\\theta - \\frac{1}{2}\\theta^2\\right)^{-1} \\approx \\sqrt{3}\\left(1 - \\sqrt{3}\\theta + \\frac{1}{2}\\theta^2 + 3\\theta^2\\right) = \\sqrt{3}\\left(1 - \\sqrt{3}\\theta + \\frac{7}{2}\\theta^2\\right)$, so $a = -\\sqrt{3}$ and $b = \\frac{7}{2}$.`
    },
    {
      id: "SAJC-2025-P2-Q3",
      skillId: "5.2.4",
      source: "SAJC Prelim 2025 P2 Q3",
      tier: 2,
      ao: "AO2",
      promptHtml: `In a geometric configuration with equilateral $\\triangle ABC$ of side $2$ and right-angled $\\triangle AED$ with $\\angle ADE = \\frac{\\pi}{4} + x$, it is shown that $$BD = 1 + \\frac{\\sqrt{3}}{\\tan\\left(\\frac{\\pi}{4} + x\\right)}.$$<br>For sufficiently small $x$, $BD \\approx a + bx + cx^2$. Find the exact constants $a, b, c$.`,
      parts: [
        {
          id: "p1",
          label: "Exact constants $a, b, c$ (comma-separated):",
          type: "text",
          placeholder: "e.g. 1+√3, -2√3, 2√3",
          hint: "Use cot(π/4 + x) = (1 - tan x)/(1 + tan x) ≈ (1 - x)(1 - x + x²)",
          symbols: ["√", "-"],
          accepted: [
            "1+√3,-2√3,2√3",
            "1+sqrt(3),-2sqrt(3),2sqrt(3)"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{1}{\\tan(\\frac{\\pi}{4} + x)} = \\frac{1 - \\tan x}{1 + \\tan x} \\approx (1 - x)(1 + x)^{-1} \\approx (1 - x)(1 - x + x^2) \\approx 1 - 2x + 2x^2$.<br>Thus $BD \\approx 1 + \\sqrt{3}(1 - 2x + 2x^2) = (1 + \\sqrt{3}) - 2\\sqrt{3}x + 2\\sqrt{3}x^2$.`
    },
    {
      id: "TMJC-2024-P1-Q4",
      skillId: "5.2.4",
      source: "TMJC Prelim 2024 P1 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `In isosceles $\\triangle OAB$, $OA = OB = r\\text{ cm}$, $AB = 2\\text{ cm}$, and $\\angle AOB = \\frac{\\pi}{3} - \\theta$ radians, giving $$r^2 = \\frac{4}{2 - \\sqrt{3}\\sin\\theta - \\cos\\theta}.$$<br>Given that $\\theta$ is sufficiently small, $r \\approx 2 + a\\theta + b\\theta^2$. Find the exact constants $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact constant $a =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Take square root first: r = 2(2 - √3 sin θ - cos θ)^(-1/2) = 2(1 - √3 θ + ½θ²)^(-1/2)",
          symbols: ["√"],
          accepted: ["√3", "sqrt(3)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact constant $b =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Apply (1 + u)^(-1/2) ≈ 1 - ½u + (3/8)u² with u = -√3 θ + ½θ²",
          symbols: [],
          accepted: ["7/4", "1.75"],
          traps: []
        }
      ],
      solutionHtml: `$r = 2\\left(2 - \\sqrt{3}\\sin\\theta - \\cos\\theta\\right)^{-\\frac{1}{2}} \\approx 2\\left(2 - \\sqrt{3}\\theta - 1 + \\frac{1}{2}\\theta^2\\right)^{-\\frac{1}{2}} = 2\\left(1 - \\sqrt{3}\\theta + \\frac{1}{2}\\theta^2\\right)^{-\\frac{1}{2}}$.<br>Expanding: $2\\left[1 - \\frac{1}{2}\\left(-\\sqrt{3}\\theta + \\frac{1}{2}\\theta^2\\right) + \\frac{3}{8}(-\\sqrt{3}\\theta)^2\\right] = 2\\left(1 + \\frac{\\sqrt{3}}{2}\\theta + \\frac{7}{8}\\theta^2\\right) = 2 + \\sqrt{3}\\theta + \\frac{7}{4}\\theta^2$, so $a = \\sqrt{3}$ and $b = \\frac{7}{4}$.`
    },
    {
      id: "RI-2025-Promo-Q5",
      skillId: "5.2.4",
      source: "RI Promo 2025 Q5",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `In $\\triangle ABC$, $AB = 2$, $BC = \\sqrt{3}$, $AC = x$, and $\\angle ABC = \\frac{\\pi}{6} + \\theta$ radians, giving $x^2 = 7 - 6\\cos\\theta + 2\\sqrt{3}\\sin\\theta$ and $x\\frac{d^2x}{d\\theta^2} + \\left(\\frac{dx}{d\\theta}\\right)^2 = 3\\cos\\theta - \\sqrt{3}\\sin\\theta$.<br>(a) Find the Maclaurin expansion for $x$ up to and including the term in $\\theta^3$.<br>(b) Deduce the approximate value of $x$ when $\\angle ABC = 35^\\circ$, giving your answer to 6 decimal places.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin expansion for $x$ (up to $\\theta^3$):",
          type: "text",
          placeholder: "Format: a + bθ + cθ^3",
          hint: "At θ = 0, x = 1, dx/dθ = √3, and d²x/dθ² = 0",
          symbols: ["√", "θ", "^3", "-"],
          accepted: [
            "1+√3θ-√3/6θ^3",
            "1+sqrt(3)θ-(sqrt(3)/6)θ^3",
            "1+√3theta-√3/6theta^3",
            "1+sqrt(3)theta-(sqrt(3)/6)theta^3"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Approximate value of $x$ at $35^\\circ$ (6 d.p.) $=$",
          type: "text",
          placeholder: "Enter 6 d.p. decimal",
          hint: "Convert 35° - 30° = 5° into radians: θ = π/36",
          symbols: [],
          accepted: ["1.150958"],
          traps: [
            {
              match: ["9.660254"],
              msg: "Radian Conversion Trap: Maclaurin series for trig functions require $\\theta$ in radians! Convert $5^\\circ = \\frac{5\\pi}{180} = \\frac{\\pi}{36}\\text{ rad}$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> At $\\theta = 0$: $x(0) = 1$, $2x\\frac{dx}{d\\theta} = 6\\sin\\theta + 2\\sqrt{3}\\cos\\theta \\Rightarrow x'(0) = \\sqrt{3}$, and $x''(0) + 3 = 3 \\Rightarrow x''(0) = 0$.<br>Differentiating $x\\frac{d^2x}{d\\theta^2} + \\left(\\frac{dx}{d\\theta}\\right)^2 = 3\\cos\\theta - \\sqrt{3}\\sin\\theta$ gives $x\\frac{d^3x}{d\\theta^3} + 3\\frac{dx}{d\\theta}\\frac{d^2x}{d\\theta^2} = -3\\sin\\theta - \\sqrt{3}\\cos\\theta$.<br>At $\\theta = 0$: $x'''(0) = -\\sqrt{3}$, so $x = 1 + \\sqrt{3}\\theta - \\frac{\\sqrt{3}}{6}\\theta^3 + \\dots$<br><strong>(b)</strong> When $\\angle ABC = 35^\\circ$, $\\theta = 5^\\circ = \\frac{\\pi}{36}\\text{ rad}$, giving $x \\approx 1 + \\sqrt{3}\\left(\\frac{\\pi}{36}\\right) - \\frac{\\sqrt{3}}{6}\\left(\\frac{\\pi}{36}\\right)^3 \\approx 1.150958$.`
    },
    {
      id: "SAJC-2023-P2-Q2",
      skillId: "5.2.4",
      source: "SAJC Prelim 2023 P2 Q2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `In $\\triangle PQR$, $\\angle PRQ = \\frac{2\\pi}{3}$, $\\angle RPQ = \\frac{\\pi}{6} + \\theta$, and $PR = a$, giving $$PQ = \\frac{\\sqrt{3}a}{\\cos\\theta - \\sqrt{3}\\sin\\theta}.$$<br>(a) For sufficiently small $\\theta$, $PQ \\approx \\sqrt{3}a(1 + b\\theta + c\\theta^2)$. Find the exact constants $b$ and $c$.<br>(b) Using your graphing calculator, find the upper bound $k$ (to 3 s.f.) for $\\theta > 0$ such that the percentage error in this approximation is less than $5\\%$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact constants $b, c$ (comma-separated):",
          type: "text",
          placeholder: "e.g. √3, 7/2",
          hint: "Expand (1 - √3 θ - ½θ²)^(-1)",
          symbols: ["√"],
          accepted: [
            "√3,7/2",
            "sqrt(3),7/2",
            "√3,3.5",
            "sqrt(3),3.5"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Upper bound $k$ (3 s.f.) $=$",
          type: "text",
          placeholder: "Enter 3 s.f. decimal",
          hint: "Solve |(approx - exact)/exact| = 0.05 via GC",
          symbols: [],
          accepted: ["0.194"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $PQ \\approx \\sqrt{3}a\\left(1 - \\sqrt{3}\\theta - \\frac{1}{2}\\theta^2\\right)^{-1} \\approx \\sqrt{3}a\\left(1 + \\sqrt{3}\\theta + \\frac{1}{2}\\theta^2 + 3\\theta^2\\right) = \\sqrt{3}a\\left(1 + \\sqrt{3}\\theta + \\frac{7}{2}\\theta^2\\right)$, so $b = \\sqrt{3}$ and $c = \\frac{7}{2}$.<br><strong>(b)</strong> Solving $\\left|\\frac{(1 + \\sqrt{3}\\theta + \\frac{7}{2}\\theta^2) - (\\cos\\theta - \\sqrt{3}\\sin\\theta)^{-1}}{(\\cos\\theta - \\sqrt{3}\\sin\\theta)^{-1}}\\right| = 0.05$ via GC gives $0 < \\theta < 0.194$.`
    }
  ]
};
