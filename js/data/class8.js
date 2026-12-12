export const class8Data = {
  id: '8',
  name: 'Class 8',
  tagline: 'Strong analytical prep in Algebra, Mensuration, Microorganisms & Modern History',
  accent: '#7c3aed',
  soft: '#ede9fe',
  subjects: [
    {
      id: 'maths',
      name: 'Mathematics',
      book: 'NCERT Class 8 Mathematics',
      icon: '📐',
      description: 'Rational numbers, linear equations, quadrilaterals, squares & cubes, algebraic identities, and mensuration.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Rational Numbers',
          summary: 'Properties of rational numbers (closure, commutativity, associativity), role of 0 (additive identity) and 1 (multiplicative identity), and distributivity.',
          formulas: [
            'Rational number: p/q where p, q are integers and q ≠ 0',
            'Additive identity: a + 0 = a',
            'Multiplicative identity: a × 1 = a',
            'Reciprocal (multiplicative inverse) of a/b is b/a (a ≠ 0)'
          ],
          questions: [
            {
              id: 'c8-m-1-q1',
              exercise: 'Exercise 1.1 • Q1',
              question: 'Name the property under multiplication used in each of the following: (i) −4/5 × 1 = 1 × −4/5 = −4/5 (ii) −19/29 × 29/−19 = 1.',
              steps: [
                '(i) Multiplying any rational number by 1 leaves it unchanged, so 1 is the multiplicative identity.',
                '(ii) Product of a number and its reciprocal equals 1, demonstrating the multiplicative inverse property.'
              ],
              answer: '(i) 1 is the multiplicative identity; (ii) Multiplicative inverse property.'
            }
          ],
          quiz: [
            {
              q: 'What is the multiplicative inverse of −5/8?',
              options: ['5/8', '−8/5', '8/5', '0'],
              correct: 1,
              explanation: '(−5/8) × (−8/5) = 1, so the reciprocal is −8/5.'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Linear Equations in One Variable',
          summary: 'Solving linear equations having variables on both sides and reducing equations to simpler linear forms.',
          formulas: [
            'Standard form: ax + b = c (a ≠ 0)',
            'Cross-multiplication: If (ax+b)/(cx+d) = p/q, then q(ax+b) = p(cx+d)'
          ],
          questions: [
            {
              id: 'c8-m-2-q1',
              exercise: 'Exercise 2.1 • Q3',
              question: 'Solve the equation and check your result: 5x + 9 = 5 + 3x.',
              steps: [
                'Transpose 3x to LHS and 9 to RHS: 5x − 3x = 5 − 9.',
                'Simplify both sides: 2x = −4.',
                'Divide by 2: x = −4 / 2 = −2.',
                'Check: LHS = 5(−2) + 9 = −10 + 9 = −1; RHS = 5 + 3(−2) = 5 − 6 = −1. LHS = RHS.'
              ],
              answer: 'x = −2'
            },
            {
              id: 'c8-m-2-q2',
              exercise: 'Exercise 2.1 • Q7',
              question: 'Solve: x = (4/5)(x + 10).',
              steps: [
                'Multiply both sides by 5: 5x = 4(x + 10).',
                'Expand RHS: 5x = 4x + 40.',
                'Subtract 4x from both sides: 5x − 4x = 40.',
                'x = 40.'
              ],
              answer: 'x = 40'
            }
          ],
          quiz: [
            {
              q: 'Solve for t: 5t − 3 = 3t − 5.',
              options: ['t = 1', 't = −1', 't = 2', 't = −4'],
              correct: 1,
              explanation: '5t − 3t = −5 + 3 ⇒ 2t = −2 ⇒ t = −1.'
            }
          ]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Algebraic Expressions and Identities',
          summary: 'Addition, subtraction, and multiplication of polynomials (monomials, binomials) and standard algebraic identities.',
          formulas: [
            '(a + b)² = a² + 2ab + b²',
            '(a − b)² = a² − 2ab + b²',
            '(a + b)(a − b) = a² − b²',
            '(x + a)(x + b) = x² + (a + b)x + ab'
          ],
          questions: [
            {
              id: 'c8-m-3-q1',
              exercise: 'Exercise 9.5 • Q1(i)',
              question: 'Use a suitable identity to get the product: (x + 3)(x + 3).',
              steps: [
                'Write as (x + 3)².',
                'Apply (a + b)² = a² + 2ab + b² with a = x and b = 3.',
                '= x² + 2(x)(3) + 3² = x² + 6x + 9.'
              ],
              answer: 'x² + 6x + 9'
            },
            {
              id: 'c8-m-3-q2',
              exercise: 'Exercise 9.5 • Q6(iii)',
              question: 'Using identities, evaluate: 102².',
              steps: [
                'Write 102 as (100 + 2).',
                'Apply (a + b)² = a² + 2ab + b² with a = 100, b = 2.',
                '100² + 2(100)(2) + 2² = 10000 + 400 + 4 = 10404.'
              ],
              answer: '10404'
            }
          ],
          quiz: [
            {
              q: 'What is the value of (51)² − (49)²?',
              options: ['200', '100', '4', '250'],
              correct: 0,
              explanation: 'Using a² − b² = (a+b)(a−b): (51+49)(51−49) = 100 × 2 = 200.'
            }
          ]
        }
      ]
    },
    {
      id: 'science',
      name: 'Science',
      book: 'NCERT Class 8 Science',
      icon: '🔬',
      description: 'Crop production, microorganisms, coal & petroleum, force & pressure, friction, sound, and light.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Microorganisms: Friend and Foe',
          summary: 'Four major groups of microorganisms (bacteria, fungi, protozoa, algae), viruses, nitrogen fixation, food preservation, and vaccines.',
          formulas: [
            'Fermentation (discovered by Louis Pasteur, 1857): Yeast converts sugar → alcohol + CO₂',
            'Penicillin (first antibiotic) discovered by Alexander Fleming (1929)',
            'Pasteurisation: Heating milk to ~70°C for 15–30 seconds and suddenly chilling it'
          ],
          questions: [
            {
              id: 'c8-s-1-q1',
              exercise: 'NCERT Exercise • Q4',
              question: 'Can microorganisms be seen with the naked eye? If not, how can they be seen?',
              steps: [
                'Microorganisms are extremely small living organisms that cannot be seen with the unaided naked eye.',
                'Some (like bread mould fungi) can be seen with a magnifying glass, while bacteria and protozoa require a microscope.'
              ],
              answer: 'No, they cannot be seen with the naked eye; they are observed using a microscope (or magnifying glass for bread mould).'
            },
            {
              id: 'c8-s-1-q2',
              exercise: 'NCERT Exercise • Q7',
              question: 'Write 10 lines on the usefulness of microorganisms in our lives.',
              steps: [
                '1. Lactobacillus bacteria help set curd from milk.',
                '2. Yeast is used in baking bread, cakes, and pastries (releases CO₂).',
                '3. Yeast produces alcohol and wine via fermentation.',
                '4. Bacteria and fungi decompose organic waste into nutrient-rich manure.',
                '5. Antibiotics like penicillin and streptomycin are made from microbes.',
                '6. Vaccines made from weakened microbes protect against polio, cholera, and hepatitis.',
                '7. Rhizobium bacteria fix atmospheric nitrogen to enrich soil fertility.'
              ],
              answer: 'Microorganisms are vital for curd making, baking, fermentation, composting, antibiotics, vaccines, and nitrogen fixation.'
            }
          ],
          quiz: [
            {
              q: 'Which microorganism causes malaria?',
              options: ['Bacteria', 'Virus', 'Protozoa (Plasmodium)', 'Fungus'],
              correct: 2,
              explanation: 'Malaria is caused by the protozoan Plasmodium, transmitted by female Anopheles mosquitoes.'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Force and Pressure',
          summary: 'Contact and non-contact forces, net force, pressure exerted by solids, liquids, and gases (atmospheric pressure).',
          formulas: [
            'Pressure = Force / Area  (P = F / A)',
            'SI Unit of Force: Newton (N)',
            'SI Unit of Pressure: Pascal (Pa) = 1 N/m²',
            'Liquid pressure increases with depth and acts equally in all directions at the same depth'
          ],
          questions: [
            {
              id: 'c8-s-2-q1',
              exercise: 'NCERT Exercise • Q4',
              question: 'An archer stretches her bow while taking aim at the target. She then releases the arrow. Explain the forces involved.',
              steps: [
                'To stretch the bow, the archer applies muscular force, which changes the shape of the bow.',
                'The muscular force is a contact force.',
                'After releasing, the arrow moves forward and falls toward the ground due to the non-contact force of gravity (and slows slightly due to air friction).'
              ],
              answer: 'Muscular force (contact) stretches the bow and shoots the arrow; gravitational force (non-contact) pulls the arrow downward.'
            },
            {
              id: 'c8-s-2-q2',
              exercise: 'NCERT Exercise • Numerical Practice',
              question: 'Why do school bags have wide straps instead of thin strings?',
              steps: [
                'Pressure = Force / Area.',
                'For the same weight (force) of books, a wider strap increases the contact area on the shoulders.',
                'Increasing the area reduces the pressure on the shoulders, making the bag comfortable to carry.'
              ],
              answer: 'Wide straps increase the surface area over which weight acts, thereby reducing pressure on the shoulders.'
            }
          ],
          quiz: [
            {
              q: 'What is the SI unit of pressure?',
              options: ['Newton', 'Joule', 'Pascal', 'Watt'],
              correct: 2,
              explanation: 'Pressure is Force per unit Area (N/m²), known as Pascal (Pa).'
            }
          ]
        }
      ]
    },
    {
      id: 'social',
      name: 'Social Science',
      book: 'Our Pasts III, Resources & Development, Social and Political Life III',
      icon: '🌍',
      description: 'The Revolt of 1857, resources & conservation, Indian Constitution, and secularism.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The Indian Constitution (Civics)',
          summary: 'Why a country needs a Constitution and the key features of the Indian Constitution: Federalism, Parliamentary Form, Separation of Powers, Fundamental Rights, and Secularism.',
          formulas: [
            'Chairman of Drafting Committee: Dr. B.R. Ambedkar',
            'Adopted on: 26 November 1949 | Came into effect: 26 January 1950',
            '6 Fundamental Rights: Equality, Freedom, Against Exploitation, Freedom of Religion, Cultural & Educational, Constitutional Remedies'
          ],
          questions: [
            {
              id: 'c8-ss-1-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'Why does a democratic country need a Constitution?',
              steps: [
                'It lays out the ideals and values that citizens aspire to live by.',
                'It defines the nature of a country’s political system and guards against misuse of power by leaders.',
                'It protects minority groups from domination by the majority and guarantees Fundamental Rights to every citizen.'
              ],
              answer: 'A Constitution defines political rules, limits government power, protects minority rights, and guarantees Fundamental Rights.'
            }
          ],
          quiz: [
            {
              q: 'Who is known as the Father of the Indian Constitution?',
              options: ['Mahatma Gandhi', 'Dr. Rajendra Prasad', 'Dr. B.R. Ambedkar', 'Sardar Patel'],
              correct: 2,
              explanation: 'Dr. Bhimrao Ramji Ambedkar chaired the Constitution Drafting Committee.'
            }
          ]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      book: 'Honeydew & It So Happened',
      icon: '📖',
      description: 'Stories, poetry appreciation, comprehension, and writing practice.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The Best Christmas Present in the World',
          summary: 'A touching anti-war story by Michael Morpurgo about an old roll-top desk letter written by British captain Jim Macpherson during the 1914 Christmas truce.',
          formulas: [
            'Author: Michael Morpurgo',
            'Setting: World War I Christmas Truce (December 1914) between British and German soldiers'
          ],
          questions: [
            {
              id: 'c8-e-1-q1',
              exercise: 'Comprehension Check • Q1',
              question: 'What did the author find in a junk shop?',
              steps: [
                'The author found an early nineteenth-century roll-top desk made of oak in a junk shop in Bridport.',
                'Although it was in bad condition with scorch marks, he bought it to restore it.'
              ],
              answer: 'The author found a damaged nineteenth-century oak roll-top desk in a junk shop.'
            }
          ],
          quiz: [
            {
              q: 'What game did the British and German soldiers play in No Man’s Land on Christmas?',
              options: ['Cricket', 'Football', 'Chess', 'Hockey'],
              correct: 1,
              explanation: 'They played a friendly football match between Tommy and Fritz.'
            }
          ]
        }
      ]
    },
    {
      id: 'hindi',
      name: 'Hindi',
      book: 'Vasant Bhag 3 (वसंत भाग 3)',
      icon: '🪔',
      description: 'ध्वनि, लाख की चूड़ियाँ, बस की यात्रा, दीवानों की हस्ती और व्याकरण।',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'लाख की चूड़ियाँ',
          summary: 'कामतानाथ द्वारा रचित यह कहानी मशीनीकरण के दौर में हस्तशिल्प कारीगरों (बदलू मनिहार) के जीवन और रोज़गार पर पड़ने वाले प्रभाव को संवेदनशील ढंग से प्रस्तुत करती है।',
          formulas: [
            'लेखक: कामतानाथ',
            'मुख्य पात्र: बदलू (मनिहार) और लेखक (बचपन का लल्ला)'
          ],
          questions: [
            {
              id: 'c8-h-1-q1',
              exercise: 'कहानी से • प्रश्न 1',
              question: 'बचपन में लेखक अपने मामा के गाँव चाव से क्यों जाता था और बदलू को "बदलू मामा" न कहकर "बदलू काका" क्यों कहता था?',
              steps: [
                'बचपन में बदलू लेखक को लाख की सुंदर रंग-बिरंगी गोलियाँ बनाकर देता था, इसलिए वह चाव से मामा के गाँव जाता था।',
                'गाँव के सभी बच्चे बदलू को "बदलू काका" कहकर पुकारते थे, इसलिए लेखक भी उसे काका ही कहता था।'
              ],
              answer: 'लाख की रंग-बिरंगी गोलियों के कारण लेखक गाँव जाता था और गाँव के बच्चों की तरह उसे बदलू काका कहता था।'
            }
          ],
          quiz: [
            {
              q: 'बदलू किस चीज़ की चूड़ियाँ बनाता था?',
              options: ['काँच की', 'लाख की', 'प्लास्टिक की', 'सोने की'],
              correct: 1,
              explanation: 'बदलू गाँव में लाख की सुंदर चूड़ियाँ बनाने वाला कारीगर था।'
            }
          ]
        }
      ]
    }
  ]
};
