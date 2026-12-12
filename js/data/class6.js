export const class6Data = {
  id: '6',
  name: 'Class 6',
  tagline: 'Foundation concepts in Maths, Science, Social Studies & Languages',
  accent: '#0284c7',
  soft: '#e0f2fe',
  subjects: [
    {
      id: 'maths',
      name: 'Mathematics',
      book: 'NCERT Class 6 Maths (Ganita Prakash / Classic)',
      icon: '📐',
      description: 'Number systems, whole numbers, fractions, decimals, geometry, and mensuration.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Knowing Our Numbers',
          summary: 'Understanding place value in Indian and International systems, comparing large numbers, estimation, and Roman numerals.',
          formulas: [
            '1 Lakh = 1,00,000 = 100 Thousand',
            '1 Crore = 1,00,00,000 = 10 Million',
            '1 Metre = 100 cm = 1,000 mm',
            '1 Kilogram = 1,000 grams'
          ],
          questions: [
            {
              id: 'c6-m-1-q1',
              exercise: 'Exercise 1.1 • Q1',
              question: 'Fill in the blanks: (a) 1 lakh = ____ ten thousand. (b) 1 million = ____ hundred thousand. (c) 1 crore = ____ ten lakh.',
              steps: [
                'Write 1 lakh in digits: 1,00,000. Since 1 ten thousand = 10,000, divide 1,00,000 by 10,000 = 10.',
                'Write 1 million in digits: 1,000,000. Since 1 hundred thousand = 100,000, divide 1,000,000 by 100,000 = 10.',
                'Write 1 crore in digits: 1,00,00,000. Since 1 ten lakh = 10,00,000, divide 1,00,00,000 by 10,00,000 = 10.'
              ],
              answer: '(a) 10, (b) 10, (c) 10'
            },
            {
              id: 'c6-m-1-q2',
              exercise: 'Exercise 1.1 • Q2',
              question: 'Place commas correctly and write the numerals: Seventy-three lakh seventy-five thousand three hundred seven.',
              steps: [
                'Break the number name into Indian place-value periods: Lakhs (73), Thousands (75), Ones (307).',
                'In the Indian system, place the first comma after 3 digits from the right, and subsequent commas after every 2 digits.',
                'Combine the digits: 73,75,307.'
              ],
              answer: '73,75,307'
            },
            {
              id: 'c6-m-1-q3',
              exercise: 'Exercise 1.2 • Q4',
              question: 'Kirti bookstore sold books worth ₹2,85,891 in the first week of June and books worth ₹4,00,768 in the second week of the month. How much was the sale for the two weeks together? In which week was the sale greater and by how much?',
              steps: [
                'Sale in week 1 = ₹2,85,891; Sale in week 2 = ₹4,00,768.',
                'Total sale = 2,85,891 + 4,00,768 = ₹6,86,659.',
                'Compare the two weeks: 4,00,768 > 2,85,891, so the second week had greater sales.',
                'Difference = 4,00,768 − 2,85,891 = ₹1,14,877.'
              ],
              answer: 'Total sale = ₹6,86,659; Second week sale was greater by ₹1,14,877.'
            }
          ],
          quiz: [
            {
              q: 'How many lakhs make 1 million?',
              options: ['1 lakh', '10 lakh', '100 lakh', '1000 lakh'],
              correct: 1,
              explanation: '1 million = 10,00,000 = 10 lakh.'
            },
            {
              q: 'What is the Roman numeral for 99?',
              options: ['IC', 'XCIX', 'LXLIX', 'CII'],
              correct: 1,
              explanation: '99 = 90 + 9 = XC + IX = XCIX.'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Whole Numbers',
          summary: 'Natural numbers, whole numbers (0, 1, 2, ...), number line operations, predecessor and successor.',
          formulas: [
            'Whole Numbers (W) = {0, 1, 2, 3, ...}',
            'Successor of n = n + 1',
            'Predecessor of n = n − 1 (for n ≥ 1)'
          ],
          questions: [
            {
              id: 'c6-m-2-q1',
              exercise: 'Exercise 2.1 • Q1',
              question: 'Write the next three natural numbers after 10999.',
              steps: [
                'To find the next natural number, add 1 to the previous number.',
                '10999 + 1 = 11000',
                '11000 + 1 = 11001',
                '11001 + 1 = 11002'
              ],
              answer: '11000, 11001, 11002'
            },
            {
              id: 'c6-m-2-q2',
              exercise: 'Exercise 2.1 • Q5',
              question: 'Write the successor of: (a) 2440701 (b) 100199.',
              steps: [
                'Successor = Given number + 1.',
                '(a) 2440701 + 1 = 2440702.',
                '(b) 100199 + 1 = 100200.'
              ],
              answer: '(a) 2440702, (b) 100200'
            }
          ],
          quiz: [
            {
              q: 'Which is the smallest whole number?',
              options: ['1', '0', '-1', '10'],
              correct: 1,
              explanation: 'Whole numbers start at 0, whereas natural numbers start at 1.'
            }
          ]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Fractions & Decimals',
          summary: 'Proper, improper, and mixed fractions; equivalent fractions; addition and subtraction of like and unlike fractions.',
          formulas: [
            'Proper fraction: Numerator < Denominator',
            'Mixed to Improper: (Whole × Denominator + Numerator) / Denominator',
            'Equivalent fractions: Multiply or divide numerator & denominator by the same non-zero number'
          ],
          questions: [
            {
              id: 'c6-m-3-q1',
              exercise: 'Exercise 7.4 • Q1',
              question: 'Write shaded portions as fractions and arrange them in ascending order: 3/8, 6/8, 4/8, 1/8.',
              steps: [
                'All four fractions have the same denominator (8), so they are like fractions.',
                'For like fractions, compare the numerators directly: 1 < 3 < 4 < 6.',
                'Arrange from smallest to largest.'
              ],
              answer: '1/8 < 3/8 < 4/8 < 6/8'
            },
            {
              id: 'c6-m-3-q2',
              exercise: 'Exercise 7.6 • Q1',
              question: 'Solve: 2/3 + 1/7.',
              steps: [
                'Find the LCM of denominators 3 and 7. Since both are prime, LCM = 3 × 7 = 21.',
                'Convert each fraction to denominator 21: 2/3 = (2×7)/(3×7) = 14/21 and 1/7 = (1×3)/(7×3) = 3/21.',
                'Add the numerators: (14 + 3)/21 = 17/21.'
              ],
              answer: '17/21'
            }
          ],
          quiz: [
            {
              q: 'Which fraction is equivalent to 3/5?',
              options: ['6/15', '9/15', '12/25', '6/8'],
              correct: 1,
              explanation: 'Multiply both numerator and denominator of 3/5 by 3 to get 9/15.'
            }
          ]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Mensuration',
          summary: 'Calculating perimeter and area of closed figures such as rectangles, squares, and regular polygons.',
          formulas: [
            'Perimeter of Rectangle = 2 × (Length + Breadth)',
            'Perimeter of Square = 4 × Side',
            'Area of Rectangle = Length × Breadth',
            'Area of Square = Side × Side'
          ],
          questions: [
            {
              id: 'c6-m-4-q1',
              exercise: 'Exercise 10.1 • Q2',
              question: 'The lid of a rectangular box of sides 40 cm by 10 cm is sealed all round with tape. What is the length of the tape required?',
              steps: [
                'Length of the lid (l) = 40 cm, Breadth (b) = 10 cm.',
                'The tape goes all around the boundary, so we need the perimeter.',
                'Perimeter = 2 × (l + b) = 2 × (40 + 10) = 2 × 50 = 100 cm (or 1 m).'
              ],
              answer: '100 cm (or 1 m)'
            },
            {
              id: 'c6-m-4-q2',
              exercise: 'Exercise 10.3 • Q5',
              question: 'What is the cost of tiling a rectangular plot of land 500 m long and 200 m wide at the rate of ₹8 per hundred sq m?',
              steps: [
                'Area of rectangular plot = Length × Breadth = 500 m × 200 m = 1,00,000 sq m.',
                'Cost per 100 sq m = ₹8.',
                'Total cost = (1,00,000 ÷ 100) × 8 = 1,000 × 8 = ₹8,000.'
              ],
              answer: '₹8,000'
            }
          ],
          quiz: [
            {
              q: 'If the side of a square is 6 cm, what is its area?',
              options: ['24 sq cm', '36 sq cm', '12 sq cm', '18 sq cm'],
              correct: 1,
              explanation: 'Area of square = side × side = 6 × 6 = 36 sq cm.'
            }
          ]
        }
      ]
    },
    {
      id: 'science',
      name: 'Science',
      book: 'NCERT Class 6 Science (Curiosity / Classic)',
      icon: '🔬',
      description: 'Components of food, sorting materials, separation of substances, magnets, and electricity.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Components of Food',
          summary: 'Major nutrients in our food (carbohydrates, proteins, fats, vitamins, minerals), dietary fibres, water, and deficiency diseases.',
          formulas: [
            'Starch test: Iodine solution turns blue-black',
            'Protein test: Copper sulphate + Caustic soda turns violet',
            'Balanced diet = Adequate amounts of all nutrients + roughage + water'
          ],
          questions: [
            {
              id: 'c6-s-1-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'Name the major nutrients in our food.',
              steps: [
                'Food contains essential chemical substances required by the body for energy, growth, and repair.',
                'The five major nutrients are Carbohydrates, Proteins, Fats, Vitamins, and Minerals.',
                'In addition, our body needs dietary fibres (roughage) and water.'
              ],
              answer: 'Carbohydrates, Proteins, Fats, Vitamins, and Minerals (plus roughage and water).'
            },
            {
              id: 'c6-s-1-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'Name the following: (a) Nutrients which mainly give energy. (b) Nutrients needed for growth and maintenance. (c) A vitamin required for maintaining good eyesight.',
              steps: [
                '(a) Carbohydrates and fats are energy-giving foods.',
                '(b) Proteins are body-building nutrients required for growth and tissue repair.',
                '(c) Vitamin A keeps our skin and eyes healthy.'
              ],
              answer: '(a) Carbohydrates and Fats, (b) Proteins, (c) Vitamin A'
            }
          ],
          quiz: [
            {
              q: 'Deficiency of Vitamin C causes which disease?',
              options: ['Rickets', 'Scurvy', 'Goitre', 'Beri-beri'],
              correct: 1,
              explanation: 'Vitamin C deficiency causes Scurvy (bleeding gums and slow-healing wounds).'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Electricity and Circuits',
          summary: 'Electric cell, bulb, closed and open electric circuits, electric switch, conductors, and insulators.',
          formulas: [
            'Electric cell has 2 terminals: Positive (+) metal cap & Negative (−) metal disc',
            'Current flows only in a closed circuit from + to − terminal',
            'Conductors allow current (Copper, Aluminium); Insulators block current (Rubber, Plastic)'
          ],
          questions: [
            {
              id: 'c6-s-2-q1',
              exercise: 'NCERT Exercise • Q3',
              question: 'Why should an electrician use rubber gloves while repairing an electric switch at your home?',
              steps: [
                'The human body is a good conductor of electricity.',
                'Rubber is an electrical insulator that does not allow electric current to pass through it.',
                'Wearing rubber gloves protects the electrician from getting an electric shock.'
              ],
              answer: 'Rubber is an insulator, so rubber gloves prevent electric current from passing into the electrician’s body and protect against electric shock.'
            },
            {
              id: 'c6-s-2-q2',
              exercise: 'NCERT Exercise • Q6',
              question: 'What is the purpose of using an electric switch? Name some electrical gadgets that have switches built into them.',
              steps: [
                'An electric switch is a simple device that either breaks the circuit (OFF) or completes it (ON).',
                'It allows us to safely turn electrical appliances on or off whenever needed.',
                'Examples of gadgets with built-in switches: torch, table fan, mixer-grinder, television, and microwave.'
              ],
              answer: 'A switch makes or breaks an electric circuit. Gadgets: torch, fan, TV, mixer-grinder.'
            }
          ],
          quiz: [
            {
              q: 'Which of the following is a conductor of electricity?',
              options: ['Dry wood', 'Plastic scale', 'Copper wire', 'Rubber eraser'],
              correct: 2,
              explanation: 'Metals like copper allow electric current to pass easily, making them good conductors.'
            }
          ]
        }
      ]
    },
    {
      id: 'social',
      name: 'Social Science',
      book: 'History, Geography & Civics (Class 6)',
      icon: '🌍',
      description: 'Early civilizations, Earth in the solar system, diversity, and local governance.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The Earth in the Solar System',
          summary: 'Stars, constellations, planets of the Solar System, the Sun, Earth as a unique planet, Moon, asteroids, and meteoroids.',
          formulas: [
            '8 Planets order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune',
            'Light from the Sun takes ~8 minutes to reach Earth',
            'Moon takes ~27 days to complete one spin and one orbit around Earth'
          ],
          questions: [
            {
              id: 'c6-ss-1-q1',
              exercise: 'NCERT Exercise • Q1(b)',
              question: 'Why is the Earth called a "unique planet"?',
              steps: [
                'Conditions favourable to support life are found only on Earth.',
                'Earth is neither too hot nor too cold (Goldilocks distance from the Sun).',
                'It has liquid water and an atmosphere rich in life-supporting oxygen.'
              ],
              answer: 'Earth has moderate temperature, water, and oxygen-rich air needed to support life.'
            },
            {
              id: 'c6-ss-1-q2',
              exercise: 'NCERT Exercise • Q1(e)',
              question: 'What is the Universe?',
              steps: [
                'A galaxy is a huge system of billions of stars and clouds of dust and gases.',
                'Millions of such galaxies together make up the Universe.',
                'The Earth and our Solar System belong to the Milky Way (Akash Ganga) galaxy.'
              ],
              answer: 'The Universe is the vast expanse containing millions of galaxies, stars, planets, dust, and gases.'
            }
          ],
          quiz: [
            {
              q: 'Which planet is known as "Earth’s twin"?',
              options: ['Mars', 'Venus', 'Mercury', 'Jupiter'],
              correct: 1,
              explanation: 'Venus is called Earth’s twin because its size and shape are very similar to Earth.'
            }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Understanding Diversity (Civics)',
          summary: 'Cultural, linguistic, and geographical diversity in India and how diversity enriches our lives.',
          formulas: [
            'Unity in Diversity — phrase coined by Jawaharlal Nehru in "The Discovery of India"',
            'Diversity arises from geography, history, climate, and cultural exchange'
          ],
          questions: [
            {
              id: 'c6-ss-2-q1',
              exercise: 'NCERT Exercise • Q3',
              question: 'What do you think living in India with its rich heritage of diversity adds to your life?',
              steps: [
                'We learn different languages, try diverse foods, and celebrate many festivals.',
                'Exposure to varied traditions makes us more tolerant, respectful, and open-minded.',
                'Different regional crafts, music, and stories enrich India’s shared culture.'
              ],
              answer: 'Diversity enriches our lives with varied languages, foods, festivals, and mutual respect.'
            }
          ],
          quiz: [
            {
              q: 'Who coined the phrase "Unity in Diversity" for India?',
              options: ['Mahatma Gandhi', 'Jawaharlal Nehru', 'Dr. B.R. Ambedkar', 'Rabindranath Tagore'],
              correct: 1,
              explanation: 'Pandit Jawaharlal Nehru used the phrase in his book "The Discovery of India".'
            }
          ]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      book: 'Honeysuckle & A Pact with the Sun',
      icon: '📖',
      description: 'Prose, poetry comprehension, vocabulary, and moral stories.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Who Did Patrick’s Homework?',
          summary: 'A fun story by Carol Moore about a boy named Patrick who hates homework until a tiny elf helps him—only for Patrick to end up doing all the hard work himself!',
          formulas: [
            'Theme: Self-help and hard work bring real success',
            'Key Vocabulary: Ignoramus (an ignorant person), Glitch (a small fault), Mystery (secret)'
          ],
          questions: [
            {
              id: 'c6-e-1-q1',
              exercise: 'Working with the Text • Q1',
              question: 'What did Patrick think his cat was playing with? What was it really?',
              steps: [
                'Patrick saw his cat grabbing and playing with something small.',
                'At first, Patrick thought it was a little doll.',
                'When he took it away, he discovered it was actually a tiny man (an elf) wearing a little woollen shirt and tall hat.'
              ],
              answer: 'Patrick thought his cat was playing with a little doll, but it was really a tiny man (an elf).'
            },
            {
              id: 'c6-e-1-q2',
              exercise: 'Working with the Text • Q5',
              question: 'Who do you think did Patrick’s homework — the little man, or Patrick himself? Give reasons.',
              steps: [
                'The little elf did not know English words, maths tables, or human history.',
                'He kept asking Patrick to look up words in the dictionary, read books from the library, and guide him.',
                'Therefore, Patrick worked hard late into the night and actually did his homework himself.'
              ],
              answer: 'Patrick himself did his homework because he had to look up words, read books, and solve sums to help the elf.'
            }
          ],
          quiz: [
            {
              q: 'How many days did the semester last for which the elf agreed to help Patrick?',
              options: ['15 days', '30 days', '35 days', '50 days'],
              correct: 2,
              explanation: 'Patrick asked the elf to do his homework until the end of the semester, which was 35 days.'
            }
          ]
        }
      ]
    },
    {
      id: 'hindi',
      name: 'Hindi',
      book: 'Vasant Bhag 1 (वसंत भाग 1)',
      icon: '🪔',
      description: 'कविताएँ, कहानियाँ, व्याकरण और पाठ आधारित प्रश्न-उत्तर।',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'वह चिड़िया जो (कविता)',
          summary: 'कवि केदारनाथ अग्रवाल की इस कविता में नीले पंखों वाली एक छोटी, संतोषी और साहसी चिड़िया के माध्यम से प्रकृति से प्रेम और संतोष की भावना को दर्शाया गया है।',
          formulas: [
            'कवि: केदारनाथ अग्रवाल',
            'मुख्य भाव: संतोष, प्रकृति-प्रेम और साहस',
            'शब्दार्थ: जुंडी (ज्वार की बालियाँ), गरबीली (गर्व करने वाली), विजन (एकांत जंगल)'
          ],
          questions: [
            {
              id: 'c6-h-1-q1',
              exercise: 'कविता से • प्रश्न 1',
              question: 'कविता पढ़कर तुम्हारे मन में चिड़िया का जो चित्र उभरता है, उस चित्र का वर्णन अपने शब्दों में कीजिए।',
              steps: [
                'कविता के अनुसार चिड़िया छोटे आकार की है और उसके पंख नीले रंग के हैं।',
                'वह बहुत संतोषी है और दूध भरे ज्वार के दाने रुचि से खाती है।',
                'वह मीठे स्वर में गाती है और उफनती नदी के बीच से भी पानी की बूँद ले आती है, जो उसके साहस को दिखाता है।'
              ],
              answer: 'नीले पंखों वाली छोटी, मधुर गाने वाली, संतोषी और साहसी चिड़िया का चित्र उभरता है।'
            }
          ],
          quiz: [
            {
              q: '"वह चिड़िया जो" कविता के कवि कौन हैं?',
              options: ['सुमित्रानंदन पंत', 'केदारनाथ अग्रवाल', 'हरिवंशराय बच्चन', 'प्रेमचंद'],
              correct: 1,
              explanation: 'यह प्रसिद्ध कविता श्री केदारनाथ अग्रवाल जी द्वारा रचित है।'
            }
          ]
        }
      ]
    }
  ]
};
