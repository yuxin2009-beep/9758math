window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 1.1: FUNCTIONS (60 MODIFIED ADAPTIVE QUESTIONS ACROSS 5 LESSONS)
// ============================================================================
window.TOPIC_BANKS["1.1"] = {
  topicId: "1.1",
  topicTitle: "Topic 1.1 Functions",
  recommendedMasteryStreak: 5,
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
    {
        "id": "F-1.1.1-01",
        "skillId": "1.1.1",
        "source": "Modified from ASRJC / RVHS Promo",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto 8 - (x + 2)^2$ for $x \\in \\mathbb{R}$, $x \\le k$.<svg viewBox=\"0 0 320 200\" style=\"max-width:320px;display:block;margin:10px auto;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:6px;\">\n  <line x1=\"20\" y1=\"160\" x2=\"300\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"210\" y1=\"15\" x2=\"210\" y2=\"190\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <text x=\"292\" y=\"153\" font-size=\"11\" fill=\"#334155\">x</text>\n  <text x=\"216\" y=\"24\" font-size=\"11\" fill=\"#334155\">y</text>\n  <line x1=\"130\" y1=\"25\" x2=\"130\" y2=\"185\" stroke=\"#94a3b8\" stroke-dasharray=\"4,3\" stroke-width=\"1.2\"/>\n  <path d=\"M 45 180 Q 130 -40 215 180\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n  <circle cx=\"130\" cy=\"42\" r=\"3.5\" fill=\"#dc2626\"/>\n  <text x=\"108\" y=\"34\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">(-2, 8)</text>\n  <text x=\"134\" y=\"173\" font-size=\"10\" fill=\"#475569\">x = -2</text>\n</svg>(a) State the <strong>greatest possible value</strong> of $k$ such that $f^{-1}$ exists.<br>(b) Using this value of $k$, state the exact range of $f$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Greatest value of $k =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "Find the x-coordinate of the maximum turning point of y = 8 - (x + 2)²",
                "symbols": [
                    "-"
                ],
                "accepted": [
                    "-2"
                ],
                "traps": [
                    {
                        "match": [
                            "8",
                            "2"
                        ],
                        "msg": "Vertex Coordinate Trap: The vertex of $8 - (x + 2)^2$ is at $(-2, 8)$. The domain restriction $x \\le k$ uses the $x$-coordinate $k = -2$."
                    }
                ]
            },
            {
                "id": "p2",
                "label": "(b) Exact range of $f$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "The downward parabola attains its maximum y-value at x = -2",
                "symbols": [
                    "∞",
                    "(",
                    ")",
                    "[",
                    "]",
                    "-"
                ],
                "accepted": [
                    "(-∞,8]",
                    "(-inf,8]"
                ],
                "traps": [
                    {
                        "match": [
                            "(-∞,8)",
                            "(-inf,8)"
                        ],
                        "msg": "Endpoint Inclusion Trap: Since $x = -2$ is included in $x \\le -2$, $y = 8$ is attained, so use a closed bracket $]$."
                    }
                ]
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $y = 8 - (x + 2)^2$ has a maximum turning point at $(-2, 8)$. For $f$ to be one-one on $x \\le k$, the greatest value is $k = -2$.<br><strong>(b)</strong> On $(-\\infty, -2]$, $f$ strictly increases up to $8$, giving $R_f = (-\\infty, 8]$."
    },
    {
        "id": "F-1.1.1-02",
        "skillId": "1.1.1",
        "source": "Modified from RVHS Prelim 2025 P1 Q10",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "The function $g$ is defined by $g: x \\mapsto \\frac{5}{(x - 4)^2}$ for $x \\in \\mathbb{R}$, $x \\neq 4$.<br>(a) State the exact range of $g$.<br>(b) If the domain of $g$ is restricted to $x > a$, state the <strong>least value</strong> of $a$ such that $g^{-1}$ exists.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Exact range of $g$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "Notice (x - 4)² > 0 for all x ≠ 4, and g(x) → 0⁺ as x → ±∞",
                "symbols": [
                    "∞",
                    "(",
                    ")"
                ],
                "accepted": [
                    "(0,∞)",
                    "(0,inf)"
                ],
                "traps": [
                    {
                        "match": [
                            "[0,∞)",
                            "[0,inf)"
                        ],
                        "msg": "Horizontal Asymptote Trap: $g(x) = \\frac{5}{(x-4)^2} > 0$ never equals $0$, so use an open parenthesis $($ at $0$."
                    }
                ]
            },
            {
                "id": "p2",
                "label": "(b) Least value of $a =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "Restrict x > a to lie entirely on the right branch of the vertical asymptote",
                "symbols": [],
                "accepted": [
                    "4"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> Since $(x - 4)^2 > 0$, $g(x) > 0$ for all $x \\neq 4$, so $R_g = (0, \\infty)$.<br><strong>(b)</strong> For $x > 4$, $g$ lies solely on the right branch of the vertical asymptote $x = 4$ and is strictly decreasing, so the least value is $a = 4$."
    },
    {
        "id": "F-1.1.1-03",
        "skillId": "1.1.1",
        "source": "Modified from HCI Prelim 2024 P1 Q6",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "The function $h$ is defined by $h: x \\mapsto \\ln\\left[(x + 5)^2 - 16\\right]$ for $x \\in \\mathbb{R}$, $x > k$.<br>State the <strong>least value</strong> of $k$ such that $h$ is well-defined and $h^{-1}$ exists.",
        "parts": [
            {
                "id": "p1",
                "label": "Least value of $k =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "The argument of ln must be strictly positive: (x + 5)² - 16 > 0",
                "symbols": [
                    "-"
                ],
                "accepted": [
                    "-1"
                ],
                "traps": [
                    {
                        "match": [
                            "-5",
                            "-9"
                        ],
                        "msg": "Logarithm Domain Trap: $(x + 5)^2 - 16 > 0 \\iff x < -9$ or $x > -1$. For $x > k$ to exclude undefined values and remain strictly increasing, $k = -1$."
                    }
                ]
            }
        ],
        "solutionHtml": "For $\\ln[(x + 5)^2 - 16]$ to be defined, $(x + 5)^2 > 16 \\Rightarrow x < -9$ or $x > -1$. On $x > -1$, $(x + 5)^2 - 16$ strictly increases from $0$ to $\\infty$, so $h$ is strictly increasing and one-one. Thus the least value is $k = -1$."
    },
    {
        "id": "F-1.1.1-04",
        "skillId": "1.1.1",
        "source": "Modified from EJC Prelim 2025 P1 Q9",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto 2x^3 - 9x^2 + 12x - 1$ for $x \\in \\mathbb{R}$, $x \\le c$.<br>(a) Find the $x$-coordinates of the two stationary points of $y = f(x)$.<br>(b) State the <strong>largest possible value</strong> of $c$ such that $f^{-1}$ exists, and state the corresponding domain of $f^{-1}$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Stationary $x$-values (comma-separated):",
                "type": "text",
                "placeholder": "Two integers separated by comma",
                "hint": "Differentiate f(x) and solve f'(x) = 6x² - 18x + 12 = 0",
                "symbols": [
                    ","
                ],
                "accepted": [
                    "1,2",
                    "2,1"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Largest value of $c =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "The interval (-∞, c] must stop at or before the first turning point",
                "symbols": [],
                "accepted": [
                    "1"
                ],
                "traps": [
                    {
                        "match": [
                            "2"
                        ],
                        "msg": "Turning Point Trap: If $c = 2$, $(-\\infty, 2]$ includes the local maximum at $x = 1$, failing the horizontal line test."
                    }
                ]
            },
            {
                "id": "p3",
                "label": "(c) Domain of $f^{-1}$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "Evaluate f(1) to find the upper endpoint of R_f = D_{f⁻¹}",
                "symbols": [
                    "∞",
                    "(",
                    ")",
                    "[",
                    "]",
                    "-"
                ],
                "accepted": [
                    "(-∞,4]",
                    "(-inf,4]"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $f'(x) = 6(x^2 - 3x + 2) = 6(x - 1)(x - 2) = 0 \\Rightarrow x = 1, 2$.<br><strong>(b)</strong> To remain strictly increasing on $(-\\infty, c]$, $c = 1$.<br><strong>(c)</strong> $f(1) = 2 - 9 + 12 - 1 = 4$, so $D_{f^{-1}} = R_f = (-\\infty, 4]$."
    },
    {
        "id": "F-1.1.1-05",
        "skillId": "1.1.1",
        "source": "Modified from NYJC Promo 2025 Q6",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $h$ is defined by $h: x \\mapsto |(x - 1)(5 - x)|$ for $x \\in \\mathbb{R}$, $x \\ge k$.<svg viewBox=\"0 0 320 190\" style=\"max-width:320px;display:block;margin:10px auto;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:6px;\">\n  <line x1=\"20\" y1=\"150\" x2=\"300\" y2=\"150\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"45\" y1=\"15\" x2=\"45\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <text x=\"292\" y=\"143\" font-size=\"11\" fill=\"#334155\">x</text>\n  <text x=\"51\" y=\"24\" font-size=\"11\" fill=\"#334155\">y</text>\n  <!-- Left branch x < 1 -->\n  <path d=\"M 60 35 Q 78 100 95 150\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n  <!-- Middle arch 1 <= x <= 5 -->\n  <path d=\"M 95 150 Q 155 30 215 150\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n  <!-- Right branch x > 5 -->\n  <path d=\"M 215 150 Q 232 100 250 35\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2.4\"/>\n  <circle cx=\"95\" cy=\"150\" r=\"3\" fill=\"#1e293b\"/>\n  <circle cx=\"215\" cy=\"150\" r=\"3\" fill=\"#dc2626\"/>\n  <circle cx=\"155\" cy=\"90\" r=\"3\" fill=\"#1e293b\"/>\n  <text x=\"90\" y=\"164\" font-size=\"10\" fill=\"#1e293b\">1</text>\n  <text x=\"211\" y=\"164\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">5</text>\n  <text x=\"142\" y=\"81\" font-size=\"10\" fill=\"#1e293b\">(3, 4)</text>\n</svg>(a) State the <strong>least value</strong> of $k$ such that $h^{-1}$ exists.<br>(b) State the exact range of $h$ for this restricted domain.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Least value of $k =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "The reflected arch ends at the right x-intercept where h begins increasing monotonically",
                "symbols": [],
                "accepted": [
                    "5"
                ],
                "traps": [
                    {
                        "match": [
                            "3"
                        ],
                        "msg": "Modulus Arch Trap: Between $x = 3$ and $x = 5$, $h(x)$ decreases from $4$ to $0$, then rises for $x \\ge 5$. Thus $k = 5$ is required."
                    }
                ]
            },
            {
                "id": "p2",
                "label": "(b) Exact range of $h$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "At x = 5, h(5) = 0, and h(x) grows without bound as x → ∞",
                "symbols": [
                    "∞",
                    "[",
                    ")"
                ],
                "accepted": [
                    "[0,∞)",
                    "[0,inf)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $y = |(x - 1)(5 - x)|$ has $x$-intercepts at $x = 1$ and $x = 5$, and a local maximum at $(3, 4)$. For $x \\ge 5$, $h(x) = (x - 1)(x - 5)$ is strictly increasing, so the least value is $k = 5$.<br><strong>(b)</strong> At $x = 5$, $h(5) = 0$, giving $R_h = [0, \\infty)$."
    },
    {
        "id": "F-1.1.1-06",
        "skillId": "1.1.1",
        "source": "Modified from JPJC Prelim 2024 P1 Q5",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto e^{(x - 3)^2}$ for $x \\in \\mathbb{R}$, $x \\le k$.<br>(a) State the <strong>largest value</strong> of $k$ for which $f^{-1}$ exists.<br>(b) Using this value of $k$, state the exact range of $f$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Largest value of $k =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "The exponent (x - 3)² has a minimum turning point at x = 3",
                "symbols": [],
                "accepted": [
                    "3"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Exact range of $f$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "At x = 3, f(3) = e⁰ = 1, and as x → -∞, (x - 3)² → ∞",
                "symbols": [
                    "∞",
                    "[",
                    ")"
                ],
                "accepted": [
                    "[1,∞)",
                    "[1,inf)"
                ],
                "traps": [
                    {
                        "match": [
                            "(0,∞)",
                            "(0,inf)",
                            "[0,∞)"
                        ],
                        "msg": "Minimum Exponent Trap: Since $(x - 3)^2 \\ge 0$, $e^{(x - 3)^2} \\ge e^0 = 1$, not $0$."
                    }
                ]
            }
        ],
        "solutionHtml": "<strong>(a)</strong> Since $u = (x - 3)^2$ is strictly decreasing on $(-\\infty, 3]$ and $e^u$ is strictly increasing, $f$ is strictly decreasing on $(-\\infty, 3]$. Largest $k = 3$.<br><strong>(b)</strong> Minimum output is $f(3) = e^0 = 1$, so $R_f = [1, \\infty)$."
    },
    {
        "id": "F-1.1.1-07",
        "skillId": "1.1.1",
        "source": "Modified from DHS Promo 2022 Q3",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{x^2 + 9}{x}$ for $x \\in \\mathbb{R}$, $0 < x \\le k$.<br>(a) State the <strong>largest possible value</strong> of $k$ such that $f^{-1}$ exists.<br>(b) Using this value of $k$, state the exact range of $f$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Largest value of $k =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "Write f(x) = x + 9/x and find the stationary point for x > 0",
                "symbols": [],
                "accepted": [
                    "3"
                ],
                "traps": [
                    {
                        "match": [
                            "9"
                        ],
                        "msg": "Derivative Trap: $f'(x) = 1 - \\frac{9}{x^2} = 0 \\Rightarrow x^2 = 9 \\Rightarrow x = 3$ (since $x > 0$)."
                    }
                ]
            },
            {
                "id": "p2",
                "label": "(b) Exact range of $f$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "Compute f(3) and consider the limit as x → 0⁺",
                "symbols": [
                    "∞",
                    "[",
                    ")"
                ],
                "accepted": [
                    "[6,∞)",
                    "[6,inf)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $f(x) = x + \\frac{9}{x} \\Rightarrow f'(x) = 1 - \\frac{9}{x^2} = 0 \\Rightarrow x = 3$ for $x > 0$. On $(0, 3]$, $f$ strictly decreases from $+\\infty$ to $f(3) = 6$, so largest $k = 3$.<br><strong>(b)</strong> $R_f = [6, \\infty)$."
    },
    {
        "id": "F-1.1.1-08",
        "skillId": "1.1.1",
        "source": "Modified from ACJC Prelim 2025 P2 Q4",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{1}{x^2 + 6x + 5}$ for $x \\in \\mathbb{R}$, $x \\ge -3$, $x \\neq -1$.<br>Find the exact range of $f$ algebraically.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact range of $f$:",
                "type": "text",
                "placeholder": "Union of two intervals",
                "hint": "Complete the square: x² + 6x + 5 = (x + 3)² - 4 ∈ [-4, 0) ∪ (0, ∞), then take reciprocals",
                "symbols": [
                    "∞",
                    "U",
                    "∪",
                    "(",
                    ")",
                    "[",
                    "]",
                    "-",
                    "/"
                ],
                "accepted": [
                    "(-∞,-1/4]U(0,∞)",
                    "(-inf,-1/4]U(0,inf)",
                    "(-∞,-1/4]∪(0,∞)"
                ],
                "traps": [
                    {
                        "match": [
                            "[-1/4,∞)",
                            "[-1/4,inf)"
                        ],
                        "msg": "Vertical Asymptote Split Trap: Across the vertical asymptote $x = -1$, the denominator passes from negative ($[-4, 0)$) to positive ($(0, \\infty)$), splitting the range into two disjoint intervals."
                    }
                ]
            }
        ],
        "solutionHtml": "Let $u = x^2 + 6x + 5 = (x + 3)^2 - 4$. For $x \\ge -3$ and $x \\neq -1$, $u \\in [-4, 0) \\cup (0, \\infty)$.<br>Taking reciprocals: for $-4 \\le u < 0$, $\\frac{1}{u} \\in \\left(-\\infty, -\\frac{1}{4}\\right]$; for $u > 0$, $\\frac{1}{u} \\in (0, \\infty)$.<br>Hence $R_f = \\left(-\\infty, -\\frac{1}{4}\\right] \\cup (0, \\infty)$."
    },
    {
        "id": "F-1.1.1-09",
        "skillId": "1.1.1",
        "source": "Modified from JPJC Prelim 2021 P1 Q10",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{x^2 + x + 1}{x + 1}$ for $x \\in \\mathbb{R}$, $x \\neq -1$.<br>(a) Find the exact range of $f$.<br>(b) If the domain of $f$ is restricted to $x \\ge k$, state the <strong>least value</strong> of $k$ such that $f^{-1}$ exists.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Exact range of $f$:",
                "type": "text",
                "placeholder": "Union of two intervals",
                "hint": "Divide through: f(x) = (x + 1) + 1/(x + 1) - 1, and use u + 1/u ≥ 2 (for u > 0) or ≤ -2 (for u < 0)",
                "symbols": [
                    "∞",
                    "U",
                    "∪",
                    "(",
                    ")",
                    "[",
                    "]",
                    "-"
                ],
                "accepted": [
                    "(-∞,-3]U[1,∞)",
                    "(-inf,-3]U[1,inf)",
                    "(-∞,-3]∪[1,∞)"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Least value of $k =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "Find the minimum turning point on the right branch x > -1",
                "symbols": [],
                "accepted": [
                    "0"
                ],
                "traps": [
                    {
                        "match": [
                            "-1"
                        ],
                        "msg": "Turning Point Trap: On $(-1, \\infty)$, $f$ has a local minimum at $(0, 1)$, so $x > -1$ is not one-one. Restricting to $x \\ge 0$ makes $f$ strictly increasing."
                    }
                ]
            }
        ],
        "solutionHtml": "<strong>(a)</strong> Writing $f(x) = (x + 1) + \\frac{1}{x + 1} - 1$: for $x + 1 > 0$, $(x + 1) + \\frac{1}{x + 1} \\ge 2 \\Rightarrow f(x) \\ge 1$; for $x + 1 < 0$, $(x + 1) + \\frac{1}{x + 1} \\le -2 \\Rightarrow f(x) \\le -3$. Thus $R_f = (-\\infty, -3] \\cup [1, \\infty)$.<br><strong>(b)</strong> The local minimum on $x > -1$ occurs at $x = 0$, so least $k = 0$."
    },
    {
        "id": "F-1.1.1-10",
        "skillId": "1.1.1",
        "source": "Modified from YIJC Prelim 2023 P1 Q8",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{1}{x^2 - 4ax + 5a^2}$ for $x \\in \\mathbb{R}$, $x < k$, where $a$ is a positive constant.<br>(a) Find the <strong>largest possible value</strong> of $k$ in terms of $a$ such that $f^{-1}$ exists.<br>(b) Using this value of $k$, state the exact range of $f$ in terms of $a$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Largest value of $k =$",
                "type": "text",
                "placeholder": "Expression in terms of a",
                "hint": "Complete the square in the denominator: (x - 2a)² + a²",
                "symbols": [],
                "accepted": [
                    "2a",
                    "2*a"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Exact range of $f$:",
                "type": "text",
                "placeholder": "Interval in terms of a",
                "hint": "For x < 2a, the denominator (x - 2a)² + a² lies in (a², ∞)",
                "symbols": [
                    "(",
                    ")",
                    "^2",
                    "/"
                ],
                "accepted": [
                    "(0,1/a^2)",
                    "(0,a^-2)"
                ],
                "traps": [
                    {
                        "match": [
                            "(0,1/a^2]"
                        ],
                        "msg": "Strict Inequality Trap: Since the domain is $x < 2a$ (strict), $x = 2a$ is excluded, so $\\frac{1}{a^2}$ is not attained."
                    }
                ]
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $x^2 - 4ax + 5a^2 = (x - 2a)^2 + a^2$ has its minimum at $x = 2a$. For $x < k$ to be strictly decreasing, the largest value is $k = 2a$.<br><strong>(b)</strong> For $x < 2a$, $(x - 2a)^2 + a^2 \\in (a^2, \\infty)$, so $R_f = \\left(0, \\frac{1}{a^2}\\right)$."
    },
    {
        "id": "F-1.1.1-11",
        "skillId": "1.1.1",
        "source": "Modified from MI Prelim 2024 P1 Q7",
        "tier": 4,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{(x - 3)^2}{x^2 - 4}$ for $x \\in \\mathbb{R}$, $x \\ge k$ (where $k > 2$).<br>(a) State the <strong>least value</strong> of $k$ such that $f^{-1}$ exists.<br>(b) Using this value of $k$, state the exact range of $f$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Least value of $k =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "Since f(x) ≥ 0 and f(3) = 0 with a horizontal asymptote y = 1, the curve dips to touch the x-axis at x = 3",
                "symbols": [],
                "accepted": [
                    "3"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Exact range of $f$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "f(3) = 0, and as x → ∞, f(x) → 1⁻",
                "symbols": [
                    "[",
                    ")",
                    ","
                ],
                "accepted": [
                    "[0,1)"
                ],
                "traps": [
                    {
                        "match": [
                            "[0,1]"
                        ],
                        "msg": "Horizontal Asymptote Trap: $f(x) = \\frac{(x-3)^2}{x^2-4} = 1 - \\frac{6x-13}{x^2-4} < 1$ for all $x \\ge 3$, so $1$ is approached asymptotically and never reached."
                    }
                ]
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $f'(x) = \\frac{2(x - 3)(3x - 4)}{(x^2 - 4)^2} = 0 \\Rightarrow x = 3$ (for $x > 2$). For $x > 2$, $f$ decreases from $+\\infty$ to $(3, 0)$ and then strictly increases toward $y = 1$. Hence least $k = 3$.<br><strong>(b)</strong> On $[3, \\infty)$, $R_f = [0, 1)$."
    },
    {
        "id": "F-1.1.1-12",
        "skillId": "1.1.1",
        "source": "Modified from NYJC Promo 2022 Q4 & EJC Promo 2024 Q10",
        "tier": 4,
        "ao": "AO2 • AO3",
        "promptHtml": "The piecewise function $f$ is defined on $[0, 8]$ by:<svg viewBox=\"0 0 330 210\" style=\"max-width:330px;display:block;margin:10px auto;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:6px;\">\n  <line x1=\"25\" y1=\"180\" x2=\"310\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"45\" y1=\"15\" x2=\"45\" y2=\"195\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <!-- Parabola y = 0.25x(12-x) for 0 <= x <= 8: (0,0), (2,5), (6,9), (8,8) -->\n  <path d=\"M 45 180 Q 135 20 225 60 L 265 80\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"3,3\" stroke-width=\"1.4\"/>\n  <path d=\"M 45 180 Q 75 110 95 115\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.3\"/>\n  <!-- Line y = 0.5x + 4 for c < x <= 8: starts at (0,4), (2,5), (8,8) -->\n  <line x1=\"95\" y1=\"115\" x2=\"265\" y2=\"75\" stroke=\"#16a34a\" stroke-width=\"2.3\"/>\n  <circle cx=\"45\" cy=\"180\" r=\"3\" fill=\"#2563eb\"/>\n  <circle cx=\"95\" cy=\"115\" r=\"3.5\" fill=\"#dc2626\"/>\n  <text x=\"100\" y=\"128\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">(2, 5)</text>\n  <circle cx=\"195\" cy=\"60\" r=\"3\" fill=\"#64748b\"/>\n  <text x=\"183\" y=\"51\" font-size=\"10\" fill=\"#475569\">(6, 9)</text>\n  <circle cx=\"265\" cy=\"75\" r=\"3.5\" fill=\"#16a34a\"/>\n  <text x=\"268\" y=\"72\" font-size=\"10\" fill=\"#1e293b\">(8, 8)</text>\n  <text x=\"20\" y=\"132\" font-size=\"10\" fill=\"#475569\">(0, 4)</text>\n</svg>$$f(x) = \\begin{cases} \\frac{1}{4}x(12 - x) & \\text{for } 0 \\le x \\le c, \\\\ \\frac{1}{2}x + 4 & \\text{for } c < x \\le 8, \\end{cases}$$where $0 < c < 8$.<br>(a) Find the <strong>largest possible value</strong> of $c$ such that $f^{-1}$ exists.<br>(b) Using this value of $c$, state the exact range of $f$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Largest value of $c =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "Find where the parabola y = ¼x(12 - x) intersects the line y = ½x + 4",
                "symbols": [],
                "accepted": [
                    "2"
                ],
                "traps": [
                    {
                        "match": [
                            "6"
                        ],
                        "msg": "Piecewise Overlap Trap: If $c = 6$, the parabola reaches $y = 9$ at $x = 6$, which overlaps with the line segment's outputs $(7, 8]$, failing the horizontal line test."
                    }
                ]
            },
            {
                "id": "p2",
                "label": "(b) Exact range of $f$ when $c = 2$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "At c = 2, the two pieces meet continuously at (2, 5) and increase monotonically to (8, 8)",
                "symbols": [
                    "[",
                    "]",
                    ","
                ],
                "accepted": [
                    "[0,8]"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> Solving $\\frac{1}{4}x(12 - x) = \\frac{1}{2}x + 4 \\Rightarrow x^2 - 10x + 16 = 0 \\Rightarrow x = 2$ or $8$. For $0 < c \\le 2$, the parabola increases from $(0, 0)$ to $(2, 5)$ and the line increases from $(2, 5)$ to $(8, 8)$ with no overlapping $y$-values. Largest $c = 2$.<br><strong>(b)</strong> When $c = 2$, $R_f = [0, 8]$."
    },
    {
        "id": "F-1.1.2-01",
        "skillId": "1.1.2",
        "source": "Modified from TJC / YIJC Promo",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto (x - 4)^2 - 9$ for $x \\in \\mathbb{R}$, $x \\le 1$.<br>(a) Find $f^{-1}(x)$ in terms of $x$.<br>(b) State the exact domain of $f^{-1}$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $f^{-1}(x) =$",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "Since x ≤ 1 < 4, x - 4 ≤ -3 < 0, so take the negative square root",
                "symbols": [
                    "√",
                    "(",
                    ")",
                    "+",
                    "-"
                ],
                "accepted": [
                    "4-√(x+9)",
                    "4-sqrt(x+9)"
                ],
                "traps": [
                    {
                        "match": [
                            "4+√(x+9)",
                            "4+sqrt(x+9)"
                        ],
                        "msg": "Square Root Branch Trap: Since $x \\le 1$, $x - 4 < 0$, so $x - 4 = -\\sqrt{y + 9} \\Rightarrow f^{-1}(x) = 4 - \\sqrt{x + 9}$."
                    }
                ]
            },
            {
                "id": "p2",
                "label": "(b) Domain of $f^{-1}$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "Evaluate f(1) = (1 - 4)² - 9",
                "symbols": [
                    "∞",
                    "[",
                    ")",
                    ","
                ],
                "accepted": [
                    "[0,∞)",
                    "[0,inf)"
                ],
                "traps": [
                    {
                        "match": [
                            "[-9,∞)",
                            "[-9,inf)"
                        ],
                        "msg": "Domain Restriction Trap: $f$ is restricted to $x \\le 1$, not $x \\le 4$, so its minimum value is $f(1) = 0$."
                    }
                ]
            }
        ],
        "solutionHtml": "<strong>(a)</strong> Let $y = (x - 4)^2 - 9 \\Rightarrow x - 4 = \\pm\\sqrt{y + 9}$. Since $x \\le 1$, $x - 4 < 0$, so $f^{-1}(x) = 4 - \\sqrt{x + 9}$.<br><strong>(b)</strong> $D_{f^{-1}} = R_f = [f(1), \\infty) = [0, \\infty)$."
    },
    {
        "id": "F-1.1.2-02",
        "skillId": "1.1.2",
        "source": "Modified from RI Prelim 2025 P1 Q7",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "The function $g$ is defined by $g: x \\mapsto 3 + \\frac{4}{e^x - 2}$ for $x \\in \\mathbb{R}$, $x > \\ln 2$.<br>(a) Find $g^{-1}(x)$ in terms of $x$.<br>(b) State the exact domain of $g^{-1}$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $g^{-1}(x) =$",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "Rearrange y - 3 = 4/(e^x - 2) to make e^x the subject, then take ln",
                "symbols": [
                    "ln",
                    "(",
                    ")",
                    "/",
                    "+",
                    "-"
                ],
                "accepted": [
                    "ln(2+4/(x-3))",
                    "ln((2x-2)/(x-3))"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Domain of $g^{-1}$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "For x > ln 2, e^x - 2 > 0, so g(x) > 3",
                "symbols": [
                    "∞",
                    "(",
                    ")",
                    ","
                ],
                "accepted": [
                    "(3,∞)",
                    "(3,inf)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $y - 3 = \\frac{4}{e^x - 2} \\Rightarrow e^x = 2 + \\frac{4}{y - 3} \\Rightarrow g^{-1}(x) = \\ln\\left(2 + \\frac{4}{x - 3}\\right)$.<br><strong>(b)</strong> For $x > \\ln 2$, $e^x - 2 > 0$, so $D_{g^{-1}} = R_g = (3, \\infty)$."
    },
    {
        "id": "F-1.1.2-03",
        "skillId": "1.1.2",
        "source": "Modified from TJC Prelim 2021 P2 Q1",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto 2 - (x - 2)^2$ for $x \\in \\mathbb{R}$, $x \\le 0$.<br>(a) Find $f^{-1}(x)$.<br>(b) State the exact domain of $f^{-1}$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $f^{-1}(x) =$",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "Since x ≤ 0, x - 2 ≤ -2 < 0",
                "symbols": [
                    "√",
                    "(",
                    ")",
                    "-"
                ],
                "accepted": [
                    "2-√(2-x)",
                    "2-sqrt(2-x)"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Domain of $f^{-1}$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "Compute f(0) = 2 - (0 - 2)²",
                "symbols": [
                    "∞",
                    "(",
                    ")",
                    "[",
                    "]",
                    "-"
                ],
                "accepted": [
                    "(-∞,-2]",
                    "(-inf,-2]"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $y = 2 - (x - 2)^2 \\Rightarrow (x - 2)^2 = 2 - y$. Since $x \\le 0$, $x - 2 < 0$, so $f^{-1}(x) = 2 - \\sqrt{2 - x}$.<br><strong>(b)</strong> $D_{f^{-1}} = R_f = (-\\infty, f(0)] = (-\\infty, -2]$."
    },
    {
        "id": "F-1.1.2-04",
        "skillId": "1.1.2",
        "source": "Modified from YIJC Promo 2023 Q9",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto 3 + 2x - x^2$ for $x \\in \\mathbb{R}$, $x > 1$.<br>Find the exact value of $x$ that satisfies the equation $f(x) = f^{-1}(x)$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact solution $x =$",
                "type": "text",
                "placeholder": "Exact surd expression",
                "hint": "Since f is strictly decreasing on (1, ∞), any solution to f(x) = f⁻¹(x) satisfies f(x) = x",
                "symbols": [
                    "√",
                    "(",
                    ")",
                    "/",
                    "+",
                    "-"
                ],
                "accepted": [
                    "(1+√13)/2",
                    "(1+sqrt(13))/2",
                    "1/2+√13/2"
                ],
                "traps": [
                    {
                        "match": [
                            "(1-√13)/2",
                            "(1-sqrt(13))/2"
                        ],
                        "msg": "Domain Check Trap: $\\frac{1 - \\sqrt{13}}{2} < 0$, which is outside the domain $x > 1$."
                    }
                ]
            }
        ],
        "solutionHtml": "Solving $f(x) = x$: $3 + 2x - x^2 = x \\Rightarrow x^2 - x - 3 = 0 \\Rightarrow x = \\frac{1 \\pm \\sqrt{13}}{2}$.<br>Since $x > 1$, we reject $\\frac{1 - \\sqrt{13}}{2}$, giving $x = \\frac{1 + \\sqrt{13}}{2}$."
    },
    {
        "id": "F-1.1.2-05",
        "skillId": "1.1.2",
        "source": "Modified from ASRJC Prelim 2025 P1 Q10",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto 2x - \\frac{1}{2x}$ for $x \\in \\mathbb{R}$, $0 < x < 2$.<br>(a) Find $f^{-1}(x)$ in terms of $x$.<br>(b) State the exact domain of $f^{-1}$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $f^{-1}(x) =$",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "Clear denominators to get 4x² - 2yx - 1 = 0 and use the quadratic formula with x > 0",
                "symbols": [
                    "√",
                    "^2",
                    "(",
                    ")",
                    "/",
                    "+"
                ],
                "accepted": [
                    "(x+√(x^2+4))/4",
                    "(x+sqrt(x^2+4))/4",
                    "x/4+√(x^2+4)/4"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Domain of $f^{-1}$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "As x → 0⁺, f(x) → -∞; at x = 2, f(2) = 4 - 1/4",
                "symbols": [
                    "∞",
                    "(",
                    ")",
                    "/",
                    "-"
                ],
                "accepted": [
                    "(-∞,15/4)",
                    "(-inf,15/4)",
                    "(-∞,3.75)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $y = 2x - \\frac{1}{2x} \\Rightarrow 4x^2 - 2yx - 1 = 0 \\Rightarrow x = \\frac{2y \\pm \\sqrt{4y^2 + 16}}{8} = \\frac{y \\pm \\sqrt{y^2 + 4}}{4}$. Since $x > 0$, $f^{-1}(x) = \\frac{x + \\sqrt{x^2 + 4}}{4}$.<br><strong>(b)</strong> On $(0, 2)$, $f$ increases strictly from $-\\infty$ to $f(2) = \\frac{15}{4}$, so $D_{f^{-1}} = \\left(-\\infty, \\frac{15}{4}\\right)$."
    },
    {
        "id": "F-1.1.2-06",
        "skillId": "1.1.2",
        "source": "Modified from DHS Prelim 2024 P1 Q5",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{x^2}{x - 4}$ for $x \\in \\mathbb{R}$, $4 < x \\le 8$.<br>(a) Find $f^{-1}(x)$ in terms of $x$.<br>(b) State the exact domain of $f^{-1}$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $f^{-1}(x) =$",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "Form x² - yx + 4y = 0 and choose the branch that gives 4 < x ≤ 8 (test y = 16 → x = 8)",
                "symbols": [
                    "√",
                    "^2",
                    "(",
                    ")",
                    "/",
                    "-"
                ],
                "accepted": [
                    "(x-√(x^2-16x))/2",
                    "(x-sqrt(x^2-16x))/2"
                ],
                "traps": [
                    {
                        "match": [
                            "(x+√(x^2-16x))/2",
                            "(x+sqrt(x^2-16x))/2"
                        ],
                        "msg": "Quadratic Branch Trap: For $y > 16$, $\\frac{y + \\sqrt{y^2 - 16y}}{2} > 8$, which lies outside $4 < x \\le 8$. Select the minus sign."
                    }
                ]
            },
            {
                "id": "p2",
                "label": "(b) Domain of $f^{-1}$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "f strictly decreases on (4, 8] from +∞ down to f(8) = 64/4",
                "symbols": [
                    "∞",
                    "[",
                    ")",
                    ","
                ],
                "accepted": [
                    "[16,∞)",
                    "[16,inf)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $y(x - 4) = x^2 \\Rightarrow x^2 - yx + 4y = 0 \\Rightarrow x = \\frac{y \\pm \\sqrt{y^2 - 16y}}{2}$. Since $4 < x \\le 8$, we require the smaller root, giving $f^{-1}(x) = \\frac{x - \\sqrt{x^2 - 16x}}{2}$.<br><strong>(b)</strong> $f'(x) = \\frac{x(x - 8)}{(x - 4)^2} \\le 0$ on $(4, 8]$, so $f$ decreases from $+\\infty$ to $f(8) = 16$. Thus $D_{f^{-1}} = [16, \\infty)$."
    },
    {
        "id": "F-1.1.2-07",
        "skillId": "1.1.2",
        "source": "Modified from YIJC Promo 2022 Q9",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto x^2 - 4x - 5$ for $x \\in \\mathbb{R}$, $x \\le 2$.<br>Find the exact solution of the equation $f(x) = f^{-1}(x)$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact solution $x =$",
                "type": "text",
                "placeholder": "Exact surd expression",
                "hint": "Solve x² - 4x - 5 = x and select the root satisfying x ≤ 2",
                "symbols": [
                    "√",
                    "(",
                    ")",
                    "/",
                    "-"
                ],
                "accepted": [
                    "(5-3√5)/2",
                    "(5-√45)/2",
                    "(5-3*sqrt(5))/2",
                    "(5-sqrt(45))/2"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "Solving $f(x) = x$: $x^2 - 4x - 5 = x \\Rightarrow x^2 - 5x - 5 = 0 \\Rightarrow x = \\frac{5 \\pm \\sqrt{45}}{2} = \\frac{5 \\pm 3\\sqrt{5}}{2}$.<br>Since $x \\le 2$, we take $x = \\frac{5 - 3\\sqrt{5}}{2}$."
    },
    {
        "id": "F-1.1.2-08",
        "skillId": "1.1.2",
        "source": "Modified from MI Prelim 2024 P1 Q7",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{(x - 2)^2}{x^2 - 1}$ for $x \\in \\mathbb{R}$, $x \\ge 2$.<br>(a) Find $f^{-1}(x)$ in terms of $x$.<br>(b) State the exact domain of $f^{-1}$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $f^{-1}(x) =$",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "Rearrange y(x² - 1) = (x - 2)² into (1 - y)x² - 4x + (y + 4) = 0 and select x ≥ 2",
                "symbols": [
                    "√",
                    "^2",
                    "(",
                    ")",
                    "/",
                    "+",
                    "-"
                ],
                "accepted": [
                    "(2+√(x^2+3x))/(1-x)",
                    "(2+sqrt(x^2+3x))/(1-x)"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Domain of $f^{-1}$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "f(2) = 0, and as x → ∞, f(x) → 1⁻",
                "symbols": [
                    "[",
                    ")",
                    ","
                ],
                "accepted": [
                    "[0,1)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $y(x^2 - 1) = (x - 2)^2 \\Rightarrow (1 - y)x^2 - 4x + (y + 4) = 0 \\Rightarrow x = \\frac{4 \\pm \\sqrt{16 - 4(1 - y)(y + 4)}}{2(1 - y)} = \\frac{2 \\pm \\sqrt{y^2 + 3y}}{1 - y}$.<br>Since $x \\ge 2$ and $0 \\le y < 1$, we select the plus sign: $f^{-1}(x) = \\frac{2 + \\sqrt{x^2 + 3x}}{1 - x}$.<br><strong>(b)</strong> $D_{f^{-1}} = R_f = [0, 1)$."
    },
    {
        "id": "F-1.1.2-09",
        "skillId": "1.1.2",
        "source": "Modified from DHS Prelim 2025 P1 Q7",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto e^x + \\frac{1}{2x + 2}$ for $x \\in \\mathbb{R}$, $x > 0$.<svg viewBox=\"0 0 300 220\" style=\"max-width:300px;display:block;margin:10px auto;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:6px;\">\n  <line x1=\"20\" y1=\"185\" x2=\"280\" y2=\"185\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"45\" y1=\"15\" x2=\"45\" y2=\"205\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <!-- y = x line -->\n  <line x1=\"30\" y1=\"200\" x2=\"225\" y2=\"5\" stroke=\"#94a3b8\" stroke-dasharray=\"5,4\" stroke-width=\"1.4\"/>\n  <text x=\"210\" y=\"22\" font-size=\"10\" fill=\"#64748b\">y = x</text>\n  <!-- y = f(x) passing through (0, 1.5) and (1, e+0.25) -->\n  <path d=\"M 45 145 Q 85 110 115 35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n  <text x=\"118\" y=\"42\" font-size=\"10\" fill=\"#2563eb\">y = f(x)</text>\n  <!-- y = f^-1(x) passing through (1.5, 0) and (e+0.25, 1) -->\n  <path d=\"M 85 185 Q 120 145 195 115\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2.2\"/>\n  <text x=\"198\" y=\"118\" font-size=\"10\" fill=\"#16a34a\">y = f⁻¹(x)</text>\n  <circle cx=\"80\" cy=\"112\" r=\"3.2\" fill=\"#2563eb\"/>\n  <text x=\"48\" y=\"106\" font-size=\"9.5\" fill=\"#1e293b\">(1, e+¼)</text>\n  <circle cx=\"118\" cy=\"150\" r=\"3.2\" fill=\"#dc2626\"/>\n  <text x=\"124\" y=\"156\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">(e+¼, 1)</text>\n</svg>Given that $f^{-1}$ exists and $f(1) = e + \\frac{1}{4}$, find the exact gradient of the tangent to the graph of $y = f^{-1}(x)$ at the point where $x = e + \\frac{1}{4}$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact gradient of tangent =",
                "type": "text",
                "placeholder": "Exact expression in terms of e",
                "hint": "By reflection across y = x, the gradient of y = f⁻¹(x) at (e + ¼, 1) equals 1 / f'(1)",
                "symbols": [
                    "(",
                    ")",
                    "/",
                    "-"
                ],
                "accepted": [
                    "8/(8e-1)",
                    "1/(e-1/8)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "Since $f(1) = e + \\frac{1}{4}$, the point $\\left(e + \\frac{1}{4}, 1\\right)$ lies on $y = f^{-1}(x)$.<br>Differentiating $f(x)$ gives $f'(x) = e^x - \\frac{2}{(2x + 2)^2}$, so $f'(1) = e - \\frac{2}{16} = e - \\frac{1}{8} = \\frac{8e - 1}{8}$.<br>Thus the gradient of $y = f^{-1}(x)$ at $x = e + \\frac{1}{4}$ is $\\frac{1}{f'(1)} = \\frac{8}{8e - 1}$."
    },
    {
        "id": "F-1.1.2-10",
        "skillId": "1.1.2",
        "source": "Modified from HCI Prelim 2024 P1 Q6",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "The functions $f$ and $g$ are defined by:<br>$f: x \\mapsto \\ln\\left[(x + 4)^2 - 9\\right]$ for $x \\in \\mathbb{R}$, $x > -1$;<br>$g: x \\mapsto \\frac{3 - 2x}{1 + 2x}$ for $x \\in \\mathbb{R}$, $x \\ge \\frac{1}{2}$.<br>Without finding $f^{-1}$, find the exact value of $\\alpha$ given that $g\\left(\\frac{3}{2}\\right) = f^{-1}(\\alpha)$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact value of $\\alpha =$",
                "type": "text",
                "placeholder": "Exact logarithmic expression",
                "hint": "First evaluate g(3/2), then apply f to both sides of f⁻¹(α) = g(3/2)",
                "symbols": [
                    "ln"
                ],
                "accepted": [
                    "ln 7",
                    "ln(7)",
                    "ln7"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "$g\\left(\\frac{3}{2}\\right) = \\frac{3 - 3}{1 + 3} = 0$.<br>Thus $f^{-1}(\\alpha) = 0 \\iff \\alpha = f(0) = \\ln(4^2 - 9) = \\ln 7$."
    },
    {
        "id": "F-1.1.2-11",
        "skillId": "1.1.2",
        "source": "Modified from RI Promo 2022 Q10",
        "tier": 4,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\ln(x^2 - 6x + 10) - 5$ for $x \\in \\mathbb{R}$, $x \\le 3$.<br>(a) Find $f^{-1}(x)$ in terms of $x$.<br>(b) State the exact domain of $f^{-1}$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $f^{-1}(x) =$",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "Complete the square: x² - 6x + 10 = (x - 3)² + 1, isolate (x - 3)², and take x ≤ 3",
                "symbols": [
                    "√",
                    "^",
                    "(",
                    ")",
                    "+",
                    "-"
                ],
                "accepted": [
                    "3-√(e^(x+5)-1)",
                    "3-sqrt(e^(x+5)-1)"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Domain of $f^{-1}$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "For x ≤ 3, (x - 3)² + 1 ≥ 1, so ln((x - 3)² + 1) - 5 ≥ -5",
                "symbols": [
                    "∞",
                    "[",
                    ")",
                    "-",
                    ","
                ],
                "accepted": [
                    "[-5,∞)",
                    "[-5,inf)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $y + 5 = \\ln[(x - 3)^2 + 1] \\Rightarrow (x - 3)^2 = e^{y + 5} - 1$. Since $x \\le 3$, $x - 3 \\le 0$, giving $f^{-1}(x) = 3 - \\sqrt{e^{x + 5} - 1}$.<br><strong>(b)</strong> Minimum value is $f(3) = \\ln(1) - 5 = -5$, so $D_{f^{-1}} = [-5, \\infty)$."
    },
    {
        "id": "F-1.1.2-12",
        "skillId": "1.1.2",
        "source": "Modified from NJC Prelim 2024 P1 Q10",
        "tier": 4,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by $f(x) = (x + 1)|x + 1|$ for $x \\in \\mathbb{R}$, $-4 < x \\le 2$.<br>(a) Find the rule for $f^{-1}(x)$ on the interval $-9 < x < 0$.<br>(b) Solve the equation $f(x) = f^{-1}(x)$ exactly for $-4 < x < 0$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $f^{-1}(x)$ for $-9 < x < 0$:",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "For -4 < x < -1, x + 1 < 0 so f(x) = -(x + 1)² ∈ (-9, 0)",
                "symbols": [
                    "√",
                    "(",
                    ")",
                    "-"
                ],
                "accepted": [
                    "-1-√(-x)",
                    "-1-sqrt(-x)",
                    "-1-√-x"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Exact solution $x =$",
                "type": "text",
                "placeholder": "Exact surd expression",
                "hint": "Solve -(x + 1)² = x on (-4, -1)",
                "symbols": [
                    "√",
                    "(",
                    ")",
                    "/",
                    "-"
                ],
                "accepted": [
                    "(-3-√5)/2",
                    "(-3-sqrt(5))/2"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> For $-4 < x < -1$, $y = -(x + 1)^2 \\in (-9, 0)$. Since $x + 1 < 0$, $x + 1 = -\\sqrt{-y} \\Rightarrow f^{-1}(x) = -1 - \\sqrt{-x}$.<br><strong>(b)</strong> Solving $-(x + 1)^2 = x \\Rightarrow x^2 + 3x + 1 = 0 \\Rightarrow x = \\frac{-3 \\pm \\sqrt{5}}{2}$. Since $-4 < x < -1$, $x = \\frac{-3 - \\sqrt{5}}{2}$."
    },
    {
        "id": "F-1.1.3-01",
        "skillId": "1.1.3",
        "source": "Modified from CJC Prelim 2025 P2 Q2",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto \\frac{4}{(x - 4)^2}$ for $x \\in \\mathbb{R}$, $x \\neq 4$;<br>$g: x \\mapsto \\ln\\left(1 + \\frac{1}{x}\\right)$ for $x \\in \\mathbb{R}$, $x > 0$.<br>(a) Find the simplified rule for $gf(x)$.<br>(b) State the exact range of $gf$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $gf(x) =$",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "Substitute u = f(x) = 4/(x - 4)² into g(u) = ln(1 + 1/u)",
                "symbols": [
                    "ln",
                    "(",
                    ")",
                    "^2",
                    "/",
                    "+"
                ],
                "accepted": [
                    "ln(1+(x-4)^2/4)",
                    "ln((x^2-8x+20)/4)",
                    "ln(((x-4)^2+4)/4)"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Exact range of $gf$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "R_f = (0, ∞) maps under g(u) = ln(1 + 1/u) to (0, ∞)",
                "symbols": [
                    "∞",
                    "(",
                    ")",
                    ","
                ],
                "accepted": [
                    "(0,∞)",
                    "(0,inf)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $R_f = (0, \\infty) \\subseteq D_g$, so $gf(x) = \\ln\\left(1 + \\frac{(x - 4)^2}{4}\\right)$.<br><strong>(b)</strong> As $u \\in (0, \\infty)$ varies, $1 + \\frac{1}{u} \\in (1, \\infty)$, giving $R_{gf} = (0, \\infty)$."
    },
    {
        "id": "F-1.1.3-02",
        "skillId": "1.1.3",
        "source": "Modified from TJC Prelim 2025 P2 Q3",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto 1 + 4x - x^2$ for $x \\in \\mathbb{R}$, $x \\le 2$;<br>$g: x \\mapsto \\frac{1}{2} + e^{-x}$ for $x \\in \\mathbb{R}$, $x \\ge 0$.<br>(a) State the exact range of $g$.<br>(b) Hence find the exact range of $fg$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Exact range of $g$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "For x ≥ 0, 0 < e^(-x) ≤ 1",
                "symbols": [
                    "(",
                    ")",
                    "[",
                    "]",
                    "/"
                ],
                "accepted": [
                    "(1/2,3/2]",
                    "(0.5,1.5]"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Exact range of $fg$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "Map R_g = (1/2, 3/2] through the strictly increasing function f(u) = 5 - (u - 2)²",
                "symbols": [
                    "(",
                    ")",
                    "[",
                    "]",
                    "/"
                ],
                "accepted": [
                    "(11/4,19/4]",
                    "(2.75,4.75]"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> For $x \\ge 0$, $0 < e^{-x} \\le 1 \\Rightarrow R_g = \\left(\\frac{1}{2}, \\frac{3}{2}\\right] \\subseteq D_f$.<br><strong>(b)</strong> $f(u) = 5 - (u - 2)^2$ strictly increases on $\\left(\\frac{1}{2}, \\frac{3}{2}\\right]$ from $f\\left(\\frac{1}{2}\\right) = \\frac{11}{4}$ to $f\\left(\\frac{3}{2}\\right) = \\frac{19}{4}$, so $R_{fg} = \\left(\\frac{11}{4}, \\frac{19}{4}\\right]$."
    },
    {
        "id": "F-1.1.3-03",
        "skillId": "1.1.3",
        "source": "Modified from TMJC Promo 2023 Q2",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto \\frac{2x + 7}{x - 2}$ for $x \\in \\mathbb{R}$, $x \\neq 2$;<br>$g: x \\mapsto (x - 1)^2 - 2$ for $x \\in \\mathbb{R}$, $0 < x < 3$.<br>Find the exact range of the composite function $fg$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact range of $fg$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "First find R_g = [-2, 2), then map [-2, 2) through f(u) = 2 + 11/(u - 2)",
                "symbols": [
                    "∞",
                    "(",
                    ")",
                    "[",
                    "]",
                    "-",
                    "/"
                ],
                "accepted": [
                    "(-∞,-3/4]",
                    "(-inf,-3/4]",
                    "(-∞,-0.75]"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "For $0 < x < 3$, $R_g = [-2, 2) \\subseteq D_f$.<br>On $[-2, 2)$, $f(u) = 2 + \\frac{11}{u - 2}$ decreases strictly from $f(-2) = -\\frac{3}{4}$ down to $-\\infty$ as $u \\to 2^-$. Thus $R_{fg} = \\left(-\\infty, -\\frac{3}{4}\\right]$."
    },
    {
        "id": "F-1.1.3-04",
        "skillId": "1.1.3",
        "source": "Modified from NJC Promo 2023 Q7",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{2x + 3}{x - 2}$ for $x \\in \\mathbb{R}$, $x \\neq 2$.<br>Another function $g$ has range $(k, k + 10]$, where $k$ is a real constant.<br>Find the set of values of $k$ such that the composite function $fg$ exists.",
        "parts": [
            {
                "id": "p1",
                "label": "Set of values of $k$:",
                "type": "text",
                "placeholder": "Two inequalities joined by or",
                "hint": "Require 2 ∉ (k, k + 10], meaning either k + 10 < 2 or k ≥ 2",
                "symbols": [
                    "≤",
                    "≥",
                    "<",
                    ">",
                    "-"
                ],
                "accepted": [
                    "k<-8 or k≥2",
                    "k<-8 or k>=2",
                    "k≥2 or k<-8",
                    "k>=2 or k<-8"
                ],
                "traps": [
                    {
                        "match": [
                            "k≤-8 or k>2",
                            "k<=-8 or k>2"
                        ],
                        "msg": "Endpoint Bracket Trap: At $k = -8$, $R_g = (-8, 2]$, which includes $2$ and fails! At $k = 2$, $R_g = (2, 12]$, which excludes $2$ and succeeds."
                    }
                ]
            }
        ],
        "solutionHtml": "For $fg$ to exist, $R_g \\subseteq D_f = \\mathbb{R} \\setminus \\{2\\}$, so $2 \\notin (k, k + 10]$.<br>This holds when $k + 10 < 2 \\Rightarrow k < -8$, OR $k \\ge 2$."
    },
    {
        "id": "F-1.1.3-05",
        "skillId": "1.1.3",
        "source": "Modified from HCI Prelim 2025 P1 Q8",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto \\frac{4x - 3}{5x - 4}$ for $x \\in \\mathbb{R}$, $x \\neq \\frac{4}{5}$;<br>$g: x \\mapsto \\left(x - \\frac{1}{5}\\right)^2 + \\frac{2}{5}$ for $x \\in \\mathbb{R}$, $0 < x < \\frac{3}{5}$.<br>Find the exact range of the composite function $fg$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact range of $fg$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "Find R_g = [2/5, 14/25) and evaluate f(u) at the endpoints",
                "symbols": [
                    "(",
                    ")",
                    "[",
                    "]",
                    "/"
                ],
                "accepted": [
                    "(19/30,7/10]"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "For $0 < x < \\frac{3}{5}$, $g$ has minimum $g\\left(\\frac{1}{5}\\right) = \\frac{2}{5}$ and approaches $g\\left(\\frac{3}{5}\\right) = \\frac{14}{25}$, so $R_g = \\left[\\frac{2}{5}, \\frac{14}{25}\\right)$.<br>Since $f(u) = \\frac{4}{5} + \\frac{1}{5(5u - 4)}$ strictly decreases on $\\left[\\frac{2}{5}, \\frac{14}{25}\\right)$, $f\\left(\\frac{2}{5}\\right) = \\frac{7}{10}$ and $f\\left(\\frac{14}{25}\\right) = \\frac{19}{30}$, giving $R_{fg} = \\left(\\frac{19}{30}, \\frac{7}{10}\\right]$."
    },
    {
        "id": "F-1.1.3-06",
        "skillId": "1.1.3",
        "source": "Modified from NYJC Prelim 2025 P1 Q9",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{x + 1}{2x - 3}$ for $x \\in \\mathbb{R}$, $x \\neq \\frac{3}{2}$.<br>Given that $fh(x) = \\frac{3x - 7}{2x - 1}$ for $x \\in \\mathbb{R}$, $x \\neq \\frac{1}{2}, \\frac{13}{4}$, find the simplified expression for $h(x)$.",
        "parts": [
            {
                "id": "p1",
                "label": "$h(x) =$",
                "type": "text",
                "placeholder": "Simplified rational expression",
                "hint": "Find f⁻¹(x) = (3x + 1)/(2x - 1), then compute h(x) = f⁻¹(fh(x))",
                "symbols": [
                    "(",
                    ")",
                    "/",
                    "+",
                    "-"
                ],
                "accepted": [
                    "(11x-22)/(4x-13)",
                    "11(x-2)/(4x-13)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "First, $y = \\frac{x + 1}{2x - 3} \\Rightarrow f^{-1}(x) = \\frac{3x + 1}{2x - 1}$.<br>Then $h(x) = f^{-1}\\left(\\frac{3x - 7}{2x - 1}\\right) = \\frac{3\\left(\\frac{3x - 7}{2x - 1}\\right) + 1}{2\\left(\\frac{3x - 7}{2x - 1}\\right) - 1} = \\frac{9x - 21 + 2x - 1}{6x - 14 - 2x + 1} = \\frac{11x - 22}{4x - 13}$."
    },
    {
        "id": "F-1.1.3-07",
        "skillId": "1.1.3",
        "source": "Modified from YIJC Prelim 2025 P1 Q10",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{1}{x^2 + 2x}$ for $x \\in \\mathbb{R}$, $x < -1$, $x \\neq -2$.<br>Given that $fg(x) = x^2 + 1$ for $x \\in \\mathbb{R}$, find $g(x)$ in terms of $x$.",
        "parts": [
            {
                "id": "p1",
                "label": "$g(x) =$",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "Find f⁻¹(x) = -1 - √(1/x + 1) using x < -1, then substitute u = x² + 1",
                "symbols": [
                    "√",
                    "^2",
                    "(",
                    ")",
                    "/",
                    "+",
                    "-"
                ],
                "accepted": [
                    "-1-√(1/(x^2+1)+1)",
                    "-1-√((x^2+2)/(x^2+1))",
                    "-1-sqrt(1/(x^2+1)+1)",
                    "-1-sqrt((x^2+2)/(x^2+1))"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "$y = \\frac{1}{(x + 1)^2 - 1} \\Rightarrow (x + 1)^2 = \\frac{1}{y} + 1$. Since $x < -1$, $f^{-1}(x) = -1 - \\sqrt{\\frac{1}{x} + 1}$.<br>Hence $g(x) = f^{-1}(x^2 + 1) = -1 - \\sqrt{\\frac{1}{x^2 + 1} + 1}$."
    },
    {
        "id": "F-1.1.3-08",
        "skillId": "1.1.3",
        "source": "Modified from NJC Promo 2024 Q10",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto \\frac{\\sqrt{2}(x - 2)}{x^2 + x - 2}$ for $x \\in \\mathbb{R}$, $x > 2$;<br>$g: x \\mapsto e^{-x} - 1$ for $x \\in \\mathbb{R}$.<br>Find the exact range of the composite function $gf$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact range of $gf$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "Simplify f(x) = √2/(x + 2) for x > 2 to get R_f = (0, √2/4), then apply g(u) = e^(-u) - 1",
                "symbols": [
                    "√",
                    "^",
                    "(",
                    ")",
                    "/",
                    "-"
                ],
                "accepted": [
                    "(e^(-√2/4)-1,0)",
                    "(e^(-sqrt(2)/4)-1,0)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "For $x > 2$, $f(x) = \\frac{\\sqrt{2}(x - 2)}{(x + 2)(x - 1)} = \\frac{\\sqrt{2}}{x + 2}$, so $R_f = \\left(0, \\frac{\\sqrt{2}}{4}\\right)$.<br>Since $g(u) = e^{-u} - 1$ is strictly decreasing on $\\left(0, \\frac{\\sqrt{2}}{4}\\right)$, $R_{gf} = \\left(e^{-\\frac{\\sqrt{2}}{4}} - 1, 0\\right)$."
    },
    {
        "id": "F-1.1.3-09",
        "skillId": "1.1.3",
        "source": "Modified from TMJC Promo 2025 Q9",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto \\frac{2x^2 - 5x + 4}{2(x - 2)}$ for $x \\in \\mathbb{R}$, $x \\neq 2$;<br>$g: x \\mapsto x^2 - x + \\sqrt{2}$ for $x \\in \\mathbb{R}$.<br>Find the exact range of the composite function $gf$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact range of $gf$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "Divide out f(x) = (x - 2) + 1/(x - 2) + 3/2 to find R_f = (-∞, -1/2] ∪ [7/2, ∞), then map through g(u) = (u - 1/2)² - 1/4 + √2",
                "symbols": [
                    "∞",
                    "√",
                    "[",
                    ")",
                    "/",
                    "+"
                ],
                "accepted": [
                    "[3/4+√2,∞)",
                    "[√2+3/4,∞)",
                    "[3/4+sqrt(2),inf)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "$f(x) = (x - 2) + \\frac{1}{x - 2} + \\frac{3}{2}$, giving $R_f = \\left(-\\infty, -\\frac{1}{2}\\right] \\cup \\left[\\frac{7}{2}, \\infty\\right)$.<br>Writing $g(u) = \\left(u - \\frac{1}{2}\\right)^2 - \\frac{1}{4} + \\sqrt{2}$: for $u \\le -\\frac{1}{2}$, $g(u) \\ge 1 - \\frac{1}{4} + \\sqrt{2} = \\frac{3}{4} + \\sqrt{2}$; for $u \\ge \\frac{7}{2}$, $g(u) \\ge 9 - \\frac{1}{4} + \\sqrt{2} = \\frac{35}{4} + \\sqrt{2}$.<br>Taking the union gives $R_{gf} = \\left[\\frac{3}{4} + \\sqrt{2}, \\infty\\right)$."
    },
    {
        "id": "F-1.1.3-10",
        "skillId": "1.1.3",
        "source": "Modified from ASRJC Prelim 2024 P1 Q8",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto |4 + 2x - x^2|$ for $x \\in \\mathbb{R}$, $x \\ge 3.5$;<br>$g: x \\mapsto 4 + e^{ax}$ for $x \\in \\mathbb{R}$, $x \\ge -1$, where $a > 0$.<br>Express the exact range of $fg$ in the form $[A + Be^{-a} + Ce^{-2a}, \\infty)$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact range of $fg$:",
                "type": "text",
                "placeholder": "Interval in terms of a",
                "hint": "R_g = [4 + e^(-a), ∞). Since u > 4, |4 + 2u - u²| = u² - 2u - 4 = (u - 1)² - 5",
                "symbols": [
                    "∞",
                    "^",
                    "[",
                    ")",
                    "+",
                    "-"
                ],
                "accepted": [
                    "[4+6e^(-a)+e^(-2a),∞)",
                    "[4+6e^(-a)+e^(-2a),inf)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "Since $a > 0$, $R_g = [4 + e^{-a}, \\infty) \\subseteq [3.5, \\infty) = D_f$.<br>For $u \\ge 4 + e^{-a} > 4$, $4 + 2u - u^2 < 0$, so $f(u) = u^2 - 2u - 4 = (u - 1)^2 - 5$.<br>At $u = 4 + e^{-a}$, $f(4 + e^{-a}) = (3 + e^{-a})^2 - 5 = 4 + 6e^{-a} + e^{-2a}$. Thus $R_{fg} = [4 + 6e^{-a} + e^{-2a}, \\infty)$."
    },
    {
        "id": "F-1.1.3-11",
        "skillId": "1.1.3",
        "source": "Modified from DHS Prelim 2023 P1 Q11",
        "tier": 4,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto a + \\frac{3a}{(x + 3)(x - 1)}$ for $x \\in \\mathbb{R}$, $x \\ge 2$, where $a > 0$.<br>(a) Given that the composite function $ff$ exists, state the condition on $a$.<br>(b) When $a = 5$, find the exact range of $ff$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Condition on $a$:",
                "type": "text",
                "placeholder": "Inequality for a",
                "hint": "On [2, ∞), R_f = (a, 8a/5]; require R_f ⊆ [2, ∞)",
                "symbols": [
                    "≥",
                    ">"
                ],
                "accepted": [
                    "a≥2",
                    "a>=2"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Exact range of $ff$ when $a = 5$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "Map R_f = (5, 8] through f(u) = 5 + 15/((u + 3)(u - 1))",
                "symbols": [
                    "(",
                    ")",
                    "[",
                    "]",
                    "/"
                ],
                "accepted": [
                    "[400/77,175/32)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> For $x \\ge 2$, $(x + 3)(x - 1)$ strictly increases from $5$ to $\\infty$, so $R_f = \\left(a, \\frac{8a}{5}\\right]$. For $ff$ to exist, $R_f \\subseteq [2, \\infty) \\iff a \\ge 2$.<br><strong>(b)</strong> When $a = 5$, $R_f = (5, 8]$. Evaluating $f$ at the endpoints gives $f(8) = 5 + \\frac{15}{77} = \\frac{400}{77}$ and $\\lim_{u \\to 5^+} f(u) = 5 + \\frac{15}{32} = \\frac{175}{32}$, so $R_{ff} = \\left[\\frac{400}{77}, \\frac{175}{32}\\right)$."
    },
    {
        "id": "F-1.1.3-12",
        "skillId": "1.1.3",
        "source": "Modified from EJC Prelim 2024 P1 Q9",
        "tier": 4,
        "ao": "AO2 • AO3",
        "promptHtml": "Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto \\frac{1}{x^2 - 4}$ for $x \\in \\mathbb{R}$, $x \\neq \\pm 2$;<br>$g: x \\mapsto \\frac{1}{x - 1}$ for $x \\in \\mathbb{R}$, $x \\neq \\frac{1}{2}, 1, \\frac{3}{2}$.<br>Find the exact range of the composite function $fg$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact range of $fg$:",
                "type": "text",
                "placeholder": "Union of two intervals",
                "hint": "R_g = ℝ \\ {-2, 0, 2}, so u² ∈ [0, ∞) \\ {4} and u² - 4 ∈ [-4, 0) ∪ (0, ∞)",
                "symbols": [
                    "∞",
                    "U",
                    "∪",
                    "(",
                    ")",
                    "[",
                    "]",
                    "-",
                    "/"
                ],
                "accepted": [
                    "(-∞,-1/4]U(0,∞)",
                    "(-inf,-1/4]U(0,inf)",
                    "(-∞,-1/4]∪(0,∞)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "$R_g = \\mathbb{R} \\setminus \\{-2, 0, 2\\}$. For $u \\in R_g$, $u^2 \\in [0, \\infty) \\setminus \\{4\\}$, so $u^2 - 4 \\in [-4, 0) \\cup (0, \\infty)$.<br>Taking reciprocals gives $R_{fg} = \\left(-\\infty, -\\frac{1}{4}\\right] \\cup (0, \\infty)$."
    },
    {
        "id": "F-1.1.4-01",
        "skillId": "1.1.4",
        "source": "Modified from HCI Prelim 2025 P1 Q8",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{ax - 3}{5x - 4}$ for $x \\in \\mathbb{R}$, $x \\neq \\frac{4}{5}$, where $a$ is a real constant.<br>(a) Given that $f$ is self-inverse, find the value of $a$.<br>(b) Hence evaluate the exact value of $f^{2025}(2)$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $a =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "Find f⁻¹(x) = (4x - 3)/(5x - a) and match denominators with f(x)",
                "symbols": [],
                "accepted": [
                    "4"
                ],
                "traps": [
                    {
                        "match": [
                            "-4"
                        ],
                        "msg": "Sign Trap: Rearranging $y = \\frac{ax-3}{5x-4}$ gives $x = \\frac{4y-3}{5y-a}$, so matching $5x - a = 5x - 4$ gives $a = 4$."
                    }
                ]
            },
            {
                "id": "p2",
                "label": "(b) Exact value of $f^{2025}(2) =$",
                "type": "text",
                "placeholder": "Exact fraction",
                "hint": "Since f²(x) = x and 2025 is odd, f²⁰²⁵(2) = f(2)",
                "symbols": [
                    "/"
                ],
                "accepted": [
                    "5/6"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $f^{-1}(x) = \\frac{4x - 3}{5x - a}$. Comparing with $f(x) = \\frac{ax - 3}{5x - 4}$ gives $a = 4$.<br><strong>(b)</strong> Since $f^2(x) = x$ and $2025$ is odd, $f^{2025}(2) = f(2) = \\frac{8 - 3}{10 - 4} = \\frac{5}{6}$."
    },
    {
        "id": "F-1.1.4-02",
        "skillId": "1.1.4",
        "source": "Modified from NJC Promo 2025 Q10",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "The self-inverse function $g$ is defined by $g: x \\mapsto \\frac{7 - 6x}{6 - x}$ for $x \\in \\mathbb{R}$, $x < 6$.<br>Evaluate the exact value of $\\frac{g^{2026}(1)}{g^{2025}(1)}$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact value =",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "Since g²(x) = x, g^(even)(1) = 1 and g^(odd)(1) = g(1)",
                "symbols": [],
                "accepted": [
                    "5"
                ],
                "traps": [
                    {
                        "match": [
                            "1/5",
                            "0.2"
                        ],
                        "msg": "Parity Swap Trap: $2026$ is even so $g^{2026}(1) = 1$, while $2025$ is odd so $g^{2025}(1) = g(1) = \\frac{1}{5}$."
                    }
                ]
            }
        ],
        "solutionHtml": "Since $g$ is self-inverse, $g^2(x) = x$. Thus $g^{2026}(1) = 1$ and $g^{2025}(1) = g(1) = \\frac{7 - 6}{6 - 1} = \\frac{1}{5}$.<br>Therefore, $\\frac{g^{2026}(1)}{g^{2025}(1)} = \\frac{1}{1/5} = 5$."
    },
    {
        "id": "F-1.1.4-03",
        "skillId": "1.1.4",
        "source": "Modified from MI Prelim 2023 P1 Q6",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto -\\frac{x}{2x + 1}$ for $x \\in \\mathbb{R}$, $x \\neq -\\frac{1}{2}$.<br>Given that $f$ is self-inverse, evaluate the exact value of $f^{2023}(5)$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact value of $f^{2023}(5) =$",
                "type": "text",
                "placeholder": "Exact fraction",
                "hint": "2023 is odd, so f²⁰²³(5) = f(5)",
                "symbols": [
                    "/",
                    "-"
                ],
                "accepted": [
                    "-5/11"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "Since $f$ is self-inverse and $2023$ is odd, $f^{2023}(5) = f(5) = -\\frac{5}{2(5) + 1} = -\\frac{5}{11}$."
    },
    {
        "id": "F-1.1.4-04",
        "skillId": "1.1.4",
        "source": "Modified from VJC Prelim 2025 P1 Q2",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{x - 1}{x}$ for $x \\in \\mathbb{R}$, $x \\neq 0, 1$.<br>(a) Find simplified expressions for $f^2(x)$ and $f^3(x)$.<br>(b) Hence evaluate the exact value of $f^{2030}(5)$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $f^2(x) =$",
                "type": "text",
                "placeholder": "Simplified rational expression",
                "hint": "Compute f((x - 1)/x)",
                "symbols": [
                    "(",
                    ")",
                    "/",
                    "-"
                ],
                "accepted": [
                    "1/(1-x)",
                    "-1/(x-1)"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) $f^3(x) =$",
                "type": "text",
                "placeholder": "Simplified expression",
                "hint": "Compute f(1/(1 - x))",
                "symbols": [],
                "accepted": [
                    "x"
                ],
                "traps": []
            },
            {
                "id": "p3",
                "label": "(c) Exact value of $f^{2030}(5) =$",
                "type": "text",
                "placeholder": "Exact fraction",
                "hint": "Divide 2030 by 3: 2030 = 3(676) + 2, so f²⁰³⁰(5) = f²(5)",
                "symbols": [
                    "/",
                    "-"
                ],
                "accepted": [
                    "-1/4",
                    "-0.25"
                ],
                "traps": [
                    {
                        "match": [
                            "4/5",
                            "0.8"
                        ],
                        "msg": "Remainder Trap: $2030 = 3(676) + 2$, so $f^{2030}(5) = f^2(5) = \\frac{1}{1 - 5} = -\\frac{1}{4}$, not $f(5) = \\frac{4}{5}$."
                    }
                ]
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $f^2(x) = \\frac{\\frac{x-1}{x} - 1}{\\frac{x-1}{x}} = \\frac{1}{1 - x}$, and $f^3(x) = \\frac{\\frac{1}{1-x} - 1}{\\frac{1}{1-x}} = x$.<br><strong>(b)</strong> Since $2030 = 3(676) + 2$, $f^{2030}(5) = f^2(5) = \\frac{1}{1 - 5} = -\\frac{1}{4}$."
    },
    {
        "id": "F-1.1.4-05",
        "skillId": "1.1.4",
        "source": "Modified from MI Prelim 2025 P2 Q5",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $g$ is defined by $g: x \\mapsto \\frac{x - 3}{x - 1}$ for $x \\in \\mathbb{R}$, $x \\neq 1$.<br>Given that $g$ is self-inverse, solve the equation $g^2(x) = -g^{-1}(x)$ without using a calculator.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact solutions (comma-separated) =",
                "type": "text",
                "placeholder": "Two surds separated by comma",
                "hint": "Replace g²(x) with x and g⁻¹(x) with g(x)",
                "symbols": [
                    "√",
                    ",",
                    "-"
                ],
                "accepted": [
                    "√3,-√3",
                    "-√3,√3",
                    "sqrt(3),-sqrt(3)",
                    "-sqrt(3),sqrt(3)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "Since $g$ is self-inverse, $g^2(x) = x$ and $g^{-1}(x) = g(x)$.<br>Thus $x = -\\frac{x - 3}{x - 1} \\Rightarrow x^2 - x = -x + 3 \\Rightarrow x^2 = 3 \\Rightarrow x = \\pm\\sqrt{3}$."
    },
    {
        "id": "F-1.1.4-06",
        "skillId": "1.1.4",
        "source": "Modified from SAJC Promo 2025 Q5",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $g$ is defined by $g: x \\mapsto \\frac{x + 4}{2x - 1}$ for $x \\in \\mathbb{R}$, $x \\neq \\frac{1}{2}$.<br>Find the values of $c$ such that $g^{2024}(c) = g^{-1}(c)$.",
        "parts": [
            {
                "id": "p1",
                "label": "Values of $c$ (comma-separated) =",
                "type": "text",
                "placeholder": "Two integers separated by comma",
                "hint": "g is self-inverse, so g²⁰²⁴(c) = c and g⁻¹(c) = g(c)",
                "symbols": [
                    ",",
                    "-"
                ],
                "accepted": [
                    "2,-1",
                    "-1,2"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "$g^{-1}(x) = \\frac{x + 4}{2x - 1} = g(x)$, so $g$ is self-inverse and $g^{2024}(c) = c$.<br>Solving $c = \\frac{c + 4}{2c - 1} \\Rightarrow 2c^2 - 2c - 4 = 0 \\Rightarrow (c - 2)(c + 1) = 0 \\Rightarrow c = 2$ or $c = -1$."
    },
    {
        "id": "F-1.1.4-07",
        "skillId": "1.1.4",
        "source": "Modified from SAJC Prelim 2021 P2 Q1",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The self-inverse function $f$ is defined by $f: x \\mapsto \\frac{ax + 7a^2}{x - a}$ for $x \\in \\mathbb{R}$, $x \\neq a$, where $0 < a < 1$.<br>Evaluate $f^{241}\\left(\\frac{1}{a}\\right)$ in terms of $a$ as a single simplified fraction.",
        "parts": [
            {
                "id": "p1",
                "label": "$f^{241}\\left(\\frac{1}{a}\\right) =$",
                "type": "text",
                "placeholder": "Simplified fraction in terms of a",
                "hint": "241 is odd, so f²⁴¹(1/a) = f(1/a); multiply numerator and denominator by a",
                "symbols": [
                    "^2",
                    "^3",
                    "(",
                    ")",
                    "/",
                    "+",
                    "-"
                ],
                "accepted": [
                    "(a+7a^3)/(1-a^2)",
                    "(7a^3+a)/(1-a^2)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "Since $f$ is self-inverse and $241$ is odd, $f^{241}\\left(\\frac{1}{a}\\right) = f\\left(\\frac{1}{a}\\right) = \\frac{a\\left(\\frac{1}{a}\\right) + 7a^2}{\\frac{1}{a} - a} = \\frac{a(1 + 7a^2)}{1 - a^2} = \\frac{a + 7a^3}{1 - a^2}$."
    },
    {
        "id": "F-1.1.4-08",
        "skillId": "1.1.4",
        "source": "Modified from ACJC Prelim 2021 P1 Q3",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{a}{2 - x}$ for $x \\in \\mathbb{R}$, $x \\neq 0, 2$, where $a$ is a non-zero constant.<br>(a) Find the value of $a$ such that $f^2(x) = f^{-1}(x)$ for all $x \\in D_f$.<br>(b) Using this value of $a$, find the simplified expression for $f^{2021}(x)$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $a =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "Compute f²(x) = a(2 - x)/(4 - a - 2x) and equate to f⁻¹(x) = (2x - a)/x",
                "symbols": [],
                "accepted": [
                    "4"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) $f^{2021}(x) =$",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "f³(x) = x and 2021 = 3(673) + 2, so f²⁰²¹(x) = f²(x) = f⁻¹(x)",
                "symbols": [
                    "(",
                    ")",
                    "/",
                    "-"
                ],
                "accepted": [
                    "2-4/x",
                    "(2x-4)/x"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $f^2(x) = \\frac{a}{2 - \\frac{a}{2 - x}} = \\frac{a(2 - x)}{4 - a - 2x}$, while $f^{-1}(x) = 2 - \\frac{a}{x} = \\frac{2x - a}{x}$. Comparing denominators requires $4 - a = 0 \\Rightarrow a = 4$.<br><strong>(b)</strong> With $a = 4$, $f^3(x) = f(f^{-1}(x)) = x$. Since $2021 = 3(673) + 2$, $f^{2021}(x) = f^2(x) = 2 - \\frac{4}{x}$."
    },
    {
        "id": "F-1.1.4-09",
        "skillId": "1.1.4",
        "source": "Modified from NYJC Prelim 2021 P1 Q5",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "Functions $g$ and $h$ are defined by:<br>$g: x \\mapsto \\ln\\left(\\frac{e^x + 5}{e^x - 1}\\right)$ for $x \\in \\mathbb{R}$, $x > 0$;<br>$h: x \\mapsto 1 + \\sqrt{9 - (x - 2)^2}$ for $x \\in \\mathbb{R}$, $-1 \\le x \\le 5$.<br>Given that $g$ is self-inverse, find the exact solutions of $g^{2021}h(x) = \\ln 2$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact solutions (comma-separated) =",
                "type": "text",
                "placeholder": "Two exact expressions separated by comma",
                "hint": "g²⁰²¹(h(x)) = g(h(x)) = ln 2 ⇒ h(x) = ln 7",
                "symbols": [
                    "√",
                    "ln",
                    "(",
                    ")",
                    "+",
                    "-",
                    ","
                ],
                "accepted": [
                    "2+√(9-(ln7-1)^2),2-√(9-(ln7-1)^2)",
                    "2-√(9-(ln7-1)^2),2+√(9-(ln7-1)^2)",
                    "2+√((4-ln7)(2+ln7)),2-√((4-ln7)(2+ln7))",
                    "2-√((4-ln7)(2+ln7)),2+√((4-ln7)(2+ln7))"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "Since $g$ is self-inverse, $g^{2021}h(x) = g(h(x)) = \\ln 2 \\Rightarrow \\frac{e^{h(x)} + 5}{e^{h(x)} - 1} = 2 \\Rightarrow e^{h(x)} = 7 \\Rightarrow h(x) = \\ln 7$.<br>Solving $1 + \\sqrt{9 - (x - 2)^2} = \\ln 7 \\Rightarrow (x - 2)^2 = 9 - (\\ln 7 - 1)^2 \\Rightarrow x = 2 \\pm \\sqrt{9 - (\\ln 7 - 1)^2}$."
    },
    {
        "id": "F-1.1.4-10",
        "skillId": "1.1.4",
        "source": "Modified from NJC Prelim 2023 P2 Q4",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $g$ is defined by $g: x \\mapsto -\\frac{b^2}{x - b}$ for $x \\in \\mathbb{R}$, $x \\neq 0, b$, where $b > 0$.<br>Given that $g^2(x) = g^{-1}(x)$, evaluate $g^{2024}(2b)$ in terms of $b$.",
        "parts": [
            {
                "id": "p1",
                "label": "$g^{2024}(2b) =$",
                "type": "text",
                "placeholder": "Expression in terms of b",
                "hint": "g²(x) = g⁻¹(x) implies g³(x) = x; divide 2024 by 3 to find the remainder",
                "symbols": [
                    "/"
                ],
                "accepted": [
                    "b/2",
                    "0.5b"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "Since $g^2(x) = g^{-1}(x)$, applying $g$ gives $g^3(x) = x$.<br>Because $2024 = 3(674) + 2$, $g^{2024}(2b) = g^2(2b) = g(g(2b)) = g(-b) = -\\frac{b^2}{-2b} = \\frac{b}{2}$."
    },
    {
        "id": "F-1.1.4-11",
        "skillId": "1.1.4",
        "source": "Modified from SAJC Prelim 2024 P2 Q3",
        "tier": 4,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by $f: x \\mapsto \\frac{ax + b}{x - 2}$ for $x \\in \\mathbb{R}$, $x \\neq 2$, where $a$ and $b$ are real constants.<br>Given that $f$ is self-inverse:<br>(a) Find the value of $a$ and the value that $b$ cannot take.<br>(b) Express $f^{2025}(1)$ in terms of $b$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $a =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "Compare f⁻¹(x) = (2x + b)/(x - a) with f(x)",
                "symbols": [],
                "accepted": [
                    "2"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Excluded value of $b =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "If b = -4, (2x - 4)/(x - 2) simplifies to the constant 2, which is not one-one",
                "symbols": [
                    "-"
                ],
                "accepted": [
                    "-4"
                ],
                "traps": []
            },
            {
                "id": "p3",
                "label": "(c) $f^{2025}(1) =$",
                "type": "text",
                "placeholder": "Expression in terms of b",
                "hint": "2025 is odd, so f²⁰²⁵(1) = f(1)",
                "symbols": [
                    "-"
                ],
                "accepted": [
                    "-2-b",
                    "-b-2"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $f^{-1}(x) = \\frac{2x + b}{x - a} = \\frac{ax + b}{x - 2} \\Rightarrow a = 2$. If $b = -4$, $f(x) = \\frac{2(x-2)}{x-2} = 2$ (not one-one), so $b \\neq -4$.<br><strong>(b)</strong> $f^{2025}(1) = f(1) = \\frac{2(1) + b}{1 - 2} = -2 - b$."
    },
    {
        "id": "F-1.1.4-12",
        "skillId": "1.1.4",
        "source": "Modified from NYJC Prelim 2023 P1 Q6",
        "tier": 4,
        "ao": "AO2 • AO3",
        "promptHtml": "Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto \\frac{3x + 18}{2x - 3}$ for $x \\in \\mathbb{R}$, $-6 \\le x \\le 0$ or $x > \\frac{3}{2}$;<br>$g: x \\mapsto ex$ for $x \\in \\mathbb{R}$.<br>(a) Given that $f$ is self-inverse, state the solution set for $f(x) = f^{-1}(x)$.<br>(b) State the exact range of $g^{23}f$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Solution set:",
                "type": "text",
                "placeholder": "Union of two intervals",
                "hint": "Since f(x) = f⁻¹(x) for all x in D_f, the solution set is the entire domain of f",
                "symbols": [
                    "∞",
                    "U",
                    "∪",
                    "(",
                    ")",
                    "[",
                    "]",
                    "-",
                    "/"
                ],
                "accepted": [
                    "[-6,0]U(3/2,∞)",
                    "[-6,0]U(3/2,inf)",
                    "[-6,0]∪(3/2,∞)",
                    "[-6,0]U(1.5,∞)"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Exact range of $g^{23}f$:",
                "type": "text",
                "placeholder": "Union of two intervals",
                "hint": "R_f = D_f = [-6, 0] ∪ (3/2, ∞), and g²³(u) = e²³u",
                "symbols": [
                    "∞",
                    "U",
                    "∪",
                    "^",
                    "(",
                    ")",
                    "[",
                    "]",
                    "-",
                    "/"
                ],
                "accepted": [
                    "[-6e^23,0]U(3e^23/2,∞)",
                    "[-6e^23,0]U(1.5e^23,∞)",
                    "[-6e^23,0]∪(3e^23/2,∞)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> Since $f$ is self-inverse, $f(x) = f^{-1}(x)$ holds for every $x \\in D_f = [-6, 0] \\cup \\left(\\frac{3}{2}, \\infty\\right)$.<br><strong>(b)</strong> Since $R_f = D_{f^{-1}} = [-6, 0] \\cup \\left(\\frac{3}{2}, \\infty\\right)$ and $g^{23}(u) = e^{23}u$, $R_{g^{23}f} = [-6e^{23}, 0] \\cup \\left(\\frac{3}{2}e^{23}, \\infty\\right)$."
    },
    {
        "id": "F-1.1.5-01",
        "skillId": "1.1.5",
        "source": "Modified from JPJC Prelim 2023 P1 Q5",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "The function $f$ is defined for all $x \\in \\mathbb{R}$ by:<svg viewBox=\"0 0 340 190\" style=\"max-width:340px;display:block;margin:10px auto;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:6px;\">\n  <line x1=\"20\" y1=\"155\" x2=\"320\" y2=\"155\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <line x1=\"65\" y1=\"15\" x2=\"65\" y2=\"175\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n  <!-- Period 4: (0,4) to (2,0) parabola 4-x^2, then (2,0) to (4,4) line 2x-4 -->\n  <path d=\"M 65 45 Q 105 55 125 155\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n  <line x1=\"125\" y1=\"155\" x2=\"185\" y2=\"45\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n  <!-- Next period [4, 8] -->\n  <path d=\"M 185 45 Q 225 55 245 155\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n  <line x1=\"245\" y1=\"155\" x2=\"305\" y2=\"45\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n  <text x=\"52\" y=\"48\" font-size=\"10\" fill=\"#1e293b\">4</text>\n  <text x=\"122\" y=\"168\" font-size=\"10\" fill=\"#1e293b\">2</text>\n  <text x=\"182\" y=\"168\" font-size=\"10\" fill=\"#1e293b\">4</text>\n  <text x=\"242\" y=\"168\" font-size=\"10\" fill=\"#1e293b\">6</text>\n  <text x=\"302\" y=\"168\" font-size=\"10\" fill=\"#1e293b\">8</text>\n</svg>$$f(x) = \\begin{cases} 4 - x^2 & \\text{for } 0 < x \\le 2, \\\\ 2x - 4 & \\text{for } 2 < x \\le 4, \\end{cases}$$and $f(x) = f(x + 4)$ for all real values of $x$.<br>Evaluate the exact value of $f(45) + f(-3)$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact value of $f(45) + f(-3) =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "Use periodicity with period 4: 45 = 4(11) + 1 and -3 = 4(-1) + 1",
                "symbols": [],
                "accepted": [
                    "6"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "Since $f$ has period $4$: $45 = 4(11) + 1 \\Rightarrow f(45) = f(1) = 4 - 1^2 = 3$, and $-3 = 4(-1) + 1 \\Rightarrow f(-3) = f(1) = 3$.<br>Hence $f(45) + f(-3) = 3 + 3 = 6$."
    },
    {
        "id": "F-1.1.5-02",
        "skillId": "1.1.5",
        "source": "Modified from HCI Promo 2025 Q8",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "Functions $f$ and $g$ are defined by:<br>$f: x \\mapsto \\pi x$ for $x \\in \\mathbb{R}$;<br>$$g(x) = \\begin{cases} \\sin x & \\text{for } 0 \\le x \\le \\frac{\\pi}{2}, \\\\ \\cos x + 1 & \\text{for } \\frac{\\pi}{2} < x \\le \\pi. \\end{cases}$$<br>Without finding $f^{-1}$, find the exact solution to the equation $f^{-1}(x) = g\\left(\\frac{3\\pi}{4}\\right)$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact value of $x =$",
                "type": "text",
                "placeholder": "Exact expression in terms of π",
                "hint": "First evaluate k = g(3π/4) using the second branch, then use f⁻¹(x) = k ⇔ x = f(k)",
                "symbols": [
                    "π",
                    "√",
                    "(",
                    ")",
                    "/",
                    "-"
                ],
                "accepted": [
                    "π(1-1/√2)",
                    "π(1-√2/2)",
                    "π-π√2/2",
                    "pi*(1-sqrt(2)/2)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "Since $\\frac{3\\pi}{4} \\in \\left(\\frac{\\pi}{2}, \\pi\\right]$, $g\\left(\\frac{3\\pi}{4}\\right) = \\cos\\left(\\frac{3\\pi}{4}\\right) + 1 = 1 - \\frac{\\sqrt{2}}{2}$.<br>Now $f^{-1}(x) = 1 - \\frac{\\sqrt{2}}{2} \\iff x = f\\left(1 - \\frac{\\sqrt{2}}{2}\\right) = \\pi\\left(1 - \\frac{\\sqrt{2}}{2}\\right)$."
    },
    {
        "id": "F-1.1.5-03",
        "skillId": "1.1.5",
        "source": "Modified from DHS Promo 2025 Q9",
        "tier": 1,
        "ao": "AO1",
        "promptHtml": "The function $f$ is defined by:<br>$$f(x) = \\begin{cases} 1.5x + 6 & \\text{for } x \\le 0, \\\\ x^2 & \\text{for } 0 < x \\le 3. \\end{cases}$$<br>Find all exact solutions of the equation $f(x) = 4$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact solutions (comma-separated) =",
                "type": "text",
                "placeholder": "Two values separated by comma",
                "hint": "Check both branches: 1.5x + 6 = 4 (for x ≤ 0) and x² = 4 (for 0 < x ≤ 3)",
                "symbols": [
                    "/",
                    ",",
                    "-"
                ],
                "accepted": [
                    "-4/3,2",
                    "2,-4/3"
                ],
                "traps": [
                    {
                        "match": [
                            "-4/3,2,-2",
                            "-2,-4/3,2"
                        ],
                        "msg": "Branch Domain Trap: $x = -2$ does not lie in the second branch's domain $0 < x \\le 3$."
                    }
                ]
            }
        ],
        "solutionHtml": "On the first branch ($x \\le 0$): $1.5x + 6 = 4 \\Rightarrow x = -\\frac{4}{3} \\le 0$ (valid).<br>On the second branch ($0 < x \\le 3$): $x^2 = 4 \\Rightarrow x = 2$ (reject $x = -2$).<br>Hence $x = -\\frac{4}{3}$ or $x = 2$."
    },
    {
        "id": "F-1.1.5-04",
        "skillId": "1.1.5",
        "source": "Modified from TJC Prelim 2023 P2 Q2",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by:<br>$$f: x \\mapsto \\begin{cases} 2 + \\sqrt{x} & \\text{for } 0 < x < 4, \\\\ 12x - x^2 - 28 & \\text{for } 4 \\le x \\le 5. \\end{cases}$$<br>(a) State the domain of the second branch of $f^{-1}(x)$ corresponding to $4 \\le x \\le 5$.<br>(b) Find the rule for $f^{-1}(x)$ on this branch.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Domain of this branch of $f^{-1}$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "Evaluate f(4) and f(5) for 12x - x² - 28 = 8 - (x - 6)²",
                "symbols": [
                    "[",
                    "]",
                    ","
                ],
                "accepted": [
                    "[4,7]"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Rule for $f^{-1}(x)$ on $[4, 7]$:",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "Complete the square: 8 - (x - 6)² = y, and select x ≤ 5 < 6",
                "symbols": [
                    "√",
                    "(",
                    ")",
                    "-"
                ],
                "accepted": [
                    "6-√(8-x)",
                    "6-sqrt(8-x)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> For $4 \\le x \\le 5$, $f(x) = 8 - (x - 6)^2$ increases from $f(4) = 4$ to $f(5) = 7$, giving domain $[4, 7]$.<br><strong>(b)</strong> $(x - 6)^2 = 8 - y$ with $x \\le 5 < 6 \\Rightarrow f^{-1}(x) = 6 - \\sqrt{8 - x}$."
    },
    {
        "id": "F-1.1.5-05",
        "skillId": "1.1.5",
        "source": "Modified from NJC Prelim 2025 P1 Q11",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by:<br>$$f(x) = \\begin{cases} \\frac{a}{2} + \\frac{4}{3}\\left(x - \\frac{1}{2}\\right)^2 & \\text{for } x \\in \\mathbb{R},\\; \\frac{1}{2} < x < 2, \\\\ \\frac{a}{x} & \\text{for } x \\in \\mathbb{R},\\; x \\ge 2, \\end{cases}$$where $a$ is a positive constant.<br>Given that $g(x) = 3 + e^x$ for $x \\in \\mathbb{R}$, find the exact value of $k$ such that $fg(k) = \\frac{a}{7}$.",
        "parts": [
            {
                "id": "p1",
                "label": "Exact value of $k =$",
                "type": "text",
                "placeholder": "Exact logarithmic expression",
                "hint": "Since a/7 ≤ a/2, g(k) lies in the second branch x ≥ 2 where f(u) = a/u",
                "symbols": [
                    "ln"
                ],
                "accepted": [
                    "ln 4",
                    "ln(4)",
                    "ln4"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "The first branch outputs $\\left(\\frac{a}{2}, \\frac{a}{2} + 3\\right)$, while the second branch outputs $\\left(0, \\frac{a}{2}\\right]$.<br>Since $\\frac{a}{7} \\in \\left(0, \\frac{a}{2}\\right]$, we solve $\\frac{a}{g(k)} = \\frac{a}{7} \\Rightarrow g(k) = 7 \\Rightarrow 3 + e^k = 7 \\Rightarrow k = \\ln 4$."
    },
    {
        "id": "F-1.1.5-06",
        "skillId": "1.1.5",
        "source": "Modified from SAJC Prelim 2025 P1 Q4",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by:<br>$$f(x) = \\begin{cases} a^2 - x^2 & \\text{for } 0 < x \\le a, \\\\ a(x - a) & \\text{for } a < x \\le 2a, \\end{cases}$$and $f(x) = f(x + 2a)$ for all real values of $x$, where $a$ is a positive constant.<br>Evaluate $f\\left(\\frac{101a}{2}\\right)$ in terms of $a$.",
        "parts": [
            {
                "id": "p1",
                "label": "$f\\left(\\frac{101a}{2}\\right) =$",
                "type": "text",
                "placeholder": "Expression in terms of a",
                "hint": "Period is 2a: 101a/2 = 50.5a = 25(2a) + 0.5a",
                "symbols": [
                    "^2",
                    "/"
                ],
                "accepted": [
                    "3a^2/4",
                    "(3/4)a^2",
                    "0.75a^2"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "Since $f$ has period $2a$, $\\frac{101a}{2} = 50.5a = 25(2a) + \\frac{a}{2}$.<br>Thus $f\\left(\\frac{101a}{2}\\right) = f\\left(\\frac{a}{2}\\right) = a^2 - \\left(\\frac{a}{2}\\right)^2 = \\frac{3}{4}a^2$."
    },
    {
        "id": "F-1.1.5-07",
        "skillId": "1.1.5",
        "source": "Modified from NJC Prelim 2022 P2 Q2",
        "tier": 2,
        "ao": "AO1 • AO2",
        "promptHtml": "The function $f$ is defined by:<br>$$f(x) = \\begin{cases} 3x^2 + 2 & \\text{for } x \\in \\mathbb{R},\\; 0 < x \\le 1, \\\\ \\frac{1}{x} & \\text{for } x \\in \\mathbb{R},\\; x > 1. \\end{cases}$$<br>(a) Find the rule for $f^2(x)$ when $0 < x \\le 1$.<br>(b) Find the rule for $f^2(x)$ when $x > 1$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $f^2(x)$ for $0 < x \\le 1$:",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "For 0 < x ≤ 1, f(x) ∈ (2, 5] ⊆ (1, ∞), so feed f(x) into the second branch 1/u",
                "symbols": [
                    "^2",
                    "(",
                    ")",
                    "/",
                    "+"
                ],
                "accepted": [
                    "1/(3x^2+2)"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) $f^2(x)$ for $x > 1$:",
                "type": "text",
                "placeholder": "Expression in terms of x",
                "hint": "For x > 1, f(x) = 1/x ∈ (0, 1) ⊆ (0, 1], so feed f(x) into the first branch 3u² + 2",
                "symbols": [
                    "^2",
                    "/",
                    "+"
                ],
                "accepted": [
                    "3/x^2+2",
                    "(3+2x^2)/x^2",
                    "(2x^2+3)/x^2"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> For $0 < x \\le 1$, $f(x) = 3x^2 + 2 \\in (2, 5] \\subseteq (1, \\infty)$, so $f^2(x) = \\frac{1}{3x^2 + 2}$.<br><strong>(b)</strong> For $x > 1$, $f(x) = \\frac{1}{x} \\in (0, 1) \\subseteq (0, 1]$, so $f^2(x) = 3\\left(\\frac{1}{x}\\right)^2 + 2 = \\frac{3}{x^2} + 2$."
    },
    {
        "id": "F-1.1.5-08",
        "skillId": "1.1.5",
        "source": "Modified from ACJC Prelim 2024 P2 Q5",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by:<br>$$f(x) = \\begin{cases} [\\ln(x + 2)]^2 + 1 & \\text{for } x \\in \\mathbb{R},\\; -2 < x \\le -1, \\\\ \\frac{1}{x + 2} & \\text{for } x \\in \\mathbb{R},\\; x > -1. \\end{cases}$$<br>(a) Find the exact range of $f^2$.<br>(b) Find the exact value of $x$ such that $f^2(2) = f(x)$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Exact range of $f^2$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "R_f = (0, ∞); map (0, ∞) through f(u) = 1/(u + 2)",
                "symbols": [
                    "(",
                    ")",
                    "/"
                ],
                "accepted": [
                    "(0,1/2)",
                    "(0,0.5)"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Exact value of $x =$",
                "type": "text",
                "placeholder": "Exact fraction",
                "hint": "Since f is one-one, f(f(2)) = f(x) implies x = f(2)",
                "symbols": [
                    "/"
                ],
                "accepted": [
                    "1/4",
                    "0.25"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> On $(-2, -1]$, $f(x) \\in [1, \\infty)$; on $(-1, \\infty)$, $f(x) \\in (0, 1)$, so $R_f = (0, \\infty)$. Mapping $u \\in (0, \\infty)$ through $f(u) = \\frac{1}{u + 2}$ gives $R_{f^2} = \\left(0, \\frac{1}{2}\\right)$.<br><strong>(b)</strong> Since $f$ is one-one, $f(x) = f(f(2)) \\Rightarrow x = f(2) = \\frac{1}{2 + 2} = \\frac{1}{4}$."
    },
    {
        "id": "F-1.1.5-09",
        "skillId": "1.1.5",
        "source": "Modified from DHS Prelim 2024 P2 Q4",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by:<br>$$f(x) = \\begin{cases} 2x & \\text{for } 1 \\le x < 8, \\\\ \\frac{x}{2} + 12 & \\text{for } 8 \\le x \\le 30. \\end{cases}$$<br>(a) Solve the equation $f(x) = f^{-1}(x)$.<br>(b) Find the exact range of $f^2$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Solution $x =$",
                "type": "text",
                "placeholder": "Enter integer",
                "hint": "Check where the graph of y = f(x) intersects y = x",
                "symbols": [],
                "accepted": [
                    "24"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Exact range of $f^2$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "R_f = [2, 27]; map [2, 8) through 2u and [8, 27] through u/2 + 12",
                "symbols": [
                    "[",
                    "]",
                    "/",
                    "."
                ],
                "accepted": [
                    "[4,25.5]",
                    "[4,51/2]"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> On $[1, 8)$, $2x = x \\Rightarrow x = 0 \\notin [1, 8)$. On $[8, 30]$, $\\frac{x}{2} + 12 = x \\Rightarrow x = 24$.<br><strong>(b)</strong> $R_f = [2, 16) \\cup [16, 27] = [2, 27]$. Mapping $[2, 8) \\to [4, 16)$ and $[8, 27] \\to [16, 25.5]$ gives $R_{f^2} = [4, 25.5]$."
    },
    {
        "id": "F-1.1.5-10",
        "skillId": "1.1.5",
        "source": "Modified from RI Promo 2024 Q10",
        "tier": 3,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by:<br>$$f(x) = \\begin{cases} \\frac{1}{2}x^2 & \\text{for } 1 \\le x < 2, \\\\ \\frac{1}{4}(-3x + 14) & \\text{for } 2 \\le x < 4, \\end{cases}$$and $f(x) = f(x + 3)$ for all real values of $x$.<br>(a) State the exact value of $f(0)$.<br>(b) Solve the inequality $f(x) > \\frac{4}{3}|x - 2|$ for $0 \\le x \\le 5$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) Exact value of $f(0) =$",
                "type": "text",
                "placeholder": "Exact fraction",
                "hint": "Use periodicity with period 3: f(0) = f(3)",
                "symbols": [
                    "/"
                ],
                "accepted": [
                    "5/4",
                    "1.25"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Solution interval for $x$:",
                "type": "text",
                "placeholder": "Interval notation",
                "hint": "Find the two intersection points around x = 2 where ½x² = (4/3)(2 - x) and ¼(-3x + 14) = (4/3)(x - 2)",
                "symbols": [
                    "(",
                    ")",
                    "/"
                ],
                "accepted": [
                    "(4/3,74/25)",
                    "(4/3,2.96)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $f(0) = f(3) = \\frac{1}{4}(-3(3) + 14) = \\frac{5}{4}$.<br><strong>(b)</strong> For $1 \\le x < 2$, $\\frac{1}{2}x^2 = \\frac{4}{3}(2 - x) \\Rightarrow 3x^2 + 8x - 16 = 0 \\Rightarrow x = \\frac{4}{3}$. For $2 \\le x < 4$, $\\frac{1}{4}(-3x + 14) = \\frac{4}{3}(x - 2) \\Rightarrow x = \\frac{74}{25}$. Thus $\\frac{4}{3} < x < \\frac{74}{25}$."
    },
    {
        "id": "F-1.1.5-11",
        "skillId": "1.1.5",
        "source": "Modified from ACJC Prelim 2022 P2 Q1",
        "tier": 4,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $g$ is defined by:<br>$$g(x) = \\begin{cases} x^2 + 3 & \\text{for } 0 \\le x \\le 2, \\\\ 7 - x & \\text{for } 2 < x \\le 7. \\end{cases}$$<br>The composite function $gg$ is expressed in piecewise form as:<br>$$gg(x) = \\begin{cases} h_1(x) & \\text{for } 0 \\le x \\le 2, \\\\ h_2(x) & \\text{for } 2 < x < 5, \\\\ h_3(x) & \\text{for } 5 \\le x \\le 7. \\end{cases}$$<br>Find simplified expressions for $h_1(x)$, $h_2(x)$, and $h_3(x)$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $h_1(x) =$",
                "type": "text",
                "placeholder": "Simplified expression",
                "hint": "For 0 ≤ x ≤ 2, g(x) = x² + 3 ∈ [3, 7] ⊆ (2, 7], so apply 7 - u",
                "symbols": [
                    "^2",
                    "-"
                ],
                "accepted": [
                    "4-x^2",
                    "-x^2+4"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) $h_2(x) =$",
                "type": "text",
                "placeholder": "Simplified expression",
                "hint": "For 2 < x < 5, g(x) = 7 - x ∈ (2, 5) ⊆ (2, 7], so apply 7 - u",
                "symbols": [],
                "accepted": [
                    "x"
                ],
                "traps": []
            },
            {
                "id": "p3",
                "label": "(c) $h_3(x) =$",
                "type": "text",
                "placeholder": "Expanded quadratic expression",
                "hint": "For 5 ≤ x ≤ 7, g(x) = 7 - x ∈ [0, 2], so apply u² + 3",
                "symbols": [
                    "^2",
                    "+",
                    "-"
                ],
                "accepted": [
                    "x^2-14x+52",
                    "(7-x)^2+3",
                    "(x-7)^2+3"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> For $0 \\le x \\le 2$, $g(x) = x^2 + 3 \\in [3, 7] \\subseteq (2, 7]$, so $h_1(x) = 7 - (x^2 + 3) = 4 - x^2$.<br><strong>(b)</strong> For $2 < x < 5$, $g(x) = 7 - x \\in (2, 5)$, so $h_2(x) = 7 - (7 - x) = x$.<br><strong>(c)</strong> For $5 \\le x \\le 7$, $g(x) = 7 - x \\in [0, 2]$, so $h_3(x) = (7 - x)^2 + 3 = x^2 - 14x + 52$."
    },
    {
        "id": "F-1.1.5-12",
        "skillId": "1.1.5",
        "source": "Modified from NJC Prelim 2023 P1 Q4",
        "tier": 4,
        "ao": "AO2 • AO3",
        "promptHtml": "The function $f$ is defined by:<br>$$f(x) = \\begin{cases} \\sqrt{4a^2 - x^2} & \\text{for } 0 \\le x \\le 2a, \\\\ 3x - 6a & \\text{for } 2a < x < 3a, \\end{cases}$$and $f(x + 3a) = f(x)$ for all real values of $x$, where $a > 0$.<br>(a) Evaluate $f(8.5a)$ in terms of $a$.<br>(b) Evaluate the exact definite integral $\\int_0^{\\frac{599}{2}a} f(x)\\,dx$ in terms of $a$ and $\\pi$.",
        "parts": [
            {
                "id": "p1",
                "label": "(a) $f(8.5a) =$",
                "type": "text",
                "placeholder": "Expression in terms of a",
                "hint": "Period is 3a: 8.5a = 2(3a) + 2.5a",
                "symbols": [
                    "/"
                ],
                "accepted": [
                    "1.5a",
                    "3a/2",
                    "(3/2)a"
                ],
                "traps": []
            },
            {
                "id": "p2",
                "label": "(b) Exact integral value =",
                "type": "text",
                "placeholder": "Expression in terms of a and π",
                "hint": "599a/2 = 99(3a) + 2.5a; sum 99 full periods (each πa² + 3a²/2) plus the partial area on [0, 2.5a]",
                "symbols": [
                    "π",
                    "^2",
                    "(",
                    ")",
                    "/",
                    "+"
                ],
                "accepted": [
                    "a^2(100π+1191/8)",
                    "100πa^2+1191a^2/8",
                    "(100π+1191/8)a^2",
                    "a^2*(100*pi+1191/8)"
                ],
                "traps": []
            }
        ],
        "solutionHtml": "<strong>(a)</strong> $8.5a = 2(3a) + 2.5a \\Rightarrow f(8.5a) = f(2.5a) = 3(2.5a) - 6a = 1.5a$.<br><strong>(b)</strong> Over one period $[0, 3a]$, the area comprises a quarter-circle of radius $2a$ ($\\pi a^2$) and a triangle of base $a$ and height $3a$ ($\\frac{3}{2}a^2$).<br>Since $\\frac{599}{2}a = 99(3a) + 2.5a$, the total integral is $99\\left(\\pi a^2 + \\frac{3}{2}a^2\\right) + \\pi a^2 + \\frac{1}{2}(0.5a)(1.5a) = a^2\\left(100\\pi + \\frac{1191}{8}\\right)$."
    }
]
};
