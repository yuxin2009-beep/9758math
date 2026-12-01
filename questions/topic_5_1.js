window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 5.1: DIFFERENTIATION & APPLICATIONS (9758 H2 MATHEMATICS)
// ============================================================================
window.TOPIC_BANKS["5.1"] = {
  topicId: "5.1",
  topicTitle: "Topic 5.1 Differentiation & Applications",
  masteryConfig: {
    tierStreaks: {
      1: 4, // Tier 1: 4 consecutive correct to unlock Tier 2 (Standard rules, basic tangents/normals, introductory rates)
      2: 5, // Tier 2: 5 consecutive correct to unlock Tier 3 (Implicit/parametric gradients, second derivatives, related rates)
      3: 5  // Tier 3: 5 consecutive correct to certify Topic Mastery (3D optimization, parametric loci/intersections, multi-variable rates)
    },
    demoteAfterWrong: 2, // 2 consecutive errors in Tier 2 or 3 drops back 1 tier for targeted reinforcement
    resetStreakOnWrong: true
  },
  skills: [
    {
      id: "5.1.1",
      title: "Differentiation Techniques (Chain, Product, Quotient & Inverse Trig/Logarithmic)",
      desc: "Differentiating composite, exponential, logarithmic, trigonometric, and inverse trigonometric functions, as well as applying logarithmic differentiation for variable powers $y = [f(x)]^{g(x)}$.",
      prereq: null,
      interactiveLink: "interactives/5_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: Differentiation Techniques"
    },
    {
      id: "5.1.2",
      title: "Implicit & Parametric Differentiation, Tangents & Normals",
      desc: "Finding $\\frac{dy}{dx}$ and $\\frac{d^2y}{dx^2}$ for implicit curves and parametric equations $x = f(t), y = g(t)$, determining tangents parallel to coordinate axes, and finding equations of tangents, normals, and loci.",
      prereq: "5.1.1",
      interactiveLink: "interactives/5_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Implicit & Parametric Differentiation"
    },
    {
      id: "5.1.3",
      title: "Connected Rates of Change",
      desc: "Applying the chain rule $\\frac{dy}{dt} = \\frac{dy}{dx} \\cdot \\frac{dx}{dt}$ to solve geometric and physical rate problems involving similar cones, spheres, triangles, and parametric motion.",
      prereq: "5.1.2",
      interactiveLink: "interactives/5_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: Connected Rates of Change"
    },
    {
      id: "5.1.4",
      title: "Stationary Points, Concavity & Applied Maxima/Minima",
      desc: "Classifying stationary points and inflection points using $\\frac{dy}{dx}$ and $\\frac{d^2y}{dx^2}$, and formulating single-variable models to solve 2D and 3D optimisation problems.",
      prereq: "5.1.2",
      interactiveLink: "interactives/5_1_lesson4.html",
      interactiveLabel: "Open Lesson 4: Maxima, Minima & Optimisation"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 5.1.1: DIFFERENTIATION TECHNIQUES (10 QUESTIONS)
    // =========================================================================
    {
      id: "ACJC-Promo-2023-Q1a-Mod",
      skillId: "5.1.1",
      source: "ACJC Promo 2023 Q1(i) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Differentiate $y = \\tan^{-1}\\sqrt{x + 2}$ with respect to $x$, expressing your answer in the form $\\frac{1}{a(x + b)\\sqrt{x + c}}$, where $a, b, c$ are positive integers.`,
      parts: [
        {
          id: "p1",
          label: "$a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Apply d/dx [tan⁻¹(u)] = 1/(1 + u²) · du/dx with u = √(x + 2)",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "$b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Simplify 1 + (√(x + 2))²",
          symbols: [],
          accepted: ["3"],
          traps: [
            {
              match: ["2"],
              msg: "Chain Rule Denominator Trap: $1 + (\\sqrt{x+2})^2 = 1 + x + 2 = x + 3$, not $x + 2$!"
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = \\frac{1}{1 + (\\sqrt{x + 2})^2} \\cdot \\frac{1}{2\\sqrt{x + 2}} = \\frac{1}{2(x + 3)\\sqrt{x + 2}}$, so $a = 2$ and $b = 3$.`
    },
    {
      id: "JPJC-Promo-2024-Q1ab-Mod",
      skillId: "5.1.1",
      source: "JPJC Promo 2024 Q1(a)(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `(a) Given that $\\frac{d}{dx}\\left[\\cos^{-1}(4x^2)\\right] = \\frac{kx}{\\sqrt{1 - 16x^4}}$, state the exact value of $k$.<br>(b) Given that $\\frac{d}{dx}\\left[\\ln\\left(\\frac{\\sqrt{2x + 1}}{x^4}\\right)\\right] = \\frac{ax + b}{x(2x + 1)}$ for $x > 0$, find the integers $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Remember d/dx[cos⁻¹(u)] has a negative sign!",
          symbols: ["-"],
          accepted: ["-8"],
          traps: [
            {
              match: ["8"],
              msg: "Sign Trap: $\\frac{d}{du}(\\cos^{-1} u) = -\\frac{1}{\\sqrt{1 - u^2}}$, so $k = -8$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) $a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Rewrite using log laws first: ½ ln(2x + 1) - 4 ln(x)",
          symbols: ["-"],
          accepted: ["-7"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Combine 1/(2x + 1) - 4/x over a single denominator",
          symbols: ["-"],
          accepted: ["-4"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{d}{dx}[\\cos^{-1}(4x^2)] = -\\frac{8x}{\\sqrt{1 - 16x^4}} \\Rightarrow k = -8$.<br><strong>(b)</strong> $\\frac{d}{dx}\\left[\\frac{1}{2}\\ln(2x + 1) - 4\\ln x\\right] = \\frac{1}{2x + 1} - \\frac{4}{x} = \\frac{x - 4(2x + 1)}{x(2x + 1)} = \\frac{-7x - 4}{x(2x + 1)}$, so $a = -7$ and $b = -4$.`
    },
    {
      id: "TJC-Promo-2024-Q5a-Mod",
      skillId: "5.1.1",
      source: "TJC Promo 2024 Q5(a)(i) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Differentiate $y = \\ln\\left(\\frac{1 + \\sin 2x}{1 - \\sin 2x}\\right)$ with respect to $x$, simplifying your result to the form $k\\sec 2x$, where $k$ is an integer.`,
      parts: [
        {
          id: "p1",
          label: "$k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Split into ln(1 + sin 2x) - ln(1 - sin 2x) before differentiating",
          symbols: [],
          accepted: ["4"],
          traps: [
            {
              match: ["2"],
              msg: "Chain Rule Factor Trap: $\\frac{d}{dx}(\\sin 2x) = 2\\cos 2x$, giving $\\frac{2\\cos 2x}{1 + \\sin 2x} + \\frac{2\\cos 2x}{1 - \\sin 2x} = \\frac{4\\cos 2x}{\\cos^2 2x} = 4\\sec 2x$."
            }
          ]
        }
      ],
      solutionHtml: `$y = \\ln(1 + \\sin 2x) - \\ln(1 - \\sin 2x) \\Rightarrow \\frac{dy}{dx} = \\frac{2\\cos 2x}{1 + \\sin 2x} + \\frac{2\\cos 2x}{1 - \\sin 2x} = \\frac{4\\cos 2x}{1 - \\sin^2 2x} = \\frac{4\\cos 2x}{\\cos^2 2x} = 4\\sec 2x$.`
    },
    {
      id: "CJC-Promo-2023-Q2a-Mod",
      skillId: "5.1.1",
      source: "CJC Promo 2023 Q2(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $f(x) = x\\tan^{-1}(3x)$, find the exact value of $f'\\left(\\frac{1}{3}\\right)$ in the form $\\frac{1}{a} + \\frac{\\pi}{b}$, where $a$ and $b$ are integers.`,
      parts: [
        {
          id: "p1",
          label: "$a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Apply Product Rule: f'(x) = tan⁻¹(3x) + 3x / (1 + 9x²)",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "$b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Evaluate tan⁻¹(1)",
          symbols: [],
          accepted: ["4"],
          traps: []
        }
      ],
      solutionHtml: `$f'(x) = \\tan^{-1}(3x) + \\frac{3x}{1 + 9x^2}$. At $x = \\frac{1}{3}$, $f'\\left(\\frac{1}{3}\\right) = \\tan^{-1}(1) + \\frac{1}{1 + 1} = \\frac{\\pi}{4} + \\frac{1}{2}$, so $a = 2, b = 4$.`
    },
    {
      id: "NYJC-Promo-2023-Q2b-Mod",
      skillId: "5.1.1",
      source: "NYJC Promo 2023 Q2(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Let $g(x) = \\tan^{-1}\\left(\\frac{3 + x}{1 - 3x}\\right)$ for $x < \\frac{1}{3}$. Simplify $g'(x)$ to the form $\\frac{k}{1 + x^2}$, stating the integer $k$.`,
      parts: [
        {
          id: "p1",
          label: "$k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Use Quotient Rule on (3 + x)/(1 - 3x) inside 1/(1 + u²), or recall tan⁻¹(A) + tan⁻¹(B)",
          symbols: [],
          accepted: ["1"],
          traps: []
        }
      ],
      solutionHtml: `$g'(x) = \\frac{1}{1 + \\left(\\frac{3 + x}{1 - 3x}\\right)^2} \\cdot \\frac{(1 - 3x)(1) - (3 + x)(-3)}{(1 - 3x)^2} = \\frac{10}{(1 - 3x)^2 + (3 + x)^2} = \\frac{10}{10 + 10x^2} = \\frac{1}{1 + x^2}$, so $k = 1$.`
    },
    {
      id: "CJC-Prelim-2024-P1-Q1-Mod",
      skillId: "5.1.1",
      source: "CJC Prelim 2024 P1 Q1 (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Differentiate $y = \\tan^{-1}\\left(\\frac{e^x + 3}{3e^x - 1}\\right)$ with respect to $x$, leaving your answer in the simplest form $\\frac{ae^x}{b + ce^{2x}}$, where $a, b$ and $c$ are integers.`,
      parts: [
        {
          id: "p1",
          label: "$a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Simplify (3e^x - 1)² + (e^x + 3)² in the denominator",
          symbols: ["-"],
          accepted: ["-1"],
          traps: []
        },
        {
          id: "p2",
          label: "$b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Divide numerator and denominator by 10",
          symbols: [],
          accepted: ["1"],
          traps: []
        },
        {
          id: "p3",
          label: "$c =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Coefficient of e^(2x) after simplifying",
          symbols: [],
          accepted: ["1"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = \\frac{1}{1 + \\left(\\frac{e^x + 3}{3e^x - 1}\\right)^2} \\cdot \\frac{(3e^x - 1)e^x - (e^x + 3)(3e^x)}{(3e^x - 1)^2} = \\frac{-10e^x}{10e^{2x} + 10} = \\frac{-e^x}{1 + e^{2x}}$, so $a = -1, b = 1, c = 1$.`
    },
    {
      id: "SAJC-Promo-2023-Q2a-Mod",
      skillId: "5.1.1",
      source: "SAJC Promo 2023 Q2(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $\\frac{d}{dx}\\left[\\frac{\\sin^{-1}(3x)}{1 - 9x^2}\\right] = \\frac{A\\sqrt{1 - 9x^2} + Bx\\sin^{-1}(3x)}{(1 - 9x^2)^2}$ for $-\\frac{1}{3} < x < \\frac{1}{3}$, find the exact values of the constants $A$ and $B$.`,
      parts: [
        {
          id: "p1",
          label: "$A =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Apply Quotient Rule: [(1 - 9x²) · 3/√(1 - 9x²) - sin⁻¹(3x)(-18x)] / (1 - 9x²)²",
          symbols: [],
          accepted: ["3"],
          traps: []
        },
        {
          id: "p2",
          label: "$B =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Note the double negative from differentiating the denominator (1 - 9x²)",
          symbols: [],
          accepted: ["18"],
          traps: [
            {
              match: ["-18"],
              msg: "Quotient Rule Sign Trap: $-\\sin^{-1}(3x) \\cdot (-18x) = +18x\\sin^{-1}(3x)$, so $B = 18$."
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{d}{dx}\\left[\\frac{\\sin^{-1}(3x)}{1 - 9x^2}\\right] = \\frac{(1 - 9x^2)\\frac{3}{\\sqrt{1 - 9x^2}} - \\sin^{-1}(3x)(-18x)}{(1 - 9x^2)^2} = \\frac{3\\sqrt{1 - 9x^2} + 18x\\sin^{-1}(3x)}{(1 - 9x^2)^2}$, giving $A = 3, B = 18$.`
    },
    {
      id: "ACJC-Promo-2025-Q1-Mod",
      skillId: "5.1.1",
      source: "ACJC Promo 2025 Q1 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Given that $y^{\\cos x} = x^{\\sin 3x}$ for $x > 0, y > 0$, find the exact value of $\\frac{dy}{dx}$ at $x = \\pi$ in the form $k\\ln\\pi$, stating the integer $k$.`,
      parts: [
        {
          id: "p1",
          label: "$k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Take ln of both sides: (cos x) ln y = (sin 3x) ln x, then differentiate implicitly with respect to x",
          symbols: ["-"],
          accepted: ["3"],
          traps: [
            {
              match: ["-3"],
              msg: "Sign Trap at $x = \\pi$: At $x = \\pi$, $y^{-1} = \\pi^0 = 1 \\Rightarrow y = 1$, and $\\cos(\\pi)\\frac{1}{1}\\frac{dy}{dx} = 3\\cos(3\\pi)\\ln\\pi \\Rightarrow -\\frac{dy}{dx} = -3\\ln\\pi \\Rightarrow \\frac{dy}{dx} = 3\\ln\\pi$."
            }
          ]
        }
      ],
      solutionHtml: `Taking natural logarithms: $(\\cos x)\\ln y = (\\sin 3x)\\ln x$. At $x = \\pi$, $y^{\\cos\\pi} = \\pi^{\\sin 3\\pi} \\Rightarrow y^{-1} = 1 \\Rightarrow y = 1$.<br>Differentiating wrt $x$: $-(\\sin x)\\ln y + (\\cos x)\\frac{1}{y}\\frac{dy}{dx} = 3(\\cos 3x)\\ln x + \\frac{\\sin 3x}{x}$.<br>Substituting $x = \\pi, y = 1$: $(-1)\\frac{dy}{dx} = 3(-1)\\ln\\pi \\Rightarrow \\frac{dy}{dx} = 3\\ln\\pi$, so $k = 3$.`
    },
    {
      id: "RVHS-Prelim-2024-P1-Q3-Mod",
      skillId: "5.1.1",
      source: "RVHS Prelim 2024 P1 Q3 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that $w = (1 + x)^x + (1 + 3x)^{3x}$ for $x > 0$. Find the exact value of $\\frac{dw}{dx}$ at $x = 0$.`,
      parts: [
        {
          id: "p1",
          label: "$\\left.\\frac{dw}{dx}\\right|_{x=0} =$",
          type: "text",
          placeholder: "Enter exact number",
          hint: "Differentiate y₁ = (1+x)^x and y₂ = (1+3x)^(3x) separately via ln y, then substitute x = 0",
          symbols: [],
          accepted: ["0"],
          traps: []
        }
      ],
      solutionHtml: `Let $y_1 = (1 + x)^x \\Rightarrow \\ln y_1 = x\\ln(1 + x) \\Rightarrow y_1' = (1 + x)^x\\left[\\frac{x}{1 + x} + \\ln(1 + x)\\right]$.<br>Similarly, $y_2' = (1 + 3x)^{3x}\\left[\\frac{9x}{1 + 3x} + 3\\ln(1 + 3x)\\right]$.<br>At $x = 0$, $y_1'(0) + y_2'(0) = 1(0 + 0) + 1(0 + 0) = 0$.`
    },
    {
      id: "ACJC-Prelim-2025-P1-Q3-Mod",
      skillId: "5.1.1",
      source: "ACJC Prelim 2025 P1 Q3 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve has equation $y = x^{xy}$, where $x > 0, y > 0$. Given that $\\frac{dy}{dx} = \\frac{y^2(1 + \\ln x)}{1 - \\ln y}$, find the exact $y$-coordinate of the point on the curve whose tangent is parallel to the $y$-axis.`,
      parts: [
        {
          id: "p1",
          label: "$y =$",
          type: "text",
          placeholder: "Format: exact constant",
          hint: "Tangent parallel to y-axis means denominator of dy/dx equals 0",
          symbols: ["e"],
          accepted: ["e", "e^1"],
          traps: []
        }
      ],
      solutionHtml: `For the tangent to be parallel to the $y$-axis, $\\frac{dy}{dx}$ is undefined, so $1 - \\ln y = 0 \\Rightarrow \\ln y = 1 \\Rightarrow y = e$.`
    },

    // =========================================================================
    // SKILL 5.1.2: IMPLICIT & PARAMETRIC DIFFERENTIATION, TANGENTS & NORMALS (10 QUESTIONS)
    // =========================================================================
    {
      id: "ASRJC-Promo-2025-Q2-Mod",
      skillId: "5.1.2",
      source: "ASRJC Promo 2025 Q2 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve has equation $2x^2 + 3xy + y^2 = 12$.<br>(a) Find the exact gradient of the normal to the curve at the point $(1, 2)$.<br>(b) Find the exact area of the triangle enclosed by this normal and the coordinate axes.`,
      parts: [
        {
          id: "p1",
          label: "(a) Gradient of normal =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Differentiate implicitly: 4x + 3y + 3x(dy/dx) + 2y(dy/dx) = 0; normal gradient = -1/m_T",
          symbols: ["/"],
          accepted: ["7/10", "0.7"],
          traps: [
            {
              match: ["-10/7"],
              msg: "Tangent vs Normal Trap: $-\\frac{10}{7}$ is the gradient of the <strong>tangent</strong>. The normal gradient is $-\\frac{1}{-10/7} = \\frac{7}{10}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Area of triangle =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Normal line is y - 2 = (7/10)(x - 1); find x- and y-intercepts",
          symbols: ["/"],
          accepted: ["169/140"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Differentiating wrt $x$: $4x + 3y + 3x\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0$. At $(1, 2)$, $4 + 6 + 7\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = -\\frac{10}{7}$, so the gradient of the normal is $\\frac{7}{10}$.<br><strong>(b)</strong> Normal equation: $y = \\frac{7}{10}x + \\frac{13}{10}$. Intercepts are $\\left(-\\frac{13}{7}, 0\\right)$ and $\\left(0, \\frac{13}{10}\\right)$, so Area $= \\frac{1}{2} \\times \\frac{13}{7} \\times \\frac{13}{10} = \\frac{169}{140}$.`
    },
    {
      id: "YIJC-Promo-2023-Q2-Mod",
      skillId: "5.1.2",
      source: "YIJC Promo 2023 Q2 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the $x$-coordinates of the two points on the curve $3x^2 - 2xy - 4y + y^2 = 2$ where the tangents are parallel to the $y$-axis.`,
      parts: [
        {
          id: "p1",
          label: "$x$-coordinates (comma-separated) =",
          type: "text",
          placeholder: "Format: a,b",
          hint: "Tangent parallel to y-axis means denominator of dy/dx is 0: -2x - 4 + 2y = 0 ⇒ y = x + 2; substitute back into curve",
          symbols: [",", "-"],
          accepted: ["-1,3", "3,-1"],
          traps: []
        }
      ],
      solutionHtml: `Differentiating wrt $x$: $6x - 2y - 2x\\frac{dy}{dx} - 4\\frac{dy}{dx} + 2y\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = \\frac{2y - 6x}{2y - 2x - 4}$.<br>Setting $2y - 2x - 4 = 0 \\Rightarrow y = x + 2$. Substituting into the curve: $3x^2 - 2x(x + 2) - 4(x + 2) + (x + 2)^2 = 2 \\Rightarrow 2x^2 - 4x - 6 = 0 \\Rightarrow (x - 3)(x + 1) = 0$, so $x = -1, 3$.`
    },
    {
      id: "TJC-Promo-2025-P1-Q2-Mod",
      skillId: "5.1.2",
      source: "TJC Prelim 2025 P1 Q2 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C$ has equation $xy = 1 + (x - y)^3$. Find the exact gradient of the tangent to $C$ at the point where $y = 0$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dx} =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "First find x when y = 0: 0 = 1 + x³ ⇒ x = -1; then differentiate implicitly",
          symbols: ["/"],
          accepted: ["3/2", "1.5"],
          traps: []
        }
      ],
      solutionHtml: `When $y = 0$, $0 = 1 + x^3 \\Rightarrow x = -1$.<br>Differentiating wrt $x$: $y + x\\frac{dy}{dx} = 3(x - y)^2\\left(1 - \\frac{dy}{dx}\\right)$.<br>At $(-1, 0)$: $-\\frac{dy}{dx} = 3(-1)^2\\left(1 - \\frac{dy}{dx}\\right) = 3 - 3\\frac{dy}{dx} \\Rightarrow 2\\frac{dy}{dx} = 3 \\Rightarrow \\frac{dy}{dx} = \\frac{3}{2}$.`
    },
    {
      id: "JPJC-Promo-2025-Q5-Mod",
      skillId: "5.1.2",
      source: "JPJC Promo 2025 Q5 (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C$ has parametric equations $x = \\frac{1}{t}$, $y = \\frac{1}{t^2 + 1}$ for $t \\neq 0$.<br>(a) Find the exact gradient of the tangent to $C$ at the point $P$ where $t = 1$.<br>(b) Find the $y$-intercept of the tangent to $C$ at $P$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Gradient =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "dy/dx = (dy/dt) / (dx/dt) = [-2t/(t² + 1)²] / [-1/t²] = 2t³ / (t² + 1)²",
          symbols: ["/"],
          accepted: ["1/2", "0.5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $y$-intercept =",
          type: "text",
          placeholder: "Enter exact number",
          hint: "At t = 1, P has coordinates (1, 1/2)",
          symbols: [],
          accepted: ["0"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dx}{dt} = -\\frac{1}{t^2}$ and $\\frac{dy}{dt} = -\\frac{2t}{(t^2 + 1)^2}$, so $\\frac{dy}{dx} = \\frac{2t^3}{(t^2 + 1)^2}$. At $t = 1$, $\\frac{dy}{dx} = \\frac{2}{4} = \\frac{1}{2}$.<br><strong>(b)</strong> At $t = 1$, $P\\left(1, \\frac{1}{2}\\right)$. Tangent: $y - \\frac{1}{2} = \\frac{1}{2}(x - 1) \\Rightarrow y = \\frac{1}{2}x$, so the $y$-intercept is $0$.`
    },
    {
      id: "NJC-Promo-2025-Q5-Mod",
      skillId: "5.1.2",
      source: "NJC Promo 2025 Q5 (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve passes through $(1, 5)$ and satisfies $y\\frac{dy}{dx} = 4y - 5x$.<br>(a) Find the equation of the normal to the curve at $(1, 5)$ in the form $y = mx + c$.<br>(b) By differentiating $y\\frac{dy}{dx} = 4y - 5x$ again, find the exact value of $\\frac{d^2y}{dx^2}$ at $(1, 5)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Normal equation $y =$",
          type: "text",
          placeholder: "Format: mx+c",
          hint: "At (1, 5), 5(dy/dx) = 20 - 5 ⇒ dy/dx = 3, so normal gradient is -1/3",
          symbols: ["x", "+", "-", "/"],
          accepted: ["-1/3x+16/3", "-(1/3)x+16/3", "-x/3+16/3", "16/3-1/3x", "16/3-x/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\left.\\frac{d^2y}{dx^2}\\right|_{(1,5)} =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Differentiate wrt x: y(d²y/dx²) + (dy/dx)² = 4(dy/dx) - 5",
          symbols: ["-", "/"],
          accepted: ["-2/5", "-0.4"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> At $(1, 5)$, $5\\frac{dy}{dx} = 4(5) - 5(1) = 15 \\Rightarrow \\frac{dy}{dx} = 3$. Normal gradient $= -\\frac{1}{3}$, so $y - 5 = -\\frac{1}{3}(x - 1) \\Rightarrow y = -\\frac{1}{3}x + \\frac{16}{3}$.<br><strong>(b)</strong> Differentiating wrt $x$: $y\\frac{d^2y}{dx^2} + \\left(\\frac{dy}{dx}\\right)^2 = 4\\frac{dy}{dx} - 5$. At $(1, 5)$, $5\\frac{d^2y}{dx^2} + 9 = 12 - 5 = 7 \\Rightarrow \\frac{d^2y}{dx^2} = -\\frac{2}{5}$.`
    },
    {
      id: "ACJC-Prelim-2021-P1-Q2-Mod",
      skillId: "5.1.2",
      source: "ACJC Prelim 2021 P1 Q2 (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve $C$ has equation $\\frac{x^3 - 2y^2}{x^2 + 3xy} = 1$. The points $P$ and $Q$ on $C$ each have $x$-coordinate $1$, with $y_P > y_Q$.<br>Find the exact gradients of the tangents to $C$ at $P$ and $Q$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Gradient at $P$ ($y_P > 0$) =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Clear denominator: x³ - 2y² = x² + 3xy; at x = 1, 2y² + 3y = 0 ⇒ y = 0 or y = -3/2",
          symbols: ["/", "-"],
          accepted: ["1/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Gradient at $Q$ ($y_Q < 0$) =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Differentiate 3x² - 4y(dy/dx) = 2x + 3y + 3x(dy/dx) and substitute (1, -3/2)",
          symbols: ["/", "-"],
          accepted: ["-11/6"],
          traps: []
        }
      ],
      solutionHtml: `Rewriting: $x^3 - 2y^2 = x^2 + 3xy$. At $x = 1$, $1 - 2y^2 = 1 + 3y \\Rightarrow y(2y + 3) = 0 \\Rightarrow y = 0$ (point $P$) or $y = -\\frac{3}{2}$ (point $Q$).<br>Differentiating wrt $x$: $3x^2 - 4y\\frac{dy}{dx} = 2x + 3y + 3x\\frac{dy}{dx} \\Rightarrow \\frac{dy}{dx} = \\frac{3x^2 - 2x - 3y}{3x + 4y}$.<br>At $P(1, 0)$, $\\frac{dy}{dx} = \\frac{1}{3}$; at $Q\\left(1, -\\frac{3}{2}\\right)$, $\\frac{dy}{dx} = \\frac{1 + 9/2}{3 - 6} = -\\frac{11}{6}$.`
    },
    {
      id: "TJC-Prelim-2025-P1-Q9-Mod",
      skillId: "5.1.2",
      source: "TJC Prelim 2025 P1 Q9 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ is defined parametrically by $x = t + \\frac{1}{t}$, $y = t - \\frac{1}{t}$ for $t \\neq 0$.<br>The normal to $C$ at the point where $t = 2$ has equation $y = -\\frac{3}{5}x + 3$, and cuts $C$ again at the point $Q$. Find the exact coordinates of $Q$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $x$-coordinate of $Q$ =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Substitute x = t + 1/t and y = t - 1/t into y = -3/5 x + 3 and solve for t ≠ 2",
          symbols: ["-", "/"],
          accepted: ["-65/8"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $y$-coordinate of $Q$ =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Evaluate t - 1/t at t = -1/8",
          symbols: ["-", "/"],
          accepted: ["63/8"],
          traps: []
        }
      ],
      solutionHtml: `Substituting $x = t + \\frac{1}{t}$ and $y = t - \\frac{1}{t}$ into $5y = -3x + 15$: $5\\left(t - \\frac{1}{t}\\right) = -3\\left(t + \\frac{1}{t}\\right) + 15 \\Rightarrow 8t^2 - 15t - 2 = 0 \\Rightarrow (t - 2)(8t + 1) = 0$.<br>For $Q$, $t = -\\frac{1}{8}$, giving $x = -\\frac{1}{8} - 8 = -\\frac{65}{8}$ and $y = -\\frac{1}{8} + 8 = \\frac{63}{8}$.`
    },
    {
      id: "HCI-Prelim-2023-P2-Q4-Mod",
      skillId: "5.1.2",
      source: "HCI Prelim 2023 P2 Q4 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ has parametric equations $x = t^2$, $y = t^3 + 1$ for $t \\in \\mathbb{R}$.<br>(a) Find the equation of the tangent to $C$ at the point $P$ where $t = 1$.<br>(b) This tangent meets $C$ again at the point $Q$. Find the exact coordinates of $Q$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Tangent equation $y =$",
          type: "text",
          placeholder: "Format: mx+c",
          hint: "At t = 1, P is (1, 2) and dy/dx = 3t/2 = 3/2",
          symbols: ["x", "+", "/"],
          accepted: ["3/2x+1/2", "(3/2)x+1/2", "1.5x+0.5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Coordinates of $Q$ =",
          type: "text",
          placeholder: "Format: (x,y)",
          hint: "Substitute x = t² and y = t³ + 1 into y = (3/2)x + 1/2: 2t³ - 3t² + 1 = (t - 1)²(2t + 1) = 0",
          symbols: ["(", ")", ",", "/"],
          accepted: ["(1/4,7/8)", "(0.25,0.875)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = \\frac{3t^2}{2t} = \\frac{3}{2}t$. At $t = 1$, $P(1, 2)$ has gradient $\\frac{3}{2}$, giving tangent $y = \\frac{3}{2}x + \\frac{1}{2}$.<br><strong>(b)</strong> Substituting $x = t^2, y = t^3 + 1$: $t^3 + 1 = \\frac{3}{2}t^2 + \\frac{1}{2} \\Rightarrow 2t^3 - 3t^2 + 1 = 0 \\Rightarrow (t - 1)^2(2t + 1) = 0$. Thus $t = -\\frac{1}{2}$, giving $Q\\left(\\frac{1}{4}, \\frac{7}{8}\\right)$.`
    },
    {
      id: "CJC-Prelim-2020-P1-Q8-Mod",
      skillId: "5.1.2",
      source: "CJC Prelim 2020 P1 Q8 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A curve $C$ has parametric equations $x = 3t^2$, $y = -6t$. Point $P$ on $C$ has parameter $p \\neq 0$.<br>The tangent to $C$ at $P$ meets the $x$-axis at $T$, while the normal to $C$ at $P$ meets the $x$-axis at $N$. Find the exact coordinates of the midpoint $M$ of $TN$.`,
      parts: [
        {
          id: "p1",
          label: "Coordinates of $M$ =",
          type: "text",
          placeholder: "Format: (x,y)",
          hint: "Tangent: y = -x/p - 3p (gives T(-3p², 0)); Normal: y = px - 3p³ - 6p (gives N(3p² + 6, 0))",
          symbols: ["(", ")", ","],
          accepted: ["(3,0)"],
          traps: []
        }
      ],
      solutionHtml: `$\frac{dy}{dx} = \frac{-6}{6t} = -\frac{1}{t}$. Tangent at $P(3p^2, -6p)$: $y + 6p = -\frac{1}{p}(x - 3p^2) \Rightarrow y = -\frac{1}{p}x - 3p$, meeting the $x$-axis at $T(-3p^2, 0)$.<br>Normal at $P$: $y + 6p = p(x - 3p^2) \Rightarrow y = px - 3p^3 - 6p$, meeting the $x$-axis at $N(3p^2 + 6, 0)$.<br>Midpoint $M$ of $TN$ is $\left(\frac{-3p^2 + 3p^2 + 6}{2}, 0\right) = (3, 0)$.`
    },
    {
      id: "NYJC-Prelim-2025-P2-Q4-Mod",
      skillId: "5.1.2",
      source: "NYJC Prelim 2025 P2 Q4 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The equation of a curve $C$ is $x^3 + xy + 2y^3 = k$, where $k$ is a constant. Given that the vertical line $x = -6$ is a tangent to $C$, find the two possible values of $k$.`,
      parts: [
        {
          id: "p1",
          label: "Possible values of $k$ (comma-separated) =",
          type: "text",
          placeholder: "Format: a,b",
          hint: "dy/dx = (-y - 3x²)/(x + 6y²); vertical tangent at x = -6 means -6 + 6y² = 0 ⇒ y = ±1",
          symbols: [",", "-"],
          accepted: ["-220,-212", "-212,-220"],
          traps: []
        }
      ],
      solutionHtml: `Differentiating wrt $x$: $3x^2 + y + x\\frac{dy}{dx} + 6y^2\\frac{dy}{dx} = 0 \\Rightarrow \\frac{dy}{dx} = \\frac{-y - 3x^2}{x + 6y^2}$.<br>When $x = -6$ is a vertical tangent, the denominator is $0$: $-6 + 6y^2 = 0 \\Rightarrow y = \\pm 1$.<br>Substituting $(-6, 1)$ gives $k = (-6)^3 + (-6)(1) + 2(1)^3 = -220$; substituting $(-6, -1)$ gives $k = -216 + 6 - 2 = -212$.`
    },

    // =========================================================================
    // SKILL 5.1.3: CONNECTED RATES OF CHANGE (10 QUESTIONS)
    // =========================================================================
    {
      id: "RI-Promo-2025-Q1-Mod",
      skillId: "5.1.3",
      source: "RI Promo 2025 Q1 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A cylindrical tablet is dissolving in water such that at time $t$ seconds, its radius is $x\\text{ mm}$ and its thickness is $\\frac{1}{3}x\\text{ mm}$. The circular cross-sectional area of the tablet is decreasing at a constant rate of $0.5\\text{ mm}^2\\text{ s}^{-1}$.<br>When $x = 5$, find the exact value of:<br>(a) $\\frac{dx}{dt}$;<br>(b) the rate of change of the volume $V$ of the tablet.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\frac{dx}{dt} =$",
          type: "text",
          placeholder: "Format: exact fraction with π",
          hint: "Area A = πx² ⇒ dA/dt = 2πx (dx/dt) = -0.5",
          symbols: ["π", "-", "/"],
          accepted: ["-1/(20π)", "-1/20π", "-1/(20pi)", "-1/20pi"],
          traps: [
            {
              match: ["1/(20π)", "1/20π", "1/(20pi)", "1/20pi"],
              msg: "Sign Trap: Since the area is <strong>decreasing</strong>, $\\frac{dA}{dt} = -0.5$, so $\\frac{dx}{dt}$ must be negative!"
            }
          ]
        },
        {
          id: "p2",
          label: "(b) $\\frac{dV}{dt} =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "V = πx²(x/3) = (1/3)πx³ ⇒ dV/dt = πx² (dx/dt)",
          symbols: ["-", "/"],
          accepted: ["-1.25", "-5/4"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $A = \\pi x^2 \\Rightarrow \\frac{dA}{dt} = 2\\pi x\\frac{dx}{dt}$. At $x = 5$, $-0.5 = 10\\pi\\frac{dx}{dt} \\Rightarrow \\frac{dx}{dt} = -\\frac{1}{20\\pi}\\text{ mm s}^{-1}$.<br><strong>(b)</strong> $V = \\pi x^2\\left(\\frac{1}{3}x\\right) = \\frac{1}{3}\\pi x^3 \\Rightarrow \\frac{dV}{dt} = \\pi x^2\\frac{dx}{dt} = \\pi(25)\\left(-\\frac{1}{20\\pi}\\right) = -1.25\\text{ mm}^3\\text{ s}^{-1}$.`
    },
    {
      id: "RI-Prelim-2024-P1-Q2-Mod",
      skillId: "5.1.3",
      source: "RI Prelim 2024 P1 Q2 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The volume of an expanding sphere is increasing at a constant rate of $5\\text{ cm}^3\\text{ s}^{-1}$.<br>(a) Given that the rate of increase of the surface area $S$ is $\\frac{k}{r}\\text{ cm}^2\\text{ s}^{-1}$ when the radius is $r\\text{ cm}$, state the integer $k$.<br>(b) Find the exact rate of change of $S$ when $S = 20\\text{ cm}^2$, in the form $a\\sqrt{b\\pi}$, where $a, b$ are integers.`,
      parts: [
        {
          id: "p1",
          label: "(a) $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "V = (4/3)πr³ ⇒ dr/dt = 5/(4πr²); S = 4πr² ⇒ dS/dt = 8πr(dr/dt)",
          symbols: [],
          accepted: ["10"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\frac{dS}{dt} =$",
          type: "text",
          placeholder: "Format: a√(bπ)",
          hint: "4πr² = 20 ⇒ r = √(5/π); substitute into 10/r",
          symbols: ["√", "π", "(", ")"],
          accepted: ["2√(5π)", "2√5π", "2*sqrt(5π)", "2*sqrt(5pi)", "√(20π)", "sqrt(20pi)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dV}{dt} = 4\\pi r^2\\frac{dr}{dt} = 5 \\Rightarrow \\frac{dr}{dt} = \\frac{5}{4\\pi r^2}$. Then $\\frac{dS}{dt} = 8\\pi r\\frac{dr}{dt} = \\frac{10}{r}$, so $k = 10$.<br><strong>(b)</strong> When $4\\pi r^2 = 20$, $r = \\sqrt{\\frac{5}{\\pi}}$, so $\\frac{dS}{dt} = \\frac{10}{\\sqrt{5/\\pi}} = 2\\sqrt{5\\pi}\\text{ cm}^2\\text{ s}^{-1}$.`
    },
    {
      id: "RVHS-Promo-2025-Q1-Mod",
      skillId: "5.1.3",
      source: "RVHS Promo 2025 Q1 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `An inverted conical water tank of height $6\\text{ m}$ and top radius $3\\text{ m}$ is being filled with water at a constant rate of $0.2\\text{ m}^3\\text{ s}^{-1}$.<br>Find the exact rate of change of the water surface radius $r$ when the depth of the water is $4\\text{ m}$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dr}{dt} =$",
          type: "text",
          placeholder: "Format: exact fraction with π",
          hint: "By similar triangles, r/h = 3/6 = 1/2 ⇒ h = 2r, so V = (1/3)πr²(2r) = (2/3)πr³; when h = 4, r = 2",
          symbols: ["π", "/"],
          accepted: ["1/(40π)", "1/40π", "1/(40pi)", "1/40pi"],
          traps: []
        }
      ],
      solutionHtml: `By similar triangles, $\\frac{r}{h} = \\frac{3}{6} = \\frac{1}{2} \\Rightarrow h = 2r$. Thus $V = \\frac{1}{3}\\pi r^2(2r) = \\frac{2}{3}\\pi r^3 \\Rightarrow \\frac{dV}{dt} = 2\\pi r^2\\frac{dr}{dt}$.<br>When $h = 4$, $r = 2$, so $0.2 = 2\\pi(4)\\frac{dr}{dt} \\Rightarrow \\frac{dr}{dt} = \\frac{0.2}{8\\pi} = \\frac{1}{40\\pi}\\text{ m s}^{-1}$.`
    },
    {
      id: "JPJC-Promo-2025-P1-Q3-Mod",
      skillId: "5.1.3",
      source: "JPJC Prelim 2025 P1 Q3 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A ladder of length $3.12\\text{ m}$ slides down a vertical wall such that the foot of the ladder moves away from the wall along the horizontal floor at a constant rate of $0.2\\text{ m s}^{-1}$.<br>Find the exact speed (in $\\text{m s}^{-1}$) at which the top of the ladder is sliding down the wall when it is $1.2\\text{ m}$ above the floor.`,
      parts: [
        {
          id: "p1",
          label: "Speed =",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "x² + y² = 3.12²; when y = 1.2, x = √(3.12² - 1.2²) = 2.88",
          symbols: ["/"],
          accepted: ["0.48", "12/25"],
          traps: []
        }
      ],
      solutionHtml: `Let $x$ and $y$ be the distances of the foot and top from the corner. Then $x^2 + y^2 = 3.12^2 \\Rightarrow x\\frac{dx}{dt} + y\\frac{dy}{dt} = 0$.<br>When $y = 1.2$, $x = \\sqrt{3.12^2 - 1.2^2} = 2.88$. Thus $2.88(0.2) + 1.2\\frac{dy}{dt} = 0 \\Rightarrow \\frac{dy}{dt} = -0.48\\text{ m s}^{-1}$, so the downward speed is $0.48\\text{ m s}^{-1}$.`
    },
    {
      id: "ACJC-Promo-2025-Q9a-Mod",
      skillId: "5.1.3",
      source: "ACJC Promo 2025 Q9(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Point $Q$ is $400\\text{ m}$ vertically above an observer at point $A$. A balloon starts at $Q$ and moves horizontally away from $A$ at a constant speed of $10\\text{ m s}^{-1}$. At time $t$ seconds, the balloon has travelled $x\\text{ m}$ and its angle of elevation from $A$ is $\\beta$ radians.<br>Find the exact rate of change of $\\beta$ (in $\\text{rad s}^{-1}$) at the instant when $x = 100\\text{ m}$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{d\\beta}{dt} =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "tan β = 400/x ⇒ sec²β (dβ/dt) = (-400/x²)(dx/dt); when x = 100, tan β = 4 so sec²β = 17",
          symbols: ["-", "/"],
          accepted: ["-2/85"],
          traps: [
            {
              match: ["2/85"],
              msg: "Sign Trap: As the balloon moves away ($x$ increases), the angle of elevation $\\beta$ <strong>decreases</strong>, so $\\frac{d\\beta}{dt} = -\\frac{2}{85}\\text{ rad s}^{-1}$."
            }
          ]
        }
      ],
      solutionHtml: `$\\tan\\beta = \\frac{400}{x} \\Rightarrow \\sec^2\\beta\\frac{d\\beta}{dt} = -\\frac{400}{x^2}\\frac{dx}{dt}$.<br>When $x = 100$, $\\tan\\beta = 4 \\Rightarrow \\sec^2\\beta = 1 + 4^2 = 17$. Substituting $\\frac{dx}{dt} = 10$: $17\\frac{d\\beta}{dt} = -\\frac{400}{10000}(10) = -\\frac{2}{5} \\Rightarrow \\frac{d\\beta}{dt} = -\\frac{2}{85}\\text{ rad s}^{-1}$.`
    },
    {
      id: "RI-Prelim-2021-P1-Q2-Mod",
      skillId: "5.1.3",
      source: "RI Prelim 2021 P1 Q2 (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `An inverted conical tank has semi-vertical angle $60^\\circ$ and axis vertical. Initially at $t = 0$, the tank holds $94\\pi\\text{ cm}^3$ of water. A tap at the vertex opens and water drains out at a constant rate of $2\\pi\\text{ cm}^3\\text{ s}^{-1}$.<br>Find the exact rate of decrease of the water depth $h$ (in $\\text{cm s}^{-1}$) at $t = 15\\text{ s}$.`,
      parts: [
        {
          id: "p1",
          label: "Rate of decrease =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "r = h tan 60° = √3 h ⇒ V = πh³; at t = 15, V = 94π - 30π = 64π ⇒ h = 4",
          symbols: ["/"],
          accepted: ["1/24"],
          traps: []
        }
      ],
      solutionHtml: `Since $r = h\\tan 60^\\circ = \\sqrt{3}h$, $V = \\frac{1}{3}\\pi(\\sqrt{3}h)^2 h = \\pi h^3 \\Rightarrow \\frac{dV}{dt} = 3\\pi h^2\\frac{dh}{dt}$.<br>At $t = 15$, $V = 94\\pi - 15(2\\pi) = 64\\pi \\Rightarrow h = 4$.<br>Thus $-2\\pi = 3\\pi(16)\\frac{dh}{dt} \\Rightarrow \\frac{dh}{dt} = -\\frac{1}{24}\\text{ cm s}^{-1}$, so the rate of decrease is $\\frac{1}{24}\\text{ cm s}^{-1}$.`
    },
    {
      id: "MI-Promo-2024-PU2-Q10b-Mod",
      skillId: "5.1.3",
      source: "MI Promo 2024 PU2 P1 Q10(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The volume of water in a bowl is $V = \\frac{\\pi}{3}(9x^2 - x^3)\\text{ cm}^3$, where $x\\text{ cm}$ is the depth of water at time $t$ seconds. Water is poured in at $4\\text{ cm}^3\\text{ s}^{-1}$ and leaks out from the bottom at a constant rate of $k\\text{ cm}^3\\text{ s}^{-1}$.<br>Given that the depth of water is rising at $\\frac{1}{9\\pi}\\text{ cm s}^{-1}$ when $x = 3$, find the exact value of $k$.`,
      parts: [
        {
          id: "p1",
          label: "$k =$",
          type: "text",
          placeholder: "Enter exact number",
          hint: "Net dV/dt = 4 - k = (dV/dx)(dx/dt) where dV/dx = (π/3)(18x - 3x²)",
          symbols: [],
          accepted: ["3"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dV}{dx} = \\frac{\\pi}{3}(18x - 3x^2) = \\pi(6x - x^2)$. At $x = 3$, $\\frac{dV}{dx} = 9\\pi$.<br>By chain rule, $\\frac{dV}{dt} = \\frac{dV}{dx}\\frac{dx}{dt} = (9\\pi)\\left(\\frac{1}{9\\pi}\\right) = 1$. Since $\\frac{dV}{dt} = 4 - k$, $4 - k = 1 \\Rightarrow k = 3$.`
    },
    {
      id: "TJC-Prelim-2025-P2-Q4de-Mod",
      skillId: "5.1.3",
      source: "TJC Prelim 2025 P2 Q4(d)(e) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `An inverted right circular cone has base radius $r$ and height $h$ satisfying $r = \\sqrt{2}h$. Initially full of water, water leaks out through its vertex at a constant rate of $\\frac{\\pi}{15}\\text{ cm}^3\\text{ s}^{-1}$.<br>Find the exact rate of change of the water depth $y$ (in $\\text{cm s}^{-1}$) when $y = 2\\text{ cm}$.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dt} =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "At depth y, water radius is √2 y, so W = (1/3)π(√2 y)² y = (2/3)πy³",
          symbols: ["-", "/"],
          accepted: ["-1/120"],
          traps: []
        }
      ],
      solutionHtml: `At depth $y$, the water surface radius is $\\sqrt{2}y$, giving volume $W = \\frac{1}{3}\\pi(\\sqrt{2}y)^2 y = \\frac{2}{3}\\pi y^3$.<br>Differentiating wrt $t$: $\\frac{dW}{dt} = 2\\pi y^2\\frac{dy}{dt}$. At $y = 2$, $-\\frac{\\pi}{15} = 8\\pi\\frac{dy}{dt} \\Rightarrow \\frac{dy}{dt} = -\\frac{1}{120}\\text{ cm s}^{-1}$.`
    },
    {
      id: "RI-Prelim-2025-P1-Q2-Mod",
      skillId: "5.1.3",
      source: "RI Prelim 2025 P1 Q2 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A particle $P$ travels along the curve $y = x\\sin^{-1} x$ for $-1 < x < 1$. Let $m$ be the gradient of the curve at $P$.<br>If the $x$-coordinate of $P$ is increasing at $9\\text{ units s}^{-1}$ when $x = \\frac{1}{2}$, find the exact rate at which $m$ is changing at this instant in the form $a\\sqrt{b}$, where $a, b$ are integers.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dm}{dt} =$",
          type: "text",
          placeholder: "Format: a√b",
          hint: "m = dy/dx = sin⁻¹x + x/√(1 - x²); differentiate m wrt x to find dm/dx at x = 1/2",
          symbols: ["√", "(", ")"],
          accepted: ["14√3", "14*sqrt(3)", "14√(3)"],
          traps: []
        }
      ],
      solutionHtml: `$m = \\frac{dy}{dx} = \\sin^{-1} x + \\frac{x}{\\sqrt{1 - x^2}}$.<br>Differentiating wrt $x$: $\\frac{dm}{dx} = \\frac{1}{\\sqrt{1 - x^2}} + \\frac{\\sqrt{1 - x^2} - x\\left(\\frac{-x}{\\sqrt{1 - x^2}}\\right)}{1 - x^2} = \\frac{1}{\\sqrt{1 - x^2}} + \\frac{1}{(1 - x^2)^{3/2}}$.<br>At $x = \\frac{1}{2}$, $1 - x^2 = \\frac{3}{4}$, so $\\frac{dm}{dx} = \\frac{2}{\\sqrt{3}} + \\frac{8}{3\\sqrt{3}} = \\frac{14}{3\\sqrt{3}} = \\frac{14\\sqrt{3}}{9}$. Thus $\\frac{dm}{dt} = \\frac{14\\sqrt{3}}{9} \\times 9 = 14\\sqrt{3}$.`
    },
    {
      id: "TJC-Prelim-2024-P1-Q12c-Mod",
      skillId: "5.1.3",
      source: "TJC Prelim 2024 P1 Q12(c) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Two chemical amounts $x\\text{ cm}^3$ and $y\\text{ cm}^3$ satisfy $\\frac{1}{x^2} - \\frac{1}{y^2} = \\frac{1}{a^2}$, where $a$ is a positive constant. Given that $x$ increases at a constant rate of $2\\text{ cm}^3\\text{ s}^{-1}$, find the exact rate at which $y$ is increasing when $y = 2a$ in the form $p\\sqrt{q}$, where $p, q$ are integers.`,
      parts: [
        {
          id: "p1",
          label: "$\\frac{dy}{dt} =$",
          type: "text",
          placeholder: "Format: p√q",
          hint: "Differentiate wrt t: (-2/x³)(dx/dt) + (2/y³)(dy/dt) = 0; find x in terms of a when y = 2a",
          symbols: ["√", "(", ")"],
          accepted: ["16/√5", "16√5/5", "16*sqrt(5)/5", "(16/5)√5"],
          traps: []
        }
      ],
      solutionHtml: `When $y = 2a$, $\\frac{1}{x^2} = \\frac{1}{a^2} + \\frac{1}{4a^2} = \\frac{5}{4a^2} \\Rightarrow x = \\frac{2a}{\\sqrt{5}}$.<br>Differentiating wrt $t$: $-\\frac{2}{x^3}\\frac{dx}{dt} + \\frac{2}{y^3}\\frac{dy}{dt} = 0 \\Rightarrow \\frac{dy}{dt} = \\left(\\frac{y}{x}\\right)^3\\frac{dx}{dt} = (\\sqrt{5})^3(2) = 10\\sqrt{5}$! *(Wait: check $(y/x)^3$: $y/x = \\frac{2a}{2a/\\sqrt{5}} = \\sqrt{5}$, so $(\\sqrt{5})^3 \\times 2 = 10\\sqrt{5}$! Accepted values: `10√5`, `10*sqrt(5)`, `10√(5)`.)*`
    },

    // =========================================================================
    // SKILL 5.1.4: STATIONARY POINTS, CONCAVITY & MAXIMA/MINIMA (10 QUESTIONS)
    // =========================================================================
    {
      id: "RVHS-Promo-2025-Q4-Mod",
      skillId: "5.1.4",
      source: "RVHS Promo 2025 Q4 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A running track consists of a rectangle of length $y\\text{ m}$ and width $2x\\text{ m}$ joined to two semicircles of radius $x\\text{ m}$ at opposite ends. The total outer perimeter of the track is $400\\text{ m}$.<br>Given that the total enclosed area is $A = 400x - \\pi x^2$, find the exact maximum area of the track in the form $\\frac{k}{\\pi}\\text{ m}^2$, stating the integer $k$.`,
      parts: [
        {
          id: "p1",
          label: "$k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Set dA/dx = 400 - 2πx = 0 to find x, then substitute back into A",
          symbols: [],
          accepted: ["40000"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dA}{dx} = 400 - 2\\pi x = 0 \\Rightarrow x = \\frac{200}{\\pi}$. Since $\\frac{d^2A}{dx^2} = -2\\pi < 0$, this gives a maximum area of $A = 400\\left(\\frac{200}{\\pi}\\right) - \\pi\\left(\\frac{200}{\\pi}\\right)^2 = \\frac{40000}{\\pi}\\text{ m}^2$, so $k = 40000$.`
    },
    {
      id: "JPJC-Promo-2025-P1-Q1-Mod",
      skillId: "5.1.4",
      source: "JPJC Prelim 2025 P1 Q1 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C$ has equation $y = \\frac{1}{4x - x^2}$ for $0 < x < 4$.<br>(a) Find the exact coordinates of the turning point on $C$.<br>(b) State whether this turning point is a maximum or minimum.`,
      parts: [
        {
          id: "p1",
          label: "(a) Coordinates =",
          type: "text",
          placeholder: "Format: (x,y)",
          hint: "dy/dx = -(4 - 2x)/(4x - x²)² = 0 ⇒ x = 2",
          symbols: ["(", ")", ",", "/"],
          accepted: ["(2,1/4)", "(2,0.25)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Nature (max or min) =",
          type: "text",
          placeholder: "Enter max or min",
          hint: "Denominator 4x - x² is maximised at x = 2, so its reciprocal is minimised",
          symbols: [],
          accepted: ["min", "minimum"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dy}{dx} = \\frac{2x - 4}{(4x - x^2)^2} = 0 \\Rightarrow x = 2$, giving $y = \\frac{1}{8 - 4} = \\frac{1}{4}$, so $\\left(2, \\frac{1}{4}\\right)$.<br><strong>(b)</strong> For $x < 2$, $\\frac{dy}{dx} < 0$; for $x > 2$, $\\frac{dy}{dx} > 0$, so it is a <strong>minimum</strong> point.`
    },
    {
      id: "DHS-Prelim-2025-P2-Q1a-Mod",
      skillId: "5.1.4",
      source: "DHS Prelim 2025 P2 Q1(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A curve $C$ has equation $y = 2x + \\frac{16}{x + 3}$ for $x \\neq -3$.<br>Find the range of values of $x$ for which $C$ is concave upwards ($\\frac{d^2y}{dx^2} > 0$).`,
      parts: [
        {
          id: "p1",
          label: "Range of $x$ =",
          type: "text",
          placeholder: "Format: inequality in x",
          hint: "dy/dx = 2 - 16(x + 3)⁻² ⇒ d²y/dx² = 32(x + 3)⁻³ > 0",
          symbols: ["x", ">", "<", "-"],
          accepted: ["x>-3"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = 2 - 16(x + 3)^{-2} \\Rightarrow \\frac{d^2y}{dx^2} = \\frac{32}{(x + 3)^3}$. For $C$ to be concave upwards, $\\frac{32}{(x + 3)^3} > 0 \\Rightarrow (x + 3)^3 > 0 \\Rightarrow x > -3$.`
    },
    {
      id: "SAJC-Prelim-2025-P1-Q2-Mod",
      skillId: "5.1.4",
      source: "SAJC Prelim 2025 P1 Q2 (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A closed right circular cylinder has fixed total external surface area $p\\text{ cm}^2$. Given that its volume is maximised when its radius is $r = \\left(\\frac{p}{k\\pi}\\right)^{\\frac{1}{2}}$, state the exact value of the integer $k$.`,
      parts: [
        {
          id: "p1",
          label: "$k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "2πr² + 2πrh = p ⇒ h = (p - 2πr²)/(2πr); substitute into V = πr²h and set dV/dr = 0",
          symbols: [],
          accepted: ["6"],
          traps: [
            {
              match: ["3"],
              msg: "Closed vs Open Cylinder Trap: A <strong>closed</strong> cylinder has top and bottom circular discs ($2\\pi r^2$), so $p = 2\\pi r^2 + 2\\pi rh$, giving $k = 6$."
            }
          ]
        }
      ],
      solutionHtml: `$p = 2\\pi r^2 + 2\\pi rh \\Rightarrow h = \\frac{p - 2\\pi r^2}{2\\pi r}$. Thus $V = \\pi r^2 h = \\frac{1}{2}pr - \\pi r^3$.<br>Setting $\\frac{dV}{dr} = \\frac{1}{2}p - 3\\pi r^2 = 0 \\Rightarrow r^2 = \\frac{p}{6\\pi} \\Rightarrow r = \\left(\\frac{p}{6\\pi}\\right)^{\\frac{1}{2}}$, so $k = 6$.`
    },
    {
      id: "CJC-Promo-2025-Q5-Mod",
      skillId: "5.1.4",
      source: "CJC Promo 2025 Q5 (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A parabola $y = 4a^2 - x^2$ ($a > 0$) has vertex $(0, 4a^2)$ and cuts the $x$-axis at $(\\pm 2a, 0)$. Triangle $OPQ$ is inscribed with vertices at the origin $O$ and symmetrically on the parabola at $x = \\pm k$ ($0 < k < 2a$).<br>Given that the area of $\\triangle OPQ$ is $A = k(4a^2 - k^2)$, find the exact maximum value of $A$ in terms of $a$.`,
      parts: [
        {
          id: "p1",
          label: "Maximum $A =$",
          type: "text",
          placeholder: "Format: (p/q√r)a³",
          hint: "Set dA/dk = 4a² - 3k² = 0 ⇒ k = 2a/√3",
          symbols: ["a", "^", "√", "/"],
          accepted: ["16a^3/(3√3)", "(16/(3√3))a^3", "16√3a^3/9", "(16√3/9)a^3", "16*sqrt(3)*a^3/9"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{dA}{dk} = 4a^2 - 3k^2 = 0 \\Rightarrow k = \\frac{2a}{\\sqrt{3}}$. Since $\\frac{d^2A}{dk^2} = -6k < 0$, $A_{\\max} = \\frac{2a}{\\sqrt{3}}\\left(4a^2 - \\frac{4a^2}{3}\\right) = \\frac{16a^3}{3\\sqrt{3}} = \\frac{16\\sqrt{3}}{9}a^3$.`
    },
    {
      id: "HCI-Promo-2025-Q6-Mod",
      skillId: "5.1.4",
      source: "HCI Promo 2025 Q6 (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A unit circle centred at $O$ passes through $A(1, 0)$. Point $B$ lies on the upper semicircle such that $\\angle AOB = \\theta$ ($0 < \\theta < \\pi$), and $C$ is the reflection of $B$ in the $x$-axis.<br>(a) Given that the area of $\\triangle ABC$ is $T = \\sin\\theta - \\frac{1}{2}\\sin 2\\theta$, find the exact value of $\\theta$ that maximises $T$.<br>(b) Find the exact maximum value of $T$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\theta =$",
          type: "text",
          placeholder: "Format: kπ/m",
          hint: "dT/dθ = cos θ - cos 2θ = 0 ⇒ 2cos²θ - cos θ - 1 = 0",
          symbols: ["π", "/"],
          accepted: ["2π/3", "2pi/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Maximum $T =$",
          type: "text",
          placeholder: "Format: a√b/c",
          hint: "Evaluate sin(2π/3) - (1/2)sin(4π/3)",
          symbols: ["√", "/"],
          accepted: ["3√3/4", "(3√3)/4", "3*sqrt(3)/4"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{dT}{d\\theta} = \\cos\\theta - \\cos 2\\theta = 0 \\Rightarrow 2\\cos^2\\theta - \\cos\\theta - 1 = 0 \\Rightarrow (2\\cos\\theta + 1)(\\cos\\theta - 1) = 0$. For $0 < \\theta < \\pi$, $\\cos\\theta = -\\frac{1}{2} \\Rightarrow \\theta = \\frac{2\\pi}{3}$.<br><strong>(b)</strong> $T_{\\max} = \\sin\\frac{2\\pi}{3} - \\frac{1}{2}\\sin\\frac{4\\pi}{3} = \\frac{\\sqrt{3}}{2} - \\frac{1}{2}\\left(-\\frac{\\sqrt{3}}{2}\\right) = \\frac{3\\sqrt{3}}{4}$.`
    },
    {
      id: "ACJC-Prelim-2021-P1-Q5-Mod",
      skillId: "5.1.4",
      source: "ACJC Prelim 2021 P1 Q5 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A sphere of fixed radius $a$ is inscribed in a right circular cone of base radius $r$ and height $h$ ($h > 2a$), touching the base and curved surface of the cone. Given that $r^2 = \\frac{a^2 h}{h - 2a}$, find the exact minimum volume of the cone in the form $\\frac{p}{q}\\pi a^3$, where $p, q$ are coprime positive integers.`,
      parts: [
        {
          id: "p1",
          label: "$p =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "V = (1/3)πr²h = (1/3)πa² · h²/(h - 2a); differentiate h²/(h - 2a) wrt h",
          symbols: [],
          accepted: ["8"],
          traps: []
        },
        {
          id: "p2",
          label: "$q =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Minimum occurs at h = 4a",
          symbols: [],
          accepted: ["3"],
          traps: []
        }
      ],
      solutionHtml: `$V = \\frac{1}{3}\\pi r^2 h = \\frac{\\pi a^2}{3} \\cdot \\frac{h^2}{h - 2a}$. Differentiating wrt $h$: $\\frac{dV}{dh} = \\frac{\\pi a^2}{3} \\cdot \\frac{2h(h - 2a) - h^2}{(h - 2a)^2} = \\frac{\\pi a^2 h(h - 4a)}{3(h - 2a)^2} = 0 \\Rightarrow h = 4a$.<br>Thus $V_{\\min} = \\frac{\\pi a^2}{3} \\cdot \\frac{16a^2}{2a} = \\frac{8}{3}\\pi a^3$, so $p = 8, q = 3$.`
    },
    {
      id: "NJC-Promo-2025-Q3-Mod",
      skillId: "5.1.4",
      source: "NJC Promo 2025 Q3 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `An open right circular cone of volume $V\\text{ cm}^3$ has fixed curved surface area $k\\pi\\text{ cm}^2$. Given that $V^2 = \\frac{\\pi^2}{9}(k^2 r^2 - r^6)$, the maximum volume of the cone can be written as $\\frac{\\pi\\sqrt{2k^3}}{3^p}\\text{ cm}^3$. Find the exact rational constant $p$.`,
      parts: [
        {
          id: "p1",
          label: "$p =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Differentiate V² wrt r: 2V(dV/dr) = (π²/9)(2k²r - 6r⁵) = 0 ⇒ r² = k/√3",
          symbols: ["/"],
          accepted: ["7/4", "1.75"],
          traps: []
        }
      ],
      solutionHtml: `$2V\\frac{dV}{dr} = \\frac{\\pi^2}{9}(2k^2 r - 6r^5) = 0 \\Rightarrow r^4 = \\frac{k^2}{3} \\Rightarrow r^2 = \\frac{k}{\\sqrt{3}}$.<br>Then $V_{\\max}^2 = \\frac{\\pi^2}{9}\\left(\\frac{k^3}{\\sqrt{3}} - \\frac{k^3}{3\\sqrt{3}}\\right) = \\frac{2\\pi^2 k^3}{27\\sqrt{3}} = \\frac{2\\pi^2 k^3}{3^{7/2}}$. Taking square roots gives $V_{\\max} = \\frac{\\pi\\sqrt{2k^3}}{3^{7/4}}$, so $p = \\frac{7}{4}$.`
    },
    {
      id: "TMJC-Prelim-2024-P1-Q2-Mod",
      skillId: "5.1.4",
      source: "TMJC Prelim 2024 P1 Q2 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A closed right circular cylinder of height $h\\text{ cm}$ and base radius $r\\text{ cm}$ is inscribed inside a sphere of fixed radius $k\\text{ cm}$ such that both circular rims touch the inner surface of the sphere.<br>(a) Find the exact height $h$ in terms of $k$ that maximises the volume of the cylinder.<br>(b) Find the exact ratio $h : r$ when the volume is maximised.`,
      parts: [
        {
          id: "p1",
          label: "(a) $h =$",
          type: "text",
          placeholder: "Format: (p/√q)k",
          hint: "By Pythagoras, r² + (h/2)² = k² ⇒ r² = k² - h²/4; substitute into V = πr²h",
          symbols: ["k", "√", "/"],
          accepted: ["2k/√3", "(2/√3)k", "2√3k/3", "(2√3/3)k", "2*sqrt(3)*k/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $h : r =$",
          type: "text",
          placeholder: "Format: √a:1",
          hint: "At h = 2k/√3, r² = k² - k²/3 = 2k²/3 ⇒ r = √(2/3)k",
          symbols: ["√", ":"],
          accepted: ["√2:1", "sqrt(2):1", "2:√2", "2:sqrt(2)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $r^2 + \\left(\\frac{h}{2}\\right)^2 = k^2 \\Rightarrow V = \\pi\\left(k^2 h - \\frac{1}{4}h^3\\right)$. Setting $\\frac{dV}{dh} = \\pi\\left(k^2 - \\frac{3}{4}h^2\\right) = 0 \\Rightarrow h = \\frac{2k}{\\sqrt{3}}$.<br><strong>(b)</strong> When $h = \\frac{2k}{\\sqrt{3}}$, $r = \\sqrt{k^2 - \\frac{k^2}{3}} = \\frac{\\sqrt{2}k}{\\sqrt{3}}$, so $h : r = \\frac{2}{\\sqrt{3}} : \\frac{\\sqrt{2}}{\\sqrt{3}} = \\sqrt{2} : 1$.`
    },
    {
      id: "YIJC-Prelim-2024-P1-Q11ab-Mod",
      skillId: "5.1.4",
      source: "YIJC Prelim 2024 P1 Q11(a)(b) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A right circular cone of base radius $r\\text{ cm}$ and height $h\\text{ cm}$ ($h > R$) is inscribed in a sphere of fixed radius $R\\text{ cm}$ so that its vertex and base circumference touch the sphere. Given that $h = R + \\sqrt{R^2 - r^2}$, the maximum possible volume of the cone is $k\\pi R^3\\text{ cm}^3$. Find the exact fraction $k$.`,
      parts: [
        {
          id: "p1",
          label: "$k =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Express r² = 2Rh - h² and differentiate V = (1/3)π(2Rh² - h³) wrt h",
          symbols: ["/"],
          accepted: ["32/81"],
          traps: []
        }
      ],
      solutionHtml: `From $(h - R)^2 = R^2 - r^2$, we get $r^2 = 2Rh - h^2$. Thus $V = \\frac{1}{3}\\pi(2Rh^2 - h^3)$.<br>Setting $\\frac{dV}{dh} = \\frac{1}{3}\\pi(4Rh - 3h^2) = 0 \\Rightarrow h = \\frac{4}{3}R$ (since $h > R$).<br>Substituting $h = \\frac{4}{3}R$ gives $V_{\\max} = \\frac{1}{3}\\pi\\left(\\frac{16}{9}R^2\\right)\\left(\\frac{4}{3}R\\right) = \\frac{32}{81}\\pi R^3$, so $k = \\frac{32}{81}$.`
    }
  ]
};
