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
      book: 'NCERT Class 6 Exploring Society: India & Beyond (14 Chapters)',
      icon: '🌍',
      description: 'All 14 chapters of Class 6 Exploring Society covering geography, Indian civilisation, diversity, Panchayati Raj & work.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Locating Places on the Earth',
          summary: 'Maps, scale, cardinal directions, symbols, latitudes, longitudes, Prime Meridian, and Indian Standard Time.',
          formulas: ['Equator = 0° Latitude | Prime Meridian = 0° Longitude (Greenwich)', 'IST = GMT + 5 hours 30 minutes'],
          questions: [{ id: 'c6-ss-1-q1', exercise: 'Exploring Society Ch 1 • Practice', question: 'What are the three components of a map?', steps: ['Distance (scale), Direction (North arrow), and Symbols (conventional signs).'], answer: 'Distance (scale), Direction, and Symbols.' }],
          quiz: [{ q: 'Which line divides the Earth into Northern and Southern Hemispheres?', options: ['Prime Meridian', 'Equator', 'Tropic of Cancer', 'Arctic Circle'], correct: 1, explanation: 'The 0° Equator divides Earth into Northern and Southern Hemispheres.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Oceans and Continents & Landforms and Life',
          summary: 'Five oceans, seven continents, islands, and major landforms (mountains, plateaus, plains) and how people live there.',
          formulas: ['5 Oceans: Pacific, Atlantic, Indian, Southern, Arctic', '7 Continents: Asia, Africa, N. America, S. America, Antarctica, Europe, Australia'],
          questions: [{ id: 'c6-ss-2-q1', exercise: 'Exploring Society Ch 2–3 • Practice', question: 'Name the largest ocean and largest continent on Earth.', steps: ['Largest ocean: Pacific Ocean. Largest continent: Asia.'], answer: 'Pacific Ocean and Asia.' }],
          quiz: [{ q: 'Which landform is rich in mineral deposits like the Chota Nagpur Plateau?', options: ['Plains', 'Plateaus', 'Deltas', 'Deserts'], correct: 1, explanation: 'Plateaus are storehouses of minerals.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Timeline, India That Is Bharat & Indian Civilisation',
          summary: 'BCE/CE timelines, archaeological & literary sources, origin of names Bharat/India, and Harappan (Indus-Sarasvati) urban planning.',
          formulas: ['Harappan cities: Harappa, Mohenjo-daro, Dholavira, Lothal, Rakhigarhi'],
          questions: [{ id: 'c6-ss-3-q1', exercise: 'Exploring Society Ch 4–6 • Practice', question: 'Mention two remarkable features of Harappan cities.', steps: ['1. Grid-pattern streets with baked-brick houses and covered drainage systems.', '2. Great Bath (Mohenjo-daro), granaries, and dockyard at Lothal.'], answer: 'Planned grid streets with covered drains, Great Bath, and Lothal dockyard.' }],
          quiz: [{ q: 'Which Harappan site had a famous brick dockyard for sea trade?', options: ['Kalibangan', 'Lothal', 'Banawali', 'Ropar'], correct: 1, explanation: 'Lothal in Gujarat had a well-engineered dockyard.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'India’s Cultural Roots & Unity in Diversity',
          summary: 'Vedic traditions, Upanishads, Buddhism, Jainism, tribal traditions, and India’s diverse food, textiles, festivals & epics.',
          formulas: ['"Unity in Diversity" — celebrated across India’s languages, textiles & festivals'],
          questions: [{ id: 'c6-ss-4-q1', exercise: 'Exploring Society Ch 7–8 • Practice', question: 'How do India’s textiles and festivals reflect unity in diversity?', steps: ['Regions have distinct weaves (Banarasi, Kanjeevaram, Pochampally) and harvest festivals (Pongal, Makar Sankranti, Bihu, Lohri) celebrating shared seasons and values.'], answer: 'Regional crafts and harvest festivals share common themes across diverse local styles.' }],
          quiz: [{ q: 'Where did Siddhartha Gautama attain enlightenment to become the Buddha?', options: ['Lumbini', 'Bodh Gaya', 'Sarnath', 'Kushinagar'], correct: 1, explanation: 'He attained enlightenment under the Bodhi tree at Bodh Gaya.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Family, Community & Grassroots Democracy (Governance)',
          summary: 'Family & community values, three organs of government, Gram Sabha & Gram Panchayat (rural), and Municipalities (urban).',
          formulas: ['3 Levels of Government: Local (Panchayat/Municipality), State, Union (Central)'],
          questions: [{ id: 'c6-ss-5-q1', exercise: 'Exploring Society Ch 9–12 • Practice', question: 'What is the role of the Gram Sabha in rural local government?', steps: ['The Gram Sabha includes all adult voters of the village; it approves development plans and monitors the work of the Gram Panchayat.'], answer: 'It reviews, approves, and monitors the Gram Panchayat’s work.' }],
          quiz: [{ q: 'Who is the elected head of a Gram Panchayat?', options: ['Mayor', 'Sarpanch', 'District Collector', 'Governor'], correct: 1, explanation: 'The Sarpanch heads the Gram Panchayat.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'The Value of Work & Economic Activities Around Us',
          summary: 'Economic vs non-economic activities and Primary, Secondary, and Tertiary sectors in daily life.',
          formulas: ['Primary: Farming, mining | Secondary: Manufacturing | Tertiary: Services (teaching, transport, banking)'],
          questions: [{ id: 'c6-ss-6-q1', exercise: 'Exploring Society Ch 13–14 • Practice', question: 'Give one example each of economic and non-economic activities.', steps: ['Economic: A teacher teaching in school for a salary.', 'Non-economic: A parent helping their child with homework at home out of love.'], answer: 'Economic: Teaching for salary; Non-economic: Helping family members out of care.' }],
          quiz: [{ q: 'Dairy farming and agriculture belong to which economic sector?', options: ['Primary sector', 'Secondary sector', 'Tertiary sector', 'Quaternary sector'], correct: 0, explanation: 'Activities drawing directly from natural resources belong to the Primary sector.' }]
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
