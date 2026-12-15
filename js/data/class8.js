export const class8Data = {
  id: '8',
  name: 'Class 8',
  tagline: 'Latest NCERT Ganita Prakash, Curiosity, Exploring Society, Poorvi & Malhar (Class 8)',
  accent: '#7c3aed',
  soft: '#ede9fe',
  subjects: [
    {
      id: 'maths',
      name: 'Mathematics',
      book: 'NCERT Class 8 Ganita Prakash (Part 1 & Part 2 • 14 Chapters)',
      icon: '📐',
      description: 'Complete 14 chapters of NCERT Class 8 Ganita Prakash covering squares, powers, quadrilaterals, algebra, Pythagoras theorem, and area.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'A Square and A Cube',
          summary: 'Perfect squares, square roots, properties of square numbers, perfect cubes, and cube roots.',
          formulas: ['(n + 1)² − n² = 2n + 1', 'Sum of first n odd natural numbers = n²', 'Cube of even number is even; cube of odd is odd'],
          questions: [{ id: 'c8-m-1-q1', exercise: 'Ganita Prakash Ch 1 • Practice', question: 'Find the square root of 1764 by prime factorisation.', steps: ['1764 = 2 × 2 × 3 × 3 × 7 × 7 = (2 × 3 × 7)².', '√1764 = 2 × 3 × 7 = 42.'], answer: '42' }],
          quiz: [{ q: 'What is the cube root of 512?', options: ['6', '7', '8', '9'], correct: 2, explanation: '8 × 8 × 8 = 512.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Power Play',
          summary: 'Laws of exponents with positive and negative integer powers and scientific notation of very large and very small numbers.',
          formulas: ['aᵐ × aⁿ = aᵐ⁺ⁿ | aᵐ ÷ aⁿ = aᵐ⁻ⁿ', 'a⁰ = 1 (a ≠ 0) | a⁻ᵐ = 1/aᵐ'],
          questions: [{ id: 'c8-m-2-q1', exercise: 'Ganita Prakash Ch 2 • Practice', question: 'Express 0.000035 in standard form (scientific notation).', steps: ['Move decimal 5 places right: 3.5 × 10⁻⁵.'], answer: '3.5 × 10⁻⁵' }],
          quiz: [{ q: 'What is the value of (3⁰ + 2⁰) × 5⁰?', options: ['1', '2', '5', '0'], correct: 1, explanation: '(1 + 1) × 1 = 2.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'A Story of Numbers',
          summary: 'Evolution of number systems across ancient civilisations (Hindu-Arabic place value system, base-10, Roman, Babylonian).',
          formulas: ['Place value of digit d at 10ᵏ place = d × 10ᵏ', 'Zero acts as both a placeholder and a number'],
          questions: [{ id: 'c8-m-3-q1', exercise: 'Ganita Prakash Ch 3 • Practice', question: 'Write 4,50,709 in expanded power-of-10 form.', steps: ['4 × 10⁵ + 5 × 10⁴ + 0 × 10³ + 7 × 10² + 0 × 10¹ + 9 × 10⁰.'], answer: '4×10⁵ + 5×10⁴ + 7×10² + 9' }],
          quiz: [{ q: 'Which base does our modern decimal number system use?', options: ['Base 2', 'Base 10', 'Base 12', 'Base 60'], correct: 1, explanation: 'The Hindu-Arabic decimal system is base-10.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Quadrilaterals',
          summary: 'Polygons, angle sum property of quadrilaterals, and properties of trapezium, kite, parallelogram, rhombus, rectangle, and square.',
          formulas: ['Sum of interior angles of an n-gon = (n − 2) × 180°', 'Sum of exterior angles of any convex polygon = 360°'],
          questions: [{ id: 'c8-m-4-q1', exercise: 'Ganita Prakash Ch 4 • Practice', question: 'Three angles of a quadrilateral are 75°, 90°, and 75°. Find the fourth angle.', steps: ['Sum of 4 angles = 360°.', 'Fourth angle = 360° − (75° + 90° + 75°) = 360° − 240° = 120°.'], answer: '120°' }],
          quiz: [{ q: 'Each exterior angle of a regular hexagon measures:', options: ['45°', '60°', '90°', '120°'], correct: 1, explanation: '360° / 6 = 60°.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Number Play',
          summary: 'Number puzzles, divisibility tests (2, 3, 4, 5, 6, 8, 9, 10, 11), cryptarithms, and digit patterns.',
          formulas: ['Divisible by 9: Sum of digits is a multiple of 9', 'Divisible by 11: Difference of alternating digit sums is a multiple of 11'],
          questions: [{ id: 'c8-m-5-q1', exercise: 'Ganita Prakash Ch 5 • Practice', question: 'If 24x is a multiple of 9, where x is a single digit, find the value of x.', steps: ['Sum of digits = 2 + 4 + x = 6 + x.', 'Nearest multiple of 9 is 9 ⇒ 6 + x = 9 ⇒ x = 3.'], answer: 'x = 3' }],
          quiz: [{ q: 'A number ending in 0 or 5 is always divisible by:', options: ['3', '5', '9', '11'], correct: 1, explanation: 'All multiples of 5 end in 0 or 5.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'We Distribute, Yet Things Multiply',
          summary: 'Distributive law in algebra, multiplying monomials and binomials, and standard algebraic identities.',
          formulas: ['(a + b)² = a² + 2ab + b²', '(a − b)² = a² − 2ab + b²', '(a + b)(a − b) = a² − b²'],
          questions: [{ id: 'c8-m-6-q1', exercise: 'Ganita Prakash Ch 6 • Practice', question: 'Using identities, evaluate 102².', steps: ['(100 + 2)² = 100² + 2(100)(2) + 2² = 10000 + 400 + 4 = 10404.'], answer: '10404' }],
          quiz: [{ q: 'What is (51)² − (49)²?', options: ['200', '100', '4', '250'], correct: 0, explanation: '(51 + 49)(51 − 49) = 100 × 2 = 200.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Proportional Reasoning – 1',
          summary: 'Ratios, percentages, profit & loss, discount, GST, and direct proportion in everyday contexts.',
          formulas: ['Profit % = (Profit / CP) × 100', 'Discount = Marked Price − Selling Price', 'Direct Proportion: x₁/y₁ = x₂/y₂'],
          questions: [{ id: 'c8-m-7-q1', exercise: 'Ganita Prakash Ch 7 • Practice', question: 'An item marked at ₹840 is sold for ₹714. What is the discount and discount %?', steps: ['Discount = 840 − 714 = ₹126.', 'Discount % = (126 / 840) × 100 = 15%.'], answer: 'Discount = ₹126; Discount % = 15%' }],
          quiz: [{ q: 'If 5 pens cost ₹60, what is the cost of 8 pens?', options: ['₹80', '₹96', '₹100', '₹72'], correct: 1, explanation: '1 pen = ₹12, so 8 pens = ₹96.' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'Fractions in Disguise',
          summary: 'Rational numbers, equivalent representations, percentages/decimals as fractions, and operations on rational expressions.',
          formulas: ['Rational number: p/q (q ≠ 0)', 'Additive inverse of a/b is −a/b | Reciprocal is b/a'],
          questions: [{ id: 'c8-m-8-q1', exercise: 'Ganita Prakash Ch 8 • Practice', question: 'Find the multiplicative inverse of −5/8.', steps: ['Number × Reciprocal = 1 ⇒ (−5/8) × (−8/5) = 1.'], answer: '−8/5' }],
          quiz: [{ q: 'What is 3/4 expressed as a percentage?', options: ['25%', '50%', '75%', '80%'], correct: 2, explanation: '(3/4) × 100 = 75%.' }]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'The Baudhāyana–Pythagoras Theorem',
          summary: 'Ancient Indian Baudhāyana Sulba-Sūtra diagonal theorem, Pythagorean triplets, and applications to right-angled triangles.',
          formulas: ['c² = a² + b² (for right triangle with hypotenuse c)', 'Pythagorean triplets: (3,4,5), (5,12,13), (8,15,17)'],
          questions: [{ id: 'c8-m-9-q1', exercise: 'Ganita Prakash Ch 9 • Practice', question: 'A ladder 13 m long rests against a wall with its foot 5 m away from the wall. How high up the wall does it reach?', steps: ['h² + 5² = 13² ⇒ h² = 169 − 25 = 144 ⇒ h = 12 m.'], answer: '12 m' }],
          quiz: [{ q: 'Which of the following forms a Pythagorean triplet?', options: ['(2, 3, 4)', '(6, 8, 10)', '(4, 5, 6)', '(5, 7, 9)'], correct: 1, explanation: '6² + 8² = 36 + 64 = 100 = 10².' }]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'Proportional Reasoning – 2',
          summary: 'Inverse proportion, compound interest, and time-speed-work problems.',
          formulas: ['Inverse Proportion: x₁y₁ = x₂y₂', 'Compound Interest Amount A = P(1 + R/100)ⁿ'],
          questions: [{ id: 'c8-m-10-q1', exercise: 'Ganita Prakash Ch 10 • Practice', question: '6 pipes can fill a tank in 1 hour 20 minutes (80 min). How long will 5 pipes of the same type take?', steps: ['Fewer pipes take more time (inverse proportion): 6 × 80 = 5 × t.', 't = 480 / 5 = 96 minutes (1 hour 36 minutes).'], answer: '96 minutes (1 hour 36 minutes)' }],
          quiz: [{ q: 'In inverse proportion between x and y, which quantity stays constant?', options: ['x + y', 'x − y', 'x × y', 'x / y'], correct: 2, explanation: 'xy = k stays constant.' }]
        },
        {
          id: 'ch11',
          number: 11,
          title: 'Exploring Some Geometric Themes',
          summary: 'Symmetry, tessellations, Euler’s formula for polyhedra (F + V − E = 2), and 3D solid nets.',
          formulas: ['Euler’s Formula for polyhedra: F + V − E = 2'],
          questions: [{ id: 'c8-m-11-q1', exercise: 'Ganita Prakash Ch 11 • Practice', question: 'A polyhedron has 6 faces and 8 vertices. How many edges does it have?', steps: ['F + V − E = 2 ⇒ 6 + 8 − E = 2 ⇒ 14 − E = 2 ⇒ E = 12.'], answer: '12 edges' }],
          quiz: [{ q: 'How many edges does a cube have?', options: ['6', '8', '12', '10'], correct: 2, explanation: 'A cube has 6 faces, 8 vertices, and 12 edges.' }]
        },
        {
          id: 'ch12',
          number: 12,
          title: 'Tales by Dots and Lines',
          summary: 'Line graphs, linear coordinate plotting, and interpreting real-world trends from data graphs.',
          formulas: ['x-coordinate = horizontal distance from y-axis', 'y-coordinate = vertical distance from x-axis'],
          questions: [{ id: 'c8-m-12-q1', exercise: 'Ganita Prakash Ch 12 • Practice', question: 'A car travels at a uniform speed of 40 km/h. How far does it travel in 2.5 hours?', steps: ['Distance = Speed × Time = 40 × 2.5 = 100 km.'], answer: '100 km' }],
          quiz: [{ q: 'What are the coordinates of the origin?', options: ['(1, 1)', '(0, 0)', '(0, 1)', '(1, 0)'], correct: 1, explanation: 'The origin is at (0, 0).' }]
        },
        {
          id: 'ch13',
          number: 13,
          title: 'Algebra Play',
          summary: 'Setting up and solving linear equations in one variable and factorising algebraic expressions.',
          formulas: ['ax + b = cx + d ⇒ (a − c)x = d − b', 'Common factor & grouping factorisation'],
          questions: [{ id: 'c8-m-13-q1', exercise: 'Ganita Prakash Ch 13 • Practice', question: 'Solve: 5x + 9 = 5 + 3x.', steps: ['5x − 3x = 5 − 9 ⇒ 2x = −4 ⇒ x = −2.'], answer: 'x = −2' }],
          quiz: [{ q: 'Factorise: 7x − 42.', options: ['7(x − 6)', '7(x − 7)', '6(x − 7)', '7(x + 6)'], correct: 0, explanation: '7x − 42 = 7(x − 6).' }]
        },
        {
          id: 'ch14',
          number: 14,
          title: 'Area',
          summary: 'Area of trapezium, general quadrilateral, rhombus, and surface area/volume of cubes, cuboids, and cylinders.',
          formulas: ['Area of Trapezium = ½ × (a + b) × h', 'Area of Rhombus = ½ × d₁ × d₂', 'Volume of Cylinder = πr²h'],
          questions: [{ id: 'c8-m-14-q1', exercise: 'Ganita Prakash Ch 14 • Practice', question: 'The diagonals of a rhombus are 7.5 cm and 12 cm. Find its area.', steps: ['Area = ½ × d₁ × d₂ = ½ × 7.5 × 12 = 7.5 × 6 = 45 cm².'], answer: '45 cm²' }],
          quiz: [{ q: 'Area of a trapezium with parallel sides 10 cm, 14 cm and height 5 cm is:', options: ['60 cm²', '120 cm²', '70 cm²', '50 cm²'], correct: 0, explanation: '½ × (10 + 14) × 5 = 12 × 5 = 60 cm².' }]
        }
      ]
    },
    {
      id: 'science',
      name: 'Science',
      book: 'NCERT Class 8 Curiosity (13 Chapters)',
      icon: '🔬',
      description: 'Complete 13 chapters of NCERT Class 8 Curiosity covering microbiology, electricity, forces, matter, optics, astronomy & ecology.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Exploring the Investigative World of Science',
          summary: 'Scientific inquiry, asking testable questions, designing fair experiments, observation, and recording evidence.',
          formulas: ['Scientific method: Observe → Question → Hypothesise → Experiment → Conclude'],
          questions: [{ id: 'c8-s-1-q1', exercise: 'Curiosity Ch 1 • Practice', question: 'Why is changing only one variable at a time important in an experiment?', steps: ['Changing one factor while keeping all others constant ensures we know accurately which factor caused the observed result.'], answer: 'To make it a fair test so the true cause of the result is clear.' }],
          quiz: [{ q: 'In a fair scientific test, how many variables should be changed intentionally?', options: ['All of them', 'Only one independent variable', 'None', 'At least three'], correct: 1, explanation: 'Changing one variable at a time isolates cause and effect.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'The Invisible Living World: Beyond Our Naked Eye',
          summary: 'Cells as building blocks of life, microscopes, bacteria, fungi, protozoa, algae, viruses, fermentation, and nitrogen fixation.',
          formulas: ['Fermentation (Louis Pasteur): Sugar —(Yeast)→ Alcohol + CO₂', 'Penicillin: Alexander Fleming (1929)'],
          questions: [{ id: 'c8-s-2-q1', exercise: 'Curiosity Ch 2 • Practice', question: 'Can microorganisms be seen with the naked eye? How can they be observed?', steps: ['No, most microbes are microscopic and must be observed under a microscope (some fungi like bread mould can be seen with a magnifying glass).'], answer: 'No; they are observed using a microscope.' }],
          quiz: [{ q: 'Which bacteria help turn milk into curd?', options: ['Rhizobium', 'Lactobacillus', 'E. coli', 'Vibrio'], correct: 1, explanation: 'Lactobacillus multiplies in milk and converts it into curd.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Health: The Ultimate Treasure',
          summary: 'Communicable vs non-communicable diseases, immunity, vaccines, balanced nutrition, hygiene, and mental wellbeing.',
          formulas: ['Vaccines stimulate antibodies against weak/killed microbes', 'Preventing vector-borne disease: eliminate stagnant water'],
          questions: [{ id: 'c8-s-3-q1', exercise: 'Curiosity Ch 3 • Practice', question: 'How do vaccines protect our body against diseases?', steps: ['Vaccines introduce dead or weakened microbes so our immune system produces antibodies and remembers how to fight the real pathogen quickly.'], answer: 'They train the immune system to produce antibodies without causing the disease.' }],
          quiz: [{ q: 'Malaria is transmitted by which vector?', options: ['Housefly', 'Female Anopheles mosquito', 'Aedes mosquito', 'Rat flea'], correct: 1, explanation: 'Female Anopheles mosquitoes transmit Plasmodium (malaria).' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Electricity: Magnetic and Heating Effects',
          summary: 'Heating effect of electric current (nichrome coils, fuses), magnetic effect (Oersted), and electromagnets.',
          formulas: ['Heating elements use high-resistance nichrome wire', 'Electromagnet strength increases with coil turns & current'],
          questions: [{ id: 'c8-s-4-q1', exercise: 'Curiosity Ch 4 • Practice', question: 'Why is an electromagnet called a temporary magnet?', steps: ['It behaves as a magnet only while electric current flows through its coil and loses magnetism when the circuit is switched off.'], answer: 'Because its magnetism disappears as soon as the electric current is turned off.' }],
          quiz: [{ q: 'Which effect of electric current is used in an electric iron and room heater?', options: ['Chemical effect', 'Heating effect', 'Magnetic effect', 'Cooling effect'], correct: 1, explanation: 'Electric heaters and irons use Joule heating.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Exploring Forces',
          summary: 'Contact forces (muscular, friction) and non-contact forces (gravity, electrostatic, magnetic), net force, and friction.',
          formulas: ['Balanced forces: Net force = 0', 'Friction always opposes relative motion between surfaces'],
          questions: [{ id: 'c8-s-5-q1', exercise: 'Curiosity Ch 5 • Practice', question: 'Why do kabaddi players rub their hands with soil before playing?', steps: ['Rubbing soil increases surface roughness and friction so they get a firmer grip on opponents.'], answer: 'To increase friction for a better grip.' }],
          quiz: [{ q: 'Which of the following is a non-contact force?', options: ['Muscular force', 'Friction', 'Gravitational force', 'Tension in a rope'], correct: 2, explanation: 'Gravity acts at a distance without physical contact.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Pressure, Winds, Storms, and Cyclones',
          summary: 'Pressure (F/A), fluid and atmospheric pressure, unequal heating creating winds, thunderstorms, and cyclone safety.',
          formulas: ['Pressure P = Force / Area (SI unit: Pascal = 1 N/m²)', 'Air moves from high-pressure region to low-pressure region'],
          questions: [{ id: 'c8-s-6-q1', exercise: 'Curiosity Ch 6 • Practice', question: 'Why do school bags have wide straps instead of thin strings?', steps: ['P = F / A. Wider straps increase contact area, reducing pressure on the shoulders.'], answer: 'Wider straps increase area and reduce pressure on the shoulders.' }],
          quiz: [{ q: 'What is the SI unit of pressure?', options: ['Newton', 'Pascal', 'Joule', 'Watt'], correct: 1, explanation: '1 Pascal = 1 N/m².' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Particulate Nature of Matter',
          summary: 'Tiny particles of matter, inter-particle spaces & attraction in solids, liquids, and gases, and diffusion.',
          formulas: ['Inter-particle attraction: Solid > Liquid > Gas', 'Diffusion rate increases with temperature'],
          questions: [{ id: 'c8-s-7-q1', exercise: 'Curiosity Ch 7 • Practice', question: 'Why does the smell of hot sizzling food reach you several metres away, whereas cold food requires coming close?', steps: ['Higher temperature increases the kinetic energy of aroma particles, speeding up diffusion through air.'], answer: 'Hot particles move faster and diffuse rapidly in air.' }],
          quiz: [{ q: 'Which state of matter is most easily compressible?', options: ['Solid', 'Liquid', 'Gas', 'None'], correct: 2, explanation: 'Gases have large inter-particle spaces and are highly compressible.' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'Nature of Matter: Elements, Compounds, and Mixtures',
          summary: 'Pure elements (metals, non-metals, metalloids), chemical compounds with fixed ratios, and mixtures.',
          formulas: ['Compound: Chemically combined in fixed mass ratio (e.g., H₂O = 1:8)', 'Mixture: Physically mixed in any ratio'],
          questions: [{ id: 'c8-s-8-q1', exercise: 'Curiosity Ch 8 • Practice', question: 'Give two differences between a compound and a mixture.', steps: ['1. A compound has a fixed composition and new properties; a mixture has variable composition and retains properties of constituents.', '2. Components of a mixture can be separated physically; compounds need chemical methods.'], answer: 'Compounds have fixed ratios & new properties; mixtures have variable ratios & retain component properties.' }],
          quiz: [{ q: 'Water (H₂O) is an example of a:', options: ['Element', 'Compound', 'Heterogeneous mixture', 'Alloy'], correct: 1, explanation: 'Hydrogen and oxygen are chemically combined in a fixed ratio in water.' }]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'The Amazing World of Solutes, Solvents, and Solutions',
          summary: 'Solute, solvent, saturated & unsaturated solutions, solubility, effect of temperature, and separation techniques.',
          formulas: ['Solution = Solute + Solvent', 'Solubility of most solids increases with temperature'],
          questions: [{ id: 'c8-s-9-q1', exercise: 'Curiosity Ch 9 • Practice', question: 'What is a saturated solution?', steps: ['A solution in which no more solute can be dissolved at a given temperature.'], answer: 'A solution holding the maximum possible dissolved solute at a fixed temperature.' }],
          quiz: [{ q: 'In saltwater, what is the solvent?', options: ['Salt', 'Water', 'Both', 'Air'], correct: 1, explanation: 'Water dissolves salt, so water is the solvent.' }]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'Light: Mirrors and Lenses',
          summary: 'Laws of reflection, plane and spherical mirrors (concave/convex), refraction through lenses, and everyday optical devices.',
          formulas: ['Angle of incidence = Angle of reflection (∠i = ∠r)', 'Concave mirror / Convex lens can form real or virtual images'],
          questions: [{ id: 'c8-s-10-q1', exercise: 'Curiosity Ch 10 • Practice', question: 'State the two laws of reflection of light.', steps: ['1. The angle of incidence equals the angle of reflection (∠i = ∠r).', '2. The incident ray, the normal at the point of incidence, and the reflected ray all lie in the same plane.'], answer: '∠i = ∠r, and incident ray, normal, and reflected ray lie in the same plane.' }],
          quiz: [{ q: 'Which lens converges parallel rays of sunlight to a point?', options: ['Concave lens', 'Convex lens', 'Plane glass', 'Cylindrical mirror'], correct: 1, explanation: 'A convex lens is a converging lens.' }]
        },
        {
          id: 'ch11',
          number: 11,
          title: 'Keeping Time with the Skies',
          summary: 'Phases of the Moon, lunar & solar calendars, constellations, planets, and apparent motion of the Sun and stars.',
          formulas: ['Lunar cycle (New Moon to New Moon) ≈ 29.5 days', 'Earth completes one rotation in ~24 hours and one revolution in ~365.25 days'],
          questions: [{ id: 'c8-s-11-q1', exercise: 'Curiosity Ch 11 • Practice', question: 'Why does the Moon appear to change its shape every night?', steps: ['As the Moon orbits Earth, we see varying fractions of its sunlit half from Earth, creating lunar phases.'], answer: 'Because we see different portions of the Moon’s sunlit side as it orbits Earth.' }],
          quiz: [{ q: 'Which star appears stationary in the northern night sky?', options: ['Sirius', 'Pole Star (Polaris)', 'Betelgeuse', 'Proxima Centauri'], correct: 1, explanation: 'Polaris lies nearly aligned with Earth’s rotational axis.' }]
        },
        {
          id: 'ch12',
          number: 12,
          title: 'How Nature Works in Harmony',
          summary: 'Ecosystem balance, food webs, decomposers, biodiversity conservation, and human impact on habitats.',
          formulas: ['Producers → Consumers → Decomposers recycle nutrients back to soil'],
          questions: [{ id: 'c8-s-12-q1', exercise: 'Curiosity Ch 12 • Practice', question: 'What role do decomposers play in an ecosystem?', steps: ['Decomposers (bacteria and fungi) break down dead plants and animals into simple nutrients that enrich the soil for new plant growth.'], answer: 'They break down dead matter and recycle nutrients into the soil.' }],
          quiz: [{ q: 'Which organisms make their own food using sunlight?', options: ['Herbivores', 'Decomposers', 'Producers (Green plants)', 'Carnivores'], correct: 2, explanation: 'Green plants are producers via photosynthesis.' }]
        },
        {
          id: 'ch13',
          number: 13,
          title: 'Our Home: Earth, a Unique Life-Sustaining Planet',
          summary: 'Earth’s atmosphere, water cycle, greenhouse effect, climate balance, and protecting Earth’s biosphere.',
          formulas: ['Atmosphere: ~78% Nitrogen, ~21% Oxygen, ~1% Argon/CO₂/others'],
          questions: [{ id: 'c8-s-13-q1', exercise: 'Curiosity Ch 13 • Practice', question: 'Why is a balanced greenhouse effect essential for life on Earth?', steps: ['Natural greenhouse gases trap just enough outgoing heat to keep Earth’s average temperature warm enough for liquid water and life; excess causes global warming.'], answer: 'It keeps Earth warm enough for liquid water, though excess greenhouse gases cause global warming.' }],
          quiz: [{ q: 'Which gas makes up about 78% of Earth’s atmosphere?', options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], correct: 2, explanation: 'Nitrogen accounts for roughly 78% of dry air.' }]
        }
      ]
    },
    {
      id: 'social',
      name: 'Social Science',
      book: 'NCERT Class 8 Exploring Society: India & Beyond (Part 1 & 2)',
      icon: '🌍',
      description: 'Integrated Class 8 Exploring Society chapters across resources, history, governance, judiciary, and population.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Natural Resources and Their Use',
          summary: 'Renewable and non-renewable resources, sustainable use, conservation, and equitable access.',
          formulas: ['Sustainable Development: Meeting present needs without harming future generations'],
          questions: [{ id: 'c8-ss-1-q1', exercise: 'Exploring Society • Q1', question: 'Distinguish between renewable and non-renewable resources.', steps: ['Renewable resources replenish naturally in a short time (solar, wind, water); non-renewable resources take millions of years to form (coal, petroleum).'], answer: 'Renewable replenish quickly; non-renewable have finite stock.' }],
          quiz: [{ q: 'Which of the following is a non-renewable resource?', options: ['Solar energy', 'Wind energy', 'Petroleum', 'Tidal energy'], correct: 2, explanation: 'Petroleum is a finite fossil fuel.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Reshaping India’s Political Map & Rise of the Marathas',
          summary: 'Medieval & early modern political transitions in India, Shivaji Maharaj’s Swarajya, administration, and Maratha confederacy.',
          formulas: ['Ashtapradhan: Chhatrapati Shivaji Maharaj’s council of 8 ministers'],
          questions: [{ id: 'c8-ss-2-q1', exercise: 'Exploring Society • Practice', question: 'What was the Ashtapradhan system?', steps: ['Chhatrapati Shivaji Maharaj created a council of eight ministers (led by the Peshwa) to ensure efficient and accountable administration.'], answer: 'Shivaji Maharaj’s eight-minister administrative council.' }],
          quiz: [{ q: 'Who founded the Maratha Swarajya?', options: ['Baji Rao I', 'Chhatrapati Shivaji Maharaj', 'Mahadji Shinde', 'Rana Pratap'], correct: 1, explanation: 'Chhatrapati Shivaji Maharaj established Maratha Swarajya.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'The Colonial Era in India & Road to Independence',
          summary: 'East India Company rule, economic impact, 1857 uprising, rise of Indian nationalism, and freedom struggle.',
          formulas: ['1857: First major armed uprising against British rule | 1947: Independence'],
          questions: [{ id: 'c8-ss-3-q1', exercise: 'Exploring Society • Practice', question: 'Mention two major causes of the 1857 uprising.', steps: ['1. Economic exploitation of peasants and artisans + annexation policies like Doctrine of Lapse.', '2. Grievances of Indian sepoys including greased cartridges.'], answer: 'Annexation policies, heavy taxes on peasants, and sepoy grievances.' }],
          quiz: [{ q: 'Who introduced the Doctrine of Lapse?', options: ['Lord Cornwallis', 'Lord Dalhousie', 'Lord Wellesley', 'Robert Clive'], correct: 1, explanation: 'Lord Dalhousie used the Doctrine of Lapse to annex princely states.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Universal Franchise & The Parliamentary System',
          summary: 'Universal Adult Franchise (18+ voting right), Election Commission, Lok Sabha & Rajya Sabha, and Executive accountability.',
          formulas: ['Voting age in India: 18 years (61st Amendment)', 'Parliament = President + Lok Sabha + Rajya Sabha'],
          questions: [{ id: 'c8-ss-4-q1', exercise: 'Exploring Society • Practice', question: 'Why is Universal Adult Franchise fundamental to Indian democracy?', steps: ['It guarantees every adult citizen (18+) one equal vote regardless of caste, gender, religion, or wealth.'], answer: 'It ensures political equality by giving every adult citizen one equal vote.' }],
          quiz: [{ q: 'Which house of Parliament is directly elected by the people?', options: ['Rajya Sabha', 'Lok Sabha', 'Vidhan Parishad', 'Supreme Court'], correct: 1, explanation: 'Lok Sabha (House of the People) is directly elected.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'The Role of the Judiciary & Citizenship Rights',
          summary: 'Independent judiciary (Supreme Court, High Courts, District Courts), PIL, Fundamental Rights & Duties, and Factors of Production.',
          formulas: ['4 Factors of Production: Land, Labour, Physical Capital, Human Capital (Enterprise)'],
          questions: [{ id: 'c8-ss-5-q1', exercise: 'Exploring Society • Practice', question: 'Why must the judiciary remain independent from the legislature and executive?', steps: ['An independent judiciary can impartially protect Fundamental Rights and check misuse of power by government officials.'], answer: 'To uphold the Constitution and protect citizens’ rights impartially.' }],
          quiz: [{ q: 'Which is the highest court of appeal in India?', options: ['High Court', 'District Court', 'Supreme Court of India', 'Lok Adalat'], correct: 2, explanation: 'The Supreme Court of India is the apex court.' }]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      book: 'NCERT Class 8 Poorvi (5 Units • 15 Chapters)',
      icon: '📖',
      description: 'Updated NCERT Class 8 Poorvi units covering Wit & Wisdom, Values, Mystery, Environment, and Science.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Unit 1: Wit and Wisdom (The Wit That Won Hearts)',
          summary: 'Stories including "The Wit That Won Hearts", "A Concrete Example", and "Wisdom Paves The Way" highlighting presence of mind and clever problem-solving.',
          formulas: ['Theme: Intelligence, calm thinking, and humour resolve tough conflicts'],
          questions: [{ id: 'c8-e-1-q1', exercise: 'Poorvi Unit 1 • Comprehension', question: 'How does quick wit help solve difficult situations in Unit 1?', steps: ['Instead of anger or force, calm observation and clever reasoning turn tense moments into peaceful outcomes.'], answer: 'Calm observation and clever reasoning resolve conflicts peacefully.' }],
          quiz: [{ q: 'Which quality is highlighted in "The Wit That Won Hearts"?', options: ['Greed', 'Presence of mind and tact', 'Laziness', 'Fear'], correct: 1, explanation: 'Tact and presence of mind win trust and solve problems.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Unit 2: Values and Dispositions (Major Somnath Sharma & Verghese Kurien)',
          summary: 'Stories of courage and service: "A Tale of Valour — Major Somnath Sharma", "Somebody’s Mother", and "Verghese Kurien – I Too Had A Dream".',
          formulas: ['Major Somnath Sharma: First Param Vir Chakra awardee | Dr. Verghese Kurien: Father of White Revolution (Amul)'],
          questions: [{ id: 'c8-e-2-q1', exercise: 'Poorvi Unit 2 • Comprehension', question: 'What inspired Dr. Verghese Kurien to transform India’s dairy sector?', steps: ['Working alongside farmers in Anand, Gujarat, Kurien built a cooperative model (Amul) that empowered millions of rural milk producers.'], answer: 'Building farmer-owned dairy cooperatives to empower rural milk producers.' }],
          quiz: [{ q: 'Dr. Verghese Kurien is celebrated as the Father of the:', options: ['Green Revolution', 'White Revolution', 'Blue Revolution', 'IT Revolution'], correct: 1, explanation: 'He led Operation Flood (White Revolution) in India.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Unit 3: Mystery and Magic (The Case of the Fifth Word)',
          summary: 'Engaging tales of mystery and imagination: "The Case of the Fifth Word", "The Magic Brush of Dreams", and "Spectacular Wonders".',
          formulas: ['Key skills: Clues, logical deduction, and creative imagination'],
          questions: [{ id: 'c8-e-3-q1', exercise: 'Poorvi Unit 3 • Comprehension', question: 'What moral does "The Magic Brush of Dreams" teach?', steps: ['Gifts and talents should be used selflessly to help the needy rather than satisfy greed.'], answer: 'Talents bring true joy when used to help others, not for greed.' }],
          quiz: [{ q: 'In mystery stories, what helps detectives solve puzzles?', options: ['Careful observation of clues', 'Guessing randomly', 'Ignoring evidence', 'Haste'], correct: 0, explanation: 'Careful observation and deduction solve mysteries.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Unit 4: Environment (The Cherry Tree & Harvest Hymn)',
          summary: 'Ruskin Bond’s "The Cherry Tree", Sarojini Naidu’s "Harvest Hymn", and "Waiting For The Rain" celebrating nature and patience.',
          formulas: ['Ruskin Bond: "The Cherry Tree" | Sarojini Naidu: "Harvest Hymn"'],
          questions: [{ id: 'c8-e-4-q1', exercise: 'Poorvi Unit 4 • The Cherry Tree', question: 'Why did Rakesh feel proud when the cherry tree finally blossomed?', steps: ['He had planted the seed himself and watched it survive goats, monsoon, and a grass-cutter’s scythe over several years.'], answer: 'Because he nurtured it with patience through years of hurdles.' }],
          quiz: [{ q: 'Who wrote "The Cherry Tree"?', options: ['R.K. Narayan', 'Ruskin Bond', 'Rabindranath Tagore', 'Sarojini Naidu'], correct: 1, explanation: 'Ruskin Bond wrote "The Cherry Tree".' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Unit 5: Science and Curiosity (Bibha Chowdhuri & Feathered Friend)',
          summary: 'Arthur C. Clarke’s space story "Feathered Friend", "Magnifying Glass", and "Bibha Chowdhuri: The Beam of Light".',
          formulas: ['Dr. Bibha Chowdhuri: Pioneering Indian woman physicist in cosmic ray & particle physics'],
          questions: [{ id: 'c8-e-5-q1', exercise: 'Poorvi Unit 5 • Bibha Chowdhuri', question: 'Why is Dr. Bibha Chowdhuri remembered in Indian science?', steps: ['She was India’s first woman high-energy physicist who discovered subatomic particles (mesons) using photographic emulsions under cosmic rays.'], answer: 'For pioneering cosmic-ray and particle physics research in India.' }],
          quiz: [{ q: 'In "Feathered Friend", how did Claribel the canary save the space station crew?', options: ['By singing louder', 'By fainting from lack of oxygen, alerting them to an air leak', 'By flying outside', 'By pecking the radio'], correct: 1, explanation: 'Like a canary in a coal mine, she alerted the crew to bad air.' }]
        }
      ]
    },
    {
      id: 'hindi',
      name: 'Hindi',
      book: 'NCERT Class 8 Malhar (मल्हार • 10 Chapters)',
      icon: '🪔',
      description: 'स्वदेश, दो गौरैयाँ, एक आशीर्वाद, हरिद्वार, कबीर के दोहे, एक टोकरी भर मिट्टी, मत बाँधो और नए मेहमान।',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'स्वदेश (कविता) एवं दो गौरैयाँ (कहानी)',
          summary: 'मातृभूमि के प्रति प्रेम ("स्वदेश") तथा भीष्म साहनी की मानवीय संवेदना से भरी कहानी "दो गौरैयाँ"।',
          formulas: ['दो गौरैयाँ लेखक: भीष्म साहनी | भाव: प्रकृति व जीवों के प्रति करुणा'],
          questions: [{ id: 'c8-h-1-q1', exercise: 'दो गौरैयाँ • प्रश्न 1', question: 'घर में गौरैयों का घोंसला देखकर लेखक के पिताजी की सोच में क्या बदलाव आया?', steps: ['पहले वे गौरैयों को बाहर निकालना चाहते थे, पर उनकी चहचहाहट और मातृत्व देखकर उन्होंने दरवाज़े खुले छोड़ दिए।'], answer: 'चिड़ियों के प्रति प्रेम जागने पर उन्होंने घोंसला न हटाने का निर्णय लिया।' }],
          quiz: [{ q: '"दो गौरैयाँ" कहानी के लेखक कौन हैं?', options: ['प्रेमचंद', 'भीष्म साहनी', 'सुदर्शन', 'कामतानाथ'], correct: 1, explanation: 'यह कहानी भीष्म साहनी जी की रचना है।' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'एक आशीर्वाद, हरिद्वार एवं कबीर के दोहे',
          summary: 'जीवन में सद्भाव की कामना, हरिद्वार का यात्रा-पत्र, तथा कबीरदास के नीतिपरक दोहे।',
          formulas: ['कबीर के दोहे: मीठी वाणी, सत्य और विनम्रता का संदेश'],
          questions: [{ id: 'c8-h-2-q1', exercise: 'कबीर के दोहे • प्रश्न 1', question: 'कबीरदास जी ने मीठी वाणी बोलने पर बल क्यों दिया है?', steps: ['मीठी वाणी बोलने से अपना मन भी शीतल रहता है और सुनने वाले को भी सुख मिलता है।'], answer: 'क्योंकि मधुर वाणी स्वयं को और दूसरों को दोनों को सुख देती है।' }],
          quiz: [{ q: 'कबीर के अनुसार हमें कैसी वाणी बोलनी चाहिए?', options: ['कठोर', 'मधुर और विनम्र', 'दिखावटी', 'क्रोधपूर्ण'], correct: 1, explanation: 'मधुर वाणी ("ऐसी बानी बोलिए मन का आपा खोय")।' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'एक टोकरी भर मिट्टी (कहानी)',
          summary: 'माधवराव सप्रे की प्रसिद्ध कहानी जो गरीब विधवा के स्वाभिमान और ज़मींदार के हृदय-परिवर्तन को दर्शाती है।',
          formulas: ['लेखक: माधवराव सप्रे (हिंदी की प्रारंभिक प्रमुख कहानियों में से एक)'],
          questions: [{ id: 'c8-h-3-q1', exercise: 'पाठ्यपुस्तक • प्रश्न 1', question: 'बुढ़िया ने ज़मींदार से एक टोकरी भर मिट्टी क्यों माँगी थी?', steps: ['वह अपनी झोंपड़ी की उस मिट्टी से चूल्हा बनाना चाहती थी और ज़मींदार को एहसास दिलाना चाहती थी कि जब वह एक टोकरी मिट्टी नहीं उठा सकता तो पूरी झोंपड़ी का बोझ कैसे सहेगा।'], answer: 'अपने परिवार की स्मृति से जुड़ी मिट्टी के लिए और ज़मींदार को न्याय का बोध कराने के लिए।' }],
          quiz: [{ q: '"एक टोकरी भर मिट्टी" के कहानीकार कौन हैं?', options: ['माधवराव सप्रे', 'प्रेमचंद', 'यशपाल', 'सुदर्शन'], correct: 0, explanation: 'माधवराव सप्रे ने 1901 में यह कहानी लिखी।' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'मत बाँधो, नए मेहमान एवं तरुण के स्वप्न',
          summary: 'प्रकृति की स्वतंत्रता ("मत बाँधो"), उदयशंकर भट्ट का एकांकी ("नए मेहमान"), और सुभाष चंद्र बोस के विचार ("तरुण के स्वप्न")।',
          formulas: ['नए मेहमान: एकांकी (उदयशंकर भट्ट) | तरुण के स्वप्न: नेताजी सुभाष चंद्र बोस'],
          questions: [{ id: 'c8-h-4-q1', exercise: 'नए मेहमान • प्रश्न 1', question: '"नए मेहमान" एकांकी किस सामाजिक परिस्थिति पर आधारित है?', steps: ['यह बड़े शहरों में छोटे घरों की समस्या और अचानक आए अनजान मेहमानों से उत्पन्न हास्य-व्यंग्य की स्थिति को दर्शाता है।'], answer: 'शहरी जीवन में छोटे आवास और अनपेक्षित अतिथियों से उपजे हास्य पर।' }],
          quiz: [{ q: '"तरुण के स्वप्न" पाठ किस महापुरुष के पत्रों/विचारों पर आधारित है?', options: ['भगत सिंह', 'सुभाष चंद्र बोस', 'महात्मा गांधी', 'जवाहरलाल नेहरू'], correct: 1, explanation: 'यह नेताजी सुभाष चंद्र बोस के विचारों पर आधारित है।' }]
        }
      ]
    }
  ]
};
