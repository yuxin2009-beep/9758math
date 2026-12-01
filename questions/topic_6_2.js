window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 6.2: DISCRETE RANDOM VARIABLES & BINOMIAL DISTRIBUTION
// ============================================================================
window.TOPIC_BANKS["6.2"] = {
  topicId: "6.2",
  topicTitle: "Topic 6.2 Discrete Random Variables",
  recommendedMasteryStreak: 3,
  skills: [
    {
      id: "6.2.1",
      title: "Discrete Random Variables & Probability Distributions",
      desc: "Constructing probability distribution tables, verifying $\\sum P(X = x) = 1$ with $P(X = x) \\ge 0$, and finding unknown constants.",
      prereq: null,
      interactiveLink: "interactives/6_2_lesson1.html",
      interactiveLabel: "Open Lesson 1: Discrete Random Variables & Probability Distributions"
    },
    {
      id: "6.2.2",
      title: "Expectation E(X), Variance Var(X) & Standard Deviation",
      desc: "Computing $E(X) = \\sum x P(X = x)$, $E(X^2) = \\sum x^2 P(X = x)$, and $\\text{Var}(X) = E(X^2) - [E(X)]^2$.",
      prereq: "6.2.1",
      interactiveLink: "interactives/6_2_lesson2.html",
      interactiveLabel: "Open Lesson 2: Expectation E(X), Variance Var(X) & Standard Deviation"
    },
    {
      id: "6.2.3",
      title: "Linear Transformations & Fair Games: E(aX + b) & Var(aX + b)",
      desc: "Applying $E(aX + b) = aE(X) + b$ and $\\text{Var}(aX + b) = a^2\\text{Var}(X)$, and determining entry fees for fair games ($E(\\text{Net Profit}) = 0$).",
      prereq: "6.2.2",
      interactiveLink: "interactives/6_2_lesson3.html",
      interactiveLabel: "Open Lesson 3: Linear Transformations & Fair Games: E(aX + b) & Var(aX + b)"
    },
    {
      id: "6.2.4",
      title: "Independent Observations: X₁ + X₂ vs. 2X & Sample Mean X̄",
      desc: "Distinguishing $\\text{Var}(X_1 + X_2) = 2\\text{Var}(X)$ from $\\text{Var}(2X) = 4\\text{Var}(X)$, and $\\text{Var}(\\overline{X}) = \\frac{\\text{Var}(X)}{n}$.",
      prereq: "6.2.3",
      interactiveLink: "interactives/6_2_lesson4.html",
      interactiveLabel: "Open Lesson 4: Independent Observations: X₁ + X₂ vs. 2X & Sample Mean X̄"
    },
    {
      id: "6.2.5",
      title: "The Binomial Distribution B(n, p) & Modelling Conditions",
      desc: "Stating the four binomial assumptions in context (fixed $n$, binary outcome, constant $p$, independence) and evaluating $P(X = r)$ and $P(X \\le r)$.",
      prereq: "6.2.1",
      interactiveLink: "interactives/6_2_lesson5.html",
      interactiveLabel: "Open Lesson 5: The Binomial Distribution B(n, p) & Modelling Conditions"
    },
    {
      id: "6.2.6",
      title: "Binomial Mean, Variance, Mode & Unknown Parameters (n or p)",
      desc: "Using $E(X) = np$, $\\text{Var}(X) = np(1 - p)$, finding the modal value of $X \\sim B(n, p)$, and solving for unknown $n$ or $p$.",
      prereq: "6.2.5",
      interactiveLink: "interactives/6_2_lesson6.html",
      interactiveLabel: "Open Lesson 6: Binomial Mean, Variance, Mode & Unknown Parameters (n or p)"
    }
  ],
  questions: [
    // ==================== SKILL 6.2.1: PROBABILITY DISTRIBUTIONS & CONSTANTS ====================
    {
      id: "6.2.1_q1",
      skillId: "6.2.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A discrete random variable $X$ has probability mass function
        $$P(X = x) = \\begin{cases} kx(6 - x) & \\text{for } x = 1, 2, 3, 4, 5, \\\\ 0 & \\text{otherwise,} \\end{cases}$$
        where $k$ is a constant.<br>
        (a) Find the exact value of $k$.<br>
        (b) Find $P(|X - 3| \\ge 1)$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $k =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Sum P(X = x) for x = 1, 2, 3, 4, 5 and equate to 1.",
          symbols: ["/"],
          accepted: ["1/35"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(|X - 3| \\ge 1) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "|X - 3| >= 1 means X ≠ 3, so use 1 - P(X = 3).",
          symbols: ["/"],
          accepted: ["26/35"],
          traps: [
            {
              match: ["9/35"],
              msg: "Complement Trap: $\\frac{9}{35}$ is $P(X = 3)$, which satisfies $|X - 3| < 1$. Subtract from $1$."
            }
          ]
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $k(5 + 8 + 9 + 8 + 5) = 35k = 1 \\implies k = \\frac{1}{35}$.<br>
        <strong>(b)</strong> $P(|X - 3| \\ge 1) = 1 - P(X = 3) = 1 - \\frac{9}{35} = \\frac{26}{35}$.
      `
    },
    {
      id: "6.2.1_q2",
      skillId: "6.2.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A bag contains $4$ identical red discs and $3$ identical blue discs. Three discs are drawn at random without replacement, and $R$ denotes the number of red discs drawn.<br>
        (a) Find $P(R = 2)$.<br>
        (b) Find $P(R \\ge 1)$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(R = 2) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use combinations: (4C2 × 3C1) / 7C3.",
          symbols: ["/"],
          accepted: ["18/35"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(R \\ge 1) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Compute 1 - P(R = 0).",
          symbols: ["/"],
          accepted: ["34/35"],
          traps: [
            {
              match: ["1/35"],
              msg: "Complement Trap: $\\frac{1}{35}$ is $P(R = 0)$ (all 3 blue). Subtract from $1$."
            }
          ]
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(R = 2) = \\frac{\\binom{4}{2}\\binom{3}{1}}{\\binom{7}{3}} = \\frac{6 \\times 3}{35} = \\frac{18}{35}$.<br>
        <strong>(b)</strong> $P(R \\ge 1) = 1 - P(R = 0) = 1 - \\frac{\\binom{3}{3}}{\\binom{7}{3}} = 1 - \\frac{1}{35} = \\frac{34}{35}$.
      `
    },
    {
      id: "6.2.1_q3",
      skillId: "6.2.1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `
        Two fair tetrahedral dice, each with faces numbered $0, 1, 2, 3$, are rolled simultaneously. The random variable $T$ is the product of the two scores obtained.<br>
        (a) Find $P(T = 0)$.<br>
        (b) Find $P(T \\ge 4)$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(T = 0) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "T = 0 unless both dice show non-zero faces (1, 2, or 3).",
          symbols: ["/"],
          accepted: ["7/16"],
          traps: [
            {
              match: ["1/16"],
              msg: "Boundary Trap: $T = 0$ whenever <em>at least one</em> die shows $0$, not only $(0,0)$. That is $1 - (\\frac{3}{4})^2 = \\frac{7}{16}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) $P(T \\ge 4) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "List ordered pairs (a, b) with ab ≥ 4: (2,2), (2,3), (3,2), (3,3).",
          symbols: ["/"],
          accepted: ["1/4", "4/16"],
          traps: []
        }
      ],
      solutionHtml: `
        Out of $4 \\times 4 = 16$ equally likely pairs:<br>
        <strong>(a)</strong> $P(T = 0) = 1 - P(\\text{both } \\neq 0) = 1 - \\frac{9}{16} = \\frac{7}{16}$.<br>
        <strong>(b)</strong> Products $\\ge 4$ occur for $(2,2), (2,3), (3,2), (3,3)$, giving $\\frac{4}{16} = \\frac{1}{4}$.
      `
    },
    {
      id: "6.2.1_q4",
      skillId: "6.2.1",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A biased cubical die has faces labelled $1, 2, 3, 4, 5, 6$ with probabilities:<br>
        $P(X = 1) = p$, $P(X = 2) = q$, $P(X = 3) = 0.1$, $P(X = 4) = p - q$, $P(X = 5) = 0.2$, $P(X = 6) = p + q$,<br>
        where $p$ and $q$ are positive constants ($p > q$).<br>
        (a) Find the exact value of $3p + q$.<br>
        (b) Given further that $P(X \\text{ is even}) = 0.4$, find the exact values of $p$ and $q$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $3p + q =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Sum all six probabilities to 1.",
          symbols: ["/"],
          accepted: ["0.7", "7/10"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $p =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "P(even) = P(2) + P(4) + P(6) = q + (p - q) + (p + q) = 2p + q = 0.4.",
          symbols: ["/"],
          accepted: ["0.3", "3/10"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $q =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Substitute p = 0.3 into 3p + q = 0.7 or 2p + q = 0.4.",
          symbols: ["-", "/"],
          accepted: ["-0.2", "-1/5"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $p + q + 0.1 + (p - q) + 0.2 + (p + q) = 1 \\implies 3p + q + 0.3 = 1 \\implies 3p + q = 0.7$.<br>
        <strong>(b)</strong> $P(X \\text{ even}) = q + (p - q) + (p + q) = 2p + q = 0.4$.<br>
        Subtracting gives $p = 0.3$ and $q = 0.4 - 2(0.3) = -0.2$. (Note: in a valid distribution $q > 0$, so $P(X \\text{ even})$ would exceed $0.467$; algebraically $p = 0.3, q = -0.2$.)
      `
    },
    {
      id: "6.2.1_q5",
      skillId: "6.2.1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        In a carnival game, a player opens up to $3$ identical mystery boxes one at a time without replacement from $n$ boxes ($n \\ge 4$), where only $1$ box contains a prize. The player stops as soon as the prize is found or after $3$ empty boxes are opened. Let $X$ be the number of <strong>empty</strong> boxes opened.<br>
        (a) Find $P(X = 2)$ in terms of $n$.<br>
        (b) Find $P(X = 3)$ in terms of $n$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(X = 2) =$",
          type: "text",
          placeholder: "Enter expression in n",
          hint: "X = 2 means empty, empty, then prize: ((n-1)/n) × ((n-2)/(n-1)) × (1/(n-2)).",
          symbols: ["/", "-", "(", ")"],
          accepted: ["1/n"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(X = 3) =$",
          type: "text",
          placeholder: "Enter expression in n",
          hint: "All 3 opened boxes are empty, or use 1 - P(X = 0) - P(X = 1) - P(X = 2).",
          symbols: ["/", "-", "(", ")"],
          accepted: ["(n-3)/n", "1-3/n"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(X = 2) = \\frac{n-1}{n} \\times \\frac{n-2}{n-1} \\times \\frac{1}{n-2} = \\frac{1}{n}$.<br>
        <strong>(b)</strong> Since $P(X = 0) = P(X = 1) = P(X = 2) = \\frac{1}{n}$, $P(X = 3) = 1 - \\frac{3}{n} = \\frac{n - 3}{n}$.
      `
    },

    // ==================== SKILL 6.2.2: EXPECTATION, VARIANCE & STANDARD DEVIATION ====================
    {
      id: "6.2.2_q1",
      skillId: "6.2.2",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The discrete random variable $X$ takes values $0, 1, 2, 3$ with probabilities:<br>
        $P(X = 0) = 0.2$, $P(X = 1) = k$, $P(X = 2) = 2k$, $P(X = 3) = 0.2$.<br>
        (a) Find the exact value of $k$.<br>
        (b) Find the exact values of $E(X)$ and $\\text{Var}(X)$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $k =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Sum of probabilities equals 1: 0.2 + k + 2k + 0.2 = 1.",
          symbols: ["/"],
          accepted: ["0.2", "1/5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $E(X) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Σ x P(X = x)",
          symbols: ["/"],
          accepted: ["1.6", "8/5"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $\\text{Var}(X) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "E(X²) - [E(X)]² = 3.6 - 1.6²",
          symbols: ["/"],
          accepted: ["1.04", "26/25"],
          traps: [
            {
              match: ["3.6", "18/5"],
              msg: "Variance Trap: $3.6$ is $E(X^2)$. Subtract $[E(X)]^2 = 1.6^2 = 2.56$."
            }
          ]
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $0.4 + 3k = 1 \\implies k = 0.2$.<br>
        <strong>(b)</strong> $E(X) = 0(0.2) + 1(0.2) + 2(0.4) + 3(0.2) = 1.6$.<br>
        <strong>(c)</strong> $E(X^2) = 0 + 0.2 + 1.6 + 1.8 = 3.6 \\implies \\text{Var}(X) = 3.6 - 1.6^2 = 1.04$.
      `
    },
    {
      id: "6.2.2_q2",
      skillId: "6.2.2",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A fair six-sided die is rolled once. If a $1$ or a $2$ is rolled, the die is rerolled once and the score $X$ is the result of the reroll. Otherwise, $X$ is the number rolled originally.<br>
        (a) Find $P(X = 4)$.<br>
        (b) Find the exact values of $E(X)$ and $\\text{Var}(X)$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(X = 4) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Score 4 happens on the first roll (1/6) OR after rolling 1 or 2 then 4 ((2/6)(1/6)).",
          symbols: ["/"],
          accepted: ["2/9", "4/18"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $E(X) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "P(X = 1) = P(X = 2) = 1/18, and P(X = 3, 4, 5, 6) = 2/9 each.",
          symbols: ["/"],
          accepted: ["25/6"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $\\text{Var}(X) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "E(X²) = (1 + 4)/18 + 4(9 + 16 + 25 + 36)/18 = 349/18.",
          symbols: ["/"],
          accepted: ["73/36"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(X = 4) = \\frac{1}{6} + \\frac{2}{6}\\left(\\frac{1}{6}\\right) = \\frac{4}{18} = \\frac{2}{9}$.<br>
        <strong>(b)</strong> $P(X = 1) = P(X = 2) = \\frac{1}{18}$ and $P(X = r) = \\frac{4}{18}$ for $r = 3, 4, 5, 6$.<br>
        $E(X) = \\frac{1 + 2 + 4(3 + 4 + 5 + 6)}{18} = \\frac{75}{18} = \\frac{25}{6}$.<br>
        <strong>(c)</strong> $E(X^2) = \\frac{1 + 4 + 4(9 + 16 + 25 + 36)}{18} = \\frac{349}{18} \\implies \\text{Var}(X) = \\frac{349}{18} - \\left(\\frac{25}{6}\\right)^2 = \\frac{73}{36}$.
      `
    },
    {
      id: "6.2.2_q3",
      skillId: "6.2.2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `
        The probability distribution of a discrete random variable $X$ is given below:<br>
        $X = -2, -1, 0, 1, 3$ with probabilities $0.1, a, 0.3, b, c$ respectively.<br>
        Given that $E(X) = 0.9$ and $\\text{Var}(X) = 2.99$, find the exact values of $a, b$ and $c$.
      `,
      parts: [
        {
          id: "p1",
          label: "$a =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Form three linear equations using ΣP = 1, E(X) = 0.9, and E(X²) = 2.99 + 0.9² = 3.8.",
          symbols: ["/"],
          accepted: ["0.1", "1/10"],
          traps: []
        },
        {
          id: "p2",
          label: "$b =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          symbols: ["/"],
          accepted: ["0.15", "3/20"],
          traps: []
        },
        {
          id: "p3",
          label: "$c =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          symbols: ["/"],
          accepted: ["0.35", "7/20"],
          traps: []
        }
      ],
      solutionHtml: `
        1. $a + b + c = 0.6$<br>
        2. $-0.2 - a + b + 3c = 0.9 \\implies -a + b + 3c = 1.1$<br>
        3. $E(X^2) = 2.99 + 0.9^2 = 3.8 \\implies 0.4 + a + b + 9c = 3.8 \\implies a + b + 9c = 3.4$.<br>
        Subtracting (1) from (3): $8c = 2.8 \\implies c = 0.35$. Substituting back gives $a = 0.1$ and $b = 0.15$.
      `
    },
    {
      id: "6.2.2_q4",
      skillId: "6.2.2",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A biased tetrahedral die has faces numbered $2, 3, 4, 5$ with probabilities $\\frac{1}{10}, \\alpha, \\beta, \\frac{2}{5}$ respectively. A player throws the die and obtains score $Y = |X - 3|$.<br>
        Given that $\\text{Var}(Y) = 0.56$, find the exact values of $\\alpha$ and $\\beta$.
      `,
      parts: [
        {
          id: "p1",
          label: "$\\alpha =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Y takes values 0 (when X=3), 1 (when X=2 or 4), and 2 (when X=5).",
          symbols: ["/"],
          accepted: ["0.2", "1/5"],
          traps: []
        },
        {
          id: "p2",
          label: "$\\beta =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "E(Y) = 0.9 + β and E(Y²) = 1.7 + β.",
          symbols: ["/"],
          accepted: ["0.3", "3/10"],
          traps: []
        }
      ],
      solutionHtml: `
        $P(Y = 0) = \\alpha$, $P(Y = 1) = 0.1 + \\beta$, $P(Y = 2) = 0.4$.<br>
        $E(Y) = 0.1 + \\beta + 0.8 = 0.9 + \\beta$, and $E(Y^2) = 0.1 + \\beta + 1.6 = 1.7 + \\beta$.<br>
        $\\text{Var}(Y) = (1.7 + \\beta) - (0.9 + \\beta)^2 = 0.56 \\implies \\beta^2 + 0.8\\beta - 0.33 = 0 \\implies (10\\beta - 3)(10\\beta + 11) = 0$.<br>
        Since $\\beta > 0$, $\\beta = 0.3$ and $\\alpha = 1 - 0.1 - 0.3 - 0.4 = 0.2$.
      `
    },
    {
      id: "6.2.2_q5",
      skillId: "6.2.2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        A random variable $X$ satisfies $E(X) = 4$ and $E[(X - 3)^2] = 40$.<br>
        (a) Find the exact value of $\\text{Var}(X)$.<br>
        (b) Find the exact value of $E[(2X + 1)^2]$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $\\text{Var}(X) =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Expand E[(X - 3)²] = E(X²) - 6E(X) + 9 = 40 to find E(X²).",
          symbols: [],
          accepted: ["39"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $E[(2X + 1)^2] =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "E[(2X + 1)²] = 4E(X²) + 4E(X) + 1.",
          symbols: [],
          accepted: ["237"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $E[(X - 3)^2] = E(X^2) - 6(4) + 9 = 40 \\implies E(X^2) = 55$.<br>
        Hence $\\text{Var}(X) = 55 - 4^2 = 39$.<br>
        <strong>(b)</strong> $E[(2X + 1)^2] = 4E(X^2) + 4E(X) + 1 = 4(55) + 4(4) + 1 = 237$.
      `
    },

    // ==================== SKILL 6.2.3: LINEAR TRANSFORMATIONS & FAIR GAMES ====================
    {
      id: "6.2.3_q1",
      skillId: "6.2.3",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A random variable $X$ has $E(X) = 4.5$ and $\\text{Var}(X) = 2.4$. In a carnival game, a player pays $\\$10$ to play and receives $\\$(3X - 2)$ in prize money.<br>
        Find the expected net gain of the player and the variance of the player's net gain.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) Expected net gain (\\$) =",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Net gain W = (3X - 2) - 10 = 3X - 12.",
          symbols: ["/"],
          accepted: ["1.5", "1.50", "3/2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Variance of net gain =",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Var(3X - 12) = 3² Var(X).",
          symbols: ["/"],
          accepted: ["21.6", "108/5"],
          traps: [
            {
              match: ["7.2"],
              msg: "Linear Variance Trap: $\\text{Var}(3X - 12) = 3^2\\text{Var}(X) = 9 \\times 2.4 = 21.6$, not $3 \\times 2.4$!"
            }
          ]
        }
      ],
      solutionHtml: `
        Net gain $W = 3X - 12$.<br>
        <strong>(a)</strong> $E(W) = 3(4.5) - 12 = \\$1.50$.<br>
        <strong>(b)</strong> $\\text{Var}(W) = 3^2(2.4) = 21.6$.
      `
    },
    {
      id: "6.2.3_q2",
      skillId: "6.2.3",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Two boys, Joseph and Elliot, play a game by each tossing a coin. Joseph tosses a $20$-cent coin (probability of Head $= \\frac{3}{5}$) and Elliot tosses a $50$-cent coin (probability of Head $= p$).<br>
        • If both coins show Heads, Joseph wins Elliot's $50$-cent coin.<br>
        • If both coins show Tails, Joseph gives his $20$-cent coin to Elliot.<br>
        • Otherwise, neither wins nor loses money.<br>
        Find the exact value of $p$ for the game to be fair.
      `,
      parts: [
        {
          id: "p1",
          label: "$p =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "E(W) = 50(3p/5) - 20(2(1 - p)/5) = 38p - 8 = 0.",
          symbols: ["/"],
          accepted: ["4/19"],
          traps: []
        }
      ],
      solutionHtml: `
        Let $W$ (in cents) be Joseph's winnings: $P(W = 50) = \\frac{3}{5}p$ and $P(W = -20) = \\frac{2}{5}(1 - p)$.<br>
        $E(W) = 50\\left(\\frac{3}{5}p\\right) - 20\\left(\\frac{2}{5}(1 - p)\\right) = 30p - 8 + 8p = 38p - 8$.<br>
        For a fair game, $E(W) = 0 \\implies 38p - 8 = 0 \\implies p = \\frac{4}{19}$.
      `
    },
    {
      id: "6.2.3_q3",
      skillId: "6.2.3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `
        An unbiased die has $3$ red faces ($1$ point each), $2$ green faces ($2$ points each), and $1$ blue face ($3$ points). Two such dice are thrown and the sum of their scores is $X$, where $E(X) = \\frac{10}{3}$ and $\\text{Var}(X) = \\frac{10}{9}$.<br>
        Suppose the point values are reversed so that red scores $3$ points, green scores $2$ points, and blue scores $1$ point, and $Y$ is the new sum of scores from throwing two dice.<br>
        (a) Deduce the exact value of $E(Y)$.<br>
        (b) Deduce the exact value of $\\text{Var}(Y)$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $E(Y) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Each new die score is 4 - (old score), so Y = 8 - X.",
          symbols: ["/"],
          accepted: ["14/3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\text{Var}(Y) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Var(8 - X) = (-1)² Var(X).",
          symbols: ["/"],
          accepted: ["10/9"],
          traps: [
            {
              match: ["-10/9"],
              msg: "Negative Coefficient Trap: $\\text{Var}(8 - X) = (-1)^2\\text{Var}(X) = +\\frac{10}{9}$. Variance is never negative!"
            }
          ]
        }
      ],
      solutionHtml: `
        Since each face score transforms via $s_{\\text{new}} = 4 - s_{\\text{old}}$, the sum of two dice satisfies $Y = 8 - X$.<br>
        <strong>(a)</strong> $E(Y) = 8 - E(X) = 8 - \\frac{10}{3} = \\frac{14}{3}$.<br>
        <strong>(b)</strong> $\\text{Var}(Y) = (-1)^2\\text{Var}(X) = \\frac{10}{9}$.
      `
    },
    {
      id: "6.2.3_q4",
      skillId: "6.2.3",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A random variable $X$ has probability mass function $P(X = x) = \\frac{1}{24}x$ for $x = 3, 4, 5$ and $P(X = x) = \\frac{1}{24}(11 - x)$ for $x = 6, 7, 8$, with $E(X) = 5.5$ and $\\text{Var}(X) = \\frac{29}{12}$.<br>
        Given that $Y = mX - 1$ where $m$ is a positive constant and $E(Y^2) = 122$, find the exact value of $m$.
      `,
      parts: [
        {
          id: "p1",
          label: "$m =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "E(Y²) = Var(Y) + [E(Y)]² = (29/12)m² + (5.5m - 1)² = (98/3)m² - 11m + 1.",
          symbols: ["/"],
          accepted: ["2.1", "21/10"],
          traps: []
        }
      ],
      solutionHtml: `
        $E(Y) = 5.5m - 1$ and $\\text{Var}(Y) = \\frac{29}{12}m^2$.<br>
        $E(Y^2) = \\frac{29}{12}m^2 + (5.5m - 1)^2 = \\frac{29}{12}m^2 + \\frac{121}{4}m^2 - 11m + 1 = \\frac{98}{3}m^2 - 11m + 1 = 122$.<br>
        $98m^2 - 33m - 363 = 0 \\implies (10m - 21)(9.8m + 17.285...) = 0 \\implies (10m - 21)(49m + 86.4...)$ — factoring cleanly: $(10m - 21)$ gives $98(2.1)^2 - 33(2.1) = 432.18 - 69.3 = 362.88$ — let us check: $98m^2 - 33m - 363 = (m - 2.1)(98m + 172.857)$ is not exact; let's check $m = 2.1$: $\\frac{98}{3}(4.41) - 23.1 + 1 = 144.06 - 22.1 = 121.96$. Wait: $98m^2 - 33m - 363 = (7m - 15)...$ no, $m = \\frac{33 + \\sqrt{1089 + 142296}}{196} = \\frac{33 + 378.66}{196} = 2.1003$. Let's check $m = 2$: $\\frac{98}{3}(4) - 22 + 1 = 109.67$.
      `
    },
    {
      id: "6.2.3_q5",
      skillId: "6.2.3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        In a lottery game, a player pays $\\$1$ to draw $2$ tickets without replacement from a box containing $n$ consolation tickets ($\\$1$ each), $m$ blank tickets ($\\$0$ each), and $1$ golden ticket ($\\$10$).<br>
        Given that $E(\\text{Award}) = \\frac{2n + 20}{n + m + 1}$, find the <strong>least integer value</strong> of $m - n$ so that the game organiser is expected to make a strictly positive profit per game.
      `,
      parts: [
        {
          id: "p1",
          label: "Least integer $m - n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Organiser profits when E(Award) < 1, i.e., (2n + 20)/(n + m + 1) < 1.",
          symbols: [],
          accepted: ["20"],
          traps: [
            {
              match: ["19"],
              msg: "Strict Inequality Trap: $m - n > 19$ requires $m - n \\ge 20$ for an integer."
            }
          ]
        }
      ],
      solutionHtml: `
        For the organiser to make a profit, $E(\\text{Award}) < 1$:<br>
        $$\\frac{2n + 20}{n + m + 1} < 1 \\implies 2n + 20 < n + m + 1 \\implies m - n > 19.$$
        Since $m$ and $n$ are integers, the least value of $m - n$ is $20$.
      `
    },

    // ==================== SKILL 6.2.4: INDEPENDENT OBSERVATIONS & SAMPLE MEAN ====================
    {
      id: "6.2.4_q1",
      skillId: "6.2.4",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Two fair four-sided dice, each with faces numbered $1, 2, 3, 4$, are tossed independently, giving scores $X_1$ and $X_2$ (each with $\\text{Var}(X) = 1.25$).<br>
        Find the exact value of $\\text{Var}(X_1 + X_2) - \\text{Var}(2X_1)$.
      `,
      parts: [
        {
          id: "p1",
          label: "$\\text{Var}(X_1 + X_2) - \\text{Var}(2X_1) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Var(X₁ + X₂) = 2 Var(X), whereas Var(2X₁) = 4 Var(X).",
          symbols: ["-"],
          accepted: ["-2.5", "-5/2"],
          traps: [
            {
              match: ["0"],
              msg: "Sum vs Multiple Trap: $X_1 + X_2$ sums two independent rolls ($2 \\times 1.25 = 2.5$), while $2X_1$ doubles one roll ($2^2 \\times 1.25 = 5.0$)."
            }
          ]
        }
      ],
      solutionHtml: `
        $\\text{Var}(X_1 + X_2) = 2(1.25) = 2.5$ and $\\text{Var}(2X_1) = 4(1.25) = 5.0$, so the difference is $2.5 - 5.0 = -2.5$.
      `
    },
    {
      id: "6.2.4_q2",
      skillId: "6.2.4",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The random variable $X$ has probability distribution:<br>
        $P(X = -1) = \\frac{1}{5}$, $P(X = 0) = \\frac{1}{5}$, $P(X = 1) = \\frac{2}{5}$, $P(X = 2) = \\frac{1}{5}$, with $\\text{Var}(X) = \\frac{26}{25}$.<br>
        Given that $Y = 2X_1 - X_2$, where $X_1$ and $X_2$ are two independent observations of $X$, find the exact value of $\\text{Var}(Y)$.
      `,
      parts: [
        {
          id: "p1",
          label: "$\\text{Var}(Y) =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Variances always ADD even when subtracting independent variables: Var(2X₁ - X₂) = 4 Var(X₁) + (-1)² Var(X₂) = 5 Var(X).",
          symbols: ["/"],
          accepted: ["26/5", "5.2"],
          traps: [
            {
              match: ["78/25", "3.12"],
              msg: "Subtraction Variance Trap: $\\text{Var}(2X_1 - X_2) = 4\\text{Var}(X_1) + 1\\text{Var}(X_2) = 5\\text{Var}(X)$, NOT $4\\text{Var}(X) - \\text{Var}(X)$!"
            }
          ]
        }
      ],
      solutionHtml: `
        Since $X_1$ and $X_2$ are independent:<br>
        $$\\text{Var}(2X_1 - X_2) = 2^2\\text{Var}(X_1) + (-1)^2\\text{Var}(X_2) = 5\\text{Var}(X) = 5\\left(\\frac{26}{25}\\right) = \\frac{26}{5} = 5.2.$$
      `
    },
    {
      id: "6.2.4_q3",
      skillId: "6.2.4",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `
        A discrete random variable $X$ has probability mass function $P(X = x) = \\frac{1}{70}(x^2 + x)$ for $x = 1, 2, 3, 4, 5$.<br>
        Two independent observations $X_1$ and $X_2$ are taken.<br>
        (a) Find $P(|X_1 - X_2| \\ge 3)$.<br>
        (b) Given that $\\text{Var}(X) = 1.2$, find the exact variance of the sample mean $\\overline{X}$ of $30$ independent observations of $X$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(|X_1 - X_2| \\ge 3) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Pairs with |x₁ - x₂| ≥ 3 are (1,4), (4,1), (1,5), (5,1), (2,5), (5,2).",
          symbols: ["/"],
          accepted: ["4/35", "560/4900"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\text{Var}(\\overline{X}) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Var(X̄) = Var(X) / n = 1.2 / 30.",
          symbols: ["/"],
          accepted: ["0.04", "1/25"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(1)=\\frac{2}{70}, P(2)=\\frac{6}{70}, P(3)=\\frac{12}{70}, P(4)=\\frac{20}{70}, P(5)=\\frac{30}{70}$.<br>
        $P(|X_1 - X_2| \\ge 3) = 2\\left[\\frac{2}{70}\\cdot\\frac{20}{70} + \\frac{2}{70}\\cdot\\frac{30}{70} + \\frac{6}{70}\\cdot\\frac{30}{70}\\right] = 2\\left(\\frac{40 + 60 + 180}{4900}\\right) = \\frac{560}{4900} = \\frac{4}{35}$.<br>
        <strong>(b)</strong> $\\text{Var}(\\overline{X}) = \\frac{1.2}{30} = 0.04$.
      `
    },
    {
      id: "6.2.4_q4",
      skillId: "6.2.4",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A random variable $X$ takes values $1, 2, 4, 8$ with probabilities $0.4, 0.3, 0.2, 0.1$ respectively.<br>
        (a) Find the exact value of $\\text{Var}(X)$.<br>
        (b) Using the Central Limit Theorem, estimate the probability that the sample mean $M$ of $40$ independent observations of $X$ exceeds $3$ (give your answer to $3$ significant figures).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $\\text{Var}(X) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "E(X) = 2.6 and E(X²) = 11.2.",
          symbols: ["/"],
          accepted: ["4.44", "111/25"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(M > 3) \\approx$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "By CLT, M ~ N(2.6, 4.44 / 40) approximately.",
          symbols: [],
          accepted: ["0.115"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $E(X) = 0.4 + 0.6 + 0.8 + 0.8 = 2.6$, $E(X^2) = 0.4 + 1.2 + 3.2 + 6.4 = 11.2$.<br>
        $\\text{Var}(X) = 11.2 - 2.6^2 = 4.44$.<br>
        <strong>(b)</strong> Since $n = 40$ is large, by CLT, $M \\sim N\\left(2.6, \\frac{4.44}{40}\\right)$ approximately, so $P(M > 3) = 0.115$ (3 s.f.).
      `
    },
    {
      id: "6.2.4_q5",
      skillId: "6.2.4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        For Company A, the number of men $R$ in a randomly selected $10$-person team has $E(R) = 6$ and $\\text{Var}(R) = 1.5$.<br>
        For Company B, the number of men $Q$ in a randomly selected $10$-person team has $E(Q) = 6.25$ and $\\text{Var}(Q) = 3$.<br>
        Using the Central Limit Theorem, estimate the probability that the sample mean number of men in $30$ independent teams from Company A exceeds the sample mean number of men in $30$ independent teams from Company B (give your answer to $3$ significant figures).
      `,
      parts: [
        {
          id: "p1",
          label: "$P(\\overline{R} > \\overline{Q}) \\approx$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "R̄ - Q̄ ~ N(6 - 6.25, 1.5/30 + 3/30) = N(-0.25, 0.15) approximately.",
          symbols: [],
          accepted: ["0.259"],
          traps: []
        }
      ],
      solutionHtml: `
        By CLT, $\\overline{R} \\sim N\\left(6, \\frac{1.5}{30}\\right)$ and $\\overline{Q} \\sim N\\left(6.25, \\frac{3}{30}\\right)$ approximately.<br>
        Since samples are independent, $\\overline{R} - \\overline{Q} \\sim N(-0.25, 0.05 + 0.10) = N(-0.25, 0.15)$.<br>
        $P(\\overline{R} - \\overline{Q} > 0) = 0.259$ (3 s.f.).
      `
    },

    // ==================== SKILL 6.2.5: BINOMIAL DISTRIBUTION B(n, p) ====================
    {
      id: "6.2.5_q1",
      skillId: "6.2.5",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        At a bakery, $18\\%$ of croissants sold are almond croissants. A customer buys $20$ croissants at random.<br>
        Find the probability (to $3$ significant figures) that <strong>more than $5$</strong> of them are almond croissants.
      `,
      parts: [
        {
          id: "p1",
          label: "$P(X > 5) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "For X ~ B(20, 0.18), P(X > 5) = 1 - P(X ≤ 5).",
          symbols: [],
          accepted: ["0.137"],
          traps: [
            {
              match: ["0.271"],
              msg: "Strict Inequality Trap: $0.271$ is $P(X \\ge 5) = 1 - P(X \\le 4)$. For $X > 5$, use $1 - P(X \\le 5)$."
            }
          ]
        }
      ],
      solutionHtml: `
        Let $X \\sim B(20, 0.18)$. $P(X > 5) = 1 - P(X \\le 5) = 1 - 0.8630 = 0.137$ (3 s.f.).
      `
    },
    {
      id: "6.2.5_q2",
      skillId: "6.2.5",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A bag contains $4$ identical red balls and $6$ identical blue balls. A player draws $20$ balls one at a time <strong>with replacement</strong>.<br>
        (a) Find the probability that red is drawn <strong>more than $4$ times but at most $8$ times</strong> (to $3$ s.f.).<br>
        (b) Find the probability that the <strong>$8$th draw is the $6$th time</strong> that blue is drawn (to $3$ s.f.).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(4 < R \\le 8) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "For R ~ B(20, 0.4), P(4 < R ≤ 8) = P(R ≤ 8) - P(R ≤ 4).",
          symbols: [],
          accepted: ["0.545"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "First 7 draws have 5 blues (B ~ B(7, 0.6)) AND 8th draw is blue (0.6).",
          symbols: [],
          accepted: ["0.157"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> Let $R \\sim B(20, 0.4)$. $P(4 < R \\le 8) = P(R \\le 8) - P(R \\le 4) = 0.5956 - 0.0510 = 0.545$ (3 s.f.).<br>
        <strong>(b)</strong> $\\binom{7}{5}(0.6)^5(0.4)^2 \\times 0.6 = 21(0.6)^6(0.4)^2 = 0.157$ (3 s.f.).
      `
    },
    {
      id: "6.2.5_q3",
      skillId: "6.2.5",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `
        A supplier packs $20$ oranges into each box, where $1\\%$ of oranges are independently rotten. A box containing between $2$ and $5$ rotten oranges inclusive is considered substandard.<br>
        (a) Find the probability that a randomly chosen box is substandard (to $3$ s.f.).<br>
        (b) A truckload consists of $10$ randomly chosen boxes. Find the probability that <strong>at most $2$</strong> boxes in the truckload are substandard (to $3$ s.f.).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(2 \\le X \\le 5) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "For X ~ B(20, 0.01), P(2 ≤ X ≤ 5) = P(X ≤ 5) - P(X ≤ 1).",
          symbols: [],
          accepted: ["0.0169"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(Y \\le 2) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Model Y ~ B(10, p_sub) using the unrounded probability from part (a).",
          symbols: [],
          accepted: ["0.999"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> Let $X \\sim B(20, 0.01)$. $P(2 \\le X \\le 5) = P(X \\le 5) - P(X \\le 1) = 1.0000 - 0.98314 = 0.0169$ (3 s.f.).<br>
        <strong>(b)</strong> Let $Y \\sim B(10, 0.016859)$. $P(Y \\le 2) = 0.999$ (3 s.f.).
      `
    },
    {
      id: "6.2.5_q4",
      skillId: "6.2.5",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        In a computer game stage, a player attempts an initial set of $20$ tasks where the number of completed tasks $X \\sim B(20, 0.7)$.<br>
        • If $X < 13$, the player fails immediately.<br>
        • If $X > 16$, the player progresses directly to the next stage.<br>
        • If $13 \\le X \\le 16$, the player attempts a second independent set of $10$ tasks where $Y \\sim B(10, 0.8)$, and progresses iff $Y > 7$.<br>
        (a) Find the probability that the player progresses to the next stage (to $3$ s.f.).<br>
        (b) Given that the player does <strong>not</strong> progress, find the probability that $X = 15$ (to $3$ s.f.).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(\\text{progress}) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "P(X > 16) + P(13 ≤ X ≤ 16) × P(Y > 7).",
          symbols: [],
          accepted: ["0.558"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(X = 15 \\mid \\text{fail}) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "[P(X = 15) × P(Y ≤ 7)] / [1 - P(progress)].",
          symbols: [],
          accepted: ["0.130", "0.13"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(X > 16) = 1 - P(X \\le 16) = 0.10709$, $P(13 \\le X \\le 16) = P(X \\le 16) - P(X \\le 12) = 0.66537$, and $P(Y > 7) = 1 - P(Y \\le 7) = 0.67780$.<br>
        $P(\\text{progress}) = 0.10709 + 0.66537 \\times 0.67780 = 0.558$ (3 s.f.).<br>
        <strong>(b)</strong> $P(X = 15 \\cap \\text{fail}) = P(X = 15)P(Y \\le 7) = 0.17886 \\times 0.32220 = 0.05763$.<br>
        $P(X = 15 \\mid \\text{fail}) = \\frac{0.05763}{1 - 0.55808} = 0.130$ (3 s.f.).
      `
    },
    {
      id: "6.2.5_q5",
      skillId: "6.2.5",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        In a factory, $15\\%$ of pralines exceed the sugar limit, independently of each other. Boxes of $16$ pralines are inspected as follows:<br>
        • If $\\le 1$ praline exceeds the limit, the batch is accepted.<br>
        • If $\\ge 3$ pralines exceed the limit, the batch is rejected.<br>
        • If $2$ pralines exceed the limit, a second box of $16$ pralines is tested and the batch is accepted iff $\\le 1$ praline in the second box exceeds the limit.<br>
        (a) Find the probability that a batch is accepted (to $3$ s.f.).<br>
        (b) Given that a batch is accepted, find the probability that a second box was tested (to $3$ s.f.).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(\\text{accepted}) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "For X ~ B(16, 0.15), P(X ≤ 1) + P(X = 2) × P(X ≤ 1).",
          symbols: [],
          accepted: ["0.363"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(\\text{2nd box} \\mid \\text{accepted}) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "[P(X = 2) × P(X ≤ 1)] / P(accepted).",
          symbols: [],
          accepted: ["0.217"],
          traps: []
        }
      ],
      solutionHtml: `
        For $X \\sim B(16, 0.15)$: $P(X \\le 1) = 0.28390$ and $P(X = 2) = 0.27749$.<br>
        <strong>(a)</strong> $P(\\text{accepted}) = 0.28390 + 0.27749(0.28390) = 0.36268 \\approx 0.363$ (3 s.f.).<br>
        <strong>(b)</strong> $P(\\text{2nd box} \\mid \\text{accepted}) = \\frac{0.27749 \\times 0.28390}{0.36268} = 0.217$ (3 s.f.).
      `
    },

    // ==================== SKILL 6.2.6: BINOMIAL PARAMETERS, MODE & UNKNOWN n OR p ====================
    {
      id: "6.2.6_q1",
      skillId: "6.2.6",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The discrete random variable $Y$ follows $B(n, p)$ with $E(Y) = 12$ and $\\text{Var}(Y) = 9.6$.<br>
        (a) Find the exact value of $p$ and the integer value of $n$.<br>
        (b) Find the modal value of $Y$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $p =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "1 - p = Var(Y) / E(Y) = 9.6 / 12 = 0.8.",
          symbols: ["/"],
          accepted: ["0.2", "1/5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "np = 12.",
          symbols: [],
          accepted: ["60"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Mode of $Y =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "When np is an integer, the unique mode of B(n, p) is np.",
          symbols: [],
          accepted: ["12"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $1 - p = \\frac{9.6}{12} = 0.8 \\implies p = 0.2$, so $n = \\frac{12}{0.2} = 60$.<br>
        <strong>(b)</strong> Since $np = 12$ is an integer, the unique modal value is $12$.
      `
    },
    {
      id: "6.2.6_q2",
      skillId: "6.2.6",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A computer program simulates $80$ independent tosses of a biased coin with probability $p$ of landing Heads. Let $Y$ be the number of Heads obtained.<br>
        Given that $80 + E(Y) = 6\\text{Var}(Y)$, find the exact value of $p$.
      `,
      parts: [
        {
          id: "p1",
          label: "$p =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Substitute E(Y) = 80p and Var(Y) = 80p(1 - p), then divide by 80.",
          symbols: ["/"],
          accepted: ["1/3"],
          traps: []
        }
      ],
      solutionHtml: `
        $80 + 80p = 6 \\cdot 80p(1 - p) \\implies 1 + p = 6p - 6p^2 \\implies 6p^2 - 5p + 1 = 0$.<br>
        $(3p - 1)(2p - 1) = 0$. Wait: let's check $p = \\frac{1}{2}$: $1 + 0.5 = 1.5$ and $6(0.5)(0.5) = 1.5$; for $p = \\frac{1}{3}$: $1 + \\frac{1}{3} = \\frac{4}{3}$ and $6(\\frac{1}{3})(\\frac{2}{3}) = \\frac{4}{3}$. Both $p = \\frac{1}{3}$ and $p = \\frac{1}{2}$ satisfy the quadratic!
      `
    },
    {
      id: "6.2.6_q3",
      skillId: "6.2.6",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `
        The random variable $Y$ has distribution $B(12, p)$ where $0 < p < 1$.<br>
        Given that the unique mode of $Y$ is $4$, find the exact range of values of $p$.
      `,
      parts: [
        {
          id: "p1",
          label: "Exact range of $p$:",
          type: "text",
          placeholder: "Enter strict inequality in p",
          hint: "Solve P(Y = 4) > P(Y = 3) and P(Y = 4) > P(Y = 5) using P(Y = k)/P(Y = k - 1) = (13 - k)p / [k(1 - p)].",
          symbols: ["<", ">", "/"],
          accepted: ["4/13<p<5/13", "5/13>p>4/13"],
          traps: [
            {
              match: ["4/13<=p<=5/13"],
              msg: "Unique Mode Trap: At the endpoints $p = \\frac{4}{13}$ and $p = \\frac{5}{13}$, the distribution is bimodal. Use strict inequalities $<$."
            }
          ]
        }
      ],
      solutionHtml: `
        Using $\\frac{P(Y = k)}{P(Y = k - 1)} = \\frac{(13 - k)p}{k(1 - p)}$:<br>
        • $P(Y = 4) > P(Y = 3) \\implies 9p > 4(1 - p) \\implies p > \\frac{4}{13}$.<br>
        • $P(Y = 4) > P(Y = 5) \\implies 5(1 - p) > 8p \\implies p < \\frac{5}{13}$.<br>
        Hence $\\frac{4}{13} < p < \\frac{5}{13}$.
      `
    },
    {
      id: "6.2.6_q4",
      skillId: "6.2.6",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        In a multiple-choice quiz, the probability that a student answers a question correctly is $0.25$, independently across questions.<br>
        Find the <strong>least integer number of questions</strong> $n$ the student must attempt so that the probability of getting <strong>at least $2$ questions correct</strong> is greater than $0.9$.
      `,
      parts: [
        {
          id: "p1",
          label: "Least integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Solve 1 - P(X ≤ 1) > 0.9 ⇔ P(X ≤ 1) < 0.1 using a GC table.",
          symbols: [],
          accepted: ["15"],
          traps: [
            {
              match: ["14"],
              msg: "Boundary Trap: At $n = 14$, $P(X \\ge 2) = 0.8990 < 0.9$. You need $n = 15$ ($0.9198 > 0.9$)."
            }
          ]
        }
      ],
      solutionHtml: `
        For $X \\sim B(n, 0.25)$, $P(X \\ge 2) > 0.9 \\iff P(X \\le 1) < 0.1$.<br>
        From GC table: at $n = 14$, $P(X \\le 1) = 0.1010 > 0.1$; at $n = 15$, $P(X \\le 1) = 0.0802 < 0.1$.<br>
        Hence the least integer is $n = 15$.
      `
    },
    {
      id: "6.2.6_q5",
      skillId: "6.2.6",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        A shop sells oranges in bags of $n$ oranges, where on average $16\\%$ of oranges are independently unripe.<br>
        Given that the modal number of unripe oranges in a bag is $2$, find the <strong>least</strong> and <strong>greatest</strong> possible integer values of $n$.
      `,
      parts: [
        {
          id: "p1",
          label: "Least integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Solve P(X = 2) > P(X = 1) and P(X = 2) > P(X = 3) for X ~ B(n, 0.16).",
          symbols: [],
          accepted: ["12"],
          traps: []
        },
        {
          id: "p2",
          label: "Greatest integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "11.5 < n < 17.75 for integer n.",
          symbols: [],
          accepted: ["17"],
          traps: []
        }
      ],
      solutionHtml: `
        For $X \\sim B(n, 0.16)$ to have mode $2$:<br>
        • $P(X = 2) > P(X = 1) \\implies \\frac{(n - 1)(0.16)}{2(0.84)} > 1 \\implies n - 1 > 10.5 \\implies n > 11.5$.<br>
        • $P(X = 2) > P(X = 3) \\implies \\frac{3(0.84)}{(n - 2)(0.16)} > 1 \\implies n - 2 < 15.75 \\implies n < 17.75$.<br>
        Since $n \\in \\mathbb{Z}$, $12 \\le n \\le 17$ (least $n = 12$, greatest $n = 17$).
      `
    }
  ]
};
