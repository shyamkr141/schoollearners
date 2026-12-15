export const class7Data = {
  id: '7',
  name: 'Class 7',
  tagline: 'Latest NCERT Ganita Prakash, Curiosity, Exploring Society, Poorvi & Malhar (Class 7)',
  accent: '#059669',
  soft: '#d1fae5',
  subjects: [
    {
      id: 'maths',
      name: 'Mathematics',
      book: 'NCERT Class 7 Ganita Prakash (Part 1 & Part 2)',
      icon: '📐',
      description: 'Updated NCERT Class 7 Ganita Prakash chapters covering large numbers, arithmetic expressions, decimals, algebra, triangles, integers & constructions.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Large Numbers Around Us',
          summary: 'Indian and International place-value systems, reading and estimating large numbers up to crores and billions.',
          formulas: ['1 Lakh = 1,00,000 | 1 Crore = 1,00,00,000 = 10 Million'],
          questions: [{ id: 'c7-m-1-q1', exercise: 'Ganita Prakash Ch 1 • Practice', question: 'Write 7 crore 45 lakh 20 thousand 300 in numerals using Indian comma placement.', steps: ['Crore: 7, Lakh: 45, Thousand: 20, Ones: 300 ⇒ 7,45,20,300.'], answer: '7,45,20,300' }],
          quiz: [{ q: 'How many lakhs make 1 crore?', options: ['10', '100', '1000', '50'], correct: 1, explanation: '1 crore = 1,00,00,000 = 100 × 1,00,000.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Arithmetic Expressions',
          summary: 'Order of operations, evaluating brackets, distributive property, and writing numerical expressions from word situations.',
          formulas: ['Order of operations: Brackets → Multiplication/Division (left to right) → Addition/Subtraction'],
          questions: [{ id: 'c7-m-2-q1', exercise: 'Ganita Prakash Ch 2 • Practice', question: 'Evaluate: 25 + 4 × (12 − 7).', steps: ['Solve bracket first: 12 − 7 = 5.', 'Multiply: 4 × 5 = 20.', 'Add: 25 + 20 = 45.'], answer: '45' }],
          quiz: [{ q: 'What is the value of 18 − 3 × 4?', options: ['60', '6', '15', '12'], correct: 1, explanation: 'Multiply first: 18 − 12 = 6.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'A Peek Beyond the Point (Decimals)',
          summary: 'Tenths, hundredths, thousandths, comparing decimal numbers, and addition/subtraction/multiplication of decimals.',
          formulas: ['0.1 = 1/10 | 0.01 = 1/100 | 0.001 = 1/1000'],
          questions: [{ id: 'c7-m-3-q1', exercise: 'Ganita Prakash Ch 3 • Practice', question: 'Add: 12.45 + 3.8 + 0.75.', steps: ['Align decimal points: 12.45 + 3.80 + 0.75 = 17.00.'], answer: '17' }],
          quiz: [{ q: 'Which decimal is greatest among 0.5, 0.05, 0.55, 0.49?', options: ['0.5', '0.05', '0.55', '0.49'], correct: 2, explanation: '0.55 > 0.50 > 0.49 > 0.05.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Expressions using Letter-Numbers',
          summary: 'Variables, constants, forming algebraic expressions, like & unlike terms, and simplifying expressions.',
          formulas: ['Like terms have identical variable parts (e.g., 3x and 5x)'],
          questions: [{ id: 'c7-m-4-q1', exercise: 'Ganita Prakash Ch 4 • Practice', question: 'Simplify: 5x + 3y − 2x + 7y.', steps: ['Group like terms: (5x − 2x) + (3y + 7y) = 3x + 10y.'], answer: '3x + 10y' }],
          quiz: [{ q: 'If x = 4, what is the value of 3x + 5?', options: ['12', '17', '19', '9'], correct: 1, explanation: '3(4) + 5 = 12 + 5 = 17.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Parallel and Intersecting Lines',
          summary: 'Supplementary & complementary angles, vertically opposite angles, and transversal angles on parallel lines.',
          formulas: ['Supplementary angles sum to 180° | Complementary sum to 90°'],
          questions: [{ id: 'c7-m-5-q1', exercise: 'Ganita Prakash Ch 5 • Practice', question: 'Find the supplement of 115°.', steps: ['Supplement = 180° − 115° = 65°.'], answer: '65°' }],
          quiz: [{ q: 'If two parallel lines are cut by a transversal, alternate interior angles are:', options: ['Complementary', 'Equal', 'Sum to 90°', 'Unequal'], correct: 1, explanation: 'Alternate interior angles between parallel lines are always equal.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Number Play & Operations with Integers',
          summary: 'Adding, subtracting, multiplying, and dividing positive and negative integers with parity and divisibility patterns.',
          formulas: ['(−) × (−) = (+) | (+) × (−) = (−)', 'a × (b + c) = ab + ac'],
          questions: [{ id: 'c7-m-6-q1', exercise: 'Ganita Prakash Ch 6/10 • Practice', question: 'Evaluate using distributive property: 26 × (−48) + (−48) × (−36).', steps: ['Take (−48) common: (−48) × [26 + (−36)] = (−48) × (−10) = 480.'], answer: '480' }],
          quiz: [{ q: 'What is (−15) × (−4)?', options: ['−60', '60', '−19', '19'], correct: 1, explanation: 'Negative times negative equals positive: 60.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'A Tale of Three Intersecting Lines (Triangles)',
          summary: 'Angle sum property, exterior angle property, triangle inequality, and types of triangles.',
          formulas: ['∠A + ∠B + ∠C = 180°', 'Sum of any two sides > third side'],
          questions: [{ id: 'c7-m-7-q1', exercise: 'Ganita Prakash Ch 7 • Practice', question: 'In ΔABC, ∠A = 50° and ∠B = 60°. Find ∠C.', steps: ['∠C = 180° − (50° + 60°) = 70°.'], answer: '70°' }],
          quiz: [{ q: 'Can a triangle have sides 3 cm, 4 cm, and 8 cm?', options: ['Yes', 'No', 'Only if right-angled', 'Only if isosceles'], correct: 1, explanation: '3 + 4 = 7 is less than 8, violating the triangle inequality.' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'Geometric Twins & Finding Common Ground',
          summary: 'Congruence of geometric figures (SSS, SAS, ASA, RHS), HCF/LCM common multiples, and fraction comparisons.',
          formulas: ['Congruent figures have exact same shape and size'],
          questions: [{ id: 'c7-m-8-q1', exercise: 'Ganita Prakash Part 2 • Practice', question: 'Find the LCM of 12 and 18.', steps: ['12 = 2² × 3, 18 = 2 × 3². LCM = 2² × 3² = 36.'], answer: '36' }],
          quiz: [{ q: 'Two line segments are congruent if they have the same:', options: ['Colour', 'Thickness', 'Length', 'Slope'], correct: 2, explanation: 'Line segments with equal length are congruent.' }]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'Connecting the Dots, Constructions & Finding the Unknown',
          summary: 'Data visualisation, geometric tilings & compass constructions, and solving simple linear equations.',
          formulas: ['Transposing +a across = becomes −a; ×a becomes ÷a'],
          questions: [{ id: 'c7-m-9-q1', exercise: 'Ganita Prakash Ch 15 • Practice', question: 'Solve: (x/5) − 4 = 3.', steps: ['x/5 = 3 + 4 = 7 ⇒ x = 7 × 5 = 35.'], answer: 'x = 35' }],
          quiz: [{ q: 'Solve for x: 4x − 7 = 13.', options: ['3', '5', '6', '4'], correct: 1, explanation: '4x = 20 ⇒ x = 5.' }]
        }
      ]
    },
    {
      id: 'science',
      name: 'Science',
      book: 'NCERT Class 7 Curiosity (12 Chapters)',
      icon: '🔬',
      description: 'Complete 12 chapters of NCERT Class 7 Curiosity covering acids-bases, circuits, metals, heat, life processes & astronomy.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The Ever-Evolving World of Science',
          summary: 'Curiosity, asking how and why, scientific observation, and how experiments connect everyday life with nature.',
          formulas: ['Observation + Experimentation = Scientific Discovery'],
          questions: [{ id: 'c7-s-1-q1', exercise: 'Curiosity Ch 1 • Practice', question: 'How does scientific knowledge grow over time?', steps: ['Through careful observation, questioning existing ideas, testing hypotheses with experiments, and updating explanations with new evidence.'], answer: 'By asking questions, experimenting, and refining explanations with evidence.' }],
          quiz: [{ q: 'What is the first step of scientific inquiry?', options: ['Memorising answers', 'Careful observation and curiosity', 'Ignoring results', 'Guessing without testing'], correct: 1, explanation: 'Science begins with observation and curious questioning.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Exploring Substances: Acidic, Basic, and Neutral',
          summary: 'Natural indicators (litmus, turmeric, china rose), properties of acids & bases, and neutralisation.',
          formulas: ['Acid + Base → Salt + Water + Heat', 'Blue litmus → Red (Acid) | Red litmus → Blue (Base)'],
          questions: [{ id: 'c7-s-2-q1', exercise: 'Curiosity Ch 2 • Practice', question: 'Explain why an antacid tablet is taken when you suffer from acidity.', steps: ['Antacids contain a mild base (e.g., magnesium hydroxide) that neutralises excess HCl acid in the stomach.'], answer: 'Antacids contain a mild base that neutralises excess stomach acid.' }],
          quiz: [{ q: 'Turmeric turns what colour in a basic soap solution?', options: ['Yellow', 'Reddish-brown', 'Blue', 'Green'], correct: 1, explanation: 'Turmeric turns reddish-brown in bases.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Electricity: Circuits and their Components',
          summary: 'Circuit symbols, cells & batteries, open vs closed circuits, switches, LEDs, and conductors vs insulators.',
          formulas: ['Battery = two or more cells connected (+ to −)', 'Current flows only in a closed circuit'],
          questions: [{ id: 'c7-s-3-q1', exercise: 'Curiosity Ch 3 • Practice', question: 'Why is a switch needed in an electric circuit?', steps: ['A switch safely completes (ON) or breaks (OFF) the circuit so appliances run only when needed.'], answer: 'To make or break the circuit safely.' }],
          quiz: [{ q: 'Which symbol represents a longer vertical line in a cell diagram?', options: ['Negative terminal', 'Positive terminal', 'Switch', 'Resistor'], correct: 1, explanation: 'The longer, thinner line represents the positive (+) terminal.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'The World of Metals and Non-metals',
          summary: 'Physical properties (lustre, malleability, ductility, sonority, conductivity) and basic chemical reactions like rusting.',
          formulas: ['Rusting of Iron requires both Oxygen (O₂) and Water (moisture)', 'Galvanisation: Coating iron with zinc'],
          questions: [{ id: 'c7-s-4-q1', exercise: 'Curiosity Ch 4 • Practice', question: 'Why are electrical wires made of copper and not plastic or wood?', steps: ['Copper is a ductile metal and a very good conductor of electricity, while plastic/wood are insulators used for outer coating.'], answer: 'Copper is ductile and an excellent conductor of electricity.' }],
          quiz: [{ q: 'Which property allows metals to be beaten into thin sheets?', options: ['Ductility', 'Malleability', 'Sonority', 'Brittleness'], correct: 1, explanation: 'Malleability is the ability to be hammered into thin sheets.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Changes Around Us: Physical and Chemical',
          summary: 'Reversible vs irreversible changes, physical changes (no new substance), chemical changes (new substance), and crystallisation.',
          formulas: ['Physical change: Shape/state changes, no new substance', 'Chemical change: New substance formed (e.g., rusting, burning)'],
          questions: [{ id: 'c7-s-5-q1', exercise: 'Curiosity Ch 5 • Practice', question: 'Classify melting of ice and burning of paper as physical or chemical changes.', steps: ['Melting of ice only changes state from solid to liquid (same water) → Physical change.', 'Burning of paper produces ash and smoke (new substances) → Chemical change.'], answer: 'Melting of ice: Physical change; Burning of paper: Chemical change.' }],
          quiz: [{ q: 'Which of the following is a chemical change?', options: ['Cutting wood', 'Dissolving sugar', 'Souring of milk', 'Boiling water'], correct: 2, explanation: 'Souring of milk forms lactic acid, a new substance.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Adolescence: A Stage of Growth and Change',
          summary: 'Puberty changes, secondary sexual characteristics, balanced diet, personal hygiene, and healthy habits during adolescence.',
          formulas: ['Adolescence age span: Roughly 10 to 19 years'],
          questions: [{ id: 'c7-s-6-q1', exercise: 'Curiosity Ch 6 • Practice', question: 'Why is a balanced diet especially important during adolescence?', steps: ['Adolescence is a period of rapid physical growth and hormonal development requiring adequate proteins, iron, calcium, and vitamins.'], answer: 'Rapid physical growth requires rich proteins, minerals, and vitamins.' }],
          quiz: [{ q: 'Which mineral is essential for blood (haemoglobin) formation in teenagers?', options: ['Iron', 'Sodium', 'Mercury', 'Lead'], correct: 0, explanation: 'Iron is essential for haemoglobin in red blood cells.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Heat Transfer in Nature',
          summary: 'Conduction, convection (sea breeze & land breeze), radiation, and conductors vs insulators of heat.',
          formulas: ['Conduction: Solids | Convection: Liquids & Gases | Radiation: Needs no medium'],
          questions: [{ id: 'c7-s-7-q1', exercise: 'Curiosity Ch 7 • Practice', question: 'Why are cooking utensils made of metal while their handles are made of plastic or wood?', steps: ['Metals are good conductors of heat so food cooks fast, while plastic/wood are insulators that keep the handle cool to hold.'], answer: 'Metals conduct heat well; plastic/wood insulate handles so we don’t get burned.' }],
          quiz: [{ q: 'How does heat from the Sun reach the Earth through space?', options: ['Conduction', 'Convection', 'Radiation', 'Evaporation'], correct: 2, explanation: 'Radiation can travel through vacuum without a medium.' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'Measurement of Time and Motion',
          summary: 'Simple pendulum, time period, SI unit of time & speed, uniform vs non-uniform motion, and distance-time graphs.',
          formulas: ['Speed = Distance / Time (SI unit: m/s)', 'Time period = Total time / Number of oscillations'],
          questions: [{ id: 'c7-s-8-q1', exercise: 'Curiosity Ch 8 • Practice', question: 'A simple pendulum takes 32 s to complete 20 oscillations. What is the time period of the pendulum?', steps: ['Time period T = Total time / Number of oscillations = 32 / 20 = 1.6 s.'], answer: '1.6 seconds' }],
          quiz: [{ q: 'Which instrument in a car measures the distance travelled?', options: ['Speedometer', 'Odometer', 'Thermometer', 'Ammeter'], correct: 1, explanation: 'Odometer records distance; speedometer shows instantaneous speed.' }]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'Life Processes in Animals',
          summary: 'Digestion in humans & ruminants, breathing & cellular respiration, and blood circulation & excretion.',
          formulas: ['Salivary amylase breaks starch into sugar in the mouth'],
          questions: [{ id: 'c7-s-9-q1', exercise: 'Curiosity Ch 9 • Practice', question: 'What is the role of villi in the small intestine?', steps: ['Villi are finger-like projections that hugely increase surface area for rapid absorption of digested food into the blood.'], answer: 'Villi increase surface area to absorb digested nutrients efficiently.' }],
          quiz: [{ q: 'Which organ secretes bile juice to help digest fats?', options: ['Pancreas', 'Liver', 'Stomach', 'Kidney'], correct: 1, explanation: 'The liver secretes bile (stored in the gall bladder).' }]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'Life Processes in Plants',
          summary: 'Photosynthesis, stomata, water & mineral transport via xylem, food transport via phloem, and plant respiration.',
          formulas: ['6CO₂ + 6H₂O —(Sunlight / Chlorophyll)→ C₆H₁₂O₆ + 6O₂'],
          questions: [{ id: 'c7-s-10-q1', exercise: 'Curiosity Ch 10 • Practice', question: 'Distinguish between a parasite and a saprotroph.', steps: ['Parasites feed on a living host (e.g., Cuscuta), whereas saprotrophs absorb nutrients from dead decaying matter (e.g., Mushrooms).'], answer: 'Parasites feed on living hosts; saprotrophs feed on dead decaying matter.' }],
          quiz: [{ q: 'Which gas is released during photosynthesis?', options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Methane'], correct: 2, explanation: 'Plants release oxygen during photosynthesis.' }]
        },
        {
          id: 'ch11',
          number: 11,
          title: 'Light: Shadows and Reflections',
          summary: 'Rectilinear propagation of light, shadow formation, pinhole camera, reflection in mirrors, and Newton’s colour disc.',
          formulas: ['White sunlight is made of 7 colours (VIBGYOR)'],
          questions: [{ id: 'c7-s-11-q1', exercise: 'Curiosity Ch 11 • Practice', question: 'Why does a shadow form only when an opaque object blocks light?', steps: ['Light travels in straight lines; opaque objects block light completely, creating a dark region (shadow) behind them on a screen.'], answer: 'Opaque objects block straight-line light rays, creating a dark shadow.' }],
          quiz: [{ q: 'Which image is formed by a plane mirror?', options: ['Real and inverted', 'Virtual and erect, same size', 'Magnified and inverted', 'Diminished and real'], correct: 1, explanation: 'Plane mirrors always form a virtual, erect, laterally inverted image of the same size.' }]
        },
        {
          id: 'ch12',
          number: 12,
          title: 'Earth, Moon, and the Sun',
          summary: 'Earth’s rotation (day & night), revolution & tilt (seasons), lunar phases, and solar & lunar eclipses.',
          formulas: ['Solar Eclipse: Sun – Moon – Earth | Lunar Eclipse: Sun – Earth – Moon'],
          questions: [{ id: 'c7-s-12-q1', exercise: 'Curiosity Ch 12 • Practice', question: 'What causes seasons on Earth?', steps: ['Earth’s tilted axis (23.5°) combined with its annual revolution around the Sun causes different hemispheres to receive varying sunlight through the year.'], answer: 'Earth’s tilted axis and revolution around the Sun.' }],
          quiz: [{ q: 'During a lunar eclipse, which body comes directly between the Sun and the Moon?', options: ['Mercury', 'Earth', 'Venus', 'Mars'], correct: 1, explanation: 'Earth casts its shadow on the Moon during a lunar eclipse.' }]
        }
      ]
    },
    {
      id: 'social',
      name: 'Social Science',
      book: 'NCERT Class 7 Exploring Society: India & Beyond (12 Chapters)',
      icon: '🌍',
      description: 'Complete 12 Class 7 Exploring Society chapters across geography, ancient/medieval India, culture, Constitution & markets.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Geographical Diversity of India',
          summary: 'Himalayas, Indo-Gangetic Plains, Thar Desert, Peninsular Plateau, Coastal Plains, and Islands of India.',
          formulas: ['India’s 6 major physiographic divisions'],
          questions: [{ id: 'c7-ss-1-q1', exercise: 'Exploring Society Ch 1 • Practice', question: 'Why are the Northern Plains densely populated?', steps: ['Flat fertile alluvial soil, perennial rivers (Ganga-Indus-Brahmaputra), and easy transport support intensive agriculture and cities.'], answer: 'Fertile alluvial soil, abundant water, and flat terrain.' }],
          quiz: [{ q: 'Which island group of India lies in the Arabian Sea?', options: ['Andaman and Nicobar', 'Lakshadweep', 'Sri Lanka', 'Maldives'], correct: 1, explanation: 'Lakshadweep lies in the Arabian Sea.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Understanding the Weather & Climates of India',
          summary: 'Weather elements (temperature, pressure, wind, humidity, rainfall), weather instruments, and India’s monsoon climate.',
          formulas: ['Thermometer (Temp) | Barometer (Pressure) | Rain Gauge (Rainfall)'],
          questions: [{ id: 'c7-ss-2-q1', exercise: 'Exploring Society Ch 2–3 • Practice', question: 'What is the difference between weather and climate?', steps: ['Weather is the day-to-day atmospheric condition at a place, whereas climate is the average weather pattern over 30+ years.'], answer: 'Weather is daily atmospheric state; climate is the long-term average.' }],
          quiz: [{ q: 'Which instrument measures atmospheric pressure?', options: ['Thermometer', 'Barometer', 'Anemometer', 'Hygrometer'], correct: 1, explanation: 'A barometer measures air pressure.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'New Beginnings: Cities, Empires & Age of Reorganisation',
          summary: 'Second Urbanisation (Mahajanapadas), Magadha & Mauryan Empire (Ashoka), and post-Mauryan kingdoms (Shungas, Satavahanas, Kushanas).',
          formulas: ['16 Mahajanapadas | Ashoka’s Dhamma & Rock Edicts'],
          questions: [{ id: 'c7-ss-3-q1', exercise: 'Exploring Society Ch 4–6 • Practice', question: 'Why did Magadha emerge as the most powerful Mahajanapada?', steps: ['Fertile Ganga plains, rich iron ore mines in Jharkhand, forests with elephants, and rivers for trade made Magadha strong.'], answer: 'Fertile land, iron deposits, elephants, and river trade routes.' }],
          quiz: [{ q: 'Who was the Mauryan emperor famous for spreading Dhamma after the Kalinga war?', options: ['Chandragupta', 'Bindusara', 'Ashoka', 'Kanishka'], correct: 2, explanation: 'Emperor Ashoka embraced peace and Dhamma after Kalinga.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'The Gupta Era & Cultural Heritage',
          summary: 'Gupta Empire’s golden achievements in science (Aryabhata), literature (Kalidasa), art, and India’s sacred cultural geography.',
          formulas: ['Aryabhata: Zero, decimals & Earth’s rotation | Kalidasa: Abhijnanashakuntalam'],
          questions: [{ id: 'c7-ss-4-q1', exercise: 'Exploring Society Ch 7–8 • Practice', question: 'Why is the Gupta period often noted for creativity and learning?', steps: ['Major advances in astronomy and mathematics (Aryabhata), medicine (Sushruta/Charaka traditions), Sanskrit literature (Kalidasa), and Ajanta/temple art flourished.'], answer: 'Flourishing achievements in astronomy, maths, Sanskrit literature, and art.' }],
          quiz: [{ q: 'Who wrote the Sanskrit play "Abhijnanashakuntalam"?', options: ['Aryabhata', 'Kalidasa', 'Banabhatta', 'Chanakya'], correct: 1, explanation: 'Poet Kalidasa composed Abhijnanashakuntalam.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Types of Governments & Constitution of India',
          summary: 'Monarchy, dictatorship, democracy, representative governance, and key features of the Indian Constitution.',
          formulas: ['Dr. B.R. Ambedkar: Chairman of Drafting Committee | 26 Jan 1950: Republic Day'],
          questions: [{ id: 'c7-ss-5-q1', exercise: 'Exploring Society Ch 9–10 • Practice', question: 'What makes democracy different from monarchy?', steps: ['In a democracy, citizens elect their leaders and can change them peacefully; in a monarchy, power is inherited by a king or queen.'], answer: 'Citizens elect accountable leaders in democracy, unlike hereditary rule in monarchy.' }],
          quiz: [{ q: 'When did the Constitution of India come into effect?', options: ['15 August 1947', '26 November 1949', '26 January 1950', '2 October 1950'], correct: 2, explanation: 'It came into force on 26 January 1950.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'From Barter to Money & Understanding Markets',
          summary: 'Limitations of barter system, evolution of coins/paper/digital money (UPI), and weekly, retail & wholesale markets.',
          formulas: ['Double coincidence of wants problem solved by Money', 'UPI: Instant digital payments in India'],
          questions: [{ id: 'c7-ss-6-q1', exercise: 'Exploring Society Ch 11–12 • Practice', question: 'Why was money invented to replace the barter system?', steps: ['Barter required double coincidence of wants and was hard to divide or store value; money acts as a universal medium of exchange.'], answer: 'Money solves the double coincidence of wants and stores value easily.' }],
          quiz: [{ q: 'Where do retailers usually buy goods in bulk at lower prices?', options: ['Weekly haats', 'Wholesale markets', 'Shopping malls', 'Online ads'], correct: 1, explanation: 'Retailers purchase bulk quantities from wholesale markets.' }]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      book: 'NCERT Class 7 Poorvi (5 Units • 15 Chapters)',
      icon: '📖',
      description: 'Updated NCERT Class 7 Poorvi units covering Learning Together, Wit & Humour, Dreams, Travel, and Bravehearts.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Unit 1: Learning Together (The Day the River Spoke & Three Days to See)',
          summary: 'Jahnavi’s determination to attend school ("The Day the River Spoke"), W.E. Hickson’s poem "Try Again", and Helen Keller’s "Three Days to See".',
          formulas: ['Theme: Persistence, curiosity, and valuing every sense & opportunity to learn'],
          questions: [{ id: 'c7-e-1-q1', exercise: 'Poorvi Unit 1 • Comprehension', question: 'What message does the poem "Try Again" give?', steps: ['If we fail at first, we must never give up; perseverance and patience eventually lead to success.'], answer: 'Keep trying with courage and patience until you succeed.' }],
          quiz: [{ q: 'Who wrote the essay "Three Days to See"?', options: ['Ruskin Bond', 'Helen Keller', 'R.K. Narayan', 'Sarojini Naidu'], correct: 1, explanation: 'Helen Keller wrote "Three Days to See".' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Unit 2: Wit and Humour (Dr. Dolittle & Say the Right Thing)',
          summary: 'Hugh Lofting’s "Animals, Birds, and Dr. Dolittle", "A Funny Man", and the humorous play "Say the Right Thing".',
          formulas: ['Dr. Dolittle learned animal languages from Polynesia the parrot'],
          questions: [{ id: 'c7-e-2-q1', exercise: 'Poorvi Unit 2 • Comprehension', question: 'How did Dr. Dolittle become an animal doctor?', steps: ['His parrot Polynesia taught him animal languages, enabling him to understand and cure sick animals everywhere.'], answer: 'By learning animal languages from his parrot Polynesia.' }],
          quiz: [{ q: 'Who taught Dr. Dolittle how to talk to animals?', options: ['Jip the dog', 'Polynesia the parrot', 'Gub-Gub the pig', 'Too-Too the owl'], correct: 1, explanation: 'Polynesia the parrot taught him animal languages.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Unit 3: Dreams and Discoveries (Paper Boats & Great Invention)',
          summary: 'Humorous invention story "My Brother’s Great Invention", Rabindranath Tagore’s "Paper Boats", and "North, South, East, West".',
          formulas: ['Rabindranath Tagore: "Paper Boats" (childhood imagination and hope)'],
          questions: [{ id: 'c7-e-3-q1', exercise: 'Poorvi Unit 3 • Paper Boats', question: 'Why does the child write his name and village on the paper boats?', steps: ['He hopes someone in a strange distant land will find the boats and know who floated them.'], answer: 'So someone far away might discover them and know who sent them.' }],
          quiz: [{ q: 'Who wrote the poem "Paper Boats"?', options: ['Rabindranath Tagore', 'Robert Frost', 'William Blake', 'Ruskin Bond'], correct: 0, explanation: 'Gurudev Rabindranath Tagore wrote "Paper Boats".' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Unit 4: Travel and Adventure (The Tunnel & Conquering the Summit)',
          summary: 'Ruskin Bond’s "The Tunnel", R.L. Stevenson’s "Travel", and inspiring mountaineering spirit in "Conquering the Summit".',
          formulas: ['"The Tunnel": Ruskin Bond | "Travel": Robert Louis Stevenson'],
          questions: [{ id: 'c7-e-4-q1', exercise: 'Poorvi Unit 4 • Conquering the Summit', question: 'What qualities help mountaineers conquer high peaks?', steps: ['Physical endurance, teamwork, courage in harsh weather, and strong mental determination.'], answer: 'Endurance, teamwork, courage, and determination.' }],
          quiz: [{ q: 'Who wrote the poem "Travel"?', options: ['R.L. Stevenson', 'Walter de la Mare', 'John Keats', 'W.B. Yeats'], correct: 0, explanation: 'Robert Louis Stevenson wrote "Travel".' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Unit 5: Bravehearts (Homage to Soldiers & Rani Abbakka)',
          summary: 'National War Memorial tribute "A Homage to Our Brave Soldiers", "My Dear Soldiers", and the fearless queen "Rani Abbakka" of Ullal.',
          formulas: ['Rani Abbakka: 16th-century queen of Ullal who resisted Portuguese invaders'],
          questions: [{ id: 'c7-e-5-q1', exercise: 'Poorvi Unit 5 • Rani Abbakka', question: 'Why is Rani Abbakka celebrated as one of India’s earliest freedom fighters?', steps: ['She fearlessly defended her coastal kingdom of Ullal against Portuguese forces for over four decades in the 16th century.'], answer: 'For bravely defending Ullal against Portuguese colonial forces for decades.' }],
          quiz: [{ q: 'Which coastal town did Rani Abbakka rule and defend?', options: ['Kochi', 'Ullal (near Mangaluru)', 'Diu', 'Surat'], correct: 1, explanation: 'Rani Abbakka Chowta ruled Ullal in coastal Karnataka.' }]
        }
      ]
    },
    {
      id: 'hindi',
      name: 'Hindi',
      book: 'NCERT Class 7 Malhar (मल्हार • 10 Chapters)',
      icon: '🪔',
      description: 'माँ कह एक कहानी, तीन बुद्धिमान, फूल और काँटा, पानी रे पानी, गिरिधर की कुंडलिया, वर्षा बहार व मीरा के पद।',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'माँ, कह एक कहानी एवं तीन बुद्धिमान',
          summary: 'मैथिलीशरण गुप्त की कविता "माँ, कह एक कहानी" (राहुल और यशोधरा संवाद—दया और करुणा का संदेश) व लोककथा "तीन बुद्धिमान"।',
          formulas: ['कवि: मैथिलीशरण गुप्त | संदेश: मारने वाले से बचाने वाला बड़ा होता है'],
          questions: [{ id: 'c7-h-1-q1', exercise: 'माँ, कह एक कहानी • प्रश्न 1', question: 'राहुल ने अपने पिता सिद्धार्थ (गौतम बुद्ध) का पक्ष क्यों लिया?', steps: ['क्योंकि घायल हंस की रक्षा सिद्धार्थ ने की थी, और न्याय के अनुसार रक्षक का अधिकार भक्षक से बड़ा होता है।'], answer: 'क्योंकि मारने वाले की अपेक्षा बचाने वाले का अधिकार अधिक होता है।' }],
          quiz: [{ q: '"माँ, कह एक कहानी" कविता के रचयिता कौन हैं?', options: ['तुलसीदास', 'मैथिलीशरण गुप्त', 'हरिऔध', 'सियारामशरण गुप्त'], correct: 1, explanation: 'यह प्रसिद्ध कविता राष्ट्रकवि मैथिलीशरण गुप्त की है।' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'फूल और काँटा एवं पानी रे पानी',
          summary: 'अयोध्यासिंह उपाध्याय "हरिऔध" की कविता (स्वभाव और गुणों से बड़प्पन) व अनुपम मिश्र का जल-संरक्षण निबंध "पानी रे पानी"।',
          formulas: ['फूल और काँटा: "हरिऔध" | पानी रे पानी: अनुपम मिश्र (जल संरक्षण)'],
          questions: [{ id: 'c7-h-2-q1', exercise: 'पानी रे पानी • प्रश्न 1', question: 'लेखक ने पानी की समस्या को हल करने के लिए क्या उपाय सुझाए हैं?', steps: ['बरसात के पानी को व्यर्थ न बहाकर तालाबों, कुओं और भू-जल में सहेजना तथा अनावश्यक बर्बादी रोकना।'], answer: 'वर्षा जल का संचयन, पारंपरिक तालाबों का संरक्षण और पानी का सदुपयोग।' }],
          quiz: [{ q: 'एक ही पौधे पर जन्म लेने के बावजूद फूल और काँटे में क्या अंतर है?', options: ['रंग का', 'स्वभाव और व्यवहार का', 'मिट्टी का', 'हवा का'], correct: 1, explanation: 'फूल सबको सुख व सुगंध देता है जबकि काँटा चुभता है—अंतर उनके स्वभाव का है।' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'नहीं होना बीमार, गिरिधर की कुंडलिया व वर्षा बहार',
          summary: 'स्वास्थ्य व स्वच्छता का महत्व, गिरिधर कविराय की नीतिपरक कुंडलियाँ, तथा श्रीधर पाठक की प्रकृति कविता "वर्षा बहार"।',
          formulas: ['कुंडलिया छंद: दोहा + रोला के मेल से बनता है (गिरिधर कविराय)'],
          questions: [{ id: 'c7-h-3-q1', exercise: 'गिरिधर की कुंडलिया • प्रश्न 1', question: 'कवि ने बिना विचारे काम न करने की सीख क्यों दी है?', steps: ['बिना सोचे-समझे किया गया काम बाद में पछतावे, हँसी और हानि का कारण बनता है।'], answer: 'क्योंकि बिना सोचे काम करने से कार्य बिगड़ता है और बाद में पछताना पड़ता है।' }],
          quiz: [{ q: '"वर्षा बहार" कविता के कवि कौन हैं?', options: ['श्रीधर पाठक', 'मीराबाई', 'सूरदास', 'मैथिलीशरण गुप्त'], correct: 0, explanation: 'श्रीधर पाठक ने "वर्षा बहार" की रचना की।' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'बिरजू महाराज से साक्षात्कार, चिड़िया व मीरा के पद',
          summary: 'कथक सम्राट बिरजू महाराज के जीवन-अनुभव, सियारामशरण गुप्त की "चिड़िया", और मीराबाई के भक्ति पद।',
          formulas: ['पंडित बिरजू महाराज: विश्वप्रसिद्ध कथक नर्तक | मीराबाई: कृष्ण-भक्ति पद'],
          questions: [{ id: 'c7-h-4-q1', exercise: 'मीरा के पद • प्रश्न 1', question: 'मीराबाई ने श्रीकृष्ण की भक्ति किस रूप में की है?', steps: ['मीराबाई ने श्रीकृष्ण को अपना आराध्य, रक्षक और सर्वस्व मानकर अनन्य प्रेम व समर्पण भाव से उनकी भक्ति की।'], answer: 'अनन्य प्रेम, समर्पण और दास्य-माधुर्य भाव से।' }],
          quiz: [{ q: 'पंडित बिरजू महाराज किस शास्त्रीय नृत्य से जुड़े थे?', options: ['भरतनाट्यम', 'कथक', 'कथकली', 'ओडिसी'], correct: 1, explanation: 'वे लखनऊ घराने के महान कथक नर्तक थे।' }]
        }
      ]
    }
  ]
};
