window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 5.2: MACLAURIN SERIES (76 MODIFIED ADAPTIVE QUESTIONS)
// ============================================================================
window.TOPIC_BANKS["5.2"] = {
  topicId: "5.2",
  topicTitle: "Topic 5.2 Maclaurin Series",
  recommendedMasteryStreak: 4,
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
    // SKILL 5.2.1: MACLAURIN SERIES VIA REPEATED DIFFERENTIATION (19 QUESTIONS)
    // =========================================================================
    {
      id: "M-5.2.1-T1A",
      skillId: "5.2.1",
      source: "Modified from ASRJC Prelim 2025 P2 Q3",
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
          accepted: ["1/5x-1/375x^3", "(1/5)x-(1/375)x^3", "x/5-x^3/375", "0.2x-1/375x^3"],
          traps: [
            {
              match: ["1/5x-2/375x^3", "x/5-2x^3/375"],
              msg: "Factorial Trap: Don't forget to divide $y'''(0) = -\\frac{2}{125}$ by $3! = 6$, giving $-\\frac{2}{125 \\times 6} = -\\frac{1}{375}$."
            }
          ]
        }
      ],
      solutionHtml: `At $x = 0$: $y(0) = 0$, $\\frac{dy}{dx} = \\frac{5}{25 + x^2} \\Rightarrow y'(0) = \\frac{1}{5}$, and $y''(0) = 0$.<br>Differentiating $(25 + x^2)\\frac{d^2y}{dx^2} + 2x\\frac{dy}{dx} = 0$ gives $(25 + x^2)\\frac{d^3y}{dx^3} + 4x\\frac{d^2y}{dx^2} + 2\\frac{dy}{dx} = 0$.<br>At $x = 0$: $25y'''(0) + 2\\left(\\frac{1}{5}\\right) = 0 \\Rightarrow y'''(0) = -\\frac{2}{125}$.<br>Thus $y = \\frac{1}{5}x - \\frac{1}{375}x^3 + \\dots$`
    },
    {
      id: "M-5.2.1-T1B",
      skillId: "5.2.1",
      source: "Modified from MI Prelim 2025 P1 Q8",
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
          accepted: ["1+2x+2x^2", "1+2x+2x^2+..."],
          traps: [
            {
              match: ["1+2x+4x^2"],
              msg: "Factorial Trap: Divide $y''(0) = 4$ by $2! = 2$ to get $2x^2$, not $4x^2$."
            }
          ]
        }
      ],
      solutionHtml: `Squaring $\\sqrt{1 - x^2}\\frac{dy}{dx} = 2y$ gives $(1 - x^2)\\left(\\frac{dy}{dx}\\right)^2 = 4y^2$.<br>Differentiating w.r.t. $x$ and dividing by $2\\frac{dy}{dx}$ gives $(1 - x^2)\\frac{d^2y}{dx^2} - x\\frac{dy}{dx} = 4y$.<br>At $x = 0$: $y(0) = 1$, $y'(0) = 2$, and $y''(0) = 4$. Hence $y = 1 + 2x + 2x^2 + \\dots$`
    },
    {
      id: "M-5.2.1-T1C",
      skillId: "5.2.1",
      source: "Modified from TMJC Promo 2025 Q7(i)(ii)",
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
          accepted: ["x-1/2x^2", "x-(1/2)x^2", "x-0.5x^2", "x-x^2/2"],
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
      solutionHtml: `<strong>(a)</strong> Differentiating $(1 + x)\\frac{dy}{dx} = 1 + y^2$ gives $(1 + x)\\frac{d^2y}{dx^2} + \\frac{dy}{dx} = 2y\\frac{dy}{dx}$. At $x = 0$: $y(0) = 0, y'(0) = 1, y''(0) = -1 \\Rightarrow y = x - \\frac{1}{2}x^2 + \\dots$<br><strong>(b)</strong> The tangent at $x = 0$ is $y = x$.`
    },
    {
      id: "M-5.2.1-T1D",
      skillId: "5.2.1",
      source: "Modified from RVHS Promo 2025 Q8(a)(b)",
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
          accepted: ["1+x-3/2x^2", "1+x-(3/2)x^2", "1+x-1.5x^2", "1+x-3x^2/2"],
          traps: []
        }
      ],
      solutionHtml: `Rewrite as $(1 + 2x)y\\frac{dy}{dx} = 1$. Differentiating w.r.t. $x$:<br>$$2y\\frac{dy}{dx} + (1 + 2x)\\left(\\frac{dy}{dx}\\right)^2 + (1 + 2x)y\\frac{d^2y}{dx^2} = 0.$$<br>At $x = 0$: $y(0) = 1$, $y'(0) = 1$, so $2 + 1 + y''(0) = 0 \\Rightarrow y''(0) = -3$. Hence $y = 1 + x - \\frac{3}{2}x^2 + \\dots$`
    },
    {
      id: "M-5.2.1-T1E",
      skillId: "5.2.1",
      source: "Modified from CJC Prelim 2022 P1 Q5(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $y = \\sqrt{1 + \\cos^2 x}$, which satisfies $2y\\frac{dy}{dx} + \\sin 2x = 0$.<br>By repeated differentiation, find the Maclaurin expansion for $y$ up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series for $y$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: √2 + bx^2",
          hint: "At x = 0, y = √2 and dy/dx = 0",
          symbols: ["√", "^2", "-"],
          accepted: [
            "√2-√2/4x^2",
            "sqrt(2)-sqrt(2)/4x^2",
            "√2-(√2/4)x^2",
            "√2-1/(2√2)x^2",
            "sqrt(2)-1/(2sqrt(2))x^2"
          ],
          traps: []
        }
      ],
      solutionHtml: `At $x = 0$: $y(0) = \\sqrt{2}$, $y'(0) = 0$.<br>Differentiating $2y\\frac{dy}{dx} + \\sin 2x = 0$ gives $2\\left(\\frac{dy}{dx}\\right)^2 + 2y\\frac{d^2y}{dx^2} + 2\\cos 2x = 0$.<br>At $x = 0$: $2\\sqrt{2}y''(0) + 2 = 0 \\Rightarrow y''(0) = -\\frac{1}{\\sqrt{2}} = -\\frac{\\sqrt{2}}{2}$.<br>Thus $y = \\sqrt{2} - \\frac{\\sqrt{2}}{4}x^2 + \\dots$`
    },
    {
      id: "M-5.2.1-T1F",
      skillId: "5.2.1",
      source: "Modified from TJC Promo 2023 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $2y = \\cos^{-1}(x^2)$, which satisfies $(\\sin 2y)\\frac{dy}{dx} = -x$.<br>By further differentiation, find the Maclaurin series of $y$ in ascending powers of $x$, up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series for $y$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: π/4 + bx^2",
          hint: "At x = 0, 2y = cos⁻¹(0) = π/2 => y(0) = π/4",
          symbols: ["π", "^2", "-"],
          accepted: ["π/4-1/2x^2", "pi/4-1/2x^2", "π/4-(1/2)x^2", "π/4-0.5x^2", "π/4-x^2/2"],
          traps: []
        }
      ],
      solutionHtml: `At $x = 0$: $2y(0) = \\frac{\\pi}{2} \\Rightarrow y(0) = \\frac{\\pi}{4}$, and $y'(0) = 0$.<br>Differentiating $(\\sin 2y)\\frac{dy}{dx} = -x$ gives $2(\\cos 2y)\\left(\\frac{dy}{dx}\\right)^2 + (\\sin 2y)\\frac{d^2y}{dx^2} = -1$.<br>At $x = 0$: $(\\sin \\frac{\\pi}{2})y''(0) = -1 \\Rightarrow y''(0) = -1$. Thus $y = \\frac{\\pi}{4} - \\frac{1}{2}x^2 + \\dots$`
    },
    {
      id: "M-5.2.1-T2A",
      skillId: "5.2.1",
      source: "Modified from CJC Prelim 2025 P1 Q7(a)(b)",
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
          accepted: ["1-1/2x+1/8x^2", "1-(1/2)x+(1/8)x^2", "1-0.5x+0.125x^2", "1-x/2+x^2/8"],
          traps: []
        }
      ],
      solutionHtml: `At $x = 0$: $y(0) = 1$ and $2y'(0) + 1 = 0 \\Rightarrow y'(0) = -\\frac{1}{2}$.<br>Differentiating $(1 + e^{2x})\\frac{dy}{dx} + ye^x = 0$ gives $2e^{2x}\\frac{dy}{dx} + (1 + e^{2x})\\frac{d^2y}{dx^2} + e^x\\frac{dy}{dx} + ye^x = 0$.<br>At $x = 0$: $-1 + 2y''(0) - \\frac{1}{2} + 1 = 0 \\Rightarrow y''(0) = \\frac{1}{4}$. Thus $y = 1 - \\frac{1}{2}x + \\frac{1}{8}x^2 + \\dots$`
    },
    {
      id: "M-5.2.1-T2B",
      skillId: "5.2.1",
      source: "Modified from HCI Prelim 2025 P2 Q2(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $y = \\ln\\left[\\sin\\left(x + \\frac{\\pi}{4}\\right)\\right]$ where $-\\frac{\\pi}{4} < x < \\frac{3\\pi}{4}$, satisfying $\\frac{d^2y}{dx^2} + \\left(\\frac{dy}{dx}\\right)^2 + 1 = 0$.<br>Find the first four non-zero terms of the Maclaurin expansion of $y$, leaving your answer in exact form.`,
      parts: [
        {
          id: "p1",
          label: "First four non-zero terms:",
          type: "text",
          placeholder: "Format: ln(1/√2) + bx + cx^2 + dx^3",
          hint: "Differentiate y'' + (y')² + 1 = 0 once more for y'''(0)",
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
      solutionHtml: `At $x = 0$: $y(0) = \\ln\\left(\\frac{1}{\\sqrt{2}}\\right)$, $y'(0) = 1$, $y''(0) = -2$.<br>Differentiating $\\frac{d^2y}{dx^2} + \\left(\\frac{dy}{dx}\\right)^2 + 1 = 0$ gives $\\frac{d^3y}{dx^3} + 2\\frac{dy}{dx}\\frac{d^2y}{dx^2} = 0 \\Rightarrow y'''(0) = 4$.<br>Hence $y = \\ln\\left(\\frac{1}{\\sqrt{2}}\\right) + x - x^2 + \\frac{2}{3}x^3 + \\dots$`
    },
    {
      id: "M-5.2.1-T2C",
      skillId: "5.2.1",
      source: "Modified from RVHS Prelim 2025 P1 Q8(a)(b)",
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
      solutionHtml: `At $x = 0$: $y(0) = e^2$, $y'(0) = 3e^2$, $y''(0) = 9e^2$.<br>Differentiating $(1 + 9x^2)\\frac{d^2y}{dx^2} + (18x - 3)\\frac{dy}{dx} = 0$ gives $(1 + 9x^2)\\frac{d^3y}{dx^3} + (36x - 3)\\frac{d^2y}{dx^2} + 18\\frac{dy}{dx} = 0 \\Rightarrow y'''(0) = -27e^2$.<br>Thus $y = e^2 + 3e^2x + \\frac{9e^2}{2}x^2 - \\frac{9e^2}{2}x^3 + \\dots$`
    },
    {
      id: "M-5.2.1-T2D",
      skillId: "5.2.1",
      source: "Modified from YIJC Prelim 2025 P2 Q5(a)(b)",
      tier: 2,
      ao: "AO2",
      promptHtml: `It is given that $e^y = 1 + e^x$, which satisfies $\\frac{d^2y}{dx^2} + \\left(\\frac{dy}{dx}\\right)^2 = \\frac{dy}{dx}$.<br>Find the first four non-zero terms of the Maclaurin series for $y$.`,
      parts: [
        {
          id: "p1",
          label: "First four non-zero terms:",
          type: "text",
          placeholder: "Format: ln 2 + bx + cx^2 + dx^4",
          hint: "Notice y'''(0) = 0, so differentiate up to the 4th derivative!",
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
              msg: "Zero-Term Trap: Since $y'''(0) = 0$, the $x^3$ term vanishes! Keep differentiating to find $y^{(4)}(0) = -\\frac{1}{8}$, giving $-\\frac{1}{192}x^4$."
            }
          ]
        }
      ],
      solutionHtml: `At $x = 0$: $y(0) = \\ln 2$, $y'(0) = \\frac{1}{2}$, $y''(0) = \\frac{1}{4}$, $y'''(0) = 0$, and $y^{(4)}(0) = -\\frac{1}{8}$.<br>Thus $y = \\ln 2 + \\frac{1}{2}x + \\frac{1}{8}x^2 - \\frac{1}{192}x^4 + \\dots$`
    },
    {
      id: "M-5.2.1-T2E",
      skillId: "5.2.1",
      source: "Modified from NYJC Prelim 2024 P1 Q3(a)(b)(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $y = (\\sin^{-1} x)^2$, which satisfies $(1 - x^2)\\frac{d^2y}{dx^2} - x\\frac{dy}{dx} = 2$.<br>(a) Obtain the Maclaurin expansion of $y$ up to and including the term in $x^4$.<br>(b) By substituting $x = \\frac{1}{2}$, find an approximation for $\\pi$ in exact surd form $\\frac{\\sqrt{k}}{2}$, stating the integer $k$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin series for $y$ (up to $x^4$):",
          type: "text",
          placeholder: "Format: ax^2 + bx^4",
          hint: "Differentiate (1 - x²)y'' - xy' = 2 twice more",
          symbols: ["^2", "^4"],
          accepted: ["x^2+1/3x^4", "x^2+(1/3)x^4", "x^2+x^4/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Integer $k$ in $\\pi \\approx \\frac{\\sqrt{k}}{2}$:",
          type: "text",
          placeholder: "Enter integer",
          hint: "(π/6)² ≈ (1/2)² + (1/3)(1/2)⁴ = 13/48 => π² ≈ 39/4",
          symbols: [],
          accepted: ["39"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Differentiating twice more gives $y(0) = y'(0) = y'''(0) = 0$, $y''(0) = 2$, and $y^{(4)}(0) = 8$, so $y = x^2 + \\frac{1}{3}x^4 + \\dots$<br><strong>(b)</strong> At $x = \\frac{1}{2}$, $\\left(\\frac{\\pi}{6}\\right)^2 \\approx \\frac{1}{4} + \\frac{1}{48} = \\frac{13}{48} \\Rightarrow \\pi^2 \\approx \\frac{39}{4} \\Rightarrow \\pi \\approx \\frac{\\sqrt{39}}{2}$, so $k = 39$.`
    },
    {
      id: "M-5.2.1-T2F",
      skillId: "5.2.1",
      source: "Modified from NJC Prelim 2023 P1 Q3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $y = (1 + \\tan^{-1} x)^2$, satisfying $(1 + x^2)^2\\frac{d^2y}{dx^2} + 2x(1 + x^2)\\frac{dy}{dx} = 2$.<br>(a) Find the Maclaurin series for $y$ up to and including the term in $x^3$.<br>(b) Deduce the equation of the normal to the curve at $x = 0$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin series for $y$ (up to $x^3$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2 + dx^3",
          hint: "At x = 0, y = 1, y' = 2, y'' = 2",
          symbols: ["^2", "^3", "-"],
          accepted: ["1+2x+x^2-2/3x^3", "1+2x+x^2-(2/3)x^3", "1+2x+x^2-2x^3/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Equation of normal at $x = 0$:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "Tangent slope is 2 at (0, 1), so normal slope is -1/2",
          symbols: ["-"],
          accepted: ["y=-1/2x+1", "y=-(1/2)x+1", "y=-0.5x+1", "y=1-1/2x", "y=1-0.5x"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Differentiating $(1 + x^2)^2 y'' + 2x(1 + x^2) y' = 2$ gives $(1 + x^2)^2 y''' + 6x(1 + x^2) y'' + (2 + 6x^2) y' = 0$. At $x = 0$: $y'''(0) + 2(2) = 0 \\Rightarrow y'''(0) = -4$, giving $y = 1 + 2x + x^2 - \\frac{2}{3}x^3 + \\dots$<br><strong>(b)</strong> Normal at $(0, 1)$ has gradient $-\\frac{1}{2}$: $y = -\\frac{1}{2}x + 1$.`
    },
    {
      id: "M-5.2.1-T2G",
      skillId: "5.2.1",
      source: "Modified from RI Prelim 2022 P1 Q7(b)(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $y = \\sqrt{2 + \\cos^2 x}$, which satisfies $y\\frac{d^2y}{dx^2} + \\left(\\frac{dy}{dx}\\right)^2 = -\\cos 2x$.<br>Find the Maclaurin series of $y$ up to and including the term in $x^4$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series for $y$ (up to $x^4$):",
          type: "text",
          placeholder: "Format: √3 + bx^2 + cx^4",
          hint: "Differentiate y y'' + (y')² = -cos 2x twice more",
          symbols: ["√", "^2", "^4", "-"],
          accepted: [
            "√3-√3/6x^2+√3/24x^4",
            "sqrt(3)-sqrt(3)/6x^2+sqrt(3)/24x^4",
            "√3-(√3/6)x^2+(√3/24)x^4"
          ],
          traps: []
        }
      ],
      solutionHtml: `At $x = 0$: $y(0) = \\sqrt{3}$, $y'(0) = 0$, $\\sqrt{3}y''(0) = -1 \\Rightarrow y''(0) = -\\frac{1}{\\sqrt{3}}$.<br>Differentiating twice more: $y y^{(4)} + 4y'y''' + 3(y'')^2 = 4\\cos 2x \\Rightarrow \\sqrt{3}y^{(4)}(0) + 3\\left(\\frac{1}{3}\\right) = 4 \\Rightarrow y^{(4)}(0) = \\sqrt{3}$.<br>Thus $y = \\sqrt{3} - \\frac{\\sqrt{3}}{6}x^2 + \\frac{\\sqrt{3}}{24}x^4 + \\dots$`
    },
    {
      id: "M-5.2.1-T2H",
      skillId: "5.2.1",
      source: "Modified from ASRJC Promo 2022 Q3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $(y + x)^3 = 3x + 1$, which satisfies $2\\left(\\frac{dy}{dx} + 1\\right)^2 + (y + x)\\frac{d^2y}{dx^2} = 0$.<br>Find the Maclaurin series of $y$ up to and including the term in $x^3$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series for $y$ (up to $x^3$):",
          type: "text",
          placeholder: "Format: a + bx^2 + cx^3",
          hint: "At x = 0, y = 1 and dy/dx = 0",
          symbols: ["^2", "^3", "-"],
          accepted: ["1-x^2+5/3x^3", "1-x^2+(5/3)x^3", "1-x^2+5x^3/3"],
          traps: []
        }
      ],
      solutionHtml: `At $x = 0$: $y(0) = 1$, $3(1)^2(y'(0) + 1) = 3 \\Rightarrow y'(0) = 0$, and $2(1)^2 + 1\\cdot y''(0) = 0 \\Rightarrow y''(0) = -2$.<br>Differentiating $2(y' + 1)^2 + (y + x)y'' = 0$ gives $5(y' + 1)y'' + (y + x)y''' = 0 \\Rightarrow 5(1)(-2) + y'''(0) = 0 \\Rightarrow y'''(0) = 10$.<br>Hence $y = 1 - x^2 + \\frac{5}{3}x^3 + \\dots$`
    },
    {
      id: "M-5.2.1-T3A",
      skillId: "5.2.1",
      source: "Modified from RI Prelim 2025 P2 Q2(b)",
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
          accepted: ["3-18x+162x^2", "3-18x+162x^2+..."],
          traps: []
        }
      ],
      solutionHtml: `At $x = 0$: $y(0) = 3$. Differentiating $2xy + \\ln y = \\ln 3$ gives $2y + 2x\\frac{dy}{dx} + \\frac{1}{y}\\frac{dy}{dx} = 0 \\Rightarrow y'(0) = -18$.<br>Substituting into the second-order equation at $x = 0$: $3y''(0) + 36(-18) - 324 = 0 \\Rightarrow y''(0) = 324$.<br>Hence $y = 3 - 18x + 162x^2 + \\dots$`
    },
    {
      id: "M-5.2.1-T3B",
      skillId: "5.2.1",
      source: "Modified from DHS Prelim 2024 P2 Q2",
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
          accepted: ["-2-1/2x+1/96x^3", "-2-(1/2)x+(1/96)x^3", "-2-0.5x+1/96x^3", "-2-x/2+x^3/96"],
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
      solutionHtml: `<strong>(a)</strong> At $x = 0$: $y(0) = -2$, $y'(0) = -\\frac{1}{2}$, $y''(0) = 0$, and $y'''(0) = \\frac{1}{16}$, giving $y = -2 - \\frac{1}{2}x + \\frac{1}{96}x^3 + \\dots$<br><strong>(b)</strong> Normal at $(0, -2)$ has gradient $2$: $y = 2x - 2$.`
    },
    {
      id: "M-5.2.1-T3C",
      skillId: "5.2.1",
      source: "Modified from TMJC Prelim 2025 P1 Q11(a)",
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
      solutionHtml: `<strong>(a)</strong> $5x^2 + 6xy + 5y^2 = 16 \\Rightarrow y(0) = \\frac{4}{\\sqrt{5}}$, $y'(0) = -\\frac{3}{5}$, $y''(0) = -\\frac{4}{5\\sqrt{5}}$, so $y = \\frac{4}{\\sqrt{5}} - \\frac{3}{5}x - \\frac{2}{5\\sqrt{5}}x^2 + \\dots$<br><strong>(b)</strong> $\\int_0^{0.5} y\\,dx \\approx \\frac{2}{\\sqrt{5}} - \\frac{3}{40} - \\frac{1}{60\\sqrt{5}} \\approx 0.812$.`
    },
    {
      id: "M-5.2.1-T3D",
      skillId: "5.2.1",
      source: "Modified from RI Prelim 2021 P2 Q3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that $\\ln y = \\sqrt{1 + 8e^x}$, which satisfies $(\\ln y)\\frac{dy}{dx} = 4ye^x$.<br>(a) Find the Maclaurin series for $y = e^{\\sqrt{1 + 8e^x}}$ up to and including the term in $x^2$, giving exact coefficients in terms of $e^3$.<br>(b) Using your graphing calculator, find the upper bound $b > 0$ (to 3 s.f.) for which this quadratic polynomial is within $\\pm 0.5$ of $e^{\\sqrt{1 + 8e^x}}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin series for $y$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: e^3 + ae^3x + be^3x^2",
          hint: "At x = 0, ln y = 3 => y(0) = e³",
          symbols: ["e^3", "^2"],
          accepted: [
            "e^3+4/3e^3x+34/27e^3x^2",
            "e^3+(4/3)e^3x+(34/27)e^3x^2",
            "e^3(1+4/3x+34/27x^2)",
            "e^3(1+(4/3)x+(34/27)x^2)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Positive upper bound $b$ (3 s.f.) $=$",
          type: "text",
          placeholder: "Enter 3 s.f. decimal",
          hint: "Solve |f(x) - g(x)| = 0.5 for x > 0 on GC",
          symbols: [],
          accepted: ["0.279"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> At $x = 0$: $y(0) = e^3$, $3y'(0) = 4e^3 \\Rightarrow y'(0) = \\frac{4}{3}e^3$. Differentiating $\\frac{1}{y}(y')^2 + (\\ln y)y'' = 4y'e^x + 4ye^x$ gives $y''(0) = \\frac{68}{27}e^3$. Thus $y = e^3\\left(1 + \\frac{4}{3}x + \\frac{34}{27}x^2\\right) + \\dots$<br><strong>(b)</strong> Via GC, $|f(x) - g(x)| < 0.5$ on $(-0.317, 0.279)$, so $b = 0.279$.`
    },
    {
      id: "M-5.2.1-T3E",
      skillId: "5.2.1",
      source: "Modified from NJC Prelim 2022 P2 Q1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that $f'(x) = f(x)\\ln(\\sec ax)$ and $f(0) = \\frac{1}{2}$, where $a$ is a non-zero real constant, satisfying $f''(x)f(x) = [f'(x)]^2 + a[f(x)]^2\\tan ax$.<br>(a) Find the Maclaurin series of $f(x)$ in terms of $a$, up to and including the term in $x^3$.<br>(b) When $a = 3$, the function $g(x)$ is an anti-derivative of $f(x)[1 + \\ln(\\cos 3x)]$ such that $g(0) = 0$. Deduce the Maclaurin series of $g(x)$ up to $x^3$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin series for $f(x)$ (up to $x^3$):",
          type: "text",
          placeholder: "Format: 1/2 + ka^2x^3",
          hint: "Note f'(0) = 0 and f''(0) = 0",
          symbols: ["^2", "^3"],
          accepted: ["1/2+1/12a^2x^3", "1/2+(1/12)a^2x^3", "0.5+1/12a^2x^3", "1/2+a^2x^3/12"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Maclaurin series for $g(x)$ when $a = 3$ (up to $x^3$):",
          type: "text",
          placeholder: "Format: px + qx^3",
          hint: "Note ln(cos 3x) = -ln(sec 3x), so g'(x) = f(x) - f'(x)",
          symbols: ["^3", "-"],
          accepted: ["1/2x-3/4x^3", "(1/2)x-(3/4)x^3", "0.5x-0.75x^3", "x/2-3x^3/4"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> At $x = 0$: $f(0) = \\frac{1}{2}, f'(0) = 0, f''(0) = 0$, and differentiating again gives $\\frac{1}{2}f'''(0) = a^2\\left(\\frac{1}{2}\\right)^2 \\Rightarrow f'''(0) = \\frac{1}{2}a^2$. Thus $f(x) = \\frac{1}{2} + \\frac{1}{12}a^2x^3 + \\dots$<br><strong>(b)</strong> For $a = 3$, $g'(x) = f(x) - f(x)\\ln(\\sec 3x) = f(x) - f'(x) = \\left(\\frac{1}{2} + \\frac{3}{4}x^3\\right) - \\frac{9}{4}x^2 + \\dots$ Integrating from $0$ to $x$ gives $g(x) = \\frac{1}{2}x - \\frac{3}{4}x^3 + \\dots$`
    },

    // =========================================================================
    // SKILL 5.2.2: STANDARD SERIES (MF27) & ALGEBRAIC MANIPULATION (19 QUESTIONS)
    // =========================================================================
    {
      id: "M-5.2.2-T1A",
      skillId: "5.2.2",
      source: "Modified from YIJC Prelim 2025 P1 Q3",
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
          accepted: ["1-5/2x+75/8x^2", "1-(5/2)x+(75/8)x^2", "1-2.5x+9.375x^2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of validity:",
          type: "text",
          placeholder: "Format: -a < x < a",
          hint: "Require |5x| < 1",
          symbols: ["<", "-"],
          accepted: ["-1/5<x<1/5", "-0.2<x<0.2", "(-1/5,1/5)", "(-0.2,0.2)"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Rational approximation for $\\sqrt{5}$:",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Note 1/√(1 + 5/20) = 2/√5",
          symbols: [],
          accepted: ["575/256", "256/115"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(1 + 5x)^{-\\frac{1}{2}} = 1 - \\frac{5}{2}x + \\frac{75}{8}x^2 + \\dots$<br><strong>(b)</strong> Valid for $|5x| < 1 \\Rightarrow -\\frac{1}{5} < x < \\frac{1}{5}$.<br><strong>(c)</strong> At $x = \\frac{1}{20}$, $\\frac{2}{\\sqrt{5}} \\approx \\frac{115}{128} \\Rightarrow \\sqrt{5} \\approx \\frac{256}{115}$ (or $\\frac{575}{256}$).`
    },
    {
      id: "M-5.2.2-T1B",
      skillId: "5.2.2",
      source: "Modified from MI Prelim 2025 P1 Q1",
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
      solutionHtml: `$\\frac{1}{3 - \\sin\\theta} = \\frac{1}{3}\\left(1 - \\frac{\\theta}{3}\\right)^{-1} + \\dots = \\frac{1}{3} + \\frac{1}{9}\\theta + \\frac{1}{27}\\theta^2 + \\dots$`
    },
    {
      id: "M-5.2.2-T1C",
      skillId: "5.2.2",
      source: "Modified from VJC Prelim 2025 P2 Q1(a)(b)(c)",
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
          accepted: ["1-1/2x^2", "1-(1/2)x^2", "1-0.5x^2", "1-x^2/2"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\ln(a + x) = \\ln a + \\frac{x}{a} - \\frac{x^2}{2a^2} + \\frac{x^3}{3a^3} + \\dots$<br><strong>(b)</strong> $\\cos[\\ln(1 + x)] \\approx 1 - \\frac{1}{2}x^2$.`
    },
    {
      id: "M-5.2.2-T1D",
      skillId: "5.2.2",
      source: "Modified from ASRJC Promo 2022 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the binomial expansion of $$\\frac{\\sqrt{1 + 2x}}{1 + 3x}$$ in ascending powers of $x$ up to and including the term in $x^2$, and state the range of values of $x$ for which the expansion is valid.`,
      parts: [
        {
          id: "p1",
          label: "(a) Series expansion (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Multiply (1 + x - ½x²) by (1 - 3x + 9x²)",
          symbols: ["^2", "-"],
          accepted: ["1-2x+11/2x^2", "1-2x+(11/2)x^2", "1-2x+5.5x^2", "1-2x+11x^2/2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of validity:",
          type: "text",
          placeholder: "Format: -a < x < a",
          hint: "Take the stricter condition between |2x| < 1 and |3x| < 1",
          symbols: ["<", "-"],
          accepted: ["-1/3<x<1/3", "(-1/3,1/3)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(1 + 2x)^{\\frac{1}{2}}(1 + 3x)^{-1} = \\left(1 + x - \\frac{1}{2}x^2\\right)(1 - 3x + 9x^2) + \\dots = 1 - 2x + \\frac{11}{2}x^2 + \\dots$<br><strong>(b)</strong> Valid for $|2x| < 1$ and $|3x| < 1 \\Rightarrow -\\frac{1}{3} < x < \\frac{1}{3}$.`
    },
    {
      id: "M-5.2.2-T1E",
      skillId: "5.2.2",
      source: "Modified from VJC Promo 2022 Q7(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Expand $$\\frac{1}{(3 + x)^2}$$ in ascending powers of $x$ up to and including the term in $x^3$, and state the range of values of $x$ for which this expansion is valid.`,
      parts: [
        {
          id: "p1",
          label: "(a) Series expansion (up to $x^3$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2 + dx^3",
          hint: "Factor out 1/9: (1/9)(1 + x/3)^(-2)",
          symbols: ["^2", "^3", "-"],
          accepted: [
            "1/9-2/27x+1/27x^2-4/243x^3",
            "(1/9)-(2/27)x+(1/27)x^2-(4/243)x^3",
            "1/9-2x/27+x^2/27-4x^3/243"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of validity:",
          type: "text",
          placeholder: "Format: -3 < x < 3",
          hint: "Require |x/3| < 1",
          symbols: ["<", "-"],
          accepted: ["-3<x<3", "(-3,3)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{1}{9}\\left(1 + \\frac{x}{3}\\right)^{-2} = \\frac{1}{9}\\left(1 - \\frac{2}{3}x + \\frac{1}{3}x^2 - \\frac{4}{27}x^3 + \\dots\\right) = \\frac{1}{9} - \\frac{2}{27}x + \\frac{1}{27}x^2 - \\frac{4}{243}x^3 + \\dots$<br><strong>(b)</strong> Valid for $-3 < x < 3$.`
    },
    {
      id: "M-5.2.2-T1F",
      skillId: "5.2.2",
      source: "Modified from EJC Prelim 2022 P2 Q1(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $f(x) = \\sqrt{4 - 3x}$.<br>(a) Find the binomial expansion for $f(x)$ up to and including the term in $x^2$, and state its range of validity.<br>(b) By substituting $x = \\frac{1}{4}$, obtain an exact rational approximation $\\frac{p}{q}$ for $\\sqrt{13}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Series expansion (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Write √(4 - 3x) = 2(1 - 3x/4)^(1/2)",
          symbols: ["^2", "-"],
          accepted: ["2-3/4x-9/64x^2", "2-(3/4)x-(9/64)x^2", "2-0.75x-9/64x^2", "2-3x/4-9x^2/64"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of validity:",
          type: "text",
          placeholder: "Format: -a < x < a",
          hint: "Require |3x/4| < 1",
          symbols: ["<", "-"],
          accepted: ["-4/3<x<4/3", "(-4/3,4/3)"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Rational approximation for $\\sqrt{13}$:",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "At x = 1/4, √(13/4) = √13 / 2",
          symbols: [],
          accepted: ["1847/512"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $2\\left(1 - \\frac{3}{4}x\\right)^{\\frac{1}{2}} = 2 - \\frac{3}{4}x - \\frac{9}{64}x^2 + \\dots$, valid for $-\\frac{4}{3} < x < \\frac{4}{3}$.<br><strong>(b)</strong> At $x = \\frac{1}{4}$, $\\frac{\\sqrt{13}}{2} \\approx 2 - \\frac{3}{16} - \\frac{9}{1024} = \\frac{1847}{1024} \\Rightarrow \\sqrt{13} \\approx \\frac{1847}{512}$.`
    },
    {
      id: "M-5.2.2-T2A",
      skillId: "5.2.2",
      source: "Modified from NJC Prelim 2025 P1 Q8(i)(ii)",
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
          accepted: ["x/a+x^2/a^2", "(1/a)x+(1/a^2)x^2", "1/ax+1/a^2x^2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Expansion of $e^{\\frac{a}{a - x} - 1}$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: 1 + bx + cx^2",
          hint: "Substitute u = x/a + x²/a² into 1 + u + u²/2!",
          symbols: ["^2"],
          accepted: ["1+x/a+3x^2/(2a^2)", "1+(1/a)x+(3/(2a^2))x^2", "1+1/ax+3/(2a^2)x^2"],
          traps: [
            {
              match: ["1+x/a+x^2/a^2", "1+(1/a)x+(1/a^2)x^2"],
              msg: "Composition Trap: Both $u$ and $\\frac{u^2}{2!}$ contribute $x^2$ terms, giving $\\frac{1}{a^2} + \\frac{1}{2a^2} = \\frac{3}{2a^2}$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\left(1 - \\frac{x}{a}\\right)^{-1} - 1 = \\frac{x}{a} + \\frac{x^2}{a^2} + \\dots$<br><strong>(b)</strong> $1 + \\left(\\frac{x}{a} + \\frac{x^2}{a^2}\\right) + \\frac{1}{2}\\left(\\frac{x}{a}\\right)^2 + \\dots = 1 + \\frac{x}{a} + \\frac{3x^2}{2a^2} + \\dots$`
    },
    {
      id: "M-5.2.2-T2B",
      skillId: "5.2.2",
      source: "Modified from DHS Prelim 2025 P1 Q3",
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
          accepted: ["-x-x^2-1/3x^3", "-x-x^2-(1/3)x^3", "-x-x^2-x^3/3"],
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
      solutionHtml: `<strong>(a)</strong> $-e^x\\sin x = -\\left(1 + x + \\frac{x^2}{2}\\right)\\left(x - \\frac{x^3}{6}\\right) + \\dots = -x - x^2 - \\frac{1}{3}x^3 + \\dots$<br><strong>(b)</strong> $a = -1, b = \\frac{1}{3}, c = 3 \\Rightarrow -x\\left(1 + \\frac{1}{3}x\\right)^3$, whose $x^4$ coefficient is $-\\frac{1}{27}$.`
    },
    {
      id: "M-5.2.2-T2C",
      skillId: "5.2.2",
      source: "Modified from TJC Prelim 2024 P2 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Consider the expression $$\\frac{(8 + x)^{\\frac{1}{3}}}{\\cos 2x}.$$<br>(a) Find its series expansion in ascending powers of $x$ up to and including the term in $x^2$.<br>(b) State the range of validity of $x$ for the expansion to be valid.`,
      parts: [
        {
          id: "p1",
          label: "(a) Series expansion (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Write (8 + x)^(1/3) = 2(1 + x/8)^(1/3) and 1/cos 2x ≈ 1 + 2x²",
          symbols: ["^2"],
          accepted: [
            "2+1/12x+1151/288x^2",
            "2+(1/12)x+(1151/288)x^2",
            "2+x/12+1151x^2/288"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of validity:",
          type: "text",
          placeholder: "Format: -a < x < a",
          hint: "Require |2x²| < 1",
          symbols: ["√", "<", "-"],
          accepted: [
            "-1/√2<x<1/√2",
            "-1/sqrt(2)<x<1/sqrt(2)",
            "-√2/2<x<√2/2",
            "-sqrt(2)/2<x<sqrt(2)/2"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\left(2 + \\frac{1}{12}x - \\frac{1}{288}x^2\\right)(1 + 2x^2) + \\dots = 2 + \\frac{1}{12}x + \\frac{1151}{288}x^2 + \\dots$<br><strong>(b)</strong> $-\\frac{1}{\\sqrt{2}} < x < \\frac{1}{\\sqrt{2}}$.`
    },
    {
      id: "M-5.2.2-T2D",
      skillId: "5.2.2",
      source: "Modified from MI Prelim 2024 P2 Q5(b)",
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
          accepted: ["-1<x<1", "(-1,1)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\left(1 - \\frac{1}{2}x - \\frac{1}{8}x^2\\right)\\left(\\frac{1}{2}x - \\frac{1}{4}x^2 + \\frac{1}{6}x^3\\right) + \\dots = \\frac{1}{2}x - \\frac{1}{2}x^2 + \\frac{11}{48}x^3 + \\dots$<br><strong>(b)</strong> Valid for $-1 < x < 1$.`
    },
    {
      id: "M-5.2.2-T2E",
      skillId: "5.2.2",
      source: "Modified from VJC Promo 2023 Q8(b)(c)(d)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $f(x) = \\ln(1 + 2x^2)$.<br>(a) Find the Maclaurin series for $f(x)$ up to and including the term in $x^6$, and state its range of validity.<br>(b) By substituting $x^2 = \\frac{1}{6}$, obtain an approximation $\\frac{m}{162}$ for $\\ln\\left(\\frac{4}{3}\\right)$, stating the integer $m$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin series (up to $x^6$):",
          type: "text",
          placeholder: "Format: ax^2 + bx^4 + cx^6",
          hint: "Substitute u = 2x² into ln(1 + u) = u - u²/2 + u³/3",
          symbols: ["^2", "^4", "^6", "-"],
          accepted: ["2x^2-2x^4+8/3x^6", "2x^2-2x^4+(8/3)x^6", "2x^2-2x^4+8x^6/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of validity:",
          type: "text",
          placeholder: "Format: -a <= x <= a",
          hint: "Require -1 < 2x² ≤ 1",
          symbols: ["√", "<=", "-"],
          accepted: [
            "-1/√2<=x<=1/√2",
            "-1/sqrt(2)<=x<=1/sqrt(2)",
            "-√2/2<=x<=√2/2",
            "-sqrt(2)/2<=x<=sqrt(2)/2"
          ],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Integer $m$ in $\\ln\\left(\\frac{4}{3}\\right) \\approx \\frac{m}{162}$:",
          type: "text",
          placeholder: "Enter integer",
          hint: "Compute 2(1/6) - 2(1/36) + (8/3)(1/216)",
          symbols: [],
          accepted: ["47"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $2x^2 - 2x^4 + \\frac{8}{3}x^6 + \\dots$, valid for $-\\frac{1}{\\sqrt{2}} \\le x \\le \\frac{1}{\\sqrt{2}}$.<br><strong>(b)</strong> At $x^2 = \\frac{1}{6}$, $\\ln\\left(\\frac{4}{3}\\right) \\approx \\frac{1}{3} - \\frac{1}{18} + \\frac{1}{81} = \\frac{47}{162}$, so $m = 47$.`
    },
    {
      id: "M-5.2.2-T2F",
      skillId: "5.2.2",
      source: "Modified from RI Promo 2023 Q5",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `(a) Find the first four non-zero terms of the Maclaurin series of $e^{-x}(1 + \\cos 3x)$ in ascending powers of $x$.<br>(b) Given that the first three terms of this series equal the first three terms of $\\frac{1}{a + bx} + cx^2$, find the exact values of $a, b, c$.`,
      parts: [
        {
          id: "p1",
          label: "(a) First four non-zero terms:",
          type: "text",
          placeholder: "Format: a + bx + cx^2 + dx^3",
          hint: "Multiply (1 - x + x²/2 - x³/6) by (2 - 9x²/2)",
          symbols: ["^2", "^3", "-"],
          accepted: [
            "2-2x-7/2x^2+25/6x^3",
            "2-2x-(7/2)x^2+(25/6)x^3",
            "2-2x-3.5x^2+25/6x^3",
            "2-2x-7x^2/2+25x^3/6"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact constants $a, b, c$ (comma-separated):",
          type: "text",
          placeholder: "e.g. 1/2, 1/2, -11/2",
          hint: "1/(a + bx) + cx² = (1/a)(1 - (b/a)x + (b²/a²)x²) + cx²",
          symbols: ["-"],
          accepted: ["1/2,1/2,-11/2", "0.5,0.5,-5.5"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\left(1 - x + \\frac{1}{2}x^2 - \\frac{1}{6}x^3\\right)\\left(2 - \\frac{9}{2}x^2\\right) + \\dots = 2 - 2x - \\frac{7}{2}x^2 + \\frac{25}{6}x^3 + \\dots$<br><strong>(b)</strong> $\\frac{1}{a} = 2 \\Rightarrow a = \\frac{1}{2}$; $-\\frac{b}{a^2} = -2 \\Rightarrow b = \\frac{1}{2}$; $\\frac{b^2}{a^3} + c = -\\frac{7}{2} \\Rightarrow 2 + c = -\\frac{7}{2} \\Rightarrow c = -\\frac{11}{2}$.`
    },
    {
      id: "M-5.2.2-T2G",
      skillId: "5.2.2",
      source: "Modified from MI Prelim 2023 P2 Q2(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Expand $(1 + ax)^{-4}$ in ascending powers of $x$ up to and including the term in $x^2$, where $a$ is a non-zero constant.<br>Find the exact value of $a$ for which the coefficients of the $x$ and $x^2$ terms in the expansion are equal.`,
      parts: [
        {
          id: "p1",
          label: "Exact non-zero value of $a =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Equate -4a = 10a² for a ≠ 0",
          symbols: ["-"],
          accepted: ["-2/5", "-0.4"],
          traps: []
        }
      ],
      solutionHtml: `$(1 + ax)^{-4} = 1 - 4ax + \\frac{(-4)(-5)}{2!}(ax)^2 + \\dots = 1 - 4ax + 10a^2x^2 + \\dots$<br>Setting $-4a = 10a^2$ with $a \\neq 0$ gives $a = -\\frac{2}{5}$.`
    },
    {
      id: "M-5.2.2-T2H",
      skillId: "5.2.2",
      source: "Modified from HCI Prelim 2020 P1 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The coefficient of $x^3$ in the expansion of $$\\frac{1}{(2 + ax)^5}$$ is $5$ times the coefficient of $x^2$ in the expansion of $\\sqrt{4 - ax}$, where $a$ is a non-zero constant. Find the exact value of $a$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $a =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Compute both binomial coefficients in terms of a and solve",
          symbols: [],
          accepted: ["4/7"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{1}{32}\\left(1 + \\frac{ax}{2}\\right)^{-5}$ has $x^3$ coeff $\\frac{1}{32}\\cdot\\frac{(-5)(-6)(-7)}{6}\\left(\\frac{a}{2}\\right)^3 = -\\frac{35a^3}{256}$.<br>$2\\left(1 - \\frac{ax}{4}\\right)^{\\frac{1}{2}}$ has $x^2$ coeff $2\\cdot\\frac{(1/2)(-1/2)}{2}\\left(-\\frac{a}{4}\\right)^2 = -\\frac{a^2}{64}$.<br>Setting $-\\frac{35a^3}{256} = 5\\left(-\\frac{a^2}{64}\\right)$ with $a \\neq 0$ gives $a = \\frac{4}{7}$.`
    },
    {
      id: "M-5.2.2-T3A",
      skillId: "5.2.2",
      source: "Modified from EJC Promo 2025 Q10(b)(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The first three non-zero terms of the Maclaurin expansion of $\\tan[\\ln(1 + 2x)]$ are $2x - 2x^2 + \\frac{16}{3}x^3$.<br>Given that these three terms are equal to the first three terms in the series expansion of $2x(1 + ax)^b$, find the exact values of the constants $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact value of $a =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Equate coefficients in 2x + 2abx² + a²b(b - 1)x³",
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
      solutionHtml: `$2ab = -2 \\Rightarrow ab = -1$, and $a^2b(b - 1) = \\frac{16}{3} \\Rightarrow -a(b - 1) = \\frac{16}{3} \\Rightarrow 1 + a = \\frac{16}{3} \\Rightarrow a = \\frac{13}{3}$, $b = -\\frac{3}{13}$.`
    },
    {
      id: "M-5.2.2-T3B",
      skillId: "5.2.2",
      source: "Modified from HCI Prelim 2024 P2 Q5",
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
      solutionHtml: `<strong>(a)</strong> $\\frac{1}{4}\\left(1 - \\frac{x^2}{4} + \\frac{x^4}{48}\\right)^{-2} = \\frac{1}{4} + \\frac{1}{8}x^2 + \\frac{7}{192}x^4 + \\dots$<br><strong>(b)</strong> Via GC, $k = 1.75$ (3 s.f.).`
    },
    {
      id: "M-5.2.2-T3C",
      skillId: "5.2.2",
      source: "Modified from VJC Prelim 2024 P2 Q1",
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
          accepted: ["1-1/8x^4", "1-(1/8)x^4", "1-0.125x^4", "1-x^4/8"],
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
      solutionHtml: `<strong>(a)</strong> $g(x) = \\frac{1}{2}\\left(\\sqrt{1 + x^2} + \\sqrt{1 - x^2}\\right) = 1 - \\frac{1}{8}x^4 + \\dots$<br><strong>(b)</strong> $\\cos(ax^b) = 1 - \\frac{1}{2}a^2x^{2b} + \\dots \\Rightarrow b = 2,\\; a = \\frac{1}{2}$.`
    },
    {
      id: "M-5.2.2-T3D",
      skillId: "5.2.2",
      source: "Modified from NYJC Prelim 2023 P1 Q2",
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
          hint: "Note sec 2x = (cos 2x)^(-1) ≈ 1 + 2x²",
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
      solutionHtml: `<strong>(a)</strong> $\\frac{1}{2} + \\frac{x^2}{16} + \\frac{3x^4}{256} + \\dots$<br><strong>(b)</strong> $\\left(\\frac{1}{2} + \\frac{x^2}{16}\\right)(1 + 2x^2) + \\dots = \\frac{1}{2} + \\frac{17}{16}x^2 + \\dots$`
    },
    {
      id: "M-5.2.2-T3E",
      skillId: "5.2.2",
      source: "Modified from NJC Prelim 2022 P1 Q10",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that $f(x) = (a + x)^n$, where $a > 0$ and $n$ are non-zero real constants, and $x \\neq 0$. The first, third, and fifth terms in the Maclaurin series of $f(x)$ form the first three terms of an infinite geometric series $G$.<br>Find the two possible exact values of $n$.`,
      parts: [
        {
          id: "p1",
          label: "Possible values of $n$ (comma-separated):",
          type: "text",
          placeholder: "e.g. -1, 6/5",
          hint: "Set (T₃)² = T₁ · T₅ using binomial coefficients",
          symbols: ["-"],
          accepted: ["-1,6/5", "6/5,-1", "-1,1.2", "1.2,-1"],
          traps: []
        }
      ],
      solutionHtml: `$T_1 = a^n$, $T_3 = \\frac{n(n-1)}{2}a^{n-2}x^2$, and $T_5 = \\frac{n(n-1)(n-2)(n-3)}{24}a^{n-4}x^4$.<br>Equating $T_3^2 = T_1 T_5$ for $n \\neq 0, 1$ gives $\\frac{n(n-1)}{4} = \\frac{(n-2)(n-3)}{24} \\Rightarrow 6n^2 - 6n = n^2 - 5n + 6 \\Rightarrow 5n^2 - n - 6 = 0 \\Rightarrow (5n - 6)(n + 1) = 0 \\Rightarrow n = -1$ or $\\frac{6}{5}$.`
    },

    // =========================================================================
    // SKILL 5.2.3: DIFFERENTIATION & INTEGRATION OF SERIES (19 QUESTIONS)
    // =========================================================================
    {
      id: "M-5.2.3-T1A",
      skillId: "5.2.3",
      source: "Modified from ACJC Prelim 2025 P2 Q2",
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
          accepted: ["1+2x^2+6x^4+20x^6", "1+2x^2+6x^4+20x^6+..."],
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
              msg: "Chain Rule Factor Trap: $\\frac{d}{dx}(\\sin^{-1} 2x) = 2f(x)$, so remember to multiply by $2$ before integrating!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $1 + 2x^2 + 6x^4 + 20x^6 + \\dots$<br><strong>(b)</strong> $\\int_0^x 2(1 + 2t^2 + 6t^4 + 20t^6)\\,dt = 2x + \\frac{4}{3}x^3 + \\frac{12}{5}x^5 + \\frac{40}{7}x^7 + \\dots$`
    },
    {
      id: "M-5.2.3-T1B",
      skillId: "5.2.3",
      source: "Modified from JPJC Prelim 2025 P1 Q9",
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
      solutionHtml: `<strong>(a)</strong> $\\frac{1}{4} - \\frac{9}{16}x^2 + \\frac{81}{64}x^4 + \\dots$<br><strong>(b)</strong> Integrating $6f(x)$ gives $\\frac{3}{2}x - \\frac{9}{8}x^3 + \\frac{243}{160}x^5 + \\dots$<br><strong>(c)</strong> $\\int_0^{0.5} \\left(\\frac{3}{2}x - \\frac{9}{8}x^3 + \\frac{243}{160}x^5\\right)dx \\approx 0.174$.`
    },
    {
      id: "M-5.2.3-T1C",
      skillId: "5.2.3",
      source: "Modified from VJC Promo 2025 Q5",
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
          accepted: ["1/3+1/9x-1/54x^2", "(1/3)+(1/9)x-(1/54)x^2", "1/3+x/9-x^2/54"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) First four non-zero terms of $\\ln(1 + 2e^x)$:",
          type: "text",
          placeholder: "Format: ln 3 + ax + bx^2 + cx^3",
          hint: "Note ln(1 + 2e^x) = ln 3 + 2∫₀ˣ f(t) dt",
          symbols: ["ln(", "ln ", "^2", "^3", "-"],
          accepted: [
            "ln3+2/3x+1/9x^2-1/81x^3",
            "ln(3)+(2/3)x+(1/9)x^2-(1/81)x^3",
            "ln3+2x/3+x^2/9-x^3/81"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{1}{3} + \\frac{1}{9}x - \\frac{1}{54}x^2 + \\dots$<br><strong>(b)</strong> $\\ln 3 + 2\\int_0^x f(t)\\,dt = \\ln 3 + \\frac{2}{3}x + \\frac{1}{9}x^2 - \\frac{1}{81}x^3 + \\dots$`
    },
    {
      id: "M-5.2.3-T1D",
      skillId: "5.2.3",
      source: "Modified from JPJC Prelim 2023 P2 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $f(x) = \\ln(1 + e^{-x})$.<br>(a) Find the first three non-zero terms in the Maclaurin series for $f(x)$.<br>(b) By differentiating your result in (a), find the Maclaurin expansion for $\\frac{1}{1 + e^x}$ up to and including the term in $x$.`,
      parts: [
        {
          id: "p1",
          label: "(a) First three non-zero terms of $\\ln(1 + e^{-x})$:",
          type: "text",
          placeholder: "Format: ln 2 + bx + cx^2",
          hint: "Write ln(1 + e^(-x)) = ln 2 + ln(1 - x/2 + x²/4)",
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
          hint: "Note d/dx[ln(1 + e^(-x))] = -1/(1 + e^x)",
          symbols: ["-"],
          accepted: ["1/2-1/4x", "(1/2)-(1/4)x", "0.5-0.25x", "1/2-x/4"],
          traps: [
            {
              match: ["-1/2+1/4x", "-0.5+0.25x"],
              msg: "Negative Sign Trap: $\\frac{d}{dx}\\ln(1 + e^{-x}) = -\\frac{1}{1 + e^x}$, so negate the derivative!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\ln 2 - \\frac{1}{2}x + \\frac{1}{8}x^2 + \\dots$<br><strong>(b)</strong> Differentiating and negating gives $\\frac{1}{1 + e^x} = \\frac{1}{2} - \\frac{1}{4}x + \\dots$`
    },
    {
      id: "M-5.2.3-T1E",
      skillId: "5.2.3",
      source: "Modified from DHS Prelim 2024 P2 Q3(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `By integrating the binomial expansion of $(1 + x^2)^{-1}$, find the Maclaurin series for $\\tan^{-1} x$ up to and including the term in $x^5$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series for $\\tan^{-1} x$ (up to $x^5$):",
          type: "text",
          placeholder: "Format: x + bx^3 + cx^5",
          hint: "Integrate 1 - x² + x⁴ from 0 to x",
          symbols: ["^3", "^5", "-"],
          accepted: ["x-1/3x^3+1/5x^5", "x-(1/3)x^3+(1/5)x^5", "x-x^3/3+x^5/5"],
          traps: []
        }
      ],
      solutionHtml: `$\\tan^{-1} x = \\int_0^x (1 - t^2 + t^4 - \\dots)\\,dt = x - \\frac{1}{3}x^3 + \\frac{1}{5}x^5 - \\dots$`
    },
    {
      id: "M-5.2.3-T1F",
      skillId: "5.2.3",
      source: "Modified from ACJC Prelim 2024 P1 Q4(i)(ii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `(a) Using standard series from MF27, find the Maclaurin series for $f(x) = \\ln\\left(\\frac{1 + 2x}{1 - 2x}\\right)$ up to and including the term in $x^3$.<br>(b) Use your series to estimate $\\int_0^{0.04} \\ln\\left(\\frac{1 + 2x}{1 - 2x}\\right)dx$ correct to 8 decimal places.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin series (up to $x^3$):",
          type: "text",
          placeholder: "Format: ax + bx^3",
          hint: "Split ln((1 + 2x)/(1 - 2x)) = ln(1 + 2x) - ln(1 - 2x)",
          symbols: ["^3"],
          accepted: ["4x+16/3x^3", "4x+(16/3)x^3", "4x+16x^3/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Estimated integral (8 d.p.) $=$",
          type: "text",
          placeholder: "Enter 8 d.p. decimal",
          hint: "Compute [2x² + (4/3)x⁴]₀⁰·⁰⁴",
          symbols: [],
          accepted: ["0.00320341"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\left(2x - 2x^2 + \\frac{8}{3}x^3\\right) - \\left(-2x - 2x^2 - \\frac{8}{3}x^3\\right) = 4x + \\frac{16}{3}x^3 + \\dots$<br><strong>(b)</strong> $\\left[2x^2 + \\frac{4}{3}x^4\\right]_0^{0.04} = 0.0032 + 0.000003413\\dots \\approx 0.00320341$.`
    },
    {
      id: "M-5.2.3-T2A",
      skillId: "5.2.3",
      source: "Modified from NYJC Prelim 2025 P1 Q10(a)(b)",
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
          accepted: ["1/3x^3-1/18x^9+1/360x^15", "(1/3)x^3-(1/18)x^9+(1/360)x^15", "x^3/3-x^9/18+x^15/360"],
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
      solutionHtml: `<strong>(a)</strong> $\\int_0^x \\left(t^2 - \\frac{t^8}{2} + \\frac{t^{14}}{24}\\right)dt = \\frac{x^3}{3} - \\frac{x^9}{18} + \\frac{x^{15}}{360} + \\dots$<br><strong>(b)</strong> At $x = 0.1$, $\\approx 0.00033$.`
    },
    {
      id: "M-5.2.3-T2B",
      skillId: "5.2.3",
      source: "Modified from YIJC Prelim 2025 P2 Q5(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that the Maclaurin series for $y = \\ln(1 + e^x)$ is $\\ln 2 + \\frac{1}{2}x + \\frac{1}{8}x^2 - \\frac{1}{192}x^4 + \\dots$, deduce the Maclaurin series for $$\\frac{e^{2x}}{1 + e^{2x}}$$ up to and including the term in $x^3$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series (up to $x^3$):",
          type: "text",
          placeholder: "Format: a + bx + cx^3",
          hint: "Replace x by 2x and differentiate!",
          symbols: ["^3", "-"],
          accepted: ["1/2+1/2x-1/6x^3", "0.5+0.5x-1/6x^3", "1/2+x/2-x^3/6", "0.5+0.5x-(1/6)x^3"],
          traps: [
            {
              match: ["1/2+1/2x+1/6x^3", "0.5+0.5x+1/6x^3"],
              msg: "Sign Check: Differentiating $-\\frac{1}{192}(2x)^4 = -\\frac{1}{12}x^4$ gives $-\\frac{1}{3}x^3$, and dividing by $2$ gives $-\\frac{1}{6}x^3$."
            }
          ]
        }
      ],
      solutionHtml: `$\\ln(1 + e^{2x}) = \\ln 2 + x + \\frac{1}{2}x^2 - \\frac{1}{12}x^4 + \\dots \\Rightarrow \\frac{2e^{2x}}{1 + e^{2x}} = 1 + x - \\frac{1}{3}x^3 + \\dots \\Rightarrow \\frac{e^{2x}}{1 + e^{2x}} = \\frac{1}{2} + \\frac{1}{2}x - \\frac{1}{6}x^3 + \\dots$`
    },
    {
      id: "M-5.2.3-T2C",
      skillId: "5.2.3",
      source: "Modified from EJC Prelim 2024 P1 Q7(b)(c)",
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
          accepted: ["1+2x+3x^2+11/3x^3", "1+2x+3x^2+(11/3)x^3", "1+2x+3x^2+11x^3/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Expansion of $\\frac{2\\cos x}{(1 - \\sin x)^3}$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Notice d/dx[(1 - sin x)^(-2)] = 2cos x / (1 - sin x)³",
          symbols: ["^2"],
          accepted: ["2+6x+11x^2", "2+6x+11x^2+..."],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $1 + 2x + 3x^2 + \\frac{11}{3}x^3 + \\dots$<br><strong>(b)</strong> Differentiating w.r.t. $x$ gives $2 + 6x + 11x^2 + \\dots$`
    },
    {
      id: "M-5.2.3-T2D",
      skillId: "5.2.3",
      source: "Modified from SAJC Prelim 2024 P2 Q4(ii)(iii)",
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
      solutionHtml: `$3\\ln(\\cos x) - \\ln(1 - x) = x - x^2 + \\frac{1}{3}x^3 + \\dots \\Rightarrow \\left[\\frac{1}{2}x^2 - \\frac{1}{3}x^3 + \\frac{1}{12}x^4\\right]_0^{0.08} \\approx 0.0030327$.`
    },
    {
      id: "M-5.2.3-T2E",
      skillId: "5.2.3",
      source: "Modified from RVHS Prelim 2020 P1 Q1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `(a) Using standard series from MF27, find the Maclaurin series for $f(x) = \\ln(\\cos x)$ up to and including the term in $x^4$.<br>(b) By differentiating your result in (a), deduce the Maclaurin series for $\\tan x$ up to and including the term in $x^3$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin series for $\\ln(\\cos x)$ (up to $x^4$):",
          type: "text",
          placeholder: "Format: ax^2 + bx^4",
          hint: "Write ln(cos x) = ln(1 + (-x²/2 + x⁴/24))",
          symbols: ["^2", "^4", "-"],
          accepted: ["-1/2x^2-1/12x^4", "-(1/2)x^2-(1/12)x^4", "-0.5x^2-1/12x^4", "-x^2/2-x^4/12"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Maclaurin series for $\\tan x$ (up to $x^3$):",
          type: "text",
          placeholder: "Format: x + bx^3",
          hint: "Note d/dx[ln(cos x)] = -tan x",
          symbols: ["^3"],
          accepted: ["x+1/3x^3", "x+(1/3)x^3", "x+x^3/3"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\ln\\left(1 - \\frac{x^2}{2} + \\frac{x^4}{24}\\right) = -\\frac{x^2}{2} - \\frac{x^4}{12} + \\dots$<br><strong>(b)</strong> Differentiating gives $-\\tan x = -x - \\frac{x^3}{3} + \\dots \\Rightarrow \\tan x = x + \\frac{1}{3}x^3 + \\dots$`
    },
    {
      id: "M-5.2.3-T2F",
      skillId: "5.2.3",
      source: "Modified from TMJC Prelim 2020 P1 Q6(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `(a) Using standard series from MF27, expand $\\ln(2 + 2\\sin x)$ up to and including the term in $x^3$.<br>(b) Hence deduce the series expansion for $$\\frac{\\cos x}{1 + \\sin x}$$ up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Expansion of $\\ln(2 + 2\\sin x)$ (up to $x^3$):",
          type: "text",
          placeholder: "Format: ln 2 + ax + bx^2 + cx^3",
          hint: "Write ln(2 + 2sin x) = ln 2 + ln(1 + sin x)",
          symbols: ["ln(", "ln ", "^2", "^3", "-"],
          accepted: [
            "ln2+x-1/2x^2+1/6x^3",
            "ln(2)+x-(1/2)x^2+(1/6)x^3",
            "ln2+x-0.5x^2+1/6x^3",
            "ln2+x-x^2/2+x^3/6"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Expansion of $\\frac{\\cos x}{1 + \\sin x}$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: 1 + bx + cx^2",
          hint: "Differentiate ln(2 + 2sin x) w.r.t. x",
          symbols: ["^2", "-"],
          accepted: ["1-x+1/2x^2", "1-x+(1/2)x^2", "1-x+0.5x^2", "1-x+x^2/2"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\ln 2 + x - \\frac{x^2}{2} + \\frac{x^3}{6} + \\dots$<br><strong>(b)</strong> Differentiating gives $\\frac{\\cos x}{1 + \\sin x} = 1 - x + \\frac{1}{2}x^2 + \\dots$`
    },
    {
      id: "M-5.2.3-T2G",
      skillId: "5.2.3",
      source: "Modified from MI Prelim 2025 P1 Q8(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that the Maclaurin series for $e^{2\\sin^{-1} x}$ is $1 + 2x + 2x^2 + \\dots$, use this expansion to estimate $$\\int_0^{0.1} x e^{2\\sin^{-1} x}\\,dx,$$ giving your answer correct to 4 significant figures.`,
      parts: [
        {
          id: "p1",
          label: "Estimated integral (4 s.f.) $=$",
          type: "text",
          placeholder: "Enter 4 s.f. decimal",
          hint: "Multiply by x first: x + 2x² + 2x³, then integrate from 0 to 0.1",
          symbols: [],
          accepted: ["0.005717"],
          traps: []
        }
      ],
      solutionHtml: `$\\int_0^{0.1} (x + 2x^2 + 2x^3)\\,dx = \\left[\\frac{1}{2}x^2 + \\frac{2}{3}x^3 + \\frac{1}{2}x^4\\right]_0^{0.1} = 0.005 + 0.0006667 + 0.00005 \\approx 0.005717$.`
    },
    {
      id: "M-5.2.3-T2H",
      skillId: "5.2.3",
      source: "Modified from SAJC Prelim 2022 P2 Q3(i)(ii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `(a) Find the Maclaurin expansion of $\\ln(1 + \\cos 3x)$ in ascending powers of $x$, up to and including the term in $x^4$.<br>(b) Use your expansion to estimate $\\int_0^{0.5} x\\ln(1 + \\cos 3x)\\,dx$ correct to 5 decimal places.`,
      parts: [
        {
          id: "p1",
          label: "(a) Maclaurin series for $\\ln(1 + \\cos 3x)$ (up to $x^4$):",
          type: "text",
          placeholder: "Format: ln 2 + bx^2 + cx^4",
          hint: "Write ln(1 + cos 3x) = ln 2 + ln(1 - 9x²/4 + 27x⁴/16)",
          symbols: ["ln(", "ln ", "^2", "^4", "-"],
          accepted: [
            "ln2-9/4x^2-27/32x^4",
            "ln(2)-(9/4)x^2-(27/32)x^4",
            "ln2-2.25x^2-27/32x^4",
            "ln2-9x^2/4-27x^4/32"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Estimated integral (5 d.p.) $=$",
          type: "text",
          placeholder: "Enter 5 d.p. decimal",
          hint: "Multiply by x and integrate from 0 to 0.5",
          symbols: [],
          accepted: ["0.04929"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\ln 2 - \\frac{9}{4}x^2 - \\frac{27}{32}x^4 + \\dots$<br><strong>(b)</strong> $\\left[\\frac{\\ln 2}{2}x^2 - \\frac{9}{16}x^4 - \\frac{9}{64}x^6\\right]_0^{0.5} \\approx 0.04929$.`
    },
    {
      id: "M-5.2.3-T3A",
      skillId: "5.2.3",
      source: "Modified from EJC Prelim 2023 P1 Q9(a)(b)(c)",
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
      solutionHtml: `<strong>(b)</strong> $\\frac{\\pi}{2} - x - \\frac{1}{6}x^3 - \\frac{3}{40}x^5 + \\dots$<br><strong>(c)</strong> $\\left[\\frac{\\pi}{2}x - \\frac{1}{2}x^2 - \\frac{1}{24}x^4 - \\frac{1}{80}x^6\\right]_0^{0.5} \\approx 0.65760$.`
    },
    {
      id: "M-5.2.3-T3B",
      skillId: "5.2.3",
      source: "Modified from NJC Prelim 2024 P1 Q7(ii)(iii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Given that the first four terms of the Maclaurin series for $y = \\csc\\left(2x + \\frac{\\pi}{4}\\right)$ are $\\sqrt{2} - 2\\sqrt{2}x + 6\\sqrt{2}x^2 - \\frac{44}{3}\\sqrt{2}x^3$, deduce an approximation for $$\\csc\\left(\\frac{13\\pi}{50}\\right)\\cot\\left(\\frac{13\\pi}{50}\\right)$$ in the form $\\sqrt{2}(p + q\\pi + r\\pi^2)$, stating the exact rational constants $p, q, r$.`,
      parts: [
        {
          id: "p1",
          label: "Exact rational values of $p, q, r$ (comma-separated):",
          type: "text",
          placeholder: "e.g. 1, -3/100, 11/20000",
          hint: "Differentiate y = cosec(2x + π/4) and set 2x + π/4 = 13π/50 => x = π/200",
          symbols: ["-"],
          accepted: ["1,-3/100,11/20000"],
          traps: []
        }
      ],
      solutionHtml: `Differentiating and dividing by $-2$ gives $\\csc\\left(2x + \\frac{\\pi}{4}\\right)\\cot\\left(2x + \\frac{\\pi}{4}\\right) \\approx \\sqrt{2}(1 - 6x + 22x^2)$. At $x = \\frac{\\pi}{200}$, we get $\\sqrt{2}\\left(1 - \\frac{3}{100}\\pi + \\frac{11}{20000}\\pi^2\\right)$.`
    },
    {
      id: "M-5.2.3-T3C",
      skillId: "5.2.3",
      source: "Modified from DHS Prelim 2023 P1 Q6(a)(b)",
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
          accepted: ["1+3x+9/2x^2", "1+3x+(9/2)x^2", "1+3x+4.5x^2", "1+3x+9x^2/2"],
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
      solutionHtml: `<strong>(a)</strong> $1 + 3x + \\frac{9}{2}x^2 + 0x^3 + \\dots$<br><strong>(b)</strong> $4\\left[-\\frac{1}{x} + 3\\ln x + \\frac{9}{2}x\\right]_{0.1}^{0.2} = 4(5 + 3\\ln 2 + 0.45) \\approx 30.1178$.`
    },
    {
      id: "M-5.2.3-T3D",
      skillId: "5.2.3",
      source: "Modified from HCI Prelim 2025 P1 Q7",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Using the Maclaurin series for $e^x = \\sum_{r=0}^{\\infty} \\frac{x^r}{r!}$, it can be shown that $\\sum_{r=0}^{\\infty} \\frac{r + 1}{r!} = 2e$.<br>Hence find the exact value of $$\\sum_{r=6}^{\\infty} \\frac{r + 1}{r!}$$ in the form $2e - \\frac{p}{q}$, stating the simplified fraction $\\frac{p}{q}$.`,
      parts: [
        {
          id: "p1",
          label: "Exact simplified fraction $\\frac{p}{q} =$",
          type: "text",
          placeholder: "Enter simplified fraction",
          hint: "Subtract the terms for r = 0, 1, 2, 3, 4, 5 from 2e",
          symbols: [],
          accepted: ["217/40"],
          traps: []
        }
      ],
      solutionHtml: `$\\sum_{r=0}^{5} \\frac{r+1}{r!} = \\frac{1}{1} + \\frac{2}{1} + \\frac{3}{2} + \\frac{4}{6} + \\frac{5}{24} + \\frac{6}{120} = 1 + 2 + \\frac{3}{2} + \\frac{2}{3} + \\frac{5}{24} + \\frac{1}{20} = \\frac{217}{40}$. Thus the tail sum is $2e - \\frac{217}{40}$.`
    },
    {
      id: "M-5.2.3-T3E",
      skillId: "5.2.3",
      source: "Modified from TMJC Promo 2022 Q8(iv)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Given that the Maclaurin series for $y = e^{-\\frac{1}{2}x}\\sin 2x$ is $2x - x^2 - \\frac{13}{12}x^3 + \\dots$, and that $\\frac{dy}{dx} = 2e^{-\\frac{1}{2}x}\\cos 2x - \\frac{1}{2}y$, deduce the Maclaurin expansion of $$e^{-\\frac{1}{2}x}\\cos 2x$$ up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "Maclaurin series for $e^{-\\frac{1}{2}x}\\cos 2x$ (up to $x^2$):",
          type: "text",
          placeholder: "Format: a + bx + cx^2",
          hint: "Rearrange to get e^(-x/2)cos 2x = ½(dy/dx + ½y)",
          symbols: ["^2", "-"],
          accepted: ["1-1/2x-15/8x^2", "1-(1/2)x-(15/8)x^2", "1-0.5x-1.875x^2", "1-x/2-15x^2/8"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = 2 - 2x - \\frac{13}{4}x^2 + \\dots$, so $e^{-\\frac{1}{2}x}\\cos 2x = \\frac{1}{2}\\left[\\left(2 - 2x - \\frac{13}{4}x^2\\right) + \\frac{1}{2}\\left(2x - x^2\\right)\\right] = 1 - \\frac{1}{2}x - \\frac{15}{8}x^2 + \\dots$`
    },

    // =========================================================================
    // SKILL 5.2.4: SMALL-ANGLE & GEOMETRIC APPROXIMATIONS (19 QUESTIONS)
    // =========================================================================
    {
      id: "M-5.2.4-T1A",
      skillId: "5.2.4",
      source: "Modified from ASRJC Prelim 2025 P1 Q3",
      tier: 1,
      ao: "AO1",
      promptHtml: `A circle has centre $O$ and radius $r$, with points $A$ and $B$ on the circumference such that $\\angle AOB = \\theta$ radians, where $\\theta$ is small. $AC$ is a tangent to the circle at $A$ and $OBC$ is a straight line.<br>Given that chord $AB \\approx r\\theta$, the perimeter of $\\triangle ABC$ is approximated by $r\\theta(a + b\\theta)$. Find the exact constants $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact constant $a =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Perimeter = AB + r tan θ + r(sec θ - 1)",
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
      solutionHtml: `Perimeter $\\approx r\\theta + r\\theta + r\\left(1 + \\frac{1}{2}\\theta^2 - 1\\right) = r\\theta\\left(2 + \\frac{1}{2}\\theta\\right)$, so $a = 2, b = \\frac{1}{2}$.`
    },
    {
      id: "M-5.2.4-T1B",
      skillId: "5.2.4",
      source: "Modified from VJC Prelim 2023 P1 Q3(b)",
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
      solutionHtml: `$\\theta(\\sqrt{3} + 2\\theta) - \\left(1 - \\frac{1}{2}\\theta^2 + \\sqrt{3}\\theta\\right) = \\frac{5}{2}\\theta^2 - 1$.`
    },
    {
      id: "M-5.2.4-T1C",
      skillId: "5.2.4",
      source: "Modified from MI Prelim 2024 P2 Q5(a)",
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
          accepted: ["1-2x+x^2", "1-2x+x^2+..."],
          traps: []
        }
      ],
      solutionHtml: `$(1 - 2x^2)(1 - 2x + 3x^2) + \\dots = 1 - 2x + x^2 + \\dots$`
    },
    {
      id: "M-5.2.4-T1D",
      skillId: "5.2.4",
      source: "Modified from TJC Prelim 2023 P2 Q3(a)",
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
          accepted: ["2-4x+4x^2", "2-4x+4x^2+..."],
          traps: []
        }
      ],
      solutionHtml: `$2(1 - 2x^2)(1 - 2x + 4x^2) + \\dots = 2 - 4x + 4x^2 + \\dots$`
    },
    {
      id: "M-5.2.4-T1E",
      skillId: "5.2.4",
      source: "Modified from MI PU2 P2 Promo 2023 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $x$ is a sufficiently small angle, simplify $$\\tan x - \\sqrt{2}\\cos\\left(\\frac{\\pi}{4} - 2x\\right)$$ up to and including the term in $x^2$.`,
      parts: [
        {
          id: "p1",
          label: "Quadratic approximation:",
          type: "text",
          placeholder: "Format: ax^2 + bx + c",
          hint: "Expand √2 cos(π/4 - 2x) = cos 2x + sin 2x",
          symbols: ["^2", "-"],
          accepted: ["2x^2-x-1", "-1-x+2x^2"],
          traps: []
        }
      ],
      solutionHtml: `$\\tan x - (\\cos 2x + \\sin 2x) \\approx x - (1 - 2x^2 + 2x) = 2x^2 - x - 1$.`
    },
    {
      id: "M-5.2.4-T1F",
      skillId: "5.2.4",
      source: "Modified from MI Prelim 2021 P2 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $\\theta$ is a sufficiently small angle, $$\\frac{1}{\\sin 2\\theta + \\cos\\theta} \\approx 1 + a\\theta + b\\theta^2.$$ Find the exact constants $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact constant $a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Write (1 + 2θ - ½θ²)^(-1)",
          symbols: ["-"],
          accepted: ["-2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact constant $b =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Combine +½θ² and +(2θ)²",
          symbols: [],
          accepted: ["9/2", "4.5"],
          traps: []
        }
      ],
      solutionHtml: `$\\left(1 + 2\\theta - \\frac{1}{2}\\theta^2\\right)^{-1} \\approx 1 - \\left(2\\theta - \\frac{1}{2}\\theta^2\\right) + (2\\theta)^2 = 1 - 2\\theta + \\frac{9}{2}\\theta^2$, so $a = -2, b = \\frac{9}{2}$.`
    },
    {
      id: "M-5.2.4-T2A",
      skillId: "5.2.4",
      source: "Modified from RI Prelim 2025 P2 Q2(a)",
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
          accepted: ["2,-2√3,7", "2,-2sqrt(3),7"],
          traps: []
        }
      ],
      solutionHtml: `$AC \\approx 2\\left(1 - \\sqrt{3}x + \\frac{7}{2}x^2\\right) = 2 - 2\\sqrt{3}x + 7x^2$.`
    },
    {
      id: "M-5.2.4-T2B",
      skillId: "5.2.4",
      source: "Modified from EJC Prelim 2025 P1 Q3",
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
      solutionHtml: `$AX \\approx 13\\left(1 - \\frac{5}{12}\\alpha + \\frac{97}{144}\\alpha^2\\right) = 13 - \\frac{65}{12}\\alpha + \\frac{1261}{144}\\alpha^2$.`
    },
    {
      id: "M-5.2.4-T2C",
      skillId: "5.2.4",
      source: "Modified from TJC Prelim 2025 P1 Q4",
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
      solutionHtml: `$BC \\approx \\sqrt{3}\\left(1 - \\sqrt{3}\\theta + \\frac{7}{2}\\theta^2\\right)$, so $a = -\\sqrt{3}, b = \\frac{7}{2}$.`
    },
    {
      id: "M-5.2.4-T2D",
      skillId: "5.2.4",
      source: "Modified from SAJC Prelim 2025 P2 Q3",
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
          accepted: ["1+√3,-2√3,2√3", "1+sqrt(3),-2sqrt(3),2sqrt(3)"],
          traps: []
        }
      ],
      solutionHtml: `$BD \\approx 1 + \\sqrt{3}(1 - 2x + 2x^2) = (1 + \\sqrt{3}) - 2\\sqrt{3}x + 2\\sqrt{3}x^2$.`
    },
    {
      id: "M-5.2.4-T2E",
      skillId: "5.2.4",
      source: "Modified from DHS Prelim 2021 P1 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In $\\triangle ABC$, $AC = \\sqrt{2}$, $BC = 4$, and $\\angle ACB = \\frac{\\pi}{4} + \\theta$.<br>Using the cosine rule and small-angle approximations for $\\theta$, $AB \\approx \\sqrt{10}(1 + a\\theta + b\\theta^2)$. Find the exact fractions $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact fraction $a =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "AB² = 18 - 8√2 cos(π/4 + θ) = 18 - 8(cos θ - sin θ) ≈ 10 + 8θ + 4θ²",
          symbols: [],
          accepted: ["2/5", "0.4"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact fraction $b =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Expand √10 (1 + (4/5)θ + (2/5)θ²)^(1/2)",
          symbols: [],
          accepted: ["3/25", "0.12"],
          traps: []
        }
      ],
      solutionHtml: `$AB^2 = 2 + 16 - 8\\sqrt{2}\\left(\\frac{\\cos\\theta - \\sin\\theta}{\\sqrt{2}}\\right) \\approx 10 + 8\\theta + 4\\theta^2$.<br>Taking square root: $AB \\approx \\sqrt{10}\\left[1 + \\frac{1}{2}\\left(\\frac{4}{5}\\theta + \\frac{2}{5}\\theta^2\\right) - \\frac{1}{8}\\left(\\frac{4}{5}\\theta\\right)^2\\right] = \\sqrt{10}\\left(1 + \\frac{2}{5}\\theta + \\frac{3}{25}\\theta^2\\right)$.`
    },
    {
      id: "M-5.2.4-T2F",
      skillId: "5.2.4",
      source: "Modified from NJC Prelim 2021 P1 Q5",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Two straight corridors, each of width $2\\text{ m}$, meet at right angles. A taut string touches the inner corner $B$ and meets the outer walls at $A$ and $C$ at an acute angle $\\frac{\\pi}{4} + \\theta$, giving $$AC = 2\\left[\\frac{1}{\\sin\\left(\\frac{\\pi}{4} + \\theta\\right)} + \\frac{1}{\\cos\\left(\\frac{\\pi}{4} + \\theta\\right)}\\right].$$<br>For sufficiently small $\\theta$, $AC \\approx r + s\\theta^2$. Find the exact constants $r$ and $s$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact constant $r =$",
          type: "text",
          placeholder: "e.g. 4√2",
          hint: "Evaluate AC at θ = 0",
          symbols: ["√"],
          accepted: ["4√2", "4sqrt(2)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact constant $s =$",
          type: "text",
          placeholder: "e.g. 6√2",
          hint: "Combine the two fractions over sin(π/2 + 2θ) = cos 2θ",
          symbols: ["√"],
          accepted: ["6√2", "6sqrt(2)"],
          traps: []
        }
      ],
      solutionHtml: `$AC = \\frac{2[\\cos(\\frac{\\pi}{4}+\\theta) + \\sin(\\frac{\\pi}{4}+\\theta)]}{\\sin(\\frac{\\pi}{4}+\\theta)\\cos(\\frac{\\pi}{4}+\\theta)} = \\frac{2\\sqrt{2}\\cos\\theta}{\\frac{1}{2}\\cos 2\\theta} = \\frac{4\\sqrt{2}\\cos\\theta}{\\cos 2\\theta} \\approx 4\\sqrt{2}\\left(1 - \\frac{1}{2}\\theta^2\\right)(1 + 2\\theta^2) \\approx 4\\sqrt{2} + 6\\sqrt{2}\\theta^2$.`
    },
    {
      id: "M-5.2.4-T2G",
      skillId: "5.2.4",
      source: "Modified from TJC Prelim 2021 P2 Q3(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In $\\triangle ABC$, $AC = BC = 1$ and $\\angle ACB = \\left(\\frac{\\pi}{2} + \\theta\\right)$ radians.<br>For sufficiently small $\\theta$, $AB \\approx \\sqrt{2} + a\\theta + b\\theta^2$. Find the exact constants $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact constant $a =$",
          type: "text",
          placeholder: "e.g. √2/2",
          hint: "AB² = 2 - 2cos(π/2 + θ) = 2 + 2sin θ ≈ 2 + 2θ",
          symbols: ["√"],
          accepted: ["√2/2", "sqrt(2)/2", "1/√2", "1/sqrt(2)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact constant $b =$",
          type: "text",
          placeholder: "e.g. -√2/8",
          hint: "Expand √2 (1 + θ)^(1/2)",
          symbols: ["√", "-"],
          accepted: ["-√2/8", "-sqrt(2)/8", "-1/(4√2)", "-1/(4sqrt(2))"],
          traps: []
        }
      ],
      solutionHtml: `$AB = \\sqrt{2 + 2\\sin\\theta} \\approx \\sqrt{2}(1 + \\theta)^{\\frac{1}{2}} \\approx \\sqrt{2}\\left(1 + \\frac{1}{2}\\theta - \\frac{1}{8}\\theta^2\\right) = \\sqrt{2} + \\frac{\\sqrt{2}}{2}\\theta - \\frac{\\sqrt{2}}{8}\\theta^2$.`
    },
    {
      id: "M-5.2.4-T2H",
      skillId: "5.2.4",
      source: "Modified from RVHS Prelim 2020 P2 Q1(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In a circle of diameter $AB = 13$, $C$ lies on the circumference with $AC = 12$, and $X$ lies on $BC$ such that $\\angle BAX = \\alpha$ radians, giving $$CX = \\frac{60 - 144\\tan\\alpha}{12 + 5\\tan\\alpha}.$$<br>For sufficiently small $\\alpha$, $CX \\approx 5 + p\\alpha + q\\alpha^2$. Find the exact fractions $p$ and $q$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact fraction $p =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Write (5 - 12α)(1 + (5/12)α)^(-1)",
          symbols: ["-"],
          accepted: ["-169/12"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact fraction $q =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Expand (5 - 12α)(1 - (5/12)α + (25/144)α²)",
          symbols: [],
          accepted: ["845/144"],
          traps: []
        }
      ],
      solutionHtml: `$CX \\approx (5 - 12\\alpha)\\left(1 - \\frac{5}{12}\\alpha + \\frac{25}{144}\\alpha^2\\right) = 5 - \\frac{169}{12}\\alpha + \\frac{845}{144}\\alpha^2$.`
    },
    {
      id: "M-5.2.4-T3A",
      skillId: "5.2.4",
      source: "Modified from TMJC Prelim 2024 P1 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `In isosceles $\\triangle OAB$, $OA = OB = r\\text{ cm}$, $AB = 2\\text{ cm}$, and $\\angle AOB = \\frac{\\pi}{3} - \\theta$ radians, giving $$r^2 = \\frac{4}{2 - \\sqrt{3}\\sin\\theta - \\cos\\theta}.$$<br>Given that $\\theta$ is sufficiently small, $r \\approx 2 + a\\theta + b\\theta^2$. Find the exact constants $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact constant $a =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Take square root first: r = 2(1 - √3 θ + ½θ²)^(-1/2)",
          symbols: ["√"],
          accepted: ["√3", "sqrt(3)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact constant $b =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Apply (1 + u)^(-1/2) ≈ 1 - ½u + (3/8)u²",
          symbols: [],
          accepted: ["7/4", "1.75"],
          traps: []
        }
      ],
      solutionHtml: `$r \\approx 2\\left(1 - \\sqrt{3}\\theta + \\frac{1}{2}\\theta^2\\right)^{-\\frac{1}{2}} \\approx 2 + \\sqrt{3}\\theta + \\frac{7}{4}\\theta^2$, so $a = \\sqrt{3}, b = \\frac{7}{4}$.`
    },
    {
      id: "M-5.2.4-T3B",
      skillId: "5.2.4",
      source: "Modified from RI Promo 2025 Q5",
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
              msg: "Radian Conversion Trap: Convert $5^\\circ = \\frac{\\pi}{36}\\text{ rad}$ before substituting!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $x = 1 + \\sqrt{3}\\theta - \\frac{\\sqrt{3}}{6}\\theta^3 + \\dots$<br><strong>(b)</strong> At $\\theta = \\frac{\\pi}{36}$, $x \\approx 1.150958$.`
    },
    {
      id: "M-5.2.4-T3C",
      skillId: "5.2.4",
      source: "Modified from SAJC Prelim 2023 P2 Q2",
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
          accepted: ["√3,7/2", "sqrt(3),7/2", "√3,3.5", "sqrt(3),3.5"],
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
      solutionHtml: `<strong>(a)</strong> $b = \\sqrt{3}, c = \\frac{7}{2}$.<br><strong>(b)</strong> Via GC, $0 < \\theta < 0.194$.`
    },
    {
      id: "M-5.2.4-T3D",
      skillId: "5.2.4",
      source: "Modified from EJC Prelim 2020 P1 Q11(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `An astronaut $A$ is at a large distance $x\\text{ km}$ above the surface of the Earth (radius $R\\text{ km}$). The horizon angle $\\theta = \\angle OAP$ satisfies $$\\tan\\theta = \\frac{R}{\\sqrt{x^2 + 2Rx}} = \\alpha(1 + 2\\alpha)^{-\\frac{1}{2}},$$ where $\\alpha = \\frac{R}{x}$ is small.<br>(a) Expand $\\tan\\theta$ in ascending powers of $\\alpha$ up to and including $\\alpha^3$.<br>(b) Given $\\theta = 0.0345\\text{ rad}$ and $x = 180\\,000\\text{ km}$, solve for $\\alpha$ (using GC) and estimate $R$ to the nearest $\\text{km}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Cubic expansion in $\\alpha$:",
          type: "text",
          placeholder: "Format: α + bα^2 + cα^3",
          hint: "Multiply α by (1 - α + (3/2)α²)",
          symbols: ["α", "^2", "^3", "-"],
          accepted: ["α-α^2+3/2α^3", "α-α^2+1.5α^3", "alpha-alpha^2+1.5alpha^3", "alpha-alpha^2+3/2alpha^3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Estimated radius $R$ (nearest km) $=$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Solve α - α² + 1.5α³ = tan(0.0345) => α ≈ 0.03570, then R = 180000α",
          symbols: [],
          accepted: ["6426"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\alpha\\left(1 - \\alpha + \\frac{3}{2}\\alpha^2\\right) = \\alpha - \\alpha^2 + 1.5\\alpha^3$.<br><strong>(b)</strong> Solving via GC gives $\\alpha \\approx 0.035701 \\Rightarrow R = 180\\,000\\alpha \\approx 6426\\text{ km}$.`
    },
    {
      id: "M-5.2.4-T3E",
      skillId: "5.2.4",
      source: "Modified from NYJC Promo 2022 Q7(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `(a) Given that $x$ is sufficiently small, $\\sqrt{1 + 2\\cos x} \\approx \\sqrt{3}(1 + kx^2)$. Find the exact fraction $k$.<br>(b) Using this quadratic approximation and $\\sin x \\approx x$, solve $1 - 10\\sin x = \\sqrt{1 + 2\\cos x}$ for small $x$, giving your answer to 3 significant figures.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact fraction $k =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Write √(3 - x²) = √3 (1 - x²/3)^(1/2)",
          symbols: ["-"],
          accepted: ["-1/6"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Small root $x$ (3 s.f.) $=$",
          type: "text",
          placeholder: "Enter 3 s.f. decimal",
          hint: "Solve (√3/6)x² - 10x + (1 - √3) = 0 and take the small root",
          symbols: ["-"],
          accepted: ["-0.0731"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\sqrt{1 + 2(1 - \\frac{1}{2}x^2)} = \\sqrt{3}\\left(1 - \\frac{1}{3}x^2\\right)^{\\frac{1}{2}} \\approx \\sqrt{3}\\left(1 - \\frac{1}{6}x^2\\right)$, so $k = -\\frac{1}{6}$.<br><strong>(b)</strong> Solving $\\frac{\\sqrt{3}}{6}x^2 - 10x + 1 - \\sqrt{3} = 0$ gives $x \\approx -0.0731$ (the other root $x \\approx 34.7$ is not small).`
    }
  ]
};
