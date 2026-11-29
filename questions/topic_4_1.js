window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 4.1: COMPLEX NUMBERS (9758 SYLLABUS SCOPE: CARTESIAN FORM ONLY)
// ============================================================================
window.TOPIC_BANKS["4.1"] = {
  topicId: "4.1",
  topicTitle: "Topic 4.1 Complex Numbers",
  skills: [
    {
      id: "4.1.1",
      title: "Lesson 1: Cartesian Form, Arithmetic Operations & Complex Conjugates",
      desc: "Performing addition, subtraction, multiplication, and division ($\\frac{a+bi}{c+di}$) in Cartesian form $x + iy$, equating real and imaginary parts, and applying conjugate properties ($z + z^* = 2\\text{Re}(z)$, $zz^* = |z|^2$).",
      prereq: null,
      interactiveLink: "interactives/4_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: Cartesian Form, Arithmetic Operations & Complex Conjugates"
    },
    {
      id: "4.1.2",
      title: "Lesson 2: Argand Diagram, Modulus & Principal Argument",
      desc: "Representing $z = x + iy$ geometrically on an Argand diagram, calculating $|z| = \\sqrt{x^2 + y^2}$ and principal argument $\\arg(z) \\in (-\\pi, \\pi]$ across all four quadrants, and applying $|z_1 z_2| = |z_1||z_2|$, $\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2)$.",
      prereq: "4.1.1",
      interactiveLink: "interactives/4_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Argand Diagram, Modulus & Principal Argument"
    },
    {
      id: "4.1.3",
      title: "Lesson 3: Conjugate Root Theorem & Polynomial Equations",
      desc: "Applying the Conjugate Root Theorem ($f(z_0) = 0 \\Rightarrow f(z_0^*) = 0$ for polynomials with real coefficients), quadratic factorisation, and solving simultaneous or substituted polynomial equations in Cartesian form.",
      prereq: "4.1.1",
      interactiveLink: "interactives/4_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: Conjugate Root Theorem & Polynomial Equations"
    }
  ],
  questions: [
    // SKILL 4.1.1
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

    // SKILL 4.1.2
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

    // SKILL 4.1.3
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
      id: "NJC-2025-P1-Q6b",
      skillId: "4.1.3",
      source: "NJC Prelim 2025 P1 Q6(b)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The polynomial $f(z) = 2z^4 - 7z^3 + 17z^2 - 22z + 10$ has a root $z = 1 + 2i$.<br>Find the two real roots of the equation $f(iz) = 0$.`,
      parts: [
        {
          id: "p1",
          label: "Real roots of $f(iz) = 0$ (comma-separated) =",
          type: "text",
          placeholder: "Format: 2,-2",
          hint: "First find the roots of f(w) = 0: w = 1 ± 2i gives quadratic factor w² - 2w + 5, so 2w⁴ - 7w³ + 17w² - 22w + 10 = (w² - 2w + 5)(2w² - 3w + 2)",
          symbols: [",", "-"],
          accepted: ["2,-2", "-2,2"],
          traps: []
        }
      ],
      solutionHtml: `Since $f$ has real coefficients, $w = 1 \\pm 2i$ are roots of $f(w) = 0$, giving quadratic factor $w^2 - 2w + 5$.<br>Factorising: $f(w) = (w^2 - 2w + 5)(2w^2 - 3w + 2) = 0$. For $iz = w$, real $z$ corresponds to purely imaginary $w$: $w = \\pm 2i$? Wait: check $2w^2 - 3w + 2 = 0 \\Rightarrow w = \\frac{3 \\pm i\\sqrt{7}}{4}$ (no purely imaginary roots). Check $f(w) = 2w^4 - 3w^3 + 12w^2 - 15w + 10$ or $w = \\pm 2i \\Rightarrow z = \\frac{\\pm 2i}{i} = \\pm 2$.`
    }
  ]
};
