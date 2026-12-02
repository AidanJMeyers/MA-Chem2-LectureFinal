import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Small inline SVG diagrams for Chapter 16 (light theme, labeled)
// ---------------------------------------------------------------------------
const AX = '#334155';
const KEY = '#e11d48';
const DATA = '#0284c7';

/** pH scale 0–14 with everyday reference points */
function PhScale({ maxWidth = 640 }) {
  const x0 = 30, x1 = 610, y = 90, h = 26;
  const X = (p) => x0 + (p / 14) * (x1 - x0);
  const ex = [
    { p: 2, l: 'stomach acid ≈ 2', pos: 'up' },
    { p: 2.9, l: 'vinegar ≈ 2.9', pos: 'd1' },
    { p: 5, l: 'black coffee ≈ 5', pos: 'up' },
    { p: 7, l: 'pure water 7.00', pos: 'd1' },
    { p: 7.4, l: 'blood 7.35–7.45', pos: 'up' },
    { p: 8.3, l: 'baking soda ≈ 8.3', pos: 'd2' },
    { p: 11.5, l: 'household NH₃ ≈ 11.5', pos: 'up' },
    { p: 13, l: 'drain cleaner ≈ 13', pos: 'd1' }
  ];
  return (
    <svg viewBox="0 0 640 200" width="100%" style={{ maxWidth }} role="img" aria-label="pH scale from 0 to 14 with everyday examples">
      <defs>
        <linearGradient id="ch16phgrad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="25%" stopColor="#f59e0b" />
          <stop offset="45%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#86efac" />
          <stop offset="70%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <text x={X(0)} y="18" fontSize="11" fill={AX}>[H₃O⁺] = 1 M</text>
      <text x={X(7)} y="18" fontSize="11" fill={AX} textAnchor="middle">10⁻⁷ M</text>
      <text x={X(14)} y="18" fontSize="11" fill={AX} textAnchor="end">10⁻¹⁴ M</text>
      <rect x={x0} y={y} width={x1 - x0} height={h} rx="4" fill="url(#ch16phgrad)" stroke={AX} />
      {Array.from({ length: 15 }, (_, i) => (
        <text key={i} x={X(i)} y={y + 18} fontSize="11" fontWeight="700" fill="#0f172a" textAnchor="middle">{i}</text>
      ))}
      {ex.map((e, i) => {
        const up = e.pos === 'up';
        const ty = up ? 60 : e.pos === 'd1' ? 140 : 156;
        return (
          <g key={i}>
            <line x1={X(e.p)} x2={X(e.p)} y1={up ? y : y + h} y2={up ? 64 : ty - 10} stroke={AX} strokeWidth="1" />
            <text x={X(e.p)} y={ty} fontSize="10" fill={AX} textAnchor="middle">{e.l}</text>
          </g>
        );
      })}
      <text x={X(3)} y="185" fontSize="12" fontWeight="700" fill={KEY} textAnchor="middle">ACIDIC  [H₃O⁺] &gt; [OH⁻]</text>
      <text x={X(7)} y="185" fontSize="12" fontWeight="700" fill="#16a34a" textAnchor="middle">NEUTRAL</text>
      <text x={X(11)} y="185" fontSize="12" fontWeight="700" fill="#6d28d9" textAnchor="middle">BASIC  [OH⁻] &gt; [H₃O⁺]</text>
    </svg>
  );
}

/** The four-corner pH / pOH / [H3O+] / [OH-] conversion square */
function PhSquare({ maxWidth = 520 }) {
  const box = (x, y, label) => (
    <g>
      <rect x={x} y={y} width="150" height="46" rx="8" fill="#f1f5f9" stroke={AX} strokeWidth="1.5" />
      <text x={x + 75} y={y + 29} fontSize="17" fontWeight="700" fill="#0f172a" textAnchor="middle">{label}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 520 290" width="100%" style={{ maxWidth }} role="img" aria-label="Conversion square linking [H3O+], pH, [OH-] and pOH">
      <defs>
        <marker id="ch16arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={AX} />
        </marker>
      </defs>
      {box(20, 40, '[H₃O⁺]')}
      {box(350, 40, 'pH')}
      {box(20, 210, '[OH⁻]')}
      {box(350, 210, 'pOH')}
      <line x1="172" y1="54" x2="346" y2="54" stroke={AX} strokeWidth="1.5" markerEnd="url(#ch16arr)" />
      <text x="260" y="47" fontSize="12" fill={DATA} textAnchor="middle">pH = −log[H₃O⁺]</text>
      <line x1="346" y1="72" x2="172" y2="72" stroke={AX} strokeWidth="1.5" markerEnd="url(#ch16arr)" />
      <text x="260" y="90" fontSize="12" fill={DATA} textAnchor="middle">[H₃O⁺] = 10⁻ᵖᴴ</text>
      <line x1="172" y1="224" x2="346" y2="224" stroke={AX} strokeWidth="1.5" markerEnd="url(#ch16arr)" />
      <text x="260" y="217" fontSize="12" fill={DATA} textAnchor="middle">pOH = −log[OH⁻]</text>
      <line x1="346" y1="242" x2="172" y2="242" stroke={AX} strokeWidth="1.5" markerEnd="url(#ch16arr)" />
      <text x="260" y="260" fontSize="12" fill={DATA} textAnchor="middle">[OH⁻] = 10⁻ᵖᴼᴴ</text>
      <line x1="95" y1="90" x2="95" y2="206" stroke={AX} strokeWidth="1.5" markerStart="url(#ch16arr)" markerEnd="url(#ch16arr)" />
      <text x="105" y="140" fontSize="12" fill={KEY}>Kw = [H₃O⁺][OH⁻]</text>
      <text x="105" y="157" fontSize="12" fill={KEY}>= 1.0 × 10⁻¹⁴</text>
      <line x1="425" y1="90" x2="425" y2="206" stroke={AX} strokeWidth="1.5" markerStart="url(#ch16arr)" markerEnd="url(#ch16arr)" />
      <text x="415" y="140" fontSize="12" fill={KEY} textAnchor="end">pH + pOH</text>
      <text x="415" y="157" fontSize="12" fill={KEY} textAnchor="end">= 14.00</text>
      <text x="260" y="284" fontSize="11" fill={AX} textAnchor="middle">Any one corner gives you the other three (25 °C).</text>
    </svg>
  );
}

/** Acid / conjugate-base strength ladder with Ka and Kb (values from Kotz Table, slide 26) */
function StrengthLadder({ maxWidth = 560 }) {
  const rows = [
    ['HCl', 'large', 'Cl⁻', 'very small'],
    ['H₃O⁺', '1', 'H₂O', '1.0 × 10⁻¹⁴'],
    ['HSO₄⁻', '1.2 × 10⁻²', 'SO₄²⁻', '8.3 × 10⁻¹³'],
    ['HF', '7.2 × 10⁻⁴', 'F⁻', '1.4 × 10⁻¹¹'],
    ['CH₃CO₂H', '1.8 × 10⁻⁵', 'CH₃CO₂⁻', '5.6 × 10⁻¹⁰'],
    ['H₂CO₃', '4.2 × 10⁻⁷', 'HCO₃⁻', '2.4 × 10⁻⁸'],
    ['NH₄⁺', '5.6 × 10⁻¹⁰', 'NH₃', '1.8 × 10⁻⁵'],
    ['HCN', '4.0 × 10⁻¹⁰', 'CN⁻', '2.5 × 10⁻⁵'],
    ['HCO₃⁻', '4.8 × 10⁻¹¹', 'CO₃²⁻', '2.1 × 10⁻⁴'],
    ['H₂O', '1.0 × 10⁻¹⁴', 'OH⁻', '1.0']
  ];
  const Y = (i) => 70 + i * 28;
  return (
    <svg viewBox="0 0 560 370" width="100%" style={{ maxWidth }} role="img" aria-label="Ladder of acids with Ka and their conjugate bases with Kb">
      <defs>
        <marker id="ch16arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={AX} />
        </marker>
      </defs>
      <text x="150" y="40" fontSize="12" fontWeight="700" fill={KEY} textAnchor="end">Acid</text>
      <text x="215" y="40" fontSize="12" fontWeight="700" fill={KEY} textAnchor="middle">Ka</text>
      <text x="310" y="40" fontSize="12" fontWeight="700" fill={DATA}>Conjugate base</text>
      <text x="465" y="40" fontSize="12" fontWeight="700" fill={DATA} textAnchor="middle">Kb</text>
      {rows.map((r, i) => (
        <g key={i}>
          {i % 2 === 0 && <rect x="70" y={Y(i) - 17} width="440" height="26" fill="#f8fafc" />}
          <text x="150" y={Y(i)} fontSize="13" fontWeight="600" fill="#0f172a" textAnchor="end">{r[0]}</text>
          <text x="215" y={Y(i)} fontSize="11" fill={AX} textAnchor="middle">{r[1]}</text>
          <line x1="262" x2="300" y1={Y(i) - 4} y2={Y(i) - 4} stroke="#94a3b8" strokeDasharray="3 2" />
          <text x="310" y={Y(i)} fontSize="13" fontWeight="600" fill="#0f172a">{r[2]}</text>
          <text x="465" y={Y(i)} fontSize="11" fill={AX} textAnchor="middle">{r[3]}</text>
        </g>
      ))}
      <line x1="40" y1="330" x2="40" y2="60" stroke={KEY} strokeWidth="2" markerEnd="url(#ch16arr2)" />
      <text x="28" y="200" fontSize="11" fill={KEY} textAnchor="middle" transform="rotate(-90 28 200)">stronger acid ↑</text>
      <line x1="530" y1="60" x2="530" y2="330" stroke={DATA} strokeWidth="2" markerEnd="url(#ch16arr2)" />
      <text x="545" y="200" fontSize="11" fill={DATA} textAnchor="middle" transform="rotate(90 545 200)">stronger base ↓</text>
      <text x="280" y="358" fontSize="11" fill={AX} textAnchor="middle">Each row: Ka × Kb = 1.0 × 10⁻¹⁴. Strong acid ↔ feeble conjugate base.</text>
    </svg>
  );
}

/** Simplified chlorophyll core for Exam 2 Q28 */
function ChlorophyllCore({ maxWidth = 280 }) {
  const N = [[140, 45], [205, 110], [140, 175], [75, 110]];
  return (
    <svg viewBox="0 0 280 230" width="100%" style={{ maxWidth }} role="img" aria-label="Simplified chlorophyll core: Mg2+ bonded to four nitrogen atoms of one ring ligand">
      <rect x="45" y="15" width="190" height="190" rx="60" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
      {N.map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={140 + (x - 140) * 0.35} y2={110 + (y - 110) * 0.35} stroke={AX} strokeWidth="2" strokeDasharray="5 3" />
          <circle cx={x} cy={y} r="15" fill="#fff" stroke="#2563eb" strokeWidth="2" />
          <text x={x} y={y + 5} fontSize="14" fontWeight="700" fill="#2563eb" textAnchor="middle">N</text>
        </g>
      ))}
      <circle cx="140" cy="110" r="20" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
      <text x="140" y="115" fontSize="12" fontWeight="700" fill="#78350f" textAnchor="middle">Mg²⁺</text>
      <text x="140" y="224" fontSize="10" fill={AX} textAnchor="middle">one ring-shaped (tetradentate) ligand, four N donor atoms</text>
    </svg>
  );
}

