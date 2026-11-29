window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 6.3: NORMAL DISTRIBUTION
// ============================================================================
window.TOPIC_BANKS["6.3"] = {
  topicId: "6.3",
  topicTitle: "Topic 6.3 Normal Distribution",
  skills: [
    {
      id: "6.3.1",
      title: "Lesson 1: Continuous Random Variables & The Normal Curve N(μ, σ²)",
      desc: "Understanding continuous probability density models ($P(X = a) = 0$), notation $X \\sim N(\\mu, \\sigma^2)$, bell-curve symmetry about $\\mu$, and total area $= 1$.",
      prereq: null,
      interactiveLink: "interactives/6_3_lesson1.html",
      interactiveLabel: "Open Lesson 1: Continuous Random Variables & The Normal Curve N(μ, σ²)"
    },
    {
      id: "6.3.2",
      title: "Lesson 2: Forward (normalcdf) & Inverse (invNorm) with Known Parameters",
      desc: "Computing $P(a < X < b)$, tail probabilities, and finding cut-off values $k$ given probabilities when $\\mu$ and $\\sigma^2$ are known.",
      prereq: "6.3.1",
      interactiveLink: "interactives/6_3_lesson2.html",
      interactiveLabel: "Open Lesson 2: Forward (normalcdf) & Inverse (invNorm) with Known Parameters"
    },
    {
      id: "6.3.3",
      title: "Lesson 3: Standard Normal Z ~ N(0, 1), Standardisation & Unknown Parameters",
      desc: "Applying $Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$ and solving for unknown $\\mu$ and/or $\\sigma$ from given tail or interval probabilities.",
      prereq: "6.3.2",
      interactiveLink: "interactives/6_3_lesson3.html",
      interactiveLabel: "Open Lesson 3: Standard Normal Z ~ N(0, 1), Standardisation & Unknown Parameters"
    },
    {
      id: "6.3.4",
      title: "Lesson 4: Linear Transformations (aX + b) & Combinations (aX + bY)",
      desc: "Applying $aX + b \\sim N(a\\mu + b, a^2\\sigma^2)$ and $aX + bY \\sim N(a\\mu_X + b\\mu_Y, a^2\\sigma_X^2 + b^2\\sigma_Y^2)$ for independent normal variables, including $X_1 + X_2$ vs $2X$.",
      prereq: "6.3.3",
      interactiveLink: "interactives/6_3_lesson4.html",
      interactiveLabel: "Open Lesson 4: Linear Transformations (aX + b) & Combinations (aX + bY)"
    }
  ],
  questions: [
    // SKILL 6.3.1
    {
      id: "VJC-2025-P2-Q9a",
      skillId: "6.3.1",
      source: "VJC Prelim 2025 P2 Q9(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The continuous random variable $X$ follows $N(\\mu, \\sigma^2)$.<br>(a) Given that $P(X > k) = 0.45$, find the exact value of $P(X > 2\\mu - k)$.<br>(b) State the exact value of $P(X = \\mu)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(X > 2\\mu - k) =$",
          type: "text",
          placeholder: "Enter exact decimal",
          hint: "By symmetry about μ, P(X < 2μ - k) = P(X > k) = 0.45",
          symbols: [],
          accepted: ["0.55", "11/20"],
          traps: [
            {
              match: ["0.45"],
              msg: "Symmetry Trap: $P(X < 2\\mu - k) = 0.45$, so $P(X > 2\\mu - k) = 1 - 0.45 = 0.55$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) $P(X = \\mu) =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "For any continuous random variable, the probability at a single exact point is 0",
          symbols: [],
          accepted: ["0"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> By symmetry about $\\mu$, $P(X < 2\\mu - k) = P(X > k) = 0.45$, so $P(X > 2\\mu - k) = 1 - 0.45 = 0.55$.<br><strong>(b)</strong> Since $X$ is continuous, $P(X = \\mu) = 0$.`
    },

    // SKILL 6.3.2
    {
      id: "HCI-2025-P2-Q9ab",
      skillId: "6.3.2",
      source: "HCI Prelim 2025 P2 Q9(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The masses $X$ (in grams) of peaches harvested at an orchard follow $N(185, 14^2)$.<br>(a) Find $P(170 < X < 205)$ (to 3 significant figures).<br>(b) The heaviest $12\\%$ of peaches are graded as "Premium". Find the minimum mass $k$ (in grams, to 3 significant figures) required for a peach to be graded as Premium.`,
      parts: [
        {
          id: "p1",
          label: "(a) $P(170 < X < 205) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Use normalcdf(170, 205, 185, 14)",
          symbols: [],
          accepted: ["0.781"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Minimum mass $k$ (g) =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "P(X > k) = 0.12 ⇔ P(X < k) = 0.88; use invNorm(0.88, 185, 14)",
          symbols: [],
          accepted: ["201"],
          traps: [
            {
              match: ["169"],
              msg: "Tail Direction Trap: $169\\text{ g}$ is the lightest $12\\%$ ($\\text{invNorm}(0.12)$). For the heaviest $12\\%$, use left-tail area $0.88$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $P(170 < X < 205) = 0.781$.<br><strong>(b)</strong> $P(X > k) = 0.12 \\Rightarrow P(X < k) = 0.88 \\Rightarrow k = 201.45 \\approx 201\\text{ g}$.`
    },

    // SKILL 6.3.3
    {
      id: "VJC-2025-P2-Q9b",
      skillId: "6.3.3",
      source: "VJC Prelim 2025 P2 Q9(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The random variable $X$ follows $N(4, \\sigma^2)$. Given that $P(1 < X < 4) = 0.2475$, find the value of $\\sigma$ (to 3 significant figures).`,
      parts: [
        {
          id: "p1",
          label: "$\\sigma =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Since μ = 4, P(X < 1) = 0.5 - 0.2475 = 0.2525",
          symbols: [],
          accepted: ["4.50", "4.5"],
          traps: []
        }
      ],
      solutionHtml: `Since $\\mu = 4$, $P(X < 1) = 0.5 - 0.2475 = 0.2525$. Standardising gives $\\frac{1 - 4}{\\sigma} = \\Phi^{-1}(0.2525) \\approx -0.66664 \\Rightarrow \\sigma \\approx 4.50$.`
    },
    {
      id: "NYJC-2025-P2-Q11a",
      skillId: "6.3.3",
      source: "NYJC Prelim 2025 P2 Q11(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A machine grades apples according to their normally distributed mass $X \\sim N(\\mu, \\sigma^2)$ in grams. Apples exceeding $120\\text{ g}$ account for $15\\%$ of the harvest and apples less than $80\\text{ g}$ account for $10\\%$.<br>Find the values of $\\mu$ and $\\sigma$ (to 3 significant figures).`,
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
          hint: "Eliminate μ from 120 - μ = 1.03643σ and 80 - μ = -1.28155σ",
          symbols: [],
          accepted: ["17.3"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{120 - \\mu}{\\sigma} = 1.03643$ and $\\frac{80 - \\mu}{\\sigma} = -1.28155$. Subtracting gives $40 = 2.31798\\sigma \\Rightarrow \\sigma \\approx 17.3$, and $\\mu = 120 - 1.03643(17.256) \\approx 102$.`
    },
    {
      id: "RI-2025-P2-Q7a",
      skillId: "6.3.3",
      source: "RI Prelim 2025 P2 Q7(a)",
      tier: 2,
      ao: "AO2",
      promptHtml: `The mass, in grams, of a regular packet of potato chips follows $N(100, \\sigma^2)$ where $\\sigma > 0$.<br>If the probability of the mass of a randomly chosen packet not exceeding $(100 - \\sigma^2)$ grams is less than $0.2$, find the possible range of values of $\\sigma$ (to 3 significant figures).`,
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
              msg: "Inequality Flip Trap: $P(Z \\le -\\sigma) < 0.2 \\Rightarrow -\\sigma < -0.84162 \\Rightarrow \\sigma > 0.842$."
            }
          ]
        }
      ],
      solutionHtml: `$P(X \\le 100 - \\sigma^2) < 0.2 \\Rightarrow P(Z \\le -\\sigma) < 0.2 \\Rightarrow -\\sigma < -0.84162 \\Rightarrow \\sigma > 0.842$.`
    },

    // SKILL 6.3.4
    {
      id: "ASRJC-2025-P2-Q9ab",
      skillId: "6.3.4",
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
              msg: "Variance Scaling Trap: $\\text{Var}(2X + 3Y) = 2^2(36) + 3^2(25) = 369$, NOT $2(36) + 3(25)$!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $X - Y \\sim N(60, 61)$, so $P(X - Y > 65) \\approx 0.261$.<br><strong>(b)</strong> $2X + 3Y \\sim N(1220, 369) \\Rightarrow M = \\text{invNorm}(0.355, 1220, \\sqrt{369}) \\approx 1213$.`
    },
    {
      id: "DHS-2025-P2-Q10e",
      skillId: "6.3.4",
      source: "DHS Prelim 2025 P2 Q10(e)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Paying members' gym usage times follow $X \\sim N(95, 9.53^2)$ minutes, and trial members' usage times follow $W \\sim N(85, 80)$ minutes (variance $= 80$).<br>Find the probability (to 3 significant figures) that the total usage time spent by <strong>two randomly chosen paying members</strong> differs from <strong>twice the time spent by a randomly chosen trial member</strong> by at least $15$ minutes.`,
      parts: [
        {
          id: "p1",
          label: "$P(|(X_1 + X_2) - 2W| \\ge 15) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Var(X₁ + X₂ - 2W) = 2(9.53²) + 4(80)",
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
      solutionHtml: `Let $D = (X_1 + X_2) - 2W \\sim N(20,\\; 2(9.53^2) + 4(80)) = N(20, 501.6418)$.<br>$P(|D| \\ge 15) = 1 - P(-15 < D < 15) \\approx 0.647$.`
    },
    {
      id: "HCI-2025-P2-Q10cd",
      skillId: "6.3.4",
      source: "HCI Prelim 2025 P2 Q10(c)(d)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Wait times on three independent occasions are $W_1, W_2, W_3 \\sim N(5, 1^2)$ minutes, and $\\overline{W} = \\frac{W_1 + W_2 + W_3}{3}$.<br>Find the probability (to 3 significant figures) that $\\overline{W}$ is within $1$ minute of $W_1$.`,
      parts: [
        {
          id: "p1",
          label: "$P(|\\overline{W} - W_1| < 1) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Rewrite W̄ - W₁ = (1/3)W₂ + (1/3)W₃ - (2/3)W₁ so the terms are independent",
          symbols: [],
          accepted: ["0.779"],
          traps: [
            {
              match: ["0.651"],
              msg: "Dependence Trap: $\\overline{W}$ and $W_1$ share $W_1$. Rewrite $\\overline{W} - W_1 = \\frac{1}{3}W_2 + \\frac{1}{3}W_3 - \\frac{2}{3}W_1$ first, giving variance $\\frac{1 + 1 + 4}{9} = \\frac{2}{3}$."
            }
          ]
        }
      ],
      solutionHtml: `$\\overline{W} - W_1 = \\frac{1}{3}W_2 + \\frac{1}{3}W_3 - \\frac{2}{3}W_1 \\sim N\\left(0, \\frac{2}{3}\\right) \\Rightarrow P(|\\overline{W} - W_1| < 1) \\approx 0.779$.`
    }
  ]
};
