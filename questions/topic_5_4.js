window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["5.3"] = {
  topicId: "5.3",
  topicTitle: "Topic 5.3 Integration Techniques",
  skills: [
    {
      id: "5.3.1",
      title: "Standard Forms, Reverse Chain Rule & Rational Decomposition",
      desc: "Integrating $f'(x)[f(x)]^n$, $\\frac{f'(x)}{f(x)}$, completing the square for $\\tan^{-1}$ and $\\sin^{-1}$ forms, polynomial long division, and partial fractions.",
      prereq: null,
      interactiveLink: "interactives/5_3_lesson1.html",
      interactiveLabel: "Open Lesson 1: Form Recognition & Decomposition Lab"
    },
    {
      id: "5.3.2",
      title: "Trigonometric Integration & Factor Formulae",
      desc: "Integrating $\\sin^n x$, $\\cos^n x$, $\\tan^2 x$, $\\cot^2 x$ via double-angle/Pythagorean identities, and products $\\sin px \\cos qx$ via factor formulae.",
      prereq: "5.3.1",
      interactiveLink: "interactives/5_3_lesson2.html",
      interactiveLabel: "Open Lesson 2: Trig Identity Selector"
    },
    {
      id: "5.3.3",
      title: "Integration by Substitution",
      desc: "Evaluating indefinite integrals using algebraic substitutions ($u = \\sqrt{ax+b}$, $u = e^x$) and trigonometric substitutions ($x = a\\sin\\theta$, $x = a\\tan\\theta$, $x = a\\sec\\theta$).",
      prereq: "5.3.2",
      interactiveLink: "interactives/5_3_lesson3.html",
      interactiveLabel: "Open Lesson 3: Substitution & Reference Triangle Lab"
    },
    {
      id: "5.3.4",
      title: "Integration by Parts & Cyclic Integrals",
      desc: "Applying $\\int u\\,\\frac{dv}{dx}\\,dx = uv - \\int v\\,\\frac{du}{dx}\\,dx$ using LIATE priority, including $\\ln x$, $\\sin^{-1}x$, $\\tan^{-1}x$, and cyclic $e^{ax}\\cos bx$ integrals.",
      prereq: "5.3.1",
      interactiveLink: "interactives/5_3_lesson4.html",
      interactiveLabel: "Open Lesson 4: LIATE & Tabular Integration Lab"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 5.3.1: STANDARD FORMS, REVERSE CHAIN RULE & RATIONAL DECOMPOSITION
    // =========================================================================
    {
      id: "MI-2025-P1-Q3a",
      skillId: "5.3.1",
      source: "MI Prelim 2025 P1 Q3(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\frac{x}{\\sqrt{x^2 - 4}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Rewrite as (1/2) ∫ 2x (x² - 4)^(-1/2) dx",
          symbols: ["√", "(", ")", "+C"],
          accepted: ["√(x^2-4)+C", "sqrt(x^2-4)+C", "(x^2-4)^(1/2)+C", "√(x^2-4)+c", "sqrt(x^2-4)+c"],
          traps: [
            {
              match: ["2√(x^2-4)+C", "2sqrt(x^2-4)+C"],
              msg: "Chain Rule Factor Trap: $\\frac{d}{dx}(x^2 - 4) = 2x$, so $\\int 2x(x^2 - 4)^{-1/2}\\,dx = 2\\sqrt{x^2 - 4} + C$. Multiplying by $\\frac{1}{2}$ cancels the $2$!"
            }
          ]
        }
      ],
      solutionHtml: `Write $\\int \\frac{x}{\\sqrt{x^2 - 4}}\\,dx = \\frac{1}{2} \\int 2x(x^2 - 4)^{-\\frac{1}{2}}\\,dx = \\frac{1}{2} \\cdot \\frac{(x^2 - 4)^{\\frac{1}{2}}}{\\frac{1}{2}} + C = \\sqrt{x^2 - 4} + C$.`
    },
    {
      id: "JPJC-2023-P1-Q7a",
      skillId: "5.3.1",
      source: "JPJC Prelim 2023 P1 Q7(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\frac{2x^3}{1 + x^4}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Adjust numerator to match d/dx(1 + x⁴) = 4x³",
          symbols: ["ln(", "^4", "+C"],
          accepted: ["(1/2)ln(1+x^4)+C", "0.5ln(1+x^4)+C", "ln(1+x^4)/2+C", "(1/2)ln|1+x^4|+C", "0.5ln|1+x^4|+C", "(1/2)ln(1+x^4)+c", "0.5ln(1+x^4)+c"],
          traps: []
        }
      ],
      solutionHtml: `Since $\\frac{d}{dx}(1 + x^4) = 4x^3$, we have $\\int \\frac{2x^3}{1 + x^4}\\,dx = \\frac{1}{2}\\int \\frac{4x^3}{1 + x^4}\\,dx = \\frac{1}{2}\\ln(1 + x^4) + C$ (as $1 + x^4 > 0$).`
    },
    {
      id: "EJC-2025-Promo-Q11b",
      skillId: "5.3.1",
      source: "EJC Promo 2025 Q11(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\frac{1}{4x^2 + 4x + 17}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Complete the square: 4x² + 4x + 17 = (2x + 1)² + 4²",
          symbols: ["tan^(-1)(", ")", "+C"],
          accepted: ["(1/8)tan^(-1)((2x+1)/4)+C", "(1/8)arctan((2x+1)/4)+C", "tan^(-1)((2x+1)/4)/8+C", "(1/8)tan^(-1)((2x+1)/4)+c"],
          traps: [
            {
              match: ["(1/4)tan^(-1)((2x+1)/4)+C", "(1/4)arctan((2x+1)/4)+C"],
              msg: "Linear Coefficient Trap: Remember to divide by the coefficient of $x$ inside $(2x + 1)^2$! $\\int \\frac{1}{(2x+1)^2 + 4^2}\\,dx = \\frac{1}{2} \\cdot \\frac{1}{4}\\tan^{-1}\\left(\\frac{2x+1}{4}\\right) + C = \\frac{1}{8}\\tan^{-1}\\left(\\frac{2x+1}{4}\\right) + C$."
            }
          ]
        }
      ],
      solutionHtml: `Completing the square gives $4x^2 + 4x + 17 = (2x + 1)^2 + 16$. Using $\\int \\frac{1}{(ax+b)^2 + c^2}\\,dx = \\frac{1}{ac}\\tan^{-1}\\left(\\frac{ax+b}{c}\\right) + C$, we obtain $\\frac{1}{2 \\cdot 4}\\tan^{-1}\\left(\\frac{2x + 1}{4}\\right) + C = \\frac{1}{8}\\tan^{-1}\\left(\\frac{2x + 1}{4}\\right) + C$.`
    },
    {
      id: "TMJC-2025-P1-Q3a",
      skillId: "5.3.1",
      source: "TMJC Prelim 2025 P1 Q3(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\frac{x^2 - 3x - 1}{x^2 - 4x + 1}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Split numerator as (x² - 4x + 1) + (x - 2)",
          symbols: ["ln|", "|", "^2", "+C"],
          accepted: ["x+(1/2)ln|x^2-4x+1|+C", "x+0.5ln|x^2-4x+1|+C", "x+(1/2)ln|x^2-4x+1|+c", "x+0.5ln|x^2-4x+1|+c"],
          traps: []
        }
      ],
      solutionHtml: `Divide out the improper fraction first: $\\frac{x^2 - 3x - 1}{x^2 - 4x + 1} = 1 + \\frac{x - 2}{x^2 - 4x + 1} = 1 + \\frac{1}{2}\\cdot\\frac{2x - 4}{x^2 - 4x + 1}$. Integrating term-by-term gives $x + \\frac{1}{2}\\ln|x^2 - 4x + 1| + C$.`
    },
    {
      id: "VJC-2025-P1-Q10a",
      skillId: "5.3.1",
      source: "VJC Prelim 2025 P1 Q10(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Express $1 + 4x$ in the form $A(2x - 2) + B$, and hence find $$\\int \\frac{1 + 4x}{x^2 - 2x + 5}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Split into f'(x)/f(x) and 1/((x-1)² + 4)",
          symbols: ["ln(", "tan^(-1)(", ")", "+C"],
          accepted: ["2ln(x^2-2x+5)+(5/2)tan^(-1)((x-1)/2)+C", "2ln(x^2-2x+5)+2.5tan^(-1)((x-1)/2)+C", "2ln|x^2-2x+5|+(5/2)tan^(-1)((x-1)/2)+C", "2ln(x^2-2x+5)+(5/2)arctan((x-1)/2)+C", "2ln(x^2-2x+5)+(5/2)tan^(-1)((x-1)/2)+c"],
          traps: []
        }
      ],
      solutionHtml: `Writing $1 + 4x = 2(2x - 2) + 5$, we split the integral into $\\int \\frac{2(2x - 2)}{x^2 - 2x + 5}\\,dx + \\int \\frac{5}{(x - 1)^2 + 2^2}\\,dx = 2\\ln(x^2 - 2x + 5) + \\frac{5}{2}\\tan^{-1}\\left(\\frac{x - 1}{2}\\right) + C$.`
    },
    {
      id: "VJC-2025-Promo-Q7a",
      skillId: "5.3.1",
      source: "VJC Promo 2025 Q7(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\frac{5 - 4x}{\\sqrt{1 + 2x - x^2}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Write 5 - 4x = 2(2 - 2x) + 1 and complete the square in 1 + 2x - x²",
          symbols: ["√(", "sin^(-1)(", ")", "+C"],
          accepted: ["4√(1+2x-x^2)+sin^(-1)((x-1)/√2)+C", "4sqrt(1+2x-x^2)+sin^(-1)((x-1)/sqrt(2))+C", "4√(1+2x-x^2)+arcsin((x-1)/√2)+C", "4√(1+2x-x^2)+sin^(-1)((x-1)/√2)+c"],
          traps: []
        }
      ],
      solutionHtml: `Since $\\frac{d}{dx}(1 + 2x - x^2) = 2 - 2x$, write $5 - 4x = 2(2 - 2x) + 1$. Also $1 + 2x - x^2 = 2 - (x - 1)^2$. Thus $\\int \\frac{2(2 - 2x)}{\\sqrt{1 + 2x - x^2}}\\,dx + \\int \\frac{1}{\\sqrt{2 - (x - 1)^2}}\\,dx = 4\\sqrt{1 + 2x - x^2} + \\sin^{-1}\\left(\\frac{x - 1}{\\sqrt{2}}\\right) + C$.`
    },
    {
      id: "NYJC-2024-P1-Q5a",
      skillId: "5.3.1",
      source: "NYJC Prelim 2024 P1 Q5(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\frac{4x - 1}{x^2 + 4x + 4}\\,dx,$$ giving your answer in simplest form.`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Note x² + 4x + 4 = (x + 2)² and write 4x - 1 = 4(x + 2) - 9",
          symbols: ["ln|", "|", "+C"],
          accepted: ["4ln|x+2|+9/(x+2)+C", "4ln|(x+2)|+9/(x+2)+C", "4ln|x+2|+9/(x+2)+c"],
          traps: [
            {
              match: ["4ln|x+2|-9/(x+2)+C"],
              msg: "Sign Trap: $\\int \\frac{-9}{(x+2)^2}\\,dx = -9 \\cdot \\frac{(x+2)^{-1}}{-1} = +\\frac{9}{x+2}$!"
            }
          ]
        }
      ],
      solutionHtml: `$\\frac{4x - 1}{(x + 2)^2} = \\frac{4(x + 2) - 9}{(x + 2)^2} = \\frac{4}{x + 2} - 9(x + 2)^{-2}$. Integrating gives $4\\ln|x + 2| + \\frac{9}{x + 2} + C$.`
    },
    {
      id: "RI-2025-P1-Q4a",
      skillId: "5.3.1",
      source: "RI Prelim 2025 P1 Q4(a)",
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
      solutionHtml: `Using partial fractions: $\\frac{9x}{(2x - 1)(x + 1)^2} = \\frac{2}{2x - 1} - \\frac{1}{x + 1} + \\frac{3}{(x + 1)^2}$. Integrating term-by-term gives $\\ln|2x - 1| - \\ln|x + 1| - \\frac{3}{x + 1} + C = \\ln\\left|\\frac{2x - 1}{x + 1}\\right| - \\frac{3}{x + 1} + C$.`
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
      solutionHtml: `Partial fractions give $\\frac{3x^2}{(x + 1)(3x^2 + x + 1)} = \\frac{1}{x + 1} - \\frac{1}{3x^2 + x + 1}$. Completing the square: $3x^2 + x + 1 = 3\\left[\\left(x + \\frac{1}{6}\\right)^2 + \\frac{11}{36}\\right]$. Thus the integral is $\\ln|x + 1| - \\frac{1}{3}\\cdot\\frac{6}{\\sqrt{11}}\\tan^{-1}\\left(\\frac{6x + 1}{\\sqrt{11}}\\right) + C = \\ln|x + 1| - \\frac{2}{\\sqrt{11}}\\tan^{-1}\\left(\\frac{6x + 1}{\\sqrt{11}}\\right) + C$.`
    },

    // =========================================================================
    // SKILL 5.3.2: TRIGONOMETRIC INTEGRATION & FACTOR FORMULAE
    // =========================================================================
    {
      id: "TJC-2024-P1-Q3a",
      skillId: "5.3.2",
      source: "TJC Prelim 2024 P1 Q3(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\tan^2(x - 1)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Use 1 + tan²θ = sec²θ",
          symbols: ["tan(", ")", "+C"],
          accepted: ["tan(x-1)-x+C", "tan(x-1)-x+c"],
          traps: [
            {
              match: ["(1/3)tan^3(x-1)+C"],
              msg: "Missing Derivative Trap: $\\int \\tan^2 u\\,du \\neq \\frac{1}{3}\\tan^3 u$ because $\\sec^2 u$ is not present! Convert $\\tan^2(x-1) = \\sec^2(x-1) - 1$ first."
            }
          ]
        }
      ],
      solutionHtml: `Using $\\tan^2(x - 1) = \\sec^2(x - 1) - 1$, we get $\\int [\\sec^2(x - 1) - 1]\\,dx = \\tan(x - 1) - x + C$.`
    },
    {
      id: "JPJC-2025-Promo-Q9a",
      skillId: "5.3.2",
      source: "JPJC Promo 2025 Q9(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\cot^2 2x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Use cot²2x = cosec²2x - 1",
          symbols: ["cot", "-", "+C"],
          accepted: ["-(1/2)cot(2x)-x+C", "-0.5cot(2x)-x+C", "-(1/2)cot2x-x+C", "-0.5cot2x-x+C", "-(1/2)cot(2x)-x+c"],
          traps: [
            {
              match: ["(1/2)cot(2x)-x+C", "0.5cot2x-x+C"],
              msg: "Sign Trap: $\\frac{d}{dx}(\\cot 2x) = -2\\csc^2 2x$, so $\\int \\csc^2 2x\\,dx = -\\frac{1}{2}\\cot 2x + C$."
            }
          ]
        }
      ],
      solutionHtml: `Rewrite $\\cot^2 2x = \\csc^2 2x - 1$. Integrating gives $-\\frac{1}{2}\\cot 2x - x + C$.`
    },
    {
      id: "TMJC-2025-Promo-Q5c",
      skillId: "5.3.2",
      source: "TMJC Promo 2025 Q5(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int \\sin^3 x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Split sin³x = (1 - cos²x)sin x",
          symbols: ["cos", "^3", "+C"],
          accepted: ["-cosx+(1/3)cos^3x+C", "-cos(x)+(1/3)cos^3(x)+C", "(1/3)cos^3(x)-cos(x)+C", "-cos(x)+(1/3)(cos(x))^3+C", "-cosx+(1/3)cos^3x+c"],
          traps: []
        }
      ],
      solutionHtml: `$\\int \\sin^3 x\\,dx = \\int (1 - \\cos^2 x)\\sin x\\,dx = \\int (\\sin x - \\cos^2 x \\sin x)\\,dx = -\\cos x + \\frac{1}{3}\\cos^3 x + C$.`
    },
    {
      id: "EJC-2025-P1-Q10b",
      skillId: "5.3.2",
      source: "EJC Prelim 2025 P1 Q10(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int (\\sin^2 3x + \\tan^2 3x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Use sin²3x = (1 - cos 6x)/2 and tan²3x = sec²3x - 1",
          symbols: ["sin", "tan", "+C"],
          accepted: ["-(1/12)sin(6x)+(1/3)tan(3x)-(1/2)x+C", "-(1/12)sin6x+(1/3)tan3x-0.5x+C", "(1/3)tan(3x)-(1/12)sin(6x)-(1/2)x+C", "-(1/12)sin(6x)+(1/3)tan(3x)-(1/2)x+c"],
          traps: []
        }
      ],
      solutionHtml: `Using $\\sin^2 3x = \\frac{1 - \\cos 6x}{2}$ and $\\tan^2 3x = \\sec^2 3x - 1$, the integrand becomes $\\sec^2 3x - \\frac{1}{2}\\cos 6x - \\frac{1}{2}$. Integrating gives $\\frac{1}{3}\\tan 3x - \\frac{1}{12}\\sin 6x - \\frac{1}{2}x + C$.`
    },
    {
      id: "MI-2025-P1-Q3c",
      skillId: "5.3.2",
      source: "MI Prelim 2025 P1 Q3(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\frac{\\sin 2x}{1 + \\cos^2 x}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Notice d/dx(1 + cos²x) = -2cos x sin x = -sin 2x",
          symbols: ["ln(", "^2", "+C"],
          accepted: ["-ln(1+cos^2x)+C", "-ln(1+cos^2(x))+C", "-ln|1+cos^2(x)|+C", "-ln(1+(cos(x))^2)+C", "-ln(1+cos^2(x))+c"],
          traps: [
            {
              match: ["ln(1+cos^2x)+C", "ln(1+cos^2(x))+C"],
              msg: "Sign Trap: $\\frac{d}{dx}(\\cos^2 x) = -2\\cos x \\sin x = -\\sin 2x$, so include a minus sign: $-\\ln(1 + \\cos^2 x) + C$."
            }
          ]
        }
      ],
      solutionHtml: `Since $\\frac{d}{dx}(1 + \\cos^2 x) = -2\\cos x \\sin x = -\\sin 2x$, we have $\\int \\frac{\\sin 2x}{1 + \\cos^2 x}\\,dx = -\\int \\frac{-\\sin 2x}{1 + \\cos^2 x}\\,dx = -\\ln(1 + \\cos^2 x) + C$.`
    },
    {
      id: "JPJC-2023-P1-Q7b",
      skillId: "5.3.2",
      source: "JPJC Prelim 2023 P1 Q7(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\cos 4x \\sin 10x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Apply 2 sin A cos B = sin(A + B) + sin(A - B)",
          symbols: ["cos", "+C"],
          accepted: ["-(1/28)cos(14x)-(1/12)cos(6x)+C", "-(1/2)(cos(14x)/14+cos(6x)/6)+C", "-(1/28)cos14x-(1/12)cos6x+C", "-(1/28)cos(14x)-(1/12)cos(6x)+c"],
          traps: []
        }
      ],
      solutionHtml: `Using $2\\sin 10x \\cos 4x = \\sin 14x + \\sin 6x$, we get $\\frac{1}{2}\\int (\\sin 14x + \\sin 6x)\\,dx = -\\frac{1}{28}\\cos 14x - \\frac{1}{12}\\cos 6x + C$.`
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
    // SKILL 5.3.3: INTEGRATION BY SUBSTITUTION
    // =========================================================================
    {
      id: "DHS-2025-Promo-Q7a",
      skillId: "5.3.3",
      source: "DHS Promo 2025 Q7(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Use the substitution $u = \\sqrt{x - 2}$ to find $$\\int x\\sqrt{x - 2}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "x = u² + 2 and dx = 2u du",
          symbols: ["(", ")", "^(5/2)", "^(3/2)", "+C"],
          accepted: ["(2/5)(x-2)^(5/2)+(4/3)(x-2)^(3/2)+C", "0.4(x-2)^(5/2)+(4/3)(x-2)^(3/2)+C", "(2/5)(x-2)^(5/2)+(4/3)(x-2)^(3/2)+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\sqrt{x - 2} \\Rightarrow x = u^2 + 2$ and $dx = 2u\\,du$. Then $\\int (u^2 + 2)u(2u\\,du) = \\int (2u^4 + 4u^2)\\,du = \\frac{2}{5}u^5 + \\frac{4}{3}u^3 + C = \\frac{2}{5}(x - 2)^{\\frac{5}{2}} + \\frac{4}{3}(x - 2)^{\\frac{3}{2}} + C$.`
    },
    {
      id: "MI-2024-P1-Q2",
      skillId: "5.3.3",
      source: "MI Prelim 2024 P1 Q2",
      tier: 1,
      ao: "AO1",
      promptHtml: `Use the substitution $u = 5^x$ to find $$\\int 5^x \\sin^2(5^x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "du = 5^x ln 5 dx and sin²u = (1 - cos 2u)/2",
          symbols: ["ln", "sin(", "5^x", "+C"],
          accepted: ["(1/(2ln5))(5^x-sin(2*5^x)/2)+C", "(5^x-0.5sin(2(5^x)))/(2ln5)+C", "(1/(2ln(5)))(5^x-(1/2)sin(2*5^x))+C", "(1/(2ln5))(5^x-sin(2*5^x)/2)+c"],
          traps: [
            {
              match: ["(1/2)(5^x-sin(2*5^x)/2)+C"],
              msg: "Exponential Derivative Trap: $\\frac{d}{dx}(5^x) = 5^x \\ln 5$, so $5^x\\,dx = \\frac{1}{\\ln 5}\\,du$. Don't drop the $\\frac{1}{\\ln 5}$ factor!"
            }
          ]
        }
      ],
      solutionHtml: `Let $u = 5^x \\Rightarrow du = 5^x\\ln 5\\,dx$. The integral becomes $\\frac{1}{\\ln 5}\\int \\sin^2 u\\,du = \\frac{1}{2\\ln 5}\\int (1 - \\cos 2u)\\,du = \\frac{1}{2\\ln 5}\\left(5^x - \\frac{\\sin(2\\cdot 5^x)}{2}\\right) + C$.`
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
      solutionHtml: `With $u = 1 + e^x$, $du = e^x\\,dx$ and $e^x = u - 1$. Thus $\\int (u - 1)u^{\\frac{1}{2}}\\,du = \\int (u^{\\frac{3}{2}} - u^{\\frac{1}{2}})\\,du = \\frac{2}{5}(1 + e^x)^{\\frac{5}{2}} - \\frac{2}{3}(1 + e^x)^{\\frac{3}{2}} + C$.`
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
      solutionHtml: `With $x = u^6$, $dx = 6u^5\\,du$, $\\sqrt{x} = u^3$, and $\\sqrt[3]{x} = u^2$. The integral becomes $\\int \\frac{6u^5}{u^3 + u^2}\\,du = 6\\int \\frac{u^3}{u + 1}\\,du = 6\\int \\left(u^2 - u + 1 - \\frac{1}{u + 1}\\right)\\,du = 2x^{\\frac{1}{2}} - 3x^{\\frac{1}{3}} + 6x^{\\frac{1}{6}} - 6\\ln(x^{\\frac{1}{6}} + 1) + C$.`
    },
    {
      id: "SAJC-2025-P1-Q9a",
      skillId: "5.3.3",
      source: "SAJC Prelim 2025 P1 Q9(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Use the substitution $x = 3\\sec\\theta$ ($0 < \\theta < \\frac{\\pi}{2}$) to find $$\\int \\frac{1}{x^2\\sqrt{x^2 - 9}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "dx = 3 sec θ tan θ dθ; convert sin θ back to x using a right triangle",
          symbols: ["√(", ")", "+C"],
          accepted: ["√(x^2-9)/(9x)+C", "sqrt(x^2-9)/(9x)+C", "(1/9)√(x^2-9)/x+C", "√(x^2-9)/(9x)+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $x = 3\\sec\\theta \\Rightarrow dx = 3\\sec\\theta\\tan\\theta\\,d\\theta$ and $\\sqrt{x^2 - 9} = 3\\tan\\theta$. Then $\\int \\frac{3\\sec\\theta\\tan\\theta}{9\\sec^2\\theta \\cdot 3\\tan\\theta}\\,d\\theta = \\frac{1}{9}\\int \\cos\\theta\\,d\\theta = \\frac{1}{9}\\sin\\theta + C$. Since $\\cos\\theta = \\frac{3}{x}$, $\\sin\\theta = \\frac{\\sqrt{x^2 - 9}}{x}$, yielding $\\frac{\\sqrt{x^2 - 9}}{9x} + C$.`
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
      solutionHtml: `With $x = \\sin t$, $dx = \\cos t\\,dt$ and $(1 - x^2)^{\\frac{3}{2}} = \\cos^3 t$. Hence $\\int \\frac{\\cos t}{\\cos^3 t}\\,dt = \\int \\sec^2 t\\,dt = \\tan t + C = \\frac{x}{\\sqrt{1 - x^2}} + C$.`
    },
    {
      id: "TMJC-2024-P2-Q4b",
      skillId: "5.3.3",
      source: "TMJC Prelim 2024 P2 Q4(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Using the substitution $x = \\sec\\theta$, where $0 < \\theta < \\frac{\\pi}{2}$, find $$\\int \\frac{1}{\\sqrt{x^2 - 1}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Integrates to ln|sec θ + tan θ| + C",
          symbols: ["ln(", "√(", "+C"],
          accepted: ["ln(x+√(x^2-1))+C", "ln(x+sqrt(x^2-1))+C", "ln|x+√(x^2-1)|+C", "ln|x+sqrt(x^2-1)|+C", "ln(x+√(x^2-1))+c"],
          traps: []
        }
      ],
      solutionHtml: `With $x = \\sec\\theta$, $dx = \\sec\\theta\\tan\\theta\\,d\\theta$ and $\\sqrt{x^2 - 1} = \\tan\\theta$. The integral simplifies to $\\int \\sec\\theta\\,d\\theta = \\ln|\\sec\\theta + \\tan\\theta| + C = \\ln(x + \\sqrt{x^2 - 1}) + C$.`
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
    // SKILL 5.3.4: INTEGRATION BY PARTS & CYCLIC INTEGRALS
    // =========================================================================
    {
      id: "MI-2025-P1-Q3b",
      skillId: "5.3.4",
      source: "MI Prelim 2025 P1 Q3(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int x^2 \\ln(2x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Choose u = ln(2x) and dv/dx = x²",
          symbols: ["ln(", "^3", "+C"],
          accepted: ["(1/3)x^3ln(2x)-(1/9)x^3+C", "(x^3/3)ln(2x)-x^3/9+C", "(1/3)x^3ln(2x)-(1/9)x^3+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\ln(2x) \\Rightarrow \\frac{du}{dx} = \\frac{1}{x}$, and $\\frac{dv}{dx} = x^2 \\Rightarrow v = \\frac{1}{3}x^3$. Then $\\int x^2\\ln(2x)\\,dx = \\frac{1}{3}x^3\\ln(2x) - \\int \\frac{1}{3}x^2\\,dx = \\frac{1}{3}x^3\\ln(2x) - \\frac{1}{9}x^3 + C$.`
    },
    {
      id: "HCI-2025-P1-Q9a",
      skillId: "5.3.4",
      source: "HCI Prelim 2025 P1 Q9(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find $$\\int (2x - 1)\\cos x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Choose u = 2x - 1 and dv/dx = cos x",
          symbols: ["sin", "cos", "+C"],
          accepted: ["(2x-1)sin(x)+2cos(x)+C", "(2x-1)sinx+2cosx+C", "(2x-1)sin(x)+2cos(x)+c"],
          traps: [
            {
              match: ["(2x-1)sin(x)-2cos(x)+C", "(2x-1)sinx-2cosx+C"],
              msg: "Double Negative Trap: $-\\int 2\\sin x\\,dx = -2(-\\cos x) = +2\\cos x$!"
            }
          ]
        }
      ],
      solutionHtml: `Let $u = 2x - 1$ and $\\frac{dv}{dx} = \\cos x$. Integration by parts gives $(2x - 1)\\sin x - \\int 2\\sin x\\,dx = (2x - 1)\\sin x + 2\\cos x + C$.`
    },
    {
      id: "TJC-2025-Promo-Q4c",
      skillId: "5.3.4",
      source: "TJC Promo 2025 Q4(c)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Using integration by parts, find $$\\int \\tan^{-1} 2x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Write integrand as 1 · tan⁻¹(2x) with u = tan⁻¹(2x) and dv/dx = 1",
          symbols: ["tan^(-1)(", "ln(", "+C"],
          accepted: ["xtan^(-1)(2x)-(1/4)ln(1+4x^2)+C", "x*tan^(-1)(2x)-0.25ln(1+4x^2)+C", "xarctan(2x)-(1/4)ln(1+4x^2)+C", "xtan^(-1)(2x)-(1/4)ln(1+4x^2)+c"],
          traps: [
            {
              match: ["xtan^(-1)(2x)-(1/2)ln(1+4x^2)+C"],
              msg: "Chain Rule Factor Trap: $\\frac{d}{dx}(\\tan^{-1} 2x) = \\frac{2}{1 + 4x^2}$, so $\\int \\frac{2x}{1 + 4x^2}\\,dx = \\frac{1}{4}\\int \\frac{8x}{1 + 4x^2}\\,dx = \\frac{1}{4}\\ln(1 + 4x^2)$."
            }
          ]
        }
      ],
      solutionHtml: `Let $u = \\tan^{-1} 2x \\Rightarrow \\frac{du}{dx} = \\frac{2}{1 + 4x^2}$, and $\\frac{dv}{dx} = 1 \\Rightarrow v = x$. Then $x\\tan^{-1} 2x - \\int \\frac{2x}{1 + 4x^2}\\,dx = x\\tan^{-1} 2x - \\frac{1}{4}\\ln(1 + 4x^2) + C$.`
    },
    {
      id: "TJC-2024-P1-Q3b",
      skillId: "5.3.4",
      source: "TJC Prelim 2024 P1 Q3(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int \\sin^{-1} 2x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Let u = sin⁻¹(2x) and dv/dx = 1",
          symbols: ["sin^(-1)(", "√(", "+C"],
          accepted: ["xsin^(-1)(2x)+(1/2)√(1-4x^2)+C", "x*sin^(-1)(2x)+0.5sqrt(1-4x^2)+C", "xarcsin(2x)+(1/2)√(1-4x^2)+C", "xsin^(-1)(2x)+(1/2)√(1-4x^2)+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\sin^{-1} 2x \\Rightarrow \\frac{du}{dx} = \\frac{2}{\\sqrt{1 - 4x^2}}$, and $\\frac{dv}{dx} = 1 \\Rightarrow v = x$. Then $x\\sin^{-1} 2x - \\int \\frac{2x}{\\sqrt{1 - 4x^2}}\\,dx = x\\sin^{-1} 2x + \\frac{1}{4}\\int (-8x)(1 - 4x^2)^{-\\frac{1}{2}}\\,dx = x\\sin^{-1} 2x + \\frac{1}{2}\\sqrt{1 - 4x^2} + C$.`
    },
    {
      id: "JPJC-2025-P1-Q6i",
      skillId: "5.3.4",
      source: "JPJC Prelim 2025 P1 Q6(i)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int x^2 e^{-2x}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Apply integration by parts twice with u = x² then u = x",
          symbols: ["e^(-2x)", "^2", "+C"],
          accepted: ["-(1/4)e^(-2x)(2x^2+2x+1)+C", "-(1/2)x^2e^(-2x)-(1/2)xe^(-2x)-(1/4)e^(-2x)+C", "-0.25e^(-2x)(2x^2+2x+1)+C", "-(1/4)e^(-2x)(2x^2+2x+1)+c"],
          traps: []
        }
      ],
      solutionHtml: `First pass ($u = x^2, v' = e^{-2x}$): $-\\frac{1}{2}x^2 e^{-2x} + \\int xe^{-2x}\\,dx$. Second pass ($u = x, v' = e^{-2x}$): $-\\frac{1}{2}x^2 e^{-2x} - \\frac{1}{2}xe^{-2x} - \\frac{1}{4}e^{-2x} + C = -\\frac{1}{4}e^{-2x}(2x^2 + 2x + 1) + C$.`
    },
    {
      id: "NJC-2025-Promo-Q6b",
      skillId: "5.3.4",
      source: "NJC Promo 2025 Q6(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find $$\\int x\\tan^{-1}(x^2)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Let u = tan⁻¹(x²) and dv/dx = x",
          symbols: ["tan^(-1)(", "ln(", "^2", "^4", "+C"],
          accepted: ["(1/2)x^2tan^(-1)(x^2)-(1/4)ln(1+x^4)+C", "0.5x^2tan^(-1)(x^2)-0.25ln(1+x^4)+C", "(x^2/2)tan^(-1)(x^2)-(1/4)ln(1+x^4)+C", "(1/2)x^2tan^(-1)(x^2)-(1/4)ln(1+x^4)+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\tan^{-1}(x^2) \\Rightarrow \\frac{du}{dx} = \\frac{2x}{1 + x^4}$, and $\\frac{dv}{dx} = x \\Rightarrow v = \\frac{1}{2}x^2$. Thus $\\frac{1}{2}x^2\\tan^{-1}(x^2) - \\int \\frac{x^3}{1 + x^4}\\,dx = \\frac{1}{2}x^2\\tan^{-1}(x^2) - \\frac{1}{4}\\ln(1 + x^4) + C$.`
    },
    {
      id: "EJC-2023-P1-Q5b",
      skillId: "5.3.4",
      source: "EJC Prelim 2023 P1 Q5(b)",
      tier: 3,
      ao: "AO2",
      promptHtml: `Find $$\\int e^{2x}\\cos 3x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Integrate by parts twice to recover I on the RHS, then solve for I",
          symbols: ["e^(2x)", "cos", "sin", "+C"],
          accepted: ["(1/13)e^(2x)(2cos(3x)+3sin(3x))+C", "(2/13)e^(2x)cos(3x)+(3/13)e^(2x)sin(3x)+C", "(1/13)e^(2x)(2cos3x+3sin3x)+C", "(1/13)e^(2x)(2cos(3x)+3sin(3x))+c"],
          traps: [
            {
              match: ["(1/5)e^(2x)(2cos(3x)+3sin(3x))+C"],
              msg: "Coefficient Sum Trap: $2^2 + 3^2 = 13$, not $5$! Moving $-\\frac{9}{4}I$ to the LHS gives $\\frac{13}{4}I$, so divide by $13$."
            }
          ]
        }
      ],
      solutionHtml: `Let $I = \\int e^{2x}\\cos 3x\\,dx$. Integrating by parts twice: $I = \\frac{1}{2}e^{2x}\\cos 3x + \\frac{3}{2}\\left(\\frac{1}{2}e^{2x}\\sin 3x - \\frac{3}{2}I\\right) \\Rightarrow \\frac{13}{4}I = \\frac{1}{4}e^{2x}(2\\cos 3x + 3\\sin 3x) \\Rightarrow I = \\frac{1}{13}e^{2x}(2\\cos 3x + 3\\sin 3x) + C$.`
    },
    {
      id: "NJC-2025-P1-Q9a",
      skillId: "5.3.4",
      source: "NJC Prelim 2025 P1 Q9(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Find $$\\int \\cos(3\\ln x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Integral (with $+C$) =",
          type: "text",
          placeholder: "Enter expression in x + C",
          hint: "Integrate by parts twice with u = cos(3 ln x) and dv/dx = 1",
          symbols: ["cos(", "sin(", "ln", "+C"],
          accepted: ["(x/10)(cos(3ln(x))+3sin(3ln(x)))+C", "(x/10)cos(3lnx)+(3x/10)sin(3lnx)+C", "0.1x(cos(3ln(x))+3sin(3ln(x)))+C", "(x/10)(cos(3ln(x))+3sin(3ln(x)))+c"],
          traps: []
        }
      ],
      solutionHtml: `Let $I = \\int \\cos(3\\ln x)\\,dx$. With $u = \\cos(3\\ln x), v' = 1$: $I = x\\cos(3\\ln x) + 3\\int \\sin(3\\ln x)\\,dx = x\\cos(3\\ln x) + 3[x\\sin(3\\ln x) - 3I]$. Thus $10I = x[\\cos(3\\ln x) + 3\\sin(3\\ln x)] \\Rightarrow I = \\frac{x}{10}[\\cos(3\\ln x) + 3\\sin(3\\ln x)] + C$.`
    }
  ]
};

