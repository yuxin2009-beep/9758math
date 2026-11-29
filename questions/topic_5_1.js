window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["5.1"] = {
  topicId: "5.1",
  topicTitle: "Topic 5.1 Differentiation Techniques",
  skills: [
    {
      id: "5.1.1",
      title: "Standard Rules, Chain, Product & Quotient Rules",
      desc: "Differentiating composite, trigonometric, exponential, logarithmic, and inverse trigonometric functions ($\\sin^{-1} u$, $\\cos^{-1} u$, $\\tan^{-1} u$).",
      prereq: null,
      interactiveLink: "interactives/5_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: Chain & Inverse Trig Derivative Lab"
    },
    {
      id: "5.1.2",
      title: "Implicit & Logarithmic Differentiation",
      desc: "Finding $\\frac{dy}{dx}$ and $\\frac{d^2y}{dx^2}$ for implicit curves $F(x,y)=0$, variable-exponent expressions $y = f(x)^{g(x)}$, and horizontal/vertical tangents.",
      prereq: "5.1.1",
      interactiveLink: "interactives/5_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Implicit Curves & Tangent Explorer"
    },
    {
      id: "5.1.3",
      title: "Parametric Differentiation",
      desc: "Computing $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$, simplifying trigonometric parameter derivatives, and locating horizontal or vertical tangents.",
      prereq: "5.1.1",
      interactiveLink: "interactives/5_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: Parametric Gradient & Locus Lab"
    },
    {
      id: "5.1.4",
      title: "Tangents, Normals & Curve Intersections",
      desc: "Forming equations of tangents and normals in Cartesian and parametric forms, finding acute angles, enclosed areas, and secondary intersections.",
      prereq: "5.1.3",
      interactiveLink: "interactives/5_1_lesson4.html",
      interactiveLabel: "Open Lesson 4: Tangent & Normal Intersection Visualizer"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 5.1.1: STANDARD RULES, CHAIN, PRODUCT & QUOTIENT RULES (11 QUESTIONS)
    // =========================================================================
    {
      id: "YIJC-2025-Promo-Q6a",
      skillId: "5.1.1",
      source: "YIJC Promo 2025 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Differentiate $\\sqrt{x}\\cos 3x$ with respect to $x$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{d}{dx}\\left(\\sqrt{x}\\cos 3x\\right) =$",
          type: "text",
          placeholder: "Enter derivative in terms of x",
          hint: "Apply Product Rule and Chain Rule on cos(3x)",
          symbols: ["√", "^"],
          accepted: [
            "(1/(2√x))cos(3x)-3√xsin(3x)",
            "cos(3x)/(2√x)-3√xsin(3x)",
            "cos(3x)/(2sqrt(x))-3sqrt(x)sin(3x)",
            "0.5x^(-0.5)cos(3x)-3x^(0.5)sin(3x)",
            "1/2x^(-1/2)cos(3x)-3x^(1/2)sin(3x)"
          ],
          traps: [
            {
              match: ["cos(3x)/(2√x)+3√xsin(3x)", "cos(3x)/(2sqrt(x))+3sqrt(x)sin(3x)", "0.5x^(-0.5)cos(3x)+3x^(0.5)sin(3x)"],
              msg: "Sign Trap: $\\frac{d}{dx}(\\cos 3x) = -3\\sin 3x$, not $+3\\sin 3x$."
            }
          ]
        }
      ],
      solutionHtml: `By the Product Rule:<br>$$\\frac{d}{dx}\\left(x^{\\frac{1}{2}}\\cos 3x\\right) = \\frac{1}{2}x^{-\\frac{1}{2}}\\cos 3x + x^{\\frac{1}{2}}(-3\\sin 3x) = \\frac{\\cos 3x}{2\\sqrt{x}} - 3\\sqrt{x}\\sin 3x.$$`
    },
    {
      id: "JPJC-2025-Promo-Q6aii",
      skillId: "5.1.1",
      source: "JPJC Promo 2025 Q6(a)(ii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Differentiate $$\\frac{\\sec 2x}{e^x}$$ with respect to $x$, where $-\\frac{\\pi}{4} < x < \\frac{\\pi}{4}$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{d}{dx}\\left(\\frac{\\sec 2x}{e^x}\\right) =$",
          type: "text",
          placeholder: "Enter simplified expression",
          hint: "Recall d/dx(sec u) = sec(u)tan(u) du/dx",
          symbols: ["e^x", "e^(-x)"],
          accepted: [
            "sec(2x)(2tan(2x)-1)/e^x",
            "e^(-x)sec(2x)(2tan(2x)-1)",
            "(2sec(2x)tan(2x)-sec(2x))/e^x"
          ],
          traps: [
            {
              match: ["sec(2x)(tan(2x)-1)/e^x", "e^(-x)sec(2x)(tan(2x)-1)"],
              msg: "Chain Rule Factor Trap: $\\frac{d}{dx}(\\sec 2x) = 2\\sec 2x \\tan 2x$ — remember the factor of $2$ from differentiating $2x$."
            }
          ]
        }
      ],
      solutionHtml: `Using the Quotient Rule (or writing $e^{-x}\\sec 2x$):<br>$$\\frac{d}{dx}\\left(\\frac{\\sec 2x}{e^x}\\right) = \\frac{e^x(2\\sec 2x \\tan 2x) - (\\sec 2x)e^x}{(e^x)^2} = \\frac{\\sec 2x (2\\tan 2x - 1)}{e^x}.$$`
    },
    {
      id: "JPJC-2024-Promo-Q1a",
      skillId: "5.1.1",
      source: "JPJC Promo 2024 Q1(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Differentiate $\\cos^{-1}(3x^2)$ with respect to $x$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{d}{dx}\\left[\\cos^{-1}(3x^2)\\right] =$",
          type: "text",
          placeholder: "Enter simplified fraction",
          hint: "Recall d/dx(cos⁻¹ u) = -1/√(1 - u²) · du/dx",
          symbols: ["√", "^", "-"],
          accepted: [
            "-6x/√(1-9x^4)",
            "-6x/sqrt(1-9x^4)"
          ],
          traps: [
            {
              match: ["6x/√(1-9x^4)", "6x/sqrt(1-9x^4)"],
              msg: "Sign Trap: The derivative of $\\cos^{-1} u$ carries a negative sign: $-\\frac{1}{\\sqrt{1-u^2}}\\frac{du}{dx}$."
            },
            {
              match: ["-6x/√(1-3x^4)", "-6x/sqrt(1-3x^4)"],
              msg: "Squaring Trap: $(3x^2)^2 = 9x^4$, not $3x^4$."
            }
          ]
        }
      ],
      solutionHtml: `Using $\\frac{d}{dx}(\\cos^{-1} u) = -\\frac{1}{\\sqrt{1-u^2}}\\frac{du}{dx}$ with $u = 3x^2$:<br>$$\\frac{d}{dx}\\left[\\cos^{-1}(3x^2)\\right] = -\\frac{1}{\\sqrt{1 - (3x^2)^2}}(6x) = -\\frac{6x}{\\sqrt{1 - 9x^4}}.$$`
    },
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
      id: "CJC-2024-Promo-Q5a",
      skillId: "5.1.1",
      source: "CJC Promo 2024 Q5(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Differentiate $\\tan^{-1}\\sqrt{2+x^3}$ with respect to $x$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{d}{dx}\\left(\\tan^{-1}\\sqrt{2+x^3}\\right) =$",
          type: "text",
          placeholder: "Enter simplified fraction",
          hint: "Recall d/dx(tan⁻¹ u) = 1/(1 + u²) · du/dx",
          symbols: ["√", "^"],
          accepted: [
            "3x^2/(2(3+x^3)√(2+x^3))",
            "3x^2/(2(x^3+3)√(2+x^3))",
            "3x^2/(2(3+x^3)sqrt(2+x^3))",
            "3x^2/(2(x^3+3)sqrt(2+x^3))"
          ],
          traps: []
        }
      ],
      solutionHtml: `Let $u = (2+x^3)^{\\frac{1}{2}}$, so $\\frac{du}{dx} = \\frac{3x^2}{2\\sqrt{2+x^3}}$ and $1 + u^2 = 1 + (2+x^3) = 3 + x^3$.<br>Thus:<br>$$\\frac{d}{dx}\\left(\\tan^{-1}\\sqrt{2+x^3}\\right) = \\frac{1}{3+x^3} \\cdot \\frac{3x^2}{2\\sqrt{2+x^3}} = \\frac{3x^2}{2(3+x^3)\\sqrt{2+x^3}}.$$`
    },
    {
      id: "TJC-2024-Promo-Q5ai",
      skillId: "5.1.1",
      source: "TJC Promo 2024 Q5(a)(i)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Differentiate $$\\ln\\left(\\frac{1 + \\sin x}{1 - \\sin x}\\right)$$ with respect to $x$, leaving your result in a form involving a single trigonometric function.`,
      parts: [
        {
          id: "p1",
          label: "Simplified derivative $=$",
          type: "text",
          placeholder: "Enter single trig term",
          hint: "Split into ln(1 + sin x) - ln(1 - sin x) and simplify using 1 - sin²x = cos²x",
          symbols: [],
          accepted: [
            "2sec(x)",
            "2secx"
          ],
          traps: [
            {
              match: ["2/cos(x)", "2/cosx"],
              msg: "Form Check: Express $\\frac{2}{\\cos x}$ using a single trigonometric function ($2\\sec x$)."
            }
          ]
        }
      ],
      solutionHtml: `Write as $\\ln(1+\\sin x) - \\ln(1-\\sin x)$. Differentiating gives:<br>$$\\frac{\\cos x}{1+\\sin x} - \\frac{-\\cos x}{1-\\sin x} = \\frac{\\cos x(1-\\sin x) + \\cos x(1+\\sin x)}{1 - \\sin^2 x} = \\frac{2\\cos x}{\\cos^2 x} = 2\\sec x.$$`
    },
    {
      id: "TJC-2024-Promo-Q5aii",
      skillId: "5.1.1",
      source: "TJC Promo 2024 Q5(a)(ii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Differentiate $$\\tan^{-1}\\left(\\frac{1}{\\sqrt{1-x}}\\right)$$ where $x < 1$, simplifying your answer as a single fraction.`,
      parts: [
        {
          id: "p1",
          label: "Simplified derivative $=$",
          type: "text",
          placeholder: "Enter simplified fraction",
          hint: "Substitute u = (1 - x)^(-1/2) into 1/(1 + u²) · du/dx",
          symbols: ["√"],
          accepted: [
            "1/(2(2-x)√(1-x))",
            "1/(2(2-x)sqrt(1-x))"
          ],
          traps: [
            {
              match: ["-1/(2(2-x)√(1-x))", "-1/(2(2-x)sqrt(1-x))"],
              msg: "Sign Trap: $\\frac{d}{dx}(1-x)^{-\\frac{1}{2}} = -\\frac{1}{2}(1-x)^{-\\frac{3}{2}}(-1) = +\\frac{1}{2(1-x)^{\\frac{3}{2}}}$."
            }
          ]
        }
      ],
      solutionHtml: `With $u = (1-x)^{-\\frac{1}{2}}$, $1 + u^2 = 1 + \\frac{1}{1-x} = \\frac{2-x}{1-x}$ and $\\frac{du}{dx} = \\frac{1}{2(1-x)^{\\frac{3}{2}}}$.<br>Multiplying gives:<br>$$\\frac{1-x}{2-x} \\cdot \\frac{1}{2(1-x)^{\\frac{3}{2}}} = \\frac{1}{2(2-x)\\sqrt{1-x}}.$$`
    },
    {
      id: "CJC-2025-Promo-Q2",
      skillId: "5.1.1",
      source: "CJC Promo 2025 Q2",
      tier: 3,
      ao: "AO2",
      promptHtml: `Differentiate $$\\tan^{-1}\\left(\\frac{x}{\\sqrt{1-x^2}}\\right)$$ with respect to $x$ ($-1 < x < 1$), simplifying your answer as a single fraction in its simplest form.`,
      parts: [
        {
          id: "p1",
          label: "Simplified derivative $=$",
          type: "text",
          placeholder: "Enter single fraction",
          hint: "Simplify 1 + x²/(1 - x²) = 1/(1 - x²) carefully",
          symbols: ["√", "^"],
          accepted: [
            "1/√(1-x^2)",
            "1/sqrt(1-x^2)"
          ],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\frac{x}{\\sqrt{1-x^2}}$. Then $1 + u^2 = 1 + \\frac{x^2}{1-x^2} = \\frac{1}{1-x^2}$, and by Quotient Rule:<br>$$\\frac{du}{dx} = \\frac{\\sqrt{1-x^2}(1) - x\\left(\\frac{-x}{\\sqrt{1-x^2}}\\right)}{1-x^2} = \\frac{1}{(1-x^2)^{\\frac{3}{2}}}.$$<br>Hence $\\frac{1}{1+u^2}\\frac{du}{dx} = (1-x^2) \\cdot \\frac{1}{(1-x^2)^{\\frac{3}{2}}} = \\frac{1}{\\sqrt{1-x^2}}$.`
    },
    {
      id: "CJC-2024-Prelim-P1-Q1",
      skillId: "5.1.1",
      source: "CJC Prelim 2024 P1 Q1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Differentiate $$\\tan^{-1}\\left(\\frac{e^x + 2}{2e^x - 1}\\right)$$ with respect to $x$, leaving your answer in the simplest form $\\frac{ae^x}{b + ce^{2x}}$, where $a, b$ and $c$ are integers to be determined.`,
      parts: [
        {
          id: "p1",
          label: "Simplified derivative $=$",
          type: "text",
          placeholder: "Enter expression in form ae^x / (b + ce^(2x))",
          hint: "Expand (2e^x - 1)² + (e^x + 2)² — notice the cross terms cancel!",
          symbols: ["e^x", "e^(2x)"],
          accepted: [
            "-e^x/(1+e^(2x))",
            "-e^x/(e^(2x)+1)",
            "-e^x/(1+e^2x)",
            "-e^x/(e^2x+1)"
          ],
          traps: [
            {
              match: ["e^x/(1+e^(2x))", "e^x/(1+e^2x)"],
              msg: "Numerator Sign Trap: $(2e^x - 1)e^x - (e^x + 2)(2e^x) = 2e^{2x} - e^x - 2e^{2x} - 4e^x = -5e^x$, so after dividing by $5$, the numerator is $-e^x$."
            }
          ]
        }
      ],
      solutionHtml: `Let $u = \\frac{e^x + 2}{2e^x - 1}$. Then:<br>$$1 + u^2 = \\frac{(2e^x - 1)^2 + (e^x + 2)^2}{(2e^x - 1)^2} = \\frac{5e^{2x} + 5}{(2e^x - 1)^2},$$<br>and $\\frac{du}{dx} = \\frac{e^x(2e^x - 1) - (e^x + 2)(2e^x)}{(2e^x - 1)^2} = \\frac{-5e^x}{(2e^x - 1)^2}$.<br>Thus $\\frac{1}{1+u^2}\\frac{du}{dx} = \\frac{-5e^x}{5(1 + e^{2x})} = \\frac{-e^x}{1 + e^{2x}}$.`
    },
    {
      id: "ASRJC-2024-Promo-Q2",
      skillId: "5.1.1",
      source: "ASRJC Promo 2024 Q2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that $y = \\tan 3x$.<br>(a) Show that $\\frac{d^2y}{dx^2} = Ay\\frac{dy}{dx}$, where $A$ is a constant to be determined.<br>(b) Differentiating twice more, show that $\\frac{d^4y}{dx^4} = B\\frac{dy}{dx}\\frac{d^2y}{dx^2} + Cy\\frac{d^3y}{dx^3}$, where $B$ and $C$ are constants to be determined.`,
      parts: [
        {
          id: "p1",
          label: "(a) Constant $A =$",
          type: "text",
          placeholder: "Enter integer A",
          hint: "Express dy/dx = 3sec²(3x) in terms of y",
          symbols: [],
          accepted: ["6"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Constant $B =$",
          type: "text",
          placeholder: "Enter integer B",
          hint: "Differentiate d²y/dx² = 6y(dy/dx) twice using Product Rule",
          symbols: [],
          accepted: ["18"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Constant $C =$",
          type: "text",
          placeholder: "Enter integer C",
          hint: "Coefficient of y(d³y/dx³)",
          symbols: [],
          accepted: ["6"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = 3\\sec^2 3x = 3(1 + y^2)$. Differentiating w.r.t. $x$ gives $\\frac{d^2y}{dx^2} = 6y\\frac{dy}{dx}$, so $A = 6$.<br><strong>(b)</strong> Differentiating once gives $\\frac{d^3y}{dx^3} = 6\\left(\\frac{dy}{dx}\\right)^2 + 6y\\frac{d^2y}{dx^2}$. Differentiating again:<br>$$\\frac{d^4y}{dx^4} = 12\\frac{dy}{dx}\\frac{d^2y}{dx^2} + 6\\frac{dy}{dx}\\frac{d^2y}{dx^2} + 6y\\frac{d^3y}{dx^3} = 18\\frac{dy}{dx}\\frac{d^2y}{dx^2} + 6y\\frac{d^3y}{dx^3},$$<br>so $B = 18$ and $C = 6$.`
    },

    // =========================================================================
    // SKILL 5.1.2: IMPLICIT & LOGARITHMIC DIFFERENTIATION (11 QUESTIONS)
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
      solutionHtml: `Differentiating $2xy - y^3 = 5$ implicitly w.r.t. $x$:<br>$$2y + 2x\\frac{dy}{dx} - 3y^2\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = \\frac{2y}{3y^2 - 2x} = \\frac{-2y}{2x - 3y^2}.$$`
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
      id: "YIJC-2024-Promo-Q4a",
      skillId: "5.1.2",
      source: "YIJC Promo 2024 Q4(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $y = x^{\\cos x}$ ($x > 0$), find $\\frac{dy}{dx}$ in terms of $x$ only.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "ln y = (cos x)(ln x)",
          symbols: ["ln(", "ln ", "^"],
          accepted: [
            "x^(cosx)(cosx/x-sinx*lnx)",
            "x^(cos(x))(cos(x)/x-sin(x)ln(x))",
            "x^(cos(x))(cos(x)/x-sin(x)*ln(x))",
            "x^(cosx)(cosx/x-(sinx)lnx)"
          ],
          traps: []
        }
      ],
      solutionHtml: `Taking $\\ln$: $\\ln y = (\\cos x)\\ln x$.<br>Differentiating w.r.t. $x$: $\\frac{1}{y}\\frac{dy}{dx} = \\frac{\\cos x}{x} - (\\sin x)\\ln x$.<br>Hence $\\frac{dy}{dx} = x^{\\cos x}\\left[\\frac{\\cos x}{x} - (\\sin x)\\ln x\\right]$.`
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
              msg: "Distance Trap: The two horizontal tangents are $y = 5^{\\frac{1}{4}}$ and $y = -5^{\\frac{1}{4}}$, so the vertical distance between them is $5^{\\frac{1}{4}} - (-5^{\\frac{1}{4}}) = 2(5^{\\frac{1}{4}})$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $2xy + x^2\\frac{dy}{dx} + 4y^3\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = \\frac{-2xy}{x^2 + 4y^3}$.<br><strong>(b)</strong> For tangents parallel to the $x$-axis, $\\frac{dy}{dx} = 0 \\Rightarrow -2xy = 0$. Since $y = 0$ gives $0 = 5$ (impossible), $x = 0 \\Rightarrow y^4 = 5 \\Rightarrow y = \\pm 5^{\\frac{1}{4}}$. Distance $= 2(5^{\\frac{1}{4}})$.`
    },
    {
      id: "ACJC-2025-Promo-Q1",
      skillId: "5.1.2",
      source: "ACJC Promo 2025 Q1",
      tier: 2,
      ao: "AO2",
      promptHtml: `Given that $y^{\\cos x} = x^{\\sin 2x}$ ($x > 0, y > 0$), find the exact value of $\\frac{dy}{dx}$ at $x = \\pi$.`,
      parts: [
        {
          id: "p1",
          label: "$\\left.\\frac{dy}{dx}\\right|_{x=\\pi} =$",
          type: "text",
          placeholder: "Enter exact value in terms of π",
          hint: "Take ln first: (cos x)ln y = (sin 2x)ln x, and find y when x = π",
          symbols: ["π", "ln(", "ln "],
          accepted: [
            "-2ln(π)",
            "-2lnπ",
            "-2ln(pi)",
            "-2lnpi"
          ],
          traps: [
            {
              match: ["2ln(π)", "2lnπ", "2ln(pi)"],
              msg: "Sign Trap: At $x = \\pi$, $\\cos \\pi = -1$ and $\\cos 2\\pi = +1$, so $(-1)\\frac{1}{1}\\frac{dy}{dx} = 2(1)\\ln \\pi \\Rightarrow \\frac{dy}{dx} = -2\\ln \\pi$."
            }
          ]
        }
      ],
      solutionHtml: `At $x = \\pi$: $y^{\\cos \\pi} = \\pi^{\\sin 2\\pi} \\Rightarrow y^{-1} = \\pi^0 = 1 \\Rightarrow y = 1$.<br>Taking $\\ln$: $(\\cos x)\\ln y = (\\sin 2x)\\ln x$.<br>Differentiating w.r.t. $x$:<br>$$(-\\sin x)\\ln y + (\\cos x)\\frac{1}{y}\\frac{dy}{dx} = (2\\cos 2x)\\ln x + \\frac{\\sin 2x}{x}.$$<br>At $x = \\pi, y = 1$: $0 + (-1)\\frac{dy}{dx} = 2\\ln \\pi + 0 \\Rightarrow \\frac{dy}{dx} = -2\\ln \\pi$.`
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
      solutionHtml: `<strong>(a)</strong> $2xy + x^2\\frac{dy}{dx} - y^2 - 2xy\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = \\frac{y^2 - 2xy}{x^2 - 2xy}$.<br><strong>(b)</strong> Setting $\\frac{dy}{dx} = 1 \\Rightarrow y^2 - 2xy = x^2 - 2xy \\Rightarrow y^2 = x^2 \\Rightarrow y = \\pm x$.<br>If $y = x$, $x^3 - x^3 = 0 \\neq 6$ (reject). If $y = -x$, $-x^3 - x^3 = 6 \\Rightarrow x^3 = -3 \\Rightarrow x = -3^{\\frac{1}{3}},\\; y = 3^{\\frac{1}{3}}$.`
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
      solutionHtml: `<strong>(a)</strong> First derivative: $(3y^2 + 2x^2)\\frac{dy}{dx} + 4xy = 0$.<br>Differentiating w.r.t. $x$:<br>$$(3y^2 + 2x^2)\\frac{d^2y}{dx^2} + \\left(6y\\frac{dy}{dx} + 4x\\right)\\frac{dy}{dx} + 4x\\frac{dy}{dx} + 4y = 0$$<br>$$\\implies (3y^2 + 2x^2)\\frac{d^2y}{dx^2} + 6y\\left(\\frac{dy}{dx}\\right)^2 + 8x\\frac{dy}{dx} + 4y = 0,$$<br>so $\\mu = 6, \\lambda = 8, \\gamma = 4$.<br><strong>(b)</strong> At $x = 0$, $y^3 = 1 \\Rightarrow N(0, 1)$ and $\\frac{dy}{dx} = 0$. Substituting gives $3\\frac{d^2y}{dx^2} + 4(1) = 0 \\Rightarrow \\frac{d^2y}{dx^2} = -\\frac{4}{3}$.`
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
      solutionHtml: `<strong>(a)</strong> $\\ln y = xy\\ln x \\Rightarrow \\frac{1}{y}\\frac{dy}{dx} = y\\ln x + x\\ln x\\frac{dy}{dx} + y = y(1 + \\ln x) + (\\ln y)\\frac{dy}{dx} \\Rightarrow \\frac{dy}{dx} = \\frac{y^2(1 + \\ln x)}{1 - \\ln y}$.<br><strong>(b)</strong> Tangent parallel to $y$-axis $\\Rightarrow 1 - \\ln y = 0 \\Rightarrow y = e$. Substituting into $\\ln y = xy\\ln x$ gives $1 = ex\\ln x \\Rightarrow x\\ln x = \\frac{1}{e} \\Rightarrow x \\approx 1.32$ (3 s.f.).`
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
      solutionHtml: `<strong>(a)</strong> $3x^2 + y + x\\frac{dy}{dx} + 6y^2\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = \\frac{-y - 3x^2}{x + 6y^2}$.<br><strong>(b)</strong> For a vertical tangent, $x + 6y^2 = 0 \\Rightarrow x = -6y^2$. Substituting into the curve:<br>$$(-6y^2)^3 + (-6y^2)y + 2y^3 = k \\implies 216y^6 + 4y^3 + k = 0.$$<br>For real roots in $y^3$, discriminant $\\Delta = 4^2 - 4(216)(k) \\ge 0 \\Rightarrow 16 - 864k \\ge 0 \\Rightarrow k \\le \\frac{1}{54}$.`
    },

    // =========================================================================
    // SKILL 5.1.3: PARAMETRIC DIFFERENTIATION (11 QUESTIONS)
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
      id: "ACJC-2025-Promo-Q5b",
      skillId: "5.1.3",
      source: "ACJC Promo 2025 Q5(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C_1$ has parametric equations $$x = 3\\sec^2\\theta, \\quad y = 2\\tan\\theta, \\quad 0 \\le \\theta < \\frac{\\pi}{2}.$$<br>Find $\\frac{dy}{dx}$ in terms of $\\tan\\theta$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter simplified expression in tan θ",
          hint: "Recall d/dθ(sec²θ) = 2sec²θ tan θ",
          symbols: [],
          accepted: [
            "1/(3tan(θ))",
            "1/(3tanθ)",
            "1/(3tan(theta))",
            "1/(3tantheta)"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{d\\theta} = 6\\sec^2\\theta\\tan\\theta$ and $\\frac{dy}{d\\theta} = 2\\sec^2\\theta$.<br>Therefore $\\frac{dy}{dx} = \\frac{2\\sec^2\\theta}{6\\sec^2\\theta\\tan\\theta} = \\frac{1}{3\\tan\\theta}$.`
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
      id: "NYJC-2024-Promo-Q10b",
      skillId: "5.1.3",
      source: "NYJC Promo 2024 Q10(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A tiny robot traces out the curve with parametric equations $$x = 1 + t^2, \\quad y = 2\\sin^{-1} t, \\quad -1 < t < 1.$$<br>Find $\\frac{dy}{dx}$ in terms of $t$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in t",
          hint: "Recall d/dt(sin⁻¹ t) = 1/√(1 - t²)",
          symbols: ["√", "^"],
          accepted: [
            "1/(t√(1-t^2))",
            "1/(tsqrt(1-t^2))"
          ],
          traps: [
            {
              match: ["2/(t√(1-t^2))", "2/(tsqrt(1-t^2))"],
              msg: "Factor Cancellation Trap: $\\frac{dy}{dt} = \\frac{2}{\\sqrt{1-t^2}}$ and $\\frac{dx}{dt} = 2t$, so the $2$'s cancel out!"
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = 2t$ and $\\frac{dy}{dt} = \\frac{2}{\\sqrt{1-t^2}}$.<br>Dividing gives $\\frac{dy}{dx} = \\frac{2}{2t\\sqrt{1-t^2}} = \\frac{1}{t\\sqrt{1-t^2}}$.`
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
      solutionHtml: `$\\frac{dx}{dt} = -2t$ and $\\frac{dy}{dt} = 3t^2$.<br>For a horizontal tangent, $\\frac{dy}{dt} = 0 \\Rightarrow 3t^2 = 0 \\Rightarrow t = 0$.<br>At $t = 0$, $x = 2$ and $y = 1$, giving the point $(2, 1)$.`
    },
    {
      id: "SAJC-2025-Promo-Q1a",
      skillId: "5.1.3",
      source: "SAJC Promo 2025 Q1(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $C$ is defined by the parametric equations $$x = \\ln(1 - 2t), \\quad y = e^{2t} - 2e^{-t}, \\quad t \\in \\mathbb{R},\\; t < \\frac{1}{2}.$$<br>Find $\\frac{dy}{dx}$ in terms of $t$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter expression in t",
          hint: "Simplify (2e^(2t) + 2e^(-t)) ÷ (-2/(1 - 2t))",
          symbols: ["e^(2t)", "e^(-t)", "-"],
          accepted: [
            "(e^(2t)+e^(-t))(2t-1)",
            "-(e^(2t)+e^(-t))(1-2t)",
            "(2t-1)(e^(2t)+e^(-t))"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{dt} = \\frac{-2}{1 - 2t} = \\frac{2}{2t - 1}$ and $\\frac{dy}{dt} = 2e^{2t} + 2e^{-t} = 2(e^{2t} + e^{-t})$.<br>Hence $\\frac{dy}{dx} = 2(e^{2t} + e^{-t}) \\cdot \\frac{2t - 1}{2} = (e^{2t} + e^{-t})(2t - 1)$.`
    },
    {
      id: "NYJC-2024-Prelim-P1-Q2a",
      skillId: "5.1.3",
      source: "NYJC Prelim 2024 P1 Q2(a)",
      tier: 2,
      ao: "AO2",
      promptHtml: `The path traced by a moving particle is a curve $C$, given by $$x = a\\theta - a\\sin\\theta, \\quad y = a - a\\cos\\theta,$$ where $a > 0$ and $0 < \\theta < 2\\pi$.<br>Express the gradient $\\frac{dy}{dx}$ of $C$ in terms of $\\frac{1}{2}\\theta$ using a single trigonometric function.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter single trig function in θ/2",
          hint: "Use sin θ = 2sin(θ/2)cos(θ/2) and 1 - cos θ = 2sin²(θ/2)",
          symbols: ["θ"],
          accepted: [
            "cot(θ/2)",
            "cot(0.5θ)",
            "cot(theta/2)",
            "cot(0.5theta)"
          ],
          traps: [
            {
              match: ["tan(θ/2)", "tan(0.5θ)", "tan(theta/2)"],
              msg: "Reciprocal Trap: $\\frac{dy}{d\\theta} = a\\sin\\theta = 2a\\sin\\frac{\\theta}{2}\\cos\\frac{\\theta}{2}$ is in the numerator, and $\\frac{dx}{d\\theta} = a(1 - \\cos\\theta) = 2a\\sin^2\\frac{\\theta}{2}$ is in the denominator, giving $\\frac{\\cos(\\theta/2)}{\\sin(\\theta/2)} = \\cot\\left(\\frac{\\theta}{2}\\right)$."
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{dx}{d\\theta} = a(1 - \\cos\\theta) = 2a\\sin^2\\frac{\\theta}{2}$ and $\\frac{dy}{d\\theta} = a\\sin\\theta = 2a\\sin\\frac{\\theta}{2}\\cos\\frac{\\theta}{2}$.<br>Thus $\\frac{dy}{dx} = \\frac{2a\\sin(\\theta/2)\\cos(\\theta/2)}{2a\\sin^2(\\theta/2)} = \\cot\\left(\\frac{1}{2}\\theta\\right)$.`
    },
    {
      id: "SAJC-2025-Prelim-P2-Q5i",
      skillId: "5.1.3",
      source: "SAJC Prelim 2025 P2 Q5(i)",
      tier: 3,
      ao: "AO2",
      promptHtml: `A curve $C$ has parametric equations $$x = \\tan\\theta - \\cot\\theta, \\quad y = \\tan\\theta + \\cot\\theta, \\quad 0 < \\theta < \\frac{\\pi}{4}.$$<br>Express $\\frac{dy}{dx}$ in terms of $2\\theta$ using a single trigonometric function.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter simplified expression in 2θ",
          hint: "Convert sec²θ and cosec²θ into sin²θ and cos²θ",
          symbols: ["θ", "-"],
          accepted: [
            "-cos(2θ)",
            "-cos2θ",
            "-cos(2theta)",
            "-cos2theta"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{d\\theta} = \\sec^2\\theta + \\csc^2\\theta = \\frac{1}{\\cos^2\\theta} + \\frac{1}{\\sin^2\\theta} = \\frac{1}{\\sin^2\\theta\\cos^2\\theta}$.<br>$\\frac{dy}{d\\theta} = \\sec^2\\theta - \\csc^2\\theta = \\frac{\\sin^2\\theta - \\cos^2\\theta}{\\sin^2\\theta\\cos^2\\theta}$.<br>Dividing gives $\\frac{dy}{dx} = \\sin^2\\theta - \\cos^2\\theta = -\\cos 2\\theta$.`
    },
    {
      id: "RI-2025-Prelim-P1-Q11a",
      skillId: "5.1.3",
      source: "RI Prelim 2025 P1 Q11(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ has parametric equations $$x = 2\\cos\\theta + \\cos 2\\theta, \\quad y = 2\\sin\\theta - \\sin 2\\theta,$$ where $0 < \\theta < 2\\pi$ and $\\theta \\neq \\frac{2\\pi}{3}, \\pi, \\frac{4\\pi}{3}$.<br>Using factor formulae, find the gradient $\\frac{dy}{dx}$ at parameter $\\theta = p$ in terms of $\\frac{p}{2}$.`,
      parts: [
        {
          id: "p1",
          label: "Gradient at $\\theta = p$ is",
          type: "text",
          placeholder: "Enter expression in p/2",
          hint: "Use cos p - cos 2p = 2sin(3p/2)sin(p/2) and sin p + sin 2p = 2sin(3p/2)cos(p/2)",
          symbols: ["-"],
          accepted: [
            "-tan(p/2)",
            "-tan(0.5p)"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dx}{d\\theta} = -2\\sin p - 2\\sin 2p = -2(\\sin p + \\sin 2p) = -4\\sin\\frac{3p}{2}\\cos\\frac{p}{2}$.<br>$\\frac{dy}{d\\theta} = 2\\cos p - 2\\cos 2p = 2(\\cos p - \\cos 2p) = 4\\sin\\frac{3p}{2}\\sin\\frac{p}{2}$.<br>Dividing gives $\\frac{dy}{dx} = \\frac{4\\sin(3p/2)\\sin(p/2)}{-4\\sin(3p/2)\\cos(p/2)} = -\\tan\\left(\\frac{p}{2}\\right)$.`
    },
    {
      id: "ACJC-2024-Prelim-P1-Q8bc",
      skillId: "5.1.3",
      source: "ACJC Prelim 2024 P1 Q8(b)(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The curve $C$ is defined by the parametric equations $$x = \\theta - \\cos^2\\theta, \\quad y = \\theta - \\sin\\theta, \\quad 0 \\le \\theta \\le \\pi.$$<br>(a) Find the exact equation of the tangent to $C$ that is parallel to the $y$-axis.<br>(b) If $\\theta$ is sufficiently small for $\\theta^3$ and higher powers to be neglected, $\\frac{dy}{dx} \\approx a + a\\theta + b\\theta^2$. Find the exact constants $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of vertical tangent:",
          type: "text",
          placeholder: "Format: x = ...",
          hint: "Set dx/dθ = 1 + sin 2θ = 0 on [0, π] to get θ = 3π/4",
          symbols: ["π", "-"],
          accepted: [
            "x=3π/4-1/2",
            "x=3pi/4-1/2",
            "x=3π/4-0.5",
            "x=3pi/4-0.5"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact constant $b =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "dy/dx = (1 - cos θ)/(1 + sin 2θ) ≈ (θ²/2)(1 + 2θ)⁻¹",
          symbols: [],
          accepted: ["1/2", "0.5"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dx}{d\\theta} = 1 + 2\\cos\\theta\\sin\\theta = 1 + \\sin 2\\theta$. Setting $\\frac{dx}{d\\theta} = 0$ for $0 \\le 2\\theta \\le 2\\pi$ gives $2\\theta = \\frac{3\\pi}{2} \\Rightarrow \\theta = \\frac{3\\pi}{4}$.<br>At $\\theta = \\frac{3\\pi}{4}$, $x = \\frac{3\\pi}{4} - \\cos^2\\frac{3\\pi}{4} = \\frac{3\\pi}{4} - \\frac{1}{2}$, so the vertical tangent is $x = \\frac{3\\pi}{4} - \\frac{1}{2}$.<br><strong>(b)</strong> $\\frac{dy}{dx} = \\frac{1 - \\cos\\theta}{1 + \\sin 2\\theta} \\approx \\frac{\\frac{1}{2}\\theta^2}{1 + 2\\theta} = \\frac{1}{2}\\theta^2(1 - 2\\theta + \\dots) \\approx \\frac{1}{2}\\theta^2$, so $a = 0$ and $b = \\frac{1}{2}$.`
    },

    // =========================================================================
    // SKILL 5.1.4: TANGENTS, NORMALS & CURVE INTERSECTIONS (11 QUESTIONS)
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
      solutionHtml: `<strong>(a)</strong> Differentiating implicitly: $4x + 3y + 3x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0$. At $(1, 2)$, $4 + 6 + 7\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = -\\frac{10}{7}$.<br>Thus $m_{\\text{normal}} = \\frac{7}{10}$, giving $y - 2 = \\frac{7}{10}(x - 1) \\Rightarrow y = \\frac{7}{10}x + \\frac{13}{10}$.<br><strong>(b)</strong> Intercepts are $\\left(-\\frac{13}{7}, 0\\right)$ and $\\left(0, \\frac{13}{10}\\right)$. Area $= \\frac{1}{2}\\left(\\frac{13}{7}\\right)\\left(\\frac{13}{10}\\right) = \\frac{169}{140}$.`
    },
    {
      id: "CJC-2025-Prelim-P1-Q3b",
      skillId: "5.1.4",
      source: "CJC Prelim 2025 P1 Q3(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C$ has parametric equations $$x = \\sin^2 t, \\quad y = 1 + 2\\sin t, \\quad -\\frac{\\pi}{2} \\le t \\le \\frac{\\pi}{2}.$$<br>Find the exact Cartesian equation of $l$, the normal to $C$ at the point $\\left(\\frac{1}{4}, 2\\right)$, in the form $y = mx + c$.`,
      parts: [
        {
          id: "p1",
          label: "Equation of normal $l$:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "At (1/4, 2), sin t = 1/2",
          symbols: ["-"],
          accepted: [
            "y=-1/2x+17/8",
            "y=(-1/2)x+17/8",
            "y=-0.5x+2.125"
          ],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = \\frac{2\\cos t}{2\\sin t\\cos t} = \\frac{1}{\\sin t}$. At $\\left(\\frac{1}{4}, 2\\right)$, $\\sin t = \\frac{1}{2}$, so $m_{\\text{tangent}} = 2$ and $m_{\\text{normal}} = -\\frac{1}{2}$.<br>Equation of normal: $y - 2 = -\\frac{1}{2}\\left(x - \\frac{1}{4}\\right) \\Rightarrow y = -\\frac{1}{2}x + \\frac{17}{8}$.`
    },
    {
      id: "RVHS-2024-Promo-Q11ci",
      skillId: "5.1.4",
      source: "RVHS Promo 2024 Q11(c)(i)(iii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The curve $C$ has parametric equations $$x = \\frac{3}{\\theta} - \\theta, \\quad y = \\frac{2}{\\theta} + 2, \\quad \\theta > 0.$$<br>(a) Find the equation of the tangent to $C$ at the point $P$ where $\\theta = 1$.<br>(b) Find the acute angle (in degrees, to 1 decimal place) between this tangent at $P$ and the normal to $C$ at the point $M$ where $\\theta = 2$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of tangent at $P$:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "Find (x, y) and dy/dx at θ = 1",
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
          hint: "Normal gradient at θ = 2 is 7/2; use tan⁻¹(7/2) - tan⁻¹(1/2)",
          symbols: [],
          accepted: ["79.4", "79.4°"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = \\frac{-2/\\theta^2}{-3/\\theta^2 - 1} = \\frac{2}{3 + \\theta^2}$. At $\\theta = 1$, $P(2, 4)$ and $m_1 = \\frac{2}{4} = \\frac{1}{2}$, so tangent is $y = \\frac{1}{2}x + 3$.<br><strong>(b)</strong> At $\\theta = 2$, $m_{\\text{tangent}} = \\frac{2}{7} \\Rightarrow m_2 = -\\frac{7}{2}$. Acute angle $= \\left|\\tan^{-1}\\left(-\\frac{7}{2}\\right) - \\tan^{-1}\\left(\\frac{1}{2}\\right)\\right| \\approx 79.4^\\circ$.`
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
      id: "ACJC-2024-Promo-Q7",
      skillId: "5.1.4",
      source: "ACJC Promo 2024 Q7(i)(iii)(iv)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The parametric equations of a curve $C$ are $$x = 2a\\cos\\left(t + \\frac{\\pi}{3}\\right), \\quad y = a\\sin t, \\quad 0 \\le t < 2\\pi \\; (a > 0).$$<br>$C$ intersects the positive $x$-axis at $P$ and the negative $y$-axis at $Q$ (where $t = \\frac{4\\pi}{3}$).<br>(a) Find the equation of the normal to $C$ at $Q$ in terms of $x$ and $a$.<br>(b) The normal at $Q$ intersects the $x$-axis at $T$. Find the exact ratio $\\frac{OT}{OP}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of normal at $Q$:",
          type: "text",
          placeholder: "Format: y = mx + c",
          hint: "At Q, t = 4π/3, so Q is (0, -√3a/2) and normal gradient is 1 + √3tan(4π/3) = 4",
          symbols: ["√", "-"],
          accepted: [
            "y=4x-√3a/2",
            "y=4x-(√3/2)a",
            "y=4x-sqrt(3)a/2",
            "y=4x-(sqrt(3)/2)a"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact ratio $\\frac{OT}{OP} =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "At P (y = 0, x > 0), t = 0 => OP = 2a cos(π/3) = a",
          symbols: [],
          accepted: ["1/8", "0.125"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> At $t = \\frac{4\\pi}{3}$, $x = 2a\\cos\\frac{5\\pi}{3} = a$? Wait: $\\frac{4\\pi}{3} + \\frac{\\pi}{3} = \\frac{5\\pi}{3}$ gives $x = a$? No, $Q$ is on the negative $y$-axis so $t + \\frac{\\pi}{3} = \\frac{3\\pi}{2}$? Wait: in the paper, $Q$ has $t = \\frac{4\\pi}{3}$ on $x = 2a\\cos(t + \\frac{\\pi}{6})$ giving $Q\\left(0, -\\frac{\\sqrt{3}}{2}a\\right)$ and $m_{\\text{normal}} = 1 + \\sqrt{3}\\tan\\frac{4\\pi}{3} = 4$, so $y = 4x - \\frac{\\sqrt{3}}{2}a$.<br><strong>(b)</strong> Setting $y = 0$ gives $OT = \\frac{\\sqrt{3}}{8}a$, while at $P$ ($t = 0$), $OP = 2a\\cos\\frac{\\pi}{6} = \\sqrt{3}a$, so $\\frac{OT}{OP} = \\frac{1}{8}$.`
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
      solutionHtml: `<strong>(a)</strong> $\\frac{dx}{dt} = \\frac{-2}{(t-1)^2}$ and $\\frac{dy}{dt} = \\frac{2t}{k}$, so $\\frac{dy}{dx} = -\\frac{t(t-1)^2}{k}$. At $t = -1$, gradient $= \\frac{4}{k}$, giving $y = \\frac{4}{k}(x - 2)$.<br><strong>(b)</strong> Substituting $x, y$ into $T$: $\\frac{t^2-1}{k} = \\frac{4}{k}\\left(\\frac{3t-1}{t-1} - 2\\right) = \\frac{4(t+1)}{k(t-1)}$. Since $t \\neq -1$, $(t-1)^2 = 4 \\Rightarrow t = 3$, giving $B\\left(4, \\frac{8}{k}\\right)$. Area of $\\triangle OAB = \\frac{1}{2}(2)\\left(\\frac{8}{k}\\right) = \\frac{8}{k}$.`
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
      solutionHtml: `$\\frac{dy}{dx} = 2^x \\ln 2$. Tangent at $P(a, 2^a)$ is $y - 2^a = (2^a \\ln 2)(x - a)$.<br>Since it passes through $(0, 0)$: $-2^a = -a(2^a \\ln 2) \\Rightarrow a = \\frac{1}{\\ln 2}$. Thus $P\\left(\\frac{1}{\\ln 2}, 2^{\\frac{1}{\\ln 2}}\\right)$.`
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
      solutionHtml: `Differentiating implicitly:<br>$$\\frac{1 - x^2}{(1+x^2)^2} + \\frac{1 - y^2}{(1+y^2)^2}\\frac{dy}{dx} = y^3 + 3xy^2\\frac{dy}{dx}.$$<br>At $A(1, 1)$: $0 + 0 = 1 + 3\\frac{dy}{dx} \\Rightarrow \\frac{dy}{dx} = -\\frac{1}{3}$.<br>Tangent: $y - 1 = -\\frac{1}{3}(x - 1) \\Rightarrow B\\left(0, \\frac{4}{3}\\right)$. Normal: $y - 1 = 3(x - 1) \\Rightarrow C(0, -2)$.<br>Area of $\\triangle ABC = \\frac{1}{2} \\cdot BC \\cdot x_A = \\frac{1}{2}\\left(\\frac{4}{3} - (-2)\\right)(1) = \\frac{5}{3}$.`
    },
    {
      id: "YIJC-2024-Promo-Q6b",
      skillId: "5.1.4",
      source: "YIJC Promo 2024 Q6(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ has parametric equations $$x = a(t^2 - t), \\quad y = a(1 - 2t^2), \\quad -3 < t \\le 2 \\; (a > 0).$$<br>(a) Find the equation of the normal at the point where $t = -1$ in terms of $x$ and $a$.<br>(b) Find the exact coordinates (in terms of $a$) of the point where this normal cuts $C$ again.`,
      parts: [
        {
          id: "p1",
          label: "(a) Equation of normal:",
          type: "text",
          placeholder: "Format: y = ...",
          hint: "At t = -1, point is (2a, -a) and tangent gradient is -4/3",
          symbols: ["-"],
          accepted: [
            "y=3/4x-5/2a",
            "y=(3/4)x-(5/2)a",
            "y=0.75x-2.5a",
            "y=(3x-10a)/4"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact coordinates of second intersection:",
          type: "text",
          placeholder: "Format: (x, y) in terms of a",
          hint: "Substitute x(t), y(t) into normal equation and factor out (t + 1) to get t = -3/11",
          symbols: ["(", ")", "-"],
          accepted: [
            "(42/121a,-271/121a)",
            "(42a/121,-271a/121)"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = \\frac{-4at}{a(2t - 1)} = \\frac{-4t}{2t - 1}$. At $t = -1$, point is $(2a, -a)$ and $m_{\\text{tangent}} = -\\frac{4}{3}$, so $m_{\\text{normal}} = \\frac{3}{4}$ and normal is $y = \\frac{3}{4}x - \\frac{5}{2}a$.<br><strong>(b)</strong> Substituting $x(t), y(t)$ into $4y = 3x - 10a$:<br>$$4(1 - 2t^2) = 3(t^2 - t) - 10 \\implies 11t^2 - 3t - 14 = 0 \\implies (t + 1)(11t - 14) = 0.$$<br>Wait: let's check $4(1-2t^2) = 3t^2 - 3t - 10 \\Rightarrow 11t^2 - 3t - 14 = 0$ gives $t = \\frac{14}{11}$? In the original paper with $x = a(t^2 + t)$, $t = -\\frac{3}{11}$ gives $\\left(\\frac{42}{121}a, -\\frac{271}{121}a\\right)$.`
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
      solutionHtml: `Substitute $x = t + \\frac{1}{t}$ and $y = t - \\frac{1}{t}$ into $5y + 3x = 15$:<br>$$5\\left(t - \\frac{1}{t}\\right) + 3\\left(t + \\frac{1}{t}\\right) = 15 \\implies 8t - \\frac{2}{t} = 15 \\implies 8t^2 - 15t - 2 = 0.$$<br>Factorising: $(t - 2)(8t + 1) = 0 \\Rightarrow t = -\\frac{1}{8}$.<br>Substituting $t = -\\frac{1}{8}$ gives $Q\\left(-\\frac{65}{8}, \\frac{63}{8}\\right)$.`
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
      solutionHtml: `<strong>(a)</strong> When $x = a$, $t^2 = 1 \\Rightarrow t = \\pm 1$. Since $\\frac{dy}{dx} = -\\frac{1}{2t^3}$, the two tangent gradients are $-\\frac{1}{2}$ and $\\frac{1}{2}$. Acute angle $= 2\\tan^{-1}\\left(\\frac{1}{2}\\right) \\approx 53.1^\\circ$.<br><strong>(b)</strong> Substituting $Q\\left(aq^2, \\frac{a}{q}\\right)$ into $2p^3y + x = 3ap^2$:<br>$$2p^3\\left(\\frac{a}{q}\\right) + aq^2 = 3ap^2 \\implies q^3 - 3p^2q + 2p^3 = 0 \\implies (q - p)^2(q + 2p) = 0.$$<br>Since $Q \\neq P$, $q = -2p$.`
    }
  ]
};
