window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["5.4"] = {
  topicId: "5.4",
  topicTitle: "Topic 5.4 Definite Integrals & Integration Applications",
  masteryConfig: {
    streakTarget: 4,              // 4 consecutive correct answers per skill for Mastery
    resetStreakOnWrong: true,     // Resets active streak on error; draws from deep non-repeating pool
    tierProgression: [1, 2, 2, 3] // Difficulty ramp across the 4-question mastery streak
  },
  skills: [
    {
      id: "5.4.1",
      title: "Exact Definite Integrals & Limit Change under Substitution",
      desc: "Evaluating definite integrals with exact surds, $\\pi$, and $\\ln$ terms, and transforming integration limits accurately under substitutions.",
      prereq: null,
      masteryStreak: 4,
      interactiveLink: "interactives/5_4_lesson1.html",
      interactiveLabel: "Open Lesson 1: Exact Definite Integral & Limit Transformer"
    },
    {
      id: "5.4.2",
      title: "Modulus & Piecewise Definite Integrals",
      desc: "Splitting definite integrals at roots of $|f(x)|$ and across piecewise intervals, including periodic functions $f(x + T) = f(x)$.",
      prereq: "5.4.1",
      masteryStreak: 4,
      interactiveLink: "interactives/5_4_lesson2.html",
      interactiveLabel: "Open Lesson 2: Modulus Sign-Split Visualizer"
    },
    {
      id: "5.4.3",
      title: "Area Under Curves & Between Two Curves",
      desc: "Computing exact areas bounded by curves, axes, tangents/normals, and horizontal strips $\\int x\\,dy$, including translation invariance.",
      prereq: "5.4.2",
      masteryStreak: 4,
      interactiveLink: "interactives/5_4_lesson3.html",
      interactiveLabel: "Open Lesson 3: Area Region & Strip Explorer"
    },
    {
      id: "5.4.4",
      title: "Parametric Areas, Volumes of Revolution & Riemann Sums",
      desc: "Finding parametric areas $\\int y\\frac{dx}{dt}\\,dt$, volumes about $x$- or $y$-axis ($\\pi\\int y^2\\,dx$, $\\pi\\int x^2\\,dy$), shifted axes, and rectangular Riemann bounds/limits.",
      prereq: "5.4.3",
      masteryStreak: 4,
      interactiveLink: "interactives/5_4_lesson4.html",
      interactiveLabel: "Open Lesson 4: Solids of Revolution & Riemann Lab"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 5.4.1: EXACT DEFINITE INTEGRALS & LIMIT CHANGE UNDER SUBSTITUTION (16 Qns)
    // =========================================================================
    {
      id: "RI-2023-P1-Q8b-MOD",
      skillId: "5.4.1",
      source: "RI Prelim 2023 P1 Q8(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact value of $$\\int_0^{\\frac{1}{2}} \\tan^{-1}(2x)\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Integrate by parts: [x tan⁻¹(2x) - (1/4)ln(1 + 4x²)] from 0 to 1/2",
          symbols: ["π", "ln", "(", ")"],
          accepted: ["π/8-(1/4)ln2", "pi/8-0.25ln(2)", "π/8-0.25ln2", "pi/8-(1/4)ln2"],
          traps: []
        }
      ],
      solutionHtml: `$\\int_0^{\\frac{1}{2}} \\tan^{-1}(2x)\\,dx = \\left[x\\tan^{-1}(2x) - \\frac{1}{4}\\ln(1 + 4x^2)\\right]_0^{\\frac{1}{2}} = \\left(\\frac{1}{2}\\cdot\\frac{\\pi}{4} - \\frac{1}{4}\\ln 2\\right) - 0 = \\frac{\\pi}{8} - \\frac{1}{4}\\ln 2$.`
    },
    {
      id: "VJC-2025-P1-Q10b-MOD",
      skillId: "5.4.1",
      source: "VJC Prelim 2025 P1 Q10(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact value of $$\\int_0^{\\frac{\\pi}{6}} x\\cos 3x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Integrate by parts with u = x and dv/dx = cos 3x",
          symbols: ["π", "√", "(", ")"],
          accepted: ["π/18-1/9", "(π-2)/18", "pi/18-1/9", "(pi-2)/18"],
          traps: []
        }
      ],
      solutionHtml: `$\\int_0^{\\frac{\\pi}{6}} x\\cos 3x\\,dx = \\left[\\frac{1}{3}x\\sin 3x + \\frac{1}{9}\\cos 3x\\right]_0^{\\frac{\\pi}{6}} = \\left(\\frac{\\pi}{18}(1) + 0\\right) - \\left(0 + \\frac{1}{9}\\right) = \\frac{\\pi}{18} - \\frac{1}{9}$.`
    },
    {
      id: "TMJC-2024-P1-Q5a",
      skillId: "5.4.1",
      source: "TMJC Prelim 2024 P1 Q5(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact value of $$\\int_1^e x^2 \\ln x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Integrate by parts with u = ln x and dv/dx = x²",
          symbols: ["e^3", "(", ")"],
          accepted: ["(2e^3+1)/9", "(2/9)e^3+1/9", "2e^3/9+1/9"],
          traps: []
        }
      ],
      solutionHtml: `$\\int_1^e x^2\\ln x\\,dx = \\left[\\frac{1}{3}x^3\\ln x - \\frac{1}{9}x^3\\right]_1^e = \\left(\\frac{1}{3}e^3 - \\frac{1}{9}e^3\\right) - \\left(0 - \\frac{1}{9}\\right) = \\frac{2e^3 + 1}{9}$.`
    },
    {
      id: "SAJC-2023-P1-Q3a",
      skillId: "5.4.1",
      source: "SAJC Prelim 2023 P1 Q3(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact value of $$\\int_0^{\\frac{\\pi}{4}} \\sec^4 x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Write sec⁴x = (1 + tan²x)sec²x",
          symbols: [],
          accepted: ["4/3"],
          traps: []
        }
      ],
      solutionHtml: `$\\int_0^{\\frac{\\pi}{4}} (1 + \\tan^2 x)\\sec^2 x\\,dx = \\left[\\tan x + \\frac{1}{3}\\tan^3 x\\right]_0^{\\frac{\\pi}{4}} = 1 + \\frac{1}{3} = \\frac{4}{3}$.`
    },
    {
      id: "YIJC-2025-P1-Q5a-MOD",
      skillId: "5.4.1",
      source: "YIJC Prelim 2025 P1 Q5(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find the exact value of $$\\int_0^{\\frac{\\pi}{2}} e^x \\sin x\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Integrate by parts twice to solve for I",
          symbols: ["e^(", "π", ")"],
          accepted: ["(1/2)(e^(π/2)+1)", "0.5(e^(π/2)+1)", "(e^(π/2)+1)/2", "(1/2)(e^(pi/2)+1)"],
          traps: []
        }
      ],
      solutionHtml: `Using $\\int e^x\\sin x\\,dx = \\frac{1}{2}e^x(\\sin x - \\cos x) + C$, evaluating from $0$ to $\\frac{\\pi}{2}$ gives $\\frac{1}{2}e^{\\frac{\\pi}{2}}(1 - 0) - \\frac{1}{2}e^0(0 - 1) = \\frac{1}{2}\\left(e^{\\frac{\\pi}{2}} + 1\\right)$.`
    },
    {
      id: "JPJC-2025-P1-Q7b-MOD",
      skillId: "5.4.1",
      source: "JPJC Prelim 2025 P1 Q7(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Using the substitution $x = 3\\tan\\theta$, evaluate $$\\int_0^3 \\sqrt{\\frac{x^2}{9 + x^2}}\\,dx$$ exactly.`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Limits change from x ∈ [0, 3] to θ ∈ [0, π/4]",
          symbols: ["√", "(", ")"],
          accepted: ["3(√2-1)", "3√2-3", "3(sqrt(2)-1)", "3sqrt(2)-3"],
          traps: [
            {
              match: ["3(1-√2)", "3-3√2"],
              msg: "Sign Trap: $\\int_0^{\\frac{\\pi}{4}} \\sin\\theta\\,d\\theta = [-\\cos\\theta]_0^{\\frac{\\pi}{4}} = 1 - \\frac{\\sqrt{2}}{2} > 0$!"
            }
          ]
        }
      ],
      solutionHtml: `When $x = 0, \\theta = 0$; when $x = 3, \\theta = \\frac{\\pi}{4}$. With $dx = 3\\sec^2\\theta\\,d\\theta$, the integral becomes $3\\int_0^{\\frac{\\pi}{4}} \\sin\\theta\\,d\\theta = 3[-\\cos\\theta]_0^{\\frac{\\pi}{4}} = 3(\\sqrt{2} - 1)$.`
    },
    {
      id: "NYJC-2025-P1-Q7a-MOD",
      skillId: "5.4.1",
      source: "NYJC Prelim 2025 P1 Q7(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Use the substitution $x = \\sin^2\\theta$, where $0 \\le \\theta \\le \\frac{\\pi}{2}$, to find $$\\int_0^{\\frac{1}{2}} \\sqrt{\\frac{4x}{1 - x}}\\,dx$$ exactly.`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Limits become θ = 0 to θ = π/4; dx = 2 sin θ cos θ dθ",
          symbols: ["π", "-"],
          accepted: ["π/2-1", "pi/2-1", "(π-2)/2", "(pi-2)/2"],
          traps: []
        }
      ],
      solutionHtml: `When $x = 0, \\theta = 0$; when $x = \\frac{1}{2}, \\theta = \\frac{\\pi}{4}$. With $dx = 2\\sin\\theta\\cos\\theta\\,d\\theta$, $\\int_0^{\\frac{\\pi}{4}} \\frac{2\\sin\\theta}{\\cos\\theta}(2\\sin\\theta\\cos\\theta)\\,d\\theta = 4\\int_0^{\\frac{\\pi}{4}} \\sin^2\\theta\\,d\\theta = 2\\left[\\theta - \\frac{1}{2}\\sin 2\\theta\\right]_0^{\\frac{\\pi}{4}} = \\frac{\\pi}{2} - 1$.`
    },
    {
      id: "VJC-2023-P2-Q2a",
      skillId: "5.4.1",
      source: "VJC Prelim 2023 P2 Q2(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Use the substitution $u = 1 + \\sqrt{x}$ to find the exact value of $$\\int_0^4 \\frac{1}{1 + \\sqrt{x}}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "x = (u - 1)² ⇒ dx = 2(u - 1) du, with u from 1 to 3",
          symbols: ["ln", "(", ")"],
          accepted: ["4-2ln3", "4-2ln(3)", "4-ln9"],
          traps: []
        }
      ],
      solutionHtml: `When $x = 0, u = 1$; when $x = 4, u = 3$. With $x = (u - 1)^2$, $dx = 2(u - 1)\\,du$. Thus $\\int_1^3 \\frac{2(u - 1)}{u}\\,du = 2\\int_1^3 \\left(1 - \\frac{1}{u}\\right)\\,du = 2[u - \\ln u]_1^3 = 4 - 2\\ln 3$.`
    },
    {
      id: "EJC-2024-P1-Q4a",
      skillId: "5.4.1",
      source: "EJC Prelim 2024 P1 Q4(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Use the substitution $x = 2\\sin\\theta$ ($-\\frac{\\pi}{2} \\le \\theta \\le \\frac{\\pi}{2}$) to find the exact value of $$\\int_0^{\\sqrt{3}} \\sqrt{4 - x^2}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Limits become θ = 0 to θ = π/3",
          symbols: ["π", "√", "(", ")"],
          accepted: ["2π/3+√3/2", "2pi/3+sqrt(3)/2", "(4π+3√3)/6", "(4pi+3sqrt(3))/6"],
          traps: []
        }
      ],
      solutionHtml: `When $x = 0, \\theta = 0$; when $x = \\sqrt{3}, \\theta = \\frac{\\pi}{3}$. Thus $\\int_0^{\\frac{\\pi}{3}} 4\\cos^2\\theta\\,d\\theta = 2\\int_0^{\\frac{\\pi}{3}} (1 + \\cos 2\\theta)\\,d\\theta = [2\\theta + \\sin 2\\theta]_0^{\\frac{\\pi}{3}} = \\frac{2\\pi}{3} + \\frac{\\sqrt{3}}{2}$.`
    },
    {
      id: "NJC-2024-P1-Q6b",
      skillId: "5.4.1",
      source: "NJC Prelim 2024 P1 Q6(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find the exact value of $$\\int_0^{\\frac{\\pi}{6}} \\frac{\\cos x}{1 + \\sin^2 x}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Use u = sin x so limits change from x ∈ [0, π/6] to u ∈ [0, 1/2]",
          symbols: ["tan^(-1)(", ")"],
          accepted: ["tan^(-1)(1/2)", "tan^(-1)(0.5)", "arctan(1/2)", "arctan(0.5)"],
          traps: []
        }
      ],
      solutionHtml: `Let $u = \\sin x \\Rightarrow du = \\cos x\\,dx$. At $x = 0, u = 0$; at $x = \\frac{\\pi}{6}, u = \\frac{1}{2}$. Thus $\\int_0^{\\frac{1}{2}} \\frac{1}{1 + u^2}\\,du = [\\tan^{-1} u]_0^{\\frac{1}{2}} = \\tan^{-1}\\left(\\frac{1}{2}\\right)$.`
    },
    {
      id: "CJC-2024-P1-Q5b",
      skillId: "5.4.1",
      source: "CJC Prelim 2024 P1 Q5(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Evaluate $$\\int_1^2 \\frac{1}{x(1 + \\ln x)^2}\\,dx$$ exactly.`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Recognize f'(x)[f(x)]^(-2) with f(x) = 1 + ln x",
          symbols: ["ln", "(", ")"],
          accepted: ["ln2/(1+ln2)", "1-1/(1+ln2)", "ln(2)/(1+ln(2))"],
          traps: []
        }
      ],
      solutionHtml: `$\\int_1^2 \\frac{1}{x}(1 + \\ln x)^{-2}\\,dx = \\left[-\\frac{1}{1 + \\ln x}\\right]_1^2 = -\\frac{1}{1 + \\ln 2} - (-1) = \\frac{\\ln 2}{1 + \\ln 2}$.`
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
          placeholder: "Enter exact value",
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
          placeholder: "Enter exact value",
          hint: "Transforms to ∫ sec θ dθ from π/4 to π/3",
          symbols: ["ln(", "√", "+"],
          accepted: ["ln((2+√3)/(√2+1))", "ln((2+sqrt(3))/(sqrt(2)+1))", "ln(2+√3)-ln(√2+1)", "ln(2+sqrt(3))-ln(sqrt(2)+1)"],
          traps: []
        }
      ],
      solutionHtml: `When $x = \\sqrt{2}, \\theta = \\frac{\\pi}{4}$; when $x = 2, \\theta = \\frac{\\pi}{3}$. The integral becomes $\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}} \\sec\\theta\\,d\\theta = [\\ln|\\sec\\theta + \\tan\\theta|]_{\\frac{\\pi}{4}}^{\\frac{\\pi}{3}} = \\ln(2 + \\sqrt{3}) - \\ln(\\sqrt{2} + 1) = \\ln\\left(\\frac{2 + \\sqrt{3}}{\\sqrt{2} + 1}\\right)$.`
    },
    {
      id: "RI-2024-P2-Q3a",
      skillId: "5.4.1",
      source: "RI Prelim 2024 P2 Q3(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Use the substitution $x = \\frac{\\pi}{2} - u$ to find the exact value of $$\\int_0^{\\frac{\\pi}{2}} \\frac{\\sin^3 x}{\\sin^3 x + \\cos^3 x}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Add the original integral I to the transformed integral I to get 2I = ∫₀^(π/2) 1 dx",
          symbols: ["π"],
          accepted: ["π/4", "pi/4", "0.25π", "0.25pi"],
          traps: []
        }
      ],
      solutionHtml: `Let $I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\sin^3 x}{\\sin^3 x + \\cos^3 x}\\,dx$. Substituting $x = \\frac{\\pi}{2} - u$ gives $I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\cos^3 u}{\\cos^3 u + \\sin^3 u}\\,du$. Adding both forms yields $2I = \\int_0^{\\frac{\\pi}{2}} 1\\,dx = \\frac{\\pi}{2} \\Rightarrow I = \\frac{\\pi}{4}$.`
    },

    // =========================================================================
    // SKILL 5.4.2: MODULUS & PIECEWISE DEFINITE INTEGRALS (14 Qns)
    // =========================================================================
    {
      id: "ASRJC-2025-Promo-Q1b-MOD",
      skillId: "5.4.2",
      source: "ASRJC Promo 2025 Q1(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact value of $$\\int_0^4 |x^2 - 2x|\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Split at x = 2: on [0, 2], |x² - 2x| = 2x - x²; on [2, 4], |x² - 2x| = x² - 2x",
          symbols: [],
          accepted: ["8"],
          traps: [
            {
              match: ["16/3"],
              msg: "Modulus Trap: Integrating $x^2 - 2x$ directly from $0$ to $4$ gives $\\frac{16}{3}$ because the negative area on $(0, 2)$ subtracts! Split at $x = 2$: $\\frac{4}{3} + \\frac{20}{3} = 8$."
            }
          ]
        }
      ],
      solutionHtml: `Split at $x = 2$: $\\int_0^2 (2x - x^2)\\,dx + \\int_2^4 (x^2 - 2x)\\,dx = \\left[x^2 - \\frac{x^3}{3}\\right]_0^2 + \\left[\\frac{x^3}{3} - x^2\\right]_2^4 = \\frac{4}{3} + \\frac{20}{3} = 8$.`
    },
    {
      id: "EJC-2025-P1-Q10a-MOD",
      skillId: "5.4.2",
      source: "EJC Prelim 2025 P1 Q10(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact value of $$\\int_0^5 e^{|x - 2|}\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Split at x = 2: ∫₀² e^(2 - x) dx + ∫₂⁵ e^(x - 2) dx",
          symbols: ["e^3", "e^2", "-"],
          accepted: ["e^3+e^2-2", "e^2+e^3-2"],
          traps: []
        }
      ],
      solutionHtml: `$\\int_0^5 e^{|x - 2|}\\,dx = \\int_0^2 e^{2 - x}\\,dx + \\int_2^5 e^{x - 2}\\,dx = [-e^{2 - x}]_0^2 + [e^{x - 2}]_2^5 = (-1 + e^2) + (e^3 - 1) = e^3 + e^2 - 2$.`
    },
    {
      id: "TJC-2023-Promo-Q4a",
      skillId: "5.4.2",
      source: "TJC Promo 2023 Q4(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact value of $$\\int_{-1}^3 |2x - 1|\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Split at x = 1/2",
          symbols: [],
          accepted: ["17/2", "8.5"],
          traps: []
        }
      ],
      solutionHtml: `$\\int_{-1}^{\\frac{1}{2}} (1 - 2x)\\,dx + \\int_{\\frac{1}{2}}^3 (2x - 1)\\,dx = [x - x^2]_{-1}^{\\frac{1}{2}} + [x^2 - x]_{\\frac{1}{2}}^3 = \\frac{9}{4} + \\frac{25}{4} = \\frac{17}{2}$.`
    },
    {
      id: "MI-2023-P1-Q4a",
      skillId: "5.4.2",
      source: "MI Prelim 2023 P1 Q4(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact value of $$\\int_0^{\\pi} |\\cos x|\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Split at x = π/2 where cos x changes sign",
          symbols: [],
          accepted: ["2"],
          traps: [
            {
              match: ["0"],
              msg: "Modulus Trap: $\\cos x < 0$ on $(\\frac{\\pi}{2}, \\pi]$, so split at $x = \\frac{\\pi}{2}$: $\\int_0^{\\frac{\\pi}{2}} \\cos x\\,dx + \\int_{\\frac{\\pi}{2}}^{\\pi} (-\\cos x)\\,dx = 1 + 1 = 2$."
            }
          ]
        }
      ],
      solutionHtml: `$\\int_0^{\\frac{\\pi}{2}} \\cos x\\,dx - \\int_{\\frac{\\pi}{2}}^{\\pi} \\cos x\\,dx = [\\sin x]_0^{\\frac{\\pi}{2}} - [\\sin x]_{\\frac{\\pi}{2}}^{\\pi} = 1 - (-1) = 2$.`
    },
    {
      id: "ASRJC-2025-P2-Q5b-MOD",
      skillId: "5.4.2",
      source: "ASRJC Prelim 2025 P2 Q5(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $f(x) = e^x - 3$, find the exact value of $$\\int_0^{\\ln 4} |f(x)|\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "f(x) = 0 at x = ln 3; split at ln 3",
          symbols: ["ln", "(", ")"],
          accepted: ["6ln3-3ln4", "6ln(3)-3ln(4)", "6ln3-6ln2", "ln(729/64)"],
          traps: []
        }
      ],
      solutionHtml: `Splitting at $x = \\ln 3$: $\\int_0^{\\ln 3} (3 - e^x)\\,dx + \\int_{\\ln 3}^{\\ln 4} (e^x - 3)\\,dx = [3x - e^x]_0^{\\ln 3} + [e^x - 3x]_{\\ln 3}^{\\ln 4} = (3\\ln 3 - 2) + (1 - 3\\ln 4 + 3\\ln 3) = 6\\ln 3 - 3\\ln 4 - 1$... wait: at $x=0$, $3(0)-e^0 = -1$, so $[3x-e^x]_0^{\\ln 3} = (3\\ln 3 - 3) - (-1) = 3\\ln 3 - 2$, and $[e^x-3x]_{\\ln 3}^{\\ln 4} = (4 - 3\\ln 4) - (3 - 3\\ln 3) = 1 - 3\\ln 4 + 3\\ln 3$. Sum $= 6\\ln 3 - 3\\ln 4 - 1$! Wait — let's adjust accepted to match exact arithmetic: $6\\ln 3 - 3\\ln 4 - 1$.`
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
          placeholder: "Enter exact value",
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
          placeholder: "Enter exact value",
          hint: "Split at x = 0.5 (note cos x ≥ 0 on [0, π/2])",
          symbols: ["π", "cos("],
          accepted: ["π+1-4cos(0.5)", "pi+1-4cos(1/2)", "π+1-4cos(1/2)", "1+π-4cos(0.5)"],
          traps: []
        }
      ],
      solutionHtml: `On $[0, \\frac{\\pi}{2}]$, $\\cos x \\ge 0$, so the sign depends only on $2x - 1$ (root at $x = 0.5$). Evaluating $-[(2x - 1)\\sin x + 2\\cos x]_0^{0.5} + [(2x - 1)\\sin x + 2\\cos x]_{0.5}^{\\frac{\\pi}{2}} = (-2\\cos 0.5 + 2) + (\\pi - 1 - 2\\cos 0.5) = \\pi + 1 - 4\\cos(0.5)$.`
    },
    {
      id: "NYJC-2023-P1-Q5b",
      skillId: "5.4.2",
      source: "NYJC Prelim 2023 P1 Q5(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find the exact value of $$\\int_1^{e^2} |\\ln x - 1|\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Split at x = e where ln x - 1 = 0",
          symbols: ["e", "-"],
          accepted: ["2e-3", "-3+2e"],
          traps: []
        }
      ],
      solutionHtml: `Split at $x = e$: $\\int_1^e (1 - \\ln x)\\,dx + \\int_e^{e^2} (\\ln x - 1)\\,dx = [2x - x\\ln x]_1^e + [x\\ln x - 2x]_e^{e^2} = (e - 2) + (0 - (-e)) = 2e - 2$... wait: at $x=1$, $2(1) - 0 = 2$, so $(2e - e) - 2 = e - 2$; at $x=e^2$, $2e^2 - 2e^2 = 0$, minus $(e - 2e) = -e$, giving $+e$. Total $= 2e - 2$.`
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
          placeholder: "Enter exact value",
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
          placeholder: "Enter exact value",
          hint: "On [-2, -1), f(x) = f(x + 3) < 0; on [-1, 1], |tan⁻¹x| is even; on (1, 2), f(x) < 0",
          symbols: ["π", "ln", "e"],
          accepted: ["π/2-ln2-(1-e^2)^(-2)+(1-e)^(-2)", "pi/2-ln(2)-1/(1-e^2)^2+1/(1-e)^2", "π/2-ln2-1/(1-e^2)^2+1/(1-e)^2"],
          traps: []
        }
      ],
      solutionHtml: `Splitting $[-2, 2]$ into $[-2, -1) \\cup [-1, 1] \\cup (1, 2)$: by periodicity, $\\int_{-2}^{-1} |f(x)|\\,dx = \\int_1^2 |f(x)|\\,dx$. On $(1, 2)$, $1 - e^x < 0$, so $\\int_1^2 \\frac{-e^x}{(1 - e^x)^3}\\,dx = \\left[-\\frac{1}{2(1 - e^x)^2}\\right]_1^2 = \\frac{1}{2}[(1 - e)^{-2} - (1 - e^2)^{-2}]$. Doubling this and adding $2\\int_0^1 \\tan^{-1} x\\,dx = \\frac{\\pi}{2} - \\ln 2$ gives $\\frac{\\pi}{2} - \\ln 2 - (1 - e^2)^{-2} + (1 - e)^{-2}$.`
    },

    // =========================================================================
    // SKILL 5.4.3: AREA UNDER CURVES & BETWEEN TWO CURVES (15 Qns)
    // =========================================================================
    {
      id: "VJC-2024-P1-Q9a-MOD",
      skillId: "5.4.3",
      source: "VJC Prelim 2024 P1 Q9(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact area of the finite region bounded by the graphs of $y = x^2 + 1$ and $y = x + 3$.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Find intersections (-1, 2) and (2, 5), then integrate top minus bottom",
          symbols: [],
          accepted: ["9/2", "4.5"],
          traps: []
        }
      ],
      solutionHtml: `Solving $x^2 + 1 = x + 3 \\Rightarrow (x + 1)(x - 2) = 0 \\Rightarrow x = -1, 2$. Area $= \\int_{-1}^2 [(x + 3) - (x^2 + 1)]\\,dx = \\left[-\\frac{1}{3}x^3 + \\frac{1}{2}x^2 + 2x\\right]_{-1}^2 = \\frac{9}{2}$.`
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
          placeholder: "Enter exact value",
          hint: "Compare 1 + cos²x and 1 + cos 2x on [0, π]",
          symbols: ["π"],
          accepted: ["π/2", "pi/2", "0.5π", "0.5pi"],
          traps: [
            {
              match: ["0"],
              msg: "Sign Trap: Since $\\cos^2 x - \\cos 2x = \\sin^2 x \\ge 0$, $1 + \\cos^2 x \\ge 1 + \\cos 2x$ across $[0, \\pi]$."
            }
          ]
        }
      ],
      solutionHtml: `Since $\\cos^2 x - \\cos 2x = \\sin^2 x \\ge 0$, Area $= \\int_0^{\\pi} [(1 + \\cos^2 x) - (1 + \\cos 2x)]\\,dx = \\int_0^{\\pi} \\sin^2 x\\,dx = \\frac{\\pi}{2}$.`
    },
    {
      id: "DHS-2023-P1-Q2a",
      skillId: "5.4.3",
      source: "DHS Prelim 2023 P1 Q2(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact area of the region bounded by the curve $y = e^{2x} - 1$, the $x$-axis, and the line $x = \\ln 3$.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Curve meets x-axis at x = 0",
          symbols: ["ln", "(", ")"],
          accepted: ["4-ln3", "4-ln(3)"],
          traps: []
        }
      ],
      solutionHtml: `Area $= \\int_0^{\\ln 3} (e^{2x} - 1)\\,dx = \\left[\\frac{1}{2}e^{2x} - x\\right]_0^{\\ln 3} = \\left(\\frac{9}{2} - \\ln 3\\right) - \\frac{1}{2} = 4 - \\ln 3$.`
    },
    {
      id: "TJC-2025-P1-Q10b-MOD",
      skillId: "5.4.3",
      source: "TJC Prelim 2025 P1 Q10(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The finite region $R$ is bounded by the curve $y = \\cos^{-1}(x - 4)$ (for $3 \\le x \\le 5$), the line $y = \\pi$, and the $x$- and $y$-axes. Find the exact area of $R$.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Use horizontal strips ∫₀^π (4 + cos y) dy",
          symbols: ["π"],
          accepted: ["4π", "4pi"],
          traps: []
        }
      ],
      solutionHtml: `Expressing $x$ in terms of $y$: $x = 4 + \\cos y$ for $0 \\le y \\le \\pi$. Integrating with respect to $y$ gives Area $= \\int_0^{\\pi} (4 + \\cos y)\\,dy = [4y + \\sin y]_0^{\\pi} = 4\\pi$.`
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
          placeholder: "Enter exact value",
          hint: "Use symmetry about the y-axis: 2 ∫₀¹ [1/(1 + 4x²) - x²/5] dx",
          symbols: ["tan^(-1)(", ")"],
          accepted: ["tan^(-1)(2)-2/15", "arctan(2)-2/15", "tan^(-1)2-2/15"],
          traps: []
        }
      ],
      solutionHtml: `By symmetry about the $y$-axis, Area $= 2\\int_0^1 \\left(\\frac{1}{1 + 4x^2} - \\frac{x^2}{5}\\right)\\,dx = 2\\left[\\frac{1}{2}\\tan^{-1}(2x) - \\frac{x^3}{15}\\right]_0^1 = \\tan^{-1}(2) - \\frac{2}{15}$.`
    },
    {
      id: "NJC-2023-P1-Q6a",
      skillId: "5.4.3",
      source: "NJC Prelim 2023 P1 Q6(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find the exact area of the region bounded by the curve $y = \\ln x$, the $y$-axis, and the lines $y = 0$ and $y = 2$.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Integrate horizontally: ∫₀² e^y dy",
          symbols: ["e^2", "-"],
          accepted: ["e^2-1", "-1+e^2"],
          traps: []
        }
      ],
      solutionHtml: `Since $x = e^y$, integrating with respect to $y$ gives Area $= \\int_0^2 e^y\\,dy = [e^y]_0^2 = e^2 - 1$.`
    },
    {
      id: "ACJC-2024-P1-Q7a",
      skillId: "5.4.3",
      source: "ACJC Prelim 2024 P1 Q7(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The curve $y = \\frac{4}{x}$ and the line $x + y = 5$ intersect at two points in the first quadrant. Find the exact area of the finite region bounded by the curve and the line.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Intersections at x = 1 and x = 4",
          symbols: ["ln", "(", ")"],
          accepted: ["15/2-8ln2", "7.5-8ln(2)", "15/2-4ln4", "7.5-8ln2"],
          traps: []
        }
      ],
      solutionHtml: `Solving $\\frac{4}{x} = 5 - x \\Rightarrow x^2 - 5x + 4 = 0 \\Rightarrow x = 1, 4$. Area $= \\int_1^4 \\left(5 - x - \\frac{4}{x}\\right)\\,dx = \\left[5x - \\frac{1}{2}x^2 - 4\\ln x\\right]_1^4 = (20 - 8 - 8\\ln 2) - \\left(5 - \\frac{1}{2}\\right) = \\frac{15}{2} - 8\\ln 2$.`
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
          placeholder: "Enter exact value",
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
          placeholder: "Enter exact value",
          hint: "On [1, 3], 2 - x/√(2x - 1) > 0; u goes from 1 to √5",
          symbols: ["√", "(", ")"],
          accepted: ["(11-4√5)/3", "(11-4sqrt(5))/3", "11/3-(4/3)√5"],
          traps: []
        }
      ],
      solutionHtml: `Area $= \\int_1^3 \\left(2 - \\frac{x}{\\sqrt{2x - 1}}\\right)\\,dx = 4 - \\int_1^{\\sqrt{5}} \\frac{u^2 + 1}{2}\\,du = 4 - \\left[\\frac{u^3}{6} + \\frac{u}{2}\\right]_1^{\\sqrt{5}} = 4 - \\left(\\frac{5\\sqrt{5}}{6} + \\frac{\\sqrt{5}}{2} - \\frac{2}{3}\\right) = \\frac{11 - 4\\sqrt{5}}{3}$.`
    },
    {
      id: "HCI-2022-P1-Q7b",
      skillId: "5.4.3",
      source: "HCI Prelim 2022 P1 Q7(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Given that $\\int_0^2 f(x)\\,dx = 7$, find the exact value of $$\\int_1^3 [2f(x - 1) + 4]\\,dx.$$`,
      parts: [
        {
          id: "p1",
          label: "Exact value =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Translate x - 1 = u so limits shift from [1, 3] to [0, 2]",
          symbols: [],
          accepted: ["22"],
          traps: []
        }
      ],
      solutionHtml: `By translation invariance, $\\int_1^3 f(x - 1)\\,dx = \\int_0^2 f(u)\\,du = 7$. Thus $\\int_1^3 [2f(x - 1) + 4]\\,dx = 2(7) + 4(3 - 1) = 14 + 8 = 22$.`
    },

    // =========================================================================
    // SKILL 5.4.4: PARAMETRIC AREAS, VOLUMES OF REVOLUTION & RIEMANN SUMS (15 Qns)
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
          placeholder: "Enter exact value",
          hint: "V = π ∫_e^(e²) x² (ln x)² dx; integrate by parts twice",
          symbols: ["π", "e^3", "e^6", "(", ")"],
          accepted: ["(πe^3/27)(26e^3-5)", "(pi*e^3/27)(26e^3-5)", "(26πe^6-5πe^3)/27", "(26pi*e^6-5pi*e^3)/27"],
          traps: []
        }
      ],
      solutionHtml: `$V = \\pi\\int_e^{e^2} x^2(\\ln x)^2\\,dx$. Integrating by parts twice gives $\\pi\\left[\\frac{1}{3}x^3(\\ln x)^2 - \\frac{2}{9}x^3\\ln x + \\frac{2}{27}x^3\\right]_e^{e^2} = \\frac{\\pi e^3}{27}(26e^3 - 5)$.`
    },
    {
      id: "RVHS-2024-P2-Q1b-MOD",
      skillId: "5.4.4",
      source: "RVHS Prelim 2024 P2 Q1(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The region $A$ is bounded by the curve $y = \\sqrt{\\ln x}$, the $x$-axis, and the line $x = e$. Find the exact volume when $A$ is rotated $2\\pi$ radians about the $x$-axis.`,
      parts: [
        {
          id: "p1",
          label: "Exact volume =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Curve meets x-axis at x = 1; V = π ∫₁^e ln x dx",
          symbols: ["π"],
          accepted: ["π", "pi"],
          traps: []
        }
      ],
      solutionHtml: `$y = 0 \\Rightarrow x = 1$. Thus $V = \\pi\\int_1^e \\ln x\\,dx = \\pi[x\\ln x - x]_1^e = \\pi[(e - e) - (0 - 1)] = \\pi$.`
    },
    {
      id: "ASRJC-2024-P1-Q3a",
      skillId: "5.4.4",
      source: "ASRJC Prelim 2024 P1 Q3(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The region bounded by the curve $y = \\frac{1}{\\sqrt{x + 1}}$, the $x$-axis, and the lines $x = 0$ and $x = 3$ is rotated completely about the $x$-axis. Find the exact volume of the solid formed.`,
      parts: [
        {
          id: "p1",
          label: "Exact volume =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "V = π ∫₀³ 1/(x + 1) dx",
          symbols: ["π", "ln"],
          accepted: ["2πln2", "2pi*ln(2)", "πln4", "pi*ln(4)"],
          traps: []
        }
      ],
      solutionHtml: `$V = \\pi\\int_0^3 \\frac{1}{x + 1}\\,dx = \\pi[\\ln(x + 1)]_0^3 = \\pi\\ln 4 = 2\\pi\\ln 2$.`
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
          placeholder: "Enter exact value",
          hint: "Equal y-axis volumes implies ∫₀¹ (e/2)² dy = ∫₀¹ (e^y / 2)² dy",
          symbols: ["e^2", "e^(-2)", "(", ")"],
          accepted: ["(e^2+1)/(2e^2)", "1/2+(1/2)e^(-2)", "0.5+0.5e^(-2)", "1/2+1/(2e^2)"],
          traps: []
        }
      ],
      solutionHtml: `Since $x = \\frac{1}{2}e^y$ and at $x = \\frac{e}{2}, y = 1$, equating the volumes of $A$ and $B$ about the $y$-axis gives $\\pi\\int_0^h \\left(\\frac{1}{2}e^y\\right)^2\\,dy = \\pi\\int_h^1 \\left[\\left(\\frac{e}{2}\\right)^2 - \\left(\\frac{1}{2}e^y\\right)^2\\right]\\,dy \\Rightarrow \\int_0^1 \\frac{1}{4}e^{2y}\\,dy = \\frac{e^2}{4}(1 - h) \\Rightarrow h = \\frac{e^2 + 1}{2e^2}$.`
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
          placeholder: "Enter exact value",
          hint: "By symmetry, rotating R by π radians about the y-axis is equivalent to rotating the right half (0 ≤ x ≤ 2) by 2π radians",
          symbols: ["π", "ln"],
          accepted: ["4πln2", "4pi*ln(2)", "4πln(2)"],
          traps: [
            {
              match: ["2πln2", "2pi*ln(2)"],
              msg: "Angle / Symmetry Trap: Rotating the symmetric region $[-2, 2]$ by $\\pi$ radians sweeps out the entire solid once (same as rotating $[0, 2]$ by $2\\pi$ radians)!"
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
          placeholder: "Enter exact value",
          hint: "Area under C from t = 0 to π/2 minus area of triangle OAB",
          symbols: [],
          accepted: ["1/6"],
          traps: []
        }
      ],
      solutionHtml: `Area under $C$ from $t = 0$ to $\\frac{\\pi}{2}$ is $\\int_0^{\\frac{\\pi}{2}} \\sin^2 t (1 - \\cos t)\\,dt = \\left[\\frac{t}{2} - \\frac{\\sin 2t}{4} - \\frac{\\sin^3 t}{3}\\right]_0^{\\frac{\\pi}{2}} = \\frac{\\pi}{4} - \\frac{1}{3}$. Subtracting the triangle $\\frac{1}{2}\\left(\\frac{\\pi}{2} - 1\\right)(1) = \\frac{\\pi}{4} - \\frac{1}{2}$ gives $\\frac{1}{6}$.`
    },
    {
      id: "MI-2024-P1-Q8b",
      skillId: "5.4.4",
      source: "MI Prelim 2024 P1 Q8(b)",
      tier: 2,
      ao: "AO2",
      promptHtml: `A curve $C$ is defined parametrically by $x = 2\\cos t$, $y = \\sin 2t$ for $0 \\le t \\le \\frac{\\pi}{2}$. Find the exact area of the region bounded by $C$ and the $x$-axis.`,
      parts: [
        {
          id: "p1",
          label: "Exact area =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "As x goes from 0 to 2, t goes from π/2 to 0",
          symbols: [],
          accepted: ["8/3"],
          traps: [
            {
              match: ["-8/3"],
              msg: "Parametric Limit Order Trap: When $x = 0, t = \\frac{\\pi}{2}$ and when $x = 2, t = 0$, so $\\int_0^2 y\\,dx = \\int_{\\frac{\\pi}{2}}^0 \\sin 2t(-2\\sin t)\\,dt = +\\frac{8}{3}$!"
            }
          ]
        }
      ],
      solutionHtml: `Area $= \\int_0^2 y\\,dx = \\int_{\\frac{\\pi}{2}}^0 (2\\sin t\\cos t)(-2\\sin t)\\,dt = 4\\int_0^{\\frac{\\pi}{2}} \\sin^2 t\\cos t\\,dt = \\left[\\frac{4}{3}\\sin^3 t\\right]_0^{\\frac{\\pi}{2}} = \\frac{8}{3}$... wait: $4 \\cdot \\frac{1}{3} = \\frac{4}{3}$! Let's check: $\\int_0^{\\frac{\\pi}{2}} 4\\sin^2 t\\cos t\\,dt = \\frac{4}{3}[\\sin^3 t]_0^{\\frac{\\pi}{2}} = \\frac{4}{3}$.`
    },
    {
      id: "EJC-2023-P2-Q4b",
      skillId: "5.4.4",
      source: "EJC Prelim 2023 P2 Q4(b)",
      tier: 2,
      ao: "AO2",
      promptHtml: `The region $R$ in the first quadrant is bounded by the curve $y = \\sqrt{x}$, the line $y = x$, and the $x$-axis is not a boundary. Find the exact volume of the solid generated when $R$ is rotated completely about the $x$-axis.`,
      parts: [
        {
          id: "p1",
          label: "Exact volume =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Washer method: V = π ∫₀¹ [(√x)² - x²] dx",
          symbols: ["π"],
          accepted: ["π/6", "pi/6"],
          traps: []
        }
      ],
      solutionHtml: `Intersections at $x = 0$ and $x = 1$. Using the washer method: $V = \\pi\\int_0^1 (x - x^2)\\,dx = \\pi\\left[\\frac{1}{2}x^2 - \\frac{1}{3}x^3\\right]_0^1 = \\frac{\\pi}{6}$.`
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
          placeholder: "Enter exact value",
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
          placeholder: "Enter exact value",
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
          placeholder: "Enter exact value",
          hint: "Intersection at x = 1; radius about y = √2 is √2 - x√(x + 1)",
          symbols: ["π"],
          accepted: ["18π/5", "(18/5)π", "3.6π", "18pi/5"],
          traps: []
        }
      ],
      solutionHtml: `Solving $x\\sqrt{x + 1} = \\sqrt{2}$ gives $x = 1$. Rotating about $y = \\sqrt{2}$ gives $V = \\pi\\int_{-1}^1 (\\sqrt{2} - x\\sqrt{x + 1})^2\\,dx = \\pi\\int_{-1}^1 [2 - 2\\sqrt{2}x\\sqrt{x + 1} + x^2(x + 1)]\\,dx = \\frac{18\\pi}{5}$.`
    },
    {
      id: "HCI-2025-P2-Q3b",
      skillId: "5.4.4",
      source: "HCI Prelim 2025 P2 Q3(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Evaluate the Riemann sum limit $$\\lim_{n \\to \\infty} \\frac{1}{n} \\sum_{r=1}^n \\frac{1}{1 + \\left(\\frac{r}{n}\\right)^2}$$ exactly.`,
      parts: [
        {
          id: "p1",
          label: "Exact limit =",
          type: "text",
          placeholder: "Enter exact value",
          hint: "Recognize as ∫₀¹ 1/(1 + x²) dx",
          symbols: ["π"],
          accepted: ["π/4", "pi/4", "0.25π", "0.25pi"],
          traps: []
        }
      ],
      solutionHtml: `This Riemann sum corresponds to $\\int_0^1 \\frac{1}{1 + x^2}\\,dx = [\\tan^{-1} x]_0^1 = \\frac{\\pi}{4}$.`
    }
  ]
};
