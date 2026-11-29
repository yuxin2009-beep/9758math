window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["5.5"] = {
  topicId: "5.5",
  topicTitle: "Topic 5.5 Differential Equations",
  skills: [
    {
      id: "5.5.1",
      title: "Direct Integration & Separable First-Order Differential Equations",
      desc: "Solving $\\frac{d^2y}{dx^2} = f(x)$ and separable equations $\\frac{dy}{dx} = f(x)g(y)$ via partial fractions, trigonometric identities, and initial/boundary conditions.",
      prereq: null,
      interactiveLink: "interactives/5_5_lesson1.html",
      interactiveLabel: "Open Lesson 1: Separable DE & Slope Field Visualizer"
    },
    {
      id: "5.5.2",
      title: "Differential Equations by Substitution",
      desc: "Reducing non-separable first- or second-order differential equations into separable forms using a given substitution $u = g(x, y)$ or $v = \\frac{dy}{dx}$.",
      prereq: "5.5.1",
      interactiveLink: "interactives/5_5_lesson2.html",
      interactiveLabel: "Open Lesson 2: Substitution Reduction Lab"
    },
    {
      id: "5.5.3",
      title: "Formulating Differential Equations from Context",
      desc: "Translating rates of change, Newton's Law of Cooling, tank inflow/outflow, chemical stoichiometry, and geometric/kinematic constraints into $\\frac{dx}{dt} = f(x)$.",
      prereq: "5.5.1",
      interactiveLink: "interactives/5_5_lesson3.html",
      interactiveLabel: "Open Lesson 3: Rate Balance & Stoichiometry Builder"
    },
    {
      id: "5.5.4",
      title: "Solving & Interpreting Real-World Differential Equation Models",
      desc: "Determining particular solutions, equilibrium/long-run steady states ($t \\to \\infty$), half-lives, and validity/limitations of physical and biological models.",
      prereq: "5.5.3",
      interactiveLink: "interactives/5_5_lesson4.html",
      interactiveLabel: "Open Lesson 4: Equilibrium & Asymptotic Behaviour Explorer"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 5.5.1: DIRECT INTEGRATION & SEPARABLE FIRST-ORDER DEs
    // =========================================================================
    {
      id: "HCI-2023-P1-Q1",
      skillId: "5.5.1",
      source: "HCI Prelim 2023 P1 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `The variables $x$ and $y$ are related by the differential equation $$\\frac{d^2y}{dx^2} = 2e^{-2x}.$$ Find the general solution for $y$ in terms of $x$ (using arbitrary constants $C$ and $D$), and state the equation of the oblique asymptote for the particular solution curve where $C = 1$ and $D = 1$.`,
      parts: [
        {
          id: "p1",
          label: "(a) General solution $y =$",
          type: "text",
          placeholder: "Enter expression in x, C, and D",
          hint: "Integrate twice with respect to x",
          symbols: ["e^(-2x)", "+Cx+D"],
          accepted: ["(1/2)e^(-2x)+Cx+D", "0.5e^(-2x)+Cx+D", "e^(-2x)/2+Cx+D"],
          traps: [
            {
              match: ["-(1/2)e^(-2x)+Cx+D", "-0.5e^(-2x)+Cx+D"],
              msg: "Double Negative Trap: Integrating $2e^{-2x}$ once gives $-e^{-2x} + C$, and integrating a second time gives $+\\frac{1}{2}e^{-2x} + Cx + D$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Oblique asymptote when $C = 1, D = 1$:",
          type: "text",
          placeholder: "Enter equation y = ...",
          hint: "Consider the behaviour as x → ∞",
          symbols: [],
          accepted: ["y=x+1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = \\int 2e^{-2x}\\,dx = -e^{-2x} + C$. Integrating again gives $y = \\frac{1}{2}e^{-2x} + Cx + D$.<br><strong>(b)</strong> When $C = 1, D = 1$, $y = \\frac{1}{2}e^{-2x} + x + 1$. As $x \\to \\infty$, $\\frac{1}{2}e^{-2x} \\to 0$, so the oblique asymptote is $y = x + 1$.`
    },
    {
      id: "MI-2023-P1-Q2",
      skillId: "5.5.1",
      source: "MI Prelim 2023 P1 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `Solve the differential equation $$x^4 \\frac{d^2y}{dx^2} = x + 3$$ given that the point $\\left(1, \\frac{23}{6}\\right)$ is a stationary point of the solution curve.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "Divide by x⁴ first, and use dy/dx = 0 at x = 1",
          symbols: ["x^2", "/"],
          accepted: ["1/(2x)+1/(2x^2)+3x/2+4/3", "1/(2x)+1/(2x^2)+1.5x+4/3", "(1/2)x^(-1)+(1/2)x^(-2)+(3/2)x+4/3"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{d^2y}{dx^2} = x^{-3} + 3x^{-4} \\Rightarrow \\frac{dy}{dx} = -\\frac{1}{2}x^{-2} - x^{-3} + C$. Since $\\frac{dy}{dx} = 0$ at $x = 1$, $C = \\frac{3}{2}$. Integrating again: $y = \\frac{1}{2x} + \\frac{1}{2x^2} + \\frac{3}{2}x + D$. Substituting $\\left(1, \\frac{23}{6}\\right)$ gives $D = \\frac{4}{3}$, so $y = \\frac{1}{2x} + \\frac{1}{2x^2} + \\frac{3x}{2} + \\frac{4}{3}$.`
    },
    {
      id: "MI-2024-Promo-Q5i",
      skillId: "5.5.1",
      source: "MI Promo 2024 PU2 Q5",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $$\\frac{dy}{dx} = y(2x + \\tan^2 x)$$ where $y \\neq 0$, find the particular solution for $y$ in terms of $x$ given that $y = -2$ when $x = 0$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "Rewrite tan²x = sec²x - 1 and resolve |y| using y(0) = -2",
          symbols: ["e^(", "tan", "^2", "-"],
          accepted: ["-2e^(x^2+tan(x)-x)", "-2e^(x^2+tanx-x)"],
          traps: [
            {
              match: ["2e^(x^2+tan(x)-x)", "2e^(x^2+tanx-x)"],
              msg: "Modulus Sign Trap: $\\ln|y| = x^2 + \\tan x - x + C \\Rightarrow y = Ae^{x^2 + \\tan x - x}$. Since $y = -2$ at $x = 0$, $A = -2$."
            }
          ]
        }
      ],
      solutionHtml: `$\\int \\frac{1}{y}\\,dy = \\int (2x + \\sec^2 x - 1)\\,dx \\Rightarrow \\ln|y| = x^2 + \\tan x - x + C \\Rightarrow y = Ae^{x^2 + \\tan x - x}$. Using $(0, -2)$ gives $A = -2$, so $y = -2e^{x^2 + \\tan x - x}$.`
    },
    {
      id: "EJC-2024-P1-Q5b",
      skillId: "5.5.1",
      source: "EJC Prelim 2024 P1 Q5(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $u$ satisfies $$\\frac{d^2u}{dx^2} = e^{2x}$$ and has a stationary value of $\\frac{e^2}{4}$ when $x = 1$. Find $u$ in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "$u =$",
          type: "text",
          placeholder: "Enter expression in terms of x and e",
          hint: "Set du/dx = 0 at x = 1, and u = e²/4 at x = 1",
          symbols: ["e^(2x)", "e^2"],
          accepted: ["e^(2x)/4-(e^2/2)x+e^2/2", "(1/4)e^(2x)-(1/2)e^2*x+(1/2)e^2", "0.25e^(2x)-0.5e^2x+0.5e^2"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{du}{dx} = \\frac{1}{2}e^{2x} + C$. At $x = 1$, $\\frac{du}{dx} = 0 \\Rightarrow C = -\\frac{1}{2}e^2$. Integrating again gives $u = \\frac{1}{4}e^{2x} - \\frac{1}{2}e^2 x + D$. Substituting $x = 1, u = \\frac{e^2}{4}$ gives $D = \\frac{1}{2}e^2$, so $u = \\frac{e^{2x}}{4} - \\frac{e^2}{2}x + \\frac{e^2}{2}$.`
    },
    {
      id: "YIJC-2023-P1-Q7b",
      skillId: "5.5.1",
      source: "YIJC Prelim 2023 P1 Q7(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The variables $x$ and $y$ are connected by the differential equation $$\\frac{d^2y}{dx^2} = e^{-2x} + \\sqrt{x}.$$ Find the particular solution curve $y = f(x)$ whose tangent at the origin is parallel to the line $y = 2x + 3$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "Curve passes through (0, 0) with gradient dy/dx = 2 at x = 0",
          symbols: ["e^(-2x)", "^(5/2)"],
          accepted: ["(1/4)e^(-2x)+(4/15)x^(5/2)+(5/2)x-1/4", "0.25e^(-2x)+(4/15)x^(5/2)+2.5x-0.25", "e^(-2x)/4+4x^(5/2)/15+5x/2-1/4"],
          traps: [
            {
              match: ["(1/4)e^(-2x)+(4/15)x^(5/2)+2x-1/4"],
              msg: "Constant of Integration Trap: $\\frac{dy}{dx} = -\\frac{1}{2}e^{-2x} + \\frac{2}{3}x^{3/2} + C$. At $x = 0$, $-\\frac{1}{2} + C = 2 \\Rightarrow C = \\frac{5}{2}$, not $2$!"
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = -\\frac{1}{2}e^{-2x} + \\frac{2}{3}x^{\\frac{3}{2}} + C$. At $x = 0$, $\\frac{dy}{dx} = 2 \\Rightarrow C = \\frac{5}{2}$. Integrating again gives $y = \\frac{1}{4}e^{-2x} + \\frac{4}{15}x^{\\frac{5}{2}} + \\frac{5}{2}x + D$. Since $y(0) = 0$, $D = -\\frac{1}{4}$.`
    },
    {
      id: "RVHS-Promo-2025-Q9b",
      skillId: "5.5.1",
      source: "RVHS Promo 2025 Q9",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $y = -1$ when $x = 0$, solve the differential equation $$e^{-2x}\\frac{dy}{dx} = 5y\\cos x + 2y,$$ expressing $y$ in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "Use ∫ e^(2x)(5 cos x + 2) dx = e^(2x)(2 cos x + sin x + 1) + C",
          symbols: ["e^(", "cos", "sin", "-"],
          accepted: ["-e^(e^(2x)(2cos(x)+sin(x)+1)-3)", "-e^(e^(2x)(2cosx+sinx+1)-3)"],
          traps: []
        }
      ],
      solutionHtml: `Separating variables: $\\int \\frac{1}{y}\\,dy = \\int e^{2x}(5\\cos x + 2)\\,dx = e^{2x}(2\\cos x + \\sin x + 1) + C$. Since $y = -1$ at $x = 0$, $\\ln|-1| = 1(2 + 0 + 1) + C \\Rightarrow C = -3$. Because $y < 0$, $y = -e^{e^{2x}(2\\cos x + \\sin x + 1) - 3}$.`
    },
    {
      id: "NYJC-2023-P1-Q11d",
      skillId: "5.5.1",
      source: "NYJC Prelim 2023 P1 Q11(d)(e)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The height $y$ (in metres) of an ornament raised from the ground at time $t$ (in days) satisfies $$\\frac{d^2y}{dt^2} = \\frac{50}{2500 + 4t^2}.$$ Given that the ornament starts from rest on the ground ($y = 0, \\frac{dy}{dt} = 0$ at $t = 0$), find $y$ in terms of $t$, and calculate the number of days it takes to reach a ceiling of height $3.6\\text{ m}$ (to the nearest integer).`,
      parts: [
        {
          id: "p1",
          label: "(a) Expression for $y$ in terms of $t$:",
          type: "text",
          placeholder: "Enter expression in t",
          hint: "Integrate (25/2) tan⁻¹(t/25) by parts",
          symbols: ["tan^(-1)(", "ln(", "t^2"],
          accepted: ["(1/2)t*tan^(-1)(t/25)-(25/4)ln(625+t^2)+(25/4)ln625", "0.5t*tan^(-1)(t/25)-6.25ln(625+t^2)+6.25ln(625)", "(1/2)t*arctan(t/25)-(25/4)ln(625+t^2)+(25/4)ln625"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Days to reach $3.6\\text{ m}$ (nearest integer):",
          type: "text",
          placeholder: "Enter integer",
          hint: "Solve y(t) = 3.6 numerically",
          symbols: [],
          accepted: ["20"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dt} = \\int \\frac{25}{2(625 + t^2)}\\,dt = \\frac{25}{2}\\cdot\\frac{1}{25}\\tan^{-1}\\left(\\frac{t}{25}\\right) + C = \\frac{1}{2}\\tan^{-1}\\left(\\frac{t}{25}\\right)$ (since $\\frac{dy}{dt} = 0$ at $t = 0$). Integrating by parts and using $y(0) = 0$ gives $y = \\frac{1}{2}t\\tan^{-1}\\left(\\frac{t}{25}\\right) - \\frac{25}{4}\\ln(625 + t^2) + \\frac{25}{4}\\ln 625$.<br><strong>(b)</strong> Setting $y = 3.6$ gives $t = 20$ days.`
    },

    // =========================================================================
    // SKILL 5.5.2: DIFFERENTIAL EQUATIONS BY SUBSTITUTION
    // =========================================================================
    {
      id: "TMJC-2023-P1-Q10a",
      skillId: "5.5.2",
      source: "TMJC Prelim 2023 P1 Q10(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Using the substitution $y = ux^2$, the differential equation $$\\frac{dy}{dx} - \\frac{2y}{x} = x^3$$ reduces to $\\frac{du}{dx} = x$. Find the general solution for $y$ in terms of $x$ (using arbitrary constant $C$).`,
      parts: [
        {
          id: "p1",
          label: "General solution $y =$",
          type: "text",
          placeholder: "Enter expression in x and C",
          hint: "Solve du/dx = x for u, then multiply by x²",
          symbols: ["x^4", "x^2", "+Cx^2"],
          accepted: ["(1/2)x^4+Cx^2", "0.5x^4+Cx^2", "x^4/2+Cx^2"],
          traps: [
            {
              match: ["(1/2)x^4+C", "0.5x^4+C"],
              msg: "Back-Substitution Trap: $u = \\frac{1}{2}x^2 + C$, so when multiplying by $x^2$ to get $y = ux^2$, the arbitrary constant $C$ must also be multiplied by $x^2$: $y = \\frac{1}{2}x^4 + Cx^2$!"
            }
          ]
        }
      ],
      solutionHtml: `Differentiating $y = ux^2$ gives $\\frac{dy}{dx} = x^2\\frac{du}{dx} + 2ux$. Substituting into the DE gives $x^2\\frac{du}{dx} = x^3 \\Rightarrow \\frac{du}{dx} = x \\Rightarrow u = \\frac{1}{2}x^2 + C$. Hence $y = \\frac{1}{2}x^4 + Cx^2$.`
    },
    {
      id: "MI-2023-P2-Q1",
      skillId: "5.5.2",
      source: "MI Prelim 2023 P2 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $$x\\frac{dy}{dx} = x^3 + xy + 2y, \\quad x \\neq 0.$$ Using the substitution $y = vx^2$, the differential equation reduces to $\\frac{dv}{dx} = v + 1$. Given that $y = 1$ when $x = 1$, find the particular solution for $y$ in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "At x = 1, y = 1 implies v = 1",
          symbols: ["x^2", "e^(x-1)"],
          accepted: ["x^2(2e^(x-1)-1)", "2x^2e^(x-1)-x^2", "(2e^(x-1)-1)x^2"],
          traps: []
        }
      ],
      solutionHtml: `$\\int \\frac{1}{v + 1}\\,dv = \\int 1\\,dx \\Rightarrow \\ln|v + 1| = x + C \\Rightarrow v + 1 = Ae^x$. At $x = 1, y = 1 \\Rightarrow v = 1 \\Rightarrow 2 = Ae^1 \\Rightarrow A = 2e^{-1}$. Thus $v = 2e^{x - 1} - 1$ and $y = x^2(2e^{x - 1} - 1)$.`
    },
    {
      id: "DHS-Promo-2025-Q3",
      skillId: "5.5.2",
      source: "DHS Promo 2025 Q3",
      tier: 1,
      ao: "AO1",
      promptHtml: `By using the substitution $y = 2z - x$, solve the differential equation $$\\frac{3}{x}\\left(\\frac{dy}{dx} + 1\\right) = 2(1 - y - x)$$ for the particular solution curve passing through $(0, 2)$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "dy/dx + 1 = 2 dz/dx and 1 - y - x = 1 - 2z",
          symbols: ["e^(-x^2/3)"],
          accepted: ["1-x+e^(-x^2/3)", "e^(-x^2/3)+1-x", "1-x+e^(-(x^2)/3)"],
          traps: []
        }
      ],
      solutionHtml: `With $y = 2z - x$, $\\frac{dy}{dx} + 1 = 2\\frac{dz}{dx}$, so $\\frac{6}{x}\\frac{dz}{dx} = 2(1 - 2z) \\Rightarrow \\frac{3}{1 - 2z}\\frac{dz}{dx} = x$. Integrating gives $-\\frac{3}{2}\\ln|1 - 2z| = \\frac{1}{2}x^2 + C \\Rightarrow 1 - 2z = Be^{-\\frac{x^2}{3}} \\Rightarrow y = 1 - x - Be^{-\\frac{x^2}{3}}$. Passing through $(0, 2)$ gives $B = -1$, so $y = 1 - x + e^{-\\frac{x^2}{3}}$.`
    },
    {
      id: "HCI-2025-P1-Q3",
      skillId: "5.5.2",
      source: "HCI Prelim 2025 P1 Q3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $$\\left(2xy\\frac{dy}{dx} + y^2\\right)\\cos x = \\frac{1}{xy^2}$$ where $0 < x < \\frac{\\pi}{2}$ and $y \\neq 0$. Using the substitution $u = xy^2$, find the general solution in the form $x^2 y^4 = f(x) + C$.`,
      parts: [
        {
          id: "p1",
          label: "$x^2 y^4 =$",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "du/dx = 2xy dy/dx + y², reducing DE to du/dx = sec x / u",
          symbols: ["ln(", "sec", "tan", "+C"],
          accepted: ["2ln(sec(x)+tan(x))+C", "2ln(secx+tanx)+C", "2ln|sec(x)+tan(x)|+C"],
          traps: []
        }
      ],
      solutionHtml: `Differentiating $u = xy^2$ gives $\\frac{du}{dx} = 2xy\\frac{dy}{dx} + y^2$. The DE becomes $\\frac{du}{dx}\\cos x = \\frac{1}{u} \\Rightarrow u\\frac{du}{dx} = \\sec x$. Integrating gives $\\frac{1}{2}u^2 = \\ln|\\sec x + \\tan x| + C' \\Rightarrow x^2 y^4 = 2\\ln(\\sec x + \\tan x) + C$.`
    },
    {
      id: "TJC-2025-P1-Q12a",
      skillId: "5.5.2",
      source: "TJC Prelim 2025 P1 Q12(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Using the substitution $w = x^2 y$, the differential equation $$2y + x\\frac{dy}{dx} = \\frac{x^4 y^2}{\\sqrt{x^2 + 1}}$$ reduces to $\\frac{dw}{dx} = \\frac{w^2 x}{\\sqrt{x^2 + 1}}$. Find the general solution in the form $y = f(x)$ (using arbitrary constant $C$).`,
      parts: [
        {
          id: "p1",
          label: "General solution $y =$",
          type: "text",
          placeholder: "Enter expression in x and C",
          hint: "Integrate -w⁻² dw = x / √(x² + 1) dx",
          symbols: ["√(", "x^2", "+C"],
          accepted: ["-1/(x^2(√(x^2+1)+C))", "-1/(x^2(sqrt(x^2+1)+C))", "1/(x^2(C-√(x^2+1)))"],
          traps: [
            {
              match: ["1/(x^2(√(x^2+1)+C))"],
              msg: "Sign Trap: $\\int w^{-2}\\,dw = -w^{-1}$, not $+w^{-1}$! So $-\\frac{1}{w} = \\sqrt{x^2 + 1} + C \\Rightarrow y = -\\frac{1}{x^2(\\sqrt{x^2 + 1} + C)}$."
            }
          ]
        }
      ],
      solutionHtml: `Separating variables: $\\int w^{-2}\\,dw = \\int x(x^2 + 1)^{-\\frac{1}{2}}\\,dx \\Rightarrow -\\frac{1}{w} = \\sqrt{x^2 + 1} + C$. Replacing $w = x^2 y$ gives $y = -\\frac{1}{x^2(\\sqrt{x^2 + 1} + C)}$.`
    },
    {
      id: "MI-2024-Promo-Q5ii",
      skillId: "5.5.2",
      source: "MI Promo 2024 PU2 Q5(ii)(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Using the substitution $y = ux^2$ ($x > 0$), the differential equation $$x^2\\frac{dy}{dx} - 2xy = 10x^2 y - y^2$$ reduces to $\\frac{du}{dx} = u(10 - u)$. Find the particular solution $y = f(x)$ passing through $\\left(\\frac{1}{10}, \\frac{1}{10(1 - e^{-1})}\\right)$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "General solution is y = 10x² / (Q e^(-10x) + 1); find Q",
          symbols: ["x^2", "e^(-10x)"],
          accepted: ["10x^2/(1-e^(-10x))", "(10x^2)/(1-e^(-10x))"],
          traps: []
        }
      ],
      solutionHtml: `Partial fractions give $\\frac{1}{10}\\ln\\left|\\frac{u}{10 - u}\\right| = x + C \\Rightarrow u = \\frac{10}{Qe^{-10x} + 1} \\Rightarrow y = \\frac{10x^2}{Qe^{-10x} + 1}$. Substituting $x = \\frac{1}{10}, y = \\frac{1}{10(1 - e^{-1})}$ gives $Qe^{-1} + 1 = 1 - e^{-1} \\Rightarrow Q = -1$, so $y = \\frac{10x^2}{1 - e^{-10x}}$.`
    },
    {
      id: "YIJC-2025-P1-Q1",
      skillId: "5.5.2",
      source: "YIJC Prelim 2025 P1 Q1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Using the substitution $z = y^2 e^{4x}$, the differential equation $$y\\left(\\frac{dy}{dx} + 2y\\right) = \\frac{x}{e^{4x + x^2}}$$ reduces to $\\frac{dz}{dx} = \\frac{2x}{e^{x^2}}$. Find the general solution in the form $y^2 = f(x)$ (using arbitrary constant $c$).`,
      parts: [
        {
          id: "p1",
          label: "General solution $y^2 =$",
          type: "text",
          placeholder: "Enter expression in x and c",
          hint: "Integrate 2x e^(-x²) dx = -e^(-x²) + c",
          symbols: ["e^(-4x)", "e^(-x^2)"],
          accepted: ["e^(-4x)(c-e^(-x^2))", "(c-e^(-x^2))e^(-4x)", "ce^(-4x)-e^(-4x-x^2)"],
          traps: []
        }
      ],
      solutionHtml: `Integrating $\\frac{dz}{dx} = 2xe^{-x^2}$ gives $z = -e^{-x^2} + c$. Since $z = y^2 e^{4x}$, dividing by $e^{4x}$ gives $y^2 = e^{-4x}(c - e^{-x^2})$.`
    },
    {
      id: "DHS-2025-P1-Q1",
      skillId: "5.5.2",
      source: "DHS Prelim 2025 P1 Q1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that $$2xy\\frac{dy}{dx} = x^2 - y^2$$ where $x > 0$ and $y < 0$. Using the substitution $u = \\frac{y}{x}$, the differential equation transforms to $\\frac{2u}{1 - 3u^2}\\frac{du}{dx} = \\frac{1}{x}$. Find the general solution for $y$ in terms of $x$ (using arbitrary constant $A$).`,
      parts: [
        {
          id: "p1",
          label: "General solution $y =$",
          type: "text",
          placeholder: "Enter expression in x and A",
          hint: "Watch the sign of y < 0 when taking the square root",
          symbols: ["√(", "x^2", "x^3", "-"],
          accepted: ["-x√((1-A/x^3)/3)", "-√((x^2/3)(1-A/x^3))", "-x*sqrt((1-A/x^3)/3)", "-sqrt((x^3-A)/(3x))"],
          traps: [
            {
              match: ["x√((1-A/x^3)/3)", "√((x^2/3)(1-A/x^3))"],
              msg: "Sign Domain Trap: The question specifies $x > 0$ and $y < 0$, so you must take the negative square root: $y = -x\\sqrt{\\frac{1}{3}\\left(1 - \\frac{A}{x^3}\\right)}$!"
            }
          ]
        }
      ],
      solutionHtml: `$-\\frac{1}{3}\\ln|1 - 3u^2| = \\ln x + C \\Rightarrow 1 - 3u^2 = \\frac{A}{x^3} \\Rightarrow u^2 = \\frac{1}{3}\\left(1 - \\frac{A}{x^3}\\right)$. Since $y = ux < 0$ and $x > 0$, $y = -x\\sqrt{\\frac{1}{3}\\left(1 - \\frac{A}{x^3}\\right)}$.`
    },
    {
      id: "YIJC-2024-P1-Q4",
      skillId: "5.5.2",
      source: "YIJC Prelim 2024 P1 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Using the substitution $w = xy$, the differential equation $$x\\frac{dy}{dx} = xy(\\ln x + \\ln y) - y$$ transforms to $\\frac{dw}{dx} = w\\ln w$. Given that $y = \\frac{1}{2}e^3$ when $x = 2$, find the particular solution for $y$ in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "∫ 1/(w ln w) dw = ln|ln w|; at x = 2, w = xy = e³",
          symbols: ["e^(", "e^(x-2)"],
          accepted: ["e^(3e^(x-2))/x", "(1/x)e^(3e^(x-2))"],
          traps: []
        }
      ],
      solutionHtml: `$\\int \\frac{1}{w\\ln w}\\,dw = \\int 1\\,dx \\Rightarrow \\ln|\\ln w| = x + C \\Rightarrow \\ln w = Ae^x$. At $x = 2, y = \\frac{1}{2}e^3 \\Rightarrow w = e^3 \\Rightarrow 3 = Ae^2 \\Rightarrow A = 3e^{-2}$. Thus $\\ln(xy) = 3e^{x - 2} \\Rightarrow y = \\frac{e^{3e^{x - 2}}}{x}$.`
    },
    {
      id: "EJC-2023-P2-Q3",
      skillId: "5.5.2",
      source: "EJC Prelim 2023 P2 Q3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Using the substitution $y = z\\sec x$, the differential equation $$\\pi\\frac{dy}{dx} + y(3 - \\pi\\tan x) = 0$$ reduces to $\\frac{dz}{dx} = -\\frac{3z}{\\pi}$. Given that $y = 2$ when $x = \\frac{\\pi}{3}$, express the particular solution in the form $y\\cos x = e^{a + bx}$ and state the equations of the two vertical asymptotes closest to the $y$-axis.`,
      parts: [
        {
          id: "p1",
          label: "(a) Particular solution $y\\cos x =$",
          type: "text",
          placeholder: "Enter exponential expression in x and π",
          hint: "At x = π/3, z = y cos x = 2(1/2) = 1",
          symbols: ["e^(", "π"],
          accepted: ["e^(1-3x/π)", "e^(1-(3/π)x)", "e^(1-3x/pi)", "e^(1-(3/pi)x)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Vertical asymptotes closest to $y$-axis:",
          type: "text",
          placeholder: "Enter x = ±...",
          hint: "Where does cos x = 0?",
          symbols: ["±", "π"],
          accepted: ["x=±π/2", "x=±pi/2", "x=-π/2,x=π/2", "x=π/2,x=-π/2"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dz}{dx} = -\\frac{3}{\\pi}z \\Rightarrow z = Ae^{-\\frac{3}{\\pi}x}$. At $x = \\frac{\\pi}{3}$, $z = y\\cos\\frac{\\pi}{3} = 1 \\Rightarrow 1 = Ae^{-1} \\Rightarrow A = e$. Thus $y\\cos x = e^{1 - \\frac{3}{\\pi}x}$.<br><strong>(b)</strong> $y = \\sec x\\,e^{1 - \\frac{3}{\\pi}x}$ has vertical asymptotes where $\\cos x = 0$, closest to the $y$-axis at $x = \\pm\\frac{\\pi}{2}$.`
    },

    // =========================================================================
    // SKILL 5.5.3: FORMULATING DIFFERENTIAL EQUATIONS FROM CONTEXT
    // =========================================================================
    {
      id: "MI-2025-P1-Q12iii",
      skillId: "5.5.3",
      source: "MI Prelim 2025 P1 Q12(iii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A tank initially contains $100\\text{ litres}$ of pure water. A brine solution of concentration $0.2\\text{ kg/L}$ is pumped in at $5\\text{ L/min}$, while the well-stirred mixture drains out at $5\\text{ L/min}$. Let $Q\\text{ kg}$ be the mass of salt in the tank at time $t\\text{ minutes}$. Write down the simplified differential equation for $\\frac{dQ}{dt}$ in terms of $Q$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dQ}{dt} =$",
          type: "text",
          placeholder: "Enter expression in Q",
          hint: "Rate in = 0.2 × 5 = 1 kg/min; Rate out = (Q / 100) × 5",
          symbols: [],
          accepted: ["1-Q/20", "1-0.05Q", "(20-Q)/20"],
          traps: [
            {
              match: ["1-5Q"],
              msg: "Concentration Trap: The outflow rate of salt is $(\\text{concentration}) \\times (\\text{flow rate}) = \\frac{Q}{100} \\times 5 = \\frac{Q}{20}\\text{ kg/min}$, not $5Q$!"
            }
          ]
        }
      ],
      solutionHtml: `Salt enters at $0.2 \\times 5 = 1\\text{ kg/min}$ and leaves at $\\frac{Q}{100} \\times 5 = \\frac{Q}{20}\\text{ kg/min}$. Hence $\\frac{dQ}{dt} = 1 - \\frac{Q}{20}$.`
    },
    {
      id: "SAJC-2025-P1-Q12i",
      skillId: "5.5.3",
      source: "SAJC Prelim 2025 P1 Q12(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Welding fumes produce particulates at a constant rate of $0.32\\text{ mg/min}$, while an extraction device removes particulates at a rate proportional to the mass $V\\text{ mg}$ present in the air. When $V = 18.75\\text{ mg}$, $V$ increases at $0.12\\text{ mg/min}$. Write down the simplified differential equation for $\\frac{dV}{dt}$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dV}{dt} =$",
          type: "text",
          placeholder: "Enter expression in V",
          hint: "Use dV/dt = 0.32 - kV and substitute V = 18.75, dV/dt = 0.12 to find k",
          symbols: [],
          accepted: ["(4/375)(30-V)", "0.32-(4/375)V", "0.32-0.0106667V", "(120-4V)/375"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dV}{dt} = 0.32 - kV$. When $V = 18.75$, $0.12 = 0.32 - 18.75k \\Rightarrow k = \\frac{0.20}{18.75} = \\frac{4}{375}$. Hence $\\frac{dV}{dt} = 0.32 - \\frac{4}{375}V = \\frac{4}{375}(30 - V)$.`
    },
    {
      id: "CJC-2025-P1-Q9a",
      skillId: "5.5.3",
      source: "CJC Prelim 2025 P1 Q9(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A circular patch of duckweed of radius $r\\text{ m}$ grows inside a circular pond of radius $10\\text{ m}$. The rate of increase of the area covered by duckweed is directly proportional to the uncovered area of the pond (with positive constant $k$). Express $\\frac{dr}{dt}$ in terms of $r$ and $k$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dr}{dt} =$",
          type: "text",
          placeholder: "Enter expression in r and k",
          hint: "Apply chain rule dA/dt = (dA/dr)(dr/dt) where A = πr²",
          symbols: ["r^2"],
          accepted: ["k(100-r^2)/(2r)", "(k(100-r^2))/(2r)", "k(100-r^2)/2r"],
          traps: [
            {
              match: ["k(100-r^2)"],
              msg: "Related Rates Trap: $k\\pi(100 - r^2)$ is $\\frac{dA}{dt}$, not $\\frac{dr}{dt}$! Since $A = \\pi r^2$, $\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt}$, so divide by $2\\pi r$."
            }
          ]
        }
      ],
      solutionHtml: `Let $A = \\pi r^2$. Given $\\frac{dA}{dt} = k(\\pi(10)^2 - \\pi r^2) = k\\pi(100 - r^2)$, and $\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt}$, equating gives $2\\pi r\\frac{dr}{dt} = k\\pi(100 - r^2) \\Rightarrow \\frac{dr}{dt} = \\frac{k(100 - r^2)}{2r}$.`
    },
    {
      id: "ASRJC-2025-P1-Q11bi",
      skillId: "5.5.3",
      source: "ASRJC Prelim 2025 P1 Q11(b)(i)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In a chemical reaction, compounds $X$ and $Y$ (with initial concentrations $1\\text{ mol/kL}$ and $4\\text{ mol/kL}$) react so that $y_0 - y = 2(x_0 - x)$. The rate of decrease of concentration $x$ is directly proportional to the product of $x$ and $y^2$ (with positive constant $b$). Express $\\frac{dx}{dt}$ in terms of $x$ and $b$ only.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dx}{dt} =$",
          type: "text",
          placeholder: "Enter expression in x and b",
          hint: "Express y in terms of x using 4 - y = 2(1 - x)",
          symbols: ["^2", "-"],
          accepted: ["-bx(x+1)^2", "-4bx(x+1)^2", "-bx(2x+2)^2"],
          traps: [
            {
              match: ["bx(x+1)^2", "4bx(x+1)^2"],
              msg: "Sign Trap: Since $X$ is consumed in the reaction, its concentration decreases, so include a negative sign: $\\frac{dx}{dt} = -bx(x + 1)^2$."
            }
          ]
        }
      ],
      solutionHtml: `From $4 - y = 2(1 - x)$, we get $y = 2x + 2 = 2(x + 1)$. Since $\\frac{dx}{dt} = -kxy^2 = -4kx(x + 1)^2$, setting $b = 4k > 0$ gives $\\frac{dx}{dt} = -bx(x + 1)^2$.`
    },
    {
      id: "TJC-2025-P1-Q12bi",
      skillId: "5.5.3",
      source: "TJC Prelim 2025 P1 Q12(b)(i)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In a fixed plantation population of $P$ thousand durians ($P > 4$), the number of infected durians $x$ (in thousands) spreads at a rate proportional to the product of infected and uninfected durians. At $t = 0$, $x = 4$ and $\\frac{dx}{dt} = P - 4$. Write down $\\frac{dx}{dt}$ in terms of $x$ and $P$ only.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dx}{dt} =$",
          type: "text",
          placeholder: "Enter expression in x and P",
          hint: "dx/dt = kx(P - x); substitute t = 0 values to find k",
          symbols: [],
          accepted: ["(1/4)x(P-x)", "0.25x(P-x)", "x(P-x)/4"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = kx(P - x)$. At $t = 0$, $x = 4$ and $\\frac{dx}{dt} = P - 4 \\Rightarrow P - 4 = 4k(P - 4) \\Rightarrow k = \\frac{1}{4}$. Thus $\\frac{dx}{dt} = \\frac{1}{4}x(P - x)$.`
    },
    {
      id: "DHS-2024-P2-Q5a",
      skillId: "5.5.3",
      source: "DHS Prelim 2024 P2 Q5(a)",
      tier: 2,
      ao: "AO2",
      promptHtml: `One part of chemical $X$ combines with two parts of chemical $Y$ to give three parts of chemical $Z$. Initially there are $10\\text{ g}$ of $X$, $15\\text{ g}$ of $Y$, and $0\\text{ g}$ of $Z$. At time $t\\text{ min}$, $z\\text{ g}$ of $Z$ is formed, and $\\frac{dz}{dt}$ is proportional to the product of the remaining masses of $X$ and $Y$. Show that $\\frac{dz}{dt} = k(30 - z)(45 - 2z)$, where $k > 0$, and state the theoretical maximum mass of $Z$ formed after a long time.`,
      parts: [
        {
          id: "p1",
          label: "Maximum mass of $Z$ formed (in g) =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Check which reactant (X or Y) is the limiting reagent",
          symbols: [],
          accepted: ["22.5", "45/2"],
          traps: [
            {
              match: ["30"],
              msg: "Limiting Reagent Trap: $Y$ runs out when $45 - 2z = 0 \\Rightarrow z = 22.5\\text{ g}$, before $X$ runs out at $z = 30\\text{ g}$! So the reaction stops at $z = 22.5\\text{ g}$."
            }
          ]
        }
      ],
      solutionHtml: `Forming $z\\text{ g}$ of $Z$ consumes $\\frac{1}{3}z\\text{ g}$ of $X$ and $\\frac{2}{3}z\\text{ g}$ of $Y$. Remaining masses are $10 - \\frac{z}{3} = \\frac{30 - z}{3}$ and $15 - \\frac{2z}{3} = \\frac{45 - 2z}{3}$, giving $\\frac{dz}{dt} = k(30 - z)(45 - 2z)$. Since $Y$ is the limiting reagent ($15\\text{ g}$ of $Y$ reacts with $7.5\\text{ g}$ of $X$), the maximum mass of $Z$ is $22.5\\text{ g}$.`
    },
    {
      id: "NJC-2023-P1-Q11a",
      skillId: "5.5.3",
      source: "NJC Prelim 2023 P1 Q11(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A toy wagon at $W_1(x, y)$ in the first quadrant is pulled along curve $C$ by a taut rope $W_1P$ of length $6\\text{ units}$ attached to Peter walking along the positive $x$-axis at $P$. Given that the rope $W_1P$ is always tangent to $C$, the differential equation for $C$ is $$\\frac{dy}{dx} = \\frac{ay}{\\sqrt{36 - y^2}}.$$ State the exact value of the constant $a$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $a =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "By Pythagoras, horizontal distance from W₁ to P is √(36 - y²), and y decreases as x increases",
          symbols: ["-"],
          accepted: ["-1"],
          traps: [
            {
              match: ["1"],
              msg: "Gradient Sign Trap: Since the wagon starts at $(0, 6)$ and moves towards the $x$-axis as $x$ increases, $\\frac{dy}{dx} < 0$, so $a = -1$."
            }
          ]
        }
      ],
      solutionHtml: `The right triangle formed by $W_1(x, y)$, $(x, 0)$, and $P$ has hypotenuse $6$ and vertical leg $y$, so its horizontal leg is $\\sqrt{36 - y^2}$. Since the tangent slopes downwards ($y$ decreases as $x$ increases), $\\frac{dy}{dx} = -\\frac{y}{\\sqrt{36 - y^2}}$, hence $a = -1$.`
    },
    {
      id: "DHS-2023-P1-Q10a",
      skillId: "5.5.3",
      source: "DHS Prelim 2023 P1 Q10(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `An $8\\text{ m}$ rod $XY$ leans against a vertical wall $OY$ and flat ground $OX$, with $OX = x\\text{ m}$ and $OY = y\\text{ m}$ at time $t\\text{ seconds}$. As the rod slips, $y$ decreases at a rate proportional to $y$ ($\\frac{dy}{dt} = -ky$, $k > 0$). Express $\\frac{dx}{dt}$ in terms of $x$ and $k$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dx}{dt} =$",
          type: "text",
          placeholder: "Enter expression in x and k",
          hint: "Differentiate x² + y² = 64 implicitly with respect to t",
          symbols: ["x^2"],
          accepted: ["k(64-x^2)/x", "(k(64-x^2))/x", "k(64-x^2)/x"],
          traps: []
        }
      ],
      solutionHtml: `From $x^2 + y^2 = 64$, differentiating with respect to $t$ gives $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0 \\Rightarrow x\\frac{dx}{dt} = -y(-ky) = ky^2 = k(64 - x^2)$. Dividing by $x$ yields $\\frac{dx}{dt} = \\frac{k(64 - x^2)}{x}$.`
    },

    // =========================================================================
    // SKILL 5.5.4: SOLVING & INTERPRETING REAL-WORLD DE MODELS
    // =========================================================================
    {
      id: "ACJC-2025-P1-Q7a",
      skillId: "5.5.4",
      source: "ACJC Prelim 2025 P1 Q7(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A freshly brewed cup of tea, initially at $85^{\\circ}\\text{C}$, cools in a room at $25^{\\circ}\\text{C}$ according to $\\frac{d\\theta}{dt} = -k(\\theta - 25)$. After $20\\text{ minutes}$, the temperature is $55^{\\circ}\\text{C}$. Express $\\theta$ in terms of $t$ in the form $\\theta = 25 + 60e^{-kt}$, giving the exact value of $k$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $k =$",
          type: "text",
          placeholder: "Enter exact value in terms of ln 2",
          hint: "Substitute t = 20, θ = 55 into θ = 25 + 60e^(-kt)",
          symbols: ["ln"],
          accepted: ["(1/20)ln2", "ln(2)/20", "0.05ln2", "0.05ln(2)", "ln2/20"],
          traps: []
        }
      ],
      solutionHtml: `Solving $\\frac{d\\theta}{dt} = -k(\\theta - 25)$ with $\\theta(0) = 85$ gives $\\theta = 25 + 60e^{-kt}$. At $t = 20, \\theta = 55$: $30 = 60e^{-20k} \\Rightarrow e^{-20k} = \\frac{1}{2} \\Rightarrow k = \\frac{1}{20}\\ln 2$.`
    },
    {
      id: "JPJC-2025-P2-Q1ii",
      skillId: "5.5.4",
      source: "JPJC Prelim 2025 P2 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `The number of users $x$ who have viewed a viral video out of a fixed total of $P$ users satisfies $x = P(1 - e^{-kt})$. Given that $12\\text{ hours}$ after upload, half the total users have viewed the video, find the time (to the nearest hour) needed for $80\\%$ of the total users to have viewed it.`,
      parts: [
        {
          id: "p1",
          label: "Time needed (nearest hour) =",
          type: "text",
          placeholder: "Enter integer",
          hint: "Use e^(-12k) = 0.5 and solve 1 - e^(-kt) = 0.8",
          symbols: [],
          accepted: ["28"],
          traps: []
        }
      ],
      solutionHtml: `At $t = 12$, $0.5P = P(1 - e^{-12k}) \\Rightarrow e^{-12k} = 0.5 \\Rightarrow k = \\frac{\\ln 2}{12}$. Setting $0.8P = P(1 - e^{-kt}) \\Rightarrow e^{-kt} = 0.2 \\Rightarrow t = \\frac{\\ln 5}{k} = \\frac{12\\ln 5}{\\ln 2} \\approx 27.86 \\approx 28\\text{ hours}$.`
    },
    {
      id: "EJC-2025-P1-Q11",
      skillId: "5.5.4",
      source: "EJC Prelim 2025 P1 Q11(a)(b)(d)(e)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Water drains from a cylindrical tank of initial height $h$ according to $\\frac{dy}{dt} = -k\\sqrt{y}$ ($k > 0$), emptying in time $T_1 = \\frac{2\\sqrt{h}}{k}$. With a flow regulator installed, the height satisfies $$\\frac{dy}{dt} = -k\\left(\\frac{1 + \\cos t}{2}\\right)\\sqrt{y}.$$ Find $\\sqrt{y}$ in terms of $t, h, k$, and hence calculate the ratio of the new emptying time to $T_1$ when $h = 10$ and $k = 0.1$ (to 3 s.f.).`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\sqrt{y} =$",
          type: "text",
          placeholder: "Enter expression in t, h, k",
          hint: "Integrate (1/2) y^(-1/2) dy = -(k/4)(1 + cos t) dt with y(0) = h",
          symbols: ["√h", "sin"],
          accepted: ["√h-(kt+ksin(t))/4", "sqrt(h)-(kt+k*sin(t))/4", "√h-kt/4-ksin(t)/4", "sqrt(h)-kt/4-k*sin(t)/4"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Ratio of emptying times (3 s.f.) =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Original time T₁ = 2√10 / 0.1 = 63.246 s; solve kt + k sin t = 4√10",
          symbols: [],
          accepted: ["1.99"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\int \\frac{1}{2\\sqrt{y}}\\,dy = -\\frac{k}{4}\\int (1 + \\cos t)\\,dt \\Rightarrow \\sqrt{y} = -\\frac{k}{4}(t + \\sin t) + C$. Since $y(0) = h$, $C = \\sqrt{h}$, so $\\sqrt{y} = \\sqrt{h} - \\frac{kt + k\\sin t}{4}$.<br><strong>(b)</strong> Setting $y = 0$ with $h = 10, k = 0.1$ gives $0.1(t + \\sin t) = 4\\sqrt{10} \\Rightarrow t \\approx 125.95\\text{ s}$. Dividing by $T_1 = \\frac{2\\sqrt{10}}{0.1} \\approx 63.246\\text{ s}$ gives $1.99$.`
    },
    {
      id: "HCI-2025-P1-Q10",
      skillId: "5.5.4",
      source: "HCI Prelim 2025 P1 Q10",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The bird population $Q$ on an island at time $t\\text{ years}$ satisfies $$\\frac{dQ}{dt} = kQ(500 - Q), \\quad k > 0,$$ with initial population $Q(0) = 1000$. Express $Q$ in terms of $k$ and $t$, and state the limiting population of birds in the long run.`,
      parts: [
        {
          id: "p1",
          label: "(a) $Q =$",
          type: "text",
          placeholder: "Enter expression in k and t",
          hint: "Use partial fractions 1/[Q(500 - Q)] = 1/(500Q) + 1/[500(500 - Q)]",
          symbols: ["e^(500kt)"],
          accepted: ["1000e^(500kt)/(2e^(500kt)-1)", "(1000e^(500kt))/(2e^(500kt)-1)", "500/(1-0.5e^(-500kt))"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Limiting population as $t \\to \\infty$:",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Evaluate limit as t → ∞",
          symbols: [],
          accepted: ["500"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{1}{500}\\ln\\left|\\frac{Q}{500 - Q}\\right| = kt + C \\Rightarrow \\frac{Q}{500 - Q} = Ae^{500kt}$. At $t = 0, Q = 1000 \\Rightarrow A = -2$, giving $Q = \\frac{1000e^{500kt}}{2e^{500kt} - 1}$.<br><strong>(b)</strong> Dividing numerator and denominator by $e^{500kt}$, as $t \\to \\infty$, $Q \\to \\frac{1000}{2} = 500$.`
    },
    {
      id: "DHS-2025-P2-Q5",
      skillId: "5.5.4",
      source: "DHS Prelim 2025 P2 Q5",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A heated metal block at $160^{\\circ}\\text{C}$ is kept inside a protective thermal casing for $5\\text{ minutes}$ (from 10:00 am to 10:05 am) so its temperature remains $160^{\\circ}\\text{C}$. At 10:05 am ($t = 5$), the casing is removed and it cools in a $30^{\\circ}\\text{C}$ lab according to $T_p(t) = 30 + 130e^{-k(t + a)}$ for $t \\ge 5$. Given that the temperature is $100^{\\circ}\\text{C}$ at 10:15 am ($t = 15$), state the value of $a$ and find the time $t$ (in minutes after 10:00 am, to 3 s.f.) for the block to cool to $60^{\\circ}\\text{C}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Shift graph right by 5 units so T_p(5) = 160",
          symbols: ["-"],
          accepted: ["-5"],
          traps: [
            {
              match: ["5"],
              msg: "Translation Sign Trap: Delaying cooling by $5\\text{ minutes}$ shifts the cooling curve $5\\text{ units}$ to the right, which requires replacing $t$ with $t - 5$ ($a = -5$)."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Time $t$ to cool to $60^{\\circ}\\text{C}$ (3 s.f.) =",
          type: "text",
          placeholder: "Enter value in minutes",
          hint: "Use T_p(15) = 100 to find k, then solve T_p(t) = 60",
          symbols: [],
          accepted: ["28.7"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Translating $5\\text{ units}$ in the positive $t$-direction replaces $t$ with $t - 5$, so $a = -5$.<br><strong>(b)</strong> At $t = 15$, $100 = 30 + 130e^{-10k} \\Rightarrow k = \\frac{1}{10}\\ln\\left(\\frac{13}{7}\\right) \\approx 0.061904$. Solving $60 = 30 + 130e^{-k(t - 5)} \\Rightarrow t = 5 + \\frac{\\ln(13/3)}{k} \\approx 28.7\\text{ min}$.`
    },
    {
      id: "RVHS-2025-P1-Q13",
      skillId: "5.5.4",
      source: "RVHS Prelim 2025 P1 Q13(b)(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The mass $x\\text{ kg}$ of roasted coffee beans remaining in a cafe at time $t\\text{ days}$ satisfies $$\\frac{dx}{dt} = 3x - \\frac{1}{3}x^2,$$ with initial mass $x(0) = 13.5\\text{ kg}$. Express $x$ in terms of $t$, and state the mass of coffee beans remaining in the long run.`,
      parts: [
        {
          id: "p1",
          label: "(a) $x =$",
          type: "text",
          placeholder: "Enter expression in t",
          hint: "Factorise dx/dt = (1/3)x(9 - x) and use partial fractions",
          symbols: ["e^(-3t)"],
          accepted: ["27/(3-e^(-3t))", "(27)/(3-e^(-3t))", "9/(1-(1/3)e^(-3t))"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Mass remaining in the long run (in kg) =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Evaluate limit as t → ∞",
          symbols: [],
          accepted: ["9"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\int \\frac{3}{x(9 - x)}\\,dx = \\int 1\\,dt \\Rightarrow \\frac{1}{3}\\ln\\left|\\frac{x}{9 - x}\\right| = t + C \\Rightarrow \\frac{x}{9 - x} = Ae^{3t}$. At $t = 0, x = 13.5 \\Rightarrow A = -3$, giving $x = \\frac{27e^{3t}}{3e^{3t} - 1} = \\frac{27}{3 - e^{-3t}}$.<br><strong>(b)</strong> As $t \\to \\infty$, $e^{-3t} \\to 0$, so $x \\to \\frac{27}{3} = 9\\text{ kg}$.`
    },
    {
      id: "NJC-2025-P2-Q4",
      skillId: "5.5.4",
      source: "NJC Prelim 2025 P2 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Atmospheric pressure $P\\text{ Pa}$ ($P > 0$) decreases with altitude $h\\text{ km}$ according to $$\\frac{dP}{dh} = \\frac{-kP}{293 - 6.5h}, \\quad k > 0.$$ Given that $P = 101\\,300\\text{ Pa}$ at $h = 0$ and $P = 80\\,000\\text{ Pa}$ at $h = 2$, find the atmospheric pressure at the top of Mount Everest ($h = 8.848\\text{ km}$) to 3 significant figures, and state the upper bound of $h$ for which this model is valid.`,
      parts: [
        {
          id: "p1",
          label: "(a) Pressure at $h = 8.848\\text{ km}$ (in Pa, 3 s.f.) =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "General solution is P = 101300 (1 - 6.5h/293)^b; find b using h = 2",
          symbols: [],
          accepted: ["32500"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Upper bound of $h$ (in km, exact fraction or 3 s.f.) =",
          type: "text",
          placeholder: "Enter upper bound for h",
          hint: "Model breaks down when temperature T = 293 - 6.5h reaches 0 K",
          symbols: [],
          accepted: ["586/13", "45.1", "45.08"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\ln P = \\frac{k}{6.5}\\ln|293 - 6.5h| + C \\Rightarrow P = 101\\,300\\left(\\frac{293 - 6.5h}{293}\\right)^b$. Using $P(2) = 80\\,000$ gives $b = \\frac{\\ln(800/1013)}{\\ln(280/293)} \\approx 5.2038$. At $h = 8.848$, $P \\approx 32\\,500\\text{ Pa}$.<br><strong>(b)</strong> Since $T = 293 - 6.5h > 0$, the model is only valid for $h < \\frac{293}{6.5} = \\frac{586}{13} \\approx 45.1\\text{ km}$.`
    },
    {
      id: "VJC-2024-P1-Q12a",
      skillId: "5.5.4",
      source: "VJC Prelim 2024 P1 Q12(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The number of players $x$ (in hundred thousands) of a mobile game $t\\text{ months}$ after launch satisfies $\\frac{dx}{dt} = \\frac{3}{5}x - kt^2$, with $x(0) = 0.55$. Using $x = ue^{\\frac{3}{5}t}$, the particular solution is $$x = \\frac{5k}{3}t^2 + \\frac{50k}{9}t + \\frac{250k}{27} + \\left(\\frac{11}{20} - \\frac{250k}{27}\\right)e^{\\frac{3}{5}t}.$$ Given that $k = \\frac{1}{10}$ and advertisements are placed whenever there are more than $76\\,000$ players ($x > 0.76$), find the total duration (to the nearest integer month) for which advertisements are placed.`,
      parts: [
        {
          id: "p1",
          label: "Total duration (nearest month) =",
          type: "text",
          placeholder: "Enter integer",
          hint: "Solve x(t) = 0.76 graphically to find the two roots t₁ and t₂",
          symbols: [],
          accepted: ["4"],
          traps: [
            {
              match: ["5"],
              msg: "Interval Difference Trap: $x(t) = 0.76$ has two roots: $t_1 \\approx 0.903$ and $t_2 \\approx 4.666$. The duration is $t_2 - t_1 \\approx 3.76 \\approx 4\\text{ months}$, not $t_2 \\approx 5$!"
            }
          ]
        }
      ],
      solutionHtml: `Setting $k = 0.1$ and solving $\\frac{1}{6}t^2 + \\frac{5}{9}t + \\frac{25}{27} + \\left(\\frac{11}{20} - \\frac{25}{27}\\right)e^{0.6t} = 0.76$ gives two roots $t_1 \\approx 0.903$ and $t_2 \\approx 4.666$. Thus $x > 0.76$ for $t_2 - t_1 \\approx 3.76 \\approx 4\\text{ months}$.`
    }
  ]
};
