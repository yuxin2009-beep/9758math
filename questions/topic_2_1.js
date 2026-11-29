window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["2.1"] = {
  topicId: "2.1",
  topicTitle: "Topic 2.1 Sequences and Series",
  skills: [
    {
      id: "2.1.1",
      title: "General Sequences, Recurrence Relations & Convergence",
      desc: "Using $u_n = S_n - S_{n-1}$, generating terms from recurrence relations, finding limits $L$, and analyzing periodic or monotonic behaviour.",
      prereq: null,
      interactiveLink: "interactives/2_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: Sequence & Convergence Explorer"
    },
    {
      id: "2.1.2",
      title: "Sigma Notation & Standard Series Manipulation",
      desc: "Expanding and splitting $\\sum$ expressions, shifting indices, and applying standard results for $\\sum r$, $\\sum r^2$, and $\\sum r^3$.",
      prereq: "2.1.1",
      interactiveLink: "interactives/2_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Sigma Index Shifter Lab"
    },
    {
      id: "2.1.3",
      title: "Arithmetic & Geometric Progressions (AP & GP)",
      desc: "Solving problems involving $n$th terms, partial sums $S_n$, sum to infinity $S_\\infty$ ($\vert{}r\vert{} < 1$), and mixed AP-GP relationships.",
      prereq: "2.1.1",
      interactiveLink: "interactives/2_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: AP & GP Visualizer"
    },
    {
      id: "2.1.4",
      title: "Financial & Real-World Modelling with Series",
      desc: "Modelling compound interest savings, bank loans, annuities, and iterative biological or physical processes.",
      prereq: "2.1.3",
      interactiveLink: "interactives/2_1_lesson4.html",
      interactiveLabel: "Open Lesson 4: Loan & Savings Simulator"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 2.1.1: GENERAL SEQUENCES, RECURRENCE RELATIONS & CONVERGENCE (10 QUESTIONS)
    // =========================================================================
    {
      id: "CJC-2025-P1-Q2a",
      skillId: "2.1.1",
      source: "CJC Prelim 2025 P1 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `The $n$th term of a sequence is given by $$u_n = an^2 + bn + c$$ for $n \\ge 1$. The first three terms of this sequence are $2, 6$ and $12$.<br>Find the values of $a, b$ and $c$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $a =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Substitute n = 1, 2, 3 to form simultaneous equations",
          symbols: [],
          accepted: ["1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $b =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Solve for b",
          symbols: [],
          accepted: ["1"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $c =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Solve for c",
          symbols: [],
          accepted: ["0"],
          traps: []
        }
      ],
      solutionHtml: `Substituting $n = 1, 2, 3$:<br>• $a + b + c = 2$<br>• $4a + 2b + c = 6$<br>• $9a + 3b + c = 12$<br>Taking differences: $3a + b = 4$ and $5a + b = 6 \\Rightarrow 2a = 2 \\Rightarrow a = 1$. Then $b = 1$ and $c = 0$, so $u_n = n^2 + n$.`
    },
    {
      id: "MI-2024-Promo-PU1-Q1",
      skillId: "2.1.1",
      source: "MI Promo 2024 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `The sum, $S_n$, of the first $n$ terms of the sequence $u_1, u_2, u_3, \\dots$ is given by $$S_n = n^2 + kn$$ for $n \\ge 1$, where $k$ is a non-zero constant.<br>Find $u_n$ in terms of $n$ and $k$, and determine the common difference of the resulting arithmetic progression.`,
      parts: [
        {
          id: "p1",
          label: "(a) $u_n =$",
          type: "text",
          placeholder: "Enter expression in n and k",
          hint: "Use u_n = S_n - S_{n-1}",
          symbols: [],
          accepted: ["2n-1+k", "2n+k-1", "k+2n-1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Common difference $d =$",
          type: "text",
          placeholder: "Enter exact constant",
          hint: "Evaluate u_n - u_{n-1}",
          symbols: [],
          accepted: ["2"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> For $n \\ge 2$, $u_n = S_n - S_{n-1} = (n^2 + kn) - [(n-1)^2 + k(n-1)] = 2n - 1 + k$. Checking $n = 1$: $S_1 = 1 + k = 2(1) - 1 + k$, so $u_n = 2n - 1 + k$ holds for all $n \\ge 1$.<br><strong>(b)</strong> $u_n - u_{n-1} = (2n - 1 + k) - (2(n-1) - 1 + k) = 2$, which is a constant.`
    },
    {
      id: "ACJC-2025-P2-Q3b",
      skillId: "2.1.1",
      source: "ACJC Prelim 2025 P2 Q3",
      tier: 1,
      ao: "AO1 • AO2",
      promptHtml: `The sequence $u_1, u_2, u_3, \\dots$ is defined by $u_1 = 2$ and $$u_{n+1} = \\frac{1}{1 - u_n}, \\quad n \\ge 1.$$<br>Find the values of $u_2, u_3$ and hence deduce the exact value of $u_{2025}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $u_2 =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Substitute u_1 = 2",
          symbols: ["-"],
          accepted: ["-1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $u_3 =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Substitute u_2 = -1",
          symbols: [],
          accepted: ["1/2", "0.5"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $u_{2025} =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Notice u_4 = u_1 = 2 (period 3)",
          symbols: [],
          accepted: ["1/2", "0.5"],
          traps: [
            {
              match: ["2"],
              msg: "Cycle Remainder Trap: Since $u_4 = \\frac{1}{1 - 1/2} = 2 = u_1$, the sequence repeats every 3 terms. Because $2025 = 3 \\times 675$ is divisible by 3, $u_{2025} = u_3 = \\frac{1}{2}$, not $u_1$!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $u_2 = \\frac{1}{1 - 2} = -1$.<br><strong>(b)</strong> $u_3 = \\frac{1}{1 - (-1)} = \\frac{1}{2}$.<br><strong>(c)</strong> Since $u_4 = \\frac{1}{1 - \\frac{1}{2}} = 2 = u_1$, the sequence is periodic with period $3$. As $2025 = 3(675)$, $u_{2025} = u_3 = \\frac{1}{2}$.`
    },
    {
      id: "CJC-2025-P1-Q5a",
      skillId: "2.1.1",
      source: "CJC Prelim 2025 P1 Q5",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A sequence of negative real numbers $u_1, u_2, u_3, \\dots$ is given by $u_1 = -1$ and $$u_{n+1} = \\frac{-2u_n + 6}{u_n - 1}, \\quad n \\ge 1.$$<br>Given that $u_n \\to l$ as $n \\to \\infty$, find the exact value of $l$.`,
      parts: [
        {
          id: "p1",
          label: "Limit $l =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Set u_{n+1} = u_n = l and reject positive root",
          symbols: ["-"],
          accepted: ["-3"],
          traps: [
            {
              match: ["2"],
              msg: "Sign Constraint Trap: Solving $l = \\frac{-2l + 6}{l - 1}$ gives $l^2 + l - 6 = 0 \\Rightarrow l = -3$ or $l = 2$. Since $u_n$ is a sequence of negative real numbers, reject $l = 2$."
            }
          ]
        }
      ],
      solutionHtml: `As $n \\to \\infty$, both $u_{n+1} \\to l$ and $u_n \\to l$, so $l = \\frac{-2l + 6}{l - 1} \\Rightarrow l^2 - l = -2l + 6 \\Rightarrow l^2 + l - 6 = 0 \\Rightarrow (l + 3)(l - 2) = 0$. Since $u_n < 0$ for all $n$, $l \\le 0$, hence $l = -3$.`
    },
    {
      id: "DHS-2025-P1-Q4ac",
      skillId: "2.1.1",
      source: "DHS Prelim 2025 P1 Q4",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A sequence of real numbers $x_1, x_2, x_3, \\dots$ satisfies the recurrence relation $$x_{n+1} = \\frac{5x_n + 2}{2x_n + 3}$$ for all $n \\ge 1$.<br>Given that the sequence converges to a positive limit $l$, find the exact value of $l$. Also, if $x_5 = \\frac{3503}{2158}$, find the exact value of $x_1$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Positive limit $l =$",
          type: "text",
          placeholder: "Enter exact surd form",
          hint: "Solve 2l² - 2l - 2 = 0 for l > 0",
          symbols: ["√", "(", ")"],
          accepted: ["(1+√5)/2", "(1+sqrt(5))/2", "1/2+√5/2", "1/2+sqrt(5)/2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact value of $x_1 =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Invert the recurrence relation: x_n = (2 - 3x_{n+1}) / (2x_{n+1} - 5)",
          symbols: [],
          accepted: ["2.9", "29/10"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Setting $l = \\frac{5l + 2}{2l + 3} \\Rightarrow 2l^2 + 3l = 5l + 2 \\Rightarrow l^2 - l - 1 = 0$. Since $l > 0$, $l = \\frac{1 + \\sqrt{5}}{2}$.<br><strong>(b)</strong> Rearranging gives $x_n = \\frac{2 - 3x_{n+1}}{2x_{n+1} - 5}$. Working backwards from $x_5 = \\frac{3503}{2158}$: $x_4 = \\frac{1345}{813}$, $x_3 = \\frac{532}{281}$, $x_2 = \\frac{251}{30}$, and $x_1 = \\frac{29}{10} = 2.9$.`
    },
    {
      id: "NJC-2024-P1-Q8a",
      skillId: "2.1.1",
      source: "NJC Prelim 2024 P1 Q8",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The sum, $S_n$, of the first $n$ terms of a sequence $u_1, u_2, u_3, \\dots$ is given by $$S_n = An^2 + Bn + 2^{n+1}$$ where $A$ and $B$ are non-zero constants. Given that $u_3 = 21$ and $u_5 = 53$, find the values of $A$ and $B$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $A =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Use u_3 = S_3 - S_2 and u_5 = S_5 - S_4",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $B =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Solve the linear system in A and B",
          symbols: [],
          accepted: ["3"],
          traps: []
        }
      ],
      solutionHtml: `• $u_3 = S_3 - S_2 = (9A + 3B + 16) - (4A + 2B + 8) = 5A + B + 8 = 21 \\Rightarrow 5A + B = 13$.<br>• $u_5 = S_5 - S_4 = (25A + 5B + 64) - (16A + 4B + 32) = 9A + B + 32 = 53 \\Rightarrow 9A + B = 21$.<br>Subtracting gives $4A = 8 \\Rightarrow A = 2$, and $B = 13 - 10 = 3$.`
    },
    {
      id: "RI-2025-P2-Q3bc",
      skillId: "2.1.1",
      source: "RI Prelim 2025 P2 Q3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The sequence $U$ is defined by $u_1 = k$ and $$u_{n+1} = \\frac{8u_n - 14}{u_n - 1}, \\quad n \\ge 1.$$<br>Another sequence $V$ has $n$th term $$v_n = \\frac{a^n}{b} + \\frac{b}{a(1 - a^n)} - \\frac{a}{n + 1},$$ where $a, b$ are non-zero real constants and $a \\neq \\pm 1$.<br>Find the possible values of $k$ if $U$ is a constant sequence, and state the range of values of $a$ for which $\\lim_{n \\to \\infty} v_n$ exists.`,
      parts: [
        {
          id: "p1",
          label: "(a) Values of $k$ (comma-separated):",
          type: "text",
          placeholder: "e.g. 1, 5",
          hint: "Set u_{n+1} = u_n = k",
          symbols: [],
          accepted: ["2,7", "7,2", "2, 7", "7, 2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Range of values of $a$:",
          type: "text",
          placeholder: "Enter interval notation",
          hint: "Remember a is non-zero and |a| < 1",
          symbols: ["(", ")", "-", "∪"],
          accepted: ["(-1,0)∪(0,1)", "(-1,0)u(0,1)"],
          traps: [
            {
              match: ["(-1,1)", "-1<a<1"],
              msg: "Zero Exclusion Trap: The problem states $a$ is a non-zero constant (and $a$ appears in the denominator $\\frac{b}{a(1-a^n)}$), so $a = 0$ must be excluded: $(-1, 0) \\cup (0, 1)$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> For a constant sequence, $k = \\frac{8k - 14}{k - 1} \\Rightarrow k^2 - 9k + 14 = 0 \\Rightarrow (k - 2)(k - 7) = 0 \\Rightarrow k = 2$ or $7$.<br><strong>(b)</strong> For $a^n \\to 0$ as $n \\to \\infty$, we need $|a| < 1$. Since $a \\neq 0$, $a \\in (-1, 0) \\cup (0, 1)$ (giving limit $\\frac{b}{a}$).`
    },
    {
      id: "NJC-2025-P1-Q10",
      skillId: "2.1.1",
      source: "NJC Prelim 2025 P1 Q10",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A sequence $u_1, u_2, u_3, \\dots$ has partial sum $S_n = \\sum_{r=1}^n u_r$ given by $$S_n = A - \\frac{2}{(n + 1)!},$$ where $A$ is a non-zero constant and $u_1 = 1$.<br>Find the value of $A$ and hence find the least value of $m$ such that the infinite tail sum $u_m + u_{m+1} + u_{m+2} + \\dots$ does not exceed $10^{-10}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $A =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Use S_1 = u_1 = 1",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Least integer $m =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Tail sum from m to ∞ is S_∞ - S_{m-1} = 2 / m!",
          symbols: [],
          accepted: ["14"],
          traps: [
            {
              match: ["13"],
              msg: "Index Off-by-One Trap: $\\sum_{r=m}^{\\infty} u_r = S_\\infty - S_{m-1} = 2 - \\left(2 - \\frac{2}{m!}\\right) = \\frac{2}{m!}$. We need $\\frac{2}{m!} \\le 10^{-10} \\Rightarrow m! \\ge 2 \\times 10^{10}$. Since $13! \\approx 6.23 \\times 10^9$ and $14! \\approx 8.72 \\times 10^{10}$, least $m = 14$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $S_1 = A - \\frac{2}{2!} = 1 \\Rightarrow A - 1 = 1 \\Rightarrow A = 2$.<br><strong>(b)</strong> Since $S_\\infty = \\lim_{n \\to \\infty} S_n = 2$, $\\sum_{r=m}^{\\infty} u_r = S_\\infty - S_{m-1} = \\frac{2}{m!} \\le 10^{-10} \\Rightarrow m! \\ge 2 \\times 10^{10}$. Testing values gives $13! = 6.227 \\times 10^9$ and $14! = 8.718 \\times 10^{10}$, so least $m = 14$.`
    },
    {
      id: "HCI-2024-P2-Q2",
      skillId: "2.1.1",
      source: "HCI Prelim 2024 P2 Q2",
      tier: 3,
      ao: "AO2",
      promptHtml: `A sequence is defined by $u_1 = 2$ and $$u_{n+1} = \\frac{1 + u_n}{1 - u_n}$$ for $n \\ge 1$.<br>Find $u_2, u_3, u_4$ and hence evaluate $\\sum_{r=1}^{4n} u_r$ in terms of $n$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $u_2, u_3, u_4$ (comma-separated):",
          type: "text",
          placeholder: "e.g. -3, -1/2, 1/3",
          hint: "Compute step-by-step from u_1 = 2",
          symbols: ["-"],
          accepted: ["-3,-1/2,1/3", "-3, -1/2, 1/3", "-3,-0.5,1/3", "-3, -0.5, 1/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\sum_{r=1}^{4n} u_r =$",
          type: "text",
          placeholder: "Enter simplified expression in n",
          hint: "Sum one complete 4-term cycle and multiply by n",
          symbols: ["-"],
          accepted: ["-7n/6", "-(7/6)n", "-7/6n"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $u_2 = \\frac{1 + 2}{1 - 2} = -3$; $u_3 = \\frac{1 - 3}{1 - (-3)} = -\\frac{1}{2}$; $u_4 = \\frac{1 - 1/2}{1 - (-1/2)} = \\frac{1}{3}$.<br><strong>(b)</strong> Since $u_5 = \\frac{1 + 1/3}{1 - 1/3} = 2 = u_1$, the sequence has period $4$. Sum of 4 terms $= 2 - 3 - \\frac{1}{2} + \\frac{1}{3} = -\\frac{7}{6}$. Across $n$ blocks of 4 terms, $\\sum_{r=1}^{4n} u_r = -\\frac{7}{6}n$.`
    },
    {
      id: "ACJC-2024-Promo-Q8b",
      skillId: "2.1.1",
      source: "ACJC Promo 2024 Q8",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The sequence $u_1, u_2, u_3, \\dots$ is defined by $u_1 = 2$ and $$u_{n+1} = 1 - \\frac{1}{u_n}, \\quad n \\ge 1.$$<br>By finding $u_2, u_3, u_4$, evaluate the exact sum $\\sum_{r=1}^{50} u_r$.`,
      parts: [
        {
          id: "p1",
          label: "$\\sum_{r=1}^{50} u_r =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "50 = 16 × 3 + 2 (16 full cycles plus u_1 and u_2)",
          symbols: [],
          accepted: ["53/2", "26.5"],
          traps: [
            {
              match: ["24"],
              msg: "Remainder Terms Trap: $u_1 = 2, u_2 = \\frac{1}{2}, u_3 = -1, u_4 = 2$ (period 3, block sum $= \\frac{3}{2}$). Since $50 = 16(3) + 2$, you must add $u_1 + u_2 = 2 + \\frac{1}{2} = 2.5$ to $16 \\times 1.5 = 24$, giving $26.5$."
            }
          ]
        }
      ],
      solutionHtml: `$u_1 = 2$, $u_2 = 1 - \\frac{1}{2} = \\frac{1}{2}$, $u_3 = 1 - 2 = -1$, $u_4 = 1 - (-1) = 2 = u_1$. Thus the sequence repeats every 3 terms with cycle sum $2 + \\frac{1}{2} - 1 = \\frac{3}{2}$. Since $50 = 16(3) + 2$, $\\sum_{r=1}^{50} u_r = 16\\left(\\frac{3}{2}\\right) + 2 + \\frac{1}{2} = 24 + 2.5 = 26.5$.`
    },

    // =========================================================================
    // SKILL 2.1.2: SIGMA NOTATION & STANDARD SERIES MANIPULATION (10 QUESTIONS)
    // =========================================================================
    {
      id: "YIJC-2025-Promo-Q4",
      skillId: "2.1.2",
      source: "YIJC Promo 2025 Q4",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $\\sum_{r=1}^n r^2 = \\frac{n}{6}(n + 1)(2n + 1)$, find $\\sum_{r=1}^n (4r + 1)(6r + 1)$ in expanded polynomial form in terms of $n$.`,
      parts: [
        {
          id: "p1",
          label: "$\\sum_{r=1}^n (4r + 1)(6r + 1) =$",
          type: "text",
          placeholder: "Enter expanded cubic polynomial in n",
          hint: "Expand (4r + 1)(6r + 1) = 24r² + 10r + 1 first",
          symbols: ["^3", "^2"],
          accepted: ["8n^3+17n^2+10n"],
          traps: [
            {
              match: ["8n^3+17n^2+9n+1"],
              msg: "Constant Term Trap: $\\sum_{r=1}^n 1 = n$, not $1$! Double-check the coefficient of $n$ when combining $24\\sum r^2 + 10\\sum r + \\sum 1$."
            }
          ]
        }
      ],
      solutionHtml: `Expanding gives $(4r + 1)(6r + 1) = 24r^2 + 10r + 1$.<br>$\\sum_{r=1}^n (24r^2 + 10r + 1) = 24 \\cdot \\frac{n(n+1)(2n+1)}{6} + 10 \\cdot \\frac{n(n+1)}{2} + n = 4n(2n^2 + 3n + 1) + 5n(n + 1) + n = 8n^3 + 17n^2 + 10n$.`
    },
    {
      id: "HCI-Promo-2024-Q2",
      skillId: "2.1.2",
      source: "HCI Promo 2024 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $\\sum_{r=1}^n r^2 = \\frac{n}{6}(n + 1)(2n + 1)$, find an expression in terms of $n$ for $$\\sum_{r=1}^n \\left[\\left(\\frac{1}{2}\\right)^r - r\\left(r + \\frac{1}{3}\\right)\\right].$$`,
      parts: [
        {
          id: "p1",
          label: "Sum in terms of $n =$",
          type: "text",
          placeholder: "Enter simplified expression in n",
          hint: "Split into a GP with a = 1/2, r = 1/2 and polynomial sums",
          symbols: ["^", "^2"],
          accepted: ["1-(1/2)^n-n(n+1)^2/3", "1-0.5^n-n(n+1)^2/3", "1-(1/2)^n-(1/3)n(n+1)^2"],
          traps: []
        }
      ],
      solutionHtml: `• $\\sum_{r=1}^n \\left(\\frac{1}{2}\\right)^r = \\frac{\\frac{1}{2}(1 - (\\frac{1}{2})^n)}{1 - \\frac{1}{2}} = 1 - \\left(\\frac{1}{2}\\right)^n$.<br>• $\\sum_{r=1}^n \\left(r^2 + \\frac{1}{3}r\\right) = \\frac{n(n+1)(2n+1)}{6} + \\frac{n(n+1)}{6} = \\frac{n(n+1)(2n+2)}{6} = \\frac{n(n+1)^2}{3}$.<br>Combining gives $1 - \\left(\\frac{1}{2}\\right)^n - \\frac{n(n+1)^2}{3}$.`
    },
    {
      id: "YIJC-Promo-2024-Q2",
      skillId: "2.1.2",
      source: "YIJC Promo 2024 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $\\sum_{r=1}^n r^3 = \\frac{n^2}{4}(n + 1)^2$, find an expression in terms of $n$ for $$\\sum_{r=n+1}^{2n} (4r^3 + n).$$ Leave your answer in fully factorised form.`,
      parts: [
        {
          id: "p1",
          label: "Factorised sum =",
          type: "text",
          placeholder: "Enter factorised expression in n",
          hint: "Note there are n terms from r = n + 1 to r = 2n, so ∑ n = n × n = n²",
          symbols: ["^2", "(", ")"],
          accepted: ["n^2(15n^2+14n+4)"],
          traps: [
            {
              match: ["n^2(15n^2+14n+3)+n"],
              msg: "Constant Counting Trap: In $\\sum_{r=n+1}^{2n} n$, the constant $n$ is summed over $(2n) - (n + 1) + 1 = n$ terms, giving $n \\cdot n = n^2$."
            }
          ]
        }
      ],
      solutionHtml: `$\\sum_{r=n+1}^{2n} (4r^3 + n) = 4\\left[\\sum_{r=1}^{2n} r^3 - \\sum_{r=1}^n r^3\\right] + n^2 = 4\\left[\\frac{(2n)^2(2n+1)^2}{4} - \\frac{n^2(n+1)^2}{4}\\right] + n^2 = n^2[4(4n^2 + 4n + 1) - (n^2 + 2n + 1) + 1] = n^2(15n^2 + 14n + 4)$.`
    },
    {
      id: "DHS-2025-P1-Q2",
      skillId: "2.1.2",
      source: "DHS Prelim 2025 P1 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A series is given by $\\sum_{r=1}^n 2(4 - 3x)^r$ where $x$ is a constant.<br>(a) Determine the range of values of $x$ for the sum to infinity of this geometric series to exist.<br>(b) Using $x = 1$ and $\\sum_{r=1}^n r^2 = \\frac{n}{6}(n + 1)(2n + 1)$, express $\\sum_{r=0}^{n-1} [2(4 - 3x)^r + (r + 1)(2r + 5)]$ in the form $n(an^2 + bn + c)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Range of values of $x$:",
          type: "text",
          placeholder: "Enter inequality or interval",
          hint: "Require |4 - 3x| < 1",
          symbols: ["(", ")"],
          accepted: ["1<x<5/3", "(1,5/3)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Constants $a, b, c$ (comma-separated):",
          type: "text",
          placeholder: "e.g. 2/3, 5/2, 23/6",
          hint: "Watch the index r = 0 to n - 1: there are n terms!",
          symbols: [],
          accepted: ["2/3,5/2,23/6", "2/3, 5/2, 23/6"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Common ratio is $4 - 3x$. Convergence requires $-1 < 4 - 3x < 1 \\Rightarrow -5 < -3x < -3 \\Rightarrow 1 < x < \\frac{5}{3}$.<br><strong>(b)</strong> When $x = 1$, $4 - 3x = 1$, so $\\sum_{r=0}^{n-1} 2(1)^r = 2n$. Also $(r + 1)(2r + 5) = 2r^2 + 7r + 5$. Summing from $r = 0$ to $n - 1$:<br>$2n + 2\\frac{(n-1)n(2n-1)}{6} + 7\\frac{(n-1)n}{2} + 5n = n\\left[\\frac{2n^2 - 3n + 1}{3} + \\frac{7n - 7}{2} + 7\\right] = n\\left(\\frac{2}{3}n^2 + \\frac{5}{2}n + \\frac{23}{6}\\right)$.`
    },
    {
      id: "JPJC-2025-P1-Q8b",
      skillId: "2.1.2",
      source: "JPJC Prelim 2025 P1 Q8",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $\\sum_{r=1}^n r^3 = \\frac{n^2(n + 1)^2}{4}$, find an expression in terms of $n$ for $$\\sum_{r=2}^n \\left[2(r + 2)^3 + 5\\right].$$`,
      parts: [
        {
          id: "p1",
          label: "Sum in terms of $n =$",
          type: "text",
          placeholder: "Enter expression in n",
          hint: "Shift index u = r + 2 (so u runs from 4 to n + 2) and count terms carefully",
          symbols: ["^2", "(", ")", "-"],
          accepted: ["(n+2)^2(n+3)^2/2+5n-77", "0.5(n+2)^2(n+3)^2+5n-77", "((n+2)^2(n+3)^2)/2+5n-77"],
          traps: [
            {
              match: ["(n+2)^2(n+3)^2/2+5n-72"],
              msg: "Lower Limit Trap: For $\\sum_{r=2}^n 5$, there are $n - 1$ terms (not $n$), giving $5(n - 1) = 5n - 5$. Also $\\sum_{u=4}^{n+2} 2u^3 = 2[\\sum_{1}^{n+2} u^3 - (1^3 + 2^3 + 3^3)] = \\frac{(n+2)^2(n+3)^2}{2} - 72$. Combining gives $-72 - 5 = -77$."
            }
          ]
        }
      ],
      solutionHtml: `Let $u = r + 2$. As $r$ runs from $2$ to $n$, $u$ runs from $4$ to $n + 2$ ($n - 1$ terms).<br>$\\sum_{r=2}^n [2(r + 2)^3 + 5] = 2\\sum_{u=4}^{n+2} u^3 + 5(n - 1) = 2\\left[\\frac{(n+2)^2(n+3)^2}{4} - (1^3 + 2^3 + 3^3)\\right] + 5n - 5 = \\frac{(n+2)^2(n+3)^2}{2} - 72 + 5n - 5 = \\frac{(n+2)^2(n+3)^2}{2} + 5n - 77$.`
    },
    {
      id: "ACJC-2025-P2-Q3a",
      skillId: "2.1.2",
      source: "ACJC Prelim 2025 P2 Q3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $\\sum_{r=1}^n r(r + 1)^2 = \\frac{n(n + 1)(n + 2)(3n + 5)}{12}$, find an expression in terms of $n$ for $$\\sum_{r=5}^{n-1} (r + 2)(r + 3)^2.$$`,
      parts: [
        {
          id: "p1",
          label: "Sum in terms of $n =$",
          type: "text",
          placeholder: "Enter expression in n",
          hint: "Substitute k = r + 2, so k runs from 7 to n + 1",
          symbols: ["(", ")", "-"],
          accepted: ["(n+1)(n+2)(n+3)(3n+8)/12-644", "((n+1)(n+2)(n+3)(3n+8))/12-644"],
          traps: []
        }
      ],
      solutionHtml: `Let $k = r + 2$. When $r = 5$, $k = 7$; when $r = n - 1$, $k = n + 1$.<br>$\\sum_{k=7}^{n+1} k(k + 1)^2 = \\sum_{k=1}^{n+1} k(k + 1)^2 - \\sum_{k=1}^6 k(k + 1)^2 = \\frac{(n+1)(n+2)(n+3)(3(n+1)+5)}{12} - \\frac{6(7)(8)(23)}{12} = \\frac{(n+1)(n+2)(n+3)(3n+8)}{12} - 644$.`
    },
    {
      id: "RI-Promo-2024-Q5",
      skillId: "2.1.2",
      source: "RI Promo 2024 Q5",
      tier: 3,
      ao: "AO2",
      promptHtml: `Given that $\\sum_{r=1}^n r^3 = \\frac{1}{4}n^2(n + 1)^2$, find:<br>(a) $\\sum_{r=0}^n [(n + 2)r + n]$ in factorised form in terms of $n$,<br>(b) $1^3 - 2^3 + 3^3 - 4^3 + 5^3 - 6^3 + \\dots + (2n - 1)^3 - (2n)^3$ in factorised form in terms of $n$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\sum_{r=0}^n [(n + 2)r + n] =$",
          type: "text",
          placeholder: "Enter factorised expression in n",
          hint: "n is a constant with respect to r, and r = 0 to n has n + 1 terms",
          symbols: ["(", ")"],
          accepted: ["n(n+1)(n+4)/2", "0.5n(n+1)(n+4)", "(1/2)n(n+1)(n+4)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Alternating cubes sum =",
          type: "text",
          placeholder: "Enter factorised expression in n",
          hint: "Write as ∑_{r=1}^{2n} r³ - 2 ∑_{r=1}^n (2r)³",
          symbols: ["^2", "(", ")", "-"],
          accepted: ["-n^2(4n+3)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\sum_{r=0}^n [(n+2)r + n] = (n+2)\\sum_{r=1}^n r + n(n+1) = (n+2)\\frac{n(n+1)}{2} + n(n+1) = \\frac{n(n+1)}{2}(n + 2 + 2) = \\frac{n(n+1)(n+4)}{2}$.<br><strong>(b)</strong> $S = \\sum_{r=1}^{2n} r^3 - 2\\sum_{r=1}^n (2r)^3 = \\frac{(2n)^2(2n+1)^2}{4} - 16\\frac{n^2(n+1)^2}{4} = n^2[(2n+1)^2 - 4(n+1)^2] = n^2[-4n - 3] = -n^2(4n + 3)$.`
    },
    {
      id: "DHS-Promo-2024-Q3",
      skillId: "2.1.2",
      source: "DHS Promo 2024 Q3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `(a) Given that $\\sum_{r=1}^n r^2 = \\frac{n}{6}(n + 1)(2n + 1)$, evaluate $\\sum_{r=-n}^n (r + 1)(r + 3)$ in terms of $n$.<br>(b) Using standard series from MF27, state the sum to infinity of $\\sum_{r=1}^{\\infty} \\frac{(-1)^{r+1} x^r}{r 2^r}$ for $-2 < x \\le 2$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\sum_{r=-n}^n (r + 1)(r + 3) =$",
          type: "text",
          placeholder: "Enter factorised expression in n",
          hint: "Pair -r and +r terms: f(-r) + f(r) = (r² - 4r + 3) + (r² + 4r + 3) = 2r² + 6",
          symbols: ["^2", "(", ")"],
          accepted: ["(2n+1)(n^2+n+9)/3", "((2n+1)(n^2+n+9))/3", "(1/3)(2n+1)(n^2+n+9)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Sum to infinity =",
          type: "text",
          placeholder: "Enter logarithmic expression in x",
          hint: "Compare with ln(1 + X) = X - X²/2 + X³/3 - ...",
          symbols: ["ln(", ")"],
          accepted: ["ln(1+x/2)", "ln((2+x)/2)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Let $f(r) = r^2 + 4r + 3$. Notice $f(0) = 3$, and for $r \\ge 1$, $f(-r) + f(r) = 2r^2 + 6$.<br>$\\sum_{r=-n}^n f(r) = 3 + \\sum_{r=1}^n (2r^2 + 6) = 3 + 2\\frac{n(n+1)(2n+1)}{6} + 6n = \\frac{9 + n(n+1)(2n+1) + 18n}{3} = \\frac{(2n+1)(n^2 + n + 9)}{3}$.<br><strong>(b)</strong> $\\sum_{r=1}^{\\infty} \\frac{(-1)^{r+1}}{r}\\left(\\frac{x}{2}\\right)^r = \\frac{x}{2} - \\frac{(x/2)^2}{2} + \\frac{(x/2)^3}{3} - \\dots = \\ln\\left(1 + \\frac{x}{2}\\right)$.`
    },
    {
      id: "MI-2024-P1-Q9b",
      skillId: "2.1.2",
      source: "MI Prelim 2024 P1 Q9",
      tier: 3,
      ao: "AO2",
      promptHtml: `Given that $\\sum_{r=1}^n (2r - 1)^2 = \\frac{n(4n^2 - 1)}{3}$, find an expression in terms of $m$ for $$13^2 + 15^2 + 17^2 + \\dots + (4m - 1)^2$$ where $m \\ge 4$.`,
      parts: [
        {
          id: "p1",
          label: "Sum in terms of $m =$",
          type: "text",
          placeholder: "Enter expression in m",
          hint: "4m - 1 = 2(2m) - 1, and 13 = 2(7) - 1",
          symbols: ["^2", "(", ")", "-"],
          accepted: ["2m(16m^2-1)/3-286", "(2m(16m^2-1))/3-286", "(2/3)m(16m^2-1)-286"],
          traps: [
            {
              match: ["2m(16m^2-1)/3-455"],
              msg: "Upper Limit of Subtracted Part Trap: $13 = 2(7) - 1$ is the 7th odd number, so subtract the sum of the first 6 odd
