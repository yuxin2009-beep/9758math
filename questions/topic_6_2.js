window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 6.2: DISCRETE RANDOM VARIABLES
// ============================================================================
window.TOPIC_BANKS["6.2"] = {
  topicId: "6.2",
  topicTitle: "Topic 6.2 Discrete Random Variables",
  skills: [
    {
      id: "6.2.1",
      title: "Lesson 1: Discrete Random Variables & Probability Distributions",
      desc: "Constructing probability distribution tables, verifying $\\sum P(X = x) = 1$ with $P(X = x) \\ge 0$, and finding unknown constants.",
      prereq: null,
      interactiveLink: "interactives/6_2_lesson1.html",
      interactiveLabel: "Open Lesson 1: Discrete Random Variables & Probability Distributions"
    },
    {
      id: "6.2.2",
      title: "Lesson 2: Expectation E(X), Variance Var(X) & Standard Deviation",
      desc: "Computing $E(X) = \\sum x P(X = x)$, $E(X^2) = \\sum x^2 P(X = x)$, and $\\text{Var}(X) = E(X^2) - [E(X)]^2$.",
      prereq: "6.2.1",
      interactiveLink: "interactives/6_2_lesson2.html",
      interactiveLabel: "Open Lesson 2: Expectation E(X), Variance Var(X) & Standard Deviation"
    },
    {
      id: "6.2.3",
      title: "Lesson 3: Linear Transformations & Fair Games: E(aX + b) & Var(aX + b)",
      desc: "Applying $E(aX + b) = aE(X) + b$ and $\\text{Var}(aX + b) = a^2\\text{Var}(X)$, and determining entry fees for fair games ($E(\\text{Net Profit}) = 0$).",
      prereq: "6.2.2",
      interactiveLink: "interactives/6_2_lesson3.html",
      interactiveLabel: "Open Lesson 3: Linear Transformations & Fair Games: E(aX + b) & Var(aX + b)"
    },
    {
      id: "6.2.4",
      title: "Lesson 4: Independent Observations: X₁ + X₂ vs. 2X & Sample Mean X̄",
      desc: "Distinguishing $\\text{Var}(X_1 + X_2) = 2\\text{Var}(X)$ from $\\text{Var}(2X) = 4\\text{Var}(X)$, and $\\text{Var}(\\overline{X}) = \\frac{\\text{Var}(X)}{n}$.",
      prereq: "6.2.3",
      interactiveLink: "interactives/6_2_lesson4.html",
      interactiveLabel: "Open Lesson 4: Independent Observations: X₁ + X₂ vs. 2X & Sample Mean X̄"
    },
    {
      id: "6.2.5",
      title: "Lesson 5: The Binomial Distribution B(n, p) & Modelling Conditions",
      desc: "Stating the four binomial assumptions in context (fixed $n$, binary outcome, constant $p$, independence) and evaluating $P(X = r)$ and $P(X \\le r)$.",
      prereq: "6.2.1",
      interactiveLink: "interactives/6_2_lesson5.html",
      interactiveLabel: "Open Lesson 5: The Binomial Distribution B(n, p) & Modelling Conditions"
    },
    {
      id: "6.2.6",
      title: "Lesson 6: Binomial Mean, Variance, Mode & Unknown Parameters (n or p)",
      desc: "Using $E(X) = np$, $\\text{Var}(X) = np(1 - p)$, finding the modal value of $X \\sim B(n, p)$, and solving for unknown $n$ or $p$.",
      prereq: "6.2.5",
      interactiveLink: "interactives/6_2_lesson6.html",
      interactiveLabel: "Open Lesson 6: Binomial Mean, Variance, Mode & Unknown Parameters (n or p)"
    }
  ],
  questions: [
    // SKILL 6.2.1 & 6.2.2
    {
      id: "ASRJC-2025-P2-Q7ab",
      skillId: "6.2.2",
      source: "ASRJC Prelim 2025 P2 Q7(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The discrete random variable $X$ takes values $0, 1, 2, 3$ with probabilities:<br>$P(X = 0) = 0.2$, $P(X = 1) = k$, $P(X = 2) = 2k$, $P(X = 3) = 0.2$.<br>(a) Find the exact value of $k$.<br>(b) Find the exact values of $E(X)$ and $\\text{Var}(X)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $k =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Sum of probabilities equals 1: 0.2 + k + 2k + 0.2 = 1",
          symbols: [],
          accepted: ["0.2", "1/5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $E(X) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Σ x P(X = x)",
          symbols: [],
          accepted: ["1.6", "8/5"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $\\text{Var}(X) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "E(X²) - [E(X)]² = 3.6 - 1.6²",
          symbols: [],
          accepted: ["1.04", "26/25"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $0.4 + 3k = 1 \\Rightarrow k = 0.2$.<br><strong>(b)</strong> $E(X) = 0(0.2) + 1(0.2) + 2(0.4) + 3(0.2) = 1.6$.<br><strong>(c)</strong> $E(X^2) = 0 + 0.2 + 1.6 + 1.8 = 3.6 \\Rightarrow \\text{Var}(X) = 3.6 - 1.6^2 = 1.04$.`
    },

    // SKILL 6.2.3
    {
      id: "MI-2025-P2-Q7b",
      skillId: "6.2.3",
      source: "MI Prelim 2025 P2 Q7(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A random variable $X$ has $E(X) = 4.5$ and $\\text{Var}(X) = 2.4$. In a carnival game, a player pays $\\$10$ to play and receives $\\$(3X - 2)$ in prize money.<br>Find the expected net gain of the player and the variance of the player's net gain.`,
      parts: [
        {
          id: "p1",
          label: "(a) Expected net gain (\\$) =",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Net gain W = (3X - 2) - 10 = 3X - 12",
          symbols: [],
          accepted: ["1.5", "1.50", "3/2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Variance of net gain =",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Var(3X - 12) = 3² Var(X)",
          symbols: [],
          accepted: ["21.6", "108/5"],
          traps: [
            {
              match: ["7.2"],
              msg: "Linear Variance Trap: $\\text{Var}(3X - 12) = 3^2\\text{Var}(X) = 9 \\times 2.4 = 21.6$, not $3 \\times 2.4$!"
            }
          ]
        }
      ],
      solutionHtml: `Net gain $W = 3X - 12$.<br><strong>(a)</strong> $E(W) = 3(4.5) - 12 = \\$1.50$.<br><strong>(b)</strong> $\\text{Var}(W) = 3^2(2.4) = 21.6$.`
    },

    // SKILL 6.2.4
    {
      id: "HCI-2025-P2-Q6c",
      skillId: "6.2.4",
      source: "HCI Prelim 2025 P2 Q6(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Two fair four-sided dice, each with faces numbered $1, 2, 3, 4$, are tossed independently, giving scores $X_1$ and $X_2$ (each with $\\text{Var}(X) = 1.25$).<br>Find the exact value of $\\text{Var}(X_1 + X_2) - \\text{Var}(2X_1)$.`,
      parts: [
        {
          id: "p1",
          label: "$\\text{Var}(X_1 + X_2) - \\text{Var}(2X_1) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Var(X₁ + X₂) = 2 Var(X), whereas Var(2X₁) = 4 Var(X)",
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
      solutionHtml: `$\\text{Var}(X_1 + X_2) = 2(1.25) = 2.5$ and $\\text{Var}(2X_1) = 4(1.25) = 5.0$, so the difference is $2.5 - 5.0 = -2.5$.`
    },

    // SKILL 6.2.5
    {
      id: "VJC-2025-P2-Q7b",
      skillId: "6.2.5",
      source: "VJC Prelim 2025 P2 Q7(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `At a bakery, $18\\%$ of croissants sold are almond croissants. A customer buys $20$ croissants at random.<br>Find the probability (to 3 significant figures) that <strong>more than $5$</strong> of them are almond croissants.`,
      parts: [
        {
          id: "p1",
          label: "$P(X > 5) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "For X ~ B(20, 0.18), P(X > 5) = 1 - P(X ≤ 5)",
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
      solutionHtml: `Let $X \\sim B(20, 0.18)$. $P(X > 5) = 1 - P(X \\le 5) = 1 - 0.8630 = 0.137$.`
    },

    // SKILL 6.2.6
    {
      id: "NYJC-2025-P2-Q7b",
      skillId: "6.2.6",
      source: "NYJC Prelim 2025 P2 Q7(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The discrete random variable $Y$ follows $B(n, p)$ with $E(Y) = 12$ and $\\text{Var}(Y) = 9.6$.<br>(a) Find the exact value of $p$ and the integer value of $n$.<br>(b) Find the modal value of $Y$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $p =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "1 - p = Var(Y) / E(Y) = 9.6 / 12 = 0.8",
          symbols: [],
          accepted: ["0.2", "1/5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "np = 12",
          symbols: [],
          accepted: ["60"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Mode of $Y =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "When np is an integer, the mode of B(n, p) is np",
          symbols: [],
          accepted: ["12"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $1 - p = \\frac{9.6}{12} = 0.8 \\Rightarrow p = 0.2$, so $n = \\frac{12}{0.2} = 60$.<br><strong>(b)</strong> Since $np = 12$ is an integer, the unique mode is $12$.`
    },
    {
      id: "RVHS-2025-P2-Q7b",
      skillId: "6.2.6",
      source: "RVHS Prelim 2025 P2 Q7(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `In a multiple-choice quiz, the probability that a student answers a question correctly is $0.25$, independently across questions.<br>Find the <strong>least integer number of questions</strong> $n$ the student must attempt so that the probability of getting <strong>at least $2$ questions correct</strong> is greater than $0.9$.`,
      parts: [
        {
          id: "p1",
          label: "Least integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Solve 1 - P(X ≤ 1) > 0.9 ⇔ (0.75)^n + n(0.25)(0.75)^(n-1) < 0.1",
          symbols: [],
          accepted: ["15"],
          traps: []
        }
      ],
      solutionHtml: `For $X \\sim B(n, 0.25)$, $P(X \\ge 2) > 0.9 \\Leftrightarrow P(X \\le 1) < 0.1$.<br>Using GC table: at $n = 14$, $P(X \\le 1) = 0.1010 > 0.1$; at $n = 15$, $P(X \\le 1) = 0.0802 < 0.1$. Hence least $n = 15$.`
    }
  ]
};
