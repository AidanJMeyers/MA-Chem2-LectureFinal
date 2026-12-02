// Practice Final A — cumulative, in the syllabus format:
// "A cumulative exam consisting of multiple choice, short answer, and essay
// questions designed to assess comprehension and application of key concepts."
// Built ENTIRELY from material the instructor has already used: Exams 1–3,
// Quizzes 2–3, the chapter question banks, and the study guides / concept
// reviews (Ch 25 has no past exam, so its items come from the Ch 25 study guide).
// Each question is tagged with `chapter` (for the score breakdown), `section`
// and `source` (where it came from).

const I = 'Part I — Multiple Choice';
const II = 'Part II — Short Answer & Calculations';
const III = 'Part III — Essay';

const C14 = 'Ch 14 · Kinetics';
const C15 = 'Ch 15 · Equilibrium';
const C16 = 'Ch 16 · Acids & Bases';
const C17 = 'Ch 17 · Aqueous Equilibria';
const C18 = 'Ch 18 · Entropy & Free Energy';
const C19 = 'Ch 19 · Electrochemistry';
const C25 = 'Ch 25 · Nuclear Chemistry';

export const examConfig = {
  subject: 'Gen Chem II Lecture Final',
  title: 'Practice Final A (from past exams, quizzes & reviews)',
  intro:
    'A realistic cumulative final assembled entirely from material the instructor has already used: Exams 1–3, Quizzes 2–3, the chapter question banks, and the study guides and concept reviews (Ch 25 has no past exam, so its items come from the Ch 25 study guide). Stems and choices are kept as printed. Where an original key or stem was wrong, the explanation says so and teaches the correct chemistry. Part I is auto-graded. Part II calculations are auto-graded within the tolerance shown; for short answers and essays, write your answer first, then reveal the model answer and grade yourself against the key points. Practice Final B uses all-new questions.',
  totalQuestions: 58,
  timed: true,
  timeLimitMin: 120,
  passThreshold: 70,
  sections: {
    [I]: '41 questions · about 1–2 minutes each. Many are calculations, so keep scratch paper and a calculator ready (R = 8.314 J/K·mol, F = 96 500 C/mol, Kw = 1.0 × 10⁻¹⁴).',
    [II]: '12 questions · 4 short answers (3–6 sentences) and 8 calculations (show your setup on paper; type the final number in the unit asked).',
    [III]: '5 essays · organized paragraphs with equations and examples. On the real final, budget about 10 minutes per essay.'
  }
};

