// ============================================================================
// TOPIC 6.3: NORMAL DISTRIBUTION
// ============================================================================
window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["6.3"] = {
  topicId: "6.3",
  topicTitle: "Topic 6.3 Normal Distribution",
  skills: [
    {
      id: "6.3.1",
      title: "Standardisation, Symmetry & Finding Unknown Parameters",
      desc: "Using $Z = \\frac{X - \\mu}{\\sigma}$, normal curve symmetry $P(X > 2\\mu - k) = P(X < k)$, and solving simultaneous $z$-equations for unknown $\\mu$ and $\\sigma$.",
      prereq: null,
      interactiveLink: "interactives/6_3_lesson1.html",
      interactiveLabel: "Open Lesson 1: Normal Bell Curve & Standardisation Lab"
    },
    {
      id: "6.3.2",
      title: "Linear Combinations of Independent Normal Variables",
      desc: "Computing $aX + bY + c \\sim N(a\\mu_X + b\\mu_Y + c,\\; a^2\\sigma_X^2 + b^2\\sigma_Y^2)$ and carefully distinguishing $nX$ (scaled single observation) from $X_1 + X_2 + \\dots + X_n$ (sum of $n$ independent observations).",
      prereq: "6.3.1",
      interactiveLink: "interactives/6_3_lesson2.html",
      interactiveLabel: "Open Lesson 2: Linear Combinations & Variance Explorer"
    },
    {
      id: "6.3.3",
      title: "Normal Distribution Combined with Binomial & Conditional Probability",
      desc: "Multi-stage problems where normal probabilities feed into $B(n, p)$, negative binomial trials, or conditional probability $P(A \\mid B)$.",
      prereq: "6.3.2",
      interactiveLink: "interactives/6_3_lesson3.html",
      interactiveLabel: "Open Lesson 3: Normal-to-Binomial & Conditional Simulator"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 6.3.1: STANDARDISATION, SYMMETRY & UNKNOWN PARAMETERS
    // =========================================================================
    {
      id: "VJC-2025-P2-Q9",
      skillId: "6.3.1",
      source: "VJC Prelim 2025 P2 Q9",
      tier: 1,
      ao: "AO1",
      promptHtml: `The random variable $X$ has distribution $N(\\mu, \\sigma^2)$.<br>(a) Given that $P(X > k) = 0.45$, find the value of $P(X > 2\\mu - k)$.<br>(b) It is given instead that $\\mu = 4$ and $P(1 < X < 4) = 0.2475$. Find the value of $\\sigma$ (to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(X > 2\\mu - k) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "By symmetry about μ, 2μ - k and k are equidistant on opposite sides of μ",
          symbols: [],
          accepted: ["0.55", "11/20"],
          traps: [
            {
              match: ["0.45"],
              msg: "Symmetry Trap: $P(X < 2\\mu - k) = P(X > k) = 0.45$, so $P(X > 2\\mu - k) = 1 - 0.45 = 0.55$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) $\\sigma =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Since P(X < 4) = 0.5, P(X < 1) = 0.5 - 0.2475 = 0.2525",
          symbols: [],
          accepted: ["4.50", "4.5"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> By symmetry about $\\mu$, $P(X < 2\\mu - k) = P(X > k) = 0.45$, so $P(X > 2\\mu - k) = 1 - 0.45 = 0.55$.<br><strong>(b)</strong> Since $\\mu = 4$, $P(X < 1) = 0.5 - 0.2475 = 0.2525$. Standardising gives $\\frac{1 - 4}{\\sigma} = \\Phi^{-1}(0.2525) \\approx -0.66664 \\Rightarrow \\sigma \\approx 4.50$.`
    },
    {
      id: "MI-2025-P2-Q6i",
      skillId: "6.3.1",
      source: "MI Prelim 2025 P2 Q6(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The waiting times for customers to get their pastries from a popular bakery are modelled by a normal distribution with mean $\\mu$ minutes and standard deviation $\\sigma$ minutes. On average, $10\\%$ of customers wait for more than $25$ minutes and $10\\%$ of customers wait for less than $5$ minutes.<br>Find the values of $\\mu$ and $\\sigma$, leaving your answers to the nearest minute.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\mu =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Use symmetry of the 10% left tail (< 5) and 10% right tail (> 25)",
          symbols: [],
          accepted: ["15"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\sigma =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Solve (25 - 15)/σ = Φ⁻¹(0.90) ≈ 1.2816",
          symbols: [],
          accepted: ["8"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> By symmetry, $\\mu = \\frac{5 + 25}{2} = 15$.<br><strong>(b)</strong> $\\frac{25 - 15}{\\sigma} = \\Phi^{-1}(0.90) = 1.28155 \\Rightarrow \\sigma = \\frac{10}{1.28155} \\approx 7.80 \\approx 8$ minutes.`
    },
    {
      id: "NYJC-2025-P2-Q11a",
      skillId: "6.3.1",
      source: "NYJC Prelim 2025 P2 Q11(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A machine grades apples according to their normally distributed mass $X \\sim N(\\mu, \\sigma^2)$ in grams. Apples exceeding $120\\text{ g}$ are "large" ($15\\%$) and apples less than $80\\text{ g}$ are "small" ($10\\%$).<br>Find $\\mu$ and $\\sigma$, giving your answers to 3 significant figures.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\mu =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Set up two standardised equations using Φ⁻¹(0.85) and Φ⁻¹(0.10)",
          symbols: [],
          accepted: ["102"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\sigma =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Eliminate μ from 120 - μ = 1.0364σ and 80 - μ = -1.2816σ",
          symbols: [],
          accepted: ["17.3"],
          traps: []
        }
      ],
      solutionHtml: `From $P(X > 120) = 0.15 \\Rightarrow \\frac{120 - \\mu}{\\sigma} = 1.03643$ and $P(X < 80) = 0.10 \\Rightarrow \\frac{80 - \\mu}{\\sigma} = -1.28155$.<br>Subtracting gives $40 = 2.31798\\sigma \\Rightarrow \\sigma \\approx 17.256 \\approx 17.3$, and $\\mu = 120 - 1.03643(17.256) \\approx 102.1 \\approx 102$.`
    },
    {
      id: "RI-2025-P2-Q7a",
      skillId: "6.3.1",
      source: "RI Prelim 2025 P2 Q7(a)",
      tier: 2,
      ao: "AO2",
      promptHtml: `The mass, in grams, of a regular packet of Rays potato chips follows $N(100, \\sigma^2)$ where $\\sigma > 0$.<br>If the probability of the mass of a randomly chosen packet of Rays not exceeding $(100 - \\sigma^2)$ grams is less than $0.2$, find the possible range of values of $\\sigma$ (to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "Range of $\\sigma$:",
          type: "text",
          placeholder: "Enter inequality e.g. σ>0.842",
          hint: "Standardise (100 - σ² - 100)/σ = -σ < Φ⁻¹(0.20)",
          symbols: ["σ", ">", "<"],
          accepted: ["σ>0.842", "s>0.842"],
          traps: [
            {
              match: ["σ<0.842", "0<σ<0.842"],
              msg: "Inequality Flip Trap: Standardising gives $P(Z \\le -\\sigma) < 0.2 \\Rightarrow -\\sigma < -0.84162 \\Rightarrow \\sigma > 0.842$."
            }
          ]
        }
      ],
      solutionHtml: `$P(X \\le 100 - \\sigma^2) < 0.2 \\Rightarrow P\\left(Z \\le \\frac{(100 - \\sigma^2) - 100}{\\sigma}\\right) < 0.2 \\Rightarrow P(Z \\le -\\sigma) < 0.2$.<br>Hence $-\\sigma < \\Phi^{-1}(0.2) = -0.84162 \\Rightarrow \\sigma > 0.842$.`
    },
    {
      id: "HCI-2024-P2-Q9a",
      skillId: "6.3.1",
      source: "HCI Prelim 2024 P2 Q9(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The diameters $S$ (in mm) of the outer circumferences of ceramic cup rims follow $N(\\mu, \\sigma^2)$. It is given that $P(S < 80.5) = P(S > 84.5)$ and $P(S > 85) = 0.0115$.<br>Find the exact value of $\\mu$ and the value of $\\sigma$ (to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\mu =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Use symmetry of P(S < 80.5) = P(S > 84.5)",
          symbols: [],
          accepted: ["82.5", "165/2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\sigma =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Standardise S = 85 with P(Z > z) = 0.0115",
          symbols: [],
          accepted: ["1.10", "1.1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> By symmetry, $\\mu = \\frac{80.5 + 84.5}{2} = 82.5$.<br><strong>(b)</strong> $P(S > 85) = 0.0115 \\Rightarrow \\frac{85 - 82.5}{\\sigma} = \\Phi^{-1}(0.9885) = 2.2734 \\Rightarrow \\sigma = \\frac{2.5}{2.2734} \\approx 1.10$.`
    },

    // =========================================================================
    // SKILL 6.3.2: LINEAR COMBINATIONS OF INDEPENDENT NORMAL VARIABLES
    // =========================================================================
    {
      id: "ASRJC-2025-P2-Q9ab",
      skillId: "6.3.2",
      source: "ASRJC Prelim 2025 P2 Q9(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Cylindrical wooden blocks have masses $X \\sim N(280, 6^2)$ grams and cuboidal blocks have masses $Y \\sim N(220, 5^2)$ grams, independently.<br>(a) Find the probability (to 3 significant figures) that the mass of a randomly selected cylindrical block exceeds that of a randomly selected cuboidal block by more than $65\\text{ g}$.<br>(b) Find $M$ (to the nearest integer) if $P(2X + 3Y < M) = 0.355$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(X - Y > 65) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "X - Y ~ N(280 - 220, 6² + 5²)",
          symbols: [],
          accepted: ["0.261"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $M =$",
          type: "text",
          placeholder: "Enter nearest integer",
          hint: "2X + 3Y ~ N(2(280) + 3(220), 2²(6²) + 3²(5²))",
          symbols: [],
          accepted: ["1213"],
          traps: [
            {
              match: ["1215"],
              msg: "Variance Scaling Trap: $\\text{Var}(2X + 3Y) = 2^2(36) + 3^2(25) = 144 + 225 = 369$, NOT $2(36) + 3(25)$!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $X - Y \\sim N(60, 6^2 + 5^2) = N(60, 61)$, so $P(X - Y > 65) \\approx 0.261$.<br><strong>(b)</strong> $2X + 3Y \\sim N(1220, 4(36) + 9(25)) = N(1220, 369)$. Using $\\text{invNorm}(0.355, 1220, \\sqrt{369}) \\approx 1212.86 \\approx 1213$.`
    },
    {
      id: "MI-2025-P2-Q10ib",
      skillId: "6.3.2",
      source: "MI Prelim 2025 P2 Q10(i)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The masses (in kg) of apples and pears have independent distributions $A \\sim N(0.2, 0.05^2)$ and $P \\sim N(0.3, 0.08^2)$.<br>Find the probability (to 3 significant figures) that the mass of a randomly chosen apple is within $0.075\\text{ kg}$ of the mass of a randomly chosen pear.`,
      parts: [
        {
          id: "p1",
          label: "$P(|A - P| < 0.075) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Compute P(-0.075 < A - P < 0.075) where A - P ~ N(-0.1, 0.05² + 0.08²)",
          symbols: [],
          accepted: ["0.364"],
          traps: []
        }
      ],
      solutionHtml: `$A - P \\sim N(0.2 - 0.3,\\; 0.05^2 + 0.08^2) = N(-0.1, 0.0089)$.<br>$P(|A - P| < 0.075) = P(-0.075 < A - P < 0.075) \\approx 0.364$.`
    },
    {
      id: "DHS-2025-P2-Q10e",
      skillId: "6.3.2",
      source: "DHS Prelim 2025 P2 Q10(e)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Paying members' gym usage times follow $X \\sim N(95, 9.53^2)$ minutes, and trial members' usage times follow $W \\sim N(85, 80)$ minutes (note: variance $= 80$).<br>Find the probability (to 3 significant figures) that the total usage time spent by <strong>two randomly chosen paying members</strong> differs from <strong>twice the time spent by a randomly chosen trial member</strong> by at least $15$ minutes.`,
      parts: [
        {
          id: "p1",
          label: "$P(|(X_1 + X_2) - 2W| \\ge 15) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Var(X₁ + X₂ - 2W) = Var(X₁) + Var(X₂) + 4Var(W) = 2(9.53²) + 4(80)",
          symbols: [],
          accepted: ["0.647"],
          traps: [
            {
              match: ["0.692"],
              msg: "Sum vs Multiple Trap: $(X_1 + X_2)$ has variance $2(9.53^2)$, whereas $2W$ has variance $2^2(80) = 320$!"
            }
          ]
        }
      ],
      solutionHtml: `Let $D = (X_1 + X_2) - 2W$. Then $E(D) = 2(95) - 2(85) = 20$ and $\\text{Var}(D) = 2(9.53^2) + 4(80) = 501.6418$.<br>$P(|D| \\ge 15) = 1 - P(-15 < D < 15) \\approx 1 - 0.3526 = 0.647$.`
    },
    {
      id: "HCI-2025-P2-Q10cd",
      skillId: "6.3.2",
      source: "HCI Prelim 2025 P2 Q10(c)(d)",
      tier: 2,
      ao: "AO2",
      promptHtml: `Wait times at a burger shop on three independent occasions are $W_1, W_2, W_3 \\sim N(5, 1^2)$ minutes, and $\\overline{W} = \\frac{W_1 + W_2 + W_3}{3}$.<br>Find the probability (to 3 significant figures) that the mean wait time $\\overline{W}$ is within $1$ minute of the wait time on the first occasion $W_1$.`,
      parts: [
        {
          id: "p1",
          label: "$P(|\\overline{W} - W_1| < 1) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Simplify W̄ - W₁ = (W₂ + W₃ - 2W₁)/3 BEFORE computing its variance!",
          symbols: [],
          accepted: ["0.779"],
          traps: [
            {
              match: ["0.651"],
              msg: "Dependence Trap: $\\overline{W}$ and $W_1$ are NOT independent because $W_1$ appears inside $\\overline{W}$! Rewrite $\\overline{W} - W_1 = \\frac{1}{3}W_2 + \\frac{1}{3}W_3 - \\frac{2}{3}W_1$ so the variables are independent, giving variance $\\frac{1 + 1 + 4}{9} = \\frac{2}{3}$."
            }
          ]
        }
      ],
      solutionHtml: `Rewrite $\\overline{W} - W_1 = \\frac{W_1 + W_2 + W_3}{3} - W_1 = \\frac{1}{3}W_2 + \\frac{1}{3}W_3 - \\frac{2}{3}W_1$.<br>Since $W_1, W_2, W_3$ are independent, $\\overline{W} - W_1 \\sim N\\left(0,\\; \\frac{1}{9}(1) + \\frac{1}{9}(1) + \\frac{4}{9}(1)\\right) = N\\left(0, \\frac{2}{3}\\right)$.<br>Hence $P(|\\overline{W} - W_1| < 1) = P\\left(-1 < \\overline{W} - W_1 < 1\\right) \\approx 0.779$.`
    },
    {
      id: "RI-2025-P2-Q7c",
      skillId: "6.3.2",
      source: "RI Prelim 2025 P2 Q7(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Regular packets of Rays have mass $R \\sim N(100, 3^2)$ grams and regular packets of Luffles have mass $L \\sim N(120, 16)$ grams.<br>A Mega Jumbo Pack consists of $(24 - n)$ regular packets of Rays and $n$ regular packets of Luffles. Given that the probability of the mass of a Mega Jumbo Pack exceeding $20$ times the mass of a regular packet of Luffles by more than $500\\text{ g}$ is at least $0.1$, find the <strong>minimum integer value</strong> of $n$.`,
      parts: [
        {
          id: "p1",
          label: "Minimum integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Let D = sum of (24 - n) Rays + sum of n Luffles - 20L*; note 20L* has variance 400 × 16 = 6400",
          symbols: [],
          accepted: ["20"],
          traps: []
        }
      ],
      solutionHtml: `Let $M$ be the Mega Jumbo Pack mass and $L^*$ be a separate Luffles packet. Define $D = M - 20L^*$.<br>$E(D) = 100(24 - n) + 120n - 20(120) = 20n$.<br>$\\text{Var}(D) = 9(24 - n) + 16n + 20^2(16) = 6616 + 7n$.<br>We require $P(D > 500) \\ge 0.1 \\Rightarrow \\frac{500 - 20n}{\\sqrt{6616 + 7n}} \\le \\Phi^{-1}(0.9) = 1.28155$. Testing $n = 19$ gives $P = 0.072 < 0.1$, and $n = 20$ gives $P = 0.111 \\ge 0.1$, so minimum $n = 20$.`
    },

    // =========================================================================
    // SKILL 6.3.3: NORMAL COMBINED WITH BINOMIAL & CONDITIONAL PROBABILITY
    // =========================================================================
    {
      id: "EJC-2025-P2-Q10d",
      skillId: "6.3.3",
      source: "EJC Prelim 2025 P2 Q10(d)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A stall's Signature smoothie uses $2$ prepared apples (each $0.7A$ where $A \\sim N(100, 6^2)$), $1$ banana ($B \\sim N(130, 8^2)$), $12$ blackcurrants (each $C \\sim N(2.5, 0.6^2)$), and $50\\text{ g}$ of milk, giving total mass $T \\sim N(350, 10.179^2)$ grams.<br>A teacher purchases $25$ Signature smoothies. Find the probability (to 3 significant figures) that <strong>at least $20$</strong> of them have masses between $330\\text{ g}$ and $360\\text{ g}$.`,
      parts: [
        {
          id: "p1",
          label: "Probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "First find p = P(330 < T < 360), then evaluate P(Y ≥ 20) for Y ~ B(25, p)",
          symbols: [],
          accepted: ["0.677"],
          traps: []
        }
      ],
      solutionHtml: `First, $p = P(330 < T < 360) \\approx 0.81239$.<br>Let $Y \\sim B(25, 0.81239)$. Then $P(Y \\ge 20) = 1 - P(Y \\le 19) \\approx 0.677$.`
    },
    {
      id: "DHS-2025-P2-Q10c",
      skillId: "6.3.3",
      source: "DHS Prelim 2025 P2 Q10(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `At a gym, $30\\%$ of paying members adhere to the $90$-minute usage guideline.<br>Ten paying members are randomly chosen one by one. Find the probability (to 3 significant figures) that the <strong>$9$th paying member</strong> is the <strong>$3$rd and last one</strong> among the $10$ who adheres to the guideline.`,
      parts: [
        {
          id: "p1",
          label: "Probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "First 8 members: 2 adhere (B(8, 0.3)); 9th member adheres (0.3); 10th member does NOT adhere (0.7)",
          symbols: [],
          accepted: ["0.0623"],
          traps: [
            {
              match: ["0.0890"],
              msg: "10th Member Trap: Because the $9$th member is the <strong>3rd and last</strong> among the $10$ chosen, the $10$th member MUST fail to adhere ($\\times 0.7$): $\\binom{8}{2}(0.3)^2(0.7)^6 \\times 0.3 \\times 0.7 \\approx 0.0623$."
            }
          ]
        }
      ],
      solutionHtml: `Among the first $8$ members, $2$ adhere: $\\binom{8}{2}(0.3)^2(0.7)^6$. The $9$th adheres ($0.3$) and the $10$th does not ($0.7$):<br>$P = \\binom{8}{2}(0.3)^3(0.7)^7 \\approx 0.0623$.`
    },
    {
      id: "HCI-2025-P2-Q10e",
      skillId: "6.3.3",
      source: "HCI Prelim 2025 P2 Q10(e)",
      tier: 2,
      ao: "AO2",
      promptHtml: `At a burger shop, counter wait time is $W \\sim N(5, 1^2)$ minutes. On one occasion, a customer goes to the restroom immediately after ordering; restroom time is $T \\sim N(7, 1.5^2)$ minutes, independent of $W$.<br>Given that the burger is <strong>not ready</strong> when the customer leaves the restroom, find the probability (to 3 significant figures) that the customer will wait <strong>more than $3$ minutes</strong> after leaving the restroom.`,
      parts: [
        {
          id: "p1",
          label: "Conditional probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Compute P(W - T > 3 | W - T > 0) = P(W - T > 3) / P(W - T > 0)",
          symbols: [],
          accepted: ["0.0208"],
          traps: []
        }
      ],
      solutionHtml: `Let $D = W - T \\sim N(5 - 7,\\; 1^2 + 1.5^2) = N(-2, 3.25)$.<br>$P(D > 3 \\mid D > 0) = \\frac{P(D > 3)}{P(D > 0)} = \\frac{0.002771}{0.13363} \\approx 0.0208$.`
    },
    {
      id: "HCI-2024-P2-Q9bc",
      skillId: "6.3.3",
      source: "HCI Prelim 2024 P2 Q9(b)(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Ceramic cup rim diameters follow $S \\sim N(82.5, 1.10^2)$ mm and circular cover diameters follow $C \\sim N(83, 1.5^2)$ mm, independently. A cover is "well-fitted" if $0 < C - S \\le 2$.<br>Given that a randomly chosen cover is well-fitted over a cup, find the probability (to 3 significant figures) that the diameter of the cover is larger than that of the cup by <strong>more than $1.5\\text{ mm}$</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Conditional probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Compute P(1.5 < C - S ≤ 2) / P(0 < C - S ≤ 2) where C - S ~ N(0.5, 1.5² + 1.10²)",
          symbols: [],
          accepted: ["0.216"],
          traps: []
        }
      ],
      solutionHtml: `$C - S \\sim N(83 - 82.5,\\; 1.5^2 + 1.10^2) = N(0.5, 3.46)$.<br>$P(1.5 < C - S \\le 2 \\mid 0 < C - S \\le 2) = \\frac{P(1.5 < C - S \\le 2)}{P(0 < C - S \\le 2)} = \\frac{0.08538}{0.39557} \\approx 0.216$.`
    },
    {
      id: "RVHS-2024-P2-Q11d",
      skillId: "6.3.3",
      source: "RVHS Prelim 2024 P2 Q11(d)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Belt hole diameters follow $H \\sim N(4.5, 0.2^2)$ mm and buckle prong diameters follow $P \\sim N(4.3, 0.1^2)$ mm. A prong fits a hole cleanly without alteration if $-0.2 \\le H - P \\le 0.3$.<br>A complete belt set consists of <strong>$1$ randomly chosen buckle</strong> and a belt with <strong>$5$ independently punctured holes</strong>. Find the probability (to 3 significant figures) that the prong fits cleanly into <strong>all $5$ holes</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "First find p = P(-0.2 ≤ H - P ≤ 0.3) for a single hole, then raise p⁵ (since each hole is independent, or check exact phrasing)",
          symbols: [],
          accepted: ["0.104"],
          traps: []
        }
      ],
      solutionHtml: `For a single hole, $H - P \\sim N(0.2, 0.2^2 + 0.1^2) = N(0.2, 0.05)$, so $p = P(-0.2 \\le H - P \\le 0.3) \\approx 0.63585$.<br>For all $5$ holes to fit cleanly, $P = p^5 = (0.63585)^5 \\approx 0.104$.`
    }
  ]
};


// ============================================================================
// TOPIC 6.4: SAMPLING
// ============================================================================
window.TOPIC_BANKS["6.4"] = {
  topicId: "6.4",
  topicTitle: "Topic 6.4 Sampling",
  skills: [
    {
      id: "6.4.1",
      title: "Random Sampling Concepts & Unbiased Point Estimates",
      desc: "Defining random samples in context (equal probability & independence) and computing unbiased estimates $\\bar{x} = \\frac{\\sum x}{n}$ and $s^2 = \\frac{1}{n-1}\\left(\\sum x^2 - \\frac{(\\sum x)^2}{n}\\right)$ (including coded data $x - a$).",
      prereq: null,
      interactiveLink: "interactives/6_4_lesson1.html",
      interactiveLabel: "Open Lesson 1: Sampling Bias & Unbiased Variance Lab"
    },
    {
      id: "6.4.2",
      title: "Distribution of Sample Mean & Central Limit Theorem (CLT)",
      desc: "Applying $\\bar{X} \\sim N\\left(\\mu, \\frac{\\sigma^2}{n}\\right)$ exactly when $X$ is normal, or approximately via Central Limit Theorem when $n$ is large ($n \\ge 30$), and finding minimum sample size $n$.",
      prereq: "6.4.1",
      interactiveLink: "interactives/6_4_lesson2.html",
      interactiveLabel: "Open Lesson 2: Central Limit Theorem Simulator"
    },
    {
      id: "6.4.3",
      title: "Linear Combinations of Sample Means & Sample Sums",
      desc: "Comparing $\\bar{X} - \\bar{Y}$, combining sample means with individual observations, and applying CLT to sample totals $\\sum_{i=1}^n X_i \\approx N(n\\mu, n\\sigma^2)$.",
      prereq: "6.4.2",
      interactiveLink: "interactives/6_4_lesson3.html",
      interactiveLabel: "Open Lesson 3: Sample Mean vs Sample Sum Explorer"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 6.4.1: RANDOM SAMPLING CONCEPTS & UNBIASED POINT ESTIMATES
    // =========================================================================
    {
      id: "ASRJC-2025-P2-Q12ab",
      skillId: "6.4.1",
      source: "ASRJC Prelim 2025 P2 Q12(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `During a quality control inspection, a production manager selects a random sample of $40$ bags of flour filled by machine A. The masses, $x\\text{ kg}$, of these $40$ bags are summarised as:<br>$$\\sum x = 60.32, \\qquad \\sum x^2 = 90.993$$<br>(a) Find the unbiased estimates of the population mean $\\mu$ and population variance $\\sigma^2$ (to 3 significant figures).<br>(b) What does it mean for the sample of $40$ bags to be a <strong>random sample</strong> in this context?`,
      parts: [
        {
          id: "p1",
          label: "(a) Unbiased estimate of $\\mu =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "x̄ = Σx / 40",
          symbols: [],
          accepted: ["1.508"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Unbiased estimate of $\\sigma^2 =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Divide by n - 1 = 39, NOT n = 40!",
          symbols: [],
          accepted: ["0.000781", "7.81e-4"],
          traps: [
            {
              match: ["0.000761"],
              msg: "Bessel's Correction Trap: $0.000761$ divides by $n = 40$ (biased sample variance). For an <strong>unbiased estimate</strong> $s^2$, divide by $n - 1 = 39$!"
            }
          ]
        },
        {
          id: "p3",
          type: "mcq",
          options: [
            "Every bag of flour filled by machine A has an equal probability of being selected, and selections are independent of one another.",
            "Exactly half of the bags weigh more than 1.5 kg and half weigh less than 1.5 kg.",
            "The 40 bags are selected consecutively off the conveyor belt at regular 5-minute intervals.",
            "The masses of the 40 bags follow a normal distribution with mean 1.508 kg."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\bar{x} = \\frac{60.32}{40} = 1.508\\text{ kg}$, and $s^2 = \\frac{1}{39}\\left(90.993 - \\frac{60.32^2}{40}\\right) = \\frac{0.03044}{39} \\approx 0.000781\\text{ kg}^2$.<br><strong>(b)</strong> A random sample requires every bag in the population to have an equal chance of selection and all selections to be independent.`
    },
    {
      id: "NJC-2025-P2-Q10iii",
      skillId: "6.4.1",
      source: "NJC Prelim 2025 P2 Q10(iii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The heights, $x\\text{ cm}$, of a random sample of $48$ lunch boxes are summarised as:<br>$$\\sum (x - 13) = -3.6, \\qquad \\sum (x - 13)^2 = 12.02$$<br>Calculate the unbiased estimates of the population mean and population variance of the height of the lunch boxes.`,
      parts: [
        {
          id: "p1",
          label: "(a) Unbiased estimate of mean $\\bar{x} =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "x̄ = 13 + Σ(x - 13)/48",
          symbols: [],
          accepted: ["12.925"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Unbiased estimate of variance $s^2 =$",
          type: "text",
          placeholder: "Enter exact decimal or 3 s.f.",
          hint: "Variance is invariant under translation (x - 13)",
          symbols: [],
          accepted: ["0.25", "1/4"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\bar{x} = 13 + \\frac{-3.6}{48} = 12.925\\text{ cm}$.<br><strong>(b)</strong> $s^2 = \\frac{1}{47}\\left(12.02 - \\frac{(-3.6)^2}{48}\\right) = \\frac{11.75}{47} = 0.25\\text{ cm}^2$.`
    },
    {
      id: "CJC-2025-P2-Q11b",
      skillId: "6.4.1",
      source: "CJC Prelim 2025 P2 Q11(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `For a random sample of $35$ football matches, the total time taken to score the first goal is $1650$ minutes and the <strong>sample variance</strong> (using divisor $n = 35$) is $250\\text{ minutes}^2$.<br>Find unbiased estimates of the population mean and population variance (to 3 decimal places).`,
      parts: [
        {
          id: "p1",
          label: "(a) Unbiased estimate of mean (to 3 d.p.) =",
          type: "text",
          placeholder: "Enter value to 3 d.p.",
          hint: "1650 / 35",
          symbols: [],
          accepted: ["47.143"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Unbiased estimate of variance (to 3 d.p.) =",
          type: "text",
          placeholder: "Enter value to 3 d.p.",
          hint: "Convert biased variance to unbiased: s² = [n / (n - 1)] × sample variance = (35/34) × 250",
          symbols: [],
          accepted: ["257.353"],
          traps: [
            {
              match: ["250", "250.000"],
              msg: "Terminology Trap: 'Sample variance' ($250$) uses divisor $n = 35$. Multiply by $\\frac{35}{34}$ to obtain the <strong>unbiased estimate</strong> $s^2 = 257.353$!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\bar{x} = \\frac{1650}{35} = 47.143$.<br><strong>(b)</strong> Since $\\frac{1}{35}\\sum (x - \\bar{x})^2 = 250$, the unbiased estimate is $s^2 = \\frac{35}{34} \\times 250 = 257.353$.`
    },
    {
      id: "RVHS-2025-P2-Q11b",
      skillId: "6.4.1",
      source: "RVHS Prelim 2025 P2 Q11(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A random sample of $40$ strings is chosen and a constant $a$ was subtracted from their lengths $x\\text{ cm}$ to give:<br>$$\\sum (x - a) = 10.316, \\qquad \\sum (x - a)^2 = 41.7$$<br>Find the unbiased estimates of the population mean (in terms of $a$) and population variance (to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "(a) Unbiased estimate of mean =",
          type: "text",
          placeholder: "Enter expression in terms of a",
          hint: "x̄ = a + 10.316 / 40",
          symbols: [],
          accepted: ["a+0.2579", "0.2579+a", "a+0.258"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Unbiased estimate of variance (to 3 s.f.) =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "s² = [41.7 - (10.316)²/40] / 39",
          symbols: [],
          accepted: ["1.00", "1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\bar{x} = a + \\frac{10.316}{40} = a + 0.2579$.<br><strong>(b)</strong> $s^2 = \\frac{1}{39}\\left(41.7 - \\frac{10.316^2}{40}\\right) = \\frac{39.0395}{39} = 1.0010 \\approx 1.00$.`
    },
    {
      id: "DHS-2024-P2-Q10c",
      skillId: "6.4.1",
      source: "DHS Prelim 2024 P2 Q10(c)",
      tier: 2,
      ao: "AO1",
      promptHtml: `A student calculates $s^2 = \\frac{1}{n-1}\\sum (x_i - \\bar{x})^2$ from a random sample of size $n$ drawn from a population with true variance $\\sigma^2$.<br>What is the precise statistical meaning of saying that $s^2$ is an <strong>unbiased estimate</strong> of $\\sigma^2$?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "The expected value of the estimator $S^2$ across all possible random samples of size $n$ equals the true population variance $\\sigma^2$, i.e. $E(S^2) = \\sigma^2$.",
            "The calculated value $s^2$ from any single sample is guaranteed to equal $\\sigma^2$.",
            "As $n$ increases, $s^2$ becomes smaller than $\\sigma^2$.",
            "The sample was collected without any human measurement error."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `An estimator $S^2$ is unbiased for $\\sigma^2$ if its sampling distribution has mean equal to the true parameter: $E(S^2) = \\sigma^2$.`
    },

    // =========================================================================
    // SKILL 6.4.2: DISTRIBUTION OF SAMPLE MEAN & CENTRAL LIMIT THEOREM
    // =========================================================================
    {
      id: "VJC-2025-P2-Q10a",
      skillId: "6.4.2",
      source: "VJC Prelim 2025 P2 Q10(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The masses, in grams, of Type A kiwis follow $N(110, 6^2)$. Kiwis are selected randomly and packed into bags of $30$.<br>In a randomly chosen bag of $30$ Type A kiwis, find the probability (to 3 significant figures) that the <strong>mean mass</strong> of kiwis is between $109\\text{ g}$ and $115\\text{ g}$.`,
      parts: [
        {
          id: "p1",
          label: "$P(109 < \\overline{X} < 115) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "X̄ ~ N(110, 6² / 30)",
          symbols: [],
          accepted: ["0.819"],
          traps: [
            {
              match: ["0.364"],
              msg: "Sample Mean Variance Trap: $0.364$ uses variance $6^2$ (for a single kiwi). For the mean of $30$ kiwis, $\\overline{X} \\sim N\\left(110, \\frac{6^2}{30}\\right)$!"
            }
          ]
        }
      ],
      solutionHtml: `$\\overline{X} \\sim N\\left(110, \\frac{6^2}{30}\\right) = N(110, 1.2)$, so $P(109 < \\overline{X} < 115) \\approx 0.819$.`
    },
    {
      id: "CJC-2025-P2-Q10e",
      skillId: "6.4.2",
      source: "CJC Prelim 2025 P2 Q10(e)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The catch of a Large fishing vessel on a trip is normally distributed with mean $540\\text{ kg}$ and standard deviation $110\\text{ kg}$.<br>In a sample of $n$ randomly chosen trips, the probability that the <strong>average catch</strong> of a Large vessel is less than $552\\text{ kg}$ is at least $0.7$. Find the <strong>least possible integer value</strong> of $n$.`,
      parts: [
        {
          id: "p1",
          label: "Least integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Standardise (552 - 540) / (110 / √n) ≥ Φ⁻¹(0.7)",
          symbols: [],
          accepted: ["24"],
          traps: []
        }
      ],
      solutionHtml: `$\\overline{X} \\sim N\\left(540, \\frac{110^2}{n}\\right)$. We need $P(\\overline{X} < 552) \\ge 0.7 \\Rightarrow \\frac{12\\sqrt{n}}{110} \\ge \\Phi^{-1}(0.7) = 0.52440 \\Rightarrow \\sqrt{n} \\ge 4.807 \\Rightarrow n \\ge 23.11$, so least integer $n = 24$.`
    },
    {
      id: "TJC-2025-P2-Q8d",
      skillId: "6.4.2",
      source: "TJC Prelim 2025 P2 Q8(d)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A candidate's overall exam mark is $M = 0.6W + 0.4L$, where $W \\sim N(62, 13.983^2)$ and $L \\sim N(56, 12^2)$ are independent, giving $M \\sim N(59.6, 9.656^2)$.<br>Find the <strong>smallest integer value</strong> of $n$ such that the probability that the <strong>mean overall mark</strong> of $n$ randomly chosen candidates is at least $58$ is at least $0.95$.`,
      parts: [
        {
          id: "p1",
          label: "Smallest integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "P(M̄ ≥ 58) ≥ 0.95 ⇔ (58 - 59.6) / (9.656 / √n) ≤ Φ⁻¹(0.05)",
          symbols: [],
          accepted: ["99"],
          traps: []
        }
      ],
      solutionHtml: `$\\overline{M} \\sim N\\left(59.6, \\frac{9.656^2}{n}\\right)$. Requiring $P(\\overline{M} \\ge 58) \\ge 0.95$ gives $\\frac{-1.6\\sqrt{n}}{9.656} \\le -1.64485 \\Rightarrow \\sqrt{n} \\ge 9.926 \\Rightarrow n \\ge 98.53$, so smallest integer $n = 99$.`
    },
    {
      id: "NJC-2024-P2-Q7",
      skillId: "6.4.2",
      source: "NJC Prelim 2024 P2 Q7",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A random variable $X$ has unknown distribution with mean $\\mu$ and variance $36$. A random sample of $n$ independent observations of $X$ is taken, with sample mean $\\overline{X}$.<br>Using the Central Limit Theorem, find the <strong>least integer value</strong> of $n$ such that $P(|\\overline{X} - \\mu| < 0.5) > 0.98$.`,
      parts: [
        {
          id: "p1",
          label: "Least integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Two-tailed: P(|Z| < 0.5√n / 6) > 0.98 ⇔ 0.5√n / 6 > Φ⁻¹(0.99)",
          symbols: [],
          accepted: ["780"],
          traps: [
            {
              match: ["550"],
              msg: "Two-Tail Area Trap: $P(|Z| < z) > 0.98$ leaves $0.01$ in EACH tail, so use $\\Phi^{-1}(0.99) = 2.32635$, not $\\Phi^{-1}(0.98)$!"
            }
          ]
        }
      ],
      solutionHtml: `For large $n$, by CLT $\\overline{X} \\approx N\\left(\\mu, \\frac{36}{n}\\right)$.<br>$P(|\\overline{X} - \\mu| < 0.5) > 0.98 \\Rightarrow P\\left(|Z| < \\frac{0.5}{6/\\sqrt{n}}\\right) > 0.98 \\Rightarrow \\frac{\\sqrt{n}}{12} > \\Phi^{-1}(0.99) = 2.32635 \\Rightarrow n > 779.03$, so least $n = 780$.`
    },
    {
      id: "NJC-2023-P2-Q6b",
      skillId: "6.4.2",
      source: "NJC Prelim 2023 P2 Q6(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The random variable $X$ is normally distributed with mean $\\mu$ and variance $\\sigma^2$. The mean of a random sample of $n$ independent observations of $X$ is $\\overline{X}$.<br>Find the <strong>least integer value</strong> of $n$ such that the probability that $\\overline{X}$ differs from $\\mu$ by at least $0.05\\sigma$ is less than $0.4$.`,
      parts: [
        {
          id: "p1",
          label: "Least integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "P(|X̄ - μ| ≥ 0.05σ) < 0.4 ⇔ P(|Z| ≥ 0.05√n) < 0.4 ⇔ 0.05√n > Φ⁻¹(0.8)",
          symbols: [],
          accepted: ["284"],
          traps: []
        }
      ],
      solutionHtml: `$P(|\\overline{X} - \\mu| \\ge 0.05\\sigma) < 0.4 \\Rightarrow P\\left(|Z| \\ge \\frac{0.05\\sigma}{\\sigma/\\sqrt{n}}\\right) < 0.4 \\Rightarrow P(Z \\ge 0.05\\sqrt{n}) < 0.2$.<br>Thus $0.05\\sqrt{n} > \\Phi^{-1}(0.8) = 0.84162 \\Rightarrow \\sqrt{n} > 16.832 \\Rightarrow n > 283.33$, so least $n = 284$.`
    },

    // =========================================================================
    // SKILL 6.4.3: LINEAR COMBINATIONS OF SAMPLE MEANS & SAMPLE SUMS
    // =========================================================================
    {
      id: "VJC-2024-P2-Q9bii",
      skillId: "6.4.3",
      source: "VJC Prelim 2024 P2 Q9(b)(ii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `At a fruit stall, the number of customers who pay by PayNow in a day is a random variable with mean $12$ and variance $4.8$.<br>In a month of $30$ independent days, find the approximate probability (to 3 significant figures) that the <strong>average number of customers per day</strong> who pay by PayNow is more than $12.3$.`,
      parts: [
        {
          id: "p1",
          label: "$P(\\overline{X} > 12.3) \\approx$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "By CLT (n = 30), X̄ ≈ N(12, 4.8 / 30) = N(12, 0.16)",
          symbols: [],
          accepted: ["0.227"],
          traps: []
        }
      ],
      solutionHtml: `Since $n = 30$ is large, by CLT $\\overline{X} \\approx N\\left(12, \\frac{4.8}{30}\\right) = N(12, 0.16)$, giving $P(\\overline{X} > 12.3) \\approx 0.227$.`
    },
    {
      id: "ASRJC-2024-P2-Q11a",
      skillId: "6.4.3",
      source: "ASRJC Prelim 2024 P2 Q11(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The leaves of a plant species have a mean length of $12\\text{ cm}$ with a standard deviation of $3.5\\text{ cm}$.<br>If a random sample of $100$ leaves is selected, estimate the probability (to 3 significant figures) that their <strong>total length</strong> is at least $1138\\text{ cm}$.`,
      parts: [
        {
          id: "p1",
          label: "Estimated probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "By CLT, T = X₁ + ... + X₁₀₀ ≈ N(100 × 12, 100 × 3.5²)",
          symbols: [],
          accepted: ["0.962"],
          traps: []
        }
      ],
      solutionHtml: `By CLT for sample sum ($n = 100$), $T \\approx N(100 \\times 12,\\; 100 \\times 3.5^2) = N(1200, 1225)$. Thus $P(T \\ge 1138) \\approx 0.962$.`
    },
    {
      id: "SAJC-2025-P2-Q10bii",
      skillId: "6.4.3",
      source: "SAJC Prelim 2025 P2 Q10(b)(ii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Small bags of rice have masses $S \\sim N(1, 0.16^2)$ kg and large bags of rice have masses $L \\sim N(5, 0.5^2)$ kg, independently.<br>Find the probability (to 3 significant figures) that the <strong>total mass of $5$ randomly chosen small bags</strong> exceeds the <strong>mean mass of $30$ randomly chosen large bags</strong> by more than $0.25\\text{ kg}$.`,
      parts: [
        {
          id: "p1",
          label: "$P(T_S - \\overline{L} > 0.25) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "T_S ~ N(5, 5 × 0.16²) and L̄ ~ N(5, 0.5² / 30)",
          symbols: [],
          accepted: ["0.249"],
          traps: []
        }
      ],
      solutionHtml: `Let $T_S = S_1 + \\dots + S_5 \\sim N(5,\\; 5(0.16^2))$ and $\\overline{L} \\sim N\\left(5,\\; \\frac{0.5^2}{30}\\right)$.<br>Then $T_S - \\overline{L} \\sim N\\left(0,\\; 0.128 + \\frac{0.25}{30}\\right) = N(0, 0.13633)$, so $P(T_S - \\overline{L} > 0.25) \\approx 0.249$.`
    },
    {
      id: "VJC-2025-P2-Q10b",
      skillId: "6.4.3",
      source: "VJC Prelim 2025 P2 Q10(b)",
      tier: 2,
      ao: "AO2",
      promptHtml: `Type A kiwis ($A \\sim N(110, 6^2)$ g) are packed in bags of $30$ and sold at $\\$25\\text{/kg}$ ($\\$0.025\\text{/g}$). Type B kiwis ($B \\sim N(85, 8^2)$ g) are packed in bags of $60$ and sold at $\\$15\\text{/kg}$ ($\\$0.015\\text{/g}$).<br>Find the probability (to 3 significant figures) that the <strong>average selling price</strong> of a kiwi from a bag of Type A exceeds the average selling price of a kiwi from a bag of Type B by <strong>at most $\\$1.50$</strong>.`,
      parts: [
        {
          id: "p1",
          label: "$P(0.025\\overline{A} - 0.015\\overline{B} \\le 1.50) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Var(0.025Ā - 0.015B̄) = 0.025²(6²/30) + 0.015²(8²/60)",
          symbols: [],
          accepted: ["0.787"],
          traps: []
        }
      ],
      solutionHtml: `Let $D = 0.025\\overline{A} - 0.015\\overline{B}$. Then $E(D) = 0.025(110) - 0.015(85) = 1.475$, and $\\text{Var}(D) = 0.025^2\\left(\\frac{36}{30}\\right) + 0.015^2\\left(\\frac{64}{60}\\right) = 0.00099$.<br>$P(D \\le 1.50) \\approx 0.787$.`
    },
    {
      id: "VJC-2025-P2-Q10cd",
      skillId: "6.4.3",
      source: "VJC Prelim 2025 P2 Q10(c)(d)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Type A kiwis have mass $A \\sim N(110, 6^2)$ g and are packed in bags of $30$. Type G kiwis have an <strong>unknown distribution</strong> with mean $90\\text{ g}$ and standard deviation $5\\text{ g}$, and are packed in bags of $50$.<br>Each Assortment Box contains $1$ bag of Type A and $1$ bag of Type G, and is fit for sale if its total mass is at least $7850\\text{ g}$.<br>Ten Assortment Boxes are selected at random. Find the probability (to 3 significant figures) that <strong>none</strong> of the $10$ boxes are fit for sale.`,
      parts: [
        {
          id: "p1",
          label: "Probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "By CLT, total mass of 50 Type G kiwis ≈ N(50 × 90, 50 × 5²); add to 30 Type A kiwis ~ N(3300, 30 × 6²)",
          symbols: [],
          accepted: ["0.197"],
          traps: []
        }
      ],
      solutionHtml: `Total mass of $30$ Type A kiwis is $T_A \\sim N(3300, 30 \\times 36) = N(3300, 1080)$.<br>Since $n = 50$ is large, by CLT total mass of $50$ Type G kiwis is $T_G \\approx N(4500, 50 \\times 25) = N(4500, 1250)$.<br>Assuming independence, $T_A + T_G \\approx N(7800, 2330)$, so $p = P(T_A + T_G \\ge 7850) \\approx 0.15014$.<br>For $10$ boxes, $P(\\text{none fit}) = (1 - 0.15014)^{10} \\approx 0.197$.`
    }
  ]
};


// ============================================================================
// TOPIC 6.5: HYPOTHESIS TESTING
// ============================================================================
window.TOPIC_BANKS["6.5"] = {
  topicId: "6.5",
  topicTitle: "Topic 6.5 Hypothesis Testing",
  skills: [
    {
      id: "6.5.1",
      title: "Formulating Hypotheses, p-Value & Test Execution (z-Test)",
      desc: "Setting up $H_0: \\mu = \\mu_0$ vs one-tailed/two-tailed $H_1$, computing test statistic $z = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}$, interpreting $p$-values and $\\alpha\\%$ significance levels in context.",
      prereq: null,
      interactiveLink: "interactives/6_5_lesson1.html",
      interactiveLabel: "Open Lesson 1: Hypothesis Test & p-Value Visualizer"
    },
    {
      id: "6.5.2",
      title: "Critical Regions & Reverse-Engineering Unknown Parameters",
      desc: "Finding rejection regions for $\\bar{x}$ and solving algebraic inequalities for unknown $\\mu_0$, $\\sigma$, sample size $n$, or significance level $\\alpha\\%$.",
      prereq: "6.5.1",
      interactiveLink: "interactives/6_5_lesson2.html",
      interactiveLabel: "Open Lesson 2: Critical Region & Parameter Solver"
    },
    {
      id: "6.5.3",
      title: "Assumptions, Central Limit Theorem & Small-Sample Conditions",
      desc: "Evaluating when normality of population is required ($n < 30$ with known $\\sigma$) versus when CLT justifies the $z$-test ($n \\ge 30$).",
      prereq: "6.5.1",
      interactiveLink: "interactives/6_5_lesson3.html",
      interactiveLabel: "Open Lesson 3: Small vs Large Sample Assumptions Lab"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 6.5.1: FORMULATING HYPOTHESES, P-VALUE & TEST EXECUTION
    // =========================================================================
    {
      id: "ACJC-2025-P2-Q11ab",
      skillId: "6.5.1",
      source: "ACJC Prelim 2025 P2 Q11(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Under ordinary conditions, the time $X$ (in minutes) to test a circuit board has mean $5.82$ and standard deviation $0.63$. After introducing an incentive scheme, a supervisor claims the inspector works <strong>more quickly</strong>. A random sample of $150$ tests gives $\\bar{x} = 5.74$.<br>Carry out a test at the $5\\%$ significance level by finding the $p$-value (to 3 significant figures) and stating the conclusion.`,
      parts: [
        {
          id: "p1",
          label: "(a) $p$-value (to 3 s.f.) =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "One-tailed H₁: μ < 5.82; compute P(X̄ ≤ 5.74) with SD = 0.63 / √150",
          symbols: [],
          accepted: ["0.0599", "0.0600"],
          traps: [
            {
              match: ["0.120", "0.1198"],
              msg: "One-Tail vs Two-Tail Trap: 'More quickly' specifies a decrease ($H_1: \\mu < 5.82$), so do NOT double the tail probability!"
            }
          ]
        },
        {
          id: "p2",
          type: "mcq",
          options: [
            "Since $p$-value $= 0.0599 > 0.05$, do not reject $H_0$; there is insufficient evidence that the mean test time has decreased.",
            "Since $p$-value $= 0.0599 > 0.05$, reject $H_0$; the supervisor's claim is justified.",
            "Since $p$-value $= 0.0599 < 0.10$, reject $H_0$ at the $5\\%$ level.",
            "Accept $H_1$ because $5.74 < 5.82$."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `$H_0: \\mu = 5.82$ vs $H_1: \\mu < 5.82$. Under $H_0$, $z = \\frac{5.74 - 5.82}{0.63 / \\sqrt{150}} = -1.555$, giving $p$-value $= 0.0599 > 0.05$. Hence we do not reject $H_0$.`
    },
    {
      id: "HCI-2025-P2-Q8c",
      skillId: "6.5.1",
      source: "HCI Prelim 2025 P2 Q8(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A food producer claims that the mean mass of a can of beans is $425\\text{ g}$. A manager tests whether the mean mass is indeed $425\\text{ g}$ using a random sample of $50$ cans with $\\bar{x} = 424.18\\text{ g}$ and $s^2 = \\frac{522}{49} \\approx 10.653\\text{ g}^2$.<br>Find the two-tailed $p$-value (to 3 significant figures) and conclude at the $5\\%$ level of significance.`,
      parts: [
        {
          id: "p1",
          label: "(a) Two-tailed $p$-value (to 3 s.f.) =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "H₁: μ ≠ 425, so multiply the single tail probability by 2",
          symbols: [],
          accepted: ["0.0757"],
          traps: [
            {
              match: ["0.0378", "0.0379"],
              msg: "Two-Tail Doubling Trap: Testing 'whether the mean mass is indeed $425\\text{ g}$' is two-tailed ($H_1: \\mu \\neq 425$), so double the tail area: $2 \\times 0.03785 = 0.0757$!"
            }
          ]
        },
        {
          id: "p2",
          type: "mcq",
          options: [
            "Do not reject $H_0$ since $p$-value $= 0.0757 > 0.05$; insufficient evidence that the mean mass differs from $425\\text{ g}$.",
            "Reject $H_0$ since $0.0379 < 0.05$; the mean mass is not $425\\text{ g}$.",
            "Reject $H_0$ since $424.18 \\neq 425$.",
            "Do not reject $H_0$ because $n = 50$ is too small."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `$H_0: \\mu = 425$ vs $H_1: \\mu \\neq 425$. Test statistic $z = \\frac{424.18 - 425}{\\sqrt{(522/49)/50}} = -1.7766$, giving two-tailed $p$-value $= 2P(Z \\le -1.7766) = 0.0757 > 0.05$. Do not reject $H_0$.`
    },
    {
      id: "RVHS-2025-P2-Q11e",
      skillId: "6.5.1",
      source: "RVHS Prelim 2025 P2 Q11(e)",
      tier: 2,
      ao: "AO2",
      promptHtml: `A two-tailed hypothesis test of $H_0: \\mu = 100$ against $H_1: \\mu \\neq 100$ (where sample mean $\\bar{x} < 100$) yields a $p$-value of $0.10286$.<br>Write down the exact $p$-value if the test were instead a one-tailed test of whether the strings are <strong>shorter than $100\\text{ cm}$</strong> ($H_1: \\mu < 100$), and state the conclusion at the $6\\%$ significance level.`,
      parts: [
        {
          id: "p1",
          label: "(a) One-tailed $p$-value =",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Since x̄ < 100 aligns with H₁: μ < 100, halve the two-tailed p-value",
          symbols: [],
          accepted: ["0.05143", "0.0514"],
          traps: []
        },
        {
          id: "p2",
          type: "mcq",
          options: [
            "Reject $H_0$, because $p$-value $= 0.05143 < 0.06$.",
            "Do not reject $H_0$, because $0.10286 > 0.06$.",
            "Do not reject $H_0$, because $0.05143 > 0.05$.",
            "Reject $H_0$, because $0.10286 > 0.06$."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `Halving the two-tailed $p$-value gives $0.10286 / 2 = 0.05143$. Since $0.05143 < 0.06$, we reject $H_0$ at the $6\\%$ level.`
    },
    {
      id: "EJC-2023-P2-Q11f",
      skillId: "6.5.1",
      source: "EJC Prelim 2023 P2 Q11(f)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A manager conducts a left-tailed test $H_0: \\mu = 30$ vs $H_1: \\mu < 30$ using $n = 50$ observations with $\\bar{x} = 29.5$, and finds insufficient evidence to reject $H_0$ at the $10\\%$ level.<br>He later discovers a calculation error: $\\sum x$ is unchanged, but the true value of $\\sum x^2$ is <strong>larger</strong> than initially calculated. How does this affect his conclusion?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "No change: a larger $\\sum x^2$ increases $s^2$, making $|z| = \\frac{|\\bar{x} - 30|}{s/\\sqrt{50}}$ smaller and the $p$-value even larger ($> 0.10$), so $H_0$ is still not rejected.",
            "He should now reject $H_0$ because a larger variance makes the test statistic more negative.",
            "The $p$-value stays identical because $\\bar{x}$ did not change.",
            "The test becomes invalid because $\\sum x^2$ cannot increase without $\\sum x$ changing."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `Since $s^2 = \\frac{1}{n-1}\\left(\\sum x^2 - n\\bar{x}^2\\right)$ increases when $\\sum x^2$ increases, the denominator $s/\\sqrt{n}$ grows larger, pushing $z$ closer to $0$ and increasing the $p$-value further above $0.10$. Thus $H_0$ is still not rejected.`
    },
    {
      id: "RVHS-2023-P2-Q12iii",
      skillId: "6.5.1",
      source: "RVHS Prelim 2023 P2 Q12(iii)",
      tier: 2,
      ao: "AO1",
      promptHtml: `In testing $H_0: \\mu = 149$ against $H_1: \\mu < 149$, a sample of $52$ observations has $\\bar{x} = 147$ and yields $p$-value $= 0.00214$.<br>What is the precise meaning of this $p$-value in context?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "Assuming the true population mean impurity is $149$ units/gallon, the probability of obtaining a sample mean of $147$ units/gallon or less is $0.00214$.",
            "The probability that the null hypothesis $H_0: \\mu = 149$ is true is $0.00214$.",
            "The probability that the new filter fails to work is $0.214\\%$.",
            "Only $0.214\\%$ of water samples contain less than $147$ units/gallon."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `The $p$-value is the probability of observing a sample mean as extreme as or more extreme than $\\bar{x} = 147$ (in the direction of $H_1$), <strong>given that $H_0$ is true</strong>.`
    },

    // =========================================================================
    // SKILL 6.5.2: CRITICAL REGIONS & REVERSE-ENGINEERING PARAMETERS
    // =========================================================================
    {
      id: "SAJC-2025-P2-Q11i",
      skillId: "6.5.2",
      source: "SAJC Prelim 2025 P2 Q11(i)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Vitamin C content in $250\\text{ ml}$ juice bottles is normally distributed with mean $50\\text{ mg}$ and known standard deviation $2\\text{ mg}$. A manager tests $H_0: \\mu = 50$ against $H_1: \\mu \\neq 50$ at the $4\\%$ significance level using a random sample of $12$ bottles.<br>Find the critical region for the sample mean $\\overline{x}$ (to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "(a) Lower critical value ($\\bar{x} \\le$):",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "50 - Φ⁻¹(0.98) × (2 / √12)",
          symbols: [],
          accepted: ["48.8"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Upper critical value ($\\bar{x} \\ge$):",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "50 + Φ⁻¹(0.98) × (2 / √12)",
          symbols: [],
          accepted: ["51.2"],
          traps: []
        }
      ],
      solutionHtml: `For a $4\\%$ two-tailed test, $z_{\\text{crit}} = \\pm\\Phi^{-1}(0.98) = \\pm 2.05375$.<br>$\\bar{x} = 50 \\pm 2.05375\\left(\\frac{2}{\\sqrt{12}}\\right) = 50 \\pm 1.1857$, giving $\\bar{x} \\le 48.8$ or $\\bar{x} \\ge 51.2$.`
    },
    {
      id: "ASRJC-2025-P2-Q12e",
      skillId: "6.5.2",
      source: "ASRJC Prelim 2025 P2 Q12(e)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The mass of flour bags filled by machine B is normally distributed with variance $0.00198\\text{ kg}^2$. A random sample of $n$ bags has mean $\\bar{x} = 1.489\\text{ kg}$.<br>Given that a two-tailed test of $H_0: \\mu = 1.5$ vs $H_1: \\mu \\neq 1.5$ at the $5\\%$ significance level rejects $H_0$, find the <strong>least integer value</strong> of $n$.`,
      parts: [
        {
          id: "p1",
          label: "Least integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "|1.489 - 1.5| / √(0.00198 / n) ≥ 1.95996",
          symbols: [],
          accepted: ["63"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{|1.489 - 1.5|}{\\sqrt{0.00198 / n}} > 1.95996 \\Rightarrow \\sqrt{n} > \\frac{1.95996\\sqrt{0.00198}}{0.011} = 7.928 \\Rightarrow n > 62.86$, so least integer $n = 63$.`
    },
    {
      id: "NYJC-2025-P2-Q8b",
      skillId: "6.5.2",
      source: "NYJC Prelim 2025 P2 Q8(b)",
      tier: 2,
      ao: "AO2",
      promptHtml: `A random sample of $45$ adult trout gives $\\bar{x} = 1.78\\text{ kg}$ and $s^2 = 0.552\\text{ kg}^2$. A two-tailed test of $H_0: \\mu = w$ vs $H_1: \\mu \\neq w$ at the $10\\%$ significance level finds <strong>insufficient evidence</strong> to reject $H_0$.<br>Find the range of values of $w$ (to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "(a) Lower bound of $w$ ($w >$):",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "1.78 - 1.64485 × √(0.552 / 45)",
          symbols: [],
          accepted: ["1.60", "1.6"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Upper bound of $w$ ($w <$):",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "1.78 + 1.64485 × √(0.552 / 45)",
          symbols: [],
          accepted: ["1.96"],
          traps: []
        }
      ],
      solutionHtml: `$\\left|\\frac{1.78 - w}{\\sqrt{0.552/45}}\\right| < 1.64485 \\Rightarrow |1.78 - w| < 0.1821 \\Rightarrow 1.60 < w < 1.96$.`
    },
    {
      id: "JPJC-2025-P2-Q6iii",
      skillId: "6.5.2",
      source: "JPJC Prelim 2025 P2 Q6(iii)",
      tier: 2,
      ao: "AO2",
      promptHtml: `A random sample of $80$ streaming users has mean session time $\\bar{x} = 16$ minutes. A right-tailed test of $H_0: \\mu = 15$ against $H_1: \\mu > 15$ at the $5\\%$ significance level concludes that the claim is valid (rejects $H_0$).<br>Find the range of possible values of the population standard deviation $\\sigma$ (to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "Range of $\\sigma$:",
          type: "text",
          placeholder: "Enter inequality e.g. 0<σ<5.44",
          hint: "(16 - 15) / (σ / √80) > 1.64485 and σ > 0",
          symbols: ["σ", "<", ">"],
          accepted: ["0<σ<5.44", "σ<5.44", "0<s<5.44"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{16 - 15}{\\sigma / \\sqrt{80}} > 1.64485 \\Rightarrow \\sigma < \\frac{\\sqrt{80}}{1.64485} = 5.4377$, so $0 < \\sigma < 5.44$.`
    },
    {
      id: "DHS-2025-P2-Q11e",
      skillId: "6.5.2",
      source: "DHS Prelim 2025 P2 Q11(e)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Large flour packets follow $N(\\mu, 10.0^2)$ grams. A random sample of $15$ packets has total mass $30\\,075\\text{ g}$. A $16$th packet of mass $h\\text{ g}$ is added, and a two-tailed test of $H_0: \\mu = 2000$ vs $H_1: \\mu \\neq 2000$ on the combined sample of $16$ packets <strong>rejects $H_0$</strong> at the $4\\%$ significance level.<br>Find the possible range of integer values of $h$ (to the nearest gram).`,
      parts: [
        {
          id: "p1",
          label: "(a) Upper bound for small $h$ ($h \\le$):",
          type: "text",
          placeholder: "Enter integer",
          hint: "Combined mean = (30075 + h)/16; reject when |(30075 + h)/16 - 2000| / (10/4) ≥ 2.05375",
          symbols: [],
          accepted: ["1842"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Lower bound for large $h$ ($h \\ge$):",
          type: "text",
          placeholder: "Enter integer",
          hint: "Solve (30075 + h)/16 - 2000 ≥ 2.05375 × 2.5",
          symbols: [],
          accepted: ["2008"],
          traps: []
        }
      ],
      solutionHtml: `With $n = 16$, $\\bar{x}_{16} = \\frac{30075 + h}{16}$ and $\\frac{\\sigma}{\\sqrt{16}} = 2.5$. At $4\\%$ two-tailed, $z_{\\text{crit}} = 2.05375$.<br>$\\left|\\frac{30075 + h}{16} - 2000\\right| \\ge 2.05375(2.5) = 5.1344 \\Rightarrow |h - 1925| \\ge 82.15$, giving $h \\le 1842$ or $h \\ge 2008$.`
    },

    // =========================================================================
    // SKILL 6.5.3: ASSUMPTIONS, CLT & SMALL-SAMPLE CONDITIONS
    // =========================================================================
    {
      id: "ACJC-2025-P2-Q11d",
      skillId: "6.5.3",
      source: "ACJC Prelim 2025 P2 Q11(d)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A quality control officer takes a random sample of <strong>$20$ circuit board tests</strong> (with unknown population variance) to carry out a $z$-test for the population mean test time.<br>Which two assumptions are required for this $z$-test to be valid?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "1. The test time follows a normal distribution. 2. The sample variance $s^2$ is a good estimate of the unknown population variance $\\sigma^2$.",
            "1. The Central Limit Theorem applies since $n = 20$. 2. The sample mean equals the population mean.",
            "1. The population is uniformly distributed. 2. The sample is collected consecutively.",
            "1. No assumptions are needed because $n = 20$ is sufficiently large."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `Because $n = 20 < 30$, CLT does not apply: we must assume (1) the population distribution is normal, and (2) $s^2$ is a reliable approximation to the unknown $\\sigma^2$.`
    },
    {
      id: "SAJC-2025-P2-Q11ii",
      skillId: "6.5.3",
      source: "SAJC Prelim 2025 P2 Q11(ii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A manager used a sample of $12$ bottles for an earlier $z$-test when the vitamin C content was known to be normally distributed with known $\\sigma = 2\\text{ mg}$. For a new juice line with <strong>unknown distribution and unknown variance</strong>, he takes a sample of $30$ bottles.<br>Why is a sample size of at least $30$ required for the second test?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "Since the population distribution is unknown, $n \\ge 30$ allows the Central Limit Theorem to approximate $\\overline{Y}$ as normal (and $s^2$ accurately estimates $\\sigma^2$).",
            "Because a $5\\%$ significance level mathematically requires $n \\ge 30$ in all tests.",
            "To ensure that the sample mean $\\bar{y}$ is strictly greater than $60\\text{ mg}$.",
            "Because $z$-tables cannot be used when $\\bar{y} > 50$."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `When the parent distribution is unknown, a large sample ($n \\ge 30$) is needed so that by Central Limit Theorem $\\overline{Y}$ is approximately normal and $s^2$ is a good estimate of $\\sigma^2$.`
    },
    {
      id: "TJC-2025-P2-Q9c",
      skillId: "6.5.3",
      source: "TJC Prelim 2025 P2 Q9(c)",
      tier: 2,
      ao: "AO2",
      promptHtml: `To investigate mean canteen queuing times across the whole school day, a student leader records the queuing times of the <strong>first $50$ students who visited the stall between 12 pm and 1 pm</strong>.<br>Why is this sample unsuitable for a standard $z$-test?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "It is not a random sample: students queuing during the 12–1 pm lunch peak are unrepresentative of all students across the day, and their waiting times are dependent on each other in the same queue.",
            "Because $n = 50$ is too small for the Central Limit Theorem.",
            "Because queuing times can never be negative.",
            "Because a two-tailed test cannot be performed on $50$ observations."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `Sampling only the first $50$ students during peak hour violates random sampling: selection probabilities are unequal across the day and consecutive queue times are positively correlated (not independent).`
    }
  ]
};


// ============================================================================
// TOPIC 6.6: CORRELATION AND REGRESSION
// ============================================================================
window.TOPIC_BANKS["6.6"] = {
  topicId: "6.6",
  topicTitle: "Topic 6.6 Correlation and Regression",
  skills: [
    {
      id: "6.6.1",
      title: "Scatter Diagrams, Product Moment Correlation Coefficient (r) & Outliers",
      desc: "Interpreting $r \\in [-1, 1]$, recognising non-linear trends where $r \\approx 0$ despite a strong curved relationship, identifying erroneous outliers, and distinguishing correlation from causation.",
      prereq: null,
      interactiveLink: "interactives/6_6_lesson1.html",
      interactiveLabel: "Open Lesson 1: Correlation (r) & Scatter Plot Explorer"
    },
    {
      id: "6.6.2",
      title: "Linear Least Squares Regression & Residuals",
      desc: "Using $y = a + bx$ (and $x = c + dy$ when predicting $x$ from $y$), intersection at $(\\bar{x}, \\bar{y})$, sum of squared residuals $\\sum (y_i - \\hat{y}_i)^2$, and reliability (interpolation vs extrapolation).",
      prereq: "6.6.1",
      interactiveLink: "interactives/6_6_lesson2.html",
      interactiveLabel: "Open Lesson 2: Least Squares Residuals Visualizer"
    },
    {
      id: "6.6.3",
      title: "Linearising Non-Linear Models & Unit Transformations",
      desc: "Transforming curved data ($y = a + b\\ln x$, $y = a + bx^2$, $y = a + \\frac{b}{x}$, $\\ln y = c + dx$), comparing $|r|$ across candidate models, and re-expressing regression equations under unit changes.",
      prereq: "6.6.2",
      interactiveLink: "interactives/6_6_lesson3.html",
      interactiveLabel: "Open Lesson 3: Non-Linear Curve Lineariser Lab"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 6.6.1: SCATTER DIAGRAMS, CORRELATION COEFFICIENT (r) & OUTLIERS
    // =========================================================================
    {
      id: "EJC-2025-P2-Q7ac",
      skillId: "6.6.1",
      source: "EJC Prelim 2025 P2 Q7(a)(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `An experiment produces the following bivariate data:<br>$x$: $7, 8, 9, 10, 11, 12, 13$<br>$y$: $1.1, 5.7, 9.3, 9.8, 8.6, 6.4, 0.9$<br>Find (a) the product moment correlation coefficient between $x$ and $y$ (to 3 significant figures), and (b) the product moment correlation coefficient between $y$ and $(x - 10)^2$ (to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "(a) $r$ between $x$ and $y =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Enter lists into GC and run LinReg",
          symbols: [],
          accepted: ["0.00208"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $r$ between $y$ and $(x - 10)^2 =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Transform L1 to (L1 - 10)² and run LinReg against L2",
          symbols: ["-"],
          accepted: ["-0.997"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Between $x$ and $y$, $r = 0.00208$ (nearly zero because the scatter plot is symmetric and parabolic about $x = 10$).<br><strong>(b)</strong> Between $y$ and $(x - 10)^2$, $r = -0.997$, indicating a very strong negative linear correlation between $y$ and $(x - 10)^2$.`
    },
    {
      id: "RI-2024-P2-Q8a",
      skillId: "6.6.1",
      source: "RI Prelim 2024 P2 Q8(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Let $X$ be the number of times a student is late for school in a year and $Y$ be the student's Mathematics examination mark.<br>Which statement about the product moment correlation coefficient $r$ is <strong>correct</strong>?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "Neither $r = 0$ proves there is no relationship (a non-linear relationship may exist) nor $r = -1$ proves late-coming causes poor marks (correlation does not imply causation).",
            "If $r = 0$, $X$ and $Y$ are definitely statistically independent.",
            "If $r = -1$, being late directly causes a student's Mathematics mark to drop.",
            "The value of $r$ changes sign if $Y$ is converted from marks out of $100$ to percentages."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `$r$ measures only the strength of <strong>linear</strong> association ($r = 0$ can occur for symmetric curves) and never establishes cause-and-effect.`
    },
    {
      id: "RI-2025-P2-Q8bc",
      skillId: "6.6.1",
      source: "RI Prelim 2025 P2 Q8(b)(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A cafe owner records selling price $\\$x$ and daily cups sold $y$ over $7$ years:<br>$(2.0, 280),\\; (2.2, 250),\\; (2.5, 190),\\; (3.0, 150),\\; (4.0, 90),\\; (4.4, 100),\\; (4.5, 70)$.<br>One data point has a wrongly recorded $y$-value. Identify the erroneous point and find the correlation coefficient $r$ between $y$ and $\\frac{1}{x}$ (to 3 significant figures) after omitting it.`,
      parts: [
        {
          id: "p1",
          label: "(a) Erroneous point $(x, y) =$",
          type: "text",
          placeholder: "Enter coordinates e.g. (4.4,100)",
          hint: "Look for the point that breaks the smooth decreasing curve",
          symbols: ["(", ")"],
          accepted: ["(4.4,100)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $r$ between $y$ and $1/x$ (omitting outlier) =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Use the remaining 6 points and regress y on 1/x",
          symbols: [],
          accepted: ["0.997"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(4.4, 100)$ spikes upward against the decreasing trend.<br><strong>(b)</strong> Omitting $(4.4, 100)$, the correlation between $y$ and $\\frac{1}{x}$ is $r = 0.997$.`
    },

    // =========================================================================
    // SKILL 6.6.2: LINEAR LEAST SQUARES REGRESSION & RESIDUALS
    // =========================================================================
    {
      id: "NYJC-2025-P2-Q10ad",
      skillId: "6.6.2",
      source: "NYJC Prelim 2025 P2 Q10(a)(d)",
      tier: 1,
      ao: "AO1 • AO2",
      promptHtml: `The time spent $t$ (minutes) and age $a$ (years) of $10$ art gallery visitors are:<br>$a$: $21, 56, 42, 77, 22, 34, 40, 41, 48, 47$<br>$t$: $20, 70, 56, 75, k, 42, 50, 52, 60, 60$<br>(a) Given that the least squares regression line of $t$ on $a$ is $t = 0.8957914a + 14.16013$, find the integer value of $k$.<br>(b) For any arbitrary line $t = ma + c$, let $S = \\sum_{i=1}^{10} [t_i - (ma_i + c)]^2$. Find the minimum possible value of $S$ (to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "The regression line passes through (ā, t̄)",
          symbols: [],
          accepted: ["40"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Minimum value of $S$ (to 3 s.f.) =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "S is minimised by the least squares regression line itself; compute Σ(t_i - t̂_i)²",
          symbols: [],
          accepted: ["353"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\bar{a} = \\frac{428}{10} = 42.8$, so $\\bar{t} = 0.8957914(42.8) + 14.16013 = 52.5$. Since $\\sum t = 485 + k = 525$, $k = 40$.<br><strong>(b)</strong> By definition of least squares, $S$ is at least the residual sum of squares of the regression line: $S_{\\min} = \\sum [t_i - (0.8957914a_i + 14.16013)]^2 \\approx 353$.`
    },
    {
      id: "HCI-2025-P2-Q7ab",
      skillId: "6.6.2",
      source: "HCI Prelim 2025 P2 Q7(a)(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Monthly ice-cream sales $s$ (\\$ thousand) and temperature $t$ ($^\\circ\\text{C}$) are recorded for $7$ winter months:<br>$t$: $1, 4, 5, 6, 7, 8, 9$<br>$s$: $14, 15, 15, 16, 18, 21, 23$<br>The regression line of $s$ on $t$ is $s = 1.125t + 11$.<br>(a) Find the exact sum of the squares of the residuals $\\sum (s_i - \\hat{s}_i)^2$.<br>(b) State the coordinates $(\\bar{t}, \\bar{s})$ (to 3 significant figures) of an $8$th data point whose inclusion leaves the regression line unchanged.`,
      parts: [
        {
          id: "p1",
          label: "(a) Sum of squares of residuals =",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "Compute Σ(s_i - (1.125t_i + 11))² across all 7 points",
          symbols: [],
          accepted: ["14.75", "59/4"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Additional point $(\\bar{t}, \\bar{s}) =$",
          type: "text",
          placeholder: "Enter coordinates e.g. (5.71,17.4)",
          hint: "Adding the centroid (t̄, s̄) produces zero residual and leaves the line unchanged",
          symbols: ["(", ")"],
          accepted: ["(5.71,17.4)", "(40/7,122/7)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Residuals are $1.875, -0.5, -1.625, -1.75, -0.875, 1.0, 1.875$; summing their squares gives $14.75$.<br><strong>(b)</strong> Adding the centroid $(\\bar{t}, \\bar{s}) = \\left(\\frac{40}{7}, \\frac{122}{7}\\right) \\approx (5.71, 17.4)$ leaves the regression line unchanged.`
    },
    {
      id: "JPJC-2024-P2-Q7iv",
      skillId: "6.6.2",
      source: "JPJC Prelim 2024 P2 Q7(iv)(v)",
      tier: 2,
      ao: "AO2",
      promptHtml: `Employee tenure $x$ (years, $6 \\le x \\le 18$) and salary increment $\\$y$ ($155 \\le y \\le 265$) are modelled by $y = 107\\ln x - 31.3$.<br>Why should we substitute $y = 200$ into $y = 107\\ln x - 31.3$ rather than fitting a regression line of $\\ln x$ on $y$ to estimate $x$ when $y = 200$?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "Because tenure $x$ is the controlled/independent variable and salary increment $y$ is the dependent response variable, so only the regression of $y$ on $\\ln x$ is valid.",
            "Because $\\ln x$ is always negative.",
            "Because $y = 200$ lies outside the data range (extrapolation).",
            "Because the correlation coefficient between $\\ln x$ and $y$ is different from that between $y$ and $\\ln x$."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `When one variable ($x$, years worked) is the independent/explanatory variable and $y$ (salary increment) is the dependent response variable, we must always use the regression line of $y$ on $x$ (or $\\ln x$), even when predicting $x$ from a given $y$.`
    },

    // =========================================================================
    // SKILL 6.6.3: LINEARISING NON-LINEAR MODELS & UNIT TRANSFORMATIONS
    // =========================================================================
    {
      id: "ACJC-2025-P2-Q10bc",
      skillId: "6.6.3",
      source: "ACJC Prelim 2025 P2 Q10(b)(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Bamboo height $h$ (inches) at age $t$ (weeks) is recorded as:<br>$t$: $1, 2, 3, 4, 5, 7, 8, 9$<br>$h$: $3.6, 7.4, 10.2, 11.7, 12.6, 14.1, 14.5, 15.5$<br>Comparing $h = c + d\\sqrt{t}$ ($r = 0.973$) and $h = c + d\\ln t$ ($r = 0.996$), use the better model to estimate the height of a $6$-week-old bamboo stalk (to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "(a) Better model:",
          type: "mcq",
          options: [
            "$h = c + d\\ln t$, because $|r| = 0.996$ is closer to $1$ than $0.973$.",
            "$h = c + d\\sqrt{t}$, because square roots grow faster than logarithms.",
            "$h = c + d\\ln t$, because $r$ is closer to $0$.",
            "Both models give the exact same predicted height at $t = 6$."
          ],
          correctIdx: 0
        },
        {
          id: "p2",
          label: "(b) Estimated height at $t = 6$ weeks (to 3 s.f.) =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "h = 3.890 + 5.311 ln(6)",
          symbols: [],
          accepted: ["13.4"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $h = c + d\\ln t$ has $|r| = 0.996 > 0.973$, giving $h = 3.890 + 5.311\\ln t$.<br><strong>(b)</strong> At $t = 6$, $h = 3.890 + 5.311\\ln 6 \\approx 13.4$ inches (reliable since $t = 6 \\in [1, 9]$ is interpolation and $|r|$ is close to $1$).`
    },
    {
      id: "TMJC-2025-P2-Q9bde",
      skillId: "6.6.3",
      source: "TMJC Prelim 2025 P2 Q9(b)(d)(e)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Car age $x$ (years) and resale value $y$ (\\$ thousand) are recorded:<br>$x$: $0, 1, 2, 3, 4, 5, 6, 7$<br>$y$: $30.0, 25.8, 22.3, 19.2, 16.5, 14.4, 12.5, 10.9$<br>The exponential model $\\ln y = c + dx$ ($r = -0.99984$) gives $\\ln y = 3.394 - 0.1449x$.<br>(a) Estimate the age $x$ (in years, to 3 significant figures) of a car worth $\\$18\\,000$ ($y = 18$).<br>(b) Re-write the regression equation in the form $\\ln y = p + qm$, where $m$ is the car's age in <strong>months</strong> ($x = m/12$, coefficients to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "(a) Estimated age $x$ (years, to 3 s.f.) =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Solve ln(18) = 3.394 - 0.1449x",
          symbols: [],
          accepted: ["3.48"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Equation in terms of $m$ (months):",
          type: "text",
          placeholder: "Format: lny=3.39-0.0121m",
          hint: "Substitute x = m / 12 into ln y = 3.394 - 0.1449x",
          symbols: ["ln y="],
          accepted: ["lny=3.39-0.0121m", "ln(y)=3.39-0.0121m"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\ln(18) = 3.394 - 0.1449x \\Rightarrow x = \\frac{3.394 - 2.8904}{0.1449} \\approx 3.48$ years.<br><strong>(b)</strong> Substituting $x = \\frac{m}{12}$ gives $\\ln y = 3.394 - \\frac{0.1449}{12}m \\Rightarrow \\ln y = 3.39 - 0.0121m$.`
    },
    {
      id: "VJC-2025-P2-Q11ce",
      skillId: "6.6.3",
      source: "VJC Prelim 2025 P2 Q11(c)(e)",
      tier: 2,
      ao: "AO2",
      promptHtml: `Daily electricity consumption $y$ (MWh) and average temperature $C$ ($^\\circ\\text{C}$) follow the quadratic regression model $y = 4.83 + 0.0141C^2$.<br>Given that $F = \\frac{9}{5}C + 32$, re-write the regression equation in the form $y = A + B(F - 32)^2$, giving $A$ and $B$ to 3 significant figures.`,
      parts: [
        {
          id: "p1",
          label: "Transformed equation:",
          type: "text",
          placeholder: "Format: y=4.83+0.00435(F-32)^2",
          hint: "Substitute C = (5/9)(F - 32), so C² = (25/81)(F - 32)²",
          symbols: ["^2", "(", ")"],
          accepted: ["y=4.83+0.00435(F-32)^2", "y=4.83+0.00434(F-32)^2"],
          traps: [
            {
              match: ["y=4.83+0.00783(F-32)^2"],
              msg: "Squaring Scale Factor Trap: Since $C = \\frac{5}{9}(F - 32)$, squaring gives $C^2 = \\frac{25}{81}(F - 32)^2$, so multiply $0.0141$ by $\\frac{25}{81}$ (not $\\frac{5}{9}$)!"
            }
          ]
        }
      ],
      solutionHtml: `Since $C = \\frac{5}{9}(F - 32)$, $y = 4.83 + 0.0141\\left(\\frac{5}{9}(F - 32)\\right)^2 = 4.83 + 0.00435(F - 32)^2$.`
    },
    {
      id: "HCI-2024-P2-Q11ac",
      skillId: "6.6.3",
      source: "HCI Prelim 2024 P2 Q11(a)(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Plant height $h$ (cm) at month $n$ is modelled by the hyperbolic growth curve $h = \\frac{an}{b + n}$, which linearises to $\\frac{1}{h} = 0.124\\left(\\frac{1}{n}\\right) + 0.0409$ (where $r = 0.999$).<br>(a) Find the value of $a$ (to 3 significant figures).<br>(b) What is the biological meaning of $a$ in the context of this plant's growth?`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $a$ (to 3 s.f.) =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "1/h = (b/a)(1/n) + 1/a, so 1/a = 0.040853",
          symbols: [],
          accepted: ["24.5", "24.4"],
          traps: []
        },
        {
          id: "p2",
          type: "mcq",
          options: [
            "It represents the theoretical maximum (limiting) height in cm that the plant approaches as $n \\to \\infty$.",
            "It represents the initial height of the plant when $n = 0$.",
            "It represents the constant rate of growth in cm per month.",
            "It represents the month when the plant stops growing."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `<strong>(a)</strong> Rewriting $h = \\frac{an}{b + n}$ as $\\frac{1}{h} = \\frac{b}{a}\\left(\\frac{1}{n}\\right) + \\frac{1}{a}$, we have $\\frac{1}{a} = 0.040853 \\Rightarrow a \\approx 24.5\\text{ cm}$.<br><strong>(b)</strong> As $n \\to \\infty$, $h = \\frac{a}{b/n + 1} \\to a$, so $a$ is the limiting/maximum height of the plant.`
    },
    {
      id: "DHS-2025-P2-Q9bv",
      skillId: "6.6.3",
      source: "DHS Prelim 2025 P2 Q9(b)(v)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The number of working days $y$ needed to renovate a townhouse with $x$ workers ($3 \\le x \\le 20$) is modelled by $y = 14.5 + \\frac{694}{x^2}$.<br>The developer pays each worker $\\$120$ per day. Find the <strong>integer number of workers</strong> $x$ ($x \\le 20$) the developer should hire to <strong>minimise total labour cost</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Optimal integer number of workers $x =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Total cost C(x) = 120 × x × y = 120(14.5x + 694/x); differentiate or check integers near √(694/14.5)",
          symbols: [],
          accepted: ["7", "6"],
          traps: []
        }
      ],
      solutionHtml: `Total wage cost is $C(x) = 120xy = 120\\left(14.5x + \\frac{694}{x}\\right)$. Setting $C'(x) = 0 \\Rightarrow 14.5 - \\frac{694}{x^2} = 0 \\Rightarrow x = \\sqrt{\\frac{694}{14.5}} \\approx 6.92$. Checking $x = 6$ ($C = \\$24\\,320$) vs $x = 7$ ($C = \\$24\\,077$), $x = 7$ (or $x = 6$ if $y$ is rounded up to integer working days: $\\lceil 33.8 \\rceil \\times 6 = 204$ man-days vs $\\lceil 28.7 \\rceil \\times 7 = 203$ man-days) minimises total wages.`
    }
  ]
};