window.TOPIC_BANKS["5.4"] = {
  topicId: "5.4",
  topicTitle: "Topic 5.4 Definite Integrals",
  skills: [
    {
      id: "5.4.1",
      title: "Exact Definite Integrals & Limit Change under Substitution",
      desc: "Evaluating definite integrals with exact surds, $\\pi$, and $\\ln$ terms, and transforming integration limits accurately under substitutions.",
      prereq: null,
      interactiveLink: "interactives/5_4_lesson1.html",
      interactiveLabel: "Open Lesson 1: Exact Definite Integral & Limit Transformer"
    },
    {
      id: "5.4.2",
      title: "Modulus & Piecewise Definite Integrals",
      desc: "Splitting definite integrals at roots of $|f(x)|$ and across piecewise intervals, including periodic functions $f(x + T) = f(x)$.",
      prereq: "5.4.1",
      interactiveLink: "interactives/5_4_lesson2.html",
      interactiveLabel: "Open Lesson 2: Modulus Sign-Split Visualizer"
    },
    {
      id: "5.4.3",
      title: "Area Under Curves & Between Two Curves",
      desc: "Computing exact areas bounded by curves, axes, tangents/normals, and horizontal strips $\\int x\\,dy$, including translation invariance.",
      prereq: "5.4.2",
      interactiveLink: "interactives/5_4_lesson3.html",
      interactiveLabel: "Open Lesson 3: Area Region & Strip Explorer"
    },
    {
      id: "5.4.4",
      title: "Parametric Areas, Volumes of Revolution & Riemann Sums",
      desc: "Finding parametric areas $\\int y\\frac{dx}{dt}\\,dt$, volumes about $x$- or $y$-axis ($\\pi\\int y^2\\,dx$, $\\pi\\int x^2\\,dy$), and rectangular Riemann bounds/limits.",
      prereq: "5.4.3",
      interactiveLink: "interactives/5_4_lesson4.html",
      interactiveLabel: "Open Lesson 4: Solids of Revolution & Riemann Lab"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 5.4.1: EXACT DEFINITE INTEGRALS & LIMIT CHANGE UNDER SUBSTITUTION
    // =========================================================================
    {
      id: "RI-2023-P1-Q8b",
      skillId: "5.4.1",
      source: "RI Prelim 2023 P1 Q8(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact value of $$\\int_0^1 \\tan^{-1} x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact expression in π and ln 2",
          hint: "Integrate by parts: [x tan⁻¹x - (1/2)ln(1 + x²)] from 0 to 1",
          symbols: ["π", "ln"],
          accepted: ["π/4-(1/2)ln2", "pi/4-0.5ln(2)", "π/4-0.5ln2", "pi/4-(1/2)ln2"],
          traps: []
        }
      ],
      solutionHtml: `$\\int_0^1 \\tan^{-1} x\\,dx = \\left[x\\tan^{-1} x - \\frac{1}{2}\\ln(1 + x^2)\\right]_0^1 = \\left(1\\cdot\\frac{\\pi}{4} - \\frac{1}{2}\\ln 2\\right) - 0 = \\frac{\\pi}{4} - \\frac{1}{2}\\ln 2$.`
    },
    {
      id: "VJC-2025-P1-Q10b",
      skillId: "5.4.1",
      source: "VJC Prelim 2025 P1 Q10(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact value of $$\\int_0^{\\frac{\\pi}{3}} x\\sin 2x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact expression in π and √3",
          hint: "Integrate by parts with u = x and dv/dx = sin 2x",
          symbols: ["π", "√"],
          accepted: ["π/12+√3/8", "pi/12+sqrt(3)/8", "√3/8+π/12", "sqrt(3)/8+pi/12"],
          traps: []
        }
      ],
      solutionHtml: `$\\int_0^{\\frac{\\pi}{3}} x\\sin 2x\\,dx = \\left[-\\frac{1}{2}x\\cos 2x + \\frac{1}{4}\\sin 2x\\right]_0^{\\frac{\\pi}{3}} = \\left(-\\frac{\\pi}{6}\\left(-\\frac{1}{2}\\right) + \\frac{1}{4}\\left(\\frac{\\sqrt{3}}{2}\\right)\\right) - 0 = \\frac{\\pi}{12} + \\frac{\\sqrt{3}}{8}$.`
    },
    {
      id: "YIJC-2025-P1-Q5a",
      skillId: "5.4.1",
      source: "YIJC Prelim 2025 P1 Q5(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find the exact value of $$\\int_0^{\\frac{\\pi}{4}} e^x \\cos 2x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact expression in e^(π/4)",
          hint: "Integrate by parts twice; note cos(π/2) = 0 and sin(π/2) = 1",
          symbols: ["e^(", "π", ")"],
          accepted: ["(1/5)(2e^(π/4)-1)", "0.2(2e^(π/4)-1)", "(2e^(π/4)-1)/5", "(1/5)(2e^(pi/4)-1)", "0.2(2e^(pi/4)-1)"],
          traps: []
        }
      ],
      solutionHtml: `Using $\\int e^x \\cos 2x\\,dx = \\frac{1}{5}e^x(\\cos 2x + 2\\sin 2x) + C$, evaluating from $0$ to $\\frac{\\pi}{4}$ gives $\\frac{1}{5}e^{\\frac{\\pi}{4}}(0 + 2) - \\frac{1}{5}e^0(1 + 0) = \\frac{1}{5}\\left(2e^{\\frac{\\pi}{4}} - 1\\right)$.`
    },
    {
      id: "JPJC-2025-P1-Q7b",
      skillId: "5.4.1",
      source: "JPJC Prelim 2025 P1 Q7(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Using the substitution $x = 4\\tan\\theta$, evaluate $$\\int_0^4 \\sqrt{\\frac{x^2}{16 + x^2}}\\,dx$$ exactly.`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact surd value",
          hint: "Limits change from x ∈ [0, 4] to θ ∈ [0, π/4]",
          symbols: ["√", "(", ")"],
          accepted: ["4(√2-1)", "4√2-4", "4(sqrt(2)-1)", "4sqrt(2)-4"],
          traps: [
            {
              match: ["4(1-√2)", "4-4√2"],
              msg: "Sign Trap: $\\int_0^{\\frac{\\pi}{4}} \\sin\\theta\\,d\\theta = [-\\cos\\theta]_0^{\\frac{\\pi}{4}} = -\\frac{\\sqrt{2}}{2} - (-1) = 1 - \\frac{\\sqrt{2}}{2} > 0$!"
            }
          ]
        }
      ],
      solutionHtml: `When $x = 0, \\theta = 0$; when $x = 4, \\theta = \\frac{\\pi}{4}$. With $dx = 4\\sec^2\\theta\\,d\\theta$, the integral becomes $\\int_0^{\\frac{\\pi}{4}} \\frac{4\\tan\\theta}{4\\sec\\theta}\\cdot 4\\sec^2\\theta\\,d\\theta = 4\\int_0^{\\frac{\\pi}{4}} \\sin\\theta\\,d\\theta = 4[-\\cos\\theta]_0^{\\frac{\\pi}{4}} = 4(\\sqrt{2} - 1)$.`
    },
    {
      id: "NYJC-2025-P1-Q7a",
      skillId: "5.4.1",
      source: "NYJC Prelim 2025 P1 Q7(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Use the substitution $x = \\sin^2\\theta$, where $0 \\le \\theta \\le \\frac{\\pi}{2}$, to find $$\\int_0^{\\frac{1}{2}} \\sqrt{\\frac{16x}{1 - x}}\\,dx$$ exactly.`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value in terms of π",
          hint: "Limits become θ = 0 to θ = π/4; dx = 2 sin θ cos θ dθ",
          symbols: ["π", "-"],
          accepted: ["π-2", "pi-2"],
          traps: []
        }
      ],
      solutionHtml: `When $x = 0, \\theta = 0$; when $x = \\frac{1}{2}, \\theta = \\frac{\\pi}{4}$. With $dx = 2\\sin\\theta\\cos\\theta\\,d\\theta$, $\\int_0^{\\frac{\\pi}{4}} \\frac{4\\sin\\theta}{\\cos\\theta}(2\\sin\\theta\\cos\\theta)\\,d\\theta = 8\\int_0^{\\frac{\\pi}{4}} \\sin^2\\theta\\,d\\theta = 4\\int_0^{\\frac{\\pi}{4}} (1 - \\cos 2\\theta)\\,d\\theta = 4\\left[\\theta - \\frac{1}{2}\\sin 2\\theta\\right]_0^{\\frac{\\pi}{4}} = \\pi - 2$.`
    },
    {
      id: "DHS-2025-P2-Q2b",
      skillId: "5.4.1",
      source: "DHS Prelim 2025 P2 Q2(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Use the substitution $t = e^x$ to find the exact value of $$\\int_0^1 e^{2x}\\tan^{-1}(e^x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact expression in e, tan⁻¹e, and π",
          hint: "Transforms to ∫₁ᵉ t tan⁻¹t dt; integrate by parts with u = tan⁻¹t, dv/dt = t",
          symbols: ["tan^(-1)", "π", "e", "^2"],
          accepted: ["((e^2+1)/2)tan^(-1)(e)-e/2-π/4+1/2", "(1/2)(e^2+1)tan^(-1)(e)-e/2-π/4+1/2", "(e^2+1)tan^(-1)(e)/2-e/2-pi/4+1/2", "((e^2+1)/2)arctan(e)-e/2-π/4+1/2"],
          traps: []
        }
      ],
      solutionHtml: `With $t = e^x$, limits become $t = 1$ to $t = e$, giving $\\int_1^e t\\tan^{-1} t\\,dt = \\left[\\frac{1}{2}(t^2 + 1)\\tan^{-1} t - \\frac{1}{2}t\\right]_1^e = \\frac{1}{2}(e^2 + 1)\\tan^{-1} e - \\frac{e}{2} - \\frac{\\pi}{4} + \\frac{1}{2}$.`
    },
    {
      id: "HCI-2024-P1-Q5b",
      skillId: "5.4.1",
      source: "HCI Prelim 2024 P1 Q5(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `By using the substitution $x = \\sec\\theta$ ($0 < \\theta < \\frac{\\pi}{2}$), find the exact value of $$\\int_{\\sqrt{2}}^2 \\frac{1}{\\sqrt{x^2 - 1}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact logarithmic expression",
          hint: "Transforms to ∫ sec θ dθ from π/4 to π/3",
          symbols: ["ln(", "√", "+"],
          accepted: ["ln((2+√3)/(√2+1))", "ln((2+sqrt(3))/(sqrt(2)+1))", "ln(2+√3)-ln(√2+1)", "ln(2+sqrt(3))-ln(sqrt(2)+1)"],
          traps: []
        }
      ],
      solutionHtml: `When $x = \\sqrt{2}, \\theta = \\frac{\\pi}{4}$; when $x = 2, \\theta = \\frac{\\pi}{3}$. The integral becomes $\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}} \\sec\\theta\\,d\\theta = [\\ln|\\sec\\theta + \\tan\\theta|]_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}} = \\ln(2 + \\sqrt{3}) - \\ln(\\sqrt{2} + 1) = \\ln\\left(\\frac{2 + \\sqrt{3}}{\\sqrt{2} + 1}\\right)$.`
    },

    // =========================================================================
    // SKILL 5.4.2: MODULUS & PIECEWISE DEFINITE INTEGRALS
    // =========================================================================
    {
      id: "ASRJC-2025-Promo-Q1b",
      skillId: "5.4.2",
      source: "ASRJC Promo 2025 Q1(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact value of $$\\int_0^3 |x^2 - x|\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Split at x = 1: on [0, 1], |x² - x| = x - x²; on [1, 3], |x² - x| = x² - x",
          symbols: [],
          accepted: ["29/6"],
          traps: [
            {
              match: ["9/2", "4.5"],
              msg: "Modulus Trap: Integrating $x^2 - x$ directly from $0$ to $3$ gives $\\frac{9}{2}$ because the negative area on $(0, 1)$ cancels out! Split at $x = 1$: $\\int_0^1 (x - x^2)\\,dx + \\int_1^3 (x^2 - x)\\,dx = \\frac{1}{6} + \\frac{14}{3} = \\frac{29}{6}$."
            }
          ]
        }
      ],
      solutionHtml: `Since $x^2 - x \\le 0$ on $[0, 1]$ and $x^2 - x \\ge 0$ on $[1, 3]$, $\\int_0^3 |x^2 - x|\\,dx = \\int_0^1 (x - x^2)\\,dx + \\int_1^3 (x^2 - x)\\,dx = \\left[\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^1 + \\left[\\frac{x^3}{3} - \\frac{x^2}{2}\\right]_1^3 = \\frac{1}{6} + \\frac{14}{3} = \\frac{29}{6}$.`
    },
    {
      id: "EJC-2025-P1-Q10a",
      skillId: "5.4.2",
      source: "EJC Prelim 2025 P1 Q10(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact value of $$\\int_0^4 e^{|x - 1|}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact expression in e",
          hint: "Split at x = 1: ∫₀¹ e^(1 - x) dx + ∫₁⁴ e^(x - 1) dx",
          symbols: ["e^3", "e", "-"],
          accepted: ["e^3+e-2", "e+e^3-2"],
          traps: []
        }
      ],
      solutionHtml: `$\\int_0^4 e^{|x - 1|}\\,dx = \\int_0^1 e^{1 - x}\\,dx + \\int_1^4 e^{x - 1}\\,dx = [-e^{1 - x}]_0^1 + [e^{x - 1}]_1^4 = (-1 + e) + (e^3 - 1) = e^3 + e - 2$.`
    },
    {
      id: "ASRJC-2025-P2-Q5b",
      skillId: "5.4.2",
      source: "ASRJC Prelim 2025 P2 Q5(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $f(x) = e^x - 2$, find the exact value of $$\\int_0^{\\ln 3} |f(x)|\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact expression in ln 2 and ln 3",
          hint: "f(x) = 0 at x = ln 2; split at ln 2",
          symbols: ["ln"],
          accepted: ["4ln2-2ln3", "4ln(2)-2ln(3)", "ln(16/9)"],
          traps: []
        }
      ],
      solutionHtml: `Since $e^x - 2 = 0 \\Rightarrow x = \\ln 2$, we split: $\\int_0^{\\ln 2} (2 - e^x)\\,dx + \\int_{\\ln 2}^{\\ln 3} (e^x - 2)\\,dx = [2x - e^x]_0^{\\ln 2} + [e^x - 2x]_{\\ln 2}^{\\ln 3} = (2\\ln 2 - 1) + (1 - 2\\ln 3 + 2\\ln 2) = 4\\ln 2 - 2\\ln 3$.`
    },
    {
      id: "JPJC-2023-P1-Q10iii",
      skillId: "5.4.2",
      source: "JPJC Prelim 2023 P1 Q10(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Without using a calculator, find the exact value of $$\\int_0^{\\frac{\\pi}{2}} |\\sin 2x - \\cos x|\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Solve sin 2x = cos x on [0, π/2] to find the split point x = π/6",
          symbols: [],
          accepted: ["1/2", "0.5"],
          traps: []
        }
      ],
      solutionHtml: `On $[0, \\frac{\\pi}{2}]$, $\\sin 2x - \\cos x = \\cos x(2\\sin x - 1) = 0 \\Rightarrow x = \\frac{\\pi}{6}$ or $\\frac{\\pi}{2}$. Splitting at $x = \\frac{\\pi}{6}$: $\\int_0^{\\frac{\\pi}{6}} (\\cos x - \\sin 2x)\\,dx + \\int_{\\frac{\\pi}{6}}^{\\frac{\\pi}{2}} (\\sin 2x - \\cos x)\\,dx = \\left(\\frac{1}{2} - \\frac{1}{4}\\right) + \\left(\\frac{3}{4} - \\frac{1}{2}\\right) = \\frac{1}{2}$.`
    },
    {
      id: "HCI-2025-P1-Q9b",
      skillId: "5.4.2",
      source: "HCI Prelim 2025 P1 Q9(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $\\int (2x - 1)\\cos x\\,dx = (2x - 1)\\sin x + 2\\cos x + C$, find the exact value of $$\\int_0^{\\frac{\\pi}{2}} |2x - 1|\\cos x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact expression in π and cos(0.5)",
          hint: "Split at x = 0.5 (note cos x ≥ 0 on [0, π/2])",
          symbols: ["π", "cos("],
          accepted: ["π+1-4cos(0.5)", "pi+1-4cos(1/2)", "π+1-4cos(1/2)", "1+π-4cos(0.5)"],
          traps: []
        }
      ],
      solutionHtml: `On $[0, \\frac{\\pi}{2}]$, $\\cos x \\ge 0$, so the sign depends only on $2x - 1$ (root at $x = 0.5$). Evaluating $-[(2x - 1)\\sin x + 2\\cos x]_0^{0.5} + [(2x - 1)\\sin x + 2\\cos x]_{0.5}^{\\frac{\\pi}{2}} = (-2\\cos 0.5 + 2) + (\\pi - 1 - 2\\cos 0.5) = \\pi + 1 - 4\\cos(0.5)$.`
    },
    {
      id: "HCI-2023-P1-Q4",
      skillId: "5.4.2",
      source: "HCI Prelim 2023 P1 Q4",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Without using a calculator, find the exact value of $$\\int_{-2}^2 \\frac{|x - 2|}{x^2 - 2x + 4}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact expression in ln 3 and π",
          hint: "For -2 ≤ x ≤ 2, x - 2 ≤ 0 so |x - 2| = 2 - x",
          symbols: ["ln", "π", "√"],
          accepted: ["(1/2)ln3+π/(2√3)", "0.5ln(3)+π/(2√3)", "(1/2)ln3+√3π/6", "0.5ln3+pi/(2sqrt(3))"],
          traps: []
        }
      ],
      solutionHtml: `Since $x \\le 2$ across $[-2, 2]$, $|x - 2| = 2 - x = -\\frac{1}{2}(2x - 2) + 1$. Integrating $\\int_{-2}^2 \\left(-\\frac{1}{2}\\cdot\\frac{2x - 2}{x^2 - 2x + 4} + \\frac{1}{(x - 1)^2 + 3}\\right)\\,dx = \\left[-\\frac{1}{2}\\ln(x^2 - 2x + 4) + \\frac{1}{\\sqrt{3}}\\tan^{-1}\\left(\\frac{x - 1}{\\sqrt{3}}\\right)\\right]_{-2}^2 = \\frac{1}{2}\\ln 3 + \\frac{\\pi}{2\\sqrt{3}}$.`
    },
    {
      id: "RI-2023-P1-Q8c",
      skillId: "5.4.2",
      source: "RI Prelim 2023 P1 Q8(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The periodic function $f$ is defined by<br>$$f(x) = \\begin{cases} \\tan^{-1} x, & \\text{for } -1 \\le x \\le 1, \\\\ \\frac{e^x}{(1 - e^x)^3}, & \\text{for } 1 < x < 2, \\end{cases}$$<br>and $f(x) = f(x + 3)$ for all real $x$. Find the exact value of $$\\int_{-2}^2 |f(x)|\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact expression in π, ln 2, and e",
          hint: "On [-2, -1), f(x) = f(x + 3) < 0; on [-1, 1], |tan⁻¹x| is even; on (1, 2), f(x) < 0",
          symbols: ["π", "ln", "e"],
          accepted: ["π/2-ln2-(1-e^2)^(-2)+(1-e)^(-2)", "pi/2-ln(2)-1/(1-e^2)^2+1/(1-e)^2", "π/2-ln2-1/(1-e^2)^2+1/(1-e)^2"],
          traps: []
        }
      ],
      solutionHtml: `Splitting $[-2, 2]$ into $[-2, -1) \\cup [-1, 1] \\cup (1, 2)$: by periodicity, $\\int_{-2}^{-1} |f(x)|\\,dx = \\int_1^2 |f(x)|\\,dx$. On $(1, 2)$, $1 - e^x < 0$, so $\\int_1^2 \\frac{-e^x}{(1 - e^x)^3}\\,dx = \\left[-\\frac{1}{2(1 - e^x)^2}\\right]_1^2 = \\frac{1}{2}[(1 - e)^ {-2} - (1 - e^2)^{-2}]$. Doubling this and adding $2\\int_0^1 \\tan^{-1} x\\,dx = \\frac{\\pi}{2} - \\ln 2$ gives $\\frac{\\pi}{2} - \\ln 2 - (1 - e^2)^{-2} + (1 - e)^{-2}$.`
    },

    // =========================================================================
    // SKILL 5.4.3: AREA UNDER CURVES & BETWEEN TWO CURVES
    // =========================================================================
    {
      id: "VJC-2024-P1-Q9a",
      skillId: "5.4.3",
      source: "VJC Prelim 2024 P1 Q9(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact area of the finite region bounded by the graphs of $y = 2x^2 + 3$ and $y = -2x + 7$.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact number",
          hint: "Find intersections (-2, 11) and (1, 5), then integrate top minus bottom",
          symbols: [],
          accepted: ["9"],
          traps: []
        }
      ],
      solutionHtml: `Solving $2x^2 + 3 = -2x + 7 \\Rightarrow (x + 2)(x - 1) = 0 \\Rightarrow x = -2, 1$. Area $= \\int_{-2}^1 [(-2x + 7) - (2x^2 + 3)]\\,dx = \\left[-\\frac{2}{3}x^3 - x^2 + 4x\\right]_{-2}^1 = 9$.`
    },
    {
      id: "YIJC-2023-P1-Q6a",
      skillId: "5.4.3",
      source: "YIJC Prelim 2023 P1 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The region $R$ is bounded by the two curves $y = 1 + \\cos 2x$ and $y = 1 + \\cos^2 x$, for $0 \\le x \\le \\pi$. Find the exact area of region $R$.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact value in terms of π",
          hint: "Intersections are at x = 0, π/2, π; split at x = π/2",
          symbols: ["π"],
          accepted: ["π/2", "pi/2", "0.5π", "0.5pi"],
          traps: [
            {
              match: ["0"],
              msg: "Curve Crossing Trap: The two curves cross at $x = \\frac{\\pi}{2}$! On $(0, \\frac{\\pi}{2})$, $1 + \\cos^2 x > 1 + \\cos 2x$, whereas on $(\\frac{\\pi}{2}, \\pi)$, $1 + \\cos 2x > 1 + \\cos^2 x$."
            }
          ]
        }
      ],
      solutionHtml: `Since $\\cos 2x - \\cos^2 x = \\cos^2 x - 1 = -\\sin^2 x \\le 0$, $1 + \\cos^2 x \\ge 1 + \\cos 2x$ everywhere on $[0, \\pi]$! Thus Area $= \\int_0^{\\pi} [(1 + \\cos^2 x) - (1 + \\cos 2x)]\\,dx = \\int_0^{\\pi} \\sin^2 x\\,dx = \\frac{\\pi}{2}$.`
    },
    {
      id: "TJC-2025-P1-Q10b",
      skillId: "5.4.3",
      source: "TJC Prelim 2025 P1 Q10(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The finite region $R$ is bounded by the curve $y = \\cos^{-1}(x - 3)$ (for $2 \\le x \\le 4$), the line $y = \\pi$, and the $x$- and $y$-axes. Find the exact area of $R$.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact value in terms of π",
          hint: "Use horizontal strips ∫₀^π (3 + cos y) dy or symmetry of cos⁻¹(x - 3)",
          symbols: ["π"],
          accepted: ["3π", "3pi"],
          traps: []
        }
      ],
      solutionHtml: `Expressing $x$ in terms of $y$: $x = 3 + \\cos y$ for $0 \\le y \\le \\pi$. Integrating with respect to $y$ gives Area $= \\int_0^{\\pi} (3 + \\cos y)\\,dy = [3y + \\sin y]_0^{\\pi} = 3\\pi$.`
    },
    {
      id: "MI-2025-P1-Q10ii",
      skillId: "5.4.3",
      source: "MI Prelim 2025 P1 Q10(ii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The region $R$ is bounded by the curves $y = \\frac{1}{1 + 4x^2}$ and $y = \\frac{x^2}{5}$, which intersect at $\\left(-1, \\frac{1}{5}\\right)$ and $\\left(1, \\frac{1}{5}\\right)$. Find the exact area of $R$.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact expression in tan⁻¹(2)",
          hint: "Use symmetry about the y-axis: 2 ∫₀¹ [1/(1 + 4x²) - x²/5] dx",
          symbols: ["tan^(-1)(", ")"],
          accepted: ["tan^(-1)(2)-2/15", "arctan(2)-2/15", "tan^(-1)2-2/15"],
          traps: []
        }
      ],
      solutionHtml: `By symmetry about the $y$-axis, Area $= 2\\int_0^1 \\left(\\frac{1}{1 + 4x^2} - \\frac{x^2}{5}\\right)\\,dx = 2\\left[\\frac{1}{2}\\tan^{-1}(2x) - \\frac{x^3}{15}\\right]_0^1 = \\tan^{-1}(2) - \\frac{2}{15}$.`
    },
    {
      id: "VJC-2023-P1-Q1",
      skillId: "5.4.3",
      source: "VJC Prelim 2023 P1 Q1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `For $x \\ge 1$, the curve $y = x^2 \\ln x$ and the line $y = -x + 2 + 4\\ln 2$ meet at $P(2, 4\\ln 2)$. Find the exact area of the region bounded by the curve, the line, and the $x$-axis.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact expression in ln 2 and (ln 2)²",
          hint: "Split at x = 2: ∫₁² x² ln x dx + triangle from x = 2 to x = 2 + 4 ln 2",
          symbols: ["ln", "^2"],
          accepted: ["-7/9+(8/3)ln2+8(ln2)^2", "8(ln2)^2+(8/3)ln2-7/9", "-7/9+(8/3)ln(2)+8(ln(2))^2"],
          traps: []
        }
      ],
      solutionHtml: `The line meets the $x$-axis at $x = 2 + 4\\ln 2$. Thus Area $= \\int_1^2 x^2\\ln x\\,dx + \\frac{1}{2}(4\\ln 2)(4\\ln 2) = \\left[\\frac{1}{3}x^3\\ln x - \\frac{1}{9}x^3\\right]_1^2 + 8(\\ln 2)^2 = -\\frac{7}{9} + \\frac{8}{3}\\ln 2 + 8(\\ln 2)^2$.`
    },
    {
      id: "RI-2025-P1-Q10bii",
      skillId: "5.4.3",
      source: "RI Prelim 2025 P1 Q10(b)(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The region $R$ is bounded by the curve $y = 2 - \\frac{x}{\\sqrt{2x - 1}}$ and the lines $x = 1$ and $x = 3$. Using the substitution $u = \\sqrt{2x - 1}$, find the exact area of $R$.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact surd fraction",
          hint: "On [1, 3], 2 - x/√(2x - 1) > 0; u goes from 1 to √5",
          symbols: ["√", "(", ")"],
          accepted: ["(11-4√5)/3", "(11-4sqrt(5))/3", "11/3-(4/3)√5"],
          traps: []
        }
      ],
      solutionHtml: `Area $= \\int_1^3 \\left(2 - \\frac{x}{\\sqrt{2x - 1}}\\right)\\,dx = 4 - \\int_1^{\\sqrt{5}} \\frac{u^2 + 1}{2}\\,du = 4 - \\left[\\frac{u^3}{6} + \\frac{u}{2}\\right]_1^{\\sqrt{5}} = 4 - \\left(\\frac{5\\sqrt{5}}{6} + \\frac{\\sqrt{5}}{2} - \\frac{2}{3}\\right) = \\frac{11 - 4\\sqrt{5}}{3}$.`
    },

    // =========================================================================
    // SKILL 5.4.4: PARAMETRIC AREAS, VOLUMES OF REVOLUTION & RIEMANN SUMS
    // =========================================================================
    {
      id: "ACJC-2025-P1-Q4",
      skillId: "5.4.4",
      source: "ACJC Prelim 2025 P1 Q4",
      tier: 1,
      ao: "AO1",
      promptHtml: `The region $R$ is bounded by the curve $y = x\\ln x$, the lines $x = e$, $x = e^2$, and the $x$-axis. Find the exact volume of the solid formed when $R$ is rotated about the $x$-axis by $2\\pi$ radians.`,
      parts: [
        {
          id: "p1",
          label: "Exact volume =",
          type: "text",
          placeholder: "Enter exact expression in π and e",
          hint: "V = π ∫_e^(e²) x² (ln x)² dx; integrate by parts twice",
          symbols: ["π", "e^3", "e^6", "(", ")"],
          accepted: ["(πe^3/27)(26e^3-5)", "(pi*e^3/27)(26e^3-5)", "(26πe^6-5πe^3)/27", "(26pi*e^6-5pi*e^3)/27"],
          traps: []
        }
      ],
      solutionHtml: `$V = \\pi\\int_e^{e^2} x^2(\\ln x)^2\\,dx$. Integrating by parts twice gives $\\pi\\left[\\frac{1}{3}x^3(\\ln x)^2 - \\frac{2}{9}x^3\\ln x + \\frac{2}{27}x^3\\right]_e^{e^2} = \\pi\\left[e^6\\left(\\frac{4}{3} - \\frac{4}{9} + \\frac{2}{27}\\right) - e^3\\left(\\frac{1}{3} - \\frac{2}{9} + \\frac{2}{27}\\right)\\right] = \\frac{\\pi e^3}{27}(26e^3 - 5)$.`
    },
    {
      id: "RVHS-2024-P2-Q1b",
      skillId: "5.4.4",
      source: "RVHS Prelim 2024 P2 Q1(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The region $A$ is bounded by the curve $y = \\frac{1}{2}\\sqrt{\\ln x}$, the $x$-axis, and the line $x = 5$. Find the exact volume when $A$ is rotated $2\\pi$ radians about the $x$-axis.`,
      parts: [
        {
          id: "p1",
          label: "Exact volume =",
          type: "text",
          placeholder: "Enter exact expression in π and ln 5",
          hint: "Curve meets x-axis at x = 1; V = π ∫₁⁵ (1/4) ln x dx",
          symbols: ["π", "ln", "(", ")"],
          accepted: ["(π/4)(5ln5-4)", "(pi/4)(5ln(5)-4)", "(5πln5-4π)/4"],
          traps: []
        }
      ],
      solutionHtml: `$y = 0 \\Rightarrow x = 1$. Thus $V = \\pi\\int_1^5 \\frac{1}{4}\\ln x\\,dx = \\frac{\\pi}{4}[x\\ln x - x]_1^5 = \\frac{\\pi}{4}(5\\ln 5 - 4)$.`
    },
    {
      id: "NJC-2024-P2-Q4b",
      skillId: "5.4.4",
      source: "NJC Prelim 2024 P2 Q4(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Region $A$ is bounded by $y = \\ln(2x)$, $y = h$ ($h > 0$), the $x$-axis, and the $y$-axis, while region $B$ is bounded by $y = \\ln(2x)$, $x = \\frac{e}{2}$, and $y = h$. Given that the volumes generated when $A$ and $B$ are rotated completely about the $y$-axis are equal, find the exact value of $h$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $h =$",
          type: "text",
          placeholder: "Enter exact expression in e",
          hint: "Equal y-axis volumes implies ∫₀¹ (e/2)² dy = ∫₀¹ (e^y / 2)² dy",
          symbols: ["e^2", "e^(-2)", "(", ")"],
          accepted: ["(e^2+1)/(2e^2)", "1/2+(1/2)e^(-2)", "0.5+0.5e^(-2)", "1/2+1/(2e^2)"],
          traps: []
        }
      ],
      solutionHtml: `Since $x = \\frac{1}{2}e^y$ and at $x = \\frac{e}{2}, y = 1$, equating the volumes of $A$ and $B$ about the $y$-axis gives $\\pi\\int_0^h \\left(\\frac{1}{2}e^y\\right)^2\\,dy = \\pi\\int_h^1 \\left[\\left(\\frac{e}{2}\\right)^2 - \\left(\\frac{1}{2}e^y\\right)^2\\right]\\,dy \\Rightarrow \\int_0^1 \\frac{1}{4}e^{2y}\\,dy = \\frac{e^2}{4}(1 - h) \\Rightarrow \\frac{1}{8}(e^2 - 1) = \\frac{e^2}{4}(1 - h) \\Rightarrow h = \\frac{e^2 + 1}{2e^2}$.`
    },
    {
      id: "TJC-2023-P1-Q9d",
      skillId: "5.4.4",
      source: "TJC Prelim 2023 P1 Q9(d)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The finite region $R$ is bounded by the curve $y = \\frac{4}{x^2 + 4}$, the $x$-axis, and the lines $x = -2$ and $x = 2$. Find the exact volume of the solid formed when $R$ is rotated $\\pi$ radians about the $y$-axis.`,
      parts: [
        {
          id: "p1",
          label: "Exact volume =",
          type: "text",
          placeholder: "Enter exact expression in π and ln 2",
          hint: "By symmetry, rotating R by π radians about the y-axis is equivalent to rotating the right half (0 ≤ x ≤ 2) by 2π radians",
          symbols: ["π", "ln"],
          accepted: ["4πln2", "4pi*ln(2)", "4πln(2)"],
          traps: [
            {
              match: ["2πln2", "2pi*ln(2)"],
              msg: "Angle / Symmetry Trap: Rotating the symmetric region $[-2, 2]$ by $\\pi$ radians sweeps out the entire solid once (same as rotating $[0, 2]$ by $2\\pi$ radians)! At $x = 2, y = \\frac{1}{2}$, so $V = \\pi(2^2)(\\frac{1}{2}) + \\pi\\int_{1/2}^1 \\left(\\frac{4}{y} - 4\\right)\\,dy = 2\\pi + \\pi(4\\ln 2 - 2) = 4\\pi\\ln 2$."
            }
          ]
        }
      ],
      solutionHtml: `Rotating $[-2, 2]$ by $\\pi$ radians equals rotating $[0, 2]$ by $2\\pi$ radians. Splitting at $y = \\frac{1}{2}$ (where $x = 2$): $V = \\pi(2)^2\\left(\\frac{1}{2}\\right) + \\pi\\int_{\\frac{1}{2}}^1 \\left(\\frac{4}{y} - 4\\right)\\,dy = 2\\pi + \\pi[4\\ln y - 4y]_{\\frac{1}{2}}^1 = 4\\pi\\ln 2$.`
    },
    {
      id: "ACJC-2023-P1-Q8ii",
      skillId: "5.4.4",
      source: "ACJC Prelim 2023 P1 Q8(ii)",
      tier: 2,
      ao: "AO2",
      promptHtml: `The curve $C$ has parametric equations $x = t - \\sin t$, $y = \\sin^2 t$ for $0 \\le t \\le \\pi$. The point $A\\left(\\frac{\\pi}{2} - 1, 1\\right)$ corresponds to $t = \\frac{\\pi}{2}$, and line $l$ joins the origin $O$ to $A$. Find the exact area of the finite region $R$ bounded by $C$ and $l$.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Area under C from t = 0 to π/2 minus area of triangle OAB",
          symbols: [],
          accepted: ["1/6"],
          traps: []
        }
      ],
      solutionHtml: `Area under $C$ from $t = 0$ to $\\frac{\\pi}{2}$ is $\\int_0^{\\frac{\\pi}{2}} \\sin^2 t (1 - \\cos t)\\,dt = \\left[\\frac{t}{2} - \\frac{\\sin 2t}{4} - \\frac{\\sin^3 t}{3}\\right]_0^{\\frac{\\pi}{2}} = \\frac{\\pi}{4} - \\frac{1}{3}$. Subtracting the triangle $\\frac{1}{2}\\left(\\frac{\\pi}{2} - 1\\right)(1) = \\frac{\\pi}{4} - \\frac{1}{2}$ gives $\\frac{1}{6}$.`
    },
    {
      id: "NYJC-2025-P2-Q3b",
      skillId: "5.4.4",
      source: "NYJC Prelim 2025 P2 Q3(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Evaluate the Riemann sum limit $$\\lim_{n \\to \\infty} \\sum_{k=1}^n \\ln\\left(1 + \\frac{2k}{n}\\right)\\frac{2}{n}$$ exactly.`,
      parts: [
        {
          id: "p1",
          label: "Exact limit =",
          type: "text",
          placeholder: "Enter exact expression in ln 3",
          hint: "Recognize this right-endpoint Riemann sum as ∫₁³ ln x dx",
          symbols: ["ln"],
          accepted: ["3ln3-2", "3ln(3)-2", "ln(27)-2"],
          traps: []
        }
      ],
      solutionHtml: `Subdividing $[1, 3]$ into $n$ strips of width $\\frac{2}{n}$ with right endpoints $x_k = 1 + \\frac{2k}{n}$, the limit equals $\\int_1^3 \\ln x\\,dx = [x\\ln x - x]_1^3 = (3\\ln 3 - 3) - (0 - 1) = 3\\ln 3 - 2$.`
    },
    {
      id: "TMJC-2023-P1-Q8c",
      skillId: "5.4.4",
      source: "TMJC Prelim 2023 P1 Q8(c)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The region under $y = x^{\\frac{3}{2}}$ on $[1, 6]$ is split into $n$ strips of width $\\frac{5}{n}$ to form an upper cylindrical disc approximation $V = \\frac{5\\pi}{n}\\sum_{r=1}^n \\left(1 + \\frac{5r}{n}\\right)^3$. Find $\\lim_{n \\to \\infty} V$ in exact form.`,
      parts: [
        {
          id: "p1",
          label: "Exact limit =",
          type: "text",
          placeholder: "Enter exact expression in π",
          hint: "As n → ∞, V converges to π ∫₁⁶ x³ dx",
          symbols: ["π"],
          accepted: ["1295π/4", "(1295/4)π", "323.75π", "1295pi/4"],
          traps: []
        }
      ],
      solutionHtml: `As $n \\to \\infty$, the upper Riemann sum converges to the exact volume of revolution $\\pi\\int_1^6 (x^{\\frac{3}{2}})^2\\,dx = \\pi\\int_1^6 x^3\\,dx = \\pi\\left[\\frac{x^4}{4}\\right]_1^6 = \\frac{1295\\pi}{4}$.`
    },
    {
      id: "RVHS-2023-P2-Q5ii",
      skillId: "5.4.4",
      source: "RVHS Prelim 2023 P2 Q5(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The region $R$ is bounded by the curve $y = x\\sqrt{x + 1}$, the line $y = \\sqrt{2}$, and the line $x = -1$. Find the exact volume of the solid obtained when $R$ is rotated through $2\\pi$ radians about the line $y = \\sqrt{2}$.`,
      parts: [
        {
          id: "p1",
          label: "Exact volume =",
          type: "text",
          placeholder: "Enter exact expression in π",
          hint: "Intersection at x = 1; radius about y = √2 is √2 - x√(x + 1)",
          symbols: ["π"],
          accepted: ["18π/5", "(18/5)π", "3.6π", "18pi/5"],
          traps: []
        }
      ],
      solutionHtml: `Solving $x\\sqrt{x + 1} = \\sqrt{2}$ gives $x = 1$. Rotating about $y = \\sqrt{2}$ gives $V = \\pi\\int_{-1}^1 (\\sqrt{2} - x\\sqrt{x + 1})^2\\,dx = \\pi\\int_{-1}^1 [2 - 2\\sqrt{2}x\\sqrt{x + 1} + x^2(x + 1)]\\,dx = \\pi\\left[4 - 2\\sqrt{2}\\left(\\frac{4\\sqrt{2}}{15}\\right) + \\frac{2}{3}\\right] = \\frac{18\\pi}{5}$.`
    }
  ]
};