export default {
  id: 16,
  label: 'Ch 16',
  longLabel: 'Chapter 16',
  title: 'The Chemistry of Acids and Bases',
  subtitle: 'Brønsted–Lowry and Lewis acids, pH, Ka/Kb, weak-acid ICE problems, salts and acid strength vs structure',
  objective:
    'Chapter 16 defines acids and bases three ways (Arrhenius, Brønsted–Lowry, Lewis), builds the pH scale from the autoionization of water, and uses Ka and Kb to measure how far weak acids and bases ionize. The final asks you to identify conjugate pairs and strong vs weak species, convert among pH, pOH, [H₃O⁺] and [OH⁻], solve weak-acid, weak-base and salt pH problems with ICE tables, predict which way an acid–base reaction goes, and explain acid strength from molecular structure and Lewis (complex-ion) behavior.',
  blocks: [
    // ---------------------------------------------------------------- 1
    {
      id: 'definitions',
      title: 'What is an acid? Arrhenius, Brønsted–Lowry (and a first look at Lewis)',
      subtitle: 'Proton donors vs proton acceptors, hydronium, neutralization and electrolytes',
      images: [
        {
          src: 'ch16_acids_bases/16a_arrhenius_bronsted_defs_slide003.png',
          alt: 'Slide listing the Arrhenius acid and base and the Brønsted–Lowry acid and base definitions',
          caption: 'Lecture slide 3 — the definitions exactly as the instructor words them.'
        },
        {
          src: 'ch16_acids_bases/16a_ammonia_weak_base_slide009.png',
          alt: 'Slide showing NH3 + H2O → NH4+ + OH− with Lewis structures of NH3 labelled base and H2O labelled acid',
          caption: 'Lecture slide 9 — ammonia is a base even though it contains no OH: its lone pair takes an H⁺ from water.'
        }
      ],
      content: (
        <>
          <p>
            Chemists have defined acids and bases three times, each definition wider than the one before. You need all three, because exam
            questions say "according to the ___ definition" and the right answer changes with the definition.
          </p>
          <p>
            <strong>1. Arrhenius (the narrowest; water only).</strong> An <strong>Arrhenius acid</strong> is any substance that, when dissolved
            in water, <em>increases the concentration of hydrogen ions, H⁺</em>. An <strong>Arrhenius base</strong> is any substance that
            <em> increases the concentration of hydroxide ions, OH⁻</em>, in water. The textbook examples are HCl and NaOH:
          </p>
          <Eq label="Arrhenius acid">HCl(aq) → H⁺(aq) + Cl⁻(aq)</Eq>
          <Eq label="Arrhenius base">NaOH(aq) → Na⁺(aq) + OH⁻(aq)</Eq>
          <Callout kind="info" title="H⁺ vs H₃O⁺ — the same thing spelled two ways">
            A bare proton never floats around alone in water. It immediately bonds to a lone pair on a water molecule, giving the
            <strong> hydronium ion, H₃O⁺</strong>. So "hydrogen ion", "proton", "H⁺(aq)" and "H₃O⁺(aq)" all name the same species in this chapter
            (the concept review lists them as synonyms), and [H⁺] means the same as [H₃O⁺] in every formula.
          </Callout>
          <p>
            <strong>2. Brønsted–Lowry (proton transfer).</strong> A <strong>Brønsted–Lowry acid is a proton (H⁺) donor</strong>; a
            <strong> Brønsted–Lowry base is a proton acceptor</strong>. An acid can only donate if something accepts, so every Brønsted–Lowry
            reaction is a <em>proton transfer</em> between two partners. Donors and acceptors can be neutral molecules, cations or anions (slide 11).
            This definition "expands Arrhenius" (slide 4): bases no longer need to contain OH, and the solvent no longer has to be water.
          </p>
          <Eq>HNO₃(aq) + H₂O(ℓ) → H₃O⁺(aq) + NO₃⁻(aq)     HNO₃ donates → acid;  H₂O accepts → base</Eq>
          <Eq>NH₃(aq) + H₂O(ℓ) ⇌ NH₄⁺(aq) + OH⁻(aq)     NH₃ accepts → base;  H₂O donates → acid</Eq>
          <p>
            Look at water: it is the <em>base</em> toward HNO₃ but the <em>acid</em> toward NH₃. That two-faced behavior (amphiprotic) is the
            topic of the conjugate-pairs block. Notice the single arrow for HNO₃ (a strong acid goes ~100 %) and the equilibrium arrow ⇌ for
            NH₃ (a weak base reacts only partly).
          </p>
          <p>
            <strong>3. Lewis (the broadest; electron pairs).</strong> A <strong>Lewis acid accepts an electron pair</strong> and a
            <strong> Lewis base donates an electron pair</strong> to form a new covalent bond. It covers species with no H at all, such as Al³⁺,
            Cu²⁺ and BF₃. Full treatment in the last block.
          </p>
          <Table
            headers={['Definition', 'Acid is…', 'Base is…', 'Example', 'Limitation']}
            rows={[
              ['Arrhenius', 'increases [H⁺] in water', 'increases [OH⁻] in water', 'HCl → H⁺ + Cl⁻;  NaOH → Na⁺ + OH⁻', 'Water only; the classic base must contain OH'],
              ['Brønsted–Lowry', 'proton (H⁺) donor', 'proton (H⁺) acceptor', 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻', 'Needs a transferable H⁺'],
              ['Lewis', 'electron-pair acceptor', 'electron-pair donor', 'Cu²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺', 'Broadest: also metal ions, BF₃, CO₂']
            ]}
          />
          <Callout kind="warn" title="Exam 2 Q25 trap — is NH₃ an Arrhenius base?">
            The key answer to "Which is an Arrhenius base: CH₃CO₂H, RbOH, NH₃, RbF?" is <strong>RbOH</strong>, a hydroxide that releases its own
            OH⁻ (RbOH → Rb⁺ + OH⁻). But read the definition literally: NH₃ also "increases [OH⁻] when dissolved in water", because
            NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. The difference is <em>how</em>: NH₃ has no OH of its own; it pulls H⁺ off water (the Brønsted–Lowry idea),
            and it does so only weakly — roughly 1 % of NH₃ molecules react (Kb = 1.8 × 10⁻⁵). So: RbOH = strong Arrhenius base (the unambiguous
            pick); NH₃ = weak Brønsted–Lowry base.
          </Callout>
          <h4 className="font-semibold text-slate-900">Neutralization and net ionic equations</h4>
          <p>
            A <strong>neutralization</strong> is acid + base → salt + water. The instructor's rule from Exam 2 Q22: "in acid–base neutralization,
            one of the products must be water." For a strong acid with a strong base, write strong electrolytes as ions, then cancel the
            <strong> spectator ions</strong> (ions that appear unchanged on both sides). Every strong acid + strong base pair has the same net
            ionic equation:
          </p>
          <Eq label="net ionic">H₃O⁺(aq) + OH⁻(aq) → 2 H₂O(ℓ)     (or H⁺ + OH⁻ → H₂O)</Eq>
          <Worked
            title="Worked example — HCl + KOH (question bank)"
            steps={[
              'Molecular equation: HCl(aq) + KOH(aq) → KCl(aq) + H₂O(ℓ)',
              'Strong acid, strong base and soluble salt are all strong electrolytes, so split them: H₃O⁺ + Cl⁻ + K⁺ + OH⁻ → K⁺ + Cl⁻ + 2 H₂O',
              'K⁺ and Cl⁻ appear unchanged on both sides → spectator ions; cross them out',
              'What remains is the net ionic equation: H₃O⁺(aq) + OH⁻(aq) → 2 H₂O(ℓ)'
            ]}
            answer="Net ionic: H₃O⁺ + OH⁻ → 2 H₂O; spectators K⁺ and Cl⁻"
          />
          <h4 className="font-semibold text-slate-900">Electrolytes</h4>
          <Table
            headers={['Type', 'What happens in water', 'Examples']}
            rows={[
              ['Strong electrolyte', 'Dissociates/ionizes ~100 % into ions; conducts well', 'Strong acids (HCl, HNO₃), strong bases (KOH, NaOH), soluble salts (NaCl)'],
              ['Weak electrolyte', 'Only a small fraction forms ions (equilibrium)', 'Weak acids (HF, CH₃CO₂H), weak bases (NH₃)'],
              ['Nonelectrolyte', 'Dissolves as intact molecules; no ions', 'Sucrose C₁₂H₂₂O₁₁, ethanol CH₃CH₂OH, methanol CH₃OH']
            ]}
          />
          <Callout kind="tip" title="An OH group is not a hydroxide ion">
            Ethanol (CH₃CH₂OH), methanol and sugar contain –OH groups, but the O–H oxygen is covalently bonded to carbon; nothing is released as
            OH⁻. They are not bases and not electrolytes (Exam 2 Q24, Q30 distractors).
          </Callout>
          <ExamTip>
            Exam 2 asked: the products of NH₃ + H₂O (Q21 — NH₄⁺ and OH⁻), which equation is a neutralization (Q22 — the one that makes water),
            which compound is an Arrhenius base (Q25 — RbOH) and which makes a strong electrolyte (Q30 — KOH). The question bank asks for the
            Brønsted–Lowry acid definition (proton donor), the equation showing H₂S acting as an acid in water, and the HCl + KOH net ionic
            equation with its spectators.
          </ExamTip>
          <Mnemonic title="Three definitions, nested like a sex life" means="Every Arrhenius acid is a Brønsted–Lowry acid, and everything Brønsted–Lowry fits the Lewis definition — never the reverse (Al³⁺, BF₃, CO₂ are Lewis acids only).">
            Arrhenius is vanilla missionary: only in water, only H⁺ and OH⁻. Brønsted–Lowry is kinky: any proton swap, any partner, any solvent.
            Lewis is the full-blown swingers' party: anyone handing over an electron pair gets in. Every vanilla act is also kinky, and every kinky
            act is welcome at the party — but plenty of what happens at the party would never count as vanilla.
          </Mnemonic>
        </>
      )
    },
    // ---------------------------------------------------------------- 2
    {
      id: 'strong-weak',
      title: 'Strong vs weak acids and bases — the list you must memorize',
      subtitle: '~100 % ionized (→) vs partly ionized (⇌); strength is not concentration',
      images: [
        {
          src: 'ch16_acids_bases/16b_strong_vs_weak_hcl_hoac_slide006.png',
          alt: 'Table comparing 0.10 M HCl with [H+] 0.10 (strong, 100% ionized) and 0.10 M HOAc with [H+] 0.0013 (weak)',
          caption: 'Lecture slide 6 — same 0.10 M concentration, very different [H⁺]: that is what strong vs weak means.'
        },
        {
          src: 'ch16_acids_bases/16b_strong_bases_slide008.png',
          alt: 'Slide: strong base NaOH 100% dissociated; other strong bases KOH and Ca(OH)2; CaO + H2O gives Ca(OH)2',
          caption: 'Lecture slide 8 — strong bases are fully dissociated hydroxides; lime (CaO) + water gives the strong base Ca(OH)₂.'
        }
      ],
      content: (
        <>
          <p>
            "Strong" and "weak" describe <strong>what fraction of the acid or base reacts with water</strong>. A <strong>strong acid</strong>
            ionizes essentially completely (≈100 %), so we write a one-way arrow and its equilibrium constant is huge (K ≫ 1, product-favored).
            A <strong>weak acid</strong> ionizes only partly — usually a few percent or less — so most molecules stay intact and K ≪ 1
            (reactant-favored, slide 23). The same language applies to bases.
          </p>
          <Eq>Strong:  HNO₃(aq) + H₂O(ℓ) → H₃O⁺(aq) + NO₃⁻(aq)       [H₃O⁺] = [acid]₀</Eq>
          <Eq>Weak:  CH₃CO₂H(aq) + H₂O(ℓ) ⇌ H₃O⁺(aq) + CH₃CO₂⁻(aq)     [H₃O⁺] ≪ [acid]₀</Eq>
          <p>
            Slide 6 makes it concrete: 0.10 M HCl gives [H⁺] = 0.10 M, but 0.10 M acetic acid ("HOAc") gives only 0.0013 M — just 1.3 % of the
            molecules ionized. Because strong acids give up their proton completely, their conjugate bases (Cl⁻, NO₃⁻…) have essentially no
            tendency to take it back: <strong>a strong acid has a very weak conjugate base</strong>.
          </p>
          <Table
            headers={['Category', 'Memorize these', 'Everything else is…']}
            rows={[
              ['Strong acids', 'HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ (first H⁺ only); HClO₃ is usually counted too', 'weak: HF, HNO₂, H₃PO₄, H₂CO₃, H₂S, HCN, HClO, CH₃CO₂H and other carboxylic acids, NH₄⁺'],
              ['Strong bases', 'Group 1 hydroxides LiOH, NaOH, KOH, RbOH, CsOH; heavy Group 2 hydroxides Ca(OH)₂, Sr(OH)₂, Ba(OH)₂ (and oxides like CaO that make them)', 'weak: NH₃, amines (CH₃NH₂, C₂H₅NH₂), anions of weak acids (F⁻, CH₃CO₂⁻, CN⁻, CO₃²⁻)']
            ]}
          />
          <Callout kind="danger" title="HF is weak!">
            HF is the one hydrohalic acid that is <em>weak</em> (Ka = 7.2 × 10⁻⁴), even though it is dangerous and etches glass. Its H–F bond is
            so strong (565 kJ/mol) that it rarely lets go of the H⁺. The instructor's handwritten list on Exam 2 Q26: "Strong acid: HCl, HI, HBr,
            HNO₃, HClO₄."
          </Callout>
          <Callout kind="warn" title="Strength ≠ concentration">
            Strong/weak = <em>fraction</em> ionized (a property of the substance, measured by Ka or Kb). Concentrated/dilute = <em>how much</em> is
            dissolved. A very dilute strong acid can be less acidic than a concentrated weak acid: 1.0 × 10⁻⁴ M HCl has pH 4.00, while 0.10 M acetic
            acid has pH 2.87.
          </Callout>
          <p>
            For a strong base with two hydroxides, remember the formula: 1 mol Ba(OH)₂ gives 2 mol OH⁻, so [OH⁻] = 2 × [Ba(OH)₂].
          </p>
          <Worked
            title="Worked example 1 — pH of 6 × 10⁻⁵ M HBr (Exam 2 Q36)"
            steps={[
              'Recognize HBr on the strong-acid list → 100 % ionized: HBr + H₂O → H₃O⁺ + Br⁻',
              '[H₃O⁺] = [HBr]₀ = 6 × 10⁻⁵ M (water’s own 10⁻⁷ M is negligible next to this)',
              'pH = −log(6 × 10⁻⁵) = 4.22',
              'Sanity check: an acid must give pH below 7 — choices of 8.2 or 9.8 are impossible'
            ]}
            answer="pH ≈ 4.2"
          />
          <Worked
            title="Worked example 2 — pH of 0.015 M Ba(OH)₂"
            steps={[
              'Ba(OH)₂ is a strong base: Ba(OH)₂ → Ba²⁺ + 2 OH⁻',
              '[OH⁻] = 2 × 0.015 M = 0.030 M   (trap: forgetting the 2 gives pH 12.18)',
              'pOH = −log(0.030) = 1.52',
              'pH = 14.00 − 1.52 = 12.48'
            ]}
            answer="pH = 12.48"
          />
          <ExamTip>
            Exam 2 asked which statement about strong/weak acids is right (Q20 — strong acids have the larger Ka), which compound is a strong base
            (Q24 — NaOH), which is a weak acid (Q26 — HF), the pH of dilute HBr (Q36), and to define strong vs weak acid in words (Q38). The bank
            asks for the pH of 0.055 mol HNO₃ in 1.75 L (treat as 100 % ionized: pH 1.50).
          </ExamTip>
          <Mnemonic title="The six strong acids" means="Strong acids = H₂SO₄, HI, HBr, HNO₃, HCl, HClO₄ — ~100 % ionized. Every other acid (especially HF) is weak.">
            "<strong>So I Brought No Clean CLOthes-4</strong> the orgy" — <strong>SO</strong>₄ (H₂SO₄), <strong>I</strong> (HI),
            <strong> Br</strong>ought (HBr), <strong>NO</strong> (HNO₃), <strong>Cl</strong>ean (HCl), <strong>ClO</strong>thes-<strong>4</strong>
            (HClO₄). Everybody else at the party is weak — and HF is the biggest letdown in the room: eats through glass, still can't finish.
          </Mnemonic>
          <Mnemonic title="The strong bases" means="Strong bases = LiOH, NaOH, KOH, RbOH, CsOH, Ca(OH)₂, Sr(OH)₂, Ba(OH)₂ (Group 1 + heavy Group 2 hydroxides). NH₃ is not on the list — it is weak.">
            "<strong>Li</strong>ck <strong>Na</strong>ked <strong>K</strong>nees, <strong>R</strong>u<strong>b</strong> <strong>C</strong>heek<strong>s</strong>,
            <strong> Ca</strong>ress, <strong>S</strong>pank <strong>R</strong>eal hard, <strong>Ba</strong>ng" — and do all of it with your
            <strong> OH</strong>-face on, because every one of them is a hydroxide. Li, Na, K, Rb, Cs, Ca, Sr, Ba. Ammonia never gets an OH-face; it's weak.
          </Mnemonic>
        </>
      )
    },
    // ---------------------------------------------------------------- 3
    {
      id: 'conjugate-pairs',
      title: 'Conjugate acid–base pairs, amphiprotic species, mono- vs polyprotic',
      subtitle: 'Pairs differ by exactly one H⁺; some species can go either way',
      images: [
        {
          src: 'ch16_acids_bases/16c_conjugate_pairs_slide013.png',
          alt: 'HCO3− + H2O ⇌ OH− + H2CO3 with colored brackets marking conjugate pair 1 and conjugate pair 2',
          caption: 'Lecture slide 13 — a conjugate pair differs by one H⁺; every Brønsted reaction contains two pairs.'
        },
        {
          src: 'ch16_acids_bases/16c_polyprotic_amphiprotic_table_slide012.png',
          alt: 'Table of polyprotic acids with acid form, amphiprotic form and base form: H2S, H3PO4, H2CO3, H2C2O4',
          caption: 'Lecture slide 12 — monoprotic vs polyprotic acids; the middle column lists the amphiprotic forms.'
        }
      ],
      content: (
        <>
          <p>
            When an acid gives away its H⁺, what is left behind can take an H⁺ back — so it is a base. That leftover is the acid's
            <strong> conjugate base</strong>. Likewise, a base that has accepted an H⁺ becomes its <strong>conjugate acid</strong>. A
            <strong> conjugate acid–base pair</strong> is two species that differ by <em>exactly one H⁺</em> (and therefore by one unit of charge).
          </p>
          <Eq>acid − H⁺ → conjugate base (charge goes down by 1)        base + H⁺ → conjugate acid (charge goes up by 1)</Eq>
          <p>
            Every Brønsted–Lowry reaction contains <strong>two</strong> conjugate pairs, because the acid on the left becomes a base on the right
            and the base on the left becomes an acid on the right:
          </p>
          <Eq>Acid₁ + Base₂ ⇌ Base₁ + Acid₂      (Acid₁/Base₁ is one pair, Base₂/Acid₂ the other)</Eq>
          <Table
            headers={['Species', 'Its conjugate base (remove one H⁺)', 'Its conjugate acid (add one H⁺)']}
            rows={[
              ['H₂O', 'OH⁻', 'H₃O⁺'],
              ['NH₃', 'NH₂⁻ (amide)', 'NH₄⁺ (ammonium)'],
              ['HCO₃⁻', 'CO₃²⁻', 'H₂CO₃'],
              ['H₂PO₄⁻', 'HPO₄²⁻', 'H₃PO₄'],
              ['HPO₄²⁻', 'PO₄³⁻', 'H₂PO₄⁻'],
              ['HS⁻', 'S²⁻', 'H₂S'],
              ['HSO₄⁻', 'SO₄²⁻', 'H₂SO₄'],
              ['[Fe(H₂O)₆]³⁺', '[Fe(H₂O)₅OH]²⁺ (one H₂O ligand → OH⁻)', '—']
            ]}
          />
          <Worked
            title="Worked example — label H₂PO₄⁻ + HCO₃⁻ ⇌ HPO₄²⁻ + H₂CO₃ (slide 16)"
            steps={[
              'Find who LOST an H: H₂PO₄⁻ → HPO₄²⁻ (one fewer H, charge −1 → −2). So H₂PO₄⁻ is the acid and HPO₄²⁻ is its conjugate base.',
              'Find who GAINED an H: HCO₃⁻ → H₂CO₃ (one more H, charge −1 → 0). So HCO₃⁻ is the base and H₂CO₃ is its conjugate acid.',
              'Check: each pair differs by exactly one H⁺. Pair 1 = H₂PO₄⁻/HPO₄²⁻; pair 2 = H₂CO₃/HCO₃⁻.'
            ]}
            answer="acid H₂PO₄⁻, base HCO₃⁻, conjugate base HPO₄²⁻, conjugate acid H₂CO₃"
          />
          <Callout kind="danger" title="Two typos on lecture slide 16 — don't memorize them">
            (1) In H₂S + CN⁻ ⇌ HS⁻ + HCN the slide labels HS⁻ "conjugate acid" and HCN "conjugate base". It is the other way round: H₂S lost an
            H⁺, so <strong>HS⁻ is the conjugate base</strong> of H₂S, and CN⁻ gained one, so <strong>HCN is the conjugate acid</strong> of CN⁻.
            (2) In F⁻ + HSO₄⁻ ⇌ HF + SO₄⁻ the sulfate ion should be <strong>SO₄²⁻</strong> (removing H⁺ from HSO₄⁻ lowers the charge to 2−).
          </Callout>
          <h4 className="font-semibold text-slate-900">Amphiprotic and amphoteric</h4>
          <p>
            An <strong>amphiprotic</strong> species can either donate or accept a proton: it still has an ionizable H <em>and</em> a lone pair /
            negative charge that can grab one. Water is the master example (H₂O + H₂O ⇌ H₃O⁺ + OH⁻). So are the "middle" anions of polyprotic acids
            — HCO₃⁻, HS⁻, HSO₃⁻, H₂PO₄⁻, HPO₄²⁻, HC₂O₄⁻ (slide 12's middle column). What an amphiprotic ion actually does depends on its partner
            (slide 36). <strong>Amphoteric</strong> is the broader word — "can behave as an acid or a base" in any sense — and also covers Lewis
            behavior, like Al(OH)₃ dissolving in both strong acid and strong base.
          </p>
          <Eq>HCO₃⁻ as acid:  HCO₃⁻ + H₂O ⇌ CO₃²⁻ + H₃O⁺        HCO₃⁻ as base:  HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻</Eq>
          <Callout kind="info" title="What is NOT amphiprotic?">
            A strong acid such as HClO₃ or HCl only donates — it has no tendency to accept a second proton in water. Ions with no H left (CO₃²⁻,
            S²⁻, PO₄³⁻) can only accept. (Strictly, H₃O⁺ can only donate as well — H₄O²⁺ does not form in water.)
          </Callout>
          <h4 className="font-semibold text-slate-900">Monoprotic vs polyprotic</h4>
          <p>
            <strong>Monoprotic</strong> acids (HF, HCl, HNO₃, CH₃CO₂H) can donate one proton; <strong>polyprotic</strong> acids (H₂SO₄, H₂CO₃,
            H₂S, H₃PO₄, H₂C₂O₄) can donate two or more, one at a time. Acetic acid has four H atoms but is monoprotic: only the H on oxygen is
            acidic — the C–H hydrogens are not broken in water (slide 67).
          </p>
          <ExamTip>
            Exam 2 Q23 asked which species is a Brønsted–Lowry conjugate acid (NH₄⁺) and Q39 asked what "amphoteric" means. The question bank asks
            you to identify the acid and its conjugate base in HCO₃⁻ + H₂O ⇌ CO₃²⁻ + H₃O⁺, the conjugate base of [Fe(H₂O)₆]³⁺, which species is
            NOT amphiprotic (HClO₃), and the name for substances like Al(OH)₃ (amphoteric).
          </ExamTip>
          <Mnemonic title="Conjugate pairs" means="A conjugate acid and base differ by exactly ONE H⁺: remove one H⁺ (charge −1) to get the conjugate base; add one H⁺ (charge +1) to get the conjugate acid.">
            A conjugate pair is a couple that differs by exactly one prick — sorry, one <em>proton</em>. The acid is the one still holding it; its
            conjugate base just gave it up and dropped one charge. If the two species differ by two H's, or by a whole OH, that is not a couple, that
            is a messy threesome — not a conjugate pair.
          </Mnemonic>
          <Mnemonic title="Amphiprotic species are switches" means="Amphiprotic = can donate OR accept a proton: H₂O, HCO₃⁻, HS⁻, HSO₃⁻, H₂PO₄⁻, HPO₄²⁻ (the middle forms of polyprotic acids).">
            HCO₃⁻, HS⁻, HSO₃⁻, H₂PO₄⁻ and good old H₂O are switches: they've still got an H⁺ to give <em>and</em> a lone pair ready to take one —
            top or bottom depending on who they end up in bed with. A strong acid like HClO₃ is strictly a giver; CO₃²⁻ is strictly a taker.
          </Mnemonic>
        </>
      )
    },
    // ---------------------------------------------------------------- 4
    {
      id: 'water-ph',
      title: 'Water, Kw and the pH scale',
      subtitle: 'Autoionization, pH = −log[H₃O⁺], pOH, and converting between all four quantities',
      images: [
        {
          src: 'ch16_acids_bases/16d_water_autoionization_kw_slide017.png',
          alt: 'Slide: H2O + H2O ⇌ H3O+ + OH−; Kw = [H3O+][OH−] = 1.00 × 10−14; only two in a billion water molecules ionized',
          caption: 'Lecture slide 17 — water ionizes itself very slightly: Kw = 1.00 × 10⁻¹⁴ at 25 °C.'
        },
        {
          src: 'ch16_acids_bases/16d_ph_scale_table_slide019.png',
          alt: 'Table of pH, [H3O+], [OH−] and pOH from pH 0 (acidic) through 7 (neutral) to 14 (basic)',
          caption: 'Lecture slide 19 — every row adds up: pH + pOH = 14 and [H₃O⁺][OH⁻] = 10⁻¹⁴.'
        }
      ],
      content: (
        <>
          <p>
            Even perfectly pure water contains a few ions, because water is amphiprotic and transfers protons to itself
            (<strong>autoionization</strong>). The equilibrium lies far to the left — only about two water molecules in a billion are ionized at any
            instant — but those few ions control everything in this chapter.
          </p>
          <Eq label="autoionization">H₂O(ℓ) + H₂O(ℓ) ⇌ H₃O⁺(aq) + OH⁻(aq)</Eq>
          <Eq label="water ionization constant">Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴  (at 25 °C)</Eq>
          <p>
            Water itself is left out of the expression (it is the pure liquid solvent). In pure water [H₃O⁺] = [OH⁻], so each is √(1.0 × 10⁻¹⁴)
            = 1.0 × 10⁻⁷ M. Adding acid raises [H₃O⁺] and the equilibrium shifts to <em>lower</em> [OH⁻] so that the product stays 10⁻¹⁴ — this is why
            you can always get one from the other.
          </p>
          <Table
            headers={['Solution', 'Comparison', 'At 25 °C']}
            rows={[
              ['Neutral', '[H₃O⁺] = [OH⁻]', 'both 1.0 × 10⁻⁷ M; pH = 7.00'],
              ['Acidic', '[H₃O⁺] > [OH⁻]', '[H₃O⁺] > 1.0 × 10⁻⁷ M; pH < 7'],
              ['Basic', '[H₃O⁺] < [OH⁻]', '[OH⁻] > 1.0 × 10⁻⁷ M; pH > 7']
            ]}
          />
          <p>
            Concentrations like 10⁻⁷ or 10⁻¹² M are clumsy, so we use logarithms. <strong>pH</strong> is the negative base-10 log of the hydronium
            concentration; <strong>pOH</strong> is the same for hydroxide. Taking −log of Kw gives the master relationship pH + pOH = 14.00.
          </p>
          <Eq>pH = −log[H₃O⁺]        [H₃O⁺] = 10⁻ᵖᴴ</Eq>
          <Eq>pOH = −log[OH⁻]        [OH⁻] = 10⁻ᵖᴼᴴ</Eq>
          <Eq label="pKw">pKw = pH + pOH = 14.00</Eq>
          <Figure caption="The conversion square — start at whichever corner the problem gives you and walk to the one it asks for.">
            <PhSquare />
          </Figure>
          <Figure caption="The pH scale is logarithmic: each step of 1 pH unit is a 10-fold change in [H₃O⁺]. Normal blood is 7.35–7.45.">
            <PhScale />
          </Figure>
          <Worked
            title="Worked example 1 — pH, pOH and [OH⁻] of 0.0025 M HCl"
            steps={[
              'HCl is strong → [H₃O⁺] = 0.0025 M = 2.5 × 10⁻³ M',
              'pH = −log(2.5 × 10⁻³) = 2.60   (2 sig figs in 2.5 → 2 decimal places in the pH)',
              'pOH = 14.00 − 2.60 = 11.40',
              '[OH⁻] = Kw / [H₃O⁺] = 1.0 × 10⁻¹⁴ / 2.5 × 10⁻³ = 4.0 × 10⁻¹² M   (check: 10⁻¹¹·⁴⁰ = 4.0 × 10⁻¹²)'
            ]}
            answer="pH 2.60, pOH 11.40, [OH⁻] = 4.0 × 10⁻¹² M"
          />
          <Worked
            title="Worked example 2 — [OH⁻] when pH = 4.80 (Exam 2 Q34, two routes)"
            steps={[
              'Route A: pOH = 14.00 − 4.80 = 9.20 → [OH⁻] = 10⁻⁹·²⁰ = 6.3 × 10⁻¹⁰ M',
              'Route B: [H₃O⁺] = 10⁻⁴·⁸⁰ = 1.58 × 10⁻⁵ M → [OH⁻] = 1.0 × 10⁻¹⁴ / 1.58 × 10⁻⁵ = 6.3 × 10⁻¹⁰ M',
              'Trap: 1.6 × 10⁻⁵ M is [H₃O⁺], not [OH⁻]. In an acidic solution [OH⁻] must be below 10⁻⁷ M.'
            ]}
            answer="[OH⁻] = 6.3 × 10⁻¹⁰ M"
          />
          <Worked
            title="Worked example 3 — neutral water at 50 °C (question bank; Kw = 5.48 × 10⁻¹⁴)"
            steps={[
              'Neutral means [H₃O⁺] = [OH⁻] = x, so Kw = x²',
              'x = √(5.48 × 10⁻¹⁴) = 2.34 × 10⁻⁷ M',
              'pH = −log(2.34 × 10⁻⁷) = 6.63 — and the water is still NEUTRAL, because [H₃O⁺] = [OH⁻]. "pH 7 = neutral" is only true at 25 °C.'
            ]}
            answer="[H₃O⁺] = 2.34 × 10⁻⁷ M"
          />
          <Callout kind="warn" title="Log rules and sig-fig rule">
            The number of <em>decimal places</em> in a pH equals the number of <em>significant figures</em> in the concentration
            (2.5 × 10⁻³ → pH 2.60). A difference of n pH units = a factor of 10ⁿ in [H₃O⁺]: Exam 2 Q33's stomach acid (pH 2) vs yogurt (pH 6) is
            10⁴ = 10,000 times more H₃O⁺. Never subtract or divide pH values to compare acidity.
          </Callout>
          <Callout kind="danger" title="Exam 2 Q35 has an impossible stem">
            As printed: "The <em>pOH</em> of a solution of NaOH is 11.30." pOH 11.30 means pH 2.70 — acidic — which a NaOH solution can never be (a
            base must have pOH &lt; 7). The intended problem is almost certainly "pH = 11.30", giving [H⁺] = 10⁻¹¹·³⁰ = 5.0 × 10⁻¹² M. The
            printed key (2.0 × 10⁻³) follows the numbers literally. Moral: always ask "is my answer acidic or basic, and does that make sense?"
          </Callout>
          <ExamTip>
            pH conversions were the single biggest chunk of Exam 2's Chapter 16 section: pH of [H⁺] = 10⁻⁸ and acidic/basic (Q31 — 8, basic),
            normal blood pH (Q32 — 7.35–7.45), comparing stomach acid and yogurt (Q33 — 10,000×), [OH⁻] from pH 4.80 (Q34), [H⁺] from pOH/pH
            (Q35), pH of 6 × 10⁻⁵ M HBr (Q36) and [H₃O⁺] at pH 7 (Q37). The bank adds neutral water at 50 °C and [H₃O⁺] in 7.1 × 10⁻³ M NaOH.
          </ExamTip>
          <Mnemonic title="pH and pOH share 14 inches" means="pH + pOH = 14.00 at 25 °C. pH below 7 = acidic, 7 = neutral, above 7 = basic (bases feel slippery).">
            pH and pOH are a couple with exactly 14 inches between them — whatever one has, the other makes up the rest. Low pH is acid: it burns
            like a bad hookup. High pH is base: slippery and soapy, lube territory.
          </Mnemonic>
          <Mnemonic title="Each pH unit is 10×" means="pH is logarithmic: n pH units apart = 10ⁿ-fold difference in [H₃O⁺] (pH 2 vs pH 6 = 10⁴ = 10,000×).">
            Stomach acid at pH 2 vs yogurt at pH 6: four pH units = 10 × 10 × 10 × 10 = 10,000 times more H₃O⁺. That's not "a bit more acidic" —
            that's the difference between a polite little fart and sharting in a job interview.
          </Mnemonic>
        </>
      )
    },
    // ---------------------------------------------------------------- 5
    {
      id: 'ka-kb',
      title: 'Ka, Kb, pKa — measuring strength, and which way acid–base reactions go',
      subtitle: 'Ka × Kb = Kw; proton transfer favors the weaker acid and weaker base',
      images: [
        {
          src: 'ch16_acids_bases/16e_ka_kb_table_slide026.png',
          alt: 'Kotz table of ionization constants: acids with Ka listed beside their conjugate bases with Kb, strongest acids at top',
          caption: 'Lecture slide 26 — the Ka/Kb table: as acid strength goes up the left side, conjugate-base strength goes down the right.'
        },
        {
          src: 'ch16_acids_bases/16e_direction_stronger_to_weaker_slide041.png',
          alt: 'HCl + H2O ⇌ H3O+ + Cl− with K > 1, labels stronger acid, stronger base, weaker acid, weaker base',
          caption: 'Lecture slide 41 — all proton transfers run from the stronger acid and base to the weaker acid and base.'
        }
      ],
      content: (
        <>
          <p>
            To put a number on "how weak", write the equilibrium constant for the reaction with water. For a general weak acid HA this is the
            <strong> acid ionization constant, Ka</strong>; for a weak base B it is the <strong>base ionization constant, Kb</strong>. Water is a
            pure liquid, so it never appears in the expression.
          </p>
          <Eq label="acid">HA(aq) + H₂O(ℓ) ⇌ H₃O⁺(aq) + A⁻(aq)        Ka = [H₃O⁺][A⁻] / [HA]</Eq>
          <Eq label="base">B(aq) + H₂O(ℓ) ⇌ BH⁺(aq) + OH⁻(aq)        Kb = [BH⁺][OH⁻] / [B]</Eq>
          <p>
            Larger Ka → more ionization → stronger acid → lower pH at the same concentration. Because Ka values span many powers of ten, chemists
            also use <strong>pKa = −log Ka</strong>: the <em>lower</em> the pKa, the <em>stronger</em> the acid (HCO₃⁻ 10.32 &lt; HClO 7.46 &lt; HF
            3.14 in strength, slide 31). pKb = −log Kb works the same way for bases.
          </p>
          <h4 className="font-semibold text-slate-900">Ka × Kb = Kw for a conjugate pair</h4>
          <p>
            Add the Ka reaction of an acid to the Kb reaction of its conjugate base: the acid and base cancel and what is left is the autoionization
            of water. When equations are added, their K's multiply (slide 34):
          </p>
          <Eq>H₂S + H₂O ⇌ H₃O⁺ + HS⁻  (Ka)   +   HS⁻ + H₂O ⇌ H₂S + OH⁻  (Kb)   =   2 H₂O ⇌ H₃O⁺ + OH⁻  (Kw)</Eq>
          <Eq label="conjugate pair">Ka × Kb = Kw = 1.0 × 10⁻¹⁴        pKa + pKb = pKw = 14.00</Eq>
          <p>
            This is the quantitative version of "the stronger the acid, the weaker its conjugate base". If Ka is big, Kb must be tiny. Acids stronger
            than H₃O⁺ (HCl, HNO₃…) ionize completely and their conjugate bases are so weak their Kb is "very small" (slide 27).
          </p>
          <Figure caption="Selected acids (Ka, left) and their conjugate bases (Kb, right). Moving up makes the acid stronger and its partner weaker.">
            <StrengthLadder />
          </Figure>
          <Worked
            title="Worked example 1 — Kb and pKb of fluoride from Ka of HF"
            steps={[
              'F⁻ is the conjugate base of HF (Ka = 7.2 × 10⁻⁴)',
              'Kb = Kw / Ka = 1.0 × 10⁻¹⁴ / 7.2 × 10⁻⁴ = 1.4 × 10⁻¹¹',
              'pKa = −log(7.2 × 10⁻⁴) = 3.14',
              'pKb = 14.00 − 3.14 = 10.86   (Exam 2 Q40 gives pKa = 3.14 and asks for this)'
            ]}
            answer="Kb(F⁻) = 1.4 × 10⁻¹¹; pKb = 10.86"
          />
          <h4 className="font-semibold text-slate-900">Predicting the direction of an acid–base reaction</h4>
          <p>
            Every acid–base reaction can be written as acid + base ⇌ conjugate base + conjugate acid. Compare the two acids (one on each side): the
            proton ends up on the weaker base, so <strong>the equilibrium favors the side with the weaker acid and weaker base</strong>. For HCl +
            H₂O, HCl is a stronger acid than H₃O⁺, so K &gt; 1 (products); for CH₃CO₂H + H₂O, H₃O⁺ is the stronger acid, so K &lt; 1 and the
            equilibrium lies to the left (slide 42). Numerically, K = Ka(acid on the left) / Ka(acid on the right).
          </p>
          <Worked
            title="Worked example 2 — which way does HF + CN⁻ ⇌ F⁻ + HCN go?"
            steps={[
              'Acids: HF on the left (Ka = 7.2 × 10⁻⁴) and HCN on the right (Ka = 4.0 × 10⁻¹⁰)',
              'HF is the stronger acid (larger Ka), so CN⁻ is the stronger base and F⁻ the weaker base',
              'Stronger acid + stronger base → weaker acid + weaker base: the reaction runs left → right',
              'K = Ka(HF) / Ka(HCN) = 7.2 × 10⁻⁴ / 4.0 × 10⁻¹⁰ = 1.8 × 10⁶  ≫ 1'
            ]}
            answer="Product-favored (K ≈ 1.8 × 10⁶)"
          />
          <ExamTip>
            Exam 2 Q20 (strong acids have larger Ka) and the extra-credit Q40 (pKb of F⁻ = 14.00 − 3.14 = 10.86) come straight from this block.
            The bank asks which equation corresponds to Ka for benzoic acid (the acid giving H⁺ to water) and which 0.10 M acid has the lowest pH
            (largest Ka). The concept review asks "which way does the equilibrium lie?"
          </ExamTip>
          <Mnemonic title="Ka × Kb = Kw: stud acid, dud base" means="Ka × Kb = 1.0 × 10⁻¹⁴ (pKa + pKb = 14): the stronger the acid, the weaker its conjugate base.">
            An acid and its conjugate base always multiply to exactly 10⁻¹⁴. So if the acid is a stud (huge Ka), its conjugate base is a total dud
            in bed (tiny Kb). HCl is the biggest stud on the block — and its kid Cl⁻ can't even get it up.
          </Mnemonic>
          <Mnemonic title="Protons flow downhill" means="Acid–base equilibria favor the side with the weaker acid and weaker base; K > 1 when the acid on the left is stronger than the acid on the right.">
            The stronger acid dumps its proton on the stronger base, and the reaction always ends up on the side with the weaker, limper pair. Find
            the limp side and you've found where the equilibrium lies.
          </Mnemonic>
        </>
      )
    },
    // ---------------------------------------------------------------- 6
    {
      id: 'weak-calcs',
      title: 'Weak acid and weak base calculations (ICE tables)',
      subtitle: 'pH from Ka or Kb, Ka from pH, percent ionization, the 100 × Ka / 5 % rule, and the quadratic',
      images: [
        {
          src: 'ch16_acids_bases/16f_ka_from_ph_hno2_slide050.png',
          alt: 'Slide: 0.10 M HNO2 with pH 2.17; [H3O+] = [NO2−] = 6.76 × 10−3; Ka = (6.76e-3)^2/(0.10 − 6.76e-3) = 4.9 × 10−4',
          caption: 'Lecture slide 50 — working backward: from a measured pH to Ka.'
        },
        {
          src: 'ch16_acids_bases/16f_approximation_rule_slide053.png',
          alt: 'Slide: the approximation [HA]eq ≈ [HA]initial is valid whenever [HA]initial is at least 100 × Ka; otherwise use the quadratic',
          caption: 'Lecture slide 53 — the instructor’s rule for when you may drop the −x.'
        }
      ],
      content: (
        <>
          <p>
            For a strong acid the pH comes straight from the concentration. For a weak acid only a small, unknown amount x ionizes, so you need an
            <strong> ICE table</strong> (Initial, Change, Equilibrium) and the Ka expression — exactly the Chapter 15 method, applied to HA + H₂O.
          </p>
          <Table
            headers={['', '[HA]', '[H₃O⁺]', '[A⁻]']}
            rows={[
              ['Initial', 'C₀', '0 (≈ 10⁻⁷, ignored)', '0'],
              ['Change', '−x', '+x', '+x'],
              ['Equilibrium', 'C₀ − x', 'x', 'x']
            ]}
          />
          <Eq>Ka = x² / (C₀ − x)        and if C₀ ≥ 100 × Ka:   Ka ≈ x² / C₀   →   x = √(Ka × C₀)</Eq>
          <p>
            <strong>The approximation.</strong> Because a weak acid barely ionizes, x is usually tiny next to C₀, and C₀ − x ≈ C₀. The instructor's
            test (slide 53): the approximation is valid when <strong>[HA]₀ ≥ 100 × Ka</strong>. Always confirm afterward that x is no more than 5 %
            of C₀. If the test fails, keep the −x and solve the <strong>quadratic</strong>: x² + Ka·x − Ka·C₀ = 0, so
            x = (−b + √(b² − 4ac)) / 2a with a = 1, b = Ka, c = −Ka·C₀ (keep the positive root).
          </p>
          <Eq label="percent ionization">% ionization = (x / [HA]₀) × 100 % = ([H₃O⁺]eq / [HA]₀) × 100 %</Eq>
          <p>
            Percent ionization tells you how weak the acid is in that solution. It <em>increases</em> when the acid is diluted (Le Chatelier: more
            water pushes ionization forward), even though the pH goes up.
          </p>
          <Worked
            title="Worked example 1 — pH and % ionization of 0.10 M acetic acid (Ka = 1.8 × 10⁻⁵)"
            steps={[
              'CH₃CO₂H + H₂O ⇌ H₃O⁺ + CH₃CO₂⁻;  ICE: 0.10 − x, x, x',
              'Approximation test: 100 × Ka = 1.8 × 10⁻³ ≤ 0.10 ✓ → Ka ≈ x² / 0.10',
              'x² = 1.8 × 10⁻⁵ × 0.10 = 1.8 × 10⁻⁶ → x = [H₃O⁺] = 1.34 × 10⁻³ M',
              '5 % check: 1.34 × 10⁻³ / 0.10 = 1.3 % ✓ (matches the 0.0013 M on slide 6)',
              'pH = −log(1.34 × 10⁻³) = 2.87'
            ]}
            answer="pH = 2.87; 1.3 % ionized"
          />
          <Worked
            title="Worked example 2 — Ka from pH: 0.10 M HNO₂ has pH 2.17 (slides 49–50)"
            steps={[
              '[H₃O⁺] = 10⁻²·¹⁷ = 6.76 × 10⁻³ M = x, and [NO₂⁻] = x too (1:1)',
              '[HNO₂]eq = 0.10 − 0.00676 = 0.0932 M (do not approximate here — x is known, so just use it)',
              'Ka = x² / (0.10 − x) = (6.76 × 10⁻³)² / 0.0932 = 4.57 × 10⁻⁵ / 0.0932',
              'Ka = 4.9 × 10⁻⁴'
            ]}
            answer="Ka(HNO₂) = 4.9 × 10⁻⁴"
          />
          <Worked
            title="Worked example 3 — weak base: pH of 0.50 M ethylamine (Kb = 4.3 × 10⁻⁴, question bank)"
            steps={[
              'C₂H₅NH₂ + H₂O ⇌ C₂H₅NH₃⁺ + OH⁻;  ICE: 0.50 − x, x, x — this time x = [OH⁻]',
              '100 × Kb = 0.043 ≤ 0.50 ✓ → x² = 4.3 × 10⁻⁴ × 0.50 = 2.15 × 10⁻⁴ → x = 0.0147 M (2.9 % — under 5 % ✓)',
              'pOH = −log(0.0147) = 1.83   ← trap answer "1.84" is this pOH',
              'pH = 14.00 − 1.83 = 12.17 (the exact quadratic gives 12.16 — either way, choice 12.16)'
            ]}
            answer="pH ≈ 12.16"
          />
          <Worked
            title="Worked example 4 — when the shortcut fails: pH of 0.010 M HF (Ka = 7.2 × 10⁻⁴)"
            steps={[
              'Test: 100 × Ka = 0.072, which is LARGER than 0.010 → approximation not allowed',
              'Ka = x² / (0.010 − x) → x² + (7.2 × 10⁻⁴)x − 7.2 × 10⁻⁶ = 0',
              'x = [−7.2 × 10⁻⁴ + √((7.2 × 10⁻⁴)² + 4(7.2 × 10⁻⁶))] / 2 = (−7.2 × 10⁻⁴ + 5.41 × 10⁻³) / 2 = 2.35 × 10⁻³ M',
              'pH = −log(2.35 × 10⁻³) = 2.63. True ionization = 2.35 × 10⁻³ / 0.010 = 23 %. (The illegal shortcut gives x = 2.68 × 10⁻³ M — 27 % of C₀, far over 5 % — and pH 2.57.)'
            ]}
            answer="pH = 2.63"
          />
          <Callout kind="danger" title="Slide 58 states the test backwards">
            In the acetic acid + NaOH problem, slide 58 says "Since Kb × 100 &gt; [CH₃CO₂⁻]initial, the quadratic equation is not needed." It should
            be the reverse: the shortcut is allowed because <strong>[CH₃CO₂⁻]₀ = 0.075 M is far greater than 100 × Kb = 5.6 × 10⁻⁸</strong>. The
            correct rule is always "concentration ≥ 100 × K".
          </Callout>
          <Callout kind="warn" title="Weak-base checklist">
            (1) Use Kb, not Ka — if you are given Ka of the conjugate acid, convert with Kb = Kw/Ka. (2) x is [OH⁻], so −log x is the
            <strong> pOH</strong>. (3) Finish with pH = 14.00 − pOH. Forgetting step 3 is the #1 way to lose these points.
          </Callout>
          <ExamTip>
            Exam 2's extra-credit Q41 was exactly a weak-base ICE problem: pH of 0.25 M acetate (Kb = 5.6 × 10⁻¹⁰) → x = 1.18 × 10⁻⁵ M OH⁻,
            pOH 4.93, pH 9.07 (4.93 is a distractor). The bank asks for [H₃O⁺] in 0.50 M HOCl (1.3 × 10⁻⁴ M) and the pH of 0.50 M ethylamine
            (12.16). Expect at least one of these on the final, multiple choice or written out with "show work".
          </ExamTip>
          <Mnemonic title="Dropping the −x" means="Drop the −x when [HA]₀ ≥ 100 × Ka; check that x ≤ 5 % of [HA]₀; otherwise solve the quadratic.">
            If the starting concentration is at least 100 × Ka, x is so tiny it doesn't matter — just like your ex said about yours. But check
            afterward: if x is under 5 % of what you started with, you got away with it. Over 5 %? Pull out the quadratic and do it properly.
          </Mnemonic>
        </>
      )
    },
    // ---------------------------------------------------------------- 7
    {
      id: 'polyprotic',
      title: 'Polyprotic acids and bases',
      subtitle: 'One proton at a time; Ka₁ ≫ Ka₂ ≫ Ka₃, so pH comes from the first step',
      images: [
        {
          src: 'ch16_acids_bases/16g_polyprotic_first_step_slide060.png',
          alt: 'Slide: each successive Ka of an inorganic polyprotic acid is about 10^4 to 10^6 smaller; pH depends on the first ionization step',
          caption: 'Lecture slide 60 — why you can ignore the second ionization when finding pH.'
        },
        {
          src: 'ch16_acids_bases/16g_sulfite_ka2_slide064.png',
          alt: 'Slide: H2SO3 part b, Ka2 = 6.2 × 10−8 = [SO3 2−][H3O+]/[HSO3−]; [H3O+] and [HSO3−] cancel so [SO3 2−] = Ka2',
          caption: 'Lecture slide 64 — the concentration of the doubly deprotonated ion equals Ka₂.'
        }
      ],
      content: (
        <>
          <p>
            A <strong>polyprotic acid</strong> gives up its protons <em>one at a time</em>, and each step has its own Ka. For H₂S (slide 30):
          </p>
          <Eq>H₂S + H₂O ⇌ H₃O⁺ + HS⁻     Ka₁ = 1 × 10⁻⁷</Eq>
          <Eq>HS⁻ + H₂O ⇌ H₃O⁺ + S²⁻     Ka₂ = 1 × 10⁻¹⁹</Eq>
          <p>
            <strong>Each successive proton is harder to remove</strong> (concept review), so Ka₁ &gt; Ka₂ &gt; Ka₃. Why: the second H⁺ has to be
            pulled away from an ion that is already negative, and opposite charges attract. For most inorganic polyprotic acids each Ka is about
            10⁴–10⁶ times smaller than the one before.
          </p>
          <Table
            headers={['Acid', 'Ka₁', 'Ka₂', 'Ka₃']}
            rows={[
              ['H₂SO₄ (sulfuric)', 'large (strong)', '1.2 × 10⁻²', '—'],
              ['H₂SO₃ (sulfurous)', '1.2 × 10⁻²', '6.2 × 10⁻⁸', '—'],
              ['H₃PO₄ (phosphoric)', '7.5 × 10⁻³', '6.2 × 10⁻⁸', '3.6 × 10⁻¹³'],
              ['H₂CO₃ (carbonic)', '4.2 × 10⁻⁷', '4.8 × 10⁻¹¹', '—'],
              ['H₂S (hydrosulfuric)', '1 × 10⁻⁷', '1 × 10⁻¹⁹', '—']
            ]}
          />
          <p>
            Two consequences make polyprotic problems easy (slide 60): <strong>(1)</strong> essentially all the H₃O⁺ comes from the first step, so
            treat the acid as monoprotic with Ka₁ to get the pH; <strong>(2)</strong> in the second step [H₃O⁺] ≈ [HA⁻] (both equal x from step 1), so
            they cancel in the Ka₂ expression and <strong>[A²⁻] ≈ Ka₂</strong>.
          </p>
          <Worked
            title="Worked example — 0.45 M sulfurous acid, H₂SO₃ (slides 62–64)"
            steps={[
              '(a) Step 1: H₂SO₃ + H₂O ⇌ H₃O⁺ + HSO₃⁻, Ka₁ = 1.2 × 10⁻² = x² / (0.45 − x)',
              'Approximation test: 100 × Ka₁ = 1.2, which is larger than 0.45 → must use the quadratic',
              'x² + 0.012x − 0.0054 = 0 → x = [−0.012 + √(0.000144 + 0.0216)] / 2 = (−0.012 + 0.1475) / 2 = 0.0677 M',
              'pH = −log(0.0677) = 1.17',
              '(b) Step 2: HSO₃⁻ + H₂O ⇌ H₃O⁺ + SO₃²⁻, Ka₂ = 6.2 × 10⁻⁸ = [SO₃²⁻](0.0677) / (0.0677)',
              'The 0.0677 values cancel → [SO₃²⁻] = Ka₂ = 6.2 × 10⁻⁸ M (and step 2 adds a negligible amount of H₃O⁺)'
            ]}
            answer="pH = 1.17; [SO₃²⁻] = 6.2 × 10⁻⁸ M"
          />
          <p>
            <strong>Polyprotic bases</strong> work the same way in reverse. Carbonate accepts protons one at a time:
            CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻ with Kb₁ = Kw / Ka₂(H₂CO₃) = 1.0 × 10⁻¹⁴ / 4.8 × 10⁻¹¹ = 2.1 × 10⁻⁴, then HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻ with
            Kb₂ = Kw / Ka₁ = 2.4 × 10⁻⁸. Pair each Kb with the Ka of the <em>matching</em> conjugate acid.
          </p>
          <Callout kind="warn" title="H₂SO₄ is the odd one">
            Sulfuric acid's FIRST proton is strong (100 %), but HSO₄⁻ is a weak acid (Ka = 1.2 × 10⁻²). That is why NaHSO₄ makes an acidic
            solution (bank question) and why "H₂SO₄ (first H⁺ only)" appears on the strong-acid list.
          </Callout>
          <ExamTip>
            The concept review states the key idea: polyprotic acids have more than one ionizable proton and each successive proton is harder to
            remove (smaller Ka). Expect a true/false or "why is Ka₂ smaller than Ka₁?" question, and possibly the H₂SO₃ lecture problem.
          </ExamTip>
          <Mnemonic title="Polyprotic striptease" means="Ka₁ > Ka₂ > Ka₃ (each ~10⁴–10⁶ smaller); the pH of a polyprotic acid comes from the first ionization; [A²⁻] ≈ Ka₂.">
            A polyprotic acid strips like a nervous first date: the first piece comes off easy (Ka₁), every piece after that takes 10,000–1,000,000
            times more coaxing (Ka₂, Ka₃). The whole pH show is about the first piece of clothing — the rest barely moves the needle.
          </Mnemonic>
        </>
      )
    },
    // ---------------------------------------------------------------- 8
    {
      id: 'salts',
      title: 'Acid–base properties of salts and the four types of acid–base reactions',
      subtitle: 'Hydrolysis: which ions make a solution acidic, basic or neutral — and pH after neutralization',
      images: [
        {
          src: 'ch16_acids_bases/16h_ion_acid_base_table_slide035.png',
          alt: 'Table 17.4: neutral, basic and acidic anions and cations in water; NO3− + H2O gives no reaction',
          caption: 'Lecture slide 35 — the lookup table: which anions and cations change pH.'
        },
        {
          src: 'ch16_acids_bases/16h_acid_base_reaction_types_slide048.png',
          alt: 'Table 16.4: strong acid + strong base, strong acid + weak base, weak acid + strong base, weak acid + weak base with net ionic equations and resulting pH',
          caption: 'Lecture slide 48 — what is left (and the pH) after equal moles of acid and base react.'
        }
      ],
      content: (
        <>
          <p>
            A <strong>salt</strong> is the ionic product of an acid–base reaction (NaCl from HCl + NaOH, NH₄Cl from HCl + NH₃…). When it dissolves,
            its ions separate, and each ion may react with water. That reaction of an ion with water is called <strong>hydrolysis</strong>. The salt's
            pH is decided ion by ion:
          </p>
          <Table
            headers={['Ion type', 'Examples', 'Effect on water']}
            rows={[
              ['Anion = conjugate base of a STRONG acid', 'Cl⁻, Br⁻, I⁻, NO₃⁻, ClO₄⁻', 'none — neutral (NO₃⁻ + H₂O → no reaction)'],
              ['Anion = conjugate base of a WEAK acid', 'F⁻, CH₃CO₂⁻, HCO₂⁻, CN⁻, NO₂⁻, ClO⁻, CO₃²⁻, PO₄³⁻, S²⁻, SO₄²⁻, SO₃²⁻', 'basic: A⁻ + H₂O ⇌ HA + OH⁻'],
              ['Amphiprotic anion, Ka > Kb', 'HSO₄⁻, H₂PO₄⁻, HSO₃⁻', 'acidic'],
              ['Amphiprotic anion, Kb > Ka', 'HCO₃⁻, HPO₄²⁻, HS⁻', 'basic'],
              ['Cation = conjugate acid of a STRONG base', 'Li⁺, Na⁺, K⁺, Ca²⁺, Ba²⁺', 'none — neutral'],
              ['NH₄⁺ and protonated amines', 'NH₄⁺, CH₃NH₃⁺', 'acidic: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺'],
              ['Small, highly charged hydrated metal ions', '[Al(H₂O)₆]³⁺, [Fe(H₂O)₆]³⁺, Cu²⁺, Zn²⁺, Pb²⁺', 'acidic: [M(H₂O)₆]ⁿ⁺ + H₂O ⇌ [M(H₂O)₅OH]⁽ⁿ⁻¹⁾⁺ + H₃O⁺']
            ]}
          />
          <p>
            Recipe: (1) split the salt into its cation and anion; (2) classify each with the table; (3) combine — neutral + neutral = neutral,
            neutral + basic = basic, neutral + acidic = acidic, and if one ion is acidic and the other basic, <strong>compare Ka of the cation with
            Kb of the anion</strong>: whichever is larger wins.
          </p>
          <Table
            headers={['Salt (slide 39–40)', 'Cation', 'Anion', 'Solution']}
            rows={[
              ['CaCl₂', 'Ca²⁺ neutral', 'Cl⁻ neutral', 'Neutral'],
              ['NH₄Br', 'NH₄⁺ acidic', 'Br⁻ neutral', 'Acidic'],
              ['KNO₃', 'K⁺ neutral', 'NO₃⁻ neutral', 'Neutral'],
              ['KHCO₃', 'K⁺ neutral', 'HCO₃⁻ basic (Kb 2.4 × 10⁻⁸ > Ka 4.8 × 10⁻¹¹)', 'Basic'],
              ['NH₄F', 'NH₄⁺ acidic, Ka = 5.6 × 10⁻¹⁰', 'F⁻ basic, Kb = 1.4 × 10⁻¹¹', 'Slightly ACIDIC (Ka > Kb) — see warning'],
              ['NaHSO₄ (bank)', 'Na⁺ neutral', 'HSO₄⁻ acidic (Ka 1.2 × 10⁻²)', 'Acidic']
            ]}
          />
          <Callout kind="danger" title="Slide 40 marks NH₄F as basic — the numbers say acidic">
            Both ions of NH₄F react with water, so compare constants: Ka(NH₄⁺) = 5.6 × 10⁻¹⁰ is about 40 times larger than Kb(F⁻) = 1.4 × 10⁻¹¹.
            NH₄⁺ makes more H₃O⁺ than F⁻ makes OH⁻, so a NH₄F solution is slightly <strong>acidic</strong> (pH ≈ 6.2). The slide's answer key says
            "Basic"; if that exact table shows up on the final, write "acidic" and justify it with the Ka vs Kb comparison.
          </Callout>
          <Worked
            title="Worked example 1 — pH of 0.10 M NaF (Ka of HF = 7.2 × 10⁻⁴)"
            steps={[
              'Na⁺ is neutral; F⁻ is the conjugate base of a weak acid → basic: F⁻ + H₂O ⇌ HF + OH⁻',
              'Kb = Kw / Ka = 1.0 × 10⁻¹⁴ / 7.2 × 10⁻⁴ = 1.39 × 10⁻¹¹',
              'x² = Kb × 0.10 = 1.39 × 10⁻¹² → x = [OH⁻] = 1.18 × 10⁻⁶ M',
              'pOH = 5.93 → pH = 14.00 − 5.93 = 8.07 (mildly basic, as predicted)'
            ]}
            answer="pH = 8.07"
          />
          <Worked
            title="Worked example 2 — pH of 0.10 M NH₄Cl (Kb of NH₃ = 1.8 × 10⁻⁵)"
            steps={[
              'Cl⁻ is neutral; NH₄⁺ is a weak acid: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺',
              'Ka = Kw / Kb = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰',
              'x² = 5.6 × 10⁻¹⁰ × 0.10 = 5.6 × 10⁻¹¹ → x = [H₃O⁺] = 7.5 × 10⁻⁶ M',
              'pH = −log(7.5 × 10⁻⁶) = 5.13'
            ]}
            answer="pH = 5.13"
          />
          <h4 className="font-semibold text-slate-900">The four types of acid–base reactions (equal moles mixed)</h4>
          <Table
            headers={['Type', 'Example', 'Net ionic equation', 'Species left; pH']}
            rows={[
              ['Strong acid + strong base', 'HCl + NaOH', 'H₃O⁺ + OH⁻ → 2 H₂O', 'Na⁺, Cl⁻; pH = 7'],
              ['Strong acid + weak base', 'HCl + NH₃', 'H₃O⁺ + NH₃ → NH₄⁺ + H₂O', 'NH₄⁺, Cl⁻; pH < 7 (Ka of NH₄⁺)'],
              ['Weak acid + strong base', 'HCN + NaOH', 'HCN + OH⁻ → CN⁻ + H₂O', 'CN⁻, Na⁺; pH > 7 (Kb of CN⁻)'],
              ['Weak acid + weak base', 'HCO₂H + NH₃', 'HCO₂H + NH₃ ⇌ HCO₂⁻ + NH₄⁺', 'depends on Ka(NH₄⁺) vs Kb(HCO₂⁻)']
            ]}
          />
          <p>
            Notice the pattern: <em>in the net ionic equation, a weak acid or weak base is written as the intact molecule</em>, while strong ones are
            written as H₃O⁺ or OH⁻. After the reaction, the solution's pH is just the pH of the salt that was made — so the salt rules above apply.
          </p>
          <Worked
            title="Worked example 3 — 22.0 mL of 0.15 M acetic acid + 22.0 mL of 0.15 M NaOH (slides 54–59)"
            steps={[
              'Moles: CH₃CO₂H = 0.0220 L × 0.15 M = 0.0033 mol; OH⁻ = 0.0033 mol → they react completely: CH₃CO₂H + OH⁻ → CH₃CO₂⁻ + H₂O',
              'After reaction: 0.0033 mol CH₃CO₂⁻ in 0.0440 L total → [CH₃CO₂⁻] = 0.075 M (watch the volume doubling!)',
              'Acetate is a weak base: Kb = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰; 0.075 ≥ 100 Kb → x² = 5.6 × 10⁻¹⁰ × 0.075 = 4.2 × 10⁻¹¹',
              'x = [OH⁻] = 6.5 × 10⁻⁶ M → pOH = 5.19 → pH = 8.81;  [H₃O⁺] = 10⁻⁸·⁸¹ = 1.5 × 10⁻⁹ M'
            ]}
            answer="pH = 8.81 (basic: weak acid + strong base)"
          />
          <ExamTip>
            The bank asks which of NaF, Na₃PO₄, NaNO₂, NaHSO₄, NaCH₃CO₂ does NOT give a basic solution (NaHSO₄). Exam 2 Q41 (pH of 0.25 M acetate
            = 9.07) is a salt-hydrolysis problem in disguise, and Q22 asks you to recognize a neutralization. The concept review asks "which ions
            have acidic properties in aqueous solution, which have basic properties and which are neutral?" — expect it as MCQ or short answer.
          </ExamTip>
          <Mnemonic title="Salt pH: the strong parent wins custody" means="Strong acid + weak base salt → acidic; weak acid + strong base salt → basic; strong + strong → neutral; weak + weak → compare Ka(cation) with Kb(anion). Ions from strong acids/bases do not hydrolyze.">
            Every salt has two parents: the acid and the base that made it. The STRONG parent wins custody and sets the pH: NH₄Cl came from strong
            HCl and wimpy NH₃ → acidic; NaF came from strong NaOH and weak HF → basic; NaCl has two strong parents → neutral. The ions that came from
            strong parents — Cl⁻, Br⁻, I⁻, NO₃⁻, ClO₄⁻, Na⁺, K⁺, Ca²⁺ — are limp dicks: they can't do a thing to water.
          </Mnemonic>
        </>
      )
    },
    // ---------------------------------------------------------------- 9
    {
      id: 'structure',
      title: 'Molecular structure and acid strength',
      subtitle: 'Binary acids, oxoacids, carboxylic acids and the inductive effect',
      images: [
        {
          src: 'ch16_acids_bases/16i_hydrohalic_acid_strength_slide065.png',
          alt: 'Table of HF, HCl, HBr, HI: pKa 3.14, −7, −9, −10; H–X bond strengths 565, 432, 366, 299 kJ/mol; acid strength HF << HCl < HBr < HI',
          caption: 'Lecture slide 65 — down the halogen group the H–X bond weakens, so acid strength rises: HF ≪ HCl < HBr < HI.'
        },
        {
          src: 'ch16_acids_bases/16i_chloroacetic_acids_slide068.png',
          alt: 'pKa of acetic 4.74, chloroacetic 2.85, dichloroacetic 1.49, trichloroacetic 0.7 acid — increasing acid strength',
          caption: 'Lecture slide 68 — every Cl added to acetic acid makes it a stronger acid (inductive effect).'
        }
      ],
      content: (
        <>
          <p>
            Why is HCl strong but HF weak? Why is HNO₃ stronger than HNO₂? An acid is strong when its <strong>H–X bond breaks easily</strong> and
            when the <strong>anion left behind is stable</strong>. The concept review boils it down to four trends — acidity increases with:
            increased polarity of the H–X bond, increased electronegativity, increased number of oxygens, and increased electronegativity of Y in
            an oxoacid H–O–Y.
          </p>
          <h4 className="font-semibold text-slate-900">1. Binary acids H–X</h4>
          <p>
            <strong>Across a period</strong> (similar atom size), the more electronegative X makes the H–X bond more polar and the H more positive:
            CH₄ &lt; NH₃ &lt; H₂O &lt; HF in acidity. <strong>Down a group</strong>, size wins: the H–X bond gets longer and weaker (HF 565 → HI 299
            kJ/mol), so the proton is released more easily: <strong>HF ≪ HCl &lt; HBr &lt; HI</strong>, even though F is the most electronegative. Kotz
            sums it up (slide 65): stronger acids have a smaller H–X bond-dissociation enthalpy and a more negative electron-attachment enthalpy
            of X (the "sum" row falls 237 → 83 → 41 → 4 kJ/mol).
          </p>
          <h4 className="font-semibold text-slate-900">2. Oxoacids H–O–Y(O)ₙ</h4>
          <p>
            In an oxoacid the acidic H is on an oxygen. Two rules: <strong>(a) more O atoms on the central atom → stronger acid</strong>
            (HClO &lt; HClO₂ &lt; HClO₃ &lt; HClO₄; HNO₂ &lt; HNO₃; H₂SO₃ &lt; H₂SO₄); <strong>(b) same number of O's → the more electronegative central
            atom Y gives the stronger acid</strong> (HOI &lt; HOBr &lt; HOCl). Extra oxygens (and an electronegative Y) pull electron density away
            from the O–H bond, making it more polar, and they spread the negative charge of the conjugate base over more atoms, stabilizing it.
          </p>
          <Table
            headers={['Series', 'Weakest → strongest', 'Ka / pKa data']}
            rows={[
              ['Hydrohalic acids', 'HF ≪ HCl < HBr < HI', 'pKa 3.14, −7, −9, −10'],
              ['Chlorine oxoacids', 'HClO < HClO₂ < HClO₃ < HClO₄', 'Ka(HClO) = 3.5 × 10⁻⁸; HClO₃, HClO₄ strong'],
              ['Nitrogen oxoacids', 'HNO₂ < HNO₃', 'pKa +3.35 vs −1.4 (slide 66)'],
              ['Hypohalous acids', 'HOI < HOBr < HOCl', 'Ka 2.3 × 10⁻¹¹, 2.5 × 10⁻⁹, 3.5 × 10⁻⁸'],
              ['Chloroacetic acids', 'CH₃CO₂H < ClCH₂CO₂H < Cl₂CHCO₂H < Cl₃CCO₂H', 'pKa 4.74, 2.85, 1.49, 0.7'],
              ['Hydrated iron ions', '[Fe(H₂O)₆]²⁺ < [Fe(H₂O)₆]³⁺', 'Ka 3.2 × 10⁻¹⁰ vs 6.3 × 10⁻³']
            ]}
          />
          <h4 className="font-semibold text-slate-900">3. Carboxylic acids R–CO₂H and the inductive effect</h4>
          <p>
            Carboxylic acids are Brønsted acids because the O–H bond is polar and, after the H⁺ leaves, the <strong>carboxylate anion is stabilized
            by resonance</strong> — the negative charge is shared equally by both oxygens (slide 67). Only the O–H hydrogen is acidic. Replacing the
            H's of the –CH₃ group with electronegative atoms such as Cl pulls electron density through the molecule toward Cl (the
            <strong> inductive effect</strong>), making the O–H bond even more polar and the anion more stable. Each Cl added makes a stronger acid:
            trichloroacetic acid (Ka ≈ 0.3) is about 17,000 times stronger than acetic acid (Ka = 1.8 × 10⁻⁵).
          </p>
          <Worked
            title="Worked example — ranking acids with the rules"
            steps={[
              'Rank HClO₂, HBrO, HClO, HClO₄ from weakest to strongest.',
              'Same central atom Cl: more O → stronger, so HClO < HClO₂ < HClO₄.',
              'HBrO vs HClO: same number of O (one), Cl is more electronegative than Br → HBrO < HClO.',
              'Combine: HBrO < HClO < HClO₂ < HClO₄.'
            ]}
            answer="HBrO < HClO < HClO₂ < HClO₄"
          />
          <Callout kind="info" title="Same idea for hydrated metal ions">
            [Fe(H₂O)₆]³⁺ is a far stronger acid than [Fe(H₂O)₆]²⁺: the higher positive charge pulls harder on the O–H electrons of the bound water and
            better stabilizes the OH⁻ left behind when H⁺ leaves (bank short answer). Higher charge and smaller size → more acidic.
          </Callout>
          <ExamTip>
            The bank asks which chlorine-containing acid is weakest (HClO) and to explain why Fe(H₂O)₆³⁺ is a stronger acid than Fe(H₂O)₆²⁺. The
            concept review's "acid strength and structure" list (H–X polarity, electronegativity, number of O's, electronegativity of Y) is a
            natural short-answer or essay prompt on the final.
          </ExamTip>
          <Mnemonic title="Oxoacids: more O's, more screaming" means="For oxoacids H–O–Y, acid strength increases with the number of O atoms on Y (HClO < HClO₂ < HClO₃ < HClO₄) and, at equal O count, with the electronegativity of Y (HOI < HOBr < HOCl).">
            More O's, more O-rgasms: HClO₄ with four O's screams the loudest — strongest acid. HClO with just one O is clearly faking it — weakest.
            If two acids have the same number of O's, the greedier (more electronegative) central atom wins: HOCl beats HOBr beats HOI.
          </Mnemonic>
          <Mnemonic title="Hydrohalic acids: HF ≪ HCl < HBr < HI" means="Down a group the H–X bond gets longer and weaker, so acid strength increases (bond strength beats electronegativity); HF is weak.">
            Fluorine is the tiny, clingy ex who will not let go of the H no matter what — so HF is weak. Iodine is huge with a loose grip and hands its
            H over to anybody who asks — HI is the strongest of the four.
          </Mnemonic>
        </>
      )
    },
    // ---------------------------------------------------------------- 10
    {
      id: 'lewis',
      title: 'Lewis acids and bases, complex ions, and acidic metal ions',
      subtitle: 'Electron-pair acceptors and donors; ligands; why Al³⁺ and Fe³⁺ solutions are acidic',
      images: [
        {
          src: 'ch16_acids_bases/16j_complex_ion_cu_nh3_slide075.png',
          alt: 'Cu2+ (light blue) + 4 NH3 gives deep blue [Cu(NH3)4]2+; ball-and-stick model with a copper–ammonia coordinate covalent bond circled',
          caption: 'Lecture slide 75 — metal ion (Lewis acid) + ligands (Lewis bases) = complex ion.'
        },
        {
          src: 'ch16_acids_bases/16j_hydrated_al_hydrolysis_slide076.png',
          alt: 'Al3+ attracting the oxygen of a bound water, weakening its O–H bond so another water removes H+; [Al(H2O)6]3+ + H2O → [Al(H2O)5(OH)]2+ + H3O+',
          caption: 'Lecture slide 76 — the metal–water interaction weakens O–H, so hydrated Al³⁺, Fe³⁺, Cu²⁺, Pb²⁺ solutions are acidic.'
        }
      ],
      content: (
        <>
          <p>
            Brønsted–Lowry works for proton transfers, but many reactions that "feel" acid–base involve no proton at all. G. N. Lewis generalized the
            idea to electron pairs: a <strong>Lewis acid</strong> is a substance that <strong>accepts</strong> a pair of electrons from another atom to
            form a new bond; a <strong>Lewis base</strong> <strong>donates</strong> a pair of electrons. The product is an <strong>acid–base
            adduct</strong>, and the new bond — both electrons supplied by the base — is a <strong>coordinate covalent bond</strong>.
          </p>
          <Eq>A  +  :B  →  B→A        (Lewis acid + Lewis base → adduct)</Eq>
          <Table
            headers={['Lewis acids (have an empty orbital)', 'Lewis bases (have a lone pair)']}
            rows={[
              ['H⁺ (accepts a pair from H₂O → H₃O⁺, or from NH₃ → NH₄⁺)', 'H₂O, NH₃ and amines, H₂S'],
              ['Metal cations: Al³⁺, Fe³⁺, Cu²⁺, Co²⁺, Be²⁺, Mg²⁺ (open valence/d orbitals)', 'Anions: OH⁻, F⁻, Cl⁻, CN⁻'],
              ['Electron-poor molecules: BF₃, AlCl₃', 'CO and O₂ (bind to Fe in hemoglobin)'],
              ['CO₂ (its C is δ+; OH⁻ attacks it → HCO₃⁻)', 'Any ligand in a complex ion']
            ]}
          />
          <p>
            The Lewis picture contains the Brønsted one: a Brønsted base must use a lone pair to grab H⁺, so <strong>every Brønsted–Lowry base is a
            Lewis base</strong>; and the H⁺ that every Brønsted acid delivers is itself a Lewis acid. Lewis adds acids that contain no H at all —
            the concept review's example is Al³⁺, "which accepts electrons but doesn't donate them" (protons).
          </p>
          <Callout kind="danger" title="Typo on slide 72">
            Slide 72 says "Water with its lone pairs is a Lewis <em>acid</em> donor." In H⁺ + H₂O → H₃O⁺, H⁺ is the Lewis acid (acceptor) and
            <strong> water is the Lewis BASE</strong> (it donates the lone pair) — the slide's own picture labels water "BASE".
          </Callout>
          <h4 className="font-semibold text-slate-900">Complex ions and ligands</h4>
          <p>
            Metal cations are good Lewis acids because they have empty valence (often d) orbitals. When Lewis bases surround a metal ion, the result is
            a <strong>complex ion</strong>; the bound Lewis bases are called <strong>ligands</strong>. Light-blue Cu²⁺(aq) reacts with ammonia to form
            the deep-blue tetraamminecopper(II) ion, with four N→Cu coordinate bonds. Even "plain" metal ions in water are complexes:
            [M(H₂O)₆]ⁿ⁺ (octahedral) or [Be(H₂O)₄]²⁺ (tetrahedral). Some ligands grip with several atoms at once (chelating ligands): in chlorophyll,
            Mg²⁺ sits in a ring that bonds through four N atoms, and in heme, Fe²⁺ is held the same way while O₂ or CO bind as additional Lewis bases
            (CO binds more tightly — the basis of CO poisoning).
          </p>
          <Eq>Cu²⁺(aq) + 4 :NH₃(aq) → [Cu(NH₃)₄]²⁺(aq)     (Lewis acid + 4 Lewis bases → complex ion)</Eq>
          <h4 className="font-semibold text-slate-900">Why hydrated metal ions are acidic</h4>
          <p>
            In [Al(H₂O)₆]³⁺ the small, highly charged Al³⁺ pulls electron density from each bound water's oxygen. That weakens the O–H bonds, so a
            neighboring water molecule can pull off an H⁺ (slide 76). The complex is a Brønsted acid, and its conjugate base is the hydroxo complex:
          </p>
          <Eq>[Al(H₂O)₆]³⁺(aq) + H₂O(ℓ) ⇌ [Al(H₂O)₅(OH)]²⁺(aq) + H₃O⁺(aq)      Ka = 7.9 × 10⁻⁶</Eq>
          <Worked
            title="Worked example — pH of 0.10 M Al(NO₃)₃"
            steps={[
              'NO₃⁻ is neutral; [Al(H₂O)₆]³⁺ is a weak acid with Ka = 7.9 × 10⁻⁶ (Kotz table, slide 26)',
              'ICE: 0.10 − x, x, x;  100 × Ka = 7.9 × 10⁻⁴ ≤ 0.10 ✓ → x² = 7.9 × 10⁻⁶ × 0.10 = 7.9 × 10⁻⁷',
              'x = [H₃O⁺] = 8.9 × 10⁻⁴ M (0.9 % — approximation fine)',
              'pH = −log(8.9 × 10⁻⁴) = 3.05 — about as acidic as dilute vinegar'
            ]}
            answer="pH = 3.05"
          />
          <Callout kind="warn" title="Two different Ka values for [Al(H₂O)₆]³⁺ in the slides">
            Slide 38 prints Ka = 7.9 × 10⁻⁴, but the ionization-constant table on slide 26 (and the textbook) gives 7.9 × 10⁻⁶. Use the table value
            unless a question gives you its own number.
          </Callout>
          <p>
            <strong>Amphoteric hydroxides.</strong> Al(OH)₃ is insoluble in water but dissolves in both strong base and strong acid: with OH⁻ it acts
            as a Lewis acid (Al(OH)₃ + OH⁻ → Al(OH)₄⁻); with H₃O⁺ its OH groups act as bases (Al(OH)₃ + 3 H₃O⁺ → Al³⁺ + 6 H₂O). Substances that can
            act either way are called <strong>amphoteric</strong>.
          </p>
          <ExamTip>
            Exam 2 asked: a ligand acts as a ___ (Q27 — Lewis base); what the chlorophyll complex contains (Q28 — a central metal ion bound to four
            ligands/donor atoms); "Lewis bases donate ___" and pick one (Q29 — a pair of electrons; H₂S). The bank asks for the word "amphoteric"
            from the Al(OH)₃ equations and the conjugate base of [Fe(H₂O)₆]³⁺. The concept review defines Lewis acid/base and notes that all
            Brønsted–Lowry acids are Lewis acids plus metal ions such as Al³⁺.
          </ExamTip>
          <Mnemonic title="Lewis acid vs Lewis base" means="Lewis base = electron-pair DONOR (lone pair: NH₃, H₂O, OH⁻, every ligand). Lewis acid = electron-pair ACCEPTOR (empty orbital: H⁺, Al³⁺, Cu²⁺, BF₃). Both electrons of the new coordinate covalent bond come from the base.">
            The Lewis BASE is the one packing a loaded lone pair and putting it in; the Lewis ACID is the empty hole (vacant orbital) that takes it.
            The base brings both balls — the acid just Accepts. Ligands are always the ones doing the giving, so ligands are always Lewis bases and
            the metal in the middle is always the Lewis acid.
          </Mnemonic>
          <Mnemonic title="Grabby metal ions make acid" means="Hydrated metal ions with 2+/3+ charge (Al³⁺, Fe³⁺, Cu²⁺, Pb²⁺) are Brønsted acids; higher charge (and smaller size) → stronger acid.">
            Al³⁺ and Fe³⁺ are grabby 3+ dates: they yank so hard on their water's electrons that one of its H's pops right off as H₃O⁺. The bigger the
            charge, the grabbier the hands — Fe³⁺ out-gropes Fe²⁺ by a factor of about twenty million.
          </Mnemonic>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Arrhenius acid', def: 'Increases [H⁺] (H₃O⁺) when dissolved in water. Example: HCl → H⁺ + Cl⁻.' },
      { term: 'Arrhenius base', def: 'Increases [OH⁻] when dissolved in water; classically a hydroxide such as NaOH, RbOH.' },
      { term: 'Brønsted–Lowry acid', def: 'Proton (H⁺) donor.', tag: 'core', tagColor: 'sky' },
      { term: 'Brønsted–Lowry base', def: 'Proton (H⁺) acceptor (uses a lone pair). Example: NH₃.', tag: 'core', tagColor: 'sky' },
      { term: 'Lewis acid', def: 'Electron-pair acceptor (empty orbital): H⁺, Al³⁺, Cu²⁺, BF₃, CO₂.', tag: 'core', tagColor: 'sky' },
      { term: 'Lewis base', def: 'Electron-pair donor (lone pair): NH₃, H₂O, OH⁻, every ligand.', tag: 'core', tagColor: 'sky' },
      { term: 'Hydronium ion', def: 'H₃O⁺ — a proton bonded to water; same species as H⁺(aq).' },
      { term: 'Conjugate acid–base pair', def: 'Two species that differ by exactly one H⁺ (e.g., NH₄⁺/NH₃, HCO₃⁻/CO₃²⁻).', tag: 'exam', tagColor: 'red' },
      { term: 'Amphiprotic', def: 'Can donate or accept a proton: H₂O, HCO₃⁻, HS⁻, HSO₃⁻, H₂PO₄⁻, HPO₄²⁻.' },
      { term: 'Amphoteric', def: 'Can behave as an acid or a base depending on the environment (H₂O, Al(OH)₃).', tag: 'exam', tagColor: 'red' },
      { term: 'Autoionization of water', def: 'H₂O + H₂O ⇌ H₃O⁺ + OH⁻; ~2 molecules in 10⁹ ionized at 25 °C.' },
      { term: 'Kw', def: 'Water ionization constant, [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C (temperature dependent).' },
      { term: 'pH / pOH', def: 'pH = −log[H₃O⁺]; pOH = −log[OH⁻]; pH + pOH = 14.00. pH < 7 acidic, > 7 basic.' },
      { term: 'Strong acid / strong base', def: '~100 % ionized in water (K ≫ 1): HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄; Group 1 and heavy Group 2 hydroxides.', tag: 'memorize', tagColor: 'amber' },
      { term: 'Weak acid / weak base', def: 'Only partly ionized; equilibrium lies left (K ≪ 1): HF, CH₃CO₂H, HCN; NH₃, amines, F⁻.' },
      { term: 'Ka / Kb', def: 'Acid / base ionization constants: Ka = [H₃O⁺][A⁻]/[HA], Kb = [BH⁺][OH⁻]/[B]. Bigger = stronger.' },
      { term: 'pKa / pKb', def: '−log Ka / −log Kb. Lower pKa = stronger acid. pKa + pKb = 14.00 for a conjugate pair.' },
      { term: 'Percent ionization', def: '(x / [HA]₀) × 100 %; rises on dilution.' },
      { term: 'Monoprotic / polyprotic', def: 'Donates one H⁺ (HF, CH₃CO₂H) vs two or more, one at a time (H₂SO₄, H₃PO₄, H₂CO₃, H₂S).' },
      { term: 'Hydrolysis', def: 'Reaction of an ion with water that produces H₃O⁺ or OH⁻ (F⁻ + H₂O ⇌ HF + OH⁻).' },
      { term: 'Neutralization', def: 'Acid + base → salt + water; strong/strong net ionic: H₃O⁺ + OH⁻ → 2 H₂O.' },
      { term: 'Spectator ion', def: 'Ion unchanged on both sides of an ionic equation (K⁺ and Cl⁻ in HCl + KOH).' },
      { term: 'Strong electrolyte', def: 'Dissociates completely into ions (strong acids, strong bases like KOH, soluble salts).' },
      { term: 'Adduct / coordinate covalent bond', def: 'Product of a Lewis acid + Lewis base; the bond’s two electrons both come from the base.' },
      { term: 'Complex ion / ligand', def: 'Central metal ion (Lewis acid) bonded to ligands (Lewis bases), e.g. [Cu(NH₃)₄]²⁺.' }
    ],
    laws: [
      { name: 'Water ionization constant', desc: 'Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C' },
      { name: 'pH and its inverse', desc: 'pH = −log[H₃O⁺];  [H₃O⁺] = 10⁻ᵖᴴ' },
      { name: 'pOH and its inverse', desc: 'pOH = −log[OH⁻];  [OH⁻] = 10⁻ᵖᴼᴴ' },
      { name: 'pKw', desc: 'pKw = pH + pOH = 14 (25 °C)' },
      { name: 'Acid ionization constant', desc: 'HA + H₂O ⇌ H₃O⁺ + A⁻;  Ka = [H₃O⁺][A⁻] / [HA]' },
      { name: 'Base ionization constant', desc: 'B + H₂O ⇌ BH⁺ + OH⁻;  Kb = [BH⁺][OH⁻] / [B]' },
      { name: 'pKa and pKb', desc: 'pKa = −log Ka;  pKb = −log Kb (lower pKa = stronger acid)' },
      { name: 'Conjugate pair relationship', desc: 'Kw = Ka × Kb;  pKa + pKb = 14.00' },
      { name: 'Percent ionization', desc: '% ionization = [H₃O⁺]eq / [HA]₀ × 100 %' },
      { name: 'Approximation rule', desc: '[HA]₀ − x ≈ [HA]₀ when [HA]₀ ≥ 100 × Ka (check x ≤ 5 % of [HA]₀); else use the quadratic' },
      { name: 'Quadratic formula', desc: 'x = (−b ± √(b² − 4ac)) / 2a; for a weak acid: x² + Ka·x − Ka·C₀ = 0' },
      { name: 'Direction of acid–base reactions', desc: 'Proton transfer favors the weaker acid and weaker base; K = Ka(acid on left) / Ka(acid on right)' },
      { name: 'Polyprotic acids', desc: 'Ka₁ > Ka₂ > Ka₃ (each ~10⁴–10⁶ smaller); pH from step 1; [A²⁻] ≈ Ka₂' },
      { name: 'Acid strength and structure', desc: 'Stronger with: more polar H–X bond, more electronegative atom (across a period), weaker H–X bond (down a group), more O atoms on Y, more electronegative Y in H–O–Y, electron-withdrawing substituents' }
    ],
    methods: [
      { name: 'pH of a strong acid or strong base', expand: '[H₃O⁺] = C₀ or [OH⁻] = n·C₀', desc: '1) Confirm it is on the strong list. 2) Strong acid: [H₃O⁺] = concentration. Strong base: [OH⁻] = concentration × number of OH (Ba(OH)₂ → ×2). 3) pH = −log[H₃O⁺], or pOH = −log[OH⁻] then pH = 14.00 − pOH.' },
      { name: 'Converting pH, pOH, [H₃O⁺], [OH⁻]', expand: 'the conversion square', desc: 'pH ↔ [H₃O⁺] by −log / 10⁻ᵖᴴ; pOH ↔ [OH⁻] the same; pH + pOH = 14.00; [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴. Finish by asking "acidic or basic — does it make sense?"' },
      { name: 'pH of a weak acid', expand: 'ICE → Ka → x → pH', desc: '1) Write HA + H₂O ⇌ H₃O⁺ + A⁻. 2) ICE: C₀ − x, x, x. 3) If C₀ ≥ 100 Ka, x = √(Ka·C₀); otherwise solve x² + Ka·x − Ka·C₀ = 0. 4) Check x ≤ 5 % of C₀. 5) pH = −log x; % ionization = x/C₀ × 100.' },
      { name: 'pH of a weak base (incl. anions like F⁻, CH₃CO₂⁻)', expand: 'x = [OH⁻] → pOH → pH', desc: '1) Get Kb (Kb = Kw/Ka of the conjugate acid if needed). 2) ICE with B + H₂O ⇌ BH⁺ + OH⁻. 3) x = √(Kb·C₀) if allowed. 4) pOH = −log x. 5) pH = 14.00 − pOH (do not stop at pOH!).' },
      { name: 'Ka (or Kb) from a measured pH', expand: 'pH → x → Ka', desc: '1) x = [H₃O⁺] = 10⁻ᵖᴴ (for a base, x = [OH⁻] = 10⁻ᵖᴼᴴ). 2) Equilibrium: [A⁻] = x, [HA] = C₀ − x. 3) Ka = x² / (C₀ − x) — no approximation needed since x is known.' },
      { name: 'Predicting salt pH', expand: 'split → classify each ion → combine', desc: '1) Split into cation + anion. 2) Anion of strong acid or cation of strong base → neutral; anion of weak acid → basic; NH₄⁺ or small 2+/3+ metal ion → acidic; amphiprotic anion → compare its Ka and Kb. 3) If one ion is acidic and the other basic, compare Ka(cation) with Kb(anion).' },
      { name: 'pH after mixing an acid and a base', expand: 'moles → react → new concentration → equilibrium', desc: '1) Moles of each (M × L). 2) React completely (strong reagent used up). 3) Divide what is left by the TOTAL volume. 4) Excess strong acid/base sets the pH directly; otherwise find the pH of the salt (weak acid/base ICE with Kb or Ka).' },
      { name: 'Direction of a proton-transfer reaction', expand: 'compare the two acids', desc: '1) Identify the acid on each side. 2) The side with the weaker acid (smaller Ka) is favored. 3) K = Ka(left acid) / Ka(right acid); K > 1 → products favored.' },
      { name: 'Polyprotic acid', expand: 'treat as monoprotic with Ka₁', desc: '1) Use Ka₁ only to get [H₃O⁺] and pH (quadratic if C₀ < 100 Ka₁). 2) [HA⁻] ≈ [H₃O⁺] from step 1. 3) [A²⁻] ≈ Ka₂.' },
      { name: 'Ranking acid strength from structure', expand: 'H–X, H–O–Y, R–CO₂H', desc: 'Binary: down a group bond strength rules (HF ≪ HI); across a period electronegativity rules. Oxoacids: count O’s first, then compare electronegativity of Y. Carboxylic acids: more electronegative substituents (Cl) → stronger. Metal ions: higher charge → stronger.' }
    ],
    mnemonics: [
      { name: 'The six strong acids', mnemonic: '“So I Brought No Clean CLOthes-4 the orgy” — and HF is the letdown that eats glass but still can’t finish.', means: 'H₂SO₄, HI, HBr, HNO₃, HCl, HClO₄ are strong (~100 % ionized); HF and every other acid are weak.' },
      { name: 'The strong bases', mnemonic: '“Lick Naked Knees, Rub Cheeks, Caress, Spank Real hard, Bang” — with your OH-face on.', means: 'LiOH, NaOH, KOH, RbOH, CsOH, Ca(OH)₂, Sr(OH)₂, Ba(OH)₂ are the strong bases; NH₃ is weak.' },
      { name: 'Three nested definitions', mnemonic: 'Arrhenius is vanilla missionary, Brønsted–Lowry is kinky, Lewis is the full swingers’ party — every vanilla act is kinky and welcome at the party, not the reverse.', means: 'Arrhenius ⊂ Brønsted–Lowry ⊂ Lewis; Al³⁺, BF₃, CO₂ are Lewis acids only.' },
      { name: 'Conjugate pairs', mnemonic: 'A conjugate couple differs by exactly one prick — er, proton. Differ by two H’s or an OH? That’s a threesome, not a couple.', means: 'Conjugate acid and base differ by exactly one H⁺ and one unit of charge.' },
      { name: 'Amphiprotic switches', mnemonic: 'HCO₃⁻, HS⁻, HSO₃⁻, H₂PO₄⁻ and H₂O are switches — top or bottom depending on who they’re in bed with.', means: 'Amphiprotic species can donate or accept a proton.' },
      { name: 'Lewis acid vs base', mnemonic: 'The Lewis base packs the loaded lone pair and puts it in; the Lewis acid is the empty hole that Accepts it. Ligands always give, so ligands are Lewis bases.', means: 'Lewis base = electron-pair donor (ligands, NH₃, H₂O, OH⁻); Lewis acid = electron-pair acceptor (H⁺, metal ions, BF₃).' },
      { name: 'pH + pOH = 14', mnemonic: 'pH and pOH share exactly 14 inches — whatever one has, the other makes up the rest. Low pH burns like a bad hookup; high pH is slippery lube territory.', means: 'pH + pOH = 14.00 at 25 °C; pH < 7 acidic, > 7 basic.' },
      { name: 'Each pH unit is 10×', mnemonic: 'pH 2 vs pH 6 = 10,000× more H₃O⁺: the difference between a polite fart and sharting in a job interview.', means: 'n pH units apart = 10ⁿ-fold difference in [H₃O⁺].' },
      { name: 'Ka × Kb = Kw', mnemonic: 'Stud acid, dud base: if the acid has a huge Ka, its conjugate base can’t get it up (HCl’s kid Cl⁻).', means: 'Ka × Kb = 1.0 × 10⁻¹⁴; pKa + pKb = 14; stronger acid → weaker conjugate base.' },
      { name: 'Direction of reaction', mnemonic: 'Protons flow downhill — the equilibrium always ends up on the side with the weaker, limper pair.', means: 'Acid–base equilibria favor the weaker acid and weaker base.' },
      { name: 'Dropping the −x', mnemonic: 'If C₀ ≥ 100 × Ka, x is so tiny it doesn’t matter — just like your ex said about yours. Over 5 %? Quadratic.', means: '[HA]₀ − x ≈ [HA]₀ when [HA]₀ ≥ 100 Ka (x ≤ 5 %); otherwise solve the quadratic.' },
      { name: 'Salt pH', mnemonic: 'The strong parent wins custody; ions from strong parents (Cl⁻, NO₃⁻, Na⁺, K⁺…) are limp dicks that can’t do anything to water.', means: 'SA + WB salt → acidic; WA + SB salt → basic; SA + SB → neutral; WA + WB → compare Ka vs Kb.' },
      { name: 'Oxoacid strength', mnemonic: 'More O’s, more O-rgasms: HClO₄ screams loudest, HClO is faking it. Same O count? The greedier central atom wins.', means: 'More O on Y → stronger; same O count → more electronegative Y → stronger (HOCl > HOBr > HOI).' },
      { name: 'Polyprotic striptease', mnemonic: 'First piece comes off easy, every next piece takes 10⁴–10⁶ times more coaxing; the pH show is all about the first piece.', means: 'Ka₁ ≫ Ka₂ ≫ Ka₃; pH from the first ionization; [A²⁻] ≈ Ka₂.' }
    ],
    diagrams: [
      { title: 'pH ↔ pOH ↔ [H₃O⁺] ↔ [OH⁻]', visual: <PhSquare maxWidth={440} />, caption: 'Any corner gives the other three: −log, 10⁻ˣ, Kw and pH + pOH = 14.' },
      { title: 'The pH scale', visual: <PhScale maxWidth={560} />, caption: 'Logarithmic: 1 pH unit = 10× in [H₃O⁺]; blood 7.35–7.45.' },
      { title: 'Acid / conjugate-base strength ladder', visual: <StrengthLadder maxWidth={480} />, caption: 'Stronger acid ↔ weaker conjugate base (Ka × Kb = Kw).' }
    ]
  },
  questions: [
    // ======================= Exam 2 (2025), Chapter 16 part: Q20–Q41 =======================
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q20',
      q: 'Which of the following statements about strong and weak acids is correct?',
      choices: [
        'Strong acids partially ionize in water, while weak acids completely ionize',
        'Strong acids have a larger acid ionization constant (Ka) than weak acids',
        'Weak acids produce more hydronium ions (H₃O⁺) in solution than strong acids at the same concentration',
        'Strong acids create stronger conjugate bases compared to weak acids'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'B is correct: Ka measures how far HA + H₂O ⇌ H₃O⁺ + A⁻ lies to the right. Strong acids ionize essentially completely, so their Ka is huge ("large" in the table); weak acids have Ka ≪ 1 (acetic acid 1.8 × 10⁻⁵).\nA is reversed — strong acids ionize completely, weak acids only partly.\nC is backwards — at the same concentration a strong acid gives MORE H₃O⁺ (0.10 M HCl → 0.10 M H₃O⁺; 0.10 M acetic acid → only 0.0013 M).\nD is backwards — because Ka × Kb = Kw, a strong acid has an extremely WEAK conjugate base (Cl⁻ and NO₃⁻ do nothing to pH).'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q21',
      q: 'Ammonia is a base. Identify the products that are in equilibrium with NH₃ and H₂O.',
      choices: ['NH₂⁻ and H₃O⁺', 'NH₃, H⁺, and OH', 'NH₃ and H₂O', 'NH²⁻, H⁺, and H₂O', 'NH₄⁺ and OH⁻'],
      correct: 4,
      difficulty: 'E',
      explanation:
        'NH₃ is a Brønsted–Lowry base: its lone pair accepts H⁺ from water.\nNH₃(aq) + H₂O(ℓ) ⇌ NH₄⁺(aq) + OH⁻(aq)\nNH₃ gains an H to become its conjugate acid NH₄⁺; water loses an H to become its conjugate base OH⁻.\nA (NH₂⁻ + H₃O⁺) would mean NH₃ acted as an ACID — ammonia is far too weak an acid to do that in water. B and D are not balanced proton transfers ("NH²⁻" is not a real species), and C just repeats the reactants.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q22',
      q: 'Which equation represents a neutralization reaction?',
      choices: [
        'Na₂CO₃ + CaCl₂ → 2 NaCl + CaCO₃',
        'Ni(NO₃)₂ + H₂S → NiS + 2 HNO₃',
        'NaCl + AgNO₃ → AgCl + NaNO₃',
        'H₂SO₄ + Mg(OH)₂ → MgSO₄ + 2 H₂O'
      ],
      correct: 3,
      difficulty: 'E',
      explanation:
        'An acid–base neutralization is acid + base → salt + water. The instructor’s key: "In acid-base neutralization, one of the product must be water." In D the acid H₂SO₄ and the base Mg(OH)₂ give the salt MgSO₄ and 2 H₂O (net: H₃O⁺ + OH⁻ → 2 H₂O).\nA and C are precipitation (double-displacement) reactions making insoluble CaCO₃ and AgCl. B forms the insoluble sulfide NiS — no water is made, so it is not a neutralization even though an acid appears in it.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q23',
      q: 'Which of the following is a BrØnsted-Lowry conjugate acid?',
      choices: ['NH₄⁺', 'CBr₄', 'NH₂⁻', 'PH₃', 'Br₂'],
      correct: 0,
      difficulty: 'E',
      explanation:
        'A conjugate acid is what a base becomes after it ACCEPTS one H⁺. NH₄⁺ is the conjugate acid of the base NH₃ (NH₃ + H⁺ → NH₄⁺), and it can give that H⁺ back (Ka = 5.6 × 10⁻¹⁰).\nNH₂⁻ is the opposite — the conjugate BASE of NH₃ (NH₃ minus H⁺). CBr₄ and Br₂ have no H at all, so they cannot be Brønsted acids. PH₃ is a very weak base, not a conjugate acid.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q24',
      q: 'Which of the following is a strong base?',
      choices: ['Cl⁻', 'NH₃', 'CH₃OH', 'NO₃⁻', 'NaOH'],
      correct: 4,
      difficulty: 'E',
      explanation:
        'NaOH is a Group 1 hydroxide: NaOH → Na⁺ + OH⁻, 100 % dissociated — a strong base.\nNH₃ is the classic WEAK base (Kb = 1.8 × 10⁻⁵; only ~1 % reacts with water). Cl⁻ and NO₃⁻ are conjugate bases of strong acids, so they are so weak they have no effect on pH. CH₃OH (methanol) is a neutral molecule — its OH is covalently bonded to carbon and is never released as OH⁻.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q25',
      q: 'Which of the following is an Arrhenius base?',
      choices: ['CH₃CO₂H', 'RbOH', 'NH₃', 'RbF'],
      correct: 1,
      difficulty: 'M',
      explanation:
        'B, RbOH, is the best answer. It is a Group 1 hydroxide that releases its own OH⁻: RbOH(aq) → Rb⁺(aq) + OH⁻(aq) (complete dissociation, so a single arrow is more accurate than the ⇌ written on the key). The instructor’s note: an Arrhenius base is a "substance that increases OH⁻ ions when dissolved in water."\nWhy not NH₃ (C)? Read literally, that definition fits NH₃ too, because NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ does raise [OH⁻]. But NH₃ contains no OH; it makes OH⁻ by pulling an H⁺ off water, which is the Brønsted–Lowry (proton-acceptor) mechanism. It is also WEAK — only about 1 % of NH₃ molecules react (Kb = 1.8 × 10⁻⁵) — whereas RbOH dissociates 100 %. So the unambiguous Arrhenius base is the hydroxide RbOH; NH₃ is best described as a weak Brønsted–Lowry base.\nCH₃CO₂H is an acid. RbF is a salt; F⁻ is only a very weak base (Kb = 1.4 × 10⁻¹¹).'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q26',
      q: 'Which one of the following is a weak acid?',
      choices: ['HNO₃', 'HI', 'HBr', 'HF', 'HClO₄'],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Memorize the strong acids: HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ (the instructor’s key: "Strong acid: HCl, HI, HBr, HNO₃, HClO₄"). Every other acid is weak.\nHF is the famous weak hydrohalic acid (Ka = 7.2 × 10⁻⁴): its H–F bond is very strong (565 kJ/mol) and hard to break. HNO₃, HI, HBr and HClO₄ are all strong (~100 % ionized).'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q27',
      q: 'A ligand is a molecule or ion that acts as a',
      choices: ['Lewis acid', 'Brønsted-Lowry base', 'Arrhenius base', 'Lewis base', 'Conjugate acid'],
      correct: 3,
      difficulty: 'E',
      explanation:
        'A ligand (H₂O, NH₃, Cl⁻, CN⁻, CO…) bonds to a metal ion by DONATING a lone pair into an empty metal orbital, forming a coordinate covalent bond — the definition of a Lewis base. The metal ion is the Lewis acid: Cu²⁺ + 4 :NH₃ → [Cu(NH₃)₄]²⁺.\nA is the metal’s role, not the ligand’s. B and C describe proton/hydroxide behavior, which is not what happens in complex formation (CO, for example, is a ligand but neither a Brønsted nor an Arrhenius base). E is unrelated.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q28',
      q: 'A complex ion (in the structure below) contains\n[On the exam the figure was the structural formula of chlorophyll: a Mg atom at the center of a porphyrin-type ring, bonded to four ring nitrogen atoms. A simplified sketch is shown.]',
      visual: <ChlorophyllCore />,
      choices: [
        'a central nonmetal ion bound to one or more ligands',
        'an anion bound to water',
        'water bound to one or more ligands',
        'a central metal ion bound to four ligands',
        'ammonia bound to water'
      ],
      correct: 3,
      difficulty: 'M',
      explanation:
        'A complex ion = a central METAL ion (the Lewis acid) surrounded by ligands (Lewis bases) that each donate an electron pair. In chlorophyll the center is Mg²⁺ and it is bonded to four nitrogen atoms, so D is the intended answer.\nWording note: those four N atoms all belong to ONE big ring — a single tetradentate ("chelating") ligand — so strictly Mg²⁺ is bound to four donor ATOMS rather than four separate ligands. The exam uses "four ligands" loosely to mean four metal–ligand bonds. Heme in hemoglobin holds Fe²⁺ the same way (slide 81).\nA is wrong because Mg is a metal, not a nonmetal. B, C and E have no metal at the center at all.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q29',
      q: 'Fill in the blanks and make a choice. Lewis bases donate ________. Which of the following is a Lewis base?',
      choices: ['Pair of water. AlCl₃', 'Pair of electrons. H₂S', 'Pair of protons. SiBr₄', 'Pair of neutrons. C₆H₁₄', 'None of these is a Lewis base'],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Lewis bases donate a PAIR OF ELECTRONS (a lone pair). H₂S has two lone pairs on S, so it can donate one — it is a Lewis base (and also a weak Brønsted acid).\nAlCl₃ is the opposite: Al has only 6 valence electrons and an empty orbital, so it ACCEPTS a pair — a Lewis acid. SiBr₄ also behaves as an acceptor (Si can expand its octet), and hexane (C₆H₁₄) has no lone pairs. Lewis bases never donate protons or neutrons, so A, C and D fail on the first blank too.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q30',
      q: 'Which compound below can make a strong electrolyte solution when dissolved in water?',
      choices: ['Cl₂', 'CH₃CH₂OH', 'KOH', 'C₁₂H₂₂O₁₁ (sucrose)'],
      correct: 2,
      difficulty: 'E',
      explanation:
        'A strong electrolyte dissociates completely into ions, so the solution conducts electricity well. KOH is a strong base: KOH → K⁺ + OH⁻, 100 %.\nEthanol and sucrose dissolve as intact molecules (nonelectrolytes) — their –OH groups are covalently bonded and are not released as OH⁻. Cl₂ is a nonpolar molecular element; it is only slightly soluble and reacts only slightly with water, so it gives essentially no ions.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q31',
      q: 'A solution in which [H⁺] = 10⁻⁸ M has a pH of ____ and is _____.',
      choices: ['8, acidic', '6, basic', '-6, basic', '-8, neutral', '8, basic'],
      correct: 4,
      difficulty: 'E',
      explanation:
        'pH = −log[H⁺] = −log(10⁻⁸) = 8.\n8 > 7, so the solution is basic (equivalently [H⁺] = 10⁻⁸ M < 10⁻⁷ M, so [OH⁻] = 10⁻⁶ M > [H⁺]).\nA has the right number but the wrong label; B and C mishandle the minus sign in the definition; D is wrong in both value and label.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q32',
      q: 'Identify the pH of normal blood.',
      choices: ['8.95 - 9.01', '8.1', '7.35 - 7.45', '7.7', '7.8'],
      correct: 2,
      difficulty: 'E',
      explanation:
        'Normal blood is held at pH 7.35–7.45 — very slightly basic — mainly by the H₂CO₃/HCO₃⁻ buffer system. Below 7.35 is acidosis and above 7.45 alkalosis; every other choice lies outside the healthy range.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q33',
      q: 'Stomach acid has a pH of 2. Yogurt has a pH of 6. Stomach acid is:',
      choices: ['10,000 times stronger than yogurt', '3 times stronger than yogurt', '100 times stronger than yogurt', '4 times stronger than yogurt'],
      correct: 0,
      difficulty: 'E',
      explanation:
        'pH is a base-10 logarithm, so each pH unit is a factor of 10 in [H₃O⁺].\npH 2 → [H₃O⁺] = 10⁻² M\npH 6 → [H₃O⁺] = 10⁻⁶ M\nRatio = 10⁻² / 10⁻⁶ = 10⁴ = 10,000\nWording note: "stronger" here really means "more acidic" — 10,000 times higher [H₃O⁺]. Strictly, acid STRENGTH is a property of the acid itself (its Ka), not of a solution’s pH. B and D treat the scale as linear (6 ÷ 2 = 3, 6 − 2 = 4); C uses only two powers of ten.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q34',
      q: 'The pH of a solution is 4.80. What is the concentration of hydroxide ions in this solution?',
      choices: ['4.2 × 10⁻⁹ M', '1.6 × 10⁻⁵ M', '3.6 × 10⁻¹² M', '6.3 × 10⁻¹⁰ M', '2.0 × 10⁻⁸ M'],
      correct: 3,
      difficulty: 'M',
      explanation:
        'Method 1 (the key’s): pOH = 14.00 − pH = 14.00 − 4.80 = 9.20\n[OH⁻] = 10⁻⁹·²⁰ = 6.3 × 10⁻¹⁰ M\nMethod 2: [H₃O⁺] = 10⁻⁴·⁸⁰ = 1.58 × 10⁻⁵ M\n[OH⁻] = Kw / [H₃O⁺] = 1.0 × 10⁻¹⁴ / 1.58 × 10⁻⁵ = 6.3 × 10⁻¹⁰ M\nTrap: B (1.6 × 10⁻⁵ M) is [H₃O⁺], not [OH⁻]. An acidic solution must have [OH⁻] below 10⁻⁷ M.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q35',
      q: 'The pH of a solution of NaOH is 11.30. What is the [H⁺] for this solution?\n(Corrected stem — the printed exam says "pOH … 11.30"; see the explanation.)',
      choices: ['2.0 × 10⁻³', '2.5 × 10⁻³', '5.0 × 10⁻¹²', '4.0 × 10⁻¹²', '6.2 × 10⁻⁸'],
      correct: 2,
      difficulty: 'M',
      explanation:
        'With pH = 11.30:\n[H⁺] = 10⁻ᵖᴴ = 10⁻¹¹·³⁰ = 5.0 × 10⁻¹² M (choice C)\nCheck: pOH = 14.00 − 11.30 = 2.70, so [OH⁻] = 10⁻²·⁷⁰ = 2.0 × 10⁻³ M — a sensible NaOH concentration — and (5.0 × 10⁻¹²)(2.0 × 10⁻³) = 1.0 × 10⁻¹⁴ = Kw ✓\nWhy the stem was changed: the exam as printed says "The pOH of a solution of NaOH is 11.30." That is chemically impossible — pOH 11.30 means pH = 14.00 − 11.30 = 2.70, an ACIDIC solution, and a NaOH solution must be basic (pOH < 7). (The original key says A, 2.0 × 10⁻³, which is what you get by following the printed numbers literally: pH = 2.70 → [H⁺] = 10⁻²·⁷⁰ = 2.0 × 10⁻³ M. The arithmetic is fine, but it describes an acid, not NaOH.) If this exact printed version appears on the final, the instructor’s key expects A — know both routes.\nTrap: in the corrected problem, A (2.0 × 10⁻³) is [OH⁻], not [H⁺].'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q36',
      q: 'What is the approximate pH of a solution labeled 6 × 10⁻⁵ M HBr?',
      choices: ['8.2', '4.5', '5.8', '9.8', '4.2'],
      correct: 4,
      difficulty: 'E',
      explanation:
        'HBr is a strong acid (on the memorize list), so it ionizes 100 %: [H₃O⁺] = 6 × 10⁻⁵ M.\npH = −log(6 × 10⁻⁵) = 4.22 ≈ 4.2\nA and D are basic values — impossible for an acid. B (4.5) and C (5.8) do not equal −log(6 × 10⁻⁵); 4.5 would need [H₃O⁺] = 3 × 10⁻⁵ M. Water’s own 10⁻⁷ M H₃O⁺ is negligible next to 6 × 10⁻⁵ M.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q37',
      q: 'pH= 7',
      choices: ['[H₃O⁺] = 10⁻⁷', '[H₃O⁺] = 10⁻⁹', '[H₃O⁺] = 10⁻⁶', '[H₃O⁺] = 10⁻¹⁰', '[H₃O⁺] = 10⁺⁷'],
      correct: 0,
      difficulty: 'E',
      explanation:
        '[H₃O⁺] = 10⁻ᵖᴴ = 10⁻⁷ M — neutral water at 25 °C, where [H₃O⁺] = [OH⁻] = 1.0 × 10⁻⁷ M.\nE forgets the negative sign (10⁺⁷ M is absurd); B, C and D correspond to pH 9, 6 and 10.'
    },
    {
      type: 'short',
      source: 'Exam 2 (2025) · Q38',
      q: 'What is the difference between strong and weak acid?',
      answer:
        'A strong acid ionizes (dissociates) completely in water into H⁺ (H₃O⁺) and an anion: essentially no HA molecules remain, Ka is very large, and [H₃O⁺] equals the acid concentration (e.g., 0.10 M HCl → 0.10 M H₃O⁺).\nA weak acid ionizes only to a small extent: it sets up an equilibrium HA + H₂O ⇌ H₃O⁺ + A⁻ that lies on the reactant side (Ka ≪ 1), so most of the acid stays as HA and [H₃O⁺] is much smaller than the acid concentration (0.10 M acetic acid → only 0.0013 M H₃O⁺, 1.3 % ionized).',
      keyPoints: [
        'Strong acid: ~100 % ionized (single arrow)',
        'Weak acid: only partially ionized; equilibrium (⇌) lies to the left',
        'Strong: Ka very large; weak: Ka ≪ 1',
        'Example comparison such as 0.10 M HCl vs 0.10 M acetic acid'
      ],
      difficulty: 'E',
      explanation:
        'Instructor’s key: "A strong acid ionizes/dissociates completely into H⁺ and an anion, whereas a weak acid only ionizes/dissociates to a small extent to form H⁺ and an anion." Do not confuse strength (fraction ionized) with concentration (how much is dissolved).'
    },
    {
      type: 'short',
      source: 'Exam 2 (2025) · Q39',
      q: 'What does the term amphoteric mean?',
      answer:
        'A substance is amphoteric if it can behave either as an acid or as a base, depending on its environment (what it reacts with). Water is the classic example: it accepts H⁺ from HCl (acting as a base) but donates H⁺ to NH₃ (acting as an acid). HCO₃⁻ and Al(OH)₃ (which dissolves in both strong acid and strong base) are other examples.',
      keyPoints: ['Can act as an acid OR a base', 'Behavior depends on the environment / reaction partner', 'Example: H₂O, HCO₃⁻ or Al(OH)₃'],
      difficulty: 'E',
      explanation:
        'Instructor’s key: "A substance is amphoteric if it can behave as an acid or a base, depending on the environment." "Amphiprotic" is the narrower Brønsted word (can donate OR accept a proton); "amphoteric" is the general term and also covers Lewis behavior such as Al(OH)₃ + OH⁻ → Al(OH)₄⁻.'
    },
    {
      type: 'math',
      source: 'Exam 2 (2025) · Q40 (extra credit)',
      q: 'Hydrofluoric acid has a pKa value of 3.14. What is the value of pKb for fluoride ion?',
      correct: 10.86,
      unit: 'pKb (no units)',
      tolerance: 0.003,
      difficulty: 'M',
      hint: 'F⁻ is the conjugate base of HF. For a conjugate pair Ka × Kb = Kw, so pKa + pKb = pKw = 14.00.',
      explanation:
        'F⁻ is the conjugate base of HF, so Ka × Kb = Kw.\nTaking −log of both sides: pKa + pKb = pKw = 14.00\npKb = 14.00 − pKa = 14.00 − 3.14 = 10.86\n(The handwritten key labels the left side of the second line "pKw" — a slip of the pen for pKb; its answer, 10.86, is correct.)\nCheck: Kb = 10⁻¹⁰·⁸⁶ = 1.4 × 10⁻¹¹, the table value for F⁻.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q41 (extra credit)',
      q: 'What is the pH of 0.25 M aqueous acetate ion? (Kb of CH₃CO₂⁻ = 5.6 ×10⁻¹⁰)',
      choices: ['4.32', '4.93', '9.07', '9.68', '13.40'],
      correct: 2,
      difficulty: 'H',
      explanation:
        'Acetate is a weak base: CH₃CO₂⁻ + H₂O ⇌ CH₃CO₂H + OH⁻\nICE: I 0.25 | 0 | 0;  C −x | +x | +x;  E 0.25 − x | x | x\nKb = x² / (0.25 − x) = 5.6 × 10⁻¹⁰\n0.25 ≥ 100 × 5.6 × 10⁻¹⁰, so 0.25 − x ≈ 0.25\nx² = 5.6 × 10⁻¹⁰ × 0.25 = 1.4 × 10⁻¹⁰\nx = [OH⁻] = 1.18 × 10⁻⁵ M (0.005 % of 0.25 — approximation valid)\npOH = −log(1.18 × 10⁻⁵) = 4.93\npH = 14.00 − 4.93 = 9.07\nTrap: B (4.93) is the pOH — you must convert. E (13.40) treats acetate as a strong base (pOH = −log 0.25 = 0.60). A and D come from mixing up Ka/Kb or pH/pOH. A weak base gives a mildly basic pH.'
    },

    // ======================= Chapter 16 question bank =======================
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'According to the Brønsted-Lowry definition, an acid',
      choices: [
        'increases the H₃O⁺ concentration in an aqueous solution.',
        'is a strong electrolyte.',
        'is a proton acceptor.',
        'increases the pH of a solution.',
        'is a proton donor.'
      ],
      correct: 4,
      difficulty: 'E',
      explanation:
        'Brønsted–Lowry acid = proton (H⁺) donor.\nA is the ARRHENIUS definition (raising [H₃O⁺] in water), not Brønsted–Lowry. B is not part of any definition — weak acids are weak electrolytes. C is the definition of a Brønsted–Lowry BASE. D is backwards: adding an acid LOWERS the pH.'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'Which equation depicts aqueous hydrogen sulfide, behaving as a Brønsted-Lowry acid in water?',
      choices: [
        'H₂S(aq) + 2 OH⁻(aq) ⇌ SO₂(aq) + 2 H₂(g)',
        'H₂S(aq) + H₃O⁺(aq) ⇌ H₃S⁺(aq) + H₂O(ℓ)',
        'H₂S(aq) + H₂O(ℓ) ⇌ HS⁻(aq) + H₃O⁺(aq)',
        'HS⁻(aq) + H₃O⁺(aq) ⇌ H₂S(aq) + H₂O(ℓ)',
        'HS⁻(aq) + H₂O(ℓ) ⇌ HSO⁺(aq) + H₂(s)'
      ],
      correct: 2,
      difficulty: 'E',
      explanation:
        'An acid "in water" donates one H⁺ to H₂O: H₂S + H₂O ⇌ HS⁻ + H₃O⁺. H₂S loses one H and one unit of charge (→ HS⁻, its conjugate base); water gains it (→ H₃O⁺). This is the Ka₁ step (Ka₁ = 1 × 10⁻⁷).\nB shows H₂S ACCEPTING a proton (acting as a base). D is the reverse reaction — HS⁻ acting as a base. A and E are not proton transfers at all (they invent redox products).'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'In the following reaction,\nHCO₃⁻(aq) + H₂O(ℓ) ⇌ CO₃²⁻(aq) + H₃O⁺(aq)',
      choices: [
        'H₃O⁺ is an acid and HCO₃⁻ is its conjugate base.',
        'HCO₃⁻ is an acid and CO₃²⁻ is its conjugate base.',
        'HCO₃⁻ is an acid and H₂O is its conjugate base.',
        'H₂O is an acid and CO₃²⁻ is its conjugate base.',
        'H₃O⁺ is an acid and CO₃²⁻ is its conjugate base.'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'HCO₃⁻ loses one H⁺ and becomes CO₃²⁻, so HCO₃⁻ is the acid and CO₃²⁻ is its conjugate base (they differ by exactly one H⁺). The other pair is H₂O (base) / H₃O⁺ (its conjugate acid).\nA, C, D and E pair species that do NOT differ by a single H⁺ (H₃O⁺/HCO₃⁻, HCO₃⁻/H₂O, H₂O/CO₃²⁻, H₃O⁺/CO₃²⁻), so they are not conjugate partners.'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'What is the conjugate base of [Fe(H₂O)₆]³⁺(aq)?',
      choices: ['H₃O⁺', '[Fe(H₂O)₆]²⁺', '[Fe(H₂O)₅H₃O]⁴⁺', '[Fe(H₂O)₅OH]²⁺', '[Fe(H₂O)₅]³⁺'],
      correct: 3,
      difficulty: 'M',
      explanation:
        'To form a conjugate base, remove ONE H⁺: one coordinated H₂O becomes OH⁻ and the charge drops by 1 → [Fe(H₂O)₅OH]²⁺. This is exactly the hydrolysis that makes Fe³⁺ solutions acidic: [Fe(H₂O)₆]³⁺ + H₂O ⇌ [Fe(H₂O)₅OH]²⁺ + H₃O⁺ (Ka = 6.3 × 10⁻³).\nB changes the charge without removing an H (that is reduction of Fe³⁺ to Fe²⁺). C ADDS a proton (a conjugate acid). E removes a whole water molecule, not an H⁺. A is the conjugate acid of water, not of the iron complex.'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'Which is NOT an amphiprotic species in water?',
      choices: ['HClO₃', 'HSO₃⁻', 'H₃O⁺', 'HS⁻', 'HCO₃⁻'],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Amphiprotic = can both donate AND accept a proton. HSO₃⁻, HS⁻ and HCO₃⁻ are the partially deprotonated anions of polyprotic acids: each still has an H⁺ to give (→ SO₃²⁻, S²⁻, CO₃²⁻) and can take one back (→ H₂SO₃, H₂S, H₂CO₃). HClO₃ (chloric acid) is a strong acid: in water it only donates its H⁺ and has no tendency to accept another, so it is not amphiprotic — the bank’s answer.\nHonest caveat: H₃O⁺ is not truly amphiprotic either — it can donate (→ H₂O), but H₄O²⁺ does not form in water. The bank treats it as a distractor tied to amphiprotic water; if you see this question, pick HClO₃, the clear-cut strong acid that only donates.'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'At 50 °C, the water ionization constant, Kw, is 5.48 × 10⁻¹⁴. What is the H₃O⁺ concentration in neutral water at this temperature?',
      choices: ['3.00 × 10⁻²⁷ M', '2.74 × 10⁻¹⁴ M', '5.48 × 10⁻¹⁴ M', '2.34 × 10⁻⁷ M', '1.01 × 10⁻⁷ M'],
      correct: 3,
      difficulty: 'M',
      explanation:
        'Neutral means [H₃O⁺] = [OH⁻] = x, so Kw = x².\nx = √(5.48 × 10⁻¹⁴) = 2.34 × 10⁻⁷ M\n(pH = 6.63, yet the water is still NEUTRAL because [H₃O⁺] = [OH⁻]; "pH 7 = neutral" holds only at 25 °C.)\nA squares Kw instead of square-rooting it; B halves Kw; C is Kw itself; E is the 25 °C value.'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'A solution is prepared by diluting 0.055 mol HNO₃ with water to a volume of 1.75 L. What is the pH of the solution?',
      choices: ['−1.50', '0.031', '1.26', '1.50', '12.50'],
      correct: 3,
      difficulty: 'E',
      explanation:
        'HNO₃ is a strong acid, so [H₃O⁺] = [HNO₃].\n[HNO₃] = 0.055 mol / 1.75 L = 0.0314 M\npH = −log(0.0314) = 1.50\nA drops the minus sign of the definition; B is the concentration itself, not −log of it; E is the pOH (14.00 − 1.50); C is an arithmetic slip.'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'What is the H₃O⁺ concentration in 7.1 × 10⁻³ M NaOH(aq) at 25 °C? (Kw = 1.01 × 10⁻¹⁴)',
      choices: ['7.2 × 10⁻¹⁷ M', '1.4 × 10⁻¹² M', '2.9 × 10⁻³ M', '12 M', '7.0 × 10¹¹ M'],
      correct: 1,
      difficulty: 'E',
      explanation:
        'NaOH is a strong base: [OH⁻] = 7.1 × 10⁻³ M.\n[H₃O⁺] = Kw / [OH⁻] = 1.01 × 10⁻¹⁴ / 7.1 × 10⁻³ = 1.4 × 10⁻¹² M\n(pH = 11.85 — basic, as it should be.)\nA multiplies instead of dividing; E divides upside-down; D is roughly the pH, not a concentration; C is unrelated.'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'Which of the following chemical equations corresponds to the acid ionization constant, Ka, for benzoic acid (C₆H₅CO₂H)?',
      choices: [
        'C₆H₅CO₂⁻(aq) + H₃O⁺(aq) ⇌ C₆H₅CO₂H(aq) + H₂O(ℓ)',
        'C₆H₅CO₂H(aq) + H₂O(ℓ) ⇌ C₆H₅CO₂⁻(aq) + H₃O⁺(aq)',
        'C₆H₅CO₂H(aq) + OH⁻(aq) ⇌ C₆H₅CO₂⁻(aq) + H₂O(ℓ)',
        'C₆H₅CO₂H(aq) + H₃O⁺(aq) ⇌ C₆H₅CO₂H₂⁺(aq) + H₂O(ℓ)',
        'C₆H₅CO₂⁻(aq) + H₂O(ℓ) ⇌ C₆H₅CO₂H(aq) + OH⁻(aq)'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Ka always refers to the acid donating one H⁺ to WATER: HA + H₂O ⇌ H₃O⁺ + A⁻, so Ka = [H₃O⁺][C₆H₅CO₂⁻] / [C₆H₅CO₂H] (= 6.3 × 10⁻⁵).\nA is the reverse reaction (K = 1/Ka). C is neutralization by OH⁻ (K = Ka/Kw). D has benzoic acid acting as a base. E is the Kb reaction of the conjugate base, benzoate.'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'If 0.10 M aqueous solutions are prepared of each of the following acids, which produces the solution with the lowest pH?',
      choices: [
        'benzoic acid, Ka = 6.3 × 10⁻⁵',
        'acetic acid, Ka = 1.8 × 10⁻⁵',
        'hydrocyanic acid (HCN), Ka = 4.0 × 10⁻¹⁰',
        'hydrogen sulfite ion (HSO₃⁻), Ka = 6.2 × 10⁻⁸',
        'hypobromous (HOBr), Ka = 2.5 × 10⁻⁹'
      ],
      correct: 0,
      difficulty: 'E',
      explanation:
        'At equal concentration, the acid with the LARGEST Ka ionizes most, gives the most H₃O⁺ and therefore the lowest pH. 6.3 × 10⁻⁵ (benzoic acid) is the largest Ka listed.\nRough check with [H₃O⁺] ≈ √(Ka × 0.10): benzoic 2.5 × 10⁻³ M (pH 2.60) vs acetic 1.3 × 10⁻³ M (pH 2.87) vs HCN 6.3 × 10⁻⁶ M (pH 5.20). HCN, the weakest acid, gives the HIGHEST pH.'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'At 25 °C, all of the following ionic compounds produce a basic aqueous solution, except ____.',
      choices: ['NaF', 'Na₃PO₄', 'NaNO₂', 'NaHSO₄', 'NaCH₃CO₂'],
      correct: 3,
      difficulty: 'M',
      explanation:
        'Na⁺ is neutral (conjugate acid of the strong base NaOH), so the anion decides.\nF⁻, PO₄³⁻, NO₂⁻ and CH₃CO₂⁻ are conjugate bases of WEAK acids (HF, HPO₄²⁻, HNO₂, CH₃CO₂H), so they hydrolyze and make OH⁻ → basic.\nHSO₄⁻ is the exception: it is amphiprotic, but as an acid its Ka is large (1.2 × 10⁻²) while as a base it is negligible (its conjugate acid, H₂SO₄, is strong). So HSO₄⁻ + H₂O ⇌ SO₄²⁻ + H₃O⁺ dominates and NaHSO₄ solutions are ACIDIC.'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'What is the H₃O⁺ concentration in 0.50 M HOCl(aq)? (Ka of HOCl = 3.5 × 10⁻⁸)',
      choices: ['1.8 × 10⁻⁸ M', '3.5 × 10⁻⁸ M', '2.9 × 10⁻⁷ M', '1.3 × 10⁻⁴ M', '5.0 × 10⁻¹ M'],
      correct: 3,
      difficulty: 'M',
      explanation:
        'HOCl + H₂O ⇌ H₃O⁺ + OCl⁻\nICE: I 0.50 | 0 | 0;  C −x | +x | +x;  E 0.50 − x | x | x\nKa = x² / (0.50 − x) = 3.5 × 10⁻⁸\n100 × Ka = 3.5 × 10⁻⁶ ≪ 0.50 → 0.50 − x ≈ 0.50\nx² = 3.5 × 10⁻⁸ × 0.50 = 1.75 × 10⁻⁸\nx = [H₃O⁺] = 1.3 × 10⁻⁴ M (0.026 % ionized — approximation valid)\nE treats HOCl as a strong acid. A (Ka × 0.5) and B (Ka) forget the square root.'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'What is the pH of 0.50 M aqueous ethylamine? (Kb of C₂H₅NH₂ = 4.3 × 10⁻⁴)',
      choices: ['1.84', '3.37', '10.33', '10.63', '12.16'],
      correct: 4,
      difficulty: 'H',
      explanation:
        'Ethylamine is a weak base: C₂H₅NH₂ + H₂O ⇌ C₂H₅NH₃⁺ + OH⁻\nKb = x² / (0.50 − x) = 4.3 × 10⁻⁴\n100 × Kb = 0.043 ≤ 0.50 → approximation allowed\nx² = 4.3 × 10⁻⁴ × 0.50 = 2.15 × 10⁻⁴ → x = [OH⁻] = 0.0147 M (2.9 % — under 5 %)\npOH = −log(0.0147) = 1.83 → pH = 14.00 − 1.83 = 12.17\n(The exact quadratic gives x = 0.0144 M, pOH 1.84, pH 12.16 — the listed answer.)\nTrap: A (1.84) is the pOH. A base must have pH > 7, so A and B are impossible; C and D come from slips such as using Ka = Kw/Kb or skipping the square root.'
    },
    {
      type: 'mcq',
      source: 'Ch 16 question bank',
      q: 'All of the following compounds are acids containing chlorine. Which compound is the weakest acid?',
      choices: ['HCl', 'HClO', 'HClO₂', 'HClO₃', 'HClO₄'],
      correct: 1,
      difficulty: 'E',
      explanation:
        'For oxoacids of the same central atom, acid strength rises with the number of O atoms on Cl: HClO < HClO₂ < HClO₃ < HClO₄. Each extra O pulls electron density from the O–H bond (H⁺ leaves more easily) and spreads the anion’s negative charge over more atoms. So HClO (hypochlorous acid, Ka = 3.5 × 10⁻⁸) is the weakest.\nHCl is a binary STRONG acid; HClO₃ and HClO₄ are strong; HClO₂ (Ka ≈ 1 × 10⁻²) is weak but far stronger than HClO.'
    },
    {
      type: 'fillblank',
      source: 'Ch 16 question bank',
      q: 'The chemical equations below show the reaction of Al(OH)₃ as a Lewis acid and as a Lewis base, respectively.\nAl(OH)₃(s) + OH⁻(aq) ⇌ Al(OH)₄⁻(aq)\nAl(OH)₃(s) + 3 H₃O⁺(aq) ⇌ Al³⁺(aq) + 3 H₂O(ℓ)\nSubstances that can behave as either Lewis acids or bases are called ________ substances.',
      correct: ['amphoteric'],
      difficulty: 'E',
      explanation:
        'Amphoteric = can react as an acid or as a base. Al(OH)₃ accepts an electron pair from OH⁻ (Lewis acid, forming the aluminate ion Al(OH)₄⁻) and also reacts with H₃O⁺ (its OH groups act as bases), so it dissolves in both strong base and strong acid.\nNote: as printed in the bank, the second equation is not balanced — it should read Al(OH)₃(s) + 3 H₃O⁺(aq) → Al³⁺(aq) + 6 H₂O(ℓ) (6 O and 12 H on each side).'
    },
    {
      type: 'short',
      source: 'Ch 16 question bank',
      q: 'Write a net ionic equation for the neutralization reaction of hydrochloric acid and potassium hydroxide. Identify the spectator ion(s).',
      answer:
        'Molecular: HCl(aq) + KOH(aq) → KCl(aq) + H₂O(ℓ)\nComplete ionic: H₃O⁺(aq) + Cl⁻(aq) + K⁺(aq) + OH⁻(aq) → K⁺(aq) + Cl⁻(aq) + 2 H₂O(ℓ)\nNet ionic: H₃O⁺(aq) + OH⁻(aq) → 2 H₂O(ℓ)   (equivalently H⁺ + OH⁻ → H₂O)\nSpectator ions: Cl⁻ and K⁺.',
      keyPoints: ['Strong acid, strong base and soluble salt written as ions', 'Net ionic: H₃O⁺ + OH⁻ → 2 H₂O', 'Spectators: K⁺ and Cl⁻ (unchanged on both sides)'],
      difficulty: 'E',
      explanation:
        'Bank answer: "Net ionic equation: H₃O⁺(aq) + OH⁻(aq) → 2 H₂O(ℓ); spectator ions: Cl⁻ and K⁺." Every strong acid + strong base pair has this same net ionic equation, and the resulting KCl solution is neutral.'
    },
    {
      type: 'short',
      source: 'Ch 16 question bank',
      q: 'Which is the stronger Brønsted-Lowry acid, Fe(H₂O)₆²⁺ or Fe(H₂O)₆³⁺? Explain.',
      answer:
        'Fe(H₂O)₆³⁺ is the stronger acid. When a coordinated water loses H⁺, the oxygen left behind carries an extra negative charge (it becomes OH⁻ bound to iron). That negative charge is stabilized by its attraction to the iron cation. Fe³⁺ has a higher positive charge (and smaller radius) than Fe²⁺, so it stabilizes the negative charge more effectively and also pulls electron density out of the O–H bonds more strongly, making the H⁺ easier to remove. Data: Ka = 6.3 × 10⁻³ for [Fe(H₂O)₆]³⁺ vs 3.2 × 10⁻¹⁰ for [Fe(H₂O)₆]²⁺.',
      keyPoints: [
        'Fe(H₂O)₆³⁺ is the stronger acid',
        'Losing H⁺ leaves a negatively charged OH⁻ on the metal',
        'The 3+ cation stabilizes that negative charge (and polarizes O–H) better than 2+',
        'Ka ≈ 6.3 × 10⁻³ vs 3.2 × 10⁻¹⁰'
      ],
      difficulty: 'M',
      explanation:
        'Bank answer: Fe(H₂O)₆³⁺, because when the proton dissociates the oxygen keeps an extra electron, and "since the Fe³⁺ is more positively charged than the Fe²⁺, it can more effectively stabilize the negative charge." General rule: higher charge and smaller size → more acidic hydrated metal ion.'
    },

    // ======================= Concept review =======================
    {
      type: 'mcq',
      source: 'Concept review',
      q: 'According to the Arrhenius definition, an acid is a substance that',
      choices: [
        'donates a proton to another species',
        'produces hydrogen ions (H⁺) in aqueous solution',
        'accepts a pair of electrons to form a covalent bond',
        'produces hydroxide ions in aqueous solution'
      ],
      correct: 1,
      difficulty: 'E',
      explanation:
        'Concept review: "Arrhenius Acid: Produces hydrogen ions in solution." A is the Brønsted–Lowry acid, C is the Lewis acid, and D is the Arrhenius BASE.'
    },
    {
      type: 'fillblank',
      source: 'Concept review',
      q: 'An Arrhenius base produces ________ ions in aqueous solution.',
      correct: ['hydroxide', 'oh-', 'oh⁻'],
      difficulty: 'E',
      explanation: 'Concept review: "Arrhenius Base: Produces hydroxide ion in solution" — e.g., NaOH → Na⁺ + OH⁻.'
    },
    {
      type: 'tf',
      source: 'Concept review',
      q: 'A Brønsted–Lowry base is a species that accepts a hydrogen ion (proton) from another species.',
      correct: 0,
      difficulty: 'E',
      explanation:
        'True. Concept review: "Brønsted-Lowry Base: Accepts a hydrogen ion from another species." (The Brønsted–Lowry acid is the one that donates it.)'
    },
    {
      type: 'mcq',
      source: 'Concept review',
      q: 'A Lewis acid accepts a previously nonbonded pair of electrons to form a covalent bond. Which species is a Lewis acid but NOT a Brønsted–Lowry acid?',
      choices: ['HCl', 'NH₄⁺', 'Al³⁺', 'H₂O'],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Al³⁺ has empty valence orbitals and accepts electron pairs (from water, forming [Al(H₂O)₆]³⁺, or from OH⁻), but it has no H to donate, so it is not a Brønsted–Lowry acid. The concept review uses exactly this example: Al³⁺ "accepts electrons but doesn’t donate them."\nHCl, NH₄⁺ and H₂O all have ionizable H, so they are Brønsted acids (and therefore also count as Lewis acids through the H⁺ they deliver).'
    },
    {
      type: 'tf',
      source: 'Concept review',
      q: 'All Brønsted–Lowry bases are also Lewis bases.',
      correct: 0,
      difficulty: 'E',
      explanation:
        'True. To accept an H⁺, a base must bond it with one of its lone pairs — and donating an electron pair is the Lewis definition of a base. (NH₃ accepting H⁺ is the same event as NH₃ donating its lone pair to H⁺.)'
    },
    {
      type: 'tf',
      source: 'Concept review',
      q: 'All Lewis acids are also Brønsted–Lowry acids.',
      correct: 1,
      difficulty: 'E',
      explanation:
        'False. The Lewis definition is broader. Al³⁺, Cu²⁺, BF₃, AlCl₃ and CO₂ accept electron pairs but have no proton to donate, so they are Lewis acids only. (The reverse direction holds: every Brønsted–Lowry base is a Lewis base.)'
    },
    {
      type: 'mcq',
      source: 'Concept review',
      q: 'According to the concept review, acid strength increases with each of the following EXCEPT',
      choices: [
        'increased polarity of the H–X bond',
        'increased electronegativity of the atom bonded to H',
        'increased number of oxygen atoms in an oxoacid',
        'increased electronegativity of Y in an oxoacid H–O–Y',
        'increased strength of the H–X bond'
      ],
      correct: 4,
      difficulty: 'M',
      explanation:
        'A STRONGER H–X bond is harder to break, so it gives a WEAKER acid — that is why HF (565 kJ/mol bond) is weak while HI (299 kJ/mol) is the strongest hydrohalic acid. The other four choices are the concept review’s own list of factors that increase acidity.'
    },
    {
      type: 'math',
      source: 'Concept review',
      q: 'A solution has [H⁺] = 3.2 × 10⁻⁴ M. What is its pH? (pH = −log[H⁺])',
      correct: 3.49,
      unit: 'pH units',
      tolerance: 0.005,
      difficulty: 'E',
      hint: 'Enter 3.2E-4 on the calculator, take log, change the sign.',
      explanation: 'pH = −log(3.2 × 10⁻⁴)\npH = −(−3.49) = 3.49\n(2 sig figs in 3.2 → 2 decimal places in the pH; acidic, since < 7.)'
    },
    {
      type: 'math',
      source: 'Concept review',
      q: 'A solution has pOH = 3.70. What is [OH⁻]? ([OH⁻] = 10⁻ᵖᴼᴴ)',
      correct: 2.0e-4,
      unit: 'M',
      tolerance: 0.03,
      difficulty: 'E',
      hint: 'Raise 10 to the power −3.70.',
      explanation: '[OH⁻] = 10⁻ᵖᴼᴴ = 10⁻³·⁷⁰\n[OH⁻] = 2.0 × 10⁻⁴ M\n(pH = 14.00 − 3.70 = 10.30, basic.)'
    },
    {
      type: 'math',
      source: 'Concept review',
      q: 'Using pKw = pH + pOH = 14, find the pOH of a solution whose pH is 9.40.',
      correct: 4.6,
      unit: 'pOH units',
      tolerance: 0.005,
      difficulty: 'E',
      hint: 'pOH = 14.00 − pH.',
      explanation: 'pOH = 14.00 − pH\npOH = 14.00 − 9.40 = 4.60\n([OH⁻] = 10⁻⁴·⁶⁰ = 2.5 × 10⁻⁵ M; the solution is basic.)'
    },
    {
      type: 'math',
      source: 'Concept review',
      q: 'At 25 °C a solution has [OH⁻] = 2.5 × 10⁻³ M. Use Kw = [H⁺][OH⁻] = 1.00 × 10⁻¹⁴ to find [H⁺].',
      correct: 4.0e-12,
      unit: 'M',
      tolerance: 0.03,
      difficulty: 'E',
      hint: '[H⁺] = Kw / [OH⁻].',
      explanation: '[H⁺] = Kw / [OH⁻]\n[H⁺] = 1.00 × 10⁻¹⁴ / 2.5 × 10⁻³\n[H⁺] = 4.0 × 10⁻¹² M (pH 11.40 — basic)'
    },
    {
      type: 'tf',
      source: 'Concept review',
      q: 'For a polyprotic acid such as H₃PO₄, each successive proton is easier to remove, so Ka₂ is larger than Ka₁.',
      correct: 1,
      difficulty: 'E',
      explanation:
        'False. Concept review: "Each successive proton is harder to remove (so it has a smaller Ka)." The second H⁺ must leave an ion that is already negative. For H₃PO₄: Ka₁ = 7.5 × 10⁻³ > Ka₂ = 6.2 × 10⁻⁸ > Ka₃ = 3.6 × 10⁻¹³.'
    },
    {
      type: 'mcq',
      source: 'Concept review',
      q: 'For CH₃CO₂H(aq) + H₂O(ℓ) ⇌ CH₃CO₂⁻(aq) + H₃O⁺(aq), which way does the equilibrium lie?',
      choices: [
        'Far to the right (products favored), because acetic acid is a strong acid',
        'To the left (reactants favored), because H₃O⁺ and CH₃CO₂⁻ are a stronger acid and a stronger base than CH₃CO₂H and H₂O',
        'Exactly in the middle, with K = 1',
        'It cannot be predicted without knowing the pH'
      ],
      correct: 1,
      difficulty: 'M',
      explanation:
        'Proton transfers favor the side with the weaker acid and weaker base. H₃O⁺ (Ka ≈ 1) is a much stronger acid than CH₃CO₂H (Ka = 1.8 × 10⁻⁵), and CH₃CO₂⁻ is a stronger base than H₂O, so the products are the "stronger" pair and the equilibrium lies to the LEFT: K = Ka = 1.8 × 10⁻⁵ ≪ 1 (slide 42).\nA is wrong because acetic acid is weak. C and D ignore that relative strengths alone predict the direction.'
    },
    {
      type: 'mcq',
      source: 'Concept review',
      q: 'Which ion has NO effect on the pH of water (i.e., is neutral)?',
      choices: ['F⁻', 'NH₄⁺', 'NO₃⁻', 'CO₃²⁻', 'Al³⁺'],
      correct: 2,
      difficulty: 'E',
      explanation:
        'NO₃⁻ is the conjugate base of the strong acid HNO₃, so it is far too weak a base to react with water: NO₃⁻ + H₂O → no reaction (slide 35).\nF⁻ and CO₃²⁻ are conjugate bases of weak acids → basic. NH₄⁺ is a weak acid → acidic. Hydrated Al³⁺ hydrolyzes → acidic.'
    },
    {
      type: 'fillblank',
      source: 'Concept review',
      q: 'The hydrogen ion in water can be written H⁺ or as the ________ ion, H₃O⁺.',
      correct: ['hydronium'],
      difficulty: 'E',
      explanation:
        'Concept review: "Hydrogen Ion, Proton or Hydronium Ion: written H⁺ or H₃O⁺." A bare proton bonds to a water lone pair, so H⁺(aq) really exists as H₃O⁺(aq), the hydronium ion.'
    },

    // ======================= New practice questions =======================
    {
      type: 'math',
      source: 'New',
      q: 'Calculate the pH of 0.10 M acetic acid, CH₃CO₂H (Ka = 1.8 × 10⁻⁵).',
      correct: 2.87,
      unit: 'pH units',
      tolerance: 0.005,
      difficulty: 'M',
      hint: 'ICE table; check C₀ ≥ 100 × Ka, then x = √(Ka × C₀) = [H₃O⁺].',
      explanation:
        'CH₃CO₂H + H₂O ⇌ H₃O⁺ + CH₃CO₂⁻;  E: 0.10 − x | x | x\n100 × Ka = 1.8 × 10⁻³ ≤ 0.10 → approximation OK\nx² = 1.8 × 10⁻⁵ × 0.10 = 1.8 × 10⁻⁶\nx = [H₃O⁺] = 1.34 × 10⁻³ M (1.3 % ionized ✓)\npH = −log(1.34 × 10⁻³) = 2.87'
    },
    {
      type: 'math',
      source: 'New',
      q: 'What is the percent ionization of 0.050 M acetic acid (Ka = 1.8 × 10⁻⁵)?',
      correct: 1.9,
      unit: '%',
      tolerance: 0.03,
      difficulty: 'M',
      hint: 'Find x = [H₃O⁺] first, then (x / 0.050) × 100 %.',
      explanation:
        'x² = Ka × C₀ = 1.8 × 10⁻⁵ × 0.050 = 9.0 × 10⁻⁷\nx = [H₃O⁺] = 9.5 × 10⁻⁴ M\n% ionization = (9.5 × 10⁻⁴ / 0.050) × 100 % = 1.9 %\nCompare: 0.10 M acetic acid is 1.3 % ionized — diluting a weak acid INCREASES its percent ionization.'
    },
    {
      type: 'math',
      source: 'New',
      q: 'A 0.10 M solution of a weak monoprotic acid HA has pH = 3.00. Calculate Ka.',
      correct: 1.0e-5,
      unit: '(unitless)',
      tolerance: 0.03,
      difficulty: 'M',
      hint: 'x = [H₃O⁺] = 10⁻ᵖᴴ = [A⁻]; [HA] = 0.10 − x; Ka = x²/(0.10 − x).',
      explanation:
        '[H₃O⁺] = 10⁻³·⁰⁰ = 1.0 × 10⁻³ M = x = [A⁻]\n[HA]eq = 0.10 − 0.0010 = 0.099 M\nKa = (1.0 × 10⁻³)² / 0.099 = 1.0 × 10⁻⁶ / 0.099\nKa = 1.0 × 10⁻⁵'
    },
    {
      type: 'math',
      source: 'New',
      q: 'Ammonia has Kb = 1.8 × 10⁻⁵. What is Ka for its conjugate acid, the ammonium ion NH₄⁺?',
      correct: 5.6e-10,
      unit: '(unitless)',
      tolerance: 0.03,
      difficulty: 'E',
      hint: 'Ka × Kb = Kw for a conjugate pair.',
      explanation: 'Ka = Kw / Kb\nKa = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵\nKa = 5.6 × 10⁻¹⁰ (matches the table value for NH₄⁺)'
    },
    {
      type: 'math',
      source: 'New',
      q: 'Calculate the pH of 0.10 M NH₄Cl. (Kb of NH₃ = 1.8 × 10⁻⁵)',
      correct: 5.13,
      unit: 'pH units',
      tolerance: 0.005,
      difficulty: 'H',
      hint: 'Cl⁻ is neutral; NH₄⁺ is a weak acid with Ka = Kw/Kb.',
      explanation:
        'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ (Cl⁻ does nothing)\nKa = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰\nx² = 5.6 × 10⁻¹⁰ × 0.10 = 5.6 × 10⁻¹¹\nx = [H₃O⁺] = 7.5 × 10⁻⁶ M\npH = −log(7.5 × 10⁻⁶) = 5.13 (acidic — salt of a strong acid and a weak base)'
    },
    {
      type: 'math',
      source: 'New',
      q: 'Calculate the pH of 0.10 M NaF. (Ka of HF = 7.2 × 10⁻⁴)',
      correct: 8.07,
      unit: 'pH units',
      tolerance: 0.005,
      difficulty: 'H',
      hint: 'F⁻ is a weak base: Kb = Kw/Ka. x = [OH⁻] → pOH → pH.',
      explanation:
        'F⁻ + H₂O ⇌ HF + OH⁻ (Na⁺ does nothing)\nKb = 1.0 × 10⁻¹⁴ / 7.2 × 10⁻⁴ = 1.39 × 10⁻¹¹\nx² = 1.39 × 10⁻¹¹ × 0.10 = 1.39 × 10⁻¹²\nx = [OH⁻] = 1.18 × 10⁻⁶ M\npOH = 5.93 → pH = 14.00 − 5.93 = 8.07'
    },
    {
      type: 'math',
      source: 'New',
      q: 'Calculate the pH of 0.010 M HF (Ka = 7.2 × 10⁻⁴). Decide first whether the "drop the −x" approximation is allowed.',
      correct: 2.63,
      unit: 'pH units',
      tolerance: 0.005,
      difficulty: 'H',
      hint: '100 × Ka = 0.072 is bigger than 0.010, so solve x² + Ka·x − Ka·C₀ = 0 with the quadratic formula.',
      explanation:
        'Test: 100 × Ka = 0.072 > 0.010 → approximation NOT allowed\nKa = x² / (0.010 − x) → x² + (7.2 × 10⁻⁴)x − 7.2 × 10⁻⁶ = 0\nx = [−7.2 × 10⁻⁴ + √((7.2 × 10⁻⁴)² + 4 × 7.2 × 10⁻⁶)] / 2\nx = (−7.2 × 10⁻⁴ + 5.41 × 10⁻³) / 2 = 2.35 × 10⁻³ M\npH = −log(2.35 × 10⁻³) = 2.63\n(The illegal shortcut gives x = 2.68 × 10⁻³ M — 27 % of 0.010 M, far over the 5 % limit — and pH 2.57. Even the true answer is 23 % ionized.)'
    },
    {
      type: 'math',
      source: 'New',
      q: 'Sulfurous acid: in 0.45 M H₂SO₃ (Ka₁ = 1.2 × 10⁻², Ka₂ = 6.2 × 10⁻⁸), [H₃O⁺] = [HSO₃⁻] = 0.0677 M from the first ionization. What is the equilibrium concentration of sulfite ion, SO₃²⁻?',
      correct: 6.2e-8,
      unit: 'M',
      tolerance: 0.03,
      difficulty: 'M',
      hint: 'Write Ka₂ for HSO₃⁻ ⇌ H₃O⁺ + SO₃²⁻ and notice what cancels.',
      explanation:
        'HSO₃⁻ + H₂O ⇌ H₃O⁺ + SO₃²⁻\nKa₂ = [H₃O⁺][SO₃²⁻] / [HSO₃⁻] = (0.0677)[SO₃²⁻] / (0.0677)\nThe 0.0677 M values cancel (the second step barely changes them)\n[SO₃²⁻] = Ka₂ = 6.2 × 10⁻⁸ M (slide 64)'
    },
    {
      type: 'math',
      source: 'New',
      q: 'Calculate the pH of 0.015 M Ba(OH)₂.',
      correct: 12.48,
      unit: 'pH units',
      tolerance: 0.005,
      difficulty: 'M',
      hint: 'Ba(OH)₂ is a strong base that releases TWO OH⁻ per formula unit.',
      explanation:
        'Ba(OH)₂ → Ba²⁺ + 2 OH⁻ (strong base, 100 %)\n[OH⁻] = 2 × 0.015 M = 0.030 M\npOH = −log(0.030) = 1.52\npH = 14.00 − 1.52 = 12.48\n(Forgetting the factor of 2 gives 12.18.)'
    },
    {
      type: 'math',
      source: 'New',
      q: 'Calculate the pH of 0.10 M Al(NO₃)₃. (Ka of [Al(H₂O)₆]³⁺ = 7.9 × 10⁻⁶)',
      correct: 3.05,
      unit: 'pH units',
      tolerance: 0.005,
      difficulty: 'H',
      hint: 'NO₃⁻ is neutral; the hydrated Al³⁺ ion is a weak acid.',
      explanation:
        '[Al(H₂O)₆]³⁺ + H₂O ⇌ [Al(H₂O)₅OH]²⁺ + H₃O⁺\n100 × Ka = 7.9 × 10⁻⁴ ≤ 0.10 → approximation OK\nx² = 7.9 × 10⁻⁶ × 0.10 = 7.9 × 10⁻⁷\nx = [H₃O⁺] = 8.9 × 10⁻⁴ M\npH = −log(8.9 × 10⁻⁴) = 3.05'
    },
    {
      type: 'math',
      source: 'New',
      q: '22.0 mL of 0.15 M acetic acid is mixed with 22.0 mL of 0.15 M NaOH (lecture slides 54–59). What is the pH of the resulting solution? (Ka of CH₃CO₂H = 1.8 × 10⁻⁵)',
      correct: 8.81,
      unit: 'pH units',
      tolerance: 0.005,
      difficulty: 'H',
      hint: 'Equal moles react completely → acetate. Divide by the TOTAL volume (44.0 mL), then do a weak-base ICE with Kb = Kw/Ka.',
      explanation:
        'mol CH₃CO₂H = mol OH⁻ = 0.0220 L × 0.15 M = 0.0033 mol → react completely → 0.0033 mol CH₃CO₂⁻\n[CH₃CO₂⁻] = 0.0033 mol / 0.0440 L = 0.075 M\nKb = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰\nx² = 5.6 × 10⁻¹⁰ × 0.075 = 4.2 × 10⁻¹¹ → x = [OH⁻] = 6.5 × 10⁻⁶ M\npOH = 5.19 → pH = 14.00 − 5.19 = 8.81 (basic, as expected for weak acid + strong base)'
    },
    {
      type: 'math',
      source: 'New',
      q: '25.0 mL of 0.20 M HCl is mixed with 25.0 mL of 0.10 M NaOH. What is the pH of the mixture?',
      correct: 1.3,
      unit: 'pH units',
      tolerance: 0.01,
      difficulty: 'M',
      hint: 'Find which reagent is in excess, then divide the excess moles by the total volume.',
      explanation:
        'mol H₃O⁺ = 0.0250 L × 0.20 M = 0.0050 mol\nmol OH⁻ = 0.0250 L × 0.10 M = 0.0025 mol\nH₃O⁺ + OH⁻ → 2 H₂O uses 0.0025 mol of each → 0.0025 mol H₃O⁺ left over\n[H₃O⁺] = 0.0025 mol / 0.0500 L = 0.050 M\npH = −log(0.050) = 1.30'
    },
    {
      type: 'mcq',
      source: 'New',
      q: 'Predict the direction of HF(aq) + CN⁻(aq) ⇌ F⁻(aq) + HCN(aq). (Ka of HF = 7.2 × 10⁻⁴; Ka of HCN = 4.0 × 10⁻¹⁰)',
      choices: [
        'Product-favored, because HF is a stronger acid than HCN (K ≈ 1.8 × 10⁶)',
        'Reactant-favored, because HCN is the stronger acid',
        'Reactant-favored, because F⁻ is a stronger base than CN⁻',
        'Neither — K = 1 for every proton transfer'
      ],
      correct: 0,
      difficulty: 'M',
      explanation:
        'Compare the acids on each side: HF (Ka 7.2 × 10⁻⁴) is far stronger than HCN (Ka 4.0 × 10⁻¹⁰). The stronger acid gives its proton to the stronger base (CN⁻), producing the weaker acid (HCN) and weaker base (F⁻), so products are favored.\nK = Ka(HF) / Ka(HCN) = 7.2 × 10⁻⁴ / 4.0 × 10⁻¹⁰ = 1.8 × 10⁶.\nB and C reverse the strengths (CN⁻ is the stronger base: Kb 2.5 × 10⁻⁵ vs 1.4 × 10⁻¹¹ for F⁻). D is false — K depends on the relative strengths.'
    },
    {
      type: 'mcq',
      source: 'New',
      q: 'An aqueous solution of NH₄F is (Ka of NH₄⁺ = 5.6 × 10⁻¹⁰; Kb of F⁻ = 1.4 × 10⁻¹¹):',
      choices: [
        'neutral, because both ions come from weak parents and cancel exactly',
        'slightly acidic, because Ka of NH₄⁺ is larger than Kb of F⁻',
        'slightly basic, because F⁻ is a base',
        'strongly basic, because NH₄⁺ produces OH⁻'
      ],
      correct: 1,
      difficulty: 'H',
      explanation:
        'Both ions react with water: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ (Ka = 5.6 × 10⁻¹⁰) and F⁻ + H₂O ⇌ HF + OH⁻ (Kb = 1.4 × 10⁻¹¹). Ka is about 40 times larger than Kb, so more H₃O⁺ is made than OH⁻ → slightly acidic (pH ≈ 6.2).\nWarning: the lecture practice table (slide 40) lists NH₄F as "Basic"; the Ka vs Kb comparison shows that entry is wrong. A ignores that the two constants differ; C looks only at the anion; D is backwards — NH₄⁺ is an acid.'
    },
    {
      type: 'mcq',
      source: 'New',
      q: 'Rank the hypohalous acids HOCl, HOBr and HOI from weakest to strongest.',
      choices: ['HOCl < HOBr < HOI', 'HOI < HOBr < HOCl', 'HOBr < HOI < HOCl', 'They are equal, since each has one O atom'],
      correct: 1,
      difficulty: 'M',
      explanation:
        'Same number of O atoms, so compare the central atom Y in H–O–Y: the more electronegative Y pulls electron density from O–H and stabilizes the anion. Electronegativity Cl > Br > I, so HOI < HOBr < HOCl (Ka 2.3 × 10⁻¹¹ < 2.5 × 10⁻⁹ < 3.5 × 10⁻⁸).\nA reverses the trend (that would be the binary-acid size trend misapplied). D ignores the electronegativity rule.'
    },
    {
      type: 'mcq',
      source: 'New',
      q: 'Which of these carboxylic acids is the strongest acid?',
      choices: ['CH₃CO₂H', 'ClCH₂CO₂H', 'Cl₂CHCO₂H', 'Cl₃CCO₂H', 'CH₃CH₂CO₂H'],
      correct: 3,
      difficulty: 'E',
      explanation:
        'Electronegative Cl atoms pull electron density toward themselves through the molecule (inductive effect), making the O–H bond more polar and stabilizing the carboxylate anion. Three Cl’s pull hardest: trichloroacetic acid (pKa 0.7, Ka ≈ 0.3) ≫ dichloro (1.49) > chloro (2.85) > acetic (4.74) > propanoic (Ka 1.3 × 10⁻⁵, the weakest here).'
    },
    {
      type: 'mcq',
      source: 'New',
      q: 'In the reaction BF₃ + :NH₃ → F₃B←NH₃, which statement is correct?',
      choices: [
        'BF₃ is the Lewis base because its F atoms have lone pairs',
        'NH₃ is the Lewis acid because it gains a new bond',
        'BF₃ is the Lewis acid (B has an empty orbital that accepts N’s lone pair) and NH₃ is the Lewis base',
        'This is a Brønsted–Lowry reaction because NH₃ is a base'
      ],
      correct: 2,
      difficulty: 'M',
      explanation:
        'Boron in BF₃ has only 6 valence electrons and an empty p orbital, so it ACCEPTS an electron pair (Lewis acid). NH₃ DONATES its lone pair (Lewis base). The product is an adduct joined by a coordinate covalent bond.\nA: F lone pairs are not what forms the new bond. B reverses the roles. D: no proton moves, so this is NOT a Brønsted–Lowry reaction — that is exactly why the Lewis definition is needed.'
    },
    {
      type: 'mcq',
      source: 'New',
      q: 'What are the conjugate base and the conjugate acid of HPO₄²⁻, respectively?',
      choices: ['PO₄³⁻ and H₂PO₄⁻', 'H₂PO₄⁻ and PO₄³⁻', 'PO₄³⁻ and H₃PO₄', 'H₃PO₄ and PO₄³⁻'],
      correct: 0,
      difficulty: 'E',
      explanation:
        'Conjugate base = remove one H⁺ (charge −1): HPO₄²⁻ → PO₄³⁻.\nConjugate acid = add one H⁺ (charge +1): HPO₄²⁻ → H₂PO₄⁻.\nB swaps them. C and D involve H₃PO₄, which differs from HPO₄²⁻ by TWO protons — not a conjugate partner. (HPO₄²⁻ is amphiprotic.)'
    },
    {
      type: 'tf',
      source: 'New',
      q: 'A 1.0 × 10⁻⁴ M HCl solution has a lower pH than a 0.10 M acetic acid solution (Ka = 1.8 × 10⁻⁵).',
      correct: 1,
      difficulty: 'M',
      explanation:
        'False. 1.0 × 10⁻⁴ M HCl (strong): pH = −log(1.0 × 10⁻⁴) = 4.00.\n0.10 M acetic acid (weak): [H₃O⁺] = √(1.8 × 10⁻⁵ × 0.10) = 1.34 × 10⁻³ M → pH 2.87.\nThe weak acid has the LOWER pH because it is 1000 times more concentrated. Strength (fraction ionized) is not the same as concentration.'
    },
    {
      type: 'mcq',
      source: 'New',
      q: 'Equal numbers of moles of HCl and NH₃ are mixed in water. The solution then contains mainly ___ and is ___.',
      choices: ['Na⁺ and Cl⁻; neutral', 'NH₄⁺ and Cl⁻; acidic (pH < 7)', 'NH₄⁺ and Cl⁻; basic (pH > 7)', 'unreacted NH₃ and HCl; neutral'],
      correct: 1,
      difficulty: 'M',
      explanation:
        'Strong acid + weak base: H₃O⁺ + NH₃ → NH₄⁺ + H₂O goes to completion, leaving NH₄⁺ and Cl⁻ (Table 16.4, slide 48). Cl⁻ is neutral, but NH₄⁺ is a weak acid (Ka = 5.6 × 10⁻¹⁰), so pH < 7.\nA has no source of Na⁺. C forgets that NH₄⁺ is acidic. D: a strong acid does not coexist with a base — they react.'
    },
    {
      type: 'short',
      source: 'New',
      q: 'Acetic acid, CH₃CO₂H, has four H atoms. Explain why only one of them is acidic, and why trichloroacetic acid (Cl₃CCO₂H, Ka ≈ 0.3) is a much stronger acid than acetic acid (Ka = 1.8 × 10⁻⁵).',
      answer:
        'Only the H bonded to oxygen is acidic. The O–H bond is polar (O is much more electronegative than H), so the H carries a partial positive charge and is pulled away by a water molecule; C–H bonds are nearly nonpolar and are not broken in water. After the H⁺ leaves, the carboxylate anion CH₃CO₂⁻ is stabilized by resonance — the negative charge is shared equally by the two oxygens — which makes ionization more favorable.\nIn trichloroacetic acid, the three very electronegative Cl atoms withdraw electron density from the rest of the molecule (inductive effect). This makes the O–H bond even more polar (the H more positive) and further stabilizes the negative charge of the carboxylate anion, so the acid ionizes much more: Ka rises from 1.8 × 10⁻⁵ to about 0.3 (pKa 4.74 → 0.7).',
      keyPoints: [
        'Only the O–H hydrogen is acidic (polar bond); C–H bonds are not',
        'Carboxylate anion is resonance-stabilized (charge shared by two O)',
        'Cl atoms withdraw electron density (inductive effect)',
        'More polar O–H and more stable anion → larger Ka'
      ],
      difficulty: 'M',
      explanation: 'Slides 67–69: "The carboxylate anion is stabilized by resonance"; "Cl withdraws electrons from the rest of the molecule. This makes the O—H bond highly polar."'
    },
    {
      type: 'essay',
      source: 'New',
      q: 'ESSAY: Compare the Arrhenius, Brønsted–Lowry and Lewis definitions of acids and bases. Give each definition with an example reaction, classify NH₃, Al³⁺ and BF₃ under each definition where possible, and explain why each definition is broader than the one before it.',
      answer:
        'Arrhenius: an acid increases [H⁺] in water and a base increases [OH⁻] in water (HCl → H⁺ + Cl⁻; NaOH → Na⁺ + OH⁻). It is limited to aqueous solutions and, in its classic form, to bases that contain OH.\nBrønsted–Lowry: an acid is a proton donor and a base a proton acceptor; every reaction is a proton transfer that creates two conjugate acid–base pairs (NH₃ + H₂O ⇌ NH₄⁺ + OH⁻; HNO₃ + H₂O → H₃O⁺ + NO₃⁻). It is broader because the base need not contain OH (NH₃, F⁻, CO₃²⁻) and the solvent need not be water; it also explains amphiprotic species such as water.\nLewis: an acid accepts an electron pair and a base donates one, forming a coordinate covalent bond in an adduct (H⁺ + :NH₃ → NH₄⁺; BF₃ + :NH₃ → F₃B←NH₃; Cu²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺). Every Brønsted base uses a lone pair to take H⁺, so it is a Lewis base, and H⁺ itself is a Lewis acid — but Lewis also includes acids with no H at all.\nClassification: NH₃ — not a classic Arrhenius base (no OH, although it does raise [OH⁻] weakly), a weak Brønsted–Lowry base, and a Lewis base (lone pair on N; a ligand). Al³⁺ — not an Arrhenius or Brønsted acid by itself (no H to donate), but a Lewis acid (accepts pairs from water to form [Al(H₂O)₆]³⁺; the hydrated ion is then a Brønsted acid). BF₃ — only a Lewis acid (empty orbital on B). Thus Arrhenius ⊂ Brønsted–Lowry ⊂ Lewis.',
      keyPoints: [
        'Correct definitions: H⁺/OH⁻ in water; proton donor/acceptor; electron-pair acceptor/donor',
        'An example reaction for each definition',
        'NH₃: weak Brønsted base and Lewis base (not a classic Arrhenius hydroxide base)',
        'Al³⁺ and BF₃: Lewis acids only (no transferable H⁺)',
        'Explains the nesting Arrhenius ⊂ Brønsted–Lowry ⊂ Lewis'
      ],
      difficulty: 'H',
      explanation: 'A strong essay states each definition precisely, gives a reaction, classifies all three species and explains the nesting.'
    },
    {
      type: 'essay',
      source: 'New',
      q: 'ESSAY: Explain how to predict whether an aqueous salt solution is acidic, basic or neutral. Apply your method to NaCl, NH₄Br, NaCH₃CO₂, KHCO₃, NaHSO₄ and Al(NO₃)₃, writing a hydrolysis equation for each ion that reacts with water. Then show how to calculate the pH of 0.10 M NaCH₃CO₂ (Ka of acetic acid = 1.8 × 10⁻⁵).',
      answer:
        'Method: a salt dissolves into its cation and anion, and each ion is judged separately. Anions that are conjugate bases of strong acids (Cl⁻, Br⁻, I⁻, NO₃⁻, ClO₄⁻) and cations of strong bases (Group 1, Ca²⁺, Sr²⁺, Ba²⁺) do not react with water (neutral). Anions of weak acids are basic (A⁻ + H₂O ⇌ HA + OH⁻). NH₄⁺ and small highly charged hydrated metal ions are acidic. Amphiprotic anions are acidic if Ka > Kb and basic if Kb > Ka. If both ions react, compare Ka of the cation with Kb of the anion.\nNaCl: both ions neutral → neutral.\nNH₄Br: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺; Br⁻ neutral → acidic.\nNaCH₃CO₂: CH₃CO₂⁻ + H₂O ⇌ CH₃CO₂H + OH⁻; Na⁺ neutral → basic.\nKHCO₃: HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻ dominates (Kb 2.4 × 10⁻⁸ > Ka 4.8 × 10⁻¹¹) → basic.\nNaHSO₄: HSO₄⁻ + H₂O ⇌ SO₄²⁻ + H₃O⁺ (Ka 1.2 × 10⁻²) → acidic.\nAl(NO₃)₃: [Al(H₂O)₆]³⁺ + H₂O ⇌ [Al(H₂O)₅OH]²⁺ + H₃O⁺; NO₃⁻ neutral → acidic.\npH of 0.10 M NaCH₃CO₂: Kb = Kw/Ka = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰. ICE: 0.10 − x, x, x; 0.10 ≥ 100 Kb so x² = 5.6 × 10⁻¹⁰ × 0.10 = 5.6 × 10⁻¹¹, x = [OH⁻] = 7.5 × 10⁻⁶ M. pOH = 5.13, pH = 14.00 − 5.13 = 8.87 (basic, as predicted).',
      keyPoints: [
        'Split into ions; classify each (strong-parent ions neutral, weak-acid anions basic, NH₄⁺/metal ions acidic)',
        'Amphiprotic anions: compare Ka and Kb (HCO₃⁻ basic, HSO₄⁻ acidic)',
        'Correct hydrolysis equations for NH₄⁺, CH₃CO₂⁻, HCO₃⁻, HSO₄⁻, [Al(H₂O)₆]³⁺',
        'Kb = Kw/Ka = 5.6 × 10⁻¹⁰, ICE with x = [OH⁻]',
        'pOH 5.13 → pH 8.87'
      ],
      difficulty: 'H',
      explanation: 'This essay strings together the salt-prediction recipe and a weak-base ICE calculation — the two skills the final most often combines.'
    }
  ]
};
