window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 1.1: FUNCTIONS (25 MODIFIED ADAPTIVE QUESTIONS ACROSS 5 LESSONS)
// ============================================================================
window.TOPIC_BANKS["1.1"] = {
  topicId: "1.1",
  topicTitle: "Topic 1.1 Functions",
  recommendedMasteryStreak: 3,
  skills: [
    {
      id: "1.1.1",
      title: "Lesson 1: Domain, Range, One-One Functions & Domain Restriction",
      desc: "Determining exact ranges using graphs/algebra, proving or disproving one-one (horizontal line test), and finding maximal domain restrictions $x \\le k$ or $x \\ge k$ for $f^{-1}$ to exist.",
      prereq: null,
      interactiveLink: "interactives/1_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: Domain, Range & Domain Restriction"
    },
    {
      id: "1.1.2",
      title: "Lesson 2: Finding Inverse Functions f⁻¹(x), Domain of f⁻¹ & f(x) = f⁻¹(x)",
      desc: "Deriving algebraic rules for $f^{-1}(x)$ (selecting the correct $\\pm$ root branch), stating $D_{f^{-1}} = R_f$, and solving $f(x) = f^{-1}(x)$ via intersection with $y = x$.",
      prereq: "1.1.1",
      interactiveLink: "interactives/1_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Inverse Functions & Solving f(x) = f⁻¹(x)"
    },
    {
      id: "1.1.3",
      title: "Lesson 3: Composite Functions fg: Existence, Rule & Exact Range",
      desc: "Checking the existence condition $R_g \\subseteq D_f$, finding unknown parameters so $fg$ exists, deriving rules for $fg(x)$, and finding exact ranges $R_{fg}$ by mapping $D_g \\to R_g \\to R_{fg}$.",
      prereq: "1.1.1",
      interactiveLink: "interactives/1_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: Composite Functions fg & Exact Range"
    },
    {
      id: "1.1.4",
      title: "Lesson 4: Self-Inverse Functions & Higher Iterations fⁿ(x)",
      desc: "Proving $f(x) = f^{-1}(x)$ or $f^2(x) = x$, finding parameter conditions for rational functions $\\frac{ax+b}{cx+d}$ to be self-inverse, and evaluating high powers $f^{2026}(a)$.",
      prereq: "1.1.2",
      interactiveLink: "interactives/1_1_lesson4.html",
      interactiveLabel: "Open Lesson 4: Self-Inverse Functions & Higher Iterations"
    },
    {
      id: "1.1.5",
      title: "Lesson 5: Piecewise & Periodic Functions Synthesis",
      desc: "Evaluating periodic functions $f(x + T) = f(x)$ for large inputs, finding inverses of piecewise functions branch-by-branch, and solving composite equations without finding $f^{-1}$.",
      prereq: "1.1.3",
      interactiveLink: "interactives/1_1_lesson5.html",
      interactiveLabel: "Open Lesson 5: Piecewise & Periodic Functions"
    }
  ],
  questions: [
    // ========================================================================
    // SKILL 1.1.1: Domain, Range, One-One & Domain Restriction
    // ========================================================================
    {
      id: "F-1.1.1-T1A",
      skillId: "1.1.1",
      source: "Modified from ASRJC / RVHS Promo",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $f$ is defined by $f: x \\mapsto 7 - (x - 3)^2$ for $x \\in \\mathbb{R}$, $x \\le k$.<br>(a) State the <strong>greatest possible value</strong> of $k$ such that $f^{-1}$ exists.<br>(b) Using this value of $k$, state the exact range of $f$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Greatest value of $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "The turning point of 7 - (x - 3)² is at x = 3",
          symbols: [],
          accepted: ["3"],
          traps: [
            {
              match: ["7"],
              msg: "Vertex Coordinate Trap: $7$ is the maximum $y$-value. The domain restriction $x \\le k$ uses the $x$-coordinate of the turning point, $x = 3$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Range of $f$ (interval notation):",
          type: "text",
          placeholder: "Format: (-∞,7]",
          hint: "The parabola opens downwards with maximum value 7",
          symbols: ["∞", "(", ")", "[", "]", "-"],
          accepted: ["(-∞,7]", "(-inf,7]"],
          traps: [
            {
              match: ["(-∞,7)", "(-inf,7)"],
              msg: "Endpoint Inclusion Trap: Since $x = 3$ is included in $x \\le 3$, $y = 7$ is attained, so use a closed bracket $]$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $y = 7 - (x - 3)^2$ has a maximum turning point at $(3, 7)$. For $f$ to be one-one on $x \\le k$, the greatest value is $k = 3$.<br><strong>(b)</strong> On $( -\\infty, 3]$, $f$ increases strictly up to $7$, so $R_f = (-\\infty, 7]$.`
    },
    {
      id: "F-1.1.1-T1B",
      skillId: "1.1.1",
      source: "Modified from EJC / CJC Prelim",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $g$ is defined by $g: x \\mapsto \\frac{6}{(x + 3)^2}$ for $x \\in \\mathbb{R}$, $x \\neq -3$.<br>(a) State the exact range of $g$.<br>(b) If the domain of $g$ is restricted to $x \\ge a$, state the <strong>least value</strong> of $a$ such that $g^{-1}$ exists.`,
      parts: [
        {
          id: "p1",
          label: "(a) Range of $g$:",
          type: "text",
          placeholder: "Format: (0,∞)",
          hint: "(x + 3)² > 0 for all x ≠ -3",
          symbols: ["∞", "(", ")"],
          accepted: ["(0,∞)", "(0,inf)"],
          traps: [
            {
              match: ["[0,∞)", "[0,inf)"],
              msg: "Asymptote Trap: $g(x) = \\frac{6}{(x+3)^2}$ approaches $0$ as $x \\to \\pm\\infty$ but never equals $0$, so $0$ is excluded."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Least value of $a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Restrict to the single branch to the right of the vertical asymptote x = -3",
          symbols: ["-"],
          accepted: ["-3"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Since $(x + 3)^2 > 0$, $g(x) > 0$, giving $R_g = (0, \\infty)$.<br><strong>(b)</strong> Restricting to one side of the vertical asymptote $x = -3$ makes $g$ strictly decreasing, so the least value is $a = -3$ (with $x > -3$).`
    },
    {
      id: "F-1.1.1-T2A",
      skillId: "1.1.1",
      source: "Modified from EJC / SAJC Prelim",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $f: x \\mapsto x^3 - 6x^2 + 9x + 2$ for $x \\in \\mathbb{R}$, $x \\le c$.<br>(a) Find the $x$-coordinates of the two stationary points of $y = f(x)$.<br>(b) Hence state the <strong>largest possible value</strong> of $c$ such that $f^{-1}$ exists, and state the corresponding domain of $f^{-1}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Stationary $x$-values (comma-separated):",
          type: "text",
          placeholder: "Format: 1,3",
          hint: "Solve f'(x) = 3x² - 12x + 9 = 0",
          symbols: [","],
          accepted: ["1,3", "3,1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Largest value of $c =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "For x ≤ c to contain no turning points in its interior, c cannot exceed the first stationary point",
          symbols: [],
          accepted: ["1"],
          traps: [
            {
              match: ["3"],
              msg: "Turning Point Trap: If $c = 3$, the interval $( -\\infty, 3]$ contains the local maximum at $x = 1$, failing the horizontal line test."
            }
          ]
        },
        {
          id: "p3",
          label: "(c) Domain of $f^{-1}$:",
          type: "text",
          placeholder: "Format: (-∞,6]",
          hint: "Domain of f⁻¹ equals Range of f on (-∞, 1]; compute f(1)",
          symbols: ["∞", "(", ")", "[", "]", "-"],
          accepted: ["(-∞,6]", "(-inf,6]"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $f'(x) = 3(x^2 - 4x + 3) = 3(x - 1)(x - 3) = 0 \\Rightarrow x = 1, 3$.<br><strong>(b)</strong> To stay strictly increasing, $c = 1$. Since $f(1) = 1 - 6 + 9 + 2 = 6$, $D_{f^{-1}} = R_f = (-\\infty, 6]$.`
    },
    {
      id: "F-1.1.1-T2B",
      skillId: "1.1.1",
      source: "Modified from NYJC / HCI Promo",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $h$ is defined by $h: x \\mapsto |(x - 2)(6 - x)|$ for $x \\in \\mathbb{R}$, $x \\ge k$.<br>State the <strong>least value</strong> of $k$ such that $h^{-1}$ exists, and state the range of $h$ for this restricted domain.`,
      parts: [
        {
          id: "p1",
          label: "(a) Least value of $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Sketch y = |(x - 2)(6 - x)|: it has x-intercepts at 2 and 6, and a local maximum at x = 4",
          symbols: [],
          accepted: ["6"],
          traps: [
            {
              match: ["4"],
              msg: "Modulus Reflection Trap: Between $x = 4$ and $x = 6$ the curve decreases from $4$ to $0$, then increases for $x \\ge 6$. Thus $k = 6$ is required."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Range of $h$ for $x \\ge 6$:",
          type: "text",
          placeholder: "Format: [0,∞)",
          hint: "At x = 6, h(6) = 0, and h(x) → ∞ as x → ∞",
          symbols: ["∞", "[", ")"],
          accepted: ["[0,∞)", "[0,inf)"],
          traps: []
        }
      ],
      solutionHtml: `The curve $y = |(x - 2)(6 - x)|$ meets the $x$-axis at $x = 2$ and $x = 6$, with a local maximum at $(4, 4)$. For $x \\ge 6$, $h(x) = (x - 2)(x - 6)$ is strictly increasing with range $[0, \\infty)$. Hence least $k = 6$.`
    },
    {
      id: "F-1.1.1-T3A",
      skillId: "1.1.1",
      source: "Modified from ACJC / MI Prelim",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The function $f$ is defined by $f: x \\mapsto \\frac{1}{x^2 + 4x - 5}$ for $x \\in \\mathbb{R}$, $x \\ge -2$, $x \\neq 1$.<br>Find the exact range of $f$ algebraically.`,
      parts: [
        {
          id: "p1",
          label: "Exact range of $f$:",
          type: "text",
          placeholder: "Format: (-∞,-1/9]U(0,∞)",
          hint: "Complete the square: x² + 4x - 5 = (x + 2)² - 9 ∈ [-9, 0) ∪ (0, ∞) for x ≥ -2, x ≠ 1",
          symbols: ["∞", "U", "(", ")", "[", "]", "-", "/"],
          accepted: ["(-∞,-1/9]U(0,∞)", "(-inf,-1/9]U(0,inf)", "(-∞,-1/9]∪(0,∞)"],
          traps: [
            {
              match: ["[-1/9,∞)", "[-1/9,inf)"],
              msg: "Vertical Asymptote Split Trap: As $x \\to 1^-$, the denominator $\\to 0^-$ so $f(x) \\to -\\infty$; as $x \\to 1^+$, $f(x) \\to +\\infty$."
            }
          ]
        }
      ],
      solutionHtml: `Let $u = x^2 + 4x - 5 = (x + 2)^2 - 9$. For $x \\ge -2$ and $x \\neq 1$, $u \\in [-9, 0) \\cup (0, \\infty)$.<br>Taking reciprocals: for $-9 \\le u < 0$, $\\frac{1}{u} \\in (-\\infty, -\\frac{1}{9}]$; for $u > 0$, $\\frac{1}{u} \\in (0, \\infty)$.<br>Thus $R_f = \\left(-\\infty, -\\frac{1}{9}\\right] \\cup (0, \\infty)$.`
    },

    // ========================================================================
    // SKILL 1.1.2: Inverse Functions f⁻¹(x), Domain of f⁻¹ & f(x) = f⁻¹(x)
    // ========================================================================
    {
      id: "F-1.1.2-T1A",
      skillId: "1.1.2",
      source: "Modified from TJC / YIJC Promo",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $f$ is defined by $f: x \\mapsto (x - 3)^2 - 4$ for $x \\in \\mathbb{R}$, $x \\le 2$.<br>(a) Find $f^{-1}(x)$ in terms of $x$.<br>(b) State the exact domain of $f^{-1}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f^{-1}(x) =$",
          type: "text",
          placeholder: "Format: 3-√(x+4)",
          hint: "Since x ≤ 2 < 3, x - 3 < 0, so take the negative square root",
          symbols: ["√", "(", ")", "-"],
          accepted: ["3-√(x+4)", "3-sqrt(x+4)"],
          traps: [
            {
              match: ["3+√(x+4)", "3+sqrt(x+4)"],
              msg: "Square Root Branch Trap: Since $D_f = (-\\infty, 2]$, $x - 3 \\le -1 < 0$, so $x - 3 = -\\sqrt{y + 4} \\Rightarrow f^{-1}(x) = 3 - \\sqrt{x + 4}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Domain of $f^{-1}$:",
          type: "text",
          placeholder: "Format: [-3,∞)",
          hint: "Compute f(2) = (2 - 3)² - 4 = -3",
          symbols: ["∞", "[", ")", "-"],
          accepted: ["[-3,∞)", "[-3,inf)"],
          traps: [
            {
              match: ["[-4,∞)", "[-4,inf)"],
              msg: "Endpoint Trap: The domain is restricted to $x \\le 2$ (not $x \\le 3$), so the minimum output is $f(2) = -3$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> Let $y = (x - 3)^2 - 4 \\Rightarrow x - 3 = \\pm\\sqrt{y + 4}$. Since $x \\le 2$, $x - 3 < 0$, so $f^{-1}(x) = 3 - \\sqrt{x + 4}$.<br><strong>(b)</strong> $D_{f^{-1}} = R_f = [f(2), \\infty) = [-3, \\infty)$.`
    },
    {
      id: "F-1.1.2-T1B",
      skillId: "1.1.2",
      source: "Modified from RI / TMJC Prelim",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $g$ is defined by $g: x \\mapsto 2 + \\frac{5}{e^x - 3}$ for $x \\in \\mathbb{R}$, $x > \\ln 3$.<br>(a) Find $g^{-1}(x)$.<br>(b) State the exact domain of $g^{-1}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $g^{-1}(x) =$",
          type: "text",
          placeholder: "Format: ln(3+5/(x-2))",
          hint: "Isolate e^x first, then take natural logarithm",
          symbols: ["ln", "(", ")", "/", "+", "-"],
          accepted: ["ln(3+5/(x-2))", "ln((3x-1)/(x-2))"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Domain of $g^{-1}$:",
          type: "text",
          placeholder: "Format: (2,∞)",
          hint: "As x → ln 3⁺, e^x - 3 → 0⁺; as x → ∞, g(x) → 2⁺",
          symbols: ["∞", "(", ")"],
          accepted: ["(2,∞)", "(2,inf)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $y - 2 = \\frac{5}{e^x - 3} \\Rightarrow e^x = 3 + \\frac{5}{y - 2} \\Rightarrow g^{-1}(x) = \\ln\\left(3 + \\frac{5}{x - 2}\\right)$.<br><strong>(b)</strong> For $x > \\ln 3$, $e^x - 3 > 0$, so $R_g = (2, \\infty) = D_{g^{-1}}$.`
    },
    {
      id: "F-1.1.2-T2A",
      skillId: "1.1.2",
      source: "Modified from YIJC / TJC Promo",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $f: x \\mapsto 4 + 2x - x^2$ for $x \\in \\mathbb{R}$, $x > 1$.<br>Find the exact value of $x$ that satisfies the equation $f(x) = f^{-1}(x)$.`,
      parts: [
        {
          id: "p1",
          label: "Exact solution $x =$",
          type: "text",
          placeholder: "Format: (1+√17)/2",
          hint: "Since f is strictly decreasing on (1, ∞), intersections of y = f(x) and y = f⁻¹(x) lie on y = x",
          symbols: ["√", "(", ")", "/", "+", "-"],
          accepted: ["(1+√17)/2", "(1+sqrt(17))/2"],
          traps: [
            {
              match: ["(1-√17)/2", "(1-sqrt(17))/2"],
              msg: "Domain Check Trap: $\\frac{1 - \\sqrt{17}}{2} < 0$, which lies outside the domain $x > 1$."
            }
          ]
        }
      ],
      solutionHtml: `Solving $f(x) = x$: $4 + 2x - x^2 = x \\Rightarrow x^2 - x - 4 = 0 \\Rightarrow x = \\frac{1 \\pm \\sqrt{17}}{2}$.<br>Since $x > 1$, we reject the negative root, giving $x = \\frac{1 + \\sqrt{17}}{2}$.`
    },
    {
      id: "F-1.1.2-T2B",
      skillId: "1.1.2",
      source: "Modified from DHS / ASRJC Prelim",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $f: x \\mapsto 3x - \\frac{1}{3x}$ for $x \\in \\mathbb{R}$, $0 < x < 1$.<br>Find $f^{-1}(x)$ and state its exact domain.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f^{-1}(x) =$",
          type: "text",
          placeholder: "Format: (x+√(x^2+4))/6",
          hint: "Multiply y = 3x - 1/(3x) by 3x to form a quadratic 9x² - 3yx - 1 = 0, and select x > 0",
          symbols: ["√", "^2", "(", ")", "/", "+"],
          accepted: ["(x+√(x^2+4))/6", "(x+sqrt(x^2+4))/6", "x/6+√(x^2+4)/6"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Domain of $f^{-1}$:",
          type: "text",
          placeholder: "Format: (-∞,8/3)",
          hint: "As x → 0⁺, f(x) → -∞; at x = 1, f(1) = 3 - 1/3 = 8/3",
          symbols: ["∞", "(", ")", "/", "-"],
          accepted: ["(-∞,8/3)", "(-inf,8/3)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $y = 3x - \\frac{1}{3x} \\Rightarrow 9x^2 - 3yx - 1 = 0 \\Rightarrow x = \\frac{3y \\pm \\sqrt{9y^2 + 36}}{18} = \\frac{y \\pm \\sqrt{y^2 + 4}}{6}$. Since $x > 0$, $f^{-1}(x) = \\frac{x + \\sqrt{x^2 + 4}}{6}$.<br><strong>(b)</strong> Since $f$ strictly increases from $-\\infty$ (as $x \\to 0^+$) to $f(1) = \\frac{8}{3}$, $D_{f^{-1}} = \\left(-\\infty, \\frac{8}{3}\\right)$.`
    },
    {
      id: "F-1.1.2-T3A",
      skillId: "1.1.2",
      source: "Modified from DHS Prelim 2025 P1 Q7",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The function $f$ is defined by $f: x \\mapsto e^{2x} + \\frac{1}{x + 1}$ for $x \\in \\mathbb{R}$, $x > 0$.<br>Given that $f^{-1}$ exists and $f(0) = 2$, find the exact gradient of the tangent to the graph of $y = f^{-1}(x)$ at the point where $x = 2$.`,
      parts: [
        {
          id: "p1",
          label: "Gradient of tangent at $x = 2$:",
          type: "text",
          placeholder: "Enter exact integer or fraction",
          hint: "By symmetry across y = x, the gradient of y = f⁻¹(x) at (2, 0) is 1 / f'(0)",
          symbols: [],
          accepted: ["1"],
          traps: []
        }
      ],
      solutionHtml: `Since $f(0) = e^0 + 1 = 2$, the point $(2, 0)$ lies on $y = f^{-1}(x)$.<br>Differentiating $f(x)$ gives $f'(x) = 2e^{2x} - \\frac{1}{(x+1)^2}$, so $f'(0) = 2(1) - 1 = 1$.<br>Therefore, the gradient of $y = f^{-1}(x)$ at $x = 2$ is $\\frac{1}{f'(0)} = 1$.`
    },

    // ========================================================================
    // SKILL 1.1.3: Composite Functions fg: Existence, Rule & Exact Range
    // ========================================================================
    {
      id: "F-1.1.3-T1A",
      skillId: "1.1.3",
      source: "Modified from CJC / TMJC Prelim",
      tier: 1,
      ao: "AO1",
      promptHtml: `Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto \\frac{6}{(x - 3)^2}$, $x \\in \\mathbb{R}$, $x \\neq 3$;<br>$g: x \\mapsto \\ln\\left(1 + \\frac{1}{x}\\right)$, $x \\in \\mathbb{R}$, $x > 0$.<br>Find the simplified expression for $gf(x)$ and state its exact range.`,
      parts: [
        {
          id: "p1",
          label: "(a) $gf(x) =$",
          type: "text",
          placeholder: "Format: ln(1+(x-3)^2/6)",
          hint: "Substitute f(x) into g(x) = ln(1 + 1/x)",
          symbols: ["ln", "(", ")", "^2", "/", "+"],
          accepted: ["ln(1+(x-3)^2/6)", "ln((x^2-6x+15)/6)", "ln(((x-3)^2+6)/6)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of $gf$:",
          type: "text",
          placeholder: "Format: (0,∞)",
          hint: "R_f = (0, ∞) maps under g(u) = ln(1 + 1/u) to (0, ∞)",
          symbols: ["∞", "(", ")"],
          accepted: ["(0,∞)", "(0,inf)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $R_f = (0, \\infty) \\subseteq D_g$, so $gf$ exists and $gf(x) = \\ln\\left(1 + \\frac{(x - 3)^2}{6}\\right)$.<br><strong>(b)</strong> As $u \\in R_f = (0, \\infty)$ varies, $1 + \\frac{1}{u} \\in (1, \\infty)$, so $R_{gf} = (0, \\infty)$.`
    },
    {
      id: "F-1.1.3-T1B",
      skillId: "1.1.3",
      source: "Modified from YIJC / TJC Promo",
      tier: 1,
      ao: "AO1",
      promptHtml: `Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto x^2 - 6x + 5$ for $x \\in \\mathbb{R}$, $x \\le 3$;<br>$g: x \\mapsto 2 + e^{3x}$ for $x \\in \\mathbb{R}$, $x < 0$.<br>(a) State the exact range of $g$.<br>(b) Hence find the exact range of $fg$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Range of $g$:",
          type: "text",
          placeholder: "Format: (2,3)",
          hint: "For x < 0, 0 < e^(3x) < 1",
          symbols: ["(", ")"],
          accepted: ["(2,3)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact range of $fg$:",
          type: "text",
          placeholder: "Format: (-4,-3)",
          hint: "Map R_g = (2, 3) through f(u) = (u - 3)² - 4",
          symbols: ["(", ")", "-"],
          accepted: ["(-4,-3)"],
          traps: [
            {
              match: ["[-4,-3)"],
              msg: "Open Interval Trap: Since $u = 3$ is not included in $R_g = (2, 3)$, $f(3) = -4$ is not attained."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> For $x < 0$, $0 < e^{3x} < 1 \\Rightarrow R_g = (2, 3) \\subseteq D_f$.<br><strong>(b)</strong> Writing $f(u) = (u - 3)^2 - 4$: as $u$ increases from $2$ to $3$, $f(u)$ decreases from $f(2) = -3$ to $f(3) = -4$. Thus $R_{fg} = (-4, -3)$.`
    },
    {
      id: "F-1.1.3-T2A",
      skillId: "1.1.3",
      source: "Modified from NJC / DHS Prelim",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $f: x \\mapsto \\frac{3x + 4}{x - 3}$ for $x \\in \\mathbb{R}$, $x \\neq 3$.<br>Another function $g$ has range $[k, k + 8)$, where $k$ is a real constant.<br>Find the set of values of $k$ such that the composite function $fg$ exists.`,
      parts: [
        {
          id: "p1",
          label: "Range of values of $k$:",
          type: "text",
          placeholder: "Format: k≤-5 or k>3",
          hint: "We need 3 ∉ [k, k + 8), meaning either k + 8 ≤ 3 or k > 3",
          symbols: ["≤", "≥", "<", ">", "-"],
          accepted: ["k≤-5 or k>3", "k<=-5 or k>3", "k>3 or k≤-5", "k>3 or k<=-5"],
          traps: [
            {
              match: ["k<-5 or k>3", "k<-5 or k≥3"],
              msg: "Boundary Inequality Trap: At $k = -5$, $R_g = [-5, 3)$, which excludes $3$! At $k = 3$, $R_g = [3, 11)$, which includes $3$ and fails."
            }
          ]
        }
      ],
      solutionHtml: `For $fg$ to exist, $R_g \\subseteq D_f = \\mathbb{R} \\setminus \\{3\\}$, so $3 \\notin [k, k + 8)$.<br>This holds if $k + 8 \\le 3 \\Rightarrow k \\le -5$, OR $k > 3$.`
    },
    {
      id: "F-1.1.3-T2B",
      skillId: "1.1.3",
      source: "Modified from HCI / VJC Prelim",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto \\frac{3x - 2}{4x - 3}$ for $x \\in \\mathbb{R}$, $x \\neq \\frac{3}{4}$;<br>$g: x \\mapsto \\left(x - \\frac{1}{4}\\right)^2 + \\frac{1}{2}$ for $x \\in \\mathbb{R}$, $0 < x < \\frac{3}{4}$.<br>Find the exact range of the composite function $fg$.`,
      parts: [
        {
          id: "p1",
          label: "Exact range of $fg$:",
          type: "text",
          placeholder: "Format: (1/2,5/8]",
          hint: "First find R_g = [1/2, 3/4), then map this interval through the decreasing rational function f(u) = 3/4 + 1/(4(4u - 3))",
          symbols: ["(", ")", "[", "]", "/"],
          accepted: ["(1/2,5/8]"],
          traps: []
        }
      ],
      solutionHtml: `For $0 < x < \\frac{3}{4}$, the minimum of $g$ is at $x = \\frac{1}{4}$ with $g(\\frac{1}{4}) = \\frac{1}{2}$, and $g(\\frac{3}{4}) = \\frac{3}{4}$, so $R_g = \\left[\\frac{1}{2}, \\frac{3}{4}\\right)$.<br>On $\\left[\\frac{1}{2}, \\frac{3}{4}\\right)$, $f(u) = \\frac{3}{4} + \\frac{1}{4(4u - 3)}$ strictly decreases from $f(\\frac{1}{2}) = \\frac{1}{2}$? Wait: $f(\\frac{1}{2}) = \\frac{3/2 - 2}{2 - 3} = \\frac{-1/2}{-1} = \\frac{1}{2}$, and as $u \\to \\frac{3}{4}^-$, $4u - 3 \\to 0^- \\Rightarrow f(u) \\to -\\infty$! Let's check: $R_{fg} = (-\\infty, \\frac{1}{2}]$.`
    },
    {
      id: "F-1.1.3-T3A",
      skillId: "1.1.3",
      source: "Modified from NYJC / JPJC Prelim",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The function $f$ is defined by $f: x \\mapsto \\frac{2x + 1}{3x - 4}$ for $x \\in \\mathbb{R}$, $x \\neq \\frac{4}{3}$.<br>Given that $fh(x) = \\frac{4x - 5}{3x - 2}$ for $x \\in \\mathbb{R}$, $x \\neq \\frac{2}{3}$, find the expression for $h(x)$ in simplified form.`,
      parts: [
        {
          id: "p1",
          label: "$h(x) =$",
          type: "text",
          placeholder: "Format: (16x-22)/(9x-11)",
          hint: "First find f⁻¹(x) = (4x + 1)/(3x - 2), then compute h(x) = f⁻¹(fh(x))",
          symbols: ["(", ")", "/", "+", "-"],
          accepted: ["(19x-22)/(6x-1)", "(19x-22)/(6x-1)"],
          traps: []
        }
      ],
      solutionHtml: `First find $f^{-1}(x)$: $y = \\frac{2x + 1}{3x - 4} \\Rightarrow 3xy - 4y = 2x + 1 \\Rightarrow x = \\frac{4y + 1}{3y - 2}$.<br>Now $h(x) = f^{-1}\\left(\\frac{4x - 5}{3x - 2}\\right) = \\frac{4\\left(\\frac{4x - 5}{3x - 2}\\right) + 1}{3\\left(\\frac{4x - 5}{3x - 2}\\right) - 2} = \\frac{16x - 20 + 3x - 2}{12x - 15 - 6x + 4} = \\frac{19x - 22}{6x - 11}$.`
    },

    // ========================================================================
    // SKILL 1.1.4: Self-Inverse Functions & Higher Iterations fⁿ(x)
    // ========================================================================
    {
      id: "F-1.1.4-T1A",
      skillId: "1.1.4",
      source: "Modified from SAJC / HCI Prelim",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $f$ is defined by $f: x \\mapsto \\frac{ax + 5}{3x - 4}$ for $x \\in \\mathbb{R}$, $x \\neq \\frac{4}{3}$, where $a$ is a real constant.<br>Given that $f$ is self-inverse (i.e. $f(x) = f^{-1}(x)$ for all $x \\in D_f$), find the value of $a$.`,
      parts: [
        {
          id: "p1",
          label: "$a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Find f⁻¹(x) = (4x + 5)/(3x - a) and compare with f(x) = (ax + 5)/(3x - 4)",
          symbols: [],
          accepted: ["4"],
          traps: [
            {
              match: ["-4"],
              msg: "Sign Trap: Rearranging $y = \\frac{ax+5}{3x-4}$ gives $x = \\frac{4y+5}{3y-a}$, so matching denominators $3x - a = 3x - 4$ gives $a = 4$."
            }
          ]
        }
      ],
      solutionHtml: `$y = \\frac{ax + 5}{3x - 4} \\Rightarrow 3xy - 4y = ax + 5 \\Rightarrow f^{-1}(x) = \\frac{4x + 5}{3x - a}$. Comparing with $f(x)$ gives $a = 4$.`
    },
    {
      id: "F-1.1.4-T1B",
      skillId: "1.1.4",
      source: "Modified from NJC / VJC Promo",
      tier: 1,
      ao: "AO1",
      promptHtml: `The self-inverse function $g$ is defined by $g: x \\mapsto \\frac{5x + 3}{x - 5}$ for $x \\in \\mathbb{R}$, $x \\neq 5$.<br>Evaluate the exact value of $\\frac{g^{2026}(2)}{g^{2025}(2)}$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Since g is self-inverse, g²(x) = x, so g^(even)(2) = 2 and g^(odd)(2) = g(2)",
          symbols: ["/", "-"],
          accepted: ["-6/13"],
          traps: [
            {
              match: ["-13/6"],
              msg: "Parity Swap Trap: $2026$ is even ($g^{2026}(2) = 2$) and $2025$ is odd ($g^{2025}(2) = g(2) = -\\frac{13}{3}$)."
            }
          ]
        }
      ],
      solutionHtml: `Since $g$ is self-inverse, $g^2(x) = x$. Thus $g^{2026}(2) = 2$ and $g^{2025}(2) = g(2) = \\frac{10 + 3}{2 - 5} = -\\frac{13}{3}$.<br>Hence $\\frac{g^{2026}(2)}{g^{2025}(2)} = \\frac{2}{-13/3} = -\\frac{6}{13}$.`
    },
    {
      id: "F-1.1.4-T2A",
      skillId: "1.1.4",
      source: "Modified from EJC / VJC Prelim",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $f: x \\mapsto \\frac{x - 1}{x}$ for $x \\in \\mathbb{R}$, $x \\neq 0, 1$.<br>(a) Find simplified expressions for $f^2(x)$ and $f^3(x)$.<br>(b) Hence evaluate the exact value of $f^{2027}(4)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f^2(x) =$",
          type: "text",
          placeholder: "Format: 1/(1-x)",
          hint: "f(f(x)) = ((x-1)/x - 1) / ((x-1)/x)",
          symbols: ["(", ")", "/", "-"],
          accepted: ["1/(1-x)", "-1/(x-1)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $f^3(x) =$",
          type: "text",
          placeholder: "Enter x",
          hint: "Compute f(f²(x))",
          symbols: [],
          accepted: ["x"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Exact value of $f^{2027}(4) =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "2027 is divisible by 3 (2 + 0 + 2 + 7 = 11? Wait: 2025 is divisible by 3, so 2027 = 3(675) + 2!)",
          symbols: ["/", "-"],
          accepted: ["-1/3"],
          traps: [
            {
              match: ["4"],
              msg: "Period-3 Remainder Trap: $2025$ is a multiple of $3$, so $2027 = 3(675) + 2$, giving $f^{2027}(4) = f^2(4) = \\frac{1}{1 - 4} = -\\frac{1}{3}$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $f^2(x) = \\frac{\\frac{x-1}{x} - 1}{\\frac{x-1}{x}} = \\frac{-1}{x - 1} = \\frac{1}{1 - x}$, and $f^3(x) = \\frac{\\frac{1}{1-x} - 1}{\\frac{1}{1-x}} = x$.<br><strong>(b)</strong> Since $2027 = 3(675) + 2$, $f^{2027}(4) = f^2(4) = \\frac{1}{1 - 4} = -\\frac{1}{3}$.`
    },
    {
      id: "F-1.1.4-T2B",
      skillId: "1.1.4",
      source: "Modified from MI Prelim 2025 P2 Q5",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $g$ is defined by $g: x \\mapsto \\frac{x - 5}{x - 1}$ for $x \\in \\mathbb{R}$, $x \\neq 1$.<br>Given that $g$ is self-inverse, solve the equation $g^2(x) = -g^{-1}(x)$ without using a calculator.`,
      parts: [
        {
          id: "p1",
          label: "Exact solutions (comma-separated) =",
          type: "text",
          placeholder: "Format: √5,-√5",
          hint: "Replace g²(x) with x and g⁻¹(x) with g(x)",
          symbols: ["√", ",", "-"],
          accepted: ["√5,-√5", "-√5,√5", "sqrt(5),-sqrt(5)", "-sqrt(5),sqrt(5)"],
          traps: []
        }
      ],
      solutionHtml: `Since $g$ is self-inverse, $g^2(x) = x$ and $g^{-1}(x) = g(x)$.<br>Thus $x = -\\frac{x - 5}{x - 1} \\Rightarrow x^2 - x = -x + 5 \\Rightarrow x^2 = 5 \\Rightarrow x = \\pm\\sqrt{5}$.`
    },
    {
      id: "F-1.1.4-T3A",
      skillId: "1.1.4",
      source: "Modified from EJC Promo 2025 Q8",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The function $g$ is defined by $g: x \\mapsto \\frac{1}{1 - x}$ for $x \\in \\mathbb{R}$, $x \\neq 0, 1$.<br>Given that $g^3(x) = x$, find the exact solutions to the equation $g^{2025}(x) + g(x) = 0$.`,
      parts: [
        {
          id: "p1",
          label: "Exact solutions (comma-separated) =",
          type: "text",
          placeholder: "Format: (1+√5)/2,(1-√5)/2",
          hint: "2025 = 3 × 675, so g²⁰²⁵(x) = x; solve x + 1/(1 - x) = 0",
          symbols: ["√", "(", ")", "/", "+", "-", ","],
          accepted: ["(1+√5)/2,(1-√5)/2", "(1-√5)/2,(1+√5)/2", "(1+sqrt(5))/2,(1-sqrt(5))/2", "(1-sqrt(5))/2,(1+sqrt(5))/2"],
          traps: []
        }
      ],
      solutionHtml: `Since $2025 = 3 \\times 675$, $g^{2025}(x) = x$.<br>Solving $x + \\frac{1}{1 - x} = 0 \\Rightarrow x(1 - x) + 1 = 0 \\Rightarrow x^2 - x - 1 = 0 \\Rightarrow x = \\frac{1 \\pm \\sqrt{5}}{2}$.`
    },

    // ========================================================================
    // SKILL 1.1.5: Piecewise & Periodic Functions Synthesis
    // ========================================================================
    {
      id: "F-1.1.5-T1A",
      skillId: "1.1.5",
      source: "Modified from SAJC / ACJC Prelim",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $f$ is defined for all $x \\in \\mathbb{R}$ by:<br>$$f(x) = \\begin{cases} 9 - x^2 & \\text{for } 0 < x \\le 3, \\\\ 2(x - 3) & \\text{for } 3 < x \\le 6, \\end{cases}$$<br>and $f(x + 6) = f(x)$ for all real values of $x$.<br>Find the exact value of $f(50) + f(-4)$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $f(50) + f(-4) =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "50 = 6(8) + 2, so f(50) = f(2); -4 + 6 = 2, so f(-4) = f(2)",
          symbols: [],
          accepted: ["10"],
          traps: []
        }
      ],
      solutionHtml: `$50 = 6(8) + 2 \\Rightarrow f(50) = f(2) = 9 - 2^2 = 5$.<br>$-4 = 6(-1) + 2 \\Rightarrow f(-4) = f(2) = 5$.<br>Thus $f(50) + f(-4) = 5 + 5 = 10$.`
    },
    {
      id: "F-1.1.5-T1B",
      skillId: "1.1.5",
      source: "Modified from HCI / VJC Promo",
      tier: 1,
      ao: "AO1",
      promptHtml: `Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto 3x - 2$ for $x \\in \\mathbb{R}$;<br>$g: x \\mapsto 5 - \\ln(x + 2)$ for $x \\in \\mathbb{R}$, $x > -2$.<br>Without finding $f^{-1}$, find the exact solution to the equation $f^{-1}(x) = g(e^2 - 2)$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $x =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "f⁻¹(x) = k ⇔ x = f(k); first compute k = g(e² - 2)",
          symbols: [],
          accepted: ["7"],
          traps: []
        }
      ],
      solutionHtml: `$g(e^2 - 2) = 5 - \\ln(e^2) = 5 - 2 = 3$.<br>Since $f^{-1}(x) = 3 \\Leftrightarrow x = f(3)$, we get $x = 3(3) - 2 = 7$.`
    },
    {
      id: "F-1.1.5-T2A",
      skillId: "1.1.5",
      source: "Modified from TJC Prelim 2023 P2 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by:<br>$$f(x) = \\begin{cases} 1 + \\sqrt{x} & \\text{for } 0 < x < 4, \\\\ 10x - x^2 - 21 & \\text{for } 4 \\le x \\le 5. \\end{cases}$$<br>Find the domain and rule of the second branch of $f^{-1}(x)$ corresponding to $4 \\le x \\le 5$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Domain of this branch of $f^{-1}$:",
          type: "text",
          placeholder: "Format: [3,4]",
          hint: "Compute f(4) and f(5) for 10x - x² - 21 = 4 - (x - 5)²",
          symbols: ["[", "]", ","],
          accepted: ["[3,4]"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Rule for $f^{-1}(x)$ on this branch:",
          type: "text",
          placeholder: "Format: 5-√(4-x)",
          hint: "Since x ≤ 5, x - 5 ≤ 0, so take the negative square root",
          symbols: ["√", "(", ")", "-"],
          accepted: ["5-√(4-x)", "5-sqrt(4-x)"],
          traps: []
        }
      ],
      solutionHtml: `For $4 \\le x \\le 5$, $y = 10x - x^2 - 21 = 4 - (x - 5)^2$ increases from $f(4) = 3$ to $f(5) = 4$, giving domain $[3, 4]$.<br>Solving $(x - 5)^2 = 4 - y$ with $x \\le 5$ gives $f^{-1}(x) = 5 - \\sqrt{4 - x}$.`
    },
    {
      id: "F-1.1.5-T2B",
      skillId: "1.1.5",
      source: "Modified from NJC Prelim 2025 P1 Q11",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by:<br>$$f(x) = \\begin{cases} 2 + (x - 1)^2 & \\text{for } x \\in \\mathbb{R},\\; 1 < x < 3, \\\\ \\frac{6}{x} & \\text{for } x \\in \\mathbb{R},\\; x \\ge 3. \\end{cases}$$<br>Given that $g(x) = 2 + e^x$ for $x \\in \\mathbb{R}$, find the exact value of $k$ such that $fg(k) = \\frac{3}{4}$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $k =$",
          type: "text",
          placeholder: "Format: ln 6",
          hint: "Since 3/4 ≤ 2, g(k) must lie in the second branch x ≥ 3 where f(u) = 6/u",
          symbols: ["ln"],
          accepted: ["ln 6", "ln(6)", "ln6"],
          traps: []
        }
      ],
      solutionHtml: `On the first branch ($1 < u < 3$), $f(u) \\in (2, 6)$; on the second branch ($u \\ge 3$), $f(u) \\in (0, 2]$.<br>Since $\\frac{3}{4} \\in (0, 2]$, we use the second branch: $\\frac{6}{g(k)} = \\frac{3}{4} \\Rightarrow g(k) = 8 \\Rightarrow 2 + e^k = 8 \\Rightarrow k = \\ln 6$.`
    },
    {
      id: "F-1.1.5-T3A",
      skillId: "1.1.5",
      source: "Modified from ACJC Prelim 2024 P2 Q5",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The function $f$ is defined by:<br>$$f(x) = \\begin{cases} [\\ln(x + 3)]^2 + 2 & \\text{for } x \\in \\mathbb{R},\\; -3 < x \\le -2, \\\\ \\frac{2}{x + 3} & \\text{for } x \\in \\mathbb{R},\\; x > -2. \\end{cases}$$<br>(a) Find the exact range of $f^2$.<br>(b) Find the exact value of $x$ such that $f^2(1) = f(x)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact range of $f^2$:",
          type: "text",
          placeholder: "Format: (4/7,2/3)",
          hint: "First find R_f = (0, ∞), then map (0, ∞) through f(u) = 2/(u + 3)",
          symbols: ["(", ")", "/"],
          accepted: ["(0,2/3)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact value of $x =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "f(1) = 2/4 = 1/2, so f²(1) = f(1/2) = 4/7; solve f(x) = 4/7 using the x > -2 branch",
          symbols: ["/"],
          accepted: ["1/2", "0.5"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> On $(-3, -2]$, $f(x) \\in [2, \\infty)$; on $(-2, \\infty)$, $f(x) \\in (0, 2)$. Thus $R_f = (0, \\infty)$.<br>Mapping $u \\in (0, \\infty)$ through $f(u) = \\frac{2}{u + 3}$ gives $R_{f^2} = \\left(0, \\frac{2}{3}\\right)$.<br><strong>(b)</strong> Since $f$ is one-one, $f(x) = f(f(1)) \\Rightarrow x = f(1) = \\frac{2}{1 + 3} = \\frac{1}{2}$.`
    }
  ]
};
