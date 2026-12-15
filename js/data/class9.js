export const class9Data = {
  id: '9',
  name: 'Class 9',
  tagline: 'Complete Class 9 NCERT solutions in Maths, Science, Social Science, English & Hindi',
  accent: '#d97706',
  soft: '#fef3c7',
  subjects: [
    {
      id: 'maths',
      name: 'Mathematics',
      book: 'NCERT Class 9 Mathematics (12 Chapters)',
      icon: '📐',
      description: 'All 12 rationalized NCERT Class 9 Maths chapters from Number Systems to Statistics.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Number Systems',
          summary: 'Rational and irrational numbers, real numbers, decimal expansions, rationalising denominators, and laws of exponents.',
          formulas: ['aᵐ · aⁿ = aᵐ⁺ⁿ | (aᵐ)ⁿ = aᵐⁿ | a⁻ⁿ = 1/aⁿ', '(√a + √b)(√a − √b) = a − b'],
          questions: [{ id: 'c9-m-1-q1', exercise: 'Exercise 1.4 • Q5(i)', question: 'Rationalise the denominator of: 1 / (√7 − √6).', steps: ['Multiply numerator & denominator by (√7 + √6): (√7 + √6) / (7 − 6) = √7 + √6.'], answer: '√7 + √6' }],
          quiz: [{ q: 'Which of the following is an irrational number?', options: ['√4', '0.333...', '√23', '22/7'], correct: 2, explanation: '23 is not a perfect square, so √23 is non-terminating non-recurring.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Polynomials',
          summary: 'Polynomials in one variable, zeroes of a polynomial, factor theorem, factorisation of quadratics, and algebraic identities.',
          formulas: ['Factor Theorem: (x − a) is a factor of p(x) iff p(a) = 0', '(x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx'],
          questions: [{ id: 'c9-m-2-q1', exercise: 'Exercise 2.3 • Q4(i)', question: 'Factorise: 12x² − 7x + 1.', steps: ['Split −7x into −4x − 3x: 4x(3x − 1) − 1(3x − 1) = (3x − 1)(4x − 1).'], answer: '(3x − 1)(4x − 1)' }],
          quiz: [{ q: 'Degree of a non-zero constant polynomial is:', options: ['1', '0', '2', 'Undefined'], correct: 1, explanation: 'A constant c = c·x⁰ has degree 0.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Coordinate Geometry',
          summary: 'Cartesian system, origin, x-axis and y-axis, four quadrants, and coordinates of a point (abscissa and ordinate).',
          formulas: ['Quadrant I: (+, +) | II: (−, +) | III: (−, −) | IV: (+, −)', 'On x-axis: y = 0 | On y-axis: x = 0'],
          questions: [{ id: 'c9-m-3-q1', exercise: 'Exercise 3.2 • Q1', question: 'Write the name of each part of the plane formed by the horizontal and vertical lines, and the point where they intersect.', steps: ['Each of the four parts is called a Quadrant.', 'The intersection point (0, 0) is called the Origin.'], answer: 'Quadrants; intersection point is the Origin (0, 0).' }],
          quiz: [{ q: 'In which quadrant does the point (−3, 5) lie?', options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'], correct: 1, explanation: 'Negative x and positive y belongs to Quadrant II.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Linear Equations in Two Variables',
          summary: 'Standard form ax + by + c = 0 and finding infinitely many solutions (ordered pairs) satisfying a linear equation.',
          formulas: ['Standard form: ax + by + c = 0 (a, b not both zero)', 'Every linear equation in two variables has infinitely many solutions'],
          questions: [{ id: 'c9-m-4-q1', exercise: 'Exercise 4.2 • Q2(i)', question: 'Write four solutions for the equation: 2x + y = 7.', steps: ['Write y = 7 − 2x.', 'For x = 0: y = 7; x = 1: y = 5; x = 2: y = 3; x = 3: y = 1.'], answer: '(0, 7), (1, 5), (2, 3), (3, 1)' }],
          quiz: [{ q: 'If (2, 0) is a solution of 2x + 3y = k, then the value of k is:', options: ['4', '6', '5', '2'], correct: 0, explanation: 'Substitute x = 2, y = 0: 2(2) + 3(0) = 4.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Introduction to Euclid’s Geometry',
          summary: 'Euclid’s definitions, axioms (universal truths), and five postulates including the parallel postulate.',
          formulas: ['Axiom 1: Things equal to the same thing are equal to one another', 'Postulate 1: A straight line may be drawn from any one point to any other point'],
          questions: [{ id: 'c9-m-5-q1', exercise: 'Exercise 5.1 • Q4', question: 'If a point C lies between two points A and B such that AC = BC, then prove that AC = ½AB.', steps: ['Since AC = BC, add AC to both sides: AC + AC = BC + AC.', '2AC = AB (as BC + AC coincides with AB).', 'Hence AC = ½AB.'], answer: 'Proved: AC = ½AB' }],
          quiz: [{ q: 'How many dimensions does a solid have according to Euclid?', options: ['1', '2', '3', '0'], correct: 2, explanation: 'A solid has 3 dimensions (shape, size, position), surface has 2, line has 1, point has 0.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Lines and Angles',
          summary: 'Linear pair axiom, vertically opposite angles, and parallel lines cut by a transversal (alternate, corresponding, co-interior angles).',
          formulas: ['Linear Pair: Adjacent angles on a line sum to 180°', 'Parallel lines cut by transversal: Corresponding angles equal; Co-interior angles sum to 180°'],
          questions: [{ id: 'c9-m-6-q1', exercise: 'Exercise 6.1 • Q1', question: 'Lines AB and CD intersect at O. If ∠AOC + ∠BOE = 70° and ∠BOD = 40°, find ∠BOE and reflex ∠COE.', steps: ['∠AOC = ∠BOD = 40° (vertically opposite angles).', '∠BOE = 70° − 40° = 30°.', '∠COE = 180° − 70° = 110°, so reflex ∠COE = 360° − 110° = 250°.'], answer: '∠BOE = 30°, reflex ∠COE = 250°' }],
          quiz: [{ q: 'If two complementary angles are in the ratio 4:5, what is the smaller angle?', options: ['40°', '50°', '80°', '36°'], correct: 0, explanation: '4x + 5x = 90° ⇒ x = 10° ⇒ 4x = 40°.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Triangles',
          summary: 'Congruence criteria of triangles (SAS, ASA, AAS, SSS, RHS) and properties of isosceles triangles.',
          formulas: ['Congruence rules: SAS, ASA, AAS, SSS, RHS', 'Angles opposite to equal sides of an isosceles triangle are equal'],
          questions: [{ id: 'c9-m-7-q1', exercise: 'Exercise 7.2 • Q3', question: 'ABC is an isosceles triangle in which altitudes BE and CF are drawn to equal sides AC and AB. Show that these altitudes are equal.', steps: ['In ΔABE and ΔACF: ∠AEB = ∠AFC = 90°, ∠A = ∠A (common), and AB = AC (given).', 'By AAS congruence: ΔABE ≅ ΔACF.', 'By CPCT: BE = CF.'], answer: 'Proved BE = CF by AAS congruence.' }],
          quiz: [{ q: 'Which of the following is NOT a valid congruence criterion for triangles?', options: ['SAS', 'ASA', 'SSA', 'RHS'], correct: 2, explanation: 'SSA (or AAA) is not a valid congruence criterion.' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'Quadrilaterals',
          summary: 'Properties of a parallelogram, conditions for a quadrilateral to be a parallelogram, and the Mid-point Theorem.',
          formulas: ['Opposite sides and angles of a parallelogram are equal; diagonals bisect each other', 'Mid-point Theorem: Line joining midpoints of two sides of a triangle is parallel to and half of the third side'],
          questions: [{ id: 'c9-m-8-q1', exercise: 'Exercise 8.1 • Q1', question: 'If the diagonals of a parallelogram are equal, then show that it is a rectangle.', steps: ['In parallelogram ABCD with AC = BD, ΔABC ≅ ΔBAD by SSS (AB = BA, BC = AD, AC = BD).', 'So ∠A = ∠B; since ∠A + ∠B = 180°, ∠A = ∠B = 90°.', 'A parallelogram with a right angle is a rectangle.'], answer: 'Proved ABCD is a rectangle.' }],
          quiz: [{ q: 'A quadrilateral formed by joining midpoints of sides of any quadrilateral is always a:', options: ['Square', 'Parallelogram', 'Rhombus', 'Trapezium'], correct: 1, explanation: 'By the Mid-point Theorem, opposite sides are parallel and equal, forming a parallelogram.' }]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'Circles',
          summary: 'Equal chords subtend equal angles at the centre, perpendicular from centre bisects chord, angle subtended by an arc, and cyclic quadrilaterals.',
          formulas: ['Angle subtended by an arc at centre = 2 × Angle subtended at remaining part of circle', 'Opposite angles of a cyclic quadrilateral sum to 180°'],
          questions: [{ id: 'c9-m-9-q1', exercise: 'Exercise 9.3 • Q1', question: 'In a circle with centre O, points A, B, C lie on it such that ∠BOC = 30° and ∠AOB = 60°. If D is a point on the other arc, find ∠ADC.', steps: ['Total ∠AOC = ∠AOB + ∠BOC = 60° + 30° = 90°.', 'Angle at circumference = ½ × angle at centre = ½ × 90° = 45°.'], answer: '∠ADC = 45°' }],
          quiz: [{ q: 'The angle in a semicircle is always:', options: ['60°', '90°', '120°', '180°'], correct: 1, explanation: 'Half of the 180° straight angle at the centre is 90°.' }]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'Heron’s Formula',
          summary: 'Calculating the area of a triangle using the lengths of its three sides.',
          formulas: ['s = (a + b + c)/2', 'Area = √[s(s − a)(s − b)(s − c)]', 'Equilateral triangle area = (√3/4)a²'],
          questions: [{ id: 'c9-m-10-q1', exercise: 'Exercise 10.1 • Q1', question: 'A traffic signal board is an equilateral triangle with perimeter 180 cm. Find its area using Heron’s formula.', steps: ['Side a = 180/3 = 60 cm; s = 90 cm.', 'Area = √[90(30)(30)(30)] = 900√3 cm².'], answer: '900√3 cm²' }],
          quiz: [{ q: 'Semi-perimeter of a triangle with sides 3 cm, 4 cm, 5 cm is:', options: ['12 cm', '6 cm', '5 cm', '7 cm'], correct: 1, explanation: 's = (3 + 4 + 5)/2 = 6 cm.' }]
        },
        {
          id: 'ch11',
          number: 11,
          title: 'Surface Areas and Volumes',
          summary: 'Curved and total surface areas and volumes of right circular cones, spheres, and hemispheres.',
          formulas: ['Cone: CSA = πrl, TSA = πr(l + r), V = (1/3)πr²h', 'Sphere: SA = 4πr², V = (4/3)πr³ | Hemisphere TSA = 3πr²'],
          questions: [{ id: 'c9-m-11-q1', exercise: 'Exercise 11.1 • Q1', question: 'Diameter of the base of a cone is 10.5 cm and its slant height is 10 cm. Find its curved surface area.', steps: ['r = 10.5/2 = 5.25 cm, l = 10 cm.', 'CSA = πrl = (22/7) × 5.25 × 10 = 165 cm².'], answer: '165 cm²' }],
          quiz: [{ q: 'Total surface area of a solid hemisphere of radius r is:', options: ['2πr²', '3πr²', '4πr²', 'πr²'], correct: 1, explanation: 'CSA (2πr²) + circular base (πr²) = 3πr².' }]
        },
        {
          id: 'ch12',
          number: 12,
          title: 'Statistics',
          summary: 'Graphical representation of data using bar graphs, histograms (equal & varying widths), and frequency polygons.',
          formulas: ['Class mark = (Upper limit + Lower limit) / 2', 'In varying-width histograms, adjusted height = (Frequency / Class width) × Min width'],
          questions: [{ id: 'c9-m-12-q1', exercise: 'Exercise 12.1 • Concept Check', question: 'Find the class mark of the class interval 20–30.', steps: ['Class mark = (Lower limit + Upper limit) / 2 = (20 + 30) / 2 = 25.'], answer: '25' }],
          quiz: [{ q: 'Which graph is best suited for continuous grouped frequency data?', options: ['Bar graph', 'Histogram', 'Pictograph', 'Pie chart'], correct: 1, explanation: 'Histograms represent continuous class intervals with adjacent rectangles.' }]
        }
      ]
    },
    {
      id: 'science',
      name: 'Science',
      book: 'NCERT Class 9 Science (12 Chapters)',
      icon: '🔬',
      description: 'All 12 rationalized chapters across Chemistry, Biology, and Physics.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'Matter in Our Surroundings',
          summary: 'Physical nature of matter, states of matter (solid, liquid, gas), interconversion, latent heat, and evaporation.',
          formulas: ['Kelvin = °C + 273.15', 'Evaporation causes cooling because high-energy particles absorb latent heat'],
          questions: [{ id: 'c9-s-1-q1', exercise: 'NCERT Exercise • Q1', question: 'Convert 300 K and 573 K to Celsius scale.', steps: ['°C = K − 273.', '300 − 273 = 27°C; 573 − 273 = 300°C.'], answer: '27°C and 300°C' }],
          quiz: [{ q: 'Direct change of solid to gas without becoming liquid is called:', options: ['Evaporation', 'Sublimation', 'Condensation', 'Fusion'], correct: 1, explanation: 'Camphor and dry ice undergo sublimation.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Is Matter Around Us Pure?',
          summary: 'Pure substances (elements & compounds), mixtures (homogeneous & heterogeneous), solutions, suspensions, colloids, and physical vs chemical changes.',
          formulas: ['Mass % = (Mass of solute / Mass of solution) × 100', 'Tyndall effect: Scattering of light by colloidal particles'],
          questions: [{ id: 'c9-s-2-q1', exercise: 'NCERT Intext • Q2', question: 'Differentiate between homogeneous and heterogeneous mixtures with examples.', steps: ['Homogeneous: Uniform composition throughout (e.g., salt in water).', 'Heterogeneous: Non-uniform composition with visible boundaries (e.g., oil and water).'], answer: 'Homogeneous has uniform composition; heterogeneous has non-uniform composition.' }],
          quiz: [{ q: 'Which mixture shows the Tyndall effect?', options: ['Salt solution', 'Sugar solution', 'Milk', 'Copper sulphate solution'], correct: 2, explanation: 'Milk is a colloid whose particles scatter a beam of light.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Atoms and Molecules',
          summary: 'Laws of chemical combination, Dalton’s atomic theory, atomic mass, molecules, ions, chemical formulae, and molecular mass.',
          formulas: ['Law of Conservation of Mass & Law of Constant Proportions', 'Formula unit mass = Sum of atomic masses of all atoms in formula'],
          questions: [{ id: 'c9-s-3-q1', exercise: 'NCERT Exercise • Q4', question: 'Write the chemical formulae of: (a) Magnesium chloride (b) Calcium oxide.', steps: ['(a) Mg²⁺ and Cl⁻ criss-cross → MgCl₂.', '(b) Ca²⁺ and O²⁻ simplify (2:2 → 1:1) → CaO.'], answer: '(a) MgCl₂, (b) CaO' }],
          quiz: [{ q: 'What is the molecular mass of H₂O (H = 1 u, O = 16 u)?', options: ['17 u', '18 u', '20 u', '16 u'], correct: 1, explanation: '2(1) + 16 = 18 u.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Structure of the Atom',
          summary: 'Sub-atomic particles (e⁻, p⁺, n⁰), Thomson, Rutherford, and Bohr models, electronic configuration, valency, isotopes, and isobars.',
          formulas: ['Max electrons in shell n = 2n² (K=2, L=8, M=18)', 'Mass Number A = Protons + Neutrons'],
          questions: [{ id: 'c9-s-4-q1', exercise: 'NCERT Exercise • Q11', question: 'The average atomic mass of a sample of element X is 16.2 u. What are the percentages of isotopes ¹⁶₈X and ¹⁸₈X?', steps: ['Let % of ¹⁶X = p and ¹⁸X = (100 − p).', '16p + 18(100 − p) = 1620 ⇒ −2p = −180 ⇒ p = 90%.'], answer: '90% of ¹⁶₈X and 10% of ¹⁸₈X' }],
          quiz: [{ q: 'Isotopes of an element have the same number of:', options: ['Neutrons', 'Protons (Atomic number)', 'Nucleons', 'Mass number'], correct: 1, explanation: 'Isotopes have same atomic number Z (protons) but different mass numbers.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'The Fundamental Unit of Life',
          summary: 'Cell structure, plasma membrane, osmosis, nucleus, and organelles (mitochondria, ER, Golgi, lysosomes, plastids, vacuoles).',
          formulas: ['Mitochondria: Powerhouse of the cell (ATP)', 'Plant cells have cell wall & plastids; animal cells do not'],
          questions: [{ id: 'c9-s-5-q1', exercise: 'NCERT Exercise • Q4', question: 'Why are lysosomes known as suicide bags of the cell?', steps: ['When a cell is damaged, lysosomes may burst and their digestive enzymes digest their own cell.'], answer: 'Their digestive enzymes can digest the damaged cell itself.' }],
          quiz: [{ q: 'Which organelle synthesises proteins?', options: ['Ribosome', 'Lysosome', 'Vacuole', 'Centriole'], correct: 0, explanation: 'Ribosomes are the sites of protein synthesis.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Tissues',
          summary: 'Plant tissues (meristematic & permanent: parenchyma, collenchyma, sclerenchyma, xylem, phloem) and animal tissues (epithelial, connective, muscular, nervous).',
          formulas: ['Xylem transports water & minerals | Phloem transports food', 'Blood is a fluid connective tissue'],
          questions: [{ id: 'c9-s-6-q1', exercise: 'NCERT Exercise • Q1', question: 'Define the term "tissue".', steps: ['A group of cells that are similar in structure and/or work together to achieve a particular function forms a tissue.'], answer: 'A group of similar cells performing a specific function.' }],
          quiz: [{ q: 'Which plant tissue makes coconut husk stiff and hard?', options: ['Parenchyma', 'Collenchyma', 'Sclerenchyma', 'Aerenchyma'], correct: 2, explanation: 'Sclerenchyma consists of dead, lignified thick-walled cells.' }]
        },
        {
          id: 'ch7',
          number: 7,
          title: 'Motion',
          summary: 'Distance vs displacement, speed, velocity, acceleration, graphs, three equations of motion, and uniform circular motion.',
          formulas: ['v = u + at', 's = ut + ½at²', 'v² − u² = 2as'],
          questions: [{ id: 'c9-s-7-q1', exercise: 'NCERT Exercise • Q1', question: 'A bus decreases its speed from 80 km/h to 60 km/h in 5 s. Find its acceleration.', steps: ['u = 22.22 m/s, v = 16.67 m/s, t = 5 s.', 'a = (16.67 − 22.22)/5 = −1.11 m/s².'], answer: '−1.11 m/s²' }],
          quiz: [{ q: 'Slope of a velocity-time graph gives:', options: ['Distance', 'Displacement', 'Acceleration', 'Momentum'], correct: 2, explanation: 'Δv / Δt = acceleration.' }]
        },
        {
          id: 'ch8',
          number: 8,
          title: 'Force and Laws of Motion',
          summary: 'Newton’s three laws of motion, inertia, momentum, and force calculation.',
          formulas: ['F = m × a (SI unit: Newton)', 'Momentum p = m × v'],
          questions: [{ id: 'c9-s-8-q1', exercise: 'NCERT Exercise • Q2', question: 'Why is it advised to tie luggage on the roof of a bus with a rope?', steps: ['Due to inertia of rest and motion, sudden starts, braking, or sharp turns can throw untied luggage off the roof.'], answer: 'To prevent luggage from falling due to inertia during sudden starts, stops, or turns.' }],
          quiz: [{ q: 'Inertia of a body depends directly on its:', options: ['Mass', 'Velocity', 'Colour', 'Shape'], correct: 0, explanation: 'Mass is the quantitative measure of inertia.' }]
        },
        {
          id: 'ch9',
          number: 9,
          title: 'Gravitation',
          summary: 'Universal law of gravitation, free fall, acceleration due to gravity (g), mass vs weight, thrust, pressure, buoyancy, and Archimedes’ principle.',
          formulas: ['F = G(M·m)/r² | g = 9.8 m/s²', 'Weight W = m × g | Weight on Moon = (1/6) Weight on Earth'],
          questions: [{ id: 'c9-s-9-q1', exercise: 'NCERT Exercise • Q12', question: 'Gravitational force on the surface of the moon is only 1/6 as strong as on Earth. What is the weight in newtons of a 10 kg object on the moon and on Earth?', steps: ['On Earth: W = m × g = 10 × 9.8 = 98 N.', 'On Moon: Wₘ = 98 / 6 = 16.33 N.'], answer: 'Earth: 98 N; Moon: 16.33 N' }],
          quiz: [{ q: 'Which quantity remains constant everywhere—on Earth, Moon, or in space?', options: ['Weight', 'Mass', 'Acceleration due to gravity', 'Buoyant force'], correct: 1, explanation: 'Mass is constant everywhere; weight varies with g.' }]
        },
        {
          id: 'ch10',
          number: 10,
          title: 'Work and Energy',
          summary: 'Scientific definition of work, kinetic energy, potential energy, law of conservation of energy, and power.',
          formulas: ['W = F × s (SI unit: Joule)', 'KE = ½mv² | PE = mgh | Power P = W/t (Watt)'],
          questions: [{ id: 'c9-s-10-q1', exercise: 'NCERT Intext • Q1', question: 'A force of 7 N acts on an object and displaces it 8 m in the direction of the force. What is the work done?', steps: ['W = F × s = 7 N × 8 m = 56 J.'], answer: '56 J' }],
          quiz: [{ q: 'If velocity of a moving car is doubled, its kinetic energy becomes:', options: ['Double', 'Four times', 'Half', 'Same'], correct: 1, explanation: 'KE = ½mv², so doubling v increases KE by 2² = 4 times.' }]
        },
        {
          id: 'ch11',
          number: 11,
          title: 'Sound',
          summary: 'Production and propagation of longitudinal sound waves, wavelength, frequency, speed of sound, echo, reverberation, and ultrasound.',
          formulas: ['v = λ × ν | ν = 1 / T', 'Min distance for distinct echo in air (~344 m/s) = 17.2 m', 'Human audible range: 20 Hz to 20,000 Hz'],
          questions: [{ id: 'c9-s-11-q1', exercise: 'NCERT Exercise • Q8', question: 'What is the audible range of the average human ear?', steps: ['Humans can hear sound frequencies from 20 Hz to 20,000 Hz (20 kHz).'], answer: '20 Hz to 20,000 Hz' }],
          quiz: [{ q: 'Sound cannot travel through:', options: ['Air', 'Water', 'Steel', 'Vacuum'], correct: 3, explanation: 'Sound is a mechanical wave and requires a material medium.' }]
        },
        {
          id: 'ch12',
          number: 12,
          title: 'Improvement in Food Resources',
          summary: 'Crop variety & production improvement, manures vs fertilisers, irrigation, cropping patterns, animal husbandry, poultry, fisheries, and beekeeping.',
          formulas: ['Macronutrients for plants: N, P, K, Ca, Mg, S', 'Kharif (rainy) vs Rabi (winter) crops'],
          questions: [{ id: 'c9-s-12-q1', exercise: 'NCERT Exercise • Q2', question: 'Compare the use of manure and fertilisers in maintaining soil fertility.', steps: ['Manure enriches soil with organic humus and improves water retention slowly.', 'Fertilisers supply concentrated N, P, K quickly but overuse harms soil microbes.'], answer: 'Manure builds long-term organic humus; fertilisers give quick nutrients.' }],
          quiz: [{ q: 'Growing two or more crops simultaneously on the same field in a definite row pattern is called:', options: ['Crop rotation', 'Inter-cropping', 'Mixed cropping', 'Monoculture'], correct: 1, explanation: 'Definite row pattern simultaneous cropping is inter-cropping.' }]
        }
      ]
    },
    {
      id: 'history',
      name: 'History',
      book: 'India and the Contemporary World - I (5 Chapters)',
      icon: '🏛️',
      description: 'NCERT Class 9 History: French Revolution, Russian Revolution, Nazism, Forest Society & Pastoralists.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The French Revolution',
          summary: '1789 French Revolution, Estates system, Bastille, Declaration of Rights of Man, and rise of Napoleon.',
          formulas: ['14 July 1789: Storming of the Bastille'],
          questions: [{ id: 'c9-his-1-q1', exercise: 'NCERT Exercise • Q1', question: 'Describe the circumstances leading to the outbreak of revolutionary protest in France.', steps: ['Empty royal treasury, unjust taxation on the Third Estate, severe subsistence crisis, and Enlightenment ideals sparked the 1789 protest.'], answer: 'Financial crisis, unfair taxes on Third Estate, bread shortages, and Enlightenment ideas.' }],
          quiz: [{ q: 'When was the Bastille stormed?', options: ['14 July 1789', '26 January 1789', '5 May 1789', '1792'], correct: 0, explanation: '14 July 1789.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Socialism in Europe and the Russian Revolution',
          summary: 'Liberals, radicals, conservatives, 1905 & 1917 Russian Revolutions, Lenin, and Stalin’s collectivisation.',
          formulas: ['1917 Bolshevik (October) Revolution led by Vladimir Lenin'],
          questions: [{ id: 'c9-his-2-q1', exercise: 'NCERT Exercise • Q2', question: 'In what ways was the working population in Russia different from other countries in Europe before 1917?', steps: ['About 85% of Russians depended on agriculture, and industrial workers were divided by skill yet united during strikes.'], answer: 'Overwhelmingly agricultural (~85%) with deeply impoverished peasants and workers.' }],
          quiz: [{ q: 'Who led the Bolshevik Party in 1917?', options: ['Tsar Nicholas II', 'Vladimir Lenin', 'Karl Marx', 'Kerensky'], correct: 1, explanation: 'Vladimir Lenin led the Bolsheviks.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Nazism and the Rise of Hitler',
          summary: 'Weimar Republic, Treaty of Versailles, Great Depression, Hitler’s rise, Nazi racial ideology, and the Holocaust.',
          formulas: ['1919: Treaty of Versailles | 1933: Hitler appointed Chancellor'],
          questions: [{ id: 'c9-his-3-q1', exercise: 'NCERT Exercise • Q1', question: 'Describe the problems faced by the Weimar Republic.', steps: ['Harsh Treaty of Versailles terms, hyperinflation (1923), political instability, and Great Depression unemployment.'], answer: 'Versailles war guilt, hyperinflation, economic depression, and weak coalitions.' }],
          quiz: [{ q: 'What was the German Parliament called?', options: ['Duma', 'Reichstag', 'Estates General', 'Diet'], correct: 1, explanation: 'The German Parliament was the Reichstag.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Forest Society and Colonialism',
          summary: 'Deforestation under colonial rule, commercial forestry, Forest Acts, rebellion in Bastar, and Java forest management.',
          formulas: ['1865: First Indian Forest Act | 1906: Dietrich Brandis set up Indian Forest Service earlier in 1864'],
          questions: [{ id: 'c9-his-4-q1', exercise: 'NCERT Exercise • Q1', question: 'Discuss how the changes in forest management in the colonial period affected shifting cultivators.', steps: ['European foresters banned shifting cultivation (jhum/podu), forcing many forest communities to leave their homes or work as cheap forest labour.'], answer: 'Shifting cultivation was banned, displacing forest dwellers and disrupting their livelihoods.' }],
          quiz: [{ q: 'In which region did Gunda Dhur lead the 1910 forest rebellion?', options: ['Chotanagpur', 'Bastar', 'Santhal Pargana', 'Garhwal'], correct: 1, explanation: 'Gunda Dhur led the 1910 rebellion in Bastar.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Pastoralists in the Modern World',
          summary: 'Seasonal movement of Indian pastoralists (Gujjar Bakarwals, Gaddis, Dhangars, Raikas) and Maasai pastoralists under colonial laws.',
          formulas: ['Pastoralists migrate seasonally between highlands and plains for fresh pastures'],
          questions: [{ id: 'c9-his-5-q1', exercise: 'NCERT Exercise • Q1', question: 'Explain why nomadic tribes need to move from one place to another.', steps: ['Seasonal shifts in rain and snowfall dry up grass or cover mountains in snow; moving lets herds find fresh pasture and water year-round.'], answer: 'To follow seasonal rainfall and snowmelt so their herds always have fresh grass and water.' }],
          quiz: [{ q: 'Which pastoralist community herds sheep and goats in Himachal Pradesh?', options: ['Dhangars', 'Gaddi shepherds', 'Raikas', 'Maasai'], correct: 1, explanation: 'Gaddi shepherds live in Himachal Pradesh.' }]
        }
      ]
    },
    {
      id: 'geography',
      name: 'Geography',
      book: 'Contemporary India - I (6 Chapters)',
      icon: '🌍',
      description: 'NCERT Class 9 Geography: India’s size & location, physical features, drainage, climate, vegetation & population.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'India – Size and Location',
          summary: 'Latitudinal & longitudinal extent of India, Tropic of Cancer, Standard Meridian (82°30′E), and India’s neighbours.',
          formulas: ['Tropic of Cancer (23°30′N) passes through 8 Indian states', 'Area = 3.28 million sq km (7th largest country)'],
          questions: [{ id: 'c9-geo-1-q1', exercise: 'NCERT Exercise • Q2(ii)', question: 'Why is 82°30′E selected as the Standard Meridian of India?', steps: ['It passes centrally near Mirzapur (UP) between India’s eastern and western extremes, giving one uniform Indian Standard Time.'], answer: 'It lies centrally between eastern and western India, giving one uniform Standard Time.' }],
          quiz: [{ q: 'What is the time lag from Gujarat to Arunachal Pradesh?', options: ['1 hour', '2 hours', '3 hours', '30 minutes'], correct: 1, explanation: 'Roughly 30° longitude difference creates a 2-hour sun-time lag.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Physical Features of India',
          summary: 'The Himalayan Mountains, Northern Plains, Peninsular Plateau, Indian Desert, Coastal Plains, and Islands.',
          formulas: ['3 Himalayan parallel ranges: Himadri (Great), Himachal (Lesser), Shiwaliks'],
          questions: [{ id: 'c9-geo-2-q1', exercise: 'NCERT Exercise • Q3(ii)', question: 'Name the three major divisions of the Himalayas from north to south.', steps: ['1. Great or Inner Himalayas (Himadri). 2. Himachal or Lesser Himalayas. 3. Outer Himalayas (Shiwaliks).'], answer: 'Himadri, Himachal, and Shiwaliks.' }],
          quiz: [{ q: 'Which mountain range is the youngest fold mountain system in India?', options: ['Aravalli', 'Vindhya', 'Himalayas', 'Satpura'], correct: 2, explanation: 'The Himalayas are geologically young fold mountains.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Drainage',
          summary: 'Himalayan rivers (Indus, Ganga, Brahmaputra), Peninsular rivers (Narmada, Tapi, Godavari, Mahanadi, Krishna, Kaveri), lakes, and river conservation.',
          formulas: ['Ganga + Brahmaputra form Sundarban Delta (world’s largest)', 'Dakshin Ganga: Godavari'],
          questions: [{ id: 'c9-geo-3-q1', exercise: 'NCERT Exercise • Q3', question: 'Discuss the significant difference between the Himalayan and the Peninsular rivers.', steps: ['Himalayan rivers are perennial (fed by snowmelt & rain) with long courses; Peninsular rivers are seasonal (rain-fed) with shorter, shallower courses.'], answer: 'Himalayan rivers are perennial and snow-fed; Peninsular rivers are seasonal and rain-fed.' }],
          quiz: [{ q: 'Which river is known as Dakshin Ganga?', options: ['Krishna', 'Kaveri', 'Godavari', 'Mahanadi'], correct: 2, explanation: 'Godavari is the largest Peninsular river and is called Dakshin Ganga.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Climate',
          summary: 'Weather vs climate, six climate controls, Indian monsoon onset & withdrawal, and four seasons of India.',
          formulas: ['Monsoon arrives in Kerala in early June', 'Mawsynram (Meghalaya) receives the highest average rainfall in the world'],
          questions: [{ id: 'c9-geo-4-q1', exercise: 'NCERT Exercise • Q2(i)', question: 'What are the controls affecting the climate of India?', steps: ['Latitude, altitude, pressure and wind system, distance from the sea, ocean currents, and relief features.'], answer: 'Latitude, altitude, pressure/winds, continentality, ocean currents, and relief.' }],
          quiz: [{ q: 'Why does India experience a monsoon type of climate?', options: ['Seasonal reversal of wind direction', 'Constant snowfall', 'Lack of oceans', 'Tundra vegetation'], correct: 0, explanation: 'Monsoon refers to the seasonal reversal in wind direction during a year.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Natural Vegetation and Wildlife',
          summary: 'Tropical evergreen, deciduous, thorn, montane, and mangrove forests, plus wildlife conservation & biosphere reserves.',
          formulas: ['Sundari trees thrive in Sundarbans Mangrove forests', 'Wildlife Protection Act in India: 1972'],
          questions: [{ id: 'c9-geo-5-q1', exercise: 'NCERT Exercise • Q2(ii)', question: 'Why has India a rich heritage of flora and fauna?', steps: ['Diverse relief (mountains, plains, deserts), varied soils, wide temperature/rainfall zones, and abundant sunlight support huge biodiversity.'], answer: 'Due to varied landforms, soils, climate zones, and abundant sunlight.' }],
          quiz: [{ q: 'Which forest type is the most widespread in India?', options: ['Tropical Evergreen', 'Tropical Deciduous (Monsoon)', 'Montane', 'Mangrove'], correct: 1, explanation: 'Tropical Deciduous forests cover the largest area in India.' }]
        },
        {
          id: 'ch6',
          number: 6,
          title: 'Population',
          summary: 'Population size & distribution, growth processes (birth rate, death rate, migration), age composition, literacy, and NPP 2000.',
          formulas: ['Population Density = Total Population / Total Land Area', 'India’s Census is conducted every 10 years'],
          questions: [{ id: 'c9-geo-6-q1', exercise: 'NCERT Exercise • Q2(i)', question: 'Why is the rate of population growth in India declining since 1981?', steps: ['Falling birth rates due to rising literacy (especially female education), better healthcare awareness, and family planning efforts.'], answer: 'Declining birth rates driven by education, healthcare, and family welfare awareness.' }],
          quiz: [{ q: 'Which is the primary factor changing population size besides birth and death rates?', options: ['Tourism', 'Migration', 'Weather', 'Elections'], correct: 1, explanation: 'Births, deaths, and migration are the three main components of population change.' }]
        }
      ]
    },
    {
      id: 'civics',
      name: 'Civics',
      book: 'Democratic Politics - I (5 Chapters)',
      icon: '⚖️',
      description: 'NCERT Class 9 Political Science (Civics): Democracy, Constitutional Design, Elections, Institutions & Rights.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'What is Democracy? Why Democracy?',
          summary: 'Features of democracy, arguments against & for democracy, and broader meaning of representative democracy.',
          formulas: ['Democracy: Rulers are elected by the people in free & fair elections'],
          questions: [{ id: 'c9-civ-1-q1', exercise: 'NCERT Exercise • Q5', question: 'Write four arguments in favour of democracy.', steps: ['More accountable government, improves quality of decision-making, resolves differences peacefully, and enhances dignity of citizens.'], answer: 'Accountability, better decisions, peaceful conflict resolution, and citizen dignity.' }],
          quiz: [{ q: 'In a democracy, final decision-making power must rest with:', options: ['Army generals', 'Those elected by the people', 'Monarchs', 'Foreign diplomats'], correct: 1, explanation: 'Elected representatives must hold supreme decision-making power.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'Constitutional Design',
          summary: 'Apartheid struggle in South Africa (Nelson Mandela), why we need a Constitution, making of Indian Constitution, and Preamble values.',
          formulas: ['Constituent Assembly President: Dr. Rajendra Prasad | Drafting Chair: Dr. B.R. Ambedkar'],
          questions: [{ id: 'c9-civ-2-q1', exercise: 'NCERT Exercise • Q3', question: 'What do the words "Secular" and "Republic" mean in the Preamble of the Indian Constitution?', steps: ['Secular: Citizens have complete freedom to follow any religion and the state has no official religion.', 'Republic: The head of the state is an elected person, not a hereditary monarch.'], answer: 'Secular: No official religion & equal freedom; Republic: Elected head of state.' }],
          quiz: [{ q: 'Who was the President of India’s Constituent Assembly?', options: ['Dr. B.R. Ambedkar', 'Dr. Rajendra Prasad', 'Jawaharlal Nehru', 'Mahatma Gandhi'], correct: 1, explanation: 'Dr. Rajendra Prasad chaired the Constituent Assembly.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Electoral Politics',
          summary: 'Why elections are needed, constituencies & reserved seats, voters’ list, nomination, campaigning, and independent Election Commission.',
          formulas: ['Universal Adult Franchise: Every citizen aged 18+ has one vote of equal value'],
          questions: [{ id: 'c9-civ-3-q1', exercise: 'NCERT Exercise • Q3', question: 'What makes an election democratic?', steps: ['One person one vote, real choices for voters, regular elections, the candidate preferred by people gets elected, and free & fair conduct.'], answer: 'Equal voting rights, real choices, regular intervals, and free & fair conduct.' }],
          quiz: [{ q: 'Who conducts free and fair elections in India?', options: ['Supreme Court', 'Parliament', 'Election Commission of India', 'Prime Minister'], correct: 2, explanation: 'The independent Election Commission of India conducts elections.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Working of Institutions',
          summary: 'Mandal Commission example, Parliament (Lok Sabha & Rajya Sabha), Political vs Permanent Executive, Prime Minister & Council of Ministers, and Judiciary.',
          formulas: ['Lok Sabha has greater power over Money Bills and No-Confidence Motions'],
          questions: [{ id: 'c9-civ-4-q1', exercise: 'NCERT Exercise • Q4', question: 'Why is the Lok Sabha more powerful than the Rajya Sabha?', steps: ['In a joint sitting Lok Sabha’s larger strength prevails, Money Bills can only originate in Lok Sabha, and the Council of Ministers is responsible to Lok Sabha.'], answer: 'Lok Sabha controls Money Bills, Council of Ministers, and has majority strength in joint sittings.' }],
          quiz: [{ q: 'Who is the head of the government in India’s Parliamentary system?', options: ['President', 'Prime Minister', 'Chief Justice', 'Speaker'], correct: 1, explanation: 'The Prime Minister is the head of government; the President is head of state.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Democratic Rights',
          summary: 'Life without rights (Guantanamo, Saudi Arabia, Kosovo), 6 Fundamental Rights in the Indian Constitution, Right to Constitutional Remedies, and PIL.',
          formulas: ['Dr. Ambedkar called Right to Constitutional Remedies (Art 32) the "heart and soul" of the Constitution'],
          questions: [{ id: 'c9-civ-5-q1', exercise: 'NCERT Exercise • Q3', question: 'Why did Dr. B.R. Ambedkar call the Right to Constitutional Remedies the heart and soul of our Constitution?', steps: ['Because without the right to move the Supreme Court or High Courts to enforce Fundamental Rights, the other rights would merely remain words on paper.'], answer: 'It makes all other Fundamental Rights enforceable through courts.' }],
          quiz: [{ q: 'Which Fundamental Right prohibits human trafficking and forced labour?', options: ['Right to Equality', 'Right against Exploitation', 'Right to Freedom', 'Cultural Rights'], correct: 1, explanation: 'Right against Exploitation (Articles 23–24) bans trafficking, begar, and child labour.' }]
        }
      ]
    },
    {
      id: 'economics',
      name: 'Economics',
      book: 'NCERT Class 9 Economics (4 Chapters)',
      icon: '💹',
      description: 'NCERT Class 9 Economics: Village Palampur, People as Resource, Poverty as a Challenge & Food Security in India.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The Story of Village Palampur',
          summary: 'Four factors of production (land, labour, physical capital, human capital), multiple cropping, Green Revolution, and non-farm activities.',
          formulas: ['4 Factors of Production: Land, Labour, Physical Capital (fixed & working), Human Capital'],
          questions: [{ id: 'c9-eco-1-q1', exercise: 'NCERT Exercise • Q4', question: 'What are the ways to increase farm production on the same piece of land?', steps: ['1. Multiple cropping (growing more than one crop in a year, e.g., jowar-bajra, potato, wheat). 2. Modern farming methods (HYV seeds, irrigation, fertilisers).'], answer: 'Multiple cropping and modern farming methods (HYV seeds, irrigation).' }],
          quiz: [{ q: 'Raw materials and money in hand are examples of:', options: ['Fixed capital', 'Working capital', 'Land', 'Human capital'], correct: 1, explanation: 'Tools/machines are fixed capital; raw materials & cash used up in production are working capital.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'People as Resource',
          summary: 'Human capital formation through education & health, economic activities (primary, secondary, tertiary), and seasonal/disguised/educated unemployment.',
          formulas: ['Investment in Education + Health + Training = Human Capital'],
          questions: [{ id: 'c9-eco-2-q1', exercise: 'NCERT Exercise • Q2', question: 'What is the role of education in human capital formation?', steps: ['Education builds knowledge and skills, boosts productivity and income, and creates a healthier, more aware society.'], answer: 'Education transforms population into productive human capital.' }],
          quiz: [{ q: 'Which type of unemployment is most common in urban educated youth?', options: ['Seasonal unemployment', 'Educated unemployment', 'Disguised only', 'None'], correct: 1, explanation: 'Many graduates struggle to find jobs matching their qualifications (educated unemployment).' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'Poverty as a Challenge',
          summary: 'Dimensions of poverty, poverty line, vulnerable groups, inter-state disparities, global trends, and anti-poverty programmes.',
          formulas: ['Calorie norm in India: 2400 kcal/day (Rural) & 2100 kcal/day (Urban)'],
          questions: [{ id: 'c9-eco-3-q1', exercise: 'NCERT Exercise • Q2', question: 'Identify the social and economic groups which are most vulnerable to poverty in India.', steps: ['Social groups: Scheduled Castes (SC) and Scheduled Tribes (ST). Economic groups: Rural agricultural labour households and urban casual labour households.'], answer: 'SC/ST households, rural landless farm labourers, and urban casual workers.' }],
          quiz: [{ q: 'Which scheme guarantees 100 days of wage employment per year to rural households?', options: ['PMGY', 'MGNREGA 2005', 'AAY', 'NFWP'], correct: 1, explanation: 'Mahatma Gandhi National Rural Employment Guarantee Act (2005).' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'Food Security in India',
          summary: 'Three dimensions of food security (availability, accessibility, affordability), Bengal famine (1943), Buffer Stock (FCI), MSP, PDS, and cooperatives.',
          formulas: ['Food Security = Availability + Accessibility + Affordability', 'Buffer Stock procured by FCI at MSP'],
          questions: [{ id: 'c9-eco-4-q1', exercise: 'NCERT Exercise • Q1', question: 'How is food security ensured in India?', steps: ['Through maintaining a Buffer Stock of wheat and rice via FCI at MSP and distributing subsidised grains across Fair Price Shops under the Public Distribution System (PDS).'], answer: 'Through Buffer Stock (FCI) and the Public Distribution System (PDS).' }],
          quiz: [{ q: 'Which body procures food grains for India’s Buffer Stock?', options: ['RBI', 'FCI (Food Corporation of India)', 'NABARD', 'SEBI'], correct: 1, explanation: 'Food Corporation of India (FCI) procures and stores buffer stock.' }]
        }
      ]
    },
    {
      id: 'english',
      name: 'English',
      book: 'Beehive & Moments (Class 9)',
      icon: '📖',
      description: 'Core Beehive prose & poems plus Moments supplementary chapters.',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'The Fun They Had',
          summary: 'Isaac Asimov’s story set in 2157 contrasting robotic home schooling with shared classrooms and real books.',
          formulas: ['Author: Isaac Asimov | Poem: The Road Not Taken (Robert Frost)'],
          questions: [{ id: 'c9-e-1-q1', exercise: 'Thinking about the Text • Q1', question: 'What kind of teachers did Margie and Tommy have?', steps: ['They had mechanical computer teachers with screens and slots inside their homes.'], answer: 'Mechanical (computer) teachers inside their homes.' }],
          quiz: [{ q: 'Where did Tommy find the real book?', options: ['Library', 'Attic', 'Bookshop', 'School'], correct: 1, explanation: 'He found it in the attic of his house.' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'The Sound of Music (Evelyn Glennie & Bismillah Khan)',
          summary: 'Inspiring journeys of deaf percussionist Evelyn Glennie and shehnai maestro Ustad Bismillah Khan.',
          formulas: ['Evelyn sensed music through vibrations in her body'],
          questions: [{ id: 'c9-e-2-q1', exercise: 'Thinking about the Text • Q2', question: 'How does Evelyn hear music?', steps: ['She feels sound vibrations through her bare feet, fingertips, and different parts of her body.'], answer: 'Through vibrations felt across her body and fingertips.' }],
          quiz: [{ q: 'Who spotted Evelyn’s musical potential and trained her to sense notes through her body?', options: ['Ron Forbes', 'Bismillah Khan', 'Ann Richlin', 'James Blades'], correct: 0, explanation: 'Percussionist Ron Forbes encouraged her to feel sound vibrations.' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'The Little Girl & A Truly Beautiful Mind',
          summary: 'Kezia’s changing bond with her strict father, and Albert Einstein’s life as a scientist and humanitarian.',
          formulas: ['Einstein’s Special Theory of Relativity (1905): E = mc²'],
          questions: [{ id: 'c9-e-3-q1', exercise: 'A Truly Beautiful Mind • Q1', question: 'Why did Einstein write a letter to Franklin Roosevelt?', steps: ['To warn that Nazi Germany might build and use an atomic bomb with devastating power.'], answer: 'To warn the US President about the danger of Germany developing an atomic bomb.' }],
          quiz: [{ q: 'What did Kezia make as a birthday gift for her father?', options: ['A card', 'A pin-cushion', 'A painting', 'A handkerchief'], correct: 1, explanation: 'She stitched a yellow silk pin-cushion, accidentally stuffing it with his speech papers.' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'My Childhood & Reach for the Top',
          summary: 'Dr. A.P.J. Abdul Kalam’s childhood in Rameswaram, plus inspiring stories of Santosh Yadav and Maria Sharapova.',
          formulas: ['Kalam’s hometown: Rameswaram | Santosh Yadav climbed Mt. Everest twice'],
          questions: [{ id: 'c9-e-4-q1', exercise: 'My Childhood • Q1', question: 'Who were Abdul Kalam’s school friends and what did they later become?', steps: ['Ramanadha Sastry (priest of Rameswaram temple), Aravindan (transport business), and Sivaprakasan (catering contractor for Southern Railways).'], answer: 'Ramanadha Sastry, Aravindan, and Sivaprakasan.' }],
          quiz: [{ q: 'Who was the first woman in the world to scale Mount Everest twice?', options: ['Bachendri Pal', 'Santosh Yadav', 'Arunima Sinha', 'Kalpana Chawla'], correct: 1, explanation: 'Santosh Yadav achieved this feat.' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'Kathmandu & If I Were You (Moments Highlights)',
          summary: 'Vikram Seth’s contrast between Pashupatinath and Baudhnath Stupa, Douglas James’s witty play, plus Moments stories.',
          formulas: ['Moments highlights: The Lost Child, The Happy Prince, The Last Leaf'],
          questions: [{ id: 'c9-e-5-q1', exercise: 'If I Were You • Q1', question: 'Why does the intruder choose Gerrard as the man whose identity he wants to take on?', steps: ['Gerrard resembled the intruder in build, lived alone in a secluded cottage, and rarely met anyone.'], answer: 'Because Gerrard looked like him, lived alone, and had few visitors.' }],
          quiz: [{ q: 'In "The Last Leaf", who painted the masterpiece leaf on the wall?', options: ['Sue', 'Johnsy', 'Behrman', 'The doctor'], correct: 2, explanation: 'Old artist Behrman painted the last leaf during a stormy night to save Johnsy’s will to live.' }]
        }
      ]
    },
    {
      id: 'hindi',
      name: 'Hindi',
      book: 'Kshitij Bhag 1 (क्षितिज भाग 1) व कृतिका',
      icon: '🪔',
      description: 'दो बैलों की कथा, ल्हासा की ओर, साँवले सपनों की याद, कबीर की साखियाँ, वाख और कृतिका पाठ।',
      chapters: [
        {
          id: 'ch1',
          number: 1,
          title: 'दो बैलों की कथा (प्रेमचंद)',
          summary: 'हीरा और मोती नामक दो बैलों की गहरी मित्रता, स्वाभिमान और आज़ादी के संघर्ष की कथा।',
          formulas: ['लेखक: मुंशी प्रेमचंद | मुख्य पात्र: हीरा, मोती, झूरी'],
          questions: [{ id: 'c9-h-1-q1', exercise: 'पाठ्यपुस्तक • प्रश्न 1', question: 'कांजीहौस में कैद पशुओं की हाजिरी क्यों ली जाती होगी?', steps: ['पशुओं की संख्या का हिसाब रखने और यह देखने के लिए कि कोई पशु भाग तो नहीं गया।'], answer: 'पशुओं की गिनती रखने और भागने की जाँच के लिए।' }],
          quiz: [{ q: 'हीरा और मोती किसके बैल थे?', options: ['गया के', 'झूरी के', 'भैरों के', 'दड़ियल के'], correct: 1, explanation: 'वे झूरी काछी के बैल थे।' }]
        },
        {
          id: 'ch2',
          number: 2,
          title: 'ल्हासा की ओर (राहुल सांकृत्यायन)',
          summary: '1929–30 में लेखक की तिब्बत यात्रा का रोचक यात्रा-वृत्तांत और वहाँ के समाज व संस्कृति का परिचय।',
          formulas: ['लेखक: राहुल सांकृत्यायन | विधा: यात्रा-वृत्तांत'],
          questions: [{ id: 'c9-h-2-q1', exercise: 'पाठ्यपुस्तक • प्रश्न 1', question: 'थोड़ला के आखिरी गाँव पहुँचने पर भिखमंगे के वेश में होने के बावजूद लेखक को ठहरने के लिए उचित स्थान मिला जबकि दूसरी यात्रा के समय भद्र वेश भी उन्हें उचित स्थान नहीं दिला सका। क्यों?', steps: ['पहली बार उनके साथ बौद्ध भिक्षु सुमति थे जिनकी वहाँ जान-पहचान थी; दूसरी बार वे शाम को पहुँचे जब लोग छङ् पीकर होश में नहीं थे।'], answer: 'पहली बार सुमति की जान-पहचान के कारण; दूसरी बार शाम का समय और लोगों के छङ् पिए होने के कारण।' }],
          quiz: [{ q: 'तिब्बत में चाय में क्या मिलाकर पी जाती है?', options: ['नींबू और चीनी', 'नमक और मक्खन', 'अदरक और गुड़', 'केसर'], correct: 1, explanation: 'तिब्बती चाय में मक्खन और नमक मिलाया जाता है।' }]
        },
        {
          id: 'ch3',
          number: 3,
          title: 'साँवले सपनों की याद व प्रेमचंद के फटे जूते',
          summary: 'पक्षी-विज्ञानी सालिम अली का व्यक्तिचित्र ("साँवले सपनों की याद") और हरिशंकर परसाई का व्यंग्य ("प्रेमचंद के फटे जूते")।',
          formulas: ['सालिम अली: "बर्ड वॉचर" | हरिशंकर परसाई: व्यंग्यकार'],
          questions: [{ id: 'c9-h-3-q1', exercise: 'साँवले सपनों की याद • प्रश्न 1', question: 'सालिम अली के अनुसार मनुष्य को प्रकृति की तरफ किस दृष्टि से देखना चाहिए?', steps: ['मनुष्य को प्रकृति की ओर पक्षियों, जंगलों और झरनों को प्रकृति की नज़रों से देखना चाहिए, न कि आदमी के स्वार्थ से।'], answer: 'प्रकृति को प्रकृति की अपनी दृष्टि से, संवेदनशीलता और संरक्षण की भावना से।' }],
          quiz: [{ q: 'सालिम अली की आत्मकथा का नाम क्या था?', options: ['बर्ड्स ऑफ इंडिया', 'फॉल ऑफ ए स्पैरो', 'विंग्स ऑफ फायर', 'साँवले सपने'], correct: 1, explanation: 'उनकी आत्मकथा "फॉल ऑफ ए स्पैरो" है।' }]
        },
        {
          id: 'ch4',
          number: 4,
          title: 'कबीर की साखियाँ एवं सबद, वाख, सवैये',
          summary: 'कबीर के दोहे व पद, कश्मीरी कवयित्री ललद्यद के वाख, और रसखान के कृष्ण-भक्ति सवैये।',
          formulas: ['संत कबीर (साखियाँ-सबद) | ललद्यद (वाख) | रसखान (सवैये)'],
          questions: [{ id: 'c9-h-4-q1', exercise: 'साखियाँ • प्रश्न 1', question: '"मानसरोवर" से कवि कबीर का क्या आशय है?', steps: ['मानसरोवर से आशय हृदय रूपी पवित्र सरोवर से है, जहाँ भक्त की आत्मा ईश्वर-भक्ति रूपी मोती चुगती है।'], answer: 'पवित्र मन या हृदय रूपी सरोवर।' }],
          quiz: [{ q: 'रसखान अगले जन्म में ग्वाला बनकर कहाँ बसना चाहते हैं?', options: ['अयोध्या', 'काशी', 'गोकुल (ब्रज)', 'मथुरा'], correct: 2, explanation: 'रसखान गोकुल और ब्रजभूमि में बसना चाहते हैं।' }]
        },
        {
          id: 'ch5',
          number: 5,
          title: 'कैदी और कोकिला, मेघ आए, बच्चे काम पर जा रहे हैं',
          summary: 'माखनलाल चतुर्वेदी की देशभक्ति कविता, सर्वेश्वर दयाल सक्सेना का प्रकृति चित्रण, और राजेश जोशी की बाल-श्रम पर मार्मिक कविता।',
          formulas: ['माखनलाल चतुर्वेदी: "कैदी और कोकिला" | राजेश जोशी: "बच्चे काम पर जा रहे हैं"'],
          questions: [{ id: 'c9-h-5-q1', exercise: 'कैदी और कोकिला • प्रश्न 1', question: 'कोयल की कूक सुनकर कवि की क्या प्रतिक्रिया थी?', steps: ['अर्धरात्रि में कोयल की चीख सुनकर कवि को लगा कि वह किसी संकट या क्रांति का संदेश लाई है या कैदियों की पीड़ा देखकर रो रही है।'], answer: 'कवि को लगा कि कोयल जेल में बंद स्वतंत्रता सेनानियों के लिए कोई संदेश या विद्रोह का स्वर लाई है।' }],
          quiz: [{ q: '"कैदी और कोकिला" कविता के कवि कौन हैं?', options: ['नागार्जुन', 'माखनलाल चतुर्वेदी', 'केदारनाथ अग्रवाल', 'सुमित्रानंदन पंत'], correct: 1, explanation: 'यह कविता माखनलाल चतुर्वेदी जी की प्रसिद्ध रचना है।' }]
        }
      ]
    }
  ]
};
