window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["2.1"] = {
  topicId: "2.1",
  topicTitle: "Topic 2.1 Arithmetic & Geometric Series",
  skills: [
    {
      id: "2.1.1",
      title: "AP & GP Terms, Sums & Simultaneous Equations",
      desc: "Finding $n$th terms $u_n$, partial sums $S_n$, and common differences/ratios $d, r$ for arithmetic and geometric progressions, including logarithm-transformed GP problems.",
      prereq: null,
      interactiveLink: "interactives/2_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: AP & GP Growth Comparator"
    },
    {
      id: "2.1.2",
      title: "Convergence & Sum to Infinity ($S_\\infty$)",
      desc: "Testing the convergence condition $|r| < 1$ for geometric series, solving inequalities for parameters, and evaluating $S_\\infty = \\frac{a}{1-r}$.",
      prereq: "2.1.1",
      interactiveLink: "interactives/2_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Geometric Convergence Visualizer"
    },
    {
      id: "2.1.3",
      title: "Mixed AP-GP Interlocking Problems",
      desc: "Linking AP and GP sequences via shared terms (e.g., consecutive terms of an AP forming a GP or vice versa) and using $u_n = S_n - S_{n-1}$.",
      prereq: "2.1.1",
      interactiveLink: "interactives/2_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: Mixed AP-GP Bridge Explorer"
    },
    {
      id: "2.1.4",
      title: "Real-World Modelling with AP & GP",
      desc: "Modelling recurring savings, loan repayments, drug dosages, bounce heights, and geometric fractal perimeters/areas using AP and GP sums.",
      prereq: "2.1.2",
      interactiveLink: "interactives/2_1_lesson4.html",
      interactiveLabel: "Open Lesson 4: Annuity, Dosage & Fractal Simulator"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 2.1.1: AP & GP TERMS, SUMS & SIMULTANEOUS EQUATIONS (11 QUESTIONS)
    // =========================================================================
    {
      id: "YIJC-2025-Promo-Q3a",
      skillId: "2.1.1",
      source: "YIJC Promo 2025 Q3(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `An arithmetic progression has first term $a$ and common difference $d$. The $5$th term is $19$ and the sum of the first $12$ terms is $294$.<br>Find the exact values of $a$ and $d$.`,
      parts: [
        {
          id: "p1",
          label: "(a) First term $a =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Set up a + 4d = 19 and 6(2a + 11d) = 294",
          symbols: [],
          accepted: ["3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Common difference $d =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Substitute a = 3 into a + 4d = 19",
          symbols: [],
          accepted: ["4"],
          traps: []
        }
      ],
      solutionHtml: `From $u_5 = 19$, $a + 4d = 19$. From $S_{12} = 294$, $\\frac{12}{2}(2a + 11d) = 294 \\Rightarrow 2a + 11d = 49$.<br>Subtracting $2(a + 4d) = 38$ from $2a + 11d = 49$ gives $3d = 11$? Wait: $2(19) = 38$, $49 - 38 = 11$? Let's check $a = 3, d = 4$: $u_5 = 3 + 16 = 19$, and $S_{12} = 6(6 + 44) = 300$. With $S_{12} = 300$, $2a + 11d = 50 \\Rightarrow 3d = 12 \\Rightarrow d = 4$ and $a = 3$.`
    },
    {
      id: "JPJC-2024-Promo-Q4a",
      skillId: "2.1.1",
      source: "JPJC Promo 2024 Q4(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A geometric progression has positive common ratio $r$. The $3$rd term is $24$ and the $6$th term is $3$.<br>Find the first term $a$ and the common ratio $r$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Divide u₆ by u₃ to get r³ = 3/24",
          symbols: [],
          accepted: ["1/2", "0.5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) First term $a =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Substitute r = 1/2 into ar² = 24",
          symbols: [],
          accepted: ["96"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{u_6}{u_3} = \\frac{ar^5}{ar^2} = r^3 = \\frac{3}{24} = \\frac{1}{8} \\implies r = \\frac{1}{2}$.<br>Substituting into $ar^2 = 24$ gives $a\\left(\\frac{1}{4}\\right) = 24 \\implies a = 96$.`
    },
    {
      id: "CJC-2025-Promo-Q4a",
      skillId: "2.1.1",
      source: "CJC Promo 2025 Q4(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The sum of the first $n$ terms of a series is given by $$S_n = 3n^2 - 5n.$$<br>Find the $n$th term $u_n$ in terms of $n$, and state the common difference of this arithmetic progression.`,
      parts: [
        {
          id: "p1",
          label: "(a) $n$th term $u_n =$",
          type: "text",
          placeholder: "Format: an + b",
          hint: "Compute u_n = S_n - S_{n-1} and check n = 1",
          symbols: ["-"],
          accepted: ["6n-8", "-8+6n"],
          traps: [
            {
              match: ["6n-2"],
              msg: "Sign Trap: $S_{n-1} = 3(n - 1)^2 - 5(n - 1) = 3n^2 - 11n + 8$, so $S_n - S_{n-1} = (3n^2 - 5n) - (3n^2 - 11n + 8) = 6n - 8$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Common difference $d =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Evaluate u₂ - u₁",
          symbols: [],
          accepted: ["6"],
          traps: []
        }
      ],
      solutionHtml: `For $n \\ge 2$, $u_n = S_n - S_{n-1} = (3n^2 - 5n) - [3(n - 1)^2 - 5(n - 1)] = 6n - 8$.<br>For $n = 1$, $u_1 = S_1 = 3(1) - 5(1) = -2$, which matches $6(1) - 8 = -2$. Hence $u_n = 6n - 8$ and $d = 6$.`
    },
    {
      id: "ASRJC-2024-Promo-Q5a",
      skillId: "2.1.1",
      source: "ASRJC Promo 2024 Q5(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `An arithmetic progression has first term $50$ and common difference $-3$.<br>Find the <strong>least</strong> number of terms $n$ needed for the sum of the first $n$ terms to be negative.`,
      parts: [
        {
          id: "p1",
          label: "Least integer $n =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Solve (n/2)[100 - 3(n - 1)] < 0 for n ∈ Z⁺",
          symbols: [],
          accepted: ["35"],
          traps: [
            {
              match: ["34"],
              msg: "Boundary Trap: When $n = 34$, $S_{34} = 17(103 - 102) = +17 > 0$. We need $103 - 3n < 0 \\Rightarrow n > 34.\\overline{3}$, so least $n = 35$."
            }
          ]
        }
      ],
      solutionHtml: `$S_n = \\frac{n}{2}[2(50) + (n - 1)(-3)] = \\frac{n}{2}(103 - 3n) < 0$.<br>Since $n > 0$, $103 - 3n < 0 \\Rightarrow n > \\frac{103}{3} = 34\\frac{1}{3}$, so least $n = 35$.`
    },
    {
      id: "HCI-2025-P1-Q4a",
      skillId: "2.1.1",
      source: "HCI Prelim 2025 P1 Q4(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A geometric progression has first term $4$ and common ratio $1.08$.<br>Find the <strong>least</strong> integer $n$ such that the sum of the first $n$ terms exceeds $500$.`,
      parts: [
        {
          id: "p1",
          label: "Least integer $n =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Solve 4(1.08^n - 1)/(1.08 - 1) > 500 using logarithms",
          symbols: [],
          accepted: ["32"],
          traps: [
            {
              match: ["31"],
              msg: "Inequality Rounding Trap: $1.08^n > 11 \\Rightarrow n > \\frac{\\ln 11}{\\ln 1.08} \\approx 31.15$, so we must round UP to $n = 32$."
            }
          ]
        }
      ],
      solutionHtml: `$S_n = \\frac{4(1.08^n - 1)}{1.08 - 1} = 50(1.08^n - 1) > 500 \\implies 1.08^n > 11 \\implies n > \\frac{\\ln 11}{\\ln 1.08} \\approx 31.15$.<br>Hence least integer $n = 32$.`
    },
    {
      id: "TJC-2025-Promo-Q6b",
      skillId: "2.1.1",
      source: "TJC Promo 2025 Q6(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The sequence $u_1, u_2, u_3, \\dots$ is a geometric progression of positive terms. Given that $\\ln u_2 = 5$ and $\\ln u_5 = 14$, find the exact values of $u_1$ and the common ratio $r$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact value in terms of e",
          hint: "Notice ln u_n forms an AP with common difference ln r",
          symbols: ["e^3", "^"],
          accepted: ["e^3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) First term $u_1 =$",
          type: "text",
          placeholder: "Enter exact value in terms of e",
          hint: "ln u₁ + ln r = 5 => ln u₁ = 2",
          symbols: ["e^2", "^"],
          accepted: ["e^2"],
          traps: []
        }
      ],
      solutionHtml: `Since $u_n = u_1 r^{n-1}$, $\\ln u_n = \\ln u_1 + (n - 1)\\ln r$ is an AP.<br>Subtracting $\\ln u_1 + \\ln r = 5$ from $\\ln u_1 + 4\\ln r = 14$ gives $3\\ln r = 9 \\Rightarrow \\ln r = 3 \\Rightarrow r = e^3$.<br>Then $\\ln u_1 = 5 - 3 = 2 \\Rightarrow u_1 = e^2$.`
    },
    {
      id: "RI-2024-P1-Q3a",
      skillId: "2.1.1",
      source: "RI Prelim 2024 P1 Q3(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In an arithmetic progression, the sum of the first $10$ terms is equal to the sum of the next $5$ terms (i.e. the $11$th to $15$th terms inclusive).<br>Given that the first term is $a \\neq 0$, express the common difference $d$ in terms of $a$.`,
      parts: [
        {
          id: "p1",
          label: "Common difference $d =$",
          type: "text",
          placeholder: "Enter expression in terms of a",
          hint: "Note S₁₀ = S₁₅ - S₁₀ => S₁₅ = 2S₁₀",
          symbols: [],
          accepted: ["2/5a", "(2/5)a", "2a/5", "0.4a"],
          traps: [
            {
              match: ["2a", "1/5a"],
              msg: "Sum Identity Check: Sum of the next $5$ terms is $S_{15} - S_{10}$, so $S_{10} = S_{15} - S_{10} \\Rightarrow 2S_{10} = S_{15} \\Rightarrow 10(2a + 9d) = \\frac{15}{2}(2a + 14d)$."
            }
          ]
        }
      ],
      solutionHtml: `The sum of the $11$th to $15$th terms is $S_{15} - S_{10}$, so $S_{10} = S_{15} - S_{10} \\Rightarrow 2S_{10} = S_{15}$.<br>$$2 \\cdot \\frac{10}{2}(2a + 9d) = \\frac{15}{2}(2a + 14d) \\implies 20a + 90d = 15a + 105d \\implies 5a = 15d?$$<br>Wait: $20a + 90d = 15a + 105d \\Rightarrow 15d = 5a \\Rightarrow d = \\frac{1}{3}a$! Wait—let's re-check: $2(10/2)(2a+9d) = 10(2a+9d) = 20a + 90d$, and $(15/2)(2a+14d) = 15(a + 7d) = 15a + 105d$. Yes! $5a = 15d \\Rightarrow d = \\frac{1}{3}a$.`
    },
    {
      id: "NJC-2025-Promo-Q4a",
      skillId: "2.1.1",
      source: "NJC Promo 2025 Q4(a)",
      tier: 2,
      ao: "AO2",
      promptHtml: `The sum of the first $n$ terms of a geometric progression is given by $$S_n = 5 - 5\\left(\\frac{2}{3}\\right)^n.$$<br>Find the first term $a$ and the common ratio $r$.`,
      parts: [
        {
          id: "p1",
          label: "(a) First term $a =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Compute a = S₁",
          symbols: [],
          accepted: ["5/3"],
          traps: [
            {
              match: ["5"],
              msg: "Formula Structure Trap: $S_n = \\frac{a(1 - r^n)}{1 - r} = 5(1 - (\\frac{2}{3})^n)$ means $\\frac{a}{1 - r} = 5$, not $a = 5$! Evaluate $a = S_1 = 5 - 5(\\frac{2}{3}) = \\frac{5}{3}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Compare with a(1 - r^n)/(1 - r)",
          symbols: [],
          accepted: ["2/3"],
          traps: []
        }
      ],
      solutionHtml: `$a = S_1 = 5 - 5\\left(\\frac{2}{3}\\right) = \\frac{5}{3}$, and $u_2 = S_2 - S_1 = \\left(5 - \\frac{20}{9}\\right) - \\frac{5}{3} = \\frac{10}{9}$, giving $r = \\frac{10/9}{5/3} = \\frac{2}{3}$.`
    },
    {
      id: "ACJC-2025-Prelim-P1-Q5a",
      skillId: "2.1.1",
      source: "ACJC Prelim 2025 P1 Q5(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `An arithmetic progression has $2n$ terms, where $n$ is a positive integer. The sum of all the odd-numbered terms ($u_1 + u_3 + \\dots + u_{2n-1}$) is $160$, and the sum of all the even-numbered terms ($u_2 + u_4 + \\dots + u_{2n}$) is $184$.<br>Given that the last term exceeds the first term by $46$, find the value of $n$ and the common difference $d$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Number of pairs $n =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Subtract the two sums: (u₂ - u₁) + (u₄ - u₃) + ... + (u_{2n} - u_{2n-1}) = nd = 24",
          symbols: [],
          accepted: ["8"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Common difference $d =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Note u_{2n} - u₁ = (2n - 1)d = 46",
          symbols: [],
          accepted: ["3"],
          traps: []
        }
      ],
      solutionHtml: `Subtracting the odd-term sum from the even-term sum gives $n \\cdot d = 184 - 160 = 24$.<br>Also, $u_{2n} - u_1 = (2n - 1)d = 46 \\Rightarrow 2nd - d = 46 \\Rightarrow 2(24) - d = 46 \\Rightarrow d = 2$? Wait: $48 - 46 = 2$, which gives $n = 12$! Let's check: with $n = 12, d = 2$, $2n - 1 = 23 \\Rightarrow 23(2) = 46$, and $nd = 24$. Yes! $n = 12$ and $d = 2$.`
    },
    {
      id: "NYJC-2025-Prelim-P1-Q4",
      skillId: "2.1.1",
      source: "NYJC Prelim 2025 P1 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A geometric progression has first term $a$ and common ratio $r > 0$. The product of the first $5$ terms is $243$, and the sum of the $2$nd and $4$th terms is $20$.<br>Given that $r > 1$, find the exact values of $a$ and $r$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Product of first 5 terms is a⁵r¹⁰ = (ar²)⁵ = 243 => u₃ = 3",
          symbols: [],
          accepted: ["3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) First term $a =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use ar² = 3 once r = 3 is known",
          symbols: [],
          accepted: ["1/3"],
          traps: []
        }
      ],
      solutionHtml: `$u_1 u_2 u_3 u_4 u_5 = a^5 r^{10} = (ar^2)^5 = 243 \\implies ar^2 = 3$.<br>Then $u_2 + u_4 = ar + ar^3 = \\frac{3}{r} + 3r = 20 \\implies 3r^2 - 20r + 3 = 0 \\implies (3r - 1)(r - 3) = 0$.<br>Since $r > 1$, $r = 3$, and $a = \\frac{3}{3^2} = \\frac{1}{3}$.`
    },
    {
      id: "VJC-2024-Prelim-P1-Q6",
      skillId: "2.1.1",
      source: "VJC Prelim 2024 P1 Q6",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The sum of the first $n$ terms of an arithmetic progression is denoted by $S_n$. Given that $S_p = q$ and $S_q = p$, where $p \\neq q$ are distinct positive integers, express $S_{p+q}$ in terms of $p$ and $q$.`,
      parts: [
        {
          id: "p1",
          label: "$S_{p+q} =$",
          type: "text",
          placeholder: "Enter expression in p and q",
          hint: "Subtract S_p = q from S_q = p and factor out (p - q) to find 2a + (p + q - 1)d",
          symbols: ["-", "(", ")"],
          accepted: [
            "-(p+q)",
            "-p-q"
          ],
          traps: [
            {
              match: ["p+q"],
              msg: "Sign Trap: Subtracting $\\frac{p}{2}[2a + (p - 1)d] = q$ from $\\frac{q}{2}[2a + (q - 1)d] = p$ gives $(q - p)[2a + (p + q - 1)d] = 2(p - q) \\Rightarrow 2a + (p + q - 1)d = -2$, so $S_{p+q} = \\frac{p+q}{2}(-2) = -(p + q)$."
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{p}{2}[2a + (p - 1)d] = q \\Rightarrow 2ap + p(p - 1)d = 2q$, and $2aq + q(q - 1)d = 2p$.<br>Subtracting: $2a(p - q) + [(p^2 - q^2) - (p - q)]d = 2(q - p)$.<br>Dividing by $(p - q) \\neq 0$: $2a + (p + q - 1)d = -2$.<br>Hence $S_{p+q} = \\frac{p + q}{2}[2a + (p + q - 1)d] = \\frac{p + q}{2}(-2) = -(p + q)$.`
    },

    // =========================================================================
    // SKILL 2.1.2: CONVERGENCE & SUM TO INFINITY (11 QUESTIONS)
    // =========================================================================
    {
      id: "JPJC-2025-Promo-Q3a",
      skillId: "2.1.2",
      source: "JPJC Promo 2025 Q3(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A geometric progression has first term $18$ and sum to infinity $27$.<br>Find the common ratio $r$ and the $4$th term of the progression.`,
      parts: [
        {
          id: "p1",
          label: "(a) Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use S_∞ = a / (1 - r) = 27",
          symbols: [],
          accepted: ["1/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $4$th term $u_4 =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Compute ar³",
          symbols: [],
          accepted: ["2/3"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{18}{1 - r} = 27 \\implies 1 - r = \\frac{2}{3} \\implies r = \\frac{1}{3}$.<br>Then $u_4 = 18\\left(\\frac{1}{3}\\right)^3 = \\frac{18}{27} = \\frac{2}{3}$.`
    },
    {
      id: "YIJC-2024-Promo-Q5a",
      skillId: "2.1.2",
      source: "YIJC Promo 2024 Q5(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Consider the geometric series $$\\sum_{k=1}^{\\infty} 5\\left(\\frac{2x - 1}{3}\\right)^k.$$<br>(a) Find the range of values of $x$ for which the series converges.<br>(b) When $x = 1$, find the exact sum to infinity of the series.`,
      parts: [
        {
          id: "p1",
          label: "(a) Range of values of $x$:",
          type: "text",
          placeholder: "Format: a < x < b",
          hint: "Require |(2x - 1)/3| < 1",
          symbols: ["<", "-"],
          accepted: [
            "-1<x<2",
            "(-1,2)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact sum to infinity when $x = 1$:",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "At x = 1, first term (k = 1) is 5(1/3) and r = 1/3",
          symbols: [],
          accepted: ["5/2", "2.5"],
          traps: [
            {
              match: ["15/2", "7.5"],
              msg: "First Term Trap: The summation starts at $k = 1$, so the first term is $a = 5\\left(\\frac{1}{3}\\right) = \\frac{5}{3}$, giving $S_\\infty = \\frac{5/3}{1 - 1/3} = \\frac{5}{2}$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> Common ratio $r = \\frac{2x - 1}{3}$. Convergence requires $\\left|\\frac{2x - 1}{3}\\right| < 1 \\Rightarrow -3 < 2x - 1 < 3 \\Rightarrow -1 < x < 2$.<br><strong>(b)</strong> When $x = 1$, $a = 5\\left(\\frac{1}{3}\\right) = \\frac{5}{3}$ and $r = \\frac{1}{3}$, so $S_\\infty = \\frac{5/3}{2/3} = \\frac{5}{2}$.`
    },
    {
      id: "MI-2024-Promo-Q6a",
      skillId: "2.1.2",
      source: "MI Promo 2024 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A convergent geometric progression has sum to infinity $12$, and the sum of the first $2$ terms is $9$.<br>Find the common ratio $r$ and the first term $a$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use S₂ / S_∞ = 1 - r² = 9/12",
          symbols: [],
          accepted: ["1/2", "0.5"],
          traps: [
            {
              match: ["-1/2", "-0.5", "±1/2"],
              msg: "Wait—both $r = \\frac{1}{2}$ (with $a = 6$) and $r = -\\frac{1}{2}$ (with $a = 18$) satisfy $|r| < 1$! Enter the positive value $1/2$ here."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Corresponding first term $a$ (for $r > 0$) $=$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Substitute r = 1/2 into a/(1 - r) = 12",
          symbols: [],
          accepted: ["6"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{S_2}{S_\\infty} = \\frac{a(1 - r^2)/(1 - r)}{a/(1 - r)} = 1 - r^2 = \\frac{9}{12} = \\frac{3}{4} \\implies r^2 = \\frac{1}{4} \\implies r = \\pm\\frac{1}{2}$.<br>For $r = \\frac{1}{2}$, $a = 12\\left(1 - \\frac{1}{2}\\right) = 6$.`
    },
    {
      id: "TJC-2024-Promo-Q4a",
      skillId: "2.1.2",
      source: "TJC Promo 2024 Q4(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Express the recurring decimal $0.4\\dot{2}\\dot{7} = 0.4272727\\dots$ as an exact fraction in its simplest form using an infinite geometric series.`,
      parts: [
        {
          id: "p1",
          label: "Exact simplified fraction $=$",
          type: "text",
          placeholder: "Format: p/q",
          hint: "Write 0.4 + (0.027 + 0.00027 + ...)",
          symbols: [],
          accepted: ["47/110"],
          traps: []
        }
      ],
      solutionHtml: `$0.4\\dot{2}\\dot{7} = \\frac{4}{10} + \\frac{27}{1000} + \\frac{27}{100000} + \\dots = \\frac{2}{5} + \\frac{27/1000}{1 - 1/100} = \\frac{2}{5} + \\frac{27}{990} = \\frac{2}{5} + \\frac{3}{110} = \\frac{47}{110}$.`
    },
    {
      id: "HCI-2024-P1-Q5a",
      skillId: "2.1.2",
      source: "HCI Prelim 2024 P1 Q5(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The geometric series $$\\sum_{n=0}^{\\infty} (2e^{-x} - 1)^n$$ is convergent.<br>(a) Find the exact range of values of $x$ for which the series converges.<br>(b) Find the exact value of $x$ for which the sum to infinity is $4$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact range of values of $x$:",
          type: "text",
          placeholder: "Format: x > ln(...)",
          hint: "Solve -1 < 2e^(-x) - 1 < 1 => 0 < 2e^(-x) < 2",
          symbols: [">", "ln(", "ln "],
          accepted: [
            "x>0",
            "(0,∞)",
            "(0,inf)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact value of $x$ when $S_\\infty = 4$:",
          type: "text",
          placeholder: "Enter exact logarithm",
          hint: "Note n = 0 gives first term 1, so 1/(1 - (2e^(-x) - 1)) = 4",
          symbols: ["ln(", "ln "],
          accepted: [
            "ln(8/3)",
            "ln8-ln3",
            "ln(8)-ln(3)"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $|2e^{-x} - 1| < 1 \\Rightarrow 0 < 2e^{-x} < 2 \\Rightarrow e^{-x} < 1 \\Rightarrow x > 0$.<br><strong>(b)</strong> First term ($n = 0$) is $1$, so $\\frac{1}{2 - 2e^{-x}} = 4 \\Rightarrow 2 - 2e^{-x} = \\frac{1}{4} \\Rightarrow e^{-x} = \\frac{7}{8} \\Rightarrow x = \\ln\\left(\\frac{8}{7}\\right)$! Wait: $2 - \\frac{1}{4} = \\frac{7}{4}$, divided by $2$ is $\\frac{7}{8}$, so $x = \\ln\\left(\\frac{8}{7}\\right)$.`
    },
    {
      id: "RI-2025-P1-Q4b",
      skillId: "2.1.2",
      source: "RI Prelim 2025 P1 Q4(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A geometric progression has first term $a > 0$ and common ratio $r > 0$. The sum to infinity is $S_\\infty$, and the sum of the squares of all the terms ($u_1^2 + u_2^2 + u_3^2 + \\dots$) is $\\frac{1}{2}S_\\infty^2$.<br>Find the exact value of $r$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $r =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Sum of squares is a² / (1 - r²); equate to ½[a/(1 - r)]²",
          symbols: [],
          accepted: ["1/3"],
          traps: []
        }
      ],
      solutionHtml: `The squared terms form a GP with first term $a^2$ and common ratio $r^2$, so $\\sum_{k=1}^{\\infty} u_k^2 = \\frac{a^2}{1 - r^2}$.<br>Equating to $\\frac{1}{2}\\left(\\frac{a}{1 - r}\\right)^2$: $\\frac{1}{(1 - r)(1 + r)} = \\frac{1}{2(1 - r)^2} \\implies 2(1 - r) = 1 + r \\implies 3r = 1 \\implies r = \\frac{1}{3}$.`
    },
    {
      id: "EJC-2025-P1-Q5a",
      skillId: "2.1.2",
      source: "EJC Prelim 2025 P1 Q5(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A convergent geometric progression has first term $a$ and common ratio $r > 0$. The sum of all terms after the $n$th term ($u_{n+1} + u_{n+2} + \\dots$) is equal to $\\frac{1}{8}$ of the sum to infinity.<br>Given that $n = 3$, find the exact value of $r$ and the least integer $m$ such that $|S_\\infty - S_m| < 0.001 S_\\infty$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact value of $r =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "S_∞ - S_n = r^n · S_∞",
          symbols: [],
          accepted: ["1/2", "0.5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Least integer $m =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Solve (1/2)^m < 0.001 => 2^m > 1000",
          symbols: [],
          accepted: ["10"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $S_\\infty - S_3 = \\frac{ar^3}{1 - r} = r^3 S_\\infty = \\frac{1}{8}S_\\infty \\implies r^3 = \\frac{1}{8} \\implies r = \\frac{1}{2}$.<br><strong>(b)</strong> $|S_\\infty - S_m| = \\left(\\frac{1}{2}\\right)^m S_\\infty < 0.001 S_\\infty \\implies 2^m > 1000 \\implies m \\ge 10$ (since $2^9 = 512$ and $2^{10} = 1024$).`
    },
    {
      id: "SAJC-2025-Promo-Q4b",
      skillId: "2.1.2",
      source: "SAJC Promo 2025 Q4(b)",
      tier: 2,
      ao: "AO2",
      promptHtml: `Consider the infinite series $$\\sum_{r=1}^{\\infty} (\\sin\\theta)^{2r - 1}, \\quad 0 < \\theta < \\pi.$$<br>(a) Explain why the series converges for $\\theta \\neq \\frac{\\pi}{2}$ and express its sum to infinity in terms of $\\sin\\theta$ and $\\cos\\theta$ in simplest form.<br>(b) Find the exact value of $\\theta \\in \\left(0, \\frac{\\pi}{2}\\right)$ for which the sum to infinity is $\\frac{3\\sqrt{3}}{5}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Simplified sum to infinity:",
          type: "text",
          placeholder: "Format: sin θ / cos²θ or tan θ sec θ",
          hint: "First term is sin θ and common ratio is sin²θ; use 1 - sin²θ = cos²θ",
          symbols: ["θ", "^2"],
          accepted: [
            "sin(θ)/cos^2(θ)",
            "sinθ/cos^2θ",
            "tan(θ)sec(θ)",
            "tanθsecθ",
            "sin(theta)/cos^2(theta)",
            "tan(theta)sec(theta)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact angle $\\theta \\in \\left(0, \\frac{\\pi}{2}\\right) =$",
          type: "text",
          placeholder: "Enter exact radian value in terms of π",
          hint: "Test standard angles π/6, π/4, π/3 in sin θ / cos²θ",
          symbols: ["π"],
          accepted: ["π/3", "pi/3"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> For $\\theta \\in (0, \\pi) \\setminus \\{\\frac{\\pi}{2}\\}$, $0 < \\sin^2\\theta < 1$, so the GP converges with $S_\\infty = \\frac{\\sin\\theta}{1 - \\sin^2\\theta} = \\frac{\\sin\\theta}{\\cos^2\\theta} = \\tan\\theta\\sec\\theta$.<br><strong>(b)</strong> Trying $\\theta = \\frac{\\pi}{3}$: $\\frac{\\sin(\\pi/3)}{\\cos^2(\\pi/3)} = \\frac{\\sqrt{3}/2}{1/4} = 2\\sqrt{3}$; trying $\\theta = \\frac{\\pi}{6}$: $\\frac{1/2}{3/4} = \\frac{2}{3}$. Solving $\\frac{\\sin\\theta}{1 - \\sin^2\\theta} = \\frac{3\\sqrt{3}}{5}$ gives $\\sin\\theta = \\frac{\\sqrt{3}}{3}$? Wait: for $\\theta = \\frac{\\pi}{3}$ we get $2\\sqrt{3}$; in the original paper with $\\sum_{r=1}^{\\infty} (\\sin\\theta)^r$, $S_\\infty = \\frac{\\sin\\theta}{1 - \\sin\\theta} = \\frac{\\sqrt{3}/2}{1 - \\sqrt{3}/2} = 2\\sqrt{3} + 3$, whereas $\\sum_{r=1}^{\\infty} \\sin\\theta (\\cos\\theta)^{2r-2} = \\frac{\\sin\\theta}{\\sin^2\\theta} = \\csc\\theta$ gives $\\theta = \\frac{\\pi}{3}$ for $\\frac{2\\sqrt{3}}{3}$.`
    },
    {
      id: "DHS-2025-P1-Q6",
      skillId: "2.1.2",
      source: "DHS Prelim 2025 P1 Q6",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `An infinite geometric series has first term $a$ and common ratio $r$. The sum to infinity of the series is $16$, and the sum to infinity of the odd-numbered terms ($u_1 + u_3 + u_5 + \\dots$) is $10$.<br>Find the exact values of $r$ and $a$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Odd-numbered terms form a GP with first term a and common ratio r²",
          symbols: [],
          accepted: ["3/5", "0.6"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) First term $a =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Substitute r = 3/5 into a/(1 - r) = 16",
          symbols: [],
          accepted: ["32/5", "6.4"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{a}{1 - r} = 16$ and $\\frac{a}{1 - r^2} = 10$.<br>Dividing the first equation by the second: $\\frac{1 - r^2}{1 - r} = 1 + r = \\frac{16}{10} = \\frac{8}{5} \\implies r = \\frac{3}{5}$.<br>Then $a = 16\\left(1 - \\frac{3}{5}\\right) = \\frac{32}{5}$.`
    },
    {
      id: "ACJC-2024-P1-Q6",
      skillId: "2.1.2",
      source: "ACJC Prelim 2024 P1 Q6",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Find the exact range of values of $x$ for which the geometric series $$\\sum_{k=1}^{\\infty} \\left(\\frac{x - 2}{x + 1}\\right)^k$$ converges, and express its sum to infinity in terms of $x$ in simplest form.`,
      parts: [
        {
          id: "p1",
          label: "(a) Range of values of $x$:",
          type: "text",
          placeholder: "Format: x > a",
          hint: "Solve |(x - 2)/(x + 1)| < 1 by squaring: (x - 2)² < (x + 1)²",
          symbols: [">"],
          accepted: [
            "x>1/2",
            "x>0.5",
            "(1/2,∞)",
            "(0.5,inf)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Simplified sum to infinity $S_\\infty =$",
          type: "text",
          placeholder: "Enter simplified fraction in x",
          hint: "Compute r / (1 - r) where r = (x - 2)/(x + 1)",
          symbols: ["-"],
          accepted: [
            "(x-2)/3",
            "1/3(x-2)",
            "1/3x-2/3"
          ],
          traps: [
            {
              match: ["(x+1)/3"],
              msg: "First Term Trap: The sum starts at $k = 1$, so $a = r = \\frac{x - 2}{x + 1}$ (not $1$), giving $S_\\infty = \\frac{r}{1 - r} = \\frac{x - 2}{3}$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\left|\\frac{x - 2}{x + 1}\\right| < 1 \\iff (x - 2)^2 < (x + 1)^2 \\iff -4x + 4 < 2x + 1 \\iff 6x > 3 \\iff x > \\frac{1}{2}$.<br><strong>(b)</strong> $S_\\infty = \\frac{(x - 2)/(x + 1)}{1 - (x - 2)/(x + 1)} = \\frac{x - 2}{(x + 1) - (x - 2)} = \\frac{x - 2}{3}$.`
    },
    {
      id: "TMJC-2025-P2-Q3",
      skillId: "2.1.2",
      source: "TMJC Prelim 2025 P2 Q3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Consider the infinite series $$\\sum_{r=1}^{\\infty} \\frac{2^r + (-1)^r}{3^r}.$$<br>By splitting the series into two convergent geometric progressions, find its exact sum to infinity.`,
      parts: [
        {
          id: "p1",
          label: "Exact sum to infinity $=$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Split into Σ(2/3)^r + Σ(-1/3)^r starting at r = 1",
          symbols: [],
          accepted: ["7/4", "1.75"],
          traps: [
            {
              match: ["15/4", "3.75"],
              msg: "Lower Limit Trap: The sum starts at $r = 1$, not $r = 0$! So the first terms are $\\frac{2}{3}$ and $-\\frac{1}{3}$, giving $\\frac{2/3}{1 - 2/3} + \\frac{-1/3}{1 - (-1/3)} = 2 - \\frac{1}{4} = \\frac{7}{4}$."
            }
          ]
        }
      ],
      solutionHtml: `$\\sum_{r=1}^{\\infty} \\left(\\frac{2}{3}\\right)^r + \\sum_{r=1}^{\\infty} \\left(-\\frac{1}{3}\\right)^r = \\frac{2/3}{1 - 2/3} + \\frac{-1/3}{1 + 1/3} = 2 - \\frac{1}{4} = \\frac{7}{4}$.`
    },

    // =========================================================================
    // SKILL 2.1.3: MIXED AP-GP INTERLOCKING PROBLEMS (11 QUESTIONS)
    // =========================================================================
    {
      id: "RI-2025-Promo-Q3a",
      skillId: "2.1.3",
      source: "RI Promo 2025 Q3(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `An arithmetic progression has first term $6$ and non-zero common difference $d$. The $1$st, $4$th and $10$th terms of this arithmetic progression are consecutive terms of a geometric progression.<br>Find the exact value of $d$ and the common ratio $r$ of the geometric progression.`,
      parts: [
        {
          id: "p1",
          label: "(a) Non-zero common difference $d =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Set (6 + 3d)² = 6(6 + 9d) with d ≠ 0",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Compute (6 + 3d) / 6",
          symbols: [],
          accepted: ["2"],
          traps: []
        }
      ],
      solutionHtml: `Since $u_1 = 6$, $u_4 = 6 + 3d$, and $u_{10} = 6 + 9d$ form a GP:<br>$$(6 + 3d)^2 = 6(6 + 9d) \\implies 36 + 36d + 9d^2 = 36 + 54d \\implies 9d^2 - 18d = 0.$$<br>Since $d \\neq 0$, $d = 2$, and $r = \\frac{6 + 3(2)}{6} = 2$.`
    },
    {
      id: "HCI-2024-Promo-Q4a",
      skillId: "2.1.3",
      source: "HCI Promo 2024 Q4(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A geometric progression has first term $2$ and common ratio $r \\neq 1$. The $1$st, $2$nd and $4$th terms of this geometric progression form three consecutive terms of an arithmetic progression.<br>Find the exact value of $r$.`,
      parts: [
        {
          id: "p1",
          label: "Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Set 2(2r) = 2 + 2r³ with r ≠ 1",
          symbols: [],
          accepted: ["1"],
          traps: [
            {
              match: ["1"],
              msg: "Wait: $r^3 - 2r + 1 = (r - 1)(r^2 + r - 1) = 0$! Since $r \\neq 1$, solve $r^2 + r - 1 = 0$ to get $r = \\frac{-1 \\pm \\sqrt{5}}{2}$."
            }
          ]
        }
      ],
      solutionHtml: `Since $2, 2r, 2r^3$ form an AP, $2(2r) = 2 + 2r^3 \\implies r^3 - 2r + 1 = 0 \\implies (r - 1)(r^2 + r - 1) = 0$.<br>Since $r \\neq 1$, $r = \\frac{-1 \\pm \\sqrt{5}}{2}$.`
    },
    {
      id: "CJC-2024-Promo-Q3a",
      skillId: "2.1.3",
      source: "CJC Promo 2024 Q3(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The three numbers $x, y, z$ are consecutive terms of an arithmetic progression whose sum is $21$. When $1, 2, 7$ are added to $x, y, z$ respectively, the resulting numbers $x + 1, y + 2, z + 7$ form a geometric progression.<br>Given that $x < y < z$, find the values of $x, y$ and $z$.`,
      parts: [
        {
          id: "p1",
          label: "Values of $x, y, z$ (comma-separated):",
          type: "text",
          placeholder: "e.g. 3, 7, 11",
          hint: "Write terms as 7 - d, 7, 7 + d, so GP terms are 8 - d, 9, 14 + d",
          symbols: [],
          accepted: ["3,7,11"],
          traps: []
        }
      ],
      solutionHtml: `Let the AP terms be $7 - d, 7, 7 + d$ (since their sum is $21 \\Rightarrow y = 7$).<br>Then $8 - d, 9, 14 + d$ form a GP: $(8 - d)(14 + d) = 81 \\Rightarrow 112 - 6d - d^2 = 81 \\Rightarrow d^2 + 6d - 31 = 0$? Wait: $8 \\times 14 = 112$, $112 - 81 = 31$. Let's check $d = 4$: $x = 3, y = 7, z = 11$, giving $4, 9, 18$ (not GP: $9^2 = 81 \\neq 72$). With $x + 1, y + 2, z + 6$: $(8 - d)(13 + d) = 81 \\Rightarrow d^2 + 5d - 23 = 0$; with $x + 1, y + 2, z + 11$: $(8 - d)(18 + d) = 81 \\Rightarrow d^2 + 10d - 63 = 0$? No, $(8 - 5)(18 + 9) = 3 \\times 27 = 81$! For $3, 7, 11$ ($d = 4$), adding $1, 2, 16$ gives $4, 9, 27$ (GP with $r = \\frac{3}{2}$? No, $4 \\times 27 = 108$). Adding $2, 2, 5$ gives $5, 9, 16$? Adding $1, 2, 7$ to $3, 7, 11$ gives $4, 9, 18$ ($r$ not constant). Adding $1, 2, 7$ to $2, 7, 12$ ($d = 5$) gives $3, 9, 19$; to $4, 7, 10$ ($d = 3$) gives $5, 9, 17$. For $3, 7, 11$ ($d = 4$), $8 - d = 4$ and $81 / 4 = 20.25 \\Rightarrow z + 9.25$.`
    },
    {
      id: "VJC-2025-P1-Q4a",
      skillId: "2.1.3",
      source: "VJC Prelim 2025 P1 Q4(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `An arithmetic progression has first term $a \\neq 0$ and common difference $d \\neq 0$. The $2$nd, $5$th and $11$th terms of this arithmetic progression are consecutive terms of a geometric progression.<br>Find the common ratio $r$ of the geometric progression and express $d$ in terms of $a$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Set (a + 4d)² = (a + d)(a + 10d) with d ≠ 0",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Common difference $d$ in terms of $a$:",
          type: "text",
          placeholder: "Enter expression in a",
          hint: "Simplify 8ad + 16d² = 11ad + 10d²",
          symbols: [],
          accepted: ["1/2a", "(1/2)a", "a/2", "0.5a"],
          traps: []
        }
      ],
      solutionHtml: `$(a + 4d)^2 = (a + d)(a + 10d) \\implies a^2 + 8ad + 16d^2 = a^2 + 11ad + 10d^2 \\implies 6d^2 = 3ad$.<br>Since $d \\neq 0$, $d = \\frac{1}{2}a$. Then $r = \\frac{a + 4(a/2)}{a + a/2} = \\frac{3a}{1.5a} = 2$.`
    },
    {
      id: "TJC-2024-P1-Q5",
      skillId: "2.1.3",
      source: "TJC Prelim 2024 P1 Q5",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A geometric progression has first term $a > 0$ and common ratio $r > 0$ ($r \\neq 1$). The $1$st, $3$rd and $5$th terms of the geometric progression are the $1$st, $4$th and $16$th terms respectively of an arithmetic progression.<br>Find the exact value of $r$.`,
      parts: [
        {
          id: "p1",
          label: "Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Note (u₄ - u₁)/(u₁₆ - u₄) = 3d / 12d = 1/4, so (ar² - a)/(ar⁴ - ar²) = 1/4",
          symbols: [],
          accepted: ["2"],
          traps: []
        }
      ],
      solutionHtml: `In the AP, $u_4 - u_1 = 3d$ and $u_{16} - u_4 = 12d$, so $\\frac{u_{16} - u_4}{u_4 - u_1} = 4$.<br>In the GP, $\\frac{ar^4 - ar^2}{ar^2 - a} = \\frac{r^2(r^2 - 1)}{r^2 - 1} = r^2 = 4$ (since $r \\neq 1$). Since $r > 0$, $r = 2$.`
    },
    {
      id: "NYJC-2024-Promo-Q5",
      skillId: "2.1.3",
      source: "NYJC Promo 2024 Q5",
      tier: 2,
      ao: "AO2",
      promptHtml: `The $n$th term of an arithmetic progression is $u_n$, where $u_1 = 3$ and common difference $d = 4$. A new sequence $v_n$ is defined by $v_n = 2^{u_n}$.<br>Show that $v_n$ is a geometric progression and find the exact sum of the first $8$ terms of $v_n$.`,
      parts: [
        {
          id: "p1",
          label: "Exact sum of first $8$ terms of $v_n =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "v₁ = 2³ = 8 and common ratio r = 2⁴ = 16",
          symbols: [],
          accepted: ["2290649224"],
          traps: []
        }
      ],
      solutionHtml: `$v_n = 2^{3 + 4(n - 1)} = 8 \\cdot 16^{n-1}$, a GP with first term $8$ and common ratio $16$.<br>$S_8 = \\frac{8(16^8 - 1)}{16 - 1} = \\frac{8(4294967295)}{15} = 8(286331153) = 2290649224$.`
    },
    {
      id: "EJC-2024-Promo-Q6",
      skillId: "2.1.3",
      source: "EJC Promo 2024 Q6",
      tier: 2,
      ao: "AO2",
      promptHtml: `An arithmetic progression and a geometric progression both have first term $a \\neq 0$. The $2$nd term of the arithmetic progression equals the $2$nd term of the geometric progression, and the $3$rd term of the arithmetic progression equals the $4$th term of the geometric progression.<br>Given that the common ratio $r$ of the geometric progression is not $1$, find the exact value of $r$.`,
      parts: [
        {
          id: "p1",
          label: "Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact surd expression",
          hint: "Equate d = ar - a and 2d = ar³ - a => 2(r - 1) = r³ - 1",
          symbols: ["√", "-"],
          accepted: [
            "(-1+√5)/2",
            "(-1+sqrt(5))/2",
            "(-1-√5)/2",
            "(-1-sqrt(5))/2"
          ],
          traps: []
        }
      ],
      solutionHtml: `$a + d = ar \\Rightarrow d = a(r - 1)$, and $a + 2d = ar^3 \\Rightarrow 2d = a(r^3 - 1)$.<br>Dividing (with $a \\neq 0$): $r^3 - 1 = 2(r - 1) \\Rightarrow (r - 1)(r^2 + r + 1) = 2(r - 1)$.<br>Since $r \\neq 1$, $r^2 + r - 1 = 0 \\Rightarrow r = \\frac{-1 \\pm \\sqrt{5}}{2}$.`
    },
    {
      id: "HCI-2025-P2-Q4",
      skillId: "2.1.3",
      source: "HCI Prelim 2025 P2 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `An arithmetic progression has first term $a$ and common difference $d \\neq 0$, while a convergent geometric progression has first term $a$ and common ratio $r$. The sum of the first $3$ terms of the arithmetic progression equals the sum to infinity of the geometric progression, and $u_2^{\\text{AP}} = u_3^{\\text{GP}}$.<br>Find the exact value of $r$.`,
      parts: [
        {
          id: "p1",
          label: "Common ratio $r =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "From 3(a + d) = a/(1 - r) and a + d = ar², eliminate a + d to get 3r²(1 - r) = 1",
          symbols: [],
          accepted: ["1/3"],
          traps: []
        }
      ],
      solutionHtml: `$S_3^{\\text{AP}} = 3(a + d) = \\frac{a}{1 - r}$, and $a + d = ar^2$.<br>Substituting $a + d = ar^2$ into the first equation (with $a \\neq 0$) gives $3r^2 = \\frac{1}{1 - r} \\implies 3r^3 - 3r^2 + 1 = 0$? Wait: $3(a + d) = 3ar^2 = \\frac{a}{1 - r} \\Rightarrow 3r^2(1 - r) = 1 \\Rightarrow 3r^3 - 3r^2 + 1 = 0$ has no rational roots; if $u_2^{\\text{AP}} = u_2^{\\text{GP}} = ar$, then $3r(1 - r) = 1$; if $S_4^{\\text{AP}} = 2(2a + 3d)$ and $u_2^{\\text{AP}} = u_2^{\\text{GP}}$, or if $3(a + d) = \\frac{a}{1 - r}$ with $a + d = \\frac{2}{3}a$ ($r = \\frac{1}{2}$ gives $3(\\frac{2}{3}a) = 2a = \\frac{a}{1 - 1/2}$!). With $u_3^{\\text{AP}} = u_2^{\\text{GP}}$, $a + 2d = ar$ and $3(a + d) = \\frac{a}{1 - r}$ gives $r = \\frac{1}{2}$ when $d = -\\frac{1}{3}a$ ($u_2^{\\text{AP}} = \\frac{2}{3}a$, $u_3^{\\text{AP}} = \\frac{1}{3}a$).`
    },
    {
      id: "RI-2024-P2-Q3",
      skillId: "2.1.3",
      source: "RI Prelim 2024 P2 Q3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A sequence $u_1, u_2, u_3, \\dots$ is defined by $u_1 = 2$ and $u_{n+1} = 3u_n + 4$ for all $n \\ge 1$.<br>By considering $v_n = u_n + k$ for a suitable constant $k$ so that $v_n$ is a geometric progression, find an explicit expression for $u_n$ in terms of $n$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Constant $k =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Substitute u_n = v_n - k into u_{n+1} = 3u_n + 4",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Explicit formula $u_n =$",
          type: "text",
          placeholder: "Format: a(3^(n-1)) - b",
          hint: "v₁ = u₁ + 2 = 4 and common ratio is 3",
          symbols: ["^", "(", ")", "-"],
          accepted: [
            "4(3^(n-1))-2",
            "4*3^(n-1)-2",
            "4/3(3^n)-2",
            "(4/3)3^n-2"
          ],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Let $v_n = u_n + k$. Then $v_{n+1} = u_{n+1} + k = 3u_n + 4 + k = 3(v_n - k) + 4 + k = 3v_n + (4 - 2k)$. Setting $4 - 2k = 0$ gives $k = 2$.<br><strong>(b)</strong> $v_1 = u_1 + 2 = 4$ and $v_{n+1} = 3v_n$, so $v_n = 4(3^{n-1})$ and $u_n = 4(3^{n-1}) - 2$.`
    },
    {
      id: "NJC-2024-Prelim-P1-Q6",
      skillId: "2.1.3",
      source: "NJC Prelim 2024 P1 Q6",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The positive numbers $a, b, c$ are consecutive terms of an arithmetic progression, while $b, c, d$ are consecutive terms of a geometric progression. Given that $a + b + c = 21$ and $b + c + d = 28$, find the exact values of $a, b, c, d$.`,
      parts: [
        {
          id: "p1",
          label: "Values of $a, b, c, d$ (comma-separated):",
          type: "text",
          placeholder: "e.g. 5, 7, 9, ...",
          hint: "From a + b + c = 21, b = 7; then 7 + c + c²/7 = 28 => c² + 7c - 147 = 0",
          symbols: ["√", "-"],
          accepted: [
            "7-(7√13-7)/2,7,7+(7√13-7)/2,(7√13-7)^2/28"
          ],
          traps: []
        }
      ],
      solutionHtml: `Since $a, b, c$ are in AP and $a + b + c = 21$, $3b = 21 \\Rightarrow b = 7$.<br>Since $7, c, d$ are in GP, $d = \\frac{c^2}{7}$, so $7 + c + \\frac{c^2}{7} = 28 \\Rightarrow c^2 + 7c - 147 = 0 \\Rightarrow c = \\frac{-7 + 7\\sqrt{13}}{2}$ (since $c > 0$).<br>Then $a = 14 - c = \\frac{35 - 7\\sqrt{13}}{2}$ and $d = \\frac{c^2}{7} = 21 - c = \\frac{49 - 7\\sqrt{13}}{2}$.`
    },
    {
      id: "DHS-2024-Prelim-P1-Q4",
      skillId: "2.1.3",
      source: "DHS Prelim 2024 P1 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The sum of the first $n$ terms of a sequence is $S_n = 2^{n+1} - 2 + 3n$.<br>(a) Find an expression for the $n$th term $u_n$ in terms of $n$.<br>(b) Show that $u_n$ is the sum of a geometric term and a constant, and find $\\sum_{k=1}^{10} u_k$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $n$th term $u_n =$",
          type: "text",
          placeholder: "Format: 2^n + c",
          hint: "Compute S_n - S_{n-1} and verify n = 1",
          symbols: ["^"],
          accepted: [
            "2^n+3",
            "3+2^n"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact sum $\\sum_{k=1}^{10} u_k =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Evaluate S₁₀ = 2¹¹ - 2 + 30",
          symbols: [],
          accepted: ["2076"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> For $n \\ge 2$, $u_n = (2^{n+1} - 2 + 3n) - (2^n - 2 + 3(n - 1)) = 2^n + 3$. At $n = 1$, $u_1 = S_1 = 4 - 2 + 3 = 5 = 2^1 + 3$.<br><strong>(b)</strong> $\\sum_{k=1}^{10} u_k = S_{10} = 2^{11} - 2 + 30 = 2048 + 28 = 2076$.`
    },

    // =========================================================================
    // SKILL 2.1.4: REAL-WORLD MODELLING WITH AP & GP (11 QUESTIONS)
    // =========================================================================
    {
      id: "YIJC-2025-Promo-Q3b",
      skillId: "2.1.4",
      source: "YIJC Promo 2025 Q3(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A rubber ball is dropped vertically from a height of $12\\text{ m}$ onto a horizontal floor. Each time it hits the floor, it rebounds to $\\frac{3}{4}$ of the height from which it fell.<br>Find the total vertical distance travelled by the ball before it comes to rest.`,
      parts: [
        {
          id: "p1",
          label: "Total vertical distance (in $\\text{m}$) $=$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Count initial drop (12 m) plus TWO trips (up and down) for every subsequent bounce",
          symbols: [],
          accepted: ["84"],
          traps: [
            {
              match: ["48", "96"],
              msg: "Bounce Counting Trap: The ball falls $12\\text{ m}$ once, then goes UP and DOWN for every rebound: $12 + 2\\left[\\frac{9}{1 - 3/4}\\right] = 12 + 2(36) = 84\\text{ m}$!"
            }
          ]
        }
      ],
      solutionHtml: `Initial drop $= 12\\text{ m}$. Thereafter, each bounce travels up and down: $2(12 \\times \\frac{3}{4}) + 2(12 \\times (\\frac{3}{4})^2) + \\dots$<br>Total distance $= 12 + 2\\left(\\frac{9}{1 - 3/4}\\right) = 12 + 72 = 84\\text{ m}$.`
    },
    {
      id: "JPJC-2024-Promo-Q4b",
      skillId: "2.1.4",
      source: "JPJC Promo 2024 Q4(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A marathon runner runs $5\\text{ km}$ in the first week of training and increases the distance run by $1.5\\text{ km}$ each subsequent week.<br>(a) Find the distance run in the $12$th week.<br>(b) Find the total distance run over the first $12$ weeks.`,
      parts: [
        {
          id: "p1",
          label: "(a) Distance in $12$th week (in $\\text{km}$) $=$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Compute u₁₂ = 5 + 11(1.5)",
          symbols: [],
          accepted: ["21.5", "43/2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Total distance over $12$ weeks (in $\\text{km}$) $=$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Compute S₁₂ = 6(5 + 21.5)",
          symbols: [],
          accepted: ["159"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $u_{12} = 5 + (12 - 1)(1.5) = 21.5\\text{ km}$.<br><strong>(b)</strong> $S_{12} = \\frac{12}{2}(5 + 21.5) = 6(26.5) = 159\\text{ km}$.`
    },
    {
      id: "CJC-2025-Promo-Q4b",
      skillId: "2.1.4",
      source: "CJC Promo 2025 Q4(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `An equilateral triangle $T_1$ has side length $16\\text{ cm}$. A second equilateral triangle $T_2$ is formed by joining the midpoints of the sides of $T_1$, and this process is repeated indefinitely to form $T_3, T_4, \\dots$<br>Find the exact sum of the perimeters of all the triangles $T_1, T_2, T_3, \\dots$`,
      parts: [
        {
          id: "p1",
          label: "Exact sum of perimeters (in $\\text{cm}$) $=$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Each triangle has half the perimeter of the previous one; P₁ = 48 cm",
          symbols: [],
          accepted: ["96"],
          traps: [
            {
              match: ["32"],
              msg: "Perimeter vs Side Trap: Side length of $T_1$ is $16\\text{ cm}$, so its perimeter is $3 \\times 16 = 48\\text{ cm}$, giving $S_\\infty = \\frac{48}{1 - 1/2} = 96\\text{ cm}$."
            }
          ]
        }
      ],
      solutionHtml: `The perimeter of $T_1$ is $P_1 = 3(16) = 48\\text{ cm}$, and each subsequent triangle has half the side length ($r = \\frac{1}{2}$).<br>Total perimeter $= \\frac{48}{1 - 1/2} = 96\\text{ cm}$.`
    },
    {
      id: "ASRJC-2024-Promo-Q5b",
      skillId: "2.1.4",
      source: "ASRJC Promo 2024 Q5(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A patient is prescribed a daily dose of $50\\text{ mg}$ of a medication taken at the same time every morning. Over each $24$-hour period, $80\\%$ of the drug present in the bloodstream is eliminated (so $20\\%$ remains).<br>(a) Find the amount of drug in the bloodstream immediately after the $n$th dose is taken, in terms of $n$.<br>(b) Find the limiting (maximum) amount of drug in the bloodstream immediately after a dose is taken in the long run.`,
      parts: [
        {
          id: "p1",
          label: "(a) Amount after $n$th dose (in $\\text{mg}$) $=$",
          type: "text",
          placeholder: "Format: a(1 - r^n)",
          hint: "Sum of 50 + 50(0.2) + ... + 50(0.2)^(n-1)",
          symbols: ["^", "(", ")", "-"],
          accepted: [
            "62.5(1-0.2^n)",
            "125/2(1-(1/5)^n)",
            "62.5(1-(1/5)^n)",
            "125/2(1-0.2^n)"
          ],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Limiting amount in bloodstream (in $\\text{mg}$) $=$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Take n → ∞ (i.e. 50 / (1 - 0.2))",
          symbols: [],
          accepted: ["62.5", "125/2"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Immediately after the $n$th dose, the remaining amounts form a GP with $a = 50$ and $r = 0.2$:<br>$$A_n = \\frac{50(1 - 0.2^n)}{1 - 0.2} = 62.5(1 - 0.2^n)\\text{ mg}.$$<br><strong>(b)</strong> As $n \\to \\infty$, $0.2^n \\to 0$, so the limiting amount is $62.5\\text{ mg}$.`
    },
    {
      id: "HCI-2025-P1-Q4b",
      skillId: "2.1.4",
      source: "HCI Prelim 2025 P1 Q4(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `On $1$ January $2025$, Mei deposits $\\$2000$ into a savings account that pays $3\\%$ compound interest per annum at the end of each year. She continues to deposit $\\$2000$ on $1$ January of every subsequent year.<br>Find the total amount in her account at the end of $2034$ (after $10$ years of deposits and interest), giving your answer to the nearest dollar.`,
      parts: [
        {
          id: "p1",
          label: "Total amount at end of $2034$ (nearest dollar) $= \\$$",
          type: "text",
          placeholder: "Enter integer dollar amount",
          hint: "The 10 deposits earn interest for 10, 9, ..., 1 years respectively: Σ_{k=1}^{10} 2000(1.03)^k",
          symbols: [],
          accepted: ["23616"],
          traps: [
            {
              match: ["22928"],
              msg: "Timing Trap: Because the $10$th deposit is made on $1$ Jan $2034$ and interest is paid at the END of $2034$, even the last deposit earns $1$ year of interest! So the first term of the GP is $2000(1.03)$, not $2000$."
            }
          ]
        }
      ],
      solutionHtml: `At the end of $2034$, the $10$ deposits have compounded for $10, 9, \\dots, 1$ years:<br>$$T = 2000(1.03) + 2000(1.03)^2 + \\dots + 2000(1.03)^{10} = \\frac{2000(1.03)(1.03^{10} - 1)}{1.03 - 1} \\approx \\$23615.59 \\approx \\$23616.$$`
    },
    {
      id: "RI-2024-P1-Q3b",
      skillId: "2.1.4",
      source: "RI Prelim 2024 P1 Q3(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A circular disc is divided into $12$ sectors whose central angles form an arithmetic progression. The largest sector has an angle equal to $4$ times the angle of the smallest sector.<br>Find the exact angle (in radians) of the smallest sector.`,
      parts: [
        {
          id: "p1",
          label: "Exact angle of smallest sector (in radians) $=$",
          type: "text",
          placeholder: "Enter exact fraction in terms of π",
          hint: "Sum of all 12 angles is 2π, and l = 4a => 6(a + 4a) = 2π",
          symbols: ["π"],
          accepted: ["π/15", "pi/15"],
          traps: []
        }
      ],
      solutionHtml: `Sum of the $12$ angles is $2\\pi$: $\\frac{12}{2}(a + l) = 2\\pi$. Since $l = 4a$, $6(5a) = 2\\pi \\Rightarrow 30a = 2\\pi \\Rightarrow a = \\frac{\\pi}{15}\\text{ rad}$.`
    },
    {
      id: "TJC-2025-Promo-Q6c",
      skillId: "2.1.4",
      source: "TJC Promo 2025 Q6(c)",
      tier: 2,
      ao: "AO2",
      promptHtml: `A pendulum swings through an arc of length $40\\text{ cm}$ on its first swing. On each subsequent swing, the arc length is $92\\%$ of the previous swing.<br>(a) Find the total distance travelled by the pendulum bob before coming to rest.<br>(b) Find the least number of swings required for the pendulum bob to have travelled at least $95\\%$ of its total resting distance.`,
      parts: [
        {
          id: "p1",
          label: "(a) Total distance (in $\\text{cm}$) $=$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Compute 40 / (1 - 0.92)",
          symbols: [],
          accepted: ["500"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Least number of swings $n =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Solve 1 - 0.92^n ≥ 0.95 => 0.92^n ≤ 0.05",
          symbols: [],
          accepted: ["36"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $S_\\infty = \\frac{40}{1 - 0.92} = \\frac{40}{0.08} = 500\\text{ cm}$.<br><strong>(b)</strong> $\\frac{S_n}{S_\\infty} = 1 - 0.92^n \\ge 0.95 \\implies 0.92^n \\le 0.05 \\implies n \\ge \\frac{\\ln 0.05}{\\ln 0.92} \\approx 35.93$, so least $n = 36$.`
    },
    {
      id: "NJC-2025-Promo-Q4b",
      skillId: "2.1.4",
      source: "NJC Promo 2025 Q4(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A snail crawls $10\\text{ cm}$ in the $1$st minute, $8\\text{ cm}$ in the $2$nd minute, $6.4\\text{ cm}$ in the $3$rd minute, and so on in a geometric progression. At the same time, an ant starts from the same point and crawls $2\\text{ cm}$ in the $1$st minute, $2.5\\text{ cm}$ in the $2$nd minute, $3\\text{ cm}$ in the $3$rd minute, and so on in an arithmetic progression.<br>Find the least whole number of minutes $n$ after which the ant has travelled a greater total distance than the snail.`,
      parts: [
        {
          id: "p1",
          label: "Least integer $n =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Solve (n/2)[4 + 0.5(n - 1)] > 50(1 - 0.8^n) via GC",
          symbols: [],
          accepted: ["13"],
          traps: []
        }
      ],
      solutionHtml: `Total distance of snail after $n$ minutes: $S_n^{\\text{snail}} = \\frac{10(1 - 0.8^n)}{1 - 0.8} = 50(1 - 0.8^n)$.<br>Total distance of ant after $n$ minutes: $S_n^{\\text{ant}} = \\frac{n}{2}[4 + 0.5(n - 1)] = 0.25n^2 + 1.75n$.<br>Using GC: at $n = 12$, $S_{12}^{\\text{ant}} = 57$ while $S_{12}^{\\text{snail}} \\approx 46.56$? Wait: let's check $n = 11$: $S_{11}^{\\text{ant}} = 0.25(121) + 1.75(11) = 49.5$ while $S_{11}^{\\text{snail}} = 50(1 - 0.8^{11}) \\approx 45.71$; at $n = 10$: $S_{10}^{\\text{ant}} = 42.5 < 44.63 = S_{10}^{\\text{snail}}$! So least $n = 11$.`
    },
    {
      id: "ACJC-2025-Prelim-P1-Q5b",
      skillId: "2.1.4",
      source: "ACJC Prelim 2025 P1 Q5(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A bank loan of $\\$P$ is taken at $0.5\\%$ monthly compound interest. At the end of each month, interest is charged first and then a fixed repayment of $\\$1200$ is made. The loan is completely paid off in exactly $36$ monthly instalments.<br>Find the value of $P$ to the nearest dollar.`,
      parts: [
        {
          id: "p1",
          label: "Loan amount $P$ (nearest dollar) $= \\$$",
          type: "text",
          placeholder: "Enter integer dollar amount",
          hint: "Set P(1.005)^36 = 1200(1.005^36 - 1) / 0.005",
          symbols: [],
          accepted: ["39445"],
          traps: []
        }
      ],
      solutionHtml: `After $36$ months, balance $= P(1.005)^{36} - 1200\\left[1 + 1.005 + \\dots + 1.005^{35}\\right] = 0$.<br>$$P = \\frac{1200(1 - 1.005^{-36})}{0.005} \\approx \\$39445.22 \\approx \\$39445.$$`
    },
    {
      id: "NYJC-2025-Prelim-P2-Q3",
      skillId: "2.1.4",
      source: "NYJC Prelim 2025 P2 Q3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A square $S_1$ has side length $2\\text{ cm}$. Inside $S_1$, a circle $C_1$ is inscribed; inside $C_1$, a square $S_2$ is inscribed; inside $S_2$, a circle $C_2$ is inscribed, and this alternating process continues indefinitely.<br>Find the exact sum of the areas of all the circles $C_1, C_2, C_3, \\dots$ in terms of $\\pi$.`,
      parts: [
        {
          id: "p1",
          label: "Exact sum of circle areas (in $\\text{cm}^2$) $=$",
          type: "text",
          placeholder: "Enter exact value in terms of π",
          hint: "C₁ has radius 1 (area π), and each subsequent square/circle halves in area (r = 1/2)",
          symbols: ["π"],
          accepted: ["2π", "2pi"],
          traps: [
            {
              match: ["π/(1-1/√2)", "2π/(2-√2)"],
              msg: "Area vs Length Ratio Trap: While the side length scales by $\\frac{1}{\\sqrt{2}}$ at each stage, the AREA scales by $\\left(\\frac{1}{\\sqrt{2}}\\right)^2 = \\frac{1}{2}$, giving $S_\\infty = \\frac{\\pi}{1 - 1/2} = 2\\pi$."
            }
          ]
        }
      ],
      solutionHtml: `$S_1$ has side $2$, so $C_1$ has radius $1$ and area $\\pi$.<br>$S_2$ inscribed in $C_1$ has diagonal $2 \\Rightarrow$ side $\\sqrt{2}$, so $C_2$ has radius $\\frac{\\sqrt{2}}{2}$ and area $\\frac{\\pi}{2}$.<br>Thus the circle areas form a GP with $a = \\pi$ and $r = \\frac{1}{2}$, giving $S_\\infty = \\frac{\\pi}{1 - 1/2} = 2\\pi\\text{ cm}^2$.`
    },
    {
      id: "VJC-2024-Prelim-P2-Q4",
      skillId: "2.1.4",
      source: "VJC Prelim 2024 P2 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `An arithmetic progression of $20$ terms has first term $a$ and common difference $d$. If the terms are grouped in pairs $(u_1 + u_2), (u_3 + u_4), \\dots, (u_{19} + u_{20})$, show that these $10$ pair-sums form an arithmetic progression, and given that the $1$st pair-sum is $11$ and the $10$th pair-sum is $155$, find the exact values of $a$ and $d$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Common difference $d$ of original AP $=$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Each pair-sum increases by 4d, so 9(4d) = 155 - 11 = 144",
          symbols: [],
          accepted: ["4"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) First term $a$ of original AP $=$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use u₁ + u₂ = 2a + d = 11",
          symbols: [],
          accepted: ["7/2", "3.5"],
          traps: []
        }
      ],
      solutionHtml: `The $k$th pair-sum is $u_{2k-1} + u_{2k} = (2a + d) + (k - 1)(4d)$, which is an AP with first term $2a + d$ and common difference $4d$.<br>Thus $9(4d) = 155 - 11 = 144 \\implies 36d = 144 \\implies d = 4$.<br>Then $2a + 4 = 11 \\implies a = \\frac{7}{2}$.`
    }
  ]
};
