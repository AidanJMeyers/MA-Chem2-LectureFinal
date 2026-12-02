import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic } from '../components/Visual.jsx';

/* ---------- small inline diagrams (light theme) ---------- */

/** ΔG vs T for the four ΔH/ΔS sign cases: ΔG = ΔH − TΔS is a straight line, intercept ΔH, slope −ΔS. */
function GibbsTempPlot({ maxWidth = 560 }) {
  return (
    <svg viewBox="0 0 560 300" style={{ maxWidth, width: '100%' }} role="img"
      aria-label="Plot of ΔG versus temperature for the four combinations of ΔH and ΔS signs">
      <rect x="55" y="20" width="325" height="130" fill="#fef2f2" />
      <rect x="55" y="150" width="325" height="130" fill="#ecfdf5" />
      <text x="62" y="34" fontSize="11" fill="#b91c1c">ΔG &gt; 0 → nonspontaneous</text>
      <text x="62" y="274" fontSize="11" fill="#047857">ΔG &lt; 0 → spontaneous</text>
      <line x1="55" y1="20" x2="55" y2="280" stroke="#334155" strokeWidth="1.5" />
      <line x1="55" y1="150" x2="382" y2="150" stroke="#334155" strokeWidth="1.5" />
      <text x="386" y="154" fontSize="12" fill="#334155">T (K) →</text>
      <text x="47" y="154" fontSize="11" textAnchor="end" fill="#334155">0</text>
      <text x="22" y="150" fontSize="12" fill="#334155" textAnchor="middle" transform="rotate(-90 22 150)">ΔG = ΔH − TΔS</text>
      <line x1="60" y1="185" x2="370" y2="265" stroke="#059669" strokeWidth="3" />
      <line x1="60" y1="115" x2="370" y2="35" stroke="#dc2626" strokeWidth="3" />
      <line x1="60" y1="95" x2="370" y2="245" stroke="#2563eb" strokeWidth="3" />
      <line x1="60" y1="205" x2="370" y2="105" stroke="#d97706" strokeWidth="3" />
      <circle cx="173.7" cy="150" r="5" fill="#2563eb" stroke="#fff" strokeWidth="1.5" />
      <circle cx="230.5" cy="150" r="5" fill="#d97706" stroke="#fff" strokeWidth="1.5" />
      <g fontSize="11" fill="#0f172a">
        <line x1="398" y1="46" x2="420" y2="46" stroke="#059669" strokeWidth="3" />
        <text x="426" y="44">ΔH −, ΔS +</text>
        <text x="426" y="58" fill="#047857">spontaneous at ALL T</text>
        <line x1="398" y1="96" x2="420" y2="96" stroke="#d97706" strokeWidth="3" />
        <text x="426" y="94">ΔH −, ΔS −</text>
        <text x="426" y="108" fill="#b45309">spontaneous at LOW T</text>
        <line x1="398" y1="146" x2="420" y2="146" stroke="#2563eb" strokeWidth="3" />
        <text x="426" y="144">ΔH +, ΔS +</text>
        <text x="426" y="158" fill="#1d4ed8">spontaneous at HIGH T</text>
        <line x1="398" y1="196" x2="420" y2="196" stroke="#dc2626" strokeWidth="3" />
        <text x="426" y="194">ΔH +, ΔS −</text>
        <text x="426" y="208" fill="#b91c1c">NEVER spontaneous</text>
        <circle cx="409" cy="240" r="5" fill="#64748b" />
        <text x="420" y="244">crossover: T = ΔH/ΔS</text>
        <text x="398" y="266" fontSize="10" fill="#475569">intercept = ΔH, slope = −ΔS</text>
      </g>
    </svg>
  );
}

/** G vs reaction progress: the reaction slides downhill toward the minimum (equilibrium). */
function FreeEnergyCurve({ maxWidth = 500 }) {
  return (
    <svg viewBox="0 0 500 290" style={{ maxWidth, width: '100%' }} role="img"
      aria-label="Free energy versus reaction progress with a minimum at equilibrium">
      <defs>
        <marker id="ch18-arrow-g" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#0f172a" />
        </marker>
      </defs>
      <line x1="50" y1="20" x2="50" y2="250" stroke="#334155" strokeWidth="1.5" />
      <line x1="50" y1="250" x2="455" y2="250" stroke="#334155" strokeWidth="1.5" />
      <text x="22" y="140" fontSize="12" textAnchor="middle" fill="#334155" transform="rotate(-90 22 140)">G (free energy)</text>
      <text x="60" y="267" fontSize="11" fill="#334155">pure reactants</text>
      <text x="440" y="267" fontSize="11" textAnchor="end" fill="#334155">pure products</text>
      <text x="250" y="284" fontSize="11" textAnchor="middle" fill="#64748b">reaction progress →</text>
      <line x1="60" y1="60" x2="445" y2="60" stroke="#94a3b8" strokeDasharray="4 4" />
      <line x1="300" y1="140" x2="445" y2="140" stroke="#94a3b8" strokeDasharray="4 4" />
      <text x="66" y="52" fontSize="11" fill="#475569">G° of pure reactants</text>
      <text x="438" y="132" fontSize="11" textAnchor="end" fill="#475569">G° of pure products</text>
      <line x1="452" y1="62" x2="452" y2="138" stroke="#7c3aed" strokeWidth="2" />
      <text x="458" y="96" fontSize="12" fill="#7c3aed">ΔG°</text>
      <text x="458" y="110" fontSize="10" fill="#7c3aed">(&lt; 0)</text>
      <path d="M60,60 C120,170 220,222 300,222 C360,222 405,190 430,140" fill="none" stroke="#0f172a" strokeWidth="3" />
      <line x1="300" y1="222" x2="300" y2="250" stroke="#059669" strokeDasharray="3 3" />
      <circle cx="300" cy="222" r="5" fill="#059669" />
      <text x="300" y="196" fontSize="11" textAnchor="middle" fill="#047857">equilibrium</text>
      <text x="300" y="209" fontSize="11" textAnchor="middle" fill="#047857">Q = K, ΔG = 0</text>
      <line x1="110" y1="109" x2="143" y2="142" stroke="#0f172a" strokeWidth="1.5" markerEnd="url(#ch18-arrow-g)" />
      <text x="150" y="104" fontSize="11" fill="#1d4ed8">Q &lt; K → ΔG &lt; 0</text>
      <text x="150" y="118" fontSize="11" fill="#1d4ed8">runs forward →</text>
      <line x1="428" y1="152" x2="404" y2="179" stroke="#0f172a" strokeWidth="1.5" markerEnd="url(#ch18-arrow-g)" />
      <text x="385" y="160" fontSize="11" textAnchor="end" fill="#b91c1c">Q &gt; K → ΔG &gt; 0</text>
      <text x="385" y="174" fontSize="11" textAnchor="end" fill="#b91c1c">← runs in reverse</text>
    </svg>
  );
}

/** Bar picture of the slide 38–40 example: ΔS°sys + ΔS°surr = ΔS°univ for 2H₂ + O₂ → 2H₂O(l). */
function UniverseBars({ maxWidth = 420 }) {
  return (
    <svg viewBox="0 0 420 260" style={{ maxWidth, width: '100%' }} role="img"
      aria-label="Bar chart: entropy change of system −327 J/K, surroundings +1917 J/K, universe +1590 J/K">
      <line x1="45" y1="170" x2="395" y2="170" stroke="#334155" strokeWidth="1.5" />
      <text x="40" y="174" fontSize="11" textAnchor="end" fill="#334155">0</text>
      <rect x="70" y="170" width="70" height="24" fill="#f59e0b" />
      <text x="105" y="210" fontSize="12" textAnchor="middle" fill="#b45309">−327 J/K</text>
      <rect x="180" y="30" width="70" height="140" fill="#3b82f6" />
      <text x="215" y="24" fontSize="12" textAnchor="middle" fill="#1d4ed8">+1917 J/K</text>
      <rect x="290" y="54" width="70" height="116" fill="#10b981" />
      <text x="325" y="48" fontSize="12" textAnchor="middle" fill="#047857">+1590 J/K</text>
      <text x="105" y="240" fontSize="12" textAnchor="middle" fill="#0f172a">ΔS°(system)</text>
      <text x="215" y="240" fontSize="12" textAnchor="middle" fill="#0f172a">ΔS°(surroundings)</text>
      <text x="325" y="240" fontSize="12" textAnchor="middle" fill="#0f172a">ΔS°(universe)</text>
      <text x="160" y="110" fontSize="16" textAnchor="middle" fill="#334155">+</text>
      <text x="270" y="110" fontSize="16" textAnchor="middle" fill="#334155">=</text>
    </svg>
  );
}

