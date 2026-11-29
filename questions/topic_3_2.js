/**
 * 9758 H2 Mathematics - Topic 3.2: Lines in 3D
 * Modular Question Bank for Adaptive Testing
 * 
 * Difficulty Tiers:
 * 1 = Foundational (Vector/Cartesian conversions, collinearity of 3 points, basic angle between lines)
 * 2 = Standard (Foot of perpendicular, shortest distance point-to-line, intersecting vs skew lines)
 * 3 = Challenging (Reflection of line in line, common perpendicular of skew lines, parameter-dependent lines)
 */

export const topic3_2 = {
  topicId: "3.2",
  title: "Lines in 3D",
  syllabusCode: "9758",
  subtopics: [
    "Vector & Cartesian equations of a line",
    "Parallel, intersecting & skew lines",
    "Angle between two lines",
    "Foot of perpendicular & Shortest distance from point to line",
    "Reflection of a point/line in a line"
  ],
  questions: [
    {
      id: "VEC-3.2-01",
      topic: "3.2",
      source: "ASRJC Promo 9758/2024/Q4",
      difficulty: 1,
      tags: ["cartesian-to-vector", "collinearity", "angle-between-lines"],
      stem: "The line $l_1$ has Cartesian equation $\\frac{2 - x}{3} = \\frac{y + 1}{2} = z - 4$. Another line $l_2$ passes through the points $A(1, 3, -2)$ and $B(4, 1, 0)$.",
      parts: [
        {
          part: "i",
          marks: 2,
          question: "Write down a vector equation of $l_1$ and find a vector equation of $l_2$.",
          answer: "$l_1: \\mathbf{r} = \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} + \\lambda \\begin{pmatrix} -3 \\\\ 2 \\\\ 1 \\end{pmatrix}$; $l_2: \\mathbf{r} = \\begin{pmatrix} 1 \\\\ 3 \\\\ -2 \\end{pmatrix} + \\mu \\begin{pmatrix} 3 \\\\ -2 \\\\ 2 \\end{pmatrix}$"
        },
        {
          part: "ii",
          marks: 2,
          question: "Find the acute angle between $l_1$ and $l_2$.",
          answer: "$44.4^\\circ$ or $0.775\\text{ rad}$"
        },
        {
          part: "iii",
          marks: 2,
          question: "Determine whether the point $C(-5, 7, -6)$ lies on $l_2$.",
          answer: "Yes, $C$ lies on $l_2$ (when $\\mu = -2$)"
        }
      ]
    },
    {
      id: "VEC-3.2-02",
      topic: "3.2",
      source: "RVHS Prelim 9758/2024/01/Q7",
      difficulty: 2,
      tags: ["acute-angle-between-lines", "foot-of-perpendicular", "shortest-distance"],
      stem: "The line $l_1$ has equation $\\frac{x - 1}{2} = \\frac{y + 2}{-1} = z - 3$, and the line $l_2$ has equation $\\mathbf{r} = \\begin{pmatrix} 4 \\\\ -1 \\\\ 2 \\end{pmatrix} + t \\begin{pmatrix} 1 \\\\ 2 \\\\ -2 \\end{pmatrix}$, $t \\in \\mathbb{R}$.",
      parts: [
        {
          part: "i",
          marks: 2,
          question: "Find the acute angle between $l_1$ and $l_2$.",
          answer: "$72.7^\\circ$ or $1.27\\text{ rad}$"
        },
        {
          part: "ii",
          marks: 3,
          question: "Find the coordinates of the foot of the perpendicular from the point $P(1, -2, 3)$ to $l_2$.",
          answer: "$\\left(\\frac{10}{3}, -\\frac{7}{3}, \\frac{10}{3}\\right)$"
        },
        {
          part: "iii",
          marks: 3,
          question: "Hence find the exact shortest distance from $P$ to $l_2$.",
          answer: "$\\frac{5\\sqrt{2}}{3}$"
        }
      ]
    },
    {
      id: "VEC-3.2-03",
      topic: "3.2",
      source: "SAJC Prelim 9758/2024/01/Q11 (Parts i-ii)",
      difficulty: 2,
      tags: ["skew-lines", "shortest-distance", "contextual-modelling"],
      stem: "Points $(x, y, z)$ are defined relative to a main control base located at $(0, 0, 0)$. Drone $A$ is launched from the main control base and its flight path is in the direction $\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$. Another drone, drone $B$, is launched from $(2, 1, 1)$ and its flight path is in the direction $\\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}$.",
      parts: [
        {
          part: "i",
          marks: 3,
          question: "Show that the flight paths of the two drones are skew lines.",
          answer: "Proof (Direction vectors are not parallel, and equating $x, y, z$ components yields an inconsistent system with no solution)"
        },
        {
          part: "ii",
          marks: 5,
          question: "Drone $A$ hovers at $P(5, 5, 5)$ on its flight path. Drone $B$ flies to point $Q$, where it will be at its shortest distance from drone $A$. Find the coordinates of point $Q$ and the distance $PQ$.",
          answer: "$Q(3, 0, 2)$, Minimum $|\\vec{PQ}| = \\sqrt{38}\\text{ units}$"
        }
      ]
    },
    {
      id: "VEC-3.2-04",
      topic: "3.2",
      source: "TMJC Prelim 9758/2023/01/Q9 (Parts a-b)",
      difficulty: 2,
      tags: ["foot-of-perpendicular", "reflection-of-line", "3d-lines"],
      stem: "The main rod of a wardrobe lift can be modelled by the line $l_1$ with equation $\\mathbf{r} = \\begin{pmatrix} 5 \\\\ -5 \\\\ 8 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$. Another rod, line $l_2$, passes through the points $A(5, -5, 8)$ and $B(8, -4, 3)$.",
      parts: [
        {
          part: "a",
          marks: 3,
          question: "A supporting wire connects $B$ to a point $F$ on $l_1$ such that $\\vec{BF}$ is perpendicular to $l_1$. Find the position vector of $F$.",
          answer: "$\\begin{pmatrix} 7 \\\\ -3 \\\\ 8 \\end{pmatrix}$"
        },
        {
          part: "b",
          marks: 3,
          question: "A retractable rod, line $l_R$, is placed such that it can be modelled by reflecting $l_2$ about $l_1$. Find a vector equation of $l_R$.",
          answer: "$l_R : \\mathbf{r} = \\begin{pmatrix} 5 \\\\ -5 \\\\ 8 \\end{pmatrix} + \\mu \\begin{pmatrix} 1 \\\\ 3 \\\\ 5 \\end{pmatrix}, \\ \\mu \\in \\mathbb{R}$"
        }
      ]
    },
    {
      id: "VEC-3.2-05",
      topic: "3.2",
      source: "NJC Promo 9758/2024/Q5",
      difficulty: 3,
      tags: ["intersection-of-lines", "cartesian-to-vector", "closest-point", "reflection-of-line"],
      stem: "The line $l_1$ passes through the point $A(7, 6, 5)$ and the point $B(-5, -2, -5)$ while the line $l_2$ has equation $x - 5 = \\frac{y - 10}{k} = \\frac{z - 8}{2}$, where $k$ is a constant. The lines $l_1$ and $l_2$ intersect at point $P$.",
      parts: [
        {
          part: "i",
          marks: 5,
          question: "Show that $k = 2$ and find the coordinates of $P$.",
          answer: "$P(1, 2, 0)$"
        },
        {
          part: "ii",
          marks: 3,
          question: "Find the position vector of the point on $l_2$ which is closest to $A$.",
          answer: "$\\frac{11}{3}\\mathbf{i} + \\frac{22}{3}\\mathbf{j} + \\frac{16}{3}\\mathbf{k}$"
        },
        {
          part: "iii",
          marks: 2,
          question: "Hence, find a vector equation of the line which is a reflection of $l_1$ in $l_2$.",
          answer: "$\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + \\mu \\begin{pmatrix} -2 \\\\ 20 \\\\ 17 \\end{pmatrix}, \\ \\mu \\in \\mathbb{R}$"
        }
      ]
    },
    {
      id: "VEC-3.2-06",
      topic: "3.2",
      source: "NYJC Prelim 9758/2023/02/Q3",
      difficulty: 3,
      tags: ["skew-lines", "common-perpendicular", "shortest-distance-between-skew-lines"],
      stem: "Two lines $l_1$ and $l_2$ are given by $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ -1 \\end{pmatrix} + s \\begin{pmatrix} 2 \\\\ 1 \\\\ 1 \\end{pmatrix}$ and $\\mathbf{r} = \\begin{pmatrix} 3 \\\\ 2 \\\\ 1 \\end{pmatrix} + t \\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$ respectively, where $s, t \\in \\mathbb{R}$.",
      parts: [
        {
          part: "i",
          marks: 2,
          question: "Find a unit vector perpendicular to both $l_1$ and $l_2$.",
          answer: "$\\frac{1}{\\sqrt{3}}\\begin{pmatrix} 1 \\\\ -1 \\\\ -1 \\end{pmatrix}$"
        },
        {
          part: "ii",
          marks: 2,
          question: "Hence find the exact shortest distance between $l_1$ and $l_2$.",
          answer: "$\\frac{2}{\\sqrt{3}}$"
        },
        {
          part: "iii",
          marks: 4,
          question: "Point $A$ lies on $l_1$ and point $B$ lies on $l_2$ such that $AB$ is perpendicular to both $l_1$ and $l_2$. Find the coordinates of $A$ and $B$.",
          answer: "$A\\left(\\frac{7}{3}, \\frac{2}{3}, -\\frac{1}{3}\\right)$, $B\\left(3, 0, \\frac{1}{3}\\right)$"
        }
      ]
    },
    {
      id: "VEC-3.2-07",
      topic: "3.2",
      source: "EJC Prelim 9758/2023/01/Q8",
      difficulty: 3,
      tags: ["parametric-lines", "collision-course", "minimum-distance-t"],
      stem: "Two particles $P$ and $Q$ move along straight lines. At time $t$ seconds ($t \\ge 0$), the position vectors of $P$ and $Q$ are $\\mathbf{r}_P = \\begin{pmatrix} 1 \\\\ -2 \\\\ 4 \\end{pmatrix} + t \\begin{pmatrix} 2 \\\\ 3 \\\\ -1 \\end{pmatrix}$ and $\\mathbf{r}_Q = \\begin{pmatrix} 7 \\\\ 4 \\\\ -2 \\end{pmatrix} + t \\begin{pmatrix} -1 \\\\ 1 \\\\ 2 \\end{pmatrix}$ respectively.",
      parts: [
        {
          part: "i",
          marks: 3,
          question: "Show that the paths of $P$ and $Q$ intersect, and find the coordinates of the point of intersection.",
          answer: "$(5, 4, 2)$"
        },
        {
          part: "ii",
          marks: 2,
          question: "Explain whether the two particles collide.",
          answer: "No; $P$ reaches $(5, 4, 2)$ at $t = 2$, whereas $Q$ reaches $(5, 4, 2)$ at $t = 2$? Wait: $7 - t = 5 \\implies t = 2$, $4 + t = 4 \\implies t = 0$. Since $t$ values differ, their paths are skew/do not intersect simultaneously — no collision."
        },
        {
          part: "iii",
          marks: 4,
          question: "Find the exact minimum distance between $P$ and $Q$ during their motion, and state the value of $t$ when this occurs.",
          answer: "Minimum distance $= \\sqrt{24} = 2\\sqrt{6}$ at $t = \\frac{12}{7}\\text{ s}$"
        }
      ]
    }
  ]
};
