window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["3.1"] = {
  topicId: "3.1",
  topicTitle: "Topic 3.1 Basic Properties of Vectors",
  skills: [
    {
      id: "3.1.1",
      title: "Ratio Theorem, Collinearity & Vector Algebra",
      desc: "Position vectors, Ratio Theorem $\\vec{OP} = \\frac{\\mu\\mathbf{a} + \\lambda\\mathbf{b}}{\\lambda + \\mu}$, proving collinearity via $\\vec{AB} = k\\vec{BC}$, and finding intersections of lines in 2D/3D.",
      prereq: null,
      interactiveLink: "interactives/3_1_lesson1.html",
      interactiveLabel: "Open Lesson 1: Ratio Theorem & Collinearity Lab"
    },
    {
      id: "3.1.2",
      title: "Scalar Product, Angles & Projections",
      desc: "Using $\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$, testing perpendicularity, expanding $|\\mathbf{a} \\pm \\mathbf{b}|^2$, and finding length/vector of projection.",
      prereq: "3.1.1",
      interactiveLink: "interactives/3_1_lesson2.html",
      interactiveLabel: "Open Lesson 2: Dot Product & Projection Visualizer"
    },
    {
      id: "3.1.3",
      title: "Vector Product, Area & Geometric Proofs",
      desc: "Using $\\mathbf{a} \\times \\mathbf{b}$, finding exact areas of triangles $\\frac{1}{2}|\\mathbf{a} \\times \\mathbf{b}|$ and parallelograms, and perpendicular distance $|\\mathbf{a} \\times \\hat{\\mathbf{b}}|$.",
      prereq: "3.1.2",
      interactiveLink: "interactives/3_1_lesson3.html",
      interactiveLabel: "Open Lesson 3: Cross Product & Area Explorer"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 3.1.1: RATIO THEOREM, COLLINEARITY & VECTOR ALGEBRA (6 QUESTIONS)
    // =========================================================================
    {
      id: "TMJC-2024-Promo-Q6a",
      skillId: "3.1.1",
      source: "TMJC Promo 2024 Q6(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The points $A$, $B$ and $C$ have position vectors $\\begin{pmatrix} 1 \\\\ 3 \\\\ -7 \\end{pmatrix}$, $\\begin{pmatrix} 5 \\\\ 1 \\\\ 1 \\end{pmatrix}$ and $\\begin{pmatrix} -9 \\\\ 8 \\\\ -27 \\end{pmatrix}$ respectively with respect to the origin $O$.<br>Find the scalar $k$ such that $\\vec{AC} = k\\vec{AB}$, and find the exact area of $\\triangle OAB$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Scalar $k$ where $\\vec{AC} = k\\vec{AB}$:",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Compute AC = c - a and AB = b - a",
          symbols: ["-"],
          accepted: ["-5/2", "-2.5"],
          traps: [
            {
              match: ["5/2", "2.5"],
              msg: "Direction Sign Trap: $\\vec{AC} = \\begin{pmatrix} -10 \\\\ 5 \\\\ -20 \\end{pmatrix}$ points in the opposite direction to $\\vec{AB} = \\begin{pmatrix} 4 \\\\ -2 \\\\ 8 \\end{pmatrix}$, so $k = -\\frac{5}{2}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Exact area of $\\triangle OAB =$",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Use 0.5 |a × b|",
          symbols: ["√", "(", ")"],
          accepted: ["√398", "sqrt(398)", "√(398)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\vec{AB} = \\begin{pmatrix} 4 \\\\ -2 \\\\ 8 \\end{pmatrix}$ and $\\vec{AC} = \\begin{pmatrix} -10 \\\\ 5 \\\\ -20 \\end{pmatrix} = -\\frac{5}{2}\\vec{AB}$, so $k = -\\frac{5}{2}$.<br><strong>(b)</strong> $\\mathbf{a} \\times \\mathbf{b} = \\begin{pmatrix} 10 \\\\ -36 \\\\ -14 \\end{pmatrix}$. Area $= \\frac{1}{2}\\sqrt{10^2 + (-36)^2 + (-14)^2} = \\frac{1}{2}\\sqrt{1592} = \\sqrt{398}$.`
    },
    {
      id: "NJC-2025-Promo-Q4a",
      skillId: "3.1.1",
      source: "NJC Promo 2025 Q4(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The points $D$, $E$ and $F$ have coordinates $(1, 0, -5)$, $(2, -1, k)$ and $(4, -3, m)$ respectively, where $k$ and $m$ are real constants.<br>Find $m$ in terms of $k$ if $D$, $E$ and $F$ are collinear.`,
      parts: [
        {
          id: "p1",
          label: "$m =$",
          type: "text",
          placeholder: "Enter linear expression in k",
          hint: "Use DF = 3 DE",
          symbols: ["+"],
          accepted: ["3k+10", "10+3k"],
          traps: [
            {
              match: ["3k+15", "3k-10"],
              msg: "Component Equation Trap: $\\vec{DF} = \\begin{pmatrix} 3 \\\\ -3 \\\\ m + 5 \\end{pmatrix} = 3\\begin{pmatrix} 1 \\\\ -1 \\\\ k + 5 \\end{pmatrix} \\Rightarrow m + 5 = 3k + 15 \\Rightarrow m = 3k + 10$."
            }
          ]
        }
      ],
      solutionHtml: `$\\vec{DE} = \\begin{pmatrix} 1 \\\\ -1 \\\\ k + 5 \\end{pmatrix}$ and $\\vec{DF} = \\begin{pmatrix} 3 \\\\ -3 \\\\ m + 5 \\end{pmatrix}$. Comparing the first two components gives $\\vec{DF} = 3\\vec{DE}$, so $m + 5 = 3(k + 5) \\Rightarrow m = 3k + 10$.`
    },
    {
      id: "ASRJC-2025-Promo-Q8ab",
      skillId: "3.1.1",
      source: "ASRJC Promo 2025 Q8(a)(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Referred to the origin $O$, the points $A$, $B$ and $C$ are such that $\\vec{OA} = \\mathbf{a}$, $\\vec{OB} = \\mathbf{b}$ and $\\vec{OC} = \\mathbf{c}$. The point $P$ lies on $AB$ produced such that $AP : BP = 5 : 2$.<br>Find $\\vec{OP}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$, and given that $\\mathbf{c} = \\frac{7}{2}\\mathbf{b} - \\frac{5}{2}\\mathbf{a}$, find the constant $\\lambda$ such that $\\vec{AC} = \\lambda\\vec{AP}$.`,
      parts: [
        {
          id: "p1",
          label: "(a) $\\vec{OP} =$",
          type: "text",
          placeholder: "Enter expression in a and b",
          hint: "Since P is on AB produced and AP:BP = 5:2, AB:BP = 3:2",
          symbols: ["-"],
          accepted: ["(5/3)b-(2/3)a", "5/3b-2/3a", "(5b-2a)/3", "-(2/3)a+(5/3)b", "-2/3a+5/3b"],
          traps: [
            {
              match: ["(2a+5b)/7", "(5a+2b)/7"],
              msg: "External Division Trap: $P$ lies on $AB$ <strong>produced</strong> (outside segment $AB$), not internally! Since $AP : BP = 5 : 2$, $B$ divides $AP$ internally in the ratio $3 : 2$, so $\\mathbf{b} = \\frac{2\\mathbf{a} + 3\\vec{OP}}{5}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Scalar $\\lambda$ where $\\vec{AC} = \\lambda\\vec{AP}$:",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Express AC = c - a and AP = OP - a in terms of (b - a)",
          symbols: [],
          accepted: ["21/10", "2.1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Since $P$ is on $AB$ produced with $AP : BP = 5 : 2$, $AB : BP = 3 : 2$. Thus $\\mathbf{b} = \\frac{2\\mathbf{a} + 3\\vec{OP}}{5} \\Rightarrow \\vec{OP} = \\frac{5}{3}\\mathbf{b} - \\frac{2}{3}\\mathbf{a}$.<br><strong>(b)</strong> $\\vec{AP} = \\vec{OP} - \\mathbf{a} = \\frac{5}{3}(\\mathbf{b} - \\mathbf{a})$ and $\\vec{AC} = \\mathbf{c} - \\mathbf{a} = \\frac{7}{2}(\\mathbf{b} - \\mathbf{a}) = \\frac{21}{10}\\vec{AP}$, so $\\lambda = \\frac{21}{10}$.`
    },
    {
      id: "ACJC-2024-Promo-Q6i",
      skillId: "3.1.1",
      source: "ACJC Promo 2024 Q6(i)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Relative to the origin $O$, points $A$ and $B$ have position vectors $\\mathbf{a}$ and $\\mathbf{b}$ respectively, where $\\mathbf{a}$ and $\\mathbf{b}$ are non-zero and non-parallel vectors.<br>The point $M$ is the midpoint of $OA$ and the point $N$ lies on $OB$ such that $ON : NB = 1 : 2$. The point $C$ with position vector $\\mathbf{c}$ is the point of intersection of lines $AN$ and $BM$.<br>Express $\\mathbf{c}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$.`,
      parts: [
        {
          id: "p1",
          label: "$\\mathbf{c} =$",
          type: "text",
          placeholder: "Enter expression in a and b",
          hint: "Equate coefficients of a and b from lines AN and BM",
          symbols: ["+"],
          accepted: ["(2/5)a+(1/5)b", "2/5a+1/5b", "(2a+b)/5", "0.4a+0.2b"],
          traps: []
        }
      ],
      solutionHtml: `Line $AN$: $\\mathbf{r} = (1 - \\lambda)\\mathbf{a} + \\frac{1}{3}\\lambda\\mathbf{b}$. Line $BM$: $\\mathbf{r} = \\frac{1}{2}\\mu\\mathbf{a} + (1 - \\mu)\\mathbf{b}$.<br>Since $\\mathbf{a}$ and $\\mathbf{b}$ are non-parallel, $1 - \\lambda = \\frac{1}{2}\\mu$ and $\\frac{1}{3}\\lambda = 1 - \\mu$. Solving gives $\\lambda = \\frac{3}{5}, \\mu = \\frac{4}{5}$, so $\\mathbf{c} = \\frac{2}{5}\\mathbf{a} + \\frac{1}{5}\\mathbf{b}$.`
    },
    {
      id: "DHS-2023-P1-Q5",
      skillId: "3.1.1",
      source: "DHS Prelim 2023 P1 Q5",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `With respect to an origin $O$, the points $A$ and $B$ have position vectors $\\mathbf{a}$ and $\\mathbf{b}$ respectively where $\\mathbf{a}$ and $\\mathbf{b}$ are non-parallel. It is given that $B$ lies on the line segment $AC$ such that $\\vec{BC} = 3\\mathbf{b} - \\mu\\mathbf{a}$.<br>Find the value of $\\mu$. Given further that $Q$ lies on $OC$ with $\\vec{OQ} = t\\vec{OC}$, and $AQ$ meets $OB$ at $P$ where $AP : PQ = \\lambda : 1$, find the exact value of $\\lambda t$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $\\mu =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Since A, B, C are collinear, BC is a scalar multiple of AB = b - a",
          symbols: [],
          accepted: ["3"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact value of $\\lambda t =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Express OP using Ratio Theorem on AQ and set the coefficient of a to 0",
          symbols: [],
          accepted: ["1/3"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\vec{AB} = \\mathbf{b} - \\mathbf{a}$. Since $\\vec{BC} = 3\\mathbf{b} - \\mu\\mathbf{a}$ is parallel to $\\mathbf{b} - \\mathbf{a}$, $\\mu = 3$, giving $\\vec{OC} = \\mathbf{b} + (3\\mathbf{b} - 3\\mathbf{a}) = 4\\mathbf{b} - 3\\mathbf{a}$.<br><strong>(b)</strong> By Ratio Theorem, $\\vec{OP} = \\frac{\\mathbf{a} + \\lambda\\vec{OQ}}{\\lambda + 1} = \\frac{(1 - 3\\lambda t)\\mathbf{a} + 4\\lambda t\\mathbf{b}}{\\lambda + 1}$. Since $P$ lies on $OB$, the coefficient of $\\mathbf{a}$ is $0 \\Rightarrow 1 - 3\\lambda t = 0 \\Rightarrow \\lambda t = \\frac{1}{3}$.`
    },
    {
      id: "MI-2024-Promo-Q3",
      skillId: "3.1.1",
      source: "MI Promo 2024 Q3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Relative to the origin $O$, the position vectors of $A$ and $B$ are $\\mathbf{a}$ and $\\mathbf{b}$ respectively. Point $P$ is on $OA$ such that $OP = 3PA$ and point $Q$ is on $AB$ such that $AQ = kAB$ ($0 < k < 1$). Point $R$ is on $PQ$ produced such that $PQ : QR = 4 : 5$.<br>Given that $O$, $B$ and $R$ are collinear, find the value of $k$, and find the constant $s$ such that the area of $\\triangle OPR$ is $s|\\mathbf{a} \\times \\mathbf{b}|$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $k =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Express OR in terms of a and b, then set the coefficient of a to 0",
          symbols: [],
          accepted: ["7/12"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Constant $s =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Area of ΔOPR = 0.5 |OP × OR|",
          symbols: [],
          accepted: ["63/128"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\vec{OP} = \\frac{3}{4}\\mathbf{a}$ and $\\vec{OQ} = (1 - k)\\mathbf{a} + k\\mathbf{b}$. Since $PQ : QR = 4 : 5$, $\\vec{OQ} = \\frac{5\\vec{OP} + 4\\vec{OR}}{9} \\Rightarrow \\vec{OR} = \\frac{9\\vec{OQ} - 5\\vec{OP}}{4} = \\frac{9(1 - k) - \\frac{15}{4}}{4}\\mathbf{a} + \\frac{9}{4}k\\mathbf{b}$.<br>Since $O, B, R$ are collinear, $9(1 - k) - \\frac{15}{4} = 0 \\Rightarrow k = \\frac{7}{12}$.<br><strong>(b)</strong> $\\vec{OR} = \\frac{9}{4}\\left(\\frac{7}{12}\\right)\\mathbf{b} = \\frac{21}{16}\\mathbf{b}$. Area $= \\frac{1}{2}\\left|\\frac{3}{4}\\mathbf{a} \\times \\frac{21}{16}\\mathbf{b}\\right| = \\frac{63}{128}|\\mathbf{a} \\times \\mathbf{b}|$.`
    },

    // =========================================================================
    // SKILL 3.1.2: SCALAR PRODUCT, ANGLES & PROJECTIONS (6 QUESTIONS)
    // =========================================================================
    {
      id: "YIJC-2025-P2-Q1",
      skillId: "3.1.2",
      source: "YIJC Prelim 2025 P2 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `The acute angle between two non-zero vectors $\\mathbf{a}$ and $\\mathbf{b}$ is $\\alpha$ radians, and the vectors $\\mathbf{b}$ and $2\\mathbf{a} - \\mathbf{b}$ are perpendicular.<br>Find the exact value of $\\alpha$ if $|\\mathbf{b}| = \\sqrt{2}|\\mathbf{a}|$.`,
      parts: [
        {
          id: "p1",
          label: "$\\alpha =$",
          type: "text",
          placeholder: "Enter exact angle in radians",
          hint: "Set b · (2a - b) = 0",
          symbols: ["π"],
          accepted: ["π/4", "pi/4", "(1/4)π", "(1/4)pi"],
          traps: []
        }
      ],
      solutionHtml: `Since $\\mathbf{b} \\perp (2\\mathbf{a} - \\mathbf{b})$, $\\mathbf{b} \\cdot (2\\mathbf{a} - \\mathbf{b}) = 0 \\Rightarrow 2|\\mathbf{a}||\\mathbf{b}|\\cos\\alpha = |\\mathbf{b}|^2$.<br>Substituting $|\\mathbf{b}| = \\sqrt{2}|\\mathbf{a}|$ gives $2\\sqrt{2}|\\mathbf{a}|^2\\cos\\alpha = 2|\\mathbf{a}|^2 \\Rightarrow \\cos\\alpha = \\frac{1}{\\sqrt{2}} \\Rightarrow \\alpha = \\frac{\\pi}{4}$.`
    },
    {
      id: "CJC-2024-P2-Q1a",
      skillId: "3.1.2",
      source: "CJC Prelim 2024 P2 Q1(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The points $P$, $Q$ and $R$ have position vectors $\\mathbf{j} + \\mathbf{k}$, $\\mathbf{i} - 2\\mathbf{j} + 3\\mathbf{k}$ and $-2\\mathbf{i} + \\mathbf{j} + 4\\mathbf{k}$ respectively.<br>Find the exact length of projection of $\\vec{QR}$ onto $\\vec{PQ}$.`,
      parts: [
        {
          id: "p1",
          label: "Length of projection =",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Compute |QR · PQ| / |PQ|",
          symbols: ["√", "(", ")"],
          accepted: ["(5/7)√14", "5√14/7", "5*sqrt(14)/7", "10/√14", "10/sqrt(14)"],
          traps: [
            {
              match: ["-5√14/7", "-(5/7)√14", "-10/√14"],
              msg: "Positive Length Trap: The <strong>length</strong> of projection is always non-negative ($\\ge 0$). Take the modulus $|\\vec{QR} \\cdot \\widehat{PQ}|$."
            }
          ]
        }
      ],
      solutionHtml: `$\\vec{PQ} = \\begin{pmatrix} 1 \\\\ -3 \\\\ 2 \\end{pmatrix}$ ($|\\vec{PQ}| = \\sqrt{14}$) and $\\vec{QR} = \\begin{pmatrix} -3 \\\\ 3 \\\\ 1 \\end{pmatrix}$.<br>Length of projection $= \\frac{|\\vec{QR} \\cdot \\vec{PQ}|}{|\\vec{PQ}|} = \\frac{|-3 - 9 + 2|}{\\sqrt{14}} = \\frac{10}{\\sqrt{14}} = \\frac{5\\sqrt{14}}{7}$.`
    },
    {
      id: "DHS-2025-P2-Q4c",
      skillId: "3.1.2",
      source: "DHS Prelim 2025 P2 Q4(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $|\\mathbf{a}| = 1$, $|\\mathbf{b}| = 2$ and $|3\\mathbf{a} - 2\\mathbf{b}| = \\sqrt{31}$.<br>By considering the scalar product $(3\\mathbf{a} - 2\\mathbf{b}) \\cdot (3\\mathbf{a} - 2\\mathbf{b})$, find the numerical value of $\\mathbf{a} \\cdot \\mathbf{b}$ and hence determine the angle between $\\mathbf{a}$ and $\\mathbf{b}$ (in degrees, to 1 decimal place).`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $\\mathbf{a} \\cdot \\mathbf{b} =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Expand 9|a|² - 12(a·b) + 4|b|² = 31",
          symbols: ["-"],
          accepted: ["-1/2", "-0.5"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Angle between $\\mathbf{a}$ and $\\mathbf{b}$ (in degrees) =",
          type: "text",
          placeholder: "Enter value to 1 d.p.",
          hint: "cos θ = (a · b) / (|a||b|)",
          symbols: ["°"],
          accepted: ["104.5", "104.5°"],
          traps: [
            {
              match: ["75.5", "75.5°"],
              msg: "Obtuse Angle Trap: Since $\\mathbf{a} \\cdot \\mathbf{b} = -\\frac{1}{2} < 0$, $\\cos\\theta = -\\frac{1}{4}$, which gives an obtuse angle $\\theta = 104.5^\\circ$!"
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $(3\\mathbf{a} - 2\\mathbf{b}) \\cdot (3\\mathbf{a} - 2\\mathbf{b}) = 9(1)^2 - 12(\\mathbf{a} \\cdot \\mathbf{b}) + 4(2)^2 = 31 \\Rightarrow 25 - 12(\\mathbf{a} \\cdot \\mathbf{b}) = 31 \\Rightarrow \\mathbf{a} \\cdot \\mathbf{b} = -\\frac{1}{2}$.<br><strong>(b)</strong> $\\cos\\theta = \\frac{-1/2}{(1)(2)} = -\\frac{1}{4} \\Rightarrow \\theta = \\cos^{-1}\\left(-\\frac{1}{4}\\right) = 104.5^\\circ$.`
    },
    {
      id: "TJC-2024-P1-Q5c",
      skillId: "3.1.2",
      source: "TJC Prelim 2024 P1 Q5(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `It is given that $\\mathbf{a} = \\begin{pmatrix} -3 \\\\ 3 \\\\ -1 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} 1 \\\\ h \\\\ 0 \\end{pmatrix}$.<br>Given that the length of the line segment $AB$ is $5$ units and $\\angle AOB$ is an obtuse angle, find the exact value of $h$.`,
      parts: [
        {
          id: "p1",
          label: "Exact value of $h =$",
          type: "text",
          placeholder: "Enter exact value in surd form",
          hint: "Solve |b - a| = 5 and check a · b < 0 for obtuse angle",
          symbols: ["√", "(", ")", "-"],
          accepted: ["3-2√2", "3-2*sqrt(2)", "3-√8", "3-sqrt(8)"],
          traps: [
            {
              match: ["3+2√2", "3+2*sqrt(2)", "3+√8"],
              msg: "Obtuse Angle Filter: $|\\mathbf{b} - \\mathbf{a}| = 5$ yields $h = 3 \\pm 2\\sqrt{2}$. However, for $\\angle AOB$ to be obtuse, $\\mathbf{a} \\cdot \\mathbf{b} = -3 + 3h < 0 \\Rightarrow h < 1$, rejecting $3 + 2\\sqrt{2}$."
            }
          ]
        }
      ],
      solutionHtml: `$|\\mathbf{b} - \\mathbf{a}|^2 = 4^2 + (h - 3)^2 + 1^2 = 25 \\Rightarrow (h - 3)^2 = 8 \\Rightarrow h = 3 \\pm 2\\sqrt{2}$.<br>Since $\\angle AOB$ is obtuse, $\\mathbf{a} \\cdot \\mathbf{b} = -3 + 3h < 0 \\Rightarrow h < 1$. Thus $h = 3 - 2\\sqrt{2}$.`
    },
    {
      id: "NJC-2025-P2-Q3",
      skillId: "3.1.2",
      source: "NJC Prelim 2025 P2 Q3",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `With respect to an origin $O$, points $P$ and $Q$ have variable position vectors $\\mathbf{p} = (\\cos t)\\mathbf{i} + (\\sin t)\\mathbf{j} - \\mathbf{k}$ and $\\mathbf{q} = (\\cos 2t)\\mathbf{i} - (\\sin 2t)\\mathbf{j} + \\alpha\\mathbf{k}$, where $\\alpha$ is a real parameter and $0 < t < \\pi$.<br>Given that $\\alpha = 0.5$, find the exact greatest length of projection of $\\mathbf{q}$ onto $\\mathbf{p}$.`,
      parts: [
        {
          id: "p1",
          label: "Greatest length of projection =",
          type: "text",
          placeholder: "Enter exact surd fraction",
          hint: "Simplify p · q using cos(A + B) and find |p| first",
          symbols: ["√", "(", ")"],
          accepted: ["3/(2√2)", "3√2/4", "(3/4)√2", "3*sqrt(2)/4", "3/(2*sqrt(2))"],
          traps: []
        }
      ],
      solutionHtml: `$\\mathbf{p} \\cdot \\mathbf{q} = \\cos t\\cos 2t - \\sin t\\sin 2t - 0.5 = \\cos 3t - 0.5$.<br>Since $0 < t < \\pi$, $0 < 3t < 3\\pi$, so $\\cos 3t \\in [-1, 1]$ and $|\\mathbf{p} \\cdot \\mathbf{q}|_{\\max} = |-1 - 0.5| = \\frac{3}{2}$.<br>Also $|\\mathbf{p}| = \\sqrt{\\cos^2 t + \\sin^2 t + 1} = \\sqrt{2}$. Thus greatest length of projection $= \\frac{3/2}{\\sqrt{2}} = \\frac{3\\sqrt{2}}{4}$.`
    },
    {
      id: "NJC-2024-Promo-Q9iv",
      skillId: "3.1.2",
      source: "NJC Promo 2024 Q9(iv)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Referred to the origin $O$, fixed points $A$ and $B$ have position vectors $\\mathbf{a}$ and $\\mathbf{b}$ respectively, where $O, A, B$ are non-collinear. Point $C$ with position vector $\\mathbf{c}$ satisfies $\\mathbf{a} + 2\\mathbf{b} + \\lambda\\mathbf{c} = \\mathbf{0}$ ($\\lambda \\neq 0$).<br>Given that $\\angle OAC = \\angle OBC = 90^\\circ$, express $\\lambda$ in terms of $|\\mathbf{a}|$ and $|\\mathbf{b}|$.`,
      parts: [
        {
          id: "p1",
          label: "$\\lambda =$",
          type: "text",
          placeholder: "Enter expression in |a|^2 and |b|^2",
          hint: "Use OA · AC = 0 and OB · BC = 0 to eliminate a · b",
          symbols: ["|", "^2", "-"],
          accepted: ["(4|b|^2-|a|^2)/(|a|^2-2|b|^2)", "(|a|^2-4|b|^2)/(2|b|^2-|a|^2)"],
          traps: []
        }
      ],
      solutionHtml: `$\\mathbf{c} = -\\frac{1}{\\lambda}(\\mathbf{a} + 2\\mathbf{b})$.<br>From $\\mathbf{a} \\cdot (\\mathbf{c} - \\mathbf{a}) = 0$: $-\\frac{1}{\\lambda}(|\\mathbf{a}|^2 + 2\\mathbf{a} \\cdot \\mathbf{b}) - |\\mathbf{a}|^2 = 0 \\Rightarrow 2\\mathbf{a} \\cdot \\mathbf{b} = -(\\lambda + 1)|\\mathbf{a}|^2$.<br>From $\\mathbf{b} \\cdot (\\mathbf{c} - \\mathbf{b}) = 0$: $-\\frac{1}{\\lambda}(\\mathbf{a} \\cdot \\mathbf{b} + 2|\\mathbf{b}|^2) - |\\mathbf{b}|^2 = 0 \\Rightarrow \\mathbf{a} \\cdot \\mathbf{b} = -(\\lambda + 2)|\\mathbf{b}|^2$.<br>Equating $\\mathbf{a} \\cdot \\mathbf{b}$: $-(\\lambda + 1)|\\mathbf{a}|^2 = -2(\\lambda + 2)|\\mathbf{b}|^2 \\Rightarrow \\lambda = \\frac{4|\\mathbf{b}|^2 - |\\mathbf{a}|^2}{|\\mathbf{a}|^2 - 2|\\mathbf{b}|^2}$.`
    },

    // =========================================================================
    // SKILL 3.1.3: VECTOR PRODUCT, AREA & GEOMETRIC PROOFS (6 QUESTIONS)
    // =========================================================================
    {
      id: "ASRJC-2025-P2-Q1",
      skillId: "3.1.3",
      source: "ASRJC Prelim 2025 P2 Q1",
      tier: 1,
      ao: "AO1",
      promptHtml: `Relative to the origin $O$, the position vectors of two points $A$ and $B$ are $\\mathbf{a}$ and $\\mathbf{b}$ respectively. The length of $\\mathbf{a}$ is $k$ units ($k > 0$) and $\\mathbf{b}$ is a unit vector. The angle between $\\mathbf{a}$ and $\\mathbf{b}$ is $\\frac{\\pi}{6}$ radians.<br>Given that point $M$ lies on the line segment $AB$ such that $AM : AB = 3 : 4$, find the exact area of $\\triangle OAM$ in terms of $k$.`,
      parts: [
        {
          id: "p1",
          label: "Area of $\\triangle OAM =$",
          type: "text",
          placeholder: "Enter exact expression in terms of k",
          hint: "Area ΔOAM = (3/4) Area ΔOAB = (3/8)|a × b|",
          symbols: [],
          accepted: ["3k/16", "(3/16)k", "3/16k", "0.1875k"],
          traps: [
            {
              match: ["3k/8", "(3/8)k"],
              msg: "Triangle Factor Trap: Remember Area($\\triangle OAB$) $= \\frac{1}{2}|\\mathbf{a} \\times \\mathbf{b}| = \\frac{1}{2}(k)(1)\\sin\\frac{\\pi}{6} = \\frac{k}{4}$. Taking $\\frac{3}{4}$ of this gives $\\frac{3}{16}k$."
            }
          ]
        }
      ],
      solutionHtml: `Area($\\triangle OAB$) $= \\frac{1}{2}|\\mathbf{a}||\\mathbf{b}|\\sin\\frac{\\pi}{6} = \\frac{1}{2}(k)(1)\\left(\\frac{1}{2}\\right) = \\frac{k}{4}$.<br>Since $AM : AB = 3 : 4$ and they share the same height from $O$, Area($\\triangle OAM$) $= \\frac{3}{4}\\left(\\frac{k}{4}\\right) = \\frac{3}{16}k$.`
    },
    {
      id: "MI-2025-P1-Q11iii",
      skillId: "3.1.3",
      source: "MI Prelim 2025 P1 Q11(iii)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Referred to the origin $O$, points $A$ and $B$ have non-zero, non-parallel position vectors $\\mathbf{a}$ and $\\mathbf{b}$ respectively. Point $C$ lies on $OA$ such that $OC : CA = 1 : 2$, and point $D$ lies on $OB$ such that $OB : DB = 3 : 1$.<br>Lines $AD$ and $BC$ meet at $E$, where $\\vec{OE} = \\frac{1}{7}\\mathbf{a} + \\frac{4}{7}\\mathbf{b}$.<br>Find the constant $k$ such that the area of $\\triangle OAE$ is $k|\\mathbf{a} \\times \\mathbf{b}|$.`,
      parts: [
        {
          id: "p1",
          label: "Constant $k =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Compute 0.5 |OA × OE| using a × a = 0",
          symbols: [],
          accepted: ["2/7"],
          traps: [
            {
              match: ["4/7"],
              msg: "Half-Base Factor Trap: Area of $\\triangle OAE = \\frac{1}{2}|\\mathbf{a} \\times (\\frac{1}{7}\\mathbf{a} + \\frac{4}{7}\\mathbf{b})| = \\frac{1}{2} \\cdot \\frac{4}{7}|\\mathbf{a} \\times \\mathbf{b}| = \\frac{2}{7}|\\mathbf{a} \\times \\mathbf{b}|$."
            }
          ]
        }
      ],
      solutionHtml: `Area of $\\triangle OAE = \\frac{1}{2}|\\vec{OA} \\times \\vec{OE}| = \\frac{1}{2}\\left|\\mathbf{a} \\times \\left(\\frac{1}{7}\\mathbf{a} + \\frac{4}{7}\\mathbf{b}\\right)\\right| = \\frac{1}{2}\\left|\\frac{4}{7}(\\mathbf{a} \\times \\mathbf{b})\\right| = \\frac{2}{7}|\\mathbf{a} \\times \\mathbf{b}|$, so $k = \\frac{2}{7}$.`
    },
    {
      id: "SAJC-2024-Promo-Q9b",
      skillId: "3.1.3",
      source: "SAJC Promo 2024 Q9(b)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `In $\\triangle OUV$ where $O$ is the origin, the position vectors of $U$ and $V$ are $\\mathbf{u}$ and $\\mathbf{v}$ respectively. Point $W$ is the midpoint of $OU$, and point $X$ has position vector $\\frac{1}{16}\\mathbf{u} + \\frac{3}{4}\\mathbf{v}$.<br>Find the exact constant $m$ such that the area of $\\triangle UWX$ is $m|\\mathbf{u} \\times \\mathbf{v}|$.`,
      parts: [
        {
          id: "p1",
          label: "Constant $m =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Compute 0.5 |WU × WX| where WU = 0.5u",
          symbols: [],
          accepted: ["3/16", "0.1875"],
          traps: []
        }
      ],
      solutionHtml: `$\\vec{WU} = \\frac{1}{2}\\mathbf{u}$ and $\\vec{WX} = \\vec{OX} - \\vec{OW} = -\\frac{7}{16}\\mathbf{u} + \\frac{3}{4}\\mathbf{v}$.<br>Area of $\\triangle UWX = \\frac{1}{2}|\\vec{WU} \\times \\vec{WX}| = \\frac{1}{2}\\left|\\frac{1}{2}\\mathbf{u} \\times \\left(-\\frac{7}{16}\\mathbf{u} + \\frac{3}{4}\\mathbf{v}\\right)\\right| = \\frac{3}{16}|\\mathbf{u} \\times \\mathbf{v}|$.`
    },
    {
      id: "RI-2025-P1-Q3",
      skillId: "3.1.3",
      source: "RI Prelim 2025 P1 Q3",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Relative to the origin $O$, points $A$ and $C$ have position vectors $\\mathbf{a}$ and $2\\mathbf{b}$ such that $\\mathbf{a} = 5p\\mathbf{i} - 2p\\mathbf{j} + 4p\\mathbf{k}$ ($p > 0$) and $\\mathbf{b} = \\mathbf{i} - 2\\mathbf{j} + 2\\mathbf{k}$.<br>Given that $|\\mathbf{a}| = 2|\\mathbf{b}|$, find the exact value of $p$ and the exact area of $\\triangle OAC$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact value of $p =$",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Equate √(45)p = 2(3)",
          symbols: ["√", "(", ")"],
          accepted: ["2√5/5", "(2/5)√5", "2*sqrt(5)/5", "6/√45", "2/√5", "2/sqrt(5)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact area of $\\triangle OAC =$",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Area ΔOAC = 0.5 |a × 2b| = |a × b|",
          symbols: ["√", "(", ")"],
          accepted: ["4√145/5", "(4/5)√145", "4*sqrt(145)/5"],
          traps: [
            {
              match: ["2√145/5", "(2/5)√145"],
              msg: "Position Vector Trap: Point $C$ has position vector $2\\mathbf{b}$, not $\\mathbf{b}$! So Area($\\triangle OAC$) $= \\frac{1}{2}|\\mathbf{a} \\times 2\\mathbf{b}| = |\\mathbf{a} \\times \\mathbf{b}|$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $|\\mathbf{a}| = p\\sqrt{25 + 4 + 16} = 3\\sqrt{5}p$ and $|\\mathbf{b}| = \\sqrt{1 + 4 + 4} = 3$. Setting $3\\sqrt{5}p = 6 \\Rightarrow p = \\frac{2}{\\sqrt{5}} = \\frac{2\\sqrt{5}}{5}$.<br><strong>(b)</strong> $\\mathbf{a} \\times \\mathbf{b} = p\\begin{pmatrix} 4 \\\\ -6 \\\\ -8 \\end{pmatrix} = \\frac{4\\sqrt{5}}{5}\\begin{pmatrix} 2 \\\\ -3 \\\\ -4 \\end{pmatrix}$. Area($\\triangle OAC$) $= |\\mathbf{a} \\times \\mathbf{b}| = \\frac{4\\sqrt{5}}{5}\\sqrt{29} = \\frac{4\\sqrt{145}}{5}$.`
    },
    {
      id: "RI-Promo-2025-Q6a",
      skillId: "3.1.3",
      source: "RI Promo 2025 Q6(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The non-zero vectors $\\mathbf{a}$, $\\mathbf{b}$ and $\\mathbf{c}$ satisfy $3\\mathbf{a} \\times \\mathbf{b} = 2\\mathbf{b} \\times \\mathbf{c}$, where $3\\mathbf{a} \\neq -2\\mathbf{c}$.<br>Which of the following correctly expresses the linear relationship between $\\mathbf{a}$, $\\mathbf{b}$ and $\\mathbf{c}$?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "$\\mathbf{b} = k(3\\mathbf{a} - 2\\mathbf{c})$ for some $k \\in \\mathbb{R} \\setminus \\{0\\}$",
            "$\\mathbf{b} = k(3\\mathbf{a} + 2\\mathbf{c})$ for some $k \\in \\mathbb{R} \\setminus \\{0\\}$",
            "$3\\mathbf{a} + 2\\mathbf{c} = \\mathbf{0}$",
            "$\\mathbf{b}$ is perpendicular to $3\\mathbf{a} + 2\\mathbf{c}$"
          ],
          correctIdx: 1
        }
      ],
      solutionHtml: `Using anticommutativity ($\\mathbf{b} \\times \\mathbf{c} = -\\mathbf{c} \\times \\mathbf{b}$):<br>$3\\mathbf{a} \\times \\mathbf{b} + 2\\mathbf{c} \\times \\mathbf{b} = \\mathbf{0} \\Rightarrow (3\\mathbf{a} + 2\\mathbf{c}) \\times \\mathbf{b} = \\mathbf{0}$.<br>Since $\\mathbf{b} \\neq \\mathbf{0}$ and $3\\mathbf{a} + 2\\mathbf{c} \\neq \\mathbf{0}$, $\\mathbf{b}$ is parallel to $3\\mathbf{a} + 2\\mathbf{c}$, i.e., $\\mathbf{b} = k(3\\mathbf{a} + 2\\mathbf{c})$ for $k \\in \\mathbb{R} \\setminus \\{0\\}$.`
    },
    {
      id: "TMJC-2025-P2-Q5",
      skillId: "3.1.3",
      source: "TMJC Prelim 2025 P2 Q5",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Referred to the origin $O$, points $A$, $B$ and $C$ have position vectors $\\mathbf{a}$, $\\mathbf{b}$ and $\\mathbf{c}$ respectively where $\\mathbf{a} \\times \\mathbf{b} = \\mathbf{a} \\times \\mathbf{c}$ ($\\mathbf{a} \\neq \\mathbf{0}$, $\\mathbf{b} \\neq \\mathbf{c}$).<br>It is given that the area of trapezium $OABC$ is $10\\text{ units}^2$, $|\\mathbf{a}| = 3$, $|\\mathbf{c}| = 5$, and the angle between $\\mathbf{a}$ and $\\mathbf{c}$ is $30^\\circ$.<br>Find the positive constant $k$ such that $\\vec{OA} = k\\vec{CB}$, and express $\\vec{OD}$ in terms of $\\mathbf{c}$, where $D$ is the intersection of lines $OC$ and $AB$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Positive constant $k =$",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Use Area of trapezium = 0.5(OA + BC) × perpendicular height",
          symbols: [],
          accepted: ["3/5", "0.6"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) $\\vec{OD} =$",
          type: "text",
          placeholder: "Enter expression in c",
          hint: "Use similar triangles ΔOAD and ΔCBD",
          symbols: ["-"],
          accepted: ["-(3/2)c", "-3/2c", "-1.5c", "-3c/2"],
          traps: [
            {
              match: ["(3/2)c", "3/2c", "1.5c"],
              msg: "Direction Sense Trap: Since $\\vec{OA} = \\frac{3}{5}\\vec{CB}$ (same direction), $O$ lies between $D$ and $C$! Thus $\\vec{OD}$ is opposite in direction to $\\vec{OC} = \\mathbf{c}$, giving $-\\frac{3}{2}\\mathbf{c}$."
            }
          ]
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\mathbf{a} \\times (\\mathbf{b} - \\mathbf{c}) = \\mathbf{0} \\Rightarrow \\vec{CB} \\parallel \\vec{OA}$. Height between parallel sides $= |\\mathbf{c}|\\sin 30^\\circ = \\frac{5}{2}$. Area $= \\frac{1}{2}(3 + BC)\\left(\\frac{5}{2}\\right) = 10 \\Rightarrow BC = 5$, so $k = \\frac{3}{5}$.<br><strong>(b)</strong> By similar triangles $\\triangle OAD \\sim \\triangle CBD$, $\\frac{OD}{CD} = \\frac{3}{5} \\Rightarrow \\frac{OD}{OC} = \\frac{3}{2}$. Since $O$ lies between $D$ and $C$, $\\vec{OD} = -\\frac{3}{2}\\mathbf{c}$.`
    }
  ]
};
