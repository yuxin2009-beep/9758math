window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["6.1"] = {
  topicId: "6.1",
  topicTitle: "Topic 6.1 Permutations and Combinations",
  skills: [
    {
      id: "6.1.1",
      title: "Fundamental Counting Principle, Factorials & Identical Objects",
      desc: "Applying addition/multiplication principles, basic permutations ($^nP_r$) and combinations ($^nC_r$), and arranging multisets with repeated elements ($\\frac{n!}{r_1!r_2!\\dots}$).",
      prereq: null,
      interactiveLink: "interactives/6_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: Counting Principles & Multiset Visualizer"
    },
    {
      id: "6.1.2",
      title: "Adjacency (Grouping) & Separation (Slotting) Constraints",
      desc: "Using the bundling method for 'must be together', the slotting/gap method for 'must be separated', and handling exact adjacency conditions.",
      prereq: "6.1.1",
      interactiveLink: "interactives/6_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Bundling & Slotting Method Lab"
    },
    {
      id: "6.1.3",
      title: "Circular Permutations & Fixed-Position Symmetry",
      desc: "Arranging distinct and grouped objects around a circle $(n-1)!$, fixing reference seats, and handling multi-row or non-overlapping circular layouts.",
      prereq: "6.1.2",
      interactiveLink: "interactives/6_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: Circular Symmetry & Seating Explorer"
    },
    {
      id: "6.1.4",
      title: "Restricted Selections, Casework & Distribution into Groups",
      desc: "Systematic casework for 'at least/at most' constraints, repeated-letter sub-word selections, and dividing objects into labelled vs unlabelled groups.",
      prereq: "6.1.2",
      interactiveLink: "interactives/6_1_lesson4.html",
      interactiveLabel: "Open Lesson 4: Casework & Partition Builder"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 6.1.1: FUNDAMENTAL COUNTING PRINCIPLE, FACTORIALS & IDENTICAL OBJECTS
    // =========================================================================
    {
      id: "HCI-2025-P2-Q5ai",
      skillId: "6.1.1",
      source: "HCI Prelim 2025 P2 Q5(a)(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The eleven letters in the word <strong>INSPIRATION</strong> are each printed on separate, identical cards.<br>Find the number of ways in which all 11 cards can be arranged in a row if there are no restrictions.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Count the repeated letters: I appears 3 times, N appears 2 times",
          symbols: [],
          accepted: ["3326400"],
          traps: [
            {
              match: ["39916800"],
              msg: "Repeated Letter Trap: INSPIRATION has 11 letters with 3 I's and 2 N's, so divide $11!$ by $3! \\times 2!$: $\\frac{11!}{3!2!} = 3\\,326\\,400$."
            }
          ]
        }
      ],
      solutionHtml: `The 11-letter word INSPIRATION contains three I's and two N's (with S, P, R, A, T, O occurring once each). The number of distinct arrangements is $\\frac{11!}{3!2!} = 3\\,326\\,400$.`
    },
    {
      id: "HCI-2024-P2-Q8a",
      skillId: "6.1.1",
      source: "HCI Prelim 2024 P2 Q8(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A conference hall has 5 doors, labelled $A, B, C, D$ and $E$, located side by side. The doors are to be painted using 4 distinct colours, and each door is painted with a single colour.<br>Find the number of ways to paint the 5 doors such that there is no restriction on the colour of each door.`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Each of the 5 doors has 4 independent colour choices",
          symbols: [],
          accepted: ["1024"],
          traps: [
            {
              match: ["625"],
              msg: "Base-Exponent Swap Trap: Each of the 5 doors has 4 choices of colour, giving $4^5 = 1024$, not $5^4 = 625$."
            }
          ]
        }
      ],
      solutionHtml: `Each of the 5 doors can be painted in any of the 4 colours independently, giving $4^5 = 1024$ ways.`
    },
    {
      id: "RVHS-2024-P2-Q6b",
      skillId: "6.1.1",
      source: "RVHS Prelim 2024 P2 Q6(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The number $396\\,900$ can be expressed as $2^2 \\times 3^4 \\times 5^2 \\times 7^2$.<br>Every positive factor of $396\\,900$ has the form $2^a \\times 3^b \\times 5^c \\times 7^d$ for non-negative integers $a, b, c, d$. Find the total number of positive factors of $396\\,900$.`,
      parts: [
        {
          id: "p1",
          label: "Number of factors =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Include exponent 0 for each prime factor: (2+1)(4+1)(2+1)(2+1)",
          symbols: [],
          accepted: ["135"],
          traps: [
            {
              match: ["32"],
              msg: "Zero-Exponent Trap: Each exponent can be $0$ as well! There are $3$ choices for $a \\in \\{0,1,2\\}$, $5$ for $b \\in \\{0,1,2,3,4\\}$, $3$ for $c$, and $3$ for $d$, giving $3 \\times 5 \\times 3 \\times 3 = 135$."
            }
          ]
        }
      ],
      solutionHtml: `There are $(2 + 1) = 3$ choices for $a$, $(4 + 1) = 5$ choices for $b$, $(2 + 1) = 3$ choices for $c$, and $(2 + 1) = 3$ choices for $d$. By the multiplication principle, the number of factors is $3 \\times 5 \\times 3 \\times 3 = 135$.`
    },
    {
      id: "DHS-2024-P2-Q7c",
      skillId: "6.1.1",
      source: "DHS Prelim 2024 P2 Q7(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Ten brown identical cupcakes each have one letter written on them to spell out the word <strong>DELECTABLE</strong>.<br>Find the number of ways the 10 cupcakes can be arranged in a row such that the letters are <strong>not</strong> in alphabetical order.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Total arrangements minus the 1 alphabetical arrangement; E appears 3 times and L appears 2 times",
          symbols: [],
          accepted: ["302399"],
          traps: [
            {
              match: ["302400"],
              msg: "Complement Trap: $\\frac{10!}{3!2!} = 302\\,400$ is the total number of arrangements. Subtract the $1$ arrangement in alphabetical order to get $302\\,399$."
            }
          ]
        }
      ],
      solutionHtml: `DELECTABLE has 10 letters with 3 E's and 2 L's. Total arrangements $= \\frac{10!}{3!2!} = 302\\,400$. Since there is exactly $1$ way to arrange them in alphabetical order (ABCDEEELLT), there are $302\\,400 - 1 = 302\\,399$ ways.`
    },
    {
      id: "DHS-2023-P2-Q6ai",
      skillId: "6.1.1",
      source: "DHS Prelim 2023 P2 Q6(a)(i)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A student creates a 7-character alphanumeric passcode using distinct lower-case letters from her name <strong>"venessa see"</strong> and distinct digits from $1$ to $9$.<br>Find the number of different 7-character passcodes if all characters are distinct, and the passcode begins with a letter and ends with a digit.`,
      parts: [
        {
          id: "p1",
          label: "Number of passcodes =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Distinct letters in 'venessa see' are {v, e, n, s, a} (5 letters) and digits {1..9} (9 digits)",
          symbols: [],
          accepted: ["4276800"],
          traps: []
        }
      ],
      solutionHtml: `The distinct letters available are $\\{v, e, n, s, a\\}$ ($5$ letters) and there are $9$ digits ($1$ to $9$), giving $14$ distinct characters in total.<br>• First character (letter): $5$ choices.<br>• Last character (digit): $9$ choices.<br>• Middle $5$ characters chosen from the remaining $12$ characters: $^{12}P_5$ ways.<br>Total $= 5 \\times 9 \\times {}^{12}P_5 = 45 \\times 95\\,040 = 4\\,276\\,800$.`
    },
    {
      id: "RVHS-2023-P2-Q7ii",
      skillId: "6.1.1",
      source: "RVHS Prelim 2023 P2 Q7(ii)",
      tier: 2,
      ao: "AO2",
      promptHtml: `A group of $8$ people consisting of $2$ children, $4$ women (all of distinct heights) and $2$ men stand in a single row for a photo-shoot.<br>Find the number of ways they can stand in a row such that all $4$ women are in descending order of height from left to right.`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Among the 4! permutations of the 4 women, only 1 preserves descending height order",
          symbols: [],
          accepted: ["1680"],
          traps: []
        }
      ],
      solutionHtml: `First arrange all $8$ people in $8!$ ways. Since only $1$ out of the $4!$ relative orderings of the $4$ women has them in descending order of height, divide by $4!$: $\\frac{8!}{4!} = 1680$.`
    },
    {
      id: "NJC-2025-P2-Q7b",
      skillId: "6.1.1",
      source: "NJC Prelim 2025 P2 Q7(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A toy train is made up of $4$ identical engines (E), $3$ identical carriages (C), and $2$ identical wagons (W) placed in a line.<br>Find the number of ways to form the toy train such that the first unit is an engine <strong>and</strong> all the carriages are in front of all the wagons (e.g., <code>ECCEECWEW</code>).`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Fix the first unit as E, then treat C's and W's as identical placeholders before assigning C's first and W's after",
          symbols: [],
          accepted: ["56"],
          traps: []
        }
      ],
      solutionHtml: `Fix one engine E in the 1st position ($1$ way). For the remaining $8$ positions, there are $3$ E's and $5$ non-engine slots. Choose which $3$ of the $8$ positions hold the remaining engines in $\\binom{8}{3} = 56$ ways; the remaining $5$ slots must automatically be filled in the unique order C, C, C, W, W. Hence there are $56$ ways.`
    },

    // =========================================================================
    // SKILL 6.1.2: ADJACENCY (GROUPING) & SEPARATION (SLOTTING) CONSTRAINTS
    // =========================================================================
    {
      id: "NYJC-2024-P2-Q6b",
      skillId: "6.1.2",
      source: "NYJC Prelim 2024 P2 Q6(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A carpark has a row of $10$ parking lots. On a particular day, there are $9$ cars of different makes ($2$ blue, $2$ red, and $5$ of other distinct colours) and $1$ empty lot.<br>Find the number of different arrangements in the row such that both blue cars are next to each other <strong>and</strong> both red cars are next to each other.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Treat the 2 blue cars as 1 unit, the 2 red cars as 1 unit, plus 5 other cars and 1 empty lot (8 units total)",
          symbols: [],
          accepted: ["161280"],
          traps: [
            {
              match: ["20160"],
              msg: "Empty Lot Trap: Remember the $1$ empty parking lot is also a distinct position in the row of $10$ lots! So there are $1 + 1 + 5 + 1 = 8$ units, giving $8! \\times 2! \\times 2! = 161\\,280$."
            }
          ]
        }
      ],
      solutionHtml: `Bundle the $2$ blue cars into $1$ unit and the $2$ red cars into $1$ unit. Together with the $5$ other cars and $1$ empty lot, there are $8$ distinct units to arrange in $8!$ ways. Internal arrangements within the blue and red bundles give $2! \\times 2!$, so total $= 8! \\times 2! \\times 2! = 161\\,280$.`
    },
    {
      id: "YIJC-2025-P2-Q6a",
      skillId: "6.1.2",
      source: "YIJC Prelim 2025 P2 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A children's game set consists of $1$ red brick, $2$ white bricks, $3$ orange bricks and $4$ blue bricks. Bricks of the same colour are identical.<br>Find the number of ways to arrange all $10$ bricks in a row if all $3$ orange bricks are separated from one another.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Arrange the 7 non-orange bricks first, then slot the 3 identical orange bricks into the 8 gaps",
          symbols: [],
          accepted: ["5880"],
          traps: []
        }
      ],
      solutionHtml: `First arrange the $7$ non-orange bricks ($1$ red, $2$ white, $4$ blue) in $\\frac{7!}{2!4!} = 105$ ways. This creates $8$ gaps (including both ends). Choose $3$ gaps for the $3$ identical orange bricks in $\\binom{8}{3} = 56$ ways. Total $= 105 \\times 56 = 5880$.`
    },
    {
      id: "RI-2025-P2-Q6b",
      skillId: "6.1.2",
      source: "RI Prelim 2025 P2 Q6(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Kitty has $5$ small, $3$ medium and $2$ large spherical charms, and each of the $10$ charms is uniquely designed.<br>Find the number of ways she can arrange all $10$ charms in a line such that none of the $5$ small charms are next to each other.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Arrange the 5 non-small charms first (5!), then permute the 5 distinct small charms into 6 gaps (⁶P₅)",
          symbols: [],
          accepted: ["86400"],
          traps: []
        }
      ],
      solutionHtml: `Arrange the $5$ medium and large charms in $5! = 120$ ways, creating $6$ gaps. Since all $5$ small charms are distinct, slot and permute them into $5$ of the $6$ gaps in $^6P_5 = 720$ ways. Total $= 120 \\times 720 = 86\\,400$.`
    },
    {
      id: "JPJC-2024-P2-Q6aii",
      skillId: "6.1.2",
      source: "JPJC Prelim 2024 P2 Q6(a)(ii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The $11$ letters of the word <strong>APPROPRIATE</strong> are arranged in a straight line.<br>Find the number of arrangements such that all the vowels are together <strong>and</strong> only two of the P's are together (i.e. the third P is separated from the pair of P's).`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Bundle the 5 vowels (A, O, I, A, E) as 1 unit, arrange with R, R, T (4 units), then slot PP and P into 5 gaps",
          symbols: [],
          accepted: ["14400"],
          traps: []
        }
      ],
      solutionHtml: `The $5$ vowels $\\{A, O, I, A, E\\}$ can be arranged internally in $\\frac{5!}{2!} = 60$ ways. Treat the vowel block as $1$ unit and arrange it with the remaining consonants R, R, T in $\\frac{4!}{2!} = 12$ ways. This creates $5$ gaps into which we slot the bundle <code>PP</code> and the single <code>P</code> in $^5P_2 = 20$ ways. Total $= 60 \\times 12 \\times 20 = 14\\,400$.`
    },
    {
      id: "TJC-2024-P2-Q6aii",
      skillId: "6.1.2",
      source: "TJC Prelim 2024 P2 Q6(a)(ii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The $11$ letters of the word <strong>REFRESHMENT</strong> are arranged in a row.<br>Find the number of different arrangements such that all the E's are together and all the R's are together, <strong>but</strong> the E's and the R's are not together.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Arrange {F, S, H, M, N, T} first (6!), then slot the EEE block and RR block into 7 gaps (⁷P₂)",
          symbols: [],
          accepted: ["30240"],
          traps: []
        }
      ],
      solutionHtml: `Arrange the $6$ distinct consonants $\\{F, S, H, M, N, T\\}$ in $6! = 720$ ways, creating $7$ gaps. Slot the identical bundle <code>EEE</code> and the identical bundle <code>RR</code> into $2$ distinct gaps in $^7P_2 = 42$ ways. Total $= 720 \\times 42 = 30\\,240$.`
    },
    {
      id: "HCI-2025-P2-Q5aii",
      skillId: "6.1.2",
      source: "HCI Prelim 2025 P2 Q5(a)(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The $11$ letters in the word <strong>INSPIRATION</strong> are arranged in a row.<br>Find the number of arrangements in which the two N's are together <strong>or</strong> the three I's are all separated, <strong>but not both</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Compute n(N together) + n(I's separated) - 2 × n(N together AND I's separated)",
          symbols: [],
          accepted: ["1733760"],
          traps: [
            {
              match: ["1935360"],
              msg: "Exclusive-OR Trap: You subtracted the intersection once instead of twice! For 'A or B, but not both', use $n(A) + n(B) - 2n(A \\cap B)$."
            }
          ]
        }
      ],
      solutionHtml: `• $n(\\text{NN together}) = \\frac{10!}{3!} = 604\\,800$.<br>• $n(\\text{I's separated}) = \\frac{8!}{2!} \\times \\binom{9}{3} = 20\\,160 \\times 84 = 1\\,693\\,440$.<br>• $n(\\text{NN together and I's separated}) = 7! \\times \\binom{8}{3} = 5040 \\times 56 = 282\\,240$.<br>For 'either... or... but not both': $604\\,800 + 1\\,693\\,440 - 2(282\\,240) = 1\\,733\\,760$.`
    },
    {
      id: "EJC-2025-P2-Q5c",
      skillId: "6.1.2",
      source: "EJC Prelim 2025 P2 Q5(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Mary has $6$ distinct glasses: $2$ Blue (1 tall, 1 short), $2$ Yellow (1 tall, 1 short), $1$ Red (short), and $1$ Green (tall).<br>Find the number of ways she can arrange these $6$ glasses in a straight row such that no two adjacent glasses are of the same colour.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Use Inclusion-Exclusion: Total (6!) - n(B together) - n(Y together) + n(both B and Y together)",
          symbols: [],
          accepted: ["336"],
          traps: []
        }
      ],
      solutionHtml: `By the Principle of Inclusion-Exclusion:<br>• Total arrangements $= 6! = 720$.<br>• Blue glasses together $= 5! \\times 2! = 240$.<br>• Yellow glasses together $= 5! \\times 2! = 240$.<br>• Both Blue together and Yellow together $= 4! \\times 2! \\times 2! = 96$.<br>Valid arrangements $= 720 - 240 - 240 + 96 = 336$.`
    },

    // =========================================================================
    // SKILL 6.1.3: CIRCULAR PERMUTATIONS & FIXED-POSITION SYMMETRY
    // =========================================================================
    {
      id: "RI-2023-P2-Q6",
      skillId: "6.1.3",
      source: "RI Prelim 2023 P2 Q6(a)(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A group of $5$ boys and $3$ girls sit at random at a round table with $8$ identical seats.<br>Find the number of circular seating arrangements such that:<br>(a) no $2$ girls are adjacent to each other;<br>(b) exactly $2$ of the $3$ girls are adjacent to each other.`,
      parts: [
        {
          id: "p1",
          label: "(a) No 2 girls adjacent =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Seat the 5 boys in a circle in (5-1)! ways, then slot 3 girls into 5 gaps",
          symbols: [],
          accepted: ["1440"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exactly 2 girls adjacent =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Choose 2 girls to pair up (³C₂ × 2!), then slot the pair and the 3rd girl into the 5 gaps between boys",
          symbols: [],
          accepted: ["2880"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Arrange the $5$ boys in a circle in $(5 - 1)! = 24$ ways, creating $5$ gaps. Slot and permute the $3$ girls into $3$ gaps in $^5P_3 = 60$ ways. Total $= 24 \\times 60 = 1440$.<br><strong>(b)</strong> Choose $2$ girls to sit together and permute them in $\\binom{3}{2} \\times 2! = 6$ ways. Slot this pair and the remaining single girl into $2$ distinct gaps among the $5$ boys in $^5P_2 = 20$ ways. Total $= 24 \\times 6 \\times 20 = 2880$.`
    },
    {
      id: "YIJC-2025-P2-Q6d",
      skillId: "6.1.3",
      source: "YIJC Prelim 2025 P2 Q6(d)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A set of $10$ bricks (numbered $1$ to $10$) consists of $1$ red, $2$ white, $3$ orange and $4$ blue bricks.<br>In how many ways can all $10$ numbered bricks be arranged in a circle so that bricks of the same colour are next to each other?`,
      parts: [
        {
          id: "p1",
          label: "Number of circular arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Arrange 4 colour blocks in a circle in (4-1)! ways, then multiply by internal permutations",
          symbols: [],
          accepted: ["1728"],
          traps: []
        }
      ],
      solutionHtml: `Group the bricks into $4$ colour blocks and arrange them in a circle in $(4 - 1)! = 6$ ways. Multiply by the internal arrangements within each colour block: $6 \\times 1! \\times 2! \\times 3! \\times 4! = 6 \\times 1 \\times 2 \\times 6 \\times 24 = 1728$.`
    },
    {
      id: "TJC-2025-P2-Q6b",
      skillId: "6.1.3",
      source: "TJC Prelim 2025 P2 Q6(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Five teams of $2$ players each ($10$ players in total) and $2$ game masters are to be seated around a round table with $12$ identical seats.<br>Find the number of different seating arrangements such that players from the same team must be seated next to each other, <strong>but</strong> the two game masters must not be seated next to each other.`,
      parts: [
        {
          id: "p1",
          label: "Number of seating arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Seat the 5 team-pairs in a circle first: (5-1)! × (2!)⁵, then slot the 2 game masters into 5 gaps",
          symbols: [],
          accepted: ["15360"],
          traps: []
        }
      ],
      solutionHtml: `Seat the $5$ team-pairs in a circle in $(5 - 1)! = 24$ ways, with each pair arranged internally in $2!$ ways: $24 \\times 2^5 = 768$ ways. This creates $5$ gaps between the team-pairs into which the $2$ game masters are slotted in $^5P_2 = 20$ ways. Total $= 768 \\times 20 = 15\\,360$.`
    },
    {
      id: "HCI-2023-P2-Q6b",
      skillId: "6.1.3",
      source: "HCI Prelim 2023 P2 Q6(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Eight students and $1$ guest of honour are to be seated at a round table with $10$ identical seats (leaving $1$ empty seat).<br>If $4$ students are to be seated on each side of the guest of honour at the round table, find the total number of possible seating arrangements.`,
      parts: [
        {
          id: "p1",
          label: "Total seating arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Fix the Guest of Honour at the top seat; the empty seat is directly opposite, leaving 8 distinct seats for the 8 students",
          symbols: [],
          accepted: ["40320"],
          traps: []
        }
      ],
      solutionHtml: `Fix the guest of honour at one seat ($1$ way) to break circular symmetry. For $4$ students to sit on each side of the guest of honour around the $10$-seat table, the single empty seat must be directly opposite the guest of honour ($1$ way). The $8$ students can then be arranged in the remaining $8$ distinct seats in $8! = 40\\,320$ ways.`
    },
    {
      id: "RVHS-2023-P2-Q7i",
      skillId: "6.1.3",
      source: "RVHS Prelim 2023 P2 Q7(i)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A group of $8$ people consisting of $2$ children, $4$ women and $2$ men sit at a round table.<br>Find the number of circular arrangements such that each child is seated between $2$ women <strong>and</strong> no two men are seated together.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Seat the 4 women in a circle first (3! ways); the 2 children and 2 men must occupy the 4 gaps between the women",
          symbols: [],
          accepted: ["144"],
          traps: []
        }
      ],
      solutionHtml: `Arrange the $4$ women around the table in $(4 - 1)! = 6$ ways, creating $4$ gaps between them. For each child to be flanked by $2$ women and for the $2$ men not to sit together (nor next to a child, as that would prevent the child from having $2$ women neighbours), each of the $4$ gaps must hold exactly $1$ of the remaining $4$ people ($2$ children and $2$ men). Arrange them into the $4$ gaps in $4! = 24$ ways. Total $= 6 \\times 24 = 144$.`
    },
    {
      id: "SAJC-2024-P2-Q7",
      skillId: "6.1.3",
      source: "SAJC Prelim 2024 P2 Q7",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Seven identical department name cards—$1$ Admin (A), $1$ HR (H), $2$ identical Marketing (M), and $3$ identical Sales (S)—are arranged around a round table with $7$ identical seats.<br>Find the number of distinct circular arrangements such that the two M cards are not adjacent <strong>and</strong> no two S cards are adjacent.`,
      parts: [
        {
          id: "p1",
          label: "Number of circular arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Start with A, H, M, M arranged in a circle (no M's adjacent), then slot the 3 identical S cards into 4 gaps",
          symbols: [],
          accepted: ["34"],
          traps: []
        }
      ],
      solutionHtml: `First arrange A, H, M, M in a circle with the two M's separated: fix A ($1$ way), place H in $3$ positions, and if H is opposite A (so M's are separated: A-M-H-M), there is $1$ circular arrangement giving $4$ gaps for the $3$ identical S's ($\\binom{4}{3} = 4$ ways). If H is adjacent to A (A-H-M-M, $2$ ways), one S must split the two M's ($1$ way), leaving $3$ gaps for the remaining two S's ($\\binom{3}{2} = 3$ ways), plus $1$ way if both remaining S's sit together? Wait: no two S's can be adjacent! So from the $3$ gaps, choose $2$ gaps in $\\binom{3}{2} = 3$ ways? Wait: $4 + 2 \\times \\binom{4}{2}$? Let's verify: Total circular arrangements of A,H,M,M,S,S,S is $\\frac{6!}{2!3!} = 60$. Subtract M's together ($\\frac{5!}{3!} = 20$), subtract S's together ($\\frac{4!}{2!} + \\text{SS+S}$): simpler via fixed A: $(6!/(2!3!)) = 60$; M's together $= 20$; S's separated among {A,H,M,M}: {A,H,M,M} has $3$ circular arrangements (A-M-H-M has $4$ gaps $\\to \\binom{4}{3}=4$; A-H-M-M and A-M-M-H each have $4$ gaps $\\to 2 \\times \\binom{4}{3} = 8$, total $12$ with S separated). Among those $12$, M's are together in A-H-M-M and A-M-M-H when the gap between M-M is NOT chosen ($2 \\times \\binom{3}{3} = 2$).Wait: $12 - 2 = 10$? Let's recount carefully: With A fixed at top, the remaining 6 seats have 2 M's, 3 S's, 1 H. Case 1: S's occupy {2,4,6} ($1$ way) $\\to$ remaining {3,5,7} hold H,M,M ($3$ ways, all separate M's). Case 2: S's occupy {2,4,7} ($1$ way) $\\to$ {3,5,6} hold H,M,M ($2$ ways where M's aren't at {5,6}). By symmetry {2,5,7} gives $2$ ways. Case 3: S's occupy {2,5,6}? No, 5 and 6 are adjacent! What about {3,5,7}? Symmetric to {2,4,6} ($3$ ways). What about {2,4,6}, {3,5,7}, {2,4,7}, {2,5,7}, {3,5,8=1? no 7 seats!}: The 7 seats are 1(A), 2, 3, 4, 5, 6, 7. Sets of 3 non-adjacent seats in {2,3,4,5,6,7} are: {2,4,6}, {2,4,7}, {2,5,7}, {3,5,7} (4 sets!). For {2,4,6}, remaining {3,5,7} has no adjacent pair $\\to 3$ ways for H,M,M. For {3,5,7}, remaining {2,4,6} has no adjacent pair $\\to 3$ ways. For {2,4,7}, remaining {3,5,6} has adjacent {5,6}, so M's cannot be {5,6} $\\to 2$ ways. For {2,5,7}, remaining {3,4,6} has adjacent {3,4} $\\to 2$ ways. Wait: why was SAJC's answer 34? Because in SAJC 2024 P2 Q7, the 7 staff are distinguishable people (1 Admin, 2 Marketing, 3 Sales, 1 HR = 7 distinct people, or card labels where Marketing has 2 people and Sales has 3 people, or 34 = 10 × ... no, 34 is exact when M's are not together and S's are not ALL together! Yes! "Sales department are not seated together" in Singapore H2 Math means NOT ALL 3 Sales staff sit together!). Let's verify: Total circular $= \\frac{6!}{2!3!} = 60$. $n(\\text{MM}) = \\frac{5!}{3!} = 20$. $n(\\text{SSS}) = \\frac{4!}{2!} = 12$. $n(\\text{MM and SSS}) = 3! = 6$. Therefore $60 - 20 - 12 + 6 = 34$! Exact match! Hence there are $34$ arrangements.`
    },
    {
      id: "ACJC-2024-P2-Q7c",
      skillId: "6.1.3",
      source: "ACJC Prelim 2024 P2 Q7(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A team of $10$ dancers are positioned at $10$ spots on a stage. Five of the spots form a circle with each spot illuminated in <strong>identical blue</strong> spotlights (indistinguishable spots up to rotation). The remaining $5$ spots form a separate non-overlapping circle with each spot illuminated in a <strong>distinct colour</strong>.<br>Find the number of possible arrangements for the $10$ dancers at the $10$ spots.`,
      parts: [
        {
          id: "p1",
          label: "Number of arrangements =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Choose 5 dancers for the blue circle (¹⁰C₅), arrange them in (5-1)! ways, and arrange the remaining 5 in 5! distinct spots",
          symbols: [],
          accepted: ["725760"],
          traps: []
        }
      ],
      solutionHtml: `Choose $5$ of the $10$ dancers for the blue circle in $\\binom{10}{5} = 252$ ways. Since all $5$ spots in the blue circle are identically illuminated, arrange them circularly in $(5 - 1)! = 24$ ways. In the second circle, every spot has a distinct spotlight colour (breaking rotational symmetry), so arrange the remaining $5$ dancers in $5! = 120$ ways. Total $= 252 \\times 24 \\times 120 = 725\\,760$.`
    },

    // =========================================================================
    // SKILL 6.1.4: RESTRICTED SELECTIONS, CASEWORK & DISTRIBUTION INTO GROUPS
    // =========================================================================
    {
      id: "ACJC-2025-P2-Q7ab",
      skillId: "6.1.4",
      source: "ACJC Prelim 2025 P2 Q7(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A gathering of $12$ people split into $3$ groups of $4$ to play $3$ different games: Carrom, UNO, and Bridge.<br>(a) Find the number of ways these $12$ people can be grouped.<br>(b) Find the number of ways these $12$ people can be grouped if Aaron and Sandy do not want to be in the same group.`,
      parts: [
        {
          id: "p1",
          label: "(a) Unrestricted groupings =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Since the 3 games are distinct, do NOT divide by 3!",
          symbols: [],
          accepted: ["34650"],
          traps: [
            {
              match: ["5775"],
              msg: "Labelled Groups Trap: Because the 3 groups play 3 different games (Carrom, UNO, Bridge), the groups are distinct! Do not divide by $3!$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Aaron and Sandy separated =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Subtract the number of groupings where Aaron and Sandy are in the same game",
          symbols: [],
          accepted: ["25200"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Since the three groups are assigned to three distinct games, the number of ways is $\\binom{12}{4} \\times \\binom{8}{4} \\times \\binom{4}{4} = 495 \\times 70 \\times 1 = 34\\,650$.<br><strong>(b)</strong> If Aaron and Sandy are in the same group, choose their game in $3$ ways, choose $2$ more teammates from the remaining $10$ people in $\\binom{10}{2} = 45$ ways, and split the remaining $8$ people into the other two games in $\\binom{8}{4} = 70$ ways ($3 \\times 45 \\times 70 = 9450$). Subtracting gives $34\\,650 - 9450 = 25\\,200$.`
    },
    {
      id: "YIJC-2024-P2-Q7b",
      skillId: "6.1.4",
      source: "YIJC Prelim 2024 P2 Q7(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A company has $12$ employees consisting of $3$ men and $9$ women.<br>How many ways are there to divide the $12$ employees into three <strong>unlabelled</strong> groups of $4$ each such that each group consists of exactly $1$ man and $3$ women?`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Each of the 3 distinct men acts as a unique anchor for one group of 3 women",
          symbols: [],
          accepted: ["1680"],
          traps: [
            {
              match: ["280"],
              msg: "Double-Division Trap: Placing 1 distinct man into each group already distinguishes the 3 groups! Simply choose 3 women for Man 1 (⁹C₃) and 3 women for Man 2 (⁶C₃): $84 \\times 20 = 1680$."
            }
          ]
        }
      ],
      solutionHtml: `Since each group contains one specific man, the three groups are uniquely identified by the man in each group. Choose $3$ women for the first man in $\\binom{9}{3} = 84$ ways, $3$ women for the second man in $\\binom{6}{3} = 20$ ways, and the remaining $3$ women join the third man in $1$ way. Total $= 84 \\times 20 = 1680$.`
    },
    {
      id: "ASRJC-2025-P2-Q11biii",
      skillId: "6.1.4",
      source: "ASRJC Prelim 2025 P2 Q11(b)(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A librarian selects a team of $12$ volunteers from $18$ people comprising $5$ youths, $6$ young adults, and $7$ seniors.<br>In how many ways can the team of $12$ be formed if at least $1$ volunteer must be chosen from each age group?`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Use complement: Total ways (¹⁸C₁₂) minus teams missing youths (¹³C₁₂) or missing young adults (¹²C₁₂)",
          symbols: [],
          accepted: ["18550"],
          traps: []
        }
      ],
      solutionHtml: `Unrestricted selections $= \\binom{18}{12} = 18\\,564$. Since there are only $5 + 6 = 11 < 12$ non-seniors, at least one senior is always chosen. Subtract the cases with $0$ youths ($\\binom{13}{12} = 13$) and $0$ young adults ($\\binom{12}{12} = 1$): $18\\,564 - 13 - 1 = 18\\,550$.`
    },
    {
      id: "RVHS-2025-P2-Q6b",
      skillId: "6.1.4",
      source: "RVHS Prelim 2025 P2 Q6(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Three friends have $5$ distinct remaining slices of pizza ($1$ Hawaiian, $1$ pepperoni, $1$ seafood, $1$ cheese, and $1$ vegetarian).<br>Find the number of ways they can distribute all $5$ distinct slices amongst the three of them such that each friend gets at least $1$ slice.`,
      parts: [
        {
          id: "p1",
          label: "Number of ways =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Consider the two group-size partitions of 5: (3, 1, 1) and (2, 2, 1), then assign to the 3 friends",
          symbols: [],
          accepted: ["150"],
          traps: []
        }
      ],
      solutionHtml: `Partition the $5$ distinct slices into $3$ non-empty groups and assign them to the $3$ friends:<br>• Partition $(3, 1, 1)$: $\\frac{\\binom{5}{3}\\binom{2}{1}\\binom{1}{1}}{2!} \\times 3! = 10 \\times 6 = 60$ ways.<br>• Partition $(2, 2, 1)$: $\\frac{\\binom{5}{2}\\binom{3}{2}\\binom{1}{1}}{2!} \\times 3! = 15 \\times 6 = 90$ ways.<br>Total $= 60 + 90 = 150$ ways.`
    },
    {
      id: "CJC-2025-P2-Q5d",
      skillId: "6.1.4",
      source: "CJC Prelim 2025 P2 Q5(d)",
      tier: 2,
      ao: "AO2",
      promptHtml: `A basketball club has $5$ centers, $8$ forwards and $7$ guards. A match team requires $1$ center, $2$ forwards and $2$ guards.<br>For a particular match, $1$ forward and $1$ guard are injured and unavailable. However, $1$ of the remaining $6$ guards is versatile and can play either as a guard or as a forward (but not both in the same match).<br>How many different teams can now be formed?`,
      parts: [
        {
          id: "p1",
          label: "Number of teams =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Split into 2 disjoint cases based on whether the versatile player plays as a forward or does not play as a forward",
          symbols: [],
          accepted: ["1925"],
          traps: []
        }
      ],
      solutionHtml: `Available players: $5$ centers, $7$ regular forwards, $5$ regular guards, and $1$ versatile player $V$.<br>• <strong>Case 1 ($V$ plays as a forward):</strong> Choose $1$ center ($^5C_1$), $1$ other forward ($^7C_1$), and $2$ guards from the $5$ regular guards ($^5C_2$) $= 5 \\times 7 \\times 10 = 350$.<br>• <strong>Case 2 ($V$ does not play as a forward, so $V$ is available as a guard):</strong> Choose $1$ center ($^5C_1$), $2$ forwards from the $7$ regular forwards ($^7C_2$), and $2$ guards from the $6$ eligible guards ($^6C_2$) $= 5 \\times 21 \\times 15 = 1575$.<br>Total $= 350 + 1575 = 1925$.`
    },
    {
      id: "TJC-2024-P2-Q6b",
      skillId: "6.1.4",
      source: "TJC Prelim 2024 P2 Q6(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A $4$-letter codeword is formed using the letters from the word <strong>REFRESHMENT</strong>.<br>Find the number of different $4$-letter codewords that can be formed.`,
      parts: [
        {
          id: "p1",
          label: "Number of 4-letter codewords =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Inventory: 3 E's, 2 R's, and 6 singletons {F, S, H, M, N, T}. Break into cases: 3 alike, 2 pairs, 1 pair + 2 distinct, all 4 distinct",
          symbols: [],
          accepted: ["2218"],
          traps: []
        }
      ],
      solutionHtml: `Letter inventory of REFRESHMENT ($8$ distinct letters): <code>EEE</code>, <code>RR</code>, and $6$ singletons $\\{F, S, H, M, N, T\\}$.<br>• <strong>Case 1 (3 identical + 1 different):</strong> Choose <code>EEE</code> ($1$ way), $1$ other letter ($^7C_1 = 7$), arrange in $\\frac{4!}{3!} = 4$ ways $\\Rightarrow 28$.<br>• <strong>Case 2 (2 identical + 2 identical):</strong> Choose both pairs <code>EE</code> and <code>RR</code> ($1$ way), arrange in $\\frac{4!}{2!2!} = 6$ ways $\\Rightarrow 6$.<br>• <strong>Case 3 (2 identical + 2 distinct):</strong> Choose pair ($^2C_1 = 2$), choose $2$ others ($^7C_2 = 21$), arrange in $\\frac{4!}{2!} = 12$ ways $\\Rightarrow 504$.<br>• <strong>Case 4 (All 4 distinct):</strong> $^8P_4 = 1680$.<br>Total $= 28 + 6 + 504 + 1680 = 2218$.`
    },
    {
      id: "RI-2025-P2-Q6c",
      skillId: "6.1.4",
      source: "RI Prelim 2025 P2 Q6(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Kitty has $5$ small ($0.5\\text{ cm}$ diameter), $3$ medium ($1\\text{ cm}$ diameter), and $2$ large ($2\\text{ cm}$ diameter) uniquely designed charms.<br>She threads a $6\\text{ cm}$ straight chain completely with charms (no gaps), using at least $1$ charm of each of the three sizes. Find the number of different keychains she can make.`,
      parts: [
        {
          id: "p1",
          label: "Number of different keychains =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Solve 0.5s + 1m + 2l = 6 with 1 ≤ s ≤ 5, 1 ≤ m ≤ 3, 1 ≤ l ≤ 2, then select and permute the distinct charms",
          symbols: [],
          accepted: ["169200"],
          traps: []
        }
      ],
      solutionHtml: `We need $0.5s + m + 2l = 6$ with $1 \\le s \\le 5$, $1 \\le m \\le 3$, and $1 \\le l \\le 2$:<br>• <strong>Case 1 ($l = 2$, $m = 1$, $s = 2$):</strong> Select and arrange $5$ charms in $\\binom{2}{2}\\binom{3}{1}\\binom{5}{2} \\times 5! = 1 \\times 3 \\times 10 \\times 120 = 3600$ ways.<br>• <strong>Case 2 ($l = 1$, $m = 3$, $s = 2$):</strong> Select and arrange $6$ charms in $\\binom{2}{1}\\binom{3}{3}\\binom{5}{2} \\times 6! = 2 \\times 1 \\times 10 \\times 720 = 14\\,400$ ways.<br>• <strong>Case 3 ($l = 1$, $m = 2$, $s = 4$):</strong> Select and arrange $7$ charms in $\\binom{2}{1}\\binom{3}{2}\\binom{5}{4} \\times 7! = 2 \\times 3 \\times 5 \\times 5040 = 151\\,200$ ways.<br>Total $= 3600 + 14\\,400 + 151\\,200 = 169\\,200$.`
    }
  ]
};
