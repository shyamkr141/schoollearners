import { class10MathsPart1 } from './class10-maths-p1.js';
import { class10MathsPart2 } from './class10-maths-p2.js';
import { class10MathsPart3 } from './class10-maths-p3.js';

export const class10Data = {
  id: '10',
  name: 'Class 10',
  tagline: 'Board Exam ready NCERT solutions across Maths, Science, Social Science, English & Hindi',
  accent: '#dc2626',
  soft: '#fee2e2',
  subjects: [
    {
      id: 'maths',
      name: 'Mathematics',
      book: 'NCERT Class 10 Mathematics (14 Chapters)',
      icon: '📐',
      description: 'Complete 14 rationalized NCERT chapters with all exercises and textbook-style step-by-step solutions.',
      chapters: [...class10MathsPart1, ...class10MathsPart2, ...class10MathsPart3]
    },
    {
      id: 'science',
      name: 'Science',
      book: 'NCERT Class 10 Science (13 Chapters)',
      icon: '🔬',
      description: 'Complete 13 rationalized chapters covering Chemistry, Biology, Physics, and Our Environment.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Chemical Reactions and Equations',
          summary: 'Balancing chemical equations, combination, decomposition, displacement, double displacement, redox reactions, corrosion, and rancidity.',
          formulas: ['Law of Conservation of Mass: Atoms on LHS = Atoms on RHS', '3Fe + 4H₂O → Fe₃O₄ + 4H₂'],
          questions: [
            {
              id: 'c10-s-1-q1',
              exercise: 'NCERT Intext • Q1',
              question: 'Why should a magnesium ribbon be cleaned before burning in air?',
              steps: [
                'Magnesium reacts slowly with oxygen to form a layer of basic magnesium oxide on its surface.',
                'Cleaning with sandpaper removes this oxide layer so it burns cleanly in air.'
              ],
              answer: 'To remove the protective magnesium oxide layer on its surface.'
            }
          ],
          quiz: [{ q: 'Heating FeSO₄ crystals produces Fe₂O₃, SO₂, and SO₃. This reaction is:', options: ['Combination', 'Thermal Decomposition', 'Displacement', 'Neutralisation'], correct: 1, explanation: 'One reactant breaks into three products upon heating.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Acids, Bases and Salts',
          summary: 'Chemical properties of acids & bases, pH scale, universal indicator, and preparation/uses of NaOH, bleaching powder, baking soda, washing soda, and Plaster of Paris.',
          formulas: ['pH < 7: Acidic | pH = 7: Neutral | pH > 7: Basic', 'Plaster of Paris: CaSO₄·½H₂O'],
          questions: [
            {
              id: 'c10-s-2-q1',
              exercise: 'NCERT Exercise • Q11',
              question: 'Why does dry HCl gas not change the colour of dry litmus paper?',
              steps: [
                'Acids show acidic properties only when they dissociate into H⁺ (or H₃O⁺) ions in the presence of water.',
                'Dry HCl gas has no water to produce H⁺ ions, so dry litmus does not change colour.'
              ],
              answer: 'Dry HCl gas does not release H⁺ ions in the absence of water.'
            }
          ],
          quiz: [{ q: 'What is the chemical formula of Baking Soda?', options: ['Na₂CO₃', 'NaHCO₃', 'CaOCl₂', 'NaOH'], correct: 1, explanation: 'Baking soda is sodium hydrogencarbonate (NaHCO₃).' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Metals and Non-metals',
          summary: 'Physical & chemical properties of metals and non-metals, reactivity series, ionic bonding, metallurgy, and prevention of corrosion.',
          formulas: ['Amphoteric oxides react with both acids & bases (Al₂O₃, ZnO)', 'Thermit reaction: Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + Heat'],
          questions: [
            {
              id: 'c10-s-3-q1',
              exercise: 'NCERT Intext • Q2',
              question: 'Why is sodium kept immersed in kerosene oil?',
              steps: [
                'Sodium is an alkali metal that reacts vigorously with oxygen and moisture in air and can catch fire.',
                'Kerosene prevents contact with air and moisture.'
              ],
              answer: 'Because sodium is highly reactive and catches fire on exposure to air and moisture.'
            }
          ],
          quiz: [{ q: 'Which metal is liquid at room temperature?', options: ['Sodium', 'Mercury', 'Iron', 'Aluminium'], correct: 1, explanation: 'Mercury is the only metal that is liquid at room temperature.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Carbon and its Compounds',
          summary: 'Covalent bonding, versatile nature of carbon, homologous series, nomenclature, ethanol, ethanoic acid, and soaps/detergents.',
          formulas: ['Alkanes: CₙH₂ₙ₊₂ | Alkenes: CₙH₂ₙ | Alkynes: CₙH₂ₙ₋₂', 'Esterification: CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O'],
          questions: [
            {
              id: 'c10-s-4-q1',
              exercise: 'NCERT Intext • Q2',
              question: 'What are the two properties of carbon which lead to the huge number of carbon compounds we see around us?',
              steps: [
                '1. Catenation: Carbon can form strong covalent bonds with other carbon atoms to create long chains, branches, and rings.',
                '2. Tetravalency: Carbon has valency 4, allowing it to bond with four other atoms (C, H, O, N, S, halogens).'
              ],
              answer: 'Catenation and Tetravalency.'
            }
          ],
          quiz: [{ q: 'Which functional group is present in ethanoic acid?', options: ['−OH', '−CHO', '−COOH', '−CO−'], correct: 2, explanation: 'Ethanoic acid contains the carboxylic acid group (−COOH).' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Life Processes',
          summary: 'Nutrition, respiration, human heart & double circulation, transportation in plants (xylem & phloem), and excretion via nephrons.',
          formulas: ['Aerobic: Glucose → CO₂ + H₂O + Energy (38 ATP)', 'Normal Blood Pressure: 120/80 mm Hg'],
          questions: [
            {
              id: 'c10-s-5-q1',
              exercise: 'NCERT Exercise • Q11',
              question: 'Describe double circulation of blood in human beings. Why is it necessary?',
              steps: [
                'Blood passes through the heart twice per complete body cycle (pulmonary + systemic circulation).',
                'This separates oxygenated and deoxygenated blood, providing efficient oxygen delivery for warm-blooded humans.'
              ],
              answer: 'Double circulation separates oxygenated and deoxygenated blood for high energy efficiency.'
            }
          ],
          quiz: [{ q: 'Basic filtration unit of the kidney is:', options: ['Neuron', 'Nephron', 'Alveolus', 'Villus'], correct: 1, explanation: 'Nephrons filter urea and excess water from blood.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Control and Coordination',
          summary: 'Neurons, reflex arc, human brain parts, plant movements & phytohormones, and endocrine glands & hormones.',
          formulas: ['Auxin: Cell elongation | Gibberellins: Stem growth | Abscisic acid: Growth inhibitor', 'Insulin regulates blood sugar level'],
          questions: [
            {
              id: 'c10-s-6-q1',
              exercise: 'NCERT Intext • Q1',
              question: 'What is the difference between a reflex action and walking?',
              steps: [
                'Reflex action is an automatic, rapid, involuntary response controlled by the spinal cord (e.g., pulling hand away from a hot object).',
                'Walking is a voluntary action controlled consciously by the brain (cerebellum and motor cortex).'
              ],
              answer: 'Reflex action is involuntary and spinal-cord driven, whereas walking is voluntary and brain-controlled.'
            }
          ],
          quiz: [{ q: 'Which part of the brain maintains posture and balance?', options: ['Medulla', 'Cerebellum', 'Pons', 'Hypothalamus'], correct: 1, explanation: 'The cerebellum in the hindbrain coordinates posture, balance, and precision of voluntary actions.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'How do Organisms Reproduce?',
          summary: 'Asexual reproduction (fission, budding, spore formation, vegetative propagation), sexual reproduction in flowering plants, and human reproductive health.',
          formulas: ['Binary fission: Amoeba | Multiple fission: Plasmodium | Budding: Hydra & Yeast'],
          questions: [
            {
              id: 'c10-s-7-q1',
              exercise: 'NCERT Intext • Q1',
              question: 'What is the importance of DNA copying in reproduction?',
              steps: [
                'DNA carries genetic information needed to build body designs and traits.',
                'Copying DNA ensures offspring inherit the basic body design of the parent species while introducing slight variations useful for evolution.'
              ],
              answer: 'DNA copying transmits hereditary traits to offspring and introduces variations.'
            }
          ],
          quiz: [{ q: 'Where does fertilisation normally occur in human females?', options: ['Ovary', 'Uterus', 'Oviduct (Fallopian tube)', 'Cervix'], correct: 2, explanation: 'The egg is fertilised by a sperm in the oviduct (fallopian tube).' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'Heredity',
          summary: 'Mendel’s laws of inheritance, monohybrid and dihybrid crosses, dominant vs recessive traits, and sex determination in humans.',
          formulas: ['Monohybrid Phenotypic Ratio = 3:1 | Genotypic Ratio = 1:2:1', 'Dihybrid Ratio = 9:3:3:1', 'Human Sex Chromosomes: XX (Female), XY (Male)'],
          questions: [
            {
              id: 'c10-s-8-q1',
              exercise: 'NCERT Exercise • Q1',
              question: 'A Mendelian experiment consisted of breeding tall pea plants bearing violet flowers with short pea plants bearing white flowers. All progeny had violet flowers, but almost half were short. Suggest the genetic make-up of the tall parent.',
              steps: [
                'All progeny had violet flowers ⇒ tall parent is homozygous dominant for flower colour (WW).',
                'Half of the progeny were short (tt) ⇒ tall parent must carry a recessive allele (Tt).',
                'Therefore, the genotype of the tall parent is TtWW.'
              ],
              answer: 'TtWW'
            }
          ],
          quiz: [{ q: 'Who determines the biological sex of a human child?', options: ['Mother’s X chromosome', 'Father’s X or Y chromosome', 'Both equally', 'Environmental temperature'], correct: 1, explanation: 'The mother always contributes X; the father contributes either X (girl) or Y (boy).' }]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'Light – Reflection and Refraction',
          summary: 'Spherical mirrors (concave & convex), mirror formula, magnification, refraction, Snell’s law, spherical lenses, and power of a lens.',
          formulas: [
            'Mirror Formula: 1/f = 1/v + 1/u',
            'Lens Formula: 1/f = 1/v − 1/u',
            'Power of lens P = 1/f (in metres), SI unit: Dioptre (D)'
          ],
          questions: [
            {
              id: 'c10-s-9-q1',
              exercise: 'NCERT Intext • Q2',
              question: 'The radius of curvature of a spherical mirror is 20 cm. What is its focal length?',
              steps: [
                'Focal length f = R / 2.',
                'f = 20 cm / 2 = 10 cm.'
              ],
              answer: '10 cm'
            }
          ],
          quiz: [{ q: 'Which mirror is used as a rear-view mirror in vehicles?', options: ['Concave mirror', 'Plane mirror', 'Convex mirror', 'Parabolic mirror'], correct: 2, explanation: 'A convex mirror gives an erect, diminished image with a wide field of view.' }]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'The Human Eye and the Colourful World',
          summary: 'Structure & power of accommodation of the human eye, myopia, hypermetropia, presbyopia, prism dispersion, atmospheric refraction, and scattering of light.',
          formulas: ['Near point of normal eye = 25 cm | Far point = Infinity', 'Myopia corrected by Concave lens | Hypermetropia corrected by Convex lens'],
          questions: [
            {
              id: 'c10-s-10-q1',
              exercise: 'NCERT Exercise • Q12',
              question: 'Why does the sky appear dark instead of blue to an astronaut?',
              steps: [
                'In space, there is no atmosphere containing air molecules or dust particles.',
                'Without an atmosphere, sunlight is not scattered, so the sky appears dark/black to an astronaut.'
              ],
              answer: 'Because there is no atmosphere in space to scatter sunlight.'
            }
          ],
          quiz: [{ q: 'Twinkling of stars is caused by:', options: ['Dispersion', 'Atmospheric refraction', 'Total internal reflection', 'Scattering'], correct: 1, explanation: 'Continuously changing refractive index of Earth’s atmosphere bends starlight.' }]
        },
        {
          id: 'ch11',
          number: 11,
          title: 'Electricity',
          summary: 'Current, voltage, Ohm’s Law, resistance & resistivity, series & parallel circuits, Joule’s law of heating, and electric power.',
          formulas: [
            'Ohm’s Law: V = I × R',
            'Series: Rₛ = R₁ + R₂ + ... | Parallel: 1/Rₚ = 1/R₁ + 1/R₂ + ...',
            'Power P = VI = I²R = V²/R | 1 kWh = 3.6 × 10⁶ J'
          ],
          questions: [
            {
              id: 'c10-s-11-q1',
              exercise: 'NCERT Intext • Q2',
              question: 'How much work is done in moving a charge of 2 C across two points having a potential difference of 12 V?',
              steps: ['W = V × Q = 12 V × 2 C = 24 J.'],
              answer: '24 Joules (24 J)'
            }
          ],
          quiz: [{ q: 'Commercial unit of electrical energy is:', options: ['Watt', 'Joule', 'Kilowatt-hour (kWh)', 'Ampere'], correct: 2, explanation: '1 commercial unit = 1 kWh = 3.6 × 10⁶ J.' }]
        },
        {
          id: 'ch12',
          number: 12,
          title: 'Magnetic Effects of Electric Current',
          summary: 'Magnetic field lines, Right-Hand Thumb Rule, solenoid, Fleming’s Left-Hand Rule, and domestic electric circuits (live, neutral, earth wire, fuse).',
          formulas: ['Right-Hand Thumb Rule gives magnetic field direction around a straight conductor', 'Domestic AC supply in India: 220 V, 50 Hz'],
          questions: [
            {
              id: 'c10-s-12-q1',
              exercise: 'NCERT Intext • Q1',
              question: 'Why don’t two magnetic field lines intersect each other?',
              steps: [
                'At any point, a compass needle points in the direction of the magnetic field.',
                'If two field lines intersected, the compass needle would have to point in two directions at once, which is impossible.'
              ],
              answer: 'Because if they intersected, there would be two directions of magnetic field at one point, which is impossible.'
            }
          ],
          quiz: [{ q: 'Safety device used to protect circuits from overloading and short-circuiting is:', options: ['Voltmeter', 'Electric fuse', 'Rheostat', 'Galvanometer'], correct: 1, explanation: 'A fuse wire melts and breaks the circuit when excessive current flows.' }]
        },
        {
          id: 'ch13',
          number: 13,
          title: 'Our Environment',
          summary: 'Ecosystem components, food chains & food webs, 10% energy transfer law, biological magnification, ozone layer depletion, and waste management.',
          formulas: ['10% Law (Lindeman): Only 10% of energy passes to the next trophic level', 'CFCs deplete stratospheric ozone (O₃)'],
          questions: [
            {
              id: 'c10-s-13-q1',
              exercise: 'NCERT Exercise • Q7',
              question: 'What is biological magnification? Will the levels of this magnification be different at different levels of the ecosystem?',
              steps: [
                'Non-biodegradable toxic chemicals (like pesticides/DDT) enter the food chain from soil/water and accumulate progressively at each higher trophic level.',
                'Yes, concentration increases at each successive level and is highest in top consumers like humans.'
              ],
              answer: 'Progressive increase in concentration of non-biodegradable toxins up a food chain; yes, it is highest at top trophic levels.'
            }
          ],
          quiz: [{ q: 'If producers have 10,000 J of energy, how much reaches the secondary consumer (3rd trophic level)?', options: ['1000 J', '100 J', '10 J', '1 J'], correct: 1, explanation: 'Producer (10,000 J) → Primary consumer (1,000 J) → Secondary consumer (100 J).' }]
        }
      ]
    },
    {
      id: 'history',
      name: 'History',
      book: 'India and the Contemporary World - II (5 Chapters)',
      icon: '🏛️',
      description: 'NCERT Class 10 History: Nationalism in Europe, Nationalism in India, Global World, Industrialisation & Print Culture.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The Rise of Nationalism in Europe',
          summary: 'Napoleonic Code (1804), Treaty of Vienna (1815), Mazzini, and Unification of Germany & Italy.',
          formulas: ['1804: Civil Code (Napoleonic Code)', '1871: Unification of Germany under Bismarck'],
          questions: [{ id: 'c10-his-1-q1', exercise: 'NCERT Exercise • Q1(a)', question: 'Write a note on Giuseppe Mazzini.', steps: ['Born in Genoa (1805), Mazzini founded Young Italy and Young Europe to fight for a unified Italian republic.'], answer: 'Italian revolutionary who founded Young Italy and Young Europe.' }],
          quiz: [{ q: 'Who hosted the Congress of Vienna (1815)?', options: ['Bismarck', 'Duke Metternich', 'Mazzini', 'Garibaldi'], correct: 1, explanation: 'Austrian Chancellor Duke Metternich hosted the Congress of Vienna.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Nationalism in India',
          summary: 'First World War impact, Satyagraha, Rowlatt Act, Jallianwala Bagh, Non-Cooperation Movement, and Civil Disobedience (Dandi March).',
          formulas: ['1919: Rowlatt Act & Jallianwala Bagh', '12 March 1930: Dandi Salt March started'],
          questions: [{ id: 'c10-his-2-q1', exercise: 'NCERT Exercise • Q1(b)', question: 'Why were Indians outraged by the Rowlatt Act?', steps: ['It gave the British government enormous powers to repress political activities and detain political prisoners without trial for two years.'], answer: 'Because it allowed detention of political prisoners without trial for up to two years.' }],
          quiz: [{ q: 'In which year was the Non-Cooperation Movement launched?', options: ['1915', '1920–21', '1930', '1942'], correct: 1, explanation: 'Adopted at the Nagpur Congress session (Dec 1920) and launched in Jan 1921.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'The Making of a Global World',
          summary: 'Pre-modern Silk Routes, global exchange of food & disease, and interconnected trade.',
          formulas: ['Silk Routes connected Asia with Europe and Northern Africa'],
          questions: [{ id: 'c10-his-3-q1', exercise: 'NCERT Exercise • Q1', question: 'Give two examples of different types of global exchanges which took place before the 17th century.', steps: ['1. Asian silk, spices, and textiles traded via Silk Routes for European gold and silver.', '2. Food crops like potatoes, tomatoes, and maize spread from the Americas to Europe and Asia.'], answer: 'Silk/spices traded for precious metals, and American crops spread across Asia & Europe.' }],
          quiz: [{ q: 'Which routes linked Asia with Europe and North Africa before modern times?', options: ['Spice Canal', 'Silk Routes', 'Grand Trunk Road', 'Cape Route'], correct: 1, explanation: 'The Silk Routes carried silk, spices, pottery, and cultural exchange.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'The Age of Industrialisation',
          summary: 'Proto-industrialisation, coming up of factories, hand labour vs steam power, weavers in India, and advertisements.',
          formulas: ['Proto-industrialisation: Production for international market before factories', 'Spinning Jenny invented by James Hargreaves (1764)'],
          questions: [{ id: 'c10-his-4-q1', exercise: 'NCERT Exercise • Q1(b)', question: 'Why did some industrialists in nineteenth-century Europe prefer hand labour over machines?', steps: ['Human labour was plentiful and cheap, seasonal demand varied, and intricate designs could only be produced by skilled hands.'], answer: 'Cheap abundant labour, seasonal demand, and intricate handcrafted designs.' }],
          quiz: [{ q: 'Who invented the Spinning Jenny?', options: ['James Watt', 'James Hargreaves', 'Richard Arkwright', 'Matthew Boulton'], correct: 1, explanation: 'James Hargreaves devised the Spinning Jenny in 1764.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Print Culture and the Modern World',
          summary: 'Print in China & Japan, Gutenberg’s printing press, Print Revolution, and rise of print & reform in India.',
          formulas: ['Johann Gutenberg developed the movable-type printing press in 1430s', 'Vernacular Press Act passed in 1878'],
          questions: [{ id: 'c10-his-5-q1', exercise: 'NCERT Exercise • Q1(a)', question: 'Why did Martin Luther welcome print and speak out in praise of it?', steps: ['Luther’s Ninety-Five Theses were reproduced rapidly and read widely, triggering the Protestant Reformation.'], answer: 'Print spread his reform ideas rapidly across Europe, leading him to call printing "the ultimate gift of God".' }],
          quiz: [{ q: 'Who wrote "Gulamgiri" in 1871 against caste injustice?', options: ['Raja Rammohun Roy', 'Jyotiba Phule', 'B.R. Ambedkar', 'Bal Gangadhar Tilak'], correct: 1, explanation: 'Jyotiba Phule wrote Gulamgiri.' }]
        }
      ]
    },
    {
      id: 'geography',
      name: 'Geography',
      book: 'Contemporary India - II (7 Chapters)',
      icon: '🌍',
      description: 'NCERT Class 10 Geography: Resources, Forests, Water, Agriculture, Minerals, Manufacturing & Lifelines.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Resources and Development',
          summary: 'Classification of resources, sustainable development, Agenda 21, land degradation, and major soil types of India.',
          formulas: ['Alluvial soil: Most widespread & fertile | Black (Regur) soil: Ideal for cotton'],
          questions: [{ id: 'c10-geo-1-q1', exercise: 'NCERT Exercise • Q2(i)', question: 'Name three states having black soil and the crop which is mainly grown in it.', steps: ['States: Maharashtra, Madhya Pradesh, and Gujarat.', 'Main crop grown: Cotton.'], answer: 'Maharashtra, Madhya Pradesh, Gujarat; Cotton.' }],
          quiz: [{ q: 'Which soil is also known as Regur soil?', options: ['Alluvial', 'Laterite', 'Black soil', 'Red soil'], correct: 2, explanation: 'Black cotton soil is locally called Regur soil.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Forest and Wildlife Resources',
          summary: 'Conservation of biodiversity, Project Tiger (1973), Reserved/Protected/Unclassed forests, and community conservation.',
          formulas: ['Project Tiger launched in 1973', 'Indian Wildlife (Protection) Act enacted in 1972'],
          questions: [{ id: 'c10-geo-2-q1', exercise: 'NCERT Exercise • Q5', question: 'Describe how communities have conserved and protected forests and wildlife in India.', steps: ['Villagers in Sariska fought mining using the Wildlife Protection Act, while Chipko Movement and sacred groves protected trees.'], answer: 'Through sacred groves, Chipko Movement, Joint Forest Management, and community resistance against mining.' }],
          quiz: [{ q: 'In which year was the Indian Wildlife (Protection) Act implemented?', options: ['1952', '1972', '1986', '1992'], correct: 1, explanation: 'The Wildlife (Protection) Act was enacted in 1972.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Water Resources',
          summary: 'Water scarcity causes, multi-purpose river valley projects (Bhakra Nangal, Hirakud), and traditional rainwater harvesting.',
          formulas: ['Tankas (Rajasthan), Bamboo Drip Irrigation (Meghalaya), Rooftop Rainwater Harvesting (mandatory in Tamil Nadu)'],
          questions: [{ id: 'c10-geo-3-q1', exercise: 'NCERT Exercise • Q2(ii)', question: 'Compare the advantages and disadvantages of multi-purpose river projects.', steps: ['Advantages: Irrigation, hydroelectricity, flood control, and water supply.', 'Disadvantages: Displacement of local communities, submergence of forests, and ecological disruption.'], answer: 'Benefits include irrigation & power; drawbacks include displacement and ecological loss.' }],
          quiz: [{ q: 'Which Indian state first made rooftop rainwater harvesting compulsory for all houses?', options: ['Rajasthan', 'Tamil Nadu', 'Kerala', 'Gujarat'], correct: 1, explanation: 'Tamil Nadu made rooftop rainwater harvesting mandatory statewide.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Agriculture',
          summary: 'Primitive, intensive & commercial farming; Kharif, Rabi & Zaid seasons; major food & cash crops; and Bhoodan-Gramdan.',
          formulas: ['Kharif (monsoon): Rice, Maize, Cotton | Rabi (winter): Wheat, Mustard, Gram'],
          questions: [{ id: 'c10-geo-4-q1', exercise: 'NCERT Exercise • Q2(i)', question: 'Name one important beverage crop and specify the geographical conditions required for its growth.', steps: ['Tea requires warm, moist, frost-free climate, frequent evenly distributed showers, and deep well-drained fertile soil.'], answer: 'Tea; needs warm frost-free climate, well-drained slopes, and frequent showers.' }],
          quiz: [{ q: 'Which crop is a Kharif crop in India?', options: ['Wheat', 'Gram', 'Paddy (Rice)', 'Mustard'], correct: 2, explanation: 'Paddy (rice) is sown with the onset of monsoon as a Kharif crop.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Minerals and Energy Resources',
          summary: 'Mode of occurrence of minerals, iron ore, manganese, bauxite, mica, coal, petroleum, and non-conventional renewable energy.',
          formulas: ['Solar, Wind, Tidal, Biogas = Non-conventional renewable energy', 'Bauxite is the chief ore of Aluminium'],
          questions: [{ id: 'c10-geo-5-q1', exercise: 'NCERT Exercise • Q3(i)', question: 'Why do we need to conserve mineral resources?', steps: ['Minerals take millions of years to form and are finite, non-renewable resources; rapid extraction increases cost and lowers ore grade.'], answer: 'Minerals are finite and non-renewable, requiring sustainable conservation.' }],
          quiz: [{ q: 'Which mineral is extracted from Bauxite ore?', options: ['Iron', 'Copper', 'Aluminium', 'Mica'], correct: 2, explanation: 'Bauxite is the chief ore of Aluminium.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Manufacturing Industries',
          summary: 'Importance of manufacturing, classification of industries (agro, mineral, basic, consumer), industrial pollution & control.',
          formulas: ['Manufacturing is the backbone of economic development', 'NTPC ISO-14001 environmental management practices'],
          questions: [{ id: 'c10-geo-6-q1', exercise: 'NCERT Exercise • Q2(ii)', question: 'Why is iron and steel industry called a basic industry?', steps: ['All other heavy, medium, and light industries depend on iron and steel for their machinery, tools, and construction materials.'], answer: 'Because all other industries depend on it for machinery and raw materials.' }],
          quiz: [{ q: 'Which city is known as the electronic capital of India?', options: ['Pune', 'Bengaluru', 'Hyderabad', 'Chennai'], correct: 1, explanation: 'Bengaluru is widely recognised as India’s electronic capital.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Lifelines of National Economy',
          summary: 'Roadways (Golden Quadrilateral), Railways, Pipelines, Waterways, Airways, Communication, and International Trade & Tourism.',
          formulas: ['Golden Quadrilateral links Delhi, Kolkata, Chennai, and Mumbai', 'National Waterway 1: Ganga (Prayagraj to Haldia)'],
          questions: [{ id: 'c10-geo-7-q1', exercise: 'NCERT Exercise • Q2(i)', question: 'State any three merits of roadways over railways.', steps: ['1. Lower construction cost. 2. Can traverse dissected and hilly terrain easily. 3. Provides door-to-door service with lower loading cost.'], answer: 'Lower construction cost, ability to reach hilly terrain, and door-to-door service.' }],
          quiz: [{ q: 'Which port is the deepest land-locked and well-protected port on the east coast of India?', options: ['Chennai', 'Paradwip', 'Visakhapatnam', 'Haldia'], correct: 2, explanation: 'Visakhapatnam is a deep, land-locked port.' }]
        }
      ]
    },
    {
      id: 'civics',
      name: 'Civics',
      book: 'Democratic Politics - II (5 Chapters)',
      icon: '⚖️',
      description: 'NCERT Class 10 Political Science (Civics): Power-sharing, Federalism, Gender-Religion-Caste, Parties & Outcomes.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Power-sharing',
          summary: 'Belgium vs Sri Lanka case studies, prudential & moral reasons for power-sharing, and horizontal/vertical forms.',
          formulas: ['Horizontal: Legislature, Executive, Judiciary | Vertical: Union, State, Local'],
          questions: [{ id: 'c10-civ-1-q1', exercise: 'NCERT Exercise • Q2', question: 'State one prudential reason and one moral reason for power-sharing.', steps: ['Prudential: Reduces social conflict and keeps political stability.', 'Moral: Power-sharing is the true spirit of democracy where citizens are consulted.'], answer: 'Prudential: Prevents conflict; Moral: Core spirit of democracy.' }],
          quiz: [{ q: 'Power shared among Legislature, Executive, and Judiciary is called:', options: ['Vertical', 'Horizontal', 'Federal', 'Coalition'], correct: 1, explanation: 'All three organs sit at the same level, forming horizontal checks and balances.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Federalism',
          summary: 'Key features of federalism, Union/State/Concurrent lists, linguistic states, language policy, and 1992 Panchayati Raj decentralisation.',
          formulas: ['3 Constitutional Lists: Union List, State List, Concurrent List', '1992 Amendment: 33% seats reserved for women in local bodies'],
          questions: [{ id: 'c10-civ-2-q1', exercise: 'NCERT Exercise • Q4', question: 'What is the main difference between a federal form of government and a unitary one?', steps: ['In a federal system, power is constitutionally divided between central and state governments; in a unitary system, either there is only one level or sub-units are subordinate to the centre.'], answer: 'Federalism divides power constitutionally across tiers; unitary systems centralise authority.' }],
          quiz: [{ q: 'Education and Forests belong to which list in the Indian Constitution?', options: ['Union List', 'State List', 'Concurrent List', 'Residuary'], correct: 2, explanation: 'Both Union and State governments can legislate on Concurrent List subjects.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Gender, Religion and Caste',
          summary: 'Public-private division & women’s political representation, communalism vs secularism, and caste in politics.',
          formulas: ['India is a secular state with no official religion', 'Nari Shakti Vandan Adhiniyam (Women’s Reservation Act 2023): 33% seats in Lok Sabha & State Assemblies'],
          questions: [{ id: 'c10-civ-3-q1', exercise: 'NCERT Exercise • Q4', question: 'Mention any two constitutional provisions that make India a secular state.', steps: ['1. India has no official state religion.', '2. Every citizen has the Fundamental Right to profess, practice, and propagate any religion, and the Constitution prohibits religious discrimination.'], answer: 'No official religion, freedom to practice any faith, and prohibition of religious discrimination.' }],
          quiz: [{ q: 'Which of the following reflects a secular state?', options: ['One official religion', 'Equal respect & freedom for all religions', 'Ban on all festivals', 'Religious tax'], correct: 1, explanation: 'Secularism guarantees equal freedom and no official state religion.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Political Parties',
          summary: 'Functions & necessity of political parties, party systems, National vs State parties, challenges, and party reforms.',
          formulas: ['3 Components of a party: Leaders, Active Members, Followers'],
          questions: [{ id: 'c10-civ-4-q1', exercise: 'NCERT Exercise • Q1', question: 'State the various functions political parties perform in a democracy.', steps: ['Contest elections, put forward policies & programmes, make laws, form and run governments, and play the role of opposition.'], answer: 'Contesting elections, forming government/opposition, law-making, and shaping public opinion.' }],
          quiz: [{ q: 'Who grants recognition to National and State political parties in India?', options: ['Parliament', 'Supreme Court', 'Election Commission of India', 'President'], correct: 2, explanation: 'The Election Commission of India registers and recognises parties.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Outcomes of Democracy',
          summary: 'Accountable, responsive, and legitimate government; economic growth, inequality, and dignity & freedom of citizens.',
          formulas: ['Democracy ensures political equality (one person, one vote, one value)'],
          questions: [{ id: 'c10-civ-5-q1', exercise: 'NCERT Exercise • Q1', question: 'How does democracy produce an accountable, responsive and legitimate government?', steps: ['Citizens choose rulers via regular free elections and hold them accountable through legislatures, media, and RTI.'], answer: 'Through regular elections, public debate, and constitutional accountability.' }],
          quiz: [{ q: 'Which feature makes democracy a legitimate government?', options: ['Fastest decisions', 'People’s own elected government', 'Zero poverty', 'Single-party rule'], correct: 1, explanation: 'Democracy is people’s own government chosen through universal suffrage.' }]
        }
      ]
    },
    {
      id: 'economics',
      name: 'Economics',
      book: 'Understanding Economic Development (5 Chapters)',
      icon: '💹',
      description: 'NCERT Class 10 Economics: Development, Sectors of Economy, Money & Credit, Globalisation & Consumer Rights.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Development',
          summary: 'Different people, different developmental goals; per capita income (World Bank) vs Human Development Index (UNDP); sustainability.',
          formulas: ['Per Capita Income = Total National Income / Total Population', 'HDI indicators: Health (Life expectancy), Education, Per Capita Income'],
          questions: [{ id: 'c10-eco-1-q1', exercise: 'NCERT Exercise • Q4', question: 'What is the main criterion used by the World Bank in classifying countries? What are its limitations?', steps: ['World Bank uses Per Capita Income.', 'Limitation: It hides income inequality and ignores health, literacy, and environmental quality.'], answer: 'Per Capita Income; ignores income distribution, health, and education.' }],
          quiz: [{ q: 'Which organisation publishes the Human Development Report (HDI)?', options: ['World Bank', 'UNDP', 'IMF', 'WTO'], correct: 1, explanation: 'United Nations Development Programme (UNDP) publishes HDI.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Sectors of the Indian Economy',
          summary: 'Primary, Secondary & Tertiary sectors; GDP; disguised unemployment; MGNREGA 2005; organised vs unorganised; public vs private sectors.',
          formulas: ['MGNREGA 2005 guarantees 100 days of rural wage employment per year'],
          questions: [{ id: 'c10-eco-2-q1', exercise: 'NCERT Exercise • Q9', question: 'What do you understand by disguised unemployment? Explain with an example.', steps: ['Disguised unemployment occurs when more people are employed in a job than actually needed; removing extra workers does not reduce output (common in small family farms).'], answer: 'More workers employed than required, where extra workers have zero marginal productivity.' }],
          quiz: [{ q: 'Which sector contributes the largest share to India’s GDP?', options: ['Primary', 'Secondary', 'Tertiary (Service)', 'Mining'], correct: 2, explanation: 'The Tertiary / Service sector is the largest contributor to India’s GDP.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Money and Credit',
          summary: 'Money eliminating double coincidence of wants, modern banking & cheques, collateral & terms of credit, formal vs informal loans, and SHGs.',
          formulas: ['Formal credit: Banks & Cooperatives (supervised by RBI)', 'SHGs (Self-Help Groups): 15–20 members pooling savings'],
          questions: [{ id: 'c10-eco-3-q1', exercise: 'NCERT Exercise • Q1', question: 'In situations with high risks, credit might create further problems for the borrower. Explain.', steps: ['If a crop fails or business loses money, the borrower falls into a debt trap and may have to sell land or assets to repay.'], answer: 'Borrowing during high risk can lead to a debt trap if returns fail.' }],
          quiz: [{ q: 'Who supervises formal sources of loans in India?', options: ['SEBI', 'Reserve Bank of India (RBI)', 'NITI Aayog', 'NABARD'], correct: 1, explanation: 'RBI monitors banks’ cash reserves and lending practices.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Globalisation and the Indian Economy',
          summary: 'MNCs interlinking production across countries, foreign trade, liberalisation, WTO, and impact of globalisation on India.',
          formulas: ['Globalisation = Rapid integration or interconnection between countries', 'Liberalisation (1991): Removing government trade barriers'],
          questions: [{ id: 'c10-eco-4-q1', exercise: 'NCERT Exercise • Q1', question: 'What do you understand by globalisation? Explain in your own words.', steps: ['Globalisation is the process of rapid integration between countries through greater foreign trade, MNC investments, technology, and movement of services.'], answer: 'Rapid integration and interconnection of economies across countries.' }],
          quiz: [{ q: 'Removing barriers or restrictions set by the government on foreign trade is known as:', options: ['Privatisation', 'Liberalisation', 'Nationalisation', 'Taxation'], correct: 1, explanation: 'Removing trade barriers is called liberalisation.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Consumer Rights',
          summary: 'Consumer exploitation, COPRA (Consumer Protection Act 1986), RTI, consumer courts, and quality logos (ISI, Agmark, Hallmark).',
          formulas: ['ISI: Industrial/electrical goods | Agmark: Agricultural products | Hallmark: Gold jewellery', 'National Consumers’ Day in India: 24 December'],
          questions: [{ id: 'c10-eco-5-q1', exercise: 'NCERT Exercise • Q2', question: 'Mention a few factors which cause exploitation of consumers.', steps: ['Limited information on product quality/expiry, adulteration, hoarding/black marketing, misleading advertisements, and weak consumer awareness.'], answer: 'Lack of awareness, misleading ads, adulteration, and limited information.' }],
          quiz: [{ q: 'Which certification mark ensures purity of gold jewellery in India?', options: ['Agmark', 'ISI', 'Hallmark', 'FPO'], correct: 2, explanation: 'BIS Hallmark certifies gold purity.' }]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      book: 'First Flight & Footprints Without Feet (Class 10)',
      icon: '📖',
      description: 'All 9 First Flight prose & poem units plus key Footprints Without Feet lessons.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'A Letter to God',
          summary: 'G.L. Fuentes’s ironic story of Lencho’s unshakeable faith in God and the postmaster’s anonymous kindness.',
          formulas: ['Author: G.L. Fuentes | Poems: Dust of Snow, Fire and Ice (Robert Frost)'],
          questions: [{ id: 'c10-e-1-q1', exercise: 'Oral Comprehension • Q2', question: 'Who read the letter? What did the postmaster do then?', steps: ['The postman gave it to the postmaster, who collected 70 pesos with his staff and mailed it to Lencho signed "God".'], answer: 'The postmaster read it and collected 70 pesos to preserve Lencho’s faith.' }],
          quiz: [{ q: 'How many pesos did Lencho receive?', options: ['100', '70', '50', '30'], correct: 1, explanation: 'The postmaster could raise 70 pesos.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Nelson Mandela: Long Walk to Freedom',
          summary: 'Excerpts from Nelson Mandela’s autobiography celebrating South Africa’s first democratic, non-racial government (10 May 1994).',
          formulas: ['Twin obligations: Obligation to family & obligation to community/country'],
          questions: [{ id: 'c10-e-2-q1', exercise: 'Oral Comprehension • Q3', question: 'What does courage mean to Mandela?', steps: ['Mandela learned that courage is not the absence of fear, but the triumph over it.'], answer: 'Courage is not the absence of fear, but the triumph over it.' }],
          quiz: [{ q: 'When was South Africa’s democratic inauguration held?', options: ['10 May 1994', '15 August 1947', '26 January 1950', '10 May 1990'], correct: 0, explanation: 'The inauguration took place on 10 May 1994.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Two Stories about Flying',
          summary: 'Part I: His First Flight (young seagull conquering fear) & Part II: The Black Aeroplane (mysterious pilot guiding a Dakota through storm clouds).',
          formulas: ['Part I Author: Liam O’Flaherty | Part II Author: Frederick Forsyth'],
          questions: [{ id: 'c10-e-3-q1', exercise: 'Thinking about the Text • Q1', question: 'Why was the young seagull afraid to fly?', steps: ['He felt certain his wings would never support him over the vast stretch of sea below.'], answer: 'He feared his wings would not support him over the great expanse of sea.' }],
          quiz: [{ q: 'What tempted the young seagull to make his first flight?', options: ['A crab', 'A piece of fish held by his mother', 'His brothers', 'Rain'], correct: 1, explanation: 'Maddened by hunger, he dived at the fish in his mother’s beak.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'From the Diary of Anne Frank',
          summary: 'Anne Frank’s reflections on loneliness, her diary "Kitty", and her witty essay for strict maths teacher Mr. Keesing.',
          formulas: ['"Paper has more patience than people."'],
          questions: [{ id: 'c10-e-4-q1', exercise: 'Oral Comprehension • Q1', question: 'Why does Anne want to keep a diary?', steps: ['She had no true confidant to share her deepest thoughts with, so she named her diary "Kitty".'], answer: 'Because she had no close friend to confide in.' }],
          quiz: [{ q: 'What name did Anne give her diary?', options: ['Margot', 'Kitty', 'Sanne', 'Bep'], correct: 1, explanation: 'Anne named her diary "Kitty".' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Glimpses of India',
          summary: 'Three cultural snapshots: A Baker from Goa (Lucio Rodrigues), Coorg (Lokesh Abrol), and Tea from Assam (Arup Kumar Datta).',
          formulas: ['Goan baker = "Pader" | Coorg = Coffee & Kaveri river origin | Assam = Tea gardens'],
          questions: [{ id: 'c10-e-5-q1', exercise: 'Coorg • Q1', question: 'Where is Coorg?', steps: ['Coorg (Kodagu), the smallest district of Karnataka, lies midway between Mysore and the coastal town of Mangalore.'], answer: 'Midway between Mysore and Mangalore in Karnataka.' }],
          quiz: [{ q: 'What are Goan village bakers traditionally called?', options: ['Kabai', 'Pader', 'Bol', 'Kodavu'], correct: 1, explanation: 'They are called "pader".' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Mijbil the Otter',
          summary: 'Gavin Maxwell’s heartwarming account of adopting and travelling with an intelligent otter named Mijbil from Iraq to London.',
          formulas: ['Author: Gavin Maxwell | Species: Lutrogale perspicillata maxwelli (Maxwell’s otter)'],
          questions: [{ id: 'c10-e-6-q1', exercise: 'Oral Comprehension • Q2', question: 'Why was the otter named "Maxwell’s otter"?', steps: ['It belonged to a race previously unknown to science and was christened Lutrogale perspicillata maxwelli by zoologists.'], answer: 'Because it belonged to a newly discovered subspecies named after Gavin Maxwell.' }],
          quiz: [{ q: 'Which toy did Mijbil invent his favourite game with?', options: ['A ball', 'Marbles and a suitcase', 'A feather', 'A bell'], correct: 1, explanation: 'He rolled marbles on his belly and juggled ping-pong balls on a sloping suitcase.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Madam Rides the Bus',
          summary: 'Vallikkannan’s story of eight-year-old Valli’s carefully planned solo bus ride to town and her first encounter with life and death.',
          formulas: ['Bus fare: 30 paise one way (60 paise round trip)'],
          questions: [{ id: 'c10-e-7-q1', exercise: 'Oral Comprehension • Q2', question: 'What was Valli’s favourite pastime?', steps: ['Standing in the front doorway of her house watching the street and especially the bus travelling between her village and the nearest town.'], answer: 'Standing in the doorway watching the street and the town-bound bus.' }],
          quiz: [{ q: 'How old was Valli?', options: ['6 years', '8 years', '10 years', '12 years'], correct: 1, explanation: 'Valliammai (Valli) was eight years old.' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'The Sermon at Benares',
          summary: 'Gautama Buddha teaches Kisa Gotami, grieving over her dead son, that death is universal and peace comes from overcoming sorrow.',
          formulas: ['Mustard seeds condition: Must come from a house where no one has ever died'],
          questions: [{ id: 'c10-e-8-q1', exercise: 'Thinking about the Text • Q2', question: 'Why did Kisa Gotami go from house to house a second time?', steps: ['Buddha asked for a handful of mustard seeds from a house where no beloved had ever died; she realised every family had experienced death.'], answer: 'To find a house untouched by death, which taught her that death is common to all.' }],
          quiz: [{ q: 'Where did Gautama Buddha preach his first sermon?', options: ['Lumbini', 'Bodh Gaya', 'Benares (Sarnath)', 'Kushinagar'], correct: 2, explanation: 'Buddha preached his first sermon at Benares.' }]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'The Proposal (Play)',
          summary: 'Anton Chekhov’s comedic one-act play about wealthy Russian neighbours Lomov, Natalya, and Chubukov arguing over Oxen Meadows and hunting dogs.',
          formulas: ['Playwright: Anton Chekhov | Characters: Chubukov, Natalya, Lomov'],
          questions: [{ id: 'c10-e-9-q1', exercise: 'Thinking about the Play • Q1', question: 'What does Chubukov at first suspect Lomov has come for?', steps: ['Chubukov initially thinks Lomov has come to borrow money.'], answer: 'He suspects Lomov has come to borrow money.' }],
          quiz: [{ q: 'What are the names of Lomov’s and Natalya’s dogs?', options: ['Guess and Squeezer', 'Rex and Max', 'Bruno and Tommy', 'Spot and Rover'], correct: 0, explanation: 'Lomov’s dog is Guess and Natalya’s dog is Squeezer.' }]
        }
      ]
    },
    {
      id: 'hindi',
      name: 'Hindi',
      book: 'Kshitij Bhag 2 (क्षितिज भाग 2) व कृतिका',
      icon: '🪔',
      description: 'सूरदास के पद, राम-लक्ष्मण-परशुराम संवाद, उत्साह, नेताजी का चश्मा, बालगोबिन भगत और अन्य प्रमुख पाठ।',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'पद (सूरदास)',
          summary: 'सूरसागर के भ्रमरगीत प्रसंग में गोपियों द्वारा उद्धव के योग संदेश पर व्यंग्य और कृष्ण-प्रेम की अनन्यता।',
          formulas: ['कवि: सूरदास | ग्रंथ: सूरसागर (भ्रमरगीत)'],
          questions: [{ id: 'c10-h-1-q1', exercise: 'प्रश्न-अभ्यास • प्रश्न 1', question: 'गोपियों द्वारा उद्धव को भाग्यवान कहने में क्या व्यंग्य निहित है?', steps: ['श्रीकृष्ण के समीप रहकर भी उद्धव प्रेम-बंधन से अछूते रहे, इसलिए गोपियाँ उन्हें व्यंग्य में बड़भागी कहती हैं।'], answer: 'कृष्ण के पास रहकर भी प्रेम से वंचित रहने का व्यंग्य।' }],
          quiz: [{ q: 'गोपियों ने अपने आप को किसके समान बताया है?', options: ['कमल पत्र', 'गुड़ से चिपटी चींटियाँ', 'तेल की मटकी', 'बादल'], correct: 1, explanation: '"गुर चाँटी ज्यों पागी"।' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'राम-लक्ष्मण-परशुराम संवाद (तुलसीदास)',
          summary: 'रामचरितमानस के बालकांड से लिया गया यह प्रसंग सीता स्वयंवर में शिव धनुष टूटने के बाद हुए संवाद को दर्शाता है।',
          formulas: ['कवि: गोस्वामी तुलसीदास | भाषा: अवधी | छंद: दोहा-चौपाई'],
          questions: [{ id: 'c10-h-2-q1', exercise: 'प्रश्न-अभ्यास • प्रश्न 1', question: 'परशुराम के क्रोध करने पर लक्ष्मण ने धनुष के टूट जाने के लिए कौन-कौन से तर्क दिए?', steps: ['लक्ष्मण ने कहा कि बचपन में उन्होंने कई छोटी धनुहियाँ तोड़ी हैं, यह तो पुराना जीर्ण धनुष था जो राम के छूते ही टूट गया।'], answer: 'सभी धनुष एक समान हैं और यह पुराना धनुष राम के छूने भर से टूट गया।' }],
          quiz: [{ q: '"राम-लक्ष्मण-परशुराम संवाद" किस भाषा में रचित है?', options: ['ब्रज', 'अवधी', 'खड़ी बोली', 'मैथिली'], correct: 1, explanation: 'रामचरितमानस अवधी भाषा में रचित है।' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'आत्मकथ्य / उत्साह और अट नहीं रही है',
          summary: 'जयशंकर प्रसाद की आत्मकथ्य तथा निराला जी की "उत्साह" (बादल को क्रांति व नवजीवन का प्रतीक) और "अट नहीं रही है" (फागुन की सुंदरता)।',
          formulas: ['उत्साह: आह्वान गीत (सूर्यकांत त्रिपाठी "निराला")'],
          questions: [{ id: 'c10-h-3-q1', exercise: 'उत्साह • प्रश्न 1', question: 'कवि ने बादल से फुहार, रिमझिम या बरसने के स्थान पर "गरजने" के लिए क्यों कहा है?', steps: ['निराला बादल को क्रांति और नए उत्साह का प्रतीक मानते हैं, इसलिए वे शांत बरसने के बजाय गरजकर नई चेतना जगाने का आह्वान करते हैं।'], answer: 'क्रांति, शक्ति और नई चेतना जगाने के लिए।' }],
          quiz: [{ q: '"अट नहीं रही है" कविता में किस महीने की मादकता का वर्णन है?', options: ['सावन', 'फागुन', 'जेठ', 'पौष'], correct: 1, explanation: 'कविता में फागुन मास की असीम सुंदरता का वर्णन है।' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'यह दंतुरित मुस्कान और फसल (नागार्जुन)',
          summary: 'छोटे शिशु की दंतुरित मुस्कान का मनमोहक वर्णन तथा फसल के निर्माण में मिट्टी, पानी, हवा, धूप और किसान के श्रम का योगदान।',
          formulas: ['कवि: नागार्जुन | फसल = प्रकृति के तत्वों + किसान के श्रम का परिणाम'],
          questions: [{ id: 'c10-h-4-q1', exercise: 'फसल • प्रश्न 1', question: 'कवि के अनुसार फसल क्या है?', steps: ['फसल नदियों के पानी का जादू, लाखों हाथों के स्पर्श की गरिमा, विभिन्न मिट्टियों का गुण-धर्म और सूरज की किरणों का रूपांतरण है।'], answer: 'फसल प्रकृति के तत्वों और मनुष्य के परिश्रम का संयुक्त परिणाम है।' }],
          quiz: [{ q: '"दंतुरित मुस्कान" का अर्थ क्या है?', options: ['बूढ़े व्यक्ति की हँसी', 'नए-नए दाँत निकलते शिशु की मुस्कान', 'फूलों का खिलना', 'प्रकृति का रोना'], correct: 1, explanation: 'जिस शिशु के अभी नए दाँत निकल रहे हों, उसकी मुस्कान को दंतुरित मुस्कान कहते हैं।' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'नेताजी का चश्मा (स्वयं प्रकाश)',
          summary: 'कैप्टन चश्मेवाले के माध्यम से आम नागरिकों की देशभक्ति और राष्ट्रीय प्रतीकों के प्रति सम्मान की प्रेरक कहानी।',
          formulas: ['लेखक: स्वयं प्रकाश | प्रमुख पात्र: हालदार साहब, कैप्टन चश्मेवाला, पानवाला'],
          questions: [{ id: 'c10-h-5-q1', exercise: 'पाठ्यपुस्तक • प्रश्न 1', question: 'सेनानी न होते हुए भी चश्मेवाले को लोग कैप्टन क्यों कहते थे?', steps: ['क्योंकि उसके मन में नेताजी सुभाष चंद्र बोस और देश के प्रति अपार देशभक्ति व सम्मान की भावना थी; वह बिना चश्मे की मूर्ति पर रोज़ चश्मा लगाता था।'], answer: 'उसकी सच्ची देशभक्ति और नेताजी के प्रति सम्मान के कारण लोग उसे कैप्टन कहते थे।' }],
          quiz: [{ q: 'नेताजी की मूर्ति पर सरकंडे का चश्मा किसने लगाया था?', options: ['पानवाले ने', 'किसी बच्चे ने', 'हालदार साहब ने', 'मूर्तिकार ने'], correct: 1, explanation: 'कैप्टन की मृत्यु के बाद किसी बच्चे ने सरकंडे का छोटा चश्मा लगाया था।' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'बालगोबिन भगत (रामवृक्ष बेनीपुरी)',
          summary: 'गृहस्थ होते हुए भी सच्चे साधु जैसा आचरण करने वाले बालगोबिन भगत के कबीर-भक्ति, श्रम और सामाजिक रूढ़ियों के विरोध का चित्रण।',
          formulas: ['लेखक: रामवृक्ष बेनीपुरी | आदर्श: कबीरदास के पद व सादगी'],
          questions: [{ id: 'c10-h-6-q1', exercise: 'पाठ्यपुस्तक • प्रश्न 1', question: 'खेतीबारी से जुड़े गृहस्थ बालगोबिन भगत अपनी किन चारित्रिक विशेषताओं के कारण साधु कहलाते थे?', steps: ['वे कभी झूठ नहीं बोलते थे, किसी की चीज़ बिना पूछे नहीं छूते थे, कबीर को साहब मानते थे और पुत्र की मृत्यु पर भी शोक के बजाय आत्मा-परमात्मा के मिलन का उत्सव मनाया।'], answer: 'सत्यनिष्ठा, अपरिग्रह, कबीर-भक्ति और रूढ़ियों से ऊपर उठकर मानवीय दृष्टिकोण अपनाने के कारण।' }],
          quiz: [{ q: 'बालगोबिन भगत किसके गीत गाते थे?', options: ['तुलसीदास', 'सूरदास', 'कबीरदास', 'मीराबाई'], correct: 2, explanation: 'वे कबीर को अपना "साहब" मानते थे और उन्हीं के पद गाते थे।' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'लखनवी अंदाज़ व एक कहानी यह भी',
          summary: 'यशपाल का पतनशील सामंती वर्ग पर व्यंग्य ("लखनवी अंदाज़") और मन्नू भंडारी का आत्मकथ्य ("एक कहानी यह भी")।',
          formulas: ['लखनवी अंदाज़: यशपाल | एक कहानी यह भी: मन्नू भंडारी'],
          questions: [{ id: 'c10-h-7-q1', exercise: 'लखनवी अंदाज़ • प्रश्न 1', question: 'लेखक को नवाब साहब के किन हाव-भावों से महसूस हुआ कि वे उनसे बातचीत करने के लिए तनिक भी उत्सुक नहीं हैं?', steps: ['लेखक के डिब्बे में चढ़ते ही नवाब साहब की आँखों में असंतोष उभरा और वे खिड़की से बाहर देखने लगे।'], answer: 'उनकी आँखों के असंतोष और खिड़की से बाहर देखने के व्यवहार से।' }],
          quiz: [{ q: '"एक कहानी यह भी" की लेखिका कौन हैं?', options: ['महादेवी वर्मा', 'मन्नू भंडारी', 'सुभद्रा कुमारी चौहान', 'कृष्णा सोबती'], correct: 1, explanation: 'यह आत्मकथात्मक पाठ मन्नू भंडारी द्वारा रचित है।' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'नौबतखाने में इबादत और संस्कृति',
          summary: 'शहनाई वादक उस्ताद बिस्मिल्ला खाँ का संगीत प्रेम व सरल जीवन, तथा भदंत आनंद कौसल्यायन द्वारा सभ्यता और संस्कृति का अंतर।',
          formulas: ['बिस्मिल्ला खाँ (भारत रत्न) — काशी विश्वनाथ मंदिर के बाहर शहनाई वादन'],
          questions: [{ id: 'c10-h-8-q1', exercise: 'नौबतखाने में इबादत • प्रश्न 1', question: 'शहनाई की दुनिया में डुमराँव को क्यों याद किया जाता है?', steps: ['बिस्मिल्ला खाँ का जन्म डुमराँव में हुआ था और शहनाई की रीड बनाने वाली नरकट घास वहीं सोन नदी के किनारे पाई जाती है।'], answer: 'बिस्मिल्ला खाँ की जन्मभूमि होने और शहनाई की रीड (नरकट) की उपलब्धता के कारण।' }],
          quiz: [{ q: 'उस्ताद बिस्मिल्ला खाँ किस वाद्ययंत्र के लिए विश्वप्रसिद्ध थे?', options: ['सरोद', 'तबला', 'शहनाई', 'सितार'], correct: 2, explanation: 'वे महान शहनाई वादक थे।' }]
        }
      ]
    }
  ]
};
