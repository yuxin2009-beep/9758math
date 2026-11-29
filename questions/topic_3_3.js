/**
 * 9758 H2 Mathematics - Topic 3.3: Planes in 3D
 * Modular Question Bank for Adaptive Testing
 * 
 * Difficulty Tiers:
 * 1 = Foundational (Plane from 3 points / normal & point, line-plane intersection, distance point-to-plane)
 * 2 = Standard (Foot of perpendicular, reflection of point/line in plane, angles, line of intersection)
 * 3 = Challenging (Reflection of plane in plane, 3-plane systems/triangular prism, variable planes, contextual 3D)
 */

export const topic3_3 = {
  topicId: "3.3",
  title: "Planes in 3D",
  syllabusCode: "9758",
  subtopics: [
    "Vector, scalar product & Cartesian equations of a plane",
    "Line-plane & plane-plane intersections",
    "Angles between line & plane, and between two planes",
    "Foot of perpendicular & Shortest distance to a plane",
    "Reflections in a plane & Three-plane systems"
  ],
  questions: [
    {
      id: "VEC-3.3-01",
      topic: "3.3",
      source: "VJC Prelim 9758/2024/01/Q9",
      difficulty: 2,
      tags: ["plane-from-three-points", "foot-of-perpendicular", "reflection-of-point", "volume-of-pyramid"],
      stem: "Referred to the origin $O$, the points $A$, $B$ and $C$ have coordinates $(2, 1, 0)$, $(3, -1, 2)$ and $(1, 2, 3)$ respectively.",
      parts: [
        {
          part: "i",
          marks: 3,
          question: "Find a Cartesian equation of the plane $\\pi$ passing through $A$, $B$ and $C$.",
          answer: "$5x + y - z = 11$"
        },
        {
          part: "ii",
          marks: 4,
          question: "Point $D$ has coordinates $(7, 3, 1)$. Find the coordinates of the foot of the perpendicular from $D$ to $\\pi$, and hence find the coordinates of the reflection of $D$ in $\\pi$.",
          answer: "Foot: $\\left(\\frac{14}{3}, \\frac{38}{15}, \\frac{22}{15}\\right)$; Reflection: $\\left(\\frac{7}{3}, \\frac{31}{15}, \\frac{29}{15}\\right)$"
        },
        {
          part: "iii",
          marks: 3,
          question: "Find the exact volume of the tetrahedron $ABCD$.",
          answer: "$\\frac{13}{2}\\text{ units}^3$"
        }
      ]
    },
    {
      id: "VEC-3.3-02",
      topic: "3.3",
      source: "MI Prelim 9758/2024/01/Q8",
      difficulty: 2,
      tags: ["line-plane-intersection", "projection-of-line-onto-plane", "shortest-distance"],
      stem: "The plane $\\pi$ has equation $2x - y + 2z = 9$ and the line $l$ has equation $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix} + \\lambda \\begin{pmatrix} 1 \\\\ 1 \\\\ 2 \\end{pmatrix}$, $\\lambda \\in \\mathbb{R}$.",
      parts: [
        {
          part: "i",
          marks: 3,
          question: "Find the coordinates of the point of intersection $P$ between $l$ and $\\pi$.",
          answer: "$(3, 4, 3)$"
        },
        {
          part: "ii",
          marks: 4,
          question: "Find a vector equation of the line of projection of $l$ onto $\\pi$.",
          answer: "$\\mathbf{r} = \\begin{pmatrix} 3 \\\\ 4 \\\\ 3 \\end{pmatrix} + \\mu \\begin{pmatrix} -1 \\\\ 14 \\\\ 8 \\end{pmatrix}, \\ \\mu \\in \\mathbb{R}$"
        },
        {
          part: "iii",
          marks: 3,
          question: "Point $Q$ lies on $l$ such that the distance from $Q$ to $\\pi$ is $5$ units. Find the possible coordinates of $Q$.",
          answer: "$(6, 7, 9)$ or $(0, 1, -3)$"
        }
      ]
    },
    {
      id: "VEC-3.3-03",
      topic: "3.3",
      source: "DHS Prelim 9758/2024/01/Q8",
      difficulty: 2,
      tags: ["skew-lines", "plane-containing-line", "foot-of-perpendicular", "parallel-planes", "distance-between-parallel-planes"],
      stem: "The line $l_1$ passes through $A(1, 2, 4)$ and $B(-1, -1, 3)$. The line $l_2$ has equation $\\mathbf{r} = \\begin{pmatrix} 3 \\\\ -5 \\\\ 2 \\end{pmatrix} + t \\begin{pmatrix} 6 \\\\ -7 \\\\ 2 \\end{pmatrix}, \\ t \\in \\mathbb{R}$.",
      parts: [
        {
          part: "a",
          marks: 2,
          question: "Explain why $l_1$ and $l_2$ are skew lines.",
          answer: "Proof (Direction vectors are non-parallel and system of equations for intersection is inconsistent)"
        },
        {
          part: "b",
          marks: 3,
          question: "Find an equation of the plane, in scalar product form, that includes the midpoint of $AB$ and the line $l_2$.",
          answer: "$\\mathbf{r} \\cdot \\begin{pmatrix} -43 \\\\ -30 \\\\ 24 \\end{pmatrix} = 69$"
        },
        {
          part: "c",
          marks: 3,
          question: "The plane $\\pi_1$ has equation $2x + 7y + 5z = 18$. The point $C$ lies on $l_1$ such that the foot of perpendicular from $C$ to $\\pi_1$ has coordinates $(3, 1, 1)$. Find the coordinates of $C$.",
          answer: "$(5, 8, 6)$"
        },
        {
          part: "d",
          marks: 3,
          question: "The plane $\\pi_2$ has equation $3x - 4y + \\lambda z = \\mu$ and line $l_1$ does not intersect $\\pi_2$. Find the value of $\\lambda$. Hence find the acute angle between the planes $\\pi_1$ and $\\pi_2$.",
          answer: "$\\lambda = 6$, $\\theta = 83.3^\\circ$ or $1.45\\text{ rad}$"
        },
        {
          part: "e",
          marks: 3,
          question: "If the distance between $\\pi_2$ and $l_1$ is $2$ units, find the exact values of $\\mu$.",
          answer: "$\\mu = 19 - 2\\sqrt{61}$ or $19 + 2\\sqrt{61}$"
        }
      ]
    },
    {
      id: "VEC-3.3-04",
      topic: "3.3",
      source: "CJC Prelim 9758/2024/02/Q4",
      difficulty: 2,
      tags: ["line-perpendicular-to-plane", "reflection-of-line-in-plane", "angle-between-line-and-plane"],
      stem: "The plane $p$ has equation $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 3 \\\\ 4 \\end{pmatrix} + s \\begin{pmatrix} 2 \\\\ 0 \\\\ 1 \\end{pmatrix} + t \\begin{pmatrix} 0 \\\\ 1 \\\\ -1 \\end{pmatrix}$, and the line $l$ has equation $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 3 \\end{pmatrix} + \\lambda \\begin{pmatrix} -1 \\\\ 2 \\\\ 2 \\end{pmatrix}$, where $\\lambda, s, t$ are parameters.",
      parts: [
        {
          part: "a",
          marks: 5,
          question: "Show that $l$ is perpendicular to $p$ and find the coordinates of the point where $l$ and $p$ intersect.",
          answer: "$\\left(\\frac{1}{3}, \\frac{7}{3}, \\frac{13}{3}\\right)$"
        },
        {
          part: "b",
          marks: 2,
          question: "The line $m$ meets $l$ at the point $A(1, 1, 3)$ and it meets $p$ at the point $B(1, 3, 4)$. The line $n$ is the reflection of $m$ in $p$. Show that a vector equation of $n$ is $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 3 \\\\ 4 \\end{pmatrix} + \\mu \\begin{pmatrix} -4 \\\\ 2 \\\\ 5 \\end{pmatrix}, \\ \\mu \\in \\mathbb{R}$.",
          answer: "Proof using foot of perpendicular $F\\left(\\frac{1}{3}, \\frac{7}{3}, \\frac{13}{3}\\right)$ to find reflected point $A'\\left(-\\frac{1}{3}, \\frac{11}{3}, \\frac{17}{3}\\right)$"
        },
        {
          part: "c",
          marks: 2,
          question: "Find the acute angle between $n$ and $p$.",
          answer: "$1.11\\text{ rad}$ or $63.4^\\circ$"
        },
        {
          part: "d",
          marks: 3,
          question: "Hence or otherwise, find the area bounded by the lines $l$, $m$ and $n$.",
          answer: "$2\\text{ units}^2$"
        }
      ]
    },
    {
      id: "VEC-3.3-05",
      topic: "3.3",
      source: "DHS Prelim 9758/2025/P1/Q9",
      difficulty: 3,
      tags: ["distance-point-to-plane", "line-of-intersection", "three-planes", "triangular-prism"],
      stem: "The point $A$ has coordinates $(1, -2, 4)$ and the plane $\\pi_1$ has equation $2x - y + 2z = 5$.",
      parts: [
        {
          part: "a",
          marks: 2,
          question: "Find the exact shortest distance between $A$ and $\\pi_1$.",
          answer: "$\\frac{7}{3}$"
        },
        {
          part: "b",
          marks: 4,
          question: "The plane $\\pi_2$ has equation $x + 3y - az = 3$, where $a$ is a constant. Find the vector equation of line $l$, which is the line of intersection of $\\pi_1$ and $\\pi_2$, in terms of $a$.",
          answer: "$\\mathbf{r} = \\begin{pmatrix} \\frac{18}{7} \\\\ \\frac{1}{7} \\\\ 0 \\end{pmatrix} + \\lambda \\begin{pmatrix} a - 6 \\\\ 2a + 2 \\\\ 7 \\end{pmatrix}, \\ \\lambda \\in \\mathbb{R}$"
        },
        {
          part: "c",
          marks: 2,
          question: "The plane $\\pi_3$ has equation $bx - 2y + 4z = 3$, where $b$ is a constant. Show that $(a - 6)(b - 4) = 0$ if $l$ is parallel to $\\pi_3$.",
          answer: "Proof using $\\mathbf{d}_l \\cdot \\mathbf{n}_3 = 0$"
        },
        {
          part: "d",
          marks: 4,
          question: "State the conditions that $a$ and $b$ must follow for the three planes to form a triangular prism, where all the planes are non-parallel and they do not have any point in common. Justify your answer.",
          answer: "$a = 6$ and $b \\neq 4$ (If $b = 4$, $\\pi_3$ is parallel to $\\pi_1$; with $a = 6$ and $b \\neq 4$, $l$ is parallel to $\\pi_3$ and point $\\left(\\frac{18}{7}, \\frac{1}{7}, 0\\right)$ on $l$ does not satisfy $\\pi_3$, ensuring no common intersection)"
        }
      ]
    },
    {
      id: "VEC-3.3-06",
      topic: "3.3",
      source: "TJC Prelim 9758/2025/P1/Q11",
      difficulty: 3,
      tags: ["contextual-modelling", "line-of-intersection", "angle-between-planes", "foot-of-perpendicular"],
      stem: "At a campsite, an A-frame tent is pitched on level ground. Its roof is formed by two slanted polyester sheets lying on two intersecting planes: $\\pi_1 : x + y + az = 6$ and $\\pi_2 : 2x - y + z = 4$, where $a$ is a positive real constant. The intersection of $\\pi_1$ and $\\pi_2$ forms a central ridge in the form of a line $AB$. This ridge is extended with a rope, which is secured to the ground at the point $C$ for stability. The ground is assumed to be the horizontal $xy$-plane.",
      parts: [
        {
          part: "a",
          marks: 2,
          question: "Find a vector parallel to the central ridge, giving your answer in terms of $a$.",
          answer: "$\\begin{pmatrix} 1 + a \\\\ -1 + 2a \\\\ -3 \\end{pmatrix}$"
        },
        {
          part: "b",
          marks: 4,
          question: "If $C$ lies on $AB$ produced, show that the coordinates of $C$ are $\\left(\\frac{10}{3}, \\frac{8}{3}, 0\\right)$. Hence, or otherwise, write down a vector equation of line $AB$ in terms of $a$.",
          answer: "$\\mathbf{r} = \\frac{1}{3}\\begin{pmatrix} 10 \\\\ 8 \\\\ 0 \\end{pmatrix} + \\mu \\begin{pmatrix} 1 + a \\\\ -1 + 2a \\\\ -3 \\end{pmatrix}, \\ \\mu \\in \\mathbb{R}$"
        },
        {
          part: "c",
          marks: 3,
          question: "If the angle between the two slanted polyester sheets is $60^\\circ$, find the value of $a$.",
          answer: "$2$"
        },
        {
          part: "d",
          marks: 3,
          question: "It is now given that $a = 1$. A string is tied between two hooks inside the tent to hang decorations. One hook is fixed at $D(2, 3, 1)$ which lies on $\\pi_1$. The other hook is located at $E$ which lies on $\\pi_2$ such that the string $DE$ is perpendicular to $\\pi_2$. Find the coordinates of $E$.",
          answer: "$\\left(\\frac{8}{3}, \\frac{8}{3}, \\frac{4}{3}\\right)$"
        }
      ]
    },
    {
      id: "VEC-3.3-07",
      topic: "3.3",
      source: "RI Promo 9758/2024/Q9",
      difficulty: 3,
      tags: ["line-of-intersection", "angle-between-planes", "distance-point-to-plane", "reflection-of-plane"],
      stem: "The planes $p$ and $q$ have equations $\\mathbf{r} = (2 + \\lambda - 2\\mu)\\mathbf{i} + (-3\\lambda + \\mu)\\mathbf{j} + (3 - \\lambda + 2\\mu)\\mathbf{k}$ and $\\mathbf{r} \\cdot \\begin{pmatrix} a \\\\ -1 \\\\ b \\end{pmatrix} = 1$ respectively, where $a$ and $b$ are constants and $\\lambda$ and $\\mu$ are parameters. The line $l$ passes through the point $(5, 4, 0)$ and is parallel to $-2\\mathbf{i} - \\mathbf{j} + 2\\mathbf{k}$. The planes $p$ and $q$ meet in the line $l$.",
      parts: [
        {
          part: "a",
          marks: 2,
          question: "Show that $a = 1$ and $b = \\frac{1}{2}$.",
          answer: "Proof using point $(5, 4, 0)$ on $q$ and direction vector perpendicular to normal of $q$"
        },
        {
          part: "b",
          marks: 3,
          question: "Find the exact acute angle between the planes $p$ and $q$.",
          answer: "$45^\\circ$"
        },
        {
          part: "c",
          marks: 4,
          question: "Find the distance from the point $A(2, 0, 3)$ to the plane $q$. Hence deduce the shortest distance from $A$ to $l$.",
          answer: "Distance to $q$: $\\frac{5}{3}$; Distance to $l$: $\\frac{5}{3}\\sqrt{2}$"
        },
        {
          part: "d",
          marks: 3,
          question: "The plane $q$ is reflected about the plane $p$ to obtain the plane $q'$. Find a Cartesian equation of the plane $q'$.",
          answer: "$x + 2y + 2z = 13$"
        }
      ]
    },
    {
      id: "VEC-3.3-08",
      topic: "3.3",
      source: "ASRJC Prelim 9758/2024/01/Q10",
      difficulty: 3,
      tags: ["variable-plane", "line-contained-in-plane", "angle-between-line-and-plane", "locus"],
      stem: "A family of planes $\\Pi_k$ has equation $(1 + 2k)x + (2 - k)y + (3 + k)z = 7 + 4k$, where $k \\in \\mathbb{R}$.",
      parts: [
        {
          part: "i",
          marks: 4,
          question: "Show that all planes in the family $\\Pi_k$ contain a fixed line $l$, and find a vector equation of $l$.",
          answer: "$\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + \\lambda \\begin{pmatrix} 5 \\\\ -1 \\\\ -3 \\end{pmatrix}, \\ \\lambda \\in \\mathbb{R}$"
        },
        {
          part: "ii",
          marks: 3,
          question: "Find the value(s) of $k$ for which the plane $\\Pi_k$ is perpendicular to the plane $x + y - z = 0$.",
          answer: "$k = 0$"
        },
        {
          part: "iii",
          marks: 4,
          question: "Find the value(s) of $k$ such that the acute angle between $\\Pi_k$ and the $z$-axis is $30^\\circ$.",
          answer: "$k = \\frac{11 \\pm 2\\sqrt{34}}{5}$"
        }
      ]
    }
  ]
};
