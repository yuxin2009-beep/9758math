window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["5.5"] = {
  topicId: "5.5",
  topicTitle: "Topic 5.5 Differential Equations",
  masteryConfig: {
    streakTarget: 4,              // 4 consecutive correct answers per skill for Mastery
    resetStreakOnWrong: true,     // Resets active streak on error; draws from deep non-repeating pool
    tierProgression: [1, 2, 2, 3] // Difficulty ramp across the 4-question mastery streak
  },
  skills: [
    {
      id: "5.5.1",
      title: "Direct Integration & Separable First-Order Differential Equations",
      desc: "Solving $\\frac{d^2y}{dx^2} = f(x)$ and separable equations $\\frac{dy}{dx} = f(x)g(y)$ via partial fractions, trigonometric identities, and initial/boundary conditions.",
      prereq: null,
      masteryStreak: 4,
      interactiveLink: "interactives/5_5_lesson1.html",
      interactiveLabel: "Open Lesson 1: Separable DE & Slope Field Visualizer"
    },
    {
      id: "5.5.2",
      title: "Differential Equations by Substitution",
      desc: "Reducing non-separable first- or second-order differential equations into separable forms using a given substitution $u = g(x, y)$ or $v = \\frac{dy}{dx}$.",
      prereq: "5.5.1",
      masteryStreak: 4,
      interactiveLink: "interactives/5_5_lesson2.html",
      interactiveLabel: "Open Lesson 2: Substitution Reduction Lab"
    },
    {
      id: "5.5.3",
      title: "Formulating Differential Equations from Context",
      desc: "Translating rates of change, Newton's Law of Cooling, tank inflow/outflow, chemical stoichiometry, and geometric/kinematic constraints into $\\frac{dx}{dt} = f(x)$.",
      prereq: "5.5.1",
      masteryStreak: 4,
      interactiveLink: "interactives/5_5_lesson3.html",
      interactiveLabel: "Open Lesson 3: Rate Balance & Stoichiometry Builder"
    },
    {
      id: "5.5.4",
      title: "Solving & Interpreting Real-World Differential Equation Models",
      desc: "Determining particular solutions, equilibrium/long-run steady states ($t \\to \\infty$), half-lives, and validity/limitations of physical and biological models.",
      prereq: "5.5.3",
      masteryStreak: 4,
      interactiveLink: "interactives/5_5_lesson4.html",
      interactiveLabel: "Open Lesson 4: Equilibrium & Asymptotic Behaviour Explorer"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 5.5.1: DIRECT INTEGRATION & SEPARABLE FIRST-ORDER DEs (14 Qns)
    // =========================================================================
    {
      id: "HCI-2023-P1-Q1-MOD",
      skillId: "5.5.1",
      source: "HCI Prelim 2023 P1 Q1 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The variables $x$ and $y$ are related by the differential equation $$\\frac{d^2y}{dx^2} = 9e^{-3x}.$$ Find the general solution for $y$ in terms of $x$ (using arbitrary constants $C$ and $D$), and state the equation of the oblique asymptote for the particular solution curve where $C = 2$ and $D = -1$.`,
      parts: [
        {
          id: "p1",
          label: "(a) General solution $y =$",
          type: "text",
          placeholder: "Enter general solution",
          hint: "Integrate twice with respect to x",
          symbols: ["e^(-3x)", "C", "D"],
          accepted: ["e^(-3x)+Cx+D", "Cx+D+e^(-3x)"],
          traps: [
            {
              match: ["-e^(-3x)+Cx+D"],
              msg: "Double Negative Trap: Integrating $9e^{-3x}$ once gives $-3e^{-3x} + C$, and integrating a second time gives $+e^{-3x} + Cx + D$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Oblique asymptote when $C = 2, D = -1$:",
          type: "text",
          placeholder: "Enter equation of line",
          hint: "Consider the behaviour as x → ∞",
          symbols: [],
          accepted: ["y=2x-1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = \\int 9e^{-3x}\\,dx = -3e^{-3x} + C$. Integrating again gives $y = e^{-3x} + Cx + D$.<br><strong>(b)</strong> When $C = 2, D = -1$, $y = e^{-3x} + 2x - 1$. As $x \\to \\infty$, $e^{-3x} \\to 0$, so the oblique asymptote is $y = 2x - 1$.`
    },
    {
      id: "MI-2023-P1-Q2-MOD",
      skillId: "5.5.1",
      source: "MI Prelim 2023 P1 Q2 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Solve the differential equation $$x^4 \\frac{d^2y}{dx^2} = 2x + 6$$ given that the point $(1, 5)$ is a stationary point of the solution curve.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter particular solution",
          hint: "Divide by x⁴ first, and use dy/dx = 0 at x = 1",
          symbols: ["x^2", "/"],
          accepted: ["1/x+1/x^2+3x", "x^(-1)+x^(-2)+3x"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{d^2y}{dx^2} = 2x^{-3} + 6x^{-4} \\Rightarrow \\frac{dy}{dx} = -x^{-2} - 2x^{-3} + C$. Since $\\frac{dy}{dx} = 0$ at $x = 1$, $C = 3$. Integrating again: $y = x^{-1} + x^{-2} + 3x + D$. Substituting $(1, 5)$ gives $D = 0$, so $y = \\frac{1}{x} + \\frac{1}{x^2} + 3x$.`
    },
    {
      id: "MI-2024-Promo-Q5i-MOD",
      skillId: "5.5.1",
      source: "MI Promo 2024 PU2 Q5 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $$\\frac{dy}{dx} = y(4x + \\tan^2 x)$$ where $y \\neq 0$, find the particular solution for $y$ in terms of $x$ given that $y = -3$ when $x = 0$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter particular solution",
          hint: "Rewrite tan²x = sec²x - 1 and resolve |y| using y(0) = -3",
          symbols: ["e^(", "tan", "^2", "-"],
          accepted: ["-3e^(2x^2+tan(x)-x)", "-3e^(2x^2+tanx-x)"],
          traps: [
            {
              match: ["3e^(2x^2+tan(x)-x)", "3e^(2x^2+tanx-x)"],
              msg: "Modulus Sign Trap: $\\ln|y| = 2x^2 + \\tan x - x + C \\Rightarrow y = Ae^{2x^2 + \\tan x - x}$. Since $y = -3$ at $x = 0$, $A = -3$."
            }
          ]
        }
      ],
      solutionHtml: `$\\int \\frac{1}{y}\\,dy = \\int (4x + \\sec^2 x - 1)\\,dx \\Rightarrow \\ln|y| = 2x^2 + \\tan x - x + C \\Rightarrow y = Ae^{2x^2 + \\tan x - x}$. Using $(0, -3)$ gives $A = -3$, so $y = -3e^{2x^2 + \\tan x - x}$.`
    },
    {
      id: "EJC-2021-P1-Q5b",
      skillId: "5.5.1",
      source: "EJC Prelim 2021 P1 Q5(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the general solution of the differential equation $$\\frac{d^2y}{dx^2} = \\frac{1}{x}, \\quad x > 0$$ in terms of $x$ and arbitrary constants $C$ and $D$.`,
      parts: [
        {
          id: "p1",
          label: "General solution $y =$",
          type: "text",
          placeholder: "Enter general solution",
          hint: "Integrate ln x by parts for the second step",
          symbols: ["ln", "C", "D"],
          accepted: ["xln(x)+Cx+D", "xlnx+Cx+D", "xln(x)-x+Cx+D", "xlnx-x+Cx+D"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = \\ln x + c$. Integrating again by parts gives $y = x\\ln x - x + cx + D = x\\ln x + Cx + D$ (where $C = c - 1$).`
    },
    {
      id: "VJC-2021-P1-Q10iic",
      skillId: "5.5.1",
      source: "VJC Prelim 2021 P1 Q10(ii)(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The mass $y$ grams of a substance present at time $t$ minutes satisfies $$\\frac{d^2y}{dt^2} = \\frac{1}{t + 1}.$$ Given that $y = 0$ and $\\frac{dy}{dt} = 0$ when $t = 0$, find $y$ in terms of $t$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter particular solution",
          hint: "Integrate ln(t + 1) by parts and apply y(0) = 0",
          symbols: ["ln(", "t+1", "-"],
          accepted: ["(t+1)ln(t+1)-t", "(t+1)ln(1+t)-t"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dt} = \\ln(t + 1) + C$; at $t = 0$, $\\frac{dy}{dt} = 0 \\Rightarrow C = 0$. Integrating again: $y = (t + 1)\\ln(t + 1) - (t + 1) + D$. Using $y(0) = 0$ gives $D = 1$, so $y = (t + 1)\\ln(t + 1) - t$.`
    },
    {
      id: "EJC-2024-P1-Q5b-MOD",
      skillId: "5.5.1",
      source: "EJC Prelim 2024 P1 Q5(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $u$ satisfies $$\\frac{d^2u}{dx^2} = e^{3x}$$ and has a stationary value of $\\frac{e^3}{9}$ when $x = 1$. Find $u$ in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "$u =$",
          type: "text",
          placeholder: "Enter expression",
          hint: "Set du/dx = 0 at x = 1, and u = e³/9 at x = 1",
          symbols: ["e^(3x)", "e^3"],
          accepted: ["e^(3x)/9-(e^3/3)x+e^3/3", "(1/9)e^(3x)-(1/3)e^3*x+(1/3)e^3"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{du}{dx} = \\frac{1}{3}e^{3x} + C$. At $x = 1$, $\\frac{du}{dx} = 0 \\Rightarrow C = -\\frac{1}{3}e^3$. Integrating again gives $u = \\frac{1}{9}e^{3x} - \\frac{1}{3}e^3 x + D$. Substituting $x = 1, u = \\frac{e^3}{9}$ gives $D = \\frac{1}{3}e^3$.`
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
          placeholder: "Enter particular solution",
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
          placeholder: "Enter particular solution",
          hint: "Use ∫ e^(2x)(5 cos x + 2) dx = e^(2x)(2 cos x + sin x + 1) + C",
          symbols: ["e^(", "cos", "sin", "-"],
          accepted: ["-e^(e^(2x)(2cos(x)+sin(x)+1)-3)", "-e^(e^(2x)(2cosx+sinx+1)-3)"],
          traps: []
        }
      ],
      solutionHtml: `Separating variables: $\\int \\frac{1}{y}\\,dy = \\int e^{2x}(5\\cos x + 2)\\,dx = e^{2x}(2\\cos x + \\sin x + 1) + C$. Since $y = -1$ at $x = 0$, $\\ln|-1| = 1(2 + 0 + 1) + C \\Rightarrow C = -3$. Because $y < 0$, $y = -e^{e^{2x}(2\\cos x + \\sin x + 1) - 3}$.`
    },
    {
      id: "JPJC-2020-P2-Q2ii",
      skillId: "5.5.1",
      source: "JPJC Prelim 2020 P2 Q2(ii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find the general solution of the differential equation $$\\frac{d^2y}{dx^2} = xe^{-x}$$ in the form $y = f(x)$ (using arbitrary constants $C$ and $D$).`,
      parts: [
        {
          id: "p1",
          label: "General solution $y =$",
          type: "text",
          placeholder: "Enter general solution",
          hint: "Integrate by parts twice with respect to x",
          symbols: ["e^(-x)", "C", "D"],
          accepted: ["xe^(-x)+2e^(-x)+Cx+D", "(x+2)e^(-x)+Cx+D"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = \\int xe^{-x}\\,dx = -xe^{-x} - e^{-x} + C$. Integrating again gives $y = xe^{-x} + e^{-x} + e^{-x} + Cx + D = (x + 2)e^{-x} + Cx + D$.`
    },
    {
      id: "VJC-2024-P1-Q12b",
      skillId: "5.5.1",
      source: "VJC Prelim 2024 P1 Q12(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The number of players $x$ (in hundred thousands) of a mobile game at time $t$ months satisfies $$\\frac{d^2x}{dt^2} = -\\frac{10}{(1 + t)^3}.$$ Given that $x = 0.55$ at $t = 0$ and $x = 1.8$ at $t = 1$, find $x$ in terms of $t$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $x =$",
          type: "text",
          placeholder: "Enter particular solution",
          hint: "Integrate twice and use both boundary conditions (0, 0.55) and (1, 1.8)",
          symbols: ["1+t", "/"],
          accepted: ["-5/(1+t)-(5/4)t+111/20", "-5/(1+t)-1.25t+5.55"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = 5(1 + t)^{-2} + C \\Rightarrow x = -\\frac{5}{1 + t} + Ct + D$. Using $x(0) = 0.55 \\Rightarrow -5 + D = \\frac{11}{20} \\Rightarrow D = \\frac{111}{20}$. Using $x(1) = 1.8 \\Rightarrow -\\frac{5}{2} + C + \\frac{111}{20} = \\frac{9}{5} \\Rightarrow C = -\\frac{5}{4}$.`
    },
    {
      id: "MI-2021-P2-Q2",
      skillId: "5.5.1",
      source: "MI Prelim 2021 P2 Q2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that $y$ and $x$ are related by $$\\frac{dy}{dx} = \\frac{y^2 - 2y + 5}{y - 2}.$$ Given that $y = 1$ when $x = 0$, express $x$ in terms of $y$.`,
      parts: [
        {
          id: "p1",
          label: "$x =$",
          type: "text",
          placeholder: "Enter expression",
          hint: "Split (y - 2)/(y² - 2y + 5) into (1/2)(2y - 2)/(y² - 2y + 5) - 1/[(y - 1)² + 4]",
          symbols: ["ln(", "tan^(-1)(", "y^2"],
          accepted: ["(1/2)ln(y^2-2y+5)-(1/2)tan^(-1)((y-1)/2)-(1/2)ln4", "0.5ln((y^2-2y+5)/4)-0.5tan^(-1)((y-1)/2)", "(1/2)ln((y^2-2y+5)/4)-(1/2)arctan((y-1)/2)"],
          traps: []
        }
      ],
      solutionHtml: `$x = \\int \\frac{y - 2}{(y - 1)^2 + 4}\\,dy = \\frac{1}{2}\\ln(y^2 - 2y + 5) - \\frac{1}{2}\\tan^{-1}\\left(\\frac{y - 1}{2}\\right) + C$. At $x = 0, y = 1 \\Rightarrow C = -\\frac{1}{2}\\ln 4$.`
    },
    {
      id: "MI-2022-Promo-Q3b",
      skillId: "5.5.1",
      source: "MI Promo 2022 PU2 P2 Q3(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Given that the variables $w$ and $t$ are related by $$\\frac{dw}{dt} = 16w^2 - 25$$ and $w = \\frac{15}{4}$ when $t = 0$, find $w$ in terms of $t$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $w =$",
          type: "text",
          placeholder: "Enter particular solution",
          hint: "Factorise 16w² - 25 = (4w - 5)(4w + 5) and use partial fractions",
          symbols: ["e^(40t)", "(", ")"],
          accepted: ["(5/4)(2+e^(40t))/(2-e^(40t))", "5(2+e^(40t))/(4(2-e^(40t)))", "(10+5e^(40t))/(8-4e^(40t))"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{1}{40}\\ln\\left|\\frac{4w - 5}{4w + 5}\\right| = t + C \\Rightarrow \\frac{4w - 5}{4w + 5} = Ae^{40t}$. At $t = 0, w = \\frac{15}{4} \\Rightarrow A = \\frac{10}{20} = \\frac{1}{2}$. Solving for $w$ gives $w = \\frac{5(2 + e^{40t})}{4(2 - e^{40t})}$.`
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
          placeholder: "Enter expression",
          hint: "Integrate (1/2) tan⁻¹(t/25) by parts",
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
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dt} = \\frac{1}{2}\\tan^{-1}\\left(\\frac{t}{25}\\right)$. Integrating by parts and using $y(0) = 0$ gives $y = \\frac{1}{2}t\\tan^{-1}\\left(\\frac{t}{25}\\right) - \\frac{25}{4}\\ln(625 + t^2) + \\frac{25}{4}\\ln 625$.<br><strong>(b)</strong> Setting $y = 3.6$ gives $t = 20$ days.`
    },

    // =========================================================================
    // SKILL 5.5.2: DIFFERENTIAL EQUATIONS BY SUBSTITUTION (14 Qns)
    // =========================================================================
    {
      id: "TMJC-2023-P1-Q10a-MOD",
      skillId: "5.5.2",
      source: "TMJC Prelim 2023 P1 Q10(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Using the substitution $y = ux^2$, the differential equation $$\\frac{dy}{dx} - \\frac{2y}{x} = 3x^4$$ reduces to $\\frac{du}{dx} = 3x^2$. Find the general solution for $y$ in terms of $x$ (using arbitrary constant $C$).`,
      parts: [
        {
          id: "p1",
          label: "General solution $y =$",
          type: "text",
          placeholder: "Enter general solution",
          hint: "Solve du/dx = 3x² for u, then multiply by x²",
          symbols: ["x^5", "x^2", "C"],
          accepted: ["x^5+Cx^2", "Cx^2+x^5"],
          traps: [
            {
              match: ["x^5+C"],
              msg: "Back-Substitution Trap: $u = x^3 + C$, so when multiplying by $x^2$ to get $y = ux^2$, the arbitrary constant $C$ must also be multiplied by $x^2$: $y = x^5 + Cx^2$!"
            }
          ]
        }
      ],
      solutionHtml: `Differentiating $y = ux^2$ gives $\\frac{dy}{dx} = x^2\\frac{du}{dx} + 2ux$. Substituting into the DE gives $x^2\\frac{du}{dx} = 3x^4 \\Rightarrow \\frac{du}{dx} = 3x^2 \\Rightarrow u = x^3 + C$. Hence $y = x^5 + Cx^2$.`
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
          placeholder: "Enter particular solution",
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
          placeholder: "Enter particular solution",
          hint: "dy/dx + 1 = 2 dz/dx and 1 - y - x = 1 - 2z",
          symbols: ["e^(-x^2/3)"],
          accepted: ["1-x+e^(-x^2/3)", "e^(-x^2/3)+1-x", "1-x+e^(-(x^2)/3)"],
          traps: []
        }
      ],
      solutionHtml: `With $y = 2z - x$, $\\frac{dy}{dx} + 1 = 2\\frac{dz}{dx}$, so $\\frac{6}{x}\\frac{dz}{dx} = 2(1 - 2z) \\Rightarrow \\frac{3}{1 - 2z}\\frac{dz}{dx} = x$. Integrating gives $y = 1 - x - Be^{-\\frac{x^2}{3}}$. Passing through $(0, 2)$ gives $B = -1$, so $y = 1 - x + e^{-\\frac{x^2}{3}}$.`
    },
    {
      id: "JPJC-2020-P2-Q2i",
      skillId: "5.5.2",
      source: "JPJC Prelim 2020 P2 Q2(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Using the substitution $w = xy$, the differential equation $$x\\frac{dy}{dx} + y - xy = 1$$ reduces to $\\frac{dw}{dx} = 1 + w$. Given that $y = 1$ when $x = 0$, find $y$ in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter particular solution",
          hint: "At x = 0, w = xy = 0",
          symbols: ["e^x", "/"],
          accepted: ["(e^x-1)/x", "(e^x-1)/x"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dw}{dx} = 1 + w \\Rightarrow 1 + w = Ae^x$. Since $w = 0$ at $x = 0$, $A = 1$, giving $xy = e^x - 1 \\Rightarrow y = \\frac{e^x - 1}{x}$.`
    },
    {
      id: "MI-2021-P1-Q3",
      skillId: "5.5.2",
      source: "MI Prelim 2021 P1 Q3",
      tier: 1,
      ao: "AO1",
      promptHtml: `Using the substitution $y = ux^3$, the differential equation $$x^2\\frac{dy}{dx} - 3xy + 4 = 0$$ transforms to $\\frac{du}{dx} = -\\frac{4}{x^5}$. Given that $y = 3$ when $x = 1$, find $y$ in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter particular solution",
          hint: "At x = 1, y = 3 implies u = 3",
          symbols: ["x^3", "/"],
          accepted: ["1/x+2x^3", "x^(-1)+2x^3", "2x^3+1/x"],
          traps: []
        }
      ],
      solutionHtml: `$u = \\int -4x^{-5}\\,dx = x^{-4} + C$. At $x = 1, u = 3 \\Rightarrow C = 2$. Multiplying by $x^3$ gives $y = x^{-1} + 2x^3$.`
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
          placeholder: "Enter general solution",
          hint: "du/dx = 2xy dy/dx + y², reducing DE to du/dx = sec x / u",
          symbols: ["ln(", "sec", "tan", "C"],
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
          placeholder: "Enter general solution",
          hint: "Integrate -w⁻² dw = x / √(x² + 1) dx",
          symbols: ["√(", "x^2", "C"],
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
          placeholder: "Enter particular solution",
          hint: "General solution is y = 10x² / (Q e^(-10x) + 1); find Q",
          symbols: ["x^2", "e^(-10x)"],
          accepted: ["10x^2/(1-e^(-10x))", "(10x^2)/(1-e^(-10x))"],
          traps: []
        }
      ],
      solutionHtml: `Partial fractions give $u = \\frac{10}{Qe^{-10x} + 1} \\Rightarrow y = \\frac{10x^2}{Qe^{-10x} + 1}$. Substituting $x = \\frac{1}{10}, y = \\frac{1}{10(1 - e^{-1})}$ gives $Q = -1$, so $y = \\frac{10x^2}{1 - e^{-10x}}$.`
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
          placeholder: "Enter general solution",
          hint: "Integrate 2x e^(-x²) dx = -e^(-x²) + c",
          symbols: ["e^(-4x)", "e^(-x^2)"],
          accepted: ["e^(-4x)(c-e^(-x^2))", "(c-e^(-x^2))e^(-4x)", "ce^(-4x)-e^(-4x-x^2)"],
          traps: []
        }
      ],
      solutionHtml: `Integrating $\\frac{dz}{dx} = 2xe^{-x^2}$ gives $z = -e^{-x^2} + c$. Since $z = y^2 e^{4x}$, dividing by $e^{4x}$ gives $y^2 = e^{-4x}(c - e^{-x^2})$.`
    },
    {
      id: "EJC-2024-P1-Q5a",
      skillId: "5.5.2",
      source: "EJC Prelim 2024 P1 Q5(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Using the substitution $wy = x^2$, the differential equation $$2xy - x^2\\frac{dy}{dx} = 2x^4 + y^2$$ transforms to $\\frac{dw}{dx} = 1 + 2w^2$. Find the general solution in the form $y = f(x)$ (using arbitrary constant $c$).`,
      parts: [
        {
          id: "p1",
          label: "General solution $y =$",
          type: "text",
          placeholder: "Enter general solution",
          hint: "∫ 1/(1 + 2w²) dw = (1/√2) tan⁻¹(√2 w) = x + c",
          symbols: ["√2", "x^2", "tan("],
          accepted: ["(√2x^2)/tan(√2(x+c))", "(sqrt(2)x^2)/tan(sqrt(2)(x+c))", "√2x^2/tan(√2x+c)"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{1}{\\sqrt{2}}\\tan^{-1}(\\sqrt{2}w) = x + c \\Rightarrow w = \\frac{1}{\\sqrt{2}}\\tan(\\sqrt{2}(x + c))$. Since $y = \\frac{x^2}{w}$, $y = \\frac{\\sqrt{2}x^2}{\\tan(\\sqrt{2}(x + c))}$.`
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
          placeholder: "Enter general solution",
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
      solutionHtml: `$-\\frac{1}{3}\\ln|1 - 3u^2| = \\ln x + C \\Rightarrow u^2 = \\frac{1}{3}\\left(1 - \\frac{A}{x^3}\\right)$. Since $y = ux < 0$ and $x > 0$, $y = -x\\sqrt{\\frac{1}{3}\\left(1 - \\frac{A}{x^3}\\right)}$.`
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
          placeholder: "Enter particular solution",
          hint: "∫ 1/(w ln w) dw = ln|ln w|; at x = 2, w = xy = e³",
          symbols: ["e^(", "e^(x-2)"],
          accepted: ["e^(3e^(x-2))/x", "(1/x)e^(3e^(x-2))"],
          traps: []
        }
      ],
      solutionHtml: `$\\ln|\\ln w| = x + C \\Rightarrow \\ln w = Ae^x$. At $x = 2, y = \\frac{1}{2}e^3 \\Rightarrow w = e^3 \\Rightarrow A = 3e^{-2}$. Thus $y = \\frac{e^{3e^{x - 2}}}{x}$.`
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
          placeholder: "Enter expression",
          hint: "At x = π/3, z = y cos x = 2(1/2) = 1",
          symbols: ["e^(", "π"],
          accepted: ["e^(1-3x/π)", "e^(1-(3/π)x)", "e^(1-3x/pi)", "e^(1-(3/pi)x)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Vertical asymptotes closest to $y$-axis:",
          type: "text",
          placeholder: "Enter equations",
          hint: "Where does cos x = 0?",
          symbols: ["±", "π"],
          accepted: ["x=±π/2", "x=±pi/2", "x=-π/2,x=π/2", "x=π/2,x=-π/2"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dz}{dx} = -\\frac{3}{\\pi}z \\Rightarrow z = Ae^{-\\frac{3}{\\pi}x}$. At $x = \\frac{\\pi}{3}$, $z = y\\cos\\frac{\\pi}{3} = 1 \\Rightarrow A = e$, so $y\\cos x = e^{1 - \\frac{3}{\\pi}x}$.<br><strong>(b)</strong> Vertical asymptotes occur where $\\cos x = 0$, closest at $x = \\pm\\frac{\\pi}{2}$.`
    },
    {
      id: "JPJC-2021-P2-Q2",
      skillId: "5.5.2",
      source: "JPJC Prelim 2021 P2 Q2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Use the substitution $u = 3x + y$ to find the particular solution of the differential equation $$\\frac{dy}{dx} = (3x + y)^2 - 12$$ given that $y = -9$ when $x = 0$, expressing $y$ in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "Particular solution $y =$",
          type: "text",
          placeholder: "Enter particular solution",
          hint: "du/dx = 3 + dy/dx = u² - 9; use partial fractions",
          symbols: ["e^(6x)", "(", ")"],
          accepted: ["3(1+2e^(6x))/(1-2e^(6x))-3x", "(3+6e^(6x))/(1-2e^(6x))-3x", "-3x+3(1+2e^(6x))/(1-2e^(6x))"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{du}{dx} = u^2 - 9 \\Rightarrow \\frac{1}{6}\\ln\\left|\\frac{u - 3}{u + 3}\\right| = x + C \\Rightarrow \\frac{u - 3}{u + 3} = Ae^{6x}$. At $x = 0, u = -9 \\Rightarrow A = 2$, giving $u = \\frac{3(1 + 2e^{6x})}{1 - 2e^{6x}}$ and $y = \\frac{3(1 + 2e^{6x})}{1 - 2e^{6x}} - 3x$.`
    },

    // =========================================================================
    // SKILL 5.5.3: FORMULATING DIFFERENTIAL EQUATIONS FROM CONTEXT (14 Qns)
    // =========================================================================
    {
      id: "MI-2025-P1-Q12iii-MOD",
      skillId: "5.5.3",
      source: "MI Prelim 2025 P1 Q12(iii) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A tank initially contains $200\\text{ litres}$ of pure water. A brine solution of concentration $0.3\\text{ kg/L}$ is pumped in at $4\\text{ L/min}$, while the well-stirred mixture drains out at $4\\text{ L/min}$. Let $Q\\text{ kg}$ be the mass of salt in the tank at time $t\\text{ minutes}$. Write down the simplified differential equation for $\\frac{dQ}{dt}$ in terms of $Q$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dQ}{dt} =$",
          type: "text",
          placeholder: "Enter differential equation RHS",
          hint: "Rate in = 0.3 × 4 = 1.2 kg/min; Rate out = (Q / 200) × 4",
          symbols: [],
          accepted: ["1.2-Q/50", "6/5-Q/50", "1.2-0.02Q", "(60-Q)/50"],
          traps: [
            {
              match: ["1.2-4Q"],
              msg: "Concentration Trap: The outflow rate of salt is $(\\text{concentration}) \\times (\\text{flow rate}) = \\frac{Q}{200} \\times 4 = \\frac{Q}{50}\\text{ kg/min}$, not $4Q$!"
            }
          ]
        }
      ],
      solutionHtml: `Salt enters at $0.3 \\times 4 = 1.2\\text{ kg/min}$ and leaves at $\\frac{Q}{200} \\times 4 = \\frac{Q}{50}\\text{ kg/min}$. Hence $\\frac{dQ}{dt} = 1.2 - \\frac{Q}{50}$.`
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
          placeholder: "Enter differential equation RHS",
          hint: "Use dV/dt = 0.32 - kV and substitute V = 18.75, dV/dt = 0.12 to find k",
          symbols: [],
          accepted: ["(4/375)(30-V)", "0.32-(4/375)V", "0.32-0.0106667V", "(120-4V)/375"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dV}{dt} = 0.32 - kV$. When $V = 18.75$, $0.12 = 0.32 - 18.75k \\Rightarrow k = \\frac{0.20}{18.75} = \\frac{4}{375}$. Hence $\\frac{dV}{dt} = 0.32 - \\frac{4}{375}V = \\frac{4}{375}(30 - V)$.`
    },
    {
      id: "MI-2022-Promo-Q10i",
      skillId: "5.5.3",
      source: "MI Promo 2022 PU2 P1 Q10(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Water flows into a cuboid tank at a constant rate and flows out at a rate proportional to the depth $x\\text{ m}$ of water in the tank. When $x = 0.25\\text{ m}$, the depth remains constant. Express $\\frac{dx}{dt}$ in terms of $x$ and a positive constant $k$ (in the form $-k(ax - b)$ where $a, b$ are integers).`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dx}{dt} =$",
          type: "text",
          placeholder: "Enter differential equation RHS",
          hint: "Set dx/dt = 0 when x = 0.25",
          symbols: ["-"],
          accepted: ["-k(4x-1)", "k(1-4x)"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = c - mx$. Since $\\frac{dx}{dt} = 0$ at $x = 0.25$, $c = 0.25m$. Setting $m = 4k$ ($k > 0$) gives $\\frac{dx}{dt} = k - 4kx = -k(4x - 1)$.`
    },
    {
      id: "ACJC-2024-P1-Q10ii",
      skillId: "5.5.3",
      source: "ACJC Prelim 2024 P1 Q10(ii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A room containing $30\\text{ m}^3$ of air has smoke containing $5\\%$ carbon monoxide blown in at $0.002\\text{ m}^3/\\text{min}$, while carbon monoxide leaves at $\\frac{C}{500}\\text{ m}^3/\\text{min}$, where $C = \\frac{V}{30}$ is the concentration of carbon monoxide. Express $\\frac{dC}{dt}$ in terms of $C$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dC}{dt} =$",
          type: "text",
          placeholder: "Enter differential equation RHS",
          hint: "dV/dt = 0.05(0.002) - C/500, and dC/dt = (1/30)(dV/dt)",
          symbols: [],
          accepted: ["(1/15000)(0.05-C)", "(0.05-C)/15000", "1/300000-C/15000"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dV}{dt} = 0.0001 - \\frac{C}{500} = \\frac{1}{500}(0.05 - C)$. Since $C = \\frac{V}{30}$, $\\frac{dC}{dt} = \\frac{1}{30}\\frac{dV}{dt} = \\frac{1}{15000}(0.05 - C)$.`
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
          placeholder: "Enter differential equation RHS",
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
      solutionHtml: `Let $A = \\pi r^2$. Given $\\frac{dA}{dt} = k\\pi(100 - r^2)$ and $\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt}$, equating gives $\\frac{dr}{dt} = \\frac{k(100 - r^2)}{2r}$.`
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
          placeholder: "Enter differential equation RHS",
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
      solutionHtml: `From $4 - y = 2(1 - x)$, we get $y = 2(x + 1)$. Since $\\frac{dx}{dt} = -kxy^2 = -4kx(x + 1)^2$, setting $b = 4k > 0$ gives $\\frac{dx}{dt} = -bx(x + 1)^2$.`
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
          placeholder: "Enter differential equation RHS",
          hint: "dx/dt = kx(P - x); substitute t = 0 values to find k",
          symbols: [],
          accepted: ["(1/4)x(P-x)", "0.25x(P-x)", "x(P-x)/4"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = kx(P - x)$. At $t = 0$, $P - 4 = 4k(P - 4) \\Rightarrow k = \\frac{1}{4}$. Thus $\\frac{dx}{dt} = \\frac{1}{4}x(P - x)$.`
    },
    {
      id: "DHS-2024-P2-Q5a",
      skillId: "5.5.3",
      source: "DHS Prelim 2024 P2 Q5(a)",
      tier: 2,
      ao: "AO2",
      promptHtml: `One part of chemical $X$ combines with two parts of chemical $Y$ to give three parts of chemical $Z$. Initially there are $10\\text{ g}$ of $X$, $15\\text{ g}$ of $Y$, and $0\\text{ g}$ of $Z$. At time $t\\text{ min}$, $z\\text{ g}$ of $Z$ is formed, and $\\frac{dz}{dt} = k(30 - z)(45 - 2z)$, where $k > 0$. State the theoretical maximum mass of $Z$ formed after a long time.`,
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
      solutionHtml: `Since $Y$ is the limiting reagent ($15\\text{ g}$ of $Y$ reacts completely when $45 - 2z = 0$), the maximum mass of $Z$ formed is $22.5\\text{ g}$.`
    },
    {
      id: "HCI-2024-P1-Q10ab",
      skillId: "5.5.3",
      source: "HCI Prelim 2024 P1 Q10(a)(b)",
      tier: 2,
      ao: "AO2",
      promptHtml: `Every $2\\text{ g}$ of compound $Y$ and $3\\text{ g}$ of compound $Z$ react to form $1\\text{ g}$ of compound $X$. Initially $24\\text{ g}$ of $Y$, $24\\text{ g}$ of $Z$, and $0\\text{ g}$ of $X$ are present. At time $t\\text{ min}$, $x\\text{ g}$ of $X$ is present, and $\\frac{dx}{dt}$ is directly proportional to the product of the remaining masses $y$ and $z$ (with positive constant $k$). Express $\\frac{dx}{dt}$ in terms of $x$ and $k$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dx}{dt} =$",
          type: "text",
          placeholder: "Enter differential equation RHS",
          hint: "y = 24 - 2x and z = 24 - 3x; factorise out 6",
          symbols: [],
          accepted: ["k(x-12)(x-8)", "k(12-x)(8-x)", "6k(12-x)(8-x)", "k(24-2x)(24-3x)"],
          traps: []
        }
      ],
      solutionHtml: `Remaining masses are $y = 24 - 2x = 2(12 - x)$ and $z = 24 - 3x = 3(8 - x)$. Thus $\\frac{dx}{dt} = c(24 - 2x)(24 - 3x) = k(x - 12)(x - 8)$.`
    },
    {
      id: "YIJC-2021-P1-Q11i",
      skillId: "5.5.3",
      source: "YIJC Prelim 2021 P1 Q11(i)",
      tier: 2,
      ao: "AO2",
      promptHtml: `The length $x\\text{ m}$ of seaweed at time $t\\text{ days}$ satisfies $\\frac{dx}{dt} = ax - bx^2$, where $a, b > 0$. Given that $\\frac{dx}{dt} = 0.49\\text{ m/day}$ when $x = 1$, and $\\frac{dx}{dt} = 0.96\\text{ m/day}$ when $x = 2$, express $\\frac{dx}{dt}$ in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dx}{dt} =$",
          type: "text",
          placeholder: "Enter differential equation RHS",
          hint: "Solve simultaneous equations a - b = 0.49 and 2a - 4b = 0.96",
          symbols: [],
          accepted: ["(1/100)x(50-x)", "0.01x(50-x)", "0.5x-0.01x^2", "(1/2)x-(1/100)x^2"],
          traps: []
        }
      ],
      solutionHtml: `Solving $a - b = 0.49$ and $2a - 4b = 0.96$ yields $a = 0.50$ and $b = 0.01$. Hence $\\frac{dx}{dt} = 0.5x - 0.01x^2 = \\frac{1}{100}x(50 - x)$.`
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
          placeholder: "Enter differential equation RHS",
          hint: "Differentiate x² + y² = 64 implicitly with respect to t",
          symbols: ["x^2"],
          accepted: ["k(64-x^2)/x", "(k(64-x^2))/x"],
          traps: []
        }
      ],
      solutionHtml: `From $x^2 + y^2 = 64$, differentiating with respect to $t$ gives $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0 \\Rightarrow x\\frac{dx}{dt} = ky^2 = k(64 - x^2) \\Rightarrow \\frac{dx}{dt} = \\frac{k(64 - x^2)}{x}$.`
    },
    {
      id: "NYJC-2020-P1-Q6i",
      skillId: "5.5.3",
      source: "NYJC Prelim 2020 P1 Q6(i)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The tangent at the point $(x, y)$ on the curve $y = f(x)$ passes through the point $(a, x)$, where $a > 0$ and $x < a$. Express $\\frac{dy}{dx}$ in terms of $a$, $x$, and $y$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression",
          hint: "Gradient of tangent equals (x - y)/(a - x)",
          symbols: [],
          accepted: ["(x-y)/(a-x)", "(y-x)/(x-a)"],
          traps: []
        }
      ],
      solutionHtml: `The gradient of the line joining $(x, y)$ and $(a, x)$ equals the derivative $\\frac{dy}{dx} = \\frac{x - y}{a - x}$.`
    },

    // =========================================================================
    // SKILL 5.5.4: SOLVING & INTERPRETING REAL-WORLD DE MODELS (14 Qns)
    // =========================================================================
    {
      id: "ACJC-2025-P1-Q7a-MOD",
      skillId: "5.5.4",
      source: "ACJC Prelim 2025 P1 Q7(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A freshly brewed cup of tea, initially at $90^{\\circ}\\text{C}$, cools in a room at $30^{\\circ}\\text{C}$ according to $\\frac{d\\theta}{dt} = -k(\\theta - 30)$. After $15\\text{ minutes}$, the temperature is $60^{\\circ}\\text{C}$. Express $\\theta$ in terms of $t$ in the form $\\theta = 30 + 60e^{-kt}$, giving the exact value of $k$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $k =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Substitute t = 15, θ = 60 into θ = 30 + 60e^(-kt)",
          symbols: ["ln"],
          accepted: ["(1/15)ln2", "ln(2)/15", "ln2/15"],
          traps: []
        }
      ],
      solutionHtml: `At $t = 15, \\theta = 60$: $30 = 60e^{-15k} \\Rightarrow e^{-15k} = \\frac{1}{2} \\Rightarrow k = \\frac{1}{15}\\ln 2$.`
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
      solutionHtml: `At $t = 12$, $e^{-12k} = 0.5 \\Rightarrow k = \\frac{\\ln 2}{12}$. Setting $1 - e^{-kt} = 0.8 \\Rightarrow t = \\frac{12\\ln 5}{\\ln 2} \\approx 27.86 \\approx 28\\text{ hours}$.`
    },
    {
      id: "NJC-2021-P1-Q10ii",
      skillId: "5.5.4",
      source: "NJC Prelim 2021 P1 Q10(ii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The amount $x$ of an antibiotic in a patient's body decays according to $\\frac{dx}{dt} = -kx$, with initial dose $x_0$. After $6\\text{ hours}$, $x = \\frac{x_0}{1000}$. Find the time taken (to 3 s.f.) for the amount of antibiotic to reach $25\\%$ of the initial dose.`,
      parts: [
        {
          id: "p1",
          label: "Time taken (in hours, 3 s.f.) =",
          type: "text",
          placeholder: "Enter value",
          hint: "x = x₀ (10)^(-t/2); solve 10^(-t/2) = 0.25",
          symbols: [],
          accepted: ["1.20", "1.2"],
          traps: []
        }
      ],
      solutionHtml: `$x = x_0 e^{-kt}$. At $t = 6$, $e^{-6k} = 10^{-3} \\Rightarrow k = \\frac{1}{2}\\ln 10$. Solving $e^{-kt} = 0.25 \\Rightarrow t = \\frac{\\ln 4}{0.5\\ln 10} \\approx 1.20\\text{ hours}$.`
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
          placeholder: "Enter expression",
          hint: "Integrate (1/2) y^(-1/2) dy = -(k/4)(1 + cos t) dt with y(0) = h",
          symbols: ["√h", "sin"],
          accepted: ["√h-(kt+ksin(t))/4", "sqrt(h)-(kt+k*sin(t))/4", "√h-kt/4-ksin(t)/4", "sqrt(h)-kt/4-k*sin(t)/4"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Ratio of emptying times (3 s.f.) =",
          type: "text",
          placeholder: "Enter value",
          hint: "Original time T₁ = 2√10 / 0.1 = 63.246 s; solve kt + k sin t = 4√10",
          symbols: [],
          accepted: ["1.99"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\sqrt{y} = -\\frac{k}{4}(t + \\sin t) + C$. Since $y(0) = h$, $C = \\sqrt{h}$, so $\\sqrt{y} = \\sqrt{h} - \\frac{kt + k\\sin t}{4}$.<br><strong>(b)</strong> Setting $y = 0$ with $h = 10, k = 0.1$ gives $t \\approx 125.95\\text{ s}$. Dividing by $T_1 \\approx 63.246\\text{ s}$ gives $1.99$.`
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
          placeholder: "Enter expression",
          hint: "Use partial fractions 1/[Q(500 - Q)] = 1/(500Q) + 1/[500(500 - Q)]",
          symbols: ["e^(500kt)"],
          accepted: ["1000e^(500kt)/(2e^(500kt)-1)", "(1000e^(500kt))/(2e^(500kt)-1)", "500/(1-0.5e^(-500kt))"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Limiting population as $t \\to \\infty$:",
          type: "text",
          placeholder: "Enter integer",
          hint: "Evaluate limit as t → ∞",
          symbols: [],
          accepted: ["500"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{Q}{500 - Q} = Ae^{500kt}$. At $t = 0, Q = 1000 \\Rightarrow A = -2$, giving $Q = \\frac{1000e^{500kt}}{2e^{500kt} - 1}$.<br><strong>(b)</strong> As $t \\to \\infty$, $Q \\to \\frac{1000}{2} = 500$.`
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
          label: "(b) Time $t$ to cool to $60^{\\circ}\\text{C}$ (in minutes, 3 s.f.) =",
          type: "text",
          placeholder: "Enter value",
          hint: "Use T_p(15) = 100 to find k, then solve T_p(t) = 60",
          symbols: [],
          accepted: ["28.7"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Translating $5\\text{ units}$ in the positive $t$-direction replaces $t$ with $t - 5$, so $a = -5$.<br><strong>(b)</strong> At $t = 15$, $100 = 30 + 130e^{-10k} \\Rightarrow k = \\frac{1}{10}\\ln\\left(\\frac{13}{7}\\right)$. Solving $60 = 30 + 130e^{-k(t - 5)} \\Rightarrow t \\approx 28.7\\text{ min}$.`
    },
    {
      id: "CJC-2023-P2-Q3",
      skillId: "5.5.4",
      source: "CJC Prelim 2023 P2 Q3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The number of downloads $P$ (in thousands) of a mobile game at time $t$ months satisfies $$P = \\frac{26}{9e^{-0.5t} + 4}.$$ Find the time taken (in months, to 3 s.f.) for the number of downloads to double from its initial launch value, and state the total number of downloads in the long run.`,
      parts: [
        {
          id: "p1",
          label: "(a) Time to double (in months, 3 s.f.) =",
          type: "text",
          placeholder: "Enter value",
          hint: "At t = 0, P = 2; solve P(t) = 4",
          symbols: [],
          accepted: ["2.56"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Downloads in the long run (actual number of people) =",
          type: "text",
          placeholder: "Enter integer",
          hint: "Remember P is in thousands!",
          symbols: [],
          accepted: ["6500"],
          traps: [
            {
              match: ["6.5"],
              msg: "Units Trap: $P = 6.5$ is in thousands, so the actual number of people is $6500$!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> At $t = 0$, $P = \\frac{26}{13} = 2$. Setting $P = 4 \\Rightarrow 9e^{-0.5t} + 4 = 6.5 \\Rightarrow t = 2\\ln(3.6) \\approx 2.56\\text{ months}$.<br><strong>(b)</strong> As $t \\to \\infty$, $P \\to \\frac{26}{4} = 6.5\\text{ thousand} = 6500$.`
    },
    {
      id: "RI-2024-P1-Q11ac",
      skillId: "5.5.4",
      source: "RI Prelim 2024 P1 Q11(a)(c)",
      tier: 2,
      ao: "AO2",
      promptHtml: `During polysilicon purification, the impurity concentration $C$ atoms/$\\text{cm}^3$ after the RF coil moves $x\\text{ cm}$ satisfies $\\frac{dC}{dx} = \\frac{1}{2}(C_0 - kC)$ with $C(0) = C_0$, giving $C = \\frac{C_0}{k}[1 - (1 - k)e^{-0.5kx}]$. Given $k = 0.3$ and the coil moves at $0.8\\text{ cm/h}$, find the time taken (in hours, to 3 s.f.) for $C$ to reach $2C_0$.`,
      parts: [
        {
          id: "p1",
          label: "Time taken (in hours, 3 s.f.) =",
          type: "text",
          placeholder: "Enter value",
          hint: "Solve (1/0.3)[1 - 0.7 e^(-0.15x)] = 2 for x, then divide by 0.8 cm/h",
          symbols: [],
          accepted: ["4.66"],
          traps: []
        }
      ],
      solutionHtml: `Setting $C = 2C_0$ with $k = 0.3$ gives $1 - 0.7e^{-0.15x} = 0.6 \\Rightarrow x = \\frac{\\ln(7/4)}{0.15} \\approx 3.7308\\text{ cm}$. At $0.8\\text{ cm/h}$, $t = \\frac{3.7308}{0.8} \\approx 4.66\\text{ hours}$.`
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
          placeholder: "Enter expression",
          hint: "Factorise dx/dt = (1/3)x(9 - x) and use partial fractions",
          symbols: ["e^(-3t)"],
          accepted: ["27/(3-e^(-3t))", "(27)/(3-e^(-3t))", "9/(1-(1/3)e^(-3t))"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Mass remaining in the long run (in kg) =",
          type: "text",
          placeholder: "Enter integer",
          hint: "Evaluate limit as t → ∞",
          symbols: [],
          accepted: ["9"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{x}{9 - x} = Ae^{3t}$. At $t = 0, x = 13.5 \\Rightarrow A = -3$, giving $x = \\frac{27}{3 - e^{-3t}}$.<br><strong>(b)</strong> As $t \\to \\infty$, $e^{-3t} \\to 0$, so $x \\to \\frac{27}{3} = 9\\text{ kg}$.`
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
          placeholder: "Enter value",
          hint: "General solution is P = 101300 (1 - 6.5h/293)^b; find b using h = 2",
          symbols: [],
          accepted: ["32500"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Upper bound of $h$ (in km, exact fraction or 3 s.f.) =",
          type: "text",
          placeholder: "Enter value",
          hint: "Model breaks down when temperature T = 293 - 6.5h reaches 0 K",
          symbols: [],
          accepted: ["586/13", "45.1", "45.08"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P = 101\\,300\\left(\\frac{293 - 6.5h}{293}\\right)^b$ with $b = \\frac{\\ln(800/1013)}{\\ln(280/293)} \\approx 5.2038$. At $h = 8.848$, $P \\approx 32\\,500\\text{ Pa}$.<br><strong>(b)</strong> Valid only for $293 - 6.5h > 0 \\Rightarrow h < \\frac{586}{13} \\approx 45.1\\text{ km}$.`
    },
    {
      id: "VJC-2024-P1-Q12a",
      skillId: "5.5.4",
      source: "VJC Prelim 2024 P1 Q12(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The number of players $x$ (in hundred thousands) of a mobile game $t\\text{ months}$ after launch satisfies $$x = \\frac{5k}{3}t^2 + \\frac{50k}{9}t + \\frac{250k}{27} + \\left(\\frac{11}{20} - \\frac{250k}{27}\\right)e^{\\frac{3}{5}t}.$$ Given that $k = \\frac{1}{10}$ and advertisements are placed whenever there are more than $76\\,000$ players ($x > 0.76$), find the total duration (to the nearest integer month) for which advertisements are placed.`,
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
      solutionHtml: `Solving $x(t) = 0.76$ with $k = 0.1$ gives $t_1 \\approx 0.903$ and $t_2 \\approx 4.666$, so the duration is $t_2 - t_1 \\approx 3.76 \\approx 4\\text{ months}$.`
    },
    {
      id: "RI-2021-P1-Q10",
      skillId: "5.5.4",
      source: "RI Prelim 2021 P1 Q10",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Bob takes a loan of $\\$A$ from a bank. The debt $\\$x$ at time $t$ months satisfies $\\frac{dx}{dt} = kx - r$ ($k, r > 0$). Given that interest and repayment balance when $x = a$ (where $a > A$), solve for $x$ in terms of $t, r, a, A$ and find the exact time $T$ months required to repay the loan completely.`,
      parts: [
        {
          id: "p1",
          label: "(a) Debt $x =$",
          type: "text",
          placeholder: "Enter expression",
          hint: "Balance at x = a gives k = r/a",
          symbols: ["e^(rt/a)"],
          accepted: ["(A-a)e^(rt/a)+a", "a-(a-A)e^(rt/a)", "a+(A-a)e^(rt/a)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Time $T$ to repay completely =",
          type: "text",
          placeholder: "Enter expression",
          hint: "Set x = 0 and solve for t",
          symbols: ["ln("],
          accepted: ["(a/r)ln(a/(a-A))", "(a/r)ln(a/(a-A))"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Balance at $x = a$ gives $k = \\frac{r}{a}$. Solving $\\frac{dx}{dt} = \\frac{r}{a}(x - a)$ with $x(0) = A$ yields $x = (A - a)e^{\\frac{rt}{a}} + a$.<br><strong>(b)</strong> Setting $x = 0$ gives $(a - A)e^{\\frac{rT}{a}} = a \\Rightarrow T = \\frac{a}{r}\\ln\\left(\\frac{a}{a - A}\\right)$.`
    }
  ]
};
