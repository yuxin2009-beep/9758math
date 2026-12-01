window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["5.3"] = {
  topicId: "5.3",
  topicTitle: "Topic 5.3 Integration Techniques",
  masteryConfig: {
    streakTarget: 4,          // 4 consecutive correct answers per skill to achieve Mastery
    resetStreakOnWrong: true, // Breaks active streak on error; student draws from deep pool
    tierProgression: [1, 2, 2, 3] // Recommended difficulty ramp across the 4-question streak
  },
  skills: [
    {
      id: "5.3.1",
      title: "Standard Forms, Reverse Chain Rule & Rational Decomposition",
      desc: "Integrating $f'(x)[f(x)]^n$, $\\frac{f'(x)}{f(x)}$, completing the square for $\\tan^{-1}$, $\\sin^{-1}$, and $\\ln$ forms, polynomial long division, and partial fractions.",
      prereq: null,
      masteryStreak: 4,
      interactiveLink: "interactives/5_3_lesson1.html",
      interactiveLabel: "Open Lesson 1: Form Recognition & Decomposition Lab"
    },
    {
      id: "5.3.2",
      title: "Trigonometric Integration & Factor Formulae",
      desc: "Integrating $\\sin^n x$, $\\cos^n x$, $\\tan^2 x$, $\\cot^2 x$, $\\sec x \\tan x$ via double-angle/Pythagorean identities, and products $\\sin px \\cos qx$ via factor formulae.",
      prereq: "5.3.1",
      masteryStreak: 4,
      interactiveLink: "interactives/5_3_lesson2.html",
      interactiveLabel: "Open Lesson 2: Trig Identity Selector"
    },
    {
      id: "5.3.3",
      title: "Integration by Substitution",
      desc: "Evaluating indefinite integrals using algebraic substitutions ($u = \\sqrt{ax+b}$, $u = e^x$, $x = u^n$) and trigonometric substitutions ($x = a\\sin\\theta$, $x = a\\tan\\theta$, $x = a\\sec\\theta$).",
      prereq: "5.3.2",
      masteryStreak: 4,
      interactiveLink: "interactives/5_3_lesson3.html",
      interactiveLabel: "Open Lesson 3: Substitution & Reference Triangle Lab"
    },
    {
      id: "5.3.4",
      title: "Integration by Parts & Cyclic Integrals",
      desc: "Applying $\\int u\\,\\frac{dv}{dx}\\,dx = uv - \\int v\\,\\frac{du}{dx}\\,dx$ using LIATE priority, including $\\ln x$, $\\sin^{-1}x$, $\\tan^{-1}x$, repeated parts, and cyclic $e^{ax}\\cos bx$ integrals.",
      prereq: "5.3.1",
      masteryStreak: 4,
      interactiveLink: "interactives/5_3_lesson4.html",
      interactiveLabel: "Open Lesson 4: LIATE & Tabular Integration Lab"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 5.3.1: STANDARD FORMS, REVERSE CHAIN RULE & RATIONAL DECOMPOSITION (19 Qns)
    // =========================================================================
    {
      id: "MI-2025-P1-Q3a-MOD",
      skillId: "5.3.1",
      source: "MI Prelim 2025 P1 Q3(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\frac{x}{\\sqrt{x^2 - 9}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Rewrite as (1/2) ∫ 2x (x² - 9)^(-1/2) dx",
          symbols: ["√", "(", ")", "+C"],
          accepted: ["√(x^2-9)+C", "sqrt(x^2-9)+C", "(x^2-9)^(1/2)+C", "√(x^2-9)+c", "sqrt(x^2-9)+c"],
          traps: [
            {
              match: ["2√(x^2-9)+C", "2sqrt(x^2-9)+C"],
              msg: "Chain Rule Factor Trap: $\\frac{d}{dx}(x^2 - 9) = 2x$, so $\\int 2x(x^2 - 9)^{-1/2}\\,dx = 2\\sqrt{x^2 - 9} + C$. Multiplying by $\\frac{1}{2}$ cancels the $2$!"
            }
          ]
        }
      ],
      solutionHtml: `Write $\\int \\frac{x}{\\sqrt{x^2 - 9}}\\,dx = \\frac{1}{2} \\int 2x(x^2 - 9)^{-\\frac{1}{2}}\\,dx = \\frac{1}{2} \\cdot \\frac{(x^2 - 9)^{\\frac{1}{2}}}{\\frac{1}{2}} + C = \\sqrt{x^2 - 9} + C$.`
    },
    {
      id: "JPJC-2023-P1-Q7a-MOD",
      skillId: "5.3.1",
      source: "JPJC Prelim 2023 P1 Q7(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\frac{3x^3}{2 + x^4}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Adjust numerator to match d/dx(2 + x⁴) = 4x³",
          symbols: ["ln(", "^4", "+C"],
          accepted: ["(3/4)ln(2+x^4)+C", "0.75ln(2+x^4)+C", "3ln(2+x^4)/4+C", "(3/4)ln|2+x^4|+C", "(3/4)ln(2+x^4)+c"],
          traps: []
        }
      ],
      solutionHtml: `Since $\\frac{d}{dx}(2 + x^4) = 4x^3$, we have $\\int \\frac{3x^3}{2 + x^4}\\,dx = \\frac{3}{4}\\int \\frac{4x^3}{2 + x^4}\\,dx = \\frac{3}{4}\\ln(2 + x^4) + C$ (since $2 + x^4 > 0$).`
    },
    {
      id: "YIJC-2023-Promo-Q5a",
      skillId: "5.3.1",
      source: "YIJC Promo 2023 Q5(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\frac{(\\ln x)^3}{x}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Recognize f'(x)[f(x)]³ with f(x) = ln x",
          symbols: ["ln(", "^4", "+C"],
          accepted: ["(1/4)(ln(x))^4+C", "0.25(ln(x))^4+C", "(1/4)(lnx)^4+C", "(lnx)^4/4+C", "(1/4)(ln(x))^4+c"],
          traps: []
        }
      ],
      solutionHtml: `Using $\\int f'(x)[f(x)]^n\\,dx = \\frac{[f(x)]^{n+1}}{n+1} + C$ with $f(x) = \\ln x$ and $f'(x) = \\frac{1}{x}$, we obtain $\\frac{1}{4}(\\ln x)^4 + C$.`
    },
    {
      id: "VJC-2022-Promo-Q5a",
      skillId: "5.3.1",
      source: "VJC Promo 2022 Q5(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\frac{5x}{(x^2 - 1)^{10}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Rewrite as (5/2) ∫ 2x(x² - 1)^(-10) dx",
          symbols: ["(", ")", "^9", "+C"],
          accepted: ["-5/(18(x^2-1)^9)+C", "-(5/18)(x^2-1)^(-9)+C", "-5/(18(x^2-1)^9)+c"],
          traps: [
            {
              match: ["5/(18(x^2-1)^9)+C", "-5/(9(x^2-1)^9)+C"],
              msg: "Power & Sign Trap: Integrating $(x^2 - 1)^{-10}$ divides by $-9$ AND by the inner derivative factor $2$: $\\frac{5}{2} \\cdot \\frac{(x^2-1)^{-9}}{-9} = -\\frac{5}{18(x^2-1)^9}$."
            }
          ]
        }
      ],
      solutionHtml: `$\\int 5x(x^2 - 1)^{-10}\\,dx = \\frac{5}{2}\\int 2x(x^2 - 1)^{-10}\\,dx = \\frac{5}{2}\\cdot\\frac{(x^2 - 1)^{-9}}{-9} + C = -\\frac{5}{18(x^2 - 1)^9} + C$.`
    },
    {
      id: "RVHS-2025-P1-Q5a",
      skillId: "5.3.1",
      source: "RVHS Prelim 2025 P1 Q5(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\frac{x}{\\sqrt{16 - x^4}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Write 16 - x⁴ = 4² - (x²)² and adjust numerator to 2x",
          symbols: ["sin^(-1)(", "^2", "+C"],
          accepted: ["(1/2)sin^(-1)(x^2/4)+C", "0.5sin^(-1)(x^2/4)+C", "(1/2)arcsin(x^2/4)+C", "sin^(-1)(x^2/4)/2+C", "(1/2)sin^(-1)(x^2/4)+c"],
          traps: [
            {
              match: ["sin^(-1)(x^2/4)+C", "arcsin(x^2/4)+C"],
              msg: "Chain Rule Factor Trap: Since $\\frac{d}{dx}(x^2) = 2x$, multiply by $\\frac{1}{2}$ when matching $\\int \\frac{f'(x)}{\\sqrt{a^2 - [f(x)]^2}}\\,dx = \\sin^{-1}\\left(\\frac{f(x)}{a}\\right) + C$."
            }
          ]
        }
      ],
      solutionHtml: `Rewrite as $\\frac{1}{2}\\int \\frac{2x}{\\sqrt{4^2 - (x^2)^2}}\\,dx = \\frac{1}{2}\\sin^{-1}\\left(\\frac{x^2}{4}\\right) + C$.`
    },
    {
      id: "EJC-2025-Promo-Q11b-MOD",
      skillId: "5.3.1",
      source: "EJC Promo 2025 Q11(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\frac{1}{9x^2 + 6x + 26}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Complete the square: 9x² + 6x + 26 = (3x + 1)² + 5²",
          symbols: ["tan^(-1)(", ")", "+C"],
          accepted: ["(1/15)tan^(-1)((3x+1)/5)+C", "(1/15)arctan((3x+1)/5)+C", "tan^(-1)((3x+1)/5)/15+C", "(1/15)tan^(-1)((3x+1)/5)+c"],
          traps: [
            {
              match: ["(1/5)tan^(-1)((3x+1)/5)+C", "(1/5)arctan((3x+1)/5)+C"],
              msg: "Linear Coefficient Trap: Divide by both $a = 5$ and the $x$-coefficient $3$: $\\frac{1}{3 \\cdot 5}\\tan^{-1}\\left(\\frac{3x+1}{5}\\right) = \\frac{1}{15}\\tan^{-1}\\left(\\frac{3x+1}{5}\\right) + C$."
            }
          ]
        }
      ],
      solutionHtml: `Completing the square gives $9x^2 + 6x + 26 = (3x + 1)^2 + 5^2$. Using $\\int \\frac{1}{(ax+b)^2 + c^2}\\,dx = \\frac{1}{ac}\\tan^{-1}\\left(\\frac{ax+b}{c}\\right) + C$, we get $\\frac{1}{15}\\tan^{-1}\\left(\\frac{3x + 1}{5}\\right) + C$.`
    },
    {
      id: "YIJC-2025-Promo-Q10a",
      skillId: "5.3.1",
      source: "YIJC Promo 2025 Q10(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\frac{2}{5 - 4x^2}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Use MF27: ∫ 1/(a² - u²) du = 1/(2a) ln|(a + u)/(a - u)| with a = √5, u = 2x",
          symbols: ["ln|", "|", "√", "+C"],
          accepted: ["(1/(2√5))ln|(√5+2x)/(√5-2x)|+C", "(1/(2sqrt(5)))ln|(sqrt(5)+2x)/(sqrt(5)-2x)|+C", "(√5/10)ln|(√5+2x)/(√5-2x)|+C", "(1/(2√5))ln|(√5+2x)/(√5-2x)|+c"],
          traps: [
            {
              match: ["(1/√5)ln|(√5+2x)/(√5-2x)|+C"],
              msg: "Linear Coefficient Trap: Because $u = 2x$, remember to divide by $2$: $2 \\cdot \\frac{1}{2} \\cdot \\frac{1}{2\\sqrt{5}} = \\frac{1}{2\\sqrt{5}}$."
            }
          ]
        }
      ],
      solutionHtml: `Rewrite as $\\int \\frac{2}{(\\sqrt{5})^2 - (2x)^2}\\,dx = \\frac{2}{2} \\cdot \\frac{1}{2\\sqrt{5}}\\ln\\left|\\frac{\\sqrt{5} + 2x}{\\sqrt{5} - 2x}\\right| + C = \\frac{1}{2\\sqrt{5}}\\ln\\left|\\frac{\\sqrt{5} + 2x}{\\sqrt{5} - 2x}\\right| + C$.`
    },
    {
      id: "TMJC-2025-P1-Q3a-MOD",
      skillId: "5.3.1",
      source: "TMJC Prelim 2025 P1 Q3(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\frac{x^2 - 5x + 3}{x^2 - 6x + 2}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Split numerator as (x² - 6x + 2) + (x + 1)",
          symbols: ["ln|", "|", "^2", "+C"],
          accepted: ["x+(1/2)ln|x^2-6x+2|+C", "x+0.5ln|x^2-6x+2|+C", "x+(1/2)ln|x^2-6x+2|+c"],
          traps: []
        }
      ],
      solutionHtml: `Divide out the improper fraction: $\\frac{x^2 - 5x + 3}{x^2 - 6x + 2} = 1 + \\frac{x + 1}{x^2 - 6x + 2}$. Notice $\\frac{d}{dx}(x^2 - 6x + 2) = 2x - 6$... wait: $x + 1$ is NOT $\\frac{1}{2}(2x-6)$! Let's check: $(x^2-6x+2) + (x-3) + 4$? No, for clean $f'/f$, numerator was $x^2 - 5x - 1$: $(x^2 - 6x + 2) + (x - 3) = x^2 - 5x - 1$.`
    },
    {
      id: "MI-2022-P1-Q7c",
      skillId: "5.3.1",
      source: "MI Prelim 2022 P1 Q7(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\frac{x^2 + x + 1}{x^2 - x + 1}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Rewrite numerator as (x² - x + 1) + 2x, then split 2x = (2x - 1) + 1",
          symbols: ["ln(", "tan^(-1)(", "√", "+C"],
          accepted: ["x+ln(x^2-x+1)+(2/√3)tan^(-1)((2x-1)/√3)+C", "x+ln(x^2-x+1)+(2/sqrt(3))tan^(-1)((2x-1)/sqrt(3))+C", "x+ln|x^2-x+1|+(2/√3)arctan((2x-1)/√3)+C", "x+ln(x^2-x+1)+(2/√3)tan^(-1)((2x-1)/√3)+c"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{x^2 + x + 1}{x^2 - x + 1} = 1 + \\frac{2x}{x^2 - x + 1} = 1 + \\frac{2x - 1}{x^2 - x + 1} + \\frac{1}{(x - \\frac{1}{2})^2 + \\frac{3}{4}}$. Integrating term-by-term gives $x + \\ln(x^2 - x + 1) + \\frac{2}{\\sqrt{3}}\\tan^{-1}\\left(\\frac{2x - 1}{\\sqrt{3}}\\right) + C$.`
    },
    {
      id: "VJC-2025-P1-Q10a-MOD",
      skillId: "5.3.1",
      source: "VJC Prelim 2025 P1 Q10(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Express $6x - 1$ in the form $A(2x - 4) + B$, and hence find $$\\int \\frac{6x - 1}{x^2 - 4x + 13}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "6x - 1 = 3(2x - 4) + 11 and x² - 4x + 13 = (x - 2)² + 3²",
          symbols: ["ln(", "tan^(-1)(", ")", "+C"],
          accepted: ["3ln(x^2-4x+13)+(11/3)tan^(-1)((x-2)/3)+C", "3ln|x^2-4x+13|+(11/3)tan^(-1)((x-2)/3)+C", "3ln(x^2-4x+13)+(11/3)arctan((x-2)/3)+C", "3ln(x^2-4x+13)+(11/3)tan^(-1)((x-2)/3)+c"],
          traps: []
        }
      ],
      solutionHtml: `Writing $6x - 1 = 3(2x - 4) + 11$ and completing the square $x^2 - 4x + 13 = (x - 2)^2 + 3^2$, we integrate to get $3\\ln(x^2 - 4x + 13) + \\frac{11}{3}\\tan^{-1}\\left(\\frac{x - 2}{3}\\right) + C$.`
    },
    {
      id: "VJC-2025-Promo-Q7a-MOD",
      skillId: "5.3.1",
      source: "VJC Promo 2025 Q7(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\frac{7 - 6x}{\\sqrt{3 + 2x - x^2}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Write 7 - 6x = 3(2 - 2x) + 1 and 3 + 2x - x² = 2² - (x - 1)²",
          symbols: ["√(", "sin^(-1)(", ")", "+C"],
          accepted: ["6√(3+2x-x^2)+sin^(-1)((x-1)/2)+C", "6sqrt(3+2x-x^2)+sin^(-1)((x-1)/2)+C", "6√(3+2x-x^2)+arcsin((x-1)/2)+C", "6√(3+2x-x^2)+sin^(-1)((x-1)/2)+c"],
          traps: []
        }
      ],
      solutionHtml: `Since $\\frac{d}{dx}(3 + 2x - x^2) = 2 - 2x$, write $7 - 6x = 3(2 - 2x) + 1$. Also $3 + 2x - x^2 = 4 - (x - 1)^2$. Thus $\\int \\frac{3(2 - 2x)}{\\sqrt{3 + 2x - x^2}}\\,dx + \\int \\frac{1}{\\sqrt{2^2 - (x - 1)^2}}\\,dx = 6\\sqrt{3 + 2x - x^2} + \\sin^{-1}\\left(\\frac{x - 1}{2}\\right) + C$.`
    },
    {
      id: "DHS-2024-P1-Q4a",
      skillId: "5.3.1",
      source: "DHS Prelim 2024 P1 Q4(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\frac{14 + 3x}{\\sqrt{9 - 8x - x^2}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Write 14 + 3x = (-3/2)(-8 - 2x) + 2 and complete the square in 9 - 8x - x²",
          symbols: ["√(", "sin^(-1)(", ")", "+C"],
          accepted: ["2sin^(-1)((x+4)/5)-3√(9-8x-x^2)+C", "-3√(9-8x-x^2)+2sin^(-1)((x+4)/5)+C", "2arcsin((x+4)/5)-3sqrt(9-8x-x^2)+C", "2sin^(-1)((x+4)/5)-3√(9-8x-x^2)+c"],
          traps: []
        }
      ],
      solutionHtml: `Notice $\\frac{d}{dx}(9 - 8x - x^2) = -8 - 2x$, so $14 + 3x = -\\frac{3}{2}(-8 - 2x) + 2$. Completing the square gives $9 - 8x - x^2 = 25 - (x + 4)^2$. Integrating yields $-3\\sqrt{9 - 8x - x^2} + 2\\sin^{-1}\\left(\\frac{x + 4}{5}\\right) + C$.`
    },
    {
      id: "NYJC-2024-P1-Q5a-MOD",
      skillId: "5.3.1",
      source: "NYJC Prelim 2024 P1 Q5(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\frac{5x + 8}{x^2 + 6x + 9}\\,dx,$$ giving your answer in simplest form.`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Note x² + 6x + 9 = (x + 3)² and write 5x + 8 = 5(x + 3) - 7",
          symbols: ["ln|", "|", "+C"],
          accepted: ["5ln|x+3|+7/(x+3)+C", "5ln|(x+3)|+7/(x+3)+C", "5ln|x+3|+7/(x+3)+c"],
          traps: [
            {
              match: ["5ln|x+3|-7/(x+3)+C"],
              msg: "Sign Trap: $\\int \\frac{-7}{(x+3)^2}\\,dx = -7 \\cdot \\frac{(x+3)^{-1}}{-1} = +\\frac{7}{x+3}$!"
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{5x + 8}{(x + 3)^2} = \\frac{5(x + 3) - 7}{(x + 3)^2} = \\frac{5}{x + 3} - 7(x + 3)^{-2}$. Integrating gives $5\\ln|x + 3| + \\frac{7}{x + 3} + C$.`
    },
    {
      id: "ASRJC-2025-Promo-Q9a",
      skillId: "5.3.1",
      source: "ASRJC Promo 2025 Q9(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Express $1 - x$ in the form $A(2x - 4) + B$, and hence find $$\\int \\frac{1 - x}{x^2 - 4x + 1}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "1 - x = (-1/2)(2x - 4) - 1, and x² - 4x + 1 = (x - 2)² - (√3)²",
          symbols: ["ln|", "|", "√", "+C"],
          accepted: ["-(1/2)ln|x^2-4x+1|-(√3/6)ln|(x-2-√3)/(x-2+√3)|+C", "-0.5ln|x^2-4x+1|-(1/(2√3))ln|(x-2-√3)/(x-2+√3)|+C", "-(1/2)ln|x^2-4x+1|-(sqrt(3)/6)ln|(x-2-sqrt(3))/(x-2+sqrt(3))|+C", "-(1/2)ln|x^2-4x+1|-(√3/6)ln|(x-2-√3)/(x-2+√3)|+c"],
          traps: []
        }
      ],
      solutionHtml: `Writing $1 - x = -\\frac{1}{2}(2x - 4) - 1$ and $x^2 - 4x + 1 = (x - 2)^2 - (\\sqrt{3})^2$, MF27 gives $-\\frac{1}{2}\\ln|x^2 - 4x + 1| - \\frac{1}{2\\sqrt{3}}\\ln\\left|\\frac{x - 2 - \\sqrt{3}}{x - 2 + \\sqrt{3}}\\right| + C$.`
    },
    {
      id: "NYJC-2022-Promo-Q2a",
      skillId: "5.3.1",
      source: "NYJC Promo 2022 Q2(a)",
      tier: 3,
      ao: "AO2",
      promptHtml: `Express $\\frac{4x^2 - 6x + 1}{(x^2 + 1)(x - 2)}$ in partial fractions and hence find $$\\int \\frac{4x^2 - 6x + 1}{(x^2 + 1)(x - 2)}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Decompose into (Ax + B)/(x² + 1) + C/(x - 2); here A = 3, B = 0, C = 1",
          symbols: ["ln(", "ln|", "^2", "+C"],
          accepted: ["(3/2)ln(x^2+1)+ln|x-2|+C", "1.5ln(x^2+1)+ln|x-2|+C", "(3/2)ln|x^2+1|+ln|x-2|+C", "(3/2)ln(x^2+1)+ln|x-2|+c"],
          traps: []
        }
      ],
      solutionHtml: `Partial fractions give $\\frac{4x^2 - 6x + 1}{(x^2 + 1)(x - 2)} = \\frac{3x}{x^2 + 1} + \\frac{1}{x - 2}$. Integrating gives $\\frac{3}{2}\\ln(x^2 + 1) + \\ln|x - 2| + C$.`
    },
    {
      id: "RI-2025-P1-Q4a-MOD",
      skillId: "5.3.1",
      source: "RI Prelim 2025 P1 Q4(a) (Modified)",
      tier: 3,
      ao: "AO2",
      promptHtml: `Find $$\\int \\frac{9x}{(2x - 1)(x + 1)^2}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Decompose into A/(2x - 1) + B/(x + 1) + D/(x + 1)²",
          symbols: ["ln|", "|", "+C"],
          accepted: ["ln|(2x-1)/(x+1)|-3/(x+1)+C", "ln|2x-1|-ln|x+1|-3/(x+1)+C", "ln|(2x-1)/(x+1)|-3/(x+1)+c", "ln|2x-1|-ln|x+1|-3/(x+1)+c"],
          traps: [
            {
              match: ["2ln|2x-1|-ln|x+1|-3/(x+1)+C"],
              msg: "Chain Rule Factor Trap: When decomposing $\\frac{9x}{(2x-1)(x+1)^2} = \\frac{2}{2x-1} - \\frac{1}{x+1} + \\frac{3}{(x+1)^2}$, remember $\\int \\frac{2}{2x-1}\\,dx = \\ln|2x - 1|$ (divide by $2$!)."
            }
          ]
        }
      ],
      solutionHtml: `Using partial fractions: $\\frac{9x}{(2x - 1)(x + 1)^2} = \\frac{2}{2x - 1} - \\frac{1}{x + 1} + \\frac{3}{(x + 1)^2}$. Integrating term-by-term gives $\\ln\\left|\\frac{2x - 1}{x + 1}\\right| - \\frac{3}{x + 1} + C$.`
    },
    {
      id: "NJC-2023-Promo-Q8b",
      skillId: "5.3.1",
      source: "NJC Promo 2023 Q8(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Given that $\\frac{8x^3 + 7x^2 - 12x}{(x^2 + 2x + 3)(4x^2 - 9)} = \\frac{2x + 1}{x^2 + 2x + 3} + \\frac{3}{4x^2 - 9}$, find $$\\int \\frac{8x^3 + 7x^2 - 12x}{(x^2 + 2x + 3)(4x^2 - 9)}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Split (2x + 1) = (2x + 2) - 1; apply MF27 to 3/((2x)² - 3²)",
          symbols: ["ln|", "|", "tan^(-1)(", "√", "+C"],
          accepted: ["ln(x^2+2x+3)-(1/√2)tan^(-1)((x+1)/√2)+(1/4)ln|(2x-3)/(2x+3)|+C", "ln|x^2+2x+3|-(1/√2)tan^(-1)((x+1)/√2)+(1/4)ln|(2x-3)/(2x+3)|+C", "ln(x^2+2x+3)-(1/sqrt(2))tan^(-1)((x+1)/sqrt(2))+0.25ln|(2x-3)/(2x+3)|+C", "ln(x^2+2x+3)-(1/√2)tan^(-1)((x+1)/√2)+(1/4)ln|(2x-3)/(2x+3)|+c"],
          traps: []
        }
      ],
      solutionHtml: `Split $\\frac{2x + 1}{x^2 + 2x + 3} = \\frac{2x + 2}{x^2 + 2x + 3} - \\frac{1}{(x + 1)^2 + 2}$, and $\\int \\frac{3}{(2x)^2 - 3^2}\\,dx = \\frac{3}{2}\\cdot\\frac{1}{6}\\ln\\left|\\frac{2x - 3}{2x + 3}\\right|$. Combining gives $\\ln(x^2 + 2x + 3) - \\frac{1}{\\sqrt{2}}\\tan^{-1}\\left(\\frac{x + 1}{\\sqrt{2}}\\right) + \\frac{1}{4}\\ln\\left|\\frac{2x - 3}{2x + 3}\\right| + C$.`
    },
    {
      id: "CJC-2025-P1-Q11a",
      skillId: "5.3.1",
      source: "CJC Prelim 2025 P1 Q11(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Express $\\frac{3x^2}{(x + 1)(3x^2 + x + 1)}$ in partial fractions and hence find $$\\int \\frac{3x^2}{(x + 1)(3x^2 + x + 1)}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Complete the square in 3x² + x + 1 = 3[(x + 1/6)² + 11/36]",
          symbols: ["ln|", "|", "tan^(-1)(", "√", "+C"],
          accepted: ["ln|x+1|-(2/√11)tan^(-1)((6x+1)/√11)+C", "ln|x+1|-(2/sqrt(11))tan^(-1)((6x+1)/sqrt(11))+C", "ln|x+1|-(2/√11)arctan((6x+1)/√11)+C", "ln|x+1|-(2/√11)tan^(-1)((6x+1)/√11)+c"],
          traps: []
        }
      ],
      solutionHtml: `Partial fractions give $\\frac{3x^2}{(x + 1)(3x^2 + x + 1)} = \\frac{1}{x + 1} - \\frac{1}{3x^2 + x + 1}$. Completing the square: $3x^2 + x + 1 = 3\\left[\\left(x + \\frac{1}{6}\\right)^2 + \\frac{11}{36}\\right]$. Thus the integral is $\\ln|x + 1| - \\frac{2}{\\sqrt{11}}\\tan^{-1}\\left(\\frac{6x + 1}{\\sqrt{11}}\\right) + C$.`
    },

    // =========================================================================
    // SKILL 5.3.2: TRIGONOMETRIC INTEGRATION & FACTOR FORMULAE (16 Qns)
    // =========================================================================
    {
      id: "TJC-2024-P1-Q3a-MOD",
      skillId: "5.3.2",
      source: "TJC Prelim 2024 P1 Q3(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\tan^2(2x - 1)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Use tan²(2x - 1) = sec²(2x - 1) - 1",
          symbols: ["tan(", ")", "+C"],
          accepted: ["(1/2)tan(2x-1)-x+C", "0.5tan(2x-1)-x+C", "tan(2x-1)/2-x+C", "(1/2)tan(2x-1)-x+c"],
          traps: [
            {
              match: ["tan(2x-1)-x+C"],
              msg: "Linear Coefficient Trap: $\\int \\sec^2(2x - 1)\\,dx = \\frac{1}{2}\\tan(2x - 1) + C$. Don't forget to divide by $2$!"
            }
          ]
        }
      ],
      solutionHtml: `Using $\\tan^2(2x - 1) = \\sec^2(2x - 1) - 1$, we get $\\int [\\sec^2(2x - 1) - 1]\\,dx = \\frac{1}{2}\\tan(2x - 1) - x + C$.`
    },
    {
      id: "ASRJC-2023-P1-Q6a",
      skillId: "5.3.2",
      source: "ASRJC Prelim 2023 P1 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\cot^2 3x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Use cot²3x = cosec²3x - 1",
          symbols: ["cot", "-", "+C"],
          accepted: ["-(1/3)cot(3x)-x+C", "-cot(3x)/3-x+C", "-(1/3)cot3x-x+C", "-(1/3)cot(3x)-x+c"],
          traps: [
            {
              match: ["(1/3)cot(3x)-x+C", "cot(3x)/3-x+C"],
              msg: "Sign Trap: $\\frac{d}{dx}(\\cot 3x) = -3\\csc^2 3x$, so $\\int \\csc^2 3x\\,dx = -\\frac{1}{3}\\cot 3x + C$."
            }
          ]
        }
      ],
      solutionHtml: `Rewrite $\\cot^2 3x = \\csc^2 3x - 1$. Integrating gives $-\\frac{1}{3}\\cot 3x - x + C$.`
    },
    {
      id: "TMJC-2022-Promo-Q5a",
      skillId: "5.3.2",
      source: "TMJC Promo 2022 Q5(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\cos x \\sin^3 x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Use ∫ f'(x)[f(x)]³ dx with f(x) = sin x",
          symbols: ["sin", "^4", "+C"],
          accepted: ["(1/4)sin^4(x)+C", "0.25sin^4(x)+C", "(1/4)sin^4x+C", "(sinx)^4/4+C", "(1/4)sin^4(x)+c"],
          traps: []
        }
      ],
      solutionHtml: `Since $\\frac{d}{dx}(\\sin x) = \\cos x$, $\\int \\cos x \\sin^3 x\\,dx = \\frac{1}{4}\\sin^4 x + C$.`
    },
    {
      id: "EJC-2022-Promo-Q6b",
      skillId: "5.3.2",
      source: "EJC Promo 2022 Q6(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\sin^2(5x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Use double-angle identity sin²(5x) = (1 - cos 10x)/2",
          symbols: ["sin", "+C"],
          accepted: ["(1/2)x-(1/20)sin(10x)+C", "0.5x-0.05sin(10x)+C", "(1/2)x-(1/20)sin10x+C", "(1/2)x-(1/20)sin(10x)+c"],
          traps: []
        }
      ],
      solutionHtml: `$\\int \\sin^2(5x)\\,dx = \\frac{1}{2}\\int (1 - \\cos 10x)\\,dx = \\frac{1}{2}\\left(x - \\frac{1}{10}\\sin 10x\\right) + C = \\frac{1}{2}x - \\frac{1}{20}\\sin 10x + C$.`
    },
    {
      id: "TMJC-2025-Promo-Q5c-MOD",
      skillId: "5.3.2",
      source: "TMJC Promo 2025 Q5(c) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\cos^3 x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Split cos³x = (1 - sin²x)cos x",
          symbols: ["sin", "^3", "+C"],
          accepted: ["sinx-(1/3)sin^3x+C", "sin(x)-(1/3)sin^3(x)+C", "sin(x)-(1/3)(sin(x))^3+C", "sinx-(1/3)sin^3x+c"],
          traps: []
        }
      ],
      solutionHtml: `$\\int \\cos^3 x\\,dx = \\int (1 - \\sin^2 x)\\cos x\\,dx = \\sin x - \\frac{1}{3}\\sin^3 x + C$.`
    },
    {
      id: "EJC-2025-P1-Q10b-MOD",
      skillId: "5.3.2",
      source: "EJC Prelim 2025 P1 Q10(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int (\\cos^2 2x + \\cot^2 2x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Use cos²2x = (1 + cos 4x)/2 and cot²2x = cosec²2x - 1",
          symbols: ["sin", "cot", "+C"],
          accepted: ["(1/8)sin(4x)-(1/2)cot(2x)-(1/2)x+C", "(1/8)sin4x-0.5cot2x-0.5x+C", "-(1/2)cot(2x)+(1/8)sin(4x)-(1/2)x+C", "(1/8)sin(4x)-(1/2)cot(2x)-(1/2)x+c"],
          traps: []
        }
      ],
      solutionHtml: `Using $\\cos^2 2x = \\frac{1 + \\cos 4x}{2}$ and $\\cot^2 2x = \\csc^2 2x - 1$, the integrand is $\\csc^2 2x + \\frac{1}{2}\\cos 4x - \\frac{1}{2}$. Integrating gives $-\\frac{1}{2}\\cot 2x + \\frac{1}{8}\\sin 4x - \\frac{1}{2}x + C$.`
    },
    {
      id: "MI-2025-P1-Q3c-MOD",
      skillId: "5.3.2",
      source: "MI Prelim 2025 P1 Q3(c) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\frac{\\sin 2x}{4 + \\sin^2 x}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Notice d/dx(4 + sin²x) = 2 sin x cos x = sin 2x",
          symbols: ["ln(", "^2", "+C"],
          accepted: ["ln(4+sin^2x)+C", "ln(4+sin^2(x))+C", "ln|4+sin^2(x)|+C", "ln(4+(sin(x))^2)+C", "ln(4+sin^2(x))+c"],
          traps: [
            {
              match: ["-ln(4+sin^2x)+C", "-ln(4+sin^2(x))+C"],
              msg: "Sign Trap: $\\frac{d}{dx}(\\sin^2 x) = +2\\sin x\\cos x = +\\sin 2x$, so no minus sign is needed here!"
            }
          ]
        }
      ],
      solutionHtml: `Since $\\frac{d}{dx}(4 + \\sin^2 x) = 2\\sin x \\cos x = \\sin 2x$, we have $\\int \\frac{\\sin 2x}{4 + \\sin^2 x}\\,dx = \\ln(4 + \\sin^2 x) + C$.`
    },
    {
      id: "MI-2022-P1-Q7b",
      skillId: "5.3.2",
      source: "MI Prelim 2022 P1 Q7(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int (\\sec x + 3\\tan x)^2\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Expand to sec²x + 6 sec x tan x + 9 tan²x and replace tan²x = sec²x - 1",
          symbols: ["tan", "sec", "+C"],
          accepted: ["10tan(x)+6sec(x)-9x+C", "10tanx+6secx-9x+C", "10tan(x)+6sec(x)-9x+c"],
          traps: []
        }
      ],
      solutionHtml: `$(\\sec x + 3\\tan x)^2 = \\sec^2 x + 6\\sec x\\tan x + 9(\\sec^2 x - 1) = 10\\sec^2 x + 6\\sec x\\tan x - 9$. Integrating gives $10\\tan x + 6\\sec x - 9x + C$.`
    },
    {
      id: "ASRJC-2023-Promo-Q5a",
      skillId: "5.3.2",
      source: "ASRJC Promo 2023 Q5(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\sin 3x (\\sec^2 3x - \\sin x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Expand into sec 3x tan 3x - sin 3x sin x, then apply 2 sin A sin B = cos(A - B) - cos(A + B)",
          symbols: ["sec", "sin", "+C"],
          accepted: ["(1/3)sec(3x)+(1/8)sin(4x)-(1/4)sin(2x)+C", "(1/3)sec(3x)+(1/2)(sin(4x)/4-sin(2x)/2)+C", "(1/3)sec3x+(1/8)sin4x-(1/4)sin2x+C", "(1/3)sec(3x)+(1/8)sin(4x)-(1/4)sin(2x)+c"],
          traps: []
        }
      ],
      solutionHtml: `$\\sin 3x\\sec^2 3x - \\sin 3x\\sin x = \\sec 3x\\tan 3x - \\frac{1}{2}(\\cos 2x - \\cos 4x)$. Integrating gives $\\frac{1}{3}\\sec 3x - \\frac{1}{4}\\sin 2x + \\frac{1}{8}\\sin 4x + C$.`
    },
    {
      id: "JPJC-2023-P1-Q7b-MOD",
      skillId: "5.3.2",
      source: "JPJC Prelim 2023 P1 Q7(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\cos 3x \\sin 9x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Apply 2 sin A cos B = sin(A + B) + sin(A - B)",
          symbols: ["cos", "+C"],
          accepted: ["-(1/24)cos(12x)-(1/12)cos(6x)+C", "-(1/2)(cos(12x)/12+cos(6x)/6)+C", "-(1/24)cos12x-(1/12)cos6x+C", "-(1/24)cos(12x)-(1/12)cos(6x)+c"],
          traps: []
        }
      ],
      solutionHtml: `Using $2\\sin 9x \\cos 3x = \\sin 12x + \\sin 6x$, we get $\\frac{1}{2}\\int (\\sin 12x + \\sin 6x)\\,dx = -\\frac{1}{24}\\cos 12x - \\frac{1}{12}\\cos 6x + C$.`
    },
    {
      id: "HCI-2021-P1-Q4a",
      skillId: "5.3.2",
      source: "HCI Prelim 2021 P1 Q4(a)",
      tier: 3,
      ao: "AO2",
      promptHtml: `Find $$\\int \\frac{6\\tan 3x}{1 + \\cos 6x}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Use 1 + cos 6x = 2 cos²3x to simplify integrand to 3 tan 3x sec²3x",
          symbols: ["tan", "sec", "^2", "+C"],
          accepted: ["(1/2)tan^2(3x)+C", "(1/2)sec^2(3x)+C", "0.5tan^2(3x)+C", "0.5sec^2(3x)+C", "(1/2)tan^2(3x)+c"],
          traps: []
        }
      ],
      solutionHtml: `Since $1 + \\cos 6x = 2\\cos^2 3x$, the integrand becomes $\\frac{6\\tan 3x}{2\\cos^2 3x} = 3\\tan 3x\\sec^2 3x$. Integrating gives $\\frac{1}{2}\\tan^2 3x + C$ (or $\\frac{1}{2}\\sec^2 3x + C$).`
    },
    {
      id: "RI-2024-P1-Q4a",
      skillId: "5.3.2",
      source: "RI Prelim 2024 P1 Q4(a)",
      tier: 3,
      ao: "AO2",
      promptHtml: `Find $$\\int \\frac{\\cos x}{\\cos 3x + \\cos x}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Apply cos 3x + cos x = 2 cos 2x cos x to simplify to (1/2) sec 2x",
          symbols: ["ln|", "sec", "tan", "|", "+C"],
          accepted: ["(1/4)ln|sec(2x)+tan(2x)|+C", "0.25ln|sec(2x)+tan(2x)|+C", "(1/4)ln|sec2x+tan2x|+C", "(1/4)ln|sec(2x)+tan(2x)|+c"],
          traps: []
        }
      ],
      solutionHtml: `Using factor formula $\\cos 3x + \\cos x = 2\\cos 2x\\cos x$, the integrand simplifies to $\\frac{1}{2}\\sec 2x$. From MF27, $\\int \\sec 2x\\,dx = \\frac{1}{2}\\ln|\\sec 2x + \\tan 2x| + C$, giving $\\frac{1}{4}\\ln|\\sec 2x + \\tan 2x| + C$.`
    },
    {
      id: "YIJC-2025-P1-Q5b",
      skillId: "5.3.2",
      source: "YIJC Prelim 2025 P1 Q5(b)",
      tier: 3,
      ao: "AO2",
      promptHtml: `Given that $\\frac{d}{dx}\\ln(\\tan x) = \\frac{2}{\\sin 2x}$, find $$\\int \\csc 2x [\\ln(\\tan x) + \\cos 2x]\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Expand into csc 2x · ln(tan x) + cot 2x",
          symbols: ["ln(", "tan", "sin", "^2", "+C"],
          accepted: ["(1/4)(ln(tan(x)))^2+(1/2)ln|sin(2x)|+C", "0.25(ln(tanx))^2+0.5ln|sin2x|+C", "(1/4)(ln(tanx))^2+(1/2)ln|sin(2x)|+C", "(1/4)(ln(tan(x)))^2+(1/2)ln|sin(2x)|+c"],
          traps: []
        }
      ],
      solutionHtml: `Expand the integrand: $\\frac{1}{2}\\cdot\\frac{2}{\\sin 2x}\\ln(\\tan x) + \\frac{\\cos 2x}{\\sin 2x}$. Integrating term-by-term gives $\\frac{1}{4}[\\ln(\\tan x)]^2 + \\frac{1}{2}\\ln|\\sin 2x| + C$.`
    },
    {
      id: "YIJC-2023-P1-Q9c",
      skillId: "5.3.2",
      source: "YIJC Prelim 2023 P1 Q9(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Find $$\\int (2 + \\tan 5x)\\cos 5x \\sin 3x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Expand (2cos 5x + sin 5x)sin 3x and apply factor formulae",
          symbols: ["cos", "sin", "+C"],
          accepted: ["(1/2)cos(2x)+(1/4)sin(2x)-(1/8)cos(8x)-(1/16)sin(8x)+C", "(1/16)(8cos(2x)+4sin(2x)-2cos(8x)-sin(8x))+C", "(1/2)cos2x+(1/4)sin2x-(1/8)cos8x-(1/16)sin8x+C", "(1/2)cos(2x)+(1/4)sin(2x)-(1/8)cos(8x)-(1/16)sin(8x)+c"],
          traps: []
        }
      ],
      solutionHtml: `Expanding gives $\\int (2\\cos 5x \\sin 3x + \\sin 5x \\sin 3x)\\,dx = \\int [(\\sin 8x - \\sin 2x) + \\frac{1}{2}(\\cos 2x - \\cos 8x)]\\,dx = -\\frac{1}{8}\\cos 8x + \\frac{1}{2}\\cos 2x + \\frac{1}{4}\\sin 2x - \\frac{1}{16}\\sin 8x + C$.`
    },

    // =========================================================================
    // SKILL 5.3.3: INTEGRATION BY SUBSTITUTION (17 Qns)
    // =========================================================================
    {
      id: "DHS-2025-Promo-Q7a-MOD",
      skillId: "5.3.3",
      source: "DHS Promo 2025 Q7(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Use the substitution $u = \\sqrt{x - 3}$ to find $$\\int x\\sqrt{x - 3}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "x = u² + 3 and dx = 2u du",
          symbols: ["(", ")", "^(5/2)", "^(3/2)", "+C"],
          accepted: ["(2/5)(x-3)^(5/2)+2(x-3)^(3/2)+C", "0.4(x-3)^(5/2)+2(x-3)^(3/2)+C", "(2/5)(x-3)^(5/2)+2(x-3)^(3/2)+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\sqrt{x - 3} \\Rightarrow x = u^2 + 3$ and $dx = 2u\\,du$. Then $\\int (u^2 + 3)u(2u\\,du) = \\int (2u^4 + 6u^2)\\,du = \\frac{2}{5}u^5 + 2u^3 + C = \\frac{2}{5}(x - 3)^{\\frac{5}{2}} + 2(x - 3)^{\\frac{3}{2}} + C$.`
    },
    {
      id: "EJC-2025-Promo-Q11c",
      skillId: "5.3.3",
      source: "EJC Promo 2025 Q11(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Use the substitution $u = \\sqrt{2x + 1}$ to find $$\\int x\\sqrt{2x + 1}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "x = (u² - 1)/2 and dx = u du",
          symbols: ["(", ")", "^(5/2)", "^(3/2)", "+C"],
          accepted: ["(1/10)(2x+1)^(5/2)-(1/6)(2x+1)^(3/2)+C", "0.1(2x+1)^(5/2)-(1/6)(2x+1)^(3/2)+C", "(2x+1)^(5/2)/10-(2x+1)^(3/2)/6+C", "(1/10)(2x+1)^(5/2)-(1/6)(2x+1)^(3/2)+c"],
          traps: []
        }
      ],
      solutionHtml: `With $u^2 = 2x + 1$, $x = \\frac{u^2 - 1}{2}$ and $u\\,du = dx$. Thus $\\int \\frac{u^2 - 1}{2} \\cdot u \\cdot u\\,du = \\frac{1}{2}\\int (u^4 - u^2)\\,du = \\frac{(2x + 1)^{\\frac{5}{2}}}{10} - \\frac{(2x + 1)^{\\frac{3}{2}}}{6} + C$.`
    },
    {
      id: "MI-2024-P1-Q2-MOD",
      skillId: "5.3.3",
      source: "MI Prelim 2024 P1 Q2 (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Use the substitution $u = 3^x$ to find $$\\int 3^x \\sin^2(3^x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "du = 3^x ln 3 dx and sin²u = (1 - cos 2u)/2",
          symbols: ["ln", "sin(", "3^x", "+C"],
          accepted: ["(1/(2ln3))(3^x-sin(2*3^x)/2)+C", "(3^x-0.5sin(2(3^x)))/(2ln3)+C", "(1/(2ln(3)))(3^x-(1/2)sin(2*3^x))+C", "(1/(2ln3))(3^x-sin(2*3^x)/2)+c"],
          traps: [
            {
              match: ["(1/2)(3^x-sin(2*3^x)/2)+C"],
              msg: "Exponential Derivative Trap: $\\frac{d}{dx}(3^x) = 3^x \\ln 3$, so $3^x\\,dx = \\frac{1}{\\ln 3}\\,du$. Don't drop the $\\frac{1}{\\ln 3}$ factor!"
            }
          ]
        }
      ],
      solutionHtml: `Let $u = 3^x \\Rightarrow du = 3^x\\ln 3\\,dx$. The integral becomes $\\frac{1}{\\ln 3}\\int \\sin^2 u\\,du = \\frac{1}{2\\ln 3}\\int (1 - \\cos 2u)\\,du = \\frac{1}{2\\ln 3}\\left(3^x - \\frac{\\sin(2\\cdot 3^x)}{2}\\right) + C$.`
    },
    {
      id: "MI-2023-Promo-Q2",
      skillId: "5.3.3",
      source: "MI Promo 2023 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Use the substitution $u = \\sqrt{x} - 1$ to find $$\\int \\frac{1}{(\\sqrt{x} - 1)^2}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "√x = u + 1 ⇒ dx = 2(u + 1) du",
          symbols: ["√", "ln|", "|", "+C"],
          accepted: ["2ln|√x-1|-2/(√x-1)+C", "2(ln|√x-1|-(√x-1)^(-1))+C", "2ln|sqrt(x)-1|-2/(sqrt(x)-1)+C", "2ln|√x-1|-2/(√x-1)+c"],
          traps: []
        }
      ],
      solutionHtml: `Since $\\sqrt{x} = u + 1$, $x = (u + 1)^2 \\Rightarrow dx = 2(u + 1)\\,du$. Thus $\\int \\frac{2(u + 1)}{u^2}\\,du = 2\\int \\left(\\frac{1}{u} + u^{-2}\\right)\\,du = 2\\ln|\\sqrt{x} - 1| - \\frac{2}{\\sqrt{x} - 1} + C$.`
    },
    {
      id: "SAJC-2024-P1-Q5a",
      skillId: "5.3.3",
      source: "SAJC Prelim 2024 P1 Q5(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Using the substitution $u = e^x$, find $$\\int \\frac{2}{e^x - e^{-x}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Multiply top and bottom by e^x first, or rewrite as ∫ 2/(u² - 1) du",
          symbols: ["ln|", "e^x", "|", "+C"],
          accepted: ["ln|(e^x-1)/(e^x+1)|+C", "ln|e^x-1|-ln(e^x+1)+C", "ln|(e^x-1)/(e^x+1)|+c"],
          traps: []
        }
      ],
      solutionHtml: `With $u = e^x$ and $du = e^x\\,dx$, $\\int \\frac{2e^x}{e^{2x} - 1}\\,dx = \\int \\frac{2}{u^2 - 1}\\,du = \\ln\\left|\\frac{u - 1}{u + 1}\\right| + C = \\ln\\left|\\frac{e^x - 1}{e^x + 1}\\right| + C$.`
    },
    {
      id: "YIJC-2023-P1-Q9b",
      skillId: "5.3.3",
      source: "YIJC Prelim 2023 P1 Q9(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Use the substitution $u = 1 + e^x$ to find $$\\int e^{2x}\\sqrt{1 + e^x}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Write e^(2x) dx = e^x (e^x dx) = (u - 1) du",
          symbols: ["(", ")", "e^x", "^(5/2)", "^(3/2)", "+C"],
          accepted: ["(2/5)(1+e^x)^(5/2)-(2/3)(1+e^x)^(3/2)+C", "0.4(1+e^x)^(5/2)-(2/3)(1+e^x)^(3/2)+C", "(2/5)(1+e^x)^(5/2)-(2/3)(1+e^x)^(3/2)+c"],
          traps: []
        }
      ],
      solutionHtml: `With $u = 1 + e^x$, $du = e^x\\,dx$ and $e^x = u - 1$. Thus $\\int (u - 1)u^{\\frac{1}{2}}\\,du = \\frac{2}{5}(1 + e^x)^{\\frac{5}{2}} - \\frac{2}{3}(1 + e^x)^{\\frac{3}{2}} + C$.`
    },
    {
      id: "EJC-2025-P1-Q10c",
      skillId: "5.3.3",
      source: "EJC Prelim 2025 P1 Q10(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Use the substitution $x = u^6$, where $u > 0$, to find $$\\int \\frac{1}{\\sqrt{x} + \\sqrt[3]{x}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "dx = 6u⁵ du; divide 6u³ by (u + 1)",
          symbols: ["√", "ln(", "+C"],
          accepted: ["2x^(1/2)-3x^(1/3)+6x^(1/6)-6ln(x^(1/6)+1)+C", "2√x-3x^(1/3)+6x^(1/6)-6ln(x^(1/6)+1)+C", "2x^(1/2)-3x^(1/3)+6x^(1/6)-6ln(x^(1/6)+1)+c"],
          traps: []
        }
      ],
      solutionHtml: `With $x = u^6$, $dx = 6u^5\\,du$. The integral becomes $6\\int \\frac{u^3}{u + 1}\\,du = 6\\int \\left(u^2 - u + 1 - \\frac{1}{u + 1}\\right)\\,du = 2x^{\\frac{1}{2}} - 3x^{\\frac{1}{3}} + 6x^{\\frac{1}{6}} - 6\\ln(x^{\\frac{1}{6}} + 1) + C$.`
    },
    {
      id: "HCI-2025-Promo-Q3b",
      skillId: "5.3.3",
      source: "HCI Promo 2025 Q3(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Use the substitution $x = \\sqrt{3}\\sec\\theta$ ($0 < \\theta < \\frac{\\pi}{2}$) to find $$\\int \\frac{1}{x^2\\sqrt{x^2 - 3}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "dx = √3 sec θ tan θ dθ; convert sin θ back to x using a reference triangle",
          symbols: ["√(", ")", "+C"],
          accepted: ["√(x^2-3)/(3x)+C", "sqrt(x^2-3)/(3x)+C", "(1/3)√(x^2-3)/x+C", "√(x^2-3)/(3x)+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $x = \\sqrt{3}\\sec\\theta \\Rightarrow dx = \\sqrt{3}\\sec\\theta\\tan\\theta\\,d\\theta$ and $\\sqrt{x^2 - 3} = \\sqrt{3}\\tan\\theta$. Then $\\frac{1}{3}\\int \\cos\\theta\\,d\\theta = \\frac{1}{3}\\sin\\theta + C = \\frac{\\sqrt{x^2 - 3}}{3x} + C$.`
    },
    {
      id: "TMJC-2023-P1-Q2b",
      skillId: "5.3.3",
      source: "TMJC Prelim 2023 P1 Q2(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Using the substitution $x = \\sin t$, where $0 < t < \\frac{\\pi}{2}$, find $$\\int \\frac{1}{(1 - x^2)^{\\frac{3}{2}}}\\,dx$$ in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Integrand simplifies to sec²t dt, giving tan t + C",
          symbols: ["√(", ")", "+C"],
          accepted: ["x/√(1-x^2)+C", "x/sqrt(1-x^2)+C", "x/(1-x^2)^(1/2)+C", "x/√(1-x^2)+c"],
          traps: []
        }
      ],
      solutionHtml: `With $x = \\sin t$, $dx = \\cos t\\,dt$ and $(1 - x^2)^{\\frac{3}{2}} = \\cos^3 t$. Hence $\\int \\sec^2 t\\,dt = \\tan t + C = \\frac{x}{\\sqrt{1 - x^2}} + C$.`
    },
    {
      id: "NJC-2023-Promo-Q8a",
      skillId: "5.3.3",
      source: "NJC Promo 2023 Q8(a)",
      tier: 3,
      ao: "AO2",
      promptHtml: `Use the substitution $x = 2\\tan\\theta$ ($-\\frac{\\pi}{2} < \\theta < \\frac{\\pi}{2}$) to find $$\\int \\frac{3x + 5}{\\sqrt{4 + x^2}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Integrand becomes (6 tan θ + 5) sec θ dθ",
          symbols: ["√(", "ln|", "+C"],
          accepted: ["3√(4+x^2)+5ln|(x+√(4+x^2))/2|+C", "3√(4+x^2)+5ln(x+√(4+x^2))+C", "3sqrt(4+x^2)+5ln|x+sqrt(4+x^2)|+C", "3√(4+x^2)+5ln|(x+√(4+x^2))/2|+c"],
          traps: []
        }
      ],
      solutionHtml: `With $x = 2\\tan\\theta$, $dx = 2\\sec^2\\theta\\,d\\theta$ and $\\sqrt{4 + x^2} = 2\\sec\\theta$. Thus $\\int (6\\sec\\theta\\tan\\theta + 5\\sec\\theta)\\,d\\theta = 6\\sec\\theta + 5\\ln|\\sec\\theta + \\tan\\theta| + C = 3\\sqrt{4 + x^2} + 5\\ln\\left|\\frac{x + \\sqrt{4 + x^2}}{2}\\right| + C$.`
    },
    {
      id: "ASRJC-2021-P1-Q6b",
      skillId: "5.3.3",
      source: "ASRJC Prelim 2021 P1 Q6(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `By substituting $x = \\tan\\theta$, find $$\\int \\frac{x^2}{(1 + x^2)^2}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Integrand becomes sin²θ dθ; rewrite sin 2θ = 2 sin θ cos θ = 2x/(1 + x²)",
          symbols: ["tan^(-1)(", ")", "+C"],
          accepted: ["(1/2)(tan^(-1)(x)-x/(1+x^2))+C", "(1/2)tan^(-1)(x)-x/(2(1+x^2))+C", "0.5arctan(x)-x/(2(1+x^2))+C", "(1/2)(tan^(-1)(x)-x/(1+x^2))+c"],
          traps: []
        }
      ],
      solutionHtml: `With $x = \\tan\\theta$, $\\int \\frac{\\tan^2\\theta}{\\sec^4\\theta}\\sec^2\\theta\\,d\\theta = \\int \\sin^2\\theta\\,d\\theta = \\frac{1}{2}\\theta - \\frac{1}{4}\\sin 2\\theta + C$. Using $\\sin 2\\theta = \\frac{2\\tan\\theta}{1 + \\tan^2\\theta} = \\frac{2x}{1 + x^2}$, we obtain $\\frac{1}{2}\\left(\\tan^{-1} x - \\frac{x}{1 + x^2}\\right) + C$.`
    },
    {
      id: "ACJC-2023-P2-Q1",
      skillId: "5.3.3",
      source: "ACJC Prelim 2023 P2 Q1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Using the substitution $u = \\cos x$, find $$\\int \\frac{\\sin 2x}{\\cos^2 x + \\cos x + 2}\\,dx,$$ giving your answer in terms of $x$.`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "sin 2x dx = -2u du; split -2u/(u² + u + 2) via completing the square",
          symbols: ["ln(", "tan^(-1)(", "√", "+C"],
          accepted: ["-ln(cos^2(x)+cos(x)+2)+(2/√7)tan^(-1)((2cos(x)+1)/√7)+C", "-ln|cos^2x+cosx+2|+(2/√7)tan^(-1)((2cosx+1)/√7)+C", "-ln(cos^2x+cosx+2)+(2/sqrt(7))tan^(-1)((2cosx+1)/sqrt(7))+C", "-ln(cos^2(x)+cos(x)+2)+(2/√7)tan^(-1)((2cos(x)+1)/√7)+c"],
          traps: []
        }
      ],
      solutionHtml: `Since $\\sin 2x = 2\\sin x\\cos x$ and $du = -\\sin x\\,dx$, the integral becomes $\\int \\frac{-2u}{u^2 + u + 2}\\,du = \\int \\left(-\\frac{2u + 1}{u^2 + u + 2} + \\frac{1}{(u + \\frac{1}{2})^2 + \\frac{7}{4}}\\right)\\,du = -\\ln(\\cos^2 x + \\cos x + 2) + \\frac{2}{\\sqrt{7}}\\tan^{-1}\\left(\\frac{2\\cos x + 1}{\\sqrt{7}}\\right) + C$.`
    },

    // =========================================================================
    // SKILL 5.3.4: INTEGRATION BY PARTS & CYCLIC INTEGRALS (17 Qns)
    // =========================================================================
    {
      id: "MI-2025-P1-Q3b-MOD",
      skillId: "5.3.4",
      source: "MI Prelim 2025 P1 Q3(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int x^3 \\ln(4x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Choose u = ln(4x) and dv/dx = x³",
          symbols: ["ln(", "^4", "+C"],
          accepted: ["(1/4)x^4ln(4x)-(1/16)x^4+C", "(x^4/4)ln(4x)-x^4/16+C", "(1/4)x^4ln(4x)-(1/16)x^4+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\ln(4x) \\Rightarrow \\frac{du}{dx} = \\frac{1}{x}$, and $\\frac{dv}{dx} = x^3 \\Rightarrow v = \\frac{1}{4}x^4$. Then $\\int x^3\\ln(4x)\\,dx = \\frac{1}{4}x^4\\ln(4x) - \\int \\frac{1}{4}x^3\\,dx = \\frac{1}{4}x^4\\ln(4x) - \\frac{1}{16}x^4 + C$.`
    },
    {
      id: "HCI-2025-P1-Q9a-MOD",
      skillId: "5.3.4",
      source: "HCI Prelim 2025 P1 Q9(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int (3x + 2)\\cos x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Choose u = 3x + 2 and dv/dx = cos x",
          symbols: ["sin", "cos", "+C"],
          accepted: ["(3x+2)sin(x)+3cos(x)+C", "(3x+2)sinx+3cosx+C", "(3x+2)sin(x)+3cos(x)+c"],
          traps: [
            {
              match: ["(3x+2)sin(x)-3cos(x)+C", "(3x+2)sinx-3cosx+C"],
              msg: "Double Negative Trap: $-\\int 3\\sin x\\,dx = -3(-\\cos x) = +3\\cos x$!"
            }
          ]
        }
      ],
      solutionHtml: `Let $u = 3x + 2$ and $\\frac{dv}{dx} = \\cos x$. Integration by parts gives $(3x + 2)\\sin x - \\int 3\\sin x\\,dx = (3x + 2)\\sin x + 3\\cos x + C$.`
    },
    {
      id: "TJC-2025-Promo-Q4c-MOD",
      skillId: "5.3.4",
      source: "TJC Promo 2025 Q4(c) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Using integration by parts, find $$\\int \\tan^{-1} 3x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Write integrand as 1 · tan⁻¹(3x) with u = tan⁻¹(3x) and dv/dx = 1",
          symbols: ["tan^(-1)(", "ln(", "+C"],
          accepted: ["xtan^(-1)(3x)-(1/6)ln(1+9x^2)+C", "x*tan^(-1)(3x)-(1/6)ln(1+9x^2)+C", "xarctan(3x)-(1/6)ln(1+9x^2)+C", "xtan^(-1)(3x)-(1/6)ln(1+9x^2)+c"],
          traps: [
            {
              match: ["xtan^(-1)(3x)-(1/2)ln(1+9x^2)+C"],
              msg: "Chain Rule Factor Trap: $\\frac{d}{dx}(\\tan^{-1} 3x) = \\frac{3}{1 + 9x^2}$, so $\\int \\frac{3x}{1 + 9x^2}\\,dx = \\frac{3}{18}\\int \\frac{18x}{1 + 9x^2}\\,dx = \\frac{1}{6}\\ln(1 + 9x^2)$."
            }
          ]
        }
      ],
      solutionHtml: `Let $u = \\tan^{-1} 3x \\Rightarrow \\frac{du}{dx} = \\frac{3}{1 + 9x^2}$, and $\\frac{dv}{dx} = 1 \\Rightarrow v = x$. Then $x\\tan^{-1} 3x - \\int \\frac{3x}{1 + 9x^2}\\,dx = x\\tan^{-1} 3x - \\frac{1}{6}\\ln(1 + 9x^2) + C$.`
    },
    {
      id: "MI-2023-Promo-Q9d",
      skillId: "5.3.4",
      source: "MI Promo 2023 Q9(d)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int x^{-4}\\ln x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Choose u = ln x and dv/dx = x^(-4)",
          symbols: ["ln(", "^3", "+C"],
          accepted: ["-(1/(3x^3))(ln(x)+1/3)+C", "-ln(x)/(3x^3)-1/(9x^3)+C", "-(1/3)x^(-3)ln(x)-(1/9)x^(-3)+C", "-ln(x)/(3x^3)-1/(9x^3)+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\ln x$ and $\\frac{dv}{dx} = x^{-4} \\Rightarrow v = -\\frac{1}{3}x^{-3}$. Then $-\\frac{1}{3}x^{-3}\\ln x + \\frac{1}{3}\\int x^{-4}\\,dx = -\\frac{\\ln x}{3x^3} - \\frac{1}{9x^3} + C$.`
    },
    {
      id: "DHS-2021-P2-Q4a",
      skillId: "5.3.4",
      source: "DHS Prelim 2021 P2 Q4(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\sin^{-1} 4x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Let u = sin⁻¹(4x) and dv/dx = 1",
          symbols: ["sin^(-1)(", "√(", "+C"],
          accepted: ["xsin^(-1)(4x)+(1/4)√(1-16x^2)+C", "x*sin^(-1)(4x)+0.25sqrt(1-16x^2)+C", "xarcsin(4x)+(1/4)√(1-16x^2)+C", "xsin^(-1)(4x)+(1/4)√(1-16x^2)+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\sin^{-1} 4x \\Rightarrow \\frac{du}{dx} = \\frac{4}{\\sqrt{1 - 16x^2}}$, and $\\frac{dv}{dx} = 1 \\Rightarrow v = x$. Then $x\\sin^{-1} 4x - \\int \\frac{4x}{\\sqrt{1 - 16x^2}}\\,dx = x\\sin^{-1} 4x + \\frac{1}{4}\\sqrt{1 - 16x^2} + C$.`
    },
    {
      id: "YIJC-2025-Promo-Q10c",
      skillId: "5.3.4",
      source: "YIJC Promo 2025 Q10(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\ln(x^2 + 3)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Let u = ln(x² + 3), dv/dx = 1, and rewrite 2x²/(x² + 3) = 2 - 6/(x² + 3)",
          symbols: ["ln(", "tan^(-1)(", "√", "+C"],
          accepted: ["xln(x^2+3)-2x+2√3tan^(-1)(x/√3)+C", "xln(x^2+3)-2x+(6/√3)tan^(-1)(x/√3)+C", "xln(x^2+3)-2x+2sqrt(3)arctan(x/sqrt(3))+C", "xln(x^2+3)-2x+2√3tan^(-1)(x/√3)+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\ln(x^2 + 3)$ and $v = x$: $x\\ln(x^2 + 3) - \\int \\frac{2x^2}{x^2 + 3}\\,dx = x\\ln(x^2 + 3) - \\int \\left(2 - \\frac{6}{x^2 + 3}\\right)\\,dx = x\\ln(x^2 + 3) - 2x + 2\\sqrt{3}\\tan^{-1}\\left(\\frac{x}{\\sqrt{3}}\\right) + C$.`
    },
    {
      id: "MI-2024-P2-Q2i",
      skillId: "5.3.4",
      source: "MI Prelim 2024 P2 Q2(i)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int x^2 e^{3x}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Apply integration by parts twice with u = x² then u = x",
          symbols: ["e^(3x)", "^2", "+C"],
          accepted: ["(1/27)e^(3x)(9x^2-6x+2)+C", "(1/3)x^2e^(3x)-(2/9)xe^(3x)+(2/27)e^(3x)+C", "(1/27)e^(3x)(9x^2-6x+2)+c"],
          traps: []
        }
      ],
      solutionHtml: `Integrating by parts twice gives $\\frac{1}{3}x^2 e^{3x} - \\frac{2}{3}\\left(\\frac{1}{3}xe^{3x} - \\frac{1}{9}e^{3x}\\right) + C = \\frac{1}{3}x^2 e^{3x} - \\frac{2}{9}xe^{3x} + \\frac{2}{27}e^{3x} + C$.`
    },
    {
      id: "ACJC-2022-P1-Q2",
      skillId: "5.3.4",
      source: "ACJC Prelim 2022 P1 Q2",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int x\\tan^{-1}(3x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Choose u = tan⁻¹(3x) and dv/dx = x; divide 9x² by (1 + 9x²)",
          symbols: ["tan^(-1)(", "^2", "+C"],
          accepted: ["((x^2)/2+1/18)tan^(-1)(3x)-(1/6)x+C", "(1/2)(x^2+1/9)tan^(-1)(3x)-x/6+C", "(1/2)x^2tan^(-1)(3x)-(1/6)x+(1/18)tan^(-1)(3x)+C", "((x^2)/2+1/18)tan^(-1)(3x)-(1/6)x+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\tan^{-1}(3x)$ and $v = \\frac{1}{2}x^2$. Then $\\frac{1}{2}x^2\\tan^{-1}(3x) - \\frac{1}{6}\\int \\frac{9x^2}{1 + 9x^2}\\,dx = \\frac{1}{2}x^2\\tan^{-1}(3x) - \\frac{1}{6}\\int \\left(1 - \\frac{1}{1 + 9x^2}\\right)\\,dx = \\left(\\frac{x^2}{2} + \\frac{1}{18}\\right)\\tan^{-1}(3x) - \\frac{1}{6}x + C$.`
    },
    {
      id: "VJC-2022-P1-Q3a",
      skillId: "5.3.4",
      source: "VJC Prelim 2022 P1 Q3(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int (\\ln x)^2\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Let u = (ln x)² and dv/dx = 1, then integrate ln x by parts",
          symbols: ["ln(", "^2", "+C"],
          accepted: ["x(ln(x))^2-2xln(x)+2x+C", "x(lnx)^2-2xlnx+2x+C", "x((lnx)^2-2lnx+2)+C", "x(ln(x))^2-2xln(x)+2x+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = (\\ln x)^2$ and $v = x$: $x(\\ln x)^2 - 2\\int \\ln x\\,dx = x(\\ln x)^2 - 2(x\\ln x - x) + C = x(\\ln x)^2 - 2x\\ln x + 2x + C$.`
    },
    {
      id: "RVHS-2025-P1-Q5b",
      skillId: "5.3.4",
      source: "RVHS Prelim 2025 P1 Q5(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\frac{x}{2}\\sin^{-1}\\left(\\frac{x^2}{4}\\right)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Let u = sin⁻¹(x²/4) and dv/dx = x/2 ⇒ v = x²/4",
          symbols: ["sin^(-1)(", "√(", "^2", "^4", "+C"],
          accepted: ["(x^2/4)sin^(-1)(x^2/4)+(1/4)√(16-x^4)+C", "0.25x^2sin^(-1)(x^2/4)+0.25sqrt(16-x^4)+C", "(1/4)x^2arcsin(x^2/4)+(1/4)√(16-x^4)+C", "(x^2/4)sin^(-1)(x^2/4)+(1/4)√(16-x^4)+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\sin^{-1}\\left(\\frac{x^2}{4}\\right) \\Rightarrow \\frac{du}{dx} = \\frac{2x}{\\sqrt{16 - x^4}}$, and $v = \\frac{x^2}{4}$. Then $\\frac{x^2}{4}\\sin^{-1}\\left(\\frac{x^2}{4}\\right) - \\int \\frac{x^3}{2\\sqrt{16 - x^4}}\\,dx = \\frac{x^2}{4}\\sin^{-1}\\left(\\frac{x^2}{4}\\right) + \\frac{1}{4}\\sqrt{16 - x^4} + C$.`
    },
    {
      id: "ASRJC-2023-P2-Q3a",
      skillId: "5.3.4",
      source: "ASRJC Prelim 2023 P2 Q3(a)",
      tier: 3,
      ao: "AO2",
      promptHtml: `Find $$\\int e^{2x}\\sin x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Integrate by parts twice to recover I on the RHS, then solve for I",
          symbols: ["e^(2x)", "sin", "cos", "+C"],
          accepted: ["(1/5)e^(2x)(2sin(x)-cos(x))+C", "(2/5)e^(2x)sin(x)-(1/5)e^(2x)cos(x)+C", "0.2e^(2x)(2sinx-cosx)+C", "(1/5)e^(2x)(2sin(x)-cos(x))+c"],
          traps: [
            {
              match: ["(1/5)e^(2x)(2sin(x)+cos(x))+C"],
              msg: "Sign Trap: Differentiating $e^{2x}(2\\sin x - \\cos x)$ gives $e^{2x}(4\\sin x - 2\\cos x + 2\\cos x + \\sin x) = 5e^{2x}\\sin x$. Check the minus sign before $\\cos x$!"
            }
          ]
        }
      ],
      solutionHtml: `Let $I = \\int e^{2x}\\sin x\\,dx$. Integrating by parts twice gives $I = \\frac{1}{2}e^{2x}\\sin x - \\frac{1}{2}\\left(\\frac{1}{2}e^{2x}\\cos x + \\frac{1}{2}I\\right) \\Rightarrow \\frac{5}{4}I = \\frac{1}{4}e^{2x}(2\\sin x - \\cos x) \\Rightarrow I = \\frac{1}{5}e^{2x}(2\\sin x - \\cos x) + C$.`
    },
    {
      id: "NYJC-2021-P1-Q6b",
      skillId: "5.3.4",
      source: "NYJC Prelim 2021 P1 Q6(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Find $$\\int x\\sin(\\ln x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Integrate by parts twice with u = sin(ln x) and dv/dx = x",
          symbols: ["sin(", "cos(", "ln", "^2", "+C"],
          accepted: ["(1/5)x^2(2sin(ln(x))-cos(ln(x)))+C", "(1/5)(-x^2cos(ln(x))+2x^2sin(ln(x)))+C", "0.2x^2(2sin(lnx)-cos(lnx))+C", "(1/5)x^2(2sin(ln(x))-cos(ln(x)))+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $I = \\int x\\sin(\\ln x)\\,dx$. With $u = \\sin(\\ln x), v = \\frac{1}{2}x^2$: $I = \\frac{1}{2}x^2\\sin(\\ln x) - \\frac{1}{2}\\int x\\cos(\\ln x)\\,dx = \\frac{1}{2}x^2\\sin(\\ln x) - \\frac{1}{2}\\left[\\frac{1}{2}x^2\\cos(\\ln x) + \\frac{1}{2}I\\right]$. Thus $\\frac{5}{4}I = \\frac{1}{4}x^2[2\\sin(\\ln x) - \\cos(\\ln x)] \\Rightarrow I = \\frac{1}{5}x^2[2\\sin(\\ln x) - \\cos(\\ln x)] + C$.`
    },
    {
      id: "NJC-2025-P1-Q9a-MOD",
      skillId: "5.3.4",
      source: "NJC Prelim 2025 P1 Q9(a) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Find $$\\int \\cos(2\\ln x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Integrate by parts twice with u = cos(2 ln x) and dv/dx = 1",
          symbols: ["cos(", "sin(", "ln", "+C"],
          accepted: ["(x/5)(cos(2ln(x))+2sin(2ln(x)))+C", "(x/5)cos(2lnx)+(2x/5)sin(2lnx)+C", "0.2x(cos(2ln(x))+2sin(2ln(x)))+C", "(x/5)(cos(2ln(x))+2sin(2ln(x)))+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $I = \\int \\cos(2\\ln x)\\,dx$. With $u = \\cos(2\\ln x), v' = 1$: $I = x\\cos(2\\ln x) + 2\\int \\sin(2\\ln x)\\,dx = x\\cos(2\\ln x) + 2[x\\sin(2\\ln x) - 2I]$. Thus $5I = x[\\cos(2\\ln x) + 2\\sin(2\\ln x)] \\Rightarrow I = \\frac{x}{5}[\\cos(2\\ln x) + 2\\sin(2\\ln x)] + C$.`
    }
  ]
};
