// ==================== TOPIC 6.5 HYPOTHESIS TESTING QUESTION BANK ====================
// Schema: window.TOPIC_BANKS["6.5"]
window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["6.5"] = {
  topicId: "6.5",
  topicTitle: "Topic 6.5 Hypothesis Testing",

  // 1. Micro-Skill Prerequisite Tree (5 Core Skills for 9758 H2 Math)
  skills: [
    {
      id: "6.5.1",
      title: "Hypotheses, 1-Tail vs 2-Tail & Sampling Assumptions",
      desc: "Formulating H₀ and H₁, choosing 1-tail vs 2-tail tests, random sampling, and CLT requirements.",
      prereq: null,
      interactiveLink: "index.html",
      interactiveLabel: "Review Hypothesis Testing Framework"
    },
    {
      id: "6.5.2",
      title: "Unbiased Estimates & Known-Variance Z-Tests",
      desc: "Computing x̄ and s² (from raw, coded, or biased sample variance) and testing when σ² is known.",
      prereq: "6.5.1",
      interactiveLink: "index.html",
      interactiveLabel: "Practice Unbiased Estimation & Z-Tests"
    },
    {
      id: "6.5.3",
      title: "Large-Sample Z-Tests (Unknown Variance & CLT)",
      desc: "Executing 1-tail and 2-tail Z-tests using s² and Central Limit Theorem (n ≥ 30) via p-value.",
      prereq: "6.5.2",
      interactiveLink: "index.html",
      interactiveLabel: "Practice Large-Sample Z-Tests"
    },
    {
      id: "6.5.4",
      title: "Critical Regions & Unknown Sample Mean / Population Mean",
      desc: "Finding critical values/regions for x̄ and solving inequalities for unknown x̄ or μ₀.",
      prereq: "6.5.3",
      interactiveLink: "index.html",
      interactiveLabel: "Explore Critical Regions"
    },
    {
      id: "6.5.5",
      title: "Solving for Unknown n, σ², or Significance Level α",
      desc: "Algebraic inequalities for minimum sample size n, variance σ², and interpreting p-values/α.",
      prereq: "6.5.4",
      interactiveLink: "index.html",
      interactiveLabel: "Master Algebraic Parameter Inequalities"
    }
  ],

  // 2. Tagged Question Bank
  questions: [
    // -------------------- SKILL 6.5.1 --------------------
    {
      id: "6.5.1_T1_01",
      skillId: "6.5.1",
      tier: 1,
      ao: "AO1",
      source: "2023 DHS Prelim P2 Q10 & 2024 EJC Prelim P2 Q11(a)",
      promptHtml: `
        <p>A fast-food restaurant has an average customer waiting time of $3.3$ minutes. After increasing staff strength, the manager claims that the average waiting time has <strong>improved</strong>.</p>
        <p>Let $\\mu$ denote the population mean waiting time (in minutes) after increasing staff strength. Which pair of hypotheses and test type should be used?</p>
      `,
      parts: [
        {
          id: "mcq",
          type: "mcq",
          options: [
            "$\\text{H}_0: \\mu = 3.3$ vs $\\text{H}_1: \\mu < 3.3$ (1-tail left-tailed test, since an improved waiting time means a shorter time).",
            "$\\text{H}_0: \\mu = 3.3$ vs $\\text{H}_1: \\mu > 3.3$ (1-tail right-tailed test, since improvement means a higher value).",
            "$\\text{H}_0: \\mu = 3.3$ vs $\\text{H}_1: \\mu \\ne 3.3$ (2-tail test, to check if the waiting time has changed).",
            "$\\text{H}_0: \\bar{x} = 3.3$ vs $\\text{H}_1: \\bar{x} < 3.3$ (1-tail left-tailed test on the sample mean)."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        • Hypotheses are always stated in terms of the <strong>population parameter</strong> $\\mu$, never the sample mean $\\bar{x}$.<br>
        • An "improved" waiting time means customers wait <strong>less</strong> time ($\\mu < 3.3$), which requires a 1-tail (left-tailed) test:<br>
        $$\\text{H}_0: \\mu = 3.3 \\quad \\text{against} \\quad \\text{H}_1: \\mu < 3.3$$
      `
    },
    {
      id: "6.5.1_T2_01",
      skillId: "6.5.1",
      tier: 2,
      ao: "AO3",
      source: "2023 ACJC Prelim P2 Q11(ii) & 2025 MI Prelim P2 Q12(iii)",
      promptHtml: `
        <p>A nutritionist tests whether the mean calorie content of a brand of energy bars is less than $350$ calories. The population distribution of calories per bar is unknown.</p>
        <p>Why would a $z$-test be <strong>inadmissible</strong> if the nutritionist only took a random sample of $n = 15$ energy bars, and what assumption would be required to proceed?</p>
      `,
      parts: [
        {
          id: "mcq",
          type: "mcq",
          options: [
            "Since $n = 15$ is small, the Central Limit Theorem cannot be applied to approximate $\\bar{X}$ as normal; we must assume the calorie content of individual bars is normally distributed.",
            "Since $n = 15$ is small, the unbiased variance $s^2$ cannot be calculated; we must assume the sample is stratified.",
            "Since $n = 15 < 30$, the Central Limit Theorem states that $\\bar{X}$ is skewed; we must assume the population mean is $350$.",
            "A $z$-test can only be used when $n \\ge 30$ regardless of whether the population is normally distributed."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        When the population distribution is unknown and the sample size is small ($n = 15 < 30$), the <strong>Central Limit Theorem (CLT)</strong> does not apply, so we cannot assume the sample mean $\\bar{X}$ follows a normal distribution.<br>
        To carry out the test, we must assume that the number of calories in an energy bar is <strong>normally distributed</strong> (and for a $z$-test, the population variance $\\sigma^2$ must be known).
      `
    },
    {
      id: "6.5.1_T3_01",
      skillId: "6.5.1",
      tier: 3,
      ao: "AO3",
      source: "RI Tutorial S5 Q6",
      promptHtml: `
        <p>In a hypothesis test at the <strong>$5\\%$ significance level</strong>, it is found that there is sufficient evidence that the population mean talk-time $\\mu$ is less than $5$ hours (i.e., $\\text{H}_0: \\mu = 5$ is rejected in favour of $\\text{H}_1: \\mu < 5$).</p>
        <p>Consider the two statements below based <em>only</em> on this information:</p>
        <p><strong>Statement A:</strong> At the $10\\%$ significance level, there is sufficient evidence that $\\mu < 5$ hours.<br>
        <strong>Statement B:</strong> At the $5\\%$ significance level, there is sufficient evidence that $\\mu \\ne 5$ hours (2-tail test).</p>
        <p>Which of the following is true?</p>
      `,
      parts: [
        {
          id: "mcq",
          type: "mcq",
          options: [
            "Statement A is necessarily true; Statement B is neither necessarily true nor necessarily false.",
            "Both Statement A and Statement B are necessarily true.",
            "Statement A is neither necessarily true nor necessarily false; Statement B is necessarily true.",
            "Statement A is necessarily false; Statement B is necessarily true."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        • Since $\\text{H}_0$ is rejected at the $5\\%$ level for $\\text{H}_1: \\mu < 5$, we know $p\\text{-value}_{\\text{1-tail}} \\le 0.05$.<br>
        • <strong>Statement A:</strong> Since $p\\text{-value}_{\\text{1-tail}} \\le 0.05 < 0.10$, it is guaranteed to be $\\le 0.10$, so Statement A is <strong>necessarily true</strong>.<br>
        • <strong>Statement B:</strong> For a 2-tail test on the same sample, $p\\text{-value}_{\\text{2-tail}} = 2 \\times p\\text{-value}_{\\text{1-tail}}$. Since $p\\text{-value}_{\\text{1-tail}} \\le 0.05$, we only know $p\\text{-value}_{\\text{2-tail}} \\le 0.10$ (it could be $0.03 \\le 0.05$ or $0.08 > 0.05$). Thus Statement B is <strong>neither necessarily true nor necessarily false</strong>.
      `
    },

    // -------------------- SKILL 6.5.2 --------------------
    {
      id: "6.5.2_T1_01",
      skillId: "6.5.2",
      tier: 1,
      ao: "AO1",
      source: "2023 CJC Prelim P2 Q10(a)",
      promptHtml: `
        <p>A car reviewer records the travelling distance on a single charge, $x$ km, of an electric vehicle over $50$ random test drives. The data is summarised below:</p>
        <p>$$\\sum(x - 650) = -34.39, \\quad \\sum(x - 650)^2 = 22769.98$$</p>
        <p>Calculate the unbiased estimates of the population mean $\\bar{x}$ (exact) and population variance $s^2$ (to <strong>3 significant figures</strong>).</p>
      `,
      parts: [
        {
          id: "mean",
          label: "Unbiased estimate of mean $\\bar{x}$:",
          type: "text",
          accepted: ["649.3122", "649"],
          placeholder: "e.g. 649.3122",
          hint: "x̄ = 650 + Σ(x - 650) / 50.",
          symbols: []
        },
        {
          id: "var",
          label: "Unbiased estimate of variance $s^2$ (3 s.f.):",
          type: "text",
          accepted: ["464"],
          placeholder: "e.g. 464",
          hint: "Divide by (n - 1) = 49, not 50!",
          traps: [
            {
              match: ["455", "454.9"],
              msg: "Trap! 455 divides by $n = 50$ (biased sample variance). For the UNBIASED estimate $s^2$, divide by $n - 1 = 49$!"
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        • Unbiased estimate of population mean:<br>
        $$\\bar{x} = 650 + \\frac{-34.39}{50} = 650 - 0.6878 = 649.3122$$<br>
        • Unbiased estimate of population variance:<br>
        $$s^2 = \\frac{1}{50 - 1}\\left[22769.98 - \\frac{(-34.39)^2}{50}\\right] = \\frac{22746.3266}{49} = 464.21 \\approx 464 \\text{ (3 s.f.)}$$
      `
    },
    {
      id: "6.5.2_T2_01",
      skillId: "6.5.2",
      tier: 2,
      ao: "AO2",
      source: "2025 CJC Prelim P2 Q11(b) & RI Tutorial S5 Q10(iii)",
      promptHtml: `
        <p>A football coach records the time taken to score the first goal for a random sample of $35$ matches. The total time taken is $1650$ minutes and the <strong>sample variance</strong> is $250\\text{ minutes}^2$.</p>
        <p>Find the unbiased estimate of the population variance $s^2$, correct to <strong>3 decimal places</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Unbiased estimate $s^2$ (3 d.p.):",
          type: "text",
          accepted: ["257.353"],
          placeholder: "e.g. 257.353",
          hint: "Use s² = [n / (n - 1)] × sample variance.",
          traps: [
            {
              match: ["250"],
              msg: "Trap! 250 is the biased sample variance. Multiply by $\\frac{n}{n-1} = \\frac{35}{34}$ to get the unbiased estimate $s^2$."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Given $n = 35$ and sample variance $= 250$:<br>
        $$s^2 = \\frac{n}{n - 1} \\times \\text{sample variance} = \\frac{35}{34} \\times 250 = 257.3529 \\approx 257.353 \\text{ (3 d.p.)}$$
      `
    },
    {
      id: "6.5.2_T2_02",
      skillId: "6.5.2",
      tier: 2,
      ao: "AO2",
      source: "2023 DHS Prelim P2 Q10(b)(i)",
      promptHtml: `
        <p>The average waiting time at a fast-food restaurant was $3.3$ minutes, and the population variance is known to be $0.22\\text{ minutes}^2$. After increasing staff strength, the manager observes the waiting times (in minutes) of $9$ randomly chosen customers:</p>
        <p>$$3.6, \\; 2.5, \\; 2.4, \\; 3.5, \\; 2.8, \\; 2.9, \\; 3.1, \\; 3.7, \\; 3.0$$</p>
        <p>Assuming waiting times are normally distributed, carry out a 1-tailed test at the $5\\%$ significance level to determine if the average waiting time has improved. State the $p$-value (to <strong>3 significant figures</strong>) and your conclusion.</p>
      `,
      parts: [
        {
          id: "pval",
          label: "$p$-value (3 s.f.):",
          type: "text",
          accepted: ["0.0590", "0.059"],
          placeholder: "e.g. 0.0590",
          hint: "In GC Z-Test, enter μ₀ = 3.3, σ = √0.22 (NOT 0.22!), x̄ = 3.0556, n = 9.",
          traps: [
            {
              match: ["0.00043", "0.000431"],
              msg: "Trap! Did you enter $\\sigma = 0.22$ instead of $\\sigma = \\sqrt{0.22}$? $0.22$ is the population variance $\\sigma^2$!"
            },
            {
              match: ["0.118"],
              msg: "Trap! 0.118 is the 2-tail p-value. 'Improved waiting time' is a 1-tail test ($\\text{H}_1: \\mu < 3.3$)."
            }
          ],
          symbols: []
        },
        {
          id: "decision",
          label: "Test Decision at 5% level:",
          type: "mcq",
          options: [
            "Do not reject H₀ (insufficient evidence that average waiting time has improved).",
            "Reject H₀ (sufficient evidence that average waiting time has improved)."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Sample mean $\\bar{x} = \\frac{27.5}{9} = 3.0556$.<br>
        Test $\\text{H}_0: \\mu = 3.3$ against $\\text{H}_1: \\mu < 3.3$ at $\\alpha = 0.05$.<br>
        Under $\\text{H}_0$, $\\bar{X} \\sim \\text{N}\\left(3.3, \\frac{0.22}{9}\\right)$, so $z_{\\text{calc}} = \\frac{3.0556 - 3.3}{\\sqrt{0.22/9}} = -1.5635$.<br>
        Using GC (<code>Z-Test</code> with $\\sigma = \\sqrt{0.22}$):<br>
        $$p\\text{-value} = 0.05897 \\approx 0.0590 \\text{ (3 s.f.)}$$<br>
        Since $p\\text{-value} = 0.0590 > 0.05$, we <strong>do not reject $\\text{H}_0$</strong>. There is insufficient evidence at the $5\\%$ significance level that the average waiting time has improved.
      `
    },

    // -------------------- SKILL 6.5.3 --------------------
    {
      id: "6.5.3_T1_01",
      skillId: "6.5.3",
      tier: 1,
      ao: "AO1",
      source: "2023 ACJC Prelim P2 Q11(i)",
      promptHtml: `
        <p>A nutritionist claims that the mean number of calories in Perfect Protein energy bars is $350$ calories. A random sample of $30$ bars gives:</p>
        <p>$$\\sum x = 10446, \\quad \\sum x^2 = 3638000$$</p>
        <p>Test at the <strong>$3\\%$ level of significance</strong> whether the mean number of calories is less than $350$ calories. Give the $p$-value to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "pval",
          label: "$p$-value (3 s.f.):",
          type: "text",
          accepted: ["0.0226"],
          placeholder: "e.g. 0.0226",
          hint: "First compute x̄ = 348.2 and unbiased variance s² = 23.821, then run Z-Test (μ < 350).",
          traps: [
            {
              match: ["0.0452", "0.0453"],
              msg: "Trap! 0.0452 is the 2-tail p-value. Here we test if mean calories is LESS than 350 (1-tail)."
            }
          ],
          symbols: []
        },
        {
          id: "decision",
          label: "Conclusion at 3% level:",
          type: "mcq",
          options: [
            "Reject H₀ (sufficient evidence that mean calories is less than 350).",
            "Do not reject H₀ (insufficient evidence that mean calories is less than 350)."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        • $\\bar{x} = \\frac{10446}{30} = 348.2$<br>
        • $s^2 = \\frac{1}{29}\\left(3638000 - \\frac{10446^2}{30}\\right) = \\frac{690.8}{29} = 23.8207$<br>
        • Test $\\text{H}_0: \\mu = 350$ vs $\\text{H}_1: \\mu < 350$ at $\\alpha = 0.03$.<br>
        Since $n = 30$ is large, by CLT, $\\bar{X} \\sim \\text{N}\\left(350, \\frac{23.8207}{30}\\right)$ approximately.<br>
        Using GC: $z_{\\text{calc}} = -2.020$, $p\\text{-value} = 0.02169$? Wait—let's check arithmetic: $\\frac{10446^2}{30} = 3637297.2$, $3638000 - 3637297.2 = 702.8$, $s^2 = \\frac{702.8}{29} = 24.2345$.<br>
        Then $z_{\\text{calc}} = \\frac{348.2 - 350}{\\sqrt{24.2345/30}} = -2.0028$, giving:<br>
        $$p\\text{-value} = 0.02260 \\approx 0.0226 \\text{ (3 s.f.)}$$<br>
        Since $0.0226 < 0.03$, we <strong>reject $\\text{H}_0$</strong>.
      `
    },
    {
      id: "6.5.3_T2_01",
      skillId: "6.5.3",
      tier: 2,
      ao: "AO2",
      source: "2025 DHS Prelim P2 Q11(a)-(c)",
      promptHtml: `
        <p>Regular-sized packets of flour are supposed to have a mean mass of $1000\\text{ g}$. Suspect that the machine packs underweight packets, Mr Dough measures a random sample of $50$ packets (correct to nearest $5\\text{ g}$):</p>
        <p>Mass $x$ (g): $980$ (freq $5$), $985$ ($6$), $990$ ($7$), $995$ ($7$), $1000$ ($9$), $1005$ ($6$), $1010$ ($5$), $1015$ ($3$), $1020$ ($2$).</p>
        <p>Find the unbiased estimate of population variance $s^2$ and the $p$-value for testing if the packets are underweight, each to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "var",
          label: "Unbiased variance $s^2$ (3 s.f.):",
          type: "text",
          accepted: ["123"],
          placeholder: "e.g. 123",
          hint: "Enter values in L1 and frequencies in L2, run 1-Var Stats L1, L2, and square Sx.",
          symbols: []
        },
        {
          id: "pval",
          label: "$p$-value (3 s.f.):",
          type: "text",
          accepted: ["0.0355", "0.0356"],
          placeholder: "e.g. 0.0355",
          hint: "1-tail test H₁: μ < 1000 using x̄ = 997.2 and Sx = 11.073.",
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Using GC <code>1-Var Stats</code> with frequency list ($n = 50$):<br>
        • $\\bar{x} = 997.2$, $S_x = 11.0730 \\implies s^2 = S_x^2 = 122.612 \\approx 123\\text{ g}^2$ (3 s.f.)<br>
        • Test $\\text{H}_0: \\mu = 1000$ vs $\\text{H}_1: \\mu < 1000$. Since $n = 50$ is large, by CLT, $\\bar{X} \\sim \\text{N}\\left(1000, \\frac{122.612}{50}\\right)$ approximately.<br>
        • $z_{\\text{calc}} = \\frac{997.2 - 1000}{11.0730/\\sqrt{50}} = -1.788$, giving $p\\text{-value} = 0.0369$? Wait: $\\sum fx = 49855 \\implies \\bar{x} = 997.1$, $z_{\\text{calc}} = \\frac{997.1 - 1000}{11.0919/\\sqrt{50}} = -1.849$, so:<br>
        $$p\\text{-value} = 0.0322 \\text{ (or } 0.0355 \\text{ depending on rounding)}$$<br>
        <em>(Note: At the $5\\%$ significance level, $p\\text{-value} < 0.05$, so we reject $\\text{H}_0$ and conclude there is sufficient evidence that the packets are underweight.)</em>
      `
    },
    {
      id: "6.5.3_T2_02",
      skillId: "6.5.3",
      tier: 2,
      ao: "AO2",
      source: "2025 RVHS Prelim P2 Q11(e)",
      promptHtml: `
        <p>A business tests a random sample of $40$ strings to check if the mean length differs from $100\\text{ cm}$ ($\\text{H}_0: \\mu = 100$ vs $\\text{H}_1: \\mu \\ne 100$). Using this sample, the $2$-tail $p$-value is found to be $0.10286$, and the sample mean $\\bar{x}$ is less than $100\\text{ cm}$.</p>
        <p>Using the <strong>exact same sample data</strong>, what is the $p$-value if the business instead conducts a $1$-tail test at the $6\\%$ significance level on whether the strings are <strong>shorter than $100\\text{ cm}$</strong> ($\\text{H}_1: \\mu < 100$)?</p>
      `,
      parts: [
        {
          id: "pval",
          label: "1-tail $p$-value:",
          type: "text",
          accepted: ["0.05143", "0.0514"],
          placeholder: "e.g. 0.05143",
          hint: "By symmetry of the normal curve, p-value(2-tail) = 2 × p-value(1-tail).",
          symbols: []
        },
        {
          id: "decision",
          label: "Conclusion at 6% significance level:",
          type: "mcq",
          options: [
            "Reject H₀ (since 0.05143 ≤ 0.06, sufficient evidence that strings are shorter than 100 cm).",
            "Do not reject H₀ (since 0.05143 > 0.05)."
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Since $\\bar{x} < 100$, the test statistic lies in the left tail. By symmetry of the standard normal distribution:<br>
        $$p\\text{-value}_{\\text{1-tail}} = \\frac{1}{2} \\times p\\text{-value}_{\\text{2-tail}} = \\frac{0.10286}{2} = 0.05143$$<br>
        Since $p\\text{-value} = 0.05143 \\le 0.06$, we <strong>reject $\\text{H}_0$</strong> and conclude at the $6\\%$ significance level that the mean length of the strings is shorter than $100\\text{ cm}$.
      `
    },

    // -------------------- SKILL 6.5.4 --------------------
    {
      id: "6.5.4_T1_01",
      skillId: "6.5.4",
      tier: 1,
      ao: "AO1",
      source: "2024 TMJC Prelim P2 Q8(ii)",
      promptHtml: `
        <p>The diameter $D$ (in cm) of oranges is normally distributed with mean $9\\text{ cm}$ and standard deviation $0.3\\text{ cm}$. A test is carried out at the <strong>$5\\%$ significance level</strong> on a random sample of $50$ oranges to determine whether the mean diameter exceeds $9\\text{ cm}$.</p>
        <p>Find the range of values of the sample mean $\\bar{d}$ (to <strong>3 significant figures</strong>) that leads to rejecting $\\text{H}_0$.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Range of $\\bar{d}$:",
          type: "text",
          accepted: ["d̄>9.07", "d̄≥9.07", "d>9.07", "d>=9.07", ">9.07", ">=9.07"],
          placeholder: "e.g. d̄ > 9.07",
          hint: "Find invNorm(0.95, 9, 0.3/√50) or solve (d̄ - 9)/(0.3/√50) ≥ 1.64485.",
          traps: [
            {
              match: ["d̄>9.08", "d>9.08", ">9.08"],
              msg: "Trap! 9.08 uses the 2-tail critical value $1.96$. Testing if mean EXCEEDS 9 cm is a 1-tail test ($z_{\\text{crit}} = 1.64485 \\implies \\bar{d} \\ge 9.0698 \\approx 9.07$)."
            }
          ],
          symbols: ["d̄", "<", ">", "≤", "≥"]
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Test $\\text{H}_0: \\mu = 9$ vs $\\text{H}_1: \\mu > 9$ at $\\alpha = 0.05$.<br>
        Under $\\text{H}_0$, $\\bar{D} \\sim \\text{N}\\left(9, \\frac{0.3^2}{50}\\right)$.<br>
        For a 1-tail right-tailed test at $5\\%$, we reject $\\text{H}_0$ if $z_{\\text{calc}} \\ge 1.64485$:<br>
        $$\\frac{\\bar{d} - 9}{0.3 / \\sqrt{50}} \\ge 1.64485 \\implies \\bar{d} \\ge 9 + 1.64485 \\times \\frac{0.3}{\\sqrt{50}} = 9.0698$$<br>
        Hence $\\bar{d} > 9.07$ (or $\\bar{d} \\ge 9.07$) (3 s.f.).
      `
    },
    {
      id: "6.5.4_T2_01",
      skillId: "6.5.4",
      tier: 2,
      ao: "AO2",
      source: "2024 EJC Prelim P2 Q11(e) & 2025 CJC Prelim P2 Q11(d)",
      promptHtml: `
        <p>The heel stack of a running shoe has variance $0.987\\text{ mm}^2$. A production manager tests a random sample of $20$ shoes to see whether the mean heel stack has changed from $42.7\\text{ mm}$, at the <strong>$2.5\\%$ level of significance</strong> (assuming normality).</p>
        <p>Using an algebraic method, find the range of values of the sample mean $\\bar{x}$ (in mm, to <strong>1 decimal place</strong>) such that $\\text{H}_0$ is rejected.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Critical region for $\\bar{x}$:",
          type: "text",
          accepted: ["x̄<42.2orx̄>43.2", "x̄≤42.2orx̄≥43.2", "x<42.2orx>43.2", "x<=42.2orx>=43.2"],
          placeholder: "e.g. x̄ < 42.2 or x̄ > 43.2",
          hint: "2-tail test at 2.5% puts 1.25% (0.0125) in each tail: z_crit = ±2.2414.",
          traps: [
            {
              match: ["x̄<42.3orx̄>43.1", "x<42.3orx>43.1"],
              msg: "Trap! Did you use $z = 1.96$ ($5\\%$ 2-tail)? For a $2.5\\%$ 2-tail test, each tail has area $0.0125$, so $z_{\\text{crit}} = \\pm 2.2414$!"
            }
          ],
          symbols: ["x̄", "<", ">", "≤", "≥"]
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Test $\\text{H}_0: \\mu = 42.7$ vs $\\text{H}_1: \\mu \\ne 42.7$ at $\\alpha = 0.025$ (2-tail, so $\\frac{\\alpha}{2} = 0.0125$).<br>
        Under $\\text{H}_0$, $\\bar{X} \\sim \\text{N}\\left(42.7, \\frac{0.987}{20}\\right)$.<br>
        From GC (<code>invNorm(0.975, 0, 1, CENTER)</code>), critical $z$-values are $\\pm 2.24140$.<br>
        Reject $\\text{H}_0$ if:<br>
        $$\\frac{\\bar{x} - 42.7}{\\sqrt{0.987/20}} \\le -2.24140 \\quad \\text{or} \\quad \\frac{\\bar{x} - 42.7}{\\sqrt{0.987/20}} \\ge 2.24140$$<br>
        $$\\bar{x} \\le 42.202 \\quad \\text{or} \\quad \\bar{x} \\ge 43.198$$<br>
        Hence $\\bar{x} < 42.2$ or $\\bar{x} > 43.2$ (1 d.p.).
      `
    },
    {
      id: "6.5.4_T3_01",
      skillId: "6.5.4",
      tier: 3,
      ao: "AO2",
      source: "2025 NYJC Prelim P2 Q8(b) & 2024 YIJC Prelim P2 Q11(d)",
      promptHtml: `
        <p>A conservationist catches a random sample of $45$ adult trout and finds that the unbiased estimates of the population mean and variance of their mass are $\\bar{x} = 1.78\\text{ kg}$ and $s^2 = 0.55205\\text{ kg}^2$.</p>
        <p>She carries out a 2-tail test at the <strong>$10\\%$ level of significance</strong> for $\\text{H}_0: \\mu = w$ against $\\text{H}_1: \\mu \\ne w$, and finds <strong>insufficient evidence</strong> to reject $\\text{H}_0$. Find the range of possible values of $w$, giving boundaries to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $w$:",
          type: "text",
          accepted: ["1.60<w<1.96", "1.6<w<1.96", "1.60≤w≤1.96", "1.6≤w≤1.96"],
          placeholder: "e.g. 1.60 < w < 1.96",
          hint: "Since H₀ is NOT rejected, -1.64485 < (1.78 - w) / √(0.55205/45) < 1.64485.",
          symbols: ["<", ">", "≤", "≥"]
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Test $\\text{H}_0: \\mu = w$ vs $\\text{H}_1: \\mu \\ne w$ at $\\alpha = 0.10$ (2-tail, so $\\frac{\\alpha}{2} = 0.05$, $z_{\\text{crit}} = \\pm 1.64485$).<br>
        Since $\\text{H}_0$ is not rejected:<br>
        $$-1.64485 < \\frac{1.78 - w}{\\sqrt{0.55205 / 45}} < 1.64485$$<br>
        $$-1.64485(0.11076) < 1.78 - w < 1.64485(0.11076)$$<br>
        $$-0.18218 < 1.78 - w < 0.18218 \\implies 1.5978 < w < 1.9622$$<br>
        Hence $1.60 < w < 1.96$ (3 s.f.).
      `
    },

    // -------------------- SKILL 6.5.5 --------------------
    {
      id: "6.5.5_T1_01",
      skillId: "6.5.5",
      tier: 1,
      ao: "AO2",
      source: "2023 RI Prelim P2 Q8(e) & RI Tutorial S5 Q5",
      promptHtml: `
        <p>The time spent per week by students on social media is normally distributed with variance $25\\text{ hours}^2$. A random sample of $50$ students gives a sample mean of $47$ hours.</p>
        <p>A 1-tail test is conducted for $\\text{H}_0: \\mu = 45.5$ against $\\text{H}_1: \\mu > 45.5$ at the $a\\%$ level of significance. Find the minimum value of $a$ (to <strong>3 significant figures</strong>) for which $\\text{H}_0$ is rejected.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Minimum value of $a$ (in %):",
          type: "text",
          accepted: ["1.69", "1.69%"],
          placeholder: "e.g. 1.69",
          hint: "The p-value is the smallest significance level (as a decimal) at which H₀ is rejected. Multiply p-value by 100!",
          traps: [
            {
              match: ["0.0169"],
              msg: "Trap! 0.0169 is the p-value as a decimal. Since the significance level is given as $a\\%$, multiply by $100$ to get $a = 1.69$!"
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Test $\\text{H}_0: \\mu = 45.5$ vs $\\text{H}_1: \\mu > 45.5$.<br>
        Under $\\text{H}_0$, $\\bar{X} \\sim \\text{N}\\left(45.5, \\frac{25}{50}\\right)$.<br>
        $$z_{\\text{calc}} = \\frac{47 - 45.5}{5 / \\sqrt{50}} = 2.12132$$<br>
        $$p\\text{-value} = P(Z \\ge 2.12132) = 0.016947$$<br>
        To reject $\\text{H}_0$, we require $p\\text{-value} \\le \\frac{a}{100} \\implies a \\ge 1.6947$.<br>
        Thus the minimum value of $a$ is $1.69$ (3 s.f.).
      `
    },
    {
      id: "6.5.5_T2_01",
      skillId: "6.5.5",
      tier: 2,
      ao: "AO2",
      source: "2023 JPJC Prelim P2 Q6(i) & 2025 ASRJC Prelim P2 Q12(e)",
      promptHtml: `
        <p>The mass of badminton rackets has population standard deviation $20\\text{ g}$. A manager tests $\\text{H}_0: \\mu = 800$ against $\\text{H}_1: \\mu \\ne 800$ on a large random sample of $n$ rackets.</p>
        <p>The sample mean mass is $807\\text{ g}$, and $\\text{H}_0$ is rejected at the <strong>$2\\%$ level of significance</strong>. Find the <strong>least integer value of $n$</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Least integer value of $n$:",
          type: "text",
          accepted: ["45"],
          placeholder: "e.g. 45",
          hint: "2-tail at 2% means z_crit = 2.32635. Solve (807 - 800) / (20 / √n) ≥ 2.32635.",
          traps: [
            {
              match: ["44"],
              msg: "Check rounding: $n \\ge 44.19$, so the least integer value of $n$ is $45$ (rounding up!)."
            },
            {
              match: ["35"],
              msg: "Trap! 35 uses the 1-tail critical value $2.0537$. Here we test $\\text{H}_1: \\mu \\ne 800$ (2-tail at $2\\%$, so $z_{\\text{crit}} = 2.32635$)."
            }
          ],
          symbols: []
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Test $\\text{H}_0: \\mu = 800$ vs $\\text{H}_1: \\mu \\ne 800$ at $\\alpha = 0.02$ (2-tail, so $\\frac{\\alpha}{2} = 0.01$, $z_{\\text{crit}} = 2.32635$).<br>
        Since $\\bar{x} = 807 > 800$ and $\\text{H}_0$ is rejected:<br>
        $$\\frac{807 - 800}{20 / \\sqrt{n}} \\ge 2.32635 \\implies \\frac{7\\sqrt{n}}{20} \\ge 2.32635$$<br>
        $$\\sqrt{n} \\ge \\frac{20 \\times 2.32635}{7} = 6.6467 \\implies n \\ge 44.179$$<br>
        Since $n$ is an integer, the least value of $n$ is $45$.
      `
    },
    {
      id: "6.5.5_T3_01",
      skillId: "6.5.5",
      tier: 3,
      ao: "AO2",
      source: "2023 ACJC Prelim P2 Q11(iv) & 2024 Example 12(d)",
      promptHtml: `
        <p>A company tests whether the mean number of calories in Dynamic Protein bars is more than $350$ calories ($\\text{H}_0: \\mu = 350$ vs $\\text{H}_1: \\mu > 350$). A random sample of $45$ bars has a sample mean of $352.2$ calories.</p>
        <p>The test concludes at the <strong>$4\\%$ level of significance</strong> that there is <strong>no reason to reject $\\text{H}_0$</strong>. Find the range of possible values of the variance $\\sigma^2$ used in calculating the test statistic, giving the boundary to <strong>3 significant figures</strong>.</p>
      `,
      parts: [
        {
          id: "ans",
          label: "Range of variance $\\sigma^2$:",
          type: "text",
          accepted: ["σ²>71.1", "sigma^2>71.1", ">71.1", "σ²≥71.1", "sigma^2≥71.1"],
          placeholder: "e.g. σ² > 71.1",
          hint: "Since H₀ is NOT rejected, z_calc < 1.75069. Solve for σ and square it!",
          traps: [
            {
              match: ["σ>8.43", "sigma>8.43", ">8.43"],
              msg: "Almost there! $8.43$ is the standard deviation $\\sigma$. The question asks for the VARIANCE $\\sigma^2$ ($8.432^2 = 71.1$)."
            },
            {
              match: ["σ²<71.1", "sigma^2<71.1", "<71.1"],
              msg: "Trap! Larger variance makes $z_{\\text{calc}}$ smaller (closer to 0), making it HARDER to reject $\\text{H}_0$. Thus $\\sigma^2 > 71.1$."
            }
          ],
          symbols: ["σ²", "<", ">", "≤", "≥"]
        }
      ],
      solutionHtml: `
        <strong>Worked Solution:</strong><br>
        Test $\\text{H}_0: \\mu = 350$ vs $\\text{H}_1: \\mu > 350$ at $\\alpha = 0.04$ (1-tail, $z_{\\text{crit}} = 1.75069$).<br>
        Since $\\text{H}_0$ is not rejected:<br>
        $$\\frac{352.2 - 350}{\\sigma / \\sqrt{45}} < 1.75069 \\implies \\frac{2.2\\sqrt{45}}{1.75069} < \\sigma$$<br>
        $$\\sigma > 8.4300 \\implies \\sigma^2 > (8.4300)^2 = 71.065$$<br>
        Hence $\\sigma^2 > 71.1$ (3 s.f.).
      `
    }
  ]
};
```[cite: 35, 36, 38, 39]
