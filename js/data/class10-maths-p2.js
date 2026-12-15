export const class10MathsPart2 = [
  {
    id: 'ch6',
    number: 6,
    title: 'Triangles',
    summary: 'Similar figures, Basic Proportionality Theorem (Thales Theorem) & its converse, and triangle similarity criteria (AAA, SAS, SSS).',
    formulas: [
      'BPT (Thales Theorem): If DE ∥ BC in ΔABC, then AD / DB = AE / EC',
      'Converse of BPT: If AD / DB = AE / EC, then DE ∥ BC',
      'Similarity Criteria: AAA (AA), SAS, SSS'
    ],
    questions: [
      {
        id: 'c10-m-6-ex61-q1',
        exercise: 'Exercise 6.1 • Q1–Q3',
        question: 'Ex 6.1 Complete: Q1. Fill in the blanks: (i) All circles are ____ (ii) All squares are ____ (iii) All ____ triangles are similar (iv) Two polygons of same number of sides are similar if corresponding angles are ____ and corresponding sides are ____.  Q2. Two examples of similar & non-similar figures.  Q3. Check similarity of a square (3 cm) and rhombus (3 cm, non-90°).',
        concept: 'Two polygons with the same number of sides are similar iff corresponding angles are equal AND corresponding sides are proportional.',
        parts: [
          { label: 'Q1', title: 'Fill in the blanks', steps: [{ title: 'Answers', math: ['(i) similar', '(ii) similar', '(iii) equilateral', '(iv) equal, in the same ratio (proportional)'] }], result: 'similar, similar, equilateral, equal & proportional' },
          { label: 'Q2', title: 'Examples', steps: [{ title: 'Examples', text: 'Similar: Any two squares; any two equilateral triangles. Non-similar: A square and a rectangle; a circle and a triangle.' }], result: 'Similar vs Non-similar examples' },
          { label: 'Q3', title: 'Square vs Rhombus', steps: [{ title: 'Compare angles', text: 'Corresponding sides are in the same ratio (1.5 : 3 = 1 : 2), but corresponding angles are NOT equal (rhombus angles ≠ 90°).' }], result: 'Not similar' }
        ],
        answer: 'Q1: similar, similar, equilateral, equal & in same ratio  |  Q3: Not similar'
      },
      {
        id: 'c10-m-6-ex62-q1',
        exercise: 'Exercise 6.2 • Q1–Q2',
        question: 'Q1. In ΔABC, DE ∥ BC: (i) AD = 1.5 cm, DB = 3 cm, AE = 1 cm; find EC.  (ii) DB = 7.2 cm, AE = 1.8 cm, EC = 5.4 cm; find AD.  Q2. E and F are points on PQ and PR of ΔPQR; check whether EF ∥ QR for (i) PE=3.9, EQ=3, PF=3.6, FR=2.4  (ii) PE=4, QE=4.5, PF=8, RF=9  (iii) PQ=1.28, PR=2.56, PE=0.18, PF=0.36.',
        concept: 'BPT & Converse of BPT — DE ∥ BC ⇔ AD / DB = AE / EC.',
        parts: [
          { label: 'Q1', title: 'Find EC and AD using BPT', steps: [{ title: 'Apply AD/DB = AE/EC', math: ['(i) 1.5 / 3 = 1 / EC  ⇒  EC = 2 cm', '(ii) AD / 7.2 = 1.8 / 5.4 = 1/3  ⇒  AD = 2.4 cm'] }], result: '(i) EC = 2 cm, (ii) AD = 2.4 cm' },
          { label: 'Q2', title: 'Check EF ∥ QR using Converse of BPT', steps: [{ title: 'Compare PE/EQ with PF/FR', math: ['(i) 3.9/3 = 1.3 ≠ 3.6/2.4 = 1.5  ⇒  No', '(ii) 4/4.5 = 8/9 = PF/RF  ⇒  Yes (EF ∥ QR)', '(iii) 0.18/1.10 = 9/55 = 0.36/2.20  ⇒  Yes (EF ∥ QR)'] }], result: '(i) No, (ii) Yes, (iii) Yes' }
        ],
        answer: 'Q1: 2 cm, 2.4 cm  |  Q2: (i) No, (ii) Yes, (iii) Yes'
      },
      {
        id: 'c10-m-6-ex62-q2',
        exercise: 'Exercise 6.2 • Q3–Q10',
        question: 'Proofs using BPT & Converse of BPT: Q3. LM ∥ CB and LN ∥ CD ⇒ AM/AB = AN/AD.  Q4. DE ∥ AC and DF ∥ AE ⇒ BF/FE = BE/EC.  Q5. DE ∥ OQ and DF ∥ OR ⇒ EF ∥ QR.  Q9–Q10. ABCD trapezium ⇔ AO/BO = CO/DO.',
        concept: 'Apply BPT in two adjacent triangles sharing a common side ratio, then equate the common ratio.',
        parts: [
          { label: 'Q3–Q4', title: 'Transitivity via BPT', steps: [{ title: 'Equate common side ratios', math: ['Q3: AM/AB = AL/AC and AN/AD = AL/AC  ⇒  AM/AB = AN/AD', 'Q4: BF/FE = BD/DA (in ΔBAE) and BE/EC = BD/DA (in ΔBAC)  ⇒  BF/FE = BE/EC'] }], result: 'Proved ■' },
          { label: 'Q5–Q6', title: 'Show EF ∥ QR (and BC ∥ QR)', steps: [{ title: 'Use BPT then Converse', math: ['PE/EQ = PD/DO = PF/FR  ⇒  By Converse of BPT, EF ∥ QR'] }], result: 'Proved ■' },
          { label: 'Q9–Q10', title: 'Trapezium diagonal property', steps: [{ title: 'Draw EO ∥ AB through O meeting AD at E', math: ['In ΔDAB: AE/ED = BO/OD;  In ΔADC: AE/ED = AO/OC', '∴ AO/OC = BO/OD  ⇒  AO/BO = CO/DO'] }], result: 'Proved ■' }
        ],
        conclusionLabel: 'Hence Proved',
        answer: 'All BPT proofs (Q3–Q10) follow from matching common ratios and applying the Converse of BPT. ■'
      },
      {
        id: 'c10-m-6-ex63-q1',
        exercise: 'Exercise 6.3 • Q1–Q8',
        question: 'Ex 6.3 (Part A): Q2. ΔODC ~ ΔOBA, ∠BOC = 125°, ∠CDO = 70°; find ∠DOC, ∠DCO, ∠OAB.  Q3. Trapezium ABCD (AB ∥ DC) show OA/OC = OB/OD.  Q5. S, T on PR, QR with ∠P = ∠RTS; show ΔRPQ ~ ΔRTS.  Q7. Altitudes AD, CE intersect at P; show similarity pairs.  Q8. Parallelogram ABCD, E on AD produced, BE meets CD at F; show ΔABE ~ ΔCFB.',
        concept: 'Use AA, SAS, or SSS similarity criteria and CPST (corresponding parts of similar triangles).',
        parts: [
          { label: 'Q2', title: 'Find angles in ΔODC ~ ΔOBA', steps: [{ title: 'Linear pair + Triangle sum + Similarity', math: ['∠DOC = 180° − 125° = 55°', '∠DCO = 180° − (70° + 55°) = 55°', 'Since ΔODC ~ ΔOBA, ∠OAB = ∠OCD = 55°'] }], result: '∠DOC = 55°, ∠DCO = 55°, ∠OAB = 55°' },
          { label: 'Q3 & Q5', title: 'AA Similarity Proofs', steps: [{ title: 'Match two equal angle pairs', math: ['Q3: ∠OAB = ∠OCD (alt. int.), ∠AOB = ∠COD (vert. opp.) ⇒ ΔAOB ~ ΔCOD ⇒ OA/OC = OB/OD', 'Q5: ∠P = ∠RTS (given), ∠R = ∠R (common) ⇒ ΔRPQ ~ ΔRTS (AA)'] }], result: 'Proved by AA similarity ■' },
          { label: 'Q7 & Q8', title: 'Right angles & Parallelogram angles', steps: [{ title: 'Apply AA Criterion', math: ['Q7: 90° angles + vertically opposite/common angles give all 4 AA pairs', 'Q8: ∠A = ∠C (opp. angles of ||gm) & ∠AEB = ∠CBF (alt. int., AE∥BC) ⇒ ΔABE ~ ΔCFB'] }], result: 'Proved by AA similarity ■' }
        ],
        answer: 'Q2: 55°, 55°, 55°  |  Q3, Q5, Q7, Q8 proved by AA similarity.'
      },
      {
        id: 'c10-m-6-ex63-q2',
        exercise: 'Exercise 6.3 • Q9–Q16',
        question: 'Ex 6.3 (Part B): Q9. Right triangles ABC, AMP; prove ΔABC ~ ΔAMP and CA/PA = BC/MP.  Q12. Sides AB, BC, median AD proportional to PQ, QR, median PM; show ΔABC ~ ΔPQR.  Q15. Vertical pole 6 m casts shadow 4 m, tower casts shadow 28 m; find tower height.',
        concept: 'Corresponding sides of similar triangles are proportional; half of proportional sides remain in the same ratio (BD/QM = BC/QR).',
        parts: [
          { label: 'Q9', title: 'ΔABC ~ ΔAMP', steps: [{ title: 'AA Similarity', math: ['∠B = ∠M = 90°,  ∠A = ∠A (common) ⇒ ΔABC ~ ΔAMP ⇒ CA/PA = BC/MP'] }], result: 'Proved ■' },
          { label: 'Q12', title: 'Medians AD & PM', steps: [{ title: 'SSS then SAS', math: ['AB/PQ = BC/QR = (2BD)/(2QM) = BD/QM = AD/PM', 'By SSS: ΔABD ~ ΔPQM ⇒ ∠B = ∠Q', 'By SAS: ΔABC ~ ΔPQR'] }], result: 'Proved ■' },
          { label: 'Q15', title: 'Pole & Tower Shadow Problem', steps: [{ title: 'Similar right triangles from Sun’s rays', math: ['Height of tower / 28 = 6 / 4', 'Height = (6 × 28) / 4 = 42 m'] }], result: 'Height of tower = 42 m' }
        ],
        answer: 'Q9 & Q12 Proved ■  |  Q15: Height of tower = 42 m'
      }
    ],
    quiz: [
      { q: 'If DE ∥ BC in ΔABC with AD = 2 cm, DB = 4 cm, and AE = 3 cm, what is EC?', options: ['4 cm', '6 cm', '8 cm', '5 cm'], correct: 1, explanation: 'AD/DB = AE/EC ⇒ 2/4 = 3/EC ⇒ EC = 6 cm.' }
    ]
  },

  {
    id: 'ch7',
    number: 7,
    title: 'Coordinate Geometry',
    summary: 'Distance formula between two points and section formula (including midpoint formula) in the Cartesian plane.',
    formulas: [
      'Distance Formula: d = √[(x₂ − x₁)² + (y₂ − y₁)²]',
      'Section Formula (m₁ : m₂): P(x, y) = ((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂))',
      'Midpoint Formula: ((x₁ + x₂)/2, (y₁ + y₂)/2)'
    ],
    questions: [
      {
        id: 'c10-m-7-ex71-q1',
        exercise: 'Exercise 7.1 • Q1–Q5',
        question: 'Q1. Find distance between: (i) (2,3), (4,1)  (ii) (−5,7), (−1,3)  (iii) (a,b), (−a,−b).  Q2. Distance between (0,0) and (36,15).  Q3. Check collinearity of (1,5), (2,3), (−2,−11).  Q4. Check if (5,−2), (6,4), (7,−2) form an isosceles triangle.  Q5. Champa & Chameli square check for A(3,4), B(6,7), C(9,4), D(6,1).',
        concept: 'Distance Formula: d = √[(x₂ − x₁)² + (y₂ − y₁)²]. For collinearity, check if AB + BC = AC.',
        parts: [
          { label: 'Q1', title: 'Distances for 3 pairs', steps: [{ title: 'Apply Distance Formula', math: ['(i) √[(4−2)² + (1−3)²] = √(4 + 4) = 2√2', '(ii) √[(−1+5)² + (3−7)²] = √(16 + 16) = 4√2', '(iii) √[(−2a)² + (−2b)²] = 2√(a² + b²)'] }], result: '2√2, 4√2, 2√(a² + b²)' },
          { label: 'Q2', title: '(0, 0) and (36, 15)', steps: [{ title: 'Compute distance', math: ['√(36² + 15²) = √(1296 + 225) = √1521 = 39 units'] }], result: '39 units' },
          { label: 'Q3', title: 'Collinearity of A(1,5), B(2,3), C(−2,−11)', steps: [{ title: 'Compare AB + BC vs AC', math: ['AB = √5,  BC = √212,  AC = √265', 'AB + BC ≠ AC ⇒ Not collinear'] }], result: 'Not collinear' },
          { label: 'Q4–Q5', title: 'Isosceles Δ & Square ABCD', steps: [{ title: 'Check side lengths & diagonals', math: ['Q4: AB = √37, BC = √37, AC = 2 ⇒ AB = BC ⇒ Isosceles', 'Q5: AB = BC = CD = DA = 3√2 and AC = BD = 6 ⇒ Square (Champa is correct)'] }], result: 'Q4: Isosceles | Q5: Square (Champa correct)' }
        ],
        answer: 'Q1: 2√2, 4√2, 2√(a²+b²) | Q2: 39 | Q3: Not collinear | Q4: Yes | Q5: Champa is correct (Square)'
      },
      {
        id: 'c10-m-7-ex71-q2',
        exercise: 'Exercise 7.1 • Q6–Q10',
        question: 'Q6. Identify quadrilateral formed by: (i) (−1,−2),(1,0),(−1,2),(−3,0)  (ii) (−3,5),(3,1),(0,3),(−1,−4)  (iii) (4,5),(7,6),(4,3),(1,2).  Q7. Point on x-axis equidistant from (2,−5) and (−2,9).  Q8. Values of y if distance between P(2,−3) and Q(10,y) is 10.  Q9. Q(0,1) equidistant from P(5,−3) and R(x,6).  Q10. Relation between x and y equidistant from (3,6) and (−3,4).',
        concept: 'Equate squared distances PA² = PB² to eliminate square roots cleanly.',
        parts: [
          { label: 'Q6', title: 'Type of quadrilateral', steps: [{ title: 'Check sides & diagonals', math: ['(i) All sides 2√2, diagonals 4 = 4 ⇒ Square', '(ii) Points (−3,5), (0,3), (3,1) are collinear ⇒ No quadrilateral', '(iii) Opp. sides equal (√10 & 3√2), diagonals unequal ⇒ Parallelogram'] }], result: '(i) Square, (ii) None, (iii) Parallelogram' },
          { label: 'Q7', title: 'Point (x, 0) on x-axis', steps: [{ title: 'Equate PA² = PB²', math: ['(x − 2)² + 25 = (x + 2)² + 81', '−4x + 29 = 4x + 85  ⇒  −8x = 56  ⇒  x = −7'] }], result: '(−7, 0)' },
          { label: 'Q8', title: 'Distance PQ = 10', steps: [{ title: 'PQ² = 100', math: ['(10 − 2)² + (y + 3)² = 100  ⇒  (y + 3)² = 36', 'y + 3 = ±6  ⇒  y = 3 or y = −9'] }], result: 'y = 3 or −9' },
          { label: 'Q9–Q10', title: 'Q(0,1) equidistant & Relation between x, y', steps: [{ title: 'Equate squared distances', math: ['Q9: 5² + (−4)² = x² + 5² ⇒ x² = 16 ⇒ x = ±4; QR = √41, PR = √82 or 9√2', 'Q10: (x−3)²+(y−6)² = (x+3)²+(y−4)² ⇒ −12x − 4y + 20 = 0 ⇒ 3x + y − 5 = 0'] }], result: 'Q9: x = ±4 | Q10: 3x + y = 5' }
        ],
        answer: 'Q6: Square, None, Parallelogram | Q7: (−7,0) | Q8: 3, −9 | Q9: x=±4 | Q10: 3x + y = 5'
      },
      {
        id: 'c10-m-7-ex72-q1',
        exercise: 'Exercise 7.2 • Q1–Q5',
        question: 'Q1. Point dividing (−1,7) and (4,−3) in ratio 2:3.  Q2. Points of trisection of (4,−1) and (−2,−3).  Q3. Sports Day flags problem (Niharika 2nd line 1/4 of 100, Preet 8th line 1/5 of 100, Rashmi halfway).  Q4. Ratio in which (−1,6) divides (−3,10) and (6,−8).  Q5. Ratio in which x-axis divides A(1,−5) and B(−4,5) & coordinates.',
        concept: 'Section Formula: x = (m₁x₂ + m₂x₁)/(m₁ + m₂), y = (m₁y₂ + m₂y₁)/(m₁ + m₂).',
        parts: [
          { label: 'Q1', title: 'Ratio 2 : 3', steps: [{ title: 'Apply Section Formula', math: ['x = (2×4 + 3×−1)/5 = 5/5 = 1', 'y = (2×−3 + 3×7)/5 = 15/5 = 3'] }], result: '(1, 3)' },
          { label: 'Q2', title: 'Points of trisection (1:2 and 2:1)', steps: [{ title: 'Compute P(1:2) and Q(2:1)', math: ['P = ((−2 + 8)/3, (−3 − 2)/3) = (2, −5/3)', 'Q = ((−4 + 4)/3, (−6 − 1)/3) = (0, −7/3)'] }], result: '(2, −5/3) and (0, −7/3)' },
          { label: 'Q3', title: 'Sports Day Flags: G(2, 25) and R(8, 20)', steps: [{ title: 'Distance GR & Midpoint for Rashmi', math: ['GR = √[(8−2)² + (20−25)²] = √(36 + 25) = √61 m', 'Midpoint = ((2+8)/2, (25+20)/2) = (5, 22.5)'] }], result: 'Distance = √61 m; Rashmi on 5th line at 22.5 m' },
          { label: 'Q4–Q5', title: 'Find division ratio k : 1', steps: [{ title: 'Use k : 1 trick', math: ['Q4: −1 = (6k − 3)/(k + 1) ⇒ −k − 1 = 6k − 3 ⇒ 7k = 2 ⇒ Ratio 2 : 7', 'Q5: On x-axis, y = 0 ⇒ (5k − 5)/(k + 1) = 0 ⇒ k = 1 ⇒ Ratio 1 : 1, Point (−3/2, 0)'] }], result: 'Q4: 2 : 7 | Q5: 1 : 1, (−3/2, 0)' }
        ],
        answer: 'Q1: (1,3) | Q2: (2,−5/3), (0,−7/3) | Q3: √61 m, (5, 22.5) | Q4: 2:7 | Q5: 1:1, (−3/2, 0)'
      },
      {
        id: 'c10-m-7-ex72-q2',
        exercise: 'Exercise 7.2 • Q6–Q10',
        question: 'Q6. Vertices of parallelogram (1,2), (4,y), (x,6), (3,5); find x, y.  Q7. Diameter AB with centre (2,−3) and B(1,4); find A.  Q8. A(−2,−2), B(2,−4), find P such that AP = (3/7)AB.  Q9. Points dividing A(−2,2) and B(2,8) into 4 equal parts.  Q10. Area of rhombus with vertices (3,0), (4,5), (−1,4), (−2,−1).',
        concept: 'Diagonals of a parallelogram bisect each other (same midpoint). Area of rhombus = ½ × d₁ × d₂.',
        parts: [
          { label: 'Q6', title: 'Parallelogram midpoints equal', steps: [{ title: 'Midpoint of AC = Midpoint of BD', math: ['(1 + x)/2 = (4 + 3)/2  ⇒  x = 6', '(2 + 6)/2 = (y + 5)/2  ⇒  y = 3'] }], result: 'x = 6, y = 3' },
          { label: 'Q7', title: 'Centre (2, −3) is midpoint of A(x, y) and B(1, 4)', steps: [{ title: 'Midpoint formula', math: ['(x + 1)/2 = 2 ⇒ x = 3;  (y + 4)/2 = −3 ⇒ y = −10'] }], result: 'A(3, −10)' },
          { label: 'Q8', title: 'AP = (3/7)AB ⇒ AP : PB = 3 : 4', steps: [{ title: 'Apply Section Formula (3 : 4)', math: ['x = (3(2) + 4(−2))/7 = −2/7', 'y = (3(−4) + 4(−2))/7 = −20/7'] }], result: 'P(−2/7, −20/7)' },
          { label: 'Q9–Q10', title: '4 equal parts & Area of Rhombus', steps: [{ title: 'Midpoints & Diagonal distances', math: ['Q9: Midpoint Q = (0, 5); Mid(AQ) = (−1, 7/2); Mid(QB) = (1, 13/2)', 'Q10: d₁ = AC = √[(−1−3)² + (4−0)²] = 4√2; d₂ = BD = √[(−2−4)² + (−1−5)²] = 6√2', 'Area = ½ × 4√2 × 6√2 = 24 sq units'] }], result: 'Q9: (−1, 7/2), (0, 5), (1, 13/2) | Q10: 24 sq units' }
        ],
        answer: 'Q6: x=6, y=3 | Q7: (3,−10) | Q8: (−2/7, −20/7) | Q9: (−1,3.5), (0,5), (1,6.5) | Q10: 24 sq units'
      }
    ],
    quiz: [
      { q: 'Distance of point P(3, 4) from the origin (0, 0) is:', options: ['7', '5', '1', '25'], correct: 1, explanation: '√(3² + 4²) = 5.' }
    ]
  },

  {
    id: 'ch8',
    number: 8,
    title: 'Introduction to Trigonometry',
    summary: 'Trigonometric ratios, standard values (0°, 30°, 45°, 60°, 90°), and fundamental trigonometric identities.',
    formulas: [
      'sin θ = P/H | cos θ = B/H | tan θ = P/B',
      'sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ'
    ],
    questions: [
      {
        id: 'c10-m-8-ex81-q1',
        exercise: 'Exercise 8.1 • Q1–Q5',
        question: 'Q1. In ΔABC right-angled at B, AB = 24 cm, BC = 7 cm; find (i) sin A, cos A (ii) sin C, cos C.  Q2. In right ΔPQR, PQ = 12 cm, PR = 13 cm; find tan P − cot R.  Q3. If sin A = 3/4, calculate cos A and tan A.  Q4. Given 15 cot A = 8, find sin A and sec A.  Q5. Given sec θ = 13/12, calculate all other trigonometric ratios.',
        concept: 'Use Pythagoras Theorem to find the missing side of the right triangle, then evaluate ratios.',
        parts: [
          { label: 'Q1', title: 'AB = 24, BC = 7 ⇒ AC = 25', steps: [{ title: 'Evaluate ratios', math: ['(i) sin A = 7/25, cos A = 24/25', '(ii) sin C = 24/25, cos C = 7/25'] }], result: '7/25, 24/25 and 24/25, 7/25' },
          { label: 'Q2', title: 'PQ = 12, PR = 13 ⇒ QR = 5', steps: [{ title: 'Find tan P and cot R', math: ['tan P = 5/12,  cot R = 5/12', 'tan P − cot R = 5/12 − 5/12 = 0'] }], result: '0' },
          { label: 'Q3', title: 'sin A = 3/4 ⇒ P = 3k, H = 4k, B = √7k', steps: [{ title: 'Find cos A and tan A', math: ['cos A = √7 / 4,  tan A = 3 / √7'] }], result: 'cos A = √7/4, tan A = 3/√7' },
          { label: 'Q4–Q5', title: 'cot A = 8/15 and sec θ = 13/12', steps: [{ title: 'Pythagorean triplets (8,15,17) and (5,12,13)', math: ['Q4: H = 17k ⇒ sin A = 15/17, sec A = 17/8', 'Q5: P = 5k ⇒ sin θ = 5/13, cos θ = 12/13, tan θ = 5/12, cot θ = 12/5, cosec θ = 13/5'] }], result: 'Q4: 15/17, 17/8 | Q5: All 5 ratios' }
        ],
        answer: 'Q1: 7/25, 24/25 | Q2: 0 | Q3: √7/4, 3/√7 | Q4: 15/17, 17/8 | Q5: 5/13, 12/13, 5/12, 12/5, 13/5'
      },
      {
        id: 'c10-m-8-ex81-q2',
        exercise: 'Exercise 8.1 • Q6–Q11',
        question: 'Q6. If ∠A and ∠B are acute angles with cos A = cos B, show ∠A = ∠B.  Q7. If cot θ = 7/8, evaluate (1+sinθ)(1−sinθ)/(1+cosθ)(1−cosθ) and cot²θ.  Q8. If 3 cot A = 4, check whether (1−tan²A)/(1+tan²A) = cos²A − sin²A.  Q9. In ΔABC (∠B=90°), tan A = 1/√3; find sinA cosC + cosA sinC and cosA cosC − sinA sinC.  Q10. In ΔPQR (∠Q=90°), PR + QR = 25, PQ = 5; find sin P, cos P, tan P.',
        concept: 'Simplify algebraic identities or solve right-triangle sides via Pythagoras Theorem.',
        parts: [
          { label: 'Q6', title: 'cos A = cos B ⇒ ∠A = ∠B', steps: [{ title: 'In right ΔABC (∠C = 90°)', math: ['cos A = AC/AB,  cos B = BC/AB', 'cos A = cos B ⇒ AC = BC ⇒ ∠A = ∠B (angles opp. equal sides)'] }], result: 'Proved ∠A = ∠B ■' },
          { label: 'Q7', title: 'cot θ = 7/8', steps: [{ title: 'Simplify expression', math: ['(1 − sin²θ)/(1 − cos²θ) = cos²θ / sin²θ = cot²θ = (7/8)² = 49/64'] }], result: '(i) 49/64, (ii) 49/64' },
          { label: 'Q8', title: 'cot A = 4/3 ⇒ tan A = 3/4', steps: [{ title: 'Compare LHS and RHS', math: ['LHS = (1 − 9/16)/(1 + 9/16) = 7/25', 'RHS = (4/5)² − (3/5)² = 16/25 − 9/25 = 7/25 ⇒ Equal (Yes)'] }], result: 'Yes, both equal 7/25' },
          { label: 'Q9–Q10', title: 'Q9 (A = 30°, C = 60°) & Q10 (PQ = 5, PR + QR = 25)', steps: [{ title: 'Evaluate', math: ['Q9: (i) sin30°cos60° + cos30°sin60° = 1/4 + 3/4 = 1; (ii) √3/4 − √3/4 = 0', 'Q10: PR² = 5² + (25−PR)² ⇒ 50 PR = 650 ⇒ PR = 13, QR = 12 ⇒ sinP=12/13, cosP=5/13, tanP=12/5'] }], result: 'Q9: 1, 0 | Q10: 12/13, 5/13, 12/5' }
        ],
        answer: 'Q6: Proved | Q7: 49/64 | Q8: Yes (7/25) | Q9: 1, 0 | Q10: 12/13, 5/13, 12/5'
      },
      {
        id: 'c10-m-8-ex82-q1',
        exercise: 'Exercise 8.2 • Q1–Q4',
        question: 'Q1. Evaluate: (i) sin60°cos30° + sin30°cos60°  (ii) 2tan²45° + cos²30° − sin²60°  (iii) cos45°/(sec30° + cosec30°)  (iv) (sin30° + tan45° − cosec60°)/(sec30° + cos60° + cot45°)  (v) (5cos²60° + 4sec²30° − tan²45°)/(sin²30° + cos²30°).  Q2. MCQs.  Q3. tan(A+B)=√3, tan(A−B)=1/√3; find A and B.',
        concept: 'Substitute exact standard values for 30°, 45°, and 60° carefully and rationalise denominators.',
        parts: [
          { label: 'Q1 (i–iii)', title: 'Standard angle evaluations', steps: [{ title: 'Substitute values', math: ['(i) (√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 1', '(ii) 2(1)² + (√3/2)² − (√3/2)² = 2', '(iii) (1/√2)/(2/√3 + 2) = √3 / [2√2(1 + √3)] = (3√2 − √6) / 8'] }], result: '(i) 1, (ii) 2, (iii) (3√2 − √6)/8' },
          { label: 'Q1 (iv–v)', title: 'Complex fraction evaluations', steps: [{ title: 'Substitute & simplify', math: ['(iv) (3/2 − 2/√3)/(2/√3 + 3/2) = (3√3 − 4)/(3√3 + 4) = (43 − 24√3)/11', '(v) [5(1/4) + 4(4/3) − 1] / (1/4 + 3/4) = (5/4 + 16/3 − 1) / 1 = 67/12'] }], result: '(iv) (43 − 24√3)/11, (v) 67/12' },
          { label: 'Q2', title: 'Choose correct options', steps: [{ title: 'Evaluate each MCQ', math: ['(i) 2(1/√3)/(1+1/3) = √3/2 = sin 60° (A)', '(ii) (1 − 1)/(1 + 1) = 0 (D)', '(iii) sin 0° = 2 sin 0° = 0 ⇒ A = 0° (A)', '(iv) 2(1/√3)/(1 − 1/3) = √3 = tan 60° (C)'] }], result: '(i) A, (ii) D, (iii) A, (iv) C' },
          { label: 'Q3', title: 'tan(A + B) = √3 and tan(A − B) = 1/√3', steps: [{ title: 'Solve linear equations', math: ['A + B = 60° and A − B = 30°', '2A = 90°  ⇒  A = 45°,  B = 15°'] }], result: 'A = 45°, B = 15°' }
        ],
        answer: 'Q1: 1, 2, (3√2−√6)/8, (43−24√3)/11, 67/12 | Q2: A, D, A, C | Q3: 45°, 15°'
      },
      {
        id: 'c10-m-8-ex83-q1',
        exercise: 'Exercise 8.3 • Q1–Q4',
        question: 'Q1. Express sin A, sec A, tan A in terms of cot A.  Q2. Write all trigonometric ratios of ∠A in terms of sec A.  Q3. MCQs (9sec²A−9tan²A, etc.).  Q4. Prove all 10 fundamental identities (i) to (x).',
        concept: 'Convert expressions to sin θ and cos θ or use sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, 1 + cot²θ = cosec²θ.',
        parts: [
          { label: 'Q1–Q2', title: 'Conversions via Identities', steps: [{ title: 'In terms of cot A', math: ['sin A = 1 / √(1 + cot²A),  sec A = √(1 + cot²A)/cot A,  tan A = 1/cot A'] }], result: 'Converted cleanly' },
          { label: 'Q3', title: '4 Identity MCQs', steps: [{ title: 'Evaluate', math: ['(i) 9(sec²A − tan²A) = 9 (B)', '(ii) (1 + sin/cos + 1/cos)(1 + cos/sin − 1/sin) = 2 (C)', '(iii) ((1 + sin A)/cos A)(1 − sin A) = cos²A / cos A = cos A (D)', '(iv) sec²A / cosec²A = tan²A (D)'] }], result: '(i) B, (ii) C, (iii) D, (iv) D' },
          { label: 'Q4 (i–v)', title: 'Prove Identities (i) to (v)', steps: [{ title: 'Convert to sin/cos & simplify LHS = RHS', math: ['(i) (1−cosθ)² / sin²θ = (1−cosθ)² / (1−cos²θ) = (1−cosθ)/(1+cosθ)', '(ii) [cos²A + (1+sinA)²] / [cosA(1+sinA)] = 2(1+sinA) / [cosA(1+sinA)] = 2 sec A', '(iv) (cosA + 1) = (1 − cos²A)/(1 − cosA) = sin²A/(1 − cosA)'] }], result: 'Proved (i)–(v) ■' },
          { label: 'Q4 (vi–x)', title: 'Prove Identities (vi) to (x)', steps: [{ title: 'Rationalise / Expand', math: ['(vi) √[(1+sinA)² / cos²A] = (1+sinA)/cosA = sec A + tan A', '(vii) [sinθ(1−2sin²θ)] / [cosθ(2cos²θ−1)] = tanθ (since 1−2sin²θ = 2cos²θ−1)', '(viii) sin²A + cosec²A + 2 + cos²A + sec²A + 2 = 5 + (1+cot²A) + (1+tan²A) = 7 + tan²A + cot²A', '(x) (1+tan²A)/(1+cot²A) = tan²A and [(1−tanA)/(1−1/tanA)]² = (−tanA)² = tan²A'] }], result: 'Proved (vi)–(x) ■' }
        ],
        conclusionLabel: 'Hence Proved',
        answer: 'All conversions, MCQs (B, C, D, D), and 10 trigonometric identities proved. ■'
      }
    ],
    quiz: [
      { q: 'What is the value of 9 sec²A − 9 tan²A?', options: ['1', '9', '8', '0'], correct: 1, explanation: '9(sec²A − tan²A) = 9(1) = 9.' }
    ]
  },

  {
    id: 'ch9',
    number: 9,
    title: 'Some Applications of Trigonometry',
    summary: 'Solving real-world heights and distances problems using angles of elevation and depression.',
    formulas: [
      'tan 30° = 1/√3 | tan 45° = 1 | tan 60° = √3',
      'sin 30° = 1/2 | sin 60° = √3/2'
    ],
    questions: [
      {
        id: 'c10-m-9-ex91-q1',
        exercise: 'Exercise 9.1 • Q1–Q5',
        question: 'Q1. 20 m rope at 30° to ground; find pole height.  Q2. Broken tree touches ground 8 m from base at 30°; find original height.  Q3. Two slides (1.5 m at 30°, 3 m at 60°); find lengths.  Q4. Tower elevation 30° at 30 m away; find height.  Q5. Kite at 60 m height, string at 60°; find string length.',
        concept: 'Draw the right triangle, identify known & unknown sides relative to the angle, and pick sin, cos, or tan.',
        parts: [
          { label: 'Q1', title: 'Rope = 20 m, θ = 30°', steps: [{ title: 'Use sin 30° = h / 20', math: ['1/2 = h / 20  ⇒  h = 10 m'] }], result: '10 m' },
          { label: 'Q2', title: 'Broken tree (Base = 8 m, θ = 30°)', steps: [{ title: 'Original height = Standing part + Broken hypotenuse', math: ['Standing = 8 tan 30° = 8/√3 m;  Broken = 8 / cos 30° = 16/√3 m', 'Total height = 24/√3 = 8√3 m'] }], result: '8√3 m' },
          { label: 'Q3', title: 'Two park slides', steps: [{ title: 'Use sin 30° and sin 60°', math: ['Younger: 1.5 / sin 30° = 3 m', 'Elder: 3 / sin 60° = 6 / √3 = 2√3 m'] }], result: '3 m and 2√3 m' },
          { label: 'Q4–Q5', title: 'Tower height & Kite string', steps: [{ title: 'Apply tan 30° and sin 60°', math: ['Q4: h = 30 tan 30° = 30/√3 = 10√3 m', 'Q5: l = 60 / sin 60° = 120/√3 = 40√3 m'] }], result: 'Q4: 10√3 m | Q5: 40√3 m' }
        ],
        answer: 'Q1: 10 m | Q2: 8√3 m | Q3: 3 m, 2√3 m | Q4: 10√3 m | Q5: 40√3 m'
      },
      {
        id: 'c10-m-9-ex91-q2',
        exercise: 'Exercise 9.1 • Q6–Q10',
        question: 'Q6. 1.5 m boy walks toward 30 m building (30° → 60°); find distance walked.  Q7. Transmission tower on 20 m building (45° & 60°); find tower height.  Q8. 1.6 m statue on pedestal (45° & 60°); find pedestal height.  Q9. Tower 50 m (60° & 30°); find building height.  Q10. Two equal poles across 80 m road (60° & 30°); find pole height & distances.',
        concept: 'Solve the two overlapping right triangles sharing a common height or horizontal base.',
        parts: [
          { label: 'Q6', title: 'Boy walking (effective height = 30 − 1.5 = 28.5 m)', steps: [{ title: 'Difference of horizontal distances', math: ['d = 28.5(cot 30° − cot 60°) = 28.5(√3 − 1/√3) = 28.5(2/√3) = 19√3 m'] }], result: '19√3 m' },
          { label: 'Q7', title: 'Transmission tower on 20 m building', steps: [{ title: 'Base = 20 / tan 45° = 20 m', math: ['20 + h = 20 tan 60° = 20√3  ⇒  h = 20(√3 − 1) m'] }], result: '20(√3 − 1) m' },
          { label: 'Q8', title: '1.6 m statue on pedestal of height h', steps: [{ title: 'Base = h (from 45°)', math: ['(h + 1.6)/h = √3  ⇒  h(√3 − 1) = 1.6  ⇒  h = 0.8(√3 + 1) m'] }], result: '0.8(√3 + 1) m' },
          { label: 'Q9–Q10', title: 'Tower–Building & Two Poles', steps: [{ title: 'Set up tan equations', math: ['Q9: Base = 50/√3 ⇒ Building h = (50/√3) tan 30° = 50/3 = 16⅔ m', 'Q10: h = x√3 = (80−x)/√3 ⇒ 3x = 80 − x ⇒ x = 20 m, 60 m; h = 20√3 m'] }], result: 'Q9: 16⅔ m | Q10: h = 20√3 m, 20 m & 60 m' }
        ],
        answer: 'Q6: 19√3 m | Q7: 20(√3−1) m | Q8: 0.8(√3+1) m | Q9: 16⅔ m | Q10: 20√3 m, (20 m, 60 m)'
      },
      {
        id: 'c10-m-9-ex91-q3',
        exercise: 'Exercise 9.1 • Q11–Q15',
        question: 'Q11. TV tower on canal bank (60° and 30° at 20 m away); find height & width.  Q12. From 7 m building, cable tower top 60°, foot depression 45°; find tower height.  Q13. From 75 m lighthouse, two ships at 30° & 45°; find distance between ships.  Q14. 1.2 m girl spots balloon at 88.2 m height (60° → 30°); find distance travelled.  Q15. Car approaching tower with uniform speed (30° → 60° in 6 s); find remaining time.',
        concept: 'Use alternate interior angles to convert angles of depression into elevation angles.',
        parts: [
          { label: 'Q11', title: 'TV tower & canal width x', steps: [{ title: 'h = x√3 and h = (x + 20)/√3', math: ['3x = x + 20  ⇒  x = 10 m,  h = 10√3 m'] }], result: 'Height = 10√3 m, Width = 10 m' },
          { label: 'Q12', title: 'Cable tower height from 7 m building', steps: [{ title: 'Distance between them = 7 m (45°)', math: ['Tower height = 7 + 7√3 = 7(√3 + 1) m'] }], result: '7(√3 + 1) m' },
          { label: 'Q13–Q14', title: 'Two ships & Moving balloon', steps: [{ title: 'Subtract cotangent distances', math: ['Q13: 75(√3 − 1) m', 'Q14: Vertical height = 88.2 − 1.2 = 87 m ⇒ Distance = 87(√3 − 1/√3) = 58√3 m'] }], result: 'Q13: 75(√3−1) m | Q14: 58√3 m' },
          { label: 'Q15', title: 'Car approaching tower', steps: [{ title: 'Let remaining distance = x, speed = v', math: ['h = x√3;  Total distance = h√3 = 3x ⇒ Covered distance = 3x − x = 2x in 6 s', 'Time for remaining x = 6 / 2 = 3 seconds'] }], result: '3 seconds' }
        ],
        answer: 'Q11: 10√3 m, 10 m | Q12: 7(√3+1) m | Q13: 75(√3−1) m | Q14: 58√3 m | Q15: 3 seconds'
      }
    ],
    quiz: [
      { q: 'If the shadow of a vertical pole equals its height, the Sun’s angle of elevation is:', options: ['30°', '45°', '60°', '90°'], correct: 1, explanation: 'tan θ = 1 ⇒ θ = 45°.' }
    ]
  },

  {
    id: 'ch10',
    number: 10,
    title: 'Circles',
    summary: 'Tangent to a circle, Theorem 10.1 (radius ⊥ tangent), and Theorem 10.2 (equal tangents from an external point).',
    formulas: [
      'Theorem 10.1: Tangent at any point of a circle is perpendicular to the radius through the point of contact',
      'Theorem 10.2: Lengths of two tangents from an external point to a circle are equal'
    ],
    questions: [
      {
        id: 'c10-m-10-ex101-q1',
        exercise: 'Exercise 10.1 • Q1–Q4',
        question: 'Ex 10.1 Complete: Q1. How many tangents can a circle have?  Q2. Fill in the blanks (intersecting points, secant, parallel tangents, point of contact).  Q3. Tangent PQ at P (radius 5 cm) meets OQ = 12 cm; find PQ.  Q4. Draw a circle and two lines parallel to a given line (one tangent, one secant).',
        concept: 'A tangent touches a circle at exactly one point (point of contact) and is perpendicular to the radius.',
        parts: [
          { label: 'Q1', title: 'Number of tangents', steps: [{ title: 'Reason', text: 'A circle has infinitely many points on its circumference, so it can have infinitely many tangents.' }], result: 'Infinitely many' },
          { label: 'Q2', title: 'Fill in the blanks', steps: [{ title: 'Answers', math: ['(i) one', '(ii) secant', '(iii) two', '(iv) point of contact'] }], result: 'one, secant, two, point of contact' },
          { label: 'Q3', title: 'Find length PQ (OP = 5, OQ = 12)', steps: [{ title: 'Right ΔOPQ (∠P = 90°)', math: ['PQ² = OQ² − OP² = 12² − 5² = 144 − 25 = 119  ⇒  PQ = √119 cm'] }], result: '(D) √119 cm' }
        ],
        answer: 'Q1: Infinitely many | Q2: one, secant, two, point of contact | Q3: √119 cm (D)'
      },
      {
        id: 'c10-m-10-ex102-q1',
        exercise: 'Exercise 10.2 • Q1–Q7',
        question: 'Ex 10.2 (Part A): Q1. Tangent length 24 cm, OQ = 25 cm; find radius.  Q2. ∠POQ = 110°; find ∠PTQ.  Q3. Tangents PA, PB inclined at 80°; find ∠POA.  Q4–Q5. Diameter tangents parallel & perpendicular at contact passes through centre.  Q6. Tangent from A (OA = 5 cm) is 4 cm; find radius.  Q7. Concentric circles radii 5 cm and 3 cm; find chord of larger circle touching smaller circle.',
        concept: 'In tangent quadrilateral OPTQ, ∠P = ∠Q = 90°, so ∠POQ + ∠PTQ = 180°.',
        parts: [
          { label: 'Q1–Q3', title: 'MCQs (Q1, Q2, Q3)', steps: [{ title: 'Apply Pythagoras & angle sum', math: ['Q1: r = √(25² − 24²) = √49 = 7 cm (A)', 'Q2: ∠PTQ = 180° − 110° = 70° (B)', 'Q3: ∠OPA = 90°, ∠APO = 40° ⇒ ∠POA = 50° (A)'] }], result: 'Q1: 7 cm (A) | Q2: 70° (B) | Q3: 50° (A)' },
          { label: 'Q4–Q5', title: 'Proofs', steps: [{ title: 'Theorem 10.1', math: ['Q4: Both tangents make 90° with diameter ⇒ alternate interior angles 90° = 90° ⇒ Parallel', 'Q5: If another line is perpendicular at contact, it coincides with radius through centre'] }], result: 'Proved ■' },
          { label: 'Q6–Q7', title: 'Radius & Concentric Chord', steps: [{ title: 'Right triangle calculation', math: ['Q6: r = √(5² − 4²) = 3 cm', 'Q7: Half-chord = √(5² − 3²) = 4 cm ⇒ Full chord = 2 × 4 = 8 cm'] }], result: 'Q6: 3 cm | Q7: 8 cm' }
        ],
        answer: 'Q1: 7 cm | Q2: 70° | Q3: 50° | Q4–5: Proved | Q6: 3 cm | Q7: 8 cm'
      },
      {
        id: 'c10-m-10-ex102-q2',
        exercise: 'Exercise 10.2 • Q8–Q13',
        question: 'Ex 10.2 (Part B): Q8. Circumscribed quad ABCD: prove AB + CD = AD + BC.  Q9. Parallel tangents XY, X′Y′ and tangent AB; prove ∠AOB = 90°.  Q10. Angle between tangents + central angle = 180°.  Q11. Parallelogram circumscribing a circle is a rhombus.  Q12. ΔABC circumscribes circle of radius 4 cm (BD = 8, DC = 6); find AB and AC.  Q13. Opposite sides of circumscribed quad subtend supplementary angles at centre.',
        concept: 'Apply Theorem 10.2 (equal tangents from each vertex) to equate tangent segments around the polygon.',
        parts: [
          { label: 'Q8 & Q11', title: 'AB + CD = AD + BC & Parallelogram is Rhombus', steps: [{ title: 'Equate tangent segments from A, B, C, D', math: ['AP = AS, BP = BQ, CR = CQ, DR = DS', 'Add all 4: (AP+BP)+(CR+DR) = (AS+DS)+(BQ+CQ)  ⇒  AB + CD = AD + BC', 'Q11: For ||gm AB = CD and AD = BC ⇒ 2AB = 2AD ⇒ AB = AD ⇒ Rhombus'] }], result: 'Proved ■' },
          { label: 'Q9, Q10, Q13', title: 'Angle Proofs', steps: [{ title: 'Congruence & Quadrilateral angle sum', math: ['Q9: ΔOPA ≅ ΔOCA & ΔOQB ≅ ΔOCB ⇒ ∠AOB = ½(180°) = 90°', 'Q10: 360° − 90° − 90° = 180° (Supplementary)', 'Q13: 8 equal half-angles around O sum to 360° ⇒ pair of opposite angles = 180°'] }], result: 'Proved ■' },
          { label: 'Q12', title: 'Find AB and AC (BD = 8, DC = 6, r = 4)', steps: [{ title: 'Equate Area of ΔABC by Heron’s formula and 3 triangles', math: ['Let AF = AE = x ⇒ sides are a = 14, b = x + 6, c = x + 8, s = x + 14', 'Area = √[(x+14)(x)(6)(8)] = ½·r·(a+b+c) = 4(x + 14)', '48x(x + 14) = 16(x + 14)²  ⇒  3x = x + 14  ⇒  x = 7', 'AB = 7 + 8 = 15 cm,  AC = 7 + 6 = 13 cm'] }], result: 'AB = 15 cm, AC = 13 cm' }
        ],
        answer: 'Q8–Q11, Q13: Proved ■  |  Q12: AB = 15 cm, AC = 13 cm'
      }
    ],
    quiz: [
      { q: 'How many tangents can a circle have?', options: ['1', '2', '4', 'Infinitely many'], correct: 3, explanation: 'A circle has infinitely many points, hence infinitely many tangents.' }
    ]
  }
];
