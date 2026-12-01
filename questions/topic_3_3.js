window.TOPIC_BANKS = window.TOPIC_BANKS || {};

// ============================================================================
// TOPIC 3.3: PLANES IN 3D (9758 H2 MATHEMATICS)
// ============================================================================
window.TOPIC_BANKS["3.3"] = {
  topicId: "3.3",
  topicTitle: "Topic 3.3 Planes in 3D",
  masteryConfig: {
    tierStreaks: {
      1: 3, // Tier 1: 3 consecutive correct to unlock Tier 2 (plane normals, basic angles, foot formula)
      2: 4, // Tier 2: 4 consecutive correct to unlock Tier 3 (line-plane exclusions, intersection lines, reflections)
      3: 4  // Tier 3: 4 consecutive correct to certify Topic Mastery (3-plane systems, plane-in-plane reflections, parametric loci)
    },
    demoteAfterWrong: 2, // 2 consecutive errors in Tier 2 or 3 drops back 1 tier for targeted reinforcement
    resetStreakOnWrong: true
  },
  skills: [
    {
      id: "3.3.1",
      title: "Plane Equations (Parametric, Scalar Product & Cartesian)",
      desc: "Forming planes from 3 points, a line and a point, or two intersecting/parallel lines via $\\mathbf{n} = \\mathbf{d}_1 \\times \\mathbf{d}_2$, and converting between parametric, scalar product ($\\mathbf{r} \\cdot \\mathbf{n} = \\mathbf{a} \\cdot \\mathbf{n}$), and Cartesian forms.",
      prereq: "3.2.1",
      interactiveLink: "interactives/3_3_lesson1.html",
      interactiveLabel: "Open Lesson 1: Plane Equation Constructor"
    },
    {
      id: "3.3.2",
      title: "Line-Plane & Plane-Plane Intersections and Angles",
      desc: "Finding line-plane intersections, acute angles using $\\sin\\theta = \\frac{|\\mathbf{d} \\cdot \\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}$ (line-plane) vs $\\cos\\theta = \\frac{|\\mathbf{n}_1 \\cdot \\mathbf{n}_2|}{|\\mathbf{n}_1||\\mathbf{n}_2|}$ (plane-plane), and line of intersection.",
      prereq: "3.3.1",
      interactiveLink: "interactives/3_3_lesson2.html",
      interactiveLabel: "Open Lesson 2: Plane Intersection & Angle Lab"
    },
    {
      id: "3.3.3",
      title: "Distance to Plane, Foot of Perpendicular & Reflections",
      desc: "Shortest distance $\\frac{|\\mathbf{a} \\cdot \\mathbf{n} - d|}{|\\mathbf{n}|}$, parallel planes at distance $k$, foot of perpendicular $F$, and reflecting points, lines, and planes.",
      prereq: "3.3.2",
      interactiveLink: "interactives/3_3_lesson3.html",
      interactiveLabel: "Open Lesson 3: 3D Plane Reflection & Distance Lab"
    }
  ],
  questions: [
    // =========================================================================
    // SKILL 3.3.1: PLANE EQUATIONS (10 QUESTIONS)
    // =========================================================================
    {
      id: "CJC-2025-Promo-Q11a",
      skillId: "3.3.1",
      source: "CJC Promo 2025 Q11(a)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The plane $\\Pi_1$ contains the points $A(1, 4, 2)$, $B(1, 0, 5)$ and $C(0, 8, -1)$.<br>Find a Cartesian equation of $\\Pi_1$ (with positive $y$-coefficient and simplified integer coefficients).`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation of $\\Pi_1$:",
          type: "text",
          placeholder: "Format: ay + bz = d",
          hint: "Compute AB × AC and simplify common factors",
          symbols: ["="],
          accepted: ["3y+4z=20", "4z+3y=20"],
          traps: []
        }
      ],
      solutionHtml: `$\\vec{AB} = \\begin{pmatrix} 0 \\\\ -4 \\\\ 3 \\end{pmatrix}$ and $\\vec{AC} = \\begin{pmatrix} -1 \\\\ 4 \\\\ -3 \\end{pmatrix}$.<br>$\\vec{AB} \\times \\vec{AC} = \\begin{pmatrix} 0 \\\\ -3 \\\\ -4 \\end{pmatrix} = -\\begin{pmatrix} 0 \\\\ 3 \\\\ 4 \\end{pmatrix}$. Using $A(1, 4, 2)$: $3(4) + 4(2) = 20 \\Rightarrow 3y + 4z = 20$.`
    },
    {
      id: "SAJC-2025-P1-Q3iii",
      skillId: "3.3.1",
      source: "SAJC Prelim 2025 P1 Q3(iii)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The line $l_1$ has equation $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + \\lambda \\begin{pmatrix} -2 \\\\ 1 \\\\ 2 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$, and the point $P$ has coordinates $(1, 5, 0)$.<br>Find a Cartesian equation of the plane $\\Pi_2$ containing $P$ and $l_1$, and state the constant $d$ when $\\Pi_2$ is written in scalar product form $\\mathbf{r} \\cdot \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} = d$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Cartesian equation of $\\Pi_2$:",
          type: "text",
          placeholder: "Format: ax + by + cz = d",
          hint: "Take cross product of AP and direction vector of l₁",
          symbols: ["="],
          accepted: ["x+z=1", "z+x=1"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Constant $d$ in scalar product form =",
          type: "text",
          placeholder: "Enter integer",
          hint: "Evaluate p · n using P(1, 5, 0) and n = (1, 0, 1)",
          symbols: [],
          accepted: ["1"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Point $A(1, 2, 0)$ lies on $l_1$, so $\\vec{AP} = \\begin{pmatrix} 0 \\\\ 3 \\\\ 0 \\end{pmatrix}$.<br>$\\mathbf{n} = \\begin{pmatrix} 0 \\\\ 3 \\\\ 0 \\end{pmatrix} \\times \\begin{pmatrix} -2 \\\\ 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ 0 \\\\ 6 \\end{pmatrix} = 6\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$. Using $P(1, 5, 0)$: $x + z = 1$.<br><strong>(b)</strong> In scalar product form $\\mathbf{r} \\cdot \\mathbf{n} = \\mathbf{a} \\cdot \\mathbf{n}$, $d = \\begin{pmatrix} 1 \\\\ 5 \\\\ 0 \\end{pmatrix} \\cdot \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} = 1$.`
    },
    {
      id: "DHS-2024-Promo-Q10a-Mod",
      skillId: "3.3.1",
      source: "DHS Promo 2024 Q10(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A plane $\\Pi$ is given in parametric form by $$\\mathbf{r} = \\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix} + \\mu \\begin{pmatrix} 3 \\\\ 1 \\\\ 2 \\end{pmatrix}, \\quad \\lambda, \\mu \\in \\mathbb{R}.$$<br>Convert $\\Pi$ into Cartesian form $ax + by + cz = d$ (with positive $x$-coefficient and simplified integer coefficients).`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation of $\\Pi$:",
          type: "text",
          placeholder: "Format: ax + by + cz = d",
          hint: "Compute (1, 2, -1) × (3, 1, 2) to get normal vector n",
          symbols: ["=", "-"],
          accepted: ["x-y-z=0"],
          traps: [
            {
              match: ["5x-5y-5z=0"],
              msg: "Simplification Reminder: Your normal $(5, -5, -5)$ is correct, just divide through by $5$ to get simplified integer coefficients: $x - y - z = 0$."
            }
          ]
        }
      ],
      solutionHtml: `$\\mathbf{n} = \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix} \\times \\begin{pmatrix} 3 \\\\ 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 4 - (-1) \\\\ -(2 - (-3)) \\\\ 1 - 6 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ -5 \\\\ -5 \\end{pmatrix} = 5\\begin{pmatrix} 1 \\\\ -1 \\\\ -1 \\end{pmatrix}$.<br>Substituting $(2, -1, 3)$: $1(2) - 1(-1) - 1(3) = 0 \\Rightarrow x - y - z = 0$.`
    },
    {
      id: "VJC-2023-Promo-Q8a-Mod",
      skillId: "3.3.1",
      source: "VJC Promo 2023 Q8(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Two parallel lines $l_1$ and $l_2$ have equations $$l_1 : \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix} \\quad \\text{and} \\quad l_2 : \\mathbf{r} = \\begin{pmatrix} 3 \\\\ 1 \\\\ 0 \\end{pmatrix} + \\mu \\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}, \\quad \\lambda, \\mu \\in \\mathbb{R}.$$<br>Find a Cartesian equation of the unique plane containing both $l_1$ and $l_2$ (with positive $x$-coefficient).`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation of plane:",
          type: "text",
          placeholder: "Format: ax + by + cz = d",
          hint: "Do NOT take d₁ × d₂ (that gives 0)! Use (b - a) × d instead",
          symbols: ["=", "-"],
          accepted: ["x+6y+4z=9"],
          traps: [
            {
              match: ["0"],
              msg: "Parallel Direction Trap: Since $l_1 \\parallel l_2$, $\\mathbf{d}_1 \\times \\mathbf{d}_2 = \\mathbf{0}$! Form a second direction vector by joining base points $A(1, 0, 2)$ and $B(3, 1, 0)$, then compute $\\vec{AB} \\times \\mathbf{d}$."
            }
          ]
        }
      ],
      solutionHtml: `Connecting base points $A(1, 0, 2)$ and $B(3, 1, 0)$ gives $\\vec{AB} = \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}$.<br>$\\mathbf{n} = \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix} \\times \\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1 - 2 \\\\ -(2 + 4) \\\\ -2 - 2 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ -6 \\\\ -4 \\end{pmatrix} = -\\begin{pmatrix} 1 \\\\ 6 \\\\ 4 \\end{pmatrix}$.<br>Substituting $A(1, 0, 2)$: $1(1) + 6(0) + 4(2) = 9 \\Rightarrow x + 6y + 4z = 9$.`
    },
    {
      id: "YIJC-2025-P1-Q9a",
      skillId: "3.3.1",
      source: "YIJC Prelim 2025 P1 Q9(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Planes $p$ and $q$ are perpendicular. Plane $p$ has scalar product equation $\\mathbf{r} \\cdot (\\mathbf{i} + 2\\mathbf{j} - \\mathbf{k}) = 6$, and plane $q$ contains the line $l$ with equation $\\mathbf{r} = \\mathbf{j} - 12\\mathbf{k} + \\lambda(4\\mathbf{i} + \\mathbf{j} + 10\\mathbf{k})$, $\\lambda \\in \\mathbb{R}$.<br>Find a Cartesian equation of $q$.`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation of $q$:",
          type: "text",
          placeholder: "Format: ax + by + cz = d",
          hint: "Plane q is parallel to both d_l and normal n_p",
          symbols: ["=", "-"],
          accepted: ["3x-2y-z=10", "-3x+2y+z=-10"],
          traps: []
        }
      ],
      solutionHtml: `Since $q \\perp p$, $\\mathbf{n}_p = \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix}$ is parallel to $q$.<br>$\\mathbf{n}_q = \\begin{pmatrix} 4 \\\\ 1 \\\\ 10 \\end{pmatrix} \\times \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} -21 \\\\ 14 \\\\ 7 \\end{pmatrix} = -7\\begin{pmatrix} 3 \\\\ -2 \\\\ -1 \\end{pmatrix}$.<br>Using $(0, 1, -12)$: $3(0) - 2(1) - (-12) = 10 \\Rightarrow 3x - 2y - z = 10$.`
    },
    {
      id: "NYJC-2025-P2-Q5d",
      skillId: "3.3.1",
      source: "NYJC Prelim 2025 P2 Q5(d)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Planes $p_1$ and $p_2$ have Cartesian equations $4x + y + z = 8$ and $4x + 3y - z = 0$ respectively.<br>Find a Cartesian equation of the plane $p_3$ which contains the point $B(1, 3, 1)$ and is perpendicular to both $p_1$ and $p_2$.`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation of $p_3$:",
          type: "text",
          placeholder: "Format: ax + by + cz = d",
          hint: "Normal to p₃ is n₁ × n₂",
          symbols: ["=", "-"],
          accepted: ["-x+2y+2z=7", "x-2y-2z=-7"],
          traps: []
        }
      ],
      solutionHtml: `$\\mathbf{n}_3 = \\begin{pmatrix} 4 \\\\ 1 \\\\ 1 \\end{pmatrix} \\times \\begin{pmatrix} 4 \\\\ 3 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} -4 \\\\ 8 \\\\ 8 \\end{pmatrix} = 4\\begin{pmatrix} -1 \\\\ 2 \\\\ 2 \\end{pmatrix}$.<br>Passing through $B(1, 3, 1)$: $-1(1) + 2(3) + 2(1) = 7 \\Rightarrow -x + 2y + 2z = 7$.`
    },
    {
      id: "ACJC-2024-P1-Q11iv",
      skillId: "3.3.1",
      source: "ACJC Prelim 2024 P1 Q11(iv)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `At a ski resort, a ski slope $\\Pi$ has Cartesian equation $x - 2y + 3z = 5$, and a cable $AB$ has vector equation $\\mathbf{r} = \\begin{pmatrix} 5 \\\\ -5 \\\\ 7 \\end{pmatrix} + \\lambda \\begin{pmatrix} -2 \\\\ 2 \\\\ 3 \\end{pmatrix}$.<br>A glass window plane is perpendicular to $\\Pi$, parallel to cable $AB$, and passes through $(10, 10, 20)$. Find its Cartesian equation.`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation of window plane:",
          type: "text",
          placeholder: "Format: ax + by + cz = d",
          hint: "Normal is n_Π × d_AB",
          symbols: ["="],
          accepted: ["12x+9y+2z=250"],
          traps: []
        }
      ],
      solutionHtml: `$\\mathbf{n} = \\begin{pmatrix} 1 \\\\ -2 \\\\ 3 \\end{pmatrix} \\times \\begin{pmatrix} -2 \\\\ 2 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} -12 \\\\ -9 \\\\ -2 \\end{pmatrix} = -\\begin{pmatrix} 12 \\\\ 9 \\\\ 2 \\end{pmatrix}$.<br>Substituting $(10, 10, 20)$: $12(10) + 9(10) + 2(20) = 250 \\Rightarrow 12x + 9y + 2z = 250$.`
    },
    {
      id: "HCI-2023-P2-Q4a-Mod",
      skillId: "3.3.1",
      source: "HCI Prelim 2023 P2 Q4(a) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A plane $\\Pi$ cuts the positive $x$-, $y$- and $z$-axes at $A(a, 0, 0)$, $B(0, b, 0)$ and $C(0, 0, c)$ respectively ($a, b, c > 0$).<br>If $\\Pi$ passes through $(2, 3, 6)$ and has normal vector parallel to $\\begin{pmatrix} 3 \\\\ 2 \\\\ 1 \\end{pmatrix}$, find the exact volume of tetrahedron $OABC$.`,
      parts: [
        {
          id: "p1",
          label: "Volume of tetrahedron $OABC =$",
          type: "text",
          placeholder: "Enter exact integer or fraction",
          hint: "Find intercepts a, b, c from 3x + 2y + z = d, then use V = (1/6)abc",
          symbols: [],
          accepted: ["162"],
          traps: [
            {
              match: ["324", "486"],
              msg: "Tetrahedron Volume Factor Trap: Volume of a right-angled tetrahedron at the origin is $\\frac{1}{3}(\\text{Base Area})(\\text{Height}) = \\frac{1}{3}\\left(\\frac{1}{2}ab\\right)c = \\frac{1}{6}abc$, not $\\frac{1}{3}abc$ or $\\frac{1}{2}abc$!"
            }
          ]
        }
      ],
      solutionHtml: `Equation of $\\Pi$: $3x + 2y + z = 3(2) + 2(3) + 1(6) = 18$.<br>Setting two coordinates to zero in turn gives intercepts $a = 6$, $b = 9$, $c = 18$.<br>Volume of tetrahedron $OABC = \\frac{1}{6}abc = \\frac{1}{6}(6)(9)(18) = 162$.`
    },
    {
      id: "TMJC-2024-P1-Q8ii",
      skillId: "3.3.1",
      source: "TMJC Prelim 2024 P1 Q8(ii)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `In a triangular prism $OABCDE$, the coordinates of $A$, $B$ and $D$ are $(4, 3, 0)$, $(0, 6, 0)$ and $(0, 0, 20)$ respectively, with $\\vec{OD} = \\vec{BC} = \\vec{AE}$.<br>Point $F$ lies on $AE$ such that $AF : FE = 1 - k : k$ ($0 < k < 1$).<br>Find a Cartesian equation of the plane $CDF$ in terms of $k$.`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation of plane $CDF$:",
          type: "text",
          placeholder: "Format: ax + by + cz = d",
          hint: "Find C = (0, 6, 20) and F = (4, 3, 20(1 - k)), then compute DC × DF",
          symbols: ["="],
          accepted: ["5kx+z=20", "z+5kx=20"],
          traps: []
        }
      ],
      solutionHtml: `$C(0, 6, 20)$, $E(4, 3, 20)$, and $F(4, 3, 20(1 - k))$.<br>$\\vec{DC} = \\begin{pmatrix} 0 \\\\ 6 \\\\ 0 \\end{pmatrix}$ and $\\vec{DF} = \\begin{pmatrix} 4 \\\\ 3 \\\\ -20k \\end{pmatrix}$.<br>$\\vec{DC} \\times \\vec{DF} = \\begin{pmatrix} -120k \\\\ 0 \\\\ -24 \\end{pmatrix} = -24\\begin{pmatrix} 5k \\\\ 0 \\\\ 1 \\end{pmatrix}$. Using $D(0, 0, 20)$ gives $5kx + z = 20$.`
    },
    {
      id: "RI-2024-P2-Q5a-Mod",
      skillId: "3.3.1",
      source: "RI Prelim 2024 P2 Q5(a) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A family of planes $\\Pi_\\lambda$ is defined by $(2 + \\lambda)x + (1 - \\lambda)y + (3 + 2\\lambda)z = 5 + 4\\lambda$, where $\\lambda \\in \\mathbb{R}$.<br>All planes in this family pass through a fixed line $l$. Find a direction vector (with integer components and positive $x$-component) of $l$.`,
      parts: [
        {
          id: "p1",
          label: "Direction vector of fixed line $l$ (with $x > 0$):",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Group terms with and without λ into Π₁ + λΠ₂ = 0, then compute n₁ × n₂",
          symbols: ["(", ")", "-"],
          accepted: ["(5,-1,-3)", "5i-j-3k"],
          traps: []
        }
      ],
      solutionHtml: `Regrouping by $\\lambda$: $(2x + y + 3z - 5) + \\lambda(x - y + 2z - 4) = 0$.<br>The fixed line $l$ is the intersection of $2x + y + 3z = 5$ and $x - y + 2z = 4$.<br>$\\mathbf{d} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 3 \\end{pmatrix} \\times \\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 2 - (-3) \\\\ -(4 - 3) \\\\ -2 - 1 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ -1 \\\\ -3 \\end{pmatrix}$.`
    },

    // =========================================================================
    // SKILL 3.3.2: INTERSECTIONS & ANGLES (10 QUESTIONS)
    // =========================================================================
    {
      id: "CJC-2025-P1-Q8b",
      skillId: "3.3.2",
      source: "CJC Prelim 2025 P1 Q8(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The plane $p$ has Cartesian equation $x - y - 2z = -3$, and the line $l$ has equation $\\mathbf{r} = \\begin{pmatrix} 2 \\\\ 0 \\\\ 5 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ -1 \\\\ -1 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$.<br>Find the acute angle (in degrees, to 1 decimal place) between $l$ and $p$.`,
      parts: [
        {
          id: "p1",
          label: "Acute angle between $l$ and $p$ (in degrees) =",
          type: "text",
          placeholder: "Enter angle to 1 d.p.",
          hint: "Use sin θ = |d · n| / (|d||n|)",
          symbols: ["°"],
          accepted: ["56.4", "56.4°"],
          traps: [
            {
              match: ["33.6", "33.6°"],
              msg: "Sine vs Cosine Trap: The angle between a <strong>line</strong> and a <strong>plane</strong> uses $\\sin\\theta = \\frac{|\\mathbf{d} \\cdot \\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}$, NOT $\\cos\\theta$! ($33.6^\\circ$ is the angle with the normal)."
            }
          ]
        }
      ],
      solutionHtml: `$\\sin\\theta = \\frac{\\left|\\begin{pmatrix} 2 \\\\ -1 \\\\ -1 \\end{pmatrix} \\cdot \\begin{pmatrix} 1 \\\\ -1 \\\\ -2 \\end{pmatrix}\\right|}{\\sqrt{6}\\sqrt{6}} = \\frac{|2 + 1 + 2|}{6} = \\frac{5}{6} \\Rightarrow \\theta = \\sin^{-1}\\left(\\frac{5}{6}\\right) = 56.4^\\circ$.`
    },
    {
      id: "ACJC-Promo-2025-Q10ab",
      skillId: "3.3.2",
      source: "ACJC Promo 2025 Q10(a)(b)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The plane $p_1$ has equation $x - y + z = 0$ and the plane $p_2$ has equation $x + y + z = 2$.<br>Find the acute angle (in degrees, to 1 decimal place) between $p_1$ and $p_2$, and find a direction vector (with $z$-component $1$) of their line of intersection.`,
      parts: [
        {
          id: "p1",
          label: "(a) Acute angle between $p_1$ and $p_2$ (in degrees) =",
          type: "text",
          placeholder: "Enter angle to 1 d.p.",
          hint: "Use cos θ = |n₁ · n₂| / (|n₁||n₂|)",
          symbols: ["°"],
          accepted: ["70.5", "70.5°"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Direction vector of line of intersection (with $z$-component $1$):",
          type: "text",
          placeholder: "Format: (x, y, 1)",
          hint: "Compute n₁ × n₂ and scale so z = 1",
          symbols: ["(", ")", "-"],
          accepted: ["(-1,0,1)", "-i+k"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\cos\\theta = \\frac{|1 - 1 + 1|}{\\sqrt{3}\\sqrt{3}} = \\frac{1}{3} \\Rightarrow \\theta = \\cos^{-1}\\left(\\frac{1}{3}\\right) = 70.5^\\circ$.<br><strong>(b)</strong> $\\mathbf{n}_1 \\times \\mathbf{n}_2 = \\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix} \\times \\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} -2 \\\\ 0 \\\\ 2 \\end{pmatrix} = 2\\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}$.`
    },
    {
      id: "MI-2024-Promo-Q10a-Mod",
      skillId: "3.3.2",
      source: "MI Promo 2024 Q10(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the coordinates of the point where the line $l : \\mathbf{r} = \\begin{pmatrix} 3 \\\\ -1 \\\\ 4 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 2 \\\\ -3 \\end{pmatrix}$ intersects the plane $\\Pi : 2x - y + z = 5$.`,
      parts: [
        {
          id: "p1",
          label: "Point of intersection =",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Substitute x = 3 + λ, y = -1 + 2λ, z = 4 - 3λ into Π",
          symbols: ["(", ")", "-"],
          accepted: ["(5,3,-2)"],
          traps: []
        }
      ],
      solutionHtml: `Substituting $l$ into $\\Pi$: $2(3 + \\lambda) - (-1 + 2\\lambda) + (4 - 3\\lambda) = 5 \\Rightarrow 11 - 3\\lambda = 5 \\Rightarrow \\lambda = 2$.<br>Substituting $\\lambda = 2$ back into $l$ gives $(3 + 2, -1 + 4, 4 - 6) = (5, 3, -2)$.`
    },
    {
      id: "EJC-2023-Promo-Q9a-Mod",
      skillId: "3.3.2",
      source: "EJC Promo 2023 Q9(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A line $l$ makes an angle of $30^\\circ$ with the normal to a plane $\\Pi$.<br>What is the acute angle between the line $l$ and the plane $\\Pi$ itself?`,
      parts: [
        {
          id: "p1",
          type: "mcq",
          options: [
            "$30^\\circ$",
            "$60^\\circ$",
            "$45^\\circ$",
            "$150^\\circ$"
          ],
          correctIdx: 1
        }
      ],
      solutionHtml: `The normal vector $\\mathbf{n}$ is perpendicular ($90^\\circ$) to the plane $\\Pi$. If line $l$ makes an angle of $30^\\circ$ with $\\mathbf{n}$, then the acute angle between $l$ and $\\Pi$ is $90^\\circ - 30^\\circ = 60^\\circ$.`
    },
    {
      id: "ASRJC-2025-P1-Q9a",
      skillId: "3.3.2",
      source: "ASRJC Prelim 2025 P1 Q9(a)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The line $l$ has equation $\\frac{x - a}{2} = y - 2 = \\frac{1 - 2z}{b}$, where $a$ and $b$ are real constants ($b \\neq 0$). The plane $\\pi$ has equation $3x - y + 4z = 10$.<br>Given that $l$ and $\\pi$ do not intersect, find the exact value of $b$ and state the value that $a$ cannot equal.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact value of $b =$",
          type: "text",
          placeholder: "Enter exact fraction or decimal",
          hint: "Rewrite (1 - 2z)/b = (z - 0.5)/(-b/2) and set d · n = 0",
          symbols: [],
          accepted: ["5/2", "2.5"],
          traps: [
            {
              match: ["5", "-5/2", "-2.5"],
              msg: "Coefficient of $z$ Trap: $\\frac{1 - 2z}{b} = \\frac{z - \\frac{1}{2}}{-\\frac{b}{2}}$. Setting $\\begin{pmatrix} 2 \\\\ 1 \\\\ -b/2 \\end{pmatrix} \\cdot \\begin{pmatrix} 3 \\\\ -1 \\\\ 4 \\end{pmatrix} = 6 - 1 - 2b = 0$ gives $b = \\frac{5}{2}$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Excluded value of $a$ ($a \\neq$):",
          type: "text",
          placeholder: "Enter exact fraction",
          hint: "Ensure base point (a, 2, 0.5) does not lie on π",
          symbols: [],
          accepted: ["10/3"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Direction of $l$ is $\\begin{pmatrix} 2 \\\\ 1 \\\\ -b/2 \\end{pmatrix}$. For $l \\parallel \\pi$: $2(3) + 1(-1) - \\frac{b}{2}(4) = 0 \\Rightarrow 5 - 2b = 0 \\Rightarrow b = \\frac{5}{2}$.<br><strong>(b)</strong> Base point $\\left(a, 2, \\frac{1}{2}\\right)$ must not satisfy $\\pi$: $3a - 2 + 4\\left(\\frac{1}{2}\\right) \\neq 10 \\Rightarrow 3a \\neq 10 \\Rightarrow a \\neq \\frac{10}{3}$.`
    },
    {
      id: "NYJC-2025-P2-Q5ac",
      skillId: "3.3.2",
      source: "NYJC Prelim 2025 P2 Q5(a)(c)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Two planes $p_1 : 4x + y + z = 8$ and $p_2 : 4x + 3y - z = 0$ intersect in the line $l : \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 4 \\end{pmatrix} + \\lambda \\begin{pmatrix} -1 \\\\ 2 \\\\ 2 \\end{pmatrix}$.<br>Find the exact sine of the acute angle between $p_1$ and $p_2$, and given that $B(1, 3, 1)$ lies on $p_1$, find the exact shortest distance from $B$ to $p_2$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Exact $\\sin\\theta$ between $p_1$ and $p_2$:",
          type: "text",
          placeholder: "Enter exact surd fraction",
          hint: "Find cos θ first, then sin θ = √(1 - cos²θ)",
          symbols: ["√", "(", ")"],
          accepted: ["2/√13", "2/sqrt(13)", "2√13/13", "2*sqrt(13)/13"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact shortest distance from $B$ to $p_2$:",
          type: "text",
          placeholder: "Enter exact surd fraction",
          hint: "Compute |4(1) + 3(3) - 1 - 0| / √(16 + 9 + 1)",
          symbols: ["√", "(", ")"],
          accepted: ["12/√26", "12/sqrt(26)", "6√26/13", "6*sqrt(26)/13"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> $\\cos\\theta = \\frac{|16 + 3 - 1|}{\\sqrt{18}\\sqrt{26}} = \\frac{18}{6\\sqrt{13}} = \\frac{3}{\\sqrt{13}} \\Rightarrow \\sin\\theta = \\sqrt{1 - \\frac{9}{13}} = \\frac{2}{\\sqrt{13}}$.<br><strong>(b)</strong> Shortest distance from $B(1, 3, 1)$ to $p_2$ $= \\frac{|4(1) + 3(3) - 1|}{\\sqrt{4^2 + 3^2 + (-1)^2}} = \\frac{12}{\\sqrt{26}}$.`
    },
    {
      id: "DHS-2023-P2-Q3b-Mod",
      skillId: "3.3.2",
      source: "DHS Prelim 2023 P2 Q3(b) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `Line $l$ passes through $A(1, 2, -1)$ with direction vector $\\begin{pmatrix} 2 \\\\ 1 \\\\ k \\end{pmatrix}$ ($k > 0$), and plane $\\Pi$ has Cartesian equation $x - 2y + 2z = 5$.<br>Given that the acute angle between $l$ and $\\Pi$ is $\\sin^{-1}\\left(\\frac{1}{3}\\right)$, find the exact value of $k$.`,
      parts: [
        {
          id: "p1",
          label: "Positive value of $k =$",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "Set |d · n| / (|d||n|) = 1/3 and square both sides",
          symbols: ["√", "(", ")", "/"],
          accepted: ["√(5/3)", "sqrt(5/3)", "√15/3", "sqrt(15)/3"],
          traps: []
        }
      ],
      solutionHtml: `$\\sin\\theta = \\frac{|2(1) + 1(-2) + k(2)|}{\\sqrt{2^2 + 1^2 + k^2}\\sqrt{1^2 + (-2)^2 + 2^2}} = \\frac{|2k|}{3\\sqrt{k^2 + 5}} = \\frac{1}{3}$.<br>Squaring gives $4k^2 = k^2 + 5 \\Rightarrow 3k^2 = 5 \\Rightarrow k = \\sqrt{\\frac{5}{3}} = \\frac{\\sqrt{15}}{3}$ (since $k > 0$).`
    },
    {
      id: "RI-Promo-2025-Q10a",
      skillId: "3.3.2",
      source: "RI Promo 2025 Q10(a)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The plane $\\pi$ and line $l$ have equations $\\mathbf{r} = \\begin{pmatrix} 4 \\\\ 1 \\\\ 1 \\end{pmatrix} + \\lambda \\begin{pmatrix} -1 \\\\ 3 \\\\ 2 \\end{pmatrix} + \\mu \\begin{pmatrix} 2 \\\\ 3 \\\\ -4 \\end{pmatrix}$ and $\\mathbf{r} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 1 \\end{pmatrix} + \\beta \\begin{pmatrix} 3 \\\\ t \\\\ -2 \\end{pmatrix}$ respectively.<br>Find the $y$-coordinate of the unique intersection point $B$ in terms of $t$.`,
      parts: [
        {
          id: "p1",
          label: "$y$-coordinate of intersection $B$ in terms of $t$:",
          type: "text",
          placeholder: "Enter expression in t",
          hint: "Find normal n of π, substitute line l to find β = 1, then evaluate y",
          symbols: ["+"],
          accepted: ["1+t", "t+1"],
          traps: []
        }
      ],
      solutionHtml: `$\\mathbf{n} = \\begin{pmatrix} -1 \\\\ 3 \\\\ 2 \\end{pmatrix} \\times \\begin{pmatrix} 2 \\\\ 3 \\\\ -4 \\end{pmatrix} = \\begin{pmatrix} -18 \\\\ 0 \\\\ -9 \\end{pmatrix} = -9\\begin{pmatrix} 2 \\\\ 0 \\\\ 1 \\end{pmatrix}$, giving $\\pi : 2x + z = 9$.<br>Substituting $l$ into $\\pi$: $2(2 + 3\\beta) + (1 - 2\\beta) = 9 \\Rightarrow 4\\beta = 4 \\Rightarrow \\beta = 1$ for all $t \\in \\mathbb{R}$.<br>At $\\beta = 1$, $y = 1 + t$.`
    },
    {
      id: "NJC-2023-P1-Q1",
      skillId: "3.3.2",
      source: "NJC Prelim 2023 P1 Q1",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The equations of three planes $p_1$, $p_2$ and $p_3$ are:<br>$$4x + 6y - z = 3$$<br>$$2x + 5y - 2z = 1$$<br>$$\\alpha x - 3y + 4z = \\beta$$<br>where $\\alpha$ and $\\beta$ are constants.<br>Find the values of $\\alpha$ and $\\beta$ such that the line where $p_1$ and $p_2$ meet lies completely inside $p_3$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $\\alpha =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Find line of intersection of p₁ and p₂, then ensure d_l · n₃ = 0",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Value of $\\beta =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Substitute a point on the line of intersection into p₃",
          symbols: [],
          accepted: ["3"],
          traps: []
        }
      ],
      solutionHtml: `Solving $p_1$ and $p_2$ gives the line of intersection $\\mathbf{r} = \\begin{pmatrix} \\frac{9}{8} \\\\ -\\frac{1}{4} \\\\ 0 \\end{pmatrix} + \\lambda \\begin{pmatrix} -7 \\\\ 6 \\\\ 8 \\end{pmatrix}$.<br><strong>(a)</strong> Since $l \\parallel p_3$: $-7\\alpha - 3(6) + 4(8) = 0 \\Rightarrow -7\\alpha + 14 = 0 \\Rightarrow \\alpha = 2$.<br><strong>(b)</strong> Point $\\left(\\frac{9}{8}, -\\frac{1}{4}, 0\\right)$ lies in $p_3$: $2\\left(\\frac{9}{8}\\right) - 3\\left(-\\frac{1}{4}\\right) + 0 = \\frac{18}{8} + \\frac{6}{8} = 3 \\Rightarrow \\beta = 3$.`
    },
    {
      id: "TJC-2024-P1-Q9b-Mod",
      skillId: "3.3.2",
      source: "TJC Prelim 2024 P1 Q9(b) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `Consider the system of three planes:<br>$$x + 2y - z = 3$$<br>$$2x + 5y + z = 7$$<br>$$x + 3y + kz = m$$<br>Find the exact values of $k$ and $m$ for which the three planes intersect in a common line (infinitely many solutions).`,
      parts: [
        {
          id: "p1",
          label: "(a) Value of $k =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Subtract Plane 1 from Plane 2 to see the linear combination matching Plane 3",
          symbols: [],
          accepted: ["2"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Value of $m =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "Apply the exact same combination to the RHS constants 7 and 3",
          symbols: [],
          accepted: ["4"],
          traps: []
        }
      ],
      solutionHtml: `Subtracting Plane 1 from Plane 2 gives $(2x + 5y + z) - (x + 2y - z) = x + 3y + 2z$, with RHS $7 - 3 = 4$.<br>For the three planes to share a common line of intersection (a sheaf of planes), Plane 3 must be identical to this linear combination, so $k = 2$ and $m = 4$.`
    },

    // =========================================================================
    // SKILL 3.3.3: DISTANCE, FOOT OF PERPENDICULAR & REFLECTIONS (10 QUESTIONS)
    // =========================================================================
    {
      id: "JPJC-2023-P1-Q6",
      skillId: "3.3.3",
      source: "JPJC Prelim 2023 P1 Q6",
      tier: 1,
      ao: "AO1",
      promptHtml: `The plane $p$ has equation $x - 2y + 2z = 12$. With reference to the origin $O$, point $A$ has position vector $2\\mathbf{i} + \\mathbf{j} - 3\\mathbf{k}$.<br>Find the coordinates of the foot of perpendicular $N$ from $A$ to $p$, and determine the coordinates of $A'$, the reflection of $A$ in $p$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Coordinates of foot $N =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Substitute (2 + λ, 1 - 2λ, -3 + 2λ) into p",
          symbols: ["(", ")", "-"],
          accepted: ["(4,-3,1)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Coordinates of reflection $A' =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Use OA' = 2 ON - OA",
          symbols: ["(", ")", "-"],
          accepted: ["(6,-7,5)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Line through $A$ perpendicular to $p$: $\\mathbf{r} = \\begin{pmatrix} 2 \\\\ 1 \\\\ -3 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}$.<br>Substituting into $p$: $(2 + \\lambda) - 2(1 - 2\\lambda) + 2(-3 + 2\\lambda) = 12 \\Rightarrow 9\\lambda - 6 = 12 \\Rightarrow \\lambda = 2$, giving $N(4, -3, 1)$.<br><strong>(b)</strong> $\\vec{OA'} = 2\\vec{ON} - \\vec{OA} = \\begin{pmatrix} 8 - 2 \\\\ -6 - 1 \\\\ 2 - (-3) \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ -7 \\\\ 5 \\end{pmatrix}$.`
    },
    {
      id: "SAJC-Promo-2025-Q10iv",
      skillId: "3.3.3",
      source: "SAJC Promo 2025 Q10(iv)",
      tier: 1,
      ao: "AO1",
      promptHtml: `The plane $\\pi_1$ has Cartesian equation $2x + 2y + z = 2$.<br>Find the two possible values of $d$ for planes $2x + 2y + z = d$ that are parallel to $\\pi_1$ and at a perpendicular distance of $6$ units from $\\pi_1$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Larger value of $d =$",
          type: "text",
          placeholder: "Enter integer",
          hint: "|d - 2| / √(2² + 2² + 1²) = 6",
          symbols: [],
          accepted: ["20"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Smaller value of $d =$",
          type: "text",
          placeholder: "Enter negative integer",
          hint: "Solve d - 2 = -18",
          symbols: ["-"],
          accepted: ["-16"],
          traps: []
        }
      ],
      solutionHtml: `Distance between $2x + 2y + z = 2$ and $2x + 2y + z = d$ is $\\frac{|d - 2|}{\\sqrt{2^2 + 2^2 + 1^2}} = \\frac{|d - 2|}{3} = 6 \\Rightarrow |d - 2| = 18 \\Rightarrow d = 20$ or $d = -16$.`
    },
    {
      id: "NYJC-2023-Promo-Q9a-Mod",
      skillId: "3.3.3",
      source: "NYJC Promo 2023 Q9(a) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `Find the exact shortest distance from the origin $O$ to the plane $\\Pi : 3x - 4y + 12z = -26$, and determine whether $O$ and the point $P(2, -1, 1)$ lie on the same side or opposite sides of $\\Pi$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Shortest distance from $O$ to $\\Pi =$",
          type: "text",
          placeholder: "Enter exact integer",
          hint: "Use |d| / |n|",
          symbols: [],
          accepted: ["2"],
          traps: [
            {
              match: ["-2"],
              msg: "Distance Non-Negativity Trap: Distance is always positive ($\\ge 0$). Take the modulus $|-26| / 13 = 2$."
            }
          ]
        },
        {
          id: "p2",
          label: "(b) Are $O$ and $P(2, -1, 1)$ on the same or opposite sides of $\\Pi$?",
          type: "mcq",
          options: [
            "Same side of $\\Pi$",
            "Opposite sides of $\\Pi$",
            "$P$ lies directly on $\\Pi$",
            "Cannot be determined"
          ],
          correctIdx: 0
        }
      ],
      solutionHtml: `<strong>(a)</strong> Shortest distance from $O$ $= \\frac{|-26|}{\\sqrt{3^2 + (-4)^2 + 12^2}} = \\frac{26}{13} = 2$.<br><strong>(b)</strong> Evaluating $3x - 4y + 12z - (-26)$: at $O(0,0,0)$, it is $+26 > 0$; at $P(2, -1, 1)$, $3(2) - 4(-1) + 12(1) + 26 = 48 > 0$. Since both have the same sign, $O$ and $P$ lie on the <strong>same side</strong> of $\\Pi$.`
    },
    {
      id: "CJC-2024-Promo-Q8b-Mod",
      skillId: "3.3.3",
      source: "CJC Promo 2024 Q8(b) (Modified)",
      tier: 1,
      ao: "AO1",
      promptHtml: `A plane $\\Pi$ has vector equation $\\mathbf{r} \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix} = 9$.<br>Find the exact shortest distance from the point $Q(4, 1, -2)$ to $\\Pi$.`,
      parts: [
        {
          id: "p1",
          label: "Shortest distance =",
          type: "text",
          placeholder: "Enter exact fraction or integer",
          hint: "Compute |OQ · n - 9| / |n|",
          symbols: [],
          accepted: ["2"],
          traps: []
        }
      ],
      solutionHtml: `$\\vec{OQ} \\cdot \\mathbf{n} = 4(2) + 1(-1) + (-2)(2) = 3$.<br>Shortest distance $= \\frac{|3 - 9|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{6}{3} = 2$.`
    },
    {
      id: "TMJC-2025-P1-Q10bd",
      skillId: "3.3.3",
      source: "TMJC Prelim 2025 P1 Q10(b)(d)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `A rooftop is modelled by the plane $p : 2x + y - z = 7$. A drone starts at $A(2, 1, 0)$ and descends to the rooftop along the shortest path.<br>Find the coordinates where the drone lands on $p$, and find the larger constant $d_1$ (in terms of $d$) for a parallel second rooftop $2x + y - z = d_1$ at perpendicular distance $d$ units from $p$.`,
      parts: [
        {
          id: "p1",
          label: "(a) Landing coordinates on $p =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "Find foot of perpendicular from A(2, 1, 0) to p",
          symbols: ["(", ")", "-"],
          accepted: ["(8/3,4/3,-1/3)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Larger constant $d_1$ in terms of $d$:",
          type: "text",
          placeholder: "Format: 7 + k*d",
          hint: "|d₁ - 7| / √6 = d",
          symbols: ["√", "(", ")", "+"],
          accepted: ["7+√6d", "7+d√6", "7+sqrt(6)*d", "7+d*sqrt(6)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Line through $A$ perpendicular to $p$: $\\mathbf{r} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}$. Substituting into $p$: $2(2 + 2\\lambda) + (1 + \\lambda) - (-\\lambda) = 7 \\Rightarrow 6\\lambda = 2 \\Rightarrow \\lambda = \\frac{1}{3}$, giving $\\left(\\frac{8}{3}, \\frac{4}{3}, -\\frac{1}{3}\\right)$.<br><strong>(b)</strong> $\\frac{|d_1 - 7|}{\\sqrt{6}} = d \\Rightarrow d_1 = 7 + \\sqrt{6}d$ (larger value).`
    },
    {
      id: "JPJC-Promo-2025-Q11iv",
      skillId: "3.3.3",
      source: "JPJC Promo 2025 Q11(ii)-(iv)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The line $l : \\mathbf{r} = \\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ -3 \\\\ 1 \\end{pmatrix}$ intersects the plane $p_1 : x - 2y + 5z = 25$ at $P\\left(\\frac{9}{2}, -\\frac{13}{2}, \\frac{3}{2}\\right)$.<br>The foot of perpendicular from $A(2, 1, -1)$ to $p_1$ is $F(3, -1, 4)$. Find a direction vector (with $x$-component $-1$) of the line $l'$, the reflection of $l$ in $p_1$.`,
      parts: [
        {
          id: "p1",
          label: "Direction vector of reflected line $l'$ (with $x$-component $-1$):",
          type: "text",
          placeholder: "Format: (-1, y, z)",
          hint: "Find A' = 2F - A, then compute PA'",
          symbols: ["(", ")", "-"],
          accepted: ["(-1,7,15)", "-i+7j+15k"],
          traps: []
        }
      ],
      solutionHtml: `Reflected point $\\vec{OA'} = 2\\vec{OF} - \\vec{OA} = \\begin{pmatrix} 6 - 2 \\\\ -2 - 1 \\\\ 8 - (-1) \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ -3 \\\\ 9 \\end{pmatrix}$.<br>Since $P\\left(\\frac{9}{2}, -\\frac{13}{2}, \\frac{3}{2}\\right)$ lies on $p_1$, $\\vec{PA'} = \\begin{pmatrix} 4 - 4.5 \\\\ -3 - (-6.5) \\\\ 9 - 1.5 \\end{pmatrix} = \\begin{pmatrix} -0.5 \\\\ 3.5 \\\\ 7.5 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} -1 \\\\ 7 \\\\ 15 \\end{pmatrix}$.`
    },
    {
      id: "ASRJC-2023-P2-Q4c-Mod",
      skillId: "3.3.3",
      source: "ASRJC Prelim 2023 P2 Q4(c) (Modified)",
      tier: 2,
      ao: "AO1 • AO2",
      promptHtml: `The line $l : \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 2 \\\\ -2 \\end{pmatrix}$ is parallel to the plane $\\Pi : 2x + y + 2z = 6$.<br>Find the exact shortest distance between the line $l$ and the plane $\\Pi$.`,
      parts: [
        {
          id: "p1",
          label: "Shortest distance between $l$ and $\\Pi =$",
          type: "text",
          placeholder: "Enter exact fraction or integer",
          hint: "Pick any point on l (such as (1, 0, 2)) and compute its distance to Π",
          symbols: [],
          accepted: ["0"],
          traps: []
        }
      ],
      solutionHtml: `Checking $\\mathbf{d} \\cdot \\mathbf{n} = 1(2) + 2(1) + (-2)(2) = 0$, so $l \\parallel \\Pi$.<br>Evaluating $2x + y + 2z$ at base point $(1, 0, 2)$ gives $2(1) + 0 + 2(2) = 6$, which means $l$ lies <strong>completely inside</strong> $\\Pi$! Hence the shortest distance is $0$.`
    },
    {
      id: "RI-2025-P2-Q4e",
      skillId: "3.3.3",
      source: "RI Prelim 2025 P2 Q4(e)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A slope is modelled by the plane $p : 2x + 3y + z = -1$, and a sensor is mounted above the slope at $E(5, 2, 1)$.<br>A second slope is modelled as a plane $q$ parallel to $p$ such that $E$ is equidistant from $p$ and $q$ ($q \\neq p$). Find a Cartesian equation of $q$.`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation of $q$:",
          type: "text",
          placeholder: "Format: 2x + 3y + z = d",
          hint: "Evaluate 2x + 3y + z at E(5, 2, 1) — it is the midpoint between -1 and d",
          symbols: ["="],
          accepted: ["2x+3y+z=35"],
          traps: [
            {
              match: ["2x+3y+z=17", "2x+3y+z=18"],
              msg: "Midpoint Trap: At $E(5, 2, 1)$, $2(5) + 3(2) + 1 = 17$. Since $E$ is <strong>equidistant</strong> from $p$ ($= -1$) and $q$ ($= d$), $17$ is the average of $-1$ and $d$: $\\frac{-1 + d}{2} = 17 \\Rightarrow d = 35$!"
            }
          ]
        }
      ],
      solutionHtml: `At $E(5, 2, 1)$, the value of $2x + 3y + z$ is $2(5) + 3(2) + 1 = 17$.<br>Since $E$ lies midway between $p$ ($2x + 3y + z = -1$) and parallel plane $q$ ($2x + 3y + z = d$), $\\frac{-1 + d}{2} = 17 \\Rightarrow d = 35$. Thus $q : 2x + 3y + z = 35$.`
    },
    {
      id: "RI-Promo-2024-Q9d",
      skillId: "3.3.3",
      source: "RI Promo 2024 Q9(d)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `The plane $p$ has Cartesian equation $2x + y + 2z = 10$ and the plane $q$ has Cartesian equation $2x - 2y + z = 2$.<br>The plane $q$ is reflected about the plane $p$ to obtain the plane $q'$. Find a Cartesian equation of $q'$ (with $x$-coefficient $1$).`,
      parts: [
        {
          id: "p1",
          label: "Cartesian equation of $q'$:",
          type: "text",
          placeholder: "Format: x + by + cz = d",
          hint: "Reflect B(0, -1, 0) on q across p to get B', then form plane containing line of intersection and B'",
          symbols: ["="],
          accepted: ["x+2y+2z=13"],
          traps: []
        }
      ],
      solutionHtml: `1. Line of intersection $l$ of $p$ and $q$ passes through $(5, 4, 0)$ with direction $\\mathbf{d} = \\begin{pmatrix} -2 \\\\ -1 \\\\ 2 \\end{pmatrix}$.<br>2. Pick $B(0, -1, 0)$ on $q$ ($2(0) - 2(-1) + 0 = 2$). Foot of perpendicular $F$ from $B$ to $p$: $2(2\\lambda) + (-1 + \\lambda) + 2(2\\lambda) = 10 \\Rightarrow \\lambda = \\frac{11}{9}$, giving $B' = 2F - B = \\left(\\frac{44}{9}, \\frac{13}{9}, \\frac{44}{9}\\right)$.<br>3. Plane $q'$ contains $l$ and $B'$: normal $\\mathbf{n}_{q'} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$. Passing through $(5, 4, 0)$ gives $x + 2y + 2z = 5 + 8 + 0 = 13$.`
    },
    {
      id: "HCI-2025-P1-Q10b-Mod",
      skillId: "3.3.3",
      source: "HCI Prelim 2025 P1 Q10(b) (Modified)",
      tier: 3,
      ao: "AO2 • AO3",
      promptHtml: `A sphere with centre $C(3, -2, 5)$ and radius $R = 6$ intersects the plane $\\Pi : 2x - y + 2z = 9$ in a circle.<br>Find the coordinates of the centre $M$ of this circle of intersection, and find the exact radius $r$ of the circle.`,
      parts: [
        {
          id: "p1",
          label: "(a) Centre of circle $M =$",
          type: "text",
          placeholder: "Format: (x, y, z)",
          hint: "M is the foot of perpendicular from sphere centre C to plane Π",
          symbols: ["(", ")", "-"],
          accepted: ["(1,-1,3)"],
          traps: []
        },
        {
          id: "p2",
          label: "(b) Exact radius $r$ of circle =",
          type: "text",
          placeholder: "Enter exact surd",
          hint: "By Pythagoras, r = √(R² - CM²)",
          symbols: ["√", "(", ")"],
          accepted: ["3√3", "3*sqrt(3)", "√27", "sqrt(27)"],
          traps: []
        }
      ],
      solutionHtml: `<strong>(a)</strong> Line through $C$ perpendicular to $\\Pi$: $\\mathbf{r} = \\begin{pmatrix} 3 \\\\ -2 \\\\ 5 \\end{pmatrix} + \\lambda \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$.<br>Substituting into $\\Pi$: $2(3 + 2\\lambda) - (-2 - \\lambda) + 2(5 + 2\\lambda) = 9 \\Rightarrow 18 + 9\\lambda = 9 \\Rightarrow \\lambda = -1$, giving $M(1, -1, 3)$.<br><strong>(b)</strong> Distance $CM = \\sqrt{(3 - 1)^2 + (-2 - (-1))^2 + (5 - 3)^2} = \\sqrt{4 + 1 + 4} = 3$. By Pythagoras' theorem, $r = \\sqrt{6^2 - 3^2} = \\sqrt{27} = 3\\sqrt{3}$.`
    }
  ]
};