const RAW = [
  // ───────────────────────── PART I — MULTIPLE CHOICE ─────────────────────────

  // ── Ch 14 · Kinetics ──
  {
    section: I, chapter: C14, source: 'Exam 1 (2025) · Q36', difficulty: 'M', type: 'mcq',
    q: 'The decomposition of dinitrogen pentoxide is described by the following chemical equation\n2 N₂O₅(g) → 4 NO₂(g) + O₂(g)\nIf the rate of disappearance of N₂O₅ is equal to 1.60 mol/min at a particular moment, what is the rate of appearance of NO₂ at that moment?',
    choices: ['0.800 mol/min', '1.60 mol/min', '6.40 mol/min', '4.50 mol/min', '3.20 mol/min'],
    correct: 4,
    explanation:
      'The rates of the different species are tied together by the coefficients. Divide each rate by its coefficient and they all become the same number (the rate of reaction):\n' +
      'rate = −(1/2)Δ[N₂O₅]/Δt = +(1/4)Δ[NO₂]/Δt = +Δ[O₂]/Δt\n' +
      'So rate(NO₂) = (4/2) × rate(N₂O₅) = 2 × 1.60 mol/min = 3.20 mol/min.\n' +
      'Why not the others: 0.800 mol/min is the rate of O₂ formation (½ × 1.60). 1.60 mol/min assumes every species changes at the same rate, which ignores the coefficients. 6.40 mol/min multiplies by 4 instead of by 4/2.'
  },
  {
    section: I, chapter: C14, source: 'Exam 1 (2025) · Q37', difficulty: 'E', type: 'mcq',
    q: 'For a reaction that follows the general rate law, Rate = k[A][B]², what will happen to the rate of reaction if the concentration of B is increased by a factor of 5.00? The rate will',
    choices: ['decrease by a factor of 1/25.0', 'decrease by a factor of 1/5.00', 'increase by a factor of 5.00', 'increase by a factor of 25.0', 'increase by a factor of 7.50'],
    correct: 3,
    explanation:
      'The rate changes by (concentration factor)^(order). B is second order, so the factor is 5.00² = 25.0. Nothing else changes (k and [A] stay the same).\n' +
      'New rate / old rate = k[A](5[B])² / k[A][B]² = 25\n' +
      'Why not the others: ×5.00 would only be right if B were first order. Raising the concentration of a reactant with a positive order can never decrease the rate. 7.50 has no basis.'
  },
  {
    section: I, chapter: C14, source: 'Exam 1 (2025) · Q31', difficulty: 'M', type: 'mcq',
    q: 'What are the units of k in the following rate law?\nRate = k[X]²[Y]',
    choices: ['1/(M²·s²)', '1/(M²·s)', 'M²·s', 'M/s', '1/(M³·s)'],
    correct: 1,
    explanation:
      'A rate always has units of M/s. The overall order here is 2 + 1 = 3, so:\n' +
      'M/s = k × M² × M = k × M³\n' +
      'k = (M/s) ÷ M³ = M⁻²·s⁻¹ = 1/(M²·s)\n' +
      'Shortcut: for overall order n, k has units M^(1−n)·s⁻¹. Zero order → M/s; first order → s⁻¹; second order → 1/(M·s); third order → 1/(M²·s).\n' +
      'Why not the others: 1/(M³·s) forgets that the rate itself already carries one M. M/s is the unit of the rate (or of k for a zero-order reaction). Seconds are never squared.'
  },
  {
    section: I, chapter: C14, source: 'Exam 1 (2025) · Q29', difficulty: 'H', type: 'mcq',
    q: 'A particular first-order reaction has a rate constant k₁ = 1.35 × 10² s⁻¹ at T₁ = 25.0 °C. What is the magnitude of k₂ at T₂ = 75.0 °C if Ea = 55.5 kJ/mol?\nln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂)   R = 8.314 J/K·mol',
    choices: ['1.35 × 10² s⁻¹', '2.25 × 10⁴ s⁻¹', '435 s⁻¹', '3.11 × 10⁷⁹ s⁻¹', '3.38 × 10³ s⁻¹'],
    correct: 4,
    explanation:
      'Step 1. Convert units: T₁ = 25.0 + 273.15 = 298.15 K; T₂ = 75.0 + 273.15 = 348.15 K; Ea = 55 500 J/mol (R is in J).\n' +
      'Step 2. 1/T₁ − 1/T₂ = 0.0033540 − 0.0028723 = 4.817 × 10⁻⁴ K⁻¹\n' +
      'Step 3. ln(k₂/k₁) = (55 500 ÷ 8.314)(4.817 × 10⁻⁴) = 6675.5 × 4.817 × 10⁻⁴ = 3.216\n' +
      'Step 4. k₂/k₁ = e^3.216 = 24.9, so k₂ = (1.35 × 10² s⁻¹)(24.9) = 3.36 × 10³ s⁻¹. That is 3.38 × 10³ if you round in the middle steps, so the last choice is correct.\n' +
      'Sanity check: a higher temperature must give a larger k, and a 50 °C rise with a moderate Ea gives roughly a 25-fold increase.\n' +
      'Why not the others: 1.35 × 10² s⁻¹ is k₁ with no change. 435 s⁻¹ multiplies k₁ by 3.216 (you forgot to take e^x). A wildly huge value like 3.11 × 10⁷⁹ s⁻¹ is the classic result of plugging in Celsius temperatures. 2.25 × 10⁴ s⁻¹ implies a 167-fold increase, which the numbers do not support.'
  },
  {
    section: I, chapter: C14, source: 'Exam 1 (2025) · Q24', difficulty: 'E', type: 'mcq',
    q: 'Identify a heterogeneous catalyst.',
    choices: ['CFCs with ozone', 'Pd in H₂O', 'NaCl dissolved in H₂O', 'H₂SO₄ with concentrated HCl', 'water and methanol'],
    correct: 1,
    explanation:
      'A heterogeneous catalyst is in a different phase from the reactants. Usually it is a solid surface that gases or liquids adsorb onto. Solid palladium in a liquid is a different phase, so it is heterogeneous. Pd (like Pt and Ni) adsorbs H₂ on its surface and catalyzes hydrogenation.\n' +
      'Why not the others: Cl atoms from CFCs destroy ozone in the same gas phase, so they are a homogeneous catalyst. NaCl in water, H₂SO₄ with HCl, and water with methanol are all single-phase mixtures. (Exam 1 used H₂SO₄ with concentrated HCl as its example of a HOMOGENEOUS catalyst.)\n' +
      'Every catalyst speeds a reaction by providing a pathway with a lower Ea, and it is not used up.'
  },
  {
    section: I, chapter: C14, source: 'Ch 14 question bank', difficulty: 'M', type: 'mcq',
    q: 'Given the initial rate data for the reaction A + B → C, determine the rate expression for the reaction.\nTrial 1: [A] = 0.0344 M, [B] = 0.160 M, initial Δ[C]/Δt = 2.11 × 10⁻² M/s\nTrial 2: [A] = 0.0516 M, [B] = 0.160 M, initial Δ[C]/Δt = 3.17 × 10⁻² M/s\nTrial 3: [A] = 0.0344 M, [B] = 0.272 M, initial Δ[C]/Δt = 6.10 × 10⁻² M/s',
    choices: [
      'Δ[C]/Δt = 3.84 M⁻¹s⁻¹ [A][B]',
      'Δ[C]/Δt = 24.0 M⁻²s⁻¹ [A][B]²',
      'Δ[C]/Δt = 111 M⁻²s⁻¹ [A]²[B]',
      'Δ[C]/Δt = 189 M⁻²s⁻¹ [A]²[B]',
      'Δ[C]/Δt = 0.285 M⁻¹s⁻¹ [B]²'
    ],
    correct: 1,
    explanation:
      'Method of initial rates: compare two trials in which only ONE concentration changes.\n' +
      'Order in A (trials 1 → 2, [B] constant): [A] rises 0.0516/0.0344 = 1.50×; the rate rises 3.17/2.11 = 1.50×. Since 1.50ˣ = 1.50, x = 1 (first order in A).\n' +
      'Order in B (trials 1 → 3, [A] constant): [B] rises 0.272/0.160 = 1.70×; the rate rises 6.10/2.11 = 2.89×. Since 1.70ʸ = 2.89 and 1.70² = 2.89, y = 2 (second order in B).\n' +
      'Rate law: rate = k[A][B]² (third order overall).\n' +
      'k from trial 1: k = (2.11 × 10⁻² M/s) ÷ [(0.0344 M)(0.160 M)²] = 2.11 × 10⁻² ÷ 8.81 × 10⁻⁴ = 24.0 M⁻²s⁻¹. These are the units expected for third order.\n' +
      'Why not the others: [A][B] ignores the 2.89× jump. [A]²[B] swaps the two orders. [B]² alone ignores the fact that changing [A] changed the rate. Notice that the orders come from the data, not from the coefficients in A + B → C.'
  },
  {
    section: I, chapter: C14, source: 'Ch 14 question bank', difficulty: 'H', type: 'mcq',
    q: 'For the overall reaction\nA + 2B → C\nwhich of the following mechanisms yields the correct overall chemical equation and is consistent with the rate equation below?\nRate = k[A][B]',
    choices: [
      'A + B ⇌ I (fast);  I + A → C (slow)',
      'A + B → I (slow);  I + B → C (fast)',
      '2B → I (slow);  A + I → C (fast)',
      '2B ⇌ I (fast);  I + A → C (slow)',
      'A + 2B ⇌ I (fast);  I + B → C + B (slow)'
    ],
    correct: 1,
    explanation:
      'A mechanism must pass two tests. (1) Its steps must add up to the overall equation, A + 2B → C. (2) The rate law of the slow (rate-determining) step, written from that step’s own coefficients and expressed in terms of reactants (not intermediates), must match Rate = k[A][B].\n' +
      'A + B → I (slow), then I + B → C (fast): adding them gives A + 2B → C, because the intermediate I cancels ✓. The slow step is bimolecular in A and B, so rate = k[A][B] ✓.\n' +
      'Why the others fail:\n' +
      '• A + B ⇌ I, then I + A → C adds up to 2A + B → C, which is the wrong overall equation.\n' +
      '• 2B → I (slow) gives rate = k[B]², the wrong rate law.\n' +
      '• 2B ⇌ I (fast) then I + A → C (slow): rate = k₂[I][A], and the fast equilibrium makes [I] proportional to [B]², so rate = k[A][B]². Wrong.\n' +
      '• A + 2B ⇌ I then I + B → C + B: the overall equation is fine (B cancels), but rate = k₂[I][B], which is proportional to [A][B]³. Wrong.\n' +
      'Vocabulary: I is an intermediate. It is made in one step and used up in a later step, so it never appears in the overall equation.'
  },

  // ── Ch 15 · Equilibrium ──
  {
    section: I, chapter: C15, source: 'Quiz 2 (2025) · Q5', difficulty: 'M', type: 'mcq',
    q: 'At 445 °C, Kc is 0.020 for the following reaction:\n2HI(g) ⇌ H₂(g) + I₂(g)\nA mixture of H₂, I₂, and HI in a vessel at 445 °C has the following concentrations: [HI] = 2.0 M, [H₂] = 0.50 M and [I₂] = 0.10 M. Which one of the following statements concerning the reaction quotient, Qc, is TRUE for the above system?',
    choices: [
      'Qc = Kc; the system is at equilibrium',
      'Qc is less than Kc; more H₂ and I₂ will be produced',
      'Qc is less than Kc; more HI will be produced',
      'Qc is greater than Kc; more H₂ and I₂ will be produced',
      'Qc is greater than Kc; more HI will be produced'
    ],
    correct: 1,
    explanation:
      'Qc has the same form as Kc, but you plug in the current concentrations (which may not be equilibrium values):\n' +
      'Qc = [H₂][I₂] / [HI]² = (0.50)(0.10) / (2.0)² = 0.050 / 4.0 = 0.0125\n' +
      'Compare: Qc = 0.0125 < Kc = 0.020. The product side is too small, so the reaction runs forward (to the right) and makes more H₂ and I₂ until Qc rises to equal Kc.\n' +
      'Rule: Q < K → shift right (toward products). Q > K → shift left (toward reactants). Q = K → already at equilibrium.\n' +
      'Why not the others: "More HI will be produced" would require Q > K. Forgetting to square [HI] gives 0.025, which is greater than 0.020 and points the wrong way. That is the most common trap. (The quiz printed "12" for I₂ in one choice; that typo is fixed here.)'
  },
  {
    section: I, chapter: C15, source: 'Quiz 2 (2025) · Q8', difficulty: 'M', type: 'mcq',
    q: 'Consider the following reversible reaction. In a 3.00 liter container, the following amounts are found in equilibrium at 400 °C: 0.0420 mole N₂, 0.516 mole H₂ and 0.0357 mole NH₃. Evaluate Kc? (Hint: you must convert moles to Molar Concentration)\nN₂(g) + 3H₂(g) ⇌ 2NH₃(g)',
    choices: ['0.202', '1.99', '16.0', '4.94', '0.503'],
    correct: 1,
    explanation:
      'Step 1. Convert moles to molarity by dividing by 3.00 L:\n' +
      '[N₂] = 0.0420 ÷ 3.00 = 0.01400 M; [H₂] = 0.516 ÷ 3.00 = 0.1720 M; [NH₃] = 0.0357 ÷ 3.00 = 0.01190 M\n' +
      'Step 2. Write the Kc expression (the coefficients become exponents):\n' +
      'Kc = [NH₃]² / ([N₂][H₂]³)\n' +
      'Step 3. Plug in:\n' +
      'Kc = (0.01190)² / [(0.01400)(0.1720)³] = 1.416 × 10⁻⁴ / (0.01400 × 5.088 × 10⁻³) = 1.416 × 10⁻⁴ / 7.124 × 10⁻⁵ = 1.99\n' +
      'Why not the others: 4.94 is what you get if you leave out the exponents (0.01190 ÷ [0.01400 × 0.1720]). 0.503 is the reciprocal (reactants over products). Plugging in moles instead of molarity gives 0.221, a different (wrong) number. The volume does not cancel when the number of gas moles changes.'
  },
  {
    section: I, chapter: C15, source: 'Exam 2 (2025) · Q7', difficulty: 'H', type: 'mcq',
    q: 'A quantity of HI was sealed in a tube, heated to 425 °C and held at this temperature until equilibrium was reached. The concentration of HI in the tube at equilibrium was found to be 0.0706 M. Calculate the equilibrium concentration of H₂ and I₂. For the gas-phase reaction:\nH₂(g) + I₂(g) ⇌ 2HI(g)   Kc = 54.6 at 425 °C',
    choices: ['9.55 × 10⁻³ M', '1.17 × 10⁻³ M', '1.85 × 10⁻⁴ M', '4.78 × 10⁻³ M', '2.34 × 10⁻³ M'],
    correct: 0,
    explanation:
      'Only HI was sealed in, so H₂ and I₂ form in a 1 : 1 ratio and [H₂] = [I₂] = x at equilibrium. The instructor’s ICE table: I: 0, 0; C: +x, +x, −2x; E: x, x, 0.0706.\n' +
      'Kc = [HI]² / ([H₂][I₂]) = (0.0706)² / x² = 54.6\n' +
      'x² = (0.0706)² / 54.6 = 4.984 × 10⁻³ / 54.6 = 9.13 × 10⁻⁵\n' +
      'x = √(9.13 × 10⁻⁵) = 9.55 × 10⁻³ M. A shortcut is x = 0.0706 / √54.6 = 0.0706 / 7.389.\n' +
      'So [H₂] = [I₂] = 9.55 × 10⁻³ M.\n' +
      'Sanity check: K = 54.6 is fairly large, so equilibrium favors HI. H₂ and I₂ should be small compared with 0.0706 M ✓.\n' +
      'Why not the others: 4.78 × 10⁻³ M is half the answer, from dividing by the coefficient 2 a second time. The remaining values come from dropping the square on [HI] or the square root.'
  },
  {
    section: I, chapter: C15, source: 'Exam 2 (2025) · Q13', difficulty: 'M', type: 'mcq',
    q: 'Kc = 0.040 for the system below at 450 °C:\nPCl₅(g) ⇌ PCl₃(g) + Cl₂(g)\nEvaluate Kp for the reaction at 450 °C. R = 0.082 (L·atm/K·mol), T(K) = T(°C) + 273',
    choices: ['0.40', '0.64', '2.4', '0.052', '6.7 × 10⁻⁴'],
    correct: 2,
    explanation:
      'Kp = Kc(RT)^Δn, where Δn = (moles of gaseous products) − (moles of gaseous reactants).\n' +
      'Δn = (1 + 1) − 1 = +1\n' +
      'T = 450 + 273 = 723 K\n' +
      'Kp = 0.040 × (0.082 × 723)¹ = 0.040 × 59.3 = 2.37 ≈ 2.4 (the instructor’s worked key)\n' +
      'Why not the others: 6.7 × 10⁻⁴ comes from dividing by RT (using Δn = −1). Using °C instead of kelvin gives 1.5, which is not a choice. Always use kelvin. Kp equals Kc only when Δn = 0.'
  },
  {
    section: I, chapter: C15, source: 'Exam 2 (2025) · Q14', difficulty: 'M', type: 'mcq',
    q: 'For the reaction N₂O₄(g) ⇌ 2NO₂(g), Kp = 0.148 at a temperature of 298 K. What is Kp for the following reaction?\n12NO₂(g) ⇌ 6N₂O₄(g)',
    choices: ['6.76', '0.888', '1.05 × 10⁻⁵', '1.13', '9.52 × 10⁴'],
    correct: 4,
    explanation:
      'The new equation is the original one reversed AND multiplied by 6.\n' +
      '• Reverse an equation → take the reciprocal: K → 1/K\n' +
      '• Multiply every coefficient by n → raise K to the nth power: K → Kⁿ\n' +
      '• (Add two equations → multiply their K values.)\n' +
      'Kp(new) = (1/0.148)⁶ = 1/(0.148)⁶ = 1/(1.05 × 10⁻⁵) = 9.52 × 10⁴\n' +
      'Why not the others: 1.05 × 10⁻⁵ applies the power but forgets to reverse (no reciprocal). That is the trap the instructor flagged. 6.76 = 1/0.148 reverses but forgets the 6th power. 0.888 = 6 × 0.148 multiplies K by 6 instead of raising it to the 6th power.'
  },
  {
    section: I, chapter: C15, source: 'Exam 2 (2025) · Q17', difficulty: 'M', type: 'mcq',
    q: 'Consider the following equilibrium.\nPCl₃(g) + Cl₂(g) ⇌ PCl₅(g)   ΔH = −92 kJ\nThe concentration of PCl₃ at equilibrium can be increased by:',
    choices: ['decreasing the temperature', 'adding Cl₂ to the system', 'adding PCl₅ to the system', 'increasing the pressure', 'adding a catalyst'],
    correct: 2,
    explanation:
      'Le Chatelier’s principle: when a system at equilibrium is disturbed, it shifts in the direction that partly undoes the disturbance. To RAISE [PCl₃], the equilibrium must shift to the LEFT.\n' +
      '• Adding PCl₅ (a product) → the system uses up some of it by shifting left → more PCl₃ ✓. The instructor’s note: "Increasing [PCl₅] will shift the equilibrium to the left — producing more reactants."\n' +
      'Why not the others:\n' +
      '• Decreasing T: ΔH < 0, so heat is a product. Cooling removes heat and shifts the reaction right, which lowers [PCl₃].\n' +
      '• Adding Cl₂ (a reactant) shifts the reaction right and uses up PCl₃.\n' +
      '• Increasing pressure (smaller volume) favors the side with fewer moles of gas. That is 1 mol on the right vs. 2 on the left, so the shift is to the right.\n' +
      '• A catalyst speeds the forward and reverse reactions equally, so there is no shift. Only a temperature change changes the value of K itself.'
  },

  // ── Ch 16 · Acids & Bases ──
  {
    section: I, chapter: C16, source: 'Exam 2 (2025) · Q26', difficulty: 'E', type: 'mcq',
    q: 'Which one of the following is a weak acid?',
    choices: ['HNO₃', 'HI', 'HBr', 'HF', 'HClO₄'],
    correct: 3,
    explanation:
      'Memorize the common strong acids, which ionize about 100% in water: HCl, HBr, HI, HNO₃, HClO₄ and H₂SO₄ (first proton). Everything else is weak.\n' +
      'HF is weak (Ka ≈ 7 × 10⁻⁴) even though fluorine is the most electronegative halogen. The H–F bond is very short and strong, so HF ionizes only slightly.\n' +
      'Why not the others: HNO₃, HI, HBr and HClO₄ are all on the strong-acid list. The instructor’s note on the key: "Strong acid: HCl, HI, HBr, HNO₃, HClO₄".'
  },
  {
    section: I, chapter: C16, source: 'Exam 2 (2025) · Q29', difficulty: 'E', type: 'mcq',
    q: 'Fill in the blanks and make a choice. Lewis bases donate ________. Which of the following is a Lewis base?',
    choices: ['Pair of water. AlCl₃', 'Pair of electrons. H₂S', 'Pair of protons. SiBr₄', 'Pair of neutrons. C₆H₁₄', 'None of these is a Lewis base'],
    correct: 1,
    explanation:
      'Lewis definitions: a Lewis base DONATES an electron pair, and a Lewis acid ACCEPTS one. H₂S has two lone pairs on sulfur that it can donate, so it is a Lewis base, just like H₂O and NH₃.\n' +
      'Why not the others: AlCl₃ has only 6 valence electrons around Al and an empty orbital, so it accepts a pair. That makes it a Lewis ACID. Protons are what Brønsted–Lowry acids donate; Lewis bases do not donate protons. Neutrons play no part in acid–base chemistry, and hexane (C₆H₁₄) has no lone pairs. Since H₂S works, "none of these" is wrong.'
  },
  {
    section: I, chapter: C16, source: 'Exam 2 (2025) · Q34', difficulty: 'M', type: 'mcq',
    q: 'The pH of a solution is 4.80. What is the concentration of hydroxide ions in this solution?',
    choices: ['4.2 × 10⁻⁹ M', '1.6 × 10⁻⁵ M', '3.6 × 10⁻¹² M', '6.3 × 10⁻¹⁰ M', '2.0 × 10⁻⁸ M'],
    correct: 3,
    explanation:
      'The instructor’s key shows two equivalent routes:\n' +
      'Method 1: pOH = 14.00 − pH = 14.00 − 4.80 = 9.20 → [OH⁻] = 10⁻⁹·²⁰ = 6.3 × 10⁻¹⁰ M\n' +
      'Method 2: [H₃O⁺] = 10⁻⁴·⁸⁰ = 1.58 × 10⁻⁵ M → [OH⁻] = Kw / [H₃O⁺] = 1.0 × 10⁻¹⁴ / 1.58 × 10⁻⁵ = 6.3 × 10⁻¹⁰ M\n' +
      'Check: pH 4.80 is acidic, so [OH⁻] must be far below 10⁻⁷ M ✓.\n' +
      'Why not the others: 1.6 × 10⁻⁵ M is [H₃O⁺], not [OH⁻]. That is the classic trap. The rest come from arithmetic slips.'
  },
  {
    section: I, chapter: C16, source: 'Exam 2 (2025) · Q35 (stem corrected)', difficulty: 'M', type: 'mcq',
    q: 'The pH of a solution of NaOH is 11.30. What is the [H⁺] for this solution?',
    choices: ['2.0 × 10⁻³', '2.5 × 10⁻³', '5.0 × 10⁻¹²', '4.0 × 10⁻¹²', '6.2 × 10⁻⁸'],
    correct: 2,
    explanation:
      'Note on the original: the exam said "The pOH of a solution of NaOH is 11.30", and its key, 2.0 × 10⁻³, came from pH = 14.00 − 11.30 = 2.70. That situation is impossible. A NaOH solution is basic, so its pOH must be below 7 and its pH above 7. The stem is restated here as pH = 11.30, which makes the chemistry consistent, and the matching answer is 5.0 × 10⁻¹².\n' +
      'Solution: [H⁺] = 10⁻ᵖᴴ = 10⁻¹¹·³⁰ = 5.0 × 10⁻¹² M\n' +
      'Check: a basic solution must have [H⁺] far below 10⁻⁷ M ✓. Its [OH⁻] is 10⁻²·⁷⁰ = 2.0 × 10⁻³ M (pOH = 14.00 − 11.30 = 2.70).\n' +
      'Why not the others: 2.0 × 10⁻³ is [OH⁻] here, and it was the original key for the misprinted pOH version. 2.5 × 10⁻³, 4.0 × 10⁻¹² and 6.2 × 10⁻⁸ are reciprocal or rounding slips.'
  },
  {
    section: I, chapter: C16, source: 'Ch 16 question bank', difficulty: 'M', type: 'mcq',
    q: 'At 25 °C, all of the following ionic compounds produce a basic aqueous solution, except ____.',
    choices: ['NaF', 'Na₃PO₄', 'NaNO₂', 'NaHSO₄', 'NaCH₃CO₂'],
    correct: 3,
    explanation:
      'Salt hydrolysis: split each salt into its ions and ask what each ion does in water.\n' +
      '• Na⁺ comes from the strong base NaOH, so it is neutral in every salt here.\n' +
      '• F⁻, PO₄³⁻, NO₂⁻ and CH₃CO₂⁻ are conjugate bases of WEAK acids (HF, HPO₄²⁻, HNO₂, CH₃CO₂H). They take H⁺ from water, A⁻ + H₂O ⇌ HA + OH⁻, so their solutions are basic.\n' +
      '• HSO₄⁻ still carries an acidic proton with a large Ka (Ka₂ of H₂SO₄ ≈ 1.2 × 10⁻²). HSO₄⁻ + H₂O ⇌ SO₄²⁻ + H₃O⁺, so NaHSO₄ is ACIDIC and is the exception.\n' +
      'Rule of thumb: the anion of a strong acid (Cl⁻, NO₃⁻, ClO₄⁻) is neutral. The anion of a weak acid is basic. NH₄⁺ and small, highly charged metal ions (Al³⁺, Fe³⁺) are acidic.'
  },
  {
    section: I, chapter: C16, source: 'Ch 16 question bank', difficulty: 'M', type: 'mcq',
    q: 'What is the H₃O⁺ concentration in 0.50 M HOCl(aq)? (Ka of HOCl = 3.5 × 10⁻⁸)',
    choices: ['1.8 × 10⁻⁸ M', '3.5 × 10⁻⁸ M', '2.9 × 10⁻⁷ M', '1.3 × 10⁻⁴ M', '5.0 × 10⁻¹ M'],
    correct: 3,
    explanation:
      'HOCl is a weak acid, so set up an ICE table:\n' +
      'HOCl + H₂O ⇌ H₃O⁺ + OCl⁻\n' +
      'I: 0.50 | 0 | 0\n' +
      'C: −x | +x | +x\n' +
      'E: 0.50 − x | x | x\n' +
      'Ka = x² / (0.50 − x) ≈ x² / 0.50 = 3.5 × 10⁻⁸ (x is tiny because Ka is tiny)\n' +
      'x = √(3.5 × 10⁻⁸ × 0.50) = √(1.75 × 10⁻⁸) = 1.3 × 10⁻⁴ M\n' +
      'Check the approximation: 1.3 × 10⁻⁴ / 0.50 = 0.03%, well under 5% ✓. (pH = 3.88)\n' +
      'Why not the others: 0.50 M treats HOCl as a strong acid (100% ionized). 3.5 × 10⁻⁸ M just copies Ka. 1.8 × 10⁻⁸ M is Ka × 0.50 without taking the square root.'
  },

  // ── Ch 17 · Aqueous Equilibria ──
  {
    section: I, chapter: C17, source: 'Exam 3 (2025) · Q5', difficulty: 'M', type: 'mcq',
    q: 'When titrating ammonia with a hydrochloric acid at 25 °C, the',
    choices: [
      'pH will be 7 at the equivalence point and there will be buffering zone',
      'pH will be greater than 7 at the equivalence point',
      'titration will require more moles of the base than acid to reach the equivalence point',
      'titration will require more moles of acid than base to reach the equivalence point',
      'pH will be less than 7 at the equivalence point'
    ],
    correct: 4,
    explanation:
      'NH₃ + HCl → NH₄⁺ + Cl⁻ is a 1 : 1 reaction. At the equivalence point all the NH₃ has become NH₄⁺, the conjugate acid of a weak base, and Cl⁻ is a spectator. NH₄⁺ is a weak acid (NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺), so the solution is acidic, about pH 5 for typical concentrations.\n' +
      'Equivalence-point pH: strong acid + strong base → 7. Weak acid + strong base → above 7. Weak base + strong acid → below 7.\n' +
      'Why not the others: pH 7 at equivalence applies only to strong + strong. (This titration does have an NH₃/NH₄⁺ buffer zone before equivalence.) "Greater than 7" is the weak-acid/strong-base case. The reaction is 1 : 1, so equal moles of acid and base are needed, not more of either.'
  },
  {
    section: I, chapter: C17, source: 'Exam 3 (2025) · Q6', difficulty: 'E', type: 'mcq',
    q: 'Which of the following acids (listed with pKa values) and their conjugate base should be used to form a buffer with a pH of 8.10?',
    choices: ['HC₇H₅O₂, pKa = 4.19', 'H₂SO₃, pKa = 1.77', 'HClO, pKa = 7.54', 'HF, pKa = 3.46', 'HClO₂, pKa = 1.96'],
    correct: 2,
    explanation:
      'A buffer works best when pH ≈ pKa. It is effective only within about pKa ± 1, which corresponds to a base/acid ratio between 0.1 and 10. Pick the acid whose pKa is closest to 8.10: HClO, pKa 7.54.\n' +
      'Henderson–Hasselbalch then gives the ratio needed: [ClO⁻]/[HClO] = 10^(8.10 − 7.54) = 10⁰·⁵⁶ = 3.6, which is inside the 0.1–10 range ✓.\n' +
      'Why not the others: benzoic acid (4.19), HF (3.46), H₂SO₃ (1.77) and HClO₂ (1.96) are all more than 1 unit away. They would need base/acid ratios of 10⁴ or more, which leaves almost no acid to absorb added base.'
  },
  {
    section: I, chapter: C17, source: 'Exam 3 (2025) · Q8', difficulty: 'M', type: 'mcq',
    q: 'Calculate the pH of a buffer that is 0.225 M HC₂H₃O₂ and 0.162 M KC₂H₃O₂. The Ka for HC₂H₃O₂ is 1.8 × 10⁻⁵.\npH = pKa + log([base]/[acid])',
    choices: ['4.89', '4.60', '9.11', '4.74', '9.26'],
    correct: 1,
    explanation:
      'Henderson–Hasselbalch, as in the instructor’s worked key:\n' +
      'pKa = −log(1.8 × 10⁻⁵) = 4.74\n' +
      'pH = 4.74 + log(0.162 / 0.225) = 4.74 + log(0.720) = 4.74 + (−0.143) = 4.60\n' +
      'Check: there is more acid than base, so the pH should be a little BELOW pKa ✓.\n' +
      'Why not the others: 4.89 puts the ratio upside down (acid/base). 4.74 is just pKa, which is correct only when acid = base. 9.26 (= 14 − 4.74) and 9.11 (= 14 − 4.89) are pKb-type answers, but an acetate buffer is acidic.'
  },
  {
    section: I, chapter: C17, source: 'Quiz 3 (2025) · Q14', difficulty: 'M', type: 'mcq',
    q: 'Calculate the pH of the solution resulting from the addition of 20.0 mL of 0.100 M NaOH to 30.0 mL of 0.100 M HNO₃.',
    choices: ['1.35', '1.95', '2.52', '2.80', '1.70'],
    correct: 4,
    explanation:
      'A strong acid and a strong base react completely, so do the stoichiometry first and the pH second.\n' +
      'mol HNO₃ = 0.0300 L × 0.100 M = 3.00 × 10⁻³ mol (3.00 mmol)\n' +
      'mol NaOH = 0.0200 L × 0.100 M = 2.00 × 10⁻³ mol (2.00 mmol)\n' +
      'H₃O⁺ + OH⁻ → 2H₂O leaves 3.00 − 2.00 = 1.00 mmol of H₃O⁺ in excess.\n' +
      'Total volume = 20.0 + 30.0 = 50.0 mL\n' +
      '[H₃O⁺] = 1.00 mmol / 50.0 mL = 0.0200 M → pH = −log(0.0200) = 1.70\n' +
      'Why not the others: dividing by 30.0 mL instead of the total volume gives 1.48. Ignoring the neutralization gives 1.00. Do not use Henderson–Hasselbalch here: HNO₃/NO₃⁻ is not a buffer, because HNO₃ is a strong acid.'
  },
  {
    section: I, chapter: C17, source: 'Exam 3 (2025) · Q11', difficulty: 'M', type: 'mcq',
    q: 'The concentration of Pb²⁺ in an aqueous solution is 5.5 × 10⁻³ M. What concentration of SO₄²⁻ is required to begin precipitating PbSO₄? The Ksp of PbSO₄ is 2.5 × 10⁻⁸.',
    choices: ['1.4 × 10⁻¹⁰ M', '4.5 × 10⁻⁶ M', '1.6 × 10⁻⁴ M', '8.3 × 10⁻⁴ M', '2.9 × 10⁻² M'],
    correct: 1,
    explanation:
      'Precipitation starts the moment Q reaches Ksp. Q < Ksp means unsaturated, Q = Ksp means saturated, and Q > Ksp means a precipitate forms.\n' +
      'PbSO₄(s) ⇌ Pb²⁺(aq) + SO₄²⁻(aq), so Ksp = [Pb²⁺][SO₄²⁻]\n' +
      '[SO₄²⁻] = Ksp / [Pb²⁺] = 2.5 × 10⁻⁸ / 5.5 × 10⁻³ = 4.5 × 10⁻⁶ M (the instructor’s worked key)\n' +
      'Any sulfate concentration above 4.5 × 10⁻⁶ M makes Q > Ksp, and PbSO₄ precipitates.\n' +
      'Why not the others: 1.4 × 10⁻¹⁰ M multiplies Ksp by [Pb²⁺] instead of dividing. 1.6 × 10⁻⁴ M is √Ksp, the molar solubility of PbSO₄ in pure water, which ignores the Pb²⁺ already in solution.'
  },
  {
    section: I, chapter: C17, source: 'Quiz 3 (2025) · Q20', difficulty: 'H', type: 'mcq',
    q: 'The Ksp of Ca(OH)₂ is 5.5 × 10⁻⁵ at 25 °C. What is the molar concentration of OH⁻(aq) in a saturated solution of Ca(OH)₂(aq)?',
    choices: ['1.9 × 10⁻³ M', '7.4 × 10⁻³ M', '2.4 × 10⁻² M', '4.0 × 10⁻² M', '4.8 × 10⁻² M'],
    correct: 4,
    explanation:
      'Let s = the molar solubility (moles of Ca(OH)₂ that dissolve per liter).\n' +
      'Ca(OH)₂(s) ⇌ Ca²⁺(aq) + 2OH⁻(aq). At saturation [Ca²⁺] = s and [OH⁻] = 2s.\n' +
      'Ksp = [Ca²⁺][OH⁻]² = s(2s)² = 4s³ = 5.5 × 10⁻⁵\n' +
      's³ = 1.375 × 10⁻⁵ → s = 2.40 × 10⁻² M\n' +
      '[OH⁻] = 2s = 4.8 × 10⁻² M\n' +
      'Why not the others: 2.4 × 10⁻² M is s itself, but the question asks for [OH⁻], which is twice s. 7.4 × 10⁻³ M = √Ksp, which treats Ca(OH)₂ like a 1 : 1 salt. Leaving out the 4 in 4s³ gives about 3.8 × 10⁻² M, close to the 4.0 × 10⁻² distractor.'
  },
  {
    section: I, chapter: C17, source: 'Exam 3 (2025) · Q30', difficulty: 'H', type: 'mcq',
    q: 'The solubility of manganese(II) carbonate is 5.4 × 10⁻⁴ g/L. What is the solubility product constant (Ksp) for manganese(II) carbonate? Molar mass of MnCO₃ is 114.95 g/mol. (Hint: you must convert g/L to M)',
    choices: ['4.7 × 10⁻⁶', '2.9 × 10⁻⁷', '7.7 × 10⁻²¹', '4.1 × 10⁻¹⁶', '2.0 × 10⁻¹¹'],
    correct: 4,
    explanation:
      'Step 1. Convert g/L to mol/L to get the molar solubility s:\n' +
      's = 5.4 × 10⁻⁴ g/L × (1 mol / 114.95 g) = 4.70 × 10⁻⁶ M\n' +
      'Step 2. For a 1 : 1 salt, MnCO₃(s) ⇌ Mn²⁺ + CO₃²⁻, so [Mn²⁺] = [CO₃²⁻] = s:\n' +
      'Ksp = s² = (4.70 × 10⁻⁶)² = 2.2 × 10⁻¹¹\n' +
      '(The original key wrote 2.0 × 10⁻¹¹, but (4.698 × 10⁻⁶)² = 2.2 × 10⁻¹¹. That also matches the literature Ksp of MnCO₃. The 2.0 × 10⁻¹¹ choice is still by far the closest, so it is the one to pick.)\n' +
      'Why not the others: 4.7 × 10⁻⁶ is s, not Ksp; you still have to square it. 2.9 × 10⁻⁷ = (5.4 × 10⁻⁴)², which squares g/L without converting to mol/L. 4.1 × 10⁻¹⁶ = 4s³, the formula for an MX₂ salt, which is wrong here. 7.7 × 10⁻²¹ is far too small for any sensible setup.'
  },

  // ── Ch 18 · Entropy & Free Energy ──
  {
    section: I, chapter: C18, source: 'Exam 1 (2025) · Q4', difficulty: 'M', type: 'mcq',
    q: 'Calculate ΔrG° and find out whether the following reaction is spontaneous or not at 400 K?\nN₂(g) + 3H₂(g) ⇌ 2NH₃(g)\nΔH = 92.22 kJ/mol and ΔS = −198.75 J/K mol\n(ΔG = ΔH − TΔS)',
    choices: ['it is spontaneous', 'it is not spontaneous', 'it may be spontaneous', 'cannot predict'],
    correct: 1,
    explanation:
      'Use ΔG = ΔH − TΔS with matching units. Convert ΔS to kJ: −198.75 J/K·mol = −0.19875 kJ/K·mol.\n' +
      'As printed (ΔH = +92.22 kJ/mol):\n' +
      'ΔG = 92.22 − (400 K)(−0.19875) = 92.22 + 79.50 = +171.7 kJ/mol → positive → NOT spontaneous.\n' +
      'With ΔH > 0 and ΔS < 0, ΔG is positive at every temperature (the "+, −, all T, +" row of the sign table). So the key’s answer is right for the numbers printed.\n' +
      'Reality check: ammonia synthesis is actually exothermic. ΔrH° = 2 × ΔfH°(NH₃) = 2(−46.11) = −92.22 kJ/mol, so the exam dropped the minus sign (its ΔS value is correct). With the real sign:\n' +
      'ΔG = −92.22 − (400)(−0.19875) = −92.22 + 79.50 = −12.7 kJ/mol → spontaneous at 400 K.\n' +
      'For ΔH < 0 and ΔS < 0, the reaction is spontaneous only at low T. The crossover is T = ΔH/ΔS = 92 220 / 198.75 = 464 K.\n' +
      'On the test, answer from the numbers given ("not spontaneous"), but know that the real reaction is spontaneous below about 464 K.\n' +
      'Why not the others: "may be spontaneous" describes the mixed-sign cases, where the answer depends on T. "Cannot predict" is wrong because ΔH, ΔS and T are all given.'
  },
  {
    section: I, chapter: C18, source: 'Exam 1 (2025) · Q10', difficulty: 'E', type: 'mcq',
    q: 'If ΔH < 0 and ΔS < 0, then:',
    choices: ['the reaction is always spontaneous', 'is spontaneous at high temperatures', 'is never spontaneous', 'is spontaneous at low temperatures'],
    correct: 3,
    explanation:
      'ΔG = ΔH − TΔS. With ΔH negative and ΔS negative, the −TΔS term is positive and grows as T rises.\n' +
      '• Low T: the negative ΔH dominates → ΔG < 0 → spontaneous.\n' +
      '• High T: the positive −TΔS term outweighs ΔH → ΔG > 0 → non-spontaneous.\n' +
      'The crossover temperature is T = ΔH/ΔS.\n' +
      'Sign table (ΔH, ΔS) to memorize: (−, +) always spontaneous; (+, −) never spontaneous; (−, −) spontaneous at low T only; (+, +) spontaneous at high T only.\n' +
      'Why not the others: "always" requires ΔH < 0 AND ΔS > 0. "Never" requires ΔH > 0 AND ΔS < 0. "High temperatures" is the (+, +) case, for example melting ice.'
  },
  {
    section: I, chapter: C18, source: 'Exam 1 (2025) · Q12', difficulty: 'E', type: 'mcq',
    q: 'For a chemical reaction, if ΔrG° = 0, then _____.',
    choices: ['K > 0', 'K = 0', 'K < 0', 'K > 1', 'K = 1'],
    correct: 4,
    explanation:
      'ΔG° = −RT ln K. If ΔG° = 0, then ln K = 0, so K = e⁰ = 1.\n' +
      'The link to remember: ΔG° < 0 ↔ K > 1 (product-favored). ΔG° > 0 ↔ K < 1 (reactant-favored). ΔG° = 0 ↔ K = 1.\n' +
      'Why not the others: K > 0 is true of EVERY equilibrium constant (K can never be zero or negative), so it does not answer the question. K > 1 goes with ΔG° < 0.\n' +
      'Careful: ΔG (without the °) = 0 is a different statement. It means the mixture is AT equilibrium (Q = K).'
  },
  {
    section: I, chapter: C18, source: 'Exam 1 (2025) · Q13', difficulty: 'M', type: 'mcq',
    q: 'Calculate the standard entropy change, ΔS°, for the following reaction:\n2 SO₂(g) + O₂(g) → 2 SO₃(g)\nGiven: S°[SO₂(g)] = 248.2 J/K·mol, S°[O₂(g)] = 205.1 J/K·mol, and S°[SO₃(g)] = 256.8 J/K·mol.\nΔS° = Σ n·S°(products) − Σ m·S°(reactants)',
    choices: ['−196.5 J/K·mol-rxn', '−94.0 J/K·mol-rxn', '−187.9 J/K·mol-rxn', '+187.9 J/K·mol-rxn', '+196.5 J/K·mol-rxn'],
    correct: 2,
    explanation:
      'Multiply each S° by its coefficient:\n' +
      'Products: 2(256.8) = 513.6 J/K\n' +
      'Reactants: 2(248.2) + 1(205.1) = 496.4 + 205.1 = 701.5 J/K\n' +
      'ΔS° = 513.6 − 701.5 = −187.9 J/K·mol-rxn\n' +
      'Sanity check: 3 mol of gas become 2 mol of gas, so entropy should decrease (negative) ✓.\n' +
      'Note: unlike ΔfH° and ΔfG°, the S° of an element such as O₂ is NOT zero, so it must be included.\n' +
      'Why not the others: −196.5 leaves out the coefficients of 2 (256.8 − 248.2 − 205.1). −94.0 is about half the answer. +187.9 subtracts in the wrong order (reactants − products).'
  },
  {
    section: I, chapter: C18, source: 'Exam 1 (2025) · Q15', difficulty: 'M', type: 'mcq',
    q: 'For a certain reversible process, q = 88.06 kJ at 29.4 °C. Which of the following is the ΔS for the process?\nΔS = q_rev / T',
    choices: ['0.291 J/K', '291 J/K', '3.00 J/K', '−0.291 J/K', '2590 J/K'],
    correct: 1,
    explanation:
      'Convert both quantities first: q_rev = 88.06 kJ = 88 060 J, and T = 29.4 + 273.15 = 302.55 K.\n' +
      'ΔS = q_rev / T = 88 060 J / 302.55 K = 291 J/K\n' +
      'The sign is positive because heat was absorbed (q > 0).\n' +
      'Why not the others: 0.291 J/K leaves q in kJ (the value is really 0.291 kJ/K, which is 291 J/K). 3.00 J/K divides kJ by °C, two mistakes at once. −0.291 J/K has the wrong sign: q > 0 must give ΔS > 0. 2590 J/K comes from another unit slip.'
  },

  // ── Ch 19 · Electrochemistry ──
  {
    section: I, chapter: C19, source: 'Exam 3 (2025) · Q15', difficulty: 'H', type: 'mcq',
    q: 'What is the coefficient for hydroxide, and how many electrons are transferred after balancing the reaction?\nPb(OH)₄²⁻ + ClO⁻ → PbO₂ + Cl⁻ + OH⁻ + H₂O',
    choices: ['2 OH⁻ and 2 electrons', '2 OH⁻ and 4 electrons', '3 OH⁻ and 4 electrons', '1 OH⁻ and 2 electrons'],
    correct: 0,
    explanation:
      'Oxidation numbers: Pb goes from +2 to +4, so it is oxidized and loses 2 e⁻. Cl goes from +1 (in ClO⁻) to −1, so it is reduced and gains 2 e⁻. Exactly 2 electrons are transferred, and the two half-reactions already match.\n' +
      'Balance each half in acid first. The instructor’s algorithm: atoms, then O with H₂O, then H with H⁺, then charge with e⁻.\n' +
      'Oxidation: Pb(OH)₄²⁻ → PbO₂ + 2H₂O + 2e⁻ (4 O and 4 H on each side; charge −2 = −2)\n' +
      'Reduction: ClO⁻ + 2H⁺ + 2e⁻ → Cl⁻ + H₂O\n' +
      'Add the halves and cancel: Pb(OH)₄²⁻ + ClO⁻ + 2H⁺ → PbO₂ + Cl⁻ + 3H₂O\n' +
      'Convert to basic solution: add 2 OH⁻ to both sides (2H⁺ + 2OH⁻ = 2H₂O), then cancel 2 H₂O:\n' +
      'Pb(OH)₄²⁻ + ClO⁻ → PbO₂ + Cl⁻ + 2OH⁻ + H₂O\n' +
      'Answer: 2 OH⁻ and 2 electrons. Check: atoms (Pb 1, Cl 1, O 5, H 4) and charge (−3 on each side) balance.\n' +
      'Why not the others: 4 electrons would require Pb to change by 4 units or two ClO⁻ to react, and neither happens. 1 or 3 OH⁻ leaves the charge unbalanced.'
  },
  {
    section: I, chapter: C19, source: 'Exam 3 (2025) · Q17', difficulty: 'E', type: 'mcq',
    q: 'Which substance is the reducing agent in the following reaction?\n4H⁺(aq) + 2Cl⁻(aq) + MnO₂(s) → Cl₂(g) + Mn²⁺(aq) + 2H₂O(l)',
    choices: ['H⁺(aq)', 'Cl₂(g)', 'Mn²⁺(aq)', 'MnO₂(s)', 'Cl⁻(aq)'],
    correct: 4,
    explanation:
      'Assign oxidation numbers. Cl goes from −1 (Cl⁻) to 0 (Cl₂): it loses electrons, so Cl⁻ is OXIDIZED. Mn goes from +4 (MnO₂) to +2 (Mn²⁺): it gains electrons, so MnO₂ is REDUCED.\n' +
      'The reducing agent is the reactant that gets oxidized: it gives its electrons away, and that reduces something else. Here it is Cl⁻. The oxidizing agent is the reactant that gets reduced: MnO₂. This matches the instructor’s annotations on the key.\n' +
      'Memory aid: OIL RIG (Oxidation Is Loss, Reduction Is Gain of electrons).\n' +
      'Why not the others: MnO₂ is the oxidizing agent. Cl₂ and Mn²⁺ are products, and an "agent" is always a reactant. H⁺ keeps its +1 oxidation number; it only supplies the H to make water.'
  },
  {
    section: I, chapter: C19, source: 'Exam 3 (2025) · Q19 (table typo fixed)', difficulty: 'M', type: 'mcq',
    q: 'In one episode of the TV sitcom Gilligan’s Island, the "professor" constructed voltaic cells to use as substitutes for their radio’s dead batteries. Which scraps of metal from their damaged boat, the Minnow, could best be used to create a 1.5 V voltaic cell? (Assume that coconuts make great beakers and that seawater is a terrific electrolyte!)\nMetal/metal ion — E° (V):\nlead/lead(II) (fishing weights): −0.126\niron/iron(II) (the anchor): −0.44\nsilver/silver(I) (Mrs. Howell’s brooch): +0.799\naluminum/aluminum(III) (the boat’s flagpole): −1.677',
    choices: ['silver anode and lead cathode', 'aluminum anode and silver cathode', 'aluminum anode and lead cathode', 'lead cathode and silver anode', 'iron anode and aluminum cathode'],
    correct: 2,
    explanation:
      'E°cell = E°cathode − E°anode. In a working (voltaic) cell, the cathode is the half-reaction with the MORE positive E°, and E°cell comes out positive.\n' +
      '• Al anode, Pb cathode: −0.126 − (−1.677) = +1.551 V ≈ 1.5 V ✓\n' +
      '• Al anode, Ag cathode: +0.799 − (−1.677) = +2.476 V (too high)\n' +
      '• Ag anode, Pb cathode (the first choice and the fourth, which say the same thing): −0.126 − 0.799 = −0.925 V (negative, so not a voltaic cell)\n' +
      '• Fe anode, Al cathode: −1.677 − (−0.44) = −1.24 V (negative)\n' +
      'Notes on the original key: the printed exam table listed silver as −0.799 V. That sign is a typo, because Ag⁺/Ag is +0.799 V, and it is corrected here. The instructor’s worked line also used iron’s −0.44 V instead of lead’s −0.126 V; −0.44 − (−1.677) = 1.24 V, not 1.5 V. The correct arithmetic uses lead. Either way, the keyed answer (aluminum anode and lead cathode) is right.'
  },
  {
    section: I, chapter: C19, source: 'Exam 3 (2025) · Q23 (choice reworded)', difficulty: 'M', type: 'mcq',
    q: 'When a voltaic cell reaches equilibrium, __________\nlog K = nE°/0.0592',
    choices: ['E° = K', 'Ecell = 0', 'E°cell = Q', 'E°cell = K'],
    correct: 1,
    explanation:
      'As a voltaic cell runs, reactants are used up and products build up. Q grows, and the Nernst equation E = E° − (0.0592/n) log Q gives a falling voltage. When Q reaches K, the reaction has no driving force left: ΔG = 0 and Ecell = 0. The battery is "dead".\n' +
      'At that point 0 = E° − (0.0592/n) log K, which rearranges to log K = nE°/0.0592, the equation printed with the question.\n' +
      'Note on the original: the exam’s keyed choice read "E°cell = 0", and the key reasoned "at equilibrium K = 1". Both are wrong as written. E°cell is a fixed constant for the reaction (it is zero only if K happens to equal 1), and K does not change as the cell runs. What becomes zero is the non-standard cell potential Ecell, because Q = K. The choice has been reworded to "Ecell = 0".\n' +
      'Why not the others: a potential cannot "equal" K or Q, which are different quantities. E° is related to K by log K = nE°/0.0592; it is not equal to K.'
  },
  {
    section: I, chapter: C19, source: 'Exam 3 (2025) · Q25', difficulty: 'H', type: 'mcq',
    q: 'The value of E° for the following reaction is 0.189 V. What is the value of Ecell given the concentrations shown below?\nEcell = E° − (0.0592/n) log Q\n4H⁺(aq) + Fe(s) + NO₃⁻(aq) → Fe³⁺(aq) + NO(aq) + 2H₂O(l)   E° = 0.189 V\n[H⁺] = 0.1 M, [NO₃⁻] = 0.6 M, [Fe³⁺] = 1.0 M, [NO] = 0.5 M',
    choices: ['−0.215 V', '0.112 V', '0.189 V', '0.266 V'],
    correct: 1,
    explanation:
      'Step 1. Find n: Fe → Fe³⁺ + 3e⁻ and 4H⁺ + NO₃⁻ + 3e⁻ → NO + 2H₂O, so n = 3.\n' +
      'Step 2. Write Q as products over reactants, leaving out solid Fe and liquid H₂O:\n' +
      'Q = [Fe³⁺][NO] / ([H⁺]⁴[NO₃⁻]) = (1.0)(0.5) / [(0.1)⁴(0.6)] = 0.5 / (6 × 10⁻⁵) = 8.33 × 10³\n' +
      'Step 3. log Q = 3.921\n' +
      'Step 4. Ecell = 0.189 − (0.0592/3)(3.921) = 0.189 − 0.0774 = 0.112 V (the instructor’s worked key)\n' +
      'Interpretation: Q > 1 (the low [H⁺], raised to the 4th power, starves the forward reaction), so Ecell is smaller than E°.\n' +
      'Why not the others: 0.266 V adds the correction instead of subtracting it. 0.189 V is E° with no correction. −0.215 V would need a far larger correction than these concentrations produce.'
  },
  {
    section: I, chapter: C19, source: 'Exam 3 (2025) · Q26', difficulty: 'M', type: 'mcq',
    q: 'What is E° for the following balanced reaction, if K = 4.38 × 10¹⁰?\nZn(s) + Fe²⁺(aq) → Zn²⁺(aq) + Fe(s)\nlog K = nE°/0.0592',
    choices: ['−0.578 V', '+0.866 V', '−0.315 V', '+0.315 V'],
    correct: 3,
    explanation:
      'n = 2 (Zn → Zn²⁺ + 2e⁻ and Fe²⁺ + 2e⁻ → Fe).\n' +
      'log K = log(4.38 × 10¹⁰) = 10.64\n' +
      'E° = (0.0592/n) log K = (0.0592/2)(10.64) = 0.0296 × 10.64 = +0.315 V (the instructor’s worked key)\n' +
      'Check: K > 1 must give E° > 0 ✓. Tabulated values agree: E° = E°(Fe²⁺/Fe) − E°(Zn²⁺/Zn) = −0.44 − (−0.76) = +0.32 V.\n' +
      'Why not the others: −0.315 V has the wrong sign; a negative E° would mean K < 1. Using n = 1 would give +0.630 V, which is not offered, so always count the electrons. +0.866 V and −0.578 V do not follow from the equation.'
  },
  {
    section: I, chapter: C19, source: 'Exam 3 (2025) · Q27', difficulty: 'M', type: 'mcq',
    q: 'Given the electrochemical reaction shown, what is the standard free energy change ΔG° if E° = +1.61 V?\nMg / Mg²⁺(aq) // Zn²⁺(aq) / Zn\nΔG° = −96,500 nE°cell (ΔG° in kJ/mol)',
    choices: ['−311 kJ/mol', '+311 kJ/mol', '−155 kJ/mol', '+155 kJ/mol'],
    correct: 0,
    explanation:
      'Read the cell notation (usually written Mg | Mg²⁺ || Zn²⁺ | Zn). The anode is on the left, where oxidation happens: Mg → Mg²⁺ + 2e⁻. The cathode is on the right, where reduction happens: Zn²⁺ + 2e⁻ → Zn. So n = 2.\n' +
      'ΔG° = −nFE° = −(2 mol e⁻)(96 500 C/mol e⁻)(1.61 V) = −310 730 J = −311 kJ/mol (1 V·C = 1 J; divide by 1000 to get kJ)\n' +
      'Check: a positive E° always goes with a negative ΔG° (spontaneous) ✓.\n' +
      'Why not the others: −155 kJ/mol uses n = 1. The positive values have the wrong sign, because a positive E°cell always gives a negative ΔG°.'
  },

  // ── Ch 25 · Nuclear Chemistry ──
  {
    section: I, chapter: C25, source: 'Ch 25 study guide', difficulty: 'E', type: 'mcq',
    q: 'Radium-226 (²²⁶₈₈Ra) decays by alpha emission. Which nuclide is produced?\n²²⁶₈₈Ra → ⁴₂He + ?',
    choices: ['²²²₈₆Rn', '²²⁶₈₉Ac', '²²²₈₈Ra', '²³⁰₉₀Th'],
    correct: 0,
    explanation:
      'To balance a nuclear equation, conserve BOTH the mass number (top number) and the atomic number (bottom number):\n' +
      'Mass: 226 = 4 + A → A = 222\n' +
      'Charge: 88 = 2 + Z → Z = 86, and element 86 is radon.\n' +
      'The product is ²²²₈₆Rn. Alpha emission always lowers A by 4 and Z by 2.\n' +
      'Why not the others: ²²⁶₈₉Ac is what beta emission would give (A unchanged, Z + 1). ²²²₈₈Ra changes the mass but keeps Z = 88, which is impossible, because losing two protons changes the element. ²³⁰₉₀Th ADDS an alpha particle instead of removing one.'
  },
  {
    section: I, chapter: C25, source: 'Ch 25 study guide', difficulty: 'M', type: 'mcq',
    q: 'Carbon-11 (¹¹₆C) is radioactive. It has 6 protons and 5 neutrons, while the stable carbon isotopes (¹²C and ¹³C) have neutron-to-proton ratios of 1.00–1.17. Which decay process is ¹¹C most likely to undergo?',
    choices: [
      'Beta (β⁻) emission, which converts a neutron into a proton',
      'Positron emission (or electron capture), which converts a proton into a neutron',
      'Alpha emission, which removes 2 protons and 2 neutrons',
      'Gamma emission, which changes neither A nor Z'
    ],
    correct: 1,
    explanation:
      'An unstable nucleus decays in the direction that moves its n/p ratio toward the band of stability. For ¹¹C, n/p = 5/6 = 0.83, which is BELOW the band (about 1 : 1 for light elements). It has too few neutrons.\n' +
      '• Too FEW neutrons (below the band): convert a proton into a neutron by positron emission (¹₁p → ¹₀n + ⁰₊₁e) or electron capture (¹₁p + ⁰₋₁e → ¹₀n). Here, ¹¹₆C → ¹¹₅B + ⁰₊₁e raises n/p from 0.83 to 1.2.\n' +
      '• Too MANY neutrons (above the band): beta emission converts a neutron into a proton (¹₀n → ¹₁p + ⁰₋₁e). Example: ¹⁴₆C → ¹⁴₇N + ⁰₋₁e.\n' +
      '• Very heavy nuclei (Z > 83): alpha emission, which lowers both Z and A.\n' +
      'Why not the others: β⁻ emission would push n/p even lower. Alpha emission is typical only of heavy nuclides. Gamma emission only releases energy and changes neither A nor Z, so it cannot fix an n/p problem.'
  },
  {
    section: I, chapter: C25, source: 'Ch 25 study guide', difficulty: 'M', type: 'mcq',
    q: 'A wooden artifact contains 35.0% as much carbon-14 as living wood. The half-life of ¹⁴C is 5715 years. How old is the artifact?\n(t½ = 0.693/k and ln(N/N₀) = −kt)',
    choices: ['2.00 × 10³ years', '3.76 × 10³ years', '8.66 × 10³ years', '1.14 × 10⁴ years'],
    correct: 2,
    explanation:
      'Radioactive decay is first order, so the Ch 14 first-order formulas apply.\n' +
      'Step 1. k = 0.693 / t½ = 0.693 / 5715 yr = 1.213 × 10⁻⁴ yr⁻¹\n' +
      'Step 2. N/N₀ = 0.350, so ln(0.350) = −1.050\n' +
      'Step 3. t = −ln(N/N₀) / k = 1.050 / (1.213 × 10⁻⁴ yr⁻¹) = 8.66 × 10³ years\n' +
      'Same answer with (½)ⁿ = fraction remaining: (½)ⁿ = 0.350 → n = log 0.350 / log 0.5 = 1.515 half-lives → t = 1.515 × 5715 yr = 8.66 × 10³ years.\n' +
      'Sanity check: 35% lies between 50% (1 half-life, 5715 yr) and 25% (2 half-lives, 11 430 yr) ✓.\n' +
      'Why not the others: 2.00 × 10³ years is 0.35 × 5715; multiplying the fraction by the half-life is not a valid shortcut. 3.76 × 10³ years uses log instead of ln. 1.14 × 10⁴ years assumes 2 half-lives, which would leave 25%, not 35%.'
  },

  // ───────────────────────── PART II — SHORT ANSWER & CALCULATIONS ─────────────────────────
  {
    section: II, chapter: C14, source: 'Exam 1 (2025) · Q19', difficulty: 'M', type: 'short',
    q: 'Explain how the order of a reaction can be determined.',
    answer:
      'Reaction order must be found by experiment. It cannot be read from the coefficients of the overall balanced equation; only the rate law of an elementary step follows its coefficients. Two methods are used:\n\n' +
      '1) Method of initial rates: run several trials, changing the initial concentration of ONE reactant at a time while holding the others (and T) constant, and measure the initial rate each time. Comparing two trials, rate₂/rate₁ = ([A]₂/[A]₁)ⁿ. If doubling [A] leaves the rate unchanged, n = 0. If it doubles the rate, n = 1. If it quadruples the rate, n = 2. Repeat for each reactant, add the exponents to get the overall order, then use any trial to calculate k (with units).\n\n' +
      '2) Graphical (integrated rate law) method: measure [A] over time and make three plots. If [A] vs t is linear, the reaction is zero order (slope = −k). If ln[A] vs t is linear, it is first order (slope = −k). If 1/[A] vs t is linear, it is second order (slope = +k).\n\n' +
      'The overall order is the sum of the exponents in Rate = k[A]ˣ[B]ʸ. Orders can be zero, positive or negative, and whole numbers or fractions.',
    keyPoints: [
      'Order is determined experimentally, not from the balanced equation’s coefficients',
      'Initial-rates method: vary one concentration at a time; rate ratio = (concentration ratio)ⁿ',
      'Doubling [A]: no change → order 0, rate ×2 → order 1, rate ×4 → order 2',
      'Graphical method: [A], ln[A] or 1/[A] vs t; the linear plot identifies order 0, 1 or 2',
      'Overall order = sum of the exponents; k is then calculated from the data'
    ],
    explanation: 'Exam 1 left this item unkeyed. The model answer follows the Ch 14/15 study guide section “Determining rate laws from experimental data” (method of graphical analysis and method of initial rates). The Ch 14 bank question on initial rates in Part I is a worked example of method 1.'
  },
  {
    section: II, chapter: C15, source: 'Quiz 2 (2025) · Q2', difficulty: 'M', type: 'short',
    q: 'Can the Kp and Kc for a reaction ever have the same value? Why or why not? Explain?',
    answer:
      'Yes, they can have the same value. Kp is written with partial pressures and Kc with molar concentrations, and the two are related by a factor of RT (gas constant times temperature): Kp = Kc(RT)^Δn, where Δn = (moles of gaseous products) − (moles of gaseous reactants).\n\n' +
      'When the number of moles of gas is the same on both sides, Δn = 0. Then (RT)⁰ = 1, all the factors of RT cancel, and Kp = Kc. Examples: H₂(g) + I₂(g) ⇌ 2HI(g) and N₂(g) + O₂(g) ⇌ 2NO(g), where 2 mol of gas become 2 mol of gas.\n\n' +
      'When Δn ≠ 0, Kp and Kc differ. For example, N₂ + 3H₂ ⇌ 2NH₃ has Δn = 2 − 4 = −2, so Kp = Kc(RT)⁻². Only gases are counted in Δn; solids and liquids are ignored.',
    keyPoints: [
      'Yes, they can be equal',
      'Kp = Kc(RT)^Δn',
      'Δn = mol gaseous products − mol gaseous reactants (gases only)',
      'Δn = 0 → (RT)⁰ = 1 → Kp = Kc (equal moles of gas on both sides)',
      'An example such as H₂ + I₂ ⇌ 2HI'
    ],
    explanation: 'The model answer is the instructor’s typed key (the two constants can only be equal when the moles of gaseous reactants equal the moles of gaseous products, so the factors of RT cancel), plus his handwritten Kp = Kc(RT)^Δn with Δn = 0. Quiz 2 Q6 and Exam 2 Q12 test the same idea as multiple choice.'
  },
  {
    section: II, chapter: C15, source: 'Exam 2 (2025) · Q11', difficulty: 'E', type: 'short',
    q: 'Why aren’t solids or liquids included in an equilibrium expression?',
    answer:
      'The equilibrium constant relates the concentrations of reactants and products that CHANGE as the reaction proceeds. A pure solid or pure liquid has a constant "concentration" (its density divided by its molar mass), however much of it is present, so its value does not change during the reaction. That constant value is absorbed into the equilibrium constant itself. Equivalently, a pure solid or liquid has an activity of 1.\n\n' +
      'Examples: for CaCO₃(s) ⇌ CaO(s) + CO₂(g), K = [CO₂] only. For 4Al(s) + 3O₂(g) ⇌ 2Al₂O₃(s), K = 1/[O₂]³. Water acting as the solvent is left out for the same reason.\n\n' +
      'The solid must still be PRESENT for the equilibrium to exist; it just does not appear in the expression.',
    keyPoints: [
      'K relates concentrations that change during the reaction',
      'Pure solids and liquids have a constant concentration (density ÷ molar mass), i.e., activity = 1',
      'That constant is absorbed into the value of K',
      'Example: CaCO₃(s) ⇌ CaO(s) + CO₂(g) → K = [CO₂]'
    ],
    explanation: 'Instructor’s typed key: since the concentrations of liquids and solids are constant, they become part of the constant value of the equilibrium constant. Quiz 2 Q3 tested the same idea: for 4Al(s) + 3O₂(g) ⇌ 2Al₂O₃(s), K = 1/[O₂]³.'
  },
  {
    section: II, chapter: C15, source: 'Ch 15 question bank', difficulty: 'H', type: 'math',
    q: 'Nitrogen and oxygen gases may react to form nitrogen monoxide. At 1500 °C, Kc equals 1.0 × 10⁻⁵.\nN₂(g) + O₂(g) ⇌ 2 NO(g)\nIf 0.030 mol N₂ and 0.030 mol O₂ are sealed in a 1.0 L flask at 1500 °C, what is the concentration of NO(g) when equilibrium is established?',
    correct: 9.5e-5,
    unit: 'M',
    tolerance: 0.03,
    hint: 'ICE table: N₂ and O₂ each lose x, and NO gains 2x. Kc = (2x)² / (0.030 − x)². Both sides are perfect squares, so take the square root (or assume x ≪ 0.030). Report [NO] = 2x.',
    explanation:
      'Initial: [N₂] = [O₂] = 0.030 mol / 1.0 L = 0.030 M; [NO] = 0\n' +
      'ICE: N₂ = 0.030 − x | O₂ = 0.030 − x | NO = 2x\n' +
      'Kc = [NO]² / ([N₂][O₂]) = (2x)² / (0.030 − x)² = 1.0 × 10⁻⁵\n' +
      'Square root of both sides: 2x / (0.030 − x) = √(1.0 × 10⁻⁵) = 3.16 × 10⁻³\n' +
      'K is tiny, so x ≪ 0.030: 2x ≈ (3.16 × 10⁻³)(0.030) = 9.5 × 10⁻⁵ M\n' +
      'Exact check: 2x = 9.49 × 10⁻⁵ − 3.16 × 10⁻³x → x = 4.74 × 10⁻⁵ M → 2x = 9.5 × 10⁻⁵ M\n' +
      '[NO] = 9.5 × 10⁻⁵ M, while [N₂] = [O₂] ≈ 0.030 M (almost unchanged).\n' +
      'Traps: reporting x (4.7 × 10⁻⁵ M) instead of [NO] = 2x. Writing 2x = K × 0.030 = 3.0 × 10⁻⁷ M (no square root) is the bank’s distractor.'
  },
  {
    section: II, chapter: C16, source: 'Exam 2 (2025) · Q38', difficulty: 'E', type: 'short',
    q: 'What is the difference between strong and weak acid?',
    answer:
      'A strong acid ionizes (dissociates) completely in water into H₃O⁺ (H⁺) and its anion. For HCl, HCl + H₂O → H₃O⁺ + Cl⁻ goes essentially 100% to the right, so [H₃O⁺] equals the acid concentration.\n\n' +
      'A weak acid ionizes only to a small extent, and an equilibrium is set up: HA + H₂O ⇌ H₃O⁺ + A⁻ lies mostly to the left. Most of the acid stays as HA molecules, and [H₃O⁺] is much less than the acid concentration; it is found with Ka and an ICE table.\n\n' +
      'Consequences: strong acids have very large Ka values, and weak acids have small ones (CH₃COOH, 1.8 × 10⁻⁵). The conjugate base of a strong acid (Cl⁻) is negligibly basic, while the conjugate base of a weak acid (CH₃COO⁻) is a weak base. Strong vs. weak describes the EXTENT of ionization, not the concentration; a dilute strong acid is still strong. The strong acids to know are HCl, HBr, HI, HNO₃, HClO₄ and H₂SO₄.',
    keyPoints: [
      'Strong acid: ionizes completely (~100%) → [H₃O⁺] = acid concentration',
      'Weak acid: ionizes only partially; the equilibrium lies to the left',
      'Ka is large for strong acids and small for weak acids (weak acids need an ICE table)',
      'Strength (extent of ionization) is not the same as concentration',
      'Strong acid list: HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄'
    ],
    explanation: 'Instructor’s typed key: a strong acid ionizes/dissociates completely into H⁺ and an anion, whereas a weak acid only ionizes/dissociates to a small extent. Exam 2 Q20 and Q26 test the same idea as multiple choice.'
  },
  {
    section: II, chapter: C16, source: 'Exam 2 (2025) · Q40', difficulty: 'E', type: 'math',
    q: 'Hydrofluoric acid has a pKa value of 3.14. What is the value of pKb for fluoride ion?',
    correct: 10.86,
    unit: 'pKb (no unit)',
    tolerance: 0.01,
    hint: 'HF and F⁻ are a conjugate acid–base pair, so Ka × Kb = Kw. Take −log of both sides: pKa + pKb = pKw = 14.00 at 25 °C.',
    explanation:
      'For a conjugate pair, Ka × Kb = Kw. Taking −log of both sides gives pKa + pKb = pKw = 14.00.\n' +
      'pKb = 14.00 − pKa = 14.00 − 3.14 = 10.86\n' +
      'Kb of F⁻ = 10⁻¹⁰·⁸⁶ = 1.4 × 10⁻¹¹, which is tiny, so F⁻ is a very weak base. The weaker the acid, the stronger its conjugate base, and vice versa.\n' +
      'Note: the instructor’s handwritten second line reads "pKw = pKw − pKa". The left side should say pKb; it is a slip of the pen, and the result 10.86 is correct.'
  },
  {
    section: II, chapter: C16, source: 'Exam 2 (2025) · Q41', difficulty: 'H', type: 'math',
    q: 'What is the pH of 0.25 M aqueous acetate ion? (Kb of CH₃CO₂⁻ = 5.6 × 10⁻¹⁰)',
    correct: 9.07,
    unit: 'pH (no unit)',
    tolerance: 0.01,
    hint: 'Acetate is a weak BASE: CH₃CO₂⁻ + H₂O ⇌ CH₃CO₂H + OH⁻. Find [OH⁻] with an ICE table, then pOH, then pH = 14.00 − pOH.',
    explanation:
      'ICE table, as in the instructor’s worked key:\n' +
      'CH₃CO₂⁻ + H₂O ⇌ CH₃CO₂H + OH⁻\n' +
      'I: 0.25 | — | 0 | 0\n' +
      'C: −x | — | +x | +x\n' +
      'E: 0.25 − x | — | x | x\n' +
      'Kb = x² / (0.25 − x) ≈ x² / 0.25 = 5.6 × 10⁻¹⁰\n' +
      'x = [OH⁻] = √(5.6 × 10⁻¹⁰ × 0.25) = √(1.4 × 10⁻¹⁰) = 1.18 × 10⁻⁵ M. x is far below 5% of 0.25, so the approximation is fine.\n' +
      'pOH = −log(1.18 × 10⁻⁵) = 4.93\n' +
      'pH = 14.00 − 4.93 = 9.07\n' +
      'Traps: 4.93 is the pOH, and it was a distractor on the original exam. Treating x as [H₃O⁺] puts you on the wrong side of 7. The conjugate base of a weak acid is basic, so pH > 7 makes sense.'
  },
  {
    section: II, chapter: C17, source: 'Ch 17 question bank', difficulty: 'H', type: 'math',
    q: 'What is the molar solubility of BaF₂ in 0.033 M KF(aq) at 25 °C? The value of Ksp of BaF₂ is 1.8 × 10⁻⁷ at 25 °C.',
    correct: 1.65e-4,
    unit: 'mol/L',
    tolerance: 0.04,
    hint: 'Common-ion effect: F⁻ is already present at 0.033 M. Let s = mol/L of BaF₂ that dissolves. Then [Ba²⁺] = s and [F⁻] = 0.033 + 2s ≈ 0.033.',
    explanation:
      'BaF₂(s) ⇌ Ba²⁺(aq) + 2F⁻(aq), so Ksp = [Ba²⁺][F⁻]²\n' +
      'KF is a soluble salt that supplies 0.033 M F⁻, the common ion.\n' +
      'I: Ba²⁺ = 0, F⁻ = 0.033\n' +
      'C: +s, +2s\n' +
      'E: s, 0.033 + 2s ≈ 0.033 (s is tiny)\n' +
      'Ksp = s(0.033)² = 1.8 × 10⁻⁷\n' +
      's = 1.8 × 10⁻⁷ / 1.089 × 10⁻³ = 1.65 × 10⁻⁴ mol/L (the bank key rounds to 1.7 × 10⁻⁴)\n' +
      'Check: 2s = 3.3 × 10⁻⁴, which is much smaller than 0.033 ✓.\n' +
      'Compare with pure water: 4s³ = 1.8 × 10⁻⁷ gives s = 3.6 × 10⁻³ M. The common ion lowers the solubility about 20-fold. This is Le Chatelier’s principle: adding a product ion pushes the dissolving equilibrium to the left.'
  },
  {
    section: II, chapter: C18, source: 'Ch 18 question bank', difficulty: 'M', type: 'math',
    q: 'For a reaction, ΔrH° = −208.8 kJ and ΔrS° = −308.2 J/K. At what temperature will ΔrG° = 0.00 kJ?',
    correct: 677.5,
    unit: 'K',
    tolerance: 0.01,
    hint: 'Set ΔG° = ΔH° − TΔS° = 0 and solve for T. Convert ΔS° to kJ/K first (or ΔH° to J).',
    explanation:
      '0 = ΔH° − TΔS° → T = ΔH° / ΔS°\n' +
      'Make the units match: ΔS° = −308.2 J/K = −0.3082 kJ/K\n' +
      'T = (−208.8 kJ) / (−0.3082 kJ/K) = 677.5 K\n' +
      'Meaning: ΔH and ΔS are both negative, so the reaction is spontaneous BELOW 677.5 K (ΔG° < 0) and non-spontaneous above it. At exactly 677.5 K, ΔG° = 0 and K = 1.\n' +
      'Trap: skipping the J → kJ conversion gives 0.678 K, which is nonsense for a real reaction.'
  },
  {
    section: II, chapter: C18, source: 'Ch 18 question bank', difficulty: 'M', type: 'math',
    q: 'Calculate ΔrG° for the reaction below at 25.0 °C\nCH₄(g) + H₂O(g) → 3 H₂(g) + CO(g)\ngiven ΔfG°[CH₄(g)] = −50.8 kJ/mol, ΔfG°[H₂O(g)] = −228.6 kJ/mol, ΔfG°[H₂(g)] = 0.0 kJ/mol, and ΔfG°[CO(g)] = −137.2 kJ/mol.',
    correct: 142.2,
    unit: 'kJ/mol-rxn',
    tolerance: 0.01,
    hint: 'ΔrG° = Σ n·ΔfG°(products) − Σ m·ΔfG°(reactants). An element in its standard state (H₂) has ΔfG° = 0. Keep track of the signs.',
    explanation:
      'ΔrG° = [3(0.0) + 1(−137.2)] − [1(−50.8) + 1(−228.6)]\n' +
      '= (−137.2) − (−279.4)\n' +
      '= +142.2 kJ/mol-rxn\n' +
      'A positive ΔrG° means the reaction is not spontaneous under standard conditions at 25 °C (reactant-favored, K < 1). Industrial steam reforming of methane is run at high temperature, where the positive ΔS (2 mol of gas → 4 mol of gas) wins out.\n' +
      'Traps: subtracting in the wrong order gives −142.2. The coefficient 3 on H₂ has no effect here only because ΔfG°(H₂) = 0.'
  },
  {
    section: II, chapter: C19, source: 'Ch 19 question bank', difficulty: 'M', type: 'math',
    q: 'Calculate E°cell for the electrochemical cell below,\nAg(s) | AgCl(s) | Cl⁻(aq) || Cu²⁺(aq) | Cu(s)\ngiven the following standard reduction potentials.\nCu²⁺(aq) + 2 e⁻ → Cu(s)   E° = +0.337 V\nAgCl(s) + e⁻ → Ag(s) + Cl⁻(aq)   E° = +0.222 V',
    correct: 0.115,
    unit: 'V',
    tolerance: 0.03,
    hint: 'In cell notation the anode (oxidation) is written to the left of ||, and the cathode (reduction) to the right. E°cell = E°cathode − E°anode, using both reduction potentials exactly as listed.',
    explanation:
      'Read the notation. Left of || is the anode, where Ag is oxidized to AgCl: Ag(s) + Cl⁻ → AgCl(s) + e⁻. Right of || is the cathode, where Cu²⁺ is reduced to Cu.\n' +
      'E°cell = E°cathode − E°anode = (+0.337 V) − (+0.222 V) = +0.115 V\n' +
      'It is positive, so the cell is voltaic (spontaneous) as written. Overall: 2Ag(s) + 2Cl⁻(aq) + Cu²⁺(aq) → 2AgCl(s) + Cu(s), with n = 2. Multiplying the Ag half-reaction by 2 does NOT change its E°, because potentials are intensive.\n' +
      'Traps: subtracting the other way gives −0.115 V. Adding the two reduction potentials gives +0.559 V.'
  },
  {
    section: II, chapter: C25, source: 'Ch 25 study guide', difficulty: 'H', type: 'math',
    q: 'Helium-4 forms from its nucleons: 2 ¹₁H + 2 ¹₀n → ⁴₂He. Masses: ¹₁H = 1.00783 g/mol, ¹₀n = 1.00866 g/mol, ⁴₂He = 4.00260 g/mol. Calculate the binding energy of ⁴He in kJ per mole (as a positive number). Use Eb = (Δm)c² with c = 2.998 × 10⁸ m/s.',
    correct: 2.73e9,
    unit: 'kJ/mol',
    tolerance: 0.03,
    hint: 'Δm = mass of products − mass of reactants (in g/mol). Convert Δm to kg/mol before multiplying by c². 1 J = 1 kg·m²/s², and 1 kJ = 1000 J.',
    explanation:
      'Step 1. Mass defect (data from the Ch 25 lecture slide on mass defect and binding energy):\n' +
      'Reactants: 2(1.00783) + 2(1.00866) = 2.01566 + 2.01732 = 4.03298 g/mol\n' +
      'Product: 4.00260 g/mol\n' +
      'Δm = 4.00260 − 4.03298 = −0.03038 g/mol = −3.038 × 10⁻⁵ kg/mol\n' +
      'Step 2. Eb = Δm·c² = (3.038 × 10⁻⁵ kg/mol)(2.998 × 10⁸ m/s)² = (3.038 × 10⁻⁵)(8.988 × 10¹⁶) = 2.73 × 10¹² J/mol = 2.73 × 10⁹ kJ/mol\n' +
      'The negative Δm means mass is lost, and this much energy is RELEASED when the nucleus forms. The binding energy is quoted as a positive number.\n' +
      'Per nucleon: 2.73 × 10⁹ / 4 = 6.83 × 10⁸ kJ/mol of nucleons (about 7.1 MeV per nucleon). A higher binding energy per nucleon means a more stable nucleus; Fe-56 sits at the top of the curve.\n' +
      'Traps: leaving Δm in grams gives an answer 1000× too large. Forgetting to square c.\n' +
      'For scale, a very exothermic chemical reaction releases only about 10³ kJ/mol. Nuclear energies are roughly a million times larger.'
  },

  // ───────────────────────── PART III — ESSAY ─────────────────────────
  {
    section: III, chapter: C14, source: 'Ch 14/15 study guide · Exam 1 Q17, Q27, Q28', difficulty: 'H', type: 'essay',
    q: 'Using collision theory and an energy (reaction-profile) diagram, explain what activation energy is and why (a) raising the temperature, (b) raising reactant concentration, and (c) adding a catalyst each increase the rate of a reaction. On your diagram for an exothermic reaction, identify the reactants, products, transition state (activated complex), Ea and ΔH, and show how the catalyzed path differs. Finally, explain how a reaction mechanism, its rate-determining step, intermediates and catalysts relate to the experimental rate law, and distinguish homogeneous from heterogeneous catalysts.',
    answer:
      'Collision theory: for molecules to react they must (1) collide, (2) collide with at least a minimum amount of kinetic energy, the activation energy Ea, and (3) collide with the proper orientation, so the right atoms meet. Only the fraction of collisions that meets both the energy and the orientation requirements forms products.\n\n' +
      'Activation energy: Ea is the minimum energy colliding particles need to rearrange their bonds and reach the activated complex (transition state). That is the highest-energy, unstable arrangement at the top of the energy barrier. On a reaction-profile diagram (potential energy vs. reaction progress), Ea is the vertical distance from the reactant level up to the peak.\n\n' +
      'The diagram for an exothermic reaction: reactants sit on a plateau at the left, a hump rises to the transition state at its top, and products sit on a LOWER plateau at the right. Ea runs from the reactants up to the peak. ΔH = products − reactants, which is negative because the products lie below the reactants (energy is released). The catalyzed path is a second curve that starts and ends at the same reactant and product levels but has a lower peak: smaller Ea, same ΔH. Exam 1 Q28 asked for exactly these labels, and Q30 asked which curve was catalyzed (the lower one).\n\n' +
      '(a) Temperature: raising T raises the average kinetic energy. Collisions become more frequent and, much more importantly, a much larger fraction of them have energy ≥ Ea (Exam 1 Q27: it increases both the frequency and the energy of the collisions). The Arrhenius equation, k = A·e^(−Ea/RT), shows k rising exponentially with T. A is the frequency factor, which reflects collision frequency and orientation. Temperature does not change Ea.\n' +
      '(b) Concentration: more molecules per unit volume means more collisions per second, and therefore more effective collisions (unless the reaction is zero order in that reactant). Increasing the surface area of a solid works the same way.\n' +
      '(c) Catalyst: provides a different mechanism (an alternate pathway) with a lower Ea, so a larger fraction of collisions are effective at the same T. A catalyst is not consumed, does not change ΔH or K, and speeds the forward and reverse reactions equally.\n\n' +
      'Mechanisms: a mechanism is the series of elementary steps that add up to the overall equation. The molecularity of a step (unimolecular, bimolecular, termolecular) is the number of particles that collide in it, and the rate law of an elementary step CAN be written from its own coefficients. The slowest step is the rate-determining step, so the overall rate law matches the rate law of the slow step, written in terms of reactants. An intermediate is formed in one step and consumed in a later one, so it does not appear in the overall equation. A catalyst is present at the start, is consumed in one step, and is regenerated in a later one. Because the overall rate law reflects the slow step rather than the overall stoichiometry, rate laws must be determined experimentally.\n\n' +
      'A homogeneous catalyst is in the same phase as the reactants, for example H₂SO₄ dissolved with HCl, or Cl atoms with O₃ in the gas phase. A heterogeneous catalyst is in a different phase, usually a solid surface that gas or liquid reactants adsorb onto. Examples are Pd or Ni in hydrogenation, V₂O₅ for SO₂ → SO₃, and catalytic converters.',
    keyPoints: [
      'Collision theory: molecules must collide, with energy ≥ Ea, in the correct orientation',
      'Ea = energy from the reactants to the transition state (activated complex); on the diagram ΔH < 0 for an exothermic reaction',
      'Catalyzed curve: lower peak (smaller Ea) with the same reactant and product levels, so the same ΔH',
      'Higher T → more frequent collisions and a much larger fraction with E ≥ Ea (k = A·e^(−Ea/RT)); higher concentration → more collisions',
      'Mechanism: elementary steps; the slow step is rate-determining and sets the rate law; intermediates are formed then consumed; catalysts are consumed then regenerated',
      'Homogeneous catalyst (same phase) vs. heterogeneous catalyst (different phase, usually a solid surface)'
    ],
    explanation: 'Built from the Ch 14 part of the Ch 14/15 study guide (collision theory, transition-state theory, mechanisms, catalysts) together with Exam 1 Q17 (define activation energy), Q27 (why a higher temperature increases the rate), Q28 and Q30 (label the energy diagram; which curve is catalyzed), and Q24 and Supplement Q10 (heterogeneous vs. homogeneous catalysts).'
  },
  {
    section: III, chapter: C17, source: 'Ch 17 concept review · Quiz 3 Q11', difficulty: 'H', type: 'essay',
    q: 'What is a buffer, and how does it resist changes in pH? Using an acetic acid/acetate buffer as your example, write the reactions that occur when a strong acid and when a strong base are added, state the Henderson–Hasselbalch equation, and explain how you would choose an acid to buffer a given pH and what limits buffer capacity. Then describe the titration curve of a weak acid with a strong base (initial pH, buffer region, half-equivalence point, equivalence point, after equivalence) and explain how it differs from a strong acid–strong base titration and a weak base–strong acid titration, including the pH at each equivalence point and how an indicator is chosen.',
    answer:
      'A buffer is a solution that resists changes in pH when small amounts of strong acid or strong base are added. It contains significant amounts of a weak acid AND its conjugate base (or a weak base and its conjugate acid). In other words, it has an acid that can consume added OH⁻ and a base that can consume added H₃O⁺, and the two do not neutralize each other. Example: CH₃COOH/CH₃COO⁻ (the acetate comes from NaCH₃CO₂). The blood buffer is H₂CO₃/HCO₃⁻.\n\n' +
      'How it works (common-ion effect):\n' +
      '• Added strong acid is consumed by the base: CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O\n' +
      '• Added strong base is consumed by the acid: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O\n' +
      'The strong acid or base is converted into the weak partner, so only the ratio [A⁻]/[HA] changes, and only slightly. The pH changes very little.\n\n' +
      'Henderson–Hasselbalch: pH = pKa + log([conjugate base]/[acid]). The pH is set by the strength of the acid (pKa) and the base/acid ratio. When [A⁻] = [HA], pH = pKa, which is the point of maximum buffer capacity. To buffer at a target pH, choose an acid whose pKa is within about ±1 of that pH (a ratio between 0.1 and 10). For example, use H₂PO₄⁻/HPO₄²⁻ (pKa 7.21) for pH 7, or NH₄⁺/NH₃ (pKa 9.25) for pH 9.\n' +
      'Buffer capacity is how much acid or base can be added before the pH changes drastically. It is larger when both components are concentrated and their ratio is near 1. Once one component is used up, the buffer is destroyed, and excess acid OR excess base can do this.\n\n' +
      'Weak acid titrated with a strong base (e.g., CH₃COOH with NaOH), plotted as pH vs. volume of titrant:\n' +
      '• Start: the pH is moderately acidic (about 3). That is higher than a strong acid at the same concentration, because the acid is only partly ionized (ICE table with Ka).\n' +
      '• Buffer region: added OH⁻ converts HA into A⁻. The curve rises gently, and the pH follows Henderson–Hasselbalch.\n' +
      '• Half-equivalence point: half the HA has been converted, so [HA] = [A⁻] and pH = pKa. This is a way to measure Ka from the curve.\n' +
      '• Equivalence point: moles of OH⁻ added = moles of HA at the start. The solution now contains A⁻, a weak base, so pH > 7 (about 8.7 for acetic acid; on Exam 3 Q14 the curve read about 9).\n' +
      '• After equivalence: excess OH⁻ controls the pH, which levels off high (about 12–13).\n\n' +
      'Comparisons:\n' +
      '• Strong acid–strong base: starts very low (about pH 1), has no buffer region, and shows a very large vertical jump centered on pH 7 at equivalence, because the salt (e.g., NaCl) does not hydrolyze.\n' +
      '• Weak base–strong acid (e.g., NH₃ titrated with HCl): starts moderately basic (about pH 11) and falls. It has an NH₃/NH₄⁺ buffer region, pH = pKa of NH₄⁺ at half-equivalence, and an equivalence pH below 7 (about 5), because NH₄⁺ is a weak acid.\n' +
      'Quiz 3 Q11 summary: pH < 7 → equivalence point of a weak base/strong acid titration; pH = 7 → equivalence point of a strong/strong titration; pH > 7 → equivalence point of a weak acid/strong base titration; pH = pKa → halfway to the equivalence point of a weak acid/strong base titration.\n\n' +
      'Indicators: choose an indicator whose color-change range (its pKa ± 1) falls on the steep vertical part of the curve, as close to the equivalence pH as possible. Phenolphthalein (8.2–10) suits weak acid/strong base and strong/strong titrations. Methyl red suits weak base/strong acid titrations. The endpoint (the color change) should coincide with the equivalence point.',
    keyPoints: [
      'Buffer = significant amounts of a weak acid and its conjugate base (or a weak base and its conjugate acid)',
      'Neutralizing reactions: A⁻ + H₃O⁺ → HA + H₂O and HA + OH⁻ → A⁻ + H₂O',
      'pH = pKa + log([base]/[acid]); choose a pKa within ±1 of the target pH; capacity is greatest when the ratio ≈ 1 and the concentrations are large',
      'Weak acid/strong base curve: starts near pH 3, buffer region, pH = pKa at half-equivalence, equivalence pH > 7, then levels off high',
      'Strong/strong: equivalence pH = 7 and no buffer region; weak base/strong acid: equivalence pH < 7',
      'Indicator: changes color on the steep part of the curve near the equivalence pH (endpoint ≈ equivalence point)'
    ],
    explanation: 'Built from the Ch 17 concept review (common-ion effect, buffers, Henderson–Hasselbalch, titrations, indicators) and Quiz 3 Q11, the matching of pH < 7, = 7, > 7 and = pKa to points on titration curves. Q11 was left unkeyed on the quiz, so its matching is given in the model answer. Exam 3 Q1–Q7 and Q12–Q14 tested pieces of this same story.'
  },
  {
    section: III, chapter: C18, source: 'Exam 1 (2025) · Supplement Q1', difficulty: 'M', type: 'essay',
    q: 'What is the definition of the three laws of thermodynamics? Do humans violate the second law of thermodynamics? Defend your argument.',
    answer:
      'First law (conservation of energy): energy can be converted from one form to another but cannot be created or destroyed. The energy of the universe is constant (ΔE_universe = 0; for a system, ΔE = q + w). Chemical reactions only move energy between the system and its surroundings, which is why ΔH can be negative (exothermic, heat released) or positive (endothermic, heat absorbed).\n\n' +
      'Second law: in any spontaneous process, the total entropy of the universe increases: ΔS_universe = ΔS_system + ΔS_surroundings > 0. ΔS_universe = 0 at equilibrium, and ΔS_universe < 0 means the process is not spontaneous as written. Entropy measures how dispersed energy and matter are, i.e., the number of microstates available. ΔS_surr = −ΔH_sys/T, which is why exothermic reactions increase the entropy of the surroundings. At constant T and P, this leads to ΔG = ΔH − TΔS < 0 for a spontaneous process.\n\n' +
      'Third law: the entropy of a pure, perfect crystalline substance at 0 K is zero. This gives an absolute zero point, so every substance has a positive absolute entropy (S°) above 0 K, and tabulated S° values can be used in ΔS° = ΣnS°(products) − ΣmS°(reactants).\n\n' +
      'Do humans violate the second law? No. A human body builds and maintains highly ordered, low-entropy structures (proteins, DNA, cells), so the entropy of that SYSTEM decreases locally. But the body is an open system, and the second law applies to the universe (system + surroundings). To build that order we eat food made of large, ordered molecules such as glucose and metabolize it into many small, disordered molecules: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O turns 7 molecules into 12, much of it gas. We also release heat to our surroundings all the time, which raises ΔS_surr (= −ΔH/T, with ΔH < 0). The entropy increase of the surroundings is larger than the local decrease in the body, so ΔS_universe > 0.\n\n' +
      'Living things are local pockets of order paid for by a larger increase in disorder elsewhere, so they obey the second law. When metabolism stops, the body’s ordered structures break down, which is also consistent with the second law.',
    keyPoints: [
      'First law: energy is conserved (ΔE_univ = 0); it is only converted between forms',
      'Second law: for a spontaneous process, ΔS_univ = ΔS_sys + ΔS_surr > 0',
      'Third law: S = 0 for a perfect crystal at 0 K, which gives absolute entropies',
      'Humans are open systems: entropy decreases locally in the body',
      'That order is paid for by metabolism (ordered food → many small CO₂/H₂O molecules) and released heat (ΔS_surr = −ΔH/T > 0)',
      'Net ΔS_universe > 0, so there is no violation'
    ],
    explanation: 'Exam 1 supplement item 1 had no key. The model answer follows the Ch 18 study guide (first, second and third laws; ΔS_univ = ΔS_sys + ΔS_surr with ΔS_surr = −ΔH_sys/T). Related items on the same exam: Q2 (first law), Q5 (second law), Q3 (signs of ΔH_sys and ΔS_surr), and the Ch 18 bank item on the third law.'
  },
  {
    section: III, chapter: C19, source: 'Ch 19 concept review', difficulty: 'H', type: 'essay',
    q: 'Describe how a voltaic (galvanic) cell works, using the Zn | Zn²⁺(1 M) || Cu²⁺(1 M) | Cu cell as your example (E°: Cu²⁺/Cu = +0.34 V, Zn²⁺/Zn = −0.76 V). Identify the anode and cathode and the half-reaction at each, the direction of electron flow and of ion flow through the salt bridge, and what happens to each electrode. Calculate E°cell, and explain how E°cell is related to ΔG° and K, what the Nernst equation adds, and why a "dead" battery has Ecell = 0. Finally, explain how an electrolytic cell differs from a voltaic cell.',
    answer:
      'A voltaic cell separates a spontaneous redox reaction into two half-cells, so that the electrons have to travel through an external wire, where they can do work.\n\n' +
      'Half-reactions: Zn has the more negative reduction potential, so it is the stronger reducing agent and is oxidized. Anode (oxidation, the negative electrode): Zn(s) → Zn²⁺(aq) + 2e⁻. Cu²⁺ has the more positive reduction potential, so it is the better oxidizing agent and is reduced. Cathode (reduction, the positive electrode): Cu²⁺(aq) + 2e⁻ → Cu(s). Overall: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), with n = 2. (Memory aids: "An Ox, Red Cat" — anode oxidation, reduction cathode; OIL RIG.)\n\n' +
      'Flow: electrons leave the zinc anode and travel through the external wire to the copper cathode (anode → cathode, negative → positive). Electrons never travel through the solutions or the salt bridge. The salt bridge (e.g., KNO₃) lets ions move so that both solutions stay electrically neutral. Anions (NO₃⁻) migrate toward the anode compartment, where Zn²⁺ is being produced, and cations (K⁺) migrate toward the cathode compartment, where Cu²⁺ is being removed. Without the bridge, charge would build up and the current would stop. The zinc electrode loses mass as it dissolves, while copper metal plates onto the cathode and the blue color of Cu²⁺ fades.\n\n' +
      'Cell notation: Zn(s) | Zn²⁺(aq, 1 M) || Cu²⁺(aq, 1 M) | Cu(s). The anode is on the left and the cathode on the right; single lines mark phase boundaries, and the double line is the salt bridge.\n\n' +
      'Potential: E°cell = E°cathode − E°anode = 0.34 − (−0.76) = +1.10 V. A positive E°cell means the reaction is spontaneous (product-favored) as written.\n' +
      'Thermodynamics: ΔG° = −nFE° = −(2)(96 500 C/mol)(1.10 V) = −2.12 × 10⁵ J = −212 kJ/mol, negative because the reaction is spontaneous. E° and K: log K = nE°/0.0592 = 2(1.10)/0.0592 = 37.2, so K ≈ 10³⁷ and the reaction goes essentially to completion. Summary: E° > 0 ↔ ΔG° < 0 ↔ K > 1.\n\n' +
      'Nernst equation: E = E° − (0.0592/n) log Q at 25 °C. It corrects the potential for non-standard concentrations; here Q = [Zn²⁺]/[Cu²⁺]. As the cell runs, [Zn²⁺] rises and [Cu²⁺] falls, so Q increases and E drops. When Q reaches K, the system is at equilibrium: ΔG = 0 and Ecell = 0, and the battery is "dead". E° itself does not change; it is a constant for the reaction.\n\n' +
      'Electrolytic cell: an external power source forces a NON-spontaneous reaction to occur (ΔG > 0, E < 0), turning electrical energy into chemical energy. Examples are electroplating, recharging a battery, and the electrolysis of water or molten NaCl. Oxidation still happens at the anode and reduction at the cathode, but in an electrolytic cell the anode is the positive electrode and the cathode is negative, the reverse of a voltaic cell.',
    keyPoints: [
      'Anode = oxidation (Zn → Zn²⁺ + 2e⁻, negative electrode); cathode = reduction (Cu²⁺ + 2e⁻ → Cu, positive electrode)',
      'Electrons flow anode → cathode through the wire; in the salt bridge, anions move toward the anode and cations toward the cathode (no electrons in the bridge)',
      'E°cell = E°cathode − E°anode = +1.10 V; the Zn electrode dissolves and Cu plates out',
      'ΔG° = −nFE° (−212 kJ/mol) and log K = nE°/0.0592 (K ≈ 10³⁷); E° > 0 ↔ ΔG° < 0 ↔ K > 1',
      'Nernst: E = E° − (0.0592/n) log Q; at equilibrium Q = K and Ecell = 0',
      'An electrolytic cell uses outside energy to drive a non-spontaneous reaction (electrode signs reversed)'
    ],
    explanation: 'Built from the Ch 19 concept review: voltaic cells, standard potentials, the Nernst equation, electrochemistry and thermodynamics, and electrolysis. Its stated goals include “What is the difference between voltaic cells and electrolysis?” Exam 3 Q22, Q23 and Q26–Q28 test the same ideas.'
  },
  {
    section: III, chapter: C25, source: 'Ch 25 study guide', difficulty: 'M', type: 'essay',
    q: 'Explain how nuclear reactions differ from ordinary chemical reactions. Describe the five radioactive decay processes (alpha emission, beta emission, gamma emission, positron emission and electron capture): what is emitted or captured, and how the mass number and atomic number change in each. Explain how the neutron-to-proton ratio and the band (zone) of stability predict which decay an unstable nuclide will undergo, compare the penetrating power of α, β and γ radiation and what is needed to shield each, and explain what binding energy per nucleon tells you about nuclear stability, fission and fusion.',
    answer:
      'Nuclear vs. chemical reactions: chemical reactions involve only the valence electrons. Atoms are rearranged, but the elements do not change, and the energy changes are small (about 10²–10³ kJ/mol). Nuclear reactions change the nucleus itself (its protons and neutrons):\n' +
      '• one element can become another (transmutation);\n' +
      '• different isotopes of the same element can behave very differently;\n' +
      '• the energy changes are enormous (about 10⁸–10⁹ kJ/mol) because a measurable amount of mass is converted to energy (E = mc²);\n' +
      '• radioactive decay is first order, and its rate is unaffected by temperature, pressure or catalysts.\n' +
      'In a balanced nuclear equation, the mass numbers and the atomic numbers must each add up to the same total on both sides.\n\n' +
      'Decay processes (A = mass number, Z = atomic number):\n' +
      '• Alpha (α, ⁴₂He): A − 4, Z − 2. Example: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He.\n' +
      '• Beta (β, ⁰₋₁e, an electron ejected from the nucleus): a neutron becomes a proton; A unchanged, Z + 1. Example: ¹⁴₆C → ¹⁴₇N + ⁰₋₁e.\n' +
      '• Gamma (γ, ⁰₀γ): a high-energy photon released as an excited nucleus relaxes; A and Z unchanged; it usually accompanies other decays.\n' +
      '• Positron emission (⁰₊₁e): a proton becomes a neutron; A unchanged, Z − 1. Example: ¹¹₆C → ¹¹₅B + ⁰₊₁e.\n' +
      '• Electron capture (an inner-shell electron, ⁰₋₁e, is absorbed by the nucleus): a proton becomes a neutron; A unchanged, Z − 1. Example: ⁷₄Be + ⁰₋₁e → ⁷₃Li.\n\n' +
      'Stability: the strong force holds nucleons together over very short distances. Neutrons add to the strong force without adding proton–proton repulsion. Stable nuclei lie in a band of stability on a plot of neutrons vs. protons: n/p ≈ 1 for Z < 20, rising to about 1.25 near Z = 40–50 and about 1.5 near Z = 80. No nuclide with Z > 83 is stable, and even numbers of protons and neutrons are favored.\n' +
      'A nuclide ABOVE the band (too many neutrons) undergoes β emission to convert n → p. A nuclide BELOW the band (too few neutrons) undergoes positron emission or electron capture to convert p → n. Very heavy nuclides (Z > 83) undergo α emission. A sequence of such steps, called a decay series (e.g., U-238 → Pb-206), continues until a stable nuclide is reached.\n\n' +
      'Penetrating power: α particles are large and carry a +2 charge. They are the most ionizing but the least penetrating, and are stopped by a sheet of paper, clothing or skin; they are dangerous mainly if inhaled or swallowed. β particles penetrate farther and are stopped by a thin sheet of metal or about a centimeter of lead. γ rays are the most penetrating, and about 10 cm of lead or thick concrete is needed. Energy and penetration: γ > β > α.\n\n' +
      'Binding energy: a nucleus weighs less than its separate protons and neutrons. This mass defect (Δm) corresponds to the binding energy, Eb = Δm·c², which is the energy released when the nucleus forms (or needed to pull it apart). The binding energy per nucleon measures stability: the higher it is, the more stable the nucleus. It rises steeply for light nuclei, peaks near iron-56, and slowly decreases for heavy nuclei.\n' +
      'Fusion of very light nuclei (hydrogen isotopes → helium, as in the Sun) and fission of very heavy nuclei both move toward the more stable middle of the curve, so both release enormous amounts of energy. A fission example: ¹₀n + ²³⁵₉₂U → ¹⁴⁰₅₆Ba + ⁹³₃₆Kr + 3 ¹₀n. The released neutrons sustain a chain reaction once the critical mass is reached. Fusion releases more energy per gram than fission.',
    keyPoints: [
      'Nuclear reactions change the nucleus (new elements, huge energies from mass loss, first-order decay unaffected by T); chemical reactions only rearrange electrons',
      'α: A − 4, Z − 2; β (⁰₋₁e): Z + 1; γ: no change; positron (⁰₊₁e) and electron capture: Z − 1; mass and atomic numbers balance',
      'Band of stability: n/p ≈ 1 for Z < 20, rising to ~1.5; above the band → β; below → positron/electron capture; Z > 83 → α',
      'Penetration: α is stopped by paper, β by thin metal or ~1 cm of lead, γ needs thick lead or concrete',
      'Mass defect → binding energy Eb = Δm·c²; higher Eb per nucleon = more stable (peak near Fe-56)',
      'Fission of heavy nuclei and fusion of light nuclei both release energy (chain reaction, critical mass; fusion gives more per gram)'
    ],
    explanation: 'Built from the Ch 25 study guide, since Ch 25 has no past exam: nuclear vs. chemical reactions, the five decay processes, balancing nuclear equations, the n/p ratio and the zone of stability, penetrating power and shielding, mass defect and binding energy per nucleon, and fission and fusion. The examples and numbers match the Kotz Ch 25 lecture slides.'
  }
];

// Spread the correct answers across A–D (the source list was written with the
// key mostly in position B). Deterministic, so saved answers stay valid.
// Only 4-choice MCQs are touched, so the original 5-choice questions keep
// their printed order.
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
