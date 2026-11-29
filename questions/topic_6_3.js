// ==================== TOPIC 6.3 NORMAL DISTRIBUTION QUESTION BANK ====================
// Schema: window.TOPIC_BANKS["6.3"]
window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["6.3"] = {
  topicId: "6.3",
  topicTitle: "Topic 6.3 Normal Distribution",

  // 1. Micro-Skill Prerequisite Tree (5 Core Skills for 9758 H2 Math)
  skills: [
    {
      id: "6.3.1",
      title: "Properties & Direct Normal Probabilities",
      desc: "Bell-curve symmetry, 68-95-99.7 rule, model suitability, and GC normalcdf evaluation.",
      prereq: null,
      interactiveLink: "normal_distribution.html",
      interactiveLabel: "Explore Interactive Normal Curve Lab"
    },
    {
      id: "6.3.2",
      title: "Inverse Normal & Finding Unknown Parameters",
      desc: "Using invNorm (LEFT/RIGHT/CENTER) and Z-standardisation to find unknown μ or σ.",
      prereq: "6.3.1",
      interactiveLink: "normal_distribution.html",
      interactiveLabel: "Practice Standardisation & invNorm"
    },
    {
      id: "6.3.3",
      title: "Linear Scaling & Sums vs. Multiples",
      desc: "Distinguishing X₁ + X₂ + ... + Xₙ ~ N(nμ, nσ²) from aX + b ~ N(aμ + b, a²σ²).",
      prereq: "6.3.1",
      interactiveLink: "normal_distribution.html",
      interactiveLabel: "Compare Sum vs. Multiple Distributions"
    },
    {
      id: "6.3.4",
      title: "Linear Combinations of Independent Variables",
      desc: "Evaluating E(aX ± bY) and Var(aX ± bY) = a²Var(X) + b²Var(Y), including 'within' and 'differs by'.",
      prereq: "6.3.3",
      interactiveLink: "normal_distribution.html",
      interactiveLabel: "Visualize Linear Combinations"
    },
    {
      id: "6.3.5",
      title: "Multi-Concept Synthesis (Binomial, Conditional & Sample Size)",
      desc: "Combining Normal with Binomial, conditional probability, and solving for unknown n.",
      prereq: "6.3.4",
      interactiveLink: "normal_distribution.html",
      interactiveLabel: "Review Multi-Concept Exam Strategies"
    }
  ],

  // 2. Tagged Question Bank
  questions: [
    // -------------------- SKILL 6.3.1 --------------------
    {
      id: "6.3.1_T1_01",
      skillId: "6.3.1",
      tier: 1,
      ao: "AO1",
      source: "2025 EJC Prelim P2 Q10(a)",
      promptHtml: `
        <p>A drinks stall specialises in fruit smoothies containing apples. The masses, in grams, of the apples used by the stall follow the distribution $\\text{N}(100, 6^2)$.</p>
        <p>Find the probability that the mass of a randomly chosen apple is no more than $105$ grams, correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Probability $P(X \\le 105)$:",
          type: "text",
          accepted: ["0.798"],
          placeholder: "e.g. 0.798",
          hint: "Give your answer to 3 significant figures.",
          traps: [
            {
              match: ["0.202"],
              msg: "Trap! 0.202 is $P(X > 105)$. 'No more than 105 grams' means $P(X \\le 105)$."
            },
            {
              match: ["0.555"],
              msg: "Trap! Remember to enter standard deviation $\\sigma = 6$ (not variance $36$) into your GC normalcdf."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $X$ be the mass, in grams, of a randomly chosen apple. Then $X \\sim \\text{N}(100, 6^2)$.<br>
        Using GC (<code>normalcdf(-1E99, 105, 100, 6)</code>):<br>
        $$P(X \\le 105) = 0.79767 \\approx 0.798 \\text{ (3 s.f.)}$$
      `
    },
    {
      id: "6.3.1_T1_02",
      skillId: "6.3.1",
      tier: 1,
      ao: "AO1",
      source: "2025 YIJC Prelim P2 Q9(b)",
      promptHtml: `
        <p>A confectionery bakes donuts whose masses, in grams, follow the distribution $\\text{N}(80, 10^2)$.</p>
        <p>Find the probability that the mass of a randomly chosen donut is within $5$ grams from its mean, correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Probability $P(|X - 80| < 5)$:",
          type: "text",
          accepted: ["0.383"],
          placeholder: "e.g. 0.383",
          hint: "Give your answer to 3 significant figures.",
          traps: [
            {
              match: ["0.191", "0.1915"],
              msg: "Trap! 0.1915 is one-sided $P(80 < X < 85)$. 'Within 5 grams of its mean' covers both sides: $P(75 < X < 85)$."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $X$ be the mass, in grams, of a randomly chosen donut, so $X \\sim \\text{N}(80, 10^2)$.<br>
        $$P(|X - 80| < 5) = P(75 < X < 85)$$<br>
        Using GC (<code>normalcdf(75, 85, 80, 10)</code>):<br>
        $$P(75 < X < 85) = 0.38292 \\approx 0.383 \\text{ (3 s.f.)}$$
      `
    },
    {
      id: "6.3.1_T2_01",
      skillId: "6.3.1",
      tier: 2,
      ao: "AO2",
      source: "2025 VJC Prelim P2 Q9(a)",
      promptHtml: `
        <p>The random variable $X$ has distribution $\\text{N}(\\mu, \\sigma^2)$.</p>
        <p>Given that $P(X > k) = 0.45$, find the exact value of $P(X > 2\\mu - k)$.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "$P(X > 2\\mu - k) =$",
          type: "text",
          accepted: ["0.55", ".55", "11/20"],
          placeholder: "e.g. 0.55",
          hint: "Use symmetry of the normal curve about x = μ.",
          traps: [
            {
              match: ["0.45"],
              msg: "Trap! Since $P(X > k) = 0.45 < 0.5$, $k > \\mu$, so $2\\mu - k < \\mu$. Thus $P(X < 2\\mu - k) = 0.45$, meaning $P(X > 2\\mu - k) = 1 - 0.45$."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Notice that the midpoint of $k$ and $2\\mu - k$ is $\\frac{k + (2\\mu - k)}{2} = \\mu$, so $k$ and $2\\mu - k$ are equidistant from the mean $\\mu$ on opposite sides.<br>
        By symmetry of the normal curve about $x = \\mu$:<br>
        $$P(X < 2\\mu - k) = P(X > k) = 0.45$$<br>
        Therefore:<br>
        $$P(X > 2\\mu - k) = 1 - P(X < 2\\mu - k) = 1 - 0.45 = 0.55$$
      `
    },
    {
      id: "6.3.1_T3_01",
      skillId: "6.3.1",
      tier: 3,
      ao: "AO3",
      source: "2025 HCI Prelim P2 Q10(a) & 2023 RVHS Prelim P2 Q11",
      promptHtml: `
        <p>At a burger shop, the wait time $W$ (in minutes) from when a customer places an order until food is collected is proposed to be modelled by $\\text{N}(2, 1.5^2)$.</p>
        <p>Which of the following is the <strong>most mathematically rigorous justification</strong> for why this normal model is unsuitable?</p>
      `,
      parts: [
        {
          id: "mcq",
          type: "mcq",
          options: [
            "$P(W < 0) = 0.0912$ (or $\\mu - 2\\sigma = -1 < 0$), which implies about $9.12\\%$ of customers have negative wait times, which is impossible.",
            "Wait time is a discrete variable measured in whole minutes, so a continuous normal distribution cannot be used.",
            "The standard deviation $1.5$ is smaller than the mean $2$, which violates the properties of a probability density function.",
            "A normal distribution curve approaches $y = 0$ asymptotically, so wait times cannot exceed $10$ minutes."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        If $W \\sim \\text{N}(2, 1.5^2)$, then:<br>
        $$P(W < 0) = 0.0912 \\text{ (3 s.f.)}$$<br>
        (Alternatively, $\\mu - 2\\sigma = 2 - 2(1.5) = -1 < 0$, meaning more than $2.5\\%$ of values are negative.)<br>
        Since $0.0912$ is non-negligible and wait time $W$ cannot be negative in context, $\\text{N}(2, 1.5^2)$ is not a suitable model.
      `
    },

    // -------------------- SKILL 6.3.2 --------------------
    {
      id: "6.3.2_T1_01",
      skillId: "6.3.2",
      tier: 1,
      ao: "AO1",
      source: "2024 ACJC Prelim P2 Q9(b)",
      promptHtml: `
        <p>The times, in minutes, taken for male runners to complete a marathon follow the distribution $\\text{N}(196, 24^2)$.</p>
        <p>It is given that at most $10\\%$ of the <strong>fastest</strong> male runners will be eligible to join an elite competition. Find the qualifying time, <strong>to the nearest minute</strong>, to join the competition.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Qualifying time (nearest minute):",
          type: "text",
          accepted: ["165", "165min", "165minutes"],
          placeholder: "e.g. 165",
          hint: "Fastest runners have the shortest times (left tail).",
          traps: [
            {
              match: ["227"],
              msg: "Trap! 227 corresponds to the top 10% longest times (right tail). Fastest runners have the lowest 10% of times (left tail)."
            },
            {
              match: ["166"],
              msg: "Check rounding: $P(X \\le k) \\le 0.10 \\Rightarrow k \\le 165.24$. Rounding to the nearest minute gives 165."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $X$ be the marathon completion time, in minutes, of a male runner, so $X \\sim \\text{N}(196, 24^2)$.<br>
        Fastest runners take the least time, so we require $P(X \\le k) \\le 0.10$.<br>
        Using GC (<code>invNorm(0.10, 196, 24, LEFT)</code>):<br>
        $$k = 165.24 \\Rightarrow 165 \\text{ minutes (nearest minute)}$$
      `
    },
    {
      id: "6.3.2_T2_01",
      skillId: "6.3.2",
      tier: 2,
      ao: "AO2",
      source: "2025 DHS Prelim P2 Q10(a)",
      promptHtml: `
        <p>A gym's records show that the usage time, $X$ minutes, of its paying members follows the distribution $\\text{N}(95, \\sigma^2)$, where $\\sigma$ is the standard deviation.</p>
        <p>The gym provides a guideline of a maximum usage time of $90$ minutes per visit, and only $30\\%$ of its paying members adhere to the guideline. Find the value of $\\sigma$, correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Standard deviation $\\sigma =$",
          type: "text",
          accepted: ["9.53"],
          placeholder: "e.g. 9.53",
          hint: "Standardise using Z = (X - 95) / σ and use invNorm(0.30, 0, 1, LEFT).",
          traps: [
            {
              match: ["-9.53"],
              msg: "Standard deviation $\\sigma$ must be positive! Check the sign of $(90 - 95)/\\sigma = -0.52440$."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Given $X \\sim \\text{N}(95, \\sigma^2)$ and $P(X \\le 90) = 0.30$.<br>
        Standardising with $Z = \\frac{X - 95}{\\sigma} \\sim \\text{N}(0, 1)$:<br>
        $$P\\left(Z \\le \\frac{90 - 95}{\\sigma}\\right) = 0.30$$<br>
        From GC (<code>invNorm(0.30, 0, 1, LEFT)</code>):<br>
        $$\\frac{-5}{\\sigma} = -0.52440 \\implies \\sigma = \\frac{5}{0.52440} = 9.5347 \\approx 9.53 \\text{ (3 s.f.)}$$
      `
    },
    {
      id: "6.3.2_T2_02",
      skillId: "6.3.2",
      tier: 2,
      ao: "AO2",
      source: "2025 RI Prelim P2 Q7(a)",
      promptHtml: `
        <p>The mass, in grams, of a regular packet of potato chips follows the distribution $\\text{N}(100, \\sigma^2)$.</p>
        <p>If the probability of the mass of a randomly chosen packet not exceeding $(100 - \\sigma^2)$ grams is less than $0.2$, find the possible range of values of $\\sigma$, giving the boundary to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $\\sigma$:",
          type: "text",
          accepted: ["σ>0.842", "sigma>0.842", ">0.842", "0.842<σ", "0.842<sigma"],
          placeholder: "e.g. σ > 0.842",
          hint: "Standardise X ≤ 100 - σ² and remember σ > 0.",
          traps: [
            {
              match: ["σ<0.842", "sigma<0.842", "<0.842"],
              msg: "Trap! Dividing by a negative number reverses the inequality: $-\\sigma < -0.84162 \\implies \\sigma > 0.842$."
            }
          ],
          symbols: ["σ", "<", ">", "≤", "≥"]
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $X \\sim \\text{N}(100, \\sigma^2)$. We are given $P(X \\le 100 - \\sigma^2) < 0.2$.<br>
        Standardising:<br>
        $$P\\left(Z \\le \\frac{(100 - \\sigma^2) - 100}{\\sigma}\\right) < 0.2 \\implies P(Z \\le -\\sigma) < 0.2$$<br>
        From GC (<code>invNorm(0.2, 0, 1, LEFT)</code>):<br>
        $$-\\sigma < -0.84162 \\implies \\sigma > 0.84162$$<br>
        Hence $\\sigma > 0.842$ (3 s.f.).
      `
    },
    {
      id: "6.3.2_T3_01",
      skillId: "6.3.2",
      tier: 3,
      ao: "AO2",
      source: "2025 NYJC Prelim P2 Q11(a)",
      promptHtml: `
        <p>A machine grades apples according to their normally distributed mass $M \\sim \\text{N}(\\mu, \\sigma^2)$ (in grams). Apples with mass exceeding $120\\text{ g}$ are labelled as "large" and apples with mass less than $80\\text{ g}$ are labelled as "small".</p>
        <p>In a large batch, $15\\%$ of the apples are "large" and $10\\%$ are "small". Find $\\mu$ and $\\sigma$, each correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "mu",
          label: "Mean $\\mu$ (3 s.f.):",
          type: "text",
          accepted: ["102"],
          placeholder: "e.g. 102",
          hint: "Set up two simultaneous linear equations using Z-scores.",
          symbols: []
        },
        {
          id: "sigma",
          label: "Standard deviation $\\sigma$ (3 s.f.):",
          type: "text",
          accepted: ["17.3"],
          placeholder: "e.g. 17.3",
          hint: "Give to 3 significant figures.",
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Given $M \\sim \\text{N}(\\mu, \\sigma^2)$:<br>
        1. $P(M > 120) = 0.15 \\implies P\\left(Z > \\frac{120 - \\mu}{\\sigma}\\right) = 0.15 \\implies \\frac{120 - \\mu}{\\sigma} = 1.03643 \\implies \\mu + 1.03643\\sigma = 120 \\quad \\text{--- (1)}$<br>
        2. $P(M < 80) = 0.10 \\implies P\\left(Z < \\frac{80 - \\mu}{\\sigma}\\right) = 0.10 \\implies \\frac{80 - \\mu}{\\sigma} = -1.28155 \\implies \\mu - 1.28155\\sigma = 80 \\quad \\text{--- (2)}$<br><br>
        Subtracting (2) from (1):<br>
        $$2.31798\\sigma = 40 \\implies \\sigma = 17.256 \\approx 17.3 \\text{ (3 s.f.)}$$<br>
        Substituting back into (1):<br>
        $$\\mu = 120 - 1.03643(17.256) = 102.115 \\approx 102 \\text{ (3 s.f.)}$$
      `
    },

    // -------------------- SKILL 6.3.3 --------------------
    {
      id: "6.3.3_T1_01",
      skillId: "6.3.3",
      tier: 1,
      ao: "AO1",
      source: "2024 ASRJC Prelim P2 Q7(a)",
      promptHtml: `
        <p>The masses, in grams, of packets of semolina flour follow the distribution $\\text{N}(225, 25^2)$.</p>
        <p>Find the probability that <strong>$4$ times the mass of a single packet</strong> of semolina flour is between $0.85\\text{ kg}$ and $1.05\\text{ kg}$, correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Probability $P(850 < 4X < 1050)$:",
          type: "text",
          accepted: ["0.624"],
          placeholder: "e.g. 0.624",
          hint: "Convert kg to grams (850 g to 1050 g) and note that Var(4X) = 4² Var(X).",
          traps: [
            {
              match: ["0.954"],
              msg: "Trap! 0.954 uses $\\text{Var}(X_1+X_2+X_3+X_4) = 4(25^2)$. Here we want $4X$ (4 times a single packet), so $\\text{Var}(4X) = 4^2(25^2) = 10000$!"
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $X \\sim \\text{N}(225, 25^2)$ be the mass, in grams, of one packet of semolina flour.<br>
        For $4X$:<br>
        $$E(4X) = 4(225) = 900, \\quad \\text{Var}(4X) = 4^2(25^2) = 10000 = 100^2$$<br>
        So $4X \\sim \\text{N}(900, 100^2)$. Converting $0.85\\text{ kg} = 850\\text{ g}$ and $1.05\\text{ kg} = 1050\\text{ g}$:<br>
        $$P(850 < 4X < 1050) = 0.62465 \\approx 0.624 \\text{ (3 s.f.)}$$
        <em>(Equivalently, $P(212.5 < X < 262.5) = 0.624$.)</em>
      `
    },
    {
      id: "6.3.3_T2_01",
      skillId: "6.3.3",
      tier: 2,
      ao: "AO2",
      source: "2025 EJC Prelim P2 Q10(b)",
      promptHtml: `
        <p>The apples used by a smoothie stall have masses, in grams, that follow the distribution $\\text{N}(100, 6^2)$.</p>
        <p>Before the apples can be blended, they are peeled and cored. This preparation process reduces the mass of each apple by $30\\%$. Find the probability that the mass of a randomly chosen apple, after preparation, is more than $78$ grams, correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Probability $P(0.7X > 78)$:",
          type: "text",
          accepted: ["0.0284"],
          placeholder: "e.g. 0.0284",
          hint: "Reducing mass by 30% multiplies the random variable by 0.7.",
          traps: [
            {
              match: ["0.00815", "0.00816"],
              msg: "Trap! When scaling by $0.7$, the standard deviation scales by $0.7$ (so $\\text{Var}(0.7X) = 0.7^2 \\times 6^2$, i.e. $\\sigma_{0.7X} = 4.2$), not left as $6$."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $X \\sim \\text{N}(100, 6^2)$ be the original mass of an apple. After a $30\\%$ reduction, the prepared mass is $0.7X$.<br>
        $$E(0.7X) = 0.7(100) = 70, \\quad \\text{Var}(0.7X) = 0.7^2(6^2) = 17.64 = 4.2^2$$<br>
        So $0.7X \\sim \\text{N}(70, 4.2^2)$. Using GC:<br>
        $$P(0.7X > 78) = 0.028408 \\approx 0.0284 \\text{ (3 s.f.)}$$
      `
    },
    {
      id: "6.3.3_T3_01",
      skillId: "6.3.3",
      tier: 3,
      ao: "AO2",
      source: "2025 RVHS Prelim P2 Q12(f)",
      promptHtml: `
        <p>A factory produces metal bars whose masses, in grams, follow the distribution $\\text{N}(20, 0.5^2)$.</p>
        <p>Each metal bar is placed inside a custom protective case during transportation. The mass of each protective case is modelled as $30\\%$ of the mass of the metal bar placed inside it.</p>
        <p>Let $T$ denote the total mass of $4$ randomly chosen metal bars together with their $4$ protective cases. Find $\\text{Var}(T)$, correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "$\\text{Var}(T) =$",
          type: "text",
          accepted: ["1.69"],
          placeholder: "e.g. 1.69",
          hint: "Each packaged bar has mass B + 0.3B = 1.3B, and T is the sum of 4 independent packaged bars.",
          traps: [
            {
              match: ["1.09"],
              msg: "Trap! The case mass is 30% of THAT specific bar ($1.3B_i$), not an independent variable. So $\\text{Var}(1.3B_i) = 1.3^2(0.5^2) = 0.4225$, and for 4 bars $\\text{Var}(T) = 4(0.4225) = 1.69$."
            },
            {
              match: ["6.76"],
              msg: "Trap! 6.76 is $\\text{Var}(4 \\times 1.3B) = 5.2^2(0.5^2)$. Here we sum 4 independent bars: $T = 1.3B_1 + 1.3B_2 + 1.3B_3 + 1.3B_4$."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $B_i \\sim \\text{N}(20, 0.5^2)$ be the mass of the $i$-th metal bar ($i = 1, 2, 3, 4$).<br>
        Since the protective case is $30\\%$ of the mass of its metal bar, the combined mass of the $i$-th bar and its case is $B_i + 0.3B_i = 1.3B_i$.<br>
        The total mass of $4$ independent bars with their cases is:<br>
        $$T = 1.3B_1 + 1.3B_2 + 1.3B_3 + 1.3B_4$$<br>
        Therefore:<br>
        $$\\text{Var}(T) = 4 \\times \\text{Var}(1.3B) = 4 \\times (1.3)^2 \\times (0.5)^2 = 4 \\times 1.69 \\times 0.25 = 1.69$$
      `
    },

    // -------------------- SKILL 6.3.4 --------------------
    {
      id: "6.3.4_T1_01",
      skillId: "6.3.4",
      tier: 1,
      ao: "AO1",
      source: "2025 ASRJC Prelim P2 Q9(a)",
      promptHtml: `
        <p>A toy designer creates cylindrical and cuboidal wooden blocks whose masses, in grams, follow independent normal distributions $\\text{N}(280, 6^2)$ and $\\text{N}(220, 5^2)$ respectively.</p>
        <p>Find the probability that the mass of a randomly selected cylindrical block exceeds the mass of a randomly selected cuboidal block by more than $65$ grams, correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Probability $P(C - B > 65)$:",
          type: "text",
          accepted: ["0.261"],
          placeholder: "e.g. 0.261",
          hint: "Remember: variances ADD even when subtracting independent random variables!",
          traps: [
            {
              match: ["0.0657", "0.0658"],
              msg: "Trap! Did you subtract the variances ($6^2 - 5^2 = 11$)? For independent variables, $\\text{Var}(C - B) = \\text{Var}(C) + \\text{Var}(B) = 6^2 + 5^2 = 61$!"
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $C \\sim \\text{N}(280, 6^2)$ and $B \\sim \\text{N}(220, 5^2)$ be the masses of a cylindrical and cuboidal block respectively.<br>
        Consider $D = C - B$:<br>
        $$E(C - B) = 280 - 220 = 60, \\quad \\text{Var}(C - B) = 6^2 + 5^2 = 61$$<br>
        So $C - B \\sim \\text{N}(60, 61)$. Using GC:<br>
        $$P(C - B > 65) = 0.26102 \\approx 0.261 \\text{ (3 s.f.)}$$
      `
    },
    {
      id: "6.3.4_T2_01",
      skillId: "6.3.4",
      tier: 2,
      ao: "AO2",
      source: "2025 MI Prelim P2 Q10(i)(b)",
      promptHtml: `
        <p>In a fruit shop, the masses, in kg, of apples and pears follow independent normal distributions $\\text{N}(0.2, 0.05^2)$ and $\\text{N}(0.3, 0.08^2)$ respectively.</p>
        <p>An apple and a pear are chosen at random. Find the probability that the mass of the apple is <strong>within $0.075\\text{ kg}$</strong> of the mass of the pear, correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Probability $P(|A - P| < 0.075)$:",
          type: "text",
          accepted: ["0.364"],
          placeholder: "e.g. 0.364",
          hint: "'Within 0.075 kg' means -0.075 < A - P < 0.075.",
          traps: [
            {
              match: ["0.397"],
              msg: "Trap! Check the variance of $A - P$: $\\text{Var}(A - P) = 0.05^2 + 0.08^2 = 0.0089$ (so $\\sigma = \\sqrt{0.0089}$)."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $A \\sim \\text{N}(0.2, 0.05^2)$ and $P \\sim \\text{N}(0.3, 0.08^2)$ be the masses of the apple and pear.<br>
        $$A - P \\sim \\text{N}(0.2 - 0.3, 0.05^2 + 0.08^2) = \\text{N}(-0.1, 0.0089)$$<br>
        We require $P(|A - P| < 0.075) = P(-0.075 < A - P < 0.075)$.<br>
        Using GC (<code>normalcdf(-0.075, 0.075, -0.1, √0.0089)</code>):<br>
        $$P(-0.075 < A - P < 0.075) = 0.36362 \\approx 0.364 \\text{ (3 s.f.)}$$
      `
    },
    {
      id: "6.3.4_T2_02",
      skillId: "6.3.4",
      tier: 2,
      ao: "AO2",
      source: "2025 DHS Prelim P2 Q10(e)",
      promptHtml: `
        <p>At a gym, the usage time $X$ (in minutes) of a paying member follows $\\text{N}(95, 9.53^2)$, while the usage time $W$ (in minutes) of a trial member follows $\\text{N}(85, 80)$. All usage times are independent.</p>
        <p>Find the probability that the total usage time spent by $2$ randomly chosen paying members <strong>differs from</strong> twice the time spent by a randomly chosen trial member by <strong>at least $15$ minutes</strong>, correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Probability $P(|X_1 + X_2 - 2W| \\ge 15)$:",
          type: "text",
          accepted: ["0.647", "0.648"],
          placeholder: "e.g. 0.647",
          hint: "Compute 1 - P(-15 < D < 15), noting Var(W) = 80 (already variance) and Var(2W) = 4 × 80.",
          traps: [
            {
              match: ["0.353", "0.352"],
              msg: "Trap! 0.353 is $P(|D| < 15)$. 'Differs by at least 15 minutes' means $P(|D| \\ge 15) = 1 - P(-15 < D < 15)$."
            },
            {
              match: ["0.996"],
              msg: "Trap! In $\\text{N}(85, 80)$, $80$ is already the variance $\\sigma^2$ (not $\\sigma$). So $\\text{Var}(2W) = 4(80) = 320$."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $D = X_1 + X_2 - 2W$.<br>
        $$E(D) = 2(95) - 2(85) = 20$$<br>
        $$\\text{Var}(D) = 2(9.5347^2) + 2^2(80) = 181.82 + 320 = 501.82$$<br>
        So $D \\sim \\text{N}(20, 501.82)$. We require $P(|D| \\ge 15) = 1 - P(-15 < D < 15)$:<br>
        $$P(|D| \\ge 15) = 1 - 0.3525 = 0.6475 \\approx 0.647 \\text{ (3 s.f.)}$$
      `
    },
    {
      id: "6.3.4_T3_01",
      skillId: "6.3.4",
      tier: 3,
      ao: "AO2",
      source: "2025 YIJC Prelim P2 Q9(d)",
      promptHtml: `
        <p>A confectionery bakes donuts with masses (in grams) following $\\text{N}(80, 10^2)$ and buns with masses (in grams) following $\\text{N}(70, 6^2)$, independently.</p>
        <p>A chocolate topping increases the mass of each donut by $10\\%$ and the mass of each bun by $20\\%$. Find the probability that the total mass, with chocolate topping, of $3$ randomly chosen donuts and $5$ randomly chosen buns exceeds $700$ grams, correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Probability $P(T > 700)$:",
          type: "text",
          accepted: ["0.261"],
          placeholder: "e.g. 0.261",
          hint: "T = 1.1(D₁ + D₂ + D₃) + 1.2(B₁ + ... + B₅).",
          traps: [
            {
              match: ["0.00018", "0.000176"],
              msg: "Trap! Did you forget to apply the 10% and 20% chocolate topping increases?"
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $D \\sim \\text{N}(80, 10^2)$ and $B \\sim \\text{N}(70, 6^2)$.<br>
        With chocolate topping, each donut has mass $1.1D$ and each bun has mass $1.2B$.<br>
        Let $T = 1.1(D_1 + D_2 + D_3) + 1.2(B_1 + B_2 + B_3 + B_4 + B_5)$:<br>
        $$E(T) = 1.1(3)(80) + 1.2(5)(70) = 264 + 420 = 684$$<br>
        $$\\text{Var}(T) = 1.1^2(3)(10^2) + 1.2^2(5)(6^2) = 363 + 259.2 = 622.2$$<br>
        So $T \\sim \\text{N}(684, 622.2)$. Using GC:<br>
        $$P(T > 700) = 0.26063 \\approx 0.261 \\text{ (3 s.f.)}$$
      `
    },

    // -------------------- SKILL 6.3.5 --------------------
    {
      id: "6.3.5_T1_01",
      skillId: "6.3.5",
      tier: 1,
      ao: "AO2",
      source: "2025 EJC Prelim P2 Q10(d)",
      promptHtml: `
        <p>A drinks stall sells Signature smoothies whose masses, in grams, follow the distribution $\\text{N}(348, 12.16^2)$.</p>
        <p>A teacher purchases $25$ Signature smoothies for her form class. Find the probability that <strong>at least $20$</strong> of the Signature smoothies have masses between $330$ and $360$ grams, correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Probability $P(Y \\ge 20)$:",
          type: "text",
          accepted: ["0.677"],
          placeholder: "e.g. 0.677",
          hint: "First find p = P(330 < X < 360) to 5 s.f., then model Y ~ B(25, p).",
          traps: [
            {
              match: ["0.193"],
              msg: "Trap! 0.193 is $P(Y = 20)$. 'At least 20' means $P(Y \\ge 20) = 1 - P(Y \\le 19)$."
            },
            {
              match: ["0.484"],
              msg: "Trap! 0.484 is $P(Y > 20) = 1 - P(Y \\le 20)$. 'At least 20' includes $20$: $P(Y \\ge 20) = 1 - P(Y \\le 19)$."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $X \\sim \\text{N}(348, 12.16^2)$ be the mass of a Signature smoothie.<br>
        $$p = P(330 < X < 360) = 0.76878 \\text{ (5 s.f.)}$$<br>
        Let $Y$ be the number of smoothies out of $25$ with mass between $330\\text{ g}$ and $360\\text{ g}$. Then $Y \\sim \\text{B}(25, 0.76878)$.<br>
        $$P(Y \\ge 20) = 1 - P(Y \\le 19) = 1 - 0.32346 = 0.67654 \\approx 0.677 \\text{ (3 s.f.)}$$
      `
    },
    {
      id: "6.3.5_T2_01",
      skillId: "6.3.5",
      tier: 2,
      ao: "AO2",
      source: "2024 HCI Prelim P2 Q9(c)",
      promptHtml: `
        <p>A ceramic shop makes circular cups with outer rim diameters $S \\sim \\text{N}(82.5, 1.10^2)$ (in mm) and circular covers with diameters $C \\sim \\text{N}(83, 1.5^2)$ (in mm), independently.</p>
        <p>A cover is considered <strong>well-fitted</strong> over a cup if the diameter of the cover is larger than that of the cup by <strong>not more than $2\\text{ mm}$</strong> (i.e., $0 < C - S \\le 2$).</p>
        <p>Given that a randomly chosen cover is well-fitted over a randomly chosen cup, find the conditional probability that the diameter of the cover is larger than that of the cup by more than $1.5\\text{ mm}$, correct to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Conditional probability:",
          type: "text",
          accepted: ["0.216"],
          placeholder: "e.g. 0.216",
          hint: "Evaluate P(1.5 < C - S ≤ 2) / P(0 < C - S ≤ 2).",
          traps: [
            {
              match: ["0.0856"],
              msg: "Trap! 0.0856 is the unconditional numerator $P(1.5 < C - S \\le 2)$. Divide by $P(0 < C - S \\le 2) = 0.39606$!"
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $D = C - S$. Then $D \\sim \\text{N}(83 - 82.5, 1.5^2 + 1.10^2) = \\text{N}(0.5, 3.46)$.<br>
        We require:<br>
        $$P(D > 1.5 \\mid 0 < D \\le 2) = \\frac{P(1.5 < D \\le 2)}{P(0 < D \\le 2)}$$<br>
        Using GC with $D \\sim \\text{N}(0.5, 3.46)$:<br>
        $$P(1.5 < D \\le 2) = 0.085566, \\quad P(0 < D \\le 2) = 0.39606$$<br>
        $$\\text{Required probability} = \\frac{0.085566}{0.39606} = 0.21604 \\approx 0.216 \\text{ (3 s.f.)}$$
      `
    },
    {
      id: "6.3.5_T3_01",
      skillId: "6.3.5",
      tier: 3,
      ao: "AO2",
      source: "2025 RI Prelim P2 Q7(c)",
      promptHtml: `
        <p>A snack company produces regular packets of Rays with mass $R \\sim \\text{N}(100, 3^2)$ (in grams) and regular packets of Luffles with mass $L \\sim \\text{N}(120, 16)$ (in grams). All packet masses are independent.</p>
        <p>The company launches a Mega Jumbo Pack consisting of $(24 - n)$ regular packets of Rays and $n$ regular packets of Luffles. Given that the probability of the mass of a Mega Jumbo Pack exceeding $20$ times the mass of a regular packet of Luffles by more than $500\\text{ g}$ is at least $0.1$, find the <strong>minimum integer value of $n$</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Minimum integer value of $n$:",
          type: "text",
          accepted: ["20"],
          placeholder: "e.g. 20",
          hint: "Express E(W) and Var(W) in terms of n for W = Pack - 20L, then use GC table/graph.",
          traps: [
            {
              match: ["19"],
              msg: "Check $n = 19$: for $n = 19$, $P(W > 500) = 0.0958 < 0.1$. Thus minimum integer $n = 20$."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $W$ be the difference between the Mega Jumbo Pack and $20$ times a regular packet of Luffles:<br>
        $$W = (R_1 + \\dots + R_{24-n}) + (L_1 + \\dots + L_n) - 20L$$<br>
        $$E(W) = 100(24 - n) + 120n - 20(120) = 20n$$<br>
        $$\\text{Var}(W) = 9(24 - n) + 16n + 20^2(16) = 7n + 6616$$<br>
        So $W \\sim \\text{N}(20n, 7n + 6616)$, and we need $P(W > 500) \\ge 0.1$.<br>
        Using GC table/graph for $Y_1 = \\text{normalcdf}(500, 10^{99}, 20X, \\sqrt{7X + 6616})$:<br>
        • When $n = 19$: $P(W > 500) = 0.0958 < 0.1$<br>
        • When $n = 20$: $P(W > 500) = 0.1112 \\ge 0.1$<br><br>
        Hence the minimum integer value of $n$ is $20$.
      `
    },
    {
      id: "6.3.5_T3_02",
      skillId: "6.3.5",
      tier: 3,
      ao: "AO2",
      source: "2025 TJC Prelim P2 Q8(d)",
      promptHtml: `
        <p>An examination consists of a written paper with marks $W \\sim \\text{N}(62, 13.983^2)$ and an independent lab-based practical with marks $L \\sim \\text{N}(56, 12^2)$. The overall mark is $0.6W + 0.4L$.</p>
        <p>Find the <strong>smallest integer value of $n$</strong> such that the probability that the mean overall mark of $n$ randomly chosen candidates being at least $58$ is at least $0.95$.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Smallest integer value of $n$:",
          type: "text",
          accepted: ["99"],
          placeholder: "e.g. 99",
          hint: "First find the distribution of overall mark M = 0.6W + 0.4L, then M̄ ~ N(μ_M, σ_M² / n).",
          traps: [
            {
              match: ["98"],
              msg: "Check rounding: $n \\ge 98.48$, so the smallest integer $n$ is $99$."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Let $M = 0.6W + 0.4L$ be the overall mark of a candidate:<br>
        $$E(M) = 0.6(62) + 0.4(56) = 59.6$$<br>
        $$\\text{Var}(M) = 0.6^2(13.983^2) + 0.4^2(12^2) = 70.3887 + 23.04 = 93.4287$$<br>
        For $n$ randomly chosen candidates, the sample mean $\\overline{M} \\sim \\text{N}\\left(59.6, \\frac{93.4287}{n}\\right)$.<br>
        We require $P(\\overline{M} \\ge 58) \\ge 0.95$:<br>
        $$P\\left(Z \\ge \\frac{58 - 59.6}{\\sqrt{93.4287 / n}}\\right) \\ge 0.95 \\implies \\frac{-1.6\\sqrt{n}}{\\sqrt{93.4287}} \\le -1.64485$$<br>
        $$\\sqrt{n} \\ge \\frac{1.64485 \\times \\sqrt{93.4287}}{1.6} = 9.9237 \\implies n \\ge 98.48$$<br>
        Hence the smallest integer value of $n$ is $99$.
      `
    }
  ]
};
```[cite: 26, 28, 32]

---

### How to Test Immediately
1. Save the file above as `questions/topic_6_3.js`.
2. Open `question_bank.html?topic=6.3` (or choose **6.3 Normal Distribution** from the top dropdown menu).
3. All 5 micro-skills (`6.3.1` through `6.3.5`) and 16 graded prelim questions—with exact trap diagnostics and worked LaTeX solutions—will load right away.
