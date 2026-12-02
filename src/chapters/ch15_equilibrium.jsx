import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic } from '../components/Visual.jsx';

// ---------- small inline diagrams / helpers for this chapter ----------

const AX = '#334155';
const BLUE = '#0284c7';
const ROSE = '#e11d48';
const GREEN = '#059669';

/** ICE table. rows = [['I', ...], ['C', ...], ['E', ...]] */
function Ice({ eq, cols, rows, caption }) {
  const cell = 'px-3 py-1.5 border border-slate-200 text-center';
  return (
    <div className="overflow-x-auto my-3">
      {eq && <div className="text-sm font-mono text-center mb-1 text-slate-800">{eq}</div>}
      <table className="min-w-full text-sm border border-slate-200">
        <thead className="bg-slate-100">
          <tr>
            <th className={cell}>(M)</th>
            {cols.map((c, i) => <th key={i} className={cell}>{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 ? 'bg-slate-50' : 'bg-white'}>
              {r.map((c, j) => <td key={j} className={cell + (j === 0 ? ' font-semibold' : '')}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <div className="text-xs text-slate-500 mt-1 italic">{caption}</div>}
    </div>
  );
}

/** Forward rate falls, reverse rate rises, they meet: dynamic equilibrium */
function RateConvergeGraph({ maxWidth = 460 }) {
  const W = 460, H = 270, x0 = 60, y0 = 220, x1 = 440, y1 = 30;
  const X = (t) => x0 + t * (x1 - x0);
  const Y = (r) => y0 - r * (y0 - y1);
  const tau = 0.16, req = 0.42, r0 = 0.92, te = 0.62;
  const f = [], b = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const e = Math.exp(-t / tau);
    f.push(`${X(t).toFixed(1)},${Y(req + (r0 - req) * e).toFixed(1)}`);
    b.push(`${X(t).toFixed(1)},${Y(req * (1 - e)).toFixed(1)}`);
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Forward and reverse reaction rates converge at equilibrium">
      <rect x={X(te)} y={y1} width={x1 - X(te)} height={y0 - y1} fill="#ecfdf5" />
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      <text x={(x0 + x1) / 2} y={y0 + 30} textAnchor="middle" fontSize="12" fill={AX}>Time →</text>
      <text x={x0 - 30} y={(y0 + y1) / 2} textAnchor="middle" fontSize="12" fill={AX} transform={`rotate(-90 ${x0 - 30} ${(y0 + y1) / 2})`}>Reaction rate</text>
      <path d={'M' + f.join(' L')} fill="none" stroke={BLUE} strokeWidth="2.5" />
      <path d={'M' + b.join(' L')} fill="none" stroke={ROSE} strokeWidth="2.5" />
      <text x={X(0.03)} y={Y(0.97)} fontSize="11" fill={BLUE} fontWeight="600">forward rate (reactants get used up → it slows)</text>
      <text x={X(0.13)} y={Y(0.07)} fontSize="11" fill={ROSE} fontWeight="600">reverse rate (products build up → it speeds up)</text>
      <line x1={X(te)} y1={y0} x2={X(te)} y2={y1} stroke={GREEN} strokeDasharray="5 4" />
      <text x={X(te) + 6} y={Y(0.82)} fontSize="11" fill={GREEN} fontWeight="700">equilibrium: Rf = Rr</text>
      <text x={X(te) + 6} y={Y(0.82) + 15} fontSize="10" fill={GREEN}>both reactions still running;</text>
      <text x={X(te) + 6} y={Y(0.82) + 28} fontSize="10" fill={GREEN}>no NET change in amounts</text>
    </svg>
  );
}

/** Exam 2 Q8 figure: A + B ⇌ C concentration vs time (re-drawn from the exam) */
function ExamQ8Graph({ maxWidth = 520 }) {
  const W = 520, H = 330, x0 = 60, y0 = 280, x1 = 500, y1 = 50;
  const X = (t) => x0 + (t / 20) * (x1 - x0);
  const Y = (c) => y0 - (c / 5) * (y0 - y1);
  const k = Math.log(3);
  const a = [], c = [];
  for (let i = 0; i <= 200; i++) {
    const t = i / 10;
    const e = Math.exp(-k * t);
    a.push(`${X(t).toFixed(1)},${Y(1 + 3 * e).toFixed(1)}`);
    c.push(`${X(t).toFixed(1)},${Y(3 - 3 * e).toFixed(1)}`);
  }
  const ticks = Array.from({ length: 21 }, (_, i) => i);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Concentration versus time for A + B ⇌ C">
      <text x={(x0 + x1) / 2} y={18} textAnchor="middle" fontSize="13" fontWeight="700" fill={AX}>A + B ⇌ C</text>
      <text x={(x0 + x1) / 2} y={36} textAnchor="middle" fontSize="11" fill={AX}>K = 3.0054 1/M</text>
      {[1, 2, 3, 4, 5].map((v) => <line key={v} x1={x0} x2={x1} y1={Y(v)} y2={Y(v)} stroke="#e2e8f0" />)}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={X(t)} x2={X(t)} y1={y0} y2={y0 + 4} stroke={AX} />
          {t % 2 === 0 && <text x={X(t)} y={y0 + 16} fontSize="10" textAnchor="middle" fill={AX}>{t}</text>}
        </g>
      ))}
      {[0, 1, 2, 3, 4, 5].map((v) => <text key={v} x={x0 - 8} y={Y(v) + 4} fontSize="10" textAnchor="end" fill={AX}>{v}</text>)}
      <text x={(x0 + x1) / 2} y={y0 + 36} textAnchor="middle" fontSize="12" fill={AX}>Time (sec)</text>
      <text x={x0 - 32} y={(y0 + y1) / 2} textAnchor="middle" fontSize="12" fill={AX} transform={`rotate(-90 ${x0 - 32} ${(y0 + y1) / 2})`}>M</text>
      <path d={'M' + a.join(' L')} fill="none" stroke={BLUE} strokeWidth="2.5" />
      <path d={'M' + c.join(' L')} fill="none" stroke="#7c3aed" strokeWidth="2.5" />
      <text x={X(12)} y={Y(3) - 8} fontSize="11" fill="#7c3aed" fontWeight="600">[C] = 3.0007 M</text>
      <text x={X(12)} y={Y(1) - 8} fontSize="11" fill={BLUE} fontWeight="600">[A] = 0.9992 M, [B] = 0.9992 M</text>
    </svg>
  );
}

/** Q slides toward K */
function QKLine({ maxWidth = 560 }) {
  return (
    <svg viewBox="0 0 560 200" width="100%" style={{ maxWidth }} role="img" aria-label="Comparing Q with K predicts the direction of shift">
      <defs>
        <marker id="qkB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={BLUE} /></marker>
        <marker id="qkR" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={ROSE} /></marker>
      </defs>
      <line x1="30" y1="70" x2="530" y2="70" stroke={AX} strokeWidth="2" />
      <text x="30" y="56" fontSize="11" fill={AX}>Q small (too little product)</text>
      <text x="530" y="56" textAnchor="end" fontSize="11" fill={AX}>Q big (too much product)</text>
      <line x1="280" y1="50" x2="280" y2="90" stroke={GREEN} strokeWidth="3" />
      <text x="280" y="40" textAnchor="middle" fontSize="14" fontWeight="700" fill={GREEN}>K</text>
      <line x1="60" y1="108" x2="262" y2="108" stroke={BLUE} strokeWidth="2.5" markerEnd="url(#qkB)" />
      <text x="160" y="132" textAnchor="middle" fontSize="12" fontWeight="700" fill={BLUE}>Q &lt; K</text>
      <text x="160" y="148" textAnchor="middle" fontSize="11" fill={BLUE}>reaction runs RIGHT (forward),</text>
      <text x="160" y="162" textAnchor="middle" fontSize="11" fill={BLUE}>making products until Q = K</text>
      <line x1="500" y1="108" x2="298" y2="108" stroke={ROSE} strokeWidth="2.5" markerEnd="url(#qkR)" />
      <text x="400" y="132" textAnchor="middle" fontSize="12" fontWeight="700" fill={ROSE}>Q &gt; K</text>
      <text x="400" y="148" textAnchor="middle" fontSize="11" fill={ROSE}>reaction runs LEFT (reverse),</text>
      <text x="400" y="162" textAnchor="middle" fontSize="11" fill={ROSE}>making reactants until Q = K</text>
      <text x="280" y="190" textAnchor="middle" fontSize="12" fontWeight="700" fill={GREEN}>Q = K → already at equilibrium, no net change</text>
    </svg>
  );
}

/** Summary table of Le Chatelier stresses, reused in Key Review */
function StressTable() {
  return (
    <Table
      headers={['Stress', 'Which way it shifts', 'Does K change?']}
      rows={[
        ['Add a reactant / remove a product', 'Right (toward products)', 'No'],
        ['Add a product / remove a reactant', 'Left (toward reactants)', 'No'],
        ['Add or remove a pure solid or pure liquid', 'No shift', 'No'],
        ['Decrease volume (= increase pressure)', 'Toward FEWER moles of gas', 'No'],
        ['Increase volume (= decrease pressure)', 'Toward MORE moles of gas', 'No'],
        ['Equal moles of gas on both sides, change volume', 'No shift', 'No'],
        ['Add inert gas (Ar) at constant volume', 'No shift', 'No'],
        ['Raise T, endothermic (ΔH > 0, heat is a reactant)', 'Right', 'Yes, K increases'],
        ['Raise T, exothermic (ΔH < 0, heat is a product)', 'Left', 'Yes, K decreases'],
        ['Add a catalyst', 'No shift (just gets there faster)', 'No']
      ]}
    />
  );
}

