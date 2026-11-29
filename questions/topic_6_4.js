window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 6.4: SAMPLING
// ============================================================================
window.TOPIC_BANKS["6.4"] = {
  topicId: "6.4",
  topicTitle: "Topic 6.4 Sampling",
  skills: [
    {
      id: "6.4.1",
      title: "Lesson 1: Populations, Simple Random Sampling & Sample Mean X̄",
      desc: "Defining population and simple random sample in context (equal selection probability and independence) and properties $E(\\overline{X}) = \\mu$, $\\text{Var}(\\overline{X}) = \\frac{\\sigma^2}{n}$.",
      prereq: null,
      interactiveLink: "interactives/6_4_lesson1.html",
      interactiveLabel: "Open Lesson 1: Populations, Simple Random Sampling & Sample Mean X̄ (SG Election Context)"
    },
    {
      id: "6.4.2",
      title: "Lesson 2: Sample Mean from a Normal Population (X̄ vs. nX)",
      desc: "Applying exact distribution $\\overline{X} \\sim N\\left(\\mu, \\frac{\\sigma^2}{n}\\right)$ when $X \\sim N(\\mu, \\sigma^2)$, contrasting $\\overline{X}$ with $nX$, and finding minimum $n$.",
      prereq: "6.4.1",
      interactiveLink: "interactives/6_4_lesson2.html",
      interactiveLabel: "Open Lesson 2: Sample Mean from a Normal Population (X̄ vs. nX)"
    },
    {
      id: "6.4.3",
      title: "Lesson 3: The Central Limit Theorem (CLT) for Non-Normal Distributions",
      desc: "Using CLT to approximate $\\overline{X} \\approx N\\left(\\mu, \\frac{\\sigma^2}{n}\\right)$ and sample sums $\\sum X_i \\approx N(n\\mu, n\\sigma^2)$ when $n$ is sufficiently large ($n \\ge 30$).",
      prereq: "6.4.2",
      interactiveLink: "interactives/6_4_lesson3.html",
      interactiveLabel: "Open Lesson 3: The Central Limit Theorem (CLT) for Non-Normal Distributions"
    },
    {
      id: "6.4.4",
      title: "Lesson 4: Unbiased Estimates (x̄ & s²) from Raw & Coded Data",
      desc: "Computing unbiased estimates $\\bar{x} = \\frac{\\sum x}{n}$ and $s^2 = \\frac{1}{n-1}\\left(\\sum x^2 - \\frac{(\\sum x)^2}{n}\\right)$ from raw summaries or coded summaries $\\sum(x - a)$ and $\\sum(x - a)^2$.",
      prereq: "6.4.1",
      interactiveLink: "interactives/6_4_lesson4.html",
      interactiveLabel: "Open Lesson 4: Unbiased Estimates (x̄ & s²) from Raw & Coded Data"
    }
  ],
  questions: [
    // SKILL 6.4.1
    {
      id: "ASRJC-2025-P2-Q12b",
      skillId: "6.4.1",
      source: "ASRJC Prelim 2025 P2 Q12(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `During a quality control inspection, a manager selects a simple random sample of $40$ bags of flour filled by machine A.<br>What are the two defining conditions for this sample of $40$ bags to be a <strong>simple random sample</strong> in this context?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "Every bag of flour filled by machine A has an equal probability of being selected, and each selection is independent of the others.",
            "Every bag in the sample has the exact same mass as the population mean $\\mu$.",
            "The $40$ bags are taken consecutively from the conveyor belt every $5$ minutes.",
            "The sample size $n = 40$ is greater than $30$ so the distribution is normal."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `A simple random sample requires (1) every member of the population to have an equal chance of being chosen, and (2) selections to be independent of one another.`
    },

    // SKILL 6.4.2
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
              msg: "Sample Mean Variance Trap: $0.364$ uses variance $6^2$ (single kiwi). For the mean of $30$ kiwis, $\\overline{X} \\sim N\\left(110, \\frac{6^2}{30}\\right)$."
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
      promptHtml: `The catch of a Large fishing vessel on a trip is normally distributed with mean $540\\text{ kg}$ and standard deviation $110\\text{ kg}$.<br>In a random sample of $n$ trips, the probability that the <strong>average catch</strong> is less than $552\\text{ kg}$ is at least $0.7$. Find the <strong>least possible integer value</strong> of $n$.`,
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
      solutionHtml: `$\\overline{X} \\sim N\\left(540, \\frac{110^2}{n}\\right)$. $\\frac{12\\sqrt{n}}{110} \\ge \\Phi^{-1}(0.7) = 0.52440 \\Rightarrow \\sqrt{n} \\ge 4.807 \\Rightarrow n \\ge 23.11$, so least $n = 24$.`
    },

    // SKILL 6.4.3
    {
      id: "VJC-2024-P2-Q9bii",
      skillId: "6.4.3",
      source: "VJC Prelim 2024 P2 Q9(b)(ii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `At a fruit stall, the daily number of customers paying by PayNow has an unknown distribution with mean $12$ and variance $4.8$.<br>Over $30$ independent days, find the approximate probability (to 3 significant figures) that the <strong>mean daily number</strong> of PayNow customers exceeds $12.3$.`,
      parts: [
        {
          id: "p1",
          label: "$P(\\overline{X} > 12.3) \\approx$",
          type: "text",
          placeholder: "Enter value to 3 s.f.",
          hint: "By CLT (n = 30), X̄ ≈ N(12, 4.8 / 30)",
          symbols: [],
          accepted: ["0.227"],
          traps: []
        }
      ],
      solutionHtml: `Since $n = 30$ is sufficiently large, by Central Limit Theorem $\\overline{X} \\approx N\\left(12, \\frac{4.8}{30}\\right) = N(12, 0.16)$, giving $P(\\overline{X} > 12.3) \\approx 0.227$.`
    },
    {
      id: "NJC-2024-P2-Q7",
      skillId: "6.4.3",
      source: "NJC Prelim 2024 P2 Q7",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A random variable $X$ has unknown distribution with mean $\\mu$ and variance $36$. A random sample of $n$ independent observations of $X$ is taken.<br>Using the Central Limit Theorem, find the <strong>least integer value</strong> of $n$ such that $P(|\\overline{X} - \\mu| < 0.5) > 0.98$.`,
      parts: [
        {
          id: "p1",
          label: "Least integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "P(|Z| < 0.5√n / 6) > 0.98 ⇔ √n / 12 > Φ⁻¹(0.99)",
          symbols: [],
          accepted: ["780"],
          traps: [
            {
              match: ["550"],
              msg: "Two-Tail Area Trap: $P(|Z| < z) > 0.98$ leaves $0.01$ in each tail, so use $\\Phi^{-1}(0.99) = 2.32635$."
            }
          ]
        }
      ],
      solutionHtml: `By CLT, $\\overline{X} \\approx N\\left(\\mu, \\frac{36}{n}\\right)$. $\\frac{0.5}{6/\\sqrt{n}} > \\Phi^{-1}(0.99) = 2.32635 \\Rightarrow n > 779.03$, so least $n = 780$.`
    },

    // SKILL 6.4.4
    {
      id: "ASRJC-2025-P2-Q12a",
      skillId: "6.4.4",
      source: "ASRJC Prelim 2025 P2 Q12(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The masses, $x\\text{ kg}$, of a random sample of $40$ bags of flour are summarised by:<br>$$\\sum x = 60.32, \\qquad \\sum x^2 = 90.993$$<br>Find the unbiased estimates of the population mean $\\mu$ and population variance $\\sigma^2$ (to 3 significant figures).`,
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
              msg: "Bessel's Correction Trap: Divide by $n - 1 = 39$ (not $40$) for the unbiased estimate $s^2$."
            }
          ]
        }
      ],
      solutionHtml: `$\\bar{x} = \\frac{60.32}{40} = 1.508\\text{ kg}$, and $s^2 = \\frac{1}{39}\\left(90.993 - \\frac{60.32^2}{40}\\right) \\approx 0.000781\\text{ kg}^2$.`
    },
    {
      id: "NJC-2025-P2-Q10iii",
      skillId: "6.4.4",
      source: "NJC Prelim 2025 P2 Q10(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The heights, $x\\text{ cm}$, of a random sample of $48$ lunch boxes are summarised as:<br>$$\\sum (x - 13) = -3.6, \\qquad \\sum (x - 13)^2 = 12.02$$<br>Calculate the exact unbiased estimates of the population mean and population variance of the height of the lunch boxes.`,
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
          placeholder: "Enter exact decimal",
          hint: "s² = [12.02 - (-3.6)²/48] / 47",
          symbols: [],
          accepted: ["0.25", "1/4"],
          traps: []
        }
      ],
      solutionHtml: `$\\bar{x} = 13 + \\frac{-3.6}{48} = 12.925\\text{ cm}$, and $s^2 = \\frac{1}{47}\\left(12.02 - \\frac{(-3.6)^2}{48}\\right) = \\frac{11.75}{47} = 0.25\\text{ cm}^2$.`
    }
  ]
};
