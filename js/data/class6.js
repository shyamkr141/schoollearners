export const class6Data = {
  id: '6',
  name: 'Class 6',
  tagline: 'Latest NCERT Ganita Prakash, Curiosity, Exploring Society, Poorvi & Malhar (Class 6)',
  accent: '#0284c7',
  soft: '#e0f2fe',
  subjects: [
    {
      id: 'maths',
      name: 'Mathematics',
      book: 'NCERT Class 6 Ganita Prakash (10 Chapters)',
      icon: '📐',
      description: 'All 10 chapters of NCERT Class 6 Ganita Prakash from Patterns in Mathematics to The Other Side of Zero.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Patterns in Mathematics',
          summary: 'Number sequences (even, odd, squares, cubes, triangular, Virahanka/Fibonacci numbers) and visual shape patterns.',
          formulas: ['Square numbers: 1, 4, 9, 16, 25...', 'Triangular numbers: 1, 3, 6, 10, 15...'],
          questions: [{ id: 'c6-m-1-q1', exercise: 'Ganita Prakash Ch 1 • Practice', question: 'Find the next two numbers in the triangular sequence: 1, 3, 6, 10, 15, ...', steps: ['Differences increase by 1: +2, +3, +4, +5.', 'Next: 15 + 6 = 21, and 21 + 7 = 28.'], answer: '21, 28' }],
          quiz: [{ q: 'What is the sum of the first 5 odd numbers (1 + 3 + 5 + 7 + 9)?', options: ['16', '20', '25', '30'], correct: 2, explanation: 'Sum of first n odd numbers = n² = 5² = 25.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Lines and Angles',
          summary: 'Point, line, line segment, ray, acute/right/obtuse/straight/reflex angles, and measuring angles with a protractor.',
          formulas: ['Right angle = 90° | Straight angle = 180° | Complete angle = 360°'],
          questions: [{ id: 'c6-m-2-q1', exercise: 'Ganita Prakash Ch 2 • Practice', question: 'Classify angles measuring 45°, 90°, 135°, and 180°.', steps: ['45° (< 90°) = Acute, 90° = Right, 135° (90°–180°) = Obtuse, 180° = Straight.'], answer: 'Acute, Right, Obtuse, Straight' }],
          quiz: [{ q: 'What fraction of a clockwise revolution does the hour hand turn from 3 to 6?', options: ['1/2', '1/4', '1/3', '3/4'], correct: 1, explanation: '90° out of 360° is 1/4 of a turn.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Number Play',
          summary: 'Palindromic numbers, Kaprekar constant (6174), Collatz conjecture, supercells, and estimation.',
          formulas: ['Palindrome reads same forwards & backwards (e.g., 121, 3443)', 'Kaprekar constant for 4-digit numbers = 6174'],
          questions: [{ id: 'c6-m-3-q1', exercise: 'Ganita Prakash Ch 3 • Practice', question: 'How many 3-digit palindromic numbers start with the digit 4?', steps: ['A 3-digit palindrome starting with 4 has form 4_4.', 'The middle digit can be 0 to 9 (10 choices): 404, 414, ..., 494.'], answer: '10 palindromic numbers' }],
          quiz: [{ q: 'Which of these is a palindromic number?', options: ['123', '454', '560', '789'], correct: 1, explanation: '454 reads the same forwards and backwards.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Data Handling and Presentation',
          summary: 'Collecting & organising data with tally marks, pictographs, and bar graphs.',
          formulas: ['Tally marks bundle in groups of 5 (|||| with a diagonal slash)'],
          questions: [{ id: 'c6-m-4-q1', exercise: 'Ganita Prakash Ch 4 • Practice', question: 'If 1 star symbol in a pictograph represents 10 books, how many stars represent 45 books?', steps: ['45 ÷ 10 = 4.5, so draw 4 full stars and 1 half star.'], answer: '4 full stars and 1 half star' }],
          quiz: [{ q: 'How many items does one crossed tally bundle represent?', options: ['4', '5', '10', '6'], correct: 1, explanation: '4 vertical strokes + 1 diagonal stroke = 5.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Prime Time',
          summary: 'Factors, multiples, prime & composite numbers, Sieve of Eratosthenes, divisibility rules, and prime factorisation.',
          formulas: ['2 is the only even prime number', '1 is neither prime nor composite'],
          questions: [{ id: 'c6-m-5-q1', exercise: 'Ganita Prakash Ch 5 • Practice', question: 'Write the prime factorisation of 60.', steps: ['60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5.'], answer: '2 × 2 × 3 × 5' }],
          quiz: [{ q: 'Which is the smallest prime number?', options: ['1', '2', '3', '5'], correct: 1, explanation: '2 is the smallest (and only even) prime number.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Perimeter and Area',
          summary: 'Perimeter and area of rectangles, squares, triangles, and composite rectilinear shapes.',
          formulas: ['Perimeter of Rectangle = 2(l + b) | Area = l × b', 'Perimeter of Square = 4 × side | Area = side × side'],
          questions: [{ id: 'c6-m-6-q1', exercise: 'Ganita Prakash Ch 6 • Practice', question: 'Find the length of tape needed to seal a 40 cm by 10 cm rectangular box lid all around.', steps: ['Perimeter = 2(40 + 10) = 2 × 50 = 100 cm (1 m).'], answer: '100 cm (1 m)' }],
          quiz: [{ q: 'Area of a square with side 6 cm is:', options: ['24 sq cm', '36 sq cm', '12 sq cm', '18 sq cm'], correct: 1, explanation: '6 × 6 = 36 sq cm.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Fractions',
          summary: 'Fractions on the number line, equivalent fractions, simplest form, comparing, adding and subtracting fractions.',
          formulas: ['Equivalent fractions: Multiply/divide numerator & denominator by same non-zero number'],
          questions: [{ id: 'c6-m-7-q1', exercise: 'Ganita Prakash Ch 7 • Practice', question: 'Add: 2/3 + 1/7.', steps: ['LCM of 3 and 7 = 21.', '14/21 + 3/21 = 17/21.'], answer: '17/21' }],
          quiz: [{ q: 'Which fraction is equivalent to 3/5?', options: ['6/15', '9/15', '12/25', '6/8'], correct: 1, explanation: '(3×3)/(5×3) = 9/15.' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'Playing with Constructions',
          summary: 'Drawing circles, squares, rectangles, diagonals, and equidistant points using a ruler and compass.',
          formulas: ['All points on a circle are equidistant (radius r) from its centre'],
          questions: [{ id: 'c6-m-8-q1', exercise: 'Ganita Prakash Ch 8 • Practice', question: 'If the radius of a circle is 4.5 cm, what is its diameter?', steps: ['Diameter = 2 × Radius = 2 × 4.5 = 9 cm.'], answer: '9 cm' }],
          quiz: [{ q: 'Which geometry tool is used to draw arcs and circles?', options: ['Protractor', 'Compass', 'Set square', 'Divider'], correct: 1, explanation: 'A compass draws circles and arcs of fixed radius.' }]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'Symmetry',
          summary: 'Line (reflection) symmetry, figures with multiple lines of symmetry, and rotational symmetry.',
          formulas: ['Square: 4 lines of symmetry | Equilateral triangle: 3 | Circle: Infinite'],
          questions: [{ id: 'c6-m-9-q1', exercise: 'Ganita Prakash Ch 9 • Practice', question: 'How many lines of symmetry does a regular pentagon have?', steps: ['A regular polygon with n sides has n lines of symmetry; a pentagon has 5.'], answer: '5 lines of symmetry' }],
          quiz: [{ q: 'How many lines of symmetry does a rectangle (non-square) have?', options: ['1', '2', '4', '0'], correct: 1, explanation: 'A rectangle has 2 lines of symmetry (vertical & horizontal midlines).' }]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'The Other Side of Zero (Integers)',
          summary: 'Negative numbers, number line below zero, temperature/lift/sea-level contexts, and integer addition & subtraction.',
          formulas: ['Moving right/up adds (+); moving left/down subtracts (−)', 'Every negative integer < 0 < every positive integer'],
          questions: [{ id: 'c6-m-10-q1', exercise: 'Ganita Prakash Ch 10 • Practice', question: 'If ground floor is 0, you start at Floor +3 and go down 5 floors, which floor do you reach?', steps: ['(+3) + (−5) = −2 (2nd basement floor).'], answer: 'Floor −2' }],
          quiz: [{ q: 'Which integer is greater: −8 or −3?', options: ['−8', '−3', 'Both equal', 'Cannot compare'], correct: 1, explanation: '−3 lies to the right of −8 on the number line, so −3 > −8.' }]
        }
      ]
    },
    {
      id: 'science',
      name: 'Science',
      book: 'NCERT Class 6 Curiosity (12 Chapters)',
      icon: '🔬',
      description: 'All 12 chapters of NCERT Class 6 Curiosity from The Wonderful World of Science to Beyond Earth.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The Wonderful World of Science',
          summary: 'Science as curiosity and joyful exploration, asking how and why, the unending jigsaw puzzle of knowledge, exploring Earth, life, food, water, materials, and the five-step scientific method.',
          formulas: [
            'Curiosity = Observing surroundings + Asking "Why?" and "How?" + Testing ideas step by step',
            'Scientific Method (5 Steps): 1. Observe -> 2. Ask a Question -> 3. Guess (Hypothesis) -> 4. Test by Experiment/Observation -> 5. Analyse Results',
            'New discoveries add pieces to Science’s unending jigsaw puzzle—and sometimes move older pieces to better places'
          ],
          notes: {
            openingQuote: {
              text: '“After all, to be a wise person, you must be a ‘whys’ person!”',
              source: 'NCERT Class 6 Science (Curiosity) — Chapter 1'
            },
            sections: [
              {
                title: '1. What Is Science? — Driven by Curiosity',
                intro: 'From childhood, we ask questions about everything around us—from tiny grains of sand and blooming flowers to shining stars in the night sky. **Science** is a way of thinking, observing, and doing things to understand the world we live in and uncover the secrets of the universe.',
                image: {
                  src: '/images/notes/c6-sci-ch1-mountains.jpg',
                  alt: 'Lush green mountainous region explored through scientific curiosity',
                  caption: 'Science is everywhere—from towering mountains and deep oceans to stars in outer space and cooking in your kitchen.'
                },
                definition: {
                  term: 'Science & Curiosity',
                  text: 'Science is not just memorising facts or figures; it is a joyful adventure driven by **curiosity** (the urge to ask why and how), careful **observation**, and step-by-step investigation.'
                },
                marginTerms: [
                  { term: 'Curiosity (जिज्ञासा)', meaning: 'A strong desire to observe carefully, wonder, and find out how and why things happen.' },
                  { term: 'Jigsaw Puzzle Analogy', meaning: 'Every discovery adds a new piece to science’s endless puzzle; new findings can even relocate old pieces.' }
                ],
                points: [
                  'Science connects ideas across nature: whether studying a blade of grass, a kitchen pressure cooker, or distant galaxies.',
                  'Every answer leads to new questions, so there is no end to what humankind can discover.',
                  'Scientific discoveries rarely happen alone—scientists across the world work in teams and share findings.'
                ]
              },
              {
                title: '2. What We Explore in Class 6 Curiosity',
                intro: 'Our journey begins on **Planet Earth**, the only known planet that supports life, with an environment we must protect. Across this book, every chapter explores connected wonders of our everyday world and beyond.',
                image: {
                  src: '/images/notes/c6-sci-ch1-ocean.jpg',
                  alt: 'Underwater view of colourful corals and marine life in the ocean',
                  caption: 'Earth hosts extraordinary biodiversity in forests, deserts, coasts, and deep oceans.'
                },
                subsections: [
                  {
                    heading: 'Themes We Uncover Step by Step',
                    points: [
                      '**Living World & Growth:** Plants and animals thrive in diverse habitats—a seed grows into a plant, and a caterpillar transforms into a butterfly.',
                      '**Food & Nutrition:** Diverse Indian cuisines fuel our growth; we ask what ingredients and nutrients make food healthy.',
                      '**Materials & Separation:** Paper, metal keys, plastic rulers, magnets, and clothes—what are objects made of and how do we separate mixtures?',
                      '**Water, Heat & Beyond Earth:** How rain forms, how ice melts and water boils, how temperature is measured, and mysteries of the Sun, Moon, and stars.'
                    ]
                  }
                ],
                dontMiss: {
                  title: 'Earth Needs Protection',
                  text: 'Earth is our shared home and the only known planet with liquid water, air, and diverse habitats supporting life—studying nature helps us care for and protect its environment.'
                }
              },
              {
                title: '3. The Scientific Method in Daily Life',
                intro: 'You already use science without even noticing! Suppose your **pen stops writing**. First you notice it stopped, ask why, guess the ink finished, open the pen to check the refill, and if it still has ink, form a new guess (perhaps the ink dried up) and test again.',
                image: {
                  src: '/images/notes/c6-sci-ch1-caterpillar.jpg',
                  alt: 'A green caterpillar feeding on a leaf in nature',
                  caption: 'Watching a caterpillar grow or a seed sprout sparks questions about life processes and nutrition.'
                },
                comparisonTable: {
                  headers: ['Step', 'What You Do', 'Example (Pen Stops / Flat Tyre)'],
                  rows: [
                    ['1. Observe', 'Notice something interesting or puzzling', 'Pen stops writing / Bicycle tyre looks flat'],
                    ['2. Wonder & Question', 'Ask "Why?" or "How?"', 'Why did my pen stop? / Where did the air escape?'],
                    ['3. Guess (Hypothesis)', 'Propose a possible explanation', 'Maybe the ink is finished / A puncture in the tube'],
                    ['4. Test', 'Check via experiment or careful observation', 'Open refill to check ink / Dip tube in water to see bubbles'],
                    ['5. Analyse Results', 'Conclude if the guess explained the problem', 'If refill is full, test the next guess (dried nib)']
                  ]
                },
                miniStories: [
                  {
                    title: 'Everyday Scientists Around Us',
                    text: 'A cook wondering why **dal spilled out of a pressure cooker** (too much water?), a **bicycle mechanic** locating where air leaked from a flat tyre, and an **electrician** testing whether a bulb or switch is faulty all follow the scientific method!'
                  }
                ],
                reviseBox: {
                  question: 'Why does a cook or bicycle mechanic work like a scientist?',
                  answer: 'Because they **observe a problem**, ask a question, make a smart guess, test it systematically, and analyse what happened to solve it!'
                }
              }
            ],
            glossary: [
              { term: 'Science', meaning: 'A systematic way of thinking, observing, questioning, and experimenting to understand the natural world and universe.' },
              { term: 'Curiosity', meaning: 'The eagerness to learn and ask "Why?" and "How?" about surroundings.' },
              { term: 'Observation', meaning: 'Paying close attention to details around us using our senses or instruments.' },
              { term: 'Scientific Method', meaning: 'A step-by-step process of observing, questioning, guessing, testing, and analysing results to find reliable answers.' },
              { term: 'Experiment', meaning: 'A careful test carried out to check whether a guess or prediction is true.' }
            ],
            takeaways: [
              'Science is driven by **curiosity**—never stop asking "Why?" and "How?".',
              'Scientific knowledge grows like a giant, unending **jigsaw puzzle** where new discoveries sometimes rearrange older ideas.',
              'The five steps of the **scientific method** are: Observe, Question, Guess, Test, and Analyse.',
              'Cooks, bicycle mechanics, electricians, and students all act like **scientists** when they solve everyday problems step by step.',
              'Working together with friends and classmates makes scientific exploration more effective and joyful.'
            ]
          },
          questions: [
            {
              id: 'c6-s-1-q1',
              exercise: 'Curiosity Ch 1 • Core Concept (What is Science?)',
              question: 'What is Science, and why is "Curiosity" chosen as the title of this Class 6 Science textbook?',
              steps: [
                'Science is a way of thinking, observing, and doing things to understand our world and uncover secrets of the universe.',
                'The most important quality to explore and learn science well is curiosity—asking "how" and "why" about things around us—which inspired the book title Curiosity.'
              ],
              answer: 'Science is a systematic way of observing, thinking, and experimenting to understand the world; "Curiosity" is its title because asking "why" and "how" begins every scientific discovery.'
            },
            {
              id: 'c6-s-1-q2',
              exercise: 'Curiosity Ch 1 • Concept Check',
              question: 'Why is Science compared to a giant and unending jigsaw puzzle?',
              steps: [
                'Every new discovery adds another piece to our understanding, just like adding pieces to a jigsaw puzzle.',
                'Unlike a normal puzzle, there is no final boundary—each piece of knowledge sparks fresh questions, and sometimes new evidence shifts an old piece to a better place.'
              ],
              answer: 'Because every discovery adds to knowledge endlessly, raises new questions, and occasionally corrects earlier understanding.'
            },
            {
              id: 'c6-s-1-q3',
              exercise: 'Curiosity Ch 1 • Scientific Method',
              question: 'List the five step-by-step stages of the scientific method given in Chapter 1, using the example of a pen that stops writing.',
              steps: [
                '1. Observe: Notice the pen suddenly stops writing.',
                '2. Ask a question: "Why did my pen stop writing?"',
                '3. Guess a possible answer: Perhaps the ink in the refill is finished.',
                '4. Test the guess: Open the pen and inspect the refill.',
                '5. Analyse results: If empty, the guess was right; if ink remains, form and test a second guess (such as dried ink at the nib).'
              ],
              answer: 'Observe -> Question -> Guess -> Test through experiment/observation -> Analyse results.'
            },
            {
              id: 'c6-s-1-q4',
              exercise: 'Activity 1.1 • Let us think and write',
              question: 'Write about a similar everyday problem you tried to solve and the steps you followed.',
              steps: [
                'Problem observed: My torch did not light up when I pressed the switch.',
                'Question & first guess: Why is the torch not glowing? Perhaps the batteries are drained.',
                'Test & analysis: Replaced old cells with fresh ones, keeping the positive/negative ends aligned—still no light? Next guess: maybe the bulb/switch contact is loose. Tightening the cap made the torch glow!'
              ],
              answer: 'Sample answer: Checking why a torch fails to glow by testing batteries first and then the bulb contact.'
            },
            {
              id: 'c6-s-1-q5',
              exercise: 'Activity 1.2 • Let us think and write',
              question: 'Describe a daily life situation where someone around you follows the scientific method.',
              steps: [
                'A cook noticing that dal overflowed from the pressure cooker asks why it happened—guessing either too much water was added or the flame was too high.',
                'Similarly, a bicycle repairer submerges an inflated tyre tube in water to look for escaping air bubbles and pinpoint the exact puncture, or an electrician tests the bulb and switch separately.'
              ],
              answer: 'A bicycle mechanic dipping a tube in water to locate air bubbles (puncture) or a cook adjusting water/heat after dal spills out.'
            },
            {
              id: 'c6-s-1-q6',
              exercise: 'Activity 1.3 • Let us think and write',
              question: 'If you have to ask "Why?" about something in nature, what question would you ask and how would you try to find the answer?',
              steps: [
                'Question example: "Why do stars shine brightly in clear rural skies but look faint in cities?" or "How does a potted plant bend toward sunlight near a window?"',
                'Plan to investigate: Observe a potted plant placed near a window for 7 days, note stem direction daily, rotate the pot, and discuss findings with friends and my teacher.'
              ],
              answer: 'Pick a keen observation (e.g., plant bending toward sunlight), record changes over days, test by rotating the pot, and discuss results.'
            },
            {
              id: 'c6-s-1-q7',
              exercise: 'Curiosity Ch 1 • Book Overview',
              question: 'What major themes of Earth and beyond does Class 6 Curiosity invite us to explore?',
              steps: [
                'Living variety on Earth (how plants and animals grow, survive, and adapt in different habitats).',
                'Food and Indian cuisines (components of food and nutrition) and water (states of water, rain, hot and cold, temperature).',
                'Everyday materials, magnets, measurement of length and motion, separation methods, natural treasures, and outer space (Sun, Moon, stars).'
              ],
              answer: 'Life on Earth, food & nutrition, everyday materials & separation, water & temperature, magnets, motion, natural resources, and space.'
            }
          ],
          quiz: [
            { q: 'Which quality is highlighted as most important for learning science and gives this Class 6 textbook its title?', options: ['Rote memorisation', 'Curiosity', 'Speed', 'Silence'], correct: 1, explanation: 'Curiosity—asking "Why?" and "How?"—drives scientific discovery and is the title of the textbook.' },
            { q: 'In Chapter 1, science is compared to an unending:', options: ['Race track', 'Jigsaw puzzle', 'Traffic signal', 'Calendar'], correct: 1, explanation: 'Every discovery adds a new piece to science’s giant, unending jigsaw puzzle.' },
            { q: 'What is the very first step of the scientific method explained in Chapter 1?', options: ['Memorising formulas', 'Observing something interesting or puzzling', 'Writing a textbook', 'Buying lab glassware'], correct: 1, explanation: 'The scientific method starts by observing something interesting or that we do not understand.' },
            { q: 'When your pen stops writing and you open it to check whether the refill is empty, which step of the scientific method are you performing?', options: ['Testing your guess', 'Ignoring the problem', 'Publishing results', 'Asking a friend to buy a pen'], correct: 0, explanation: 'Checking the refill tests your first guess (that the ink finished).' },
            { q: 'If you open the pen and find the refill still has ink, what should you do next according to the scientific method?', options: ['Give up', 'Make a new guess (like dried ink) and test it', 'Throw away the notebook', 'Stop observing'], correct: 1, explanation: 'When a guess is disproved by testing, scientists propose a new guess and test again.' },
            { q: 'How does the chapter describe a bicycle mechanic finding a puncture or an electrician checking a faulty bulb?', options: ['Acting like a scientist using the scientific method', 'Just guessing blindly', 'Avoiding experiments', 'Following superstitions'], correct: 0, explanation: 'Anyone who observes, guesses, and tests answers systematically works like a scientist.' },
            { q: 'According to Chapter 1, which planet is the only known planet that supports life?', options: ['Mars', 'Venus', 'Earth', 'Jupiter'], correct: 2, explanation: 'Earth is our home planet and the only known planet supporting life.' },
            { q: 'Why do scientists across the world often work in teams?', options: ['Science is forbidden alone', 'Discovering and solving problems together brings diverse ideas and fun', 'Teams avoid asking questions', 'Only teams are allowed to observe'], correct: 1, explanation: 'Scientific discoveries rarely happen alone; teamwork helps solve bigger mysteries.' },
            { q: 'Which statement best reflects the closing message of Chapter 1 ("To be a wise person, you must be a ‘whys’ person")?', options: ['Never ask questions in class', 'Always question and explore "why" things happen', 'Only read answers at the back', 'Limit questions only to Earth'], correct: 1, explanation: 'Asking "Why?" and "How?" builds wisdom and scientific understanding.' },
            { q: 'When we discover more in science, what do we notice about ideas across different topics (like food, water, materials, and space)?', options: ['They are completely unrelated', 'They are all connected to one another', 'Old discoveries are always useless', 'Water only exists in oceans'], correct: 1, explanation: 'As we discover more, we realise that ideas across different branches of science are connected.' }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Diversity in the Living World',
          summary: 'Biodiversity on nature walks, grouping plants (herbs, shrubs, trees, climbers, creepers), leaf venation and root types, monocots vs dicots, animal movements, Indian wildlife conservation, and adaptations across terrestrial and aquatic habitats.',
          formulas: [
            'Reticulate venation <-> Taproot <-> Dicot seed (2 cotyledons: e.g., Chickpea/Kidney bean/Hibiscus/Sadabahar)',
            'Parallel venation <-> Fibrous roots <-> Monocot seed (1 cotyledon: e.g., Wheat/Maize/Grass/Banana)',
            'Herbs (short, soft green stem) | Shrubs (medium, multiple hard brown stems near base) | Trees (tall, thick woody trunk, high branches)',
            'Habitat Types: Terrestrial (Deserts, Mountains, Forests, Grasslands) | Aquatic (Ponds, Lakes, Rivers, Oceans) | Amphibians (Land & Water: Frog)'
          ],
          notes: {
            openingQuote: {
              text: '“Large trees give shade to others while standing themselves in the scorching sun; their fruits too are for others, not for themselves—like good human beings.”',
              source: 'Subhashita (Sanskrit Verse) — NCERT Class 6 Science Chapter 2'
            },
            sections: [
              {
                title: '1. Exploring Biodiversity During a Nature Walk',
                intro: 'Science teacher **Sulekha** invites **Dr Raghu** (a scientist) and **Maniram Chacha** (an elderly expert who mimics bird calls and knows local plants) to guide students on a morning **nature walk**. Students observe varied plant smells, stems, leaf arrangements, bird chirps, butterflies, and monkeys—experiencing **biodiversity** without harming any living creature.',
                image: {
                  src: '/images/notes/c6-sci-ch2-naturewalk.jpg',
                  alt: 'Students with teacher, Dr Raghu and Maniram chacha observing plants and birds during a nature walk',
                  caption: 'Activity 2.1: A nature walk reveals how plants and animals depend on one another within a habitat.'
                },
                definition: {
                  term: 'Biodiversity & Interdependence',
                  text: '**Biodiversity** is the variety of plants and animals found in a particular region. Every member plays a role: trees give birds food and shelter, while animals help disperse plant seeds.'
                },
                marginTerms: [
                  { term: 'Grouping (समूहीकरण)', meaning: 'Arranging plants, animals, or objects into groups based on common features so they are easier to study.' },
                  { term: 'Biodiversity (जैव विविधता)', meaning: 'The variety of all plants, animals, and living organisms present in a specific area.' }
                ]
              },
              {
                title: '2. Grouping Plants: Stems, Leaves, Roots & Seeds',
                intro: 'Plants can be grouped by **height and stem nature** (herbs, shrubs, trees, climbers, creepers), **leaf venation** (reticulate vs parallel), **root system** (taproot vs fibrous root), and **seed cotyledons** (dicots vs monocots).',
                image: {
                  src: '/images/notes/c6-sci-ch2-tree-herb.jpg',
                  alt: 'Comparison of tree, shrub, and herb plants based on height and stem',
                  caption: 'Fig. 2.3: Mango (Tree), Rose (Shrub), and Tomato (Herb) show distinct height, stem hardness, and branching patterns.'
                },
                comparisonTable: {
                  headers: ['Feature', 'Herbs (Tomato)', 'Shrubs (Rose / Hibiscus)', 'Trees (Mango / Neem)'],
                  rows: [
                    ['Height', 'Small / short', 'Medium height', 'Very tall'],
                    ['Stem Type', 'Green, soft & tender', 'Brown, woody, hard (thinner than trees)', 'Thick, brown, hard woody trunk'],
                    ['Branching', 'Few or no woody branches', 'Many branches arise close to the ground', 'Branches appear high above the ground']
                  ]
                },
                subsections: [
                  {
                    heading: 'Climbers, Creepers, Venation, Roots & Seeds',
                    points: [
                      '**Climbers & Creepers:** Plants with weak stems that climb with support are **climbers** (e.g., money plant, pea), while weak-stemmed plants spreading along the ground are **creepers** (e.g., pumpkin, watermelon).',
                      '**Leaf Venation:** Thin lines on leaves are **veins**, and their pattern is **venation**. A net-like web on both sides of the midrib is **reticulate venation** (hibiscus, rose, mustard, chickpea); straight side-by-side veins are **parallel venation** (banana, grass, wheat, lemongrass).',
                      '**Root Types:** A single thick main root with smaller side roots is a **taproot** (mustard, hibiscus, radish, gram, sadabahar). A bunch of similar-sized thin roots growing from the base of the stem is a **fibrous root** (grass, wheat, maize, lemongrass).',
                      '**Seed Connection (Dicots vs Monocots):** Seeds splitting into two halves have two **cotyledons** (**dicots**, e.g., gram, kidney beans) and usually show **reticulate venation + taproot**. Seeds with one cotyledon (**monocots**, e.g., maize, wheat) usually show **parallel venation + fibrous roots**.'
                    ]
                  }
                ],
                image2: null
              },
              {
                title: '3. How Leaf Venation Predicts Roots & Seeds',
                intro: 'By looking closely at a fallen leaf, you can usually predict what type of roots grow underground and whether its seed has one or two cotyledons!',
                image: {
                  src: '/images/notes/c6-sci-ch2-leaf-venation.jpg',
                  alt: 'Hibiscus leaf showing net-like reticulate venation compared with parallel venation',
                  caption: 'Fig. 2.4: Reticulate venation (left, hibiscus) pairs with taproots; parallel venation pairs with fibrous roots.'
                },
                comparisonTable: {
                  headers: ['Plant Group', 'Seed Cotyledons', 'Typical Leaf Venation', 'Typical Root System', 'Examples'],
                  rows: [
                    ['Dicotyledons (Dicots)', '2 cotyledons', 'Reticulate (net-like)', 'Taproot', 'Chickpea (chana), Rajma, Mustard, Hibiscus, Sadabahar, Radish'],
                    ['Monocotyledons (Monocots)', '1 cotyledon', 'Parallel', 'Fibrous roots', 'Wheat, Maize, Grass, Lemongrass, Banana']
                  ]
                },
                miniStories: [
                  {
                    title: 'Know Indian Scientists: Janaki Ammal & Salim Ali',
                    text: '**Janaki Ammal (1897–1984)** was a pioneering Indian botanist who documented India’s plant biodiversity, cross-bred high-yielding sugarcane hybrids, and led the Save Silent Valley movement in Kerala (awarded Padma Shri in 1977). **Salim Ali (1896–1987)**, the Birdman of India, documented Indian birds across habitats in a 10-book series, helped preserve Bharatpur Bird Sanctuary and Silent Valley (awarded Padma Vibhushan in 1976).'
                  }
                ]
              },
              {
                title: '4. Grouping Animals, Habitats & Adaptations',
                intro: 'Animals can be grouped by how they move (walk, fly, swim, crawl, hop), what they eat, or where they live. The natural home where a plant or animal lives is its **habitat**, and special body features helping survival there are **adaptations**.',
                subsections: [
                  {
                    heading: 'Adaptations Across Diverse Regions',
                    points: [
                      '**Hot Desert (Rajasthan) vs Cold Desert (Ladakh):** **Cactus** stores water in thick fleshy stems and reduces leaves to spines. Hot-desert **camels** have long legs, wide padded feet (won’t sink in sand), store food in one hump, excrete thick dung & little urine; cold-desert Ladakh camels have shorter legs, two humps (shrink in winter), and long winter hair.',
                      '**High Mountains (Nilgiris & Himalayas):** **Deodar** trees have a conical shape and sloping branches so snow slides off easily. Nilgiri **Rhododendron** grows shorter with smaller leaves to resist strong mountain winds, whereas Sikkim Himalayan rhododendrons grow taller.',
                      '**Aquatic Habitats & Amphibians:** **Fish** have streamlined bodies and fins for swimming in ponds, rivers, and oceans. **Frogs** have webbed hind feet for swimming and strong legs for land—animals living both on land and in water are **amphibians**.'
                    ]
                  },
                  {
                    heading: 'Conservation: Project Tiger, Sacred Groves & Protected Species',
                    points: [
                      'Habitat destruction causes loss of food and shelter, declining **biodiversity** (e.g., Bengal Tiger, Cheetah, Great Indian Bustard).',
                      'Government initiatives include **Project Tiger (1973)**, **Cheetah Reintroduction Project (2022)**, and protected areas for Great Indian Bustards in Gujarat, Rajasthan, and Maharashtra.',
                      '**Sacred Groves** are undisturbed community-protected forest patches (like in the Western Ghats) packed with medicinal plants where hunting and tree felling are forbidden.'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'A student pulls up a plant with parallel veins on its narrow leaves. Is it likely to have a taproot or fibrous roots, and is it monocot or dicot?',
                  answer: 'It will almost certainly have **fibrous roots** and be a **monocot** (one cotyledon), just like grass, wheat, or lemongrass!'
                }
              }
            ],
            glossary: [
              { term: 'Biodiversity', meaning: 'Variety of plants and animals found in a specific region.' },
              { term: 'Herbs / Shrubs / Trees', meaning: 'Plant groups sorted by height, stem tenderness/woodiness, and branching location.' },
              { term: 'Venation (Reticulate & Parallel)', meaning: 'Pattern of veins on a leaf blade—net-like (reticulate) or running side-by-side (parallel).' },
              { term: 'Taproot & Fibrous Root', meaning: 'Taproot has one main primary root with lateral roots; fibrous roots form thin clusters from the stem base.' },
              { term: 'Dicot & Monocot', meaning: 'Plants whose seeds have two cotyledons (dicots) versus one cotyledon (monocots).' },
              { term: 'Habitat & Adaptation', meaning: 'Habitat is the natural home of an organism; adaptation is a special feature enabling survival in that habitat.' },
              { term: 'Amphibian', meaning: 'An animal (such as a frog) that can live both on land and in water.' },
              { term: 'Sacred Groves', meaning: 'Undisturbed forest patches protected strictly by local communities, rich in native and medicinal biodiversity.' }
            ],
            takeaways: [
              '**Grouping** living organisms by shared features makes studying nature simpler and reveals patterns.',
              'Plants fall into **herbs, shrubs, trees, climbers, and creepers** based on stem thickness, woodiness, and branching.',
              '**Dicots** pair two cotyledons with **reticulate venation** and **taproots**; **monocots** pair one cotyledon with **parallel venation** and **fibrous roots**.',
              '**Adaptations** match the **habitat**: camels for deserts, conical deodar for snowy mountains, streamlined fish for water, and webbed-footed frogs as amphibians.',
              'Protecting forests, **sacred groves**, and wildlife projects (like **Project Tiger 1973**) safeguards biodiversity.'
            ]
          },
          questions: [
            {
              id: 'c6-s-2-q1',
              exercise: 'Let us enhance our learning • Q1',
              question: 'Here are two types of seeds—(a) Wheat and (b) Kidney beans. What differences do you find among the roots and leaf venation of their plants?',
              steps: [
                '(a) Wheat is a monocotyledon (single cotyledon): its plant develops fibrous roots and leaves with parallel venation.',
                '(b) Kidney beans (rajma) are dicotyledons (two cotyledons): their plant develops a taproot system and leaves with net-like reticulate venation.'
              ],
              answer: 'Wheat has fibrous roots and parallel venation; kidney beans have a taproot and reticulate venation.'
            },
            {
              id: 'c6-s-2-q2',
              exercise: 'Let us enhance our learning • Q2',
              question: 'Group the following animals based on their habitats: Horse, Dolphin, Frog, Sheep, Crocodile, Squirrel, Whale, Earthworm, Pigeon, Tortoise — Aquatic (A), Terrestrial (B), Both land and water (C).',
              steps: [
                'Group A (Aquatic — live in water): Dolphin, Whale.',
                'Group B (Terrestrial — live on land): Horse, Sheep, Squirrel, Earthworm, Pigeon.',
                'Group C (Both land and water): Frog (amphibian), Crocodile, Tortoise (Note: some land tortoises stay terrestrial while aquatic turtles/tortoises enter both).'
              ],
              answer: 'A (Aquatic): Dolphin, Whale | B (Terrestrial): Horse, Sheep, Squirrel, Earthworm, Pigeon | C (Both): Frog, Crocodile, Tortoise.'
            },
            {
              id: 'c6-s-2-q3',
              exercise: 'Let us enhance our learning • Q3',
              question: 'Manu’s mother told him that radish is a kind of root. Examine a radish and write what type of root it is. What type of venation would you observe in the leaves of the radish plant?',
              steps: [
                'A radish has one thick swollen main root with fine side rootlets growing off it, so it is a taproot.',
                'Because plants with taproots normally show net-like leaf veins, radish leaves display reticulate venation.'
              ],
              answer: 'Radish is a taproot, and its leaves have reticulate venation.'
            },
            {
              id: 'c6-s-2-q4',
              exercise: 'Let us enhance our learning • Q4',
              question: 'Compare a mountain goat and a goat found in the plains. Point out similarities and differences between them and give reasons for these differences.',
              steps: [
                'Similarities: Both are plant-eating mammals (herbivores) with four legs, hooves, horns, and tails.',
                'Differences: A mountain goat has thick long white/dense fur for extreme cold and specially cushioned/gripping hooves to climb steep rocky slopes, whereas a plains goat has a shorter thin coat suited to warm temperatures and lives on flat ground.',
                'Reason: These differences are adaptations developed over generations to survive each animal’s specific habitat and climate.'
              ],
              answer: 'Both are four-legged herbivores, but mountain goats have thick warm fur and strong gripping hooves adapted to cold steep cliffs, unlike short-haired plains goats.'
            },
            {
              id: 'c6-s-2-q5',
              exercise: 'Let us enhance our learning • Q5',
              question: 'Group the following animals into two groups based on any feature other than habitat or movement: cow, cockroach, pigeon, bat, tortoise, whale, fish, grasshopper, lizard.',
              steps: [
                'Grouping by Presence of Backbone (Vertebrates vs Invertebrates): Group 1 (With backbone): Cow, Pigeon, Bat, Tortoise, Whale, Fish, Lizard. Group 2 (Without backbone): Cockroach, Grasshopper.',
                'Alternative grouping by Body Covering (Feathers/Hair/Scales/Exoskeleton) or Diet (Herbivore/Carnivore/Omnivore) is also valid!'
              ],
              answer: 'With backbone: Cow, Pigeon, Bat, Tortoise, Whale, Fish, Lizard | Without backbone: Cockroach, Grasshopper.'
            },
            {
              id: 'c6-s-2-q6',
              exercise: 'Let us enhance our learning • Q6',
              question: 'As the population grows, forests are being cut down to meet needs. How can this affect our surroundings and how can we address this challenge?',
              steps: [
                'Effects: Cutting forests destroys natural habitats of plants and animals, lowers biodiversity, reduces rainfall/oxygen & shade, and causes soil erosion.',
                'Solutions: Plant native trees (afforestation/reforestation), conserve sacred groves and protected sanctuaries, reuse/recycle paper and wood products, and support sustainable development.'
              ],
              answer: 'Deforestation destroys habitats, reduces biodiversity, and worsens climate/soil erosion; we address it via afforestation, protecting sanctuaries & sacred groves, and reducing wood/paper waste.'
            },
            {
              id: 'c6-s-2-q7',
              exercise: 'Let us enhance our learning • Q7',
              question: 'Analyse the flowchart: Plant -> Does it have leaves? -> Yes -> Does it have reticulate venation? -> Yes (A) / No (B). Give examples of A and B.',
              steps: [
                'A represents a plant with leaves showing reticulate venation (mostly dicots with taproots): Examples—Hibiscus, Rose, Mango, Chickpea, Mustard.',
                'B represents a plant with leaves that do NOT have reticulate venation (i.e., parallel venation, mostly monocots): Examples—Grass, Wheat, Maize, Banana, Lemongrass.'
              ],
              answer: 'A (Reticulate venation): Hibiscus, Mango, Rose, Mustard | B (Parallel venation): Wheat, Grass, Banana, Maize.'
            },
            {
              id: 'c6-s-2-q8',
              exercise: 'Let us enhance our learning • Q8',
              question: 'Raj argues with Sanjay that "Gudhal (hibiscus) plant is a shrub." What questions can Sanjay ask for clarification?',
              steps: [
                '1. "How tall is the gudhal plant—is it shorter than a tree and of medium height?"',
                '2. "Does it have hard, woody brown stems branching closely near the ground rather than a single thick trunk?"',
                'If the answer to both is yes, then hibiscus is indeed a shrub!'
              ],
              answer: 'Sanjay can ask: (1) Is it of medium height (not tall like a tree)? (2) Do multiple hard woody stems branch out close to the ground?'
            },
            {
              id: 'c6-s-2-q9',
              exercise: 'Let us enhance our learning • Q9',
              question: 'Based on the table (Group A: Dicot, Taproot; Group B: Monocot, Fibrous roots), give examples for each group and state what other similarities plants of Group A and Group B share.',
              steps: [
                'Examples of Group A (Dicot, Taproot): Chickpea (gram), Kidney bean (rajma), Pea, Sadabahar, Mustard.',
                'Examples of Group B (Monocot, Fibrous roots): Wheat, Maize, Rice, Grass, Lemongrass.',
                '(a) Other similarity in Group A: All plants in Group A generally have reticulate (net-like) venation in their leaves.',
                '(b) Other similarity in Group B: All plants in Group B generally have parallel venation in their leaves.'
              ],
              answer: 'Group A (Rajma, Chickpea, Mustard) also shares reticulate leaf venation; Group B (Wheat, Maize, Grass) also shares parallel leaf venation.'
            },
            {
              id: 'c6-s-2-q10',
              exercise: 'Let us enhance our learning • Q10',
              question: 'Compare the labelled feet of a duck with a pigeon’s feet. What difference do you observe, and which activity does this help the duck perform?',
              steps: [
                'Observation: A duck has skin stretched between its toes, forming webbed feet, whereas a pigeon has unwebbed separated toes for perching and walking.',
                'Function: Webbed feet act like flat paddles, helping the duck push against water efficiently and swim easily in ponds and lakes.'
              ],
              answer: 'Ducks have webbed feet (unlike a pigeon’s unwebbed toes), which act like paddles to help them swim efficiently in water.'
            },
            {
              id: 'c6-s-2-q11',
              exercise: 'Curiosity Ch 2 • Exam Extra',
              question: 'How are camels of the hot Rajasthan desert different from camels of cold Ladakh?',
              steps: [
                'Hot-desert camel (Rajasthan): Long legs keep the body high above hot sand, wide cushioned hooves prevent sinking, and it has one fat-storing hump.',
                'Cold-desert camel (Ladakh): Shorter legs suited to rocky mountain terrain, two humps (that shrink in winter when food is scarce), and thick long hair from head to neck for warmth.'
              ],
              answer: 'Rajasthan camels have long legs and 1 hump for hot sand; Ladakh camels have shorter legs, thick long winter hair, and 2 humps.'
            }
          ],
          quiz: [
            { q: 'Which Sanskrit quote opens Chapter 2 ("Diversity in the Living World")?', options: ['Truth alone triumphs', 'Trees give shade and fruit to others while bearing the scorching sun themselves', 'Knowledge is wealth', 'Health is ultimate wealth'], correct: 1, explanation: 'The Subhashita compares generous people to trees that bear the sun to give shade and fruits to others.' },
            { q: 'Plants with green, soft, tender stems and small heights (like tomato) are classified as:', options: ['Trees', 'Shrubs', 'Herbs', 'Climbers'], correct: 2, explanation: 'Herbs are short plants with soft, green, non-woody stems.' },
            { q: 'A hibiscus (gudhal) or rose plant has hard woody brown stems branching near the ground. It is a:', options: ['Herb', 'Shrub', 'Creeper', 'Moss'], correct: 1, explanation: 'Shrubs have medium height and multiple woody stems emerging close to the base.' },
            { q: 'A plant shows parallel leaf venation (like wheat, banana, or lemongrass). Its roots and seed are most likely:', options: ['Taproot and Dicot', 'Fibrous roots and Monocot', 'Taproot and Monocot', 'Fibrous roots and Dicot'], correct: 1, explanation: 'Monocots (1 cotyledon) typically show parallel leaf venation paired with fibrous roots.' },
            { q: 'Who is renowned as the "Birdman of India" and wrote a landmark 10-book series on birds of the Indian Subcontinent?', options: ['Coluthur Gopalan', 'Salim Ali', 'Janaki Ammal', 'C.V. Raman'], correct: 1, explanation: 'Salim Ali (1896–1987) is celebrated as the Birdman of India.' },
            { q: 'Janaki Ammal played an important role in preserving which ecological region in Kerala and studying which crop?', options: ['Gir Forest & Cotton', 'Silent Valley & Sugarcane', 'Thar Desert & Millets', 'Sundarbans & Rice'], correct: 1, explanation: 'Botanist Janaki Ammal worked on sugarcane varieties and helped lead the Save Silent Valley movement.' },
            { q: 'Why do Deodar trees on snowy mountains have conical shapes and sloping branches?', options: ['To attract birds', 'So heavy snow slides off easily without breaking branches', 'To float on ponds', 'To absorb moonlight'], correct: 1, explanation: 'Conical shapes and sloping branches let snow slide right off.' },
            { q: 'Which feature is an adaptation of a frog (amphibian) for swimming?', options: ['One fat hump', 'Webbed hind feet', 'Conical woody trunk', 'Spines instead of leaves'], correct: 1, explanation: 'Webbed hind feet push water cleanly while swimming, while strong hind legs also let frogs leap on land.' },
            { q: 'In which year did the Government of India launch "Project Tiger" to protect the declining Bengal Tiger population?', options: ['1947', '1973', '1999', '2022'], correct: 1, explanation: 'Project Tiger began in 1973 (and Cheetah Reintroduction Project in 2022).' },
            { q: 'What are "Sacred Groves"?', options: ['Artificial glass greenhouses', 'Undisturbed forest patches protected by local communities', 'Desert sand dunes', 'Commercial timber farms'], correct: 1, explanation: 'Sacred groves are community-protected forest patches where hunting and logging are forbidden.' }
          ]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Mindful Eating: A Path to a Healthy Body',
          summary: 'Regional culinary diversity and changing cooking tools, major nutrients (carbohydrates, fats, proteins, vitamins, minerals), food tests (starch, fat, protein), deficiency diseases, roughage, water, balanced diet vs junk food, millets, FSSAI fortification, and food miles.',
          formulas: [
            'Energy-giving Nutrients: Carbohydrates (glucose, starch) & Fats | Body-building: Proteins',
            'Food Tests: Starch + Iodine -> Blue-Black | Fat -> Oily translucent patch on paper | Protein + CuSO4 (2 drops) + NaOH (10 drops) -> Violet',
            'Deficiency Diseases: Vit A -> Loss of vision (night blindness) | Vit B1 -> Beriberi | Vit C -> Scurvy | Vit D -> Rickets | Calcium -> Bone/tooth decay | Iodine -> Goitre | Iron -> Anaemia',
            'Food Miles = Total distance travelled by a food item from producer (farm) to consumer (plate)'
          ],
          notes: {
            openingQuote: {
              text: '“Ko’ruk? Hitabhuk, mitabhuk, ritubhuk — Who is healthy? One who eats wholesome food, in moderate quantity, suited to season, time, and place.”',
              source: 'Sanskrit Subhashita & Annena Jatani Jivanti — NCERT Ch 3'
            },
            sections: [
              {
                title: '1. Regional Food Diversity & Changing Cooking Practices',
                intro: 'In Sanskrit, **annena jātāni jivanti** means "food gives life to living beings." Across India, traditional foods depend on locally grown crops, climate, and soil—for example **makki di roti & sarson da saag** (Punjab), **idli, dosa & ragi mudde** (Karnataka), and **eromba & kangsoi** (Manipur). Culinary tools have also shifted from traditional **chulhas** and **sil-battas** (stone grinders) to modern gas stoves and electrical grinders due to technology and transport.',
                image: {
                  src: '/images/notes/c6-sci-ch3-agariyas.jpg',
                  alt: 'Agariya salt farmers collecting sea salt in Little Rann of Kutch, Gujarat',
                  caption: 'Agariyas work for eight months in extreme heat in the Little Rann of Kutch to harvest common salt from seawater.'
                },
                marginTerms: [
                  { term: 'Culinary Practices', meaning: 'Methods and tools used to prepare and cook food (traditional chulha/sil-batta vs gas stove/mixer).' },
                  { term: 'Fortification', meaning: 'Adding extra nutrients during food processing (e.g., iodine in iodised salt) regulated by FSSAI.' }
                ]
              },
              {
                title: '2. Nutrients, Roughage, Water & Deficiency Diseases',
                intro: 'Food contains five major **nutrients**—**carbohydrates, fats, proteins, vitamins, and minerals**—along with **dietary fibres (roughage)** and **water**. **Dr Poshita** reminds students that **Health is the Ultimate Wealth**!',
                image: {
                  src: '/images/notes/c6-sci-ch3-vitamins.jpg',
                  alt: 'Fruits, citrus foods, whole grains, dairy, and mushrooms showing sources of Vitamins A, B1, C, and D',
                  caption: 'Fig. 3.6: Protective nutrients—Vitamins A, B1, C, and D—strengthen immunity and prevent deficiency diseases.'
                },
                comparisonTable: {
                  headers: ['Component / Vitamin / Mineral', 'Main Role / Function', 'Key Food Sources', 'Deficiency Disease & Symptoms'],
                  rows: [
                    ['Carbohydrates (Glucose, Starch)', 'Primary & instant energy', 'Wheat, rice, potato, banana, sugar', 'Tiredness, low energy'],
                    ['Fats (Plant & Animal)', 'Stored energy, warmth (e.g., laddoos, polar bears)', 'Ghee, oils, butter, walnuts, groundnuts', 'Low stored energy reserves'],
                    ['Proteins', 'Body-building, growth & muscle repair', 'Pulses, soya bean, peas, milk, paneer, eggs, fish', 'Stunted growth & weak repair'],
                    ['Vitamin A', 'Keeps eyes and skin healthy', 'Papaya, carrot, mango, milk', 'Loss of vision / Night blindness (poor dim-light vision)'],
                    ['Vitamin B1', 'Heart health & body functions', 'Whole grains, legumes, seeds, paneer', 'Beriberi (swelling/tingling in feet, breathing trouble)'],
                    ['Vitamin C', 'Helps fight diseases (heat-sensitive!)', 'Amla, orange, lemon, guava, green chilli', 'Scurvy (bleeding gums, slow wound healing)'],
                    ['Vitamin D', 'Helps absorb calcium for bones/teeth', 'Sunlight exposure, fish, eggs, butter, mushrooms', 'Rickets (soft and bent bones)'],
                    ['Calcium', 'Strong bones and teeth', 'Milk, curd, cheese, paneer, ragi', 'Bone and tooth decay'],
                    ['Iodine', 'Supports physical & mental growth', 'Iodised salt, seaweed, singhada', 'Goitre (swollen front of neck)'],
                    ['Iron', 'Vital component of blood', 'Green leafy vegetables, beetroot, pomegranate', 'Anaemia (weakness, shortness of breath)']
                  ]
                },
                subsections: [
                  {
                    heading: 'Roughage, Water & Vitamin C Care',
                    points: [
                      '**Roughage (Dietary Fibre):** Found in green leafy vegetables, wholegrains, fruits, and pulses; provides no nutrients but prevents **constipation** by removing undigested food.',
                      '**Water:** Helps absorb nutrients and removes wastes through sweat and urine.',
                      '**Washing & Cooking Tip:** Wash uncut whole fruits/vegetables first—washing after peeling/cutting or overheating destroys heat-sensitive **Vitamin C**!'
                    ]
                  }
                ],
                miniStories: [
                  {
                    title: 'Two Landmark Discoveries & Dr Coluthur Gopalan',
                    text: 'In 1746, Scottish physician **James Lind** cured sailors’ **scurvy** using lemons and oranges (Vitamin C). In the 1960s, Indian scientists linked Himalayan **goitre** to iodine-poor soil and introduced **iodised salt**. And **Coluthur Gopalan (1918–2019)** analysed over 500 Indian foods, helping launch India’s **Mid-Day Meal / PM POSHAN** scheme!'
                  }
                ]
              },
              {
                title: '3. Simple Food Tests, Balanced Diet, Millets & Food Miles',
                intro: 'Scientists test food items for starch, fat, and protein using simple lab checks—and we can compare food labels (e.g., high-protein **roasted chana** vs high-fat/low-fibre **potato wafers**) to avoid **junk foods**.',
                image: {
                  src: '/images/notes/c6-sci-ch3-gopalan.jpg',
                  alt: 'Portrait of nutrition pioneer Dr Coluthur Gopalan who analysed over 500 Indian foods',
                  caption: 'Know a Scientist: Dr Coluthur Gopalan (1918–2019) shaped India’s nutrition research and PM POSHAN school meal programme.'
                },
                comparisonTable: {
                  headers: ['Test For', 'Reagent / Material Used', 'Positive Result', 'Sample Positive Foods'],
                  rows: [
                    ['Starch (a carbohydrate)', '2–3 drops dilute Iodine solution', 'Blue-black colour', 'Potato, boiled rice, bread (Note: plain sugar stays unchanged!)'],
                    ['Fats', 'Wrap & press in paper, let dry', 'Oily translucent patch', 'Peanuts, butter, coconut, oil'],
                    ['Proteins', 'Paste + water + 2 drops CuSO4 + 10 drops Caustic soda (NaOH)', 'Violet colour', 'Boiled gram, soya bean, peanuts, peas']
                  ]
                },
                subsections: [
                  {
                    heading: 'Millets (Nutri-Cereals), Fortification & Food Miles',
                    points: [
                      '**Balanced Diet:** Includes all nutrients, roughage, and water in the right proportions—requirements vary by age, physical activity, gender, and health.',
                      '**Millets (Shree Anna / Nutri-cereals):** Native grains like **jowar, bajra, ragi, and sanwa (barnyard millet)** thrive in varied climates and are rich in iron, calcium, vitamins, and dietary fibre.',
                      '**FSSAI & Food Miles:** **FSSAI** regulates food quality in India. **Food miles** is the total distance food travels from farm to plate; eating locally grown seasonal food reduces transport cost, pollution, and waste!'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Why does boiled rice turn blue-black with iodine solution, whereas sugar water does not?',
                  answer: 'Because iodine turns **blue-black** only with **starch**. While both starch and sugar are carbohydrates, **sugar** is a simple carbohydrate and **not a starch**!'
                }
              }
            ],
            glossary: [
              { term: 'Nutrients', meaning: 'Food components (carbohydrates, fats, proteins, vitamins, minerals) that give energy, support growth/repair, and protect against disease.' },
              { term: 'Roughage (Dietary Fibre)', meaning: 'Indigestible plant fibre that aids bowel movement and prevents constipation.' },
              { term: 'Balanced Diet', meaning: 'A diet providing all essential nutrients, roughage, and water in right amounts for healthy growth.' },
              { term: 'Deficiency Disease', meaning: 'A disorder caused by lacking a specific vitamin or mineral over a long time (e.g., scurvy, rickets, goitre, anaemia).' },
              { term: 'Junk Food', meaning: 'Food high in calories, sugar, and fats but poor in proteins, vitamins, minerals, and fibre.' },
              { term: 'Millets (Nutri-cereals)', meaning: 'Small native Indian grains (jowar, bajra, ragi, sanwa) rich in minerals, vitamins, and fibre.' },
              { term: 'Food Miles', meaning: 'The total distance travelled by a food item from its farm/producer to the consumer’s plate.' }
            ],
            takeaways: [
              '**Carbohydrates & Fats** give energy; **Proteins** build and repair tissues; **Vitamins & Minerals** protect against diseases.',
              '**Food tests:** Iodine -> **Blue-black** (starch); Paper -> **Oily patch** (fat); CuSO4 + NaOH -> **Violet** (protein).',
              '**Vitamin D** needs sunlight to help absorb **calcium** for bones; **iodised salt** prevents goitre; **Vitamin C** prevents scurvy.',
              'Eating **millets**, fresh whole fruits/vegetables, and local seasonal foods builds health while cutting **food miles** and wastage.'
            ]
          },
          questions: [
            {
              id: 'c6-s-3-q1',
              exercise: 'Let us enhance our learning • Q1',
              question: 'Pick the odd one out and give reasons: (i) Jowar, Bajra, Ragi, Chana  (ii) Kidney beans, Green gram, Soya bean, Rice.',
              steps: [
                '(i) Odd one out: Chana (chickpea). Jowar, bajra, and ragi are millets (nutri-cereals), whereas chana is a pulse/legume.',
                '(ii) Odd one out: Rice. Kidney beans, green gram, and soya bean are protein-rich pulses/beans, whereas rice is a carbohydrate-rich cereal grain.'
              ],
              answer: '(i) Chana (it is a pulse; others are millets). (ii) Rice (it is a cereal grain rich in carbohydrates; others are protein-rich pulses).'
            },
            {
              id: 'c6-s-3-q2',
              exercise: 'Let us enhance our learning • Q2',
              question: 'Discuss traditional versus modern culinary practices in India.',
              steps: [
                'Traditional practices: Cooking over firewood/coal on a chulha, grinding spices manually on a stone sil-batta, churning buttermilk by hand, and using earthen pots—more physical labour and slower preparation.',
                'Modern practices: Cooking on clean LPG gas stoves or induction cookers, grinding in electric mixers, and storing food in refrigerators—faster, cleaner, and less physically tiring due to better technology and transport.'
              ],
              answer: 'Traditional cooking used chulha stoves and stone sil-battas manually, while modern kitchens use gas stoves and electric grinders for speed and convenience.'
            },
            {
              id: 'c6-s-3-q3',
              exercise: 'Let us enhance our learning • Q3',
              question: 'A teacher says that good food may act as medicine. Ravi is curious about this statement and has some questions for his teacher. List at least two questions that he can ask.',
              steps: [
                'Question 1: "Which everyday foods help protect us from illnesses like colds or bleeding gums without taking pills?"',
                'Question 2: "How do protective nutrients like vitamins and minerals help a sick person recover faster?"',
                '(Bonus: "Can eating vitamin-A or iron-rich foods actually cure night blindness or weakness/anaemia?")'
              ],
              answer: 'Example questions: (1) How do protective nutrients help prevent or cure diseases? (2) Which specific foods cure deficiency disorders like scurvy or goitre?'
            },
            {
              id: 'c6-s-3-q4',
              exercise: 'Let us enhance our learning • Q4',
              question: 'Not all delicious foods are necessarily healthy, while not all nutritious foods are always enjoyable. Share your thoughts along with a few examples.',
              steps: [
                'Tasty junk foods like potato wafers, deep-fried samosas, sugary pastries, and carbonated soft drinks contain excess fats and sugars with very low fibre, vitamins, or proteins—eating them often harms health.',
                'Conversely, highly nutritious items such as boiled spinach, bitter gourd (karela), sprouted pulses, or plain millet porridge may taste plain to some children, yet they supply vital iron, proteins, and dietary fibre.'
              ],
              answer: 'Chips and sodas taste good but lack nutrients and cause obesity; plain greens, sprouts, or karela may seem less tasty but build strong immunity and health.'
            },
            {
              id: 'c6-s-3-q5',
              exercise: 'Let us enhance our learning • Q5',
              question: 'Medu does not eat vegetables but enjoys biscuits, noodles, and white bread. He often has stomach ache and constipation. What changes should he make in his diet to get rid of these problems? Explain your answer.',
              steps: [
                'Cause: Biscuits, noodles, and white bread are made from refined flour (maida) with excess sugar/fat and almost zero dietary fibre (roughage).',
                'Recommended change: Include green leafy vegetables, fresh whole fruits, wholegrains, pulses, nuts, and drink plenty of water daily.',
                'Why it works: Dietary fibre (roughage) adds bulk to food and helps smooth passage of undigested waste, relieving constipation and stomach pain.'
              ],
              answer: 'He should replace refined junk food with fibre-rich vegetables, whole fruits, wholegrains, pulses, and plenty of water so roughage relieves constipation.'
            },
            {
              id: 'c6-s-3-q6',
              exercise: 'Let us enhance our learning • Q6',
              question: 'Reshma had trouble seeing things in dim light. Her doctor prescribed a vitamin supplement and diet changes. (i) Which deficiency disease is she suffering from? (ii) Which food component may be lacking? (iii) Suggest any four food items she should include.',
              steps: [
                '(i) Deficiency disease: Loss of vision / Night blindness.',
                '(ii) Lacking nutrient: Vitamin A.',
                '(iii) Four helpful food items: Papaya, carrot, mango, and milk (or green leafy vegetables).'
              ],
              answer: '(i) Night blindness (loss of vision); (ii) Vitamin A; (iii) Papaya, carrot, mango, and milk.'
            },
            {
              id: 'c6-s-3-q7',
              exercise: 'Let us enhance our learning • Q7',
              question: 'You are provided: (i) Canned fruit juice, (ii) Fresh fruit juice, (iii) Fresh fruit. Which one would you prefer and why?',
              steps: [
                'Preferred choice: (iii) Fresh fruit.',
                'Reason: Fresh whole fruit retains heat-sensitive vitamins like Vitamin C (often reduced in canned juice), contains natural dietary fibre/roughage (lost when juiced), and has zero added sugar or artificial preservatives.'
              ],
              answer: 'Fresh fruit, because it preserves vitamins, avoids added sugar/preservatives, and provides vital dietary fibre (roughage) missing in juice.'
            },
            {
              id: 'c6-s-3-q8',
              exercise: 'Let us enhance our learning • Q8',
              question: 'Gourav fractured his leg. The doctor first gave calcium tablets, and on the second visit added Vitamin D syrup. Refer to Fig. 3.5 and answer: (i) Why calcium tablets? (ii) Why Vitamin D syrup? (iii) What question arises about the doctor’s choice?',
              steps: [
                '(i) Calcium keeps bones healthy and helps repair the fractured leg bone.',
                '(ii) Vitamin D helps the body absorb calcium effectively for strong bone formation and healing.',
                '(iii) Question that arises: "Was my body unable to absorb calcium properly without enough Vitamin D or sunlight on the first visit?"'
              ],
              answer: '(i) Calcium strengthens and repairs bones; (ii) Vitamin D helps the body absorb calcium; (iii) Why can’t the body use calcium well without Vitamin D?'
            },
            {
              id: 'c6-s-3-q9',
              exercise: 'Let us enhance our learning • Q9',
              question: 'Sugar is an example of carbohydrates. Sugar tested with iodine solution does not change to blue-black colour. What can be a possible reason?',
              steps: [
                'Carbohydrates exist in different forms such as sugars (glucose, cane sugar) and starch.',
                'Iodine solution specifically tests for the presence of starch (giving a blue-black colour), not simple sugars—so sugar does not react to turn blue-black.'
              ],
              answer: 'Iodine tests specifically for starch; sugar is a simple carbohydrate, not starch, so it does not turn blue-black.'
            },
            {
              id: 'c6-s-3-q10',
              exercise: 'Let us enhance our learning • Q10',
              question: 'What do you think of Raman’s statement, "All starches are carbohydrates but not all carbohydrates are starches"? Describe an activity to test your answer.',
              steps: [
                'Raman’s statement is completely correct: starch is one type of carbohydrate, while simple sugars (like glucose or table sugar) are also carbohydrates without being starch.',
                'Test activity: Place a piece of boiled potato/rice (starch) in Dish A and a spoonful of cane sugar/glucose (sugar carbohydrate) in Dish B. Add 2–3 drops of dilute iodine solution to both.',
                'Observation: Dish A turns blue-black (starch present), while Dish B stays yellowish-brown (no starch, even though sugar is a carbohydrate).'
              ],
              answer: 'Raman is right. Add iodine drops to boiled potato and to sugar: potato turns blue-black (starch carbohydrate) while sugar does not (non-starch carbohydrate).'
            },
            {
              id: 'c6-s-3-q11',
              exercise: 'Let us enhance our learning • Q11',
              question: 'While using iodine in the laboratory, a few drops fell on Mishti’s socks and her teacher’s saree. Drops on the saree turned blue-black while socks stayed unchanged. What could be the reason?',
              steps: [
                'Cotton sarees are traditionally stiffened by dipping them in rice starch (kalaf / starch solution) before ironing.',
                'Iodine reacted with the starch coating on the teacher’s saree and turned blue-black, whereas Mishti’s socks contained no starch.'
              ],
              answer: 'The teacher’s cotton saree was starched (e.g., with rice starch), turning blue-black with iodine, while the socks had no starch.'
            },
            {
              id: 'c6-s-3-q12',
              exercise: 'Let us enhance our learning • Q12',
              question: 'Why are millets considered a healthy choice of food? Can eating just millets suffice for the nutritional requirements of the body? Discuss.',
              steps: [
                'Why healthy: Millets (jowar, bajra, ragi, sanwa) are called nutri-cereals because they provide carbohydrates, minerals like iron and calcium, vitamins, and plenty of dietary fibre.',
                'Can millets alone suffice? No—even nutritious millets cannot supply every nutrient in balanced quantities (for instance, high protein, fats, and Vitamin C/D need pulses, dairy/eggs, oils, fruits, and fresh vegetables).'
              ],
              answer: 'Millets provide rich fibre, vitamins, iron, and calcium, but a balanced diet still needs pulses, fruits, vegetables, and fats alongside them.'
            },
            {
              id: 'c6-s-3-q13',
              exercise: 'Let us enhance our learning • Q13',
              question: 'You are given a sample of a solution. How would you check the possibility of it being an iodine solution?',
              steps: [
                'Take a starchy food item such as a cut slice of raw/boiled potato, bread, or boiled rice on a clean dish.',
                'Put 2–3 drops of the given liquid sample onto the food with a dropper. If the spot turns blue-black, the sample is likely an iodine solution.'
              ],
              answer: 'Put 2–3 drops of the sample onto a cut potato or boiled rice; turning blue-black indicates iodine solution.'
            }
          ],
          quiz: [
            { q: 'Which nutrient test produces a blue-black colour when added to boiled rice or potato?', options: ['Paper press test', 'Dilute iodine solution (Starch test)', 'Copper sulfate + caustic soda (Protein test)', 'Lemon juice test'], correct: 1, explanation: 'Dilute iodine solution turns blue-black in the presence of starch.' },
            { q: 'In Activity 3.7, what colour indicates the presence of proteins when copper sulfate and caustic soda are added to a food paste?', options: ['Blue-black', 'Oily white', 'Violet', 'Bright green'], correct: 2, explanation: 'A violet colour indicates protein presence.' },
            { q: 'Which Scottish physician discovered in 1746 that lemons and oranges cure scurvy (bleeding gums)?', options: ['Coluthur Gopalan', 'James Lind', 'Salim Ali', 'Archimedes'], correct: 1, explanation: 'James Lind showed citrus fruits (Vitamin C) cure scurvy.' },
            { q: 'Swelling at the front of the neck (Goitre) is caused by the deficiency of which mineral?', options: ['Iron', 'Calcium', 'Iodine', 'Phosphorus'], correct: 2, explanation: 'Iodine deficiency leads to goitre; adding iodine created iodised salt.' },
            { q: 'Weak, soft, and bent bones (Rickets) result from lacking which vitamin needed to absorb calcium?', options: ['Vitamin A', 'Vitamin B1', 'Vitamin C', 'Vitamin D'], correct: 3, explanation: 'Vitamin D helps the body absorb calcium for healthy bones; its lack causes rickets.' },
            { q: 'Which vitamin can be lost easily when cut fruits/vegetables are washed repeatedly or overcooked at high heat?', options: ['Vitamin D', 'Vitamin C', 'Calcium', 'Starch'], correct: 1, explanation: 'Vitamin C is water-soluble and easily destroyed by high cooking heat.' },
            { q: 'Who initiated nutrition research in India, analysed over 500 Indian foods, and contributed to the Mid-Day Meal (PM POSHAN) programme?', options: ['Coluthur Gopalan', 'Janaki Ammal', 'Homi Bhabha', 'Salim Ali'], correct: 0, explanation: 'Dr Coluthur Gopalan led nutrition surveys and food analysis leading to the Mid-Day Meal scheme.' },
            { q: 'Why does eating dietary fibre (roughage) relieve constipation?', options: ['It gives instant glucose energy', 'It adds bulk to help remove undigested food smoothly', 'It turns food blue-black', 'It replaces water in blood'], correct: 1, explanation: 'Roughage provides no nutrients itself but ensures smooth passage of undigested food and stools.' },
            { q: 'Jowar, bajra, ragi, and sanwa belong to which group of nutrition-rich native Indian grains?', options: ['Junk foods', 'Millets (Nutri-cereals)', 'Fortified sweets', 'Oils and fats'], correct: 1, explanation: 'Millets are hardy native nutri-cereals rich in vitamins, iron, calcium, and fibre.' },
            { q: 'Which government agency regulates food quality and standards in India (including food fortification)?', options: ['ISRO', 'FSSAI', 'Survey of India', 'NCERT'], correct: 1, explanation: 'FSSAI (Food Safety and Standards Authority of India) regulates food quality.' }
          ]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Exploring Magnets',
          summary: 'Natural lodestones vs artificial magnets, magnetic and non-magnetic materials, poles of a magnet in inseparable pairs, Earth as a magnet, magnetic compass & ancient Indian matsya-yantra, attraction vs repulsion, magnetising a needle, and magnet safety.',
          formulas: [
            'Magnetic Materials: Iron, Nickel, Cobalt (and certain steel alloys) | Non-magnetic: Wood, Plastic, Rubber, Glass, Copper',
            'Poles always exist in North–South pairs (impossible to isolate a single pole by breaking a magnet)',
            'Law of Poles: Like poles REPEL (N–N, S–S) | Unlike poles ATTRACT (N–S)',
            'Repulsion is the sure test of a magnet (since an iron bar can also be attracted by both poles)'
          ],
          notes: {
            openingQuote: {
              text: '“Store me properly in pairs with unlike poles on the same side, wood in between, and soft iron keepers across the ends.”',
              source: 'NCERT Class 6 Curiosity — Chapter 4 Magnet Care'
            },
            sections: [
              {
                title: '1. Natural Lodestones to Magnetic & Non-Magnetic Materials',
                intro: 'While writing a story about ancient spice-trade sailors from Kerala caught in a cloudy storm, **Reshma** discovers how sailors found directions using a **magnetic compass**. Naturally occurring magnets used long ago were rocks called **lodestones**, while modern laboratory bar, U-shaped, cylindrical, disc, and ring magnets are **artificial magnets**.',
                image: {
                  src: '/images/notes/c6-sci-ch4-magnets.jpg',
                  alt: 'Exploring Magnets diagram showing opposite poles attracting, like poles repelling, a magnetic compass, and magnetic vs non-magnetic materials',
                  caption: 'Opposites attract (N–S) while like poles repel (N–N), and compass needles align along North–South.'
                },
                definition: {
                  term: 'Magnetic vs Non-Magnetic Materials',
                  text: 'Materials attracted towards a magnet—such as **iron, nickel, cobalt**, and steel—are **magnetic materials**. Materials NOT attracted—such as **wood, rubber, plastic, glass, paper, and copper**—are **non-magnetic materials**.'
                },
                marginTerms: [
                  { term: 'Lodestone (चुंबक पत्थर)', meaning: 'Naturally occurring magnetic rock discovered in ancient times and used by early navigators.' },
                  { term: 'Poles of a Magnet', meaning: 'The two ends (North and South) where a magnet’s pulling strength is strongest.' }
                ]
              },
              {
                title: '2. Magnetic Poles Always Occur in Pairs',
                intro: 'Sprinkling iron filings on a bar magnet shows almost all filings clinging thickly to the two ends—the **North pole** and **South pole**—and very few in the middle. Regardless of whether a magnet is bar-, U-, disc-, ring-, or sphere-shaped, poles **always exist in N–S pairs**.',
                image: {
                  src: '/images/notes/c6-sci-ch4-shapes.jpg',
                  alt: 'Bar magnet, disc magnet, cylindrical magnet, ring magnet, and spherical magnet all having paired N and S poles',
                  caption: 'NCERT More to Know: Magnets come in many shapes (bar, disc, cylindrical, ring, spherical), yet every piece keeps both N and S poles.'
                },
                dontMiss: {
                  title: 'Can You Get a Single-Pole Magnet?',
                  text: 'No! Even if you break a bar magnet into tiny pieces, every single broken fragment instantly becomes a complete magnet with its own **North pole** and **South pole**.'
                }
              },
              {
                title: '3. Finding Directions, Compass & Matsya-Yantra',
                intro: 'Suspend a bar magnet freely from its middle using a thread: it always settles along the **North–South direction** because **Earth itself behaves like a giant magnet**! Note that an ordinary unmagnetised iron bar rests in any random direction.',
                subsections: [
                  {
                    heading: 'Magnetic Compass & Ancient Indian Matsya-Yantra',
                    points: [
                      '**Magnetic Compass:** A small circular glass-covered box containing a freely rotating magnetised needle (north end usually painted **red**) balanced over a directional dial.',
                      '**Homemade Water Compass (Activity 4.4):** Stroke an iron sewing needle **30–40 times in one direction** with one pole of a bar magnet, push it horizontally through a cork, and float it on water—the needle aligns North–South!',
                      '**Matsya-Yantra (Machchh-Yantra):** Long before modern dial compasses, Indian mariners navigated seas using a **fish-shaped magnetised iron piece floating in a vessel of oil**.'
                    ]
                  }
                ]
              },
              {
                title: '4. Attraction, Repulsion, Non-Magnetic Penetration & Care',
                intro: 'Bringing **like poles** (N–N or S–S) near each other causes **repulsion** (pushing apart); bringing **unlike poles** (N–S) together causes **attraction** (pulling together). Furthermore, a magnet still deflects a compass needle right through **wood, cardboard, thin plastic, or glass**—showing magnetic effect passes through non-magnetic materials!',
                comparisonTable: {
                  headers: ['Situation', 'Observation', 'What It Proves'],
                  rows: [
                    ['N pole near N pole / S near S', 'Pushes away (Repulsion)', 'Like poles repel; sure test to identify a true magnet!'],
                    ['N pole near S pole', 'Pulls together (Attraction)', 'Unlike poles attract'],
                    ['Bar magnet near unmagnetised iron bar', 'Both ends of iron bar get attracted', 'Attraction alone cannot distinguish a magnet from plain iron'],
                    ['Wood/cardboard/glass placed between magnet & compass', 'Compass needle still deflects normally', 'Magnetic effect acts through non-magnetic materials']
                  ]
                },
                subsections: [
                  {
                    heading: 'Do’s & Don’ts for Keeping Magnets Safe',
                    points: [
                      '**Never** heat a magnet, drop it on hard floors, hammer it, or keep it right next to mobile phones or remote controls.',
                      '**Safe Storage:** Keep bar magnets in pairs with **unlike poles on the same side**, separated by a **wooden block** in between and **soft iron strips** placed across their ends.'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'You have two identical grey metal bars: one is a magnet and one is ordinary iron. Both attract each other—how do you tell which one is the magnet without any other tool?',
                  answer: 'Either test **repulsion** (only two magnets can repel!) or **suspend one bar freely by a thread**—only the true magnet always settles in the **North–South direction**.'
                }
              }
            ],
            glossary: [
              { term: 'Lodestone', meaning: 'A naturally occurring magnetic iron ore known since ancient times.' },
              { term: 'Magnetic Materials', meaning: 'Materials attracted by a magnet, such as iron, nickel, and cobalt.' },
              { term: 'Non-Magnetic Materials', meaning: 'Materials not attracted by a magnet, such as wood, plastic, glass, rubber, and copper.' },
              { term: 'Magnetic Poles (N & S)', meaning: 'The two regions of strongest attraction on a magnet, always occurring together in North–South pairs.' },
              { term: 'Magnetic Compass', meaning: 'A navigation instrument whose freely pivoted magnetic needle aligns along North–South.' },
              { term: 'Matsya-Yantra', meaning: 'Ancient Indian marine compass featuring a magnetised fish-shaped iron piece floating in oil.' }
            ],
            takeaways: [
              '**Iron, nickel, and cobalt** are magnetic; wood, plastic, glass, and copper are non-magnetic.',
              'Poles (**North & South**) concentrate maximum pull and **always occur in pairs**.',
              'A freely suspended magnet aligns **North–South** because Earth acts like a giant magnet.',
              '**Like poles repel** and **unlike poles attract**; **repulsion** is the sure test for a magnet.',
              'Magnetic effects pass freely through **non-magnetic barriers** (wood, glass, plastic, water).'
            ]
          },
          questions: [
            {
              id: 'c6-s-4-q1',
              exercise: 'Let us enhance our learning • Q1 (Fill in the blanks)',
              question: 'Fill in the blanks: (i) Unlike poles of two magnets ___ each other, whereas like poles ___ each other. (ii) Materials attracted towards a magnet are called ___. (iii) The needle of a magnetic compass rests along the ___ direction. (iv) A magnet always has ___ poles.',
              steps: [
                '(i) Unlike poles (N–S) attract; like poles (N–N, S–S) repel.',
                '(ii) Materials pulled by a magnet are magnetic materials.',
                '(iii) A compass needle aligns along the north–south direction.',
                '(iv) Poles always exist in pairs, so a magnet always has two poles.'
              ],
              answer: '(i) attract, repel | (ii) magnetic materials | (iii) north–south | (iv) two'
            },
            {
              id: 'c6-s-4-q2',
              exercise: 'Let us enhance our learning • Q2 (True or False)',
              question: 'State whether the following statements are True (T) or False (F).',
              trueFalse: [
                { statement: '(i) A magnet can be broken into pieces to obtain a single pole.', isTrue: false, explanation: 'False — Poles always exist in pairs; even tiny pieces have both N and S poles.' },
                { statement: '(ii) Similar poles of a magnet repel each other.', isTrue: true, explanation: 'True — N–N and S–S repel each other.' },
                { statement: '(iii) Iron filings mostly stick in the middle of a bar magnet when it is brought near them.', isTrue: false, explanation: 'False — Maximum iron filings stick near the two ends (poles), not the middle.' },
                { statement: '(iv) A freely suspended bar magnet always aligns with the north-south direction.', isTrue: true, explanation: 'True — Earth’s magnetic field aligns suspended magnets along N–S.' }
              ],
              answer: '(i) False, (ii) True, (iii) False, (iv) True'
            },
            {
              id: 'c6-s-4-q3',
              exercise: 'Let us enhance our learning • Q3',
              question: 'Complete the missing poles or interactions between two magnets: (a) N – N -> ?  (b) N – ___ -> Attraction  (c) S – N -> ?  (d) ___ – S -> Repulsion.',
              steps: [
                'Row 1 (N – N): Like poles -> Repulsion.',
                'Row 2 (N – ___ = Attraction): Opposite pole attracts N -> S.',
                'Row 3 (S – N): Unlike poles -> Attraction.',
                'Row 4 (___ – S = Repulsion): Like pole repels S -> S.'
              ],
              answer: '(a) Repulsion | (b) S | (c) Attraction | (d) S'
            },
            {
              id: 'c6-s-4-q4',
              exercise: 'Let us enhance our learning • Q4',
              question: 'Atharv rolled a bar magnet (ends labelled Position A and C, middle Position B) over a heap of steel U-clips (Fig. 4.15). Which observation in Table 4.3 is likely? (i) A:10, B:2, C:10  (ii) A:10, B:10, C:2  (iii) A:2, B:10, C:10  (iv) A:10, B:10, C:10.',
              steps: [
                'Magnetic strength in a bar magnet is maximum at its two end poles (Position A and Position C) and weakest in the middle (Position B).',
                'Therefore, positions A and C attract many steel clips (10 each), while the centre B attracts very few (2).'
              ],
              answer: 'Option (i) Position A: 10, Position B: 2, Position C: 10.'
            },
            {
              id: 'c6-s-4-q5',
              exercise: 'Let us enhance our learning • Q5',
              question: 'Reshma bought three identical metal bars—two were magnets and one was just a piece of iron. How will she identify which two are magnets without using any other material?',
              steps: [
                'She should label the bars 1, 2, and 3 and bring both ends of Bar 1 near both ends of Bar 2 and Bar 3 one by one.',
                'Two magnets will attract at one end and repel at the other end when flipped! Any pair showing repulsion MUST be the two magnets.',
                'The remaining bar whose ends are attracted by BOTH poles of the other two (and never repels either) is the plain iron bar.'
              ],
              answer: 'Test pairs end-to-end: the two bars that repel each other when like poles face are the magnets; the iron bar never repels—it gets attracted from both ends.'
            },
            {
              id: 'c6-s-4-q6',
              exercise: 'Let us enhance our learning • Q6',
              question: 'You are given an unmarked magnet. How can you find its poles with the help of another magnet whose poles are marked?',
              steps: [
                'Bring the marked North pole (N) of the known magnet slowly near one end of the unmarked magnet.',
                'If the end is repelled (pushed away), that end is the North pole (like poles repel); if it is strongly attracted, check by bringing N to the other end to confirm repulsion, so the attracted end is the South pole (S).'
              ],
              answer: 'Bring the marked N pole near one end: repulsion confirms it as the North pole, while attraction confirms it as the South pole.'
            },
            {
              id: 'c6-s-4-q7',
              exercise: 'Let us enhance our learning • Q7',
              question: 'A bar magnet has no markings. How would you find out near which end its North pole is located without using another magnet?',
              steps: [
                'Tie a light thread at the exact middle of the bar magnet and suspend it freely from a wooden support so it rotates horizontally without obstructions.',
                'Once it comes to rest, identify geographical North (for instance, facing towards where the Sun rises is East, so North is to your left).',
                'The end of the magnet pointing towards geographical North is its North-seeking pole (North pole), and the opposite end is its South pole.'
              ],
              answer: 'Suspend the magnet freely by a thread tied at its middle; the end pointing towards geographical North when at rest is its North pole.'
            },
            {
              id: 'c6-s-4-q8',
              exercise: 'Let us enhance our learning • Q8',
              question: 'If Earth is itself a magnet, can you guess the poles of Earth’s magnet by looking at the direction of a magnetic compass?',
              steps: [
                'The North pole of a compass needle always points towards geographical North.',
                'Since unlike magnetic poles attract each other, the geographical North must contain Earth’s magnetic South-like pole (attracting the needle’s North pole), and geographical South acts like Earth’s magnetic North pole.'
              ],
              answer: 'Yes—because unlike poles attract and a compass’s North pole points geographically North, Earth behaves as if its magnetic South pole is near geographical North and magnetic North pole near geographical South.'
            },
            {
              id: 'c6-s-4-q9',
              exercise: 'Let us enhance our learning • Q9',
              question: 'While a mechanic was repairing a gadget using a screwdriver, steel screws kept falling down. Suggest a way to solve his problem based on this chapter.',
              steps: [
                'Steel is a magnetic material! The mechanic can rub (stroke) a strong permanent magnet along the steel tip of his screwdriver 30–40 times in one direction.',
                'Once magnetised (or by using a screwdriver with a magnetic tip), the screwdriver will attract and hold the steel screws securely without dropping them.'
              ],
              answer: 'Magnetise the tip of the steel screwdriver by stroking it with a permanent magnet (or use a magnetic-tip screwdriver) so screws stay attached.'
            },
            {
              id: 'c6-s-4-q10',
              exercise: 'Let us enhance our learning • Q10',
              question: 'Two ring magnets X and Y sit on a wooden dowel (Fig. 4.16), and upper magnet X floats without touching magnet Y. What is the reason, and how can X touch Y without pushing either magnet?',
              steps: [
                'Reason: Like poles (e.g., N facing N or S facing S) of rings X and Y are facing each other, causing upward magnetic repulsion that balances X’s weight.',
                'Solution without pushing: Lift ring magnet X, flip it upside down, and slip it back over the wooden rod. Now unlike poles face each other and X will attract and rest directly on Y.'
              ],
              answer: 'Like poles face each other causing repulsion; flip ring X upside down so unlike poles face and attract.'
            },
            {
              id: 'c6-s-4-q11',
              exercise: 'Let us enhance our learning • Q11',
              question: 'Three bar magnets are stuck together on a table as shown in Fig. 4.17, where end 5 is given as N. Identify the polarity (N or S) at ends 1, 2, 3, 4, and 6.',
              steps: [
                'Bottom horizontal magnet: End 5 is N (given), so its opposite right end 6 must be S.',
                'Vertical magnet sticking above end 5: Because opposite poles attract, bottom end 4 touching N (end 5) must be S, making its opposite top end 3 equal to N.',
                'Top horizontal magnet sticking to top end 3: Right end 2 touching N (end 3) must be S, making its left end 1 equal to N.'
              ],
              answer: '1 = N, 2 = S, 3 = N, 4 = S, 6 = S.'
            }
          ],
          quiz: [
            { q: 'What were the naturally occurring magnetic rocks used by ancient sailors called?', options: ['Feldspar', 'Lodestones', 'Marble', 'Granite'], correct: 1, explanation: 'Lodestones are naturally occurring magnets discovered in ancient times.' },
            { q: 'Which set contains ONLY magnetic materials?', options: ['Iron, Nickel, Cobalt', 'Iron, Copper, Plastic', 'Cobalt, Wood, Rubber', 'Nickel, Glass, Aluminium'], correct: 0, explanation: 'Iron, nickel, and cobalt are the three common magnetic metals.' },
            { q: 'If a bar magnet is broken into 3 smaller pieces, how many total poles are created across all 3 pieces?', options: ['3 poles', '4 poles', '6 poles (3 N–S pairs)', 'Only 2 poles'], correct: 2, explanation: 'Every broken piece becomes a complete magnet with both North and South poles.' },
            { q: 'What was the ancient Indian navigation device called that used a magnetised fish-shaped iron piece floating in oil?', options: ['Jantar Mantar', 'Matsya-yantra', 'Gnomon', 'Astrolabe'], correct: 1, explanation: 'Indian sailors used the matsya-yantra (machchh-yantra) for sea navigation.' },
            { q: 'In Activity 4.2, where do most iron filings cling on a bar magnet?', options: ['Uniformly everywhere', 'At the exact middle only', 'Near the two end poles', 'Only on the top face'], correct: 2, explanation: 'Magnetic force is strongest at the two poles near the ends.' },
            { q: 'Which property gives a 100% sure test to prove an object is a magnet and not an ordinary iron bar?', options: ['Attraction', 'Repulsion', 'Shiny surface', 'Weight'], correct: 1, explanation: 'Both magnets and plain iron attract a magnet, but ONLY another magnet can repel it.' },
            { q: 'If you place a thin wooden board or glass sheet between a magnet and a compass needle, what happens?', options: ['Magnetic force disappears completely', 'Compass needle still deflects normally', 'Magnet turns into copper', 'Glass melts'], correct: 1, explanation: 'Magnetic effects pass smoothly through non-magnetic materials like wood, cardboard, plastic, and glass.' },
            { q: 'How many times should you stroke an iron needle in ONE direction with a magnet pole to make a homemade compass needle?', options: ['1–2 times', '30–40 times', 'Only by shaking', 'By heating it red hot'], correct: 1, explanation: 'Stroking 30–40 times in the same direction without swapping poles magnetises the needle.' },
            { q: 'Which action can damage a magnet and weaken its magnetism?', options: ['Keeping soft iron across ends', 'Heating, hammering, or dropping it', 'Storing with wood spacer', 'Floating it on cork'], correct: 1, explanation: 'Heating, dropping, or hammering weakens magnetism; keep magnets away from phones too.' },
            { q: 'How should bar magnets be stored safely in pairs?', options: ['Like poles facing together directly', 'Unlike poles on the same side with wood in between and soft iron across ends', 'Inside boiling water', 'Next to a speaker or remote'], correct: 1, explanation: 'Store magnets in pairs with N next to S, a wooden spacer between, and soft iron pieces across ends.' }
          ]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Measurement of Length and Motion',
          summary: 'Need for standard units vs body parts (handspan, angula), SI unit of length (metre) and km/cm/mm conversions, accurate ruler reading (parallax & broken-zero scales), curved-line measurement, reference point, rest vs motion, and linear, circular, oscillatory & periodic motion.',
          formulas: [
            '1 kilometre (km) = 1000 metres (m) | 1 metre (m) = 100 centimetres (cm) | 1 centimetre (cm) = 10 millimetres (mm)',
            '1 mm = 0.1 cm | 1 inch = 2.54 cm | SI unit of length = metre (m)',
            'Broken-zero scale rule: True Length = Final Reading − Initial Full-Mark Reading (e.g., 10.4 cm − 1.0 cm = 9.4 cm)',
            'Motion = Change in position of an object with respect to a fixed reference point over time'
          ],
          notes: {
            openingQuote: {
              text: '“When distance is stated with respect to a fixed object or point, that fixed point is called a reference point.”',
              source: 'NCERT Class 6 Curiosity — Chapter 5'
            },
            sections: [
              {
                title: '1. From Handspans & Ancient Units to the SI Metre',
                intro: 'Eleven-year-old **Deepa** from Haryana and her friends **Anish, Hardeep, Padma, and Tasneem** measure their classroom table using their **handspans (balisht)**—only to get different answers (from slightly under 13 to 14 handspans) because everyone’s hand size differs! Ancient India also used **angula (finger width)**, **dhanusa**, and **yojana**, while Harappan excavations unearthed ruled scales.',
                image: {
                  src: '/images/notes/c6-sci-ch5-handspan.jpg',
                  alt: 'Students measuring classroom table using handspans (balisht) showing why body-part units differ',
                  caption: 'Fig. 5.1: Body-part units like handspan (balisht), foot, or stride vary from person to person—creating confusion.'
                },
                definition: {
                  term: 'Standard SI Unit of Length — Metre (m)',
                  text: 'To avoid confusion across countries, the **International System of Units (SI)** defines the **metre (m)** as the standard unit of length. Larger distances use **kilometre (km = 1000 m)** and tiny lengths use **centimetre (cm = 0.01 m)** and **millimetre (mm = 0.1 cm)**.'
                },
                marginTerms: [
                  { term: 'Unit & Magnitude', meaning: 'Every measurement needs two parts: a number and a unit (e.g., 15 cm), written with a space and no plural "s" (write 7 m, never 7 ms/m.).' },
                  { term: 'Tactile Scales', meaning: 'Visually challenged students use special scales with raised markings that can be felt by touch.' }
                ]
              },
              {
                title: '2. Reading Scales Accurately & Measuring Curves',
                intro: 'Accurate measurement depends on choosing the right instrument (a 15-cm scale for pencils, a flexible tailor’s tape for tree girth/chest) and following three golden rules with a ruler.',
                image: {
                  src: '/images/notes/c6-sci-ch5-scale.jpg',
                  alt: 'Measuring length with a scale whose zero end is broken by starting from 1.0 cm and subtracting',
                  caption: 'Fig. 5.6: If the zero mark is broken, start at any clear full mark (e.g., 1.0 cm) and subtract it from the end reading.'
                },
                subsections: [
                  {
                    heading: 'Three Rules + Curved-Line Technique',
                    points: [
                      '**1. Align Tightly:** Place the scale straight along and touching the object’s length—never tilted.',
                      '**2. Avoid Parallax Error:** Keep your eye **vertically directly above** the reading mark (Position B), not slanted from left or right.',
                      '**3. Broken-Zero Scale:** If zero is chipped, start at **1.0 cm** and subtract: e.g., end at 10.4 cm -> Length = 10.4 − 1.0 = **9.4 cm**.',
                      '**Curved Lines (Fig. 5.8):** Measure arches or curved edges using a **flexible measuring tape** or trace with a **thread** and then straighten the thread along a metre scale!'
                    ]
                  }
                ]
              },
              {
                title: '3. Reference Point, Rest vs Motion & Types of Motion',
                intro: 'Friends debate whether a garden or school is closer—each right from their own house! When they use a single **reference point** (like the bus stand, or Delhi 70 km / 60 km milestones), everyone agrees. Inside a moving bus, Deepa sees seated passengers as **at rest** relative to the bus, yet **in motion** relative to outside trees!',
                comparisonTable: {
                  headers: ['Type of Motion', 'Definition', 'Everyday Examples'],
                  rows: [
                    ['Linear (Rectilinear) Motion', 'Object moves along a straight line', 'Car on a straight road, dropping an eraser/apple, Republic Day march-past'],
                    ['Circular Motion', 'Object moves along a circular path around a centre', 'Whirling a stone on a thread, merry-go-round, tip of clock hand / fan blade'],
                    ['Oscillatory Motion', 'Object moves back and forth (to and fro) about a fixed mean position', 'Playground swing, simple pendulum, vibrating metal strip pressed on a table']
                  ]
                },
                dontMiss: {
                  title: 'Periodic Motion',
                  text: 'Any motion that repeats its path after fixed intervals of time is **periodic**. Both **circular motion** and **oscillatory motion** are periodic in nature!'
                },
                reviseBox: {
                  question: 'A carpenter measures a plank using a ruler with a damaged zero edge: left end aligns with 2.0 cm and right end with 16.8 cm. What is the plank’s true length?',
                  answer: 'True length = 16.8 cm − 2.0 cm = **14.8 cm** (or **148 mm**).'
                }
              }
            ],
            glossary: [
              { term: 'Unit', meaning: 'A fixed standard quantity used to express measurements (e.g., metre, centimetre, kilometre).' },
              { term: 'SI Unit', meaning: 'International System of Units; the SI unit of length is metre (m).' },
              { term: 'Reference Point', meaning: 'A fixed point or object with respect to which distance or motion is measured.' },
              { term: 'Motion & Rest', meaning: 'An object is in motion if its position changes over time relative to a reference point; otherwise it is at rest.' },
              { term: 'Linear / Circular / Oscillatory', meaning: 'Motion along a straight line (linear), along a circle (circular), or to-and-fro about a mean position (oscillatory).' },
              { term: 'Periodic Motion', meaning: 'Motion repeating itself after equal intervals of time.' }
            ],
            takeaways: [
              'Standard **SI units** avoid human body-part differences: **1 km = 1000 m**, **1 m = 100 cm**, **1 cm = 10 mm**.',
              'Hold the eye **directly above the mark** when reading a scale; subtract the starting mark if zero is broken.',
              'Use a **thread or flexible tape** for curved lines; symbol names stay lowercase with no plural "s" (e.g., 5 m, 10 cm).',
              'Rest and motion depend on your chosen **reference point**.',
              'Main motion types are **linear** (straight line), **circular** (circle), and **oscillatory** (to and fro); circular and oscillatory motions are **periodic**.'
            ]
          },
          questions: [
            {
              id: 'c6-s-5-q1',
              exercise: 'Let us enhance our learning • Q1 (Table 5.5 Match)',
              question: 'Match the lengths in Column I with suitable units from Column II (centimetre, kilometre, metre, millimetre): (a) Distance between Delhi and Lucknow  (b) Thickness of a coin  (c) Length of an eraser  (d) Length of school ground.',
              steps: [
                '(a) Distance between cities Delhi and Lucknow -> kilometre (very large distance).',
                '(b) Thickness of a thin coin -> millimetre (very small thickness).',
                '(c) Length of an eraser -> centimetre (handheld everyday object).',
                '(d) Length of a school playground -> metre.'
              ],
              answer: 'Delhi–Lucknow: kilometre | Coin thickness: millimetre | Eraser: centimetre | School ground: metre.'
            },
            {
              id: 'c6-s-5-q2',
              exercise: 'Let us enhance our learning • Q2 (True or False)',
              question: 'Read the following statements and mark True (T) or False (F).',
              trueFalse: [
                { statement: '(i) The motion of a car moving on a straight road is an example of linear motion.', isTrue: true, explanation: 'True — Moving along a straight path is linear motion.' },
                { statement: '(ii) Any object which is changing its position with respect to a reference point with time is said to be in motion.', isTrue: true, explanation: 'True — That is the definition of motion.' },
                { statement: '(iii) 1 km = 100 cm.', isTrue: false, explanation: 'False — 1 km = 1000 m = 100,000 cm (while 1 m = 100 cm).' }
              ],
              answer: '(i) True, (ii) True, (iii) False'
            },
            {
              id: 'c6-s-5-q3',
              exercise: 'Let us enhance our learning • Q3',
              question: 'Which of the following is NOT a standard unit of measuring length? (i) millimetre  (ii) centimetre  (iii) kilometre  (iv) handspan.',
              steps: [
                'Millimetre (mm), centimetre (cm), and kilometre (km) are standard SI metric units with fixed exact lengths worldwide.',
                'Handspan varies from person to person depending on hand size, so it is non-standard.'
              ],
              answer: '(iv) handspan'
            },
            {
              id: 'c6-s-5-q4',
              exercise: 'Let us enhance our learning • Q4',
              question: 'Search for different scales or measuring tapes at your home and school. Find out the smallest value that can be measured using each of these scales.',
              steps: [
                'Plastic / steel 15-cm and 30-cm school rulers: Each 1 cm division has 10 equal parts, so smallest value = 1 mm (0.1 cm).',
                'Tailor’s measuring tape (1.5 m): Usually has 1 mm (0.1 cm) smallest divisions on the cm side.',
                'Long 1-metre wooden/metal cloth shop rod or mason’s tape: Commonly 1 mm or 0.5 cm / 1 cm depending on scale markings.'
              ],
              answer: '15-cm / 30-cm school scales and tailor’s tapes measure down to 1 mm (0.1 cm); long cloth rods often mark 0.5 cm or 1 cm.'
            },
            {
              id: 'c6-s-5-q5',
              exercise: 'Let us enhance our learning • Q5',
              question: 'Suppose the distance between your school and home is 1.5 km. Express it in metres.',
              steps: [
                'We know 1 km = 1000 m.',
                'Therefore, 1.5 km = 1.5 × 1000 m = 1500 m.'
              ],
              answer: '1500 m'
            },
            {
              id: 'c6-s-5-q6',
              exercise: 'Let us enhance our learning • Q6',
              question: 'How would you measure the length of the curved part of the base of a glass tumbler or bottle and record it?',
              steps: [
                'Wrap a flexible thread or a tailor’s measuring tape snugly once around the circular base of the tumbler/bottle.',
                'Mark with ink/thumb where the thread completes one full round.',
                'Stretch the marked length of thread straight along a 15-cm or 30-cm ruler and record the reading (e.g., ~22.0 cm for a standard bottle).'
              ],
              answer: 'Wrap a thread neatly around the curved base, mark the overlap point, straighten it on a ruler, and read the circumference (e.g., 21–23 cm).'
            },
            {
              id: 'c6-s-5-q7',
              exercise: 'Let us enhance our learning • Q7',
              question: 'Measure the height of your friend and express it in (i) metres, (ii) centimetres, and (iii) millimetres.',
              steps: [
                'Stand your friend barefoot with heels and back touching a flat wall; lightly mark the top of their head using a flat ruler held horizontally and measure from the floor.',
                'Suppose the measured height is 145 cm.',
                '(i) In metres: 145 ÷ 100 = 1.45 m. (ii) In centimetres: 145 cm. (iii) In millimetres: 145 × 10 = 1450 mm.'
              ],
              answer: 'Sample height: 1.45 m = 145 cm = 1450 mm (use your friend’s actual measured height).'
            },
            {
              id: 'c6-s-5-q8',
              exercise: 'Let us enhance our learning • Q8',
              question: 'Estimate how many identical coins placed edge-to-edge lengthwise cover the chosen side of a notebook, then verify using a 15-cm scale.',
              steps: [
                'Sample estimate: Roughly 8–10 ₹5 coins placed edge to edge.',
                'Measurement: Suppose one notebook side measures 20.0 cm and the diameter of one coin is 2.3 cm (23 mm).',
                'Check: 20.0 ÷ 2.3 ≈ 8.7 -> 8 coins plus a small remaining gap of ~1.6 cm (about 8–9 coins depending on coin/notebook size).'
              ],
              answer: 'Sample verification: Notebook length (~20 cm) ÷ coin diameter (~2.3–2.5 cm) gives ~8–9 coins placed without gaps.'
            },
            {
              id: 'c6-s-5-q9',
              exercise: 'Let us enhance our learning • Q9',
              question: 'Give two examples each for linear, circular, and oscillatory motion.',
              steps: [
                'Linear motion: (1) A car moving along a straight highway; (2) A ripe fruit falling vertically from a tree.',
                'Circular motion: (1) A child riding on a merry-go-round; (2) The tip of a ceiling fan’s blade or a stone whirled on a string.',
                'Oscillatory motion: (1) A child swinging on a park swing; (2) The bob of a pendulum clock swinging to and fro.'
              ],
              answer: 'Linear: Straight-moving car, falling apple | Circular: Merry-go-round, rotating fan tip | Oscillatory: Park swing, pendulum.'
            },
            {
              id: 'c6-s-5-q10',
              exercise: 'Let us enhance our learning • Q10 (Table 5.6)',
              question: 'Make a list of three everyday objects each whose lengths are easiest to express in (a) mm, (b) cm, and (c) m.',
              steps: [
                'Measured in mm: Thickness of a ₹5 coin, nib width of a ballpoint pen, thickness of a mobile phone glass protector.',
                'Measured in cm: Length of a pencil, width of a textbook, length of a toothbrush or eraser.',
                'Measured in m: Height of a classroom wall, length of a cricket pitch / badminton court, height of a mango tree.'
              ],
              answer: 'mm: Coin thickness, pen nib, staple pin | cm: Pencil, notebook, ruler | m: Room height, tree height, playground.'
            },
            {
              id: 'c6-s-5-q11',
              exercise: 'Let us enhance our learning • Q11 (Fig. 5.19)',
              question: 'A ball starts from point A and escapes through point F on the rollercoaster track (Fig. 5.19). Identify the types of motion and corresponding portions of the track.',
              steps: [
                'Portion A to B (straight downward ramp): Linear motion.',
                'Portion B -> C -> D -> E (circular loop): Circular motion.',
                'Portion E to F (straight horizontal exit rail): Linear motion.'
              ],
              answer: 'A to B: Linear motion | B -> C -> D -> E (the loop): Circular motion | E to F: Linear motion.'
            },
            {
              id: 'c6-s-5-q12',
              exercise: 'Let us enhance our learning • Q12',
              question: 'Tasneem wants to make a metre scale using plywood, paper, cloth, stretchable rubber, or steel. Which of these should she NOT use and why?',
              steps: [
                'She should definitely NOT use stretchable rubber (or flexible cloth/thin flimsy paper).',
                'Reason: A stretchable rubber strip changes its length whenever pulled or bent, and cloth/thin paper can wrinkle, sag, or tear—giving inaccurate measurements. Rigid steel or flat plywood keeps a fixed constant length.'
              ],
              answer: 'She should not use stretchable rubber (nor flimsy paper/cloth), because stretching or folding alters its length and gives wrong measurements.'
            },
            {
              id: 'c6-s-5-q13',
              exercise: 'Let us enhance our learning • Q13',
              question: 'Design a simple card game on conversion of units of length to play with friends.',
              steps: [
                'Create 24 matching pairs of cards: half carry lengths like "2.5 km", "150 cm", "45 mm", "0.8 m", and the other half carry their converted values like "2500 m", "1.5 m", "4.5 cm", "80 cm".',
                'Shuffle and deal cards (or lay them face down as a Memory Match grid). Players take turns matching equivalent length cards—whoever pairs the most correct conversions wins!'
              ],
              answer: 'Make paired conversion cards (e.g., 1.5 km <-> 1500 m, 250 cm <-> 2.5 m, 35 mm <-> 3.5 cm) and play as a Memory Match or Snap game.'
            }
          ],
          quiz: [
            { q: 'Why did Deepa and her four friends get different numbers of handspans (balisht) for the exact same classroom table?', options: ['The table kept shrinking', 'Everyone’s handspan size differs', 'Light bent the ruler', 'Wood expands every minute'], correct: 1, explanation: 'Body-part units like handspan, foot, or angula vary from person to person.' },
            { q: 'What is the SI (International System) unit of length?', options: ['Kilometre', 'Centimetre', 'Metre', 'Foot'], correct: 2, explanation: 'Metre (symbol m) is the standard SI unit of length.' },
            { q: 'How many millimetres make 5 centimetres?', options: ['5 mm', '50 mm', '500 mm', '0.5 mm'], correct: 1, explanation: 'Since 1 cm = 10 mm, 5 cm = 5 × 10 = 50 mm.' },
            { q: 'When reading a ruler whose zero end is broken, one end of a comb aligns at 2.0 cm and the other at 14.6 cm. What is the comb’s length?', options: ['14.6 cm', '16.6 cm', '12.6 cm', '2.0 cm'], correct: 2, explanation: 'Length = 14.6 cm − 2.0 cm = 12.6 cm.' },
            { q: 'While reading a scale measurement, where should your eye be positioned?', options: ['Slanted from the left', 'Directly vertically above the mark', 'Slanted from the right', 'From underneath the table'], correct: 1, explanation: 'Keeping the eye directly above the mark avoids parallax reading error.' },
            { q: 'How is 15 metres written properly following scientific symbol conventions?', options: ['15 ms.', '15 M', '15 m', '15m.'], correct: 2, explanation: 'Leave a space after the number, use lowercase m, and never add a plural "s" or period mid-sentence.' },
            { q: 'Which two instruments best measure the length of a curved arch or girth of a tree?', options: ['15-cm wooden ruler only', 'Flexible measuring tape or a thread + ruler', 'Fixed metal rod only', 'Thermometer'], correct: 1, explanation: 'Flexible tapes or a thread straightened against a metre scale measure curved lengths accurately.' },
            { q: 'Padma rides a bus past milestones reading "Delhi 70 km" and then "Delhi 60 km". Here, Delhi acts as the:', options: ['Circular path', 'Reference point', 'Broken scale', 'Non-standard unit'], correct: 1, explanation: 'A fixed location used to describe position and distance is called a reference point.' },
            { q: 'Motion of a plucked stretched guitar string or a pressed metal strip vibrating up and down is:', options: ['Linear motion', 'Circular motion', 'Oscillatory motion', 'Random walk'], correct: 2, explanation: 'To-and-fro / up-and-down motion about a fixed position is oscillatory motion.' },
            { q: 'Which types of motion are naturally periodic (repeat their path after fixed intervals)?', options: ['Only linear motion', 'Circular and oscillatory motions', 'Straight free fall', 'Random zig-zag motion'], correct: 1, explanation: 'Both circular and oscillatory motions repeat regularly, making them periodic.' }
          ]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Materials Around Us',
          summary: 'Materials making everyday objects, Harappan terracotta pottery heritage, classification by properties (lustre, hardness, transparency: transparent/translucent/opaque, solubility & homemade ORS), mass and volume, matter, and Ayurveda’s 20 gunas.',
          formulas: [
            'Matter = Anything that occupies space (has Volume) and has Mass',
            'SI Unit of Mass = kilogram (kg) [also g] | SI Unit of Volume = cubic metre (m^3) [1 m^3 = 1000 L; also L, mL]',
            'Light Visibility: Transparent (clear: glass, water, air) | Translucent (hazy: butter paper, frosted glass) | Opaque (blocked: wood, metal)',
            'Homemade ORS (1 Litre boiled & cooled water) = 6 teaspoons sugar + 1/2 teaspoon common salt'
          ],
          notes: {
            openingQuote: {
              text: '“Guru manda hima snigdha śhlakṣhaṇa sāndra mṛidu sthirāḥ; Guṇāḥ sasūkṣhma viśhadāḥ viṁśatiḥ sa viparyayāḥ.”',
              source: 'Aṣhṭānga Hṛidaya (Sūtra Sthāna 1.18) — 20 Properties (Guṇas) of Matter in Ayurveda'
            },
            sections: [
              {
                title: '1. Objects, Materials & Classification',
                intro: 'Science teacher **Madam Vidya** asks **Ghulan** and **Sheeta** what everyday things like notebooks, pens, keys, and cups are made of. Any substance used to create an object is a **material** (wood, glass, plastic, metal, clay). One object can combine multiple materials (a pen uses plastic, metal, and ink), and one material can make many objects. Sorting objects by shared properties is called **classification**—just like kitchen utensils or grocery aisles!',
                image: {
                  src: '/images/notes/c6-sci-ch6-materials.jpg',
                  alt: 'Materials Around Us infographic showing Transparent vs Translucent vs Opaque light passage and Soluble vs Insoluble substances in water',
                  caption: 'Key properties used to classify materials include light passage (transparency) and behaviour in water (solubility).'
                },
                miniStories: [
                  {
                    title: '7,000+ Years of Indian Pottery & Metallurgy Heritage',
                    text: 'The ancient text **Rasaratnasamuchchaya (10.3)** notes that crucibles (**mūṣhā**) used to melt substances were crafted from **clay and iron**. Earliest Indian pottery from **Lahuradewa** and **Mehrgarh** dates back **7,000–8,000 years**, evolving into wheel-turned **Sindhu-Sarasvati (Harappan) terracotta** (2600–1900 BCE) coated in slips and baked in kilns!'
                  }
                ]
              },
              {
                title: '2. Comparing Key Properties of Materials',
                intro: 'We pick a material to suit an object’s **purpose**—we cannot use cloth for a water tumbler or paper for a cooking pan! Scientists classify materials using **lustre, hardness, transparency, and solubility**.',
                comparisonTable: {
                  headers: ['Property', 'Categories', 'Clear Definitions & Everyday Examples'],
                  rows: [
                    ['Appearance', 'Lustrous vs Non-lustrous', 'Lustrous have shiny surfaces—mostly metals (iron, copper, gold; sometimes dull outside due to air/moisture, shiny on fresh cuts). Non-lustrous lack shine (paper, wood, rubber). Note: polished plastic/wax shines without being metal!'],
                    ['Touch / Feel', 'Hard vs Soft', 'Soft materials compress or scratch easily (sponge, eraser, candle wax). Hard ones resist scratching/compression (iron, stone, brick). Note: rubber is harder than sponge yet softer than iron (relative property).'],
                    ['Seeing Through', 'Transparent / Translucent / Opaque', 'Transparent (glass, water, air, cellophane): see clearly | Translucent (frosted glass, butter paper): see dimly | Opaque (wood, cardboard, metals): cannot see at all.'],
                    ['Mixing in Water', 'Soluble vs Insoluble', 'Soluble dissolve completely (sugar, salt, glucose, vinegar, honey, oxygen gas in water!). Insoluble do not dissolve (sand, chalk powder, sawdust, mustard oil floats in a separate layer).']
                  ]
                },
                dontMiss: {
                  title: 'Oxygen Gas Dissolves in Water & Make Your Own ORS!',
                  text: 'Dissolved **oxygen gas** in water keeps aquatic fish and plants alive! Meanwhile, if commercial **ORS (Oral Rehydration Solution)** packets aren’t available during dehydration, mix **6 teaspoons sugar + ½ teaspoon common salt in 1 litre of boiled & cooled water**.'
                }
              },
              {
                title: '3. Mass, Volume, Matter & Ayurveda’s 20 Guṇas',
                intro: 'In Activity 6.8, half-filled paper cups of **water, sand, and pebbles** have the same volume yet weigh differently—measuring **mass**. And school bags kept on classroom chairs prevent sitting because bags occupy **space (volume)**!',
                definition: {
                  term: 'Matter, Mass & Volume',
                  text: 'Anything that **occupies space** and **has mass** is **matter** (even invisible **air** is matter!). **Mass** (SI unit: **kg**, written without "s" like 7 kg—never 7 kgs) measures quantity of matter; **volume** (units: **m³, L, mL**; **1 m³ = 1000 L**) measures space occupied.'
                },
                subsections: [
                  {
                    heading: 'Ayurveda’s 10 Opposite Pairs (20 Guṇas)',
                    points: [
                      'Just as modern science classifies matter, Ayurveda’s **Aṣhṭānga Hṛidaya** classifies all physical matter, food, environment, and living bodies using **20 guṇas (10 opposite pairs)**:',
                      'Pairs include **guru (heavy) / laghu (light)**, **manda (slow) / tīkṣhṇa (fast)**, **hima (cold) / uṣhṇa (hot)**, **snigdha (unctuous) / rukṣha (dry)**, **śhlakṣhaṇa (smooth) / khara (rough)**, **sāndra (solid) / drava (liquid)**, **mṛidu (soft) / kaṭhina (hard)**, **sthira (stable) / khāla (moving)**, **sūkṣhma (subtle) / sthūla (gross)**, and **viśhada (non-slimy) / picchhila (slimy)**.'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'An empty closed bottle holds air. Does air count as matter?',
                  answer: 'Yes! Air **occupies space** inside the bottle/tyre and **has mass** (a filled football weighs slightly more than a deflated one), so air is **matter**.'
                }
              }
            ],
            glossary: [
              { term: 'Material & Classification', meaning: 'Any substance used to make an object; classification is grouping things by shared properties.' },
              { term: 'Lustrous', meaning: 'Having a shiny surface (characteristic of freshly cut metals).' },
              { term: 'Hard / Soft', meaning: 'Hard materials resist compression or scratching; soft materials compress or scratch easily.' },
              { term: 'Transparent / Translucent / Opaque', meaning: 'Allowing clear view (transparent), hazy partial view (translucent), or blocking view completely (opaque).' },
              { term: 'Soluble / Insoluble', meaning: 'Dissolving completely in water (soluble, e.g., salt) vs staying separate (insoluble, e.g., sand, oil).' },
              { term: 'Matter, Mass & Volume', meaning: 'Matter has mass (measured in kg/g) and occupies space called volume (measured in m^3, L, mL).' },
              { term: 'ORS', meaning: 'Oral Rehydration Solution used to treat dehydration (6 tsp sugar + 1/2 tsp salt in 1 L safe water).' }
            ],
            takeaways: [
              'Objects are made of **materials** chosen for their properties and purpose; **classification** sorts them systematically.',
              'Materials differ in **lustre**, **hardness**, **transparency** (transparent/translucent/opaque), and **solubility**.',
              'Water dissolves essential **oxygen gas** for aquatic animals and plants.',
              '**Matter** is anything with **mass** (SI unit: **kg**) and **volume** (SI unit: **m^3**; **1 m^3 = 1000 L**).',
              'Write SI symbols cleanly without periods or plural "s": e.g., **7 kg**, **500 mL**, **2 m^3**.'
            ]
          },
          questions: [
            {
              id: 'c6-s-6-q1',
              exercise: 'Let us enhance our learning • Q1',
              question: 'Visit your kitchen and observe how your parents have organised various edibles. Can you suggest a better sorting method?',
              steps: [
                'Parents typically group spices together, pulses/grains on another shelf, oils/ghee nearby, and snacks separately.',
                'Improvement suggestion: Store staples (grains, pulses, sugar, spices) in labelled transparent airtight glass or food-grade jars arranged by daily frequency of use—so everything is visible at a glance and stays fresh.'
              ],
              answer: 'Group items by category (spices, pulses, snacks) in clearly labelled transparent airtight jars sorted by how often they are used.'
            },
            {
              id: 'c6-s-6-q2',
              exercise: 'Let us enhance our learning • Q2',
              question: 'Unscramble the letters (Column I) and match with their properties (Column II): (i) TREMAT  (ii) ULBSLEO  (iii) TNERPASNART  (iv) ERUSTL.',
              steps: [
                '(i) TREMAT -> MATTER -> (b) Occupies space and has mass.',
                '(ii) ULBSLEO -> SOLUBLE -> (d) Mixes completely in water.',
                '(iii) TNERPASNART -> TRANSPARENT -> (a) Objects can be seen clearly through it.',
                '(iv) ERUSTL -> LUSTRE -> (c) Shiny surface.'
              ],
              answer: '(i) MATTER -> Occupies space and has mass | (ii) SOLUBLE -> Mixes completely in water | (iii) TRANSPARENT -> See clearly through it | (iv) LUSTRE -> Shiny surface.'
            },
            {
              id: 'c6-s-6-q3',
              exercise: 'Let us enhance our learning • Q3',
              question: 'The containers used to store materials in shops and at home are usually transparent. Give reasons for this.',
              steps: [
                'Transparent glass or plastic jars allow shopkeepers, customers, and family members to clearly see what is stored inside without opening every lid.',
                'It also makes it easy to check how much quantity remains and spot spoilage quickly.'
              ],
              answer: 'Transparent containers let people easily see what item is inside and how much quantity remains without opening every jar.'
            },
            {
              id: 'c6-s-6-q4',
              exercise: 'Let us enhance our learning • Q4 (True or False + Corrections)',
              question: 'State whether the statements below are True [T] or False [F], and correct any False statement.',
              trueFalse: [
                { statement: '(i) Wood is translucent while glass is opaque.', isTrue: false, explanation: 'False — Wood is opaque while glass is transparent.' },
                { statement: '(ii) Aluminium foil has lustre while an eraser does not.', isTrue: true, explanation: 'True — Aluminium is a lustrous metal while rubber eraser is non-lustrous.' },
                { statement: '(iii) Sugar dissolves in water whereas sawdust does not.', isTrue: true, explanation: 'True — Sugar is soluble in water; sawdust is insoluble.' },
                { statement: '(iv) An apple is a matter because it occupies no space and has mass.', isTrue: false, explanation: 'False — An apple is matter because it DOES occupy space (has volume) and has mass.' }
              ],
              answer: '(i) False (Wood is opaque, glass is transparent) | (ii) True | (iii) True | (iv) False (Apple occupies space AND has mass).'
            },
            {
              id: 'c6-s-6-q5',
              exercise: 'Let us enhance our learning • Q5',
              question: 'Which chair materials (from wood, iron, plastic, bamboo, cement, stones) best fulfil each property: (i) Hardness  (ii) Lightweight  (iii) Warm/not too cold in winter  (iv) Easy to clean & stays new-looking?',
              steps: [
                '(i) Hardness (does not bend/shake): Wood, iron, cement, stone.',
                '(ii) Lightweight (easy to lift/move): Plastic, bamboo.',
                '(iii) Does not feel freezing in winter: Wood, bamboo, plastic.',
                '(iv) Easy to clean & looks new after long use: Plastic (or painted/stainless steel/wood with polish).'
              ],
              answer: '(i) Wood, iron, cement, stone | (ii) Plastic, bamboo | (iii) Wood, bamboo, plastic | (iv) Plastic (and sealed/polished metal or wood).'
            },
            {
              id: 'c6-s-6-q6',
              exercise: 'Let us enhance our learning • Q6',
              question: 'Which materials will you choose for containers collecting: (i) food waste, (ii) broken glass, and (iii) wastepaper? State the properties considered.',
              steps: [
                '(i) Food waste: Thick leak-proof washable plastic or stainless steel—needs to be waterproof, corrosion-resistant, and easy to rinse.',
                '(ii) Broken glass: Strong thick metal or heavy-duty rigid plastic puncture-resistant bin—must not tear or get pierced by sharp edges.',
                '(iii) Wastepaper: Cardboard box, bamboo basket, or light plastic bin—paper is dry and light, so lightweight breathable containers suffice.'
              ],
              answer: '(i) Plastic/steel (waterproof & washable) | (ii) Thick rigid plastic/metal (strong & puncture-proof) | (iii) Cardboard/bamboo/light plastic (lightweight).'
            },
            {
              id: 'c6-s-6-q7',
              exercise: 'Let us enhance our learning • Q7',
              question: 'Air is all around us yet does not stop us from seeing each other, whereas a wooden door blocks view. It is because air is ___ and wood is ___. (i) transparent, opaque (ii) translucent, transparent (iii) opaque, translucent (iv) transparent, translucent.',
              steps: [
                'We see clearly through air -> air is transparent.',
                'We cannot see through wood at all -> wood is opaque.'
              ],
              answer: '(i) transparent, opaque'
            },
            {
              id: 'c6-s-6-q8',
              exercise: 'Let us enhance our learning • Q8',
              question: 'Material X feels rigid/does not change shape when pressed and dissolves completely in water; Material Y easily changes shape when pressed and remains unchanged in water. What can X and Y be? Are they hard or soft?',
              steps: [
                'Material X resists pressing (does not deform) -> X is HARD. Since it dissolves in water, X can be rock salt, crystal sugar (mishri), or alum.',
                'Material Y easily changes shape when pressed -> Y is SOFT. Since it stays insoluble in water, Y can be a sponge, rubber eraser, soft clay, or wax.'
              ],
              answer: 'X is HARD & soluble (e.g., rock salt / mishri crystal); Y is SOFT & insoluble (e.g., sponge, rubber, or clay).'
            },
            {
              id: 'c6-s-6-q9',
              exercise: 'Let us enhance our learning • Q9',
              question: 'Who am I? Identify: (a) I have lustre. (b) I can be easily compressed. (c) I am hard and soluble in water. (d) You cannot see clearly through me. (e) I have mass and volume but you cannot see me. Also make one riddle of your own.',
              steps: [
                '(a) Lustrous -> Metal (e.g., gold, copper, steel, aluminium).',
                '(b) Easily compressed -> Sponge or soft rubber.',
                '(c) Hard and soluble -> Sugar crystals (rock candy / mishri) or rock salt.',
                '(d) Cannot see clearly through me -> Translucent (butter paper / frosted glass) or Opaque (wood).',
                '(e) Has mass and volume yet invisible -> Air.',
                '(ii) Sample own riddle: "Fish depend on me dissolved in water, and you breathe me every second—who am I?" -> Oxygen gas!'
              ],
              answer: '(a) Copper/Gold/Steel | (b) Sponge | (c) Rock salt / Crystal sugar | (d) Butter paper / Frosted glass | (e) Air.'
            },
            {
              id: 'c6-s-6-q10',
              exercise: 'Let us enhance our learning • Q10',
              question: 'Using vinegar, honey, mustard oil, water, glucose, and wheat flour, make (a) two soluble pairs and (b) two insoluble pairs.',
              steps: [
                'Two soluble pairs (one dissolves/mixes completely in the other): (1) Glucose in water; (2) Vinegar (or honey) in water.',
                'Two insoluble pairs (do not mix/dissolve): (1) Mustard oil in water (forms separate layer); (2) Wheat flour in water (stays cloudy and settles).'
              ],
              answer: 'Soluble pairs: (Glucose + water), (Vinegar + water) or (Honey + water) | Insoluble pairs: (Mustard oil + water), (Wheat flour + water).'
            }
          ],
          quiz: [
            { q: 'What do we call any substance that occupies space and has mass?', options: ['Lustre', 'Matter', 'Translucent', 'Mixture'], correct: 1, explanation: 'Anything that has mass and occupies space (volume) is defined as matter.' },
            { q: 'Which pair correctly shows a transparent, a translucent, and an opaque object in order?', options: ['Wood, Glass, Butter paper', 'Window glass, Frosted glass, Wooden door', 'Air, Steel, Water', 'Frosted glass, Air, Brick'], correct: 1, explanation: 'Window glass lets light through clearly (transparent), frosted glass dimly (translucent), and wood blocks it (opaque).' },
            { q: 'In the ancient text Aṣhṭānga Hṛidaya, how many opposite pairs (total guṇas) describe physical matter in Ayurveda?', options: ['5 pairs (10 guṇas)', '10 pairs (20 guṇas)', '3 pairs (6 guṇas)', '12 pairs (24 guṇas)'], correct: 1, explanation: 'Ayurveda describes 20 guṇas arranged as 10 pairs of opposite properties.' },
            { q: 'Why do aquatic fish and plants need water’s solubility property to survive?', options: ['Water dissolves wood', 'Oxygen gas dissolves in water for respiration', 'Water melts rocks', 'Sand dissolves in oceans'], correct: 1, explanation: 'Gases like oxygen dissolve in water, enabling aquatic life to breathe.' },
            { q: 'How can you make homemade ORS (Oral Rehydration Solution) in 1 litre of boiled and cooled water?', options: ['1 tsp salt + 1 tsp oil', '6 teaspoons sugar + 1/2 teaspoon common salt', 'Chalk powder + lemon', '6 teaspoons salt + 1 teaspoon sugar'], correct: 1, explanation: 'NCERT notes 6 tsp sugar + 1/2 tsp salt per 1 litre of boiled cooled water.' },
            { q: 'Which statement about metals and lustre is TRUE?', options: ['All shiny objects are metals', 'Some metals look dull outside due to air and moisture, shining on fresh cut surfaces', 'Plastic has metallic lustre naturally', 'Paper is always lustrous'], correct: 1, explanation: 'Air and moisture dull some metal surfaces, while freshly cut faces shine.' },
            { q: 'What happens when mustard oil is stirred into water and left undisturbed?', options: ['It dissolves completely like sugar', 'It does not mix and forms a separate layer on top', 'It turns blue-black', 'It freezes instantly'], correct: 1, explanation: 'Oil is immiscible/insoluble in water and forms a separate top layer.' },
            { q: 'How many litres equal 1 cubic metre (1 m³)?', options: ['10 L', '100 L', '1000 L', '500 mL'], correct: 2, explanation: '1 cubic metre (1 m³) equals 1000 litres (1000 L).' },
            { q: 'Which writing format strictly follows SI symbol rules?', options: ['7 kgs and 500 ml.', '7 kg and 500 mL', '7Kg and 500 ML', '7 k.g. and 500 m.l.'], correct: 1, explanation: 'Use a space after numbers, lowercase kg, capital L in mL, and no plural "s" or period.' },
            { q: 'According to Rasaratnasamuchchaya (10.3), which two materials were used to make crucibles (mūṣhā)?', options: ['Paper and wax', 'Clay and iron', 'Glass and plastic', 'Copper and rubber'], correct: 1, explanation: 'Clay and iron were combined to craft heat-resistant crucibles.' }
          ]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Temperature and its Measurement',
          summary: 'Limitations of sense of touch, temperature and thermometers, clinical (digital vs mercury & infrared) vs laboratory thermometers (-10°C to 110°C), Celsius, Fahrenheit, and Kelvin scales, reading rules, melting/boiling constant temperatures, and Anna Mani.',
          formulas: [
            'Normal human body temperature = 37.0 °C = 98.6 °F (armpit readings are ~0.5 °C to 1 °C lower)',
            'SI Unit of temperature = kelvin (K) | Conversion: K = °C + 273.15 | Absolute zero = -273.15 °C (0 K)',
            'Laboratory thermometer typical range = -10 °C to 110 °C (read while bulb remains dipped and upright)',
            'Least count = Temperature difference between 2 major marks ÷ Number of small divisions between them'
          ],
          notes: {
            openingQuote: {
              text: '“Wrong measurements are worse than no measurements at all.”',
              source: 'Anna Mani (Weather Woman of India) — NCERT Class 6 Science Chapter 7'
            },
            sections: [
              {
                title: '1. Hot or Cold? Why Sense of Touch Can Mislead',
                intro: 'In Shillong, **Phiban** uses a thermometer rather than just touching her brother **Lambok’s** forehead to check for fever. In **Activity 7.1**, dipping one hand in **warm water (A)** and the other in **ice-cold water (C)**, then placing both into **tap water (B)** makes the exact same tap water feel **cool** to the right hand and **warm** to the left hand! Hence we need a reliable measure called **temperature**.',
                image: {
                  src: '/images/notes/c6-sci-ch7-thermometer.jpg',
                  alt: 'Measuring warm water temperature with a laboratory thermometer held vertically with eye level aligned to liquid column',
                  caption: 'Fig. 7.4: Hold a laboratory thermometer vertically—bulb dipped without touching the beaker—and align your eye level with the column.'
                },
                definition: {
                  term: 'Temperature & Thermometers',
                  text: '**Temperature** is a reliable measure of how hot or cold a body is (higher temperature = hotter body). Devices measuring temperature are **thermometers**: **clinical thermometers** measure human body temperature, while **laboratory thermometers** measure liquids and wider ranges.'
                },
                marginTerms: [
                  { term: 'Digital Clinical Thermometer', meaning: 'Battery-powered thermometer with heat sensors replacing toxic mercury thermometers; safer and easy to read.' },
                  { term: 'Infrared Thermometer', meaning: 'Non-contact clinical thermometer (widely used in COVID-19) measuring temperature from a distance.' }
                ]
              },
              {
                title: '2. Clinical Thermometer & Three Temperature Scales',
                intro: 'Human body temperature normally stays between **35 °C and 42 °C**, with healthy average **37.0 °C (98.6 °F)** (varying slightly with age, activity, or time of day; armpit readings read **0.5 °C–1 °C lower** than under the tongue). Before digital thermometers, India knew fever affects pulse rate, though pulse alone is unreliable.',
                image: {
                  src: '/images/notes/c6-sci-ch7-boiling.jpg',
                  alt: 'Measuring temperature of boiling water with a clamped vertical laboratory thermometer',
                  caption: 'Activity 7.6: Temperature stays constant while ice melts and while pure water boils (e.g., ~98 °C in high-altitude Shillong).'
                },
                comparisonTable: {
                  headers: ['Scale Name', 'Unit Name & Symbol', 'Key Values & Grammar Rules'],
                  rows: [
                    ['Celsius scale', 'degree Celsius (°C)', 'Normal body: 37.0 °C | Typical lab range: -10 °C to 110 °C'],
                    ['Fahrenheit scale', 'degree Fahrenheit (°F)', 'Normal body: 98.6 °F (rarely used in modern science)'],
                    ['Kelvin scale (SI Unit)', 'kelvin (K)', 'K = °C + 273.15 | Notice: NO degree sign (°) is written with K; lowercase "kelvin", capital "K", space after number!']
                  ]
                },
                subsections: [
                  {
                    heading: 'Reading & Care Rules for Digital & Lab Thermometers',
                    points: [
                      '**Clinical:** Wash tip with soap and water before/after use without wetting the digital display; do not hold by the tip.',
                      '**Laboratory (-10 °C to 110 °C):** Usually filled with red-coloured **alcohol** or mercury. Never hold by the bulb; hold **vertically** inside water without touching the bottom or walls of the beaker.',
                      '**Crucial Rule:** Read a laboratory thermometer **while the bulb is still immersed**, because the liquid column falls immediately once lifted out into air!'
                    ]
                  }
                ]
              },
              {
                title: '3. Weather Air Temperature & Anna Mani ("Weather Woman of India")',
                intro: 'Wall **room thermometers** and weather station sensors track daily **maximum and minimum air temperatures** for weather forecasts. **Activity 7.6** also proves water stays at a constant temperature while melting or boiling.',
                image: {
                  src: '/images/notes/c6-sci-ch7-annamani.jpg',
                  alt: 'Portrait of pioneering Indian meteorologist Anna Mani holding weather instruments',
                  caption: 'Anna Mani (1918–2001): Designed Indian weather-measuring instruments and championed wind & solar energy.'
                },
                miniStories: [
                  {
                    title: 'Anna Mani (1918–2001) & Absolute Zero',
                    text: 'Called the **"Weather Woman of India"**, **Anna Mani** built precision meteorological instruments in India and pioneered wind and solar energy measurements. Scientists also discovered there is a lowest possible temperature in the universe—**absolute zero** at **-273.15 °C (0 K)**—even though high temperatures (like the Sun’s **15 million °C** core) have no upper limit!'
                  }
                ],
                reviseBox: {
                  question: 'Why did Phiban and her Shillong classmates record boiling water around 98.0 °C instead of 100 °C, and why can’t you read a lab thermometer after taking it out of soup?',
                  answer: 'Shillong is at high altitude (or students varied slightly in reading technique), while pure water stays steady during boiling; and a lab thermometer has **no kink** to hold the liquid column, so the level drops immediately upon removal!'
                }
              }
            ],
            glossary: [
              { term: 'Temperature', meaning: 'A reliable measure of the hotness or coldness of an object.' },
              { term: 'Clinical vs Laboratory Thermometer', meaning: 'Clinical measures human body temperature (35–42 °C); Laboratory measures wider ranges (-10 °C to 110 °C) while immersed.' },
              { term: 'Celsius / Fahrenheit / Kelvin', meaning: 'The three temperature scales (°C, °F, K); kelvin (K) is the SI unit of temperature.' },
              { term: 'Absolute Zero', meaning: 'The lowest scientifically achievable temperature, near -273.15 °C (0 K).' }
            ],
            takeaways: [
              'Touch is unreliable for judging hotness/coldness—measure **temperature** with a **thermometer**.',
              'Healthy average human body temperature is **37.0 °C (98.6 °F)**; digital thermometers avoid toxic mercury.',
              '**kelvin (K)** is the SI unit of temperature (**K = °C + 273.15**, no degree symbol before K).',
              'Read a **laboratory thermometer** vertically **while still immersed**, without touching the container walls or bottom.',
              'During melting of ice and boiling of water, temperature remains constant.'
            ]
          },
          questions: [
            {
              id: 'c6-s-7-q1',
              exercise: 'Let us enhance our learning • Q1',
              question: 'The normal temperature of a healthy human being is close to ___. (i) 98.6 °C  (ii) 37.0 °C  (iii) 32.0 °C  (iv) 27.0 °C.',
              steps: ['On the Celsius scale, average normal healthy human body temperature is 37.0 °C (which equals 98.6 °F).'],
              answer: '(ii) 37.0 °C'
            },
            {
              id: 'c6-s-7-q2',
              exercise: 'Let us enhance our learning • Q2',
              question: '37 °C is the same temperature as ___. (i) 97.4 °F  (ii) 97.6 °F  (iii) 98.4 °F  (iv) 98.6 °F.',
              steps: ['37.0 °C on the Celsius scale corresponds exactly to 98.6 °F on the Fahrenheit scale.'],
              answer: '(iv) 98.6 °F'
            },
            {
              id: 'c6-s-7-q3',
              exercise: 'Let us enhance our learning • Q3 (Fill in the blanks)',
              question: 'Fill in the blanks: (i) The hotness or coldness of a system is determined by its ___. (ii) The temperature of ice-cold water cannot be measured by a ___ thermometer. (iii) The unit of temperature is degree ___.',
              steps: [
                '(i) Temperature measures hotness or coldness reliably.',
                '(ii) Clinical thermometers do not go down to 0 °C (their scale is limited to roughly 35 °C–42 °C), so they cannot measure ice-cold water.',
                '(iii) Since "degree" precedes the blank, it refers to Celsius (or Fahrenheit).'
              ],
              answer: '(i) temperature | (ii) clinical | (iii) Celsius (or Fahrenheit)'
            },
            {
              id: 'c6-s-7-q4',
              exercise: 'Let us enhance our learning • Q4',
              question: 'The range of a laboratory thermometer is usually ___. (i) 10 °C to 100 °C  (ii) -10 °C to 110 °C  (iii) 32 °C to 45 °C  (iv) 35 °C to 42 °C.',
              steps: ['Standard school laboratory thermometers measure from -10 °C below freezing up to 110 °C above boiling water.'],
              answer: '(ii) -10 °C to 110 °C'
            },
            {
              id: 'c6-s-7-q5',
              exercise: 'Let us enhance our learning • Q5 (Fig. 7.6)',
              question: 'Four students measured water temperature using a laboratory thermometer as shown in Fig. 7.6. Who followed the correct way?',
              steps: [
                'Student 1 held the thermometer tilted.',
                'Student 2 let the bulb touch the bottom of the beaker.',
                'Student 3 held the thermometer vertically upright with its bulb fully immersed in water without touching the bottom or walls.',
                'Student 4 held the bulb up in air above the water level.'
              ],
              answer: '(iii) Student 3'
            },
            {
              id: 'c6-s-7-q6',
              exercise: 'Let us enhance our learning • Q6 (Fig. 7.7)',
              question: 'How do you mark 14 °C, 17 °C, and 7.5 °C correctly on the three thermometers drawn in Fig. 7.7?',
              steps: [
                'First thermometer (14 °C): There are 10 divisions between 10 and 20 (each = 1 °C), so shade the column up to 4 small marks above 10 °C.',
                'Second thermometer (17 °C): There are 10 divisions between 10 and 20 (each = 1 °C), so shade up to 7 small marks above 10 °C (3 below 20 °C).',
                'Third thermometer (7.5 °C): Between 0 and 10 there are 20 small divisions (each = 0.5 °C!), so shade up to 15 small marks above 0 °C (or 5 small marks below 10 °C).'
              ],
              answer: '14 °C -> 4 divisions above 10 (each = 1 °C); 17 °C -> 7 divisions above 10 (each = 1 °C); 7.5 °C -> 15 small marks above 0 (each = 0.5 °C).'
            },
            {
              id: 'c6-s-7-q7',
              exercise: 'Let us enhance our learning • Q7 (Fig. 7.8)',
              question: 'Observe the thermometer in Fig. 7.8 and answer: (i) What type of thermometer is it? (ii) What is its reading? (iii) What is the smallest value it can measure?',
              steps: [
                '(i) The scale extends from -10 °C past 40 °C, so it is a laboratory thermometer.',
                '(ii) Counting from 20 °C upwards: the column stands at the 6th small mark past 20 -> 26 °C.',
                '(iii) Between 0 °C and 10 °C there are 10 equal divisions -> 10 ÷ 10 = 1 °C per division.'
              ],
              answer: '(i) Laboratory thermometer | (ii) 26 °C | (iii) 1 °C'
            },
            {
              id: 'c6-s-7-q8',
              exercise: 'Let us enhance our learning • Q8',
              question: 'A laboratory thermometer is not used to measure our body temperature. Give a reason.',
              steps: [
                'A laboratory thermometer must be read while its bulb remains in contact with the object—its liquid level begins dropping immediately once removed from the mouth.',
                'Additionally, it is large, fragile, and harder to read precisely in tenths of a degree around 37 °C compared to a digital clinical thermometer.'
              ],
              answer: 'Its liquid level falls immediately once taken out of the mouth, so it cannot be read after removal (and is fragile/less convenient for body checks).'
            },
            {
              id: 'c6-s-7-q9',
              exercise: 'Let us enhance our learning • Q9 (Table 7.4 — Vaishnavi)',
              question: 'From Vaishnavi’s 3-day fever chart (Table 7.4): (i) What was her highest recorded temperature? (ii) On which day and time? (iii) On which day did her temperature return to normal?',
              steps: [
                '(i) Scanning all readings across Days One, Two, and Three, the maximum value is 40.0 °C.',
                '(ii) On Day One at 7 pm, her temperature reached 40.0 °C.',
                '(iii) On Day Three (especially 4 pm: 37.0 °C, settling cleanly around 36.6 °C–37.2 °C), her temperature returned to normal.'
              ],
              answer: '(i) 40.0 °C | (ii) Day One at 7 pm | (iii) Day Three.'
            },
            {
              id: 'c6-s-7-q10',
              exercise: 'Let us enhance our learning • Q10 (Fig. 7.9)',
              question: 'If you have to measure 22.5 °C accurately, which of the three thermometers (a), (b), or (c) in Fig. 7.9 will you use? Explain.',
              steps: [
                'Check the smallest division (least count) of each between 20 °C and 30 °C (difference = 10 °C):',
                'Thermometer (a) has 10 divisions -> 1 °C per division (cannot show .5 precisely).',
                'Thermometer (b) has 20 divisions -> 10 ÷ 20 = 0.5 °C per division (can clearly read 22.5 °C!).',
                'Thermometer (c) has 5 divisions -> 10 ÷ 5 = 2 °C per division.'
              ],
              answer: 'Thermometer (b), because it has 20 divisions per 10 °C so each small division measures 0.5 °C, allowing exact reading of 22.5 °C.'
            },
            {
              id: 'c6-s-7-q11',
              exercise: 'Let us enhance our learning • Q11 (Fig. 7.10)',
              question: 'The temperature shown by the thermometer in Fig. 7.10 is ___. (i) 28.0 °C  (ii) 27.5 °C  (iii) 26.5 °C  (iv) 25.3 °C.',
              steps: [
                'Between 25 °C and 30 °C (5 °C gap) there are 10 equal divisions -> each small tick = 0.5 °C.',
                'Counting ticks past 25 °C: 25.5, 26.0, 26.5, 27.0, 27.5 °C — the red column stops exactly at 27.5 °C.'
              ],
              answer: '(ii) 27.5 °C'
            },
            {
              id: 'c6-s-7-q12',
              exercise: 'Let us enhance our learning • Q12',
              question: 'A laboratory thermometer has 50 divisions between 0 °C and 100 °C. What does each division measure?',
              steps: [
                'Total temperature span = 100 °C - 0 °C = 100 °C.',
                'Value of 1 division = 100 °C ÷ 50 = 2 °C.'
              ],
              answer: '2 °C per division'
            },
            {
              id: 'c6-s-7-q13',
              exercise: 'Let us enhance our learning • Q13',
              question: 'How would you draw the scale portion between 10 °C and 20 °C where the smallest division reads 0.5 °C?',
              steps: [
                'Total span between 10 °C and 20 °C is 10 °C.',
                'Number of small divisions needed = 10 ÷ 0.5 = 20 equal intervals.',
                'Draw major long ticks at 10, 15, and 20, medium ticks at 11, 12, 13, 14, 16, 17, 18, 19, and shorter half-way ticks at every .5 °C mark.'
              ],
              answer: 'Divide the space between 10 °C and 20 °C into 20 equal intervals so each small mark represents 0.5 °C.'
            },
            {
              id: 'c6-s-7-q14',
              exercise: 'Let us enhance our learning • Q14',
              question: 'Komal tells you that she has a fever of 101 degrees. Does she mean it on the Celsius scale or Fahrenheit scale?',
              steps: [
                'Normal human body temperature is 37 °C (98.6 °F), and fever cannot reach 101 °C (water boils at ~100 °C and humans cannot survive above ~42 °C!).',
                'On the Fahrenheit scale, 101 °F is just slightly above 98.6 °F, indicating a moderate fever.'
              ],
              answer: 'Fahrenheit scale (101 °F), because human body temperature normally stays between 35 °C and 42 °C (never 101 °C).'
            }
          ],
          quiz: [
            { q: 'What happens in Activity 7.1 when you dip your warm-water hand and ice-water hand together into tap water?', options: ['Both hands feel the exact same coolness', 'Warm-water hand feels cool while ice-water hand feels warm', 'Tap water turns to ice', 'Both hands go numb instantly'], correct: 1, explanation: 'Touch depends on prior temperature, proving touch alone is unreliable.' },
            { q: 'Why are mercury clinical thermometers being replaced by digital thermometers?', options: ['Mercury is too cheap', 'Mercury is extremely toxic and hard to dispose of if broken', 'Digital thermometers measure boiling oil', 'Mercury freezes at room temperature'], correct: 1, explanation: 'Digital thermometers use safe heat sensors instead of toxic mercury.' },
            { q: 'Which non-contact clinical thermometers were widely used during COVID-19 to reduce infection risk?', options: ['Laboratory alcohol thermometers', 'Infrared thermometers', 'Sand clocks', 'Barometers'], correct: 1, explanation: 'Infrared thermometers measure body temperature from a distance without contact.' },
            { q: 'What is the SI unit of temperature?', options: ['degree Celsius (°C)', 'degree Fahrenheit (°F)', 'kelvin (K)', 'joule (J)'], correct: 2, explanation: 'kelvin (symbol K, without a degree sign) is the SI unit of temperature.' },
            { q: 'How do you convert 25 °C into Kelvin?', options: ['25 + 100 = 125 K', '25 + 273.15 = 298.15 K', '273.15 - 25 = 248.15 K', '25 × 1.8 = 45 K'], correct: 1, explanation: 'Temperature in K = Temperature in °C + 273.15.' },
            { q: 'Which Indian scientist, known as the "Weather Woman of India", invented weather instruments and championed wind & solar energy?', options: ['Janaki Ammal', 'Anna Mani', 'Kalpana Chawla', 'Tessy Thomas'], correct: 1, explanation: 'Anna Mani (1918–2001) is known as the Weather Woman of India.' },
            { q: 'Why must a laboratory thermometer be read WHILE still immersed in the liquid?', options: ['Otherwise light bends the glass', 'The liquid level begins dropping as soon as it is taken out', 'It explodes above 50 °C', 'It needs stirring while reading'], correct: 1, explanation: 'Removing the bulb into cooler air makes the liquid column immediately fall.' },
            { q: 'What is the normal temperature range marked on a standard school laboratory thermometer?', options: ['35 °C to 42 °C', '-10 °C to 110 °C', '0 °C to 50 °C', '90 °F to 110 °F'], correct: 1, explanation: 'Lab thermometers commonly cover -10 °C to 110 °C.' },
            { q: 'During the boiling of pure water or melting of ice, what happens to its temperature?', options: ['Keeps rising rapidly', 'Keeps falling', 'Remains constant', 'Becomes negative'], correct: 2, explanation: 'Temperature stays steady throughout melting of ice and boiling of water.' },
            { q: 'What is the lowest scientifically possible temperature called "absolute zero"?', options: ['0 °C', '-100 °C', '-273.15 °C (0 K)', '-37 °C'], correct: 2, explanation: 'Absolute zero is close to -273.15 °C (0 kelvin).' }
          ]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'A Journey through States of Water',
          summary: 'Three states of water (ice, liquid water, invisible water vapour), phase changes (melting, freezing, evaporation, condensation), factors affecting evaporation rate, cooling by evaporation (matka, surahi, pot-in-pot cooler), cloud formation around dust, and the water cycle.',
          formulas: [
            'Solid (Ice) <--Freezing / Melting--> Liquid (Water) <--Condensation / Evaporation--> Gas (Water Vapour)',
            'Faster Evaporation: Higher Temperature (Sunlight) + Larger Exposed Surface Area + Faster Air Movement (Wind) + Lower Humidity',
            'Humidity = Amount of water vapour present in the air (high on rainy days -> slower evaporation)',
            'Cooling Effect: Liquid water absorbs heat from surroundings/skin/matka while evaporating, making them cool'
          ],
          notes: {
            openingQuote: {
              text: '“If it does not rain well, even the mighty ocean will be drained.”',
              source: 'Thirukkural — NCERT Class 6 Science Chapter 8'
            },
            sections: [
              {
                title: '1. Three States of Water & Phase Transitions',
                intro: 'Siblings **Aavi** and **Thirav** debate whether ice and liquid water are the same substance—melting an ice cube in a cup proves they are **two states of water**! Adding water disappearing from a steel plate (**evaporation**) reveals the third **gaseous state: water vapour** (invisible in air; visible white "steam" contains tiny condensed water droplets).',
                image: {
                  src: '/images/notes/c6-sci-ch8-watercycle.jpg',
                  alt: 'States of Water & The Water Cycle diagram illustrating Melting, Freezing, Evaporation, Condensation around dust, Rain & Snow, and Groundwater',
                  caption: 'Water cycles continuously through evaporation, cloud condensation around dust, rain/snow, rivers, and groundwater.'
                },
                comparisonTable: {
                  headers: ['State of Water', 'Shape & Volume', 'Flow / Spread', 'Change Process & Examples'],
                  rows: [
                    ['Solid (Ice)', 'Fixed shape and fixed volume', 'Does not flow or spread', 'Melts to liquid on heating; Freezes from liquid on cooling'],
                    ['Liquid (Water)', 'Takes container shape; fixed volume', 'Flows and spreads while volume stays constant', 'Evaporates continuously even at room temperature (drying clothes, sweat)'],
                    ['Gas (Water Vapour)', 'No fixed shape; fills all space', 'Spreads across entire available space (invisible)', 'Condenses back to liquid droplets on cooling (dew, cold glass tumbler, AWG machines)']
                  ]
                },
                dontMiss: {
                  title: 'Proving Cold-Glass Droplets Come from Air, Not Seepage!',
                  text: 'In **Activity 8.4**, Aavi and Thirav cover a half-filled iced glass, mark the inner water level, and weigh it on a digital balance for 30 minutes: **weight INCREASES** while the **inside water level stays UNCHANGED**, proving droplets come from **condensation of atmospheric water vapour**, not seepage! **Atmospheric Water Generators (AWGs)** use this exact principle.'
                }
              },
              {
                title: '2. What Makes Water Evaporate Faster or Slower?',
                intro: 'In **Activities 8.7 & 8.8**, spreading water on a wide plate dries far faster than in a narrow bottle cap, and placing water in bright **sunlight** dries faster than in **shade**. Likewise, clothes dry faster on a **windy day** and slower on a **humid rainy day**!',
                image: {
                  src: '/images/notes/c6-sci-ch8-evaporation.jpg',
                  alt: 'Experiment comparing water evaporation in direct sunlight versus shade',
                  caption: 'Activity 8.8: Water evaporates faster under warm sunlight than in shade; wider area and strong wind also speed it up.'
                },
                subsections: [
                  {
                    heading: 'Four Factors Controlling Evaporation Speed',
                    points: [
                      '**1. Exposed Surface Area:** Spreading water over a larger surface area (plate vs bottle cap) exposes more liquid to air -> faster evaporation.',
                      '**2. Temperature / Sunlight:** Higher temperature supplies heat -> faster evaporation.',
                      '**3. Air Movement (Wind / Fan):** Moving air blows humid air away from wet surfaces -> clothes/sweat dry faster under a fan!',
                      '**4. Humidity:** High moisture already in the air (rainy day) slows evaporation down.'
                    ]
                  }
                ]
              },
              {
                title: '3. Cooling Effect, Cloud Formation & Water Cycle',
                intro: 'Why is drinking water in an earthen **matka** or **surahi** noticeably cooler than in a steel pot? Tiny pores let water seep through clay and evaporate—absorbing heat and producing a natural **cooling effect**!',
                image: {
                  src: '/images/notes/c6-sci-ch8-surahi.jpg',
                  alt: 'Traditional clay surahi earthen vessel keeping drinking water cool via evaporation',
                  caption: 'Fig. 8.8: Clay vessels (matka, surahi) and electricity-free pot-in-pot coolers chill contents through evaporative cooling.'
                },
                subsections: [
                  {
                    heading: 'How Clouds Form Clouds & Rain (Activity 8.10)',
                    points: [
                      'Water vapour is **lighter than air**, so it rises high into the cool atmosphere.',
                      'In **Activity 8.10**, adding smoke from burnt newspaper inside a squeezed plastic bottle provides **tiny invisible dust particles**, around which water vapour **condenses** to create visible haze/clouds!',
                      'Millions of tiny droplets merge into heavy drops falling as **rain** (or hail/snow). Rivers and underground **groundwater** return water back to the oceans—completing the **water cycle**.'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Why does sitting under a ceiling fan after playing outside feel cool, even though the fan does not refrigerate room air?',
                  answer: 'Moving air speeds up **evaporation of sweat** from your skin; evaporating sweat absorbs heat from your body, giving a strong **cooling effect**!'
                }
              }
            ],
            glossary: [
              { term: 'Evaporation', meaning: 'Conversion of liquid water into water vapour (occurs continuously even at room temperature).' },
              { term: 'Condensation', meaning: 'Conversion of water vapour (gas) back into liquid droplets upon cooling.' },
              { term: 'Melting & Freezing', meaning: 'Solid turning to liquid (melting on heating) and liquid turning to solid (freezing on cooling).' },
              { term: 'Humidity', meaning: 'The amount of water vapour present in the air.' },
              { term: 'Water Cycle', meaning: 'Continuous circulation of water between Earth’s surface and the atmosphere via evaporation, condensation, rain/snow, and flow back to oceans.' }
            ],
            takeaways: [
              'Ice, liquid water, and invisible water vapour are **three interconvertible states** of the same substance.',
              '**Condensation** creates droplets outside an iced glass, morning dew on grass, and clouds around **dust particles**.',
              'Evaporation speeds up with **wider surface area, heat/sunlight, wind**, and **low humidity**.',
              'Evaporation creates a **cooling effect**—used in **matka, surahi, pot-in-pot coolers**, and sanitiser/sweat evaporation.',
              'Freshwater is scarce compared to salty oceans—conserve water and prevent pollution.'
            ]
          },
          questions: [
            {
              id: 'c6-s-8-q1',
              exercise: 'Let us enhance our learning • Q1',
              question: 'Which of the following best describes condensation? (i) Conversion of water into vapour  (ii) Liquid into gaseous state  (iii) Formation of clouds from tiny droplets  (iv) Conversion of water vapour into its liquid state.',
              steps: ['Condensation is specifically the phase change of gas (water vapour) cooling back into liquid state (water droplets).'],
              answer: '(iv) The conversion of water vapour into its liquid state.'
            },
            {
              id: 'c6-s-8-q2',
              exercise: 'Let us enhance our learning • Q2',
              question: 'Identify in which of the given processes evaporation is very important: (i) Colouring with (a) crayons (b) water colours (c) acrylic colours (d) pencil colours; (ii) Writing on paper with (a) pencil (b) ink pen (c) ball point pen.',
              steps: [
                '(i) Water colours (b) (and water-based acrylics when thinned) dry because the water mixed in them evaporates into the air, leaving pigment on paper; crayons and pencil colours are dry solids.',
                '(ii) Ink pen (b) uses liquid ink that dries on paper through evaporation of its water/solvent.'
              ],
              answer: '(i) Water colours (and water-based acrylic paints) | (ii) Ink pen'
            },
            {
              id: 'c6-s-8-q3',
              exercise: 'Let us enhance our learning • Q3',
              question: 'We see green plastic grass at many places. Space around natural grass feels cooler than space around plastic grass. Why?',
              steps: [
                'Natural living grass plants continuously absorb water from soil and release water vapour from leaves (transpiration/evaporation), and moist soil underneath evaporates water too.',
                'Evaporation absorbs heat from surrounding air, cooling the space near natural grass; dry plastic grass cannot hold or evaporate moisture and warms up under sunlight.'
              ],
              answer: 'Natural grass and its moist soil release water that evaporates and absorbs surrounding heat (evaporative cooling), whereas dry plastic grass cannot.'
            },
            {
              id: 'c6-s-8-q4',
              exercise: 'Let us enhance our learning • Q4',
              question: 'Give examples of liquids other than water that evaporate.',
              steps: [
                'Hand sanitiser (alcohol) evaporates very fast on hands, leaving a cooling feel.',
                'Other examples: Petrol, nail polish remover (acetone), perfume/spirit, kerosene, and milk (water content evaporates).'
              ],
              answer: 'Hand sanitiser (alcohol), perfume, acetone (nail polish remover), petrol, and spirit.'
            },
            {
              id: 'c6-s-8-q5',
              exercise: 'Let us enhance our learning • Q5',
              question: 'Fans move air around, creating a cooling sensation, yet fans are used to dry wet clothes even though evaporation needs heat. Explain.',
              steps: [
                'As wet clothes evaporate water, a thin humid layer of air saturated with water vapour forms just above the fabric, slowing down further drying.',
                'A fan blows away this humid air continuously and brings drier air across the cloth—increasing air movement speeds up evaporation rapidly without needing higher room heat.'
              ],
              answer: 'Moving air from a fan sweeps away moist vapour near the cloth and brings drier air, greatly speeding up evaporation even at normal room temperature.'
            },
            {
              id: 'c6-s-8-q6',
              exercise: 'Let us enhance our learning • Q6',
              question: 'Why is drain sludge left in heaps beside the drain for 3–4 days before transporting it as manure? Explain how this reduces cost and improves safety.',
              steps: [
                'Leaving wet sludge out in sun and air for 3–4 days lets most of its water evaporate away.',
                'Cost reduction: Drying makes the sludge much lighter and less bulky, cutting transport fuel and trips.',
                'Safety: Dry sludge stops dripping messy/germ-laden liquid, is far easier and cleaner to shovel, and reduces foul odour and microbial spread.'
              ],
              answer: 'Water evaporates over 3–4 days, making sludge lighter/smaller (cheaper to transport) and drier/safer without dripping contaminated water.'
            },
            {
              id: 'c6-s-8-q7',
              exercise: 'Let us enhance our learning • Q7',
              question: 'Identify household activities involving evaporation and explain how knowing about evaporation helps in daily life.',
              steps: [
                'Household examples: Drying washed clothes on a clothesline, drying freshly mopped floors, drying wet hair, making papad/pickles/dried chillies in sunlight, boiling down milk/tea, cooling water in an earthen matka.',
                'Daily usefulness: We spread clothes out fully under sun/wind (wider surface area + airflow = fast drying), switch on fans after mopping, and use matkas or pot-in-pot coolers for natural electricity-free cooling.'
              ],
              answer: 'Activities: Drying clothes, mopped floors, sweat, sun-drying pickles/grains, cooling matkas. Knowing evaporation helps us spread surfaces wide and use sunlight/wind effectively.'
            },
            {
              id: 'c6-s-8-q8',
              exercise: 'Let us enhance our learning • Q8',
              question: 'How is water present in the solid state in nature?',
              steps: [
                'Water occurs naturally in the solid state as snow, ice sheets, glaciers on high mountain peaks (like the Himalayas) and polar ice caps (Arctic & Antarctica), frost, and hailstones.'
              ],
              answer: 'As snow, mountain glaciers, polar ice caps, frost, and hailstones.'
            },
            {
              id: 'c6-s-8-q9',
              exercise: 'Let us enhance our learning • Q9',
              question: 'Reflect on the statement: "Water is our responsibility before it is our right." Share your thoughts.',
              steps: [
                'While oceans cover two-thirds of Earth, ocean water is salty and only a tiny fraction of accessible freshwater (rivers, lakes, groundwater) supports all humans, animals, and plants.',
                'With rising populations, overusing or polluting rivers with plastics and waste causes acute scarcity. Therefore, every person has a duty to prevent leaks, conserve water, harvest rainwater, and keep water bodies clean before claiming the right to use it.'
              ],
              answer: 'Freshwater is scarce and easily polluted; saving every drop, preventing leaks, and keeping rivers trash-free ensures clean water remains available for everyone and nature.'
            },
            {
              id: 'c6-s-8-q10',
              exercise: 'Let us enhance our learning • Q10',
              question: 'The seat of a two-wheeler parked in the hot sun has become very hot. How can you cool it down?',
              steps: [
                'Park or move the two-wheeler into the shade, or place a wet cloth/wipe lightly with water and wait/fan it.',
                'Reason: When water on the seat evaporates, it absorbs heat directly from the hot seat surface, cooling it down rapidly.'
              ],
              answer: 'Move it into shade and wipe or place a damp cloth on the seat so evaporating water absorbs heat and cools it down.'
            }
          ],
          quiz: [
            { q: 'Why do water droplets appear on the outside of a glass holding ice-cold lemonade?', options: ['Ice melts right through the glass wall', 'Water vapour in warm air condenses on the cold outer surface', 'Lemon juice splashes upwards', 'Glass turns into water'], correct: 1, explanation: 'Invisible water vapour in surrounding air cools upon touching the cold glass and condenses into liquid droplets.' },
            { q: 'How did Aavi and Thirav prove in Activity 8.4 that outer droplets came from air rather than seeping through the glass?', options: ['The water level dropped to zero', 'Total weight on the balance INCREASED while the marked inside level stayed unchanged', 'Glass broke', 'Ice turned green'], correct: 1, explanation: 'Adding extra weight from outside condensation while inside level stays unchanged proves air is the source.' },
            { q: 'Which machine mimics cold-glass condensation to produce drinking water from humid air?', options: ['Threshing machine', 'Atmospheric Water Generator (AWG)', 'Magnetic separator', 'Winnowing supa'], correct: 1, explanation: 'AWGs cool humid air to condense water vapour into potable liquid water.' },
            { q: 'In Activity 8.7 & 8.8, which setup evaporates water the FASTEST?', options: ['Narrow bottle cap in shade', 'Wide open plate in warm sunlight and breeze', 'Closed jar in dark fridge', 'Narrow cap on a rainy day'], correct: 1, explanation: 'Larger surface area, higher temperature (sunlight), wind, and low humidity accelerate evaporation.' },
            { q: 'Why is drinking water stored in an earthen matka or surahi cooler than water in a stainless steel pot?', options: ['Clay creates ice inside', 'Tiny pores let water seep out and evaporate, absorbing heat (cooling effect)', 'Steel heats water electrically', 'Surahi blocks oxygen'], correct: 1, explanation: 'Continuous evaporation through porous clay withdraws heat from the vessel and cools the water.' },
            { q: 'In Activity 8.10, why was smoke from burnt newspaper needed inside the plastic bottle to form visible haze/clouds?', options: ['Newspaper turned blue', 'Smoke added tiny invisible dust particles around which water vapour condensed', 'Smoke melted the bottle', 'Bottle needed more weight'], correct: 1, explanation: 'Water vapour condenses easily around tiny suspended dust/smoke particles to form cloud droplets.' },
            { q: 'Why does water vapour rise upward in the atmosphere to form clouds?', options: ['Water vapour is heavier than rocks', 'Water vapour is lighter than air', 'Gravity pushes steam up', 'Wind only blows upward'], correct: 1, explanation: 'Like balloons filled with light gas, water vapour is lighter than air and rises.' },
            { q: 'What is "humidity"?', options: ['Temperature of ice', 'Amount of water vapour present in the air', 'Speed of wind', 'Saltiness of ocean water'], correct: 1, explanation: 'Humidity measures the water vapour content in air; high humidity on rainy days slows evaporation.' },
            { q: 'Which statement correctly contrasts ice, liquid water, and water vapour?', options: ['Only ice has fixed volume', 'Liquid water takes container shape while keeping volume fixed; vapour spreads into the entire space', 'Vapour has a fixed shape', 'All three flow equally'], correct: 1, explanation: 'Solids keep shape & volume; liquids take container shape with fixed volume; gases spread throughout space.' },
            { q: 'What happens when hand sanitiser is rubbed onto your palms and evaporates quickly?', options: ['Palms feel hot', 'Palms feel cool due to evaporative cooling', 'Water freezes into snow', 'Palms turn violet'], correct: 1, explanation: 'Rapid evaporation absorbs heat from your skin, causing a cool sensation.' }
          ]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'Methods of Separation in Everyday Life',
          summary: 'Need for separation during Malli and Valli’s Bharat ki Yatra: handpicking, threshing & mechanical threshers, winnowing with a soop, sieving, evaporation & seawater salt pans (Dandi March, Sambhar Lake), sedimentation & decantation, filtration (cloth, filter paper, residue vs filtrate), churning, and magnetic separation.',
          formulas: [
            'Handpicking (size/colour/shape difference, small impurity) | Threshing (beating stalks to loosen grain) | Winnowing (wind/air separates lighter husk from heavy grain)',
            'Sieving (different solid particle sizes) | Magnetic Separation (attracts iron/magnetic parts out of non-magnetic mix)',
            'Sedimentation (heavy insoluble solid settles) -> Decantation (pouring off top liquid/separated oil) -> Filtration (fine pores trap Residue; clear Filtrate passes through)',
            'Evaporation (heats liquid away to recover dissolved solid like salt) | Churning (extracts lighter butter floating on buttermilk)'
          ],
          notes: {
            openingQuote: {
              text: '“Sadhu aisa chahiye jaisa soop subhay; saar saar ko gahi rahai thotha dei uday — Like a winnowing basket, the wise keep what is valuable and let chaff blow away.”',
              source: 'Sant Kabir — NCERT Class 6 Science Chapter 9'
            },
            sections: [
              {
                title: '1. Solid–Solid Separation: Handpicking, Threshing, Winnowing & Sieving',
                intro: 'Siblings **Malli** and **Valli** travel across India—from Haryana’s wheat fields to Ahmedabad’s Sabarmati Ashram, Puducherry, Madhya Pradesh, and Shillong—discovering everyday **separation methods** that either remove unwanted impurities (like stones in rice or mud in water) or collect two useful components (like **butter and buttermilk**)!',
                image: {
                  src: '/images/notes/c6-sci-ch9-separation.jpg',
                  alt: 'Four-panel textbook diagram illustrating Winnowing with supa, Sieving bran from flour, Filtration with funnel & conical flask, and Evaporation of salt solution',
                  caption: 'Four classic separation techniques matched to particle weight, particle size, insolubility, and dissolved solids.'
                },
                comparisonTable: {
                  headers: ['Method', 'Mixture / Property Used', 'Real-Life Example from NCERT Ch 9'],
                  rows: [
                    ['Handpicking', 'Small amount of solid differing in size, colour, or shape', 'Picking stones out of wheat/rice; setting aside whole black pepper from pulao'],
                    ['Threshing', 'Grains attached to dried harvested crop stalks', 'Beating wheat stalks on wooden logs (modern machines called threshers do threshing + winnowing together!)'],
                    ['Winnowing', 'Heavier & lighter solid components separated by wind/blowing', 'Farmer pouring threshed grain from a bamboo soop; blowing peanut skins off roasted peanuts'],
                    ['Sieving', 'Solids differing in particle size relative to sieve holes', 'Sifting coarse wheat bran from fine flour (meethi puri); separating pebbles from construction sand']
                  ]
                }
              },
              {
                title: '2. Solid–Liquid & Liquid–Liquid Methods: Evaporation, Decantation & Filtration',
                intro: 'At **Sabarmati Ashram** (famous for Mahatma Gandhi’s **Dandi March / Namak Satyagraha**), Malli and Valli learn how common salt is harvested by **evaporating seawater** in shallow solar pits (just like Rajasthan’s **Sambhar Lake**). Later in Puducherry, **Dada** shows how tea leaves can settle (**sedimentation**), be poured gently (**decantation**), or be caught completely in a strainer (**filtration**)!',
                subsections: [
                  {
                    heading: 'Comparing Sedimentation, Decantation, Filtration & Evaporation',
                    points: [
                      '**Evaporation:** Recovers a dissolved solid (like salt from salt water) by boiling or sun-drying liquid away—also used in **Ayurveda** to shade-dry medicinal herbs safely.',
                      '**Sedimentation & Decantation:** Letting heavy insoluble solids (mud, tea leaves, washed dal/rice water) settle down (**sedimentation**), then tilting to pour off clear liquid or separate **oil floating on water** (**decantation**).',
                      '**Filtration:** Pouring through pores/mesh (**tea strainer, muslin cloth, cotton, charcoal, sand, or folded filter paper cone in a funnel**). Undissolved mud stays as **residue** on filter paper; clear liquid collecting in the flask is **filtrate**!',
                      '**Did You Know?** Tea bags shifted from soft silk cloth -> muslin/gauze -> fine **filter paper** today! And sadly, fishing nets acting like giant filters also trap plastic bottles and wrappers polluting rivers.'
                    ]
                  }
                ]
              },
              {
                title: '3. Churning, Magnetic Separation & Multi-Step Mixtures',
                intro: 'In Madhya Pradesh, a dhaba painting shows **churning** curd with a big **mathni** so lighter butter floats atop leftover buttermilk. Finally in Shillong, a carpenter uses a magnet (**magnetic separation**) to pull dropped iron nails cleanly out of sawdust—just like **industrial crane magnets** pull scrap iron from heaps for recycling!',
                dontMiss: {
                  title: 'Separating Multi-Component Mixtures (Smart Order!)',
                  text: 'Need to separate **iron nails, sand, black pepper, stones, common salt, and water**? (1) Magnet pulls iron nails; (2) Handpick stones/black pepper (or sieve); (3) Stir remainder in water—sand settles; filter to trap sand as residue; (4) Evaporate salt-water filtrate to crystallise pure salt!'
                },
                reviseBox: {
                  question: 'Valli wants to winnow rice from husk inside a completely closed room with zero wind. How can you help her?',
                  answer: 'Either take the bamboo **soop** outdoors into natural breeze, or switch on a **table/pedestal fan** to create steady moving air across the falling mixture!'
                }
              }
            ],
            glossary: [
              { term: 'Handpicking & Threshing', meaning: 'Picking visible solids by hand vs beating harvested stalks to release grains.' },
              { term: 'Winnowing', meaning: 'Using wind or blown air with a bamboo tray (soop) to blow away lighter husk from heavier grain.' },
              { term: 'Sieving', meaning: 'Separating fine particles from coarse ones using holes of a specific size in a sieve.' },
              { term: 'Sedimentation & Decantation', meaning: 'Allowing heavy insoluble particles to settle at the bottom, then pouring off the upper liquid layer.' },
              { term: 'Filtration (Residue & Filtrate)', meaning: 'Separating fine insoluble solids through porous paper/cloth; trapped solid is residue and clean liquid below is filtrate.' },
              { term: 'Churning & Magnetic Separation', meaning: 'Agitating curd to separate lighter butter, and using magnets to lift magnetic iron items out of mixtures.' }
            ],
            takeaways: [
              'Separation removes unwanted impurities OR collects multiple useful substances.',
              '**Handpicking** (visible difference), **threshing** (beating stalks), **winnowing** (wind + weight), and **sieving** (particle size) handle solid mixtures.',
              '**Evaporation** recovers dissolved salt; **sedimentation/decantation** works for heavy settled solids or layered **oil & water**.',
              '**Filtration** through fine pores (filter paper/cloth) separates fine insoluble particles cleanly as **residue** and **filtrate**.',
              '**Churning** extracts butter from curd; **magnetic separation** extracts iron nails or scrap iron.'
            ]
          },
          questions: [
            {
              id: 'c6-s-9-q1',
              exercise: 'Let us enhance our learning • Q1',
              question: 'What purpose does handpicking serve in the process of separation? (i) Filtration  (ii) Sorting  (iii) Evaporation  (iv) Decantation.',
              steps: ['Handpicking removes or sorts out visible unwanted particles (like stones from grains) by difference in size, colour, or shape.'],
              answer: '(ii) Sorting'
            },
            {
              id: 'c6-s-9-q2',
              exercise: 'Let us enhance our learning • Q2',
              question: 'Which substances are commonly separated using the churning method? (i) Oil from water  (ii) Sand from water  (iii) Cream from milk / Butter from curd  (iv) Oxygen from air.',
              steps: ['Churning curd (or milk) with a mathni makes the lighter butter/cream float to the top so it separates from buttermilk/skimmed milk.'],
              answer: '(iii) Cream from milk (butter from curd)'
            },
            {
              id: 'c6-s-9-q3',
              exercise: 'Let us enhance our learning • Q3',
              question: 'Which factor is usually essential for filtration? (i) Apparatus size  (ii) Presence of air  (iii) Pore size  (iv) Temperature of mixture.',
              steps: ['Filtration works only if the filter pores are smaller than the solid particles to be trapped while letting liquid pass through.'],
              answer: '(iii) Pore size'
            },
            {
              id: 'c6-s-9-q4',
              exercise: 'Let us enhance our learning • Q4 (True or False + Corrections)',
              question: 'State with reasons whether these statements are True [T] or False [F], and correct any False statements.',
              trueFalse: [
                { statement: '(i) Salt can be separated from salt solution by keeping it under the Sun.', isTrue: true, explanation: 'True — Water evaporates under sunlight, leaving solid salt crystals behind.' },
                { statement: '(ii) Handpicking should be used only when the quantity of one component is less.', isTrue: true, explanation: 'True — Handpicking is practical only when undesirable impurities are present in small amounts.' },
                { statement: '(iii) A mixture of puffed rice and rice grains can be separated by threshing.', isTrue: false, explanation: 'False — Light puffed rice and heavier rice grains are separated by winnowing, not threshing.' },
                { statement: '(iv) A mixture of mustard oil and lemon water can be separated by decantation.', isTrue: true, explanation: 'True — Oil floats as a separate top layer over water and can be poured off carefully by decantation.' },
                { statement: '(v) Sieving is used to separate a mixture of rice flour and water.', isTrue: false, explanation: 'False — Filtration (using fine cloth or filter paper) separates fine insoluble rice flour from liquid water, whereas sieving separates dry solids of different sizes.' }
              ],
              answer: '(i) True, (ii) True, (iii) False (use winnowing), (iv) True, (v) False (use filtration/sedimentation-decantation).'
            },
            {
              id: 'c6-s-9-q5',
              exercise: 'Let us enhance our learning • Q5 (Match Columns)',
              question: 'Match each mixture in Column I with its method in Column II: (i) Gram flour + black gram  (ii) Chalk powder + water  (iii) Corn + potatoes  (iv) Iron powder + sawdust  (v) Oil + water.',
              steps: [
                '(i) Gram flour (fine) + whole black gram (big) -> (d) Sieving.',
                '(ii) Fine chalk powder + water -> (e) Filtration.',
                '(iii) Large pieces of corn + potatoes -> (a) Handpicking.',
                '(iv) Magnetic iron powder + sawdust -> (b) Magnetic separation.',
                '(v) Immiscible oil + water layers -> (c) Decantation.'
              ],
              answer: '(i)-Sieving | (ii)-Filtration | (iii)-Handpicking | (iv)-Magnetic separation | (v)-Decantation.'
            },
            {
              id: 'c6-s-9-q6',
              exercise: 'Let us enhance our learning • Q6',
              question: 'In what situations would you use decantation instead of filtration to separate solids from liquids?',
              steps: [
                'Use decantation when the insoluble solid particles are heavy enough to settle quickly at the bottom on standing—such as washing mud/dust off rice or pulses before cooking, or heavy sand/coarse gravel in water.',
                'Decantation is quick and needs no filter paper or cloth when complete clarity isn’t required or when coarse solids settle cleanly.'
              ],
              answer: 'When heavy insoluble solids (like rice/pulses during washing or coarse sand) settle rapidly at the bottom, letting clear water pour off gently.'
            },
            {
              id: 'c6-s-9-q7',
              exercise: 'Let us enhance our learning • Q7',
              question: 'Can you relate the presence of nasal hair to any separation process?',
              steps: [
                'Yes—nasal hair relates closely to filtration!',
                'Just as filter paper or cloth mesh traps mud while letting clean water pass, tiny hairs and mucus inside our nostrils trap dust particles and allergens from inhaled air so cleaner air enters our lungs.'
              ],
              answer: 'Filtration—nasal hairs act like a biological filter trapping dust and foreign particles before inhaled air reaches the lungs.'
            },
            {
              id: 'c6-s-9-q8',
              exercise: 'Let us enhance our learning • Q8',
              question: 'During the COVID-19 pandemic, everyone wore masks. What material are they generally made of, and what is their role?',
              steps: [
                'Material: Layered woven cotton/muslin cloth or non-woven melt-blown polypropylene fabric with microscopic pores.',
                'Role: They work as fine filters over the nose and mouth—letting air pass freely while blocking respiratory droplets, dust, and airborne microbes/viruses from entering or spreading.'
              ],
              answer: 'Made of multi-layered cotton or fine non-woven fabric, masks act as filters trapping infectious droplets and dust while letting air through.'
            },
            {
              id: 'c6-s-9-q9',
              exercise: 'Let us enhance our learning • Q9',
              question: 'Outline a stepwise procedure to separate each component from a mixture of potatoes, salt, and sawdust.',
              steps: [
                'Step 1 (Handpicking): Pick out the large potatoes directly by hand (or coarse sieve).',
                'Step 2 (Add water & Stir): Pour the remaining salt + sawdust mix into a beaker of water and stir—salt dissolves completely while sawdust floats/remains insoluble.',
                'Step 3 (Filtration): Pour the mixture through a funnel lined with filter paper (or fine cloth) to trap sawdust as residue and collect salty water as filtrate.',
                'Step 4 (Evaporation): Heat the salt-water filtrate in a china dish/pan until all water evaporates, recovering dry salt!'
              ],
              answer: '1. Handpick potatoes -> 2. Dissolve salt+sawdust in water -> 3. Filter to obtain sawdust -> 4. Evaporate filtrate to get salt.'
            },
            {
              id: 'c6-s-9-q10',
              exercise: 'Let us enhance our learning • Q10 (Intelligent Leela)',
              question: 'Choose the right options in the "Intelligent Leela" story and suggest an alternate title.',
              steps: [
                'Selections in order: (1) thirsty -> (2) water -> (3) unfit -> (4) filtered -> (5) muslin cloth -> (6) boiled -> (7) cooling -> (8) filtered -> (9) fit.',
                'Explanation: First remove suspended mud using fine pores of muslin cloth, boil 10 minutes to kill germs, let it cool, and filter once more for clean safe drinking water.',
                'Suggested title: "How Leela Purified Muddy Water" or "Clean Water with Simple Science".'
              ],
              answer: 'thirsty, water, unfit, filtered, muslin cloth, boiled, cooling, filtered, fit | Alternate Title: "Clean Water with Simple Science".'
            }
          ],
          quiz: [
            { q: 'Sant Kabir’s couplet at the start of Chapter 9 compares wise saints to a:', options: ['Magnetic crane', 'Winnowing basket (Soop)', 'China dish', 'Tea strainer'], correct: 1, explanation: 'Just as a soop keeps heavy grain and lets light husk blow away, the wise keep virtues.' },
            { q: 'Why does threshing precede winnowing on wheat farms?', options: ['Beating stalks loosens grains first, then wind separates lighter husk from heavy grain', 'Winnowing freezes wheat first', 'Threshing boils seawater', 'Sieving magnetises wheat'], correct: 0, explanation: 'Threshing frees grain+husk from stalks; winnowing then separates light chaff from grain using wind.' },
            { q: 'What machine performs BOTH threshing and winnowing simultaneously on modern farms?', options: ['Mathni', 'Thresher', 'Conical flask', 'Filter press'], correct: 1, explanation: 'Threshers separate grains from stalks and chaff simultaneously.' },
            { q: 'During filtration in a lab funnel, what is the muddy solid trapped on the filter paper called?', options: ['Filtrate', 'Residue', 'Condensate', 'Brine'], correct: 1, explanation: 'The trapped solid is called residue, while the clear liquid passing through is filtrate.' },
            { q: 'How do traditional coastal pans—and Sambhar Lake in Rajasthan—recover common salt from brine?', options: ['Magnetic separation', 'Churning', 'Solar evaporation in shallow pits', 'Handpicking'], correct: 2, explanation: 'Sunlight and air evaporate water from shallow seawater/salt-lake pits, leaving salt behind.' },
            { q: 'Which method easily separates a mixture of mustard oil floating on water?', options: ['Winnowing', 'Decantation', 'Threshing', 'Sieving'], correct: 1, explanation: 'After settling into two separate layers, the top oil layer can be poured off via decantation.' },
            { q: 'Which material was originally used to make early tea bags before gauze and modern filter paper?', options: ['Plastic foil', 'Soft cloth like silk', 'Iron mesh', 'Charcoal blocks'], correct: 1, explanation: 'Silk held tea leaves without falling apart in hot water before paper replaced it.' },
            { q: 'Why do industrial recyclers mount powerful magnets on cranes?', options: ['To evaporate water from trash', 'To pull scrap iron articles from mixed waste heaps for recycling', 'To winnow plastic wrappers', 'To sieve sand'], correct: 1, explanation: 'Magnetic separation efficiently recovers iron scrap for reuse.' },
            { q: 'To separate iron nails mixed with sawdust in a carpenter’s shop, what is fastest?', options: ['Evaporating sawdust', 'Moving a magnet through the sawdust', 'Churning in water', 'Boiling in a china dish'], correct: 1, explanation: 'Nails are magnetic and stick instantly to a magnet, leaving non-magnetic sawdust behind.' },
            { q: 'When washing uncooked rice or pulses in a bowl, which two separation steps do you use as you tilt out cloudy water?', options: ['Threshing & Winnowing', 'Sedimentation & Decantation', 'Evaporation & Condensation', 'Magnetic separation'], correct: 1, explanation: 'Heavier rice/dal settles down (sedimentation), and dusty water is poured off gently (decantation).' }
          ]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'Living Creatures: Exploring their Characteristics',
          summary: 'Essential characteristics of living beings (movement, nutrition, growth, respiration, excretion, response to stimuli, reproduction, death), seed germination conditions (water, air, soil), root & shoot tropisms and Jagadish Chandra Bose’s crescograph, bean life cycle, mosquito life cycle, and frog metamorphosis.',
          formulas: [
            'Living Traits: Nutrition + Growth + Movement + Respiration + Excretion + Response to Stimuli + Reproduction + Death',
            'Seed Germination Essentials: Right Moisture/Water (softens seed coat) + Air in soil pores (respiration) [Most seeds do NOT need light to sprout, though seedlings need sunlight later]',
            'Tropism: Plant Roots grow DOWNWARDS (into soil) | Plant Shoots grow UPWARDS and bend TOWARDS light',
            'Mosquito Stages: Egg -> Larva -> Pupa -> Adult | Frog Stages: Spawn/Eggs -> Embryo -> Tadpole -> Froglet -> Adult Frog'
          ],
          notes: {
            openingQuote: {
              text: '“Jagadish Chandra Bose built the crescograph to record how plants sense and respond to light, heat, electricity, and gravity.”',
              source: 'Know a Scientist — NCERT Class 6 Science Chapter 10'
            },
            sections: [
              {
                title: '1. What Sets Living Beings Apart from Non-Living Things?',
                intro: '**Avadhi** and **Aayush** spot stationary snail shells during a morning walk and learn that a shell can be home to a living snail! Unlike a moving car, **every living being** must show ALL shared life characteristics: **nutrition, growth, movement, respiration (breathing), excretion, response to stimuli, reproduction, and eventual death**.',
                image: {
                  src: '/images/notes/c6-sci-ch10-mimosa.jpg',
                  alt: 'Touch-me-not (Mimosa pudica / chhui-mui) plant folding leaflets in response to touch stimulus',
                  caption: 'Response to stimuli: Touch-me-not (chhui-mui) folds leaves when touched, while insectivorous Drosera traps insects with sticky hairs!'
                },
                comparisonTable: {
                  headers: ['Life Characteristic', 'In Animals & Humans', 'In Plants'],
                  rows: [
                    ['Movement', 'Walk, swim, fly, crawl from place to place', 'Do not walk, yet flowers open, climbers twine, insectivorous Drosera snaps hairs'],
                    ['Respiration & Nutrition', 'Inhale oxygen & eat food to grow', 'Take air via leaf stomata; most make food in sunlight (Drosera catches insects!)'],
                    ['Excretion', 'Remove wastes via sweat (salt patches!) and urine', 'Release excess water/minerals as tiny droplets on grass/rose leaf margins'],
                    ['Response to Stimuli', 'Pull foot away from a thorn or hand from hot tea', 'Mimosa (chhui-mui) folds on touch; Amla leaves fold at sunset'],
                    ['Reproduction', 'Give birth or lay eggs (continuity of kind)', 'Produce seeds in flowers/fruits that sprout into a new generation']
                  ]
                },
                marginTerms: [
                  { term: 'Stimulus (उद्दीपन)', meaning: 'Any external event (touch, heat, thorn, light, gravity) prompting an instant living response.' },
                  { term: 'Death', meaning: 'When a once-living organism permanently stops life processes even when food, air, and water are available (e.g., a cut wooden log is now non-living!).' }
                ]
              },
              {
                title: '2. Seed Germination & How Roots/Shoots Orient Growth',
                intro: 'Is a dry seed living? Yes—its dormant tiny **embryo** comes alive when watered! In **Activity 10.2**, bean seeds sprout best in **Pot D (moist soil + sunlight)** AND **Pot C (moist soil + dark)**, fail in **Pot A (no water)**, and rot/fail in **Pot B (waterlogged -> soil air blocked!)**. After sprouting, **Activity 10.3** tests how shoots and roots grow.',
                image: {
                  src: '/images/notes/c6-sci-ch10-phototropism.jpg',
                  alt: 'Bean seedlings showing upright growth in full sunlight, upward shoot/downward root even when inverted, and shoot bending toward hole of light in dark box',
                  caption: 'Activity 10.3: Even when flipped upside down, roots always bend downwards and shoots bend upwards—and curve towards one-sided light!'
                },
                subsections: [
                  {
                    heading: 'Germination Rules & Sir J.C. Bose',
                    points: [
                      '**Water:** Softens the outer **seed coat** so the tiny **embryo** can emerge and grow.',
                      '**Air & Loose Soil:** Air trapped in soil spaces fuels seed **respiration** (flooded Pot B suffocates seeds!) and lets delicate roots penetrate easily.',
                      '**Light Exceptions (Do You Know?):** Bean seeds germinate in dark OR light, **Coleus/Petunia** need light (cover lightly), whereas **Calendula/Zinnia** need darkness (cover deeply with soil!).',
                      '**Jagadish Chandra Bose (1858–1937):** Invented the **crescograph**, proving plants measure growth and respond sensitively to **light, heat, electricity, and gravity**!'
                    ]
                  }
                ]
              },
              {
                title: '3. Life Cycles: Bean Plant, Mosquito & Frog Metamorphosis',
                intro: 'From germination through flowering, fruiting pods, seed dispersal, and drying (**plant life cycle**), living organisms pass through remarkable stages. **Mosquitoes** and **silk moths** (**KVIC** produces silk from pupa cocoons!) undergo four **complete insect life-cycle stages**, while **frogs** transform from aquatic tadpoles to amphibious adults!',
                image: {
                  src: '/images/notes/c6-sci-ch10-froglifecycle.jpg',
                  alt: 'Four stages of a frog life cycle in a pond: jelly-like spawn eggs, tailed tadpoles, two-legged tadpoles/froglet, and adult frog',
                  caption: 'Fig. 10.8: Frog life cycle—Stage I Spawn/Eggs -> Stage II Tadpole (tail for swimming) -> Stage III Froglet -> Stage IV Adult Frog (land & water).'
                },
                dontMiss: {
                  title: 'Stopping Mosquitoes (Malaria, Dengue & Chikungunya)',
                  text: 'Female mosquitoes lay eggs on **stagnant water** (coolers, flowerpots, puddles). **Larvae and pupae** must swim up to the water surface to **breathe air**. Spraying a thin film of **kerosene oil** blocks air contact, suffocating larvae and pupae before they become adults!'
                },
                reviseBox: {
                  question: 'How would Avadhi prove which comes first in stagnant water—mosquito larva or pupa?',
                  answer: 'Separate 4–5 **larvae** into Cup 1 and **pupae** into Cup 2 with puddle water: she observes Cup 1 **larvae transforming into pupae**, while Cup 2 **pupae emerge directly into adult mosquitoes** first!'
                }
              }
            ],
            glossary: [
              { term: 'Respiration & Excretion', meaning: 'Respiration uses oxygen (plants via stomata) to release energy; excretion removes metabolic wastes (sweat, urine, leaf droplets).' },
              { term: 'Stimulus & Response', meaning: 'External trigger causing a reaction (e.g., Mimosa folding on touch; shoot bending towards light).' },
              { term: 'Germination', meaning: 'Sprouting of a seed’s embryo into a seedling under sufficient moisture, air, and favourable warmth.' },
              { term: 'Crescograph', meaning: 'Sensitive instrument built by J.C. Bose to measure tiny plant growth and responses to stimuli.' },
              { term: 'Spawn, Tadpole & Froglet', meaning: 'Jelly-like frog egg cluster (spawn), aquatic tailed larva (tadpole), and transitional young frog (froglet).' }
            ],
            takeaways: [
              'Living beings move, feed, grow, respire, excrete, respond to **stimuli**, reproduce, and die.',
              '**Germination** needs moisture (water) and soil air; loose soil supplies air spaces for roots.',
              '**Roots always grow downwards**, while **shoots grow upwards** and bend toward sunlight.',
              '**Mosquito & Silk Moth:** 4 stages—**Egg -> Larva -> Pupa -> Adult**; blocking stagnant-water surface air stops mosquitoes.',
              '**Frog:** **Spawn/Egg -> Embryo -> Tadpole (with tail) -> Froglet -> Adult Frog** (shifting from water to water+land).'
            ]
          },
          questions: [
            {
              id: 'c6-s-10-q1',
              exercise: 'Let us enhance our learning • Q1',
              question: 'List the similarities and differences in the life cycles of plants and animals.',
              steps: [
                'Similarities: Both start tiny (a seed/embryo or egg/newborn), pass through distinct growth and mature reproductive stages, produce offspring/next-generation seeds to continue their kind, and eventually age and die.',
                'Differences: Plants stay fixed in soil and produce flowers/fruits/seeds continuously before drying, whereas animals move about and species like mosquitoes and frogs undergo dramatic body-form changes (larva/pupa or aquatic tadpole to adult).'
              ],
              answer: 'Both show birth/germination -> growth -> reproduction -> death; however, plants form seeds while mobile animals like frogs/mosquitoes often show dramatic larval metamorphosis.'
            },
            {
              id: 'c6-s-10-q2',
              exercise: 'Let us enhance our learning • Q2 (Data Table)',
              question: 'Analyse the table of Growth and Respiration combinations: (1) Grow: No, Respire: No  (2) Grow: No, Respire: Yes  (3) Grow: Yes, Respire: No  (4) Grow: Yes, Respire: Yes. Give examples or explain if impossible.',
              steps: [
                '1. Grow: No, Respire: No -> Possible! Non-living things (e.g., pencil, rock, table, car).',
                '2. Grow: No, Respire: Yes -> Possible for an adult organism that has reached its full height/size (e.g., a fully grown adult cow, human, or mature banyan tree no longer growing taller yet actively respiring; note: repairing cells slows while respiration never stops!).',
                '3. Grow: Yes, Respire: No -> NOT possible in living beings! Real biological growth requires energy released through respiration—non-living objects cannot genuinely grow.',
                '4. Grow: Yes, Respire: Yes -> Living young/developing organisms (e.g., human child, seedling, kitten).'
              ],
              answer: '(1) Rock/pencil | (2) Fully grown adult animal (stopped height growth, still respires) | (3) Impossible for living beings (growth requires energy from respiration) | (4) Child / germinating seed.'
            },
            {
              id: 'c6-s-10-q3',
              exercise: 'Let us enhance our learning • Q3',
              question: 'How can we use our knowledge of seed germination conditions for proper storage of grains and pulses?',
              steps: [
                'Seeds need moisture (water), air, and warmth to sprout (and moisture also invites mould/insects).',
                'Therefore, grains and pulses should first be thoroughly sun-dried to remove moisture, then stored in clean, dry, airtight containers in a cool, dry place—preventing premature sprouting or spoilage.'
              ],
              answer: 'Dry grains and pulses completely and store them in cool, dry, airtight containers to prevent moisture/warmth from triggering sprouting or spoilage.'
            },
            {
              id: 'c6-s-10-q4',
              exercise: 'Let us enhance our learning • Q4',
              question: 'What is the advantage of having a tail in the tadpole stage (which disappears in the adult frog)?',
              steps: [
                'Unlike adult frogs (which have four strong legs and live on both land and water), tadpoles live completely submerged in water without legs at first.',
                'A muscular tail helps the tadpole propel itself, balance, and swim swiftly in pond water to find food and escape predators.'
              ],
              answer: 'The tail helps legless aquatic tadpoles swim, steer, and escape predators efficiently in water.'
            },
            {
              id: 'c6-s-10-q5',
              exercise: 'Let us enhance our learning • Q5',
              question: 'Charan says a wooden log is non-living because it cannot move; Charu says it is living because it came from trees. Evaluate both statements.',
              steps: [
                'Both have partial misunderstandings! Charu is wrong because a cut wooden log is dead/non-living—it no longer grows, respires, takes in water/nutrients, excretes, responds to stimuli, or reproduces even if placed in fertile soil.',
                'Charan’s conclusion (non-living) is correct, though his reason alone ("cannot move") is insufficient—a living tree cannot walk from place to place either, yet is living because it grows, respires, and reproduces.'
              ],
              answer: 'A cut wooden log is non-living (dead), because it cannot grow, respire, reproduce, or respond to stimuli—though Charan’s single reason (lack of movement) also applies to living rooted trees.'
            },
            {
              id: 'c6-s-10-q6',
              exercise: 'Let us enhance our learning • Q6',
              question: 'What are the similarities and distinguishing features in the life cycles of a mosquito and a frog?',
              steps: [
                'Similarities: Both begin from eggs laid in/near water, pass through four major stages with dramatic changes in shape and habitat, and develop from aquatic early stages into adults that can survive outside water.',
                'Distinguishing features: Mosquito passes through Egg -> Larva -> Pupa (dormant-looking cocoon-like stage) -> flying Adult Insect (air-breathing); Frog goes Spawn (jelly-clustered eggs) -> Embryo -> Tadpole -> Froglet -> Adult Amphibian (living in both water and land, with NO pupa stage).'
              ],
              answer: 'Similarities: Aquatic eggs/young stages transforming dramatically into adults. Differences: Mosquito has a Pupa stage and flying adult; Frog has Tadpole & Froglet stages (no pupa) becoming an amphibian.'
            },
            {
              id: 'c6-s-10-q7',
              exercise: 'Let us enhance our learning • Q7 (Fig. 10.9)',
              question: 'A pot with a small seedling is kept lying horizontally on the ground (Fig. 10.9) with all suitable growth conditions. What happens to the shoot and root after one week, and why?',
              steps: [
                'Even though the pot lies horizontally, the shoot will bend UPWARDS (towards sunlight / away from gravity).',
                'Meanwhile, the root tip will bend DOWNWARDS into the moist soil (towards gravity and water).',
                'Reason: Plant shoots naturally grow upward toward light while roots naturally grow downward into soil.'
              ],
              answer: 'After one week, the shoot bends upwards toward light and the root bends downwards into soil, regardless of the pot’s horizontal tilt.'
            },
            {
              id: 'c6-s-10-q8',
              exercise: 'Let us enhance our learning • Q8 (Fig. 10.10)',
              question: 'Tara and Vijay set up three bean seeds oriented sideways, upside-down, and upright in soil (Fig. 10.10). What are they trying to test, and how will they know they are right?',
              steps: [
                'Goal: They want to investigate whether placing a seed in different orientations (upright, inverted, horizontal) changes the direction in which roots and shoots grow.',
                'Observation confirming their conclusion: After a few days of watering, even in the inverted and horizontal setups, all three roots bend downwards into soil and all three shoots curve upwards towards light—proving root/shoot direction depends on gravity & light, not seed placement angle.'
              ],
              answer: 'They are testing whether seed orientation changes root/shoot growth direction; seeing roots always turn downwards and shoots turn upwards in all 3 containers confirms their finding.'
            },
            {
              id: 'c6-s-10-q9',
              exercise: 'Let us enhance our learning • Q9',
              question: 'Design an experiment to check if temperature affects seed germination.',
              steps: [
                '1. Soak 15 identical bean/moong seeds and divide them equally into 3 identical pots with equally moist soil (5 seeds each).',
                '2. Keep Pot 1 inside a cold refrigerator (~4 °C), Pot 2 at pleasant room temperature (~25–30 °C), and Pot 3 in a very hot spot (>45–50 °C or gently heated sun-box) while keeping moisture identical.',
                '3. Observe daily for 7–10 days and count how many seeds germinate in each pot—finding maximum sprouting at moderate room warmth.'
              ],
              answer: 'Keep three identically moist seed pots at cold (fridge), warm (room temperature), and very hot temperatures; compare sprouting count after a week.'
            }
          ],
          quiz: [
            { q: 'Why does the touch-me-not (Mimosa / chhui-mui) plant fold its leaves immediately when touched?', options: ['Excretion of salts', 'Response to a touch stimulus', 'Water freezing inside leaves', 'Seed germination'], correct: 1, explanation: 'Touch acts as a stimulus causing plants like Mimosa to fold leaves rapidly.' },
            { q: 'How do insectivorous plants such as Drosera obtain extra nutrition?', options: ['Cooking starch on sunny rocks', 'Trapping insects on sticky saucer-leaf hairs', 'Pulling up soil iron with magnets', 'Drinking rainwater only'], correct: 1, explanation: 'Drosera has saucer-shaped leaves with sticky hairs that curl inward to trap insects.' },
            { q: 'Through which tiny pores on leaf surfaces do plants breathe/take air in and out for respiration?', options: ['Stomata', 'Midrib', 'Seed coat', 'Pupa'], correct: 0, explanation: 'Stomata are tiny leaf pores allowing gas exchange for respiration.' },
            { q: 'Which Indian scientist built the crescograph to record how plants sense and respond to stimuli?', options: ['Anna Mani', 'Jagadish Chandra Bose', 'Salim Ali', 'Coluthur Gopalan'], correct: 1, explanation: 'Sir J.C. Bose invented the crescograph to show plant sensitivity to light, heat, electricity, and gravity.' },
            { q: 'In Activity 10.2, why did bean seeds in waterlogged Pot B (completely submerged under excess water) fail to germinate?', options: ['Too much sunlight', 'Excess water blocked air spaces needed for seed respiration', 'Seeds froze', 'Pot B had no soil'], correct: 1, explanation: 'Germinating seeds need air from soil spaces; excess water drives out air.' },
            { q: 'Which garden flower seeds actually REQUIRE light (and fail to sprout if buried too deep) versus darkness?', options: ['Coleus/Petunia need light; Calendula/Zinnia need darkness', 'Both require boiling water', 'Beans only sprout under UV lamps', 'Neither needs moisture'], correct: 0, explanation: 'NCERT Do You Know notes Coleus/Petunia need light, while Calendula/Zinnia need dark cover.' },
            { q: 'Why does pouring a thin layer of kerosene oil onto stagnant water kill mosquito larvae and pupae?', options: ['It burns the pond', 'It blocks surface air, preventing larvae/pupae from breathing', 'It freezes water into ice', 'It feeds tadpoles'], correct: 1, explanation: 'Larvae and pupae rise to the surface to inhale air; kerosene blocks air contact.' },
            { q: 'What is the correct 4-stage sequence in the life cycle of both a mosquito and a silk moth?', options: ['Egg -> Tadpole -> Adult -> Pupa', 'Egg -> Larva -> Pupa -> Adult', 'Larva -> Egg -> Pupa -> Adult', 'Seed -> Shoot -> Flower -> Pod'], correct: 1, explanation: 'Insects like mosquitoes and silk moths go Egg -> Larva -> Pupa -> Adult.' },
            { q: 'What is a jelly-like cluster of frog eggs found near pond edges called?', options: ['Froglet', 'Spawn', 'Pupa', 'Cotyledon'], correct: 1, explanation: 'A jelly-like mass of frog eggs is called spawn.' },
            { q: 'If you place a sprouted bean seed upside-down on moist blotting paper (Activity 10.3), how do its root and shoot grow?', options: ['Root grows upward; shoot grows downward', 'Root bends downwards and shoot bends upwards', 'Both stop growing immediately', 'Both grow horizontally forever'], correct: 1, explanation: 'Regardless of seed orientation, roots bend downwards and shoots bend upwards.' }
          ]
        },
        {
          id: 'ch11',
          number: 11,
          title: 'Nature’s Treasures',
          summary: 'Essential natural treasures experienced by Bhoomi and Surya at Ajji’s Western Ghats village: air composition (78% N2, 21% O2) & wind farms, limited freshwater & rainwater harvesting (Bawadi/Vav), Sun as Earth’s energy source, forests, Van Mahotsav & Chipko movement, soil, rocks & minerals, fossil fuels (coal, petroleum, CNG), and renewable vs non-renewable resources.',
          formulas: [
            'Composition of Air: 78% Nitrogen + 21% Oxygen + 1% Argon, CO2 & other gases',
            'World Water Day: 22 March | Van Mahotsav: 1 week in July | Earth Day Wisdom: "Enough for need, not greed" (M.K. Gandhi)',
            'Renewable Resources (replenished naturally within reasonable time): Air, Water, Forests, Sunlight',
            'Non-Renewable Resources (limited, take millions of years): Coal, Petroleum (petrol/diesel/kerosene), Natural Gas (CNG), Rocks, Minerals, Soil'
          ],
          notes: {
            openingQuote: {
              text: '“Earth provides enough to satisfy every man’s need but not for every man’s greed.”',
              source: 'Mahatma Gandhi — NCERT Class 6 Science Chapter 11'
            },
            sections: [
              {
                title: '1. Air (78% N2, 21% O2), Wind Energy & Freshwater',
                intro: 'Visiting **Ajji’s** village in the **Western Ghats**, **Bhoomi and Surya** breathe fresh air (containing **78% nitrogen, 21% oxygen**, and **1% argon, carbon dioxide & other gases**) and build a paper **firki** rotated by moving air (**wind**). Giant **windmill farms** at **Muppandal (Tamil Nadu), Jaisalmer (Rajasthan), and Brahmanvel (Maharashtra)** convert wind into clean electricity.',
                image: {
                  src: '/images/notes/c6-sci-ch11-forests.jpg',
                  alt: 'Village women encircling and hugging a large forest tree representing the Chipko movement',
                  caption: 'People’s conservation: In the 1970s Chipko movement in Uttarakhand, local women hugged trees to prevent deforestation.'
                },
                subsections: [
                  {
                    heading: 'Precious Freshwater & Rainwater Harvesting',
                    points: [
                      'Water covers **two-thirds** of Earth, yet ocean water is salty—only a tiny accessible fraction in rivers, lakes, ponds, and wells is **freshwater**!',
                      'Prevent waste and plastic pollution: turn off taps, fix leaks, and celebrate **World Water Day (22 March)**.',
                      '**Traditional Stepwells:** Collect rainwater via **Bawadi** in Rajasthan (like Toorji ka Jhalra, Jodhpur) and **Vav** in Gujarat, storing rain plus seeping groundwater.'
                    ]
                  }
                ]
              },
              {
                title: '2. Solar Energy, Forests & Living Soil',
                intro: 'When Surya asks whether a cow grazing grass gets energy from the Sun, Bhoomi rightly explains that **grass needs sunlight to grow, and cows eat grass**—making the **Sun the primary source of energy** for all life, solar cookers, solar heaters, and rooftop **solar panels**!',
                subsections: [
                  {
                    heading: 'Forests, Chipko, Van Mahotsav & Soil Recycling',
                    points: [
                      '**Forests:** Provide food, oxygen, and animal habitats; tree roots anchor soil against erosion while decaying leaves recycle nutrients back into damp forest soil.',
                      '**Conservation Milestones:** Week-long tree-planting festival **Van Mahotsav (every July)** and Uttarakhand’s **1970s Chipko movement**.',
                      '**Soil, Rocks & Minerals:** Rocks break down over **thousands of years** by Sun, water, and organisms (with **earthworms** loosening soil!) to form fertile soil. **Slate** roofs houses, **laterite** cuts into bricks, and minerals yield metals (**iron, gold, copper, aluminium, cobalt** in mobile phones!).'
                    ]
                  }
                ]
              },
              {
                title: '3. Fossil Fuels vs Renewable & Non-Renewable Resources',
                intro: 'Unlike villages, city air smells smoky due to vehicles burning **fossil fuels** (**petrol, diesel, kerosene from petroleum; coal; and natural gas / CNG**)—formed over **millions of years** from buried organisms.',
                image: {
                  src: '/images/notes/c6-sci-ch11-fuels.jpg',
                  alt: 'Vehicles refuelling at a petrol, diesel, and CNG fuel station',
                  caption: 'Fossil fuels like petrol and diesel take millions of years to form and release polluting smoke—motivating CNG and electric vehicles.'
                },
                comparisonTable: {
                  headers: ['Resource Type', 'Replenishment Time', 'NCERT Examples', 'Human Impact & Wise Use'],
                  rows: [
                    ['Renewable Resources', 'Renewed/restored naturally within a reasonable time', 'Air, Sunlight, Wind, Water, Forests', 'Still need careful stewardship (avoid pollution & deforestation)'],
                    ['Non-Renewable Resources', 'Limited stock; takes thousands to millions of years', 'Coal, Petroleum (petrol/diesel), Natural Gas (CNG/LPG), Minerals, Rocks, Soil', 'Exhaustible and smoky; walk, cycle, use public transport, electric vehicles & solar/wind']
                  ]
                },
                reviseBox: {
                  question: 'If petroleum, coal, and natural gas all come from ancient buried plants/organisms inside Earth, why must we treat them as non-renewable?',
                  answer: 'Because nature takes **millions of years** to create them, whereas humans consume them in decades—so once exhausted, they cannot be replenished in a human lifetime!'
                }
              }
            ],
            glossary: [
              { term: 'Natural vs Human-Made Resources', meaning: 'Gifts provided directly by nature (air, water, sunlight, soil, coal) vs items made by humans (bulbs, bicycles, solar panels).' },
              { term: 'Rainwater Harvesting (Bawadi / Vav)', meaning: 'Collecting and storing rainwater in tanks, rooftops, or traditional stepwells for future use.' },
              { term: 'Chipko Movement & Van Mahotsav', meaning: '1970s tree-hugging movement in Uttarakhand and India’s annual July plantation festival protecting green cover.' },
              { term: 'Fossil Fuels', meaning: 'Coal, petroleum, and natural gas formed over millions of years from buried ancient organisms and plants.' },
              { term: 'Renewable vs Non-Renewable', meaning: 'Resources replenished naturally in reasonable time (air, water, forests) vs exhaustible limited stocks (coal, oil, minerals).' }
            ],
            takeaways: [
              'Air is **78% nitrogen, 21% oxygen, 1% argon/CO2**; moving air (**wind**) powers windmill farms (Muppandal, Jaisalmer, Brahmanvel).',
              'Freshwater is limited—save it with **rainwater harvesting** (**Bawadi / Vav**) and keep plastic out of rivers.',
              'The **Sun** drives the water cycle, photosynthesis, food chains, solar panels, and solar cookers.',
              'Forests prevent soil erosion (**Chipko**, **Van Mahotsav**); **rocks** take millions of years to yield minerals and soil.',
              'Prefer **renewable energy**, walking, cycling, public transport, and EVs to conserve limited **fossil fuels** and cut air pollution.'
            ]
          },
          questions: [
            {
              id: 'c6-s-11-q1',
              exercise: 'Let us enhance our learning • Q1 (Fig. 11.9)',
              question: 'Unscramble the jumbled names (ocrk, refost, ndiw, atwre) to match the natural resources in Fig. 11.9 and classify each as renewable or non-renewable.',
              steps: [
                'Tap with flowing water -> atwre -> WATER (Renewable resource).',
                'Windmill spinning -> ndiw -> WIND / Air (Renewable resource).',
                'Trees and woods -> refost -> FOREST (Renewable resource).',
                'Stone / rock -> ocrk -> ROCK (Non-renewable resource).'
              ],
              answer: 'WATER (atwre): Renewable | WIND (ndiw): Renewable | FOREST (refost): Renewable | ROCK (ocrk): Non-renewable.'
            },
            {
              id: 'c6-s-11-q2',
              exercise: 'Let us enhance our learning • Q2 (True or False + Corrections)',
              question: 'State whether the following statements are True [T] or False [F], and correct any False statements.',
              trueFalse: [
                { statement: '(i) Nature has all the resources to meet human needs.', isTrue: true, explanation: 'True — As Gandhiji noted, Earth provides enough for need (though not greed!).' },
                { statement: '(ii) Machines are a resource found in nature.', isTrue: false, explanation: 'False — Machines are human-made resources created using natural resources.' },
                { statement: '(iii) Natural gas is a non-renewable resource.', isTrue: true, explanation: 'True — Like coal and petroleum, natural gas takes millions of years to form.' },
                { statement: '(iv) Air is a renewable resource.', isTrue: true, explanation: 'True — Natural cycles continuously replenish air and oxygen.' }
              ],
              answer: '(i) True | (ii) False (Machines are human-made resources) | (iii) True | (iv) True.'
            },
            {
              id: 'c6-s-11-q3',
              exercise: 'Let us enhance our learning • Q3',
              question: 'Fill in the blanks: (i) Fuel commonly used in scooters or bikes: (a) Kerosene (b) Petrol (c) Diesel (d) LPG. (ii) Example of a renewable resource: (a) Coal (b) Water (c) Natural gas (d) Petrol.',
              steps: [
                '(i) Two-wheelers like scooters and motorcycles commonly run on Petrol.',
                '(ii) Water is continuously renewed by the water cycle (renewable), unlike fossil fuels coal, natural gas, and petrol.'
              ],
              answer: '(i) (b) Petrol | (ii) (b) Water'
            },
            {
              id: 'c6-s-11-q4',
              exercise: 'Let us enhance our learning • Q4',
              question: 'Classify as renewable or non-renewable resources: coal, natural gas, forests, and minerals.',
              steps: [
                'Renewable resource: Forests (can regenerate with protection and tree-planting).',
                'Non-renewable resources: Coal, natural gas, and minerals (limited stocks taking millions of years to form).'
              ],
              answer: 'Renewable: Forests | Non-renewable: Coal, natural gas, minerals.'
            },
            {
              id: 'c6-s-11-q5',
              exercise: 'Let us enhance our learning • Q5',
              question: 'Why do we say that petroleum is a non-renewable resource?',
              steps: [
                'Petroleum formed deep underground from dead marine organisms and plants over millions of years under high heat and pressure.',
                'Once extracted and burnt as petrol, diesel, or kerosene, its limited reserve cannot be replenished within a reasonable human timeframe.'
              ],
              answer: 'Because petroleum exists in limited quantities, took millions of years to form, and cannot be replenished quickly once used up.'
            },
            {
              id: 'c6-s-11-q6',
              exercise: 'Let us enhance our learning • Q6',
              question: 'It is difficult to regrow forests. Justify this statement.',
              steps: [
                'A real natural forest is not just rows of saplings—it includes tall old trees, shrubs, herbs, insects, soil microbes, and rich humus built slowly over decades or centuries.',
                'Deforestation also triggers heavy soil erosion and habitat loss, making natural forest regrowth take many decades even with dedicated planting.'
              ],
              answer: 'Forests are complex ecosystems taking decades to build rich soil and diverse tree canopies; once cut and eroded, restoring full biodiversity takes many years.'
            },
            {
              id: 'c6-s-11-q7',
              exercise: 'Let us enhance our learning • Q7',
              question: 'List five daily activities where you use natural resources and suggest ways to reduce their use.',
              steps: [
                '1. Brushing/bathing (Water) -> Turn off tap while brushing; bathe with a bucket instead of a long shower.',
                '2. Commuting to school (Petrol/Diesel) -> Walk, cycle, carpool, or use school/public buses.',
                '3. Lights and fans at home (Coal-generated electricity) -> Switch off when leaving rooms and use natural daylight.',
                '4. Writing on notebooks (Trees/Wood) -> Use both sides of paper and recycle scrap paper.',
                '5. Cooking (LPG/Natural gas) -> Cover pots while cooking to save fuel.'
              ],
              answer: 'Save water with bucket baths/closed taps, walk/cycle short trips, turn off unused lights, use both paper sides, and cook with covered lids.'
            },
            {
              id: 'c6-s-11-q8',
              exercise: 'Let us enhance our learning • Q8',
              question: 'List four activities that are possible due to the presence of air.',
              steps: [
                '1. Breathing / respiration by humans, animals, and plants.',
                '2. Rotating windmills and firkis to pump water or generate electricity.',
                '3. Flying kites, sailing boats, and gliding of birds/airplanes.',
                '4. Burning fuels, seed/pollen dispersal by wind, and drying wet clothes.'
              ],
              answer: '(1) Breathing/respiration, (2) Turning windmills/firkis, (3) Birds/kites/airplanes flying, (4) Burning fuels and drying clothes.'
            },
            {
              id: 'c6-s-11-q9',
              exercise: 'Let us enhance our learning • Q9',
              question: 'How can you contribute towards enhancing the green cover of your locality?',
              steps: [
                'Plant native shade and fruit trees around homes, parks, and school yards during Van Mahotsav (monsoon).',
                'Water and guard young saplings from stray grazing animals until established.',
                'Reduce paper waste, make compost from kitchen leaves/peels, and join school eco-club awareness drives.'
              ],
              answer: 'Plant native saplings during Van Mahotsav, water and protect young trees, compost garden waste, and save paper.'
            },
            {
              id: 'c6-s-11-q10',
              exercise: 'Let us enhance our learning • Q10 (Illustration)',
              question: 'In the given illustration, food is being cooked using a curved dish facing sunlight. (i) What type of energy is being used? (ii) Name one benefit and one drawback of using it for cooking.',
              steps: [
                '(i) Solar energy (heat and light energy from the Sun focused by a solar cooker).',
                '(ii) Benefit: Clean, zero smoke/pollution, completely free, and renewable energy saving LPG/wood.',
                '(ii) Drawback: Works slowly and cannot cook at night or on rainy/heavily cloudy days.'
              ],
              answer: '(i) Solar energy | (ii) Benefit: Free, renewable, zero smoke pollution; Drawback: Slow cooking and unusable at night or on cloudy days.'
            },
            {
              id: 'c6-s-11-q11',
              exercise: 'Let us enhance our learning • Q11',
              question: 'Cutting down trees on a large scale impacts the quality of soil. Why do you think it is so?',
              steps: [
                'Tree roots hold topsoil tightly together; without roots, heavy rain and wind wash away the fertile upper soil layer (soil erosion).',
                'Furthermore, fallen leaves decay to add vital organic nutrients (humus) back to soil—without trees, soil dries out and loses fertility.'
              ],
              answer: 'Without tree roots to bind soil and fallen leaves to enrich humus, wind and rain wash away fertile topsoil, degrading soil quality.'
            },
            {
              id: 'c6-s-11-q12',
              exercise: 'Let us enhance our learning • Q12',
              question: 'Explain two ways in which human activities pollute the air, and propose one action to reduce air pollution.',
              steps: [
                'Two causes: (1) Exhaust smoke and carbon dioxide released by petrol/diesel vehicles and factories; (2) Burning coal, wood, crop stubble, or plastic waste.',
                'Reduction action: Walk, cycle, use public transport or electric/CNG vehicles, and plant more trees along roads.'
              ],
              answer: 'Causes: Vehicle/factory fossil-fuel smoke and burning wood/garbage. Action: Use bicycles, public transport, or electric/CNG vehicles and plant trees.'
            },
            {
              id: 'c6-s-11-q13',
              exercise: 'Let us enhance our learning • Q13',
              question: 'A family uses solar panels for electricity, a gas stove for cooking, and a windmill for pumping well water. What would happen if there were no sunlight for a week?',
              steps: [
                'Solar panels: Would stop generating electricity once backup batteries drain.',
                'Gas stove (LPG/PNG): Would still cook normally because it burns stored fuel gas, not direct sunlight.',
                'Windmill: Winds are driven by uneven solar heating of Earth, so prolonged lack of sunlight would eventually weaken winds too (though brief local wind might still turn it slightly).'
              ],
              answer: 'Solar panels stop producing power; the gas stove still works using stored fuel; and winds (driven by the Sun’s heat) would weaken, slowing the windmill.'
            },
            {
              id: 'c6-s-11-q14',
              exercise: 'Let us enhance our learning • Q14 (Flowchart)',
              question: 'Fill up the blanks in the Natural Resources flowchart using: fossil fuels, forest, air, petroleum, coal, water, and non-renewable resource.',
              steps: [
                'Left branch from Natural Resources -> Non-renewable resource -> Fossil fuels -> [Coal], Natural gas, [Petroleum].',
                'Right branch -> Renewable Resources -> [Air], [Water], [Forest].'
              ],
              answer: 'Left: non-renewable resource -> fossil fuels -> (coal, Natural gas, petroleum) | Right: Renewable Resources -> (air, water, forest).'
            },
            {
              id: 'c6-s-11-q15',
              exercise: 'Let us enhance our learning • Q15',
              question: 'Increasing tree felling for industries and housing is taking place. Is it justified? Discuss.',
              steps: [
                'Unchecked large-scale felling of mature forests is NOT justified because it destroys wildlife habitats, worsens climate/global warming, lowers groundwater recharge, and causes soil erosion.',
                'Balanced solution: Recycle paper/timber, use alternative eco-friendly building materials, plant multi-species compensatory forests, and harvest only sustainably managed timber.'
              ],
              answer: 'Large-scale unchecked felling is not justified; society should recycle wood/paper, use alternative materials, and pair essential use with strict reforestation.'
            },
            {
              id: 'c6-s-11-q16',
              exercise: 'Let us enhance our learning • Q16',
              question: 'Propose a practical plan to reduce water use in your school and explain how it helps the environment.',
              steps: [
                '1. Install spring-loaded push taps or remind students in assembly to close taps tightly and report leaking pipes immediately.',
                '2. Reuse leftover bottle water and washbasin overflow to water school garden plants.',
                '3. Build rooftop rainwater harvesting pits to recharge school groundwater—reducing demand on municipal water and helping surrounding trees survive dry months.'
              ],
              answer: 'Fix leaks, install auto-shut taps, water gardens with leftover bottle water, and harvest rooftop rain to recharge local groundwater.'
            }
          ],
          quiz: [
            { q: 'What are the two most abundant gases in Earth’s air and their percentages?', options: ['Oxygen 78% and Nitrogen 21%', 'Nitrogen 78% and Oxygen 21%', 'Carbon dioxide 50% and Nitrogen 50%', 'Argon 78% and Oxygen 21%'], correct: 1, explanation: 'Air consists of 78% nitrogen, 21% oxygen, and 1% argon, carbon dioxide, and other gases.' },
            { q: 'Which three major Indian wind farm locations are named in Chapter 11?', options: ['Muppandal (TN), Jaisalmer (RJ), Brahmanvel (MH)', 'Kochi, Shimla, Patna', 'Hanle, Bhopal, Pune', 'Jaipur, Chennai, Shillong'], correct: 0, explanation: 'NCERT highlights Muppandal, Jaisalmer, and Brahmanvel wind farms.' },
            { q: 'What are traditional rainwater-harvesting stepwells called in Rajasthan and Gujarat respectively?', options: ['Firki and Surahi', 'Bawadi and Vav', 'Crescograph and Matka', 'Soop and Mathni'], correct: 1, explanation: 'Stepwells are known as Bawadi in Rajasthan (like Toorji ka Jhalra) and Vav in Gujarat.' },
            { q: 'On which date is World Water Day observed every year?', options: ['5 June', '22 March', '23 August', '15 July'], correct: 1, explanation: 'World Water Day is celebrated on 22 March every year.' },
            { q: 'How does a grazing cow ultimately get its energy from the Sun?', options: ['By glowing in the dark', 'Grass uses sunlight to make food, and cows eat the grass', 'Sunlight freezes water in cows', 'Cows use solar panels'], correct: 1, explanation: 'Sunlight powers plant photosynthesis, forming the base of all food chains.' },
            { q: 'During which month is the week-long tree-planting festival "Van Mahotsav" celebrated in India?', options: ['January', 'April', 'July', 'December'], correct: 2, explanation: 'Van Mahotsav is celebrated during July (monsoon planting season).' },
            { q: 'Which famous 1970s grassroots movement in Uttarakhand saw local women hugging trees to stop logging?', options: ['Dandi March', 'Chipko movement', 'Project Tiger', 'Silent Valley'], correct: 1, explanation: 'Women encircled and hugged trees in the 1970s Chipko movement.' },
            { q: 'Which natural rock is traditionally cut into building blocks like bricks, while slate is used for roofing?', options: ['Granite', 'Laterite', 'Chalk', 'Diamond'], correct: 1, explanation: 'Slate is used for roofing and laterite is cut like bricks for construction.' },
            { q: 'Which fuel—compressed form of natural gas—burns cleaner in city vehicles than petrol or diesel?', options: ['Kerosene', 'Coal', 'CNG', 'Firewood'], correct: 2, explanation: 'Compressed Natural Gas (CNG) causes far less smoke pollution than petrol or diesel.' },
            { q: 'Who said, "Earth provides enough to satisfy every man’s need but not for every man’s greed"?', options: ['Anna Mani', 'Mahatma Gandhi', 'J.C. Bose', 'Dr Coluthur Gopalan'], correct: 1, explanation: 'M.K. Gandhi’s famous quote concludes Section 11.8 on conserving natural treasures.' }
          ]
        },
        {
          id: 'ch12',
          number: 12,
          title: 'Beyond Earth',
          summary: 'Stargazing in cloudless Nubra & Hanle Dark Sky Reserve (Ladakh), 88 IAU constellations (Orion, Canis Major/Sirius, Taurus, Ursa Major/Saptarishi, Ursa Minor/Dhruva Tara), Indian astronomy (nakshatras), sky watching & light pollution, Sun & 8 planets (Pluto dwarf planet), Moon & Chandrayaan-3 (23 Aug National Space Day), asteroids, Halley’s comet, Milky Way (Akasha Ganga), and exoplanets.',
          formulas: [
            '1 astronomical unit (au) ≈ 150 million km (Earth–Sun distance) | Nearest star after Sun: Proxima Centauri (~269,000 au)',
            '8 Planets in order from Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune (Pluto = dwarf planet since IAU 2006)',
            'Indian Names: Budha (Mercury), Shukra (Venus), Prithvi (Earth), Mangala (Mars), Brihaspati/Guru (Jupiter), Shani (Saturn)',
            'Moon: ~3,84,000 km away, ~1/4 Earth diameter, ~27 days revolution | Chandrayaan-3 South Pole landing: 23 August 2023 (National Space Day)'
          ],
          notes: {
            openingQuote: {
              text: '“Keep observing the world around you, keep asking questions, and remember—this is just the beginning of our curiosity!”',
              source: 'NCERT Class 6 Science (Curiosity) — Closing Message, Chapter 12'
            },
            sections: [
              {
                title: '1. Stars, Constellations & Navigating the Night Sky',
                intro: 'In Ladakh’s clear cloudless **Nubra** valley, twins **Yangdol and Dorjay** gaze at thousands of stars that ancient caravans used for directions. Stars shine with their own light. In the early 20th century, the **International Astronomical Union (IAU)** officially divided the entire sky into **88 constellations**. In Indian astronomy, **nakṣhatra** denotes key stars or groups like **Ārdrā** (Betelgeuse in Orion), **Kṛittikā** (Pleiades), and **Rohiṇī** (Aldebaran in Taurus).',
                image: {
                  src: '/images/notes/c6-sci-ch12-constellations.jpg',
                  alt: 'Constellations Orion, Taurus, and Canis Major containing the brightest night star Sirius',
                  caption: 'Fig. 12.3: Follow Orion’s 3-star hunter belt eastwards in winter/spring (Dec–Apr) to locate Sirius, the night sky’s brightest star!'
                },
                subsections: [
                  {
                    heading: 'Locating Constellations & Reducing Light Pollution',
                    points: [
                      '**Orion (Dec–Apr after sunset):** Spot the 3 bright belt stars -> draw a straight line eastwards to **Sirius (Lubdhak)** in **Canis Major** (brightest night star!).',
                      '**Big Dipper (Saptarishi in Ursa Major) & Pole Star (Dhruva Tara in Little Dipper/Ursa Minor):** In summer around 9 p.m., connect the 2 front cup stars of the Big Dipper and extend **5× that distance north** to find the nearly stationary **Pole Star** (not visible from the Southern Hemisphere!).',
                      '**Tribal Star Lore & Hanle Observatory:** Central Indian tribes imagine Big Dipper’s 4 stars as "grandmother’s cot" with 3 thieves; Konkan fishers see a boat! Meanwhile, excessive artificial city **light pollution** hides faint stars—so India established the **Hanle Dark Sky Reserve (HDSR, Dec 2022)** atop **Mount Saraswati** housing the **Himalayan Chandra Telescope**!'
                    ]
                  }
                ],
                image2: null
              },
              {
                title: '2. Finding Pole Star via Saptarishi (Big Dipper)',
                intro: 'Wait half an hour in an open dark field away from tall buildings/lights for eyes to adjust, or use sky apps like **Sky Map** and **Stellarium** before using a telescope or binoculars.',
                image: {
                  src: '/images/notes/c6-sci-ch12-bigdipper.jpg',
                  alt: 'Big Dipper (Saptarishi), Little Dipper, and stationary Pole Star (Dhruva Tara) in the north',
                  caption: 'Fig. 12.4: Imagined lines connect the front two cup stars of Big Dipper (Ursa Major) straight north to Pole Star (Polaris).'
                }
              },
              {
                title: '3. Our Solar System, Moon, Comets, Milky Way & Beyond',
                intro: 'Our **Sun** is an extremely hot ball of gases (~**100× Earth’s diameter**, **1 au = 150 million km** away) and our nearest star; its brightness hides other distant stars during daytime. Earth spins once in **24 hours** (rotation) and orbits the Sun in **~1 year** (revolution). Unlike twinkling stars, planets shine steadily by reflected sunlight!',
                image: {
                  src: '/images/notes/c6-sci-ch12-solarsystem.jpg',
                  alt: 'Our Solar System showing the Sun, four rocky inner planets, asteroid belt, four giant ringed outer planets, and comets',
                  caption: 'Fig. 12.7: Eight planets orbit the Sun in increasing distance—separated into inner rocky planets and outer giant planets by the Asteroid Belt.'
                },
                comparisonTable: {
                  headers: ['Solar System Member', 'Order / Group', 'Key NCERT Facts'],
                  rows: [
                    ['Mercury (Budha), Venus (Shukra), Earth (Prithvi), Mars (Mangala)', 'Inner 4 Rocky Planets', 'Venus = Morning/Evening Star & hottest (heat-trapping atmosphere!); Earth = Blue Planet; Mars = Red Planet (reddish soil, 2 moons)'],
                    ['Asteroid Belt', 'Between Mars & Jupiter', 'Rocky, irregular asteroids (sizes 10 m to ~500 km)'],
                    ['Jupiter (Brihaspati), Saturn (Shani), Uranus, Neptune', 'Outer 4 Giant Planets', 'Much larger, mostly gas & ice, flat dust/rock rings, many moons'],
                    ['Pluto', 'Beyond Neptune', 'Smaller than Earth’s Moon; reclassified by IAU (2006) as a DWARF PLANET'],
                    ['Earth’s Moon & Chandrayaan', 'Natural Satellite (~3,84,000 km)', 'Orbits in ~27 days; 1/4 Earth diameter; cratered surface (no air/water). Chandrayaan-3 Vikram & Pragyan landed near Moon’s south pole on 23 Aug 2023 (National Space Day)!'],
                    ['Comets (Dhumaketu)', 'Icy-rocky outer visitors', 'Frozen material evaporates near Sun forming bright tail (e.g., Halley’s Comet every 76 yrs, last seen 1986)']
                  ]
                },
                dontMiss: {
                  title: 'Milky Way (Akasha Ganga) & The Universe',
                  text: 'Away from city lights, a faint milky band stretches north–south: our home **Milky Way Galaxy (Ākāśha Gangā)** holding millions to billions of stars. Beyond it lie countless other galaxies—scientists are searching **exoplanets** orbiting other stars for signs of extraterrestrial life!'
                },
                reviseBox: {
                  question: 'Even though Mercury is closest to the Sun, why is Venus hotter than Mercury?',
                  answer: 'Because Venus has a thick **atmosphere** that traps the Sun’s heat strongly, raising its surface temperature higher than airless Mercury!'
                }
              }
            ],
            glossary: [
              { term: 'Constellation', meaning: 'One of 88 defined IAU sky regions often containing recognisable star patterns (Orion, Ursa Major).' },
              { term: 'Pole Star (Polaris / Dhruva Tara)', meaning: 'Star in Little Dipper appearing nearly stationary in the North, guiding Northern-Hemisphere navigation.' },
              { term: 'Light Pollution', meaning: 'Excessive artificial nighttime glow hiding stars in cities; preserved in Dark Sky Reserves like Hanle.' },
              { term: 'Solar System & Revolution', meaning: 'The Sun, 8 planets, moons, asteroids, and comets; revolution is orbital movement around the Sun.' },
              { term: 'Dwarf Planet & Asteroid', meaning: 'Small icy/rocky spherical body like Pluto (IAU 2006) vs irregular rocky objects mostly between Mars & Jupiter.' },
              { term: 'Milky Way (Akasha Ganga)', meaning: 'Our home galaxy of billions of stars containing the entire Solar System.' }
            ],
            takeaways: [
              'IAU defines **88 constellations**; locate **Pole Star** via Big Dipper (**Saptarishi**) and **Sirius** via **Orion’s** belt.',
              'India’s **Hanle Dark Sky Reserve** in Ladakh houses the **Himalayan Chandra Telescope** on Mount Saraswati.',
              '8 planets in order: **Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune** (**Pluto** = dwarf planet).',
              'Unlike twinkling stars, **planets** shine steadily by reflected sunlight; **Venus** is brightest after Sun & Moon.',
              'India’s **Chandrayaan-3** (23 Aug 2023 -> **National Space Day**) was first to soft-land near the **Moon’s south pole**.'
            ]
          },
          questions: [
            {
              id: 'c6-s-12-q1',
              exercise: 'Let us enhance our learning • Q1 (Match Column)',
              question: 'Match Column I with Column II: (i) Satellite of Earth  (ii) Red planet  (iii) Constellation  (iv) Planet commonly called an evening star.',
              steps: [
                '(i) Satellite of Earth -> (d) Moon.',
                '(ii) Red planet -> (c) Mars.',
                '(iii) Constellation -> (a) Orion.',
                '(iv) Planet commonly called an evening star -> (b) Venus.'
              ],
              answer: '(i)-Moon | (ii)-Mars | (iii)-Orion | (iv)-Venus.'
            },
            {
              id: 'c6-s-12-q2',
              exercise: 'Let us enhance our learning • Q2 (Letter Riddle)',
              question: 'Solve the riddle: First letter in MAN not CAN; second in ACE & FAN; third in RAT not CAT; fourth in SUN not FUN — a planet moving around the Sun. Plus write two similar riddles.',
              steps: [
                'Letters: M (from MAN not CAN) + A (in ACE & FAN) + R (from RAT not CAT) + S (from SUN not FUN) = MARS!',
                'Sample Riddle 1 (MOON): First in MAP not TAP (M), second & third in BOOK (O, O), fourth in SUN not BUS (N) -> Earth’s satellite = MOON.',
                'Sample Riddle 2 (SUN): First in STAR not TAR (S), second in CUP not CAP (U), third in FAN not FAT (N) -> Closest star = SUN.'
              ],
              answer: 'MARS | Two sample riddles solve to MOON and SUN.'
            },
            {
              id: 'c6-s-12-q3',
              exercise: 'Let us enhance our learning • Q3',
              question: 'Which of the following is NOT a member of our Solar System? (i) Sirius  (ii) Comets  (iii) Asteroids  (iv) Pluto.',
              steps: [
                'Comets, asteroids, and dwarf planet Pluto all revolve around our Sun and belong to our Solar System.',
                'Sirius is a distant bright star in the Canis Major constellation far outside our Solar System.'
              ],
              answer: '(i) Sirius'
            },
            {
              id: 'c6-s-12-q4',
              exercise: 'Let us enhance our learning • Q4',
              question: 'Which of the following is NOT a planet of the Sun? (i) Jupiter  (ii) Pluto  (iii) Neptune  (iv) Saturn.',
              steps: ['Since the IAU redefinition in 2006, small icy Pluto is classified as a dwarf planet rather than one of the 8 major planets.'],
              answer: '(ii) Pluto'
            },
            {
              id: 'c6-s-12-q5',
              exercise: 'Let us enhance our learning • Q5',
              question: 'Which is the brighter star, the Pole Star or Sirius?',
              steps: ['Sirius (in Canis Major) is the brightest star in the entire night sky, whereas the Pole Star is only moderately bright and requires dark skies to spot easily.'],
              answer: 'Sirius is much brighter than the Pole Star.'
            },
            {
              id: 'c6-s-12-q6',
              exercise: 'Let us enhance our learning • Q6 (Fig. 12.12)',
              question: 'Is the order of planets usually shown out of order in the scrambled Fig. 12.12? Write the correct increasing order of the eight planets from the Sun.',
              steps: ['Starting nearest to the Sun and moving outward, the true sequence is: Mercury -> Venus -> Earth -> Mars -> Jupiter -> Saturn -> Uranus -> Neptune.'],
              answer: 'Correct order from Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.'
            },
            {
              id: 'c6-s-12-q7',
              exercise: 'Let us enhance our learning • Q7 (Fig. 12.13)',
              question: 'How do you identify the Big Dipper, Little Dipper, and Pole Star in a starry northern night sky (Fig. 12.13)?',
              steps: [
                '1. Spot the Big Dipper (Saptarishi): Seven prominent stars shaped like a long-handled water ladle/dipper (4 forming a bowl + 3 forming a curved handle).',
                '2. Draw an imaginary straight line through the two front stars of the Big Dipper’s bowl and extend it ~5 times northwards -> it points straight to the Pole Star (Polaris).',
                '3. Note that Polaris forms the very tip of the handle of the smaller Little Dipper.'
              ],
              answer: 'Locate Big Dipper’s 7 ladle stars -> extend the 2 front cup stars 5x north to find the Pole Star at the handle tip of the Little Dipper.'
            },
            {
              id: 'c6-s-12-q8',
              exercise: 'Let us enhance our learning • Q8 (Fig. 12.14)',
              question: 'How do you connect Orion and locate the bright star Sirius in a winter night sky (Fig. 12.14)?',
              steps: [
                '1. First spot the three bright stars closely aligned in a short straight row (Orion’s belt), framed by four bright corner stars (two shoulders, two knees).',
                '2. Trace an imaginary straight line along those three belt stars eastwards/downwards to reach Sirius, the dazzling star nearby in Canis Major.'
              ],
              answer: 'Connect Orion’s 3-star central belt and four corner stars, then extend the belt line eastwards to locate Sirius.'
            },
            {
              id: 'c6-s-12-q9',
              exercise: 'Let us enhance our learning • Q9',
              question: 'Why do stars fade at dawn, remain invisible during daytime, and reappear at dusk?',
              steps: [
                'Stars are always present in space both day and night, far away in the sky.',
                'During daytime, our much closer star—the Sun—floods Earth’s atmosphere with blinding sunlight, outshining all faint distant stars until sunset.'
              ],
              answer: 'Stars stay in the sky all day, but the nearby Sun’s intense daytime brightness overpowers their faint light until dusk.'
            },
            {
              id: 'c6-s-12-q10',
              exercise: 'Let us enhance our learning • Q10',
              question: 'If you observe the Big Dipper 3–4 times over 2–3 hour intervals in a clear night while checking the Pole Star, does the Big Dipper appear to move?',
              steps: [
                'Yes! Because Earth rotates on its axis every 24 hours, the Big Dipper appears to revolve slowly anti-clockwise around the Pole Star over the night.',
                'Meanwhile, the Pole Star remains almost stationary in the exact North direction because Earth’s northern axis points near it.'
              ],
              answer: 'Yes—the Big Dipper appears to sweep around the sky over hours due to Earth’s rotation, while the Pole Star stays nearly fixed due North.'
            },
            {
              id: 'c6-s-12-q11',
              exercise: 'Let us enhance our learning • Q11',
              question: 'Think about the night sky and write a short poem or reflection celebrating stars, constellations, and India’s space exploration.',
              steps: [
                'Sample lines: "Across dark Nubra’s velvet dome, Saptarishi guides travellers home; From Dhruva Tara fixed and high, to Sirius sparkling in the sky; Eight circling worlds around our Sun, and Chandrayaan’s victory won!"'
              ],
              answer: 'Sample poem connecting Saptarishi, Pole Star, Sirius, the 8 planets, and India’s Chandrayaan exploration.'
            }
          ],
          quiz: [
            { q: 'Into how many official constellation sky regions did the International Astronomical Union (IAU) divide the sky?', options: ['12', '27', '88', '108'], correct: 2, explanation: 'IAU officially defined 88 constellations covering the entire celestial sphere.' },
            { q: 'What are the traditional Indian names for the Big Dipper and the Pole Star?', options: ['Rohini and Krittika', 'Saptarishi and Dhruva Tara', 'Shukra and Shani', 'Sirius and Orion'], correct: 1, explanation: 'Big Dipper is called Saptarishi (in Ursa Major) and Pole Star is Dhruva Tara (in Ursa Minor).' },
            { q: 'Which is the brightest star visible in the night sky, located near Orion inside Canis Major?', options: ['Polaris', 'Sirius', 'Proxima Centauri', 'Aldebaran'], correct: 1, explanation: 'Sirius is the brightest star in the night sky.' },
            { q: 'In December 2022, India’s first official Dark Sky Reserve was notified around the Himalayan Chandra Telescope at:', options: ['Shillong, Meghalaya', 'Hanle, Ladakh', 'Mount Abu, Rajasthan', 'Ooty, Tamil Nadu'], correct: 1, explanation: 'Hanle Dark Sky Reserve (HDSR) lies in Hanle, Ladakh on Mount Saraswati.' },
            { q: 'How does an observer distinguish a planet like Venus or Jupiter from stars with the naked eye?', options: ['Stars shine steadily; planets twinkle violently', 'Unlike stars, planets generally do not twinkle much', 'Planets only appear at noon', 'Planets look square'], correct: 1, explanation: 'Unlike twinkling stars, planets shine with a relatively steady light.' },
            { q: 'Which four planets form the "inner rocky planets" nearest the Sun?', options: ['Jupiter, Saturn, Uranus, Neptune', 'Mercury, Venus, Earth, Mars', 'Mercury, Mars, Pluto, Saturn', 'Earth, Jupiter, Uranus, Neptune'], correct: 1, explanation: 'Mercury, Venus, Earth, and Mars are smaller inner planets with solid rocky surfaces.' },
            { q: 'Between which two planets does the Asteroid Belt revolve around the Sun?', options: ['Earth and Mars', 'Mars and Jupiter', 'Jupiter and Saturn', 'Uranus and Neptune'], correct: 1, explanation: 'Most asteroids orbit in the Asteroid Belt between Mars and Jupiter.' },
            { q: 'Why is 23 August celebrated as "National Space Day" in India?', options: ['Launch of Halley’s Comet', 'Chandrayaan-3 soft-landed near the Moon’s south pole on 23 August 2023', 'Pluto was renamed', 'Sun’s first eclipse'], correct: 1, explanation: 'Vikram lander and Pragyan rover of Chandrayaan-3 landed near the Moon’s south pole on 23 Aug 2023.' },
            { q: 'How often does Halley’s Comet return close to the Sun and appear from Earth (last seen in 1986)?', options: ['Every 12 years', 'Every 27 days', 'Every 76 years', 'Every 200 years'], correct: 2, explanation: 'Halley’s Comet appears periodically once every ~76 years.' },
            { q: 'What is our home galaxy—a faint luminous band seen across dark moonless skies—called in India?', options: ['Proxima Centauri', 'Milky Way Galaxy (Akasha Ganga)', 'Orion Belt', 'Dhumaketu'], correct: 1, explanation: 'Our Solar System resides inside the Milky Way Galaxy, known in India as Akasha Ganga.' }
          ]
        }
      ]
    },
    {
      id: 'social',
      name: 'Social Science',
      book: 'Exploring Society: India and Beyond (Class 6 • 14 Chapters)',
      icon: '🌍',
      description: 'All 14 chapters of NCERT Class 6 Exploring Society: India and Beyond across Geography, History, Cultural Roots, Governance & Economics.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Locating Places on the Earth',
          summary: 'Understanding maps, their three components (distance, direction, symbols), the Earth as a nearly spherical globe, coordinates using parallels of latitude and meridians of longitude, local time vs Indian Standard Time (IST), time zones, and the International Date Line.',
          formulas: [
            '3 Map Components: Distance (Scale), Direction (N–E–S–W & NE/SE/SW/NW), and Conventional Symbols (Survey of India)',
            'Coordinates: Latitude (0° Equator to 90° N / 90° S) & Longitude (0° Prime Meridian at Greenwich to 180°)',
            'Climate Zones by Latitude: Torrid (near Equator) → Temperate (mid-latitudes) → Frigid (near Poles)',
            'Earth rotates 360° in 24 hours → 15° per hour (1° every 4 minutes)',
            'Indian Standard Time (IST, 82.5° E) = GMT + 5 hours 30 minutes | International Date Line ≈ 180°'
          ],
          notes: {
            openingQuote: {
              text: '“The globe of the Earth stands in space, made up of water, earth, fire and air and is spherical. ... It is surrounded by all creatures, terrestrial as well as aquatic.”',
              source: 'Āryabhaṭa (about 500 CE) — NCERT Class 6 Chapter 1'
            },
            sections: [
              {
                title: '1. What Is a Map & Its Three Components',
                intro: 'A map is a flat representation or top-view drawing of an area of the Earth — from a small village or city to an entire country or the world. A collection or book of maps is called an atlas.',
                image: {
                  src: '/images/notes/c6-ss-ch1-hemisphere-map.jpg',
                  alt: 'World map showing hemispheres, continents, oceans, and grid lines',
                  caption: 'Fig 1: Maps help us visualise small or vast regions from above using scale, direction, and symbols.'
                },
                definition: {
                  term: 'Map Scale',
                  text: 'The ratio between an actual distance on the ground and the distance shown on a map (e.g., 1 cm = 500 m or 2.5 cm = 500 km), allowing huge areas to fit onto a page.'
                },
                marginTerms: [
                  { term: 'Atlas', meaning: 'A book or bound collection of different maps.' },
                  { term: 'Cardinal Directions', meaning: 'The four primary points — North (N), East (E), South (S), and West (W); intermediate points are NE, SE, SW, and NW.' },
                  { term: 'Estuary', meaning: 'The wide tidal mouth where a river meets the sea.' }
                ],
                subsections: [
                  {
                    heading: 'Types of Maps',
                    table: {
                      headers: ['Map Type', 'What It Shows', 'Textbook Example'],
                      rows: [
                        ['Physical Maps', 'Natural landforms such as mountains, oceans, plateaus, and rivers', 'Fig. 5.2 (Physical map of Indian Subcontinent)'],
                        ['Political Maps', 'Countries, states, Union Territories, borders, and capitals', 'Map of India with States & capitals'],
                        ['Thematic Maps', 'Specific focused information (civilisations, settlements, roads, etc.)', 'Fig. 6.3 (Indus-Sarasvatī sites)']
                      ]
                    }
                  },
                  {
                    heading: 'Three Essential Components of a Map',
                    points: [
                      '**Distance (Scale):** Tells us how much real ground distance each centimetre on the map stands for.',
                      '**Direction:** Most maps have an arrow marked **N** pointing North; from North we find **South, East, West** (clockwise N–E–S–W) and **NE, SE, SW, NW**.',
                      '**Symbols:** Standardised signs fixed in India by the **Survey of India** (for railway lines, temples, churches, mosques, post offices PO, police stations PS, rivers, and boundaries) so rich detail fits in tight space.'
                    ]
                  }
                ]
              },
              {
                title: '2. Mapping the Earth: Globe & Coordinates',
                intro: 'Because the Earth is nearly a sphere (slightly flattened at the poles), flattening its surface onto paper causes tears or distortion—just like flattening an orange peel! A **globe** represents Earth’s geography without distortion.',
                image: {
                  src: '/images/notes/c6-ss-ch1-globe.jpg',
                  alt: 'Students examining a globe showing latitudes, longitudes, and continents',
                  caption: 'Fig 2: Because a globe is spherical like the Earth, it shows oceans and continents without distortion.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch1-chess-grid.jpg', alt: 'Chessboard numbered 1 to 8 and lettered a to h illustrating coordinates', caption: 'Chess coordinates (e.g., d2 to d4) mirror Earth’s grid system.' }
                ],
                definition: {
                  term: 'Coordinates & Grid',
                  text: 'Two reference measurements (latitude and longitude) that intersect like chessboard squares (e.g., Delhi at ~29° N, 77° E) to pinpoint any location on Earth.'
                },
                marginTerms: [
                  { term: 'Equator (0°)', meaning: 'The imaginary circle halfway between the North and South Poles; the largest parallel of latitude.' },
                  { term: 'Prime Meridian (0°)', meaning: 'The standard zero longitude passing through Greenwich (London), agreed internationally in 1884.' }
                ],
                subsections: [
                  {
                    heading: 'Latitudes & Climate Zones',
                    points: [
                      '**Parallels of Latitude:** Complete circles running **east–west** parallel to the Equator (**0°** to **90° N** and **90° S**). Circles shrink smaller toward the poles.',
                      '**Torrid Zone (Near Equator):** Hot climate receiving direct sunlight.',
                      '**Temperate Zone (Mid-latitudes):** Moderate climate between Torrid and polar zones.',
                      '**Frigid Zone (Near Poles):** Very cold climate close to 90° N and 90° S.'
                    ]
                  },
                  {
                    heading: 'Longitudes & Hemispheres',
                    points: [
                      '**Meridians of Longitude:** Equal-length **half-circles** running pole-to-pole from **0° Prime Meridian** up to **180°** east (E) or west (W). Note that **180° E and 180° W are the same line**, written simply **180°**.',
                      '**Four Hemispheres:** The **Equator** divides Earth into **Northern** and **Southern** Hemispheres; the **Prime Meridian** divides it into **Eastern** and **Western** Hemispheres.',
                      '**India’s Extent:** Roughly **8° N to 37° N** latitude and **68° E to 97° E** longitude.'
                    ]
                  }
                ],
                dontMiss: {
                  label: "Don't Miss Out — India’s Ancient Prime Meridian",
                  text: 'Centuries before Greenwich was chosen in **1884**, ancient Indian astronomers used their own prime meridian called **madhya rekhā** (“middle line”) passing through **Ujjayinī (modern Ujjain)**. Famous astronomer **Varāhamihira** lived and worked there about **1,500 years ago**.'
                }
              },
              {
                title: '3. Longitude, Time Zones & the International Date Line',
                intro: 'Earth spins west to east once every 24 hours (360°), rotating **15° every hour** (or **1° every 4 minutes**). Therefore, longitude directly controls local time.',
                image: {
                  src: '/images/notes/c6-ss-ch1-timezones.jpg',
                  alt: 'World map of time zones showing hours ahead or behind GMT and the International Date Line',
                  caption: 'Fig 3: Countries follow standard time zones (mostly near 15° belts) adjusted along political borders.'
                },
                subsections: [
                  {
                    heading: 'Local Time vs Standard Time (IST)',
                    points: [
                      '**East = Ahead, West = Behind:** Moving east of Greenwich adds **1 hour per 15°** (+1 hr at 15° E, +2 hrs at 30° E); moving west subtracts 1 hour per 15° (–1 hr at 15° W).',
                      '**Why Standard Time?** Local sun time varies across wide countries (e.g., Porbandar in Gujarat is ~30° west of Tinsukia in Assam, giving a **2-hour local sunrise/sunset gap**!).',
                      '**Indian Standard Time (IST):** Uniform across all India at **GMT + 5 hours 30 minutes (5.5 hrs)**, tied to **82.5° E**.',
                      '**Multiple Time Zones:** Very wide nations use several standard times — the **USA has 6** and **Russia has 11** time zones.'
                    ]
                  },
                  {
                    heading: 'International Date Line (~180°)',
                    points: [
                      'Opposite the Prime Meridian near **180° longitude**, where the **+12** and **–12** time zones meet (curving gently to avoid splitting island nations into two dates).',
                      '**Crossing Eastward:** **Subtract a day** (e.g., Monday becomes Sunday).',
                      '**Crossing Westward:** **Add a day** (e.g., Sunday becomes Monday).'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Quick Check: When it is 12:00 noon at Greenwich (0°), what is the local time at 30° E and the standard time in India?',
                  answer: 'At **30° E** (+2 × 1 hr), local time is **2:00 PM**. In India, **IST** is GMT + 5 hrs 30 min = **5:30 PM**.'
                }
              }
            ],
            comparisonTable: {
              title: 'Parallels of Latitude vs Meridians of Longitude',
              headers: ['Feature', 'Parallels of Latitude', 'Meridians of Longitude'],
              rows: [
                ['Direction', 'Run East–West parallel to Equator', 'Run North–South from pole to pole'],
                ['Shape & Length', 'Full circles; size shrinks toward poles', 'Equal-length half-circles meeting at poles'],
                ['Zero Line', 'Equator (0°), up to 90° N and 90° S', 'Prime Meridian at Greenwich (0°), up to 180°'],
                ['Main Use', 'Indicate distance from Equator & climate zones', 'Measure distance E/W & calculate local/standard time']
              ]
            },
            glossary: [
              { term: 'Atlas', meaning: 'A book or collection of maps.' },
              { term: 'Scale', meaning: 'Ratio between map distance and actual distance on the ground.' },
              { term: 'Coordinates', meaning: 'Pair of numbers (latitude and longitude) pinpointing an exact location on a grid.' },
              { term: 'Prime Meridian', meaning: 'The 0° reference longitude passing through Greenwich, London.' },
              { term: 'Indian Standard Time (IST)', meaning: 'Official uniform time of India, 5 hours 30 minutes ahead of GMT.' },
              { term: 'International Date Line', meaning: 'Line near 180° longitude where calendar dates shift by one day upon crossing.' }
            ],
            takeaways: [
              'Every useful map relies on three pillars: **distance (scale)**, **direction**, and **standardised symbols**.',
              '**Latitudes** run east–west (climate clues) and **longitudes** run north–south (time clues), forming a locating **grid**.',
              'India had its own ancient prime meridian (**madhya rekhā**) through **Ujjayinī (Ujjain)** centuries before Greenwich (1884).',
              'Earth spins **15° per hour** (4 min/degree); **IST = GMT + 5:30**, and crossing the **International Date Line (~180°)** changes the calendar day.'
            ]
          },
          questions: [
            {
              id: 'c6-ss-1-bq1',
              exercise: 'The Big Questions • Q1',
              question: 'What is a map and how do we use it? What are its main components?',
              concept: 'Maps give an overhead view of any small or large region of Earth using agreed cartographic conventions.',
              steps: [
                { title: 'Meaning & Use of a Map', text: 'A map is a flat drawing or top-view representation of a locality, state, country, or world that helps us locate places, measure distances, and find routes.' },
                { title: 'Three Main Components', text: 'Distance (represented by scale, e.g., 1 cm = 500 m), Direction (North arrow plus cardinal and intermediate points), and Conventional Symbols (standard icons for roads, rivers, railways, hospitals, etc.).' }
              ],
              answer: 'A map is a scaled top-view drawing of an area used for navigation and spatial reference; its three main components are Distance (Scale), Direction, and Symbols.'
            },
            {
              id: 'c6-ss-1-bq2',
              exercise: 'The Big Questions • Q2 & Q3',
              question: 'What are coordinates, and how are latitude, longitude, local time, and standard time related?',
              concept: 'Earth’s spherical grid pairs angular position with the Sun’s apparent daily movement.',
              steps: [
                { title: 'Coordinates (Grid System)', text: 'Just like chessboard rows and columns, latitude (distance North/South of the 0° Equator) and longitude (distance East/West of the 0° Prime Meridian) provide two coordinates pinpointing any spot on Earth.' },
                { title: 'Time & Longitude Connection', text: 'Earth rotates 360° in 24 hours (15° per hour, or 4 minutes per 1°). Places to the east see sunrise earlier (+1 hr per 15°); to avoid confusion across longitudes, a country adopts one Standard Time (India uses IST = GMT + 5 hours 30 minutes).' }
              ],
              answer: 'Coordinates pair latitude and longitude to pinpoint any location on Earth; longitude also determines local solar time (15° = 1 hour), while Standard Time (like IST = GMT + 5:30) keeps clocks uniform across a nation.'
            },
            {
              id: 'c6-ss-1-ex1',
              exercise: "Let's Explore (Pages 9, 11 & 17) • Map, Chess & India Latitude/Longitude",
              question: 'From the small city map (Fig. 1.1) and textbook activities: (a) Identify the blue areas and farthest place from the railway station; (b) State which directional statements are true; (c) Find the distance/diagonal of a 40 m × 30 m playground at 1 cm = 10 m; (d) What is Black’s mirroring chess move after White plays d2 to d4?',
              concept: 'Practising scale calculation, cardinal directions, and coordinate notation builds map fluency.',
              steps: [
                { title: '(a) Fig. 1.1 Map Features', text: 'The blue-coloured areas represent the lake and the stream flowing into it. Among the School, Nagar Panchayat, and Public Garden, the Public Garden (at the eastern edge) is farthest from the railway station.' },
                { title: '(b) Direction Check on Fig. 1.1', text: '1. Market is north of hospital → Incorrect (Market is south of the hospital). 2. Museum is southeast of bank → Correct. 3. Railway station is northwest of hospital → Correct. 4. Lake is northwest of apartments → Incorrect (Lake lies southwest of the apartment blocks).' },
                { title: '(c) Playground Scale & Diagonal', text: 'On scale 1 cm = 10 m, a 40 m × 30 m rectangle is drawn as 4 cm × 3 cm. Its diagonal measures 5 cm (by Pythagoras: √(4² + 3²) = 5 cm), which equals 5 × 10 = 50 metres in real life.' },
                { title: '(d) Chess Coordinate Move', text: 'If White opens with Queen’s pawn from d2 to d4, Black mirrors the opening by moving its pawn from d7 to d5.' }
              ],
              answer: '(a) Blue = lake and stream; farthest = Public Garden. (b) Statements 2 & 3 are correct; 1 & 4 are incorrect. (c) Drawing 4 cm × 3 cm gives diagonal 5 cm = 50 m. (d) d7 to d5.'
            },
            {
              id: 'c6-ss-1-q1',
              exercise: 'Questions, Activities & Projects (Page 24) • Q1',
              question: 'Returning to page 10 and Fig. 5.2 in Chapter 5, taking the scale to be 2.5 cm = 500 km, calculate the real distance from the estuary of the Narmada River to the estuary of the Ganga River.',
              concept: 'Map scale converts a ruler measurement in centimetres directly into real kilometres.',
              steps: [
                { title: 'Measure on Map (Fig. 5.2)', text: 'Measuring straight across India from the Narmada estuary (Gulf of Khambhat, Gujarat) to the Ganga estuary (West Bengal / Sundarbans) gives about 8.5 cm to 9 cm on the printed map.' },
                { title: 'Apply the Map Scale', text: 'Since 2.5 cm = 500 km, 1 cm = 200 km:', math: '8.5 cm × 200 km/cm = 1,700 km (approx., or 1,800 km if rounded to 9 cm)' }
              ],
              answer: 'Approximately 1,700 km to 1,800 km (rounding the map measurement to 8.5–9 cm using 1 cm = 200 km).'
            },
            {
              id: 'c6-ss-1-q2',
              exercise: 'Questions, Activities & Projects (Page 24) • Q2',
              question: 'Why is it 5:30 pm in India when it is 12 pm or noon in London?',
              concept: 'Earth rotates 15° eastward every hour, and India’s standard meridian lies east of London (Greenwich, 0°).',
              steps: [
                { title: 'India’s Standard Meridian', text: 'London lies at 0° longitude (Greenwich Mean Time, GMT), whereas Indian Standard Time (IST) is based on 82.5° E longitude.' },
                { title: 'Calculate Time Difference', text: 'Since India lies east of Greenwich, sunrise and noon occur earlier:', math: '82.5° ÷ 15° per hour = 5.5 hours = 5 hours 30 minutes ahead of GMT' },
                { title: 'Add to 12:00 Noon', text: '12:00 noon + 5 hours 30 minutes = 5:30 PM.' }
              ],
              answer: 'India follows 82.5° E longitude for IST, which is 5.5 hours (5 hours 30 minutes) east/ahead of Greenwich (0°), making 12:00 noon in London equal 5:30 PM in India.'
            },
            {
              id: 'c6-ss-1-q3',
              exercise: 'Questions, Activities & Projects (Page 24) • Q3',
              question: 'Why do we need symbols and colours in the map?',
              concept: 'Maps have limited space and serve readers across different languages.',
              steps: [
                { title: 'Fitting Rich Detail in Small Space', text: 'Full-sized drawings of bridges, schools, railway stations, temples, and forests cannot fit on a small map; compact symbols (like Survey of India icons) represent them neatly.' },
                { title: 'Quick Visual Clarity', text: 'Standard colours (blue for water bodies, green for plains, brown for mountains) help anyone distinguish features instantly at a glance.' }
              ],
              answer: 'Symbols and colours allow maps to display maximum geographic information clearly in limited space so readers everywhere can interpret features quickly.'
            },
            {
              id: 'c6-ss-1-q4',
              exercise: 'Questions, Activities & Projects (Page 24) • Q4',
              question: 'Find out what you have in the eight directions from your home or school.',
              concept: 'Using a compass or sunrise (East), students map real surroundings across all 4 cardinal and 4 intermediate directions.',
              steps: [
                { title: 'Orient Yourself Toward North', text: 'Face the rising Sun (East). Behind you is West, to your left is North, and to your right is South.' },
                { title: 'Sample School Survey Table', text: 'Record notable landmarks around your school — for example: North: Main Road / Market; Northeast: Playground; East: Post Office; Southeast: Hospital; South: Residential Colony; Southwest: Bus Stop; West: Park / River; Northwest: Library.' }
              ],
              answer: 'Activity Answer: Stand facing East (sunrise) to align North, East, South, West plus NE, SE, SW, and NW, and note one visible landmark (road, park, market, hospital, temple, or bus stop) in each of the eight directions.'
            },
            {
              id: 'c6-ss-1-q5',
              exercise: 'Questions, Activities & Projects (Page 24) • Q5',
              question: 'What is the difference between local time and standard time? Discuss it in groups (100–150 words).',
              concept: 'Every meridian experiences solar noon at a slightly different moment, so countries unify clocks using one central meridian.',
              steps: [
                { title: 'Local Time', text: 'Local time of a place is based on the overhead position of the Sun along its own meridian of longitude. Since the Earth rotates 1° every 4 minutes, nearby cities on different longitudes have different local times—for example, Porbandar (Gujarat) and Tinsukia (Assam) are ~30° apart, creating nearly a 2-hour difference in sunrise and sunset.' },
                { title: 'Standard Time', text: 'Following dozens of local times inside one country would confuse railway timetables, flights, schools, and offices. Therefore, nations select a central meridian to set one official Standard Time across the entire country—such as Indian Standard Time (IST = GMT + 5:30). Very wide nations like Russia (11 zones) and the USA (6 zones) adopt multiple standard time zones.' }
              ],
              answer: 'Local time depends on a place’s exact longitude and the Sun’s overhead position (varying by 4 minutes per 1° longitude, such as the ~2-hour gap between Gujarat and Assam). Standard time is the single uniform clock adopted across a country or zone (like IST = GMT + 5:30) based on a central meridian so transport, administration, and daily schedules stay coordinated.'
            },
            {
              id: 'c6-ss-1-q6',
              exercise: 'Questions, Activities & Projects (Page 24) • Q6',
              question: 'Delhi’s and Bengaluru’s latitudes are 29° N and 13° N; their longitudes are almost the same, 77° E. How much will be the difference in local time between the two cities?',
              concept: 'Local time depends strictly on longitude, not latitude.',
              steps: [
                { title: 'Compare Longitudes', text: 'Both Delhi and Bengaluru lie along nearly the exact same meridian of longitude (77° E).' },
                { title: 'Apply Time Rule', text: 'Because the Sun crosses every point on the same north–south meridian at the same moment (differences in latitude only change climate/daylight length, not noon time), their local time difference is zero.' }
              ],
              answer: 'Almost zero difference (0 minutes), because both cities lie on roughly the same longitude (77° E) and local time depends only on longitude.'
            },
            {
              id: 'c6-ss-1-q7',
              exercise: 'Questions, Activities & Projects (Page 24) • True or False',
              question: 'Mark the following 6 statements as true or false and explain your answer in one or two sentences.',
              trueFalse: [
                { statement: 'All parallels of latitude have the same length.', isTrue: false },
                { statement: 'The length of a meridian of longitude is half of that of the Equator.', isTrue: true },
                { statement: 'The South Pole has a latitude of 90° S.', isTrue: true },
                { statement: 'In Assam, the local time and the IST are identical.', isTrue: false },
                { statement: 'Lines separating the time zones are identical with meridians of longitude.', isTrue: false },
                { statement: 'The Equator is also a parallel of latitude.', isTrue: true }
              ],
              steps: [
                { title: 'Statement 1 — False', text: 'The Equator (0°) is the longest circle; parallels of latitude grow progressively smaller as we move toward the North and South Poles.' },
                { title: 'Statement 2 — True', text: 'The Equator is a full great circle around Earth, whereas every meridian of longitude is a semicircle running from the North Pole to the South Pole (roughly half the circumference).' },
                { title: 'Statement 3 — True', text: 'Latitude counts up to 90° north and 90° south of the Equator, placing the South Pole at 90° S.' },
                { title: 'Statement 4 — False', text: 'Assam lies around 90°–96° E, well east of India’s Standard Meridian (82.5° E), so Assam’s local sun time is ahead of IST.' },
                { title: 'Statement 5 — False', text: 'Time-zone boundaries broadly follow 15° meridians but bend and zig-zag to follow national and state borders.' },
                { title: 'Statement 6 — True', text: 'The Equator is the 0° parallel of latitude from which all other parallels are measured.' }
              ],
              answer: '1. False, 2. True, 3. True, 4. False, 5. False, 6. True.'
            },
            {
              id: 'c6-ss-1-q8',
              exercise: 'Questions, Activities & Projects (Page 25) • Crossword',
              question: 'Solve the crossword puzzle "Locating places on Earth" (Across 1, 4, 5, 6, 8, 10 and Down 2, 3, 6, 7, 9, 11).',
              concept: 'Review key cartographic and coordinate vocabulary from the chapter.',
              steps: [
                { title: 'Across Answers', text: '1. SCALE (squeeze huge area into map) • 4. GLOBE (convenient sphere) • 5. EQUATOR (longest parallel of latitude) • 6. GREENWICH (place Prime Meridian is attached to) • 8. MAP (convenient to find your way) • 10. LATITUDE (distance from Equator).' },
                { title: 'Down Answers', text: '2. LONGITUDE (distance from Prime Meridian) • 3. COORDINATES (these two together locate a place) • 6. GRID (what latitudes and longitudes create) • 7. IST (time followed in India) • 9. POLE (on top of the world) • 11. IDL (International Date Line abbreviation).' }
              ],
              answer: 'Across: 1 SCALE, 4 GLOBE, 5 EQUATOR, 6 GREENWICH, 8 MAP, 10 LATITUDE. Down: 2 LONGITUDE, 3 COORDINATES, 6 GRID, 7 IST, 9 POLE, 11 IDL.'
            }
          ],
          quiz: [
            { q: 'Approximately how much ground distance does 2.5 cm represent if a map ruler states 1 cm = 200 km?', options: ['250 km', '400 km', '500 km', '1,000 km'], correct: 2, explanation: '2.5 cm × 200 km/cm = 500 km, the exact scale shown on the textbook map of India.' },
            { q: 'Which government body fixes standard map symbols used across official maps of India?', options: ['Survey of India', 'UNESCO', 'Geological Survey of London', 'Indian Navy'], correct: 0, explanation: 'The Survey of India establishes standardised map symbols for Indian maps.' },
            { q: 'Why does a flat world map always distort shapes or sizes slightly compared to a globe?', options: ['Maps have no North arrow', 'A spherical surface cannot be flattened without stretching or tearing', 'Colours hide landforms', 'Symbols take up too much area'], correct: 1, explanation: 'Just like flattening an orange peel causes tearing at the edges, flattening a spherical Earth onto paper introduces distortion.' },
            { q: 'Which latitude is the longest circle around the Earth?', options: ['90° N', '66.5° N', '23.5° S', '0° Equator'], correct: 3, explanation: 'The 0° Equator is the largest circle; parallels shrink smaller toward the North and South Poles.' },
            { q: 'What were the three broad climate regions linked with increasing latitude?', options: ['Urban, Rural, Coastal', 'Torrid, Temperate, Frigid', 'Plateau, Plain, Desert', 'Eastern, Western, Central'], correct: 1, explanation: 'Climates progress from hot (Torrid near Equator) to moderate (Temperate) to cold (Frigid near the Poles).' },
            { q: 'Centuries before Greenwich (1884), ancient India’s prime meridian (madhya rekhā) passed through which city?', options: ['Varanasi', 'Ujjayinī (Ujjain)', 'Pataliputra', 'Kanyakumari'], correct: 1, explanation: 'Astronomers including Varāhamihira used Ujjayinī’s madhya rekhā as India’s prime meridian.' },
            { q: 'Why are 180° E and 180° W written simply as 180°?', options: ['Because 180° is omitted from globes', 'Both reach the exact same opposite meridian', 'It runs along the Equator', 'It marks Greenwich'], correct: 1, explanation: 'Counting 180° east and 180° west from 0° meets at the exact same line on the opposite side of Earth.' },
            { q: 'Every 15° of longitude corresponds to what difference in local solar time?', options: ['15 minutes', '30 minutes', '1 hour', '4 hours'], correct: 2, explanation: 'Earth turns 360° in 24 hours, which equals 15° per hour (or 4 minutes per 1°).' },
            { q: 'Why do Tinsukia (Assam) and Porbandar (Gujarat) differ by ~2 hours in local sun time despite sharing IST?', options: ['Their latitudes differ by 30°', 'Their longitudes differ by about 30°, and 30° ÷ 15°/hr = 2 hours', 'Assam uses a different calendar', 'Gujarat sits in the Southern Hemisphere'], correct: 1, explanation: 'A 30° longitude separation creates a 2-hour local sunset difference even though both clocks follow IST.' },
            { q: 'What happens to your calendar date when you cross the International Date Line travelling eastward?', options: ['You add one day (Sunday → Monday)', 'You subtract one day (Monday → Sunday)', 'Time goes back 5 hours 30 minutes', 'Only minutes change'], correct: 1, explanation: 'Crossing ~180° longitude eastward moves from +12 to –12, subtracting one calendar day.' }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Oceans and Continents',
          summary: 'Understanding Earth’s water–land distribution (approx. 71% water and 29% land), the five interconnected oceans, seven continents and Eurasian landmass, islands including Lakshadweep and Andaman & Nicobar, marine biodiversity, tsunamis, and ocean conservation.',
          formulas: [
            'Earth’s Surface: ~71% Water (nearly three-fourths) & ~29% Land (just over one-fourth)',
            '5 Interconnected Oceans (Largest → Smallest): Pacific, Atlantic, Indian, Southern (Antarctic), Arctic',
            '7 Continents: Asia, Africa, North America, South America, Antarctica, Europe, Australia',
            'World Oceans Day: June 8 (Oceans produce >50% of Earth’s oxygen — "Planet’s Lungs")'
          ],
          notes: {
            openingQuote: {
              text: '“The ocean is everything. It covers seven-tenths of the terrestrial globe. Its breath is pure and healthy. ... The ocean is the vast reservoir of Nature.”',
              source: 'Jules Verne (1870) — NCERT Class 6 Chapter 2'
            },
            sections: [
              {
                title: '1. The Blue Planet & Water–Land Distribution',
                intro: 'Seen from space, Earth glows mostly blue because **nearly three-fourths (~71%)** of its surface is covered by water, while brown landmasses cover just **over one-fourth (~29%)**. Early astronauts affectionately named Earth the **Blue Planet**.',
                image: {
                  src: '/images/notes/c6-ss-ch2-earth-space.jpg',
                  alt: 'Earth seen from space centred on the Indian Ocean showing Africa, India, Asia, Australia, and Antarctica',
                  caption: 'Fig 1: Lunar Reconnaissance Orbiter view of Earth centred on the Indian Ocean.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch2-navy-emblem.jpg', alt: 'Emblem of the Indian Navy inscribed with Sam noh Varunah', caption: 'Indian Navy motto “Śham no Varuṇah” invokes Varuṇa, Vedic deity of oceans and water.' },
                  { src: '/images/notes/c6-ss-ch2-poles-map.jpg', alt: 'Earth viewed from above the North Pole and South Pole', caption: 'Polar views: The Northern Hemisphere has more land; the Southern Hemisphere holds more water.' }
                ],
                definition: {
                  term: 'Ocean & Continent',
                  text: 'An **ocean** is one of the largest interconnected bodies of salty water on Earth. A **continent** is a very large, continuous expanse of landmass.'
                },
                dontMiss: {
                  label: "Don't Miss Out — Why Salty Seawater Still Leaves Us Thirsty",
                  text: 'Although oceans hold almost all water on Earth, seawater is **salty and unfit to drink**. **Freshwater** makes up only a tiny fraction of global water — stored in **glaciers, rivers, lakes, the atmosphere, and groundwater**.'
                },
                subsections: [
                  {
                    heading: 'Unequal Hemispheres',
                    points: [
                      '**Northern Hemisphere:** Holds a **larger share of Earth’s land** than the Southern Hemisphere.',
                      '**Southern Hemisphere:** Dominated overwhelmingly by vast oceans and water.',
                      '**Smaller Water Extensions:** Oceans branch near coasts into smaller formations named **seas, bays, and gulfs** (e.g., **Arabian Sea** west of India, **Bay of Bengal** east of India).'
                    ]
                  }
                ]
              },
              {
                title: '2. The Five Interconnected Oceans & Marine Life',
                intro: 'Although geographers name five oceans on maps, there are **no natural fences between them** — seawater circulates continuously worldwide, carrying heat, nutrients, and diverse **marine flora** (algae, seaweeds) and **marine fauna** (fish, dolphins, whales, corals).',
                subsections: [
                  {
                    heading: 'Five Oceans Ranked by Size & Hemisphere',
                    table: {
                      headers: ['Rank', 'Ocean', 'Hemisphere(s)', 'Key Feature'],
                      rows: [
                        ['1 (Largest)', 'Pacific Ocean', 'Northern & Southern', 'Largest & deepest ocean; borders Asia, Australia & Americas'],
                        ['2', 'Atlantic Ocean', 'Northern & Southern', 'Separates Americas from Europe & Africa'],
                        ['3', 'Indian Ocean', 'Mostly Southern (reaches North)', 'Bounded by Asia (N), Africa (W), Australia (E); includes Arabian Sea & Bay of Bengal'],
                        ['4', 'Southern (Antarctic) Ocean', 'Southern only', 'Surrounds icy Antarctica'],
                        ['5 (Smallest)', 'Arctic Ocean', 'Northern only', 'Surrounds the North Pole; smallest ocean']
                      ]
                    }
                  },
                  {
                    heading: 'Monsoons, Cyclones & Tsunamis',
                    points: [
                      '**Rainfall & Water Cycle:** Clouds formed over oceans drive **monsoon rains** across India; without oceans Earth would be a dry desert.',
                      '**Cyclones:** Violent ocean storms with extreme winds and heavy coastal rainfall.',
                      '**Tsunamis:** Giant, fast ocean waves triggered by **underwater earthquakes or volcanic eruptions** (like the **26 December 2004 Indian Ocean tsunami** caused by a quake in Indonesia that killed over **two lakh people** and hit **Andaman & Nicobar, Tamil Nadu, and Kerala**).',
                      '**Disaster Management:** Countries collaborate via early-warning networks such as the **Indian Ocean Tsunami Warning System** and India’s **NDMA (National Disaster Management Authority)**.'
                    ]
                  }
                ],
                marginTerms: [
                  { term: 'Marine', meaning: 'Related to or living in the oceans and seas.' },
                  { term: 'Flora & Fauna', meaning: 'Plant life (flora) and animal life (fauna) of a region or habitat.' }
                ]
              },
              {
                title: '3. The Seven Continents & Islands',
                intro: 'Depending on whether joined landmasses are grouped together, continents can be counted from **four up to seven**. In standard practice worldwide, we recognise **seven continents**.',
                image: {
                  src: '/images/notes/c6-ss-ch2-continents.jpg',
                  alt: 'Relative size grid showing the seven continents: Asia, Africa, North America, South America, Antarctica, Europe, Australia',
                  caption: 'Fig 2: Comparing continent sizes — Asia is the largest and Australia the smallest.'
                },
                subsections: [
                  {
                    heading: 'How Continents Are Counted (4 to 7)',
                    points: [
                      '**7 Continents (Widely Used):** **Asia, Africa, North America, South America, Antarctica, Europe, Australia**.',
                      '**Why Eurasia?** **Europe and Asia** form a single continuous landmass separated mainly by historical and cultural traditions, so geologists often combine them as **Eurasia** (making 6 continents).',
                      '**Olympic Five Rings:** Symbolise the **five inhabited continents** — Africa, America, Asia, Australia, and Europe.'
                    ]
                  },
                  {
                    heading: 'Islands & India’s Antarctic Research',
                    points: [
                      '**What Is an Island?** A smaller piece of land surrounded by water on all sides. **Greenland** is the **world’s largest island** (equal in area to India’s 10 largest states combined!).',
                      '**India’s 1,300+ Islands:** Led by two major island groups — **Andaman and Nicobar Islands** (Bay of Bengal) and **Lakshadweep Islands** (Arabian Sea).',
                      '**Indian Antarctica Programme (since 1981):** India built its first research station **Dakshin Gangotri** in **1983** (followed by two more bases) to study climate history; scientists even maintain a library and a post office there!'
                    ]
                  }
                ],
                dontMiss: {
                  label: "Don't Miss Out — World Oceans Day (June 8) & Protecting Our Seas",
                  text: 'Oceans produce **more than half of Earth’s oxygen** (mainly through tiny marine plants like algae), earning them the title **“the planet’s lungs”**. Every year humans dump **millions of tonnes of plastic** and overfish marine species—protecting oceans is a shared global duty.'
                },
                reviseBox: {
                  question: 'Quick Check: Rank the continents from smallest to largest.',
                  answer: '**Australia (smallest) < Europe < Antarctica < South America < North America < Africa < Asia (largest)**.'
                }
              }
            ],
            comparisonTable: {
              title: 'Ways of Counting Continents vs The Five Oceans',
              headers: ['Count Method', 'Continent Grouping Used'],
              rows: [
                ['Seven Continents (Most Common)', 'Africa, Antarctica, Asia, Australia, Europe, North America, South America'],
                ['Six Continents', 'Africa, Antarctica, Australia, Eurasia, North America, South America'],
                ['Five Continents', 'Africa, America, Antarctica, Australia, Eurasia (also 5 Olympic inhabited continents)'],
                ['Four Continents', 'Africa-Eurasia, America, Antarctica, Australia']
              ]
            },
            glossary: [
              { term: 'Continent', meaning: 'A very large, continuous expanse of landmass on Earth.' },
              { term: 'Island', meaning: 'A smaller landmass completely surrounded by water on all sides.' },
              { term: 'Tsunami', meaning: 'A giant, destructive ocean wave caused by an undersea earthquake or volcanic eruption.' },
              { term: 'Groundwater', meaning: 'Freshwater stored underground beneath soil and rock layers.' },
              { term: 'Eurasia', meaning: 'The combined continuous landmass of Europe and Asia.' },
              { term: 'Overfishing', meaning: 'Catching fish faster than marine populations can naturally recover.' }
            ],
            takeaways: [
              'Roughly **71% of Earth is water** (Blue Planet) and **29% is land**; the Northern Hemisphere has more land while the Southern Hemisphere has more ocean.',
              'The five interconnected oceans from largest to smallest are **Pacific, Atlantic, Indian, Southern, Arctic**.',
              'The seven standard continents from largest to smallest are **Asia, Africa, North America, South America, Antarctica, Europe, Australia**; **Greenland** is the largest island.',
              'Oceans bring **monsoon rain**, produce **over half of Earth’s oxygen**, and need urgent protection from **plastic pollution** and **overfishing**.'
            ]
          },
          questions: [
            {
              id: 'c6-ss-2-bq1',
              exercise: 'The Big Questions • Q1',
              question: 'What are oceans and continents? What are their names and their distribution?',
              concept: 'Earth’s surface divides into five connected saltwater basins and seven major landmasses distributed unevenly across hemispheres.',
              steps: [
                { title: 'Oceans & Names', text: 'Oceans are the largest interconnected bodies of salty water (~71% of Earth’s surface). From largest to smallest: Pacific Ocean, Atlantic Ocean, Indian Ocean, Southern (Antarctic) Ocean, and Arctic Ocean.' },
                { title: 'Continents & Distribution', text: 'Continents are large continuous landmasses (~29% of Earth). Widely counted as seven: Asia, Africa, North America, South America, Antarctica, Europe, and Australia. The Northern Hemisphere contains more land, while the Southern Hemisphere contains more ocean.' }
              ],
              answer: 'Oceans are Earth’s vast interconnected saltwater bodies (Pacific, Atlantic, Indian, Southern, Arctic) and continents are huge continuous landmasses (Asia, Africa, North America, South America, Antarctica, Europe, Australia); more land lies in the Northern Hemisphere and more water in the Southern Hemisphere.'
            },
            {
              id: 'c6-ss-2-bq2',
              exercise: 'The Big Questions • Q2',
              question: 'In what ways do oceans and continents impact life on Earth, including human life?',
              concept: 'Water cycles, oxygen generation, food webs, trade routes, and coastal cultures all depend on oceans and land.',
              steps: [
                { title: 'Climate, Oxygen & Rainfall', text: 'Oceans absorb heat to regulate climate, evaporate water to bring rainfall (such as India’s vital summer monsoon), and generate over half of Earth’s oxygen via marine plants.' },
                { title: 'Human History, Food & Disasters', text: 'Oceans support fishing, trade, migration, and rich coastal cultures, though they can also trigger storms (cyclones) and tsunamis. Continents provide soil, freshwater rivers, forests, minerals, and settlements.' }
              ],
              answer: 'Oceans drive rainfall and monsoons, produce over 50% of Earth’s oxygen, support trade and fishing, and influence coastal cultures (while occasionally causing cyclones and tsunamis); continents sustain terrestrial ecosystems, farming, and human civilisations.'
            },
            {
              id: 'c6-ss-2-ex1',
              exercise: "Let's Explore & Think About It (Pages 29, 31, 32, 36) • Polar Maps, Water Crisis & Hemispheres",
              question: 'Answer the chapter exploration questions: (a) What are the circular and radiating lines on the polar maps (Fig. 2.2), and are oceans separate? (b) Why is there a "water crisis" despite so much water? (c) Which hemispheres hold the five oceans, and which continent pairs are larger?',
              concept: 'Integrating Chapter 1 coordinates with global water distribution clarifies freshwater scarcity.',
              steps: [
                { title: '(a) Polar Map Lines & Ocean Connection', text: 'The circular lines around each pole are parallels of latitude; the radiating straight lines are meridians of longitude. No—all five oceans are physically connected and seawater flows continuously across them.' },
                { title: '(b) Why Water Scarcity Exists', text: 'Over 97% of Earth’s water is salty ocean water unfit for drinking or most farming. Only a tiny fraction is accessible freshwater in rivers, lakes, glaciers, and groundwater—much of it unevenly distributed or polluted.' },
                { title: '(c) Oceans by Hemisphere & Continent Sizes', text: 'Northern Hemisphere only: Arctic Ocean. Southern Hemisphere only: Southern Ocean. Both Hemispheres: Pacific, Atlantic, and Indian (mostly Southern, extending north to Asia). Size comparison: North America > South America; Africa > North America; Antarctica > Australia.' }
              ],
              answer: '(a) Circular lines = parallels of latitude; radiating lines = meridians of longitude; all oceans are interconnected. (b) Most water is salty seawater; usable freshwater is scarce. (c) Arctic is only North, Southern only South, Pacific/Atlantic/Indian span both; N. America > S. America, Africa > N. America, Antarctica > Australia.'
            },
            {
              id: 'c6-ss-2-q1',
              exercise: 'Questions, Activities & Projects (Page 39) • Q1',
              question: 'Explain the following terms: (a) Continent, (b) Ocean, (c) Island.',
              concept: 'Precise geographical definitions distinguish landforms and water bodies by scale and enclosure.',
              steps: [
                { title: '(a) Continent', text: 'A very large, continuous expanse of land on the Earth’s surface (such as Asia, Africa, or Australia).' },
                { title: '(b) Ocean', text: 'The largest type of interconnected saltwater body on Earth, covering almost three-fourths of the planet’s surface alongside seas and bays.' },
                { title: '(c) Island', text: 'A smaller piece of land surrounded by water on all sides (for example, Greenland, Sri Lanka, or India’s Lakshadweep and Andaman & Nicobar Islands).' }
              ],
              answer: '(a) Continent: a massive continuous landmass; (b) Ocean: a vast interconnected body of salty water; (c) Island: a smaller landmass surrounded completely by water.'
            },
            {
              id: 'c6-ss-2-q2',
              exercise: 'Questions, Activities & Projects (Page 39) • Q2 & Q3',
              question: 'Map Work Guide: List the continents and oceans in geographical order so you can draw and label them cleanly on a blank world outline map.',
              concept: 'Visualising relative positions from west to east helps students reproduce world maps accurately from memory.',
              steps: [
                { title: 'Seven Continents (West to East)', text: 'North America (top-left), South America (bottom-left), Europe (top-centre) joined to Asia (top-right, with India pointing south), Africa (centre-south below Europe), Australia (bottom-right), and Antarctica (white icy belt along the bottom).' },
                { title: 'Five Oceans', text: 'Arctic Ocean at the far top; Pacific Ocean on both outer left and right edges (since Earth is round); Atlantic Ocean between Americas and Europe/Africa; Indian Ocean below Asia between Africa and Australia; Southern Ocean circling Antarctica.' }
              ],
              answer: 'Draw the Americas on the west, Africa/Europe in the centre, Asia and Australia on the east, and Antarctica at the south; label Arctic (north), Atlantic (middle), Indian (south of Asia), Pacific (far west/east), and Southern Ocean (south).'
            },
            {
              id: 'c6-ss-2-q4',
              exercise: 'Questions, Activities & Projects (Page 40) • Q4 Crossword',
              question: 'Solve the "Oceans and Continents" crossword (Across 1, 3, 6, 8, 10 and Down 2, 4, 5, 7, 9).',
              concept: 'Check ocean, continent, hazard, and pollution vocabulary from Chapter 2.',
              steps: [
                { title: 'Across Answers', text: '1. OXYGEN (abundantly produced by oceans — 6 letters) • 3. CONTINENT (large landmass — 9 letters) • 6. ASIA (large continent India belongs to — 4 letters) • 8. PLASTIC (major ocean pollutant — 7 letters) • 10. ANTARCTICA (coldest continent — 10 letters).' },
                { title: 'Down Answers', text: '2. GREENLAND (largest island on Earth — 9 letters) • 4. TSUNAMI (huge destructive wave — 7 letters) • 5. AUSTRALIA (smallest continent — 9 letters) • 7. PACIFIC (largest water body — 7 letters) • 9. ISLAND (landmass surrounded by sea — 6 letters).' }
              ],
              answer: 'Across: 1 OXYGEN, 3 CONTINENT, 6 ASIA, 8 PLASTIC, 10 ANTARCTICA. Down: 2 GREENLAND, 4 TSUNAMI, 5 AUSTRALIA, 7 PACIFIC, 9 ISLAND.'
            }
          ],
          quiz: [
            { q: 'Approximately what share of the Earth’s surface is covered by water?', options: ['29%', '50%', 'Almost 71% (nearly three-fourths)', '90%'], correct: 2, explanation: 'Nearly three-fourths (~71%) of Earth’s surface is water, giving it the nickname "Blue Planet".' },
            { q: 'Which Vedic deity is invoked in the Indian Navy motto “Śham no Varuṇah”?', options: ['Indra', 'Agni', 'Varuṇa', 'Sūrya'], correct: 2, explanation: 'Varuṇa is the Vedic deity associated with oceans, water, and the sky.' },
            { q: 'Which hemisphere contains a larger share of the Earth’s total land area?', options: ['Northern Hemisphere', 'Southern Hemisphere', 'Both have identical land', 'Only the Antarctic circle'], correct: 0, explanation: 'The Northern Hemisphere holds most of Earth’s continents, while the Southern Hemisphere is mostly ocean.' },
            { q: 'What is the correct descending order of oceans from largest to smallest?', options: ['Atlantic, Pacific, Indian, Arctic, Southern', 'Pacific, Atlantic, Indian, Southern, Arctic', 'Pacific, Indian, Atlantic, Arctic, Southern', 'Indian, Pacific, Atlantic, Southern, Arctic'], correct: 1, explanation: 'Pacific is 1st, Atlantic 2nd, Indian 3rd, Southern 4th, and Arctic 5th (smallest).' },
            { q: 'Why do geologists sometimes call Europe and Asia "Eurasia"?', options: ['They share the exact same language', 'They form a single continuous landmass', 'Both lie entirely in the Southern Hemisphere', 'They are separated by the Pacific Ocean'], correct: 1, explanation: 'Europe and Asia are physically joined as one landmass, separated mainly for historical and cultural reasons.' },
            { q: 'What do the five interlocking Olympic rings represent?', options: ['Five largest oceans', 'Five inhabited continents', 'Five oldest capitals', 'Five tectonic plates'], correct: 1, explanation: 'The five rings represent Africa, America, Asia, Australia, and Europe.' },
            { q: 'Which is India’s first scientific research base established in Antarctica in 1983?', options: ['Maitri', 'Bharati', 'Dakshin Gangotri', 'Himadri'], correct: 2, explanation: 'India established Dakshin Gangotri in 1983 under the Indian Antarctica Programme.' },
            { q: 'Why are the oceans called "the planet’s lungs"?', options: ['They cause hurricanes', 'Ocean flora like algae produce more than half of the world’s oxygen', 'They hold all freshwater glaciers', 'Fish breathe air directly'], correct: 1, explanation: 'More than half of Earth’s oxygen comes from marine plants (algae and seaweeds).' },
            { q: 'On which date is World Oceans Day observed by the United Nations?', options: ['April 22', 'June 5', 'June 8', 'December 26'], correct: 2, explanation: 'The United Nations designates June 8 as World Oceans Day.' },
            { q: 'Which natural disaster occurs when an undersea earthquake or volcanic eruption displaces massive seawater?', options: ['Drought', 'Tsunami', 'Avalanche', 'Dust storm'], correct: 1, explanation: 'Submarine earthquakes or eruptions trigger giant, destructive tsunami waves (such as in December 2004).' }
          ]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Landforms and Life',
          summary: 'Understanding how mountains, plateaus, plains, and deserts shape ecosystems, livelihoods, settlement density, culture, and environmental challenges—featuring Indian and global examples plus the five tiṇais of ancient Tamil Sangam poetry.',
          formulas: [
            '3 Major Landforms: Mountains (steep slopes & peaks), Plateaus (flat-topped uplands), Plains (fertile flatlands < 300 m)',
            'Young vs Old Mountains: Himalayas (tall, sharp, still rising) vs Aravallis (old, eroded, rounded)',
            'Ganga Plain: ~40 crore people (>1/4th of India’s population) | Tibetan Plateau ("Roof of the World"): ~4,500 m avg altitude',
            'Tamil Sangam Five Tiṇais: Kuriñji (mountains), Mullai (forests/grasslands), Marudam (plains), Neydal (coasts), Pālai (arid)'
          ],
          notes: {
            openingQuote: {
              text: '“Free from the burden of human beings, may the Earth with many heights, slopes and great plains, bearing plants endowed with varied powers, spread out for us and show us her riches! … The Earth is my mother and I am her child.”',
              source: 'Atharva Veda, Bhūmi Sūkta (‘Hymn to the Earth’) — NCERT Class 6 Chapter 3'
            },
            sections: [
              {
                title: '1. Mountains: Earth’s Towering Highlands',
                intro: 'Landforms take shape over millions of years and divide broadly into **mountains, plateaus, and plains**. Travelling from Chhota Nagpur (Jharkhand) to Prayagraj (UP) and Almora (Uttarakhand) crosses all three!',
                image: {
                  src: '/images/notes/c6-ss-ch3-mountains.jpg',
                  alt: 'Dramatic mountain peaks and rugged terrain',
                  caption: 'Fig 1: Young mountains like the Himalayas and Andes feature sharp snow-capped peaks.'
                },
                definition: {
                  term: 'Mountain vs Hill',
                  text: 'A **mountain** rises far above surrounding land with a broad base, steep slopes, and narrow summit. **Hills** have lower height, gentler slopes, and rounded tops.'
                },
                marginTerms: [
                  { term: 'Altitude', meaning: 'Height of an object above mean sea level.' },
                  { term: 'Precipitation', meaning: 'Atmospheric water falling to the ground as rain, snow, or hail.' },
                  { term: 'Montane Forest', meaning: 'Mountain forest dominated by tall, cone-shaped conifers (pine, fir, spruce, deodar).' }
                ],
                subsections: [
                  {
                    heading: 'Famous Mountain Peaks & Ranges',
                    table: {
                      headers: ['Mountain / Range', 'Region', 'Highlight'],
                      rows: [
                        ['Mount Everest (8,848 m)', 'Himalayas (Nepal–Tibet)', 'World’s highest peak; called Chomolungma (Tibetan) & Sagarmatha (Nepali)'],
                        ['Mount Kanchenjunga', 'Himalayas (Nepal–Sikkim)', 'Second-highest peak of the Himalayan range'],
                        ['Mount Aconcagua', 'Andes (South America)', 'Highest peak of the Andes range'],
                        ['Mount Kilimanjaro', 'Eastern Africa', 'Isolated volcanic mountain (not in a range)'],
                        ['Mont Blanc', 'Alps (Western Europe)', 'Highest mountain of the Alps'],
                        ['Anamudi (Anai Peak)', 'Kerala (Western Ghats)', 'Highest mountain in south India'],
                        ['Aravalli Range', 'Northwestern India', 'Ancient mountains rounded down by erosion']
                      ]
                    }
                  },
                  {
                    heading: 'Life, Culture & Challenges in the Mountains',
                    points: [
                      '**Ganga & Himalayan Flora/Fauna:** Montane conifers give way at high altitudes to **moss and lichen**; wildlife includes **snow leopard, yak, ibex, Himalayan tahr, golden eagle, and black bear**. The **2,500 km Ganga** (fed by Himalayan tributaries like **Yamuna** & **Ghagara**, plus **Son** from the Vindhyas) begins here.',
                      '**Terrace Farming & Herding:** Farmers carve flat steps onto steep slopes (**terrace farming**), while herding and **tourism/pilgrimages** (e.g., sacred **Mount Kailash**) provide income.',
                      '**Trailblazers:** **Bachendri Pal** (first Indian woman to climb Everest in **1984**) and **Arunima Sinha** (conquered Everest in **2013** and the highest peaks of all continents despite losing a leg).',
                      '**Hazards:** **Avalanches, landslides, cloudbursts, flash floods, heavy snowfall,** and strain from **uncontrolled tourism**.'
                    ],
                    quote: {
                      style: 'scroll',
                      text: '“In the north rises Himālaya, the Lord of mountains, like a living god, who measures the Earth and stretches from the western to the eastern oceans…”',
                      source: 'Kālidāsa’s Kumārasambhava (over 1,500 years ago)'
                    }
                  }
                ]
              },
              {
                title: '2. Plateaus: Mineral-Rich Tablelands',
                intro: 'A **plateau** rises abruptly above surrounding country on one or more sides and has a relatively **flat top**. Plateaus vary from a few hundred to several thousand metres high.',
                image: {
                  src: '/images/notes/c6-ss-ch3-plateau-waterfall.jpg',
                  alt: 'Nohkalikai Falls plunging 340 metres off the Cherrapunji Plateau in Meghalaya',
                  caption: 'Fig 2: Steep plateau edges host spectacular waterfalls such as Meghalaya’s 340 m Nohkalikai Falls.'
                },
                subsections: [
                  {
                    heading: 'Key Features of Plateaus',
                    points: [
                      '**Tibetan Plateau (“Roof of the World”):** Largest and highest plateau (~**4,500 m** average altitude; ~2,500 km east–west).',
                      '**Deccan Plateau:** Ancient volcanic plateau in central and south India with fertile **black lava soil** good for cotton.',
                      '**Storehouses of Minerals:** Mining thrives here — **Chhota Nagpur Plateau** holds huge reserves of **iron, coal, and manganese**, while the **East African Plateau** is famous for **gold and diamonds**.',
                      '**Famous Waterfalls:** **Victoria Falls** (Zambezi, Africa), **Hundru Falls** (Subarnarekha, Chhota Nagpur), **Jog Falls** (Sharavati, Western Ghats), and **Nohkalikai Falls** (340 m, Meghalaya).'
                    ]
                  }
                ]
              },
              {
                title: '3. Plains, Deserts & Cultural Tiṇais',
                intro: 'Plains are wide flat or gently undulating lowlands usually **below 300 m elevation**. Floodplains enriched by river **sediments** (sand and silt) have cradled great civilisations for millennia.',
                image: {
                  src: '/images/notes/c6-ss-ch3-ganga-plain.jpg',
                  alt: 'Satellite view of northern India showing the green fertile Ganga plain south of snow-clad Himalayas',
                  caption: 'Fig 3: Over 40 crore people live across India’s green Ganga plain below the white Himalayan snowbelt.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch3-river-life.jpg', alt: 'River transportation boats along the calm Ganga plain', caption: 'Gentle slopes allow river navigation, fishing, and irrigation.' }
                ],
                subsections: [
                  {
                    heading: 'Life & Challenges in the Ganga Plains',
                    points: [
                      '**Dense Settlement & Crops:** About **40 crore people** (more than one-fourth of India) live in the Ganga plain growing food crops (**rice, wheat, maize, barley, millets**) and fibre crops (**cotton, jute, hemp**).',
                      '**Pressures:** Shift from rainfed farming to heavy canal/groundwater irrigation has caused **groundwater depletion**, alongside **high population** and **river pollution**.',
                      '**Sacred Confluences:** River sources and **confluences** (meeting points of two or more rivers) host festivals and pilgrimages across India.'
                    ]
                  },
                  {
                    heading: 'Deserts & Resilience',
                    points: [
                      '**Hot & Cold Deserts:** Arid regions with scarce rainfall — hot deserts like the **Sahara** (Africa) and **Thar** (NW India), and cold deserts like the **Gobi** (Asia) or **Antarctica**.',
                      '**Human Resilience:** Thar communities preserve rich folk songs and legends tailored to desert life.'
                    ]
                  },
                  {
                    heading: 'Five Tiṇais of Ancient Tamil Sangam Poetry',
                    table: {
                      headers: ['Tiṇai', 'Landscape', 'Main Occupation'],
                      rows: [
                        ['Kuriñji', 'Mountainous regions', 'Hunting and gathering'],
                        ['Mullai', 'Grasslands and forests', 'Cattle rearing'],
                        ['Marudam', 'Fertile agricultural plains', 'Farming'],
                        ['Neydal', 'Coastal regions', 'Fishing and seafaring'],
                        ['Pālai', 'Arid, desert-like regions', 'Journeying and fighting']
                      ]
                    }
                  }
                ]
              }
            ],
            comparisonTable: {
              title: 'Comparing Mountains, Plateaus, and Plains',
              headers: ['Feature', 'Mountains', 'Plateaus', 'Plains'],
              rows: [
                ['Elevation & Shape', 'High altitude, steep slopes, narrow summit', 'Elevated tableland with flat top & steep sides', 'Flat or gently undulating (< 300 m above sea level)'],
                ['Soil & Crops', 'Thin soil; terrace farming on cut steps', 'Often rocky (black soil in lava plateaus)', 'Very fertile river silt (rice, wheat, cotton, jute)'],
                ['Main Occupations', 'Herding, terrace farming, tourism, forestry', 'Mining (coal, iron, gold) & limited farming', 'Intensive farming, river fishing, trade, industry'],
                ['Indian Examples', 'Himalayas (Everest, Kanchenjunga), Aravallis, Anamudi', 'Deccan Plateau, Chhota Nagpur Plateau, Meghalaya', 'Ganga–Brahmaputra (Northern) Plains']
              ]
            },
            glossary: [
              { term: 'Confluence', meaning: 'The meeting point of two or more rivers.' },
              { term: 'Terrace Farming', meaning: 'Cutting step-like flat fields into steep mountain slopes to conserve soil and water.' },
              { term: 'Avalanche', meaning: 'Sudden mass slide of snow, ice, and rock down a mountainside.' },
              { term: 'Cloudburst', meaning: 'A sudden, intensely heavy local rainstorm often triggering flash floods.' },
              { term: 'Resilience', meaning: 'Capacity to endure, adapt to, and overcome environmental hardships.' },
              { term: 'Montane Forest', meaning: 'Mountain vegetation dominated by coniferous trees like pine, spruce, fir, and deodar.' }
            ],
            takeaways: [
              'Earth’s surface has three primary landforms — **mountains**, **plateaus**, and **plains** — alongside **deserts** and coastal zones.',
              '**Mountains** feed great rivers and host terrace farms & sacred peaks, yet face **landslides, avalanches, and cloudbursts**.',
              '**Plateaus** (e.g., Tibet, Deccan, Chhota Nagpur) are **storehouses of minerals** and dramatic waterfalls.',
              '**Plains** formed from river sediments hold the densest populations (40 crore in the Ganga plain), now facing **groundwater depletion and pollution**.'
            ]
          },
          questions: [
            {
              id: 'c6-ss-3-bq1',
              exercise: 'The Big Questions • Q1 & Q2',
              question: 'What are the major types of landforms, and what opportunities and challenges does each pose for life and culture?',
              concept: 'Landforms shape climate, farming, mineral wealth, transport routes, and sacred cultural traditions.',
              steps: [
                { title: 'Mountains', text: 'High terrain with steep slopes (e.g., Himalayas). Opportunities: rivers, timber, herding, pilgrimage, tourism. Challenges: landslides, avalanches, flash floods, thin soils, hard transport.' },
                { title: 'Plateaus', text: 'Elevated flat tablelands (e.g., Deccan, Chhota Nagpur). Opportunities: rich minerals (iron, coal, gold), hydro waterfalls, black lava soil for cotton. Challenges: rocky terrain and harsher farming in non-lava tracts.' },
                { title: 'Plains', text: 'Fertile lowlands below 300 m (e.g., Ganga Plain). Opportunities: abundant crops, river navigation, dense towns. Challenges: overcrowding, river pollution, and groundwater depletion.' }
              ],
              answer: 'Mountains offer rivers, herding, and tourism amid landslides/snow hazards; plateaus act as mineral storehouses and waterfall sites; plains give fertile soil and easy transport while facing crowding and groundwater depletion.'
            },
            {
              id: 'c6-ss-3-ex1',
              exercise: "Let's Explore & Poem Activity (Pages 46, 50 & 54) • Kālidāsa's Himalayas & Ganga Satellite View",
              question: 'Answer these textbook exploration questions: (a) In Kālidāsa’s Kumārasambhava, what are the "western to eastern oceans" and why is Gangā mentioned? (b) On the satellite image (Fig. 3.9), what do the green, white, and brown areas represent?',
              concept: 'Interpreting literary geography and satellite colour patterns connects culture with physical landforms.',
              steps: [
                { title: '(a) Kālidāsa’s Himalayas', text: 'The "western and eastern oceans" refer to the Arabian Sea and the Bay of Bengal (bounding India’s coasts, while the Himalayas span its northern frontier). Gangā is honoured because the sacred river originates from Himalayan snowmelt and nourishes the plains below.' },
                { title: '(b) Ganga Plain Satellite View (Fig. 3.9)', text: 'The fertile green stretch is the Ganga plain; the bright white snowbelt at the top represents the high snow-capped Himalayas; the brown area at the bottom left represents drier arid/semi-arid desert and plateau uplands.' }
              ],
              answer: '(a) Western/eastern oceans = Arabian Sea & Bay of Bengal; Gangā rises in the Himalayas. (b) Green = fertile Ganga plain; White = snow-covered Himalayas; Brown = drier arid/plateau land.'
            },
            {
              id: 'c6-ss-3-q1',
              exercise: 'Questions, Activities & Projects (Page 58) • Q1',
              question: 'In what type of landform is your town / village / city located? Which features mentioned in this chapter do you see around you?',
              concept: 'Relate local ground slope, soil, crops, and transport to mountain, plateau, plain, or desert characteristics.',
              steps: [
                { title: 'How to Answer for Your Region', text: 'Plains: Flat horizon, fertile soil farming (wheat/rice), dense roads, railways, and canals. Plateaus: Elevated rocky ground, mining or waterfalls nearby, hard terrain. Mountains: Steep slopes, valleys, terrace farming, pines/conifers, sloped-roof houses. Deserts: Sandy dry soil, thorny vegetation, low rain.' }
              ],
              answer: 'Identify your settlement’s landform (e.g., Ganga Plain / Deccan Plateau / Himalayan Mountain / Thar Desert) and list matching visible features such as flat fertile farmland, terraced fields, rocky tablelands, or sand dunes.'
            },
            {
              id: 'c6-ss-3-q2',
              exercise: 'Questions, Activities & Projects (Page 58) • Q2',
              question: 'Let us go back to our initial trip from Chhota Nagpur to Prayagraj and Almora. Describe the three landforms you came across on the way.',
              concept: 'Moving northward across eastern/northern India naturally traverses Plateau → Plain → Mountain.',
              steps: [
                { title: '1. Chhota Nagpur (Jharkhand) — Plateau', text: 'An ancient, mineral-rich elevated tableland (coal, iron, manganese) with rocky hills, forests, and waterfalls like Hundru Falls.' },
                { title: '2. Prayagraj (Uttar Pradesh) — Plain', text: 'Located in the flat, fertile Ganga Plain at the sacred confluence (Sangam) of the Ganga and Yamuna, supporting dense population and farming.' },
                { title: '3. Almora (Uttarakhand) — Mountains', text: 'A cool Himalayan mountain region with steep slopes, pine/deodar forests, terraced fields, and views of snow-capped peaks.' }
              ],
              answer: 'The journey passes from a mineral-rich Plateau (Chhota Nagpur) across the fertile Ganga Plain (Prayagraj) up into the Himalayan Mountains (Almora).'
            },
            {
              id: 'c6-ss-3-q3',
              exercise: 'Questions, Activities & Projects (Page 58) • Q3',
              question: 'List a few famous pilgrimage spots in India along with the landforms in which they are found.',
              concept: 'Indian spiritual traditions venerate mountain peaks, river confluences, plateaus, and coasts alike.',
              steps: [
                { title: 'Mountains', text: 'Badrinath, Kedarnath, Amarnath, Vaishno Devi (Himalayas), and Sabarimala (Western Ghats).' },
                { title: 'Plains & River Confluences', text: 'Prayagraj (Sangam), Varanasi, Haridwar (Ganga Plains), and Amritsar (Punjab Plain).' },
                { title: 'Plateaus & Coasts', text: 'Tirupati (Eastern Ghats/Deccan fringe) and Rameshwaram / Puri (Coastal plains).' }
              ],
              answer: 'Mountains: Badrinath, Kedarnath, Vaishno Devi; Plains: Prayagraj, Varanasi, Haridwar; Plateaus/Hills: Tirupati, Shirdi; Coastal plains: Puri, Rameshwaram.'
            },
            {
              id: 'c6-ss-3-q4',
              exercise: 'Questions, Activities & Projects (Page 58) • True or False',
              question: 'State whether the following 9 statements are True or False.',
              trueFalse: [
                { statement: 'The Himalayas are young mountains with rounded tops.', isTrue: false },
                { statement: 'Plateaus usually rise sharply at least on one side.', isTrue: true },
                { statement: 'Mountains and hills belong to the same type of landform.', isTrue: true },
                { statement: 'Mountains, plateaus and rivers in India have the same types of flora and fauna.', isTrue: false },
                { statement: 'Ganga is a tributary to the Yamuna.', isTrue: false },
                { statement: 'Deserts have unique flora and fauna.', isTrue: true },
                { statement: 'Melting snow feeds rivers.', isTrue: true },
                { statement: 'Sediments from rivers deposited in the plains make the land fertile.', isTrue: true },
                { statement: 'All deserts are hot.', isTrue: false }
              ],
              steps: [
                { title: 'Explanation of Statements', text: '1. False (Himalayas are young mountains with tall, sharp peaks—not rounded like the old Aravallis). 2. True (plateaus rise steeply from surrounding lowlands). 3. True (both are elevated highlands, differing mainly in height and steepness). 4. False (different altitudes and climates support distinct plants and animals). 5. False (Yamuna is a tributary that joins the Ganga). 6. True (adapted to low water/extremes). 7. True (summer snowmelt feeds perennial rivers). 8. True (alluvial sediments create rich soil). 9. False (cold deserts also exist, e.g., Gobi Desert & Antarctica).' }
              ],
              answer: '1. False, 2. True, 3. True, 4. False, 5. False, 6. True, 7. True, 8. True, 9. False.'
            },
            {
              id: 'c6-ss-3-q5',
              exercise: 'Questions, Activities & Projects (Page 58) • Match Pairs',
              question: 'Match the words in pairs correctly from the two given lists.',
              concept: 'Link famous peaks, landforms, rivers, and activities accurately.',
              steps: [
                { title: 'Correct Matched Pairs', text: '1. Mount Everest → climbing  |  2. rafting → river  |  3. camels → desert  |  4. plateau → roof of the world  |  5. Ganga plains → rice fields  |  6. waterway → Ganga  |  7. Mount Kilimanjaro → Africa  |  8. tributary → Yamuna.' }
              ],
              answer: 'Mount Everest–climbing; rafting–river; camels–desert; plateau–roof of the world; Ganga plains–rice fields; waterway–Ganga; Mount Kilimanjaro–Africa; tributary–Yamuna.'
            }
          ],
          quiz: [
            { q: 'From which ancient text does the opening quote “The Earth is my mother and I am her child” come?', options: ['Rigveda', 'Bhūmi Sūkta of Atharva Veda', 'Mahābhārata', 'Kumārasambhava'], correct: 1, explanation: 'The chapter opens with the Bhūmi Sūkta (“Hymn to the Earth”) from the Atharva Veda.' },
            { q: 'Which mountain range is much older and has shorter, rounded peaks shaped by erosion?', options: ['Himalayas', 'Andes', 'Aravalli Range', 'Alps'], correct: 2, explanation: 'The Aravalli Range is far older than the young, sharp-peaked Himalayas.' },
            { q: 'Mount Kilimanjaro in eastern Africa differs from the Himalayas and Andes because it is:', options: ['Submerged underwater', 'An isolated mountain not part of a range', 'A flat-topped plain', 'Located below sea level'], correct: 1, explanation: 'Mount Kilimanjaro stands as an isolated peak rather than part of a long mountain range.' },
            { q: 'Why do Tibetans call Mount Everest "Chomolungma"?', options: ['Meaning "Mother Goddess of the World"', 'Meaning "Roof of India"', 'Meaning "Snowy Plain"', 'Meaning "Highest River"'], correct: 0, explanation: 'Chomolungma means "Mother Goddess of the World" in Tibetan (Sagarmatha in Nepali).' },
            { q: 'Who was the first Indian woman to climb Mount Everest in 1984?', options: ['Arunima Sinha', 'Kalpana Chawla', 'Bachendri Pal', 'Rani Lakshmibai'], correct: 2, explanation: 'Bachendri Pal climbed Everest in 1984 and later guided Arunima Sinha (2013).' },
            { q: 'Which plateau is nicknamed the "Roof of the World" with ~4,500 m average altitude?', options: ['Deccan Plateau', 'Chhota Nagpur Plateau', 'Tibetan Plateau', 'East African Plateau'], correct: 2, explanation: 'The Tibetan Plateau is Earth’s largest and highest plateau (~4,500 m average altitude).' },
            { q: 'Why are volcanic lava plateaus (like the Deccan Plateau) often suitable for farming?', options: ['They receive 20 metres of snow', 'They develop fertile black soil', 'They sit below sea level', 'They contain no rocks'], correct: 1, explanation: 'Volcanic lava breaks down into moisture-retentive rich black soil ideal for crops such as cotton.' },
            { q: 'How high are plains generally above mean sea level?', options: ['Over 3,000 metres', 'Generally not more than 300 metres', 'Exactly 1,500 metres', 'Over 4,500 metres'], correct: 1, explanation: 'Plains are flat or gently undulating lowlands usually under 300 m elevation.' },
            { q: 'Which desert is an example of a COLD desert?', options: ['Thar Desert', 'Sahara Desert', 'Gobi Desert (in Asia)', 'Kalahari Desert'], correct: 2, explanation: 'The Gobi Desert (along with Antarctica) is a cold desert, unlike the hot Sahara and Thar deserts.' },
            { q: 'In ancient Tamil Sangam poetry, which tiṇai refers to fertile agricultural plains?', options: ['Kuriñji', 'Mullai', 'Marudam', 'Neydal'], correct: 2, explanation: 'Marudam refers to fertile farming plains (Kuriñji = mountains, Mullai = forests, Neydal = coasts, Pālai = arid).' }
          ]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Timeline and Sources of History',
          summary: 'Understanding how historians measure time using BCE/CE, decades, centuries, and millennia, using calendars and pañchāngas, cross-checking archaeological, literary, artistic, and oral sources, and tracing early human life from Ice Age hunter-gatherers to settled farming villages.',
          formulas: [
            'BCE (Before Common Era) counts backward before 1 CE; CE (Common Era) counts forward from 1 CE (No Year 0!)',
            'Years between a BCE date and CE date = BCE + CE − 1 (e.g., 560 BCE to 2024 CE = 2,583 years)',
            'Decade = 10 yrs | Century = 100 yrs | Millennium = 1,000 yrs',
            'Last Ice Age: >100,000 to ~12,000 years ago | Modern humans (Homo sapiens): ~300,000 years'
          ],
          notes: {
            openingQuote: {
              text: '“History is an unending dialogue between the present and the past ... between the society of today and the society of yesterday. ... We can fully understand the present only in the light of the past.”',
              source: 'E.H. Carr — NCERT Class 6 Chapter 4'
            },
            sections: [
              {
                title: '1. Earth’s Long Past & Scientists Who Uncover It',
                intro: 'Modern humans (*Homo sapiens*) have walked the Earth for about **300,000 (three lakh) years** — just a brief moment compared to Earth’s **4.54 billion-year** history! Different specialists work together to read clues left beneath the surface.',
                image: {
                  src: '/images/notes/c6-ss-ch4-historians.jpg',
                  alt: 'Geologists, palaeontologists, anthropologists, and archaeologists studying Earth and human remains',
                  caption: 'Fig 1: Geologists, palaeontologists, anthropologists, and archaeologists reconstruct different layers of the past.'
                },
                subsections: [
                  {
                    heading: 'Four Specialists of the Past',
                    table: {
                      headers: ['Specialist', 'What They Study'],
                      rows: [
                        ['Geologists', 'Physical features of Earth — soil, rocks, hills, rivers, seas, and oceans'],
                        ['Palaeontologists', 'Fossilised remains/impressions of plants, animals, and early humans from millions of years ago'],
                        ['Anthropologists', 'Human societies and cultures from the earliest times to the present'],
                        ['Archaeologists', 'Past human life through excavated objects — tools, pottery, beads, burnt grains, coins, bricks']
                      ]
                    }
                  }
                ],
                marginTerms: [
                  { term: 'History', meaning: 'The systematic study of the human past.' },
                  { term: 'Fossils', meaning: 'Impressions of footprints or parts of plants and animals preserved in soil or rock layers.' },
                  { term: 'Genetics', meaning: 'Branch of biology studying how inherited traits pass from one generation to the next.' }
                ]
              },
              {
                title: '2. Measuring Historical Time (BCE, CE & Calendars)',
                intro: 'World calendars commonly use the **Gregorian calendar** (365 days, leap year every 4 years — with century years like 1800 or 1900 skipped unless divisible by 400). Alongside it, Hindu, Muslim, Jewish, and Chinese calendars mark festivals, while a traditional Indian **pañchānga** predicts eclipses, sunrise/sunset, and festival dates.',
                image: {
                  src: '/images/notes/c6-ss-ch4-lion-capital.jpg',
                  alt: 'Historical statue and inscription source from ancient India preserved for study',
                  caption: 'Fig 2: Monuments, sculptures, coins, and inscriptions anchor events onto our historical timeline.'
                },
                subsections: [
                  {
                    heading: 'How BCE & CE Work (And the No-Year-Zero Catch)',
                    points: [
                      '**CE (Common Era):** Formerly **AD**; counts years **forward** from the conventional birth year of Jesus Christ (e.g., 1947 CE).',
                      '**BCE (Before Common Era):** Formerly **BC**; counts years **backward** before 1 CE — a larger number means an older date (e.g., **560 BCE** Buddha’s birth vs **250 BCE** Ashoka).',
                      '**No Year Zero:** Year 1 BCE is immediately followed by 1 CE. So to find years between a BCE date and a CE date, add them and **subtract 1**: 2 BCE to 2 CE = 2 + 2 − 1 = 3 years!',
                      '**Decade / Century / Millennium:** Decade = **10 years**; Century = **100 years** (21st century CE runs **2001–2100**; 3rd century BCE runs **300–201 BCE**); Millennium = **1,000 years** (3rd millennium CE runs **2001–3000 CE**).'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Quick Check: Suppose the year is 2024 CE and Gautama Buddha was born in 560 BCE. How many years ago was that?',
                  answer: 'Because there is **no Year 0**, calculate 560 + 2024 − 1 = **2,583 years ago**.'
                }
              },
              {
                title: '3. Sources of History & Early Human Life',
                intro: 'Just like solving a **jigsaw puzzle** where several pieces may still be missing, historians gather and cross-check diverse **sources of history** — archaeological, literary, artistic, oral, and modern scientific studies (ancient climate, chemical tests, ancient DNA).',
                image: {
                  src: '/images/notes/c6-ss-ch4-rock-shelter.jpg',
                  alt: 'Early hunter-gatherer humans living together in a prehistoric rock shelter',
                  caption: 'Fig 3: Early humans lived in bands, hunted, gathered wild food, used fire, and painted rock shelters.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch4-early-farming.jpg', alt: 'Early agricultural village community growing crops, tending animals, and making pots near a river', caption: 'After the last Ice Age (~12,000 years ago), communities began farming and settling along fertile rivers.' }
                ],
                subsections: [
                  {
                    heading: 'Categories of Historical Sources',
                    table: {
                      headers: ['Source Category', 'Examples'],
                      rows: [
                        ['Archaeological Sources', 'Excavated stone tools, weapons, pottery, toys, coins, monuments, habitations, burials, animal/plant remains'],
                        ['Epigraphic / Inscriptions', 'Writings carved on stone pillars, temple walls, or copper plates (studied by epigraphists)'],
                        ['Literary Sources', 'Manuscripts, Vedas, Itihāsas, poems/plays, scientific texts, travelogues (foreign accounts), historical chronicles'],
                        ['Artistic & Oral Sources', 'Cave paintings, sculptures, panels, folklore, folk songs, and oral genealogies'],
                        ['Recent & Scientific Sources', 'Newspapers, TV, internet (for last 2–3 centuries); radiocarbon/chemical analysis & ancient genetics']
                      ]
                    }
                  },
                  {
                    heading: 'From Hunter-Gatherers to Early Villages',
                    points: [
                      '**Hunter-Gatherers:** Lived in small cooperative **bands**, sheltered in camps and caves, mastered **fire**, crafted improved stone axes and arrowheads, created cave rock art, and made shell/stone/tooth ornaments.',
                      '**End of the Last Ice Age (~12,000 years ago):** Melting ice raised rivers and warmed climates; humans started **cultivating cereals/grains** and **domesticating cattle, sheep, and goats** near fertile rivers.',
                      '**Shared Land & Early Technology:** Communities led by **chieftains** sowed and harvested **collectively** without private land ownership. **Hamlets** grew into trading villages, adopting **pottery** and **metals (copper first, then iron)**.'
                    ]
                  }
                ],
                dontMiss: {
                  label: "Think About It — Roles in Early Societies",
                  text: 'Textbook drawings of ancient scenes may show men hunting or women cooking, but remember we have **limited evidence**: women likely prepared pigments or painted cave art, and men too cooked or cared for children.'
                }
              }
            ],
            visualTimeline: [
              { era: '~300,000 BCE', event: 'Modern humans (*Homo sapiens*) appear; later rock paintings emerge around **40,000 BCE**.' },
              { era: '~100,000–12,000 yrs ago', event: 'Last Ice Age freezes large parts of Earth; melting ice swells rivers as climate warms.' },
              { era: '~10,000–8000 BCE', event: 'First settled farming communities, domesticated crops & livestock, and early **pottery** in the Subcontinent.' },
              { era: '~4000–2600 BCE', event: 'Copper metallurgy begins; first cities emerge in Mesopotamia (~3500 BCE) and **Indus-Sarasvatī** civilisation rises (~2600 BCE).' },
              { era: '~560 BCE → 250 BCE', event: 'Birth of **Gautama Buddha (~560 BCE)**; reign of Emperor **Aśhoka (~250 BCE)**; Year 1 BCE leads directly into 1 CE.' }
            ],
            glossary: [
              { term: 'Era', meaning: 'A distinct historical period counted from a starting reference point.' },
              { term: 'Gregorian Calendar', meaning: 'The standard worldwide solar calendar of 365 days with a leap year every 4 years.' },
              { term: 'Pañchānga', meaning: 'Traditional Indian astronomical almanac tracking months, eclipses, sunrise/sunset, and festivals.' },
              { term: 'Historian', meaning: 'A scholar who investigates sources and writes about the human past.' },
              { term: 'Afterlife', meaning: 'Belief in life continuing after physical death.' },
              { term: 'Hamlet', meaning: 'A very small cluster of houses or tiny early village.' }
            ],
            takeaways: [
              '**BCE** counts backward before 1 CE and **CE** counts forward from 1 CE; because there is **no Year 0**, gap = BCE + CE − 1.',
              'Historians work alongside **archaeologists, geologists, palaeontologists, anthropologists, epigraphists, and geneticists**.',
              'Sources span **archaeological, literary, artistic, oral,** and **modern scientific/media** records.',
              'As the last Ice Age ended (~12,000 years ago), early hunter-gatherers shifted toward **farming, pottery, metallurgy (copper then iron), and villages**.'
            ]
          },
          questions: [
            {
              id: 'c6-ss-4-bq1',
              exercise: 'The Big Questions • Q1 & Q2',
              question: 'How do we measure historical time, and how can various sources help us understand history?',
              concept: 'Standardised calendar eras locate events sequentially, while cross-checked physical and textual clues reconstruct human life.',
              steps: [
                { title: 'Measuring Historical Time', text: 'History uses timelines divided into years, decades (10 years), centuries (100 years), and millennia (1,000 years), counted forward as CE (Common Era) and backward as BCE (Before Common Era) with no Year 0 between 1 BCE and 1 CE.' },
                { title: 'Role of Historical Sources', text: 'Archaeological sources (tools, coins, pottery, ruins), inscriptions, literary manuscripts, oral folklore, artworks, and modern scientific studies (chemical & DNA testing) each reveal different jigsaw pieces of the past.' }
              ],
              answer: 'Time is measured via BCE/CE timelines, decades, centuries, and millennia; historians reconstruct past societies by cross-checking archaeological, literary, inscriptional, artistic, oral, and scientific sources.'
            },
            {
              id: 'c6-ss-4-bq3',
              exercise: 'The Big Questions • Q3',
              question: 'How did early humans live?',
              concept: 'Human communities adapted slowly from nomadic foraging bands to settled agricultural villages.',
              steps: [
                { title: 'Hunter-Gatherer Life', text: 'Early humans lived in cooperative bands using caves and temporary camps, survived by hunting animals and gathering wild fruits/plants, controlled fire, shaped stone axes/arrowheads, and expressed ideas through cave paintings and ornaments.' },
                { title: 'Post-Ice Age Settled Farming', text: 'When warming climate ended the Ice Age (~12,000 years ago), humans began sowing cereals, domesticating animals, sharing farmland collectively under chieftains, crafting pottery, and using metals like copper and iron.' }
              ],
              answer: 'Early humans initially lived in cooperative hunting-gathering bands using fire, stone tools, and rock shelters, before warming post-Ice Age climates (~12,000 years ago) led to agriculture, animal domestication, pottery, metalwork, and settled villages.'
            },
            {
              id: 'c6-ss-4-ex1',
              exercise: "Let's Explore (Pages 70–71) • Early Rock Shelter & Agricultural Village Scenes",
              question: 'Observe the early rock shelter scene and agricultural community scene described in the textbook. List the main human activities visible in both.',
              concept: 'Visual reconstructions combine archaeological findings of tools, art, food processing, and livestock.',
              steps: [
                { title: 'In the Early Rock Shelter', text: 'Making/sharpening stone tools, lighting or tending fire, cooking food, painting animal and geometric scenes on cave walls, making bead/tooth ornaments, and caring for children.' },
                { title: 'In the Agricultural Village', text: 'Harvesting grain with sickles, grinding grain on stones, tending domesticated cattle/goats, building mud/thatch huts near the river, storing food in clay pottery, and sharing tasks across the hamlet.' }
              ],
              answer: 'Rock shelter: tool-making, tending fire, hunting/foraging prep, cave painting, ornament crafting. Early farm village: harvesting crops, tending livestock, making/using pottery, grinding grain, and hut-building near rivers.'
            },
            {
              id: 'c6-ss-4-q1',
              exercise: 'Questions, Activities & Projects (Page 74) • Q1',
              question: 'Project Guide: How would you write a short history of your family or village using historical sources at your disposal?',
              concept: 'Every family and village preserves authentic personal, visual, and oral historical evidence.',
              steps: [
                { title: 'Gather Sources', text: 'Interview parents and grandparents (oral history), check family photo albums, old letters, ID cards, school certificates, old utensils, coins, or land documents (written & material sources).' },
                { title: 'Organise on a Timeline', text: 'Arrange three generations chronologically (e.g., 1950s to present), noting names, birthplaces, migrations, occupations, and key local milestones.' }
              ],
              answer: 'Collect oral memories from elders plus written records (certificates, letters, diaries) and objects (photos, coins, heirlooms), cross-verify dates across relatives, and present three generations along a clean chronological timeline.'
            },
            {
              id: 'c6-ss-4-q2',
              exercise: 'Questions, Activities & Projects (Page 74) • Q2',
              question: 'Can we compare historians to detectives? Give reasons for your answer.',
              concept: 'Both investigate incomplete clues from past events and verify conflicting evidence logically.',
              steps: [
                { title: '1. Collecting Scattered Clues', text: 'Just as detectives collect fingerprints and witness notes, historians gather inscriptions, pottery fragments, coins, and travelogues.' },
                { title: '2. Cross-Checking & Missing Pieces', text: 'Sources sometimes agree and sometimes contradict one another; historians weigh reliability carefully—just like detectives assembling a puzzle where several pieces remain missing.' }
              ],
              answer: 'Yes. Like detectives, historians gather scattered physical and written clues, question contradictory accounts, fill in missing pieces of the historical puzzle logically, and rely on forensic/scientific tools like chemical analysis and DNA studies.'
            },
            {
              id: 'c6-ss-4-q3',
              exercise: 'Questions, Activities & Projects (Page 74) • Q3 Date Exercises',
              question: 'Solve these four date exercises: (a) Place 323 CE, 323 BCE, 100 CE, 100 BCE, 1900 BCE, 1090 CE, 2024 CE in chronological order; (b) If King Chandragupta was born in 320 CE, which century was he in and how many years after the Buddha’s birth (~560 BCE)? (c) Rani of Jhansi was born in 1828 — which century, and how many years before Independence (1947)? (d) Convert "12,000 years ago" into a BCE date.',
              concept: 'Higher BCE numbers are older; remember the no-Year-Zero rule when crossing from BCE to CE.',
              steps: [
                { title: '(a) Chronological Order (Oldest → Latest)', text: '1900 BCE → 323 BCE → 100 BCE → 100 CE → 323 CE → 1090 CE → 2024 CE.' },
                { title: '(b) King Chandragupta (320 CE) & Buddha (560 BCE)', text: '320 CE lies in the 4th century CE (years 301–400 CE). Gap from 560 BCE to 320 CE = 560 + 320 − 1 = 879 years after the Buddha’s birth.' },
                { title: '(c) Rani of Jhansi (1828 CE)', text: '1828 CE belongs to the 19th century CE (years 1801–1900). Years before India’s Independence (1947 CE) = 1947 − 1828 = 119 years.' },
                { title: '(d) Convert "12,000 years ago"', text: 'Taking 2024 CE as present: 12,000 − 2024 + 1 = 9977 BCE (approx. 10,000 BCE).' }
              ],
              answer: '(a) 1900 BCE, 323 BCE, 100 BCE, 100 CE, 323 CE, 1090 CE, 2024 CE. (b) 4th century CE; 879 years after Buddha. (c) 19th century CE; 119 years before Independence. (d) ~9977 BCE (approx. 10,000 BCE).'
            },
            {
              id: 'c6-ss-4-q4',
              exercise: 'Questions, Activities & Projects (Page 74) • Q4 & Q5 Activities',
              question: 'How should students prepare for a museum visit or a talk with an archaeologist/historian?',
              concept: 'Prepared questions and note-taking transform artefacts and lectures into active historical inquiry.',
              steps: [
                { title: 'Museum Visit Preparation', text: 'Check museum gallery themes (coins, sculptures, Harappan beads, manuscripts) beforehand, carry a notebook for dates/materials/provenance, and write a brief report noting unexpected findings.' },
                { title: 'Questions for an Archaeologist / Historian', text: 'Ask how excavation sites are chosen, how pottery/bones are dated, what daily life tools survived locally, and why preserving local heritage protects community identity.' }
              ],
              answer: 'Research exhibits in advance, record notes on materials, ages, and surprises during museum visits, and ask visiting historians how local archaeological finds and archives illuminate regional history.'
            }
          ],
          quiz: [
            { q: 'Who said that history is “an unending dialogue between the present and the past”?', options: ['Āryabhaṭa', 'E.H. Carr', 'Kālidāsa', 'Varāhamihira'], correct: 1, explanation: 'Historian E.H. Carr wrote the famous chapter-opening quote.' },
            { q: 'Which specialists specifically study fossilised remains of plants, animals, and humans from millions of years ago?', options: ['Palaeontologists', 'Anthropologists', 'Epigraphists', 'Geologists'], correct: 0, explanation: 'Palaeontologists examine fossils; geologists study rocks/Earth features, and archaeologists dig up human cultural remains.' },
            { q: 'Why do historians subtract 1 when counting years from a BCE date to a CE date?', options: ['To adjust for leap years', 'Because there is no "Year 0" between 1 BCE and 1 CE', 'Because centuries have 99 years', 'Because ancient clocks ran slower'], correct: 1, explanation: 'The Gregorian sequence jumps straight from 1 BCE to 1 CE without a Year 0.' },
            { q: 'Which years fall inside the 3rd century BCE?', options: ['301 BCE to 400 BCE', '201 CE to 300 CE', '300 BCE to 201 BCE', '100 BCE to 1 BCE'], correct: 2, explanation: 'Centuries BCE count backward from 1 BCE: 1st = 100–1 BCE, 2nd = 200–101 BCE, 3rd = 300–201 BCE.' },
            { q: 'Which of the listed century years IS a leap year under Gregorian rules?', options: ['1800 CE', '1900 CE', '2000 CE', '2100 CE'], correct: 2, explanation: 'Century years are leap years only if divisible by 400 — so only 2000 qualifies among 1800, 1900, 2000, and 2100.' },
            { q: 'What is a traditional Indian "pañchānga" used for?', options: ['Carving temple walls', 'Listing days, astronomical data, eclipses, sunrise/sunset, and festival timings', 'Measuring earthquake intensity', 'Mapping ocean currents'], correct: 1, explanation: 'A pañchānga is an astronomical almanac book widely used in India.' },
            { q: 'What does an epigraphist study?', options: ['Ancient inscriptions on stone and copper plates', 'Forest mosses and lichens', 'Electronic news media', 'Deep-sea fish'], correct: 0, explanation: 'Epigraphists specialise in reading and interpreting ancient inscriptions.' },
            { q: 'Roughly how long ago did the last Ice Age come to an end?', options: ['500 years ago', '2,500 years ago', '12,000 years ago', '1 million years ago'], correct: 2, explanation: 'The last Ice Age lasted from over 100,000 years ago until about 12,000 years ago.' },
            { q: 'Which metal did early village societies learn to use FIRST before iron?', options: ['Steel', 'Copper', 'Aluminium', 'Titanium'], correct: 1, explanation: 'Copper metallurgy was mastered first, while iron came later.' },
            { q: 'In early post-Ice Age agricultural hamlets, how was land typically farmed?', options: ['Individually fenced with cash rent', 'Collectively sowed and harvested for community welfare', 'Managed by railway companies', 'Left completely uncultivated'], correct: 1, explanation: 'Early villages had little sense of private land ownership and tended fields collectively.' }
          ]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'India, That Is Bharat',
          summary: 'Tracing how our land was defined geographically and named across millennia—Sapta Sindhava, Bharatavarsha, Bharata, Jambudvipa (in Rigveda, Mahabharata, Vishnu Purana, and Ashokan inscriptions), Constitution Article 1 ("India, that is Bharat"), and foreign names derived from Sindhu (Hind/Hindu, Indoi, Yindu/Tianzhu, Hindustan, India).',
          formulas: [
            'Indigenous Names: Sapta Sindhava (Rigveda) → Bharatavarsha & Jambudvipa (Mahabharata / Ashoka ~250 BCE) → Bharata (Vishnu Purana)',
            'Persian & Greek Trail: Sindhu → Hind / Hidu / Hindu (Persians, geographical!) → Indoi / Indike (Greeks dropped "h") → India',
            'Chinese Trail: Sindhu → Yintu / Yindu & Tianzhu ("heavenly master", land of the Buddha)',
            'Constitution of India (1950): "India, that is Bharat" ("भारत अर्थात् इंडिया") | Xuanzang visited 7th century CE (17 yrs)'
          ],
          notes: {
            openingQuote: {
              text: '“In India at a very early time the spiritual and cultural unity was made complete and became the very stuff of the life of all this great surge of humanity between the Himalayas and the two seas.”',
              source: 'Sri Aurobindo — NCERT Class 6 Chapter 5'
            },
            sections: [
              {
                title: '1. Defining the Indian Subcontinent',
                intro: 'Long before modern borders existed 500 or 5,000 years ago, our land formed a clearly recognised natural unit—bounded in the north by towering mountain walls (**Hindukush & Himalayas**) and surrounded south, east, and west by oceans and seas (**Indian Ocean, Bay of Bengal, Arabian Sea**).',
                image: {
                  src: '/images/notes/c6-ss-ch5-sanchi-rural.jpg',
                  alt: 'Stone carving from the north gate of the Great Sanchi Stupa showing rural India about 2,300 years ago',
                  caption: 'Fig 1: Carving at the north gate of the Great Sanchi Stupa (~2,300 years ago).'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch5-subcontinent-map.jpg', alt: 'Physical map of the Indian Subcontinent showing Himalayas, Hindukush, Indus, Sarasvati, Ganga, Brahmaputra, Narmada, Godavari, Krishna, Kaveri', caption: 'Natural boundaries frame the Indian Subcontinent across mountain ranges, river systems, and seas.' }
                ],
                marginTerms: [
                  { term: 'Inhabitants', meaning: 'People who live in a particular region or country.' },
                  { term: 'Constitution', meaning: 'Document laying down a nation’s foundational principles and laws (India’s came into force in 1950).' }
                ]
              },
              {
                title: '2. How Indians Named India',
                intro: 'Ancient texts, inscriptions, and poetry gradually expanded regional names into pan-Indian geographical names.',
                image: {
                  src: '/images/notes/c6-ss-ch5-constitution.jpg',
                  alt: 'First page of the original Constitution of India displaying Article 1: India, that is Bharat',
                  caption: 'Fig 2: Part I of India’s Constitution opens directly with “India, that is Bharat”.'
                },
                subsections: [
                  {
                    heading: 'Evolution of Indigenous Names',
                    points: [
                      '**Sapta Sindhava (Ṛig Veda):** India’s oldest text calls the northwest subcontinent *Sapta Sindhava* — **“land of the seven rivers”** (from *Sindhu*, meaning Indus or river).',
                      '**Mahābhārata Regions:** Mentions regions across the entire map — *Kāshmīra* (Kashmir), *Kurukṣhetra* (Haryana), *Vanga* (Bengal), *Prāgjyotiṣha* (Assam), *Kaccha* (Kutch), *Kerala*, Chola, Pāṇḍya, Magadha, Kalinga, and more.',
                      '**Bhāratavarṣha:** Named after the ancient **Bharata** Vedic people (later kings named Bharata), extending to the whole Subcontinent.',
                      '**Jambudvīpa:** Meaning **“island of the jamun (Malabar plum) tree”**; Emperor **Aśhoka (~250 BCE)** used *Jambudvīpa* in his inscriptions for his realm covering modern India, Bangladesh, Pakistan, and parts of Afghanistan.',
                      '**Bhārata (Viṣhṇu Purāṇa & Tamil Poetry):** Today written *Bharat* (North) or *Bharatam* (South); **Indian Constitution** begins with **“India, that is Bharat”** (**भारत अर्थात् इंडिया**).'
                    ],
                    quote: {
                      style: 'scroll',
                      text: '“uttaram yat samudrasya himādreścaiva dakṣiṇam varṣam tad bhāratam nāma…”\nThe country that lies north of the ocean and south of the snowy mountains is called Bhārata.',
                      source: 'Viṣhṇu Purāṇa (similar to ancient Tamil praise of a king known from Cape Kumari to the great northern mountain)'
                    }
                  }
                ],
                dontMiss: {
                  label: "Don't Miss Out — Ancient Geographical Clarity",
                  text: 'Nearly **2,000 years ago**, ancient Tamil Sangam poetry defined the same unified land: from **“[Cape] Kumari (Kanyakumari) in the south, to the great mountain (Himalayas) in the north, and oceans on east and west.”**'
                }
              },
              {
                title: '3. How Foreigners Named India (The Sindhu Journey)',
                intro: 'Almost every foreign name for India — from Persia and Greece to China, Arabia, France, and England — grew out of contacts near the **Sindhu (Indus) River**.',
                image: {
                  src: '/images/notes/c6-ss-ch5-xuanzang.jpg',
                  alt: 'Portrait of Chinese pilgrim-scholar Xuanzang who travelled across India in the 7th century CE',
                  caption: 'Fig 3: Xuanzang visited India for 17 years (7th century CE) and translated Sanskrit manuscripts into Chinese.'
                },
                subsections: [
                  {
                    heading: 'Origin Trail of Foreign Names',
                    points: [
                      '**Persians (6th century BCE):** Pronounced Sanskrit s as h, turning **Sindhu → Hind / Hidu / Hindu** (strictly a **geographical term**, not a religion!).',
                      '**Greeks:** Borrowed Persian sources and dropped the initial h (absent in Greek), turning **Hindu → Indoi / Indike** → later Latin/English **India** and French **Inde**.',
                      '**Chinese:** Adapted Sindhu → **Yintu / Yindu**, and also used **Tianzhu** (respectfully understood as **“heavenly master”**, honouring India as the land of the Buddha). Pilgrim **Xuanzang** travelled across India for **17 years** in the **7th century CE**.',
                      '**Hindustān:** First recorded in a **Persian inscription ~1,800 years ago**, and later widely adopted by rulers/invaders for the Subcontinent.'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Let’s Explore Check (Page 83): Match foreign languages with their historical names for India.',
                  answer: '**Persian:** Hind / Hidu / Hindu / Hindustān • **Greek:** Indoi / Indike • **Latin:** India • **Chinese:** Yintu / Yindu / Tianzhu • **Arabic & Persian:** Hind / Al-Hind / Hindustān • **English:** India • **French:** Inde.'
                }
              }
            ],
            comparisonTable: {
              title: 'Historical Names of India at a Glance',
              headers: ['Name', 'Source / Language', 'Literal Meaning / Origin'],
              rows: [
                ['Sapta Sindhava', 'Ṛig Veda (Sanskrit)', 'Land of the seven rivers (Northwest Subcontinent)'],
                ['Bhāratavarṣha / Bhārata', 'Mahābhārata & Viṣhṇu Purāṇa', 'Land of the Bharatas; realm north of ocean & south of snowy Himalayas'],
                ['Jambudvīpa', 'Mahābhārata & Ashokan Inscriptions', 'Island of the jamun (Malabar plum) tree'],
                ['Hind / Hidu / Hindu / Hindustān', 'Ancient Persian (Iran)', 'Adapted from Sindhu river (s → h); geographic term'],
                ['Indoi / Indike / India', 'Greek → Latin → English', 'Dropped "h" from Hindu; gave modern "India"'],
                ['Yintu / Yindu / Tianzhu', 'Ancient Chinese', 'Adapted from Sindhu; Tianzhu also evokes "heavenly master"']
              ]
            },
            visualTimeline: [
              { era: 'Early Vedic Era', event: 'Ṛig Veda coins **Sapta Sindhava** (“seven rivers”) and names the **Bharatas**.' },
              { era: '6th Century BCE', event: 'Ancient Persians record **Hind / Hidu / Hindu** after the Sindhu river; Greeks write **Indoi / Indike**.' },
              { era: '~250 BCE', event: 'Emperor **Aśhoka** uses **Jambudvīpa** across rock inscriptions for the whole Subcontinent.' },
              { era: '~1,800 years ago (c. 3rd CE)', event: '**Hindustān** appears for the first time in a Persian inscription.' },
              { era: '7th Century CE & 1950 CE', event: 'Chinese scholar **Xuanzang** studies in India (17 yrs); Constitution (1950) states **“India, that is Bharat”**.' }
            ],
            glossary: [
              { term: 'Sapta Sindhava', meaning: 'Rigvedic name for the northwestern region watered by seven rivers including the Indus.' },
              { term: 'Bharatavarsha', meaning: 'Country of the Bharatas, referring to the entire Indian Subcontinent.' },
              { term: 'Jambudvipa', meaning: 'Ancient name meaning "island of the jamun tree", used in Mahabharata and Ashokan edicts.' },
              { term: 'Subcontinent', meaning: 'Large, geographically distinct landmass within a continent (like India framed by Himalayas and oceans).' },
              { term: 'Inhabitants', meaning: 'People residing in a particular land or country.' }
            ],
            takeaways: [
              'Natural barriers (**Himalayas & Hindukush** in the north, **seas/oceans** on south/east/west) gave India a distinct geographic unity.',
              'Indians named their land **Sapta Sindhava**, **Jambudvīpa** (Ashoka ~250 BCE), **Bhāratavarṣha**, and **Bhārata** (*Viṣhṇu Purāṇa*, echoed in Constitution Article 1).',
              'Foreign visitors derived **Hindu, Indoi, Yindu/Tianzhu, Hindustān,** and **India** from the **Sindhu (Indus)** river.'
            ]
          },
          questions: [
            {
              id: 'c6-ss-5-bq1',
              exercise: 'The Big Questions • Q1 & Q2',
              question: 'How do we define India geographically, and what were the ancient names for India?',
              concept: 'India’s geography and names evolved together through internal literature and external contacts.',
              steps: [
                { title: 'How We Define India', text: 'Geographically, the Indian Subcontinent is framed by the Himalayas and Hindukush mountain ranges in the north and surrounded by the Arabian Sea, Indian Ocean, and Bay of Bengal on the west, south, and east—as captured in Vishnu Purana and Article 1 of India’s Constitution ("India, that is Bharat").' },
                { title: 'Ancient Names', text: 'Indigenous names: Sapta Sindhava (Rigveda, northwest), Jambudvipa (Mahabharata & Emperor Ashoka ~250 BCE), Bharatavarsha, and Bharata. Foreign names (from Sindhu): Hind/Hindu and Hindustan (Persians), Indoi/Indike (Greeks → India), Yintu/Yindu/Tianzhu (Chinese).' }
              ],
              answer: 'India is geographically defined between the snowy Himalayas and the surrounding oceans; its ancient names include Sapta Sindhava, Jambudvipa, Bharatavarsha, Bharata (indigenous) and Hind/Hindu, Indoi, Yindu, Hindustan, and India (foreign).'
            },
            {
              id: 'c6-ss-5-ex1',
              exercise: 'Think About It & Let’s Explore (Pages 77, 80, 81 & 83) • Boundaries, Snow Mountains & Name Table',
              question: 'Answer these in-chapter questions: (a) What natural boundaries frame the Indian Subcontinent (Fig. 5.2) and what are the "snowy mountains" of the Vishnu Purana? (b) Complete the Page 83 table of names used for India in Persian, Greek, Latin, Chinese, Arabic & Persian, English, and French.',
              concept: 'Connect physical map features with historical names across world civilisations.',
              steps: [
                { title: '(a) Natural Boundaries & Snowy Mountains', text: 'On Fig. 5.2, the Hindukush and Himalayas guard the north/northwest, while the Arabian Sea (west), Bay of Bengal (east), and Indian Ocean (south) border the peninsula. The "snowy mountains" (Himādri) in the Vishnu Purana are the Himalayas, matching the poem accurately.' },
                { title: '(b) Completed Page 83 Names Table', text: 'Persian: Hind, Hidu, Hindu, Hindustān | Greek: Indoi / Indike | Latin: India | Chinese: Yintu, Yindu, Tianzhu | Arabic & Persian: Hind / Al-Hind / Hindustān | English: India | French: Inde.' }
              ],
              answer: '(a) Himalayas & Hindukush (N/NW) plus Arabian Sea, Bay of Bengal, and Indian Ocean; "snowy mountains" = Himalayas. (b) Persian: Hind/Hindu; Greek: Indoi/Indike; Latin: India; Chinese: Yintu/Tianzhu; Arabic/Persian: Hind/Hindustan; English: India; French: Inde.'
            },
            {
              id: 'c6-ss-5-q1',
              exercise: 'Questions, Activities & Projects (Page 84) • Q1',
              question: 'Discuss what could be the meaning of Sri Aurobindo’s quotation at the start of the chapter.',
              concept: 'Before modern political nation-states existed, shared traditions bound regions across the Subcontinent.',
              steps: [
                { title: 'Cultural & Spiritual Unity', text: 'Sri Aurobindo highlights that even when ancient India had many kingdoms, people from the Himalayas to the southern seas shared common values, sacred geographies, epics, pilgrimages, and ideas.' },
                { title: 'Geographical Frame', text: 'His phrase "between the Himalayas and the two seas" mirrors the Vishnu Purana and Tamil Sangam vision of a deeply interconnected civilisation.' }
              ],
              answer: 'Sri Aurobindo means that long before modern political borders, India’s regions between the Himalayas and the surrounding seas were united by shared cultural values, philosophy, and ways of life.'
            },
            {
              id: 'c6-ss-5-q2',
              exercise: 'Questions, Activities & Projects (Page 84) • Q2 True or False',
              question: 'Mark the following 7 statements as True or False.',
              trueFalse: [
                { statement: 'The Ṛig Veda describes the entire geography of India.', isTrue: false },
                { statement: 'The Viṣhṇu Purāṇa describes the entire Subcontinent.', isTrue: true },
                { statement: 'In Aśhoka’s time, "Jambudvīpa" included what is today India, parts of Afghanistan, Bangladesh and Pakistan.', isTrue: true },
                { statement: 'The Mahābhārata lists many regions, including Kashmir, Kutch, and Kerala.', isTrue: true },
                { statement: 'The term "Hindustān" first appeared in a Greek inscription more than 2,000 years ago.', isTrue: false },
                { statement: 'In ancient Persian, the word "Hindu" refers to the Hindu religion.', isTrue: false },
                { statement: '"Bhārata" is a name given to India by foreign travellers.', isTrue: false }
              ],
              steps: [
                { title: 'Reason for Each Answer', text: '1. False (Rigveda names "Sapta Sindhava", the northwest 7-river region, not all of India). 2. True (north of the ocean and south of snowy Himalayas). 3. True. 4. True (Kāshmīra, Kaccha, Kerala, Vanga, Kurukṣhetra, etc.). 5. False ("Hindustān" first appeared in a Persian inscription ~1,800 years ago, not Greek). 6. False (in ancient Persian, "Hindu" was purely geographical, derived from Sindhu). 7. False ("Bhārata" is an ancient indigenous Indian name).' }
              ],
              answer: '1. False, 2. True, 3. True, 4. True, 5. False, 6. False, 7. False.'
            },
            {
              id: 'c6-ss-5-q3',
              exercise: 'Questions, Activities & Projects (Page 84) • Q3',
              question: 'If you were born some 2,000 years ago and had the chance to name our country, what name or names might you have chosen, and why?',
              concept: 'Like ancient poets and kings, names often reflect distinctive rivers, mountains, biodiversity, or spiritual unity.',
              steps: [
                { title: 'Geographic Inspiration', text: 'Names like "Himālayabhūmi" or "Sindhu-Gangā-Desha" celebrate mighty snow-fed rivers and northern mountain walls.' },
                { title: 'Ecological / Cultural Inspiration', text: 'Just as Jambudvīpa honoured the native jamun tree, a name like "Ratnasāgara-Bhūmi" or "Svarṇabhūmi" would honour rich biodiversity, seas, and wisdom traditions.' }
              ],
              answer: 'Sample answer: I might choose "Sapta-Nadi-Desha" (Land of Sacred Rivers) or "Himā-Sāgara-Bhūmi" (Land from Himalayas to Oceans), because our majestic snow-clad peaks, perennial rivers, and diverse forests unify every region.'
            },
            {
              id: 'c6-ss-5-q4',
              exercise: 'Questions, Activities & Projects (Page 84) • Q4',
              question: 'Why did people travel to India from various parts of the world in ancient times? Give at least four or five motivations.',
              concept: 'Ancient cross-cultural exchange turned India into a crossroads of commerce, scholarship, faith, and empire.',
              steps: [
                { title: '1. Trade & Commerce', text: 'Merchants sought famous Indian spices, textiles (cotton/silk), gems, and timber.' },
                { title: '2. Pilgrimage & Spiritual Learning', text: 'Scholars and pilgrims (like Xuanzang from China) travelled thousands of miles to study Buddhist/Indian texts and visit sacred sites.' },
                { title: '3. Diplomatic & Cultural Curiosity', text: 'Greek, Persian, and Arab ambassadors and writers came to record India’s cities, astronomy, medicine, and society.' },
                { title: '4. Conquests & Settlement', text: 'Some ancient rulers launched military campaigns (like ancient Persians near the Indus), while communities also migrated in search of fertile river lands and prosperity.' }
              ],
              answer: 'Five key motivations: (1) rich trade in spices, textiles, and gems; (2) pilgrimage to Buddhist and spiritual centres; (3) scholarly pursuit of Sanskrit texts and sciences; (4) diplomatic embassies and travel curiosity; and (5) military campaigns or fertile land migration.'
            }
          ],
          quiz: [
            { q: 'What does "Sapta Sindhava" mean in the Ṛig Veda?', options: ['Land of seven oceans', 'Land of seven rivers', 'Island of jamun trees', 'Heavenly master'], correct: 1, explanation: 'Sapta Sindhava refers to the northwestern Subcontinent watered by seven rivers (from Sindhu).' },
            { q: 'Which 3rd-century BCE ruler used "Jambudvīpa" in inscriptions to describe almost the whole Subcontinent?', options: ['Chandragupta Maurya', 'Aśhoka', 'Varāhamihira', 'Samudragupta'], correct: 1, explanation: 'Emperor Aśhoka (~250 BCE) used "Jambudvīpa" across his inscriptions.' },
            { q: 'Literally translated, what does "Jambudvīpa" mean?', options: ['Land of snowy mountains', 'Island of the jamun (Malabar plum) tree', 'Kingdom of seven rivers', 'Land south of Persia'], correct: 1, explanation: 'Jambudvīpa comes from the native jamun tree.' },
            { q: 'Which ancient text states: “The country that lies north of the ocean and south of the snowy mountains is called Bhārata”?', options: ['Arthaśhāstra', 'Viṣhṇu Purāṇa', 'Kumārasambhava', 'Tripitaka'], correct: 1, explanation: 'This famous geographic verse appears in the Viṣhṇu Purāṇa.' },
            { q: 'Where does the phrase “India, that is Bharat” (or “भारत अर्थात् इंडिया”) appear right at the beginning?', options: ['Rigveda', 'Constitution of India (1950)', 'Mahabharata', 'Xuanzang’s travelogue'], correct: 1, explanation: 'Part I / Article 1 of India’s Constitution pairs both names right at the opening.' },
            { q: 'In ancient Persian inscriptions (6th century BCE), what did the word "Hindu" strictly mean?', options: ['A specific religion', 'A purely geographical name derived from the Sindhu river', 'The capital city of Iran', 'A sea trade ship'], correct: 1, explanation: 'In ancient Persian, Hindu was purely a geographic adaptation of the Sindhu (Indus) river.' },
            { q: 'Why did ancient Greeks turn "Hindu" into "Indoi" or "Indike"?', options: ['They renamed it after King Indi', 'The Greek language did not have the initial "h" sound', 'Indoi meant snow in Greek', 'They only visited southern Tamilakam'], correct: 1, explanation: 'Greek lacked the initial "h" letter/sound, so "Hindu" became "Indoi" / "Indike".' },
            { q: 'How long ago did the word "Hindustān" first appear in a Persian inscription?', options: ['About 5,000 years ago', 'About 1,800 years ago', 'In 1950 CE', 'In 250 BCE'], correct: 1, explanation: 'Hindustān first appears in a Persian inscription roughly 1,800 years ago.' },
            { q: 'Which Chinese word for India derives from "Sindhu" and also means "heavenly master", showing respect for India as the Buddha’s land?', options: ['Yindu', 'Tianzhu', 'Inde', 'Jambudvīpa'], correct: 1, explanation: 'Tianzhu derives from Sindhu while carrying the respectful sense "heavenly master".' },
            { q: 'For how many years did Chinese scholar Xuanzang travel across India in the 7th century CE collecting Sanskrit texts?', options: ['2 years', '7 years', '17 years', '40 years'], correct: 2, explanation: 'Xuanzang spent 17 years in India before returning to China to translate manuscripts.' }
          ]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'The Beginnings of Indian Civilisation',
          summary: 'Exploring what defines a civilisation and tracing India’s "First Urbanisation" (c. 2600–1900 BCE) across Harappa, Mohenjo-daro, Dholavira, Lothal, Kalibangan, and Rakhigarhi—town planning, Great Bath, water reservoirs, cotton & diverse diet, carnelian & marine trade, bronze figurines, peaceful civic life, and climate-driven decline.',
          formulas: [
            'Indus-Sarasvatī / Harappan Urban Phase: c. 2600 BCE – 1900 BCE ("First Urbanisation of India")',
            'First Excavated: Harappa (1920–21) & Mohenjo-daro (Indus basin); Rakhigarhi & Ganweriwala (Sarasvati / Ghaggar-Hakra basin)',
            'Dholavira (Gujarat): 3 town zones, stone foundations, 33 m rock-cut reservoirs | Lothal: 217 m × 36 m brick dockyard',
            'Bronze Metallurgy = Copper + Tin | First in Eurasia to grow cotton | Peaceful cities (no war evidence; decline via drier climate & drying Sarasvati)'
          ],
          notes: {
            openingQuote: {
              text: '“The most ancient civilisation of India, known variously as the Harappan, Indus or Indus-Sarasvatī Civilisation, was indeed remarkable in many ways. ... In essence, the Harappan societal scenario was not that of ‘exploitation’, but of mutual ‘accommodation’.”',
              source: 'B.B. Lal — NCERT Class 6 Chapter 6'
            },
            sections: [
              {
                title: '1. What Is a Civilisation & How India’s First Cities Began',
                intro: 'After early farming villages flourished in fertile northwest plains watered by the **Indus** and ancient **Sarasvatī (modern Ghaggar-Hakra)** rivers from ~**3500 BCE**, growing trade transformed towns into **planned cities around 2600 BCE** — **India’s First Urbanisation** (soon after Mesopotamia ~6,000 years ago and Egypt).',
                subsections: [
                  {
                    heading: 'Seven Essential Traits of a Civilisation',
                    points: [
                      '**Government & Administration:** Organised leadership to coordinate public works.',
                      '**Urbanism:** Town planning, wide grid streets, water supply, and covered drainage.',
                      '**Variety of Crafts:** Handling raw stone/metals to craft tools and ornaments.',
                      '**Internal & External Trade:** Exchanging goods locally and across distant seas.',
                      '**Writing System:** Keeping trade records and communicating.',
                      '**Cultural Ideas:** Shared art, architecture, stories, and symbols.',
                      '**Productive Agriculture:** Surplus food from rural villages feeding crowded cities.'
                    ]
                  }
                ],
                marginTerms: [
                  { term: 'Metallurgy', meaning: 'Extracting, purifying, combining (alloying), and studying metals — Harappans mixed tin + copper to make harder bronze.' },
                  { term: 'Tributary', meaning: 'A river or stream that flows into a larger main river.' }
                ]
              },
              {
                title: '2. Planned Towns & Water Management Genius',
                intro: 'From **Harappa** (first excavated in **1920–21**) and **Mohenjo-daro** to **Rakhigarhi** (Haryana), **Kalibangan** (Rajasthan), and **Dholavira** (Gujarat), Harappan settlements show stunning civic engineering and remarkable cleanliness.',
                image: {
                  src: '/images/notes/c6-ss-ch6-street-drain.jpg',
                  alt: 'Brick drainage system running neatly along streets in the Harappan settlement of Lothal',
                  caption: 'Fig 1: Harappan houses connected individual bathrooms to covered underground brick street drains.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch6-dholavira-reservoir.jpg', alt: '33-metre rock-cut water reservoir at Dholavira in Gujarat', caption: 'Dholavira built at least six stone and rock-cut reservoirs (longest: 33 m) linked by drains.' }
                ],
                subsections: [
                  {
                    heading: 'Urban Planning Highlights',
                    points: [
                      '**Upper & Lower Towns:** Cities generally featured fortifications, an **upper town** (for rulers/administrators/elite & public warehouses), and a **lower town** (for common citizens); notably **Dholavira** had **three distinct zones** and stone foundations.',
                      '**Equal Brick Quality:** Surprisingly, both large and modest baked-brick homes shared comparable construction quality.',
                      '**The Great Bath (Mohenjo-daro):** Elaborate **12 × 7 m** brick tank waterproofed with natural **bitumen (tar)**, ringed by side rooms, a fresh well, and a drain — likely used for **royal baths or religious rituals** (since ordinary houses already had private bathrooms!).',
                      '**700 Brick Wells & Dholavira Reservoirs:** Mohenjo-daro maintained ~**700 brick wells** for centuries, while semi-arid **Dholavira (Kutch)** harvested rainwater through massive **33 m stone/rock-cut reservoirs**.'
                    ]
                  }
                ],
                dontMiss: {
                  label: 'Think About It — Why Say "Indus-Sarasvatī" Instead of "Indus Valley"?',
                  text: 'Though early discoveries in **1924** earned the name “Indus Valley Civilisation”, hundreds of sites actually cluster far beyond the Indus basin along the **ancient Sarasvatī river** (mentioned in the Ṛig Veda and traced as today’s seasonal **Ghaggar-Hakra**) as well as coastal Gujarat.'
                }
              },
              {
                title: '3. Crops, Crafts, Maritime Trade & Peaceful Decline',
                intro: 'Rural villages supplied cities with rich crops, while skilled urban artisans traded luxury carnelian ornaments, cotton, timber, and seals across land, rivers, and sea.',
                image: {
                  src: '/images/notes/c6-ss-ch6-lothal-dockyard.jpg',
                  alt: 'Massive baked-brick tidal dockyard basin measuring 217 m by 36 m at Lothal in Gujarat',
                  caption: 'Fig 2: Lothal’s 217 m × 36 m dockyard — longer than two football grounds — handled overseas maritime trade.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch6-carnelian-beads.jpg', alt: 'Reddish Harappan carnelian stone beads found as far away as Susa in Iran', caption: 'Drilled carnelian beads from Gujarat reached distant Mesopotamian sites like Susa.' },
                  { src: '/images/notes/c6-ss-ch6-harappan-seal.jpg', alt: 'Square steatite Harappan seal engraved with a bull and undeciphered script symbols', caption: 'Tiny heated steatite seals with animal figures and script helped traders mark goods.' }
                ],
                subsections: [
                  {
                    heading: 'Food, Cotton & Daily Objects',
                    points: [
                      '**Crops & First Cotton:** Harappans grew **barley, wheat, millets, rice, pulses, and vegetables**, used clay/wooden **ploughs** (terracotta model at Banawali), and were the **first people in Eurasia to cultivate cotton**.',
                      '**Diverse Cooking:** Chemical traces inside pots revealed **dairy products, turmeric, ginger, and banana**, alongside domesticated cattle and river/sea fish.',
                      '**Toys, Art & Symbolic Continuity:** Excavations uncovered stone gamesboards, clay whistles, bronze mirrors, chisels, stone weights, the **“Priest King”** statue, a **10.8 cm bronze “Dancing Girl”** wearing full-arm bangles (still worn in Gujarat & Rajasthan!), **namaste** terracotta figurines, **swastika** seals, the **Pashupati** three-faced deity seal, and a Lothal pot painting the **thirsty crow fable**!'
                    ]
                  },
                  {
                    heading: 'Why Did Harappan Cities Decline (~1900 BCE)?',
                    points: [
                      '**No Warfare or Invasion:** Zero evidence of an army, swords of war, or violent destruction — Harappan society was remarkably **peaceful**.',
                      '**Climate Aridity (~2200 BCE) & Drying Sarasvatī:** Reduced rainfall weakened farming harvests, while the central **Sarasvatī basin dried up** (forcing rapid abandonment of **Kalibangan & Banawali**).',
                      '**Return to Rural Life:** Without city food surpluses, civic administration dissolved and inhabitants dispersed into smaller farming villages — passing Harappan crafts, weights, gestures, and cultural ideas down into later Indian history.'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Page 90 Let’s Explore: Match Harappan cities with their modern state / region!',
                  answer: '**Dholavira** → Gujarat • **Harappa** → Punjab (Pakistan) • **Kalibangan** → Rajasthan • **Mohenjo-daro** → Sindh (Pakistan) • **Rakhigarhi** → Haryana.'
                }
              }
            ],
            comparisonTable: {
              title: 'Major Harappan / Indus-Sarasvatī Cities & Their Highlights',
              headers: ['Site / City', 'Modern Region', 'Standout Archaeological Discovery'],
              rows: [
                ['Harappa', 'Punjab (Pakistan)', 'First site excavated (1920–21); gave the civilisation the name "Harappan"'],
                ['Mohenjo-daro', 'Sindh (Pakistan)', 'Great Bath (12 × 7 m, bitumen waterproofed), ~700 brick wells, bronze "Dancing Girl"'],
                ['Dholavira', 'Gujarat (Rann of Kutch)', 'Three city zones, stone-built foundations, six large water reservoirs (33 m long)'],
                ['Lothal', 'Gujarat (coastal)', 'Massive 217 × 36 m brick dockyard for sea trade, street drainage, "thirsty crow" painted pot'],
                ['Rakhigarhi', 'Haryana', 'Major city in the fertile Sarasvatī basin'],
                ['Kalibangan & Banawali', 'Rajasthan & Haryana', 'Wide lower-town streets (Kalibangan) & terracotta plough model (Banawali)']
              ]
            },
            visualTimeline: [
              { era: '~4000–3500 BCE', event: 'Farming villages flourish along Indus plains; first cities emerge in **Mesopotamia** & **Egypt**.' },
              { era: '~2600 BCE', event: 'Towns grow into planned cities across the Indus-Sarasvatī region (**First Urbanisation of India**).' },
              { era: '~2200 BCE', event: 'Global climate shift brings **reduced rainfall and drier conditions**.' },
              { era: '~1900 BCE', event: 'Sarasvatī river central basin dries up; major cities gradually abandoned as people return to rural life.' }
            ],
            glossary: [
              { term: 'Civilisation', meaning: 'An advanced stage of human society featuring governance, planned towns, writing, trade, crafts, culture, and surplus farming.' },
              { term: 'Fortification', meaning: 'Massive protective wall built around a settlement or upper town.' },
              { term: 'Reservoir', meaning: 'Large artificial or rock-cut basin constructed to harvest and store water.' },
              { term: 'Bitumen', meaning: 'Natural tar used by Harappans to make Mohenjo-daro’s Great Bath watertight.' },
              { term: 'Steatite', meaning: 'Soft stone carved into tiny seals and hardened by heating for trade identification.' },
              { term: 'First Urbanisation', meaning: 'The growth of India’s earliest planned brick cities around 2600–1900 BCE.' }
            ],
            takeaways: [
              'A **civilisation** combines governance, planned cities, diverse crafts, internal/external trade, writing, culture, and productive agriculture.',
              'The **Harappan / Indus-Sarasvatī Civilisation (c. 2600–1900 BCE)** pioneered grid cities, **covered street drains**, **Mohenjo-daro’s Great Bath**, **Dholavira’s reservoirs**, and **Lothal’s sea dockyard**.',
              'Harappans grew Eurasia’s **first cotton**, cooked with **turmeric and ginger**, mastered **bronze**, drilled **carnelian beads**, and carried zero trace of war armies.',
              'Decline around **1900 BCE** resulted from **drier climate and drying of the Sarasvatī river**, dispersing families back to villages while preserving cultural traditions.'
            ]
          },
          questions: [
            {
              id: 'c6-ss-6-bq1',
              exercise: 'The Big Questions • Q1, Q2 & Q3',
              question: 'What is a civilisation, what was the earliest civilisation of the Indian Subcontinent, and what were its major achievements?',
              concept: 'India’s First Urbanisation united advanced rural farming with unprecedented urban engineering and craft networks.',
              steps: [
                { title: '1. What Is a Civilisation?', text: 'An advanced society possessing 7 core traits: administration, planned towns/drainage, varied crafts, internal & external trade, writing, cultural/artistic expression, and surplus agriculture.' },
                { title: '2. Earliest Civilisation', text: 'The Harappan / Indus / Indus-Sarasvatī Civilisation (mature phase c. 2600–1900 BCE) across modern Pakistan and northwestern/western India.' },
                { title: '3. Major Achievements', text: 'Fortified grid towns with baked-brick houses and covered drains, Great Bath & 700 wells at Mohenjo-daro, 33 m reservoirs at Dholavira, 217 m Lothal dockyard, Eurasia’s first cotton cultivation, bronze metallurgy, carnelian beads, and standardised stone weights & seals.' }
              ],
              answer: 'A civilisation is an advanced society with governance, cities, crafts, trade, writing, culture, and surplus farming. The earliest in the Subcontinent was the Indus-Sarasvatī (Harappan) Civilisation (2600–1900 BCE), renowned for planned grid towns, drainage, Great Bath, Dholavira reservoirs, Lothal dockyard, cotton, bronze crafts, and peaceful commerce.'
            },
            {
              id: 'c6-ss-6-ex1',
              exercise: "Let's Explore (Pages 87, 90, 96, 97 & 102) • Professions, City Match, Harappan Meal & Dancing Girl",
              question: 'Complete these key exploration activities: (a) Match Harappan cities with modern states/regions; (b) What dish could you cook in a Harappan kitchen from scientific pot evidence? (c) What cultural continuity do the "Dancing Girl" bangles and "namaste" figure show?',
              concept: 'Archaeological residues and figurines link Harappan daily life directly to living Indian traditions.',
              steps: [
                { title: '(a) Harappan Cities Matched to Modern Regions', text: 'Dholavira → Gujarat  |  Harappa → Punjab (Pakistan)  |  Kalibangan → Rajasthan  |  Mohenjo-daro → Sindh (Pakistan)  |  Rakhigarhi → Haryana.' },
                { title: '(b) Sample Harappan Kitchen Meal', text: 'Since Harappans grew wheat, barley, millets, pulses, and vegetables and pot residues show dairy, turmeric, ginger, and banana alongside fish, we could cook barley-wheat flatbread or lentil stew (dal) spiced with turmeric and ginger, plus banana/curd!' },
                { title: '(c) Cultural Continuity', text: 'The bronze "Dancing Girl" wears bangles all the way up one arm — an adornment style still worn by women in Gujarat and Rajasthan — while terracotta figures show "namaste" greetings and seals depict swastikas.' }
              ],
              answer: '(a) Dholavira–Gujarat, Harappa–Punjab, Kalibangan–Rajasthan, Mohenjo-daro–Sindh, Rakhigarhi–Haryana. (b) Wheat/barley rotis with pulse/vegetable curry seasoned with turmeric and ginger, dairy, and banana. (c) Full-arm bangles, namaste posture, swastika symbol, and the "thirsty crow" fable survive into modern Indian culture.'
            },
            {
              id: 'c6-ss-6-q1',
              exercise: 'Questions, Activities & Projects (Page 104) • Q1',
              question: 'Why does the civilisation studied in this chapter have several names? Discuss their significance.',
              concept: 'Archaeological naming evolved over a century as new excavations widened the civilisation’s known geography.',
              steps: [
                { title: '1. Harappan Civilisation', text: 'Harappa (Pakistan’s Punjab) was the very first city of this culture excavated in 1920–21, so historians follow the custom of naming a culture after its first type-site.' },
                { title: '2. Indus Valley / Indus Civilisation', text: 'Early discoveries in the 1920s clustered near the Indus river plains (Harappa, Mohenjo-daro).' },
                { title: '3. Indus-Sarasvatī / Sindhu-Sarasvatī Civilisation', text: 'Later surveys proved most cities lay beyond the Indus alone, stretching densely along the ancient Sarasvatī river basin (Ghaggar-Hakra in India/Pakistan) from Haryana and Rajasthan to Gujarat.' }
              ],
              answer: 'It is called Harappan (after Harappa, first excavated site), Indus (early sites along the Indus), and Indus-Sarasvatī / Sindhu-Sarasvatī (because dense settlements like Rakhigarhi and Kalibangan thrived along the ancient Sarasvatī river basin too).'
            },
            {
              id: 'c6-ss-6-q2',
              exercise: 'Questions, Activities & Projects (Page 104) • Q2',
              question: 'Write a brief report (150 to 200 words) summing up some of the achievements of the Indus-Sarasvatī civilisation.',
              concept: 'Summarise urban design, hygiene, agriculture, trade, and peaceful society cleanly.',
              steps: [
                { title: 'Structured Report Summary', text: 'Flourishing between 2600 and 1900 BCE across northwest India and Pakistan, the Indus-Sarasvatī (Harappan) Civilisation pioneered India’s First Urbanisation. Its cities — including Harappa, Mohenjo-daro, Dholavira, Rakhigarhi, Kalibangan, and Lothal — featured wide grid-pattern streets, fortified upper towns, and uniform baked bricks even in ordinary homes. Sanitation stood centuries ahead of its time: nearly every house had private bathing areas feeding covered underground street drains, and Mohenjo-daro alone maintained about 700 wells alongside its bitumen-waterproofed Great Bath. Dholavira engineered stone reservoirs up to 33 metres long for arid seasons. Rural farms fed cities with wheat, barley, pulses, spices (turmeric, ginger), and Eurasia’s earliest cotton. Skilled artisans drilled carnelian beads, cast bronze tools and figurines, engraved steatite animal seals, used standardised weights, and shipped exports from Lothal’s 217-metre dockyard to Oman and Iran — all while living peacefully with no evidence of warfare.' }
              ],
              answer: 'Report (c. 160 words): Flourishing c. 2600–1900 BCE, the Indus-Sarasvatī Civilisation achieved remarkable town planning, sanitation, agriculture, and overseas trade without warfare. Grid-laid cities such as Mohenjo-daro, Harappa, Dholavira, Rakhigarhi, and Lothal combined baked-brick homes with private bathrooms and covered underground street drains. Dholavira harvested rainwater in 33 m rock-cut reservoirs, while Mohenjo-daro sustained ~700 brick wells and the waterproof Great Bath. Farmers grew Eurasia’s first cotton alongside grains, pulses, turmeric, and ginger. Artisans produced bronze figurines, bangles, drilled carnelian beads, standardised weights, and steatite seals, exporting goods overseas via Lothal’s giant 217 × 36 m dockyard — establishing civic standards that still inspire modern cities.'
            },
            {
              id: 'c6-ss-6-q3',
              exercise: 'Questions, Activities & Projects (Page 104) • Q3',
              question: 'Imagine you have to travel from the city of Harappa to Kalibangan. What are your different options? Estimate the time each might take.',
              concept: 'Compare ancient Harappan transport (~350–400 km southeast across Punjab–Rajasthan plains) with modern transport.',
              steps: [
                { title: 'Option 1: Harappan Era (c. 2200 BCE) — Bullock Cart / Foot & River', text: 'By ox/bullock cart or walking along river routes (~20–25 km/day), the ~350–400 km overland journey would take roughly 15 to 20 days; small wooden river boats along Sutlej/Sarasvatī channels could speed portions of cargo.' },
                { title: 'Option 2: Today’s Transport', text: 'By modern train or highway car (avg 60 km/hr), the same distance across Punjab and northern Rajasthan takes only about 6 to 7 hours.' }
              ],
              answer: 'In Harappan times: ~15–20 days walking or by bullock cart (with partial river-boat sections along tributaries). Modern times: ~6–7 hours by road or rail.'
            },
            {
              id: 'c6-ss-6-q4',
              exercise: 'Questions, Activities & Projects (Page 104) • Q4',
              question: 'Imagine a Harappan man or woman being transported to an average kitchen in today’s India. What are the four or five biggest surprises awaiting them?',
              concept: 'Contrast Harappan clay pots, copper/bronze vessels, and wood fires against modern kitchen energy and global ingredients.',
              steps: [
                { title: '1. Instant Fuel & Electricity (LPG Gas, Induction, Fridge, Mixer)', text: 'Pressing a knob to light a stove or preserving milk cold inside a refrigerator without firewood or daily clay-pot cooling would astonish them.' },
                { title: '2. Running Tap Water & Stainless Steel / Plastic Utensils', text: 'Indoor piped taps with filters and shiny steel/non-stick cookware instead of hand-drawn well water and terracotta/bronze pots.' },
                { title: '3. New-World Crops (Potatoes, Tomatoes, Chillies)', text: 'Chilli, potato, and tomato reached India thousands of years later — Harappans cooked with turmeric and ginger instead!' },
                { title: '4. Packed & Sealed Processed Foods', text: 'Packet salt, sealed oils, tea/coffee, and glass/plastic jars.' }
              ],
              answer: 'Top 5 surprises: (1) LPG stoves and microwaves replacing firewood; (2) refrigerators, mixers, and piped indoor taps; (3) stainless-steel, glass, and plastic utensils; (4) ingredients introduced centuries later like chillies, potatoes, and tomatoes; (5) packaged spice jars and electric kitchen lighting.'
            },
            {
              id: 'c6-ss-6-q5',
              exercise: 'Questions, Activities & Projects (Page 104) • Q5',
              question: 'Looking at all the pictures in this chapter, make a list of the ornaments, gestures, or objects that still feel familiar in the 21st century.',
              concept: 'Everyday objects and gestures highlight unbroken cultural continuity over 4,000 years.',
              steps: [
                { title: 'Ornaments & Grooming', text: 'Full-arm stacked bangles (like the "Dancing Girl", still common in Gujarat & Rajasthan), terracotta/carnelian beads, necklaces, and combs.' },
                { title: 'Gestures & Cultural Motifs', text: 'The hands-folded "namaste" terracotta figurine, the auspicious swastika symbol, and the "thirsty crow" fable illustrated on a Lothal jar.' },
                { title: 'Everyday Tools & Toys', text: 'Earthern pots (matkas), wooden/metal plough shapes, terracotta whistles, board games (like chausar/dice), mirrors, and frying pans.' }
              ],
              answer: 'Ornaments: arm-length bangles, carnelian beads, combs; Gestures/Symbols: namaste greeting, swastika seal, thirsty-crow story; Objects: terracotta pots, ploughs, chisels, whistles, mirrors, and stone board games.'
            },
            {
              id: 'c6-ss-6-q6',
              exercise: 'Questions, Activities & Projects (Page 104) • Q6',
              question: 'What mindset does the system of reservoirs at Dholavira reflect?',
              concept: 'Engineering six interconnected stone reservoirs in arid Kutch required long-term foresight and collective civic discipline.',
              steps: [
                { title: 'Water Conservation & Foresight', text: 'Living in semi-arid Rann of Kutch, Dholavira’s planners treated every drop of seasonal rain as precious, building massive stone and rock-cut reservoirs (up to 33 m long).' },
                { title: 'Organised Civic Cooperation', text: 'Connecting reservoirs with underground drains and maintaining/desilting them regularly proves coordinated municipal planning, engineering skill, and concern for future generations.' }
              ],
              answer: 'It reflects deep environmental awareness, respect for water conservation in a dry region, long-term urban planning, scientific engineering, and strong community cooperation.'
            },
            {
              id: 'c6-ss-6-q7',
              exercise: 'Questions, Activities & Projects (Page 104) • Q7 & Q8',
              question: 'Discuss the implications of ~700 maintained brick wells in Mohenjo-daro and why it is often said that the Harappans had a high civic sense.',
              concept: 'Shared cleanliness, uniform street planning, and public water maintenance reflect strong civic responsibility.',
              steps: [
                { title: 'Implications of 700 Brick Wells (Q7)', text: 'Building and cleaning ~700 brick wells across centuries points to reliable access to clean drinking water for all citizens (not just elites), continuous municipal upkeep, and high public-health awareness.' },
                { title: 'High Civic Sense vs Modern Cities (Q8)', text: 'Covered underground street drains, clean wide streets, equal quality construction across small and big houses, and zero encroachment show strong civic discipline. Compared with modern Indian cities—which still struggle with open littering, clogged drains, and water pollution—we can learn a lot from Harappan urban discipline.' }
              ],
              answer: 'About 700 well-kept wells prove inclusive water access and multi-century civic management. Covered drains, planned streets, and equal brick standards reflect extraordinary Harappan civic sense — a vital lesson against littering and poor drainage in modern cities.'
            }
          ],
          quiz: [
            { q: 'Approximately around what period did planned cities flourish in India’s "First Urbanisation" (Harappan mature phase)?', options: ['500 BCE – 100 CE', '2600 BCE – 1900 BCE', '12,000 BCE – 8000 BCE', '500 CE – 1000 CE'], correct: 1, explanation: 'Harappan villages grew into planned urban cities around 2600 BCE and declined around 1900 BCE.' },
            { q: 'Why was Harappa’s name given to the whole civilisation?', options: ['It was the largest city by population', 'It was the first site of this civilisation excavated (1920–21)', 'It lay farthest south', 'It was built exclusively of stone'], correct: 1, explanation: 'Harappa (now in Pakistan’s Punjab) was the first site excavated over a century ago.' },
            { q: 'What is the modern seasonal name of the ancient Sarasvatī river across India and Pakistan?', options: ['Yamuna-Chambal', 'Ghaggar-Hakra', 'Narmada-Tapi', 'Sutlej-Beas'], correct: 1, explanation: 'The dried Sarasvatī corresponds to today’s seasonal Ghaggar river in India and Hakra in Pakistan.' },
            { q: 'How did Harappans make Mohenjo-daro’s "Great Bath" (12 × 7 m) waterproof?', options: ['Plastic sheets', 'Applying natural bitumen (a form of tar) over carefully laid bricks', 'Concrete cement', 'Copper plates'], correct: 1, explanation: 'Carefully laid bricks were sealed using natural bitumen to prevent water leakage.' },
            { q: 'How many distinct town zones did Dholavira have (unlike the usual two zones)?', options: ['One zone only', 'Three distinct zones (Upper, Middle, Lower)', 'Five circular zones', 'Only a dockyard'], correct: 1, explanation: 'Dholavira had three zones — Castle/upper town, middle town, and lower town — mostly on stone foundations.' },
            { q: 'How long was the largest rock-cut water reservoir discovered at Dholavira?', options: ['7 metres', '15 metres', '33 metres', '217 metres'], correct: 2, explanation: 'Dholavira’s largest stone/rock-cut reservoir measured 33 metres in length (Lothal’s dockyard measured 217 m).' },
            { q: 'Harappans were the FIRST people in Eurasia known to grow which fibre crop?', options: ['Jute', 'Cotton', 'Silk', 'Flax'], correct: 1, explanation: 'Archaeology confirms Harappans were the first in Eurasia to cultivate cotton and weave cotton cloth.' },
            { q: 'What two metals did Harappans combine to manufacture harder bronze tools and figurines?', options: ['Iron and gold', 'Copper and tin', 'Silver and zinc', 'Lead and iron'], correct: 1, explanation: 'Adding tin to soft copper creates harder bronze.' },
            { q: 'Where were reddish Harappan carnelian beads and an ivory comb discovered abroad, proving long-distance trade?', options: ['Britain and China', 'Susa (Iran) and the coast of Oman', 'Japan and Australia', 'Rome and Athens'], correct: 1, explanation: 'Harappan carnelian beads were excavated at Susa (Iran) and an ivory comb on Oman’s coast.' },
            { q: 'What are the two main reasons historians/archaeologists agree caused Harappan cities to decline around 1900 BCE?', options: ['Invasion and atomic war', 'Drier climate (~2200 BCE) & drying of the central Sarasvatī river basin', 'Earthquakes in South India', 'Sudden glacier expansion'], correct: 1, explanation: 'No warfare evidence exists; drier climate and the drying up of the Sarasvatī led residents back to rural farming.' }
          ]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'India’s Cultural Roots',
          summary: 'Exploring ancient spiritual and philosophical streams—the Vedas and Upanishads, Vedanta, Yoga, Buddhism, Jainism, and folk & tribal traditions—that shaped India’s cultural roots.',
          formulas: [
            '4 Vedas: Rigveda, Yajurveda, Samaveda, Atharvaveda ("Ekam sat vipra bahudha vadanti")',
            '1st Millennium BCE Schools: Vedanta, Buddhism (Siddhartha Gautama), Jainism (Mahavira), Yoga, Charvaka',
            'Jain Core Principles: Ahimsa (non-violence), Aparigraha (detachment), Anekantavada (many aspects of truth)'
          ],
          notes: {
            openingQuote: {
              text: '“That which cannot be stolen; that which cannot be confiscated by rulers; … that which is not a burden as it does not weigh anything; that which, though it is used, only grows every day — that is the greatest wealth of all, the wealth of true knowledge.”',
              source: 'Subhāṣhita (Wise Saying) — NCERT Class 6 Chapter 7'
            },
            heroGallery: [
              { src: '/images/notes/c6-ss-ch7-trio-rishi.jpg', alt: 'Sculpture of a rishi from Hampi, Karnataka', caption: 'A rishi (Hampi, Karnataka)', w: 457, h: 520 },
              { src: '/images/notes/c6-ss-ch7-trio-buddha.jpg', alt: 'Statue of the Buddha from Bhutan', caption: 'The Buddha (Bhutan)', w: 456, h: 520 },
              { src: '/images/notes/c6-ss-ch7-trio-mahavira.jpg', alt: 'Sculpture of Mahāvīra from Bihar', caption: 'Mahāvīra (Bihar)', w: 444, h: 520 }
            ],
            sections: [
              {
                title: '1. The Richness of Indian Culture',
                intro: 'Indian culture is several millennia old. Like any ancient banyan tree, deep roots nurture a single common trunk, and from that trunk grow many vibrant branches.',
                image: {
                  src: '/images/notes/c6-ss-ch7-banyan-roots.jpg',
                  alt: 'Banyan tree diagram illustrating India’s Cultural Roots',
                  caption: 'Fig 1: Like an ancient banyan tree, India’s shared cultural trunk nourishes art, science, yoga, Buddhism, and Jainism.'
                },
                definition: {
                  term: 'Schools of Thought',
                  text: 'Groups of thinkers or spiritual seekers who share similar ideas about human life, society, and the universe.'
                },
                marginTerms: [
                  { term: 'Spiritual', meaning: 'Concerned with the spirit or soul (ātman); seeking a deeper dimension beyond our ordinary personality.' },
                  { term: 'Seeker', meaning: 'Someone searching for the deeper truths of life — a sage, saint, yogi, or philosopher.' }
                ],
                subsections: [
                  {
                    heading: 'Roots, Trunk & Branches',
                    points: [
                      '**Deep Roots:** Shared ancient traditions — archaeologists trace some roots back to the **Indus / Harappan / Sindhu-Sarasvatī civilisation**.',
                      '**Common Trunk:** Foundational values shared across traditions (**truth, dharma, karma, and compassion**).',
                      '**Many Branches:** Art, literature, science, medicine, religion, governance, martial arts, and philosophical schools.'
                    ]
                  }
                ]
              },
              {
                title: '2. The Vedas and Vedic Culture',
                intro: 'The Vedas are India’s oldest texts and among the most ancient in the world. For millennia, they lived not in books, but in flawless oral memory.',
                image: {
                  src: '/images/notes/c6-ss-ch7-vedas-gurukul.jpg',
                  alt: 'Ancient Gurukul where a rishi and rishika teach students beside a river with sacred fire and palm-leaf scrolls',
                  caption: 'Fig 2: Rishis and rishikas taught Vedic hymns orally in open-air learning centres long before they were written down.'
                },
                definition: {
                  term: 'Veda (from Sanskrit "vid")',
                  text: 'Means "knowledge" (hence vidyā). The Vedas consist of thousands of hymns — prayers in the form of poems and songs.'
                },
                dontMiss: {
                  label: "Don't Miss Out",
                  text: 'Because Vedic hymns were memorised through rigorous training across **100–200 generations** with hardly any alterations, in **2008**, **UNESCO** recognised Vedic chanting as *“a masterpiece of the oral and intangible heritage of humanity.”*'
                },
                marginTerms: [
                  { term: 'UNESCO', meaning: 'United Nations Educational, Scientific and Cultural Organization — promotes dialogue through education, science, and culture.' },
                  { term: 'Cosmos', meaning: 'The world or universe understood as an ordered and harmonious system.' },
                  { term: 'Worldview', meaning: 'A distinct understanding of the world, its origin, and how it works.' },
                  { term: 'Healer', meaning: 'Someone who uses traditional practices to relieve or cure diseases.' }
                ],
                subsections: [
                  {
                    heading: 'The Four Vedas',
                    table: {
                      headers: ['No.', 'Veda', 'Key Focus'],
                      rows: [
                        ['1', 'Ṛig Veda', 'Oldest of the four Vedas (composed est. 5th–2nd millennium BCE); hymns praising deities and cosmic order.'],
                        ['2', 'Yajur Veda', 'Liturgical prayers and formulas used during yajñas (sacred offerings).'],
                        ['3', 'Sāma Veda', 'Chants and melodies set to music, largely drawn from the Rig Veda.'],
                        ['4', 'Atharva Veda', 'Everyday prayers, healing wisdom, and practical hymns.']
                      ]
                    }
                  },
                  {
                    heading: 'Composers, Deities & Core Values',
                    points: [
                      '**Sapta Sindhava:** Hymns were composed in early Sanskrit in the **Sapta Sindhava** region by **rishis** (male sages) and **rishikas** (female sages).',
                      '**Deities & Ṛitam:** Addressed to **Indra, Agni, Varuṇa, Mitra, Sarasvatī,** and **Uṣhas**, who sustained **ṛitam** (*truth and cosmic order*).',
                      '**Truth as One:** All gods and goddesses were viewed as names of one supreme reality.'
                    ],
                    quote: {
                      style: 'scroll',
                      text: '“ekam sat viprā bahudhā vadanti…” — The Existent [supreme reality] is one, but sages give it many names.\n\n“Come together, speak together; common be your mind, may your thoughts agree… United be your purpose, united your heart!”',
                      source: 'Ṛig Veda Mantras (Truth & Unity)'
                    }
                  },
                  {
                    heading: 'Early Vedic Society',
                    points: [
                      '**Janas (Clans):** Organised into over **30 clans** in northwest India, including the **Bharatas, Purus, Kurus, Yadus,** and **Turvaśhas**.',
                      '**Governance Clues:** Mentions **rājā** (king/ruler) and collective gatherings called **sabhā** and **samiti**.',
                      '**Occupations:** Agriculturist, weaver, potter, builder, carpenter, healer, dancer, barber, and priest.'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Quick Check: Who composed the Vedic hymns, and why did UNESCO honour Vedic chanting in 2008?',
                  answer: 'They were composed orally in early Sanskrit by rishis (male sages) and rishikas (female sages). UNESCO honoured Vedic chanting in 2008 because it was transmitted accurately by memory across 100–200 generations.'
                }
              },
              {
                title: '3. Vedic Schools, Upanishads & Yoga',
                intro: 'Vedic culture developed rituals (yajñas) often centred on Agni (fire). Later, thinkers shifted focus inward in the Upaniṣhads to explore consciousness, rebirth, and the Self.',
                marginTerms: [
                  { term: 'Consciousness', meaning: 'The state or quality of being aware — for instance, inner self-awareness.' },
                  { term: 'Yajña (Yagya)', meaning: 'A Vedic ritual or sacred offering (often to Agni) for individual or community wellbeing.' }
                ],
                subsections: [
                  {
                    heading: 'Upanishads, Vedanta & Yoga',
                    points: [
                      '**Karma & Rebirth:** The **Upaniṣhads** introduced **rebirth** (*taking birth again and again*) and **karma** (*our actions and their results*).',
                      '**Brahman & Ātman:** **Vedanta** teaches everything is one divine essence called **brahman** (not god Brahmā) or **tat** (*That*), and every being holds the **ātman** (*Self*), ultimately one with brahman.',
                      '**Yoga & Hinduism:** **Yoga** emerged in the early 1st millennium BCE to realise brahman within one’s consciousness; together these schools formed the base of **Hinduism**.'
                    ],
                    quote: {
                      style: 'scroll',
                      text: '“aham brahmāsmi” (I am divine) • “tat tvam asi” (You are That)\n“sarve bhavantu sukhinaḥ” — May all creatures be happy and free from sorrow.',
                      source: 'Upanishadic Mantras & Universal Prayer'
                    }
                  },
                  {
                    heading: '3 Illustrated Upanishadic Stories (Importance of Questioning)',
                    miniStories: [
                      {
                        image: '/images/notes/c6-ss-ch7-shvetaketu.jpg',
                        title: '1. Śhvetaketu & the Seed of Reality (Chhāndogya Upaniṣhad)',
                        text: 'Returning proud after 12 years at a gurukula, Śhvetaketu couldn’t answer his father Rishi Uddālaka Āruṇi’s questions on brahman. Splitting a tiny banyan seed (holding a huge future tree) and pointing to clay pots made from one clay, Uddālaka taught: “You are That, Śhvetaketu.”'
                      },
                      {
                        image: '/images/notes/c6-ss-ch7-nachiketa-yama.jpg',
                        title: '2. Nachiketa & His Quest (Kaṭha Upaniṣhad)',
                        text: 'Given by an angry father to Yama (god of death), young Nachiketa waited patiently and persistently asked what happens after death. Impressed, Yama taught that the ātman (Self) is neither born nor dies — it is immortal.'
                      },
                      {
                        image: '/images/notes/c6-ss-ch7-gargi-yajnavalkya.jpg',
                        title: '3. Debate of Gārgī & Yājñavalkya (Bṛihadāraṇyaka Upaniṣhad)',
                        text: 'At King Janaka’s court debate, renowned sage Yājñavalkya defeated many scholars until rishika Gārgī persistently questioned him on the universe and brahman — prompting him to explain how brahman sustains rivers, seasons, and all creation.'
                      }
                    ]
                  }
                ]
              },
              {
                title: '4. Buddhism & Jainism (1st Millennium BCE)',
                intro: 'Other schools emerged that did not accept the authority of the Vedas and built their own paths centred on ahimsa, inner discipline, and ending suffering.',
                gallery: [
                  { src: '/images/notes/c6-ss-ch7-buddha-teaching-panel.jpg', alt: '1,800-year-old stone relief panel showing the Buddha teaching', caption: '1,800-year-old stone panel: The Buddha teaching', w: 780, h: 581 },
                  { src: '/images/notes/c6-ss-ch7-mahavira-painting.jpg', alt: 'Traditional painting of Mahāvīra', caption: 'Traditional painting of Vardhamāna Mahāvīra', w: 451, h: 560 }
                ],
                marginTerms: [
                  { term: 'Ascetic', meaning: 'Someone who practises rigorous self-discipline to attain higher consciousness.' },
                  { term: 'Attachment', meaning: 'Having an emotional bond with someone or something through sentiment or habit.' },
                  { term: 'Monk & Nun', meaning: 'A man (bhikṣhu) or woman (bhikṣhuṇī) who gives up worldly life under strict vows for spiritual pursuits.' },
                  { term: 'Sangha', meaning: 'The Buddhist monastic community dedicated to practising and spreading the Buddha’s teachings.' }
                ],
                dontMiss: {
                  label: "Don't Miss Out",
                  text: 'The word **“Jain”** (*jaina*) comes from **jina**, meaning **“conqueror”** — not conquering lands or enemies, but conquering **ignorance and attachments** to attain enlightenment.'
                },
                subsections: [
                  {
                    heading: 'Buddhism — Life & Teachings of the Buddha',
                    points: [
                      '**Prince to Seeker:** Born **Siddhārtha Gautama** in **Lumbini** (Nepal, ~**560 BCE**), he saw an old man, a sick man, a dead body, and a calm ascetic at age **29**, and left palace life.',
                      '**Bodh Gaya:** Meditating under a **pipal tree** at **Bodh Gaya** (Bihar), he attained enlightenment and realised **avidyā (ignorance)** and **attachment** cause suffering.',
                      '**Inner Purity & Sangha:** Taught **ahimsa** (*non-hurting*) and founded the **Sangha** of monks and nuns.'
                    ],
                    quote: {
                      style: 'scroll',
                      text: '“Not by water is one made pure, though many people may bathe here [in sacred rivers]. But one is pure in whom truth and dharma reside. Conquering oneself is greater than conquering a thousand men on the battlefield a thousand times.”',
                      source: 'Saying of the Buddha'
                    }
                  },
                  {
                    heading: 'Jainism — Mahāvīra & the Three Core Pillars',
                    points: [
                      '**Life of Mahāvīra:** Prince **Vardhamāna** (born early 6th c. BCE near **Vaiśhālī**, Bihar) left home at **30**, practised **12 years** of ascetic discipline, achieved infinite knowledge, and became **Mahāvīra** (*great hero*).',
                      '**Interdependence:** Jainism stresses that all creatures — from humans to invisible organisms — support one another and cannot survive alone.'
                    ],
                    table: {
                      headers: ['Core Principle', 'Meaning in Simple Words'],
                      rows: [
                        ['Ahimsa', 'Non-hurting in action AND thought — never harming, mistreating, or hating any living being.'],
                        ['Anekāntavāda', '“Not just one aspect” — truth has many perspectives and cannot be captured by a single statement.'],
                        ['Aparigraha', 'Non-possession — detaching from excess wealth and keeping only what is truly necessary.']
                      ]
                    }
                  },
                  {
                    heading: 'Stories with Moral Lessons & Heritage Sites',
                    miniStories: [
                      {
                        image: '/images/notes/c6-ss-ch7-bharhut-monkey-king.jpg',
                        title: 'Buddhist Jātaka Tale: The Monkey-King (Bharhut, M.P.)',
                        text: 'In a former birth, the Buddha was a monkey-king. When soldiers attacked his troop for divine tree fruits, he made his own body a bridge across a stream so every monkey could escape — sacrificing his life and inspiring the human king on a ruler’s duty.'
                      },
                      {
                        title: 'Jain Story of Transformation: Rohineya',
                        text: 'A skilled burglar overheard Mahāvīra’s sermon, later spotted a minister’s trap, felt deep remorse, confessed, returned all stolen treasures, and became a monk — showing right action and second chances.'
                      }
                    ],
                    gallery: [
                      { src: '/images/notes/c6-ss-ch7-jain-panel-delhi.jpg', alt: 'Jain temple panel in New Delhi showing a lioness and deer drinking peacefully', caption: 'Jain temple panel (New Delhi): Lion & cow/deer harmony', w: 820, h: 399 },
                      { src: '/images/notes/c6-ss-ch7-ellora-caves.jpg', alt: 'Rock-cut caves at Ellora, Maharashtra', caption: 'Ellora Caves (Maharashtra, 6th–10th c. CE): Hindu, Buddhist & Jain', w: 820, h: 443 }
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Quick Check: What causes human suffering according to the Buddha, and what are the three Jain pillars?',
                  answer: 'According to the Buddha, avidyā (ignorance) and attachment cause suffering. The three Jain pillars are Ahimsa (non-violence), Anekāntavāda (many-sided truth), and Aparigraha (non-possession).'
                }
              },
              {
                title: '5. Chārvāka School & Shared Cultural Trunk',
                intro: 'Ancient India nurtured wide freedom of thought — spiritual paths and materialist debates flourished side by side.',
                subsections: [
                  {
                    heading: 'Chārvāka (Lokāyata) & Common Roots',
                    points: [
                      '**Chārvāka (Lokāyata) School:** Held that only this material world exists and denied life after death. Though it faded with time, it reflects India’s intellectual diversity.',
                      '**The Shared Trunk:** Despite differences, **Vedic, Buddhist, and Jain** traditions shared **dharma**, **karma**, **rebirth**, and the quest to end suffering and ignorance.'
                    ]
                  }
                ]
              },
              {
                title: '6. Folk and Tribal Roots',
                intro: 'Alongside written and memorised scriptures, India’s cultural roots live deeply in oral folk traditions (common people) and tribal traditions.',
                image: {
                  src: '/images/notes/c6-ss-ch7-folk-tribal.jpg',
                  alt: 'Indian folk and tribal art landscape showing sacred mountains, forest, river, Sun and Moon, and community celebration',
                  caption: 'Fig 3: Folk and tribal communities hold forests, mountains, rivers, and trees sacred — deeply enriching Indian culture.'
                },
                definition: {
                  term: 'Tribe (Janjāti)',
                  text: 'A close-knit community of families or clans sharing common descent, culture, and language under a chief with no private property. Ancient India simply called them forest/mountain janas; India’s Constitution uses "tribes" / janjāti.'
                },
                subsections: [
                  {
                    heading: 'Demographics, Sacred Nature & Two-Way Exchange',
                    points: [
                      '**2011 Official Figures:** India recorded **705 tribes** (~**104 million people** — more than Australia and the UK combined). Outdated 19th-century biased terms like *“primitive”* have been abandoned.',
                      '**Sacred Peaks & Nature:** Natural elements are believed to hold consciousness — **Toda tribals** (Nilgiris, Tamil Nadu) consider **30+ peaks** homes of deities and won’t even point a finger at them.',
                      '**Two-Way Borrowing:** **Lord Jagannath** (Puri, Odisha) and **mother-goddesses** have tribal origins, while tribes created their own regional versions of the **Rāmāyaṇa** and **Mahābhārata**.'
                    ],
                    gallery: [
                      { src: '/images/notes/c6-ss-ch7-tribal-art-motif.jpg', alt: 'Traditional Indian tribal art motif with community circle around a central figure', caption: 'Traditional Indian tribal art motif', w: 520, h: 520 },
                      { src: '/images/notes/c6-ss-ch7-toda-elder.jpg', alt: 'A Toda elder from the Nilgiris, Tamil Nadu', caption: 'Toda elder (Nilgiri hills, Tamil Nadu)', w: 455, h: 520 }
                    ],
                    table: {
                      headers: ['Supreme Divinity', 'Community / Region', 'Significance'],
                      rows: [
                        ['Donyipolo', 'Tribes of Arunachal Pradesh', 'Combined Sun and Moon form revered as supreme god.'],
                        ['Khandoba', 'Parts of Central India', 'A higher divinity worshipped across regions.'],
                        ['Singbonga', 'Munda & Santhal (Eastern India)', 'Supreme creator deity believed to have created the world.']
                      ]
                    },
                    quote: {
                      text: '“That the tribal religions have been influenced by Hinduism is widely accepted, but it is equally true that Hinduism, not only in its formative phase but throughout its evolution, has been influenced by tribal religions.”',
                      source: 'André Béteille, Indian Sociologist'
                    }
                  }
                ],
                reviseBox: {
                  question: 'Quick Check: How did folk/tribal traditions and Hinduism enrich each other?',
                  answer: 'Through continuous two-way exchange: deities like Lord Jagannath and mother-goddesses have tribal roots, while tribes adopted Hindu epics into local versions — all united by reverence for sacred nature.'
                }
              }
            ],
            comparisonTable: {
              title: 'Exam Revision Table: Vedic Tradition vs Buddhism vs Jainism',
              headers: ['Feature', 'Vedic / Vedanta', 'Buddhism', 'Jainism'],
              rows: [
                ['Founder / Seers', 'Rishis & Rishikas (Vedas, Upanishads)', 'Siddhārtha Gautama (The Buddha)', 'Vardhamāna Mahāvīra'],
                ['Vedic Authority', 'Accepts authority of the Vedas', 'Does not accept Vedic authority', 'Does not accept Vedic authority'],
                ['Main Teachings', 'Ṛitam, Brahman & Ātman, Karma, Yoga', 'Overcome avidyā & attachment; Ahimsa & inner discipline', 'Ahimsa, Anekāntavāda, Aparigraha'],
                ['Key Terms / Places', '4 Vedas, Sabhā-Samiti, Tat Tvam Asi', 'Bodh Gaya, Sangha, Jātaka Tales', 'Vaiśhālī, Jina, Interdependence']
              ]
            },
            visualTimeline: [
              { era: '1500+ BCE', event: '**Vedic Hymns:** Ṛig Veda & early Vedic schools composed in Sapta Sindhava' },
              { era: 'c. 1000 BCE', event: '**Upaniṣhads & Yoga:** Rise of Vedanta, karma, rebirth, ātman & brahman' },
              { era: 'c. 560 BCE', event: '**Buddha & Mahāvīra:** Births in Lumbini & near Vaiśhālī; Ahimsa spreads' },
              { era: '6th–10th c. CE', event: '**Ellora Caves:** Hindu, Buddhist & Jain rock-cut caves carved in Maharashtra' },
              { era: '2008 CE', event: '**UNESCO Honour:** Vedic chanting recognised as Intangible Cultural Heritage' }
            ],
            timeline: [
              '5th–2nd Millennium BCE: Ṛig Veda hymns composed in Sapta Sindhava & transmitted orally',
              'Early 1st Millennium BCE: Upaniṣhads, Vedanta, and Yoga emerge from Vedic roots',
              'c. 560 BCE / Early 6th c. BCE: Births of Siddhārtha Gautama (Lumbini) & Mahāvīra (near Vaiśhālī)',
              '6th–10th Centuries CE: Rock-cut Hindu, Buddhist & Jain caves carved at Ellora (Maharashtra)',
              '2008 CE: UNESCO recognises Vedic chanting as Intangible Cultural Heritage of Humanity'
            ],
            glossary: [
              { term: 'Veda (vid)', meaning: 'Knowledge; India’s four oldest sacred texts (Ṛig, Yajur, Sāma, Atharva).' },
              { term: 'Ṛitam', meaning: 'Truth and cosmic order in human life and the universe.' },
              { term: 'Jana', meaning: 'Clan or social group in early Vedic society (e.g., Bharatas, Kurus).' },
              { term: 'Ātman & Brahman', meaning: 'Individual immortal Self (ātman) and one supreme divine essence (brahman).' },
              { term: 'Karma & Rebirth', meaning: 'Actions and their results, linked to taking birth again and again.' },
              { term: 'Ascetic', meaning: 'Someone who practises strict discipline to reach higher consciousness.' },
              { term: 'Ahimsa', meaning: 'Non-violence and non-hurting in both action and thought.' },
              { term: 'Anekāntavāda', meaning: 'Jain principle that truth has many sides and viewpoints.' },
              { term: 'Aparigraha', meaning: 'Non-possession; limiting oneself to what is truly needed.' },
              { term: 'Sangha', meaning: 'Buddhist community of monks (bhikṣhus) and nuns (bhikṣhuṇīs).' },
              { term: 'Chārvāka (Lokāyata)', meaning: 'Ancient materialist school believing only the physical world exists.' },
              { term: 'Tribe (Janjāti)', meaning: 'Close-knit community sharing descent, language, culture, and sacred bond with nature.' }
            ],
            takeaways: [
              '**Vedas & Upanishads:** India’s earliest texts gave rise to Vedanta (*ātman = brahman*) and Yoga.',
              '**Buddhism & Jainism:** Departed from Vedic authority and highlighted *ahimsa*, inner discipline, and ending ignorance.',
              '**Shared Trunk:** Despite differences, all three traditions shared *dharma, karma, rebirth*, and overcoming suffering.',
              '**Folk & Tribal Roots:** Sacred reverence for nature and continuous two-way cultural exchange enriched Indian civilisation.'
            ]
          },
          questions: [
            {
              id: 'c6-ss-7-bq1',
              exercise: 'The Big Questions (Page 105) • Q1',
              question: 'What are the Vedas? What is their message?',
              steps: [
                { title: 'The Four Vedas', text: 'There are four Vedas: the Rig Veda, the Yajur Veda, the Sama Veda, and the Atharva Veda.' },
                { title: 'Composers & Deities', text: 'They consist of thousands of hymns, poems, and songs composed by rishis (male sages) and rishikas (female sages), dedicated to deities like Indra, Agni, Varuna, Sarasvati, and many more.' },
                { title: 'Core Message', text: 'Besides spiritual knowledge, they convey the message that truth is divine and unity should prevail among individuals.' }
              ],
              answer: 'The Vedas are ancient sacred texts (Rig, Yajur, Sama, and Atharva Veda) containing hymns composed by rishis and rishikas; their message is that truth is divine and unity should prevail among individuals.'
            },
            {
              id: 'c6-ss-7-bq2',
              exercise: 'The Big Questions (Page 105) • Q2',
              question: 'What new schools of thought emerged in India in the 1st millennium BCE? What are their core principles?',
              steps: [
                { title: '(i) Vedanta', text: 'Emphasizes that everything in the universe—humans, nature, plants, and animals—originates from one ultimate reality called Brahman.' },
                { title: '(ii) Buddhism', text: 'Founded by Buddha, this philosophy is based on the belief that practicing ahimsa and inner discipline can eliminate human suffering.' },
                { title: '(iii) Jainism', text: 'Founded by Mahavira, it emphasizes the interconnectedness and interdependence of all living beings and advocates detachment from material possessions.' },
                { title: '(iv) Yoga', text: 'Aims to achieve the realization of Brahman in one’s consciousness through practices like meditation, physical postures, and breathing techniques.' }
              ],
              answer: 'The major schools that emerged in the 1st millennium BCE are Vedanta (everything originates from Brahman), Buddhism (ahimsa and inner discipline end suffering), Jainism (interdependence of all beings and detachment), and Yoga (realization through meditation, postures, and breath).'
            },
            {
              id: 'c6-ss-7-bq3',
              exercise: 'The Big Questions (Page 105) • Q3',
              question: 'What is the contribution of folk and tribal traditions to Indian culture?',
              steps: [
                { title: 'Sacred Nature Worship', text: 'Folk traditions worship natural elements such as mountains, rivers, trees, plants, and animals, considering them sacred.' },
                { title: 'Tribal Roots in Hinduism', text: 'Tribal communities have their own deities, concepts, legends, and rituals, many of which later became integral parts of Hinduism (for instance, Lord Jagannath and several forms of mother goddesses were originally tribal deities).' }
              ],
              answer: 'Folk and tribal beliefs immensely enriched Indian culture through the sacred worship of nature (mountains, rivers, trees, animals) and by contributing deities, legends, and rituals—such as Lord Jagannath and mother goddesses—into wider Indian traditions.'
            },
            {
              id: 'c6-ss-7-le1',
              exercise: "Let's Explore (Page 115) • Q1",
              question: 'Discuss the way the Buddha is depicted in the relief panel.',
              steps: [
                { title: 'Posture & Halo', text: 'He is shown in a standing posture, surrounded by his disciples, with a halo around his head and using hand gestures to impart his wisdom.' },
                { title: 'Disciples’ Reverence', text: 'The disciples are portrayed with folded hands, bowing in reverence as they attentively absorb the teachings of their master; some are shown holding offerings as a mark of respect.' }
              ],
              answer: 'The panel depicts Buddha standing with a halo around his head, using hand gestures to teach, while his disciples bow with folded hands and offerings in deep reverence.'
            },
            {
              id: 'c6-ss-7-le2',
              exercise: "Let's Explore (Page 115) • Q2",
              question: 'Can you name some states of India or some other countries where Buddhism is a major religion even today?',
              steps: [
                { title: 'Regions in India', text: 'Tripura, Mizoram, Sikkim, West Bengal, Maharashtra, Arunachal Pradesh, and Ladakh (Union Territory).' },
                { title: 'Countries Worldwide', text: 'Sri Lanka, Bhutan, Myanmar, Thailand, Cambodia, Laos, Japan, Vietnam, and Taiwan.' }
              ],
              answer: 'In India: Tripura, Mizoram, Sikkim, West Bengal, Maharashtra, Arunachal Pradesh, and Ladakh. Countries: Sri Lanka, Bhutan, Myanmar, Thailand, Cambodia, Laos, Japan, Vietnam, and Taiwan.'
            },
            {
              id: 'c6-ss-7-le3',
              exercise: "Let's Explore (Page 118) • Q1",
              question: 'Observe the Jain temple panel (New Delhi). What is striking about it? What messages does it carry?',
              steps: [
                { title: 'Striking Imagery', text: 'It portrays a lioness and a deer (predator and prey in the wild) drinking peacefully from the same vessel; it also shows a cub feeding on milk from a cow and a calf feeding from the lioness.' },
                { title: 'Core Message', text: 'All creatures can live in peace and harmony regardless of their roles in nature, reflecting the interconnection and interdependence of all living beings and a life free from violence.' }
              ],
              answer: 'Strikingly, a lioness and deer drink from the same vessel while a cub and calf nurse across species—conveying that all creatures are interconnected and can live in peace, harmony, and non-violence.'
            },
            {
              id: 'c6-ss-7-q1',
              exercise: 'Questions, Activities & Projects (Page 123) • Q1',
              question: 'If you were Nachiketa, what questions would you like to ask Yama? Write them down in 100–150 words.',
              steps: [
                { title: '(i)–(iii) Life, Death & Soul', text: '(i) How can one overcome the fear of death? (ii) How can one achieve freedom from the cycle of birth and death? (iii) What happens to the soul after the death of an individual?' },
                { title: '(iv)–(v) Detachment & Salvation', text: '(iv) How can one detach oneself from the material world? (v) What disciplines should one follow to attain salvation?' },
                { title: '(vi)–(vii) Afterlife & Karma', text: '(vi) Do heaven and hell exist? (vii) Does the soul have to suffer the consequences of bad karma?' }
              ],
              answer: 'If I were Nachiketa, I would ask Yama how to overcome the fear of death, achieve freedom from the cycle of birth and death, what happens to the soul after death, how to detach from material things, what disciplines lead to salvation, whether heaven and hell exist, and how bad karma affects the soul.'
            },
            {
              id: 'c6-ss-7-q2',
              exercise: 'Questions, Activities & Projects (Page 123) • Q2',
              question: 'Explain a few central ideas of Buddhism. Briefly comment upon them.',
              steps: [
                { title: '(i) Root of Suffering', text: 'Ignorance and attachment are the root causes of human suffering.' },
                { title: '(ii) Inner Discipline & Ahimsa', text: 'The practice of sincere inner discipline and non-violence is essential for enlightenment.' },
                { title: '(iii) Purity of the Soul', text: 'Purity of the soul can only be achieved through truthfulness and by following dharma.' },
                { title: '(iv) Self-Conquest', text: 'Conquering oneself is more difficult than defeating a thousand men on a battlefield a thousand times.' }
              ],
              answer: 'Buddhism’s central ideas are: ignorance and attachment cause suffering; inner discipline and non-violence lead to enlightenment; true purity comes through truthfulness and dharma; and conquering oneself is greater than conquering armies.'
            },
            {
              id: 'c6-ss-7-q3',
              exercise: 'Questions, Activities & Projects (Page 123) • Q3',
              question: 'Discuss in class the quotation of the Buddha which begins with “Not by water is one made pure, though many people may bathe here [in sacred rivers]” to make sure that its meaning has been understood by all.',
              steps: [
                { title: 'Meaning of the Quotation', text: 'People often engage in external rituals, such as bathing in sacred rivers, to purify their souls and rid themselves of past karmas.' },
                { title: 'True Internal Purity', text: 'The Buddha teaches that true internal purity cannot come from water alone—it is achieved only through truthfulness, righteousness, and following dharma.' }
              ],
              answer: 'This quotation highlights that bathing in sacred rivers alone cannot purify the soul; true internal purity comes only through truthfulness, righteousness, and following dharma.'
            },
            {
              id: 'c6-ss-7-q4',
              exercise: 'Questions, Activities & Projects (Page 123) • Q4',
              question: 'Explain a few central ideas of Jainism. Briefly comment upon them.',
              steps: [
                { title: '(i) Ahimsa', text: 'Refraining from physical violence against any person or animal and even avoiding ill feelings towards anyone.' },
                { title: '(ii) Aparigraha', text: 'Detachment from material possessions and limiting oneself to only what is truly necessary in life.' },
                { title: '(iii) Anekantavada', text: 'Truth has many aspects and cannot be fully described by any single statement.' },
                { title: '(iv) Interdependence of All Creatures', text: 'All living beings are interconnected and dependent on each other; they cannot survive without mutual support.' }
              ],
              answer: 'Central ideas of Jainism include Ahimsa (non-violence in action and thought), Aparigraha (detachment from possessions), Anekantavada (truth has many aspects), and the interdependence of all living creatures.'
            },
            {
              id: 'c6-ss-7-q5',
              exercise: 'Questions, Activities & Projects (Page 123) • Q5',
              question: 'Consider and discuss in class André Béteille’s thought (see page 122).',
              steps: [
                { title: 'Mutual Cultural Influence', text: 'André Béteille observed that castes, tribes, and Hinduism have significantly influenced one another, mutually contributing to the formation of Indian culture.' },
                { title: 'Two-Way Exchange', text: 'While many believe tribal religions were shaped by Hinduism, he pointed out that Hinduism itself has been influenced by tribal religions both during its early development and throughout its evolution.' }
              ],
              answer: 'André Béteille observed that Indian culture grew through mutual exchange: not only did Hinduism influence tribal religions, but tribal religions also deeply shaped Hinduism throughout its development.'
            },
            {
              id: 'c6-ss-7-q6',
              exercise: 'Questions, Activities & Projects (Page 123) • Q6',
              question: 'Make a list of popular gods and goddesses in your region and the festivals they are associated with.',
              steps: [
                { title: 'Lord Shiva / Goddess Durga / Sun Deity', text: 'Lord Shiva → Maha Shivratri | Goddess Durga → Durga Puja, Navratri | Sun Deity → Chhath Puja.' },
                { title: 'Lord Krishna / Lord Ganesha', text: 'Lord Krishna → Janmashtami | Lord Ganesha → Ganesh Chaturthi.' },
                { title: 'Goddess Lakshmi / Goddess Saraswati / Lord Rama', text: 'Goddess Lakshmi → Diwali | Goddess Saraswati → Vasant Panchami | Lord Rama → Ram Navami.' }
              ],
              answer: 'Shiva (Maha Shivratri), Durga (Durga Puja/Navratri), Sun Deity (Chhath Puja), Krishna (Janmashtami), Ganesha (Ganesh Chaturthi), Lakshmi (Diwali), Saraswati (Vasant Panchami), and Rama (Ram Navami).'
            },
            {
              id: 'c6-ss-7-q7',
              exercise: 'Questions, Activities & Projects (Page 123) • Q7',
              question: 'As a class activity, list two or three tribal groups from your region or State. Document some of their art and belief systems.',
              steps: [
                { title: 'Bhil Tribe', text: 'Art: Famous for wall paintings with geometrical patterns depicting mythology and festivals. Belief System: Great respect for nature, ancestor worship, and animism.' },
                { title: 'Santhal Tribe', text: 'Art: Use bright colours to depict harvest festivals, nature, and tribal life. Belief System: Deep love and compassion for Mother Nature, with rituals for agricultural prosperity.' }
              ],
              answer: 'Bhil Tribe (famous for geometric mythological wall paintings; reverence for nature and ancestors) and Santhal Tribe (bright harvest/nature paintings; deep devotion to Mother Nature and agricultural rituals).'
            },
            {
              id: 'c6-ss-7-q8',
              exercise: 'Questions, Activities & Projects (Page 123) • True or False',
              question: 'State whether the following 7 statements (Page 123) are True or False.',
              trueFalse: [
                { statement: 'The Vedic hymns were written on palm-leaf manuscripts.', isTrue: false },
                { statement: 'The Vedas are India’s oldest texts.', isTrue: true },
                { statement: 'The Vedic statement "ekam sat viprā bahudhā vadanti" reflects a belief in the unity of cosmic powers.', isTrue: false },
                { statement: 'Buddhism is older than the Vedas.', isTrue: false },
                { statement: 'Jainism emerged as a branch of Buddhism.', isTrue: false },
                { statement: 'Both Buddhism and Jainism advocated for peaceful coexistence and the avoidance of harm to all living beings.', isTrue: true },
                { statement: 'Tribal belief systems are limited to belief in spirits and minor deities.', isTrue: false }
              ],
              steps: [
                { title: '1. Vedic hymns on palm-leaf manuscripts → False', text: 'They were composed and transmitted orally for centuries before being written down later.' },
                { title: '2. The Vedas are India’s oldest texts → True', text: 'The Rig Veda and other Vedas are the oldest surviving Indian texts.' },
                { title: '3. "ekam sat viprā bahudhā vadanti" → False', text: 'Per the textbook answer key, it means the one truth/reality is called by many names by the wise.' },
                { title: '4. Buddhism is older than the Vedas → False', text: 'The Vedic tradition is much older than Buddhism (6th century BCE).' },
                { title: '5. Jainism emerged as a branch of Buddhism → False', text: 'Jainism and Buddhism arose as distinct traditions.' },
                { title: '6. Peaceful coexistence & non-harm → True', text: 'Both Buddhism and Jainism placed ahimsa (non-violence) at the core of their teachings.' },
                { title: '7. Tribal beliefs limited to spirits/minor deities → False', text: 'Tribal traditions hold deep reverence for sacred nature, ancestors, and deities that also shaped wider Indian culture.' }
              ],
              answer: '1. False | 2. True | 3. False | 4. False | 5. False | 6. True | 7. False'
            }
          ],
          quiz: [
            { q: 'The word "Veda" comes from the Sanskrit root "vid", which means:', options: ['Song', 'Ritual', 'Knowledge', 'Truth'], correct: 2, explanation: 'Veda comes from the Sanskrit root "vid", meaning knowledge (also seen in words like vidyā).' },
            { q: 'In which year did UNESCO recognise Vedic chanting as a Masterpiece of the Oral and Intangible Heritage of Humanity?', options: ['1998', '2004', '2008', '2014'], correct: 2, explanation: 'In 2008, UNESCO recognised Vedic chanting for its meticulous oral preservation across 100–200 generations.' },
            { q: 'In early Vedic society, what did the terms "sabhā" and "samiti" refer to?', options: ['Sacred fire altars', 'Collective gatherings or assemblies', 'Vedic hymns', 'Farming tools'], correct: 1, explanation: 'Sabhā and samiti were collective assemblies or gatherings where community matters were discussed.' },
            { q: 'Which Upaniṣhad tells the story of young Nachiketa asking Yama (god of death) about the immortal ātman?', options: ['Chhāndogya Upaniṣhad', 'Kaṭha Upaniṣhad', 'Bṛihadāraṇyaka Upaniṣhad', 'Muṇḍaka Upaniṣhad'], correct: 1, explanation: 'The Kaṭha Upaniṣhad narrates Nachiketa’s dialogue with Yama, learning that the ātman is neither born nor dies.' },
            { q: 'What does the Vedanta teaching "Tat tvam asi" mean?', options: ['Truth is one', 'May all beings be happy', 'You are That', 'Conquer yourself'], correct: 2, explanation: '"Tat tvam asi" means "You are That", expressing that the individual self (ātman) is one with brahman.' },
            { q: 'Under which tree at Bodh Gaya did Siddhārtha Gautama attain enlightenment to become the Buddha?', options: ['Banyan tree', 'Pipal (Bodhi) tree', 'Neem tree', 'Sal tree'], correct: 1, explanation: 'Siddhārtha Gautama meditated beneath a pipal tree at Bodh Gaya (Bihar) and became the Buddha.' },
            { q: 'According to the Buddha, what are the two main causes of human suffering?', options: ['Wealth and travel', 'Avidyā (ignorance) and attachment', 'Rituals and chanting', 'Fasting and silence'], correct: 1, explanation: 'The Buddha realised that avidyā (ignorance) and attachment are the root causes of suffering.' },
            { q: 'Which Jain principle states that truth has many aspects and cannot be described by a single statement?', options: ['Aparigraha', 'Ahimsa', 'Anekāntavāda', 'Dharma'], correct: 2, explanation: 'Anekāntavāda means "not just one aspect" — truth has many viewpoints.' },
            { q: 'Which ancient Indian school of thought taught that only the physical, material world exists and denied life after death?', options: ['Vedanta', 'Chārvāka (Lokāyata)', 'Yoga', 'Jainism'], correct: 1, explanation: 'The Chārvāka (Lokāyata) school was a materialist philosophy holding that only the material world is real.' },
            { q: 'Who is the supreme creator deity worshipped by the Munda and Santhal tribal communities of eastern India?', options: ['Donyipolo', 'Khandoba', 'Singbonga', 'Jagannath'], correct: 2, explanation: 'The Munda and Santhal tribals worship Singbonga as the supreme deity who created the whole world.' }
          ]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'Unity in Diversity, or ‘Many in the One’',
          summary: 'Exploring how India’s immense diversity—325 languages and 25 scripts, regional cuisines, traditional dresses like the sari, harvest festivals, and regional adaptations of the Pañchatantra, Rāmāyaṇa, and Mahābhārata—rests on a deep underlying cultural unity.',
          formulas: [
            'Anthropological Survey of India ("People of India" project): 4,635 communities, 325 languages, 25 scripts across >1.4 billion people',
            'Staple Unity → Diverse Dishes: Rice, barley, wheat, millets (bajra, jowar, ragi), dals + turmeric, cumin, cardamom, ginger',
            'Mid-January Harvest Festivals: Makara Sankrānti, Pongal, Lohri / Maghi, Magh Bihu, Uttarayan, Khichdi Parv, Poush Songkranti',
            'Shared Epics & Stories: Pañchatantra (~2,200 yrs old, ~200 versions in >50 languages), Rāmāyaṇa & Mahābhārata (~7,000 pages combined)'
          ],
          notes: {
            openingQuote: {
              text: '“Oh, grant me my prayer, that I may never lose the bliss of the touch of the one in the play of the many.”',
              source: 'Rabindranath Tagore (alongside Sri Aurobindo on Swabhava & Swadharma) — NCERT Class 6 Chapter 8'
            },
            sections: [
              {
                title: '1. India’s Rich Diversity & Food for All',
                intro: 'With over **1.4 billion people** (~18% of humanity), a train journey across India reveals changing landscapes, scripts, languages, clothes, and flavours. The **Anthropological Survey of India’s “People of India” project** surveyed **4,635 communities** and counted **325 languages** written in **25 scripts** — yet historian **Vincent Smith** noted how India holds together through **“unity in diversity”** (*Many in the One*).',
                subsections: [
                  {
                    heading: 'Same Staple Ingredients, Endless Regional Dishes',
                    points: [
                      '**Shared Staple Grains & Pulses:** Almost every Indian kitchen relies on **rice, wheat, barley**, millets (**pearl millet/bajra, sorghum/jowar, finger millet/ragi**), and pulses (**dals, rajma, moong, chana, masoor, arhar**).',
                      '**Common Spices:** **Turmeric, cumin, cardamom, and ginger** appear coast to coast.',
                      '**Unity in Cuisine:** Shared base ingredients (*unity*) combine differently across states to yield thousands of regional dishes (*diversity*).'
                    ]
                  }
                ],
                marginTerms: [
                  { term: 'Relief', meaning: 'A sculpted design standing out slightly from a stone, wood, or ceramic panel.' },
                  { term: 'Epic', meaning: 'A long narrative poem recounting the deeds and values of great heroes of the past.' }
                ]
              },
              {
                title: '2. Textiles, the Versatile Sari & Global Demand',
                intro: 'Traditional unstitched garments—especially the **sari** and **dhoti**—illustrate cultural unity dressed in hundreds of regional weaves, fabrics, dyes, and draping styles.',
                image: {
                  src: '/images/notes/c6-ss-ch8-textiles.jpg',
                  alt: 'Vibrant samples of traditional woven and patterned Indian handloom textiles',
                  caption: 'Fig 1: Centuries-old regional weaving, dyeing, and printing traditions give Indian textiles astonishing variety.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch8-stone-relief.jpg', alt: 'Ancient stone relief carving from Vaiśhali (Bihar) depicting a woman draped in a sari', caption: 'Stone relief from Vaiśhali (Bihar), dating back a few centuries BCE.' },
                  { src: '/images/notes/c6-ss-ch8-sari-cradle.jpg', alt: 'Creative everyday uses of a sari including cradling a sleeping baby between trees', caption: 'Beyond formal wear, a single sari serves practically as a baby cradle, sling, shade, or bundle.' }
                ],
                subsections: [
                  {
                    heading: 'Iconic Weaves & Global Appeal',
                    points: [
                      '**Famous Silk & Cotton Saris:** **Banarasi, Kanjivaram, Paithani, Patan Patola, Muga, and Mysore** silks alongside hundreds of cotton varieties.',
                      '**Woven vs Printed Designs:** Patterns may be woven directly into the loom or hand-printed afterward using natural pigments.',
                      '**World’s Finest Cotton:** Indian printed cotton called **chintz** grew so wildly popular in **17th-century Europe** that **England and France banned imports of Indian chintz** to protect local weavers!'
                    ]
                  }
                ],
                dontMiss: {
                  label: "Don't Miss Out — Why Travellers Admired the Sari",
                  text: 'Foreign visitors marvelled at how a single unstitched rectangle of cloth can be draped in dozens of regional styles and repurposed for work, sun protection, carrying loads, or rocking infants.'
                }
              },
              {
                title: '3. Festivals Galore & an Epic Literary Web',
                intro: 'Across faiths and states, seasonal festivals align on the calendar while epic stories flow from classical Sanskrit into regional and tribal oral lore.',
                image: {
                  src: '/images/notes/c6-ss-ch8-epics-painting.jpg',
                  alt: '1652 Mewar miniature painting depicting Yuddha Kanda of the Rāmāyaṇa by Sahibdin',
                  caption: 'Fig 2: Yuddha Kāṇḍa of the Rāmāyaṇa (Sahibdin, Mewar, 1652) — epics inspired paintings, theatre, and folklore nationwide.'
                },
                subsections: [
                  {
                    heading: 'One Harvest Season, Many Regional Names (Around Jan 14)',
                    table: {
                      headers: ['Festival Name', 'Primary Region(s)'],
                      rows: [
                        ['Makara Sankrānti / Makar Sankraat / Khichdi Parv', 'Central, Northern & Western India (UP, Bihar, MP, Rajasthan, Maharashtra)'],
                        ['Pongal', 'Tamil Nadu'],
                        ['Lohri / Maghi', 'Punjab, Haryana, Himachal Pradesh'],
                        ['Magh Bihu', 'Assam'],
                        ['Uttarayan', 'Gujarat'],
                        ['Poush Songkranti / Makara Vilakku / Pedda Panduga', 'West Bengal / Kerala / Andhra–Telangana']
                      ]
                    }
                  },
                  {
                    heading: 'Pañchatantra, Rāmāyaṇa & Mahābhārata',
                    points: [
                      '**Pañchatantra (~2,200+ yrs old):** Animal-fable collection teaching life wisdom; travelled to Southeast Asia, Arab lands, and Europe in ~**200 adaptations** across **50+ languages**.',
                      '**Rāmāyaṇa & Mahābhārata (~7,000 pages combined):** Narrate heroes upholding **dharma** (Rāma, Lakṣhmaṇa, Sītā, Hanuman; Pāṇḍavas & Kṛiṣhṇa vs Kauravas).',
                      '**Folklore & Tribal Connections:** Tamil Nadu alone preserves **~100 folk versions of the Mahābhārata**; **Bhils, Gonds, Mundas, Irulas** (who honour the **Pañcha Pāṇḍavar** stone shrine in the Nilgiris), and northeast/Himalayan tribes cherish oral versions linking local places to epic heroes.'
                    ],
                    quote: {
                      style: 'scroll',
                      text: '“There is hardly a place in the country which the epic heroes such as the Pandavas, did not visit according to folklores.”',
                      source: 'Anthropologist K.S. Singh (Director, People of India Project)'
                    }
                  }
                ],
                reviseBox: {
                  question: 'Quick Check: How many communities, languages, and scripts did the "People of India" project document?',
                  answer: 'The Anthropological Survey of India surveyed **4,635 communities**, counting **325 languages** written in **25 scripts**.'
                }
              }
            ],
            comparisonTable: {
              title: 'How India Blends Diversity with Underlying Unity',
              headers: ['Cultural Dimension', 'Examples of Regional Diversity', 'Underlying Thread of Unity'],
              rows: [
                ['Food & Cooking', 'Idli, dhokla, dal-baati, litti, momos, fish curry', 'Shared staple grains (rice, wheat, millets), dals & common spices (turmeric, cumin, ginger)'],
                ['Dress & Textiles', 'Banarasi, Kanjivaram, Patan Patola, Paithani, Muga, varied drapes', 'Unstitched garments like sari & dhoti worn continuously for millennia nationwide'],
                ['Seasonal Festivals', 'Makara Sankrānti, Pongal, Lohri, Magh Bihu, Uttarayan', 'Celebrated simultaneously around Jan 14 marking the winter harvest & sun’s northward turn'],
                ['Literature & Folklore', 'Hundreds of regional & tribal versions (Bhil, Gond, Irula, Tamil)', 'Common heritage from Rāmāyaṇa, Mahābhārata & Pañchatantra teaching dharma']
              ]
            },
            glossary: [
              { term: 'Unity in Diversity', meaning: 'Coexistence of varied languages, customs, and traditions bound together by shared values and cultural roots ("Many in the One").' },
              { term: 'Staple Grains', meaning: 'Basic everyday grains and pulses (rice, wheat, millets, dals) eaten across most Indian regions.' },
              { term: 'Chintz', meaning: 'Famous 17th-century printed Indian cotton fabric so popular in Europe that England and France banned its import.' },
              { term: 'Pañchatantra', meaning: 'Ancient Indian collection of Sanskrit animal fables adapted into over 50 world languages.' },
              { term: 'Dharma', meaning: 'Righteous conduct, moral duty, and truth emphasised throughout Indian epics.' }
            ],
            takeaways: [
              'India’s **1.4+ billion people** speak **325+ languages** in **25 scripts** across thousands of communities, embodying **“Many in the One”**.',
              'Shared **staple grains & spices**, traditional **sari/dhoti** drapes, mid-January **harvest festivals**, and folk versions of **Pañchatantra, Rāmāyaṇa & Mahābhārata** weave cultural unity.',
              'As the chapter reminds us: **“diversity does not divide — it enriches.”**'
            ]
          },
          questions: [
            {
              id: 'c6-ss-8-bq1',
              exercise: 'The Big Questions • Q1, Q2 & Q3',
              question: 'What is meant by "unity in diversity" in the Indian scenario, what aspects of India’s diversity are most striking, and how do we recognise the underlying unity?',
              concept: 'Regional creativity flourishes atop shared grains, drapes, seasonal calendars, and moral epics.',
              steps: [
                { title: 'Meaning of Unity in Diversity', text: 'Despite immense regional variety in languages, faiths, food, dress, and customs, Indians share foundational cultural threads and mutual respect ("Many in the One").' },
                { title: 'Most Striking Diversity', text: 'The People of India survey documented 4,635 communities, 325 languages, and 25 scripts alongside lakhs of dishes, local handlooms, and festivals.' },
                { title: 'Underlying Unity', text: 'Unity appears in common staple ingredients (rice, wheat, millets, turmeric, ginger), ubiquitous saris and dhotis, simultaneous harvest festivals (Makara Sankrānti / Pongal / Lohri / Magh Bihu), and shared versions of the Pañchatantra, Rāmāyaṇa, and Mahābhārata.' }
              ],
              answer: 'Unity in diversity ("Many in the One") means celebrating varied languages (325), scripts (25), cuisines, weaves, and festivals while sharing common staple grains, unstitched garments like the sari, harvest calendars, and nationwide epics.'
            },
            {
              id: 'c6-ss-8-ex1',
              exercise: "Let's Explore (Pages 129, 130 & 134) • Sari Essay, Uses & Rāmāyaṇa Painting",
              question: 'Answer these textbook exploration prompts: (a) Explain in 100–150 words how the sari reflects both unity and diversity; (b) List creative uses of a sari beyond clothing; (c) Identify the episode shown in Sahibdin’s 1652 painting (Fig. 8.6).',
              concept: 'Everyday objects and classical art embody shared form paired with regional imagination.',
              steps: [
                { title: '(a) How the Sari Reflects Unity & Diversity', text: 'From Kashmir to Kanyakumari, women have worn a simple length of unstitched cloth — the sari — since ancient times (depicted even in BCE stone reliefs from Vaiśhali). That single shared garment is our unity. At the same time, its fabrics (cotton, silk like Banarasi, Kanjivaram, Paithani, Patan Patola, Muga, Mysore), weaving methods, pigments, prints, and countless regional draping styles display extraordinary diversity across states and communities.' },
                { title: '(b) Creative Everyday Uses of a Sari', text: 'Looking at Fig. 8.4, women creatively fold or tie a sari to cradle a sleeping baby between trees, sling a toddler comfortably on the hip/back, protect the head from harsh sun or rain, pad carried pots/baskets on the head, wrap bundles, or catch tiny fish in shallow water.' },
                { title: '(c) Episode in Fig. 8.6 (Yuddha Kāṇḍa Painting)', text: 'Sahibdin’s 1652 Mewar painting illustrates the Yuddha Kāṇḍa (Battle Book) of the Rāmāyaṇa — depicting Rāma, Lakṣhmaṇa, Hanuman, and the vānara army fighting in Lanka, showing how Sanskrit epics inspired regional painters.' }
              ],
              answer: '(a) One common unstitched dress worn nationwide (unity) crafted in diverse silks/cottons, prints, colours, and drapes (diversity). (b) Baby cradle, infant sling, sun shade, pot-pad, bundle wrap, or fishing net. (c) Battle scenes from the Yuddha Kāṇḍa of the Rāmāyaṇa (Mewar, 1652).'
            },
            {
              id: 'c6-ss-8-q1',
              exercise: 'Questions, Activities & Projects (Page 136) • Q1',
              question: 'Discuss the meaning of the two quotations at the start of Chapter 8 (by Rabindranath Tagore and Sri Aurobindo).',
              concept: 'India’s great thinkers viewed diversity as the natural music of a single spiritual harmony.',
              steps: [
                { title: 'Rabindranath Tagore’s Prayer', text: 'Tagore prays never to lose sight of the underlying oneness ("touch of the one") amid life’s rich variety ("the play of the many").' },
                { title: 'Sri Aurobindo’s Observation', text: 'Sri Aurobindo notes that unity in diversity ("Many in the One") is natural to India’s own true nature (Swabhava) and self-law/duty (Swadharma), strengthening rather than weakening her.' }
              ],
              answer: 'Both Rabindranath Tagore and Sri Aurobindo explain that India’s harmony does not mean sameness—instead, a deep spiritual unity ("the One") expresses itself joyfully through diverse regions, arts, and cultures ("the Many").'
            },
            {
              id: 'c6-ss-8-q2',
              exercise: 'Questions, Activities & Projects (Page 136) • Q2 & Q3',
              question: 'Select stories from the Pañchatantra and regional folk tales, and explain why their messages remain valid today.',
              concept: 'Moral fables teach practical wisdom, unity, and discernment across centuries.',
              steps: [
                { title: 'Pañchatantra Examples', text: '"The Monkey and the Crocodile" teaches quick presence of mind and choosing wise friends; "The Flock of Pigeons" shows how unity saves even the weak when they fly together against the hunter’s net.' },
                { title: 'Relevance & Folk Tales', text: 'Regional folk tales (like Birbal’s wit, Tenali Rama, or local animal stories) still teach honesty, kindness to strangers, teamwork, and smart problem-solving in 21st-century classrooms.' }
              ],
              answer: 'Pañchatantra tales like "The Unity of Pigeons" (strength in teamwork) and "The Monkey and the Crocodile" (alert wit over deceit) plus regional tales of Akbar-Birbal or Tenali Rama remain timeless guides to friendship, prudence, and cooperation.'
            },
            {
              id: 'c6-ss-8-q4',
              exercise: 'Questions, Activities & Projects (Page 136) • Q4',
              question: 'Identify an ancient story you have seen depicted through a sculpture, painting, dance performance, or film, and explain what it communicates.',
              concept: 'Classical and folk art forms carry ancient narratives visibly into everyday life.',
              steps: [
                { title: 'Examples Across Art Forms', text: 'Sculptures: Arjuna’s Penance at Mamallapuram or Sanchi Jātaka carvings; Paintings: Madhubani Ramayana scenes or Raja Ravi Varma; Performing Arts: Ramlila theatre, Kathakali Mahabharata episodes, and Pandavani folk ballads.' }
              ],
              answer: 'Ancient stories live on in stone panels (e.g., Sanchi Jātaka reliefs, Nilgiris Pañcha Pāṇḍavar), traditional paintings (Mewar Rāmāyaṇa, Madhubani), dance-dramas (Kathakali, Bharatanatyam, Ramlila), and films, passing dharma and courage to new generations.'
            },
            {
              id: 'c6-ss-8-q5',
              exercise: 'Questions, Activities & Projects (Page 136) • Q5 Jawaharlal Nehru Quote',
              question: 'Discuss Jawaharlal Nehru’s pre-Independence observation that even non-literate villagers across India knew hundreds of verses and morals from the Rāmāyaṇa and Mahābhārata.',
              concept: 'Oral storytelling, temple performances, and village traditions spread shared ethics faster than print.',
              steps: [
                { title: 'Cultural Glue Across Classes', text: 'Even without formal schooling, villagers learned epic episodes through bhajans, grandmothers’ tales, folk plays (Ramlila, Yakshagana, Kathakali), and community festivals.' },
                { title: 'Richness in Everyday Life', text: 'This shared cultural memory gave ordinary Indians across regions a common moral vocabulary of truth, courage, friendship, and duty.' }
              ],
              answer: 'Jawaharlal Nehru observed that oral performances, folk theatre, and regional retellings made the Rāmāyaṇa and Mahābhārata part of daily life everywhere—creating a common moral and cultural bond across linguistic and rural–urban divides.'
            }
          ],
          quiz: [
            { q: 'How many languages and scripts did the Anthropological Survey of India’s "People of India" project count?', options: ['22 languages and 5 scripts', '325 languages and 25 scripts', '100 languages and 10 scripts', '500 languages and 40 scripts'], correct: 1, explanation: 'The People of India survey across 4,635 communities counted 325 languages using 25 scripts.' },
            { q: 'Roughly what share of the world’s population lives in India (over 1.4 billion people)?', options: ['About 5%', 'About 18%', 'About 35%', 'About 50%'], correct: 1, explanation: 'India’s 1.4+ billion citizens make up roughly 18 percent of the global population.' },
            { q: 'Who wondered over a century ago how India’s history could be written amid bewildering diversity, concluding it lies in "unity in diversity"?', options: ['E.H. Carr', 'Vincent Smith', 'Rabindranath Tagore', 'Jawaharlal Nehru'], correct: 1, explanation: 'British historian Vincent Smith wrote that India’s answer lies in "unity in diversity".' },
            { q: 'Which of the following is NOT listed as a staple grain or pulse uniting kitchens across India?', options: ['Rice, wheat, and barley', 'Millets like bajra, jowar, and ragi', 'Cumin, turmeric, and ginger', 'Arctic moss'], correct: 3, explanation: 'Staple grains (rice, wheat, millets), dals, and spices like turmeric, cumin, cardamom, and ginger unite Indian cooking.' },
            { q: 'Why did England and France ban imports of Indian "chintz" in the 17th century?', options: ['It was made from plastic', 'Its popularity caused European dress sales to drop sharply', 'It was too dull in colour', 'It tore easily in rain'], correct: 1, explanation: 'Indian printed cotton (chintz) was so popular in Europe that England and France banned its import to protect local industries.' },
            { q: 'From which ancient Bihar city does a BCE-era stone relief depicting a woman in a sari come?', options: ['Pataliputra', 'Vaiśhali', 'Lothal', 'Ujjayinī'], correct: 1, explanation: 'The chapter features a centuries-old BCE stone relief of a woman wearing a sari from Vaiśhali (Bihar).' },
            { q: 'Which harvest festival pair matches Assam and Gujarat around January 14?', options: ['Onam and Baisakhi', 'Magh Bihu (Assam) and Uttarayan (Gujarat)', 'Pongal and Dussehra', 'Lohri and Holi'], correct: 1, explanation: 'Around January 14, Assam celebrates Magh Bihu and Gujarat celebrates Uttarayan (Tamil Nadu: Pongal; Punjab: Lohri).' },
            { q: 'Approximately how many adaptations of the ~2,200-year-old Pañchatantra exist worldwide?', options: ['About 15 in 3 languages', 'About 200 adaptations in more than 50 languages', 'Only 2 Sanskrit copies', 'None outside India'], correct: 1, explanation: 'About 200 adaptations of the Pañchatantra exist across more than 50 languages in Asia, the Arab world, and Europe.' },
            { q: 'Which tribal group in Tamil Nadu’s Nilgiris maintains the carved "Pañcha Pāṇḍavar" stone shrine?', options: ['Bhils', 'Irulas', 'Mundas', 'Todas'], correct: 1, explanation: 'Irula tribals in the Nilgiris maintain the Pañcha Pāṇḍavar stone shrine celebrating the Pandavas’ visit.' },
            { q: 'How does the chapter summarise the relationship between unity and diversity?', options: ['Diversity hides unity', 'Unity erases diversity', 'Diversity does not divide — it enriches', 'Only language unites people'], correct: 2, explanation: 'India celebrates diversity as an enrichment nourished by an underlying cultural unity.' }
          ]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'Family and Community',
          summary: 'Understanding nuclear and joint families as society’s foundational unit, rich Indian kinship terms, core values (ahimsa, dāna, sevā, tyāga), real-life family stories from Kerala and Meghalaya, and community solidarity from Bhil Halma traditions and Chennai flood relief to Kamal Parmar’s school and urban RWAs.',
          formulas: [
            'Family Types: Joint Family (multiple generations under one roof) & Nuclear Family (parents + children or single parent)',
            '4 Pillars Learned in Families: Ahimsa (non-harming), Dāna (giving), Sevā (selfless service), Tyāga (sacrifice)',
            'Community Solidarity Examples: Bhil "Halma" (Jhabua, MP — Mahesh Sharma Padma Shri 2019), Chennai 2015 flood kitchens, Kamal Parmar’s Ahmedabad evening school, Urban RWAs'
          ],
          notes: {
            openingQuote: {
              text: '“Love and dharma are the flower and fruit of family life.”',
              source: 'Tiruvalluvar — NCERT Class 6 Chapter 9'
            },
            sections: [
              {
                title: '1. The Family Unit & Indian Kinship Ties',
                intro: 'Almost all humans live in families—the **fundamental and most ancient unit of any society**. Families today range from **joint families** (multiple generations: grandparents, parents, uncles, aunts, cousins) to **nuclear families** (a couple with children, or one parent and children).',
                image: {
                  src: '/images/notes/c6-ss-ch9-joint-family.jpg',
                  alt: 'Multigenerational Indian joint family with grandparents, parents, and children spending time together',
                  caption: 'Fig 1: Joint families unite grandparents, parents, aunts, uncles, and cousins under one caring roof.'
                },
                subsections: [
                  {
                    heading: 'Rich Relationship Words in Indian Languages',
                    points: [
                      '**Precise Kinship Terms:** Unlike broad English labels ("uncle", "aunt", "cousin"), Hindi uses distinct words—**bua, tau, tai, chacha, chachi, mausi, mama, nana, nani**—and languages like Tamil separate elder vs younger siblings.',
                      '**No Word for "Cousin":** Most Indian languages call cousins simply **brothers and sisters**, expressing deep family closeness.'
                    ]
                  }
                ],
                marginTerms: [
                  { term: 'Cooperation', meaning: 'Working willingly together for common goals and mutual care.' },
                  { term: 'Dharma', meaning: 'Doing one’s rightful duty toward family, neighbours, and society.' }
                ]
              },
              {
                title: '2. Roles, Responsibilities & Core Family Values',
                intro: 'Family life rests on **love, care, cooperation, and interdependence**. Acting as our first “school”, homes teach **ahimsa** (non-harming), **dāna** (giving), **sevā** (service), and **tyāga** (sacrifice).',
                image: {
                  src: '/images/notes/c6-ss-ch9-family-cooking.jpg',
                  alt: 'Family members sharing cooking and household chores together in the kitchen',
                  caption: 'Fig 2: Sharing household tasks teaches cooperation, respect, and equal partnership from childhood.'
                },
                subsections: [
                  {
                    heading: 'Two Inspiring Family Stories (Kerala & Meghalaya)',
                    points: [
                      '**Shalini’s Family (Kerala):** When Uncle (*Chittappa*) lost his job before **Onam**, Shalini’s parents bought new clothes for Chittappa, Chitti, and cousin Chinni too; Shalini happily accepted a simple cotton dress instead of silk—living **tyāga** and **dāna**.',
                      '**Tenzing’s Family (Meghalaya):** When Mother joined a local handicraft cooperative, Father eagerly shared cleaning, gardening, and cooking; Grandmother tells wise stories, Grandfather helps with homework and neighbourhood social work, and parents budget & save together.'
                    ]
                  }
                ],
                dontMiss: {
                  label: 'Joint vs Nuclear Families Today',
                  text: 'Modern work migrations, city housing space, and desire for independence lead many couples to form **nuclear families**, while **joint families** remain vital for shared elder care, child-rearing, and mutual support during emergencies.'
                }
              },
              {
                title: '3. Community & Interdependence',
                intro: 'Families link naturally with neighbours and wider society to form a **community**. In villages and tribal regions, unwritten shared rules govern water, grazing lands, festivals, sowing, and harvests—and every member holds specific duties.',
                image: {
                  src: '/images/notes/c6-ss-ch9-community-school.jpg',
                  alt: 'Underprivileged children studying enthusiastically in Kamal Parmar’s community evening class in Ahmedabad',
                  caption: 'Fig 3: Kamal Parmar’s free evening tuition and dinner programme for 150 street children in Ahmedabad.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch9-rwa-meeting.jpg', alt: 'Urban Residents Welfare Association meeting discussing shared neighbourhood rules', caption: 'In cities, Residents’ Welfare Associations (RWAs) make shared rules on waste, cleanliness, and parks.' }
                ],
                subsections: [
                  {
                    heading: 'Community Action in Rural & Urban India',
                    points: [
                      '**Bhil Halma Tradition (Jhabua, MP):** To end severe water shortages, the Bhil community came together unpaid in **halma** (“serving Mother Earth”), planting thousands of trees and digging rainwater trenches (**Shri Mahesh Sharma** received the **Padma Shri** in **2019**).',
                      '**Chennai Floods (2015):** When floodwaters closed shops, spiritual and private groups cooked and fed stranded citizens for free.',
                      '**Kamal Parmar (Ahmedabad):** Workshop owner Kamal taught **150 underprivileged children** from **5:30–9:30 PM** plus free dinner, joined voluntarily by school teachers and older student volunteers.',
                      '**Diverse Communities & RWAs:** Urban **RWAs** frame rules on waste and pets, while schools host clubs (sports, NSS, NCC, drama); all communities—traders, municipal workers, farmers—are **interdependent**.'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Quick Check: Name four values taught within families and one rural + one urban community example from Chapter 9.',
                  answer: 'Values: **ahimsa, dāna, sevā, tyāga**. Rural: **Bhil Halma water harvesting in Jhabua (MP)**; Urban: **Kamal Parmar’s evening school (Ahmedabad)**, **Chennai flood kitchens (2015)**, or **RWAs**.'
                }
              }
            ],
            comparisonTable: {
              title: 'Joint Family vs Nuclear Family & Rural vs Urban Communities',
              headers: ['Aspect', 'Joint Family / Rural Community', 'Nuclear Family / Urban Community'],
              rows: [
                ['Family Structure', 'Grandparents, parents, aunts/uncles, cousins together', 'Couple with children (or single parent with children)'],
                ['Key Family Strength', 'Shared childcare, elder support, cultural transmission & crisis buffer', 'Quick decisions, job mobility, smaller household costs'],
                ['Community Structure', 'Villages sharing water, grazing, festivals & "Halma" mutual labour', 'RWAs, professional/school/hobby groups & volunteer NGOs'],
                ['Shared Principle', 'Interdependence, duty (dharma), and mutual care', 'Interdependence with traders, municipal workers & civic rules']
              ]
            },
            glossary: [
              { term: 'Joint Family', meaning: 'Extended household where multiple generations (grandparents, parents, uncles, aunts, cousins) live together.' },
              { term: 'Nuclear Family', meaning: 'Smaller family unit consisting of a couple and their children (or a single parent and children).' },
              { term: 'Sevā & Dāna', meaning: 'Selfless service (sevā) and generous sharing/giving (dāna) without expecting reward.' },
              { term: 'Tyāga', meaning: 'Willingly giving up personal desire or comfort for the good of family or others.' },
              { term: 'Halma', meaning: 'Bhil community tradition of collective unpaid labour to help individuals or serve nature.' },
              { term: 'RWA (Residents’ Welfare Association)', meaning: 'Urban neighbourhood body whose members set local rules on cleanliness, waste, and pets.' }
            ],
            takeaways: [
              'The **family** is society’s oldest foundational unit, instilling **love, cooperation, ahimsa, dāna, sevā, and tyāga**.',
              'Rich Indian kinship terms (like calling cousins "brother/sister") highlight deep bonds across generations.',
              'Communities—from **Bhil Halma** water-harvesting to **Chennai flood relief**, **Kamal Parmar’s classes**, and urban **RWAs**—prove all human groups are **interdependent**.'
            ]
          },
          questions: [
            {
              id: 'c6-ss-9-bq1',
              exercise: 'The Big Questions • Q1 & Q2',
              question: 'Why is the family unit important, and what is a community and its role?',
              concept: 'Families nurture individuals with values, while communities unite multiple families for shared survival and civic goodwill.',
              steps: [
                { title: 'Importance of the Family Unit', text: 'The family is society’s oldest and fundamental building block. Based on love, cooperation, and dharma, it protects and educates children, passes down culture and kinship bonds, and instils ahimsa, dāna (giving), sevā (service), and tyāga (sacrifice)—as seen in Shalini’s and Tenzing’s families.' },
                { title: 'Meaning & Role of a Community', text: 'A community is a connected group of families or individuals linked by neighbourhood, village, shared work, faith, or interest (like RWAs, school clubs, or farming villages). Communities share festivals, manage common water/land resources, respond selflessly in disasters (Halma, Chennai floods), and sustain interdependence.' }
              ],
              answer: 'The family is society’s bedrock that nurtures children and instils dharma, dāna, sevā, and tyāga; a community connects families and groups to share resources, celebrate life, and support each other in everyday needs and crises.'
            },
            {
              id: 'c6-ss-9-ex1',
              exercise: "Let's Explore & Think About It (Pages 139–143, 146) • Kinship Terms, Tenzing's Father, Nuclear vs Joint & Kamal Parmar",
              question: 'Answer these chapter reflection questions: (a) Why do Indian languages have no separate word for "cousin"? (b) Why does Tenzing’s father consult his wife on big expenses and share housework? (c) What values appear in Kamal Parmar’s Ahmedabad classes?',
              concept: 'Language, shared family chores, and volunteer education reflect care, equality, and social duty.',
              steps: [
                { title: '(a) Indian Kinship Terms', text: 'Unlike English (where one word "uncle" or "cousin" covers many relations), Indian languages use exact words like chacha, tau, mama, bua, and call cousins simply "brothers" and "sisters"—emphasising deep closeness across extended kin.' },
                { title: '(b) Tenzing’s Family Example', text: 'Consulting his wife respects equal partnership and careful saving for unexpected future needs; helping cook, clean, and garden shows that household chores belong to all family members regardless of gender.' },
                { title: '(c) Kamal Parmar’s Values', text: 'Kamal Parmar showed empathy, civic responsibility, dāna (free evening teaching + dinner for 150 street children), and community spirit that inspired teachers and older pupils to volunteer alongside him.' }
              ],
              answer: '(a) Cousins are called brothers/sisters to stress close family bonds. (b) Shared budgeting ensures wise savings and equal partnership, while shared chores help the family run smoothly. (c) Empathy, selfless service (sevā), and equal opportunity for education.'
            },
            {
              id: 'c6-ss-9-q1',
              exercise: 'Questions, Activities & Projects (Page 148) • Q1',
              question: 'What are some of the rules you follow in your family and neighbourhood? Why are they important?',
              concept: 'Simple daily agreements create fairness, hygiene, safety, and peace at home and on shared streets.',
              steps: [
                { title: 'Rules at Home', text: 'Sharing chores, respecting elders’ rest hours, eating meals together, conserving water/electricity, and completing schoolwork before screen/play time.' },
                { title: 'Rules in the Neighbourhood (e.g., RWA)', text: 'Segregating wet/dry waste, keeping corridors and parks clean, parking vehicles neatly without blocking driveways, and managing pets responsibly.' },
                { title: 'Why Important', text: 'Clear shared rules prevent disputes, protect public health, save resources, and foster peaceful coexistence.' }
              ],
              answer: 'Family rules (sharing chores, saving water/power, fixed study/meal hours) and neighbourhood rules (waste segregation, clean parks, orderly parking, low noise at night) are essential to prevent conflict and maintain safety, health, and harmony.'
            },
            {
              id: 'c6-ss-9-q2',
              exercise: 'Questions, Activities & Projects (Page 148) • Q2',
              question: 'Do you think some rules are unfair to a few people in the family or community? Why?',
              concept: 'Healthy families and communities review outdated customs through dialogue to keep rules just for everyone.',
              steps: [
                { title: 'Examples of Unfair Rules', text: 'Expecting only mothers/daughters to cook and clean while sons do not help, denying girls higher education, excluding poor or minority families from shared parks/wells, or charging unaffordable society fines are unfair.' },
                { title: 'How Fairness Improves Life', text: 'As seen in Tenzing’s home (Father helping in cooking/gardening) and RWA discussions, rules should respect dignity and equality so no member is overburdened or excluded.' }
              ],
              answer: 'Yes—any rule that assigns unequal burdens by gender (such as expecting only girls/women to do chores) or excludes specific groups from community facilities is unfair and should be improved through open family or community discussion.'
            },
            {
              id: 'c6-ss-9-q3',
              exercise: 'Questions, Activities & Projects (Page 148) • Q3',
              question: 'Describe several situations that you have observed where community support makes a difference.',
              concept: 'Ordinary neighbours achieve together what no single household could accomplish alone.',
              steps: [
                { title: 'Real-Life Examples', text: '1. Textbook Halma (Jhabua Bhils planting trees & harvesting rainwater) and Chennai 2015 flood kitchens. 2. Neighbourhood storm/power crisis help (like Tenzing’s grandfather collecting repair funds). 3. Local school/colony plantation drives (Van Mahotsav), blood donation camps, and festival food sharing.' }
              ],
              answer: 'Community support transforms lives during floods (cooking/distributing food), water crises (Bhil Halma trenches & tree-planting), medical or storm emergencies (pooling neighbourhood aid), and local street-cleanliness or evening teaching drives.'
            }
          ],
          quiz: [
            { q: 'Which ancient Tamil poet wrote “Love and dharma are the flower and fruit of family life”?', options: ['Kālidāsa', 'Tiruvalluvar', 'Āryabhaṭa', 'Kauṭilya'], correct: 1, explanation: 'Tiruvalluvar’s timeless quote opens Chapter 9.' },
            { q: 'Why do most Indian languages lack a separate single word for "cousin"?', options: ['Families were too small', 'Cousins are addressed simply as brothers and sisters, stressing close bonds', 'No one lived in joint families', 'Words were borrowed from French'], correct: 1, explanation: 'Calling cousins "brother" or "sister" highlights the deep unity of extended Indian families.' },
            { q: 'Which Indian term means "selfless service" taught within families and communities?', options: ['Dāna', 'Sevā', 'Tyāga', 'Halma'], correct: 1, explanation: 'Sevā means selfless service (dāna = giving, tyāga = sacrifice, ahimsa = non-harming).' },
            { q: 'In Shalini’s story from Kerala, why did Shalini happily settle for a simple cotton dress during Onam?', options: ['Silk dresses were sold out', 'Her parents also bought new clothes for her financially struggling uncle’s family', 'She disliked festivals', 'She had no grandparents'], correct: 1, explanation: 'Shalini practised tyāga (sacrifice) and family solidarity so everyone including Chittappa, Chitti, and Chinni had new Onam clothes.' },
            { q: 'Where was Tenzing’s inspiring story of equal shared household work set?', options: ['Gujarat', 'Meghalaya', 'Rajasthan', 'Tamil Nadu'], correct: 1, explanation: 'Tenzing lives in a mountain village in Meghalaya.' },
            { q: 'In which Madhya Pradesh district did the Bhil community practise "halma" by planting thousands of trees and digging rainwater trenches?', options: ['Bhopal', 'Indore', 'Jhabua', 'Ujjain'], correct: 2, explanation: 'Jhabua’s Bhil community used the halma tradition to solve acute water scarcity.' },
            { q: 'Who received the Padma Shri in 2019 for transformational Shivganga water-conservation work with Bhil communities?', options: ['Kamal Parmar', 'Shri Mahesh Sharma', 'Popatrao Pawar', 'Bunker Roy'], correct: 1, explanation: 'Shri Mahesh Sharma of the Shivganga movement was honoured with the Padma Shri in 2019.' },
            { q: 'What community service did Kamal Parmar of Ahmedabad start after workshop hours (5:30–9:30 PM)?', options: ['A sports stadium', 'Free tuition and dinner for 150 underprivileged children', 'Opening a silk factory', 'Building highway toll booths'], correct: 1, explanation: 'Kamal Parmar gave free evening classes and dinner to 150 street children, joined by local teachers and volunteers.' },
            { q: 'What does RWA stand for in urban Indian neighbourhoods?', options: ['Rural Water Authority', 'Residents’ Welfare Association', 'Regional Roadway Agency', 'Railway Workers Assembly'], correct: 1, explanation: 'Residents’ Welfare Associations (RWAs) bring urban neighbours together to make shared rules on waste, parks, and pets.' },
            { q: 'What final truth about all communities does Chapter 9 emphasise?', options: ['Communities never interact', 'Only families need each other', 'Communities are ultimately interdependent', 'Cities have no communities'], correct: 2, explanation: 'From RWAs relying on municipal sanitation workers and traders to rural villages, all communities are interdependent.' }
          ]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'Grassroots Democracy — Part 1: Governance',
          summary: 'Understanding governance, laws, and government, why separation of powers among the Legislature, Executive, and Judiciary provides checks and balances, India’s three tiers of government (Local, State, Central/Union), Dr. A.P.J. Abdul Kalam’s inspiring leadership, and direct vs representative grassroots democracy.',
          formulas: [
            '3 Organs of Government (Separation of Powers / Checks & Balances): Legislature (makes laws), Executive (implements laws), Judiciary (courts judge & enforce fairness)',
            '3 Tiers in India: Local (Panchayat/Municipality) → State (Vidhan Sabha, CM, Governor, High Court) → Central/Union (Lok Sabha + Rajya Sabha, PM, President, Supreme Court)',
            'Mottos: Government of India — "Satyameva Jayate" ("Truth alone triumphs") | Supreme Court — "Yato Dharmastato Jayah" ("Where there is dharma, there is victory")',
            'Democracy (Greek dēmos = people + kratos = rule/power): India had ~970 million voters in 2024 (age 18+)'
          ],
          notes: {
            openingQuote: {
              text: '“rājānam dharmagoptāram dharmo rakṣhati rakṣhitah” — The ruler protects dharma and dharma protects those who protect it.',
              source: 'The Mahābhārata (alongside Rigoberta Menchú Tum) — NCERT Class 6 Chapter 10'
            },
            sections: [
              {
                title: '1. Why Do We Need Governance, Rules & Government?',
                intro: 'Imagine an intersection without traffic signals or a school with no timetable — chaos follows! **Governance** is the process of taking decisions, organising society with rules, and ensuring they are followed; a **government** is the system/group that makes and enforces rules (important binding rules are called **laws**). Rules are never rigid forever — citizens can debate and change unjust laws.',
                image: {
                  src: '/images/notes/c6-ss-ch10-governance-cloud.jpg',
                  alt: 'Governance word cloud highlighting Democracy, Legislature, Executive, Judiciary, Assembly, Law, and Lok Sabha',
                  caption: 'Fig 1: Democratic governance links citizens, laws, assemblies, executives, and independent courts.'
                },
                subsections: [
                  {
                    heading: 'Government in Everyday Life (Fig. 10.2)',
                    points: [
                      'Governments maintain **roads & traffic police**, run **postal services & railways**, provide **disaster rescue**, protect borders through **defence forces**, regulate banking, and pass **cybercrime laws** against online fraud.'
                    ]
                  }
                ],
                marginTerms: [
                  { term: 'Nominal Head', meaning: 'Head in name (e.g., President of India & State Governors), possessing special constitutional powers while Prime Minister / Chief Minister lead the actual executive.' },
                  { term: 'House', meaning: 'An elected or constitutional legislative assembly where laws are debated and passed.' }
                ]
              },
              {
                title: '2. Three Organs & Three Levels of Government',
                intro: 'Good governance splits authority into **three separate organs** — **Separation of Powers** — so **checks and balances** stop any single group from misusing power. For example, fighting **cybercrime**: the Legislature passes anti-cybercrime laws, Executive cyber police arrest suspects, and Judiciary courts convict or acquit them fairly.',
                image: {
                  src: '/images/notes/c6-ss-ch10-supreme-court.jpg',
                  alt: 'The Supreme Court of India building upholding justice and the Constitution',
                  caption: 'Fig 2: The Judiciary (headed by the Supreme Court of India) protects fairness and checks executive/legislative actions.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch10-abdul-kalam.jpg', alt: 'Dr. A.P.J. Abdul Kalam, Missile Man of India and 11th President (2002–2007)', caption: 'Dr. A.P.J. Abdul Kalam (2002–2007) inspired youth worldwide despite holding a nominal constitutional post.' }
                ],
                subsections: [
                  {
                    heading: 'Central vs State Framework (Fig. 10.5)',
                    table: {
                      headers: ['Organ', 'National / Central Level', 'State Level'],
                      rows: [
                        ['Legislature (Makes Laws)', 'Parliament: Two houses — Lok Sabha & Rajya Sabha', 'State Legislature — Vidhan Sabha (one house in most states; two in a few)'],
                        ['Executive (Implements Laws)', 'President (nominal head, Supreme Commander of Armed Forces) & Prime Minister (executive head)', 'Governor (nominal head) & Chief Minister (executive head)'],
                        ['Judiciary (Protects Law & Justice)', 'Supreme Court of India', 'High Court (plus district/lower courts)'],
                        ['Key Executive Subjects', 'Defence, Foreign Affairs, Atomic Energy, Communications, Currency, Inter-state Commerce, National Policies', 'Police, law & order, Public Health, Education, Agriculture, Irrigation, Local Government']
                      ]
                    }
                  },
                  {
                    heading: 'Why Three Tiers? (Local → State → Central)',
                    points: [
                      'Just like checking a fused home bulb before calling an electrician or the Electricity Board, issues work best at the nearest tier: a minor village/district flood is managed by **Local Government**, multi-town floods draw **State rescue teams**, and massive calamities invoke **Central relief & Army**.'
                    ]
                  }
                ],
                dontMiss: {
                  label: "Don't Miss Out — Ancient Indian Mottos & Dr. Kalam",
                  text: 'India’s motto **“Satyameva Jayate”** means *“Truth alone triumphs”*, and the Supreme Court motto **“Yato Dharmastato Jayah”** means *“Where there is dharma, there is victory.”* **Dr. A.P.J. Abdul Kalam** (11th President, **2002–2007**, born 1931 in Rameswaram) taught students: **F.A.I.L. = First Attempt In Learning**, **E.N.D. = Effort Never Dies**, and **N.O. = Next Opportunity**.'
                }
              },
              {
                title: '3. Democracy & Grassroots Participation',
                intro: 'From two Greek words — **dēmos** (*people*) + **kratos** (*rule/power*) — **democracy** means **“rule of the people”**. Because millions cannot assemble to decide every law directly, India works as a **representative democracy** (the world’s largest, with **~970 million eligible voters in 2024**, age **18+**).',
                image: {
                  src: '/images/notes/c6-ss-ch10-democracy-vote.jpg',
                  alt: 'Indian voters casting their vote through officials in an election representing grassroots democracy',
                  caption: 'Fig 3: Citizens aged 18+ elect MLAs (State), MPs (National), and local Panchayat/Ward leaders.'
                },
                subsections: [
                  {
                    heading: 'Direct vs Representative & Grassroots Democracy',
                    points: [
                      '**Direct Democracy:** Every member votes directly (like a class raising hands to pick Picnic Spot A vs B, or villagers voting in a Gram Sabha).',
                      '**Representative Democracy:** Citizens elect **MLAs** (*Members of Legislative Assembly*) at the State level and **MPs** (*Members of Parliament*) at the National level to debate laws on their behalf.',
                      '**Grassroots Democracy:** Empowers ordinary citizens at the **base of the governance pyramid** (villages and wards) to participate directly in decisions shaping daily life.'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Quick Check: Match each organ of government to its role in tackling cybercrime.',
                  answer: '**Legislature** passes new anti-cybercrime laws → **Executive** (cyber police) tracks and arrests offenders → **Judiciary** (courts) conducts trials and imposes fines/jail terms.'
                }
              }
            ],
            comparisonTable: {
              title: 'Three Organs vs Three Levels of Governance in India',
              headers: ['Organ / Level', 'Core Duty', 'Examples in India'],
              rows: [
                ['Legislature (Organ 1)', 'Makes, updates, or repeals laws', 'Lok Sabha, Rajya Sabha (Centre); Vidhan Sabha (State)'],
                ['Executive (Organ 2)', 'Implements laws & maintains law and order', 'PM & Ministers, President (Centre); CM & Police (State)'],
                ['Judiciary (Organ 3)', 'Interprets laws, settles disputes, checks fairness', 'Supreme Court of India, State High Courts, District Courts'],
                ['3 Levels (Tiers)', 'Solves issues from local streets up to national security', 'Local (Panchayat/Municipality) → State → Central/Union']
              ]
            },
            glossary: [
              { term: 'Governance', meaning: 'Process of making decisions, organising society with rules, and ensuring those rules are followed.' },
              { term: 'Separation of Powers', meaning: 'Dividing government authority among Legislature, Executive, and Judiciary to provide checks and balances.' },
              { term: 'Legislature / Executive / Judiciary', meaning: 'Law-making body (Legislature), law-enforcing body (Executive), and court justice system (Judiciary).' },
              { term: 'Representative Democracy', meaning: 'System where adult citizens vote to elect representatives (MLAs, MPs) to govern on their behalf.' },
              { term: 'Direct Democracy', meaning: 'System where every member votes directly on specific decisions (e.g., hand-raising or Gram Sabha).' },
              { term: 'Grassroots Democracy', meaning: 'Governance empowering ordinary citizens at the village/ward base to influence everyday public decisions.' }
            ],
            takeaways: [
              '**Governance** maintains order through fair laws; **Separation of Powers** ensures **Legislature, Executive, and Judiciary** keep each other in check.',
              'India operates at three levels — **Local, State, and Central (Union)** — matching local problems to local solutions.',
              'As the world’s largest **representative democracy (~970M voters, age 18+)**, India pairs elected assemblies (**MLAs/MPs**) with **grassroots democracy** at village and city base levels.'
            ]
          },
          questions: [
            {
              id: 'c6-ss-10-bq1',
              exercise: 'The Big Questions • Q1, Q2 & Q3',
              question: 'What is the meaning of "governance", why do we need a government, and what is "democracy" and why is it important?',
              concept: 'Shared communities require clear laws, organised public services, and accountable citizen participation.',
              steps: [
                { title: 'Meaning of Governance & Need for Government', text: 'Governance is taking collective decisions, framing rules (laws), and ensuring compliance. We need a government to maintain order, safeguard rights, provide roads, water, disaster relief, healthcare, and defence, and prevent chaos.' },
                { title: 'Meaning & Importance of Democracy', text: 'From Greek dēmos (people) + kratos (power), democracy means "rule of the people". It is vital because citizens elect accountable representatives (18+ vote), join grassroots decisions, protect equality and dignity, and revise unfair laws peacefully.' }
              ],
              answer: 'Governance means organising society with rules and ensuring they are followed; government delivers order, laws, justice, and public services. Democracy ("rule of the people") empowers citizens to elect leaders and shape laws safeguarding equality and freedom.'
            },
            {
              id: 'c6-ss-10-ex1',
              exercise: "Let's Explore (Pages 151, 153–155) • Traffic Disorder, Public Services & Cybercrime Organs",
              question: 'Answer these in-chapter exercises: (a) Why do rules matter (traffic pictures Fig. 10.1 & public services Fig. 10.2)? (b) Explain how the three organs of government intervene against cybercrime, and what would happen if all three were controlled by one group.',
              concept: 'Institutional separation protects citizens even in new digital arenas.',
              steps: [
                { title: '(a) Rules & Public Services (Fig. 10.1 & 10.2)', text: 'With traffic rules followed (left picture), intersections flow smoothly and safely; without rules (right picture), gridlock and accidents block everyone. Fig. 10.2 shows essential government-supported services: Supreme Court justice, fire/disaster rescue, postal delivery, armed forces, highway construction, traffic policing, schools, and hospitals.' },
                { title: '(b) Cybercrime & Separation of Powers', text: 'To fight digital theft (cybercrime): (1) Legislature passes new cyber laws; (2) Executive (cyber police) investigates and arrests criminals; (3) Judiciary (courts) conducts trials and imposes fines/jail. If one group controlled all three organs, they could write unfair laws, arrest rivals arbitrarily, and judge themselves innocent—destroying freedom!' }
              ],
              answer: '(a) Rules ensure safety and public order across transport, post, healthcare, courts, and rescue services. (b) Legislature makes cyber laws, Executive (cyber police) enforces them, and Judiciary convicts offenders; uniting all three in one group would end checks and balances and invite tyranny.'
            },
            {
              id: 'c6-ss-10-q1',
              exercise: 'Questions, Activities & Projects (Page 161) • Q1',
              question: 'Test yourself — What is the meaning of democracy? What is the difference between direct democracy and representative democracy?',
              concept: 'Scale determines whether citizens decide directly together or through chosen representatives.',
              steps: [
                { title: 'Meaning of Democracy', text: 'Derived from Greek dēmos ("people") and kratos ("rule/power"), democracy is a form of governance where supreme power belongs to the people.' },
                { title: 'Direct vs Representative Democracy', text: 'Direct democracy: Every citizen/member personally votes on every decision (feasible in small groups like a class picnic vote or village Gram Sabha). Representative democracy: Citizens elect representatives (such as MLAs in states and MPs in Parliament) to debate and pass laws for millions of people.' }
              ],
              answer: 'Democracy means "rule of the people". In direct democracy, every person votes directly on issues (e.g., class hand-raise vote or Gram Sabha); in representative democracy (used by India for 970M voters), citizens elect representatives like MLAs and MPs to govern on their behalf.'
            },
            {
              id: 'c6-ss-10-q2',
              exercise: 'Questions, Activities & Projects (Page 161) • Q2',
              question: 'Recall the three organs of government. What are their different roles?',
              concept: 'Law-making, execution, and judicial oversight stay distinct yet coordinated.',
              steps: [
                { title: '1. Legislature', text: 'Enacts new laws and amends or removes old laws through elected assemblies (Parliament at the Centre, Vidhan Sabha in States).' },
                { title: '2. Executive', text: 'Implements ("executes") laws and administers daily governance, policing, and defence (led by PM/Cabinet nationally and CM/Ministers in States, alongside civil services).' },
                { title: '3. Judiciary', text: 'System of courts (Supreme Court, High Courts, district courts) deciding if laws were broken, punishing offenders, and checking whether executive actions or laws are fair.' }
              ],
              answer: '1. Legislature makes laws; 2. Executive implements and enforces laws; 3. Judiciary interprets laws, punishes violations, and checks fairness across the system.'
            },
            {
              id: 'c6-ss-10-q3',
              exercise: 'Questions, Activities & Projects (Page 161) • Q3',
              question: 'Why do we need three tiers of government?',
              concept: 'Decentralisation solves local issues faster while reserving national resources for nationwide duties.',
              steps: [
                { title: 'Matching Scale to Problem', text: 'Local governments (Panchayats/Municipalities) know neighbourhood street, water, and sanitation problems best and act rapidly without waiting on New Delhi.' },
                { title: 'Coordinated Relief & National Tasks', text: 'State governments manage regional police, irrigation, state schools, and multi-town emergencies; Central/Union government handles national defence, currency, foreign policy, and massive disaster relief across states.' }
              ],
              answer: 'A vast country like India needs three tiers (Local, State, Central) so local authorities fix everyday neighbourhood issues quickly, State governments handle regional development, and the Central government handles defence, currency, foreign affairs, and national crises.'
            },
            {
              id: 'c6-ss-10-q4',
              exercise: 'Questions, Activities & Projects (Page 161) • Q4 Project (COVID-19 Lockdown)',
              question: 'Project Guide: During the COVID-19 pandemic lockdown, which tiers and organs of government were involved in managing the situation?',
              concept: 'Real crises showcase every tier and organ working in coordinated emergency action.',
              steps: [
                { title: 'All Three Tiers Worked Together', text: 'Central Government declared nationwide lockdown rules, procured vaccines/oxygen, and coordinated national guidelines. State Governments managed hospitals, state borders, police enforcement, and relief camps. Local Governments (Panchayats & Municipalities) sanitised streets, monitored containment zones, and distributed rations.' },
                { title: 'Roles of All Three Organs', text: 'Legislature/Parliament debated relief laws; Executive (PM, CMs, doctors, police, municipal staff) implemented lockdowns, health care, and ration supply; Judiciary ensured fair enforcement, protected citizens’ essential rights, and resolved disputes online.' }
              ],
              answer: 'All three tiers acted: Centre (lockdown guidelines, vaccines, borders), States (hospitals, transport, policing), and Local bodies (sanitisation, quarantine support, ration help). Legislature updated rules, Executive enforced health & relief drives, and Judiciary safeguarded rights.'
            }
          ],
          quiz: [
            { q: 'From which ancient text does the quote “The ruler protects dharma and dharma protects those who protect it” come?', options: ['Atharva Veda', 'The Mahābhārata', 'Arthaśhāstra', 'Pañchatantra'], correct: 1, explanation: 'The Sanskrit verse comes from the Mahābhārata.' },
            { q: 'What is "governance"?', options: ['Only collecting taxes', 'Taking decisions, organising society with rules, and ensuring they are followed', 'Winning cricket matches', 'Drawing political maps'], correct: 1, explanation: 'Governance is the process of making rules, organising society’s life, and ensuring rules are followed.' },
            { q: 'Which organ of government specifically checks whether a law passed by the legislature is fair and decides punishments?', options: ['Executive', 'Judiciary', 'Election Office', 'Gram Sabha'], correct: 1, explanation: 'The Judiciary (courts) resolves disputes, punishes lawbreakers, and tests whether laws and actions are fair.' },
            { q: 'What principle keeps the Legislature, Executive, and Judiciary independent to provide checks and balances?', options: ['Centralisation', 'Separation of powers', 'Nominal voting', 'Direct taxation'], correct: 1, explanation: 'Separation of powers keeps the three organs distinct so no organ acts beyond its role.' },
            { q: 'What is the motto of the Supreme Court of India?', options: ['Satyameva Jayate', 'Yato Dharmastato Jayah ("Where there is dharma, there is victory")', 'Śham no Varuṇah', 'Lok seva, gram seva'], correct: 1, explanation: 'Government of India uses "Satyameva Jayate", while the Supreme Court uses "Yato Dharmastato Jayah".' },
            { q: 'Why are the President of India and State Governors called "nominal" executive heads?', options: ['They live outside India', 'Normal executive administration is led by the Prime Minister / Chief Minister, though they hold special powers', 'They belong to the Judiciary', 'They cannot sign bills'], correct: 1, explanation: 'In parliamentary democracy, the PM (Centre) and CM (State) exercise day-to-day executive authority.' },
            { q: 'Which function belongs primarily to the Central (Union) Government rather than State Governments?', options: ['District sanitation', 'Defence, Currency, and Foreign Affairs', 'Village primary schools', 'Local street lights'], correct: 1, explanation: 'Defence, Foreign Affairs, Atomic Energy, Communications, and Currency are Central Government duties.' },
            { q: 'What do the acronyms F.A.I.L. and N.O. stand for in Dr. A.P.J. Abdul Kalam’s famous quote for students?', options: ['First Attempt In Learning & Next Opportunity', 'Fast Action In Life & New Order', 'Final Answer In Law & National Office', 'Foundations Always In Law & No Option'], correct: 0, explanation: 'Dr. Kalam taught students that F.A.I.L. = First Attempt In Learning, E.N.D. = Effort Never Dies, N.O. = Next Opportunity.' },
            { q: 'What do the Greek roots "dēmos" and "kratos" in democracy mean?', options: ['Law and court', 'People and rule/power', 'King and minister', 'Village and city'], correct: 1, explanation: 'Democracy comes from dēmos ("people") + kratos ("rule" or "power").' },
            { q: 'At what minimum age can Indian citizens vote in general and state elections (~970 million voters in 2024)?', options: ['14 years', '16 years', '18 years', '21 years'], correct: 2, explanation: 'Every Indian citizen aged 18 or above holds the right to vote.' }
          ]
        },
        {
          id: 'ch11',
          number: 11,
          title: 'Grassroots Democracy — Part 2: Local Government in Rural Areas',
          summary: 'Exploring rural local self-government across India’s ~6,00,000 villages through the three-tier Panchayati Raj system (Gram Panchayat/Gram Sabha, Panchayat Samiti, Zila Parishad), Patwari & Panchayat Secretary roles, exemplary Sarpanches, Child-Friendly Panchayats & Children’s Parliament, women’s 1/3 reservation, and Kauṭilya’s Arthaśhāstra parallels.',
          formulas: [
            'India’s Scale: ~6,00,000 villages, 8,000 towns, 4,000+ cities (~2/3rds of 1.4+ billion live in rural areas)',
            '3 Tiers (Bottom-Up): Gram Panchayat (Village) → Panchayat Samiti / Mandal Parishad (Block) → Zila Parishad (District)',
            'Key Functionaries: Gram Sabha (all adult village voters), Sarpanch/Pradhan (head), Panchayat Secretary, Patwari (land records/maps)',
            'Inclusivity: 1/3rd seats reserved for women | Arthaśhāstra (~2,300 yrs ago): Sangrahaṇa (10 villages) → Kārvaṭika (100) → Droṇamukha (400) → Sthānīya (800)'
          ],
          notes: {
            openingQuote: {
              text: '“The real India lives in its villages.”',
              source: 'Mahatma Gandhi — NCERT Class 6 Chapter 11'
            },
            sections: [
              {
                title: '1. Why Panchayati Raj? Self-Government in 6,00,000 Villages',
                intro: 'Almost **two-thirds of India’s 1.4+ billion people** live across roughly **6,00,000 villages**. Villagers cannot travel to State or national capitals for damaged roads, irrigation water, primary school repairs, or crop disputes—so **Panchayati Raj** brings self-government directly to the doorstep.',
                image: {
                  src: '/images/notes/c6-ss-ch11-rural-village.jpg',
                  alt: 'Lush Indian hill village representing rural communities served by Panchayati Raj',
                  caption: 'Fig 1: Panchayati Raj brings decision-making directly into villages like Lakshmanpur.'
                },
                subsections: [
                  {
                    heading: 'Three-Tier Rural Structure & Gram Sabha',
                    points: [
                      '**Three-Tier Pyramid (Bottom-Up):** **Village level (Gram Panchayat / Village Parishad)** → **Block level (Panchayat Samiti / Mandal Parishad)** → **District level (Zila Parishad / District Panchayat)**.',
                      '**Gram Sabha (Direct Democracy):** Group of all adult registered voters in a village/cluster where men and women openly discuss needs and take decisions.',
                      '**Gram Panchayat & Key Officials:** Directly elected by the Gram Sabha and led by a **Sarpanch (Pradhan)**, assisted by an administrative **Panchayat Secretary** (meetings & records) and in many regions a **Patwari** (maintaining generations-old **land records and maps**!).',
                      '**Inclusion Rules:** Special provisions protect disadvantaged communities, and **one-third (1/3rd)** of seats at all three tiers are **reserved for women**.'
                    ]
                  }
                ],
                marginTerms: [
                  { term: 'Gram Sabha', meaning: 'Assembly of all enrolled adult voters of a village/cluster participating directly in local decisions.' },
                  { term: 'Patwari', meaning: 'Village revenue/land-record officer who maintains land maps across generations.' }
                ]
              },
              {
                title: '2. Exemplary Sarpanches & Transforming Villages',
                intro: 'Dedicated local leaders prove how empowered Gram Panchayats transform rural water security, education, sanitation, and inclusion.',
                image: {
                  src: '/images/notes/c6-ss-ch11-gram-sabha.jpg',
                  alt: 'Villagers and elected Sarpanch discussing village development issues at a Gram Sabha meeting',
                  caption: 'Fig 2: Villagers gather in the Gram Sabha to solve local infrastructure, water, and school problems.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch11-check-dam.jpg', alt: 'Watershed check dam recharging rural groundwater surrounded by green vegetation', caption: 'Rainwater harvesting and watershed work turned drought-hit Hiware Bazar green and prosperous.' }
                ],
                subsections: [
                  {
                    heading: 'Three Trailblazing Leaders Highlighted in NCERT',
                    table: {
                      headers: ['Leader / Village', 'State & Year', 'Inspiring Achievement'],
                      rows: [
                        ['Dnyaneshwar Kamble (Tarangfal)', 'Solapur, Maharashtra (2017)', 'Transgender Sarpanch defeating 6 candidates; motto: "Lok seva, gram seva" (Service to village = service to public)'],
                        ['Vandana Bahadur Maida (Khankhandvi)', 'Madhya Pradesh (Bhil community)', 'Defied patriarchal norms as first female Sarpanch; mobilised women into Sabha for sanitation & education'],
                        ['Popatrao Baguji Pawar (Hiware Bazar)', 'Ahmednagar, Maharashtra', 'Applied Anna Hazare’s rainwater harvesting, watershed care & lakh+ trees; won Padma Shri (2020)']
                      ]
                    }
                  }
                ]
              },
              {
                title: '3. Child-Friendly Panchayats, Higher Tiers & Kauṭilya’s Blueprint',
                intro: 'Rural democracy listens to children too—through **Bal Sabhas, Bal Panchayats**, and **Children’s Parliaments**—while **Panchayat Samitis** and **Zila Parishads** coordinate block and district funds (e.g., **Pradhan Mantri Gram Sadak Yojana** all-weather roads).',
                image: {
                  src: '/images/notes/c6-ss-ch11-bal-sabha.jpg',
                  alt: 'Children speaking and sharing ideas in a rural Bal Sabha meeting under a village tree',
                  caption: 'Fig 3: Bal Sabhas and Bal Panchayats empower children to solve school safety, sanitation, and child-marriage issues.'
                },
                subsections: [
                  {
                    heading: 'Child-Friendly Initiatives & Ancient Governance Parallels',
                    points: [
                      '**Maharashtra Bal Panchayats:** Convinced parents to pull children out of child labour, prevent early child marriage, and send girls back to school.',
                      '**Sangkhu Radhu Khandu (West Sikkim):** Won recognition as a child-friendly Gram Panchayat by building school **compound walls** for safety and clean **mid-day meal kitchens**.',
                      '**Rajasthan “Children’s Parliament”:** Grew out of **Bunker Roy’s Barefoot College**; children aged **8–14** held voter-ID elections, formed a **Cabinet**, managed night schools, promoted equality & sanitation, and won the **World’s Children’s Honorary Award (2001)**.',
                      '**Kauṭilya’s Arthaśhāstra (~2,300 yrs ago):** Already proposed a multi-tier rural administrative pyramid: **Sangrahaṇa** (per 10 villages), **Kārvaṭika** (100 villages), **Droṇamukha** (400 villages), and **Sthānīya** (800 villages)!'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Page 171 Check: What modern administrative names match Kauṭilya’s 4 tiers from the village upward?',
                  answer: '**Sangrahaṇa (10 villages)** ≈ Gram Panchayat cluster / small circle • **Kārvaṭika (100 villages)** ≈ Block / Taluka / Panchayat Samiti • **Droṇamukha (400 villages)** ≈ Sub-division / District • **Sthānīya (800 villages)** ≈ Large District / Division / State HQ.'
                }
              }
            ],
            comparisonTable: {
              title: 'Three Tiers of Rural Local Government (Panchayati Raj)',
              headers: ['Tier Level', 'Institution Name', 'Main Composition & Functions'],
              rows: [
                ['1. Village Level', 'Gram Panchayat (Village Parishad)', 'Elected by Gram Sabha; led by Sarpanch + Secretary (+ Patwari); water, village roads, schools, health, sanitation'],
                ['2. Block Level', 'Panchayat Samiti / Mandal Parishad', 'Elected members + area Sarpanches & local MLAs; links Gram Panchayats to District, consolidates block plans & funds (PMGSY roads)'],
                ['3. District Level', 'Zila Parishad / District Panchayat', 'Coordinates all Panchayat Samitis across the district and oversees large district schemes']
              ]
            },
            glossary: [
              { term: 'Panchayati Raj', meaning: 'Three-tier rural local self-government system bringing democracy directly to villages.' },
              { term: 'Sarpanch / Pradhan', meaning: 'Elected president or head of a Gram Panchayat.' },
              { term: 'Panchayat Secretary', meaning: 'Appointed officer assisting the Gram Panchayat in calling meetings and maintaining official records.' },
              { term: 'Patwari', meaning: 'Local officer keeping villagers’ official land ownership records and generations-old maps.' },
              { term: 'Bal Sabha / Bal Panchayat', meaning: 'Children’s council empowering youth to raise education, safety, and anti-child-labour concerns.' }
            ],
            takeaways: [
              'India’s rural self-government (**Panchayati Raj**) works across **three bottom-up tiers**: **Gram Panchayat (Village) → Panchayat Samiti (Block) → Zila Parishad (District)**.',
              '**Gram Sabha** (direct democracy of all village voters) elects the **Gram Panchayat**; **1/3rd seats are reserved for women**.',
              'Inspiring Sarpanches (Kamble, Maida, Popatrao Pawar) and **Child-Friendly Panchayats / Children’s Parliament (Rajasthan)** solve water, sanitation, and school challenges.',
              '**Kauṭilya’s Arthaśhāstra (~2,300 yrs ago)** outlined a strikingly similar four-level village-to-province structure (**Sangrahaṇa, Kārvaṭika, Droṇamukha, Sthānīya**).'
            ]
          },
          questions: [
            {
              id: 'c6-ss-11-bq1',
              exercise: 'The Big Questions • Q1, Q2 & Q3',
              question: 'What are Panchayati Raj institutions, what are their functions, and why are they important in governance and democracy?',
              concept: 'Decentralised rural councils allow villagers to manage local issues without relying solely on distant state capitals.',
              steps: [
                { title: '1. What They Are', text: 'Panchayati Raj institutions form a three-tier system of rural local self-government: Gram Panchayat (village), Panchayat Samiti (block), and Zila Parishad (district), rooted in the village Gram Sabha.' },
                { title: '2. Key Functions', text: 'Managing agriculture support, irrigation & drinking water, village roads, schools, primary health, sanitation, welfare schemes (like Pradhan Mantri Gram Sadak Yojana), and land/community disputes.' },
                { title: '3. Importance in Democracy', text: 'They bring democracy to nearly two-thirds of India’s population (~6,00,000 villages), empower women (1/3rd seat reservation) and children (Bal Sabhas), and ensure local funds match real village needs.' }
              ],
              answer: 'Panchayati Raj is India’s three-tier rural local government (Gram Panchayat, Panchayat Samiti, Zila Parishad). It manages water, roads, schools, health, and welfare schemes while enabling ordinary villagers, women, and youth to participate directly in democracy.'
            },
            {
              id: 'c6-ss-11-ex1',
              exercise: "Think About It & Let's Explore (Pages 167, 170–171) • Patwari Maps, Disadvantaged Groups & Kauṭilya's Tiers",
              question: 'Answer these textbook questions: (a) How can a Patwari’s generations-old maps help us? (b) Why must government pay special attention to disadvantaged sections? (c) How do Panchayats compare to the Central government, and what modern terms fit Kauṭilya’s four units?',
              concept: 'Historical continuity in land records, social justice, and multi-tier design connect ancient and modern India.',
              steps: [
                { title: '(a) Value of Old Patwari Maps', text: 'Generations-old land maps settle boundary or inheritance disputes fairly, reveal changes in river courses, crop fields, forests, and ponds over decades, and act as authentic historical records.' },
                { title: '(b) Supporting Disadvantaged Sections', text: 'Marginalised or poorer groups historically lacked voice and resources; special rules ensure their urgent needs for clean water, schools, health, and dignity are heard fairly.' },
                { title: '(c) Panchayat vs Centre & Kauṭilya’s Units', text: 'Both use elected representatives, assemblies (Gram Sabha vs Parliament), and budgets, though Panchayats combine direct voting by all villagers for local rural tasks rather than national defence. Kauṭilya’s Sangrahaṇa (10 villages) ≈ circle/panchayat cluster; Kārvaṭika (100) ≈ block/taluka; Droṇamukha (400) ≈ district; Sthānīya (800) ≈ division/region.' }
              ],
              answer: '(a) Old maps settle land disputes and trace environmental/settlement changes. (b) Protects equal voice and basic welfare for marginalised citizens. (c) Both are democratic tiers, though Gram Sabha acts directly locally; Kauṭilya’s four levels mirror cluster, block, district, and regional headquarters.'
            },
            {
              id: 'c6-ss-11-q1',
              exercise: 'Questions, Activities & Projects (Page 171) • Q1',
              question: 'Without looking at the text, name the three tiers of the Panchayati Raj system and write the key functions of each tier.',
              concept: 'Village needs flow upward through block planning to district coordination.',
              steps: [
                { title: '1. Village Level — Gram Panchayat', text: 'Direct grassroots tier elected by Gram Sabha; handles drinking water, street cleaning, village roads, primary schools, health, and small local repairs.' },
                { title: '2. Block Level — Panchayat Samiti (Mandal Parishad)', text: 'Links Gram Panchayats and Zila Parishad; combines village development plans, coordinates block schemes (e.g., all-weather rural roads), and distributes funds.' },
                { title: '3. District Level — Zila Parishad (District Panchayat)', text: 'Top rural tier overseeing district-wide plans, allocating resources among blocks, and connecting district programmes with the State government.' }
              ],
              answer: '1. Gram Panchayat (village: water, roads, sanitation, schools); 2. Panchayat Samiti (block: compiles village plans, coordinates schemes & funds); 3. Zila Parishad (district: oversees development across all blocks).'
            },
            {
              id: 'c6-ss-11-q2',
              exercise: 'Questions, Activities & Projects (Page 171) • Q2',
              question: 'Write a letter to the Sarpanch regarding the issue of plastic bags lying on the roadside in the village.',
              concept: 'Citizens communicate civic problems formally to elected local leaders with constructive solutions.',
              steps: [
                { title: 'Formal Letter Format', text: 'To: The Sarpanch, Gram Panchayat [Village Name]. Subject: Urgent action on plastic bags littering village roadsides. Respected Sir/Madam, Plastic bags scattered along our main village road are clogging drains, harming stray cattle, and polluting soil. I kindly request the Gram Panchayat to arrange a cleanliness drive, place separate dustbins at key spots, and encourage villagers to carry cloth/jute bags. Thanking you, [Your Name, Student Class 6].' }
              ],
              answer: 'Formal letter addressed to the Sarpanch highlighting choked drains and danger to cattle from roadside plastic bags, and requesting bins, a clean-up drive, and awareness promoting cloth/jute bags.'
            },
            {
              id: 'c6-ss-11-q3',
              exercise: 'Questions, Activities & Projects (Page 171) • Q3',
              question: 'In your view, what type of person should be a Gram Panchayat member?',
              concept: 'Effective local governance depends on honesty, inclusivity, and practical commitment.',
              steps: [
                { title: 'Ideal Qualities of a Member', text: 'A Gram Panchayat member should be honest, approachable, and selfless (guided by lok seva, gram seva), listen fairly to women, children (Bal Sabha), and poorer families alike, care for environment/water (like Popatrao Pawar), and understand village needs without favouritism.' }
              ],
              answer: 'An ideal Gram Panchayat member should be honest, hardworking, fair to all castes and genders, sensitive to water/sanitation and education issues, and willing to listen actively to every villager including children.'
            },
            {
              id: 'c6-ss-11-q4',
              exercise: 'Questions, Activities & Projects (Page 171) • Q4 Highway School Safety Case',
              question: 'Your village school lies next to a highway and students struggle to cross safely. What solutions can help, which Panchayati Raj institutions can help, and what can students do?',
              concept: 'Combining student initiative with all three Panchayat tiers creates safe infrastructure.',
              steps: [
                { title: 'Possible Engineering & Safety Solutions', text: 'Paint zebra crossings, install "School Ahead — Slow Down" signboards, add speed breakers/rumble strips, build a foot-overbridge or underpass, and assign a crossing guard during opening/closing hours.' },
                { title: 'Which Panchayati Raj Institutions Help & Student Actions', text: 'Students (or Bal Panchayat) can draft a petition with teachers to the Gram Panchayat (Sarpanch) and raise it at the Gram Sabha. Since highways span beyond one village, the Gram Panchayat forwards the proposal via the Panchayat Samiti and Zila Parishad to coordinate with State Highway authorities. Meanwhile, students can walk in supervised groups and use bright reflective tags.' }
              ],
              answer: 'Solutions: zebra crossings, speed breakers, school warning signs, crossing guard, or footbridge. Institutions: Start with Bal Panchayat/Gram Sabha → Gram Panchayat → Panchayat Samiti & Zila Parishad (to coordinate with State Highway officials). Students can submit a petition and cross in supervised groups.'
            }
          ],
          quiz: [
            { q: 'Roughly what fraction of India’s 1.4+ billion population lives in rural areas (~6,00,000 villages)?', options: ['One-tenth', 'Almost two-thirds', 'One-fourth', 'Only 5%'], correct: 1, explanation: 'Nearly two-thirds of Indians live in rural areas across roughly 6,00,000 villages.' },
            { q: 'Who directly elects the members of a Gram Panchayat?', options: ['District Collector', 'The Gram Sabha (all registered adult village voters)', 'Parliament MPs', 'State Governor'], correct: 1, explanation: 'Gram Panchayat members are elected directly by the Gram Sabha.' },
            { q: 'Which Panchayat tier acts as the link at the block level between Gram Panchayats and the Zila Parishad?', options: ['Nagar Nigam', 'Panchayat Samiti (Mandal Parishad)', 'Supreme Court', 'Bal Sabha'], correct: 1, explanation: 'The Panchayat Samiti operates at the block level linking villages to the district-level Zila Parishad.' },
            { q: 'What is the main duty of a "Patwari" assisting village Gram Panchayats?', options: ['Teaching high school science', 'Maintaining villagers’ land records and old maps', 'Operating highway buses', 'Collecting customs duty'], correct: 1, explanation: 'A Patwari maintains official village land records and generations-old maps.' },
            { q: 'Who became transgender Sarpanch of Tarangfal village (Maharashtra) in 2017 with the motto “lok seva, gram seva”?', options: ['Popatrao Pawar', 'Dnyaneshwar Kamble', 'Vandana Bahadur Maida', 'Bunker Roy'], correct: 1, explanation: 'Dnyaneshwar Kamble was elected Sarpanch of Tarangfal in Solapur district in 2017.' },
            { q: 'How did Sarpanch Popatrao Baguji Pawar transform drought-hit Hiware Bazar village in Ahmednagar?', options: ['Built an airport', 'Applied rainwater harvesting, watershed conservation, and planted lakhs of trees', 'Closed all farms', 'Moved the village to Mumbai'], correct: 1, explanation: 'Water harvesting and tree planting recharged groundwater, turning Hiware Bazar prosperous and earning him the Padma Shri (2020).' },
            { q: 'What did the child-friendly Sangkhu Radhu Khandu Gram Panchayat (West Sikkim) build for students?', options: ['Factory warehouses', 'School compound walls for safety and hygienic mid-day meal kitchens', 'Shopping malls', 'Sports stadiums only'], correct: 1, explanation: 'They constructed protective school compound walls and kitchens for clean mid-day meals.' },
            { q: 'Which Rajasthan initiative empowered rural children aged 8–14 with voter IDs and night schools, winning the 2001 World’s Children’s Honorary Award?', options: ['Halma Sabha', 'Children’s Parliament (offshoot of Barefoot College)', 'Zila Parishad', 'Sangkhu Club'], correct: 1, explanation: 'Bunker Roy’s Barefoot College sparked the Children’s Parliament empowering rural youth aged 8–14.' },
            { q: 'How many seats are reserved for women across all three tiers of Panchayati Raj institutions?', options: ['One-tenth', 'One-third (33%)', 'Half in Lok Sabha only', 'None'], correct: 1, explanation: 'One-third of all seats at village, block, and district tiers are reserved for women.' },
            { q: 'In Kauṭilya’s Arthaśhāstra (~2,300 years ago), what was the headquarters established for every 10 villages called?', options: ['Sthānīya', 'Sangrahaṇa', 'Droṇamukha', 'Kārvaṭika'], correct: 1, explanation: 'Kauṭilya listed Sangrahaṇa (10 villages), Kārvaṭika (100), Droṇamukha (400), and Sthānīya (800).' }
          ]
        },
        {
          id: 'ch12',
          number: 12,
          title: 'Grassroots Democracy — Part 3: Local Government in Urban Areas',
          summary: 'Understanding decentralised Urban Local Bodies (ULBs) across wards—Nagar Panchayats (<1 lakh towns), Municipal Councils / Nagar Palikas (1–10 lakh), and Municipal Corporations / Mahanagar Nigams (>10 lakh, such as Mumbai BMC 1865 & India’s oldest Madras Corporation 1688)—Indore’s Swachh Survekshan example, and citizens’ participatory duties.',
          formulas: [
            'Population Tiers: Nagar Panchayat (<1 lakh small towns) | Municipal Council / Nagar Palika (1–10 lakh) | Municipal Corporation / Mahanagar Nigam (>10 lakh)',
            'Historical Milestones: Madras / Greater Chennai Corporation (29 Sep 1688 — oldest; 1792 tax power) | Greater Mumbai Municipal Corporation (1865)',
            'Ward Committees: Health camps, single-use plastic campaigns, monitoring leaks/drains/roads | Revenue: Property tax, water charges, trade licences, paid CRM services'
          ],
          notes: {
            openingQuote: {
              text: '“I desire that … a full-fledged local body should be immediately formed, … so that people may know really what is an administration, what are the franchise, what are the powers, what are the rights and what are the privileges in a small sphere, in their own town, in their own villages.”',
              source: 'Rustom K. Sidhwa, Constituent Assembly Debates (13 October 1949) — NCERT Class 6 Chapter 12'
            },
            sections: [
              {
                title: '1. Decentralised Urban Local Bodies & Historic Corporations',
                intro: 'Cities and towns are far more dense and diverse than villages. Under India’s **decentralised governance pyramid**, urban communities manage civic services directly through **Urban Local Bodies (ULBs)** without waiting for orders from distant state capitals.',
                image: {
                  src: '/images/notes/c6-ss-ch12-mumbai-bmc.jpg',
                  alt: 'Historic headquarters of the Municipal Corporation of Greater Mumbai established in 1865',
                  caption: 'Fig 1: Municipal Corporation of Greater Mumbai (originally Bombay Municipal Corporation, created in 1865).'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch12-chennai-corp.jpg', alt: 'Ripon Building headquarters of Greater Chennai Corporation (formerly Madras Corporation, 1688)', caption: 'Madras (Greater Chennai) Corporation, founded 29 September 1688, is India’s oldest municipal institution.' }
                ],
                subsections: [
                  {
                    heading: 'Three Types of Urban Local Bodies (By Population)',
                    table: {
                      headers: ['City / Town Population', 'Highest Urban Body', 'Examples & Details'],
                      rows: [
                        ['Above 10 lakhs', 'Municipal Corporation (Mahanagar Nigam)', 'Mumbai (1865), Chennai (1688), Indore; handles massive cities with specialised departments'],
                        ['1 lakh to 10 lakhs', 'Municipal Council (Nagar Palika)', 'Serves medium-sized towns and cities'],
                        ['Smaller transitioning towns', 'Nagar Panchayat', 'Governs fast-growing semi-urban towns transitioning from rural villages']
                      ]
                    }
                  }
                ],
                dontMiss: {
                  label: "Don't Miss Out — India’s Oldest Municipal Institution (1688)",
                  text: 'The **Madras Corporation (now Greater Chennai Corporation)** was established on **29 September 1688** following a 1687 charter covering Fort St. George and territories within 16 km; a **1792** Parliamentary Act empowered it to levy municipal taxes.'
                }
              },
              {
                title: '2. Wards, Municipal Functions & How Cities Fund Services',
                intro: 'Every town or city is divided into smaller **wards**, where elected councillors and **Ward Committees** conduct health camps, anti-single-use-plastic drives, and report water leaks, choked drains, or potholes.',
                image: {
                  src: '/images/notes/c6-ss-ch12-health-camp.jpg',
                  alt: 'Urban ward committee facilitating a community health and vaccination camp',
                  caption: 'Fig 2: Ward Committees organise local health camps, cleanliness drives, and report civic faults quickly.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch12-street-vendor.jpg', alt: 'Local street vendor representing urban economic and trade activities regulated by municipal licences', caption: 'Municipalities license shops/vendors, issue marriage/birth certificates, collect taxes, and run fire & water tankers.' }
                ],
                subsections: [
                  {
                    heading: 'Core Functions & Revenue (e.g., Indore Municipal Corporation)',
                    points: [
                      '**Essential Services & Infrastructure:** Roads, street lights, solid waste collection, drains, burial grounds, parks, water tankers, fire services, and ambulances.',
                      '**Social & Civic Regulation:** Checking government schemes, planning local economic/social development, and issuing trade/hoarding **licences** and **birth/marriage certificates**.',
                      '**How ULBs Fund Work:** Through **property taxes, water charges, trade licence fees, fines, paid CRM (Citizen Relationship Management) services** (water/septic tankers, auditoriums, funeral vans, debris clearance), plus **State grants**.'
                    ]
                  }
                ]
              },
              {
                title: '3. Participatory Democracy: Indore’s Lesson & Shared Spirit',
                intro: 'Urban governance succeeds only when **citizens perform their civic duties** alongside officials — proving that even busy cities still carry community solidarity.',
                subsections: [
                  {
                    heading: 'Citizen Partnership in Clean Cities',
                    points: [
                      '**Indore (7 Times Cleanest City!):** Ranked cleanest city in India under **Swachh Survekshan for seven consecutive years** largely because Indore residents faithfully segregated waste, avoided littering, and cooperated with sanitation teams.',
                      '**Sameer & Anita’s Dialogue (Village vs City):** Village friend Sameer explains how village kids persuaded a Gram Sabha member to shift a dangerous low-hanging electric wire; city girl Anita recalls urban neighbours rushing out after heavy rains to rescue residents from a collapsed house—proving **“everyone’s voice matters”** in both places!'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Quick Check: Why does a city with 15 lakh residents have a Mahanagar Nigam while a town of 3 lakh residents has a Nagar Palika?',
                  answer: 'Because ULB tiers depend on population: **> 10 lakh → Municipal Corporation (Mahanagar Nigam)**, **1–10 lakh → Municipal Council (Nagar Palika)**, and smaller towns → **Nagar Panchayat**.'
                }
              }
            ],
            comparisonTable: {
              title: 'Rural Panchayati Raj vs Urban Local Bodies',
              headers: ['Feature', 'Rural — Panchayati Raj', 'Urban — Local Bodies (ULBs)'],
              rows: [
                ['Grassroots Unit', 'Gram Sabha & Gram Panchayat (villages)', 'People of the Ward & Ward Committee'],
                ['Higher Tiers', 'Panchayat Samiti (block) → Zila Parishad (district)', 'Nagar Panchayat / Municipal Council (1–10L) / Municipal Corporation (>10L)'],
                ['Main Local Needs', 'Farm irrigation, rural roads, schools, wells/watersheds', 'Solid waste segregation, drainage, fire safety, traffic, licences & water supply'],
                ['Shared Principle', 'Decentralised grassroots democracy with elected leaders & citizen action', 'Decentralised grassroots democracy with elected councillors & citizen duties']
              ]
            },
            glossary: [
              { term: 'Decentralised Governance', meaning: 'Sharing decision-making power with local elected bodies instead of concentrating control only at central/state capitals.' },
              { term: 'Ward', meaning: 'Smaller administrative unit within a town or city electing a local representative.' },
              { term: 'Municipal Corporation (Mahanagar Nigam)', meaning: 'Highest elected urban local body governing large cities above 10 lakh population.' },
              { term: 'Municipal Council (Nagar Palika)', meaning: 'Elected urban local body governing towns and cities with 1 to 10 lakh residents.' },
              { term: 'CRM (Citizen Relationship Management)', meaning: 'Civic portal/helpdesk (e.g., in Indore) delivering services like water tankers, licences, certificates, and grievance redressal.' }
            ],
            takeaways: [
              '**Urban Local Bodies (ULBs)** practise decentralised democracy across three sizes: **Nagar Panchayat** (<1L), **Municipal Council** (1–10L), and **Municipal Corporation** (>10L).',
              '**Madras Corporation (1688)** is India’s oldest municipal body; **Greater Mumbai Municipal Corporation** began in **1865**.',
              'ULBs run on **property tax, water charges, licence fees, paid services, and grants**, while cities like **Indore** succeed because **responsible citizens** segregate waste and report leaks promptly.'
            ]
          },
          questions: [
            {
              id: 'c6-ss-12-bq1',
              exercise: 'The Big Questions • Q1 & Q2',
              question: 'What are urban local bodies and what are their functions? Why are they important in governance and democracy?',
              concept: 'Rapidly growing towns and diverse cities need responsive local administration funded and guided by residents.',
              steps: [
                { title: '1. Urban Local Bodies & Tiers', text: 'Urban Local Bodies (ULBs) are decentralised self-government bodies in cities and towns arranged by population: Nagar Panchayat (smaller towns), Municipal Council / Nagar Palika (1–10 lakh), and Municipal Corporation / Mahanagar Nigam (>10 lakh), subdivided into Wards and Ward Committees.' },
                { title: '2. Functions & Democratic Importance', text: 'They manage solid waste, clean drains, drinking water, street lights, parks, burial grounds, fire brigades, vaccination camps, birth/marriage certificates, and local development plans. Democracy thrives because residents directly shape neighbourhood priorities without waiting on distant state offices.' }
              ],
              answer: 'Urban Local Bodies (Nagar Panchayats, Municipal Councils, and Municipal Corporations divided into Wards) deliver water, waste management, sanitation, roads, fire services, and certificates. They strengthen participatory democracy by keeping civic decisions close to urban residents.'
            },
            {
              id: 'c6-ss-12-ex1',
              exercise: "Let's Explore & Think About It (Pages 174, 177 & 179) • City Complexity, Indore's Cleanliness & Citizen Duties",
              question: 'Answer these chapter questions: (a) Why is Mumbai or Chennai governance more complex than a village, and how do ULBs fund their work (Fig. 12.4)? (b) How did Indore citizens help make Indore India’s cleanest city 7 years running, and name 4–5 citizen duties?',
              concept: 'Municipal budgets and public cleanliness succeed only when residents actively partner with civic staff.',
              steps: [
                { title: '(a) Complexity & ULB Funding (Fig. 12.4)', text: 'Metropolises hold millions of diverse migrants, skyscrapers, hospitals, factories, and heavy traffic needing 24×7 infrastructure. Looking at Indore Municipal Corporation (Fig. 12.4), ULBs fund activities via Property Tax, Water Charges, Trade/Hoarding Licences, and paid CRM request services (water/septic tankers, auditoriums, funeral vans, mobile toilets, debris clearance), plus State grants.' },
                { title: '(b) Citizen Duties & Indore’s Success', text: 'Indore won Swachh Survekshan 7 years in a row because citizens practised strict waste segregation at home (wet, dry, sanitary), avoided single-use plastics, kept streets litter-free, and held sanitation systems accountable. Five responsible citizen actions: (1) Segregate wet/dry waste; (2) Report leaking water pipes or blocked drains; (3) Pay municipal taxes honestly; (4) Avoid single-use plastics; (5) Protect public parks and street lights.' }
              ],
              answer: '(a) Dense, diverse cities require 24×7 services funded through property taxes, water charges, licence fees, and paid CRM services alongside state grants. (b) Indore succeeded through daily citizen waste segregation and anti-litter discipline; citizens should segregate waste, conserve water, report leaks, pay taxes, and avoid single-use plastics.'
            },
            {
              id: 'c6-ss-12-q1',
              exercise: 'Questions, Activities & Projects (Page 181) • Q1',
              question: 'On your way to school, you and your friends notice that a water pipe is leaking and wasting water. What would you and your friends do?',
              concept: 'Prompt civic reporting exemplifies participatory urban democracy.',
              steps: [
                { title: 'Immediate & Municipal Action', text: '1. Note the exact street/landmark and click a photo or note details carefully. 2. Inform a teacher or parent immediately to contact the Municipal Corporation/Council water-works helpline or Ward Councillor’s CRM portal. 3. Meanwhile, keep pedestrians away from slippery/flooded puddles and alert nearby shopkeepers so someone monitors until repair workers arrive.' }
              ],
              answer: 'Note the exact street location, inform teachers/parents to log a complaint with the Ward Councillor or Municipal Water Works helpline (CRM portal), and place a safe marker nearby so waste stops quickly.'
            },
            {
              id: 'c6-ss-12-q2',
              exercise: 'Questions, Activities & Projects (Page 181–182) • Q2 & Q3',
              question: 'If you invite an urban local body member to class, what questions would you ask, and what expectations do families have from urban local bodies?',
              concept: 'Healthy dialogue aligns municipal priorities with real household expectations.',
              steps: [
                { title: 'Questions for an Urban Councillor (Q2)', text: '1. How are ward budgets decided for road repairs and parks? 2. How is segregated household waste recycled or composted? 3. What steps prevent monsoon waterlogging and mosquito breeding? 4. How can school students join anti-plastic and tree-planting drives?' },
                { title: 'Family Expectations from ULBs (Q3)', text: 'Clean drinking water daily, punctual garbage collection, pothole-free lit streets, covered drains preventing monsoon flooding, safe parks for elders and children, and fast online grievance redressal.' }
              ],
              answer: 'Ask about ward budget priorities, waste recycling, monsoon drain-cleaning, and student participation; families mainly expect clean water supply, daily garbage pickup, pothole-free lit roads, safe parks, and quick complaint resolution.'
            },
            {
              id: 'c6-ss-12-q4',
              exercise: 'Questions, Activities & Projects (Page 182) • Q4',
              question: 'Make a list of characteristics of a good urban local body.',
              concept: 'Transparent finances, responsive helplines, and ecological care define model municipalities.',
              steps: [
                { title: 'Core Traits of a Model ULB', text: 'Transparent budgeting and prompt grievance redressal; efficient door-to-door segregated waste collection; clean drinking water and zero broken water mains; green parks, cycling paths, and safe footpaths; free health camps; and active regular consultation with Ward Committees.' }
              ],
              answer: 'A good ULB is transparent, accountable, quick to resolve citizen complaints, maintains clean water/drains/lit roads, ensures hygienic waste recycling, protects parks and green spaces, and listens actively to Ward Committees.'
            },
            {
              id: 'c6-ss-12-q5',
              exercise: 'Questions, Activities & Projects (Page 182) • Q5',
              question: 'What are the similarities and differences between the Panchayati Raj system in rural areas and urban local bodies?',
              concept: 'Both practise grassroots constitutional democracy at local levels yet adapt structures to village vs city scale.',
              steps: [
                { title: 'Similarities', text: 'Both are decentralised local self-governments forming the base of India’s democratic pyramid; both have elected local representatives (Sarpanches/Panchs vs Ward Councillors/Mayors), reservation for women and disadvantaged groups, and work closely with State governments on water, sanitation, roads, and health.' },
                { title: 'Differences', text: 'Scale & Tiers: Panchayati Raj uses three geographic tiers (Gram Panchayat → Panchayat Samiti → Zila Parishad), while ULBs vary by population size (Nagar Panchayat, Municipal Council, Municipal Corporation) subdivided into Wards. Focus: Rural Panchayats focus strongly on irrigation, farming support, and direct Gram Sabha meetings; ULBs handle complex apartment waste management, traffic, commercial licences, fire brigades, and high-density utilities.' }
              ],
              answer: 'Similarities: Elected grassroots bodies under State laws, reservations, handling local roads/water/sanitation. Differences: Rural areas use 3 connected tiers (Gram Panchayat, Samiti, Zila Parishad) with direct Gram Sabhas, while urban areas use single population-based bodies (Nagar Panchayat / Council / Corporation) divided into Wards handling dense infrastructure, fire services, and trade licences.'
            }
          ],
          quiz: [
            { q: 'Which institution established on 29 September 1688 is the oldest municipal corporation in India?', options: ['Bombay Municipal Corporation', 'Indore Municipal Corporation', 'Madras Corporation (now Greater Chennai Corporation)', 'Delhi Municipal Council'], correct: 2, explanation: 'The Madras Corporation (1688) is India’s oldest municipal institution (Mumbai BMC started in 1865).' },
            { q: 'Who gave the 1949 Constituent Assembly quote calling for full-fledged local bodies in towns and villages?', options: ['Dr. A.P.J. Abdul Kalam', 'Rustom K. Sidhwa', 'Sardar Vallabhbhai Patel', 'Mahatma Gandhi'], correct: 1, explanation: 'Constituent Assembly member Rustom K. Sidhwa delivered that quote on 13 October 1949.' },
            { q: 'What does "decentralised" governance mean for urban local bodies?', options: ['Every street decision is taken only by the Prime Minister', 'Local communities have a direct say on managing their own area instead of central top-down control', 'Cities have no laws', 'Taxes are abolished'], correct: 1, explanation: 'Decentralised bodies let local residents and elected councillors take direct local decisions.' },
            { q: 'Which urban local body governs towns and smaller cities with populations between 1 lakh and 10 lakh?', options: ['Nagar Panchayat', 'Municipal Council (Nagar Palika)', 'Municipal Corporation (Mahanagar Nigam)', 'Zila Parishad'], correct: 1, explanation: 'Below 1 lakh = Nagar Panchayat; 1–10 lakh = Municipal Council (Nagar Palika); >10 lakh = Municipal Corporation (Mahanagar Nigam).' },
            { q: 'Which Indian city won the cleanest city rank under Swachh Survekshan for seven consecutive years?', options: ['Mumbai', 'Indore', 'Chennai', 'Ahmedabad'], correct: 1, explanation: 'Indore (Madhya Pradesh) achieved this through municipal discipline and active citizen cooperation.' },
            { q: 'What do urban "Ward Committees" typically help facilitate in a city neighbourhood?', options: ['Conducting health camps, anti-single-use-plastic drives, and reporting blocked drains or water leaks', 'Signing international treaties', 'Printing Indian currency notes', 'Managing national borders'], correct: 0, explanation: 'Ward Committees handle grassroots health camps, campaigns, and report local leaks, drains, or road damage.' },
            { q: 'Which of the following is a paid or fee-based revenue source shown in Indore Municipal Corporation services (Fig. 12.4)?', options: ['Property tax, water charges, and trade licences', 'Income tax from Parliament', 'Customs tax on foreign gold', 'Printing postage stamps'], correct: 0, explanation: 'Urban local bodies raise funds via property tax, water charges, business/hoarding licences, and CRM paid services like water tankers.' },
            { q: 'In what year was the Municipal Corporation of Greater Mumbai originally created?', options: ['1688', '1792', '1865', '1950'], correct: 2, explanation: 'Originally named Bombay Municipal Corporation, it was created in 1865.' },
            { q: 'In Sameer and Anita’s conversation, what did Sameer’s village kids achieve through local democracy?', options: ['Built a metro train', 'Persuaded a Gram Sabha member to shift a dangerous low-hanging electric pole', 'Moved to Chennai', 'Collected property tax'], correct: 1, explanation: 'Even village children reported a hazardous low-hanging wire and successfully persuaded a Gram Sabha member to get the post shifted.' },
            { q: 'Why must urban citizens actively perform duties like segregating waste and reporting street leaks?', options: ['Local officials do nothing', 'Urban bodies function efficiently only as a participatory democracy partnership with citizens', 'Only rich areas get water', 'Voting happens every day'], correct: 1, explanation: 'As participatory democracy teaches, waste segregation and citizen vigilance make municipal services work effectively.' }
          ]
        },
        {
          id: 'ch13',
          number: 13,
          title: 'The Value of Work',
          summary: 'Distinguishing economic activities (performed for money or payment in kind—salary, wages, fee) from non-economic activities (driven by love, care, gratitude, and sevā), understanding value addition through Rajesh the carpenter’s craft, and celebrating Swachh Bharat Abhiyan, Van Mahotsav, and gurdwara langars.',
          formulas: [
            'Economic Activity = Generates money or money’s worth (Salary = regular monthly, Wage = daily/periodic pay, Fee = professional advice, Payment in kind = non-cash goods)',
            'Non-Economic Activity = Driven by love, care, respect, gratitude (family care, volunteering, sevā)',
            'Value Addition Example: Carpenter Rajesh buys wood ₹600 → makes & sells chair for ₹1,000 → ₹400 = monetary value added by skill, time & effort',
            'Community Strength: Gurdwara langars / temple prasād (Sevā), Swachh Bharat Abhiyan, Van Mahotsav (tree plantation)'
          ],
          notes: {
            openingQuote: {
              text: '“When you are doing any work, do not think of anything beyond. Do it as worship, as the highest worship, and devote your whole life to it for the time being.”',
              source: 'Swami Vivekananda — NCERT Class 6 Chapter 13'
            },
            sections: [
              {
                title: '1. Economic vs Non-Economic Activities',
                intro: 'Every day, people around us juggle varied tasks—as **Anu and Kabir** discovered! Their neighbour **Geeta Aunty** flies jets for the Indian Air Force, Kabir’s grandfather teaches kids for free, Anu’s parents run a uniform shop (plus her mother teaches stitching free), and **Rohan** develops software while volunteering on weekends.',
                image: {
                  src: '/images/notes/c6-ss-ch13-shopkeeper-work.jpg',
                  alt: 'Garment shopkeeper conducting economic activity in the market',
                  caption: 'Fig 1: Selling uniforms and ready-made garments earns income — an economic activity.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch13-office-work.jpg', alt: 'Software engineer working on computer applications representing salaried economic work', caption: 'Paid office work is economic; teaching computer skills free on weekends is non-economic.' }
                ],
                subsections: [
                  {
                    heading: 'How to Classify Daily Tasks',
                    points: [
                      '**Economic Activities:** Performed for money or money’s worth (business owners selling school bags, farmers selling crops, lawyers earning a **fee**, truck drivers, factory workers, Air Force pilots).',
                      '**Non-Economic Activities:** Performed out of love, care, gratitude, or respect without income (parents cooking family meals, helping children with homework, youth caring for grandparents, volunteering free classes).'
                    ]
                  }
                ],
                marginTerms: [
                  { term: 'Market & Fee', meaning: 'A market is where goods/services are exchanged; a fee is payment made to professionals like doctors or lawyers.' },
                  { term: 'Money’s Worth', meaning: 'Monetary value placed on an object or service based on the benefit derived from it.' }
                ]
              },
              {
                title: '2. Forms of Payment & Value Addition',
                intro: 'In Kamlapur village, **Kavya** saw four ways workers are compensated—plus how craft transforms raw material into higher **value**.',
                subsections: [
                  {
                    heading: 'Four Ways People Are Compensated',
                    table: {
                      headers: ['Payment Type', 'Meaning', 'Textbook Example'],
                      rows: [
                        ['Salary', 'Fixed regular (usually monthly) payment by an employer', 'Kavya’s uncle (bulldozer technician) & aunt (post office); Geeta Aunty; Rohan'],
                        ['Fee', 'Payment for specific professional advice or tutoring', 'Kavya’s aunt earning weekly fees for evening online exam classes; doctors/lawyers'],
                        ['Wage', 'Pay earned by a worker for a specific period (daily/hourly)', 'Sahil working on a tractor earning a daily wage'],
                        ['Payment in Kind', 'Non-cash goods received in return for work performed', 'Sahil receiving part of his farm labour pay as fresh mangoes of equal value']
                      ]
                    }
                  },
                  {
                    heading: 'How Value Addition Works (Carpenter Rajesh)',
                    points: [
                      'Kavya’s father **Rajesh** buys raw wood for **₹600**, uses carpentry tools, skill, and time to build a finished chair, and sells it for **₹1,000**.',
                      'The extra **₹400** (₹1,000 − ₹600) is the monetary value of Rajesh’s **skill, time, and effort**—transforming raw wood into higher usefulness (**value addition**).'
                    ]
                  }
                ],
                reviseBox: {
                  question: 'Page 191 Let’s Explore: Which of these create monetary value — Baker, Tailor, Farmer repairing own tractor, Doctor, Parents cooking dinner, Scientist, Caring for sick grandparent?',
                  answer: 'Monetary value (economic): **Baker, Tailor (paid), Doctor, Scientist** (note: repairing one’s own tractor saves paying a mechanic/aids farm business, whereas **parents cooking dinner** and **caring for a sick grandparent** are precious **non-economic** care).'
                }
              },
              {
                title: '3. Why Non-Economic Activities & Sevā Matter Deeply',
                intro: 'Money is not the only measure of worth! Non-economic work builds gratitude, health, social harmony, and clean neighbourhoods.',
                image: {
                  src: '/images/notes/c6-ss-ch13-community-langar.jpg',
                  alt: 'Community kitchen langar serving free meals to everyone as selfless seva',
                  caption: 'Fig 2: Gurdwara langars and temple prasād distribution embody sevā — selfless service without expectation.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch13-tree-planting.jpg', alt: 'School students planting saplings together during Van Mahotsav environmental drive', caption: 'Collective campaigns like Van Mahotsav and Swachh Bharat Abhiyan unite communities for public good.' }
                ],
                subsections: [
                  {
                    heading: 'Three Inspiring Expressions of Non-Economic Value',
                    points: [
                      '**Sevā (Selfless Service):** Free **langars** (community kitchens at gurdwaras like the Golden Temple) and **prasād** at temples serve every visitor equally out of gratitude and generosity.',
                      '**Swachh Bharat Abhiyan:** Collective citizen action cleaning home surroundings, streets, roads, and parks builds a healthier nation.',
                      '**Van Mahotsav (Festival of Forests):** Brings schools and communities together for tree-planting drives to protect nature.'
                    ]
                  }
                ]
              }
            ],
            comparisonTable: {
              title: 'Economic Activities vs Non-Economic Activities',
              headers: ['Dimension', 'Economic Activities', 'Non-Economic Activities'],
              rows: [
                ['Primary Purpose', 'Earn money, livelihood, or monetary value', 'Express love, care, gratitude, duty, or selfless sevā'],
                ['Compensation', 'Salary, daily wage, professional fee, profit, or payment in kind', 'No money involved; emotional satisfaction & social welfare'],
                ['Value Addition', 'Transforms raw items into higher-priced goods (e.g., carpenter +₹400)', 'Builds family bonding, social trust & greener cleaner society'],
                ['Textbook Examples', 'Pilot, shopkeeper, software engineer, construction technician, farm labourer', 'Teaching neighbourhood kids free, free women’s stitching group, langar sevā, Swachh Bharat, Van Mahotsav']
              ]
            },
            glossary: [
              { term: 'Economic Activity', meaning: 'Work involving money or performed in exchange for money/money’s worth.' },
              { term: 'Non-Economic Activity', meaning: 'Work not generating income, done out of care, love, gratitude, respect, or selfless service.' },
              { term: 'Salary & Wage', meaning: 'Salary is regular fixed (monthly) employee pay; wage is pay for a specific work duration (e.g., daily farm wage).' },
              { term: 'Payment in Kind', meaning: 'Non-cash payment in goods (such as mangoes given to a farm worker) instead of currency.' },
              { term: 'Value Addition', meaning: 'Increase in usefulness and monetary worth added at each stage of transforming materials (e.g., wood ₹600 → chair ₹1,000).' },
              { term: 'Sevā', meaning: 'Selfless service rendered to community or fellow humans without expecting money in return.' }
            ],
            takeaways: [
              'All human work divides into **economic activities** (done for money/kind) and **non-economic activities** (done out of love, duty, and **sevā**).',
              'Workers earn **salaries, wages, fees,** or **payment in kind**, while skilled work creates **value addition**.',
              '**Non-economic care** at home plus community drives (**langars, Swachh Bharat Abhiyan, Van Mahotsav**) enrich happiness and national wellbeing far beyond money.'
            ]
          },
          questions: [
            {
              id: 'c6-ss-13-bq1',
              exercise: 'The Big Questions • Q1 & Q2',
              question: 'What are the different types of activities that people engage in, and what is their contribution to our everyday lives?',
              concept: 'Society relies on a constant interplay between paid livelihoods and unpaid care/service.',
              steps: [
                { title: '1. Types of Activities', text: 'People engage in two main types of activities: Economic activities (generating money or money’s worth through salaries, fees, wages, profits, or payment in kind) and Non-economic activities (performed without monetary income out of care, gratitude, duty, or sevā).' },
                { title: '2. Contribution to Everyday Life', text: 'Economic work supplies food, clothes, transport, homes, software, and postal/bank services while creating value addition (e.g., carpenter turning wood into chairs). Non-economic work keeps families nourished, elders cared for, kids tutored, streets clean (Swachh Bharat), and forests greener (Van Mahotsav).' }
              ],
              answer: 'Human work splits into economic activities (paid jobs/businesses supplying goods, services, and value addition) and non-economic activities (family care, free teaching, langar sevā, Swachh Bharat, Van Mahotsav) — both indispensable for healthy everyday life.'
            },
            {
              id: 'c6-ss-13-ex1',
              exercise: "Let's Explore & Think About It (Pages 185, 187 & 193) • Anu-Kabir Characters, Value Table & Festivals",
              question: 'Classify the activities in Anu and Kabir’s neighbourhood (Geeta Aunty, Kabir’s grandfather, Anu’s parents, and Rohan) as economic or non-economic, and explain why community festivals are valuable even when non-economic.',
              concept: 'One individual often performs both paid work and unpaid community service in the same week.',
              steps: [
                { title: 'Classification of Anu & Kabir’s Story', text: '1. Geeta Aunty (Air Force pilot, salaried) → Economic. 2. Kabir’s Grandfather (free geography classes, gardening, errands) → Non-economic. 3. Anu’s Parents running uniform shop → Economic; Maa teaching stitching free to women’s group → Non-economic. 4. Rohan working at software firm (salary) → Economic; Rohan teaching weekend computer skills free → Non-economic.' },
                { title: 'Why Non-Economic Festivals Matter', text: 'When neighbours decorate together, cook, and share festival feasts, no money changes hands for pay—making it a non-economic activity—yet it fosters joy, cultural continuity, forgiveness, and lasting community bonds.' }
              ],
              answer: 'Economic: Geeta Aunty (pilot), Anu’s parents (uniform shop), Rohan (software company). Non-economic: Grandfather (free classes/errands), Anu’s mother (free stitching), Rohan (weekend volunteering), and community festivals that strengthen social warmth and shared joy.'
            },
            {
              id: 'c6-ss-13-q1',
              exercise: 'Questions, Activities & Projects (Page 193) • Q1',
              question: 'How are economic activities different from non-economic activities?',
              concept: 'Motivation and monetary exchange distinguish economic from non-economic work.',
              steps: [
                { title: 'Economic Activities', text: 'Done in exchange for money or money’s worth (salary, wages, fee, business profit, or payment in kind); they generate monetary income and value addition (e.g., farmer selling wheat, doctor charging consultation fee).' },
                { title: 'Non-Economic Activities', text: 'Done out of affection, moral duty, gratitude, or selfless service (sevā) without money (e.g., parents cooking dinner, helping a grandparent, temple/gurdwara volunteering).' }
              ],
              answer: 'Economic activities earn money or goods in return (creating monetary value/income), whereas non-economic activities are performed out of love, care, respect, or selfless service (sevā) without payment.'
            },
            {
              id: 'c6-ss-13-q2',
              exercise: 'Questions, Activities & Projects (Page 193) • Q2',
              question: 'What kind of economic activities do people engage in? Illustrate with examples.',
              concept: 'Economic activities span selling goods, skilled professions, manufacturing, transport, and public services.',
              steps: [
                { title: 'Retail, Farming & Manufacturing', text: 'Shopkeepers selling garments or school bags; farmers selling harvested crops; carpenter Rajesh converting ₹600 wood into a ₹1,000 chair (value addition); factory workers manufacturing cars.' },
                { title: 'Transport & Professional Services', text: 'Truck drivers carrying goods, software engineers (Rohan), Air Force pilots (Geeta Aunty), postal workers, doctors, teachers, lawyers, and construction technicians operating bulldozers.' }
              ],
              answer: 'People earn livelihoods across retail trade (shopkeepers), farming, skilled crafts (carpenters, bakers, tailors), factory production, transport (truck drivers), public service (pilots, postal staff), and professions (doctors, lawyers, software engineers).'
            },
            {
              id: 'c6-ss-13-q3',
              exercise: 'Questions, Activities & Projects (Page 193) • Q3',
              question: 'There is great value attached to people who are engaged in community service activities. Comment on this statement.',
              concept: 'Dignity and social gratitude come from uplifting others, not merely earning cash.',
              steps: [
                { title: 'Why Community Service Commands Respect', text: 'Voluntary sevā — like serving free meals in gurdwara langars, teaching underprivileged youth (Rohan, Kabir’s grandfather, Kamal Parmar), planting trees in Van Mahotsav, or cleaning streets under Swachh Bharat Abhiyan — expects zero personal payment.' },
                { title: 'Lasting Social Impact', text: 'Such volunteers reduce loneliness and hunger, teach gratefulness, safeguard nature, and create cleaner, kinder neighbourhoods where money alone could never build trust.' }
              ],
              answer: 'People engaged in community service (langar sevā, free evening teaching, Van Mahotsav, Swachh Bharat) earn deep societal respect because they donate time and compassion selflessly, uplifting disadvantaged neighbours and improving public spaces for all.'
            },
            {
              id: 'c6-ss-13-q4',
              exercise: 'Questions, Activities & Projects (Page 193) • Q4',
              question: 'What are the various ways in which people are compensated for various economic activities? Give some examples.',
              concept: 'Employers and clients pay workers through salaries, wages, fees, or goods in kind depending on job type.',
              steps: [
                { title: '1. Salary', text: 'Fixed regular (usually monthly) payment from an employer — e.g., software engineer Rohan, post-office employee (Kavya’s aunt), or Air Force pilot Geeta Aunty.' },
                { title: '2. Wage', text: 'Fixed pay calculated per day, hour, or task duration — e.g., farm labourer Sahil driving a tractor or construction daily-wagers.' },
                { title: '3. Fee', text: 'Charge paid for professional expertise or services — e.g., lawyer arguing a court case, doctor examining a patient, or Kavya’s aunt’s weekly online tuition.' },
                { title: '4. Payment in Kind', text: 'Non-cash compensation using valuable goods — e.g., Sahil receiving fresh mangoes equal in value alongside cash.' }
              ],
              answer: 'Workers receive (1) Salary (regular monthly pay: pilots, office/postal staff), (2) Wage (daily/periodic pay: farm & construction labourers), (3) Fee (professional services: doctors, lawyers, tutors), and (4) Payment in kind (non-cash goods like mangoes/grain alongside or instead of cash).'
            }
          ],
          quiz: [
            { q: 'Who wrote “When you are doing any work, do not think of anything beyond. Do it as worship…”?', options: ['Mahatma Gandhi', 'Swami Vivekananda', 'Tiruvalluvar', 'Rabindranath Tagore'], correct: 1, explanation: 'Swami Vivekananda gave this inspiring quote opening Chapter 13.' },
            { q: 'Which of Anu’s brother Rohan’s activities is an ECONOMIC activity?', options: ['Teaching computer skills free to youth on weekends', 'Working at a software company for a monthly salary', 'Helping Kabir water his garden', 'Cleaning his bedroom'], correct: 1, explanation: 'Paid software employment is economic; weekend volunteering is non-economic.' },
            { q: 'What do we call a fixed, regular (usually monthly) payment made by an employer to an employee?', options: ['Wage', 'Fee', 'Salary', 'Payment in kind'], correct: 2, explanation: 'A fixed regular monthly payment is called a salary.' },
            { q: 'How are doctors, lawyers, and evening tutors typically paid for professional advice/services?', options: ['Fee', 'Salary', 'Tax', 'Gratitude only'], correct: 0, explanation: 'Professionals like doctors and lawyers earn a fee.' },
            { q: 'In the Kamlapur mango orchard story, farm labourer Sahil received cash plus mangoes. Receiving mangoes is an example of:', options: ['Profit margin', 'Payment in kind', 'Free sevā', 'Bank loan'], correct: 1, explanation: 'Non-cash compensation given in goods is called payment in kind.' },
            { q: 'Carpenter Rajesh buys wood for ₹600 and sells a finished chair for ₹1,000. What does the ₹400 difference represent?', options: ['Cost of wood', 'Value addition from Rajesh’s skill, time, and effort', 'A government fine', 'Loss on sale'], correct: 1, explanation: 'Transforming ₹600 wood into a ₹1,000 chair creates ₹400 in value addition.' },
            { q: 'Serving free hot meals to everyone at a gurdwara "langar" exemplifies which non-economic concept?', options: ['Fee-for-service', 'Sevā (selfless service)', 'Retail trade', 'Value-added tax'], correct: 1, explanation: 'Langars practise sevā—selfless service driven by gratitude and equality.' },
            { q: 'What is "Van Mahotsav" celebrated across Indian schools and communities?', options: ['A music contest', 'The festival of forests promoting tree-planting drives', 'A cricket tournament', 'A grain harvest tax'], correct: 1, explanation: 'Van Mahotsav mobilises communities for collective tree planting and forest conservation.' },
            { q: 'Which nationwide campaign relies on collective citizen effort to clean streets, parks, and public surroundings?', options: ['PMGSY', 'Swachh Bharat Abhiyan', 'People of India Project', 'Halma'], correct: 1, explanation: 'Swachh Bharat Abhiyan celebrates collective community cleanliness.' },
            { q: 'Which statement correctly distinguishes economic and non-economic work?', options: ['Only factory jobs count as valuable', 'Non-economic work is useless to society', 'Economic work generates monetary value, while non-economic work enhances social & family wellbeing without pay', 'Farmers never do economic work'], correct: 2, explanation: 'Economic activities create monetary value, whereas non-economic care and sevā elevate life quality and community harmony.' }
          ]
        },
        {
          id: 'ch14',
          number: 14,
          title: 'Economic Activities Around Us',
          summary: 'Understanding how diverse livelihoods classify into Primary (nature extraction), Secondary (processing/manufacturing & utilities), and Tertiary (supporting services) sectors—and tracing sector interdependence through Gujarat’s AMUL dairy cooperative (Sardar Patel, Tribhuvandas Patel, Dr. Varghese Kurien) and textbook manufacturing + paper recycling.',
          formulas: [
            'Primary Sector (Nature): Farming, forestry, fishing, livestock, mining | Secondary Sector (Processing/Utilities): Factories, mills, construction, water/electricity/solar power | Tertiary Sector (Services): Transport, banking, retail, healthcare, IT',
            'AMUL Case (Anand, Gujarat — founded 1946): Cows/Milk (Primary) → Dairy pasteurisation, butter, cheese & milk powder (Secondary) → Trucks, trains & retail stores (Tertiary)',
            'Leadership of AMUL Cooperative: Advised by Sardar Vallabhbhai Patel; led by Tribhuvandas Patel & Dr. Varghese Kurien',
            'Book & Recycling Facts: 1 tonne of recycled paper saves 17 trees + 2.5 cubic metres landfill + 70% less energy & water!'
          ],
          notes: {
            openingQuote: {
              text: '“The root of prosperity is economic activity, the lack of it brings material distress. The absence of fruitful economic activity endangers both current prosperity and future growth.”',
              source: 'Kauṭilya’s Arthaśhāstra — NCERT Class 6 Chapter 14'
            },
            sections: [
              {
                title: '1. Classifying Economic Work into Three Sectors',
                intro: 'Modern economies encompass countless jobs—from grain farming and car factories to drone design and teaching. To understand how they connect, economists group livelihoods into **three economic sectors**: **Primary**, **Secondary**, and **Tertiary**.',
                subsections: [
                  {
                    heading: 'Primary, Secondary & Tertiary Sectors Defined',
                    points: [
                      '**A. Primary Sector (Directly from Nature):** Activities extracting raw materials directly from nature—**agriculture** (grains/vegetables, greenhouse farming), **raising livestock**, **forestry** (timber), **fishing**, poultry farms, and **mining** (coal/iron ore).',
                      '**B. Secondary Sector (Processing, Manufacturing & Utilities):** Transforms primary raw materials into finished products—turning wheat into flour, groundnuts into oil, wood into **furniture/paper**, cotton into textiles, iron/steel into **automobiles** (India produced **45 lakh cars, 10.3 lakh commercial vehicles, 8.6 lakh 3-wheelers, and 2 crore 2-wheelers in 2022**!), plus **construction** and supplying **electricity, solar power, gas, and water**.',
                      '**C. Tertiary / Service Sector:** Provides intangible **services** supporting both sectors and consumers—**truck/rail/air transport, warehouses, retail shops, banking, healthcare, teaching, lawyers, mobile/internet communication, software development, and hotels**.'
                    ]
                  }
                ],
                marginTerms: [
                  { term: 'Monetary Value', meaning: 'Worth of something measured directly in money.' },
                  { term: 'Warehouses', meaning: 'Large buildings used for storing manufactured or agricultural goods before distribution.' },
                  { term: 'Retail & Export', meaning: 'Retail sells small quantities directly to end consumers; export sells domestic goods to foreign countries.' }
                ]
              },
              {
                title: '2. Sector Interdependence: The Inspiring Story of AMUL (1946)',
                intro: 'In the early 1940s, dairy farmers in **Anand (Gujarat)** cycled or walked under scorching heat so milk would not curdle, often cheated by greedy **middlemen**. Seeking help from **Sardar Vallabhbhai Patel**, farmers formed a self-owned **cooperative** — **Anand Milk Union Limited (AMUL)** in **1946** under **Tribhuvandas Patel** and dairy engineer **Dr. Varghese Kurien**.',
                image: {
                  src: '/images/notes/c6-ss-ch14-amul-cooperative.jpg',
                  alt: 'Village women pouring fresh milk together at an Indian dairy cooperative collection centre',
                  caption: 'Fig 1: Primary sector — AMUL cooperative farmers collect milk directly without relying on exploitative middlemen.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch14-dairy-factory.jpg', alt: 'Modern automated dairy factory pasteurising milk and packaging butter and dairy products', caption: 'Secondary sector — Dairy plants pasteurise milk and make butter, cheese, ghee, and milk powder.' }
                ],
                subsections: [
                  {
                    heading: 'How AMUL Connects All Three Sectors',
                    points: [
                      '**Primary Sector:** Cooperative farmers (including women) rear cows/buffaloes and sell fresh milk directly based on quality & quantity.',
                      '**Secondary Sector:** Cooperative plants **pasteurise** (heat to specific temperature to kill harmful bacteria) surplus milk into butter, ghee, cheese, and milk powder—freeing farmers from middlemen.',
                      '**Tertiary Sector:** Refrigerated trucks, railways, ships, warehouses, and retail stores sell AMUL products across India and export them globally!'
                    ]
                  }
                ],
                dontMiss: {
                  label: "Don't Miss Out — Other Famous Indian Milk Cooperatives",
                  text: 'Like AMUL in Gujarat, India has many thriving dairy cooperatives empowering rural families: **Nandini** (Karnataka), **Mother Dairy** (Delhi-NCR), **Aavin** (Tamil Nadu), **Vijaya** (Andhra Pradesh), **Kevi** (Nagaland), **Sudha** (Bihar), and **Verka** (Punjab).'
                }
              },
              {
                title: '3. From Trees to Textbooks & Recycling Paper Responsibly',
                intro: 'Every textbook on your desk exists only because all three economic sectors work smoothly in sequence—and reusing/recycling paper protects forests too!',
                image: {
                  src: '/images/notes/c6-ss-ch14-paper-mill.jpg',
                  alt: 'Industrial paper mill converting processed wood pulp into rolls of paper for printing',
                  caption: 'Fig 2: Secondary sector — Paper mills turn forestry wood pulp into sheets ready for textbook printing.'
                },
                gallery: [
                  { src: '/images/notes/c6-ss-ch14-bookstore-retail.jpg', alt: 'Students and families purchasing printed textbooks and stationery at a retail bookstore', caption: 'Tertiary sector — Trucks and retail bookstores deliver finished textbooks into students’ hands.' }
                ],
                subsections: [
                  {
                    heading: 'Fig. 14.1 — How Books Are Made Across Three Sectors',
                    points: [
                      '**Step 1 (Primary):** Forestry workers cut trees sustainably to supply raw timber logs.',
                      '**Step 2 (Tertiary):** Timber trucks transport heavy logs from forests to mills, while printers/publishers later ship finished books to retail shops.',
                      '**Step 3 (Secondary):** Pulp and paper factories convert wood fibres into smooth paper reels, and printing presses print & bind textbooks.'
                    ]
                  }
                ],
                dontMiss: {
                  label: 'Save Trees — Why Recycling 1 Tonne of Paper Matters',
                  text: 'Recycling just **one tonne of used paper** saves **17 trees**, spares **2.5 cubic metres** of landfill space, and uses **70% less energy and water** than making fresh paper from wood pulp!'
                },
                reviseBox: {
                  question: 'Quick Check: Classify these 4 jobs in a bakery supply chain: Wheat farmer, Delivery van driver, Bread oven factory, Neighbourhood bakery shop.',
                  answer: 'Wheat farmer = **Primary** • Bread factory = **Secondary** • Delivery van driver & Neighbourhood retail shop = **Tertiary**.'
                }
              }
            ],
            comparisonTable: {
              title: 'Three Sectors of Economic Activity Compared',
              headers: ['Economic Sector', 'Core Function', 'Real Examples (AMUL & Textbooks)'],
              rows: [
                ['Primary Sector', 'Extracts or harvests raw materials directly from nature', 'Farming wheat/cotton, dairy cows producing milk, forestry logs, mining, fishing'],
                ['Secondary Sector', 'Transforms primary inputs into finished goods & provides utilities', 'Butter/milk-powder factory, paper mill, printing press, car plant, solar electricity'],
                ['Tertiary (Service) Sector', 'Supports Primary & Secondary production and delivers services', 'Truck/rail transport, warehouses, retail bookstores, banking, IT, hospitals']
              ]
            },
            glossary: [
              { term: 'Primary Sector', meaning: 'Economic activities extracting raw goods directly from nature (farming, fishing, mining, forestry).' },
              { term: 'Secondary Sector', meaning: 'Economic activities processing raw materials into manufactured products or supplying water/electricity/construction.' },
              { term: 'Tertiary (Service) Sector', meaning: 'Economic activities providing supporting services like transport, trade, banking, health, and IT.' },
              { term: 'Cooperative', meaning: 'Member-owned formal association pooling production, processing, and sales to earn fair returns together.' },
              { term: 'Middlemen', meaning: 'Intermediaries buying goods from farmers/producers to resell to consumers for a fee.' },
              { term: 'Pasteurisation', meaning: 'Heating milk to a controlled temperature to destroy harmful bacteria so it stays safe longer.' }
            ],
            takeaways: [
              'Economic work groups into **Primary** (nature), **Secondary** (manufacturing & utilities), and **Tertiary** (services) sectors.',
              'None can stand alone: Gujarat’s **AMUL cooperative (1946)** and **textbook publishing** showcase farmers, factories, and transport/shops working as one chain.',
              'Smart **paper conservation and recycling** (1 tonne = 17 trees + 70% water/energy saved) protects natural primary resources.'
            ]
          },
          questions: [
            {
              id: 'c6-ss-14-bq1',
              exercise: 'The Big Questions • Q1, Q2 & Q3',
              question: 'How are economic activities classified into sectors, what differentiates them, and how are the three sectors interconnected?',
              concept: 'Shared production traits define each sector, while supply chains bind all three together.',
              steps: [
                { title: '1. Classification & What Differentiates Sectors', text: 'Economic activities fall into three sectors based on how close they sit to nature vs processing vs service: Primary extracts directly from nature (farming, fishing, forestry, mining); Secondary processes primary raw materials into goods or utilities (textiles, steel, milk powder, electricity); Tertiary delivers supporting services (transport, banking, retail, IT, teaching).' },
                { title: '2. Interdependence Among Sectors', text: 'No sector functions in isolation: Primary supplies raw milk or timber logs, Secondary factories process butter or paper, and Tertiary trucks, warehouses, banks, and shops move inputs and finished items to consumers.' }
              ],
              answer: 'Economic activities are grouped into Primary (nature-based extraction), Secondary (processing raw inputs into goods/utilities), and Tertiary (services). All three depend closely on one another to transform raw nature into products reaching homes.'
            },
            {
              id: 'c6-ss-14-ex1',
              exercise: "Let's Explore & Think About It (Pages 199–200, 206–207) • Secondary & Book Flowchart + Saving Paper",
              question: 'Answer these chapter activities: (a) Classify the textbook production stages in Fig. 14.1 (logs, truck transport, paper mill, printing press, bookstore) into sectors; (b) List ways students can use paper judiciously in classrooms and school offices.',
              concept: 'Tracing everyday classroom notebooks connects economics directly to environmental stewardship.',
              steps: [
                { title: '(a) Fig. 14.1 Sector Classification (Trees → Books)', text: 'Cutting timber trees (forestry) → Primary Sector. Heavy log trucks carrying timber & delivery vans/retail bookstores selling books → Tertiary Sector. Wood-pulp paper mills and textbook printing presses → Secondary Sector.' },
                { title: '(b) Using Paper Judiciously at School', text: 'Write on both sides of notebook pages without wasting half-used books; use rough slates/reusable boards or scrap one-sided office printouts for drafts; submit clean digital notices where possible; and send old exam sheets and newspapers for paper recycling (1 tonne saves 17 trees!).' }
              ],
              answer: '(a) Forestry = Primary; Paper mill & Printing press = Secondary; Log transport & Bookstore retail = Tertiary. (b) Write on both sides, reuse one-sided printouts for rough work, share class textbooks, use digital circulars, and recycle old notebooks.'
            },
            {
              id: 'c6-ss-14-q1',
              exercise: 'Questions, Activities & Projects (Page 208) • Q1',
              question: 'What is the primary sector? How is it different from the secondary sector? Give two examples.',
              concept: 'Distinguish harvesting natural inputs from manufacturing transformed finished goods.',
              steps: [
                { title: 'Primary Sector', text: 'Economic activities directly dependent on nature to extract or harvest raw resources. Examples: growing rice/cotton in fields, milking cows, fishing, forestry, and mining coal.' },
                { title: 'How Primary Differs from Secondary Sector', text: 'Whereas the Primary sector collects raw materials directly from soil, forests, seas, or mines, the Secondary sector depends on Primary outputs and processes or manufactures them into altered products or utilities — e.g., milling wheat into flour or converting wood pulp into paper and furniture.' }
              ],
              answer: 'The Primary sector extracts raw materials directly from nature (e.g., dairy farming, forestry, coal mining), whereas the Secondary sector transforms those raw materials into finished goods or utilities (e.g., making butter/milk powder from milk, or paper/furniture from timber).'
            },
            {
              id: 'c6-ss-14-q2',
              exercise: 'Questions, Activities & Projects (Page 208) • Q2',
              question: 'How does the secondary sector depend on the tertiary sector? Illustrate with a few examples.',
              concept: 'Factories cannot obtain raw supplies, pay workers, or reach buyers without transport, banking, and retail.',
              steps: [
                { title: '1. Transport & Warehousing', text: 'Dairy plants and paper mills rely on trucks, railways, and cold-storage warehouses to bring raw milk/logs in and ship finished butter or textbooks out nationwide.' },
                { title: '2. Banking, Retail & Tech Services', text: 'Factories use banks for payments/loans, internet & phone networks for orders, technicians for machine maintenance, and wholesale/retail stores to sell products to families.' }
              ],
              answer: 'The secondary sector depends on tertiary services for truck/rail transport of raw inputs and finished goods, warehousing, bank finance and salaries, software/telecom networks, equipment repair technicians, and retail shops.'
            },
            {
              id: 'c6-ss-14-q3',
              exercise: 'Questions, Activities & Projects (Page 208) • Q3 Interdependence Flow Diagram',
              question: 'Give an example of interdependence between primary, secondary, and tertiary sectors. Show it using a flow diagram.',
              concept: 'A clear stage-by-stage flow highlights how stopping any one link stalls the entire chain.',
              steps: [
                { title: 'Example: Cotton Shirt (or AMUL Dairy) Supply Chain', text: 'Stage 1 [PRIMARY]: Farmer cultivates raw cotton bolls in fields → Stage 2 [TERTIARY]: Trucks transport cotton bales to textile factories → Stage 3 [SECONDARY]: Spinning & weaving mills turn cotton into yarn, cloth, and stitched shirts → Stage 4 [TERTIARY]: Wholesale logistics, banks, and retail shops sell shirts to families.' },
                { title: 'Reverse Dependence Too', text: 'Meanwhile, factories depend on steel tractors (Secondary) and bank loans/weather forecasts (Tertiary) reaching the farmer (Primary)!' }
              ],
              answer: 'Flow: [Primary: Farmers grow cotton / produce milk] → [Tertiary: Trucks collect & carry raw produce] → [Secondary: Factories spin cloth / pasteurise butter & cheese] → [Tertiary: Trains, warehouses & retail shops sell to families].'
            }
          ],
          quiz: [
            { q: 'Who wrote in Arthaśhāstra that “The root of prosperity is economic activity”?', options: ['Rabindranath Tagore', 'Kauṭilya', 'Swami Vivekananda', 'Tribhuvandas Patel'], correct: 1, explanation: 'Kauṭilya’s Arthaśhāstra opens Chapter 14 with this quote.' },
            { q: 'Extracting coal from a mine, catching fish at sea, and harvesting wheat belong to which sector?', options: ['Secondary sector', 'Tertiary sector', 'Primary sector', 'Retail sector'], correct: 2, explanation: 'Activities directly harvesting or extracting resources from nature form the Primary sector.' },
            { q: 'Which sector includes electricity generation, solar power supply, construction of roads, and car manufacturing?', options: ['Primary sector', 'Secondary sector', 'Tertiary sector', 'Quinary only'], correct: 1, explanation: 'The Secondary sector covers construction, manufacturing factories, and utilities (electricity, water, solar power).' },
            { q: 'Why is the Tertiary sector also called the "service sector"?', options: ['It only digs mines', 'It provides supporting services like transport, banking, retail, healthcare, and software instead of raw or manufactured goods', 'It existed only before 1946', 'It harvests wheat'], correct: 1, explanation: 'Tertiary activities deliver valuable services that support Primary, Secondary, and everyday consumer needs.' },
            { q: 'Who advised Gujarat’s Anand dairy farmers in the 1940s to form a cooperative to escape middlemen?', options: ['Mahatma Gandhi', 'Sardar Vallabhbhai Patel', 'Dr. A.P.J. Abdul Kalam', 'Jawaharlal Nehru'], correct: 1, explanation: 'Sardar Vallabhbhai Patel advised farmers to form an independent cooperative, leading to AMUL in 1946.' },
            { q: 'Under whose leadership was AMUL founded in Anand in 1946?', options: ['Kamal Parmar and Bunker Roy', 'Tribhuvandas Patel and Dr. Varghese Kurien', 'Bachendri Pal and Mahesh Sharma', 'Popatrao Pawar and Anna Hazare'], correct: 1, explanation: 'Tribhuvandas Patel (lawyer & freedom fighter) and dairy engineer Dr. Varghese Kurien led AMUL.' },
            { q: 'What is "pasteurisation" in AMUL dairy processing?', options: ['Freezing butter at −50 °C', 'Heating milk to a specific temperature to kill harmful bacteria', 'Selling milk directly by bicycle', 'Packing cheese in cardboard'], correct: 1, explanation: 'Pasteurisation heats milk gently to kill harmful bacteria and preserve freshness.' },
            { q: 'Which milk cooperative pair correctly matches its state/region?', options: ['Nandini (Punjab) and Verka (Tamil Nadu)', 'Nandini (Karnataka), Sudha (Bihar), Verka (Punjab), Aavin (Tamil Nadu)', 'Mother Dairy (Kerala) and Aavin (Gujarat)', 'AMUL (Nagaland) and Kevi (Maharashtra)'], correct: 1, explanation: 'Karnataka = Nandini, Bihar = Sudha, Punjab = Verka, Tamil Nadu = Aavin, Delhi-NCR = Mother Dairy, Andhra = Vijaya, Nagaland = Kevi.' },
            { q: 'In how many units did India manufacture passenger cars and two-wheelers in 2022 according to SIAM data in the chapter?', options: ['45 lakh passenger vehicles & 2 crore two-wheelers', '1,000 cars & 5,000 bikes', '50 crore cars & 1 lakh bikes', '10 lakh cars & 10 lakh bikes'], correct: 0, explanation: 'SIAM 2022 data cites 45 lakh passenger vehicles, 10.3 lakh commercial vehicles, 8.6 lakh 3-wheelers, and 2 crore 2-wheelers.' },
            { q: 'How many trees and how much energy/water are saved by recycling just ONE tonne of used paper?', options: ['2 trees and 10% energy', '17 trees, 2.5 cubic metres landfill space, and 70% less energy and water', '100 trees and 5% water', 'No trees saved'], correct: 1, explanation: 'Recycling 1 tonne of paper saves 17 trees, 2.5 cubic metres of landfill space, and 70% less energy and water.' }
          ]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      book: 'NCERT Class 6 Poorvi (5 Units • 16 Chapters)',
      icon: '📖',
      description: 'All 5 Poorvi units covering Fables, Friendship, Nurturing Nature, Sports & Wellness, and Culture & Tradition.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Unit 1: Fables and Folk Tales (A Bottle of Dew & Rama to the Rescue)',
          summary: 'Stories "A Bottle of Dew", "The Raven and the Fox", and "Rama to the Rescue" teaching hard work, alertness against flattery, and quick wit.',
          formulas: ['Moral of "A Bottle of Dew": True wealth comes from hard work, not magic'],
          questions: [{ id: 'c6-e-1-q1', exercise: 'Poorvi Unit 1 • A Bottle of Dew', question: 'How did Rama Natha learn the secret of turning things into gold?', steps: ['Sage Mahipati had him plant and tend bananas for six years; selling the rich harvest earned him gold coins, proving hard work creates wealth.'], answer: 'Through six years of hard work farming bananas and selling the crop.' }],
          quiz: [{ q: 'In "The Raven and the Fox", how did the clever fox trick the raven?', options: ['By fighting him', 'By flattering his voice so he sang and dropped the food', 'By climbing the tree', 'By offering water'], correct: 1, explanation: 'Flattery made the raven open his beak to sing.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Unit 2: Friendship (The Unlikely Best Friends & The Chair)',
          summary: 'Stories "The Unlikely Best Friends" (Gajaraj the elephant and Buntee the dog), poem "A Friend’s Prayer", and "The Chair".',
          formulas: ['Theme: True friendship goes beyond differences in size or appearance'],
          questions: [{ id: 'c6-e-2-q1', exercise: 'Poorvi Unit 2 • The Unlikely Best Friends', question: 'Why did Gajaraj refuse to eat when Buntee the dog was taken away?', steps: ['Gajaraj deeply missed his close companion Buntee and felt lonely until they were reunited.'], answer: 'Because he missed his dear friend Buntee and felt lonely.' }],
          quiz: [{ q: 'In "The Chair", what magic property did Mario’s grandfather’s invisible chair have?', options: ['It could fly', 'Only true friends could keep Mario from falling', 'It turned gold', 'It played music'], correct: 1, explanation: 'True friends held him up, showing who genuinely cared.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Unit 3: Nurturing Nature (Neem Baba & Spices That Heal Us)',
          summary: '"Neem Baba", "What a Bird Thought", and "Spices That Heal Us" exploring medicinal plants and care for nature.',
          formulas: ['Neem, Turmeric (Haldi), Ginger, Cloves, Tulsi: Traditional healing gifts'],
          questions: [{ id: 'c6-e-3-q1', exercise: 'Poorvi Unit 3 • Neem Baba', question: 'Why is the neem tree called a "wonder tree"?', steps: ['Every part of the neem tree—leaves, bark, twigs, seeds, and oil—has medicinal, antibacterial, and eco-friendly uses.'], answer: 'Every part of neem has medicinal and natural protective uses.' }],
          quiz: [{ q: 'Which spice is commonly used to relieve toothache?', options: ['Cumin', 'Clove (Laung)', 'Mustard', 'Cardamom'], correct: 1, explanation: 'Clove oil helps soothe toothache.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Unit 4: Sports and Wellness (Change of Heart & Yoga: A Way of Life)',
          summary: '"Change of Heart" (healthy sportsmanship), poem "The Winner", and "Yoga: A Way of Life".',
          formulas: ['Yoga integrates physical postures (asanas), breathing (pranayama), and mindfulness'],
          questions: [{ id: 'c6-e-4-q1', exercise: 'Poorvi Unit 4 • Change of Heart', question: 'What changed Prabhat’s attitude towards losing a game?', steps: ['Observing Surya enjoy playing badminton happily regardless of winning or losing taught Prabhat true sportsmanship.'], answer: 'Seeing Surya enjoy the game itself rather than worrying only about winning.' }],
          quiz: [{ q: 'International Day of Yoga is celebrated every year on:', options: ['5 June', '21 June', '15 August', '2 October'], correct: 1, explanation: '21 June is celebrated globally as International Day of Yoga.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Unit 5: Culture and Tradition (Hamara Bharat & Ila Sachani)',
          summary: '"Hamara Bharat—Incredible India!", "The Kites", inspiring artist "Ila Sachani: Embroidering Dreams With Her Feet", and "National War Memorial".',
          formulas: ['Ila Sachani: Renowned Kathiawar embroidery artist from Bhavnagar, Gujarat'],
          questions: [{ id: 'c6-e-5-q1', exercise: 'Poorvi Unit 5 • Ila Sachani', question: 'How did Ila Sachani overcome her physical challenge?', steps: ['Born without functioning hands, Ila learnt Kathiawar embroidery with her feet from her mother and grandmother, winning national acclaim.'], answer: 'She mastered intricate embroidery using her feet through determination and family support.' }],
          quiz: [{ q: 'Which regional embroidery style is Ila Sachani famous for?', options: ['Chikankari', 'Kathiawar embroidery', 'Phulkari', 'Kantha'], correct: 1, explanation: 'She mastered Kathiawar embroidery of Gujarat.' }]
        }
      ]
    },
    {
      id: 'hindi',
      name: 'Hindi',
      book: 'NCERT Class 6 Malhar (मल्हार • 13 Chapters)',
      icon: '🪔',
      description: 'मातृभूमि, गोल, पहली बूँद, हार की जीत, रहीम के दोहे, मेरी माँ, मैया मैं नहिं माखन खायो, परीक्षा व चेतक की वीरता।',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'मातृभूमि (सोहनलाल द्विवेदी) एवं गोल (मेजर ध्यानचंद)',
          summary: 'भारत की प्राकृतिक व सांस्कृतिक महिमा ("मातृभूमि") तथा हॉकी के जादूगर मेजर ध्यानचंद का संस्मरण ("गोल")।',
          formulas: ['मातृभूमि कवि: सोहनलाल द्विवेदी | राष्ट्रीय खेल दिवस: 29 अगस्त (ध्यानचंद जयंती)'],
          questions: [{ id: 'c6-h-1-q1', exercise: 'गोल • प्रश्न 1', question: 'मेजर ध्यानचंद ने खेल के मैदान में खेल भावना का परिचय कैसे दिया?', steps: ['विरोधी खिलाड़ी द्वारा धक्का देने पर भी उन्होंने गुस्सा करने के बजाय अपने शानदार खेल से गोल करके जवाब दिया और सभी खिलाड़ियों से टीम भावना बनाए रखी।'], answer: 'क्रोध के बजाय धैर्य, अनुशासन और टीम-भावना से खेलकर।' }],
          quiz: [{ q: 'मेजर ध्यानचंद किस खेल के महान खिलाड़ी थे?', options: ['क्रिकेट', 'हॉकी', 'फुटबॉल', 'बैडमिंटन'], correct: 1, explanation: 'वे हॉकी के जादूगर कहलाते थे।' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'पहली बूँद, हार की जीत व रहीम के दोहे',
          summary: 'वर्षा के आगमन का उल्लास ("पहली बूँद"), सुदर्शन की प्रसिद्ध कहानी ("हार की जीत" — बाबा भारती और डाकू खड्गसिंह), व रहीम के दोहे।',
          formulas: ['हार की जीत लेखक: सुदर्शन | पात्र: बाबा भारती, सुल्तान (घोड़ा), खड्गसिंह'],
          questions: [{ id: 'c6-h-2-q1', exercise: 'हार की जीत • प्रश्न 1', question: 'बाबा भारती ने डाकू खड्गसिंह से किस बात को किसी के सामने प्रकट न करने की प्रार्थना की?', steps: ['कि उसने अपाहिज का वेश धरकर घोड़ा छीना है—ताकि लोग किसी दीन-दुखी पर विश्वास करना न छोड़ दें।'], answer: 'ताकि लोगों का गरीबों और अपाहिजों पर से विश्वास न उठ जाए।' }],
          quiz: [{ q: 'बाबा भारती के घोड़े का नाम क्या था?', options: ['चेतक', 'सुल्तान', 'बादल', 'राणा'], correct: 1, explanation: 'बाबा भारती के प्यारे घोड़े का नाम सुल्तान था।' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'मेरी माँ (बिस्मिल), जलाते चलो व मैया मैं नहिं माखन खायो',
          summary: 'रामप्रसाद बिस्मिल की माँ के प्रति कृतज्ञता, द्वारिका प्रसाद माहेश्वरी की कविता, और सूरदास का बाल-कृष्ण पद।',
          formulas: ['मेरी माँ: रामप्रसाद "बिस्मिल" | मैया मैं नहिं माखन खायो: सूरदास'],
          questions: [{ id: 'c6-h-3-q1', exercise: 'मेरी माँ • प्रश्न 1', question: 'रामप्रसाद बिस्मिल के जीवन निर्माण में उनकी माँ का क्या योगदान था?', steps: ['उनकी माँ ने उन्हें देशभक्ति, शिक्षा, साहस और उच्च चरित्र के संस्कार दिए और हर कठिन परिस्थिति में उनका हौसला बढ़ाया।'], answer: 'माँ ने उन्हें शिक्षा, साहस और देशभक्ति के संस्कार दिए।' }],
          quiz: [{ q: '"मैया मैं नहिं माखन खायो" पद किस कवि द्वारा रचित है?', options: ['तुलसीदास', 'सूरदास', 'कबीर', 'मीराबाई'], correct: 1, explanation: 'यह प्रसिद्ध बाल-लीला पद महाकवि सूरदास का है।' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'परीक्षा (प्रेमचंद), चेतक की वीरता व पेड़ की बात',
          summary: 'मुंशी प्रेमचंद की कहानी "परीक्षा" (दया और कर्तव्य की परख), श्याम नारायण पांडेय की "चेतक की वीरता", तथा जगदीश चंद्र बोस का निबंध "पेड़ की बात"।',
          formulas: ['परीक्षा: मुंशी प्रेमचंद | पेड़ की बात: आचार्य जगदीश चंद्र बोस (पौधों में जीवन)'],
          questions: [{ id: 'c6-h-4-q1', exercise: 'परीक्षा • प्रश्न 1', question: 'दीवान सुजानसिंह ने नए दीवान के रूप में पंडित जानकीनाथ को क्यों चुना?', steps: ['क्योंकि जानकीनाथ ने स्वयं चोटिल होने के बावजूद कीचड़ में फँसी गरीब किसान की गाड़ी बाहर निकालकर दया, कर्तव्य और सेवा-भाव दिखाया।'], answer: 'उनकी दयालुता, साहस और निस्वार्थ सेवा-भावना के कारण।' }],
          quiz: [{ q: 'पौधों में भी संवेदनशील जीवन होता है—यह किस भारतीय वैज्ञानिक ने सिद्ध किया?', options: ['सी.वी. रमन', 'जगदीश चंद्र बोस', 'होमी भाभा', 'ए.पी.जे. अब्दुल कलाम'], correct: 1, explanation: 'आचार्य जगदीश चंद्र बोस ने क्रेस्कोग्राफ से पौधों की संवेदनशीलता सिद्ध की।' }]
        }
      ]
    }
  ]
};
