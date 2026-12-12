export const class9Data = {
  id: '9',
  name: 'Class 9',
  tagline: 'High school foundation in Polynomials, Motion, Gravitation & Civics',
  accent: '#d97706',
  soft: '#fef3c7',
  subjects: [
    {
      id: 'maths',
      name: 'Mathematics',
      book: 'NCERT Class 9 Mathematics',
      icon: '📐',
      description: 'Number systems, polynomials, coordinate geometry, lines & angles, triangles, and Heron’s formula.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Number Systems',
          summary: 'Rational and irrational numbers, real numbers and their decimal expansions, representing real numbers on the number line, rationalising denominators, and laws of exponents.',
          formulas: [
            'Rational number = p/q (p, q ∈ ℤ, q ≠ 0); Decimal is terminating or non-terminating recurring',
            'Irrational number: Non-terminating non-recurring decimal (e.g., √2, √3, π)',
            'aᵐ · aⁿ = aᵐ⁺ⁿ  |  (aᵐ)ⁿ = aᵐⁿ  |  a⁻ⁿ = 1/aⁿ',
            '(√a + √b)(√a − √b) = a − b'
          ],
          questions: [
            {
              id: 'c9-m-1-q1',
              exercise: 'Exercise 1.1 • Q2',
              question: 'Find six rational numbers between 3 and 4.',
              steps: [
                'To insert 6 rational numbers, multiply numerator and denominator of 3/1 and 4/1 by (6 + 1) = 7.',
                '3 = (3 × 7) / 7 = 21/7 and 4 = (4 × 7) / 7 = 28/7.',
                'Pick any six fractions strictly between 21/7 and 28/7.'
              ],
              answer: '22/7, 23/7, 24/7, 25/7, 26/7, 27/7'
            },
            {
              id: 'c9-m-1-q2',
              exercise: 'Exercise 1.4 • Q5(i)',
              question: 'Rationalise the denominator of: 1 / (√7 − √6).',
              steps: [
                'Multiply numerator and denominator by the conjugate (√7 + √6).',
                'Numerator = 1 × (√7 + √6) = √7 + √6.',
                'Denominator = (√7 − √6)(√7 + √6) = (√7)² − (√6)² = 7 − 6 = 1.',
                'Simplify: (√7 + √6) / 1 = √7 + √6.'
              ],
              answer: '√7 + √6'
            }
          ],
          quiz: [
            {
              q: 'Which of the following is an irrational number?',
              options: ['√4', '0.333...', '√23', '22/7'],
              correct: 2,
              explanation: '23 is not a perfect square, so √23 has a non-terminating, non-recurring decimal expansion.'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Polynomials',
          summary: 'Polynomials in one variable, zeroes of a polynomial, factor theorem, factorisation of quadratics, and algebraic identities.',
          formulas: [
            'Remainder Theorem: When p(x) is divided by (x − a), remainder is p(a)',
            'Factor Theorem: (x − a) is a factor of p(x) iff p(a) = 0',
            '(x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx',
            'x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)'
          ],
          questions: [
            {
              id: 'c9-m-2-q1',
              exercise: 'Exercise 2.2 • Q1',
              question: 'Find the value of the polynomial 5x − 4x² + 3 at: (i) x = 0 (ii) x = −1.',
              steps: [
                'Let p(x) = 5x − 4x² + 3.',
                '(i) Substitute x = 0: p(0) = 5(0) − 4(0)² + 3 = 0 − 0 + 3 = 3.',
                '(ii) Substitute x = −1: p(−1) = 5(−1) − 4(−1)² + 3 = −5 − 4(1) + 3 = −9 + 3 = −6.'
              ],
              answer: '(i) 3, (ii) −6'
            },
            {
              id: 'c9-m-2-q2',
              exercise: 'Exercise 2.3 • Q4(i)',
              question: 'Factorise: 12x² − 7x + 1.',
              steps: [
                'Split the middle term −7x such that product = 12 × 1 = 12 and sum = −7.',
                'The two numbers are −4 and −3 (−4 × −3 = 12, −4 + (−3) = −7).',
                '12x² − 4x − 3x + 1 = 4x(3x − 1) − 1(3x − 1).',
                'Take (3x − 1) common: (3x − 1)(4x − 1).'
              ],
              answer: '(3x − 1)(4x − 1)'
            }
          ],
          quiz: [
            {
              q: 'What is the degree of a non-zero constant polynomial (e.g., 7)?',
              options: ['1', '0', 'Not defined', '2'],
              correct: 1,
              explanation: '7 can be written as 7x⁰, so the highest power of x is 0.'
            }
          ]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Heron’s Formula',
          summary: 'Finding the area of any triangle when the lengths of all three sides are known without needing the height.',
          formulas: [
            'Semi-perimeter s = (a + b + c) / 2',
            'Area of triangle = √[ s(s − a)(s − b)(s − c) ]',
            'Area of equilateral triangle of side a = (√3 / 4) a²'
          ],
          questions: [
            {
              id: 'c9-m-3-q1',
              exercise: 'Exercise 10.1 • Q1',
              question: 'A traffic signal board, indicating "SCHOOL AHEAD", is an equilateral triangle with side "a". Find its area using Heron’s formula. If its perimeter is 180 cm, what will be the area?',
              steps: [
                'Sides are a, a, a. Semi-perimeter s = (a + a + a)/2 = 3a/2.',
                'Area = √[ s(s−a)(s−a)(s−a) ] = √[ (3a/2)(a/2)(a/2)(a/2) ] = (√3 / 4)a².',
                'Given perimeter = 180 cm ⇒ 3a = 180 ⇒ a = 60 cm.',
                'Area = (√3 / 4) × 60 × 60 = 900√3 cm².'
              ],
              answer: '900√3 cm²'
            }
          ],
          quiz: [
            {
              q: 'If the sides of a triangle are 3 cm, 4 cm, and 5 cm, what is its semi-perimeter s?',
              options: ['12 cm', '6 cm', '5 cm', '7 cm'],
              correct: 1,
              explanation: 's = (3 + 4 + 5) / 2 = 12 / 2 = 6 cm.'
            }
          ]
        }
      ]
    },
    {
      id: 'science',
      name: 'Science',
      book: 'NCERT Class 9 Science',
      icon: '🔬',
      description: 'Matter in our surroundings, atoms & molecules, cell biology, motion, laws of motion, and gravitation.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Motion (Physics)',
          summary: 'Distance vs displacement, uniform and non-uniform motion, speed, velocity, acceleration, distance-time & velocity-time graphs, and the three equations of motion.',
          formulas: [
            'v = u + at',
            's = ut + ½at²',
            'v² − u² = 2as',
            'Average speed = Total distance / Total time'
          ],
          questions: [
            {
              id: 'c9-s-1-q1',
              exercise: 'NCERT Intext • Q1',
              question: 'An object has moved through a distance. Can it have zero displacement? Support your answer with an example.',
              steps: [
                'Yes, an object that has travelled a non-zero distance can have zero displacement.',
                'Displacement is the shortest straight-line distance between the initial and final positions.',
                'Example: If a runner completes one full round of a 400 m circular track and returns to the starting point, total distance = 400 m, while net displacement = 0 m.'
              ],
              answer: 'Yes; when an object returns to its starting point (e.g., completing one lap of a circular track), displacement is zero.'
            },
            {
              id: 'c9-s-1-q2',
              exercise: 'NCERT Exercise • Q1',
              question: 'A bus decreases its speed from 80 km/h to 60 km/h in 5 s. Find the acceleration of the bus.',
              steps: [
                'Convert speeds from km/h to m/s by multiplying by 5/18:',
                'Initial velocity u = 80 × (5/18) = 22.22 m/s.',
                'Final velocity v = 60 × (5/18) = 16.67 m/s.',
                'Time t = 5 s.',
                'Acceleration a = (v − u) / t = (16.67 − 22.22) / 5 = −5.55 / 5 = −1.11 m/s².'
              ],
              answer: 'a = −1.11 m/s² (negative sign indicates retardation)'
            }
          ],
          quiz: [
            {
              q: 'What does the slope of a velocity-time graph represent?',
              options: ['Distance', 'Displacement', 'Acceleration', 'Speed'],
              correct: 2,
              explanation: 'Slope of v–t graph = Δv / Δt = acceleration, while the area under the v–t graph gives displacement.'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Force and Laws of Motion (Physics)',
          summary: 'Balanced and unbalanced forces, Newton’s First, Second, and Third Laws of Motion, inertia, momentum, and conservation of momentum.',
          formulas: [
            'Momentum p = m × v  (SI unit: kg·m/s)',
            'Newton’s Second Law: F = m × a  (1 N = 1 kg·m/s²)',
            'Newton’s Third Law: Action = −Reaction (act on two different bodies)'
          ],
          questions: [
            {
              id: 'c9-s-2-q1',
              exercise: 'NCERT Exercise • Q2',
              question: 'Why is it advised to tie any luggage kept on the roof of a bus with a rope?',
              steps: [
                'Due to inertia of rest, when the bus suddenly starts moving, the luggage tends to stay at rest and may fall backward.',
                'Due to inertia of motion, when the moving bus suddenly brakes or takes a sharp turn, the luggage tends to continue moving forward or sideways and may fall off.',
                'Tying the luggage with a rope secures it against sudden changes in motion.'
              ],
              answer: 'Because of inertia of rest and inertia of motion, sudden acceleration, braking, or turning can throw untied luggage off the bus roof.'
            }
          ],
          quiz: [
            {
              q: 'Inertia of an object depends on its:',
              options: ['Velocity', 'Mass', 'Volume', 'Shape'],
              correct: 1,
              explanation: 'Mass is the measure of inertia—heavier objects resist changes in motion more strongly.'
            }
          ]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'The Fundamental Unit of Life (Biology)',
          summary: 'Discovery of the cell, prokaryotic vs eukaryotic cells, plasma membrane, osmosis, nucleus, and cell organelles (mitochondria, ER, Golgi, lysosomes, plastids).',
          formulas: [
            'Cell discovered by Robert Hooke in 1665 (cork slice)',
            'Nucleus discovered by Robert Brown (1831)',
            'Mitochondria: Powerhouse of the cell (produces ATP)'
          ],
          questions: [
            {
              id: 'c9-s-3-q1',
              exercise: 'NCERT Exercise • Q4',
              question: 'Why are lysosomes known as suicide bags of the cell?',
              steps: [
                'Lysosomes are membrane-bound sacs filled with powerful digestive enzymes.',
                'During cellular disturbance or when a cell gets damaged, lysosomes may burst.',
                'The released enzymes digest their own cell, which is why lysosomes are called suicide bags.'
              ],
              answer: 'When a cell is damaged, lysosomes can burst and their digestive enzymes digest the cell itself.'
            }
          ],
          quiz: [
            {
              q: 'Which organelle is called the "Powerhouse of the cell"?',
              options: ['Ribosome', 'Golgi apparatus', 'Mitochondria', 'Plastid'],
              correct: 2,
              explanation: 'Mitochondria release energy required for cellular activities in the form of ATP.'
            }
          ]
        }
      ]
    },
    {
      id: 'social',
      name: 'Social Science',
      book: 'India & the Contemporary World I, Contemporary India I, Democratic Politics I, Economics',
      icon: '🌍',
      description: 'French Revolution, physical features of India, constitutional design, and people as resource.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The French Revolution (History)',
          summary: 'Causes of the 1789 French Revolution, Storming of the Bastille, Estates system, Declaration of the Rights of Man, Reign of Terror, and rise of Napoleon.',
          formulas: [
            '14 July 1789: Storming of the Bastille',
            'Three Estates: 1st (Clergy), 2nd (Nobility), 3rd (Peasants, artisans, middle class—paid all taxes)',
            'Key philosophers: John Locke, Jean-Jacques Rousseau, Montesquieu'
          ],
          questions: [
            {
              id: 'c9-ss-1-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'Describe the circumstances leading to the outbreak of revolutionary protest in France.',
              steps: [
                '1. Empty Treasury & Debt: Long years of war and maintenance of the Palace of Versailles drained France’s finances under Louis XVI.',
                '2. Unjust Taxation: Only the Third Estate paid taxes (Taille and Tithe), while Clergy and Nobility enjoyed privileges.',
                '3. Subsistence Crisis: Rapid population growth and bad harvests caused bread prices to skyrocket.',
                '4. Rise of Middle Class & Enlightenment Ideas: Educated citizens inspired by Rousseau and Montesquieu demanded equality and voting by head.'
              ],
              answer: 'Financial crisis, unfair taxes on the Third Estate, severe bread shortages, and Enlightenment ideas sparked the 1789 revolution.'
            }
          ],
          quiz: [
            {
              q: 'On which date was the fortress-prison of the Bastille stormed?',
              options: ['26 January 1789', '14 July 1789', '5 May 1789', '21 September 1792'],
              correct: 1,
              explanation: 'The Bastille was stormed on 14 July 1789, now celebrated as Bastille Day in France.'
            }
          ]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      book: 'Beehive & Moments',
      icon: '📖',
      description: 'The Fun They Had, The Sound of Music, poems, and supplementary reader.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The Fun They Had',
          summary: 'Isaac Asimov’s futuristic story set in the year 2157 where Margie and Tommy discover a real printed book and reflect on human teachers and shared classrooms.',
          formulas: [
            'Author: Isaac Asimov',
            'Setting: 17 May 2157',
            'Theme: Value of human interaction, empathy, and joyful group learning in schools'
          ],
          questions: [
            {
              id: 'c9-e-1-q1',
              exercise: 'Thinking about the Text • Q1',
              question: 'What kind of teachers did Margie and Tommy have?',
              steps: [
                'Margie and Tommy lived in 2157 and did not have human teachers.',
                'They had mechanical teachers—large black computer screens kept in a room next to their bedrooms that displayed lessons, asked questions, and checked homework through a slot.'
              ],
              answer: 'They had mechanical (robotic/computer) teachers in their homes that displayed lessons on a screen and graded tests via a slot.'
            }
          ],
          quiz: [
            {
              q: 'Where did Tommy find the real printed book?',
              options: ['In the school library', 'In the attic of his house', 'In a bookstore', 'In the park'],
              correct: 1,
              explanation: 'Tommy found the old, crinkly-paged book in the attic of his house.'
            }
          ]
        }
      ]
    },
    {
      id: 'hindi',
      name: 'Hindi',
      book: 'Kshitij Bhag 1 (क्षितिज भाग 1) व कृतिका',
      icon: '🪔',
      description: 'दो बैलों की कथा, ल्हासा की ओर, कबीर की साखियाँ और व्याकरण।',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'दो बैलों की कथा',
          summary: 'मुंशी प्रेमचंद की इस प्रसिद्ध कहानी में हीरा और मोती नामक दो बैलों की गहरी मित्रता, स्वाभिमान और आज़ादी के लिए किए गए संघर्ष का मार्मिक वर्णन है।',
          formulas: [
            'लेखक: मुंशी प्रेमचंद',
            'मुख्य पात्र: हीरा, मोती (बैल) और झूरी (मालिक)',
            'संदेश: स्वतंत्रता सहज नहीं मिलती, उसके लिए संघर्ष आवश्यक है'
          ],
          questions: [
            {
              id: 'c9-h-1-q1',
              exercise: 'पाठ्यपुस्तक प्रश्न • प्रश्न 1',
              question: 'कांजीहौस में कैद पशुओं की हाजिरी क्यों ली जाती होगी?',
              steps: [
                'कांजीहौस एक ऐसा बाड़ा था जहाँ लावारिस या आवारा घूमने वाले पशुओं को बंद किया जाता था।',
                'वहाँ पशुओं की संख्या की गिनती रखने और यह सुनिश्चित करने के लिए कि कोई पशु भाग तो नहीं गया, रोज़ हाजिरी ली जाती थी।'
              ],
              answer: 'कांजीहौस में पशुओं की संख्या का हिसाब रखने और उनके भागने की जाँच करने के लिए हाजिरी ली जाती थी।'
            }
          ],
          quiz: [
            {
              q: '"दो बैलों की कथा" के लेखक कौन हैं?',
              options: ['राहुल सांकृत्यायन', 'मुंशी प्रेमचंद', 'महादेवी वर्मा', 'हरिशंकर परसाई'],
              correct: 1,
              explanation: 'यह कहानी कथा-सम्राट मुंशी प्रेमचंद द्वारा लिखी गई है।'
            }
          ]
        }
      ]
    }
  ]
};
