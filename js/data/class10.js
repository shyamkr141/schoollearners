export const class10Data = {
  id: '10',
  name: 'Class 10',
  tagline: 'Board Exam ready NCERT solutions across Maths, Science, Social Science, English & Hindi',
  accent: '#dc2626',
  soft: '#fee2e2',
  subjects: [
    {
      id: 'maths',
      name: 'Mathematics',
      book: 'NCERT Class 10 Mathematics',
      icon: '📐',
      description: 'Complete 14 rationalized NCERT chapters from Real Numbers and Quadratics to Trigonometry, Mensuration, Statistics & Probability.',
      chapters: [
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
                    {
                      title: 'Divide successively by prime factors',
                      math: [
                        '140 ÷ 2 = 70',
                        ' 70 ÷ 2 = 35',
                        ' 35 ÷ 5 = 7',
                        '  7 ÷ 7 = 1'
                      ]
                    },
                    {
                      title: 'Write in exponential prime form',
                      math: ['140 = 2 × 2 × 5 × 7 = 2² × 5 × 7']
                    }
                  ],
                  result: '140 = 2² × 5 × 7'
                },
                {
                  label: '(ii)',
                  title: 'Prime Factorisation of 156',
                  steps: [
                    {
                      title: 'Divide successively by prime factors',
                      math: [
                        '156 ÷ 2 = 78',
                        ' 78 ÷ 2 = 39',
                        ' 39 ÷ 3 = 13',
                        ' 13 ÷ 13 = 1'
                      ]
                    },
                    {
                      title: 'Write in exponential prime form',
                      math: ['156 = 2 × 2 × 3 × 13 = 2² × 3 × 13']
                    }
                  ],
                  result: '156 = 2² × 3 × 13'
                },
                {
                  label: '(iii)',
                  title: 'Prime Factorisation of 3825',
                  steps: [
                    {
                      title: 'Divide successively by prime factors',
                      math: [
                        '3825 ÷ 3  = 1275',
                        '1275 ÷ 3  = 425',
                        ' 425 ÷ 5  = 85',
                        '  85 ÷ 5  = 17',
                        '  17 ÷ 17 = 1'
                      ]
                    },
                    {
                      title: 'Write in exponential prime form',
                      math: ['3825 = 3 × 3 × 5 × 5 × 17 = 3² × 5² × 17']
                    }
                  ],
                  result: '3825 = 3² × 5² × 17'
                },
                {
                  label: '(iv)',
                  title: 'Prime Factorisation of 5005',
                  steps: [
                    {
                      title: 'Divide successively by prime factors',
                      math: [
                        '5005 ÷ 5  = 1001',
                        '1001 ÷ 7  = 143',
                        ' 143 ÷ 11 = 13',
                        '  13 ÷ 13 = 1'
                      ]
                    },
                    {
                      title: 'Write as product of primes',
                      math: ['5005 = 5 × 7 × 11 × 13']
                    }
                  ],
                  result: '5005 = 5 × 7 × 11 × 13'
                },
                {
                  label: '(v)',
                  title: 'Prime Factorisation of 7429',
                  steps: [
                    {
                      title: 'Divide successively by prime factors',
                      math: [
                        '7429 ÷ 17 = 437',
                        ' 437 ÷ 19 = 23',
                        '  23 ÷ 23 = 1'
                      ]
                    },
                    {
                      title: 'Write as product of primes',
                      math: ['7429 = 17 × 19 × 23']
                    }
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
                    {
                      title: 'Prime Factorisation',
                      math: [
                        '26 = 2¹ × 13¹',
                        '91 = 7¹ × 13¹'
                      ]
                    },
                    {
                      title: 'Find HCF and LCM',
                      math: [
                        'HCF(26, 91) = 13',
                        'LCM(26, 91) = 2 × 7 × 13 = 182'
                      ]
                    },
                    {
                      title: 'Verification: LCM × HCF = Product of numbers',
                      math: [
                        'LHS = LCM × HCF = 182 × 13 = 2366',
                        'RHS = 26 × 91 = 2366',
                        '∴ LHS = RHS (Verified)'
                      ]
                    }
                  ],
                  result: 'HCF = 13, LCM = 182 (Verified: 2366 = 2366)'
                },
                {
                  label: '(ii)',
                  title: '510 and 92',
                  steps: [
                    {
                      title: 'Prime Factorisation',
                      math: [
                        '510 = 2¹ × 3¹ × 5¹ × 17¹',
                        ' 92 = 2² × 23¹'
                      ]
                    },
                    {
                      title: 'Find HCF and LCM',
                      math: [
                        'HCF(510, 92) = 2¹ = 2',
                        'LCM(510, 92) = 2² × 3 × 5 × 17 × 23 = 23460'
                      ]
                    },
                    {
                      title: 'Verification: LCM × HCF = Product of numbers',
                      math: [
                        'LHS = LCM × HCF = 23460 × 2 = 46920',
                        'RHS = 510 × 92 = 46920',
                        '∴ LHS = RHS (Verified)'
                      ]
                    }
                  ],
                  result: 'HCF = 2, LCM = 23460 (Verified: 46920 = 46920)'
                },
                {
                  label: '(iii)',
                  title: '336 and 54',
                  steps: [
                    {
                      title: 'Prime Factorisation',
                      math: [
                        '336 = 2⁴ × 3¹ × 7¹',
                        ' 54 = 2¹ × 3³'
                      ]
                    },
                    {
                      title: 'Find HCF and LCM',
                      math: [
                        'HCF(336, 54) = 2¹ × 3¹ = 6',
                        'LCM(336, 54) = 2⁴ × 3³ × 7 = 16 × 27 × 7 = 3024'
                      ]
                    },
                    {
                      title: 'Verification: LCM × HCF = Product of numbers',
                      math: [
                        'LHS = LCM × HCF = 3024 × 6 = 18144',
                        'RHS = 336 × 54 = 18144',
                        '∴ LHS = RHS (Verified)'
                      ]
                    }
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
                    {
                      title: 'Prime Factorisation',
                      math: [
                        '12 = 2² × 3¹',
                        '15 = 3¹ × 5¹',
                        '21 = 3¹ × 7¹'
                      ]
                    },
                    {
                      title: 'Compute HCF and LCM',
                      math: [
                        'Common prime factor = 3 ⇒ HCF(12, 15, 21) = 3',
                        'LCM(12, 15, 21) = 2² × 3 × 5 × 7 = 420'
                      ]
                    }
                  ],
                  result: 'HCF = 3, LCM = 420'
                },
                {
                  label: '(ii)',
                  title: '17, 23 and 29',
                  steps: [
                    {
                      title: 'Prime Factorisation',
                      text: '17, 23, and 29 are all prime numbers with only 1 as common factor.',
                      math: [
                        '17 = 1 × 17',
                        '23 = 1 × 23',
                        '29 = 1 × 29'
                      ]
                    },
                    {
                      title: 'Compute HCF and LCM',
                      math: [
                        'HCF(17, 23, 29) = 1',
                        'LCM(17, 23, 29) = 17 × 23 × 29 = 11339'
                      ]
                    }
                  ],
                  result: 'HCF = 1, LCM = 11339'
                },
                {
                  label: '(iii)',
                  title: '8, 9 and 25',
                  steps: [
                    {
                      title: 'Prime Factorisation',
                      math: [
                        ' 8 = 2³',
                        ' 9 = 3²',
                        '25 = 5²'
                      ]
                    },
                    {
                      title: 'Compute HCF and LCM',
                      text: 'Since 8, 9, and 25 share no common prime factor, their HCF is 1.',
                      math: [
                        'HCF(8, 9, 25) = 1',
                        'LCM(8, 9, 25) = 2³ × 3² × 5² = 8 × 9 × 25 = 1800'
                      ]
                    }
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
                {
                  title: 'Given',
                  math: [
                    'First number (a) = 306',
                    'Second number (b) = 657',
                    'HCF(306, 657) = 9'
                  ]
                },
                {
                  title: 'Apply the HCF–LCM Identity',
                  math: [
                    'HCF(a, b) × LCM(a, b) = a × b',
                    '9 × LCM(306, 657) = 306 × 657'
                  ]
                },
                {
                  title: 'Solve for LCM',
                  math: [
                    'LCM(306, 657) = (306 × 657) / 9',
                    'LCM(306, 657) = 34 × 657 = 22338'
                  ]
                }
              ],
              answer: 'LCM(306, 657) = 22338'
            },
            {
              id: 'c10-m-1-ex11-q5',
              exercise: 'Exercise 1.1 • Q5',
              question: 'Check whether 6ⁿ can end with the digit 0 for any natural number n.',
              concept: 'Uniqueness of Fundamental Theorem of Arithmetic — A number ending with 0 must be divisible by 10 (= 2 × 5), so 5 must appear in its prime factorisation.',
              steps: [
                {
                  title: 'Condition to end with digit 0',
                  text: 'If any number ends with the digit 0, it must be divisible by 10. That means both 2 and 5 must be present in its prime factorisation.'
                },
                {
                  title: 'Prime factorisation of 6ⁿ',
                  math: ['6ⁿ = (2 × 3)ⁿ = 2ⁿ × 3ⁿ']
                },
                {
                  title: 'Check prime factors',
                  text: 'The only primes in the factorisation of 6ⁿ are 2 and 3. The prime factor 5 is missing.'
                },
                {
                  title: 'Conclusion by Fundamental Theorem of Arithmetic',
                  text: 'Because prime factorisation is unique, no other prime (such as 5) can divide 6ⁿ. Hence, 6ⁿ can never end with the digit 0 for any natural number n.'
                }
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
                    {
                      title: 'Factor out the common number 13',
                      math: [
                        '7 × 11 × 13 + 13 = 13 × (7 × 11 + 1)',
                        '                 = 13 × (77 + 1)',
                        '                 = 13 × 78 = 13 × 2 × 3 × 13'
                      ]
                    },
                    {
                      title: 'Reason',
                      text: 'The expression has prime factors 2, 3, and 13 (more than two factors: 1 and itself), so it is a composite number.'
                    }
                  ],
                  result: 'Composite (13 × 78)'
                },
                {
                  label: 'Part 2',
                  title: '7 × 6 × 5 × 4 × 3 × 2 × 1 + 5',
                  steps: [
                    {
                      title: 'Factor out the common number 5',
                      math: [
                        '7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 = 5 × (7 × 6 × 4 × 3 × 2 × 1 + 1)',
                        '                              = 5 × (1008 + 1)',
                        '                              = 5 × 1009'
                      ]
                    },
                    {
                      title: 'Reason',
                      text: 'Since it can be written as a product of two integers greater than 1 (5 and 1009), it has more than two factors and is therefore composite.'
                    }
                  ],
                  result: 'Composite (5 × 1009)'
                }
              ],
              conclusionLabel: 'Conclusion',
              answer: 'Both expressions factor into products of integers greater than 1 (13 × 78 and 5 × 1009), so both are composite numbers.'
            },
            {
              id: 'c10-m-1-ex11-q7',
              exercise: 'Exercise 1.1 • Q7',
              question: 'There is a circular path around a sports field. Sonia takes 18 minutes to drive one round of the field, while Ravi takes 12 minutes for the same. Suppose they both start at the same point and at the same time, and go in the same direction. After how many minutes will they meet again at the starting point?',
              concept: 'They will meet again at the starting point after the Least Common Multiple (LCM) of their round times.',
              steps: [
                {
                  title: 'Given',
                  math: [
                    'Time taken by Sonia for 1 round = 18 minutes',
                    'Time taken by Ravi for 1 round  = 12 minutes'
                  ]
                },
                {
                  title: 'Prime Factorisation of 18 and 12',
                  math: [
                    '18 = 2 × 3 × 3 = 2¹ × 3²',
                    '12 = 2 × 2 × 3 = 2² × 3¹'
                  ]
                },
                {
                  title: 'Calculate LCM(18, 12)',
                  text: 'Take the greatest power of each prime factor:',
                  math: ['LCM(18, 12) = 2² × 3² = 4 × 9 = 36']
                }
              ],
              answer: 'Sonia and Ravi will meet again at the starting point after 36 minutes.'
            },
            {
              id: 'c10-m-1-ex12-q1',
              exercise: 'Exercise 1.2 • Q1',
              question: 'Prove that √5 is irrational.',
              concept: 'Method of Contradiction + Theorem 1.2 (If a prime p divides a², then p divides a, where a is a positive integer).',
              steps: [
                {
                  title: 'Suppose the contrary',
                  text: 'Let us assume that √5 is a rational number. Then we can find integers a and b (b ≠ 0) that are coprime (their HCF is 1) such that:',
                  math: ['√5 = a / b']
                },
                {
                  title: 'Square both sides',
                  math: [
                    '5 = a² / b²',
                    'a² = 5b²   ... (Equation 1)'
                  ]
                },
                {
                  title: 'Apply Theorem 1.2 to a',
                  text: 'Since 5 divides a², 5 also divides a. So we can write a = 5c for some integer c.'
                },
                {
                  title: 'Substitute a = 5c in Equation (1)',
                  math: [
                    '(5c)² = 5b²',
                    '25c² = 5b²',
                    'b² = 5c²'
                  ]
                },
                {
                  title: 'Apply Theorem 1.2 to b',
                  text: 'This means 5 divides b², so 5 also divides b.'
                },
                {
                  title: 'Contradiction',
                  text: 'Therefore, a and b have at least 5 as a common factor. This contradicts our assumption that a and b are coprime. The contradiction arose from our wrong assumption that √5 is rational.'
                }
              ],
              conclusionLabel: 'Hence Proved',
              answer: '√5 is an irrational number. ■'
            },
            {
              id: 'c10-m-1-ex12-q2',
              exercise: 'Exercise 1.2 • Q2',
              question: 'Prove that 3 + 2√5 is irrational.',
              concept: 'Method of Contradiction — Isolate the irrational radical √5 on LHS and show RHS is rational, creating a contradiction.',
              steps: [
                {
                  title: 'Suppose the contrary',
                  text: 'Let us assume that 3 + 2√5 is rational. Then there exist coprime integers a and b (b ≠ 0) such that:',
                  math: ['3 + 2√5 = a / b']
                },
                {
                  title: 'Rearrange to isolate √5',
                  math: [
                    '2√5 = (a / b) − 3',
                    '2√5 = (a − 3b) / b',
                    ' √5 = (a − 3b) / (2b)'
                  ]
                },
                {
                  title: 'Analyse both sides',
                  text: 'Since a and b are integers (and 2b ≠ 0), (a − 3b) / (2b) is a rational number. Therefore, √5 must also be rational.'
                },
                {
                  title: 'Contradiction',
                  text: 'This contradicts the established fact that √5 is irrational. This contradiction arose because of our incorrect assumption that 3 + 2√5 is rational.'
                }
              ],
              conclusionLabel: 'Hence Proved',
              answer: '3 + 2√5 is an irrational number. ■'
            },
            {
              id: 'c10-m-1-ex12-q3',
              exercise: 'Exercise 1.2 • Q3',
              question: 'Prove that the following are irrationals: (i) 1/√2  (ii) 7√5  (iii) 6 + √2.',
              concept: 'Method of Contradiction — Assume each expression equals a/b (coprime integers, b ≠ 0) and isolate √2 or √5.',
              parts: [
                {
                  label: '(i)',
                  title: 'Prove that 1 / √2 is irrational',
                  steps: [
                    {
                      title: 'Assume 1/√2 is rational',
                      text: 'Let 1/√2 = a/b where a, b are coprime integers (a ≠ 0, b ≠ 0).',
                      math: [
                        '1 / √2 = a / b',
                        'Taking reciprocals: √2 = b / a'
                      ]
                    },
                    {
                      title: 'Contradiction',
                      text: 'Since a and b are integers, b/a is rational, which implies √2 is rational. This contradicts the fact that √2 is irrational.'
                    }
                  ],
                  result: 'Hence, 1/√2 is irrational. ■'
                },
                {
                  label: '(ii)',
                  title: 'Prove that 7√5 is irrational',
                  steps: [
                    {
                      title: 'Assume 7√5 is rational',
                      text: 'Let 7√5 = a/b where a, b are coprime integers (b ≠ 0).',
                      math: [
                        '7√5 = a / b',
                        ' √5 = a / (7b)'
                      ]
                    },
                    {
                      title: 'Contradiction',
                      text: 'Since a and b are integers, a/(7b) is rational, which implies √5 is rational. This contradicts the fact that √5 is irrational.'
                    }
                  ],
                  result: 'Hence, 7√5 is irrational. ■'
                },
                {
                  label: '(iii)',
                  title: 'Prove that 6 + √2 is irrational',
                  steps: [
                    {
                      title: 'Assume 6 + √2 is rational',
                      text: 'Let 6 + √2 = a/b where a, b are coprime integers (b ≠ 0).',
                      math: [
                        '6 + √2 = a / b',
                        '   √2 = (a / b) − 6 = (a − 6b) / b'
                      ]
                    },
                    {
                      title: 'Contradiction',
                      text: 'Since a and b are integers, (a − 6b)/b is rational, which implies √2 is rational. This contradicts the fact that √2 is irrational.'
                    }
                  ],
                  result: 'Hence, 6 + √2 is irrational. ■'
                }
              ],
              conclusionLabel: 'Hence Proved',
              answer: 'All three — (i) 1/√2, (ii) 7√5, and (iii) 6 + √2 — are irrational numbers. ■'
            }
          ],
          quiz: [
            {
              q: 'If HCF(306, 657) = 9, what is LCM(306, 657)?',
              options: ['22338', '11169', '20104', '24560'],
              correct: 0,
              explanation: 'LCM = (306 × 657) / 9 = 34 × 657 = 22338.'
            },
            {
              q: 'For any natural number n, 6ⁿ always ends with which digit?',
              options: ['0', '2', '6', '8'],
              correct: 2,
              explanation: '6¹ = 6, 6² = 36, 6³ = 216 — any natural power of 6 ends with 6, never 0.'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Polynomials',
          summary: 'Geometrical meaning of zeroes of a polynomial, and relationship between zeroes and coefficients of quadratic & cubic polynomials.',
          formulas: [
            'For ax² + bx + c: Sum of zeroes (α + β) = −b/a',
            'Product of zeroes (αβ) = c/a',
            'Quadratic polynomial with zeroes α, β: k[x² − (α + β)x + αβ]'
          ],
          questions: [
            {
              id: 'c10-m-2-q1',
              exercise: 'Exercise 2.2 • Q1(i)',
              question: 'Find the zeroes of the quadratic polynomial x² − 2x − 8 and verify the relationship between the zeroes and the coefficients.',
              steps: [
                'Factorise: x² − 4x + 2x − 8 = x(x − 4) + 2(x − 4) = (x − 4)(x + 2).',
                'Zeroes are α = 4 and β = −2.',
                'Sum = 4 + (−2) = 2 = −(−2)/1 = −b/a.',
                'Product = 4 × (−2) = −8 = (−8)/1 = c/a. Verified.'
              ],
              answer: 'Zeroes are 4 and −2; sum and product relations verified.'
            }
          ],
          quiz: [
            {
              q: 'If the sum and product of zeroes of a quadratic polynomial are 3 and −10, what is the polynomial?',
              options: ['x² + 3x − 10', 'x² − 3x − 10', 'x² − 3x + 10', 'x² + 10x − 3'],
              correct: 1,
              explanation: 'Using x² − (sum)x + product gives x² − 3x − 10.'
            }
          ]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Pair of Linear Equations in Two Variables',
          summary: 'Graphical method of solution, consistency conditions, and algebraic methods (substitution and elimination).',
          formulas: [
            'Intersecting lines (Unique solution): a₁/a₂ ≠ b₁/b₂',
            'Coincident lines (Infinitely many solutions): a₁/a₂ = b₁/b₂ = c₁/c₂',
            'Parallel lines (No solution): a₁/a₂ = b₁/b₂ ≠ c₁/c₂'
          ],
          questions: [
            {
              id: 'c10-m-3-q1',
              exercise: 'Exercise 3.2 • Q1(i)',
              question: 'Solve the pair of linear equations by substitution: x + y = 14 and x − y = 4.',
              steps: [
                'From the second equation: x = y + 4.',
                'Substitute x = y + 4 into the first equation: (y + 4) + y = 14.',
                '2y + 4 = 14 ⇒ 2y = 10 ⇒ y = 5.',
                'Substitute y = 5 back: x = 5 + 4 = 9.'
              ],
              answer: 'x = 9, y = 5'
            }
          ],
          quiz: [
            {
              q: 'If a₁/a₂ = b₁/b₂ ≠ c₁/c₂, the pair of linear equations has:',
              options: ['Unique solution', 'Two solutions', 'Infinitely many solutions', 'No solution'],
              correct: 3,
              explanation: 'The lines are parallel and never intersect, so there is no solution.'
            }
          ]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Quadratic Equations',
          summary: 'Standard form ax² + bx + c = 0, factorisation, quadratic formula, and nature of roots via discriminant.',
          formulas: [
            'Quadratic Formula: x = [−b ± √(b² − 4ac)] / (2a)',
            'Discriminant D = b² − 4ac',
            'D > 0: two distinct real roots | D = 0: two equal real roots | D < 0: no real roots'
          ],
          questions: [
            {
              id: 'c10-m-4-q1',
              exercise: 'Exercise 4.2 • Q1(iii)',
              question: 'Find the roots of √2x² + 7x + 5√2 = 0 by factorisation.',
              steps: [
                'Product = √2 × 5√2 = 10; split 7x into 5x + 2x.',
                '√2x² + 2x + 5x + 5√2 = 0 ⇒ √2x(x + √2) + 5(x + √2) = 0.',
                '(x + √2)(√2x + 5) = 0 ⇒ x = −√2 or x = −5/√2.'
              ],
              answer: 'x = −√2, −5/√2'
            },
            {
              id: 'c10-m-4-q2',
              exercise: 'Exercise 4.3 • Q2(i)',
              question: 'Find the value of k for 2x² + kx + 3 = 0 so that it has two equal real roots.',
              steps: [
                'Set Discriminant D = b² − 4ac = 0: k² − 4(2)(3) = 0.',
                'k² = 24 ⇒ k = ±2√6.'
              ],
              answer: 'k = ±2√6'
            }
          ],
          quiz: [
            {
              q: 'What is the nature of roots of x² − 4x + 4 = 0?',
              options: ['Two distinct real roots', 'Two equal real roots', 'No real roots', 'Complex roots'],
              correct: 1,
              explanation: 'D = (−4)² − 4(1)(4) = 0, so the roots are real and equal.'
            }
          ]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Arithmetic Progressions',
          summary: 'Definition of AP, nth term formula, and sum of first n terms of an Arithmetic Progression.',
          formulas: [
            'nth term: aₙ = a + (n − 1)d',
            'Sum of n terms: Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)',
            'Common difference: d = aₖ₊₁ − aₖ'
          ],
          questions: [
            {
              id: 'c10-m-5-q1',
              exercise: 'Exercise 5.2 • Q4',
              question: 'Which term of the AP: 3, 8, 13, 18, ... is 78?',
              steps: [
                'Here a = 3, d = 8 − 3 = 5, and aₙ = 78.',
                'Use aₙ = a + (n − 1)d: 78 = 3 + (n − 1)(5).',
                '75 = 5(n − 1) ⇒ n − 1 = 15 ⇒ n = 16.'
              ],
              answer: '16th term is 78.'
            }
          ],
          quiz: [
            {
              q: 'What is the 10th term of the AP: 2, 7, 12, ...?',
              options: ['42', '47', '52', '45'],
              correct: 1,
              explanation: 'a₁₀ = 2 + (10 − 1)(5) = 2 + 45 = 47.'
            }
          ]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Triangles',
          summary: 'Similar figures, Basic Proportionality Theorem (Thales Theorem) and its converse, and criteria for similarity of triangles (AAA, SAS, SSS).',
          formulas: [
            'BPT (Thales Theorem): If DE ∥ BC in ΔABC, then AD/DB = AE/EC',
            'Similarity criteria: AAA (AA), SAS, SSS'
          ],
          questions: [
            {
              id: 'c10-m-6-q1',
              exercise: 'Exercise 6.2 • Q1(i)',
              question: 'In ΔABC, DE ∥ BC. If AD = 1.5 cm, DB = 3 cm, and AE = 1 cm, find EC.',
              steps: [
                'Since DE ∥ BC, by Basic Proportionality Theorem: AD / DB = AE / EC.',
                '1.5 / 3 = 1 / EC ⇒ 1 / 2 = 1 / EC.',
                'Cross-multiply: EC = 2 cm.'
              ],
              answer: 'EC = 2 cm'
            }
          ],
          quiz: [
            {
              q: 'Two triangles are similar if their corresponding angles are equal and corresponding sides are:',
              options: ['Equal', 'In the same ratio', 'Parallel', 'Perpendicular'],
              correct: 1,
              explanation: 'Similarity requires equal corresponding angles and proportional corresponding sides.'
            }
          ]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Coordinate Geometry',
          summary: 'Distance formula between two points in the Cartesian plane and section formula (including midpoint formula).',
          formulas: [
            'Distance between (x₁, y₁) and (x₂, y₂): d = √[(x₂ − x₁)² + (y₂ − y₁)²]',
            'Section formula (ratio m₁ : m₂): x = (m₁x₂ + m₂x₁)/(m₁ + m₂), y = (m₁y₂ + m₂y₁)/(m₁ + m₂)',
            'Midpoint: ((x₁ + x₂)/2, (y₁ + y₂)/2)'
          ],
          questions: [
            {
              id: 'c10-m-7-q1',
              exercise: 'Exercise 7.1 • Q1(i)',
              question: 'Find the distance between the points (2, 3) and (4, 1).',
              steps: [
                'Use Distance Formula: d = √[(x₂ − x₁)² + (y₂ − y₁)²].',
                'd = √[(4 − 2)² + (1 − 3)²] = √[2² + (−2)²] = √(4 + 4) = √8 = 2√2 units.'
              ],
              answer: '2√2 units'
            }
          ],
          quiz: [
            {
              q: 'What is the distance of point P(3, 4) from the origin (0, 0)?',
              options: ['7', '5', '1', '25'],
              correct: 1,
              explanation: '√(3² + 4²) = √(9 + 16) = √25 = 5.'
            }
          ]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'Introduction to Trigonometry',
          summary: 'Trigonometric ratios of an acute angle, trigonometric values for 0°, 30°, 45°, 60°, 90°, and fundamental identities.',
          formulas: [
            'sin θ = Opposite/Hypotenuse | cos θ = Adjacent/Hypotenuse | tan θ = Opposite/Adjacent',
            'sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ'
          ],
          questions: [
            {
              id: 'c10-m-8-q1',
              exercise: 'Exercise 8.1 • Q1',
              question: 'In ΔABC, right-angled at B, AB = 24 cm, BC = 7 cm. Determine sin A and cos A.',
              steps: [
                'By Pythagoras Theorem: AC = √(24² + 7²) = √625 = 25 cm.',
                'sin A = BC/AC = 7/25; cos A = AB/AC = 24/25.'
              ],
              answer: 'sin A = 7/25, cos A = 24/25'
            }
          ],
          quiz: [
            {
              q: 'What is the value of 9 sec²A − 9 tan²A?',
              options: ['1', '9', '8', '0'],
              correct: 1,
              explanation: '9(sec²A − tan²A) = 9(1) = 9.'
            }
          ]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'Some Applications of Trigonometry',
          summary: 'Heights and distances using line of sight, angle of elevation, and angle of depression.',
          formulas: [
            'Angle of elevation: Measured upwards from horizontal line of sight',
            'Angle of depression: Measured downwards from horizontal line of sight',
            'tan 30° = 1/√3, tan 45° = 1, tan 60° = √3'
          ],
          questions: [
            {
              id: 'c10-m-9-q1',
              exercise: 'Exercise 9.1 • Q1',
              question: 'A circus artist is climbing a 20 m long rope, tied from the top of a vertical pole to the ground. Find the height of the pole if the angle made by the rope with the ground is 30°.',
              steps: [
                'Let AB be the vertical pole and AC = 20 m be the rope with ∠ACB = 30°.',
                'sin 30° = AB / AC ⇒ 1/2 = AB / 20.',
                'AB = 20 / 2 = 10 m.'
              ],
              answer: 'Height of the pole = 10 m'
            }
          ],
          quiz: [
            {
              q: 'If the shadow of a tower equals its height, the Sun’s angle of elevation is:',
              options: ['30°', '45°', '60°', '90°'],
              correct: 1,
              explanation: 'tan θ = height / shadow = 1 ⇒ θ = 45°.'
            }
          ]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'Circles',
          summary: 'Tangent to a circle, perpendicularity of radius to tangent at point of contact, and equal lengths of tangents from an external point.',
          formulas: [
            'Theorem 10.1: Tangent at any point is perpendicular to the radius through the point of contact',
            'Theorem 10.2: Lengths of tangents drawn from an external point to a circle are equal'
          ],
          questions: [
            {
              id: 'c10-m-10-q1',
              exercise: 'Exercise 10.2 • Q1',
              question: 'From a point Q, the length of the tangent to a circle is 24 cm and the distance of Q from the centre is 25 cm. Find the radius.',
              steps: [
                'Tangent PT is perpendicular to radius OT at T, forming right ΔOTQ.',
                'By Pythagoras theorem: OQ² = OT² + TQ² ⇒ 25² = r² + 24².',
                'r² = 625 − 576 = 49 ⇒ r = 7 cm.'
              ],
              answer: 'Radius = 7 cm'
            }
          ],
          quiz: [
            {
              q: 'How many tangents can a circle have?',
              options: ['1', '2', '4', 'Infinitely many'],
              correct: 3,
              explanation: 'A circle has infinitely many points on its circumference, so infinitely many tangents can be drawn.'
            }
          ]
        },
        {
          id: 'ch11',
          number: 11,
          title: 'Areas Related to Circles',
          summary: 'Perimeter and area of a sector and segment of a circle.',
          formulas: [
            'Length of arc of sector (angle θ) = (θ/360°) × 2πr',
            'Area of sector = (θ/360°) × πr²',
            'Area of segment = Area of sector − Area of corresponding triangle'
          ],
          questions: [
            {
              id: 'c10-m-11-q1',
              exercise: 'Exercise 11.1 • Q1',
              question: 'Find the area of a sector of a circle with radius 6 cm if angle of the sector is 60°.',
              steps: [
                'Given r = 6 cm, θ = 60°.',
                'Area of sector = (θ/360°) × πr² = (60/360) × (22/7) × 6 × 6.',
                '= (1/6) × (22/7) × 36 = (22 × 6)/7 = 132/7 cm².'
              ],
              answer: '132/7 cm²'
            }
          ],
          quiz: [
            {
              q: 'Area of a quadrant of a circle of radius r is:',
              options: ['πr²/2', 'πr²/4', '2πr', 'πr²'],
              correct: 1,
              explanation: 'A quadrant has central angle 90°, so (90/360)πr² = πr²/4.'
            }
          ]
        },
        {
          id: 'ch12',
          number: 12,
          title: 'Surface Areas and Volumes',
          summary: 'Surface area and volume of combinations of solids (cubes, cuboids, cylinders, cones, spheres, and hemispheres).',
          formulas: [
            'Cone: CSA = πrl, Volume = (1/3)πr²h',
            'Cylinder: CSA = 2πrh, Volume = πr²h',
            'Sphere: SA = 4πr², Volume = (4/3)πr³ | Hemisphere CSA = 2πr²'
          ],
          questions: [
            {
              id: 'c10-m-12-q1',
              exercise: 'Exercise 12.1 • Q1',
              question: '2 cubes each of volume 64 cm³ are joined end to end. Find the surface area of the resulting cuboid.',
              steps: [
                'Volume of one cube = a³ = 64 ⇒ side a = 4 cm.',
                'Joining two cubes end to end gives a cuboid with l = 8 cm, b = 4 cm, h = 4 cm.',
                'Total Surface Area = 2(lb + bh + hl) = 2(32 + 16 + 32) = 2(80) = 160 cm².'
              ],
              answer: '160 cm²'
            }
          ],
          quiz: [
            {
              q: 'A solid toy is a hemisphere surmounted by a cone of same radius r. Total surface area of the toy (using slant height l) is:',
              options: ['2πr² + πrl', '3πr² + πrl', '4πr² + πrl', '2πr² + πr²h'],
              correct: 0,
              explanation: 'The flat circular bases are hidden inside, leaving CSA of hemisphere (2πr²) + CSA of cone (πrl).'
            }
          ]
        },
        {
          id: 'ch13',
          number: 13,
          title: 'Statistics',
          summary: 'Mean, median, and mode of grouped data using direct, assumed mean, and cumulative frequency formulas.',
          formulas: [
            'Mean (Direct) = Σ(fᵢxᵢ) / Σfᵢ',
            'Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h',
            'Median = l + [(n/2 − cf) / f] × h',
            'Empirical relation: 3 Median = Mode + 2 Mean'
          ],
          questions: [
            {
              id: 'c10-m-13-q1',
              exercise: 'Exercise 13.1 • Concept Practice',
              question: 'Find the median if Mode = 24 and Mean = 18 using the empirical relationship.',
              steps: [
                'Empirical formula: 3 Median = Mode + 2 Mean.',
                '3 Median = 24 + 2(18) = 24 + 36 = 60.',
                'Median = 60 / 3 = 20.'
              ],
              answer: 'Median = 20'
            }
          ],
          quiz: [
            {
              q: 'Which measure of central tendency is given by the modal class formula?',
              options: ['Mean', 'Median', 'Mode', 'Range'],
              correct: 2,
              explanation: 'The modal class is the class interval with the maximum frequency, used to compute Mode.'
            }
          ]
        },
        {
          id: 'ch14',
          number: 14,
          title: 'Probability',
          summary: 'Theoretical (classical) probability of an event, complementary events, sure and impossible events, coins, dice, and playing cards.',
          formulas: [
            'P(E) = Number of outcomes favourable to E / Total possible outcomes',
            '0 ≤ P(E) ≤ 1',
            'P(E) + P(not E) = 1'
          ],
          questions: [
            {
              id: 'c10-m-14-q1',
              exercise: 'Exercise 14.1 • Q5',
              question: 'If P(E) = 0.05, what is the probability of "not E"?',
              steps: [
                'We know P(E) + P(not E) = 1.',
                'P(not E) = 1 − P(E) = 1 − 0.05 = 0.95.'
              ],
              answer: '0.95'
            }
          ],
          quiz: [
            {
              q: 'A single die is thrown once. What is the probability of getting a prime number?',
              options: ['1/6', '1/3', '1/2', '2/3'],
              correct: 2,
              explanation: 'Primes on a die are {2, 3, 5} (3 outcomes out of 6), so P = 3/6 = 1/2.'
            }
          ]
        }
      ]
    },
    {
      id: 'science',
      name: 'Science',
      book: 'NCERT Class 10 Science (13 Chapters)',
      icon: '🔬',
      description: 'Complete 13 rationalized chapters covering Chemistry, Biology, Physics, and Our Environment.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Chemical Reactions and Equations',
          summary: 'Balancing chemical equations, combination, decomposition, displacement, double displacement, redox reactions, corrosion, and rancidity.',
          formulas: ['Law of Conservation of Mass: Atoms on LHS = Atoms on RHS', '3Fe + 4H₂O → Fe₃O₄ + 4H₂'],
          questions: [
            {
              id: 'c10-s-1-q1',
              exercise: 'NCERT Intext • Q1',
              question: 'Why should a magnesium ribbon be cleaned before burning in air?',
              steps: [
                'Magnesium reacts slowly with oxygen to form a layer of basic magnesium oxide on its surface.',
                'Cleaning with sandpaper removes this oxide layer so it burns cleanly in air.'
              ],
              answer: 'To remove the protective magnesium oxide layer on its surface.'
            }
          ],
          quiz: [{ q: 'Heating FeSO₄ crystals produces Fe₂O₃, SO₂, and SO₃. This reaction is:', options: ['Combination', 'Thermal Decomposition', 'Displacement', 'Neutralisation'], correct: 1, explanation: 'One reactant breaks into three products upon heating.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Acids, Bases and Salts',
          summary: 'Chemical properties of acids & bases, pH scale, universal indicator, and preparation/uses of NaOH, bleaching powder, baking soda, washing soda, and Plaster of Paris.',
          formulas: ['pH < 7: Acidic | pH = 7: Neutral | pH > 7: Basic', 'Plaster of Paris: CaSO₄·½H₂O'],
          questions: [
            {
              id: 'c10-s-2-q1',
              exercise: 'NCERT Exercise • Q11',
              question: 'Why does dry HCl gas not change the colour of dry litmus paper?',
              steps: [
                'Acids show acidic properties only when they dissociate into H⁺ (or H₃O⁺) ions in the presence of water.',
                'Dry HCl gas has no water to produce H⁺ ions, so dry litmus does not change colour.'
              ],
              answer: 'Dry HCl gas does not release H⁺ ions in the absence of water.'
            }
          ],
          quiz: [{ q: 'What is the chemical formula of Baking Soda?', options: ['Na₂CO₃', 'NaHCO₃', 'CaOCl₂', 'NaOH'], correct: 1, explanation: 'Baking soda is sodium hydrogencarbonate (NaHCO₃).' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Metals and Non-metals',
          summary: 'Physical & chemical properties of metals and non-metals, reactivity series, ionic bonding, metallurgy, and prevention of corrosion.',
          formulas: ['Amphoteric oxides react with both acids & bases (Al₂O₃, ZnO)', 'Thermit reaction: Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + Heat'],
          questions: [
            {
              id: 'c10-s-3-q1',
              exercise: 'NCERT Intext • Q2',
              question: 'Why is sodium kept immersed in kerosene oil?',
              steps: [
                'Sodium is an alkali metal that reacts vigorously with oxygen and moisture in air and can catch fire.',
                'Kerosene prevents contact with air and moisture.'
              ],
              answer: 'Because sodium is highly reactive and catches fire on exposure to air and moisture.'
            }
          ],
          quiz: [{ q: 'Which metal is liquid at room temperature?', options: ['Sodium', 'Mercury', 'Iron', 'Aluminium'], correct: 1, explanation: 'Mercury is the only metal that is liquid at room temperature.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Carbon and its Compounds',
          summary: 'Covalent bonding, versatile nature of carbon, homologous series, nomenclature, ethanol, ethanoic acid, and soaps/detergents.',
          formulas: ['Alkanes: CₙH₂ₙ₊₂ | Alkenes: CₙH₂ₙ | Alkynes: CₙH₂ₙ₋₂', 'Esterification: CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O'],
          questions: [
            {
              id: 'c10-s-4-q1',
              exercise: 'NCERT Intext • Q2',
              question: 'What are the two properties of carbon which lead to the huge number of carbon compounds we see around us?',
              steps: [
                '1. Catenation: Carbon can form strong covalent bonds with other carbon atoms to create long chains, branches, and rings.',
                '2. Tetravalency: Carbon has valency 4, allowing it to bond with four other atoms (C, H, O, N, S, halogens).'
              ],
              answer: 'Catenation and Tetravalency.'
            }
          ],
          quiz: [{ q: 'Which functional group is present in ethanoic acid?', options: ['−OH', '−CHO', '−COOH', '−CO−'], correct: 2, explanation: 'Ethanoic acid contains the carboxylic acid group (−COOH).' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Life Processes',
          summary: 'Nutrition, respiration, human heart & double circulation, transportation in plants (xylem & phloem), and excretion via nephrons.',
          formulas: ['Aerobic: Glucose → CO₂ + H₂O + Energy (38 ATP)', 'Normal Blood Pressure: 120/80 mm Hg'],
          questions: [
            {
              id: 'c10-s-5-q1',
              exercise: 'NCERT Exercise • Q11',
              question: 'Describe double circulation of blood in human beings. Why is it necessary?',
              steps: [
                'Blood passes through the heart twice per complete body cycle (pulmonary + systemic circulation).',
                'This separates oxygenated and deoxygenated blood, providing efficient oxygen delivery for warm-blooded humans.'
              ],
              answer: 'Double circulation separates oxygenated and deoxygenated blood for high energy efficiency.'
            }
          ],
          quiz: [{ q: 'Basic filtration unit of the kidney is:', options: ['Neuron', 'Nephron', 'Alveolus', 'Villus'], correct: 1, explanation: 'Nephrons filter urea and excess water from blood.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Control and Coordination',
          summary: 'Neurons, reflex arc, human brain parts, plant movements & phytohormones, and endocrine glands & hormones.',
          formulas: ['Auxin: Cell elongation | Gibberellins: Stem growth | Abscisic acid: Growth inhibitor', 'Insulin regulates blood sugar level'],
          questions: [
            {
              id: 'c10-s-6-q1',
              exercise: 'NCERT Intext • Q1',
              question: 'What is the difference between a reflex action and walking?',
              steps: [
                'Reflex action is an automatic, rapid, involuntary response controlled by the spinal cord (e.g., pulling hand away from a hot object).',
                'Walking is a voluntary action controlled consciously by the brain (cerebellum and motor cortex).'
              ],
              answer: 'Reflex action is involuntary and spinal-cord driven, whereas walking is voluntary and brain-controlled.'
            }
          ],
          quiz: [{ q: 'Which part of the brain maintains posture and balance?', options: ['Medulla', 'Cerebellum', 'Pons', 'Hypothalamus'], correct: 1, explanation: 'The cerebellum in the hindbrain coordinates posture, balance, and precision of voluntary actions.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'How do Organisms Reproduce?',
          summary: 'Asexual reproduction (fission, budding, spore formation, vegetative propagation), sexual reproduction in flowering plants, and human reproductive health.',
          formulas: ['Binary fission: Amoeba | Multiple fission: Plasmodium | Budding: Hydra & Yeast'],
          questions: [
            {
              id: 'c10-s-7-q1',
              exercise: 'NCERT Intext • Q1',
              question: 'What is the importance of DNA copying in reproduction?',
              steps: [
                'DNA carries genetic information needed to build body designs and traits.',
                'Copying DNA ensures offspring inherit the basic body design of the parent species while introducing slight variations useful for evolution.'
              ],
              answer: 'DNA copying transmits hereditary traits to offspring and introduces variations.'
            }
          ],
          quiz: [{ q: 'Where does fertilisation normally occur in human females?', options: ['Ovary', 'Uterus', 'Oviduct (Fallopian tube)', 'Cervix'], correct: 2, explanation: 'The egg is fertilised by a sperm in the oviduct (fallopian tube).' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'Heredity',
          summary: 'Mendel’s laws of inheritance, monohybrid and dihybrid crosses, dominant vs recessive traits, and sex determination in humans.',
          formulas: ['Monohybrid Phenotypic Ratio = 3:1 | Genotypic Ratio = 1:2:1', 'Dihybrid Ratio = 9:3:3:1', 'Human Sex Chromosomes: XX (Female), XY (Male)'],
          questions: [
            {
              id: 'c10-s-8-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'A Mendelian experiment consisted of breeding tall pea plants bearing violet flowers with short pea plants bearing white flowers. All progeny had violet flowers, but almost half were short. Suggest the genetic make-up of the tall parent.',
              steps: [
                'All progeny had violet flowers ⇒ tall parent is homozygous dominant for flower colour (WW).',
                'Half of the progeny were short (tt) ⇒ tall parent must carry a recessive allele (Tt).',
                'Therefore, the genotype of the tall parent is TtWW.'
              ],
              answer: 'TtWW'
            }
          ],
          quiz: [{ q: 'Who determines the biological sex of a human child?', options: ['Mother’s X chromosome', 'Father’s X or Y chromosome', 'Both equally', 'Environmental temperature'], correct: 1, explanation: 'The mother always contributes X; the father contributes either X (girl) or Y (boy).' }]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'Light – Reflection and Refraction',
          summary: 'Spherical mirrors (concave & convex), mirror formula, magnification, refraction, Snell’s law, spherical lenses, and power of a lens.',
          formulas: [
            'Mirror Formula: 1/f = 1/v + 1/u',
            'Lens Formula: 1/f = 1/v − 1/u',
            'Power of lens P = 1/f (in metres), SI unit: Dioptre (D)'
          ],
          questions: [
            {
              id: 'c10-s-9-q1',
              exercise: 'NCERT Intext • Q2',
              question: 'The radius of curvature of a spherical mirror is 20 cm. What is its focal length?',
              steps: [
                'Focal length f = R / 2.',
                'f = 20 cm / 2 = 10 cm.'
              ],
              answer: '10 cm'
            }
          ],
          quiz: [{ q: 'Which mirror is used as a rear-view mirror in vehicles?', options: ['Concave mirror', 'Plane mirror', 'Convex mirror', 'Parabolic mirror'], correct: 2, explanation: 'A convex mirror gives an erect, diminished image with a wide field of view.' }]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'The Human Eye and the Colourful World',
          summary: 'Structure & power of accommodation of the human eye, myopia, hypermetropia, presbyopia, prism dispersion, atmospheric refraction, and scattering of light.',
          formulas: ['Near point of normal eye = 25 cm | Far point = Infinity', 'Myopia corrected by Concave lens | Hypermetropia corrected by Convex lens'],
          questions: [
            {
              id: 'c10-s-10-q1',
              exercise: 'NCERT Exercise • Q12',
              question: 'Why does the sky appear dark instead of blue to an astronaut?',
              steps: [
                'In space, there is no atmosphere containing air molecules or dust particles.',
                'Without an atmosphere, sunlight is not scattered, so the sky appears dark/black to an astronaut.'
              ],
              answer: 'Because there is no atmosphere in space to scatter sunlight.'
            }
          ],
          quiz: [{ q: 'Twinkling of stars is caused by:', options: ['Dispersion', 'Atmospheric refraction', 'Total internal reflection', 'Scattering'], correct: 1, explanation: 'Continuously changing refractive index of Earth’s atmosphere bends starlight.' }]
        },
        {
          id: 'ch11',
          number: 11,
          title: 'Electricity',
          summary: 'Current, voltage, Ohm’s Law, resistance & resistivity, series & parallel circuits, Joule’s law of heating, and electric power.',
          formulas: [
            'Ohm’s Law: V = I × R',
            'Series: Rₛ = R₁ + R₂ + ... | Parallel: 1/Rₚ = 1/R₁ + 1/R₂ + ...',
            'Power P = VI = I²R = V²/R | 1 kWh = 3.6 × 10⁶ J'
          ],
          questions: [
            {
              id: 'c10-s-11-q1',
              exercise: 'NCERT Intext • Q2',
              question: 'How much work is done in moving a charge of 2 C across two points having a potential difference of 12 V?',
              steps: ['W = V × Q = 12 V × 2 C = 24 J.'],
              answer: '24 Joules (24 J)'
            }
          ],
          quiz: [{ q: 'Commercial unit of electrical energy is:', options: ['Watt', 'Joule', 'Kilowatt-hour (kWh)', 'Ampere'], correct: 2, explanation: '1 commercial unit = 1 kWh = 3.6 × 10⁶ J.' }]
        },
        {
          id: 'ch12',
          number: 12,
          title: 'Magnetic Effects of Electric Current',
          summary: 'Magnetic field lines, Right-Hand Thumb Rule, solenoid, Fleming’s Left-Hand Rule, and domestic electric circuits (live, neutral, earth wire, fuse).',
          formulas: ['Right-Hand Thumb Rule gives magnetic field direction around a straight conductor', 'Domestic AC supply in India: 220 V, 50 Hz'],
          questions: [
            {
              id: 'c10-s-12-q1',
              exercise: 'NCERT Intext • Q1',
              question: 'Why don’t two magnetic field lines intersect each other?',
              steps: [
                'At any point, a compass needle points in the direction of the magnetic field.',
                'If two field lines intersected, the compass needle would have to point in two directions at once, which is impossible.'
              ],
              answer: 'Because if they intersected, there would be two directions of magnetic field at one point, which is impossible.'
            }
          ],
          quiz: [{ q: 'Safety device used to protect circuits from overloading and short-circuiting is:', options: ['Voltmeter', 'Electric fuse', 'Rheostat', 'Galvanometer'], correct: 1, explanation: 'A fuse wire melts and breaks the circuit when excessive current flows.' }]
        },
        {
          id: 'ch13',
          number: 13,
          title: 'Our Environment',
          summary: 'Ecosystem components, food chains & food webs, 10% energy transfer law, biological magnification, ozone layer depletion, and waste management.',
          formulas: ['10% Law (Lindeman): Only 10% of energy passes to the next trophic level', 'CFCs deplete stratospheric ozone (O₃)'],
          questions: [
            {
              id: 'c10-s-13-q1',
              exercise: 'NCERT Exercise • Q7',
              question: 'What is biological magnification? Will the levels of this magnification be different at different levels of the ecosystem?',
              steps: [
                'Non-biodegradable toxic chemicals (like pesticides/DDT) enter the food chain from soil/water and accumulate progressively at each higher trophic level.',
                'Yes, concentration increases at each successive level and is highest in top consumers like humans.'
              ],
              answer: 'Progressive increase in concentration of non-biodegradable toxins up a food chain; yes, it is highest at top trophic levels.'
            }
          ],
          quiz: [{ q: 'If producers have 10,000 J of energy, how much reaches the secondary consumer (3rd trophic level)?', options: ['1000 J', '100 J', '10 J', '1 J'], correct: 1, explanation: 'Producer (10,000 J) → Primary consumer (1,000 J) → Secondary consumer (100 J).' }]
        }
      ]
    },
    {
      id: 'history',
      name: 'History',
      book: 'India and the Contemporary World - II (5 Chapters)',
      icon: '🏛️',
      description: 'NCERT Class 10 History: Nationalism in Europe, Nationalism in India, Global World, Industrialisation & Print Culture.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The Rise of Nationalism in Europe',
          summary: 'Napoleonic Code (1804), Treaty of Vienna (1815), Mazzini, and Unification of Germany & Italy.',
          formulas: ['1804: Civil Code (Napoleonic Code)', '1871: Unification of Germany under Bismarck'],
          questions: [{ id: 'c10-his-1-q1', exercise: 'NCERT Exercise • Q1(a)', question: 'Write a note on Giuseppe Mazzini.', steps: ['Born in Genoa (1805), Mazzini founded Young Italy and Young Europe to fight for a unified Italian republic.'], answer: 'Italian revolutionary who founded Young Italy and Young Europe.' }],
          quiz: [{ q: 'Who hosted the Congress of Vienna (1815)?', options: ['Bismarck', 'Duke Metternich', 'Mazzini', 'Garibaldi'], correct: 1, explanation: 'Austrian Chancellor Duke Metternich hosted the Congress of Vienna.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Nationalism in India',
          summary: 'First World War impact, Satyagraha, Rowlatt Act, Jallianwala Bagh, Non-Cooperation Movement, and Civil Disobedience (Dandi March).',
          formulas: ['1919: Rowlatt Act & Jallianwala Bagh', '12 March 1930: Dandi Salt March started'],
          questions: [{ id: 'c10-his-2-q1', exercise: 'NCERT Exercise • Q1(b)', question: 'Why were Indians outraged by the Rowlatt Act?', steps: ['It gave the British government enormous powers to repress political activities and detain political prisoners without trial for two years.'], answer: 'Because it allowed detention of political prisoners without trial for up to two years.' }],
          quiz: [{ q: 'In which year was the Non-Cooperation Movement launched?', options: ['1915', '1920–21', '1930', '1942'], correct: 1, explanation: 'Adopted at the Nagpur Congress session (Dec 1920) and launched in Jan 1921.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'The Making of a Global World',
          summary: 'Pre-modern Silk Routes, global exchange of food & disease, and interconnected trade.',
          formulas: ['Silk Routes connected Asia with Europe and Northern Africa'],
          questions: [{ id: 'c10-his-3-q1', exercise: 'NCERT Exercise • Q1', question: 'Give two examples of different types of global exchanges which took place before the 17th century.', steps: ['1. Asian silk, spices, and textiles traded via Silk Routes for European gold and silver.', '2. Food crops like potatoes, tomatoes, and maize spread from the Americas to Europe and Asia.'], answer: 'Silk/spices traded for precious metals, and American crops spread across Asia & Europe.' }],
          quiz: [{ q: 'Which routes linked Asia with Europe and North Africa before modern times?', options: ['Spice Canal', 'Silk Routes', 'Grand Trunk Road', 'Cape Route'], correct: 1, explanation: 'The Silk Routes carried silk, spices, pottery, and cultural exchange.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'The Age of Industrialisation',
          summary: 'Proto-industrialisation, coming up of factories, hand labour vs steam power, weavers in India, and advertisements.',
          formulas: ['Proto-industrialisation: Production for international market before factories', 'Spinning Jenny invented by James Hargreaves (1764)'],
          questions: [{ id: 'c10-his-4-q1', exercise: 'NCERT Exercise • Q1(b)', question: 'Why did some industrialists in nineteenth-century Europe prefer hand labour over machines?', steps: ['Human labour was plentiful and cheap, seasonal demand varied, and intricate designs could only be produced by skilled hands.'], answer: 'Cheap abundant labour, seasonal demand, and intricate handcrafted designs.' }],
          quiz: [{ q: 'Who invented the Spinning Jenny?', options: ['James Watt', 'James Hargreaves', 'Richard Arkwright', 'Matthew Boulton'], correct: 1, explanation: 'James Hargreaves devised the Spinning Jenny in 1764.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Print Culture and the Modern World',
          summary: 'Print in China & Japan, Gutenberg’s printing press, Print Revolution, and rise of print & reform in India.',
          formulas: ['Johann Gutenberg developed the movable-type printing press in 1430s', 'Vernacular Press Act passed in 1878'],
          questions: [{ id: 'c10-his-5-q1', exercise: 'NCERT Exercise • Q1(a)', question: 'Why did Martin Luther welcome print and speak out in praise of it?', steps: ['Luther’s Ninety-Five Theses were reproduced rapidly and read widely, triggering the Protestant Reformation.'], answer: 'Print spread his reform ideas rapidly across Europe, leading him to call printing "the ultimate gift of God".' }],
          quiz: [{ q: 'Who wrote "Gulamgiri" in 1871 against caste injustice?', options: ['Raja Rammohun Roy', 'Jyotiba Phule', 'B.R. Ambedkar', 'Bal Gangadhar Tilak'], correct: 1, explanation: 'Jyotiba Phule wrote Gulamgiri.' }]
        }
      ]
    },
    {
      id: 'geography',
      name: 'Geography',
      book: 'Contemporary India - II (7 Chapters)',
      icon: '🌍',
      description: 'NCERT Class 10 Geography: Resources, Forests, Water, Agriculture, Minerals, Manufacturing & Lifelines.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Resources and Development',
          summary: 'Classification of resources, sustainable development, Agenda 21, land degradation, and major soil types of India.',
          formulas: ['Alluvial soil: Most widespread & fertile | Black (Regur) soil: Ideal for cotton'],
          questions: [{ id: 'c10-geo-1-q1', exercise: 'NCERT Exercise • Q2(i)', question: 'Name three states having black soil and the crop which is mainly grown in it.', steps: ['States: Maharashtra, Madhya Pradesh, and Gujarat.', 'Main crop grown: Cotton.'], answer: 'Maharashtra, Madhya Pradesh, Gujarat; Cotton.' }],
          quiz: [{ q: 'Which soil is also known as Regur soil?', options: ['Alluvial', 'Laterite', 'Black soil', 'Red soil'], correct: 2, explanation: 'Black cotton soil is locally called Regur soil.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Forest and Wildlife Resources',
          summary: 'Conservation of biodiversity, Project Tiger (1973), Reserved/Protected/Unclassed forests, and community conservation.',
          formulas: ['Project Tiger launched in 1973', 'Indian Wildlife (Protection) Act enacted in 1972'],
          questions: [{ id: 'c10-geo-2-q1', exercise: 'NCERT Exercise • Q5', question: 'Describe how communities have conserved and protected forests and wildlife in India.', steps: ['Villagers in Sariska fought mining using the Wildlife Protection Act, while Chipko Movement and sacred groves protected trees.'], answer: 'Through sacred groves, Chipko Movement, Joint Forest Management, and community resistance against mining.' }],
          quiz: [{ q: 'In which year was the Indian Wildlife (Protection) Act implemented?', options: ['1952', '1972', '1986', '1992'], correct: 1, explanation: 'The Wildlife (Protection) Act was enacted in 1972.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Water Resources',
          summary: 'Water scarcity causes, multi-purpose river valley projects (Bhakra Nangal, Hirakud), and traditional rainwater harvesting.',
          formulas: ['Tankas (Rajasthan), Bamboo Drip Irrigation (Meghalaya), Rooftop Rainwater Harvesting (mandatory in Tamil Nadu)'],
          questions: [{ id: 'c10-geo-3-q1', exercise: 'NCERT Exercise • Q2(ii)', question: 'Compare the advantages and disadvantages of multi-purpose river projects.', steps: ['Advantages: Irrigation, hydroelectricity, flood control, and water supply.', 'Disadvantages: Displacement of local communities, submergence of forests, and ecological disruption.'], answer: 'Benefits include irrigation & power; drawbacks include displacement and ecological loss.' }],
          quiz: [{ q: 'Which Indian state first made rooftop rainwater harvesting compulsory for all houses?', options: ['Rajasthan', 'Tamil Nadu', 'Kerala', 'Gujarat'], correct: 1, explanation: 'Tamil Nadu made rooftop rainwater harvesting mandatory statewide.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Agriculture',
          summary: 'Primitive, intensive & commercial farming; Kharif, Rabi & Zaid seasons; major food & cash crops; and Bhoodan-Gramdan.',
          formulas: ['Kharif (monsoon): Rice, Maize, Cotton | Rabi (winter): Wheat, Mustard, Gram'],
          questions: [{ id: 'c10-geo-4-q1', exercise: 'NCERT Exercise • Q2(i)', question: 'Name one important beverage crop and specify the geographical conditions required for its growth.', steps: ['Tea requires warm, moist, frost-free climate, frequent evenly distributed showers, and deep well-drained fertile soil.'], answer: 'Tea; needs warm frost-free climate, well-drained slopes, and frequent showers.' }],
          quiz: [{ q: 'Which crop is a Kharif crop in India?', options: ['Wheat', 'Gram', 'Paddy (Rice)', 'Mustard'], correct: 2, explanation: 'Paddy (rice) is sown with the onset of monsoon as a Kharif crop.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Minerals and Energy Resources',
          summary: 'Mode of occurrence of minerals, iron ore, manganese, bauxite, mica, coal, petroleum, and non-conventional renewable energy.',
          formulas: ['Solar, Wind, Tidal, Biogas = Non-conventional renewable energy', 'Bauxite is the chief ore of Aluminium'],
          questions: [{ id: 'c10-geo-5-q1', exercise: 'NCERT Exercise • Q3(i)', question: 'Why do we need to conserve mineral resources?', steps: ['Minerals take millions of years to form and are finite, non-renewable resources; rapid extraction increases cost and lowers ore grade.'], answer: 'Minerals are finite and non-renewable, requiring sustainable conservation.' }],
          quiz: [{ q: 'Which mineral is extracted from Bauxite ore?', options: ['Iron', 'Copper', 'Aluminium', 'Mica'], correct: 2, explanation: 'Bauxite is the chief ore of Aluminium.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Manufacturing Industries',
          summary: 'Importance of manufacturing, classification of industries (agro, mineral, basic, consumer), industrial pollution & control.',
          formulas: ['Manufacturing is the backbone of economic development', 'NTPC ISO-14001 environmental management practices'],
          questions: [{ id: 'c10-geo-6-q1', exercise: 'NCERT Exercise • Q2(ii)', question: 'Why is iron and steel industry called a basic industry?', steps: ['All other heavy, medium, and light industries depend on iron and steel for their machinery, tools, and construction materials.'], answer: 'Because all other industries depend on it for machinery and raw materials.' }],
          quiz: [{ q: 'Which city is known as the electronic capital of India?', options: ['Pune', 'Bengaluru', 'Hyderabad', 'Chennai'], correct: 1, explanation: 'Bengaluru is widely recognised as India’s electronic capital.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Lifelines of National Economy',
          summary: 'Roadways (Golden Quadrilateral), Railways, Pipelines, Waterways, Airways, Communication, and International Trade & Tourism.',
          formulas: ['Golden Quadrilateral links Delhi, Kolkata, Chennai, and Mumbai', 'National Waterway 1: Ganga (Prayagraj to Haldia)'],
          questions: [{ id: 'c10-geo-7-q1', exercise: 'NCERT Exercise • Q2(i)', question: 'State any three merits of roadways over railways.', steps: ['1. Lower construction cost. 2. Can traverse dissected and hilly terrain easily. 3. Provides door-to-door service with lower loading cost.'], answer: 'Lower construction cost, ability to reach hilly terrain, and door-to-door service.' }],
          quiz: [{ q: 'Which port is the deepest land-locked and well-protected port on the east coast of India?', options: ['Chennai', 'Paradwip', 'Visakhapatnam', 'Haldia'], correct: 2, explanation: 'Visakhapatnam is a deep, land-locked port.' }]
        }
      ]
    },
    {
      id: 'civics',
      name: 'Civics',
      book: 'Democratic Politics - II (5 Chapters)',
      icon: '⚖️',
      description: 'NCERT Class 10 Political Science (Civics): Power-sharing, Federalism, Gender-Religion-Caste, Parties & Outcomes.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Power-sharing',
          summary: 'Belgium vs Sri Lanka case studies, prudential & moral reasons for power-sharing, and horizontal/vertical forms.',
          formulas: ['Horizontal: Legislature, Executive, Judiciary | Vertical: Union, State, Local'],
          questions: [{ id: 'c10-civ-1-q1', exercise: 'NCERT Exercise • Q2', question: 'State one prudential reason and one moral reason for power-sharing.', steps: ['Prudential: Reduces social conflict and keeps political stability.', 'Moral: Power-sharing is the true spirit of democracy where citizens are consulted.'], answer: 'Prudential: Prevents conflict; Moral: Core spirit of democracy.' }],
          quiz: [{ q: 'Power shared among Legislature, Executive, and Judiciary is called:', options: ['Vertical', 'Horizontal', 'Federal', 'Coalition'], correct: 1, explanation: 'All three organs sit at the same level, forming horizontal checks and balances.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Federalism',
          summary: 'Key features of federalism, Union/State/Concurrent lists, linguistic states, language policy, and 1992 Panchayati Raj decentralisation.',
          formulas: ['3 Constitutional Lists: Union List, State List, Concurrent List', '1992 Amendment: 33% seats reserved for women in local bodies'],
          questions: [{ id: 'c10-civ-2-q1', exercise: 'NCERT Exercise • Q4', question: 'What is the main difference between a federal form of government and a unitary one?', steps: ['In a federal system, power is constitutionally divided between central and state governments; in a unitary system, either there is only one level or sub-units are subordinate to the centre.'], answer: 'Federalism divides power constitutionally across tiers; unitary systems centralise authority.' }],
          quiz: [{ q: 'Education and Forests belong to which list in the Indian Constitution?', options: ['Union List', 'State List', 'Concurrent List', 'Residuary'], correct: 2, explanation: 'Both Union and State governments can legislate on Concurrent List subjects.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Gender, Religion and Caste',
          summary: 'Public-private division & women’s political representation, communalism vs secularism, and caste in politics.',
          formulas: ['India is a secular state with no official religion', 'Nari Shakti Vandan Adhiniyam (Women’s Reservation Act 2023): 33% seats in Lok Sabha & State Assemblies'],
          questions: [{ id: 'c10-civ-3-q1', exercise: 'NCERT Exercise • Q4', question: 'Mention any two constitutional provisions that make India a secular state.', steps: ['1. India has no official state religion.', '2. Every citizen has the Fundamental Right to profess, practice, and propagate any religion, and the Constitution prohibits religious discrimination.'], answer: 'No official religion, freedom to practice any faith, and prohibition of religious discrimination.' }],
          quiz: [{ q: 'Which of the following reflects a secular state?', options: ['One official religion', 'Equal respect & freedom for all religions', 'Ban on all festivals', 'Religious tax'], correct: 1, explanation: 'Secularism guarantees equal freedom and no official state religion.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Political Parties',
          summary: 'Functions & necessity of political parties, party systems, National vs State parties, challenges, and party reforms.',
          formulas: ['3 Components of a party: Leaders, Active Members, Followers'],
          questions: [{ id: 'c10-civ-4-q1', exercise: 'NCERT Exercise • Q1', question: 'State the various functions political parties perform in a democracy.', steps: ['Contest elections, put forward policies & programmes, make laws, form and run governments, and play the role of opposition.'], answer: 'Contesting elections, forming government/opposition, law-making, and shaping public opinion.' }],
          quiz: [{ q: 'Who grants recognition to National and State political parties in India?', options: ['Parliament', 'Supreme Court', 'Election Commission of India', 'President'], correct: 2, explanation: 'The Election Commission of India registers and recognises parties.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Outcomes of Democracy',
          summary: 'Accountable, responsive, and legitimate government; economic growth, inequality, and dignity & freedom of citizens.',
          formulas: ['Democracy ensures political equality (one person, one vote, one value)'],
          questions: [{ id: 'c10-civ-5-q1', exercise: 'NCERT Exercise • Q1', question: 'How does democracy produce an accountable, responsive and legitimate government?', steps: ['Citizens choose rulers via regular free elections and hold them accountable through legislatures, media, and RTI.'], answer: 'Through regular elections, public debate, and constitutional accountability.' }],
          quiz: [{ q: 'Which feature makes democracy a legitimate government?', options: ['Fastest decisions', 'People’s own elected government', 'Zero poverty', 'Single-party rule'], correct: 1, explanation: 'Democracy is people’s own government chosen through universal suffrage.' }]
        }
      ]
    },
    {
      id: 'economics',
      name: 'Economics',
      book: 'Understanding Economic Development (5 Chapters)',
      icon: '💹',
      description: 'NCERT Class 10 Economics: Development, Sectors of Economy, Money & Credit, Globalisation & Consumer Rights.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Development',
          summary: 'Different people, different developmental goals; per capita income (World Bank) vs Human Development Index (UNDP); sustainability.',
          formulas: ['Per Capita Income = Total National Income / Total Population', 'HDI indicators: Health (Life expectancy), Education, Per Capita Income'],
          questions: [{ id: 'c10-eco-1-q1', exercise: 'NCERT Exercise • Q4', question: 'What is the main criterion used by the World Bank in classifying countries? What are its limitations?', steps: ['World Bank uses Per Capita Income.', 'Limitation: It hides income inequality and ignores health, literacy, and environmental quality.'], answer: 'Per Capita Income; ignores income distribution, health, and education.' }],
          quiz: [{ q: 'Which organisation publishes the Human Development Report (HDI)?', options: ['World Bank', 'UNDP', 'IMF', 'WTO'], correct: 1, explanation: 'United Nations Development Programme (UNDP) publishes HDI.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Sectors of the Indian Economy',
          summary: 'Primary, Secondary & Tertiary sectors; GDP; disguised unemployment; MGNREGA 2005; organised vs unorganised; public vs private sectors.',
          formulas: ['MGNREGA 2005 guarantees 100 days of rural wage employment per year'],
          questions: [{ id: 'c10-eco-2-q1', exercise: 'NCERT Exercise • Q9', question: 'What do you understand by disguised unemployment? Explain with an example.', steps: ['Disguised unemployment occurs when more people are employed in a job than actually needed; removing extra workers does not reduce output (common in small family farms).'], answer: 'More workers employed than required, where extra workers have zero marginal productivity.' }],
          quiz: [{ q: 'Which sector contributes the largest share to India’s GDP?', options: ['Primary', 'Secondary', 'Tertiary (Service)', 'Mining'], correct: 2, explanation: 'The Tertiary / Service sector is the largest contributor to India’s GDP.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Money and Credit',
          summary: 'Money eliminating double coincidence of wants, modern banking & cheques, collateral & terms of credit, formal vs informal loans, and SHGs.',
          formulas: ['Formal credit: Banks & Cooperatives (supervised by RBI)', 'SHGs (Self-Help Groups): 15–20 members pooling savings'],
          questions: [{ id: 'c10-eco-3-q1', exercise: 'NCERT Exercise • Q1', question: 'In situations with high risks, credit might create further problems for the borrower. Explain.', steps: ['If a crop fails or business loses money, the borrower falls into a debt trap and may have to sell land or assets to repay.'], answer: 'Borrowing during high risk can lead to a debt trap if returns fail.' }],
          quiz: [{ q: 'Who supervises formal sources of loans in India?', options: ['SEBI', 'Reserve Bank of India (RBI)', 'NITI Aayog', 'NABARD'], correct: 1, explanation: 'RBI monitors banks’ cash reserves and lending practices.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Globalisation and the Indian Economy',
          summary: 'MNCs interlinking production across countries, foreign trade, liberalisation, WTO, and impact of globalisation on India.',
          formulas: ['Globalisation = Rapid integration or interconnection between countries', 'Liberalisation (1991): Removing government trade barriers'],
          questions: [{ id: 'c10-eco-4-q1', exercise: 'NCERT Exercise • Q1', question: 'What do you understand by globalisation? Explain in your own words.', steps: ['Globalisation is the process of rapid integration between countries through greater foreign trade, MNC investments, technology, and movement of services.'], answer: 'Rapid integration and interconnection of economies across countries.' }],
          quiz: [{ q: 'Removing barriers or restrictions set by the government on foreign trade is known as:', options: ['Privatisation', 'Liberalisation', 'Nationalisation', 'Taxation'], correct: 1, explanation: 'Removing trade barriers is called liberalisation.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Consumer Rights',
          summary: 'Consumer exploitation, COPRA (Consumer Protection Act 1986), RTI, consumer courts, and quality logos (ISI, Agmark, Hallmark).',
          formulas: ['ISI: Industrial/electrical goods | Agmark: Agricultural products | Hallmark: Gold jewellery', 'National Consumers’ Day in India: 24 December'],
          questions: [{ id: 'c10-eco-5-q1', exercise: 'NCERT Exercise • Q2', question: 'Mention a few factors which cause exploitation of consumers.', steps: ['Limited information on product quality/expiry, adulteration, hoarding/black marketing, misleading advertisements, and weak consumer awareness.'], answer: 'Lack of awareness, misleading ads, adulteration, and limited information.' }],
          quiz: [{ q: 'Which certification mark ensures purity of gold jewellery in India?', options: ['Agmark', 'ISI', 'Hallmark', 'FPO'], correct: 2, explanation: 'BIS Hallmark certifies gold purity.' }]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      book: 'First Flight & Footprints Without Feet (Class 10)',
      icon: '📖',
      description: 'All 9 First Flight prose & poem units plus key Footprints Without Feet lessons.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'A Letter to God',
          summary: 'G.L. Fuentes’s ironic story of Lencho’s unshakeable faith in God and the postmaster’s anonymous kindness.',
          formulas: ['Author: G.L. Fuentes | Poems: Dust of Snow, Fire and Ice (Robert Frost)'],
          questions: [{ id: 'c10-e-1-q1', exercise: 'Oral Comprehension • Q2', question: 'Who read the letter? What did the postmaster do then?', steps: ['The postman gave it to the postmaster, who collected 70 pesos with his staff and mailed it to Lencho signed "God".'], answer: 'The postmaster read it and collected 70 pesos to preserve Lencho’s faith.' }],
          quiz: [{ q: 'How many pesos did Lencho receive?', options: ['100', '70', '50', '30'], correct: 1, explanation: 'The postmaster could raise 70 pesos.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Nelson Mandela: Long Walk to Freedom',
          summary: 'Excerpts from Nelson Mandela’s autobiography celebrating South Africa’s first democratic, non-racial government (10 May 1994).',
          formulas: ['Twin obligations: Obligation to family & obligation to community/country'],
          questions: [{ id: 'c10-e-2-q1', exercise: 'Oral Comprehension • Q3', question: 'What does courage mean to Mandela?', steps: ['Mandela learned that courage is not the absence of fear, but the triumph over it.'], answer: 'Courage is not the absence of fear, but the triumph over it.' }],
          quiz: [{ q: 'When was South Africa’s democratic inauguration held?', options: ['10 May 1994', '15 August 1947', '26 January 1950', '10 May 1990'], correct: 0, explanation: 'The inauguration took place on 10 May 1994.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Two Stories about Flying',
          summary: 'Part I: His First Flight (young seagull conquering fear) & Part II: The Black Aeroplane (mysterious pilot guiding a Dakota through storm clouds).',
          formulas: ['Part I Author: Liam O’Flaherty | Part II Author: Frederick Forsyth'],
          questions: [{ id: 'c10-e-3-q1', exercise: 'Thinking about the Text • Q1', question: 'Why was the young seagull afraid to fly?', steps: ['He felt certain his wings would never support him over the vast stretch of sea below.'], answer: 'He feared his wings would not support him over the great expanse of sea.' }],
          quiz: [{ q: 'What tempted the young seagull to make his first flight?', options: ['A crab', 'A piece of fish held by his mother', 'His brothers', 'Rain'], correct: 1, explanation: 'Maddened by hunger, he dived at the fish in his mother’s beak.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'From the Diary of Anne Frank',
          summary: 'Anne Frank’s reflections on loneliness, her diary "Kitty", and her witty essay for strict maths teacher Mr. Keesing.',
          formulas: ['"Paper has more patience than people."'],
          questions: [{ id: 'c10-e-4-q1', exercise: 'Oral Comprehension • Q1', question: 'Why does Anne want to keep a diary?', steps: ['She had no true confidant to share her deepest thoughts with, so she named her diary "Kitty".'], answer: 'Because she had no close friend to confide in.' }],
          quiz: [{ q: 'What name did Anne give her diary?', options: ['Margot', 'Kitty', 'Sanne', 'Bep'], correct: 1, explanation: 'Anne named her diary "Kitty".' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Glimpses of India',
          summary: 'Three cultural snapshots: A Baker from Goa (Lucio Rodrigues), Coorg (Lokesh Abrol), and Tea from Assam (Arup Kumar Datta).',
          formulas: ['Goan baker = "Pader" | Coorg = Coffee & Kaveri river origin | Assam = Tea gardens'],
          questions: [{ id: 'c10-e-5-q1', exercise: 'Coorg • Q1', question: 'Where is Coorg?', steps: ['Coorg (Kodagu), the smallest district of Karnataka, lies midway between Mysore and the coastal town of Mangalore.'], answer: 'Midway between Mysore and Mangalore in Karnataka.' }],
          quiz: [{ q: 'What are Goan village bakers traditionally called?', options: ['Kabai', 'Pader', 'Bol', 'Kodavu'], correct: 1, explanation: 'They are called "pader".' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Mijbil the Otter',
          summary: 'Gavin Maxwell’s heartwarming account of adopting and travelling with an intelligent otter named Mijbil from Iraq to London.',
          formulas: ['Author: Gavin Maxwell | Species: Lutrogale perspicillata maxwelli (Maxwell’s otter)'],
          questions: [{ id: 'c10-e-6-q1', exercise: 'Oral Comprehension • Q2', question: 'Why was the otter named "Maxwell’s otter"?', steps: ['It belonged to a race previously unknown to science and was christened Lutrogale perspicillata maxwelli by zoologists.'], answer: 'Because it belonged to a newly discovered subspecies named after Gavin Maxwell.' }],
          quiz: [{ q: 'Which toy did Mijbil invent his favourite game with?', options: ['A ball', 'Marbles and a suitcase', 'A feather', 'A bell'], correct: 1, explanation: 'He rolled marbles on his belly and juggled ping-pong balls on a sloping suitcase.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Madam Rides the Bus',
          summary: 'Vallikkannan’s story of eight-year-old Valli’s carefully planned solo bus ride to town and her first encounter with life and death.',
          formulas: ['Bus fare: 30 paise one way (60 paise round trip)'],
          questions: [{ id: 'c10-e-7-q1', exercise: 'Oral Comprehension • Q2', question: 'What was Valli’s favourite pastime?', steps: ['Standing in the front doorway of her house watching the street and especially the bus travelling between her village and the nearest town.'], answer: 'Standing in the doorway watching the street and the town-bound bus.' }],
          quiz: [{ q: 'How old was Valli?', options: ['6 years', '8 years', '10 years', '12 years'], correct: 1, explanation: 'Valliammai (Valli) was eight years old.' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'The Sermon at Benares',
          summary: 'Gautama Buddha teaches Kisa Gotami, grieving over her dead son, that death is universal and peace comes from overcoming sorrow.',
          formulas: ['Mustard seeds condition: Must come from a house where no one has ever died'],
          questions: [{ id: 'c10-e-8-q1', exercise: 'Thinking about the Text • Q2', question: 'Why did Kisa Gotami go from house to house a second time?', steps: ['Buddha asked for a handful of mustard seeds from a house where no beloved had ever died; she realised every family had experienced death.'], answer: 'To find a house untouched by death, which taught her that death is common to all.' }],
          quiz: [{ q: 'Where did Gautama Buddha preach his first sermon?', options: ['Lumbini', 'Bodh Gaya', 'Benares (Sarnath)', 'Kushinagar'], correct: 2, explanation: 'Buddha preached his first sermon at Benares.' }]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'The Proposal (Play)',
          summary: 'Anton Chekhov’s comedic one-act play about wealthy Russian neighbours Lomov, Natalya, and Chubukov arguing over Oxen Meadows and hunting dogs.',
          formulas: ['Playwright: Anton Chekhov | Characters: Chubukov, Natalya, Lomov'],
          questions: [{ id: 'c10-e-9-q1', exercise: 'Thinking about the Play • Q1', question: 'What does Chubukov at first suspect Lomov has come for?', steps: ['Chubukov initially thinks Lomov has come to borrow money.'], answer: 'He suspects Lomov has come to borrow money.' }],
          quiz: [{ q: 'What are the names of Lomov’s and Natalya’s dogs?', options: ['Guess and Squeezer', 'Rex and Max', 'Bruno and Tommy', 'Spot and Rover'], correct: 0, explanation: 'Lomov’s dog is Guess and Natalya’s dog is Squeezer.' }]
        }
      ]
    },
    {
      id: 'hindi',
      name: 'Hindi',
      book: 'Kshitij Bhag 2 (क्षितिज भाग 2) व कृतिका',
      icon: '🪔',
      description: 'सूरदास के पद, राम-लक्ष्मण-परशुराम संवाद, उत्साह, नेताजी का चश्मा, बालगोबिन भगत और अन्य प्रमुख पाठ।',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'पद (सूरदास)',
          summary: 'सूरसागर के भ्रमरगीत प्रसंग में गोपियों द्वारा उद्धव के योग संदेश पर व्यंग्य और कृष्ण-प्रेम की अनन्यता।',
          formulas: ['कवि: सूरदास | ग्रंथ: सूरसागर (भ्रमरगीत)'],
          questions: [{ id: 'c10-h-1-q1', exercise: 'प्रश्न-अभ्यास • प्रश्न 1', question: 'गोपियों द्वारा उद्धव को भाग्यवान कहने में क्या व्यंग्य निहित है?', steps: ['श्रीकृष्ण के समीप रहकर भी उद्धव प्रेम-बंधन से अछूते रहे, इसलिए गोपियाँ उन्हें व्यंग्य में बड़भागी कहती हैं।'], answer: 'कृष्ण के पास रहकर भी प्रेम से वंचित रहने का व्यंग्य।' }],
          quiz: [{ q: 'गोपियों ने अपने आप को किसके समान बताया है?', options: ['कमल पत्र', 'गुड़ से चिपटी चींटियाँ', 'तेल की मटकी', 'बादल'], correct: 1, explanation: '"गुर चाँटी ज्यों पागी"।' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'राम-लक्ष्मण-परशुराम संवाद (तुलसीदास)',
          summary: 'रामचरितमानस के बालकांड से लिया गया यह प्रसंग सीता स्वयंवर में शिव धनुष टूटने के बाद हुए संवाद को दर्शाता है।',
          formulas: ['कवि: गोस्वामी तुलसीदास | भाषा: अवधी | छंद: दोहा-चौपाई'],
          questions: [{ id: 'c10-h-2-q1', exercise: 'प्रश्न-अभ्यास • प्रश्न 1', question: 'परशुराम के क्रोध करने पर लक्ष्मण ने धनुष के टूट जाने के लिए कौन-कौन से तर्क दिए?', steps: ['लक्ष्मण ने कहा कि बचपन में उन्होंने कई छोटी धनुहियाँ तोड़ी हैं, यह तो पुराना जीर्ण धनुष था जो राम के छूते ही टूट गया।'], answer: 'सभी धनुष एक समान हैं और यह पुराना धनुष राम के छूने भर से टूट गया।' }],
          quiz: [{ q: '"राम-लक्ष्मण-परशुराम संवाद" किस भाषा में रचित है?', options: ['ब्रज', 'अवधी', 'खड़ी बोली', 'मैथिली'], correct: 1, explanation: 'रामचरितमानस अवधी भाषा में रचित है।' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'आत्मकथ्य / उत्साह और अट नहीं रही है',
          summary: 'जयशंकर प्रसाद की आत्मकथ्य तथा निराला जी की "उत्साह" (बादल को क्रांति व नवजीवन का प्रतीक) और "अट नहीं रही है" (फागुन की सुंदरता)।',
          formulas: ['उत्साह: आह्वान गीत (सूर्यकांत त्रिपाठी "निराला")'],
          questions: [{ id: 'c10-h-3-q1', exercise: 'उत्साह • प्रश्न 1', question: 'कवि ने बादल से फुहार, रिमझिम या बरसने के स्थान पर "गरजने" के लिए क्यों कहा है?', steps: ['निराला बादल को क्रांति और नए उत्साह का प्रतीक मानते हैं, इसलिए वे शांत बरसने के बजाय गरजकर नई चेतना जगाने का आह्वान करते हैं।'], answer: 'क्रांति, शक्ति और नई चेतना जगाने के लिए।' }],
          quiz: [{ q: '"अट नहीं रही है" कविता में किस महीने की मादकता का वर्णन है?', options: ['सावन', 'फागुन', 'जेठ', 'पौष'], correct: 1, explanation: 'कविता में फागुन मास की असीम सुंदरता का वर्णन है।' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'यह दंतुरित मुस्कान और फसल (नागार्जुन)',
          summary: 'छोटे शिशु की दंतुरित मुस्कान का मनमोहक वर्णन तथा फसल के निर्माण में मिट्टी, पानी, हवा, धूप और किसान के श्रम का योगदान।',
          formulas: ['कवि: नागार्जुन | फसल = प्रकृति के तत्वों + किसान के श्रम का परिणाम'],
          questions: [{ id: 'c10-h-4-q1', exercise: 'फसल • प्रश्न 1', question: 'कवि के अनुसार फसल क्या है?', steps: ['फसल नदियों के पानी का जादू, लाखों हाथों के स्पर्श की गरिमा, विभिन्न मिट्टियों का गुण-धर्म और सूरज की किरणों का रूपांतरण है।'], answer: 'फसल प्रकृति के तत्वों और मनुष्य के परिश्रम का संयुक्त परिणाम है।' }],
          quiz: [{ q: '"दंतुरित मुस्कान" का अर्थ क्या है?', options: ['बूढ़े व्यक्ति की हँसी', 'नए-नए दाँत निकलते शिशु की मुस्कान', 'फूलों का खिलना', 'प्रकृति का रोना'], correct: 1, explanation: 'जिस शिशु के अभी नए दाँत निकल रहे हों, उसकी मुस्कान को दंतुरित मुस्कान कहते हैं।' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'नेताजी का चश्मा (स्वयं प्रकाश)',
          summary: 'कैप्टन चश्मेवाले के माध्यम से आम नागरिकों की देशभक्ति और राष्ट्रीय प्रतीकों के प्रति सम्मान की प्रेरक कहानी।',
          formulas: ['लेखक: स्वयं प्रकाश | प्रमुख पात्र: हालदार साहब, कैप्टन चश्मेवाला, पानवाला'],
          questions: [{ id: 'c10-h-5-q1', exercise: 'पाठ्यपुस्तक • प्रश्न 1', question: 'सेनानी न होते हुए भी चश्मेवाले को लोग कैप्टन क्यों कहते थे?', steps: ['क्योंकि उसके मन में नेताजी सुभाष चंद्र बोस और देश के प्रति अपार देशभक्ति व सम्मान की भावना थी; वह बिना चश्मे की मूर्ति पर रोज़ चश्मा लगाता था।'], answer: 'उसकी सच्ची देशभक्ति और नेताजी के प्रति सम्मान के कारण लोग उसे कैप्टन कहते थे।' }],
          quiz: [{ q: 'नेताजी की मूर्ति पर सरकंडे का चश्मा किसने लगाया था?', options: ['पानवाले ने', 'किसी बच्चे ने', 'हालदार साहब ने', 'मूर्तिकार ने'], correct: 1, explanation: 'कैप्टन की मृत्यु के बाद किसी बच्चे ने सरकंडे का छोटा चश्मा लगाया था।' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'बालगोबिन भगत (रामवृक्ष बेनीपुरी)',
          summary: 'गृहस्थ होते हुए भी सच्चे साधु जैसा आचरण करने वाले बालगोबिन भगत के कबीर-भक्ति, श्रम और सामाजिक रूढ़ियों के विरोध का चित्रण।',
          formulas: ['लेखक: रामवृक्ष बेनीपुरी | आदर्श: कबीरदास के पद व सादगी'],
          questions: [{ id: 'c10-h-6-q1', exercise: 'पाठ्यपुस्तक • प्रश्न 1', question: 'खेतीबारी से जुड़े गृहस्थ बालगोबिन भगत अपनी किन चारित्रिक विशेषताओं के कारण साधु कहलाते थे?', steps: ['वे कभी झूठ नहीं बोलते थे, किसी की चीज़ बिना पूछे नहीं छूते थे, कबीर को साहब मानते थे और पुत्र की मृत्यु पर भी शोक के बजाय आत्मा-परमात्मा के मिलन का उत्सव मनाया।'], answer: 'सत्यनिष्ठा, अपरिग्रह, कबीर-भक्ति और रूढ़ियों से ऊपर उठकर मानवीय दृष्टिकोण अपनाने के कारण।' }],
          quiz: [{ q: 'बालगोबिन भगत किसके गीत गाते थे?', options: ['तुलसीदास', 'सूरदास', 'कबीरदास', 'मीराबाई'], correct: 2, explanation: 'वे कबीर को अपना "साहब" मानते थे और उन्हीं के पद गाते थे।' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'लखनवी अंदाज़ व एक कहानी यह भी',
          summary: 'यशपाल का पतनशील सामंती वर्ग पर व्यंग्य ("लखनवी अंदाज़") और मन्नू भंडारी का आत्मकथ्य ("एक कहानी यह भी")।',
          formulas: ['लखनवी अंदाज़: यशपाल | एक कहानी यह भी: मन्नू भंडारी'],
          questions: [{ id: 'c10-h-7-q1', exercise: 'लखनवी अंदाज़ • प्रश्न 1', question: 'लेखक को नवाब साहब के किन हाव-भावों से महसूस हुआ कि वे उनसे बातचीत करने के लिए तनिक भी उत्सुक नहीं हैं?', steps: ['लेखक के डिब्बे में चढ़ते ही नवाब साहब की आँखों में असंतोष उभरा और वे खिड़की से बाहर देखने लगे।'], answer: 'उनकी आँखों के असंतोष और खिड़की से बाहर देखने के व्यवहार से।' }],
          quiz: [{ q: '"एक कहानी यह भी" की लेखिका कौन हैं?', options: ['महादेवी वर्मा', 'मन्नू भंडारी', 'सुभद्रा कुमारी चौहान', 'कृष्णा सोबती'], correct: 1, explanation: 'यह आत्मकथात्मक पाठ मन्नू भंडारी द्वारा रचित है।' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'नौबतखाने में इबादत और संस्कृति',
          summary: 'शहनाई वादक उस्ताद बिस्मिल्ला खाँ का संगीत प्रेम व सरल जीवन, तथा भदंत आनंद कौसल्यायन द्वारा सभ्यता और संस्कृति का अंतर।',
          formulas: ['बिस्मिल्ला खाँ (भारत रत्न) — काशी विश्वनाथ मंदिर के बाहर शहनाई वादन'],
          questions: [{ id: 'c10-h-8-q1', exercise: 'नौबतखाने में इबादत • प्रश्न 1', question: 'शहनाई की दुनिया में डुमराँव को क्यों याद किया जाता है?', steps: ['बिस्मिल्ला खाँ का जन्म डुमराँव में हुआ था और शहनाई की रीड बनाने वाली नरकट घास वहीं सोन नदी के किनारे पाई जाती है।'], answer: 'बिस्मिल्ला खाँ की जन्मभूमि होने और शहनाई की रीड (नरकट) की उपलब्धता के कारण।' }],
          quiz: [{ q: 'उस्ताद बिस्मिल्ला खाँ किस वाद्ययंत्र के लिए विश्वप्रसिद्ध थे?', options: ['सरोद', 'तबला', 'शहनाई', 'सितार'], correct: 2, explanation: 'वे महान शहनाई वादक थे।' }]
        }
      ]
    }
  ]
};