export default {
  id: 18,
  label: 'Ch 18',
  longLabel: 'Chapter 18',
  title: 'Entropy and Free Energy',
  subtitle: 'Principles of chemical reactivity: will a reaction go by itself, and how far?',
  objective:
    'Chapter 18 answers “will this reaction happen on its own?” using three quantities: enthalpy (ΔH, heat), entropy (ΔS, dispersal of energy and matter) and Gibbs free energy (ΔG = ΔH − TΔS), plus the laws of thermodynamics that connect them. The final asks you to predict the sign of ΔS, compute ΔS°, ΔH° and ΔG° from tables, decide spontaneity from the ΔH/ΔS signs and temperature (including T = ΔH/ΔS), find ΔS of the surroundings and universe, and link ΔG° to K (ΔG° = −RT ln K) and ΔG to Q.',
  blocks: [
    /* ------------------------------------------------------------------ */
    {
      id: 'spontaneity',
      title: 'Spontaneous processes: thermodynamics vs kinetics',
      subtitle: 'Spontaneous = happens on its own, without ongoing help. It does NOT mean fast.',
      images: [
        { src: 'ch18_entropy/18a_spontaneous_processes_slide005.png', alt: 'Lecture slide listing spontaneous processes: punctured tires, gas expansion and diffusion, ice melting, water evaporating, sodium in water, iron rusting', caption: 'Lecture slide 5 — everyday spontaneous processes; they all occur without any ongoing intervention.' },
        { src: 'ch18_entropy/18a_thermo_vs_kinetics_slide010.png', alt: 'Energy diagram with Reactants, Products, the hill labelled Kinetics and the start-to-end difference labelled Thermodynamics', caption: 'Lecture slide 10 — thermodynamics compares where you start and finish; kinetics is the height of the hill in between.' }
      ],
      content: (
        <>
          <p>
            Chemistry asks two completely separate questions about any reaction. <strong>Kinetics</strong> (Chapter 14) asks
            <em> how fast</em> it goes and by what mechanism. <strong>Thermodynamics</strong> (this chapter) asks <em>will it go by itself at
            all</em>, and how far it goes before it stops (equilibrium). Keep the two apart: thermodynamics never tells you the rate.
          </p>
          <p>
            Some vocabulary first. The <strong>system</strong> is the part you care about (the reacting chemicals). The
            <strong> surroundings</strong> are everything else (the beaker, the water bath, the room). System + surroundings = the
            <strong> universe</strong>.
          </p>
          <p>
            A <strong>spontaneous process</strong> is one that proceeds <em>without outside assistance</em> once it is started — no continuous
            push from us is needed (that exact wording is Exam 1 Q9). Chemists also call it <strong>product-favored</strong>. A
            <strong> nonspontaneous</strong> process only happens while something keeps feeding it energy, and the reverse of a spontaneous
            process is always nonspontaneous.
          </p>
          <Table
            headers={['Spontaneous (goes by itself)', 'The reverse — nonspontaneous']}
            rows={[
              ['Hot coffee cools to room temperature (heat flows hot → cold)', 'Coffee spontaneously heating itself up from the room'],
              ['Air rushes out of a punctured tire', 'Air rushing back in to re-inflate it'],
              ['A gas expands into an evacuated flask; two gases mix', 'The gas gathering itself back into one flask'],
              ['Ice melts above 0 °C; water evaporates (even though it is endothermic)', 'Water freezing at 25 °C'],
              ['Na(s) reacts violently with water; iron rusts in moist air', 'Rust turning back into shiny iron + O₂ on its own']
            ]}
          />
          <p>
            Every spontaneous change runs <strong>only in the direction that leads toward equilibrium</strong> and stops there; systems never
            move spontaneously farther from equilibrium (slide 4 — and statement 1 of question-bank Q1).
          </p>
          <Callout kind="warn" title="Trap 1: spontaneous ≠ fast">
            Diamond is thermodynamically favored to turn into graphite (ΔG° ≈ −2.9 kJ/mol), yet your diamond ring will not become pencil lead
            in your lifetime — the activation energy is enormous, so the rate is essentially zero. Paper is the opposite case: it needs a match
            to get over the hill, but once lit it burns quickly and completely (product-favored <em>and</em> kinetically favored). Slide 10
            shows it in one picture: the <em>difference</em> between reactant and product levels is thermodynamics; the <em>hill</em> is kinetics.
          </Callout>
          <Callout kind="danger" title="Trap 2: nonspontaneous ≠ impossible">
            “Not spontaneous” means it will not happen <em>by itself</em>. You can still force it with an outside energy source: electrolysis
            splits water into H₂ and O₂, charging a phone battery runs a cell reaction backwards, and photosynthesis is powered by sunlight.
            Exam 1 Q7 offers “cannot happen” as a distractor for ΔG &gt; 0 — the right answer is “is not spontaneous”.
          </Callout>
          <ExamTip>
            Exam 1 Q9 (T/F): “A spontaneous process is one that proceeds without outside assistance” — True. Exam 1 Q16: thermodynamics can
            give the temperature at which a reaction becomes spontaneous, the direction, the extent (through K) and ΔS — everything
            <strong> except the rate</strong>. Exam 1 Q7: ΔG &gt; 0 means “not spontaneous”, not “cannot happen”.
          </ExamTip>
          <Mnemonic title="Spontaneous ≠ fast" means="Thermodynamics says whether it WANTS to happen; kinetics says how long it takes. Diamond → graphite is favored but immeasurably slow.">
            Diamond → graphite is the longest edging session in the universe: it <em>wants</em> to finish (ΔG &lt; 0) but it has been
            stuck at the top of the activation-energy hill for a billion years. Wanting it ≠ getting there fast.
          </Mnemonic>
        </>
      )
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'first-law-enthalpy',
      title: 'First law, enthalpy, exothermic vs endothermic',
      subtitle: 'Energy is conserved; ΔH tells you which way heat flows — but not whether a reaction is spontaneous',
      images: [
        { src: 'ch18_entropy/18b_first_law_enthalpy_slide006.png', alt: 'Review slide: first law, state function, ΔU = q + w, ΔH heat at constant pressure, exothermic ΔH < 0, endothermic ΔH > 0', caption: 'Lecture slide 6 — the thermochemistry review this chapter builds on.' },
        { src: 'ch18_entropy/18b_enthalpy_not_enough_slide007.png', alt: 'Slide: Enthalpy alone does not predict spontaneity; equilibrium alone cannot determine spontaneity', caption: 'Lecture slide 7 — enthalpy alone does not predict spontaneity, so we need another factor (entropy).' }
      ],
      content: (
        <>
          <p>
            The <strong>first law of thermodynamics</strong> is the law of conservation of energy: energy can change form (heat, work, chemical
            energy) but cannot be created or destroyed, so the energy of the universe is constant. For a system, the change in internal energy
            is the heat it absorbs plus the work done on it:
          </p>
          <Eq label="first law">ΔU = q + w      (q &gt; 0: heat flows INTO the system;  w &gt; 0: work done ON the system)</Eq>
          <p>
            U, H, S and G are <strong>state functions</strong>: their change depends only on the starting and ending states, not on the path
            (like the change in altitude between the bottom and top of a mountain, whichever trail you take). Heat q and work w are
            <em> not</em> state functions. Because they are state functions we can add and subtract ΔH, ΔS and ΔG values like Hess’s law.
          </p>
          <p>
            <strong>Enthalpy change, ΔH</strong>, is the heat transferred at constant pressure (q_p = ΔH) — the heat a reaction gives off or
            soaks up in an open beaker.
          </p>
          <Table
            headers={['', 'Exothermic', 'Endothermic']}
            rows={[
              ['Sign of ΔH(system)', 'ΔH < 0 (negative)', 'ΔH > 0 (positive)'],
              ['Heat flows…', 'from system → surroundings', 'from surroundings → system'],
              ['What a thermometer in the solution does', 'temperature RISES (beaker feels warm)', 'temperature FALLS (beaker feels cold)'],
              ['ΔS of the surroundings (= −ΔH/T)', 'positive (surroundings get the heat)', 'negative (surroundings lose heat)'],
              ['Examples', 'combustion, freezing, condensation, deposition, H₂SO₄ diluted in water, hand warmers', 'melting, boiling, sublimation, NH₄NO₃ dissolving (cold pack), photosynthesis']
            ]}
          />
          <Callout kind="info" title="Why the temperature falls in an endothermic reaction (Exam 1 Q6)">
            The reacting chemicals pull the heat they need out of their surroundings — the water, the beaker, your hand. The thermometer is
            sitting in those surroundings, so it reads lower. Exothermic reactions dump heat into the surroundings, so the reading rises.
          </Callout>
          <p>
            Phase changes follow one pattern: going “up” (solid → liquid → gas) requires breaking attractions, so it absorbs heat; coming “down”
            releases it.
          </p>
          <Table
            headers={['Phase change', 'ΔH', 'ΔS']}
            rows={[
              ['Melting (fusion) s → l', '+ (endothermic)', '+'],
              ['Vaporization (boiling) l → g', '+ (endothermic)', '+'],
              ['Sublimation s → g', '+ (endothermic)', '+'],
              ['Freezing l → s', '− (exothermic)', '−'],
              ['Condensation g → l', '− (exothermic)', '−'],
              ['Deposition g → s', '− (exothermic)', '−']
            ]}
          />
          <p>
            You will need ΔH° of a reaction later to get ΔS°(surroundings) and ΔG°. From a table of standard enthalpies of formation
            (ΔfH° — the heat to make 1 mol of a compound from its elements in their standard states; <strong>ΔfH° of an element in its standard
            state = 0</strong>):
          </p>
          <Eq label="Hess’s law form">ΔH°rxn = Σ n·ΔfH°(products) − Σ m·ΔfH°(reactants)</Eq>
          <Worked
            title="Worked example — ΔH° for burning methane"
            given="CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l); ΔfH°: CH₄(g) −74.9, CO₂(g) −393.5, H₂O(l) −285.8 kJ/mol; O₂(g) 0 (element)"
            steps={[
              'Products: 1(−393.5) + 2(−285.8) = −393.5 − 571.6 = −965.1 kJ',
              'Reactants: 1(−74.9) + 2(0) = −74.9 kJ',
              'ΔH° = products − reactants = −965.1 − (−74.9) = −890.2 kJ',
              'Trap: subtracting a negative — the −74.9 becomes +74.9. Trap 2: forgetting the coefficient 2 on H₂O gives −604.4 kJ (wrong).'
            ]}
            answer="ΔH°rxn = −890.2 kJ (exothermic)"
          />
          <Callout kind="danger" title="Enthalpy alone does NOT predict spontaneity (slide 7)">
            If “exothermic = spontaneous” were true, ice could never melt at room temperature and water could never evaporate — both are
            endothermic yet clearly spontaneous. Ammonium nitrate dissolves spontaneously while making the solution ice-cold. So
            statement 2 of question-bank Q1 (“Exothermic reactions are always spontaneous”) is FALSE. The missing factor is <strong>entropy</strong>.
            (Slide 11 does add that “in general, enthalpy is more important than entropy” near room temperature — but it is not the whole story.)
          </Callout>
          <ExamTip>
            Exam 1 Q1 (which phase change is exothermic? → freezing), Q2 (energy is conserved → First law), Q3 (exothermic → ΔHsys negative,
            ΔSsurr positive), Q6 (endothermic → temperature falls). The study guide also says you must calculate ΔH°rxn from ΔfH° values
            (elements = 0).
          </ExamTip>
          <Mnemonic title="Up the ladder vs down the ladder" means="s → l → g: endothermic (ΔH +) and ΔS +. g → l → s (freezing, condensing, deposition): exothermic (ΔH −) and ΔS −.">
            Going UP the ladder (solid → liquid → gas) you have to <strong>suck</strong> heat in and you make a mess (ΔH +, ΔS +). Coming back
            DOWN you <strong>spit</strong> the heat back out and tidy up (ΔH −, ΔS −). Up = suck + mess. Down = spit + tidy. Freezing spits —
            so freezing is the exothermic one.
          </Mnemonic>
          <Mnemonic title="Endo vs exo — what the thermometer does" means="Endothermic: heat goes IN to the system, the surroundings cool (temperature falls). Exothermic: heat EXITS, surroundings warm up.">
            ENDO is a heat-leech — it sucks the warmth right out of your hand, so the beaker feels cold and the thermometer drops. EXO lets it
            out like a hot fart in a sleeping bag — everything around it warms up.
          </Mnemonic>
        </>
      )
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'entropy-microstates',
      title: 'What entropy is: dispersal, microstates, S = k ln W and ΔS = q_rev/T',
      subtitle: 'Entropy measures how spread out energy and matter are',
      images: [
        { src: 'ch18_entropy/18c_microstates_slide020.png', alt: 'Ten boxes showing the ways two energy packets can be distributed among four molecules — ten microstates', caption: 'Lecture slide 20 — each distinct way of spreading the energy is a microstate; here there are 10.' },
        { src: 'ch18_entropy/18c_phase_change_qrev_slide028.png', alt: 'Slide: for a phase change ΔS = q_rev/T; for water boiling ΔH = q = +40,700 J/mol; ΔS = 40,700/373.15 = +109 J/(mol·K)', caption: 'Lecture slide 28 — ΔS = q_rev/T worked for boiling water.' }
      ],
      content: (
        <>
          <p>
            <strong>Entropy (S)</strong> is the thermodynamic quantity that measures how dispersed (spread out) the energy and matter of a system
            are. The everyday shorthand is “disorder” or “randomness” — Exam 1 Q5 phrases the second law as “things tend to move toward a more
            disorderly state.” In every spontaneous process the energy of the final state is more dispersed than at the start (slide 12).
          </p>
          <p>
            To make that precise we need two words from the study guide:
          </p>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>A <strong>macrostate</strong> is what you can measure in the lab: the temperature, pressure, volume and phase of a sample.</li>
            <li>A <strong>microstate</strong> is one particular arrangement of every particle’s position and energy that is consistent with that
              macrostate. Slide 20: four molecules sharing two packets of energy can arrange them 10 different ways → 10 microstates.</li>
          </ul>
          <p>
            One macrostate corresponds to a huge number W of microstates. The more microstates available, the more ways the energy can be spread,
            and the higher the entropy. Boltzmann put this in one equation:
          </p>
          <Eq label="Boltzmann">S = k ln W      k = 1.381 × 10⁻²³ J/K,  W = number of microstates</Eq>
          <Eq label="change">ΔS = S_final − S_initial = k ln(W_final / W_initial)</Eq>
          <p className="text-sm">
            If W_final &gt; W_initial, ΔS &gt; 0; if W_final &lt; W_initial, ΔS &lt; 0. (Slide 19 has two typos: it prints “ΔS = S_final = S_initial”
            and “k ln W_final − k ln W_final”. The second term should be W_initial, and the first “=” is a minus sign.)
          </p>
          <Callout kind="tip" title="Gas expansion (slide 14): why more room = more entropy">
            Open the stopcock between a full flask and an empty one of the same size. Each molecule now has twice as many places to be, so
            the number of microstates goes up enormously (by 2ᴺ for N molecules). The gas spreads out spontaneously with no heat change at all
            (q = 0 for an ideal gas) — it is driven purely by entropy. For one mole doubling its volume, ΔS = k ln 2^(N_A) = R ln 2 = +5.76 J/K.
          </Callout>
          <p>
            The second, lab-measurable definition comes from heat. For a process carried out <strong>reversibly</strong> (infinitely slowly,
            always at equilibrium, so it can be run backwards — a broken coffee mug is the classic <em>irreversible</em> process):
          </p>
          <Eq label="master sheet">ΔS = q_rev / T      (T in kelvin; units J/K)</Eq>
          <p>
            Why divide by T? Adding heat to a cold, orderly system makes a big relative difference to how spread out the energy is; adding the same
            heat to a hot, already-chaotic system barely changes it — like sneezing in a silent library vs at a rock concert.
          </p>
          <p>
            A phase change at its normal transition temperature is a reversible process, so q_rev = ΔH of the transition:
          </p>
          <Eq>ΔS(phase change) = ΔH(transition) / T(transition)</Eq>
          <Worked
            title="Worked example 1 — boiling water (slide 28)"
            given="H₂O(l) → H₂O(g) at 100 °C; ΔH_vap = q = +40,700 J/mol"
            steps={[
              'Convert T: 100 °C + 273.15 = 373.15 K',
              'ΔS = q_rev / T = (+40,700 J/mol) / 373.15 K',
              '= +109.07 → +109 J/(mol·K); positive because liquid → gas spreads matter and energy out'
            ]}
            answer="ΔS_vap = +109 J/(mol·K)"
          />
          <Worked
            title="Worked example 2 — Exam 1 Q15"
            given="A reversible process has q = 88.06 kJ at 29.4 °C. Find ΔS."
            steps={[
              'q in joules: 88.06 kJ × 1000 = 88,060 J',
              'T in kelvin: 29.4 + 273.15 = 302.55 K',
              'ΔS = q_rev/T = 88,060 J / 302.55 K = 291.06 J/K → 291 J/K (choice B)',
              'Distractors: 0.291 J/K = left q in kJ (it is really 0.291 kJ/K); 3.00 J/K = 88.06 ÷ 29.4 (kJ and °C); 2590 J/K = 88.06 × 29.4 (multiplied instead of divided, and used °C); −0.291 = wrong sign (q > 0 means heat was absorbed, so ΔS > 0).'
            ]}
            answer="ΔS = +291 J/K"
          />
          <Callout kind="warn" title="Two unit traps in every ΔS calculation">
            (1) T must be in kelvin — never °C. (2) Entropy is reported in J/K, while heats are usually given in kJ: multiply kJ by 1000
            before dividing. A negative q (heat released, e.g. freezing or condensing) gives a negative ΔS.
          </Callout>
          <ExamTip>
            Exam 1 Q15 is exactly ΔS = q_rev/T with a °C temperature and a kJ heat — the four wrong answers are the four unit mistakes. Exam 1
            Q5 asks the second law in its “more disorderly” form. The study guide asks you to explain the difference between a macrostate and a
            microstate (a likely short-answer question).
          </ExamTip>
          <Mnemonic title="Kelvin or bust" means="Every thermodynamic formula (ΔS = q/T, ΔS_surr = −ΔH/T, ΔG = ΔH − TΔS, ΔG° = −RT ln K) needs T in kelvin: add 273.15.">
            Plugging °C into a thermo equation is unprotected sex: it feels fine in the moment and then you’re off by 273 and paying for it
            on the exam. Wrap it in +273.15 every single time.
          </Mnemonic>
          <Mnemonic title="S = k ln W" means="Entropy rises with the number of microstates W (ways of arranging particles and energy).">
            W is the number of <strong>W</strong>ays to get it on. More positions, more partners, more ways to spread the energy around = more
            microstates = more entropy. A perfect crystal at 0 K has exactly one boring position: W = 1, ln 1 = 0, S = 0.
          </Mnemonic>
        </>
      )
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'predicting-ds',
      title: 'Predicting the sign of ΔS without a table',
      subtitle: 'Phase, moles of gas, dissolving, temperature and molecular complexity',
      images: [
        { src: 'ch18_entropy/18d_entropy_factors_slide024.png', alt: 'Summary slide: entropy increases with increase in temperature, microstates, moles, change of state S to L to g, molecular complexity', caption: 'Lecture slide 24 — the instructor’s summary of what increases entropy.' },
        { src: 'ch18_entropy/18d_entropy_vs_temperature_slide029.png', alt: 'Graph of standard entropy versus temperature for water: slow rise with temperature, big vertical jumps at melting and evaporation', caption: 'Lecture slide 29 — S rises slowly with T and jumps at each phase change (the boiling jump is biggest).' }
      ],
      content: (
        <>
          <p>
            Many exam questions only want the <em>sign</em> of ΔS for the system. You can get it by asking: after the change, are there more
            ways to arrange the particles and their energy? Work through these rules in order — the first ones are the strongest.
          </p>
          <Table
            headers={['Rule (slide 24 summary)', 'Direction', 'Why / example']}
            rows={[
              ['1. Phase: S(solid) < S(liquid) < S(gas)', 's → l → g: ΔS > 0', 'Gas molecules move freely through a huge volume. H₂O: S°(l) = 69.95, S°(g) = 188.8 J/K·mol (slide 16). Vaporization of ANY substance has ΔS > 0 (Exam 1 S5, Q11).'],
              ['2. Moles of gas: compare gas moles on each side', 'more gas moles in products → ΔS > 0', '2SO₂(g) + O₂(g) → 2SO₃(g): 3 → 2 mol gas, ΔS < 0 (Exam 1 Q13 gives −187.9 J/K). Gas changes beat everything else.'],
              ['3. Dissolving a solid or liquid', 'usually ΔS > 0', 'Solute particles spread through the solvent (slide 21, the dye spreading through water). Exam 1 Q8: “a solution is formed from a solid salt.”'],
              ['4. Raising the temperature', 'ΔS > 0', 'Faster, more energetic molecules occupy more energy levels. Heptane gas at 1500 K has S° = 921 J/K·mol (slide 22).'],
              ['5. Molecular complexity (more atoms, heavier)', 'bigger molecule → larger S°', 'CH₄ 186.3 < C₂H₆ 229.2 < C₃H₈ 270.3 J/K·mol (slide 23): more atoms = more ways to vibrate and rotate.'],
              ['6. More particles / bigger volume / ring opening', 'ΔS > 0', 'Decomposition (one molecule → several), a gas expanding, a ring opening so the chain can rotate freely.']
            ]}
          />
          <Callout kind="tip" title="The fast algorithm">
            1) Count moles of gas on each side — if they differ, that decides the sign. 2) If gas moles are equal (or there is no gas), look for
            phase changes toward liquid/solution, then total number of particles. 3) Only then think about complexity.
          </Callout>
          <Table
            headers={['Process (question-bank Q5 options)', 'Gas moles', 'Sign of ΔS(sys)']}
            rows={[
              ['2NH₃(g) → N₂(g) + 3H₂(g)', '2 → 4', '+'],
              ['2C(s) + O₂(g) → 2CO(g)', '1 → 2', '+'],
              ['CaCO₃(s) → CaO(s) + CO₂(g)', '0 → 1', '+'],
              ['2NO₂(g) → N₂O₄(g)', '2 → 1', '− (the only decrease — the answer)'],
              ['NaOH(s) → Na⁺(aq) + OH⁻(aq)', 'none; solid → dissolved ions', '+']
            ]}
          />
          <Worked
            title="Worked example — Exam 1 Q14: rank by increasing ΔrS°"
            given="(1) H₂(g) + F₂(g) → 2HF(g)   (2) NH₄NO₃(s) → N₂O(g) + 2H₂O(l)   (3) (NH₄)₂Cr₂O₇(s) → Cr₂O₃(s) + 4H₂O(l) + N₂(g)"
            steps={[
              'Reaction 1: 2 mol gas → 2 mol gas. No change in gas moles, so ΔS is small (≈ +14 J/K from tables).',
              'Reaction 2: one solid → 1 mol gas + 2 mol liquid. Creating a gas from a solid makes ΔS large and positive (≈ +209 J/K).',
              'Reaction 3: one solid formula unit → 6 product particles (1 solid, 4 liquid, 1 gas). Also 1 mol gas created, plus even more particles → largest ΔS.',
              'Increasing order: 1 < 2 < 3 (choice A).'
            ]}
            answer="1 < 2 < 3"
          />
          <Callout kind="warn" title="Traps">
            “Positive ΔS” does <em>not</em> mean exothermic, spontaneous, or that heat leaves the system — it only means the system became more
            dispersed (question-bank Q4). And a substance’s entropy goes <em>down</em> when a liquid freezes and <em>up</em> when T rises — two of
            the false statements in question-bank Q3.
          </Callout>
          <ExamTip>
            Exam 1 Q8 (all three listed processes increase S → “All answers”), Q11 (H₂O(l) → H₂O(g): positive), Q14 (ranking, above), and
            supplement S5 (vaporization of any substance: ΔS &gt; 0). Question bank Q3, Q4 and Q5 are pure sign-prediction questions.
          </ExamTip>
          <Mnemonic title="Count the farts (gas moles rule)" means="More moles of gas on the product side → ΔS > 0; fewer moles of gas → ΔS < 0. Gas changes dominate the sign.">
            Count the farts. More moles of gas in the products = more stink spread around the room = ΔS &gt; 0. Fewer gas moles = somebody
            sucked the fart back up = ΔS &lt; 0. A fart beats a solid or liquid every time.
          </Mnemonic>
          <Mnemonic title="Strip down for entropy" means="S(solid) < S(liquid) < S(gas); heating, dissolving and bigger molecules all increase S.">
            Solid → Liquid → Gas = Suited up → Loosened tie → Gloriously naked and running around the room. Every layer you strip off, entropy
            goes up. Turning up the heat (T) or adding more bodies (bigger molecules, more particles) makes the orgy even messier.
          </Mnemonic>
        </>
      )
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'standard-entropy',
      title: 'Third law, standard molar entropies and ΔS°rxn',
      subtitle: 'S = 0 for a perfect crystal at 0 K, so every substance has a positive absolute S°',
      images: [
        { src: 'ch18_entropy/18e_third_law_slide026.png', alt: 'Slide: third law defined by Ludwig Boltzmann — perfect crystal at 0 K has zero entropy; all substances have positive entropy above 0 K', caption: 'Lecture slide 26 — the third law and why every S° is positive.' },
        { src: 'ch18_entropy/18e_delta_s_rxn_water_slide033.png', alt: 'Worked problem: ΔrS° for 2H2(g) + O2(g) → 2H2O(l) = 2(69.95) − (2(130.7) + 205.1) = −326.6 J/K', caption: 'Lecture slide 33 — ΔrS° from standard molar entropies for forming liquid water.' }
      ],
      content: (
        <>
          <p>
            The <strong>third law of thermodynamics</strong> (credited on the slide and in the question bank to Ludwig Boltzmann): the entropy of a
            pure, perfect crystal at 0 K is zero. At absolute zero a perfect crystal has exactly one possible arrangement — W = 1 and
            S = k ln 1 = 0. “There is no disorder in a perfect crystal at 0 K.”
          </p>
          <p>
            That gives entropy a true zero point, so unlike enthalpy we can measure <em>absolute</em> entropies. Warming a substance from 0 K
            always requires adding heat, and every bit of heat adds q/T of entropy — so <strong>every substance above 0 K has a positive
            entropy</strong> (statement 3 of question-bank Q3 — the only true one).
          </p>
          <p>
            The <strong>standard molar entropy, S°</strong>, is the entropy gained by taking 1 mol of a substance from a perfect crystal at 0 K to
            its standard state (1 bar for gases, 1 m for solutes) at the stated temperature, usually 298 K. Units: J/(K·mol).
          </p>
          <Table
            headers={['Substance', 'S° (J/K·mol)', 'Substance', 'S° (J/K·mol)']}
            rows={[
              ['C(graphite)', '5.6', 'CH₄(g)', '186.3'],
              ['C(diamond)', '2.377', 'C₂H₆(g)', '229.2'],
              ['H₂(g)', '130.7', 'C₃H₈(g)', '270.3'],
              ['O₂(g)', '205.1', 'CO₂(g)', '213.7'],
              ['N₂(g)', '191.6', 'H₂O(g)', '188.84'],
              ['F₂(g)', '202.8', 'H₂O(l)', '69.95'],
              ['Br₂(l)', '152.2', 'NaCl(s)', '72.11'],
              ['I₂(s)', '116.1', 'CaCO₃(s)', '91.7']
            ]}
          />
          <p className="text-xs text-slate-500">Values from the Kotz table on lecture slide 27.</p>
          <Callout kind="danger" title="Elements do NOT have S° = 0">
            ΔfH° and ΔfG° of an element in its standard state are zero by definition, but S° is an absolute value and is never zero above 0 K.
            O₂(g) has S° = 205.1 J/K·mol and you must include it in every ΔS° calculation.
          </Callout>
          <p>
            Because S is a state function, the standard entropy change of a reaction is products minus reactants, each multiplied by its
            coefficient — the same pattern as ΔH°:
          </p>
          <Eq label="master sheet">ΔS°rxn = Σ n·S°(products) − Σ m·S°(reactants)</Eq>
          <Worked
            title="Worked example 1 — forming liquid water (slides 33–34)"
            given="2H₂(g) + O₂(g) → 2H₂O(l); S°: H₂ 130.7, O₂ 205.1, H₂O(l) 69.95 J/K·mol"
            steps={[
              'Products: 2 × 69.95 = 139.9 J/K',
              'Reactants: 2 × 130.7 + 1 × 205.1 = 261.4 + 205.1 = 466.5 J/K',
              'ΔS° = 139.9 − 466.5 = −326.6 J/K (slide 34 rounds slightly differently: −326.9)',
              'Sanity check: 3 mol gas → 0 mol gas (liquid), so ΔS must be strongly negative. ✓'
            ]}
            answer="ΔrS° = −326.6 J/K"
          />
          <Worked
            title="Worked example 2 — Exam 1 Q13"
            given="2SO₂(g) + O₂(g) → 2SO₃(g); S°: SO₂ 248.2, O₂ 205.1, SO₃ 256.8 J/K·mol"
            steps={[
              'Products: 2 × 256.8 = 513.6 J/K',
              'Reactants: 2 × 248.2 + 205.1 = 496.4 + 205.1 = 701.5 J/K',
              'ΔS° = 513.6 − 701.5 = −187.9 J/K·mol-rxn (choice C)',
              'Check: 3 mol gas → 2 mol gas, negative ✓. −196.5 comes from forgetting the 2 on SO₃/SO₂ (256.8 − 248.2 − 205.1); +187.9 is reactants − products.'
            ]}
            answer="ΔS° = −187.9 J/K·mol-rxn"
          />
          <Worked
            title="Worked example 3 — working backwards (question-bank Q6)"
            given="S(s) + 3F₂(g) → SF₆(g), ΔS° = −348.7 J/K·mol; S°[S(s)] = 32.1, S°[F₂(g)] = 202.8. Find S°[SF₆(g)]."
            steps={[
              '−348.7 = S°(SF₆) − [32.1 + 3(202.8)]',
              '−348.7 = S°(SF₆) − 640.5',
              'S°(SF₆) = 640.5 − 348.7 = +291.8 J/K·mol (choice B) — positive, as every S° must be'
            ]}
            answer="S°(SF₆) = +291.8 J/K·mol"
          />
          <ExamTip>
            Exam 1 Q13 gives you the formula image and three S° values — it is a 3-point gift if you remember the coefficients. Question-bank
            Q2 tests the third-law definition (“no disorder in a perfect crystal at 0 K”), Q3 tests “all substances have positive entropy above
            0 K”, and Q6 runs the formula backwards. The study guide lists the third law and ΔS°rxn from S° values explicitly.
          </ExamTip>
          <Mnemonic title="Elements are virgins — but not entropy virgins" means="ΔfH° = 0 and ΔfG° = 0 for elements in their standard states, but S° is NEVER zero above 0 K (only a perfect crystal at 0 K has S = 0).">
            Elements in their standard state are formation virgins: ΔfH° = 0, ΔfG° = 0 — nobody has made them from anything. But they have all
            been <em>around</em>: S° is never zero. O₂ is out there with 205 J/K·mol of mess. The only true zero-entropy saint is a perfect crystal
            frozen at 0 K — colder than your ex.
          </Mnemonic>
        </>
      )
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'second-law',
      title: 'Second law: ΔS of the surroundings and of the universe',
      subtitle: 'ΔS°univ = ΔS°sys + ΔS°surr, with ΔS°surr = −ΔH°sys/T',
      images: [
        { src: 'ch18_entropy/18f_delta_s_surroundings_slide036.png', alt: 'Derivation: q_system = −q_surroundings; at constant pressure q_system = ΔrH°; therefore ΔS°surroundings = −ΔrH°system/T', caption: 'Lecture slide 36 — where ΔS°surr = −ΔrH°sys/T comes from.' },
        { src: 'ch18_entropy/18f_delta_s_universe_slide040.png', alt: 'Slide: ΔS°universe = −327 J/K + 1917 J/K = 1590 J/K; spontaneous due to the entropy change in the surroundings, not the system', caption: 'Lecture slide 40 — water formation is spontaneous because of the surroundings, NOT the system.' }
      ],
      content: (
        <>
          <p>
            The <strong>second law of thermodynamics</strong>: in any spontaneous process the total entropy of the universe increases. The system’s
            entropy alone can go either way — what matters is the system <em>plus</em> its surroundings.
          </p>
          <Eq label="master sheet">ΔS°(universe) = ΔS°(system) + ΔS°(surroundings)</Eq>
          <Table
            headers={['ΔS(universe)', 'Meaning']}
            rows={[
              ['> 0', 'Spontaneous in the direction written'],
              ['= 0', 'At equilibrium (no net change either way)'],
              ['< 0', 'Nonspontaneous as written — the REVERSE process is spontaneous']
            ]}
          />
          <p>
            <strong>Entropy of the surroundings.</strong> The surroundings are a huge heat bath at constant temperature. Whatever heat the system
            releases, the surroundings absorb (q_surr = −q_sys), and at constant pressure q_sys = ΔH_sys. Putting that into ΔS = q/T:
          </p>
          <Eq label="master sheet">ΔS°(surroundings) = −ΔH°(system) / T</Eq>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Exothermic (ΔH_sys &lt; 0) → ΔS_surr &gt; 0: the released heat stirs up the surroundings (Exam 1 Q3).</li>
            <li>Endothermic (ΔH_sys &gt; 0) → ΔS_surr &lt; 0: the surroundings give up heat and calm down.</li>
            <li>The same heat makes a bigger entropy change in cold surroundings (small T) than in hot ones.</li>
          </ul>
          <Worked
            title="Worked example 1 — slides 37–40: is 2H₂(g) + O₂(g) → 2H₂O(l) spontaneous at 298 K?"
            given="ΔS°sys = −326.6 J/K (previous block); ΔfH°[H₂O(l)] = −285.83 kJ/mol"
            steps={[
              'Step 1 (system): ΔS°sys = −326.6 J/K ≈ −327 J/K',
              'Step 2 (ΔH°): ΔrH° = 2(−285.83) − 0 = −571.7 kJ → in joules: −571,700 J',
              'ΔS°surr = −ΔH°/T = −(−571,700 J) / 298.15 K = +1917 J/K',
              'Step 3 (universe): ΔS°univ = −327 + 1917 = +1590 J/K',
              'ΔS°univ > 0, so the reaction is spontaneous — and it is spontaneous because of the huge positive ΔS of the surroundings, not the system (the system’s entropy actually drops).'
            ]}
            answer="ΔS°univ = +1590 J/K → spontaneous"
          />
          <Figure caption="Slides 38–40 in one picture: the system loses a little entropy, the surroundings gain a lot, the universe wins.">
            <UniverseBars />
          </Figure>
          <Worked
            title="Worked example 2 — ammonia synthesis at two temperatures"
            given="N₂(g) + 3H₂(g) → 2NH₃(g): ΔH° = −92.22 kJ, ΔS°sys = −198.75 J/K"
            steps={[
              'At 298.15 K: ΔS°surr = −(−92,220 J)/298.15 K = +309.3 J/K; ΔS°univ = −198.75 + 309.3 = +110.6 J/K → spontaneous',
              'At 500 K: ΔS°surr = +92,220/500 = +184.4 J/K; ΔS°univ = −198.75 + 184.4 = −14.3 J/K → NOT spontaneous',
              'Same reaction, opposite answer: raising T shrinks the surroundings term (−ΔH/T), so the negative ΔS_sys wins. This is the “ΔH −, ΔS −: spontaneous only at low T” case.'
            ]}
            answer="+110.6 J/K at 298 K (spontaneous); −14.3 J/K at 500 K (not)"
          />
          <Callout kind="info" title="Do living things break the second law? (Exam 1 supplement S1)">
            No. Building ordered cells and proteins lowers the entropy of the organism (ΔS_sys &lt; 0), but it is paid for by metabolizing
            ordered food molecules into many small, disordered CO₂ and H₂O molecules and releasing heat to the surroundings (ΔS_surr ≫ 0). The
            total ΔS_univ = ΔS_sys + ΔS_surr is still positive. Organisms are open systems; the second law applies to the universe, not to an
            open part of it.
          </Callout>
          <Callout kind="warn" title="Traps">
            ΔH is in kJ but ΔS is in J/K — convert ΔH to J before dividing by T. T in kelvin. And keep the minus sign in −ΔH/T: an exothermic
            reaction gives a <em>positive</em> ΔS_surr.
          </Callout>
          <ExamTip>
            Exam 1 Q3: “An exothermic reaction … has a negative ΔHsys and a positive ΔSsurr.” Exam 1 Q5: the second law. Exam 1 S1 (essay): state
            the three laws and argue whether humans violate the second law. Study guide: “Be able to calculate ΔSuniv … T is in Kelvin!” and
            “know the signs of ΔSuniv for spontaneous, non-spontaneous, or at equilibrium.”
          </ExamTip>
          <Mnemonic title="ΔS_surr = −ΔH/T: the splatter rule" means="Exothermic (ΔH < 0) → ΔS_surr > 0; endothermic → ΔS_surr < 0; the effect is bigger at low T.">
            When the system blows its load of heat (exothermic, ΔH negative), the surroundings get splattered and their entropy goes UP —
            that’s the minus sign in −ΔH/T. It makes a bigger mess in a cold room (small T) than a hot one.
          </Mnemonic>
          <Mnemonic title="Total mess always goes up (second law)" means="ΔS_univ = ΔS_sys + ΔS_surr > 0 for any spontaneous process; = 0 at equilibrium; < 0 means nonspontaneous.">
            After any spontaneous hookup the TOTAL mess — you plus the sheets plus the room — is bigger: ΔS_univ &gt; 0. You can tidy yourself up
            (ΔS_sys &lt; 0) only by trashing the room even harder (ΔS_surr bigger and positive). Zero net mess = equilibrium; negative = it
            isn’t happening.
          </Mnemonic>
        </>
      )
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'gibbs',
      title: 'Gibbs free energy: ΔG = ΔH − TΔS',
      subtitle: 'One number that combines enthalpy and entropy; ΔG < 0 means spontaneous',
      images: [
        { src: 'ch18_entropy/18g_h_and_s_combined_slide043.png', alt: 'Slide deriving ΔG = ΔHsystem − TΔSsystem from ΔStotal = ΔSsystem − ΔHsystem/T multiplied by −T', caption: 'Lecture slide 43 — multiply ΔS_total by −T and you get ΔG.' },
        { src: 'ch18_entropy/18g_ch4_delta_g_slide055.png', alt: 'Worked slide for C(graphite) + 2H2 → CH4: ΔrH° = −74.9 kJ, ΔrS° = −80.7 J/K (overwritten in red as −131.1), ΔrG° = −50.9 kJ (overwritten in red as −35.9)', caption: 'Lecture slide 55 — ΔG° for forming methane. The black values (−80.7 J/K, −50.9 kJ) are correct; the red overwrites come from a typo (see below).' }
      ],
      content: (
        <>
          <p>
            Calculating ΔS_univ needs two pieces (system and surroundings). J. Willard Gibbs combined them into one property of the system alone.
            <strong> Gibbs free energy</strong> is defined as G = H − TS. At constant temperature and pressure:
          </p>
          <Eq label="master sheet">ΔG = ΔH − TΔS      (ΔG° = ΔH° − TΔS° at standard conditions)</Eq>
          <p>Where it comes from (slide 43) — this is worth knowing for an essay:</p>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>ΔS_univ = ΔS_sys + ΔS_surr = ΔS_sys − ΔH_sys/T</li>
            <li>Multiply every term by −T: −TΔS_univ = ΔH_sys − TΔS_sys</li>
            <li>Define the right-hand side as ΔG: <strong>ΔG = −TΔS_univ</strong></li>
            <li>Since T is always positive, ΔS_univ &gt; 0 (spontaneous) ⇔ ΔG &lt; 0. The minus sign flips the inequality.</li>
          </ul>
          <Table
            headers={['Sign of ΔG (constant T, P)', 'Meaning']}
            rows={[
              ['ΔG < 0', 'Spontaneous (product-favored) in the direction written'],
              ['ΔG = 0', 'At equilibrium'],
              ['ΔG > 0', 'Nonspontaneous as written (the reverse is spontaneous); can still be driven by outside energy']
            ]}
          />
          <p>
            Physically, −ΔG is the <strong>maximum useful work</strong> (non-PV work — e.g. electrical work) you can get from the reaction. It is
            the energy “free” to do something after paying the entropy tax TΔS.
          </p>
          <Worked
            title="Worked example 1 — question-bank Q11: CS₂(g) + 3Cl₂(g) → S₂Cl₂(g) + CCl₄(g) at 25.0 °C"
            given="ΔrH° = −231.1 kJ/mol-rxn; ΔrS° = −287.6 J/K·mol-rxn"
            steps={[
              'T = 25.0 + 273.15 = 298.15 K',
              'Convert ΔS to kJ: −287.6 J/K = −0.2876 kJ/K',
              'TΔS = 298.15 K × (−0.2876 kJ/K) = −85.75 kJ',
              'ΔG° = ΔH° − TΔS° = −231.1 − (−85.75) = −145.3 kJ/mol-rxn (choice C)',
              'Trap answers: −518.7 = −231.1 − 287.6 (didn’t multiply by T, mixed units); −316.9 = added TΔS instead of subtracting.'
            ]}
            answer="ΔrG° = −145.3 kJ/mol-rxn (spontaneous)"
          />
          <Worked
            title="Worked example 2 — slides 53–55: C(graphite) + 2H₂(g) → CH₄(g) at 298 K"
            given="ΔfH°(CH₄) = −74.9 kJ/mol; S°: C(graphite) 5.6, H₂(g) 130.7, CH₄(g) 186.3 J/K·mol"
            steps={[
              'ΔrH° = −74.9 − (0 + 0) = −74.9 kJ (elements = 0)',
              'ΔrS° = 186.3 − (5.6 + 2 × 130.7) = 186.3 − 267.0 = −80.7 J/K',
              'ΔrG° = −74.9 kJ − (298 K)(−0.0807 kJ/K) = −74.9 + 24.0 = −50.9 kJ',
              'Negative → spontaneous and product-favored at 298 K (slide 55).'
            ]}
            answer="ΔrG° = −50.9 kJ/mol"
          />
          <Callout kind="danger" title="Slide 53–55 typo: which numbers are right?">
            The table on slides 53–54 prints S°(graphite) as “+56” — it is 5.6 J/K·mol (slide 27’s own table). Someone then overwrote the
            correct answers in red: −131.1 J/K and −35.9 kJ are what you get with the typo (186.3 − (56 + 261.4) = −131.1). The original black
            values, <strong>ΔrS° = −80.7 J/K and ΔrG° = −50.9 kJ</strong>, are correct — and they agree with ΔfG°(CH₄) = −50.8 kJ/mol in the table
            on slide 57, which is exactly this reaction.
          </Callout>
          <Callout kind="warn" title="The J vs kJ trap (the #1 lost point in this chapter)">
            ΔH is tabulated in kJ, ΔS in J/K. Before you multiply by T, divide ΔS by 1000 (or multiply ΔH by 1000). Example: ΔH = −45.0 kJ,
            ΔS = −120. J/K, T = 298 K. Correct: −45.0 − 298(−0.120) = −9.2 kJ (spontaneous). Mixed units: −45.0 + 298 × 120 = +35,700 “kJ”
            (nonsense, and the wrong conclusion).
          </Callout>
          <Callout kind="info" title="Two ways to judge “enthalpy-driven” vs “entropy-driven”">
            Slide 11: “in general, enthalpy is more important than entropy.” Near room temperature TΔS is usually tens of kJ (298 K × 0.1 kJ/K ≈
            30 kJ) while ΔH is often hundreds of kJ. But TΔS grows with T, so at high temperature entropy can win — that is the whole next block.
          </Callout>
          <Worked
            title="Worked example 3 — question-bank Q8: diluting concentrated H₂SO₄"
            steps={[
              'The solution heats up rapidly → heat is released → ΔH < 0',
              'Pure acid and pure water mix into one solution → more dispersed → ΔS > 0',
              'ΔG = ΔH − TΔS = (negative) − T(positive) = negative at every T → ΔG < 0',
              'It happens by itself (spontaneous) — choice A: ΔrH < 0, ΔrS > 0, ΔrG < 0.'
            ]}
            answer="ΔH < 0, ΔS > 0, ΔG < 0"
          />
          <ExamTip>
            Exam 1 supplement S3: “The Gibbs Free Energy of a spontaneous reaction is ____ (negative). The Gibbs’ Free Energy equation is: ΔG =
            ΔH − TΔS.” Exam 1 Q7: ΔG &gt; 0 → not spontaneous. Exam 1 S2 (T/F): “Two variables rule in the universe — enthalpy ΔH and entropy
            ΔS” → True (ΔG balances them). Question-bank Q8 and Q11; study guide: “calculate ΔG° given ΔH°, ΔS° and T — remember T is in Kelvin!”
          </ExamTip>
          <Mnemonic title="G = H − TS" means="Gibbs free energy = enthalpy minus temperature × entropy: ΔG = ΔH − TΔS.">
            <strong>G</strong>et <strong>H</strong>orny minus <strong>T</strong>he <strong>S</strong>hame: G = H − TS. The order matters: H first,
            then subtract T times S. (TΔS − ΔH and ΔH + TΔS are the wrong choices on Exam 1 S3.)
          </Mnemonic>
          <Mnemonic title="ΔG < 0 = it goes" means="ΔG < 0: spontaneous; ΔG = 0: equilibrium; ΔG > 0: not spontaneous (needs outside energy, but not impossible).">
            Negative ΔG: it gets off all by itself — spontaneous. Positive ΔG: it needs a hand (outside work) to get there — not spontaneous,
            but not impossible either. ΔG = 0: everybody’s spent, nothing net is happening — equilibrium.
          </Mnemonic>
          <Mnemonic title="J vs kJ" means="ΔS is in J/K, ΔH in kJ: divide ΔS by 1000 before computing TΔS (and use R = 8.314 J, not kJ).">
            Mixing J and kJ is putting the condom on in the dark: get the units on wrong and you are 1000× screwed. ΔS comes in J/K —
            divide by 1000 before it touches ΔH.
          </Mnemonic>
        </>
      )
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'four-cases',
      title: 'The four ΔH/ΔS sign combinations and the crossover temperature',
      subtitle: 'When the signs agree, temperature decides; set ΔG = 0 to find T = ΔH/ΔS',
      images: [
        { src: 'ch18_entropy/18h_table_18_1_slide041.png', alt: 'Kotz Table 18.1: four reaction types by sign of ΔH° and ΔS° and whether each is spontaneous at all, low, high or no temperatures', caption: 'Lecture slide 41 — Table 18.1, the four sign combinations.' },
        { src: 'ch18_entropy/18h_crossover_temperature_slide066.png', alt: 'Worked slide: 2Fe2O3(s) + 3C(s) → 4Fe(s) + 3CO2(g), ΔrH° = +467.9 kJ, ΔrS° = +560.3 J/K, T = ΔrH°/ΔrS°', caption: 'Lecture slide 66 — the temperature at which reducing iron ore with carbon becomes spontaneous.' }
      ],
      content: (
        <>
          <p>
            Look at ΔG = ΔH − TΔS as a straight line in T: the intercept (T = 0) is ΔH and the slope is −ΔS. The signs of ΔH and ΔS put every
            reaction into one of four boxes:
          </p>
          <Table
            headers={['ΔH', 'ΔS', 'ΔG = ΔH − TΔS', 'Spontaneous?', 'Example']}
            rows={[
              ['− (exo)', '+', '(−) − T(+) = always −', 'At ALL temperatures (product-favored)', 'K + H₂O (slide 61); diluting H₂SO₄; 2H₂O₂ → 2H₂O + O₂'],
              ['− (exo)', '−', '(−) − T(−): − at low T, + at high T', 'Only at LOW T (below T = ΔH/ΔS)', 'Water freezing (below 0 °C); N₂ + 3H₂ → 2NH₃ (below ≈ 464 K)'],
              ['+ (endo)', '+', '(+) − T(+): + at low T, − at high T', 'Only at HIGH T (above T = ΔH/ΔS)', 'Ice melting (above 0 °C); CaCO₃ → CaO + CO₂; 2Fe₂O₃ + 3C → 4Fe + 3CO₂ (above ≈ 835 K)'],
              ['+ (endo)', '−', '(+) − T(−) = always +', 'NEVER (reactant-favored at all T)', '3O₂(g) → 2O₃(g): ΔH = +285 kJ, ΔS = −137 J/K']
            ]}
          />
          <Figure caption="ΔG vs T for the four cases. Lines that start above zero and slope down (ΔH +, ΔS +) become spontaneous when hot; lines that start below and slope up (ΔH −, ΔS −) stop being spontaneous when hot.">
            <GibbsTempPlot />
          </Figure>
          <p>
            <strong>Crossover temperature.</strong> In the two “temperature-dependent” cases, ΔG changes sign at the temperature where ΔG = 0
            (the reaction is at equilibrium under standard conditions):
          </p>
          <Eq>0 = ΔH° − TΔS°   ⟹   T = ΔH° / ΔS°   (ΔS° in kJ/K, or ΔH° in J)</Eq>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>ΔH +, ΔS +: spontaneous <strong>above</strong> T.  ΔH −, ΔS −: spontaneous <strong>below</strong> T.</li>
            <li>If the signs are opposite, ΔH/ΔS is negative — there is no crossover (never or always).</li>
            <li>This assumes ΔH° and ΔS° don’t change much with temperature (good enough for this course).</li>
          </ul>
          <Worked
            title="Worked example 1 — slides 63–66: smelting iron ore with carbon"
            given="2Fe₂O₃(s) + 3C(s) → 4Fe(s) + 3CO₂(g); ΔrH° = +467.9 kJ, ΔrS° = +560.3 J/K"
            steps={[
              'At 298 K: ΔG° = 467.9 − 298(0.5603) = +300.9 kJ → reactant-favored (slide 63 lists +301.3 kJ)',
              'Both ΔH and ΔS are positive → spontaneous above the crossover T',
              'T = ΔH°/ΔS° = 467,900 J / 560.3 J/K = 835 K',
              'Slide 66 prints 839.7 K: that is 470.5 kJ (the ΔH shown on slide 63) ÷ 560.3. Either way the answer is ≈ 840 K (≈ 560 °C); above it, the reaction is spontaneous.'
            ]}
            answer="Spontaneous above ≈ 835 K"
          />
          <Worked
            title="Worked example 2 — Exam 1 Q4 (read this carefully)"
            given="N₂(g) + 3H₂(g) ⇌ 2NH₃(g) at 400 K; printed: ΔH = 92.22 kJ/mol (positive), ΔS = −198.75 J/K·mol"
            steps={[
              'As printed (ΔH = +92.22): ΔG = 92.22 − (400)(−0.19875) = 92.22 + 79.50 = +171.7 kJ → NOT spontaneous (key B). ΔH +, ΔS − is the “never” box, so no calculation is even needed.',
              'Reality check: making ammonia is exothermic. ΔrH° = 2 × ΔfH°(NH₃) = 2(−46.11) = −92.22 kJ. The printed stem dropped the minus sign.',
              'With the real value (ΔH = −92.22): ΔG = −92.22 + 79.50 = −12.7 kJ → spontaneous at 400 K (would be choice A).',
              'Crossover for the real reaction: T = 92,220 / 198.75 = 464 K, so it is spontaneous below ≈ 464 K — and 400 K is below that. ✓'
            ]}
            answer="As printed: +171.7 kJ → B (not spontaneous). If the final prints −92.22 kJ: −12.7 kJ → A (spontaneous)."
          />
          <Worked
            title="Worked example 3 — why ice melts at exactly 0 °C"
            given="H₂O(s) → H₂O(l): ΔH = +6.01 kJ/mol, ΔS = +22.0 J/K·mol"
            steps={[
              'Both positive → spontaneous only above the crossover temperature',
              'T = 6010 J / 22.0 J/K = 273 K = 0 °C',
              'Above 0 °C, TΔS > ΔH → ΔG < 0 → melts. Below 0 °C, ΔG > 0 → the reverse (freezing) is spontaneous. At 0 °C, ΔG = 0: ice and water coexist at equilibrium.'
            ]}
            answer="T = 273 K — the melting point"
          />
          <Callout kind="warn" title="Traps">
            “Spontaneous at high temperature” goes with ΔH &gt; 0 <em>and</em> ΔS &gt; 0 (entropy needs a big T to overcome the uphill ΔH). People
            swap it with the (−, −) case. And if a question says ΔG &gt; 0 at all temperatures, the only combination is ΔH +, ΔS −
            (question-bank Q7).
          </Callout>
          <ExamTip>
            Exam 1 Q4 (calculation + sign table, see above — check the sign of ΔH on the final), Q10 (ΔH &lt; 0 and ΔS &lt; 0 → spontaneous at low
            temperatures), supplement S4 (ΔH and ΔS both positive → ΔG is positive at LOW temperature). Question bank Q7 (ΔG &gt; 0 at all T →
            ΔH +, ΔS −), Q9 (ΔH = +117 kJ, ΔS = −35 J/K → never spontaneous), Q10 (T = −208.8 kJ ÷ −0.3082 kJ/K = 677.5 K).
          </ExamTip>
          <Mnemonic title="The four sign combos" means="ΔH−/ΔS+: spontaneous at all T. ΔH+/ΔS−: never. ΔH+/ΔS+: only at high T. ΔH−/ΔS−: only at low T. Crossover T = ΔH/ΔS.">
            Same signs — the thermostat decides who gets laid: PLUS-PLUS only gets it on when it’s HOT; MINUS-MINUS only in the COLD (cuddle
            season). Opposite signs ignore the thermostat: MINUS-H/PLUS-S (gives off heat AND gets messier) gets lucky at ALL temperatures;
            PLUS-H/MINUS-S (needy AND uptight) NEVER gets any. The moment it switches is T = ΔH/ΔS.
          </Mnemonic>
        </>
      )
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'free-energy-formation',
      title: 'ΔG° from ΔfG° tables, Hess’s law and coupled reactions',
      subtitle: 'Products minus reactants; elements = 0; add equations → add ΔG°',
      images: [
        { src: 'ch18_entropy/18i_delta_fg_table_slide057.png', alt: 'Table of standard molar free energies of formation at 298 K (H2, O2, N2, C(graphite) = 0; C(diamond) 2.900; CO −137.2; CO2 −394.4; CH4 −50.8; H2O(g) −228.6; H2O(l) −237.2; NH3 −16.4; Fe2O3 −742.2) with the note that ΔfG° of an element = 0', caption: 'Lecture slide 57 — ΔfG° values at 298 K; for an element in its standard state ΔfG° = 0.' },
        { src: 'ch18_entropy/18i_nh3_oxidation_slide058.png', alt: 'Worked slide: ΔrG° for 4NH3(g) + 7O2(g) → 4NO2(g) + 6H2O(g) = 4(51.23) + 6(−228.59) − 4(−16.37) = −1101.14 kJ', caption: 'Lecture slide 58 — ΔrG° from free energies of formation for oxidizing ammonia.' }
      ],
      content: (
        <>
          <p>
            The <strong>standard free energy of formation, ΔfG°</strong>, is ΔG° for making 1 mol of a compound from its elements in their
            standard states. Like ΔfH°, it is <strong>zero for an element in its standard state</strong> (H₂(g), O₂(g), N₂(g), C(graphite)…) —
            but not for other forms: C(diamond) is +2.900 kJ/mol. Because G is a state function (slide 56):
          </p>
          <Eq label="master sheet">ΔG°rxn = Σ n·ΔfG°(products) − Σ m·ΔfG°(reactants)</Eq>
          <Table
            headers={['Substance', 'ΔfG° (kJ/mol, 298 K)', 'Substance', 'ΔfG° (kJ/mol, 298 K)']}
            rows={[
              ['H₂(g), O₂(g), N₂(g), C(graphite)', '0', 'CO₂(g)', '−394.4'],
              ['C(diamond)', '+2.900', 'CH₄(g)', '−50.8'],
              ['CO(g)', '−137.2', 'H₂O(g)', '−228.6'],
              ['NO₂(g)', '+51.23 (slide 58)', 'H₂O(l)', '−237.2'],
              ['Fe₂O₃(s)', '−742.2', 'NH₃(g)', '−16.4']
            ]}
          />
          <Worked
            title="Worked example 1 — slide 58: 4NH₃(g) + 7O₂(g) → 4NO₂(g) + 6H₂O(g)"
            steps={[
              'Products: 4(+51.23) + 6(−228.59) = 204.92 − 1371.54 = −1166.62 kJ',
              'Reactants: 4(−16.37) + 7(0) = −65.48 kJ (O₂ is an element → 0)',
              'ΔrG° = −1166.62 − (−65.48) = −1101.14 kJ',
              'Large and negative → strongly product-favored at 298 K'
            ]}
            answer="ΔrG° = −1101.14 kJ"
          />
          <Worked
            title="Worked example 2 — question-bank Q12: CH₄(g) + H₂O(g) → 3H₂(g) + CO(g)"
            steps={[
              'Products: 3(0) + (−137.2) = −137.2 kJ',
              'Reactants: (−50.8) + (−228.6) = −279.4 kJ',
              'ΔrG° = −137.2 − (−279.4) = +142.2 kJ/mol-rxn (choice C) → not spontaneous at 298 K (steam reforming is run at high T)'
            ]}
            answer="ΔrG° = +142.2 kJ/mol-rxn"
          />
          <Worked
            title="Worked example 3 — working backwards (question-bank Q13)"
            given="C₂H₄(g) + H₂(g) → C₂H₆(g), ΔrG° = −100.4 kJ; ΔfG°[C₂H₄(g)] = +68.4 kJ/mol"
            steps={[
              '−100.4 = ΔfG°(C₂H₆) − [68.4 + 0]',
              'ΔfG°(C₂H₆) = −100.4 + 68.4 = −32.0 kJ/mol (choice B)'
            ]}
            answer="ΔfG°(C₂H₆) = −32.0 kJ/mol"
          />
          <Callout kind="warn" title="ΔfG° tables only work at 298 K">
            Tabulated ΔfG° values are for 25 °C. To get ΔG° at any other temperature, compute ΔH° and ΔS° from the tables and use
            ΔG° = ΔH° − TΔS° with the new T. (That is why the study guide lists both methods.)
          </Callout>
          <p>
            <strong>Hess’s law for ΔG.</strong> Because G is a state function, if you can add chemical equations to get a target equation, you
            add their ΔG° values. Reverse an equation → change the sign of ΔG°. Multiply an equation by n → multiply ΔG° by n.
          </p>
          <Worked
            title="Worked example 4 — Hess’s law"
            given="(a) C(graphite) + O₂(g) → CO₂(g), ΔG° = −394.4 kJ   (b) CO(g) + ½O₂(g) → CO₂(g), ΔG° = −257.2 kJ. Find ΔG° for C(graphite) + ½O₂(g) → CO(g)."
            steps={[
              'Keep (a): C + O₂ → CO₂, −394.4 kJ',
              'Reverse (b): CO₂ → CO + ½O₂, +257.2 kJ (sign flipped)',
              'Add: C + O₂ + CO₂ → CO₂ + CO + ½O₂ → cancel CO₂ and ½O₂ → C + ½O₂ → CO',
              'ΔG° = −394.4 + 257.2 = −137.2 kJ — matches ΔfG°(CO) in the table ✓'
            ]}
            answer="ΔG° = −137.2 kJ"
          />
          <p>
            <strong>Coupled reactions.</strong> A nonspontaneous reaction (ΔG° &gt; 0) can be made to go by pairing it with a strongly
            spontaneous reaction that shares an intermediate, so that the <em>sum</em> has ΔG° &lt; 0. Industry and your cells both do this.
          </p>
          <Worked
            title="Worked example 5 — coupling in a blast furnace"
            steps={[
              'Fe₂O₃(s) → 2Fe(s) + 3/2 O₂(g): ΔG° = −(−742.2) = +742.2 kJ (reverse of formation; hopelessly nonspontaneous)',
              '3CO(g) + 3/2 O₂(g) → 3CO₂(g): ΔG° = 3[(−394.4) − (−137.2)] = 3(−257.2) = −771.6 kJ',
              'Add them; the 3/2 O₂ cancels: Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g)',
              'ΔG° = +742.2 + (−771.6) = −29.4 kJ → spontaneous: burning CO “pays for” stripping oxygen off iron',
              'Compare H₂ as the reducing agent: Fe₂O₃ + 3H₂ → 2Fe + 3H₂O(g): 3(−228.6) − (−742.2) = +56.4 kJ — not spontaneous at 298 K.'
            ]}
            answer="Coupled ΔG° = −29.4 kJ"
          />
          <Callout kind="info" title="Biochemical coupling (slide 51 uses the biochemist’s ΔG°′ at pH 7)">
            Making glutamine from glutamate + NH₃ has ΔG°′ ≈ +14.2 kJ/mol (won’t go alone). Hydrolysis of ATP → ADP + Pᵢ has ΔG°′ ≈ −30.5 kJ/mol.
            Coupled through a shared phosphorylated intermediate, the total is +14.2 − 30.5 = −16.3 kJ/mol, so the cell makes glutamine
            spontaneously. Same arithmetic: add the equations, add the ΔG° values.
          </Callout>
          <ExamTip>
            Question-bank Q12 (ΔrG° from four ΔfG° values, including H₂ = 0) and Q13 (back-solve one ΔfG°). Study guide: “calculate given standard
            molar free energies (remember element in its standard state = 0)” and “calculate using Hess’s Law.”
          </ExamTip>
          <Mnemonic title="Hess’s law for ΔG" means="Reverse a reaction → flip the sign of ΔG°; multiply the equation by n → multiply ΔG° by n; add equations → add ΔG° values.">
            Flip it, flip the sign. Double it, double the damage. Stack two reactions on top of each other and their ΔG°s add up — a cheap date
            (positive ΔG°) gets carried by a rich sugar-daddy reaction (very negative ΔG°). That’s a coupled reaction.
          </Mnemonic>
        </>
      )
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'dg-q-k',
      title: 'ΔG, ΔG°, Q and K',
      subtitle: 'ΔG = ΔG° + RT ln Q now; ΔG° = −RT ln K at equilibrium',
      images: [
        { src: 'ch18_entropy/18j_delta_g_and_q_slide050.png', alt: 'Slide: ΔrG° is the free energy change at standard state conditions; under nonstandard conditions ΔrG = ΔrG° + RT ln Q with Q = [C]^c[D]^d/[A]^a[B]^b', caption: 'Lecture slide 50 — ΔG under nonstandard conditions uses the reaction quotient Q.' },
        { src: 'ch18_entropy/18j_summary_q_k_slide052.png', alt: 'Summary table relating Q versus K and the sign of ΔG, and K versus the sign of ΔG° with product- or reactant-favored', caption: 'Lecture slide 52 — the summary table linking ΔrG, ΔrG°, Q and K.' }
      ],
      content: (
        <>
          <p>
            There are two different free energies, and confusing them is the classic error:
          </p>
          <Table
            headers={['', 'ΔG° (standard)', 'ΔG (actual)']}
            rows={[
              ['Conditions', 'Every gas at 1 bar, every solute at 1 M (standard states), stated T', 'Whatever the mixture is right now (any Q)'],
              ['Is it a constant?', 'Yes — one number per reaction per temperature', 'No — changes as the reaction proceeds; reaches 0 at equilibrium'],
              ['Tells you…', 'Where equilibrium lies (the size of K): product- or reactant-favored', 'Which way the reaction will go from the current mixture'],
              ['Linked to', 'K:  ΔG° = −RT ln K', 'Q:  ΔG = ΔG° + RT ln Q']
            ]}
          />
          <Eq label="master sheet">ΔG = ΔG° + RT ln Q      R = 8.314 J/(mol·K), T in K</Eq>
          <p>
            Q is the reaction quotient from Chapter 15 (products over reactants, each raised to its coefficient, with partial pressures for gases
            and molarities for solutes, pure solids/liquids omitted). As the reaction runs, Q changes and ΔG slides toward zero. At equilibrium
            ΔG = 0 and Q = K, so:
          </p>
          <Eq label="master sheet">0 = ΔG° + RT ln K   ⟹   ΔG° = −RT ln K      K = e^(−ΔG°/RT)</Eq>
          <Table
            headers={['K', 'ln K', 'ΔG°', 'At equilibrium…']}
            rows={[
              ['K ≫ 1', 'positive', 'negative', 'product-favored; spontaneous under standard conditions'],
              ['K = 1', '0', '0 (Exam 1 Q12)', 'neither favored; at equilibrium under standard conditions'],
              ['K ≪ 1', 'negative', 'positive', 'reactant-favored; not spontaneous under standard conditions']
            ]}
          />
          <Table
            headers={['Compare Q and K', 'Sign of ΔG', 'What happens (slide 52)']}
            rows={[
              ['Q < K', 'ΔG < 0', 'Spontaneous forward (to the right, as written) — makes more product'],
              ['Q = K', 'ΔG = 0', 'At equilibrium — no net change'],
              ['Q > K', 'ΔG > 0', 'Not spontaneous forward; spontaneous in reverse (to the left)']
            ]}
          />
          <Figure caption="G of the whole mixture vs how far the reaction has gone. Whatever side you start on, the reaction rolls downhill to the minimum, which is equilibrium (Q = K). Here G°(products) < G°(reactants), so ΔG° < 0 and the minimum sits toward the products (K > 1).">
            <FreeEnergyCurve />
          </Figure>
          <Worked
            title="Worked example 1 — K for ammonia synthesis at 298 K"
            given="N₂(g) + 3H₂(g) ⇌ 2NH₃(g); ΔfG°(NH₃) = −16.4 kJ/mol"
            steps={[
              'ΔG° = 2(−16.4) − 0 = −32.8 kJ = −32,800 J (convert to J because R is in J!)',
              'ln K = −ΔG°/RT = −(−32,800 J) / [(8.314 J/mol·K)(298.15 K)] = 32,800 / 2478.8 = 13.23',
              'K = e^13.23 = 5.6 × 10⁵',
              'ΔG° < 0 ↔ K > 1: product-favored at 25 °C (though slow — industry needs a catalyst and higher T).'
            ]}
            answer="K ≈ 5.6 × 10⁵"
          />
          <Worked
            title="Worked example 2 — ΔG° from an equilibrium constant"
            given="Acetic acid: CH₃COOH(aq) + H₂O(l) ⇌ CH₃COO⁻(aq) + H₃O⁺(aq), Ka = 1.8 × 10⁻⁵ at 298 K"
            steps={[
              'ΔG° = −RT ln K = −(8.314 J/mol·K)(298.15 K) ln(1.8 × 10⁻⁵)',
              'ln(1.8 × 10⁻⁵) = −10.925',
              'ΔG° = −(2478.8)(−10.925) = +27,080 J = +27.1 kJ',
              'Positive ΔG° ↔ K < 1: reactant-favored — a weak acid. It still ionizes a little; ΔG° > 0 does not mean “no reaction”.'
            ]}
            answer="ΔG° = +27.1 kJ/mol"
          />
          <Worked
            title="Worked example 3 — ΔG under nonstandard conditions"
            given="N₂ + 3H₂ ⇌ 2NH₃ at 298 K (ΔG° = −32.8 kJ); P(NH₃) = 2.0 atm, P(N₂) = 0.50 atm, P(H₂) = 0.10 atm"
            steps={[
              'Q = P(NH₃)² / [P(N₂)·P(H₂)³] = (2.0)² / [(0.50)(0.10)³] = 4.0 / 5.0 × 10⁻⁴ = 8.0 × 10³',
              'RT ln Q = (8.314)(298.15)(ln 8000) = (2478.8)(8.987) = 22,280 J = +22.3 kJ',
              'ΔG = ΔG° + RT ln Q = −32.8 + 22.3 = −10.5 kJ',
              'Still negative → in this mixture the reaction still runs forward (Q = 8.0 × 10³ < K = 5.6 × 10⁵).'
            ]}
            answer="ΔG = −10.5 kJ → proceeds forward"
          />
          <Callout kind="warn" title="Traps">
            (1) R = 8.314 J/(mol·K), so ΔG° must be in <strong>joules</strong> in these formulas — using kJ makes K come out ≈ 1. (2) Natural log
            (ln), not log. (3) ΔG° = 0 means K = 1, not K = 0 and not “nothing happens.” (4) The master sheet also lists “ΔG = ΔG° + RT ln K”: that
            is just ΔG = ΔG° + RT ln Q evaluated at equilibrium, where ΔG = 0 — rearranged, it is ΔG° = −RT ln K.
          </Callout>
          <ExamTip>
            Exam 1 Q12: ΔrG° = 0 → K = 1 (choice E). Exam 1 Q16: thermodynamics gives the extent of reaction (through K) but not the rate. Exam 1
            Q4 prints ΔG° = −RT ln K and K = e^(−ΔG°/RT) next to the sign table. Study guide: “connection to equilibrium constant K: ΔG = −RT ln K,
            R = 8.314 J/mol·K, T in Kelvin.”
          </ExamTip>
          <Mnemonic title="Big K, negative ΔG°" means="ΔG° = −RT ln K: K > 1 → ΔG° < 0 (product-favored); K = 1 → ΔG° = 0; K < 1 → ΔG° > 0 (reactant-favored).">
            Big K is a big package for the products: K ≫ 1 → ln K positive → the minus sign makes ΔG° negative → the products get all the
            action. Shrinkage (K &lt; 1) → ΔG° positive → the reactants keep the bed. K = 1 → ln 1 = 0 → ΔG° = 0, a dead-even tie.
          </Mnemonic>
          <Mnemonic title="Q vs K" means="Q < K: ΔG < 0, reaction goes forward. Q > K: ΔG > 0, goes in reverse. Q = K: ΔG = 0, at equilibrium.">
            Q &lt; K: you haven’t finished yet — keep going forward (ΔG &lt; 0). Q &gt; K: you went too far — pull out and back it up (reverse,
            ΔG &gt; 0). Q = K: done, roll over, equilibrium (ΔG = 0).
          </Mnemonic>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Spontaneous process', def: 'Proceeds without outside assistance once started (product-favored). Says nothing about speed.', tag: 'core', tagColor: 'sky' },
      { term: 'Nonspontaneous process', def: 'Needs a continuous outside energy input; the reverse of a spontaneous process. Not the same as impossible.' },
      { term: 'System / surroundings / universe', def: 'The chemicals you study / everything else / the two together.' },
      { term: 'Thermodynamics vs kinetics', def: 'Thermodynamics: whether and how far a reaction goes (ΔG, K). Kinetics: how fast (rate, Ea).' },
      { term: 'First law of thermodynamics', def: 'Energy is conserved: ΔU = q + w; energy of the universe is constant.', tag: 'law', tagColor: 'violet' },
      { term: 'State function', def: 'A property whose change depends only on initial and final states (U, H, S, G), not on the path. q and w are not.' },
      { term: 'Enthalpy change (ΔH)', def: 'Heat transferred at constant pressure. ΔH < 0 exothermic (surroundings warm up); ΔH > 0 endothermic (surroundings cool down).' },
      { term: 'Entropy (S)', def: 'Measure of the dispersal of energy and matter (“disorder”); units J/K.', tag: 'core', tagColor: 'sky' },
      { term: 'Microstate', def: 'One specific arrangement of all particles’ positions and energies consistent with the macrostate.' },
      { term: 'Macrostate', def: 'The measurable state of a sample (T, P, V, phase); corresponds to W microstates.' },
      { term: 'Boltzmann equation', def: 'S = k ln W; k = 1.381 × 10⁻²³ J/K; more microstates → higher S.' },
      { term: 'Reversible process', def: 'Carried out infinitely slowly through equilibrium states, so it can be reversed; used in ΔS = q_rev/T.' },
      { term: 'Second law of thermodynamics', def: 'The entropy of the universe increases in every spontaneous process (ΔS_univ > 0).', tag: 'law', tagColor: 'violet' },
      { term: 'Third law of thermodynamics', def: 'A pure, perfect crystal at 0 K has zero entropy; so every substance above 0 K has S > 0.', tag: 'law', tagColor: 'violet' },
      { term: 'Standard molar entropy (S°)', def: 'Entropy gained by 1 mol going from a perfect crystal at 0 K to its standard state (1 bar, 1 m) at the stated T; J/(K·mol). Not zero for elements.' },
      { term: 'ΔS of the surroundings', def: 'ΔS°surr = −ΔH°sys/T: positive for exothermic reactions, negative for endothermic.' },
      { term: 'Gibbs free energy (G)', def: 'G = H − TS. ΔG = ΔH − TΔS = −TΔS_univ; −ΔG = maximum useful (non-PV) work.', tag: 'core', tagColor: 'sky' },
      { term: 'Standard free energy change (ΔG°)', def: 'ΔG when all species are in their standard states; a constant at a given T; ΔG° = −RT ln K.' },
      { term: 'Free energy of formation (ΔfG°)', def: 'ΔG° to form 1 mol of a compound from its elements in standard states; 0 for an element in its standard state.' },
      { term: 'Reaction quotient (Q)', def: 'Products over reactants (with coefficients as powers) for the current mixture; ΔG = ΔG° + RT ln Q.' },
      { term: 'Equilibrium constant (K)', def: 'Value of Q at equilibrium; K > 1 ↔ ΔG° < 0 (product-favored).' },
      { term: 'Product-favored / reactant-favored', def: 'Equilibrium lies toward products (K > 1, ΔG° < 0) / toward reactants (K < 1, ΔG° > 0).' },
      { term: 'Crossover temperature', def: 'T = ΔH°/ΔS° where ΔG° = 0; the switch point when ΔH and ΔS have the same sign.' },
      { term: 'Coupled reactions', def: 'A nonspontaneous reaction driven by pairing it with a strongly spontaneous one so the summed ΔG° < 0 (e.g. ATP hydrolysis, CO reducing Fe₂O₃).' }
    ],
    laws: [
      { name: 'First law', desc: 'ΔU = q + w; energy is neither created nor destroyed (ΔE_universe = 0).' },
      { name: 'Entropy from reversible heat', desc: 'ΔS = q_rev / T (T in K); phase change: ΔS = ΔH_trans / T_trans' },
      { name: 'Boltzmann', desc: 'S = k ln W;  ΔS = k ln(W_final / W_initial);  k = 1.381 × 10⁻²³ J/K' },
      { name: 'Second law', desc: 'ΔS°(univer) = ΔS°(system) + ΔS°(surrounding) > 0 for a spontaneous process (= 0 at equilibrium, < 0 nonspontaneous)' },
      { name: 'Entropy of surroundings', desc: 'ΔS°(surrounding) = −ΔH°(system) / T' },
      { name: 'Third law', desc: 'S = 0 for a perfect crystal at 0 K; all substances have S° > 0 above 0 K.' },
      { name: 'Standard entropy of reaction', desc: 'ΔS° = Σ n·S°(prod) − Σ n·S°(react)' },
      { name: 'Standard enthalpy of reaction', desc: 'ΔH°rxn = Σ n·ΔfH°(prod) − Σ n·ΔfH°(react)   (elements in standard state = 0)' },
      { name: 'Gibbs equation', desc: 'ΔG = ΔH − T(ΔS);  ΔG° = ΔH° − TΔS°;  ΔG = −TΔS_univ' },
      { name: 'Free energy of reaction from tables', desc: 'ΔG° = Σ n·ΔfG°(prod) − Σ n·ΔfG°(react)   (elements = 0; valid at 298 K)' },
      { name: 'Nonstandard conditions', desc: 'ΔG = ΔG° + RT ln Q   (R = 8.314 J/K·mol)' },
      { name: 'Free energy and K', desc: 'ΔG° = −RT ln K_eq  ⇔  K = e^(−ΔG°/RT); (the sheet’s “ΔG = ΔG° + RT ln K_eq” is the same equation at equilibrium, where ΔG = 0)' },
      { name: 'Crossover temperature', desc: 'T = ΔH° / ΔS° (when ΔG° = 0)' },
      { name: 'Hess’s law for G', desc: 'Add equations → add ΔG°; reverse → change sign; × n → ΔG° × n.' }
    ],
    methods: [
      { name: 'Predict the sign of ΔS', expand: 'gas moles → phase → particles → T → complexity', desc: '1) Count moles of gas on each side: more gas in products → ΔS > 0. 2) If no gas change, look for s → l → g or dissolving (+). 3) More particles (+). 4) Higher T (+). 5) Bigger/more complex molecule (+).' },
      { name: 'ΔS°rxn from a table of S°', expand: 'Σ products − Σ reactants, × coefficients', desc: 'Multiply each S° by its coefficient; products minus reactants; elements are NOT zero; answer in J/K; sanity-check the sign against the gas-mole count.' },
      { name: 'ΔS from heat (q_rev/T)', expand: 'kJ → J, °C → K, divide', desc: 'Convert q to J and T to K, then ΔS = q/T. For a phase change q = ΔH_trans at the transition temperature; heat released → negative ΔS.' },
      { name: 'ΔS_universe and spontaneity', expand: 'ΔS_sys + (−ΔH/T)', desc: '1) ΔS_sys from S° table. 2) ΔH from ΔfH° table, convert to J. 3) ΔS_surr = −ΔH/T. 4) Add. > 0 spontaneous, = 0 equilibrium, < 0 nonspontaneous.' },
      { name: 'ΔG° from ΔH° and ΔS°', expand: 'ΔG° = ΔH° − TΔS°', desc: 'T in K; convert ΔS from J/K to kJ/K (÷1000); compute TΔS; subtract from ΔH (watch double negatives). Negative → spontaneous.' },
      { name: 'ΔG° from ΔfG° values', expand: 'Σ n ΔfG°(prod) − Σ m ΔfG°(react)', desc: 'Elements in standard states = 0. Only valid at 298 K; for other T use ΔH° − TΔS°. Can be run backwards to find one unknown ΔfG°.' },
      { name: 'Spontaneity from sign combos / crossover T', expand: 'T = ΔH/ΔS', desc: '− / +: always. + / −: never. + / +: above T = ΔH/ΔS. − / −: below T = ΔH/ΔS. Use consistent units (J and J/K, or kJ and kJ/K).' },
      { name: 'K from ΔG° (or ΔG° from K)', expand: 'ΔG° = −RT ln K', desc: 'ΔG° in J, R = 8.314 J/mol·K, T in K. ln K = −ΔG°/RT, then K = e^(ln K). Reverse: ΔG° = −RT ln K. K > 1 ↔ ΔG° < 0.' },
      { name: 'ΔG under nonstandard conditions', expand: 'ΔG = ΔG° + RT ln Q', desc: 'Write Q (gases as pressures, solutes as M, omit solids/liquids), compute RT ln Q in J → kJ, add to ΔG°. ΔG < 0 → forward; > 0 → reverse.' },
      { name: 'Hess’s law / coupled reactions', expand: 'add equations, add ΔG°', desc: 'Arrange equations so intermediates cancel; flip sign when reversing; multiply by coefficients; sum. A coupled pair is spontaneous if the summed ΔG° < 0.' }
    ],
    mnemonics: [
      { name: 'The four ΔH/ΔS sign combos', mnemonic: 'Same signs, the thermostat decides who gets laid: plus-plus only gets it on when it’s HOT, minus-minus only in the COLD. Opposite signs ignore the thermostat: minus-H/plus-S gets lucky at ALL temperatures; plus-H/minus-S (needy and uptight) NEVER gets any.', means: 'ΔH−/ΔS+ always spontaneous; ΔH+/ΔS− never; ΔH+/ΔS+ only at high T; ΔH−/ΔS− only at low T; switch at T = ΔH/ΔS.' },
      { name: 'The three laws', mnemonic: 'First law: you can’t come out ahead — energy isn’t created, the universe is a tight-ass accountant. Second law: you can’t break even — every screw leaves the universe’s sheets messier. Third law: you can’t quit — the only zero-mess thing is a perfect crystal at 0 K, colder than your ex.', means: '1st: energy conserved (ΔU = q + w). 2nd: ΔS_univ > 0 for spontaneous processes. 3rd: S = 0 for a perfect crystal at 0 K.' },
      { name: 'Phase changes: ΔH and ΔS', mnemonic: 'Up the ladder (s → l → g) you SUCK heat in and make a mess; down the ladder you SPIT heat out and tidy up. Up = suck + mess, down = spit + tidy.', means: 'Melting/boiling/sublimation: ΔH > 0, ΔS > 0. Freezing/condensation/deposition: ΔH < 0 (exothermic), ΔS < 0.' },
      { name: 'Gas moles decide ΔS', mnemonic: 'Count the farts: more moles of gas in the products = more stink spread around = ΔS > 0. Fewer gas moles = somebody sucked the fart back up = ΔS < 0.', means: 'Δn(gas) > 0 → ΔS > 0; Δn(gas) < 0 → ΔS < 0; gas changes dominate the sign of ΔS.' },
      { name: 'Entropy ordering', mnemonic: 'Solid → Liquid → Gas = Suited up → Loosened tie → Gloriously naked. Turn up the heat or add more bodies and the orgy gets messier.', means: 'S(s) < S(l) < S(g); S rises with T, with dissolving, with more particles and with molecular complexity.' },
      { name: 'ΔG sign', mnemonic: 'Negative ΔG: it gets off all by itself. Positive ΔG: it needs a hand (outside work) — not spontaneous, but not impossible. Zero: everybody’s spent — equilibrium.', means: 'ΔG < 0 spontaneous; ΔG > 0 nonspontaneous (can be driven); ΔG = 0 equilibrium.' },
      { name: 'Gibbs equation', mnemonic: 'Get Horny minus The Shame: G = H − TS.', means: 'ΔG = ΔH − TΔS (not TΔS − ΔH, not ΔH + TΔS).' },
      { name: 'ΔG° and K', mnemonic: 'Big K is a big package for the products: K ≫ 1 → ΔG° negative, products get the action. Shrinkage (K < 1) → ΔG° positive. K = 1 → ln 1 = 0 → ΔG° = 0.', means: 'ΔG° = −RT ln K: K > 1 ↔ ΔG° < 0; K = 1 ↔ ΔG° = 0; K < 1 ↔ ΔG° > 0.' },
      { name: 'Q vs K', mnemonic: 'Q < K: not finished yet — keep going forward. Q > K: went too far — pull out and back it up. Q = K: done, roll over.', means: 'Q < K → ΔG < 0, forward; Q > K → ΔG > 0, reverse; Q = K → ΔG = 0, equilibrium.' },
      { name: 'J vs kJ unit trap', mnemonic: 'Mixing J and kJ is putting the condom on in the dark: get the units on wrong and you’re 1000× screwed.', means: 'ΔS in J/K, ΔH in kJ: divide ΔS by 1000 before TΔS; ΔG° must be in J when used with R = 8.314 J/mol·K.' },
      { name: 'Kelvin only', mnemonic: 'Plugging °C into a thermo equation is unprotected sex — wrap it in +273.15 every time.', means: 'T in kelvin in ΔS = q/T, ΔS_surr = −ΔH/T, ΔG = ΔH − TΔS and ΔG° = −RT ln K.' },
      { name: 'ΔS of the surroundings', mnemonic: 'When the system blows its load of heat (exothermic), the surroundings get splattered — their entropy goes UP, and it’s a bigger mess in a cold room.', means: 'ΔS_surr = −ΔH_sys/T: exothermic → ΔS_surr > 0; bigger at low T.' },
      { name: 'Endo vs exo temperature', mnemonic: 'ENDO is a heat-leech — sucks the warmth out of your hand, the thermometer drops. EXO lets it out like a hot fart in a sleeping bag.', means: 'Endothermic: surroundings cool (T falls). Exothermic: surroundings warm (T rises).' },
      { name: 'Spontaneous ≠ fast', mnemonic: 'Diamond → graphite is the longest edging session in the universe: it wants to finish (ΔG < 0) but has been stuck at the top of the hill for a billion years.', means: 'Thermodynamics says whether a reaction is favored; kinetics (Ea) says how fast. Thermodynamics cannot give the rate.' }
    ],
    diagrams: [
      { title: 'ΔG vs T for the four sign cases', visual: <GibbsTempPlot maxWidth={520} />, caption: 'Intercept = ΔH, slope = −ΔS; the reaction is spontaneous wherever its line is below zero. Crossovers at T = ΔH/ΔS.' },
      { title: 'Free energy minimum = equilibrium', visual: <FreeEnergyCurve maxWidth={460} />, caption: 'Q < K rolls forward, Q > K rolls back; ΔG° is the gap between pure products and pure reactants.' },
      { title: 'System + surroundings = universe', visual: <UniverseBars maxWidth={380} />, caption: 'Slides 38–40: 2H₂ + O₂ → 2H₂O(l) is spontaneous because ΔS_surr (+1917 J/K) outweighs ΔS_sys (−327 J/K).' }
    ]
  },
  questions: [
    /* =================== 1. Past exam: Exam 1 (2025), Q1–Q16 + supplement =================== */
    {
      source: 'Exam 1 (2025) · Q1',
      type: 'mcq',
      q: 'Identify the process that is exothermic.',
      choices: ['melting', 'boiling', 'freezing', 'sublimation'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Freezing (liquid → solid) releases heat: as molecules lock into the crystal they give off the energy that kept them moving apart, so ΔH < 0. Melting (s → l), boiling (l → g) and sublimation (s → g) all go “up the ladder” and must absorb heat to break intermolecular attractions — they are endothermic. (Down the ladder = spit heat out.)'
    },
    {
      source: 'Exam 1 (2025) · Q2',
      type: 'mcq',
      q: 'The ________ Law of Thermodynamics states the energy is conserved in chemical processes.',
      choices: ['Zero', 'First', 'Second', 'Third'],
      correct: 1,
      difficulty: 'E',
      explanation: 'The First Law is conservation of energy: energy changes form but is never created or destroyed (ΔU = q + w). The Second Law is about the entropy of the universe increasing in spontaneous processes; the Third Law says a perfect crystal at 0 K has S = 0; the “zeroth” law is about thermal equilibrium and temperature, not energy conservation.'
    },
    {
      source: 'Exam 1 (2025) · Q3',
      type: 'mcq',
      q: 'An exothermic reaction releases heat to the environment and is a process that',
      choices: [
        'has a negative ΔHsys and a positive ΔSsurr',
        'has a negative ΔHsys and a negative ΔSsurr',
        'has a positive ΔHsys and a positive ΔSsurr',
        'has a positive ΔHsys and a negative ΔSsurr'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Exothermic means heat leaves the system, so ΔHsys < 0. That heat goes into the surroundings, and ΔSsurr = −ΔHsys/T = −(negative)/T = positive. B has the right ΔH but the wrong ΔSsurr sign (it forgets the minus sign in −ΔH/T). C and D start with a positive ΔHsys, which is endothermic.'
    },
    {
      source: 'Exam 1 (2025) · Q4',
      type: 'mcq',
      q: 'Calculate ΔrG° and find out whether the following reaction is spontaneous or not at 400K?\nN₂(g) + 3H₂(g) ⇌ 2NH₃(g)\nΔH = 92.22 kJ/mol and ΔS = -198.75 J/K mol\n\n(Printed beside the question: a “Gibbs Free Energy” sign table — ΔH +, ΔS +, high T → ΔG −; ΔH −, ΔS −, low T → ΔG −; ΔH −, ΔS +, all T → ΔG −; ΔH +, ΔS −, all T → ΔG + — with ΔG = ΔH − TΔS, ΔG° = −RT ln K and K = e^(−ΔG°/RT).)',
      choices: ['it is spontaneous', 'it is not spontaneous', 'it may be spontaneous', 'cannot predict'],
      correct: 1,
      difficulty: 'M',
      explanation: 'As printed (ΔH = +92.22 kJ/mol, positive):\nΔS = −198.75 J/K·mol = −0.19875 kJ/K·mol\nTΔS = (400 K)(−0.19875 kJ/K) = −79.50 kJ\nΔG = ΔH − TΔS = 92.22 − (−79.50) = +171.7 kJ/mol → positive → NOT spontaneous (B, the key).\nYou could also skip the math: ΔH + with ΔS − is the “+ / − / All / +” row of the table — never spontaneous.\n\nWARNING — the printed sign of ΔH is chemically wrong. Ammonia synthesis is exothermic: ΔrH° = 2 × ΔfH°(NH₃) = 2(−46.11) = −92.22 kJ/mol. With the real value:\nΔG = −92.22 − (−79.50) = −12.7 kJ/mol → spontaneous at 400 K (answer A).\n(Crossover T = 92,220 J ÷ 198.75 J/K = 464 K; the real reaction is spontaneous below 464 K, and 400 K is below it.)\n\nSo on the final: if it prints “ΔH = 92.22” (or +92.22), answer B; if it prints “ΔH = −92.22”, answer A. Why the others are wrong: “may be spontaneous” fits only the two same-sign cases, and “cannot predict” is wrong because ΔH, ΔS and T fully determine the sign of ΔG.'
    },
    {
      source: 'Exam 1 (2025) · Q5',
      type: 'mcq',
      q: 'According to the second law of thermodynamics:',
      choices: [
        'energy cannot be created or destroyed',
        'things tend to move toward a more disorderly state',
        'matter can be created, but not energy',
        'kinetic energy is the most efficient source of energy'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'The second law says the entropy of the universe increases in every spontaneous process — in everyday words, things tend toward greater disorder (more dispersed energy and matter). A is the first law. C is false (chemical processes create neither matter nor energy). D is not a law of thermodynamics at all.'
    },
    {
      source: 'Exam 1 (2025) · Q6',
      type: 'mcq',
      q: 'In an endothermic reaction, you would expect the temperature to:',
      choices: ['Rise', 'Stay the Same', 'Fall', 'Cannot predict'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Endothermic: the system absorbs heat (ΔH > 0) from its surroundings — the solvent, the flask, the thermometer — so the measured temperature falls (a cold pack). “Rise” describes an exothermic reaction. “Stay the same” would need ΔH = 0. The sign of ΔH tells you the direction, so “cannot predict” is wrong.'
    },
    {
      source: 'Exam 1 (2025) · Q7',
      type: 'mcq',
      q: 'If ΔG ˃ 0 at 25 Cᵒ, then the reaction:',
      choices: ['cannot happen', 'is not spontaneous', 'is spontaneous', 'I do not know'],
      correct: 1,
      difficulty: 'E',
      explanation: 'ΔG > 0 means the reaction is nonspontaneous in the direction written (its reverse is spontaneous). It is NOT impossible: an outside energy source can drive it (electrolysis of water, charging a battery, photosynthesis), so “cannot happen” is the trap. “Is spontaneous” would need ΔG < 0.'
    },
    {
      source: 'Exam 1 (2025) · Q8',
      type: 'mcq',
      q: 'Entropy increases for which of the following processes?',
      choices: [
        'A gas is formed from a liquid or solid',
        'There are more product gas molecules than reactant molecules',
        'A solution is formed from a solid salt',
        'All answers'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'All three increase S. Forming a gas from a condensed phase spreads matter through a much larger volume (S(gas) ≫ S(liquid) > S(solid)). More moles of gas in the products means more particles moving freely (the strongest rule). Dissolving a solid salt disperses its ions through the solvent (usually ΔS > 0). Since each of A–C is correct, the answer is D.'
    },
    {
      source: 'Exam 1 (2025) · Q9',
      type: 'tf',
      q: 'A spontaneous process is one that proceeds without outside assistance.',
      correct: 0,
      difficulty: 'E',
      explanation: 'True — that is the course definition (slide 5: spontaneous processes “occur without any ongoing intervention from us”). Note it says nothing about speed: a spontaneous process can be extremely slow (diamond → graphite).'
    },
    {
      source: 'Exam 1 (2025) · Q10',
      type: 'mcq',
      q: 'If ΔH ˂ 0 and ΔS ˂ 0, then:',
      choices: [
        'the reaction is always spontaneous',
        'is spontaneous at high temperatures',
        'is never spontaneous',
        'is spontaneous at low temperatures'
      ],
      correct: 3,
      difficulty: 'M',
      explanation: 'ΔG = ΔH − TΔS = (negative) − T(negative) = (negative) + (positive term that grows with T). At low T the negative ΔH wins → ΔG < 0 → spontaneous. At high T the +T|ΔS| term wins → ΔG > 0. So spontaneous only below T = ΔH/ΔS (example: water freezes only below 0 °C). “Always” is the ΔH−/ΔS+ case, “high T” is ΔH+/ΔS+, “never” is ΔH+/ΔS−.'
    },
    {
      source: 'Exam 1 (2025) · Q11',
      type: 'mcq',
      q: 'Is ΔS positive or negative?\nH₂O(l) → H₂O(g)',
      choices: ['negative', 'zero', 'positive', 'not enough information given'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Liquid → gas: the molecules go from touching each other to flying freely through a huge volume, so the number of microstates (and S) increases. Numbers: S°(H₂O, l) = 69.95 and S°(H₂O, g) = 188.8 J/K·mol, so ΔS = +118.9 J/K·mol at 298 K. No extra information is needed — vaporization always has ΔS > 0.'
    },
    {
      source: 'Exam 1 (2025) · Q12',
      type: 'mcq',
      q: 'For a chemical reaction, if ΔrG° = 0, then _____.',
      choices: ['K > 0', 'K = 0', 'K < 0', 'K > 1', 'K = 1'],
      correct: 4,
      difficulty: 'M',
      explanation: 'ΔG° = −RT ln K. If ΔG° = 0 then ln K = 0, so K = e⁰ = 1. K > 1 would need ΔG° < 0; K < 1 would need ΔG° > 0. K can never be 0 or negative (it is a ratio of positive concentrations/pressures). “K > 0” is technically true of every K, but the specific answer the question wants is K = 1 (the key is E).'
    },
    {
      source: 'Exam 1 (2025) · Q13',
      type: 'mcq',
      q: 'Calculate the standard entropy change; ΔS° for the following reaction:\n2 SO₂(g) + O₂(g) → 2 SO₃(g)\nGiven: S°[SO₂(g)] = 248.2 J/K⋅mol, S°[O₂(g)] = 205.1 J/K⋅mol, and S°[SO₃(g)] = 256.8 J/K⋅mol.\n(Formula printed with the question: ΔS° = Σ n·S°(products) − Σ m·S°(reactants))',
      choices: ['–196.5 J/K·mol-rxn', '–94.0 J/K·mol-rxn', '–187.9 J/K·mol-rxn', '+187.9 J/K·mol-rxn', '+196.5 J/K·mol-rxn'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Products: 2 × 256.8 = 513.6 J/K\nReactants: 2 × 248.2 + 1 × 205.1 = 496.4 + 205.1 = 701.5 J/K\nΔS° = 513.6 − 701.5 = −187.9 J/K·mol-rxn (C)\nSanity check: 3 mol gas → 2 mol gas, so ΔS must be negative. +187.9 is reactants − products (backwards). −196.5 comes from ignoring the coefficients (256.8 − 248.2 − 205.1).'
    },
    {
      source: 'Exam 1 (2025) · Q14',
      type: 'mcq',
      q: 'Arrange the following reactions in order of increasing ΔrS° value.\n1. H₂(g) + F₂(g) → 2HF(g)\n2. NH₄NO₃(s) → N₂O(g) + 2H₂O(l)\n3. (NH₄)₂Cr₂O₇(s) → Cr₂O₃(s) + 4H₂O(l) + N₂(g)',
      choices: ['1 < 2 < 3', '2 < 3 < 1', '3 < 1 < 2', '1 < 3 < 2', '2 < 1 < 3'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Reaction 1: 2 mol gas → 2 mol gas; no change in gas moles, so ΔS is small (≈ +14 J/K from tables).\nReaction 2: one solid → 1 mol gas + 2 mol liquid; creating gas from a solid gives a large positive ΔS (≈ +209 J/K).\nReaction 3: one solid → 6 product particles (1 solid + 4 liquid + 1 gas) — also creates 1 mol gas but breaks into even more particles, so it is the largest.\nIncreasing order: 1 < 2 < 3 (A). Any order that puts reaction 1 anywhere but first ignores the gas-mole rule.'
    },
    {
      source: 'Exam 1 (2025) · Q15',
      type: 'mcq',
      q: 'For a certain reversible process, q = 88.06 kJ at 29.4°C. Which of the following is the ΔS for the process?\n(Formula printed with the question: ΔS = q_rev / T)',
      choices: ['0.291 J/K', '291 J/K', '3.00 J/K', '–0.291 J/K', '2590 J/K'],
      correct: 1,
      difficulty: 'E',
      explanation: 'q = 88.06 kJ × 1000 = 88,060 J\nT = 29.4 + 273.15 = 302.55 K\nΔS = q_rev/T = 88,060 J ÷ 302.55 K = 291 J/K (B)\nWhy the others are wrong: 0.291 J/K left q in kJ (it is 0.291 kJ/K); 3.00 J/K = 88.06 ÷ 29.4 (kJ and °C); 2590 J/K = 88.06 × 29.4 (multiplied instead of divided, with °C); −0.291 has the wrong sign — q > 0 means heat was absorbed, so ΔS > 0.'
    },
    {
      source: 'Exam 1 (2025) · Q16',
      type: 'mcq',
      q: 'Thermodynamics can be used to determine all of the following except _____.',
      choices: [
        'the temperature at which a reaction is spontaneous',
        'the extent to which a reaction occurs',
        'the direction in which a reaction is spontaneous',
        'the entropy change of a reaction',
        'the rate of reaction'
      ],
      correct: 4,
      difficulty: 'E',
      explanation: 'Rate is kinetics (Chapter 14: rate laws, activation energy). Thermodynamics gives the crossover temperature (T = ΔH/ΔS), the extent of reaction (K = e^(−ΔG°/RT)), the spontaneous direction (sign of ΔG) and ΔS (from S° tables). It cannot say how fast — diamond → graphite is favored but immeasurably slow.'
    },
    {
      source: 'Exam 1 (2025) · Supplement S1',
      type: 'essay',
      q: 'What is the definition of the three laws of thermodynamics? Do humans violate the second law of thermodynamics? Defend your argument.',
      answer: 'First law: energy is conserved — it can change form (heat, work, chemical energy) but cannot be created or destroyed, so the energy of the universe is constant (ΔU = q + w).\nSecond law: in any spontaneous process the total entropy of the universe increases: ΔS_univ = ΔS_sys + ΔS_surr > 0 (= 0 at equilibrium).\nThird law: the entropy of a pure, perfect crystal at 0 K is zero, so every substance above 0 K has a positive entropy.\n\nHumans do not violate the second law. Growing and maintaining a body builds highly ordered, low-entropy structures (proteins, DNA, cells), so the entropy of the organism (the system) can decrease. But that order is paid for by metabolism: we take in ordered food molecules (glucose, fats) and break them into many small, disordered molecules (CO₂ and H₂O) and release heat to our surroundings. That released heat raises the entropy of the surroundings (ΔS_surr = −ΔH/T > 0 for exothermic metabolism), and the CO₂/H₂O produced are far more dispersed than the food. The increase in ΔS_surr is larger than the local decrease in ΔS_sys, so ΔS_univ > 0. A living organism is an open system; the second law restricts the universe as a whole, not one open part of it.',
      keyPoints: [
        'First law: energy conserved (ΔU = q + w)',
        'Second law: ΔS_universe > 0 for any spontaneous process',
        'Third law: S = 0 for a perfect crystal at 0 K',
        'Humans lower their own entropy (order) but release heat and small molecules (CO₂, H₂O) to the surroundings',
        'ΔS_surr > |ΔS_sys|, so ΔS_univ > 0 — no violation; organisms are open systems'
      ],
      difficulty: 'H',
      explanation: 'No key was marked on the exam. A full-credit answer states all three laws precisely and argues with ΔS_univ = ΔS_sys + ΔS_surr, not just “we eat food.”'
    },
    {
      source: 'Exam 1 (2025) · Supplement S2',
      type: 'tf',
      q: 'Two variables rule in the universe - enthalpy ΔH and entropy ΔS',
      correct: 0,
      difficulty: 'E',
      explanation: 'True (as keyed). Whether a process is spontaneous is decided by the balance of enthalpy and entropy, combined in ΔG = ΔH − TΔS (with temperature deciding the outcome when they disagree). It is a course slogan rather than a formal law, but the intended answer is True.'
    },
    {
      source: 'Exam 1 (2025) · Supplement S3 (blank)',
      type: 'fillblank',
      q: 'The Gibbs Free Energy of a spontaneous reaction is ___________',
      correct: ['negative', 'less than zero', 'less than 0', '< 0', '<0', 'below zero'],
      difficulty: 'E',
      explanation: 'Negative (ΔG < 0). ΔG = −TΔS_univ, and a spontaneous process has ΔS_univ > 0, so ΔG < 0. (The exam key does not mark this blank; “negative” is the answer.) ΔG = 0 means equilibrium; ΔG > 0 means nonspontaneous.'
    },
    {
      source: 'Exam 1 (2025) · Supplement S3',
      type: 'mcq',
      q: "The Gibbs' Free Energy equation is:",
      choices: ['ΔG = TΔS - ΔH', 'ΔG = ΔH + TΔS', 'ΔG = ΔH - TΔS', 'ΔG = ΔH x TΔS'],
      correct: 2,
      difficulty: 'E',
      explanation: 'ΔG = ΔH − TΔS (G = H − TS: “Get Horny minus The Shame”). A has the signs reversed (it equals −ΔG). B adds the entropy term, which would make a positive ΔS work against spontaneity — backwards. D multiplies, which is dimensionally meaningless.'
    },
    {
      source: 'Exam 1 (2025) · Supplement S4',
      type: 'mcq',
      q: 'The Gibbs free energy (ΔG) is positive when a change in enthalpy (ΔH) and change in entropy (ΔS) are positive at ____________',
      choices: ['high temperatures', 'low temperature', 'all temperatures', 'only at 0 Kelvin'],
      correct: 1,
      difficulty: 'M',
      explanation: 'ΔG = ΔH − TΔS with both positive: at low T the TΔS term is small, so ΔG ≈ ΔH > 0 (not spontaneous). At high T, TΔS exceeds ΔH and ΔG < 0. So ΔG is positive at LOW temperature (below T = ΔH/ΔS). Careful: the question asks when ΔG is POSITIVE — “high temperatures” is when it is negative. It is not “all temperatures” (that is ΔH+/ΔS−), and 0 K is just a special case of low T.'
    },
    {
      source: 'Exam 1 (2025) · Supplement S5',
      type: 'mcq',
      q: 'Which of the following is true for the vaporization of any substance?\nX(l) → X(g)',
      choices: ['ΔS < 0', 'ΔH = 0', 'ΔS ˃ 0', 'TΔS = 0'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Liquid → gas always increases entropy (ΔS > 0). It is also always endothermic (ΔH > 0 — you must break intermolecular attractions), so ΔH = 0 is false. ΔS < 0 would be condensation. TΔS = 0 only if T = 0 K or ΔS = 0, neither of which applies.'
    },

    /* =================== 2. Chapter 18 question bank =================== */
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'Which of the following statements is/are CORRECT?\n1. Spontaneous changes only occur in the direction that leads to equilibrium.\n2. Exothermic reactions are always spontaneous.\n3. In any chemical reaction, energy must be conserved.',
      choices: ['1 only', '2 only', '3 only', '1 and 3', '1, 2, and 3'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Statement 1 is true: systems move spontaneously only toward equilibrium, never away from it (slide 4). Statement 2 is false: many endothermic processes are spontaneous (ice melting above 0 °C, NH₄NO₃ dissolving), and some exothermic ones are not spontaneous at high T (ΔH−/ΔS− case). Statement 3 is true: the first law. So 1 and 3 (D).'
    },
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'As defined by Ludwig Boltzmann, the third law of thermodynamics states that',
      choices: [
        'there is no disorder in a perfect crystal at 0 K.',
        'in a spontaneous process, the entropy of the universe increases.',
        'the total entropy of the universe is always increasing.',
        'the total mass of the universe is constant.',
        'mass and energy are conserved in all chemical reactions.'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Third law: a perfect crystal at 0 K has zero entropy (W = 1, S = k ln 1 = 0) — “no disorder.” B and C are versions of the second law. D is conservation of mass. E mixes conservation of mass with the first law.'
    },
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'Which of the following statements concerning entropy is/are CORRECT?\n1. The entropy of a substance increases when converted from a liquid to a solid.\n2. The entropy of a substance decreases as its temperature increases.\n3. All substances have positive entropy values at temperatures above 0 K.',
      choices: ['1 only', '2 only', '3 only', '1 and 2', '1, 2, and 3'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Statement 1 is false: liquid → solid (freezing) DEcreases entropy. Statement 2 is false: entropy INcreases with temperature (slide 22). Statement 3 is true: by the third law S = 0 only for a perfect crystal at 0 K, and warming always adds q/T of entropy, so every substance above 0 K has S > 0. Only 3 → C.'
    },
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'If a chemical reaction occurs in a direction that has a positive change in entropy then',
      choices: [
        'the change in enthalpy must be negative.',
        'the reaction must be spontaneous.',
        'heat goes from the system into the surroundings.',
        'the reaction must be exothermic.',
        'the disorder of the system increases.'
      ],
      correct: 4,
      difficulty: 'E',
      explanation: 'ΔS > 0 means only one thing: the system became more disordered/dispersed (E). ΔS says nothing about the sign of ΔH (A, C and D are all statements about ΔH < 0, exothermic). Spontaneity (B) needs ΔG = ΔH − TΔS, which also depends on ΔH and T — a positive ΔS alone does not guarantee it.'
    },
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'For which of the following reactions will the entropy of the system decrease?',
      choices: [
        '2 NH₃(g) → N₂(g) + 3 H₂(g)',
        '2 C(s) + O₂(g) → 2 CO(g)',
        'CaCO₃(s) → CaO(s) + CO₂(g)',
        '2 NO₂(g) → N₂O₄(g)',
        'NaOH(s) → Na⁺(aq) + OH⁻(aq)'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'Count moles of gas. A: 2 → 4 (increase). B: 1 → 2 (increase). C: 0 → 1 (increase). D: 2 → 1 (DECREASE — two molecules join into one). E: no gas, but a solid dissolves into freely moving ions (increase). Only D has ΔS < 0.'
    },
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'The standard entropy for the formation of SF₆(g) from the elements,\nS(s) + 3 F₂(g) → SF₆(g)\nis –348.7 J/K·mol at 298.15 K. Calculate the standard molar entropy of SF₆(g) given S°[S(s)] = 32.1 J/K·mol and S°[F₂(g)] = 202.8 J/K·mol.',
      choices: ['–988.6 J/K·mol', '+291.8 J/K·mol', '–291.8 J/K·mol', '–113.2 J/K·mol', '+113.8 J/K·mol'],
      correct: 1,
      difficulty: 'M',
      explanation: 'ΔS° = S°(SF₆) − [S°(S) + 3 S°(F₂)]\n−348.7 = S°(SF₆) − [32.1 + 3(202.8)]\n−348.7 = S°(SF₆) − 640.5\nS°(SF₆) = 640.5 − 348.7 = +291.8 J/K·mol (B)\nCheck: an absolute S° must be positive (third law), which rules out A, C and D immediately. Forgetting the 3 on F₂ gives 32.1 + 202.8 − 348.7 = −113.8 (the ±113 distractors); the large negative choice comes from subtracting the reactant entropies a second time instead of adding them back.'
    },
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'If ΔrG° > 0 for a reaction at all temperatures, then ΔrH° is ____ and ΔrS° is ____.',
      choices: ['negative, positive', 'positive, negative', 'negative, negative', 'positive, positive', 'positive, either positive or negative'],
      correct: 1,
      difficulty: 'M',
      explanation: 'ΔG = ΔH − TΔS is positive at every T only if both terms are positive: ΔH > 0 and −TΔS > 0, i.e. ΔS < 0 (B). A (−, +) is spontaneous at all T — the opposite. C (−, −) is spontaneous at low T; D (+, +) is spontaneous at high T. E is wrong because ΔH +/ΔS + becomes spontaneous when hot.'
    },
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'Diluting concentrated sulfuric acid with water can be dangerous. The temperature of the solution can increase rapidly. What are the signs of ΔrH, ΔrS, and ΔrG for this process?',
      choices: [
        'ΔrH < 0, ΔrS > 0, ΔrG < 0',
        'ΔrH < 0, ΔrS < 0, ΔrG < 0',
        'ΔrH < 0, ΔrS > 0, ΔrG > 0',
        'ΔrH > 0, ΔrS > 0, ΔrG < 0',
        'ΔrH > 0, ΔrS < 0, ΔrG > 0'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'The temperature rises → heat is released → exothermic, ΔH < 0 (eliminates D and E). Two pure liquids mix into one solution → more dispersed → ΔS > 0 (eliminates B). It happens on its own → spontaneous → ΔG < 0; indeed (−) − T(+) is negative at every T (eliminates C). Answer A.'
    },
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'At what temperatures will a reaction be spontaneous if ΔrH° = +117 kJ and ΔrS° = –35 J/K?',
      choices: [
        'All temperatures below 94.1 K',
        'Temperatures between 12.7 K and 135 K',
        'All temperatures above 94.1 K',
        'The reaction will be spontaneous at any temperature.',
        'The reaction will never be spontaneous.'
      ],
      correct: 4,
      difficulty: 'M',
      explanation: 'ΔH > 0 and ΔS < 0: ΔG = (+117 kJ) − T(−0.035 kJ/K) = 117 + 0.035T, which is positive at every temperature. Never spontaneous (E). There is no real crossover: ΔH/ΔS = 117,000/(−35) = −3343 K, a negative (impossible) temperature, which is how you know none of the “above/below X K” choices can be right. D describes ΔH−/ΔS+.'
    },
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'For a reaction, ΔrH° = –208.8 kJ and ΔrS° = –308.2 J/K. At what temperature will ΔrG° = 0.00 kJ?',
      choices: ['0.66 K', '677.5 K', '1476 K', '6435 K', 'ΔG is less than 0.00 kJ at any temperature.'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Set ΔG° = 0: T = ΔH°/ΔS°\nConvert units: ΔS° = −308.2 J/K = −0.3082 kJ/K\nT = (−208.8 kJ)/(−0.3082 kJ/K) = 677.5 K (B)\nA sub-1 K answer like 0.66 K is the signature of not converting J → kJ (208.8 ÷ 308.2 ≈ 0.68); 1476 K and 6435 K come from inverting or multiplying the ratio. E is wrong because with ΔH − and ΔS − the reaction is spontaneous only BELOW 677.5 K; above it ΔG > 0.'
    },
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'Calculate ΔrG° for the reaction below at 25.0 °C\nCS₂(g) + 3 Cl₂(g) → S₂Cl₂(g) + CCl₄(g)\ngiven ΔrH° = –231.1 kJ/mol-rxn and ΔrS° = –287.6 J/K·mol-rxn.',
      choices: ['–518.7 kJ/mol-rxn', '–316.9 kJ/mol-rxn', '–145.3 kJ/mol-rxn', '–56.5 kJ/mol-rxn', '+56.5 kJ/mol-rxn'],
      correct: 2,
      difficulty: 'E',
      explanation: 'T = 25.0 + 273.15 = 298.15 K\nΔS° = −287.6 J/K = −0.2876 kJ/K\nTΔS° = 298.15 × (−0.2876) = −85.75 kJ\nΔG° = ΔH° − TΔS° = −231.1 − (−85.75) = −145.3 kJ/mol-rxn (C)\n−518.7 = −231.1 − 287.6 (no T, mixed units); −316.9 = −231.1 + (−85.75) (added TΔS instead of subtracting it).'
    },
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'Calculate ΔrG° for the reaction below at 25.0 °C\nCH₄(g) + H₂O(g) → 3 H₂(g) + CO(g)\ngiven ΔfG° [CH₄(g)] = –50.8 kJ/mol, ΔfG° [H₂O(g)] = –228.6 kJ/mol, ΔfG° [H₂(g)] = 0.0 kJ/mol, and ΔfG° [CO(g)] = –137.2 kJ/mol.',
      choices: ['–416.3 kJ/mol-rxn', '–142.2 kJ/mol-rxn', '+142.2 kJ/mol-rxn', '+315.0 kJ/mol-rxn', '+416.3 kJ/mol-rxn'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Products: 3(0) + (−137.2) = −137.2 kJ\nReactants: (−50.8) + (−228.6) = −279.4 kJ\nΔrG° = products − reactants = −137.2 − (−279.4) = +142.2 kJ/mol-rxn (C)\n−142.2 is reactants − products (backwards). The ±416 and +315.0 choices come from sign slips when subtracting the negative reactant values (e.g. −137.2 − 279.4 ≈ −416.6). Positive ΔG° → not spontaneous at 25 °C.'
    },
    {
      source: 'Ch 18 question bank',
      type: 'mcq',
      q: 'The ΔrG° for the following reaction is –100.4 kJ.\nC₂H₄(g) + H₂(g) → C₂H₆(g)\nGiven ΔfG° [C₂H₄(g)] = +68.4 kJ/mol, calculate ΔfG° [C₂H₆(g)].',
      choices: ['–168.8 kJ/mol-rxn', '–32.0 kJ/mol-rxn', '+1.486 kJ/mol-rxn', '+32.0 kJ/mol-rxn', '+168.8 kJ/mol-rxn'],
      correct: 1,
      difficulty: 'M',
      explanation: 'ΔrG° = ΔfG°(C₂H₆) − [ΔfG°(C₂H₄) + ΔfG°(H₂)]\n−100.4 = ΔfG°(C₂H₆) − [68.4 + 0]\nΔfG°(C₂H₆) = −100.4 + 68.4 = −32.0 kJ/mol (B)\n−168.8 = −100.4 − 68.4 (sign error when moving 68.4 across); +32.0 and +168.8 are sign flips. H₂ is an element in its standard state, so its ΔfG° = 0.'
    },

    /* =================== 3. Study guide items =================== */
    {
      source: 'Study guide',
      type: 'fillblank',
      q: 'The First Law of Thermodynamics is the law of conservation of ________.',
      correct: ['energy'],
      difficulty: 'E',
      explanation: 'Energy. It can change form but is never created or destroyed: ΔU = q + w, and the energy of the universe is constant. (Conservation of mass is a separate idea.)'
    },
    {
      source: 'Study guide',
      type: 'mcq',
      q: 'A reaction absorbs heat from its surroundings at constant pressure. Which describes it?',
      choices: ['Exothermic, ΔH < 0', 'Endothermic, ΔH > 0', 'Exothermic, ΔH > 0', 'Endothermic, ΔH < 0'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Heat flowing INTO the system = endothermic, and ΔH (= q at constant P) is positive. Exothermic reactions release heat and have ΔH < 0. C and D pair the name with the wrong sign.'
    },
    {
      source: 'Study guide',
      type: 'math',
      q: 'Calculate ΔH°rxn for CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l). ΔfH° (kJ/mol): CH₄(g) −74.9, CO₂(g) −393.5, H₂O(l) −285.8.',
      correct: -890.2,
      unit: 'kJ',
      tolerance: 0.01,
      difficulty: 'E',
      hint: 'ΔH° = Σ n ΔfH°(products) − Σ m ΔfH°(reactants); O₂ is an element (0).',
      explanation: 'Products: 1(−393.5) + 2(−285.8) = −965.1 kJ\nReactants: 1(−74.9) + 2(0) = −74.9 kJ\nΔH° = −965.1 − (−74.9) = −890.2 kJ\nTraps: forgetting the 2 on H₂O gives −604.4 kJ; forgetting that subtracting −74.9 means adding gives −1040.0 kJ.'
    },
    {
      source: 'Study guide',
      type: 'short',
      q: 'What is the difference between a macrostate and a microstate? How is the number of microstates related to entropy?',
      answer: 'A macrostate is the state of a sample described by measurable bulk properties — temperature, pressure, volume, phase, amount. A microstate is one specific arrangement of the positions and energies of all the individual particles that is consistent with that macrostate. One macrostate corresponds to a very large number W of microstates. Entropy measures how many microstates are available: S = k ln W (Boltzmann), so the more microstates (the more ways energy and matter can be dispersed), the higher the entropy. ΔS = k ln(W_final/W_initial) is positive when W increases (e.g. a gas expanding into a larger volume, a solid melting).',
      keyPoints: [
        'Macrostate = measurable bulk state (T, P, V, phase)',
        'Microstate = one particular arrangement of particle positions/energies',
        'Many microstates per macrostate',
        'S = k ln W: more microstates → more entropy'
      ],
      difficulty: 'M',
      explanation: 'Slide 20’s example: 4 molecules sharing 2 energy packets have 10 microstates for the same macrostate.'
    },
    {
      source: 'Study guide',
      type: 'mcq',
      q: 'According to the second law, which correctly matches the sign of ΔS(universe) to the type of process?',
      choices: [
        'Spontaneous: ΔS_univ > 0; at equilibrium: ΔS_univ = 0; nonspontaneous: ΔS_univ < 0',
        'Spontaneous: ΔS_univ < 0; at equilibrium: ΔS_univ = 0; nonspontaneous: ΔS_univ > 0',
        'Spontaneous: ΔS_sys > 0 always; ΔS_univ can be anything',
        'All processes have ΔS_univ = 0 because energy is conserved'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Second law: spontaneous → ΔS_univ > 0; equilibrium → ΔS_univ = 0; nonspontaneous (as written) → ΔS_univ < 0, and the reverse is spontaneous. B has the signs backwards (that is the pattern for ΔG, not ΔS_univ). C is wrong because ΔS_sys can be negative in a spontaneous process (water forming, freezing below 0 °C) if ΔS_surr makes up for it. D confuses energy conservation (first law) with entropy.'
    },
    {
      source: 'Study guide',
      type: 'mcq',
      q: 'For a given substance, which ordering of standard molar entropy is correct?',
      choices: ['S(gas) < S(liquid) < S(solid)', 'S(solid) < S(liquid) < S(gas)', 'S(liquid) < S(solid) < S(gas)', 'S(solid) = S(liquid) < S(gas)'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Solid (particles locked in a lattice) < liquid (particles move past each other) < gas (particles fly freely through a large volume). Water: S°(l) = 69.95, S°(g) = 188.8 J/K·mol, and ice is lower than liquid (slides 15–17). The jump to gas is by far the largest.'
    },
    {
      source: 'Study guide',
      type: 'mcq',
      q: 'For which reaction is ΔS(system) > 0?',
      choices: [
        '2H₂(g) + O₂(g) → 2H₂O(g)',
        'N₂O₄(g) → 2NO₂(g)',
        'CO₂(g) → CO₂(s)',
        '4Fe(s) + 3O₂(g) → 2Fe₂O₃(s)'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Count gas moles. A: 3 → 2 (decrease). B: 1 → 2 (INCREASE — the answer). C: gas → solid (deposition, big decrease). D: 3 mol gas → 0 (big decrease).'
    },
    {
      source: 'Study guide',
      type: 'math',
      q: 'For N₂(g) + 3H₂(g) → 2NH₃(g), ΔH° = −92.22 kJ and ΔS°(sys) = −198.75 J/K. Calculate ΔS°(universe) at 25 °C (298.15 K). Is the reaction spontaneous?',
      correct: 110.6,
      unit: 'J/K',
      tolerance: 0.03,
      difficulty: 'M',
      hint: 'ΔS_surr = −ΔH/T with ΔH in joules; then ΔS_univ = ΔS_sys + ΔS_surr.',
      explanation: 'ΔH° = −92.22 kJ = −92,220 J\nΔS°surr = −ΔH°/T = −(−92,220 J)/298.15 K = +309.3 J/K\nΔS°univ = ΔS°sys + ΔS°surr = −198.75 + 309.3 = +110.6 J/K\nPositive → spontaneous at 25 °C. (Leaving ΔH in kJ gives ΔS_surr = 0.309 J/K and a wrong negative ΔS_univ.)'
    },
    {
      source: 'Study guide',
      type: 'tf',
      q: 'The entropy of a pure, perfect crystal at 0 K is zero.',
      correct: 0,
      difficulty: 'E',
      explanation: 'True — the third law of thermodynamics. A perfect crystal at absolute zero has only one microstate (W = 1), so S = k ln 1 = 0.'
    },
    {
      source: 'Study guide',
      type: 'math',
      q: 'Using standard molar entropies (J/K·mol): CH₄(g) 186.3, O₂(g) 205.1, CO₂(g) 213.7, H₂O(l) 69.95, calculate ΔS°rxn for CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l).',
      correct: -242.9,
      unit: 'J/K',
      tolerance: 0.01,
      difficulty: 'E',
      hint: 'ΔS° = Σ n S°(products) − Σ m S°(reactants). O₂ is NOT zero.',
      explanation: 'Products: 213.7 + 2(69.95) = 213.7 + 139.9 = 353.6 J/K\nReactants: 186.3 + 2(205.1) = 186.3 + 410.2 = 596.5 J/K\nΔS° = 353.6 − 596.5 = −242.9 J/K\nSanity check: 3 mol gas → 1 mol gas, so negative ✓. Setting S°(O₂) = 0 (a common error) gives +167.3 J/K.'
    },
    {
      source: 'Study guide',
      type: 'math',
      q: 'For CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l), ΔH° = −890.2 kJ and ΔS° = −242.9 J/K. Calculate ΔG° at 298.15 K.',
      correct: -817.8,
      unit: 'kJ',
      tolerance: 0.01,
      difficulty: 'E',
      hint: 'Convert ΔS to kJ/K before multiplying by T.',
      explanation: 'ΔS° = −242.9 J/K = −0.2429 kJ/K\nTΔS° = 298.15 × (−0.2429) = −72.42 kJ\nΔG° = ΔH° − TΔS° = −890.2 − (−72.42) = −817.8 kJ\nCheck with ΔfG° values: (−394.4) + 2(−237.2) − (−50.8) = −818.0 kJ ✓ (the two methods agree within rounding).'
    },
    {
      source: 'Study guide',
      type: 'mcq',
      q: 'Which statement about the sign of ΔG for a process at constant T and P is correct?',
      choices: [
        'ΔG < 0: spontaneous; ΔG = 0: at equilibrium; ΔG > 0: nonspontaneous',
        'ΔG > 0: spontaneous; ΔG = 0: at equilibrium; ΔG < 0: nonspontaneous',
        'ΔG < 0: spontaneous and fast; ΔG > 0: spontaneous but slow',
        'ΔG = 0: the reaction has stopped completely and no molecules react'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Negative ΔG = spontaneous; zero = equilibrium; positive = nonspontaneous (reverse is spontaneous). B is backwards. C confuses thermodynamics with rate. D is wrong: at equilibrium the forward and reverse reactions continue at equal rates — there is just no net change.'
    },
    {
      source: 'Study guide',
      type: 'math',
      q: 'Using ΔfG° values at 298 K (kJ/mol): Fe₂O₃(s) −742.2, H₂O(g) −228.6, calculate ΔrG° for Fe₂O₃(s) + 3H₂(g) → 2Fe(s) + 3H₂O(g). Is it spontaneous at 298 K?',
      correct: 56.4,
      unit: 'kJ',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'H₂(g) and Fe(s) are elements in their standard states: ΔfG° = 0.',
      explanation: 'Products: 2(0) + 3(−228.6) = −685.8 kJ\nReactants: (−742.2) + 3(0) = −742.2 kJ\nΔrG° = −685.8 − (−742.2) = +56.4 kJ\nPositive → NOT spontaneous at 298 K (reactant-favored). Compare: with CO as the reducing agent, Fe₂O₃ + 3CO → 2Fe + 3CO₂ has ΔG° = −29.4 kJ.'
    },
    {
      source: 'Study guide',
      type: 'math',
      q: 'Use Hess’s law. Given: C(graphite) + O₂(g) → CO₂(g), ΔG° = −394.4 kJ; and CO(g) + ½O₂(g) → CO₂(g), ΔG° = −257.2 kJ. Find ΔG° for C(graphite) + ½O₂(g) → CO(g).',
      correct: -137.2,
      unit: 'kJ',
      tolerance: 0.01,
      difficulty: 'M',
      hint: 'Keep the first equation, reverse the second (flip the sign), and add.',
      explanation: 'C + O₂ → CO₂                ΔG° = −394.4 kJ\nCO₂ → CO + ½O₂ (reversed)      ΔG° = +257.2 kJ\nSum: C + ½O₂ → CO            ΔG° = −394.4 + 257.2 = −137.2 kJ\nThis equals ΔfG°(CO) in the table — a nice check. Forgetting to flip the sign gives −651.6 kJ.'
    },
    {
      source: 'Study guide',
      type: 'math',
      q: 'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g) at 298 K, ΔfG°(NH₃) = −16.4 kJ/mol. Calculate the equilibrium constant K. (R = 8.314 J/mol·K)',
      correct: 5.6e5,
      unit: '',
      tolerance: 0.06,
      difficulty: 'M',
      hint: 'ΔG° = 2 × ΔfG°(NH₃), in joules. Then ln K = −ΔG°/RT.',
      explanation: 'ΔG° = 2(−16.4) − 0 = −32.8 kJ = −32,800 J\nln K = −ΔG°/RT = 32,800 / (8.314 × 298) = 32,800 / 2477.6 = 13.24\nK = e^13.24 = 5.6 × 10⁵\nLeaving ΔG° in kJ gives ln K = 0.0132 and K ≈ 1.01 — a classic unit error. ΔG° < 0 ↔ K > 1 (product-favored).'
    },
    {
      source: 'Study guide',
      type: 'tf',
      q: 'A reaction that is spontaneous must also be fast.',
      correct: 1,
      difficulty: 'E',
      explanation: 'False. Spontaneity (thermodynamics) says whether a reaction is favored, not how fast it goes (kinetics). Diamond → graphite and the combustion of paper at room temperature are both spontaneous, yet essentially zero rate until activation energy is supplied.'
    },

    /* =================== 4. New questions =================== */
    {
      source: 'New',
      type: 'mcq',
      q: 'ΔG° for C(diamond) → C(graphite) is about −2.9 kJ/mol at 25 °C, yet diamonds last for millions of years. Which statement explains this?',
      choices: [
        'The reaction is thermodynamically favored but has a very large activation energy, so it is extremely slow',
        'The reaction is nonspontaneous at 25 °C',
        'Diamond has a higher entropy than graphite, so it is more stable',
        'ΔG° only applies to gases'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'ΔG° < 0 means diamond → graphite is spontaneous; but thermodynamics says nothing about rate. Rearranging the strong covalent network requires a huge activation energy, so the rate at room temperature is essentially zero (kinetic stability). B contradicts the negative ΔG°. C is false (diamond S° = 2.377 < graphite 5.6 J/K·mol) and wouldn’t explain stability anyway. D is nonsense.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Which process is nonspontaneous at 25 °C and 1 atm?',
      choices: [
        'Ice melting',
        'Iron rusting in moist air',
        'Liquid water decomposing into H₂(g) and O₂(g)',
        'A gas expanding into an evacuated flask'
      ],
      correct: 2,
      difficulty: 'E',
      explanation: 'Water decomposing is the reverse of the very spontaneous 2H₂ + O₂ → 2H₂O (ΔG° = 2 × 237.2 = +474.4 kJ for 2H₂O(l) → 2H₂ + O₂), so it only happens if you keep supplying energy (electrolysis). Ice melts spontaneously above 0 °C, iron rusts spontaneously, and a gas expands into a vacuum spontaneously (pure entropy).'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'A stopcock is opened between a 1.0 L flask of gas and an identical evacuated 1.0 L flask at constant temperature. Which describes the process?',
      choices: [
        'W (number of microstates) increases, ΔS > 0, and the process is spontaneous',
        'W decreases, ΔS < 0, and the process is spontaneous because it is exothermic',
        'W is unchanged because no heat flows, so ΔS = 0',
        'The process is nonspontaneous because the gas must do work'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Each molecule now has twice the volume to occupy, so the number of possible arrangements (microstates) increases enormously; by S = k ln W, ΔS > 0. For an ideal gas at constant T there is no heat change (q = 0, ΔH = 0), so this spontaneous process is driven entirely by entropy (slide 14). B and C get W wrong; D is wrong — expansion into a vacuum does no work and happens by itself.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'One mole of an ideal gas doubles its volume at constant temperature. Using S = k ln W (each molecule has twice as many places, so W_final/W_initial = 2^N_A), calculate ΔS. (k = 1.381 × 10⁻²³ J/K, N_A = 6.022 × 10²³; note k × N_A = R = 8.314 J/mol·K)',
      correct: 5.76,
      unit: 'J/K',
      tolerance: 0.02,
      difficulty: 'H',
      hint: 'ΔS = k ln(W_f/W_i) = k ln(2^N_A) = N_A·k·ln 2.',
      explanation: 'ΔS = k ln(W_final/W_initial) = k ln(2^N_A)\n= k × N_A × ln 2\n= (1.381 × 10⁻²³ J/K)(6.022 × 10²³)(0.6931)\n= 8.314 × 0.6931 = 5.76 J/K\nPositive, as expected for a gas spreading into more space.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'Ethanol boils at 78.3 °C with ΔH_vap = 38.6 kJ/mol. Calculate ΔS for vaporizing 1 mol of ethanol at its boiling point.',
      correct: 109.8,
      unit: 'J/(mol·K)',
      tolerance: 0.02,
      difficulty: 'E',
      hint: 'At the boiling point vaporization is reversible: ΔS = ΔH_vap / T_b (J and K).',
      explanation: 'T = 78.3 + 273.15 = 351.45 K\nΔH = 38.6 kJ/mol = 38,600 J/mol\nΔS = ΔH/T = 38,600 / 351.45 = +109.8 J/(mol·K)\n(Like water’s +109 J/mol·K on slide 28 — many liquids have ΔS_vap near 85–110 J/mol·K.) Using 78.3 instead of kelvin gives 493 J/mol·K.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'Water freezes at 0.0 °C; ΔH_fus = +6.01 kJ/mol for melting. Calculate ΔS for FREEZING 1 mol of water at 0.0 °C (watch the sign).',
      correct: -22.0,
      unit: 'J/(mol·K)',
      tolerance: 0.02,
      difficulty: 'E',
      hint: 'Freezing is the reverse of melting, so q = −6010 J/mol.',
      explanation: 'Freezing releases heat: q = −6.01 kJ/mol = −6010 J/mol\nT = 0.0 + 273.15 = 273.15 K\nΔS = q/T = −6010 / 273.15 = −22.0 J/(mol·K)\nNegative: liquid → solid becomes more ordered. (Melting would be +22.0.)'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Which substance has the largest standard molar entropy at 298 K?',
      choices: ['CH₄(g)', 'C₂H₆(g)', 'C₃H₈(g)', 'H₂O(l)'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Among gases, more atoms means more ways to vibrate and rotate → higher S°: CH₄ 186.3 < C₂H₆ 229.2 < C₃H₈ 270.3 J/K·mol (slide 23). H₂O(l) is a liquid (69.95 J/K·mol), far below any of the gases.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'An instant cold pack works by dissolving NH₄NO₃(s) in water; the pack becomes cold and the process is spontaneous. Which set of signs is correct (system = the dissolving salt)?',
      choices: [
        'ΔH > 0, ΔS_surr < 0, ΔS_sys > 0 and large enough that ΔS_univ > 0',
        'ΔH < 0, ΔS_surr > 0, ΔS_sys < 0',
        'ΔH > 0, ΔS_surr > 0, ΔS_univ < 0',
        'ΔH = 0, because dissolving is a physical change'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'The pack gets cold → heat flows into the dissolving salt → endothermic, ΔH > 0 (≈ +25.7 kJ/mol). Then ΔS_surr = −ΔH/T < 0 (≈ −86 J/K·mol). It still happens because the ions spreading through water raise ΔS_sys a lot (≈ +108.7 J/K·mol), so ΔS_univ ≈ +22 J/K·mol > 0 and ΔG = 25.7 − 298(0.1087) ≈ −6.7 kJ < 0. Entropy-driven. B describes an exothermic hot pack; C would be nonspontaneous; D is wrong — physical changes have ΔH too.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'For CaCO₃(s) → CaO(s) + CO₂(g), ΔH° = +179.2 kJ and ΔS° = +160.2 J/K. Above what temperature (in K) does the decomposition become spontaneous under standard conditions?',
      correct: 1119,
      unit: 'K',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'Both positive → spontaneous above T = ΔH°/ΔS° (consistent units).',
      explanation: 'Both ΔH and ΔS are positive → spontaneous at HIGH T.\nT = ΔH°/ΔS° = 179,200 J / 160.2 J/K = 1119 K (≈ 846 °C)\nAbove 1119 K, TΔS > ΔH and ΔG° < 0 — that is why limestone is roasted in a hot kiln to make lime. Not converting kJ → J gives 1.119 K (nonsense).'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'A reaction has ΔH° = −45.0 kJ and ΔS° = −120. J/K. What is ΔG° at 298 K?',
      choices: ['−9.2 kJ', '+35.7 × 10³ kJ', '−80.8 kJ', '+9.2 kJ'],
      correct: 0,
      difficulty: 'M',
      explanation: 'ΔS° = −120. J/K = −0.120 kJ/K\nTΔS° = 298 × (−0.120) = −35.76 kJ\nΔG° = −45.0 − (−35.76) = −9.2 kJ (spontaneous at 298 K)\n+35.7 × 10³ kJ is the J/kJ trap (−45.0 + 298 × 120). −80.8 kJ adds TΔS instead of subtracting it. +9.2 kJ is a sign slip. Since ΔH and ΔS are both negative, this reaction stops being spontaneous above T = 45.0/0.120 = 375 K.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'For 3O₂(g) → 2O₃(g), ΔH° = +285.4 kJ and ΔS° = −137.5 J/K. Which statement is correct?',
      choices: [
        'It is nonspontaneous at all temperatures; its reverse, 2O₃ → 3O₂, is spontaneous at all temperatures',
        'It becomes spontaneous above 2076 K',
        'It becomes spontaneous below 2076 K',
        'It is at equilibrium at 298 K'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'ΔH + and ΔS − → ΔG = ΔH − TΔS = (+) − T(−) = always positive: never spontaneous (ΔG° at 298 K = 285.4 + 298(0.1375) = +326 kJ). The reverse has ΔH − and ΔS + → always spontaneous. 2076 K is just |ΔH/ΔS| — with opposite signs there is no real crossover, so B and C are traps. D would need ΔG° = 0.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'Coupled reactions. Fe₂O₃(s) → 2Fe(s) + 3/2 O₂(g) has ΔG° = +742.2 kJ. CO(g) + ½O₂(g) → CO₂(g) has ΔG° = −257.2 kJ. Calculate ΔG° for the coupled reaction Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g).',
      correct: -29.4,
      unit: 'kJ',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'Multiply the CO equation by 3 (so the 3/2 O₂ cancels), then add.',
      explanation: 'Fe₂O₃ → 2Fe + 3/2 O₂                   ΔG° = +742.2 kJ\n3 × (CO + ½O₂ → CO₂) = 3CO + 3/2 O₂ → 3CO₂   ΔG° = 3(−257.2) = −771.6 kJ\nAdd (3/2 O₂ cancels): Fe₂O₃ + 3CO → 2Fe + 3CO₂\nΔG° = 742.2 − 771.6 = −29.4 kJ → spontaneous. The strongly favorable CO oxidation “drives” the unfavorable reduction of iron oxide. Forgetting the ×3 gives +485.0 kJ.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'The Ka of acetic acid is 1.8 × 10⁻⁵ at 25 °C. Calculate ΔG° (in kJ/mol) for CH₃COOH(aq) + H₂O(l) ⇌ CH₃COO⁻(aq) + H₃O⁺(aq). (R = 8.314 J/mol·K)',
      correct: 27.1,
      unit: 'kJ/mol',
      tolerance: 0.03,
      difficulty: 'M',
      hint: 'ΔG° = −RT ln K; use ln, T in K, and convert J → kJ at the end.',
      explanation: 'T = 298.15 K\nln K = ln(1.8 × 10⁻⁵) = −10.925\nΔG° = −RT ln K = −(8.314)(298.15)(−10.925) = +27,080 J/mol = +27.1 kJ/mol\nPositive ΔG° ↔ K < 1 → reactant-favored, consistent with a weak acid. Using log instead of ln gives +11.8 kJ (wrong).'
    },
    {
      source: 'New',
      type: 'math',
      q: 'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g) at 298 K, ΔG° = −32.8 kJ. Calculate ΔG (in kJ) for a mixture with P(NH₃) = 2.0 atm, P(N₂) = 0.50 atm and P(H₂) = 0.10 atm. Which way does the reaction proceed?',
      correct: -10.5,
      unit: 'kJ',
      tolerance: 0.05,
      difficulty: 'H',
      hint: 'Q = P(NH₃)² / [P(N₂)·P(H₂)³]; ΔG = ΔG° + RT ln Q (RT ln Q in J → kJ).',
      explanation: 'Q = (2.0)² / [(0.50)(0.10)³] = 4.0 / (5.0 × 10⁻⁴) = 8.0 × 10³\nRT ln Q = (8.314 J/mol·K)(298.15 K)(ln 8000) = 2478.8 × 8.987 = 22,280 J = 22.3 kJ\nΔG = ΔG° + RT ln Q = −32.8 + 22.3 = −10.5 kJ\nΔG < 0 → still proceeds forward (toward more NH₃), consistent with Q (8.0 × 10³) < K (5.6 × 10⁵). Forgetting the cube on P(H₂) gives Q = 80 and ΔG = −21.9 kJ.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'For a reaction at 298 K, K = 5.6 × 10⁵. At one moment the reaction mixture has Q = 2.5 × 10³. Which statement is correct?',
      choices: [
        'Q < K, so ΔG < 0 and the reaction proceeds forward (toward products)',
        'Q < K, so ΔG > 0 and the reaction proceeds in reverse',
        'Because K > 1, ΔG = ΔG° for every mixture',
        'The mixture is at equilibrium because ΔG° < 0'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'ΔG = ΔG° + RT ln Q = −RT ln K + RT ln Q = RT ln(Q/K). Q/K < 1 → ln < 0 → ΔG < 0 → forward. B gets the sign wrong. C is wrong: ΔG = ΔG° only when Q = 1 (all standard states). D confuses ΔG° (fixed) with ΔG; equilibrium needs Q = K, i.e. ΔG = 0.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Which statement best distinguishes ΔG° from ΔG?',
      choices: [
        'ΔG° is the free-energy change with every species in its standard state and fixes K; ΔG depends on the current composition (Q) and tells which way the reaction goes from here',
        'ΔG° is measured at 0 K; ΔG is measured at room temperature',
        'ΔG° is always negative; ΔG can be either sign',
        'They are the same quantity written two ways'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'ΔG° is one number per reaction per temperature (all gases 1 bar, solutes 1 M) and equals −RT ln K. ΔG = ΔG° + RT ln Q changes as the mixture changes and is zero at equilibrium. The “°” means standard state, not 0 K (B). ΔG° can be positive (weak acids, ozone formation), so C is wrong. They are equal only when Q = 1 (D).'
    },
    {
      source: 'New',
      type: 'math',
      q: 'Lecture example (slides 53–55): C(graphite) + 2H₂(g) → CH₄(g). ΔfH°(CH₄) = −74.9 kJ/mol; S° (J/K·mol): C(graphite) 5.6, H₂(g) 130.7, CH₄(g) 186.3. Calculate ΔrG° at 298 K.',
      correct: -50.9,
      unit: 'kJ',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'ΔrS° first (products − reactants, with the 2 on H₂), then ΔG° = ΔH° − TΔS° with ΔS in kJ/K.',
      explanation: 'ΔrH° = −74.9 − 0 = −74.9 kJ\nΔrS° = 186.3 − (5.6 + 2 × 130.7) = 186.3 − 267.0 = −80.7 J/K = −0.0807 kJ/K\nΔrG° = −74.9 − (298)(−0.0807) = −74.9 + 24.0 = −50.9 kJ\nIt matches ΔfG°(CH₄) = −50.8 kJ/mol in the slide 57 table. The slide’s red overwrites (−131.1 J/K, −35.9 kJ) come from misprinting S°(graphite) as 56 instead of 5.6 — don’t copy them.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'Using the real values for ammonia synthesis, ΔH° = −92.22 kJ and ΔS° = −198.75 J/K, calculate the equilibrium constant K at 400 K. (R = 8.314 J/mol·K)',
      correct: 45.8,
      unit: '',
      tolerance: 0.06,
      difficulty: 'H',
      hint: 'First ΔG° = ΔH° − TΔS° at 400 K, then ln K = −ΔG°/RT (ΔG° in J).',
      explanation: 'ΔG° = −92.22 − (400)(−0.19875) = −92.22 + 79.50 = −12.72 kJ = −12,720 J\nln K = −ΔG°/RT = 12,720 / (8.314 × 400) = 12,720 / 3325.6 = 3.825\nK = e^3.825 = 45.8\nCompare K = 5.6 × 10⁵ at 298 K: for an exothermic reaction K falls as T rises (Le Chatelier agrees). This is the Exam 1 Q4 reaction with the correct (negative) ΔH.'
    },
    {
      source: 'New',
      type: 'tf',
      q: 'A reaction with ΔG° > 0 produces no products at all.',
      correct: 1,
      difficulty: 'E',
      explanation: 'False. ΔG° > 0 means K < 1 (reactant-favored), not K = 0. Starting from pure reactants, Q = 0 < K, so ΔG = ΔG° + RT ln Q is very negative at first and some product forms until Q = K. Acetic acid (ΔG° = +27 kJ) still ionizes about 1%.'
    },
    {
      source: 'New',
      type: 'short',
      q: 'Water freezes spontaneously at −10 °C even though ΔS(system) is negative for freezing. Explain how this is consistent with the second law, and with ΔG = ΔH − TΔS.',
      answer: 'Freezing has ΔS_sys < 0 (liquid → ordered solid, about −22 J/K·mol) but is exothermic (ΔH ≈ −6.0 kJ/mol). The heat released goes into the surroundings, so ΔS_surr = −ΔH/T = +6010/263 ≈ +22.8 J/K·mol. At −10 °C (263 K) the surroundings gain slightly more entropy than the water loses, so ΔS_univ ≈ +0.8 J/K·mol > 0 and the process is spontaneous. In Gibbs terms this is the ΔH−/ΔS− case: ΔG = ΔH − TΔS is negative only when T < ΔH/ΔS = 6010/22.0 ≈ 273 K, i.e. below 0 °C. Above 0 °C the TΔS term wins, ΔG > 0, and ice melts instead.',
      keyPoints: [
        'ΔS_sys < 0 but freezing is exothermic (ΔH < 0)',
        'ΔS_surr = −ΔH/T is positive and larger at low T',
        'ΔS_univ = ΔS_sys + ΔS_surr > 0 below 0 °C → spontaneous',
        'ΔH−/ΔS− case: spontaneous only below T = ΔH/ΔS ≈ 273 K'
      ],
      difficulty: 'M',
      explanation: 'The second law is about the universe, not the system: a negative ΔS_sys is fine if ΔS_surr makes up for it.'
    },
    {
      source: 'New',
      type: 'short',
      q: 'Tables of ΔfG° are given at 298 K. How would you find ΔrG° for a reaction at 700 K, and why can’t you just use the ΔfG° values?',
      answer: 'ΔG° depends on temperature (G = H − TS), so ΔfG° values are only valid at the temperature they were measured for, 298 K. To get ΔrG° at 700 K: (1) calculate ΔrH° = Σ n ΔfH°(products) − Σ m ΔfH°(reactants); (2) calculate ΔrS° = Σ n S°(products) − Σ m S°(reactants); (3) use ΔrG° = ΔrH° − TΔrS° with T = 700 K and ΔS converted to kJ/K. This assumes ΔH° and ΔS° are roughly constant with temperature, which is a good approximation over moderate ranges.',
      keyPoints: [
        'ΔG° changes with T because of the −TΔS term',
        'ΔfG° tables are only for 298 K',
        'Compute ΔH° and ΔS° from tables, then ΔG° = ΔH° − TΔS° at the new T',
        'Assumes ΔH° and ΔS° do not change much with T'
      ],
      difficulty: 'M',
      explanation: 'This is why the study guide lists two separate ways to compute ΔG°.'
    },
    {
      source: 'New',
      type: 'essay',
      q: 'ESSAY: Thermodynamics and kinetics answer different questions about a reaction. Explain the difference, using an energy diagram, the meaning of “spontaneous,” and at least two examples (such as diamond → graphite and the burning of paper). Why can a reaction with a very negative ΔG° still be unobservably slow, and why can a reaction with ΔG > 0 still be made to happen?',
      answer: 'Thermodynamics compares the starting and ending states of a reaction: through ΔH, ΔS and ΔG = ΔH − TΔS it tells you whether the reaction is spontaneous (ΔG < 0, proceeds without outside assistance), in which direction it goes from a given mixture (sign of ΔG = ΔG° + RT ln Q), and how far it goes (K = e^(−ΔG°/RT)). Kinetics deals with the path between the states: the rate law, the mechanism and the activation energy Ea — the height of the hill on an energy diagram. On the diagram, the vertical difference between reactants and products is the thermodynamic quantity; the barrier between them is the kinetic one, and the two are independent (slide 10).\n\nTherefore a reaction can be thermodynamically favored but kinetically stalled. Diamond → graphite has ΔG° ≈ −2.9 kJ/mol, but breaking and rearranging the diamond network needs a huge Ea, so the rate is essentially zero at room temperature. Paper + O₂ → CO₂ + H₂O has a very negative ΔG°, yet paper sits on a desk indefinitely until a match supplies enough energy to get some molecules over the barrier; then the heat released keeps the reaction going quickly. Catalysts lower Ea and speed reactions up but do not change ΔG° or K.\n\nConversely, ΔG > 0 means a reaction is not spontaneous — it will not happen by itself — but it is not impossible. An outside energy source can do work on the system: electrolysis decomposes water (ΔG° = +237 kJ/mol), charging a battery runs a cell reaction backwards, photosynthesis is powered by light, and coupled reactions (ATP hydrolysis, CO reducing Fe₂O₃) drive unfavorable steps by pairing them with very favorable ones.',
      keyPoints: [
        'Thermodynamics: whether/direction/extent (ΔG, ΔG°, K) — compares initial and final states',
        'Kinetics: rate, mechanism, activation energy — the barrier',
        'Energy diagram: level difference = thermodynamics, hill = kinetics',
        'Diamond → graphite / paper: favored but slow until Ea is overcome; catalysts change rate not K',
        'ΔG > 0 can be driven by outside energy (electrolysis, coupling, light) — not impossible'
      ],
      difficulty: 'H',
      explanation: 'Exam 1 Q7, Q9 and Q16 each test a piece of this essay.'
    },
    {
      source: 'New',
      type: 'essay',
      q: 'ESSAY: Explain how ΔG = ΔH − TΔS decides whether a reaction is spontaneous. Define each term, show how it comes from the second law (ΔS_univ = ΔS_sys + ΔS_surr), describe all four combinations of the signs of ΔH and ΔS with an example of each, explain how to find the temperature at which a reaction switches, and relate ΔG° to the equilibrium constant K.',
      answer: 'ΔH is the enthalpy change (heat at constant pressure; negative = exothermic). ΔS is the entropy change of the system (dispersal of energy and matter; positive = more disorder). T is the absolute temperature in K. ΔG is the Gibbs free-energy change, the maximum useful work available.\n\nDerivation: the second law says a process is spontaneous when ΔS_univ = ΔS_sys + ΔS_surr > 0. The surroundings absorb the heat the system releases, so ΔS_surr = −ΔH_sys/T. Then ΔS_univ = ΔS_sys − ΔH_sys/T; multiplying by −T gives −TΔS_univ = ΔH − TΔS = ΔG. Since T > 0, ΔS_univ > 0 exactly when ΔG < 0. So ΔG < 0 spontaneous, ΔG = 0 equilibrium, ΔG > 0 nonspontaneous (reverse spontaneous).\n\nFour cases: (1) ΔH −, ΔS +: ΔG negative at all T — always spontaneous (K + water, diluting H₂SO₄). (2) ΔH −, ΔS −: spontaneous only at low T, where the favorable ΔH outweighs −TΔS (water freezing below 0 °C; NH₃ synthesis below ≈ 464 K). (3) ΔH +, ΔS +: spontaneous only at high T, where TΔS outweighs ΔH (ice melting above 0 °C; CaCO₃ decomposition above ≈ 1119 K; Fe₂O₃ + C above ≈ 835 K). (4) ΔH +, ΔS −: never spontaneous (3O₂ → 2O₃).\n\nSwitch temperature: set ΔG = 0, so T = ΔH/ΔS (same units, e.g. J and J/K); for case 3 the reaction is spontaneous above this T, for case 2 below it. This assumes ΔH and ΔS are nearly constant with T.\n\nRelation to K: under nonstandard conditions ΔG = ΔG° + RT ln Q. At equilibrium ΔG = 0 and Q = K, so ΔG° = −RT ln K. K > 1 ↔ ΔG° < 0 (product-favored); K = 1 ↔ ΔG° = 0; K < 1 ↔ ΔG° > 0 (reactant-favored). Thermodynamics thus predicts direction and extent but not rate.',
      keyPoints: [
        'Define ΔH, ΔS, T (K) and ΔG; ΔG < 0 spontaneous, = 0 equilibrium, > 0 not',
        'Derivation: ΔS_surr = −ΔH/T → ΔG = −TΔS_univ',
        'Four sign cases with correct temperature behavior and an example each',
        'Crossover T = ΔH/ΔS (unit consistency)',
        'ΔG = ΔG° + RT ln Q; ΔG° = −RT ln K; K > 1 ↔ ΔG° < 0'
      ],
      difficulty: 'H',
      explanation: 'This essay ties together Exam 1 Q3, Q4, Q10, Q12, S3 and S4 — a likely essay prompt for the cumulative final.'
    }
  ]
};
