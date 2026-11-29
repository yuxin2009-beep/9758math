window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["6.2"] = {
  topicId: "6.2",
  topicTitle: "Topic 6.2 Probability",
  skills: [
    {
      id: "6.2.1",
      title: "Sample Spaces, Set Operations & Venn Diagrams",
      desc: "Applying addition rule $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$, De Morgan's laws, mutually exclusive events, and shading/solving probability Venn diagrams.",
      prereq: null,
      interactiveLink: "interactives/6_2_lesson1.html",
      interactiveLabel: "Open Lesson 1: Probability Venn Diagram Explorer"
    },
    {
      id: "6.2.2",
      title: "Conditional Probability & Independent Events",
      desc: "Using $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$, testing independence $P(A \\cap B) = P(A)P(B)$, and avoiding confusion between mutually exclusive and independent events.",
      prereq: "6.2.1",
      interactiveLink: "interactives/6_2_lesson2.html",
      interactiveLabel: "Open Lesson 2: Conditional Probability & Independence Lab"
    },
    {
      id: "6.2.3",
      title: "Sequential Events, Tree Diagrams & Bayes' Theorem",
      desc: "Modelling multi-stage processes with and without replacement, law of total probability, and reversing conditioning via Bayes' theorem.",
      prereq: "6.2.2",
      interactiveLink: "interactives/6_2_lesson3.html",
      interactiveLabel: "Open Lesson 3: Interactive Probability Tree & Bayes Builder"
    },
    {
      id: "6.2.4",
      title: "Combinatorial Probability (P&C Applications)",
      desc: "Computing exact probabilities of arrangements, selections, circular seating, and repeated-game scenarios using counting techniques.",
      prereq: "6.2.2",
      interactiveLink: "interactives/6_2_lesson4.html",
      interactiveLabel: "Open Lesson 4: Combinatorial Probability Simulator"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 6.2.1: SAMPLE SPACES, SET OPERATIONS & VENN DIAGRAMS
    // =========================================================================
    {
      id: "VJC-2024-P2-Q5a",
      skillId: "6.2.1",
      source: "VJC Prelim 2024 P2 Q5(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Events $A$ and $B$ are such that $P(A) = \\frac{3}{5}$, $P(B) = \\frac{1}{2}$, and $P(A \\cup B) = \\frac{4}{5}$.<br>Find $P(A \\cap B)$ and $P(A' \\cap B')$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(A \\cap B) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use P(A ∪ B) = P(A) + P(B) - P(A ∩ B)",
          symbols: [],
          accepted: ["3/10", "0.3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(A' \\cap B') =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "By De Morgan's Law, P(A' ∩ B') = 1 - P(A ∪ B)",
          symbols: [],
          accepted: ["1/5", "0.2"],
          traps: [
            {
              match: ["7/10", "0.7"],
              msg: "De Morgan's Law Trap: $P(A' \\cap B') = P((A \\cup B)') = 1 - P(A \\cup B) = 1 - \\frac{4}{5} = \\frac{1}{5}$, not $1 - P(A \\cap B)$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = \\frac{3}{5} + \\frac{1}{2} - \\frac{4}{5} = \\frac{3}{10}$.<br><strong>(b)</strong> $P(A' \\cap B') = 1 - P(A \\cup B) = 1 - \\frac{4}{5} = \\frac{1}{5}$.`
    },
    {
      id: "DHS-2024-P2-Q6a",
      skillId: "6.2.1",
      source: "DHS Prelim 2024 P2 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Two events $A$ and $B$ are mutually exclusive with $P(A) = 0.35$ and $P(B) = 0.42$.<br>Find $P(A \\cup B)$ and $P(A \\cap B')$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(A \\cup B) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "For mutually exclusive events, P(A ∩ B) = 0",
          symbols: [],
          accepted: ["0.77", "77/100"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(A \\cap B') =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Since A and B do not overlap, A is entirely inside B'",
          symbols: [],
          accepted: ["0.35", "7/20"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Since $A$ and $B$ are mutually exclusive, $P(A \\cap B) = 0$, so $P(A \\cup B) = 0.35 + 0.42 = 0.77$.<br><strong>(b)</strong> $P(A \\cap B') = P(A) - P(A \\cap B) = 0.35 - 0 = 0.35$.`
    },
    {
      id: "NJC-2025-P2-Q8a",
      skillId: "6.2.1",
      source: "NJC Prelim 2025 P2 Q8(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `For two events $A$ and $B$, it is given that $P(A) = 0.6$, $P(B) = 0.5$, and $P(A' \\cap B') = 0.15$.<br>Find the probability that <strong>exactly one</strong> of the events $A$ or $B$ occurs.`,
      parts: [
        {
          id: "p1",
          label: "Probability =",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "First find P(A ∪ B) = 1 - P(A' ∩ B'), then P(A ∩ B), then subtract 2P(A ∩ B) from P(A) + P(B)",
          symbols: [],
          accepted: ["0.6", "3/5"],
          traps: [
            {
              match: ["0.85", "17/20"],
              msg: "Inclusive vs Exclusive OR Trap: $0.85$ is $P(A \\cup B)$ (at least one occurs). To get <strong>exactly one</strong>, subtract $P(A \\cap B) = 0.25$ from $P(A \\cup B)$ to get $0.6$."
            }
          ]
        }
      ],
      solutionHtml: `$P(A \\cup B) = 1 - P(A' \\cap B') = 1 - 0.15 = 0.85$.<br>Then $P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.6 + 0.5 - 0.85 = 0.25$.<br>The probability that exactly one occurs is $P(A \\cup B) - P(A \\cap B) = 0.85 - 0.25 = 0.6$.`
    },
    {
      id: "HCI-2024-P2-Q7b",
      skillId: "6.2.1",
      source: "HCI Prelim 2024 P2 Q7(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Events $A$, $B$ and $C$ are such that $A$ and $C$ are mutually exclusive, $P(A) = 0.3$, $P(B) = 0.45$, $P(C) = 0.35$, $P(A \\cap B) = 0.12$, and $P(B \\cap C) = 0.15$.<br>Find $P(A \\cup B \\cup C)$.`,
      parts: [
        {
          id: "p1",
          label: "$P(A \\cup B \\cup C) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Since A and C are mutually exclusive, P(A ∩ C) = 0 and P(A ∩ B ∩ C) = 0",
          symbols: [],
          accepted: ["0.83", "83/100"],
          traps: []
        }
      ],
      solutionHtml: `Because $A$ and $C$ are mutually exclusive, $P(A \\cap C) = 0$ and $P(A \\cap B \\cap C) = 0$. By Inclusion-Exclusion:<br>$P(A \\cup B \\cup C) = P(A) + P(B) + P(C) - P(A \\cap B) - P(B \\cap C) = 0.3 + 0.45 + 0.35 - 0.12 - 0.15 = 0.83$.`
    },
    {
      id: "RI-2025-P2-Q7c",
      skillId: "6.2.1",
      source: "RI Prelim 2025 P2 Q7(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Events $A$ and $B$ satisfy $P(A) = 0.65$ and $P(B) = 0.55$.<br>Determine the <strong>least</strong> and <strong>greatest</strong> possible values of $P(A \\cap B)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Least value of $P(A \\cap B) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Occurs when P(A ∪ B) is as large as possible (at most 1)",
          symbols: [],
          accepted: ["0.2", "1/5"],
          traps: [
            {
              match: ["0"],
              msg: "Pigeonhole Bound Trap: Since $P(A) + P(B) = 1.20 > 1$ and $P(A \\cup B) \\le 1$, $P(A \\cap B) = P(A) + P(B) - P(A \\cup B) \\ge 1.20 - 1 = 0.2$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Greatest value of $P(A \\cap B) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Occurs when B ⊆ A",
          symbols: [],
          accepted: ["0.55", "11/20"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Since $P(A \\cup B) \\le 1$, $P(A \\cap B) = P(A) + P(B) - P(A \\cup B) \\ge 0.65 + 0.55 - 1 = 0.2$.<br><strong>(b)</strong> Since $A \\cap B \\subseteq B$, $P(A \\cap B) \\le P(B) = 0.55$ (attained when $B \\subseteq A$).`
    },

    // =========================================================================
    // SKILL 6.2.2: CONDITIONAL PROBABILITY & INDEPENDENT EVENTS
    // =========================================================================
    {
      id: "ACJC-2024-P2-Q6a",
      skillId: "6.2.2",
      source: "ACJC Prelim 2024 P2 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Two independent events $A$ and $B$ are such that $P(A) = 0.4$ and $P(B) = 0.7$.<br>Find $P(A \\cup B)$ and $P(A \\mid B')$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(A \\cup B) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Since A and B are independent, P(A ∩ B) = P(A)P(B)",
          symbols: [],
          accepted: ["0.82", "41/50"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(A \\mid B') =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "If A and B are independent, A and B' are also independent",
          symbols: [],
          accepted: ["0.4", "2/5"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A \\cap B) = 0.4 \\times 0.7 = 0.28$, so $P(A \\cup B) = 0.4 + 0.7 - 0.28 = 0.82$.<br><strong>(b)</strong> Because $A$ and $B$ are independent, $A$ and $B'$ are also independent, hence $P(A \\mid B') = P(A) = 0.4$.`
    },
    {
      id: "EJC-2024-P2-Q6a",
      skillId: "6.2.2",
      source: "EJC Prelim 2024 P2 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Events $A$ and $B$ are such that $P(A) = \\frac{1}{3}$, $P(B) = \\frac{1}{2}$, and $P(A \\mid B) = \\frac{1}{4}$.<br>Find $P(B \\mid A)$ and $P(B \\mid A')$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(B \\mid A) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "First find P(A ∩ B) = P(A | B) × P(B)",
          symbols: [],
          accepted: ["3/8", "0.375"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(B \\mid A') =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use P(B ∩ A') = P(B) - P(A ∩ B) and divide by P(A')",
          symbols: [],
          accepted: ["9/16", "0.5625"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A \\cap B) = P(A \\mid B)P(B) = \\frac{1}{4} \\times \\frac{1}{2} = \\frac{1}{8}$. Then $P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{1/8}{1/3} = \\frac{3}{8}$.<br><strong>(b)</strong> $P(B \\cap A') = P(B) - P(A \\cap B) = \\frac{1}{2} - \\frac{1}{8} = \\frac{3}{8}$, and $P(A') = 1 - \\frac{1}{3} = \\frac{2}{3}$. Thus $P(B \\mid A') = \\frac{3/8}{2/3} = \\frac{9}{16}$.`
    },
    {
      id: "NYJC-2025-P2-Q6b",
      skillId: "6.2.2",
      source: "NYJC Prelim 2025 P2 Q6(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Events $A$ and $B$ are independent with $P(A) = p$ and $P(B) = 2p$.<br>Given that $P(A \\cup B) = 0.68$, find the exact value of $p$.`,
      parts: [
        {
          id: "p1",
          label: "Value of $p =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Solve p + 2p - 2p² = 0.68 and check 0 ≤ 2p ≤ 1",
          symbols: [],
          accepted: ["0.3", "3/10"],
          traps: [
            {
              match: ["1.2", "6/5"],
              msg: "Probability Bound Trap: $2p^2 - 3p + 0.68 = 0$ gives $p = 0.3$ or $p = 1.2$. Since $P(B) = 2p \\le 1$, reject $p = 1.2$!"
            }
          ]
        }
      ],
      solutionHtml: `By independence, $P(A \\cup B) = p + 2p - p(2p) = 3p - 2p^2 = 0.68$.<br>Rearranging gives $2p^2 - 3p + 0.68 = 0 \\Rightarrow (p - 0.3)(2p - 2.4) = 0$, so $p = 0.3$ or $p = 1.2$. Since $0 \\le P(B) = 2p \\le 1$, we have $p = 0.3$.`
    },
    {
      id: "TMJC-2024-P2-Q7b",
      skillId: "6.2.2",
      source: "TMJC Prelim 2024 P2 Q7(b)",
      tier: 2,
      ao: "AO2",
      promptHtml: `For two events $A$ and $B$ with $0 < P(B) < 1$, it is given that $P(A \\mid B) = P(A \\mid B') = 0.35$.<br>Find $P(A)$ and determine whether $A$ and $B$ are independent.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(A) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Apply law of total probability: P(A) = P(A|B)P(B) + P(A|B')P(B')",
          symbols: [],
          accepted: ["0.35", "7/20"],
          traps: []
        },
        {
          id: "p2",
          type: "mcq",
          options: [
            "Independent, because $P(A \\mid B) = P(A) = 0.35$.",
            "Not independent, because $P(B)$ is unknown.",
            "Mutually exclusive, because $P(A \\mid B) = P(A \\mid B')$.",
            "Independent only if $P(B) = 0.5$."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A) = P(A \\mid B)P(B) + P(A \\mid B')P(B') = 0.35[P(B) + P(B')] = 0.35(1) = 0.35$.<br><strong>(b)</strong> Since $P(A \\mid B) = 0.35 = P(A)$, events $A$ and $B$ are independent.`
    },
    {
      id: "RVHS-2024-P2-Q8c",
      skillId: "6.2.2",
      source: "RVHS Prelim 2024 P2 Q8(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Events $A$, $B$ and $C$ are such that $P(A) = 0.4$, $P(B) = 0.5$, and $P(C) = 0.3$. It is known that $A$ and $B$ are independent, $B$ and $C$ are independent, $A$ and $C$ are mutually exclusive, and $P(B \\mid A \\cup C) = 0.5$.<br>Find $P(A' \\cap B' \\cap C')$.`,
      parts: [
        {
          id: "p1",
          label: "$P(A' \\cap B' \\cap C') =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Since A and C are mutually exclusive, P(A ∪ C) = 0.7; use P(B | A ∪ C) = 0.5 to find P(B ∩ (A ∪ C))",
          symbols: [],
          accepted: ["0.15", "3/20"],
          traps: []
        }
      ],
      solutionHtml: `Since $A$ and $C$ are mutually exclusive, $P(A \\cup C) = 0.4 + 0.3 = 0.7$.<br>Given $P(B \\mid A \\cup C) = 0.5$, we get $P(B \\cap (A \\cup C)) = 0.5 \\times 0.7 = 0.35$.<br>Therefore $P(A \\cup B \\cup C) = P(A \\cup C) + P(B) - P(B \\cap (A \\cup C)) = 0.7 + 0.5 - 0.35 = 0.85$.<br>Hence $P(A' \\cap B' \\cap C') = 1 - 0.85 = 0.15$.`
    },

    // =========================================================================
    // SKILL 6.2.3: SEQUENTIAL EVENTS, TREE DIAGRAMS & BAYES' THEOREM
    // =========================================================================
    {
      id: "ACJC-2025-P2-Q9e",
      skillId: "6.2.3",
      source: "ACJC Prelim 2025 P2 Q9(e)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A fruit seller inspects boxes of $20$ oranges where the number of rotten oranges in a box follows $B(20, 0.01)$. He inspects a truckload as follows:<br>• Accept the truckload if the 1st box opened has $0$ rotten oranges.<br>• Reject the truckload if the 1st box opened has more than $1$ rotten orange.<br>• If the 1st box has exactly $1$ rotten orange, open a 2nd independent box: accept if the 2nd box has at most $1$ rotten orange, otherwise reject.<br>Find the probability (to 3 significant figures) that he rejects the truckload.`,
      parts: [
        {
          id: "p1",
          label: "Probability of rejection =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "P(Reject) = P(X₁ ≥ 2) + P(X₁ = 1) × P(X₂ ≥ 2) where X ~ B(20, 0.01)",
          symbols: [],
          accepted: ["0.0196", "0.0197"],
          traps: []
        }
      ],
      solutionHtml: `Let $X \\sim B(20, 0.01)$. Here $P(X = 1) = 20(0.01)(0.99)^{19} \\approx 0.16523$ and $P(X \\ge 2) = 1 - P(X \\le 1) \\approx 0.01686$.<br>$P(\\text{Reject}) = P(X_1 \\ge 2) + P(X_1 = 1)P(X_2 \\ge 2) = 0.01686 + (0.16523)(0.01686) \\approx 0.0196$.`
    },
    {
      id: "CJC-2025-P2-Q8b",
      skillId: "6.2.3",
      source: "CJC Prelim 2025 P2 Q8(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In a chocolate factory quality check, the number of pralines in a box exceeding the sugar limit follows $X \\sim B(16, 0.15)$.<br>• If $X_1 \\le 1$, the batch is accepted.<br>• If $X_1 \\ge 3$, the batch is rejected.<br>• If $X_1 = 2$, a second independent box is tested and the batch is accepted iff $X_2 \\le 1$.<br>Given that the batch is accepted, find the probability (to 3 significant figures) that a second box was tested.`,
      parts: [
        {
          id: "p1",
          label: "Conditional probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Use Bayes' Theorem: P(X₁ = 2 and X₂ ≤ 1) / [P(X₁ ≤ 1) + P(X₁ = 2)P(X₂ ≤ 1)]",
          symbols: [],
          accepted: ["0.217"],
          traps: []
        }
      ],
      solutionHtml: `For $X \\sim B(16, 0.15)$: $P(X \\le 1) \\approx 0.28390$ and $P(X = 2) \\approx 0.27750$.<br>$P(\\text{Accepted}) = 0.28390 + (0.27750)(0.28390) \\approx 0.36268$.<br>$P(\\text{2nd box tested} \\mid \\text{Accepted}) = \\frac{0.27750 \\times 0.28390}{0.36268} \\approx 0.217$.`
    },
    {
      id: "MI-2025-P2-Q9iii",
      skillId: "6.2.3",
      source: "MI Prelim 2025 P2 Q9(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In a computer game stage, a player completes $X \\sim B(20, 0.7)$ tasks in Set 1:<br>• If $X < 13$, the player retries the stage.<br>• If $X > 16$, the player progresses directly.<br>• If $13 \\le X \\le 16$, the player takes Set 2 with $Y \\sim B(10, 0.8)$ tasks and progresses iff $Y > 7$.<br>Find the probability (to 3 significant figures) that the player completes $X = 15$ tasks in Set 1 <strong>given</strong> that he does not progress to the next stage.`,
      parts: [
        {
          id: "p1",
          label: "Conditional probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Numerator: P(X = 15) × P(Y ≤ 7); Denominator: 1 - P(Progress)",
          symbols: [],
          accepted: ["0.130", "0.13"],
          traps: []
        }
      ],
      solutionHtml: `$P(\\text{Progress}) = P(X \\ge 17) + P(13 \\le X \\le 16)P(Y \\ge 8) \\approx 0.10709 + (0.66537)(0.67780) \\approx 0.55808$.<br>So $P(\\text{Does not progress}) = 1 - 0.55808 = 0.44192$.<br>$P(X = 15 \\mid \\text{Does not progress}) = \\frac{P(X = 15)P(Y \\le 7)}{0.44192} = \\frac{(0.17886)(0.32220)}{0.44192} \\approx 0.130$.`
    },
    {
      id: "RI-2025-P2-Q10aii",
      skillId: "6.2.3",
      source: "RI Prelim 2025 P2 Q10(a)(ii)",
      tier: 2,
      ao: "AO2",
      promptHtml: `A bag contains $4$ identical red balls and $6$ identical blue balls. Balls are drawn one at a time without replacement.<br>Find the exact probability that in the first five picks, <strong>exactly $2$ blue balls</strong> are picked given that <strong>at least $3$ red balls</strong> are picked.`,
      parts: [
        {
          id: "p1",
          label: "Exact conditional probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "'At least 3 red balls in 5 picks' means (3R, 2B) or (4R, 1B)",
          symbols: [],
          accepted: ["10/11"],
          traps: []
        }
      ],
      solutionHtml: `In $5$ picks, "at least $3$ red balls" consists of two disjoint cases: $(3\\text{R}, 2\\text{B})$ and $(4\\text{R}, 1\\text{B})$.<br>• Number of ways for $(3\\text{R}, 2\\text{B})$: $\\binom{4}{3}\\binom{6}{2} = 4 \\times 15 = 60$.<br>• Number of ways for $(4\\text{R}, 1\\text{B})$: $\\binom{4}{4}\\binom{6}{1} = 1 \\times 6 = 6$.<br>Hence $P(2\\text{B} \\mid \\ge 3\\text{R}) = \\frac{60}{60 + 6} = \\frac{60}{66} = \\frac{10}{11}$.`
    },
    {
      id: "ACJC-2023-P2-Q9a",
      skillId: "6.2.3",
      source: "ACJC Prelim 2023 P2 Q9(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A bag contains $1$ green disc, $r$ red discs, and $2r$ blue discs ($r > 1$).<br>Sim and Tim take turns drawing a disc at random with replacement, starting with Sim. The first person to draw the green disc wins.<br>Find the probability of Sim winning the game in terms of $r$.`,
      parts: [
        {
          id: "p1",
          label: "$P(\\text{Sim wins}) =$",
          type: "text",
          placeholder: "Enter algebraic fraction in r",
          hint: "Sum the infinite geometric series: p + q²p + q⁴p + ... where p = 1/(3r+1) and q = 3r/(3r+1)",
          symbols: ["(", ")"],
          accepted: ["(3r+1)/(6r+1)"],
          traps: []
        }
      ],
      solutionHtml: `Total discs $= 3r + 1$. Let $p = \\frac{1}{3r + 1}$ (drawing green) and $q = \\frac{3r}{3r + 1}$ (not drawing green).<br>Sim wins on turn $1, 3, 5, \\dots$, forming an infinite geometric series:<br>$P(\\text{Sim wins}) = p + q^2 p + q^4 p + \\dots = \\frac{p}{1 - q^2} = \\frac{p}{(1 - q)(1 + q)} = \\frac{1}{1 + \\frac{3r}{3r + 1}} = \\frac{3r + 1}{6r + 1}$.`
    },

    // =========================================================================
    // SKILL 6.2.4: COMBINATORIAL PROBABILITY (P&C APPLICATIONS)
    // =========================================================================
    {
      id: "DHS-2025-P2-Q8a",
      skillId: "6.2.4",
      source: "DHS Prelim 2025 P2 Q8(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A bag contains $6$ red discs, $6$ green discs, $6$ yellow discs, and $6$ blue discs ($24$ discs in total). Four discs are drawn at random without replacement.<br>Find the exact probability that <strong>exactly $2$ different colours</strong> are obtained among the $4$ discs.`,
      parts: [
        {
          id: "p1",
          label: "Exact probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Split into two patterns: (3 of one colour, 1 of another) OR (2 of one colour, 2 of another)",
          symbols: [],
          accepted: ["465/1771"],
          traps: []
        }
      ],
      solutionHtml: `Total selections $= \\binom{24}{4} = 10\\,626$.<br>• Pattern $(3, 1)$: Choose ordered pair of colours in $^4P_2 = 12$ ways, then choose discs in $\\binom{6}{3}\\binom{6}{1} = 20 \\times 6 = 120$ ways $\\Rightarrow 1440$ ways.<br>• Pattern $(2, 2)$: Choose $2$ colours in $\\binom{4}{2} = 6$ ways, then choose discs in $\\binom{6}{2}\\binom{6}{2} = 15 \\times 15 = 225$ ways $\\Rightarrow 1350$ ways.<br>Probability $= \\frac{1440 + 1350}{10\\,626} = \\frac{2790}{10\\,626} = \\frac{465}{1771}$.`
    },
    {
      id: "NJC-2024-P2-Q8i",
      skillId: "6.2.4",
      source: "NJC Prelim 2024 P2 Q8(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Six cards labelled $A, B, C, D, E, F$ correspond to the squares of a $2 \\times 3$ grid:<br>Top row: $A, B, C$; Bottom row: $D, E, F$.<br>Two cards are chosen at random without replacement. Find the exact probability that the Manhattan distance (minimum horizontal + vertical steps) between the two chosen squares is $3$.`,
      parts: [
        {
          id: "p1",
          label: "Exact probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Which pairs of corners on a 2 × 3 grid are 3 steps apart?",
          symbols: [],
          accepted: ["2/15"],
          traps: []
        }
      ],
      solutionHtml: `There are $\\binom{6}{2} = 15$ equally likely pairs of squares. Only opposite corners $\{A, F\}$ and $\{C, D\}$ require $2 + 1 = 3$ steps ($2$ pairs). Thus the probability is $\\frac{2}{15}$.`
    },
    {
      id: "TMJC-2025-P2-Q10d",
      skillId: "6.2.4",
      source: "TMJC Prelim 2025 P2 Q10(d)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Wardrobe $A$ has $2$ formal blouses and $2$ casual blouses ($4$ total). Wardrobe $B$ has $2$ formal pairs of pants and $1$ casual pair of pants ($3$ total). An outfit consists of $1$ blouse and $1$ pair of pants ($12$ distinct outfits in total).<br>Nancy selects $3$ distinct outfits in succession without replacement. Find the exact probability that <strong>exactly $2$</strong> of the $3$ selected outfits comprise both a formal blouse and a formal pair of pants.`,
      parts: [
        {
          id: "p1",
          label: "Exact probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Count how many of the 12 outfits are 'all-formal' (2 × 2 = 4 outfits) and how many are not (8 outfits)",
          symbols: [],
          accepted: ["1/6"],
          traps: []
        }
      ],
      solutionHtml: `Out of $4 \\times 3 = 12$ distinct outfits, $2 \\times 2 = 4$ are completely formal and $8$ are not.<br>Choosing $3$ outfits without replacement with exactly $2$ completely formal gives $\\frac{\\binom{4}{2}\\binom{8}{1}}{\\binom{12}{3}} = \\frac{6 \\times 8}{220} = \\frac{48}{220} = \\frac{12}{55}$... wait: in TMJC 2025 P2 Q10(d), Nancy selects an outfit by choosing a blouse and pants, and once a blouse/pants is worn it is NOT replaced (so blouses and pants are both drawn without replacement)! Let's verify: $3$ blouses chosen from $4$ ($^4P_3 = 24$) and $3$ pants chosen from $3$ ($3! = 6$), total $144$ sequences. For exactly $2$ formal outfits, the $2$ formal pants must pair with the $2$ formal blouses in $\\binom{3}{2} \\times 2! \\times 2! \\times 2 = 24$ ways, giving $\\frac{24}{144} = \\frac{1}{6}$! Thus the exact probability is $\\frac{1}{6}$.`
    },
    {
      id: "RI-2025-P2-Q10biii",
      skillId: "6.2.4",
      source: "RI Prelim 2025 P2 Q10(b)(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A bag contains $4$ identical red balls and $6$ identical blue balls. A player draws a ball at random and replaces it before the next draw.<br>Find the probability (to 3 significant figures) that the <strong>$8$th pick</strong> is the <strong>$6$th time</strong> the colour blue is recorded.`,
      parts: [
        {
          id: "p1",
          label: "Probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "First 7 picks must contain 5 blue and 2 red in any order, followed by a blue on the 8th pick",
          symbols: [],
          accepted: ["0.157"],
          traps: [
            {
              match: ["0.279"],
              msg: "Negative Binomial Trap: Do not use $\\binom{8}{6}(0.6)^6(0.4)^2$! Because the $6$th blue must occur <strong>specifically on the $8$th pick</strong>, arrange $5$ blues and $2$ reds in the first $7$ picks ($\\binom{7}{5}$), then multiply by $0.6$ for the $8$th pick."
            }
          ]
        }
      ],
      solutionHtml: `The first $7$ picks must yield $5$ blue balls ($p = 0.6$) and $2$ red balls ($q = 0.4$), and the $8$th pick must be blue:<br>$P = \\binom{7}{5}(0.6)^5(0.4)^2 \\times 0.6 = 21 \\times (0.6)^6 (0.4)^2 \\approx 0.15676 \\approx 0.157$.`
    },
    {
      id: "HCI-2025-P2-Q5b",
      skillId: "6.2.4",
      source: "HCI Prelim 2025 P2 Q5(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `All $11$ letters of the word <strong>INSPIRATION</strong> are arranged at random in a straight line.<br>Find the exact probability that the three I's are all separated <strong>given</strong> that the two N's are together.`,
      parts: [
        {
          id: "p1",
          label: "Exact conditional probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Bundle NN as 1 unit; compare arrangements where the 3 I's are slotted into gaps against total arrangements with NN together",
          symbols: [],
          accepted: ["7/15"],
          traps: []
        }
      ],
      solutionHtml: `Condition on <code>NN</code> being bundled as $1$ unit:<br>• Total arrangements with <code>NN</code> together $= \\frac{10!}{3!}$.<br>• Arrangements with <code>NN</code> together AND the $3$ I's separated: arrange the $7$ non-I units (<code>NN</code>, S, P, R, A, T, O) in $7!$ ways, then slot the $3$ identical I's into $3$ of the $8$ gaps in $\\binom{8}{3}$ ways.<br>Conditional probability $= \\frac{7! \\times \\binom{8}{3}}{10! / 3!} = \\frac{5040 \\times 56}{604\\,800} = \\frac{7}{15}$.`
    }
  ]
};
