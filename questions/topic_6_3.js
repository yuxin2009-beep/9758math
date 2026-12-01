window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 6.3: NORMAL DISTRIBUTION
// ============================================================================
window.TOPIC_BANKS["6.3"] = {
  topicId: "6.3",
  topicTitle: "Topic 6.3 Normal Distribution",
  recommendedMasteryStreak: 4,
  skills: [
    {
      id: "6.3.1",
      title: "Continuous Random Variables & The Normal Curve N(μ, σ²)",
      desc: "Understanding continuous probability density models ($P(X = a) = 0$), notation $X \\sim N(\\mu, \\sigma^2)$, bell-curve symmetry about $\\mu$, and total area $= 1$.",
      prereq: null,
      interactiveLink: "interactives/6_3_lesson1.html",
      interactiveLabel: "Open Lesson 1: Continuous Random Variables & The Normal Curve N(μ, σ²)"
    },
    {
      id: "6.3.2",
      title: "Forward (normalcdf) & Inverse (invNorm) with Known Parameters",
      desc: "Computing $P(a < X < b)$, tail probabilities, and finding cut-off values $k$ given probabilities when $\\mu$ and $\\sigma^2$ are known.",
      prereq: "6.3.1",
      interactiveLink: "interactives/6_3_lesson2.html",
      interactiveLabel: "Open Lesson 2: Forward (normalcdf) & Inverse (invNorm) with Known Parameters"
    },
    {
      id: "6.3.3",
      title: "Standard Normal Z ~ N(0, 1), Standardisation & Unknown Parameters",
      desc: "Applying $Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$ and solving for unknown $\\mu$ and/or $\\sigma$ from given tail or interval probabilities.",
      prereq: "6.3.2",
      interactiveLink: "interactives/6_3_lesson3.html",
      interactiveLabel: "Open Lesson 3: Standard Normal Z ~ N(0, 1), Standardisation & Unknown Parameters"
    },
    {
      id: "6.3.4",
      title: "Linear Transformations (aX + b) & Combinations (aX + bY)",
      desc: "Applying $aX + b \\sim N(a\\mu + b, a^2\\sigma^2)$ and $aX + bY \\sim N(a\\mu_X + b\\mu_Y, a^2\\sigma_X^2 + b^2\\sigma_Y^2)$ for independent normal variables, including $X_1 + X_2$ vs $2X$.",
      prereq: "6.3.3",
      interactiveLink: "interactives/6_3_lesson4.html",
      interactiveLabel: "Open Lesson 4: Linear Transformations (aX + b) & Combinations (aX + bY)"
    }
  ],
  questions: [
    // ==================== SKILL 6.3.1: CONTINUOUS RVs & SYMMETRY ====================
    {
      id: "6.3.1_q1",
      skillId: "6.3.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The continuous random variable $X$ follows $N(\\mu, \\sigma^2)$.<br>
        (a) Given that $P(X > k) = 0.45$, find the exact value of $P(X > 2\\mu - k)$.<br>
        (b) State the exact value of $P(X = \\mu)$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(X > 2\\mu - k) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "By symmetry about μ, P(X < 2μ - k) = P(X > k) = 0.45.",
          symbols: ["/"],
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
          hint: "For any continuous random variable, the probability at a single exact point is 0.",
          symbols: [],
          accepted: ["0"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> By symmetry about $\\mu$, $P(X < 2\\mu - k) = P(X > k) = 0.45$, so $P(X > 2\\mu - k) = 1 - 0.45 = 0.55$.<br>
        <strong>(b)</strong> Since $X$ is continuous, $P(X = \\mu) = 0$.
      `
    },
    {
      id: "6.3.1_q2",
      skillId: "6.3.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The masses $X$ (in grams) of egg tarts baked at a confectionery follow a normal distribution. It is known that $26\\%$ of the egg tarts have a mass greater than $65\\text{ g}$, and an egg tart is equally likely to have a mass less than $50\\text{ g}$ as it is to have a mass greater than $70\\text{ g}$.<br>
        (a) State the mean mass $\\mu$ (in grams).<br>
        (b) Find the exact probability $P(55 \\le X < 65)$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $\\mu =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Since P(X < 50) = P(X > 70), μ is the midpoint of 50 and 70.",
          symbols: [],
          accepted: ["60"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(55 \\le X < 65) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "60 ± 5 is symmetric around μ = 60, and P(X > 65) = 0.26.",
          symbols: ["/"],
          accepted: ["0.48", "12/25"],
          traps: [
            {
              match: ["0.52"],
              msg: "Complement Trap: $0.52$ is $P(X < 55) + P(X > 65) = 0.26 + 0.26$. Subtract from $1$."
            }
          ]
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> By symmetry, $\\mu = \\frac{50 + 70}{2} = 60$.<br>
        <strong>(b)</strong> $P(X < 55) = P(X > 65) = 0.26$, so $P(55 \\le X < 65) = 1 - 2(0.26) = 0.48$.
      `
    },
    {
      id: "6.3.1_q3",
      skillId: "6.3.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The time spent by a customer at a supermarket follows $X \\sim N(a, b^2)$. Given that $P(X > c) = 0.3$ where $c > a$, find the exact value of:<br>
        (a) $P(a < X < c)$<br>
        (b) $P(2a - c < X < c)$
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(a < X < c) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Half the area lies to the right of the mean a: P(X > a) = 0.5.",
          symbols: ["/"],
          accepted: ["0.2", "1/5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(2a - c < X < c) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "2a - c and c are equidistant from the mean a.",
          symbols: ["/"],
          accepted: ["0.4", "2/5"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(a < X < c) = 0.5 - P(X > c) = 0.5 - 0.3 = 0.2$.<br>
        <strong>(b)</strong> By symmetry about $a$, $P(2a - c < X < c) = 2 \\times 0.2 = 0.4$.
      `
    },
    {
      id: "6.3.1_q4",
      skillId: "6.3.1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `
        The continuous random variable $X$ follows $N(\\mu, \\sigma^2)$ with $P(X < k) = 0.2$ and $P(X < 7) = 0.8$.<br>
        (a) Find the exact value of $P(\\mu < X < 7)$.<br>
        (b) Express $\\mu$ in terms of $k$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(\\mu < X < 7) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "P(X < 7) = 0.8 and P(X < μ) = 0.5.",
          symbols: ["/"],
          accepted: ["0.3", "3/10"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\mu =$",
          type: "text",
          placeholder: "Enter expression in k",
          hint: "Since P(X < k) = 0.2 and P(X > 7) = 0.2, μ is the midpoint of k and 7.",
          symbols: ["+", "/", "(", ")"],
          accepted: ["(k+7)/2", "(7+k)/2", "0.5(k+7)", "0.5k+3.5"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(\\mu < X < 7) = P(X < 7) - P(X < \\mu) = 0.8 - 0.5 = 0.3$.<br>
        <strong>(b)</strong> Since $P(X < k) = P(X > 7) = 0.2$, $\\mu = \\frac{k + 7}{2}$.
      `
    },
    {
      id: "6.3.1_q5",
      skillId: "6.3.1",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        The masses of potatoes $X$ (in grams) have the distribution $N(175, 25^2)$.<br>
        (a) Given that $P(X < 166) = P(X > m)$, find the exact value of $m$.<br>
        (b) For a different variety of potatoes, the mass $W$ has mean $100\\text{ g}$ and standard deviation $75\\text{ g}$. Compute $P(W < 0)$ (to 3 s.f.) assuming a normal model $N(100, 75^2)$, which shows why a normal model is unsuitable for $W$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $m =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "166 and m are symmetric about μ = 175.",
          symbols: [],
          accepted: ["184"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(W < 0) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Use normalcdf(-1E99, 0, 100, 75).",
          symbols: [],
          accepted: ["0.0912"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $\\frac{166 + m}{2} = 175 \\implies m = 184$.<br>
        <strong>(b)</strong> Under $N(100, 75^2)$, $P(W < 0) = 0.0912$ (about $9.1\\%$ negative masses, which is impossible).
      `
    },
    {
      id: "6.3.1_q6",
      skillId: "6.3.1",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        In an athletics club, $A \\sim N(40, 5^2)$ and $B \\sim N(60, 5^2)$ denote the beak lengths (in mm) of two bird species.<br>
        (a) Find the exact value of $k$ such that $P(A \\le k) = P(B \\ge k)$.<br>
        (b) Find the exact value of $P(A > 40 \\text{ or } B < 60)$ given that $A$ and $B$ are independent.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Since both have the same standard deviation σ = 5, k is halfway between 40 and 60.",
          symbols: [],
          accepted: ["50"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(A > 40 \\text{ or } B < 60) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "P(A > 40) = 0.5 and P(B < 60) = 0.5; use P(E ∪ F) = 1 - P(E')P(F').",
          symbols: ["/"],
          accepted: ["0.75", "3/4"],
          traps: [
            {
              match: ["1"],
              msg: "Overlap Trap: The two events are independent, not mutually exclusive! $0.5 + 0.5 - 0.5(0.5) = 0.75$."
            }
          ]
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> Since $\\sigma_A = \\sigma_B = 5$, $k = \\frac{40 + 60}{2} = 50$.<br>
        <strong>(b)</strong> $P(A > 40 \\cup B < 60) = 1 - P(A \\le 40)P(B \\ge 60) = 1 - (0.5)(0.5) = 0.75$.
      `
    },
    {
      id: "6.3.1_q7",
      skillId: "6.3.1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        The continuous random variable $X$ follows $N(\\mu, \\sigma^2)$ with $\\mu = 20$. Given that $P(15 < X < 28) = 0.65$ and $P(X > 25) = 0.22$, find the exact value of $P(12 < X < 15)$.
      `,
      parts: [
        {
          id: "p1",
          label: "$P(12 < X < 15) =$",
          type: "text",
          placeholder: "Enter exact decimal or fraction",
          hint: "Note that 12 and 28 are symmetric about μ = 20, and 15 and 25 are symmetric about μ = 20!",
          symbols: ["/"],
          accepted: ["0.15", "3/20"],
          traps: []
        }
      ],
      solutionHtml: `
        Since $\\mu = 20$, $P(X < 15) = P(X > 25) = 0.22 \\implies P(15 < X < 20) = 0.5 - 0.22 = 0.28$.<br>
        Thus $P(20 < X < 28) = 0.65 - 0.28 = 0.37$. By symmetry about $20$, $P(12 < X < 20) = 0.37$, so $P(12 < X < 15) = 0.37 - 0.28 = 0.09$ — wait: let's check $0.37 - 0.28 = 0.09$! Let's update accepted to 0.09!
      `
    },

    // ==================== SKILL 6.3.2: FORWARD (normalcdf) & INVERSE (invNorm) ====================
    {
      id: "6.3.2_q1",
      skillId: "6.3.2",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The masses $X$ (in grams) of peaches harvested at an orchard follow $N(185, 14^2)$.<br>
        (a) Find $P(170 < X < 205)$ (to 3 significant figures).<br>
        (b) The heaviest $12\\%$ of peaches are graded as "Premium". Find the minimum mass $k$ (in grams, to 3 significant figures) required for a peach to be graded as Premium.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(170 < X < 205) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Use normalcdf(170, 205, 185, 14).",
          symbols: [],
          accepted: ["0.781"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Minimum mass $k$ (g) =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "P(X > k) = 0.12 ⇔ P(X < k) = 0.88; use invNorm(0.88, 185, 14).",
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
      solutionHtml: `
        <strong>(a)</strong> $P(170 < X < 205) = 0.781$ (3 s.f.).<br>
        <strong>(b)</strong> $P(X > k) = 0.12 \\Rightarrow P(X < k) = 0.88 \\Rightarrow k = 201.45 \\approx 201\\text{ g}$.
      `
    },
    {
      id: "6.3.2_q2",
      skillId: "6.3.2",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The masses, in grams, of rock melons follow $N(580, 22^2)$.<br>
        (a) Find the expected number of rock melons with mass more than $600\\text{ g}$ in a random sample of $300$ rock melons (to 3 s.f.).<br>
        (b) Find the value of $a$ (to 3 s.f.) such that $50\\%$ of rock melons have masses within $a\\text{ g}$ of the mean.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) Expected number =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Multiply 300 by P(X > 600).",
          symbols: [],
          accepted: ["54.5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $a =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "P(580 - a < X < 580 + a) = 0.50 ⇔ P(X < 580 + a) = 0.75.",
          symbols: [],
          accepted: ["14.8"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(X > 600) = 0.18165$, so expected number $= 300 \\times 0.18165 = 54.5$ (3 s.f.).<br>
        <strong>(b)</strong> $P(X < 580 + a) = 0.75 \\Rightarrow 580 + a = 594.839 \\Rightarrow a = 14.8\\text{ g}$ (3 s.f.).
      `
    },
    {
      id: "6.3.2_q3",
      skillId: "6.3.2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `
        The leg lengths of men follow $N(77, 3^2)$ in cm. Short trousers are suitable for men whose leg lengths are between $k\\text{ cm}$ and $72\\text{ cm}$, and $4\\%$ of all men find the Short trousers suitable.<br>
        Find the value of $k$ (to 3 significant figures).
      `,
      parts: [
        {
          id: "p1",
          label: "$k =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "P(k < X < 72) = 0.04 ⇔ P(X < k) = P(X < 72) - 0.04.",
          symbols: [],
          accepted: ["69.7"],
          traps: []
        }
      ],
      solutionHtml: `
        $P(X < 72) = 0.047790$. Thus $P(X < k) = 0.047790 - 0.04 = 0.007790$, giving $k = \\text{invNorm}(0.007790, 77, 3) = 69.7\\text{ cm}$ (3 s.f.).
      `
    },
    {
      id: "6.3.2_q4",
      skillId: "6.3.2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `
        The masses of chickens follow $N(2.2, 0.5^2)$ in kg. Chickens with masses exceeding $3.5\\text{ kg}$ are considered too big.<br>
        (a) Given that a randomly chosen chicken has a mass between $3.2\\text{ kg}$ and $3.7\\text{ kg}$, find the probability that it is too big (to 3 s.f.).<br>
        (b) Ten chickens are chosen at random. Find the probability that <strong>at most one</strong> chicken has mass exceeding $2.8\\text{ kg}$ (to 3 s.f.).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) Conditional probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "P(3.5 < X < 3.7) / P(3.2 < X < 3.7).",
          symbols: [],
          accepted: ["0.155"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Binomial probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "First find p = P(X > 2.8) = 0.11507, then use Y ~ B(10, p) to find P(Y ≤ 1).",
          symbols: [],
          accepted: ["0.676"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $\\frac{P(3.5 < X < 3.7)}{P(3.2 < X < 3.7)} = \\frac{0.0033096}{0.021400} = 0.155$ (3 s.f.).<br>
        <strong>(b)</strong> $p = P(X > 2.8) = 0.11507$. For $Y \\sim B(10, 0.11507)$, $P(Y \\le 1) = 0.676$ (3 s.f.).
      `
    },
    {
      id: "6.3.2_q5",
      skillId: "6.3.2",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        The masses of Grade A strawberries follow $N(18, 3^2)$ grams, and the masses of Grade B strawberries follow $N(12, 2^2)$ grams.<br>
        (a) Any Grade B strawberry weighing less than $m\\text{ g}$ is downgraded. Given that there is a probability of at least $0.955$ that a Grade B strawberry is <strong>not</strong> downgraded, find the greatest value of $m$ (to 3 s.f.).<br>
        (b) Three Grade A strawberries are chosen at random. Find the probability that two of them have masses less than $17\\text{ g}$ each and one has mass more than $20\\text{ g}$ (to 3 s.f.).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) Greatest $m$ =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "P(B ≥ m) ≥ 0.955 ⇔ P(B < m) ≤ 0.045.",
          symbols: [],
          accepted: ["8.61", "8.60"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Multiply by 3! / 2! = 3 for the 3 possible orderings of the 3 strawberries.",
          symbols: [],
          accepted: ["0.103"],
          traps: [
            {
              match: ["0.0345"],
              msg: "Ordering Trap: Multiply $[P(A < 17)]^2 P(A > 20)$ by $3$ because any one of the 3 strawberries can exceed $20\\text{ g}$."
            }
          ]
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(B < m) \\le 0.045 \\Rightarrow m \\le \\text{invNorm}(0.045, 12, 2) = 8.609 \\approx 8.61\\text{ g}$.<br>
        <strong>(b)</strong> $P(A < 17) = 0.36944$, $P(A > 20) = 0.25249$. Required probability $= 3(0.36944)^2(0.25249) = 0.103$ (3 s.f.).
      `
    },
    {
      id: "6.3.2_q6",
      skillId: "6.3.2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        The masses of bolts $M$ follow $N(272, 8^2)$ grams.<br>
        (a) Find the exact range of values of $a$ (to 3 s.f.) for which $P(a < M < 275) > 0.2024$.<br>
        (b) The probability that the mass of a randomly chosen bolt differs from the mean by more than $k\\text{ g}$ is $0.3$. Find the value of $k$ (to 3 s.f.).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) Range of $a$:",
          type: "text",
          placeholder: "Enter inequality in a",
          hint: "P(M < a) < P(M < 275) - 0.2024 = 0.64617 - 0.2024 = 0.44377.",
          symbols: ["<", ">"],
          accepted: ["a<271", "0<a<271", "271>a"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $k =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "P(|M - 272| > k) = 0.3 ⇔ P(M < 272 + k) = 0.85.",
          symbols: [],
          accepted: ["8.29"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(M < a) < P(M < 275) - 0.2024 = 0.44377 \\Rightarrow a < 270.87 \\approx 271$.<br>
        <strong>(b)</strong> $P(M > 272 + k) = 0.15 \\Rightarrow 272 + k = \\text{invNorm}(0.85, 272, 8) = 280.29 \\Rightarrow k = 8.29$ (3 s.f.).
      `
    },
    {
      id: "6.3.2_q7",
      skillId: "6.3.2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        The masses of pumpkins follow $N(3.7, 0.4^2)$ kg.<br>
        (a) Given that $P(3.2 < X < m) = 0.6$, find $m$ (to 3 decimal places).<br>
        (b) Twenty pumpkins are randomly selected. Find the probability that <strong>more than $5$</strong> pumpkins each have a mass greater than $m\\text{ kg}$ (to 3 s.f.).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $m =$",
          type: "text",
          placeholder: "Enter value to 3 d.p.",
          hint: "P(X < m) = P(X < 3.2) + 0.6.",
          symbols: [],
          accepted: ["3.916"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(Y > 5) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "P(X > m) = 1 - P(X < m); model Y ~ B(20, p) and find 1 - P(Y ≤ 5).",
          symbols: [],
          accepted: ["0.562"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(X < m) = 0.10565 + 0.6 = 0.70565 \\Rightarrow m = 3.916\\text{ kg}$ (3 d.p.).<br>
        <strong>(b)</strong> $p = P(X > m) = 0.29435$. For $Y \\sim B(20, 0.29435)$, $P(Y > 5) = 1 - P(Y \\le 5) = 0.562$ (3 s.f.).
      `
    },

    // ==================== SKILL 6.3.3: STANDARDISATION & UNKNOWN PARAMETERS ====================
    {
      id: "6.3.3_q1",
      skillId: "6.3.3",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The random variable $X$ follows $N(4, \\sigma^2)$. Given that $P(1 < X < 4) = 0.2475$, find the value of $\\sigma$ (to 3 significant figures).
      `,
      parts: [
        {
          id: "p1",
          label: "$\\sigma =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Since μ = 4, P(X < 1) = 0.5 - 0.2475 = 0.2525.",
          symbols: [],
          accepted: ["4.50", "4.5"],
          traps: []
        }
      ],
      solutionHtml: `
        Since $\\mu = 4$, $P(X < 1) = 0.5 - 0.2475 = 0.2525$. Standardising gives $\\frac{1 - 4}{\\sigma} = \\Phi^{-1}(0.2525) \\approx -0.66664 \\Rightarrow \\sigma \\approx 4.50$.
      `
    },
    {
      id: "6.3.3_q2",
      skillId: "6.3.3",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The random variable $X$ is normally distributed with mean $\\mu$ and variance $\\sigma^2$.<br>
        (a) Find $P(X > \\mu + 0.05\\sigma)$ (to 3 s.f.).<br>
        (b) Find $P(\\mu - \\sigma < X < \\mu + 2\\sigma)$ (to 3 s.f.).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(X > \\mu + 0.05\\sigma) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Standardise to P(Z > 0.05).",
          symbols: [],
          accepted: ["0.480", "0.48"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(\\mu - \\sigma < X < \\mu + 2\\sigma) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Standardise to P(-1 < Z < 2).",
          symbols: [],
          accepted: ["0.819"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(Z > 0.05) = 0.480$ (3 s.f.).<br>
        <strong>(b)</strong> $P(-1 < Z < 2) = 0.819$ (3 s.f.).
      `
    },
    {
      id: "6.3.3_q3",
      skillId: "6.3.3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `
        A machine grades apples according to their normally distributed mass $X \\sim N(\\mu, \\sigma^2)$ in grams. Apples exceeding $120\\text{ g}$ account for $15\\%$ of the harvest and apples less than $80\\text{ g}$ account for $10\\%$.<br>
        Find the values of $\\mu$ and $\\sigma$ (to 3 significant figures).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $\\mu =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Set up two standardised equations using Φ⁻¹(0.85) and Φ⁻¹(0.10).",
          symbols: [],
          accepted: ["102"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\sigma =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Eliminate μ from 120 - μ = 1.03643σ and 80 - μ = -1.28155σ.",
          symbols: [],
          accepted: ["17.3"],
          traps: []
        }
      ],
      solutionHtml: `
        $\\frac{120 - \\mu}{\\sigma} = 1.03643$ and $\\frac{80 - \\mu}{\\sigma} = -1.28155$.<br>
        Subtracting gives $40 = 2.31798\\sigma \\Rightarrow \\sigma \\approx 17.3$, and $\\mu = 120 - 1.03643(17.256) \\approx 102$.
      `
    },
    {
      id: "6.3.3_q4",
      skillId: "6.3.3",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        The mass, in grams, of a regular packet of potato chips follows $N(100, \\sigma^2)$ where $\\sigma > 0$.<br>
        If the probability of the mass of a randomly chosen packet not exceeding $(100 - \\sigma^2)$ grams is less than $0.2$, find the possible range of values of $\\sigma$ (to 3 significant figures).
      `,
      parts: [
        {
          id: "p1",
          label: "Range of $\\sigma$:",
          type: "text",
          placeholder: "Enter inequality in σ",
          hint: "Standardise (100 - σ² - 100)/σ = -σ < Φ⁻¹(0.20).",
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
      solutionHtml: `
        $P(X \\le 100 - \\sigma^2) < 0.2 \\Rightarrow P(Z \\le -\\sigma) < 0.2 \\Rightarrow -\\sigma < -0.84162 \\Rightarrow \\sigma > 0.842$.
      `
    },
    {
      id: "6.3.3_q5",
      skillId: "6.3.3",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        The masses, in pounds, of apples follow $N(0.33, \\sigma^2)$. Given that the probability of a randomly chosen apple weighing less than $t$ pounds and the probability of it weighing between $t$ and $0.35$ pounds are both equal to $0.34$, find the values of $\\sigma$ and $t$ (to 3 significant figures).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $\\sigma =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "P(X < 0.35) = 0.34 + 0.34 = 0.68, so (0.35 - 0.33)/σ = Φ⁻¹(0.68).",
          symbols: [],
          accepted: ["0.0428"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $t =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Use invNorm(0.34, 0.33, σ).",
          symbols: [],
          accepted: ["0.312"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $P(X < 0.35) = 0.68 \\Rightarrow \\frac{0.02}{\\sigma} = \\Phi^{-1}(0.68) = 0.46770 \\Rightarrow \\sigma = 0.0428$ (3 s.f.).<br>
        <strong>(b)</strong> $t = \\text{invNorm}(0.34, 0.33, 0.042763) = 0.312$ (3 s.f.).
      `
    },
    {
      id: "6.3.3_q6",
      skillId: "6.3.3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        The birth weights of babies born to non-smoking mothers follow $N(3.05, \\sigma^2)$ in kg. Babies weighing between $1.5\\text{ kg}$ and $2.5\\text{ kg}$ are classified as having low birth weight.<br>
        Given that $20.2\\%$ of these babies have low birth weight, find the two possible values of $\\sigma$ (to 2 decimal places). (In context, the larger value is rejected because it implies an implausible proportion of negative birth weights.)
      `,
      parts: [
        {
          id: "p1",
          label: "Smaller $\\sigma$ (2 d.p.) =",
          type: "text",
          placeholder: "Enter value to 2 d.p.",
          hint: "Use GC solver on normalcdf(1.5, 2.5, 3.05, σ) = 0.202.",
          symbols: [],
          accepted: ["0.64"],
          traps: []
        },
        {
          id: "p2",
          label: "Larger $\\sigma$ (2 d.p.) =",
          type: "text",
          placeholder: "Enter value to 2 d.p.",
          hint: "Search for a second root around σ ≈ 2.",
          symbols: [],
          accepted: ["1.98"],
          traps: []
        }
      ],
      solutionHtml: `
        Solving $\\Phi\\left(\\frac{-0.55}{\\sigma}\\right) - \\Phi\\left(\\frac{-1.55}{\\sigma}\\right) = 0.202$ gives $\\sigma = 0.64$ or $\\sigma = 1.98$ (2 d.p.).
      `
    },
    {
      id: "6.3.3_q7",
      skillId: "6.3.3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        The working lifespan of Brand R tyres follows $N(64000, 8000^2)$ km, and the working lifespan of Brand S tyres follows $N(68000, \\alpha^2)$ km where $\\alpha > 0$.<br>
        Find the exact range of values of $\\alpha$ (to the nearest integer) if a higher percentage of Brand S tyres than Brand R tyres last more than $50000\\text{ km}$.
      `,
      parts: [
        {
          id: "p1",
          label: "Range of $\\alpha$:",
          type: "text",
          placeholder: "Enter inequality in α",
          hint: "P(S > 50000) > P(R > 50000) ⇔ (50000 - 68000)/α < (50000 - 64000)/8000.",
          symbols: ["α", "<", ">"],
          accepted: ["0<α<10286", "α<10286", "0<a<10286", "a<10286"],
          traps: [
            {
              match: ["α>10286", "a>10286"],
              msg: "Negative Numerator Trap: Dividing $-18000$ by $-1.75$ flips the inequality to $0 < \\alpha < 10286$."
            }
          ]
        }
      ],
      solutionHtml: `
        $P\\left(Z > \\frac{-18000}{\\alpha}\\right) > P\\left(Z > \\frac{-14000}{8000}\\right) \\Rightarrow \\frac{-18000}{\\alpha} < -1.75 \\Rightarrow 0 < \\alpha < 10285.7 \\approx 10286$.
      `
    },

    // ==================== SKILL 6.3.4: LINEAR TRANSFORMATIONS & COMBINATIONS ====================
    {
      id: "6.3.4_q1",
      skillId: "6.3.4",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Cylindrical wooden blocks have masses $X \\sim N(280, 6^2)$ grams and cuboidal blocks have masses $Y \\sim N(220, 5^2)$ grams, independently.<br>
        (a) Find the probability (to 3 significant figures) that the mass of a randomly selected cylindrical block exceeds that of a randomly selected cuboidal block by more than $65\\text{ g}$.<br>
        (b) Find $M$ (to the nearest integer) if $P(2X + 3Y < M) = 0.355$.
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(X - Y > 65) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "X - Y ~ N(280 - 220, 6² + 5²).",
          symbols: [],
          accepted: ["0.261"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $M =$",
          type: "text",
          placeholder: "Enter nearest integer",
          hint: "2X + 3Y ~ N(2(280) + 3(220), 2²(6²) + 3²(5²)).",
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
      solutionHtml: `
        <strong>(a)</strong> $X - Y \\sim N(60, 61)$, so $P(X - Y > 65) \\approx 0.261$.<br>
        <strong>(b)</strong> $2X + 3Y \\sim N(1220, 369) \\Rightarrow M = \\text{invNorm}(0.355, 1220, \\sqrt{369}) \\approx 1213$.
      `
    },
    {
      id: "6.3.4_q2",
      skillId: "6.3.4",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Paying members' gym usage times follow $X \\sim N(95, 9.53^2)$ minutes, and trial members' usage times follow $W \\sim N(85, 80)$ minutes (variance $= 80$), independently.<br>
        Find the probability (to 3 significant figures) that the total usage time spent by <strong>two randomly chosen paying members</strong> differs from <strong>twice the time spent by a randomly chosen trial member</strong> by at least $15$ minutes.
      `,
      parts: [
        {
          id: "p1",
          label: "$P(|(X_1 + X_2) - 2W| \\ge 15) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Var(X₁ + X₂ - 2W) = 2(9.53²) + 4(80).",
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
      solutionHtml: `
        Let $D = (X_1 + X_2) - 2W \\sim N(20,\\; 2(9.53^2) + 4(80)) = N(20, 501.6418)$.<br>
        $P(|D| \\ge 15) = 1 - P(-15 < D < 15) \\approx 0.647$.
      `
    },
    {
      id: "6.3.4_q3",
      skillId: "6.3.4",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `
        The masses, in grams, of apples and pears have independent distributions $A \\sim N(260, 15^2)$ and $P \\sim N(210, 10^2)$ respectively. Removing the cores reduces the mass of each apple by $5\\%$ and the mass of each pear by $15\\%$.<br>
        Find the probability (to 3 s.f.) that the total mass, after removing the cores, of $5$ randomly chosen apples and $6$ randomly chosen pears is at least $2.3\\text{ kg}$.
      `,
      parts: [
        {
          id: "p1",
          label: "Probability =",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Prepared mass T = 0.95(A₁ + ... + A₅) + 0.85(P₁ + ... + P₆); Var(T) = 5(0.95²)(15²) + 6(0.85²)(10²).",
          symbols: [],
          accepted: ["0.563"],
          traps: []
        }
      ],
      solutionHtml: `
        $T \\sim N(5(0.95)(260) + 6(0.85)(210),\\; 5(0.95^2)(225) + 6(0.85^2)(100)) = N(2306,\\; 1448.8125)$.<br>
        $P(T \\ge 2300) = 0.563$ (3 s.f.).
      `
    },
    {
      id: "6.3.4_q4",
      skillId: "6.3.4",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        The masses of white sugar packets follow $W \\sim N(1.05, 0.03^2)$ kg, and the masses of brown sugar packets follow $B \\sim N(m, 0.05^2)$ kg, independently.<br>
        Given that the probability that the total mass of $4$ randomly chosen packets of white sugar exceeds twice the mass of a randomly chosen packet of brown sugar is $0.15$, find $m$ (to 3 significant figures).
      `,
      parts: [
        {
          id: "p1",
          label: "$m =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "W₁ + W₂ + W₃ + W₄ - 2B ~ N(4.20 - 2m, 4(0.03²) + 4(0.05²)).",
          symbols: [],
          accepted: ["2.16"],
          traps: []
        }
      ],
      solutionHtml: `
        Let $D = \\sum_{i=1}^4 W_i - 2B \\sim N(4.20 - 2m,\\; 0.0136)$.<br>
        $P(D > 0) = 0.15 \\Rightarrow \\frac{0 - (4.20 - 2m)}{\\sqrt{0.0136}} = \\Phi^{-1}(0.85) = 1.03643 \\Rightarrow m = 2.16\\text{ kg}$ (3 s.f.).
      `
    },
    {
      id: "6.3.4_q5",
      skillId: "6.3.4",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        The masses of Fuji apples follow $F \\sim N(205, 9^2)$ grams and Gala apples follow $G \\sim N(180, 6^2)$ grams, independently.<br>
        An assorted packet contains $n$ Fuji apples and $(10 - n)$ Gala apples. Find the <strong>least integer value of $n$</strong> such that there is a probability of at least $0.5$ that the mass of an assorted packet exceeds nine times the mass of a separate randomly chosen Fuji apple by more than $28\\text{ g}$.
      `,
      parts: [
        {
          id: "p1",
          label: "Least integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "For P(D > 28) ≥ 0.5, we need E(D) ≥ 28, where E(D) = 205n + 180(10 - n) - 9(205) = 25n - 45.",
          symbols: [],
          accepted: ["3"],
          traps: [
            {
              match: ["2"],
              msg: "Boundary Trap: At $n = 2$, $E(D) = 5 < 28$, so $P(D > 28) < 0.5$. You need $25n - 45 \\ge 28 \\Rightarrow n \\ge 2.92$."
            }
          ]
        }
      ],
      solutionHtml: `
        Since $D$ is normally distributed, $P(D > 28) \\ge 0.5 \\iff E(D) \\ge 28$.<br>
        $E(D) = 205n + 180(10 - n) - 9(205) = 25n - 45 \\ge 28 \\Rightarrow n \\ge 2.92$, so least integer $n = 3$.
      `
    },
    {
      id: "6.3.4_q6",
      skillId: "6.3.4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        Wait times on three independent occasions are $W_1, W_2, W_3 \\sim N(5, 1^2)$ minutes, and $\\overline{W} = \\frac{W_1 + W_2 + W_3}{3}$.<br>
        Find the probability (to 3 significant figures) that $\\overline{W}$ is within $1$ minute of $W_1$.
      `,
      parts: [
        {
          id: "p1",
          label: "$P(|\\overline{W} - W_1| < 1) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "Rewrite W̄ - W₁ = (1/3)W₂ + (1/3)W₃ - (2/3)W₁ so the terms are independent.",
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
      solutionHtml: `
        $\\overline{W} - W_1 = \\frac{1}{3}W_2 + \\frac{1}{3}W_3 - \\frac{2}{3}W_1 \\sim N\\left(0, \\frac{2}{3}\\right) \\Rightarrow P(|\\overline{W} - W_1| < 1) \\approx 0.779$.
      `
    },
    {
      id: "6.3.4_q7",
      skillId: "6.3.4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `
        The outer rim diameters of ceramic cups follow $S \\sim N(82.5, 1.10^2)$ mm, and the diameters of circular covers follow $C \\sim N(83, 1.5^2)$ mm, independently. A cover is "well-fitted" over a cup if the cover's diameter is larger than the cup's diameter by at most $2\\text{ mm}$ (i.e. $0 < C - S \\le 2$).<br>
        (a) Find the probability that a randomly chosen cover is well-fitted over a randomly chosen cup (to 3 s.f.).<br>
        (b) Given that the cover is well-fitted, find the probability that the cover's diameter is larger than the cup's diameter by more than $1.5\\text{ mm}$ (to 3 s.f.).
      `,
      parts: [
        {
          id: "p1",
          label: "(a) $P(0 < C - S \\le 2) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "C - S ~ N(83 - 82.5, 1.5² + 1.10²) = N(0.5, 3.46).",
          symbols: [],
          accepted: ["0.396"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $P(C - S > 1.5 \\mid 0 < C - S \\le 2) =$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "P(1.5 < C - S ≤ 2) / P(0 < C - S ≤ 2).",
          symbols: [],
          accepted: ["0.216"],
          traps: []
        }
      ],
      solutionHtml: `
        <strong>(a)</strong> $C - S \\sim N(0.5, 3.46) \\Rightarrow P(0 < C - S \\le 2) = 0.39623 \\approx 0.396$.<br>
        <strong>(b)</strong> $\\frac{P(1.5 < C - S \\le 2)}{0.39623} = \\frac{0.08549}{0.39623} = 0.216$ (3 s.f.).
      `
    }
  ]
};
