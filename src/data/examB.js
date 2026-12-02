// Practice Final B — an ALL-NEW cumulative practice final for CHM 1046 lecture
// (Kotz, Treichel & Townsend 9e: Ch 14, 15, 16, 17, 18, 19, 25), in the syllabus
// format: "multiple choice, short answer, and essay questions designed to assess
// comprehension and application of key concepts."
// None of these questions come from the instructor's banks, exams or quizzes
// (Practice Final A uses those). Constants follow the course equation sheet:
// R = 8.314 J/K·mol, F = 96,500 C/mol, Kw = 1.0 × 10⁻¹⁴, E = E° − (0.0592/n) log Q.
// Each question is tagged with `chapter` (for the score breakdown) and `section`.

const I = 'Part I — Multiple Choice';
const II = 'Part II — Short Answer & Calculations';
const III = 'Part III — Essay';

export const examConfig = {
  subject: 'Gen Chem II Lecture Final',
  title: 'Practice Final B (all-new questions)',
  intro:
    'A second cumulative practice final covering Chapters 14–19 and 25, with every question written new. Nothing here is taken from the old exams, quizzes or question banks, so take it after Practice Final A to check that you can apply the ideas to problems you have not seen. Many questions are multi-step scenarios, as on the real final. Use the equation-sheet constants: R = 8.314 J/K·mol, F = 96,500 C/mol, Kw = 1.0 × 10⁻¹⁴ and E = E° − (0.0592/n) log Q. Do it in one sitting with a calculator and scratch paper. Part I is graded automatically. Part II calculations are graded automatically within ±3% (±1% for pH answers). For short-answer and essay questions, write your answer first, then reveal the model answer and grade yourself against the key points. Read every explanation, including the ones for questions you got right, because they explain why each wrong choice is wrong.',
  totalQuestions: 56,
  timed: true,
  timeLimitMin: 120,
  passThreshold: 70,
  sections: {
    [I]: '40 questions · about 1 minute each (a little longer for the multi-step ones). Work the numbers on scratch paper before you look at the choices; the wrong choices are the answers that common mistakes give.',
    [II]: '12 questions · 10 calculations and 2 short answers. Show your setup on scratch paper and type only the final number (scientific notation such as 1.9e-13 is fine). Write the short answers in complete sentences.',
    [III]: '4 essays · write organized paragraphs, with equations and numbers where they help. On the real final, budget about 10 minutes per essay.'
  }
};

