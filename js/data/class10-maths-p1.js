export const class10MathsPart1 = [
  {
    id: 'ch1',
    number: 1,
    title: 'Real Numbers',
    summary: 'Fundamental Theorem of Arithmetic, prime factorisation for HCF & LCM, and proving irrationality of √2, √3, √5.',
    formulas: [
      'HCF(a, b) × LCM(a, b) = a × b (for positive integers a, b)',
      'Fundamental Theorem of Arithmetic: Unique prime factorisation of every composite number',
      'If prime p divides a², then p divides a'
    ],
    questions: [
      {
        id: 'c10-m-1-ex11-q1',
        exercise: 'Exercise 1.1 • Q1',
        question: 'Express each number as a product of its prime factors: (i) 140  (ii) 156  (iii) 3825  (iv) 5005  (v) 7429.',
        concept: 'Fundamental Theorem of Arithmetic — Divide step-by-step by the smallest prime divisor (2, 3, 5, 7, 11, 13, 17, 19, 23...) until the quotient becomes 1.',
        parts: [
          {
            label: '(i)',
            title: 'Prime Factorisation of 140',
            steps: [
              { title: 'Divide successively by prime factors', math: ['140 ÷ 2 = 70', ' 70 ÷ 2 = 35', ' 35 ÷ 5 = 7', '  7 ÷ 7 = 1'] },
              { title: 'Write in exponential prime form', math: ['140 = 2 × 2 × 5 × 7 = 2² × 5 × 7'] }
            ],
            result: '140 = 2² × 5 × 7'
          },
          {
            label: '(ii)',
            title: 'Prime Factorisation of 156',
            steps: [
              { title: 'Divide successively by prime factors', math: ['156 ÷ 2 = 78', ' 78 ÷ 2 = 39', ' 39 ÷ 3 = 13', ' 13 ÷ 13 = 1'] },
              { title: 'Write in exponential prime form', math: ['156 = 2 × 2 × 3 × 13 = 2² × 3 × 13'] }
            ],
            result: '156 = 2² × 3 × 13'
          },
          {
            label: '(iii)',
            title: 'Prime Factorisation of 3825',
            steps: [
              { title: 'Divide successively by prime factors', math: ['3825 ÷ 3  = 1275', '1275 ÷ 3  = 425', ' 425 ÷ 5  = 85', '  85 ÷ 5  = 17', '  17 ÷ 17 = 1'] },
              { title: 'Write in exponential prime form', math: ['3825 = 3 × 3 × 5 × 5 × 17 = 3² × 5² × 17'] }
            ],
            result: '3825 = 3² × 5² × 17'
          },
          {
            label: '(iv)',
            title: 'Prime Factorisation of 5005',
            steps: [
              { title: 'Divide successively by prime factors', math: ['5005 ÷ 5  = 1001', '1001 ÷ 7  = 143', ' 143 ÷ 11 = 13', '  13 ÷ 13 = 1'] },
              { title: 'Write as product of primes', math: ['5005 = 5 × 7 × 11 × 13'] }
            ],
            result: '5005 = 5 × 7 × 11 × 13'
          },
          {
            label: '(v)',
            title: 'Prime Factorisation of 7429',
            steps: [
              { title: 'Divide successively by prime factors', math: ['7429 ÷ 17 = 437', ' 437 ÷ 19 = 23', '  23 ÷ 23 = 1'] },
              { title: 'Write as product of primes', math: ['7429 = 17 × 19 × 23'] }
            ],
            result: '7429 = 17 × 19 × 23'
          }
        ],
        answer: '(i) 2² × 5 × 7   (ii) 2² × 3 × 13   (iii) 3² × 5² × 17   (iv) 5 × 7 × 11 × 13   (v) 17 × 19 × 23'
      },
      {
        id: 'c10-m-1-ex11-q2',
        exercise: 'Exercise 1.1 • Q2',
        question: 'Find the LCM and HCF of the following pairs of integers and verify that LCM × HCF = product of the two numbers: (i) 26 and 91  (ii) 510 and 92  (iii) 336 and 54.',
        concept: 'HCF = Product of smallest powers of common prime factors; LCM = Product of greatest powers of each prime factor involved.',
        parts: [
          {
            label: '(i)',
            title: '26 and 91',
            steps: [
              { title: 'Prime Factorisation', math: ['26 = 2¹ × 13¹', '91 = 7¹ × 13¹'] },
              { title: 'Find HCF and LCM', math: ['HCF(26, 91) = 13', 'LCM(26, 91) = 2 × 7 × 13 = 182'] },
              { title: 'Verification: LCM × HCF = Product', math: ['LHS = 182 × 13 = 2366', 'RHS = 26 × 91 = 2366', '∴ LHS = RHS (Verified)'] }
            ],
            result: 'HCF = 13, LCM = 182 (Verified: 2366 = 2366)'
          },
          {
            label: '(ii)',
            title: '510 and 92',
            steps: [
              { title: 'Prime Factorisation', math: ['510 = 2¹ × 3¹ × 5¹ × 17¹', ' 92 = 2² × 23¹'] },
              { title: 'Find HCF and LCM', math: ['HCF(510, 92) = 2¹ = 2', 'LCM(510, 92) = 2² × 3 × 5 × 17 × 23 = 23460'] },
              { title: 'Verification: LCM × HCF = Product', math: ['LHS = 23460 × 2 = 46920', 'RHS = 510 × 92 = 46920', '∴ LHS = RHS (Verified)'] }
            ],
            result: 'HCF = 2, LCM = 23460 (Verified: 46920 = 46920)'
          },
          {
            label: '(iii)',
            title: '336 and 54',
            steps: [
              { title: 'Prime Factorisation', math: ['336 = 2⁴ × 3¹ × 7¹', ' 54 = 2¹ × 3³'] },
              { title: 'Find HCF and LCM', math: ['HCF(336, 54) = 2¹ × 3¹ = 6', 'LCM(336, 54) = 2⁴ × 3³ × 7 = 3024'] },
              { title: 'Verification: LCM × HCF = Product', math: ['LHS = 3024 × 6 = 18144', 'RHS = 336 × 54 = 18144', '∴ LHS = RHS (Verified)'] }
            ],
            result: 'HCF = 6, LCM = 3024 (Verified: 18144 = 18144)'
          }
        ],
        answer: '(i) HCF = 13, LCM = 182   (ii) HCF = 2, LCM = 23460   (iii) HCF = 6, LCM = 3024 — All verified.'
      },
      {
        id: 'c10-m-1-ex11-q3',
        exercise: 'Exercise 1.1 • Q3',
        question: 'Find the LCM and HCF of the following integers by applying the prime factorisation method: (i) 12, 15 and 21  (ii) 17, 23 and 29  (iii) 8, 9 and 25.',
        concept: 'For 3 integers: HCF = product of smallest powers of common primes (1 if coprime); LCM = product of greatest powers of all primes present.',
        parts: [
          {
            label: '(i)',
            title: '12, 15 and 21',
            steps: [
              { title: 'Prime Factorisation', math: ['12 = 2² × 3¹', '15 = 3¹ × 5¹', '21 = 3¹ × 7¹'] },
              { title: 'Compute HCF and LCM', math: ['HCF(12, 15, 21) = 3', 'LCM(12, 15, 21) = 2² × 3 × 5 × 7 = 420'] }
            ],
            result: 'HCF = 3, LCM = 420'
          },
          {
            label: '(ii)',
            title: '17, 23 and 29',
            steps: [
              { title: 'Prime Factorisation', text: '17, 23, and 29 are all primes.', math: ['17 = 1 × 17', '23 = 1 × 23', '29 = 1 × 29'] },
              { title: 'Compute HCF and LCM', math: ['HCF(17, 23, 29) = 1', 'LCM(17, 23, 29) = 17 × 23 × 29 = 11339'] }
            ],
            result: 'HCF = 1, LCM = 11339'
          },
          {
            label: '(iii)',
            title: '8, 9 and 25',
            steps: [
              { title: 'Prime Factorisation', math: [' 8 = 2³', ' 9 = 3²', '25 = 5²'] },
              { title: 'Compute HCF and LCM', text: 'No common prime factor among 8, 9, and 25.', math: ['HCF(8, 9, 25) = 1', 'LCM(8, 9, 25) = 2³ × 3² × 5² = 1800'] }
            ],
            result: 'HCF = 1, LCM = 1800'
          }
        ],
        answer: '(i) HCF = 3, LCM = 420   (ii) HCF = 1, LCM = 11339   (iii) HCF = 1, LCM = 1800'
      },
      {
        id: 'c10-m-1-ex11-q4',
        exercise: 'Exercise 1.1 • Q4',
        question: 'Given that HCF(306, 657) = 9, find LCM(306, 657).',
        concept: 'For any two positive integers a and b, HCF(a, b) × LCM(a, b) = a × b.',
        steps: [
          { title: 'Given', math: ['a = 306,  b = 657,  HCF(306, 657) = 9'] },
          { title: 'Apply HCF–LCM Identity', math: ['HCF(a, b) × LCM(a, b) = a × b', '9 × LCM(306, 657) = 306 × 657'] },
          { title: 'Solve for LCM', math: ['LCM(306, 657) = (306 × 657) / 9 = 34 × 657 = 22338'] }
        ],
        answer: 'LCM(306, 657) = 22338'
      },
      {
        id: 'c10-m-1-ex11-q5',
        exercise: 'Exercise 1.1 • Q5',
        question: 'Check whether 6ⁿ can end with the digit 0 for any natural number n.',
        concept: 'A number ending with 0 must be divisible by 10 (= 2 × 5), so 5 must appear in its prime factorisation.',
        steps: [
          { title: 'Condition to end with digit 0', text: 'Any number ending with 0 has both 2 and 5 in its prime factorisation.' },
          { title: 'Prime factorisation of 6ⁿ', math: ['6ⁿ = (2 × 3)ⁿ = 2ⁿ × 3ⁿ'] },
          { title: 'Conclusion by Fundamental Theorem of Arithmetic', text: 'The only primes in 6ⁿ are 2 and 3; 5 is absent. By uniqueness of prime factorisation, 6ⁿ cannot end with 0.' }
        ],
        conclusionLabel: 'Conclusion',
        answer: 'No, 6ⁿ cannot end with the digit 0 for any natural number n.'
      },
      {
        id: 'c10-m-1-ex11-q6',
        exercise: 'Exercise 1.1 • Q6',
        question: 'Explain why 7 × 11 × 13 + 13 and 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 are composite numbers.',
        concept: 'A composite number has more than two factors (at least one factor other than 1 and itself).',
        parts: [
          {
            label: 'Part 1',
            title: '7 × 11 × 13 + 13',
            steps: [
              { title: 'Factor out 13', math: ['7 × 11 × 13 + 13 = 13 × (7 × 11 + 1)', '                 = 13 × 78 = 13 × 2 × 3 × 13'] },
              { title: 'Reason', text: 'Has prime factors 2, 3, and 13 (> 2 factors), so it is composite.' }
            ],
            result: 'Composite (13 × 78)'
          },
          {
            label: 'Part 2',
            title: '7 × 6 × 5 × 4 × 3 × 2 × 1 + 5',
            steps: [
              { title: 'Factor out 5', math: ['7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 = 5 × (7 × 6 × 4 × 3 × 2 × 1 + 1)', '                              = 5 × (1008 + 1) = 5 × 1009'] },
              { title: 'Reason', text: 'Product of two integers > 1 (5 and 1009), so it is composite.' }
            ],
            result: 'Composite (5 × 1009)'
          }
        ],
        conclusionLabel: 'Conclusion',
        answer: 'Both expressions factor into products of integers greater than 1 (13 × 78 and 5 × 1009), so both are composite.'
      },
      {
        id: 'c10-m-1-ex11-q7',
        exercise: 'Exercise 1.1 • Q7',
        question: 'There is a circular path around a sports field. Sonia takes 18 minutes to drive one round of the field, while Ravi takes 12 minutes for the same. Suppose they both start at the same point and at the same time, and go in the same direction. After how many minutes will they meet again at the starting point?',
        concept: 'They will meet again at the starting point after the Least Common Multiple (LCM) of their round times.',
        steps: [
          { title: 'Given', math: ['Sonia = 18 minutes,  Ravi = 12 minutes'] },
          { title: 'Prime Factorisation', math: ['18 = 2¹ × 3²', '12 = 2² × 3¹'] },
          { title: 'Calculate LCM(18, 12)', math: ['LCM(18, 12) = 2² × 3² = 4 × 9 = 36'] }
        ],
        answer: 'Sonia and Ravi will meet again at the starting point after 36 minutes.'
      },
      {
        id: 'c10-m-1-ex12-q1',
        exercise: 'Exercise 1.2 • Q1',
        question: 'Prove that √5 is irrational.',
        concept: 'Method of Contradiction + Theorem 1.2 (If prime p divides a², then p divides a).',
        steps: [
          { title: 'Suppose the contrary', text: 'Assume √5 is rational, so √5 = a/b where a, b are coprime integers (b ≠ 0).', math: ['√5 = a / b'] },
          { title: 'Square both sides', math: ['5 = a² / b²  ⇒  a² = 5b²  ... (1)'] },
          { title: 'Apply Theorem 1.2 to a', text: '5 divides a², so 5 divides a. Let a = 5c for some integer c.' },
          { title: 'Substitute a = 5c in (1)', math: ['(5c)² = 5b²  ⇒  25c² = 5b²  ⇒  b² = 5c²'] },
          { title: 'Apply Theorem 1.2 to b', text: '5 divides b², so 5 divides b.' },
          { title: 'Contradiction', text: 'Thus a and b share 5 as a common factor, contradicting that a and b are coprime.' }
        ],
        conclusionLabel: 'Hence Proved',
        answer: '√5 is an irrational number. ■'
      },
      {
        id: 'c10-m-1-ex12-q2',
        exercise: 'Exercise 1.2 • Q2',
        question: 'Prove that 3 + 2√5 is irrational.',
        concept: 'Method of Contradiction — Isolate √5 on LHS and show RHS is rational.',
        steps: [
          { title: 'Suppose the contrary', text: 'Assume 3 + 2√5 = a/b where a, b are coprime integers (b ≠ 0).', math: ['3 + 2√5 = a / b'] },
          { title: 'Rearrange to isolate √5', math: ['2√5 = (a / b) − 3 = (a − 3b) / b', ' √5 = (a − 3b) / (2b)'] },
          { title: 'Analyse both sides', text: 'Since a, b are integers (2b ≠ 0), (a − 3b)/(2b) is rational, so √5 must be rational.' },
          { title: 'Contradiction', text: 'This contradicts the fact that √5 is irrational.' }
        ],
        conclusionLabel: 'Hence Proved',
        answer: '3 + 2√5 is an irrational number. ■'
      },
      {
        id: 'c10-m-1-ex12-q3',
        exercise: 'Exercise 1.2 • Q3',
        question: 'Prove that the following are irrationals: (i) 1/√2  (ii) 7√5  (iii) 6 + √2.',
        concept: 'Method of Contradiction — Assume each equals a/b (coprime integers, b ≠ 0) and isolate √2 or √5.',
        parts: [
          {
            label: '(i)',
            title: 'Prove 1/√2 is irrational',
            steps: [
              { title: 'Assume rational & invert', math: ['1 / √2 = a / b  ⇒  √2 = b / a'] },
              { title: 'Contradiction', text: 'b/a is rational, contradicting that √2 is irrational.' }
            ],
            result: 'Hence, 1/√2 is irrational. ■'
          },
          {
            label: '(ii)',
            title: 'Prove 7√5 is irrational',
            steps: [
              { title: 'Assume rational & isolate √5', math: ['7√5 = a / b  ⇒  √5 = a / (7b)'] },
              { title: 'Contradiction', text: 'a/(7b) is rational, contradicting that √5 is irrational.' }
            ],
            result: 'Hence, 7√5 is irrational. ■'
          },
          {
            label: '(iii)',
            title: 'Prove 6 + √2 is irrational',
            steps: [
              { title: 'Assume rational & isolate √2', math: ['6 + √2 = a / b  ⇒  √2 = (a − 6b) / b'] },
              { title: 'Contradiction', text: '(a − 6b)/b is rational, contradicting that √2 is irrational.' }
            ],
            result: 'Hence, 6 + √2 is irrational. ■'
          }
        ],
        conclusionLabel: 'Hence Proved',
        answer: 'All three — (i) 1/√2, (ii) 7√5, and (iii) 6 + √2 — are irrational numbers. ■'
      }
    ],
    quiz: [
      { q: 'If HCF(306, 657) = 9, what is LCM(306, 657)?', options: ['22338', '11169', '20104', '24560'], correct: 0, explanation: 'LCM = (306 × 657) / 9 = 22338.' },
      { q: 'For any natural number n, 6ⁿ always ends with which digit?', options: ['0', '2', '6', '8'], correct: 2, explanation: '6ⁿ = 2ⁿ × 3ⁿ lacks 5, and any positive power of 6 ends in 6.' }
    ]
  },

  {
    id: 'ch2',
    number: 2,
    title: 'Polynomials',
    summary: 'Geometrical meaning of zeroes of a polynomial, and relationship between zeroes and coefficients of quadratic polynomials.',
    formulas: [
      'Number of zeroes of y = p(x) = Number of points where graph intersects the x-axis',
      'For p(x) = ax² + bx + c: Sum of zeroes (α + β) = −b/a',
      'Product of zeroes (αβ) = c/a',
      'Quadratic polynomial with given zeroes α, β: k[x² − (α + β)x + αβ]'
    ],
    questions: [
      {
        id: 'c10-m-2-ex21-q1',
        exercise: 'Exercise 2.1 • Q1',
        question: 'The graphs of y = p(x) are given for some polynomials p(x). Find the number of zeroes of p(x) in each of the 6 cases (i) to (vi).',
        concept: 'Geometrical Meaning of Zeroes — The number of real zeroes of y = p(x) equals the number of times the graph intersects or touches the x-axis.',
        parts: [
          { label: '(i)', title: 'Horizontal line parallel to x-axis', steps: [{ title: 'Count x-axis intersections', text: 'The line does not intersect the x-axis at all (0 points).' }], result: 'Number of zeroes = 0' },
          { label: '(ii)', title: 'Curve intersecting x-axis once', steps: [{ title: 'Count x-axis intersections', text: 'The curve cuts the x-axis at exactly 1 point.' }], result: 'Number of zeroes = 1' },
          { label: '(iii)', title: 'Cubic-like curve crossing x-axis thrice', steps: [{ title: 'Count x-axis intersections', text: 'The graph intersects the x-axis at 3 distinct points.' }], result: 'Number of zeroes = 3' },
          { label: '(iv)', title: 'Upward parabola crossing x-axis twice', steps: [{ title: 'Count x-axis intersections', text: 'The parabola cuts the x-axis at 2 distinct points.' }], result: 'Number of zeroes = 2' },
          { label: '(v)', title: 'Wave curve crossing x-axis 4 times', steps: [{ title: 'Count x-axis intersections', text: 'The graph intersects the x-axis at 4 distinct points.' }], result: 'Number of zeroes = 4' },
          { label: '(vi)', title: 'Curve crossing once and touching twice', steps: [{ title: 'Count x-axis intersections/touches', text: 'The graph meets the x-axis at 3 points (1 crossing + 2 tangencies).' }], result: 'Number of zeroes = 3' }
        ],
        answer: '(i) 0,  (ii) 1,  (iii) 3,  (iv) 2,  (v) 4,  (vi) 3'
      },
      {
        id: 'c10-m-2-ex22-q1',
        exercise: 'Exercise 2.2 • Q1',
        question: 'Find the zeroes of the following quadratic polynomials and verify the relationship between the zeroes and the coefficients: (i) x² − 2x − 8  (ii) 4s² − 4s + 1  (iii) 6x² − 3 − 7x  (iv) 4u² + 8u  (v) t² − 15  (vi) 3x² − x − 4.',
        concept: 'Factorise p(x) = ax² + bx + c to find zeroes α, β, then verify α + β = −b/a and αβ = c/a.',
        parts: [
          {
            label: '(i)',
            title: 'x² − 2x − 8',
            steps: [
              { title: 'Factorise by splitting middle term', math: ['x² − 2x − 8 = x² − 4x + 2x − 8 = (x − 4)(x + 2)', 'Zeroes: α = 4,  β = −2'] },
              { title: 'Verify relationships (a = 1, b = −2, c = −8)', math: ['Sum = 4 + (−2) = 2 = −(−2)/1 = −b/a', 'Product = 4 × (−2) = −8 = (−8)/1 = c/a'] }
            ],
            result: 'Zeroes: 4, −2 (Verified)'
          },
          {
            label: '(ii)',
            title: '4s² − 4s + 1',
            steps: [
              { title: 'Factorise as perfect square', math: ['4s² − 4s + 1 = (2s − 1)²', 'Zeroes: α = 1/2,  β = 1/2'] },
              { title: 'Verify relationships (a = 4, b = −4, c = 1)', math: ['Sum = 1/2 + 1/2 = 1 = −(−4)/4 = −b/a', 'Product = (1/2)(1/2) = 1/4 = c/a'] }
            ],
            result: 'Zeroes: 1/2, 1/2 (Verified)'
          },
          {
            label: '(iii)',
            title: '6x² − 3 − 7x',
            steps: [
              { title: 'Rewrite in standard form & factorise', math: ['6x² − 7x − 3 = 6x² − 9x + 2x − 3 = (3x + 1)(2x − 3)', 'Zeroes: α = −1/3,  β = 3/2'] },
              { title: 'Verify relationships (a = 6, b = −7, c = −3)', math: ['Sum = −1/3 + 3/2 = 7/6 = −(−7)/6 = −b/a', 'Product = (−1/3)(3/2) = −3/6 = −1/2 = c/a'] }
            ],
            result: 'Zeroes: −1/3, 3/2 (Verified)'
          },
          {
            label: '(iv)',
            title: '4u² + 8u',
            steps: [
              { title: 'Factor out 4u', math: ['4u² + 8u = 4u(u + 2)', 'Zeroes: α = 0,  β = −2'] },
              { title: 'Verify relationships (a = 4, b = 8, c = 0)', math: ['Sum = 0 + (−2) = −2 = −8/4 = −b/a', 'Product = 0 × (−2) = 0 = 0/4 = c/a'] }
            ],
            result: 'Zeroes: 0, −2 (Verified)'
          },
          {
            label: '(v)',
            title: 't² − 15',
            steps: [
              { title: 'Use a² − b² = (a − b)(a + b)', math: ['t² − 15 = (t − √15)(t + √15)', 'Zeroes: α = √15,  β = −√15'] },
              { title: 'Verify relationships (a = 1, b = 0, c = −15)', math: ['Sum = √15 + (−√15) = 0 = −0/1 = −b/a', 'Product = √15 × (−√15) = −15 = −15/1 = c/a'] }
            ],
            result: 'Zeroes: √15, −√15 (Verified)'
          },
          {
            label: '(vi)',
            title: '3x² − x − 4',
            steps: [
              { title: 'Factorise by splitting middle term', math: ['3x² − x − 4 = 3x² − 4x + 3x − 4 = (x + 1)(3x − 4)', 'Zeroes: α = −1,  β = 4/3'] },
              { title: 'Verify relationships (a = 3, b = −1, c = −4)', math: ['Sum = −1 + 4/3 = 1/3 = −(−1)/3 = −b/a', 'Product = (−1)(4/3) = −4/3 = c/a'] }
            ],
            result: 'Zeroes: −1, 4/3 (Verified)'
          }
        ],
        answer: '(i) 4, −2  (ii) 1/2, 1/2  (iii) −1/3, 3/2  (iv) 0, −2  (v) √15, −√15  (vi) −1, 4/3 — All verified.'
      },
      {
        id: 'c10-m-2-ex22-q2',
        exercise: 'Exercise 2.2 • Q2',
        question: 'Find a quadratic polynomial each with the given numbers as the sum and product of its zeroes respectively: (i) 1/4, −1  (ii) √2, 1/3  (iii) 0, √5  (iv) 1, 1  (v) −1/4, 1/4  (vi) 4, 1.',
        concept: 'If sum of zeroes = S and product = P, a quadratic polynomial is k(x² − Sx + P), where k is any non-zero constant.',
        parts: [
          { label: '(i)', title: 'S = 1/4, P = −1', steps: [{ title: 'Substitute in k(x² − Sx + P)', math: ['x² − (1/4)x − 1  ⇒ (take k = 4)  4x² − x − 4'] }], result: '4x² − x − 4' },
          { label: '(ii)', title: 'S = √2, P = 1/3', steps: [{ title: 'Substitute in k(x² − Sx + P)', math: ['x² − √2x + 1/3  ⇒ (take k = 3)  3x² − 3√2x + 1'] }], result: '3x² − 3√2x + 1' },
          { label: '(iii)', title: 'S = 0, P = √5', steps: [{ title: 'Substitute in x² − Sx + P', math: ['x² − 0·x + √5 = x² + √5'] }], result: 'x² + √5' },
          { label: '(iv)', title: 'S = 1, P = 1', steps: [{ title: 'Substitute in x² − Sx + P', math: ['x² − 1x + 1 = x² − x + 1'] }], result: 'x² − x + 1' },
          { label: '(v)', title: 'S = −1/4, P = 1/4', steps: [{ title: 'Substitute in k(x² − Sx + P)', math: ['x² − (−1/4)x + 1/4  ⇒ (take k = 4)  4x² + x + 1'] }], result: '4x² + x + 1' },
          { label: '(vi)', title: 'S = 4, P = 1', steps: [{ title: 'Substitute in x² − Sx + P', math: ['x² − 4x + 1'] }], result: 'x² − 4x + 1' }
        ],
        answer: '(i) 4x² − x − 4   (ii) 3x² − 3√2x + 1   (iii) x² + √5   (iv) x² − x + 1   (v) 4x² + x + 1   (vi) x² − 4x + 1'
      }
    ],
    quiz: [
      { q: 'If sum and product of zeroes of a quadratic polynomial are 3 and −10, the polynomial is:', options: ['x² + 3x − 10', 'x² − 3x − 10', 'x² − 3x + 10', 'x² + 10x − 3'], correct: 1, explanation: 'x² − (sum)x + product = x² − 3x − 10.' }
    ]
  },

  {
    id: 'ch3',
    number: 3,
    title: 'Pair of Linear Equations in Two Variables',
    summary: 'Graphical method, ratio comparison for consistency, substitution method, and elimination method.',
    formulas: [
      'Intersecting lines (Unique solution): a₁/a₂ ≠ b₁/b₂',
      'Coincident lines (Infinitely many solutions): a₁/a₂ = b₁/b₂ = c₁/c₂',
      'Parallel lines (No solution): a₁/a₂ = b₁/b₂ ≠ c₁/c₂'
    ],
    questions: [
      {
        id: 'c10-m-3-ex31-q1',
        exercise: 'Exercise 3.1 • Q1',
        question: 'Form the pair of linear equations and find their solution graphically: 10 students of Class X took part in a Mathematics quiz. If the number of girls is 4 more than the number of boys, find the number of boys and girls who took part in the quiz.',
        concept: 'Graphical Method — Form two linear equations in x and y, find 2+ points per line, and locate their intersection.',
        steps: [
          { title: 'Define variables & form equations', math: ['Let number of girls = x and number of boys = y', 'x + y = 10   ... (1)', 'x − y = 4    ... (2)'] },
          { title: 'Find points on each line', math: ['Line (1): (0, 10), (5, 5), (7, 3)', 'Line (2): (4, 0), (5, 1), (7, 3)'] },
          { title: 'Locate intersection point', text: 'Both lines intersect at (7, 3).' }
        ],
        answer: 'Number of girls = 7, Number of boys = 3'
      },
      {
        id: 'c10-m-3-ex31-q2',
        exercise: 'Exercise 3.1 • Q2',
        question: '5 pencils and 7 pens together cost ₹50, whereas 7 pencils and 5 pens together cost ₹46. Find the cost of one pencil and that of one pen.',
        concept: 'Set cost of 1 pencil = ₹x and 1 pen = ₹y, form equations, and find their common point.',
        steps: [
          { title: 'Form linear equations', math: ['5x + 7y = 50   ... (1)', '7x + 5y = 46   ... (2)'] },
          { title: 'Find common solution point', text: 'Check point (3, 5) in both lines:', math: ['5(3) + 7(5) = 15 + 35 = 50 ✓', '7(3) + 5(5) = 21 + 25 = 46 ✓'] }
        ],
        answer: 'Cost of 1 pencil = ₹3, Cost of 1 pen = ₹5'
      },
      {
        id: 'c10-m-3-ex31-q3',
        exercise: 'Exercise 3.1 • Q3',
        question: 'On comparing the ratios a₁/a₂, b₁/b₂, and c₁/c₂, find out whether the lines intersect at a point, are parallel, or coincident: (i) 5x − 4y + 8 = 0, 7x + 6y − 9 = 0  (ii) 9x + 3y + 12 = 0, 18x + 6y + 24 = 0  (iii) 6x − 3y + 10 = 0, 2x − y + 9 = 0.',
        concept: 'Compare ratios a₁/a₂, b₁/b₂, c₁/c₂ directly.',
        parts: [
          { label: '(i)', title: '5x − 4y + 8 = 0 and 7x + 6y − 9 = 0', steps: [{ title: 'Compare ratios', math: ['a₁/a₂ = 5/7,  b₁/b₂ = −4/6 = −2/3', 'a₁/a₂ ≠ b₁/b₂'] }], result: 'Lines intersect at a point' },
          { label: '(ii)', title: '9x + 3y + 12 = 0 and 18x + 6y + 24 = 0', steps: [{ title: 'Compare ratios', math: ['a₁/a₂ = 9/18 = 1/2,  b₁/b₂ = 3/6 = 1/2,  c₁/c₂ = 12/24 = 1/2', 'a₁/a₂ = b₁/b₂ = c₁/c₂'] }], result: 'Coincident lines' },
          { label: '(iii)', title: '6x − 3y + 10 = 0 and 2x − y + 9 = 0', steps: [{ title: 'Compare ratios', math: ['a₁/a₂ = 6/2 = 3,  b₁/b₂ = −3/−1 = 3,  c₁/c₂ = 10/9', 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂'] }], result: 'Parallel lines' }
        ],
        answer: '(i) Intersecting lines   (ii) Coincident lines   (iii) Parallel lines'
      },
      {
        id: 'c10-m-3-ex31-q4',
        exercise: 'Exercise 3.1 • Q4',
        question: 'Which of the following pairs of linear equations are consistent/inconsistent? If consistent, obtain the solution graphically: (i) x + y = 5, 2x + 2y = 10  (ii) x − y = 8, 3x − 3y = 16  (iii) 2x + y − 6 = 0, 4x − 2y − 4 = 0  (iv) 2x − 2y − 2 = 0, 4x − 4y − 5 = 0.',
        concept: 'Consistent: at least one solution (intersecting or coincident); Inconsistent: no solution (parallel).',
        parts: [
          { label: '(i)', title: 'x + y = 5 and 2x + 2y = 10', steps: [{ title: 'Check ratios', math: ['1/2 = 1/2 = 5/10 ⇒ Coincident lines (Consistent, infinitely many solutions)'] }], result: 'Consistent (e.g., (0,5), (2,3), (5,0))' },
          { label: '(ii)', title: 'x − y = 8 and 3x − 3y = 16', steps: [{ title: 'Check ratios', math: ['1/3 = −1/−3 ≠ 8/16 ⇒ Parallel lines'] }], result: 'Inconsistent (No solution)' },
          { label: '(iii)', title: '2x + y − 6 = 0 and 4x − 2y − 4 = 0', steps: [{ title: 'Check ratios & intersect', math: ['2/4 ≠ 1/−2 ⇒ Intersecting (Consistent)', 'At x = 2, y = 2: 4 + 2 − 6 = 0 and 8 − 4 − 4 = 0'] }], result: 'Consistent; Unique solution: (2, 2)' },
          { label: '(iv)', title: '2x − 2y − 2 = 0 and 4x − 4y − 5 = 0', steps: [{ title: 'Check ratios', math: ['2/4 = −2/−4 ≠ −2/−5 ⇒ Parallel lines'] }], result: 'Inconsistent (No solution)' }
        ],
        answer: '(i) Consistent (infinitely many)  (ii) Inconsistent  (iii) Consistent, (2, 2)  (iv) Inconsistent'
      },
      {
        id: 'c10-m-3-ex31-q5',
        exercise: 'Exercise 3.1 • Q5',
        question: 'Half the perimeter of a rectangular garden, whose length is 4 m more than its width, is 36 m. Find the dimensions of the garden.',
        concept: 'Half perimeter of rectangle = l + b.',
        steps: [
          { title: 'Form equations', math: ['Let length = x m, width = y m', 'x = y + 4   ⇒  x − y = 4   ... (1)', 'x + y = 36                 ... (2)'] },
          { title: 'Solve (1) and (2)', math: ['Add (1) + (2): 2x = 40  ⇒  x = 20 m', 'y = 36 − 20 = 16 m'] }
        ],
        answer: 'Length = 20 m, Width = 16 m'
      },
      {
        id: 'c10-m-3-ex31-q6',
        exercise: 'Exercise 3.1 • Q6',
        question: 'Given the linear equation 2x + 3y − 8 = 0, write another linear equation in two variables such that the geometrical representation of the pair is: (i) intersecting lines  (ii) parallel lines  (iii) coincident lines.',
        concept: 'Choose coefficients a₂, b₂, c₂ satisfying the respective ratio condition.',
        parts: [
          { label: '(i)', title: 'Intersecting lines (a₁/a₂ ≠ b₁/b₂)', steps: [{ title: 'Example equation', math: ['3x + 2y − 7 = 0  (since 2/3 ≠ 3/2)'] }], result: '3x + 2y − 7 = 0' },
          { label: '(ii)', title: 'Parallel lines (a₁/a₂ = b₁/b₂ ≠ c₁/c₂)', steps: [{ title: 'Multiply x, y by 2, change constant', math: ['4x + 6y − 12 = 0  (since 2/4 = 3/6 ≠ −8/−12)'] }], result: '4x + 6y − 12 = 0' },
          { label: '(iii)', title: 'Coincident lines (a₁/a₂ = b₁/b₂ = c₁/c₂)', steps: [{ title: 'Multiply entire equation by 2', math: ['4x + 6y − 16 = 0  (since 2/4 = 3/6 = −8/−16)'] }], result: '4x + 6y − 16 = 0' }
        ],
        answer: '(i) 3x + 2y − 7 = 0   (ii) 4x + 6y − 12 = 0   (iii) 4x + 6y − 16 = 0 (many valid examples)'
      },
      {
        id: 'c10-m-3-ex31-q7',
        exercise: 'Exercise 3.1 • Q7',
        question: 'Draw the graphs of the equations x − y + 1 = 0 and 3x + 2y − 12 = 0. Determine the coordinates of the vertices of the triangle formed by these lines and the x-axis.',
        concept: 'Find x-intercepts (where y = 0) of both lines and their point of intersection.',
        steps: [
          { title: 'x-intercepts (put y = 0)', math: ['x − 0 + 1 = 0  ⇒  A(−1, 0)', '3x + 0 − 12 = 0  ⇒  B(4, 0)'] },
          { title: 'Intersection of the two lines', math: ['From (1): y = x + 1', 'Substitute in (2): 3x + 2(x + 1) − 12 = 0  ⇒  5x = 10  ⇒  x = 2, y = 3', 'Vertex C = (2, 3)'] }
        ],
        answer: 'Vertices of the triangle are (−1, 0), (4, 0), and (2, 3).'
      },
      {
        id: 'c10-m-3-ex32-q1',
        exercise: 'Exercise 3.2 • Q1',
        question: 'Solve the following pair of linear equations by the substitution method: (i) x + y = 14, x − y = 4  (ii) s − t = 3, s/3 + t/2 = 6  (iii) 3x − y = 3, 9x − 3y = 9  (iv) 0.2x + 0.3y = 1.3, 0.4x + 0.5y = 2.3  (v) √2x + √3y = 0, √3x − √8y = 0  (vi) 3x/2 − 5y/3 = −2, x/3 + y/2 = 13/6.',
        concept: 'Substitution Method — Express one variable in terms of the other from one equation and substitute into the second equation.',
        parts: [
          { label: '(i)', title: 'x + y = 14, x − y = 4', steps: [{ title: 'Substitute x = y + 4', math: ['(y + 4) + y = 14  ⇒  2y = 10  ⇒  y = 5,  x = 9'] }], result: 'x = 9, y = 5' },
          { label: '(ii)', title: 's − t = 3, s/3 + t/2 = 6', steps: [{ title: 'Substitute s = t + 3 in 2s + 3t = 36', math: ['2(t + 3) + 3t = 36  ⇒  5t = 30  ⇒  t = 6,  s = 9'] }], result: 's = 9, t = 6' },
          { label: '(iii)', title: '3x − y = 3, 9x − 3y = 9', steps: [{ title: 'Substitute y = 3x − 3', math: ['9x − 3(3x − 3) = 9  ⇒  9 = 9 (always true)'] }], result: 'Infinitely many solutions (y = 3x − 3)' },
          { label: '(iv)', title: '0.2x + 0.3y = 1.3, 0.4x + 0.5y = 2.3', steps: [{ title: 'Multiply by 10 & substitute', math: ['2x + 3y = 13  ⇒  x = (13 − 3y)/2', '4(13 − 3y)/2 + 5y = 23  ⇒  26 − 6y + 5y = 23  ⇒  y = 3,  x = 2'] }], result: 'x = 2, y = 3' },
          { label: '(v)', title: '√2x + √3y = 0, √3x − √8y = 0', steps: [{ title: 'Substitute x = −(√3/√2)y', math: ['√3(−√3/√2)y − √8y = 0  ⇒  (−3/√2 − 2√2)y = 0  ⇒  y = 0,  x = 0'] }], result: 'x = 0, y = 0' },
          { label: '(vi)', title: '3x/2 − 5y/3 = −2, x/3 + y/2 = 13/6', steps: [{ title: 'Clear fractions: 9x − 10y = −12, 2x + 3y = 13', math: ['x = (13 − 3y)/2  ⇒  9(13 − 3y)/2 − 10y = −12', '117 − 27y − 20y = −24  ⇒  47y = 141  ⇒  y = 3,  x = 2'] }], result: 'x = 2, y = 3' }
        ],
        answer: '(i) (9, 5)  (ii) (9, 6)  (iii) Infinitely many  (iv) (2, 3)  (v) (0, 0)  (vi) (2, 3)'
      },
      {
        id: 'c10-m-3-ex32-q2',
        exercise: 'Exercise 3.2 • Q2',
        question: 'Solve 2x + 3y = 11 and 2x − 4y = −24 and hence find the value of m for which y = mx + 3.',
        concept: 'Solve the linear system for x and y, then substitute into y = mx + 3.',
        steps: [
          { title: 'Express 2x from equation (1)', math: ['2x = 11 − 3y'] },
          { title: 'Substitute in (2)', math: ['(11 − 3y) − 4y = −24  ⇒  −7y = −35  ⇒  y = 5', '2x = 11 − 3(5) = −4  ⇒  x = −2'] },
          { title: 'Find m', math: ['5 = m(−2) + 3  ⇒  2 = −2m  ⇒  m = −1'] }
        ],
        answer: 'x = −2, y = 5, and m = −1'
      },
      {
        id: 'c10-m-3-ex32-q3',
        exercise: 'Exercise 3.2 • Q3',
        question: 'Form the pair of linear equations and solve by substitution method: (i) Difference between two numbers is 26 and one is three times the other.  (ii) Larger of two supplementary angles exceeds smaller by 18°.  (iii) Coach buys 7 bats and 6 balls for ₹3800; later 3 bats and 5 balls for ₹1750.  (iv) Taxi fixed charge + per km charge: 10 km costs ₹105, 15 km costs ₹155; find charge for 25 km.  (v) Fraction becomes 9/11 if 2 is added to both numerator and denominator, and 5/6 if 3 is added to both.  (vi) Five years hence Jacob’s age will be three times his son’s; five years ago it was seven times.',
        concept: 'Translate each word problem into two linear equations and solve step-by-step by substitution.',
        parts: [
          { label: '(i)', title: 'Two numbers', steps: [{ title: 'Solve x − y = 26 and x = 3y', math: ['3y − y = 26  ⇒  y = 13,  x = 39'] }], result: '39 and 13' },
          { label: '(ii)', title: 'Supplementary angles', steps: [{ title: 'Solve x + y = 180 and x = y + 18', math: ['(y + 18) + y = 180  ⇒  2y = 162  ⇒  y = 81°,  x = 99°'] }], result: '99° and 81°' },
          { label: '(iii)', title: 'Bats and balls', steps: [{ title: 'Solve 7x + 6y = 3800 and 3x + 5y = 1750', math: ['y = (1750 − 3x)/5  ⇒  7x + 6(1750 − 3x)/5 = 3800', '35x + 10500 − 18x = 19000  ⇒  17x = 8500  ⇒  x = 500,  y = 50'] }], result: 'Bat = ₹500, Ball = ₹50' },
          { label: '(iv)', title: 'Taxi charges', steps: [{ title: 'Solve x + 10y = 105 and x + 15y = 155', math: ['x = 105 − 10y  ⇒  (105 − 10y) + 15y = 155  ⇒  5y = 50  ⇒  y = 10, x = 5', '25 km charge = 5 + 25(10) = ₹255'] }], result: 'Fixed = ₹5, Rate = ₹10/km, 25 km = ₹255' },
          { label: '(v)', title: 'Fraction problem', steps: [{ title: 'Solve (x+2)/(y+2) = 9/11 and (x+3)/(y+3) = 5/6', math: ['11x − 9y = −4  and  6x − 5y = −3', 'Solving gives x = 7, y = 9'] }], result: 'Fraction = 7/9' },
          { label: '(vi)', title: 'Jacob and son’s ages', steps: [{ title: 'Solve x + 5 = 3(y + 5) and x − 5 = 7(y − 5)', math: ['x − 3y = 10  and  x − 7y = −30', '4y = 40  ⇒  y = 10,  x = 40'] }], result: 'Jacob = 40 years, Son = 10 years' }
        ],
        answer: '(i) 39, 13  (ii) 99°, 81°  (iii) ₹500, ₹50  (iv) ₹5, ₹10/km, ₹255  (v) 7/9  (vi) 40 yrs, 10 yrs'
      },
      {
        id: 'c10-m-3-ex33-q1',
        exercise: 'Exercise 3.3 • Q1',
        question: 'Solve the following pair of linear equations by the elimination method and the substitution method: (i) x + y = 5, 2x − 3y = 4  (ii) 3x + 4y = 10, 2x − 2y = 2  (iii) 3x − 5y − 4 = 0, 9x = 2y + 7  (iv) x/2 + 2y/3 = −1, x − y/3 = 3.',
        concept: 'Elimination Method — Equalise coefficients of x or y by multiplying, then add/subtract to eliminate that variable.',
        parts: [
          { label: '(i)', title: 'x + y = 5 and 2x − 3y = 4', steps: [{ title: 'Multiply (1) by 3 & add to (2)', math: ['3x + 3y = 15', '2x − 3y = 4', 'Add: 5x = 19  ⇒  x = 19/5,  y = 5 − 19/5 = 6/5'] }], result: 'x = 19/5, y = 6/5' },
          { label: '(ii)', title: '3x + 4y = 10 and 2x − 2y = 2', steps: [{ title: 'Multiply (2) by 2 & add to (1)', math: ['3x + 4y = 10', '4x − 4y = 4', 'Add: 7x = 14  ⇒  x = 2,  y = 1'] }], result: 'x = 2, y = 1' },
          { label: '(iii)', title: '3x − 5y = 4 and 9x − 2y = 7', steps: [{ title: 'Multiply (1) by 3 & subtract (2)', math: ['9x − 15y = 12', '9x − 2y  = 7', 'Subtract: −13y = 5  ⇒  y = −5/13,  x = 9/13'] }], result: 'x = 9/13, y = −5/13' },
          { label: '(iv)', title: '3x + 4y = −6 and 3x − y = 9', steps: [{ title: 'Subtract (2) from (1)', math: ['5y = −15  ⇒  y = −3', '3x − (−3) = 9  ⇒  3x = 6  ⇒  x = 2'] }], result: 'x = 2, y = −3' }
        ],
        answer: '(i) (19/5, 6/5)  (ii) (2, 1)  (iii) (9/13, −5/13)  (iv) (2, −3)'
      },
      {
        id: 'c10-m-3-ex33-q2',
        exercise: 'Exercise 3.3 • Q2',
        question: 'Form the pair of linear equations and solve by elimination: (i) Add 1 to numerator and subtract 1 from denominator, fraction reduces to 1; becomes 1/2 if 1 added to denominator only.  (ii) 5 years ago Nuri was thrice Sonu; 10 years later Nuri will be twice Sonu.  (iii) Sum of digits of a 2-digit number is 9; 9 times number is twice the number obtained by reversing digits.  (iv) Meena withdrew ₹2000 in ₹50 and ₹100 notes (25 notes total).  (v) Lending library fixed charge for first 3 days + daily extra charge: Saritha paid ₹27 for 7 days; Susy paid ₹21 for 5 days.',
        concept: 'Set up linear equations and eliminate one variable cleanly.',
        parts: [
          { label: '(i)', title: 'Fraction', steps: [{ title: 'Solve x − y = −2 and 2x − y = 1', math: ['Subtract: x = 3,  y = 5'] }], result: 'Fraction = 3/5' },
          { label: '(ii)', title: 'Nuri and Sonu’s ages', steps: [{ title: 'Solve x − 3y = −10 and x − 2y = 10', math: ['Subtract: −y = −20  ⇒  y = 20,  x = 50'] }], result: 'Nuri = 50 years, Sonu = 20 years' },
          { label: '(iii)', title: 'Two-digit number', steps: [{ title: 'Solve x + y = 9 and 9(10x + y) = 2(10y + x) ⇒ 8x − y = 0', math: ['Add: 9x = 9  ⇒  x = 1,  y = 8'] }], result: 'Number = 18' },
          { label: '(iv)', title: '₹50 and ₹100 notes', steps: [{ title: 'Solve x + y = 25 and 50x + 100y = 2000 (x + 2y = 40)', math: ['Subtract: y = 15,  x = 10'] }], result: '10 notes of ₹50 and 15 notes of ₹100' },
          { label: '(v)', title: 'Lending library charges', steps: [{ title: 'Solve x + 4y = 27 and x + 2y = 21', math: ['Subtract: 2y = 6  ⇒  y = 3,  x = 15'] }], result: 'Fixed (3 days) = ₹15, Extra = ₹3/day' }
        ],
        answer: '(i) 3/5  (ii) 50, 20 yrs  (iii) 18  (iv) 10 (₹50), 15 (₹100)  (v) ₹15, ₹3/day'
      }
    ],
    quiz: [
      { q: 'If a₁/a₂ = b₁/b₂ ≠ c₁/c₂, the pair of linear equations has:', options: ['Unique solution', 'Two solutions', 'Infinitely many solutions', 'No solution'], correct: 3, explanation: 'Lines are parallel and never intersect.' }
    ]
  },

  {
    id: 'ch4',
    number: 4,
    title: 'Quadratic Equations',
    summary: 'Standard form ax² + bx + c = 0, factorisation, quadratic formula, and nature of roots via discriminant.',
    formulas: [
      'Standard form: ax² + bx + c = 0 (a ≠ 0)',
      'Quadratic Formula: x = [−b ± √(b² − 4ac)] / (2a)',
      'Discriminant D = b² − 4ac: D > 0 (2 distinct real roots), D = 0 (2 equal real roots), D < 0 (no real roots)'
    ],
    questions: [
      {
        id: 'c10-m-4-ex41-q1',
        exercise: 'Exercise 4.1 • Q1',
        question: 'Check whether the following are quadratic equations: (i) (x+1)² = 2(x−3)  (ii) x²−2x = (−2)(3−x)  (iii) (x−2)(x+1) = (x−1)(x+3)  (iv) (x−3)(2x+1) = x(x+5)  (v) (2x−1)(x−3) = (x+5)(x−1)  (vi) x²+3x+1 = (x−2)²  (vii) (x+2)³ = 2x(x²−1)  (viii) x³−4x²−x+1 = (x−2)³.',
        concept: 'Simplify into standard form ax² + bx + c = 0. It is quadratic if highest degree is 2 and a ≠ 0.',
        parts: [
          { label: '(i)', title: '(x + 1)² = 2(x − 3)', steps: [{ title: 'Simplify', math: ['x² + 2x + 1 = 2x − 6  ⇒  x² + 7 = 0'] }], result: 'Yes (Quadratic)' },
          { label: '(ii)', title: 'x² − 2x = (−2)(3 − x)', steps: [{ title: 'Simplify', math: ['x² − 2x = −6 + 2x  ⇒  x² − 4x + 6 = 0'] }], result: 'Yes (Quadratic)' },
          { label: '(iii)', title: '(x − 2)(x + 1) = (x − 1)(x + 3)', steps: [{ title: 'Simplify', math: ['x² − x − 2 = x² + 2x − 3  ⇒  3x − 1 = 0 (degree 1)'] }], result: 'No (Linear)' },
          { label: '(iv)', title: '(x − 3)(2x + 1) = x(x + 5)', steps: [{ title: 'Simplify', math: ['2x² − 5x − 3 = x² + 5x  ⇒  x² − 10x − 3 = 0'] }], result: 'Yes (Quadratic)' },
          { label: '(v)', title: '(2x − 1)(x − 3) = (x + 5)(x − 1)', steps: [{ title: 'Simplify', math: ['2x² − 7x + 3 = x² + 4x − 5  ⇒  x² − 11x + 8 = 0'] }], result: 'Yes (Quadratic)' },
          { label: '(vi)', title: 'x² + 3x + 1 = (x − 2)²', steps: [{ title: 'Simplify', math: ['x² + 3x + 1 = x² − 4x + 4  ⇒  7x − 3 = 0 (degree 1)'] }], result: 'No (Linear)' },
          { label: '(vii)', title: '(x + 2)³ = 2x(x² − 1)', steps: [{ title: 'Simplify', math: ['x³ + 6x² + 12x + 8 = 2x³ − 2x  ⇒  x³ − 6x² − 14x − 8 = 0 (degree 3)'] }], result: 'No (Cubic)' },
          { label: '(viii)', title: 'x³ − 4x² − x + 1 = (x − 2)³', steps: [{ title: 'Simplify', math: ['x³ − 4x² − x + 1 = x³ − 6x² + 12x − 8  ⇒  2x² − 13x + 9 = 0'] }], result: 'Yes (Quadratic)' }
        ],
        answer: 'Quadratic: (i), (ii), (iv), (v), (viii);  Not quadratic: (iii), (vi), (vii).'
      },
      {
        id: 'c10-m-4-ex41-q2',
        exercise: 'Exercise 4.1 • Q2',
        question: 'Represent the following situations in the form of quadratic equations: (i) Area of a rectangular plot is 528 m²; length is one more than twice its breadth.  (ii) Product of two consecutive positive integers is 306.  (iii) Rohan’s mother is 26 years older than him; product of their ages 3 years from now will be 360.  (iv) A train travels 480 km at uniform speed; if speed had been 8 km/h less, it would have taken 3 hours more.',
        concept: 'Define variable x and express the given area/product/time relation as ax² + bx + c = 0.',
        parts: [
          { label: '(i)', title: 'Rectangular plot', steps: [{ title: 'Breadth = x, Length = 2x + 1', math: ['x(2x + 1) = 528  ⇒  2x² + x − 528 = 0'] }], result: '2x² + x − 528 = 0' },
          { label: '(ii)', title: 'Consecutive integers', steps: [{ title: 'Integers x and x + 1', math: ['x(x + 1) = 306  ⇒  x² + x − 306 = 0'] }], result: 'x² + x − 306 = 0' },
          { label: '(iii)', title: 'Rohan and mother’s ages', steps: [{ title: 'After 3 years: (x + 3) and (x + 29)', math: ['(x + 3)(x + 29) = 360  ⇒  x² + 32x − 273 = 0'] }], result: 'x² + 32x − 273 = 0' },
          { label: '(iv)', title: 'Train speed problem', steps: [{ title: '480/(x − 8) − 480/x = 3', math: ['480(8) = 3x(x − 8)  ⇒  x² − 8x − 1280 = 0'] }], result: 'x² − 8x − 1280 = 0' }
        ],
        answer: '(i) 2x² + x − 528 = 0  (ii) x² + x − 306 = 0  (iii) x² + 32x − 273 = 0  (iv) x² − 8x − 1280 = 0'
      },
      {
        id: 'c10-m-4-ex42-q1',
        exercise: 'Exercise 4.2 • Q1',
        question: 'Find the roots of the following quadratic equations by factorisation: (i) x²−3x−10=0  (ii) 2x²+x−6=0  (iii) √2x²+7x+5√2=0  (iv) 2x²−x+1/8=0  (v) 100x²−20x+1=0.',
        concept: 'Split the middle term bx into p + q such that p × q = a × c.',
        parts: [
          { label: '(i)', title: 'x² − 3x − 10 = 0', steps: [{ title: 'Factorise', math: ['(x − 5)(x + 2) = 0  ⇒  x = 5, −2'] }], result: 'x = 5, −2' },
          { label: '(ii)', title: '2x² + x − 6 = 0', steps: [{ title: 'Factorise', math: ['2x² + 4x − 3x − 6 = (x + 2)(2x − 3) = 0  ⇒  x = −2, 3/2'] }], result: 'x = −2, 3/2' },
          { label: '(iii)', title: '√2x² + 7x + 5√2 = 0', steps: [{ title: 'Split 7x = 5x + 2x', math: ['√2x(x + √2) + 5(x + √2) = 0  ⇒  (x + √2)(√2x + 5) = 0'] }], result: 'x = −√2, −5/√2' },
          { label: '(iv)', title: '2x² − x + 1/8 = 0', steps: [{ title: 'Multiply by 8', math: ['16x² − 8x + 1 = (4x − 1)² = 0  ⇒  x = 1/4, 1/4'] }], result: 'x = 1/4, 1/4' },
          { label: '(v)', title: '100x² − 20x + 1 = 0', steps: [{ title: 'Perfect square', math: ['(10x − 1)² = 0  ⇒  x = 1/10, 1/10'] }], result: 'x = 1/10, 1/10' }
        ],
        answer: '(i) 5, −2  (ii) −2, 3/2  (iii) −√2, −5/√2  (iv) 1/4, 1/4  (v) 1/10, 1/10'
      },
      {
        id: 'c10-m-4-ex42-q2',
        exercise: 'Exercise 4.2 • Q2',
        question: 'Solve the problems given in Example 1 (John and Jivanti have 45 marbles; product of remaining after losing 5 each is 124; and cottage industry toys cost problem).',
        concept: 'Form quadratic equations from the two Example 1 situations and solve by factorisation.',
        parts: [
          { label: '(i)', title: 'Marbles problem', steps: [{ title: 'Solve (x − 5)(40 − x) = 124 ⇒ x² − 45x + 324 = 0', math: ['(x − 36)(x − 9) = 0  ⇒  x = 36 or 9'] }], result: '36 and 9 marbles' },
          { label: '(ii)', title: 'Toys production problem', steps: [{ title: 'Solve x(55 − x) = 750 ⇒ x² − 55x + 750 = 0', math: ['(x − 25)(x − 30) = 0  ⇒  x = 25 or 30'] }], result: '25 or 30 toys' }
        ],
        answer: '(i) 36 and 9 marbles;  (ii) 25 or 30 toys'
      },
      {
        id: 'c10-m-4-ex42-q3',
        exercise: 'Exercise 4.2 • Q3–Q6',
        question: 'Solve the word problems: Q3. Find two numbers whose sum is 27 and product is 182.  Q4. Find two consecutive positive integers, sum of whose squares is 365.  Q5. Altitude of a right triangle is 7 cm less than its base; hypotenuse is 13 cm; find other two sides.  Q6. A cottage industry produces pottery articles; cost of each was 3 more than twice the number of articles; total cost ₹90.',
        concept: 'Translate into quadratic equations and reject negative lengths/counts.',
        parts: [
          { label: 'Q3', title: 'Sum = 27, Product = 182', steps: [{ title: 'x(27 − x) = 182 ⇒ x² − 27x + 182 = 0', math: ['(x − 13)(x − 14) = 0  ⇒  13 and 14'] }], result: '13 and 14' },
          { label: 'Q4', title: 'Consecutive positive integers', steps: [{ title: 'x² + (x+1)² = 365 ⇒ x² + x − 182 = 0', math: ['(x + 14)(x − 13) = 0  ⇒  x = 13, x + 1 = 14'] }], result: '13 and 14' },
          { label: 'Q5', title: 'Right triangle sides', steps: [{ title: 'x² + (x − 7)² = 13² ⇒ x² − 7x − 60 = 0', math: ['(x − 12)(x + 5) = 0  ⇒  Base = 12 cm, Altitude = 5 cm'] }], result: 'Base = 12 cm, Altitude = 5 cm' },
          { label: 'Q6', title: 'Pottery articles & cost', steps: [{ title: 'x(2x + 3) = 90 ⇒ 2x² + 3x − 90 = 0', math: ['(x − 6)(2x + 15) = 0  ⇒  x = 6 articles, Cost = 2(6)+3 = ₹15'] }], result: '6 articles, ₹15 each' }
        ],
        answer: 'Q3: 13, 14  |  Q4: 13, 14  |  Q5: 12 cm, 5 cm  |  Q6: 6 articles, ₹15 each'
      },
      {
        id: 'c10-m-4-ex43-q1',
        exercise: 'Exercise 4.3 • Q1',
        question: 'Find the nature of the roots of the following quadratic equations. If the real roots exist, find them: (i) 2x² − 3x + 5 = 0  (ii) 3x² − 4√3x + 4 = 0  (iii) 2x² − 6x + 3 = 0.',
        concept: 'Compute D = b² − 4ac. If D ≥ 0, find roots using x = (−b ± √D)/(2a).',
        parts: [
          { label: '(i)', title: '2x² − 3x + 5 = 0', steps: [{ title: 'Compute Discriminant', math: ['D = (−3)² − 4(2)(5) = 9 − 40 = −31 < 0'] }], result: 'No real roots' },
          { label: '(ii)', title: '3x² − 4√3x + 4 = 0', steps: [{ title: 'Compute D & roots', math: ['D = (−4√3)² − 4(3)(4) = 48 − 48 = 0 (Equal real roots)', 'x = 4√3 / (2×3) = 2/√3, 2/√3'] }], result: 'Equal real roots: 2/√3, 2/√3' },
          { label: '(iii)', title: '2x² − 6x + 3 = 0', steps: [{ title: 'Compute D & roots', math: ['D = (−6)² − 4(2)(3) = 36 − 24 = 12 > 0 (Distinct real roots)', 'x = (6 ± √12)/4 = (3 ± √3)/2'] }], result: 'Distinct real roots: (3 + √3)/2, (3 − √3)/2' }
        ],
        answer: '(i) No real roots  (ii) 2/√3, 2/√3  (iii) (3 ± √3)/2'
      },
      {
        id: 'c10-m-4-ex43-q2',
        exercise: 'Exercise 4.3 • Q2',
        question: 'Find the values of k for each of the following quadratic equations, so that they have two equal roots: (i) 2x² + kx + 3 = 0  (ii) kx(x − 2) + 6 = 0.',
        concept: 'For two equal real roots, Discriminant D = b² − 4ac = 0.',
        parts: [
          { label: '(i)', title: '2x² + kx + 3 = 0', steps: [{ title: 'Set D = 0', math: ['k² − 4(2)(3) = 0  ⇒  k² = 24  ⇒  k = ±2√6'] }], result: 'k = ±2√6' },
          { label: '(ii)', title: 'kx² − 2kx + 6 = 0', steps: [{ title: 'Set D = 0 (with k ≠ 0)', math: ['(−2k)² − 4(k)(6) = 0  ⇒  4k² − 24k = 0  ⇒  4k(k − 6) = 0', 'Since k ≠ 0, k = 6'] }], result: 'k = 6' }
        ],
        answer: '(i) k = ±2√6   (ii) k = 6'
      },
      {
        id: 'c10-m-4-ex43-q3',
        exercise: 'Exercise 4.3 • Q3–Q5',
        question: 'Word problems using Discriminant: Q3. Is it possible to design a rectangular mango grove whose length is twice its breadth and area is 800 m²?  Q4. Sum of ages of two friends is 20 years; 4 years ago product of their ages was 48; is this possible?  Q5. Is it possible to design a rectangular park of perimeter 80 m and area 400 m²?',
        concept: 'Check whether D = b² − 4ac ≥ 0 to decide if the real-world situation is possible.',
        parts: [
          { label: 'Q3', title: 'Mango grove (l = 2b, Area = 800)', steps: [{ title: '2b² = 800 ⇒ b² = 400', math: ['b = 20 m,  l = 40 m (Possible)'] }], result: 'Yes: Breadth = 20 m, Length = 40 m' },
          { label: 'Q4', title: 'Friends’ ages (x + y = 20)', steps: [{ title: 'Check D for (x−4)(16−x) = 48 ⇒ x² − 20x + 112 = 0', math: ['D = (−20)² − 4(1)(112) = 400 − 448 = −48 < 0'] }], result: 'No, not possible (No real roots)' },
          { label: 'Q5', title: 'Rectangular park (P = 80, Area = 400)', steps: [{ title: 'l + b = 40, l(40 − l) = 400 ⇒ l² − 40l + 400 = 0', math: ['(l − 20)² = 0  ⇒  l = 20 m,  b = 20 m (Possible)'] }], result: 'Yes: Length = 20 m, Breadth = 20 m' }
        ],
        answer: 'Q3: Yes (40 m, 20 m)  |  Q4: No (D = −48 < 0)  |  Q5: Yes (20 m, 20 m)'
      }
    ],
    quiz: [
      { q: 'What is the nature of roots of x² − 4x + 4 = 0?', options: ['Two distinct real roots', 'Two equal real roots', 'No real roots', 'Irrational roots'], correct: 1, explanation: 'D = (−4)² − 4(1)(4) = 0 ⇒ real and equal roots.' }
    ]
  },

  {
    id: 'ch5',
    number: 5,
    title: 'Arithmetic Progressions',
    summary: 'Definition of AP, nth term formula aₙ = a + (n − 1)d, and sum of first n terms Sₙ = (n/2)[2a + (n − 1)d].',
    formulas: [
      'nth term: aₙ = a + (n − 1)d',
      'Sum of n terms: Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)',
      'Common difference: d = aₖ₊₁ − aₖ'
    ],
    questions: [
      {
        id: 'c10-m-5-ex51-q1',
        exercise: 'Exercise 5.1 • Q1–Q4',
        question: 'Ex 5.1 Complete: Q1. Check if situations form an AP (taxi fare, air in cylinder, well digging, compound interest). Q2. Write first 4 terms for a = 10, d = 10 and a = −2, d = 0. Q3. Find first term a and common difference d for 3, 1, −1, −3... Q4. Check if 2, 4, 8, 16... and 2, 5/2, 3, 7/2... form an AP.',
        concept: 'A list forms an AP if the difference aₖ₊₁ − aₖ = d is constant for all consecutive terms.',
        parts: [
          { label: 'Q1', title: 'Situations forming AP', steps: [{ title: 'Check constant difference', text: '(i) Taxi fare (15, 23, 31... d = 8): Yes. (ii) Cylinder air (1, 3/4, 9/16...): No. (iii) Well digging (150, 200, 250... d = 50): Yes. (iv) Compound interest: No.' }], result: '(i) and (iii) form APs; (ii) and (iv) do not' },
          { label: 'Q2', title: 'First 4 terms: a, a+d, a+2d, a+3d', steps: [{ title: 'Compute terms', math: ['a = 10, d = 10  ⇒  10, 20, 30, 40', 'a = −2, d = 0   ⇒  −2, −2, −2, −2'] }], result: '10, 20, 30, 40 and −2, −2, −2, −2' },
          { label: 'Q3', title: '3, 1, −1, −3, ...', steps: [{ title: 'Identify a and d', math: ['First term a = 3', 'd = 1 − 3 = −2'] }], result: 'a = 3, d = −2' },
          { label: 'Q4', title: 'Identify APs', steps: [{ title: 'Check consecutive differences', math: ['2, 4, 8, 16...: 4−2 = 2 ≠ 8−4 = 4 (Not AP)', '2, 5/2, 3, 7/2...: d = 1/2 constant ⇒ AP! Next 3 terms: 4, 9/2, 5'] }], result: '2, 5/2, 3, 7/2... is an AP (d = 1/2)' }
        ],
        answer: 'Q1: (i), (iii) are APs  |  Q2: 10,20,30,40  |  Q3: a=3, d=−2  |  Q4: d=1/2 (4, 9/2, 5)'
      },
      {
        id: 'c10-m-5-ex52-q1',
        exercise: 'Exercise 5.2 • Q1–Q10',
        question: 'Ex 5.2 (Part A): Q1–Q3. Missing terms in APs; Q4. Which term of AP 3, 8, 13, 18... is 78? Q5. Number of terms in 7, 13, 19...205; Q6. Check whether −150 is a term of 11, 8, 5, 2... Q7. Find 31st term if 11th term is 38 and 16th term is 73; Q8–Q10. Find 29th term (50 terms, 3rd=12, last=106), term equal to 0, and common difference.',
        concept: 'Use the nth term formula aₙ = a + (n − 1)d.',
        parts: [
          { label: 'Q4', title: 'Which term of 3, 8, 13, 18... is 78?', steps: [{ title: 'Solve aₙ = 78', math: ['78 = 3 + (n − 1)(5)  ⇒  75 = 5(n − 1)  ⇒  n = 16'] }], result: '16th term' },
          { label: 'Q5', title: 'Terms in 7, 13, 19, ..., 205', steps: [{ title: 'Solve aₙ = 205', math: ['205 = 7 + (n − 1)(6)  ⇒  198 = 6(n − 1)  ⇒  n = 34'] }], result: '34 terms' },
          { label: 'Q6', title: 'Is −150 a term of 11, 8, 5, 2...?', steps: [{ title: 'Check if n is a positive integer', math: ['−150 = 11 + (n − 1)(−3)  ⇒  161 = 3(n − 1)  ⇒  n = 54⅔ (not integer)'] }], result: 'No' },
          { label: 'Q7', title: 'a₁₁ = 38, a₁₆ = 73; find a₃₁', steps: [{ title: 'Solve a + 10d = 38 and a + 15d = 73', math: ['5d = 35  ⇒  d = 7,  a = −32', 'a₃₁ = −32 + 30(7) = 178'] }], result: 'a₃₁ = 178' },
          { label: 'Q8–Q10', title: 'Q8 (29th term) & Q9 (term = 0) & Q10', steps: [{ title: 'Solve', math: ['Q8: a+2d=12, a+49d=106 ⇒ d=2, a=8 ⇒ a₂₉ = 64', 'Q9: a₃=4, a₉=−8 ⇒ d=−2, a=8 ⇒ 5th term is 0', 'Q10: a₁₇ − a₁₀ = 7 ⇒ 7d = 7 ⇒ d = 1'] }], result: 'Q8: 64 | Q9: 5th term | Q10: d = 1' }
        ],
        answer: 'Q4: 16th term  |  Q5: 34  |  Q6: No  |  Q7: 178  |  Q8: 64  |  Q9: 5th term  |  Q10: d = 1'
      },
      {
        id: 'c10-m-5-ex52-q2',
        exercise: 'Exercise 5.2 • Q11–Q20',
        question: 'Ex 5.2 (Part B): Q11. Which term of 3, 15, 27, 39... is 132 more than its 54th term? Q13. How many 3-digit numbers are divisible by 7? Q14. Multiples of 4 between 10 and 250; Q17. 20th term from last of 3, 8, 13...253; Q19–Q20. Subba Rao salary & Ramkali savings.',
        concept: 'nth term from the end = l − (n − 1)d.',
        parts: [
          { label: 'Q11', title: '132 more than 54th term of 3, 15, 27...', steps: [{ title: 'aₙ = a₅₄ + 132', math: ['a₅₄ = 3 + 53(12) = 639;  Target = 639 + 132 = 771', '771 = 3 + (n − 1)(12)  ⇒  768/12 = 64  ⇒  n = 65'] }], result: '65th term' },
          { label: 'Q13', title: '3-digit numbers divisible by 7', steps: [{ title: 'AP: 105, 112, ..., 994 (d = 7)', math: ['994 = 105 + (n − 1)(7)  ⇒  889/7 = 127  ⇒  n = 128'] }], result: '128 numbers' },
          { label: 'Q14', title: 'Multiples of 4 between 10 and 250', steps: [{ title: 'AP: 12, 16, ..., 248 (d = 4)', math: ['248 = 12 + (n − 1)(4)  ⇒  236/4 = 59  ⇒  n = 60'] }], result: '60 multiples' },
          { label: 'Q17', title: '20th term from last of 3, 8, 13, ..., 253', steps: [{ title: 'l − (20 − 1)d with l = 253, d = 5', math: ['253 − 19(5) = 253 − 95 = 158'] }], result: '158' },
          { label: 'Q19–Q20', title: 'Salary & Savings', steps: [{ title: 'Solve aₙ = 7000 and aₙ = 20.75', math: ['Q19 (a=5000, d=200): 7000 = 5000 + (n−1)200 ⇒ n = 11th year (2005)', 'Q20 (a=5, d=1.75): 20.75 = 5 + (n−1)1.75 ⇒ n = 10th week'] }], result: 'Q19: 11th year (2005) | Q20: 10th week' }
        ],
        answer: 'Q11: 65th  |  Q13: 128  |  Q14: 60  |  Q17: 158  |  Q19: 11th yr  |  Q20: 10th wk'
      },
      {
        id: 'c10-m-5-ex53-q1',
        exercise: 'Exercise 5.3 • Q1–Q10',
        question: 'Ex 5.3 (Part A): Q1. Find sum of APs: (i) 2, 7, 12... to 10 terms  (ii) −37, −33, −29... to 12 terms.  Q2. Find sum: 34 + 32 + 30 + ... + 10.  Q4. How many terms of AP 9, 17, 25... give sum 636?  Q7. Sum of first 22 terms where d = 7 and a₂₂ = 149.  Q8. Sum of first 51 terms where a₂ = 14 and a₃ = 18.',
        concept: 'Use Sₙ = (n/2)[2a + (n − 1)d] or Sₙ = (n/2)(a + l).',
        parts: [
          { label: 'Q1', title: 'Sum of first n terms', steps: [{ title: 'Apply Sₙ formula', math: ['(i) a=2, d=5, n=10: S₁₀ = 5[4 + 45] = 245', '(ii) a=−37, d=4, n=12: S₁₂ = 6[−74 + 44] = −180'] }], result: '(i) 245, (ii) −180' },
          { label: 'Q2', title: '34 + 32 + 30 + ... + 10', steps: [{ title: 'Find n, then Sₙ', math: ['10 = 34 + (n−1)(−2)  ⇒  n = 13', 'S₁₃ = (13/2)(34 + 10) = 13 × 22 = 286'] }], result: '286' },
          { label: 'Q4', title: '9, 17, 25... with Sₙ = 636', steps: [{ title: 'Solve 636 = (n/2)[18 + 8(n − 1)]', math: ['4n² + 5n − 636 = 0  ⇒  (n − 12)(4n + 53) = 0  ⇒  n = 12'] }], result: '12 terms' },
          { label: 'Q7–Q8', title: 'S₂₂ and S₅₁', steps: [{ title: 'Find a & compute sum', math: ['Q7: a = 149 − 21(7) = 2 ⇒ S₂₂ = 11(2 + 149) = 1661', 'Q8: d = 18 − 14 = 4, a = 10 ⇒ S₅₁ = (51/2)[20 + 200] = 5610'] }], result: 'Q7: 1661 | Q8: 5610' }
        ],
        answer: 'Q1: 245, −180  |  Q2: 286  |  Q4: 12  |  Q7: 1661  |  Q8: 5610'
      },
      {
        id: 'c10-m-5-ex53-q2',
        exercise: 'Exercise 5.3 • Q11–Q20',
        question: 'Ex 5.3 (Part B): Q12. Sum of first 40 positive integers divisible by 6; Q13. Sum of first 15 multiples of 8; Q14. Sum of odd numbers between 0 and 50; Q16. ₹700 for 7 cash prizes (each ₹20 less than preceding); Q19. 200 logs stacked (20 bottom, 19 next, 18 next...); Q20. Potato race total distance.',
        concept: 'Identify AP from the word problem and compute Sₙ or n.',
        parts: [
          { label: 'Q12–Q13', title: 'Divisible by 6 (40 terms) & Multiples of 8 (15 terms)', steps: [{ title: 'Compute Sₙ', math: ['Q12 (6,12..240): S₄₀ = 20(6 + 240) = 4920', 'Q13 (8,16..120): S₁₅ = (15/2)(8 + 120) = 960'] }], result: 'Q12: 4920 | Q13: 960' },
          { label: 'Q14', title: 'Odd numbers between 0 and 50', steps: [{ title: '1 + 3 + ... + 49 (n = 25)', math: ['S₂₅ = (25/2)(1 + 49) = 25 × 25 = 625'] }], result: '625' },
          { label: 'Q16', title: '7 cash prizes totalling ₹700 (d = −20)', steps: [{ title: 'Solve 700 = (7/2)[2a + 6(−20)]', math: ['200 = 2a − 120  ⇒  a = 160'] }], result: '₹160, ₹140, ₹120, ₹100, ₹80, ₹60, ₹40' },
          { label: 'Q19', title: '200 logs stacked (20, 19, 18, ...)', steps: [{ title: 'Solve 200 = (n/2)[40 − (n − 1)] ⇒ n² − 41n + 400 = 0', math: ['(n − 16)(n − 25) = 0;  n = 25 gives negative logs, so n = 16 rows', 'Top row logs: a₁₆ = 20 + 15(−1) = 5'] }], result: '16 rows, 5 logs in top row' },
          { label: 'Q20', title: 'Potato race (10 potatoes)', steps: [{ title: 'Distances: 10, 16, 22, ... (a = 10, d = 6, n = 10)', math: ['S₁₀ = 5[20 + 9(6)] = 5 × 74 = 370 m'] }], result: '370 m' }
        ],
        answer: 'Q12: 4920 | Q13: 960 | Q14: 625 | Q16: ₹160..₹40 | Q19: 16 rows, 5 logs | Q20: 370 m'
      }
    ],
    quiz: [
      { q: 'What is the 10th term of the AP: 2, 7, 12, ...?', options: ['42', '47', '52', '45'], correct: 1, explanation: 'a₁₀ = 2 + 9(5) = 47.' }
    ]
  }
];
