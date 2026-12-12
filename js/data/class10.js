export const class10Data = {
  id: '10',
  name: 'Class 10',
  tagline: 'Board Exam ready solutions for Quadratics, Trigonometry, Electricity & History',
  accent: '#dc2626',
  soft: '#fee2e2',
  subjects: [
    {
      id: 'maths',
      name: 'Mathematics',
      book: 'NCERT Class 10 Mathematics',
      icon: '📐',
      description: 'Real numbers, quadratics, arithmetic progressions, triangles, trigonometry, circles, and statistics.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Real Numbers',
          summary: 'Fundamental Theorem of Arithmetic, prime factorisation to compute HCF & LCM, and proving irrationality of numbers like √2, √3, √5.',
          formulas: [
            'Fundamental Theorem of Arithmetic: Every composite number can be expressed uniquely as a product of primes',
            'HCF(a, b) × LCM(a, b) = a × b  (for two positive integers)',
            'If prime p divides a², then p divides a (where a is a positive integer)'
          ],
          questions: [
            {
              id: 'c10-m-1-q1',
              exercise: 'Exercise 1.1 • Q2(i)',
              question: 'Find the LCM and HCF of 26 and 91 and verify that LCM × HCF = product of the two numbers.',
              steps: [
                'Prime factorise both numbers: 26 = 2 × 13 and 91 = 7 × 13.',
                'HCF(26, 91) = product of smallest power of each common prime = 13.',
                'LCM(26, 91) = product of greatest power of each prime = 2 × 7 × 13 = 182.',
                'Verify: HCF × LCM = 13 × 182 = 2366.',
                'Product of the two numbers = 26 × 91 = 2366. Hence, LCM × HCF = 26 × 91 verified.'
              ],
              answer: 'HCF = 13, LCM = 182; Verified: 13 × 182 = 26 × 91 = 2366.'
            },
            {
              id: 'c10-m-1-q2',
              exercise: 'Exercise 1.2 • Q1',
              question: 'Prove that √5 is irrational.',
              steps: [
                'Assume to the contrary that √5 is rational, so √5 = a/b where a, b are coprime integers (b ≠ 0).',
                'Squaring both sides: 5 = a²/b² ⇒ a² = 5b².',
                'Thus 5 divides a², which implies 5 divides a. Let a = 5c for some integer c.',
                'Substitute a = 5c into a² = 5b²: (5c)² = 5b² ⇒ 25c² = 5b² ⇒ b² = 5c².',
                'Thus 5 divides b², so 5 divides b. Therefore a and b have 5 as a common factor, contradicting that a and b are coprime.',
                'Hence, our assumption is false and √5 is irrational.'
              ],
              answer: 'Proved by contradiction that √5 is irrational.'
            }
          ],
          quiz: [
            {
              q: 'If HCF(306, 657) = 9, what is LCM(306, 657)?',
              options: ['22338', '11169', '20104', '24560'],
              correct: 0,
              explanation: 'LCM = (306 × 657) / 9 = 34 × 657 = 22338.'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Quadratic Equations',
          summary: 'Standard form ax² + bx + c = 0, solving by factorisation and quadratic formula, and determining nature of roots using discriminant.',
          formulas: [
            'Standard form: ax² + bx + c = 0 (a ≠ 0)',
            'Quadratic Formula: x = [−b ± √(b² − 4ac)] / (2a)',
            'Discriminant D = b² − 4ac',
            'D > 0 ⇒ Two distinct real roots | D = 0 ⇒ Two equal real roots | D < 0 ⇒ No real roots'
          ],
          questions: [
            {
              id: 'c10-m-2-q1',
              exercise: 'Exercise 4.2 • Q1(iii)',
              question: 'Find the roots of √2x² + 7x + 5√2 = 0 by factorisation.',
              steps: [
                'Product of coefficients a × c = √2 × 5√2 = 10; middle term b = 7.',
                'Split 7x as 5x + 2x (since 5 × 2 = 10 and 5 + 2 = 7).',
                '√2x² + 2x + 5x + 5√2 = 0.',
                'Take √2x common from first two terms and 5 from last two: √2x(x + √2) + 5(x + √2) = 0.',
                '(x + √2)(√2x + 5) = 0 ⇒ x = −√2 or x = −5/√2.'
              ],
              answer: 'x = −√2 and x = −5/√2'
            },
            {
              id: 'c10-m-2-q2',
              exercise: 'Exercise 4.3 • Q2(i)',
              question: 'Find the value of k for 2x² + kx + 3 = 0 so that it has two equal real roots.',
              steps: [
                'Compare with ax² + bx + c = 0: a = 2, b = k, c = 3.',
                'For two equal real roots, Discriminant D = b² − 4ac = 0.',
                'k² − 4(2)(3) = 0 ⇒ k² − 24 = 0 ⇒ k² = 24.',
                'k = ±√24 = ±2√6.'
              ],
              answer: 'k = ±2√6'
            }
          ],
          quiz: [
            {
              q: 'What is the nature of roots of x² − 4x + 4 = 0?',
              options: ['Two distinct real roots', 'Two equal real roots', 'No real roots', 'Irrational roots'],
              correct: 1,
              explanation: 'D = (−4)² − 4(1)(4) = 16 − 16 = 0, so the roots are real and equal (x = 2, 2).'
            }
          ]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Introduction to Trigonometry',
          summary: 'Trigonometric ratios of an acute angle in a right triangle, standard values (0°, 30°, 45°, 60°, 90°), and fundamental trigonometric identities.',
          formulas: [
            'sin θ = Opposite / Hypotenuse  |  cos θ = Adjacent / Hypotenuse  |  tan θ = Opposite / Adjacent',
            'sin²θ + cos²θ = 1',
            '1 + tan²θ = sec²θ  |  1 + cot²θ = cosec²θ',
            'sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2, tan 45° = 1'
          ],
          questions: [
            {
              id: 'c10-m-3-q1',
              exercise: 'Exercise 8.1 • Q1',
              question: 'In ΔABC, right-angled at B, AB = 24 cm, BC = 7 cm. Determine sin A and cos A.',
              steps: [
                'By Pythagoras Theorem: AC² = AB² + BC² = 24² + 7² = 576 + 49 = 625.',
                'Hypotenuse AC = √625 = 25 cm.',
                'For angle A: Opposite side = BC = 7 cm, Adjacent side = AB = 24 cm.',
                'sin A = BC / AC = 7/25.',
                'cos A = AB / AC = 24/25.'
              ],
              answer: 'sin A = 7/25, cos A = 24/25'
            },
            {
              id: 'c10-m-3-q2',
              exercise: 'Exercise 8.2 • Q1(i)',
              question: 'Evaluate: sin 60° cos 30° + sin 30° cos 60°.',
              steps: [
                'Substitute standard values: sin 60° = √3/2, cos 30° = √3/2, sin 30° = 1/2, cos 60° = 1/2.',
                '(√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 4/4 = 1.'
              ],
              answer: '1'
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
        }
      ]
    },
    {
      id: 'science',
      name: 'Science',
      book: 'NCERT Class 10 Science',
      icon: '🔬',
      description: 'Chemical reactions, acids-bases, life processes, light reflection & refraction, and electricity.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Chemical Reactions and Equations (Chemistry)',
          summary: 'Balancing chemical equations, types of reactions (combination, decomposition, displacement, double displacement, redox), corrosion, and rancidity.',
          formulas: [
            'Law of Conservation of Mass: Atoms on LHS = Atoms on RHS',
            'Oxidation: Gain of oxygen / loss of hydrogen | Reduction: Loss of oxygen / gain of hydrogen',
            'Example Balanced Equation: 3Fe + 4H₂O → Fe₃O₄ + 4H₂'
          ],
          questions: [
            {
              id: 'c10-s-1-q1',
              exercise: 'NCERT Intext • Q1',
              question: 'Why should a magnesium ribbon be cleaned before burning in air?',
              steps: [
                'Magnesium is a reactive metal that slowly reacts with oxygen and moisture in air.',
                'This forms a protective layer of basic magnesium oxide / magnesium carbonate on its surface.',
                'Cleaning with sandpaper removes this oxide layer so that magnesium ribbon burns easily and completely in air.'
              ],
              answer: 'To remove the protective layer of magnesium oxide formed on its surface so it burns properly.'
            },
            {
              id: 'c10-s-1-q2',
              exercise: 'NCERT Exercise • Q10',
              question: 'Why is respiration considered an exothermic reaction? Explain.',
              steps: [
                'During digestion, food is broken down into simpler substances like glucose.',
                'During cellular respiration, glucose combines with oxygen in our cells to release carbon dioxide, water, and a large amount of energy.',
                'Reaction: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy.',
                'Since heat/energy is released during this process, respiration is an exothermic reaction.'
              ],
              answer: 'Respiration releases energy when glucose reacts with oxygen in cells, making it an exothermic process.'
            }
          ],
          quiz: [
            {
              q: 'When ferrous sulphate crystals are heated, they decompose into Fe₂O₃, SO₂, and SO₃. What type of reaction is this?',
              options: ['Combination', 'Thermal Decomposition', 'Displacement', 'Double Displacement'],
              correct: 1,
              explanation: 'A single reactant breaks down into multiple products on heating, which is thermal decomposition.'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Electricity (Physics)',
          summary: 'Electric current, potential difference, Ohm’s Law, resistance and resistivity, series & parallel resistor combinations, Joule’s law of heating, and electric power.',
          formulas: [
            'I = Q / t  (Current in Ampere)  |  V = W / Q  (Voltage in Volt)',
            'Ohm’s Law: V = I × R',
            'Series Resistance: Rₛ = R₁ + R₂ + R₃',
            'Parallel Resistance: 1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃',
            'Power P = V × I = I²R = V²/R  |  Heat H = I²Rt'
          ],
          questions: [
            {
              id: 'c10-s-2-q1',
              exercise: 'NCERT Intext • Q2',
              question: 'How much work is done in moving a charge of 2 C across two points having a potential difference of 12 V?',
              steps: [
                'Given: Charge Q = 2 C, Potential difference V = 12 V.',
                'Formula: V = W / Q ⇒ W = V × Q.',
                'Substitute values: W = 12 V × 2 C = 24 J.'
              ],
              answer: '24 Joules (24 J)'
            },
            {
              id: 'c10-s-2-q2',
              exercise: 'NCERT Exercise • Q11',
              question: 'Show how you would connect three resistors, each of resistance 6 Ω, so that the combination has a resistance of (i) 9 Ω, (ii) 4 Ω.',
              steps: [
                '(i) To get 9 Ω: Connect two 6 Ω resistors in parallel and the third 6 Ω resistor in series with this pair.',
                'Parallel part: 1/Rₚ = 1/6 + 1/6 = 2/6 = 1/3 ⇒ Rₚ = 3 Ω. Total R = 3 + 6 = 9 Ω.',
                '(ii) To get 4 Ω: Connect two 6 Ω resistors in series (Rₛ = 6 + 6 = 12 Ω) and connect the third 6 Ω resistor in parallel with this series combination.',
                'Total: 1/R = 1/12 + 1/6 = 3/12 = 1/4 ⇒ R = 4 Ω.'
              ],
              answer: '(i) Two in parallel + one in series = 9 Ω; (ii) Two in series in parallel with the third = 4 Ω.'
            }
          ],
          quiz: [
            {
              q: 'What is the commercial unit of electrical energy (1 unit on electricity bills)?',
              options: ['Watt', 'Joule', 'Kilowatt-hour (kWh)', 'Volt-ampere'],
              correct: 2,
              explanation: '1 unit = 1 kWh = 3.6 × 10⁶ Joules.'
            }
          ]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Life Processes (Biology)',
          summary: 'Autotrophic & heterotrophic nutrition, human digestive system, aerobic & anaerobic respiration, human heart & double circulation, and excretion via nephrons.',
          formulas: [
            'Aerobic Respiration: Glucose → Pyruvate → CO₂ + H₂O + 38 ATP (in Mitochondria)',
            'Anaerobic (Yeast): Glucose → Ethanol + CO₂ + 2 ATP',
            'Normal human blood pressure: 120/80 mm Hg'
          ],
          questions: [
            {
              id: 'c10-s-3-q1',
              exercise: 'NCERT Exercise • Q11',
              question: 'Describe double circulation of blood in human beings. Why is it necessary?',
              steps: [
                'In humans, blood passes through the heart twice during one complete cycle of the body—called double circulation.',
                '1. Pulmonary circulation: Deoxygenated blood goes from right ventricle to lungs for oxygenation and returns to left atrium.',
                '2. Systemic circulation: Oxygenated blood is pumped from left ventricle to all body organs and returns to right atrium.',
                'Necessity: Separating oxygenated and deoxygenated blood ensures a highly efficient oxygen supply, essential for warm-blooded animals with high energy needs.'
              ],
              answer: 'Blood passes twice through the heart per cycle (pulmonary + systemic), preventing mixing of oxygenated and deoxygenated blood for high energy efficiency.'
            }
          ],
          quiz: [
            {
              q: 'Which is the basic filtration unit of the human kidney?',
              options: ['Neuron', 'Nephron', 'Alveolus', 'Villus'],
              correct: 1,
              explanation: 'Each kidney contains millions of nephrons that filter nitrogenous wastes like urea from blood.'
            }
          ]
        }
      ]
    },
    {
      id: 'social',
      name: 'Social Science',
      book: 'History, Geography, Political Science & Economics (Class 10)',
      icon: '🌍',
      description: 'Rise of Nationalism in Europe, Nationalism in India, Resources, Power-sharing, and Development.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The Rise of Nationalism in Europe (History)',
          summary: 'Frederic Sorrieu’s vision, Napoleonic Code (1804), Congress of Vienna (1815), Giuseppe Mazzini, Unification of Germany (Bismarck) and Italy (Cavour & Garibaldi).',
          formulas: [
            'Civil Code of 1804 (Napoleonic Code): Abolished feudal privileges, established equality before law',
            'Treaty of Vienna (1815): Hosted by Austrian Chancellor Duke Metternich',
            'Unification of Germany (1871): Led by Otto von Bismarck; Kaiser William I proclaimed Emperor'
          ],
          questions: [
            {
              id: 'c10-ss-1-q1',
              exercise: 'NCERT Exercise • Q1(a)',
              question: 'Write a note on Giuseppe Mazzini.',
              steps: [
                'Giuseppe Mazzini was an Italian revolutionary born in Genoa in 1805.',
                'He became a member of the secret society of the Carbonari and later founded two underground societies: Young Italy (Marseilles) and Young Europe (Berne).',
                'Mazzini believed God had intended nations to be the natural units of mankind, so Italy had to be forged into a single unified republic.'
              ],
              answer: 'Italian revolutionary who founded Young Italy and Young Europe to champion a unified Italian republic.'
            }
          ],
          quiz: [
            {
              q: 'Who remarked "When France sneezes, the rest of Europe catches cold"?',
              options: ['Giuseppe Garibaldi', 'Duke Metternich', 'Otto von Bismarck', 'Napoleon Bonaparte'],
              correct: 1,
              explanation: 'Austrian Chancellor Duke Metternich made this famous remark regarding the July 1830 upheaval in France.'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Power-sharing (Political Science)',
          summary: 'Case studies of Belgium and Sri Lanka, why power-sharing is desirable (prudential & moral reasons), and forms of power-sharing.',
          formulas: [
            'Horizontal power-sharing: Legislature, Executive, Judiciary (checks and balances)',
            'Vertical power-sharing: Central, State, and Local Governments (Federalism)'
          ],
          questions: [
            {
              id: 'c10-ss-2-q1',
              exercise: 'NCERT Exercise • Q2',
              question: 'State one prudential reason and one moral reason for power-sharing with an example from the Indian context.',
              steps: [
                'Prudential Reason: Power-sharing reduces the possibility of conflict between social groups and ensures political stability. Example: Reserved constituencies for SCs and STs in India’s Parliament and State Assemblies.',
                'Moral Reason: Power-sharing is the very spirit of democracy because citizens have a right to be consulted on how they are governed. Example: Decentralisation of power to Panchayati Raj institutions and Municipalities.'
              ],
              answer: 'Prudential: Prevents social conflict (e.g., reserved constituencies). Moral: Core spirit of democracy (e.g., Panchayati Raj).'
            }
          ],
          quiz: [
            {
              q: 'Power shared among Legislature, Executive, and Judiciary is called:',
              options: ['Vertical distribution', 'Horizontal distribution', 'Community government', 'Coalition power'],
              correct: 1,
              explanation: 'Since all three organs are at the same level, it is horizontal power-sharing.'
            }
          ]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      book: 'First Flight & Footprints Without Feet',
      icon: '📖',
      description: 'A Letter to God, Nelson Mandela, Dust of Snow, Fire and Ice, and A Triumph of Surgery.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'A Letter to God',
          summary: 'G.L. Fuentes’s ironic story of Lencho, a hardworking farmer with unshakeable faith in God, whose crops are destroyed by hailstones—prompting him to write a letter to God asking for 100 pesos.',
          formulas: [
            'Author: G.L. Fuentes',
            'Literary Device: Situational Irony (Lencho calls the kind post office employees "a bunch of crooks")'
          ],
          questions: [
            {
              id: 'c10-e-1-q1',
              exercise: 'Oral Comprehension • Q2',
              question: 'Who read the letter? What did the postmaster do then?',
              steps: [
                'First the postman saw the address "To God" and laughed, then handed it to the postmaster.',
                'Initially amused, the postmaster soon turned serious, deeply moved by Lencho’s firm faith in God.',
                'So as not to shake the writer’s faith, he decided to answer the letter by collecting money from his employees and contributing part of his own salary—raising 70 pesos.'
              ],
              answer: 'The postmaster read the letter and collected 70 pesos with his colleagues to send to Lencho signed "God".'
            }
          ],
          quiz: [
            {
              q: 'How much money did Lencho receive in the envelope from the postmaster?',
              options: ['100 pesos', '70 pesos', '50 pesos', '30 pesos'],
              correct: 1,
              explanation: 'The postmaster could collect only 70 pesos, which led Lencho to suspect the post office staff took the remaining 30 pesos.'
            }
          ]
        }
      ]
    },
    {
      id: 'hindi',
      name: 'Hindi',
      book: 'Kshitij Bhag 2 (क्षितिज भाग 2) व कृतिका',
      icon: '🪔',
      description: 'सूरदास के पद, राम-लक्ष्मण-परशुराम संवाद, नेताजी का चश्मा और व्याकरण।',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'सूरदास के पद',
          summary: 'सूरसागर के भ्रमरगीत प्रसंग से लिए गए इन पदों में श्रीकृष्ण द्वारा मथुरा जाने के बाद उद्धव के माध्यम से भेजे गए योग-संदेश पर गोपियों की विरह-वेदना और अनन्य प्रेम का वर्णन है।',
          formulas: [
            'कवि: सूरदास (सूरसागर — भ्रमरगीत)',
            'प्रमुख अलंकार: उपमा, अनुप्रास और दृष्टांत अलंकार',
            'मुख्य भाव: ज्ञान और योग मार्ग पर प्रेम और भक्ति की विजय'
          ],
          questions: [
            {
              id: 'c10-h-1-q1',
              exercise: 'प्रश्न-अभ्यास • प्रश्न 1',
              question: 'गोपियों द्वारा उद्धव को भाग्यवान कहने में क्या व्यंग्य निहित है?',
              steps: [
                'गोपियाँ उद्धव को "बड़भागी" (भाग्यवान) कहकर वास्तव में उन पर व्यंग्य कर रही हैं।',
                'उनका आशय है कि श्रीकृष्ण जैसे प्रेम के सागर के समीप रहकर भी उद्धव उनके प्रेम-बंधन से अछूते रहे—जैसे कमल का पत्ता जल में रहकर भी भीगता नहीं है।',
                'इसलिए गोपियाँ उन्हें अभागा मानती हैं जो प्रेम के आनंद से वंचित रह गए।'
              ],
              answer: 'गोपियाँ व्यंग्य करती हैं कि श्रीकृष्ण के पास रहकर भी उद्धव प्रेम के बंधन से अछूते रह गए।'
            }
          ],
          quiz: [
            {
              q: 'गोपियों ने अपने आप को किसके समान बताया है?',
              options: ['कमल के पत्ते के समान', 'तेल की मटकी के समान', 'गुड़ से चिपटी चींटियों के समान', 'बादल के समान'],
              correct: 2,
              explanation: 'गोपियाँ कहती हैं—"गुर चाँटी ज्यों पागी", अर्थात् वे गुड़ से चिपटी चींटियों के समान कृष्ण-प्रेम में लीन हैं।'
            }
          ]
        }
      ]
    }
  ]
};
