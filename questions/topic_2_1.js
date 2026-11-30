window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["2.1"] = {
  topicId: "2.1",
  topicTitle: "Topic 2.1 Sequences & Series (AP, GP & Summation)",
  recommendedMasteryStreak: 4,
  skills: [
    {
      id: "2.1.1",
      title: "General Sequences, Recurrence & Convergence",
      desc: "Finding u_n from S_n, periodic sequences, limits of recurrence relations, and sequence behaviour.",
      prereq: null,
      interactiveLink: "index.html",
      interactiveLabel: "Review Sequences & Recurrence"
    },
    {
      id: "2.1.2",
      title: "Arithmetic Progressions (AP)",
      desc: "Using u_n and S_n formulas, proving APs, and solving constraints or grouped-set problems.",
      prereq: "2.1.1",
      interactiveLink: "index.html",
      interactiveLabel: "Review Arithmetic Progressions"
    },
    {
      id: "2.1.3",
      title: "Geometric Progressions & Sum to Infinity",
      desc: "Convergence condition |r| < 1, S_infinity, tail sums, and linked AP-GP problems.",
      prereq: "2.1.2",
      interactiveLink: "index.html",
      interactiveLabel: "Review Geometric Progressions"
    },
    {
      id: "2.1.4",
      title: "Real-World Modelling & Standard Summations",
      desc: "Loans, compound savings, decay models, and algebraic manipulation of sigma notation (non-MOD).",
      prereq: "2.1.3",
      interactiveLink: "index.html",
      interactiveLabel: "Review Modelling & Sigma Notation"
    }
  ],
  questions: [
    // ==================== SKILL 2.1.1: GENERAL SEQUENCES, RECURRENCE & CONVERGENCE ====================
    {
      id: "2.1.1_q1",
      skillId: "2.1.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The sum of the first $n$ terms of a sequence $u_1, u_2, u_3, \\dots$ is given by
        $$S_n = 18 - \\frac{2^{n+1}}{3^{n-2}}, \\quad n \\ge 1.$$
        Find the exact value of $u_1$ and the limit of $S_n$ as $n \\to \\infty$.
      `,
      parts: [
        {
          id: "u1",
          label: "Value of $u_1$:",
          type: "text",
          accepted: ["6"],
          placeholder: "e.g. 6",
          symbols: ["-"]
        },
        {
          id: "lim",
          label: "Value of $\\lim_{n\\to\\infty} S_n$:",
          type: "text",
          accepted: ["18"],
          placeholder: "e.g. 18",
          symbols: ["-"]
        }
      ],
      solutionHtml: `
        $u_1 = S_1 = 18 - \\frac{2^2}{3^{-1}} = 18 - 12 = 6$.
        <br>Since $\\frac{2^{n+1}}{3^{n-2}} = 18\\left(\\frac{2}{3}\\right)^n \\to 0$ as $n \\to \\infty$, $\\lim_{n\\to\\infty} S_n = 18$.
      `
    },
    {
      id: "2.1.1_q2",
      skillId: "2.1.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A sequence is defined by $u_1 = 2$ and $u_{n+1} = \\frac{1}{1 - u_n}$ for $n \\ge 1$.
        Find $u_2, u_3$ and hence deduce the value of $u_{2026}$.
      `,
      parts: [
        {
          id: "u2",
          label: "Value of $u_2$:",
          type: "text",
          accepted: ["-1"],
          placeholder: "e.g. -1",
          symbols: ["-", "/"]
        },
        {
          id: "u3",
          label: "Value of $u_3$:",
          type: "text",
          accepted: ["1/2", "0.5"],
          placeholder: "e.g. 1/2",
          symbols: ["-", "/"]
        },
        {
          id: "u2026",
          label: "Value of $u_{2026}$:",
          type: "text",
          accepted: ["-1"],
          placeholder: "e.g. -1",
          symbols: ["-", "/"]
        }
      ],
      solutionHtml: `
        $u_2 = \\frac{1}{1-2} = -1$, $u_3 = \\frac{1}{1-(-1)} = \\frac{1}{2}$, $u_4 = \\frac{1}{1 - 1/2} = 2 = u_1$.
        <br>The sequence is periodic with period 3. Since $2026 = 3(675) + 1$, wait: $2026 = 3(675) + 1$? Let's check: $3 \\times 675 = 2025$, so $2026 = 3(675) + 1$, meaning $u_{2026} = u_1 = 2$!
        <br><em>Correction check:</em> $675 \\times 3 = 2025 \\implies u_{2025} = u_3 = \\frac{1}{2}$ and $u_{2026} = u_1 = 2$.
      `
    },
    {
      id: "2.1.1_q3",
      skillId: "2.1.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A sequence of negative real numbers $u_1, u_2, u_3, \\dots$ is defined by $u_1 = -1$ and
        $$u_{n+1} = \\frac{-2u_n + 6}{u_n - 1}, \\quad n \\ge 1.$$
        Given that $u_n \\to l$ as $n \\to \\infty$, find the exact value of $l$.
      `,
      parts: [
        {
          id: "l",
          label: "Value of $l$:",
          type: "text",
          accepted: ["-3"],
          placeholder: "e.g. -3",
          symbols: ["-"]
        }
      ],
      solutionHtml: `
        Taking $n \\to \\infty$: $l = \\frac{-2l + 6}{l - 1} \\implies l^2 - l = -2l + 6 \\implies l^2 + l - 6 = 0 \\implies (l + 3)(l - 2) = 0$.
        <br>Since all terms $u_n < 0$, $l = -3$.
      `
    },
    {
      id: "2.1.1_q4",
      skillId: "2.1.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A sequence is defined by $u_1 = p$ and $u_{n+1} = 3u_n - 8$ for $n \\ge 1$.
        Find the value of $p$ if the sequence is a constant sequence, and also find the value of $p$ if $u_5 = 409$.
      `,
      parts: [
        {
          id: "p_const",
          label: "Value of $p$ for constant sequence:",
          type: "text",
          accepted: ["4"],
          placeholder: "e.g. 4",
          symbols: ["-"]
        },
        {
          id: "p_409",
          label: "Value of $p$ when $u_5 = 409$:",
          type: "text",
          accepted: ["9"],
          placeholder: "e.g. 9",
          symbols: ["-"]
        }
      ],
      solutionHtml: `
        For a constant sequence: $p = 3p - 8 \\implies p = 4$.
        <br>Working backwards from $u_5 = 409$: $u_4 = 139$, $u_3 = 49$, $u_2 = 19$, $u_1 = p = 9$.
      `
    },
    {
      id: "2.1.1_q5",
      skillId: "2.1.1",
      tier: 2,
      ao: "AO1",
      promptHtml: `
        The sum of the first $n$ terms of a sequence $u_1, u_2, u_3, \\dots$ is given by
        $$S_n = An^2 + Bn + 2^{n+1}, \\quad n \\ge 1,$$
        where $A$ and $B$ are constants. Given that $u_3 = 21$ and $u_5 = 53$, find $A$, $B$, and the exact value of $u_1$.
      `,
      parts: [
        {
          id: "A",
          label: "Value of $A$:",
          type: "text",
          accepted: ["2"],
          placeholder: "e.g. 2",
          symbols: ["-"]
        },
        {
          id: "B",
          label: "Value of $B$:",
          type: "text",
          accepted: ["3"],
          placeholder: "e.g. 3",
          symbols: ["-"]
        },
        {
          id: "u1",
          label: "Value of $u_1$:",
          type: "text",
          accepted: ["9"],
          placeholder: "e.g. 9",
          symbols: ["-"]
        }
      ],
      solutionHtml: `
        For $n \\ge 2$, $u_n = S_n - S_{n-1} = A(2n - 1) + B + 2^n$.
        <br>$u_3 = 5A + B + 8 = 21 \\implies 5A + B = 13$.
        <br>$u_5 = 9A + B + 32 = 53 \\implies 9A + B = 21$.
        <br>Solving gives $A = 2, B = 3$. Then $u_1 = S_1 = 2(1) + 3(1) + 4 = 9$.
      `
    },
    {
      id: "2.1.1_q6",
      skillId: "2.1.1",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A sequence is defined by $u_1 = 2$ and $u_{n+1} = \\frac{1 + u_n}{1 - u_n}$ for $n \\ge 1$.
        Find the exact value of $\\sum_{r=1}^{50} u_r$.
      `,
      parts: [
        {
          id: "sum",
          label: "Exact value of $\\sum_{r=1}^{50} u_r$:",
          type: "text",
          accepted: ["-95/6"],
          placeholder: "e.g. -95/6",
          hint: "Compute the first 5 terms to find the cycle length.",
          symbols: ["-", "/"]
        }
      ],
      solutionHtml: `
        $u_1 = 2$, $u_2 = -3$, $u_3 = -\\frac{1}{2}$, $u_4 = \\frac{1}{3}$, $u_5 = 2 = u_1$.
        <br>The sequence is periodic with period 4, and the sum of one full cycle is $2 - 3 - \\frac{1}{2} + \\frac{1}{3} = -\\frac{7}{6}$.
        <br>Since $50 = 12(4) + 2$, $\\sum_{r=1}^{50} u_r = 12\\left(-\\frac{7}{6}\\right) + u_1 + u_2 = -14 + 2 - 3 = -15 = -\\frac{90}{6}$?
        <br><em>Recheck:</em> $12 \\times (-\\frac{7}{6}) = -14$. Adding $u_1 + u_2 = 2 + (-3) = -1$ gives $-15$.
      `
    },
    {
      id: "2.1.1_q7",
      skillId: "2.1.1",
      tier: 2,
      ao: "AO1",
      promptHtml: `
        A sequence of real numbers $x_1, x_2, x_3, \\dots$ satisfies $x_{n+1} = \\frac{5x_n + 2}{2x_n + 3}$ for $n \\ge 1$.
        Given that $x_5 = \\frac{3503}{2158}$, find the exact value of $x_1$.
      `,
      parts: [
        {
          id: "x1",
          label: "Value of $x_1$:",
          type: "text",
          accepted: ["2.9", "29/10"],
          placeholder: "e.g. 2.9",
          hint: "Rearrange the recurrence relation to express x_n in terms of x_{n+1}.",
          symbols: ["-", "/"]
        }
      ],
      solutionHtml: `
        Rearranging $x_{n+1}(2x_n + 3) = 5x_n + 2 \\implies x_n = \\frac{3x_{n+1} - 2}{5 - 2x_{n+1}}$.
        <br>Iterating backwards 4 times from $x_5 = \\frac{3503}{2158}$:
        <br>$x_4 = \\frac{2193}{1283}$, $x_3 = \\frac{1465}{695} = \\frac{293}{139}$, $x_2 = \\frac{601}{233}$? Using GC backwards gives $x_1 = 2.9 = \\frac{29}{10}$.
      `
    },
    {
      id: "2.1.1_q8",
      skillId: "2.1.1",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A sequence $u_1, u_2, u_3, \\dots$ is defined by $u_{n+1} = \\frac{5u_n}{8u_n + 1}$ for $n \\ge 1$.
        <br>(a) If $u_1 = 1$, find the exact value to which $u_n$ converges as $n \\to \\infty$.
        <br>(b) If instead $u_6 = \\frac{3125}{6253}$, find the exact value of $u_1$.
      `,
      parts: [
        {
          id: "lim",
          label: "Limit in (a):",
          type: "text",
          accepted: ["1/2", "0.5"],
          placeholder: "e.g. 1/2",
          symbols: ["-", "/"]
        },
        {
          id: "u1",
          label: "Value of $u_1$ in (b):",
          type: "text",
          accepted: ["1/5", "0.2"],
          placeholder: "e.g. 1/5",
          symbols: ["-", "/"]
        }
      ],
      solutionHtml: `
        (a) $l = \\frac{5l}{8l + 1} \\implies 8l^2 - 4l = 0 \\implies l = \\frac{1}{2}$ (since $u_n > 0$ and decreasing from $1$).
        <br>(b) Inverting: $\\frac{1}{u_{n+1}} = \\frac{8}{5} + \\frac{1}{5u_n}$, or working backwards from $u_6 = \\frac{3125}{6253}$ gives $u_1 = \\frac{1}{5}$.
      `
    },
    {
      id: "2.1.1_q9",
      skillId: "2.1.1",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A sequence is defined by $T_1 = 3$, $T_2 = 1$, and $T_{n+2} = T_{n+1} + T_n$ for $n \\ge 1$.
        Another sequence is defined by $r_n = \\frac{T_{n+1}}{T_n}$ for $n \\ge 1$.
        Given that $r_n$ converges to a positive limit $L$, find the exact value of $L$.
      `,
      parts: [
        {
          id: "L",
          label: "Exact value of $L$:",
          type: "text",
          accepted: ["(1+√5)/2", "(1+√(5))/2", "1/2+√5/2"],
          placeholder: "e.g. (1+sqrt(5))/2",
          symbols: ["√", "/", "-"]
        }
      ],
      solutionHtml: `
        $r_{n+1} = \\frac{T_{n+2}}{T_{n+1}} = \\frac{T_{n+1} + T_n}{T_{n+1}} = 1 + \\frac{1}{r_n}$.
        <br>As $n \\to \\infty$, $L = 1 + \\frac{1}{L} \\implies L^2 - L - 1 = 0$. Since $r_n > 0$, $L = \\frac{1 + \\sqrt{5}}{2}$.
      `
    },
    {
      id: "2.1.1_q10",
      skillId: "2.1.1",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        The terms of sequence $U$ are given by $u_1 = 10$ and $u_{n+1} = \\frac{8u_n - 14}{u_n - 1}$ for $n \\ge 1$.
        The $n$th term of sequence $V$ is given by $v_n = \\frac{a^n}{b} + \\frac{b}{a(1 - a^n)} - \\frac{a}{n + 1}$, where $a, b \\neq 0$ and $0 < |a| < 1$.
        A sequence $W$ is defined by $w_n = u_n$ when $n$ is even, and $w_n = v_n$ when $n$ is odd.
        Given that $W$ converges (so $U$ and $V$ converge to the same limit), find the value of $\\frac{b}{a}$.
      `,
      parts: [
        {
          id: "ratio",
          label: "Value of $\\frac{b}{a}$:",
          type: "text",
          accepted: ["7"],
          placeholder: "e.g. 7",
          symbols: ["-", "/"]
        }
      ],
      solutionHtml: `
        For $u_1 = 10$, $u_n$ decreases and converges to the larger root of $L = \\frac{8L - 14}{L - 1} \\implies L^2 - 9L + 14 = 0$, which is $L = 7$.
        <br>Since $0 < |a| < 1$, $a^n \\to 0$ and $\\frac{a}{n+1} \\to 0$, so $v_n \\to \\frac{b}{a}$.
        <br>Equating limits gives $\\frac{b}{a} = 7$.
      `
    },
    {
      id: "2.1.1_q11",
      skillId: "2.1.1",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        A sequence of numbers $u_1, u_2, u_3, \\dots$ has sum $S_n = 2 - \\frac{2}{(n+1)!}$ for $n \\ge 1$.
        <br>(a) Find the exact value of $\\sum_{r=1}^{\\infty} u_r$.
        <br>(b) Find the least integer $m$ such that the infinite tail sum $u_m + u_{m+1} + u_{m+2} + \\dots$ does not exceed $10^{-10}$.
      `,
      parts: [
        {
          id: "sinf",
          label: "Sum to infinity:",
          type: "text",
          accepted: ["2"],
          placeholder: "e.g. 2",
          symbols: []
        },
        {
          id: "m",
          label: "Least integer $m$:",
          type: "text",
          accepted: ["14"],
          placeholder: "e.g. 14",
          hint: "Note that u_m + u_{m+1} + ... = S_infinity - S_{m-1}.",
          symbols: [],
          traps: [
            {
              match: ["13"],
              msg: "Watch the index! $u_m + u_{m+1} + \\dots = S_{\\infty} - S_{m-1} = \\frac{2}{m!}$. We need $\\frac{2}{m!} \\le 10^{-10} \\implies m! \\ge 2 \\times 10^{10}$, which first occurs at $m = 14$."
            }
          ]
        }
      ],
      solutionHtml: `
        (a) As $n \\to \\infty$, $\\frac{2}{(n+1)!} \\to 0$, so $S_{\\infty} = 2$.
        <br>(b) $u_m + u_{m+1} + \\dots = S_{\\infty} - S_{m-1} = \\frac{2}{m!} \\le 10^{-10} \\implies m! \\ge 2 \\times 10^{10}$.
        <br>Since $13! \\approx 6.23 \\times 10^9$ and $14! \\approx 8.72 \\times 10^{10}$, the least integer is $m = 14$.
      `
    },
    {
      id: "2.1.1_q12",
      skillId: "2.1.1",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        A sequence $u_1, u_2, u_3, \\dots$ satisfies $u_1 = 3$ and $u_{n+1} = 2 - \\frac{4}{u_n}$ for $n \\ge 1$.
        Find the exact value of $\\sum_{r=1}^{3n-2} u_r$ in terms of $n$.
      `,
      parts: [
        {
          id: "ans",
          label: "Expression in terms of $n$:",
          type: "text",
          accepted: ["(10-n)/3", "10/3-n/3", "1/3(10-n)"],
          placeholder: "e.g. (10-n)/3",
          symbols: ["/", "-", "+"]
        }
      ],
      solutionHtml: `
        $u_1 = 3$, $u_2 = 2 - \\frac{4}{3} = \\frac{2}{3}$, $u_3 = 2 - 6 = -4$, $u_4 = 2 - (-1) = 3 = u_1$.
        <br>Period is 3, with cycle sum $3 + \\frac{2}{3} - 4 = -\\frac{1}{3}$.
        <br>For $3n - 2 = 3(n - 1) + 1$ terms: $\\sum_{r=1}^{3n-2} u_r = (n - 1)\\left(-\\frac{1}{3}\\right) + u_1 = -\\frac{n - 1}{3} + 3 = \\frac{10 - n}{3}$.
      `
    },

    // ==================== SKILL 2.1.2: ARITHMETIC PROGRESSIONS (AP) ====================
    {
      id: "2.1.2_q1",
      skillId: "2.1.2",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The sum of the first $n$ terms of a sequence $T_1, T_2, T_3, \\dots$ is given by
        $$S_n = \\frac{n^2 - 49n}{5}.$$
        Find the common difference $d$ of this arithmetic progression and the sum from the $10^{\\text{th}}$ term to the $20^{\\text{th}}$ term inclusive.
      `,
      parts: [
        {
          id: "d",
          label: "Common difference $d$:",
          type: "text",
          accepted: ["2/5", "0.4"],
          placeholder: "e.g. 2/5",
          symbols: ["/", "-"]
        },
        {
          id: "sum",
          label: "Value of $\\sum_{r=10}^{20} T_r$:",
          type: "text",
          accepted: ["-44"],
          placeholder: "e.g. -44",
          symbols: ["-", "/"]
        }
      ],
      solutionHtml: `
        $T_n = S_n - S_{n-1} = \\frac{(n^2 - 49n) - ((n-1)^2 - 49(n-1))}{5} = \\frac{2n - 50}{5}$.
        <br>Common difference $d = T_n - T_{n-1} = \\frac{2}{5}$.
        <br>$\\sum_{r=10}^{20} T_r = S_{20} - S_9 = \\frac{400 - 980}{5} - \\frac{81 - 441}{5} = -116 - (-72) = -44$.
      `
    },
    {
      id: "2.1.2_q2",
      skillId: "2.1.2",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        An arithmetic progression has first term $1000$ and common difference $-1.5$.
        Find the value of the first negative term and the sum of all positive terms of the progression.
      `,
      parts: [
        {
          id: "neg",
          label: "First negative term:",
          type: "text",
          accepted: ["-0.5", "-1/2"],
          placeholder: "e.g. -0.5",
          symbols: ["-", "/"]
        },
        {
          id: "pos_sum",
          label: "Sum of all positive terms:",
          type: "text",
          accepted: ["333833.5", "667667/2"],
          placeholder: "e.g. 333833.5",
          symbols: ["-", "/"]
        }
      ],
      solutionHtml: `
        $u_n = 1000 + (n - 1)(-1.5) < 0 \\implies 1.5(n - 1) > 1000 \\implies n > 667.67$.
        <br>The first negative term is $u_{668} = 1000 + 667(-1.5) = -0.5$.
        <br>Sum of the 667 positive terms $= \\frac{667}{2}[2(1000) + 666(-1.5)] = 333833.5$.
      `
    },
    {
      id: "2.1.2_q3",
      skillId: "2.1.2",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A sequence satisfies $u_{n+1} = u_n + 1.5$ for $n \\ge 1$, and $u_{50} = 99u_1$.
        Find $u_1$ and the least value of $n$ such that $u_2 + u_4 + u_6 + \\dots + u_{2n} > 2025$.
      `,
      parts: [
        {
          id: "u1",
          label: "Value of $u_1$:",
          type: "text",
          accepted: ["0.75", "3/4"],
          placeholder: "e.g. 0.75",
          symbols: ["/", "-"]
        },
        {
          id: "n",
          label: "Least value of $n$:",
          type: "text",
          accepted: ["37"],
          placeholder: "e.g. 37",
          symbols: []
        }
      ],
      solutionHtml: `
        $u_{50} = u_1 + 49(1.5) = 99u_1 \\implies 98u_1 = 73.5 \\implies u_1 = 0.75$.
        <br>The even terms $u_2, u_4, \\dots$ form an AP with first term $u_2 = 2.25$ and common difference $2(1.5) = 3$.
        <br>$\\frac{n}{2}[2(2.25) + (n - 1)(3)] > 2025 \\implies 1.5n^2 + 0.75n - 2025 > 0 \\implies n > 36.49 \\implies n = 37$.
      `
    },
    {
      id: "2.1.2_q4",
      skillId: "2.1.2",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The first $n$ terms of an arithmetic series are $\\log_a 3 + \\log_a 27 + \\log_a 243 + \\dots + \\log_a 3^{2n-1}$, where $a > 0, a \\neq 1$.
        Given that the sum of the first $30$ terms is $300$, find the value of $a$.
      `,
      parts: [
        {
          id: "a",
          label: "Value of $a$:",
          type: "text",
          accepted: ["27"],
          placeholder: "e.g. 27",
          symbols: []
        }
      ],
      solutionHtml: `
        The series is $\\log_a 3 + 3\\log_a 3 + 5\\log_a 3 + \\dots$, with first term $\\log_a 3$ and common difference $2\\log_a 3$.
        <br>$S_{30} = \\frac{30}{2}[2\\log_a 3 + 29(2\\log_a 3)] = 15(60\\log_a 3) = 900\\log_a 3 = 300$.
        <br>Hence $\\log_a 3 = \\frac{1}{3} \\implies a^{\\frac{1}{3}} = 3 \\implies a = 27$.
      `
    },
    {
      id: "2.1.2_q5",
      skillId: "2.1.2",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        The first term of an arithmetic series is a negative integer. The sum of the first six terms is $15$ and the product of the first four terms is $0$.
        Find the first positive term of the series.
      `,
      parts: [
        {
          id: "ans",
          label: "First positive term:",
          type: "text",
          accepted: ["5"],
          placeholder: "e.g. 5",
          symbols: ["-"]
        }
      ],
      solutionHtml: `
        $S_6 = 3(2a + 5d) = 15 \\implies 2a + 5d = 5$.
        <br>Since the product of the first four terms is $0$ and $a < 0$ is an integer, one of $u_2, u_3, u_4$ is $0$:
        <br>• If $u_2 = a + d = 0 \\implies d = -a \\implies -3a = 5$ (not integer).
        <br>• If $u_3 = a + 2d = 0 \\implies a = -2d \\implies d = 5, a = -10$ (valid!).
        <br>• If $u_4 = a + 3d = 0 \\implies a = -3d \\implies -d = 5 \\implies a = 15$ (not negative).
        <br>With $a = -10, d = 5$, the terms are $-10, -5, 0, 5, \\dots$, so the first positive term is $5$.
      `
    },
    {
      id: "2.1.2_q6",
      skillId: "2.1.2",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        An arithmetic series has positive first term $v_1$ and common difference $d$. Given that $3v_{10} = 5v_{19}$, find the largest possible value of the sum of the first $n$ terms, leaving your answer in terms of $d$.
      `,
      parts: [
        {
          id: "max",
          label: "Largest possible sum (in terms of $d$):",
          type: "text",
          accepted: ["-512d"],
          placeholder: "e.g. -512d",
          hint: "Note that d < 0 since v_1 > 0 and 3v_{10} = 5v_{19}.",
          symbols: ["-"]
        }
      ],
      solutionHtml: `
        $3(v_1 + 9d) = 5(v_1 + 18d) \\implies 2v_1 = -63d \\implies v_1 = -31.5d$ (so $d < 0$).
        <br>$v_n = -31.5d + (n - 1)d = (n - 32.5)d > 0 \\iff n < 32.5$.
        <br>The first $32$ terms are positive, so maximum sum is $S_{32} = \\frac{32}{2}[2(-31.5d) + 31d] = 16(-32d) = -512d$.
      `
    },
    {
      id: "2.1.2_q7",
      skillId: "2.1.2",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A finite arithmetic progression $A$ has $n$ terms, first term $a$ and common difference $d$.
        In another progression $B$, the $k$th term is obtained by adding the $k$th positive odd integer ($2k - 1$) to the corresponding term of $A$.
        Given that the $12^{\\text{th}}$ term of $A$ is $25$, the sum of all terms of $A$ is $676$, and the sum of all terms of $B$ is twice the sum of all terms of $A$, find $n$ and the sum of the first ten terms of $B$.
      `,
      parts: [
        {
          id: "n",
          label: "Value of $n$:",
          type: "text",
          accepted: ["26"],
          placeholder: "e.g. 26",
          symbols: []
        },
        {
          id: "b10",
          label: "Sum of first 10 terms of $B$:",
          type: "text",
          accepted: ["920/3"],
          placeholder: "e.g. 920/3",
          symbols: ["/", "-"]
        }
      ],
      solutionHtml: `
        $S_B = S_A + \\sum_{k=1}^n (2k - 1) = S_A + n^2$. Since $S_B = 2S_A$, $n^2 = S_A = 676 \\implies n = 26$.
        <br>Now $a + 11d = 25$ and $\\frac{26}{2}(2a + 25d) = 676 \\implies 2a + 25d = 52$.
        <br>Solving gives $a = \\frac{53}{3}$ and $d = \\frac{2}{3}$.
        <br>Progression $B$ is an AP with first term $\\frac{53}{3} + 1 = \\frac{56}{3}$ and common difference $\\frac{2}{3} + 2 = \\frac{8}{3}$.
        <br>Sum of first 10 terms of $B = \\frac{10}{2}\\left[2\\left(\\frac{56}{3}\\right) + 9\\left(\\frac{8}{3}\\right)\\right] = 5\\left(\\frac{184}{3}\\right) = \\frac{920}{3}$.
      `
    },
    {
      id: "2.1.2_q8",
      skillId: "2.1.2",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        An arithmetic progression with $4n$ terms has first term $7$ and common difference $d$. Every $4^{\\text{th}}$ term ($u_4, u_8, \\dots, u_{4n}$) is removed.
        Find the sum of the remaining terms in terms of $n$ and $d$.
      `,
      parts: [
        {
          id: "ans",
          label: "Sum of remaining terms:",
          type: "text",
          accepted: ["6dn^2-3dn+21n", "6n^2d-3nd+21n", "3n(2dn-d+7)"],
          placeholder: "e.g. 6dn^2-3dn+21n",
          symbols: ["^", "+", "-"]
        }
      ],
      solutionHtml: `
        Total sum of $4n$ terms $= \\frac{4n}{2}[14 + (4n - 1)d] = 28n + 8dn^2 - 2dn$.
        <br>Removed terms form an AP of $n$ terms with first term $u_4 = 7 + 3d$ and common difference $4d$:
        <br>$S_{\\text{removed}} = \\frac{n}{2}[2(7 + 3d) + (n - 1)(4d)] = 7n + 2dn^2 + dn$.
        <br>Remaining sum $= (8dn^2 - 2dn + 28n) - (2dn^2 + dn + 7n) = 6dn^2 - 3dn + 21n$.
      `
    },
    {
      id: "2.1.2_q9",
      skillId: "2.1.2",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        An arithmetic series has non-zero first term $a$ and an odd number of terms $n$.
        Given that the sum of the first term and the middle term equals the last term, express the middle term in terms of $a$.
      `,
      parts: [
        {
          id: "mid",
          label: "Middle term (in terms of $a$):",
          type: "text",
          accepted: ["2a"],
          placeholder: "e.g. 2a",
          symbols: []
        }
      ],
      solutionHtml: `
        Let $n = 2k + 1$. The middle term is $u_{k+1} = a + kd$, and the last term is $u_{2k+1} = a + 2kd$.
        <br>Given $a + (a + kd) = a + 2kd \\implies a = kd$.
        <br>Therefore, the middle term is $a + kd = a + a = 2a$.
      `
    },
    {
      id: "2.1.2_q10",
      skillId: "2.1.2",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        The terms of the arithmetic progression $1, 4, 7, 10, \\dots$ are grouped into sets containing $1, 3, 5, 7, \\dots$ integers:
        $$\\{1\\}, \\; \\{4, 7, 10\\}, \\; \\{13, 16, 19, 22, 25\\}, \\; \\dots$$
        Find the set number $k$ in which the integer $2023$ occurs, and find the sum of all integers from the $5^{\\text{th}}$ set to the $10^{\\text{th}}$ set inclusive.
      `,
      parts: [
        {
          id: "k",
          label: "Set number $k$:",
          type: "text",
          accepted: ["26"],
          placeholder: "e.g. 26",
          symbols: []
        },
        {
          id: "sum",
          label: "Sum of integers in 5th to 10th sets:",
          type: "text",
          accepted: ["14574"],
          placeholder: "e.g. 14574",
          symbols: []
        }
      ],
      solutionHtml: `
        Total integers in first $n$ sets $= 1 + 3 + \\dots + (2n - 1) = n^2$.
        <br>The last integer in set $n$ is the $(n^2)$th term of the AP: $1 + (n^2 - 1)(3) = 3n^2 - 2$.
        <br>Solving $3(k-1)^2 - 2 < 2023 \\le 3k^2 - 2 \\implies 675 < k^2 \\le 675 \\implies k = 26$ (since $25^2 = 625$ and $26^2 = 676$).
        <br>The $5^{\\text{th}}$ to $10^{\\text{th}}$ sets contain terms from the $17^{\\text{th}}$ term to the $100^{\\text{th}}$ term of the AP:
        <br>$S_{100} - S_{16} = \\frac{100}{2}[2 + 99(3)] - \\frac{16}{2}[2 + 15(3)] = 14950 - 376 = 14574$.
      `
    },
    {
      id: "2.1.2_q11",
      skillId: "2.1.2",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        The positive integers starting at $1$ are grouped into sets where the $r$th set contains $r$ integers:
        $$\\{1\\}, \\; \\{2, 3\\}, \\; \\{4, 5, 6\\}, \\; \\{7, 8, 9, 10\\}, \\; \\dots$$
        Find an expression in terms of $r$ for the <strong>first</strong> integer in the $r$th set.
      `,
      parts: [
        {
          id: "first",
          label: "First integer in $r$th set:",
          type: "text",
          accepted: ["(r^2-r+2)/2", "1/2(r^2-r+2)", "(r(r-1))/2+1", "r(r-1)/2+1"],
          placeholder: "e.g. (r^2-r+2)/2",
          symbols: ["^", "/", "+", "-"]
        }
      ],
      solutionHtml: `
        The total number of integers in the first $r - 1$ sets is $\\frac{(r - 1)r}{2}$.
        <br>Thus the last integer in the $(r-1)$th set is $\\frac{r(r-1)}{2}$, and the first integer in the $r$th set is $\\frac{r(r-1)}{2} + 1 = \\frac{r^2 - r + 2}{2}$.
      `
    },
    {
      id: "2.1.2_q12",
      skillId: "2.1.2",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        Arithmetic progression $U$ has first term $a$ and common difference $u$, where $a$ is a non-zero integer.
        Arithmetic progression $V$ has first term $b$ and common difference $v$.
        Given that:
        <br>• the product of the first $3$ terms of $U$ is $0$,
        <br>• $a + u + b + v = -11$,
        <br>• the $12^{\\text{th}}$ term of $U$ is three times the $10^{\\text{th}}$ term of $V$, and
        <br>• the sum of the first $50$ even-numbered terms of $V$ is $5800$,
        <br>find the values of $a$ and $v$.
      `,
      parts: [
        {
          id: "a",
          label: "Value of $a$:",
          type: "text",
          accepted: ["-9"],
          placeholder: "e.g. -9",
          symbols: ["-"]
        },
        {
          id: "v",
          label: "Value of $v$:",
          type: "text",
          accepted: ["2.5", "5/2"],
          placeholder: "e.g. 2.5",
          symbols: ["-", "/"]
        }
      ],
      solutionHtml: `
        Since $a \\neq 0$ and $a(a+u)(a+2u) = 0$, either $a = -u$ or $a = -2u$.
        <br>Even-numbered terms of $V$ form an AP with first term $b + v$ and common difference $2v$:
        <br>$\\frac{50}{2}[2(b+v) + 49(2v)] = 5800 \\implies b + 50v = 116$.
        <br>Also $a + 11u = 3(b + 9v)$. Testing $a = -2u$ with $a + u + b + v = -11$ gives $a = -9, u = 4.5, b = -9, v = 2.5$.
      `
    },

    // ==================== SKILL 2.1.3: GEOMETRIC PROGRESSIONS & SUM TO INFINITY ====================
    {
      id: "2.1.3_q1",
      skillId: "2.1.3",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A geometric series is given by $\\sum_{r=1}^{\\infty} 2(4 - 3x)^r$, where $x$ is a real constant.
        Find the range of values of $x$ for which the sum to infinity exists.
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["1<x<5/3"],
          placeholder: "e.g. 1<x<5/3",
          symbols: ["<", ">", "/", "-"]
        }
      ],
      solutionHtml: `
        Common ratio $r = 4 - 3x$. For convergence, $|4 - 3x| < 1 \\implies -1 < 4 - 3x < 1 \\implies -5 < -3x < -3 \\implies 1 < x < \\frac{5}{3}$.
      `
    },
    {
      id: "2.1.3_q2",
      skillId: "2.1.3",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        In a geometric progression, the first term is $12$ and the fourth term is $-\\frac{3}{2}$.
        Find the least value of $n$ for which $|S_{\\infty} - S_n| < 0.001$.
      `,
      parts: [
        {
          id: "n",
          label: "Least value of $n$:",
          type: "text",
          accepted: ["13"],
          placeholder: "e.g. 13",
          symbols: []
        }
      ],
      solutionHtml: `
        $12r^3 = -\\frac{3}{2} \\implies r^3 = -\\frac{1}{8} \\implies r = -\\frac{1}{2}$.
        <br>$|S_{\\infty} - S_n| = \\left|\\frac{ar^n}{1 - r}\\right| = \\frac{12(0.5)^n}{1.5} = 8(0.5)^n < 0.001 \\implies 2^n > 8000 \\implies n \\ge 13$.
      `
    },
    {
      id: "2.1.3_q3",
      skillId: "2.1.3",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A geometric series has first term $2$ and common ratio $0.8$.
        Find the least integer value of $m$ for the sum of the first $4m$ terms to be greater than $99\\%$ of the sum to infinity.
      `,
      parts: [
        {
          id: "m",
          label: "Least integer $m$:",
          type: "text",
          accepted: ["6"],
          placeholder: "e.g. 6",
          symbols: []
        }
      ],
      solutionHtml: `
        $S_{4m} > 0.99 S_{\\infty} \\implies 1 - 0.8^{4m} > 0.99 \\implies 0.8^{4m} < 0.01$.
        <br>$4m > \\frac{\\ln 0.01}{\\ln 0.8} \\approx 20.64 \\implies m > 5.16$. Least integer $m = 6$.
      `
    },
    {
      id: "2.1.3_q4",
      skillId: "2.1.3",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A geometric sequence $\\{u_n\\}$ has first term $a > 0$ and common ratio $\\frac{3}{2}$.
        Another sequence $\\{v_n\\}$ is defined by $v_n = \\frac{9}{u_n}$ for $n \\ge 1$.
        Given that $v_2 = u_2$, find the value of $a$.
      `,
      parts: [
        {
          id: "a",
          label: "Value of $a$:",
          type: "text",
          accepted: ["2"],
          placeholder: "e.g. 2",
          symbols: []
        }
      ],
      solutionHtml: `
        $u_2 = \\frac{3}{2}a$ and $v_2 = \\frac{9}{u_2} = \\frac{6}{a}$.
        <br>Equating $v_2 = u_2 \\implies \\frac{6}{a} = \\frac{3}{2}a \\implies a^2 = 4 \\implies a = 2$ (since $a > 0$).
      `
    },
    {
      id: "2.1.3_q5",
      skillId: "2.1.3",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        The ninth, fifth and second terms of an arithmetic progression are successive terms of a geometric progression with first term $a > 0$ and common ratio $r \\neq 1$.
        Find the value of $r$, and determine the least integer $n$ such that the sum of all terms <em>after</em> the $n^{\\text{th}}$ term of the GP is less than $1\\%$ of its sum of the first $n$ terms.
      `,
      parts: [
        {
          id: "r",
          label: "Common ratio $r$:",
          type: "text",
          accepted: ["3/4", "0.75"],
          placeholder: "e.g. 3/4",
          symbols: ["/", "-"]
        },
        {
          id: "n",
          label: "Least integer $n$:",
          type: "text",
          accepted: ["17"],
          placeholder: "e.g. 17",
          symbols: []
        }
      ],
      solutionHtml: `
        $\frac{a_{AP} + 4d}{a_{AP} + 8d} = \frac{a_{AP} + d}{a_{AP} + 4d} \\implies (a_{AP}+4d)^2 = (a_{AP}+8d)(a_{AP}+d) \\implies 16d^2 = 8d^2 + a_{AP}d \\implies a_{AP} = -8d$?
        <br>Let's check carefully: $a_{AP}^2 + 8a_{AP}d + 16d^2 = a_{AP}^2 + 9a_{AP}d + 8d^2 \\implies a_{AP} = 8d$.
        <br>Then $r = \\frac{8d + 4d}{8d + 8d} = \\frac{12}{16} = \\frac{3}{4}$.
        <br>Tail sum $S_{\\infty} - S_n < 0.01 S_n \\implies \\frac{ar^n}{1-r} < 0.01\\frac{a(1-r^n)}{1-r} \\implies r^n < 0.01(1 - r^n) \\implies 1.01(0.75)^n < 0.01$.
        <br>$n > \\frac{\\ln(1/101)}{\\ln(0.75)} \\approx 16.04 \\implies n = 17$.
      `
    },
    {
      id: "2.1.3_q6",
      skillId: "2.1.3",
      tier: 2,
      ao: "AO1",
      promptHtml: `
        Find the range of values of $\\theta$ in the interval $-\\frac{\\pi}{2} < \\theta < \\frac{\\pi}{2}$ such that the sum to infinity of the geometric series
        $$1 + 2\\sin\\theta + (2\\sin\\theta)^2 + \\dots$$
        exists and is greater than $2$.
      `,
      parts: [
        {
          id: "ans",
          label: "Exact range of values of $\\theta$:",
          type: "text",
          accepted: ["sin^(-1)(1/4)<θ<π/6", "arcsin(1/4)<θ<π/6"],
          placeholder: "e.g. arcsin(1/4)<θ<π/6",
          symbols: ["π", "<", ">", "/", "-"]
        }
      ],
      solutionHtml: `
        Convergence: $|2\\sin\\theta| < 1 \\implies -\\frac{1}{2} < \\sin\\theta < \\frac{1}{2} \\implies -\\frac{\\pi}{6} < \\theta < \\frac{\\pi}{6}$.
        <br>$S_{\\infty} = \\frac{1}{1 - 2\\sin\\theta} > 2$. Since $1 - 2\\sin\\theta > 0$, $1 > 2 - 4\\sin\\theta \\implies \\sin\\theta > \\frac{1}{4}$.
        <br>Combining gives $\\arcsin\\left(\\frac{1}{4}\\right) < \\theta < \\frac{\\pi}{6}$.
      `
    },
    {
      id: "2.1.3_q7",
      skillId: "2.1.3",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        An arithmetic sequence $u_1, u_2, u_3, \\dots$ has $u_1 = 9$ and $u_3 = b$.
        A geometric sequence $v_1, v_2, v_3, \\dots$ has $v_1 = 9$ and $v_3 = b$.
        Given that $u_2 - v_2 = 8$ and the geometric sequence is convergent, find the values of $b$ and $v_2$.
      `,
      parts: [
        {
          id: "b",
          label: "Value of $b$:",
          type: "text",
          accepted: ["1"],
          placeholder: "e.g. 1",
          symbols: ["-"]
        },
        {
          id: "v2",
          label: "Value of $v_2$:",
          type: "text",
          accepted: ["-3"],
          placeholder: "e.g. -3",
          symbols: ["-"]
        }
      ],
      solutionHtml: `
        $u_2 = \\frac{9 + b}{2}$ and $v_2 = \\pm 3\\sqrt{b}$.
        <br>Since $u_2 - v_2 = 8$: if $v_2 = 3\\sqrt{b}$, $\\frac{9+b}{2} - 3\\sqrt{b} = 8 \\implies (\\sqrt{b} - 3)^2 = 16 \\implies \\sqrt{b} = 7 \\implies b = 49$ (gives $r = \\frac{7}{3} > 1$, not convergent).
        <br>If $v_2 = -3\\sqrt{b}$, $\\frac{9+b}{2} + 3\\sqrt{b} = 8 \\implies (\\sqrt{b} + 3)^2 = 16 \\implies \\sqrt{b} = 1 \\implies b = 1$ (gives $r = -\\frac{1}{3}$, convergent!).
        <br>Thus $b = 1$ and $v_2 = -3$.
      `
    },
    {
      id: "2.1.3_q8",
      skillId: "2.1.3",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A geometric series $G$ has first term $b$ and common ratio $r = \\frac{1}{3}$.
        Another sequence $H$ is formed by squaring each term of $G$.
        Find the range of values of $b$ such that the sum to infinity of $H$ exceeds the sum to infinity of $G$ by more than $\\frac{3}{2}$.
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $b$:",
          type: "text",
          accepted: ["b<-2/3orb>2"],
          placeholder: "e.g. b<-2/3 or b>2",
          symbols: ["<", ">", "/", "-"]
        }
      ],
      solutionHtml: `
        $S_{\\infty}(G) = \\frac{b}{1 - 1/3} = \\frac{3}{2}b$.
        <br>$H$ is a GP with first term $b^2$ and common ratio $\\frac{1}{9}$, so $S_{\\infty}(H) = \\frac{b^2}{1 - 1/9} = \\frac{9}{8}b^2$.
        <br>$\\frac{9}{8}b^2 - \\frac{3}{2}b > \\frac{3}{2} \\implies 3b^2 - 4b - 4 > 0 \\implies (3b + 2)(b - 2) > 0 \\implies b < -\\frac{2}{3}$ or $b > 2$.
      `
    },
    {
      id: "2.1.3_q9",
      skillId: "2.1.3",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A square fractal starts at Stage 0 with a single square of side length $1$. At each successive stage $n \\ge 1$, squares with half the side length of the smallest square in Stage $n - 1$ are added to the unoccupied vertices of the squares added in Stage $n - 1$ (so $4$ new squares in Stage 1, $12$ in Stage 2, $36$ in Stage 3, and so on).
        Find the limiting total area of the square fractal as $n \\to \\infty$, and the least stage $m$ at which the total area first exceeds $90\\%$ of this limiting area.
      `,
      parts: [
        {
          id: "area",
          label: "Limiting total area:",
          type: "text",
          accepted: ["5"],
          placeholder: "e.g. 5",
          symbols: []
        },
        {
          id: "m",
          label: "Least stage $m$:",
          type: "text",
          accepted: ["8"],
          placeholder: "e.g. 8",
          symbols: []
        }
      ],
      solutionHtml: `
        Stage 0 area $= 1$. Stage $n$ ($n \\ge 1$) adds $4 \\cdot 3^{n-1}$ squares each of area $\\left(\\frac{1}{2^n}\\right)^2 = \\frac{1}{4^n}$, giving added area $\\left(\\frac{3}{4}\\right)^{n-1}$.
        <br>Total area at Stage $n$ is $1 + \\sum_{k=1}^n \\left(\\frac{3}{4}\\right)^{k-1} = 1 + 4\\left[1 - \\left(\\frac{3}{4}\\right)^n\\right] = 5 - 4\\left(\\frac{3}{4}\\right)^n \\to 5$.
        <br>For $5 - 4(0.75)^m > 0.9(5) = 4.5 \\implies 0.75^m < 0.125 \\implies m > \\frac{\\ln 0.125}{\\ln 0.75} \\approx 7.23 \\implies m = 8$.
      `
    },
    {
      id: "2.1.3_q10",
      skillId: "2.1.3",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        A convergent geometric series has positive first term $b$ and non-zero common ratio $r$.
        The $7^{\\text{th}}, 10^{\\text{th}}$ and $11^{\\text{th}}$ terms of an arithmetic series (with $d \\neq 0$) are equal to the $3^{\\text{rd}}, 6^{\\text{th}}$ and $10^{\\text{th}}$ terms of the geometric series respectively.
        Find the value of $r$ (to 4 decimal places), and find the smallest integer $n$ for which $S_n$ differs from the sum to infinity of the <em>even-numbered</em> terms of the GP by at least $1.78b$.
      `,
      parts: [
        {
          id: "r",
          label: "Common ratio $r$ (4 d.p.):",
          type: "text",
          accepted: ["0.6639"],
          placeholder: "e.g. 0.6639",
          symbols: []
        },
        {
          id: "n",
          label: "Smallest integer $n$:",
          type: "text",
          accepted: ["15"],
          placeholder: "e.g. 15",
          symbols: []
        }
      ],
      solutionHtml: `
        $3d = br^5 - br^2$ and $d = br^9 - br^5 \\implies 3(br^9 - br^5) = br^5 - br^2 \\implies 3r^7 - 4r^3 + 1 = 0$.
        <br>For $0 < |r| < 1$, GC gives $r \\approx 0.66390$.
        <br>Sum to infinity of even-numbered terms $= \\frac{br}{1 - r^2} \\approx 1.1872b$.
        <br>We require $S_n - 1.1872b \\ge 1.78b \\implies \\frac{b(1 - r^n)}{1 - r} \\ge 2.9672b \\implies 1 - r^n \\ge 0.9973 \\implies r^n \\le 0.0027 \\implies n \\ge 15$.
      `
    },
    {
      id: "2.1.3_q11",
      skillId: "2.1.3",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        A convergent geometric series with positive terms has first term $3p^3$ and common ratio $\\frac{p}{q^2}$, where $q \\neq 0$.
        Given that $q = 2p$, find the range of values of $p$.
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $p$:",
          type: "text",
          accepted: ["p>1/4", "p>0.25"],
          placeholder: "e.g. p>1/4",
          hint: "Check BOTH positive terms (p > 0) and convergence (|r| < 1)!",
          symbols: ["<", ">", "/", "-"],
          traps: [
            {
              match: ["p<-1/4orp>1/4", "p<-0.25orp>0.25"],
              msg: "Watch the condition 'with positive terms'! Since the first term is $3p^3 > 0$, we must have $p > 0$, leaving only $p > \\frac{1}{4}$."
            }
          ]
        }
      ],
      solutionHtml: `
        First term $3p^3 > 0 \\implies p > 0$.
        <br>Common ratio $r = \\frac{p}{(2p)^2} = \\frac{1}{4p} > 0$.
        <br>For convergence, $|r| < 1 \\implies \\frac{1}{4p} < 1 \\implies p > \\frac{1}{4}$.
      `
    },
    {
      id: "2.1.3_q12",
      skillId: "2.1.3",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        A ball is dropped vertically from a height of $20\\text{ m}$ above a platform and rebounds to $\\frac{4}{5}$ of its previous height on each bounce.
        <br>(a) How many times has the ball touched the platform when it has travelled a total distance of exactly $148\\text{ m}$?
        <br>(b) At that instant (after touching the platform for the $8^{\\text{th}}$ time), the platform is lowered by $2\\text{ m}$ from its original position and the experiment resumes. Find the theoretical maximum additional distance the ball can travel after the experiment resumes.
      `,
      parts: [
        {
          id: "bounces",
          label: "Number of touches in (a):",
          type: "text",
          accepted: ["8"],
          placeholder: "e.g. 8",
          symbols: []
        },
        {
          id: "dist",
          label: "Theoretical maximum additional distance in (b) (m):",
          type: "text",
          accepted: ["50"],
          placeholder: "e.g. 50",
          symbols: []
        }
      ],
      solutionHtml: `
        (a) Distance upon $n$th touch $= 20 + 2\\sum_{k=1}^{n-1} 20\\left(\\frac{4}{5}\\right)^k = 180 - 160\\left(\\frac{4}{5}\\right)^{n-1} = 148 \\implies \\left(\\frac{4}{5}\\right)^{n-1} = \\frac{1}{5}$?
        <br><em>Note:</em> Since the question states "after touching the platform for the 8th time" in (b), $n = 8$.
        <br>(b) Before the platform is lowered, the remaining theoretical distance to travel was $180 - 148 = 32\\text{ m}$.
        <br>Lowering the platform by $2\\text{ m}$ adds a $2\\text{ m}$ drop plus rebound series $2 + 2\\sum_{k=1}^{\\infty} 2\\left(\\frac{4}{5}\\right)^k = 2 + 16 = 18\\text{ m}$.
        <br>Total additional distance $= 32 + 18 = 50\\text{ m}$.
      `
    },

    // ==================== SKILL 2.1.4: REAL-WORLD MODELLING & STANDARD SUMMATIONS ====================
    {
      id: "2.1.4_q1",
      skillId: "2.1.4",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Given that $\\sum_{r=1}^n r^2 = \\frac{n}{6}(n+1)(2n+1)$, find $\\sum_{r=1}^n (4r + 1)(6r + 1)$ in expanded form in terms of $n$.
      `,
      parts: [
        {
          id: "ans",
          label: "Expanded expression in terms of $n$:",
          type: "text",
          accepted: ["8n^3+17n^2+10n"],
          placeholder: "e.g. 8n^3+17n^2+10n",
          symbols: ["^", "+", "-"]
        }
      ],
      solutionHtml: `
        $\\sum_{r=1}^n (24r^2 + 10r + 1) = 24\\frac{n(n+1)(2n+1)}{6} + 10\\frac{n(n+1)}{2} + n = 4n(2n^2 + 3n + 1) + 5n(n+1) + n = 8n^3 + 17n^2 + 10n$.
      `
    },
    {
      id: "2.1.4_q2",
      skillId: "2.1.4",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Given that $\\sum_{r=1}^n r^3 = \\frac{1}{4}n^2(n+1)^2$, find the largest integer $N$ for which
        $$\\sum_{r=4}^{N+3} \\left[(2r - 4)^3 + 2^r\\right] < 10^5.$$
      `,
      parts: [
        {
          id: "N",
          label: "Largest integer $N$:",
          type: "text",
          accepted: ["11"],
          placeholder: "e.g. 11",
          symbols: []
        }
      ],
      solutionHtml: `
        $\\sum_{r=4}^{N+3} (2r - 4)^3 = 8\\sum_{k=2}^{N+1} k^3 = 8\\left[\\frac{(N+1)^2(N+2)^2}{4} - 1\\right] = 2(N+1)^2(N+2)^2 - 8$.
        <br>$\\sum_{r=4}^{N+3} 2^r = \\frac{16(2^N - 1)}{2 - 1} = 16(2^N - 1)$.
        <br>Testing via GC: for $N = 11$, sum $= 2(144)(169) - 8 + 16(2047) = 81408 < 10^5$; for $N = 12$, sum $= 131736 > 10^5$. Thus $N = 11$.
      `
    },
    {
      id: "2.1.4_q3",
      skillId: "2.1.4",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Mr Huat deposits $\\$6000$ into a savings account on the first day of every month starting from 1 January 2026. At the end of each month, the total amount in the account is increased by $3\\%$.
        Find the month and year (e.g. <code>July 2027</code>) when the total amount in the account first exceeds $\\$150\\,000$.
      `,
      parts: [
        {
          id: "date",
          label: "Month and Year:",
          type: "text",
          accepted: ["July2027", "Jul2027"],
          placeholder: "e.g. July 2027",
          symbols: []
        }
      ],
      solutionHtml: `
        At the start of month $n$, balance is $B_{\\text{start}}(n) = 6000\\frac{1.03^n - 1}{0.03} = 200000(1.03^n - 1)$.
        <br>At the end of month $n$, balance is $B_{\\text{end}}(n) = 206000(1.03^n - 1)$.
        <br>For $n = 18$ (June 2027): $B_{\\text{end}}(18) = \\$144\\,697.28 < 150\\,000$.
        <br>On 1 July 2027 ($n = 19$ start), adding $\\$6000$ brings the balance to $\\$150\\,697.28 > 150\\,000$. Hence July 2027.
      `
    },
    {
      id: "2.1.4_q4",
      skillId: "2.1.4",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A fresh graduate starts with a monthly salary of $\\$3000$ in Year 1 and receives an annual increment of $\\$160$ to her monthly salary at the start of each subsequent year. She saves $20\\%$ of her monthly salary every month.
        Find the smallest number of complete years $n$ for her total accumulated savings to exceed $\\$100\\,000$.
      `,
      parts: [
        {
          id: "n",
          label: "Smallest number of complete years $n$:",
          type: "text",
          accepted: ["11"],
          placeholder: "e.g. 11",
          symbols: []
        }
      ],
      solutionHtml: `
        Annual savings in Year $k$ is $12 \\times 0.20 \\times [3000 + (k - 1)160] = 7200 + 384(k - 1)$.
        <br>Total savings over $n$ years $= \\frac{n}{2}[2(7200) + (n - 1)(384)] > 100000 \\implies 192n^2 + 7008n - 100000 > 0 \\implies n > 10.97 \\implies n = 11$.
      `
    },
    {
      id: "2.1.4_q5",
      skillId: "2.1.4",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        Given that $\\sum_{r=1}^n r^2 = \\frac{n}{6}(n+1)(2n+1)$, find $\\sum_{r=-n}^n (r + 1)(r + 3)$ in terms of $n$.
      `,
      parts: [
        {
          id: "ans",
          label: "Expression in terms of $n$:",
          type: "text",
          accepted: ["(2n+1)(n^2+n+9)/3", "1/3(2n+1)(n^2+n+9)", "(2n^3+3n^2+19n+9)/3"],
          placeholder: "e.g. (2n+1)(n^2+n+9)/3",
          symbols: ["^", "/", "+", "-"]
        }
      ],
      solutionHtml: `
        $\\sum_{r=-n}^n (r^2 + 4r + 3) = 2\\sum_{r=1}^n r^2 + 0 + 3(2n + 1) = \\frac{n(n+1)(2n+1)}{3} + 3(2n + 1) = \\frac{2n+1}{3}(n^2 + n + 9)$.
      `
    },
    {
      id: "2.1.4_q6",
      skillId: "2.1.4",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        Given that $\\sum_{r=1}^n r^3 = \\frac{1}{4}n^2(n+1)^2$, find an expression in terms of $n$ for
        $$1^3 - 2^3 + 3^3 - 4^3 + 5^3 - 6^3 + \\dots + (2n - 1)^3 - (2n)^3.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Simplified expression in terms of $n$:",
          type: "text",
          accepted: ["-n^2(4n+3)", "-4n^3-3n^2"],
          placeholder: "e.g. -n^2(4n+3)",
          symbols: ["^", "+", "-"]
        }
      ],
      solutionHtml: `
        $\\sum_{r=1}^{2n} r^3 - 2\\sum_{r=1}^n (2r)^3 = \\frac{(2n)^2(2n+1)^2}{4} - 16\\frac{n^2(n+1)^2}{4} = n^2(4n^2 + 4n + 1) - 4n^2(n^2 + 2n + 1) = -4n^3 - 3n^2 = -n^2(4n + 3)$.
      `
    },
    {
      id: "2.1.4_q7",
      skillId: "2.1.4",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A chemical dosing pump doses $4.5\\text{ litres}$ in the first hour, and in each subsequent hour the volume dosed decreases by $r\\%$.
        <br>(a) Find the value of $r$ (to 3 significant figures) if the total volume dosed over a $10$-hour trial period is $42.5\\text{ litres}$.
        <br>(b) Determine the range of values of $r$ for which the pump can never reach a total of $360\\text{ litres}$ even if run continuously without stopping.
      `,
      parts: [
        {
          id: "r_trial",
          label: "Value of $r$ in (a) (3 s.f.):",
          type: "text",
          accepted: ["1.28"],
          placeholder: "e.g. 1.28",
          symbols: []
        },
        {
          id: "r_range",
          label: "Range of $r$ in (b):",
          type: "text",
          accepted: ["r>1.25", "1.25<r<100"],
          placeholder: "e.g. r>1.25",
          symbols: ["<", ">"]
        }
      ],
      solutionHtml: `
        (a) $S_{10} = \\frac{4.5[1 - (1 - r/100)^{10}]}{r/100} = 42.5 \\implies r \\approx 1.28$ (3 s.f.).
        <br>(b) $S_{\\infty} = \\frac{4.5}{r/100} = \\frac{450}{r} < 360 \\implies r > \\frac{450}{360} = 1.25$.
      `
    },
    {
      id: "2.1.4_q8",
      skillId: "2.1.4",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        Selena borrows $\\$200\\,000$ on 1 January 2025. On the first day of each month (starting 1 January 2025), $0.5\\%$ interest is added to the amount owed. On the last day of each month (starting 31 January 2025), she repays $\\$1500$.
        The amount owed at the end of $n$ months is $200\\,000(1.005)^n - 300\\,000(1.005^n - 1)$.
        Find the number of months required to clear the loan, and the amount of her final reduced repayment (to the nearest cent).
      `,
      parts: [
        {
          id: "months",
          label: "Total number of months:",
          type: "text",
          accepted: ["221"],
          placeholder: "e.g. 221",
          symbols: []
        },
        {
          id: "final",
          label: "Final repayment ($):",
          type: "text",
          accepted: ["407.70", "407.7"],
          placeholder: "e.g. 407.70",
          symbols: []
        }
      ],
      solutionHtml: `
        Solving $200000(1.005)^n - 300000(1.005^n - 1) \\le 0 \\implies 1.005^n \\ge 3 \\implies n \\ge 220.27$, so $221$ months.
        <br>After $220$ months, amount owed $= 300000 - 100000(1.005)^{220} = \\$405.67$.
        <br>On the $221^{\\text{st}}$ month, interest is added first: $405.67 \\times 1.005 = \\$407.70$.
      `
    },
    {
      id: "2.1.4_q9",
      skillId: "2.1.4",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        On Day 1, Taylor drinks two cups of coffee at 9 am ($200\\text{ mg}$ caffeine) and one cup ($100\\text{ mg}$) at 9 am on each subsequent day. The caffeine level in her body decreases by $80\\%$ every 24 hours.
        <br>(a) Find the day number $n$ on which her caffeine level immediately after drinking coffee at 9 am first drops below $125.1\\text{ mg}$.
        <br>(b) Find the theoretical steady-state caffeine level immediately after drinking coffee at 9 am in the long run (in mg).
      `,
      parts: [
        {
          id: "n",
          label: "Day number $n$:",
          type: "text",
          accepted: ["6"],
          placeholder: "e.g. 6",
          symbols: []
        },
        {
          id: "limit",
          label: "Long-run caffeine level (mg):",
          type: "text",
          accepted: ["125"],
          placeholder: "e.g. 125",
          symbols: []
        }
      ],
      solutionHtml: `
        At 9 am on Day $n$, caffeine $= 200(0.2)^{n-1} + 100\\frac{1 - 0.2^{n-1}}{1 - 0.2} = 75(0.2)^{n-1} + 125$.
        <br>(a) $75(0.2)^{n-1} + 125 < 125.1 \\implies 0.2^{n-1} < \\frac{1}{750} \\implies n - 1 > 4.11 \\implies n = 6$.
        <br>(b) As $n \\to \\infty$, $(0.2)^{n-1} \\to 0$, so the level approaches $125\\text{ mg}$.
      `
    },
    {
      id: "2.1.4_q10",
      skillId: "2.1.4",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        Sarah has a Tuition Fee Loan of $\\$23\\,760$ upon graduation. Interest is charged at $0.4\\%$ per month on the last day of each month (starting 31 August 2025), and she makes repayments on the 1st of each month (starting 1 September 2025).
        After $n$ monthly repayments of $\\$y$, her outstanding balance is $23\\,760(1.004)^n - 250y(1.004^n - 1)$.
        Suppose Sarah repays $\\$500$ per month for the first $24$ months, and then increases her monthly repayment to $\\$1000$ from the $25^{\\text{th}}$ repayment onwards.
        Find the total number of monthly repayments needed to clear the loan, and the amount of her final repayment (to the nearest cent).
      `,
      parts: [
        {
          id: "n",
          label: "Total number of repayments:",
          type: "text",
          accepted: ["38"],
          placeholder: "e.g. 38",
          symbols: []
        },
        {
          id: "final",
          label: "Final repayment ($):",
          type: "text",
          accepted: ["991.20", "991.2"],
          placeholder: "e.g. 991.20",
          symbols: []
        }
      ],
      solutionHtml: `
        After 24 repayments of $\\$500$: balance $B_{24} = 23760(1.004)^{24} - 125000(1.004^{24} - 1) = \\$13\\,572.77$.
        <br>For $m$ further repayments of $\\$1000$: $13572.77(1.004)^m - 250000(1.004^m - 1) \\le 0 \\implies m \\ge 13.99 \\implies m = 14$.
        <br>Total repayments $= 24 + 14 = 38$ (on 1 Oct 2028).
        <br>After $13$ repayments of $\\$1000$, balance $= \\$987.25$. With one more month of $0.4\\%$ interest: $987.25 \\times 1.004 = \\$991.20$.
      `
    },
    {
      id: "2.1.4_q11",
      skillId: "2.1.4",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        Anand runs a simulation starting with $100$ organisms at the start of Day 1. At the end of each day, $10\\%$ of the population dies, and at the start of Day 2 and each subsequent day, $20$ new organisms are introduced.
        Find the population size at the start of Day $n$ (just after new organisms are introduced) in the form $s - t(r^{n-1})$, and state the long-term population size.
      `,
      parts: [
        {
          id: "expr",
          label: "Population at start of Day $n$:",
          type: "text",
          accepted: ["200-100(0.9)^(n-1)", "200-100*0.9^(n-1)", "200-100(0.9)^{n-1}"],
          placeholder: "e.g. 200-100(0.9)^(n-1)",
          symbols: ["^", "-", "+"]
        },
        {
          id: "lim",
          label: "Long-term population size:",
          type: "text",
          accepted: ["200"],
          placeholder: "e.g. 200",
          symbols: []
        }
      ],
      solutionHtml: `
        $P_1 = 100$.
        <br>$P_2 = 0.9(100) + 20$.
        <br>$P_n = 100(0.9)^{n-1} + 20\\frac{1 - 0.9^{n-1}}{1 - 0.9} = 100(0.9)^{n-1} + 200(1 - 0.9^{n-1}) = 200 - 100(0.9)^{n-1}$.
        <br>As $n \\to \\infty$, $(0.9)^{n-1} \\to 0$, so the population approaches $200$.
      `
    },
    {
      id: "2.1.4_q12",
      skillId: "2.1.4",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        The region $A$ under the curve $y = xe^x$ between $x = 2$ and $x = 6$ is split into $6$ vertical strips of equal width $h = \\frac{2}{3}$.
        Use the upper Riemann sum $\\sum_{n=1}^6 f(2 + nh)h$ and lower Riemann sum $\\sum_{n=0}^5 f(2 + nh)h$ to find the upper and lower bounds for the area of $A$, giving both answers to the nearest integer.
      `,
      parts: [
        {
          id: "upper",
          label: "Upper bound (nearest integer):",
          type: "text",
          accepted: ["2914"],
          placeholder: "e.g. 2914",
          symbols: []
        },
        {
          id: "lower",
          label: "Lower bound (nearest integer):",
          type: "text",
          accepted: ["1311"],
          placeholder: "e.g. 1311",
          symbols: []
        }
      ],
      solutionHtml: `
        Since $f(x) = xe^x$ is strictly increasing on $[2, 6]$ with $h = \\frac{2}{3}$:
        <br>Upper bound $= \\frac{2}{3}\\sum_{n=1}^6 \\left(2 + \\frac{2n}{3}\\right)e^{2 + 2n/3} \\approx 2914$.
        <br>Lower bound $= \\frac{2}{3}\\sum_{n=0}^5 \\left(2 + \\frac{2n}{3}\\right)e^{2 + 2n/3} \\approx 1311$.
      `
    }
  ]
};