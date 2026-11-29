/**
 * 9758 H2 Mathematics - Topic 3.1: Basic Properties of Vectors
 * Modular Question Bank for Adaptive Testing
 * 
 * Difficulty Tiers:
 * 1 = Foundational (Direct scalar/vector products, projections, simple ratio theorem)
 * 2 = Standard (Combined geometry, area of triangle/parallelogram, vector equations of lines)
 * 3 = Challenging (Abstract vector proofs, multi-step collinearity, non-standard geometric ratios)
 */

export const topic3_1 = {
  topicId: "3.1",
  title: "Basic Properties of Vectors",
  syllabusCode: "9758",
  subtopics: [
    "Addition, subtraction & scalar multiplication",
    "Position vectors & Ratio Theorem",
    "Scalar product & Length of projection",
    "Vector product & Area of triangle/parallelogram",
    "Collinearity & Vector proofs"
  ],
  questions: [
    {
      id: "VEC-3.1-01",
      topic: "3.1",
      source: "TJC Prelim 9758/2025/P1/Q6",
      difficulty: 1,
      tags: ["ratio-theorem", "projection-vector", "area-of-triangle"],
      stem: "The points $A$ and $B$ lie on a circle with centre $O$ and radius $\\lambda$ units. With reference to the origin $O$, points $A$ and $B$ have position vectors $\\mathbf{a}$ and $\\mathbf{b}$ respectively. The point $X$ on the line segment $AB$ is such that $AX : XB = 1 : 3$ and the point $Y$ is the foot of perpendicular of $X$ on $OB$.",
      parts: [
        {
          part: "a",
          marks: 1,
          question: "Find the position vector of $X$.",
          answer: "$\\vec{OX} = \\frac{3\\mathbf{a} + \\mathbf{b}}{4}$"
        },
        {
          part: "b",
          marks: 1,
          question: "It is given that the acute angle $AOB$ is $\\frac{\\pi}{6}$. Find $\\mathbf{a} \\cdot \\mathbf{b}$ in terms of $\\lambda$.",
          answer: "$\\frac{\\sqrt{3}}{2}\\lambda^2$"
        },
        {
          part: "c",
          marks: 2,
          question: "Show that the position vector of $Y$ is $\\frac{2 + 3\\sqrt{3}}{8}\\mathbf{b}$.",
          answer: "Proof using $(\\vec{OX} \\cdot \\hat{\\mathbf{b}})\\hat{\\mathbf{b}}$"
        },
        {
          part: "d",
          marks: 4,
          question: "Hence find the exact area of $\\triangle OXY$ in terms of $\\lambda$.",
          answer: "$\\frac{3(2 + 3\\sqrt{3})}{128}\\lambda^2\\text{ units}^2$"
        }
      ]
    },
    {
      id: "VEC-3.1-02",
      topic: "3.1",
      source: "NJC Prelim 9758/2024/01/Q2",
      difficulty: 1,
      tags: ["scalar-product", "angle-between-vectors", "length-of-projection"],
      stem: "Relative to the origin $O$, the points $A$ and $B$ have position vectors $\\mathbf{a} = 2\\mathbf{i} - \\mathbf{j} + 2\\mathbf{k}$ and $\\mathbf{b} = 3\\mathbf{i} + 4\\mathbf{j} - 12\\mathbf{k}$ respectively.",
      parts: [
        {
          part: "i",
          marks: 2,
          question: "Find the exact cosine of $\\angle AOB$.",
          answer: "$-\\frac{22}{39}$"
        },
        {
          part: "ii",
          marks: 2,
          question: "Find the exact length of projection of $\\vec{OA}$ onto $\\vec{OB}$.",
          answer: "$\\frac{22}{13}$"
        },
        {
          part: "iii",
          marks: 3,
          question: "Point $C$ lies on $AB$ produced such that $AB : BC = 2 : 1$. Find the position vector of $C$.",
          answer: "$\\frac{7}{2}\\mathbf{i} + \\frac{13}{2}\\mathbf{j} - 19\\mathbf{k}$"
        }
      ]
    },
    {
      id: "VEC-3.1-03",
      topic: "3.1",
      source: "JPJC Prelim 9758/2024/01/Q6",
      difficulty: 2,
      tags: ["ratio-theorem", "area-of-triangle", "collinearity", "vector-equation"],
      stem: "Referred to the origin $O$, points $A$ and $B$ have position vectors $\\mathbf{a}$ and $\\mathbf{b}$ respectively such that $\\angle AOB = 30^\\circ$ and $|\\mathbf{a}| = 4|\\mathbf{b}|$.",
      parts: [
        {
          part: "i",
          marks: 4,
          question: "Point $C$ has position vector $m\\mathbf{a} + n\\mathbf{b}$, where $m$ and $n$ are positive integers. Find the area of triangle $ABC$ in terms of $m$, $n$ and $|\\mathbf{b}|$.",
          answer: "$(m + n - 1)|\\mathbf{b}|^2$"
        },
        {
          part: "ii",
          marks: 2,
          question: "Point $D$ is the mid-point of $OA$ and point $E$ lies on $OB$ such that $OE : EB = 3 : 2$. Find the position vectors $\\vec{OD}$ and $\\vec{OE}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$.",
          answer: "$\\vec{OD} = \\frac{1}{2}\\mathbf{a}$, $\\vec{OE} = \\frac{3}{5}\\mathbf{b}$"
        },
        {
          part: "iii",
          marks: 4,
          question: "Show that the vector equation of the line $BD$ can be written as $\\mathbf{r} = \\lambda\\mathbf{a} + (1 - 2\\lambda)\\mathbf{b}$, where $\\lambda$ is a parameter. By finding the vector equation of the line $AE$ in a similar form in terms of a parameter $\\mu$, find, in terms of $\\mathbf{a}$ and $\\mathbf{b}$, the position vector of the point $F$ where the lines $BD$ and $AE$ meet.",
          answer: "$\\frac{2}{7}\\mathbf{a} + \\frac{3}{7}\\mathbf{b}$"
        }
      ]
    },
    {
      id: "VEC-3.1-04",
      topic: "3.1",
      source: "YIJC Prelim 9758/2024/02/Q2",
      difficulty: 2,
      tags: ["scalar-product", "vector-product", "length-of-projection", "identities"],
      stem: "Vectors $\\mathbf{u}$ and $\\mathbf{v}$ are non-zero vectors such that $\\sqrt{3}|\\mathbf{u} \\times \\mathbf{v}| = \\mathbf{u} \\cdot \\mathbf{v}$ and the angle between the direction of $\\mathbf{u}$ and the direction of $\\mathbf{v}$ is $\\theta$.",
      parts: [
        {
          part: "a",
          marks: 3,
          question: "Explain why $\\theta$ is an acute angle and show that $\\theta = 30^\\circ$.",
          answer: "Proof ($\\mathbf{u} \\cdot \\mathbf{v} = \\sqrt{3}|\\mathbf{u} \\times \\mathbf{v}| > 0 \\implies \\cos\\theta > 0$, hence $\\theta$ is acute; $\\tan\\theta = \\frac{1}{\\sqrt{3}} \\implies \\theta = 30^\\circ$)"
        },
        {
          part: "b(i)",
          marks: 1,
          question: "It is now given that $\\mathbf{u}$ is a unit vector and $|\\mathbf{v}| = 3$. Give the geometrical interpretation of $\\mathbf{u} \\cdot \\mathbf{v}$.",
          answer: "Length of projection of $\\mathbf{v}$ onto $\\mathbf{u}$"
        },
        {
          part: "b(ii)",
          marks: 3,
          question: "Find the value of $(\\mathbf{u} \\times \\mathbf{v} + \\mathbf{u}) \\cdot (\\mathbf{v} \\times \\mathbf{u})$.",
          answer: "$-\\frac{9}{4}$"
        }
      ]
    },
    {
      id: "VEC-3.1-05",
      topic: "3.1",
      source: "EJC Prelim 9758/2025/P1/Q6",
      difficulty: 2,
      tags: ["circle-geometry", "scalar-product-proof", "ratio-theorem"],
      stem: "There are three distinct points $A$, $B$ and $P$. The point $P$ lies on the circle with centre $O$ and diameter $AB$. Relative to the origin $O$, the position vectors of points $A$ and $P$ are $\\mathbf{a}$ and $\\mathbf{p}$ respectively.",
      parts: [
        {
          part: "a",
          marks: 3,
          question: "By expressing $\\vec{AP}$ and $\\vec{BP}$ in terms of $\\mathbf{a}$ and $\\mathbf{p}$, show that $\\vec{AP} \\cdot \\vec{BP} = 0$.",
          answer: "Proof ($(\\mathbf{p} - \\mathbf{a}) \\cdot (\\mathbf{p} + \\mathbf{a}) = |\\mathbf{p}|^2 - |\\mathbf{a}|^2 = 0$ since radii are equal)"
        },
        {
          part: "b",
          marks: 2,
          question: "The point $C$ with position vector $\\mathbf{c}$ lies on $AB$ produced such that $AC : AB = \\lambda : 1$. Find $\\mathbf{c}$ in terms of $\\lambda$ and $\\mathbf{a}$.",
          answer: "$(1 - 2\\lambda)\\mathbf{a}$"
        },
        {
          part: "c",
          marks: 4,
          question: "It is given that $PC$ is a tangent to the circle and that $\\angle AOP = 120^\\circ$. Using a suitable scalar product, find the value of $\\lambda$.",
          answer: "$\\frac{3}{2}$"
        }
      ]
    },
    {
      id: "VEC-3.1-06",
      topic: "3.1",
      source: "ACJC Prelim 9758/2024/01/Q4",
      difficulty: 2,
      tags: ["vector-product", "area-of-parallelogram", "length-of-projection"],
      stem: "Referred to the origin $O$, two non-parallel vectors $\\mathbf{a}$ and $\\mathbf{b}$ are such that $|\\mathbf{a}| = 3$, $|\\mathbf{b}| = 2$, and the angle between $\\mathbf{a}$ and $\\mathbf{b}$ is $60^\\circ$.",
      parts: [
        {
          part: "i",
          marks: 2,
          question: "Find the exact value of $|\\mathbf{a} \\times \\mathbf{b}|$.",
          answer: "$3\\sqrt{3}$"
        },
        {
          part: "ii",
          marks: 3,
          question: "Given that $\\mathbf{p} = 2\\mathbf{a} - \\mathbf{b}$ and $\\mathbf{q} = \\mathbf{a} + 3\\mathbf{b}$, find the exact area of the parallelogram with adjacent sides represented by $\\mathbf{p}$ and $\\mathbf{q}$.",
          answer: "$21\\sqrt{3}$"
        },
        {
          part: "iii",
          marks: 3,
          question: "Find the exact length of projection of $\\mathbf{p}$ onto $\\mathbf{q}$.",
          answer: "$\\frac{15}{\\sqrt{57}}$"
        }
      ]
    },
    {
      id: "VEC-3.1-07",
      topic: "3.1",
      source: "HCI Prelim 9758/2023/01/Q5",
      difficulty: 3,
      tags: ["collinearity", "ratio-theorem", "vector-equations", "proof"],
      stem: "In triangle $OAB$, $\\vec{OA} = \\mathbf{a}$ and $\\vec{OB} = \\mathbf{b}$. The point $P$ lies on $OA$ such that $OP : PA = 2 : 1$, and the point $Q$ lies on $AB$ such that $AQ : QB = 1 : 3$. The lines $OQ$ and $BP$ intersect at $R$.",
      parts: [
        {
          part: "i",
          marks: 4,
          question: "Find $\\vec{OR}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$.",
          answer: "$\\frac{6}{11}\\mathbf{a} + \\frac{2}{11}\\mathbf{b}$"
        },
        {
          part: "ii",
          marks: 3,
          question: "The line $AR$ produced meets $OB$ at $S$. Find the ratio $OS : SB$.",
          answer: "$2 : 3$"
        }
      ]
    },
    {
      id: "VEC-3.1-08",
      topic: "3.1",
      source: "RI Prelim 9758/2023/01/Q6",
      difficulty: 3,
      tags: ["unit-vectors", "angle-bisector", "vector-product", "proof"],
      stem: "Non-zero vectors $\\mathbf{a}$, $\\mathbf{b}$ and $\\mathbf{c}$ satisfy $\\mathbf{a} \\times \\mathbf{b} = \\mathbf{b} \\times \\mathbf{c} = \\mathbf{c} \\times \\mathbf{a}$, where $\\mathbf{a} \\times \\mathbf{b} \\neq \\mathbf{0}$.",
      parts: [
        {
          part: "i",
          marks: 3,
          question: "Show that $\\mathbf{a} + \\mathbf{b} + \\mathbf{c} = \\mathbf{0}$.",
          answer: "Proof ($(\\mathbf{a} + \\mathbf{b} + \\mathbf{c}) \\times \\mathbf{b} = \\mathbf{0}$ and $(\\mathbf{a} + \\mathbf{b} + \\mathbf{c}) \\times \\mathbf{a} = \\mathbf{0}$; since $\\mathbf{a}, \\mathbf{b}$ are non-parallel, $\\mathbf{a} + \\mathbf{b} + \\mathbf{c} = \\mathbf{0}$)"
        },
        {
          part: "ii",
          marks: 4,
          question: "It is further given that $|\\mathbf{a}| = |\\mathbf{b}| = |\\mathbf{c}| = 1$. Find the exact value of $|\\mathbf{a} - \\mathbf{b}|$.",
          answer: "$\\sqrt{3}$"
        }
      ]
    }
  ]
};
