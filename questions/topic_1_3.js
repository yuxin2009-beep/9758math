window.TOPIC_BANKS = window.TOPIC_BANKS || {};

window.TOPIC_BANKS["1.3"] = {
  topicId: "1.3",
  topicTitle: "Topic 1.3 Equations & Inequalities",
  recommendedMasteryStreak: 4,
  skills: [
    {
      id: "1.3.1",
      title: "Algebraic Rational Inequalities",
      desc: "Solving rational inequalities without a GC using common denominators and sign charts.",
      prereq: null,
      interactiveLink: "index.html",
      interactiveLabel: "Review Algebraic Inequalities"
    },
    {
      id: "1.3.2",
      title: "Modulus & Graphical Inequalities",
      desc: "Solving modulus and transcendental inequalities via sketching, intersections, and parameters.",
      prereq: "1.3.1",
      interactiveLink: "index.html",
      interactiveLabel: "Review Modulus & Graphical Methods"
    },
    {
      id: "1.3.3",
      title: "Deduction & Substitution in Inequalities",
      desc: "Deducing solutions for |x|, e^x, ln(x), trig, and reciprocal substitutions from prior results.",
      prereq: "1.3.1",
      interactiveLink: "index.html",
      interactiveLabel: "Review Substitution Techniques"
    },
    {
      id: "1.3.4",
      title: "Systems of Linear Equations & Modelling",
      desc: "Formulating and solving 3×3 systems from word problems, discounts, and curve conditions.",
      prereq: null,
      interactiveLink: "index.html",
      interactiveLabel: "Review Topic 1.3 Notes"
    }
  ],
  questions: [
    // ==================== SKILL 1.3.1: ALGEBRAIC RATIONAL INEQUALITIES ====================
    {
      id: "1.3.1_q1",
      skillId: "1.3.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Without using a calculator, solve the inequality
        $$\\frac{4x^2 + 6x - 12}{2x - 1} \\le 3.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: [
            "x<=-3/2or1/2<x<=3/2",
            "x<=-1.5or0.5<x<=1.5",
            "1/2<x<=3/2orx<=-3/2",
            "0.5<x<=1.5orx<=-1.5"
          ],
          placeholder: "Enter range in x (use <=, >=, or)",
          hint: "Do not cross-multiply by (2x - 1).",
          symbols: ["<=", ">=", "<", ">", "/", "-"],
          traps: [
            {
              match: ["x<=-3/2or1/2<=x<=3/2", "x<=-1.5or0.5<=x<=1.5"],
              msg: "Watch the vertical asymptote! $2x - 1$ is in the denominator, so $x \\neq \\frac{1}{2}$."
            }
          ]
        }
      ],
      solutionHtml: `
        $$\\frac{4x^2 + 6x - 12 - 3(2x - 1)}{2x - 1} \\le 0 \\implies \\frac{4x^2 - 9}{2x - 1} \\le 0 \\implies \\frac{(2x + 3)(2x - 3)}{2x - 1} \\le 0$$
        Testing intervals around $-\\frac{3}{2}, \\frac{1}{2}, \\frac{3}{2}$ gives $x \\le -\\frac{3}{2}$ or $\\frac{1}{2} < x \\le \\frac{3}{2}$.
      `
    },
    {
      id: "1.3.1_q2",
      skillId: "1.3.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Using an algebraic method, solve the inequality
        $$\\frac{x^2 + 2x + 3}{x^2 + x - 2} \\ge 1.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["-5<=x<-2orx>1", "x>1or-5<=x<-2"],
          placeholder: "Enter range in x (use <=, >=, or)",
          symbols: ["<=", ">=", "<", ">", "-"]
        }
      ],
      solutionHtml: `
        $$\\frac{(x^2 + 2x + 3) - (x^2 + x - 2)}{(x + 2)(x - 1)} \\ge 0 \\implies \\frac{x + 5}{(x + 2)(x - 1)} \\ge 0$$
        Critical values are $-5, -2, 1$. Using a sign chart gives $-5 \\le x < -2$ or $x > 1$.
      `
    },
    {
      id: "1.3.1_q3",
      skillId: "1.3.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Without using a calculator, solve the inequality
        $$\\frac{x^2 - 3x + 2}{x + 4} \\ge 2.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["-4<x<=-1orx>=6", "x>=6or-4<x<=-1"],
          placeholder: "Enter range in x (use <=, >=, or)",
          symbols: ["<=", ">=", "<", ">", "-"]
        }
      ],
      solutionHtml: `
        $$\\frac{x^2 - 3x + 2 - 2(x + 4)}{x + 4} \\ge 0 \\implies \\frac{x^2 - 5x - 6}{x + 4} \\ge 0 \\implies \\frac{(x - 6)(x + 1)}{x + 4} \\ge 0$$
        Hence $-4 < x \\le -1$ or $x \\ge 6$.
      `
    },
    {
      id: "1.3.1_q4",
      skillId: "1.3.1",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Without using a calculator, solve the inequality
        $$\\frac{x^2 + 2x + 1}{2x - 1} \\ge 0.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["x=-1orx>1/2", "x>1/2orx=-1", "x=-1orx>0.5", "x>0.5orx=-1"],
          placeholder: "Enter range and/or isolated values of x",
          hint: "Check whether any isolated point makes the numerator zero!",
          symbols: ["<=", ">=", "<", ">", "=", "/", "-"],
          traps: [
            {
              match: ["x>1/2", "x>0.5"],
              msg: "Don't forget the isolated root! When $x = -1$, $(x+1)^2 = 0$, which satisfies $\\ge 0$."
            }
          ]
        }
      ],
      solutionHtml: `
        $$\\frac{(x + 1)^2}{2x - 1} \\ge 0$$
        Since $(x + 1)^2 \\ge 0$ for all $x \\in \\mathbb{R}$, the expression is zero at $x = -1$ and strictly positive when $2x - 1 > 0 \\implies x > \\frac{1}{2}$.
        <br>Thus $x = -1$ or $x > \\frac{1}{2}$.
      `
    },
    {
      id: "1.3.1_q5",
      skillId: "1.3.1",
      tier: 2,
      ao: "AO1",
      promptHtml: `
        Without using a calculator, solve the inequality
        $$\\frac{2x^2 - x - 9}{x^2 - x - 6} \\ge 1.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Exact range of values of $x$:",
          type: "text",
          accepted: [
            "x<-2or-√3<=x<=√3orx>3",
            "x<-2or-√(3)<=x<=√(3)orx>3",
            "x<-2or-sqrt(3)<=x<=sqrt(3)orx>3"
          ],
          placeholder: "Enter exact range in x (use √ or sqrt())",
          symbols: ["√", "<=", ">=", "<", ">", "-"]
        }
      ],
      solutionHtml: `
        $$\\frac{(2x^2 - x - 9) - (x^2 - x - 6)}{(x - 3)(x + 2)} \\ge 0 \\implies \\frac{x^2 - 3}{(x - 3)(x + 2)} \\ge 0 \\implies \\frac{(x - \\sqrt{3})(x + \\sqrt{3})}{(x - 3)(x + 2)} \\ge 0$$
        Sign chart gives $x < -2$ or $-\\sqrt{3} \\le x \\le \\sqrt{3}$ or $x > 3$.
      `
    },
    {
      id: "1.3.1_q6",
      skillId: "1.3.1",
      tier: 2,
      ao: "AO1",
      promptHtml: `
        Without using a calculator, solve the inequality
        $$\\frac{x + 18}{x^2 + 5x - 14} \\ge -1.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Exact range of values of $x$:",
          type: "text",
          accepted: [
            "x<-7or-3-√5<=x<=-3+√5orx>2",
            "x<-7or-3-√(5)<=x<=-3+√(5)orx>2",
            "x<-7or-3-sqrt(5)<=x<=-3+sqrt(5)orx>2"
          ],
          placeholder: "Enter exact range in x (use √ or sqrt())",
          symbols: ["√", "<=", ">=", "<", ">", "-"]
        }
      ],
      solutionHtml: `
        $$\\frac{x + 18 + x^2 + 5x - 14}{(x + 7)(x - 2)} \\ge 0 \\implies \\frac{x^2 + 6x + 4}{(x + 7)(x - 2)} \\ge 0$$
        The roots of $x^2 + 6x + 4 = 0$ are $x = -3 \\pm \\sqrt{5}$.
        <br>Since $-7 < -3 - \\sqrt{5} < -3 + \\sqrt{5} < 2$, we obtain $x < -7$ or $-3 - \\sqrt{5} \\le x \\le -3 + \\sqrt{5}$ or $x > 2$.
      `
    },
    {
      id: "1.3.1_q7",
      skillId: "1.3.1",
      tier: 2,
      ao: "AO1",
      promptHtml: `
        Without using a calculator, solve the inequality
        $$\\frac{x^2 - 5x + 6}{x^2 - 4} < \\frac{2x - 3}{x + 2}.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["x<-2or0<x<2orx>2", "x<-2or0<x<2,x>2"],
          placeholder: "Enter range in x (use <, >, or)",
          hint: "Careful: x = 2 makes the denominator zero!",
          symbols: ["<", ">", "-", "≠"],
          traps: [
            {
              match: ["x<-2orx>0"],
              msg: "Be careful! Although $(x - 2)$ cancels, $x = 2$ is excluded from the domain of the original inequality."
            }
          ]
        }
      ],
      solutionHtml: `
        Note $x \\neq \\pm 2$. Factorising the LHS: $\\frac{(x - 2)(x - 3)}{(x - 2)(x + 2)} < \\frac{2x - 3}{x + 2}$.
        <br>For $x \\neq 2$: $\\frac{(x - 3) - (2x - 3)}{x + 2} < 0 \\implies \\frac{-x}{x + 2} < 0 \\implies \\frac{x}{x + 2} > 0$.
        <br>Thus $x < -2$ or $x > 0$ with $x \\neq 2$, i.e. $x < -2$ or $0 < x < 2$ or $x > 2$.
      `
    },
    {
      id: "1.3.1_q8",
      skillId: "1.3.1",
      tier: 2,
      ao: "AO1",
      promptHtml: `
        Given that $x^2 + 4x + 9 > 0$ for all $x \\in \\mathbb{R}$, solve without a calculator:
        $$\\frac{(x^2 + 4x + 9)(x + 2)^2}{x^2 - 6x + 7} \\le 0.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Exact range of values of $x$:",
          type: "text",
          accepted: [
            "x=-2or3-√2<x<3+√2",
            "3-√2<x<3+√2orx=-2",
            "x=-2or3-√(2)<x<3+√(2)",
            "x=-2or3-sqrt(2)<x<3+sqrt(2)",
            "3-sqrt(2)<x<3+sqrt(2)orx=-2"
          ],
          placeholder: "Enter exact range and/or isolated values of x",
          symbols: ["√", "<=", ">=", "<", ">", "=", "-"]
        }
      ],
      solutionHtml: `
        Since $x^2 + 4x + 9 = (x+2)^2 + 5 > 0$ and $(x+2)^2 \\ge 0$:
        <br>Equality holds when $x = -2$. Otherwise we require $x^2 - 6x + 7 < 0 \\implies (x - 3)^2 - 2 < 0$.
        <br>Hence $x = -2$ or $3 - \\sqrt{2} < x < 3 + \\sqrt{2}$.
      `
    },
    {
      id: "1.3.1_q9",
      skillId: "1.3.1",
      tier: 3,
      ao: "AO2",
      promptHtml: `
        Given that $a \\in \\mathbb{R}$ and $a > 1$, use an algebraic method to solve the inequality
        $$\\frac{ax - a + 2}{(x - a)(1 - x)} \\le 1.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$ (in terms of $a$):",
          type: "text",
          accepted: ["x<1orx>a", "x>aorx<1"],
          placeholder: "Enter range in terms of a",
          symbols: ["<=", ">=", "<", ">", "-"]
        }
      ],
      solutionHtml: `
        $$\\frac{ax - a + 2 - (x - a)(1 - x)}{(x - a)(1 - x)} \\le 0 \\implies \\frac{x^2 - x + 2}{(x - a)(1 - x)} \\le 0$$
        Since $x^2 - x + 2 = (x - \\frac{1}{2})^2 + \\frac{7}{4} > 0$ for all $x \\in \\mathbb{R}$, we need $(x - a)(1 - x) < 0 \\implies (x - a)(x - 1) > 0$.
        <br>Since $a > 1$, $x < 1$ or $x > a$.
      `
    },
    {
      id: "1.3.1_q10",
      skillId: "1.3.1",
      tier: 3,
      ao: "AO2",
      promptHtml: `
        Given that $k$ is a constant and $k > 1$, solve the inequality
        $$\\frac{kx^2 + 1}{x^2 + (k + 1)x + k} > -1$$
        giving your answer in terms of $k$.
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$ (in terms of $k$):",
          type: "text",
          accepted: ["x<-korx>-1", "x>-1orx<-k"],
          placeholder: "Enter range in terms of k",
          symbols: ["<", ">", "-"]
        }
      ],
      solutionHtml: `
        $$\\frac{kx^2 + 1 + x^2 + (k + 1)x + k}{(x + k)(x + 1)} > 0 \\implies \\frac{(k + 1)(x^2 + x + 1)}{(x + k)(x + 1)} > 0$$
        Since $k > 1 \\implies k + 1 > 0$ and $x^2 + x + 1 = (x + \\frac{1}{2})^2 + \\frac{3}{4} > 0$, we need $(x + k)(x + 1) > 0$.
        <br>Since $-k < -1$, $x < -k$ or $x > -1$.
      `
    },

    // ==================== SKILL 1.3.2: MODULUS & GRAPHICAL INEQUALITIES ====================
    {
      id: "1.3.2_q1",
      skillId: "1.3.2",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Solve the inequality
        $$3|x - 3| \\le |1 - 2x|.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["2<=x<=8"],
          placeholder: "Enter range in x",
          symbols: ["<=", ">=", "<", ">", "-"]
        }
      ],
      solutionHtml: `
        Since both sides are non-negative, square both sides:
        <br>$9(x - 3)^2 \\le (1 - 2x)^2 \\implies 9(x^2 - 6x + 9) \\le 4x^2 - 4x + 1$
        <br>$5x^2 - 50x + 80 \\le 0 \\implies x^2 - 10x + 16 \\le 0 \\implies (x - 2)(x - 8) \\le 0 \\implies 2 \\le x \\le 8$.
      `
    },
    {
      id: "1.3.2_q2",
      skillId: "1.3.2",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Solve the inequality
        $$|3x - 5| > \\left|x + \\frac{1}{3}\\right|.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["x<7/6orx>8/3", "x>8/3orx<7/6"],
          placeholder: "Enter range in x (use <, >, or)",
          symbols: ["<", ">", "/", "-"]
        }
      ],
      solutionHtml: `
        Squaring both sides: $(3x - 5)^2 > (x + \\frac{1}{3})^2 \\implies (3x - 5 - x - \\frac{1}{3})(3x - 5 + x + \\frac{1}{3}) > 0$.
        <br>$(2x - \\frac{16}{3})(4x - \\frac{14}{3}) > 0 \\implies x < \\frac{7}{6}$ or $x > \\frac{8}{3}$.
      `
    },
    {
      id: "1.3.2_q3",
      skillId: "1.3.2",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Without using a calculator, find the exact interval for which
        $$\\left|\\left(\\frac{1}{3}\\right)^{2x} - 18\\right| \\le 9.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Exact range of values of $x$:",
          type: "text",
          accepted: ["-3/2<=x<=-1", "-1.5<=x<=-1"],
          placeholder: "Enter exact range in x",
          symbols: ["<=", ">=", "/", "-"]
        }
      ],
      solutionHtml: `
        $-9 \\le 3^{-2x} - 18 \\le 9 \\implies 9 \\le 3^{-2x} \\le 27 \\implies 3^2 \\le 3^{-2x} \\le 3^3$.
        <br>Comparing powers of 3: $2 \\le -2x \\le 3 \\implies -\\frac{3}{2} \\le x \\le -1$.
      `
    },
    {
      id: "1.3.2_q4",
      skillId: "1.3.2",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Solve the inequality
        $$3 - |1 - x^2| \\ge \\frac{x + 5}{2}.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["-1.5<=x<=-0.5orx=1", "-3/2<=x<=-1/2orx=1", "x=1or-1.5<=x<=-0.5", "x=1or-3/2<=x<=-1/2"],
          placeholder: "Enter range and/or isolated values of x",
          hint: "Sketch y = 3 - |1 - x^2| and y = (x + 5)/2, or split into cases.",
          symbols: ["<=", ">=", "=", "/", "-"]
        }
      ],
      solutionHtml: `
        Rearranging: $|x^2 - 1| \\le \\frac{1 - x}{2}$.
        <br>Note that at $x = 1$, both sides equal $0$, so $x = 1$ is a solution.
        <br>For $|x| > 1$: $x^2 - 1 \\le \\frac{1 - x}{2} \\implies 2x^2 + x - 3 \\le 0 \\implies (2x + 3)(x - 1) \\le 0 \\implies -\\frac{3}{2} \\le x < -1$.
        <br>For $-1 \\le x < 1$: $1 - x^2 \\le \\frac{1 - x}{2} \\implies 2x^2 - x - 1 \\ge 0 \\implies (2x + 1)(x - 1) \\ge 0 \\implies -1 \\le x \\le -\\frac{1}{2}$.
        <br>Combining gives $-\\frac{3}{2} \\le x \\le -\\frac{1}{2}$ or $x = 1$.
      `
    },
    {
      id: "1.3.2_q5",
      skillId: "1.3.2",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        By sketching the curves $y = |x^2 - 7x + 3|$ and $y = 13 - x$, solve exactly the inequality
        $$|x^2 - 7x + 3| < 13 - x.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Exact range of values of $x$:",
          type: "text",
          accepted: [
            "3-√19<x<4or4<x<3+√19",
            "3-√(19)<x<4or4<x<3+√(19)",
            "3-sqrt(19)<x<4or4<x<3+sqrt(19)"
          ],
          placeholder: "Enter exact range in x (use √ or sqrt())",
          hint: "Check whether the line touches the reflected vertex/branch at x = 4!",
          symbols: ["√", "<", ">", "-"],
          traps: [
            {
              match: ["3-√19<x<3+√19", "3-√(19)<x<3+√(19)", "3-sqrt(19)<x<3+sqrt(19)"],
              msg: "Close! At $x = 4$, $|4^2 - 7(4) + 3| = 9$ and $13 - 4 = 9$, so the line is tangent at $x = 4$. Since the inequality is strict ($<$), $x = 4$ must be excluded."
            }
          ]
        }
      ],
      solutionHtml: `
        Intersections:
        <br>1. $x^2 - 7x + 3 = 13 - x \\implies x^2 - 6x - 10 = 0 \\implies x = 3 \\pm \\sqrt{19}$.
        <br>2. $-(x^2 - 7x + 3) = 13 - x \\implies x^2 - 8x + 16 = 0 \\implies (x - 4)^2 = 0 \\implies x = 4$ (repeated root / tangent).
        <br>From the sketch, $|x^2 - 7x + 3| < 13 - x$ for $3 - \\sqrt{19} < x < 4$ or $4 < x < 3 + \\sqrt{19}$.
      `
    },
    {
      id: "1.3.2_q6",
      skillId: "1.3.2",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        Solve the inequality
        $$3|x^2 - 4| \\le |x + 2|.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["5/3<=x<=7/3orx=-2", "x=-2or5/3<=x<=7/3"],
          placeholder: "Enter range and/or isolated values of x",
          symbols: ["<=", ">=", "=", "/", "-"]
        }
      ],
      solutionHtml: `
        Factorise $x^2 - 4 = (x - 2)(x + 2)$:
        <br>$3|x - 2||x + 2| \\le |x + 2| \\implies |x + 2|(3|x - 2| - 1) \\le 0$.
        <br>Either $|x + 2| = 0 \\implies x = -2$, or $|x - 2| \\le \\frac{1}{3} \\implies \\frac{5}{3} \\le x \\le \\frac{7}{3}$.
      `
    },
    {
      id: "1.3.2_q7",
      skillId: "1.3.2",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        By sketching $y = \\left|\\frac{4x - 5}{x - 2}\\right|$ and $y = 3x$ on the same axes, solve exactly the inequality
        $$\\left|\\frac{5 - 4x}{3x - 6}\\right| > x.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Exact range of values of $x$:",
          type: "text",
          accepted: [
            "x<(5-√10)/3or5/3<x<2or2<x<(5+√10)/3",
            "x<5/3-√10/3or5/3<x<2or2<x<5/3+√10/3",
            "x<5/3-√(10)/3or5/3<x<2or2<x<5/3+√(10)/3",
            "x<(5-sqrt(10))/3or5/3<x<2or2<x<(5+sqrt(10))/3",
            "x<5/3-sqrt(10)/3or5/3<x<2or2<x<5/3+sqrt(10)/3"
          ],
          placeholder: "Enter exact range in x (use √ or sqrt())",
          symbols: ["√", "<", ">", "/", "-"]
        }
      ],
      solutionHtml: `
        Note $\\left|\\frac{5 - 4x}{3x - 6}\\right| > x \\iff \\left|\\frac{4x - 5}{x - 2}\\right| > 3x$.
        <br>For $x < 0$, LHS $> 0 >$ RHS, so all $x < 0$ satisfy the inequality.
        <br>Intersections for $x > 0$: $\\frac{4x - 5}{x - 2} = 3x \\implies 3x^2 - 10x + 5 = 0 \\implies x = \\frac{5 \\pm \\sqrt{10}}{3}$.
        <br>With vertical asymptote $x = 2$, the graph of $y = \\left|\\frac{4x-5}{x-2}\\right|$ lies above $y = 3x$ for:
        <br>$x < \\frac{5 - \\sqrt{10}}{3}$ or $\\frac{5}{3} < x < 2$ or $2 < x < \\frac{5 + \\sqrt{10}}{3}$.
      `
    },
    {
      id: "1.3.2_q8",
      skillId: "1.3.2",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        Given that $a$ and $b$ are positive constants, solve the inequality
        $$\\frac{2}{|x - a|} > b|x - a|$$
        in terms of $a$ and $b$.
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$ (in terms of $a$ and $b$):",
          type: "text",
          accepted: [
            "a-√(2/b)<x<aora<x<a+√(2/b)",
            "a-√(2/b)<x<a+√(2/b),x≠a",
            "a-sqrt(2/b)<x<aora<x<a+sqrt(2/b)",
            "a-sqrt(2/b)<x<a+sqrt(2/b),x≠a"
          ],
          placeholder: "Enter range in terms of a and b",
          hint: "Remember x = a is undefined!",
          symbols: ["√", "<", ">", "/", "-", "≠"]
        }
      ],
      solutionHtml: `
        For $x \\neq a$, $|x - a| > 0$, so multiplying by $|x - a|$ gives $|x - a|^2 < \\frac{2}{b} \\implies |x - a| < \\sqrt{\\frac{2}{b}}$.
        <br>Excluding $x = a$, we get $a - \\sqrt{\\frac{2}{b}} < x < a$ or $a < x < a + \\sqrt{\\frac{2}{b}}$.
      `
    },
    {
      id: "1.3.2_q9",
      skillId: "1.3.2",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        The graphs of $y = |a - bx|$ and $y = |mx - 6|$ (where $a, b, m > 0$) meet at $x = 1$ and $x = 3$, and $y = |a - bx|$ meets the $x$-axis at $\\left(\\frac{9}{4}, 0\\right)$.
        Given that $|mx - 6| < |a - bx|$ has solution set $\\{x \\in \\mathbb{R} : x < 1 \\text{ or } x > 3\\}$, find $a, b$ and $m$.
      `,
      parts: [
        {
          id: "a",
          label: "Value of $a$:",
          type: "text",
          accepted: ["9"],
          placeholder: "Enter integer or fraction",
          symbols: []
        },
        {
          id: "b",
          label: "Value of $b$:",
          type: "text",
          accepted: ["4"],
          placeholder: "Enter integer or fraction",
          symbols: []
        },
        {
          id: "m",
          label: "Value of $m$:",
          type: "text",
          accepted: ["1"],
          placeholder: "Enter integer or fraction",
          symbols: []
        }
      ],
      solutionHtml: `
        Since $y = |a - bx|$ has $x$-intercept $\\frac{9}{4}$, $\\frac{a}{b} = \\frac{9}{4}$.
        <br>For $|mx - 6| < |a - bx|$ to hold for $x < 1$ or $x > 3$, we need $b > m > 0$.
        <br>At $x = 1$: $6 - m = a - b$. At $x = 3$: $6 - 3m = 3b - a$.
        <br>Adding gives $12 - 4m = 2b \\implies b + 2m = 6$. Substituting $a = \\frac{9}{4}b$ into $6 - m = \\frac{5}{4}b$ yields $m = 1, b = 4, a = 9$.
      `
    },
    {
      id: "1.3.2_q10",
      skillId: "1.3.2",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        Without using a calculator, find the range of values of $k$ for which the equation
        $$|2x - 1| = x^2 - 4x - 2 + k$$
        has <strong>only positive real roots</strong>.
      `,
      parts: [
        {
          id: "k",
          label: "Range of values of $k$:",
          type: "text",
          accepted: ["3<k<=10"],
          placeholder: "Enter range in k",
          symbols: ["<=", ">=", "<", ">"]
        }
      ],
      solutionHtml: `
        Consider shifting $y = x^2 - 4x - 2$ vertically by $k$:
        <br>• At $x = 0$, $y = |2(0) - 1| = 1$, while $0^2 - 4(0) - 2 + k = k - 2$. For all intersections to have $x > 0$, we need $k - 2 > 1 \\implies k > 3$.
        <br>• For real roots to exist, the parabola must reach or cross the right branch $y = 2x - 1$:
        <br>$x^2 - 4x - 2 + k = 2x - 1 \\implies x^2 - 6x + (k - 1) = 0$.
        <br>Discriminant $\\ge 0 \\implies 36 - 4(k - 1) \\ge 0 \\implies k \\le 10$.
        <br>Combining gives $3 < k \\le 10$.
      `
    },

    // ==================== SKILL 1.3.3: DEDUCTION & SUBSTITUTION IN INEQUALITIES ====================
    {
      id: "1.3.3_q1",
      skillId: "1.3.3",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Given that the solution to $\\frac{4x^2 + 6x - 12}{2x - 1} \\le 3$ is $x \\le -\\frac{3}{2}$ or $\\frac{1}{2} < x \\le \\frac{3}{2}$, deduce the exact solution of
        $$\\frac{4e^{2x} + 6e^x - 12}{2e^x - 1} \\le 3.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Exact range of values of $x$:",
          type: "text",
          accepted: ["ln(1/2)<x<=ln(3/2)", "-ln2<x<=ln(3/2)", "-ln(2)<x<=ln(3/2)", "-ln2<x<=ln3-ln2"],
          placeholder: "Enter exact range in x (using ln)",
          symbols: ["<=", "<", "/", "-"]
        }
      ],
      solutionHtml: `
        Replace $x$ with $e^x$: $e^x \\le -\\frac{3}{2}$ (no solution since $e^x > 0$) or $\\frac{1}{2} < e^x \\le \\frac{3}{2}$.
        <br>Taking $\\ln$: $\\ln\\frac{1}{2} < x \\le \\ln\\frac{3}{2}$.
      `
    },
    {
      id: "1.3.3_q2",
      skillId: "1.3.3",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Given that $\\frac{x^2 - 14}{x - 5} \\ge 2 - x$ has solution $-\\frac{1}{2} \\le x \\le 4$ or $x > 5$, deduce the solution of
        $$\\frac{x^2 - 14}{|x| - 5} \\ge 2 - |x|.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["x<-5or-4<=x<=4orx>5", "-4<=x<=4orx<-5orx>5"],
          placeholder: "Enter range in x (use <=, >=, or)",
          symbols: ["<=", ">=", "<", ">", "-"]
        }
      ],
      solutionHtml: `
        Replace $x$ with $|x|$: $-\\frac{1}{2} \\le |x| \\le 4$ or $|x| > 5$.
        <br>Since $|x| \\ge 0$, $0 \\le |x| \\le 4 \\implies -4 \\le x \\le 4$, and $|x| > 5 \\implies x < -5$ or $x > 5$.
      `
    },
    {
      id: "1.3.3_q3",
      skillId: "1.3.3",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Given that $\\frac{4x - 3}{4x^2 + 3x - 1} \\le 1$ has solution $x < -1$ or $x > \\frac{1}{4}$, deduce the exact solution of
        $$\\frac{4\\ln x - 3}{4(\\ln x)^2 + 3\\ln x - 1} \\le 1.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Exact range of values of $x$:",
          type: "text",
          accepted: [
            "0<x<e^(-1)orx>e^(1/4)",
            "0<x<1/eorx>e^(1/4)",
            "0<x<e^-1orx>e^(1/4)",
            "0<x<e^(-1)orx>e^0.25",
            "0<x<1/eorx>e^0.25"
          ],
          placeholder: "Enter exact range in x (using e)",
          hint: "Remember the domain of ln(x) is x > 0!",
          symbols: ["^", "<", ">", "/", "-"],
          traps: [
            {
              match: ["x<e^(-1)orx>e^(1/4)", "x<1/eorx>e^(1/4)"],
              msg: "Don't forget the domain of $\\ln x$! We must restrict $x > 0$, so $0 < x < e^{-1}$."
            }
          ]
        }
      ],
      solutionHtml: `
        Replace $x$ with $\\ln x$ (requiring $x > 0$):
        <br>$\\ln x < -1 \\implies 0 < x < e^{-1}$, or $\\ln x > \\frac{1}{4} \\implies x > e^{\\frac{1}{4}}$.
      `
    },
    {
      id: "1.3.3_q4",
      skillId: "1.3.3",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        Given that $\\frac{2x - 1}{3 - x} \\ge \\frac{1}{x}$ has solution $-\\sqrt{\\frac{3}{2}} \\le x < 0$ or $\\sqrt{\\frac{3}{2}} \\le x < 3$, deduce the solution of
        $$\\frac{2\\sqrt{x} - 1}{3 - \\sqrt{x}} \\ge \\frac{1}{\\sqrt{x}}.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["3/2<=x<9", "1.5<=x<9"],
          placeholder: "Enter range in x",
          symbols: ["<=", "<", "/", "-"]
        }
      ],
      solutionHtml: `
        Replace $x$ with $\\sqrt{x}$ (noting $\\sqrt{x} \\ge 0$):
        <br>$\\sqrt{\\frac{3}{2}} \\le \\sqrt{x} < 3 \\implies \\frac{3}{2} \\le x < 9$.
      `
    },
    {
      id: "1.3.3_q5",
      skillId: "1.3.3",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        Given that $x^2 + 6x + 5 \\le \\frac{x + 5}{3x + 1}$ has solution $-5 \\le x \\le -\\frac{4}{3}$ or $-\\frac{1}{3} < x \\le 0$, deduce the solution of
        $$x^4 + 6x^2 + 5 \\le \\frac{x^2 + 5}{3x^2 + 1}.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Value(s) of $x$:",
          type: "text",
          accepted: ["x=0", "0"],
          placeholder: "Enter value(s) or range of x",
          symbols: ["=", "-"]
        }
      ],
      solutionHtml: `
        Replace $x$ with $x^2$: $-5 \\le x^2 \\le -\\frac{4}{3}$ (impossible) or $-\\frac{1}{3} < x^2 \\le 0$.
        <br>Since $x^2 \\ge 0$, the only solution is $x^2 = 0 \\implies x = 0$.
      `
    },
    {
      id: "1.3.3_q6",
      skillId: "1.3.3",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        Given that $\\frac{x^2 + 2x + 1}{2x - 1} \\ge 0$ has solution $x = -1$ or $x > \\frac{1}{2}$, deduce the exact solution of
        $$\\frac{\\sin^2\\theta + 2\\sin\\theta + 1}{2\\sin\\theta - 1} \\ge 0$$
        for $-\\pi < \\theta \\le \\pi$.
      `,
      parts: [
        {
          id: "ans",
          label: "Exact range of values of $\\theta$:",
          type: "text",
          accepted: [
            "θ=-π/2orπ/6<θ<5π/6",
            "-π/2orπ/6<θ<5π/6",
            "π/6<θ<5π/6orθ=-π/2",
            "theta=-pi/2orpi/6<theta<5pi/6",
            "pi/6<theta<5pi/6ortheta=-pi/2"
          ],
          placeholder: "Enter exact values/range in θ (using π)",
          symbols: ["π", "<=", "<", ">", "=", "/", "-"]
        }
      ],
      solutionHtml: `
        Replace $x$ with $\\sin\\theta$ for $-\\pi < \\theta \\le \\pi$:
        <br>• $\\sin\\theta = -1 \\implies \\theta = -\\frac{\\pi}{2}$.
        <br>• $\\sin\\theta > \\frac{1}{2} \\implies \\frac{\\pi}{6} < \\theta < \\frac{5\\pi}{6}$.
      `
    },
    {
      id: "1.3.3_q7",
      skillId: "1.3.3",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        Given that $\\frac{2x + 3 - a}{x^2 - a} > 1$ (where $1 < a < 9$) has solution $-\\sqrt{a} < x < -1$ or $\\sqrt{a} < x < 3$, deduce the solution of
        $$\\frac{2|x| - 1}{x^2 - 4} > 1.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["-3<x<-2or2<x<3", "2<x<3or-3<x<-2"],
          placeholder: "Enter range in x (use <, >, or)",
          symbols: ["<", ">", "-"]
        }
      ],
      solutionHtml: `
        Match $3 - a = -1$ and $-a = -4 \\implies a = 4$ (which satisfies $1 < 4 < 9$), and replace $x$ with $|x|$:
        <br>$-2 < |x| < -1$ (no solution) or $2 < |x| < 3$.
        <br>Hence $-3 < x < -2$ or $2 < x < 3$.
      `
    },
    {
      id: "1.3.3_q8",
      skillId: "1.3.3",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        Given that $51 - \\frac{88}{x + 2} \\le 10x$ has solution $-2 < x \\le -\\frac{2}{5}$ or $x \\ge \\frac{7}{2}$, deduce the solution of
        $$51|x| - \\frac{88x^2}{1 + 2|x|} \\le 10.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["-2/7<=x<=2/7"],
          placeholder: "Enter range in x",
          hint: "Divide both sides by x^2 (checking x = 0 separately) and substitute 1/|x|.",
          symbols: ["<=", "/", "-"]
        }
      ],
      solutionHtml: `
        Check $x = 0$: $0 \\le 10$ (holds).
        <br>For $x \\neq 0$, divide throughout by $x^2 > 0$:
        <br>$51\\left(\\frac{1}{|x|}\\right) - \\frac{88}{\\frac{1}{|x|} + 2} \\le 10$.
        <br>Replacing $x$ by $\\frac{1}{|x|} > 0$: $\\frac{1}{|x|} \\ge \\frac{7}{2} \\implies 0 < |x| \\le \\frac{2}{7}$.
        <br>Including $x = 0$, we obtain $-\\frac{2}{7} \\le x \\le \\frac{2}{7}$.
      `
    },
    {
      id: "1.3.3_q9",
      skillId: "1.3.3",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        Given that $\\frac{3x^2 + 9x - 8}{x - 1} < 2$ has solution $x < -3$ or $\\frac{2}{3} < x < 1$, deduce the solution of
        $$\\frac{3 + 9x - 8x^2}{x - x^2} < 2.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Range of values of $x$:",
          type: "text",
          accepted: ["-1/3<x<0or1<x<3/2", "-1/3<x<0or1<x<1.5", "1<x<3/2or-1/3<x<0"],
          placeholder: "Enter range in x (use <, >, or)",
          symbols: ["<", ">", "/", "-"]
        }
      ],
      solutionHtml: `
        Note $x \\neq 0, 1$. Dividing numerator and denominator on the LHS by $x^2 > 0$:
        <br>$$\\frac{3\\left(\\frac{1}{x}\\right)^2 + 9\\left(\\frac{1}{x}\\right) - 8}{\\frac{1}{x} - 1} < 2$$
        Replace $x$ with $\\frac{1}{x}$:
        <br>• $\\frac{1}{x} < -3 \\implies -\\frac{1}{3} < x < 0$
        <br>• $\\frac{2}{3} < \\frac{1}{x} < 1 \\implies 1 < x < \\frac{3}{2}$.
      `
    },
    {
      id: "1.3.3_q10",
      skillId: "1.3.3",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        Given that $\\frac{1}{x - 1} + \\frac{3}{x + 1} \\le 2 - 2x$ has solution $x < -1$ or $0 \\le x < 1$, deduce the exact solution of
        $$\\frac{1}{\\ln x - 1} + \\frac{3}{\\ln x + 1} \\le 2 - \\ln x^2.$$
      `,
      parts: [
        {
          id: "ans",
          label: "Exact range of values of $x$:",
          type: "text",
          accepted: [
            "0<x<e^(-1)or1<=x<e",
            "0<x<1/eor1<=x<e",
            "0<x<e^-1or1<=x<e",
            "1<=x<eor0<x<e^(-1)",
            "1<=x<eor0<x<1/e"
          ],
          placeholder: "Enter exact range in x (using e)",
          symbols: ["^", "<=", "<", ">", "/", "-"]
        }
      ],
      solutionHtml: `
        Note $\\ln x^2 = 2\\ln x$ for $x > 0$. Replacing $x$ with $\\ln x$:
        <br>• $\\ln x < -1 \\implies 0 < x < e^{-1}$
        <br>• $0 \\le \\ln x < 1 \\implies 1 \\le x < e$.
      `
    },

    // ==================== SKILL 1.3.4: SYSTEMS OF LINEAR EQUATIONS & MODELLING ====================
    {
      id: "1.3.4_q1",
      skillId: "1.3.4",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A cubic polynomial is defined by $f(x) = x^3 + ax^2 + bx + c$, where $a, b, c$ are constants.
        The graph of $y = f(x)$ passes through $(-2, 1)$ and $(2, 3)$, while the point $(2, 1)$ lies on the graph of $y = f(x + 1)$.
        Find the values of $a, b$ and $c$.
      `,
      parts: [
        {
          id: "a",
          label: "Value of $a$:",
          type: "text",
          accepted: ["-2"],
          placeholder: "Enter value",
          symbols: ["-"]
        },
        {
          id: "b",
          label: "Value of $b$:",
          type: "text",
          accepted: ["-5"],
          placeholder: "Enter value",
          symbols: ["-"]
        },
        {
          id: "c",
          label: "Value of $c$:",
          type: "text",
          accepted: ["7"],
          placeholder: "Enter value",
          symbols: ["-"]
        }
      ],
      solutionHtml: `
        Since $(2,1)$ lies on $y = f(x+1)$, $f(3) = 1$. Substituting the three points into $f(x) = x^3 + ax^2 + bx + c$:
        <br>$4a - 2b + c = 9$, $\\quad 4a + 2b + c = -5$, $\\quad 9a + 3b + c = -26$.
        <br>Solving the system gives $a = -2$, $b = -5$, $c = 7$.
      `
    },
    {
      id: "1.3.4_q2",
      skillId: "1.3.4",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A curve $C$ has equation $y = ax^3 + bx^2 + cx - 3$, where $a, b, c$ are constants.
        It passes through $(-2, -21)$ and $(4, 165)$, and intersects the $x$-axis at $x = 1.5$.
        Find the values of $a, b$ and $c$.
      `,
      parts: [
        {
          id: "a",
          label: "Value of $a$:",
          type: "text",
          accepted: ["3"],
          placeholder: "Enter value",
          symbols: ["-", "/"]
        },
        {
          id: "b",
          label: "Value of $b$:",
          type: "text",
          accepted: ["-1/2", "-0.5"],
          placeholder: "Enter value",
          symbols: ["-", "/"]
        },
        {
          id: "c",
          label: "Value of $c$:",
          type: "text",
          accepted: ["-4"],
          placeholder: "Enter value",
          symbols: ["-", "/"]
        }
      ],
      solutionHtml: `
        Form three equations from $(-2, -21)$, $(4, 165)$ and $(1.5, 0)$:
        <br>$-8a + 4b - 2c = -18$, $\\quad 64a + 16b + 4c = 168$, $\\quad 3.375a + 2.25b + 1.5c = 3$.
        <br>Solving gives $a = 3$, $b = -\\frac{1}{2}$, $c = -4$.
      `
    },
    {
      id: "1.3.4_q3",
      skillId: "1.3.4",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        The first three terms of a sequence are $u_1 = 1823$, $u_2 = 200$ and $u_3 = 2023$.
        Given that $u_n = an^2 + bn + c$, find $a, b$ and $c$.
      `,
      parts: [
        {
          id: "a",
          label: "Value of $a$:",
          type: "text",
          accepted: ["1723"],
          placeholder: "Enter value",
          symbols: ["-"]
        },
        {
          id: "b",
          label: "Value of $b$:",
          type: "text",
          accepted: ["-6792"],
          placeholder: "Enter value",
          symbols: ["-"]
        },
        {
          id: "c",
          label: "Value of $c$:",
          type: "text",
          accepted: ["6892"],
          placeholder: "Enter value",
          symbols: ["-"]
        }
      ],
      solutionHtml: `
        Substitute $n = 1, 2, 3$:
        <br>$a + b + c = 1823$, $\\quad 4a + 2b + c = 200$, $\\quad 9a + 3b + c = 2023$.
        <br>Solving gives $a = 1723$, $b = -6792$, $c = 6892$.
      `
    },
    {
      id: "1.3.4_q4",
      skillId: "1.3.4",
      tier: 1,
      ao: "AO1",
      promptHtml: `
        A shop sells Small, Medium and Large cups of coffee.
        <br>• Day 1: 20 Small, 30 Medium, 50 Large $\\rightarrow$ $\\$150.00$
        <br>• Day 2: 33 Small, 41 Medium, 20 Large $\\rightarrow$ $\\$128.50$
        <br>• Day 3: 25 Small, 21 Medium, 70 Large $\\rightarrow$ $\\$175.50$
        <br>Find the total amount earned on Day 4 if the shop sold 15 Small, 42 Medium and 35 Large cups.
      `,
      parts: [
        {
          id: "ans",
          label: "Day 4 earnings ($):",
          type: "text",
          accepted: ["137.50", "137.5", "$137.50"],
          placeholder: "Enter amount to 2 d.p.",
          hint: "Give your answer to 2 decimal places.",
          symbols: []
        }
      ],
      solutionHtml: `
        Solving $20x + 30y + 50z = 150$, $33x + 41y + 20z = 128.5$, $25x + 21y + 70z = 175.5$ gives $x = 1.00$, $y = 1.50$, $z = 1.70$.
        <br>Day 4 total $= 15(1.00) + 42(1.50) + 35(1.70) = \\$137.50$.
      `
    },
    {
      id: "1.3.4_q5",
      skillId: "1.3.4",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A cubic curve $y = f(x)$ passes through $(2, 3)$ and $(-3, -22)$, and has a stationary point at $(1, -6)$.
        Find the equation of the curve in the form $y = ax^3 + bx^2 + cx + d$.
      `,
      parts: [
        {
          id: "eq",
          label: "Equation $y =$:",
          type: "text",
          accepted: ["2x^3+x^2-8x-1", "y=2x^3+x^2-8x-1"],
          placeholder: "Enter cubic expression in x",
          symbols: ["^", "+", "-"]
        }
      ],
      solutionHtml: `
        Using $f(2)=3$, $f(-3)=-22$, $f(1)=-6$ and $f'(1)=0$ (i.e. $3a + 2b + c = 0$):
        <br>$a = 2, b = 1, c = -8, d = -1 \\implies y = 2x^3 + x^2 - 8x - 1$.
      `
    },
    {
      id: "1.3.4_q6",
      skillId: "1.3.4",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        A curve $C$ has equation $y = \\frac{px^2 + qx + r}{x - 1}$, where $p, q, r \\in \\mathbb{R}$.
        Given that $C$ has a turning point at $(3, 7)$ and an oblique asymptote parallel to $y = \\frac{3}{2}x + \\sqrt{5}$, find $p, q$ and $r$.
      `,
      parts: [
        {
          id: "p",
          label: "Value of $p$:",
          type: "text",
          accepted: ["1.5", "3/2"],
          placeholder: "Enter value",
          symbols: ["-", "/"]
        },
        {
          id: "q",
          label: "Value of $q$:",
          type: "text",
          accepted: ["-2"],
          placeholder: "Enter value",
          symbols: ["-"]
        },
        {
          id: "r",
          label: "Value of $r$:",
          type: "text",
          accepted: ["6.5", "13/2"],
          placeholder: "Enter value",
          symbols: ["-", "/"]
        }
      ],
      solutionHtml: `
        Long division gives $y = px + (p+q) + \\frac{p+q+r}{x-1}$.
        <br>Oblique asymptote gradient is $p = \\frac{3}{2}$.
        <br>Passing through $(3, 7)$ gives $9p + 3q + r = 14$, and $\\frac{dy}{dx}\\big|_{x=3} = 0$ gives $p - \\frac{p+q+r}{4} = 0$.
        <br>Hence $p = 1.5$, $q = -2$, $r = 6.5$.
      `
    },
    {
      id: "1.3.4_q7",
      skillId: "1.3.4",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        Three blends of coffee beans (A, B, C) cost $\\$176$ in total for one package of each.
        <br>• M Café gives 15%, 10% and 5% discounts on Blends A, B and C respectively, making the discounted total $\\$161.80$.
        <br>• I Café gives 7%, 5% and 2% discounts on Blends A, B and C respectively, making the discounted total $\\$169.56$.
        <br>Loyal customers of I Café get an additional $x\\%$ discount off the <em>usual</em> selling price of Blend A and Blend B only. Find the smallest integer value of $x$ so that I Café's total cost for one of each blend is strictly less than M Café's.
      `,
      parts: [
        {
          id: "x",
          label: "Smallest integer $x$:",
          type: "text",
          accepted: ["11"],
          placeholder: "Enter integer",
          symbols: []
        }
      ],
      solutionHtml: `
        Solving $a+b+c = 176$, $0.85a + 0.90b + 0.95c = 161.80$, $0.93a + 0.95b + 0.98c = 169.56$ gives $a = 32, b = 44, c = 100$.
        <br>For I Café to be cheaper: $169.56 - \\frac{x}{100}(32 + 44) < 161.80 \\implies 0.76x > 7.76 \\implies x > 10.21$.
        <br>Smallest integer $x = 11$.
      `
    },
    {
      id: "1.3.4_q8",
      skillId: "1.3.4",
      tier: 2,
      ao: "AO2",
      promptHtml: `
        In a mathematics competition with 50 questions, each correct answer awards $a$ marks, each wrong answer deducts $b$ marks (penalty $b$), and each unattempted question deducts $c$ marks (penalty $c$).
        <br>• Alexander: 24 correct, 13 wrong, 13 unattempted $\\rightarrow$ Score $= 33$
        <br>• Isabella: 18 correct, 12 wrong, 20 unattempted $\\rightarrow$ Score $= 14$
        <br>• Rosendale: 12 correct, 20 wrong, 18 unattempted $\\rightarrow$ Score $= -23$
        <br>Find the final score obtained by Seraphina, who had 25 correct, 10 wrong and 15 unattempted questions.
      `,
      parts: [
        {
          id: "score",
          label: "Seraphina's final score:",
          type: "text",
          accepted: ["42.5", "85/2"],
          placeholder: "Enter score",
          symbols: ["-", "/"]
        }
      ],
      solutionHtml: `
        Solving $24a - 13b - 13c = 33$, $18a - 12b - 20c = 14$, $12a - 20b - 18c = -23$ gives $a = 2.5$, $b = 1.5$, $c = 0.5$.
        <br>Seraphina's score $= 25(2.5) - 10(1.5) - 15(0.5) = 42.5$.
      `
    },
    {
      id: "1.3.4_q9",
      skillId: "1.3.4",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        During Senior Citizens' Week, a 30% discount is given for every block of 5 Senior Citizen tickets purchased, and a 10% discount for every block of 2 remaining Senior Citizen tickets purchased (maximal discount applied). Adult and Child tickets have no discount.
        <br>• Anand: 16 Senior, 20 Adult, 15 Child $\\rightarrow$ $\\$840$
        <br>• Ben: 27 Senior, 30 Adult, 10 Child $\\rightarrow$ $\\$1093$
        <br>• Charlie: 19 Senior, 25 Adult, 12 Child $\\rightarrow$ $\\$946$
        <br>Find the original price of a Senior Citizen ticket.
      `,
      parts: [
        {
          id: "price",
          label: "Original Senior Citizen ticket price ($):",
          type: "text",
          accepted: ["10", "$10", "10.00"],
          placeholder: "Enter price",
          symbols: []
        }
      ],
      solutionHtml: `
        Effective Senior Citizen tickets paid:
        <br>• 16 tickets $= 3(5) + 1 \\implies 15(0.7) + 1 = 11.5$
        <br>• 27 tickets $= 5(5) + 1(2) \\implies 25(0.7) + 2(0.9) = 19.3$
        <br>• 19 tickets $= 3(5) + 2(2) \\implies 15(0.7) + 4(0.9) = 14.1$
        <br>Solving the 3×3 system yields Senior Citizen $= \\$10$, Adult $= \\$25$, Child $= \\$15$.
      `
    },
    {
      id: "1.3.4_q10",
      skillId: "1.3.4",
      tier: 3,
      ao: "AO3",
      promptHtml: `
        A small factory produces stools, chairs and tables.
        <br>• Stool: 1 kg metal, 2 kg plastic
        <br>• Chair: 4 kg metal, 2 kg plastic
        <br>• Table: 10 kg metal, 4 kg plastic
        <br>Given 68 kg of metal and 32 kg of plastic, and that all three types of furniture must be produced (at least 1 of each) with all raw materials fully utilised, how many <strong>tables</strong> are produced?
      `,
      parts: [
        {
          id: "tables",
          label: "Number of tables:",
          type: "text",
          accepted: ["5"],
          placeholder: "Enter integer",
          symbols: []
        }
      ],
      solutionHtml: `
        Let $s, c, t \\in \\mathbb{Z}^+$ be the number of stools, chairs and tables.
        <br>$s + 4c + 10t = 68$ and $2s + 2c + 4t = 32 \\implies s + c + 2t = 16$.
        <br>Subtracting gives $3c + 8t = 52 \\implies c = \\frac{52 - 8t}{3}$.
        <br>Testing $t \\ge 1$: for $t = 5$, $c = 4$ and $s = 16 - 4 - 10 = 2$ (all positive integers). Thus $5$ tables are produced.
      `
    }
  ]
};
