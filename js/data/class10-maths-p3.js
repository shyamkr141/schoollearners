export const class10MathsPart3 = [
  {
    id: 'ch11',
    number: 11,
    title: 'Areas Related to Circles',
    summary: 'Length of an arc, area of minor & major sectors, and area of minor & major segments of a circle.',
    formulas: [
      'Length of arc (angle θ) = (θ / 360°) × 2πr',
      'Area of sector = (θ / 360°) × πr²',
      'Area of segment = Area of sector − Area of corresponding triangle = (θ/360°)πr² − ½r² sin θ'
    ],
    questions: [
      {
        id: 'c10-m-11-ex111-q1',
        exercise: 'Exercise 11.1 • Q1–Q5',
        question: 'Ex 11.1 (Part A): Q1. Area of sector with r = 6 cm, θ = 60°.  Q2. Area of quadrant whose circumference is 22 cm.  Q3. Area swept by 14 cm minute hand in 5 minutes.  Q4. Chord of circle (r = 10 cm) subtends 90° at centre; find minor segment & major sector (π = 3.14).  Q5. Circle r = 21 cm, arc subtends 60°; find (i) arc length (ii) sector area (iii) segment area.',
        concept: 'Apply (θ/360°) × 2πr for arc length and (θ/360°) × πr² for sector area.',
        parts: [
          { label: 'Q1–Q3', title: 'Basic Sector, Quadrant & Clock Minute Hand', steps: [{ title: 'Apply sector formulas', math: ['Q1: (60/360) × (22/7) × 6² = 132/7 cm²', 'Q2: 2πr = 22 ⇒ r = 7/2 cm ⇒ Quadrant area = (1/4)(22/7)(7/2)² = 77/8 cm²', 'Q3: In 5 min, θ = 30° ⇒ Area = (30/360) × (22/7) × 14² = 154/3 cm²'] }], result: 'Q1: 132/7 cm² | Q2: 77/8 cm² | Q3: 154/3 cm²' },
          { label: 'Q4', title: 'r = 10 cm, θ = 90° (π = 3.14)', steps: [{ title: 'Minor segment & Major sector', math: ['Minor sector = (90/360) × 3.14 × 100 = 78.5 cm²', 'Triangle area = ½ × 10 × 10 = 50 cm² ⇒ Minor segment = 78.5 − 50 = 28.5 cm²', 'Major sector (270°) = (270/360) × 314 = 235.5 cm²'] }], result: 'Minor segment = 28.5 cm², Major sector = 235.5 cm²' },
          { label: 'Q5', title: 'r = 21 cm, θ = 60°', steps: [{ title: 'Arc, Sector & Segment (Equilateral Δ)', math: ['(i) Arc = (60/360) × 2 × (22/7) × 21 = 22 cm', '(ii) Sector = (60/360) × (22/7) × 21² = 231 cm²', '(iii) Segment = 231 − (√3/4)(21²) = (231 − 441√3/4) cm²'] }], result: '(i) 22 cm, (ii) 231 cm², (iii) (231 − 441√3/4) cm²' }
        ],
        answer: 'Q1: 132/7 | Q2: 77/8 | Q3: 154/3 | Q4: 28.5, 235.5 | Q5: 22 cm, 231 cm², (231 − 441√3/4) cm²'
      },
      {
        id: 'c10-m-11-ex111-q2',
        exercise: 'Exercise 11.1 • Q6–Q10',
        question: 'Ex 11.1 (Part B): Q6. r = 15 cm, θ = 60°; minor & major segment areas (π = 3.14, √3 = 1.73).  Q7. r = 12 cm, θ = 120°; segment area.  Q8. Horse tied with 5 m rope (then 10 m) at corner of 15 m square field.  Q9. Silver wire brooch (d = 35 mm, 5 diameters = 10 sectors).  Q10. Umbrella with 8 ribs (r = 45 cm).',
        concept: 'Area of triangle with central angle θ = ½ r² sin θ (note sin 120° = sin 60° = √3/2).',
        parts: [
          { label: 'Q6–Q7', title: 'Minor & Major Segments', steps: [{ title: 'Compute sector − triangle', math: ['Q6: Sector = 117.75, Δ = 97.3125 ⇒ Minor = 20.4375 cm²; Major = 706.5 − 20.4375 = 686.0625 cm²', 'Q7: Sector = (120/360)(3.14)(144) = 150.72; Δ = ½(144)(√3/2) = 62.28 ⇒ Segment = 88.44 cm²'] }], result: 'Q6: 20.4375, 686.0625 cm² | Q7: 88.44 cm²' },
          { label: 'Q8', title: 'Horse grazing quadrant (90°)', steps: [{ title: 'Area for r = 5 m and increase for r = 10 m', math: ['(i) (1/4)(3.14)(5²) = 19.625 m²', '(ii) Increase = (1/4)(3.14)(10² − 5²) = 58.875 m²'] }], result: '(i) 19.625 m², (ii) 58.875 m²' },
          { label: 'Q9–Q10', title: 'Brooch & Umbrella Ribs', steps: [{ title: 'Calculate wire & sector areas', math: ['Q9: Wire = πd + 5d = 110 + 175 = 285 mm; Sector area = (1/10)(22/7)(35/2)² = 385/4 mm²', 'Q10: Area between 2 ribs (1/8 circle) = (1/8)(22/7)(45²) = 22275/28 cm²'] }], result: 'Q9: 285 mm, 385/4 mm² | Q10: 22275/28 cm²' }
        ],
        answer: 'Q6: 20.4375, 686.0625 | Q7: 88.44 | Q8: 19.625, 58.875 | Q9: 285 mm, 385/4 mm² | Q10: 22275/28 cm²'
      },
      {
        id: 'c10-m-11-ex111-q3',
        exercise: 'Exercise 11.1 • Q11–Q14',
        question: 'Ex 11.1 (Part C): Q11. Two car wipers (length 25 cm, angle 115°).  Q12. Lighthouse sector (16.5 km, angle 80°).  Q13. Round table cover with 6 equal designs (r = 28 cm, cost ₹0.35/cm²).  Q14. Tick correct: Area of sector of angle p (in degrees) of a circle with radius R.',
        concept: 'Each design on a regular hexagon-inscribed circle is a minor segment of central angle 360°/6 = 60°.',
        parts: [
          { label: 'Q11', title: 'Two car wipers', steps: [{ title: '2 × Sector area', math: ['2 × (115/360) × (22/7) × 25² = 158125 / 126 cm²'] }], result: '158125 / 126 cm²' },
          { label: 'Q12', title: 'Lighthouse warning sector', steps: [{ title: 'Sector area (r = 16.5, θ = 80°)', math: ['(80/360) × 3.14 × 16.5² = 189.97 km²'] }], result: '189.97 km²' },
          { label: 'Q13–Q14', title: 'Table cover designs & Sector MCQ', steps: [{ title: 'Compute 6 segments & check MCQ', math: ['Q13: 6 × [(60/360)(22/7)(28²) − (√3/4)(28²)] = 464.8 cm²; Cost = 464.8 × 0.35 = ₹162.68', 'Q14: (p/360)πR² = (p/720) × 2πR² (Option D)'] }], result: 'Q13: ₹162.68 | Q14: Option D' }
        ],
        answer: 'Q11: 158125/126 cm² | Q12: 189.97 km² | Q13: ₹162.68 | Q14: (p/720) × 2πR² (D)'
      }
    ],
    quiz: [
      { q: 'Area of a quadrant of a circle of radius r is:', options: ['πr²/2', 'πr²/4', '2πr', 'πr²'], correct: 1, explanation: '(90/360)πr² = πr²/4.' }
    ]
  },

  {
    id: 'ch12',
    number: 12,
    title: 'Surface Areas and Volumes',
    summary: 'Surface areas and volumes of combinations of solids (cubes, cuboids, cylinders, cones, spheres, hemispheres).',
    formulas: [
      'Cuboid TSA = 2(lb + bh + hl) | Volume = lbh',
      'Cylinder CSA = 2πrh | Volume = πr²h',
      'Cone CSA = πrl (l = √(r²+h²)) | Volume = (1/3)πr²h',
      'Sphere SA = 4πr², V = (4/3)πr³ | Hemisphere CSA = 2πr², V = (2/3)πr³'
    ],
    questions: [
      {
        id: 'c10-m-12-ex121-q1',
        exercise: 'Exercise 12.1 • Q1–Q5',
        question: 'Ex 12.1 (Surface Area of Combined Solids — Part A): Q1. 2 cubes of volume 64 cm³ joined end to end.  Q2. Hollow hemisphere surmounted by hollow cylinder (d = 14 cm, total h = 13 cm).  Q3. Cone (r = 3.5 cm) on hemisphere, total h = 15.5 cm.  Q4–Q5. Cube (side 7 cm) surmounted by / hollowed out by hemisphere of max diameter.',
        concept: 'Total surface area of combined solids adds only the EXPOSED outer surfaces (hidden joined bases cancel out).',
        parts: [
          { label: 'Q1', title: 'Two 64 cm³ cubes joined', steps: [{ title: 'Side a = 4 cm ⇒ Cuboid 8 × 4 × 4', math: ['TSA = 2(32 + 16 + 32) = 160 cm²'] }], result: '160 cm²' },
          { label: 'Q2', title: 'Vessel (r = 7 cm, cylinder h = 13 − 7 = 6 cm)', steps: [{ title: 'Inner SA = 2πrh + 2πr² = 2πr(h + r)', math: ['2 × (22/7) × 7 × (6 + 7) = 44 × 13 = 572 cm²'] }], result: '572 cm²' },
          { label: 'Q3', title: 'Toy (r = 3.5, cone h = 15.5 − 3.5 = 12, l = 12.5)', steps: [{ title: 'TSA = πrl + 2πr² = πr(l + 2r)', math: ['(22/7) × 3.5 × (12.5 + 7) = 11 × 19.5 = 214.5 cm²'] }], result: '214.5 cm²' },
          { label: 'Q4–Q5', title: 'Cube side 7 cm with hemisphere (r = 7/2 cm)', steps: [{ title: 'TSA = 6a² − πr² + 2πr² = 6a² + πr²', math: ['Q4 (a = 7): 6(49) + (22/7)(7/2)² = 294 + 38.5 = 332.5 cm²', 'Q5 (side l): 6l² + π(l/2)² = (l²/4)(24 + π)'] }], result: 'Q4: 332.5 cm² | Q5: (l²/4)(24 + π)' }
        ],
        answer: 'Q1: 160 cm² | Q2: 572 cm² | Q3: 214.5 cm² | Q4: 332.5 cm² | Q5: (l²/4)(24+π)'
      },
      {
        id: 'c10-m-12-ex121-q2',
        exercise: 'Exercise 12.1 • Q6–Q9',
        question: 'Ex 12.1 (Part B): Q6. Medicine capsule (cylinder + 2 hemispheres, total length 14 mm, d = 5 mm).  Q7. Tent (cylinder h = 2.1 m, d = 4 m + cone slant h = 2.8 m; canvas cost at ₹500/m²).  Q8. Solid cylinder (h = 2.4 cm, d = 1.4 cm) with conical cavity hollowed out.  Q9. Wooden cylinder (h = 10 cm, r = 3.5 cm) with 2 hemispheres scooped out.',
        concept: 'Scooping out a cavity removes its flat circular top/bottom while exposing its curved inner wall.',
        parts: [
          { label: 'Q6', title: 'Medicine capsule (r = 2.5 mm, cyl h = 9 mm)', steps: [{ title: 'SA = 2πrh + 4πr² = 2πr(h + 2r)', math: ['2 × (22/7) × 2.5 × (9 + 5) = 2 × (22/7) × 2.5 × 14 = 220 mm²'] }], result: '220 mm²' },
          { label: 'Q7', title: 'Canvas tent (r = 2, h = 2.1, l = 2.8)', steps: [{ title: 'Canvas area = 2πrh + πrl = πr(2h + l)', math: ['(22/7) × 2 × (4.2 + 2.8) = 44 m²;  Cost = 44 × 500 = ₹22,000'] }], result: '44 m², ₹22,000' },
          { label: 'Q8–Q9', title: 'Hollowed Cylinder Problems', steps: [{ title: 'Add exposed curved areas', math: ['Q8 (r=0.7, h=2.4, l=2.5): 2πrh + πr² + πrl = (22/7)(0.7)(4.8 + 0.7 + 2.5) = 17.6 ≈ 18 cm²', 'Q9 (r=3.5, h=10): 2πrh + 4πr² = 2(22/7)(3.5)(10 + 7) = 22 × 17 = 374 cm²'] }], result: 'Q8: 17.6 (≈18) cm² | Q9: 374 cm²' }
        ],
        answer: 'Q6: 220 mm² | Q7: 44 m², ₹22,000 | Q8: 17.6 cm² | Q9: 374 cm²'
      },
      {
        id: 'c10-m-12-ex122-q1',
        exercise: 'Exercise 12.2 • Q1–Q4',
        question: 'Ex 12.2 (Volume of Combined Solids — Part A): Q1. Cone on hemisphere (both r = 1 cm, cone h = 1 cm).  Q2. Rachel’s model (cylinder + 2 cones, d = 3 cm, total length 12 cm, cone h = 2 cm).  Q3. Gulab jamun (45 jamuns, 30% syrup, each r = 1.4 cm, length 5 cm).  Q4. Pen stand (cuboid 15×10×3.5 cm with 4 conical depressions r = 0.5 cm, h = 1.4 cm).',
        concept: 'Total volume of joined solids = sum of individual volumes; hollowed cavities are subtracted.',
        parts: [
          { label: 'Q1–Q2', title: 'Cone + Hemisphere & Rocket Model', steps: [{ title: 'Add component volumes', math: ['Q1: (1/3)π(1²)(1) + (2/3)π(1³) = π cm³', 'Q2 (r=1.5, cyl h=8, cone h=2): π(1.5²)(8) + 2×(1/3)π(1.5²)(2) = (22/7)(2.25)(28/3) = 66 cm³'] }], result: 'Q1: π cm³ | Q2: 66 cm³' },
          { label: 'Q3', title: '45 Gulab Jamuns (r = 1.4, cyl h = 2.2)', steps: [{ title: 'Vol of 1 jamun × 45 × 30%', math: ['V₁ = π(1.4)²(2.2 + 4/3 × 1.4) = 25.05 cm³', 'Syrup = 45 × 25.05 × 0.30 ≈ 338 cm³'] }], result: '≈ 338 cm³' },
          { label: 'Q4', title: 'Wooden Pen Stand', steps: [{ title: 'Cuboid − 4 Cones', math: ['Cuboid = 15 × 10 × 3.5 = 525 cm³', '4 Cones = 4 × (1/3)(22/7)(0.5)²(1.4) = 1.47 cm³', 'Wood volume = 525 − 1.47 = 523.53 cm³'] }], result: '523.53 cm³' }
        ],
        answer: 'Q1: π cm³ | Q2: 66 cm³ | Q3: 338 cm³ | Q4: 523.53 cm³'
      },
      {
        id: 'c10-m-12-ex122-q2',
        exercise: 'Exercise 12.2 • Q5–Q8',
        question: 'Ex 12.2 (Part B): Q5. Inverted cone (h = 8 cm, r = 5 cm) with lead shots (r = 0.5 cm) displacing 1/4 water.  Q6. Iron pole (large cylinder h = 220, d = 24 + small cylinder h = 60, r = 8; mass at 8 g/cm³).  Q7. Solid (cone h=120, r=60 on hemisphere r=60) placed in cylinder (r=60, h=180) full of water; find remaining water.  Q8. Spherical glass vessel (d=8.5 cm + neck h=8 cm, d=2 cm); check volume 345 cm³.',
        concept: 'Volume of displaced water = Volume of submerged object.',
        parts: [
          { label: 'Q5', title: 'Lead shots in inverted cone', steps: [{ title: 'n = (1/4 × Cone Vol) / Sphere Vol', math: ['(1/4)(1/3)π(5²)(8) ÷ (4/3)π(0.5³) = (50π/3) ÷ (π/6) = 100'] }], result: '100 lead shots' },
          { label: 'Q6', title: 'Iron pole mass (π = 3.14)', steps: [{ title: 'V = π(12²)(220) + π(8²)(60)', math: ['V = 3.14 × (31680 + 3840) = 111532.8 cm³', 'Mass = 111532.8 × 8 g = 892.26 kg'] }], result: '892.26 kg' },
          { label: 'Q7–Q8', title: 'Cylinder Water Left & Glass Vessel', steps: [{ title: 'Compute volumes', math: ['Q7: Remaining = π(60²)(180) − [(1/3)π(60²)(120) + (2/3)π(60³)] = 1.131 m³', 'Q8: π(1²)(8) + (4/3)π(4.25³) = 25.12 + 321.39 = 346.51 cm³ (345 cm³ is incorrect)'] }], result: 'Q7: 1.131 m³ | Q8: 346.51 cm³ (Not 345)' }
        ],
        answer: 'Q5: 100 | Q6: 892.26 kg | Q7: 1.131 m³ | Q8: 346.51 cm³ (incorrect)'
      }
    ],
    quiz: [
      { q: 'Volume of a sphere of radius r is:', options: ['4πr²', '(4/3)πr³', '(2/3)πr³', '(1/3)πr²h'], correct: 1, explanation: 'Sphere volume is (4/3)πr³.' }
    ]
  },

  {
    id: 'ch13',
    number: 13,
    title: 'Statistics',
    summary: 'Mean (direct, assumed mean, step-deviation), Mode, and Median of grouped frequency distributions.',
    formulas: [
      'Mean (Direct) = Σfᵢxᵢ / Σfᵢ',
      'Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h',
      'Median = l + [(n/2 − cf) / f] × h',
      'Empirical relation: 3 Median = Mode + 2 Mean'
    ],
    questions: [
      {
        id: 'c10-m-13-ex131-q1',
        exercise: 'Exercise 13.1 • Q1–Q9',
        question: 'Mean of Grouped Data (Ex 13.1 Complete): Q1. Plants per house (20 houses); Q2. Daily wages of 50 workers; Q3. Missing frequency f (pocket allowance, mean = ₹18); Q4. Heartbeats of 30 women; Q5. Mangoes in boxes; Q6. Daily expenditure of 25 households; Q7. SO₂ concentration; Q8. Absentee record of 40 students; Q9. Literacy rate of 35 cities.',
        concept: 'Find class marks xᵢ = (Upper + Lower)/2, then apply Direct (Σfᵢxᵢ/Σfᵢ), Assumed Mean (a + Σfᵢdᵢ/Σfᵢ), or Step-Deviation (a + (Σfᵢuᵢ/Σfᵢ)×h).',
        parts: [
          { label: 'Q1–Q2', title: 'Mean Plants & Daily Wages', steps: [{ title: 'Compute x̄ = Σfᵢxᵢ / Σfᵢ', math: ['Q1: Σfᵢxᵢ = 162, Σfᵢ = 20 ⇒ Mean = 8.1 plants', 'Q2: Mean = 500 + 20×(−12/50) = ₹545.20'] }], result: 'Q1: 8.1 plants | Q2: ₹545.20' },
          { label: 'Q3', title: 'Missing frequency f (Mean = 18)', steps: [{ title: 'Solve 18 = (752 + 20f) / (44 + f)', math: ['792 + 18f = 752 + 20f  ⇒  2f = 40  ⇒  f = 20'] }], result: 'f = 20' },
          { label: 'Q4–Q6', title: 'Heartbeats, Mangoes, Expenditure', steps: [{ title: 'Apply Assumed Mean / Step Deviation', math: ['Q4: Mean = 75.9 bpm | Q5: Mean = 57.19 mangoes | Q6: Mean = ₹211'] }], result: '75.9 bpm | 57.19 | ₹211' },
          { label: 'Q7–Q9', title: 'SO₂, Absentees & Literacy Rate', steps: [{ title: 'Apply Mean formulas', math: ['Q7: 0.099 ppm | Q8: 12.48 days | Q9: 69.43%'] }], result: '0.099 ppm | 12.48 days | 69.43%' }
        ],
        answer: 'Q1: 8.1 | Q2: ₹545.20 | Q3: f=20 | Q4: 75.9 | Q5: 57.19 | Q6: ₹211 | Q7: 0.099 | Q8: 12.48 | Q9: 69.43%'
      },
      {
        id: 'c10-m-13-ex132-q1',
        exercise: 'Exercise 13.2 • Q1–Q6',
        question: 'Mode of Grouped Data (Ex 13.2 Complete): Q1. Ages of patients (find Mode & Mean); Q2. Lifetimes of 225 electrical components; Q3. Monthly household expenditure of 200 families; Q4. Student-teacher ratio; Q5. Runs scored by batsmen; Q6. Cars passing a spot.',
        concept: 'Modal class = interval with highest frequency f₁; Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h.',
        parts: [
          { label: 'Q1–Q2', title: 'Patient Ages & Component Lifetimes', steps: [{ title: 'Apply Mode formula', math: ['Q1 (modal class 35–45): 35 + [(23−21)/(46−21−14)]×10 = 36.8 yrs (Mean = 35.37)', 'Q2 (modal class 60–80): 60 + [(61−52)/(122−52−38)]×20 = 65.625 hours'] }], result: 'Q1: 36.8 yrs | Q2: 65.625 hrs' },
          { label: 'Q3–Q4', title: 'Expenditure & Student-Teacher Ratio', steps: [{ title: 'Apply Mode formula', math: ['Q3 (1500–2000): Mode = ₹1847.83, Mean = ₹2662.50', 'Q4 (30–35): Mode = 30.6, Mean = 29.2'] }], result: 'Q3: ₹1847.83 | Q4: 30.6' },
          { label: 'Q5–Q6', title: 'Batsmen Runs & Cars Passing', steps: [{ title: 'Apply Mode formula', math: ['Q5 (4000–5000): 4000 + [(18−4)/(36−4−9)]×1000 = 4608.7 runs', 'Q6 (40–50): 40 + [(20−12)/(40−12−11)]×10 = 44.7 cars'] }], result: 'Q5: 4608.7 runs | Q6: 44.7 cars' }
        ],
        answer: 'Q1: 36.8 | Q2: 65.625 | Q3: ₹1847.83 | Q4: 30.6 | Q5: 4608.7 | Q6: 44.7'
      },
      {
        id: 'c10-m-13-ex133-q1',
        exercise: 'Exercise 13.3 • Q1–Q7',
        question: 'Median of Grouped Data (Ex 13.3 Complete): Q1. Monthly electricity consumption of 68 consumers; Q2. Find missing x and y if Median = 28.5 and n = 60; Q3. Life insurance policy holders (median age); Q4. Leaves length (make continuous first!); Q5. Lifetimes of 400 neon lamps; Q6. Surnames letter counts; Q7. Weights of 30 students.',
        concept: 'Convert inclusive intervals to continuous (subtract 0.5 from lower, add 0.5 to upper), compute cumulative frequency cf, find n/2 class, and apply Median = l + [(n/2 − cf)/f] × h.',
        parts: [
          { label: 'Q1', title: '68 Consumers (Median class 125–145)', steps: [{ title: 'Apply Median formula', math: ['125 + [(34 − 22)/20] × 20 = 137 units (Mean = 137.05, Mode = 135.76)'] }], result: 'Median = 137 units' },
          { label: 'Q2', title: 'Missing frequencies x and y (Median = 28.5, n = 60)', steps: [{ title: 'Solve two linear equations', math: ['45 + x + y = 60  ⇒  x + y = 15', '28.5 = 20 + [(30 − (5 + x))/20] × 10  ⇒  17 = 25 − x  ⇒  x = 8,  y = 7'] }], result: 'x = 8, y = 7' },
          { label: 'Q3–Q4', title: 'Policy Holders & Continuous Leaf Lengths', steps: [{ title: 'Compute Median', math: ['Q3: Median age = 35.76 years', 'Q4 (continuous 144.5–153.5): 144.5 + [(20 − 17)/12] × 9 = 146.75 mm'] }], result: 'Q3: 35.76 yrs | Q4: 146.75 mm' },
          { label: 'Q5–Q7', title: 'Neon Lamps, Surnames & Weights', steps: [{ title: 'Compute Median', math: ['Q5: 3406.98 hrs | Q6: Median = 8.05, Mean = 8.32, Mode = 7.88 | Q7: 56.67 kg'] }], result: 'Q5: 3406.98 | Q6: 8.05 | Q7: 56.67 kg' }
        ],
        answer: 'Q1: 137 | Q2: x=8, y=7 | Q3: 35.76 | Q4: 146.75 mm | Q5: 3406.98 | Q6: 8.05 | Q7: 56.67 kg'
      }
    ],
    quiz: [
      { q: 'Empirical relationship connecting Mean, Median, and Mode is:', options: ['Mode = 3 Median − 2 Mean', 'Mode = 2 Median − 3 Mean', 'Mean = 3 Median − 2 Mode', 'Median = Mode + Mean'], correct: 0, explanation: '3 Median = Mode + 2 Mean ⇒ Mode = 3 Median − 2 Mean.' }
    ]
  },

  {
    id: 'ch14',
    number: 14,
    title: 'Probability',
    summary: 'Theoretical probability P(E), complementary events P(not E) = 1 − P(E), coins, dice, cards, and real-world events.',
    formulas: [
      'P(E) = Favourable outcomes / Total equally likely outcomes',
      '0 ≤ P(E) ≤ 1',
      'P(E) + P(not E) = 1'
    ],
    questions: [
      {
        id: 'c10-m-14-ex141-q1',
        exercise: 'Exercise 14.1 • Q1–Q8',
        question: 'Ex 14.1 (Part A): Q1. Complete probability statements; Q2–Q3. Equally likely outcomes & coin toss fairness; Q4. Which cannot be a probability: 2/3, −1.5, 15%, 0.7?  Q5. If P(E) = 0.05, find P(not E).  Q6. Bag has only lemon candies (prob of orange / lemon).  Q7. Probability 2 students have same birthday if P(not same) = 0.992.  Q8. Bag with 3 red, 5 black balls (prob red / not red).',
        concept: 'Probability always lies between 0 and 1 (never negative!). P(E) + P(not E) = 1.',
        parts: [
          { label: 'Q1–Q4', title: 'Foundations & Invalid Probability Check', steps: [{ title: 'Apply rules', math: ['Q1: 1, 0 (impossible event), 1 (sure event), 1, 0 & 1', 'Q4: −1.5 cannot be a probability (0 ≤ P(E) ≤ 1)'] }], result: 'Q4: (B) −1.5' },
          { label: 'Q5–Q8', title: 'Complementary & Bag Problems', steps: [{ title: 'Compute P(E)', math: ['Q5: P(not E) = 1 − 0.05 = 0.95', 'Q6: P(orange) = 0, P(lemon) = 1', 'Q7: P(same birthday) = 1 − 0.992 = 0.008', 'Q8: P(red) = 3/8, P(not red) = 5/8'] }], result: 'Q5: 0.95 | Q6: 0, 1 | Q7: 0.008 | Q8: 3/8, 5/8' }
        ],
        answer: 'Q4: −1.5 (B) | Q5: 0.95 | Q6: 0, 1 | Q7: 0.008 | Q8: 3/8, 5/8'
      },
      {
        id: 'c10-m-14-ex141-q2',
        exercise: 'Exercise 14.1 • Q9–Q16',
        question: 'Ex 14.1 (Part B): Q9. Box with 5 red, 8 white, 4 green marbles.  Q10. Piggy bank (100×50p, 50×₹1, 20×₹2, 10×₹5 coins).  Q11. Fish tank (5 male, 8 female).  Q12. Game of chance (1 to 8 spinner).  Q13. Single die thrown (prime, between 2 & 6, odd).  Q14. 52 playing cards (6 cases).  Q15. 5 cards (10, J, Q, K, A of diamonds).  Q16. 12 defective pens mixed with 132 good pens.',
        concept: 'Count total equally likely outcomes carefully (e.g., 52 playing cards = 26 red + 26 black; 12 face cards).',
        parts: [
          { label: 'Q9–Q12', title: 'Marbles, Coins, Fish & Spinner', steps: [{ title: 'Favourable / Total', math: ['Q9 (17 marbles): P(red)=5/17, P(white)=8/17, P(not green)=13/17', 'Q10 (180 coins): P(50p)=100/180=5/9, P(not ₹5)=170/180=17/18', 'Q11: P(male) = 5/13 | Q12: P(8)=1/8, P(odd)=1/2, P(>2)=3/4, P(<9)=1'] }], result: 'Q9–Q12 solved' },
          { label: 'Q13', title: 'Single Die (Outcomes: 1, 2, 3, 4, 5, 6)', steps: [{ title: 'Compute 3 cases', math: ['(i) Primes {2,3,5}: 3/6 = 1/2', '(ii) Between 2 and 6 {3,4,5}: 3/6 = 1/2', '(iii) Odd {1,3,5}: 3/6 = 1/2'] }], result: '1/2, 1/2, 1/2' },
          { label: 'Q14–Q16', title: 'Playing Cards (52) & Defective Pens (144)', steps: [{ title: 'Compute probabilities', math: ['Q14: (i) King of red = 2/52 = 1/26; (ii) Face card = 12/52 = 3/13; (iii) Red face = 6/52 = 3/26; (iv) Jack of hearts = 1/52; (v) Spade = 13/52 = 1/4; (vi) Queen of diamonds = 1/52', 'Q15 (5 cards): (i) P(Q) = 1/5; (ii) Remaining 4: P(Ace) = 1/4, P(Queen) = 0', 'Q16: P(good pen) = 132/144 = 11/12'] }], result: 'Q14: 1/26..1/52 | Q15: 1/5, 1/4, 0 | Q16: 11/12' }
        ],
        answer: 'Q9–Q16 all sub-parts computed accurately.'
      },
      {
        id: 'c10-m-14-ex141-q3',
        exercise: 'Exercise 14.1 • Q17–Q25',
        question: 'Ex 14.1 (Part C): Q17. 20 bulbs (4 defective).  Q18. 90 discs (1 to 90).  Q19. Die with A, B, C, D, E, A.  Q20. Die dropped on 3 m × 2 m rectangle with 1 m diameter circle.  Q21. 144 ball pens (20 defective).  Q22–Q23. Two dice sums & 3 coin tosses (Hanif).  Q24. Die thrown twice (5 will not come up / come up at least once).  Q25. True/False probability statements.',
        concept: 'For two dice or geometric probability: Total outcomes = 36 (for 2 dice) or Total Area (for region problems).',
        parts: [
          { label: 'Q17–Q21', title: 'Bulbs, Discs, Letter Die, Circle Area & Pens', steps: [{ title: 'Compute probabilities', math: ['Q17: (i) P(defective)=4/20=1/5; (ii) Remaining 19 (15 good): P(not defective)=15/19', 'Q18 (90 discs): (i) 2-digit (10..90)=81/90=9/10; (ii) Perfect sq=9/90=1/10; (iii) Div by 5=18/90=1/5', 'Q19: P(A)=2/6=1/3, P(D)=1/6', 'Q20: Area(circle)/Area(rect) = [π(0.5)²] / (3×2) = π/24', 'Q21: P(will buy)=124/144=31/36, P(will not)=5/36'] }], result: 'Q17–Q21 solved' },
          { label: 'Q22–Q25', title: 'Two Dice (36 outcomes), Hanif’s 3 Coins & Statements', steps: [{ title: 'Compute probabilities', math: ['Q23 (8 outcomes): P(all same: HHH or TTT) = 2/8 = 1/4 ⇒ P(loses) = 3/4', 'Q24 (36 outcomes): 5 comes at least once in 11 outcomes ⇒ (i) P(no 5) = 25/36; (ii) P(at least one 5) = 11/36', 'Q25: (i) Incorrect (two-dice sums 2..12 are NOT equally likely); (ii) Correct (coin outcomes H, T are equally likely, 1/2 each)'] }], result: 'Q23: 3/4 | Q24: 25/36, 11/36 | Q25: (i) Incorrect, (ii) Correct' }
        ],
        answer: 'Q17–Q25 all sub-parts computed accurately.'
      }
    ],
    quiz: [
      { q: 'Two dice are thrown together. What is the probability that 5 will NOT come up either time?', options: ['11/36', '25/36', '5/36', '30/36'], correct: 1, explanation: '5 appears in 11 out of 36 outcomes, so it does not appear in 25/36 outcomes.' }
    ]
  }
];
