export const class7Data = {
  id: '7',
  name: 'Class 7',
  tagline: 'Core middle-school mastery in Integers, Acids & Bases, History & Grammar',
  accent: '#059669',
  soft: '#d1fae5',
  subjects: [
    {
      id: 'maths',
      name: 'Mathematics',
      book: 'NCERT Class 7 Mathematics',
      icon: '📐',
      description: 'Integers, fractions, simple equations, lines & angles, triangles, and percentages.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Integers',
          summary: 'Addition, subtraction, multiplication, and division of positive and negative integers along with closure, commutative, associative, and distributive properties.',
          formulas: [
            '(+) × (+) = (+)  and  (−) × (−) = (+)',
            '(+) × (−) = (−)  and  (−) × (+) = (−)',
            'Additive inverse of a is (−a), because a + (−a) = 0',
            'Distributive property: a × (b + c) = (a × b) + (a × c)'
          ],
          questions: [
            {
              id: 'c7-m-1-q1',
              exercise: 'Exercise 1.1 • Q1',
              question: 'Write down a pair of integers whose: (a) sum is −7 (b) difference is −10 (c) sum is 0.',
              steps: [
                '(a) Choose two integers whose sum equals −7, e.g., (−10) + 3 = −7 (or −5 + (−2) = −7).',
                '(b) Choose two integers whose difference equals −10, e.g., (−12) − (−2) = −12 + 2 = −10.',
                '(c) Any integer and its additive inverse sum to 0, e.g., 5 + (−5) = 0.'
              ],
              answer: '(a) (−10, 3), (b) (−12, −2), (c) (5, −5)'
            },
            {
              id: 'c7-m-1-q2',
              exercise: 'Exercise 1.2 • Q5',
              question: 'Find the product using suitable properties: 26 × (−48) + (−48) × (−36).',
              steps: [
                'Observe that (−48) is common in both terms.',
                'Apply the distributive property: a × b + b × c = b × (a + c).',
                'Take (−48) common: (−48) × [26 + (−36)].',
                'Simplify inside the bracket: 26 − 36 = −10.',
                'Multiply: (−48) × (−10) = 480.'
              ],
              answer: '480'
            }
          ],
          quiz: [
            {
              q: 'What is the value of (−1) × (−1) × (−1) × (−1) × (−1)?',
              options: ['1', '−1', '5', '−5'],
              correct: 1,
              explanation: 'An odd number of negative signs multiplied together gives a negative product: −1.'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Simple Equations',
          summary: 'Setting up algebraic equations from word problems and solving linear equations in one variable by balancing or transposing terms.',
          formulas: [
            'Transposing +a to the other side makes it −a',
            'Transposing ×a to the other side makes it ÷a (for a ≠ 0)',
            'Always check the solution by substituting back into LHS and RHS'
          ],
          questions: [
            {
              id: 'c7-m-2-q1',
              exercise: 'Exercise 4.2 • Q4(a)',
              question: 'Solve the equation: 10p = 100.',
              steps: [
                'Given equation: 10p = 100.',
                'Divide both sides by 10: (10p) / 10 = 100 / 10.',
                'Simplify: p = 10.'
              ],
              answer: 'p = 10'
            },
            {
              id: 'c7-m-2-q2',
              exercise: 'Exercise 4.3 • Q1(b)',
              question: 'Set up an equation and solve: One-fifth of a number minus 4 gives 3.',
              steps: [
                'Let the unknown number be x.',
                'One-fifth of the number is x/5. Subtracting 4 gives 3: (x/5) − 4 = 3.',
                'Transpose −4 to RHS: x/5 = 3 + 4 = 7.',
                'Multiply both sides by 5: x = 7 × 5 = 35.'
              ],
              answer: 'Equation: (x/5) − 4 = 3; Number x = 35'
            }
          ],
          quiz: [
            {
              q: 'If 3x + 5 = 20, what is the value of x?',
              options: ['3', '5', '15', '25'],
              correct: 1,
              explanation: '3x = 20 − 5 = 15, so x = 15 ÷ 3 = 5.'
            }
          ]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'The Triangle and its Properties',
          summary: 'Medians, altitudes, exterior angle property, angle sum property of a triangle, and Pythagoras theorem for right-angled triangles.',
          formulas: [
            'Angle Sum Property: ∠A + ∠B + ∠C = 180°',
            'Exterior Angle = Sum of two interior opposite angles',
            'Triangle Inequality: Sum of any two sides > third side',
            'Pythagoras Theorem: Hypotenuse² = Base² + Perpendicular²'
          ],
          questions: [
            {
              id: 'c7-m-3-q1',
              exercise: 'Exercise 6.3 • Q1',
              question: 'In ΔABC, ∠A = 50° and ∠B = 60°. Find the unknown angle ∠C.',
              steps: [
                'By Angle Sum Property of a triangle: ∠A + ∠B + ∠C = 180°.',
                'Substitute given values: 50° + 60° + ∠C = 180°.',
                '110° + ∠C = 180°.',
                '∠C = 180° − 110° = 70°.'
              ],
              answer: '∠C = 70°'
            },
            {
              id: 'c7-m-3-q2',
              exercise: 'Exercise 6.5 • Q1',
              question: 'PQR is a triangle, right-angled at P. If PQ = 10 cm and PR = 24 cm, find QR.',
              steps: [
                'Since ΔPQR is right-angled at P, the side opposite to ∠P is the hypotenuse QR.',
                'By Pythagoras property: QR² = PQ² + PR².',
                'QR² = 10² + 24² = 100 + 576 = 676.',
                'Taking square root: QR = √676 = 26 cm.'
              ],
              answer: 'QR = 26 cm'
            }
          ],
          quiz: [
            {
              q: 'If two angles of a triangle are 45° and 45°, what kind of triangle is it?',
              options: ['Equilateral', 'Isosceles right-angled', 'Obtuse-angled', 'Scalene'],
              correct: 1,
              explanation: 'The third angle is 180° − 90° = 90°, and two angles are equal, so it is an isosceles right-angled triangle.'
            }
          ]
        }
      ]
    },
    {
      id: 'science',
      name: 'Science',
      book: 'NCERT Class 7 Science',
      icon: '🔬',
      description: 'Nutrition in plants & animals, heat, acids-bases-salts, respiration, and light.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Nutrition in Plants',
          summary: 'Autotrophic and heterotrophic nutrition, photosynthesis equation, role of chlorophyll and stomata, and replenishment of soil nutrients.',
          formulas: [
            'Photosynthesis: Carbon dioxide + Water —(Sunlight / Chlorophyll)→ Carbohydrate (Glucose) + Oxygen',
            '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
            'Rhizobium bacteria in leguminous root nodules fix atmospheric nitrogen'
          ],
          questions: [
            {
              id: 'c7-s-1-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'Why do organisms take food?',
              steps: [
                'All living organisms require energy to carry out life processes like movement, breathing, and digestion.',
                'Food provides raw materials for body growth and building new cells.',
                'Nutrients in food also help repair damaged body parts and build resistance against diseases.'
              ],
              answer: 'Organisms take food to obtain energy, grow, repair damaged tissues, and stay healthy.'
            },
            {
              id: 'c7-s-1-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'Distinguish between a parasite and a saprotroph.',
              steps: [
                'Parasite: Lives on or inside another living organism (host) and derives ready-made food from it, often harming the host (e.g., Cuscuta / Amarbel).',
                'Saprotroph: Absorbs nutrients from dead and decaying organic matter by secreting digestive juices onto it (e.g., Fungi / Mushrooms).'
              ],
              answer: 'Parasites feed on living hosts (e.g., Cuscuta), whereas saprotrophs feed on dead and decaying matter (e.g., Mushrooms).'
            }
          ],
          quiz: [
            {
              q: 'Which gas is released during photosynthesis?',
              options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'],
              correct: 2,
              explanation: 'Plants take in carbon dioxide and water to produce glucose and release oxygen.'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Acids, Bases and Salts',
          summary: 'Properties of acids and bases, natural indicators (litmus, turmeric, china rose), neutralisation reaction, and everyday applications.',
          formulas: [
            'Acids: Sour taste, turn blue litmus → red',
            'Bases: Bitter taste, soapy feel, turn red litmus → blue',
            'Neutralisation: Acid + Base → Salt + Water + Heat',
            'HCl + NaOH → NaCl + H₂O'
          ],
          questions: [
            {
              id: 'c7-s-2-q1',
              exercise: 'NCERT Exercise • Q4',
              question: 'Ammonia is found in many household products, such as window cleaners. It turns red litmus blue. What is its nature?',
              steps: [
                'Indicators change colour depending on whether a substance is acidic or basic.',
                'Bases turn red litmus paper blue.',
                'Since ammonia turns red litmus blue, it is basic in nature.'
              ],
              answer: 'Ammonia is basic in nature.'
            },
            {
              id: 'c7-s-2-q2',
              exercise: 'NCERT Exercise • Q6',
              question: 'Explain why an antacid tablet is taken when you suffer from acidity.',
              steps: [
                'Our stomach produces hydrochloric acid (HCl) to help digest food.',
                'Excess acid causes indigestion and a burning pain called acidity.',
                'An antacid contains a mild base such as Milk of Magnesia (magnesium hydroxide), which neutralises the excess acid and gives relief.'
              ],
              answer: 'Antacids contain a mild base that neutralises excess hydrochloric acid in the stomach.'
            }
          ],
          quiz: [
            {
              q: 'What colour does turmeric indicator show when mixed with a basic soap solution?',
              options: ['Yellow', 'Reddish-brown', 'Green', 'Blue'],
              correct: 1,
              explanation: 'Turmeric stays yellow in acidic/neutral solutions and turns reddish-brown in basic solutions.'
            }
          ]
        }
      ]
    },
    {
      id: 'social',
      name: 'Social Science',
      book: 'Our Pasts II, Our Environment & Social and Political Life II',
      icon: '🌍',
      description: 'Medieval Indian history, interior of the Earth, air, water, and state government.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Environment (Geography)',
          summary: 'Natural and human-made components of environment, lithosphere, hydrosphere, atmosphere, biosphere, and ecosystem.',
          formulas: [
            '4 Domains: Lithosphere (land), Hydrosphere (water), Atmosphere (air), Biosphere (life zone)',
            'World Environment Day is celebrated every year on 5 June'
          ],
          questions: [
            {
              id: 'c7-ss-1-q1',
              exercise: 'NCERT Exercise • Q1(i)',
              question: 'What is an ecosystem?',
              steps: [
                'All plants, animals, and human beings depend on their immediate surroundings and on each other.',
                'This relation between the living organisms, as well as the relation between the organisms and their physical surroundings, forms an ecosystem.',
                'Examples include a pond, desert, forest, or grassland ecosystem.'
              ],
              answer: 'An ecosystem is a system formed by the interaction of all living organisms with each other and with the physical environment in which they live.'
            }
          ],
          quiz: [
            {
              q: 'Which is NOT a natural ecosystem?',
              options: ['Desert', 'Aquarium', 'Forest', 'Lake'],
              correct: 1,
              explanation: 'An aquarium is a human-made ecosystem, whereas deserts, forests, and lakes are natural.'
            }
          ]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      book: 'Honeycomb & An Alien Hand',
      icon: '📖',
      description: 'Prose stories, poems, comprehension, and writing skills.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Three Questions',
          summary: 'Leo Tolstoy’s timeless parable about a king seeking the most important time, the most important person, and the most important work—learning that the present moment and doing good right now matter most.',
          formulas: [
            '1st Answer: The most important time is NOW (the present)',
            '2nd Answer: The most important person is the one you are with right now',
            '3rd Answer: The most important business is to do good to that person'
          ],
          questions: [
            {
              id: 'c7-e-1-q1',
              exercise: 'Comprehension Check • Q1',
              question: 'Why did the king want to know answers to three questions?',
              steps: [
                'The king believed that if he always knew the right time to begin everything, the right people to listen to, and the most important thing to do, he would never fail in anything he undertook.'
              ],
              answer: 'The king wanted to know the answers so that he would never fail in anything he undertook.'
            }
          ],
          quiz: [
            {
              q: 'Who ultimately answered the king’s three questions through real-life events?',
              options: ['His ministers', 'A wise hermit', 'A court astrologer', 'A soldier'],
              correct: 1,
              explanation: 'The wise hermit explained the answers using the king’s own kind actions toward the wounded man.'
            }
          ]
        }
      ]
    },
    {
      id: 'hindi',
      name: 'Hindi',
      book: 'Vasant Bhag 2 (वसंत भाग 2)',
      icon: '🪔',
      description: 'हम पंछी उन्मुक्त गगन के, हिमालय की बेटियाँ, कठपुतली व व्याकरण।',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'हम पंछी उन्मुक्त गगन के',
          summary: 'कवि शिवमंगल सिंह "सुमन" की यह कविता आज़ादी के महत्व को दर्शाती है—पक्षी सोने के पिंजरे की सुख-सुविधाओं से अधिक खुले आकाश में उड़ने को महत्व देते हैं।',
          formulas: [
            'कवि: शिवमंगल सिंह "सुमन"',
            'मूल संदेश: स्वतंत्रता हर प्राणी का जन्मसिद्ध अधिकार है'
          ],
          questions: [
            {
              id: 'c7-h-1-q1',
              exercise: 'कविता से • प्रश्न 1',
              question: 'हर तरह की सुख-सुविधाएँ पाकर भी पक्षी पिंजरे में बंद क्यों नहीं रहना चाहते?',
              steps: [
                'पक्षियों को खुले आकाश में आज़ादी से उड़ना पसंद है।',
                'पिंजरे में सोने की कटोरी में मैदा खाने से अधिक उन्हें नीम की कड़वी निबौरी खाना और बहता जल पीना प्रिय है।',
                'कैद में रहने से उनकी उड़ने की स्वाभाविक गति और स्वतंत्रता नष्ट हो जाती है।'
              ],
              answer: 'क्योंकि पक्षियों को अपनी स्वतंत्रता और खुले आकाश में उड़ना किसी भी सुख-सुविधा से अधिक प्रिय है।'
            }
          ],
          quiz: [
            {
              q: 'पक्षी किस प्रकार का जल पीना पसंद करते हैं?',
              options: ['तालाब का रुका जल', 'सोने की कटोरी का जल', 'बहता हुआ नदी-झरनों का जल', 'बोतल का जल'],
              correct: 2,
              explanation: 'कविता में पक्षी कहते हैं—"हम बहता जल पीनेवाले"।'
            }
          ]
        }
      ]
    }
  ]
};
