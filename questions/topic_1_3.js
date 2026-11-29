window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["1.3"] = {
  topicId: "1.3",
  topicTitle: "Topic 1.3 Equations & Inequalities",
  skills: [
    {
      id: "1.3.1",
      title: "Systems of Linear Equations & Curve Fitting",
      desc: "Formulating and solving $3\\times 3$ and $4\\times 4$ linear systems from contextual problems, recurrence sequences, and curve properties.",
      prereq: null,
      interactiveLink: "interactives/1_3_lesson1.html",
      interactiveLabel: "Open Lesson 1: Linear Systems & Curve Fitting Lab"
    },
    {
      id: "1.3.2",
      title: "Algebraic Rational & Modulus Inequalities",
      desc: "Solving $\\frac{f(x)}{g(x)} \\ge 0$ via critical values and sign charts without cross-multiplying, plus modulus inequalities $|f(x)| \\le |g(x)|$.",
      prereq: "1.3.1",
      interactiveLink: "interactives/1_3_lesson2.html",
      interactiveLabel: "Open Lesson 2: Critical Values & Sign Chart Explorer"
    },
    {
      id: "1.3.3",
      title: "Graphical Inequalities & Parameter Conditions",
      desc: "Solving $f(x) > g(x)$ via curve intersections, asymptotes, and discriminant/tangent conditions for real root counts.",
      prereq: "1.3.2",
      interactiveLink: "interactives/1_3_lesson3.html",
      interactiveLabel: "Open Lesson 3: Graphical Intersection & Inequality Lab"
    },
    {
      id: "1.3.4",
      title: "'Hence' Substitutions ($|x|$, $e^x$, $\\ln x$, $\\sin x$, $\\frac{1}{x}$)",
      desc: "Deducing exact solutions to transformed inequalities using domain restrictions ($e^x > 0$, $|x| \\ge 0$, $\\sqrt{x} \\ge 0$) and sign reversals.",
      prereq: "1.3.2",
      interactiveLink: "interactives/1_3_lesson4.html",
      interactiveLabel: "Open Lesson 4: 'Hence' Substitution Mapper"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 1.3.1: SYSTEMS OF LINEAR EQUATIONS & CURVE FITTING (10 QUESTIONS)
    // =========================================================================
    {
      id: "EJC-2024-P1-Q1",
      skillId: "1.3.1",
      source: "EJC Prelim 2024 P1 Q1",
      tier: 1,
      ao: "AO1 • AO2",
      promptHtml: `The sum of the digits of a certain three-digit number is $15$. The sum of the digit in the tens placing and twice the digit in the hundreds placing is equal to the digit in the units placing.<br>If the digits are reversed, the new number is $21$ more than $5$ times the old number.<br>What is the original three-digit number?`,
      parts: [
        {
          id: "p1",
          label: "Original three-digit number =",
          type: "text",
          placeholder: "Enter 3-digit integer",
          hint: "Let hundreds, tens, units digits be h, t, u respectively",
          symbols: [],
          accepted: ["168"],
          traps: [
            {
              match: ["861"],
              msg: "Digit Order Trap: $861$ is the reversed number! The original number has hundreds digit $1$, tens digit $6$, and units digit $8$ ($168$)."
            }
          ]
        }
      ],
      solutionHtml: `Let the digits be $h, t, u$.<br>1) $h + t + u = 15$<br>2) $2h + t - u = 0$<br>3) $100u + 10t + h = 5(100h + 10t + u) + 21 \\Rightarrow 499h + 40t - 95u = -21$.<br>Solving via GC gives $h = 1,\\; t = 6,\\; u = 8$, so the number is $168$.`
    },
    {
      id: "ASRJC-2023-P1-Q1",
      skillId: "1.3.1",
      source: "ASRJC Prelim 2023 P1 Q1",
      tier: 1,
      ao: "AO1 • AO2",
      promptHtml: `In a soccer league, each team plays $38$ games. Teams earn $3$ points for a win, $1$ point for a draw, and $0$ points for a loss.<br>Lucy's favourite team scored $54$ points, and the sum of games won or drawn exceeded twice the number of games lost by $8$ games.<br>Find the number of games won by Lucy's favourite team.`,
      parts: [
        {
          id: "p1",
          label: "Number of games won =",
          type: "text",
          placeholder: "Enter integer",
          hint: "Set up 3 equations in W, D, L",
          symbols: [],
          accepted: ["13"],
          traps: []
        }
      ],
      solutionHtml: `Let $W, D, L$ be wins, draws, and losses:<br>$W + D + L = 38$, $3W + D = 54$, and $W + D - 2L = 8$.<br>Solving gives $W = 13,\\; D = 15,\\; L = 10$. Thus the team won $13$ games.`
    },
    {
      id: "RI-2023-P1-Q2",
      skillId: "1.3.1",
      source: "RI Prelim 2023 P1 Q2",
      tier: 1,
      ao: "AO1 • AO2",
      promptHtml: `Griffles popcorn comes in small ($s$), medium ($m$), and large ($l$) bags.<br>• At the physical store, Amanda bought $3$ small, $7$ medium, and $1$ large bag for $\$85.50$ <strong>after</strong> a $5\\%$ discount off the usual price.<br>• Online, for every $2$ bags of the same size bought at usual price, a customer gets $1$ extra bag of that size free. Beatrice paid $\$18.50$ less than Amanda online and received $3$ small, $7$ medium, and $1$ large bag in total.<br>• The usual price of a large bag is $2.4$ times that of a small bag.<br>Find the usual selling price (in dollars) of a small, medium, and large bag.`,
      parts: [
        {
          id: "p1",
          label: "(a) Small bag price ($) =",
          type: "text",
          placeholder: "Enter number",
          hint: "Remember Amanda's $85.50 is 95% of usual cost",
          symbols: [],
          accepted: ["5", "5.00"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Medium bag price ($) =",
          type: "text",
          placeholder: "Enter number",
          hint: "To receive 7 medium bags online (buy 2 get 1 free), Beatrice paid for 5",
          symbols: [],
          accepted: ["9", "9.00"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Large bag price ($) =",
          type: "text",
          placeholder: "Enter number",
          hint: "l = 2.4s",
          symbols: [],
          accepted: ["12", "12.00"],
          traps: []
        }
      ],
      solutionHtml: `1) $0.95(3s + 7m + l) = 85.50 \\Rightarrow 3s + 7m + l = 90$.<br>2) Online, Beatrice pays for $2$ small, $5$ medium, and $1$ large bag: $2s + 5m + l = 85.50 - 18.50 = 67$.<br>3) $l = 2.4s \\Rightarrow 2.4s - l = 0$.<br>Solving yields $s = \\$5,\\; m = \\$9,\\; l = \\$12$.`
    },
    {
      id: "DHS-2024-Promo-Q1",
      skillId: "1.3.1",
      source: "DHS Promo 2024 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `A dietitian prepares a meal from Food A, Food B, and Food C containing exactly $7800$ units of calcium, $80$ units of iron, and $7.5$ units of vitamin A:<br>• Food A: $15$ calcium, $0.2$ iron, $0.015$ vitamin A per gram<br>• Food B: $20$ calcium, $0.15$ iron, $0.02$ vitamin A per gram<br>• Food C: $24$ calcium, $0.28$ iron, $0.02$ vitamin A per gram<br>Find the total weight of the foods, in grams, of this special diet.`,
      parts: [
        {
          id: "p1",
          label: "Total weight (in grams) =",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Find x, y, z and sum x + y + z",
          symbols: [],
          accepted: ["415", "415g"],
          traps: []
        }
      ],
      solutionHtml: `Solving $15x + 20y + 24z = 7800$, $0.2x + 0.15y + 0.28z = 80$, and $0.015x + 0.02y + 0.02z = 7.5$ gives $x = 200,\\; y = 90,\\; z = 125$. Total weight $= 200 + 90 + 125 = 415\\text{ g}$.`
    },
    {
      id: "ASRJC-2025-P1-Q1",
      skillId: "1.3.1",
      source: "ASRJC Prelim 2025 P1 Q1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A cubic curve $y = ax^3 + bx^2 + cx + d$ passes through the points $(2, 3)$ and $(-3, -22)$, and has a stationary point at $(1, -6)$.<br>Find the values of $a, b, c,$ and $d$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Use f(2)=3, f(-3)=-22, f(1)=-6, and f'(1)=0",
          symbols: ["-"],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "",
          symbols: ["-"],
          accepted: ["1"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $c =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "",
          symbols: ["-"],
          accepted: ["-8"],
          traps: []
        },
        {
          id: "p4",
          label: "(d) $d =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "",
          symbols: ["-"],
          accepted: ["-1"],
          traps: []
        }
      ],
      solutionHtml: `Using $f(2) = 3$, $f(-3) = -22$, $f(1) = -6$, and $f'(1) = 3a + 2b + c = 0$, solving the $4 \\times 4$ linear system yields $a = 2,\\; b = 1,\\; c = -8,\\; d = -1$ ($y = 2x^3 + x^2 - 8x - 1$).`
    },
    {
      id: "NYJC-2025-P1-Q1",
      skillId: "1.3.1",
      source: "NYJC Prelim 2025 P1 Q1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Curve $C$ has equation $$y = \\frac{px^2 + qx + r}{x - 1}$$ where $p, q, r \\in \\mathbb{R}$.<br>Given that $C$ has a turning point at $(3, 7)$ and an oblique asymptote parallel to $y = \\frac{3}{2}x + \\sqrt{5}$, find the values of $p, q,$ and $r$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $p =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Oblique asymptote gradient is p",
          symbols: [],
          accepted: ["1.5", "3/2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $q =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Use y(3) = 7 and dy/dx = 0 at x = 3",
          symbols: ["-"],
          accepted: ["-2"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $r =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "",
          symbols: [],
          accepted: ["6.5", "13/2"],
          traps: []
        }
      ],
      solutionHtml: `1) Oblique asymptote gradient gives $p = \\frac{3}{2}$.<br>2) Point $(3, 7)$: $\\frac{9p + 3q + r}{2} = 7 \\Rightarrow 3q + r = 0.5$.<br>3) At $x = 3$, $\\frac{dy}{dx} = 0 \\Rightarrow (2p(3) + q)(2) - (9p + 3q + r)(1) = 0 \\Rightarrow 3p - q - r = 0 \\Rightarrow q + r = 4.5$.<br>Solving gives $p = 1.5,\\; q = -2,\\; r = 6.5$.`
    },
    {
      id: "RI-2025-P1-Q1",
      skillId: "1.3.1",
      source: "RI Prelim 2025 P1 Q1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A curve has equation $$y = ax + b + \\frac{c}{x^2 - 1}$$ where $a, b, c \\in \\mathbb{R}$.<br>The curve crosses the $x$-axis at $x = 2$, and the normal to the curve at $(0, 3)$ meets the $x$-axis at $x = 7.5$.<br>Find the values of $a, b,$ and $c$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $a =$",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Gradient of normal at (0,3) is -3/7.5 = -2/5, so dy/dx at x=0 is 5/2",
          symbols: [],
          accepted: ["5/2", "2.5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Substitute (0, 3) into curve equation",
          symbols: ["-"],
          accepted: ["-3"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $c =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "",
          symbols: ["-"],
          accepted: ["-6"],
          traps: []
        }
      ],
      solutionHtml: `1) At $(0, 3)$: $b - c = 3$.<br>2) At $(2, 0)$: $2a + b + \\frac{c}{3} = 0 \\Rightarrow 6a + 3b + c = 0$.<br>3) Normal gradient $= \\frac{0 - 3}{7.5 - 0} = -\\frac{2}{5} \\Rightarrow \\left.\\frac{dy}{dx}\\right|_{x=0} = a - \\frac{2(0)c}{(0-1)^2} = a = \\frac{5}{2}$.<br>Solving gives $a = \\frac{5}{2},\\; b = -3,\\; c = -6$.`
    },
    {
      id: "MI-2025-P1-Q4",
      skillId: "1.3.1",
      source: "MI Prelim 2025 P1 Q4",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Blend A, Blend B, and Blend C coffee beans have usual prices $x, y, z$ dollars respectively, with $x + y + z = 176$.<br>• At M Café, discounts of $15\\%, 10\\%, 5\\%$ on Blends A, B, C give a discounted total of $\$161.80$.<br>• At I Café, discounts of $7\\%, 5\\%, 2\\%$ on Blends A, B, C give a discounted total of $\$169.56$.<br>Find the usual prices $x, y, z$ and the smallest integer $k$ if an additional $k\\%$ discount off the usual prices of Blend A and Blend B at I Café makes its total strictly less than M Café's total.`,
      parts: [
        {
          id: "p1",
          label: "(a) Usual price of Blend A ($) =",
          type: "text",
          placeholder: "Enter integer",
          hint: "0.85x + 0.90y + 0.95z = 161.80",
          symbols: [],
          accepted: ["32"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Usual price of Blend B ($) =",
          type: "text",
          placeholder: "Enter integer",
          hint: "",
          symbols: [],
          accepted: ["44"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Usual price of Blend C ($) =",
          type: "text",
          placeholder: "Enter integer",
          hint: "",
          symbols: [],
          accepted: ["100"],
          traps: []
        },
        {
          id: "p4",
          label: "(d) Smallest integer $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "169.56 - (k/100)(32 + 44) < 161.80",
          symbols: [],
          accepted: ["11"],
          traps: []
        }
      ],
      solutionHtml: `Solving $x + y + z = 176$, $0.85x + 0.9y + 0.95z = 161.8$, and $0.93x + 0.95y + 0.98z = 169.56$ gives $x = 32,\\; y = 44,\\; z = 100$.<br>For I Café total $< 161.80$: $169.56 - \\frac{k}{100}(32 + 44) < 161.80 \\Rightarrow 0.76k > 7.76 \\Rightarrow k > 10.21$, so smallest integer $k = 11$.`
    },
    {
      id: "HCI-2025-P1-Q2",
      skillId: "1.3.1",
      source: "HCI Prelim 2025 P1 Q2",
      tier: 3,
      ao: "AO2",
      promptHtml: `A sequence of real numbers $x_n$ satisfies the recurrence relation $$x_{n+1} = a(-3)^n + bn^2 + cx_n$$ for $n \\ge 1$, where $a, b, c \\in \\mathbb{Z}$.<br>Given that $x_1 = 1$, $x_2 = -8$, $x_3 = 70$, and $x_4 = -377$, find the values of $a, b,$ and $c$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Substitute n = 1, 2, 3 into the recurrence",
          symbols: ["-"],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "",
          symbols: ["-"],
          accepted: ["3"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $c =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "",
          symbols: ["-"],
          accepted: ["-5"],
          traps: []
        }
      ],
      solutionHtml: `Setting $n = 1, 2, 3$:<br>• $-3a + b + c = -8$<br>• $9a + 4b - 8c = 70$<br>• $-27a + 9b + 70c = -377$<br>Solving gives $a = 2,\\; b = 3,\\; c = -5$.`
    },
    {
      id: "NJC-2025-P1-Q1",
      skillId: "1.3.1",
      source: "NJC Prelim 2025 P1 Q1",
      tier: 3,
      ao: "AO1 • AO2",
      promptHtml: `Paul converts foreign currencies (USD, JPY, CNY) to SGD at fixed exchange rates for four friends:<br>• Alex: $150\\text{ USD} + 5500\\text{ JPY} + 1000\\text{ CNY} = 419.30\\text{ SGD}$<br>• Nicholas: $250\\text{ USD} + 9500\\text{ JPY} + 2200\\text{ CNY} = 797.20\\text{ SGD}$<br>• Palmer: $425\\text{ USD} + 1000\\text{ JPY} + 2000\\text{ CNY} = 913.10\\text{ SGD}$<br>• Maybelline: $a\\text{ USD} + 0\\text{ JPY} + 1200\\text{ CNY} = 568.40\\text{ SGD}$<br>Calculate the value of $a$.`,
      parts: [
        {
          id: "p1",
          label: "Value of $a =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Solve for the SGD rate of 1 USD, 1 JPY, and 1 CNY first",
          symbols: [],
          accepted: ["275"],
          traps: []
        }
      ],
      solutionHtml: `Solving the $3\\times 3$ system gives $1\\text{ USD} = 1.34\\text{ SGD}$, $1\\text{ JPY} = 0.0094\\text{ SGD}$, and $1\\text{ CNY} = 0.1666\\text{ SGD}$ (or $\\frac{833}{5000}$).<br>For Maybelline: $1.34a + 1200(0.1666) = 568.40 \\Rightarrow 1.34a = 368.48 \\Rightarrow a = 275$.`
    },

    // =========================================================================
    // SKILL 1.3.2: ALGEBRAIC RATIONAL & MODULUS INEQUALITIES (11 QUESTIONS)
    // =========================================================================
    {
      id: "ACJC-2025-P1-Q1a",
      skillId: "1.3.2",
      source: "ACJC Prelim 2025 P1 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `Without using a calculator, solve the inequality $$\\frac{x}{x + 2} \\ge \\frac{2}{2 - x}.$$`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Enter inequality or interval notation",
          hint: "Bring all terms to one side and combine over (x + 2)(2 - x)",
          symbols: ["<", ">", "≤", "≥", "∪", "∞", "-∞", "(", ")"],
          accepted: ["x<-2 or x>2", "(-∞,-2)∪(2,∞)", "(-inf,-2)u(2,inf)", "x<-2,x>2"],
          traps: [
            {
              match: ["x<=-2 or x>=2", "(-∞,-2]∪[2,∞)", "(-inf,-2]u[2,inf)"],
              msg: "Asymptote Endpoint Trap: Both $x = -2$ and $x = 2$ make the denominators zero! Denominator roots are NEVER included even when the inequality is $\\ge$."
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{x}{x + 2} - \\frac{2}{2 - x} \\ge 0 \\Rightarrow \\frac{x(2 - x) - 2(x + 2)}{(x + 2)(2 - x)} \\ge 0 \\Rightarrow \\frac{-(x^2 + 4)}{(x + 2)(2 - x)} \\ge 0$.<br>Since $x^2 + 4 > 0$ for all $x \\in \\mathbb{R}$, dividing by $-(x^2 + 4) < 0$ reverses the sign: $(x + 2)(2 - x) < 0 \\Rightarrow x < -2$ or $x > 2$.`
    },
    {
      id: "ASRJC-2025-P2-Q2a",
      skillId: "1.3.2",
      source: "ASRJC Prelim 2025 P2 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `Without the use of a graphing calculator, solve the inequality $$\\frac{x + 4}{x + 1} \\ge \\frac{x + 2}{2}.$$`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Enter inequality or interval notation",
          hint: "Combine over 2(x + 1) and factorise the numerator",
          symbols: ["<", ">", "≤", "≥", "∪", "∞", "-∞", "(", "]", "["],
          accepted: ["x<=-3 or -1<x<=2", "x≤-3 or -1<x≤2", "(-∞,-3]∪(-1,2]", "(-inf,-3]u(-1,2]"],
          traps: [
            {
              match: ["x<=-3 or -1<=x<=2", "(-∞,-3]∪[-1,2]"],
              msg: "Denominator Trap: $x = -1$ makes the denominator $x + 1$ equal to zero, so it must be strictly $-1 < x \\le 2$."
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{2(x + 4) - (x + 2)(x + 1)}{2(x + 1)} \\ge 0 \\Rightarrow \\frac{-x^2 - x + 6}{2(x + 1)} \\ge 0 \\Rightarrow \\frac{(x + 3)(x - 2)}{x + 1} \\le 0$.<br>Using the sign chart across critical values $-3, -1, 2$ gives $x \\le -3$ or $-1 < x \\le 2$.`
    },
    {
      id: "CJC-2025-Promo-Q3",
      skillId: "1.3.2",
      source: "CJC Promo 2025 Q3",
      tier: 1,
      ao: "AO1",
      promptHtml: `Without using a calculator, solve the inequality $$\\frac{x}{x - 2} < \\frac{3}{(5x + 2)(2 - x)}.$$`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Enter inequality or interval notation",
          hint: "Note that 2 - x = -(x - 2)",
          symbols: ["<", ">", "(", ")", "-"],
          accepted: ["-2/5<x<2", "(-2/5,2)", "-0.4<x<2", "(-0.4,2)"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{x}{x - 2} + \\frac{3}{(5x + 2)(x - 2)} < 0 \\Rightarrow \\frac{5x^2 + 2x + 3}{(5x + 2)(x - 2)} < 0$.<br>Since $5x^2 + 2x + 3 = 5(x + \\frac{1}{5})^2 + \\frac{14}{5} > 0$ for all $x \\in \\mathbb{R}$, we need $(5x + 2)(x - 2) < 0 \\Rightarrow -\\frac{2}{5} < x < 2$.`
    },
    {
      id: "NJC-2024-Promo-Q1",
      skillId: "1.3.2",
      source: "NJC Promo 2024 Q1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Without using a calculator, solve the inequality $$\\frac{x + 3}{x^2 + x - 2} \\ge -1.$$`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Include any isolated point!",
          hint: "Check for repeated factors in the numerator!",
          symbols: ["<", ">", "=", "∪", "∞", "-∞", "(", ")", "{", "}"],
          accepted: ["x<-2 or x>1 or x=-1", "(-∞,-2)∪(1,∞)∪{-1}", "(-inf,-2)u(1,inf)u{-1}", "x<-2,x>1,x=-1"],
          traps: [
            {
              match: ["x<-2 or x>1", "(-∞,-2)∪(1,∞)", "(-inf,-2)u(1,inf)"],
              msg: "Repeated Factor Trap: The numerator simplifies to $(x + 1)^2$! At $x = -1$, the expression equals $0$, which satisfies $\\ge 0$, so $x = -1$ must be included!"
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{x + 3 + x^2 + x - 2}{(x + 2)(x - 1)} \\ge 0 \\Rightarrow \\frac{(x + 1)^2}{(x + 2)(x - 1)} \\ge 0$.<br>Since $(x + 1)^2 \\ge 0$ everywhere, the inequality holds when $(x + 2)(x - 1) > 0$ ($x < -2$ or $x > 1$) <strong>or</strong> when $x + 1 = 0$ ($x = -1$).`
    },
    {
      id: "RI-2025-P2-Q1a",
      skillId: "1.3.2",
      source: "RI Prelim 2025 P2 Q1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Without using a calculator, solve the inequality $$\\frac{x^2 - 5x + 6}{x^2 - 4} < \\frac{2x - 3}{x + 2}.$$`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Watch out for holes in the domain!",
          hint: "Do NOT cancel (x - 2) without recording x ≠ 2",
          symbols: ["<", ">", "≠", "∪", "∞", "-∞", "(", ")"],
          accepted: ["x<-2 or 0<x<2 or x>2", "(-∞,-2)∪(0,2)∪(2,∞)", "(-inf,-2)u(0,2)u(2,inf)", "x<-2 or x>0,x≠2"],
          traps: [
            {
              match: ["x<-2 or x>0", "(-∞,-2)∪(0,∞)", "(-inf,-2)u(0,inf)"],
              msg: "Cancelled Factor Domain Trap: $x^2 - 4 = (x - 2)(x + 2)$ in the original denominator means $x \\neq 2$! Even though $(x - 2)$ cancels from numerator and denominator, $x = 2$ must be excluded."
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{(x - 2)(x - 3)}{(x - 2)(x + 2)} - \\frac{2x - 3}{x + 2} < 0$. Note $x \\neq 2, -2$.<br>For $x \\neq 2$: $\\frac{(x - 3) - (2x - 3)}{x + 2} < 0 \\Rightarrow \\frac{-x}{x + 2} < 0 \\Rightarrow \\frac{x}{x + 2} > 0 \\Rightarrow x < -2$ or $x > 0$ (with $x \\neq 2$).`
    },
    {
      id: "NYJC-2025-P2-Q1",
      skillId: "1.3.2",
      source: "NYJC Prelim 2025 P2 Q1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `(a) Find the set of values of $x$ for which $3|x - 3| \\le |1 - 2x|$.<br>(b) Without using a calculator, solve $$\\frac{x + 18}{x^2 + 5x - 14} \\ge -1.$$`,
      parts: [
        {
          id: "p1",
          label: "(a) Solution for $3|x - 3| \\le |1 - 2x|$:",
          type: "text",
          placeholder: "Enter closed interval or inequality",
          hint: "Square both sides since both sides are non-negative",
          symbols: ["≤", ">=", "<=", "[", "]"],
          accepted: ["2<=x<=8", "2≤x≤8", "[2,8]"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Solution for rational inequality:",
          type: "text",
          placeholder: "Enter exact inequality in surd form",
          hint: "Quadratic numerator roots are -3 ± √5",
          symbols: ["<", ">", "≤", "≥", "√", "∪", "∞", "-∞", "(", ")", "[", "]"],
          accepted: ["x<-7 or -3-√5<=x<=-3+√5 or x>2", "x<-7 or -3-sqrt(5)<=x<=-3+sqrt(5) or x>2", "(-∞,-7)∪[-3-√5,-3+√5]∪(2,∞)", "(-inf,-7)u[-3-sqrt(5),-3+sqrt(5)]u(2,inf)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $9(x - 3)^2 \\le (1 - 2x)^2 \\Rightarrow 5x^2 - 50x + 80 \\le 0 \\Rightarrow (x - 2)(x - 8) \\le 0 \\Rightarrow 2 \\le x \\le 8$.<br><strong>(b)</strong> $\\frac{x^2 + 6x + 4}{(x + 7)(x - 2)} \\ge 0$. Roots of numerator: $x = -3 \\pm \\sqrt{5}$. Sign chart gives $x < -7$ or $-3 - \\sqrt{5} \\le x \\le -3 + \\sqrt{5}$ or $x > 2$.`
    },
    {
      id: "SAJC-2025-P2-Q1i",
      skillId: "1.3.2",
      source: "SAJC Prelim 2025 P2 Q1",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Solve the inequality $$3|x^2 - 4| \\le |x + 2|.$$`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Include any isolated solution!",
          hint: "Factorise |x² - 4| = |x + 2||x - 2|, and check x + 2 = 0 first",
          symbols: ["≤", ">=", "<=", "=", "[", "]", "∪", "{", "}"],
          accepted: ["5/3<=x<=7/3 or x=-2", "5/3≤x≤7/3 or x=-2", "[5/3,7/3]∪{-2}", "[5/3,7/3]u{-2}"],
          traps: [
            {
              match: ["5/3<=x<=7/3", "[5/3,7/3]"],
              msg: "Common Factor Trap: When dividing by $|x + 2|$, you must separately check $|x + 2| = 0 \\Rightarrow x = -2$! At $x = -2$, $0 \\le 0$ holds, so $x = -2$ is also a solution."
            }
          ]
        }
      ],
      solutionHtml: `$3|x + 2||x - 2| \\le |x + 2| \\Rightarrow |x + 2|(3|x - 2| - 1) \\le 0$.<br>Either $|x + 2| = 0 \\Rightarrow x = -2$, or $3|x - 2| \\le 1 \\Rightarrow -\\frac{1}{3} \\le x - 2 \\le \\frac{1}{3} \\Rightarrow \\frac{5}{3} \\le x \\le \\frac{7}{3}$.`
    },
    {
      id: "EJC-2024-P2-Q1b",
      skillId: "1.3.2",
      source: "EJC Prelim 2024 P2 Q1",
      tier: 3,
      ao: "AO2",
      promptHtml: `It is given that $a$ is a real number such that $a < -1$.<br>Solve the inequality $$\\frac{x^3 - ax^2 + a^2x - a^3}{(x + a)(x + 1)} \\ge 0$$ in terms of $a$.`,
      parts: [
        {
          id: "p1",
          label: "Solution set in terms of $a$:",
          type: "text",
          placeholder: "Order the critical values a, -1, -a using a < -1",
          hint: "Factorise numerator as (x² + a²)(x - a); note a < -1 < 1 < -a",
          symbols: ["<", ">", "≤", "≥", "∪", "∞", "-∞", "[", ")", "("],
          accepted: ["a<=x<-1 or x>-a", "a≤x<-1 or x>-a", "[a,-1)∪(-a,∞)", "[a,-1)u(-a,inf)"],
          traps: []
        }
      ],
      solutionHtml: `Factorising by grouping: $x^3 - ax^2 + a^2x - a^3 = (x^2 + a^2)(x - a)$. Since $x^2 + a^2 > 0$, we solve $\\frac{x - a}{(x + a)(x + 1)} \\ge 0$.<br>Since $a < -1$, we have $a < -1 < 1 < -a$. Thus the critical values in ascending order are $a, -1, -a$, giving $a \\le x < -1$ or $x > -a$.`
    },
    {
      id: "ACJC-2025-Promo-Q4b",
      skillId: "1.3.2",
      source: "ACJC Promo 2025 Q4",
      tier: 3,
      ao: "AO2",
      promptHtml: `Given that $k$ is a constant and $k > 1$, solve the inequality $$\\frac{kx^2 + 1}{x^2 + (k + 1)x + k} > -1,$$ giving your answer in terms of $k$.`,
      parts: [
        {
          id: "p1",
          label: "Solution set in terms of $k$:",
          type: "text",
          placeholder: "Enter inequality in terms of k",
          hint: "Combine over (x + k)(x + 1); check the discriminant of the numerator!",
          symbols: ["<", ">", "∪", "∞", "-∞", "(", ")", "-"],
          accepted: ["x<-k or x>-1", "(-∞,-k)∪(-1,∞)", "(-inf,-k)u(-1,inf)"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{(k + 1)x^2 + (k + 1)x + (k + 1)}{(x + k)(x + 1)} > 0 \\Rightarrow \\frac{(k + 1)(x^2 + x + 1)}{(x + k)(x + 1)} > 0$.<br>Since $k > 1 \\Rightarrow k + 1 > 0$ and $x^2 + x + 1 = (x + \\frac{1}{2})^2 + \\frac{3}{4} > 0$, we need $(x + k)(x + 1) > 0$. Because $k > 1 \\Rightarrow -k < -1$, we get $x < -k$ or $x > -1$.`
    },
    {
      id: "EJC-2024-Promo-Q2",
      skillId: "1.3.2",
      source: "EJC Promo 2024 Q2",
      tier: 3,
      ao: "AO2",
      promptHtml: `Solve the inequality $$3 - |1 - x^2| \\ge \\frac{x + 5}{2}.$$`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Check both cases: |x| ≤ 1 and |x| > 1",
          hint: "Split into Case 1: -1 ≤ x ≤ 1 (|1-x²| = 1-x²) and Case 2: x < -1 or x > 1 (|1-x²| = x²-1)",
          symbols: ["≤", ">=", "<=", "=", "[", "]", "∪", "{", "}"],
          accepted: ["-1.5<=x<=-0.5 or x=1", "-3/2<=x<=-1/2 or x=1", "[-1.5,-0.5]∪{1}", "[-3/2,-1/2]u{1}"],
          traps: [
            {
              match: ["-1.5<=x<=-0.5", "[-1.5,-0.5]"],
              msg: "Boundary Case Trap: Don't forget to check $|x| \\le 1$! For $-1 \\le x \\le 1$, $3 - (1 - x^2) \\ge \\frac{x+5}{2} \\Rightarrow 2x^2 - x - 1 \\ge 0 \\Rightarrow (2x+1)(x-1) \\ge 0$, which yields $x = 1$ as an isolated solution!"
            }
          ]
        }
      ],
      solutionHtml: `• Case 1 ($-1 \\le x \\le 1$): $2 + x^2 \\ge \\frac{x + 5}{2} \\Rightarrow (2x + 1)(x - 1) \\ge 0 \\Rightarrow -1 \\le x \\le -0.5$ or $x = 1$.<br>• Case 2 ($x < -1$ or $x > 1$): $4 - x^2 \\ge \\frac{x + 5}{2} \\Rightarrow (2x + 3)(x - 1) \\le 0 \\Rightarrow -1.5 \\le x < -1$.<br>Combining both cases gives $-1.5 \\le x \\le -0.5$ or $x = 1$.`
    },
    {
      id: "HCI-2025-P1-Q1",
      skillId: "1.3.2",
      source: "HCI Prelim 2025 P1 Q1",
      tier: 3,
      ao: "AO1 • AO2",
      promptHtml: `A curve has equation $$y = x + 1 + \\frac{3}{x - 1}.$$ Using differentiation, find the exact set of values of $x$ where the curve is strictly decreasing.`,
      parts: [
        {
          id: "p1",
          label: "Set of values of $x$:",
          type: "text",
          placeholder: "Exclude the vertical asymptote x = 1!",
          hint: "Solve dy/dx < 0 and exclude x = 1",
          symbols: ["<", ">", "√", "∪", "(", ")"],
          accepted: ["1-√3<x<1 or 1<x<1+√3", "1-sqrt(3)<x<1 or 1<x<1+sqrt(3)", "(1-√3,1)∪(1,1+√3)", "(1-sqrt(3),1)u(1,1+sqrt(3))"],
          traps: [
            {
              match: ["1-√3<x<1+√3", "1-sqrt(3)<x<1+sqrt(3)", "(1-√3,1+√3)"],
              msg: "Asymptote Break Trap: The curve is undefined at $x = 1$, so it cannot be continuous or strictly decreasing across $x = 1$! Split the interval at $x = 1$."
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{dy}{dx} = 1 - \\frac{3}{(x - 1)^2} < 0 \\Rightarrow (x - 1)^2 < 3 \\Rightarrow 1 - \\sqrt{3} < x < 1 + \\sqrt{3}$ with $x \\neq 1$.<br>Hence $1 - \\sqrt{3} < x < 1$ or $1 < x < 1 + \\sqrt{3}$.`
    },

    // =========================================================================
    // SKILL 1.3.3: GRAPHICAL INEQUALITIES & PARAMETER CONDITIONS (10 QUESTIONS)
    // =========================================================================
    {
      id: "EJC-2023-P2-Q2b",
      skillId: "1.3.3",
      source: "EJC Prelim 2023 P2 Q2",
      tier: 1,
      ao: "AO1 • AO2",
      promptHtml: `By sketching the curves $y = |x^2 - 7x + 3|$ and $y = 13 - x$ on the same axes, solve the inequality $$|x^2 - 7x + 3| < 13 - x$$ in exact form.`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Notice the tangent/touching point at x = 4!",
          hint: "Solve x² - 7x + 3 = 13 - x and -(x² - 7x + 3) = 13 - x",
          symbols: ["<", ">", "√", "∪", "(", ")"],
          accepted: ["3-√19<x<4 or 4<x<3+√19", "3-sqrt(19)<x<4 or 4<x<3+sqrt(19)", "(3-√19,4)∪(4,3+√19)", "(3-sqrt(19),4)u(4,3+sqrt(19))"],
          traps: [
            {
              match: ["3-√19<x<3+√19", "3-sqrt(19)<x<3+sqrt(19)", "(3-√19,3+√19)"],
              msg: "Reflected Vertex Touch Trap: At $x = 4$, $|4^2 - 7(4) + 3| = 9 = 13 - 4$, so the line $y = 13 - x$ touches the reflected branch at $x = 4$! Since the inequality is strict ($<$), $x = 4$ must be excluded."
            }
          ]
        }
      ],
      solutionHtml: `• Unreflected branch: $x^2 - 7x + 3 = 13 - x \\Rightarrow x^2 - 6x - 10 = 0 \\Rightarrow x = 3 \\pm \\sqrt{19}$.<br>• Reflected branch: $-x^2 + 7x - 3 = 13 - x \\Rightarrow (x - 4)^2 = 0 \\Rightarrow x = 4$ (tangent point).<br>From the sketch, $y = |x^2 - 7x + 3|$ lies strictly below $y = 13 - x$ for $3 - \\sqrt{19} < x < 4$ or $4 < x < 3 + \\sqrt{19}$.`
    },
    {
      id: "JPJC-2025-P1-Q2",
      skillId: "1.3.3",
      source: "JPJC Prelim 2025 P1 Q2",
      tier: 1,
      ao: "AO1 • AO2",
      promptHtml: `Given that $a > 1$, find the roots of $\\frac{1}{(x - a)^2} = |x - a|$ in terms of $a$, and hence by sketching $y = \\frac{1}{(x - a)^2}$ and $y = |x - a|$, solve $$\\frac{1}{(x - a)^2} > |x - a|.$$`,
      parts: [
        {
          id: "p1",
          label: "Solution set in terms of $a$:",
          type: "text",
          placeholder: "Remember the vertical asymptote x = a!",
          hint: "Intersections are at x = a - 1 and x = a + 1; exclude x = a",
          symbols: ["<", ">", "∪", "(", ")"],
          accepted: ["a-1<x<a or a<x<a+1", "(a-1,a)∪(a,a+1)", "(a-1,a)u(a,a+1)"],
          traps: [
            {
              match: ["a-1<x<a+1", "(a-1,a+1)"],
              msg: "Vertical Asymptote Trap: $\\frac{1}{(x - a)^2}$ is undefined at $x = a$, so split the interval at $x = a$!"
            }
          ]
        }
      ],
      solutionHtml: `$|x - a|^3 = 1 \\Rightarrow |x - a| = 1 \\Rightarrow x = a \\pm 1$. From the graphs (symmetric about $x = a$), $\\frac{1}{(x - a)^2} > |x - a|$ for $a - 1 < x < a$ or $a < x < a + 1$.`
    },
    {
      id: "TMJC-2025-P1-Q1b",
      skillId: "1.3.3",
      source: "TMJC Prelim 2025 P1 Q1",
      tier: 1,
      ao: "AO1 • AO2",
      promptHtml: `By sketching the graphs of $y = |x - a|$ and $y = \\frac{1}{|x - a|}$ (where $a > 1$) on the same diagram, solve the inequality $$|x - a| > \\frac{1}{|x - a|}.$$`,
      parts: [
        {
          id: "p1",
          label: "Solution set in terms of $a$:",
          type: "text",
          placeholder: "Enter inequality in terms of a",
          hint: "The V-graph lies above the reciprocal graph outside [a - 1, a + 1]",
          symbols: ["<", ">", "∪", "∞", "-∞", "(", ")"],
          accepted: ["x<a-1 or x>a+1", "(-∞,a-1)∪(a+1,∞)", "(-inf,a-1)u(a+1,inf)"],
          traps: []
        }
      ],
      solutionHtml: `The two graphs intersect at $x = a - 1$ and $x = a + 1$. Outside these points ($x < a - 1$ or $x > a + 1$), $|x - a| > 1 > \\frac{1}{|x - a|}$.`
    },
    {
      id: "ACJC-2025-Promo-Q4a",
      skillId: "1.3.3",
      source: "ACJC Promo 2025 Q4",
      tier: 2,
      ao: "AO2",
      promptHtml: `The graphs of $y = |a - bx|$ and $y = |mx - 6|$ (where $a, b, m > 0$) are drawn on the same axes. The graph of $y = |a - bx|$ meets the $x$-axis at $\\left(\\frac{9}{4}, 0\\right)$.<br>Given that the solution set of $|mx - 6| < |a - bx|$ is $\\{x \\in \\mathbb{R} : x < 1 \\text{ or } x > 3\\}$, find the values of $a, b,$ and $m$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Use x-intercept a/b = 9/4 and intersections at x = 1, 3",
          symbols: [],
          accepted: ["9"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "",
          symbols: [],
          accepted: ["4"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $m =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "At x = 1 and x = 3, |mx - 6| = |a - bx|",
          symbols: [],
          accepted: ["1"],
          traps: []
        }
      ],
      solutionHtml: `1) $x$-intercept gives $\\frac{a}{b} = \\frac{9}{4} \\Rightarrow a = \\frac{9}{4}b$.<br>2) Since $|mx - 6| < |a - bx|$ holds for $x < 1$ or $x > 3$, the V-graph $y = |mx - 6|$ is flatter ($m < b$) and intersects $y = |a - bx|$ at $x = 1$ and $x = 3$ (straddling the vertex $x = 2.25$).<br>At $x = 1$: $6 - m = a - b = \\frac{5}{4}b$.<br>At $x = 3$: $6 - 3m = 3b - a = \\frac{3}{4}b$.<br>Solving gives $m = 1,\\; b = 4,\\; a = 9$.`
    },
    {
      id: "NJC-2025-P1-Q3ii",
      skillId: "1.3.3",
      source: "NJC Prelim 2025 P1 Q3",
      tier: 2,
      ao: "AO2",
      promptHtml: `By sketching the graphs of $y = -\\frac{b}{x - a}$ and $y = |x - a|$ on the same axes (where $a > b > 1$), solve the inequality $$-\\frac{b}{x - a} < |x - a|$$ in terms of $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "Solution set in terms of $a$ and $b$:",
          type: "text",
          placeholder: "Enter inequality in terms of a and √b",
          hint: "For x > a, -b/(x-a) < 0 < |x-a| always holds; for x < a, solve -b/(x-a) = a - x",
          symbols: ["<", ">", "√", "∪", "∞", "-∞", "(", ")"],
          accepted: ["x<a-√b or x>a", "x<a-sqrt(b) or x>a", "(-∞,a-√b)∪(a,∞)", "(-inf,a-sqrt(b))u(a,inf)"],
          traps: []
        }
      ],
      solutionHtml: `• For $x > a$: $-\\frac{b}{x - a} < 0 < |x - a|$, so all $x > a$ satisfy the inequality.<br>• For $x < a$: $-\\frac{b}{x - a} = a - x \\Rightarrow (a - x)^2 = b \\Rightarrow x = a - \\sqrt{b}$. From the graph, $-\\frac{b}{x - a} < |x - a|$ for $x < a - \\sqrt{b}$.`
    },
    {
      id: "HCI-2024-Promo-Q4b",
      skillId: "1.3.3",
      source: "HCI Promo 2024 Q4",
      tier: 2,
      ao: "AO2",
      promptHtml: `By sketching the curve $y = \\left|\\frac{2x - q}{x - 1}\\right|$ (where $q > 2$) and a suitable straight line on the same axes, solve the inequality $$\\left|\\frac{2x - q}{x - 1}\\right| - 2x > 0$$ in terms of $q$.`,
      parts: [
        {
          id: "p1",
          label: "Solution set in terms of $q$:",
          type: "text",
          placeholder: "Remember the vertical asymptote x = 1!",
          hint: "For x < 0, |...| > 0 > 2x; for 0 ≤ x < q/2, solve (q - 2x)/(x - 1) = 2x",
          symbols: ["<", ">", "√", "∪", "∞", "-∞", "(", ")"],
          accepted: ["x<1 or 1<x<√(q/2)", "x<1 or 1<x<sqrt(q/2)", "(-∞,1)∪(1,√(q/2))", "(-inf,1)u(1,sqrt(q/2))"],
          traps: [
            {
              match: ["x<√(q/2)", "x<sqrt(q/2)", "(-∞,√(q/2))"],
              msg: "Asymptote Exclusion Trap: At $x = 1$, the curve has a vertical asymptote and is undefined, so $x < 1$ or $1 < x < \\sqrt{\\frac{q}{2}}$!"
            }
          ]
        }
      ],
      solutionHtml: `Compare $y = \\left|\\frac{2x - q}{x - 1}\\right|$ with $y = 2x$. For $x < 1$ (except $x = 1$), the curve lies strictly above $y = 2x$. On $1 < x < \\frac{q}{2}$, $\\frac{q - 2x}{x - 1} = 2x \\Rightarrow 2x^2 = q \\Rightarrow x = \\sqrt{\\frac{q}{2}}$. Hence $x < 1$ or $1 < x < \\sqrt{\\frac{q}{2}}$.`
    },
    {
      id: "TJC-2024-Promo-Q2",
      skillId: "1.3.3",
      source: "TJC Promo 2024 Q2",
      tier: 2,
      ao: "AO2",
      promptHtml: `The graphs of $y = |2x - p|$ and $y = qx$ (where $p > 1$ and $q > 0$) have only <strong>one</strong> point of intersection.<br>(a) State the least value of $q$.<br>(b) Solve the inequality $|2x - p| > qx$ in terms of $p$ and $q$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Least value of $q =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Compare the gradient q with the right-hand arm gradient 2 of y = |2x - p|",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Solution set for $|2x - p| > qx$:",
          type: "text",
          placeholder: "Enter inequality in terms of p and q",
          hint: "The single intersection occurs on the left arm p - 2x = qx",
          symbols: ["<", ">"],
          accepted: ["x<p/(q+2)", "x<p/(2+q)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> For $y = qx$ (passing through the origin) to intersect $y = |2x - p|$ only once, its gradient $q$ must be at least the gradient of the right arm ($2$), so least $q = 2$.<br><strong>(b)</strong> The unique intersection is on the left arm: $p - 2x = qx \\Rightarrow x = \\frac{p}{q + 2}$. Thus $|2x - p| > qx$ for $x < \\frac{p}{q + 2}$.`
    },
    {
      id: "YIJC-2025-P1-Q7biii",
      skillId: "1.3.3",
      source: "YIJC Prelim 2025 P1 Q7",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Without using a calculator, find the range of values of $k$ for which the equation $$|2x - 1| = x^2 - 4x - 2 + k$$ has <strong>only positive real roots</strong>.`,
      parts: [
        {
          id: "p1",
          label: "Range of values of $k$:",
          type: "text",
          placeholder: "Enter inequality for k",
          hint: "Compare y = |2x - 1| with the vertically shifted parabola y = x² - 4x - 2 + k",
          symbols: ["<", ">", "≤", "≥", "(", "]"],
          accepted: ["3<k<=10", "3<k≤10", "(3,10]"],
          traps: [
            {
              match: ["3<=k<=10", "[3,10]"],
              msg: "Zero Root Trap: When $k = 3$, at $x = 0$, LHS $= | -1 | = 1$ and RHS $= -2 + 3 = 1$, giving $x = 0$ which is NOT positive! Thus $k > 3$ strictly."
            }
          ]
        }
      ],
      solutionHtml: `• Lower bound (no negative/zero roots): At $x = 0$, the parabola's $y$-intercept $-2 + k$ must lie strictly above $|2(0) - 1| = 1 \\Rightarrow k > 3$.<br>• Upper bound (real roots exist): For $x \\ge \\frac{1}{2}$, $x^2 - 4x - 2 + k = 2x - 1 \\Rightarrow x^2 - 6x + (k - 1) = 0$. Discriminant $\\Delta = 36 - 4(k - 1) \\ge 0 \\Rightarrow k \\le 10$ (touching at $x = 3 > \\frac{1}{2}$).<br>Hence $3 < k \\le 10$.`
    },
    {
      id: "TJC-2025-Promo-Q2",
      skillId: "1.3.3",
      source: "TJC Promo 2025 Q2",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Do not use a calculator in answering this question.<br>A curve $C$ has equation $x^2 + 2xy + 4y^2 = 8$. By considering the intersection between $C$ and a horizontal line $y = k$, find the exact range of $y$-values attained by $C$.`,
      parts: [
        {
          id: "p1",
          label: "Exact range of $y$-values:",
          type: "text",
          placeholder: "Enter closed interval or inequality in surd form",
          hint: "Require discriminant Δ ≥ 0 for the quadratic in x",
          symbols: ["≤", ">=", "<=", "√", "[", "]", "-"],
          accepted: ["-√(8/3)<=y<=√(8/3)", "-sqrt(8/3)<=y<=sqrt(8/3)", "[-√(8/3),√(8/3)]", "[-sqrt(8/3),sqrt(8/3)]", "-2√6/3<=y<=2√6/3", "-2sqrt(6)/3<=y<=2sqrt(6)/3"],
          traps: []
        }
      ],
      solutionHtml: `Substituting $y = k$ gives $x^2 + 2kx + (4k^2 - 8) = 0$. For real $x$ to exist, $\\Delta = (2k)^2 - 4(1)(4k^2 - 8) \\ge 0 \\Rightarrow 32 - 12k^2 \\ge 0 \\Rightarrow k^2 \\le \\frac{8}{3} \\Rightarrow -\\sqrt{\\frac{8}{3}} \\le y \\le \\sqrt{\\frac{8}{3}}$.`
    },
    {
      id: "ACJC-2024-P1-Q9iv",
      skillId: "1.3.3",
      source: "ACJC Prelim 2024 P1 Q9",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The function $g$ is defined by $$g(x) = (x - a) + \\frac{1}{|x - a|}$$ for $x \\in \\mathbb{R},\\; x < a$, where $a$ is a positive constant.<br>By considering the graphs of $y = g(x)$ and $y = g^{-1}(x)$, solve the inequality $g^{-1}(x) > g(x)$ in terms of $a$.`,
      parts: [
        {
          id: "p1",
          label: "Solution set in terms of $a$:",
          type: "text",
          placeholder: "Enter inequality in terms of a",
          hint: "For x < a, g(x) = x - a - 1/(x - a); intersections of y = g(x) and y = g⁻¹(x) lie on y = x",
          symbols: ["<", ">", "-"],
          accepted: ["x<a-1/a", "x<(a^2-1)/a", "(-∞,a-1/a)", "(-inf,a-1/a)"],
          traps: []
        }
      ],
      solutionHtml: `For $x < a$, $|x - a| = a - x$, so $g(x) = x - a + \\frac{1}{a - x}$. Since $g$ is strictly increasing on $(-\\infty, a)$, $y = g(x)$ and $y = g^{-1}(x)$ intersect on $y = x$: $x - a + \\frac{1}{a - x} = x \\Rightarrow \\frac{1}{a - x} = a \\Rightarrow x = a - \\frac{1}{a}$.<br>From the reflection across $y = x$, $g^{-1}(x) > g(x)$ for $x < a - \\frac{1}{a}$.`
    },

    // =========================================================================
    // SKILL 1.3.4: 'HENCE' SUBSTITUTIONS (|x|, e^x, ln x, sin x, 1/x) (11 QUESTIONS)
    // =========================================================================
    {
      id: "ASRJC-2025-P2-Q2b",
      skillId: "1.3.4",
      source: "ASRJC Prelim 2025 P2 Q2",
      tier: 1,
      ao: "AO1 • AO2",
      promptHtml: `Given that the solution to $\\frac{x + 4}{x + 1} \\ge \\frac{x + 2}{2}$ is $x \\le -3$ or $-1 < x \\le 2$, deduce the exact solution to $$1 + \\frac{3}{e^x + 1} \\ge \\frac{e^x + 2}{2}.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact solution for $x$:",
          type: "text",
          placeholder: "Remember e^x > 0 for all real x!",
          hint: "1 + 3/(e^x + 1) = (e^x + 4)/(e^x + 1); replace x by e^x > 0",
          symbols: ["≤", ">=", "<=", "ln(", "ln "],
          accepted: ["x<=ln2", "x<=ln(2)", "x≤ln2", "x≤ln(2)", "(-∞,ln2]", "(-inf,ln(2)]"],
          traps: [
            {
              match: ["-1<x<=ln2", "(-1,ln2]"],
              msg: "Exponential Positivity Trap: Replacing $x$ with $e^x$ gives $e^x \\le -3$ (no solution) or $-1 < e^x \\le 2$. Since $e^x > 0$ automatically for all $x \\in \\mathbb{R}$, $-1 < e^x \\le 2$ reduces to $0 < e^x \\le 2 \\Rightarrow x \\le \\ln 2$!"
            }
          ]
        }
      ],
      solutionHtml: `Note $1 + \\frac{3}{e^x + 1} = \\frac{e^x + 4}{e^x + 1}$. Replacing $x$ by $e^x$ gives $e^x \\le -3$ (rejected as $e^x > 0$) or $-1 < e^x \\le 2 \\Rightarrow 0 < e^x \\le 2 \\Rightarrow x \\le \\ln 2$.`
    },
    {
      id: "VJC-2025-P1-Q1b",
      skillId: "1.3.4",
      source: "VJC Prelim 2025 P1 Q1",
      tier: 1,
      ao: "AO1 • AO2",
      promptHtml: `Given that $\\frac{4x - 3}{4x^2 + 3x - 1} \\le 1$ has solution $x < -1$ or $x > \\frac{1}{4}$, find the exact set of values of $x$ that satisfy $$\\frac{4\\ln x - 3}{4(\\ln x)^2 + 3\\ln x - 1} \\le 1.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact solution for $x$:",
          type: "text",
          placeholder: "Remember the domain of ln x is x > 0!",
          hint: "Replace x by ln x, then exponentiate; remember ln x < -1 implies 0 < x < e⁻¹",
          symbols: ["<", ">", "e^(", "∪", "(", ")"],
          accepted: ["0<x<e^(-1) or x>e^(1/4)", "0<x<1/e or x>e^(1/4)", "(0,e^(-1))∪(e^(1/4),∞)", "(0,1/e)u(e^(1/4),inf)", "0<x<e^-1 or x>e^0.25"],
          traps: [
            {
              match: ["x<e^(-1) or x>e^(1/4)", "x<1/e or x>e^(1/4)"],
              msg: "Logarithm Domain Trap: $\\ln x$ is only defined for $x > 0$! So $\\ln x < -1$ gives $0 < x < e^{-1}$, not $x < e^{-1}$."
            }
          ]
        }
      ],
      solutionHtml: `Replacing $x$ with $\\ln x$ gives $\\ln x < -1$ or $\\ln x > \\frac{1}{4}$. Since $x > 0$ for $\\ln x$ to be defined, $0 < x < e^{-1}$ or $x > e^{1/4}$.`
    },
    {
      id: "EJC-2025-P1-Q1b",
      skillId: "1.3.4",
      source: "EJC Prelim 2025 P1 Q1",
      tier: 1,
      ao: "AO1 • AO2",
      promptHtml: `Given that $x + 1 > \\frac{1}{x - 1}$ has solution $-\\sqrt{2} < x < 1$ or $x > \\sqrt{2}$, deduce the exact solution to $$e^x + 1 > \\frac{1}{e^x - 1}.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact solution for $x$:",
          type: "text",
          placeholder: "Enter exact inequality using ln",
          hint: "0 < e^x < 1 gives x < 0, and e^x > √2 gives x > (1/2)ln 2",
          symbols: ["<", ">", "ln(", "ln ", "∪", "∞", "-∞", "(", ")"],
          accepted: ["x<0 or x>(1/2)ln2", "x<0 or x>0.5ln2", "x<0 or x>ln(√2)", "x<0 or x>ln(sqrt(2))", "(-∞,0)∪(0.5ln2,∞)", "(-inf,0)u((1/2)ln2,inf)"],
          traps: []
        }
      ],
      solutionHtml: `Replacing $x$ with $e^x$ gives $-\\sqrt{2} < e^x < 1$ or $e^x > \\sqrt{2}$. Since $e^x > 0$, we obtain $0 < e^x < 1 \\Rightarrow x < 0$, or $e^x > 2^{1/2} \\Rightarrow x > \\frac{1}{2}\\ln 2$.`
    },
    {
      id: "JPJC-2025-Promo-Q2ii",
      skillId: "1.3.4",
      source: "JPJC Promo 2025 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $\\frac{x + 1}{x - 1} \\ge x + 2$ has solution $x \\le -\\sqrt{3}$ or $1 < x \\le \\sqrt{3}$, deduce the exact range of values of $x$ for which $$\\frac{|x| + 1}{|x| - 1} \\ge |x| + 2.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact range of values of $x$:",
          type: "text",
          placeholder: "Remember |x| ≥ 0!",
          hint: "Replace x by |x| ≥ 0; reject |x| ≤ -√3, and unpack 1 < |x| ≤ √3",
          symbols: ["<", ">", "≤", "≥", "√", "∪", "[", ")", "(", "]"],
          accepted: ["-√3<=x<-1 or 1<x<=√3", "-sqrt(3)<=x<-1 or 1<x<=sqrt(3)", "[-√3,-1)∪(1,√3]", "[-sqrt(3),-1)u(1,sqrt(3)]"],
          traps: []
        }
      ],
      solutionHtml: `Replacing $x$ with $|x|$ gives $|x| \\le -\\sqrt{3}$ (impossible since $|x| \\ge 0$) or $1 < |x| \\le \\sqrt{3} \\Rightarrow -\\sqrt{3} \\le x < -1$ or $1 < x \\le \\sqrt{3}$.`
    },
    {
      id: "NJC-2025-Promo-Q2ii",
      skillId: "1.3.4",
      source: "NJC Promo 2025 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $\\frac{2x - 1}{3 - x} \\ge \\frac{1}{x}$ has solution $-\\sqrt{\\frac{3}{2}} \\le x < 0$ or $\\sqrt{\\frac{3}{2}} \\le x < 3$, deduce the exact solution to $$\\frac{2\\sqrt{x} - 1}{3 - \\sqrt{x}} \\ge \\frac{1}{\\sqrt{x}}.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact solution for $x$:",
          type: "text",
          placeholder: "Remember √x ≥ 0 and square carefully!",
          hint: "Replace x by √x ≥ 0; only √(3/2) ≤ √x < 3 has solutions",
          symbols: ["<", ">", "≤", "≥", "[", ")"],
          accepted: ["3/2<=x<9", "1.5<=x<9", "[3/2,9)", "[1.5,9)"],
          traps: []
        }
      ],
      solutionHtml: `Replacing $x$ with $\\sqrt{x} \\ge 0$ rejects $-\\sqrt{\\frac{3}{2}} \\le \\sqrt{x} < 0$ and leaves $\\sqrt{\\frac{3}{2}} \\le \\sqrt{x} < 3 \\Rightarrow \\frac{3}{2} \\le x < 9$.`
    },
    {
      id: "TMJC-2025-P2-Q1b",
      skillId: "1.3.4",
      source: "TMJC Prelim 2025 P2 Q1",
      tier: 2,
      ao: "AO2",
      promptHtml: `Given that $\\frac{x + 5}{-2x^2 + 5x + 3} < 1$ has solution $x < -\\frac{1}{2}$ or $x > 3$, deduce the exact solution to $$\\frac{\\cos x + 5}{-2\\cos^2 x + 5\\cos x + 3} < 1$$ for $0 \\le x \\le \\pi$.`,
      parts: [
        {
          id: "p1",
          label: "Exact solution for $x$ on $[0, \\pi]$:",
          type: "text",
          placeholder: "Enter exact inequality in terms of π",
          hint: "Note -1 ≤ cos x ≤ 1, so cos x > 3 is impossible; solve cos x < -1/2 on [0, π]",
          symbols: ["<", ">", "≤", "≥", "π", "(", "]"],
          accepted: ["2π/3<x<=π", "2pi/3<x<=pi", "(2π/3,π]", "(2pi/3,pi]"],
          traps: []
        }
      ],
      solutionHtml: `Replacing $x$ with $\\cos x$ gives $\\cos x < -\\frac{1}{2}$ or $\\cos x > 3$ (impossible since $-1 \\le \\cos x \\le 1$). For $0 \\le x \\le \\pi$, $\\cos x < -\\frac{1}{2} \\Rightarrow \\frac{2\\pi}{3} < x \\le \\pi$.`
    },
    {
      id: "SAJC-2025-Promo-Q2iii",
      skillId: "1.3.4",
      source: "SAJC Promo 2025 Q2",
      tier: 2,
      ao: "AO2",
      promptHtml: `Given that $\\frac{1}{x - 1} + \\frac{3}{x + 1} \\le 2 - 2x$ has solution $x < -1$ or $0 \\le x < 1$, deduce the exact solution to $$\\frac{1}{\\ln x - 1} + \\frac{3}{\\ln x + 1} \\le 2 - \\ln(x^2).$$`,
      parts: [
        {
          id: "p1",
          label: "Exact solution for $x$:",
          type: "text",
          placeholder: "Remember ln(x²) = 2 ln x for x > 0!",
          hint: "Replace x by ln x and apply x > 0",
          symbols: ["<", ">", "≤", "≥", "e", "^", "∪", "(", ")", "["],
          accepted: ["0<x<e^(-1) or 1<=x<e", "0<x<1/e or 1<=x<e", "(0,e^(-1))∪[1,e)", "(0,1/e)u[1,e)", "0<x<e^-1 or 1<=x<e"],
          traps: []
        }
      ],
      solutionHtml: `Since $\\ln(x^2) = 2\\ln x$ for $x > 0$, replacing $x$ with $\\ln x$ gives $\\ln x < -1$ or $0 \\le \\ln x < 1 \\Rightarrow 0 < x < e^{-1}$ or $1 \\le x < e$.`
    },
    {
      id: "SAJC-2025-P2-Q1ii",
      skillId: "1.3.4",
      source: "SAJC Prelim 2025 P2 Q1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Given that $3|x^2 - 4| \\le |x + 2|$ has solution $\\frac{5}{3} \\le x \\le \\frac{7}{3}$ or $x = -2$, deduce the exact solution to $$\\frac{3}{x^2}|1 - 4x^2| \\le \\left|\\frac{1 + 2x}{x}\\right|.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact solution for $x$:",
          type: "text",
          placeholder: "Notice the substitution x ↦ 1/x!",
          hint: "Divide by x² > 0 (since x ≠ 0): 3|(1/x)² - 4| ≤ |(1/x) + 2|",
          symbols: ["≤", ">=", "<=", "=", "[", "]", "∪", "{", "}", "-"],
          accepted: ["3/7<=x<=3/5 or x=-1/2", "3/7≤x≤3/5 or x=-1/2", "[3/7,3/5]∪{-1/2}", "[3/7,3/5]u{-1/2}", "3/7<=x<=3/5 or x=-0.5"],
          traps: []
        }
      ],
      solutionHtml: `Note $x \\neq 0$ and $\\frac{3}{x^2}|1 - 4x^2| = 3\\left|\\frac{1}{x^2} - 4\\right|$, while $\\left|\\frac{1 + 2x}{x}\\right| = \\left|\\frac{1}{x} + 2\\right|$. Replacing $x$ by $\\frac{1}{x}$ gives $\\frac{5}{3} \\le \\frac{1}{x} \\le \\frac{7}{3}$ or $\\frac{1}{x} = -2 \\Rightarrow \\frac{3}{7} \\le x \\le \\frac{3}{5}$ or $x = -\\frac{1}{2}$.`
    },
    {
      id: "HCI-2025-Promo-Q1b",
      skillId: "1.3.4",
      source: "HCI Promo 2025 Q1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Given that $|3x - 5| > \\left|x + \\frac{1}{3}\\right|$ has solution $x < \\frac{7}{6}$ or $x > \\frac{8}{3}$, deduce the solution to $$\\left|\\frac{3 - 5x}{x}\\right| > \\left|\\frac{3 + x}{3x}\\right|.$$`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Watch the sign reversal when taking reciprocals of 1/x < 7/6!",
          hint: "Replace x by 1/x (with x ≠ 0): 1/x < 7/6 splits into x < 0 or x > 6/7",
          symbols: ["<", ">", "∪", "∞", "-∞", "(", ")"],
          accepted: ["x<0 or 0<x<3/8 or x>6/7", "(-∞,0)∪(0,3/8)∪(6/7,∞)", "(-inf,0)u(0,3/8)u(6/7,inf)"],
          traps: [
            {
              match: ["x<3/8 or x>6/7", "(-∞,3/8)∪(6/7,∞)"],
              msg: "Zero Exclusion Trap: $x = 0$ is undefined in the denominators of $\\left|\\frac{3-5x}{x}\\right|$ and $\\left|\\frac{3+x}{3x}\\right|$! Split $x < \\frac{3}{8}$ into $x < 0$ or $0 < x < \\frac{3}{8}$."
            }
          ]
        }
      ],
      solutionHtml: `Rewriting as $\\left|\\frac{3}{x} - 5\\right| > \\left|\\frac{1}{x} + \\frac{1}{3}\\right|$ (with $x \\neq 0$), replace $x$ by $\\frac{1}{x}$: $\\frac{1}{x} < \\frac{7}{6}$ or $\\frac{1}{x} > \\frac{8}{3}$.<br>• $\\frac{1}{x} < \\frac{7}{6} \\Rightarrow x < 0$ or $x > \\frac{6}{7}$.<br>• $\\frac{1}{x} > \\frac{8}{3} \\Rightarrow 0 < x < \\frac{3}{8}$.`
    },
    {
      id: "CJC-2023-P2-Q1b",
      skillId: "1.3.4",
      source: "CJC Prelim 2023 P2 Q1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Given that $\\frac{x^2 + 2x - 5}{x^2 - 2x} < 2$ has solution $x < 0$ or $1 < x < 2$ or $x > 5$, deduce the solution to $$\\frac{x^2 + 2|x| - 5}{x^2 - 2|x|} > 2.$$`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Notice BOTH x ↦ |x| AND the inequality sign flipped (< to >)!",
          hint: "First take the complement of x < 0 or 1 < x < 2 or x > 5 (excluding x = 0, 2), then replace x by |x|",
          symbols: ["<", ">", "≠", "∪", "(", ")"],
          accepted: ["-5<x<-2 or -1<x<0 or 0<x<1 or 2<x<5", "(-5,-2)∪(-1,0)∪(0,1)∪(2,5)", "(-5,-2)u(-1,0)u(0,1)u(2,5)", "-5<x<-2 or 2<x<5 or -1<x<1,x≠0"],
          traps: []
        }
      ],
      solutionHtml: `1) Reversing $<$ to $>$ gives the complement of $(x < 0 \\text{ or } 1 < x < 2 \\text{ or } x > 5)$ excluding undefined points $x = 0, 2$: $0 < x < 1$ or $2 < x < 5$.<br>2) Replacing $x$ with $|x|$ gives $0 < |x| < 1$ or $2 < |x| < 5 \\Rightarrow -5 < x < -2$ or $-1 < x < 0$ or $0 < x < 1$ or $2 < x < 5$.`
    },
    {
      id: "DHS-2024-P1-Q1b",
      skillId: "1.3.4",
      source: "DHS Prelim 2024 P1 Q1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Given that $\\frac{2x^2 + 2x - 11}{x^2 - 2x + 1} \\ge 1$ has solution $x \\le -6$ or $x \\ge 2$, deduce the solution to $$\\frac{11x^2 - 2x - 2}{x^2 - 2x + 1} \\le -1.$$`,
      parts: [
        {
          id: "p1",
          label: "Solution set for $x$:",
          type: "text",
          placeholder: "Divide numerator and denominator by x² and negate!",
          hint: "Note x = 0 gives -2/1 = -2 ≤ -1 (valid!), and for x ≠ 0, replacing x by 1/x gives 1/x ≤ -6 or 1/x ≥ 2",
          symbols: ["≤", ">=", "<=", "[", "]", "-"],
          accepted: ["-1/6<=x<=1/2", "-1/6≤x≤1/2", "[-1/6,1/2]", "[-1/6,0.5]"],
          traps: []
        }
      ],
      solutionHtml: `Check $x = 0$: $\\frac{-2}{1} = -2 \\le -1$ holds! For $x \\neq 0$, divide numerator and denominator by $x^2$ and multiply by $-1$:<br>$\\frac{2(\\frac{1}{x})^2 + 2(\\frac{1}{x}) - 11}{(\\frac{1}{x})^2 - 2(\\frac{1}{x}) + 1} \\ge 1 \\Rightarrow \\frac{1}{x} \\le -6$ or $\\frac{1}{x} \\ge 2 \\Rightarrow -\\frac{1}{6} \\le x < 0$ or $0 < x \\le \\frac{1}{2}$.<br>Including $x = 0$ gives $-\\frac{1}{6} \\le x \\le \\frac{1}{2}$.`
    }
  ]
};
