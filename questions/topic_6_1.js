window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 6.1: PROBABILITY
// ============================================================================
window.TOPIC_BANKS["6.1"] = {
  topicId: "6.1",
  topicTitle: "Topic 6.1 Probability",
  skills: [
    {
      id: "6.1.1",
      title: "Lesson 1: Counting Principles, ^nP_r & ^nC_r",
      desc: "Applying addition and multiplication principles, distinguishing ordered selections ($^nP_r$) from unordered selections ($^nC_r$), and handling basic grouping.",
      prereq: null,
      interactiveLink: "interactives/6_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: Counting Principles, ⁿPᵣ & ⁿCᵣ"
    },
    {
      id: "6.1.2",
      title: "Lesson 2: Constrained Arrangements: Lines, Circles & Repetition",
      desc: "Arranging objects in a line or circle ($(n-1)!$), repeated identical objects ($\\frac{n!}{n_1!n_2!\\dots}$), grouping together, and slotting separated items.",
      prereq: "6.1.1",
      interactiveLink: "interactives/6_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Constrained Arrangements: Lines, Circles & Repetition"
    },
    {
      id: "6.1.3",
      title: "Lesson 3: Probability Laws, Venn Diagrams & Independence",
      desc: "Using $P(A') = 1 - P(A)$, $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$, testing mutually exclusive ($P(A \\cap B) = 0$) vs independent ($P(A \\cap B) = P(A)P(B)$) events.",
      prereq: "6.1.1",
      interactiveLink: "interactives/6_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: Probability Laws, Venn Diagrams & Independence"
    },
    {
      id: "6.1.4",
      title: "Lesson 4: Conditional Probability & Tree Diagrams",
      desc: "Evaluating $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$, probability trees without replacement, and Bayes-type reverse conditional probabilities.",
      prereq: "6.1.3",
      interactiveLink: "interactives/6_1_lesson4.html",
      interactiveLabel: "Open Lesson 4: Conditional Probability & Tree Diagrams"
    },
    {
      id: "6.1.5",
      title: "Lesson 5: Combinatorial Probability Synthesis",
      desc: "Combining $^nC_r$ / $^nP_r$ counting techniques with conditional probability and complementary counting.",
      prereq: "6.1.2",
      interactiveLink: "interactives/6_1_lesson5.html",
      interactiveLabel: "Open Lesson 5: Combinatorial Probability Synthesis"
    }
  ],
  questions: [
    // SKILL 6.1.1
    {
      id: "VJC-2025-P2-Q6a",
      skillId: "6.1.1",
      source: "VJC Prelim 2025 P2 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A school committee of $5$ students is to be formed from $6$ boys and $5$ girls.<br>Find the number of ways the committee can be formed if it must contain <strong>at least $3$ girls</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter integer",
          hint: "Sum cases: (3 girls, 2 boys) + (4 girls, 1 boy) + (5 girls, 0 boys)",
          symbols: [],
          accepted: ["181"],
          traps: [
            {
              match: ["150"],
              msg: "At-Least Trap: $150$ only counts $3$ girls and $2$ boys ($^5C_3 \\times ^6C_2$). Remember to add $4$ girls ($^5C_4 \\times ^6C_1 = 30$) and $5$ girls ($^5C_5 = 1$)."
            }
          ]
        }
      ],
      solutionHtml: `Number of ways $= \\binom{5}{3}\\binom{6}{2} + \\binom{5}{4}\\binom{6}{1} + \\binom{5}{5}\\binom{6}{0} = 150 + 30 + 1 = 181$.`
    },
    {
      id: "ACJC-2025-P2-Q6a",
      skillId: "6.1.1",
      source: "ACJC Prelim 2025 P2 Q6(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Twelve distinct books are to be divided equally into <strong>three unlabelled parcels</strong> of $4$ books each.<br>Find the number of ways this division can be done.`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter integer",
          hint: "Divide [12C4 × 8C4 × 4C4] by 3! because the 3 parcels are unlabelled",
          symbols: [],
          accepted: ["5775"],
          traps: [
            {
              match: ["34650"],
              msg: "Unlabelled Group Trap: $\\binom{12}{4}\\binom{8}{4}\\binom{4}{4} = 34\\,650$ assumes the $3$ parcels are distinct. Divide by $3!$ since the parcels are unlabelled."
            }
          ]
        }
      ],
      solutionHtml: `Since the $3$ parcels of equal size are unlabelled, number of ways $= \\frac{\\binom{12}{4}\\binom{8}{4}\\binom{4}{4}}{3!} = \\frac{34\\,650}{6} = 5775$.`
    },

    // SKILL 6.1.2
    {
      id: "HCI-2025-P2-Q6ab",
      skillId: "6.1.2",
      source: "HCI Prelim 2025 P2 Q6(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the number of distinct arrangements of all $9$ letters of the word <strong>STATISTIC</strong> in which:<br>(a) there are no restrictions;<br>(b) the three letters <strong>T</strong> are all separated.`,
      parts: [
        {
          id: "p1",
          label: "(a) Unrestricted arrangements =",
          type: "text",
          placeholder: "Enter integer",
          hint: "9 letters with 3 T's, 2 S's, 2 I's: 9! / (3! 2! 2!)",
          symbols: [],
          accepted: ["15120"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) All three T's separated =",
          type: "text",
          placeholder: "Enter integer",
          hint: "Arrange the other 6 letters (S,A,I,S,I,C) first, then slot the 3 identical T's into 7 gaps",
          symbols: [],
          accepted: ["6300"],
          traps: [
            {
              match: ["37800"],
              msg: "Identical Slotting Trap: When slotting $3$ identical T's into $7$ gaps, use $\\binom{7}{3}$ (not $^7P_3$)."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{9!}{3!2!2!} = 15\\,120$.<br><strong>(b)</strong> Arrange S, A, I, S, I, C in $\\frac{6!}{2!2!} = 180$ ways, creating $7$ gaps. Slot the $3$ identical T's in $\\binom{7}{3} = 35$ ways: $180 \\times 35 = 6300$.`
    },
    {
      id: "NYJC-2025-P2-Q6b",
      skillId: "6.1.2",
      source: "NYJC Prelim 2025 P2 Q6(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Four married couples ($8$ people) are to be seated around a circular table with $8$ indistinguishable chairs.<br>Find the number of seating arrangements if <strong>each husband sits next to his wife</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of circular arrangements =",
          type: "text",
          placeholder: "Enter integer",
          hint: "Treat each couple as 1 unit around a circle: (4 - 1)! × 2⁴",
          symbols: [],
          accepted: ["96"],
          traps: [
            {
              match: ["384"],
              msg: "Circular Symmetry Trap: $4! \\times 2^4 = 384$ is for a straight line. Around a circle, $4$ units are arranged in $(4 - 1)! = 3!$ ways."
            }
          ]
        }
      ],
      solutionHtml: `Grouping each couple gives $4$ units around a circle: $(4 - 1)! = 6$ ways. Within each couple, husband and wife can swap in $2$ ways: $6 \\times 2^4 = 96$.`
    },

    // SKILL 6.1.3
    {
      id: "RI-2025-P2-Q6a",
      skillId: "6.1.3",
      source: "RI Prelim 2025 P2 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Events $A$ and $B$ are such that $P(A) = 0.45$, $P(B) = 0.60$, and $P(A \\cup B) = 0.78$.<br>(a) Find $P(A \\cap B)$.<br>(b) Determine whether $A$ and $B$ are independent.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(A \\cap B) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "P(A ∩ B) = P(A) + P(B) - P(A ∪ B)",
          symbols: [],
          accepted: ["0.27", "27/100"],
          traps: []
        },
        {
          id: "p2",
          type: "mcq",
          options: [
            "Yes, $A$ and $B$ are independent because $P(A) \\times P(B) = 0.45 \\times 0.60 = 0.27 = P(A \\cap B)$.",
            "No, $A$ and $B$ are not independent because $P(A \\cap B) \\neq 0$.",
            "No, because $P(A) + P(B) > 1$.",
            "Yes, because $A$ and $B$ are mutually exclusive."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A \\cap B) = 0.45 + 0.60 - 0.78 = 0.27$.<br><strong>(b)</strong> Since $P(A)P(B) = 0.45 \\times 0.60 = 0.27 = P(A \\cap B)$, $A$ and $B$ are independent.`
    },
    {
      id: "DHS-2025-P2-Q6b",
      skillId: "6.1.3",
      source: "DHS Prelim 2025 P2 Q6(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Events $C$ and $D$ are independent with $P(C) = 0.4$ and $P(C' \\cap D) = 0.42$.<br>Find the exact value of $P(C \\cup D')$.`,
      parts: [
        {
          id: "p1",
          label: "$P(C \\cup D') =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Since C' and D are also independent, P(C' ∩ D) = P(C')P(D) = 0.6 × P(D) = 0.42",
          symbols: [],
          accepted: ["0.58", "29/50"],
          traps: []
        }
      ],
      solutionHtml: `Since $C$ and $D$ are independent, $C'$ and $D$ are independent: $0.6 \\times P(D) = 0.42 \\Rightarrow P(D) = 0.7$.<br>$P(C \\cup D') = 1 - P(C' \\cap D) = 1 - 0.42 = 0.58$.`
    },

    // SKILL 6.1.4
    {
      id: "EJC-2025-P2-Q6b",
      skillId: "6.1.4",
      source: "EJC Prelim 2025 P2 Q6(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In a college, $65\\%$ of students travel by MRT, $25\\%$ travel by bus, and $10\\%$ walk. The probabilities of being late are $0.04$ if travelling by MRT, $0.12$ if by bus, and $0.05$ if walking.<br>Given that a randomly chosen student is <strong>late</strong>, find the probability that the student travelled by <strong>bus</strong> (to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "$P(\\text{Bus} \\mid \\text{Late}) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f. or exact fraction",
          hint: "P(Bus ∩ Late) / P(Late) = (0.25 × 0.12) / (0.65×0.04 + 0.25×0.12 + 0.10×0.05)",
          symbols: [],
          accepted: ["0.492", "30/61"],
          traps: [
            {
              match: ["0.03", "0.0300"],
              msg: "Joint vs Conditional Trap: $0.03 = 0.25 \\times 0.12$ is $P(\\text{Bus} \\cap \\text{Late})$. Divide by $P(\\text{Late}) = 0.061$."
            }
          ]
        }
      ],
      solutionHtml: `$P(\\text{Late}) = 0.65(0.04) + 0.25(0.12) + 0.10(0.05) = 0.026 + 0.030 + 0.005 = 0.061$.<br>$P(\\text{Bus} \\mid \\text{Late}) = \\frac{0.030}{0.061} = \\frac{30}{61} \\approx 0.492$.`
    },

    // SKILL 6.1.5
    {
      id: "NJC-2025-P2-Q6b",
      skillId: "6.1.5",
      source: "NJC Prelim 2025 P2 Q6(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A bag contains $4$ red, $3$ blue, and $3$ green balls. Four balls are drawn at random without replacement.<br>Given that <strong>at least $2$ red balls</strong> are drawn, find the exact probability that <strong>all $4$ balls are red</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Exact conditional probability =",
          type: "text",
          placeholder: "Enter exact fraction e.g. 1/115",
          hint: "Numerator = 4C4 = 1; Denominator = 4C2×6C2 + 4C3×6C1 + 4C4",
          symbols: [],
          accepted: ["1/115"],
          traps: []
        }
      ],
      solutionHtml: `Number of ways with at least $2$ red balls $= \\binom{4}{2}\\binom{6}{2} + \\binom{4}{3}\\binom{6}{1} + \\binom{4}{4} = 90 + 24 + 1 = 115$.<br>Since all $4$ red can happen in $\\binom{4}{4} = 1$ way, the conditional probability is $\\frac{1}{115}$.`
    }
  ]
};
