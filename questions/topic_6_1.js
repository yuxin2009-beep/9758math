window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 6.1: PROBABILITY (95 Prelim Questions • 19 per Skill • Streak Target = 4)
// ============================================================================
window.TOPIC_BANKS["6.1"] = {
  topicId: "6.1",
  topicTitle: "Topic 6.1 Probability",
  recommendedMasteryStreak: 4,
  skills: [
    {
      id: "6.1.1",
      title: "Counting Principles, ${}^n P_r$ & ${}^n C_r$",
      desc: "Applying addition and multiplication principles, distinguishing ordered selections (${}^n P_r$) from unordered selections (${}^n C_r$), and handling grouping and partitioning.",
      prereq: null,
      interactiveLink: "interactives/6_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: Counting Principles, ⁿPᵣ & ⁿCᵣ"
    },
    {
      id: "6.1.2",
      title: "Constrained Arrangements: Lines, Circles & Repetition",
      desc: "Arranging objects in a line or circle ($(n-1)!$), repeated identical objects ($\\frac{n!}{n_1!n_2!\\dots}$), grouping together, and slotting separated items.",
      prereq: "6.1.1",
      interactiveLink: "interactives/6_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Constrained Arrangements: Lines, Circles & Repetition"
    },
    {
      id: "6.1.3",
      title: "Probability Laws, Venn Diagrams & Independence",
      desc: "Using $P(A') = 1 - P(A)$, $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$, testing mutually exclusive ($P(A \\cap B) = 0$) vs independent ($P(A \\cap B) = P(A)P(B)$) events, and bounding probabilities.",
      prereq: "6.1.1",
      interactiveLink: "interactives/6_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: Probability Laws, Venn Diagrams & Independence"
    },
    {
      id: "6.1.4",
      title: "Conditional Probability & Tree Diagrams",
      desc: "Evaluating $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$, probability trees with/without replacement, and Bayes-type reverse conditional probabilities.",
      prereq: "6.1.3",
      interactiveLink: "interactives/6_1_lesson4.html",
      interactiveLabel: "Open Lesson 4: Conditional Probability & Tree Diagrams"
    },
    {
      id: "6.1.5",
      title: "Combinatorial Probability Synthesis",
      desc: "Combining ${}^n C_r$ / ${}^n P_r$ counting techniques with conditional probability, symmetry, and complementary counting.",
      prereq: "6.1.2",
      interactiveLink: "interactives/6_1_lesson5.html",
      interactiveLabel: "Open Lesson 5: Combinatorial Probability Synthesis"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 6.1.1: COUNTING PRINCIPLES, ^nP_r & ^nC_r (19 Qns: 6 T1, 7 T2, 6 T3)
    // =========================================================================
    {
      id: "611-T1-01",
      skillId: "6.1.1",
      source: "VJC Prelim 2025 P2 Q6(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A school committee of $5$ students is to be formed from $7$ boys and $5$ girls.<br>Find the number of ways the committee can be formed if it must contain <strong>at least $3$ girls</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Break the selection into mutually exclusive cases based on the exact number of girls chosen, then sum the combinations.",
          symbols: [],
          accepted: ["246"],
          traps: [
            {
              match: ["210"],
              msg: "At-Least Trap: $210$ only counts the case with $3$ girls and $2$ boys. Remember to include $4$ girls and $5$ girls as well."
            }
          ]
        }
      ],
      solutionHtml: `Sum the valid cases:<br>• $3$ girls, $2$ boys: ${}^5 C_3 \\times {}^7 C_2 = 10 \\times 21 = 210$.<br>• $4$ girls, $1$ boy: ${}^5 C_4 \\times {}^7 C_1 = 5 \\times 7 = 35$.<br>• $5$ girls, $0$ boys: ${}^5 C_5 \\times {}^7 C_0 = 1$.<br>Total $= 210 + 35 + 1 = 246$.`
    },
    {
      id: "611-T1-02",
      skillId: "6.1.1",
      source: "CJC Prelim 2022 P2 Q9(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A Junior College Volleyball team consists of $2$ setters, $3$ spikers, and $1$ libero. The CCA has $5$ setters, $7$ spikers, and $3$ liberos.<br>How many different teams can be formed?`,
      parts: [
        {
          id: "p1",
          label: "Number of different teams =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Select players for each position independently using combinations, then apply the multiplication principle.",
          symbols: [],
          accepted: ["1050"],
          traps: []
        }
      ],
      solutionHtml: `Number of teams $= {}^5 C_2 \\times {}^7 C_3 \\times {}^3 C_1 = 10 \\times 35 \\times 3 = 1050$.`
    },
    {
      id: "611-T1-03",
      skillId: "6.1.1",
      source: "MI Prelim 2022 P2 Q6(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A restaurant salad bar consists of $10$ different dishes, and customers are free to take any subset of these dishes.<br>Find the number of ways a customer can choose <strong>at least one dish</strong> from the salad bar.`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Consider the binary choice (take or skip) for each individual dish, then exclude the empty selection.",
          symbols: [],
          accepted: ["1023"],
          traps: [
            {
              match: ["1024"],
              msg: "Empty Selection Trap: $2^{10} = 1024$ includes taking $0$ dishes. Subtract $1$ for at least one dish."
            }
          ]
        }
      ],
      solutionHtml: `Each of the $10$ dishes can either be chosen or not chosen ($2^{10}$ subsets). Excluding the empty subset gives $2^{10} - 1 = 1023$.`
    },
    {
      id: "611-T1-04",
      skillId: "6.1.1",
      source: "CJC Prelim 2023 P2 Q7(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `In a class of $18$ students, there are $12$ girls and $6$ boys. A chairperson, a vice-chairperson, and a secretary are chosen from the $18$ students.<br>Find the number of ways these three roles can be filled so that:<br>(a) they are all girls;<br>(b) there is at least one girl and at least one boy.`,
      parts: [
        {
          id: "p1",
          label: "(a) All girls =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Since the three roles are distinct, the order of selection matters.",
          symbols: [],
          accepted: ["1320"],
          traps: [
            {
              match: ["220"],
              msg: "Order Matters Trap: $220$ treats the three roles as identical. Use permutations since Chairperson, Vice-Chairperson, and Secretary are distinct."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) At least one girl and one boy =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Use complementary counting: subtract the single-gender committees from all unrestricted committees.",
          symbols: [],
          accepted: ["3456"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> ${}^{12} P_3 = 12 \\times 11 \\times 10 = 1320$.<br><strong>(b)</strong> ${}^{18} P_3 - {}^{12} P_3 - {}^6 P_3 = 4896 - 1320 - 120 = 3456$.`
    },
    {
      id: "611-T1-05",
      skillId: "6.1.1",
      source: "JPJC Prelim 2025 P2 Q5(i)(ii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A magical pouch contains $12$ distinct orbs: $5$ red, $4$ blue, and $3$ green. A player randomly draws $4$ orbs without replacement (order does not matter).<br>Find the number of ways to draw $4$ orbs such that:<br>(a) there are no restrictions;<br>(b) there are <strong>at least two colours</strong> present.`,
      parts: [
        {
          id: "p1",
          label: "(a) No restrictions =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Select any 4 orbs from the total pool of 12 distinct orbs.",
          symbols: [],
          accepted: ["495"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) At least two colours =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Subtract the monochromatic selections (all 4 red or all 4 blue) from your answer in (a).",
          symbols: [],
          accepted: ["489"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> ${}^{12} C_4 = 495$.<br><strong>(b)</strong> Subtract all-red (${}^5 C_4 = 5$) and all-blue (${}^4 C_4 = 1$): $495 - 5 - 1 = 489$.`
    },
    {
      id: "611-T1-06",
      skillId: "6.1.1",
      source: "TMJC Prelim 2022 P2 Q7(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A team of $5$ people from a family of $7$ adults and $3$ children is to be selected for a competition.<br>Find the number of teams that can be selected if <strong>at most one child</strong> is included and the <strong>oldest adult must be in the team</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of teams =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Fix the oldest adult in the team first, then consider two cases for the remaining 4 spots: 0 children or 1 child.",
          symbols: [],
          accepted: ["75"],
          traps: []
        }
      ],
      solutionHtml: `With the oldest adult already selected, choose $4$ more from $6$ remaining adults and $3$ children:<br>• $0$ children, $4$ adults: ${}^3 C_0 \\times {}^6 C_4 = 15$.<br>• $1$ child, $3$ adults: ${}^3 C_1 \\times {}^6 C_3 = 3 \\times 20 = 60$.<br>Total $= 15 + 60 = 75$.`
    },
    {
      id: "611-T2-01",
      skillId: "6.1.1",
      source: "ACJC Prelim 2025 P2 Q6(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Nine distinct books are to be divided equally into <strong>three unlabelled parcels</strong> of $3$ books each.<br>Find the number of ways this division can be done.`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Form three groups sequentially, then correct for overcounting because identical-sized unlabelled groups can be permuted.",
          symbols: [],
          accepted: ["280"],
          traps: [
            {
              match: ["1680"],
              msg: "Unlabelled Group Trap: $1680$ assumes the $3$ parcels are distinct. Divide by $3!$ since the parcels are unlabelled."
            }
          ]
        }
      ],
      solutionHtml: `Since the $3$ parcels of equal size are unlabelled, number of ways $= \\frac{{}^9 C_3 \\times {}^6 C_3 \\times {}^3 C_3}{3!} = \\frac{1680}{6} = 280$.`
    },
    {
      id: "611-T2-02",
      skillId: "6.1.1",
      source: "ASRJC Prelim 2025 P2 Q11(b)(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A librarian selects a team of $12$ volunteers from a group of $18$, comprising $5$ youths, $6$ young adults, and $7$ seniors.<br>In how many ways can the team be formed if <strong>at least one volunteer</strong> must be chosen from each age group?`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Use complementary counting: subtract teams that completely exclude an entire age group from the total unrestricted teams.",
          symbols: [],
          accepted: ["18550"],
          traps: []
        }
      ],
      solutionHtml: `Total teams $= {}^{18} C_{12} = 18\\,564$. Subtract teams missing youths (${}^{13} C_{12} = 13$) and missing young adults (${}^{12} C_{12} = 1$; note seniors cannot be missing as $5 + 6 < 12$): $18\\,564 - 13 - 1 = 18\\,550$.`
    },
    {
      id: "611-T2-03",
      skillId: "6.1.1",
      source: "CJC Prelim 2025 P2 Q5(d)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A basketball club has $5$ centers, $8$ forwards, and $7$ guards. A match team requires $1$ center, $2$ forwards, and $2$ guards. One particular forward and one particular guard are injured and unavailable, while one of the remaining guards can play as <strong>either a guard or a forward</strong>.<br>How many different teams can now be formed?`,
      parts: [
        {
          id: "p1",
          label: "Number of different teams =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Partition into three mutually exclusive cases based on the versatile player: not selected, selected as a guard, or selected as a forward.",
          symbols: [],
          accepted: ["1925"],
          traps: []
        }
      ],
      solutionHtml: `Available: $5$ centers, $7$ pure forwards, $5$ pure guards, and $1$ versatile player.<br>• Versatile not chosen: ${}^5 C_1 \\times {}^7 C_2 \\times {}^5 C_2 = 1050$.<br>• Versatile as guard: ${}^5 C_1 \\times {}^7 C_2 \\times {}^5 C_1 = 525$.<br>• Versatile as forward: ${}^5 C_1 \\times {}^7 C_1 \\times {}^5 C_2 = 350$.<br>Total $= 1050 + 525 + 350 = 1925$.`
    },
    {
      id: "611-T2-04",
      skillId: "6.1.1",
      source: "HCI Prelim 2022 P2 Q8(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A school canteen committee consists of $4$ parents, $2$ student leaders, and $4$ teachers, chosen from $10$ parents, $5$ student leaders, and $8$ teachers. There is a married couple amongst the $10$ parents.<br>How many different canteen committees can be formed if the married couple <strong>cannot serve on the committee together</strong>?`,
      parts: [
        {
          id: "p1",
          label: "Number of committees =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Subtract the committees that include both members of the married couple from all unrestricted committees.",
          symbols: [],
          accepted: ["127400"],
          traps: []
        }
      ],
      solutionHtml: `Unrestricted committees $= ({}^{10} C_4)({}^5 C_2)({}^8 C_4) = 147\\,000$.<br>Committees with both parents $= ({}^8 C_2)({}^5 C_2)({}^8 C_4) = 19\\,600$.<br>Valid committees $= 147\\,000 - 19\\,600 = 127\\,400$.`
    },
    {
      id: "611-T2-05",
      skillId: "6.1.1",
      source: "VJC Prelim 2024 P2 Q5(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A team of $8$ people consists of $2$ married couples, $2$ single adults, and $2$ children.<br>A group of $3$ people is to be selected from the team. Find the number of different groups that can be formed if there <strong>must not be a married couple</strong> in the group.`,
      parts: [
        {
          id: "p1",
          label: "Number of groups =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Subtract all 3-person groups that contain one complete married couple from the total unrestricted groups.",
          symbols: [],
          accepted: ["44"],
          traps: []
        }
      ],
      solutionHtml: `Total groups $= {}^8 C_3 = 56$. Groups containing a married couple $= {}^2 C_1 \\times {}^6 C_1 = 12$. Hence valid groups $= 56 - 12 = 44$.`
    },
    {
      id: "611-T2-06",
      skillId: "6.1.1",
      source: "RVHS Prelim 2024 P2 Q6(a)(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The number $396\\,900$ can be expressed as $2^2 \\times 3^4 \\times 5^2 \\times 7^2$. Any positive factor of $396\\,900$ has the form $2^a \\times 3^b \\times 5^c \\times 7^d$ for non-negative integers $a, b, c, d$.<br>Find the total number of positive factors of $396\\,900$.`,
      parts: [
        {
          id: "p1",
          label: "Number of positive factors =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Count how many integer values each exponent can take (including zero), then apply the multiplication principle.",
          symbols: [],
          accepted: ["135"],
          traps: [
            {
              match: ["32"],
              msg: "Zero Exponent Trap: Each exponent $a, b, c, d$ can also be $0$! Remember to include $0$ in the choices for each prime power."
            }
          ]
        }
      ],
      solutionHtml: `Choices for $(a, b, c, d)$ are $3 \\times 5 \\times 3 \\times 3 = 135$ positive factors.`
    },
    {
      id: "611-T2-07",
      skillId: "6.1.1",
      source: "ACJC Prelim 2025 P2 Q7(a)(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A gathering of $12$ people breaks into $3$ groups of $4$ to play $3$ different games: carrom, UNO, and bridge.<br>Find the number of ways these $12$ people can be grouped if:<br>(a) there are no restrictions;<br>(b) Aaron and Sandy do not get along and <strong>must not be in the same group</strong>.`,
      parts: [
        {
          id: "p1",
          label: "(a) Unrestricted groupings =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Assign 4 people to carrom, 4 to UNO, and 4 to bridge sequentially (the three groups are distinct because the games differ).",
          symbols: [],
          accepted: ["34650"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Aaron and Sandy in different groups =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Subtract the groupings where Aaron and Sandy are placed together in the same game from your answer in (a).",
          symbols: [],
          accepted: ["25200"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> ${}^{12} C_4 \\times {}^8 C_4 \\times {}^4 C_4 = 495 \\times 70 \\times 1 = 34\\,650$.<br><strong>(b)</strong> Groupings with Aaron and Sandy together $= {}^3 C_1 \\times {}^{10} C_2 \\times {}^8 C_4 \\times {}^4 C_4 = 3 \\times 45 \\times 70 = 9450$. Valid groupings $= 34\\,650 - 9450 = 25\\,200$.`
    },
    {
      id: "611-T3-01",
      skillId: "6.1.1",
      source: "ACJC Prelim 2024 P2 Q7(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A dance entourage is made up of dancers from $6$ different countries, with $5$ dancers from each country.<br>Find the number of ways to form a team of $10$ dancers from <strong>$3$ different countries</strong> with <strong>at least $2$ dancers from each</strong> of those $3$ countries.`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "First select which 3 countries are represented, then list all integer partitions of 10 into three parts of size at least 2 (accounting for permutations of those sizes).",
          symbols: [],
          accepted: ["57000"],
          traps: []
        }
      ],
      solutionHtml: `Choose $3$ countries in ${}^6 C_3 = 20$ ways. Possible group sizes $\\ge 2$ summing to $10$:<br>• $(5, 3, 2)$: $3! \\times {}^5 C_5 \\times {}^5 C_3 \\times {}^5 C_2 = 600$.<br>• $(4, 4, 2)$: $\\frac{3!}{2!} \\times {}^5 C_4 \\times {}^5 C_4 \\times {}^5 C_2 = 750$.<br>• $(4, 3, 3)$: $\\frac{3!}{2!} \\times {}^5 C_4 \\times {}^5 C_3 \\times {}^5 C_3 = 1500$.<br>Total $= 20 \\times (600 + 750 + 1500) = 57\\,000$.`
    },
    {
      id: "611-T3-02",
      skillId: "6.1.1",
      source: "EJC Prelim 2022 P2 Q8(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Nine bulbs are placed along the perimeter of a triangle $XYZ$ (excluding the vertices $X, Y, Z$): $3$ bulbs on side $XY$, $4$ bulbs on side $YZ$, and $2$ bulbs on side $ZX$.<br>How many different triangles can be formed by connecting any $3$ of these $9$ bulbs?`,
      parts: [
        {
          id: "p1",
          label: "Number of triangles =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Any 3 non-collinear points define a unique triangle; subtract triplets that lie on the same side of triangle XYZ.",
          symbols: [],
          accepted: ["79"],
          traps: [
            {
              match: ["84"],
              msg: "Collinear Points Trap: Choosing $3$ bulbs from the same side forms a straight line, not a triangle! Subtract collinear combinations."
            }
          ]
        }
      ],
      solutionHtml: `Subtracting collinear triples on side $XY$ and side $YZ$ gives ${}^9 C_3 - {}^3 C_3 - {}^4 C_3 = 84 - 1 - 4 = 79$.`
    },
    {
      id: "611-T3-03",
      skillId: "6.1.1",
      source: "RVHS Prelim 2025 P2 Q6(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Three friends want to distribute $5$ distinct slices of pizza amongst themselves.<br>Find the number of ways this can be done such that <strong>everyone gets at least one slice</strong> of pizza.`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Partition the 5 distinct slices into three non-empty subsets (either sizes 3-1-1 or 2-2-1), then assign those subsets to the 3 friends.",
          symbols: [],
          accepted: ["150"],
          traps: []
        }
      ],
      solutionHtml: `• Split $(3, 1, 1)$: $\\frac{{}^5 C_3 \\times {}^2 C_1 \\times {}^1 C_1}{2!} \\times 3! = 60$.<br>• Split $(2, 2, 1)$: $\\frac{{}^5 C_2 \\times {}^3 C_2 \\times {}^1 C_1}{2!} \\times 3! = 90$.<br>Total $= 60 + 90 = 150$.`
    },
    {
      id: "611-T3-04",
      skillId: "6.1.1",
      source: "TJC Prelim 2024 P2 Q6(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A $4$-letter codeword is formed using the letters in the word <strong>REFRESHMENT</strong> ($3$ E's, $2$ R's, and $6$ distinct single letters: F, S, H, M, N, T).<br>Find the total number of different $4$-letter codewords that can be formed.`,
      parts: [
        {
          id: "p1",
          label: "Number of 4-letter codewords =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Classify codewords by multiplicity pattern (all distinct, one pair, two pairs, or three of a kind), select the letters, and permute each case.",
          symbols: [],
          accepted: ["2218"],
          traps: []
        }
      ],
      solutionHtml: `• $4$ distinct: ${}^8 P_4 = 1680$.<br>• $2$ alike + $2$ distinct: ${}^2 C_1 \\times {}^7 C_2 \\times \\frac{4!}{2!} = 504$.<br>• $2$ alike + $2$ alike (EE, RR): $\\frac{4!}{2!2!} = 6$.<br>• $3$ alike (EEE) + $1$ distinct: ${}^7 C_1 \\times \\frac{4!}{3!} = 28$.<br>Total $= 1680 + 504 + 6 + 28 = 2218$.`
    },
    {
      id: "611-T3-05",
      skillId: "6.1.1",
      source: "ASRJC Prelim 2025 P2 Q11(b)(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A librarian creates $4$-letter access codes using the letters from the word <strong>BOOKKEEPER</strong> ($3$ E's, $2$ O's, $2$ K's, and $3$ distinct letters: B, P, R).<br>Find the total number of different $4$-letter access codes that can be created if there are <strong>no restrictions</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of 4-letter access codes =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Sum all letter-repetition patterns: 4 distinct, 1 pair + 2 distinct, 2 pairs, and 3 identical + 1 distinct.",
          symbols: [],
          accepted: ["758"],
          traps: []
        }
      ],
      solutionHtml: `• $4$ distinct: ${}^6 P_4 = 360$.<br>• $2$ alike + $2$ distinct: ${}^3 C_1 \\times {}^5 C_2 \\times \\frac{4!}{2!} = 360$.<br>• $2$ alike + $2$ alike: ${}^3 C_2 \\times \\frac{4!}{2!2!} = 18$.<br>• $3$ alike (EEE) + $1$ distinct: ${}^5 C_1 \\times \\frac{4!}{3!} = 20$.<br>Total $= 360 + 360 + 18 + 20 = 758$.`
    },
    {
      id: "611-T3-06",
      skillId: "6.1.1",
      source: "TJC Prelim 2025 P2 Q6(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `There are $12$ specific locations in a $3$-storey building ($3$ on the 1st storey, $3$ on the 2nd storey, and $6$ on the 3rd storey) where $5$ treasures are to be hidden, with at most one treasure per location. Among the $5$ treasures, <strong>$4$ are identical and $1$ is unique</strong>.<br>Find the number of ways to distribute the $5$ treasures if:<br>(a) there are no restrictions;<br>(b) there is at least $1$ treasure on each of the 1st and 2nd storeys, and at least $2$ treasures on the 3rd storey.`,
      parts: [
        {
          id: "p1",
          label: "(a) No restrictions =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Choose 5 locations out of 12, then choose which 1 of those 5 chosen locations receives the unique treasure.",
          symbols: [],
          accepted: ["3960"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Storey constraints satisfied =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Find the valid storey counts (1,1,3), (2,1,2), or (1,2,2), choose locations on each storey, then multiply by 5 ways to place the unique treasure.",
          symbols: [],
          accepted: ["2250"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> ${}^{12} C_5 \\times 5 = 792 \\times 5 = 3960$.<br><strong>(b)</strong> Valid location counts across (1st, 2nd, 3rd):<br>• $(1, 1, 3)$: ${}^3 C_1 \\cdot {}^3 C_1 \\cdot {}^6 C_3 = 180$.<br>• $(2, 1, 2)$ and $(1, 2, 2)$: $2 \\times ({}^3 C_2 \\cdot {}^3 C_1 \\cdot {}^6 C_2) = 270$.<br>Multiply total location sets ($450$) by $5$ choices for the unique treasure: $450 \\times 5 = 2250$.`
    },

    // =========================================================================
    // SKILL 6.1.2: CONSTRAINED ARRANGEMENTS (19 Qns: 6 T1, 7 T2, 6 T3)
    // =========================================================================
    {
      id: "612-T1-01",
      skillId: "6.1.2",
      source: "HCI Prelim 2025 P2 Q6(a)(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the number of distinct arrangements of all $9$ letters of the word <strong>STATISTIC</strong> in which:<br>(a) there are no restrictions;<br>(b) the three letters <strong>T</strong> are all separated.`,
      parts: [
        {
          id: "p1",
          label: "(a) Unrestricted arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Account for repeated identical letters by dividing 9! by the factorial of each repeated letter's frequency.",
          symbols: [],
          accepted: ["15120"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) All three T's separated =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Arrange the non-T letters first, then use combinations (since the T's are identical) to slot them into the gaps.",
          symbols: [],
          accepted: ["6300"],
          traps: [
            {
              match: ["37800"],
              msg: "Identical Slotting Trap: Since the $3$ T's are identical, slotting them into gaps uses combinations rather than permutations."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{9!}{3!2!2!} = 15\\,120$.<br><strong>(b)</strong> Arrange S, A, I, S, I, C in $\\frac{6!}{2!2!} = 180$ ways, creating $7$ gaps. Slot the $3$ identical T's in ${}^7 C_3 = 35$ ways: $180 \\times 35 = 6300$.`
    },
    {
      id: "612-T1-02",
      skillId: "6.1.2",
      source: "EJC Prelim 2020 P2 Q6(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Nine letter tiles that spell the word <strong>PRINCIPAL</strong> ($2$ P's, $2$ I's, and $5$ distinct letters) are arranged in a row.<br>Find the number of ways to arrange the nine tiles such that all the <strong>vowels are together</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Bundle all vowels into a single super-unit, permute the units with repeated consonants, then permute the vowels internally.",
          symbols: [],
          accepted: ["7560"],
          traps: []
        }
      ],
      solutionHtml: `Group the $3$ vowels (I, I, A) as $1$ unit alongside the $6$ consonants (P, R, N, C, P, L): $\\frac{7!}{2!} \\times \\frac{3!}{2!} = 2520 \\times 3 = 7560$.`
    },
    {
      id: "612-T1-03",
      skillId: "6.1.2",
      source: "NYJC Prelim 2024 P2 Q6(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A carpark has a row of $10$ parking lots containing $9$ cars of different makes ($2$ blue, $2$ red, and $5$ of other distinct colours) and $1$ empty lot.<br>Find the number of different arrangements if:<br>(a) there are no restrictions;<br>(b) both blue cars are next to each other AND both red cars are next to each other.`,
      parts: [
        {
          id: "p1",
          label: "(a) No restrictions =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Treat the 9 distinct cars and 1 empty lot as 10 distinct items in a row.",
          symbols: [],
          accepted: ["3628800"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Blue pair together and red pair together =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Bundle the blue cars as 1 block and the red cars as 1 block, remembering that cars of the same colour are different makes.",
          symbols: [],
          accepted: ["161280"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $10! = 3\\,628\\,800$.<br><strong>(b)</strong> $8! \\times 2! \\times 2! = 40\\,320 \\times 4 = 161\\,280$.`
    },
    {
      id: "612-T1-04",
      skillId: "6.1.2",
      source: "JPJC Prelim 2024 P2 Q6(a)(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The individual letters of the word <strong>APPROPRIATE</strong> ($3$ P's, $2$ A's, $2$ R's, and $4$ distinct letters) are printed on cards and arranged in a straight line.<br>Find the number of arrangements in which the letters are <strong>not in alphabetical order</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Only 1 arrangement puts all letters in alphabetical order; subtract 1 from the total distinct arrangements.",
          symbols: [],
          accepted: ["1663199"],
          traps: []
        }
      ],
      solutionHtml: `Total distinct arrangements $= \\frac{11!}{3!2!2!} = 1\\,663\\,200$. Subtracting the $1$ alphabetical arrangement gives $1\\,663\\,199$.`
    },
    {
      id: "612-T1-05",
      skillId: "6.1.2",
      source: "YIJC Prelim 2024 P2 Q7(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A company has $12$ employees consisting of $3$ men and $9$ women.<br>How many ways can all $12$ employees be seated around a round table with $12$ identical chairs such that <strong>no two men are seated next to each other</strong>?`,
      parts: [
        {
          id: "p1",
          label: "Number of circular arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Seat the 9 women in a circle first using (n - 1)!, then slot the 3 men into the gaps created between them.",
          symbols: [],
          accepted: ["20321280"],
          traps: []
        }
      ],
      solutionHtml: `Seat the $9$ women in a circle in $(9 - 1)! = 8!$ ways, creating $9$ gaps. Slot the $3$ men into these gaps in ${}^9 P_3$ ways: $8! \\times {}^9 P_3 = 40\\,320 \\times 504 = 20\\,321\\,280$.`
    },
    {
      id: "612-T1-06",
      skillId: "6.1.2",
      source: "MI Prelim 2024 P2 Q6(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A group consists of $8$ students and $2$ teachers ($10$ people in total).<br>Find the number of ways the group can stand in a single row for a photograph if the <strong>$2$ teachers must stand at the two ends</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Arrange the 2 teachers at the left and right ends first, then permute the 8 students in the middle.",
          symbols: [],
          accepted: ["80640"],
          traps: []
        }
      ],
      solutionHtml: `The $2$ teachers occupy the two ends in $2! = 2$ ways, and the $8$ students stand in between in $8! = 40\\,320$ ways: $2 \\times 40\\,320 = 80\\,640$.`
    },
    {
      id: "612-T2-01",
      skillId: "6.1.2",
      source: "NYJC Prelim 2025 P2 Q6(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Five married couples ($10$ people) are to be seated around a circular table with $10$ indistinguishable chairs.<br>Find the number of seating arrangements if <strong>each husband sits next to his wife</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of circular arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Treat each married couple as a single unit arranged in a circle, then multiply by the internal arrangements of each couple.",
          symbols: [],
          accepted: ["768"],
          traps: [
            {
              match: ["3840"],
              msg: "Circular Symmetry Trap: $3840$ is for a straight line. Around a circle, $5$ units are arranged in $(5 - 1)!$ ways."
            }
          ]
        }
      ],
      solutionHtml: `Grouping each couple gives $5$ units around a circle: $(5 - 1)! = 24$ ways. Within each couple, husband and wife can swap in $2$ ways: $24 \\times 2^5 = 768$.`
    },
    {
      id: "612-T2-02",
      skillId: "6.1.2",
      source: "RI Prelim 2023 P2 Q6",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A group of $5$ boys and $3$ girls sit at random at a round table with $8$ indistinguishable chairs. Find the number of arrangements so that:<br>(a) no $2$ girls are adjacent to each other;<br>(b) all $3$ girls are seated together;<br>(c) <strong>exactly $2$</strong> of the $3$ girls are adjacent to each other.`,
      parts: [
        {
          id: "p1",
          label: "(a) No 2 girls adjacent =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Seat the 5 boys in a circle first, then slot the 3 girls into the resulting gaps.",
          symbols: [],
          accepted: ["1440"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) All 3 girls together =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Bundle all 3 girls as a single block alongside the 5 boys around the circle.",
          symbols: [],
          accepted: ["720"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Exactly 2 girls adjacent =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Use complementary counting: subtract (a) and (b) from the total unrestricted circular arrangements.",
          symbols: [],
          accepted: ["2880"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(5-1)! \\times {}^5 P_3 = 24 \\times 60 = 1440$.<br><strong>(b)</strong> $(6-1)! \\times 3! = 120 \\times 6 = 720$.<br><strong>(c)</strong> $7! - 1440 - 720 = 5040 - 2160 = 2880$.`
    },
    {
      id: "612-T2-03",
      skillId: "6.1.2",
      source: "DHS Prelim 2022 P2 Q6(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find the number of ways the $10$ distinct letters of the word <strong>ABDUCTIONS</strong> can be arranged in a circle such that the letters <strong>A, O, and U must not be next to one another</strong> (i.e. no two of A, O, U are adjacent).`,
      parts: [
        {
          id: "p1",
          label: "Number of circular arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Arrange the 7 consonants in a circle first, then slot the 3 vowels into the gaps.",
          symbols: [],
          accepted: ["151200"],
          traps: []
        }
      ],
      solutionHtml: `Arrange the $7$ consonants in a circle in $(7 - 1)! = 720$ ways, creating $7$ gaps. Slot A, O, and U into $3$ of these gaps in ${}^7 P_3 = 210$ ways: $720 \\times 210 = 151\\,200$.`
    },
    {
      id: "612-T2-04",
      skillId: "6.1.2",
      source: "RI Prelim 2025 P2 Q6(a)(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Kitty has $5$ small, $3$ medium, and $2$ large spherical charms, and each of the $10$ charms is uniquely designed.<br>(a) How many ways can she arrange all $10$ charms in a circle with charms of the <strong>same size next to each other</strong>?<br>(b) How many ways can she arrange all $10$ charms in a line with <strong>none of the small charms next to each other</strong>?`,
      parts: [
        {
          id: "p1",
          label: "(a) Circle with same sizes together =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Group each size category into a block, arrange the 3 blocks in a circle, and permute each block internally.",
          symbols: [],
          accepted: ["2880"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Line with no small charms adjacent =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Arrange the non-small charms in a line first, then slot the 5 distinct small charms into the available gaps.",
          symbols: [],
          accepted: ["86400"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(3 - 1)! \\times 5! \\times 3! \\times 2! = 2 \\times 120 \\times 6 \\times 2 = 2880$.<br><strong>(b)</strong> $5! \\times {}^6 P_5 = 120 \\times 720 = 86\\,400$.`
    },
    {
      id: "612-T2-05",
      skillId: "6.1.2",
      source: "TJC Prelim 2022 P2 Q6(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A group of $3$ married couples, $2$ single men, and $2$ single women ($10$ people in total) sit at a round table for dinner where the <strong>$10$ seats are numbered</strong> $1$ to $10$.<br>Find the number of different seating arrangements if each married couple must sit together.`,
      parts: [
        {
          id: "p1",
          label: "Number of numbered circular arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "First count the arrangements as if seats were indistinguishable, then multiply by the number of distinct rotations around the numbered table.",
          symbols: [],
          accepted: ["57600"],
          traps: [
            {
              match: ["5760"],
              msg: "Numbered Seats Trap: $5760$ is for indistinguishable seats. Since the $10$ seats are numbered, multiply by $10$ rotations."
            }
          ]
        }
      ],
      solutionHtml: `With indistinguishable seats, $3$ couples + $4$ singles form $7$ units: $(7 - 1)! \\times 2^3 = 5760$. Because the $10$ seats are numbered, multiply by $10$ rotations to get $57\\,600$.`
    },
    {
      id: "612-T2-06",
      skillId: "6.1.2",
      source: "YIJC Prelim 2025 P2 Q6(a)(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A game set consists of $1$ red brick, $2$ white bricks, $3$ orange bricks, and $4$ blue bricks (identical except for colour).<br>(a) Find the number of ways to arrange the $10$ bricks in a row if all the orange bricks are separated.<br>(b) If the $10$ bricks are arranged in a pyramid of $4$ rows (rows of $1, 2, 3, 4$ bricks), find the number of arrangements with <strong>exactly two orange bricks and only one white brick in the same row</strong>.`,
      parts: [
        {
          id: "p1",
          label: "(a) Row with orange bricks separated =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Arrange the 7 non-orange bricks first, then slot the 3 identical orange bricks into the gaps using combinations.",
          symbols: [],
          accepted: ["5880"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Pyramid with 2 orange and 1 white in same row =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Consider the two rows wide enough to hold at least 3 bricks (Row 3 and Row 4) separately.",
          symbols: [],
          accepted: ["2430"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{7!}{2!4!} \\times {}^8 C_3 = 105 \\times 56 = 5880$.<br><strong>(b)</strong> Row 3 ($2$ O, $1$ W): $\\frac{3!}{2!} \\times \\frac{7!}{4!} = 630$. Row 4 ($2$ O, $1$ W, $1$ other): $\\frac{4!}{2!} \\times \\frac{6!}{4!} + \\frac{4!}{2!} \\times \\frac{6!}{3!} = 360 + 1440 = 1800$. Total $= 2430$.`
    },
    {
      id: "612-T2-07",
      skillId: "6.1.2",
      source: "RI Prelim 2024 P2 Q6(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Eleven cards spell the word <strong>COFFEEHOUSE</strong> ($3$ E's, $2$ F's, $2$ O's, and $4$ distinct letters C, H, U, S) when arranged in a row.<br>Find the number of different arrangements in which the <strong>$2$ F's are next to each other</strong> AND <strong>no two E's are next to each other</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Bundle the 2 F's as one block, arrange it with the remaining non-E letters, then slot the 3 identical E's into the gaps.",
          symbols: [],
          accepted: ["141120"],
          traps: []
        }
      ],
      solutionHtml: `Group FF as $1$ unit with C, O, O, H, U, S ($7$ units, with $2$ O's): $\\frac{7!}{2!} = 2520$ ways, creating $8$ gaps. Slot the $3$ identical E's in ${}^8 C_3 = 56$ ways: $2520 \\times 56 = 141\\,120$.`
    },
    {
      id: "612-T3-01",
      skillId: "6.1.2",
      source: "HCI Prelim 2025 P2 Q5(a)(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The $11$ letters in the word <strong>INSPIRATION</strong> ($3$ I's, $2$ N's, and $6$ distinct single letters) are arranged in a row.<br>Find the number of ways in which the letters <strong>N are together OR the letters I must all be separated, but not both</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Use exclusive-OR inclusion-exclusion: add the two individual event counts and subtract twice their intersection.",
          symbols: [],
          accepted: ["1733760"],
          traps: []
        }
      ],
      solutionHtml: `• $n(N\\text{ together}) = \\frac{10!}{3!} = 604\\,800$.<br>• $n(I\\text{'s separated}) = \\frac{8!}{2!} \\times {}^9 C_3 = 1\\,693\\,440$.<br>• $n(N\\text{ together} \\cap I\\text{'s separated}) = 7! \\times {}^8 C_3 = 282\\,240$.<br>Exclusive OR $= 604\\,800 + 1\\,693\\,440 - 2(282\\,240) = 1\\,733\\,760$.`
    },
    {
      id: "612-T3-02",
      skillId: "6.1.2",
      source: "NJC Prelim 2025 P2 Q7",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A toy train consists of $4$ identical engines (E), $3$ identical carriages (C), and $2$ identical wagons (W) placed in a line.<br>(a) Find the number of ways to form the train if <strong>either the first unit is an engine OR the last two units are engines, or both</strong>.<br>(b) Find the number of ways to form the train if the first unit is an engine and <strong>all carriages are in front of all wagons</strong>.`,
      parts: [
        {
          id: "p1",
          label: "(a) First is E or last two are E's =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Apply the Principle of Inclusion-Exclusion to the two boundary conditions.",
          symbols: [],
          accepted: ["710"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) First is E and all C's before all W's =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Fix the first engine, then choose which of the remaining 8 positions hold the remaining 3 identical engines (the C's and W's then have only one valid order).",
          symbols: [],
          accepted: ["56"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{8!}{3!3!2!} + \\frac{7!}{2!3!2!} - \\frac{6!}{1!3!2!} = 560 + 210 - 60 = 710$.<br><strong>(b)</strong> Fix E first; among the remaining $8$ positions, choose $3$ for E's (${}^8 C_3 = 56$ ways), and the remaining $5$ positions are uniquely filled as C, C, C, W, W.`
    },
    {
      id: "612-T3-03",
      skillId: "6.1.2",
      source: "EJC Prelim 2022 P2 Q8(d)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Nine bulbs labelled <strong>A, A, B, B, C, C, D, E, F</strong> are laid on the floor in a circular arrangement.<br>Find the number of possible circular arrangements if the <strong>$2$ A's are separated AND the $2$ B's are separated</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of circular arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Use complementary counting with inclusion-exclusion: subtract arrangements with AA together and BB together, then add back arrangements with both pairs together.",
          symbols: [],
          accepted: ["2880"],
          traps: []
        }
      ],
      solutionHtml: `Total $= \\frac{8!}{2!2!2!} = 5040$. Subtract AA together ($\\frac{7!}{2!2!} = 1260$) and BB together ($1260$), then add back both AA and BB together ($\\frac{6!}{2!} = 360$): $5040 - 1260 - 1260 + 360 = 2880$.`
    },
    {
      id: "612-T3-04",
      skillId: "6.1.2",
      source: "RVHS Prelim 2020 P2 Q5(b)(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A photographer arranges $4$ male and $5$ female teachers of distinct heights side by side in a straight line.<br>Find the number of ways they can stand if the female teachers are arranged in <strong>ascending order of height from left to right</strong>, and <strong>no two female teachers stand next to each other</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Arrange the male teachers first to create gaps; since no two women are adjacent and their relative height order is fixed, see how many ways they can fill those gaps.",
          symbols: [],
          accepted: ["24"],
          traps: []
        }
      ],
      solutionHtml: `Arrange the $4$ male teachers in $4! = 24$ ways. This creates $5$ gaps, and the $5$ female teachers must occupy all $5$ gaps in their unique ascending height order ($1$ way): $24 \\times 1 = 24$.`
    },
    {
      id: "612-T3-05",
      skillId: "6.1.2",
      source: "SAJC Prelim 2024 P2 Q7",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Seven indistinguishable department cards ($1$ Admin, $1$ HR, $2$ Marketing, and $3$ Sales) are placed around a circular table with $7$ seats.<br>Find the number of distinct circular arrangements where <strong>Marketing cards are not together AND Sales cards are not all together</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of circular arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Apply complementary inclusion-exclusion from all distinct circular permutations of the 7 cards.",
          symbols: [],
          accepted: ["34"],
          traps: []
        }
      ],
      solutionHtml: `Total distinct circular arrangements $= \\frac{6!}{2!3!} = 60$. Subtract MM together ($\\frac{5!}{3!} = 20$) and SSS together ($\\frac{4!}{2!} = 12$), then add back both together ($3! = 6$): $60 - 20 - 12 + 6 = 34$.`
    },
    {
      id: "612-T3-06",
      skillId: "6.1.2",
      source: "VJC Prelim 2021 P2 Q5(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Find the number of ways in which all $12$ letters of the word <strong>MISSPELLINGS</strong> ($3$ S's, $2$ I's, $2$ L's, and $5$ distinct letters M, P, E, N, G) can be arranged in a row if <strong>between any two S's, there must be at least $4$ other letters</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter an integer",
          hint: "There are 9 non-S letters and 3 S's; determine all valid position triplets for the 3 S's in a 12-slot row such that consecutive S positions differ by at least 5.",
          symbols: [],
          accepted: ["362880"],
          traps: []
        }
      ],
      solutionHtml: `Let the $3$ S's occupy positions $x_1 < x_2 < x_3$ in $\\{1, \\dots, 12\\}$ with $x_2 - x_1 \\ge 5$ and $x_3 - x_2 \\ge 5$. The number of valid triplets $(x_1, x_2, x_3)$ is ${}^4 C_3 = 4$ (specifically $(1,6,11), (1,6,12), (1,7,12), (2,7,12)$). For each, arrange the remaining $9$ letters in $\\frac{9!}{2!2!} = 90\\,720$ ways: $4 \\times 90\\,720 = 362\\,880$.`
    },

    // =========================================================================
    // SKILL 6.1.3: PROBABILITY LAWS, VENN DIAGRAMS & INDEPENDENCE (19 Qns)
    // =========================================================================
    {
      id: "613-T1-01",
      skillId: "6.1.3",
      source: "RI Prelim 2025 P2 Q6(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Events $A$ and $B$ are such that $P(A) = 0.45$, $P(B) = 0.60$, and $P(A \\cup B) = 0.78$.<br>(a) Find $P(A \\cap B)$.<br>(b) Determine whether $A$ and $B$ are independent.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(A \\cap B) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Use the addition rule connecting union and intersection of two events.",
          symbols: [],
          accepted: ["0.27", "27/100"],
          traps: []
        },
        {
          id: "p2",
          type: "mcq",
          options: [
            "Yes, $A$ and $B$ are independent because $P(A) \\times P(B) = P(A \\cap B)$.",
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
      id: "613-T1-02",
      skillId: "6.1.3",
      source: "DHS Prelim 2025 P2 Q6(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Events $C$ and $D$ are independent with $P(C) = 0.4$ and $P(C' \\cap D) = 0.42$.<br>Find the exact value of $P(C \\cup D')$.`,
      parts: [
        {
          id: "p1",
          label: "$P(C \\cup D') =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Apply De Morgan's Law to relate the union to its complementary intersection.",
          symbols: [],
          accepted: ["0.58", "29/50"],
          traps: []
        }
      ],
      solutionHtml: `By De Morgan's Law, $P(C \\cup D') = 1 - P(C' \\cap D) = 1 - 0.42 = 0.58$.`
    },
    {
      id: "613-T1-03",
      skillId: "6.1.3",
      source: "ACJC Prelim 2024 P2 Q6(b)(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Events $A$ and $B$ are independent with $P(A' \\mid B') = 0.85$ and $P(B') = 0.8$. A third event $C$ is mutually exclusive with $A$, and $P(A' \\cap C') = 0.52$.<br>Find:<br>(a) $P(A \\cap B')$;<br>(b) $P(C)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(A \\cap B') =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "If A and B are independent, then A' and B' are also independent, so P(A' | B') = P(A').",
          symbols: [],
          accepted: ["0.12", "3/25"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(C) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Use De Morgan's Law to find P(A ∪ C), then apply mutual exclusivity.",
          symbols: [],
          accepted: ["0.33", "33/100"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Independence gives $P(A') = P(A' \\mid B') = 0.85 \\Rightarrow P(A) = 0.15$. Thus $P(A \\cap B') = 0.15 \\times 0.8 = 0.12$.<br><strong>(b)</strong> $P(A \\cup C) = 1 - 0.52 = 0.48 = P(A) + P(C) \\Rightarrow P(C) = 0.48 - 0.15 = 0.33$.`
    },
    {
      id: "613-T1-04",
      skillId: "6.1.3",
      source: "MI Prelim 2025 P2 Q8(i)(iii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `For events $A$ and $B$, $P(A) = \\frac{11}{20}$, $P(A \\cup B) = \\frac{4}{5}$, and $P(B \\mid A) = \\frac{4}{11}$. A third event $C$ is independent of $B$ with $P(C) = 0.6$.<br>Find:<br>(a) $P(B)$; <br>(b) $P(B \\cap C)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(B) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "First compute P(A ∩ B) from the conditional probability definition, then use P(A ∪ B).",
          symbols: [],
          accepted: ["0.45", "9/20"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(B \\cap C) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Apply the multiplication rule for independent events.",
          symbols: [],
          accepted: ["0.27", "27/100"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A \\cap B) = \\frac{4}{11} \\times \\frac{11}{20} = 0.2$. Then $0.8 = 0.55 + P(B) - 0.2 \\Rightarrow P(B) = 0.45$.<br><strong>(b)</strong> $P(B \\cap C) = 0.45 \\times 0.6 = 0.27$.`
    },
    {
      id: "613-T1-05",
      skillId: "6.1.3",
      source: "MI Prelim 2021 P2 Q6(i)(ii)(iii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Events $A$ and $B$ satisfy $P(A) = 0.6$, $P(A \\cup B) = 0.8$, and $P(A \\cap B') = 0.55$. A third event $C$ is independent of $B$ with $P(C) = 0.6$.<br>Find:<br>(a) $P(B)$; <br>(b) $P(B' \\cap C)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(B) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Find P(A ∩ B) = P(A) - P(A ∩ B'), then solve for P(B) using P(A ∪ B).",
          symbols: [],
          accepted: ["0.25", "1/4"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(B' \\cap C) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Since B and C are independent, B' and C are also independent.",
          symbols: [],
          accepted: ["0.45", "9/20"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A \\cap B) = 0.6 - 0.55 = 0.05$, so $P(B) = 0.8 - 0.6 + 0.05 = 0.25$.<br><strong>(b)</strong> $P(B' \\cap C) = P(B')P(C) = 0.75 \\times 0.6 = 0.45$.`
    },
    {
      id: "613-T1-06",
      skillId: "6.1.3",
      source: "JPJC Prelim 2025 P2 Q9(i)(ii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Events $A$ and $B$ satisfy $P(B) = \\frac{1}{3}$, $P(A \\mid B) = \\frac{2}{5}$, and $P(A \\cup B) = \\frac{3}{5}$.<br>Find the exact values of:<br>(a) $P(A)$; <br>(b) $P(A' \\cap B)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(A) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Find P(A ∩ B) first using P(A | B) × P(B), then substitute into the union formula.",
          symbols: [],
          accepted: ["0.4", "2/5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(A' \\cap B) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Subtract the intersection P(A ∩ B) from P(B).",
          symbols: [],
          accepted: ["0.2", "1/5"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A \\cap B) = \\frac{2}{5} \\times \\frac{1}{3} = \\frac{2}{15}$. Then $P(A) = \\frac{3}{5} - \\frac{1}{3} + \\frac{2}{15} = \\frac{6}{15} = \\frac{2}{5}$.<br><strong>(b)</strong> $P(A' \\cap B) = \\frac{1}{3} - \\frac{2}{15} = \\frac{1}{5}$.`
    },
    {
      id: "613-T2-01",
      skillId: "6.1.3",
      source: "ACJC Prelim 2025 P2 Q6(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `For events $A$ and $B$, it is given that $P(B \\mid A) = 0.2$, $P(A \\mid B) = 0.6$, and $P(A' \\cap B') = 0.3$.<br>Find the exact value of $P(A \\cap B)$.`,
      parts: [
        {
          id: "p1",
          label: "$P(A \\cap B) =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Express both P(A) and P(B) in terms of a single unknown x = P(A ∩ B), then use P(A ∪ B) = 1 - P(A' ∩ B').",
          symbols: [],
          accepted: ["21/170", "0.124"],
          traps: []
        }
      ],
      solutionHtml: `Let $x = P(A \\cap B)$. From $P(B \\mid A) = 0.2$, $P(A) = 5x$; from $P(A \\mid B) = 0.6$, $P(B) = \\frac{5}{3}x$. Since $P(A \\cup B) = 1 - 0.3 = 0.7$, we have $5x + \\frac{5}{3}x - x = 0.7 \\Rightarrow \\frac{17}{3}x = 0.7 \\Rightarrow x = \\frac{21}{170} \\approx 0.124$.`
    },
    {
      id: "613-T2-02",
      skillId: "6.1.3",
      source: "VJC Prelim 2025 P2 Q6(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Two events $A$ and $B$ are such that $P(A) = p$ and $P(B) = \\frac{5}{4}p$. It is given that $P(A \\cup B) = P(A \\mid B) = 0.6$.<br>Find the exact value of $p$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $p =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Express P(A ∩ B) in terms of p using P(A | B), then substitute into the union equation.",
          symbols: [],
          accepted: ["0.4", "2/5"],
          traps: []
        }
      ],
      solutionHtml: `$P(A \\cap B) = P(A \\mid B)P(B) = 0.6 \\times \\frac{5}{4}p = 0.75p$. Substituting into $P(A \\cup B) = p + 1.25p - 0.75p = 0.6 \\Rightarrow 1.5p = 0.6 \\Rightarrow p = 0.4$.`
    },
    {
      id: "613-T2-03",
      skillId: "6.1.3",
      source: "NJC Prelim 2023 P2 Q8(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Events $A, B,$ and $C$ are such that $P(A) = 0.1$, $P(B) = 0.2$, and $P(C) = c$. $A$ and $B$ are independent events, while $A$ and $C$ are mutually exclusive events.<br>Given that $P(A \\cup B) = P(A' \\cap C')$, find the value of $c$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $c =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Evaluate P(A ∪ B) using independence, and rewrite P(A' ∩ C') as 1 - P(A ∪ C) using mutual exclusivity.",
          symbols: [],
          accepted: ["0.62", "31/50"],
          traps: []
        }
      ],
      solutionHtml: `$P(A \\cup B) = 0.1 + 0.2 - 0.1(0.2) = 0.28$. Since $A$ and $C$ are mutually exclusive, $P(A' \\cap C') = 1 - (0.1 + c) = 0.9 - c$. Equating $0.9 - c = 0.28$ gives $c = 0.62$.`
    },
    {
      id: "613-T2-04",
      skillId: "6.1.3",
      source: "TMJC Prelim 2023 P2 Q5(a)(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `For events $A$ and $B$, it is given that $P(B') = 0.51$, $P(A' \\cap B') = 0.15$, and $P(B \\mid A) = \\frac{11}{29}$.<br>Find:<br>(a) $P(A \\cap B')$;<br>(b) $P(A)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(A \\cap B') =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Partition B' into (A ∩ B') and (A' ∩ B').",
          symbols: [],
          accepted: ["0.36", "9/25"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(A) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Express P(A ∩ B') in terms of P(A) using P(B | A).",
          symbols: [],
          accepted: ["0.58", "29/50"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A \\cap B') = P(B') - P(A' \\cap B') = 0.51 - 0.15 = 0.36$.<br><strong>(b)</strong> $P(A) - \\frac{11}{29}P(A) = 0.36 \\Rightarrow \\frac{18}{29}P(A) = 0.36 \\Rightarrow P(A) = 0.58$.`
    },
    {
      id: "613-T2-05",
      skillId: "6.1.3",
      source: "RI Prelim 2021 P2 Q5",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `For events $A$ and $B$, it is given that $P(A) = 0.3$, $P(B \\mid A) = 0.4$, and $P(A' \\cap B') = 0.15$.<br>Find:<br>(a) $P(B)$; <br>(b) $P(A \\mid B')$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(B) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Find P(A ∩ B) and P(A ∪ B) first, then solve for P(B).",
          symbols: [],
          accepted: ["0.67", "67/100"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(A \\mid B') =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Compute P(A ∩ B') / P(B') using a Venn diagram or law of total probability.",
          symbols: [],
          accepted: ["6/11"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A \\cap B) = 0.3 \\times 0.4 = 0.12$, and $P(A \\cup B) = 1 - 0.15 = 0.85$. Thus $P(B) = 0.85 - 0.3 + 0.12 = 0.67$.<br><strong>(b)</strong> $P(A \\mid B') = \\frac{0.3 - 0.12}{1 - 0.67} = \\frac{0.18}{0.33} = \\frac{6}{11}$.`
    },
    {
      id: "613-T2-06",
      skillId: "6.1.3",
      source: "DHS Prelim 2024 P2 Q6",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `For events $A$ and $B$, it is given that $P(A) = \\frac{2}{5}$, $P(A \\mid B') = \\frac{3}{5}$, and $P(B \\mid A') = \\frac{5}{6}$.<br>Find the exact values of:<br>(a) $P(A' \\cap B)$; <br>(b) $P(A \\cap B)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(A' \\cap B) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Use P(B | A') = P(A' ∩ B) / P(A').",
          symbols: [],
          accepted: ["0.5", "1/2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(A \\cap B) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Find P(A' ∩ B') = 1 - P(A) - P(A' ∩ B), then use P(A | B') = P(A ∩ B') / P(B').",
          symbols: [],
          accepted: ["0.25", "1/4"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A' \\cap B) = P(B \\mid A')P(A') = \\frac{5}{6} \\times \\frac{3}{5} = 0.5$.<br><strong>(b)</strong> $P(A' \\cap B') = 1 - 0.4 - 0.5 = 0.1$. Since $P(A \\mid B') = 0.6$, $P(A' \\mid B') = 0.4 = \\frac{0.1}{P(B')} \\Rightarrow P(B') = 0.25$, so $P(B) = 0.75$ and $P(A \\cap B) = 0.75 - 0.5 = 0.25$.`
    },
    {
      id: "613-T2-07",
      skillId: "6.1.3",
      source: "VJC Prelim 2024 P2 Q7(b)(c)(d)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `For events $A$ and $C$, it is given that $P(A) = 0.7$, $P(C \\mid A') = 0.6$, and $P(A \\mid C') = 0.76$.<br>Find the exact values of:<br>(a) $P(C' \\cap A')$; <br>(b) $P(C)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(C' \\cap A') =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Find P(C ∩ A') first, then subtract from P(A').",
          symbols: [],
          accepted: ["0.12", "3/25"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(C) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Use P(A' | C') = 1 - P(A | C') = P(C' ∩ A') / P(C') to find P(C').",
          symbols: [],
          accepted: ["0.5", "1/2"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(C \\cap A') = 0.6 \\times 0.3 = 0.18$, so $P(C' \\cap A') = 0.3 - 0.18 = 0.12$.<br><strong>(b)</strong> $P(A' \\mid C') = 1 - 0.76 = 0.24 = \\frac{0.12}{P(C')} \\Rightarrow P(C') = 0.5 \\Rightarrow P(C) = 0.5$.`
    },
    {
      id: "613-T3-01",
      skillId: "6.1.3",
      source: "DHS Prelim 2025 P2 Q6(a)(i)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Events $A, B,$ and $C$ satisfy $P(A) = 0.8$, $P(B) = 0.2$, and $P(C) = 0.6$. It is also known that $P(A \\cap B) = P(B)$ (so $B \\subseteq A$) and $P(B \\cap C) = 0.1$.<br>Find the <strong>minimum</strong> and <strong>maximum</strong> possible values of $P(A \\cap B' \\cap C)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Minimum value of $P(A \\cap B' \\cap C) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Since B is a subset of A, decompose P(A ∩ C) into two disjoint regions and bound P(A ∩ C) using P(A ∪ C) ≤ 1.",
          symbols: [],
          accepted: ["0.3", "3/10"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Maximum value of $P(A \\cap B' \\cap C) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Find the upper bound of P(A ∩ C) given P(A) and P(C).",
          symbols: [],
          accepted: ["0.5", "1/2"],
          traps: []
        }
      ],
      solutionHtml: `Since $B \\subseteq A$, $P(A \\cap C) = P(A \\cap B' \\cap C) + P(B \\cap C) = y + 0.1$.<br>Because $P(A) + P(C) - 1 \\le P(A \\cap C) \\le \\min(P(A), P(C))$, we get $0.4 \\le y + 0.1 \\le 0.6 \\Rightarrow 0.3 \\le y \\le 0.5$.`
    },
    {
      id: "613-T3-02",
      skillId: "6.1.3",
      source: "TMJC Prelim 2025 P2 Q6(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `For events $A, B,$ and $C$, $P(A) = 0.3$, $P(B) = 0.4$, $P(C) = 0.42$, and $P(A \\cap B \\cap C) = 0.02$. Events $A$ and $B$ are independent, and events $A$ and $C$ are independent.<br>Find the <strong>least</strong> and <strong>greatest</strong> possible values of $P(A' \\cap B' \\cap C)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Least value of $P(A' \\cap B' \\cap C) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Fill a 3-set Venn diagram in terms of x = P(A' ∩ B ∩ C) and ensure every region's probability is non-negative.",
          symbols: [],
          accepted: ["0.014", "7/500"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Greatest value of $P(A' \\cap B' \\cap C) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Maximize P(A' ∩ B' ∩ C) by setting the overlapping region x = P(A' ∩ B ∩ C) to its lower bound.",
          symbols: [],
          accepted: ["0.294", "147/500"],
          traps: []
        }
      ],
      solutionHtml: `$P(A \\cap B) = 0.12 \\Rightarrow P(A' \\cap B) = 0.28$, and $P(A \\cap C) = 0.126 \\Rightarrow P(A' \\cap C) = 0.294$.<br>Let $x = P(A' \\cap B ∩ C)$. Since $0 \\le x \\le 0.28$, $P(A' \\cap B' \\cap C) = 0.294 - x$ ranges from $0.014$ to $0.294$.`
    },
    {
      id: "613-T3-03",
      skillId: "6.1.3",
      source: "CJC Prelim 2025 P2 Q6(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Among $100$ students, $25$ are student leaders ($A$), $30$ are in a sports CCA ($B$), and $40$ study in a science faculty ($C$). There are $15$ students in both $A$ and $B$, $x$ students in all three ($A \\cap B \\cap C$), and $y$ students in $A' \\cap B \\cap C$. Both pairs $(A, C)$ and $(B, C)$ are independent.<br>Find the <strong>least</strong> and <strong>greatest</strong> possible values of $y$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Least possible value of $y =$",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Express x + y using independence of B and C, and bound x using the size of A ∩ C.",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Greatest possible value of $y =$",
          type: "text",
          placeholder: "Enter an integer",
          hint: "Set x to its minimum non-negative integer value.",
          symbols: [],
          accepted: ["12"],
          traps: []
        }
      ],
      solutionHtml: `Independence gives $n(B \\cap C) = x + y = 12 \\Rightarrow y = 12 - x$, and $n(A \\cap C) = 10$. Since $0 \\le x \\le 10$, we obtain $2 \\le y \\le 12$.`
    },
    {
      id: "613-T3-04",
      skillId: "6.1.3",
      source: "EJC Prelim 2023 P2 Q6(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `For events $A, B,$ and $C$, it is given that $P(A) = P(A \\cap B) = \\frac{1}{5}$, $P(B) = 2P(A)$, and $P(B \\cap C) = \\frac{3}{10}$.<br>Find the <strong>least</strong> and <strong>greatest</strong> possible values of $P(A \\cap C)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Least possible value of $P(A \\cap C) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Note that A is a subset of B; split P(B ∩ C) into P(A ∩ C) and P(A' ∩ B ∩ C), then bound the latter by P(A' ∩ B).",
          symbols: [],
          accepted: ["0.1", "1/10"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Greatest possible value of $P(A \\cap C) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "P(A ∩ C) cannot exceed P(A).",
          symbols: [],
          accepted: ["0.2", "1/5"],
          traps: []
        }
      ],
      solutionHtml: `Since $A \\subseteq B$, $P(A' \\cap B) = 0.4 - 0.2 = 0.2$. Also $P(B \\cap C) = P(A \\cap C) + P(A' \\cap B \\cap C) = 0.3$. Since $0 \\le P(A' \\cap B \\cap C) \\le 0.2$, $0.1 \\le P(A \\cap C) \\le 0.2$.`
    },
    {
      id: "613-T3-05",
      skillId: "6.1.3",
      source: "ACJC Prelim 2021 P2 Q6(a)(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Events $A$ and $B$ are independent with $P(A \\cap B) = 0.03$ and $P(A \\cup B) = 0.37$. Given that $P(A) > P(B)$, find the exact values of $P(A)$ and $P(B)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(A) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Find the sum P(A) + P(B) and product P(A)P(B), then form a quadratic equation.",
          symbols: [],
          accepted: ["0.3", "3/10"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(B) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Assign the smaller root of the quadratic to P(B).",
          symbols: [],
          accepted: ["0.1", "1/10"],
          traps: []
        }
      ],
      solutionHtml: `$P(A) + P(B) = 0.37 + 0.03 = 0.4$ and $P(A)P(B) = 0.03$. Solving $t^2 - 0.4t + 0.03 = 0$ with $P(A) > P(B)$ gives $P(A) = 0.3$ and $P(B) = 0.1$.`
    },
    {
      id: "613-T3-06",
      skillId: "6.1.3",
      source: "CJC Prelim 2024 P2 Q10(b)(iii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Events $A, B,$ and $C$ satisfy $P(A) = 0.32$, $P(B) = 0.61$, $P(C) = 0.35$, $P(A \\cap C) = 0.11$, $P(B \\cap C) = 0.13$, and $P(A \\cap B \\cap C) = 0.07$.<br>Find the <strong>least</strong> and <strong>greatest</strong> possible values of $P(A \\cap B \\cap C')$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Least possible value of $P(A \\cap B \\cap C') =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Let y = P(A ∩ B ∩ C'). Express every region of the 3-set Venn diagram in terms of y and require all regions to be ≥ 0 (including the outer region).",
          symbols: [],
          accepted: ["0.04", "1/25"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Greatest possible value of $P(A \\cap B \\cap C') =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "The region P(A ∩ B' ∩ C') = P(A) - P(A ∩ C) - y must be at least 0.",
          symbols: [],
          accepted: ["0.21", "21/100"],
          traps: []
        }
      ],
      solutionHtml: `Let $y = P(A \\cap B \\cap C')$. Then $P(A \\cap B' \\cap C') = 0.32 - 0.11 - y = 0.21 - y \\ge 0 \\Rightarrow y \\le 0.21$.<br>Also $P(A \\cup B \\cup C) = P(A) + P(B) + P(C) - (y + 0.07) - 0.11 - 0.13 + 0.07 = 1.04 - y \\le 1 \\Rightarrow y \\ge 0.04$.`
    },

    // =========================================================================
    // SKILL 6.1.4: CONDITIONAL PROBABILITY & TREE DIAGRAMS (19 Qns)
    // =========================================================================
    {
      id: "614-T1-01",
      skillId: "6.1.4",
      source: "EJC Prelim 2025 P2 Q6(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `In a college, $60\\%$ of students travel by MRT, $30\\%$ travel by bus, and $10\\%$ walk. The probabilities of being late are $0.05$ if travelling by MRT, $0.10$ if by bus, and $0.05$ if walking.<br>Given that a randomly chosen student is <strong>late</strong>, find the exact probability that the student travelled by <strong>bus</strong>.`,
      parts: [
        {
          id: "p1",
          label: "$P(\\text{Bus} \\mid \\text{Late}) =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Use Bayes' theorem: divide the joint probability of taking the bus and being late by the total probability of being late.",
          symbols: [],
          accepted: ["6/13", "0.462"],
          traps: [
            {
              match: ["0.03", "3/100"],
              msg: "Joint vs Conditional Trap: $0.03$ is $P(\\text{Bus} \\cap \\text{Late})$. Remember to divide by $P(\\text{Late})$."
            }
          ]
        }
      ],
      solutionHtml: `$P(\\text{Late}) = 0.60(0.05) + 0.30(0.10) + 0.10(0.05) = 0.065$.<br>$P(\\text{Bus} \\mid \\text{Late}) = \\frac{0.030}{0.065} = \\frac{6}{13}$.`
    },
    {
      id: "614-T1-02",
      skillId: "6.1.4",
      source: "VJC Prelim 2023 P2 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `In a certain country, $30\\%$ of people support Party A, $50\\%$ support Party B, and $20\\%$ support Party C. In a recent election, $55\\%$ of Party A supporters voted, as did $86\\%$ of Party B supporters and $42\\%$ of Party C supporters.<br>One person is selected at random. Find:<br>(a) the exact probability that the person voted;<br>(b) the probability that the person supports Party B, given that the person voted (to 3 s.f.).`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(\\text{Voted}) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Sum the probabilities of voting across all three mutually exclusive party branches.",
          symbols: [],
          accepted: ["0.679", "679/1000"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(\\text{Party B} \\mid \\text{Voted}) =$",
          type: "text",
          placeholder: "Enter value (3 s.f. or fraction)",
          hint: "Divide the Party B voter branch by your total voting probability from (a).",
          symbols: [],
          accepted: ["0.633", "430/679"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(\\text{Voted}) = 0.30(0.55) + 0.50(0.86) + 0.20(0.42) = 0.679$.<br><strong>(b)</strong> $P(\\text{Party B} \\mid \\text{Voted}) = \\frac{0.430}{0.679} = \\frac{430}{679} \\approx 0.633$.`
    },
    {
      id: "614-T1-03",
      skillId: "6.1.4",
      source: "NYJC Prelim 2025 P2 Q6(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Two fair six-sided dice are thrown. Events $B$ and $C$ are defined as follows:<br>$B$: at least one of the two scores is greater than $4$;<br>$C$: the two scores are equal.<br>Find the exact value of $P(C \\mid B)$.`,
      parts: [
        {
          id: "p1",
          label: "$P(C \\mid B) =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Count the sample space outcomes in B using complementary counting on the 36 die pairs, then count how many of those are doubles.",
          symbols: [],
          accepted: ["1/10", "0.1"],
          traps: []
        }
      ],
      solutionHtml: `$n(B) = 36 - 4^2 = 20$ outcomes, and $C \\cap B = \\{(5,5), (6,6)\\}$ has $2$ outcomes. Thus $P(C \\mid B) = \\frac{2}{20} = \\frac{1}{10}$.`
    },
    {
      id: "614-T1-04",
      skillId: "6.1.4",
      source: "EJC Prelim 2024 P2 Q5(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A drone company buys $25\\%$ of its motors from AE Rotors (fault rate $\\frac{1}{20}$) and $75\\%$ from Brushless Inc (fault rate $q$). Given that a randomly picked faulty motor has a probability of $\\frac{3}{8}$ of being supplied by Brushless Inc, find the exact value of $q$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $q =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Set up the Bayes conditional probability expression P(Brushless | Faulty) = 3/8 and solve for q.",
          symbols: [],
          accepted: ["0.01", "1/100"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{0.75q}{0.25(0.05) + 0.75q} = \\frac{3}{8} \\Rightarrow 6q = 0.0375 + 2.25q \\Rightarrow 3.75q = 0.0375 \\Rightarrow q = 0.01$.`
    },
    {
      id: "614-T1-05",
      skillId: "6.1.4",
      source: "ASRJC Prelim 2021 P2 Q6(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A diagnostic test has a probability of $0.9$ of giving a positive result when administered to an infected person, and a probability of $0.9$ of giving a negative result when administered to an uninfected person.<br>If $20\\%$ of randomly tested residents return a positive result, find the exact proportion of residents infected with the disease (as a decimal or fraction).`,
      parts: [
        {
          id: "p1",
          label: "Proportion infected =",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Let p be the infected proportion; express the total probability of testing positive in terms of p and equate to 0.20.",
          symbols: [],
          accepted: ["0.125", "1/8"],
          traps: []
        }
      ],
      solutionHtml: `$0.9p + 0.1(1 - p) = 0.20 \\Rightarrow 0.8p + 0.1 = 0.20 \\Rightarrow 0.8p = 0.1 \\Rightarrow p = 0.125$.`
    },
    {
      id: "614-T1-06",
      skillId: "6.1.4",
      source: "DHS Prelim 2023 P2 Q7(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `In a supermarket lucky draw, a player spins a $9$-section wheel ($1$ section of $\\$100$, $3$ of $\\$4$, and $5$ of $\\$1$) and throws a fair $6$-sided die ($2$ faces of $0.02$, $3$ faces of $0.5$, and $1$ face of $2$). The prize is the product of the two outcomes.<br>Find the exact probability that a participant:<br>(a) wins $\\$2$;<br>(b) landed on $\\$100$, given that they won $\\$2$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(\\text{Win } \\$2) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Identify all (wheel, die) pairs whose product equals 2, then sum their probabilities.",
          symbols: [],
          accepted: ["8/27"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(\\$100 \\mid \\text{Win } \\$2) =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Divide the ($100, 0.02) branch probability by your total probability from (a).",
          symbols: [],
          accepted: ["1/8", "0.125"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(\\$2) = \\frac{1}{9}\\cdot\\frac{2}{6} + \\frac{3}{9}\\cdot\\frac{3}{6} + \\frac{5}{9}\\cdot\\frac{1}{6} = \\frac{2 + 9 + 5}{54} = \\frac{16}{54} = \\frac{8}{27}$.<br><strong>(b)</strong> $P(\\$100 \\mid \\$2) = \\frac{2/54}{16/54} = \\frac{1}{8}$.`
    },
    {
      id: "614-T2-01",
      skillId: "6.1.4",
      source: "ACJC Prelim 2022 P2 Q7(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Archer and Betty play a best-of-$3$-games match (first to win $2$ games wins). Archer wins Game $1$ with probability $0.25$, and wins any subsequent game independently with probability $0.5$.<br>Given that <strong>Betty won the competition</strong>, find the exact probability that <strong>Betty won the second game</strong>.`,
      parts: [
        {
          id: "p1",
          label: "$P(\\text{Betty wins Game 2} \\mid \\text{Betty wins match}) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "List all three game sequences where Betty wins the match, and identify which of those include a Betty win in Game 2.",
          symbols: [],
          accepted: ["0.7", "7/10"],
          traps: []
        }
      ],
      solutionHtml: `$P(\\text{Betty wins match}) = P(BB) + P(BAB) + P(ABB) = 0.75(0.5) + 0.75(0.5)^2 + 0.25(0.5)^2 = 0.625$.<br>Betty wins Game 2 in $BB$ and $ABB$: $P(BB) + P(ABB) = 0.4375$. Ratio $= \\frac{0.4375}{0.625} = 0.7$.`
    },
    {
      id: "614-T2-02",
      skillId: "6.1.4",
      source: "ASRJC Prelim 2022 P2 Q6(i)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `During penalty kick practice, Owen scores on his first kick with probability $\\frac{2}{5}$. For each subsequent kick, the probability of scoring is $\\frac{4}{5}$ if he scored on the preceding kick, and $\\frac{1}{6}$ if he missed the preceding kick.<br>Owen takes $3$ consecutive kicks. Given that he scored <strong>exactly twice</strong> out of the $3$ kicks, find the probability that he <strong>scored on the third kick</strong> (to 3 s.f. or exact fraction).`,
      parts: [
        {
          id: "p1",
          label: "Conditional probability =",
          type: "text",
          placeholder: "Enter value (3 s.f. or fraction)",
          hint: "Trace the three tree paths that yield exactly 2 goals, and take the ratio of the two paths ending with a goal.",
          symbols: [],
          accepted: ["0.593", "16/27"],
          traps: []
        }
      ],
      solutionHtml: `• $P(S, S, M) = \\frac{2}{5} \\times \\frac{4}{5} \\times \\frac{1}{5} = \\frac{8}{125}$.<br>• $P(S, M, S) = \\frac{2}{5} \\times \\frac{1}{5} \\times \\frac{1}{6} = \\frac{1}{75}$.<br>• $P(M, S, S) = \\frac{3}{5} \\times \\frac{1}{6} \\times \\frac{4}{5} = \\frac{2}{25}$.<br>Required probability $= \\frac{\\frac{1}{75} + \\frac{2}{25}}{\\frac{8}{125} + \\frac{1}{75} + \\frac{2}{25}} = \\frac{16}{27} \\approx 0.593$.`
    },
    {
      id: "614-T2-03",
      skillId: "6.1.4",
      source: "SAJC Prelim 2024 P2 Q5(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Dart player Mike hits his target on his first throw with probability $0.7$. For each subsequent throw, he hits with probability $0.77$ if he hit on the preceding throw, and misses with probability $0.33$ if he missed on the preceding throw.<br>Mike throws the dart $3$ times. Given that he <strong>did not hit his target on the second throw</strong>, find the probability that he <strong>hit the target twice</strong> (to 3 s.f.).`,
      parts: [
        {
          id: "p1",
          label: "Conditional probability =",
          type: "text",
          placeholder: "Enter value (3 s.f. or fraction)",
          hint: "Given a miss on Throw 2, the only way to achieve 2 hits overall is Hit-Miss-Hit.",
          symbols: [],
          accepted: ["0.415", "10787/26000"],
          traps: []
        }
      ],
      solutionHtml: `$P(\\text{Miss 2nd}) = 0.7(0.23) + 0.3(0.33) = 0.260$.<br>$P(H, M, H) = 0.7(0.23)(0.67) = 0.10787$.<br>Conditional probability $= \\frac{0.10787}{0.260} \\approx 0.415$.`
    },
    {
      id: "614-T2-04",
      skillId: "6.1.4",
      source: "HCI Prelim 2025 P2 Q6(a)(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In a basketball free-throw game of at most $3$ throws, the team wins the moment a shot is made. Ben is selected to play with probability $0.7$ (shot success $0.1$) and John with probability $0.3$ (shot success $0.07$), with independent shots.<br>Given that the team <strong>did not win the game</strong>, find the probability that <strong>John was selected to shoot</strong> (to 3 s.f.).`,
      parts: [
        {
          id: "p1",
          label: "$P(\\text{John} \\mid \\text{Lose}) =$",
          type: "text",
          placeholder: "Enter value (3 s.f.)",
          hint: "The team loses only if all 3 consecutive shots are missed.",
          symbols: [],
          accepted: ["0.321"],
          traps: []
        }
      ],
      solutionHtml: `$P(\\text{John} \\cap \\text{Lose}) = 0.3(0.93)^3 \\approx 0.241307$, and $P(\\text{Ben} \\cap \\text{Lose}) = 0.7(0.90)^3 = 0.5103$.<br>$P(\\text{John} \\mid \\text{Lose}) = \\frac{0.241307}{0.241307 + 0.5103} \\approx 0.321$.`
    },
    {
      id: "614-T2-05",
      skillId: "6.1.4",
      source: "YIJC Prelim 2024 P2 Q6(b)(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Carl plays a game with probability $0.3$ of winning Round $1$. In subsequent rounds, his win probability is $0.4$ if he won the previous round and $0.2$ otherwise.<br>(a) If Carl plays $3$ rounds, find the exact probability that he wins <strong>exactly once</strong>, given that he wins <strong>at least once</strong>.<br>(b) If Carl instead plays until he loses $1$ round, find the exact probability that he plays an <strong>even number of rounds</strong>.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(\\text{1 win} \\mid \\ge 1\\text{ win}) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use complementary probability for P(at least 1 win) = 1 - P(all 3 losses), and sum the three 1-win branches.",
          symbols: [],
          accepted: ["85/138"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(\\text{even number of rounds}) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Sum the infinite geometric series of sequences ending in a loss at round 2, 4, 6, ...",
          symbols: [],
          accepted: ["3/14"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(LLL) = 0.7(0.8)^2 = 0.448 \\Rightarrow P(\\ge 1\\text{ win}) = 0.552$.<br>$P(1\\text{ win}) = P(WLL) + P(LWL) + P(LLW) = 0.3(0.6)(0.8) + 0.7(0.2)(0.8) + 0.7(0.8)(0.2) = 0.340$. Ratio $= \\frac{0.340}{0.552} = \\frac{85}{138}$.<br><strong>(b)</strong> $P(\\text{even}) = \\sum_{k=1}^{\\infty} 0.3(0.4)^{2k-1}(0.6) = \\frac{0.072}{1 - 0.16} = \\frac{3}{14}$.`
    },
    {
      id: "614-T2-06",
      skillId: "6.1.4",
      source: "DHS Prelim 2022 P2 Q7(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Commodity $X$ is traded Monday to Thursday. If its price rises on a day, the probability it rises the next trading day is $0.6$; if it falls, the probability it rises the next trading day is $0.15$.<br>Given that the price <strong>rises on Monday</strong>, let $A$ be the event it falls on Tuesday and $B$ be the event it rises on Thursday.<br>Find the exact values of:<br>(a) $P(A \\cap B)$; <br>(b) $P(B \\mid A)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(A \\cap B) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Trace Tuesday = Fall, then branch across Wednesday (Rise or Fall) to Thursday = Rise.",
          symbols: [],
          accepted: ["0.087", "87/1000"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(B \\mid A) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Divide P(A ∩ B) by P(A), where P(A) is the probability of falling on Tuesday given Monday rose.",
          symbols: [],
          accepted: ["0.2175", "87/400"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A \\cap B) = 0.4 \\times (0.15 \\times 0.6 + 0.85 \\times 0.15) = 0.4 \\times 0.2175 = 0.087$.<br><strong>(b)</strong> $P(B \\mid A) = \\frac{0.087}{0.4} = 0.2175$.`
    },
    {
      id: "614-T2-07",
      skillId: "6.1.4",
      source: "HCI Prelim 2021 P2 Q8(i)(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A breach detection system (BDS) identifies malicious network activity with probability $0.90$, and falsely flags non-malicious activity as malicious with probability $0.01$. Out of $10\\,000$ activities, the BDS flags $109$ as malicious.<br>(a) Find the exact probability that an activity is malicious.<br>(b) Given that the BDS sends out an alert, find the probability that the activity is <strong>not malicious</strong> (to 4 s.f.).`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(\\text{Malicious}) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Equate the total probability of an alert, 0.90p + 0.01(1 - p), to 109 / 10000.",
          symbols: [],
          accepted: ["0.00101"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(\\text{Not Malicious} \\mid \\text{Alert}) =$",
          type: "text",
          placeholder: "Enter value (4 s.f.)",
          hint: "Divide the false-positive branch probability by 0.0109.",
          symbols: [],
          accepted: ["0.9165"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $0.90p + 0.01(1 - p) = 0.0109 \\Rightarrow 0.89p = 0.0009 \\Rightarrow p = \\frac{9}{8900} \\approx 0.00101$.<br><strong>(b)</strong> $P(\\text{Not Malicious} \\mid \\text{Alert}) = \\frac{0.01 \\times (1 - 9/8900)}{0.0109} = \\frac{8891}{9701} \\approx 0.9165$.`
    },
    {
      id: "614-T3-01",
      skillId: "6.1.4",
      source: "EJC Prelim 2025 P2 Q6(b)(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `An online game has $3$ stages. Players proceed to Stage $3$ only if they win at least one of Stages $1$ or $2$. Ming wins Stage $1$ with probability $p$; each win halves his win probability for the next stage, while a loss keeps it unchanged.<br>Given $p = 0.9$ and that Ming <strong>proceeds to Stage $3$</strong>, find the probability that he <strong>wins exactly $2$ stages</strong> out of the $3$ (to 3 s.f. or exact fraction).`,
      parts: [
        {
          id: "p1",
          label: "Conditional probability =",
          type: "text",
          placeholder: "Enter value (3 s.f. or fraction)",
          hint: "Every 2-win path automatically advances to Stage 3, so divide P(2 wins) by 1 - P(lose Stage 1 and lose Stage 2).",
          symbols: [],
          accepted: ["0.583", "7/12"],
          traps: []
        }
      ],
      solutionHtml: `$P(\\text{Stage 3}) = 1 - (0.1)(0.1) = 0.99$.<br>$P(\\text{2 wins}) = P(WWL) + P(WLW) + P(LWW) = 0.9(0.45)(0.775) + 0.9(0.55)(0.45) + 0.1(0.9)(0.45) = 0.577125$.<br>Ratio $= \\frac{0.577125}{0.99} = \\frac{7}{12} \\approx 0.583$.`
    },
    {
      id: "614-T3-02",
      skillId: "6.1.4",
      source: "SAJC Prelim 2022 P2 Q8(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Box $A$ contains $3$ green and $4$ white balls; Box $B$ contains $6$ green and $5$ white balls. A fair die is thrown: if the score is less than $3$, a ball is drawn from Box $A$ and transferred to Box $B$, and then a second ball is drawn from Box $B$. Otherwise, a ball is drawn from Box $B$, transferred to Box $A$, and then a second ball is drawn from Box $A$.<br>Given that the <strong>second ball drawn is white</strong>, find the exact probability that the <strong>first ball came from Box $A$</strong>.`,
      parts: [
        {
          id: "p1",
          label: "$P(\\text{Box } A \\mid \\text{2nd White}) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Remember that transferring a ball updates both the numerator and denominator (to 12 or 8) for the second draw.",
          symbols: [],
          accepted: ["143/486"],
          traps: []
        }
      ],
      solutionHtml: `$P(A \\cap W_2) = \\frac{1}{3}\\left(\\frac{3}{7}\\cdot\\frac{5}{12} + \\frac{4}{7}\\cdot\\frac{6}{12}\\right) = \\frac{13}{84}$, and $P(B \\cap W_2) = \\frac{2}{3}\\left(\\frac{6}{11}\\cdot\\frac{4}{8} + \\frac{5}{11}\\cdot\\frac{5}{8}\\right) = \\frac{49}{132}$.<br>Ratio $= \\frac{13/84}{13/84 + 49/132} = \\frac{143}{486}$.`
    },
    {
      id: "614-T3-03",
      skillId: "6.1.4",
      source: "RVHS Prelim 2025 P2 Q8(b)(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A bag contains $1$ white, $2$ blue, $3$ green, and $4$ red balls ($10$ balls total). Players get $3$ draws: if a red ball is drawn, it is discarded; any other colour is replaced.<br>Given that a <strong>red ball was drawn on the second attempt</strong>, find the exact probability that <strong>exactly one white ball was drawn</strong> across the $3$ attempts.`,
      parts: [
        {
          id: "p1",
          label: "$P(1\\text{ White} \\mid R_2) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Track the bag size carefully: drawing red reduces the bag count by 1 for subsequent draws, while drawing white leaves it unchanged.",
          symbols: [],
          accepted: ["67/336"],
          traps: []
        }
      ],
      solutionHtml: `$P(R_2) = \\frac{4}{10}\\cdot\\frac{3}{9} + \\frac{6}{10}\\cdot\\frac{4}{10} = \\frac{28}{75}$.<br>$P(W_1 R_2 W'_3) + P(W'_1 R_2 W_3) = \\frac{1}{10}\\cdot\\frac{4}{10}\\cdot\\frac{8}{9} + \\left(\\frac{4}{10}\\cdot\\frac{3}{9}\\cdot\\frac{1}{8} + \\frac{5}{10}\\cdot\\frac{4}{10}\\cdot\\frac{1}{9}\\right) = \\frac{67}{900}$.<br>Ratio $= \\frac{67/900}{28/75} = \\frac{67}{336}$.`
    },
    {
      id: "614-T3-04",
      skillId: "6.1.4",
      source: "NJC Prelim 2023 P2 Q6(b)(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A ticket vendor sells $\\$1$ tickets and initially has $\\$0$ change. In the queue, $m$ people pay with a $\\$1$ note and $2$ people pay with a $\\$2$ note ($m \\ge 2$). The vendor stops selling as soon as he cannot give $\\$1$ change.<br>Given that the vendor is <strong>unable to sell tickets to all three of the first three people</strong> in the queue, find the exact probability (in terms of $m$) that he stops at the <strong>third person</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Conditional probability =",
          type: "text",
          placeholder: "Enter simplified expression in m",
          hint: "Identify the exact payment prefixes among the first 3 customers that cause the vendor to run out of change at Person 1 vs Person 3.",
          symbols: [],
          accepted: ["1/(m+2)", "1/(2+m)"],
          traps: []
        }
      ],
      solutionHtml: `Vendor fails within the first $3$ people iff the queue starts with $\\$2$ (prob $\\frac{2}{m+2}$) or $(\\$1, \\$2, \\$2)$ (prob $\\frac{m}{m+2}\\cdot\\frac{2}{m+1}\\cdot\\frac{1}{m} = \\frac{2}{(m+2)(m+1)}$).<br>The ratio $\\frac{2/[(m+2)(m+1)]}{2/(m+2) + 2/[(m+2)(m+1)]} = \\frac{1}{m+2}$.`
    },
    {
      id: "614-T3-05",
      skillId: "6.1.4",
      source: "TJC Prelim 2023 P2 Q5(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Pairs $B$ and $C$ take turns playing a game until one pair wins, with Pair $C$ starting first. On any turn, the probability of losing is $\\frac{29}{54}$ (so winning is $\\frac{25}{54}$), independent of previous turns.<br>Find the exact probability that <strong>Pair $B$ is the winner</strong>.`,
      parts: [
        {
          id: "p1",
          label: "$P(\\text{Pair } B \\text{ wins}) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Pair B wins on turn 2, 4, 6, ...; express this as an infinite geometric series.",
          symbols: [],
          accepted: ["29/83"],
          traps: []
        }
      ],
      solutionHtml: `$P(B\\text{ wins}) = \\frac{\\frac{29}{54}\\cdot\\frac{25}{54}}{1 - \\left(\\frac{29}{54}\\right)^2} = \\frac{29 \\times 25}{54^2 - 29^2} = \\frac{29 \\times 25}{83 \\times 25} = \\frac{29}{83}$.`
    },
    {
      id: "614-T3-06",
      skillId: "6.1.4",
      source: "HCI Prelim 2023 P2 Q9(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Players $A$ and $B$ play a best-of-$3$-sets racquet match (first to win $2$ sets wins). In the $k$-th set ($k = 1, 2, 3$), Player $A$ wins with probability $\\frac{7 - k}{8}$, independent of previous sets.<br>Given that <strong>Player $A$ wins the match</strong>, find the probability that <strong>Player $A$ won the second set</strong> (to 3 s.f. or exact fraction).`,
      parts: [
        {
          id: "p1",
          label: "$P(A\\text{ wins Set 2} \\mid A\\text{ wins match}) =$",
          type: "text",
          placeholder: "Enter value (3 s.f. or fraction)",
          hint: "Compute the probabilities of the three winning paths for A (WW, WLW, LWW) using the set-dependent probabilities 6/8, 5/8, and 4/8.",
          symbols: [],
          accepted: ["0.795", "35/44"],
          traps: []
        }
      ],
      solutionHtml: `Set win probabilities for $A$ are $p_1 = \\frac{6}{8}, p_2 = \\frac{5}{8}, p_3 = \\frac{4}{8}$.<br>$P(WW) = \\frac{6}{8}\\cdot\\frac{5}{8} = \\frac{30}{64}$, $P(WLW) = \\frac{6}{8}\\cdot\\frac{3}{8}\\cdot\\frac{4}{8} = \\frac{72}{512} = \\frac{9}{64}$, $P(LWW) = \\frac{2}{8}\\cdot\\frac{5}{8}\\cdot\\frac{4}{8} = \\frac{40}{512} = \\frac{5}{64}$.<br>$P(A\\text{ wins Set 2} \\mid A\\text{ wins}) = \\frac{30/64 + 5/64}{44/64} = \\frac{35}{44} \\approx 0.795$.`
    },

    // =========================================================================
    // SKILL 6.1.5: COMBINATORIAL PROBABILITY SYNTHESIS (19 Qns)
    // =========================================================================
    {
      id: "615-T1-01",
      skillId: "6.1.5",
      source: "NJC Prelim 2025 P2 Q6(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A bag contains $4$ red, $3$ blue, and $3$ green balls. Four balls are drawn at random without replacement.<br>Given that <strong>at least $2$ red balls</strong> are drawn, find the exact probability that <strong>all $4$ balls are red</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Exact conditional probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Count the combinations for drawing 2, 3, or 4 red balls to form the restricted sample space denominator.",
          symbols: [],
          accepted: ["1/115"],
          traps: []
        }
      ],
      solutionHtml: `Number of ways with at least $2$ red balls $= {}^4 C_2 \\times {}^6 C_2 + {}^4 C_3 \\times {}^6 C_1 + {}^4 C_4 = 90 + 24 + 1 = 115$.<br>Since all $4$ red can happen in ${}^4 C_4 = 1$ way, the conditional probability is $\\frac{1}{115}$.`
    },
    {
      id: "615-T1-02",
      skillId: "6.1.5",
      source: "HCI Prelim 2025 P2 Q5(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The $11$ letters of the word <strong>INSPIRATION</strong> ($3$ I's, $2$ N's, and $6$ distinct single letters) are each printed on separate cards. Three of the $11$ cards are removed at random.<br>Find the exact probability that the letters on the <strong>$8$ remaining cards are all distinct</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Exact probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Count how many unique letters exist in INSPIRATION; deduce which duplicate cards must be removed to leave one of each.",
          symbols: [],
          accepted: ["2/55"],
          traps: []
        }
      ],
      solutionHtml: `There are $8$ distinct letters in INSPIRATION, so leaving $8$ distinct letters requires removing $2$ of the $3$ I's and $1$ of the $2$ N's: $\\frac{{}^3 C_2 \\times {}^2 C_1}{{}^{11} C_3} = \\frac{3 \\times 2}{165} = \\frac{2}{55}$.`
    },
    {
      id: "615-T1-03",
      skillId: "6.1.5",
      source: "JPJC Prelim 2024 P2 Q6(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The $11$ letters of the word <strong>APPROPRIATE</strong> ($5$ vowels: A, A, O, I, E; $6$ consonants: P, P, P, R, R, T) are placed in a bag and $3$ cards are drawn without replacement.<br>Find the exact probability that <strong>at least two vowels</strong> are drawn.`,
      parts: [
        {
          id: "p1",
          label: "Exact probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Treat all 11 cards as distinct physical items and sum the combinations for 2 vowels and 3 vowels.",
          symbols: [],
          accepted: ["14/33"],
          traps: []
        }
      ],
      solutionHtml: `$P(\\ge 2\\text{ vowels}) = \\frac{{}^5 C_2 \\times {}^6 C_1 + {}^5 C_3}{{}^{11} C_3} = \\frac{60 + 10}{165} = \\frac{70}{165} = \\frac{14}{33}$.`
    },
    {
      id: "615-T1-04",
      skillId: "6.1.5",
      source: "RVHS Prelim 2024 P2 Q6(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A positive factor of $396\\,900 = 2^2 \\times 3^4 \\times 5^2 \\times 7^2$ is chosen at random.<br>Find the exact probability that the chosen factor is <strong>divisible by $3$</strong>, given that it is <strong>even</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Exact conditional probability =",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Determine the condition on the exponent of 2 for evenness, and the exponent of 3 for divisibility by 3.",
          symbols: [],
          accepted: ["4/5", "0.8"],
          traps: []
        }
      ],
      solutionHtml: `An even factor has $a \\in \\{1, 2\\}$ ($2 \\times 5 \\times 3 \\times 3 = 90$ factors). Those also divisible by $3$ have $b \\in \\{1, 2, 3, 4\\}$ ($2 \\times 4 \\times 3 \\times 3 = 72$ factors). Ratio $= \\frac{72}{90} = \\frac{4}{5}$.`
    },
    {
      id: "615-T1-05",
      skillId: "6.1.5",
      source: "MI Prelim 2024 P2 Q6(iii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A group consists of $8$ students and $2$ teachers ($10$ people in total). A team of $4$ people is chosen at random from the group.<br>Find the exact probability that the team contains <strong>at least $1$ teacher</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Exact probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Subtract the probability of choosing 0 teachers from 1.",
          symbols: [],
          accepted: ["2/3"],
          traps: []
        }
      ],
      solutionHtml: `$P(\\ge 1\\text{ teacher}) = 1 - \\frac{{}^8 C_4}{{}^{10} C_4} = 1 - \\frac{70}{210} = \\frac{2}{3}$.`
    },
    {
      id: "615-T1-06",
      skillId: "6.1.5",
      source: "TJC Prelim 2021 P2 Q10(iii)(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A deck of $20$ cards comprises $4$ sets of coloured cards (yellow, red, blue, green), each numbered $1$ to $5$. Three cards are drawn at random without replacement.<br>Find the exact probability that:<br>(a) the three cards have the <strong>same number</strong>;<br>(b) <strong>at least two cards</strong> are of the <strong>same colour</strong>.`,
      parts: [
        {
          id: "p1",
          label: "(a) Same number =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Choose 1 of the 5 numbers, then select 3 of the 4 colour cards bearing that number.",
          symbols: [],
          accepted: ["1/57"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) At least two of the same colour =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use complementary counting: subtract the probability that all 3 cards have different colours.",
          symbols: [],
          accepted: ["32/57"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{{}^5 C_1 \\times {}^4 C_3}{{}^{20} C_3} = \\frac{20}{1140} = \\frac{1}{57}$.<br><strong>(b)</strong> $1 - \\frac{{}^4 C_3 \\times 5^3}{{}^{20} C_3} = 1 - \\frac{500}{1140} = \\frac{32}{57}$.`
    },
    {
      id: "615-T2-01",
      skillId: "6.1.5",
      source: "ACJC Prelim 2025 P2 Q7(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `$12$ people break into $3$ groups of $4$ to play carrom, UNO, and bridge. Given that <strong>Aaron and Sandy are not in the same group</strong>, find the exact probability that a third person, <strong>Billy, is in the same group as Aaron</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Exact conditional probability =",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Use symmetry: fix Aaron and Sandy in two separate groups of 4, then count how many open slots remain in Aaron's group versus all remaining slots.",
          symbols: [],
          accepted: ["0.3", "3/10"],
          traps: []
        }
      ],
      solutionHtml: `By symmetry, once Aaron and Sandy occupy $1$ slot each in two different groups of $4$, there are $3$ remaining slots in Aaron's group out of $10$ remaining slots across all $3$ groups: $\\frac{3}{10} = 0.3$.`
    },
    {
      id: "615-T2-02",
      skillId: "6.1.5",
      source: "NJC Prelim 2023 P2 Q7(b)(d)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `(a) $6$ people ($2$ from each of $3$ families) sit at random at a round table. Find the exact probability that the $2$ members from the Ang family are <strong>not next to each other</strong>.<br>(b) $7$ people ($3$ from Ang, $2$ from Bao, $2$ from Chew) stand at random in a row. Find the exact probability that people from the <strong>same family are seated together</strong>.`,
      parts: [
        {
          id: "p1",
          label: "(a) Ang family not adjacent at round table =",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Subtract the probability that the 2 Ang family members sit together around the circle from 1.",
          symbols: [],
          accepted: ["3/5", "0.6"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Same family together in a row =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Group each family into a single block, permute the 3 blocks, and permute each family internally.",
          symbols: [],
          accepted: ["1/35"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $1 - \\frac{4! \\times 2!}{5!} = 1 - \\frac{2}{5} = \\frac{3}{5}$.<br><strong>(b)</strong> $\\frac{3! \\times 3! \\times 2! \\times 2!}{7!} = \\frac{144}{5040} = \\frac{1}{35}$.`
    },
    {
      id: "615-T2-03",
      skillId: "6.1.5",
      source: "NJC Prelim 2024 P2 Q11(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A sports committee has $6$ leaders from Grace, $4$ from Hope, $5$ from Joy, and $3$ from Piety ($18$ total).<br>(a) A working party of $7$ leaders is chosen at random. Find the exact probability that there is <strong>at least $1$ leader from each class</strong> and <strong>more from Piety than any other class</strong>.<br>(b) A party of $3$ Grace, $2$ Hope, $1$ Joy, $1$ Piety, and $1$ teacher ($8$ people) sit around a table. Find the exact probability that the <strong>teacher sits between $2$ leaders from the same class</strong>.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Since Piety only has 3 leaders total, determine the unique headcount partition across the 4 classes.",
          symbols: [],
          accepted: ["5/221"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Teacher between 2 same-class leaders =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Form a 3-person block (Leader-Teacher-Leader) using either 2 Grace leaders or 2 Hope leaders, then arrange the remaining 5 people around the circle.",
          symbols: [],
          accepted: ["4/21"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Split $(3\\text{P}, 2, 1, 1)$: $\\frac{{}^3 C_3({}^6 C_2 \\cdot {}^4 C_1 \\cdot {}^5 C_1 + {}^6 C_1 \\cdot {}^4 C_2 \\cdot {}^5 C_1 + {}^6 C_1 \\cdot {}^4 C_1 \\cdot {}^5 C_2)}{{}^{18} C_7} = \\frac{720}{31\\,824} = \\frac{5}{221}$.<br><strong>(b)</strong> $\\frac{({}^3 C_2 + {}^2 C_2) \\times 2! \\times 5!}{7!} = \\frac{4 \\times 240}{5040} = \\frac{4}{21}$.`
    },
    {
      id: "615-T2-04",
      skillId: "6.1.5",
      source: "HCI Prelim 2022 P2 Q8(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A committee of $4$ parents, $2$ student leaders, and $4$ teachers, together with the Vice-Principal ($11$ people), are seated at a round table with $11$ chairs.<br>Find the probability that the <strong>parents are seated together AND the teachers are all separated</strong> (to 3 s.f. or exact fraction).`,
      parts: [
        {
          id: "p1",
          label: "Probability =",
          type: "text",
          placeholder: "Enter value (3 s.f. or fraction)",
          hint: "Group the 4 parents into 1 unit, arrange that unit with the student leaders and VP in a circle, then slot the 4 teachers into the gaps.",
          symbols: [],
          accepted: ["0.000952", "1/1050"],
          traps: []
        }
      ],
      solutionHtml: `Arrange the parent block, $2$ student leaders, and VP in a circle in $(4-1)! \\times 4! = 144$ ways, then slot the $4$ teachers into the $4$ gaps in $4! = 24$ ways. Probability $= \\frac{144 \\times 24}{10!} = \\frac{1}{1050} \\approx 0.000952$.`
    },
    {
      id: "615-T2-05",
      skillId: "6.1.5",
      source: "ACJC Prelim 2022 P2 Q6(ii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Cathy has $14$ magnets: $5$ red ($\$3$ each), $4$ blue ($\$1$ each), $3$ orange ($\$2$ each), and $2$ green (free, $\$0$). She randomly chooses $4$ magnets without replacement.<br>Find the exact probability that she chooses <strong>$\\$7$ worth of magnets</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Exact probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "List all combinations of 4 magnet prices summing to $7, then compute combinations for each colour count.",
          symbols: [],
          accepted: ["204/1001"],
          traps: []
        }
      ],
      solutionHtml: `Ways summing to $\\$7$: $({}^5 C_2 \\cdot {}^4 C_1 \\cdot {}^2 C_1) + ({}^5 C_1 \\cdot {}^4 C_2 \\cdot {}^3 C_1) + ({}^5 C_1 \\cdot {}^3 C_2 \\cdot {}^2 C_1) + ({}^4 C_1 \\cdot {}^3 C_3) = 80 + 90 + 30 + 4 = 204$. Probability $= \\frac{204}{{}^{14} C_4} = \\frac{204}{1001}$.`
    },
    {
      id: "615-T2-06",
      skillId: "6.1.5",
      source: "NYJC Prelim 2022 P2 Q6(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A $6$-character password consists of $4$ distinct letters from A–Z followed by $2$ distinct digits from $0$–$9$.<br>Find the exact probability that <strong>exactly one of the four letters is a vowel</strong> (A, E, I, O, U).`,
      parts: [
        {
          id: "p1",
          label: "Exact probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Notice that the 2 digits cancel out in the ratio; count combinations of 1 vowel and 3 consonants divided by all 4-letter combinations.",
          symbols: [],
          accepted: ["133/299"],
          traps: []
        }
      ],
      solutionHtml: `Probability $= \\frac{{}^5 C_1 \\times {}^{21} C_3}{{}^{26} C_4} = \\frac{5 \\times 1330}{14\\,950} = \\frac{133}{299}$.`
    },
    {
      id: "615-T2-07",
      skillId: "6.1.5",
      source: "SAJC Prelim 2021 P2 Q7(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A class committee consists of $6$ boys and $3$ girls seated at random around a round table with $9$ identical chairs.<br>Find the exact probability that there are <strong>exactly two boys seated between any two girls</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Exact probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Around a circle of 9 seats, the 3 girls must sit evenly spaced at every 3rd seat, and the 6 boys fill the remaining 6 seats.",
          symbols: [],
          accepted: ["1/28"],
          traps: []
        }
      ],
      solutionHtml: `Seat the $3$ girls in $(3 - 1)! = 2!$ ways around the circle, and permute the $6$ boys into the $3$ pairs of seats between them in $6!$ ways. Probability $= \\frac{2! \\times 6!}{8!} = \\frac{2}{56} = \\frac{1}{28}$.`
    },
    {
      id: "615-T3-01",
      skillId: "6.1.5",
      source: "EJC Prelim 2024 P2 Q8(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A box contains $20$ balls: $1$ black, $3$ red ($\$100$), $6$ green ($\$200$), and $10$ yellow ($\$400$). A contestant draws $4$ balls without replacement. If no black ball is drawn, they win the sum of the $4$ balls; if the black ball is drawn, they win <strong>half the sum</strong> of the other $3$ balls.<br>Given that a contestant wins <strong>$\\$600$</strong>, find the exact probability that he drew the <strong>black ball</strong>.`,
      parts: [
        {
          id: "p1",
          label: "$P(\\text{Black} \\mid \\$600) =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Find all 4-ball subsets without black summing to $600, and all 3-ball subsets (paired with the black ball) summing to $1200.",
          symbols: [],
          accepted: ["8/11"],
          traps: []
        }
      ],
      solutionHtml: `• No black, sum $= \\$600$: $(2\\text{G}, 2\\text{R})$ in ${}^6 C_2 \\cdot {}^3 C_2 = 45$ ways.<br>• Black drawn, other $3$ sum to $\\$1200$: $(1\\text{B}, 3\\text{Y})$ in ${}^1 C_1 \\cdot {}^{10} C_3 = 120$ ways.<br>Conditional probability $= \\frac{120}{45 + 120} = \\frac{120}{165} = \\frac{8}{11}$.`
    },
    {
      id: "615-T3-02",
      skillId: "6.1.5",
      source: "DHS Prelim 2022 P2 Q6(b)(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A $5$-letter codeword is randomly formed from the $11$ letters of <strong>TYRANNOSAUR</strong> ($2$ R's, $2$ N's, $2$ A's, and $5$ distinct single letters: T, Y, O, S, U), where each physical tile is equally likely to be drawn.<br>Given that the codeword contains the contiguous block of letters <strong>"RAN"</strong>, find the exact probability that it contains <strong>both R's and both N's</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Exact conditional probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Once 'RAN' uses 1 R, 1 A, and 1 N, 8 tiles remain (including 1 R and 1 N); count arrangements of the 2 remaining slots.",
          symbols: [],
          accepted: ["1/28"],
          traps: []
        }
      ],
      solutionHtml: `After forming "RAN", $8$ tiles remain: $\\{T, Y, R, A, N, N, O, S, U\\}$ minus $1$ N, i.e., $8$ distinct tiles $\\{T, Y, R, A, N, O, S, U\\}$.<br>Total arrangements with "RAN" $= 3 \\times {}^8 P_2 = 168$. Favourable arrangements using both the remaining R and N $= 3 \\times 2! = 6$. Conditional probability $= \\frac{6}{168} = \\frac{1}{28}$.`
    },
    {
      id: "615-T3-03",
      skillId: "6.1.5",
      source: "RI Prelim 2021 P2 Q8(iv)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `All $8$ letters of the word <strong>IMMUNITY</strong> ($2$ I's, $2$ M's, and $4$ distinct letters U, N, T, Y) are arranged randomly in a row.<br>Find the exact probability that the chosen arrangement contains <strong>no two adjacent letters that are the same</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Exact probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use complementary inclusion-exclusion: subtract arrangements with II together and MM together, then add back arrangements with both pairs together.",
          symbols: [],
          accepted: ["4/7"],
          traps: []
        }
      ],
      solutionHtml: `Total $= \\frac{8!}{2!2!} = 10\\,080$.<br>$n(\\text{II together}) = \\frac{7!}{2!} = 2520$, $n(\\text{MM together}) = 2520$, and $n(\\text{both together}) = 6! = 720$.<br>Favourable $= 10\\,080 - 2520 - 2520 + 720 = 5760$. Probability $= \\frac{5760}{10\\,080} = \\frac{4}{7}$.`
    },
    {
      id: "615-T3-04",
      skillId: "6.1.5",
      source: "HCI Prelim 2020 P2 Q7(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `$15$ students, including $2$ leaders and $3$ classmates, sit at random in a circle.<br>Given that the <strong>$2$ leaders are not seated together</strong>, find the exact probability that <strong>none of the $3$ classmates sit next to each other</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Exact conditional probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Find the denominator by subtracting leader-adjacent circular arrangements from 14!; for the numerator, slot the 3 classmates into gaps first, then subtract cases where the 2 leaders sit together.",
          symbols: [],
          accepted: ["95/156"],
          traps: []
        }
      ],
      solutionHtml: `Denominator $= 14! - 13! \\times 2! = 12 \\times 13!$.<br>For classmates separated: arrange the other $12$ people in $11!$ ways and slot $3$ classmates in ${}^{12} P_3$ ways. Subtract cases where the $2$ leaders are together AND classmates separated: $10! \\times 2! \\times {}^{11} P_3$.<br>Ratio $= \\frac{11! \\times 1320 - 2 \\times 10! \\times 990}{12 \\times 13!} = \\frac{95}{156}$.`
    },
    {
      id: "615-T3-05",
      skillId: "6.1.5",
      source: "CJC Prelim 2023 P2 Q7(b)(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `In a class of $18$ students ($12$ girls and $6$ boys), $3$ students are appointed chairperson, vice-chairperson, and secretary. All $18$ students sit at random in a circle.<br>Find the exact probability that:<br>(a) the chairperson, vice-chairperson, and secretary are <strong>all separated</strong> from one another;<br>(b) there are <strong>exactly $2$ girls sitting between each boy</strong>.`,
      parts: [
        {
          id: "p1",
          label: "(a) Three office-holders separated =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Seat the other 15 students in a circle first, then slot the 3 office-holders into the 15 gaps.",
          symbols: [],
          accepted: ["91/136"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exactly 2 girls between each boy =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Seat the 6 boys in a circle first, which creates 6 slots of 2 seats each for the 12 girls.",
          symbols: [],
          accepted: ["1/6188"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{14! \\times {}^{15} P_3}{17!} = \\frac{15 \\times 14 \\times 13}{17 \\times 16 \\times 15} = \\frac{91}{136}$.<br><strong>(b)</strong> $\\frac{5! \\times 12!}{17!} = \\frac{120}{17 \\times 16 \\times 15 \\times 14 \\times 13} = \\frac{1}{6188}$.`
    },
    {
      id: "615-T3-06",
      skillId: "6.1.5",
      source: "NJC Prelim 2022 P2 Q11(iii)(v)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `An Orientation Group has $5$ OGLs ($2$ boys, $3$ girls) and $16$ orientees ($6$ boys, $10$ girls, including $1$ girl appointed Chairperson). Five rounds of a game are played: Rounds $1$–$2$ pick a random OGL (with replacement) and Rounds $3$–$5$ pick a random orientee (with replacement).<br>Find the exact probability that:<br>(a) the same OGL is picked in both Rounds $1$–$2$ OR exactly two distinct orientees are picked in Rounds $3$–$5$, <strong>but not both</strong>;<br>(b) all $5$ selected players are girls, given that the <strong>Chairperson is selected exactly once</strong>.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exclusive OR probability =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Note that Rounds 1–2 and Rounds 3–5 are independent; compute P(A) + P(B) - 2P(A)P(B).",
          symbols: [],
          accepted: ["391/1280"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) All girls given Chairperson selected once =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "The Chairperson is already a girl; require the 2 OGL rounds to pick girls and the other 2 orientee rounds to pick from the remaining 9 girls.",
          symbols: [],
          accepted: ["81/625"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(A) = \\frac{1}{5}$ and $P(B) = \\frac{{}^{16} C_2 \\times 2 \\times 3}{16^3} = \\frac{45}{256}$. Exclusive OR $= \\frac{1}{5} + \\frac{45}{256} - 2\\left(\\frac{1}{5}\\right)\\left(\\frac{45}{256}\\right) = \\frac{391}{1280}$.<br><strong>(b)</strong> Conditional on the Chairperson appearing once, the other two orientee picks come uniformly from the remaining $15$ orientees ($9$ girls), while the two OGL picks come from $5$ OGLs ($3$ girls): $\\left(\\frac{3}{5}\\right)^2 \\times \\left(\\frac{9}{15}\\right)^2 = \\left(\\frac{3}{5}\\right)^4 = \\frac{81}{625}$.`
    }
  ]
};
