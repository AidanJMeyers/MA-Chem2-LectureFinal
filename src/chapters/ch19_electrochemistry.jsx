import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic } from '../components/Visual.jsx';
import { GalvanicCell, NernstPlot } from '../components/Diagrams.jsx';

/* ---------- helpers + small inline diagrams (light theme) ---------- */

const AX = '#334155';
const KEY = '#e11d48';
const OK = '#059669';
const DATA = '#0284c7';
const AMBER = '#f59e0b';

const IMG = (f) => `${import.meta.env.BASE_URL}images/ch19_electrochem/${f}`;

/** Potential ladder: reduction half-reactions from most positive (top) to most negative (bottom). */
function PotentialLadder({ maxWidth = 560 }) {
  const rows = [
    ['+2.87', 'F₂(g) + 2e⁻', '2 F⁻(aq)'],
    ['+1.36', 'Cl₂(g) + 2e⁻', '2 Cl⁻(aq)'],
    ['+0.80', 'Ag⁺(aq) + e⁻', 'Ag(s)'],
    ['+0.34', 'Cu²⁺(aq) + 2e⁻', 'Cu(s)'],
    ['0.00', '2 H⁺(aq) + 2e⁻', 'H₂(g)'],
    ['−0.44', 'Fe²⁺(aq) + 2e⁻', 'Fe(s)'],
    ['−0.76', 'Zn²⁺(aq) + 2e⁻', 'Zn(s)'],
    ['−1.66', 'Al³⁺(aq) + 3e⁻', 'Al(s)'],
    ['−3.05', 'Li⁺(aq) + e⁻', 'Li(s)']
  ];
  const Y = (i) => 62 + i * 34;
  const mid = (Y(0) + Y(8)) / 2;
  return (
    <svg viewBox="0 0 560 385" width="100%" style={{ maxWidth }} role="img" aria-label="Potential ladder of standard reduction potentials">
      <defs>
        <marker id="ch19-lad-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={KEY} /></marker>
        <marker id="ch19-lad-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={DATA} /></marker>
        <marker id="ch19-lad-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#64748b" /></marker>
      </defs>
      <text x="280" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill={AX}>Reduction half-reactions, most positive E° at the top</text>
      <text x="100" y="44" textAnchor="end" fontSize="11" fontWeight="700" fill={AX}>E° (V)</text>
      <text x="112" y="44" fontSize="11" fontWeight="700" fill={KEY}>oxidizing agents</text>
      <text x="280" y="44" fontSize="11" fontWeight="700" fill={DATA}>reducing agents</text>
      {rows.map((r, i) => (
        <g key={i}>
          {i === 4 && <rect x="64" y={Y(i) - 15} width="320" height="21" fill="#fef9c3" />}
          <text x="100" y={Y(i)} textAnchor="end" fontSize="12" fill={AX}>{r[0]}</text>
          <text x="112" y={Y(i)} fontSize="12" fill={AX}>{r[1]}</text>
          <text x="248" y={Y(i)} fontSize="12" fill={AX}>→</text>
          <text x="280" y={Y(i)} fontSize="12" fill={AX}>{r[2]}</text>
        </g>
      ))}
      <line x1="36" y1={Y(8)} x2="36" y2={Y(0) - 12} stroke={KEY} strokeWidth="3" markerEnd="url(#ch19-lad-r)" />
      <text x="22" y={mid} textAnchor="middle" fontSize="11" fill={KEY} fontWeight="600" transform={`rotate(-90 22 ${mid})`}>stronger oxidizing agents (top-left)</text>
      <line x1="410" y1={Y(0) - 12} x2="410" y2={Y(8)} stroke={DATA} strokeWidth="3" markerEnd="url(#ch19-lad-b)" />
      <text x="428" y={mid} textAnchor="middle" fontSize="11" fill={DATA} fontWeight="600" transform={`rotate(90 428 ${mid})`}>stronger reducing agents (bottom-right)</text>
      <line x1="150" y1={Y(3) + 5} x2="290" y2={Y(6) - 14} stroke="#64748b" strokeDasharray="5 4" strokeWidth="1.5" markerEnd="url(#ch19-lad-g)" />
      <text x="280" y={Y(8) + 36} textAnchor="middle" fontSize="11" fill="#475569">Dashed arrow: Cu²⁺ (northwest) + Zn (southeast) → Cu + Zn²⁺, E° = 0.34 − (−0.76) = +1.10 V</text>
    </svg>
  );
}