const RAW = [
  // ───────────────────────── PART I — MULTIPLE CHOICE ─────────────────────────

  // ── Ch 14 · Kinetics ──
  {
    section: I, chapter: 'Ch 14 · Kinetics', difficulty: 'E', type: 'mcq',
    q: 'Ammonia is oxidized in the first step of nitric acid manufacture:\n4 NH₃(g) + 5 O₂(g) → 4 NO(g) + 6 H₂O(g)\nAt one instant O₂ is being consumed at 0.0450 M/s. At what rate is H₂O(g) being formed at that instant?',
    choices: ['0.0540 M/s', '0.0375 M/s', '0.0450 M/s', '0.00900 M/s'],
    correct: 0,
    explanation:
      'Every species gives the same reaction rate once you divide its rate of change by its coefficient:\n' +
      'Rate = −(1/5)Δ[O₂]/Δt = +(1/6)Δ[H₂O]/Δt\n' +
      'Δ[H₂O]/Δt = (6/5)(0.0450 M/s) = 0.0540 M/s\n' +
      'Why the others are wrong: 0.0375 M/s uses the ratio upside down (5/6). 0.0450 M/s assumes a 1 : 1 ratio. 0.00900 M/s (= 0.0450/5) is the rate of the reaction itself, not the rate at which H₂O forms. Rates of formation are reported as positive numbers.'
  },
  {
    section: I, chapter: 'Ch 14 · Kinetics', difficulty: 'H', type: 'mcq',
    q: 'The acid-catalyzed bromination of acetone, CH₃COCH₃ + Br₂ → CH₃COCH₂Br + HBr (H⁺ is the catalyst), gave these initial-rate data at 25 °C:\nExp 1: [CH₃COCH₃] = 0.20 M, [Br₂] = 0.10 M, [H⁺] = 0.10 M → rate = 4.0 × 10⁻⁵ M/s\nExp 2: [CH₃COCH₃] = 0.40 M, [Br₂] = 0.10 M, [H⁺] = 0.10 M → rate = 8.0 × 10⁻⁵ M/s\nExp 3: [CH₃COCH₃] = 0.20 M, [Br₂] = 0.20 M, [H⁺] = 0.10 M → rate = 4.0 × 10⁻⁵ M/s\nExp 4: [CH₃COCH₃] = 0.20 M, [Br₂] = 0.10 M, [H⁺] = 0.30 M → rate = 1.2 × 10⁻⁴ M/s\nWhich rate law and rate constant are correct?',
    choices: [
      'Rate = k[CH₃COCH₃][H⁺]; k = 2.0 × 10⁻³ M⁻¹ s⁻¹',
      'Rate = k[CH₃COCH₃][H⁺]; k = 2.0 × 10⁻³ M⁻² s⁻¹',
      'Rate = k[CH₃COCH₃][Br₂][H⁺]; k = 2.0 × 10⁻² M⁻² s⁻¹',
      'Rate = k[CH₃COCH₃][Br₂]; k = 2.0 × 10⁻³ M⁻¹ s⁻¹'
    ],
    correct: 0,
    explanation:
      'Compare experiments in which only one concentration changes:\n' +
      '• Exp 1 → 2: [acetone] doubles and the rate doubles (8.0/4.0 = 2), so 2ˣ = 2 → first order in acetone\n' +
      '• Exp 1 → 3: [Br₂] doubles and the rate is unchanged → zero order in Br₂\n' +
      '• Exp 1 → 4: [H⁺] triples and the rate triples (1.2 × 10⁻⁴ / 4.0 × 10⁻⁵ = 3) → first order in H⁺\n' +
      'Rate = k[CH₃COCH₃][H⁺] (second order overall)\n' +
      'k = rate / ([CH₃COCH₃][H⁺]) = 4.0 × 10⁻⁵ M/s ÷ (0.20 M × 0.10 M) = 2.0 × 10⁻³ M⁻¹ s⁻¹\n' +
      'Units check: (M/s) ÷ M² = M⁻¹ s⁻¹, the unit for a second-order rate law.\n' +
      'Traps: M⁻² s⁻¹ is the unit for a THIRD-order rate law. Including [Br₂] ignores Exp 3, which shows Br₂ is zero order even though it is a reactant. Writing the law from the balanced equation (acetone + Br₂) ignores the data: orders must come from experiment, and the catalyst H⁺ can appear in the rate law even though it is not in the overall equation.'
  },
  {
    section: I, chapter: 'Ch 14 · Kinetics', difficulty: 'M', type: 'mcq',
    q: 'For the decomposition of a gas A at 600 K, a plot of 1/[A] (M⁻¹) versus time (s) is a straight line with slope +0.0250 M⁻¹ s⁻¹. If [A]₀ = 0.400 M, what is the order of the reaction and its first half-life?',
    choices: ['Second order; t½ = 100. s', 'First order; t½ = 27.7 s', 'Second order; t½ = 8.00 s', 'Zero order; t½ = 8.00 s'],
    correct: 0,
    explanation:
      'A straight-line plot of 1/[A] vs t identifies a second-order reaction (1/[A]t = kt + 1/[A]₀). The slope = +k, so k = 0.0250 M⁻¹ s⁻¹.\n' +
      't½ = 1/(k[A]₀) = 1/(0.0250 M⁻¹ s⁻¹ × 0.400 M) = 100. s\n' +
      'Remember: linear [A] vs t → zero order (slope −k); linear ln[A] vs t → first order (slope −k); linear 1/[A] vs t → second order (slope +k).\n' +
      'Traps: 27.7 s is 0.693/k, the first-order formula. 8.00 s is [A]₀/2k, the zero-order formula. For a second-order reaction the half-life depends on [A]₀ and gets longer as the reaction proceeds.'
  },
  {
    section: I, chapter: 'Ch 14 · Kinetics', difficulty: 'M', type: 'mcq',
    q: 'The decomposition of hydrogen peroxide in the presence of iodide ion is proposed to occur by:\nStep 1 (slow): H₂O₂(aq) + I⁻(aq) → H₂O(l) + IO⁻(aq)\nStep 2 (fast): H₂O₂(aq) + IO⁻(aq) → H₂O(l) + O₂(g) + I⁻(aq)\nWhich statement is correct?',
    choices: [
      'I⁻ is a catalyst, IO⁻ is an intermediate, and Rate = k[H₂O₂][I⁻]',
      'IO⁻ is a catalyst, I⁻ is an intermediate, and Rate = k[H₂O₂][I⁻]',
      'I⁻ is a catalyst, IO⁻ is an intermediate, and Rate = k[H₂O₂]²',
      'I⁻ is a catalyst, IO⁻ is an intermediate, and Rate = k[H₂O₂][IO⁻]'
    ],
    correct: 0,
    explanation:
      'Adding the steps gives 2 H₂O₂(aq) → 2 H₂O(l) + O₂(g); I⁻ and IO⁻ cancel.\n' +
      '• I⁻ goes in at the start (a step 1 reactant) and comes back unchanged at the end (a step 2 product), so it is a catalyst. It is a homogeneous catalyst because it is in the same aqueous phase as the reactants.\n' +
      '• IO⁻ is made in step 1 and used up in step 2, so it is an intermediate.\n' +
      '• The slow step is rate-determining. For an elementary step, the rate law comes straight from its coefficients: Rate = k[H₂O₂][I⁻] (bimolecular).\n' +
      'Traps: swapping the catalyst and the intermediate reverses their definitions. k[H₂O₂]² is written from the overall equation, which is never allowed. k[H₂O₂][IO⁻] uses the fast step, which does not control the rate, and an intermediate should not appear in a final rate law.'
  },
  {
    section: I, chapter: 'Ch 14 · Kinetics', difficulty: 'M', type: 'mcq',
    q: 'An uncatalyzed reaction has a forward activation energy of 85 kJ/mol and ΔH = −40 kJ/mol. Adding a catalyst lowers the forward activation energy to 55 kJ/mol. For the CATALYZED reaction, what are the reverse activation energy and ΔH?',
    choices: [
      'Eₐ(reverse) = 95 kJ/mol; ΔH = −40 kJ/mol',
      'Eₐ(reverse) = 125 kJ/mol; ΔH = −40 kJ/mol',
      'Eₐ(reverse) = 15 kJ/mol; ΔH = −40 kJ/mol',
      'Eₐ(reverse) = 95 kJ/mol; ΔH = −10 kJ/mol'
    ],
    correct: 0,
    explanation:
      'On a reaction-energy diagram the products sit 40 kJ/mol BELOW the reactants (exothermic). The reverse reaction has to climb from the products up to the same transition state, so\n' +
      'Eₐ(reverse) = Eₐ(forward) − ΔH = 55 − (−40) = 95 kJ/mol\n' +
      'A catalyst provides an alternate pathway with a lower transition state. It lowers the forward AND reverse Eₐ by the same amount (forward 85 → 55, reverse 125 → 95). It does not change the energies of the reactants or products, so ΔH stays −40 kJ/mol.\n' +
      'Traps: 125 kJ/mol is the reverse Eₐ of the uncatalyzed path. 15 kJ/mol subtracts 40 instead of adding it. ΔH = −10 kJ/mol wrongly assumes the catalyst changes ΔH.'
  },
  {
    section: I, chapter: 'Ch 14 · Kinetics', difficulty: 'M', type: 'mcq',
    q: 'On a hot tungsten wire, ammonia decomposes (2 NH₃ → N₂ + 3 H₂) with a zero-order rate law, k = 2.5 × 10⁻⁴ M/s, because the metal surface is saturated with NH₃. Starting from [NH₃]₀ = 0.0200 M, how long does it take for [NH₃] to fall to 0.0050 M?',
    choices: ['60. s', '80. s', '5.5 × 10³ s', '20. s'],
    correct: 0,
    explanation:
      'Zero-order integrated rate law: [A]t = −kt + [A]₀ → t = ([A]₀ − [A]t)/k\n' +
      't = (0.0200 M − 0.0050 M) / (2.5 × 10⁻⁴ M/s) = 0.0150 / 2.5 × 10⁻⁴ = 60. s\n' +
      'Units check: M ÷ (M/s) = s. A zero-order rate constant always has units of M/s.\n' +
      'Traps: 80. s is the time to use up ALL the NH₃ (0.0200/k). 5.5 × 10³ s comes from the first-order equation ln([A]₀/[A]t) = kt. 20. s divides the final concentration by k.\n' +
      'Tungsten here is a heterogeneous catalyst (solid W, gaseous NH₃). Once every surface site is occupied, adding more NH₃ cannot speed up the reaction, which is why the rate does not depend on [NH₃].'
  },

  // ── Ch 15 · Equilibrium ──
  {
    section: I, chapter: 'Ch 15 · Equilibrium', difficulty: 'E', type: 'mcq',
    q: 'Steam reacts with hot iron: 3 Fe(s) + 4 H₂O(g) ⇌ Fe₃O₄(s) + 4 H₂(g). Which is the correct equilibrium-constant expression?',
    choices: [
      'Kc = [H₂]⁴ / [H₂O]⁴',
      'Kc = [Fe₃O₄][H₂]⁴ / ([Fe]³[H₂O]⁴)',
      'Kc = [H₂]⁴',
      'Kc = 4[H₂] / 4[H₂O]'
    ],
    correct: 0,
    explanation:
      'K is products over reactants, each raised to the power of its coefficient, with pure solids and liquids left out (their “concentrations” are constant). Fe and Fe₃O₄ are solids, so they drop out. H₂O is a GAS here, so it stays in:\n' +
      'Kc = [H₂]⁴ / [H₂O]⁴\n' +
      'Traps: including the solids; dropping H₂O as if it were liquid water (only H₂O(l) is omitted); using the coefficients as multipliers instead of exponents.'
  },
  {
    section: I, chapter: 'Ch 15 · Equilibrium', difficulty: 'M', type: 'mcq',
    q: 'At a certain temperature, 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) has Kc = 2.8 × 10². What is Kc for SO₃(g) ⇌ SO₂(g) + ½ O₂(g) at the same temperature?',
    choices: ['6.0 × 10⁻²', '3.6 × 10⁻³', '16.7', '1.8 × 10⁻³'],
    correct: 0,
    explanation:
      'Two changes were made to the original equation:\n' +
      '1) It was reversed → take the reciprocal: 1/(2.8 × 10²) = 3.57 × 10⁻³\n' +
      '2) It was multiplied by ½ → raise K to the ½ power (take the square root): (3.57 × 10⁻³)^½ = 0.0598 = 6.0 × 10⁻²\n' +
      'Traps: 3.6 × 10⁻³ only reverses the equation. 16.7 only takes the square root of the original K. 1.8 × 10⁻³ multiplies 1/K by ½ instead of raising it to the ½ power. Coefficients become exponents, never multipliers.'
  },
  {
    section: I, chapter: 'Ch 15 · Equilibrium', difficulty: 'M', type: 'mcq',
    q: 'For 2 NOBr(g) ⇌ 2 NO(g) + Br₂(g), Kc = 4.2 × 10⁻³ at 400. K. Calculate Kp at 400. K. (R = 0.08206 L·atm/mol·K)',
    choices: ['0.14', '1.3 × 10⁻⁴', '4.5', '14.0'],
    correct: 0,
    explanation:
      'Kp = Kc(RT)^Δn, where Δn = (mol of gaseous products) − (mol of gaseous reactants) = (2 + 1) − 2 = +1\n' +
      'Kp = (4.2 × 10⁻³)(0.08206 × 400.)¹ = (4.2 × 10⁻³)(32.82) = 0.138 ≈ 0.14\n' +
      'Traps: 1.3 × 10⁻⁴ divides by RT (as if Δn = −1). 4.5 uses Δn = 2. 14.0 uses R = 8.314 J/mol·K. In Kp = Kc(RT)^Δn, R must be 0.08206 L·atm/mol·K because Kp uses pressures in atm and Kc uses mol/L.'
  },
  {
    section: I, chapter: 'Ch 15 · Equilibrium', difficulty: 'M', type: 'mcq',
    q: 'At 500 K, PCl₅(g) ⇌ PCl₃(g) + Cl₂(g) has Kc = 0.040. A 5.0 L flask is filled with 0.50 mol PCl₅, 0.20 mol PCl₃ and 0.30 mol Cl₂. Which statement is correct?',
    choices: [
      'Q = 0.024; Q < K, so the net reaction goes to the right (more PCl₃ and Cl₂ form)',
      'Q = 0.12; Q > K, so the net reaction goes to the left (more PCl₅ forms)',
      'Q = 0.024; Q < K, so the net reaction goes to the left (more PCl₅ forms)',
      'Q = 42; Q > K, so the net reaction goes to the left (more PCl₅ forms)'
    ],
    correct: 0,
    explanation:
      'Q and K use molar concentrations, so convert first:\n' +
      '[PCl₅] = 0.50/5.0 = 0.10 M; [PCl₃] = 0.20/5.0 = 0.040 M; [Cl₂] = 0.30/5.0 = 0.060 M\n' +
      'Q = [PCl₃][Cl₂]/[PCl₅] = (0.040)(0.060)/0.10 = 0.024\n' +
      'Q (0.024) < K (0.040): there are too few products, so the reaction proceeds forward (to the right) until Q = K.\n' +
      'Traps: Q = 0.12 plugs in moles instead of molarities. Because Δn ≠ 0, the volume does not cancel. “Q < K → left” reverses the rule. Q = 42 has the expression upside down (reactants over products).'
  },
  {
    section: I, chapter: 'Ch 15 · Equilibrium', difficulty: 'E', type: 'mcq',
    q: 'In the contact process, 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g), with ΔH° = −198 kJ. Once the system is at equilibrium, which change will INCREASE the equilibrium amount of SO₃?',
    choices: [
      'Decreasing the volume of the container at constant temperature',
      'Raising the temperature',
      'Adding a V₂O₅ catalyst',
      'Adding argon gas at constant volume'
    ],
    correct: 0,
    explanation:
      'Decreasing the volume raises the total pressure. The system relieves this by shifting toward fewer moles of gas: 3 mol of gas on the left, 2 mol on the right, so more SO₃ forms. K is unchanged; Q temporarily drops below K.\n' +
      'Why not the others:\n' +
      '• Raising T: the forward reaction is exothermic, so heat acts like a product. Adding heat shifts the equilibrium left and actually lowers K.\n' +
      '• A catalyst speeds up the forward and reverse reactions equally. Equilibrium is reached faster, but its position does not move.\n' +
      '• Argon added at constant volume does not change any partial pressure or concentration in Q, so there is no shift.'
  },
  {
    section: I, chapter: 'Ch 15 · Equilibrium', difficulty: 'M', type: 'mcq',
    q: 'For CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g), Kc = 4.00 at a certain temperature. If 0.200 mol CO and 0.200 mol H₂O are placed in a 1.00 L flask with no products present, what is [CO₂] at equilibrium?',
    choices: ['0.133 M', '0.0667 M', '0.160 M', '0.400 M'],
    correct: 0,
    explanation:
      'ICE table (M):\n' +
      'I: [CO] = [H₂O] = 0.200; [CO₂] = [H₂] = 0\n' +
      'C: CO −x; H₂O −x; CO₂ +x; H₂ +x\n' +
      'E: CO 0.200 − x; H₂O 0.200 − x; CO₂ x; H₂ x\n' +
      'Kc = x²/(0.200 − x)² = 4.00. This is a perfect square, so take the square root of both sides:\n' +
      'x/(0.200 − x) = 2.00 → x = 0.400 − 2.00x → 3.00x = 0.400 → x = 0.133 M\n' +
      '[CO₂] = 0.133 M (check: 0.133² / 0.0667² = 4.0 ✓)\n' +
      'Traps: 0.0667 M is the [CO] left at equilibrium. 0.160 M comes from forgetting to take the square root of 4.00 (x/(0.200 − x) = 4). 0.400 M comes from the “x is small” shortcut. That shortcut is impossible here because K is not small, and x cannot be larger than 0.200.'
  },

  // ── Ch 16 · Acids & Bases ──
  {
    section: I, chapter: 'Ch 16 · Acids & Bases', difficulty: 'M', type: 'mcq',
    q: 'Consider HSO₄⁻(aq) + CH₃COO⁻(aq) ⇌ SO₄²⁻(aq) + CH₃COOH(aq), where Ka(HSO₄⁻) = 1.2 × 10⁻² and Ka(CH₃COOH) = 1.8 × 10⁻⁵. Which statement is correct?',
    choices: [
      'CH₃COO⁻ is the Brønsted base (conjugate acid CH₃COOH), and the equilibrium lies to the right because HSO₄⁻ is a stronger acid than CH₃COOH',
      'CH₃COO⁻ is the Brønsted base (conjugate acid CH₃COOH), and the equilibrium lies to the left because CH₃COOH has the smaller Ka',
      'HSO₄⁻ is the Brønsted base (conjugate acid SO₄²⁻), and the equilibrium lies to the right',
      'CH₃COO⁻ is the Brønsted base (conjugate acid SO₄²⁻), and the equilibrium lies to the left'
    ],
    correct: 0,
    explanation:
      'HSO₄⁻ donates H⁺, so it is the acid and SO₄²⁻ is its conjugate base. CH₃COO⁻ accepts H⁺, so it is the base and CH₃COOH is its conjugate acid. The members of a conjugate pair differ by exactly one H⁺.\n' +
      'Acid–base equilibria favor the side with the WEAKER acid and the weaker base. The two acids competing for the proton are HSO₄⁻ (Ka = 1.2 × 10⁻²) and CH₃COOH (Ka = 1.8 × 10⁻⁵). CH₃COOH is the weaker acid, so the products are favored. In fact K = Ka(HSO₄⁻)/Ka(CH₃COOH) = 1.2 × 10⁻² / 1.8 × 10⁻⁵ ≈ 6.7 × 10² > 1.\n' +
      'Traps: a smaller Ka means a weaker acid, and the side with the weaker acid is the side that is favored, not the side the reaction moves away from. HSO₄⁻ loses H⁺, so it is the acid, not the base. SO₄²⁻ is not conjugate to CH₃COO⁻ (they do not differ by one H⁺).'
  },
  {
    section: I, chapter: 'Ch 16 · Acids & Bases', difficulty: 'E', type: 'mcq',
    q: 'When aqueous ammonia is added to a solution of Cu²⁺, the deep-blue complex ion [Cu(NH₃)₄]²⁺ forms. In this reaction,',
    choices: [
      'Cu²⁺ is a Lewis acid, accepting lone pairs donated by NH₃ (a Lewis base)',
      'Cu²⁺ is a Brønsted–Lowry acid, donating H⁺ to NH₃',
      'NH₃ is a Lewis acid, accepting electron pairs from Cu²⁺',
      'NH₃ is a Brønsted–Lowry base, accepting H⁺ from Cu²⁺'
    ],
    correct: 0,
    explanation:
      'Lewis definitions: an acid ACCEPTS an electron pair; a base DONATES one. The N in each NH₃ has a lone pair that forms a coordinate covalent bond to the metal ion, so NH₃ is the Lewis base. Cu²⁺ is an electron-poor metal ion with empty orbitals, so it is the Lewis acid.\n' +
      'Traps: no proton is transferred anywhere in this reaction, so the Brønsted–Lowry labels do not apply (Cu²⁺ has no H⁺ to give). NH₃ donates electron pairs; it does not accept them. Metal ions such as Cu²⁺, Al³⁺ and Fe³⁺ are the classic examples of Lewis acids that are not Brønsted acids.'
  },
  {
    section: I, chapter: 'Ch 16 · Acids & Bases', difficulty: 'M', type: 'mcq',
    q: 'Which pair of rankings (weakest → strongest acid) is correct?',
    choices: [
      'HF < HCl < HBr  and  HOI < HOBr < HOCl',
      'HBr < HCl < HF  and  HOCl < HOBr < HOI',
      'HF < HCl < HBr  and  HOCl < HOBr < HOI',
      'HBr < HCl < HF  and  HOI < HOBr < HOCl'
    ],
    correct: 0,
    explanation:
      'Two different structural rules apply:\n' +
      '• Binary acids H–X going down a group: bond strength controls acidity. The H–X bond gets longer and weaker from F to Br, so H⁺ is released more easily: HF < HCl < HBr. (HF is a weak acid even though F is the most electronegative element.)\n' +
      '• Oxoacids H–O–Y: the H is always on O, so the electronegativity of Y controls acidity. A more electronegative Y pulls electron density away from the O–H bond and stabilizes the conjugate base OY⁻. Electronegativity runs Cl > Br > I, so HOI < HOBr < HOCl.\n' +
      'Traps: each of the other three answers either applies one rule to both families or reverses one of the two orders. The key idea is that the two trends run in OPPOSITE directions.'
  },
  {
    section: I, chapter: 'Ch 16 · Acids & Bases', difficulty: 'M', type: 'mcq',
    q: 'Rank these 0.10 M solutions from LOWEST to HIGHEST pH: Fe(NO₃)₃, NH₄Cl, KNO₃, NaF.\n(Ka of [Fe(H₂O)₆]³⁺ = 6.3 × 10⁻³; Ka of NH₄⁺ = 5.6 × 10⁻¹⁰; Ka of HF = 7.2 × 10⁻⁴)',
    choices: [
      'Fe(NO₃)₃ < NH₄Cl < KNO₃ < NaF',
      'NaF < KNO₃ < NH₄Cl < Fe(NO₃)₃',
      'NH₄Cl < Fe(NO₃)₃ < KNO₃ < NaF',
      'Fe(NO₃)₃ < NaF < NH₄Cl < KNO₃'
    ],
    correct: 0,
    explanation:
      'Classify each ion:\n' +
      '• Fe(NO₃)₃: the hydrated ion [Fe(H₂O)₆]³⁺ is a fairly strong weak acid (Ka = 6.3 × 10⁻³), and NO₃⁻ is neutral → most acidic (pH ≈ 1.6)\n' +
      '• NH₄Cl: NH₄⁺ is a weak acid (Ka = 5.6 × 10⁻¹⁰), and Cl⁻ is neutral → mildly acidic (pH ≈ 5.1)\n' +
      '• KNO₃: K⁺ and NO₃⁻ are both neutral (they come from a strong base and a strong acid) → pH 7\n' +
      '• NaF: F⁻ is the conjugate base of the weak acid HF, with Kb = Kw/Ka = 1.0 × 10⁻¹⁴ / 7.2 × 10⁻⁴ = 1.4 × 10⁻¹¹ → mildly basic (pH ≈ 8.1)\n' +
      'Traps: the reversed order lists the solutions from highest to lowest pH. Ranking NH₄⁺ as more acidic than the iron ion ignores the much larger Ka of the hydrated metal ion. Placing NaF on the acidic side confuses F⁻ (a base) with HF (an acid).'
  },
  {
    section: I, chapter: 'Ch 16 · Acids & Bases', difficulty: 'M', type: 'mcq',
    q: 'What is the pH of 0.20 M sodium acetate, NaCH₃COO? (Ka of CH₃COOH = 1.8 × 10⁻⁵; Kw = 1.0 × 10⁻¹⁴)',
    choices: ['9.02', '4.98', '2.72', '11.28'],
    correct: 0,
    explanation:
      'Na⁺ is a spectator ion; acetate is a weak base: CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻\n' +
      'Kb = Kw/Ka = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰\n' +
      'x²/(0.20 − x) ≈ x²/0.20 = 5.6 × 10⁻¹⁰ → x = [OH⁻] = √(1.11 × 10⁻¹⁰) = 1.05 × 10⁻⁵ M (x is tiny, so the approximation is fine)\n' +
      'pOH = −log(1.05 × 10⁻⁵) = 4.98 → pH = 14.00 − 4.98 = 9.02\n' +
      'Traps: 4.98 is the pOH (you still have to subtract it from 14). 2.72 treats acetate as if it were acetic acid and uses Ka. 11.28 uses Ka in place of Kb for the base. A salt of a weak acid and a strong base always gives a basic solution.'
  },
  {
    section: I, chapter: 'Ch 16 · Acids & Bases', difficulty: 'M', type: 'mcq',
    q: 'A 0.050 M solution of an unknown monoprotic weak acid HA has pH = 3.15. What are Ka and the percent ionization?',
    choices: [
      'Ka = 1.0 × 10⁻⁵; 1.4% ionized',
      'Ka = 5.0 × 10⁻⁷; 1.4% ionized',
      'Ka = 1.0 × 10⁻⁵; 0.071% ionized',
      'Ka = 1.4 × 10⁻²; 1.4% ionized'
    ],
    correct: 0,
    explanation:
      'HA + H₂O ⇌ H₃O⁺ + A⁻, so [H₃O⁺] = [A⁻] = 10^−3.15 = 7.08 × 10⁻⁴ M\n' +
      '[HA] = 0.050 − 7.08 × 10⁻⁴ = 0.0493 M\n' +
      'Ka = (7.08 × 10⁻⁴)² / 0.0493 = 5.01 × 10⁻⁷ / 0.0493 = 1.0 × 10⁻⁵\n' +
      '% ionization = (7.08 × 10⁻⁴ / 0.050) × 100 = 1.4%\n' +
      'Traps: 5.0 × 10⁻⁷ is [H₃O⁺]² without dividing by [HA]. 0.071% forgets to divide by the initial acid concentration. 1.4 × 10⁻² is the fraction ionized ([H₃O⁺]/C), not Ka.'
  },

  // ── Ch 17 · Aqueous Equilibria ──
  {
    section: I, chapter: 'Ch 17 · Aqueous Equilibria', difficulty: 'H', type: 'mcq',
    q: 'You need 1.00 L of buffer at pH = 9.56, and you have NH₃, NH₄Cl and HCl available (Kb of NH₃ = 1.8 × 10⁻⁵, so pKa of NH₄⁺ = 9.26). Which mixture, diluted to 1.00 L, gives pH 9.56?',
    choices: [
      '0.30 mol NH₃ + 0.10 mol HCl',
      '0.20 mol NH₃ + 0.10 mol HCl',
      '0.10 mol NH₃ + 0.20 mol NH₄Cl',
      '0.20 mol NH₃ + 0.20 mol HCl'
    ],
    correct: 0,
    explanation:
      'Henderson–Hasselbalch: 9.56 = 9.26 + log([NH₃]/[NH₄⁺]) → [NH₃]/[NH₄⁺] = 10^0.30 = 2.0\n' +
      'The strong acid reacts completely first: NH₃ + H⁺ → NH₄⁺\n' +
      '0.30 mol NH₃ + 0.10 mol HCl → 0.20 mol NH₃ left + 0.10 mol NH₄⁺ formed → ratio 2.0 → pH = 9.26 + log 2.0 = 9.56 ✓\n' +
      'Traps:\n' +
      '• 0.20 mol NH₃ + 0.10 mol HCl leaves 0.10 mol NH₃ and 0.10 mol NH₄⁺, so pH = pKa = 9.26. This trap forgets that the HCl uses up NH₃.\n' +
      '• 0.10 mol NH₃ + 0.20 mol NH₄Cl gives a ratio of 0.5 → pH = 8.96 (ratio inverted).\n' +
      '• 0.20 mol NH₃ + 0.20 mol HCl converts ALL the NH₃ to NH₄⁺. No base remains, so it is not a buffer (pH ≈ 5).'
  },
  {
    section: I, chapter: 'Ch 17 · Aqueous Equilibria', difficulty: 'H', type: 'mcq',
    q: 'A 25.00 mL sample of 0.120 M formic acid, HCOOH (Ka = 1.8 × 10⁻⁴), is titrated with 0.100 M NaOH. What is the pH at the equivalence point?',
    choices: ['8.24', '7.00', '5.76', '8.41'],
    correct: 0,
    explanation:
      '1) Volume to equivalence: mol HCOOH = 0.02500 L × 0.120 M = 3.00 × 10⁻³ mol = mol OH⁻ needed → V = 3.00 × 10⁻³ / 0.100 = 30.00 mL\n' +
      '2) At equivalence all the acid has become HCOO⁻: 3.00 × 10⁻³ mol in 25.00 + 30.00 = 55.00 mL → [HCOO⁻] = 0.0545 M\n' +
      '3) HCOO⁻ is a weak base: Kb = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁴ = 5.6 × 10⁻¹¹\n' +
      '[OH⁻] = √(5.6 × 10⁻¹¹ × 0.0545) = 1.74 × 10⁻⁶ M → pOH = 5.76 → pH = 8.24\n' +
      'Traps: 7.00 is only true for a strong acid titrated with a strong base. 5.76 is the pOH. 8.41 uses the original 0.120 M acid concentration and ignores the dilution to 55.00 mL. A weak acid titrated with a strong base always has an equivalence pH above 7 because the conjugate base hydrolyzes.'
  },
  {
    section: I, chapter: 'Ch 17 · Aqueous Equilibria', difficulty: 'M', type: 'mcq',
    q: 'Which salt has the GREATEST molar solubility in pure water?',
    choices: [
      'Ag₂CrO₄, Ksp = 1.1 × 10⁻¹²',
      'AgCl, Ksp = 1.8 × 10⁻¹⁰',
      'BaSO₄, Ksp = 1.1 × 10⁻¹⁰',
      'Ca₃(PO₄)₂, Ksp = 2.1 × 10⁻³³'
    ],
    correct: 0,
    explanation:
      'Ksp values can be compared directly only when the salts produce the same number of ions. Convert each one to molar solubility s:\n' +
      '• AgCl (1 : 1): Ksp = s² → s = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ M\n' +
      '• BaSO₄ (1 : 1): s = √(1.1 × 10⁻¹⁰) = 1.0 × 10⁻⁵ M\n' +
      '• Ag₂CrO₄ (2 : 1): Ksp = (2s)²(s) = 4s³ → s = (1.1 × 10⁻¹² / 4)^⅓ = 6.5 × 10⁻⁵ M ← largest\n' +
      '• Ca₃(PO₄)₂ (3 : 2): Ksp = (3s)³(2s)² = 108s⁵ → s = (2.1 × 10⁻³³ / 108)^⅕ = 1.1 × 10⁻⁷ M\n' +
      'Trap: AgCl has the largest Ksp, but Ag₂CrO₄ dissolves about five times more (in mol/L) because its Ksp contains s³ rather than s².'
  },
  {
    section: I, chapter: 'Ch 17 · Aqueous Equilibria', difficulty: 'H', type: 'mcq',
    q: 'An antacid suspension contains Mg(OH)₂ (Ksp = 5.6 × 10⁻¹²). What is the molar solubility of Mg(OH)₂ in a solution buffered at pH 10.00?',
    choices: ['5.6 × 10⁻⁴ M', '1.1 × 10⁻⁴ M', '5.6 × 10⁻⁸ M', '1.4 × 10⁻⁴ M'],
    correct: 0,
    explanation:
      'pH 10.00 → pOH = 4.00 → [OH⁻] = 1.0 × 10⁻⁴ M, and the buffer holds it constant.\n' +
      'Mg(OH)₂(s) ⇌ Mg²⁺ + 2 OH⁻; Ksp = [Mg²⁺][OH⁻]²\n' +
      's = [Mg²⁺] = Ksp/[OH⁻]² = 5.6 × 10⁻¹² / (1.0 × 10⁻⁴)² = 5.6 × 10⁻¹² / 1.0 × 10⁻⁸ = 5.6 × 10⁻⁴ M\n' +
      'Traps: 1.1 × 10⁻⁴ M is the solubility in pure water (4s³ = Ksp), which ignores the buffer. 5.6 × 10⁻⁸ M forgets to square [OH⁻]. 1.4 × 10⁻⁴ M uses 2 × [OH⁻]; the 2 is already accounted for by the exponent, and here [OH⁻] is fixed by the buffer, not by the dissolving solid.\n' +
      'Note: the solubility is HIGHER than in pure water (5.6 × 10⁻⁴ vs 1.1 × 10⁻⁴ M). A saturated Mg(OH)₂ solution in pure water has pH ≈ 10.35, so pH 10.00 has less OH⁻. More acidic solutions dissolve basic salts better, and that is how an antacid works in the stomach.'
  },
  {
    section: I, chapter: 'Ch 17 · Aqueous Equilibria', difficulty: 'M', type: 'mcq',
    q: 'A 100.0 mL portion of 0.010 M CaCl₂ is mixed with 100.0 mL of 0.0080 M Na₂SO₄. Will CaSO₄ (Ksp = 4.9 × 10⁻⁵) precipitate?',
    choices: [
      'Q = 2.0 × 10⁻⁵; Q < Ksp, so no precipitate forms',
      'Q = 8.0 × 10⁻⁵; Q > Ksp, so CaSO₄ precipitates',
      'Q = 2.0 × 10⁻⁵; Q < Ksp, so CaSO₄ precipitates',
      'Q = 4.0 × 10⁻⁵; Q < Ksp, so no precipitate forms'
    ],
    correct: 0,
    explanation:
      'Mixing doubles the volume to 200.0 mL, so each concentration is halved:\n' +
      '[Ca²⁺] = 0.010 × (100.0/200.0) = 0.0050 M; [SO₄²⁻] = 0.0080 × (100.0/200.0) = 0.0040 M\n' +
      'Q = [Ca²⁺][SO₄²⁻] = (0.0050)(0.0040) = 2.0 × 10⁻⁵\n' +
      'Q < Ksp → the solution is unsaturated → no precipitate. (Q = Ksp means saturated; if Q > Ksp, solid precipitates until Q = Ksp.)\n' +
      'Traps: 8.0 × 10⁻⁵ uses the concentrations before mixing. “Q < Ksp, so it precipitates” reverses the rule. 4.0 × 10⁻⁵ dilutes only one of the two solutions: right conclusion, wrong Q.'
  },
  {
    section: I, chapter: 'Ch 17 · Aqueous Equilibria', difficulty: 'M', type: 'mcq',
    q: 'Silver chloride dissolves in aqueous ammonia: AgCl(s) + 2 NH₃(aq) ⇌ [Ag(NH₃)₂]⁺(aq) + Cl⁻(aq). Given Ksp(AgCl) = 1.8 × 10⁻¹⁰ and Kf([Ag(NH₃)₂]⁺) = 1.1 × 10⁷, what is K for this reaction?',
    choices: ['2.0 × 10⁻³', '1.6 × 10⁻¹⁷', '6.1 × 10¹⁶', '1.8 × 10⁻¹⁰'],
    correct: 0,
    explanation:
      'The overall reaction is the sum of two steps, so multiply their constants:\n' +
      'AgCl(s) ⇌ Ag⁺ + Cl⁻   Ksp = 1.8 × 10⁻¹⁰\n' +
      'Ag⁺ + 2 NH₃ ⇌ [Ag(NH₃)₂]⁺   Kf = 1.1 × 10⁷\n' +
      'K = Ksp × Kf = (1.8 × 10⁻¹⁰)(1.1 × 10⁷) = 2.0 × 10⁻³\n' +
      'K is about 10⁷ times larger than Ksp. NH₃ ties up Ag⁺ as the complex ion, which pulls the dissolution equilibrium to the right (Le Chatelier), so AgCl is far more soluble in NH₃(aq) than in water.\n' +
      'Traps: 1.6 × 10⁻¹⁷ (Ksp/Kf) and 6.1 × 10¹⁶ (Kf/Ksp) divide instead of multiplying; you take a reciprocal only when a step is reversed. 1.8 × 10⁻¹⁰ ignores the complex formation.'
  },

  // ── Ch 18 · Entropy & Free Energy ──
  {
    section: I, chapter: 'Ch 18 · Entropy & Free Energy', difficulty: 'M', type: 'mcq',
    q: 'Which process has a NEGATIVE ΔS°(system) and yet is spontaneous at 25 °C?',
    choices: [
      'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)',
      'H₂O(l) → H₂O(s) at 25 °C',
      'Diethyl ether(l) → diethyl ether(g) in an open beaker',
      'CaCO₃(s) → CaO(s) + CO₂(g) at 25 °C'
    ],
    correct: 0,
    explanation:
      'Precipitation turns two freely moving aqueous ions into an ordered solid, so ΔS(sys) < 0. It is still spontaneous because it is strongly exothermic. The heat released raises the entropy of the surroundings (ΔS(surr) = −ΔH/T) by more than the system loses, so ΔS(univ) > 0. Equivalently, ΔG = ΔH − TΔS < 0 because ΔH is large and negative.\n' +
      'Why not the others: freezing water does have ΔS < 0, but at 25 °C it is NOT spontaneous, because above 0 °C the −TΔS term outweighs ΔH. Evaporation increases entropy (liquid → gas). CaCO₃ decomposition also increases entropy (a gas forms), and it is non-spontaneous at 25 °C anyway; it needs roughly 840 °C.'
  },
  {
    section: I, chapter: 'Ch 18 · Entropy & Free Energy', difficulty: 'M', type: 'mcq',
    q: 'For 2 NO(g) + O₂(g) → 2 NO₂(g) at 298 K, ΔH° = −114.4 kJ and ΔS° = −146.5 J/K. What is ΔS°(universe), and is the reaction spontaneous under standard conditions?',
    choices: ['+237 J/K; spontaneous', '−530 J/K; not spontaneous', '−146 J/K; not spontaneous', '+530 J/K; spontaneous'],
    correct: 0,
    explanation:
      'ΔS(surr) = −ΔH(sys)/T = −(−114,400 J)/298 K = +383.9 J/K (the heat released warms the surroundings)\n' +
      'ΔS(univ) = ΔS(sys) + ΔS(surr) = −146.5 + 383.9 = +237 J/K > 0 → spontaneous (second law)\n' +
      'Check with ΔG: ΔG° = −114.4 − 298(−0.1465) = −70.7 kJ < 0 ✓ (ΔG = −TΔS(univ))\n' +
      'Traps: −530 J/K uses the wrong sign for ΔS(surr). −146 J/K forgets to convert kJ to J, which makes ΔS(surr) only 0.38 J/K. +530 J/K flips the sign of ΔS(sys).'
  },
  {
    section: I, chapter: 'Ch 18 · Entropy & Free Energy', difficulty: 'M', type: 'mcq',
    q: 'Iron ore can be reduced with hydrogen: Fe₂O₃(s) + 3 H₂(g) → 2 Fe(s) + 3 H₂O(g), with ΔH° = +98.8 kJ and ΔS° = +141.5 J/K. Assuming these values do not change with temperature, under what conditions is the reaction spontaneous?',
    choices: [
      'Only above about 698 K',
      'Only below about 698 K',
      'Only above about 0.698 K',
      'At all temperatures, because ΔS° > 0'
    ],
    correct: 0,
    explanation:
      'ΔH > 0 is unfavorable and ΔS > 0 is favorable. The reaction is spontaneous only when the TΔS term outweighs ΔH, which happens at HIGH temperature.\n' +
      'Set ΔG° = 0 to find the crossover: T = ΔH°/ΔS° = 98,800 J ÷ 141.5 J/K = 698 K (≈ 425 °C)\n' +
      'Above 698 K, ΔG° < 0. Example at 800 K: ΔG° = 98.8 − 800(0.1415) = −14.4 kJ.\n' +
      'Traps: “below 698 K” is the pattern for ΔH < 0 with ΔS < 0. 0.698 K comes from leaving ΔH in kJ while ΔS is in J/K. A positive ΔS alone does not guarantee spontaneity when ΔH is also positive.'
  },
  {
    section: I, chapter: 'Ch 18 · Entropy & Free Energy', difficulty: 'M', type: 'mcq',
    q: 'Use these data at 25 °C:\nC(s) + O₂(g) → CO₂(g)   ΔG° = −394.4 kJ\nCO(g) + ½ O₂(g) → CO₂(g)   ΔG° = −257.2 kJ\nWhat is ΔG° for 2 C(s) + O₂(g) → 2 CO(g)?',
    choices: ['−274.4 kJ', '−137.2 kJ', '−651.6 kJ', '+274.4 kJ'],
    correct: 0,
    explanation:
      'Free energy is a state function, so Hess’s law works just as it does for ΔH:\n' +
      '• Keep reaction 1 and double it: 2 C(s) + 2 O₂(g) → 2 CO₂(g)   ΔG° = 2(−394.4) = −788.8 kJ\n' +
      '• Reverse reaction 2 and double it: 2 CO₂(g) → 2 CO(g) + O₂(g)   ΔG° = 2(+257.2) = +514.4 kJ\n' +
      '• Add them: 2 C(s) + O₂(g) → 2 CO(g)   ΔG° = −788.8 + 514.4 = −274.4 kJ\n' +
      'Traps: −137.2 kJ forgets to double (it is ΔfG° for ONE mole of CO). −651.6 kJ adds the reactions without reversing the second one. +274.4 kJ has the sign backwards.'
  },
  {
    section: I, chapter: 'Ch 18 · Entropy & Free Energy', difficulty: 'M', type: 'mcq',
    q: 'A reaction has ΔG° = +20.0 kJ/mol at 25 °C (298 K). What is its equilibrium constant K? (R = 8.314 J/K·mol)',
    choices: ['3.1 × 10⁻⁴', '3.2 × 10³', '0.992', '8.5 × 10⁻⁹'],
    correct: 0,
    explanation:
      'ΔG° = −RT ln K → ln K = −ΔG°/RT\n' +
      'ln K = −(20,000 J/mol) / [(8.314 J/K·mol)(298 K)] = −8.07\n' +
      'K = e^−8.07 = 3.1 × 10⁻⁴\n' +
      'A positive ΔG° always gives K < 1 (reactants favored at equilibrium), but K is not zero; some product does form.\n' +
      'Traps: 3.2 × 10³ drops the minus sign. 0.992 leaves ΔG° in kJ while R is in J. 8.5 × 10⁻⁹ uses 10ˣ instead of eˣ; the equation uses the natural log.'
  },
  {
    section: I, chapter: 'Ch 18 · Entropy & Free Energy', difficulty: 'H', type: 'mcq',
    q: 'For a certain reaction, ΔG° = +15 kJ/mol at 298 K. Which statement is correct?',
    choices: [
      'The reaction can still proceed in the forward direction if Q is small enough, because ΔG = ΔG° + RT ln Q can be negative',
      'The reaction cannot occur in the forward direction under any conditions at 298 K',
      'K is greater than 1, so products are favored at equilibrium',
      'At equilibrium ΔG° becomes zero, so K = 1'
    ],
    correct: 0,
    explanation:
      'ΔG° describes only the standard state, where every term in Q equals 1. The actual driving force is ΔG = ΔG° + RT ln Q. Here K = e^−(15,000/(8.314 × 298)) ≈ 2.3 × 10⁻³. Whenever Q is smaller than K (for example, when products are continuously removed), RT ln Q is more negative than −15 kJ, so ΔG < 0 and the forward reaction runs.\n' +
      'Why the others are wrong: a positive ΔG° does not forbid the reaction. It means K < 1, not K > 1. At equilibrium it is ΔG, not ΔG°, that equals zero. ΔG° is a fixed constant at a given temperature, which is why K is not 1.'
  },

  // ── Ch 19 · Electrochemistry ──
  {
    section: I, chapter: 'Ch 19 · Electrochemistry', difficulty: 'M', type: 'mcq',
    q: 'Oxalate is titrated with permanganate in acidic solution:\nMnO₄⁻(aq) + C₂O₄²⁻(aq) → Mn²⁺(aq) + CO₂(g)\nWhen the equation is balanced with the smallest whole-number coefficients, how many H⁺ and H₂O appear, and how many electrons are transferred?',
    choices: [
      '16 H⁺ (reactant side), 8 H₂O (product side), 10 e⁻ transferred',
      '8 H⁺ (reactant side), 4 H₂O (product side), 5 e⁻ transferred',
      '16 H⁺ (reactant side), 8 H₂O (product side), 7 e⁻ transferred',
      '16 H⁺ (reactant side), 8 H₂O (product side), 20 e⁻ transferred'
    ],
    correct: 0,
    explanation:
      'Reduction: MnO₄⁻ → Mn²⁺. Balance O with 4 H₂O, then H with 8 H⁺, then charge (+7 on the left vs +2 on the right) with 5 e⁻:\n' +
      'MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O\n' +
      'Oxidation: C₂O₄²⁻ → 2 CO₂ + 2 e⁻ (each C goes from +3 to +4, and there are 2 C atoms)\n' +
      'Match the electrons (LCM of 5 and 2 = 10): multiply the reduction by 2 and the oxidation by 5:\n' +
      '2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O   (n = 10 e⁻)\n' +
      'Charge check: (−2) + (−10) + (+16) = +4 on the left; 2(+2) = +4 on the right ✓\n' +
      'Traps: 8 H⁺/4 H₂O/5 e⁻ stops at the Mn half-reaction. 7 e⁻ just adds 5 + 2. 20 e⁻ counts the electrons on both sides. The electrons lost must equal the electrons gained, and they cancel in the final equation.'
  },
  {
    section: I, chapter: 'Ch 19 · Electrochemistry', difficulty: 'E', type: 'mcq',
    q: 'A voltaic cell is built as Zn(s) | Zn²⁺(aq) || Ag⁺(aq) | Ag(s), with a KNO₃ salt bridge. Which statement is correct while the cell operates?',
    choices: [
      'Electrons flow through the external wire from Zn to Ag, and NO₃⁻ ions from the salt bridge move into the Zn²⁺ compartment',
      'Electrons flow through the external wire from Ag to Zn, because Ag is the anode',
      'Electrons flow through the salt bridge from the Zn compartment to the Ag compartment',
      'The Ag electrode loses mass while the Zn electrode gains mass'
    ],
    correct: 0,
    explanation:
      'Cell notation puts the anode to the left of “||” and the cathode to the right.\n' +
      '• Anode (oxidation, −): Zn(s) → Zn²⁺ + 2 e⁻, so the Zn electrode loses mass.\n' +
      '• Cathode (reduction, +): Ag⁺ + e⁻ → Ag(s), so the Ag electrode gains mass.\n' +
      'Electrons travel through the wire from the anode to the cathode (Zn → Ag). Inside the cell, IONS carry the charge. Zn²⁺ builds up at the anode, so anions (NO₃⁻) migrate toward it, while K⁺ migrates toward the cathode, where Ag⁺ is being removed.\n' +
      'Traps: Ag is the cathode, not the anode. Electrons never travel through the salt bridge or the solution. The mass changes are reversed in the last choice.'
  },
  {
    section: I, chapter: 'Ch 19 · Electrochemistry', difficulty: 'M', type: 'mcq',
    q: 'A steel (iron) ship hull is protected by attaching blocks of another metal that corrode instead of the iron. Using the standard reduction potentials Fe²⁺/Fe = −0.44 V, Mg²⁺/Mg = −2.37 V, Sn²⁺/Sn = −0.14 V and Cu²⁺/Cu = +0.34 V, which choice and reasoning are correct?',
    choices: [
      'Mg, because its more negative E° means it is oxidized more easily than Fe, so it acts as the anode',
      'Cu, because its more positive E° makes Cu a stronger reducing agent than Fe',
      'Sn, because it is oxidized less easily than Fe, so the block lasts longer',
      'Mg, because Mg²⁺ is a stronger oxidizing agent than Fe²⁺'
    ],
    correct: 0,
    explanation:
      'A sacrificial anode must be oxidized in preference to the iron. That means it must be a STRONGER reducing agent than Fe, i.e., a metal with a MORE NEGATIVE reduction potential. Only Mg (−2.37 V) lies below Fe (−0.44 V). For Mg | Mg²⁺ || Fe²⁺ | Fe, E°cell = −0.44 − (−2.37) = +1.93 V, so Mg is oxidized and any Fe²⁺ that forms is reduced back to Fe.\n' +
      'Traps: Cu and Sn have more positive E° values than Fe, so they are WEAKER reducing agents. Coupled to iron they would act as cathodes and make the iron corrode faster. Mg²⁺ is a very weak oxidizing agent (its E° is very negative), so the last choice gives the right metal for the wrong reason. The key is that Mg METAL is the strongest reducing agent in the group.'
  },
  {
    section: I, chapter: 'Ch 19 · Electrochemistry', difficulty: 'M', type: 'mcq',
    q: 'Calculate ΔG° for 2 Al(s) + 3 Cu²⁺(aq) → 2 Al³⁺(aq) + 3 Cu(s). (E°: Al³⁺/Al = −1.66 V; Cu²⁺/Cu = +0.34 V; F = 96,500 C/mol)',
    choices: ['−1.16 × 10³ kJ', '−386 kJ', '−764 kJ', '+1.16 × 10³ kJ'],
    correct: 0,
    explanation:
      'E°cell = E°cathode − E°anode = (+0.34) − (−1.66) = +2.00 V (Cu²⁺ is reduced; Al is oxidized)\n' +
      'n: 2 Al → 2 Al³⁺ + 6 e⁻ and 3 Cu²⁺ + 6 e⁻ → 3 Cu, so n = 6 mol e⁻\n' +
      'ΔG° = −nFE° = −(6)(96,500 C/mol)(2.00 V) = −1,158,000 J = −1.16 × 10³ kJ (1 C·V = 1 J)\n' +
      'The potentials are NOT multiplied by the coefficients, because E° is an intensive property. The stoichiometry enters only through n.\n' +
      'Traps: −386 kJ uses n = 2. −764 kJ uses E° = 1.32 V (1.66 − 0.34, the wrong combination of the two potentials). +1.16 × 10³ kJ has the wrong sign; a positive E° always gives a negative ΔG°.'
  },
  {
    section: I, chapter: 'Ch 19 · Electrochemistry', difficulty: 'M', type: 'mcq',
    q: 'For Cu(s) + 2 Ag⁺(aq) ⇌ Cu²⁺(aq) + 2 Ag(s), E°cell = +0.46 V at 25 °C. What is the equilibrium constant K?',
    choices: ['3.5 × 10¹⁵', '5.9 × 10⁷', '5.6 × 10⁶', '2.9 × 10⁻¹⁶'],
    correct: 0,
    explanation:
      'log K = nE°/0.0592 with n = 2 (Cu → Cu²⁺ + 2 e⁻; 2 Ag⁺ + 2 e⁻ → 2 Ag)\n' +
      'log K = (2)(0.46)/0.0592 = 15.54 → K = 10^15.54 = 3.5 × 10¹⁵\n' +
      '(ln K = nE°/0.0257 = 35.8 gives the same K.)\n' +
      'A positive E° means ΔG° < 0 and K > 1, so the reaction goes essentially to completion.\n' +
      'Traps: 5.9 × 10⁷ uses n = 1. 5.6 × 10⁶ takes e^15.54, mixing the 0.0592 “log” constant with ln. 2.9 × 10⁻¹⁶ inverts K; that is K for the reverse reaction.'
  },
  {
    section: I, chapter: 'Ch 19 · Electrochemistry', difficulty: 'H', type: 'mcq',
    q: 'A concentration cell is set up as Cu(s) | Cu²⁺(0.0010 M) || Cu²⁺(1.0 M) | Cu(s) at 25 °C. What is the cell potential?',
    choices: ['+0.089 V', '0.000 V', '+0.178 V', '−0.089 V'],
    correct: 0,
    explanation:
      'Both electrodes are Cu/Cu²⁺, so E°cell = 0. The overall change moves Cu²⁺ from the concentrated side to the dilute side:\n' +
      'Cu²⁺(1.0 M, cathode side) → Cu²⁺(0.0010 M, anode side); n = 2\n' +
      'Q = [Cu²⁺]anode / [Cu²⁺]cathode = 0.0010/1.0 = 1.0 × 10⁻³\n' +
      'E = E° − (0.0592/n) log Q = 0 − (0.0592/2)(−3.00) = +0.089 V\n' +
      'The dilute side is the anode: Cu dissolves there, raising its [Cu²⁺]. The concentrated side is the cathode: Cu plates out. The cell runs until the two concentrations are equal and E = 0.\n' +
      'Traps: 0.000 V confuses E° with E. 0.178 V uses n = 1. −0.089 V inverts Q.'
  },

  // ── Ch 25 · Nuclear Chemistry ──
  {
    section: I, chapter: 'Ch 25 · Nuclear Chemistry', difficulty: 'E', type: 'mcq',
    q: 'Household smoke detectors contain a tiny sealed source of americium-241, an alpha emitter. Which choice gives the correct decay product and a correct statement about the radiation?',
    choices: [
      '²³⁷₉₃Np; alpha particles are stopped by a sheet of paper or the outer layer of skin, so the sealed source is not a hazard outside the body',
      '²³⁷₉₃Np; alpha particles are the most penetrating type of radiation, so the detector must be lead-shielded',
      '²⁴¹₉₆Cm; alpha particles are stopped by a sheet of paper',
      '²³⁷₉₁Pa; alpha particles are stopped by a sheet of paper'
    ],
    correct: 0,
    explanation:
      'Alpha emission removes a ⁴₂He nucleus, so A drops by 4 and Z drops by 2.\n' +
      '²⁴¹₉₅Am → ²³⁷₉₃Np + ⁴₂He (check: 241 = 237 + 4; 95 = 93 + 2)\n' +
      'Penetrating power: α (stopped by paper or skin) < β (stopped by a few mm of aluminum or wood) < γ (needs thick lead or concrete). Alpha emitters are dangerous mainly if inhaled or swallowed, because then they deposit all their energy in nearby tissue.\n' +
      'Traps: α particles are the LEAST penetrating. ²⁴¹₉₆Cm would be the product of β emission (Z up by 1, A unchanged). ²³⁷₉₁Pa subtracts 4 from Z as well as from A.'
  },
  {
    section: I, chapter: 'Ch 25 · Nuclear Chemistry', difficulty: 'M', type: 'mcq',
    q: 'Carbon-11 (used in PET scans) and carbon-14 are both radioactive. Using neutron-to-proton ratios, predict the most likely decay mode and product of each.',
    choices: [
      'C-11: positron emission → ¹¹₅B; C-14: beta emission → ¹⁴₇N',
      'C-11: beta emission → ¹¹₇N; C-14: positron emission → ¹⁴₅B',
      'C-11: alpha emission → ⁷₄Be; C-14: beta emission → ¹⁴₇N',
      'C-11: positron emission → ¹¹₇N; C-14: beta emission → ¹⁴₅B'
    ],
    correct: 0,
    explanation:
      'For light nuclei (Z < 20) the stable n/p ratio is about 1.\n' +
      '• C-11: 6 p, 5 n → n/p = 0.83, too FEW neutrons (below the band of stability). It converts a proton into a neutron by positron emission (or electron capture): ¹¹₆C → ¹¹₅B + ⁰₊₁e. Z drops by 1 and A is unchanged.\n' +
      '• C-14: 6 p, 8 n → n/p = 1.33, too MANY neutrons (above the band). It converts a neutron into a proton by beta emission: ¹⁴₆C → ¹⁴₇N + ⁰₋₁e. Z rises by 1 and A is unchanged.\n' +
      'Traps: one choice swaps the two modes. Alpha emission is typical of heavy nuclei (Z > 83), not light ones. The last choice has the right modes but moves Z in the wrong direction: positron emission lowers Z, and beta emission raises it.'
  },
  {
    section: I, chapter: 'Ch 25 · Nuclear Chemistry', difficulty: 'M', type: 'mcq',
    q: 'The uranium-238 decay series ends at stable lead-206 (²³⁸₉₂U → … → ²⁰⁶₈₂Pb). How many alpha and beta particles are emitted in total?',
    choices: ['8 α and 6 β', '6 α and 8 β', '8 α and 10 β', '16 α and 6 β'],
    correct: 0,
    explanation:
      'Only alpha decay changes the mass number, so work out the mass first:\n' +
      'ΔA = 238 − 206 = 32 → 32/4 = 8 α particles\n' +
      '8 α particles lower Z by 8 × 2 = 16: 92 − 16 = 76. Lead has Z = 82, so Z must rise by 6 → 6 β⁻ particles (each raises Z by 1 without changing A).\n' +
      'Check: Z = 92 − 16 + 6 = 82 ✓; A = 238 − 32 = 206 ✓\n' +
      'Traps: 6 α/8 β swaps the counts. 8 α/10 β assumes β emission lowers Z (92 − 82 = 10). 16 α treats an alpha particle as having a mass of 2.'
  },
  {
    section: I, chapter: 'Ch 25 · Nuclear Chemistry', difficulty: 'H', type: 'mcq',
    q: 'Calculate the binding energy per nucleon of carbon-12 (atomic mass exactly 12.00000 g/mol) using ¹H atom = 1.00783 g/mol, neutron = 1.00866 g/mol and c = 2.998 × 10⁸ m/s. Iron-56 has a binding energy of 8.48 × 10⁸ kJ/mol nucleons. Which answer is correct?',
    choices: [
      '7.41 × 10⁸ kJ/mol nucleons; Fe-56 is the more stable nucleus',
      '8.89 × 10⁹ kJ/mol nucleons; C-12 is the more stable nucleus',
      '7.41 × 10¹¹ kJ/mol nucleons; C-12 is the more stable nucleus',
      '7.41 × 10⁸ kJ/mol nucleons; C-12 is the more stable nucleus'
    ],
    correct: 0,
    explanation:
      'Mass of the separate particles: 6(1.00783) + 6(1.00866) = 6.04698 + 6.05196 = 12.09894 g/mol\n' +
      'Mass defect: Δm = 12.00000 − 12.09894 = −0.09894 g/mol = −9.894 × 10⁻⁵ kg/mol (Δm must be in kg)\n' +
      'Binding energy: Eb = |Δm|c² = (9.894 × 10⁻⁵ kg/mol)(2.998 × 10⁸ m/s)² = 8.893 × 10¹² J/mol = 8.89 × 10⁹ kJ/mol\n' +
      'Per nucleon (12 nucleons): 8.89 × 10⁹ / 12 = 7.41 × 10⁸ kJ/mol nucleons\n' +
      'A larger binding energy per nucleon means a more stable nucleus. Fe-56 (8.48 × 10⁸) is higher than C-12 (7.41 × 10⁸). Iron sits at the peak of the binding-energy curve, which is why fusion of light nuclei and fission of heavy nuclei both release energy.\n' +
      'Traps: 8.89 × 10⁹ is the TOTAL binding energy, not divided by the 12 nucleons. 7.41 × 10¹¹ leaves Δm in g/mol. The last choice has the right number but the wrong stability conclusion.'
  },

  // ─────────────────── PART II — SHORT ANSWER & CALCULATIONS ───────────────────
  {
    section: II, chapter: 'Ch 14 · Kinetics', difficulty: 'M', type: 'math',
    q: 'An anesthetic drug is cleared from the blood by first-order kinetics with a half-life of 3.5 h. Right after a dose, the plasma concentration is 12.0 mg/L. How many hours does it take to fall to 2.0 mg/L?',
    correct: 9.05, unit: 'h', tolerance: 0.03,
    hint: 'Get k from t½ = 0.693/k, then use ln([A]t/[A]₀) = −kt. Any concentration unit works because only the ratio matters.',
    explanation:
      'Step 1: k = 0.693/t½ = 0.693/3.5 h = 0.198 h⁻¹\n' +
      'Step 2: ln([A]t/[A]₀) = −kt → ln(2.0/12.0) = −(0.198 h⁻¹)t\n' +
      'ln(0.1667) = −1.792 → t = 1.792 / 0.198 h⁻¹ = 9.05 h (≈ 9.0 h to 2 sig figs, set by 3.5 h and 2.0 mg/L)\n' +
      'Check: 9.05 h is 2.6 half-lives, and (½)^2.6 = 0.167 = 2.0/12.0 ✓\n' +
      'Common mistakes: using log instead of ln gives 3.93 h. Reasoning that a 6-fold drop means “6 half-lives” (6 × 3.5 = 21 h) is wrong, because a 6-fold drop is only log₂6 = 2.6 half-lives. Using the zero- or second-order equation also gives the wrong time.'
  },
  {
    section: II, chapter: 'Ch 14 · Kinetics', difficulty: 'H', type: 'math',
    q: 'A reaction has k = 2.4 × 10⁻³ s⁻¹ at 25.0 °C and k = 1.5 × 10⁻² s⁻¹ at 45.0 °C. Calculate the activation energy, Eₐ, in kJ/mol. (R = 8.314 J/K·mol)',
    correct: 72.3, unit: 'kJ/mol', tolerance: 0.03,
    hint: 'ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂), with T in kelvin.',
    explanation:
      'T₁ = 25.0 + 273.15 = 298.15 K; T₂ = 45.0 + 273.15 = 318.15 K\n' +
      'ln(k₂/k₁) = ln(1.5 × 10⁻² / 2.4 × 10⁻³) = ln(6.25) = 1.833\n' +
      '1/T₁ − 1/T₂ = 0.0033540 − 0.0031432 = 2.108 × 10⁻⁴ K⁻¹\n' +
      'Eₐ = R × ln(k₂/k₁) / (1/T₁ − 1/T₂) = (8.314 J/K·mol)(1.833) / (2.108 × 10⁻⁴ K⁻¹) = 7.23 × 10⁴ J/mol = 72.3 kJ/mol\n' +
      'Common mistakes: using °C instead of K gives about 0.86 kJ/mol. Using log instead of ln gives 31.4 kJ/mol. Forgetting to convert J to kJ gives 72,300. Eₐ must come out positive; a negative value means the 1/T terms were subtracted in the wrong order.'
  },
  {
    section: II, chapter: 'Ch 15 · Equilibrium', difficulty: 'H', type: 'math',
    q: 'At 25 °C, N₂O₄(g) ⇌ 2 NO₂(g) has Kc = 4.6 × 10⁻³. If 0.300 mol N₂O₄ is placed in an empty 2.00 L flask, what is [NO₂] at equilibrium? (Decide whether the “x is small” approximation is allowed.)',
    correct: 0.0251, unit: 'M', tolerance: 0.03,
    hint: 'Initial [N₂O₄] = 0.150 M. Compare 100 × K with [N₂O₄]₀; if 100 × K is larger, use the quadratic formula. Remember that [NO₂] = 2x.',
    explanation:
      '[N₂O₄]₀ = 0.300 mol / 2.00 L = 0.150 M\n' +
      'ICE: N₂O₄ 0.150 − x; NO₂ 0 + 2x\n' +
      'Kc = (2x)²/(0.150 − x) = 4x²/(0.150 − x) = 4.6 × 10⁻³\n' +
      'Approximation test: 100 × K = 0.46 > 0.150, so the approximation is NOT safe → solve the quadratic.\n' +
      '4x² = 4.6 × 10⁻³(0.150 − x) → 4x² + (4.6 × 10⁻³)x − 6.9 × 10⁻⁴ = 0\n' +
      'x = [−4.6 × 10⁻³ + √((4.6 × 10⁻³)² + 4(4)(6.9 × 10⁻⁴))] / (2 × 4) = (−0.0046 + 0.10517)/8 = 0.01257 M\n' +
      '[NO₂] = 2x = 0.0251 M; [N₂O₄] = 0.150 − 0.0126 = 0.137 M\n' +
      'Check: (0.0251)² / 0.137 = 4.6 × 10⁻³ ✓\n' +
      'Common mistakes: the shortcut (4x² = 4.6 × 10⁻³ × 0.150) gives 0.0263 M, about 5% too high. Other errors: forgetting to convert mol to M (using 0.300), reporting x (0.0126 M) instead of 2x, and writing 2x instead of (2x)² in the K expression.'
  },
  {
    section: II, chapter: 'Ch 16 · Acids & Bases', difficulty: 'H', type: 'math',
    q: 'One 325 mg aspirin tablet (acetylsalicylic acid, HC₉H₇O₄, 180.16 g/mol, monoprotic, Ka = 3.0 × 10⁻⁴) is dissolved in water to make 250.0 mL of solution. Calculate the pH.',
    correct: 2.88, unit: 'pH units', tolerance: 0.01,
    hint: 'Find the molarity first. Then check whether x is small compared with the initial concentration. It is not, so use the quadratic formula.',
    explanation:
      'mol = 0.325 g / 180.16 g/mol = 1.804 × 10⁻³ mol; C = 1.804 × 10⁻³ mol / 0.2500 L = 7.22 × 10⁻³ M\n' +
      'HA + H₂O ⇌ H₃O⁺ + A⁻; Ka = x²/(C − x) = 3.0 × 10⁻⁴\n' +
      'Approximation test: 100 × Ka = 0.030 > 0.00722 → not valid. Solve x² + (3.0 × 10⁻⁴)x − (3.0 × 10⁻⁴)(7.22 × 10⁻³) = 0\n' +
      'x² + (3.0 × 10⁻⁴)x − 2.165 × 10⁻⁶ = 0\n' +
      'x = [−3.0 × 10⁻⁴ + √(9.0 × 10⁻⁸ + 8.66 × 10⁻⁶)] / 2 = (−3.0 × 10⁻⁴ + 2.958 × 10⁻³)/2 = 1.33 × 10⁻³ M\n' +
      'pH = −log(1.33 × 10⁻³) = 2.88. The acid is 18% ionized, which is why the shortcut fails.\n' +
      'Common mistakes: the “x is small” shortcut gives √(2.165 × 10⁻⁶) = 1.47 × 10⁻³ M → pH 2.83. Other errors: forgetting to convert mg to g or mL to L, and treating aspirin as a strong acid (pH = −log 7.22 × 10⁻³ = 2.14).'
  },
  {
    section: II, chapter: 'Ch 16 · Acids & Bases', difficulty: 'M', type: 'short',
    q: 'Baking soda (NaHCO₃) is used as an antacid, and the hydrogen carbonate ion is amphiprotic.\n(a) Write equations showing HCO₃⁻ acting as a Brønsted acid and as a Brønsted base in water, and label the conjugate acid–base pairs.\n(b) Given Ka1(H₂CO₃) = 4.2 × 10⁻⁷ and Ka2(HCO₃⁻) = 4.8 × 10⁻¹¹, decide whether a NaHCO₃ solution is acidic or basic. Show the calculation that supports your answer.',
    answer:
      '(a) As an acid (proton donor): HCO₃⁻(aq) + H₂O(l) ⇌ CO₃²⁻(aq) + H₃O⁺(aq)\n' +
      '   Pairs: HCO₃⁻/CO₃²⁻ and H₃O⁺/H₂O\n' +
      'As a base (proton acceptor): HCO₃⁻(aq) + H₂O(l) ⇌ H₂CO₃(aq) + OH⁻(aq)\n' +
      '   Pairs: H₂CO₃/HCO₃⁻ and H₂O/OH⁻\n' +
      'Amphiprotic means it can both donate and accept a proton. Water is amphiprotic too: it is the base in the first equation and the acid in the second.\n\n' +
      '(b) Compare the two competing equilibrium constants.\n' +
      'HCO₃⁻ acting as an acid: Ka2 = 4.8 × 10⁻¹¹\n' +
      'HCO₃⁻ acting as a base: it is the conjugate base of H₂CO₃, so Kb = Kw/Ka1 = 1.0 × 10⁻¹⁴ / 4.2 × 10⁻⁷ = 2.4 × 10⁻⁸\n' +
      'Kb (2.4 × 10⁻⁸) is about 500 times larger than Ka2 (4.8 × 10⁻¹¹), so HCO₃⁻ makes more OH⁻ than H₃O⁺ and the solution is BASIC (pH ≈ 8.3). Na⁺ is a spectator ion. That is why NaHCO₃ neutralizes excess stomach acid: HCO₃⁻ + H₃O⁺ → H₂CO₃ → CO₂ + H₂O.',
    keyPoints: [
      'Acid equation: HCO₃⁻ + H₂O ⇌ CO₃²⁻ + H₃O⁺, with pairs HCO₃⁻/CO₃²⁻ and H₃O⁺/H₂O',
      'Base equation: HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻, with pairs H₂CO₃/HCO₃⁻ and H₂O/OH⁻',
      'Kb of HCO₃⁻ = Kw/Ka1 (not Kw/Ka2) = 2.4 × 10⁻⁸',
      'Kb (2.4 × 10⁻⁸) > Ka2 (4.8 × 10⁻¹¹) → the solution is basic',
      'Na⁺ is a spectator ion; the basic solution explains the antacid use'
    ],
    explanation: 'This uses Kw = Ka × Kb for a conjugate pair. The common error is computing Kb from Ka2. Ka2 describes HCO₃⁻ acting as an acid; the conjugate acid of HCO₃⁻ is H₂CO₃, whose constant is Ka1.'
  },
  {
    section: II, chapter: 'Ch 17 · Aqueous Equilibria', difficulty: 'M', type: 'math',
    q: 'Swimming-pool chlorine exists as the HOCl/OCl⁻ buffer pair (Ka of HOCl = 3.5 × 10⁻⁸). A 1.00 L test solution contains 0.100 mol HOCl and 0.100 mol NaOCl. Muriatic acid supplying 0.040 mol HCl is added (assume no volume change). Calculate the new pH.',
    correct: 7.09, unit: 'pH units', tolerance: 0.01,
    hint: 'The added H⁺ reacts completely with the base: OCl⁻ + H⁺ → HOCl. Update the moles, then use Henderson–Hasselbalch.',
    explanation:
      'pKa = −log(3.5 × 10⁻⁸) = 7.46. This is also the starting pH, because [HOCl] = [OCl⁻].\n' +
      'Do the stoichiometry first (the strong acid reacts completely with the conjugate base):\n' +
      'OCl⁻: 0.100 − 0.040 = 0.060 mol; HOCl: 0.100 + 0.040 = 0.140 mol\n' +
      'pH = pKa + log([OCl⁻]/[HOCl]) = 7.46 + log(0.060/0.140) = 7.46 + (−0.37) = 7.09\n' +
      '(The mole ratio equals the concentration ratio because both species are in the same volume.)\n' +
      'The pH dropped only 0.37 units. The same HCl in 1.00 L of pure water would give pH = −log(0.040) = 1.40. Resisting that change is what a buffer does.\n' +
      'Common mistakes: adding the H⁺ to the base instead of the acid gives 7.82. Skipping the reaction gives 7.46. Reporting the pH of the HCl alone gives 1.40.'
  },
  {
    section: II, chapter: 'Ch 17 · Aqueous Equilibria', difficulty: 'H', type: 'math',
    q: 'A saturated solution of manganese(II) hydroxide, Mn(OH)₂, has pH = 9.86 at 25 °C. Calculate Ksp for Mn(OH)₂.',
    correct: 1.9e-13, unit: '(enter like 1.9e-13)', tolerance: 0.03,
    hint: 'pH → pOH → [OH⁻]. The solid dissolves as Mn(OH)₂ → Mn²⁺ + 2 OH⁻, so [Mn²⁺] = ½[OH⁻].',
    explanation:
      'pOH = 14.00 − 9.86 = 4.14 → [OH⁻] = 10^−4.14 = 7.24 × 10⁻⁵ M\n' +
      'Mn(OH)₂(s) ⇌ Mn²⁺(aq) + 2 OH⁻(aq), so the molar solubility s = [Mn²⁺] = ½[OH⁻] = 3.62 × 10⁻⁵ M\n' +
      'Ksp = [Mn²⁺][OH⁻]² = (3.62 × 10⁻⁵)(7.24 × 10⁻⁵)² = (3.62 × 10⁻⁵)(5.25 × 10⁻⁹) = 1.9 × 10⁻¹³\n' +
      '(Ksp = 4s³ = 4(3.62 × 10⁻⁵)³ gives the same result.)\n' +
      'Common mistakes: setting [Mn²⁺] equal to [OH⁻] gives 3.8 × 10⁻¹³. Using s = [OH⁻] in 4s³ gives 1.5 × 10⁻¹². Using 10^−9.86 as [OH⁻] (skipping the pH → pOH step) gives an absurdly small value.'
  },
  {
    section: II, chapter: 'Ch 18 · Entropy & Free Energy', difficulty: 'H', type: 'math',
    q: 'Ethanol can be made by hydrating ethylene: C₂H₄(g) + H₂O(g) → C₂H₅OH(g).\nData at 25 °C:\nC₂H₄(g): ΔfH° = +52.3 kJ/mol, S° = 219.4 J/K·mol\nH₂O(g): ΔfH° = −241.8 kJ/mol, S° = 188.8 J/K·mol\nC₂H₅OH(g): ΔfH° = −235.3 kJ/mol, S° = 282.7 J/K·mol\nAssuming ΔH° and ΔS° do not change with temperature, calculate ΔG° (in kJ) at 500. K.',
    correct: 16.95, unit: 'kJ', tolerance: 0.03,
    hint: 'ΔH° = ΣnΔfH°(products) − ΣnΔfH°(reactants); find ΔS° the same way with S°; then ΔG° = ΔH° − TΔS° with ΔS° converted to kJ/K.',
    explanation:
      'ΔH° = (−235.3) − [(+52.3) + (−241.8)] = −235.3 + 189.5 = −45.8 kJ\n' +
      'ΔS° = 282.7 − (219.4 + 188.8) = 282.7 − 408.2 = −125.5 J/K = −0.1255 kJ/K\n' +
      'ΔG° (500. K) = ΔH° − TΔS° = −45.8 kJ − (500. K)(−0.1255 kJ/K) = −45.8 + 62.75 = +16.95 ≈ +17.0 kJ\n' +
      'Interpretation: ΔH < 0 and ΔS < 0, so the reaction is spontaneous only at LOW temperature. At 298 K, ΔG° = −45.8 + 37.4 = −8.4 kJ (product-favored). At 500 K, ΔG° is positive, and K = e^(−16,950/(8.314 × 500)) ≈ 0.017. The crossover temperature is T = ΔH/ΔS = 45,800/125.5 = 365 K.\n' +
      'Common mistakes: using 298 K instead of 500 K gives −8.4 kJ. Leaving ΔS in J/K gives a huge number (+62,700). Getting the sign of ΔH wrong (+45.8) gives +108.6 kJ.'
  },
  {
    section: II, chapter: 'Ch 18 · Entropy & Free Energy', difficulty: 'M', type: 'short',
    q: 'The enthalpy of fusion of ice is ΔH°fus = +6.01 kJ/mol at its normal melting point, 0 °C.\n(a) What are the signs of ΔH and ΔS for H₂O(s) → H₂O(l)? Explain each.\n(b) Calculate ΔS°fus.\n(c) Use ΔG = ΔH − TΔS to show why ice melts spontaneously at +10 °C but not at −10 °C, and state what is true at 0 °C.',
    answer:
      '(a) ΔH > 0: heat must be absorbed to break the hydrogen bonds that hold the molecules in the crystal, so melting is endothermic. ΔS > 0: the liquid has far more possible arrangements (microstates) than the ordered solid, so entropy increases.\n\n' +
      '(b) At the normal melting point the two phases are in equilibrium (ΔG = 0) and melting is reversible, so ΔS = qrev/T = ΔH/T:\n' +
      'ΔS°fus = 6010 J/mol ÷ 273.15 K = +22.0 J/K·mol\n\n' +
      '(c) ΔG = ΔH − TΔS, taking ΔH and ΔS as constant:\n' +
      'At +10 °C (283.15 K): ΔG = 6010 − (283.15)(22.0) = 6010 − 6230 = −220 J/mol < 0 → spontaneous, so ice melts.\n' +
      'At −10 °C (263.15 K): ΔG = 6010 − (263.15)(22.0) = 6010 − 5790 = +220 J/mol > 0 → not spontaneous; water freezes instead.\n' +
      'At 0 °C: ΔG = 0, and solid and liquid coexist at equilibrium.\n' +
      'Because ΔH and ΔS are both positive, melting is entropy-driven and becomes spontaneous only above T = ΔH/ΔS = 273 K. In second-law terms, above 0 °C the entropy gained by the water is larger than the entropy lost by the surroundings (−ΔH/T), so ΔS(univ) > 0.',
    keyPoints: [
      'ΔH > 0 (endothermic; hydrogen bonds broken) and ΔS > 0 (the liquid has more microstates)',
      'ΔS = ΔH/T at the melting point = 6010/273.15 = 22.0 J/K·mol (T in kelvin, kJ converted to J)',
      'ΔG < 0 at 283 K (about −220 J/mol) → melts spontaneously',
      'ΔG > 0 at 263 K (about +220 J/mol) → melting is not spontaneous (freezing is)',
      'At 0 °C ΔG = 0 (equilibrium); an entropy-driven process is favored at high T'
    ],
    explanation: 'This combines ΔS = qrev/T with ΔG = ΔH − TΔS and the four ΔH/ΔS sign cases. Here ΔH and ΔS are both positive, so the process is spontaneous only at high T.'
  },
  {
    section: II, chapter: 'Ch 19 · Electrochemistry', difficulty: 'M', type: 'math',
    q: 'Calculate the cell potential at 25 °C for\nNi(s) | Ni²⁺(1.50 M) || Ag⁺(0.010 M) | Ag(s)\n(E°: Ag⁺/Ag = +0.80 V; Ni²⁺/Ni = −0.25 V)',
    correct: 0.926, unit: 'V', tolerance: 0.03,
    hint: 'Write the overall reaction first to get n and Q. Q = [Ni²⁺]/[Ag⁺]²; don’t forget the square.',
    explanation:
      'Overall: Ni(s) + 2 Ag⁺(aq) → Ni²⁺(aq) + 2 Ag(s); n = 2\n' +
      'E°cell = E°cathode − E°anode = 0.80 − (−0.25) = +1.05 V\n' +
      'Q = [Ni²⁺]/[Ag⁺]² = 1.50/(0.010)² = 1.50 / 1.0 × 10⁻⁴ = 1.5 × 10⁴ (the solids are left out)\n' +
      'E = E° − (0.0592/n) log Q = 1.05 − (0.0592/2) log(1.5 × 10⁴) = 1.05 − (0.0296)(4.18) = 1.05 − 0.124 = 0.926 V ≈ 0.93 V\n' +
      'The low [Ag⁺] (a reactant) and high [Ni²⁺] (a product) make Q > 1, so E < E°.\n' +
      'Common mistakes: forgetting to square [Ag⁺] (Q = 150) gives 0.986 V. Using n = 1 gives 0.803 V. Adding the correction instead of subtracting it gives 1.17 V.'
  },
  {
    section: II, chapter: 'Ch 19 · Electrochemistry', difficulty: 'M', type: 'math',
    q: 'A car bumper is chrome-plated from a solution of Cr³⁺ using a constant current of 4.00 A. How many MINUTES are needed to deposit 2.00 g of chromium (52.00 g/mol)? (F = 96,500 C/mol e⁻)',
    correct: 46.4, unit: 'min', tolerance: 0.03,
    hint: 'g Cr → mol Cr → mol e⁻ (Cr³⁺ + 3 e⁻ → Cr) → coulombs (× F) → seconds (÷ amperes) → minutes.',
    explanation:
      'mol Cr = 2.00 g ÷ 52.00 g/mol = 0.03846 mol\n' +
      'mol e⁻ = 0.03846 mol Cr × 3 mol e⁻/mol Cr = 0.1154 mol e⁻ (Cr³⁺ + 3 e⁻ → Cr(s))\n' +
      'Charge: q = 0.1154 mol × 96,500 C/mol = 1.114 × 10⁴ C\n' +
      'Time: t = q/I = 1.114 × 10⁴ C ÷ 4.00 C/s = 2784 s ÷ 60 = 46.4 min\n' +
      'Common mistakes: using 1 e⁻ per Cr gives 15.5 min. Using 2 e⁻ gives 30.9 min. Reporting seconds (2784) instead of minutes.'
  },
  {
    section: II, chapter: 'Ch 25 · Nuclear Chemistry', difficulty: 'M', type: 'math',
    q: 'Charcoal from an ancient fire pit has a carbon-14 activity of 9.4 disintegrations per minute per gram of carbon (dpm/g); living wood today gives 15.3 dpm/g. Estimate the age of the charcoal. (t½ of C-14 = 5715 y; radioactive decay is first order)',
    correct: 4017, unit: 'years', tolerance: 0.03,
    hint: 'Activity is proportional to the number of C-14 nuclei, so ln(A/A₀) = −kt with k = 0.693/t½.',
    explanation:
      'k = 0.693/t½ = 0.693 / 5715 y = 1.213 × 10⁻⁴ y⁻¹\n' +
      'ln(A/A₀) = −kt → ln(9.4/15.3) = −(1.213 × 10⁻⁴ y⁻¹)t\n' +
      'ln(0.6144) = −0.4871 → t = 0.4871 / 1.213 × 10⁻⁴ y⁻¹ = 4.0 × 10³ y (≈ 4020 years)\n' +
      'Sanity check: 9.4/15.3 = 61% remains, which is between 100% (0 half-lives) and 50% (1 half-life), so the age must be less than 5715 y ✓. It is 0.70 half-lives, and (½)^0.70 = 0.61.\n' +
      'Common mistakes: using log instead of ln gives about 1745 y. Inverting the ratio gives a negative time. Rounding n to a whole number of half-lives in (½)ⁿ also gives the wrong age.'
  },

  // ───────────────────────── PART III — ESSAY ─────────────────────────
  {
    section: III, chapter: 'Ch 14 · Kinetics', difficulty: 'H', type: 'essay',
    q: 'A student claims: “Heating a reaction by 10 °C makes it go faster only because the molecules collide more often, and a catalyst works by giving the molecules more energy.” Using collision theory, the Arrhenius equation and a reaction energy diagram, explain what is right and wrong in this claim. Cover: (a) the three requirements for an effective collision; (b) why the rate rises so steeply with temperature; (c) how a catalyst really works and what it does and does not change, including homogeneous vs heterogeneous catalysts; (d) how a reaction mechanism with a slow step determines the rate law.',
    answer:
      '(a) Collision theory: molecules must (1) collide, (2) with enough kinetic energy to reach the activation energy Eₐ and start breaking bonds, and (3) with the correct orientation. Only a small fraction of collisions meets all three requirements.\n\n' +
      '(b) Heating does increase the collision frequency, but only slightly (under 2% for a 10 °C rise near room temperature). The main effect is on the energy requirement. The Maxwell–Boltzmann distribution shifts to higher energies, so the fraction of molecules with E ≥ Eₐ, which is proportional to e^(−Eₐ/RT), grows exponentially. The Arrhenius equation k = A·e^(−Eₐ/RT) captures this: A (the frequency factor) reflects collision frequency and orientation, and the exponential term reflects the energy requirement. For Eₐ = 50 kJ/mol, going from 298 K to 308 K multiplies k by about 1.9, far more than the increase in collision frequency alone. So the student is only partly right: more frequent collisions matter little, while more ENERGETIC collisions matter a lot. Eₐ can be found from ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂) or from the slope (−Eₐ/R) of a plot of ln k vs 1/T.\n\n' +
      '(c) A catalyst does NOT give molecules more energy. It provides an alternative mechanism (pathway) with a lower activation energy, so at the same temperature a larger fraction of collisions succeeds. On the energy diagram the catalyzed hump is lower, but the energies of the reactants and products are unchanged, so ΔH does not change. The catalyst lowers Eₐ for the forward and reverse reactions by the same amount, so it does not change K or the equilibrium position; equilibrium is just reached faster. A catalyst is not consumed: it appears as a reactant in an early step and is regenerated in a later step. Homogeneous catalysts are in the same phase as the reactants (e.g., I⁻ in the decomposition of aqueous H₂O₂, H⁺ in acetone bromination). Heterogeneous catalysts are in a different phase, usually a solid surface that adsorbs gas molecules (e.g., Pt/Pd in catalytic converters, Fe in the Haber process).\n\n' +
      '(d) A mechanism is a sequence of elementary steps that add up to the overall equation. Intermediates are formed in one step and consumed in a later one. The slowest step is rate-determining, and because it is an elementary step, its rate law can be written from its own coefficients (its molecularity). For example, if step 1 (slow) is H₂O₂ + I⁻ → H₂O + IO⁻, then Rate = k[H₂O₂][I⁻], even though the overall equation is 2 H₂O₂ → 2 H₂O + O₂. This is why the rate law of an overall reaction cannot be written from its balanced equation. It must be found experimentally (by initial rates or graphical methods) and then compared with a proposed mechanism.',
    keyPoints: [
      'Three collision requirements: molecules collide, with energy ≥ Eₐ, and with proper orientation',
      'Temperature mainly increases the FRACTION of molecules with E ≥ Eₐ (exponential, e^(−Eₐ/RT)); collision frequency rises only slightly',
      'Arrhenius equation k = A·e^(−Eₐ/RT) and its two-point or graphical forms',
      'Catalyst = a new pathway with lower Eₐ; not consumed; ΔH and K unchanged; forward and reverse both sped up',
      'Homogeneous (same phase) vs heterogeneous (different phase, surface) catalysts, with examples',
      'The slow (rate-determining) elementary step gives the rate law; intermediates; the rate law cannot come from the overall equation'
    ],
    explanation: 'Brings together the Chapter 14 study-guide items on collision theory, reaction energy diagrams, the Arrhenius equation, catalysts and mechanisms.'
  },
  {
    section: III, chapter: 'Ch 15 · Equilibrium', difficulty: 'H', type: 'essay',
    q: 'Ammonia is made by the Haber process: N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g), ΔH° = −92 kJ. Plants typically run at about 450 °C and 200 atm with an iron catalyst, and they liquefy NH₃ out of the gas stream as it forms. Write the Kc expression. Then explain, using Le Chatelier’s principle and Q versus K, how each condition affects the equilibrium yield of NH₃ and/or the rate: (a) high pressure; (b) temperature (why not run at a low temperature, if that favors NH₃?); (c) removing NH₃; (d) the catalyst. State which of these changes the value of K.',
    answer:
      'Kc = [NH₃]² / ([N₂][H₂]³), and Kp = Kc(RT)^Δn with Δn = 2 − 4 = −2. Le Chatelier’s principle: when a system at equilibrium is stressed, it shifts in the direction that partly relieves the stress. The direction can be predicted by comparing Q with K: if Q < K, the reaction runs forward; if Q > K, it runs in reverse.\n\n' +
      '(a) High pressure (smaller volume): the left side has 4 mol of gas and the right side has 2 mol. Compressing the mixture raises every concentration. The denominator of Q contains four concentration factors ([N₂][H₂]³) and the numerator only two, so Q drops below K and the reaction shifts right, toward fewer moles of gas, giving more NH₃. K does not change. Higher pressure also speeds up the reaction by raising the concentrations.\n\n' +
      '(b) Temperature: the forward reaction is exothermic, so heat behaves like a product. Raising T shifts the equilibrium left and DECREASES K, so a lower temperature would give a higher equilibrium yield. However, at low temperature the reaction is far too slow, because few molecules have energy ≥ Eₐ (Arrhenius), and reaching equilibrium would take impractically long. About 450 °C is a compromise between acceptable yield and acceptable rate. Temperature is the only one of these factors that changes K.\n\n' +
      '(c) Removing NH₃: lowering [NH₃] makes Q < K, so the system keeps shifting right to replace it. Continuously liquefying NH₃ and recycling the unreacted N₂ and H₂ drives the conversion far beyond what a single pass to equilibrium would give.\n\n' +
      '(d) Catalyst (Fe): it lowers the activation energy of the forward and reverse reactions equally, so equilibrium is reached much faster, which means the temperature does not have to be as high. It does NOT shift the equilibrium position and does not change K or ΔH.\n\n' +
      'Adding an inert gas at constant volume would have no effect, because none of the concentrations in Q would change. Summary: only temperature changes K; raising the pressure and removing NH₃ change Q, so the system shifts to restore Q = K; the catalyst changes only the rate.',
    keyPoints: [
      'Correct Kc = [NH₃]²/([N₂][H₂]³), plus a statement of Le Chatelier’s principle and the Q vs K rule',
      'High pressure → shift toward fewer moles of gas (4 → 2) → more NH₃; K unchanged',
      'Exothermic: higher T shifts left and lowers K; lower T gives a better yield but is too slow → compromise temperature (kinetics vs equilibrium)',
      'Removing NH₃ makes Q < K → continuous shift to the right (plus recycling of reactants)',
      'Catalyst speeds up both directions and reaches equilibrium faster, with no change in K, ΔH or equilibrium yield',
      'Only temperature changes the value of K'
    ],
    explanation: 'Combines the Chapter 15 Le Chatelier and Q vs K rules with the Chapter 14 point that the rate of a reaction and its equilibrium position are separate questions.'
  },
  {
    section: III, chapter: 'Ch 17 · Aqueous Equilibria', difficulty: 'H', type: 'essay',
    q: 'Describe the titration of 25.00 mL of 0.100 M propanoic acid, CH₃CH₂COOH (Ka = 1.3 × 10⁻⁵, pKa = 4.89), with 0.100 M NaOH. For each region, identify the major species, state the calculation method and estimate the pH: (1) before any base is added (0 mL), (2) the buffer region including the half-equivalence point (12.50 mL), (3) the equivalence point (25.00 mL), and (4) after the equivalence point (30.00 mL). Explain why the equivalence-point pH is not 7, and choose a suitable indicator from methyl red (changes at ~pH 4.4–6.2), bromothymol blue (~6.0–7.6) and phenolphthalein (~8.2–10).',
    answer:
      'Overall reaction (goes to completion): CH₃CH₂COOH + OH⁻ → CH₃CH₂COO⁻ + H₂O. The initial acid is 25.00 mL × 0.100 M = 2.50 mmol, so the equivalence point is at 25.00 mL of NaOH.\n\n' +
      '(1) 0 mL: only the weak acid is present. Weak-acid equilibrium: x = √(Ka·C) = √(1.3 × 10⁻⁵ × 0.100) = 1.14 × 10⁻³ M → pH = 2.94. This is higher than for a 0.100 M strong acid (pH 1.00) because the weak acid is only about 1% ionized.\n\n' +
      '(2) Buffer region (0 < V < 25.00 mL): both HA and its conjugate base A⁻ are present. Do the stoichiometry in mmol, then use Henderson–Hasselbalch, pH = pKa + log([A⁻]/[HA]). The curve is fairly flat here because the buffer resists pH change. At the half-equivalence point (12.50 mL), 1.25 mmol of HA remains and 1.25 mmol of A⁻ has formed, so [A⁻] = [HA] and pH = pKa = 4.89. This is how pKa is read from an experimental titration curve.\n\n' +
      '(3) Equivalence (25.00 mL): all the HA has become A⁻, 2.50 mmol in 50.00 mL = 0.0500 M. A⁻ is a weak base: Kb = Kw/Ka = 1.0 × 10⁻¹⁴ / 1.3 × 10⁻⁵ = 7.7 × 10⁻¹⁰; [OH⁻] = √(7.7 × 10⁻¹⁰ × 0.0500) = 6.2 × 10⁻⁶ M → pOH = 5.21 → pH = 8.79. The pH is above 7 because the conjugate base of a weak acid hydrolyzes (A⁻ + H₂O ⇌ HA + OH⁻), while Na⁺ is neutral. For comparison, a strong acid–strong base titration gives pH 7.00 at equivalence, and a weak base–strong acid titration gives pH < 7.\n\n' +
      '(4) After equivalence (30.00 mL): the excess strong base controls the pH, and the weak base A⁻ contributes very little. Excess OH⁻ = 3.00 − 2.50 = 0.50 mmol in 55.00 mL = 9.1 × 10⁻³ M → pOH = 2.04 → pH = 11.96.\n\n' +
      'Indicator: choose one whose color-change range brackets the equivalence-point pH (its pKa ≈ the pH at equivalence). Phenolphthalein (8.2–10) fits pH 8.79. Methyl red would change color too early, in the buffer region, giving an equivalence volume that is too small.\n\n' +
      'Shape of the curve: it starts at pH 2.94, rises quickly at first, levels off through the buffer region (pH 4.89 at the midpoint), climbs steeply around 25 mL through pH 8.79, and then levels off near pH 12.',
    keyPoints: [
      'Equivalence volume from mol acid = mol OH⁻ (25.00 mL); stoichiometry done in mmol first',
      'Initial pH 2.94 from the weak-acid equilibrium (√(Ka·C))',
      'Buffer region uses Henderson–Hasselbalch; at half-equivalence pH = pKa = 4.89',
      'Equivalence: [A⁻] = 0.0500 M (after dilution), Kb = Kw/Ka, pH ≈ 8.79 > 7 because A⁻ hydrolyzes',
      'After equivalence: excess OH⁻ (0.50 mmol in 55.00 mL) → pH ≈ 11.96',
      'Phenolphthalein chosen because its range brackets the equivalence pH'
    ],
    explanation: 'Ties together Chapter 16 (weak-acid and weak-base pH, Kw = Ka·Kb) and Chapter 17 (buffers, titration curves and indicators).'
  },
  {
    section: III, chapter: 'Ch 19 · Electrochemistry', difficulty: 'H', type: 'essay',
    q: 'Using the cell Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s) (E°: Zn²⁺/Zn = −0.76 V; Cu²⁺/Cu = +0.34 V), explain how a voltaic cell works and how it relates to thermodynamics. Include: (a) the half-reactions, which electrode is the anode and which the cathode and their signs, the direction of electron and ion flow, and the job of the salt bridge; (b) E°cell, ΔG° and K, and how the signs of E°, ΔG° and K are connected; (c) what happens to Ecell as the cell discharges (Nernst equation), and what a “dead” battery means; (d) how an electrolytic cell differs, using recharging as the example.',
    answer:
      '(a) Anode (oxidation, negative electrode): Zn(s) → Zn²⁺(aq) + 2 e⁻, so the Zn electrode loses mass. Cathode (reduction, positive electrode): Cu²⁺(aq) + 2 e⁻ → Cu(s), so copper plates out. Overall: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). Electrons flow through the external wire from the anode (Zn) to the cathode (Cu); they never pass through the solution. The salt bridge (e.g., KNO₃) completes the circuit with ions and keeps each compartment electrically neutral: anions (NO₃⁻) move toward the anode, where Zn²⁺ is building up, and cations (K⁺) move toward the cathode, where Cu²⁺ is being used up. Without the salt bridge, charge would build up and the current would stop almost immediately.\n\n' +
      '(b) E°cell = E°cathode − E°anode = 0.34 − (−0.76) = +1.10 V. With n = 2: ΔG° = −nFE° = −(2)(96,500)(1.10) = −2.12 × 10⁵ J = −212 kJ. log K = nE°/0.0592 = (2)(1.10)/0.0592 = 37.2, so K ≈ 1.5 × 10³⁷ (ΔG° = −RT ln K gives the same result). The signs are linked: E° > 0 ⇔ ΔG° < 0 ⇔ K > 1 (product-favored, spontaneous); E° < 0 ⇔ ΔG° > 0 ⇔ K < 1; E° = 0 ⇔ ΔG° = 0 ⇔ K = 1.\n\n' +
      '(c) Nernst: E = E° − (0.0592/n) log Q, with Q = [Zn²⁺]/[Cu²⁺]. As the cell runs, [Zn²⁺] rises and [Cu²⁺] falls, so Q increases and E decreases. When Q reaches K, E = 0 and ΔG = 0: the reaction is at equilibrium and can do no more work, which is a “dead” battery. A cell is dead when it reaches equilibrium, not when the reactants are completely gone.\n\n' +
      '(d) An electrolytic cell uses an external power source to drive a NON-spontaneous reaction (E < 0, ΔG > 0). To recharge this cell, the source must supply more than 1.10 V, forcing Zn²⁺ + Cu(s) → Zn(s) + Cu²⁺. Oxidation still occurs at the anode and reduction at the cathode, but the signs are reversed: the anode is now the positive electrode (connected to the + terminal), and the cathode, where Zn is plated, is negative. The amount of product follows Faraday’s law: mol e⁻ = (current × time)/96,500 C/mol.',
    keyPoints: [
      'Correct half-reactions; anode = oxidation (−), cathode = reduction (+); electrons travel through the wire from anode to cathode',
      'Salt bridge carries ions (anions to the anode, cations to the cathode) to keep each compartment neutral; electrons never pass through it',
      'E°cell = +1.10 V, ΔG° = −nFE° = −212 kJ, K ≈ 10³⁷ (log K = nE°/0.0592)',
      'Sign links: E° > 0 ⇔ ΔG° < 0 ⇔ K > 1',
      'Nernst: Q increases as the cell discharges, and E falls to 0 at equilibrium (a dead battery)',
      'Electrolytic cell: an external voltage greater than E°cell drives the non-spontaneous reverse reaction; the anode is + and the cathode is −; Faraday’s law'
    ],
    explanation: 'Brings together Chapter 19 (voltaic cells, the Nernst equation, electrolysis) and Chapter 18 (ΔG° = −RT ln K).'
  }
];

// Spread the correct answers across A–D. Every MCQ above lists its key first;
// this swaps it into a target slot. Deterministic, so saved answers stay valid.
const TARGET = [2, 0, 3, 1, 1, 3, 0, 2, 3, 2, 1, 0];
let k = 0;
export const exam = RAW.map((q) => {
  if (q.type !== 'mcq' || !q.choices || q.choices.length !== 4) return q;
  const t = TARGET[k++ % TARGET.length];
  if (t === q.correct) return q;
  const choices = [...q.choices];
  [choices[q.correct], choices[t]] = [choices[t], choices[q.correct]];
  return { ...q, choices, correct: t };
});
