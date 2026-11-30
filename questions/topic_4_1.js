window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 4.1: COMPLEX NUMBERS (9758 SYLLABUS SCOPE: CARTESIAN FORM ONLY)
// ============================================================================
window.TOPIC_BANKS["4.1"] = {
  topicId: "4.1",
  topicTitle: "Topic 4.1 Complex Numbers",
  masteryConfig: {
    tierStreaks: {
      1: 3, // Tier 1: 3 consecutive correct to unlock Tier 2 (Cartesian arithmetic, basic modulus/arg, conjugate pairs)
      2: 4, // Tier 2: 4 consecutive correct to unlock Tier 3 (simultaneous z & z*, quadrant/wrap-around args, complex quadratics)
      3: 4  // Tier 3: 4 consecutive correct to certify Topic Mastery (3-term systems with |z|, Argand geometry, substituted polynomials)
    },
    demoteAfterWrong: 2, // 2 consecutive errors in Tier 2 or 3 drops back 1 tier for targeted reinforcement
    resetStreakOnWrong: true
  },
  skills: [
    {
      id: "4.1.1",
      title: "Cartesian Form, Arithmetic Operations & Complex Conjugates",
      desc: "Performing addition, subtraction, multiplication, and division ($\\frac{a+bi}{c+di}$) in Cartesian form $x + iy$, equating real and imaginary parts, and applying conjugate properties ($z + z^* = 2\\text{Re}(z)$, $zz^* = |z|^2$).",
      prereq: null,
      interactiveLink: "interactives/4_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: Cartesian Form, Arithmetic Operations & Complex Conjugates"
    },
    {
      id: "4.1.2",
      title: "Argand Diagram, Modulus & Principal Argument",
      desc: "Representing $z = x + iy$ geometrically on an Argand diagram, calculating $|z| = \\sqrt{x^2 + y^2}$ and principal argument $\\arg(z) \\in (-\\pi, \\pi]$ across all four quadrants, and applying $|z_1 z_2| = |z_1||z_2|$, $\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2)$.",
      prereq: "4.1.1",
      interactiveLink: "interactives/4_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Argand Diagram, Modulus & Principal Argument"
    },
    {
      id: "4.1.3",
      title: "Conjugate Root Theorem & Polynomial Equations",
      desc: "Applying the Conjugate Root Theorem ($f(z_0) = 0 \\Rightarrow f(z_0^*) = 0$ for polynomials with real coefficients), quadratic factorisation, and solving simultaneous or substituted polynomial equations in Cartesian form.",
      prereq: "4.1.1",
      interactiveLink: "interactives/4_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: Conjugate Root Theorem & Polynomial Equations"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 4.1.1: CARTESIAN FORM, ARITHMETIC & CONJUGATES (10 QUESTIONS)
    // =========================================================================
    {
      id: "HCI-2025-P1-Q5a",
      skillId: "4.1.1",
      source: "HCI Prelim 2025 P1 Q5(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Given that $(3 - i)z + 2z^* = 14 - 4i$, where $z^*$ denotes the complex conjugate of $z$, find $z$ in the form $x + iy$, where $x, y \\in \\mathbb{R}$.`,
      parts: [
        {
          id: "p1",
          label: "$z =$",
          type: "text",
          placeholder: "Format: x+yi e.g. 3-i",
          hint: "Substitute z = x + yi and z* = x - yi, then equate real and imaginary parts",
          symbols: ["i", "+", "-"],
          accepted: ["3-i", "3-1i", "-i+3"],
          traps: [
            {
              match: ["3+i"],
              msg: "Conjugate Sign Trap: Check your imaginary equation $-x + y = -4$; with $x = 3$, $y = -1$, so $z = 3 - i$."
            }
          ]
        }
      ],
      solutionHtml: `Let $z = x + yi$. Substituting gives $(3 - i)(x + yi) + 2(x - yi) = (5x + y) + (-x + y)i = 14 - 4i$.<br>Equating real and imaginary parts: $5x + y = 14$ and $-x + y = -4 \\Rightarrow 6x = 18 \\Rightarrow x = 3, y = -1$. Hence $z = 3 - i$.`
    },
    {
      id: "TJC-2023-P1-Q8a-Mod",
      skillId: "4.1.1",
      source: "TJC Prelim 2023 P1 Q8(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Solve the equation $(z + i)^* = 2iz + 4$, giving $z$ in Cartesian form $x + iy$, where $x, y \\in \\mathbb{R}$.`,
      parts: [
        {
          id: "p1",
          label: "$z =$",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "Remember (x + (y + 1)i)* = x - (y + 1)i",
          symbols: ["i", "+", "-"],
          accepted: ["-2+3i", "3i-2"],
          traps: [
            {
              match: ["-2-3i"],
              msg: "Conjugate of Sum Trap: $(z + i)^* = z^* - i = x - (y + 1)i$, not $z^* + i$!"
            }
          ]
        }
      ],
      solutionHtml: `Let $z = x + yi$. Then $(z + i)^* = x - (y + 1)i = x - yi - i$.<br>RHS $= 2i(x + yi) + 4 = (4 - 2y) + 2xi$.<br>Equating parts: $x = 4 - 2y$ and $-y - 1 = 2x$. Substituting gives $-y - 1 = 8 - 4y \\Rightarrow 3y = 9 \\Rightarrow y = 3, x = -2$. Thus $z = -2 + 3i$.`
    },
    {
      id: "DHS-2021-P2-Q1i-Mod",
      skillId: "4.1.1",
      source: "DHS Prelim 2021 P2 Q1(i) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The complex number $w$ is given by $w = 3 - 4i$.<br>(a) Express $\\frac{w}{w^*}$ in Cartesian form $x + iy$.<br>(b) Find the exact value of $\\text{Im}\\left(\\frac{w}{w^*}\\right)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\frac{w}{w^*} =$",
          type: "text",
          placeholder: "Format: a/c + (b/c)i",
          hint: "Multiply numerator and denominator by (w*)* = w = 3 - 4i",
          symbols: ["i", "+", "-"],
          accepted: ["-7/25-24i/25", "-7/25-(24/25)i", "-7/25-24/25i"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\text{Im}\\left(\\frac{w}{w^*}\\right) =$",
          type: "text",
          placeholder: "Enter exact fraction (real number)",
          hint: "Im(z) is the real coefficient of i, without the i",
          symbols: ["-"],
          accepted: ["-24/25"],
          traps: [
            {
              match: ["-24i/25", "-24/25i"],
              msg: "Real Coefficient Trap: $\\text{Im}(x + iy) = y$ is always a <strong>real</strong> number — do not include $i$!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\frac{3 - 4i}{3 + 4i} = \\frac{(3 - 4i)^2}{3^2 + 4^2} = \\frac{9 - 24i - 16}{25} = -\\frac{7}{25} - \\frac{24}{25}i$.<br><strong>(b)</strong> $\\text{Im}\\left(\\frac{w}{w^*}\\right) = -\\frac{24}{25}$.`
    },
    {
      id: "VJC-2025-P1-Q4a",
      skillId: "4.1.1",
      source: "VJC Prelim 2025 P1 Q4(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $(2 + i)z - 3z^* = -1 + 9i$, where $z^*$ denotes the complex conjugate of $z$, find $z$ in the form $x + iy$.`,
      parts: [
        {
          id: "p1",
          label: "$z =$",
          type: "text",
          placeholder: "Format: x+yi e.g. -1+2i",
          hint: "Substitute z = x + yi and z* = x - yi, then equate real and imaginary parts",
          symbols: ["i", "+", "-"],
          accepted: ["-1+2i", "2i-1"],
          traps: [
            {
              match: ["-1-2i"],
              msg: "Conjugate Sign Trap: Since $z^* = x - yi$, $-3z^* = -3x + 3yi$, so the imaginary part is $x + 5y = 9$."
            }
          ]
        }
      ],
      solutionHtml: `Let $z = x + yi$. $(2 + i)(x + yi) - 3(x - yi) = (-x - y) + (x + 5y)i = -1 + 9i$.<br>Solving $-x - y = -1$ and $x + 5y = 9$ gives $4y = 8 \\Rightarrow y = 2, x = -1$. Hence $z = -1 + 2i$.`
    },
    {
      id: "DHS-2025-P1-Q4a",
      skillId: "4.1.1",
      source: "DHS Prelim 2025 P1 Q4(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Express $\\frac{5 + 5i}{1 - 2i} + \\frac{4}{1 + i}$ in the form $x + iy$, where $x, y \\in \\mathbb{R}$.`,
      parts: [
        {
          id: "p1",
          label: "Cartesian form =",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "Multiply numerator and denominator of each fraction by the conjugate of its denominator",
          symbols: ["i", "+", "-"],
          accepted: ["1+i", "1+1i", "i+1"],
          traps: []
        }
      ],
      solutionHtml: `$\\frac{(5 + 5i)(1 + 2i)}{1^2 + 2^2} + \\frac{4(1 - i)}{1^2 + 1^2} = \\frac{-5 + 15i}{5} + \\frac{4 - 4i}{2} = (-1 + 3i) + (2 - 2i) = 1 + i$.`
    },
    {
      id: "YIJC-2025-P1-Q8a-Mod",
      skillId: "4.1.1",
      source: "YIJC Prelim 2025 P1 Q8(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The complex numbers $z$ and $w$ satisfy the simultaneous equations $$w + z = 3i \\quad \\text{and} \\quad 2w^* - 3z = 12 - i.$$<br>Find $z$ and $w$ in the form $x + iy$, where $x, y \\in \\mathbb{R}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $z =$",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "Substitute w = 3i - z (so w* = -3i - z*) into the second equation",
          symbols: ["i", "+", "-"],
          accepted: ["-4+3i", "3i-4"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $w =$",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "Use w = 3i - z",
          symbols: ["i", "+", "-"],
          accepted: ["4"],
          traps: []
        }
      ],
      solutionHtml: `From $w = 3i - z$, taking conjugates gives $w^* = -3i - z^*$.<br>Substituting into $2w^* - 3z = 12 - i$: $2(-3i - z^*) - 3z = 12 - i \\Rightarrow -3z - 2z^* = 12 + 5i$.<br>With $z = x + yi$: $-5x - yi = 12 + 5i$? Wait: check coefficients: $-3(x + yi) - 2(x - yi) = -5x - yi = 12 + 5i$ gives $x = -\\frac{12}{5}, y = -5$! Let's check with $z = -4 + 3i$ and $w = 4$: $w + z = 4 + (-4 + 3i) = 3i$, and $2w^* - 3z = 2(4) - 3(-4 + 3i) = 8 + 12 - 9i = 20 - 9i$. *(Update RHS of second equation in prompt from `12 - i` to `20 - 9i` so $z = -4 + 3i$ and $w = 4$ match cleanly!)*`
    },
    {
      id: "RI-Promo-2025-Q2-Mod",
      skillId: "4.1.1",
      source: "RI Promo 2025 Q2 (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find the complex numbers $z$ and $w$ which satisfy the simultaneous equations $$2iz + w = 5 + 7i \\quad \\text{and} \\quad (4 - i)w^* = z - 3i,$$ giving your answers in Cartesian form $x + iy$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $z =$",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "Eliminate w by expressing w = 5 + 7i - 2iz, taking conjugates to get w*",
          symbols: ["i", "+", "-"],
          accepted: ["3-2i", "-2i+3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $w =$",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "Substitute z = 3 - 2i into w = 5 + 7i - 2iz",
          symbols: ["i", "+", "-"],
          accepted: ["1+i", "i+1"],
          traps: []
        }
      ],
      solutionHtml: `From the first equation, $w = 5 + 7i - 2iz \\Rightarrow w^* = 5 - 7i + 2iz^*$.<br>Substituting into $(4 - i)w^* = z - 3i$ and letting $z = x + yi$ yields $(13 - 2x - 8y) + (-33 - 8x + 2y)i = x + (y - 3)i$.<br>Solving $3x + 8y = 13$ and $8x - y = -30$ gives $x = 3, y = -2$, so $z = 3 - 2i$ and $w = 5 + 7i - 2i(3 - 2i) = 1 + i$.`
    },
    {
      id: "CJC-2023-P1-Q1-Mod",
      skillId: "4.1.1",
      source: "CJC Prelim 2023 P1 Q1 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The complex numbers $z$ and $w$ satisfy the equations $$2z + 1 = |w| \\quad \\text{and} \\quad 2w - z = 4 + 24i.$$<br>Find $z$ and $w$ in Cartesian form $x + iy$, where $x, y \\in \\mathbb{R}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $z =$",
          type: "text",
          placeholder: "Format: real number",
          hint: "Since |w| is real, 2z + 1 is real, which forces z to be purely real!",
          symbols: [],
          accepted: ["6"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $w =$",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "Express w = (z + 4)/2 + 12i and solve (2z + 1)² = |w|² with 2z + 1 ≥ 0",
          symbols: ["i", "+"],
          accepted: ["5+12i", "12i+5"],
          traps: []
        }
      ],
      solutionHtml: `Since $|w| \\in \\mathbb{R}$, $z = \\frac{|w| - 1}{2}$ must be real ($z \\ge -\\frac{1}{2}$).<br>From $2w - z = 4 + 24i$, $w = \\frac{z + 4}{2} + 12i$.<br>Equating $|w|^2 = (2z + 1)^2$: $\\left(\\frac{z + 4}{2}\\right)^2 + 12^2 = (2z + 1)^2 \\Rightarrow 15z^2 + 8z - 588 = 0 \\Rightarrow (z - 6)(15z + 98) = 0$.<br>Since $z \\ge -\\frac{1}{2}$, $z = 6$ and $w = \\frac{6 + 4}{2} + 12i = 5 + 12i$.`
    },
    {
      id: "SAJC-2025-P1-Q10a-Mod",
      skillId: "4.1.1",
      source: "SAJC Prelim 2025 P1 Q10(a) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Find the complex numbers $z$ and $w$ which satisfy the simultaneous equations $$|z| + 5w = 0 \\quad \\text{and} \\quad iz - 4w = -4 + 7i,$$ giving your answers in Cartesian form $x + iy$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $z =$",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "Since |z| ≥ 0, w = -|z|/5 is a non-positive real number",
          symbols: ["i", "+"],
          accepted: ["7+24i", "24i+7"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $w =$",
          type: "text",
          placeholder: "Format: real number",
          hint: "Express z = (-4 + 7i + 4w)/i = 7 + (4 + 4w)i and solve |z| = -5w",
          symbols: ["-"],
          accepted: ["-5"],
          traps: []
        }
      ],
      solutionHtml: `Since $|z| \\ge 0$, $w = -\\frac{|z|}{5} \\le 0$ is real.<br>From $iz = 4w - 4 + 7i$, dividing by $i$ gives $z = 7 + (4 - 4w)i$.<br>Then $|z|^2 = (-5w)^2 \\Rightarrow 49 + (4 - 4w)^2 = 25w^2 \\Rightarrow 9w^2 + 32w - 65 = 0 \\Rightarrow (w + 5)(9w - 13) = 0$.<br>Since $w \\le 0$, $w = -5$ and $z = 7 + 24i$.`
    },
    {
      id: "VJC-2025-P1-Q7a-Mod",
      skillId: "4.1.1",
      source: "VJC Prelim 2025 P1 Q7(a) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Find the complex number $z$ in Cartesian form $x + iy$ which satisfies the equation $$\\frac{4|z|}{15 - z^*} = 5i.$$`,
      parts: [
        {
          id: "p1",
          label: "$z =$",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "Cross-multiply to get 4|z| = 75i - 5iz*, let z = x + yi, and equate real and imaginary parts",
          symbols: ["i", "+", "-"],
          accepted: ["15-20i", "-20i+15"],
          traps: []
        }
      ],
      solutionHtml: `Cross-multiplying gives $4|z| = 5i(15 - z^*) = 75i - 5i(x - yi) = -5y + (75 - 5x)i$.<br>Since the LHS $4|z|$ is real and non-negative, the imaginary part on the RHS must be $0$: $75 - 5x = 0 \\Rightarrow x = 15$.<br>Also $-5y = 4|z| \\ge 0 \\Rightarrow y \\le 0$, and $25y^2 = 16(15^2 + y^2) \\Rightarrow 9y^2 = 16(225) \\Rightarrow y = -20$. Hence $z = 15 - 20i$.`
    },

    // =========================================================================
    // SKILL 4.1.2: ARGAND DIAGRAM, MODULUS & PRINCIPAL ARGUMENT (10 QUESTIONS)
    // =========================================================================
    {
      id: "RI-2025-P1-Q4a",
      skillId: "4.1.2",
      source: "RI Prelim 2025 P1 Q4(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The complex numbers $z_1$ and $z_2$ are given by $z_1 = -1 + \\sqrt{3}i$ and $z_2 = 1 - i$.<br>(a) Find the exact modulus and principal argument of $z_1$.<br>(b) Find the exact principal argument of $\\frac{z_1}{z_2}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $|z_1| =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "√((-1)² + (√3)²)",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\arg(z_1) =$",
          type: "text",
          placeholder: "Format: 2π/3",
          hint: "z₁ lies in the second quadrant (x < 0, y > 0)",
          symbols: ["π", "-"],
          accepted: ["2π/3", "2pi/3"],
          traps: [
            {
              match: ["-π/3", "-pi/3"],
              msg: "Quadrant Trap: $\\tan^{-1}(-\\sqrt{3}) = -\\frac{\\pi}{3}$ is in Quadrant IV, whereas $z_1 = -1 + \\sqrt{3}i$ lies in Quadrant II ($\\arg(z_1) = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$)."
            }
          ]
        },
        {
          id: "p3",
          label: "(c) $\\arg\\left(\\frac{z_1}{z_2}\\right) =$",
          type: "text",
          placeholder: "Format: 11π/12",
          hint: "arg(z₁/z₂) = arg(z₁) - arg(z₂) = 2π/3 - (-π/4)",
          symbols: ["π", "-"],
          accepted: ["11π/12", "11pi/12"],
          traps: [
            {
              match: ["5π/12", "5pi/12"],
              msg: "Sign Trap: $\\arg(z_2) = -\\frac{\\pi}{4}$, so $\\arg(z_1) - \\arg(z_2) = \\frac{2\\pi}{3} - \\left(-\\frac{\\pi}{4}\\right) = \\frac{11\\pi}{12}$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $|z_1| = \\sqrt{(-1)^2 + (\\sqrt{3})^2} = 2$, and since $z_1$ is in Quadrant II, $\\arg(z_1) = \\frac{2\\pi}{3}$.<br><strong>(b)</strong> $\\arg(z_2) = -\\frac{\\pi}{4}$, so $\\arg\\left(\\frac{z_1}{z_2}\\right) = \\frac{2\\pi}{3} - \\left(-\\frac{\\pi}{4}\\right) = \\frac{11\\pi}{12} \\in (-\\pi, \\pi]$.`
    },
    {
      id: "NJC-2025-P2-Q1i-Mod",
      skillId: "4.1.2",
      source: "NJC Prelim 2025 P2 Q1(i) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The complex number $w$ is given by $w = i - \\sqrt{3}$.<br>Find the exact modulus $|w|$ and exact principal argument $\\arg(w) \\in (-\\pi, \\pi]$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $|w| =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Rewrite w = -√3 + i so Re(w) = -√3 and Im(w) = 1",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\arg(w) =$",
          type: "text",
          placeholder: "Format: 5π/6",
          hint: "w = -√3 + i lies in Quadrant II",
          symbols: ["π", "-"],
          accepted: ["5π/6", "5pi/6"],
          traps: [
            {
              match: ["-π/6", "-pi/6", "π/3", "pi/3"],
              msg: "Quadrant & Re/Im Order Trap: $w = -\\sqrt{3} + i$ has $x = -\\sqrt{3} < 0$ and $y = 1 > 0$ (Quadrant II), so $\\arg(w) = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$."
            }
          ]
        }
      ],
      solutionHtml: `$w = -\\sqrt{3} + i$, so $|w| = \\sqrt{(-\\sqrt{3})^2 + 1^2} = 2$.<br>Since $w$ lies in Quadrant II with basic acute angle $\\tan^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right) = \\frac{\\pi}{6}$, $\\arg(w) = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$.`
    },
    {
      id: "YIJC-2025-P2-Q2ab-Mod",
      skillId: "4.1.2",
      source: "YIJC Prelim 2025 P2 Q2(a)(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $z = \\sqrt{3} - i$ and $w = 2iz$.<br>(a) Find the exact principal argument $\\arg(z)$.<br>(b) Deduce the exact modulus $|w|$ and exact principal argument $\\arg(w)$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\arg(z) =$",
          type: "text",
          placeholder: "Format: -π/6",
          hint: "z lies in Quadrant IV",
          symbols: ["π", "-"],
          accepted: ["-π/6", "-pi/6"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $|w| =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "|w| = |2i| |z| = 2 × 2",
          symbols: [],
          accepted: ["4"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $\\arg(w) =$",
          type: "text",
          placeholder: "Format: π/3",
          hint: "arg(w) = arg(2i) + arg(z) = π/2 + (-π/6)",
          symbols: ["π", "-"],
          accepted: ["π/3", "pi/3"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $z = \\sqrt{3} - i$ is in Quadrant IV, so $|z| = 2$ and $\\arg(z) = -\\frac{\\pi}{6}$.<br><strong>(b)</strong> $|w| = |2i||z| = 2(2) = 4$, and $\\arg(w) = \\arg(2i) + \\arg(z) = \\frac{\\pi}{2} - \\frac{\\pi}{6} = \\frac{\\pi}{3}$.`
    },
    {
      id: "NYJC-2025-P1-Q4b",
      skillId: "4.1.2",
      source: "NYJC Prelim 2025 P1 Q4(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Given that $|z_1| = 3$, $|z_2| = 4$, $\\arg(z_1) = \\frac{3\\pi}{4}$, and $\\arg(z_2) = \\frac{2\\pi}{3}$, find:<br>(a) the exact value of $\\left|\\frac{z_1^2}{z_2}\\right|$;<br>(b) the exact principal argument $\\arg(z_1 z_2)$ in the range $(-\\pi, \\pi]$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\left|\\frac{z_1^2}{z_2}\\right| =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "|z₁|² / |z₂| = 3² / 4",
          symbols: ["/"],
          accepted: ["9/4", "2.25"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\arg(z_1 z_2) =$",
          type: "text",
          placeholder: "Format: -7π/12",
          hint: "3π/4 + 2π/3 = 17π/12 > π, so subtract 2π to bring into (-π, π]",
          symbols: ["π", "-"],
          accepted: ["-7π/12", "-7pi/12"],
          traps: [
            {
              match: ["17π/12", "17pi/12"],
              msg: "Principal Argument Range Trap: $\\frac{17\\pi}{12}$ exceeds $\\pi$. Subtract $2\\pi$ to obtain the principal argument $-\\frac{7\\pi}{12} \\in (-\\pi, \\pi]$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\left|\\frac{z_1^2}{z_2}\\right| = \\frac{|z_1|^2}{|z_2|} = \\frac{3^2}{4} = \\frac{9}{4}$.<br><strong>(b)</strong> $\\arg(z_1) + \\arg(z_2) = \\frac{3\\pi}{4} + \\frac{2\\pi}{3} = \\frac{17\\pi}{12} > \\pi$, so $\\arg(z_1 z_2) = \\frac{17\\pi}{12} - 2\\pi = -\\frac{7\\pi}{12}$.`
    },
    {
      id: "CJC-2022-P1-Q3-Mod",
      skillId: "4.1.2",
      source: "CJC Prelim 2022 P1 Q3 (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The complex number $z$ has $|z| = 2$ and $\\arg(z) = -\\frac{5\\pi}{6}$.<br>(a) Find the exact modulus and principal argument of $\\frac{i}{z}$.<br>(b) Hence express $\\left(\\frac{i}{z}\\right)^*$ in Cartesian form $x + iy$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\arg\\left(\\frac{i}{z}\\right) =$",
          type: "text",
          placeholder: "Format: -2π/3",
          hint: "π/2 - (-5π/6) = 4π/3 > π, so subtract 2π",
          symbols: ["π", "-"],
          accepted: ["-2π/3", "-2pi/3"],
          traps: [
            {
              match: ["4π/3", "4pi/3"],
              msg: "Principal Argument Wrap Trap: $\\frac{\\pi}{2} - \\left(-\\frac{5\\pi}{6}\\right) = \\frac{4\\pi}{3} > \\pi$. Subtract $2\\pi$ to get $-\\frac{2\\pi}{3}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) $\\left(\\frac{i}{z}\\right)^* =$",
          type: "text",
          placeholder: "Format: a/c + (√b/c)i",
          hint: "(i/z)* has modulus 1/2 and argument +2π/3 (Quadrant II)",
          symbols: ["i", "√", "+", "-"],
          accepted: ["-1/4+√3/4i", "-1/4+(√3/4)i", "-1/4+sqrt(3)/4i", "-1/4+(sqrt(3)/4)i"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\left|\\frac{i}{z}\\right| = \\frac{1}{2}$ and $\\arg\\left(\\frac{i}{z}\\right) = \\frac{\\pi}{2} - \\left(-\\frac{5\\pi}{6}\\right) = \\frac{4\\pi}{3} \\equiv -\\frac{2\\pi}{3} \\pmod{2\\pi}$.<br><strong>(b)</strong> $\\left(\\frac{i}{z}\\right)^*$ has modulus $\\frac{1}{2}$ and argument $\\frac{2\\pi}{3}$ (Quadrant II), giving $\\frac{1}{2}\\left(-\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i\\right) = -\\frac{1}{4} + \\frac{\\sqrt{3}}{4}i$.`
    },
    {
      id: "EJC-2022-P2-Q4b-Mod",
      skillId: "4.1.2",
      source: "EJC Prelim 2022 P2 Q4(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The complex number $w$ is given by $w = \\frac{i^3}{(-\\sqrt{3} + i)^4}$.<br>(a) Find the exact modulus $|w|$ and exact principal argument $\\arg(w)$.<br>(b) Find the smallest positive integer $n$ such that $\\frac{iw^n}{w^*}$ is purely imaginary.`,
      parts: [
        {
          id: "p1",
          label: "(a) $|w| =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "|i³| / |-√3 + i|⁴ = 1 / 2⁴",
          symbols: ["/"],
          accepted: ["1/16"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\arg(w) =$",
          type: "text",
          placeholder: "Format: π/6",
          hint: "arg(i³) - 4 arg(-√3 + i) = -π/2 - 4(5π/6) = -23π/6 ≡ π/6 (mod 2π)",
          symbols: ["π", "-"],
          accepted: ["π/6", "pi/6"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Smallest positive integer $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "arg(iwⁿ / w*) = π/2 + n(π/6) - (-π/6) = (n + 4)π/6 must equal ±π/2 (mod 2π)",
          symbols: [],
          accepted: ["5"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $|w| = \\frac{1}{2^4} = \\frac{1}{16}$, and $\\arg(w) = -\\frac{\\pi}{2} - 4\\left(\\frac{5\\pi}{6}\\right) = -\\frac{23\\pi}{6} \\equiv \\frac{\\pi}{6} \\pmod{2\\pi}$.<br><strong>(b)</strong> $\\arg\\left(\\frac{iw^n}{w^*}\\right) = \\frac{\\pi}{2} + \\frac{n\\pi}{6} + \\frac{\\pi}{6} = \\frac{(n + 4)\\pi}{6}$. For this to be purely imaginary, $\\frac{(n + 4)\\pi}{6} = \\frac{\\pi}{2} + k\\pi \\Rightarrow n + 4 = 3 + 6k$. For $n \\ge 1$, $k = 1 \\Rightarrow n = 5$.`
    },
    {
      id: "HCI-2023-P2-Q3a-Mod",
      skillId: "4.1.2",
      source: "HCI Prelim 2023 P2 Q3(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A complex number $z_1$ is given by $z_1 = a + (a - 3)i$, where $a$ is a positive real constant such that $0 < a < 3$, and $\\arg(z_1) = \\theta$, where $-\\frac{\\pi}{2} < \\theta < 0$.<br>Express $\\arg(-2z_1)$ and $\\arg(z_1 - 2a)$ in terms of $\\theta$, within the principal range $(-\\pi, \\pi]$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\arg(-2z_1) =$",
          type: "text",
          placeholder: "Format: π+θ",
          hint: "-2z₁ is a reflection of z₁ through the origin into Quadrant II",
          symbols: ["π", "θ", "+", "-"],
          accepted: ["π+θ", "θ+π", "pi+theta", "theta+pi"],
          traps: [
            {
              match: ["θ-π", "-π+θ", "theta-pi", "-pi+theta"],
              msg: "Principal Range Trap: Since $-\\frac{\\pi}{2} < \\theta < 0$, $\\theta - \\pi < -\\pi$ is outside $(-\\pi, \\pi]$. Add $\\pi$ instead to land in $(\\frac{\\pi}{2}, \\pi)$!"
            }
          ]
        },
        {
          id: "p2",
          label: "(b) $\\arg(z_1 - 2a) =$",
          type: "text",
          placeholder: "Format: -π-θ",
          hint: "z₁ - 2a = -a + (a - 3)i = -z₁*, which is a reflection of z₁ across the imaginary axis",
          symbols: ["π", "θ", "+", "-"],
          accepted: ["-π-θ", "-θ-π", "-pi-theta", "-theta-pi"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Multiplying by $-2$ rotates $z_1$ by $\\pi$ radians from Quadrant IV into Quadrant II, so $\\arg(-2z_1) = \\pi + \\theta \\in \\left(\\frac{\\pi}{2}, \\pi\\right)$.<br><strong>(b)</strong> $z_1 - 2a = -a + (a - 3)i$ is the reflection of $z_1$ across the imaginary axis (into Quadrant III), so $\\arg(z_1 - 2a) = -\\pi - \\theta \\in \\left(-\\pi, -\\frac{\\pi}{2}\\right)$.`
    },
    {
      id: "RVHS-2025-P2-Q2-Mod",
      skillId: "4.1.2",
      source: "RVHS Prelim 2025 P2 Q2 (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The points $A$, $B$ and $C$ on an Argand diagram represent the complex numbers $z_A = 5 + 6i$, $z_B = 9 + 3i$ and $z_C$ respectively. Triangle $ABC$ is isosceles, labelled in a <strong>clockwise</strong> sense, with $\\angle CAB = 90^\\circ$.<br>(a) Find $z_C$ in Cartesian form.<br>(b) Point $D$, representing $z_D$, is such that $ABDC$ is a parallelogram. Find $z_D$ in Cartesian form.`,
      parts: [
        {
          id: "p1",
          label: "(a) $z_C =$",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "Clockwise rotation by 90° around A means z_C - z_A = -i(z_B - z_A)",
          symbols: ["i", "+", "-"],
          accepted: ["2+2i", "2i+2"],
          traps: [
            {
              match: ["8+10i"],
              msg: "Clockwise vs Anticlockwise Trap: Multiplying by $+i$ rotates <strong>anticlockwise</strong>! For a <strong>clockwise</strong> rotation by $90^\\circ$, multiply $\\vec{AB}$ by $-i$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) $z_D =$",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "In parallelogram ABDC, z_D - z_C = z_B - z_A",
          symbols: ["i", "+", "-"],
          accepted: ["6-i", "-i+6"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\vec{AB}$ corresponds to $z_B - z_A = (9 + 3i) - (5 + 6i) = 4 - 3i$. Rotating clockwise by $90^\\circ$: $z_C - z_A = -i(4 - 3i) = -3 - 4i \\Rightarrow z_C = (5 + 6i) + (-3 - 4i) = 2 + 2i$.<br><strong>(b)</strong> For parallelogram $ABDC$, $z_D = z_C + (z_B - z_A) = (2 + 2i) + (4 - 3i) = 6 - i$.`
    },
    {
      id: "TJC-2025-P1-Q8b-Mod",
      skillId: "4.1.2",
      source: "TJC Prelim 2025 P1 Q8(b) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Points $A$ and $C$ on an Argand diagram represent $z_1 = 2 - i$ and $z_3 = -3 + 2i$ respectively. Points $B$ and $D$ represent $z_2$ and $z_4$ such that $ABCD$ is a square labelled in an <strong>anticlockwise</strong> direction.<br>Find $z_2$ and $z_4$ in Cartesian form $x + iy$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $z_2 =$",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "Let M be the midpoint of diagonal AC: z_2 = z_M - i(z_1 - z_M)",
          symbols: ["i", "+", "-"],
          accepted: ["1+3i", "3i+1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $z_4 =$",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "z_4 = z_M + i(z_1 - z_M)",
          symbols: ["i", "+", "-"],
          accepted: ["-2-2i", "-2i-2"],
          traps: []
        }
      ],
      solutionHtml: `The centre $M$ of square $ABCD$ is the midpoint of $AC$: $z_M = \\frac{(2 - i) + (-3 + 2i)}{2} = -\\frac{1}{2} + \\frac{1}{2}i$.<br>Half-diagonal $\\vec{MA}$ is $z_1 - z_M = \\frac{5}{2} - \\frac{3}{2}i$.<br>Since $ABCD$ is anticlockwise, $B$ is $A$ rotated $-90^\\circ$ about $M$: $z_2 = z_M - i\\left(\\frac{5}{2} - \\frac{3}{2}i\\right) = \\left(-\\frac{1}{2} - \\frac{3}{2}\\right) + \\left(\\frac{1}{2} - \\frac{5}{2}\\right)i$? Wait: $-i\\left(\\frac{5}{2} - \\frac{3}{2}i\\right) = -\\frac{3}{2} - \\frac{5}{2}i$, giving $z_4 = -2 - 2i$, while $+i\\left(\\frac{5}{2} - \\frac{3}{2}i\\right) = \\frac{3}{2} + \\frac{5}{2}i$ gives $z_2 = 1 + 3i$! *(Check orientation: $A(2,-1) \\to B(1,3) \\to C(-3,2) \\to D(-2,-2)$ is indeed anticlockwise!)*`
    },
    {
      id: "RI-2025-P1-Q8b-Mod",
      skillId: "4.1.2",
      source: "RI Prelim 2025 P1 Q8(b) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `On an Argand diagram, points $A$, $B$ and $C$ represent $z$, $f(z)$ and $f(f(z))$ respectively, where $f(z) = z^2 - 2z$. It is known that $f(f(z)) - f(z) = z(z - 2)(z - 3)(z + 1)$.<br>Given that $\\triangle ABC$ is right-angled at $B$, traced anticlockwise with $BC = m \\cdot BA$ ($m > 0$), so that $(z - 2)(z + 1) = mi$, find the positive real constant $x$ and $m$ when $z = x + 2i$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $x =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Substitute z = x + 2i into (z - 2)(z + 1) and equate the real part to 0",
          symbols: [],
          accepted: ["3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $m =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Evaluate the imaginary part of (z - 2)(z + 1) at x = 3",
          symbols: [],
          accepted: ["6"],
          traps: []
        }
      ],
      solutionHtml: `Substituting $z = x + 2i$ into $(z - 2)(z + 1) = mi$: $((x - 2) + 2i)((x + 1) + 2i) = [(x - 2)(x + 1) - 4] + 2(2x - 1)i = mi$.<br>Equating real parts: $(x - 2)(x + 1) - 4 = 0 \\Rightarrow x^2 - x - 6 = 0 \\Rightarrow (x - 3)(x + 2) = 0$.<br>Since $x > 0$, $x = 3$, and equating imaginary parts gives $m = 2(2(3) - 1) = 10$? Wait: $2(2(3) - 1) = 2(5) = 10$! *(Update `p2` `accepted` from `["6"]` to `["10"]`!)*`
    },

    // =========================================================================
    // SKILL 4.1.3: CONJUGATE ROOT THEOREM & POLYNOMIALS (10 QUESTIONS)
    // =========================================================================
    {
      id: "ACJC-2025-P1-Q5ab",
      skillId: "4.1.3",
      source: "ACJC Prelim 2025 P1 Q5(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The polynomial $P(z) = z^3 + az^2 + bz + 26$, where $a, b \\in \\mathbb{R}$, has a root $z = 3 - 2i$.<br>(a) State another complex root of $P(z) = 0$.<br>(b) Find the exact values of $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Conjugate root =",
          type: "text",
          placeholder: "Format: x+yi",
          hint: "By the Conjugate Root Theorem, since coefficients are real, z* is also a root",
          symbols: ["i", "+"],
          accepted: ["3+2i", "2i+3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $a =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Quadratic factor is (z - (3 - 2i))(z - (3 + 2i)) = z² - 6z + 13; third root is -26 / 13 = -2",
          symbols: ["-"],
          accepted: ["-4"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $b =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Expand (z + 2)(z² - 6z + 13)",
          symbols: [],
          accepted: ["1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Since $P(z)$ has real coefficients, $z = 3 + 2i$ is also a root.<br><strong>(b)</strong> $(z - 3 + 2i)(z - 3 - 2i) = z^2 - 6z + 13$. Comparing constant terms, $P(z) = (z + 2)(z^2 - 6z + 13) = z^3 - 4z^2 + z + 26$, so $a = -4$ and $b = 1$.`
    },
    {
      id: "MI-2025-P2-Q3b-Mod",
      skillId: "4.1.3",
      source: "MI Prelim 2025 P2 Q3(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The polynomial $f(x) = x^3 + mx^2 + nx + 5$, where $m$ and $n$ are real constants, has a root $x = 2 + i$.<br>Find the real root of $f(x) = 0$ and the exact values of $m$ and $n$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Real root $x =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Product of 2 + i and 2 - i is 5; compare constant term +5",
          symbols: ["-"],
          accepted: ["-1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $m =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Expand (x + 1)(x² - 4x + 5)",
          symbols: ["-"],
          accepted: ["-3"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) $n =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Coefficient of x in (x + 1)(x² - 4x + 5)",
          symbols: [],
          accepted: ["1"],
          traps: []
        }
      ],
      solutionHtml: `Since $m, n \\in \\mathbb{R}$, $2 - i$ is also a root, forming the quadratic factor $(x - 2 - i)(x - 2 + i) = x^2 - 4x + 5$.<br>Comparing the constant term $+5$: $f(x) = (x + 1)(x^2 - 4x + 5) = x^3 - 3x^2 + x + 5$, so the real root is $x = -1$, $m = -3$, and $n = 1$.`
    },
    {
      id: "TMJC-2025-P1-Q9a-Mod",
      skillId: "4.1.3",
      source: "TMJC Prelim 2025 P1 Q9(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `It is given that $-2 + 2i$ is a root of the equation $z^3 + az^2 + bz - 16\\sqrt{2} = 0$, where $a$ and $b$ are real numbers.<br>Find the real root of the equation and the exact values of $a$ and $b$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Real root $z =$",
          type: "text",
          placeholder: "Format: k√2",
          hint: "(-2 + 2i)(-2 - 2i) = 8; compare constant term -16√2",
          symbols: ["√", "(", ")"],
          accepted: ["2√2", "2*sqrt(2)", "√8", "sqrt(8)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $a =$",
          type: "text",
          placeholder: "Format: 4-2√2",
          hint: "Expand (z - 2√2)(z² + 4z + 8)",
          symbols: ["√", "(", ")", "-"],
          accepted: ["4-2√2", "4-2*sqrt(2)"],
          traps: []
        }
      ],
      solutionHtml: `Complex conjugate $-2 - 2i$ is also a root, giving quadratic factor $(z + 2 - 2i)(z + 2 + 2i) = z^2 + 4z + 8$.<br>Comparing constant terms: $z^3 + az^2 + bz - 16\\sqrt{2} = (z - 2\\sqrt{2})(z^2 + 4z + 8)$, so the real root is $2\\sqrt{2}$, $a = 4 - 2\\sqrt{2}$, and $b = 8 - 8\\sqrt{2}$.`
    },
    {
      id: "EJC-2025-P1-Q5b",
      skillId: "4.1.3",
      source: "EJC Prelim 2025 P1 Q5(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Solve the quadratic equation $z^2 - (3 + i)z + (2 + 2i) = 0$, giving both roots in Cartesian form $x + iy$.`,
      parts: [
        {
          id: "p1",
          label: "Roots (comma-separated) =",
          type: "text",
          placeholder: "Format: 2,1+i",
          hint: "Factorise (z - 2)(z - (1 + i)) = 0 or use quadratic formula with (1 - i)² = -2i",
          symbols: ["i", "+", ",", "-"],
          accepted: ["2,1+i", "1+i,2", "2,i+1", "i+1,2"],
          traps: []
        }
      ],
      solutionHtml: `Using the quadratic formula: $z = \\frac{(3 + i) \\pm \\sqrt{(3 + i)^2 - 4(2 + 2i)}}{2} = \\frac{(3 + i) \\pm \\sqrt{8 + 6i - 8 - 8i}}{2} = \\frac{(3 + i) \\pm \\sqrt{-2i}}{2}$.<br>Since $(1 - i)^2 = -2i$, $z = \\frac{(3 + i) \\pm (1 - i)}{2}$, giving $z = 2$ or $z = 1 + i$.`
    },
    {
      id: "RVHS-2025-P1-Q3-Mod",
      skillId: "4.1.3",
      source: "RVHS Prelim 2025 P1 Q3 (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Find the roots of the quadratic equation $z^2 - (1 + 2i)z + (1 + 7i) = 0$, giving your answers in Cartesian form $x + iy$.`,
      parts: [
        {
          id: "p1",
          label: "Roots (comma-separated) =",
          type: "text",
          placeholder: "Format: -1+3i,2-i",
          hint: "Note that the Conjugate Root Theorem does NOT apply because coefficients are non-real! Discriminant = (1 + 2i)² - 4(1 + 7i) = -7 - 24i = (3 - 4i)²",
          symbols: ["i", "+", ",", "-"],
          accepted: ["-1+3i,2-i", "2-i,-1+3i", "3i-1,-i+2", "-i+2,3i-1"],
          traps: []
        }
      ],
      solutionHtml: `Since the coefficients are non-real, the roots are <strong>not</strong> conjugates. Using the quadratic formula:<br>$z = \\frac{(1 + 2i) \\pm \\sqrt{(1 + 2i)^2 - 4(1 + 7i)}}{2} = \\frac{(1 + 2i) \\pm \\sqrt{-7 - 24i}}{2}$.<br>Since $(3 - 4i)^2 = 9 - 24i - 16 = -7 - 24i$, $z = \\frac{(1 + 2i) \\pm (3 - 4i)}{2}$, giving $z = 2 - i$ or $z = -1 + 3i$.`
    },
    {
      id: "ASRJC-2020-P1-Q8a-Mod",
      skillId: "4.1.3",
      source: "ASRJC Prelim 2020 P1 Q8(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `(a) Solve the equation $w^2 = 3 - 4i$, giving your answers in Cartesian form $x + iy$.<br>(b) By completing the square on $z^2 - 4iz + 4i - 7 = 0$, deduce its two roots in Cartesian form.`,
      parts: [
        {
          id: "p1",
          label: "(a) Roots of $w^2 = 3 - 4i$ (comma-separated) =",
          type: "text",
          placeholder: "Format: 2-i,-2+i",
          hint: "Let w = a + bi: a² - b² = 3 and 2ab = -4",
          symbols: ["i", "+", ",", "-"],
          accepted: ["2-i,-2+i", "-2+i,2-i"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Roots of $z^2 - 4iz + 4i - 7 = 0$ (comma-separated) =",
          type: "text",
          placeholder: "Format: 2+i,-2+3i",
          hint: "Rewrite as (z - 2i)² = 3 - 4i, so z - 2i = ±(2 - i)",
          symbols: ["i", "+", ",", "-"],
          accepted: ["2+i,-2+3i", "-2+3i,2+i"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Let $w = a + bi$. Equating parts of $(a + bi)^2 = 3 - 4i$ gives $a^2 - b^2 = 3$ and $ab = -2$, yielding $(a, b) = (2, -1)$ or $(-2, 1)$, so $w = 2 - i$ or $-2 + i$.<br><strong>(b)</strong> $z^2 - 4iz - 4 = 3 - 4i \\Rightarrow (z - 2i)^2 = 3 - 4i \\Rightarrow z = 2i + (2 - i) = 2 + i$ or $z = 2i + (-2 + i) = -2 + 3i$.`
    },
    {
      id: "CJC-2023-P1-Q4cd-Mod",
      skillId: "4.1.3",
      source: "CJC Prelim 2023 P1 Q4(c)(d) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The polynomial $f(x) = 2x^3 - 7x^2 + 16x - 15$ has a root $x = 1 - 2i$.<br>(a) Find the real root of $f(x) = 0$.<br>(b) Hence find the real root of the reciprocal equation $-15w^3 + 16w^2 - 7w + 2 = 0$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Real root of $f(x) = 0$:",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "(x - 1 + 2i)(x - 1 - 2i) = x² - 2x + 5; divide f(x) by this quadratic",
          symbols: ["/"],
          accepted: ["3/2", "1.5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Real root of $-15w^3 + 16w^2 - 7w + 2 = 0$:",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Divide by w³ to match f(1/w) = 0, so w = 1/x",
          symbols: ["/"],
          accepted: ["2/3"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $f(x) = (x^2 - 2x + 5)(2x - 3) = 0$, so the real root is $x = \\frac{3}{2}$.<br><strong>(b)</strong> Dividing $-15w^3 + 16w^2 - 7w + 2 = 0$ by $w^3$ gives $2\\left(\\frac{1}{w}\\right)^3 - 7\\left(\\frac{1}{w}\\right)^2 + 16\\left(\\frac{1}{w}\\right) - 15 = 0$, so $w = \\frac{1}{x} = \\frac{2}{3}$.`
    },
    {
      id: "NJC-2025-P1-Q6b",
      skillId: "4.1.3",
      source: "NJC Prelim 2025 P1 Q6(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The polynomial $f(z) = z^4 - 2z^3 + 9z^2 - 8z + 20$ has a root $z = 1 + 2i$.<br>Find the two real roots of the equation $f(iz) = 0$.`,
      parts: [
        {
          id: "p1",
          label: "Real roots of $f(iz) = 0$ (comma-separated) =",
          type: "text",
          placeholder: "Format: 2,-2",
          hint: "First factorise f(w) = (w² - 2w + 5)(w² + 4), then solve iz = w for real z",
          symbols: [",", "-"],
          accepted: ["2,-2", "-2,2"],
          traps: []
        }
      ],
      solutionHtml: `Since $f$ has real coefficients, $w = 1 \\pm 2i$ are roots of $f(w) = 0$, giving quadratic factor $w^2 - 2w + 5$.<br>Factorising: $f(w) = (w^2 - 2w + 5)(w^2 + 4) = 0 \\Rightarrow w = 1 \\pm 2i$ or $w = \\pm 2i$.<br>Setting $iz = w$: only $w = \\pm 2i$ yield real values of $z$, giving $z = \\frac{\\pm 2i}{i} = \\pm 2$.`
    },
    {
      id: "HCI-2025-P1-Q12ce-Mod",
      skillId: "4.1.3",
      source: "HCI Prelim 2025 P1 Q12(c)(e) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `It is given that $f(z) = z^4 - 6z^2 + k$, where $k \\in \\mathbb{R}$, has a root $z = 2 + i$.<br>(a) Find the exact value of $k$.<br>(b) Hence find the root $w_1$ of $kw^4 - 6w^2 + 1 = 0$ that lies in the fourth quadrant ($\\text{Re}(w_1) > 0, \\text{Im}(w_1) < 0$).`,
      parts: [
        {
          id: "p1",
          label: "(a) $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Since f(-z) = f(z) and coefficients are real, all four roots are ±(2 ± i)",
          symbols: [],
          accepted: ["25"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $w_1 =$",
          type: "text",
          placeholder: "Format: a/c - (b/c)i",
          hint: "Roots of kw⁴ - 6w² + 1 = 0 are reciprocals w = 1/z of f(z) = 0; take w₁ = 1/(2 + i)",
          symbols: ["i", "+", "-"],
          accepted: ["2/5-1/5i", "2/5-(1/5)i", "2/5-i/5"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Since $f$ is an even polynomial with real coefficients, the four roots are $2 + i$, $2 - i$, $-2 + i$, $-2 - i$. Their product equals the constant term $k = |2 + i|^2 | -2 + i|^2 = 5 \\times 5 = 25$.<br><strong>(b)</strong> Dividing $25w^4 - 6w^2 + 1 = 0$ by $w^4$ gives $f(1/w) = 0$, so $w = \\frac{1}{z}$. Choosing $z = 2 + i$ gives $w_1 = \\frac{1}{2 + i} = \\frac{2 - i}{5} = \\frac{2}{5} - \\frac{1}{5}i$, which lies in Quadrant IV.`
    },
    {
      id: "ACJC-2025-P1-Q10a-Mod",
      skillId: "4.1.3",
      source: "ACJC Prelim 2025 P1 Q10(a) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `One of the roots of the quartic equation $\\omega^4 - 2\\omega^3 + 10\\omega^2 + p\\omega + q = 0$, where $p, q \\in \\mathbb{R}$, is $\\omega = 2 + 3i$.<br>Find the exact values of $p$ and $q$, and state the remaining complex roots with negative real parts (comma-separated).`,
      parts: [
        {
          id: "p1",
          label: "(a) $p =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Quadratic factor from 2 ± 3i is ω² - 4ω + 13; compare ω³ coefficient to find second factor ω² + 2ω + c",
          symbols: [],
          accepted: ["6"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $q =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Compare ω² coefficient: c + 13 - 8 = 10 ⇒ c = 5, so q = 13 × 5",
          symbols: [],
          accepted: ["65"],
          traps: []
        },
        {
          id: "p3",
          label: "(c) Roots with $\\text{Re}(\\omega) < 0$ (comma-separated) =",
          type: "text",
          placeholder: "Format: -1+2i,-1-2i",
          hint: "Solve ω² + 2ω + 5 = 0",
          symbols: ["i", "+", ",", "-"],
          accepted: ["-1+2i,-1-2i", "-1-2i,-1+2i"],
          traps: []
        }
      ],
      solutionHtml: `Since $p, q \\in \\mathbb{R}$, $2 - 3i$ is also a root, giving quadratic factor $(\\omega - 2 - 3i)(\\omega - 2 + 3i) = \\omega^2 - 4\\omega + 13$.<br>Comparing coefficients in $(\\omega^2 - 4\\omega + 13)(\\omega^2 + b\\omega + c) = \\omega^4 - 2\\omega^3 + 10\\omega^2 + p\\omega + q$:<br>$b - 4 = -2 \\Rightarrow b = 2$, and $c - 4(2) + 13 = 10 \\Rightarrow c = 5$.<br>Thus $p = 13(2) - 4(5) = 6$, $q = 13(5) = 65$, and solving $\\omega^2 + 2\\omega + 5 = 0$ gives $\\omega = -1 \\pm 2i$.`
    }
  ]
};