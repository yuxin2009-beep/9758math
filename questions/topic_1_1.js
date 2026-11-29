window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["1.1"] = {
  topicId: "1.1",
  topicTitle: "Topic 1.1 Functions",
  skills: [
    {
      id: "1.1.1",
      title: "Range via Graph, Asymptotes & Periodicity",
      desc: "Determining exact $R_f$ using turning points, asymptotes, domain restrictions, and periodic rules $f(x+a)=f(x)$.",
      prereq: null,
      interactiveLink: "interactives/1_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: Domain & Range Visualizer"
    },
    {
      id: "1.1.2",
      title: "One-to-One & Domain Restriction",
      desc: "Horizontal line test, turning points, and finding largest/least $k$ for $f^{-1}$ to exist.",
      prereq: "1.1.1",
      interactiveLink: "interactives/1_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Horizontal Line Test Lab"
    },
    {
      id: "1.1.3",
      title: "Inverse Functions, Self-Inverse & fⁿ(x)",
      desc: "Finding $f^{-1}(x)$ with the correct branch, $D_{f^{-1}} = R_f$, solving $f(x)=f^{-1}(x)$, and cyclic $f^n(x)$.",
      prereq: "1.1.2",
      interactiveLink: "interactives/1_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: Inverse Reflection Lab"
    },
    {
      id: "1.1.4",
      title: "Composite Functions & Existence",
      desc: "Testing $R_g \\subseteq D_f$, finding exact $fg(x)$ rules, and mapping exact range $R_{fg}$.",
      prereq: "1.1.1",
      interactiveLink: "interactives/1_1_lesson4.html",
      interactiveLabel: "Open Lesson 4: Composite Pipeline Explorer"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 1.1.1: RANGE VIA GRAPH, ASYMPTOTES & PERIODICITY (11 QUESTIONS)
    // =========================================================================
    {
      id: "HCI-2025-P1-Q8a",
      skillId: "1.1.1",
      source: "HCI Prelim 2025 P1 Q8",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $f$ is defined by $$f(x) = \\frac{ax - 3}{5x - 4}$$ for $x \\in \\mathbb{R},\\; x \\neq \\frac{4}{5}$ and $a \\in \\mathbb{R}$ ($a \\neq \\frac{15}{4}$).<br>Find the range of $f$ in terms of $a$ using interval notation.`,
      parts: [
        {
          id: "p1",
          label: "Range $R_f =$",
          type: "text",
          placeholder: "Enter interval notation in terms of a",
          hint: "Format: (-∞, value)∪(value, ∞)",
          symbols: ["(", ")", "∞", "-∞", "∪"],
          accepted: ["(-∞,a/5)∪(a/5,∞)", "(-inf,a/5)u(a/5,inf)", "(-∞,a/5)u(a/5,∞)"],
          traps: [
            {
              match: ["(-∞,4/5)∪(4/5,∞)", "(-inf,4/5)u(4/5,inf)"],
              msg: "Asymptote Swap Trap: $x = \\frac{4}{5}$ is the vertical asymptote (excluded from $D_f$). The horizontal asymptote is $y = \\frac{a}{5}$ (ratio of leading coefficients), which is excluded from $R_f$."
            }
          ]
        }
      ],
      solutionHtml: `By polynomial division, $f(x) = \\frac{a}{5} + \\frac{4a - 15}{5(5x - 4)}$. Since the horizontal asymptote is $y = \\frac{a}{5}$, we have $R_f = \\left(-\\infty, \\frac{a}{5}\\right) \\cup \\left(\\frac{a}{5}, \\infty\\right)$.`
    },
    {
      id: "RI-2024-P2-Q1a",
      skillId: "1.1.1",
      source: "RI Prelim 2024 P2 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $f$ is defined by $$f: x \\mapsto \\frac{2x}{x - 2}$$ for $x \\in \\mathbb{R},\\; x \\neq 2$.<br>Find the range of $f$ in interval notation.`,
      parts: [
        {
          id: "p1",
          label: "Range $R_f =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Format: (-∞, c)∪(c, ∞)",
          symbols: ["(", ")", "∞", "-∞", "∪"],
          accepted: ["(-∞,2)∪(2,∞)", "(-inf,2)u(2,inf)", "(-∞,2)u(2,∞)", "r\\{2}"],
          traps: []
        }
      ],
      solutionHtml: `Rewriting $f(x) = \\frac{2(x - 2) + 4}{x - 2} = 2 + \\frac{4}{x - 2}$, the horizontal asymptote is $y = 2$. Thus $R_f = (-\\infty, 2) \\cup (2, \\infty)$.`
    },
    {
      id: "NYJC-2024-Notes-Ex1a",
      skillId: "1.1.1",
      source: "NYJC Notes Ex 1(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Two functions $f$ and $g$ have the same rule $x^2 - 4x$ but different domains:<br>• $f(x) = x^2 - 4x$ for $x > 0$<br>• $g(x) = x^2 - 4x$ for $-1 \\le x < 0$<br>State the exact ranges $R_f$ and $R_g$ in interval notation.`,
      parts: [
        {
          id: "p1",
          label: "(a) Range $R_f =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Format: [min, ∞) or (min, ∞)",
          symbols: ["[", "]", "(", ")", "∞"],
          accepted: ["[-4,∞)", "[-4,inf)"],
          traps: [
            {
              match: ["(0,∞)", "[0,∞)", "(-4,∞)"],
              msg: "Turning Point Trap: For $x > 0$, the parabola $y = (x - 2)^2 - 4$ attains its minimum turning point $(2, -4)$ inside the domain! So $-4$ is included."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Range $R_g =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Check open vs closed brackets carefully",
          symbols: ["[", "]", "(", ")"],
          accepted: ["(0,5]"],
          traps: [
            {
              match: ["[0,5]", "(0,5)", "[0,5)"],
              msg: "Endpoint Bracket Trap: At $x = -1$ (included), $g(-1) = (-1)^2 - 4(-1) = 5$. As $x \\to 0^-$ (excluded), $g(x) \\to 0^+$. Hence $R_g = (0, 5]$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> Completing the square gives $f(x) = (x - 2)^2 - 4$. Since $x = 2 \\in (0, \\infty)$, the minimum value is $-4$, giving $R_f = [-4, \\infty)$.<br><strong>(b)</strong> On $[-1, 0)$, $g$ is strictly decreasing from $g(-1) = 5$ (closed) to $g(0^-) = 0$ (open), giving $R_g = (0, 5]$.`
    },
    {
      id: "JPJC-2023-P1-Q5i",
      skillId: "1.1.1",
      source: "JPJC Prelim 2023 P1 Q5",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $f$, with domain $\\mathbb{R}$, is defined by<br>$$f(x) = \\begin{cases} 4 - x^2 & \\text{for } 0 < x \\le 2, \\\\ 2x - 4 & \\text{for } 2 < x \\le 4, \\end{cases}$$<br>and satisfies $f(x) = f(x + 4)$ for all $x \\in \\mathbb{R}$.<br>Find the exact value of $f(45)$ and state the range $R_f$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact value of $f(45) =$",
          type: "text",
          placeholder: "Enter exact number",
          hint: "Use periodicity f(x + 4) = f(x)",
          symbols: [],
          accepted: ["3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range $R_f =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Format: [a, b] or (a, b]",
          symbols: ["[", "]", "(", ")"],
          accepted: ["[0,4]"],
          traps: [
            {
              match: ["[0,4)", "(0,4]"],
              msg: "Check both endpoints: at $x = 2$, $f(2) = 4 - 2^2 = 0$ (included); at $x = 4$, $f(4) = 2(4) - 4 = 4$ (included)."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> Since period is $4$, $f(45) = f(11 \\times 4 + 1) = f(1) = 4 - 1^2 = 3$.<br><strong>(b)</strong> First branch covers $[0, 4)$ and second branch covers $(0, 4]$, so combined $R_f = [0, 4]$.`
    },
    {
      id: "ACJC-2025-P2-Q4b",
      skillId: "1.1.1",
      source: "ACJC Prelim 2025 P2 Q4",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $$f(x) = \\frac{1}{x^2 + 6x + 5}$$ for $x \\ge -3,\\; x \\neq -1$.<br>Find the exact range of $f$ in interval notation.`,
      parts: [
        {
          id: "p1",
          label: "Range $R_f =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Format: (-∞, a]∪(b, ∞)",
          symbols: ["(", ")", "[", "]", "∞", "-∞", "∪"],
          accepted: ["(-∞,-1/4]∪(0,∞)", "(-inf,-1/4]u(0,inf)", "(-∞,-0.25]∪(0,∞)", "(-inf,-0.25]u(0,inf)"],
          traps: [
            {
              match: ["[-1/4,∞)", "[-0.25,inf)"],
              msg: "Vertical Asymptote Trap: $x = -1$ is excluded from $D_f$! For $-3 \\le x < -1$, denominator $(x+3)^2 - 4 \\in [-4, 0)$, giving $f(x) \\in (-\\infty, -\\frac{1}{4}]$. For $x > -1$, $f(x) \\in (0, \\infty)$."
            }
          ]
        }
      ],
      solutionHtml: `Complete the square in the denominator: $x^2 + 6x + 5 = (x + 3)^2 - 4$.<br>• For $-3 \\le x < -1$: $-4 \\le (x+3)^2 - 4 < 0 \\Rightarrow f(x) \\in (-\\infty, -\\frac{1}{4}]$.<br>• For $x > -1$: $(x+3)^2 - 4 > 0 \\Rightarrow f(x) \\in (0, \\infty)$.<br>Combining both branches gives $R_f = \\left(-\\infty, -\\frac{1}{4}\\right] \\cup (0, \\infty)$.`
    },
    {
      id: "EJC-2024-Promo-Q10c",
      skillId: "1.1.1",
      source: "EJC Promo 2024 Q10",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined as<br>$$f: x \\mapsto \\begin{cases} \\frac{1}{4}x(12 - x) & \\text{for } 0 \\le x \\le c, \\\\ \\frac{1}{2}x + 4 & \\text{for } c < x \\le 8. \\end{cases}$$<br>Find the exact range of $f$ when $c = 1$ in interval notation.`,
      parts: [
        {
          id: "p1",
          label: "Range $R_f$ when $c = 1$:",
          type: "text",
          placeholder: "Enter union of intervals",
          hint: "Format: [a, b]∪(d, e]",
          symbols: ["[", "]", "(", ")", "∪"],
          accepted: ["[0,11/4]∪(9/2,8]", "[0,2.75]∪(4.5,8]"],
          traps: [
            {
              match: ["[0,8]"],
              msg: "Piecewise Gap Trap: When $c = 1$, the first branch covers $[0, \\frac{11}{4}]$ and the second branch covers $(\\frac{9}{2}, 8]$. Values between $\\frac{11}{4}$ and $\\frac{9}{2}$ are never attained!"
            }
          ]
        }
      ],
      solutionHtml: `When $c = 1$:<br>• On $0 \\le x \\le 1$: $f(0) = 0$ and $f(1) = \\frac{11}{4}$, giving $\\left[0, \\frac{11}{4}\\right]$.<br>• On $1 < x \\le 8$: $f(1^+) = \\frac{9}{2}$ (open) and $f(8) = 8$ (closed), giving $\\left(\\frac{9}{2}, 8\\right]$.<br>Hence $R_f = \\left[0, \\frac{11}{4}\\right] \\cup \\left(\\frac{9}{2}, 8\\right]$.`
    },
    {
      id: "RI-2024-Promo-Q10a",
      skillId: "1.1.1",
      source: "RI Promo 2024 Q10",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that<br>$$f(x) = \\begin{cases} \\frac{1}{2}x^2, & \\text{for } 1 \\le x < 2, \\\\ \\frac{1}{4}(-3x + 14), & \\text{for } 2 \\le x < 4, \\end{cases}$$<br>and that $f(x) = f(x + 3)$ for all real values of $x$.<br>Find the exact value of $f(0)$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $f(0) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Format: p/q",
          symbols: [],
          accepted: ["5/4", "1.25"],
          traps: [
            {
              match: ["0"],
              msg: "Check the domain of the piecewise definition: $0$ is NOT in $[1, 4)$! Use $f(0) = f(0 + 3) = f(3)$ and substitute $x = 3$ into the second branch."
            }
          ]
        }
      ],
      solutionHtml: `Since $f$ has period $3$, $f(0) = f(0 + 3) = f(3)$. Because $3 \\in [2, 4)$, substitute into the second branch: $f(3) = \\frac{1}{4}(-3(3) + 14) = \\frac{5}{4}$.`
    },
    {
      id: "TMJC-2024-Promo-Q10a",
      skillId: "1.1.1",
      source: "TMJC Promo 2024 Q10",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by<br>$$f: x \\mapsto \\begin{cases} x\\sqrt{8 - x^2}, & 0 < x \\le 2, \\\\ 8 - 2x, & 2 < x \\le 4, \\end{cases}$$<br>and $f(x) = f(x + 4)$ for all $x \\in \\mathbb{R}$.<br>Find the exact values of $f(-1)$ and $f(6)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f(-1) =$",
          type: "text",
          placeholder: "Enter exact number",
          hint: "Shift -1 by the period 4",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $f(6) =$",
          type: "text",
          placeholder: "Enter exact number",
          hint: "Shift 6 by the period 4",
          symbols: [],
          accepted: ["4"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $f(-1) = f(-1 + 4) = f(3) = 8 - 2(3) = 2$.<br><strong>(b)</strong> $f(6) = f(6 - 4) = f(2) = 2\\sqrt{8 - 2^2} = 2\\sqrt{4} = 4$.`
    },
    {
      id: "SAJC-2025-P1-Q4a",
      skillId: "1.1.1",
      source: "SAJC Prelim 2025 P1 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The periodic function $f$ is defined by:<br>$$f(x) = \\begin{cases} a^2 - x^2 & \\text{for } 0 < x \\le a, \\\\ a(x - a) & \\text{for } a < x \\le 2a, \\end{cases}$$<br>where $f(x) = f(x + 2a)$ for all $x \\in \\mathbb{R}$ and $a > 0$.<br>Find the exact value of $f\\left(\\frac{101a}{2}\\right)$ in terms of $a$.`,
      parts: [
        {
          id: "p1",
          label: "$f\\left(\\frac{101a}{2}\\right) =$",
          type: "text",
          placeholder: "Enter exact expression in terms of a",
          hint: "Format: e.g. 3a^2/4",
          symbols: ["^2"],
          accepted: ["3a^2/4", "(3/4)a^2", "0.75a^2", "3/4a^2"],
          traps: [
            {
              match: ["a^2/2", "0.5a^2"],
              msg: "Branch Check: $\\frac{101a}{2} = 25(2a) + \\frac{a}{2}$, so $f(\\frac{101a}{2}) = f(\\frac{a}{2})$. Since $0 < \\frac{a}{2} \\le a$, substitute into the first branch $a^2 - x^2$."
            }
          ]
        }
      ],
      solutionHtml: `Since $f$ has period $2a$, $\\frac{101a}{2} = 50.5a = 25(2a) + \\frac{a}{2}$. Thus $f\\left(\\frac{101a}{2}\\right) = f\\left(\\frac{a}{2}\\right)$. Because $0 < \\frac{a}{2} \\le a$, we use the first branch: $a^2 - \\left(\\frac{a}{2}\\right)^2 = \\frac{3a^2}{4}$.`
    },
    {
      id: "NJC-2023-P1-Q4b",
      skillId: "1.1.1",
      source: "NJC Prelim 2023 P1 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that<br>$$f(x) = \\begin{cases} \\sqrt{4a^2 - x^2} & \\text{for } 0 \\le x \\le 2a, \\\\ 3x - 6a & \\text{for } 2a < x < 3a, \\end{cases}$$<br>where $a > 0$ and $f(x + 3a) = f(x)$ for all $x \\in \\mathbb{R}$.<br>Find the exact value of $f(8.5a)$ in terms of $a$.`,
      parts: [
        {
          id: "p1",
          label: "$f(8.5a) =$",
          type: "text",
          placeholder: "Enter exact expression in terms of a",
          hint: "Format: e.g. 3a/2 or 1.5a",
          symbols: [],
          accepted: ["1.5a", "3a/2", "(3/2)a", "3/2a"],
          traps: []
        }
      ],
      solutionHtml: `With period $3a$, $f(8.5a) = f(8.5a - 2(3a)) = f(2.5a)$. Since $2a < 2.5a < 3a$, use the second branch: $f(2.5a) = 3(2.5a) - 6a = 1.5a = \\frac{3a}{2}$.`
    },
    {
      id: "DHS-2023-P1-Q11a",
      skillId: "1.1.1",
      source: "DHS Prelim 2023 P1 Q11",
      tier: 3,
      ao: "AO2",
      promptHtml: `The function $f$ is given by $$f: x \\mapsto a + \\frac{3a}{(x + 3)(x - 1)}$$ for $x \\neq -3,\\; 1$, where $a > 0$.<br>Find the $x$-coordinate of the stationary point of $y = f(x)$, and state the range of values of $x$ for which $y = f(x)$ is strictly increasing and concave downwards.`,
      parts: [
        {
          id: "p1",
          label: "(a) $x$-coordinate of stationary point =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "By symmetry of (x + 3)(x - 1) or f'(x) = 0",
          symbols: ["-"],
          accepted: ["-1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Interval where $f$ is increasing & concave down =",
          type: "text",
          placeholder: "Enter open interval",
          hint: "Format: (a, b)",
          symbols: ["(", ")", "-"],
          accepted: ["(-3,-1)", "-3<x<-1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> By symmetry of the vertical asymptotes $x = -3$ and $x = 1$, the local maximum occurs at $x = \\frac{-3 + 1}{2} = -1$ (giving $y = a - \\frac{3a}{4} = \\frac{a}{4}$).<br><strong>(b)</strong> On $(-3, -1)$, the curve rises towards its local maximum at $(-1, \\frac{a}{4})$, so it is increasing and concave downwards on $(-3, -1)$.`
    },

    // =========================================================================
    // SKILL 1.1.2: ONE-TO-ONE & DOMAIN RESTRICTION (11 QUESTIONS)
    // =========================================================================
    {
      id: "RVHS-2025-P1-Q10a",
      skillId: "1.1.2",
      source: "RVHS Prelim 2025 P1 Q10",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $f$ is defined by $$f(x) = \\frac{1}{(x + 2)^2}$$ for $x \\in \\mathbb{R},\\; x \\neq -2$.<br>The domain of $f$ is restricted to $x > a$, where $a$ is an integer.<br>State the <strong>least</strong> value of $a$ such that $f^{-1}$ exists.`,
      parts: [
        {
          id: "p1",
          label: "Least value of $a =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Locate the line of symmetry / vertical asymptote",
          symbols: ["-"],
          accepted: ["-2"],
          traps: [
            {
              match: ["2"],
              msg: "Sign Check: The vertical asymptote and axis of symmetry of $y = \\frac{1}{(x+2)^2}$ is $x = -2$, not $x = 2$."
            }
          ]
        }
      ],
      solutionHtml: `The curve $y = \\frac{1}{(x+2)^2}$ is symmetric about $x = -2$. Restricting to $x > -2$ ensures any horizontal line cuts the graph at most once, so least $a = -2$.`
    },
    {
      id: "MI-2024-Promo-Q2ii",
      skillId: "1.1.2",
      source: "MI Promo 2024 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $f$ is defined by $$f: x \\mapsto \\frac{1}{(x - 2)^2 + 1}, \\quad x \\in \\mathbb{R}.$$<br>If the domain of $f$ is restricted to $[k, \\infty)$, state the <strong>smallest</strong> value of $k$ for which $f^{-1}$ exists.`,
      parts: [
        {
          id: "p1",
          label: "Smallest value of $k =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Locate the x-coordinate of the turning point",
          symbols: [],
          accepted: ["2"],
          traps: []
        }
      ],
      solutionHtml: `$y = \\frac{1}{(x - 2)^2 + 1}$ has a maximum turning point at $(2, 1)$ and is symmetric about $x = 2$. Hence the smallest $k = 2$.`
    },
    {
      id: "ACJC-2024-Promo-Q5iii",
      skillId: "1.1.2",
      source: "ACJC Promo 2024 Q5",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $h$ is defined by $$h: x \\mapsto 3x^2 - 12x + 13, \\quad x \\le k.$$<br>State the <strong>largest</strong> value of $k$ such that $h^{-1}$ exists.`,
      parts: [
        {
          id: "p1",
          label: "Largest value of $k =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Complete the square to find the vertex",
          symbols: [],
          accepted: ["2"],
          traps: []
        }
      ],
      solutionHtml: `Completing the square: $h(x) = 3(x - 2)^2 + 1$. The minimum turning point is at $x = 2$, so for $h$ to be one-to-one on $(-\\infty, k]$, largest $k = 2$.`
    },
    {
      id: "JPJC-2025-P1-Q4i",
      skillId: "1.1.2",
      source: "JPJC Prelim 2025 P1 Q4",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $$f(x) = [\\ln(x - 1)]^2 + 2$$ for $x \\ge a$.<br>It is given that $f^{-1}$ exists. State the <strong>smallest</strong> exact value of $a$.`,
      parts: [
        {
          id: "p1",
          label: "Smallest value of $a =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Find where the squared logarithm reaches 0",
          symbols: [],
          accepted: ["2"],
          traps: [
            {
              match: ["1"],
              msg: "Turning Point Trap: Although $\\ln(x - 1)$ is defined for $x > 1$, $[\\ln(x - 1)]^2 + 2$ decreases on $(1, 2)$ and increases on $(2, \\infty)$, hitting its minimum when $\\ln(x - 1) = 0 \\Rightarrow x = 2$."
            }
          ]
        }
      ],
      solutionHtml: `The minimum point occurs when $\\ln(x - 1) = 0 \\Rightarrow x - 1 = 1 \\Rightarrow x = 2$. For $f$ to be one-to-one on $[a, \\infty)$, smallest $a = 2$.`
    },
    {
      id: "EJC-2025-P1-Q9a",
      skillId: "1.1.2",
      source: "EJC Prelim 2025 P1 Q9",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The cubic curve $y = x^3 - 3x^2 - 9x + 5$ has stationary points at $(-1, 10)$ and $(3, -22)$.<br>The function $f$ is defined by $f(x) = x^3 - 3x^2 - 9x + 5$ for $x \\le a$.<br>Find the <strong>largest</strong> value of $a$ such that $f^{-1}$ exists, and state the domain of $f^{-1}$ in this case.`,
      parts: [
        {
          id: "p1",
          label: "(a) Largest value of $a =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Check where the cubic stops increasing",
          symbols: ["-"],
          accepted: ["-1"],
          traps: [
            {
              match: ["3"],
              msg: "Direction Check: Since the domain is $x \\le a$, the cubic increases up to $x = -1$ and then decreases between $-1$ and $3$. Thus $x \\le -1$ is the largest one-to-one interval."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Domain of $f^{-1} =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Format: (-∞, max]",
          symbols: ["(", "]", "∞", "-∞"],
          accepted: ["(-∞,10]", "(-inf,10]"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $f$ increases strictly on $(-\\infty, -1]$ up to $(-1, 10)$, so largest $a = -1$.<br><strong>(b)</strong> $D_{f^{-1}} = R_f = (-\\infty, 10]$.`
    },
    {
      id: "HCI-2024-P1-Q6a",
      skillId: "1.1.2",
      source: "HCI Prelim 2024 P1 Q6",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $$f: x \\mapsto \\ln\\left[(x + 4)^2 - 9\\right]$$ for $x \\in \\mathbb{R},\\; x > k$.<br>Find the <strong>least</strong> value of $k$ for which $f^{-1}$ exists.`,
      parts: [
        {
          id: "p1",
          label: "Least value of $k =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Ensure both (x + 4)² - 9 > 0 and monotonicity",
          symbols: ["-"],
          accepted: ["-1"],
          traps: [
            {
              match: ["-4"],
              msg: "Domain Existence Trap: At $x = -4$, $(x + 4)^2 - 9 = -9 < 0$, where $\\ln$ is undefined! We need $(x+4)^2 - 9 > 0 \\Rightarrow x > -1$ or $x < -7$, so least $k = -1$."
            }
          ]
        }
      ],
      solutionHtml: `For $\\ln[(x+4)^2 - 9]$ to be defined, $(x+4)^2 - 9 > 0 \\Rightarrow (x+7)(x+1) > 0 \\Rightarrow x < -7$ or $x > -1$. On $(-1, \\infty)$, $f$ is strictly increasing, so least $k = -1$.`
    },
    {
      id: "JPJC-2024-P1-Q5i",
      skillId: "1.1.2",
      source: "JPJC Prelim 2024 P1 Q5",
      tier: 2,
      ao: "AO2",
      promptHtml: `The function $f$ is defined by $$f: x \\mapsto e^{(x + c)^2}$$ for $x \\in \\mathbb{R},\\; x \\le k$, where $c > 0$.<br>Find the <strong>largest</strong> value of $k$ in terms of $c$ for which $f^{-1}$ exists.`,
      parts: [
        {
          id: "p1",
          label: "Largest value of $k =$",
          type: "text",
          placeholder: "Enter expression in terms of c",
          hint: "Find the axis of symmetry of (x + c)²",
          symbols: ["-"],
          accepted: ["-c"],
          traps: [
            {
              match: ["c"],
              msg: "Sign Check: $(x + c)^2 = 0$ at $x = -c$, not $x = c$."
            }
          ]
        }
      ],
      solutionHtml: `Since $e^u$ is strictly increasing and $(x + c)^2$ has its minimum turning point at $x = -c$, $f$ is strictly decreasing for $x \\le -c$. Hence largest $k = -c$.`
    },
    {
      id: "TMJC-2025-P1-Q7a",
      skillId: "1.1.2",
      source: "TMJC Prelim 2025 P1 Q7",
      tier: 3,
      ao: "AO2",
      promptHtml: `The function $f$ is defined by $$f(x) = \\frac{1}{2}\\sqrt{36 - (x - 3)^2}$$ for $x \\in \\mathbb{R},\\; k \\le x < 9$.<br>State the <strong>least</strong> value of $k$ for which $f^{-1}$ exists.`,
      parts: [
        {
          id: "p1",
          label: "Least value of $k =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Find the line of symmetry of the upper semi-ellipse",
          symbols: [],
          accepted: ["3"],
          traps: [
            {
              match: ["-3"],
              msg: "Symmetry Trap: The upper semi-ellipse spans $-3 \\le x \\le 9$ with peak at $(3, 3)$. Restricting to $[k, 9)$ requires $k \\ge 3$ so the curve stays strictly decreasing."
            }
          ]
        }
      ],
      solutionHtml: `The curve is the upper half of an ellipse symmetric about $x = 3$, with peak $(3, 3)$ and right endpoint $(9, 0)$. For $f$ to be one-to-one on $[k, 9)$, least $k = 3$.`
    },
    {
      id: "NYJC-2024-Promo-Q7b",
      skillId: "1.1.2",
      source: "NYJC Promo 2024 Q7",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The function $g$ is defined by $$g: x \\mapsto x + \\frac{\\alpha}{x}$$ for $x \\in \\mathbb{R},\\; x > 0$.<br>Determine the range of values of $\\alpha$ such that $g^{-1}$ exists on the entire domain $x > 0$.`,
      parts: [
        {
          id: "p1",
          label: "Range of values of $\\alpha$:",
          type: "text",
          placeholder: "Enter inequality for α",
          hint: "Format: α<=0 or (-∞, 0]",
          symbols: ["α", "≤", "<=", "≥", ">=", "∞", "-∞", "(", "]"],
          accepted: ["α<=0", "α≤0", "(-∞,0]", "(-inf,0]", "a<=0", "a≤0"],
          traps: [
            {
              match: ["α<0", "(-∞,0)", "a<0"],
              msg: "Boundary Check: When $\\alpha = 0$, $g(x) = x$ for $x > 0$, which is strictly increasing and one-to-one! So $\\alpha = 0$ is included: $\\alpha \\le 0$."
            }
          ]
        }
      ],
      solutionHtml: `Differentiating gives $g'(x) = 1 - \\frac{\\alpha}{x^2}$. For $g$ to be strictly monotonic on $(0, \\infty)$, $g'(x)$ cannot change sign, which requires $\\alpha \\le 0$ (so $g'(x) \\ge 1 > 0$ for all $x > 0$).`
    },
    {
      id: "NJC-2024-Promo-Q10bi",
      skillId: "1.1.2",
      source: "NJC Promo 2024 Q10",
      tier: 3,
      ao: "AO2",
      promptHtml: `The function $h$ is defined by $$h: x \\mapsto \\sqrt{3}(\\sin x + \\cos x)$$ for $-\\frac{5\\pi}{4} \\le x \\le p$.<br>By expressing $h(x)$ in $R$-formula form $\\sqrt{6}\\sin\\left(x + \\frac{\\pi}{4}\\right)$, find the <strong>largest</strong> exact value of $p$ such that $h^{-1}$ exists.`,
      parts: [
        {
          id: "p1",
          label: "Largest exact value of $p =$",
          type: "text",
          placeholder: "Enter exact value in terms of π",
          hint: "Format: e.g. -3π/4 or -3pi/4",
          symbols: ["π", "-"],
          accepted: ["-3π/4", "-3pi/4", "-(3/4)π", "-(3/4)pi"],
          traps: []
        }
      ],
      solutionHtml: `$h(x) = \\sqrt{6}\\sin\\left(x + \\frac{\\pi}{4}\\right)$. Starting at $x = -\\frac{5\\pi}{4}$, $x + \\frac{\\pi}{4} = -\\pi$. Sine increases from $-\\pi$ up to $-\\frac{\\pi}{2}$, which occurs when $x + \\frac{\\pi}{4} = -\\frac{\\pi}{2} \\Rightarrow p = -\\frac{3\\pi}{4}$.`
    },
    {
      id: "DHS-2024-Promo-Q10a",
      skillId: "1.1.2",
      source: "DHS Promo 2024 Q10",
      tier: 3,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $$f: x \\mapsto 3\\sin\\left(2x - \\frac{\\pi}{6}\\right), \\quad 0 \\le x \\le k.$$<br>State the <strong>largest</strong> exact value of $k$ such that $f^{-1}$ exists.`,
      parts: [
        {
          id: "p1",
          label: "Largest exact value of $k =$",
          type: "text",
          placeholder: "Enter exact value in terms of π",
          hint: "Format: e.g. π/3 or pi/3",
          symbols: ["π"],
          accepted: ["π/3", "pi/3", "(1/3)π", "(1/3)pi"],
          traps: []
        }
      ],
      solutionHtml: `As $x$ increases from $0$, $2x - \\frac{\\pi}{6}$ increases from $-\\frac{\\pi}{6}$ until the first peak at $2x - \\frac{\\pi}{6} = \\frac{\\pi}{2} \\Rightarrow 2x = \\frac{2\\pi}{3} \\Rightarrow k = \\frac{\\pi}{3}$.`
    },

    // =========================================================================
    // SKILL 1.1.3: INVERSE FUNCTIONS, SELF-INVERSE & CYCLIC f^n(x) (11 QUESTIONS)
    // =========================================================================
    {
      id: "CJC-2025-P2-Q2d",
      skillId: "1.1.3",
      source: "CJC Prelim 2025 P2 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $f$ is defined by $$f(x) = \\frac{4}{(x - 4)^2}$$ for $x < 4$.<br>Find $f^{-1}(x)$ and state its domain.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f^{-1}(x) =$",
          type: "text",
          placeholder: "Enter algebraic expression in x",
          hint: "Watch the sign of x - 4 since x < 4",
          symbols: ["√", "(", ")", "-"],
          accepted: ["4-2/√x", "4-2/sqrt(x)", "4-2/√(x)", "4-√(4/x)", "4-sqrt(4/x)"],
          traps: [
            {
              match: ["4+2/√x", "4+2/sqrt(x)", "4+2/√(x)"],
              msg: "Root Branch Trap: Because $D_f$ specifies $x < 4$, we have $x - 4 < 0$. Taking the negative root gives $x - 4 = -\\frac{2}{\\sqrt{y}}$, so $f^{-1}(x) = 4 - \\frac{2}{\\sqrt{x}}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Domain of $f^{-1} =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Recall D_{f⁻¹} = R_f",
          symbols: ["(", ")", "∞"],
          accepted: ["(0,∞)", "(0,inf)", "x>0"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Let $y = \\frac{4}{(x-4)^2} \\Rightarrow x - 4 = \\pm\\frac{2}{\\sqrt{y}}$. Since $x < 4$, $x - 4 < 0$, so $f^{-1}(x) = 4 - \\frac{2}{\\sqrt{x}}$.<br><strong>(b)</strong> $D_{f^{-1}} = R_f = (0, \\infty)$.`
    },
    {
      id: "YIJC-2024-Promo-Q7a",
      skillId: "1.1.3",
      source: "YIJC Promo 2024 Q7",
      tier: 1,
      ao: "AO1",
      promptHtml: `The function $f$ is defined by $$f: x \\mapsto e^x + 4, \\quad x \\in \\mathbb{R},\\; x \\le 1.$$<br>Find $f^{-1}(x)$ and state the domain of $f^{-1}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f^{-1}(x) =$",
          type: "text",
          placeholder: "Enter logarithmic expression",
          hint: "Format: ln(...)",
          symbols: ["ln(", ")"],
          accepted: ["ln(x-4)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Domain of $f^{-1} =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Use e for Euler's number",
          symbols: ["(", "]", "e"],
          accepted: ["(4,4+e]", "(4,e+4]"],
          traps: [
            {
              match: ["(4,∞)", "(4,inf)"],
              msg: "Domain Restriction Trap: $D_f$ is restricted to $x \\le 1$, so $R_f = (4, 4 + e]$, not $(4, \\infty)$!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $y = e^x + 4 \\Rightarrow x = \\ln(y - 4) \\Rightarrow f^{-1}(x) = \\ln(x - 4)$.<br><strong>(b)</strong> As $x \\to -\\infty$, $f(x) \\to 4^+$; at $x = 1$, $f(1) = 4 + e$. Thus $D_{f^{-1}} = R_f = (4, 4 + e]$.`
    },
    {
      id: "RI-2025-P1-Q7a",
      skillId: "1.1.3",
      source: "RI Prelim 2025 P1 Q7",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $$f(x) = 1 + \\frac{3}{e^x - 2}$$ for $x \\in \\mathbb{R},\\; x > \\ln 2$.<br>Find $f^{-1}(x)$ and state its domain.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f^{-1}(x) =$",
          type: "text",
          placeholder: "Enter expression in terms of x",
          hint: "Make e^x the subject first",
          symbols: ["ln(", ")"],
          accepted: ["ln(2+3/(x-1))", "ln((2x+1)/(x-1))", "ln(3/(x-1)+2)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Domain of $f^{-1} =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Find R_f for x > ln 2",
          symbols: ["(", ")", "∞"],
          accepted: ["(1,∞)", "(1,inf)", "x>1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $y - 1 = \\frac{3}{e^x - 2} \\Rightarrow e^x = 2 + \\frac{3}{y - 1} \\Rightarrow f^{-1}(x) = \\ln\\left(2 + \\frac{3}{x - 1}\\right)$.<br><strong>(b)</strong> For $x > \\ln 2$, $e^x - 2 > 0$, so $R_f = D_{f^{-1}} = (1, \\infty)$.`
    },
    {
      id: "JPJC-2024-Promo-Q13ii",
      skillId: "1.1.3",
      source: "JPJC Promo 2024 Q13",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $$f: x \\mapsto 1 - \\frac{4}{x^2}$$ for $x \\in \\mathbb{R},\\; x < -1$.<br>Find $f^{-1}(x)$ and state its domain.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f^{-1}(x) =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "Remember x < -1 determines the sign of the square root",
          symbols: ["√", "(", ")", "-"],
          accepted: ["-√(4/(1-x))", "-sqrt(4/(1-x))", "-2/√(1-x)", "-2/sqrt(1-x)"],
          traps: [
            {
              match: ["√(4/(1-x))", "sqrt(4/(1-x))", "2/√(1-x)", "2/sqrt(1-x)"],
              msg: "Negative Domain Trap: Since $x < -1 < 0$, when taking square roots of $x^2 = \\frac{4}{1 - y}$, you must choose the negative branch: $-\\sqrt{\\frac{4}{1 - x}}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Domain of $f^{-1} =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Evaluate f(-1) and the horizontal asymptote as x → -∞",
          symbols: ["(", ")", "-"],
          accepted: ["(-3,1)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $y = 1 - \\frac{4}{x^2} \\Rightarrow x^2 = \\frac{4}{1 - y}$. Since $x < -1$, $f^{-1}(x) = -\\sqrt{\\frac{4}{1 - x}} = -\\frac{2}{\\sqrt{1 - x}}$.<br><strong>(b)</strong> At $x = -1$, $f(-1) = -3$ (open); as $x \\to -\\infty$, $f(x) \\to 1^-$. Thus $D_{f^{-1}} = (-3, 1)$.`
    },
    {
      id: "YIJC-2024-P1-Q8a",
      skillId: "1.1.3",
      source: "YIJC Prelim 2024 P1 Q8",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $$f: x \\mapsto x(5 - x), \\quad x \\in \\mathbb{R},\\; x \\ge 3.$$<br>Find $f^{-1}(x)$ and state the domain of $f^{-1}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f^{-1}(x) =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "Complete the square: -(x - 5/2)² + 25/4",
          symbols: ["√", "(", ")"],
          accepted: ["5/2+√(25/4-x)", "5/2+sqrt(25/4-x)", "2.5+√(6.25-x)", "2.5+sqrt(6.25-x)", "(5+√(25-4x))/2", "(5+sqrt(25-4x))/2"],
          traps: [
            {
              match: ["5/2-√(25/4-x)", "5/2-sqrt(25/4-x)", "2.5-√(6.25-x)"],
              msg: "Branch Trap: Since $x \\ge 3 > \\frac{5}{2}$, $x - \\frac{5}{2} > 0$, so take the $+$ sign: $\\frac{5}{2} + \\sqrt{\\frac{25}{4} - x}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Domain of $f^{-1} =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Evaluate f(3) for x ≥ 3",
          symbols: ["(", "]", "∞", "-∞"],
          accepted: ["(-∞,6]", "(-inf,6]"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $y = -\\left(x - \\frac{5}{2}\\right)^2 + \\frac{25}{4} \\Rightarrow x = \\frac{5}{2} \\pm \\sqrt{\\frac{25}{4} - y}$. Since $x \\ge 3$, $f^{-1}(x) = \\frac{5}{2} + \\sqrt{\\frac{25}{4} - x}$.<br><strong>(b)</strong> Since $f$ decreases for $x \\ge 3$ and $f(3) = 6$, $D_{f^{-1}} = R_f = (-\\infty, 6]$.`
    },
    {
      id: "RI-2023-P1-Q5b",
      skillId: "1.1.3",
      source: "RI Prelim 2023 P1 Q5",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $$f: x \\mapsto \\frac{3x + 2}{x - 1}$$ for $x \\in \\mathbb{R},\\; x > 1$.<br>Find $f^{-1}(x)$ and solve $f(x) = f^{-1}(x)$ in exact surd form.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f^{-1}(x) =$",
          type: "text",
          placeholder: "Enter rational expression in x",
          hint: "Make x the subject of y = (3x + 2)/(x - 1)",
          symbols: ["(", ")"],
          accepted: ["(x+2)/(x-3)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact solution of $f(x) = f^{-1}(x)$:",
          type: "text",
          placeholder: "Enter exact value in surd form",
          hint: "Solve f(x) = x for x > 1",
          symbols: ["√", "(", ")"],
          accepted: ["2+√6", "2+sqrt(6)", "2+√(6)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $y(x - 1) = 3x + 2 \\Rightarrow x(y - 3) = y + 2 \\Rightarrow f^{-1}(x) = \\frac{x + 2}{x - 3}$.<br><strong>(b)</strong> Intersections lie on $y = x$: $\\frac{3x + 2}{x - 1} = x \\Rightarrow x^2 - 4x - 2 = 0 \\Rightarrow x = 2 \\pm \\sqrt{6}$. Since $x > 1$, $x = 2 + \\sqrt{6}$.`
    },
    {
      id: "HCI-2025-P1-Q8bc",
      skillId: "1.1.3",
      source: "HCI Prelim 2025 P1 Q8",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The function $f$ is defined by $$f(x) = \\frac{ax - 3}{5x - 4}$$ for $x \\neq \\frac{4}{5}$.<br>Given that $f$ is self-inverse ($f(x) = f^{-1}(x)$ for all $x \\in D_f$), find the value of $a$ and hence find the exact value of $f^{2025}(2)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $a =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Compare f⁻¹(x) with f(x)",
          symbols: [],
          accepted: ["4"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact value of $f^{2025}(2) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use f²(x) = x for self-inverse functions",
          symbols: [],
          accepted: ["5/6"],
          traps: [
            {
              match: ["2"],
              msg: "Parity Trap: Since $f = f^{-1}$, $f^2(x) = x$ for even powers, whereas for odd powers like $2025$, $f^{2025}(2) = f(2) = \\frac{4(2) - 3}{5(2) - 4} = \\frac{5}{6}$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $f^{-1}(x) = \\frac{4x - 3}{5x - a}$. Equating with $f(x)$ gives $a = 4$.<br><strong>(b)</strong> Since $f^2(x) = x$ and $2025$ is odd, $f^{2025}(2) = f(2) = \\frac{8 - 3}{10 - 4} = \\frac{5}{6}$.`
    },
    {
      id: "VJC-2025-P1-Q2c",
      skillId: "1.1.3",
      source: "VJC Prelim 2025 P1 Q2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The function $f$ is defined by $$f(x) = \\frac{x - 1}{x}$$ for $x \\in \\mathbb{R},\\; x \\neq 0,\\; x \\neq 1$.<br>Given that $f^3(x) = x$, find the exact value of $f^{2030}(5)$.`,
      parts: [
        {
          id: "p1",
          label: "$f^{2030}(5) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Divide 2030 by the cycle length 3",
          symbols: ["-"],
          accepted: ["-1/4", "-0.25"],
          traps: [
            {
              match: ["4/5", "0.8"],
              msg: "Remainder Check: $2030 = 3 \\times 676 + 2$, so $f^{2030}(5) = f^2(5)$, not $f(5) = \\frac{4}{5}$. Compute $f(\\frac{4}{5}) = \\frac{4/5 - 1}{4/5} = -\\frac{1}{4}$."
            }
          ]
        }
      ],
      solutionHtml: `Since $f^3(x) = x$ and $2030 = 3(676) + 2$, $f^{2030}(5) = f^2(5)$. Now $f(5) = \\frac{4}{5}$, so $f^2(5) = f\\left(\\frac{4}{5}\\right) = \\frac{\\frac{4}{5} - 1}{\\frac{4}{5}} = -\\frac{1}{4}$.`
    },
    {
      id: "DHS-2024-P1-Q5a",
      skillId: "1.1.3",
      source: "DHS Prelim 2024 P1 Q5",
      tier: 3,
      ao: "AO2",
      promptHtml: `The function $f$ is defined by $$f: x \\mapsto \\frac{x^2}{x - 4}, \\quad x \\in \\mathbb{R},\\; 4 < x \\le 8.$$<br>Find $f^{-1}(x)$ and state the domain of $f^{-1}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f^{-1}(x) =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "Apply quadratic formula to x² - yx + 4y = 0 for 4 < x ≤ 8",
          symbols: ["√", "(", ")", "-"],
          accepted: ["(x-√(x^2-16x))/2", "(x-sqrt(x^2-16x))/2", "0.5(x-√(x^2-16x))", "0.5(x-sqrt(x^2-16x))"],
          traps: [
            {
              match: ["(x+√(x^2-16x))/2", "(x+sqrt(x^2-16x))/2"],
              msg: "Root Selection Trap: Test $y = 16$ (which comes from $x = 8$): $\\frac{16 - 0}{2} = 8$. For $y > 16$, $x = \\frac{y + \\sqrt{y^2 - 16y}}{2} > 8 \\notin D_f$, so you must choose the $-$ sign!"
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Domain of $f^{-1} =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Evaluate f(8) and limit as x → 4⁺",
          symbols: ["[", ")", "∞"],
          accepted: ["[16,∞)", "[16,inf)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $y = \\frac{x^2}{x - 4} \\Rightarrow x^2 - yx + 4y = 0 \\Rightarrow x = \\frac{y \\pm \\sqrt{y^2 - 16y}}{2}$. Since $4 < x \\le 8$, $f^{-1}(x) = \\frac{x - \\sqrt{x^2 - 16x}}{2}$.<br><strong>(b)</strong> Minimum of $f$ on $(4, 8]$ is $f(8) = 16$, and as $x \\to 4^+$, $f(x) \\to \\infty$. So $D_{f^{-1}} = [16, \\infty)$.`
    },
    {
      id: "ASRJC-2024-P1-Q8ab",
      skillId: "1.1.3",
      source: "ASRJC Prelim 2024 P1 Q8",
      tier: 3,
      ao: "AO2",
      promptHtml: `The function $f$ is defined by $$f: x \\mapsto |4 + 2x - x^2|, \\quad x \\in \\mathbb{R},\\; x \\ge 3.5.$$<br>Find $f^{-1}(x)$ and solve $f^{-1}(x) = f(x)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f^{-1}(x) =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "For x ≥ 3.5, 4 + 2x - x² < 0, so |4 + 2x - x²| = x² - 2x - 4",
          symbols: ["√", "(", ")"],
          accepted: ["1+√(x+5)", "1+sqrt(x+5)", "1+√(5+x)", "1+sqrt(5+x)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Value of $x$ where $f^{-1}(x) = f(x)$:",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Solve f(x) = x for x ≥ 3.5",
          symbols: [],
          accepted: ["4"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> For $x \\ge 3.5$, $4 + 2x - x^2 \\le -1.25 < 0$, so $y = x^2 - 2x - 4 = (x - 1)^2 - 5$. Since $x \\ge 3.5 > 1$, $f^{-1}(x) = 1 + \\sqrt{x + 5}$ (with $D_{f^{-1}} = [1.25, \\infty)$).<br><strong>(b)</strong> Solving $x^2 - 2x - 4 = x \\Rightarrow x^2 - 3x - 4 = 0 \\Rightarrow x = 4$ (reject $x = -1$).`
    },
    {
      id: "ASRJC-2023-P2-Q4a",
      skillId: "1.1.3",
      source: "ASRJC Prelim 2023 P2 Q4",
      tier: 3,
      ao: "AO2",
      promptHtml: `The function $f$ is defined by $$f: x \\mapsto |e^{x - 3} - 1|, \\quad x \\le 3.$$<br>Find $f^{-1}(x)$ and state its domain.`,
      parts: [
        {
          id: "p1",
          label: "(a) $f^{-1}(x) =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "For x ≤ 3, e^(x-3) - 1 ≤ 0, so |e^(x-3) - 1| = 1 - e^(x-3)",
          symbols: ["ln(", ")"],
          accepted: ["3+ln(1-x)", "ln(1-x)+3"],
          traps: [
            {
              match: ["3+ln(1+x)", "3+ln(x+1)"],
              msg: "Modulus Sign Trap: For $x \\le 3$, $e^{x-3} \\le 1$, so $|e^{x-3} - 1| = 1 - e^{x-3}$, giving $e^{x-3} = 1 - y \\Rightarrow f^{-1}(x) = 3 + \\ln(1 - x)$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Domain of $f^{-1} =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Check x = 3 and x → -∞",
          symbols: ["[", ")"],
          accepted: ["[0,1)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Since $x \\le 3$, $e^{x-3} - 1 \\le 0 \\Rightarrow y = 1 - e^{x-3} \\Rightarrow x = 3 + \\ln(1 - y)$. Hence $f^{-1}(x) = 3 + \\ln(1 - x)$.<br><strong>(b)</strong> At $x = 3$, $f(3) = 0$ (closed); as $x \\to -\\infty$, $f(x) \\to 1^-$ (open). Thus $D_{f^{-1}} = [0, 1)$.`
    },

    // =========================================================================
    // SKILL 1.1.4: COMPOSITE FUNCTIONS & EXISTENCE (11 QUESTIONS)
    // =========================================================================
    {
      id: "NYJC-2025-P1-Q9b",
      skillId: "1.1.4",
      source: "NYJC Prelim 2025 P1 Q9",
      tier: 1,
      ao: "AO1 • AO2",
      promptHtml: `The function $f$ is defined by $$f(x) = \\frac{x + 1}{2x - 3}$$ for $x \\in \\mathbb{R},\\; x \\neq \\frac{3}{2}$.<br>Determine whether the composite function $f^2$ exists.`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "Yes, because $f$ is one-to-one on its domain $\\mathbb{R} \\setminus \\{\\frac{3}{2}\\}$.",
            "No, because $R_f = \\mathbb{R} \\setminus \\{\\frac{1}{2}\\}$ is not a subset of $D_f = \\mathbb{R} \\setminus \\{\\frac{3}{2}\\}$ (since $\\frac{3}{2} \\in R_f$).",
            "Yes, because $R_f = \\mathbb{R} \\setminus \\{\\frac{3}{2}\\} = D_f$.",
            "No, because $f(0) = -\\frac{1}{3}$ is negative."
          ],
          correctIdx: 1
        }
      ],
      solutionHtml: `Here $D_f = \\mathbb{R} \\setminus \\{\\frac{3}{2}\\}$ and $R_f = \\mathbb{R} \\setminus \\{\\frac{1}{2}\\}$. Because $\\frac{3}{2} \\in R_f$ (specifically $f(\\frac{11}{4}) = \\frac{3}{2}$) is not in $D_f$, $R_f \\nsubseteq D_f$ and $f^2$ does not exist.`
    },
    {
      id: "MI-2024-Promo-Q4ii",
      skillId: "1.1.4",
      source: "MI Promo 2024 Q4",
      tier: 1,
      ao: "AO1",
      promptHtml: `The functions $f$ and $g$ are defined by<br>$$f: x \\mapsto \\frac{1}{x - 2}, \\quad x \\ge 3, \\qquad g: x \\mapsto \\ln x, \\quad x > 0.$$<br>Given that $gf$ exists, find the rule $gf(x)$ and its exact range $R_{gf}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $gf(x) =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "Substitute f(x) into g",
          symbols: ["ln(", ")"],
          accepted: ["ln(1/(x-2))", "-ln(x-2)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range $R_{gf} =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "First find R_f for x ≥ 3, then map through ln",
          symbols: ["(", "]", "∞", "-∞"],
          accepted: ["(-∞,0]", "(-inf,0]"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $gf(x) = \\ln\\left(\\frac{1}{x - 2}\\right) = -\\ln(x - 2)$.<br><strong>(b)</strong> For $x \\ge 3$, $R_f = (0, 1]$. Mapping $(0, 1]$ through $g(u) = \\ln u$ gives $R_{gf} = (-\\infty, 0]$.`
    },
    {
      id: "YIJC-2024-Promo-Q7de",
      skillId: "1.1.4",
      source: "YIJC Promo 2024 Q7",
      tier: 1,
      ao: "AO1",
      promptHtml: `The functions $f$ and $g$ are defined by<br>$$f: x \\mapsto e^x + 4, \\quad x \\le 1, \\qquad g: x \\mapsto \\sin x, \\quad -\\pi < x < \\pi.$$<br>Find the rule $fg(x)$ and the exact range $R_{fg}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $fg(x) =$",
          type: "text",
          placeholder: "Enter expression in x",
          hint: "Format: e^(sin x)+4",
          symbols: ["e^(", ")"],
          accepted: ["e^(sinx)+4", "e^(sin(x))+4", "4+e^(sinx)", "4+e^(sin(x))"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range $R_{fg} =$",
          type: "text",
          placeholder: "Enter exact closed interval",
          hint: "First find R_g on (-π, π), then apply e^u + 4",
          symbols: ["[", "]", "e", "^"],
          accepted: ["[e^(-1)+4,e+4]", "[1/e+4,e+4]", "[4+e^(-1),4+e]", "[4+1/e,4+e]"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $fg(x) = e^{\\sin x} + 4$.<br><strong>(b)</strong> On $(-\\pi, \\pi)$, $R_g = [-1, 1] \\subseteq (-\\infty, 1] = D_f$. Mapping $[-1, 1]$ through $e^u + 4$ gives $R_{fg} = [e^{-1} + 4, e + 4]$.`
    },
    {
      id: "CJC-2025-P2-Q2b",
      skillId: "1.1.4",
      source: "CJC Prelim 2025 P2 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Functions $f$ and $g$ are defined by:<br>$$f(x) = \\frac{4}{(x - 4)^2}, \\quad x \\neq 4, \\qquad g(x) = \\ln\\left(1 + \\frac{1}{x}\\right), \\quad x > 0.$$<br>Find the simplified rule for $gf(x)$ and its exact range $R_{gf}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $gf(x) =$",
          type: "text",
          placeholder: "Enter simplified expression in x",
          hint: "Simplify 1 / (4 / (x - 4)²)",
          symbols: ["ln(", "^2", "(", ")"],
          accepted: ["ln(1+(x-4)^2/4)", "ln(1+((x-4)^2)/4)", "ln((4+(x-4)^2)/4)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range $R_{gf} =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Map R_f = (0, ∞) through g",
          symbols: ["(", ")", "∞"],
          accepted: ["(0,∞)", "(0,inf)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $gf(x) = \\ln\\left(1 + \\frac{(x - 4)^2}{4}\\right)$.<br><strong>(b)</strong> Since $R_f = (0, \\infty)$, mapping $(0, \\infty)$ through $g(u) = \\ln(1 + \\frac{1}{u})$ gives $R_{gf} = (0, \\infty)$.`
    },
    {
      id: "ASRJC-2024-Promo-Q7d",
      skillId: "1.1.4",
      source: "ASRJC Promo 2024 Q7",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Functions $f$ and $g$ are defined by:<br>$$f: x \\mapsto \\sqrt{5 + 2x}, \\quad x > -\\frac{5}{2}, \\qquad g: x \\mapsto \\left|\\frac{x}{1 - 2x}\\right|, \\quad x \\le -1.$$<br>Find the exact range of the composite function $fg$ in interval notation.`,
      parts: [
        {
          id: "p1",
          label: "Range $R_{fg} =$",
          type: "text",
          placeholder: "Enter exact closed-open or closed interval",
          hint: "First find R_g for x ≤ -1, then apply √(5 + 2u)",
          symbols: ["[", "]", "(", ")", "√"],
          accepted: ["[√(17/3),√6]", "[sqrt(17/3),sqrt(6)]"],
          traps: []
        }
      ],
      solutionHtml: `For $x \\le -1$, $\\frac{x}{1 - 2x} = -\\frac{1}{2} - \\frac{1}{2(1 - 2x)}$, so $R_g = \\left[\\frac{1}{3}, \\frac{1}{2}\\right)$. Mapping through $f(u) = \\sqrt{5 + 2u}$ gives $R_{fg} = \\left[\\sqrt{5 + \\frac{2}{3}}, \\sqrt{5 + 1}\\right] = \\left[\\sqrt{\\frac{17}{3}}, \\sqrt{6}\\right]$.`
    },
    {
      id: "RI-2024-P2-Q1b",
      skillId: "1.1.4",
      source: "RI Prelim 2024 P2 Q1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Functions $f$ and $g$ are defined by:<br>$$f: x \\mapsto \\frac{2x}{x - 2}, \\quad x \\neq 2, \\qquad g: x \\mapsto 3 + |x + 2|, \\quad x \\in \\mathbb{R}.$$<br>Find the simplified rule $fg(x)$ and its exact range $R_{fg}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $fg(x) =$",
          type: "text",
          placeholder: "Enter expression in terms of |x + 2|",
          hint: "Substitute g(x) = 3 + |x + 2| into f",
          symbols: ["|", "(", ")"],
          accepted: ["(6+2|x+2|)/(1+|x+2|)", "2+(4)/(1+|x+2|)", "2+4/(1+|x+2|)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range $R_{fg} =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Map R_g = [3, ∞) through f",
          symbols: ["(", "]"],
          accepted: ["(2,6]"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $fg(x) = \\frac{2(3 + |x + 2|)}{(3 + |x + 2|) - 2} = \\frac{6 + 2|x + 2|}{1 + |x + 2|} = 2 + \\frac{4}{1 + |x + 2|}$.<br><strong>(b)</strong> Since $R_g = [3, \\infty)$, mapping $[3, \\infty)$ through $f$ gives $f(3) = 6$ (closed) down to horizontal asymptote $2$ (open): $R_{fg} = (2, 6]$.`
    },
    {
      id: "VJC-2024-P1-Q3c",
      skillId: "1.1.4",
      source: "VJC Prelim 2024 P1 Q3",
      tier: 2,
      ao: "AO2",
      promptHtml: `Functions $f$ and $g$ are defined by:<br>$$f: x \\mapsto \\frac{3x - 6}{x - 3}, \\quad x \\neq 3, \\qquad g: x \\mapsto e^{-x}, \\quad x \\ge \\ln 3.$$<br>Find the exact range of the composite function $fg$ in interval notation.`,
      parts: [
        {
          id: "p1",
          label: "Range $R_{fg} =$",
          type: "text",
          placeholder: "Enter exact interval",
          hint: "Find R_g for x ≥ ln 3, then map through f(u) = 3 + 3/(u - 3)",
          symbols: ["(", "]"],
          accepted: ["(15/8,2)", "(1.875,2)"],
          traps: []
        }
      ],
      solutionHtml: `For $x \\ge \\ln 3$, $R_g = (0, \\frac{1}{3}]$. Rewriting $f(u) = 3 + \\frac{3}{u - 3}$, $f$ decreases on $(0, \\frac{1}{3}]$ from $f(0^+) = 2$ (open) to $f(\\frac{1}{3}) = 3 + \\frac{3}{-8/3} = \\frac{15}{8}$ (closed). Hence $R_{fg} = \\left(\\frac{15}{8}, 2\\right)$.`
    },
    {
      id: "TJC-2025-P2-Q3e",
      skillId: "1.1.4",
      source: "TJC Prelim 2025 P2 Q3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Functions $f$ and $g$ are defined by:<br>$$f(x) = \\frac{1}{2} + e^{-x}, \\quad x \\ge 0, \\qquad g(x) = 1 + 4x - x^2, \\quad x \\le 2.$$<br>Find the exact range of the composite function $gf$ in interval notation.`,
      parts: [
        {
          id: "p1",
          label: "Range $R_{gf} =$",
          type: "text",
          placeholder: "Enter exact interval",
          hint: "Watch open vs closed endpoints when mapping R_f through g",
          symbols: ["(", "]", "[", ")"],
          accepted: ["(11/4,19/4]", "(2.75,4.75]"],
          traps: [
            {
              match: ["[11/4,19/4]", "(11/4,19/4)"],
              msg: "Bracket Precision Trap: $R_f = (\\frac{1}{2}, \\frac{3}{2}]$ (open at $\\frac{1}{2}$ since $x \\to \\infty$, closed at $\\frac{3}{2}$ since $x = 0$). Since $g$ strictly increases on $(\\frac{1}{2}, \\frac{3}{2}]$, $g(\\frac{1}{2}) = \\frac{11}{4}$ is open and $g(\\frac{3}{2}) = \\frac{19}{4}$ is closed."
            }
          ]
        }
      ],
      solutionHtml: `<strong>Step 1:</strong> $R_f = \\left(\\frac{1}{2}, \\frac{3}{2}\\right]$.<br><strong>Step 2:</strong> $g(x) = 5 - (x - 2)^2$ strictly increases on $\\left(\\frac{1}{2}, \\frac{3}{2}\\right]$, mapping to $\\left(g(\\frac{1}{2}), g(\\frac{3}{2})\\right] = \\left(\\frac{11}{4}, \\frac{19}{4}\\right]$.`
    },
    {
      id: "NJC-2025-P1-Q11iv",
      skillId: "1.1.4",
      source: "NJC Prelim 2025 P1 Q11",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The piecewise function $f$ is defined by:<br>$$f(x) = \\begin{cases} \\frac{a}{2} + \\frac{4}{3}\\left(x - \\frac{1}{2}\\right)^2 & \\text{for } \\frac{1}{2} < x < 2, \\\\ \\frac{a}{x} & \\text{for } x \\ge 2 \\quad (a > 0), \\end{cases}$$<br>and $g(x) = 3 + e^x$ for $x \\in \\mathbb{R}$.<br>Find the exact value of $k$ for which $fg(k) = \\frac{a}{7}$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $k =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Note that g(k) = 3 + e^k > 3 ≥ 2",
          symbols: ["ln(", "ln "],
          accepted: ["ln4", "ln(4)"],
          traps: []
        }
      ],
      solutionHtml: `Since $g(k) = 3 + e^k > 3 \\ge 2$, $g(k)$ enters the second branch of $f$: $fg(k) = \\frac{a}{3 + e^k} = \\frac{a}{7} \\Rightarrow 3 + e^k = 7 \\Rightarrow k = \\ln 4$.`
    },
    {
      id: "TJC-2024-Promo-Q8bii",
      skillId: "1.1.4",
      source: "TJC Promo 2024 Q8",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The functions $g$ and $h$ are defined by:<br>$$g(x) = 1 + \\frac{1}{x - 2}, \\quad x \\in \\mathbb{R},\\; x \\neq 2, \\qquad h(x) = \\lambda - (x - 1)^2, \\quad x \\in \\mathbb{R},$$<br>where $\\lambda$ is a positive integer.<br>Find the <strong>largest</strong> value of $\\lambda$ such that $gh$ exists, and state the corresponding range $R_{gh}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Largest positive integer $\\lambda =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Ensure R_h = (-∞, λ] does not contain 2",
          symbols: [],
          accepted: ["1"],
          traps: [
            {
              match: ["2"],
              msg: "Exclusion Trap: If $\\lambda = 2$, then $2 \\in R_h = (-\\infty, 2]$, so $R_h \\nsubseteq D_g = \\mathbb{R} \\setminus \\{2\\}$!"
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Corresponding range $R_{gh} =$",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Map R_h = (-∞, 1] through g(u) = 1 + 1/(u - 2)",
          symbols: ["[", ")"],
          accepted: ["[0,1)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $R_h = (-\\infty, \\lambda]$. For $R_h \\subseteq \\mathbb{R} \\setminus \\{2\\}$, we need $\\lambda < 2$. Since $\\lambda \\in \\mathbb{Z}^+$, largest $\\lambda = 1$.<br><strong>(b)</strong> Mapping $(-\\infty, 1]$ through $g(u) = 1 + \\frac{1}{u - 2}$ gives $g(1) = 0$ (closed) up to horizontal asymptote $1$ (open), so $R_{gh} = [0, 1)$.`
    },
    {
      id: "ASRJC-2024-P1-Q8c",
      skillId: "1.1.4",
      source: "ASRJC Prelim 2024 P1 Q8",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Functions $f$ and $g$ are defined by:<br>$$f: x \\mapsto |4 + 2x - x^2|, \\quad x \\ge 3.5, \\qquad g: x \\mapsto 4 + e^{ax}, \\quad x \\ge -1 \\; (a > 0).$$<br>Express the exact range of $fg$ in the form $A + Be^{-a} + Ce^{-2a}$, where $A, B, C$ are constants.`,
      parts: [
        {
          id: "p1",
          label: "Range $R_{fg} =$",
          type: "text",
          placeholder: "Enter interval in terms of e^(-a) and e^(-2a)",
          hint: "Format: [A + Be^(-a) + Ce^(-2a), ∞)",
          symbols: ["[", ")", "∞", "e^(-a)", "e^(-2a)"],
          accepted: ["[4+6e^(-a)+e^(-2a),∞)", "[4+6e^(-a)+e^(-2a),inf)", "[4+6e^-a+e^-2a,∞)", "[4+6e^-a+e^-2a,inf)"],
          traps: []
        }
      ],
      solutionHtml: `For $x \\ge -1$, $R_g = [4 + e^{-a}, \\infty) \\subseteq [3.5, \\infty) = D_f$. Since $f(u) = u^2 - 2u - 4$ increases for $u \\ge 3.5$, the minimum of $fg$ occurs at $u = 4 + e^{-a}$:<br>$f(4 + e^{-a}) = (4 + e^{-a})^2 - 2(4 + e^{-a}) - 4 = 4 + 6e^{-a} + e^{-2a}$. Thus $R_{fg} = [4 + 6e^{-a} + e^{-2a}, \\infty)$.`
    }
  ]
};
