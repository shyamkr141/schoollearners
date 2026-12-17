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
          summary: 'Science as curiosity, asking why, exploring nature, food, water, materials, and space.',
          formulas: ['Science = Observing + Questioning + Testing + Discovering'],
          questions: [{ id: 'c6-s-1-q1', exercise: 'Curiosity Ch 1 • Practice', question: 'What is the most important quality to become a good scientist?', steps: ['Curiosity—asking "why" and "how" about things around us and testing ideas carefully.'], answer: 'Curiosity and careful observation.' }],
          quiz: [{ q: 'Which attitude drives scientific discovery?', options: ['Curiosity', 'Fear', 'Ignoring questions', 'Haste'], correct: 0, explanation: 'Curiosity motivates questions and discovery.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Diversity in the Living World',
          summary: 'Grouping plants (herbs, shrubs, trees, venation) and animals, monocots vs dicots, and habitats & adaptations.',
          formulas: ['Parallel venation → Fibrous root (Monocots) | Reticulate venation → Taproot (Dicots)'],
          questions: [{ id: 'c6-s-2-q1', exercise: 'Curiosity Ch 2 • Practice', question: 'How are camels adapted to survive in hot deserts?', steps: ['Long legs keep body away from hot sand, wide padded feet prevent sinking, hump stores fat, and they excrete very little urine.'], answer: 'Long legs, padded feet, fat-storing hump, and minimal water loss.' }],
          quiz: [{ q: 'Which leaf venation is paired with taproots?', options: ['Parallel venation', 'Reticulate venation', 'No venation', 'Spiral venation'], correct: 1, explanation: 'Dicot plants generally have reticulate venation and taproots.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Mindful Eating: A Path to a Healthy Body',
          summary: 'Major nutrients (carbohydrates, fats, proteins, vitamins, minerals), food tests, dietary fibres, balanced diet, and millets.',
          formulas: ['Starch + Iodine → Blue-black', 'Deficiency of Vitamin C → Scurvy | Vitamin D → Rickets'],
          questions: [{ id: 'c6-s-3-q1', exercise: 'Curiosity Ch 3 • Practice', question: 'Name the nutrients which mainly give energy and those needed for body growth.', steps: ['Energy-giving: Carbohydrates and Fats.', 'Body-building (growth): Proteins.'], answer: 'Energy: Carbohydrates & Fats; Growth: Proteins.' }],
          quiz: [{ q: 'Deficiency of Iodine causes which disease?', options: ['Scurvy', 'Goitre', 'Rickets', 'Anaemia'], correct: 1, explanation: 'Iodine deficiency causes swelling of the thyroid gland (Goitre).' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Exploring Magnets',
          summary: 'Magnetic vs non-magnetic materials, North & South poles, directional property (compass), attraction & repulsion.',
          formulas: ['Like poles repel (N–N, S–S) | Unlike poles attract (N–S)', 'Freely suspended magnet aligns North–South'],
          questions: [{ id: 'c6-s-4-q1', exercise: 'Curiosity Ch 4 • Practice', question: 'How can you find directions using a bar magnet if its poles are unmarked?', steps: ['Suspend the magnet freely from its middle with a thread; it comes to rest along the North–South direction.'], answer: 'Suspend it freely; it aligns along the North–South direction.' }],
          quiz: [{ q: 'Which of these is a magnetic material?', options: ['Wood', 'Plastic', 'Iron', 'Glass'], correct: 2, explanation: 'Iron, nickel, and cobalt are magnetic materials.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Measurement of Length and Motion',
          summary: 'SI unit of length (metre), accurate ruler use, curved line measurement, and types of motion (linear, circular, oscillatory).',
          formulas: ['1 km = 1000 m | 1 m = 100 cm | 1 cm = 10 mm'],
          questions: [{ id: 'c6-s-5-q1', exercise: 'Curiosity Ch 5 • Practice', question: 'Express 3.5 metres in centimetres and millimetres.', steps: ['3.5 m × 100 = 350 cm.', '350 cm × 10 = 3500 mm.'], answer: '350 cm; 3500 mm' }],
          quiz: [{ q: 'Motion of a swing or pendulum is an example of:', options: ['Rectilinear motion', 'Oscillatory motion', 'Random motion', 'Rotational only'], correct: 1, explanation: 'To-and-fro motion about a mean position is oscillatory motion.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Materials Around Us',
          summary: 'Grouping materials by appearance (lustre), hardness, solubility, floating/sinking, and transparency (transparent, translucent, opaque).',
          formulas: ['Transparent: Clear view (glass) | Translucent: Partial (oiled paper) | Opaque: Blocks light (wood)'],
          questions: [{ id: 'c6-s-6-q1', exercise: 'Curiosity Ch 6 • Practice', question: 'Differentiate between soluble and insoluble substances with examples.', steps: ['Soluble substances dissolve completely in water (salt, sugar); insoluble substances do not dissolve (sand, chalk powder).'], answer: 'Soluble dissolve in water (salt); insoluble do not (sand).' }],
          quiz: [{ q: 'Which of these floats on water?', options: ['Iron nail', 'Stone', 'Dry wood block', 'Coin'], correct: 2, explanation: 'Wood has lower density than water and floats.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Temperature and its Measurement',
          summary: 'Clinical vs laboratory thermometers, Celsius, Fahrenheit & Kelvin scales, and safe thermometer reading.',
          formulas: ['Normal human body temperature = 37.0°C (98.6°F)', 'K = °C + 273.15'],
          questions: [{ id: 'c6-s-7-q1', exercise: 'Curiosity Ch 7 • Practice', question: 'Why should a clinical thermometer not be used to measure the temperature of boiling water?', steps: ['A clinical thermometer only measures between 35°C and 42°C; boiling water (100°C) can break it.'], answer: 'Its range (35°C–42°C) is too low for boiling water (100°C).' }],
          quiz: [{ q: 'What is normal human body temperature on the Celsius scale?', options: ['35°C', '37°C', '40°C', '98.6°C'], correct: 1, explanation: '37°C (equivalent to 98.6°F).' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'A Journey through States of Water',
          summary: 'Solid (ice), liquid (water), gas (water vapour), evaporation, condensation, cooling by earthen pots, and the water cycle.',
          formulas: ['Melting: Solid → Liquid | Evaporation: Liquid → Gas | Condensation: Gas → Liquid'],
          questions: [{ id: 'c6-s-8-q1', exercise: 'Curiosity Ch 8 • Practice', question: 'Why do water droplets appear on the outer surface of a glass containing ice-cold water?', steps: ['Water vapour present in warm surrounding air cools down on touching the cold glass surface and condenses into liquid droplets.'], answer: 'Water vapour in air condenses on the cold outer surface of the glass.' }],
          quiz: [{ q: 'Changing of water vapour back into liquid water on cooling is called:', options: ['Evaporation', 'Condensation', 'Melting', 'Sublimation'], correct: 1, explanation: 'Gas turning to liquid is condensation.' }]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'Methods of Separation in Everyday Life',
          summary: 'Handpicking, threshing, winnowing, sieving, sedimentation, decantation, filtration, evaporation, and magnetic separation.',
          formulas: ['Winnowing separates lighter husk from heavier grain using wind', 'Evaporation recovers dissolved salt from seawater'],
          questions: [{ id: 'c6-s-9-q1', exercise: 'Curiosity Ch 9 • Practice', question: 'How will you separate a mixture of sand and salt dissolved in water?', steps: ['1. Filter the mixture to remove insoluble sand on filter paper.', '2. Heat/evaporate the filtrate to recover solid salt.'], answer: 'Filtration to separate sand, followed by evaporation to recover salt.' }],
          quiz: [{ q: 'Which method separates lighter chaff/husk from heavier grains using wind?', options: ['Sieving', 'Winnowing', 'Filtration', 'Decantation'], correct: 1, explanation: 'Winnowing uses air/wind to blow away lighter husk.' }]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'Living Creatures: Exploring their Characteristics',
          summary: 'Characteristics of living beings (growth, nutrition, respiration, response to stimuli, excretion, reproduction) and seed germination.',
          formulas: ['Seed germination needs Water, Air (Oxygen), and suitable Warmth'],
          questions: [{ id: 'c6-s-10-q1', exercise: 'Curiosity Ch 10 • Practice', question: 'Name three essential conditions required for a seed to germinate.', steps: ['1. Water (moisture) to soften the seed coat and activate enzymes.', '2. Air (oxygen) for respiration.', '3. Suitable warmth/temperature.'], answer: 'Water, air (oxygen), and suitable warmth.' }],
          quiz: [{ q: 'Folding of Mimosa (touch-me-not) leaves when touched shows which living characteristic?', options: ['Excretion', 'Response to stimuli', 'Photosynthesis', 'Germination'], correct: 1, explanation: 'Plants respond to touch stimuli.' }]
        },
        {
          id: 'ch11',
          number: 11,
          title: 'Nature’s Treasures',
          summary: 'Air, water, sunlight, forests, soil & rocks, fossil fuels (coal, petroleum), and renewable vs non-renewable resources.',
          formulas: ['Solar, Wind, Water = Renewable | Coal, Petroleum, Natural Gas = Non-renewable'],
          questions: [{ id: 'c6-s-11-q1', exercise: 'Curiosity Ch 11 • Practice', question: 'Why should we conserve fossil fuels like coal and petroleum?', steps: ['They took millions of years to form, exist in limited quantities, and burning them causes air pollution.'], answer: 'They are limited, take millions of years to form, and cause pollution.' }],
          quiz: [{ q: 'Which gas is essential for respiration in living beings?', options: ['Nitrogen', 'Oxygen', 'Argon', 'Neon'], correct: 1, explanation: 'Living organisms use oxygen for respiration.' }]
        },
        {
          id: 'ch12',
          number: 12,
          title: 'Beyond Earth',
          summary: 'Stars, constellations (Ursa Major, Orion), the Sun, 8 planets of the Solar System, Moon, asteroids, comets, and Milky Way.',
          formulas: ['Order of planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune'],
          questions: [{ id: 'c6-s-12-q1', exercise: 'Curiosity Ch 12 • Practice', question: 'Why is Earth called a unique planet in the Solar System?', steps: ['Earth has moderate temperatures, liquid water, and an oxygen-rich atmosphere supporting diverse life.'], answer: 'Because it has liquid water, moderate temperature, and an atmosphere supporting life.' }],
          quiz: [{ q: 'Which planet is known as the "Red Planet"?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correct: 1, explanation: 'Mars looks reddish due to iron oxide dust on its surface.' }]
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
          summary: 'Understanding maps, their three components (distance, direction, symbols), latitudes, longitudes, the Prime Meridian, time zones, and Indian Standard Time (IST).',
          formulas: [
            '3 Map Components: Distance (Scale), Direction (N-E-S-W), and Conventional Symbols',
            'Equator = 0° Latitude | Prime Meridian = 0° Longitude (Greenwich)',
            'Earth rotates 360° in 24 hrs → 15° per hour (4 minutes per 1° longitude)',
            'IST (82.5° E) = GMT + 5 hours 30 minutes'
          ],
          questions: [
            {
              id: 'c6-ss-1-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'What are the three basic components of a map, and why are they useful?',
              concept: 'A map is a flat, scaled drawing of the Earth or part of it; three standard tools help anyone read it accurately.',
              steps: [
                { title: 'Distance (Scale)', text: 'Shows the ratio between actual ground distance and map distance (e.g., 1 cm = 500 km).' },
                { title: 'Direction', text: 'Marked with an arrow pointing North (N), making it easy to find South, East, West, and intermediate directions.' },
                { title: 'Symbols', text: 'Standard signs (like blue for water or dashed lines for boundaries) let maps pack clear information in small spaces.' }
              ],
              answer: 'The three components are Distance (scale), Direction, and Symbols; together they allow accurate measurement and reading of places.'
            },
            {
              id: 'c6-ss-1-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'Distinguish between parallels of latitude and meridians of longitude.',
              concept: 'Together, latitudes and longitudes form a coordinate grid to pinpoint any location on Earth.',
              steps: [
                { title: 'Latitudes (Parallels)', text: 'East–west circles parallel to the Equator (0°). They measure distance North or South (up to 90° N and 90° S) and help indicate climate zones.' },
                { title: 'Longitudes (Meridians)', text: 'Half-circles running from North Pole to South Pole starting at the Prime Meridian (0°, up to 180° E/W). They help calculate local and standard time.' }
              ],
              answer: 'Latitudes run east–west parallel to the Equator (0°–90° N/S), whereas longitudes run pole-to-pole from the Prime Meridian (0°–180° E/W) and determine time.'
            },
            {
              id: 'c6-ss-1-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'If it is 12:00 noon at Greenwich (0°), what time is it in India according to Indian Standard Time (IST)?',
              concept: 'India uses 82.5° E as its Standard Meridian, and every 15° east adds 1 hour.',
              steps: [
                { title: 'Convert longitude to time', text: '82.5° E divided by 15° per hour gives the time ahead of GMT:', math: '82.5 ÷ 15 = 5.5 hours = 5 hours 30 minutes' },
                { title: 'Add to Greenwich time', text: 'Since India lies east of Greenwich, add 5 hours 30 minutes to 12:00 noon.' }
              ],
              answer: '5:30 PM IST.'
            }
          ],
          quiz: [
            { q: 'Which imaginary line divides the Earth into the Northern and Southern Hemispheres?', options: ['Prime Meridian', 'Equator', 'Tropic of Cancer', 'International Date Line'], correct: 1, explanation: 'The 0° Equator divides the Earth into Northern and Southern Hemispheres.' },
            { q: 'Approximately how many minutes does the Earth take to rotate through 1° of longitude?', options: ['1 minute', '4 minutes', '15 minutes', '60 minutes'], correct: 1, explanation: '360° in 1,440 minutes (24 hours) equals 4 minutes per degree.' }
          ]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Oceans and Continents',
          summary: 'Distribution of water and land across Earth, the five oceans, seven continents, islands, marine life, ocean disasters like tsunamis, and why protecting oceans is vital.',
          formulas: [
            'Earth Surface: ~71% Water (Hydrosphere) & ~29% Land',
            '5 Oceans (largest to smallest): Pacific, Atlantic, Indian, Southern, Arctic',
            '7 Continents: Asia, Africa, North America, South America, Antarctica, Europe, Australia'
          ],
          questions: [
            {
              id: 'c6-ss-2-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'Why is Earth called the "Blue Planet", and how do oceans benefit life on Earth?',
              concept: 'Nearly three-fourths of Earth’s surface is covered by water, making oceans central to weather and life.',
              steps: [
                { title: 'Appearance from Space', text: 'About 71% of the Earth’s surface is covered by oceans and seas, giving Earth a blue look from space.' },
                { title: 'Importance for Life', text: 'Oceans drive the water cycle (bringing rain like India’s monsoon), regulate global climate, produce much of Earth’s oxygen via marine plants, and support food and trade.' }
              ],
              answer: 'Earth looks blue because 71% of its surface is water; oceans regulate climate, bring rainfall, produce oxygen, and support biodiversity and livelihoods.'
            },
            {
              id: 'c6-ss-2-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'Name the five oceans and seven continents, and explain why Europe and Asia are sometimes called Eurasia.',
              concept: 'Continents are large continuous landmasses, while oceans are interconnected water bodies.',
              steps: [
                { title: 'Five Oceans', text: 'Pacific Ocean (largest), Atlantic Ocean, Indian Ocean, Southern (Antarctic) Ocean, and Arctic Ocean (smallest).' },
                { title: 'Seven Continents', text: 'Asia, Africa, North America, South America, Antarctica, Europe, and Australia.' },
                { title: 'Eurasia', text: 'Europe and Asia form a single continuous landmass separated mainly by historical and cultural conventions, so geographers often call the combined landmass Eurasia.' }
              ],
              answer: '5 oceans: Pacific, Atlantic, Indian, Southern, Arctic; 7 continents: Asia, Africa, N. America, S. America, Antarctica, Europe, Australia. Europe and Asia share one continuous landmass called Eurasia.'
            },
            {
              id: 'c6-ss-2-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'What is a tsunami, and how do nations prepare for it today?',
              concept: 'Submarine earthquakes or volcanic eruptions can displace huge volumes of seawater.',
              steps: [
                { title: 'Meaning of Tsunami', text: 'A tsunami is a series of giant, destructive ocean waves triggered by underwater earthquakes or volcanic eruptions (such as the 2004 Indian Ocean tsunami).' },
                { title: 'Preparedness', text: 'Countries now cooperate through early-warning centres (including India’s INCOIS) that detect seabed quakes and alert coastal towns in advance.' }
              ],
              answer: 'A tsunami is a powerful ocean wave caused by underwater earthquakes/volcanoes; early-warning systems alert coastal areas to evacuate safely.'
            }
          ],
          quiz: [
            { q: 'Which is the largest and deepest ocean on Earth?', options: ['Indian Ocean', 'Atlantic Ocean', 'Pacific Ocean', 'Arctic Ocean'], correct: 2, explanation: 'The Pacific Ocean is the largest and deepest ocean.' },
            { q: 'Which is the largest island in the world?', options: ['Sri Lanka', 'Greenland', 'Madagascar', 'Andaman'], correct: 1, explanation: 'Greenland is the world’s largest island (Australia is counted as a continent).' }
          ]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Landforms and Life',
          summary: 'How mountains, plateaus, and plains are formed and how each major landform shapes human settlement, farming, culture, minerals, and challenges.',
          formulas: [
            'Mountains: High elevation, steep slopes (e.g., Himalayas, Andes)',
            'Plateaus: Elevated flat-topped "tablelands", rich in minerals (e.g., Deccan, Chota Nagpur)',
            'Plains: Flat fertile lowlands (< 300 m), densely populated (e.g., Ganga-Brahmaputra Plain)'
          ],
          questions: [
            {
              id: 'c6-ss-3-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'Compare the three major landforms—mountains, plateaus, and plains—in terms of shape and human use.',
              concept: 'Elevation and slope determine agriculture, transport, and economic activities.',
              steps: [
                { title: 'Mountains', text: 'Broad base and steep peaks (e.g., Himalayas). People practise terrace farming, herding, and tourism, though rugged terrain makes transport harder.' },
                { title: 'Plateaus', text: 'Elevated land with a relatively flat top (e.g., Deccan and Chota Nagpur plateaus). Rich in minerals like iron and coal, supporting mining and cotton farming.' },
                { title: 'Plains', text: 'Flat, low-lying lands built by river silt (e.g., Northern Plains of India). Ideal for intensive agriculture, roads, railways, and dense cities.' }
              ],
              answer: 'Mountains have steep slopes (terrace farming/tourism), plateaus are mineral-rich tablelands (mining), and plains are fertile flatlands supporting dense populations and farming.'
            },
            {
              id: 'c6-ss-3-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'Why are river plains among the most densely populated regions in the world?',
              concept: 'Rivers continually deposit nutrient-rich alluvium across floodplains.',
              steps: [
                { title: 'Fertile Soil & Water', text: 'Alluvial soil and steady river water allow farmers to grow abundant crops like rice and wheat year-round.' },
                { title: 'Easy Transport & Trade', text: 'Flat terrain makes building houses, canals, roads, and railways far easier and cheaper than in steep mountains.' }
              ],
              answer: 'River plains offer fertile alluvial soil, reliable water supply, and flat ground that makes farming, transport, and settlement easy.'
            },
            {
              id: 'c6-ss-3-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'Mention two natural challenges faced in mountain regions and two ways people adapt to them.',
              concept: 'Steep relief and cold climates demand resilient local practices.',
              steps: [
                { title: 'Challenges', text: 'Landslides, flash floods or avalanches, along with thin soil and difficult roads.' },
                { title: 'Adaptations', text: 'People carve step-like terrace fields to prevent soil erosion and build sloped roofs or sturdy stone/wood homes.' }
              ],
              answer: 'Challenges: landslides/flash floods and difficult terrain. Adaptations: terrace farming and sloped-roof houses suited to snow and rain.'
            }
          ],
          quiz: [
            { q: 'Which landform is often called a "storehouse of minerals"?', options: ['Mountains', 'Plateaus', 'River Plains', 'Deltas'], correct: 1, explanation: 'Plateaus such as the Chota Nagpur Plateau are rich in coal, iron, and manganese.' },
            { q: 'Terrace farming is most commonly practised on which landform?', options: ['Mountain slopes', 'Coastal plains', 'Deserts', 'River deltas'], correct: 0, explanation: 'Steps cut into mountain slopes hold soil and water for crops.' }
          ]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Timeline and Sources of History',
          summary: 'Measuring historical time using BCE/CE, decades, and centuries, understanding eras from prehistory to early humans, and learning how historians reconstruct the past from sources.',
          formulas: [
            'BCE (Before Common Era) counts backward; CE (Common Era) counts forward (no Year 0)',
            'Decade = 10 years | Century = 100 years | Millennium = 1,000 years',
            'Sources: Archaeological (tools, coins, ruins) & Literary (manuscripts, inscriptions)'
          ],
          questions: [
            {
              id: 'c6-ss-4-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'How do historians measure time using BCE and CE, and why is there no Year 0?',
              concept: 'Modern calendars count years forward and backward from the conventional birth year of Jesus Christ (1 CE).',
              steps: [
                { title: 'Meaning of BCE & CE', text: 'CE (Common Era) refers to years from year 1 onward, while BCE (Before Common Era) counts backward before 1 CE (larger BCE number = older date).' },
                { title: 'No Year 0', text: '1 BCE is immediately followed by 1 CE. Therefore, to find the gap between a BCE year and a CE year, add them and subtract 1 (e.g., 500 BCE to 500 CE is 999 years).' }
              ],
              answer: 'BCE counts years backward before 1 CE and CE counts forward from 1 CE; there is no Year 0, so 1 BCE leads directly to 1 CE.'
            },
            {
              id: 'c6-ss-4-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'What are the main types of sources historians use to study the past?',
              concept: 'Historians cross-check physical remains and written records like detectives.',
              steps: [
                { title: 'Archaeological Sources', text: 'Material remains dug up or preserved—stone tools, pottery, ornaments, coins, bones, and ruined buildings.' },
                { title: 'Epigraphic & Literary Sources', text: 'Inscriptions carved on stone/copper plates, plus manuscripts, travel accounts, epics, and oral traditions.' }
              ],
              answer: 'Historians use archaeological sources (tools, pottery, coins, monuments), inscriptions, written manuscripts, and oral traditions.'
            },
            {
              id: 'c6-ss-4-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'How did the Ice Age ending around 12,000 years ago change early human life?',
              concept: 'Warmer climates reshaped vegetation, animal life, and food gathering.',
              steps: [
                { title: 'From Hunter-Gatherers to Farming', text: 'As Ice Age glaciers melted, warmer weather helped wild grains grow and rivers stabilise.' },
                { title: 'Settled Villages', text: 'People began domesticating plants (wheat, barley) and animals (sheep, goats, cattle), settling near rivers and making pottery to store grain.' }
              ],
              answer: 'Warmer post-Ice Age conditions allowed early humans to shift gradually from nomadic hunting-gathering to farming, herding, and settled village life.'
            }
          ],
          quiz: [
            { q: 'How many years equal one millennium?', options: ['10 years', '100 years', '500 years', '1,000 years'], correct: 3, explanation: '1 decade = 10 years, 1 century = 100 years, and 1 millennium = 1,000 years.' },
            { q: 'Which of these is an archaeological source of history?', options: ['An old printed textbook', 'Ancient terracotta pottery', 'A modern newspaper', 'An online map'], correct: 1, explanation: 'Physical artefacts like ancient pottery, coins, and tools are archaeological sources.' }
          ]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'India, That Is Bharat',
          summary: 'Tracing the historical names of our land—Sapta Sindhava, Bharatavarsha, Jambudvipa, Hind/Hindu, and India—through ancient Indian texts, inscriptions, and foreign accounts.',
          formulas: [
            'Sapta Sindhava (Rigveda): "Land of the seven rivers"',
            'Bharatavarsha / Bharata: Named after the Bharata tribe (Rigveda) & Emperor Bharata',
            'Jambudvipa: "Island of the jamun tree" used in Mahabharata & Ashokan inscriptions',
            'Sindhu → Hind / Hindu (Persians) → Indoi (Greeks) → India'
          ],
          questions: [
            {
              id: 'c6-ss-5-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'How did the names "Bharata" and "Bharatavarsha" originate in ancient Indian tradition?',
              concept: 'Early Vedic and Puranic literature used "Bharata" first for a people and later for the whole subcontinent.',
              steps: [
                { title: 'The Bharatas in the Rigveda', text: 'The Rigveda mentions the Bharatas as an important early Vedic tribe in the northwest.' },
                { title: 'Vishnu Purana & Constitution', text: 'Later texts such as the Mahabharata and Vishnu Purana described the whole land from the snowy Himalayas to the southern ocean as "Bharatavarsha"—a tradition honoured in Article 1 of India’s Constitution ("India, that is Bharat").' }
              ],
              answer: '"Bharata" came from the ancient Bharata tribe in the Rigveda and evolved into "Bharatavarsha" in the Mahabharata and Puranas to mean the whole Indian subcontinent.'
            },
            {
              id: 'c6-ss-5-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'Explain how the river name "Sindhu" gave rise to the names "Hindu" and "India".',
              concept: 'Neighbouring Persians and Greeks adapted the Sanskrit name of the Sindhu (Indus) river to their own pronunciation.',
              steps: [
                { title: 'Persian Adaptation (Hind / Hindu)', text: 'Ancient Persians pronounced "s" as "h", turning "Sindhu" into "Hind" or "Hindu" for the land east of the Indus.' },
                { title: 'Greek & European Adaptation (India)', text: 'The Greeks dropped the "h", calling the region "Indoi" or "Indike", which passed into Latin and English as "India".' }
              ],
              answer: 'Persians turned "Sindhu" into "Hind/Hindu", while Greeks dropped the "h" to say "Indoi", which eventually became "India".'
            },
            {
              id: 'c6-ss-5-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'What does "Jambudvipa" mean, and which ancient ruler used it in his inscriptions?',
              concept: 'Geography in early Indian records often linked land to native flora.',
              steps: [
                { title: 'Meaning', text: '"Jambudvipa" literally means "the island of the jamun (rose apple) tree".' },
                { title: 'Historical Usage', text: 'Emperor Ashoka (3rd century BCE) used "Jambudvipa" in his inscriptions to describe his vast empire covering almost all of the Indian subcontinent.' }
              ],
              answer: '"Jambudvipa" means "island of the jamun tree"; Emperor Ashoka used it in his 3rd-century BCE inscriptions for the Indian subcontinent.'
            }
          ],
          quiz: [
            { q: 'What does "Sapta Sindhava" in the Rigveda refer to?', options: ['Seven sacred mountains', 'Land of the seven rivers', 'Seven oceans', 'Seven dynasties'], correct: 1, explanation: 'Sapta Sindhava refers to the northwestern region of the Indus and its tributaries.' },
            { q: 'Who wrote the Sanskrit epic Mahabharata verses defining Bharatavarsha and also mentioned Kashmir to Kanyakumari?', options: ['Ancient Puranas & Epics', 'Greek travellers only', 'British mapmakers', 'Roman emperors'], correct: 0, explanation: 'Indian epics and texts like the Mahabharata and Vishnu Purana described the subcontinent as Bharatavarsha and Jambudvipa.' }
          ]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'The Beginnings of Indian Civilisation',
          summary: 'Rise of India’s first cities (c. 2600–1900 BCE) along the Indus and Sarasvati rivers—planned towns like Harappa, Mohenjo-daro, Dholavira, Lothal, and Rakhigarhi—crafts, trade, and decline.',
          formulas: [
            'Indus-Sarasvati (Harappan) Mature Phase: c. 2600 BCE – 1900 BCE',
            'Key Sites: Harappa, Mohenjo-daro, Dholavira (Gujarat), Lothal (dockyard), Kalibangan, Rakhigarhi',
            'Known for: Citadel & Lower Town, baked-brick covered drains, seals, bronze & beads'
          ],
          questions: [
            {
              id: 'c6-ss-6-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'Describe the main features of Harappan town planning and sanitation.',
              concept: 'Harappan cities were among the world’s earliest examples of planned urban engineering.',
              steps: [
                { title: 'Citadel & Lower Town', text: 'Cities usually had an upper walled Citadel (public buildings like Mohenjo-daro’s Great Bath and granaries) and a Lower Town with streets intersecting at right angles.' },
                { title: 'Brick Houses & Covered Drains', text: 'Houses were built of uniform baked bricks with private wells and bathrooms connected to covered street drains cleaned through inspection holes.' }
              ],
              answer: 'Harappan cities featured a raised Citadel and grid-patterned Lower Town, uniform baked-brick houses, private wells, and covered street drainage.'
            },
            {
              id: 'c6-ss-6-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'How do we know that Harappans carried out skilled crafts and long-distance trade?',
              concept: 'Standardised weights, exotic stones, and coastal dockyards point to organised commerce.',
              steps: [
                { title: 'Crafts & Metallurgy', text: 'Artisans crafted carnelian beads, shell bangles, terracotta toys, and bronze tools (such as the famous "Dancing Girl" figurine).' },
                { title: 'Weights, Seals & Lothal Dockyard', text: 'Cubical stone weights, steatite animal seals, and the huge brick dockyard at Lothal show active trade within India and by sea with Mesopotamia (Oman/Iraq).' }
              ],
              answer: 'Carnelian beads, bronze figurines, standardised stone weights, steatite seals, and the Lothal dockyard prove advanced crafts and maritime trade.'
            },
            {
              id: 'c6-ss-6-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'What factors likely led to the decline of Harappan cities around 1900 BCE?',
              concept: 'Cities depend on reliable rivers, agriculture, and trade networks.',
              steps: [
                { title: 'Climate Change & Drying Rivers', text: 'Weaker monsoons and the gradual drying up of the Sarasvati (Ghaggar-Hakra) river reduced harvests.' },
                { title: 'Shift to Rural Life', text: 'There is no evidence of warfare; instead, urban civic order faded and people migrated eastward and southward into smaller farming villages.' }
              ],
              answer: 'Drying of the Sarasvati river and prolonged climate shifts weakened agriculture, causing people to move away from large cities into smaller rural settlements.'
            }
          ],
          quiz: [
            { q: 'Which Harappan site in Gujarat is famous for its massive brick dockyard?', options: ['Kalibangan', 'Lothal', 'Banawali', 'Mohenjo-daro'], correct: 1, explanation: 'Lothal had an engineered dockyard connected to the Gulf of Khambhat for sea trade.' },
            { q: 'Why is the Harappan Civilisation also called the Indus-Sarasvati Civilisation?', options: ['Many sites lie along the Indus and ancient Sarasvati rivers', 'It existed only in South India', 'It was discovered in 1999', 'It used iron swords'], correct: 0, explanation: 'Hundreds of Harappan settlements stood in the basins of the Indus and the now-dried Sarasvati river.' }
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
          summary: 'Celebrating India’s remarkable cultural variety in food, textiles, festivals, and epics (Ramayana & Mahabharata) while recognising the shared threads uniting all regions.',
          formulas: [
            'Staple grains across India: Rice, wheat, millets (jowar, bajra, ragi), pulses & spices',
            'Textiles: Handloom weaves like Banarasi, Kanjeevaram, Pochampally, Patola, Muga silk',
            'Shared Traditions: Harvest festivals (Makara Sankranti, Pongal, Lohri, Bihu) & Epics'
          ],
          questions: [
            {
              id: 'c6-ss-8-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'How do Indian food and clothing show "unity in diversity"?',
              concept: 'Shared base ingredients and garments adapt creatively to regional climates and crafts.',
              steps: [
                { title: 'Food Diversity & Common Staples', text: 'Almost every Indian kitchen uses rice, wheat, millets, lentils, turmeric, and ginger, yet transforms them into distinct regional dishes like idli, dal-baati, dhokla, or thukpa.' },
                { title: 'Textiles & Drapes', text: 'Across states, handloom sarees and unstitched drapes share a common heritage while displaying unique local weaves and patterns (Chintz, Banarasi, Kanjeevaram, Pashmina).' }
              ],
              answer: 'Common staples like rice, millets, and spices yield diverse regional cuisines, while traditional drapes like sarees show shared styles with unique local weaves.'
            },
            {
              id: 'c6-ss-8-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'Give examples of how one seasonal festival is celebrated under different names across India.',
              concept: 'India’s farming calendar links communities from Kashmir to Kanyakumari.',
              steps: [
                { title: 'Mid-January Harvest Festival', text: 'Around 14 January, the same solar transition and harvest season is celebrated as Makara Sankranti in central/west India, Pongal in Tamil Nadu, Lohri in Punjab, and Magh Bihu in Assam.' },
                { title: 'Common Values', text: 'Though songs, sweets, and rituals vary locally, all express gratitude for sunshine, crops, and community togetherness.' }
              ],
              answer: 'Makara Sankranti, Pongal, Lohri, and Magh Bihu all celebrate the winter harvest around mid-January with distinct local customs.'
            },
            {
              id: 'c6-ss-8-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'How have the Ramayana and Mahabharata acted as a unifying cultural thread across India?',
              concept: 'Stories travel across languages, folk theatres, and communities.',
              steps: [
                { title: 'Regional Retellings', text: 'Both epics were translated and adapted into Tamil, Bengali, Assamese, Malayalam, tribal folk songs, and puppet theatre across every region.' },
                { title: 'Shared Moral Values', text: 'Characters, place legends, and values of dharma (duty and righteousness) connect communities from North to South and East to West.' }
              ],
              answer: 'Retold in nearly every Indian language and folk tradition, the Ramayana and Mahabharata weave shared cultural references and ethical values across India.'
            }
          ],
          quiz: [
            { q: 'Which harvest festival is celebrated in Tamil Nadu around the same time as Lohri and Makara Sankranti?', options: ['Onam', 'Pongal', 'Baisakhi', 'Hornbill'], correct: 1, explanation: 'Pongal in Tamil Nadu is celebrated in mid-January alongside Makara Sankranti and Lohri.' },
            { q: 'India’s cultural richness is best described by which phrase?', options: ['Uniform culture', 'Unity in diversity', 'Single language nation', 'Isolated regions'], correct: 1, explanation: 'India celebrates diverse customs, foods, and languages united by shared values.' }
          ]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'Family and Community',
          summary: 'Understanding nuclear and joint families as the bedrock of society, roles and responsibilities at home, and how wider communities support each other through cooperation and seva.',
          formulas: [
            'Types of Families: Nuclear family (parents & children) & Joint family (grandparents, parents, aunts/uncles, cousins)',
            'Key Family Values: Ahimsa (non-harming), Dana (giving), Seva (service), Tyaga (sacrifice)',
            'Community: Neighbourhoods, RWAs, village groups, and self-help groups working together'
          ],
          questions: [
            {
              id: 'c6-ss-9-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'Differentiate between a joint family and a nuclear family, noting one strength of each.',
              concept: 'Family structures adapt to livelihoods and living conditions while nurturing care.',
              steps: [
                { title: 'Joint Family', text: 'Multiple generations (grandparents, parents, uncles, aunts, cousins) live together. Strength: shared childcare, elder care, and strong emotional/financial support.' },
                { title: 'Nuclear Family', text: 'Consists of a couple and their children (or a single parent and children). Strength: greater flexibility, quick decision-making, and easier relocation for work.' }
              ],
              answer: 'A joint family brings multiple generations together for shared support, while a nuclear family consists of parents and children offering greater mobility and flexibility.'
            },
            {
              id: 'c6-ss-9-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'Why is the family called the fundamental unit of society, and what values do children learn in it?',
              concept: 'Habits of empathy and duty begin at home.',
              steps: [
                { title: 'Foundation of Society', text: 'Families raise, protect, and educate children, passing down language, traditions, and social behaviour.' },
                { title: 'Core Values', text: 'Children learn sharing (dana), helping without expecting return (seva), respect for elders, and sharing household responsibilities.' }
              ],
              answer: 'Families nurture children and pass down culture and core values like cooperation, sharing (dana), service (seva), and mutual respect.'
            },
            {
              id: 'c6-ss-9-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'How do communities step in when a family or village faces a big challenge?',
              concept: 'Communities operate on mutual interdependence ("Halma" or shared labour traditions).',
              steps: [
                { title: 'Everyday Cooperation', text: 'Communities share festivals, maintain parks/ponds, and organise Residents’ Welfare Associations (RWAs) in cities or panchayat efforts in villages.' },
                { title: 'Crisis & Water Conservation', text: 'During floods, disasters, or water scarcity (like Madhya Pradesh’s Bhil Halma tradition of tree-planting and pond digging), neighbours pool labour and food to help everyone.' }
              ],
              answer: 'Communities pool labour, food, and resources—through neighbourhood groups, RWAs, or traditions like Halma—to solve shared problems and help in crises.'
            }
          ],
          quiz: [
            { q: 'Which type of family includes grandparents, parents, uncles, aunts, and cousins living together?', options: ['Nuclear family', 'Joint family', 'Single-parent family', 'Hostel group'], correct: 1, explanation: 'A joint family includes multiple generations living under one roof.' },
            { q: 'The Bhil community tradition of coming together voluntarily to solve water or community needs is called:', options: ['Halma', 'Sarpanch', 'Grama', 'Sabha'], correct: 0, explanation: 'Halma is a collective voluntary effort practised by the Bhil community.' }
          ]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'Grassroots Democracy — Part 1: Governance',
          summary: 'Why societies need rules and governance, the three organs of government (Legislature, Executive, Judiciary), separation of powers, and India’s three tiers of government.',
          formulas: [
            '3 Organs: Legislature (makes laws), Executive (implements laws), Judiciary (enforces & protects rights)',
            '3 Tiers in India: Local (Panchayat/Municipality) → State → Central/Union Government',
            'Democracy: Government "of the people, by the people, for the people" via elected representatives'
          ],
          questions: [
            {
              id: 'c6-ss-10-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'Explain the roles of the three organs of government and why separation of powers is important.',
              concept: 'Dividing government duties prevents misuse of power and creates checks and balances.',
              steps: [
                { title: 'Legislature', text: 'Makes new laws and updates or removes old ones (e.g., Parliament and State Assemblies).' },
                { title: 'Executive', text: 'Implements laws and runs daily administration (President/PM/Ministers, police, and civil servants).' },
                { title: 'Judiciary', text: 'Resolves disputes, punishes lawbreakers, and ensures laws obey the Constitution. Keeping these organs separate ensures one checks the other.' }
              ],
              answer: 'The Legislature makes laws, the Executive implements them, and the Judiciary interprets them and protects justice; keeping them separate prevents concentration of power.'
            },
            {
              id: 'c6-ss-10-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'Name the three levels of government in India and give one example of what each handles.',
              concept: 'India divides responsibilities across Local, State, and Union levels so local issues are solved quickly.',
              steps: [
                { title: 'Local Government', text: 'Handles local roads, street lighting, water supply, and sanitation via Gram Panchayats or Municipalities.' },
                { title: 'State Government', text: 'Handles state police, schools, hospitals, and agriculture across the state.' },
                { title: 'Central (Union) Government', text: 'Handles national defence, railways, currency, and foreign affairs for the whole country.' }
              ],
              answer: 'Local (village/city sanitation and roads), State (police and state health/education), and Central/Union (defence, railways, foreign affairs).'
            },
            {
              id: 'c6-ss-10-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'How is a representative democracy different from direct democracy?',
              concept: 'In large countries, millions of citizens cannot vote on every single daily law directly.',
              steps: [
                { title: 'Direct Democracy', text: 'Citizens themselves vote directly on laws and community decisions (possible in small groups like a Gram Sabha or school council).' },
                { title: 'Representative Democracy', text: 'Adult citizens (18+ in India) elect representatives (MLAs, MPs, Ward Councillors) who debate and make laws on their behalf.' }
              ],
              answer: 'In direct democracy citizens vote directly on decisions, whereas in representative democracy voters elect leaders to govern on their behalf.'
            }
          ],
          quiz: [
            { q: 'Which organ of government has the power to decide whether a law has been broken and impose penalties?', options: ['Legislature', 'Executive', 'Judiciary', 'Election Commission'], correct: 2, explanation: 'The Judiciary (courts) resolves disputes and decides punishments under the law.' },
            { q: 'India’s motto "Satyameva Jayate" means:', options: ['Duty comes first', 'Truth alone triumphs', 'Unity in diversity', 'Work is worship'], correct: 1, explanation: 'Satyameva Jayate ("Truth alone triumphs") is India’s national motto.' }
          ]
        },
        {
          id: 'ch11',
          number: 11,
          title: 'Grassroots Democracy — Part 2: Local Government in Rural Areas',
          summary: 'How the three-tier Panchayati Raj system empowers villages—Gram Sabha & Gram Panchayat at the village level, Panchayat Samiti at the block level, and Zila Parishad at the district level.',
          formulas: [
            '3 Tiers of Panchayati Raj: Gram Panchayat (Village) → Panchayat Samiti (Block) → Zila Parishad (District)',
            'Gram Sabha: All adult voters of a village/cluster who review and approve Gram Panchayat work',
            '1/3rd (one-third) of seats in Panchayati Raj are reserved for women'
          ],
          questions: [
            {
              id: 'c6-ss-11-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'What is the difference between a Gram Sabha and a Gram Panchayat?',
              concept: 'Villagers participate directly through the Gram Sabha, while an elected council executes the work.',
              steps: [
                { title: 'Gram Sabha', text: 'A meeting of all registered adult voters (18+ years) of the village. It discusses village needs, approves plans, and questions elected members.' },
                { title: 'Gram Panchayat', text: 'The smaller elected executive council headed by a Sarpanch (or Pradhan), assisted by a Panchayat Secretary, that carries out road, water, school, and health works.' }
              ],
              answer: 'The Gram Sabha consists of all adult voters in the village who oversee and approve plans, whereas the Gram Panchayat is the smaller elected body (led by a Sarpanch) that executes them.'
            },
            {
              id: 'c6-ss-11-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'Describe the three-tier structure of the Panchayati Raj system in India.',
              concept: 'Rural local self-government connects every village up to the district level.',
              steps: [
                { title: 'Village Level — Gram Panchayat', text: 'Looks after drinking water, village roads, cleanliness, primary health, and schools.' },
                { title: 'Block Level — Panchayat Samiti', text: 'Coordinates development plans across a group of villages (block) and channels government funds.' },
                { title: 'District Level — Zila Parishad', text: 'Oversees and coordinates all blocks across the entire district.' }
              ],
              answer: 'The three tiers are Gram Panchayat (village level), Panchayat Samiti (block level), and Zila Parishad (district level).'
            },
            {
              id: 'c6-ss-11-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'How do Child-Friendly Panchayats and women’s reservation strengthen rural democracy?',
              concept: 'Inclusive participation ensures the needs of women and children are heard.',
              steps: [
                { title: 'Women’s Reservation', text: 'One-third (33%) of Panchayati Raj seats are reserved for women, bringing women leaders like Sarpanches forward to solve water, sanitation, and livelihood issues.' },
                { title: 'Child-Friendly Panchayats', text: 'Initiatives like Bal Sabhas and Bal Panchayats allow children to voice concerns about safe schools, playgrounds, and stopping child labour or child marriage.' }
              ],
              answer: 'Reserving one-third of seats for women and holding Bal Sabhas/Bal Panchayats ensure women and children shape village priorities and welfare.'
            }
          ],
          quiz: [
            { q: 'Who is the elected head of a Gram Panchayat?', options: ['Mayor', 'Sarpanch', 'District Collector', 'Ward Councillor'], correct: 1, explanation: 'The elected head of a Gram Panchayat is called the Sarpanch (or Pradhan).' },
            { q: 'What minimum fraction of seats in Panchayati Raj institutions is reserved for women?', options: ['One-fourth', 'One-third', 'One-tenth', 'None'], correct: 1, explanation: 'At least one-third of all seats are reserved for women.' }
          ]
        },
        {
          id: 'ch12',
          number: 12,
          title: 'Grassroots Democracy — Part 3: Local Government in Urban Areas',
          summary: 'How cities and towns are governed through wards and Urban Local Bodies—Nagar Panchayats, Municipal Councils, and Municipal Corporations—and citizens’ role in keeping cities clean.',
          formulas: [
            'Nagar Panchayat: Small towns transitioning from rural to urban',
            'Municipal Council (Nagar Palika): Smaller cities & medium towns',
            'Municipal Corporation (Mahanagar Nigam): Large cities (> 10 lakh population), headed by a Mayor'
          ],
          questions: [
            {
              id: 'c6-ss-12-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'What are the three types of Urban Local Bodies in India, and how are they decided?',
              concept: 'Towns and cities need governance suited to their population size and complexity.',
              steps: [
                { title: 'Nagar Panchayat', text: 'Formed for smaller towns transitioning from villages to urban areas.' },
                { title: 'Municipal Council (Nagar Palika)', text: 'Governs smaller and medium-sized cities/towns.' },
                { title: 'Municipal Corporation (Mahanagar Nigam)', text: 'Governs large cities (generally over 10 lakh population) and is headed by an elected Mayor.' }
              ],
              answer: 'Based on population size, India has Nagar Panchayats (small towns), Municipal Councils (medium cities), and Municipal Corporations (large cities).'
            },
            {
              id: 'c6-ss-12-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'List four important functions performed by a Municipality or Municipal Corporation.',
              concept: 'Urban local bodies maintain everyday civic infrastructure and public health.',
              steps: [
                { title: 'Sanitation & Waste', text: 'Garbage collection, solid-waste segregation, cleaning drains, and maintaining public toilets.' },
                { title: 'Water, Roads & Records', text: 'Providing clean drinking water, street lights, local roads, parks, and registering births and deaths.' }
              ],
              answer: 'Key functions include water supply, garbage disposal and sanitation, street lighting/local roads, and maintaining birth and death records.'
            },
            {
              id: 'c6-ss-12-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'How is an urban local body funded, and how can citizens help it work better?',
              concept: 'Effective city governance is a partnership between municipalities and residents.',
              steps: [
                { title: 'Sources of Funds', text: 'Municipalities collect property tax, water charges, trade licence fees, and receive grants from the State Government.' },
                { title: 'Role of Citizens', text: 'Citizens pay taxes honestly, segregate wet and dry waste at home, report broken pipes or street lights, and avoid wasting water.' }
              ],
              answer: 'Urban bodies are funded through property taxes, service fees, and state grants; citizens help by segregating waste, conserving water, and paying taxes.'
            }
          ],
          quiz: [
            { q: 'Cities in India with a population above 10 lakh are generally governed by a:', options: ['Gram Panchayat', 'Nagar Panchayat', 'Municipal Corporation', 'Panchayat Samiti'], correct: 2, explanation: 'Large cities (over 10 lakh people) have a Municipal Corporation.' },
            { q: 'Each city is divided into smaller administrative areas for elections and local services called:', options: ['Blocks', 'Wards', 'Districts', 'Villages'], correct: 1, explanation: 'Cities and towns are divided into Wards, each electing a Ward Councillor.' }
          ]
        },
        {
          id: 'ch13',
          number: 13,
          title: 'The Value of Work',
          summary: 'Distinguishing economic activities (paid in money or kind) from non-economic activities (driven by love, care, and seva), and appreciating the dignity of all honest work.',
          formulas: [
            'Economic Activities: Work done to earn money/livelihood (salary, wage, fee, payment in kind)',
            'Non-Economic Activities: Work done out of love, care, duty, or community service without payment',
            'Value Addition: Skill and effort increase a raw material’s usefulness and worth'
          ],
          questions: [
            {
              id: 'c6-ss-13-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'Distinguish between economic and non-economic activities with two examples of each.',
              concept: 'Work matters both when it earns money and when it supports family and community out of care.',
              steps: [
                { title: 'Economic Activities', text: 'Activities carried out to earn a living or income (salary, wages, or payment in kind). Examples: A doctor treating hospital patients for a fee; a farmer selling crops in the market.' },
                { title: 'Non-Economic Activities', text: 'Activities done out of affection, responsibility, or social service (seva) without monetary payment. Examples: Parents cooking meals at home; volunteers serving free food at a gurdwara langar.' }
              ],
              answer: 'Economic activities earn money or livelihood (e.g., paid teaching, selling crops), while non-economic activities are unpaid acts of care or service (e.g., family care, community seva).'
            },
            {
              id: 'c6-ss-13-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'How does the same task sometimes count as economic and other times as non-economic?',
              concept: 'The difference lies in the purpose and whether monetary payment is involved, not the task itself.',
              steps: [
                { title: 'Paid Context (Economic)', text: 'When a tailor stitches clothes for customers for money, or a chef cooks in a restaurant, it is an economic activity.' },
                { title: 'Unpaid Care Context (Non-Economic)', text: 'When the same tailor mends a family member’s shirt at home or cooks dinner for the family out of love, it is a non-economic activity.' }
              ],
              answer: 'Cooking or stitching is economic when done for pay/profit, and non-economic when done freely for one’s own family or community.'
            },
            {
              id: 'c6-ss-13-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'Why are non-economic activities like household work and community service (seva) essential to society?',
              concept: 'Not everything valuable has a price tag.',
              steps: [
                { title: 'Family Well-being', text: 'Cooking, cleaning, caring for elders, and helping children study keep families healthy and enable earners to work.' },
                { title: 'Social Harmony', text: 'Community service such as Swachh Bharat cleanliness drives, planting trees (Van Mahotsav), or disaster relief builds trust and shared pride.' }
              ],
              answer: 'Unpaid household care and community seva keep families thriving, build social harmony, and support economic life even without monetary pay.'
            }
          ],
          quiz: [
            { q: 'Volunteering to clean a neighbourhood park during a Swachh Bharat drive is an example of:', options: ['Economic activity', 'Non-economic activity', 'Secondary manufacturing', 'Banking service'], correct: 1, explanation: 'Unpaid community service done for public good is a non-economic activity.' },
            { q: 'Payment made in goods (such as sacks of grain instead of cash) for farm labour is called:', options: ['Salary', 'Payment in kind', 'Interest', 'Tax'], correct: 1, explanation: 'Non-cash compensation using goods is called payment in kind.' }
          ]
        },
        {
          id: 'ch14',
          number: 14,
          title: 'Economic Activities Around Us',
          summary: 'Classification of economic work into Primary, Secondary, and Tertiary sectors, and how real-life cooperatives like AMUL connect all three sectors cleanly.',
          formulas: [
            'Primary Sector: Directly uses natural resources (farming, forestry, fishing, mining)',
            'Secondary Sector: Transforms raw materials into finished goods (textile mills, bakeries, factories)',
            'Tertiary Sector: Provides services supporting production & people (transport, banking, teaching, IT)'
          ],
          questions: [
            {
              id: 'c6-ss-14-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'Explain the three economic sectors with two examples of each.',
              concept: 'Every product travels from nature, to processing, to services that deliver it to us.',
              steps: [
                { title: 'Primary Sector', text: 'Activities that harvest or extract directly from nature. Examples: growing wheat, dairy farming, fishing, and coal mining.' },
                { title: 'Secondary Sector', text: 'Manufacturing and processing raw materials into usable goods. Examples: turning wheat into flour/bread, or cotton into cloth.' },
                { title: 'Tertiary (Service) Sector', text: 'Services that support the other two sectors and consumers. Examples: truck transport, retail shops, banking, healthcare, and teaching.' }
              ],
              answer: 'Primary extracts natural resources (farming, mining), Secondary manufactures goods (textiles, bakeries), and Tertiary provides services (transport, banking, shops).'
            },
            {
              id: 'c6-ss-14-q2',
              exercise: 'NCERT Exercise • Q2',
              question: 'Using the AMUL dairy cooperative example, show how the three sectors depend on one another.',
              concept: 'All three sectors are linked in a continuous supply chain from farm to home.',
              steps: [
                { title: 'Primary (Villagers Raising Cows)', text: 'Dairy farmers care for cows and buffaloes and produce raw milk.' },
                { title: 'Secondary (Milk Processing)', text: 'Cooperative chilling centres and factories pasteurise milk and make butter, cheese, ghee, and milk powder.' },
                { title: 'Tertiary (Transport & Sales)', text: 'Refrigerated trucks, cold storage, and neighbourhood shops deliver AMUL products to families nationwide.' }
              ],
              answer: 'In AMUL, dairy farmers supply milk (Primary), factories process it into butter/cheese (Secondary), and trucks and shops distribute it (Tertiary)—showing all three depend on each other.'
            },
            {
              id: 'c6-ss-14-q3',
              exercise: 'NCERT Exercise • Q3',
              question: 'What is a cooperative, and how did it benefit milk farmers in Gujarat?',
              concept: 'Working together removes middlemen and gives small producers fair returns.',
              steps: [
                { title: 'Meaning of Cooperative', text: 'An organisation owned and run collectively by producers or consumers for their mutual benefit.' },
                { title: 'Impact on Farmers', text: 'Guided by Sardar Vallabhbhai Patel, Tribhuvandas Patel, and Dr. Verghese Kurien, Anand’s dairy cooperative ensured steady collection, fair prices, and shared profits instead of exploitation by middlemen.' }
              ],
              answer: 'A cooperative is a member-owned group; the Anand dairy cooperative freed Gujarat’s farmers from middlemen, ensuring fair prices and steady income.'
            }
          ],
          quiz: [
            { q: 'Converting raw cotton into yarn and shirts in a factory belongs to which economic sector?', options: ['Primary sector', 'Secondary sector', 'Tertiary sector', 'Non-economic sector'], correct: 1, explanation: 'Manufacturing raw materials into finished products is the Secondary sector.' },
            { q: 'Which sector includes truck drivers, teachers, doctors, and shopkeepers?', options: ['Primary sector', 'Secondary sector', 'Tertiary sector', 'Mining sector'], correct: 2, explanation: 'Activities that provide services rather than raw materials or physical goods belong to the Tertiary sector.' }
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
