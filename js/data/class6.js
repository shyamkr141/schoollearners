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