export default {
  id: 15,
  label: 'Ch 15',
  longLabel: 'Chapter 15',
  title: 'Principles of Chemical Reactivity: Equilibria',
  subtitle: 'Dynamic equilibrium, K and Q, Kc ↔ Kp, ICE tables and Le Chatelier’s principle',
  objective:
    'Chapter 15 is about reactions that do not go to completion: they run forward and backward until the two rates match and the amounts stop changing. You need to write K expressions (leaving out solids and liquids), convert Kc ↔ Kp, read what the size of K means, use Q to predict which way a reaction goes, manipulate K for reversed/multiplied/added reactions, solve ICE-table problems both ways (K from data and concentrations from K), and predict Le Chatelier shifts. Exam 2 spent 19 of its 41 questions (57 points) on this chapter and Quiz 2 was entirely Chapter 15, so expect these exact question styles on the cumulative final.',
  blocks: [
    // ------------------------------------------------------------------ 1
    {
      id: 'dynamic-equilibrium',
      title: 'What equilibrium is (and what it is not)',
      subtitle: 'Dynamic and reversible: forward rate = reverse rate, concentrations constant but NOT equal',
      images: [
        {
          src: 'ch15_equilibrium/15a_equilibrium_established_slide006.png',
          alt: 'Graph of [H2], [I2] and [HI] versus time for H2 + I2 ⇌ 2HI; the curves level off after about 115 minutes, marked equilibrium established',
          caption: 'Lecture slide 6 — [H₂] and [I₂] fall, [HI] rises, then all three go flat: equilibrium is established (red dashed line), long after the curves cross.'
        },
        {
          src: 'ch15_equilibrium/15a_rates_equal_kf_kr_slide009.png',
          alt: 'Slide showing Rf = Rr, kf[A] = kr[B], rearranged to [B]/[A] = kf/kr = a constant',
          caption: 'Lecture slide 9 — at equilibrium Rf = Rr, so kf[A] = kr[B] and [B]/[A] = kf/kr = a constant. That constant is the equilibrium constant K.'
        }
      ],
      content: (
        <>
          <p>
            Almost every reaction is <strong>reversible</strong>: as soon as some product forms, the products can collide and react to re-form the
            reactants. We show this with a double arrow, ⇌. Take H₂(g) + I₂(g) ⇌ 2HI(g). At the start there is only H₂ and I₂, so only the
            <strong> forward reaction</strong> (left → right) can happen, and it is fast because the reactant concentrations are high. As H₂ and I₂ are used
            up the forward reaction slows down. Meanwhile HI is piling up, so the <strong>reverse reaction</strong> (2HI → H₂ + I₂) speeds up. Eventually
            the two rates become equal. From then on, every second the forward reaction makes exactly as much HI as the reverse reaction destroys,
            so the amounts of everything stop changing. That state is <strong>chemical equilibrium</strong>.
          </p>
          <Figure caption="The forward rate falls and the reverse rate rises until they are equal. After that point (green zone) the system is at equilibrium.">
            <RateConvergeGraph />
          </Figure>
          <p>
            Equilibrium is <strong>dynamic</strong>, not static. On the <em>macroscopic</em> level (what you can see or measure) nothing changes: the colour,
            pressure and concentrations stay constant. On the <em>molecular</em> level both reactions are still running at full tilt; they just cancel
            each other out (slide 4). That is why the instructor’s favourite question is “which statement is <em>always</em> true at equilibrium?”, and the
            answer is always “the forward and reverse rates are equal.”
          </p>
          <Eq label="[1]">At equilibrium:  Rate(forward) = Rate(reverse)   →   kf[A] = kr[B]   →   [B]/[A] = kf/kr = K</Eq>
          <p>
            Slide 9 shows where K comes from. For a simple A ⇌ B, the forward rate is kf[A] and the reverse rate is kr[B] (k = rate constant from
            Chapter 14). Setting them equal and rearranging gives [B]/[A] = kf/kr. Both rate constants are fixed at a given temperature, so their ratio
            is a constant: the <strong>equilibrium constant, K</strong>. Notice kf ≠ kr and [A] ≠ [B] in general (slide 8). The rates match, not the
            concentrations.
          </p>
          <Table
            headers={['Statement about a system at equilibrium', 'True?', 'Why']}
            rows={[
              ['The forward and reverse reaction rates are equal', '✅ Always', 'This is the definition of dynamic equilibrium (Rf = Rr).'],
              ['Concentrations of reactants and products are constant', '✅ Always', 'Equal rates mean no net change.'],
              ['Concentrations of reactants and products are equal', '❌ Not in general', 'They settle wherever K says. On slide 5, [HI] ≈ 0.027 M while [H₂] ≈ 0.0035 M.'],
              ['The forward (or reverse) reaction has stopped', '❌ Never', 'Both keep running; it is dynamic.'],
              ['[products]/[reactants] = 1', '❌ Not in general', 'The ratio (with exponents) equals K, and K is rarely exactly 1 (Quiz 2 Q1).'],
              ['Equilibrium can be reached from either direction', '✅', 'Start with only reactants or only products; you end at the same K (cobalt chloride pink ⇌ blue, slide 7).']
            ]}
          />
          <Callout kind="warn" title="Trap: the crossing point is NOT equilibrium">
            On a concentration-vs-time graph the reactant and product curves often cross. At the crossing the concentrations are momentarily
            <em> equal</em>, but they are still changing, so the system is not at equilibrium yet. Equilibrium begins where <strong>every curve becomes
            flat</strong> (slope = 0) and stays flat. On slide 5 the curves cross at about 20 min but equilibrium is not reached until about 115 min. On
            Exam 2 Q8 the curves cross at 1 s (distractor) and the answer is 7.5 s, where both curves have levelled off.
          </Callout>
          <p className="font-semibold mt-2">Homogeneous vs heterogeneous equilibria (study guide term)</p>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>Homogeneous equilibrium</strong>: every species is in the same phase, e.g. all gases (H₂ + I₂ ⇌ 2HI) or all aqueous (Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺).</li>
            <li><strong>Heterogeneous equilibrium</strong>: more than one phase is involved, e.g. CaCO₃(s) ⇌ CaO(s) + CO₂(g), or a solid dissolving: Ag₂SO₄(s) ⇌ 2Ag⁺(aq) + SO₄²⁻(aq). These are exactly the reactions where you must leave pure solids and liquids out of K (next block).</li>
          </ul>
          <ExamTip>
            Exam 2 Q1 asked what is <em>always</em> true at equilibrium (rates equal). Exam 2 Q8 gave a concentration-vs-time graph and asked when
            equilibrium is established (where the curves go flat, 7.5 s, not where they cross at 1 s). Quiz 2 Q1 was a statements question: “forward and
            reverse rates are equal” is true; “products ÷ reactants equals one” is false; and “if Q &gt; K, reactants convert to products” is false (it is
            the other way around).
          </ExamTip>
          <Mnemonic title="Dynamic equilibrium" means="Equilibrium = equal RATES (forward = reverse), both reactions still running; amounts constant but NOT equal.">
            Equilibrium isn’t when the sex stops. It’s when both partners are going at exactly the same rate. The bed is still rocking, the totals just
            stop changing. And matching pace doesn’t mean matching size: equal <em>rates</em>, not equal <em>amounts</em>.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'writing-k',
      title: 'Writing the equilibrium-constant expression (law of mass action)',
      subtitle: 'Products over reactants, coefficients become exponents, leave out solids, pure liquids and solvent water',
      images: [
        {
          src: 'ch15_equilibrium/15b_general_K_expression_slide010.png',
          alt: 'For aA + bB ⇌ cC + dD, K = [C]^c[D]^d / [A]^a[B]^b = [Products]/[Reactants]; K > 1 product favored, K < 1 reactant favored',
          caption: 'Lecture slide 10 — the general expression K = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ, products over reactants.'
        },
        {
          src: 'ch15_equilibrium/15b_rules_for_writing_K_slide013.png',
          alt: 'Rules for writing K: include gases and solutions; exclude solids, pure liquids, water; K has no units; each concentration raised to its coefficient',
          caption: 'Lecture slide 13 — the rules: include gases and solutions, exclude solids, pure liquids and water. K has no units.'
        }
      ],
      content: (
        <>
          <p>
            The <strong>law of mass action</strong> says that for any reaction at equilibrium, a particular ratio of concentrations always comes out to the
            same number at a given temperature. That number is the <strong>equilibrium constant, K</strong>. Square brackets mean molar concentration
            (mol/L) <em>at equilibrium</em>. For the general reaction aA + bB ⇌ cC + dD (lowercase letters = balancing coefficients):
          </p>
          <Eq label="[2]" note="Master equation sheet: Kc = [Products]/[Reactants], each raised to its stoichiometric coefficient">
            Kc = [C]ᶜ [D]ᵈ / ( [A]ᵃ [B]ᵇ )
          </Eq>
          <p className="font-semibold">Five rules (slides 12–13)</p>
          <ol className="list-decimal ml-6 text-sm space-y-1">
            <li><strong>Products on top, reactants on the bottom.</strong> Which side is which depends on how the equation is written.</li>
            <li><strong>Each coefficient becomes an exponent</strong> on that species’ bracket. 2 HI → [HI]². Never put the coefficient inside the bracket ([2HI] is wrong) and never multiply by it (2[HI] is wrong).</li>
            <li><strong>Multiply the terms, never add them.</strong> [Fe³⁺][SCN⁻], not [Fe³⁺] + [SCN⁻].</li>
            <li><strong>Include gases (g) and dissolved species (aq). Leave out pure solids (s), pure liquids (l) and water when it is the solvent.</strong> If nothing is left on one side, write 1 there.</li>
            <li><strong>K has no units</strong> in this course, and its value depends only on the particular reaction and the <strong>temperature</strong>.</li>
          </ol>
          <Table
            headers={['Reaction', 'K expression', 'What to notice']}
            rows={[
              ['H₂(g) + I₂(g) ⇌ 2HI(g)', 'K = [HI]² / ([H₂][I₂])', 'Coefficient 2 → exponent 2 (slide 11)'],
              ['CH₄(g) + 2O₂(g) ⇌ CO₂(g) + 2H₂O(g)', 'K = [CO₂][H₂O]² / ([CH₄][O₂]²)', 'Water is a GAS here, so it stays in (Exam 2 Q5)'],
              ['Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq)', 'K = [FeSCN²⁺] / ([Fe³⁺][SCN⁻])', 'Multiply in the denominator (Exam 2 Q4)'],
              ['Al³⁺(aq) + 4OH⁻(aq) ⇌ Al(OH)₄⁻(aq)', 'K = [Al(OH)₄⁻] / ([Al³⁺][OH⁻]⁴)', 'Exponent 4 on OH⁻ (Quiz 2 Q4)'],
              ['S(s) + O₂(g) ⇌ SO₂(g)', 'K = [SO₂] / [O₂]', 'Solid S left out (slide 14)'],
              ['NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)', 'K = [NH₄⁺][OH⁻] / [NH₃]', 'Liquid water left out (slide 16)'],
              ['4Al(s) + 3O₂(g) ⇌ 2Al₂O₃(s)', 'K = 1 / [O₂]³', 'Both solids gone; only O₂ survives (Quiz 2 Q3)'],
              ['Co₂(CO₃)₃(s) ⇌ 2Co³⁺(aq) + 3CO₃²⁻(aq)', 'K = [Co³⁺]²[CO₃²⁻]³', 'Nothing on the bottom: the solid is left out (bank)']
            ]}
          />
          <p className="font-semibold mt-2">Why pure solids and liquids are left out (Exam 2 Q11 was this exact short answer)</p>
          <p>
            K relates <em>concentrations</em> that can change. The “concentration” of a pure solid or pure liquid is just its density divided by its molar
            mass, which is fixed no matter how much of it is in the flask. A big lump of CaCO₃ and a small lump have the same mol/L inside the solid. Since
            that number never changes during the reaction, it gets folded into the value of K itself. Experiments confirm it: equilibrium concentrations of
            the other species do not depend on how much solid is present (slide 15). Water as the <em>solvent</em> is about 55.5 M and barely changes when a
            tiny amount reacts, so it is left out for the same reason. But H₂O(g) in a gas reaction is an ordinary gas and stays in.
          </p>
          <Worked
            title="Worked example — write K, then work backwards from K"
            steps={[
              'Co₂(CO₃)₃(s) ⇌ 2Co³⁺(aq) + 3CO₃²⁻(aq). Products: Co³⁺ with exponent 2 and CO₃²⁻ with exponent 3. Reactant: a solid → left out (denominator = 1).',
              'K = [Co³⁺]²[CO₃²⁻]³. (Not [2Co³⁺][3CO₃²⁻], not (2[Co³⁺]²)(3[CO₃²⁻]³), and the solid never goes in the denominator.)',
              'Backwards: K = [Pb²⁺][F⁻]². Both ions are on top, so both are products, Pb²⁺ with coefficient 1 and F⁻ with coefficient 2.',
              'There is no denominator, so the reactant must be a pure solid: PbF₂(s). Check the charges balance: Pb²⁺ + 2F⁻ is neutral PbF₂.',
              'Reaction: PbF₂(s) ⇌ Pb²⁺(aq) + 2F⁻(aq). (The reverse, Pb²⁺ + 2F⁻ ⇌ PbF₂(s), would give K = 1/([Pb²⁺][F⁻]²).)'
            ]}
            answer="K = [Co³⁺]²[CO₃²⁻]³  ·  PbF₂(s) ⇌ Pb²⁺(aq) + 2F⁻(aq)"
          />
          <Callout kind="danger" title="The three ways people lose easy points here">
            (1) Coefficient inside the bracket: [2O₂]² is wrong; write [O₂]². (2) Adding instead of multiplying: [Fe³⁺] + [SCN⁻] is wrong. (3) Upside
            down: reactants on top gives 1/K, not K. Exam 2 Q4 and Q5 had a distractor for every one of these.
          </Callout>
          <Callout kind="info" title="Quiz 2 Q3 wording quirk">
            The stem says “two of the reactants are in a solid phase” for 4Al(s) + 3O₂(g) ⇌ 2Al₂O₃(s). Really only one reactant (Al) is solid; the other
            solid, Al₂O₃, is a product. It doesn’t matter: both solids are left out, so K = 1/[O₂]³.
          </Callout>
          <ExamTip>
            Writing K showed up on Exam 2 Q4 (FeSCN²⁺), Q5 (CH₄ combustion), and Q11 (short answer: why solids and liquids are left out), on Quiz 2 Q3
            (Al/Al₂O₃) and Q4 (Al(OH)₄⁻), and three times in the question bank (statements about K, Co₂(CO₃)₃, and “which equation matches
            K = [Pb²⁺][F⁻]²”). These are free points if you follow the five rules.
          </ExamTip>
          <Mnemonic title="Who gets into K" means="Only (g) and (aq) appear in K; pure (s), pure (l) and solvent water are left out.">
            Gases and aqueous ions are the ones who Get Action: they’re in the expression. Solids and liquids stay Solo and Lonely, permanently
            left out of the K party. Solvent water is the sober friend holding everyone’s drinks; it doesn’t count either.
          </Mnemonic>
          <Mnemonic title="Coefficients are exponents" means="A coefficient becomes a POWER on the bracket, never a multiplier and never inside it.">
            Coefficients go UP, not in. A coefficient is how many times that species gets “raised”. 2NO means [NO]², not [2NO] and not 2[NO]. You don’t
            stuff the number inside; you put it on top.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'kc-kp',
      title: 'Kc vs Kp, and converting with Kp = Kc(RT)^Δn',
      subtitle: 'Concentrations vs partial pressures; Δn counts moles of GAS only',
      images: [
        {
          src: 'ch15_equilibrium/15c_Kp_expression_slide018.png',
          alt: 'Kp for H2 + I2 ⇌ 2HI is P_HI^2 / (P_H2 × P_I2); Kc and Kp differ when moles of gaseous reactants and products differ',
          caption: 'Lecture slide 18 — Kp has the same form as Kc but uses partial pressures. Kc and Kp differ when the gas-mole counts differ.'
        },
        {
          src: 'ch15_equilibrium/15c_Kp_Kc_relationship_slide019.png',
          alt: 'Kp = Kc(RT)^Δn with R = 0.08206 L·atm/mol·K, T absolute temperature, Δn = mol gas product − mol gas reactant',
          caption: 'Lecture slide 19 — Kp = Kc(RT)^Δn, R = 0.08206 L·atm/(mol·K), Δn = (mol gas products) − (mol gas reactants).'
        }
      ],
      content: (
        <>
          <p>
            For a reaction involving gases you can describe the amounts two ways. <strong>Kc</strong> (c for concentration) uses molar concentrations in
            mol/L. <strong>Kp</strong> (p for pressure) uses the <strong>partial pressure</strong> of each gas in atm. The partial pressure is the share of
            the total pressure contributed by that one gas. The expression has exactly the same shape, just with P’s instead of brackets:
          </p>
          <Eq>H₂(g) + I₂(g) ⇌ 2HI(g)     Kc = [HI]² / ([H₂][I₂])     Kp = P(HI)² / (P(H₂) · P(I₂))</Eq>
          <p>
            <strong>Why are they related?</strong> From the ideal gas law, PV = nRT, so P = (n/V)RT = [gas]·RT. Every partial pressure is a concentration
            multiplied by RT. When you substitute, the RT factors cancel only if the top and bottom have the same total exponent, i.e. the same number of
            moles of gas on each side. Otherwise you are left with RT raised to the difference:
          </p>
          <Eq label="[3]" note="Master equation sheet. R = 0.08206 L·atm/(mol·K); T in kelvin (°C + 273)">Kp = Kc (RT)^Δn          Kc = Kp / (RT)^Δn</Eq>
          <Eq label="[4]">Δn = (moles of GAS on the product side) − (moles of GAS on the reactant side)</Eq>
          <Table
            headers={['Reaction', 'Gas moles (reactants → products)', 'Δn', 'Relationship']}
            rows={[
              ['N₂O₄(g) ⇌ 2NO₂(g)', '1 → 2', '+1', 'Kp = Kc(RT)  (Exam 2 Q6)'],
              ['PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)', '1 → 2', '+1', 'Kp = Kc(RT)  (Exam 2 Q13)'],
              ['COCl₂(g) ⇌ CO(g) + Cl₂(g)', '1 → 2', '+1', 'Kc = Kp/(RT)  (Quiz 2 Q7)'],
              ['C(s) + H₂O(g) ⇌ H₂(g) + CO(g)', '1 → 2 (solid C not counted)', '+1', 'Kp = Kc(RT)'],
              ['3O₂(g) ⇌ 2O₃(g)', '3 → 2', '−1', 'Kp = Kc/(RT)  (bank)'],
              ['2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', '3 → 2', '−1', 'Kp = Kc/(RT)'],
              ['N₂(g) + 3H₂(g) ⇌ 2NH₃(g)', '4 → 2', '−2', 'Kp = Kc(RT)⁻², so Kc = (RT)²·Kp  (bank)'],
              ['H₂(g) + I₂(g) ⇌ 2HI(g)', '2 → 2', '0', 'Kp = Kc'],
              ['N₂(g) + O₂(g) ⇌ 2NO(g)', '2 → 2', '0', 'Kp = Kc  (Exam 2 Q12)'],
              ['CH₄(g) + 2O₂(g) ⇌ CO₂(g) + 2H₂O(g)', '3 → 3', '0', 'Kp = Kc  (Quiz 2 Q6)']
            ]}
          />
          <Worked
            title="Worked example 1 — Exam 2 Q13: Kc → Kp"
            given="PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), Kc = 0.040 at 450 °C; R = 0.082 L·atm/(K·mol)"
            steps={[
              'Δn = (1 PCl₃ + 1 Cl₂) − (1 PCl₅) = 2 − 1 = +1',
              'T = 450 + 273 = 723 K',
              'RT = (0.082 L·atm/(K·mol))(723 K) = 59.29',
              'Kp = Kc(RT)^Δn = 0.040 × (59.29)¹ = 2.37',
              'Round to 2 sig figs (0.040 has two): Kp = 2.4. Since Δn > 0, Kp is bigger than Kc, which is a quick sanity check.'
            ]}
            answer="Kp = 2.4  (choice C)"
          />
          <Worked
            title="Worked example 2 — Quiz 2 Q7: Kp → Kc"
            given="COCl₂(g) ⇌ CO(g) + Cl₂(g), Kp = 6.5 × 10¹¹ at 298 K; R = 0.08206"
            steps={[
              'Δn = 2 − 1 = +1',
              'RT = 0.08206 × 298 = 24.45',
              'Kp = Kc(RT)^Δn  →  Kc = Kp / (RT)¹ = 6.5 × 10¹¹ / 24.45',
              'Kc = 2.66 × 10¹⁰ ≈ 2.7 × 10¹⁰',
              'Trap answers: multiplying instead of dividing gives 1.6 × 10¹³ (choice E); dividing by (RT)² gives 1.1 × 10⁹ (choice C).'
            ]}
            answer="Kc = 2.7 × 10¹⁰  (choice D)"
          />
          <Worked
            title="Worked example 3 — question bank: negative Δn (ozone)"
            given="3O₂(g) ⇌ 2O₃(g), Kc = 2.5 × 10⁻²⁹ at 298 K"
            steps={[
              'Δn = 2 − 3 = −1',
              'Kp = Kc(RT)⁻¹ = Kc / RT = 2.5 × 10⁻²⁹ / (0.08206 × 298)',
              'Kp = 2.5 × 10⁻²⁹ / 24.45 = 1.02 × 10⁻³⁰',
              'Check: Δn negative → Kp smaller than Kc ✓. (Multiplying by RT instead gives 6.1 × 10⁻²⁸, a distractor.)'
            ]}
            answer="Kp = 1.0 × 10⁻³⁰"
          />
          <p>
            <strong>Kp straight from partial pressures</strong> works exactly like Kc: plug the equilibrium pressures into the expression. Quiz 2 Q9:
            2A(g) + B(g) ⇌ C(g) with P(A) = 6.70, P(B) = 10.1, P(C) = 3.60 atm gives Kp = 3.60 / ((6.70)²(10.1)) = 3.60 / 453.4 = 7.94 × 10⁻³. The
            temperature (392 °C) is a red herring; you only need T to convert between Kc and Kp.
          </p>
          <Callout kind="tip" title="When does Kp = Kc? (Quiz 2 Q2 short answer, Exam 2 Q12, Quiz 2 Q6)">
            Only when Δn = 0, i.e. the same number of moles of gas on both sides. Then (RT)⁰ = 1 and Kp = Kc. Model answer: “Yes. Kp and Kc are related by
            Kp = Kc(RT)^Δn. If the moles of gaseous products equal the moles of gaseous reactants, Δn = 0, (RT)⁰ = 1, and Kp = Kc.”
          </Callout>
          <Callout kind="warn" title="Δn traps">
            Count <strong>only gases</strong>. Solids, liquids and aqueous species are not counted. Use the coefficients of the equation exactly as
            written (fractions are fine: NH₃ ⇌ 3/2 H₂ + 1/2 N₂ has Δn = 2 − 1 = +1). It is always <strong>products minus reactants</strong>. T must be in
            kelvin. Use R = 0.08206 L·atm/(mol·K) here, not 8.314 (that one is for energy units in Ch 14/18).
          </Callout>
          <ExamTip>
            Exam 2 Q6 (find Δn for N₂O₄ ⇌ 2NO₂ = +1), Q12 (which reactions have Kp = Kc), Q13 (Kc → Kp); Quiz 2 Q2 (can Kp ever equal Kc? explain),
            Q6 (which has Kp = Kc), Q7 (Kp → Kc), Q9 (Kp from pressures); question bank: relation for N₂ + 3H₂ ⇌ 2NH₃ and the ozone Kc → Kp. Expect at
            least one of these on the final.
          </ExamTip>
          <Mnemonic title="Δn and Kp = Kc(RT)^Δn" means="Δn = gas moles OUT (products) minus gas moles IN (reactants); Δn = 0 → Kp = Kc.">
            Δn is the hookup scorecard: how many left together (products) minus how many showed up (reactants). Only the gassy ones count; the solids and
            liquids passed out on the couch and aren’t on the guest list. If the same number leave as arrived (Δn = 0), RT gets raised to zero and Kp = Kc.
            Nobody got pumped.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 4
    {
      id: 'magnitude-and-q',
      title: 'What the size of K means, and Q vs K',
      subtitle: 'K ≫ 1 product-favored, K ≪ 1 reactant-favored; compare Q to K to predict direction',
      images: [
        {
          src: 'ch15_equilibrium/15d_reaction_quotient_Q_slide020.png',
          alt: 'Reaction quotient Q = [C]^c[D]^d/[A]^a[B]^b under any conditions; Q < K heads right, Q > K heads left, Q = K at equilibrium',
          caption: 'Lecture slide 20 — Q has the same form as K but uses the concentrations at any moment. Q < K → right; Q > K → left; Q = K → at equilibrium.'
        }
      ],
      content: (
        <>
          <p className="font-semibold">Part 1: what the number K tells you</p>
          <p>
            Because K is products over reactants, its size tells you where the equilibrium “lies”, i.e. what the flask mostly contains once it settles.
            A huge K means a big numerator and a tiny denominator, so the mixture is mostly products (<strong>product-favored</strong>, equilibrium lies to the
            right). A tiny K means mostly reactants (<strong>reactant-favored</strong>, lies to the left). K near 1 means significant amounts of both.
          </p>
          <Table
            headers={['Value of K', 'What the equilibrium mixture looks like', 'Example from the slides/exams']}
            rows={[
              ['K ≫ 1 (e.g. 10¹⁵)', 'Mostly products; reaction goes nearly to completion. Product-favored.', 'Exam 2 Q2: Kc = 1 × 10¹⁵ → favors products'],
              ['K > 1', 'Product-favored (slide 10)', 'N₂ + 3H₂ ⇌ 2NH₃, K = 3.5 × 10⁸ (slide 67)'],
              ['K ≈ 1', 'Significant amounts of both reactants and products', 'Butane ⇌ isobutane, K = 2.50 (slide 45)'],
              ['K < 1', 'Reactant-favored (slide 10)', 'N₂O₄ ⇌ 2NO₂, Kc = 0.0059 at 298 K'],
              ['K ≪ 1 (e.g. 10⁻³¹)', 'Almost no product forms', 'N₂ + O₂ ⇌ 2NO, K = 4.5 × 10⁻³¹ at 298 K: air doesn’t turn itself into NO']
            ]}
          />
          <Callout kind="warn" title="K says nothing about speed">
            K is about <em>how far</em> a reaction goes, not <em>how fast</em>. A reaction with K = 10¹⁵ can still take years (that’s kinetics, Ch 14). That’s
            why “the reaction is very slow” is wrong on Exam 2 Q2.
          </Callout>
          <Mnemonic title="Size of K" means="K ≫ 1 = mostly products (product-favored); K ≪ 1 = mostly reactants; K tells you how FAR, not how FAST.">
            K is the happy-ending scale. Big K: everybody finishes, the room is full of products. Tiny K: blue balls, nearly all reactants just sitting
            there frustrated. K ≈ 1: a sloppy mix of both. And a huge payoff doesn’t mean it’s quick; some reactions take all night (that’s kinetics, not K).
          </Mnemonic>
          <p className="font-semibold mt-3">Part 2: the reaction quotient, Q</p>
          <p>
            The <strong>reaction quotient, Q</strong>, is written exactly like K (same products-over-reactants, same exponents, same omission of solids and
            liquids), but you plug in the concentrations <em>right now</em>, whatever they are, not necessarily at equilibrium. Comparing Q to K tells you
            whether the system is at equilibrium and, if not, which way it must go to get there. Q always moves toward K:
          </p>
          <Eq>Q = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)   using the CURRENT concentrations</Eq>
          <Figure caption="Q always slides toward K. Q too small → more products must form (shift right). Q too big → products must turn back into reactants (shift left).">
            <QKLine />
          </Figure>
          <Table
            headers={['Comparison', 'Meaning', 'Direction the reaction runs']}
            rows={[
              ['Q < K', 'Not enough products yet (ratio too small)', 'Forward / RIGHT: reactants → products, until Q rises to K'],
              ['Q = K', 'At equilibrium', 'No net change'],
              ['Q > K', 'Too many products (ratio too big; it “went past” equilibrium)', 'Reverse / LEFT: products → reactants, until Q falls to K']
            ]}
          />
          <Worked
            title="Worked example — Quiz 2 Q5"
            given="2HI(g) ⇌ H₂(g) + I₂(g), Kc = 0.020 at 445 °C. Current [HI] = 2.0 M, [H₂] = 0.50 M, [I₂] = 0.10 M."
            steps={[
              'Write Q like K: Q = [H₂][I₂] / [HI]²',
              'Plug in the current values: Q = (0.50)(0.10) / (2.0)² = 0.050 / 4.0 = 0.0125 (the key writes 0.013)',
              'Compare: Q = 0.013 < Kc = 0.020',
              'Q < K → not enough products → the reaction runs forward (right), making more H₂ and I₂.'
            ]}
            answer="Qc < Kc; more H₂ and I₂ will be produced (choice B)"
          />
          <Callout kind="info" title="What Q can and can’t do (Exam 2 Q3)">
            Q tells you the <strong>direction</strong> a mixture must shift. It cannot by itself predict the <strong>equilibrium concentrations</strong>.
            For that you need K (and an ICE table). That is why “the value of Qc can be used to predict equilibrium concentrations” was the
            <em> false</em> statement on Exam 2 Q3. Everything else about Q (same expression as K, uses non-equilibrium concentrations, Q &gt; K → forms
            reactants, Q &lt; K → forms products) is true.
          </Callout>
          <ExamTip>
            Exam 2 Q2 (meaning of a very large Kc), Exam 2 Q3 (false statement about Qc), Quiz 2 Q1 (statement “if Q &gt; K, reactants convert to products”
            is FALSE), Quiz 2 Q5 (calculate Qc and pick the direction), and the bank’s statements question (products in the numerator, K ≫ 1 favors products,
            coefficients are exponents: all three correct). Q-vs-K is also the engine behind every Le Chatelier question later in this chapter.
          </ExamTip>
          <Mnemonic title="Q vs K" means="Q < K → shift RIGHT (make products); Q > K → shift LEFT (make reactants); Q = K → at equilibrium.">
            Q is where you are; K is where you finish. Q &lt; K: you haven’t come yet, so keep thrusting forward (RIGHT) and make more product. Q &gt; K:
            you overshot and made a mess, so pull back (LEFT). Q = K: done, roll over, nothing else is happening.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 5
    {
      id: 'manipulating-k',
      title: 'Manipulating K: reverse, multiply, add',
      subtitle: 'Reverse → 1/K · multiply coefficients by n → Kⁿ · add reactions → multiply the K’s',
      images: [
        {
          src: 'ch15_equilibrium/15e_multiply_coefficients_slide038.png',
          alt: 'S(s) + 3/2 O2 ⇌ SO3 versus 2S + 3O2 ⇌ 2SO3; K2 = (K1)^2; general K_new = (K_old)^n',
          caption: 'Lecture slide 38 — doubling every coefficient squares K: K_new = (K_old)ⁿ, where n is the multiplying factor.'
        },
        {
          src: 'ch15_equilibrium/15e_adding_reactions_slide040.png',
          alt: 'S + O2 ⇌ SO2 plus SO2 + 1/2 O2 ⇌ SO3 gives S + 3/2 O2 ⇌ SO3; K_net = K1 × K2',
          caption: 'Lecture slide 40 — adding two reactions: K_net = K₁ × K₂ (multiply, never add).'
        }
      ],
      content: (
        <>
          <p>
            A K value belongs to an equation <em>exactly as written</em>. If you flip the equation, scale its coefficients, or add it to another equation,
            the K expression changes in a predictable way, and so does the number. The study guide lists the three rules; slides 38–40 prove them by writing
            out the expressions.
          </p>
          <Table
            headers={['What you do to the equation', 'What happens to K', 'Why (look at the expression)']}
            rows={[
              ['Reverse it (swap sides)', 'K_new = 1/K_old', 'Products and reactants swap top and bottom: the fraction flips (slide 39).'],
              ['Multiply every coefficient by n', 'K_new = (K_old)ⁿ', 'Every exponent is multiplied by n, so the whole fraction is raised to n (slide 38). n = ½ means take the square root.'],
              ['Add two (or more) equations', 'K_net = K₁ × K₂ × …', 'Multiplying the expressions cancels the intermediate species that appear on both sides (slide 40).'],
              ['Reverse AND multiply by n', 'K_new = (1/K_old)ⁿ = 1/(K_old)ⁿ', 'Do both operations; order doesn’t matter.']
            ]}
          />
          <Eq>reverse: K′ = 1/K       ×n: K′ = Kⁿ       add: K_net = K₁·K₂·K₃…</Eq>
          <Worked
            title="Worked example 1 — Exam 2 Q14 (reverse + multiply)"
            given="N₂O₄(g) ⇌ 2NO₂(g), Kp = 0.148 at 298 K. Find Kp for 12NO₂(g) ⇌ 6N₂O₄(g)."
            steps={[
              'Compare the target with the original: NO₂ is now on the LEFT → the reaction has been reversed.',
              'Coefficients: 2NO₂ → 12NO₂ and 1N₂O₄ → 6N₂O₄ → everything multiplied by 6.',
              'Reversed and ×6 → K_new = 1/(K_old)⁶',
              '(0.148)⁶ = 1.051 × 10⁻⁵',
              'K_new = 1 / 1.051 × 10⁻⁵ = 9.52 × 10⁴',
              'Trap: forgetting to flip gives 1.05 × 10⁻⁵ (choice C). Multiplying by 6 instead of raising to the 6th gives 0.888 (choice B).'
            ]}
            answer="Kp = 9.52 × 10⁴  (choice E)"
          />
          <Worked
            title="Worked example 2 — Quiz 2 Q10 (fractional coefficients)"
            given="A + 2B ⇌ C + 5/2 D, K = 4.0. Find K for 2C + 5D ⇌ 2A + 4B."
            steps={[
              'Target has C and D on the left → reversed.',
              'C: 1 → 2, D: 5/2 → 5, A: 1 → 2, B: 2 → 4 → everything ×2.',
              'K_new = 1/(K_old)² = 1/(4.0)² = 1/16 = 0.0625',
              'Wrong-answer map: 0.25 = reversed only; 16 = squared only; 8.0 = 2 × K (multiplied instead of powered).'
            ]}
            answer="K = 0.063  (choice B)"
          />
          <Worked
            title="Worked example 3 — question bank: combining K’s with Kw"
            given="Target: Mg(OH)₂(s) + 2H⁺(aq) ⇌ Mg²⁺(aq) + 2H₂O(l).  (1) Mg(OH)₂(s) ⇌ Mg²⁺ + 2OH⁻, K = 5.6 × 10⁻¹².  (2) H₂O(l) ⇌ H⁺ + OH⁻, K = 1.0 × 10⁻¹⁴."
            steps={[
              'Mg(OH)₂ and Mg²⁺ are already on the correct sides in (1) → keep (1) as is: K₁ = 5.6 × 10⁻¹².',
              'H⁺ must be a reactant and H₂O a product, but (2) has them the other way → reverse (2): H⁺ + OH⁻ ⇌ H₂O, K = 1/(1.0 × 10⁻¹⁴) = 1.0 × 10¹⁴.',
              'We need 2H⁺ and 2H₂O → multiply the reversed (2) by 2: K = (1.0 × 10¹⁴)² = 1.0 × 10²⁸.',
              'Add: Mg(OH)₂ + 2H⁺ + 2OH⁻ ⇌ Mg²⁺ + 2OH⁻ + 2H₂O → the 2OH⁻ cancel ✓.',
              'K = (5.6 × 10⁻¹²)(1.0 × 10²⁸) = 5.6 × 10¹⁶. Dividing by Kw only once (forgetting the ×2 → squared step) gives 5.6 × 10², a distractor.'
            ]}
            answer="K = 5.6 × 10¹⁶"
          />
          <Worked
            title="Worked example 4 — question bank: symbolic combination"
            given="(1) N₂ + O₂ ⇌ 2NO, K₁.  (2) N₂ + 3H₂ ⇌ 2NH₃, K₂.  (3) H₂ + ½O₂ ⇌ H₂O, K₃.  Target: 4NH₃ + 5O₂ ⇌ 4NO + 6H₂O."
            steps={[
              'NO: need 4 on the right; (1) makes 2 → use 2 × (1): 2N₂ + 2O₂ ⇌ 4NO → K₁².',
              'NH₃: need 4 on the LEFT; (2) makes 2 on the right → reverse and ×2: 4NH₃ ⇌ 2N₂ + 6H₂ → 1/K₂².',
              'H₂O: need 6 on the right; (3) makes 1 → ×6: 6H₂ + 3O₂ ⇌ 6H₂O → K₃⁶.',
              'Add: 2N₂ and 6H₂ cancel; O₂ total = 2 + 3 = 5 ✓. Net: 4NH₃ + 5O₂ ⇌ 4NO + 6H₂O.',
              'Kc = K₁² × (1/K₂²) × K₃⁶'
            ]}
            answer="Kc = K₁²·K₃⁶ / K₂²"
          />
          <Callout kind="tip" title="Strategy for 'combine these reactions' problems">
            1) Find each species of the target in the given reactions (pick the one that appears only once). 2) Flip a given reaction if the species is on the
            wrong side (K → 1/K). 3) Scale it so the coefficient matches (K → Kⁿ). 4) Add everything and check that the leftovers cancel. 5) Multiply the
            modified K’s.
          </Callout>
          <Callout kind="danger" title="Never do these">
            Reversing is not −K. Doubling is not 2K. Adding reactions is not K₁ + K₂. Every distractor on Exam 2 Q14, Quiz 2 Q10 and the bank’s combination
            question is built from one of these mistakes (the bank even offers “Kc = 2K₁ − 2K₂ + 3K₃”).
          </Callout>
          <ExamTip>
            Exam 2 Q14 (reverse + ×6, Kp = 0.148 → 9.52 × 10⁴) and Quiz 2 Q10 (reverse + ×2, 4.0 → 0.063) are the same skill. The bank adds two
            “combine several equations” problems (the NH₃/NO/H₂O one and Mg(OH)₂ + 2H⁺). Write the target first, then bend the given equations to match it.
          </ExamTip>
          <Mnemonic title="Manipulating K" means="Reverse → 1/K; multiply coefficients by n → Kⁿ; add reactions → multiply the K’s.">
            Flip the reaction over like a partner in bed and K flips too (1/K). Do it twice as hard (×2 coefficients) and K doesn’t double, it gets
            SQUARED. Stack reactions into a threesome and the K’s MULTIPLY. Nobody ever adds anything in bed math.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 6
    {
      id: 'k-from-data',
      title: 'Calculating K from experimental data (ICE tables)',
      subtitle: 'All equilibrium values known → plug in · initial values + one equilibrium value → ICE table first',
      images: [
        {
          src: 'ch15_equilibrium/15f_ICE_table_template_slide022.png',
          alt: 'ICE table template: I = initial concentration, C = change in concentration, E = concentrations at equilibrium',
          caption: 'Lecture slide 22 — the ICE table: Initial, Change, Equilibrium.'
        },
        {
          src: 'ch15_equilibrium/15f_NOCl_K_from_ICE_slide025.png',
          alt: '2NOCl ⇌ 2NO + Cl2 ICE table: initial 2.00, 0, 0; change −0.66, +0.66, +0.33; equilibrium 1.34, 0.66, 0.33; K = (0.66)^2(0.33)/(1.34)^2 = 0.080',
          caption: 'Lecture slide 25 — finished ICE table for 2NOCl ⇌ 2NO + Cl₂ and K = (0.66)²(0.33)/(1.34)² = 0.080.'
        }
      ],
      content: (
        <>
          <p>
            K is measured, not guessed: let a reaction reach equilibrium, measure the concentrations, and plug them into the K expression (slide 21). There
            are two flavours of problem.
          </p>
          <p className="font-semibold">Type 1: every equilibrium amount is given → just plug in</p>
          <p>
            The only trap is units. K uses <strong>molarity</strong>, so if you are given moles, divide by the volume first. (In a 1.00 L flask moles and
            molarity are the same number, which is why so many textbook problems use 1.00 L.)
          </p>
          <Worked
            title="Worked example — Quiz 2 Q8 (moles in a 3.00 L container)"
            given="N₂(g) + 3H₂(g) ⇌ 2NH₃(g) at 400 °C; at equilibrium 0.0420 mol N₂, 0.516 mol H₂, 0.0357 mol NH₃ in 3.00 L"
            steps={[
              'Convert to molarity: [N₂] = 0.0420 / 3.00 = 0.01400 M; [H₂] = 0.516 / 3.00 = 0.1720 M; [NH₃] = 0.0357 / 3.00 = 0.01190 M',
              'Kc = [NH₃]² / ([N₂][H₂]³)',
              'Numerator: (0.01190)² = 1.416 × 10⁻⁴',
              'Denominator: (0.01400)(0.1720)³ = (0.01400)(5.088 × 10⁻³) = 7.124 × 10⁻⁵',
              'Kc = 1.416 × 10⁻⁴ / 7.124 × 10⁻⁵ = 1.99',
              'If you skip the ÷ 3.00 L step you get 0.221, which is wrong (because Δn ≠ 0 the volume does not cancel).'
            ]}
            answer="Kc = 1.99  (choice B)"
          />
          <p className="font-semibold mt-2">Type 2: initial amounts + ONE equilibrium amount → build an ICE table</p>
          <p>
            An <strong>ICE table</strong> is bookkeeping. Row <strong>I</strong> = initial concentrations (before any reaction). Row <strong>C</strong> =
            change: how much each concentration goes up (+) or down (−) on the way to equilibrium. The changes are always in the <strong>same ratio as the
            coefficients</strong>. Row <strong>E</strong> = equilibrium = I + C. You only ever plug the <strong>E row</strong> into K. The one equilibrium
            value you are given unlocks the whole C row through the coefficients.
          </p>
          <Ice
            eq="2NOCl(g) ⇌ 2NO(g) + Cl₂(g)   (2.00 mol NOCl in 1.00 L; at equilibrium [NO] = 0.66 M)"
            cols={['[NOCl]', '[NO]', '[Cl₂]']}
            rows={[
              ['I', '2.00', '0', '0'],
              ['C', '−0.66', '+0.66', '+0.33  (half of NO, coefficient 1 vs 2)'],
              ['E', '1.34', '0.66', '0.33']
            ]}
            caption="Slides 23–25. NO went from 0 to 0.66, so the change for NO is +0.66; NOCl (coefficient 2, same as NO) drops by 0.66; Cl₂ (coefficient 1) rises by half of that, 0.33."
          />
          <Eq>K = [NO]²[Cl₂] / [NOCl]² = (0.66)²(0.33) / (1.34)² = 0.1437 / 1.796 = 0.080</Eq>
          <Worked
            title="Worked example — Exam 2 Q9 and Q10 (same table, two questions)"
            given="N₂(g) + O₂(g) ⇌ 2NO(g). Initial [N₂] = [O₂] = 0.400 M, [NO] = 0. At equilibrium [N₂] = 0.200 M."
            steps={[
              'Q9: the change in N₂ is A = E − I = 0.200 − 0.400 = −0.200 M (negative because N₂ is used up).',
              'O₂ has the same coefficient as N₂ → also −0.200 M → [O₂]eq = 0.400 − 0.200 = 0.200 M.',
              'NO has coefficient 2 → change = +2 × 0.200 = +0.400 M → [NO]eq = 0 + 0.400 = 0.400 M.',
              'Q10: Kc = [NO]² / ([N₂][O₂]) = (0.400)² / ((0.200)(0.200)) = 0.160 / 0.0400 = 4.0'
            ]}
            answer="A = −0.200 M; Kc = 4"
          />
          <Ice
            eq="N₂(g) + O₂(g) ⇌ 2NO(g)"
            cols={['[N₂]', '[O₂]', '[NO]']}
            rows={[
              ['I', '0.400', '0.400', '0.00'],
              ['C', '−0.200  (= A)', '−0.200', '+0.400  (2 × 0.200)'],
              ['E', '0.200', '0.200', '0.400']
            ]}
          />
          <Worked
            title="Worked example — Quiz 2 Q11 (find one equilibrium concentration)"
            given="2SO₂(g) + O₂(g) ⇌ 2SO₃(g). Initial [SO₂] = 0.060 M, [O₂] = 0.050 M, [SO₃] = 0. At equilibrium [SO₃] = 0.040 M. Find [O₂]eq."
            steps={[
              'Write the change row with x: SO₂ −2x, O₂ −x, SO₃ +2x.',
              'SO₃ went 0 → 0.040, so 2x = 0.040 M and x = 0.020 M.',
              '[O₂]eq = 0.050 − x = 0.050 − 0.020 = 0.030 M. (Also [SO₂]eq = 0.060 − 0.040 = 0.020 M.)',
              'Bonus: Kc = (0.040)² / ((0.020)²(0.030)) = 0.0016 / 1.2 × 10⁻⁵ = 1.3 × 10².',
              'Trap: subtracting 0.040 from O₂ (ignoring the 1:2 ratio) gives 0.010 M (choice A).'
            ]}
            answer="[O₂] = 0.030 M  (choice C)"
          />
          <Table
            headers={['Question-bank variant', 'Set-up', 'K']}
            rows={[
              ['H₂ + I₂ ⇌ 2HI; 0.160 M each; [H₂]eq = 0.036 M', 'x = 0.160 − 0.036 = 0.124; [I₂] = 0.036; [HI] = 2x = 0.248', '(0.248)² / (0.036)² = 47 ≈ 48'],
              ['0.0664 mol N₂O₄ in 1.00 L ⇌ 2NO₂; [NO₂]eq = 6.1 × 10⁻³ M', '2x = 6.1 × 10⁻³ → x = 3.05 × 10⁻³; [N₂O₄] = 0.0664 − 0.00305 = 0.0634', '(6.1 × 10⁻³)² / 0.0634 = 5.9 × 10⁻⁴'],
              ['0.20 mol HF in 1.00 L; 5.8% dissociates', 'x = 0.058 × 0.20 = 0.0116 = [F⁻] = [H₃O⁺]; [HF] = 0.20 − 0.0116 = 0.188 (water omitted)', '(0.0116)² / 0.188 = 7.1 × 10⁻⁴'],
              ['Excess Ag₂SO₄(s) ⇌ 2Ag⁺ + SO₄²⁻; [Ag⁺] = 0.029 M', '[SO₄²⁻] = ½[Ag⁺] = 0.0145 M; solid omitted', '(0.029)²(0.0145) = 1.2 × 10⁻⁵']
            ]}
          />
          <Callout kind="warn" title="ICE traps">
            (1) Use molarity (÷ volume). (2) The change row follows the <em>coefficients</em>: if 2 of something forms, 1 of the coefficient-1 species is
            used. (3) Plug in the <strong>E row</strong>, never the I row. (4) Pure solids and water never get a column. (5) A percent dissociation is the
            change: x = (% ÷ 100) × initial. (6) Square the 2x for coefficient-2 species: (2x)², not 2x².
          </Callout>
          <ExamTip>
            Exam 2 Q9 (find the change A) and Q10 (Kc = 4) share one ICE table; Quiz 2 Q8 (moles ÷ 3.00 L, Kc = 1.99), Q9 (Kp from pressures) and Q11
            ([O₂] = 0.030 M) are all this block. The question bank adds four more (H₂/I₂ → 48, N₂O₄ → 5.9 × 10⁻⁴, HF 5.8% → 7.1 × 10⁻⁴, Ag₂SO₄ →
            1.2 × 10⁻⁵).
          </ExamTip>
          <Mnemonic title="ICE tables" means="Initial, Change (in coefficient ratio), Equilibrium = I + C; only the E row goes into K.">
            ICE = “I Came Early”: write down what you started with (I), how much changed (C, always in the ratio of the coefficients), and what was left
            at the End (E). Only the End gets plugged into K; nobody cares about the Initial excitement.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 7
    {
      id: 'conc-from-k',
      title: 'Finding equilibrium concentrations from K',
      subtitle: 'ICE with x, then: perfect square, small-x approximation (when 100·K < [A]₀), or the quadratic formula',
      images: [
        {
          src: 'ch15_equilibrium/15g_H2_I2_conc_from_K_slide028.png',
          alt: '1.00 mol each of H2 and I2 in 1.00 L, Kc = 55.3: (2x)^2/(1.00 − x)^2 = 55.3, take square root, x = 0.788, [H2] = [I2] = 0.21 M, [HI] = 1.58 M',
          caption: 'Lecture slide 28 — a perfect square: take the square root of both sides, x = 0.788, [H₂] = [I₂] = 0.21 M, [HI] = 1.58 M.'
        },
        {
          src: 'ch15_equilibrium/15g_small_x_approximation_slide034.png',
          alt: 'When K × 100 < [A]0 the quadratic is not required; K = x·x/([A]0 − x) reduces to x·x/[A]0 since [A]0 − x ≈ [A]0',
          caption: 'Lecture slide 34 — when K × 100 < [A]₀, assume [A]₀ − x ≈ [A]₀ and skip the quadratic.'
        }
      ],
      content: (
        <>
          <p>
            Now run the problem the other way: you know K and the starting amounts, and you want the equilibrium amounts. The unknown change is called
            <strong> x</strong>. The recipe from the study guide:
          </p>
          <ol className="list-decimal ml-6 text-sm space-y-1">
            <li>Write the K expression and set it equal to the number.</li>
            <li>Build the ICE table. Put x in the C row with the coefficients (−x, −x, +2x …). E row = I + C.</li>
            <li>Plug the E row into K and solve for x using one of the three tricks below.</li>
            <li>Finish: calculate every concentration the question asks for, then check by plugging them back into K.</li>
          </ol>
          <p className="font-semibold mt-2">Trick 1: perfect square (equal starting amounts, symmetric equation)</p>
          <Worked
            title="Worked example — slides 26–28"
            given="H₂(g) + I₂(g) ⇌ 2HI(g), Kc = 55.3; 1.00 mol each of H₂ and I₂ in 1.00 L"
            steps={[
              'ICE: [H₂] = [I₂] = 1.00 − x, [HI] = 2x',
              'Kc = (2x)² / ((1.00 − x)(1.00 − x)) = (2x)² / (1.00 − x)² = 55.3',
              'Both sides are perfect squares → take the square root: 2x / (1.00 − x) = √55.3 = 7.436',
              '2x = 7.436 − 7.436x → 9.436x = 7.436 → x = 0.788',
              '[H₂] = [I₂] = 1.00 − 0.788 = 0.21 M; [HI] = 2(0.788) = 1.58 M',
              'Check: (1.58)² / (0.21)² = 2.50 / 0.0441 ≈ 57 ≈ 55.3 ✓ (difference is rounding)'
            ]}
            answer="[H₂] = [I₂] = 0.21 M, [HI] = 1.58 M"
          />
          <Worked
            title="Worked example — Exam 2 Q7 (start from product only)"
            given="H₂(g) + I₂(g) ⇌ 2HI(g), Kc = 54.6 at 425 °C. Only HI was sealed in; at equilibrium [HI] = 0.0706 M. Find [H₂] and [I₂]."
            steps={[
              'The reaction runs backwards from HI, so H₂ and I₂ are made in a 1:1 ratio: [H₂] = [I₂] = x.',
              'Kc = [HI]² / ([H₂][I₂]) → 54.6 = (0.0706)² / x²',
              'x² = (0.0706)² / 54.6 → x = 0.0706 / √54.6 = 0.0706 / 7.389',
              'x = 9.55 × 10⁻³ M'
            ]}
            answer="[H₂] = [I₂] = 9.55 × 10⁻³ M  (choice A)"
          />
          <Worked
            title="Worked example — question bank (perfect square with a tiny K)"
            given="N₂(g) + O₂(g) ⇌ 2NO(g), Kc = 1.0 × 10⁻⁵ at 1500 °C; 0.030 mol each of N₂ and O₂ in 1.0 L"
            steps={[
              'ICE: [N₂] = [O₂] = 0.030 − x, [NO] = 2x',
              '(2x)² / (0.030 − x)² = 1.0 × 10⁻⁵ → square root: 2x / (0.030 − x) = 3.162 × 10⁻³',
              '2x = 9.487 × 10⁻⁵ − 3.162 × 10⁻³ x → 2.003x = 9.487 × 10⁻⁵ → x = 4.74 × 10⁻⁵',
              '[NO] = 2x = 9.5 × 10⁻⁵ M. (Reporting x instead of 2x gives 4.7 × 10⁻⁵ M, a distractor.)'
            ]}
            answer="[NO] = 9.5 × 10⁻⁵ M"
          />
          <p className="font-semibold mt-2">Trick 2: the small-x approximation</p>
          <p>
            When K is small, very little reactant reacts, so x is tiny compared with the starting concentration and [A]₀ − x ≈ [A]₀. That turns a
            quadratic into a one-step square root. The course rule (slide 34 and the study guide): the approximation is OK when
          </p>
          <Eq label="[5]">100 × K  &lt;  [A]₀     →     [A]₀ − x ≈ [A]₀</Eq>
          <Worked
            title="Worked example — slides 35–37 (approximation allowed)"
            given="N₂O₄(g) ⇌ 2NO₂(g), Kc = 0.0059 at 298 K, [N₂O₄]₀ = 1.00 M"
            steps={[
              'Test: 100 × K = 100 × 0.0059 = 0.59 < 1.00 ✓ → approximation allowed.',
              'ICE: [N₂O₄] = 1.00 − x ≈ 1.00, [NO₂] = 2x',
              'Kc = (2x)² / 1.00 = 4x² = 0.0059 → x² = 0.001475 → x = 0.038 M',
              '[NO₂] = 2x = 0.077 M; [N₂O₄] = 1.00 − 0.038 = 0.96 M',
              'The full quadratic gives x = 0.0377: the two answers agree within 2% ✓. (Slide 37 prints “[N₂O₄] = 0.096” and “[N₂O]”; those are typos for 0.96 M and [NO₂].)'
            ]}
            answer="[N₂O₄] ≈ 0.96 M, [NO₂] ≈ 0.077 M"
          />
          <p className="font-semibold mt-2">Trick 3: the quadratic formula (when the shortcut fails)</p>
          <Eq label="[6]" note="Given on the master equation sheet">ax² + bx + c = 0     →     x = [ −b ± √(b² − 4ac) ] / 2a</Eq>
          <Worked
            title="Worked example — slides 29–33 (approximation NOT allowed)"
            given="N₂O₄(g) ⇌ 2NO₂(g), Kc = 0.0059, [N₂O₄]₀ = 0.50 M"
            steps={[
              'Test: 100 × K = 0.59 > 0.50 ✗ → must use the quadratic.',
              'Kc = (2x)² / (0.50 − x) = 0.0059 → 4x² = 0.0059(0.50 − x) = 0.00295 − 0.0059x',
              'Standard form: 4x² + 0.0059x − 0.00295 = 0 → a = 4, b = 0.0059, c = −0.00295',
              'x = [−0.0059 ± √((0.0059)² − 4(4)(−0.00295))] / (2 × 4) = [−0.0059 ± √0.04723] / 8 = (−0.0059 ± 0.2173) / 8',
              'x = +0.0264 or −0.0279. A negative x would make [NO₂] negative → reject it.',
              '[N₂O₄] = 0.50 − 0.026 = 0.47 M; [NO₂] = 2(0.0264) = 0.053 M. (The slide rounds c to −0.0030 and gets x = 0.027, [NO₂] = 0.054 M; same answer within rounding.)'
            ]}
            answer="[N₂O₄] ≈ 0.47 M, [NO₂] ≈ 0.053 M (reactant-favored, as the small K predicts)"
          />
          <Callout kind="warn" title="Sanity checks that catch most mistakes">
            x can’t be negative and can’t be bigger than the amount you started with. With a small K most of the reactant should still be there; with a big
            K most of it should be gone. And always plug your answers back into K: you should get the given K within rounding.
          </Callout>
          <ExamTip>
            Exam 2 Q7 (find [H₂] = [I₂] from [HI] and Kc, a square-root problem) and the bank’s NO problem ([NO] = 9.5 × 10⁻⁵ M) are the past questions.
            The study guide adds “simplifying assumption works when 100 × K &lt; [A]₀; otherwise use the quadratic (it’s on the formula sheet)”. Expect one of
            these as a show-your-work calculation on the final.
          </ExamTip>
          <Mnemonic title="When x is small enough to ignore" means="Small-x approximation is valid only if 100 × K < [A]₀; otherwise use the quadratic formula.">
            Size matters. You only get to call x “negligible” if [A]₀ is more than 100 times bigger than K. If it isn’t, x is not as small as you’re
            claiming. Quit bragging and whip out the quadratic.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 8
    {
      id: 'le-chatelier-concentration',
      title: 'Le Chatelier’s principle I: adding or removing reactants and products',
      subtitle: 'A stressed equilibrium shifts to partly undo the stress; concentration changes move Q, never K',
      images: [
        {
          src: 'ch15_equilibrium/15h_disturbing_equilibrium_slide042.png',
          alt: 'Equilibrium may be disturbed by changing temperature, concentration of a reactant, or volume for gases; this is Le Chatelier’s principle',
          caption: 'Lecture slide 42 — the three ways to disturb an equilibrium: temperature, concentration, volume (gases).'
        },
        {
          src: 'ch15_equilibrium/15h_butane_isobutane_Q_slide047.png',
          alt: 'Butane ⇌ isobutane K = 2.50; after adding 1.50 M butane Q = 1.25/(0.50 + 1.50) = 0.625 < K, reaction shifts right',
          caption: 'Lecture slide 47 — after 1.50 M butane is added, Q = 0.625 < K = 2.50, so the reaction shifts right.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Le Chatelier’s principle</strong> (Exam 2 Q15 asked you to define it): <em>when a chemical system at equilibrium is disturbed, the system
            shifts in the direction that minimizes (partly undoes) the disturbance.</em> A “disturbance” or <strong>stress</strong> is a change in
            concentration, in volume/pressure (for gases), or in temperature (slide 42). A “shift right” means net forward reaction (more products);
            “shift left” means net reverse reaction (more reactants).
          </p>
          <p>
            The water-tank analogy on slides 41 and 68–71: two connected tanks sit at the same level. Pour water into the left tank (add reactant) and some
            flows to the right until the levels match again. Pour it into the right tank (add product) and it flows left. Drain one tank and water flows in
            from the other.
          </p>
          <p>
            <strong>Why it works (the Q-vs-K reason):</strong> adding or removing a reactant or product changes Q but does <strong>not</strong> change K
            (slide 43). The system then reacts until Q equals K again.
          </p>
          <Table
            headers={['Stress', 'Effect on Q', 'Shift', 'Result']}
            rows={[
              ['Add a reactant', 'Denominator ↑ → Q < K', 'RIGHT', 'Uses up some of the added reactant; more products'],
              ['Remove a reactant', 'Denominator ↓ → Q > K', 'LEFT', 'Re-forms some reactant'],
              ['Add a product', 'Numerator ↑ → Q > K', 'LEFT', 'Uses up some of the added product; more reactants'],
              ['Remove a product', 'Numerator ↓ → Q < K', 'RIGHT', 'Makes more product (how industry drives reactions to completion)'],
              ['Add/remove a pure solid or liquid', 'Not in Q → no change', 'NONE', 'Nothing happens']
            ]}
          />
          <Worked
            title="Worked example — slides 45–53: butane ⇌ isobutane (K = 2.50)"
            given="At equilibrium [isobutane] = 1.25 M, [butane] = 0.50 M. Then 1.50 M butane is added. Find the new equilibrium concentrations."
            steps={[
              'Right after the addition: [butane] = 0.50 + 1.50 = 2.00 M, [isobutane] = 1.25 M.',
              'Q = [isobutane]/[butane] = 1.25 / 2.00 = 0.625 < K = 2.50 → shift RIGHT (butane → isobutane).',
              'ICE: I 2.00 | 1.25; C −x | +x; E 2.00 − x | 1.25 + x',
              'K = (1.25 + x) / (2.00 − x) = 2.50 → 1.25 + x = 5.00 − 2.50x → 3.50x = 3.75 → x = 1.07 M',
              '[butane] = 2.00 − 1.07 = 0.93 M; [isobutane] = 1.25 + 1.07 = 2.32 M',
              'Check: 2.32 / 0.93 = 2.49 ≈ 2.50 ✓. (Slide 52 prints the numerator as “1.25 − x”, a sign typo; the slide’s own answer x = 1.07 only works with 1.25 + x.)'
            ]}
            answer="[butane] = 0.93 M, [isobutane] = 2.32 M. Shifted right, and K is unchanged."
          />
          <Callout kind="info" title="“Partly” undo, not fully undo">
            After adding butane, the new equilibrium [butane] (0.93 M) is higher than the original 0.50 M but much lower than the 2.00 M right after the
            addition. The system eats into the stress; it doesn’t erase it.
          </Callout>
          <Callout kind="warn" title="Solids vs gases (Quiz 2 Q13 and the bank)">
            In CO₂(g) + C(graphite) ⇌ 2CO(g), CO₂ is a <strong>gas</strong>, so it IS in K and adding it shifts the reaction right (Quiz 2 Q13; choice A’s
            claim that CO₂ “is not included in the equilibrium expression” is false). The solid graphite is the one left out: adding more C(s) does
            nothing. Same idea in the bank’s C(s) + H₂O(g) ⇌ H₂(g) + CO(g): “increasing the amount of C(s) shifts forward” is false.
          </Callout>
          <Worked
            title="Worked example — Exam 2 Q17: how do you raise [PCl₃]?"
            given="PCl₃(g) + Cl₂(g) ⇌ PCl₅(g), ΔH = −92 kJ (exothermic)"
            steps={[
              'PCl₃ is a reactant, so we need a LEFT shift.',
              'A) Lower T: exothermic → heat is a product → removing heat shifts RIGHT → [PCl₃] goes down ✗',
              'B) Add Cl₂ (a reactant) → shifts RIGHT → [PCl₃] goes down ✗',
              'C) Add PCl₅ (a product) → shifts LEFT → [PCl₃] goes UP ✓',
              'D) Increase pressure → toward fewer gas moles (2 → 1) = RIGHT ✗',
              'E) Catalyst → no shift ✗'
            ]}
            answer="C: add PCl₅"
          />
          <ExamTip>
            Quiz 2 Q12 (remove H₂O(g), a product → shift right toward products, K unchanged), Quiz 2 Q13 (add CO₂ → shift right), Exam 2 Q15 (define Le
            Chatelier’s principle, short answer), Exam 2 Q17 (raise [PCl₃] by adding PCl₅), and the bank’s C(s) + H₂O(g) statements question (adding H₂
            shifts it backward and raises [H₂O]: the only true statement). Watch for choices claiming “K will increase/decrease”: concentration changes never
            change K.
          </ExamTip>
          <Mnemonic title="Le Chatelier (concentration)" means="Add something → the reaction consumes it (shifts away from it); remove something → the reaction makes more of it (shifts toward it).">
            Le Chatelier is a contrary little pervert: whatever you shove in, it works to use up; whatever you pull out, it makes more of. Add reactant → it
            goes RIGHT to eat it. Add product → it goes LEFT. Pull product out → it goes RIGHT to make more. It never fully gets back to how it was, it just
            takes the edge off.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 9
    {
      id: 'le-chatelier-volume',
      title: 'Le Chatelier’s principle II: volume, pressure and inert gases',
      subtitle: 'Squeeze → shift toward fewer gas moles; expand → toward more; equal moles or inert gas → no shift',
      images: [
        {
          src: 'ch15_equilibrium/15i_volume_doubled_Q_slide058.png',
          alt: '2NO2 ⇌ N2O4 K = 170 at 298 K; doubling the volume gives Q = 342 > K, shift left; N2O4 converts to NO2',
          caption: 'Lecture slide 58 — doubling the volume of 2NO₂ ⇌ N₂O₄ gives Q = 342 > K = 170, so it shifts left (toward the 2 mol of NO₂).'
        },
        {
          src: 'ch15_equilibrium/15i_volume_change_conclusion_slide059.png',
          alt: 'Conclusion: increasing volume favors side with greatest number of gas moles; decreasing volume favors side with fewest; equal moles no effect',
          caption: 'Lecture slide 59 — the rule: bigger volume → side with more gas moles; smaller volume → side with fewer; equal moles → no effect.'
        }
      ],
      content: (
        <>
          <p>
            Concentration is mol/L. If you change the volume of a container of gases, every gas concentration changes by the same factor. Because K has
            different total powers on top and bottom (whenever Δn ≠ 0), Q no longer equals K and the system shifts. Decreasing the volume is the same as
            increasing the pressure by compression (Boyle: P ∝ 1/V), so the two are interchangeable in questions.
          </p>
          <Table
            headers={['Change', 'Shift toward…', 'Plain-English reason']}
            rows={[
              ['Decrease volume / increase pressure', 'the side with FEWER moles of gas', 'Fewer molecules relieve the crowding (lower pressure)'],
              ['Increase volume / decrease pressure', 'the side with MORE moles of gas', 'More molecules refill the extra space'],
              ['Δn(gas) = 0 (same moles both sides)', 'no shift', 'Q is unchanged by dilution or compression'],
              ['Add an inert gas (Ar, He) at constant volume', 'no shift', 'Total pressure rises, but each reacting gas’s concentration/partial pressure is unchanged, so Q = K still']
            ]}
          />
          <Worked
            title="Worked example — slides 55–58: double the volume of 2NO₂(g) ⇌ N₂O₄(g), K = 1.70 × 10²"
            given="At equilibrium [N₂O₄] = 0.0280 M and [NO₂] = 0.0128 M (check: 0.0280/(0.0128)² = 171 ≈ K ✓)"
            steps={[
              'Doubling V halves every concentration: [N₂O₄] = 0.0140 M, [NO₂] = 0.00640 M.',
              'Q = [N₂O₄]/[NO₂]² = 0.0140 / (0.00640)² = 0.0140 / 4.096 × 10⁻⁵ = 342',
              'Q = 342 > K = 170 → shift LEFT: some N₂O₄ breaks back into NO₂.',
              'Left side has 2 mol gas, right side 1 mol → bigger volume favours the side with MORE gas moles ✓ (slide 59 rule).',
              'Notice why it happens: the denominator is squared, so halving both concentrations shrinks the denominator 4× but the numerator only 2× → Q doubles.'
            ]}
            answer="Q = 342 > K → shifts left, toward 2NO₂. K itself stays 170."
          />
          <p className="font-semibold">Exam 2 Q18: which reaction makes more product when the volume is decreased?</p>
          <Table
            headers={['Reaction', 'Gas moles (left → right)', 'Effect of decreasing V']}
            rows={[
              ['A) 2H₂(g) + O₂(g) ⇌ 2H₂O(g)', '3 → 2', 'Shifts RIGHT → favours products ✓'],
              ['B) NO₂(g) + CO(g) ⇌ NO(g) + CO₂(g)', '2 → 2', 'No shift'],
              ['C) H₂(g) + I₂(g) ⇌ 2HI(g)', '2 → 2', 'No shift'],
              ['D) 2O₃(g) ⇌ 3O₂(g)', '2 → 3', 'Shifts LEFT (reactants)'],
              ['E) MgCO₃(s) ⇌ MgO(s) + CO₂(g)', '0 → 1 (solids don’t count)', 'Shifts LEFT (reactants)']
            ]}
          />
          <Callout kind="tip" title="Quiz 2 Q15 in one line">
            N₂(g) + 3H₂(g) ⇌ 2NH₃(g): 4 gas moles on the left, 2 on the right. Raising the pressure shifts right, so the moles of NH₃ increase and the moles of
            N₂ and H₂ both <em>decrease</em>. Answer: NH₃ only.
          </Callout>
          <Callout kind="warn" title="Inert gas trap (Exam 2 Q16)">
            “Adding argon increases the pressure, so it shifts toward fewer moles” is the trap. At constant volume, argon doesn’t change the concentration
            (or partial pressure) of any gas in the K expression, so Q still equals K: <strong>no effect</strong>. It also doesn’t change K or the rate.
            Only a pressure change made by changing the <em>volume</em> causes a shift.
          </Callout>
          <Callout kind="info" title="K is unchanged by volume and pressure">
            A volume change shifts the <em>position</em> of equilibrium, but once the system resettles the concentrations still satisfy the same K. Only
            temperature changes K (next block).
          </Callout>
          <ExamTip>
            Exam 2 Q16 (inert gas at constant volume → no effect), Exam 2 Q18 (which reaction favours products when V decreases → 2H₂ + O₂ ⇌ 2H₂O), Quiz 2 Q15
            (raise pressure on N₂ + 3H₂ ⇌ 2NH₃ → more NH₃ only), and slide 67’s practice table (decrease volume → right, increase volume → left, add argon → no
            effect). Count gas moles on each side every time and ignore solids.
          </ExamTip>
          <Mnemonic title="Pressure / volume" means="Decrease volume (raise pressure) → shift toward FEWER gas moles; increase volume → toward MORE gas moles.">
            Squeeze the room and the gas molecules pair off and hook up into fewer, bigger couples: compress = consolidate = shift to FEWER moles of gas.
            Give them a bigger room and it turns into an orgy: shift to the side with MORE moles. Same headcount on both sides? Nobody cares how big the room is.
          </Mnemonic>
          <Mnemonic title="Inert gas at constant volume" means="Adding an unreactive gas at constant volume changes no reacting concentration → no shift, K unchanged.">
            Argon is the creepy guy who walks into the orgy and just stands in the corner. The room’s more crowded (total pressure up) but he doesn’t touch
            anybody, so nobody’s concentration changes and nothing shifts.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 10
    {
      id: 'le-chatelier-temperature',
      title: 'Le Chatelier’s principle III: temperature (the only thing that changes K) and catalysts',
      subtitle: 'Treat heat as a reactant (endothermic) or a product (exothermic); catalysts never shift equilibrium',
      images: [
        {
          src: 'ch15_equilibrium/15j_N2O4_temperature_effect_slide066.png',
          alt: 'N2O4 (colorless) + heat ⇌ 2NO2 (brown), ΔH = +57.2 kJ; Kc(273 K) = 0.00077, Kc(298 K) = 0.0059; flask in ice bath',
          caption: 'Lecture slide 66 — N₂O₄ + heat ⇌ 2NO₂ (ΔH = +57.2 kJ). Warmer → browner (more NO₂) and Kc rises from 0.00077 (273 K) to 0.0059 (298 K).'
        },
        {
          src: 'ch15_equilibrium/15j_le_chatelier_practice_slide067.png',
          alt: 'Le Chatelier practice for N2 + 3H2 ⇌ 2NH3, ΔH = −91.8 kJ: add N2 right, remove H2 left, decrease volume right, increase temperature left, increase volume left, decrease temperature right, catalyst no effect, argon no effect',
          caption: 'Lecture slide 67 — practice table for the exothermic Haber reaction: every stress and its shift.'
        }
      ],
      content: (
        <>
          <p>
            Temperature is different from every other stress: it is the <strong>only</strong> change that alters the value of K. The trick is to write heat
            into the equation as if it were a chemical:
          </p>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>Endothermic</strong> (ΔH &gt; 0, absorbs heat): heat is a <strong>reactant</strong>. Example: N₂(g) + O₂(g) + 180.6 kJ ⇌ 2NO(g) (slide 62).</li>
            <li><strong>Exothermic</strong> (ΔH &lt; 0, releases heat): heat is a <strong>product</strong>. Example: N₂(g) + 3H₂(g) ⇌ 2NH₃(g) + 91.8 kJ (slide 67).</li>
          </ul>
          <p>
            Then raising the temperature is “adding heat” and lowering it is “removing heat”, and you apply the usual concentration logic. Because the
            mixture really ends up with more (or less) product at the same total amount, the equilibrium constant itself changes.
          </p>
          <Table
            headers={['Reaction type', 'Raise T', 'Lower T']}
            rows={[
              ['Endothermic (ΔH > 0): reactants + heat ⇌ products', 'Shift RIGHT; K increases', 'Shift LEFT; K decreases'],
              ['Exothermic (ΔH < 0): reactants ⇌ products + heat', 'Shift LEFT; K decreases', 'Shift RIGHT; K increases']
            ]}
          />
          <Table
            headers={['N₂ + O₂ ⇌ 2NO (ΔH = +180.6 kJ), slide 60', 'K']}
            rows={[
              ['298 K', '4.5 × 10⁻³¹'],
              ['900 K', '6.7 × 10⁻¹⁰'],
              ['2300 K (car engine / lightning)', '1.7 × 10⁻³']
            ]}
          />
          <p className="text-sm">
            Endothermic, so K climbs enormously with temperature. That is why NO (smog) forms in hot engines but not in ordinary air. Likewise N₂O₄ ⇌ 2NO₂
            (ΔH = +57.2 kJ) turns browner when warmed and paler in an ice bath (slide 66).
          </p>
          <Worked
            title="Worked example — Quiz 2 Q14"
            given="H₂(g) + I₂(g) + heat ⇌ 2HI(g). What happens when T increases?"
            steps={[
              'Heat is written on the reactant side → endothermic → heat acts like a reactant.',
              'Raising T = adding a reactant → shift RIGHT.',
              'More HI forms ([HI] increases) and [H₂] decreases; K increases.',
              'Choice C (“right and [HI] decreases”) contradicts itself; A/B have the wrong direction.'
            ]}
            answer="Shifts right and [HI] increases (choice D)"
          />
          <Worked
            title="Worked example — question bank: C(s) + H₂O(g) ⇌ H₂(g) + CO(g), endothermic"
            steps={[
              'Statement 1: add H₂ (a product) → shift backward (left) → [H₂O] rises. TRUE.',
              'Statement 2: decrease T on an endothermic reaction = removing a reactant → shift LEFT, so [CO] falls. The statement says forward → FALSE.',
              'Statement 3: add more C(s), a pure solid not in K → no shift. FALSE.'
            ]}
            answer="1 only"
          />
          <p className="font-semibold mt-2">Catalysts</p>
          <p>
            A catalyst (Chapter 14) provides a lower-activation-energy pathway. It lowers Eₐ for the forward <em>and</em> reverse reactions by the same
            amount, so both rates speed up equally. Equilibrium is reached <strong>sooner</strong>, but the position of equilibrium and the value of K are
            <strong> unchanged</strong>. Added to a system already at equilibrium, a catalyst causes <strong>no shift</strong> (Exam 2 Q19).
          </p>
          <p className="font-semibold mt-2">Master summary (every stress you can be asked about)</p>
          <StressTable />
          <ExamTip>
            Quiz 2 Q14 (heat as a reactant → raise T → right, more HI), Exam 2 Q17 (choice A, lowering T on an exothermic reaction, shifts right), Exam 2 Q19
            (catalyst → no shift), slide 67’s Haber table, and the bank’s endothermic C + H₂O statements. Also watch for “the equilibrium constant will
            increase/decrease” choices (Quiz 2 Q12/Q13): those are only correct when the temperature changes.
          </ExamTip>
          <Mnemonic title="Only temperature changes K" means="Concentration, pressure/volume, inert gas and catalysts shift Q or speed, never K. Only a temperature change alters K.">
            K is a frigid prude. Stuff in more reactant, pull product out, squeeze the room, bring in an argon third wheel, even break out a catalyst toy:
            K doesn’t budge. The only thing that changes K is turning the HEAT up or down.
          </Mnemonic>
          <Mnemonic title="Endo vs exo" means="Endothermic: heat is a reactant (raise T → right, K ↑). Exothermic: heat is a product (raise T → left, K ↓).">
            ENDOthermic: heat goes IN, it’s foreplay on the reactant side, so turn up the heat and it finishes RIGHT (K goes up). EXOthermic: heat comes OUT
            like the afterglow, it’s a product, so turning up the heat makes it back off LEFT (K goes down).
          </Mnemonic>
          <Mnemonic title="Catalyst" means="A catalyst speeds forward and reverse equally: same equilibrium position, same K, reached faster.">
            A catalyst is Viagra for both partners: everyone gets there faster, but you finish in exactly the same place. No shift, same K, just less waiting.
          </Mnemonic>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Reversible reaction', def: 'A reaction that can run both forward (reactants → products) and in reverse (products → reactants); written with ⇌.' },
      { term: 'Chemical equilibrium', def: 'The state where the forward and reverse rates are equal, so the concentrations of all species stay constant.', tag: 'core', tagColor: 'sky' },
      { term: 'Dynamic equilibrium', def: 'No change is observable at the macroscopic level, but both reactions are still occurring at the molecular level (Rf = Rr). Concentrations constant, not equal.', tag: 'Exam 2 Q1', tagColor: 'red' },
      { term: 'Homogeneous equilibrium', def: 'All reactants and products are in the same phase (all gases, or all aqueous).' },
      { term: 'Heterogeneous equilibrium', def: 'Species in more than one phase, e.g. CaCO₃(s) ⇌ CaO(s) + CO₂(g). Pure solids/liquids are left out of K.' },
      { term: 'Law of mass action', def: 'At equilibrium, [products]^coefficients ÷ [reactants]^coefficients equals a constant (K) at a given temperature.' },
      { term: 'Equilibrium constant (K)', def: 'The value of the mass-action ratio at equilibrium. Unitless, specific to the reaction as written, and changed only by temperature.', tag: 'core', tagColor: 'sky' },
      { term: 'Kc', def: 'Equilibrium constant written with molar concentrations (mol/L).' },
      { term: 'Kp', def: 'Equilibrium constant for gases written with partial pressures (atm). Kp = Kc(RT)^Δn.' },
      { term: 'Partial pressure', def: 'The pressure one gas in a mixture would exert by itself; P = [gas]·RT.' },
      { term: 'Δn', def: '(moles of gaseous products) − (moles of gaseous reactants) from the balanced equation; gases only.', tag: 'Exam 2 Q6', tagColor: 'red' },
      { term: 'Product-favored', def: 'K > 1 (especially K ≫ 1): the equilibrium mixture is mostly products; equilibrium “lies to the right”.' },
      { term: 'Reactant-favored', def: 'K < 1 (especially K ≪ 1): the equilibrium mixture is mostly reactants; equilibrium “lies to the left”.' },
      { term: 'Reaction quotient (Q)', def: 'Same expression as K but evaluated with the concentrations at any moment. Compared with K to predict the direction of shift.', tag: 'core', tagColor: 'sky' },
      { term: 'ICE table', def: 'Initial / Change / Equilibrium bookkeeping table; changes follow the coefficient ratio; only the E row goes into K.' },
      { term: 'x (in an ICE table)', def: 'The unknown amount (mol/L) that reacts on the way to equilibrium, multiplied by each coefficient in the C row.' },
      { term: 'Small-x approximation', def: 'Assume [A]₀ − x ≈ [A]₀ when K is small; valid (course rule) when 100 × K < [A]₀.' },
      { term: 'Quadratic formula', def: 'x = [−b ± √(b² − 4ac)]/2a, used when the approximation fails; keep the physically sensible (positive, ≤ initial) root.' },
      { term: 'Le Chatelier’s principle', def: 'When a system at equilibrium is disturbed, it shifts in the direction that minimizes (partly undoes) the disturbance.', tag: 'Exam 2 Q15', tagColor: 'red' },
      { term: 'Shift right / left', def: 'Net forward reaction (more products) / net reverse reaction (more reactants) while returning to equilibrium.' },
      { term: 'Inert gas', def: 'An unreactive gas (Ar, He). Added at constant volume it changes no reacting concentration: no shift.' },
      { term: 'Endothermic / exothermic', def: 'ΔH > 0, heat acts as a reactant / ΔH < 0, heat acts as a product. Decides which way a temperature change shifts the equilibrium and K.' },
      { term: 'Catalyst', def: 'Speeds forward and reverse reactions equally by lowering Eₐ; equilibrium is reached faster but the position and K do not change.' }
    ],
    laws: [
      { name: 'Equilibrium-constant expression (law of mass action)', desc: 'aA + bB ⇌ cC + dD:  Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ). Products over reactants, each raised to its stoichiometric coefficient; omit pure solids, pure liquids and solvent water.' },
      { name: 'Kp expression', desc: 'Same form with partial pressures: Kp = P(C)ᶜ P(D)ᵈ / (P(A)ᵃ P(B)ᵇ).' },
      { name: 'Kp–Kc conversion', desc: 'Kp = Kc(RT)^Δn, R = 0.08206 L·atm/(mol·K), T in K, Δn = mol gas products − mol gas reactants. Kp = Kc when Δn = 0.' },
      { name: 'Equilibrium from rates', desc: 'At equilibrium Rf = Rr; for A ⇌ B, kf[A] = kr[B] → K = [B]/[A] = kf/kr.' },
      { name: 'Reaction quotient', desc: 'Q has the same form as K with current concentrations. Q < K → shift right; Q = K → at equilibrium; Q > K → shift left.' },
      { name: 'Reversing a reaction', desc: 'K_new = 1/K_old.' },
      { name: 'Multiplying coefficients by n', desc: 'K_new = (K_old)ⁿ (n = ½ → square root).' },
      { name: 'Adding reactions', desc: 'K_net = K₁ × K₂ × K₃ …' },
      { name: 'Small-x criterion', desc: 'If 100 × K < [A]₀, then [A]₀ − x ≈ [A]₀ and the quadratic is not needed.' },
      { name: 'Quadratic formula (on the formula sheet)', desc: 'ax² + bx + c = 0 → x = [−b ± √(b² − 4ac)] / 2a.' },
      { name: 'Le Chatelier’s principle', desc: 'A stressed equilibrium shifts to partly undo the stress (concentration, volume/pressure, temperature).' },
      { name: 'Temperature and K', desc: 'Endothermic: K increases with T. Exothermic: K decreases with T. Temperature is the only stress that changes K.' }
    ],
    methods: [
      { name: 'Write a K expression', expand: 'products/reactants · coefficients → exponents · drop (s), (l), solvent H₂O', desc: '1) Products on top, reactants on bottom. 2) Raise each bracket to its coefficient. 3) Multiply, never add. 4) Cross out solids, pure liquids and water-as-solvent (write 1 if a side is empty). 5) No units.' },
      { name: 'Convert Kc ↔ Kp', expand: 'Kp = Kc(RT)^Δn', desc: '1) Δn = gas moles (products) − gas moles (reactants). 2) T in kelvin. 3) RT with R = 0.08206. 4) Kp = Kc × (RT)^Δn, or Kc = Kp ÷ (RT)^Δn. 5) Sanity check: Δn > 0 → Kp > Kc; Δn < 0 → Kp < Kc; Δn = 0 → equal.' },
      { name: 'Predict the direction with Q', expand: 'Q vs K', desc: '1) Write Q exactly like K. 2) Plug in the current (non-equilibrium) concentrations. 3) Q < K → right (forms products); Q > K → left (forms reactants); Q = K → at equilibrium.' },
      { name: 'Get K for a new equation', expand: 'flip → 1/K · scale → Kⁿ · add → multiply', desc: '1) Write the target. 2) For each given equation decide: flip? (1/K) scale by n? (Kⁿ). 3) Add the modified equations and check that intermediates cancel. 4) Multiply the modified K values.' },
      { name: 'K from equilibrium data', expand: 'plug in (convert mol → M first)', desc: '1) Convert moles to mol/L (÷ volume). 2) Write K. 3) Substitute equilibrium values with exponents. For Kp use partial pressures directly.' },
      { name: 'K from initial values + one equilibrium value', expand: 'ICE table', desc: '1) I row from the problem. 2) The species with a known equilibrium value gives its change (E − I). 3) Scale that change by the coefficients to fill the C row (reactants −, products +). 4) E = I + C. 5) Plug the E row into K.' },
      { name: 'Equilibrium concentrations from K', expand: 'ICE with x → perfect square / small-x / quadratic', desc: '1) ICE table in terms of x. 2) Substitute the E row into K = number. 3) Perfect square? take √ of both sides. 4) Else if 100 × K < [A]₀: drop −x next to [A]₀ and solve. 5) Else: rearrange to ax² + bx + c = 0 and use the quadratic; keep the positive, physically possible root. 6) Compute every concentration and check by plugging back into K.' },
      { name: 'Le Chatelier prediction', expand: 'name the stress → which side relieves it → does K change?', desc: 'Concentration: shift away from what you added / toward what you removed (solids/liquids: no shift). Volume: smaller V → fewer gas moles; larger V → more gas moles; Δn = 0 → none. Inert gas at constant V → none. Temperature: put heat in the equation (endo = reactant, exo = product) and treat it as a concentration change; K changes. Catalyst → no shift.' }
    ],
    mnemonics: [
      { name: 'Dynamic equilibrium', mnemonic: 'Equilibrium isn’t when the sex stops. It’s when both partners are going at exactly the same rate: the bed’s still rocking, the totals just stop changing.', means: 'Forward rate = reverse rate; both still running; concentrations constant but NOT equal.' },
      { name: 'Who gets into K', mnemonic: 'Gases and aqueous ions Get Action; Solids and Liquids stay Solo and Lonely, and solvent water is the sober friend who doesn’t count.', means: 'Only (g) and (aq) appear in K; pure (s), pure (l) and solvent water are omitted.' },
      { name: 'Coefficients are exponents', mnemonic: 'Coefficients go UP, not in: 2NO gets raised to [NO]², never stuffed inside as [2NO].', means: 'Coefficients become powers on the brackets, never multipliers or bracket contents.' },
      { name: 'Δn and Kp = Kc(RT)^Δn', mnemonic: 'Δn is the hookup scorecard: gassy ones who left (products) minus gassy ones who showed up (reactants). The solids passed out on the couch don’t count. Same number in and out → Kp = Kc.', means: 'Δn = gas moles products − gas moles reactants; Δn = 0 → Kp = Kc.' },
      { name: 'Size of K', mnemonic: 'Big K: everybody finishes, the room’s full of products. Tiny K: blue balls, all reactants sitting there. And a huge payoff can still take all night.', means: 'K ≫ 1 product-favored; K ≪ 1 reactant-favored; K says nothing about rate.' },
      { name: 'Q vs K', mnemonic: 'Q is where you are, K is where you finish. Q < K: you haven’t come yet, keep thrusting RIGHT. Q > K: you overshot and made a mess, pull back LEFT.', means: 'Q < K → shift right (make products); Q > K → shift left (make reactants); Q = K → at equilibrium.' },
      { name: 'Manipulating K', mnemonic: 'Flip the reaction like a partner in bed → 1/K. Go twice as hard (×2) → K SQUARED, not doubled. Stack reactions into a threesome → MULTIPLY the K’s. Nobody adds in bed math.', means: 'Reverse → 1/K; ×n → Kⁿ; add reactions → multiply K’s.' },
      { name: 'ICE tables', mnemonic: 'I Came Early: what you started with, how much changed (in coefficient ratio), what was left at the End. Only the End goes into K.', means: 'Initial, Change (coefficient ratio), Equilibrium = I + C; plug only E into K.' },
      { name: 'Small-x approximation', mnemonic: 'Size matters: x only counts as negligible if [A]₀ is 100× bigger than K. Otherwise it’s not as small as you claim, so whip out the quadratic.', means: 'Use [A]₀ − x ≈ [A]₀ only if 100 × K < [A]₀; otherwise solve the quadratic.' },
      { name: 'Le Chatelier (concentration)', mnemonic: 'Le Chatelier is a contrary little pervert: whatever you shove in, it uses up; whatever you pull out, it makes more of.', means: 'Add a species → shift away from it; remove a species → shift toward it; K unchanged.' },
      { name: 'Pressure / volume', mnemonic: 'Squeeze the room and they pair off into fewer couples; give them a bigger room and it turns into an orgy.', means: 'Decrease V (raise P) → fewer gas moles; increase V → more gas moles; equal moles → no shift.' },
      { name: 'Inert gas', mnemonic: 'Argon is the creepy guy in the corner of the orgy: room’s more crowded, but he touches nobody, so nothing shifts.', means: 'Inert gas at constant volume: no change in reacting concentrations → no shift, K unchanged.' },
      { name: 'Only temperature changes K', mnemonic: 'K is a frigid prude: more reactant, less product, a squeeze, an argon third wheel, even a catalyst toy, and K won’t budge. Only turning the HEAT up or down changes K.', means: 'Temperature is the only stress that changes the value of K.' },
      { name: 'Endo vs exo + catalyst', mnemonic: 'ENDO: heat goes in as foreplay (reactant), so heat it up and it finishes RIGHT. EXO: heat comes out as afterglow (product), so heat makes it back off LEFT. A catalyst is Viagra for both partners: faster, same finish.', means: 'Endothermic: raise T → right, K ↑. Exothermic: raise T → left, K ↓. Catalyst: no shift, same K.' }
    ],
    diagrams: [
      { title: 'Q slides toward K', visual: <QKLine maxWidth={420} />, caption: 'Q < K → reaction runs right; Q > K → reaction runs left; Q = K → at equilibrium.' },
      { title: 'Dynamic equilibrium', visual: <RateConvergeGraph maxWidth={400} />, caption: 'Forward rate falls, reverse rate rises; equilibrium begins where they become equal, and both reactions keep going.' },
      { title: 'Every Le Chatelier stress at a glance', visual: <StressTable />, caption: 'Only temperature changes K. Count only gas moles for volume/pressure changes.' },
      {
        title: 'ICE table template',
        visual: (
          <Ice
            eq="aA ⇌ bB"
            cols={['[A]', '[B]']}
            rows={[
              ['I', '[A]₀', '[B]₀ (often 0)'],
              ['C', '−a·x', '+b·x'],
              ['E', '[A]₀ − a·x', '[B]₀ + b·x']
            ]}
          />
        ),
        caption: 'Changes follow the coefficients; only the E row goes into K.'
      }
    ]
  },
  questions: [
    // ================= Exam 2 (2025), Q1–Q19 (Chapter 15) =================
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q1',
      difficulty: 'E',
      q: 'For a reversible reaction at equilibrium, which of the following statements is always true?',
      choices: [
        'The forward and reverse reaction rates are equal',
        'The concentrations of reactants and products are equal',
        'The forward reaction has stopped',
        'The reverse reaction has stopped'
      ],
      correct: 0,
      explanation:
        'A is the definition of dynamic equilibrium: Rate(forward) = Rate(reverse), so there is no NET change.\nB is the classic trap: the concentrations become CONSTANT, not EQUAL. On slide 5 [HI] levels off near 0.027 M while [H₂] levels off near 0.0035 M.\nC and D are wrong because equilibrium is dynamic: both reactions keep running at the molecular level; they just cancel each other out.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q2',
      difficulty: 'E',
      q: 'If the equilibrium constant (Kc) for a reaction is very large (e.g., 1x10¹⁵), it indicates:',
      choices: [
        'The reaction favors the reactants',
        'The reaction favors the products',
        'Approximately equal concentrations of reactants and products are present',
        'The reaction is very slow'
      ],
      correct: 1,
      explanation:
        'Kc = [products]/[reactants]. A value of 10¹⁵ means the numerator is enormous compared with the denominator, so the equilibrium mixture is almost all products: product-favored (B). The key’s note: “↑Kc = ↑[Product] / ↓[Reactant]”.\nA describes K ≪ 1. C describes K ≈ 1. D mixes up equilibrium with kinetics: K tells you how FAR a reaction goes, never how FAST.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q3',
      difficulty: 'M',
      q: 'Which of the following statements about the reaction quotient, Qc, is false?',
      choices: [
        'The value of Qc can be used to predict equilibrium concentrations',
        'It has the same expression as Kc',
        'Its value is calculated using nonequilibrium concentrations',
        'If Qc > Kc, the reaction must move to equilibrium by forming more reactants',
        'If Qc < Kc, the reaction must move to equilibrium by forming more products'
      ],
      correct: 0,
      explanation:
        'A is the FALSE statement. Comparing Q with K only tells you the DIRECTION a mixture will shift; to get the actual equilibrium concentrations you need K (with an ICE table). The instructor’s margin note: “only Kc can be used to predict Equilibrium conc.”\nB is true: Q is written exactly like K.\nC is true: Q uses whatever the concentrations are right now.\nD is true: Q > K means too much product, so the reaction runs left and forms reactants.\nE is true: Q < K means too little product, so the reaction runs right and forms products.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q4',
      difficulty: 'E',
      q: 'For the reaction: Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq), the equilibrium constant expression (Kc) is:',
      choices: [
        '[FeSCN²⁺] / ([Fe³⁺] + [SCN⁻])',
        '[Fe³⁺][SCN⁻] / [FeSCN²⁺]',
        '[FeSCN²⁺] / ([Fe³⁺][SCN⁻])',
        '([Fe³⁺][SCN⁻]) / [FeSCN²⁺]²'
      ],
      correct: 2,
      explanation:
        'Products over reactants, terms multiplied, each raised to its coefficient (all are 1): Kc = [FeSCN²⁺] / ([Fe³⁺][SCN⁻]) (C).\nA adds the reactant concentrations; terms are always multiplied.\nB is upside down (that is 1/Kc).\nD is upside down and adds an exponent of 2 that is not in the balanced equation.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q5',
      difficulty: 'E',
      q: 'Express the equilibrium constant (Kc) for the following reaction.\nCH₄(g) + 2 O₂(g) ⇌ CO₂(g) + 2 H₂O(g)',
      choices: [
        '([CH₄][O₂]) / ([CO₂][H₂O])',
        '([CH₄][2O₂]²) / ([CO₂][2H₂O]²)',
        '([CO₂][H₂O]²) / ([CH₄][O₂]²)',
        '([CO₂][2H₂O]²) / ([CH₄][2O₂]²)',
        '([CH₄][O₂]²) / ([CO₂][H₂O]²)'
      ],
      correct: 2,
      explanation:
        'Kc = [CO₂][H₂O]² / ([CH₄][O₂]²) (C).\nEvery species is a gas, so every species appears. Water is H₂O(g) here, not liquid solvent, so it is NOT left out.\nCoefficients become exponents, never numbers inside the bracket, so B and D ([2O₂], [2H₂O]) are wrong.\nA and E have reactants on top (upside down), and A also drops the exponents.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q6',
      difficulty: 'E',
      q: 'What is Δn for the following equation in relating Kc to Kp? Δn is change in the number of moles.\nN₂O₄(g) ⇌ 2 NO₂(g)',
      choices: ['-1/2', '-1', '2', '-5', '1'],
      correct: 4,
      explanation:
        'Δn = (moles of gaseous products) − (moles of gaseous reactants) = 2 − 1 = +1 (E).\n−1 (B) is the reactants-minus-products mistake. 2 (C) is just the product count. The others don’t come from the coefficients.\nSo here Kp = Kc(RT)¹.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q7',
      difficulty: 'M',
      q: 'A quantity of HI was sealed in a tube, heated to 425ºC and held at this temperature until equilibrium was reached. The concentration of HI in the tube at equilibrium was found to be 0.0706 M. Calculate the equilibrium concentration of H₂ and I₂.\nFor the gas-phase reaction: H₂(g) + I₂(g) ⇌ 2HI(g)   Kc = 54.6 at 425ºC',
      choices: ['9.55 x 10⁻³ M', '1.17 x 10⁻³ M', '1.85 x 10⁻⁴ M', '4.78 x 10⁻³ M', '2.34 x 10⁻³ M'],
      correct: 0,
      explanation:
        'Only HI was sealed in, so the reaction runs backwards and makes H₂ and I₂ in a 1:1 ratio. Call each x.\nICE (instructor’s table): I: H₂ 0, I₂ 0 | C: +x, +x | E: x, x, [HI] = 0.0706\nKc = [HI]² / ([H₂][I₂]) → 54.6 = (0.0706)² / x²\nx² = (0.0706)² / 54.6\nx = 0.0706 / √54.6 = 0.0706 / 7.389 = 9.55 × 10⁻³ M\n[H₂] = [I₂] = 9.55 × 10⁻³ M (A).\nD (4.78 × 10⁻³) is exactly half the right answer, from an extra ÷2. The other values don’t come from the correct setup; in particular, don’t forget the square root.'
    },
    {
      type: 'diagram',
      source: 'Exam 2 (2025) · Q8',
      difficulty: 'E',
      q: 'At what time (in seconds) is equilibrium established?',
      visual: <ExamQ8Graph maxWidth={500} />,
      choices: ['0 seconds', '1 second', '7.5 seconds', '10 seconds'],
      correct: 2,
      explanation:
        'Equilibrium is established when the concentrations stop changing, i.e. where BOTH curves become flat and stay flat. On the exam graph that happens around 6–7.5 s; the instructor drew a vertical line at 7.5 s (C).\nB (1 s) is the trap: that is where the [A]/[B] curve crosses the [C] curve. Equal concentrations do not mean equilibrium; both are still changing steeply there.\nA (0 s) is the start, when only A and B are present. D (10 s) is also on the plateau, but equilibrium was already established before then, and 7.5 s is the instructor’s marked answer.\nCheck: 3.0007 / (0.9992)² = 3.005 = K ✓.'
    },
    {
      type: 'diagram',
      source: 'Exam 2 (2025) · Q9',
      difficulty: 'E',
      q: 'Using the data below calculate the value of A.\nN₂ (g) + O₂ (g) ⇌ 2NO (g)',
      visual: (
        <Ice
          cols={['N₂', 'O₂', '2NO']}
          rows={[
            ['Initial', '0.400', '0.400', '0.00'],
            ['Change', 'A', '', ''],
            ['Equilibrium', '0.200', '', '']
          ]}
        />
      ),
      choices: ['-0.200', '+0.600', '-0.500', '-0.800'],
      correct: 0,
      explanation:
        'Change = Equilibrium − Initial = 0.200 − 0.400 = −0.200 M (A). It is negative because N₂ is a reactant being used up.\nB (+0.600) adds the two numbers instead of subtracting. C and D don’t match the table.\nFilling in the rest (instructor’s key): O₂ also changes by −0.200 (1:1 with N₂) → 0.200 M; NO changes by +2 × 0.200 = +0.400 → 0.400 M.'
    },
    {
      type: 'diagram',
      source: 'Exam 2 (2025) · Q10',
      difficulty: 'M',
      q: 'Using the data below calculate the equilibrium constant Kc eq.\nN₂ (g) + O₂ (g) ⇌ 2NO (g)',
      visual: (
        <Ice
          cols={['N₂', 'O₂', '2NO']}
          rows={[
            ['Initial', '0.400', '0.400', '0.00'],
            ['Change', '', '', ''],
            ['Equilibrium', '0.200', '', '']
          ]}
        />
      ),
      choices: ['4', '6', '8', '2'],
      correct: 0,
      explanation:
        'Complete the ICE table first:\nChange: N₂ −0.200, O₂ −0.200, NO +2(0.200) = +0.400\nEquilibrium: [N₂] = 0.200, [O₂] = 0.200, [NO] = 0.400 M\nKc = [NO]² / ([N₂][O₂]) = (0.400)² / ((0.200)(0.200)) = 0.160 / 0.0400 = 4 (A)\nD (2) is 0.400/0.200, from forgetting to square [NO] and dropping one denominator term. If you forget the factor of 2 for NO you get [NO] = 0.200 and K = 1. B and C don’t come from a correct setup.'
    },
    {
      type: 'short',
      source: 'Exam 2 (2025) · Q11',
      difficulty: 'M',
      q: 'Why aren’t solids or liquids included in an equilibrium expression?',
      answer:
        'The equilibrium constant relates concentrations of reactants and products that can change. The “concentration” of a pure solid or pure liquid is fixed (it equals its density divided by its molar mass) and does not change as the reaction proceeds, no matter how much of it is present. Since it is constant, it becomes part of the value of the equilibrium constant itself, so it is left out of the expression. (Experiments confirm that the equilibrium concentrations of the other species do not depend on how much solid is present.)',
      keyPoints: [
        'K relates concentrations that change during the reaction',
        'Pure solids and liquids have a constant concentration (density/molar mass), independent of amount',
        'That constant is absorbed into the value of K',
        'So only gases and aqueous species appear (water as solvent is also omitted)'
      ],
      explanation:
        'Instructor’s key: “The equilibrium constant relates different concentrations of reactants and products to one another. Since the concentrations of liquids and solids are constant, their concentration(s) becomes part of the constant value of the equilibrium constant.”'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q12',
      difficulty: 'M',
      q: 'For which of the following reactions are the numerical values of Kp and Kc the same?\n1. 2SO₂(g) + O₂(g) ⇌ 2SO₃(g)\n2. N₂(g) + O₂(g) ⇌ 2NO(g)\n3. H₂(g) + I₂(g) ⇌ 2HI(g)',
      choices: ['1 only', '2 only', '1 and 2', '2 and 3', '1, 2, and 3'],
      correct: 3,
      explanation:
        'Kp = Kc(RT)^Δn, so Kp = Kc only when Δn = 0 (same moles of gas on both sides).\n1: 3 mol gas → 2 mol gas, Δn = −1 → Kp ≠ Kc.\n2: 2 → 2, Δn = 0 → Kp = Kc ✓\n3: 2 → 2, Δn = 0 → Kp = Kc ✓\nAnswer: 2 and 3 (D). Any choice that includes reaction 1 (A, C, E) is wrong; B misses reaction 3.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q13',
      difficulty: 'M',
      q: 'Kc = 0.040 for the system below at 450 ºC: PCl₅(g) ⇌ PCl₃(g) + Cl₂(g). Evaluate Kp for the reaction at 450 ºC. R = 0.082 (L.atm/K.mol), T(K)=T(ºC)+273',
      choices: ['0.40', '0.64', '2.4', '0.052', '6.7 x 10⁻⁴'],
      correct: 2,
      explanation:
        'Δn = (1 + 1) − 1 = +1\nT = 450 + 273 = 723 K\nKp = Kc(RT)^Δn = 0.040 × (0.082 × 723)¹\n= 0.040 × 59.29 = 2.37 → 2.4 (C)\nCheck: Δn > 0 so Kp must be bigger than Kc ✓. E (6.7 × 10⁻⁴) is what you get by dividing by RT instead of multiplying. Using 450 instead of 723 K gives 1.5, also wrong.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q14',
      difficulty: 'M',
      q: 'For the reaction N₂O₄(g) ⇌ 2NO₂(g), Kp = 0.148 at a temperature of 298 K. What is Kp for the following reaction?\n12NO₂(g) ⇌ 6N₂O₄(g)',
      choices: ['6.76', '0.888', '1.05 × 10⁻⁵', '1.13', '9.52 × 10⁴'],
      correct: 4,
      explanation:
        'The new equation is the original REVERSED (NO₂ now on the left) and MULTIPLIED BY 6 (2 → 12, 1 → 6).\nReverse → 1/K; ×6 → raise to the 6th power.\nKp₂ = 1 / (Kp₁)⁶ = 1 / (0.148)⁶ = 1 / 1.051 × 10⁻⁵ = 9.52 × 10⁴ (E)\nC (1.05 × 10⁻⁵) forgets to take the reciprocal. B (0.888) multiplies K by 6 instead of raising it to the 6th power. A (6.76) is 1/0.148, reversed only.'
    },
    {
      type: 'short',
      source: 'Exam 2 (2025) · Q15',
      difficulty: 'E',
      q: 'Define Le Chatelier’s Principle?',
      answer:
        'Le Chatelier’s principle states that when a chemical system at equilibrium is disturbed (by a change in concentration, pressure/volume, or temperature), the system shifts in the direction that minimizes (partly counteracts) the disturbance and establishes a new equilibrium.',
      keyPoints: [
        'Applies to a system already at equilibrium',
        'A disturbance/stress is applied (concentration, volume/pressure, temperature)',
        'The system shifts in the direction that reduces/counteracts the stress',
        'A new equilibrium is reached'
      ],
      explanation:
        'Instructor’s key: “Le Chatelier’s Principle states that when a chemical system at equilibrium is disturbed, the system shifts in a direction that minimizes the disturbance.”'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q16',
      difficulty: 'M',
      q: 'Adding an inert gas to a gaseous equilibrium at constant volume will:',
      choices: ['Shift the equilibrium', 'Increase the reaction rate', 'Change the equilibrium constant', 'Not affect the equilibrium'],
      correct: 3,
      explanation:
        'At constant volume the inert gas raises the TOTAL pressure, but the moles and the volume of each reacting gas are unchanged, so their concentrations and partial pressures are unchanged. Q still equals K → no shift (D).\nA is the trap (“more pressure → shift to fewer moles”): only a pressure change caused by changing the VOLUME shifts an equilibrium.\nB: the inert gas does not react or lower Eₐ.\nC: only temperature changes K.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q17',
      difficulty: 'M',
      q: 'Consider the following equilibrium.\nPCl₃(g) + Cl₂(g) ⇌ PCl₅(g)   ΔH = –92 kJ\nThe concentration of PCl₃ at equilibrium can be increased by:',
      choices: ['decreasing the temperature', 'adding Cl₂ to the system', 'adding PCl₅ to the system', 'increasing the pressure', 'adding a catalyst'],
      correct: 2,
      explanation:
        'PCl₃ is a reactant, so we need a shift to the LEFT.\nC: adding PCl₅ (a product) shifts the equilibrium left, producing more PCl₃ ✓ (key: “Increasing [PCl₅] will shift the equilibrium to the left — producing more reactants.”)\nA: the reaction is exothermic (heat is a product). Lowering T removes heat → shifts RIGHT → less PCl₃.\nB: adding Cl₂ (a reactant) shifts right → less PCl₃.\nD: higher pressure shifts toward fewer gas moles (2 → 1) = right → less PCl₃.\nE: a catalyst causes no shift.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q18',
      difficulty: 'M',
      q: 'In which of the following reactions does a decrease in the volume of the reaction vessel at constant temperature favor the formation of the products?',
      choices: [
        '2 H₂(g) + O₂(g) ⇌ 2 H₂O(g)',
        'NO₂(g) + CO(g) ⇌ NO(g) + CO₂(g)',
        'H₂(g) + I₂(g) ⇌ 2 HI(g)',
        '2 O₃(g) ⇌ 3 O₂(g)',
        'MgCO₃(s) ⇌ MgO(s) + CO₂(g)'
      ],
      correct: 0,
      explanation:
        'Decreasing the volume (= increasing the pressure) shifts toward the side with FEWER moles of gas. Products are favored only if the product side has fewer gas moles.\nA: 3 → 2 ✓ shifts right.\nB: 2 → 2 and C: 2 → 2, so Δn = 0 and there is no shift.\nD: 2 → 3, shifts LEFT.\nE: 0 → 1 (the solids don’t count), shifts LEFT.'
    },
    {
      type: 'mcq',
      source: 'Exam 2 (2025) · Q19',
      difficulty: 'E',
      q: 'If a catalyst is added to a reaction at equilibrium, the equilibrium will:',
      choices: [
        'Shift to the right (towards products)',
        'Shift to the left (towards reactants)',
        'Not shift',
        'It depends on whether the reaction is endothermic or exothermic'
      ],
      correct: 2,
      explanation:
        'A catalyst lowers the activation energy of the forward AND reverse reactions by the same amount, so both speed up equally. Equilibrium is reached faster, but the equilibrium position and K are unchanged: no shift (C).\nA and B would require Q or K to change, and a catalyst changes neither. D: endothermic vs exothermic matters for TEMPERATURE changes, not catalysts.'
    },

    // ================= Quiz 2 (2025), Q1–Q15 (all Chapter 15) =================
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q1',
      difficulty: 'M',
      q: 'Which of the following statements is/are CORRECT?\n1. For a chemical system, if the reaction quotient (Q) is greater than K, reactant must be converted to products to reach equilibrium.\n2. For a chemical system at equilibrium, the forward and reverse rates of reaction are equal.\n3. For a chemical system at equilibrium, the concentrations of products divided by the concentrations of reactants equals one.',
      choices: ['1 only', '2 only', '3 only', '1 and 2', '1, 2, and 3'],
      correct: 1,
      explanation:
        'Statement 1 is FALSE: if Q > K there is too much product, so products must be converted to reactants (shift left). It has the direction backwards.\nStatement 2 is TRUE: dynamic equilibrium means Rf = Rr.\nStatement 3 is FALSE: products ÷ reactants (with exponents) equals K, and K is generally not 1. Instructor’s note: “K does not always equal ONE at Equil.”\nOnly 2 → B.'
    },
    {
      type: 'short',
      source: 'Quiz 2 (2025) · Q2',
      difficulty: 'M',
      q: 'Can the Kp and Kc for a reaction ever have the same value? Why or why not? Explain?',
      answer:
        'Yes, they can have the same value. Kp is written with partial pressures and Kc with concentrations, and the two are related through the factor RT: Kp = Kc(RT)^Δn, where Δn = (moles of gaseous products) − (moles of gaseous reactants). When the number of moles of gaseous reactants equals the number of moles of gaseous products, Δn = 0, (RT)⁰ = 1, the RT factors cancel, and Kp = Kc. Example: H₂(g) + I₂(g) ⇌ 2HI(g).',
      keyPoints: [
        'Yes',
        'Kp = Kc(RT)^Δn, related through RT',
        'Δn = moles gaseous products − moles gaseous reactants',
        'When Δn = 0, (RT)⁰ = 1, so Kp = Kc (e.g. H₂ + I₂ ⇌ 2HI)'
      ],
      explanation:
        'The instructor’s handwritten work: “Kp = Kc(RT)^Δn; Δn = 0, Kp = Kc.” (Pedantic aside: they would also be equal if RT happened to be exactly 1, at about 12 K, which is never the intended answer.)'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q3',
      difficulty: 'E',
      q: 'Express the equilibrium constant for the following reaction. Two of the reactants are in a solid phase.\n4 Al(s) + 3 O₂(g) ⇌ 2 Al₂O₃(s)',
      choices: ['[Al₂O₃]² / ([O₂]³[Al]⁴)', '1 / [3O₂]³', '1 / [O₂]³', 'K = [O₂]³', 'K = [3O₂]³'],
      correct: 2,
      explanation:
        'Pure solids are left out of K. Here Al(s) and Al₂O₃(s) are both solids, so the only species left is O₂(g), a reactant (denominator) with exponent 3: K = 1/[O₂]³ (C).\nA includes the solids. B and E put the coefficient inside the bracket. D is upside down (O₂ is a reactant, so it belongs on the bottom).\nNote on the wording: the stem says “two of the reactants” are solid, but only ONE reactant (Al) is solid; the other solid, Al₂O₃, is a product. Either way both solids are omitted, so the answer is unaffected.'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q4',
      difficulty: 'E',
      q: 'Which of the following expressions for K is correct for the reaction given below?\nAl³⁺(aq) + 4 OH⁻(aq) ⇌ Al(OH)₄⁻(aq)',
      choices: [
        'K = [Al³⁺][OH⁻] / [Al(OH)₄⁻]',
        'K = [Al(OH)₄⁻] / [OH⁻]⁴',
        'K = [Al(OH)₄⁻] / ([Al³⁺][OH⁻])',
        'K = [Al³⁺][OH⁻]⁴ / [Al(OH)₄⁻]',
        'K = [Al(OH)₄⁻] / ([Al³⁺][OH⁻]⁴)'
      ],
      correct: 4,
      explanation:
        'Product on top, reactants multiplied on the bottom, each raised to its coefficient (OH⁻ has coefficient 4): K = [Al(OH)₄⁻] / ([Al³⁺][OH⁻]⁴) (E). All species are aqueous, so all appear.\nA and D are upside down. B leaves out Al³⁺. C forgets the exponent 4.'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q5',
      difficulty: 'M',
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
        'Qc = [H₂][I₂] / [HI]² = (0.50)(0.10) / (2.0)² = 0.050 / 4.0 = 0.0125 ≈ 0.013\nCompare: Qc = 0.013 < Kc = 0.020 → too little product → the reaction runs forward (right), making more H₂ and I₂ (B).\nC pairs Q < K with the wrong direction. D and E have Q > K, which is false. A is false because Q ≠ K.\n(Choice D is printed on the original with “12” for I₂; it is fixed here. It is wrong either way.)'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q6',
      difficulty: 'M',
      q: 'For which of the following reactions is Kp = Kc?',
      choices: [
        '2 CO₂(g) ⇌ 2 CO(g) + O₂(g)',
        'CH₄(g) + 2 O₂(g) ⇌ CO₂(g) + 2 H₂O(g)',
        'C(s) + H₂O(g) ⇌ H₂(g) + CO(g)',
        'NH₃(g) ⇌ 3/2 H₂(g) + 1/2 N₂(g)',
        '2 O₃(g) ⇌ 3 O₂(g)'
      ],
      correct: 1,
      explanation:
        'Kp = Kc only when Δn (gas) = 0.\nA: 2 → 3, Δn = +1.\nB: 1 + 2 = 3 → 1 + 2 = 3, Δn = 0 ✓\nC: solid C doesn’t count, so 1 → 2, Δn = +1 (the trap is counting C(s)).\nD: 1 → 3/2 + 1/2 = 2, Δn = +1.\nE: 2 → 3, Δn = +1.'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q7',
      difficulty: 'M',
      q: 'Given the following chemical equilibrium:\nCOCl₂(g) ⇌ CO(g) + Cl₂(g)\nCalculate the value of Kc when Kp = 6.5 × 10¹¹ at 298 K. (R = 0.08206 L·atm/mol · K)',
      choices: ['1.5 × 10⁻¹²', '3.8 × 10⁻¹¹', '1.1 × 10⁹', '2.7 × 10¹⁰', '1.6 × 10¹³'],
      correct: 3,
      explanation:
        'Δn = (1 + 1) − 1 = +1\nKp = Kc(RT)^Δn → 6.5 × 10¹¹ = Kc[(0.08206)(298)]¹\nKc = 6.5 × 10¹¹ / 24.45 = 2.66 × 10¹⁰ ≈ 2.7 × 10¹⁰ (D)\nE (1.6 × 10¹³) multiplies by RT instead of dividing. C (1.1 × 10⁹) divides by (RT)² (wrong Δn). A and B are reciprocals of the right numbers. Check: Δn > 0 → Kc < Kp ✓.'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q8',
      difficulty: 'M',
      q: 'Consider the following reversible reaction. In a 3.00 liter container, the following amounts are found in equilibrium at 400 °C: 0.0420 mole N₂, 0.516 mole H₂ and 0.0357 mole NH₃. Evaluate Kc? (Hint: you must convert moles to Molar Concentration)\nN₂(g) + 3H₂(g) ⇌ 2NH₃(g)',
      choices: ['0.202', '1.99', '16.0', '4.94', '0.503'],
      correct: 1,
      explanation:
        'Convert to molarity first:\n[N₂] = 0.0420 mol / 3.00 L = 0.01400 M\n[H₂] = 0.516 / 3.00 = 0.1720 M\n[NH₃] = 0.0357 / 3.00 = 0.01190 M\nKc = [NH₃]² / ([N₂][H₂]³) = (0.01190)² / [(0.01400)(0.1720)³]\n= 1.416 × 10⁻⁴ / (0.01400 × 5.088 × 10⁻³) = 1.416 × 10⁻⁴ / 7.124 × 10⁻⁵ = 1.99 (B)\nPlugging in moles without dividing by 3.00 L gives 0.221, which is wrong because Δn ≠ 0 means the volume does not cancel.'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q9',
      difficulty: 'E',
      q: 'Consider the reversible reaction at equilibrium at 392°C:\n2A(g) + B(g) ⇌ C(g)\nThe partial pressures are found to be: A= 6.70 atm, B= 10.1 atm, C= 3.60 atm. Evaluate Kp for this reaction.',
      choices: ['7.94 x 10⁻³', '0.146', '0.0532', '54.5', '121'],
      correct: 0,
      explanation:
        'Kp = P_C / (P_A² × P_B) = 3.60 / ((6.70)² × 10.1)\n= 3.60 / (44.89 × 10.1) = 3.60 / 453.4 = 7.94 × 10⁻³ (A)\nC (0.0532) forgets to square P_A: 3.60/(6.70 × 10.1). The temperature is a distractor: you need T only to convert between Kc and Kp. (The handwritten key’s “(0.1)” is the 10.1 with the 1 merged into the parenthesis.)'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q10',
      difficulty: 'M',
      q: 'If the equilibrium constant for the reaction A + 2 B ⇌ C + 5/2 D has a value of 4.0, what is the value of the equilibrium constant for the reaction 2C + 5D ⇌ 2A + 4B at the same temperature?',
      choices: ['0.25', '0.063', '2.0', '8.0', '16'],
      correct: 1,
      explanation:
        'Compare: C and D moved to the left → REVERSED. Every coefficient doubled (1 → 2, 5/2 → 5, 2 → 4) → MULTIPLIED BY 2.\nK₂ = (1/K₁)² = 1/(4.0)² = 1/16 = 0.0625 ≈ 0.063 (B)\nA (0.25) only reverses. E (16) only squares. D (8.0) multiplies K by 2 instead of squaring it. C (2.0) is K/2 or √K.'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q11',
      difficulty: 'M',
      q: 'The reversible reaction: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g) has come to equilibrium in a vessel of specific volume at a given temperature. Before the reaction began, the concentrations of the reactants (initial concentrations) were 0.060 M of SO₂ and 0.050 M of O₂. After equilibrium is reached, the concentration of SO₃ is 0.040 M. What is the equilibrium concentration of O₂?',
      choices: ['0.010 M', '0.020 M', '0.030 M', '0.040 M'],
      correct: 2,
      explanation:
        'ICE (change row −2x, −x, +2x):\nI: SO₂ 0.060 | O₂ 0.050 | SO₃ 0\nC: −2x | −x | +2x\nE: 0.060 − 2x | 0.050 − x | 2x = 0.040\n2x = 0.040 → x = 0.020 M\n[O₂] = 0.050 − 0.020 = 0.030 M (C)\nA (0.010) subtracts the full 0.040 from O₂, ignoring the 1 : 2 ratio. B (0.020) is [SO₂] at equilibrium (or x itself). D (0.040) is [SO₃].'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q12',
      difficulty: 'E',
      q: 'Consider the following reaction at equilibrium. What effect will removing H₂O have on the system?\n2 H₂S (g) + 3 O₂ (g) ⇌ 2 H₂O (g) + 2 SO₂ (g)',
      choices: [
        'The reaction will shift to the left',
        'No change will be observed',
        'The equilibrium constant will decrease',
        'The equilibrium constant will increase',
        'The reaction will shift in the direction of products'
      ],
      correct: 4,
      explanation:
        'H₂O(g) is a product (and a gas, so it IS in K). Removing it lowers the numerator of Q → Q < K → the reaction shifts right, toward products, to replace it (E).\nA is backwards. B is wrong because H₂O(g) is in the expression. C and D are wrong because changing a concentration never changes K; only temperature does.'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q13',
      difficulty: 'E',
      q: 'Consider the following reaction at equilibrium. What effect will adding CO₂ have on the system?\nCO₂ (g) + C (graphite) ⇌ 2 CO (g)',
      choices: [
        'No effect will be observed since CO2 is not included in the equilibrium expression',
        'The equilibrium constant will decrease',
        'The reaction will shift to the left in the direction of reactants',
        'The equilibrium constant will increase',
        'The reaction will shift to the right in the direction of products'
      ],
      correct: 4,
      explanation:
        'CO₂ is a GAS, so it is in K = [CO]²/[CO₂]. Only the solid graphite is left out. Adding a reactant raises the denominator → Q < K → shift right toward products (E). Key: “Excess reactants – shift the Equilibrium to make more Products.”\nA confuses CO₂ with the solid. B and D: K changes only with temperature. C is backwards.'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q14',
      difficulty: 'E',
      q: 'Given the equilibrium for the following reaction:\nH₂ (g) + I₂ (g) + heat ⇌ 2 HI (g)\nWhat will be the result of an increase in temperature?',
      choices: [
        'The equilibrium will shift to the left and [H2] will decrease',
        'The equilibrium will shift to the right and [H2] will increase',
        'The equilibrium will shift to the right and [HI] will decrease',
        'The equilibrium will shift to the right and [HI] will increase'
      ],
      correct: 3,
      explanation:
        'Heat is written as a reactant → endothermic. Raising T = adding a reactant → shift RIGHT → [HI] increases (and [H₂], [I₂] decrease). K also increases (D).\nA: left is the wrong direction, and a left shift would raise [H₂], not lower it.\nB: a right shift consumes H₂, so [H₂] would decrease.\nC: a right shift makes HI, so [HI] can’t decrease.'
    },
    {
      type: 'mcq',
      source: 'Quiz 2 (2025) · Q15',
      difficulty: 'E',
      q: 'Given the reaction at equilibrium: N₂(g) + 3 H₂(g) ⇌ 2 NH₃ (g)\nIf the pressure is increased at constant temperature, there will be an increase in the number of moles of',
      choices: ['NH₃ (g), only', 'both N₂(g) and H₂(g)', 'N₂(g), only', 'H₂(g), only'],
      correct: 0,
      explanation:
        'Left side: 1 + 3 = 4 mol gas; right side: 2 mol gas. Increasing pressure (same as decreasing volume) favors the side with FEWER gas moles → shift right. Moles of NH₃ increase; moles of N₂ and H₂ both DECREASE (A).\nB, C and D describe a left shift.'
    },
    // ================= Chapter 15 question bank (Word file) =================
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'E',
      q: 'Which of the following statements is/are CORRECT?\n1. Product concentrations appear in the numerator of an equilibrium constant expression.\n2. A reaction favors the formation of products if K >> 1.\n3. Stoichiometric coefficients are used as exponents in an equilibrium constant expression.',
      choices: ['1 only', '2 only', '3 only', '2 and 3', '1, 2, and 3'],
      correct: 4,
      explanation:
        'All three are true (E).\n1: K = [products]/[reactants], so products are on top.\n2: K ≫ 1 means a big numerator, i.e. mostly products at equilibrium (product-favored).\n3: each concentration is raised to the power of its coefficient.\nAny choice that leaves one out is incomplete.'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'E',
      q: 'Write the expression for K for the reaction below.\nCo₂(CO₃)₃(s) ⇌ 2 Co³⁺(aq) + 3 CO₃²⁻(aq)',
      choices: [
        'K = [Co³⁺]²[CO₃²⁻]³',
        'K = [2 Co³⁺][3 CO₃²⁻]',
        'K = (2 × [Co³⁺]²)(3 × [CO₃²⁻]³)',
        'K = [Co₂(CO₃)₃] / ([Co³⁺]²[CO₃²⁻]³)',
        'K = [Co³⁺]²[CO₃²⁻]³ / [Co₂(CO₃)₃]'
      ],
      correct: 0,
      explanation:
        'The reactant Co₂(CO₃)₃ is a pure SOLID, so it is left out (nothing in the denominator). The products are aqueous ions with exponents equal to their coefficients: K = [Co³⁺]²[CO₃²⁻]³ (A).\nB puts the coefficients inside the brackets. C multiplies by the coefficients as well as using them as exponents. D and E wrongly include the solid (and D is upside down).'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'M',
      q: 'Write a balanced chemical equation which corresponds to the following equilibrium constant expression.\nK = [Pb²⁺][F⁻]²',
      choices: [
        'PbF₂(aq) ⇌ Pb(s) + F₂(aq)',
        'PbF₂(s) ⇌ Pb²⁺(aq) + 2 F⁻(aq)',
        'Pb²⁺(aq) + 2 F⁻(aq) ⇌ PbF₂(s)',
        'Pb(s) + F₂(aq) ⇌ PbF₂(aq)',
        'PbF⁺(aq) + F⁻(aq) ⇌ PbF₂(aq)'
      ],
      correct: 1,
      explanation:
        'Both ions are in the numerator → both are products, with coefficients 1 (Pb²⁺) and 2 (F⁻). There is no denominator → the only reactant must be a pure solid that is left out: PbF₂(s) ⇌ Pb²⁺(aq) + 2F⁻(aq) (B).\nC is the reverse; its K would be 1/([Pb²⁺][F⁻]²). A and D involve Pb metal and F₂, which aren’t in the expression. E would give K = [PbF₂]/([PbF⁺][F⁻]).'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'M',
      q: 'What is the relationship between Kp and Kc for the reaction below?\nN₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)',
      choices: ['Kc = Kp / RT', 'Kc = RT² / Kp', 'Kc = (RT)² Kp', 'Kc = (RT / Kp)²', 'Kc = (Kp / RT)²'],
      correct: 2,
      explanation:
        'Δn = 2 − (1 + 3) = −2.\nKp = Kc(RT)^Δn = Kc(RT)⁻² = Kc/(RT)²\nSolve for Kc: multiply both sides by (RT)² → Kc = (RT)²·Kp (C).\nA uses Δn = −1 the wrong way round. B squares only T and inverts Kp. D and E square Kp, which never happens (Kp is to the first power).'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'M',
      q: 'Ozone is formed from oxygen.\n3 O₂(g) ⇌ 2 O₃(g)\nCalculate the value of Kp, given that Kc = 2.5 × 10⁻²⁹ at 298 K. (R = 0.08206 L·atm/mol·K)',
      choices: ['1.0 × 10⁻³⁰', '2.1 × 10⁻³⁰', '2.5 × 10⁻²⁹', '3.3 × 10⁻²⁸', '6.1 × 10⁻²⁸'],
      correct: 0,
      explanation:
        'Δn = 2 − 3 = −1\nKp = Kc(RT)^Δn = Kc / (RT)\nRT = 0.08206 × 298 = 24.45\nKp = 2.5 × 10⁻²⁹ / 24.45 = 1.0 × 10⁻³⁰ (A)\nE (6.1 × 10⁻²⁸) multiplies by RT (sign of Δn flipped). C (2.5 × 10⁻²⁹) assumes Kp = Kc, which needs Δn = 0.'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'M',
      q: 'At a high temperature, equal concentrations of 0.160 mol/L of H₂(g) and I₂(g) are initially present in a flask. The H₂ and I₂ react according to the balanced equation below.\nH₂(g) + I₂(g) ⇌ 2 HI(g)\nWhen equilibrium is reached, the concentration of H₂(g) has decreased to 0.036 mol/L. What is the equilibrium constant, Kc, for the reaction?',
      choices: ['3.4', '4.0', '12', '22', '48'],
      correct: 4,
      explanation:
        'ICE: I: 0.160 | 0.160 | 0 ; C: −x | −x | +2x ; E: 0.036 | 0.036 | 2x\nx = 0.160 − 0.036 = 0.124 M\n[HI] = 2x = 0.248 M; [I₂] = 0.036 M (same as H₂)\nKc = (0.248)² / ((0.036)(0.036)) = 0.06150 / 0.001296 = 47 ≈ 48 (E)\nC (12) uses [HI] = 0.124, forgetting the 2. A (3.4) = 0.124/0.036, forgetting both the 2 and the squares.'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'M',
      q: 'Excess Ag₂SO₄(s) is placed in water at 25 °C. At equilibrium, the solution contains 0.029 M Ag⁺(aq). What is the equilibrium constant for the reaction below?\nAg₂SO₄(s) ⇌ 2 Ag⁺(aq) + SO₄²⁻(aq)',
      choices: ['1.8 × 10⁻⁷', '6.1 × 10⁻⁶', '1.2 × 10⁻⁵', '2.4 × 10⁻⁵', '8.4 × 10⁻⁴'],
      correct: 2,
      explanation:
        'K = [Ag⁺]²[SO₄²⁻] (the solid is left out).\nStoichiometry: each SO₄²⁻ comes with 2 Ag⁺, so [SO₄²⁻] = ½ × 0.029 = 0.0145 M\nK = (0.029)²(0.0145) = (8.41 × 10⁻⁴)(0.0145) = 1.2 × 10⁻⁵ (C)\nD (2.4 × 10⁻⁵) sets [SO₄²⁻] = [Ag⁺] = 0.029. E (8.4 × 10⁻⁴) is just [Ag⁺]², forgetting sulfate.'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'M',
      q: 'At a given temperature, 0.0664 mol N₂O₄(g) is placed in a 1.00 L flask. After reaching equilibrium, the concentration of NO₂(g) is 6.1 × 10⁻³ M. What is Kc for the reaction below?\nN₂O₄(g) ⇌ 2 NO₂(g)',
      choices: ['3.7 × 10⁻⁵', '1.4 × 10⁻⁴', '5.9 × 10⁻⁴', '9.6 × 10⁻²', '1.8 × 10³'],
      correct: 2,
      explanation:
        'ICE: I: 0.0664 | 0 ; C: −x | +2x ; E: 0.0664 − x | 2x = 6.1 × 10⁻³\nx = 3.05 × 10⁻³ M → [N₂O₄] = 0.0664 − 0.00305 = 0.0634 M\nKc = [NO₂]² / [N₂O₄] = (6.1 × 10⁻³)² / 0.0634 = 3.72 × 10⁻⁵ / 0.0634 = 5.9 × 10⁻⁴ (C)\nA (3.7 × 10⁻⁵) is the numerator only. D (9.6 × 10⁻²) forgets to square [NO₂]. E is roughly the reciprocal (upside-down expression).'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'M',
      q: 'When 0.20 mole HF is dissolved in water to a volume of 1.00 L, 5.8% of the HF dissociates to form F⁻(aq). What is the equilibrium constant for the reaction?\nHF(aq) + H₂O(l) ⇌ F⁻(aq) + H₃O⁺(aq)',
      choices: ['1.3 × 10⁻⁴', '7.1 × 10⁻⁴', '1.2 × 10⁻²', '1.7 × 10⁻²', '6.2 × 10⁻²'],
      correct: 1,
      explanation:
        'x = amount dissociated = 0.058 × 0.20 M = 0.0116 M = [F⁻] = [H₃O⁺]\n[HF] at equilibrium = 0.20 − 0.0116 = 0.188 M\nK = [F⁻][H₃O⁺] / [HF] (water is left out) = (0.0116)² / 0.188 = 1.35 × 10⁻⁴ / 0.188 = 7.1 × 10⁻⁴ (B)\nA (1.3 × 10⁻⁴) is the numerator only. E (6.2 × 10⁻²) forgets to square. Using 0.20 instead of 0.188 gives 6.7 × 10⁻⁴: close, but subtract x when 5.8% has reacted.'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'M',
      q: 'The equilibrium constant at 25 °C for the dissolution of silver iodide is 8.5 × 10⁻¹⁷.\nAgI(s) ⇌ Ag⁺(aq) + I⁻(aq)\n[The bank omits the final question; from the choices it asks: what is the equilibrium concentration of Ag⁺(aq) in a saturated solution?]',
      choices: ['7.2 × 10⁻³³ M', '4.3 × 10⁻¹⁷ M', '8.5 × 10⁻¹⁷ M', '6.5 × 10⁻⁹ M', '9.2 × 10⁻⁹ M'],
      correct: 4,
      explanation:
        'K = [Ag⁺][I⁻] (solid AgI left out). Dissolving gives equal amounts: [Ag⁺] = [I⁻] = x.\nx² = 8.5 × 10⁻¹⁷ → x = √(8.5 × 10⁻¹⁷) = 9.2 × 10⁻⁹ M (E)\nC is K itself (forgot the square root). B is K/2. D is √(K/2). A is K².'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'H',
      q: 'Nitrogen and oxygen gases may react to form nitrogen monoxide. At 1500 °C, Kc equals 1.0 × 10⁻⁵.\nN₂(g) + O₂(g) ⇌ 2 NO(g)\nIf 0.030 mol N₂ and 0.030 mol O₂ are sealed in a 1.0 L flask at 1500 °C, what is the concentration of NO(g) when equilibrium is established?',
      choices: ['3.0 × 10⁻⁷ M', '4.7 × 10⁻⁵ M', '9.5 × 10⁻⁵ M', '3.0 × 10⁻² M', '9.1 × 10¹ M'],
      correct: 2,
      explanation:
        'ICE: [N₂] = [O₂] = 0.030 − x, [NO] = 2x\nKc = (2x)² / (0.030 − x)² = 1.0 × 10⁻⁵ → perfect square, so take √: 2x / (0.030 − x) = 3.16 × 10⁻³\n2x = 9.49 × 10⁻⁵ − 3.16 × 10⁻³x → x(2.0032) = 9.49 × 10⁻⁵ → x = 4.74 × 10⁻⁵\n[NO] = 2x = 9.5 × 10⁻⁵ M (C). (Small-x shortcut: 2x/0.030 = 3.16 × 10⁻³ gives the same answer.)\nB (4.7 × 10⁻⁵) reports x instead of 2x. D is the starting N₂ concentration. A and E don’t come from a correct setup.'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'H',
      q: 'Given the following chemical equilibria,\nN₂(g) + O₂(g) ⇌ 2 NO(g)   K₁\nN₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)   K₂\nH₂(g) + 1/2 O₂(g) ⇌ H₂O(g)   K₃\nDetermine the method used to calculate the equilibrium constant for the reaction below.\n4 NH₃(g) + 5 O₂(g) ⇌ 4 NO(g) + 6 H₂O(g)   Kc',
      choices: [
        'Kc = K₁ × K₂ × K₃',
        'Kc = K₁² · K₃⁶ / K₂²',
        'Kc = 2K₁ − 2K₂ + 3K₃',
        'Kc = 6(K₁ × K₃) / 2K₂',
        'Kc = K₁² × K₂² / K₃'
      ],
      correct: 1,
      explanation:
        '4NO on the right: 2 × reaction 1 → K₁²\n4NH₃ on the LEFT: reverse reaction 2 and ×2 → 1/K₂²\n6H₂O on the right: 6 × reaction 3 → K₃⁶\nAdd: 2N₂ + 2O₂ + 4NH₃ + 6H₂ + 3O₂ → 4NO + 2N₂ + 6H₂ + 6H₂O → N₂ and H₂ cancel, O₂ = 2 + 3 = 5 ✓\nKc = K₁² × K₃⁶ / K₂² (B)\nA ignores the scaling and reversal. C and D add/multiply by coefficients, which is never how K works. E has K₂ and K₃ in the wrong places.'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'H',
      q: 'Determine the equilibrium constant for the following reaction\nMg(OH)₂(s) + 2 H⁺(aq) ⇌ Mg²⁺(aq) + 2 H₂O(l)\ngiven the chemical reactions below.\nMg(OH)₂(s) ⇌ Mg²⁺(aq) + 2 OH⁻(aq)   K = 5.6 × 10⁻¹²\nH₂O(l) ⇌ H⁺(aq) + OH⁻(aq)   K = 1.0 × 10⁻¹⁴',
      choices: ['1.1 × 10⁻²⁵', '5.6 × 10⁻¹²', '5.6 × 10²', '1.1 × 10³', '5.6 × 10¹⁶'],
      correct: 4,
      explanation:
        'Keep reaction 1 as written: K₁ = 5.6 × 10⁻¹²\nReverse reaction 2 (H⁺ must be a reactant): K = 1/(1.0 × 10⁻¹⁴) = 1.0 × 10¹⁴\nMultiply it by 2 (need 2H⁺ and 2H₂O): K = (1.0 × 10¹⁴)² = 1.0 × 10²⁸\nAdd: the 2OH⁻ cancel. K = (5.6 × 10⁻¹²)(1.0 × 10²⁸) = 5.6 × 10¹⁶ (E)\nC (5.6 × 10²) reverses reaction 2 but forgets to square. B is K₁ alone. A multiplies by 2 × Kw instead of dividing by Kw².'
    },
    {
      type: 'mcq',
      source: 'Ch 15 question bank',
      difficulty: 'M',
      q: 'Assume that the following endothermic chemical reaction is at equilibrium.\nC(s) + H₂O(g) ⇌ H₂(g) + CO(g)\nWhich of the following statements is/are CORRECT?\n1. Increasing the concentration of H₂(g) will cause the reaction to proceed in the backward direction, increasing the equilibrium concentration of H₂O(g).\n2. Decreasing the temperature will cause the reaction to proceed in the forward direction, increasing the equilibrium concentration of CO(g).\n3. Increasing the amount of C(s) will cause the reaction to proceed in the forward direction, increasing the equilibrium concentration of CO(g).',
      choices: ['1 only', '2 only', '3 only', '1 and 2', '1, 2, and 3'],
      correct: 0,
      explanation:
        '1 TRUE: H₂ is a product; adding it shifts the reaction backward (left), which makes more H₂O(g).\n2 FALSE: the reaction is endothermic (heat is a reactant). Lowering T removes a “reactant” → shifts BACKWARD, so [CO] decreases.\n3 FALSE: C(s) is a pure solid, not in K; adding more causes no shift.\nOnly 1 → A.'
    },

    // ================= Study guide items =================
    {
      type: 'tf',
      source: 'Study guide',
      difficulty: 'E',
      q: 'At equilibrium a reaction is static: both the forward and reverse reactions have stopped, which is why the concentrations no longer change.',
      correct: 1,
      explanation:
        'False. Equilibrium is DYNAMIC, not static (study guide). Both reactions continue at equal rates (Rf = Rr), so there is no NET change. The concentrations are constant because the rates are equal, not because anything stopped.'
    },
    {
      type: 'mcq',
      source: 'Study guide',
      difficulty: 'E',
      q: 'Which of the following is a HETEROGENEOUS equilibrium?',
      choices: [
        'CaCO₃(s) ⇌ CaO(s) + CO₂(g)',
        'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)',
        'H₂(g) + I₂(g) ⇌ 2HI(g)',
        'Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq)'
      ],
      correct: 0,
      explanation:
        'A heterogeneous equilibrium involves more than one phase: here two solids and a gas (A). Its K is just [CO₂] (or Kp = P(CO₂)), because the solids are omitted.\nB and C are all gases, and D is all aqueous: one phase each, so those are homogeneous equilibria.'
    },
    {
      type: 'tf',
      source: 'Study guide',
      difficulty: 'E',
      q: 'The value of an equilibrium constant K depends on temperature, but it does not change when you change the starting concentrations.',
      correct: 0,
      explanation:
        'True. K is temperature-dependent (study guide). Different starting amounts lead to different equilibrium concentrations, but they always satisfy the same K at a given temperature, which is why the butane/isobutane system returns to K = 2.50 after butane is added (slides 45–53).'
    },
    {
      type: 'mcq',
      source: 'Study guide',
      difficulty: 'E',
      q: 'A reaction has K ≈ 1 at 25 °C. What does this tell you about the equilibrium mixture?',
      choices: [
        'It contains significant amounts of both reactants and products',
        'It is almost entirely products',
        'It is almost entirely reactants',
        'The reaction is very fast'
      ],
      correct: 0,
      explanation:
        'Study guide: large K → equilibrium lies to the right (mainly products); small K → lies to the left (mainly reactants); intermediate K (≈ 1) → significant amounts of both (A).\nB is K ≫ 1 and C is K ≪ 1. D: K says nothing about rate.'
    },
    {
      type: 'fillblank',
      source: 'Study guide',
      difficulty: 'E',
      q: 'If you reverse a chemical equation, the new equilibrium constant is the ______ of the old K.',
      correct: ['reciprocal', 'inverse', '1/k', '1 / k'],
      explanation:
        'Reciprocal (inverse): K_new = 1/K_old. Reversing swaps the numerator and denominator of the expression (slide 39). Example: Exam 2 Q14 and Quiz 2 Q10 both start with this step.'
    },
    {
      type: 'mcq',
      source: 'Study guide',
      difficulty: 'E',
      q: 'If every coefficient in a balanced equation is multiplied by 3, the new equilibrium constant is:',
      choices: ['3K', 'K³', 'K/3', '∛K'],
      correct: 1,
      explanation:
        'Multiplying the coefficients by n multiplies every exponent in the expression by n, which raises the whole expression to the nth power: K_new = (K_old)ⁿ = K³ (B, slide 38).\nA (3K) is the most common mistake. D (∛K) is what you get when you multiply the coefficients by ⅓.'
    },
    {
      type: 'fillblank',
      source: 'Study guide',
      difficulty: 'E',
      q: 'When two or more equations are added together to give a net equation, you ______ their equilibrium constants to get K for the net equation.',
      correct: ['multiply'],
      explanation:
        'Multiply: K_net = K₁ × K₂ × … (slide 40). Adding the equations multiplies their expressions; the species that appear on both sides cancel. Never add the K values.'
    },
    {
      type: 'math',
      source: 'Study guide',
      difficulty: 'E',
      q: 'For PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), Kc = 0.040 at 450 °C. At equilibrium [PCl₅] = 0.25 M and [PCl₃] = 0.10 M. What is the equilibrium [Cl₂]?',
      correct: 0.1,
      unit: 'M',
      tolerance: 0.03,
      hint: 'Write Kc, plug in the two known equilibrium concentrations, and solve for the one unknown.',
      explanation:
        'Kc = [PCl₃][Cl₂] / [PCl₅]\n0.040 = (0.10)[Cl₂] / 0.25\n[Cl₂] = 0.040 × 0.25 / 0.10\n[Cl₂] = 0.010 / 0.10 = 0.10 M\n(Study guide: “Given K and the equilibrium concentrations for all but one species, solve for the missing equilibrium concentration.” No ICE table is needed when everything is already at equilibrium.)'
    },
    {
      type: 'mcq',
      source: 'Study guide',
      difficulty: 'E',
      q: 'A reaction mixture has Q = 4.2 × 10³ while K = 1.5 × 10² at the same temperature. What will happen?',
      choices: [
        'The reaction shifts left, converting products into reactants',
        'The reaction shifts right, converting reactants into products',
        'Nothing; the system is at equilibrium',
        'K increases until it equals Q'
      ],
      correct: 0,
      explanation:
        'Q > K → there are too many products for equilibrium → the reaction runs in reverse (left) until Q falls to K (A).\nB is the Q < K case. C would need Q = K. D: K doesn’t move to meet Q; Q moves to meet K (K changes only with temperature).'
    },
    {
      type: 'mcq',
      source: 'Study guide',
      difficulty: 'M',
      q: 'When solving for equilibrium concentrations, the simplifying assumption [A]₀ − x ≈ [A]₀ can generally be used when:',
      choices: ['100 × K < [A]₀', 'K > 100', 'K × [A]₀ > 100', 'x is negative'],
      correct: 0,
      explanation:
        'Course rule (study guide and slide 34): the approximation works when 100 × K < [A]₀, i.e. when K is small compared with the starting concentration, so x is negligible. Otherwise use the quadratic formula (it is on the formula sheet).\nB is backwards (a large K means x is NOT small). C is meaningless. D: a negative x is never physically meaningful.'
    },
    {
      type: 'mcq',
      source: 'Study guide',
      difficulty: 'M',
      q: 'For an exothermic reaction at equilibrium, what happens when the temperature is increased?',
      choices: [
        'Shifts left and K decreases',
        'Shifts right and K increases',
        'Shifts left and K stays the same',
        'No shift, because temperature only affects the rate'
      ],
      correct: 0,
      explanation:
        'Exothermic (ΔH < 0): heat is a PRODUCT. Raising T adds a product → shift LEFT. Because temperature changes the equilibrium composition itself, K DECREASES (A).\nB is the endothermic case. C: temperature is the one stress that DOES change K. D: temperature changes both rate and K.'
    },
    {
      type: 'tf',
      source: 'Study guide',
      difficulty: 'E',
      q: 'Increasing the volume of a container holding a gas-phase equilibrium shifts the equilibrium toward the side with the larger total number of moles of gas.',
      correct: 0,
      explanation:
        'True (study guide, slide 59). A larger volume lowers every gas concentration/pressure; the system partly makes up for it by shifting toward the side with MORE gas molecules. Decreasing the volume does the opposite. If both sides have equal gas moles, there is no shift.'
    },
    {
      type: 'mcq',
      source: 'Study guide',
      difficulty: 'E',
      q: 'For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g) at equilibrium, some O₂ is removed. Which way does the equilibrium shift?',
      choices: ['Left (toward reactants)', 'Right (toward products)', 'No shift', 'It cannot be predicted without K'],
      correct: 0,
      explanation:
        'Study guide: decreasing a reactant concentration → shift to the left. Removing O₂ shrinks the denominator of Q → Q > K → reaction runs left to re-form some O₂ (A).\nB is the response to ADDING a reactant. C would only happen for a solid or pure liquid. D: the direction comes from Le Chatelier/Q, no K value needed.'
    },

    // ================= New practice questions =================
    {
      type: 'math',
      source: 'New',
      difficulty: 'M',
      q: 'For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), Kc = 2.8 × 10² at 1000 K. Calculate Kp at 1000 K. (R = 0.08206 L·atm/mol·K)',
      correct: 3.41,
      unit: '(unitless)',
      tolerance: 0.03,
      hint: 'Δn = gas moles of products − gas moles of reactants. Then Kp = Kc(RT)^Δn.',
      explanation:
        'Δn = 2 − (2 + 1) = −1\nRT = 0.08206 × 1000 = 82.06\nKp = Kc(RT)^Δn = 2.8 × 10² × (82.06)⁻¹\nKp = 280 / 82.06 = 3.41\nCheck: Δn < 0 → Kp < Kc ✓. Multiplying by RT instead would give 2.3 × 10⁴ (wrong sign of Δn).'
    },
    {
      type: 'math',
      source: 'New',
      difficulty: 'M',
      q: 'For N₂O₄(g) ⇌ 2NO₂(g), Kp = 0.148 at 298 K (the value from Exam 2 Q14). Calculate Kc at 298 K.',
      correct: 0.00605,
      unit: '(unitless)',
      tolerance: 0.03,
      hint: 'Kp = Kc(RT)^Δn with Δn = +1, so Kc = Kp/(RT).',
      explanation:
        'Δn = 2 − 1 = +1\nRT = 0.08206 × 298 = 24.45\nKc = Kp / (RT)¹ = 0.148 / 24.45\nKc = 6.05 × 10⁻³\nThis matches the lecture value Kc ≈ 0.0059 at 298 K (slides 29 and 66) within rounding, a nice consistency check.'
    },
    {
      type: 'math',
      source: 'New',
      difficulty: 'M',
      q: 'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), Kc = 0.105 at 472 °C. A flask contains [N₂] = 0.50 M, [H₂] = 0.20 M and [NH₃] = 0.10 M. Calculate Q (then decide which way the reaction will go).',
      correct: 2.5,
      unit: '(unitless)',
      tolerance: 0.03,
      hint: 'Q has the same form as Kc: [NH₃]² / ([N₂][H₂]³), using the current concentrations.',
      explanation:
        'Q = [NH₃]² / ([N₂][H₂]³)\nQ = (0.10)² / ((0.50)(0.20)³)\nQ = 0.010 / ((0.50)(0.0080)) = 0.010 / 0.0040 = 2.5\nCompare: Q = 2.5 > Kc = 0.105 → too much product → the reaction shifts LEFT (NH₃ decomposes into N₂ and H₂) until Q = K.'
    },
    {
      type: 'math',
      source: 'New',
      difficulty: 'M',
      q: 'COCl₂(g) ⇌ CO(g) + Cl₂(g) has Kc = 2.2 × 10⁻¹⁰ at 100 °C. If the initial [COCl₂] = 0.50 M (no CO or Cl₂), what is [CO] at equilibrium? Justify any approximation.',
      correct: 1.05e-5,
      unit: 'M',
      tolerance: 0.03,
      hint: 'Check 100 × K against [COCl₂]₀ first. If the approximation is allowed, x² / 0.50 = K.',
      explanation:
        'ICE: [COCl₂] = 0.50 − x, [CO] = [Cl₂] = x\nKc = x² / (0.50 − x) = 2.2 × 10⁻¹⁰\nTest: 100 × K = 2.2 × 10⁻⁸ < 0.50 ✓ → use 0.50 − x ≈ 0.50\nx² = 2.2 × 10⁻¹⁰ × 0.50 = 1.1 × 10⁻¹⁰\nx = √(1.1 × 10⁻¹⁰) = 1.05 × 10⁻⁵ M = [CO]\nCheck: x/0.50 = 0.002%, truly negligible. Tiny K → almost no product, as expected.'
    },
    {
      type: 'math',
      source: 'New',
      difficulty: 'H',
      q: 'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), Kc = 0.040 at 450 °C. Pure PCl₅ is placed in a flask at an initial concentration of 0.20 M. Find the equilibrium [Cl₂]. (Decide first whether you may use the small-x approximation.)',
      correct: 0.0717,
      unit: 'M',
      tolerance: 0.03,
      hint: '100 × K = 4.0, which is NOT less than 0.20, so you need the quadratic: x² + 0.040x − 0.0080 = 0.',
      explanation:
        'ICE: [PCl₅] = 0.20 − x, [PCl₃] = [Cl₂] = x\nTest: 100 × K = 100 × 0.040 = 4.0, NOT < 0.20 → the approximation fails; use the quadratic.\nx² / (0.20 − x) = 0.040 → x² = 0.0080 − 0.040x → x² + 0.040x − 0.0080 = 0\na = 1, b = 0.040, c = −0.0080\nx = [−0.040 + √((0.040)² + 4(0.0080))] / 2 = [−0.040 + √0.0336] / 2 = (−0.040 + 0.1833) / 2\nx = 0.0717 M (the other root is negative → rejected)\n[Cl₂] = [PCl₃] = 0.0717 M, [PCl₅] = 0.128 M\nCheck: (0.0717)² / 0.128 = 0.0401 ✓. If you had (wrongly) approximated, √(0.040 × 0.20) = 0.089 M, which is 25% too high.'
    },
    {
      type: 'math',
      source: 'New',
      difficulty: 'M',
      q: 'H₂(g) + I₂(g) ⇌ 2HI(g), Kc = 50.0 at a certain temperature. A flask starts with [H₂] = [I₂] = 0.200 M and no HI. What is [HI] at equilibrium?',
      correct: 0.312,
      unit: 'M',
      tolerance: 0.03,
      hint: 'Perfect square: take the square root of both sides, 2x/(0.200 − x) = √50.0.',
      explanation:
        'ICE: [H₂] = [I₂] = 0.200 − x, [HI] = 2x\nKc = (2x)² / (0.200 − x)² = 50.0\n√ both sides: 2x / (0.200 − x) = 7.071\n2x = 1.414 − 7.071x → 9.071x = 1.414 → x = 0.1559 M\n[HI] = 2x = 0.312 M; [H₂] = [I₂] = 0.044 M\nCheck: (0.312)² / (0.044)² = 0.0973 / 0.00194 ≈ 50 ✓'
    },
    {
      type: 'math',
      source: 'New',
      difficulty: 'M',
      q: 'Extend Quiz 2 Q11: for 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), the initial concentrations were 0.060 M SO₂ and 0.050 M O₂, and at equilibrium [SO₃] = 0.040 M. Calculate Kc.',
      correct: 133,
      unit: '(unitless)',
      tolerance: 0.03,
      hint: 'Finish the ICE table (2x = 0.040), then plug the E row into Kc = [SO₃]²/([SO₂]²[O₂]).',
      explanation:
        '2x = 0.040 → x = 0.020 M\n[SO₂] = 0.060 − 2(0.020) = 0.020 M\n[O₂] = 0.050 − 0.020 = 0.030 M\n[SO₃] = 0.040 M\nKc = (0.040)² / ((0.020)²(0.030)) = 0.0016 / (0.00040 × 0.030) = 0.0016 / 1.2 × 10⁻⁵\nKc = 133 (≈ 1.3 × 10²)'
    },
    {
      type: 'math',
      source: 'New',
      difficulty: 'M',
      q: 'At 298 K, N₂(g) + O₂(g) ⇌ 2NO(g) has K = 4.5 × 10⁻³¹ (slide 60). What is K at 298 K for ½N₂(g) + ½O₂(g) ⇌ NO(g)?',
      correct: 6.7e-16,
      unit: '(unitless)',
      tolerance: 0.03,
      hint: 'Every coefficient was multiplied by ½, so raise K to the ½ power.',
      explanation:
        'The new equation = original × ½ → K_new = (K_old)^½ = √K_old\nK_new = √(4.5 × 10⁻³¹) = 6.7 × 10⁻¹⁶\n(Halving K to 2.25 × 10⁻³¹ is the classic wrong move: multiplying coefficients by n means raising K to the n, not multiplying it.)'
    },
    {
      type: 'mcq',
      source: 'New',
      difficulty: 'H',
      q: '2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH = −198 kJ. Which single change will BOTH increase the equilibrium amount of SO₃ AND increase the value of K?',
      choices: [
        'Lowering the temperature',
        'Raising the temperature',
        'Decreasing the volume of the container',
        'Adding more O₂',
        'Adding a catalyst'
      ],
      correct: 0,
      explanation:
        'Only a temperature change can change K. The reaction is exothermic (heat is a product), so LOWERING T removes a “product” → shift right → more SO₃, and K increases (A).\nB raises T → shift left, K decreases.\nC (3 → 2 gas moles) and D (add reactant) both shift right and increase SO₃, but K stays the same, so they fail the second condition.\nE changes neither the amount nor K.'
    },
    {
      type: 'mcq',
      source: 'New',
      difficulty: 'M',
      q: 'For 2NO₂(g) ⇌ N₂O₄(g), K = 1.70 × 10² at 298 K, with [N₂O₄] = 0.0280 M and [NO₂] = 0.0128 M at equilibrium. The volume is suddenly doubled. Which statement is correct immediately after the change?',
      choices: [
        'Q = 342 > K, so the reaction shifts left, toward NO₂',
        'Q = 85 < K, so the reaction shifts right, toward N₂O₄',
        'Q = 170 = K, so there is no shift',
        'K drops to 85 because the volume doubled'
      ],
      correct: 0,
      explanation:
        'Doubling V halves every concentration: [N₂O₄] = 0.0140 M, [NO₂] = 0.00640 M\nQ = 0.0140 / (0.00640)² = 0.0140 / 4.096 × 10⁻⁵ = 342\nQ > K → shift LEFT toward 2NO₂, the side with more gas moles (slides 55–58) (A).\nB gets the effect of the squared denominator backwards. C would only be true if Δn = 0. D: a volume change never changes K.'
    },
    {
      type: 'math',
      source: 'New',
      difficulty: 'M',
      q: 'Butane ⇌ isobutane, K = 2.50. At equilibrium [isobutane] = 1.25 M and [butane] = 0.50 M. Then 1.50 M butane is added. What is [isobutane] once equilibrium is re-established?',
      correct: 2.32,
      unit: 'M',
      tolerance: 0.03,
      hint: 'New starting point: butane 2.00 M, isobutane 1.25 M. Q < K so it shifts right: (1.25 + x)/(2.00 − x) = 2.50.',
      explanation:
        'After the addition: [butane] = 0.50 + 1.50 = 2.00 M; Q = 1.25/2.00 = 0.625 < 2.50 → shift right\nICE: butane 2.00 − x, isobutane 1.25 + x\n(1.25 + x) / (2.00 − x) = 2.50\n1.25 + x = 5.00 − 2.50x → 3.50x = 3.75 → x = 1.07 M\n[isobutane] = 1.25 + 1.07 = 2.32 M (and [butane] = 0.93 M)\nCheck: 2.32/0.93 = 2.49 ≈ 2.50 ✓ (slides 45–53)'
    },
    {
      type: 'mcq',
      source: 'New',
      difficulty: 'E',
      q: 'Four reactions of the same type (A ⇌ B) are at equilibrium at 25 °C. Which one has the greatest fraction of product at equilibrium?',
      choices: ['K = 1.0 × 10⁻⁵', 'K = 0.50', 'K = 2.5 × 10³', 'K = 1.0 × 10¹²'],
      correct: 3,
      explanation:
        'The bigger K is, the bigger [products]/[reactants] is at equilibrium. K = 1.0 × 10¹² is overwhelmingly product-favored (D).\nA is strongly reactant-favored, B slightly reactant-favored, C product-favored but far less so than D.'
    },
    {
      type: 'mcq',
      source: 'New',
      difficulty: 'E',
      q: 'What is Kp for CaCO₃(s) ⇌ CaO(s) + CO₂(g)?',
      choices: ['Kp = P(CO₂)', 'Kp = P(CaO)·P(CO₂) / P(CaCO₃)', 'Kp = 1 / P(CO₂)', 'Kp = [CaO][CO₂] / [CaCO₃]'],
      correct: 0,
      explanation:
        'Both CaCO₃ and CaO are pure solids and are left out. CO₂ is the only gas, and it is a product: Kp = P(CO₂) (A).\nB and D include the solids. C is upside down (CO₂ is a product, so it goes on top).'
    },
    {
      type: 'short',
      source: 'New',
      difficulty: 'M',
      q: 'For N₂O₄(g) ⇌ 2NO₂(g) at equilibrium, the volume of the container is decreased. Using the reaction quotient Q (not just the “fewer moles” rule), explain which way the equilibrium shifts and whether K changes.',
      answer:
        'Kc = [NO₂]²/[N₂O₄]. Decreasing the volume increases every concentration by the same factor (say ×2). The numerator is squared, so it rises 4×, while the denominator only rises 2×. Q therefore doubles and becomes larger than K. When Q > K the reaction runs in reverse (left), converting NO₂ into N₂O₄ until Q falls back to K. This agrees with the rule that a smaller volume favors the side with fewer gas moles (1 mol N₂O₄ vs 2 mol NO₂). K does not change, because only temperature changes K; the equilibrium position changes instead.',
      keyPoints: [
        'Smaller volume raises all concentrations by the same factor',
        'Squared [NO₂] term makes Q increase → Q > K',
        'Q > K → shift left toward N₂O₄ (fewer gas moles)',
        'K is unchanged; only temperature changes K'
      ],
      explanation: 'This is the same Q-based reasoning the slides use for doubling the volume (slides 55–58), just in the opposite direction.'
    },
    {
      type: 'short',
      source: 'New',
      difficulty: 'M',
      q: 'Explain why changing the temperature changes the value of K, while adding a catalyst or changing a concentration does not.',
      answer:
        'Changing a concentration (or the volume) only changes Q. The system then shifts until Q equals the same K again, so K is unchanged. A catalyst lowers the activation energy of the forward and reverse reactions equally, so both rates speed up by the same factor; equilibrium is reached faster but its composition, and K, are unchanged. A temperature change is different because heat is effectively part of the reaction: for an endothermic reaction heat behaves like a reactant, and for an exothermic reaction like a product. Raising T therefore changes the actual equilibrium ratio of products to reactants: K increases for endothermic reactions and decreases for exothermic ones (e.g. N₂ + O₂ ⇌ 2NO: K = 4.5 × 10⁻³¹ at 298 K but 1.7 × 10⁻³ at 2300 K).',
      keyPoints: [
        'Concentration/volume changes change Q, not K; system returns to the same K',
        'Catalyst speeds forward and reverse equally → faster, same position, same K',
        'Heat acts as a reactant (endo) or product (exo)',
        'Temperature changes the equilibrium ratio itself: endo K ↑ with T, exo K ↓ with T'
      ],
      explanation: 'Slide 63: “As the concentration of products increases so does the value of the equilibrium constant” when T rises for the endothermic NO reaction.'
    },
    {
      type: 'essay',
      source: 'New',
      difficulty: 'H',
      q: 'ESSAY: Explain, step by step, how to find the equilibrium concentrations of all species when you are given K and the initial concentrations. Include how to set up and fill an ICE table, how to decide between the small-x approximation and the quadratic formula, how to recognize and use a perfect square, and how to check your answer. Illustrate with N₂O₄(g) ⇌ 2NO₂(g), Kc = 0.0059, starting from 0.50 M N₂O₄.',
      answer:
        'Step 1: Write the balanced equation and the K expression, and set it equal to the given value: Kc = [NO₂]²/[N₂O₄] = 0.0059.\nStep 2: ICE table. Initial row: [N₂O₄] = 0.50 M, [NO₂] = 0. Change row: let x be the amount of N₂O₄ that reacts; changes follow the coefficients, so N₂O₄ −x and NO₂ +2x. (If Q < K the reaction goes right; with no product present it must go right.) Equilibrium row = I + C: 0.50 − x and 2x.\nStep 3: Substitute the E row: 0.0059 = (2x)²/(0.50 − x).\nStep 4: Choose a solving method. If both sides are perfect squares (e.g. H₂ + I₂ ⇌ 2HI with equal starting amounts) take the square root of both sides. Otherwise test the approximation: if 100 × K < [A]₀ you may replace 0.50 − x with 0.50. Here 100 × 0.0059 = 0.59, which is NOT less than 0.50, so the approximation is not allowed and we use the quadratic: 4x² + 0.0059x − 0.00295 = 0, x = [−b ± √(b² − 4ac)]/2a = (−0.0059 ± 0.2173)/8 → x = 0.026 M (the negative root is rejected because concentrations cannot be negative).\nStep 5: Finish: [N₂O₄] = 0.50 − 0.026 = 0.47 M, [NO₂] = 2x = 0.053 M.\nStep 6: Check: (0.053)²/0.47 = 0.0060 ≈ 0.0059 ✓, and the result makes sense: K is small, so the mixture is mostly reactant. (Had we started at 1.00 M, 100K = 0.59 < 1.00 and the approximation 4x² = 0.0059 would give x = 0.038 M, within 2% of the quadratic answer.)',
      keyPoints: [
        'Write K expression = value',
        'ICE: initial values; change in coefficient ratio with x; E = I + C',
        'Perfect square → take square roots',
        'Small-x allowed only if 100 × K < [A]₀; otherwise quadratic formula',
        'Reject negative / impossible roots; compute all concentrations',
        'Check by substituting back into K and against the size of K'
      ],
      explanation: 'A full-credit answer shows the decision (100 × K vs [A]₀) explicitly, not just the algebra.'
    },
    {
      type: 'essay',
      source: 'New',
      difficulty: 'H',
      q: 'ESSAY: The Haber process, N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −91.8 kJ, K = 3.5 × 10⁸ at 298 K. Use Le Chatelier’s principle to predict the effect on the amount of NH₃ of each of the following, and say whether K changes: (a) adding N₂, (b) removing H₂, (c) decreasing the container volume, (d) increasing the temperature, (e) adding a catalyst, (f) adding argon at constant volume. Then explain what the size of K tells you about the reaction.',
      answer:
        'Le Chatelier’s principle: a system at equilibrium that is disturbed shifts to partly undo the disturbance.\n(a) Adding N₂ (a reactant) lowers Q below K → shift right → more NH₃. K unchanged.\n(b) Removing H₂ (a reactant) raises Q above K → shift left → less NH₃. K unchanged.\n(c) Decreasing the volume raises the pressure; the system shifts toward fewer moles of gas (4 mol on the left, 2 on the right) → shift right → more NH₃. K unchanged.\n(d) The reaction is exothermic, so heat is a product. Raising T adds heat → shift left → less NH₃, and K decreases (temperature is the only change that alters K).\n(e) A catalyst speeds forward and reverse reactions equally → no shift; equilibrium is reached faster; K unchanged.\n(f) Argon at constant volume does not change the concentration or partial pressure of N₂, H₂ or NH₃ → Q still equals K → no shift; K unchanged.\nK = 3.5 × 10⁸ ≫ 1 means that at 298 K the equilibrium lies far to the right: the mixture is mostly NH₃ (product-favored). K says nothing about speed, though; the reaction is very slow at room temperature, which is why industry uses a catalyst and higher temperature (accepting a smaller K) plus high pressure to push the equilibrium back toward NH₃.',
      keyPoints: [
        'States Le Chatelier’s principle',
        '(a) right, (b) left, (c) right (4 → 2 gas moles), K unchanged for all three',
        '(d) exothermic → raise T → left and K decreases',
        '(e) catalyst and (f) inert gas at constant V → no shift, K unchanged',
        'K ≫ 1 → product-favored; K says nothing about rate'
      ],
      explanation: 'Each part matches a row of the instructor’s practice table on slide 67 (adding N₂ → right, removing H₂ → left, decreasing volume → right, increasing T → left, catalyst and argon → no effect).'
    }
  ]
};