/** Triangle linking E°, ΔG° and K. */
function ThermoTriangle({ maxWidth = 520 }) {
  const V = { G: [260, 52], E: [86, 248], K: [434, 248] };
  const corners = [['G', 'ΔG°', KEY], ['E', 'E°', DATA], ['K', 'K', OK]];
  return (
    <svg viewBox="0 0 520 320" width="100%" style={{ maxWidth }} role="img" aria-label="Triangle relating E°, ΔG° and K">
      <polygon points="260,52 86,248 434,248" fill="#f8fafc" stroke={AX} strokeWidth="2" />
      {corners.map(([k, lab, c]) => (
        <g key={k}>
          <circle cx={V[k][0]} cy={V[k][1]} r="26" fill="white" stroke={c} strokeWidth="3" />
          <text x={V[k][0]} y={V[k][1] + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill={c}>{lab}</text>
        </g>
      ))}
      <text x="158" y="140" textAnchor="end" fontSize="13" fontWeight="600" fill={AX}>ΔG° = −nFE°</text>
      <text x="362" y="140" fontSize="13" fontWeight="600" fill={AX}>ΔG° = −RT ln K</text>
      <text x="260" y="284" textAnchor="middle" fontSize="13" fontWeight="600" fill={AX}>log K = nE°/0.0592   (ln K = nE°/0.0257)</text>
      <text x="260" y="176" textAnchor="middle" fontSize="11.5" fill={OK} fontWeight="700">{'E° > 0  ⇔  ΔG° < 0  ⇔  K > 1'}</text>
      <text x="260" y="192" textAnchor="middle" fontSize="11" fill={OK}>product-favored (spontaneous)</text>
      <text x="260" y="216" textAnchor="middle" fontSize="11.5" fill={KEY} fontWeight="700">{'E° < 0  ⇔  ΔG° > 0  ⇔  K < 1'}</text>
      <text x="260" y="232" textAnchor="middle" fontSize="11" fill={KEY}>reactant-favored (needs electrolysis)</text>
      <text x="260" y="310" textAnchor="middle" fontSize="10.5" fill="#64748b">n = mol e⁻ transferred · F = 96,500 C/mol e⁻ · R = 8.314 J/mol·K · T in kelvin</text>
    </svg>
  );
}

/** Electrolytic cell for molten NaCl — polarity reversed from a galvanic cell. */
function ElectrolysisCell({ maxWidth = 520 }) {
  return (
    <svg viewBox="0 0 520 350" width="100%" style={{ maxWidth }} role="img" aria-label="Electrolytic cell for molten sodium chloride">
      <defs>
        <marker id="ch19-el-e" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={AMBER} /></marker>
      </defs>
      <rect x="195" y="16" width="130" height="44" rx="6" fill="#fef3c7" stroke={AX} strokeWidth="2" />
      <text x="260" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill={AX}>DC power supply</text>
      <text x="260" y="52" textAnchor="middle" fontSize="10" fill="#92400e">(must supply ≥ 4.07 V)</text>
      <circle cx="186" cy="38" r="9" fill="#fee2e2" stroke={KEY} />
      <text x="186" y="43" textAnchor="middle" fontSize="13" fontWeight="700" fill={KEY}>+</text>
      <circle cx="334" cy="38" r="9" fill="#e0f2fe" stroke={DATA} />
      <text x="334" y="43" textAnchor="middle" fontSize="13" fontWeight="700" fill={DATA}>−</text>
      <path d="M177,38 L140,38 L140,112" fill="none" stroke={AX} strokeWidth="2" />
      <path d="M343,38 L380,38 L380,112" fill="none" stroke={AX} strokeWidth="2" />
      <line x1="124" y1="104" x2="124" y2="56" stroke={AMBER} strokeWidth="2.5" markerEnd="url(#ch19-el-e)" />
      <text x="116" y="84" textAnchor="end" fontSize="11" fill="#b45309" fontWeight="600">e⁻ pulled out</text>
      <line x1="396" y1="56" x2="396" y2="104" stroke={AMBER} strokeWidth="2.5" markerEnd="url(#ch19-el-e)" />
      <text x="404" y="84" fontSize="11" fill="#b45309" fontWeight="600">e⁻ pushed in</text>
      <path d="M60,135 L60,262 Q60,276 74,276 L446,276 Q460,276 460,262 L460,135" fill="#fef9c3" stroke={AX} strokeWidth="2" />
      <rect x="128" y="112" width="24" height="128" fill="#94a3b8" stroke={AX} />
      <rect x="368" y="112" width="24" height="128" fill="#94a3b8" stroke={AX} />
      {[0, 1, 2].map((i) => <circle key={i} cx={162 + i * 6} cy={196 - i * 22} r="4" fill="none" stroke="#65a30d" strokeWidth="1.5" />)}
      <text x="174" y="132" fontSize="11" fill="#4d7c0f" fontWeight="600">Cl₂(g)</text>
      <text x="360" y="232" textAnchor="end" fontSize="11" fill="#475569" fontWeight="600">Na(l)</text>
      <text x="200" y="186" fontSize="12" fill={KEY} fontWeight="600">Cl⁻ ← to the anode</text>
      <text x="214" y="216" fontSize="12" fill={OK} fontWeight="600">Na⁺ → to the cathode</text>
      <text x="260" y="266" textAnchor="middle" fontSize="11" fill="#92400e">molten NaCl: only Na⁺ and Cl⁻ (no water to compete)</text>
      <text x="140" y="298" textAnchor="middle" fontSize="12" fontWeight="700" fill={KEY}>ANODE (+) · oxidation</text>
      <text x="140" y="315" textAnchor="middle" fontSize="11" fill="#475569">2Cl⁻ → Cl₂(g) + 2e⁻</text>
      <text x="380" y="298" textAnchor="middle" fontSize="12" fontWeight="700" fill={OK}>CATHODE (−) · reduction</text>
      <text x="380" y="315" textAnchor="middle" fontSize="11" fill="#475569">Na⁺ + e⁻ → Na(l)</text>
      <text x="260" y="340" textAnchor="middle" fontSize="11" fill={AX}>E°cell = −2.71 − (+1.36) = −4.07 V → non-spontaneous; apply ≥ 4.07 V</text>
    </svg>
  );
}

const H = ({ children }) => <p className="font-semibold text-slate-800 mt-4">{children}</p>;

export default {
  id: 19,
  label: 'Ch 19',
  longLabel: 'Chapter 19',
  title: 'Electrochemistry',
  subtitle: 'Electron-transfer reactions: redox, voltaic cells, E°, Nernst, batteries, electrolysis',
  objective:
    'Electrochemistry is the chemistry of electron-transfer (redox) reactions: harnessing spontaneous ones to make electricity (voltaic cells, batteries) and using electricity to force non-spontaneous ones (electrolysis). The final asks you to assign oxidation numbers and name agents, balance redox equations in acid and base, read cell diagrams and notation, calculate E°cell from reduction potentials, move between E°, ΔG° and K, use the Nernst equation, and do Faraday’s-law calculations — Exam 3 Q15–Q29 all came from this chapter.',
  blocks: [
    /* ------------------------------------------------------------------ 1 */
    {
      id: 'redox-basics',
      title: 'Redox basics — oxidation numbers, oxidation vs reduction, and agents',
      subtitle: 'Who loses electrons, who gains them, and who gets called the “agent”',
      images: [
        { src: 'ch19_electrochem/19a_redox_terminology_slide004.png', alt: 'Slide defining oxidation, reduction, oxidizing agent and reducing agent', caption: 'Lecture slide 4 — the four definitions the whole chapter rests on.' },
        { src: 'ch19_electrochem/19a_direct_redox_zn_cu_slide022.png', alt: 'Zinc strip in a Cu2+ solution with the oxidation and reduction half-reactions', caption: 'Lecture slide 22 — zinc dropped straight into Cu²⁺: electrons move directly, so no useful current.' }
      ],
      content: (
        <>
          <p>
            Electrochemistry is the study of <strong>electron-transfer reactions</strong>, also called <strong>oxidation–reduction</strong> or
            <strong> redox</strong> reactions. Some redox reactions are spontaneous and can be harnessed to <em>generate</em> an electric current
            (a battery); others can be <em>forced</em> to happen by pushing a current through them (electrolysis). Slide 5 lists the
            applications: batteries, corrosion (rust), industrial production of Cl₂, NaOH, F₂ and aluminum, and biological electron transfer (the
            heme group). Before any of that, you need to be able to look at a reaction and say who lost electrons and who gained them.
          </p>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>Oxidation</strong> — loss of electron(s); the species’ <em>oxidation number increases</em>. Example: Zn → Zn²⁺ + 2e⁻ (0 → +2).</li>
            <li><strong>Reduction</strong> — gain of electron(s); the <em>oxidation number decreases</em>. It is called “reduced” because adding negative electrons lowers the number. Example: Cu²⁺ + 2e⁻ → Cu (+2 → 0).</li>
            <li><strong>Oxidizing agent</strong> — the electron <em>acceptor</em>. It makes something else get oxidized, and is itself <strong>reduced</strong>.</li>
            <li><strong>Reducing agent</strong> — the electron <em>donor</em>. It makes something else get reduced, and is itself <strong>oxidized</strong>.</li>
          </ul>
          <p>
            In every redox reaction one species is oxidized and another is reduced — neither can happen alone — and the total number of electrons
            lost must equal the total number gained (slide 11). That is why redox equations have to be balanced for both mass <em>and</em> charge.
          </p>
          <Mnemonic title="OIL RIG / LEO says GER" means="Oxidation = losing electrons (oxidation number up); reduction = gaining electrons (oxidation number down); one side’s loss is always the other side’s gain.">
            The roughneck gets home after three weeks on the <strong>OIL RIG</strong> and loses his load in about four seconds — <strong>O</strong>xidation
            <strong> I</strong>s <strong>L</strong>osing. Whoever’s on the receiving end gains it — <strong>R</strong>eduction <strong>I</strong>s
            <strong> G</strong>aining. Or: <strong>LEO</strong> the horny lion says <strong>GER</strong> — Lose Electrons = Oxidation, Gain Electrons =
            Reduction. Nobody blows a load into thin air: every electron lost is caught by somebody.
          </Mnemonic>

          <H>Assigning oxidation numbers</H>
          <p>
            An <strong>oxidation number</strong> is the charge an atom would have if every bond were ionic. It is bookkeeping, not a real charge,
            but it tells you instantly whether electrons moved: if no oxidation number changes, the reaction is not redox (acid–base and
            precipitation reactions, for example). Apply these rules in order — an earlier rule wins a conflict:
          </p>
          <Table
            headers={['Rule', 'Example']}
            rows={[
              ['1. An uncombined element is 0', 'Fe(s), Cu(s), O₂, Cl₂, H₂ → 0'],
              ['2. A monatomic ion = its charge', 'Na⁺ = +1, Cl⁻ = −1, Fe³⁺ = +3'],
              ['3. In compounds F is −1; group 1 metals +1; group 2 metals +2; Al +3', 'NaF: Na +1, F −1'],
              ['4. H is +1 with nonmetals (−1 in metal hydrides)', 'H₂O, H⁺: +1; NaH: H −1'],
              ['5. O is −2 (−1 in peroxides)', 'MnO₂: O −2; H₂O₂: O −1'],
              ['6. Other halogens are −1 unless bonded to O or a more electronegative halogen', 'Cl⁻: −1, but in ClO⁻ Cl is +1'],
              ['7. The sum is 0 for a neutral compound and equals the charge for a polyatomic ion', 'MnO₄⁻: Mn + 4(−2) = −1']
            ]}
          />
          <Worked
            title="Worked example — oxidation numbers (includes Exam 3 Q21)"
            steps={[
              'MnO₄⁻: x + 4(−2) = −1 → x = +7 for Mn.',
              'Fe₂O₃: 2x + 3(−2) = 0 → 2x = +6 → x = +3 per Fe. Divide by the number of Fe atoms! In Fe₂O₃ + 3CO → 2Fe + 3CO₂, iron goes +3 → 0 (reduced), and C goes +2 → +4, so CO is the reducing agent (Exam 3 Q21).',
              'Cr₂O₇²⁻: 2x + 7(−2) = −2 → 2x = +12 → x = +6 per Cr.',
              'ClO⁻ (hypochlorite): x + (−2) = −1 → x = +1. Cl⁻ is −1, so ClO⁻ → Cl⁻ is a 2-electron reduction.',
              'Pb(OH)₄²⁻: x + 4(−2) + 4(+1) = −2 → x = +2; in PbO₂ Pb is +4 (Exam 3 Q15).'
            ]}
            answer="Mn +7 · Fe +3 · Cr +6 · Cl +1 · Pb +2 → +4"
          />
          <Worked
            title="Worked example — find the oxidizing and reducing agents (Exam 3 Q17)"
            given="4H⁺(aq) + 2Cl⁻(aq) + MnO₂(s) → Cl₂(g) + Mn²⁺(aq) + 2H₂O(l)"
            steps={[
              'Cl: −1 in Cl⁻ → 0 in Cl₂. The number went UP → Cl⁻ lost electrons → oxidized → Cl⁻ is the REDUCING agent.',
              'Mn: +4 in MnO₂ → +2 in Mn²⁺. The number went DOWN → MnO₂ gained electrons → reduced → MnO₂ is the OXIDIZING agent.',
              'H stays +1 and O stays −2, so H⁺ is not an agent; it just ends up in water.',
              'Electron check: 2 Cl⁻ lose 2 e⁻ in total and one Mn gains 2 e⁻. Lost = gained ✔'
            ]}
            answer="Reducing agent: Cl⁻ · Oxidizing agent: MnO₂"
          />
          <Callout kind="warn" title="Traps">
            Agents are always <em>reactants</em> (left side). A product such as Cl₂ or Mn²⁺ is never “the reducing agent.” Read the verb: “is
            oxidized” describes the reducing agent; “is reduced” describes the oxidizing agent. For formulas with several atoms of the same element
            (Fe₂O₃, Cr₂O₇²⁻), divide the total by the number of atoms — the +6 choice on Exam 3 Q21 is exactly that mistake.
          </Callout>
          <p>
            Slide 22 shows the simplest redox reaction you can watch: put a zinc strip in blue Cu²⁺ solution and copper metal plates onto the zinc
            while the zinc dissolves, Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). Electrons pass straight from Zn atoms to Cu²⁺ ions at the metal surface,
            so the energy is lost as heat and there is no useful current. To harness it, the oxidizing and reducing agents must be kept apart so the
            electrons are forced through a wire. That device is a voltaic cell (block 3).
          </p>
          <Mnemonic title="Oxidizing agent vs reducing agent" means="Oxidizing agent = electron acceptor, itself reduced; reducing agent = electron donor, itself oxidized.">
            A cock-blocker blocks <em>other</em> people’s cocks, never his own. Agents work the same way: the <strong>oxidizing agent</strong>
            oxidizes somebody else by stealing their electrons, so it ends up <strong>reduced</strong>; the <strong>reducing agent</strong> reduces
            somebody else by giving its electrons away, so it ends up <strong>oxidized</strong>.
          </Mnemonic>
          <ExamTip>
            Exam 3 Q21 asked for iron’s original and final oxidation numbers in Fe₂O₃ + 3CO → 2Fe + 3CO₂ (+3 → 0), and Q17 asked for the reducing
            agent in 4H⁺ + 2Cl⁻ + MnO₂ → Cl₂ + Mn²⁺ + 2H₂O (Cl⁻). The question bank’s “best oxidizing/reducing agent” items (Q6–Q9) build on the
            same definitions.
          </ExamTip>
        </>
      )
    },
    /* ------------------------------------------------------------------ 2 */
    {
      id: 'balancing',
      title: 'Balancing redox equations — the half-reaction method in acid and base',
      subtitle: 'H₂O for oxygen, H⁺ for hydrogen, electrons for charge, then OH⁻ if it’s basic',
      images: [
        { src: 'ch19_electrochem/19b_balancing_algorithm_slide021.png', alt: 'Figure 19.9 flowchart: eight steps for balancing redox reactions in acidic solution', caption: 'Lecture slide 21 — the book’s eight-step algorithm (Figure 19.9) for acidic solution.' },
        { src: 'ch19_electrochem/19b_vo2_zn_balanced_slide018.png', alt: 'Balancing VO2+ + Zn in acid: charge balance, multiplying, adding half-reactions', caption: 'Lecture slide 18 — VO₂⁺ + Zn in acid: balance charge with electrons, multiply, add.' }
      ],
      content: (
        <>
          <p>
            Many redox equations cannot be balanced by inspection because H⁺, OH⁻ and H₂O take part (slide 15: purple MnO₄⁻ is decolorized by Fe²⁺).
            The <strong>half-reaction method</strong> splits the reaction into an oxidation half and a reduction half, balances each one for atoms
            and charge separately, then scales them so the electrons lost equal the electrons gained. The number of electrons that cancel is
            <strong> n</strong> — the same n you need later in ΔG° = −nFE° and in the Nernst equation, so this is not just busywork.
          </p>
          <p>
            The instructor’s algorithm (concept review). He balances charge <em>after</em> O and H, which is slightly different from the book’s order
            on slide 21, but it gives the same answer:
          </p>
          <ol className="list-decimal ml-6 text-sm space-y-1">
            <li>Check that it is redox: assign oxidation numbers; something must change.</li>
            <li>Split the equation into an oxidation half-reaction and a reduction half-reaction.</li>
            <li>Balance atoms other than O and H.</li>
            <li>Balance O by adding H₂O to the side that needs oxygen.</li>
            <li>Balance H by adding H⁺ to the opposite side.</li>
            <li>Balance charge by adding electrons to the more positive side.</li>
            <li>Multiply the half-reactions so both have the same number of electrons.</li>
            <li>Add the half-reactions and cancel anything that appears on both sides (the electrons must cancel completely).</li>
            <li>If the solution is basic: add one OH⁻ to BOTH sides for every H⁺, combine H⁺ + OH⁻ → H₂O, and cancel waters.</li>
          </ol>
          <Eq note="Then, in base only: add OH⁻ to both sides to turn every H⁺ into H₂O.">O → add H₂O · H → add H⁺ · charge → add e⁻ (to the more positive side)</Eq>
          <Mnemonic title="Balancing a half-reaction" means="Balance O with H₂O, then H with H⁺, then charge with e⁻; in base add OH⁻ to both sides; never use O₂, O, O²⁻, H₂ or H atoms.">
            Get it <strong>WET</strong>, get it <strong>HORNY</strong>, then <strong>ELECTRIFY</strong> it: H₂O for the oxygens, H⁺ for the
            hydrogens, e⁻ for the charge. In basic solution you have to <strong>pull out</strong>: add an OH⁻ for every H⁺ on both sides and let
            them turn into water. And never use naked O₂ or H₂ to balance — that’s cheating.
          </Mnemonic>
          <Worked
            title="Worked example 1 — MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ in ACID (slides 15 and 20)"
            steps={[
              'Oxidation numbers: Mn +7 → +2 (reduced); Fe +2 → +3 (oxidized).',
              'Oxidation half: Fe²⁺ → Fe³⁺ + e⁻ (charge: +2 = +3 − 1 ✔).',
              'Reduction half, O: MnO₄⁻ → Mn²⁺ + 4 H₂O (4 O each side).',
              'H: MnO₄⁻ + 8 H⁺ → Mn²⁺ + 4 H₂O (8 H each side).',
              'Charge: left = −1 + 8 = +7, right = +2 → add 5 e⁻ to the left: MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O.',
              'Match electrons: multiply the iron half by 5 → 5 Fe²⁺ → 5 Fe³⁺ + 5 e⁻.',
              'Add and cancel the 5 e⁻: MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O.',
              'Check charge: −1 + 10 + 8 = +17 on the left; +2 + 15 = +17 on the right ✔. Here n = 5.'
            ]}
            answer="MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O"
          />
          <Worked
            title="Worked example 2 — the same reaction in BASE"
            steps={[
              'Start from the acid answer: MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O.',
              'There are 8 H⁺, so add 8 OH⁻ to BOTH sides.',
              'Left side: 8 H⁺ + 8 OH⁻ = 8 H₂O → MnO₄⁻ + 5 Fe²⁺ + 8 H₂O → Mn²⁺ + 5 Fe³⁺ + 4 H₂O + 8 OH⁻.',
              'Cancel 4 H₂O from each side.',
              'Check charge: −1 + 10 = +9 on the left; +2 + 15 − 8 = +9 on the right ✔. No H⁺ remains.'
            ]}
            answer="MnO₄⁻ + 5 Fe²⁺ + 4 H₂O → Mn²⁺ + 5 Fe³⁺ + 8 OH⁻"
          />
          <Worked
            title="Worked example 3 — Exam 3 Q15: Pb(OH)₄²⁻ + ClO⁻ → PbO₂ + Cl⁻ (basic)"
            steps={[
              'Oxidation numbers: Pb +2 → +4 (oxidized, 2 e⁻); Cl +1 → −1 (reduced, 2 e⁻).',
              'Oxidation: Pb(OH)₄²⁻ → PbO₂ + 2 H₂O (O: 4 = 4; H: 4 = 4). Charge −2 → 0, so add 2 e⁻ on the right: Pb(OH)₄²⁻ → PbO₂ + 2 H₂O + 2 e⁻.',
              'Reduction: ClO⁻ → Cl⁻ + H₂O (O); add 2 H⁺ on the left (H); add 2 e⁻ on the left (charge): ClO⁻ + 2 H⁺ + 2 e⁻ → Cl⁻ + H₂O.',
              'Electrons already match (2 and 2). Add: Pb(OH)₄²⁻ + ClO⁻ + 2 H⁺ → PbO₂ + Cl⁻ + 3 H₂O.',
              'Base: add 2 OH⁻ to both sides → Pb(OH)₄²⁻ + ClO⁻ + 2 H₂O → PbO₂ + Cl⁻ + 3 H₂O + 2 OH⁻; cancel 2 H₂O.',
              'Check charge: −2 − 1 = −3 on the left; −1 − 2 = −3 on the right ✔'
            ]}
            answer="Pb(OH)₄²⁻ + ClO⁻ → PbO₂ + Cl⁻ + 2 OH⁻ + H₂O — 2 OH⁻ and 2 electrons (choice A)"
          />
          <Table
            headers={['Book example (slides 17–18): VO₂⁺ + Zn in acid', 'Result']}
            rows={[
              ['Oxidation', 'Zn → Zn²⁺ + 2e⁻'],
              ['Reduction: H₂O for O, H⁺ for H, e⁻ for charge', 'VO₂⁺ + 2 H⁺ + e⁻ → VO²⁺ + H₂O'],
              ['Multiply the reduction by 2 to use 2 e⁻', '2 VO₂⁺ + 4 H⁺ + 2 e⁻ → 2 VO²⁺ + 2 H₂O'],
              ['Add', 'Zn + 4 H⁺ + 2 VO₂⁺ → Zn²⁺ + 2 VO²⁺ + 2 H₂O']
            ]}
          />
          <Callout kind="danger" title="Never do this (slide 19)">
            Never add O₂, O atoms or O²⁻ to balance oxygen, and never add H₂ or H atoms to balance hydrogen — use H₂O and H⁺ (then OH⁻ in base).
            Never leave H⁺ in an answer for a basic solution or OH⁻ in an answer for an acidic one (question-bank Q1 choice e and Q2 choice e are
            exactly these traps). The electrons must cancel completely. Always finish by checking atoms AND total charge.
          </Callout>
          <Callout kind="tip" title="Shortcut for multiple-choice balancing">
            You rarely need to balance from scratch on an MCQ. (1) Cross out any choice with the wrong ion for the medium (H⁺ in base, OH⁻ in acid,
            O²⁻ anywhere). (2) Check electrons: the coefficients must make e⁻ lost = e⁻ gained (3 Ni each losing 2 = 6 = 2 Cr each gaining 3).
            (3) Check that the total charge is the same on both sides.
          </Callout>
          <ExamTip>
            Exam 3 Q15 gave Pb(OH)₄²⁻ + ClO⁻ → PbO₂ + Cl⁻ + OH⁻ + H₂O and asked for the OH⁻ coefficient and the number of electrons transferred
            (2 and 2). The question bank has one basic (Q1, ClO⁻ + Cr(OH)₃) and one acidic (Q2, Cr₂O₇²⁻ + Ni) balancing MCQ, and the concept
            review’s first chapter goal is balancing in acid or base, so expect at least one on the final.
          </ExamTip>
        </>
      )
    },
    /* ------------------------------------------------------------------ 3 */
    {
      id: 'voltaic-cells',
      title: 'Voltaic (galvanic) cells — anatomy, electron and ion flow, cell notation',
      subtitle: 'Anode, cathode, salt bridge, and how to write the cell on one line',
      images: [
        { src: 'ch19_electrochem/19c_galvanic_cell_slide025.png', alt: 'Zn/Cu galvanic cell: Zn anode negative oxidation, Cu cathode positive reduction, electrons through the wire, salt bridge ions', caption: 'Lecture slide 25 — the Zn/Cu galvanic cell with every label you need.' },
        { src: 'ch19_electrochem/19c_cell_notation_slide029.png', alt: 'Shorthand notation Zn(s) | Zn2+(aq) || Cu2+(aq) | Cu(s) with phase boundaries and salt bridge labelled', caption: 'Lecture slide 29 — shorthand cell notation: anode on the left, cathode on the right.' }
      ],
      content: (
        <>
          <p>
            A <strong>voltaic</strong> (or <strong>galvanic</strong>) cell keeps the oxidizing agent and the reducing agent apart so that electrons
            have to travel through an external wire, where they can do work (light a bulb, run a phone). It runs on a <em>spontaneous</em>
            (product-favored) reaction. A group of such cells connected together is a <strong>battery</strong>. (The names honor Alessandro Volta
            and Luigi Galvani, slide 7.) The parts:
          </p>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Two <strong>half-cells</strong>, each with an <strong>electrode</strong> (a conductor, often the metal itself) dipping into a solution of its ions.</li>
            <li>The <strong>anode</strong> — the electrode where oxidation happens. The <strong>cathode</strong> — the electrode where reduction happens.</li>
            <li>An external <strong>wire</strong> (usually with a voltmeter) that carries electrons from the anode to the cathode.</li>
            <li>A <strong>salt bridge</strong> — a tube of an unreactive electrolyte such as KNO₃, NaNO₃ or KCl — that lets <em>ions</em> move between the compartments.</li>
          </ul>
          <Figure caption="Zn | Zn²⁺ || Cu²⁺ | Cu: zinc is oxidized at the anode (−), electrons travel through the wire, Cu²⁺ is reduced at the cathode (+). E° = 1.10 V.">
            <GalvanicCell />
          </Figure>
          <Table
            headers={['', 'Anode', 'Cathode']}
            rows={[
              ['Half-reaction', 'Oxidation (Zn → Zn²⁺ + 2e⁻)', 'Reduction (Cu²⁺ + 2e⁻ → Cu)'],
              ['Sign in a voltaic cell', 'Negative (−): source of electrons', 'Positive (+): sink for electrons'],
              ['Mass of a metal electrode', 'Decreases (metal dissolves)', 'Increases (metal plates out)'],
              ['Ions it attracts from the salt bridge', 'Anions', 'Cations'],
              ['Agent found there', 'Reducing agent', 'Oxidizing agent'],
              ['Position on the E° table', 'Lower (more negative E°)', 'Higher (more positive E°)']
            ]}
          />
          <Mnemonic title="An Ox, Red Cat" means="Oxidation always at the anode (it loses mass; the reducing agent lives there); reduction always at the cathode (it gains mass) — in every kind of cell.">
            <strong>AN OX</strong> takes a giant dump at the <strong>AN</strong>ode (<strong>OX</strong>idation) — the anode loses mass as the metal
            dissolves. The <strong>RED CAT</strong> gets fed at the <strong>CAT</strong>hode (<strong>RED</strong>uction) — fat cat, gains mass as
            metal plates on. Slide 31’s version: Anode and Oxidation both start with vowels; Cathode and Reduction both start with consonants.
          </Mnemonic>
          <p>
            <strong>Why the salt bridge?</strong> As the cell runs, the anode compartment fills with new cations (Zn²⁺) while the cathode compartment
            loses cations (Cu²⁺) and is left with extra anions (SO₄²⁻). Within a fraction of a second that charge imbalance would stop the electron
            flow. The salt bridge fixes it: <strong>anions migrate toward the anode</strong> and <strong>cations migrate toward the cathode</strong>,
            keeping both solutions electrically neutral and completing the circuit. Its ions are chosen because they do not react. The salt bridge
            carries <em>ions only, never electrons</em>.
          </p>
          <Mnemonic title="Electron flow" means="In the external wire, electrons flow from anode to cathode (− to + in a voltaic cell); the salt bridge carries ions, not electrons.">
            Electrons go alphabetical — from the <strong>A</strong>ss to the <strong>C</strong>rotch: <strong>A</strong>node → <strong>C</strong>athode,
            through the outside wire only. They never take the salt bridge; that’s the ions’ road.
          </Mnemonic>
          <Mnemonic title="Salt-bridge ion migration" means="Anions migrate toward the anode, cations toward the cathode, keeping each compartment neutral.">
            <strong>AN</strong>ions screw the <strong>AN</strong>ode, <strong>CAT</strong>ions screw the <strong>CAT</strong>hode — each one only
            hooks up with the electrode that shares its first letters.
          </Mnemonic>
          <Worked
            title="Worked example — what changes over time in a Zn/Cu cell (question-bank Q3)"
            given="Zn | Zn²⁺, NO₃⁻ (half-cell I) — KCl salt bridge — Cu²⁺, SO₄²⁻ | Cu (half-cell II); the diagram shows electrons leaving the Zn."
            steps={[
              'Electrons leave Zn, so Zn is the anode (oxidation): Zn → Zn²⁺ + 2e⁻. In half-cell I, [Zn²⁺] rises and the Zn electrode loses mass.',
              'Cu is the cathode (reduction): Cu²⁺ + 2e⁻ → Cu. In half-cell II, [Cu²⁺] falls and the Cu electrode gains mass.',
              'Half-cell I is gaining positive charge, so Cl⁻ from the bridge flows in (anions → anode).',
              'Half-cell II is losing positive charge, so K⁺ from the bridge flows in (cations → cathode): [K⁺] in half-cell II increases.'
            ]}
            answer="Half-cell II: [Cu²⁺] decreases and [K⁺] increases"
          />

          <H>Cell (line) notation</H>
          <p>Drawing beakers takes too long, so cells are written in one line (slide 29). The anode half-cell goes on the left, the cathode half-cell on the right:</p>
          <Eq note="| = phase boundary · || = salt bridge · electrons flow left → right">anode | anode solution || cathode solution | cathode</Eq>
          <Eq>Zn(s) | Zn²⁺(aq, 1.0 M) || Cu²⁺(aq, 1.0 M) | Cu(s)</Eq>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>Start at the anode electrode and work outward through every phase to the salt bridge; then go from the bridge inward to the cathode electrode.</li>
            <li>A single line | separates different phases (solid | solution | gas). Species in the same phase are separated by a comma: Fe³⁺(aq), Fe²⁺(aq).</li>
            <li>Concentrations or pressures go in parentheses.</li>
            <li>If a half-reaction has no solid conductor (H₂/H⁺, Fe³⁺/Fe²⁺, Sn⁴⁺/Sn²⁺), add an <strong>inert electrode</strong> such as Pt or graphite at the outer end; it carries electrons but does not react.</li>
            <li>Some exam items use slashes: “Mg / Mg²⁺(aq) // Zn²⁺(aq) / Zn” (Exam 3 Q27) means exactly the same thing.</li>
          </ul>
          <Table
            headers={['Reaction', 'Cell notation']}
            rows={[
              ['Zn + Cu²⁺ → Zn²⁺ + Cu', 'Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)'],
              ['Cu + 2Ag⁺ → Cu²⁺ + 2Ag (concept review)', 'Cu(s) | Cu²⁺(aq, 1.0 M) || Ag⁺(aq, 1.0 M) | Ag(s)'],
              ['Fe + Cu²⁺ → Fe²⁺ + Cu (bank Q4)', 'Fe(s) | Fe²⁺(aq) || Cu²⁺(aq) | Cu(s)'],
              ['H₂ + Sn⁴⁺ → 2H⁺ + Sn²⁺ (bank Q13)', 'Pt(s) | H₂(g) | H⁺(aq) || Sn⁴⁺(aq), Sn²⁺(aq) | Pt(s)'],
              ['2Ag + 2Cl⁻ + Cu²⁺ → 2AgCl + Cu (bank Q12)', 'Ag(s) | AgCl(s) | Cl⁻(aq) || Cu²⁺(aq) | Cu(s)']
            ]}
          />
          <Worked
            title="Worked example — notation for Cu²⁺ + Pb + SO₄²⁻ → Cu + PbSO₄ (bank Q5)"
            steps={[
              'Oxidation: Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻ (Pb 0 → +2) → anode, goes on the LEFT.',
              'Reduction: Cu²⁺(aq) + 2e⁻ → Cu(s) → cathode, goes on the RIGHT.',
              'Anode half-cell, from the electrode outward: Pb(s) | PbSO₄(s) | SO₄²⁻(aq).',
              'Cathode half-cell, from the bridge inward: Cu²⁺(aq) | Cu(s).',
              'Join the two halves with the salt bridge, ||.'
            ]}
            answer="Pb(s) | PbSO₄(s) | SO₄²⁻(aq) || Cu²⁺(aq) | Cu(s)"
          />
          <Mnemonic title="Cell notation" means="Anode | anode solution || cathode solution | cathode; || = salt bridge; | = phase boundary; electrons flow left → right.">
            Cell notation is a butt: the <strong>anode</strong> cheek on the left, the <strong>||</strong> crack (salt bridge) down the middle, the
            <strong> cathode</strong> cheek on the right — A, B, C from left to right. The single | lines are just panty lines (phase boundaries).
          </Mnemonic>
          <Callout kind="warn" title="Two things to watch">
            The bank’s keyed answer for Q5 prints a second “||” before Cu(s) — a typo; only the salt bridge gets a double line. And “anode = negative”
            is true only for a voltaic cell; in electrolysis the signs flip (block 9).
          </Callout>
          <ExamTip>
            Exam 3 Q22 showed a Zn | Zn²⁺ || Ag⁺ | Ag cell and asked which way electrons flow through the wire (left to right, away from the zinc);
            the distractors were “the zinc electrode gets larger” and “anions flow from the zinc side to the silver side” — both backwards. Bank Q3
            asks which concentrations rise and fall in the cathode half-cell, bank Q4 and Q5 ask for cell notation, and Exam 3 Q27–Q28 give cells in
            slash notation and expect you to know that left = anode.
          </ExamTip>
        </>
      )
    },
    /* ------------------------------------------------------------------ 4 */
    {
      id: 'std-potentials',
      title: 'Standard reduction potentials and the potential ladder',
      subtitle: 'The SHE, Table 19.1, and finding the strongest oxidizing and reducing agents',
      images: [
        { src: 'ch19_electrochem/19d_zn_she_cell_slide037.png', alt: 'Zn/Zn2+ half-cell connected to a standard hydrogen electrode reading 0.76 V', caption: 'Lecture slide 37 — Zn half-cell against the SHE: Zn is the anode, E°cell = +0.76 V.' },
        { src: 'ch19_electrochem/19d_reduction_potential_table_slide045.png', alt: 'Table of standard reduction potentials in aqueous solution at 25 °C from F2 (+2.87 V) to Li+ (−3.045 V)', caption: 'Lecture slide 45 — the standard reduction potential table (most positive at the top).' }
      ],
      content: (
        <>
          <p>
            Electrons are pushed from anode to cathode by an <strong>electromotive force (emf)</strong>, measured in volts — the <strong>cell
            potential</strong>, E. It is the difference in electrical potential energy between the cathode and the anode, and it depends on how much
            more easily reduction happens at the cathode than at the anode (slide 33). A Zn/Cu cell with 1.0 M ions at 25 °C reads 1.10 V. That value,
            measured with everything in its standard state, is the <strong>standard cell potential, E°</strong>.
          </p>
          <Eq>Standard conditions: solutions 1 M · gases 1 atm · pure solids and liquids · usually 25 °C (298 K)</Eq>
          <p>
            You cannot measure the potential of one half-cell by itself — a voltmeter needs two electrodes. So chemists chose a reference and
            <em> defined</em> it as zero: the <strong>standard hydrogen electrode (SHE)</strong>, H₂ gas at 1 atm bubbled over a platinum electrode in
            1 M H⁺ (slides 35–36). Pt is an <strong>inert electrode</strong>: neither H⁺ nor H₂ is a solid that can carry current, so Pt provides the
            conducting surface without reacting.
          </p>
          <Eq>2 H⁺(aq, 1 M) + 2e⁻ ⇌ H₂(g, 1 atm)     E° = 0.00 V (by definition)</Eq>
          <Table
            headers={['Cell (slides 37–41)', 'What happens', 'Result']}
            rows={[
              ['Zn | Zn²⁺ || H⁺ | H₂ | Pt — reads 0.76 V', 'Zn is the anode (−) and dissolves; H⁺ is reduced to H₂ at the cathode (+). Zn is a better reducing agent than H₂.', 'E°(Zn²⁺/Zn) = 0.00 − 0.76 = −0.76 V'],
              ['Pt | H₂ | H⁺ || Cu²⁺ | Cu — reads 0.34 V', 'H₂ is oxidized at the anode; Cu²⁺ is reduced at the cathode. Cu²⁺ is a better oxidizing agent than H⁺.', 'E°(Cu²⁺/Cu) = +0.34 V']
            ]}
          />
          <p>
            Every value in the table (slide 45) is written as a <strong>reduction</strong> and listed from most positive (top) to most negative
            (bottom). A more positive E° means a greater tendency to be reduced, so that half-reaction is the most likely cathode (slide 44). Reverse a
            half-reaction and you flip the sign of its E° (slide 43).
          </p>
          <Table
            headers={['Reduction half-reaction (slide 45)', 'E° (V)']}
            rows={[
              ['F₂(g) + 2e⁻ → 2 F⁻(aq)', '+2.87'],
              ['H₂O₂(aq) + 2H⁺ + 2e⁻ → 2 H₂O(l)', '+1.77'],
              ['PbO₂(s) + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄(s) + 2 H₂O', '+1.685'],
              ['MnO₄⁻(aq) + 8H⁺ + 5e⁻ → Mn²⁺ + 4 H₂O', '+1.51'],
              ['Cl₂(g) + 2e⁻ → 2 Cl⁻(aq)', '+1.36'],
              ['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2 Cr³⁺ + 7 H₂O', '+1.33'],
              ['O₂(g) + 4H⁺ + 4e⁻ → 2 H₂O(l)', '+1.229'],
              ['Hg²⁺(aq) + 2e⁻ → Hg(l)', '+0.855'],
              ['Ag⁺(aq) + e⁻ → Ag(s)', '+0.799'],
              ['Fe³⁺(aq) + e⁻ → Fe²⁺(aq)', '+0.771'],
              ['I₂(s) + 2e⁻ → 2 I⁻(aq)', '+0.535'],
              ['O₂(g) + 2H₂O(l) + 4e⁻ → 4 OH⁻(aq)', '+0.40'],
              ['Cu²⁺(aq) + 2e⁻ → Cu(s)', '+0.337'],
              ['Sn⁴⁺(aq) + 2e⁻ → Sn²⁺(aq)', '+0.15'],
              ['2H⁺(aq) + 2e⁻ → H₂(g)', '0.00'],
              ['Sn²⁺(aq) + 2e⁻ → Sn(s)', '−0.14'],
              ['Ni²⁺(aq) + 2e⁻ → Ni(s)', '−0.25'],
              ['PbSO₄(s) + 2e⁻ → Pb(s) + SO₄²⁻(aq)', '−0.356'],
              ['Cd²⁺(aq) + 2e⁻ → Cd(s)', '−0.40'],
              ['Fe²⁺(aq) + 2e⁻ → Fe(s)', '−0.44'],
              ['Zn²⁺(aq) + 2e⁻ → Zn(s)', '−0.763'],
              ['2H₂O(l) + 2e⁻ → H₂(g) + 2 OH⁻(aq)', '−0.828'],
              ['Al³⁺(aq) + 3e⁻ → Al(s)', '−1.66'],
              ['Mg²⁺(aq) + 2e⁻ → Mg(s)', '−2.37'],
              ['Na⁺(aq) + e⁻ → Na(s)', '−2.714'],
              ['Li⁺(aq) + e⁻ → Li(s)', '−3.045']
            ]}
          />
          <p>
            <strong>Left side = oxidizing agents</strong>, strongest at the top (F₂). <strong>Right side = reducing agents</strong>, strongest at the
            bottom (Li). A strong oxidizing agent has a weak partner: F⁻ is a hopeless reducing agent and Li⁺ is a hopeless oxidizing agent. Metals with
            negative E° (Zn, Fe, Al) are better reducing agents than H₂ and dissolve in 1 M acid releasing H₂; metals with positive E° (Cu, Ag, Au) do not.
          </p>
          <Figure caption="The potential ladder (slide 46): oxidizing strength increases upward on the left, reducing strength increases downward on the right.">
            <PotentialLadder />
          </Figure>
          <Mnemonic title="Reading the table — Northwest sucks, Southeast blows" means="Strongest oxidizing agents = top-left; strongest reducing agents = bottom-right; a left-side species reacts spontaneously with any right-side species below it.">
            The thirsty electron-sucker sits at the top <strong>left</strong> (F₂, +2.87 V — it will take electrons from anybody), and the easiest lay
            on the table sits at the bottom <strong>right</strong> (Li, −3.05 V — gives its electrons to anyone above it). <strong>Northwest sucks,
            southeast blows</strong>: the reaction only happens when the sucker is northwest of the blower.
          </Mnemonic>
          <Worked
            title="Worked example — ranking agents (slides 47–49 and Exam 3 Q29)"
            steps={[
              'Strongest oxidizing agent among O₂, H₂O₂, Cl₂: all are on the LEFT; compare E°: H₂O₂ (+1.77) > Cl₂ (+1.36) > O₂ (+1.229) → H₂O₂.',
              'Strongest reducing agent among Hg, Al, Sn: all are on the RIGHT; the lower the E°, the stronger: Al (−1.66) > Sn (−0.14) > Hg (+0.855) → Al.',
              'Exam 3 Q29 (no table given): Zn + CuBr₂ reacts → Zn > Cu; Cd + ZnBr₂ no reaction → Zn > Cd; Cu + CdBr₂ no reaction → Cd > Cu.',
              'So the activity series (reducing strength) is Zn > Cd > Cu — the same order as their E° values (−0.76, −0.40, +0.34 V).'
            ]}
            answer="H₂O₂ > Cl₂ > O₂ · Al > Sn > Hg · Zn > Cd > Cu"
          />
          <Callout kind="warn" title="Ion or metal? Left side or right side?">
            Ag⁺ (left side) is an oxidizing agent; Ag(s) (right side) is a reducing agent. “Which will oxidize Pb(s)?” → look only at LEFT-side species
            ABOVE Pb²⁺/Pb (bank Q8: Ag⁺ and Cu²⁺). “Which will reduce Cu²⁺?” → RIGHT-side species BELOW Cu²⁺/Cu (bank Q9: Sn and Al). A metal ion low on
            the table (Al³⁺, Fe²⁺) is still an oxidizing agent, just a feeble one.
          </Callout>
          <ExamTip>
            Exam 3 Q18 gave four half-reactions and asked for the strongest oxidizing agent (MnO₂, on the left of the +1.22 V couple; Cr, Sn and Hg
            were product-side traps). Q29 ranked Zn, Cd and Cu from displacement experiments. Bank Q6–Q9 are the same skill: “best oxidizing agent,”
            “best reducing agent,” “which will oxidize,” “which will reduce.”
          </ExamTip>
        </>
      )
    },
    /* ------------------------------------------------------------------ 5 */
    {
      id: 'ecell',
      title: 'Calculating E°cell and predicting spontaneity',
      subtitle: 'E°cell = E°cathode − E°anode, the northwest–southeast rule, and why you never multiply E°',
      images: [
        { src: 'ch19_electrochem/19e_nw_se_rule_slide053.png', alt: 'Cu2+, H+ and Zn2+ half-reactions with a dashed arrow from the oxidizing agent at the northwest to the reducing agent at the southeast', caption: 'Lecture slide 53 — the northwest–southeast rule.' },
        { src: 'ch19_electrochem/19e_ecell_cathode_minus_anode_slide056.png', alt: 'E°net = E°cathode − E°anode with the Cu/Ag example giving +0.46 V', caption: 'Lecture slide 56 — E°net = E°cathode − E°anode; Cu/Ag⁺ = 0.799 − 0.337 = +0.46 V.' }
      ],
      content: (
        <>
          <p>Once you have two half-reactions, the cell potential is the “distance” between them on the table (slide 56):</p>
          <Eq label="[E°cell]" note="both values are REDUCTION potentials copied straight from the table — do not flip any signs first">E°cell = E°cathode − E°anode</Eq>
          <p>
            The cathode is the half-reaction <strong>higher</strong> on the table (more positive E°; the oxidizing agent at the northwest corner) and
            the anode is the <strong>lower</strong> one (the reducing agent at the southeast corner, slide 55). Done that way, E°cell for a voltaic
            cell is always positive. An equivalent method is to reverse the anode half-reaction (changing the sign of its E°) and <em>add</em> — that is
            what slide 42 does: Zn → Zn²⁺ + 2e⁻ (+0.76 V) plus Cu²⁺ + 2e⁻ → Cu (+0.34 V) gives +1.10 V.
          </p>
          <Eq>E°cell &gt; 0 → product-favored (spontaneous) as written   ·   E°cell &lt; 0 → the REVERSE reaction is spontaneous</Eq>
          <Callout kind="info" title="Typo in the concept review">
            The concept review prints “E°cell = E°cathode − E°reduction.” It means E°cathode − E°anode, which is what the equation sheet and slide 56 say.
          </Callout>
          <Mnemonic title="E°cell = E°cathode − E°anode" means="Cathode = the half-reaction higher on the table; E°cell = E°(top) − E°(bottom) is positive for a working voltaic cell.">
            The cathode is always on top. E°cell = E°(top) − E°(bottom): subtract the bottom from the top and a cell that actually gets off always
            comes out positive. Got a negative number? You put the bottom on top.
          </Mnemonic>
          <Worked
            title="Worked example 1 — Cu + 2Ag⁺ → Cu²⁺ + 2Ag (slide 56)"
            steps={[
              'Ag⁺/Ag = +0.799 V is higher → Ag⁺ is reduced → cathode.',
              'Cu²⁺/Cu = +0.337 V is lower → Cu is oxidized → anode (Cu is southeast of Ag⁺).',
              'E°cell = 0.799 − 0.337 = +0.462 V',
              'Balanced: Cu + 2Ag⁺ → Cu²⁺ + 2Ag. The silver half-reaction was multiplied by 2 to match electrons, but its E° is NOT doubled.'
            ]}
            answer="E°cell = +0.46 V (the answer to Exam 3 Q28)"
          />
          <Worked
            title="Worked example 2 — everything is present: which way does it go? (Fe/Cd, slides 57–58)"
            given="Cd²⁺ + 2e⁻ → Cd, E° = −0.40 V; Fe²⁺ + 2e⁻ → Fe, E° = −0.44 V"
            steps={[
              'Cd²⁺/Cd (−0.40) is higher than Fe²⁺/Fe (−0.44), so Cd²⁺ is the better oxidizing agent and Fe the better reducing agent.',
              'Cathode: Cd²⁺ + 2e⁻ → Cd. Anode: Fe → Fe²⁺ + 2e⁻.',
              'Overall: Fe + Cd²⁺ → Fe²⁺ + Cd',
              'E° = (−0.40) − (−0.44) = +0.04 V — small, but positive, so product-favored.'
            ]}
            answer="Fe + Cd²⁺ → Fe²⁺ + Cd, E° = +0.04 V"
          />
          <Worked
            title="Worked example 3 — will it occur as written? (slide 59)"
            given="2I⁻(aq) + 2H₂O(l) → I₂(aq) + 2OH⁻(aq) + H₂(g)"
            steps={[
              'As written, water is reduced (cathode): 2H₂O + 2e⁻ → H₂ + 2OH⁻, E° = −0.828 V.',
              'Iodide is oxidized (anode): 2I⁻ → I₂ + 2e⁻; its reduction potential is +0.535 V.',
              'E° = −0.828 − (+0.535) = −1.363 V',
              'Negative → NOT product-favored as written; the reverse, I₂ + H₂ + 2OH⁻ → 2I⁻ + 2H₂O, is.'
            ]}
            answer="E° = −1.363 V → the reaction runs in the reverse direction"
          />
          <Worked
            title="Worked example 4 — Exam 3 Q19 (Gilligan’s 1.5 V cell), with the right numbers"
            given="Pb²⁺/Pb −0.126 · Fe²⁺/Fe −0.44 · Ag⁺/Ag printed as −0.799 (true value +0.799) · Al³⁺/Al −1.677"
            steps={[
              'The anode must be the more negative metal; look for a pair about 1.5 V apart.',
              'Lead cathode, aluminum anode: −0.126 − (−1.677) = +1.551 V ≈ 1.5 V ✔ (choice C).',
              'The key’s handwriting used −0.44 (iron) instead of −0.126 (lead): −0.44 − (−1.677) = 1.24 V — right letter, wrong arithmetic.',
              'Silver is really +0.799 V (the minus sign in the exam table is a typo). Al/Ag would be 0.799 − (−1.677) = 2.48 V — too big.'
            ]}
            answer="Aluminum anode + lead cathode ≈ 1.55 V"
          />
          <Worked
            title="Worked example 5 — write the spontaneous reaction (bank Q10)"
            given="Ga³⁺ + 3e⁻ → Ga, −0.53 V; Sn⁴⁺ + 2e⁻ → Sn²⁺, +0.15 V"
            steps={[
              'The higher couple (Sn⁴⁺/Sn²⁺) is the cathode; Ga is oxidized at the anode.',
              'E°cell = 0.15 − (−0.53) = +0.68 V',
              'Electrons: Ga loses 3, Sn⁴⁺ gains 2 → LCM 6: 2 Ga → 2 Ga³⁺ + 6e⁻ and 3 Sn⁴⁺ + 6e⁻ → 3 Sn²⁺.',
              'Overall: 2 Ga(s) + 3 Sn⁴⁺(aq) → 2 Ga³⁺(aq) + 3 Sn²⁺(aq)'
            ]}
            answer="E°cell = +0.68 V (the coefficients 2 and 3 do not change it)"
          />
          <Mnemonic title="Never multiply E° by coefficients" means="E° is intensive (J/C) and is not multiplied when a half-reaction is multiplied; ΔG° = −nFE° is extensive and does scale with n.">
            Voltage is hardness, not length — size doesn’t matter. Doubling the equation just makes a bigger package; it doesn’t make it any harder.
            ΔG° is the total load, though: that one scales with n.
          </Mnemonic>
          <Table
            headers={['Mistake', 'What it looks like', 'Fix']}
            rows={[
              ['Multiplying E° by coefficients', 'Exam 3 Q28 choice A: 2(0.80) − 0.34 = 1.26 V', 'E° is intensive — never multiply'],
              ['Adding the two reduction potentials', '0.80 + 0.34 = 1.14 V', 'E°cathode − E°anode (or flip one sign, THEN add)'],
              ['Swapping cathode and anode', 'Bank Q12 choice A: −0.115 V', 'Cathode = higher on the table = right side of ||'],
              ['Using the wrong row', 'Exam 3 Q19 key: −0.44 (Fe) instead of −0.126 (Pb)', 'Circle the two couples you need before calculating'],
              ['Assuming a negative answer is impossible', 'Bank Q11: −0.069 V IS the answer for the reaction as written', 'If the question fixes the direction, report the sign honestly']
            ]}
          />
          <Callout kind="danger" title="Exam 3 Q20’s table has a wrong iron value">
            The printed row “Fe³⁺ + 3e⁻ → Fe, +0.771 V” is wrong: +0.771 V belongs to Fe³⁺ + e⁻ → Fe²⁺. With the exam’s table, the intended answer is
            E° = 0.771 − (−2.37) = +3.14 V with Fe as the cathode (choice A). With real values (Fe²⁺/Fe = −0.44 V), an Fe/Mg cell gives
            −0.44 − (−2.37) = +1.93 V, and Fe is still the cathode. On a test, use the table you are given.
          </Callout>
          <ExamTip>
            Exam 3 asked this three ways: Q19 (pick metals for a 1.5 V cell), Q20 (E° and the cathode for an Fe/Mg cell from a table) and Q28 (E°cell
            for Cu | Cu²⁺ || Ag⁺ | Ag = +0.46 V). Bank Q10–Q12 add writing the spontaneous equation and reading E°cell straight from cell notation.
          </ExamTip>
        </>
      )
    },
    /* ------------------------------------------------------------------ 6 */
    {
      id: 'thermo',
      title: 'E°, ΔG° and K — electrochemistry meets thermodynamics',
      subtitle: 'ΔG° = −nFE°, log K = nE°/0.0592, and what is (and isn’t) zero at equilibrium',
      images: [
        { src: 'ch19_electrochem/19f_e_and_dg_signs_slide061.png', alt: 'ΔG° = −nFE°: product-favored means ΔG° < 0 and E° > 0; reactant-favored means ΔG° > 0 and E° < 0', caption: 'Lecture slide 61 — the signs of E° and ΔG° are always opposite.' },
        { src: 'ch19_electrochem/19f_important_points_slide062.png', alt: 'Important points: potentials add, flip sign on reversal, E° does not depend on coefficients, positive voltage means spontaneous', caption: 'Lecture slide 62 — E° is independent of coefficients and says nothing about rate.' }
      ],
      content: (
        <>
          <p>
            A positive E° tells you a reaction is product-favored, so E° must be related to the Gibbs free energy from Chapter 18. The link is the work
            done when charge moves through a voltage: energy (J) = charge (C) × potential (V).
          </p>
          <Eq label="[ΔG°]" note="n = mol of e⁻ transferred in the balanced equation · F = Faraday constant = 96,485 ≈ 96,500 C/mol e⁻ (= J/V·mol e⁻)">ΔG° = −nFE°</Eq>
          <p>
            The minus sign is the whole story: a positive E° gives a negative ΔG°. Combine it with ΔG° = −RT ln K from Chapter 18 and you can move
            between any two of E°, ΔG° and K:
          </p>
          <Eq>ΔG° = −RT ln K</Eq>
          <Eq note="0.0257 V = RT/F at 298 K; 0.0592 V = 2.303 × 0.0257 V">log K = nE° / 0.0592   (25 °C)        ln K = nE° / 0.0257</Eq>
          <Figure caption="Any one of E°, ΔG° and K gives you the other two, and their signs move together.">
            <ThermoTriangle />
          </Figure>
          <Table
            headers={['E°cell', 'ΔG°', 'K', 'Meaning']}
            rows={[
              ['> 0', '< 0', '> 1', 'Product-favored (spontaneous as written) — a working voltaic cell'],
              ['= 0', '= 0', '= 1', 'Neither direction favored'],
              ['< 0', '> 0', '< 1', 'Reactant-favored — the reverse is spontaneous; electrolysis is needed to drive it forward']
            ]}
          />
          <Mnemonic title="Signs of E°, ΔG° and K" means="E° > 0 ⇔ ΔG° < 0 ⇔ K > 1 (product-favored); E° < 0 ⇔ ΔG° > 0 ⇔ K < 1; E° = 0 ⇔ ΔG° = 0 ⇔ K = 1.">
            Positive vibes, negative Gibbs, big K: when E° is positive the reaction is horny, ΔG° is negative (it costs nothing) and K is huge — it’s
            going to happen. Negative E° means positive ΔG° and K &lt; 1: limp, not happening on its own.
          </Mnemonic>
          <Worked
            title="Worked example 1 — ΔG° from E° (Exam 3 Q27)"
            given="Mg | Mg²⁺ || Zn²⁺ | Zn, E° = +1.61 V"
            steps={[
              'n: Mg → Mg²⁺ + 2e⁻ and Zn²⁺ + 2e⁻ → Zn, so n = 2.',
              'ΔG° = −nFE° = −(2 mol e⁻)(96,500 C/mol e⁻)(1.61 V)',
              '= −310,730 C·V = −310,730 J (1 C × 1 V = 1 J)',
              '÷ 1000 → −311 kJ/mol'
            ]}
            answer="ΔG° = −311 kJ/mol (negative, as it must be for E° > 0)"
          />
          <Worked
            title="Worked example 2 — E° from K (Exam 3 Q26)"
            given="Zn + Fe²⁺ → Zn²⁺ + Fe, K = 4.38 × 10¹⁰"
            steps={[
              'n = 2 (Zn gives 2 e⁻ to Fe²⁺).',
              'E° = (0.0592/n) log K = (0.0592/2) × log(4.38 × 10¹⁰)',
              'log(4.38 × 10¹⁰) = 10.6415',
              'E° = 0.0296 × 10.6415 = +0.315 V (check: −0.44 − (−0.76) = +0.32 V from the table)'
            ]}
            answer="E° = +0.315 V"
          />
          <Worked
            title="Worked example 3 — K from E° for the Zn/Cu cell"
            steps={[
              'E° = +1.10 V, n = 2',
              'log K = nE°/0.0592 = (2)(1.10)/0.0592 = 37.16',
              'K = 10^37.16 = 1.5 × 10³⁷',
              'A cell potential of about one volt corresponds to an astronomically large K: E° values of even a few tenths of a volt mean the reaction goes essentially to completion.'
            ]}
            answer="K ≈ 1.5 × 10³⁷"
          />
          <Callout kind="info" title="Intensive vs extensive (slide 62)">
            You can add half-cell potentials and flip their signs just as you add and flip ΔG° values. But ΔG° depends on the coefficients (double the
            equation and n doubles, so ΔG° doubles and K is squared), while E° does not (volts are joules per coulomb — intensive). And a positive E°
            means spontaneous, but it says nothing about how FAST the reaction is.
          </Callout>
          <Callout kind="danger" title="Exam 3 Q23: E vs E° at equilibrium">
            When a voltaic cell reaches equilibrium, Q = K and the actual cell potential Ecell = 0 (the battery is dead; ΔG = 0). E°cell does NOT
            become zero — it is a constant, E° = (0.0592/n) log K, and K does not change to 1. The key’s choice “E°cell = 0” and its note “at
            equilibrium K = 1” are conceptually wrong; the practice version rewords the answer as “Ecell = 0.”
          </Callout>
          <ExamTip>
            Exam 3 Q26 (E° from K = 4.38 × 10¹⁰ → +0.315 V), Q27 (ΔG° = −311 kJ/mol), Q24 (spontaneous ⇔ ΔG° &lt; 0, E°cell &gt; 0, K &gt; 1 — “all of
            those”; the exam’s “ΔE°cell” should read E°cell) and Q23 (equilibrium → Ecell = 0). Two of these were 5-point problems. The equation sheet
            gives ΔG° = −nFE°, log K = nE°/0.0592 and F = 96,500 C/mol — you supply n.
          </ExamTip>
        </>
      )
    },
    /* ------------------------------------------------------------------ 7 */
    {
      id: 'nernst',
      title: 'The Nernst equation and concentration cells',
      subtitle: 'Cell potential when the concentrations are not 1 M',
      images: [
        { src: 'ch19_electrochem/19g_nernst_equation_slide063.png', alt: 'Nernst equation E = E° − (0.0257/n) ln([products]/[reactants]) with rules for E greater or less than E°', caption: 'Lecture slide 63 — the Nernst equation and how E compares with E°.' },
        { src: 'ch19_electrochem/19g_nernst_problem_zn_fe_slide066.png', alt: 'Question-bank problem 14: cell potential for Zn2+ + 2Fe2+ → Zn + 2Fe3+ at given concentrations, answer A −1.665 V', caption: 'Lecture slide 66 — the bank’s Nernst problem (Q14); answer A, −1.665 V.' }
      ],
      content: (
        <>
          <p>
            E° applies only when every solution is exactly 1 M and every gas 1 atm. Real cells drift away from that as they run: reactants get used up,
            products pile up and the voltage sags. The <strong>Nernst equation</strong> corrects E° for the actual concentrations through the reaction
            quotient Q:
          </p>
          <Eq label="[Nernst]">E = E° − (RT/nF) ln Q</Eq>
          <Eq note="the two 25 °C forms on the equation sheet — use 0.0257 with ln and 0.0592 with log">E = E° − (0.0257/n) ln Q   =   E° − (0.0592/n) log Q</Eq>
          <p>
            Q has the same form as K (Chapter 15): products over reactants, each concentration raised to its coefficient. Pure solids and liquids
            (metal electrodes, H₂O) are left out; gases enter as pressures in atm. Write Q for the cell reaction in the direction it actually runs
            (anode reactants → products). n is the number of electrons transferred in that balanced equation.
          </p>
          <Table
            headers={['Situation', 'Q', 'E compared with E° (slide 63)']}
            rows={[
              ['All concentrations 1 M', 'Q = 1, log Q = 0', 'E = E°'],
              ['Reactants more concentrated than products', 'Q < 1, log Q < 0', 'E > E° (a “fresh” cell)'],
              ['Products more concentrated than reactants', 'Q > 1, log Q > 0', 'E < E° (the cell is running down)'],
              ['Equilibrium', 'Q = K', 'E = 0 (dead battery)']
            ]}
          />
          <Mnemonic title="Nernst and the dead battery" means="E = E° − (0.0592/n) log Q: Q > 1 → E < E°; Q < 1 → E > E°; at equilibrium Q = K and Ecell = 0 while E° stays constant.">
            <strong>Big Q, soft E</strong>: as products pile up (Q grows), E sags below E°; stack the reactants (Q &lt; 1) and it’s harder than E°.
            When Q finally hits K it’s completely limp — Ecell = 0, the post-nut dead battery. E° didn’t change; it’s a tattoo, not a mood.
          </Mnemonic>
          <Worked
            title="Worked example 1 — Exam 3 Q25"
            given="4H⁺(aq) + Fe(s) + NO₃⁻(aq) → Fe³⁺(aq) + NO(aq) + 2H₂O(l), E° = 0.189 V; [H⁺] = 0.1 M, [NO₃⁻] = 0.6 M, [Fe³⁺] = 1.0 M, [NO] = 0.5 M"
            steps={[
              'Half-reactions: Fe → Fe³⁺ + 3e⁻ and 4H⁺ + NO₃⁻ + 3e⁻ → NO + 2H₂O → n = 3.',
              'Q = [Fe³⁺][NO] / ([H⁺]⁴[NO₃⁻]) — Fe(s) and H₂O(l) left out; [H⁺] to the 4th power.',
              'Q = (1.0)(0.5) / ((0.1)⁴(0.6)) = 0.5 / (6.0 × 10⁻⁵) = 8.33 × 10³',
              'log Q = 3.921',
              'E = 0.189 − (0.0592/3)(3.921) = 0.189 − 0.0774 = 0.112 V'
            ]}
            answer="Ecell = 0.112 V (choice B)"
          />
          <Worked
            title="Worked example 2 — a reaction that runs backward (bank Q14, slide 66)"
            given="Zn²⁺ + 2Fe²⁺ → Zn + 2Fe³⁺; [Zn²⁺] = 1.50 × 10⁻⁴ M, [Fe³⁺] = 0.0200 M, [Fe²⁺] = 0.0100 M"
            steps={[
              'As written: Zn²⁺ is reduced (cathode, −0.763 V) and Fe²⁺ is oxidized (anode, +0.771 V); n = 2.',
              'E° = −0.763 − 0.771 = −1.534 V',
              'Q = [Fe³⁺]² / ([Zn²⁺][Fe²⁺]²) = (0.0200)² / ((1.50 × 10⁻⁴)(0.0100)²) = 2.67 × 10⁴',
              'log Q = 4.426; (0.0592/2)(4.426) = 0.131 V',
              'E = −1.534 − 0.131 = −1.665 V'
            ]}
            answer="E = −1.665 V (still negative: the reverse reaction is the spontaneous one)"
          />

          <H>Concentration cells</H>
          <p>
            A <strong>concentration cell</strong> has the SAME half-reaction on both sides; only the concentrations differ. Because the two
            half-reactions are identical, E° = 0, so all of the voltage comes from the Nernst term. The cell runs to equalize the concentrations: the
            electrode in the <strong>dilute</strong> solution is the <strong>anode</strong> (oxidation makes more ions there) and the electrode in the
            <strong> concentrated</strong> solution is the <strong>cathode</strong> (reduction removes ions there). Electrons flow from the dilute side
            to the concentrated side.
          </p>
          <Eq>E = 0 − (0.0592/n) log([dilute] / [concentrated])</Eq>
          <Worked
            title="Worked example 3 — a copper concentration cell"
            given="Cu(s) | Cu²⁺(0.0010 M) || Cu²⁺(1.0 M) | Cu(s)"
            steps={[
              'Anode (dilute): Cu → Cu²⁺(0.0010 M) + 2e⁻. Cathode (concentrated): Cu²⁺(1.0 M) + 2e⁻ → Cu. n = 2.',
              'Overall: Cu²⁺(1.0 M) → Cu²⁺(0.0010 M), so Q = 0.0010 / 1.0 = 1.0 × 10⁻³.',
              'E = 0 − (0.0592/2) log(1.0 × 10⁻³) = −(0.0296)(−3.00)',
              'E = +0.0888 V — positive, so it really is a working voltaic cell.'
            ]}
            answer="E ≈ +0.089 V"
          />
          <Figure caption="Zn/Cu cell with [Zn²⁺] held at 0.10 M: each tenfold increase in [Cu²⁺] (a reactant) raises E by 0.0592/2 = 0.0296 V.">
            <NernstPlot />
          </Figure>
          <Callout kind="warn" title="Nernst traps">
            Use log with 0.0592 and ln with 0.0257 — never mix them (Exam 3 Q16 choice C). Raise every concentration to its coefficient ([H⁺]⁴, [Fe³⁺]²).
            Leave out solids, liquids and the electrodes. Get n from the balanced equation, not from one ion’s charge. Subtract: E = E° MINUS the
            correction. Sanity check: Q &gt; 1 must give E &lt; E°.
          </Callout>
          <ExamTip>
            Exam 3 Q16 asked for the correct form of the Nernst equation (E = E° − (RT/nF) ln Q) and Q25 for Ecell with four concentrations
            (0.112 V). Bank Q13 (with a hydrogen electrode, +0.11 V) and Q14 (−1.665 V) are the same calculation. Exam 3 Q23 is the equilibrium end of
            the same story (Ecell = 0).
          </ExamTip>
        </>
      )
    },
    /* ------------------------------------------------------------------ 8 */
    {
      id: 'batteries',
      title: 'Commercial cells (batteries), fuel cells and corrosion',
      subtitle: 'Primary vs secondary batteries, what reacts at each electrode, and rust as an unwanted voltaic cell',
      images: [
        { src: 'ch19_electrochem/19h_dry_cell_slide068.png', alt: 'Cutaway of a dry cell: zinc can anode, carbon rod cathode, NH4Cl/ZnCl2/MnO2 paste, with anode and cathode reactions', caption: 'Lecture slide 68 — the dry cell, a primary (non-rechargeable) battery.' },
        { src: 'ch19_electrochem/19h_lead_storage_slide071.png', alt: 'Lead storage battery anode and cathode reactions with cutaway diagram of the plates', caption: 'Lecture slide 71 — the lead storage battery, a secondary (rechargeable) battery.' }
      ],
      content: (
        <>
          <p>
            Commercial voltaic cells come in two families (slide 67). <strong>Primary batteries</strong> use reactions that cannot practically be
            reversed — when the reactants are used up they are dead (dry cells, alkaline cells). <strong>Secondary batteries</strong> (storage or
            rechargeable) use reversible reactions; pushing current backward through them — an electrolysis — regenerates the reactants (lead storage,
            Ni-Cad, lithium-ion). In every one of them the anode (−) is a reducing agent being oxidized, usually zinc, lead, cadmium or lithium.
          </p>
          <Table
            headers={['Cell', 'Anode (−), oxidation', 'Cathode (+), reduction', 'Notes']}
            rows={[
              ['Dry cell (Leclanché) — primary', 'Zinc can: Zn(s) → Zn²⁺(aq) + 2e⁻', 'Carbon rod in moist NH₄Cl/ZnCl₂/MnO₂ paste: 2NH₄⁺(aq) + 2e⁻ → 2NH₃(aq) + H₂(g)', '≈ 1.5 V (slide 68)'],
              ['Alkaline — primary', 'Zn(s) + 2OH⁻(aq) → ZnO(s) + H₂O(l) + 2e⁻', '2MnO₂(s) + H₂O(l) + 2e⁻ → Mn₂O₃(s) + 2OH⁻(aq)', '≈ 1.5 V; the same Zn/MnO₂ idea in basic paste; longer life (slide 69)'],
              ['Lead storage — secondary', 'Pb(s) + HSO₄⁻(aq) → PbSO₄(s) + H⁺(aq) + 2e⁻', 'PbO₂(s) + HSO₄⁻(aq) + 3H⁺(aq) + 2e⁻ → PbSO₄(s) + 2H₂O(l)', '≈ 2.0 V per cell; 6 cells = 12 V car battery (slides 70–71)'],
              ['Ni-Cad — secondary', 'Cd(s) + 2OH⁻(aq) → Cd(OH)₂(s) + 2e⁻', 'NiO(OH)(s) + H₂O(l) + e⁻ → Ni(OH)₂(s) + OH⁻(aq)', '≈ 1.3 V; rechargeable (slide 72)'],
              ['Lithium-ion — secondary', 'Li (stored in graphite) → Li⁺ + e⁻', 'Li⁺ + e⁻ taken up by a metal oxide such as CoO₂', '≈ 3.7 V; Li is the strongest reducing agent (−3.05 V) and the lightest metal → most energy per gram'],
              ['H₂–O₂ fuel cell', '2H₂(g) → 4H⁺(aq) + 4e⁻', 'O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l)', '1.23 V; reactants fed in continuously; the product is water (slides 73–74)']
            ]}
          />
          <Worked
            title="Worked example — why one lead storage cell gives about 2 V (slide 71)"
            steps={[
              'Cathode couple: PbO₂/PbSO₄, E° = +1.685 V (table, slide 45).',
              'Anode couple: PbSO₄/Pb, E° = −0.356 V.',
              'E°cell = 1.685 − (−0.356) = +2.04 V',
              'Slide 71 lists the anode as “E° = +0.36 V”: that is the OXIDATION potential (sign already flipped), so 1.68 + 0.36 = 2.04 V — the same answer by the flip-and-add method.'
            ]}
            answer="≈ 2.0 V per cell; 6 cells in series ≈ 12 V"
          />
          <Callout kind="info" title="Inside a car battery">
            On discharge both electrodes turn into PbSO₄ and sulfuric acid is consumed (water is made), so the acid’s density drops — a hydrometer
            reading tells you the state of charge. Recharging (by the alternator) runs both reactions backward by electrolysis. Slide 71 writes
            PbSO₄(aq), but it is really an insoluble solid that stays on the plates, which is exactly why the reaction can be reversed.
          </Callout>
          <Callout kind="tip" title="A fuel cell is not a battery">
            A fuel cell does not store its reactants: H₂ and O₂ are pumped in continuously, so it never “goes dead” as long as fuel flows (slide 73).
            H₂ is oxidized at the anode, O₂ is reduced at the cathode, protons cross the membrane, and the only product is water. (Slide 74 writes the
            cathode in basic form, O₂ + 2H₂O + 4e⁻ → 4OH⁻; with a proton-exchange membrane the H⁺ meets the O₂ and water forms. Either way the overall
            reaction is 2H₂ + O₂ → 2H₂O, E° = 1.23 V.)
          </Callout>

          <H>Corrosion — the voltaic cell nobody wanted</H>
          <p>
            Slide 5 lists corrosion as an application of electrochemistry. (The slides stop at the bullet; the detail below is the standard textbook
            picture.) On wet iron, one region acts as the anode and another as the cathode, with the water film — especially salty water — as the
            electrolyte:
          </p>
          <Eq>Anode: Fe(s) → Fe²⁺(aq) + 2e⁻     (E°red = −0.44 V)</Eq>
          <Eq>Cathode: O₂(g) + 2H₂O(l) + 4e⁻ → 4OH⁻(aq)     (E° = +0.40 V; +1.23 V in acid)</Eq>
          <p>
            Overall 2Fe + O₂ + 2H₂O → 2Fe(OH)₂, which air oxidizes further to rust, Fe₂O₃·xH₂O. Rusting needs both O₂ and water; salt and acid speed
            it up by making a better electrolyte. Ways to stop it:
          </p>
          <Table
            headers={['Method', 'How it works']}
            rows={[
              ['Barrier (paint, grease, plastic)', 'Keeps O₂ and water away from the iron'],
              ['Galvanizing (zinc coating)', 'Zn (−0.76 V) is a stronger reducing agent than Fe (−0.44 V), so Zn is oxidized instead of the iron even where scratched — a sacrificial anode'],
              ['Sacrificial anodes (cathodic protection)', 'Blocks of Mg (−2.37 V) or Zn wired to ship hulls, buried pipelines and water heaters corrode instead of the steel and are replaced periodically'],
              ['Tin plating (tin cans)', 'Sn (−0.14 V) is LESS active than Fe: it protects only as an intact barrier; once scratched, Fe becomes the anode and rusts faster']
            ]}
          />
          <Mnemonic title="Sacrificial anode" means="The more active metal (lower E°) is oxidized first and protects the iron; a less active coating (Sn) makes scratched iron corrode faster.">
            Zinc is the designated bottom: it sits lower on the table than iron, so it gets screwed (oxidized) first and the iron walks away untouched
            — that’s galvanizing. Tin is a top compared with iron, so on a scratched tin can the iron ends up as the bottom and rusts even faster.
          </Mnemonic>
          <ExamTip>
            Exam 3 did not ask about batteries, but the concept review lists “20.3 Commercial Voltaic Cells” and slides 67–76 cover them, so expect
            conceptual MCQs on the final: primary vs secondary, which material is the anode (Zn, Pb, Cd, Li, H₂), what both electrodes become in a
            discharging lead battery, and what makes a fuel cell different. Slide 93’s Faraday problem is set inside a lead storage battery.
          </ExamTip>
        </>
      )
    },
    /* ------------------------------------------------------------------ 9 */
    {
      id: 'electrolysis',
      title: 'Electrolysis and electrolytic cells',
      subtitle: 'Forcing non-spontaneous reactions with a power supply — molten vs aqueous salts',
      images: [
        { src: 'ch19_electrochem/19i_molten_nacl_electrolysis_slide082.png', alt: 'Electrolysis of molten NaCl: anode (+) 2Cl− → Cl2 + 2e−, cathode (−) Na+ + e− → Na, E° = −4.07 V', caption: 'Lecture slide 82 — molten NaCl: anode (+), cathode (−), and at least 4.07 V needed.' },
        { src: 'ch19_electrochem/19i_aqueous_naoh_electrolysis_slide079.png', alt: 'Electrolysis of aqueous NaOH: anode 4OH− → O2 + 2H2O + 4e−, cathode 4H2O + 4e− → 2H2 + 4OH−, E° = −1.23 V', caption: 'Lecture slide 79 — aqueous NaOH: water is split into H₂ and O₂ (E° = −1.23 V).' }
      ],
      content: (
        <>
          <p>
            <strong>Electrolysis</strong> is the reverse of a voltaic cell: an external direct-current (DC) power source pushes electrons “uphill” to
            make a <em>non-spontaneous</em> reaction (E° &lt; 0, ΔG° &gt; 0) happen (slide 77). The container is an <strong>electrolytic cell</strong>.
            Applications include electroplating, refining copper, and producing Na, Cl₂, NaOH, F₂ and Al.
          </p>
          <p>
            The definitions do not change — oxidation is still at the anode, reduction still at the cathode, and anions still drift to the anode and
            cations to the cathode. What changes is the <strong>polarity</strong> (slide 78): the power supply’s negative terminal pushes electrons
            <em> into</em> the cathode, so the cathode is <strong>negative</strong>; its positive terminal pulls electrons <em>out of</em> the anode, so
            the anode is <strong>positive</strong>. The applied voltage must be at least the size of the (negative) E°cell, and usually a bit more — the
            <strong> overvoltage</strong>.
          </p>
          <Figure caption="Electrolysis of molten NaCl (slides 80–82). Compare with the galvanic cell in block 3: same An Ox / Red Cat, opposite signs.">
            <ElectrolysisCell />
          </Figure>
          <Mnemonic title="Electrode signs: galvanic vs electrolytic" means="Galvanic: anode (−), cathode (+), spontaneous. Electrolytic: anode (+), cathode (−), driven by an external voltage ≥ |E°cell|. Oxidation at the anode and reduction at the cathode in both.">
            <strong>GAN — Galvanic Anode Negative</strong>: a battery’s anode is a negative asshole that gives it up for free (spontaneous).
            Electrolysis is chemical Viagra: the power supply forces a reaction that can’t get it up on its own (E° &lt; 0), and it does it by wiring the
            anode POSITIVE and the cathode NEGATIVE. An Ox / Red Cat never changes — only the + and − labels swap.
          </Mnemonic>
          <Worked
            title="Worked example 1 — molten NaCl (slide 82)"
            steps={[
              'Melted NaCl contains only Na⁺ and Cl⁻ — no water to compete.',
              'Cathode (−), reduction: Na⁺ + e⁻ → Na(l) (E° = −2.71 V)',
              'Anode (+), oxidation: 2Cl⁻ → Cl₂(g) + 2e⁻ (reduction potential +1.36 V)',
              'E°cell = E°cathode − E°anode = −2.71 − (+1.36) = −4.07 V',
              'Negative → non-spontaneous; it works only when 4.07 V or more is applied.'
            ]}
            answer="2NaCl(l) → 2Na(l) + Cl₂(g); apply ≥ 4.07 V"
          />
          <p>
            <strong>Aqueous solutions are trickier, because water itself can be oxidized or reduced.</strong> At each electrode, whichever process is
            easiest wins:
          </p>
          <Table
            headers={['Electrode', 'Candidates', 'Which one wins']}
            rows={[
              ['Cathode (reduction)', 'The metal cation vs water: 2H₂O + 2e⁻ → H₂ + 2OH⁻ (E° = −0.83 V)', 'The one with the HIGHER (less negative) E°. Cu²⁺, Ag⁺, Sn²⁺, Ni²⁺ plate out as metal; Na⁺, K⁺, Mg²⁺, Al³⁺ (far below −0.83 V) never do — water gives H₂ instead.'],
              ['Anode (oxidation)', 'The anion vs water: 2H₂O → O₂ + 4H⁺ + 4e⁻ (reduction potential +1.23 V); in base, 4OH⁻ → O₂ + 2H₂O + 4e⁻', 'The one LOWER on the table (easiest to oxidize). I⁻ and Br⁻ give I₂ and Br₂. SO₄²⁻ and NO₃⁻ can’t be oxidized (S and N are already at their maximum) → O₂. Cl⁻ usually gives Cl₂ in concentrated solution because O₂ needs a large overvoltage.']
            ]}
          />
          <Worked
            title="Worked example 2 — aqueous NaOH (slide 79)"
            steps={[
              'Cathode (−): Na⁺ (−2.71 V) loses to water (−0.83 V): 4H₂O + 4e⁻ → 2H₂ + 4OH⁻.',
              'Anode (+): 4OH⁻ → O₂ + 2H₂O + 4e⁻ (reduction potential +0.40 V).',
              'Net: 2H₂O → 2H₂ + O₂ — the water is split; Na⁺ is a spectator.',
              'E° = −0.83 − (+0.40) = −1.23 V → apply more than 1.23 V.'
            ]}
            answer="H₂ at the cathode, O₂ at the anode (2 : 1 by volume)"
          />
          <Worked
            title="Worked example 3 — aqueous SnCl₂ (slide 77)"
            steps={[
              'Cathode: Sn²⁺ (−0.14 V) beats water (−0.83 V) → Sn²⁺ + 2e⁻ → Sn(s), the gray metal crystals on slide 77.',
              'Anode: 2Cl⁻ → Cl₂(g) + 2e⁻, the yellow-green gas.',
              'Overall: Sn²⁺(aq) + 2Cl⁻(aq) → Sn(s) + Cl₂(g); E° = −0.14 − 1.36 = −1.50 V, so it needs the power supply.'
            ]}
            answer="Sn at the cathode, Cl₂ at the anode"
          />
          <p>
            Two industrial examples from the slides. <strong>Copper refining</strong> (slide 83): slabs of impure Cu are the anodes; Cu is oxidized to
            Cu²⁺, travels through CuSO₄/H₂SO₄, and is reduced as pure Cu on thin cathode sheets (less active impurities such as Ag and Au fall to the
            bottom as sludge). <strong>Aluminum production</strong> (the Hall process, slide 85): Al₂O₃ dissolved in molten cryolite (Na₃AlF₆) is
            electrolyzed; Al³⁺ is reduced to molten Al at the carbon-lined cathode and the graphite anodes burn away as CO₂: 2Al₂O₃ + 3C → 4Al + 3CO₂.
          </p>
          <Table
            headers={['', 'Voltaic (galvanic) cell', 'Electrolytic cell']}
            rows={[
              ['Reaction', 'Spontaneous (E° > 0, ΔG° < 0)', 'Non-spontaneous (E° < 0, ΔG° > 0)'],
              ['Energy conversion', 'Chemical → electrical', 'Electrical → chemical'],
              ['Anode', 'Oxidation, NEGATIVE', 'Oxidation, POSITIVE'],
              ['Cathode', 'Reduction, POSITIVE', 'Reduction, NEGATIVE'],
              ['Electrons in the wire', 'Anode → cathode, on their own', 'Anode → power supply → cathode, forced'],
              ['Examples', 'Batteries, fuel cells, corrosion', 'Electroplating, Cu refining, Na/Cl₂/Al production, recharging a battery']
            ]}
          />
          <ExamTip>
            The concept review’s chapter goals include “What is the difference between voltaic cells and electrolysis?” — a ready-made short-answer or
            essay question. Expect MCQs on electrode signs in electrolysis, the products of molten vs aqueous electrolysis, and the minimum voltage
            (|E°cell|).
          </ExamTip>
        </>
      )
    },
    /* ------------------------------------------------------------------ 10 */
    {
      id: 'faraday',
      title: 'Counting electrons — Faraday’s-law calculations',
      subtitle: 'Amps × seconds → coulombs → moles of electrons → grams',
      images: [
        { src: 'ch19_electrochem/19j_current_faraday_slide090.png', alt: 'I (amps) = coulombs/second and 1 Faraday = 96,500 coulombs per mole of electrons', caption: 'Lecture slide 90 — the two conversion factors: I = C/s and 1 F = 96,500 C/mol e⁻.' },
        { src: 'ch19_electrochem/19j_silver_plating_problem_slide092.png', alt: 'Worked problem: 1.50 A through Ag+ for 15.0 min deposits 1.51 g Ag', caption: 'Lecture slide 92 — silver plating, worked with dimensional analysis (the first line should read 15.0 min).' }
      ],
      content: (
        <>
          <p>
            Electrolysis is stoichiometry with electrons as a reactant. The half-reaction tells you how many electrons each atom needs (Ag⁺ + e⁻ → Ag:
            one; Cu²⁺ + 2e⁻ → Cu: two), and the current and time tell you how many electrons you supplied (slide 89):
          </p>
          <Eq>Charge:  Q (coulombs, C) = I (amperes, A = C/s) × t (seconds)</Eq>
          <Eq note="slide 60 gives 9.6485 × 10⁴; the equation sheet uses 96,500">1 Faraday (F) = 96,500 C per mole of electrons</Eq>
          <p>Michael Faraday (slide 86) coined the words anode, cathode, anion, cation and electrode. The road map runs in either direction:</p>
          <Eq>amps × seconds → coulombs → ÷ 96,500 → mol e⁻ → × (mol substance / mol e⁻) → × molar mass → grams</Eq>
          <Table
            headers={['Half-reaction', 'mol e⁻ per mol of product']}
            rows={[
              ['Ag⁺ + e⁻ → Ag', '1'],
              ['Cu²⁺ + 2e⁻ → Cu', '2'],
              ['Al³⁺ + 3e⁻ → Al', '3'],
              ['Pb + HSO₄⁻ → PbSO₄ + H⁺ + 2e⁻', '2 per Pb'],
              ['2Cl⁻ → Cl₂ + 2e⁻', '2 per Cl₂'],
              ['2H₂O → O₂ + 4H⁺ + 4e⁻', '4 per O₂']
            ]}
          />
          <Worked
            title="Worked example 1 — mass plated (slides 91–92)"
            given="1.50 A through Ag⁺(aq) for 15.0 min"
            steps={[
              't = 15.0 min × 60 s/min = 900 s',
              'Q = 1.50 C/s × 900 s = 1350 C',
              'mol e⁻ = 1350 C ÷ 96,500 C/mol = 0.01399 mol e⁻',
              'Ag⁺ + e⁻ → Ag, so mol Ag = 0.01399 mol',
              'mass = 0.01399 mol × 107.9 g/mol = 1.51 g Ag'
            ]}
            answer="1.51 g Ag"
          />
          <Callout kind="info" title="Typo on slide 92">
            The slide’s first line prints “1.5 min”; the 1350 C it calculates only works for 15.0 min = 900 s.
          </Callout>
          <Worked
            title="Worked example 2 — how long will it last? (slide 93)"
            given="Lead battery anode: Pb + HSO₄⁻ → PbSO₄ + H⁺ + 2e⁻; 454 g Pb available; current 1.50 A"
            steps={[
              'mol Pb = 454 g ÷ 207.2 g/mol = 2.191 mol',
              'mol e⁻ = 2.191 × 2 = 4.382 mol e⁻',
              'Q = 4.382 mol × 96,500 C/mol = 4.229 × 10⁵ C',
              't = Q / I = 4.229 × 10⁵ C ÷ 1.50 C/s = 2.819 × 10⁵ s',
              '÷ 60 s/min ÷ 60 min/h → 78.3 h'
            ]}
            answer="78.3 hours"
          />
          <Worked
            title="Worked example 3 — solving for time: chrome plating"
            given="How long must 10.0 A flow to deposit 5.00 g of Cr from a Cr³⁺ solution? (Cr = 52.00 g/mol)"
            steps={[
              'mol Cr = 5.00 g ÷ 52.00 g/mol = 0.09615 mol',
              'Cr³⁺ + 3e⁻ → Cr: mol e⁻ = 3 × 0.09615 = 0.2885 mol',
              'Q = 0.2885 mol × 96,500 C/mol = 2.784 × 10⁴ C',
              't = 2.784 × 10⁴ C ÷ 10.0 C/s = 2784 s = 46.4 min'
            ]}
            answer="≈ 46.4 min"
          />
          <Callout kind="warn" title="Faraday traps">
            Convert time to SECONDS. Use the electron count from the half-reaction — forgetting the ×2 for Pb or the ÷2 for Cu doubles or halves the
            answer. F = 96,500 C/mol, not 96.5. Keep moles of electrons separate from moles of metal. And here Q means charge, not the reaction
            quotient from the Nernst equation.
          </Callout>
          <Mnemonic title="Faraday’s law" means="Q = I × t (C = A·s); mol e⁻ = Q / 96,500; mol metal = mol e⁻ ÷ electrons per ion; grams = mol × molar mass.">
            How much you deliver = <strong>how hard × how long</strong>: coulombs = amps × seconds. Every 96,500 coulombs is one mole of electrons — one
            “Faraday” of juice — and the half-reaction tells you how many electrons each metal ion needs before it gets off (Ag⁺ 1, Cu²⁺ 2, Al³⁺ 3).
          </Mnemonic>
          <ExamTip>
            Slides 89–93 are a worked problem set (silver plating and lead-battery lifetime), and the equation sheet gives 1 F = 96,500 C/mol. Exam 3
            had no Faraday problem, so the cumulative final may well have one: mass plated, time or current.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Redox reaction', def: 'Electron-transfer reaction: one species is oxidized while another is reduced.', tag: 'core', tagColor: 'sky' },
      { term: 'Oxidation', def: 'Loss of electrons; oxidation number increases. Happens at the anode.', tag: 'core', tagColor: 'sky' },
      { term: 'Reduction', def: 'Gain of electrons; oxidation number decreases. Happens at the cathode.', tag: 'core', tagColor: 'sky' },
      { term: 'Oxidation number', def: 'Charge an atom would have if all bonds were ionic; sums to 0 (neutral) or to the ion’s charge.' },
      { term: 'Oxidizing agent', def: 'Electron acceptor; is itself reduced. Left side of the E° table, strongest at the top (F₂).' },
      { term: 'Reducing agent', def: 'Electron donor; is itself oxidized. Right side of the E° table, strongest at the bottom (Li).' },
      { term: 'Half-reaction', def: 'Just the oxidation or just the reduction, with the electrons written in.' },
      { term: 'Voltaic (galvanic) cell', def: 'Uses a spontaneous redox reaction to produce a current; anode (−), cathode (+).', tag: 'exam', tagColor: 'red' },
      { term: 'Electrolytic cell', def: 'Uses an external DC source to drive a non-spontaneous reaction; anode (+), cathode (−).', tag: 'exam', tagColor: 'red' },
      { term: 'Anode', def: 'Electrode where oxidation occurs; loses mass; attracts anions; negative in a voltaic cell.' },
      { term: 'Cathode', def: 'Electrode where reduction occurs; gains mass; attracts cations; positive in a voltaic cell.' },
      { term: 'Salt bridge', def: 'Tube of unreactive electrolyte (KNO₃, NaNO₃, KCl) that lets ions — never electrons — move between half-cells to keep them neutral.' },
      { term: 'Inert electrode', def: 'A conductor that does not react (Pt, graphite), used when no solid metal is part of the half-reaction (SHE, Fe³⁺/Fe²⁺).' },
      { term: 'Cell notation', def: 'anode | anode solution || cathode solution | cathode; | = phase boundary, || = salt bridge.' },
      { term: 'Cell potential (emf)', def: 'The voltage that drives electrons from anode to cathode; E° when everything is in its standard state.' },
      { term: 'Standard reduction potential, E°', def: 'Tendency of a half-reaction to occur as a reduction, measured against the SHE at 1 M, 1 atm, 25 °C.' },
      { term: 'Standard hydrogen electrode (SHE)', def: '2H⁺(1 M) + 2e⁻ ⇌ H₂(1 atm) on Pt; defined as 0.00 V.' },
      { term: 'Faraday constant, F', def: '96,500 C per mole of electrons (= 96,500 J/V·mol e⁻).' },
      { term: 'Nernst equation', def: 'E = E° − (0.0592/n) log Q: the cell potential under non-standard conditions.' },
      { term: 'Concentration cell', def: 'Same half-reaction on both sides at different concentrations; E° = 0 and the dilute side is the anode.' },
      { term: 'Primary battery', def: 'Non-rechargeable cell (dry cell, alkaline).' },
      { term: 'Secondary battery', def: 'Rechargeable storage cell (lead storage, Ni-Cad, lithium-ion).' },
      { term: 'Fuel cell', def: 'Voltaic cell fed continuously with fuel (H₂) and oxidant (O₂); the product is water.' },
      { term: 'Corrosion', def: 'Unwanted oxidation of a metal; rusting is Fe → Fe²⁺ at anodic sites with O₂ reduced at cathodic sites.' },
      { term: 'Sacrificial anode', def: 'A more active metal (Zn, Mg) in contact with iron that is oxidized instead of it (galvanizing, cathodic protection).' }
    ],
    laws: [
      { name: 'Standard cell potential', desc: 'E°cell = E°cathode − E°anode (both as reduction potentials from the table)' },
      { name: 'Free energy and cell potential', desc: 'ΔG° = −nFE° (n = mol e⁻ transferred; F = 96,500 C/mol; 1 C·V = 1 J)' },
      { name: 'Free energy and K', desc: 'ΔG° = −RT ln K (R = 8.314 J/K·mol, T in kelvin)' },
      { name: 'E° and K at 25 °C', desc: 'log K = nE°/0.0592, i.e. E° = (0.0592/n) log K; ln form: E° = (0.0257/n) ln K (the equation sheet writes “ln Q” and “log Q” here — true when Q = K, at equilibrium)' },
      { name: 'Nernst equation (general)', desc: 'E = E° − (RT/nF) ln Q' },
      { name: 'Nernst equation (25 °C)', desc: 'E = E° − (0.0257/n) ln Q = E° − (0.0592/n) log Q' },
      { name: 'At equilibrium', desc: 'Q = K, Ecell = 0, ΔG = 0 (E° is unchanged — it is a constant)' },
      { name: 'Sign relationships', desc: 'E° > 0 ⇔ ΔG° < 0 ⇔ K > 1 (product-favored); all three reverse together' },
      { name: 'Charge and current', desc: 'Q (C) = I (A) × t (s)' },
      { name: 'Faraday constant', desc: '1 F = 96,500 C/mol e⁻ (slides: 9.6485 × 10⁴ C/mol)' },
      { name: 'Oxidation-number sum rule', desc: 'Sum of oxidation numbers = 0 for a neutral species, = the charge for an ion' }
    ],
    methods: [
      { name: 'Assign oxidation numbers', expand: 'element 0 → ion = charge → F, O, H → solve', desc: 'Apply the rules in priority order, set the sum equal to the overall charge, solve for x and divide by the number of that atom.' },
      { name: 'Balance redox in acid', expand: 'split · atoms · H₂O · H⁺ · e⁻ · match · add', desc: '1) Oxidation numbers, split into halves. 2) Balance atoms other than O and H. 3) O with H₂O. 4) H with H⁺. 5) Charge with e⁻ on the more positive side. 6) Multiply so electrons match. 7) Add, cancel, check atoms and charge.' },
      { name: 'Balance redox in base', expand: 'acid method + OH⁻ to both sides', desc: 'Balance as in acid, then add one OH⁻ per H⁺ to BOTH sides, convert H⁺ + OH⁻ → H₂O and cancel waters. No H⁺ may remain.' },
      { name: 'Write cell notation', expand: 'anode | soln || soln | cathode', desc: 'Identify the oxidation (anode, left) and reduction (cathode, right); list phases outward from each electrode with |; use || for the salt bridge; add Pt if there is no solid conductor.' },
      { name: 'E°cell and spontaneity', expand: 'higher E° = cathode', desc: 'Look up both reduction potentials; cathode = higher (NW oxidizing agent), anode = lower (SE reducing agent); E°cell = E°cat − E°an; positive means spontaneous. Never multiply E° by coefficients.' },
      { name: 'Convert E° ⇄ ΔG° ⇄ K', expand: '−nFE° · nE°/0.0592 · −RT ln K', desc: 'Get n from the balanced equation. ΔG° = −nFE° (J → kJ). log K = nE°/0.0592, K = 10^(log K). Check the signs: E° > 0, ΔG° < 0, K > 1 go together.' },
      { name: 'Nernst calculation', expand: 'E° → n → Q → log Q → E', desc: 'E° from the table; n from the balanced equation; Q = products/reactants with exponents (omit solids and liquids); E = E° − (0.0592/n) log Q; check that Q > 1 gives E < E°.' },
      { name: 'Predict electrolysis products', expand: 'molten: its own ions · aqueous: compete with water', desc: 'Molten salt: cation → metal at the cathode, anion → nonmetal at the anode. Aqueous: the cathode reduces whichever has the higher E° (metal ion vs H₂O → H₂); the anode oxidizes the easiest species (halide vs H₂O → O₂; never SO₄²⁻ or NO₃⁻). Minimum voltage = |E°cell|.' },
      { name: 'Faraday calculation', expand: 'A × s → C → mol e⁻ → mol metal → g', desc: 'Q = I·t (in seconds!); mol e⁻ = Q/96,500; use the half-reaction ratio; × molar mass. Run it backward for time or current.' }
    ],
    mnemonics: [
      { name: 'Oxidation vs reduction (OIL RIG / LEO says GER)', mnemonic: 'The roughneck home from three weeks on the OIL RIG loses his load in four seconds — Oxidation Is Losing; whoever’s on the receiving end gains it — Reduction Is Gaining. LEO the horny lion says GER: Lose Electrons = Oxidation, Gain Electrons = Reduction. Nobody blows a load into thin air.', means: 'Oxidation = loss of e⁻ (oxidation number up); reduction = gain of e⁻ (oxidation number down); electrons lost = electrons gained, so they always happen together.' },
      { name: 'Oxidizing agent vs reducing agent', mnemonic: 'A cock-blocker blocks OTHER people’s cocks, never his own: the oxidizing agent oxidizes somebody else by stealing their electrons, so it gets reduced; the reducing agent reduces somebody else by giving its electrons away, so it gets oxidized.', means: 'Oxidizing agent = electron acceptor, itself reduced; reducing agent = electron donor, itself oxidized. Agents are reactants.' },
      { name: 'Balancing a half-reaction', mnemonic: 'Get it WET, get it HORNY, then ELECTRIFY it: H₂O for oxygen, H⁺ for hydrogen, e⁻ for charge. In base you have to PULL OUT — add an OH⁻ for every H⁺ on both sides. Never use naked O₂ or H₂.', means: 'Balance O with H₂O, H with H⁺, charge with electrons; in base add OH⁻ to both sides to neutralize H⁺; never add O₂, O, O²⁻, H₂ or H.' },
      { name: 'Which electrode does what (An Ox, Red Cat)', mnemonic: 'AN OX takes a giant dump at the ANode (OXidation) and the anode loses mass; the RED CAT gets fed at the CAThode (REDuction) — fat cat, gains mass.', means: 'Oxidation always at the anode (mass lost); reduction always at the cathode (mass gained) — in every kind of cell.' },
      { name: 'Electron flow', mnemonic: 'Electrons go alphabetical — from the Ass to the Crotch: Anode → Cathode, through the outside wire only. The salt bridge is the ions’ road.', means: 'Electrons flow through the external wire from anode to cathode; never through the salt bridge.' },
      { name: 'Salt-bridge ion migration', mnemonic: 'ANions screw the ANode, CATions screw the CAThode — each only hooks up with the electrode that shares its first letters.', means: 'Anions migrate toward the anode and cations toward the cathode, keeping both compartments neutral.' },
      { name: 'Cell notation', mnemonic: 'Cell notation is a butt: anode cheek on the left, the || crack (salt bridge) down the middle, cathode cheek on the right — A, B, C. The single | lines are panty lines (phase boundaries).', means: 'anode | anode solution || cathode solution | cathode; electrons flow left → right.' },
      { name: 'Reading the E° table', mnemonic: 'Northwest sucks, southeast blows: the thirstiest electron-sucker is top-left (F₂) and the easiest lay is bottom-right (Li). It only happens when the sucker is northwest of the blower.', means: 'Strongest oxidizing agents top-left; strongest reducing agents bottom-right; a left-side species reacts with any right-side species below it.' },
      { name: 'E°cell = E°cathode − E°anode', mnemonic: 'The cathode is always on top: E°(top) − E°(bottom). A cell that actually gets off always comes out positive — a negative number means you put the bottom on top.', means: 'Cathode = the half-reaction higher on the table; E°cell > 0 for a working voltaic cell.' },
      { name: 'Never multiply E°', mnemonic: 'Voltage is hardness, not length — size doesn’t matter. Doubling the equation is a bigger package, not a harder one. ΔG° is the total load: that one scales with n.', means: 'E° is intensive and is not multiplied by coefficients; ΔG° = −nFE° is extensive.' },
      { name: 'Signs of E°, ΔG° and K', mnemonic: 'Positive vibes, negative Gibbs, big K: positive E° means the reaction is horny, ΔG° is negative and K is huge — it’s happening. Negative E° = positive ΔG° = K < 1: limp.', means: 'E° > 0 ⇔ ΔG° < 0 ⇔ K > 1; E° < 0 ⇔ ΔG° > 0 ⇔ K < 1.' },
      { name: 'Nernst and the dead battery', mnemonic: 'Big Q, soft E: as products pile up E sags below E°; stack the reactants and it’s harder than E°. When Q hits K it’s completely limp — Ecell = 0, the post-nut dead battery. E° is a tattoo, not a mood: it never changes.', means: 'E = E° − (0.0592/n) log Q; Q > 1 → E < E°; Q < 1 → E > E°; at equilibrium Q = K and Ecell = 0 while E° stays constant.' },
      { name: 'Electrode signs: galvanic vs electrolytic', mnemonic: 'GAN — Galvanic Anode Negative: a battery’s anode is a negative asshole that gives it up for free. Electrolysis is chemical Viagra: the power supply forces a reaction that can’t get it up on its own by wiring the anode POSITIVE and the cathode NEGATIVE.', means: 'Galvanic: anode (−), cathode (+), spontaneous. Electrolytic: anode (+), cathode (−), driven by an applied voltage ≥ |E°cell|. Oxidation at the anode in both.' },
      { name: 'Faraday’s law', mnemonic: 'How much you deliver = how hard × how long: coulombs = amps × seconds. Every 96,500 C is one mole of electrons, and the half-reaction says how many each ion needs before it gets off (Ag⁺ 1, Cu²⁺ 2, Al³⁺ 3).', means: 'Q = I × t; mol e⁻ = Q/96,500; mol metal = mol e⁻ ÷ electrons per ion; × molar mass for grams.' }
    ],
    diagrams: [
      { title: 'Voltaic cell (Zn/Cu)', visual: <GalvanicCell maxWidth={440} />, caption: 'Anode (−) oxidation on the left; electrons through the wire to the cathode (+); anions to the anode and cations to the cathode through the salt bridge.' },
      { title: 'Potential ladder', visual: <PotentialLadder maxWidth={480} />, caption: 'Top-left = strongest oxidizing agents; bottom-right = strongest reducing agents; northwest–southeast pairs react.' },
      { title: 'E° – ΔG° – K triangle', visual: <ThermoTriangle maxWidth={420} />, caption: 'Any one of the three gives the other two; their signs move together.' },
      { title: 'Electrolytic cell (molten NaCl)', visual: <ElectrolysisCell maxWidth={440} />, caption: 'Polarity flips: anode (+), cathode (−); a supply of at least 4.07 V forces 2NaCl → 2Na + Cl₂.' }
    ]
  },
  questions: [
    /* ================= Exam 3 (2025), Q15–Q29 ================= */
    {
      source: 'Exam 3 (2025) · Q15',
      type: 'mcq',
      q: 'What is the coefficient for hydroxide, and how many electrons are transferred after balancing the reaction?\nPb(OH)₄²⁻ + ClO⁻ → PbO₂ + Cl⁻ + OH⁻ + H₂O',
      choices: ['2 OH⁻ and 2 electrons', '2 OH⁻ and 4 electrons', '3 OH⁻ and 4 electrons', '1 OH⁻ and 2 electrons'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Oxidation numbers: Pb goes from +2 in Pb(OH)₄²⁻ to +4 in PbO₂ (oxidized, loses 2 e⁻); Cl goes from +1 in ClO⁻ to −1 in Cl⁻ (reduced, gains 2 e⁻). So 2 electrons are transferred and no multiplying is needed.\nOxidation (balance as if in acid first): Pb(OH)₄²⁻ → PbO₂ + 2 H₂O + 2 e⁻ (O: 4 = 2 + 2; H: 4 = 4; charge −2 = −2)\nReduction: ClO⁻ + 2 H⁺ + 2 e⁻ → Cl⁻ + H₂O\nAdd: Pb(OH)₄²⁻ + ClO⁻ + 2 H⁺ → PbO₂ + Cl⁻ + 3 H₂O\nBasic: add 2 OH⁻ to both sides; 2 H⁺ + 2 OH⁻ = 2 H₂O on the left; cancel 2 H₂O:\nPb(OH)₄²⁻ + ClO⁻ → PbO₂ + Cl⁻ + 2 OH⁻ + H₂O\nCharge check: −2 + (−1) = −3 on the left; −1 + (−2) = −3 on the right ✔\nAnswer: 2 OH⁻ and 2 electrons (A). B and C use 4 electrons, which would need Pb to change by 4 or two Pb atoms; D (1 OH⁻) leaves the charge unbalanced (−3 vs −2).'
    },
    {
      source: 'Exam 3 (2025) · Q16',
      type: 'mcq',
      q: 'Which of the following equations is the correct form of the Nernst equation?',
      choices: ['E = E° − (RT/nF) ln Q', 'E = E° + log(RT/nF)', 'E = E° − (RT/nF) log Q', 'E° = E − (RT/nF) ln Q', 'E = E° − (nF/RT) ln Q'],
      correct: 0,
      difficulty: 'E',
      explanation: 'The Nernst equation corrects the standard potential for non-standard concentrations: E = E° − (RT/nF) ln Q. At 25 °C RT/F = 0.0257 V, so E = E° − (0.0257/n) ln Q, and switching ln to log (× 2.303) gives E = E° − (0.0592/n) log Q.\nC is wrong because RT/nF goes with ln; with log you need 2.303RT/nF. D swaps E and E°. E flips the fraction (nF/RT would make the correction enormous). B has no Q in it at all.'
    },
    {
      source: 'Exam 3 (2025) · Q17',
      type: 'mcq',
      q: 'Which substance is the reducing agent in the following reaction?\n4H⁺(aq) + 2Cl⁻(aq) + MnO₂(s) → Cl₂(g) + Mn²⁺(aq) + 2H₂O(l)',
      choices: ['H⁺(aq)', 'Cl₂(g)', 'Mn²⁺(aq)', 'MnO₂(s)', 'Cl⁻(aq)'],
      correct: 4,
      difficulty: 'E',
      explanation: 'Assign oxidation numbers. Cl goes −1 (Cl⁻) → 0 (Cl₂): it loses electrons, so Cl⁻ is oxidized and is the REDUCING agent. Mn goes +4 (MnO₂) → +2 (Mn²⁺): it gains electrons, so MnO₂ is reduced and is the OXIDIZING agent. H stays +1 and O stays −2, so H⁺ is only there to make water.\nTraps: agents are always reactants, so Cl₂ and Mn²⁺ (products) cannot be the answer; MnO₂ is the oxidizing agent, not the reducing agent.'
    },
    {
      source: 'Exam 3 (2025) · Q18',
      type: 'mcq',
      q: 'Identify the strongest oxidizing agent based on the following half-reactions. The standard reduction potentials are listed below:\n+1.22 V   MnO₂(s) + 4H⁺(aq) + 2e⁻ → Mn²⁺(aq) + 2H₂O(l)\n+0.61 V   Hg₂SO₄(s) + 2e⁻ → 2Hg(l) + SO₄²⁻(aq)\n−0.95 V   SnO₂(s) + 2H₂O(l) + 4e⁻ → Sn(s) + 4OH⁻(aq)\n−1.48 V   Cr(OH)₃(s) + 3e⁻ → Cr(s) + 3OH⁻(aq)',
      choices: ['Cr', 'MnO₂', 'Sn', 'Hg', 'Hg₂SO₄'],
      correct: 1,
      difficulty: 'E',
      explanation: 'An oxidizing agent gets reduced, so it must be a species on the LEFT (reactant side) of a reduction half-reaction, and the more positive the E°, the stronger it pulls electrons. MnO₂ sits on the left of the most positive half-reaction (+1.22 V), so it is the strongest oxidizing agent.\nCr, Sn and Hg are on the right (products of reduction), so they are reducing agents, not oxidizing agents. Hg₂SO₄ is an oxidizing agent but a weaker one (+0.61 V). (Bonus: Cr, at the bottom right, is the strongest REDUCING agent in this list.)'
    },
    {
      source: 'Exam 3 (2025) · Q19',
      type: 'mcq',
      q: 'In one episode of the TV sitcom, Gilligan’s Island, the “professor” constructed voltaic cells to use as substitutes for their radio’s dead batteries. Which scraps of metal from their damaged boat, the Minnow, could best be used to create a 1.5 V voltaic cell? (Assume that coconuts make great beakers and that seawater is a terrific electrolyte!)\nMetal/Metal ion — E\nlead/lead(II) (fishing weights)   −0.126\niron/iron(II) (the anchor)   −0.44\nsilver/silver(I) (Mrs. Howell’s brooch)   −0.799\naluminum/aluminum(III) (the boat’s flagpole)   −1.677',
      choices: ['silver anode and lead cathode', 'aluminum anode and silver cathode', 'aluminum anode and lead cathode', 'lead cathode and silver anode', 'iron anode and aluminum cathode'],
      correct: 2,
      difficulty: 'M',
      explanation: 'E°cell = E°cathode − E°anode, and for a working (voltaic) cell it must be positive, so the metal with the more negative E° is the anode.\nLead cathode, aluminum anode (C): −0.126 − (−1.677) = +1.551 V ≈ 1.5 V ✔\nTwo problems on the printed exam and key:\n1) The key’s handwritten work wrote “−0.44 − (−1677)”. −0.44 V is IRON’s value, and −0.44 − (−1.677) = 1.237 V, not 1.5 V. The correct working uses lead’s −0.126 V, as above. The circled answer C is still right.\n2) The table prints silver as −0.799 V. The true value is +0.799 V (silver is a noble metal, well above hydrogen). With the true value, aluminum anode/silver cathode (B) gives 0.799 − (−1.677) = 2.48 V — too high; even with the printed value it gives 0.878 V. Either way B is not ≈ 1.5 V.\nA and D (silver anode, lead cathode): with real values −0.126 − 0.799 = −0.925 V, not spontaneous. E (aluminum as the cathode): −1.677 − (−0.44) = −1.24 V, not spontaneous; the most negative metal (Al) has to be the anode.'
    },
    {
      source: 'Exam 3 (2025) · Q20',
      type: 'mcq',
      q: 'Using the Table of Standard Reduction Potentials table shown below, what is the standard cell potential, E° for an electrochemical cell that has iron (Fe) and magnesium (Mg) electrodes? Also, identify the cathode.\nStandard Reduction Potentials (volts) in Aqueous Solution\nPb⁴⁺ + 2e⁻ → Pb²⁺   +1.80\nAu³⁺ + 3e⁻ → Au   +1.50\nFe³⁺ + 3e⁻ → Fe   +0.771\nI₂ + 2e⁻ → 2 I⁻   +0.535\nPb²⁺ + 2e⁻ → Pb   −0.124\nAl³⁺ + 3e⁻ → Al   −1.66\nMg²⁺ + 2e⁻ → Mg   −2.37\nK⁺ + e⁻ → K   −2.93',
      choices: ['+3.14 V with Fe as the cathode', '−3.14 V with Mg as the cathode', '+3.14 V with Mg as the cathode', '+1.60 V with Fe as the cathode', '−3.14 V with Fe as the cathode'],
      correct: 0,
      difficulty: 'M',
      explanation: '(No answer is circled on the key; the instructor’s notes write “← Cathode” beside the Fe row and “Anode” beside the Mg row, which points to A.)\nIntended answer, using the exam’s table: Mg has the more negative E° (−2.37 V), so Mg is oxidized at the anode and Fe is the cathode.\nE°cell = E°cathode − E°anode = 0.771 − (−2.37) = +3.14 V → A\nThe issue: the row “Fe³⁺ + 3e⁻ → Fe, +0.771 V” is wrong. +0.771 V is the potential of Fe³⁺ + e⁻ → Fe²⁺ (no iron metal forms). The real values are Fe²⁺ + 2e⁻ → Fe = −0.44 V (and Fe³⁺ + 3e⁻ → Fe ≈ −0.04 V). A real Fe/Mg cell therefore gives E° = −0.44 − (−2.37) = +1.93 V, still with Fe as the cathode. On the exam, use the table you are given → A; just know that the real cell is about 1.9 V.\nWhy the others are wrong: B and E are negative — a galvanic cell is set up so that E° comes out positive, and a negative value means you subtracted backwards. C has the right size but makes Mg (the more negative, more easily oxidized metal) the cathode. D (1.60 V) is what you get by adding the values (0.771 + (−2.37) = −1.60) and dropping the sign.'
    },
    {
      source: 'Exam 3 (2025) · Q21',
      type: 'mcq',
      q: 'What are the original and final oxidation numbers for iron in the smelting of iron from iron oxide?\nFe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g)',
      choices: ['+2 → 0', '+6 → 0', '+3 → 0', '0 → +2', 'No change'],
      correct: 2,
      difficulty: 'E',
      explanation: 'In Fe₂O₃ each O is −2 and the compound is neutral: 2x + 3(−2) = 0 → 2x = +6 → x = +3. In Fe(s), a free element, the oxidation number is 0. So iron goes +3 → 0: it gains electrons and is reduced (CO is the reducing agent; C goes +2 → +4).\nB (+6) is the trap of forgetting to divide the total +6 by the TWO iron atoms. A (+2) would be FeO. D runs in the wrong direction.'
    },
    {
      source: 'Exam 3 (2025) · Q22',
      type: 'mcq',
      q: 'A voltaic cell is constructed based on the oxidation of zinc metal and the reduction of silver cations. Solutions of silver nitrate and zinc nitrate also were used. Which statement is true regarding the direction of electron flow through the external wire?\n(Figure: the zinc electrode stands in the left beaker, a; b is the bridge between the beakers; the right beaker, c, holds electrode d; a wire joins the zinc to d.)',
      visual: <img src={IMG('19q_exam3_q22_zn_ag_cell.png')} alt="Exam 3 Q22 diagram: zinc electrode in the left beaker (a), bridge (b), right beaker (c) with electrode d, wire between electrodes" className="rounded border border-slate-200 h-auto" style={{ maxWidth: 460, width: '100%' }} />,
      choices: ['Electrons flow from left to right, from the Zinc', 'Electrons flow from right to left, to the Zinc', 'The zinc electrode will get larger as more zinc forms', 'Anions will flow through the “bridge” from the zinc side to the silver side'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Zinc is oxidized (Zn → Zn²⁺ + 2e⁻), so the zinc electrode on the left is the anode; silver ions are reduced at electrode d (Ag⁺ + e⁻ → Ag), the cathode on the right. Electrons always travel through the external wire from anode to cathode — left to right, away from the zinc (A).\nB is the reverse. C is backwards: the anode LOSES mass as Zn dissolves into Zn²⁺; it is the silver cathode that grows. D is backwards too: anions in the bridge migrate TOWARD the anode (the zinc side) to balance the Zn²⁺ being produced there, while cations migrate toward the silver side.'
    },
    {
      source: 'Exam 3 (2025) · Q23',
      type: 'mcq',
      q: 'When a voltaic cell reaches equilibrium, __________\nlog K = nE°/ 0.0592',
      choices: ['E°= K', 'Ecell = 0', 'E°cell = Q', 'E°cell = K'],
      correct: 1,
      difficulty: 'M',
      explanation: '(The original choice B reads “E°cell = 0”, and the key’s worked note says “At equilibrium K = 1, so E° = (0.0592/n) log 1 = 0”. That reasoning is wrong, so the choice is reworded here to “Ecell = 0”.)\nWhat actually happens: as the cell runs, Q grows until Q = K. Put that into the Nernst equation: E = E° − (0.0592/n) log K. Because log K = nE°/0.0592, the term (0.0592/n) log K equals E°, so E = E° − E° = 0. The NON-standard cell potential is zero: the battery is dead, ΔG = 0, and there is no further net reaction.\nE°cell does NOT become zero. It is a fixed constant of the reaction (E° = (0.0592/n) log K), and K does not turn into 1 at equilibrium — K is whatever it is, often huge. A, C and D set a voltage equal to a unitless ratio, which is meaningless.'
    },
    {
      source: 'Exam 3 (2025) · Q24',
      type: 'mcq',
      q: 'Identify the characteristics of a spontaneous redox reaction.',
      choices: ['ΔG° < 0', 'E°cell > 0', 'K > 1', 'All of those'],
      correct: 3,
      difficulty: 'E',
      explanation: '(The original choice B reads “ΔE°cell > 0”. A cell potential is not written with a Δ; it should read “E°cell > 0”, as here.)\nAll three describe the same product-favored reaction under standard conditions. ΔG° = −nFE°, so E° > 0 ⇔ ΔG° < 0; and ΔG° = −RT ln K, so ΔG° < 0 ⇔ ln K > 0 ⇔ K > 1. Picking just one of A–C is incomplete.'
    },
    {
      source: 'Exam 3 (2025) · Q25',
      type: 'mcq',
      q: 'The value of E° for the following reaction is 0.189 V. What is the value of Ecell given the concentrations shown below? Ecell = E°– [0.0592/n]log\n4H⁺(aq) + Fe(s) + NO₃⁻(aq) → Fe³⁺(aq) + NO(aq) + 2H₂O(l)    E° = 0.189 V\nConcentrations: [H⁺] = 0.1 M, [NO₃⁻] = 0.6 M, [Fe³⁺] = 1.0 M, [NO] = 0.5 M',
      choices: ['−0.215 V', '0.112 V', '0.189 V', '0.266 V'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Step 1 — n: Fe(s) → Fe³⁺ + 3e⁻ and 4H⁺ + NO₃⁻ + 3e⁻ → NO + 2H₂O, so n = 3.\nStep 2 — Q (products over reactants; Fe(s) and H₂O(l) are left out; H⁺ is raised to its coefficient, 4):\nQ = [Fe³⁺][NO] / ([H⁺]⁴[NO₃⁻]) = (1.0)(0.5) / ((0.1)⁴(0.6)) = 0.5 / (6.0 × 10⁻⁵) = 8.33 × 10³\nStep 3 — log Q = 3.921\nStep 4 — E = 0.189 − (0.0592/3)(3.921) = 0.189 − 0.0774 = 0.112 V (B)\nQ > 1, so E must come out LESS than E° — a quick sanity check.\nD (0.266) adds the correction instead of subtracting it (or inverts Q). C ignores the concentrations (only right if Q = 1). A is not reachable with n = 3 and the correct Q.'
    },
    {
      source: 'Exam 3 (2025) · Q26',
      type: 'mcq',
      q: 'What is E° for the following balanced reaction, if K = 4.38 × 10¹⁰?\nZn(s) + Fe²⁺(aq) → Zn²⁺(aq) + Fe(s)\nlog K = nE°/ 0.0592',
      choices: ['−0.578 V', '+0.866 V', '−0.315 V', '+0.315 V'],
      correct: 3,
      difficulty: 'M',
      explanation: 'Rearrange: E° = (0.0592/n) log K. Zn gives 2 e⁻ to Fe²⁺, so n = 2.\nlog(4.38 × 10¹⁰) = 10.6415\nE° = (0.0592/2)(10.6415) = 0.0296 × 10.6415 = +0.315 V (D)\nCheck: K > 1 must give E° > 0, which rules out A and C. The table agrees: E° = E°(Fe²⁺/Fe) − E°(Zn²⁺/Zn) = −0.44 − (−0.76) = +0.32 V. B comes from mishandling n or the log.'
    },
    {
      source: 'Exam 3 (2025) · Q27',
      type: 'mcq',
      q: 'Given the electrochemical reaction shown, what is the standard free energy change ΔG° if E° = +1.61 V?\nMg / Mg²⁺(aq) // Zn²⁺(aq) / Zn    ΔG° = –96,500nE°cell (ΔG° in kJ/mol)',
      choices: ['−311 kJ/mol', '+311 kJ/mol', '−155 kJ/mol', '+155 kJ/mol'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Mg → Mg²⁺ + 2e⁻ and Zn²⁺ + 2e⁻ → Zn, so n = 2 mol e⁻.\nΔG° = −nFE° = −(2 mol e⁻)(96,500 C/mol e⁻)(1.61 V) = −310,730 J (1 C·V = 1 J)\n= −311 kJ/mol (A)\nA positive E° must give a negative ΔG° (spontaneous), so B and D are out. C (−155) is the n = 1 mistake. Don’t forget to convert J to kJ.'
    },
    {
      source: 'Exam 3 (2025) · Q28',
      type: 'mcq',
      q: 'Given the electrochemical reaction shown, if the standard reduction potential of Ag⁺ → Ag is +0.80 V, and the standard reduction potential of Cu²⁺ → Cu is +0.34V, what is E°cell for the following?\nCu(s) / Cu²⁺(aq) // Ag⁺(aq) / Ag(s)    E°cell = ??? V\nE°cell = E°cathode - E°anode',
      choices: ['+1.26 V', '+0.85 V', '+0.46 V', '−0.37 V'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Cell notation is written anode | anode solution || cathode solution | cathode, so Cu (left) is the anode and Ag (right) is the cathode.\nE°cell = E°cathode − E°anode = 0.80 − 0.34 = +0.46 V (C)\nA (+1.26) is the classic trap: 2(0.80) − 0.34 = 1.26 — doubling the silver potential because the balanced equation has 2 Ag⁺. Never multiply E° by coefficients; volts are intensive. A negative value would mean cathode and anode were swapped.'
    },
    {
      source: 'Exam 3 (2025) · Q29',
      type: 'mcq',
      q: 'Which of the following correctly ranks the “activity” (strength as reducing agents) of the elements Cu, Cd, and Zn, given the following observed reactivity information?\nZn + CuBr₂ → Cu + ZnBr₂\nCd + ZnBr₂ → No Reaction\nCu + CdBr₂ → No Reaction',
      choices: ['Zn > Cu > Cd', 'Zn > Cd > Cu', 'Cd > Cu > Zn', 'Cu > Cd > Zn'],
      correct: 1,
      difficulty: 'M',
      explanation: 'A metal that displaces another metal’s ion is the stronger reducing agent.\n• Zn + CuBr₂ reacts → Zn reduces Cu²⁺ → Zn > Cu\n• Cd + ZnBr₂, no reaction → Cd cannot reduce Zn²⁺ → Zn > Cd\n• Cu + CdBr₂, no reaction → Cu cannot reduce Cd²⁺ → Cd > Cu\nCombined: Zn > Cd > Cu (B). This matches the table: E° = −0.76 (Zn), −0.40 (Cd), +0.34 V (Cu); the most negative E° belongs to the strongest reducing agent.'
    },

    /* ================= Chapter 19 question bank ================= */
    {
      source: 'Ch 19 question bank · Q1',
      type: 'mcq',
      q: 'Write a balanced chemical equation for the following reaction in a basic solution.\nClO⁻(aq) + Cr(OH)₃(s) → Cl⁻(aq) + CrO₄²⁻(aq)',
      choices: [
        '3 ClO⁻(aq) + 2 Cr(OH)₃(s) + 4 OH⁻(aq) → 3 Cl⁻(aq) + 2 CrO₄²⁻(aq) + 5 H₂O(l)',
        'ClO⁻(aq) + Cr(OH)₃(s) + 3 OH⁻(aq) → Cl⁻(aq) + CrO₄²⁻(aq) + 3 H₂O(l)',
        '2 ClO⁻(aq) + 3 Cr(OH)₃(s) + 3 OH⁻(aq) → 2 Cl⁻(aq) + 3 CrO₄²⁻(aq) + 6 H₂O(l)',
        '4 ClO⁻(aq) + Cr(OH)₃(s) + 4 OH⁻(aq) → Cl⁻(aq) + CrO₄²⁻(aq) + 6 H₂O(l)',
        'ClO⁻(aq) + Cr(OH)₃(s) → Cl⁻(aq) + CrO₄²⁻(aq) + 3 H⁺(aq)'
      ],
      correct: 0,
      difficulty: 'H',
      explanation: 'Oxidation numbers: Cl +1 → −1 (gains 2 e⁻); Cr +3 → +6 (loses 3 e⁻).\nOxidation (acid first): Cr(OH)₃ + H₂O → CrO₄²⁻ + 5 H⁺ + 3 e⁻\nReduction: ClO⁻ + 2 H⁺ + 2 e⁻ → Cl⁻ + H₂O\nLCM of 3 and 2 is 6: × 2 the oxidation, × 3 the reduction:\n2 Cr(OH)₃ + 2 H₂O → 2 CrO₄²⁻ + 10 H⁺ + 6 e⁻\n3 ClO⁻ + 6 H⁺ + 6 e⁻ → 3 Cl⁻ + 3 H₂O\nAdd and cancel (6 e⁻, 6 H⁺, 2 H₂O): 3 ClO⁻ + 2 Cr(OH)₃ → 3 Cl⁻ + 2 CrO₄²⁻ + 4 H⁺ + H₂O\nBasic: add 4 OH⁻ to both sides; 4 H⁺ + 4 OH⁻ = 4 H₂O:\n3 ClO⁻ + 2 Cr(OH)₃ + 4 OH⁻ → 3 Cl⁻ + 2 CrO₄²⁻ + 5 H₂O (A)\nCharge check: −3 − 4 = −7 on the left; −3 − 4 = −7 on the right ✔\nE has H⁺ in a basic solution (never allowed). B–D don’t balance electrons (B has 2 e⁻ gained but 3 lost) or charge.'
    },
    {
      source: 'Ch 19 question bank · Q2',
      type: 'mcq',
      q: 'Write a balanced net ionic equation for the reaction below in an acidic solution.\nCr₂O₇²⁻(aq) + Ni(s) → Cr³⁺(aq) + Ni²⁺(aq)',
      choices: [
        'Cr₂O₇²⁻(aq) + 3 Ni(s) + 14 H⁺(aq) → 2 Cr³⁺(aq) + 3 Ni²⁺(aq) + 7 H₂O(l)',
        'Cr₂O₇²⁻(aq) + Ni(s) + 14 H⁺(aq) → 2 Cr³⁺(aq) + Ni²⁺(aq) + 7 H₂O(l)',
        'Cr₂O₇²⁻(aq) + 3 Ni(s) → 2 Cr³⁺(aq) + 3 Ni²⁺(aq) + O²⁻(aq)',
        'Cr₂O₇²⁻(aq) + Ni(s) + 14 H⁺(aq) → 2 Cr³⁺(aq) + Ni²⁺(aq) + 7 H₂O(l)',
        'Cr₂O₇²⁻(aq) + 3 Ni(s) + 7 H⁺(aq) → 2 Cr³⁺(aq) + 3 Ni²⁺(aq) + 7 OH⁻(aq)'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Reduction: Cr₂O₇²⁻ → 2 Cr³⁺ (balance Cr first). O: add 7 H₂O to the right. H: add 14 H⁺ to the left. Charge: left −2 + 14 = +12, right 2(+3) = +6 → add 6 e⁻ to the left:\nCr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O (each Cr: +6 → +3)\nOxidation: Ni → Ni²⁺ + 2 e⁻; multiply by 3 to supply 6 e⁻.\nSum: Cr₂O₇²⁻ + 3 Ni + 14 H⁺ → 2 Cr³⁺ + 3 Ni²⁺ + 7 H₂O (A)\nCharge check: −2 + 14 = +12 on the left; +6 + 6 = +12 on the right ✔\nB and D (printed identically in the original bank) use only 1 Ni, so 6 e⁻ are gained but only 2 lost and the charge is off (+12 vs +8). C invents O²⁻ (never balance O with O²⁻). E puts OH⁻ in an acidic solution.'
    },
    {
      source: 'Ch 19 question bank · Q3',
      type: 'mcq',
      q: 'In the context of the diagram given below, which of the following statements is true concerning half-cell II?',
      visual: <img src={IMG('19q_bank_q3_zn_cu_cell.png')} alt="Voltaic cell: half-cell I has a Zn electrode in Zn2+/NO3− solution, half-cell II has a Cu electrode in Cu2+/SO4 2− solution, KCl salt bridge, electrons flowing from Zn through a voltmeter to Cu" className="rounded border border-slate-200 h-auto" style={{ maxWidth: 360, width: '100%' }} />,
      choices: [
        '[Cu²⁺] decreases with time, and [K⁺] increases with time.',
        '[Cu²⁺] increases with time, and [K⁺] increases with time.',
        '[Cu²⁺] decreases with time, and [K⁺] decreases with time.',
        '[Cu²⁺] decreases with time, and [SO₄²⁻] decreases with time.',
        '[Cu²⁺] increases with time, and [SO₄²⁻] increases with time.'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'The diagram shows electrons leaving the Zn electrode (half-cell I) and entering the Cu electrode (half-cell II), so Zn is the anode and Cu is the cathode.\nIn half-cell II: Cu²⁺ + 2e⁻ → Cu(s). Cu²⁺ is used up, so [Cu²⁺] decreases (ruling out B and E).\nRemoving Cu²⁺ leaves extra negative charge (SO₄²⁻) behind, so CATIONS from the KCl salt bridge (K⁺) flow into half-cell II to keep it neutral → [K⁺] increases (A). Meanwhile Cl⁻ flows the other way into half-cell I, where Zn²⁺ is being produced.\nC has K⁺ moving the wrong way. D implies sulfate leaves, but it is the salt bridge’s ions that do the charge balancing.'
    },
    {
      source: 'Ch 19 question bank · Q4',
      type: 'mcq',
      q: 'Which of the following is the cell notation for a voltaic cell based on the following reaction?\nCu²⁺(aq) + Fe(s) → Cu(s) + Fe²⁺(aq)',
      choices: ['Cu(s) | Cu²⁺(aq) || Fe²⁺(aq) | Fe(s)', 'Fe(s) || Fe²⁺(aq), Cu²⁺(aq) | Cu(s)', 'Cu(s) || Cu²⁺(aq), Fe²⁺(aq) || Fe(s)', 'Cu(s) | Fe²⁺(aq) || Cu²⁺(aq) | Fe(s)', 'Fe(s) | Fe²⁺(aq) || Cu²⁺(aq) | Cu(s)'],
      correct: 4,
      difficulty: 'E',
      explanation: 'Fe(s) → Fe²⁺ is the oxidation, so iron is the anode and goes on the LEFT; Cu²⁺ → Cu is the reduction (cathode) on the RIGHT. Format: anode | anode solution || cathode solution | cathode → Fe(s) | Fe²⁺(aq) || Cu²⁺(aq) | Cu(s) (E).\nA is the reverse (non-spontaneous) cell. B and C put both ions in one compartment and misplace the lines. D pairs each metal with the wrong ion.'
    },
    {
      source: 'Ch 19 question bank · Q5',
      type: 'mcq',
      q: 'What is a correct cell notation for a voltaic cell based on the reaction below?\nCu²⁺(aq) + Pb(s) + SO₄²⁻(aq) → Cu(s) + PbSO₄(s)',
      choices: [
        'Pb(s) | PbSO₄(s) || Cu²⁺(aq) || Cu(s)',
        'Cu(s) | Cu²⁺(aq) || SO₄²⁻(aq) | PbSO₄(s) | Pb(s)',
        'Cu(s) | Cu²⁺(aq), SO₄²⁻(aq) | PbSO₄(s) | Pb(s)',
        'Cu(s) | Cu²⁺(aq), SO₄²⁻(aq) || PbSO₄(s) || Pb(s)',
        'Pb(s) | PbSO₄(s) | SO₄²⁻(aq) || Cu²⁺(aq) || Cu(s)'
      ],
      correct: 4,
      difficulty: 'H',
      explanation: 'Anode (oxidation): Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻. Every phase in that half-cell is listed outward from the electrode, separated by single lines: Pb(s) | PbSO₄(s) | SO₄²⁻(aq).\nCathode (reduction): Cu²⁺(aq) + 2e⁻ → Cu(s), written Cu²⁺(aq) | Cu(s).\nFull cell: Pb(s) | PbSO₄(s) | SO₄²⁻(aq) || Cu²⁺(aq) | Cu(s). Choice E matches this except that the bank prints a second “||” before Cu(s) — a typo, since only the salt bridge gets a double line. It is still the keyed and best answer.\nA leaves out the SO₄²⁻ solution of the anode half-cell. B, C and D put Cu on the left, making copper the anode — the reverse, non-spontaneous cell.'
    },
    {
      source: 'Ch 19 question bank · Q6',
      type: 'mcq',
      q: 'Use the standard reduction potentials below to determine which element or ion is the best oxidizing agent.\nO₂(g) + 4 H⁺(aq) + 4 e⁻ → 2 H₂O(l)   E° = +1.229 V\nHg₂²⁺(aq) + 2 e⁻ → 2 Hg(l)   E° = +0.789 V\nI₂(s) + 2 e⁻ → 2 I⁻(aq)   E° = +0.535 V',
      choices: ['I₂(s)', 'O₂(g)', 'I⁻(aq)', 'Hg₂²⁺(aq)', 'H₂O(l)'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Oxidizing agents are on the LEFT of reduction half-reactions, and the most positive E° is the strongest. O₂ (+1.229 V) beats Hg₂²⁺ (+0.789 V) and I₂ (+0.535 V).\nI⁻ and H₂O are on the right side — they are reducing agents (weak ones), not oxidizing agents.'
    },
    {
      source: 'Ch 19 question bank · Q7',
      type: 'mcq',
      q: 'Use the standard reduction potentials below to determine which element or ion is the best reducing agent.\nNO₃⁻(aq) + 4 H⁺(aq) + 3 e⁻ → NO(g) + 2 H₂O(l)   E° = +0.955 V\nPd²⁺(aq) + 2 e⁻ → Pd(s)   E° = +0.90 V\n2 H⁺(aq) + 2 e⁻ → H₂(g)   E° = 0.00 V',
      choices: ['Pd²⁺(aq)', 'Pd(s)', 'H⁺(aq)', 'H₂(g)', 'NO₃⁻(aq)'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Reducing agents are on the RIGHT of reduction half-reactions, and the strongest is the one attached to the LEAST positive (most negative) E° — the bottom-right corner. Of NO, Pd and H₂, H₂ belongs to the lowest E° (0.00 V), so H₂ is the best reducing agent (D).\nPd²⁺, H⁺ and NO₃⁻ are on the left, so they are oxidizing agents. Pd(s) is a reducing agent but a weaker one (its couple is +0.90 V, so Pd holds its electrons more tightly).'
    },
    {
      source: 'Ch 19 question bank · Q8',
      type: 'mcq',
      q: 'Consider the following half-reactions:\nAg⁺(aq) + e⁻ → Ag(s)   E° = +0.80 V\nCu²⁺(aq) + 2 e⁻ → Cu(s)   E° = +0.34 V\nPb²⁺(aq) + 2 e⁻ → Pb(s)   E° = −0.13 V\nFe²⁺(aq) + 2 e⁻ → Fe(s)   E° = −0.44 V\nAl³⁺(aq) + 3 e⁻ → Al(s)   E° = −1.66 V\nWhich of the above metals or metal ions will oxidize Pb(s)?',
      choices: ['Ag⁺(aq) and Cu²⁺(aq)', 'Ag(s) and Cu(s)', 'Fe²⁺(aq) and Al³⁺(aq)', 'Fe(s) and Al(s)', 'Cu²⁺(aq) and Fe²⁺(aq)'],
      correct: 0,
      difficulty: 'M',
      explanation: 'To oxidize Pb(s), a species must take Pb’s electrons: it must be an oxidizing agent (left side) with a MORE positive E° than Pb²⁺/Pb (−0.13 V), i.e. northwest of Pb. Those are Ag⁺ (+0.80) and Cu²⁺ (+0.34) → A. For example, Pb + Cu²⁺ → Pb²⁺ + Cu has E° = 0.34 − (−0.13) = +0.47 V.\nB and D are metals (right side), so they are reducing agents, not oxidizing agents. C: Fe²⁺ and Al³⁺ are oxidizing agents but weaker than Pb²⁺ (below it), so the reaction would have a negative E°. E includes Fe²⁺, which can’t.'
    },
    {
      source: 'Ch 19 question bank · Q9',
      type: 'mcq',
      q: 'Consider the following half-reactions:\nCl₂(g) + 2 e⁻ → 2 Cl⁻(aq)   E° = +1.36 V\nAg⁺(aq) + e⁻ → Ag(s)   E° = +0.80 V\nCu²⁺(aq) + 2 e⁻ → Cu(s)   E° = +0.34 V\nSn²⁺(aq) + 2 e⁻ → Sn(s)   E° = −0.14 V\nAl³⁺(aq) + 3 e⁻ → Al(s)   E° = −1.66 V\nWhich of the above elements or ions will reduce Cu²⁺(aq)?',
      choices: ['Ag(s) and Sn²⁺(aq)', 'Cl⁻(aq) and Ag(s)', 'Cl₂(g) and Ag⁺(aq)', 'Sn(s) and Al(s)', 'Sn²⁺(aq) and Al³⁺(aq)'],
      correct: 3,
      difficulty: 'M',
      explanation: 'To reduce Cu²⁺, a species must GIVE electrons: a reducing agent from the right side whose half-reaction lies BELOW Cu²⁺/Cu (+0.34 V), i.e. southeast of Cu²⁺. Those are Sn(s) (−0.14 V) and Al(s) (−1.66 V) → D. For example, Sn + Cu²⁺ → Sn²⁺ + Cu has E° = 0.34 − (−0.14) = +0.48 V.\nCl⁻ and Ag are reducing agents but sit ABOVE Cu (their couples are +1.36 and +0.80 V), so they can’t reduce Cu²⁺. Cl₂, Ag⁺, Sn²⁺ and Al³⁺ (as listed here) are left-side species, i.e. oxidizing agents.'
    },
    {
      source: 'Ch 19 question bank · Q10',
      type: 'mcq',
      q: 'Given the following two half-reactions, write the overall balanced reaction in the direction in which it is spontaneous and calculate the standard cell potential.\nGa³⁺(aq) + 3 e⁻ → Ga(s)   E° = –0.53 V\nSn⁴⁺(aq) + 2 e⁻ → Sn²⁺(aq)   E° = +0.15 V',
      choices: [
        '2 Ga³⁺(aq) + 3 Sn²⁺(aq) → 2 Ga(s) + 3 Sn⁴⁺(aq)   E°cell = +0.68 V',
        '3 Ga³⁺(aq) + 2 Sn²⁺(aq) → 3 Ga(s) + 2 Sn⁴⁺(aq)   E°cell = –1.89 V',
        '2 Ga(s) + 3 Sn⁴⁺(aq) → 2 Ga³⁺(aq) + 3 Sn²⁺(aq)   E°cell = +0.68 V',
        '3 Ga(s) + 2 Sn⁴⁺(aq) → 3 Ga³⁺(aq) + 2 Sn²⁺(aq)   E°cell = +0.38 V',
        '2 Ga(s) + 3 Sn⁴⁺(aq) → 2 Ga³⁺(aq) + 3 Sn²⁺(aq)   E°cell = +1.89 V'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'The higher (more positive) half-reaction runs as the reduction: Sn⁴⁺ + 2e⁻ → Sn²⁺ (+0.15 V) is the cathode; Ga is oxidized at the anode.\nE°cell = 0.15 − (−0.53) = +0.68 V\nBalance electrons: Ga → Ga³⁺ + 3e⁻ (× 2 = 6 e⁻); Sn⁴⁺ + 2e⁻ → Sn²⁺ (× 3 = 6 e⁻)\nOverall: 2 Ga(s) + 3 Sn⁴⁺ → 2 Ga³⁺ + 3 Sn²⁺, E°cell = +0.68 V (C)\nA has the right number but the reverse (non-spontaneous) equation, which would actually be −0.68 V. D has the wrong coefficients (3 Ga gives 9 e⁻ but 2 Sn⁴⁺ takes only 4) and 0.53 − 0.15 for E°. E (+1.89 = 2 × 0.15 + 3 × 0.53) comes from multiplying E° values by coefficients — never do that. B is both reversed and multiplied.'
    },
    {
      source: 'Ch 19 question bank · Q11',
      type: 'mcq',
      q: 'Calculate E°-cell for the reaction below,\n2 AgBr(aq) + 2 Hg(l) → 2 Ag(s) + Hg₂Br₂(s)\ngiven the following standard reduction potentials.\nHg₂Br₂(s) + 2 e⁻ → 2 Hg(l) + 2 Br⁻(aq)   E° = +0.140 V\nAgBr(aq) + e⁻ → Ag(s) + Br⁻(aq)   E° = +0.071 V',
      choices: ['–0.211 V', '–0.069 V', '+1.97 V', '+0.069 V', '+0.211 V'],
      correct: 1,
      difficulty: 'M',
      explanation: 'As written, AgBr is reduced (to Ag), so it is the cathode, E° = +0.071 V. Hg is oxidized (to Hg₂Br₂), so it is the anode, whose reduction potential is +0.140 V.\nE°cell = E°cathode − E°anode = 0.071 − 0.140 = −0.069 V (B)\nThe negative sign is the point: as written this reaction is NOT spontaneous; the reverse (Ag + Hg₂Br₂ → AgBr + Hg) would be, at +0.069 V. D is that reverse value — wrong for the reaction as written. A and E combine the two potentials by addition. C is nonsense from multiplying. (AgBr is really a solid; the bank writes “aq”.)'
    },
    {
      source: 'Ch 19 question bank · Q12',
      type: 'mcq',
      q: 'Calculate E°-cell for the electrochemical cell below,\nAg(s) | AgCl(s) | Cl⁻(aq) || Cu²⁺(aq) | Cu(s)\ngiven the following standard reduction potentials.\nCu²⁺(aq) + 2 e⁻ → Cu(s)   E° = +0.337 V\nAgCl(s) + e⁻ → Ag(s) + Cl⁻(aq)   E° = +0.222 V',
      choices: ['–0.115 V', '–0.107 V', '+0.115 V', '+0.452 V', '+0.559 V'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Left of || is the anode (Ag/AgCl, +0.222 V); right of || is the cathode (Cu²⁺/Cu, +0.337 V).\nE°cell = 0.337 − 0.222 = +0.115 V (C)\nA swaps cathode and anode. E adds them (0.337 + 0.222 = 0.559). D (0.452) comes from doubling 0.337 and subtracting 0.222 — never multiply E° by coefficients.'
    },
    {
      source: 'Ch 19 question bank · Q13',
      type: 'mcq',
      q: 'Calculate Ecell for the following electrochemical cell at 25 °C\nPt(s) | H₂(g, 1.00 atm) | H⁺(aq, 1.00 M) || Sn²⁺(aq, 0.350 M), Sn⁴⁺(aq, 0.020 M) | Pt(s)\ngiven the following standard reduction potentials.\nSn⁴⁺(aq) + 2 e⁻ → Sn²⁺(s)   E° = +0.15 V\n2 H⁺(aq) + 2 e⁻ → H₂(g)   E° = 0.00 V',
      choices: ['–0.19 V', '+0.08 V', '+0.11 V', '+0.19 V', '+0.22 V'],
      correct: 2,
      difficulty: 'H',
      explanation: 'Anode (left): H₂ → 2H⁺ + 2e⁻ (the SHE, 0.00 V). Cathode (right): Sn⁴⁺ + 2e⁻ → Sn²⁺ (+0.15 V). Pt is just an inert conductor on both sides. (The bank writes Sn²⁺(s); it is Sn²⁺(aq).)\nE° = 0.15 − 0.00 = +0.15 V; overall H₂ + Sn⁴⁺ → 2H⁺ + Sn²⁺, n = 2\nQ = [H⁺]²[Sn²⁺] / (P(H₂)[Sn⁴⁺]) = (1.00)²(0.350) / ((1.00)(0.020)) = 17.5\nE = 0.15 − (0.0592/2) log 17.5 = 0.15 − (0.0296)(1.243) = 0.15 − 0.037 = +0.11 V (C)\nD (+0.19) inverts Q, so it adds the correction. Q > 1 here, so E must be a little less than E° = 0.15 V; only 0.11 fits.'
    },
    {
      source: 'Ch 19 question bank · Q14',
      type: 'mcq',
      q: 'Calculate the cell potential, at 25 °C, based upon the overall reaction\nZn²⁺(aq) + 2 Fe²⁺(aq) → Zn(s) + 2 Fe³⁺(aq)\nif [Zn²⁺] = 1.50 × 10⁻⁴ M, [Fe³⁺] = 0.0200 M, and [Fe²⁺] = 0.0100 M. The standard reduction potentials are as follows:\nZn²⁺(aq) + 2 e⁻ → Zn(s)   E° = –0.763 V\nFe³⁺(aq) + e⁻ → Fe²⁺(aq)   E° = +0.771 V',
      choices: ['–1.665 V', '–1.534 V', '–1.439 V', '–0.008 V', '+0.008 V'],
      correct: 0,
      difficulty: 'H',
      explanation: '(The text copy of the bank is cut off before the key; lecture slide 66 shows this problem with ANS: A, and the calculation confirms it.)\nAs written, Zn²⁺ is reduced (cathode, −0.763 V) and Fe²⁺ is oxidized to Fe³⁺ (anode, +0.771 V). n = 2.\nE° = −0.763 − 0.771 = −1.534 V\nQ = [Fe³⁺]² / ([Zn²⁺][Fe²⁺]²) = (0.0200)² / ((1.50 × 10⁻⁴)(0.0100)²) = 4.00 × 10⁻⁴ / 1.50 × 10⁻⁸ = 2.67 × 10⁴ (Zn(s) is left out)\nlog Q = 4.426\nE = −1.534 − (0.0592/2)(4.426) = −1.534 − 0.131 = −1.665 V (A)\nB is just E° (ignores the concentrations). C applies the correction with the wrong sign or size. D and E come from subtracting the two potentials in the wrong order or adding them. The large negative E says this reaction runs in reverse spontaneously.'
    },

    /* ================= Concept review ================= */
    {
      source: 'Concept review · 20.1',
      type: 'tf',
      q: 'Reduction is the gain of electrons and oxidation is the loss of electrons (OIL RIG, or LEO says GER).',
      correct: 0,
      difficulty: 'E',
      explanation: 'True. Oxidation Is Loss, Reduction Is Gain; Lose Electrons = Oxidation, Gain Electrons = Reduction. Losing negative electrons makes the oxidation number go UP; gaining them makes it go DOWN (“reduced”).'
    },
    {
      source: 'Concept review · 20.1',
      type: 'tf',
      q: 'In a redox reaction it is possible for one reactant to be oxidized without any other reactant being reduced.',
      correct: 1,
      difficulty: 'E',
      explanation: 'False. Electrons don’t vanish: whatever one species loses, another must gain. If one reactant is oxidized, another must be reduced — neither half-reaction can occur alone.'
    },
    {
      source: 'Concept review · 20.1',
      type: 'mcq',
      q: 'Which statement must be true of every correctly balanced redox equation?',
      choices: ['The number of electrons lost in the oxidation equals the number gained in the reduction', 'The number of electrons lost is twice the number gained', 'Electrons appear as a product in the overall equation', 'The oxidizing agent and the reducing agent always have equal coefficients'],
      correct: 0,
      difficulty: 'E',
      explanation: 'The extent of oxidation and reduction must balance: electrons lost = electrons gained, which is why half-reactions are multiplied before they are added. The electrons must cancel completely, so they never appear in the overall equation (C). The agents’ coefficients depend on how many electrons each one transfers (MnO₄⁻ + 5 Fe²⁺), so D is false.'
    },
    {
      source: 'Concept review · 20.1',
      type: 'fillblank',
      q: 'The oxidizing agent in a redox reaction is itself ________ (oxidized or reduced).',
      correct: ['reduced'],
      difficulty: 'E',
      explanation: 'The oxidizing agent makes something else get oxidized by taking its electrons — so it gains electrons and is itself reduced. (Likewise, the reducing agent is itself oxidized.)'
    },
    {
      source: 'Concept review · 20.1',
      type: 'tf',
      q: 'The reducing agent is the species that is itself oxidized.',
      correct: 0,
      difficulty: 'E',
      explanation: 'True. The reducing agent donates electrons (that is how it reduces the other species), so it loses electrons and is oxidized.'
    },
    {
      source: 'Concept review · 20.1',
      type: 'fillblank',
      q: 'An equation that shows just the oxidation or just the reduction part of a redox reaction, with the electrons written in, is called a ________.',
      correct: ['half-reaction', 'half reaction', 'half-equation', 'half equation'],
      difficulty: 'E',
      explanation: 'A half-reaction, e.g. Zn → Zn²⁺ + 2e⁻ (oxidation) or Cu²⁺ + 2e⁻ → Cu (reduction). Two half-reactions add up to the overall redox equation.'
    },
    {
      source: 'Concept review · balancing algorithm',
      type: 'mcq',
      q: 'In the instructor’s algorithm for balancing a half-reaction in acid, after balancing all atoms other than O and H, what is the correct order of the next three steps?',
      choices: ['Add H₂O to balance O → add H⁺ to balance H → add e⁻ to balance charge', 'Add e⁻ to balance charge → add H₂O to balance O → add H⁺ to balance H', 'Add H⁺ to balance O → add H₂O to balance H → add e⁻ to balance charge', 'Add O₂ to balance O → add H₂ to balance H → add e⁻ to balance charge'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Concept review: balance O with H₂O on the other side, then H with H⁺ on the opposite side, then charge with electrons added to the more positive side. (He notes this differs slightly from the book — he balances charge AFTER O and H — but the answer is the same.) Never use O₂ or H₂ to balance (slide 19).'
    },
    {
      source: 'Concept review · balancing algorithm',
      type: 'mcq',
      q: 'According to the concept review’s algorithm, how do you finish balancing a redox equation in BASIC solution?',
      choices: ['Add OH⁻ to both sides, one for every H⁺, so each H⁺ + OH⁻ becomes H₂O, then cancel waters', 'Replace every H⁺ with OH⁻ on the same side', 'Delete the H⁺ ions from the equation', 'Add H₂ gas to the side with fewer hydrogens'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Balance as if in acid, then add as many OH⁻ to BOTH sides as there are H⁺. On the side with H⁺, H⁺ + OH⁻ → H₂O; cancel any water that appears on both sides. Adding to both sides keeps the equation balanced. Swapping H⁺ for OH⁻ (B) or deleting H⁺ (C) wrecks the atom and charge balance.'
    },
    {
      source: 'Concept review · 20.2',
      type: 'tf',
      q: 'The salt bridge in a voltaic cell allows electrons to flow between the two half-cells.',
      correct: 1,
      difficulty: 'E',
      explanation: 'False. The salt bridge carries IONS (cations toward the cathode, anions toward the anode), NOT electrons. Electrons travel only through the external wire, from anode to cathode. The ion flow completes the circuit and keeps each compartment electrically neutral.'
    },
    {
      source: 'Concept review · 20.2',
      type: 'mcq',
      q: 'In a voltaic (galvanic) cell, which description is correct?',
      choices: ['Anode: oxidation, negative electrode; cathode: reduction, positive electrode', 'Anode: reduction, positive electrode; cathode: oxidation, negative electrode', 'Anode: oxidation, positive electrode; cathode: reduction, negative electrode', 'Anode: reduction, negative electrode; cathode: oxidation, positive electrode'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Oxidation always occurs at the anode and reduction at the cathode (An Ox, Red Cat). In a voltaic cell the anode is given the negative sign because that is where electrons are generated; the cathode is positive. (In an electrolytic cell the signs flip — C describes electrolysis — but oxidation is still at the anode.)'
    },
    {
      source: 'Concept review · 20.2',
      type: 'mcq',
      q: 'Why is a platinum electrode used in the standard hydrogen electrode?',
      choices: ['The half-reaction 2H⁺ + 2e⁻ → H₂ has no solid metal to serve as an electrode, so an inert conductor is needed', 'Platinum is oxidized to Pt²⁺ and supplies the electrons', 'Platinum lowers E° of the hydrogen half-cell to 0.00 V', 'Platinum reacts with H₂ to form a hydride that carries the current'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Inert electrodes (Pt, graphite) are used when the metal of the electrode is not a reactant or product. Neither H⁺ nor H₂ is a solid conductor, so Pt provides a surface for electron transfer without reacting (B and D are false). The 0.00 V is assigned by definition, not caused by the Pt (C).'
    },
    {
      source: 'Concept review · 20.2',
      type: 'mcq',
      q: 'For the cell Cu(s) | Cu²⁺(aq, 1.0 M) || Ag⁺(aq, 1.0 M) | Ag(s), which statement is correct?',
      choices: ['Cu is the anode and Ag is the cathode; the overall reaction is Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s)', 'Ag is the anode and Cu is the cathode; the overall reaction is 2 Ag(s) + Cu²⁺(aq) → 2 Ag⁺(aq) + Cu(s)', 'The double line represents the external wire', 'The single lines separate the anode from the cathode'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Shorthand notation puts the anode information on the left and the cathode information on the right, with || (the salt bridge) between them and | marking phase boundaries. So copper is oxidized and Ag⁺ is reduced: Cu + 2Ag⁺ → Cu²⁺ + 2Ag (the concept review’s own example). The wire is never shown in the notation, and the double line is the salt bridge.'
    },
    {
      source: 'Concept review · 20.4',
      type: 'mcq',
      q: 'Standard electrochemical potentials (E°) refer to which conditions?',
      choices: ['All aqueous species at 1 M, gases at 1.0 atm, usually 25 °C (298 K)', 'All aqueous species at 0.1 M, gases at 1.0 atm, 0 °C', 'Pure water at pH 7 and 37 °C', 'Any concentrations, as long as the temperature is 25 °C'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Standard state: reactants and products in their standard states — solutions 1 M, gases 1.0 atm, pure solids and liquids — usually at 25 °C (298 K). At any other concentrations you need the Nernst equation.'
    },
    {
      source: 'Concept review · 20.4',
      type: 'fillblank',
      q: 'The reference half-cell that is assigned E° = 0.00 V, and against which all standard reduction potentials are measured, is the ________.',
      correct: ['standard hydrogen electrode', 'SHE', 'hydrogen electrode'],
      difficulty: 'E',
      explanation: 'The standard hydrogen electrode (SHE): 2H⁺(aq, 1 M) + 2e⁻ ⇌ H₂(g, 1 atm) on Pt, defined as 0.00 V. A single half-cell potential can’t be measured alone, so every E° in the table is relative to the SHE.'
    },
    {
      source: 'Concept review · 20.4',
      type: 'tf',
      q: 'For a voltaic cell (one that runs spontaneously and produces a current), the cell potential is positive.',
      correct: 0,
      difficulty: 'E',
      explanation: 'True. The reaction in a voltaic cell is the product-favored one, so E°cell = E°cathode − E°anode > 0 (and ΔG° < 0). A negative value means the reaction as written runs in reverse.'
    },
    {
      source: 'Concept review · 20.4',
      type: 'mcq',
      q: 'On a potential ladder (reduction half-reactions listed from the most positive E° at the top to the most negative at the bottom), where are the strongest oxidizing and reducing agents?',
      choices: ['Strongest oxidizing agents: top left; strongest reducing agents: bottom right', 'Strongest oxidizing agents: bottom left; strongest reducing agents: top right', 'Strongest oxidizing agents: top right; strongest reducing agents: bottom left', 'Both are at the top of the table'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Higher up the chart (more positive E°) = greater tendency to be reduced = better oxidizing agent (F₂ at +2.87 V, top left). Lower down = better reducing agents, found on the right side (Li at −3.05 V, bottom right). The species on the right of a high-E° couple (such as F⁻) are very weak reducing agents.'
    },
    {
      source: 'Concept review · 20.4',
      type: 'mcq',
      q: 'The “northwest–southeast rule” says a reaction between two species from a table of standard reduction potentials is product-favored when:',
      choices: ['The oxidizing agent (left side) is above and to the left of the reducing agent (right side)', 'The reducing agent is above and to the left of the oxidizing agent', 'Both species are on the left side of the table', 'Both species are on the right side of the table'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Any substance on the right will react with (reduce) any substance on the left that is higher up the table. The oxidizing agent sits at the northwest corner (it becomes the cathode) and the reducing agent at the southeast corner (it becomes the anode). Two left-side species are both oxidizing agents: with no electron donor, there is no reaction.'
    },
    {
      source: 'Concept review · 20.5',
      type: 'math',
      q: 'Using the ln form of the Nernst equation at 25 °C, E = E° − (0.0257/n) ln Q, calculate E for a cell with E° = 1.10 V, n = 2 and Q = 100.',
      correct: 1.04,
      unit: 'V',
      tolerance: 0.01,
      difficulty: 'E',
      hint: 'ln 100 = 4.605; divide 0.0257 by n first.',
      explanation: 'E = E° − (0.0257/n) ln Q\nE = 1.10 − (0.0257/2)(ln 100)\nE = 1.10 − (0.01285)(4.605)\nE = 1.10 − 0.0592 = 1.04 V\nThe log form gives the same answer: 1.10 − (0.0592/2)(log 100) = 1.10 − 0.0296 × 2 = 1.04 V. Q > 1 pulls E below E°.'
    },
    {
      source: 'Concept review · 20.6',
      type: 'mcq',
      q: 'From ΔG° = −nFE°: the more positive E° is, the ________ ΔG° is, and this happens when the reacting species are ________ on the potential ladder.',
      choices: ['more negative; far apart (oxidizing agent high on the left, reducing agent low on the right)', 'more positive; close together', 'more negative; close together', 'more positive; far apart'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Because of the minus sign, a larger positive E° gives a more negative ΔG° (more product-favored). E°cell is the “distance” between the cathode couple (top) and the anode couple (bottom), so the biggest E° comes from pairing a strong oxidizing agent near the top left with a strong reducing agent near the bottom right (e.g. F₂ with Li).'
    },
    {
      source: 'Concept review · 20.6',
      type: 'math',
      q: 'The concept review gives ln K = nE°/0.0257 at 25 °C. Calculate K for a reaction with E° = +0.100 V and n = 2.',
      correct: 2.4e3,
      unit: '(unitless)',
      tolerance: 0.05,
      difficulty: 'M',
      hint: 'ln K = (2)(0.100)/0.0257; then K = e^(ln K).',
      explanation: 'ln K = nE°/0.0257 = (2)(0.100 V)/(0.0257 V) = 7.78\nK = e^7.78 = 2.4 × 10³\nCheck with the log form: log K = (2)(0.100)/0.0592 = 3.378 → K = 10^3.378 = 2.4 × 10³. Even a modest positive E° gives K ≫ 1.'
    },
    {
      source: 'Concept review · 20.7',
      type: 'tf',
      q: 'Electrolysis uses electrical energy to make a thermodynamically unfavorable (non-spontaneous) reaction occur.',
      correct: 0,
      difficulty: 'E',
      explanation: 'True (concept review 20.7). In electrolysis an external power source pushes electrons “uphill,” driving reactions with E° < 0 and ΔG° > 0 — e.g. Sn²⁺ + 2Cl⁻ → Sn + Cl₂, or splitting molten NaCl into Na and Cl₂.'
    },
    {
      source: 'Concept review · chapter goals',
      type: 'short',
      q: 'Chapter goal: What is the difference between a voltaic cell and an electrolytic cell? Address spontaneity, the energy conversion, the signs of the electrodes and the sign of E.',
      answer: 'A voltaic (galvanic) cell uses a spontaneous (product-favored) redox reaction — E°cell > 0, ΔG° < 0 — to turn chemical energy into electrical energy; batteries are voltaic cells. Its anode (oxidation) is negative and its cathode (reduction) is positive, and electrons flow on their own from the anode to the cathode through the wire.\nAn electrolytic cell uses an external source of electrical energy (a DC power supply) to drive a non-spontaneous reaction — E°cell < 0, ΔG° > 0 — turning electrical energy into chemical energy (electroplating, refining copper, making Na, Cl₂ and Al). The applied voltage must be at least the size of E°cell. Oxidation is still at the anode and reduction at the cathode, but now the anode is positive (connected to the + terminal) and the cathode is negative (the power supply pushes electrons into it).',
      keyPoints: [
        'Voltaic: spontaneous, E° > 0, ΔG° < 0; chemical → electrical energy',
        'Electrolytic: non-spontaneous, E° < 0, ΔG° > 0; needs an external DC source (electrical → chemical)',
        'Both: oxidation at the anode, reduction at the cathode',
        'Signs flip: voltaic anode (−)/cathode (+); electrolytic anode (+)/cathode (−)',
        'Examples: a battery vs electroplating or molten NaCl'
      ],
      difficulty: 'M',
      explanation: 'This is word for word one of the concept review’s chapter goals — have this answer ready for the short-answer or essay section.'
    },

    /* ================= New questions ================= */
    {
      source: 'New',
      type: 'mcq',
      q: 'What is the oxidation number of Mn in the permanganate ion, MnO₄⁻?',
      choices: ['+7', '+8', '+6', '−1'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Each O is −2 and the ion’s charge is −1: x + 4(−2) = −1 → x = +7. +8 forgets the ion’s −1 charge (treats it as neutral); −1 is the charge of the whole ion, not of Mn. In MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O, Mn drops from +7 to +2 (gains 5 e⁻).'
    },
    {
      source: 'New',
      type: 'fillblank',
      q: 'The oxidation number of chromium in the dichromate ion, Cr₂O₇²⁻, is ________.',
      correct: ['+6', 'plus 6', 'positive 6', '6'],
      difficulty: 'E',
      explanation: '2x + 7(−2) = −2 → 2x = +12 → x = +6. Divide the total by the number of Cr atoms (2) — the same trap as Fe₂O₃ on Exam 3 Q21. In acid, Cr₂O₇²⁻ is reduced to Cr³⁺ (+6 → +3: 3 e⁻ per Cr, 6 e⁻ per ion).'
    },
    {
      source: 'New',
      type: 'fillblank',
      q: 'Balance MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ in acidic solution using the smallest whole-number coefficients. What is the coefficient of H⁺?',
      correct: ['8'],
      difficulty: 'M',
      explanation: 'Reduction: MnO₄⁻ → Mn²⁺ + 4 H₂O (O), + 8 H⁺ on the left (H), + 5 e⁻ on the left (charge: −1 + 8 = +7 → +2): MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O\nOxidation: Fe²⁺ → Fe³⁺ + e⁻, × 5\nOverall: MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O (slide 15). The H⁺ coefficient is 8; charge check +17 = +17.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'The same reaction (MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺) is balanced in BASIC solution. Which equation is correct?',
      choices: ['MnO₄⁻ + 5 Fe²⁺ + 4 H₂O → Mn²⁺ + 5 Fe³⁺ + 8 OH⁻', 'MnO₄⁻ + 5 Fe²⁺ + 8 OH⁻ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O', 'MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O', 'MnO₄⁻ + Fe²⁺ + 4 H₂O → Mn²⁺ + Fe³⁺ + 8 OH⁻'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Start from the acid answer: MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O. Add 8 OH⁻ to both sides; 8 H⁺ + 8 OH⁻ = 8 H₂O on the left; cancel 4 H₂O from both sides:\nMnO₄⁻ + 5 Fe²⁺ + 4 H₂O → Mn²⁺ + 5 Fe³⁺ + 8 OH⁻\nCharge check: −1 + 10 = +9 on the left; +2 + 15 − 8 = +9 on the right ✔\nB puts OH⁻ on the wrong side (charge +1 vs +17). C is the acidic answer (H⁺ is not allowed in base). D has only one Fe²⁺, so 5 e⁻ are gained but only 1 is lost.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'Using the table values Al³⁺/Al = −1.66 V and Ni²⁺/Ni = −0.25 V, calculate E°cell for the voltaic cell Al(s) | Al³⁺(aq) || Ni²⁺(aq) | Ni(s).',
      correct: 1.41,
      unit: 'V',
      tolerance: 0.02,
      difficulty: 'E',
      hint: 'The right side of || is the cathode. E°cell = E°cathode − E°anode.',
      explanation: 'E°cell = E°cathode − E°anode = (−0.25) − (−1.66) = +1.41 V\nBalanced: 2 Al + 3 Ni²⁺ → 2 Al³⁺ + 3 Ni (6 e⁻), but the coefficients do NOT change E°. Positive → spontaneous as written.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'In which direction is the reaction 2 Fe²⁺(aq) + Sn²⁺(aq) → 2 Fe³⁺(aq) + Sn(s) product-favored under standard conditions? (Fe³⁺/Fe²⁺ = +0.771 V; Sn²⁺/Sn = −0.14 V)',
      choices: ['To the left (reverse): Sn reduces Fe³⁺; E° for the reaction as written is −0.91 V', 'To the right as written; E° = +0.91 V', 'To the right as written; E° = +0.63 V', 'Neither direction; E° = 0'],
      correct: 0,
      difficulty: 'M',
      explanation: 'As written, Sn²⁺ is reduced (cathode, −0.14 V) and Fe²⁺ is oxidized (anode, +0.771 V): E° = −0.14 − 0.771 = −0.91 V → reactant-favored. The reverse, 2 Fe³⁺ + Sn → 2 Fe²⁺ + Sn²⁺ (E° = +0.91 V), is the spontaneous direction (slide 54: “Goes LEFT”). NW–SE check: the oxidizing agent Fe³⁺ (northwest) and the reducing agent Sn (southeast) are both on the product side of the reaction as written. C adds the values with the wrong sign (0.771 − 0.14).'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'In an electrolytic cell (for example, the electrolysis of molten NaCl), which statement is correct?',
      choices: ['The anode is positive and is where oxidation occurs', 'The anode is negative and is where oxidation occurs', 'The cathode is positive and is where reduction occurs', 'The anode is positive and is where reduction occurs'],
      correct: 0,
      difficulty: 'E',
      explanation: 'An Ox, Red Cat never changes: oxidation at the anode and reduction at the cathode in EVERY cell. What changes is the sign: in electrolysis the power supply’s + terminal is connected to the anode (it pulls electrons out of the anions there) and its − terminal pushes electrons into the cathode. So the anode is (+) and the cathode (−) — the reverse of a voltaic cell (B describes a voltaic anode).'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Molten (melted) NaCl is electrolyzed with inert electrodes. What forms at each electrode?',
      choices: ['Na(l) at the cathode and Cl₂(g) at the anode', 'Cl₂(g) at the cathode and Na(l) at the anode', 'H₂(g) at the cathode and O₂(g) at the anode', 'H₂(g) at the cathode and Cl₂(g) at the anode'],
      correct: 0,
      difficulty: 'E',
      explanation: 'In the melt the only ions are Na⁺ and Cl⁻; there is no water to compete. Cations go to the cathode and are reduced: Na⁺ + e⁻ → Na. Anions go to the anode and are oxidized: 2Cl⁻ → Cl₂ + 2e⁻. E°cell = −2.71 − (+1.36) = −4.07 V, so at least 4.07 V must be applied (slide 82). C and D describe AQUEOUS solutions, where water is reduced instead of Na⁺.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'An aqueous solution of NaOH (or Na₂SO₄) is electrolyzed with inert electrodes. What is produced?',
      choices: ['H₂(g) at the cathode and O₂(g) at the anode', 'Na(s) at the cathode and O₂(g) at the anode', 'Na(s) at the cathode and H₂(g) at the anode', 'O₂(g) at the cathode and H₂(g) at the anode'],
      correct: 0,
      difficulty: 'M',
      explanation: 'At the cathode, Na⁺ (E° = −2.71 V) is far harder to reduce than water (2H₂O + 2e⁻ → H₂ + 2OH⁻, −0.83 V), so water is reduced to H₂. At the anode, OH⁻/water is oxidized to O₂ (4OH⁻ → O₂ + 2H₂O + 4e⁻); Na⁺ can’t be oxidized and sulfate is already at its maximum oxidation state. Net: water is split, 2H₂O → 2H₂ + O₂, E° = −1.23 V (slide 79). D swaps the electrodes — making H₂ is a reduction, so it always happens at the cathode.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'A 1.50 A current is passed through a solution of Ag⁺(aq) for 15.0 min. What mass of silver metal is deposited? (Ag = 107.9 g/mol; F = 96,500 C/mol e⁻)',
      correct: 1.51,
      unit: 'g',
      tolerance: 0.02,
      difficulty: 'E',
      hint: 'Q = I × t with t in seconds; then ÷ 96,500; Ag⁺ needs 1 e⁻ per atom.',
      explanation: 'Charge: Q = I × t = 1.50 C/s × (15.0 min × 60 s/min) = 1.50 × 900 = 1350 C\nmol e⁻ = 1350 C ÷ 96,500 C/mol e⁻ = 0.01399 mol e⁻\nAg⁺ + e⁻ → Ag, so mol Ag = mol e⁻ = 0.01399 mol\nmass = 0.01399 mol × 107.9 g/mol = 1.51 g Ag\n(This is lecture slide 92; the slide’s first line prints “1.5 min”, but its 1350 C requires 15.0 min = 900 s.)'
    },
    {
      source: 'New',
      type: 'math',
      q: 'At the anode of a lead storage battery, Pb(s) + HSO₄⁻(aq) → PbSO₄(s) + H⁺(aq) + 2e⁻. If the battery has 454 g of Pb available, how long (in hours) can it run at a current of 1.50 A? (Pb = 207.2 g/mol)',
      correct: 78.3,
      unit: 'h',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'g Pb → mol Pb → mol e⁻ (× 2) → C (× 96,500) → s (÷ 1.50 A) → h (÷ 3600).',
      explanation: 'mol Pb = 454 g ÷ 207.2 g/mol = 2.191 mol\nmol e⁻ = 2.191 × 2 = 4.382 mol e⁻\ncharge = 4.382 × 96,500 = 4.229 × 10⁵ C\ntime = 4.229 × 10⁵ C ÷ 1.50 C/s = 2.819 × 10⁵ s\n= 2.819 × 10⁵ s ÷ 3600 s/h = 78.3 h (lecture slide 93)\nTrap: forgetting the × 2 gives 39.2 h.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'How many grams of copper are plated onto the cathode when a current of 2.00 A is passed through a CuSO₄ solution for exactly 1.00 hour? (Cu = 63.55 g/mol)',
      correct: 2.37,
      unit: 'g',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'Cu²⁺ + 2e⁻ → Cu: divide mol e⁻ by 2.',
      explanation: 'Q = 2.00 A × 3600 s = 7200 C\nmol e⁻ = 7200 ÷ 96,500 = 0.07461 mol e⁻\nCu²⁺ + 2e⁻ → Cu, so mol Cu = 0.07461 ÷ 2 = 0.03731 mol\nmass = 0.03731 × 63.55 = 2.37 g Cu\nTrap: forgetting to divide by 2 gives 4.74 g.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'What current (in amperes) is needed to deposit 0.500 g of aluminum from Al³⁺ in 30.0 minutes? (Al = 26.98 g/mol)',
      correct: 2.98,
      unit: 'A',
      tolerance: 0.02,
      difficulty: 'H',
      hint: 'Work forward to coulombs, then I = Q/t with t in seconds. Al³⁺ needs 3 e⁻.',
      explanation: 'mol Al = 0.500 ÷ 26.98 = 0.01853 mol\nAl³⁺ + 3e⁻ → Al: mol e⁻ = 3 × 0.01853 = 0.05560 mol\ncharge = 0.05560 × 96,500 = 5365 C\nt = 30.0 min × 60 = 1800 s\nI = Q/t = 5365 C ÷ 1800 s = 2.98 A'
    },
    {
      source: 'New',
      type: 'math',
      q: 'Calculate ΔG° (in kJ) for Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), E°cell = +1.10 V. (F = 96,500 C/mol e⁻)',
      correct: -212,
      unit: 'kJ',
      tolerance: 0.02,
      difficulty: 'E',
      hint: 'ΔG° = −nFE°; n = 2. Convert J to kJ.',
      explanation: 'n = 2 (Zn → Zn²⁺ + 2e⁻)\nΔG° = −nFE° = −(2)(96,500 C/mol)(1.10 V) = −212,300 J\n= −212 kJ (per mole of reaction as written)\nA negative ΔG° goes with a positive E°: spontaneous.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'For Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s), E° = +0.46 V. Calculate the equilibrium constant K at 25 °C using log K = nE°/0.0592. (Use E° = 0.46 V.)',
      correct: 3.47e15,
      unit: '(unitless)',
      tolerance: 0.06,
      difficulty: 'H',
      hint: 'n = 2. Find log K, then K = 10^(log K).',
      explanation: 'n = 2 (Cu gives 2 e⁻; each of the 2 Ag⁺ takes 1)\nlog K = (2)(0.46)/0.0592 = 0.92/0.0592 = 15.54\nK = 10^15.54 = 3.5 × 10¹⁵\nA huge K goes with a positive E°: the reaction goes essentially to completion. (Using 0.462 V gives 4 × 10¹⁵ — exponentials are sensitive to rounding.)'
    },
    {
      source: 'New',
      type: 'math',
      q: 'A concentration cell is built as Cu(s) | Cu²⁺(0.0010 M) || Cu²⁺(1.0 M) | Cu(s). Calculate Ecell at 25 °C.',
      correct: 0.0888,
      unit: 'V',
      tolerance: 0.03,
      difficulty: 'M',
      hint: 'E° = 0 for a concentration cell; Q = [Cu²⁺]anode / [Cu²⁺]cathode; n = 2.',
      explanation: 'Both half-cells are Cu²⁺/Cu, so E° = 0.\nAnode (dilute side): Cu → Cu²⁺(0.0010 M) + 2e⁻; cathode (concentrated side): Cu²⁺(1.0 M) + 2e⁻ → Cu\nOverall: Cu²⁺(1.0 M) → Cu²⁺(0.0010 M); Q = 0.0010/1.0 = 1.0 × 10⁻³\nE = 0 − (0.0592/2) log(1.0 × 10⁻³) = −(0.0296)(−3.00) = +0.0888 V\nThe cell runs until the two concentrations are equal (then Q = 1 = K and E = 0).'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'In the concentration cell Cu | Cu²⁺(0.0010 M) || Cu²⁺(1.0 M) | Cu, what happens as the cell operates?',
      choices: ['The electrode in the dilute solution dissolves (anode) while Cu plates out in the concentrated solution (cathode), so the concentrations move toward each other', 'Cu plates out in the dilute solution and the electrode in the concentrated solution dissolves', 'Nothing happens because E° = 0', 'Electrons flow from the concentrated side to the dilute side'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Even though E° = 0, the concentrations are unequal, so Q ≠ 1 and E ≠ 0. Oxidation in the dilute compartment makes more Cu²⁺ there; reduction in the concentrated compartment removes Cu²⁺ — both changes push toward equal concentrations (Q → 1). Electrons flow through the wire from the dilute side (anode) to the concentrated side (cathode). C confuses E° with E.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'A standard Zn/Cu cell (E° = 1.10 V) is modified so that [Cu²⁺] = 2.0 M and [Zn²⁺] = 0.010 M. Compared with 1.10 V, the cell potential will be:',
      choices: ['Greater than 1.10 V, because Q < 1', 'Less than 1.10 V, because Q < 1', 'Exactly 1.10 V, because E° does not depend on concentration', 'Zero, because the cell is at equilibrium'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Zn + Cu²⁺ → Zn²⁺ + Cu, so Q = [Zn²⁺]/[Cu²⁺] = 0.010/2.0 = 0.0050 (less than 1). log Q is negative, so −(0.0592/2) log Q is positive: E = 1.10 − 0.0296 × (−2.30) = 1.17 V. Slide 63: if [reactants] > [products], E is greater than E°. C confuses E with E°; D would need Q = K (about 10³⁷).'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Which of these is a secondary (rechargeable) battery?',
      choices: ['Lead storage (car) battery', 'Common dry cell (Leclanché cell)', 'Alkaline battery', 'All of these are primary batteries'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Primary batteries use reactions that cannot practically be reversed — they “go dead” (dry cell, alkaline). Secondary (storage) batteries use reversible reactions, and recharging (an electrolysis) restores the reactants. The lead storage battery (like Ni-Cad and lithium-ion) is secondary.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'In an alkaline battery, which substance is oxidized at the anode (−)?',
      choices: ['Zn, which becomes ZnO', 'MnO₂, which becomes Mn₂O₃', 'OH⁻, which becomes O₂', 'Carbon, which becomes CO₂'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Anode (−): Zn(s) + 2OH⁻ → ZnO(s) + H₂O + 2e⁻ (Zn 0 → +2, oxidized). Cathode (+): 2MnO₂ + H₂O + 2e⁻ → Mn₂O₃ + 2OH⁻ (Mn +4 → +3, reduced). It is the same zinc/manganese-dioxide chemistry as the dry cell, but in a basic paste (slide 69). B is the cathode reaction.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'As a lead storage battery discharges, what happens?',
      choices: ['Both electrodes become coated with PbSO₄ and the sulfuric acid is used up', 'PbO₂ forms at both electrodes and the acid gets more concentrated', 'Pb metal plates out at both electrodes', 'H₂ gas is produced at the anode'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Anode: Pb + HSO₄⁻ → PbSO₄ + H⁺ + 2e⁻ (Pb 0 → +2). Cathode: PbO₂ + HSO₄⁻ + 3H⁺ + 2e⁻ → PbSO₄ + 2H₂O (Pb +4 → +2). Both electrodes turn into PbSO₄ and H₂SO₄ is consumed (water forms), so the acid’s density drops — that is how a hydrometer checks the charge. Recharging reverses both. E°cell = 1.685 − (−0.356) = 2.04 V per cell; six cells ≈ 12 V.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'How does a hydrogen–oxygen fuel cell differ from an ordinary battery?',
      choices: ['Its reactants (H₂ and O₂) are supplied continuously from outside, and the only product is water', 'It must be recharged by electrolysis after every use', 'It produces CO₂ at the cathode', 'H₂ is reduced at the cathode'],
      correct: 0,
      difficulty: 'E',
      explanation: 'In a fuel cell the fuel (H₂) and the oxidant (O₂ from air) flow in continuously, so it doesn’t “run down” like a sealed battery (slide 73). Anode: 2H₂ → 4H⁺ + 4e⁻ (H₂ oxidized). Cathode: O₂ + 4H⁺ + 4e⁻ → 2H₂O (O₂ reduced). Overall 2H₂ + O₂ → 2H₂O, E° = 1.23 V. D is backwards: H₂ is oxidized at the anode.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Steel (iron) is galvanized by coating it with zinc. Why does the zinc protect the iron even after the coating is scratched?',
      choices: ['Zn (E° = −0.76 V) is more easily oxidized than Fe (−0.44 V), so Zn acts as a sacrificial anode and is oxidized instead of the iron', 'Zn is less easily oxidized than Fe, so it only forms an unreactive barrier', 'Zn reduces O₂ faster than iron does, so no O₂ reaches the iron', 'Zn raises the reduction potential of iron above that of O₂'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Corrosion is a small voltaic cell: Fe → Fe²⁺ + 2e⁻ (anode) and O₂ + 2H₂O + 4e⁻ → 4OH⁻ (cathode). Zinc sits lower on the table (it is the stronger reducing agent), so when Zn and Fe are in contact, Zn is oxidized first and feeds electrons to the iron — the iron becomes the cathode and is protected (cathodic protection). Mg blocks on ship hulls and pipelines work the same way. A metal LESS active than iron (such as tin) protects only as a barrier; once it is scratched, the iron corrodes even faster.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'A Zn/Zn²⁺ half-cell is connected to a standard hydrogen electrode. The voltmeter reads +0.76 V, and the zinc electrode is the negative electrode (anode). What is E° for Zn²⁺(aq) + 2e⁻ → Zn(s)?',
      choices: ['−0.76 V', '+0.76 V', '0.00 V', '+1.52 V'],
      correct: 0,
      difficulty: 'M',
      explanation: 'The SHE is defined as 0.00 V. Zn is the anode (oxidized) and the SHE is the cathode (H⁺ reduced): E°cell = E°cathode − E°anode → 0.76 = 0.00 − E°(Zn²⁺/Zn) → E°(Zn²⁺/Zn) = −0.76 V. The +0.76 V is the OXIDATION potential (Zn → Zn²⁺ + 2e⁻); reversing a half-reaction flips its sign. A negative reduction potential means the metal is a better reducing agent than H₂, which is why Zn dissolves in acid and releases H₂ (slides 37–39).'
    },
    {
      source: 'New',
      type: 'short',
      q: 'Explain why E°cell is NOT multiplied by the coefficients when a half-reaction is multiplied to balance electrons, but ΔG° does change. Use Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s) as your example.',
      answer: 'A potential (volts) is energy per unit charge (1 V = 1 J/C) — an intensive property, like temperature or density. Doubling the amount of reaction doubles both the energy and the charge, so their ratio, the voltage, is unchanged. For Cu + 2Ag⁺, E°cell = E°(Ag⁺/Ag) − E°(Cu²⁺/Cu) = 0.799 − 0.337 = 0.462 V, even though Ag⁺ + e⁻ → Ag was multiplied by 2. ΔG° is extensive (the total energy for the moles as written): ΔG° = −nFE°, and n doubles when the equation is doubled, so ΔG° doubles (here ΔG° = −2 × 96,500 × 0.462 = −89 kJ). Multiplying E° by 2 (2 × 0.799 − 0.337 = 1.26 V) is a classic exam distractor.',
      keyPoints: [
        'Volts = J/C, an intensive property',
        'Doubling the reaction doubles both energy and charge; the ratio is unchanged',
        'E°cell = 0.799 − 0.337 = 0.462 V regardless of the coefficients',
        'ΔG° = −nFE° is extensive; n scales with the coefficients',
        'The 1.26 V distractor comes from multiplying E°'
      ],
      difficulty: 'M',
      explanation: 'Lecture slide 62: “Although ΔG° depends on the coefficients in the chemical rxn, E° values do not.” Exam 3 Q28 choice A (+1.26 V) is exactly this mistake.'
    },
    {
      source: 'New',
      type: 'essay',
      q: 'ESSAY: A voltaic cell is built from a nickel electrode in 1.0 M Ni²⁺ and a silver electrode in 1.0 M Ag⁺ (E°: Ag⁺/Ag = +0.80 V, Ni²⁺/Ni = −0.25 V). (a) Identify the anode and cathode and write both half-reactions and the balanced overall reaction. (b) Write the cell notation. (c) Calculate E°cell, ΔG° and K. (d) Describe the direction of electron flow and of ion flow in the salt bridge. (e) Predict how Ecell changes if [Ag⁺] is lowered to 0.010 M (with [Ni²⁺] still 1.0 M), and calculate the new value.',
      answer: '(a) Ag⁺/Ag (+0.80 V) is higher on the table, so Ag⁺ is reduced at the cathode: Ag⁺ + e⁻ → Ag. Ni (−0.25 V) is oxidized at the anode: Ni → Ni²⁺ + 2e⁻. Multiply the silver half by 2: overall Ni(s) + 2Ag⁺(aq) → Ni²⁺(aq) + 2Ag(s), n = 2.\n(b) Ni(s) | Ni²⁺(aq, 1.0 M) || Ag⁺(aq, 1.0 M) | Ag(s).\n(c) E°cell = 0.80 − (−0.25) = +1.05 V (not multiplied by 2). ΔG° = −nFE° = −(2)(96,500)(1.05) = −2.03 × 10⁵ J = −203 kJ. log K = nE°/0.0592 = (2)(1.05)/0.0592 = 35.5, so K ≈ 3 × 10³⁵. All three say product-favored.\n(d) Electrons flow through the wire from the Ni anode (−) to the Ag cathode (+). In the salt bridge, anions (e.g. NO₃⁻) migrate toward the Ni compartment, where Ni²⁺ is being produced, and cations (e.g. K⁺) migrate toward the Ag compartment, where Ag⁺ is being removed. The Ni electrode loses mass; the Ag electrode gains mass.\n(e) Lowering a reactant concentration raises Q, so E drops below E°. Q = [Ni²⁺]/[Ag⁺]² = 1.0/(0.010)² = 1.0 × 10⁴; E = 1.05 − (0.0592/2) log(1.0 × 10⁴) = 1.05 − 0.0296 × 4 = 1.05 − 0.118 = 0.93 V.',
      keyPoints: [
        'Cathode = Ag⁺/Ag (higher E°); anode = Ni; overall Ni + 2Ag⁺ → Ni²⁺ + 2Ag, n = 2',
        'Notation Ni | Ni²⁺ || Ag⁺ | Ag',
        'E° = +1.05 V (no doubling); ΔG° ≈ −203 kJ; K ≈ 3 × 10³⁵',
        'e⁻ from Ni to Ag through the wire; anions to the anode, cations to the cathode',
        'Nernst: Q = 1.0 × 10⁴, E ≈ 0.93 V (lower than E°)'
      ],
      difficulty: 'H',
      explanation: 'A strong answer walks through every step of the chapter with one cell: identify the electrodes from the table, write the notation, connect E° to ΔG° and K with the same n, describe both kinds of flow, and finish with a Nernst correction whose direction you predicted before calculating.'
    },
    {
      source: 'New',
      type: 'essay',
      q: 'ESSAY: Compare the electrolysis of molten NaCl with the electrolysis of aqueous NaOH. For each, give the product at each electrode with its half-reaction, the signs of the electrodes and the minimum voltage required. Then explain why sodium metal cannot be produced by electrolyzing an aqueous sodium salt, and calculate the mass of Na produced from molten NaCl by a current of 10.0 A for 1.00 h (Na = 22.99 g/mol).',
      answer: 'In any electrolytic cell the power supply makes the anode positive and the cathode negative; oxidation is still at the anode and reduction at the cathode.\nMolten NaCl: only Na⁺ and Cl⁻ are present. Cathode (−): Na⁺ + e⁻ → Na(l). Anode (+): 2Cl⁻ → Cl₂(g) + 2e⁻. E°cell = −2.71 − (+1.36) = −4.07 V, so at least 4.07 V must be applied.\nAqueous NaOH: water competes. At the cathode, water (2H₂O + 2e⁻ → H₂ + 2OH⁻, −0.83 V) is much easier to reduce than Na⁺ (−2.71 V), so H₂ forms. At the anode, 4OH⁻ → O₂ + 2H₂O + 4e⁻. The net reaction is 2H₂O → 2H₂ + O₂, E° = −0.83 − 0.40 = −1.23 V, so more than 1.23 V is needed.\nSodium can’t be made from an aqueous salt because water is always reduced before Na⁺ — Na⁺ sits far below water on the table — and any Na formed would react with water anyway. That is why Na (and Al) are made from molten salts.\nFaraday: Q = 10.0 A × 3600 s = 36,000 C; mol e⁻ = 36,000/96,500 = 0.3731 mol; Na⁺ + e⁻ → Na, so 0.3731 mol Na × 22.99 g/mol = 8.58 g Na.',
      keyPoints: [
        'Electrolytic polarity: anode (+), cathode (−); still An Ox / Red Cat',
        'Molten NaCl: Na at the cathode, Cl₂ at the anode; E° = −4.07 V, apply ≥ 4.07 V',
        'Aqueous NaOH: H₂ at the cathode, O₂ at the anode; E° = −1.23 V',
        'Water (−0.83 V) is reduced in preference to Na⁺ (−2.71 V)',
        'Faraday: 36,000 C → 0.373 mol e⁻ → 8.58 g Na'
      ],
      difficulty: 'H',
      explanation: 'This combines the concept-review goal (voltaic vs electrolysis), the slide 79–82 examples and a Faraday calculation — the kind of multi-part essay a cumulative final likes.'
    }
  ]
};
