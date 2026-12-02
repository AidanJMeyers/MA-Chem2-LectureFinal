import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic } from '../components/Visual.jsx';
import { TitrationCurve, BufferBars } from '../components/Diagrams.jsx';

// ---------------------------------------------------------------------------
// Small chapter-local diagrams (light theme, labeled axes)
// ---------------------------------------------------------------------------
const KW = 1e-14;
const AX = '#334155';
const GRID = '#e2e8f0';
const DATA = '#0284c7';
const KEY = '#e11d48';
const OK = '#059669';

/**
 * pH after v mL of titrant, solved from the full charge balance (bisection on log[H3O+]).
 * kind: 'SA-SB' strong acid titrated by strong base, 'SB-SA' the reverse,
 *       'WA-SB' weak acid (pK = pKa) by strong base, 'WB-SA' weak base (pK = pKb) by strong acid,
 *       'WA2-SB' diprotic weak acid (pK = pKa1, pK2 = pKa2) by strong base.
 */
function phAt(kind, v, { pK = 4.74, pK2 = 4.19, C = 0.1, V0 = 50, Ct = 0.1 } = {}) {
  const Vt = V0 + v;
  const a = (C * V0) / Vt;
  const t = (Ct * v) / Vt;
  let f;
  if (kind === 'SA-SB') f = (h) => t + h - a - KW / h;
  else if (kind === 'SB-SA') f = (h) => a + h - t - KW / h;
  else if (kind === 'WA-SB') {
    const Ka = 10 ** -pK;
    f = (h) => t + h - (a * Ka) / (Ka + h) - KW / h;
  } else if (kind === 'WB-SA') {
    const Ka = 10 ** -(14 - pK);
    f = (h) => (a * h) / (h + Ka) + h - t - KW / h;
  } else {
    const K1 = 10 ** -pK;
    const K2 = 10 ** -pK2;
    f = (h) => t + h - (a * (K1 * h + 2 * K1 * K2)) / (h * h + K1 * h + K1 * K2) - KW / h;
  }
  let lo = -15;
  let hi = 1;
  for (let i = 0; i < 64; i++) {
    const m = (lo + hi) / 2;
    if (f(10 ** m) > 0) hi = m;
    else lo = m;
  }
  return -(lo + hi) / 2;
}

function niceStep(span) {
  const c = [1, 2, 2.5, 5, 10, 20, 25, 50, 100, 200];
  return c.find((s) => span / s <= 6) || 500;
}

/** Computed titration curve with half-equivalence and equivalence markers. */
function TitrCurve({
  kind = 'WA-SB', pK = 4.74, pK2 = 4.19, C = 0.1, V0 = 50, Ct = 0.1, vmax, maxWidth = 480, title,
  xLabel = 'Volume of titrant added (mL)', minimal = false, compact = false, eqText, showHalf = true
}) {
  const W = 480;
  const H = 300;
  const x0 = 56;
  const y0 = 250;
  const x1 = 460;
  const y1 = title ? 34 : 18;
  const nEq = kind === 'WA2-SB' ? 2 : 1;
  const veq = (C * V0) / Ct;
  const vm = vmax || veq * nEq * 1.6;
  const X = (v) => x0 + (v / vm) * (x1 - x0);
  const Y = (pH) => y0 - (Math.max(0, Math.min(14, pH)) / 14) * (y0 - y1);
  const opts = { pK, pK2, C, V0, Ct };
  const N = 320;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const v = (vm * i) / N;
    pts.push(X(v).toFixed(1) + ',' + Y(phAt(kind, v, opts)).toFixed(1));
  }
  const eqs = Array.from({ length: nEq }, (_, k) => veq * (k + 1));
  let halves = [];
  if (kind === 'WA-SB' || kind === 'WB-SA') halves = [veq / 2];
  if (kind === 'WA2-SB') halves = [(eqs[0] + eqs[1]) / 2];
  const step = niceStep(vm);
  const xt = [];
  for (let v = 0; v <= vm + 1e-9; v += step) xt.push(v);
  const fs = compact ? 14 : 11;
  const halfLabel = (ph) => {
    if (kind === 'WA2-SB') return `midway: pH ≈ pKa₂ (${ph.toFixed(2)})`;
    if (kind === 'WB-SA') return compact ? '½-eq: pH = pKa(BH⁺)' : `½-equivalence: pH = pKa of BH⁺ = ${ph.toFixed(2)}`;
    return compact ? '½-eq: pH = pKa' : `½-equivalence: pH = pKa = ${ph.toFixed(2)}`;
  };
  const eqLabel = (ph, k) => {
    if (eqText) return eqText;
    if (nEq === 2) return `eq. ${k + 1}: pH ${ph.toFixed(2)}`;
    return compact ? `eq. pH ${ph.toFixed(1)}` : `equivalence: pH ${ph.toFixed(2)}`;
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label={title || 'Titration curve'}>
      {title && <text x={(x0 + x1) / 2} y={16} textAnchor="middle" fontSize="14" fontWeight="700" fill={AX}>{title}</text>}
      {[2, 4, 6, 8, 10, 12].map((p) => <line key={'g' + p} x1={x0} x2={x1} y1={Y(p)} y2={Y(p)} stroke={GRID} />)}
      <line x1={x0} y1={Y(7)} x2={x1} y2={Y(7)} stroke="#94a3b8" strokeDasharray="3 4" />
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      {(minimal ? [7] : [0, 2, 4, 6, 8, 10, 12, 14]).map((p) => (
        <text key={'y' + p} x={x0 - 8} y={Y(p) + 4} fontSize="11" textAnchor="end" fill={AX}>{p}</text>
      ))}
      {!minimal && xt.map((v) => (
        <text key={'x' + v} x={X(v)} y={y0 + 15} fontSize="11" textAnchor="middle" fill={AX}>{Math.round(v * 10) / 10}</text>
      ))}
      <text x={(x0 + x1) / 2} y={y0 + 36} textAnchor="middle" fontSize="12" fill={AX}>{xLabel}</text>
      <text x={18} y={(y0 + y1) / 2} textAnchor="middle" fontSize="12" fill={AX} transform={`rotate(-90 18 ${(y0 + y1) / 2})`}>pH</text>
      <polyline points={pts.join(' ')} fill="none" stroke={DATA} strokeWidth="2.5" />
      {!minimal && showHalf && halves.map((h, k) => {
        const ph = phAt(kind, h, opts);
        return (
          <g key={'h' + k}>
            <circle cx={X(h)} cy={Y(ph)} r="5" fill={OK} />
            <text x={X(h) + 7} y={Y(ph) + (kind === 'WB-SA' ? -10 : 18)} fontSize={fs} fill={OK} fontWeight="600">{halfLabel(ph)}</text>
          </g>
        );
      })}
      {(!minimal || eqText) && eqs.map((e, k) => {
        const ph = phAt(kind, e, opts);
        return (
          <g key={'e' + k}>
            <circle cx={X(e)} cy={Y(ph)} r="5" fill={KEY} />
            <text x={X(e) + 8} y={Y(ph) + 4} fontSize={fs} fill={KEY} fontWeight="600">{eqLabel(ph, k)}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Redrawn figure from Exam 3 Q14 (weak acid titrated by NaOH, dotted lines at pH 4.75 and 8.75). */
function Exam3Q14Curve() {
  const W = 480;
  const H = 300;
  const x0 = 56;
  const y0 = 250;
  const x1 = 460;
  const y1 = 20;
  const X = (v) => x0 + (v / 200) * (x1 - x0);
  const Y = (p) => y0 - ((p - 2) / 12) * (y0 - y1);
  const d = [[0, 2.7], [10, 3.8], [25, 4.25], [50, 4.75], [75, 5.2], [90, 5.7], [99, 6.7], [99.5, 7.3], [100, 8.75], [100.5, 10.2], [101, 10.8], [110, 11.8], [150, 12.4], [200, 12.6]];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: 460 }} role="img" aria-label="Exam 3 Q14 titration curve">
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      {[4, 6, 8, 10, 12].map((p) => (
        <g key={p}>
          <line x1={x0 - 4} x2={x0} y1={Y(p)} y2={Y(p)} stroke={AX} />
          <text x={x0 - 8} y={Y(p) + 4} fontSize="11" textAnchor="end" fill={AX}>{p}</text>
        </g>
      ))}
      {[0, 50, 100, 150, 200].map((v) => (
        <text key={v} x={X(v)} y={y0 + 15} fontSize="11" textAnchor="middle" fill={AX}>{v}</text>
      ))}
      <text x={(x0 + x1) / 2} y={y0 + 36} textAnchor="middle" fontSize="12" fill={AX}>volume NaOH added (mL)</text>
      <text x={18} y={(y0 + y1) / 2} textAnchor="middle" fontSize="12" fill={AX} transform={`rotate(-90 18 ${(y0 + y1) / 2})`}>pH</text>
      <line x1={x0} x2={x1} y1={Y(4.75)} y2={Y(4.75)} stroke="#94a3b8" strokeDasharray="2 4" />
      <line x1={x0} x2={x1} y1={Y(8.75)} y2={Y(8.75)} stroke="#94a3b8" strokeDasharray="2 4" />
      <polyline points={d.map(([v, p]) => `${X(v).toFixed(1)},${Y(p).toFixed(1)}`).join(' ')} fill="none" stroke="#dc2626" strokeWidth="2" />
      {d.map(([v, p], i) => <rect key={i} x={X(v) - 3.5} y={Y(p) - 3.5} width="7" height="7" fill="#dc2626" />)}
    </svg>
  );
}

/** The four classic titration curves side by side. */
function FourCurves() {
  const items = [
    { kind: 'SA-SB', t: 'Strong acid + strong base', note: 'Starts ≈ 1, no buffer zone, huge jump, equivalence pH = 7.' },
    { kind: 'WA-SB', t: 'Weak acid + strong base', note: 'Starts ≈ 3, buffer zone, ½-eq. pH = pKa, equivalence pH > 7.' },
    { kind: 'WB-SA', t: 'Weak base + strong acid', note: 'Starts ≈ 11, buffer zone, ½-eq. pH = pKa(BH⁺) = 9.26, equivalence pH < 7.' },
    { kind: 'SB-SA', t: 'Strong base + strong acid', note: 'Starts ≈ 13, no buffer zone, equivalence pH = 7.' }
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
      {items.map((it) => (
        <div key={it.kind} className="border border-slate-200 rounded p-2 bg-white">
          <TitrCurve kind={it.kind} pK={4.74} compact maxWidth={360} title={it.t} xLabel="titrant added (mL)" />
          <div className="text-xs text-slate-600 text-center mt-1">{it.note}</div>
        </div>
      ))}
    </div>
  );
}

/** How the two halves of a buffer neutralize added strong acid / strong base. */
function BufferAction() {
  return (
    <svg viewBox="0 0 560 230" width="100%" style={{ maxWidth: 560 }} role="img" aria-label="How a buffer neutralizes added acid and base">
      <defs>
        <marker id="ba-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={AX} />
        </marker>
      </defs>
      <rect x="200" y="40" width="160" height="80" rx="10" fill="#f0f9ff" stroke="#38bdf8" strokeWidth="2" />
      <text x="280" y="68" textAnchor="middle" fontSize="14" fontWeight="700" fill={AX}>BUFFER</text>
      <text x="280" y="90" textAnchor="middle" fontSize="13" fill={AX}>CH₃CO₂H  +  CH₃CO₂⁻</text>
      <text x="280" y="108" textAnchor="middle" fontSize="11" fill="#64748b">(weak acid + its conjugate base)</text>
      <rect x="20" y="55" width="110" height="50" rx="8" fill="#fff1f2" stroke={KEY} />
      <text x="75" y="85" textAnchor="middle" fontSize="13" fontWeight="700" fill={KEY}>add OH⁻</text>
      <line x1="132" y1="80" x2="196" y2="80" stroke={AX} strokeWidth="2" markerEnd="url(#ba-arr)" />
      <rect x="430" y="55" width="110" height="50" rx="8" fill="#fff1f2" stroke={KEY} />
      <text x="485" y="85" textAnchor="middle" fontSize="13" fontWeight="700" fill={KEY}>add H₃O⁺</text>
      <line x1="428" y1="80" x2="364" y2="80" stroke={AX} strokeWidth="2" markerEnd="url(#ba-arr)" />
      <text x="20" y="150" fontSize="12" fill={OK} fontWeight="600">The ACID half eats it:</text>
      <text x="20" y="168" fontSize="12" fill={AX}>CH₃CO₂H + OH⁻ → CH₃CO₂⁻ + H₂O</text>
      <text x="20" y="186" fontSize="11" fill="#64748b">K = 1/Kb = 1.8 × 10⁹ (goes to completion)</text>
      <text x="300" y="150" fontSize="12" fill={OK} fontWeight="600">The BASE half eats it:</text>
      <text x="300" y="168" fontSize="12" fill={AX}>CH₃CO₂⁻ + H₃O⁺ → CH₃CO₂H + H₂O</text>
      <text x="300" y="186" fontSize="11" fill="#64748b">K = 1/Ka = 5.6 × 10⁴ (goes to completion)</text>
      <text x="280" y="218" textAnchor="middle" fontSize="12" fill={AX}>Strong acid/base is swapped for weak acid/base → the [base]/[acid] ratio barely moves → pH barely moves.</text>
    </svg>
  );
}

/** Q vs Ksp number line. */
function QvsKspLine() {
  return (
    <svg viewBox="0 0 560 150" width="100%" style={{ maxWidth: 560 }} role="img" aria-label="Q versus Ksp">
      <defs>
        <marker id="q-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={AX} />
        </marker>
      </defs>
      <line x1="20" y1="70" x2="540" y2="70" stroke={AX} strokeWidth="2" markerEnd="url(#q-arr)" />
      <text x="540" y="92" textAnchor="end" fontSize="11" fill="#64748b">increasing Q (ion product)</text>
      <rect x="20" y="40" width="250" height="18" fill="#dcfce7" />
      <rect x="290" y="40" width="240" height="18" fill="#ffe4e6" />
      <line x1="280" y1="30" x2="280" y2="80" stroke={AX} strokeWidth="2.5" />
      <text x="280" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill={AX}>Q = Ksp: saturated (at equilibrium)</text>
      <text x="145" y="53" textAnchor="middle" fontSize="12" fontWeight="700" fill={OK}>Q &lt; Ksp: unsaturated</text>
      <text x="145" y="112" textAnchor="middle" fontSize="11" fill={AX}>more solid can dissolve;</text>
      <text x="145" y="127" textAnchor="middle" fontSize="11" fill={AX}>no precipitate</text>
      <text x="410" y="53" textAnchor="middle" fontSize="12" fontWeight="700" fill={KEY}>Q &gt; Ksp: supersaturated</text>
      <text x="410" y="112" textAnchor="middle" fontSize="11" fill={AX}>precipitate forms until</text>
      <text x="410" y="127" textAnchor="middle" fontSize="11" fill={AX}>Q falls back to Ksp</text>
    </svg>
  );
}

// ---------------------------------------------------------------------------
export default {
  id: 17,
  label: 'Ch 17',
  longLabel: 'Chapter 17',
  title: 'Other Aspects of Aqueous Equilibria',
  subtitle: 'Common-ion effect, buffers, titration curves, indicators, Ksp, precipitation and complex ions',
  objective:
    'Chapter 17 applies equilibrium to mixtures: what happens when a weak acid or base shares an ion with a salt (the common-ion effect), how buffers hold pH steady, how pH changes during a titration, and how Ksp governs the dissolving and precipitating of “insoluble” salts. On the final expect Henderson–Hasselbalch buffer pH, picking an acid by pKa, reading and explaining titration curves (equivalence-point pH, half-equivalence pH = pKa, indicator choice), writing Ksp expressions, converting between solubility and Ksp, and Q-vs-Ksp precipitation problems — most of them reused almost word-for-word from Exam 3, Quiz 3 and the question bank.',
  blocks: [
    // ------------------------------------------------------------------ 1
    {
      id: 'common-ion',
      title: '17.1 The common-ion effect',
      subtitle: 'Add an ion that is already in the equilibrium and Le Chatelier pushes it back',
      images: [
        { src: 'ch17_aqueous/17a_common_ion_nh3_nh4cl_slide005.png', alt: 'Slide: effect on pH of adding NH4Cl to 0.25 M NH3; NH4+ is common to the equilibrium, shift left, lower pH', caption: 'Lecture slide 5 — NH₄⁺ is “common” to the NH₃ equilibrium, so adding NH₄Cl shifts it left and lowers the pH.' },
        { src: 'ch17_aqueous/17a_common_ion_ph_calc_slide011.png', alt: 'Slide: pH of equal volumes 0.25 M NH3 and 0.10 M NH4Cl: [OH-] = 4.5e-5, pOH 4.35, pH 9.65', caption: 'Lecture slide 11 — with the common ion the pH drops from 11.33 to 9.65.' }
      ],
      content: (
        <>
          <p>
            In Chapter 16 you found the pH of a weak acid <em>by itself</em> (or a weak base by itself) with an ICE table and Ka or Kb. Chapter 17
            starts by asking: what if the solution <strong>already contains one of the ions</strong> that the weak acid or base produces? That ion is
            called a <strong>common ion</strong> (it is “common” to both the salt you added and the equilibrium). The result is the
            <strong> common-ion effect</strong>: adding an ion that is already a product of an equilibrium shifts that equilibrium back toward the
            reactants (Le Chatelier’s principle), so the weak acid or base ionizes <em>less</em> — and, later in the chapter, a slightly soluble salt
            dissolves <em>less</em>.
          </p>
          <p>
            Why it matters: the common-ion effect is the whole reason buffers work (block 2) and the reason a precipitate is less soluble in a solution
            that already contains one of its ions (block 9). The concept review lists it as the first chapter goal.
          </p>
          <Eq label="weak base">NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq)      Kb = 1.8 × 10⁻⁵</Eq>
          <p>
            Add NH₄Cl: it dissolves completely into NH₄⁺ and Cl⁻. The extra NH₄⁺ is a <em>product</em> of the equilibrium above, so the reaction shifts
            <strong> left</strong>, consuming OH⁻. Less OH⁻ means a <strong>lower pH</strong>. (The slide’s hint: NH₄⁺ is itself a weak acid.)
          </p>
          <Worked
            title="Worked example 1 — 0.25 M NH₃ by itself (slides 6–7)"
            steps={[
              'ICE: [NH₃] = 0.25 − x, [NH₄⁺] = x, [OH⁻] = x',
              'Kb = x² / (0.25 − x) ≈ x² / 0.25 = 1.8 × 10⁻⁵ (assume x ≪ 0.25)',
              'x = √(1.8 × 10⁻⁵ × 0.25) = √(4.5 × 10⁻⁶) = 2.1 × 10⁻³ M = [OH⁻]',
              'pOH = −log(2.1 × 10⁻³) = 2.67 → pH = 14.00 − 2.67'
            ]}
            answer="pH = 11.33"
          />
          <Worked
            title="Worked example 2 — equal volumes of 0.25 M NH₃ and 0.10 M NH₄Cl (slides 8–11)"
            steps={[
              'Mixing equal volumes halves BOTH concentrations (0.125 M and 0.050 M), so the ratio is unchanged; the slide simply uses 0.25 and 0.10 because only the ratio matters.',
              'ICE: [NH₃] = 0.25 − x, [NH₄⁺] = 0.10 + x, [OH⁻] = x',
              'Kb = (0.10 + x)(x) / (0.25 − x) ≈ (0.10)(x) / 0.25 = 1.8 × 10⁻⁵ (x is tiny because the common ion suppresses ionization)',
              'x = [OH⁻] = (0.25 / 0.10) × 1.8 × 10⁻⁵ = 4.5 × 10⁻⁵ M',
              'pOH = −log(4.5 × 10⁻⁵) = 4.35 → pH = 14.00 − 4.35'
            ]}
            answer="pH = 9.65 (down from 11.33 — the common ion at work)"
          />
          <Table
            headers={['Solution', 'Common ion added', 'Shift', 'Result']}
            rows={[
              ['0.10 M CH₃CO₂H (pH 2.87, 1.3 % ionized)', 'CH₃CO₂⁻ (from 0.10 M NaCH₃CO₂)', '← left', 'Only 0.018 % ionized; [H₃O⁺] = Ka = 1.8 × 10⁻⁵; pH rises to 4.74'],
              ['0.25 M NH₃ (pH 11.33)', 'NH₄⁺ (from NH₄Cl)', '← left', 'Less OH⁻; pH falls to 9.65'],
              ['Saturated BaSO₄', 'Ba²⁺ (from Ba(NO₃)₂)', '← left', 'Less BaSO₄ dissolves (block 9)']
            ]}
          />
          <Callout kind="warn" title="Trap: “shifts left” does not always mean “pH goes down”">
            The direction of the pH change depends on which ion you add. Adding acetate (a base) to acetic acid suppresses the acid’s ionization, so
            [H₃O⁺] falls and the pH goes <strong>up</strong> (2.87 → 4.74). Adding NH₄⁺ (an acid) to ammonia suppresses OH⁻, so the pH goes
            <strong> down</strong>. And a 1 : 1 mix of a weak acid and its conjugate base has pH = pKa, <em>not</em> 7.00 — that is exactly the
            trap in statement 1 of question-bank Q1.
          </Callout>
          <Worked
            title="Worked example 3 — weak acid with a deficiency of strong base (concept review “Example 18.1” style)"
            given="100. mL of 0.100 M lactic acid (HLac, Ka = 1.4 × 10⁻⁴) + 25.0 mL of 0.100 M NaOH"
            steps={[
              'This is a limiting-reagent problem first. mol HLac = 0.100 L × 0.100 M = 10.0 mmol; mol OH⁻ = 0.0250 L × 0.100 M = 2.50 mmol',
              'HLac + OH⁻ → Lac⁻ + H₂O goes to completion (strong base). OH⁻ is limiting.',
              'After: HLac = 10.0 − 2.50 = 7.50 mmol; Lac⁻ = 2.50 mmol (same 125 mL volume for both)',
              'The leftover acid and the conjugate base it made are a common-ion (buffer) mixture: pH = pKa + log(2.50 / 7.50)',
              'pKa = −log(1.4 × 10⁻⁴) = 3.85; log(0.333) = −0.48'
            ]}
            answer="pH = 3.38"
          />
          <ExamTip>
            The question bank opens with a common-ion question (Q1: adding 0.50 mol acetate to 0.50 mol acetic acid — only the statement “some
            CH₃CO₂⁻ reacts with H₃O⁺, increasing [CH₃CO₂H]” is true). The concept review lists “What is the common ion effect?” and “How does it
            influence the direction of equilibria?” as chapter goals, so be ready to define it in one sentence for a short-answer item.
          </ExamTip>
          <Mnemonic title="Common-ion effect" means="Adding an ion that is already part of the equilibrium shifts it toward reactants (Le Chatelier): less ionization, less dissolving.">
            The common ion is a cockblock. Show up with an ion that’s already in the bed — NH₄⁺ into ammonia, acetate into acetic acid, Ba²⁺ onto
            BaSO₄ — and the equilibrium pulls out and backs off to the LEFT. Less ionizing, less dissolving, nobody finishes.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 2
    {
      id: 'buffers',
      title: '17.2 Buffers — what they are and how they work',
      subtitle: 'A weak acid and its conjugate base that neutralize whatever you add',
      images: [
        { src: 'ch17_aqueous/17b_buffer_definition_slide013.png', alt: 'Slide: a buffer is an example of the common ion effect; resists pH change; needs an acid to consume OH- and its conjugate base to consume H3O+, which do not react with each other', caption: 'Lecture slide 13 — the definition and the two non-reacting components.' },
        { src: 'ch17_aqueous/17b_blood_buffer_slide040.png', alt: 'Slide: Take a deep breath — blood buffers bicarbonate/carbonic acid and phosphate; alkalosis from hyperventilation; paper bag', caption: 'Lecture slide 40 — the carbonic acid/bicarbonate blood buffer, alkalosis and acidosis.' }
      ],
      content: (
        <>
          <p>
            A <strong>buffer</strong> (buffer solution) is a solution that <strong>resists changes in pH</strong> when a small amount of strong acid or
            strong base is added. The lecture demo (slide 12) shows it: a few drops of HCl crash the pH of pure water, but the same HCl barely moves
            the pH of an H₂PO₄⁻/HPO₄²⁻ solution. A buffer is really just an application of the common-ion effect: a weak acid with a large amount of
            its own conjugate base already present.
          </p>
          <p>
            The concept review gives the <strong>requirements for a buffer</strong>:
          </p>
          <ol className="list-decimal ml-6 text-sm space-y-1">
            <li>Two substances: an <strong>acid</strong> that can react with (consume) added OH⁻, and a <strong>base</strong> that can consume added H₃O⁺.</li>
            <li>The acid and base <strong>must not react with each other</strong> (otherwise they would just neutralize each other).</li>
            <li>In practice: a <strong>weak acid + its conjugate base</strong> (e.g., CH₃CO₂H + NaCH₃CO₂) or a <strong>weak base + its conjugate acid</strong> (e.g., NH₃ + NH₄Cl), both in <strong>significant amounts</strong>.</li>
          </ol>
          <p>
            A <strong>conjugate acid–base pair</strong> differs by exactly one H⁺: CH₃CO₂H/CH₃CO₂⁻, NH₄⁺/NH₃, H₂CO₃/HCO₃⁻, H₂PO₄⁻/HPO₄²⁻. The salt
            (Na⁺, K⁺, Li⁺ or Cl⁻ part) is just a spectator that delivers the conjugate ion.
          </p>
          <Figure caption="Each half of the buffer neutralizes one kind of attacker. Both neutralizations have enormous K, so they go essentially to completion — that is why buffer problems always start with stoichiometry.">
            <BufferAction />
          </Figure>
          <Eq label="acid half eats base">CH₃CO₂H(aq) + OH⁻(aq) → CH₃CO₂⁻(aq) + H₂O(l)      K = 1/Kb = 1/(5.6 × 10⁻¹⁰) = 1.8 × 10⁹</Eq>
          <Eq label="base half eats acid">CH₃CO₂⁻(aq) + H₃O⁺(aq) → CH₃CO₂H(aq) + H₂O(l)      K = 1/Ka = 1/(1.8 × 10⁻⁵) = 5.6 × 10⁴</Eq>
          <p className="text-sm">
            (Slides 14–15 get these K values from “the reverse of” the hydrolysis reactions: reversing a reaction inverts K. Slide 15’s last bullet
            says added H₃O⁺ reacts “with the acid” — it means with the conjugate <em>base</em>, acetate.)
          </p>
          <Figure caption="Typical |ΔpH| when a little strong acid or base is added to water versus to a buffer.">
            <BufferBars maxWidth={440} />
          </Figure>
          <Table
            headers={['Mixture', 'Buffer?', 'Why']}
            rows={[
              ['0.10 M HC₂H₃O₂ + 0.10 M LiC₂H₃O₂', 'YES', 'Weak acid + its own conjugate base, equal and significant amounts (Exam 3 Q3)'],
              ['0.10 M HCN + 0.10 M LiCN', 'YES', 'Weak acid + its own conjugate base (Quiz 3 Q7)'],
              ['0.10 M HF + 0.10 M LiC₂H₃O₂', 'NO (not a buffer system)', 'Not a conjugate pair; the two react with each other (HF + acetate → F⁻ + acetic acid), breaking requirement 2'],
              ['0.10 M HCl + 0.10 M NH₄⁺', 'NO', 'Strong acid; NH₄⁺ is another acid — nothing to eat added H₃O⁺'],
              ['0.10 M HNO₃ + 0.10 M LiNO₃ / NaCl + HCl', 'NO', 'Strong acid with the anion of a strong acid; NO₃⁻ and Cl⁻ are too weak to act as bases'],
              ['0.10 M NaOH + 0.10 M KOH', 'NO', 'Two strong bases'],
              ['0.10 M NaOH + 0.10 M HNO₃', 'NO', 'They just neutralize to salt water'],
              ['0.10 M HCN + 0.10 M LiCl', 'NO', 'Cl⁻ is not the conjugate base of HCN'],
              ['Weak acid + LESS than 1 equivalent of strong base (or weak base + less than 1 equiv. of strong acid)', 'YES', 'Partial neutralization makes the conjugate partner in place (question-bank Q3: 0.0300 mol HCl + 0.0525 mol NH₃)']
            ]}
          />
          <Callout kind="info" title="Blood: carbonic acid / bicarbonate (Quiz 3 Q2)">
            Enzymes only work in a narrow pH window, so blood is buffered near pH 7.4 mainly by <strong>H₂CO₃/HCO₃⁻</strong> (plus the phosphate pair
            H₂PO₄⁻/HPO₄²⁻). The equilibria chain from the lungs: CO₂(g) ⇌ CO₂(dissolved); CO₂(aq) + H₂O ⇌ H₂CO₃; H₂CO₃ + H₂O ⇌ HCO₃⁻ + H₃O⁺.
            <ul className="list-disc ml-5 mt-1 space-y-0.5">
              <li><strong>Respiratory alkalosis</strong> (blood pH above 7.45): hyperventilation blows off CO₂ → all three equilibria shift left → less H₃O⁺ → pH rises. Also from severe anxiety or oxygen-poor high altitude. Treatment: breathe into a paper bag to re-inhale CO₂.</li>
              <li><strong>Metabolic alkalosis</strong>: too much bicarbonate antacid or prolonged vomiting depletes H⁺.</li>
              <li><strong>Acidosis</strong> is the opposite (pH below 7.35), e.g., lactic acid build-up during strenuous exercise. (The slide says hyperventilation helps “neutralize acetic acid”; it means lactic acid.)</li>
            </ul>
          </Callout>
          <ExamTip>
            Exam 3 asked what a buffer is composed of (Q1: a weak base and its conjugate acid), which mixture is a good buffer system (Q3) and which
            statement is true (Q7: a buffer resists pH change by neutralizing added acids and bases — it does NOT absorb unlimited base and DOES
            change pH slightly). Quiz 3 asked to identify a good buffer (Q1: significant amounts of a weak acid and its conjugate base; Q7: HCN + LiCN)
            and the blood buffer (Q2: carbonic acid and bicarbonate).
          </ExamTip>
          <Mnemonic title="What a buffer is" means="Buffer = weak acid + its OWN conjugate base (or weak base + its own conjugate acid), in significant amounts, that don’t react with each other.">
            A buffer is a monogamous couple: a WEAK acid and its OWN conjugate base, both showing up in serious amounts. Strong acids are one-pump
            chumps — they dump every proton at once and can’t take anything back. HF with acetate? That’s cheating with somebody else’s partner — not
            a buffer.
          </Mnemonic>
          <Mnemonic title="How a buffer works" means="HA + OH⁻ → A⁻ + H₂O and A⁻ + H₃O⁺ → HA + H₂O; both go to completion until one half runs out.">
            A buffer swallows: the acid half gulps down any OH⁻ you shoot into it, the base half gulps any H₃O⁺. It only gags when you go past its
            capacity.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 3
    {
      id: 'henderson',
      title: '17.2 Buffer pH — the Henderson–Hasselbalch equation',
      subtitle: 'pH = pKa + log([conjugate base]/[acid])',
      images: [
        { src: 'ch17_aqueous/17c_henderson_hasselbalch_slide021.png', alt: 'Slide: taking −log of [H3O+] = ([Acid]/[Conj. base]) × Ka gives pH = pKa + log([conj. Base]/[Acid])', caption: 'Lecture slide 21 — deriving Henderson–Hasselbalch from the Ka expression.' },
        { src: 'ch17_aqueous/17c_buffer_ph_problem_slide018.png', alt: 'Slide: pH of buffer with 0.700 M CH3CO2H and 0.600 M CH3CO2-: [H3O+] = 2.1e-5, pH 4.68', caption: 'Lecture slide 18 — the 0.700 M / 0.600 M acetic acid buffer has pH 4.68.' }
      ],
      content: (
        <>
          <p>
            Start from the Ka expression of the weak acid and solve for [H₃O⁺]. Because the common ion keeps x tiny, you can plug in the
            <em> starting</em> concentrations of acid and conjugate base directly (slide 17: assume x ≪ 0.700 and 0.600):
          </p>
          <Eq label="concept review C">[H₃O⁺] = ([acid] / [conjugate base]) × Ka</Eq>
          <p>Take −log of both sides (−log Ka = pKa, and −log(acid/base) = +log(base/acid)):</p>
          <Eq label="Henderson–Hasselbalch (master equation sheet)">pH = pKa + log ( [A⁻ (base)] / [HA (acid)] )</Eq>
          <p>
            The concept review’s takeaway: <strong>the pH of a buffer is set by (a) the strength of the acid, its Ka (pKa), and (b) the ratio of
            conjugate base to acid.</strong> Not by the total amount, and not by how much water is present. The ratio rules:
          </p>
          <Table
            headers={['[base]/[acid]', 'log(ratio)', 'pH']}
            rows={[
              ['1 (equal amounts)', '0', 'pH = pKa (Exam 3 Q4)'],
              ['10', '+1', 'pKa + 1'],
              ['0.1 (acid ten times base)', '−1', 'pKa − 1 (bank Q10: ratio acid/base up ×10 → pH down 1)'],
              ['more base than acid', 'positive', 'pH > pKa'],
              ['more acid than base', 'negative', 'pH < pKa (Quiz 3 Q8: pH 3.11 < pKa 3.74 → [HCHO₂] > [NaCHO₂])']
            ]}
          />
          <Worked
            title="Worked example 1 — slide 18: 0.700 M CH₃CO₂H and 0.600 M CH₃CO₂⁻ (Ka = 1.8 × 10⁻⁵)"
            steps={[
              'Ka route: [H₃O⁺] = (0.700 / 0.600) × 1.8 × 10⁻⁵ = 2.1 × 10⁻⁵ M → pH = −log(2.1 × 10⁻⁵) = 4.68',
              'HH route: pKa = −log(1.8 × 10⁻⁵) = 4.74; pH = 4.74 + log(0.600 / 0.700) = 4.74 + (−0.067)',
              'Check: acid > base, so pH should be a bit below pKa ✔'
            ]}
            answer="pH = 4.68"
          />
          <Worked
            title="Worked example 2 — Exam 3 Q8: 0.225 M HC₂H₃O₂ / 0.162 M KC₂H₃O₂"
            steps={[
              'Identify: HC₂H₃O₂ = acid; KC₂H₃O₂ supplies C₂H₃O₂⁻ = conjugate base (K⁺ is a spectator)',
              'pKa = −log(1.8 × 10⁻⁵) = 4.745',
              'log(base/acid) = log(0.162 / 0.225) = log(0.720) = −0.143 (the key’s scratch value −0.14383 is a small slip; its final answer is right)',
              'pH = 4.745 − 0.143 = 4.602'
            ]}
            answer="pH = 4.60 (choice B)"
          />
          <Worked
            title="Worked example 3 — grams to concentration (slide 41)"
            given="1.56 g NaCH₃CO₂ (82.03 g/mol) added to 0.15 M acetic acid to make 100 mL of solution"
            steps={[
              'mol acetate = 1.56 g ÷ 82.03 g/mol = 0.01902 mol; [CH₃CO₂⁻] = 0.01902 mol ÷ 0.100 L = 0.190 M',
              '[CH₃CO₂H] = 0.15 M',
              'pH = 4.745 + log(0.190 / 0.15) = 4.745 + 0.103'
            ]}
            answer="pH = 4.85"
          />
          <p>
            <strong>Basic buffers</strong> (weak base + its conjugate acid, e.g., NH₃/NH₄⁺) work the same way. Either use Kb
            (slide 20: [OH⁻] = ([base]/[conj. acid]) × Kb, then pOH and pH = 14 − pOH), or convert to the pKa of the conjugate acid and use the
            normal HH equation: pKa(NH₄⁺) = 14.00 − pKb = 14.00 − 4.74 = 9.26, so pH = 9.26 + log([NH₃]/[NH₄⁺]).
          </p>
          <Worked
            title="Worked example 4 — question-bank Q3: 150.0 mL of 0.200 M HCl + 150.0 mL of 0.350 M NH₃ (Kb = 1.8 × 10⁻⁵)"
            steps={[
              'Moles first: HCl = 0.1500 L × 0.200 M = 0.0300 mol; NH₃ = 0.1500 L × 0.350 M = 0.0525 mol',
              'NH₃ + H₃O⁺ → NH₄⁺ + H₂O (complete): NH₃ left = 0.0525 − 0.0300 = 0.0225 mol; NH₄⁺ made = 0.0300 mol',
              'Same 300.0 mL volume → use the mole ratio directly',
              'pH = pKa(NH₄⁺) + log([NH₃]/[NH₄⁺]) = 9.255 + log(0.0225 / 0.0300) = 9.255 − 0.125'
            ]}
            answer="pH = 9.13"
          />
          <Callout kind="tip" title="Moles work as well as molarities — and dilution does not change buffer pH (slides 26 and 39)">
            Acid and base sit in the same volume, so [base]/[acid] = (mol base / V)/(mol acid / V) = mol base / mol acid. That is why a commercial
            buffer packet gives the same pH whether you dissolve it in 500 mL or 1 L of water: adding water divides both by the same V, the ratio
            stays put, and so does the pH. (Dilution does lower the buffer <em>capacity</em>.)
          </Callout>
          <Callout kind="warn" title="Traps on HH questions">
            <ul className="list-disc ml-5 space-y-0.5">
              <li>Base on top, acid on the bottom. The question bank (Q6) offers the flipped version, pKa = pH + log(…), and [OH⁻]/[H₃O⁺] versions — only pH = pKa + log([conjugate base]/[acid]) is right.</li>
              <li>Use <em>pKa</em>, not Ka, and the pKa of the <em>acid</em> member of the pair (for NH₃/NH₄⁺ that is 9.26, not 4.74).</li>
              <li>If strong acid or base was added, do the reaction stoichiometry first (block 4), then HH.</li>
              <li>HH needs both members present. Don’t use it for a weak acid alone (use √(Ka·C)) or at an equivalence point (only one member left).</li>
            </ul>
          </Callout>
          <ExamTip>
            Buffer pH by HH is the single most reused calculation in this chapter: Exam 3 Q8 (0.225 M / 0.162 M acetate → 4.60), Quiz 3 Q10 (lactic
            acid 0.192 M / lactate 0.155 M → 3.76), and question-bank Q2 (4.57), Q3 (9.13), Q7 (phosphate from grams → 6.96) and Q8 (32 g sodium
            acetate → 4.64). The equation is printed on the exam, but you must know which concentration goes on top. Exam 3 Q4 and Quiz 3 Q8 test
            the ratio logic without numbers.
          </ExamTip>
          <Mnemonic title="Henderson–Hasselbalch ratio direction" means="pH = pKa + log([base]/[acid]); more base → higher pH; ratio ×10 → pH +1.">
            Base rides on TOP, acid takes it from the BOTTOM: pH = pKa + log(base/acid). Flip the positions and you’re doing it upside down — your pH
            goes the wrong way and you finish in the wrong place.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 4
    {
      id: 'buffer-design',
      title: '17.2 Preparing a buffer, adding strong acid/base, capacity and range',
      subtitle: 'Choose pKa ≈ pH, set the ratio; react first, then Henderson–Hasselbalch',
      images: [
        { src: 'ch17_aqueous/17d_choose_pka_slide023.png', alt: 'Slide: preparing a buffer at pH 4.30 — choose an acid with pKa close to desired pH; table HSO4-, acetic acid 1.8e-5, HCN; acetic acid is best', caption: 'Lecture slide 23 — step 1: pick the acid whose pKa is closest to the pH you want.' },
        { src: 'ch17_aqueous/17d_add_acid_to_buffer_slide033.png', alt: 'Slide: adding 1.00 mL of 1.00 M HCl to 1.00 L of acetate buffer: before/change/after table 0.600 → 0.599 acetate, 0.700 → 0.701 acetic acid', caption: 'Lecture slide 33 — added H₃O⁺ is consumed by acetate (stoichiometry table) before any equilibrium math.' }
      ],
      content: (
        <>
          <p>
            <strong>Preparing a buffer of a given pH</strong> is a two-decision process (slides 22–27): first pick the conjugate pair, then pick the
            ratio. Since pH = pKa when the ratio is 1, and a buffer works well only while the ratio stays between 0.1 and 10, the useful
            <strong> buffer range</strong> is about <strong>pKa ± 1</strong>. So choose the acid whose pKa is closest to (within 1 unit of) the
            target pH; then HH tells you the exact ratio.
          </p>
          <Table
            headers={['Target pH', 'Choices offered', 'Best pair (pKa)', 'Source']}
            rows={[
              ['4.30', 'HSO₄⁻ (Ka 1.2 × 10⁻²), CH₃CO₂H (1.8 × 10⁻⁵), HCN (4.0 × 10⁻¹⁰)', 'CH₃CO₂H/CH₃CO₂⁻ (pKa 4.74)', 'Slide 23'],
              ['8.10', 'pKa 4.19, 1.77, 7.54, 3.46, 1.96', 'HClO/ClO⁻ (pKa 7.54)', 'Exam 3 Q6'],
              ['2.34', 'Ka 1.3 × 10⁻¹⁰, 1.1 × 10⁻², 2.5 × 10⁻⁵, 2.3 × 10⁻¹⁰, 4.9 × 10⁻¹⁰', 'HClO₂/ClO₂⁻ (pKa = −log 1.1 × 10⁻² = 1.96)', 'Quiz 3 Q4'],
              ['7.0', 'Ka 7.5 × 10⁻³, 4.5 × 10⁻⁴, 1.8 × 10⁻⁵, 6.2 × 10⁻⁸, 5.7 × 10⁻¹⁰', 'H₂PO₄⁻/HPO₄²⁻ (pKa 7.21)', 'Bank Q4'],
              ['9.0', 'same list', 'NH₄⁺/NH₃ (pKa 9.24)', 'Bank Q5']
            ]}
          />
          <Callout kind="tip" title="When the choices give Ka instead of pKa">
            Don’t compute every log. Ka = 10⁻ᵖᴴ is the target: for pH 7 you want Ka near 10⁻⁷ (6.2 × 10⁻⁸ ✔); for pH 9, Ka near 10⁻⁹
            (5.7 × 10⁻¹⁰ ✔); for pH 2.34, Ka near 10⁻²·³ ≈ 5 × 10⁻³ (1.1 × 10⁻² ✔).
          </Callout>
          <Worked
            title="Worked example 1 — make a pH 4.30 acetate buffer (slides 22–27)"
            steps={[
              'pH 4.30 → [H₃O⁺] = 10⁻⁴·³⁰ = 5.0 × 10⁻⁵ M; acetic acid (pKa 4.74) is within 1 unit',
              '[acid]/[base] = [H₃O⁺]/Ka = 5.0 × 10⁻⁵ / 1.8 × 10⁻⁵ = 2.78 (pH below pKa, so more acid than base ✔)',
              'Pick amounts in that ratio: 0.100 mol acetate + 0.278 mol acetic acid',
              'Acetate as the salt: 0.100 mol × 82.03 g/mol = 8.20 g NaCH₃CO₂',
              'Acetic acid from a 0.100 M stock: 0.278 mol ÷ 0.100 mol/L = 2.78 L = 2780 mL'
            ]}
            answer="8.20 g NaCH₃CO₂ dissolved in 2780 mL of 0.100 M CH₃CO₂H → pH 4.30"
          />
          <Callout kind="warn" title="Question-bank Q9 uses a made-up pKa">
            Bank Q9 says “pKa of CH₃CO₂H = 7.21” (the real value is 4.74). Use the number the question gives: target pH 7.21 = pKa, so the ratio is 1,
            mol acetate = mol acetic acid = 1.0 L × 0.50 M = 0.50 mol, and 0.50 mol × 82.0 g/mol = 41 g.
          </Callout>
          <Worked
            title="Worked example 2 — the carbonate buffer on slide 28"
            given="8.4 g NaHCO₃ (84.01 g/mol, the weak ACID here) + 16.0 g Na₂CO₃ (105.99 g/mol, its conjugate base); Ka₂ of H₂CO₃ = 4.8 × 10⁻¹¹"
            steps={[
              'mol HCO₃⁻ = 8.4 / 84.01 = 0.100 mol; mol CO₃²⁻ = 16.0 / 105.99 = 0.151 mol',
              'pKa (HCO₃⁻ ⇌ H⁺ + CO₃²⁻) = −log(4.8 × 10⁻¹¹) = 10.32',
              'pH = 10.32 + log(0.151 / 0.100) = 10.32 + 0.18'
            ]}
            answer="pH ≈ 10.50"
          />
          <h4 className="font-semibold text-slate-900">Adding strong acid or strong base to a buffer — stoichiometry first, then HH</h4>
          <p>
            Added H₃O⁺ or OH⁻ reacts <em>completely</em> with the buffer (K = 5.6 × 10⁴ and 1.8 × 10⁹). So: (1) convert everything to moles,
            (2) do a before/change/after table for the neutralization, (3) plug the new moles into HH.
          </p>
          <Eq>add H₃O⁺:  A⁻ + H₃O⁺ → HA + H₂O   (base ↓, acid ↑, pH drops a little)</Eq>
          <Eq>add OH⁻:  HA + OH⁻ → A⁻ + H₂O   (acid ↓, base ↑, pH rises a little)</Eq>
          <Worked
            title="Worked example 3 — 1.00 mL of 1.00 M HCl into 1.00 L of water vs 1.00 L of the 0.700/0.600 buffer (slides 29–36)"
            steps={[
              'mol H₃O⁺ added = 0.00100 L × 1.00 M = 1.00 × 10⁻³ mol',
              'Pure water: [H₃O⁺] = 1.00 × 10⁻³ mol / 1.00 L = 1.00 × 10⁻³ M → pH = 3.00 (it fell 4 units from 7.00)',
              'Buffer, before/change/after: CH₃CO₂⁻ 0.600 − 0.001 = 0.599 mol; CH₃CO₂H 0.700 + 0.001 = 0.701 mol; H₃O⁺ → 0',
              'pH = 4.745 + log(0.599 / 0.701) = 4.745 − 0.068 = 4.68'
            ]}
            answer="Water: 7.00 → 3.00. Buffer: 4.68 → 4.68 (no change to two decimals)"
          />
          <Worked
            title="Worked example 4 — adding base: 0.100 mol NaOH to the same 1.00 L buffer"
            steps={[
              'CH₃CO₂H + OH⁻ → CH₃CO₂⁻ + H₂O: acid 0.700 − 0.100 = 0.600 mol; base 0.600 + 0.100 = 0.700 mol',
              'pH = 4.745 + log(0.700 / 0.600) = 4.745 + 0.067'
            ]}
            answer="pH = 4.81 (up only 0.13 after a big dose of strong base)"
          />
          <h4 className="font-semibold text-slate-900">Buffer capacity and buffer range</h4>
          <p>
            <strong>Buffer capacity</strong> is the amount of acid or base a buffer can absorb before it loses its effectiveness (Exam 3 Q2). It
            depends on the <strong>absolute amounts</strong> of HA and A⁻: a 1.0 M/1.0 M buffer has ten times the capacity of a 0.10 M/0.10 M buffer even
            though both have pH = pKa. Capacity is greatest when [HA] = [A⁻] (Quiz 3 Q6). Once added strong acid uses up all of A⁻ (or added base uses
            up all of HA), the buffer is “destroyed” and the pH crashes — by strong acid <em>or</em> strong base.
          </p>
          <Table
            headers={['0.40 mol HCO₂⁻ (formate) + HCl, diluted to 250 mL (slide 37; Ka HCO₂H = 1.8 × 10⁻⁴, pKa 3.74)', 'After reaction', 'pH']}
            rows={[
              ['0.20 mol HCl', '0.20 HCO₂⁻ / 0.20 HCO₂H', '3.74 (= pKa)'],
              ['0.30 mol HCl', '0.10 HCO₂⁻ / 0.30 HCO₂H', '3.74 + log(1/3) = 3.26'],
              ['0.40 mol HCl', 'all formate used: 1.6 M HCO₂H only', '√(1.8 × 10⁻⁴ × 1.6) = 0.017 M → 1.77 (capacity reached)'],
              ['0.50 mol HCl', '0.10 mol excess H₃O⁺ in 0.250 L = 0.40 M', '0.40 (buffer destroyed)']
            ]}
          />
          <p className="text-sm">(Slide 37’s handwriting writes the salt as “NaHCO₂” and the acid as “H₂CO₂”; they mean sodium formate and formic acid, HCO₂H.)</p>
          <ExamTip>
            Exam 3 Q2 asked for the definition of buffer capacity and Q6 for the acid to use for a pH 8.10 buffer; Quiz 3 Q4 asked the same for pH
            2.34 and Q6 which statement is true (most resistant when [acid] = [conjugate base]; the effective ratio range is 0.1–10, NOT 10–100;
            large concentrations are needed; a buffer can be destroyed by excess strong base as well as strong acid). Bank Q4, Q5, Q9 and Q10
            are the same ideas.
          </ExamTip>
          <Mnemonic title="Choosing a buffer" means="Buffer range ≈ pKa ± 1 (ratio 0.1–10): pick the pair whose pKa is closest to the target pH.">
            Date within one of your level: pick the acid whose pKa is within ±1 of the pH you want. Go three units out of your league and all you get
            is a limp, useless buffer.
          </Mnemonic>
          <Mnemonic title="Buffer capacity" means="The ratio sets the pH; the absolute amounts set the capacity (largest when [HA] = [A⁻] and both are big).">
            The ratio picks the position; the concentration sets the stamina. A 1 M buffer goes all night. A 0.001 M buffer blows its load after two
            drops of HCl.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 5
    {
      id: 'titration-strong',
      title: '17.3 Titrations: vocabulary and strong acid–strong base',
      subtitle: 'pH vs volume of titrant; equivalence point pH = 7',
      images: [
        { src: 'ch17_aqueous/17e_strong_strong_curve_slide043.png', alt: 'Slide: titration of 50.0 mL 0.100 M HCl with 0.100 M NaOH, curve and table of pH from 1.00 to 13.00, equivalence point pH = 7 at 50.0 mL', caption: 'Lecture slide 43 — HCl titrated with NaOH: slow rise, vertical jump through pH 7 at 50.0 mL, then levelling off.' },
        { src: 'ch17_aqueous/17e_strong_strong_equivalence_slide044.png', alt: 'Slide: strong acid + strong base gives salt and water; H3O+ + OH- → 2H2O; at equivalence [H3O+] = [OH-] = √Kw, pH = 7', caption: 'Lecture slide 44 — at the equivalence point only salt + water remain, so pH = 7.' }
      ],
      content: (
        <>
          <p>
            A <strong>titration</strong> adds a solution of known concentration (the <strong>titrant</strong>, from the buret) to a measured volume of
            the solution being analyzed (the <strong>analyte</strong>, in the flask) until the reaction is exactly complete. A
            <strong> titration curve</strong> plots <strong>pH (y-axis) vs volume of titrant added (x-axis)</strong> (Exam 3 Q12).
          </p>
          <Table
            headers={['Term', 'Meaning']}
            rows={[
              ['Equivalence point', 'The point at which one reactant has been exactly consumed by the other: mol base added = mol acid present (for 1 : 1 reactions). Found on the curve as the middle of the steep vertical section.'],
              ['End point', 'Where the indicator actually changes colour. A well-chosen indicator makes the end point land on the equivalence point (Quiz 3 Q13).'],
              ['Half-equivalence (halfway) point', 'Half the equivalence volume has been added. Only meaningful for weak acids/bases (pH = pKa there; block 6).'],
              ['Buffer region', 'The gently sloped part of a weak-acid or weak-base curve where both members of the conjugate pair are present.']
            ]}
          />
          <Eq label="net ionic, strong + strong">H₃O⁺(aq) + OH⁻(aq) → 2 H₂O(l)</Eq>
          <Eq label="at equivalence (1:1)">mol acid = mol base   →   M_acid × V_acid = M_base × V_base</Eq>
          <p>
            For a strong acid and strong base, the salt formed (NaCl, LiCl, KNO₃…) contains ions that do not react with water, so at the
            equivalence point the solution is just salt water: [H₃O⁺] = [OH⁻] = √Kw = 1.0 × 10⁻⁷ M and <strong>pH = 7.00</strong> at 25 °C — no
            matter what the concentrations or volumes were (Quiz 3 Q5).
          </p>
          <Figure caption="Computed curve for 50.0 mL of 0.100 M HCl titrated with 0.100 M NaOH (same system as slide 43). Note the low start, the nearly flat early section, and the giant jump from about pH 3 to 11 at exactly 50.0 mL.">
            <TitrCurve kind="SA-SB" C={0.1} V0={50} Ct={0.1} vmax={80} xLabel="Volume of 0.100 M NaOH added (mL)" />
          </Figure>
          <p><strong>Recipe for any point on a strong/strong curve</strong> (always moles first, and always divide by the <em>total</em> volume):</p>
          <ol className="list-decimal ml-6 text-sm space-y-1">
            <li><strong>Before any base:</strong> pH = −log[strong acid].</li>
            <li><strong>Before equivalence:</strong> mol H₃O⁺ left = mol acid − mol OH⁻ added; [H₃O⁺] = that ÷ (V_acid + V_base).</li>
            <li><strong>At equivalence:</strong> pH = 7.00.</li>
            <li><strong>After equivalence:</strong> mol OH⁻ excess = mol OH⁻ added − mol acid; [OH⁻] = that ÷ total V; pH = 14 − pOH.</li>
          </ol>
          <Worked
            title="Worked example — points on slide 43’s table (50.0 mL of 0.100 M HCl, 0.100 M NaOH)"
            steps={[
              'mol HCl = 0.0500 L × 0.100 M = 5.00 mmol; equivalence volume = 5.00 mmol ÷ 0.100 M = 50.0 mL',
              '0.0 mL: [H₃O⁺] = 0.100 M → pH 1.00',
              '40.0 mL: OH⁻ added 4.00 mmol; H₃O⁺ left 1.00 mmol in 90.0 mL → 0.0111 M → pH 1.95',
              '50.0 mL: equivalence → pH 7.00',
              '60.0 mL: OH⁻ excess = 6.00 − 5.00 = 1.00 mmol in 110.0 mL → [OH⁻] = 9.09 × 10⁻³ M → pOH 2.04 → pH 11.96'
            ]}
            answer="1.00 → 1.95 → 7.00 → 11.96 (matches the slide’s table)"
          />
          <Worked
            title="Worked example — Quiz 3 Q14: 20.0 mL of 0.100 M NaOH added to 30.0 mL of 0.100 M HNO₃"
            steps={[
              'mol HNO₃ = 30.0 mL × 0.100 M = 3.00 mmol; mol NaOH = 20.0 mL × 0.100 M = 2.00 mmol',
              'H₃O⁺ left = 1.00 mmol; total volume = 50.0 mL',
              '[H₃O⁺] = 1.00 mmol ÷ 50.0 mL = 0.0200 M → pH = −log(0.0200)'
            ]}
            answer="pH = 1.70"
          />
          <Callout kind="warn" title="Common mistakes">
            <ul className="list-disc ml-5 space-y-0.5">
              <li>Forgetting the volumes add: after mixing, divide by V_acid + V_base, not the original volume.</li>
              <li>Using molarity instead of moles to find what is left over.</li>
              <li>For a strong/strong <em>equivalence</em> question, the numbers are distractors: the answer is 7 (Quiz 3 Q5 gives 100.0 mL HCl and 0.300 M LiOH; the answer is still 7).</li>
              <li>Equal molarities and 1 : 1 stoichiometry → equal volumes (Quiz 3 Q15: 25 mL of 1 M HCl needs 25 mL of 1 M NaOH).</li>
              <li>A strong base titrated with a strong acid is the mirror image: starts near 13, drops through 7 at equivalence.</li>
            </ul>
          </Callout>
          <ExamTip>
            Exam 3 Q12 asked what a titration curve plots (pH vs volume of titrant). Quiz 3 asked the equivalence-point pH of a strong/strong titration
            (Q5: 7), identified a strong/strong curve from its shape (Q12: low start, no buffer zone, big jump through 7), defined the end point
            (Q13), and calculated pH with excess strong acid (Q14: 1.70) and the volume needed to reach equivalence (Q15: 25 mL).
          </ExamTip>
        </>
      )
    },
    // ------------------------------------------------------------------ 6
    {
      id: 'titration-weak',
      title: '17.3 Weak acid–strong base, weak base–strong acid and polyprotic titrations',
      subtitle: 'Start → buffer region → ½-equivalence (pH = pKa) → equivalence (salt hydrolysis) → excess titrant',
      images: [
        { src: 'ch17_aqueous/17f_acetic_acid_titration_slide059.png', alt: 'Slide: 0.10 M acetic acid titrated with NaOH: starts pH 2.88, halfway pH = pKa 4.74, buffer region, equivalence pH 8.74 at 100 mL with 0.050 M acetate', caption: 'Lecture slide 59 — acetic acid + NaOH: start 2.88, halfway pH = pKa = 4.74, equivalence 8.74.' },
        { src: 'ch17_aqueous/17f_weak_base_strong_acid_slide062.png', alt: 'Slide: titration of 0.100 M NH3 with strong acid: starts pH 11.13, halfway pH 9.25, buffer region, equivalence pH 5.28', caption: 'Lecture slide 62 — NH₃ + HCl is the mirror image: start 11.13, halfway 9.25, equivalence 5.28 (below 7).' }
      ],
      content: (
        <>
          <p>
            When the analyte is a <strong>weak acid</strong> (HA) and the titrant is a strong base, the neutralization HA + OH⁻ → A⁻ + H₂O still goes
            to completion, but now the product A⁻ is a <em>weak base</em>. That changes the curve in four ways: it starts at a higher pH, it has a
            gently rising <strong>buffer region</strong>, the vertical jump is shorter, and the <strong>equivalence point is above pH 7</strong>.
            The concept review says the calculations concentrate on the initial pH, the halfway point and the equivalence point; you should also be
            able to do the points in between and after.
          </p>
          <Table
            headers={['Region', 'What is in the flask', 'How to get the pH']}
            rows={[
              ['1. Start (0 mL)', 'Weak acid only', '[H₃O⁺] ≈ √(Ka × C_HA)  (Ch 16 ICE, x ≪ C)'],
              ['2. Before equivalence', 'HA left + A⁻ made → a buffer', 'Stoichiometry in moles, then pH = pKa + log(mol A⁻ / mol HA)'],
              ['3. Half-equivalence', 'mol HA = mol A⁻', 'pH = pKa (log 1 = 0) — read pKa straight off the curve'],
              ['4. Equivalence', 'Only A⁻ (the conjugate base) + spectator Na⁺', 'Kb = Kw/Ka; [A⁻] = mol ÷ TOTAL volume; [OH⁻] = √(Kb × [A⁻]); pH = 14 − pOH  → pH > 7'],
              ['5. After equivalence', 'A⁻ + excess OH⁻', 'Excess OH⁻ dominates: [OH⁻] = excess mol ÷ total volume']
            ]}
          />
          <Figure caption="Computed curve for 100. mL of 0.025 M benzoic acid (Ka 6.3 × 10⁻⁵) titrated with 0.100 M NaOH — the lecture’s worked problem (slides 45–58).">
            <TitrCurve kind="WA-SB" pK={4.20} C={0.025} V0={100} Ct={0.1} vmax={40} xLabel="Volume of 0.100 M NaOH added (mL)" />
          </Figure>
          <Worked
            title="Worked example — the lecture problem: 100. mL of 0.025 M benzoic acid (HBz, Ka = 6.3 × 10⁻⁵) with 0.100 M NaOH"
            steps={[
              'Equivalence volume: mol HBz = 0.100 L × 0.025 M = 2.5 mmol → 2.5 mmol ÷ 0.100 M = 25.0 mL NaOH; total volume at equivalence = 125 mL',
              'Start: [H₃O⁺] = √(6.3 × 10⁻⁵ × 0.025) = 1.25 × 10⁻³ M → pH ≈ 2.90',
              'Halfway (12.5 mL): 1.25 mmol HBz + 1.25 mmol Bz⁻ — “This is a BUFFER SOLUTION!” — pH = pKa = −log(6.3 × 10⁻⁵) = 4.20',
              'Equivalence (25.0 mL): all 2.5 mmol is now Bz⁻ in 125 mL → [Bz⁻] = 0.020 M',
              'Bz⁻ + H₂O ⇌ HBz + OH⁻: Kb = Kw/Ka = 1.0 × 10⁻¹⁴ / 6.3 × 10⁻⁵ = 1.6 × 10⁻¹⁰',
              '[OH⁻] = √(1.6 × 10⁻¹⁰ × 0.020) = 1.8 × 10⁻⁶ M → pOH 5.75 → pH 8.25',
              'After (30.0 mL): excess OH⁻ = 3.0 − 2.5 = 0.5 mmol in 130 mL = 3.8 × 10⁻³ M → pOH 2.41 → pH 11.59'
            ]}
            answer="2.90 → 4.20 (½-eq) → 8.25 (eq) → 11.59"
          />
          <Callout kind="danger" title="Slide-error alert: the handwritten “buffer capacity in base” slide (slide 38)">
            Slide 38 titrates 25.0 mL of 0.100 M benzoic acid with 0.100 M NaOH. Parts (a) 12.5 mL → pH 4.20 and (c) 30 mL → pH 11.96 are right, but
            the equivalence point (b) is written as pOH 5.90, pH 8.10. Redo it: [Bz⁻] = 2.5 mmol ÷ 50.0 mL = 0.050 M; [OH⁻] = √(1.6 × 10⁻¹⁰ × 0.050)
            = 2.8 × 10⁻⁶ M; pOH = 5.55; <strong>pH = 8.45</strong>.
          </Callout>
          <Callout kind="warn" title="The four big traps at the equivalence point">
            <ol className="list-decimal ml-5 space-y-0.5">
              <li>It is NOT pH 7 — the conjugate base hydrolyzes (makes OH⁻).</li>
              <li>Use Kb = Kw/Ka, not Ka.</li>
              <li>Dilute: the conjugate base is spread over the acid volume + the titrant volume.</li>
              <li>You get pOH from √(Kb·C) — subtract from 14 at the end.</li>
            </ol>
          </Callout>
          <h4 className="font-semibold text-slate-900">Weak base titrated with strong acid — the mirror image</h4>
          <p>
            NH₃ + H₃O⁺ → NH₄⁺ + H₂O. The curve starts basic (≈ 11 for 0.1 M NH₃), falls through a buffer region (NH₃/NH₄⁺), passes
            <strong> half-equivalence at pH = pKa of NH₄⁺ = 9.26</strong>, and drops steeply at an <strong>equivalence point below 7</strong>
            because the solution then contains only NH₄⁺, a weak acid. The reaction is still 1 : 1, so equal moles of acid and base are needed (Exam 3
            Q5 choices C and D are false).
          </p>
          <Worked
            title="Worked example — question-bank Q12: 25.0 mL of 0.400 M NH₃ titrated with 0.400 M HCl (Kb = 1.8 × 10⁻⁵)"
            steps={[
              'mol NH₃ = 25.0 mL × 0.400 M = 10.0 mmol → needs 25.0 mL of 0.400 M HCl; total volume = 50.0 mL',
              'At equivalence all of it is NH₄⁺: [NH₄⁺] = 10.0 mmol ÷ 50.0 mL = 0.200 M',
              'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺: Ka = Kw/Kb = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰',
              '[H₃O⁺] = √(5.6 × 10⁻¹⁰ × 0.200) = 1.05 × 10⁻⁵ M',
              'pH = −log(1.05 × 10⁻⁵) = 4.977'
            ]}
            answer="pH ≈ 4.98 (key choice 4.97)"
          />
          <Figure caption="Computed curve for 100. mL of 0.100 M NH₃ (Kb 1.8 × 10⁻⁵) titrated with 0.100 M HCl — compare slide 62.">
            <TitrCurve kind="WB-SA" pK={4.74} C={0.1} V0={100} Ct={0.1} vmax={160} xLabel="Volume of 0.100 M HCl added (mL)" />
          </Figure>
          <Table
            headers={['Titration', 'Starting pH', 'Buffer region?', 'pH at ½-equivalence', 'pH at equivalence', 'Why']}
            rows={[
              ['Strong acid + strong base', 'very low (≈ 1)', 'no', '—', '= 7', 'Salt ions don’t hydrolyze'],
              ['Weak acid + strong base', 'moderately low (≈ 3)', 'yes', 'pKa of the acid', '> 7', 'Conjugate base A⁻ makes OH⁻'],
              ['Weak base + strong acid', 'moderately high (≈ 11)', 'yes', 'pKa of BH⁺ (= 14 − pKb)', '< 7', 'Conjugate acid BH⁺ makes H₃O⁺'],
              ['Strong base + strong acid', 'very high (≈ 13)', 'no', '—', '= 7', 'Salt ions don’t hydrolyze']
            ]}
          />
          <h4 className="font-semibold text-slate-900">Polyprotic acids — one equivalence point per acidic proton</h4>
          <p>
            A weak polyprotic acid HₙA has <strong>n equivalence points</strong> (slide 60). Diprotic oxalic acid, H₂C₂O₄, shows two. The process is
            the same as for a monoprotic acid, done twice: buffering (H₂C₂O₄/HC₂O₄⁻) up to the first equivalence point, then a second buffer region
            (HC₂O₄⁻/C₂O₄²⁻) whose midpoint has pH ≈ pKa₂, then the second equivalence point, where everything is C₂O₄²⁻ and the pH comes from Kb
            (pH 8.36 on the slide). Each equivalence point needs the same volume of base.
          </p>
          <Figure caption="Computed curve for 100 mL of 0.100 M H₂C₂O₄ (Ka₁ 5.9 × 10⁻², Ka₂ 6.4 × 10⁻⁵) with 0.100 M NaOH — compare slide 60 (start pH 1.28, second equivalence pH 8.36). The first equivalence point is weak because Ka₁ and Ka₂ are not very far apart.">
            <TitrCurve kind="WA2-SB" pK={1.23} pK2={4.19} C={0.1} V0={100} Ct={0.1} vmax={300} xLabel="Volume of 0.100 M NaOH added (mL)" />
          </Figure>
          <ExamTip>
            Exam 3 Q5: titrating ammonia with HCl gives pH below 7 at the equivalence point. Exam 3 Q14 showed a weak acid–NaOH curve and asked the
            equivalence-point pH (≈ 9 — the trap answer ≈ 5 is the half-equivalence pKa line). Quiz 3 Q11 matched pH &lt; 7 / = 7 / &gt; 7 / = pKa
            to the titration points, and Q16 identified a weak base–strong acid curve. Bank Q11 (12.5 mL of NaOH into 25.0 mL benzoic acid = halfway
            → pH 4.20) and Q12 (NH₃ equivalence → 4.97) are calculations.
          </ExamTip>
          <Mnemonic title="Half-equivalence: pH = pKa" means="At half the equivalence volume, [HA] = [A⁻], log 1 = 0, so pH = pKa (for a weak base, pH = pKa of BH⁺).">
            Halfway to the climax everything is perfectly even: half the acid got converted, half didn’t, so log(1) = 0 and pH = pKa. Want pKa? Read
            the pH at half the equivalence volume.
          </Mnemonic>
          <Mnemonic title="Equivalence-point pH by titration type" means="Weak acid + strong base → pH > 7; weak base + strong acid → pH < 7; strong + strong → pH 7.">
            The weak one leaves the wet spot. Weak acid + strong base leaves a BASIC stain (A⁻ makes OH⁻, pH &gt; 7); weak base + strong acid leaves an
            ACIDIC stain (BH⁺ makes H₃O⁺, pH &lt; 7). Strong + strong cleans up after itself: salt water, pH 7.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 7
    {
      id: 'indicators',
      title: '17.3 Acid–base indicators and choosing one',
      subtitle: 'The colour change must land on the steep part of the curve',
      images: [
        { src: 'ch17_aqueous/17g_indicator_ranges_slide065.png', alt: 'Slide: chart of pH colour-change ranges for common indicators from crystal violet to alizarin yellow GG, including methyl orange, methyl red, bromthymol blue, phenolphthalein', caption: 'Lecture slide 65 — colour-change ranges of common indicators.' },
        { src: 'ch17_aqueous/17g_strong_strong_indicators_slide066.png', alt: 'Slide: strong acid with strong base titration curve with colour change bands for methyl violet, bromphenol blue, bromthymol blue, phenolphthalein and alizarin yellow', caption: 'Lecture slide 66 — on a strong/strong curve, bromophenol blue, bromothymol blue and phenolphthalein all change at ≈ 20.0 mL; methyl violet changes far too early.' }
      ],
      content: (
        <>
          <p>
            An <strong>acid–base indicator</strong> is a weak acid (written HInd) whose acid form and conjugate-base form have different colours
            (slide 68). Most are organic dyes with conjugated π bonds; natural ones include red-cabbage pigment, tea tannins and rose extract.
          </p>
          <Eq>HInd(aq) + H₂O(l) ⇌ H₃O⁺(aq) + Ind⁻(aq)        (acid colour ⇌ base colour)</Eq>
          <p>
            By Le Chatelier, high [H₃O⁺] pushes the indicator to HInd (acid colour); low [H₃O⁺] pushes it to Ind⁻ (base colour). Applying
            Henderson–Hasselbalch to the indicator, pH = pKa(HInd) + log([Ind⁻]/[HInd]): you see a clear colour change as the ratio goes from about
            1/10 to 10/1, i.e., over roughly <strong>pKa(HInd) ± 1</strong> — about two pH units. Phenolphthalein (slide 69) is colourless as the acid and
            pink as the conjugate base.
          </p>
          <p>
            The <strong>end point</strong> is where the indicator changes colour; the <strong>equivalence point</strong> is where the moles match. You
            want them to coincide, so: <strong>choose an indicator whose colour-change range (≈ its pKa) falls on the steep vertical part of the
            curve, close to the equivalence-point pH</strong> (concept review; slide 68).
          </p>
          <Table
            headers={['Indicator', 'Colour change range (pH)', 'Colours (acid → base)', 'Good for']}
            rows={[
              ['Methyl orange', '3.1 – 4.4', 'red → yellow', 'Strong acid + weak base (low equivalence pH)'],
              ['Bromocresol green', '3.8 – 5.4', 'yellow → blue', 'Weak base + strong acid'],
              ['Methyl red', '4.4 – 6.2', 'red → yellow', 'Weak base + strong acid (e.g., NH₃/HCl, eq. pH ≈ 5.3)'],
              ['Bromothymol blue', '6.0 – 7.6', 'yellow → blue', 'Strong acid + strong base (ideal: changes at 7)'],
              ['Phenol red', '6.8 – 8.4', 'yellow → red', 'Strong/strong'],
              ['Phenolphthalein', '8.2 – 10.0', 'colourless → pink', 'Weak acid + strong base (eq. pH ≈ 8–9); also the conventional choice for strong/strong'],
              ['Thymolphthalein', '9.4 – 10.6', 'colourless → blue', 'Weak acid + strong base with a high equivalence pH'],
              ['Litmus', '≈ 5 – 8 (broad, gradual)', 'red → blue', 'Not used for titrations — the change is not sharp']
            ]}
          />
          <Figure caption="Weak acid (pKa 4.74) + strong base. An indicator that changes in the buffer region (like methyl red, 4.4–6.2) would change long before the equivalence point; phenolphthalein (8.2–10) changes right on the vertical jump.">
            <TitrationCurve pKa={4.74} veq={25} maxWidth={460} />
          </Figure>
          <Callout kind="info" title="Why phenolphthalein for strong acid–strong base (Exam 3 Q13)">
            The vertical section of a 0.1 M strong/strong titration runs from about pH 3–4 up to 10–11, so any indicator that changes inside that
            window gives the end point within a drop of the equivalence point (slide 66: bromophenol blue, bromothymol blue and phenolphthalein all
            change at ≈ 20.0 mL). Phenolphthalein is the standard textbook choice; bromothymol blue would be ideal but was not offered. Methyl violet
            (≈ 0–1.6) changes at about 12 mL — far too early. Litmus is too gradual.
          </Callout>
          <Callout kind="warn" title="Trap: indicator pKa ≠ analyte pKa">
            The analyte’s pKa is the pH at the <em>half-equivalence</em> point, in the middle of the buffer region. An indicator with that pKa would
            change halfway through the titration. Match the indicator to the <em>equivalence-point</em> pH instead.
          </Callout>
          <ExamTip>
            Exam 3 Q13 asked which indicator is most appropriate for a strong acid–strong base titration (phenolphthalein). Quiz 3 Q13 asked what the
            end point is (where acid and base amounts are equal, as shown by a colour change). The concept review: “select an indicator with a pKa
            close to the equivalence point.” Expect a final question that gives an equivalence pH and a list of indicator ranges.
          </ExamTip>
          <Mnemonic title="Indicator choice" means="The indicator’s colour change (≈ pKa ± 1) must sit on the steep part at the equivalence pH: weak acid + strong base → phenolphthalein; weak base + strong acid → methyl red.">
            Pick the indicator that changes colour right where the curve gets hard and vertical. Phenolphthalein stays colourless and shy until things
            get basic, then flushes pink (8.2–10) — perfect for weak acid + strong base, which climaxes above 7. Weak base + strong acid finishes
            acidic, so you need methyl red.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 8
    {
      id: 'ksp',
      title: '17.4 Solubility equilibria — Ksp and molar solubility',
      subtitle: 'Write Ksp (no solids, coefficients become exponents) and convert s ↔ Ksp',
      images: [
        { src: 'ch17_aqueous/17h_ksp_general_slide077.png', alt: 'Slide: Ksp is the product of the ions’ solubilities; AxBy(s) → xAy+(aq) + yBx-(aq); Ksp = [Ay+]^x[Bx-]^y', caption: 'Lecture slide 77 — the general Ksp expression.' },
        { src: 'ch17_aqueous/17h_pbi2_ksp_slide088.png', alt: 'Slide: solubility of PbI2 is 0.00130 M; Ksp = [Pb2+][I-]^2 = (0.00130)(2 × 0.00130)^2 = 4(0.00130)^3 = 8.79e-9', caption: 'Lecture slide 88 — PbI₂: Ksp = 4s³ = 8.79 × 10⁻⁹.' }
      ],
      content: (
        <>
          <p>
            Gen Chem 1 sorted salts with solubility rules: <strong>soluble</strong> (dissolves to at least 0.1 M), <strong>insoluble</strong> (less than
            0.001 M) or <strong>slightly soluble</strong> (in between) — slide 72. Those rules only say “a little” or “a lot.” Chapter 17 makes it
            quantitative with equilibrium. In a <strong>saturated solution</strong>, undissolved solid is in dynamic equilibrium with its dissolved
            ions (slide 76), and the equilibrium constant for that is the <strong>solubility product constant, Ksp</strong>.
          </p>
          <Eq label="general (slide 77)">AₓBᵧ(s) ⇌ x Aʸ⁺(aq) + y Bˣ⁻(aq)        Ksp = [Aʸ⁺]ˣ [Bˣ⁻]ʸ</Eq>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>The <strong>solid is left out</strong> (solids and pure liquids never appear in K) — concept review 18.4 A.</li>
            <li>Each <strong>coefficient becomes an exponent</strong> on its own ion: Cu(OH)₂ → Ksp = [Cu²⁺][OH⁻]² (Exam 3 Q10); La(OH)₃ → Ksp = [La³⁺][OH⁻]³, never [3OH⁻] (Quiz 3 Q17).</li>
            <li>Ksp is a <strong>unitless</strong> equilibrium constant (slide 93) — if a choice prints “9.3 × 10⁻¹⁰ M” (Quiz 3 Q19), just read the number.</li>
            <li>Rough guide (slide 80): Ksp ≫ 1 soluble; Ksp ≪ 1 insoluble; Ksp ≈ 1 slightly soluble. Real “insoluble” salts have Ksp from 10⁻⁵ down to 10⁻⁵⁰.</li>
          </ul>
          <Table
            headers={['Term (slide 93, Quiz 3 Q9)', 'Units', 'Meaning']}
            rows={[
              ['Solubility', 'g/L (or g/100 mL)', 'Mass that dissolves to make a saturated solution — “the amount of a substance that will dissolve in a given amount of solvent”'],
              ['Molar solubility, s', 'mol/L', 'Moles of the solid that dissolve per liter of saturated solution'],
              ['Ksp', 'unitless', 'Equilibrium constant for solid ⇌ ions in a saturated solution']
            ]}
          />
          <p>
            <strong>Relating s and Ksp in pure water.</strong> If s mol/L of the solid dissolves, each ion’s concentration is its coefficient × s. Plug
            those into Ksp:
          </p>
          <Table
            headers={['Formula type (ions per formula)', 'Example', 'Ion concentrations', 'Ksp in terms of s', 's from Ksp']}
            rows={[
              ['AB (2 ions)', 'AgCl, BaSO₄, PbSO₄, MnCO₃, SrCO₃', 's, s', 'Ksp = s²', 's = √Ksp'],
              ['AB₂ or A₂B (3 ions)', 'PbI₂, MgF₂, Ca(OH)₂, Ag₂CrO₄', 's, 2s', 'Ksp = s(2s)² = 4s³', 's = ∛(Ksp/4)'],
              ['AB₃ or A₃B (4 ions)', 'La(OH)₃, Fe(OH)₃, Ag₃PO₄', 's, 3s', 'Ksp = s(3s)³ = 27s⁴', 's = (Ksp/27)^¼'],
              ['A₃B₂ or A₂B₃ (5 ions)', 'Ca₃(PO₄)₂, Bi₂S₃', '3s, 2s', 'Ksp = (3s)³(2s)² = 108s⁵', 's = (Ksp/108)^⅕']
            ]}
          />
          <Worked
            title="Worked example 1 — solubility → Ksp: PbI₂, s = 0.00130 M (slides 85–88)"
            steps={[
              'PbI₂(s) ⇌ Pb²⁺ + 2 I⁻ → [Pb²⁺] = 0.00130 M, [I⁻] = 2 × 0.00130 = 0.00260 M',
              'Ksp = [Pb²⁺][I⁻]² = (0.00130)(0.00260)² = 4(0.00130)³'
            ]}
            answer="Ksp = 8.79 × 10⁻⁹"
          />
          <Worked
            title="Worked example 2 — g/L → Ksp: Exam 3 Q30 (bonus), MnCO₃ solubility 5.4 × 10⁻⁴ g/L, M = 114.95 g/mol"
            steps={[
              'Convert g/L to mol/L: s = 5.4 × 10⁻⁴ g/L ÷ 114.95 g/mol = 4.70 × 10⁻⁶ M',
              'MnCO₃(s) ⇌ Mn²⁺ + CO₃²⁻ (the handwritten key’s “CO₂²⁻” means carbonate, CO₃²⁻) → Ksp = [Mn²⁺][CO₃²⁻] = s²',
              'Ksp = (4.698 × 10⁻⁶)² = 2.2 × 10⁻¹¹ — the key writes 2.0 × 10⁻¹¹, a small arithmetic slip; choice E (2.0 × 10⁻¹¹) is still the closest, and slide 79’s table lists 2.3 × 10⁻¹¹'
            ]}
            answer="Ksp ≈ 2.2 × 10⁻¹¹ → choice E"
          />
          <Worked
            title="Worked example 3 — Ksp → solubility: MgF₂, Ksp = 5.2 × 10⁻¹¹ (slides 89–92)"
            steps={[
              'MgF₂(s) ⇌ Mg²⁺ + 2 F⁻; ICE: [Mg²⁺] = x, [F⁻] = 2x',
              'Ksp = x(2x)² = 4x³ = 5.2 × 10⁻¹¹ → x = ∛(5.2 × 10⁻¹¹ / 4) = ∛(1.3 × 10⁻¹¹) = 2.4 × 10⁻⁴ mol/L',
              'g/L: 2.4 × 10⁻⁴ mol/L × 62.3 g/mol = 0.015 g/L'
            ]}
            answer="s = 2.4 × 10⁻⁴ M = 0.015 g/L"
          />
          <Worked
            title="Worked example 4 — ion concentration from Ksp: Ca(OH)₂, Ksp = 5.5 × 10⁻⁵ (Quiz 3 Q20 / bank Q15)"
            steps={[
              'Ca(OH)₂(s) ⇌ Ca²⁺ + 2 OH⁻ → Ksp = s(2s)² = 4s³',
              's = ∛(5.5 × 10⁻⁵ / 4) = ∛(1.375 × 10⁻⁵) = 2.4 × 10⁻² M',
              'The question asks for OH⁻, not s: [OH⁻] = 2s'
            ]}
            answer="[OH⁻] = 4.8 × 10⁻² M (2.4 × 10⁻² is the trap)"
          />
          <Callout kind="warn" title="Comparing solubilities — only compare Ksp values directly for the same formula type">
            Quiz 3 Q18’s salts are all 1 : 1, so the biggest Ksp (MgCO₃, 6.82 × 10⁻⁶ → s = 2.6 × 10⁻³ M) is the most soluble. But AgCl
            (Ksp 1.8 × 10⁻¹⁰) vs Ag₂CrO₄ (Ksp 1.1 × 10⁻¹²): AgCl s = √Ksp = 1.3 × 10⁻⁵ M, while Ag₂CrO₄ s = ∛(Ksp/4) = 6.5 × 10⁻⁵ M. The salt with the
            <em> smaller</em> Ksp is <em>more</em> soluble, because the algebra differs. When formula types differ, calculate s.
          </Callout>
          <ExamTip>
            Exam 3 asked for the Cu(OH)₂ Ksp expression (Q10) and the Ksp of MnCO₃ from g/L (Q30). Quiz 3 asked to define solubility (Q9), write the
            La(OH)₃ expression (Q17), pick the most soluble 1 : 1 salt (Q18), find Ksp of SrCO₃ from g/L (Q19: 9.3 × 10⁻¹⁰) and [OH⁻] in saturated
            Ca(OH)₂ (Q20). The bank adds BaCrO₄ from mg/L (Q13) and PbI₂ from g/L (Q14: remember 4s³).
          </ExamTip>
          <Mnemonic title="Ksp expression" means="Leave the solid out; each coefficient becomes an exponent on its own ion.">
            Solids don’t get a vote, and coefficients go UP, not IN: Ksp = [La³⁺][OH⁻]³, never [3OH⁻]. Shoving the 3 inside the bracket is putting it
            in the wrong hole.
          </Mnemonic>
          <Mnemonic title="Ksp algebra" means="AB: s²; AB₂/A₂B: 4s³; AB₃/A₃B: 27s⁴; A₃B₂/A₂B₃: 108s⁵ (pure water).">
            Count the bodies in the bed: 2 ions = s² (vanilla couple), 3 ions = 4s³ (threesome), 4 ions = 27s⁴ (foursome), 5 ions = 108s⁵ (full-on
            orgy). More bodies, bigger number out front.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 9
    {
      id: 'solubility-factors',
      title: '17.4 What changes solubility: common ions, pH, complex ions',
      subtitle: 'Le Chatelier on a dissolving solid — plus sinkholes, tooth decay and kidney stones',
      images: [
        { src: 'ch17_aqueous/17i_common_ion_baso4_slide101.png', alt: 'Slide: solubility of BaSO4 in 0.010 M Ba(NO3)2: Ksp = (0.010 + x)(x) ≈ 0.010x, x = 1.1e-8 M; solubility significantly decreased by a common ion', caption: 'Lecture slide 101 — BaSO₄ in 0.010 M Ba(NO₃)₂: solubility drops to 1.1 × 10⁻⁸ M.' },
        { src: 'ch17_aqueous/17i_basic_anion_solubility_slide102.png', alt: 'Slide: anions that are conjugate bases of weak acids hydrolyze, X- + H2O ⇌ HX + OH-; shifting this right reduces [X-] and increases solubility', caption: 'Lecture slide 102 — basic anions hydrolyze. (The slide says “additional base” shifts this right; it is added ACID that does — see the callout.)' }
      ],
      content: (
        <>
          <p>
            Slide 96 lists the factors that change how much of a slightly soluble salt dissolves: the <strong>common-ion effect</strong>,
            <strong> pH</strong>, the <strong>formation of complex ions</strong> (block 10) and <strong>amphoterism</strong>. All of them are Le Chatelier
            applied to MX(s) ⇌ M⁺(aq) + X⁻(aq): add one of the products and less dissolves; remove one and more dissolves.
          </p>
          <h4 className="font-semibold text-slate-900">1. Common-ion effect on solubility</h4>
          <p>
            Adding an ion “common” to the dissolution equilibrium shifts it toward the solid (slide 97: adding AgNO₃ to saturated silver acetate makes
            more solid precipitate). The concept review: “The solubility of a salt will be reduced by the presence of a common ion.”
          </p>
          <Worked
            title="Worked example 1 — BaSO₄ (Ksp = 1.1 × 10⁻¹⁰) in pure water vs 0.010 M Ba(NO₃)₂ (slides 98–101)"
            steps={[
              'Pure water: Ksp = x² → x = √(1.1 × 10⁻¹⁰) = 1.0 × 10⁻⁵ M',
              'In 0.010 M Ba²⁺: ICE gives [Ba²⁺] = 0.010 + x, [SO₄²⁻] = x',
              'Ksp = (0.010 + x)(x) ≈ (0.010)(x) because x ≪ 0.010',
              'x = 1.1 × 10⁻¹⁰ / 0.010 = 1.1 × 10⁻⁸ M (check: 1.1 × 10⁻⁸ ≪ 0.010 ✔)'
            ]}
            answer="1.0 × 10⁻⁵ M → 1.1 × 10⁻⁸ M: about 1000 times less soluble"
          />
          <Worked
            title="Worked example 2 — question-bank Q16: BaF₂ (Ksp = 1.8 × 10⁻⁷) in 0.033 M KF"
            steps={[
              'BaF₂(s) ⇌ Ba²⁺ + 2 F⁻; [Ba²⁺] = s, [F⁻] = 0.033 + 2s ≈ 0.033 M',
              'Ksp = s(0.033)² → s = 1.8 × 10⁻⁷ / (0.033)² = 1.8 × 10⁻⁷ / 1.089 × 10⁻³',
              'Don’t forget the SQUARE on the common ion (forgetting it gives the 5.5 × 10⁻⁶ distractor)',
              'Compare pure water: s = ∛(1.8 × 10⁻⁷ / 4) = 3.6 × 10⁻³ M — about 20 times more'
            ]}
            answer="s = 1.7 × 10⁻⁴ mol/L"
          />
          <h4 className="font-semibold text-slate-900">2. pH — salts with basic anions dissolve in acid</h4>
          <p>
            If the anion X⁻ is the conjugate base of a <strong>weak</strong> acid (OH⁻, F⁻, CO₃²⁻, PO₄³⁻, S²⁻, C₂O₄²⁻, CH₃CO₂⁻, CrO₄²⁻), added
            H₃O⁺ grabs it: X⁻ + H₃O⁺ → HX + H₂O. That removes X⁻ from the dissolution equilibrium, which shifts right, so <strong>the salt becomes more
            soluble as the solution becomes more acidic</strong>. Mg(OH)₂ dissolves in acid (slide 96) — that is how milk of magnesia neutralizes
            stomach acid.
          </p>
          <Eq>MX(s) ⇌ M⁺(aq) + X⁻(aq)      then      X⁻(aq) + H₃O⁺(aq) → HX(aq) + H₂O(l)   ⇒   more MX dissolves</Eq>
          <Callout kind="danger" title="Slide-error alert (slide 102)">
            Slide 102 writes the hydrolysis X⁻ + H₂O ⇌ HX + OH⁻ and then says “addition of additional <em>base</em> can shift equilibrium to the right.”
            Adding base (OH⁻) adds a product of that hydrolysis and shifts it to the <em>left</em>. It is adding <strong>acid</strong> (which removes
            OH⁻ and protonates X⁻) that shifts it right, lowers [X⁻] and increases the solubility (slides 103–106).
          </Callout>
          <Callout kind="info" title="Salts whose solubility does NOT depend on pH">
            Anions of strong acids — Cl⁻, Br⁻, I⁻, NO₃⁻ (and SO₄²⁻ only slightly) — are too weak as bases to be protonated, so AgCl, AgBr, PbI₂ and
            BaSO₄ do not dissolve noticeably faster in acid.
          </Callout>
          <p>
            <strong>Amphoteric</strong> hydroxides and oxides (Al(OH)₃, Zn(OH)₂) are insoluble in water but dissolve in <em>both</em> strong acid
            (forming Al³⁺) and strong base (forming the complex ion [Al(OH)₄]⁻) — slide 96.
          </p>
          <Table
            headers={['Real-world case (slides 3, 124, 125)', 'Equilibrium', 'Chemistry']}
            rows={[
              ['Sinkholes', 'CaCO₃(s) ⇌ Ca²⁺ + CO₃²⁻ (Ksp ≈ 4.5 × 10⁻⁹ on slide 124; 3.4 × 10⁻⁹ in the slide 79 table)', 'Rain is acidic: CO₃²⁻ + H⁺ → HCO₃⁻ removes carbonate, the equilibrium shifts right and limestone dissolves into caves'],
              ['Tooth decay', 'Ca₁₀(PO₄)₆(OH)₂(s) + 8 H⁺ ⇌ 10 Ca²⁺ + 6 HPO₄²⁻ + H₂O', 'Acid from bacteria protonates the basic OH⁻ and PO₄³⁻ of hydroxyapatite enamel'],
              ['Fluoridation', 'Hydroxyapatite + F⁻ → fluorapatite Ca₁₀(PO₄)₆F₂', 'F⁻ is a much weaker base than OH⁻, so fluorapatite resists acid (≈ 1 ppm F⁻ in water; most toothpastes)'],
              ['Kidney stones', 'Ca²⁺ + H₂C₂O₄ + 2 H₂O → CaC₂O₄(s) + 2 H₃O⁺', 'Oxalic acid (rhubarb leaves; vitamin C and ethylene glycol are metabolized to it) precipitates calcium oxalate']
            ]}
          />
          <ExamTip>
            Question-bank Q16 (BaF₂ in 0.033 M KF) is the common-ion solubility calculation. The concept review states that common ions reduce
            solubility (Le Chatelier). The pH effect and the real-world examples (sinkholes, teeth) are natural short-answer or essay prompts on a
            cumulative final.
          </ExamTip>
          <Mnemonic title="pH and solubility" means="Salts of basic anions (CO₃²⁻, F⁻, OH⁻, PO₄³⁻, S²⁻, C₂O₄²⁻) get MORE soluble in acid; salts of Cl⁻/Br⁻/I⁻/NO₃⁻ don’t care.">
            Basic anions are thirsty for protons: pour acid on CaCO₃, Mg(OH)₂ or CaF₂ and the salt goes down like a frat bro on a keg stand. Cl⁻, Br⁻,
            I⁻ and NO₃⁻ are conjugates of strong acids and couldn’t give less of a f*ck about pH.
          </Mnemonic>
        </>
      )
    },
    // ------------------------------------------------------------------ 10
    {
      id: 'precipitation-complex',
      title: '17.5–17.7 Will it precipitate? Q vs Ksp, selective precipitation and complex ions',
      subtitle: 'Compare the ion product Q with Ksp; Knet = Ksp × Kf',
      images: [
        { src: 'ch17_aqueous/17j_q_vs_ksp_slide107.png', alt: 'Slide: relating Q to Ksp — Q = Ksp saturated; Q < Ksp not saturated; Q > Ksp oversaturated, precipitation will occur', caption: 'Lecture slide 107 — the three Q vs Ksp cases.' },
        { src: 'ch17_aqueous/17j_complex_ion_knet_slide118.png', alt: 'Slide: AgCl(s) + 2NH3 ⇌ [Ag(NH3)2]+ + Cl-; Knet = Kf × Ksp = (1.6e7)(1.8e-10) = 2.9e-3', caption: 'Lecture slide 118 — dissolving AgCl in ammonia: Knet = Kf × Ksp = 2.9 × 10⁻³.' }
      ],
      content: (
        <>
          <p>
            The <strong>reaction quotient Q</strong> (here also called the ion product) has exactly the same form as Ksp, but uses the concentrations
            that are present <em>right now</em>, at any moment — not necessarily at equilibrium. Ksp is the value at equilibrium, in a saturated
            solution (Exam 3 Q9). Comparing them tells you what will happen:
          </p>
          <Figure caption="Q vs Ksp: which side of the line are you on?">
            <QvsKspLine />
          </Figure>
          <Table
            headers={['Comparison', 'Solution is…', 'What happens']}
            rows={[
              ['Q < Ksp', 'unsaturated', 'No precipitate; more solid could dissolve'],
              ['Q = Ksp', 'saturated', 'At equilibrium; nothing changes'],
              ['Q > Ksp', 'supersaturated (“oversaturated”)', 'Precipitation occurs until Q drops to Ksp (Quiz 3 Q3)']
            ]}
          />
          <Worked
            title="Worked example 1 — will Mg(OH)₂ precipitate? (slides 108–112; Ksp = 5.6 × 10⁻¹²)"
            given="[Mg²⁺] = 1.5 × 10⁻⁶ M; NaOH added to make [OH⁻] = 1.0 × 10⁻⁴ M"
            steps={[
              'Q = [Mg²⁺][OH⁻]² = (1.5 × 10⁻⁶)(1.0 × 10⁻⁴)² = 1.5 × 10⁻¹⁴',
              'Q (1.5 × 10⁻¹⁴) < Ksp (5.6 × 10⁻¹²) → no precipitate',
              'To START precipitation set Q = Ksp: [OH⁻] = √(Ksp / [Mg²⁺]) = √(5.6 × 10⁻¹² / 1.5 × 10⁻⁶) = 1.9 × 10⁻³ M'
            ]}
            answer="No precipitate now; precipitation begins once [OH⁻] exceeds 1.9 × 10⁻³ M"
          />
          <Worked
            title="Worked example 2 — mixing two solutions: dilute first, then Q"
            given="50.0 mL of 2.0 × 10⁻⁴ M AgNO₃ + 50.0 mL of 2.0 × 10⁻⁴ M NaCl; Ksp(AgCl) = 1.8 × 10⁻¹⁰"
            steps={[
              'Total volume doubles to 100.0 mL, so each concentration halves: [Ag⁺] = [Cl⁻] = 1.0 × 10⁻⁴ M',
              'Q = (1.0 × 10⁻⁴)(1.0 × 10⁻⁴) = 1.0 × 10⁻⁸',
              'Q > Ksp (1.0 × 10⁻⁸ > 1.8 × 10⁻¹⁰)'
            ]}
            answer="AgCl precipitates"
          />
          <p>
            <strong>Concentration needed to begin precipitation</strong> — set Q = Ksp and solve for the unknown ion. Square (or cube) the ion if its
            coefficient is 2 (or 3).
          </p>
          <Table
            headers={['Problem', 'Setup', 'Answer']}
            rows={[
              ['Exam 3 Q11 / bank Q18: [SO₄²⁻] to start PbSO₄ (Ksp 2.5 × 10⁻⁸) with 5.5 × 10⁻³ M Pb²⁺', '[SO₄²⁻] = Ksp / [Pb²⁺] = 2.5 × 10⁻⁸ / 5.5 × 10⁻³', '4.5 × 10⁻⁶ M'],
              ['Slide 95: max [Cl⁻] with 0.010 M Hg₂²⁺ without Hg₂Cl₂ (Ksp 1.4 × 10⁻¹⁸)', 'Hg₂Cl₂ ⇌ Hg₂²⁺ + 2 Cl⁻ (Hg₂²⁺ is ONE ion); [Cl⁻] = √(1.4 × 10⁻¹⁸ / 0.010)', '1.2 × 10⁻⁸ M'],
              ['Bank Q19: g KCl to start PbCl₂ (Ksp 1.7 × 10⁻⁵) in 1.0 L of 0.0180 M Pb²⁺', '[Cl⁻] = √(1.7 × 10⁻⁵ / 0.0180) = 0.0307 M → × 1.0 L × 74.55 g/mol', '2.3 g'],
              ['Bank Q17: pH at which 0.200 M Ni²⁺ starts to form Ni(OH)₂ (Ksp 5.5 × 10⁻¹⁶)', '[OH⁻] = √(5.5 × 10⁻¹⁶ / 0.200) = 5.2 × 10⁻⁸ M → pOH 7.28 → pH = 14 − 7.28', 'pH 6.72']
            ]}
          />
          <h4 className="font-semibold text-slate-900">Selective (fractional) precipitation</h4>
          <p>
            When two metal ions share a precipitating partner, the one that needs the <em>smaller</em> concentration of that partner precipitates first —
            which lets you separate them (slide 123: separating Cu²⁺, Ag⁺ and Pb²⁺ using AgCl 1.8 × 10⁻¹⁰, PbCl₂ 1.7 × 10⁻⁵ and PbCrO₄ 1.8 × 10⁻¹⁴).
            Adding chloride precipitates the chlorides while Cu²⁺ stays in solution; PbCl₂ is far more soluble than AgCl, and Pb²⁺ is then confirmed as
            yellow PbCrO₄.
          </p>
          <Worked
            title="Worked example 3 — 0.010 M Ag⁺ and 0.010 M Pb²⁺; add Cl⁻ slowly"
            steps={[
              'AgCl starts when [Cl⁻] = Ksp / [Ag⁺] = 1.8 × 10⁻¹⁰ / 0.010 = 1.8 × 10⁻⁸ M',
              'PbCl₂ starts when [Cl⁻] = √(Ksp / [Pb²⁺]) = √(1.7 × 10⁻⁵ / 0.010) = 4.1 × 10⁻² M',
              'AgCl needs a far smaller [Cl⁻], so it precipitates first',
              'When PbCl₂ is just about to start, [Ag⁺] left = 1.8 × 10⁻¹⁰ / 4.1 × 10⁻² = 4.4 × 10⁻⁹ M — over 99.99 % of the silver is already out'
            ]}
            answer="AgCl first (at 1.8 × 10⁻⁸ M Cl⁻); clean separation"
          />
          <h4 className="font-semibold text-slate-900">Complex ions and dissolving precipitates</h4>
          <p>
            Metal ions in water exist as <strong>complex ions</strong>: a metal ion bonded to <strong>ligands</strong>, molecules or ions that are
            <strong> Lewis bases</strong> donating an electron pair to form <strong>coordinate covalent bonds</strong> (slide 113), e.g.,
            [Ni(H₂O)₆]²⁺ and [Cu(NH₃)₄]²⁺ (slide 113 drops the subscript 4). The equilibrium constant for building the complex is the
            <strong> formation constant, Kf</strong>, and it is usually huge (very product-favored); its inverse is the dissociation constant, K_D = 1/Kf.
          </p>
          <Eq label="slide 115">Cu²⁺(aq) + 4 NH₃(aq) ⇌ [Cu(NH₃)₄]²⁺(aq)      Kf = 2.1 × 10¹³</Eq>
          <p>
            A ligand can dissolve an “insoluble” salt: NH₃ grabs Ag⁺ out of solution as [Ag(NH₃)₂]⁺, which lowers [Ag⁺], so more AgCl dissolves
            (Le Chatelier). Adding the two equations multiplies their constants (concept review 18.7):
          </p>
          <Eq>AgCl(s) ⇌ Ag⁺ + Cl⁻   (Ksp = 1.8 × 10⁻¹⁰)   +   Ag⁺ + 2 NH₃ ⇌ [Ag(NH₃)₂]⁺   (Kf = 1.6 × 10⁷)</Eq>
          <Eq label="net">AgCl(s) + 2 NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻      Knet = Ksp × Kf = 2.9 × 10⁻³ = [Ag(NH₃)₂⁺][Cl⁻] / [NH₃]²</Eq>
          <Worked
            title="Worked example 4 — solubility of AgCl in 0.010 M NH₃ (slides 119–122, done correctly)"
            steps={[
              'ICE: [NH₃] = 0.010 − 2x, [Ag(NH₃)₂⁺] = x, [Cl⁻] = x',
              'Knet = x² / (0.010 − 2x)² = 2.9 × 10⁻³ — note the denominator is SQUARED because NH₃ has coefficient 2',
              'Take the square root of both sides: x / (0.010 − 2x) = √(2.9 × 10⁻³) = 0.0539',
              'x = 0.0539(0.010 − 2x) = 5.39 × 10⁻⁴ − 0.108x → 1.108x = 5.39 × 10⁻⁴ → x = 4.9 × 10⁻⁴ M',
              'g/L: 4.9 × 10⁻⁴ mol/L × 143.32 g/mol = 0.070 g/L',
              'Pure water: s = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ M = 0.0019 g/L, so 0.010 M NH₃ makes AgCl about 36 times more soluble'
            ]}
            answer="≈ 4.9 × 10⁻⁴ M ≈ 0.070 g/L"
          />
          <Callout kind="danger" title="Slide-error alert (slides 121–122)">
            The slides write Knet = x²/(0.010 − 2x) — the [NH₃] term is missing its square — and solve to x = 0.0032 M. Then 0.0032 mol × 143.32 g/mol
            is 0.46 g, not the 0.046 g printed. With the correct squared denominator the answer is 4.9 × 10⁻⁴ M = 0.070 g/L. The big idea survives either
            way: a ligand makes AgCl far more soluble than the 0.0019 g/L it has in pure water.
          </Callout>
          <ExamTip>
            Exam 3 Q9 asked the difference between Q and Ksp (Ksp is at equilibrium; Q is under any conditions) and Q11 the [SO₄²⁻] needed to start
            precipitating PbSO₄. Quiz 3 Q3 asked which relation means supersaturated (Q &gt; Ksp). The bank adds the pH for Ni(OH)₂ (Q17), PbSO₄ (Q18)
            and grams of KCl for PbCl₂ (Q19). The concept review ends with Kf and “combining Kf and Ksp gives a net solubility constant.”
          </ExamTip>
          <Mnemonic title="Q vs Ksp" means="Q > Ksp → precipitate; Q < Ksp → unsaturated, keeps dissolving; Q = Ksp → saturated equilibrium.">
            Q is how much you’ve got loaded; Ksp is how much the solution can hold. Q &gt; Ksp: overloaded — it blows and the precipitate comes out.
            Q &lt; Ksp: still thirsty, keeps dissolving. Q = Ksp: saturated, satisfied, rolls over and goes to sleep.
          </Mnemonic>
          <Mnemonic title="Complex ions dissolve precipitates" means="A ligand (NH₃) ties up the metal ion as a complex (large Kf), pulling the Ksp equilibrium right: Knet = Ksp × Kf.">
            NH₃ is the clingy side-piece: it grabs Ag⁺ (Kf ≈ 10⁷), drags it out of the AgCl bed, and the solid has to keep dissolving to replace it.
            Knet = Ksp × Kf.
          </Mnemonic>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Common ion', def: 'An ion supplied by an added salt that is already part of an equilibrium (e.g., NH₄⁺ added to NH₃; Ba²⁺ added to BaSO₄).' },
      { term: 'Common-ion effect', def: 'Adding a common ion shifts the equilibrium toward reactants: less ionization of a weak acid/base, lower solubility of a salt.', tag: 'core', tagColor: 'sky' },
      { term: 'Buffer', def: 'Solution that resists pH change when small amounts of strong acid or base are added; a weak acid + its conjugate base (or weak base + conjugate acid) in significant amounts.', tag: 'core', tagColor: 'sky' },
      { term: 'Conjugate acid–base pair', def: 'Two species differing by one H⁺ (CH₃CO₂H/CH₃CO₂⁻, NH₄⁺/NH₃, H₂CO₃/HCO₃⁻, H₂PO₄⁻/HPO₄²⁻).' },
      { term: 'Henderson–Hasselbalch equation', def: 'pH = pKa + log([conjugate base]/[acid]); buffer pH depends on pKa and the base/acid ratio.', tag: 'equation', tagColor: 'violet' },
      { term: 'Buffer capacity', def: 'Amount of acid or base a buffer can absorb before losing its effectiveness; set by the absolute amounts of HA and A⁻; greatest when [HA] = [A⁻].' },
      { term: 'Buffer range', def: 'pKa ± 1 (base/acid ratio 0.1 to 10); choose the pair whose pKa is closest to the target pH.' },
      { term: 'Titrant / analyte', def: 'Titrant: known-concentration solution in the buret. Analyte: the solution being analyzed, in the flask.' },
      { term: 'Titration curve', def: 'Plot of pH (y) vs volume of titrant added (x).' },
      { term: 'Equivalence point', def: 'Point where one reactant has been exactly consumed by the other (mol acid = mol base for 1 : 1). pH 7 (strong/strong), > 7 (weak acid/strong base), < 7 (weak base/strong acid).', tag: 'core', tagColor: 'sky' },
      { term: 'End point', def: 'Where the indicator changes colour; should coincide with the equivalence point.' },
      { term: 'Half-equivalence (halfway) point', def: 'Half the equivalence volume added; [HA] = [A⁻], so pH = pKa.' },
      { term: 'Acid–base indicator', def: 'Weak acid HInd whose acid and base forms have different colours; changes over ≈ pKa(HInd) ± 1.' },
      { term: 'Polyprotic titration', def: 'A weak acid HₙA shows n equivalence points (oxalic acid H₂C₂O₄: two).' },
      { term: 'Hydrolysis', def: 'Reaction of a conjugate base (A⁻ + H₂O ⇌ HA + OH⁻) or conjugate acid (BH⁺ + H₂O ⇌ B + H₃O⁺) with water; sets the equivalence-point pH.' },
      { term: 'Solubility', def: 'Mass of solute that dissolves to form a saturated solution, g/L.' },
      { term: 'Molar solubility (s)', def: 'Moles of solute that dissolve per liter of saturated solution, mol/L.' },
      { term: 'Solubility product constant (Ksp)', def: 'Unitless equilibrium constant for solid ⇌ ions in a saturated solution; product of ion concentrations raised to their coefficients; solid omitted.', tag: 'core', tagColor: 'sky' },
      { term: 'Saturated / unsaturated / supersaturated', def: 'Q = Ksp / Q < Ksp / Q > Ksp (precipitation expected).' },
      { term: 'Reaction quotient Q (ion product)', def: 'Same form as Ksp but with the concentrations present at any moment.' },
      { term: 'Selective precipitation', def: 'Separating ions by adding a reagent that precipitates the least soluble salt first.' },
      { term: 'Complex ion / ligand', def: 'Metal ion bonded to Lewis-base ligands by coordinate covalent bonds, e.g., [Ag(NH₃)₂]⁺, [Cu(NH₃)₄]²⁺.' },
      { term: 'Formation constant (Kf)', def: 'Equilibrium constant for forming a complex ion (usually very large); K_D = 1/Kf.' },
      { term: 'Amphoteric hydroxide', def: 'Insoluble in water but soluble in both strong acid and strong base (Al(OH)₃ → Al³⁺ or [Al(OH)₄]⁻).' },
      { term: 'Alkalosis / acidosis', def: 'Blood pH above 7.45 / below 7.35; hyperventilation (CO₂ loss) causes respiratory alkalosis.' }
    ],
    laws: [
      { name: 'Henderson–Hasselbalch (master equation sheet)', desc: 'pH = pKa + log( [A⁻ (base)] / [HA (acid)] ). Mole ratio may replace concentration ratio.' },
      { name: 'Buffer [H₃O⁺] (concept review)', desc: '[H₃O⁺] = ( [acid] / [conjugate base] ) × Ka' },
      { name: 'Basic buffer', desc: '[OH⁻] = ( [base] / [conjugate acid] ) × Kb, or pH = pKa(BH⁺) + log([B]/[BH⁺]) with pKa(BH⁺) = 14 − pKb' },
      { name: 'Water and conjugate pairs (Ch 16 sheet)', desc: 'Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴; Kw = Ka × Kb; pH + pOH = 14; pKa = −log Ka; pKb = −log Kb' },
      { name: 'Reverse reaction', desc: 'K(reverse) = 1/K: HA + OH⁻ → A⁻ + H₂O has K = 1/Kb; A⁻ + H₃O⁺ → HA + H₂O has K = 1/Ka (both huge).' },
      { name: 'Weak acid or base alone', desc: '[H₃O⁺] ≈ √(Ka·C) or [OH⁻] ≈ √(Kb·C) when x ≪ C' },
      { name: 'Equivalence (1 : 1)', desc: 'mol acid = mol base → M_a V_a = M_b V_b' },
      { name: 'Half-equivalence', desc: '[HA] = [A⁻] → pH = pKa' },
      { name: 'Solubility product', desc: 'AₓBᵧ(s) ⇌ xAʸ⁺ + yBˣ⁻: Ksp = [Aʸ⁺]ˣ[Bˣ⁻]ʸ (solid omitted, unitless)' },
      { name: 'Ksp ↔ molar solubility (pure water)', desc: 'AB: s²; AB₂/A₂B: 4s³; AB₃/A₃B: 27s⁴; A₃B₂/A₂B₃: 108s⁵' },
      { name: 'Q vs Ksp', desc: 'Q < Ksp unsaturated; Q = Ksp saturated; Q > Ksp precipitate forms' },
      { name: 'Common ion in solubility', desc: 'e.g., MX₂ in c M of X⁻: Ksp ≈ s·c² → s = Ksp / c² (valid when s ≪ c)' },
      { name: 'Net constant for dissolving by complexation', desc: 'Knet = Ksp × Kf (e.g., AgCl + 2 NH₃: 1.8 × 10⁻¹⁰ × 1.6 × 10⁷ = 2.9 × 10⁻³)' }
    ],
    methods: [
      { name: 'Buffer pH', expand: 'identify pair → pKa → ratio → HH', desc: '1) Identify the weak acid and its conjugate base (ignore spectator Na⁺/K⁺). 2) Convert grams to moles if needed. 3) pKa = −log Ka (for NH₃/NH₄⁺ use 14 − pKb). 4) pH = pKa + log(base/acid) using moles or molarities.' },
      { name: 'Buffer + strong acid or base', expand: 'moles → react → new ratio → HH', desc: '1) mol H₃O⁺ or OH⁻ added. 2) H₃O⁺ converts A⁻ → HA; OH⁻ converts HA → A⁻ (subtract/add those moles). 3) Plug the new moles into HH. 4) If the added amount exceeds the buffer component, the leftover strong acid/base sets the pH.' },
      { name: 'Prepare a buffer of a given pH', expand: 'pKa within ±1 → ratio = 10^(pH − pKa) → moles → grams/mL', desc: '1) Choose the pair with pKa closest to the target pH. 2) base/acid = 10^(pH − pKa) (or acid/base = [H₃O⁺]/Ka). 3) Choose amounts in that ratio. 4) Convert to grams (× molar mass) or volume of stock (÷ M).' },
      { name: 'Strong acid–strong base titration point', expand: 'moles → excess → ÷ total V', desc: 'Before equivalence: excess H₃O⁺ ÷ total volume. At equivalence: pH 7. After: excess OH⁻ ÷ total volume → pOH → pH. Always use V_acid + V_base.' },
      { name: 'Weak acid–strong base titration point', expand: 'which region am I in?', desc: '0 mL: √(Ka·C). Before eq: stoichiometry then HH. Half-eq: pH = pKa. Equivalence: [A⁻] = mol/total V, Kb = Kw/Ka, [OH⁻] = √(Kb·[A⁻]), pH = 14 − pOH (> 7). After: excess OH⁻.' },
      { name: 'Weak base–strong acid titration point', expand: 'mirror image', desc: '0 mL: √(Kb·C) → pOH. Buffer region: pH = pKa(BH⁺) + log(mol B / mol BH⁺). Half-eq: pH = 14 − pKb. Equivalence: [BH⁺] = mol/total V, Ka = Kw/Kb, [H₃O⁺] = √(Ka·[BH⁺]) (< 7). After: excess H₃O⁺.' },
      { name: 'Choose an indicator', expand: 'equivalence pH → range that brackets it', desc: 'Find the equivalence-point pH (7, > 7 or < 7), then pick the indicator whose colour-change range (≈ pKa ± 1) contains it: WA/SB → phenolphthalein; WB/SA → methyl red; SA/SB → bromothymol blue or phenolphthalein.' },
      { name: 'Ksp from solubility', expand: 'g/L → mol/L → ion concentrations → Ksp', desc: '1) s = (g/L) ÷ molar mass (mg → g first). 2) Each ion = coefficient × s. 3) Multiply with exponents (s², 4s³, 27s⁴…).' },
      { name: 'Molar solubility from Ksp', expand: 'ICE with x, solve', desc: 'Pure water: use s², 4s³, 27s⁴, 108s⁵ and take the root. With a common ion of concentration c: put c in for that ion, assume x ≪ c, solve the linear equation, check the assumption. Asked for an ion? multiply s by its coefficient.' },
      { name: 'Precipitation / onset of precipitation', expand: 'dilute → Q → compare; or set Q = Ksp', desc: 'Will it precipitate? Find concentrations after mixing (dilution!), compute Q, compare with Ksp. Ion needed to start? Set Q = Ksp and solve (square root if the ion is squared). pH to start a hydroxide? [OH⁻] → pOH → pH = 14 − pOH.' }
    ],
    mnemonics: [
      { name: 'Common-ion effect', mnemonic: 'The common ion is a cockblock: show up with an ion that’s already in the bed and the equilibrium pulls out — it backs off to the LEFT, less ionizing, less dissolving.', means: 'Adding an ion already in an equilibrium shifts it toward reactants (Le Chatelier).' },
      { name: 'What a buffer is', mnemonic: 'A buffer is a monogamous couple: a WEAK acid and its OWN conjugate base in serious amounts. Strong acids are one-pump chumps; HF with acetate is cheating — not a buffer.', means: 'Buffer = weak acid + its conjugate base (or weak base + conjugate acid), significant amounts, not reacting with each other.' },
      { name: 'How a buffer works', mnemonic: 'A buffer swallows: the acid half gulps any OH⁻ you shoot in, the base half gulps any H₃O⁺ — it only gags past its capacity.', means: 'HA + OH⁻ → A⁻ + H₂O; A⁻ + H₃O⁺ → HA + H₂O.' },
      { name: 'Henderson–Hasselbalch ratio direction', mnemonic: 'Base rides on TOP, acid takes it from the BOTTOM: pH = pKa + log(base/acid). Flip it and you finish in the wrong place.', means: 'Conjugate base in the numerator; more base → higher pH; ratio ×10 → pH +1.' },
      { name: 'Choosing a buffer', mnemonic: 'Date within one of your level: pick the acid whose pKa is within ±1 of the pH you want, or you get a limp, useless buffer.', means: 'Buffer range ≈ pKa ± 1; choose pKa closest to the target pH.' },
      { name: 'Buffer capacity', mnemonic: 'The ratio picks the position; the concentration sets the stamina. A 1 M buffer goes all night; a 0.001 M buffer blows its load after two drops of HCl.', means: 'pH depends on the ratio; capacity depends on the absolute amounts.' },
      { name: 'Half-equivalence', mnemonic: 'Halfway to the climax everything is perfectly even — half converted, half not — so log 1 = 0 and pH = pKa.', means: 'At half the equivalence volume, pH = pKa.' },
      { name: 'Equivalence-point pH by titration type', mnemonic: 'The weak one leaves the wet spot: weak acid leaves a BASIC stain (> 7), weak base leaves an ACIDIC stain (< 7); strong + strong cleans up — pH 7.', means: 'WA/SB eq. pH > 7; WB/SA eq. pH < 7; SA/SB eq. pH = 7.' },
      { name: 'Indicator choice', mnemonic: 'Pick the indicator that changes right where the curve gets hard and vertical: phenolphthalein stays shy and colourless, then flushes pink when things get basic.', means: 'Indicator range must contain the equivalence pH: WA/SB → phenolphthalein, WB/SA → methyl red.' },
      { name: 'Ksp expression', mnemonic: 'Solids don’t get a vote, and coefficients go UP, not IN — [OH⁻]³, never [3OH⁻]. Shoving the 3 inside the bracket is putting it in the wrong hole.', means: 'Omit the solid; coefficients become exponents.' },
      { name: 'Ksp algebra', mnemonic: 'Count the bodies in the bed: couple = s², threesome = 4s³, foursome = 27s⁴, five-way orgy = 108s⁵.', means: 'Ksp = s² (AB), 4s³ (AB₂), 27s⁴ (AB₃), 108s⁵ (A₃B₂).' },
      { name: 'Q vs Ksp', mnemonic: 'Q > Ksp: overloaded — it blows and the precipitate comes out. Q < Ksp: still thirsty, keeps dissolving. Q = Ksp: satisfied, rolls over and sleeps.', means: 'Q > Ksp precipitate; Q < Ksp unsaturated; Q = Ksp saturated.' },
      { name: 'pH and solubility', mnemonic: 'Basic anions are thirsty for protons — pour acid on CaCO₃ and it goes down like a frat bro on a keg stand; Cl⁻, Br⁻, I⁻ couldn’t give less of a f*ck.', means: 'Salts of weak-acid anions dissolve more in acid; halide salts are pH-independent.' },
      { name: 'Complex ions', mnemonic: 'NH₃ is the clingy side-piece: it grabs Ag⁺, drags it out of the AgCl bed, and the solid keeps dissolving to replace it.', means: 'Complex formation removes free metal ion; Knet = Ksp × Kf.' }
    ],
    diagrams: [
      { title: 'The four titration curves', visual: <FourCurves />, caption: 'Starting pH, buffer region (weak partner only) and equivalence pH tell you the titration type at a glance (Quiz 3 Q12, Q16).' },
      { title: 'Weak acid + strong base landmarks', visual: <TitrationCurve pKa={4.74} veq={25} maxWidth={420} />, caption: 'Read pKa at half the equivalence volume; the equivalence point is above 7.' },
      { title: 'Why buffers matter', visual: <BufferBars maxWidth={420} />, caption: 'The same dose of strong acid or base moves water’s pH by several units but a buffer’s by about 0.1.' },
      { title: 'Q vs Ksp', visual: <QvsKspLine />, caption: 'Compute Q from the concentrations present (after mixing!) and compare with Ksp.' }
    ]
  },
  questions: [
    // ===================== Exam 3 (2025), Chapter 17 items =====================
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q1',
      q: 'A buffer solution is typically composed of:',
      choices: ['A strong acid and its conjugate base', 'A weak base and its conjugate acid', 'A strong base and its conjugate acid', 'A strong acid and a strong base'],
      correct: 1,
      difficulty: 'E',
      explanation: 'A buffer is a weak acid + its conjugate base OR a weak base + its conjugate acid; only the second pairing is offered.\nA and C: a strong acid/base ionizes completely, so its “conjugate” (e.g., Cl⁻) is too weak to react with added acid or base — nothing is buffered.\nD: a strong acid and strong base simply neutralize each other to salt water.'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q2',
      q: 'Define buffer capacity.',
      choices: [
        'Buffer capacity is the amount of acid or base that can be added to a buffer without destroying its effectiveness',
        'Buffer capacity is the amount of acid that can be added until all of the base is used up',
        'Buffer capacity is the amount of base that can be added until all of the acid is used up',
        'Buffer capacity is the amount of acid that can be added until all of the acid is used up',
        'Buffer capacity is the amount of base that can be added until all of the base is used up'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Capacity covers BOTH directions — how much acid or base the buffer can absorb before it stops resisting pH change. B and C each describe only one direction (and the exact point of total destruction, not the useful limit). D and E are chemically backwards: added acid uses up the base half, and added base uses up the acid half.'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q3',
      q: 'Which of the following solutions is a good buffer system?',
      choices: [
        'a solution that is 0.10 M HC₂H₃O₂ and 0.10 M LiC₂H₃O₂',
        'a solution that is 0.10 M HF and 0.10 M LiC₂H₃O₂',
        'a solution that is 0.10 M HCl and 0.10 M NH₄⁺',
        'a solution that is 0.10 M NaOH and 0.10 M KOH',
        'None of these is a buffer system'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'A: acetic acid with acetate (Li⁺ is a spectator) — a weak acid and its own conjugate base in equal, significant amounts. ✔\nB: HF and acetate are not a conjugate pair; they react with each other (HF + C₂H₃O₂⁻ → F⁻ + HC₂H₃O₂), violating the “must not react with each other” requirement.\nC: HCl is a strong acid and NH₄⁺ is another acid — there is no base to consume added H₃O⁺.\nD: two strong bases.\nE is wrong because A works.'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q4',
      q: 'In the context of buffer solutions, which of the following statements is correct?',
      choices: [
        'The pH of a buffer solution is equal to the pKa when the concentrations of the weak acid and conjugate base are very different',
        'A buffer solution is only effective when the concentrations of the weak acid and conjugate base are very different',
        'A buffer solution is only effective when the concentrations of the strong acid and strong base are equal',
        'The pH of a buffer solution is equal to the pKa when the concentrations of the weak acid and conjugate base are equal'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'pH = pKa + log([A⁻]/[HA]). When [A⁻] = [HA], log(1) = 0, so pH = pKa. ✔\nA: very different concentrations make log(ratio) large, so pH is far from pKa.\nB: a buffer is MOST effective when the concentrations are equal (ratio between 0.1 and 10 is the useful range).\nC: buffers use a weak acid and its conjugate base, not a strong acid and strong base.'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q5',
      q: 'When titrating ammonia with a hydrochloric acid at 25°C, the',
      choices: [
        'pH will be 7 at the equivalence point and there will be buffering zone',
        'pH will be greater than 7 at the equivalence point',
        'titration will require more moles of the base than acid to reach the equivalence point',
        'titration will require more moles of acid than base to reach the equivalence point',
        'pH will be less than 7 at the equivalence point'
      ],
      correct: 4,
      difficulty: 'M',
      explanation: 'NH₃ + H₃O⁺ → NH₄⁺ + H₂O. At the equivalence point the flask holds only NH₄⁺ (a weak acid, Ka = Kw/Kb = 5.6 × 10⁻¹⁰), which makes H₃O⁺ — pH < 7 (about 5 for typical concentrations). ✔\nA: there IS a buffer zone (NH₃/NH₄⁺), but the equivalence pH is not 7.\nB: > 7 is the weak ACID + strong base case.\nC and D: the reaction is 1 : 1, so equal moles of acid and base are needed.'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q6',
      q: 'Which of the following acids (listed with pKa values) and their conjugate base should be used to form a buffer with a pH of 8.10?',
      choices: ['HC₇H₅O₂, pKa = 4.19', 'H₂SO₃, pKa = 1.77', 'HClO, pKa = 7.54', 'HF, pKa = 3.46', 'HClO₂, pKa = 1.96'],
      correct: 2,
      difficulty: 'E',
      explanation: 'A buffer works best within pKa ± 1 of the target pH. Only HClO (pKa 7.54) is within 1 unit of 8.10 (ratio [ClO⁻]/[HClO] = 10^(8.10 − 7.54) = 3.6, comfortably inside 0.1–10).\nThe others are 4 to 6 pH units away; to reach 8.10 with them you would need a base/acid ratio of 10⁴ or more — essentially no acid left to buffer.'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q7',
      q: 'Which one of the following statements is TRUE?',
      choices: [
        'A buffer is an aqueous solution composed of two strong bases',
        'A buffer can absorb an unlimited amount of base',
        'A buffer does not change pH when strong acid is added',
        'A buffer resists pH change by neutralizing added acids and bases'
      ],
      correct: 3,
      difficulty: 'E',
      explanation: 'The acid half neutralizes added OH⁻ and the base half neutralizes added H₃O⁺. ✔\nA: two strong bases cannot buffer.\nB: capacity is finite — once the acid half is used up, added base raises the pH sharply.\nC: the pH does change, just slightly (e.g., 4.68 → 4.68 for a tiny addition, 4.74 → 4.81 for a bigger one).'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q8',
      q: 'Calculate the pH of a buffer that is 0.225 M HC₂H₃O₂ and 0.162 M KC₂H₃O₂. The Ka for HC₂H₃O₂ is 1.8 × 10⁻⁵.\npH = pKa + log([base]/[acid])',
      choices: ['4.89', '4.60', '9.11', '4.74', '9.26'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Acid = HC₂H₃O₂ (0.225 M); base = C₂H₃O₂⁻ from KC₂H₃O₂ (0.162 M).\npKa = −log(1.8 × 10⁻⁵) = 4.745\nlog(base/acid) = log(0.162/0.225) = log(0.720) = −0.143\npH = 4.745 − 0.143 = 4.60 ✔\n(The key’s scratch work writes −0.14383 for the log; it is −0.1427, but the boxed 4.602 is correct.)\nTraps: 4.89 = flipped ratio (4.745 + 0.143); 4.74 = pKa only (ignores the ratio); 9.26 and 9.11 = 14 − pKa versions (as if this were a pOH).'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q9',
      q: 'The difference between Q and Ksp is',
      choices: [
        'Q is greater than Ksp',
        'no difference',
        'Ksp is greater than Q',
        'Q is the value of the product at equilibrium and Ksp is the value of the product under any conditions',
        'Ksp is the value of the solubility product at equilibrium and Q is the value of the product under any conditions'
      ],
      correct: 4,
      difficulty: 'E',
      explanation: 'Both are the same ion product ([M][X] with exponents), but Ksp uses equilibrium (saturated) concentrations while Q uses whatever concentrations exist at the moment. ✔\nA and C describe particular situations (supersaturated / unsaturated), not the definition. D swaps the two definitions.'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q10',
      q: 'Which of the following equations is the solubility product constant, KSP for Cu(II) hydroxide, Cu(OH)₂?',
      choices: [
        'Ksp = [Cu(OH)₂] / ([Cu²⁺][OH⁻]²)',
        'Ksp = [Cu²⁺][OH⁻]² / [Cu(OH)₂]',
        'Ksp = [Cu²⁺][OH⁻]',
        'Ksp = [Cu²⁺]²[OH⁻]',
        'Ksp = [Cu²⁺][OH⁻]²'
      ],
      correct: 4,
      difficulty: 'E',
      explanation: 'Cu(OH)₂(s) ⇌ Cu²⁺(aq) + 2 OH⁻(aq). The solid is omitted and the coefficient 2 becomes the exponent on OH⁻: Ksp = [Cu²⁺][OH⁻]². ✔\nA and B include the solid (A is also upside down). C ignores the coefficient. D puts the exponent on the wrong ion.'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q11 · also Ch 17 question bank',
      q: 'The concentration of Pb²⁺ in an aqueous solution is 5.5 × 10⁻³ M. What concentration of SO₄²⁻ is required to begin precipitating PbSO₄? The Ksp of PbSO₄ is 2.5 × 10⁻⁸.',
      choices: ['1.4 × 10⁻¹⁰ M', '4.5 × 10⁻⁶ M', '1.6 × 10⁻⁴ M', '8.3 × 10⁻⁴ M', '2.9 × 10⁻² M'],
      correct: 1,
      difficulty: 'M',
      explanation: 'PbSO₄(s) ⇌ Pb²⁺ + SO₄²⁻; precipitation begins when Q reaches Ksp:\n[Pb²⁺][SO₄²⁻] = Ksp\n[SO₄²⁻] = Ksp / [Pb²⁺] = 2.5 × 10⁻⁸ / 5.5 × 10⁻³ = 4.5 × 10⁻⁶ M ✔\nTraps: 1.4 × 10⁻¹⁰ multiplies instead of dividing; 1.6 × 10⁻⁴ = √Ksp (the solubility in pure water, ignoring the Pb²⁺ already present).'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q12',
      q: 'A titration curve plots what two variables against each other?',
      choices: ['Volume of titrant vs. temperature', 'Density vs. mass', 'Concentration of analyte vs. time', 'pH vs. volume of titrant'],
      correct: 3,
      difficulty: 'E',
      explanation: 'A titration curve has pH on the y-axis and the volume of titrant added on the x-axis; its shape reveals the equivalence point, the buffer region and the strength of the acid/base. The other pairs are unrelated measurements.'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q13',
      q: 'Which indicator is generally considered the most appropriate for a strong acid-strong base titration?',
      choices: ['Methyl Orange', 'Phenolphthalein', 'Bromocresol Green', 'Litmus'],
      correct: 1,
      difficulty: 'M',
      explanation: 'The steep rise of a strong acid–strong base titration spans roughly pH 3–4 to 10–11, and phenolphthalein (colourless → pink, 8.2–10.0) changes sharply inside it, within a drop of the equivalence point — the conventional textbook choice. ✔\nMethyl orange (3.1–4.4) and bromocresol green (3.8–5.4) change at the low edge of the jump; litmus has a broad, indistinct transition and is not used for titrations. (Bromothymol blue, 6.0–7.6, would be ideal but is not offered.)'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q14',
      q: 'What is the pH at the equivalence point.\n(Figure redrawn from the exam: pH vs volume of NaOH added; faint dotted lines cross the curve at pH ≈ 4.75 and ≈ 8.75.)',
      visual: <Exam3Q14Curve />,
      choices: ['The pH is approximately 5', 'The pH is approximately 6', 'The pH is approximately 8', 'The pH is approximately 9'],
      correct: 3,
      difficulty: 'M',
      explanation: 'The equivalence point is the middle of the near-vertical rise, at 100 mL, where the upper dotted line marks pH ≈ 8.75 → approximately 9. ✔ It is above 7 because this is a weak acid titrated by a strong base: at equivalence only the conjugate base A⁻ remains, and it hydrolyzes to make OH⁻.\nTrap: the lower dotted line (pH ≈ 4.75 at 50 mL) is the half-equivalence point, where pH = pKa — not the equivalence point. “≈ 8” undershoots the marked value.'
    },
    {
      type: 'mcq',
      source: 'Exam 3 (2025) · Q30 (bonus)',
      q: 'The solubility of manganese(II) carbonate is 5.4×10⁻⁴ g/L. What is the solubility product constant (KSP) for manganese(II) carbonate? Molar mass of MnCO₃ is 114.95 g/mol. (Hint: you must convert g/L to M)',
      choices: ['4.7 × 10⁻⁶', '2.9 × 10⁻⁷', '7.7 × 10⁻²¹', '4.1 × 10⁻¹⁶', '2.0 × 10⁻¹¹'],
      correct: 4,
      difficulty: 'M',
      explanation: 'Molar solubility: s = 5.4 × 10⁻⁴ g/L ÷ 114.95 g/mol = 4.698 × 10⁻⁶ M\nMnCO₃(s) ⇌ Mn²⁺ + CO₃²⁻ → Ksp = [Mn²⁺][CO₃²⁻] = s²\nKsp = (4.698 × 10⁻⁶)² = 2.2 × 10⁻¹¹\n(The original key writes 2.0 × 10⁻¹¹ for this square; the arithmetic actually gives 2.2 × 10⁻¹¹, which matches the 2.3 × 10⁻¹¹ in the lecture’s Ksp table. Choice E is still by far the closest. The key’s handwritten “[CO₂²⁻]” means carbonate, [CO₃²⁻].)\nTrap: 4.7 × 10⁻⁶ is the molar solubility, not Ksp.'
    },
    // ===================== Quiz 3 (2025) — all Chapter 17 =====================
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q1',
      q: 'Identify a good buffer.',
      choices: [
        'small amounts of both a weak acid and its conjugate base',
        'significant amounts of both a strong base and a weak base',
        'small amounts of both a strong acid and a weak acid',
        'significant amounts of both a weak acid and a strong base',
        'significant amounts of both a weak acid and its conjugate base'
      ],
      correct: 4,
      difficulty: 'E',
      explanation: 'A good buffer needs a weak conjugate acid–base pair AND significant amounts of each (capacity). ✔\nA has the right pair but too little of it — tiny capacity. B and C contain no conjugate pair. D: a weak acid and a strong base react with each other (equal amounts would just neutralize).'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q2',
      q: 'An important buffer in the blood is a mixture of',
      choices: ['potassium chloride and hydrochloric acid', 'hydrochloric acid and sodium hydroxide', 'carbonic acid and bicarbonate ion', 'acetic acid and carbonate ion', 'acetic acid and phosphate ion'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Blood is buffered mainly by H₂CO₃/HCO₃⁻ (formed from dissolved CO₂), with help from H₂PO₄⁻/HPO₄²⁻. ✔\nA and B involve a strong acid (no buffering). D and E pair acetic acid with ions that are not its conjugate base.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q3',
      q: 'Give the equation for a supersaturated solution in comparing Q with Ksp.',
      choices: ['Q > Ksp', 'Q < Ksp', 'Q = Ksp', 'Q ≠ Ksp'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Q > Ksp: more ions are dissolved than equilibrium allows (supersaturated), so a precipitate is expected until Q falls to Ksp. ✔\nQ < Ksp is unsaturated; Q = Ksp is saturated; “Q ≠ Ksp” includes both other cases and is not specific.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q4',
      q: 'Which of the following acids (listed with Ka values) and their conjugate base should be used to form a buffer with a pH of 2.34?',
      choices: ['C₆H₅OH, Ka = 1.3 × 10⁻¹⁰', 'HClO₂, Ka = 1.1 × 10⁻²', 'HN₃, Ka = 2.5 × 10⁻⁵', 'HIO, Ka = 2.3 × 10⁻¹⁰', 'HCN, Ka = 4.9 × 10⁻¹⁰'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Convert each Ka to pKa and look for one within ±1 of 2.34:\nHClO₂: −log(1.1 × 10⁻²) = 1.96 ✔ (within 0.4)\nHN₃: 4.60; HCN: 9.31; HIO: 9.64; C₆H₅OH: 9.89 — all far too high.\nShortcut: the target Ka is ≈ 10⁻²·³⁴ ≈ 5 × 10⁻³, and only 1.1 × 10⁻² is close.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q5',
      q: 'What is the approximate pH at the equivalence point of a strong acid-strong base titration if 100.0 mL of aqueous HCl requires 100.0 mL of 0.300 M LiOH to reach the equivalence point?',
      choices: ['1.81', '5.81', '8.19', '12.19', '7'],
      correct: 4,
      difficulty: 'E',
      explanation: 'At the equivalence point of a strong acid–strong base titration only LiCl and water remain. Li⁺ and Cl⁻ do not react with water, so [H₃O⁺] = [OH⁻] = 1.0 × 10⁻⁷ M and pH = 7.00 at 25 °C. ✔ The volumes and the 0.300 M are distractors; the other numbers come from treating some leftover acid or base as if it were present.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q6',
      q: 'Which of the following is TRUE?',
      choices: [
        'An effective buffer has a [base]/[acid] ratio in the range of 10 - 100',
        'A buffer is most resistant to pH change when [acid] = [conjugate base]',
        'An effective buffer has very small absolute concentrations of acid and conjugate base',
        'A buffer cannot be destroyed by adding too much strong base. It can only be destroyed by adding too much strong acid'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Capacity in both directions is greatest when [acid] = [conjugate base] (pH = pKa). ✔\nA: the effective range is 0.1–10 (pKa ± 1), not 10–100.\nC: large absolute concentrations give large capacity.\nD: too much strong base uses up the acid half and destroys the buffer just as surely as too much strong acid uses up the base half.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q7',
      q: 'Which of the following solutions is a good buffer system?',
      choices: [
        'a solution that is 0.10 M NaCl and 0.10 M HCl',
        'a solution that is 0.10 M HNO₃ and 0.10 M LiNO₃',
        'a solution that is 0.10 M NaOH and 0.10 M HNO₃',
        'a solution that is 0.10 M HCN and 0.10 M LiCl',
        'a solution that is 0.10 M HCN and 0.10 M LiCN'
      ],
      correct: 4,
      difficulty: 'E',
      explanation: 'HCN (weak acid) + CN⁻ from LiCN (its conjugate base) is a buffer. ✔\nA and B: a strong acid with the anion of a strong acid (Cl⁻, NO₃⁻ are far too weak as bases).\nC: strong base + strong acid simply neutralize.\nD: Cl⁻ is not the conjugate base of HCN.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q8',
      q: 'If the pKa of HCHO₂ is 3.74 and the pH of an HCHO₂/NaCHO₂ solution is 3.11, which of the following is TRUE?\npH = pKa + log[base]/[acid]',
      choices: ['[HCHO₂] > [NaCHO₂]', '[HCHO₂] = [NaCHO₂]', '[HCHO₂] << [NaCHO₂]', '[HCHO₂] < [NaCHO₂]'],
      correct: 0,
      difficulty: 'M',
      explanation: 'log([base]/[acid]) = pH − pKa = 3.11 − 3.74 = −0.63\n[base]/[acid] = 10⁻⁰·⁶³ = 0.23 → there is about 4 times more acid than base. ✔\nRule of thumb: pH below pKa → acid in excess; pH above pKa → base in excess; pH = pKa → equal (choice B).'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q9',
      q: 'Define solubility.',
      choices: [
        'the amount of a substance that will dissolve in a given amount of solvent',
        'a solid that does not dissolve in a gas',
        'the amount of a substance that will dissolve in a given amount of solute',
        'a liquid that does not dissolve in another liquid'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Solubility is the amount of solute that dissolves in a given amount of solvent (to make a saturated solution), e.g., g/L. ✔\nC swaps solvent for solute. B and D are not definitions of solubility at all (D describes immiscibility).'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q10',
      q: 'What is the pH of a buffer solution that is 0.192 M in lactic acid and 0.155 M in sodium lactate? The Ka of lactic acid is 1.4 × 10⁻⁴.\npH = pKa + log([base]/[acid])',
      choices: ['14.09', '10.24', '5.48', '3.76', '3.94'],
      correct: 3,
      difficulty: 'M',
      explanation: 'pKa = −log(1.4 × 10⁻⁴) = 3.854\nlog(base/acid) = log(0.155/0.192) = log(0.807) = −0.093\npH = 3.854 − 0.093 = 3.76 ✔\nTraps: 3.94 = flipped ratio (3.854 + 0.093); 10.24 = 14 − 3.76; 14.09 and 5.48 come from misusing logs/pOH.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q11',
      q: 'Match the following (choose the complete correct matching).\nPrompts: pH < 7 · pH = 7 · pH > 7 · pH = pKa\nAnswers:\n1) equivalence point of a strong acid/strong base titration\n2) equivalence point of a weak acid/strong base titration\n3) half-way to equivalence point of a weak acid/strong base titration\n4) equivalence point of a weak base/strong acid titration',
      choices: [
        'pH < 7 → 4;  pH = 7 → 1;  pH > 7 → 2;  pH = pKa → 3',
        'pH < 7 → 2;  pH = 7 → 1;  pH > 7 → 4;  pH = pKa → 3',
        'pH < 7 → 3;  pH = 7 → 1;  pH > 7 → 2;  pH = pKa → 4',
        'pH < 7 → 4;  pH = 7 → 3;  pH > 7 → 2;  pH = pKa → 1'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: '(This 2-point matching item has no answer marked on the printed key; the matching below was worked out and checked.)\npH < 7 → 4: at a weak base/strong acid equivalence point only the conjugate acid (e.g., NH₄⁺) remains, which makes H₃O⁺.\npH = 7 → 1: strong acid + strong base leaves only non-hydrolyzing salt ions.\npH > 7 → 2: at a weak acid/strong base equivalence point only the conjugate base A⁻ remains, which makes OH⁻.\npH = pKa → 3: halfway to equivalence [HA] = [A⁻], so log(1) = 0.\nThe other options swap the weak acid and weak base cases or put pKa at an equivalence point.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q12',
      q: 'The following titration curve is the kind of curve expected for the titration of a ____ acid with a ____ base.\n(Figure redrawn from the quiz: y-axis “pH” with only the 7 tick labeled; x-axis “mL added”.)',
      visual: <TitrCurve kind="SA-SB" C={0.1} V0={50} Ct={0.1} vmax={80} minimal xLabel="mL added" maxWidth={420} />,
      choices: ['strong, strong', 'weak, strong', 'strong, weak', 'weak, weak'],
      correct: 0,
      difficulty: 'E',
      explanation: 'The curve starts very low (≈ pH 1), rises only slightly with no gradual buffer region, then jumps almost vertically through pH 7 and levels off high — the signature of a strong acid titrated with a strong base. ✔\nA weak acid (B) would start higher (≈ 3), show a sloped buffer region and an equivalence point above 7. A weak base titrant (C, D) gives a small, poorly defined jump.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q13',
      q: 'What is the endpoint of a titration?',
      choices: ['Where there is no base', 'Where the amount of acid and base are equal as shown by a color change', 'When the volume of base in the burette is used up', 'When there is no acid'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Strictly, the end point is where the indicator changes colour; with a well-chosen indicator it marks the equivalence point, where acid and base are present in stoichiometrically equal amounts. Choice B combines both ideas. ✔\nA, C and D describe nothing measurable about the reaction (there is always some acid/base present in equilibrium, and the buret volume is arbitrary).'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q14',
      q: 'Calculate the pH of the solution resulting from the addition of 20.0 mL of 0.100 M NaOH to 30.0 mL of 0.100 M HNO₃.',
      choices: ['1.35', '1.95', '2.52', '2.80', '1.70'],
      correct: 4,
      difficulty: 'M',
      explanation: 'mol HNO₃ = 0.0300 L × 0.100 M = 3.00 × 10⁻³ mol\nmol NaOH = 0.0200 L × 0.100 M = 2.00 × 10⁻³ mol\nExcess H₃O⁺ = 1.00 × 10⁻³ mol in a TOTAL of 50.0 mL\n[H₃O⁺] = 1.00 × 10⁻³ mol / 0.0500 L = 0.0200 M\npH = −log(0.0200) = 1.70 ✔\nTrap: dividing by 30.0 mL instead of 50.0 mL gives [H₃O⁺] = 0.0333 M, pH 1.48 — always use the combined volume.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q15',
      q: 'I am titrating 1M HCl with 1M NaOH. I have 25 mL of HCl. How much NaOH will I need to reach the equivalence point?',
      choices: ['2.5mL', '5mL', '25mL', '50mL'],
      correct: 2,
      difficulty: 'E',
      explanation: 'HCl + NaOH react 1 : 1. mol HCl = 1 M × 0.025 L = 0.025 mol, so 0.025 mol NaOH is needed: 0.025 mol ÷ 1 M = 0.025 L = 25 mL. ✔ (Equal molarities and 1 : 1 stoichiometry → equal volumes; M₁V₁ = M₂V₂.)'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q16',
      q: 'Which type of titration is shown by this titration curve?\n(Figure redrawn from the quiz: pH falls from about 11 as titrant is added, with a red dot marking the equivalence point on the steep drop below pH 7.)',
      visual: <TitrCurve kind="WB-SA" pK={4.74} C={0.2} V0={50} Ct={0.2} vmax={80} xLabel="Volume of titrant" eqText="Equivalence point" showHalf={false} maxWidth={420} />,
      choices: ['Titration of a strong acid by a strong base', 'Titration of a weak acid by a strong base', 'Titration of a strong base by a strong acid', 'Titration of a weak base by a strong acid'],
      correct: 3,
      difficulty: 'M',
      explanation: 'The pH DROPS as titrant is added, so the titrant is an acid and the analyte is a base (rules out A and B). The curve starts at a moderate pH (≈ 11, not ≈ 13), has a gently sloped buffer region, and its equivalence point is below 7 — all signs of a WEAK base (e.g., NH₃) titrated with a strong acid. ✔\nA strong base (C) would start near 13, have no buffer region and pass through pH 7 at equivalence.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q17',
      q: 'What is the solubility product expression for La(OH)₃?',
      choices: ['Ksp = [La³⁺][3OH⁻]', 'Ksp = [La³⁺][3OH⁻]³', 'Ksp = [La³⁺][OH⁻]³', 'Ksp = [La³⁺][OH⁻] / [La³⁺(OH₃)]', 'Ksp = [La³⁺(OH₃)] / [La³⁺][OH⁻]'],
      correct: 2,
      difficulty: 'E',
      explanation: 'La(OH)₃(s) ⇌ La³⁺(aq) + 3 OH⁻(aq). The solid is left out and the coefficient 3 becomes an exponent: Ksp = [La³⁺][OH⁻]³. ✔\nA and B put the 3 inside the bracket (as a multiplier) — wrong. D and E include the solid in the expression; “[La³⁺(OH₃)]” is the quiz’s (oddly written) way of naming the solid La(OH)₃, and solids never appear in K.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q18',
      q: 'Which of the following compounds will have the highest molar solubility, Ksp in pure water?',
      choices: ['PbSO₄, Ksp = 1.82 × 10⁻⁸', 'MgCO₃, Ksp = 6.82 × 10⁻⁶', 'AgI, Ksp = 8.51 × 10⁻¹⁷', 'CdS, Ksp = 8.00 × 10⁻²⁸', 'HgS, Ksp = 1.60 × 10⁻⁵⁴'],
      correct: 1,
      difficulty: 'E',
      explanation: 'All five are 1 : 1 salts, so s = √Ksp and the largest Ksp means the largest molar solubility:\nMgCO₃: √(6.82 × 10⁻⁶) = 2.6 × 10⁻³ M ✔\nPbSO₄: 1.3 × 10⁻⁴ M; AgI: 9.2 × 10⁻⁹ M; CdS and HgS: far smaller.\nCaution: you may compare Ksp values directly ONLY when the salts have the same number of ions per formula.'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q19',
      q: 'The solubility of strontium carbonate (SrCO₃) in water at 25°C is 4.5 × 10⁻³ g/L. What is the Ksp of this sparingly soluble salt? Molar mass of SrCO₃ is 147.63 g/mol. (Hint: you must convert g/L to M)',
      choices: ['9.3 × 10⁻¹⁰ M', '1.13 × 10⁻¹³ M', '2.34 × 10⁻¹⁷ M', '5.52 × 10⁻³ M', '3.12 × 10⁻² M'],
      correct: 0,
      difficulty: 'M',
      explanation: 's = 4.5 × 10⁻³ g/L ÷ 147.63 g/mol = 3.05 × 10⁻⁵ M\nSrCO₃(s) ⇌ Sr²⁺ + CO₃²⁻ → Ksp = s² = (3.05 × 10⁻⁵)² = 9.3 × 10⁻¹⁰ ✔\nNote on units: the choices attach “M” to Ksp. Ksp as used in this course is a unitless equilibrium constant (lecture slide 93); just match the number.\nTrap: forgetting to convert g/L to mol/L, i.e., squaring 4.5 × 10⁻³, gives 2.0 × 10⁻⁵ (not offered).'
    },
    {
      type: 'mcq',
      source: 'Quiz 3 (2025) · Q20 · also Ch 17 question bank',
      q: 'The Ksp of Ca(OH)₂ is 5.5 × 10⁻⁵ at 25 °C. What is the molar concentration of OH⁻(aq) in a saturated solution of Ca(OH)₂(aq)?',
      choices: ['1.9 × 10⁻³ M', '7.4 × 10⁻³ M', '2.4 × 10⁻² M', '4.0 × 10⁻² M', '4.8 × 10⁻² M'],
      correct: 4,
      difficulty: 'M',
      explanation: 'Ca(OH)₂(s) ⇌ Ca²⁺ + 2 OH⁻; let s = [Ca²⁺], then [OH⁻] = 2s\nKsp = s(2s)² = 4s³ = 5.5 × 10⁻⁵\ns³ = 1.375 × 10⁻⁵ → s = 2.40 × 10⁻² M\n[OH⁻] = 2s = 4.8 × 10⁻² M ✔\nTraps: 2.4 × 10⁻² is s itself (not [OH⁻]); 7.4 × 10⁻³ = √Ksp (treating it as 1 : 1); 4.0 × 10⁻² ≈ ∛Ksp (forgetting the 4).'
    },
    // ===================== Chapter 17 question bank =====================
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'An acid-base equilibrium system is created by dissolving 0.50 mol CH₃CO₂H in water to a volume of 1.0 L. What is the effect of adding 0.50 mol CH₃CO₂⁻(aq) to this solution?\n1. The pH of the solution will equal 7.00 because equal concentrations of a weak acid and its conjugate base are present.\n2. Some CH₃CO₂H(aq) will ionize, increasing the concentration of CH₃CO₂⁻(aq) and increasing the pH.\n3. Some CH₃CO₂⁻(aq) will react with H₃O⁺, increasing the concentration of CH₃CO₂H(aq) and reestablishing the solution equilibrium',
      choices: ['1 only', '2 only', '3 only', '1 and 3', '1, 2, and 3'],
      correct: 2,
      difficulty: 'M',
      explanation: 'Acetate is a common ion: CH₃CO₂H + H₂O ⇌ H₃O⁺ + CH₃CO₂⁻ shifts LEFT. Added acetate consumes H₃O⁺ to make more CH₃CO₂H until equilibrium is re-established — statement 3. ✔\nStatement 1 is false: equal weak acid and conjugate base give pH = pKa = 4.74, not 7.00.\nStatement 2 is false: the acid ionizes LESS, not more (the pH does rise, but because H₃O⁺ is consumed, not because more acid ionizes).'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'What is the pH of a solution that results from diluting 0.30 mol acetic acid (CH₃CO₂H) and 0.20 mol sodium acetate (NaCH₃CO₂) with water to a volume of 1.0 L? (Ka of CH₃CO₂H = 1.8 × 10⁻⁵)',
      choices: ['4.35', '4.57', '4.74', '4.92', '5.14'],
      correct: 1,
      difficulty: 'E',
      explanation: 'pKa = −log(1.8 × 10⁻⁵) = 4.745\npH = 4.745 + log(0.20/0.30) = 4.745 + (−0.176) = 4.57 ✔\nTraps: 4.92 = ratio flipped; 4.74 = ignoring the ratio. (Choice E is printed “514” in the bank — a dropped decimal for 5.14.)'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'What is the pH of a solution that results from adding 150.0 mL of 0.200 M HCl to 150.0 mL of 0.350 M NH₃? (Kb of NH₃ = 1.8 × 10⁻⁵)',
      choices: ['9.01', '9.13', '9.26', '9.50', '10.01'],
      correct: 1,
      difficulty: 'H',
      explanation: 'Stoichiometry first (HCl reacts completely with NH₃):\nmol HCl = 0.1500 L × 0.200 M = 0.0300 mol\nmol NH₃ = 0.1500 L × 0.350 M = 0.0525 mol\nAfter: NH₃ = 0.0225 mol, NH₄⁺ = 0.0300 mol (a buffer, same 300.0 mL volume)\npKa(NH₄⁺) = 14.00 − 4.745 = 9.255\npH = 9.255 + log(0.0225/0.0300) = 9.255 − 0.125 = 9.13 ✔\n(Equivalent: pOH = 4.745 + log(0.0300/0.0225) = 4.87 → pH 9.13.)\nTrap: 9.26 is pKa(NH₄⁺) with the ratio ignored.'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'Which of the following combinations would be best to buffer an aqueous solution at a pH of 7.0?',
      choices: ['H₃PO₄ and H₂PO₄⁻, Ka1 = 7.5 × 10⁻³', 'HNO₂ and NO₂⁻, Ka = 4.5 × 10⁻⁴', 'CH₃CO₂H and CH₃COO⁻, Ka = 1.8 × 10⁻⁵', 'H₂PO₄⁻ and HPO₄²⁻, Ka2 = 6.2 × 10⁻⁸', 'NH₄⁺ and NH₃, Ka = 5.7 × 10⁻¹⁰'],
      correct: 3,
      difficulty: 'E',
      explanation: 'You want pKa ≈ 7, i.e., Ka ≈ 10⁻⁷. H₂PO₄⁻/HPO₄²⁻: pKa = −log(6.2 × 10⁻⁸) = 7.21 ✔\nThe others: 2.12, 3.35, 4.74 and 9.24 — all more than 1 unit from 7.0.'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'Which of the following combinations would be best to buffer an aqueous solution at a pH of 9.0?',
      choices: ['H₃PO₄ and H₂PO₄⁻, Ka1 = 7.5 × 10⁻³', 'HNO₂ and NO₂⁻, Ka = 4.5 × 10⁻⁴', 'CH₃CO₂H and CH₃COO⁻, Ka = 1.8 × 10⁻⁵', 'H₂PO₄⁻ and HPO₄²⁻, Ka2 = 6.2 × 10⁻⁸', 'NH₄⁺ and NH₃, Ka = 5.7 × 10⁻¹⁰'],
      correct: 4,
      difficulty: 'E',
      explanation: 'Target Ka ≈ 10⁻⁹. NH₄⁺/NH₃: pKa = −log(5.7 × 10⁻¹⁰) = 9.24, within 1 unit of 9.0 ✔\nH₂PO₄⁻/HPO₄²⁻ (7.21) is 1.8 units away; the rest are further.'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'Which of the following mathematical expressions is the Henderson-Hasselbalch equation?',
      choices: [
        'pKa = pH + log([conjugate base]/[acid])',
        'pH = pKa + log([OH⁻]/[H₃O⁺])',
        'pH = pKa + log([acid]/[conjugate base])',
        'pKa = pH + log([OH⁻]/[H₃O⁺])',
        'pH = pKa + log([conjugate base]/[acid])'
      ],
      correct: 4,
      difficulty: 'E',
      explanation: 'pH = pKa + log([conjugate base]/[acid]) ✔ — derived by taking −log of [H₃O⁺] = Ka × [acid]/[conjugate base].\nA swaps pH and pKa (it would give the wrong sign); C has the ratio upside down; B and D use [OH⁻]/[H₃O⁺], which has nothing to do with the buffer pair. (The bank shows these as equation images; they are transcribed here.)'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'What is the pH of the buffer that results when 12.0 g of NaH₂PO₄ and 8.00 g of Na₂HPO₄ are diluted with water to a volume of 0.50 L? (Ka of H₂PO₄⁻ = 6.2 × 10⁻⁸, the molar masses of NaH₂PO₄ and Na₂HPO₄ are 120.0 g/mol and 142.0 g/mol, respectively)',
      choices: ['4.10', '6.96', '7.21', '7.46', '9.90'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Acid = H₂PO₄⁻: 12.0 g ÷ 120.0 g/mol = 0.100 mol\nBase = HPO₄²⁻: 8.00 g ÷ 142.0 g/mol = 0.0563 mol\n(Same 0.50 L, so moles can be used directly.)\npKa = −log(6.2 × 10⁻⁸) = 7.21\npH = 7.21 + log(0.0563/0.100) = 7.21 − 0.25 = 6.96 ✔\nTraps: 7.46 = ratio flipped; 7.21 = pKa alone. (The bank prints “142.0 mol”; it means g/mol.)'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'What is the pH of the buffer that results when 32 g sodium acetate (NaCH₃CO₂) is mixed with 500.0 mL of 1.0 M acetic acid (CH₃CO₂H) and diluted with water to 1.0 L? (Ka of CH₃CO₂H = 1.8 × 10⁻⁵)',
      choices: ['2.52', '4.23', '4.44', '4.64', '4.74'],
      correct: 3,
      difficulty: 'M',
      explanation: 'mol acetate = 32 g ÷ 82.0 g/mol = 0.390 mol\nmol acetic acid = 0.5000 L × 1.0 M = 0.500 mol\npH = 4.745 + log(0.390/0.500) = 4.745 − 0.108 = 4.64 ✔\nTraps: 4.74 ignores the ratio; 2.52 is the pH of the acid alone (≈ 0.50 M, √(Ka·C)) — the acetate common ion raises it a lot.'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'What mass of solid NaCH₃CO₂ (molar mass = 82.0 g/mol) should be added to 1.0 L of 0.50 M CH₃CO₂H to make a buffer with a pH of 7.21? (pKa of CH₃CO₂H = 7.21)',
      choices: ['0.0', '1.9', '41', '71', '1.6 × 10² g'],
      correct: 2,
      difficulty: 'M',
      explanation: 'Use the pKa given in the question (the real pKa of acetic acid is 4.74; the bank sets 7.21 so that pH = pKa).\npH = pKa → log(base/acid) = 0 → mol base = mol acid\nmol acid = 1.0 L × 0.50 M = 0.50 mol → need 0.50 mol NaCH₃CO₂\nmass = 0.50 mol × 82.0 g/mol = 41 g ✔\nTraps: 0.0 g would leave no conjugate base (not a buffer); 71 g (0.87 mol) and 1.6 × 10² g (1.95 mol) give base/acid ratios of ≈ 1.7 and ≈ 3.9, so the pH would sit above pKa.'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'If the ratio of acid to base in a buffer increases by a factor of 10, the pH of the buffer',
      choices: ['increases by 1.', 'decreases by 1.', 'increases by 10.', 'decreases by 10.', 'remains unchanged.'],
      correct: 1,
      difficulty: 'E',
      explanation: 'pH = pKa + log(base/acid). If acid/base goes up ×10, base/acid goes down ×10, and log changes by −1: the pH decreases by 1 unit. ✔\nThe log scale means a factor of 10 is one pH unit, never 10 units.'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'A volume of 25.0 mL of 0.100 M C₆H₅CO₂H(aq) is titrated with 0.100 M NaOH(aq). What is the pH after the addition of 12.5 mL of NaOH? (Ka of benzoic acid = 6.3 × 10⁻⁵)',
      choices: ['2.60', '4.20', '5.40', '7.00', '8.60'],
      correct: 1,
      difficulty: 'M',
      explanation: 'mol acid = 25.0 mL × 0.100 M = 2.50 mmol; mol OH⁻ = 12.5 mL × 0.100 M = 1.25 mmol — exactly half the equivalence amount.\nAfter reaction: 1.25 mmol C₆H₅CO₂H and 1.25 mmol C₆H₅CO₂⁻ → half-equivalence point.\npH = pKa = −log(6.3 × 10⁻⁵) = 4.20 ✔\nTraps: 2.60 is the starting pH (√(6.3 × 10⁻⁵ × 0.100) = 2.5 × 10⁻³ M); 8.60 is near the equivalence-point pH (≈ 8.45 at 25.0 mL); 7.00 is the strong/strong equivalence pH.'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'A 25.0 mL sample of 0.400 M NH₃(aq) is titrated with 0.400 M HCl(aq). What is the pH at the equivalence point? (Kb of NH₃ = 1.8 × 10⁻⁵)',
      choices: ['2.72', '4.97', '7.00', '9.03', '11.28'],
      correct: 1,
      difficulty: 'H',
      explanation: 'mol NH₃ = 25.0 mL × 0.400 M = 10.0 mmol → 25.0 mL of HCl needed; total volume 50.0 mL\nAt equivalence: [NH₄⁺] = 10.0 mmol / 50.0 mL = 0.200 M\nKa(NH₄⁺) = Kw/Kb = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵ = 5.6 × 10⁻¹⁰\n[H₃O⁺] = √(5.6 × 10⁻¹⁰ × 0.200) = 1.05 × 10⁻⁵ M\npH = 4.98 ≈ 4.97 ✔ (the key truncates)\nTraps: 7.00 assumes strong/strong; 11.28 is the pH of 0.200 M NH₃ (as if no acid reacted) and 2.72 its pOH; 9.03 = 14 − 4.97 (pOH/pH mix-up). Forgetting the dilution (using 0.400 M) gives 4.83.'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'The solubility of BaCrO₄(s) in water is 3.7 milligrams in 1.0 L at 25 °C. What is the value of Ksp for BaCrO₄?',
      choices: ['2.1 × 10⁻¹⁰', '8.6 × 10⁻¹⁰', '1.4 × 10⁻⁵', '1.5 × 10⁻⁵', '2.9 × 10⁻⁵'],
      correct: 0,
      difficulty: 'M',
      explanation: '3.7 mg/L = 3.7 × 10⁻³ g/L\nMolar mass BaCrO₄ = 137.33 + 52.00 + 4(16.00) = 253.3 g/mol\ns = 3.7 × 10⁻³ ÷ 253.3 = 1.46 × 10⁻⁵ M\nBaCrO₄ ⇌ Ba²⁺ + CrO₄²⁻ → Ksp = s² = (1.46 × 10⁻⁵)² = 2.1 × 10⁻¹⁰ ✔\nTraps: 1.4–1.5 × 10⁻⁵ is s, not Ksp; 2.9 × 10⁻⁵ is 2s.'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'The solubility of PbI₂ in water is 0.62 g in 1.0 L of water at 25 °C. What is the value of Ksp for PbI₂?',
      choices: ['8.4 × 10⁻¹⁰', '2.4 × 10⁻⁹', '9.7 × 10⁻⁹', '1.8 × 10⁻⁶', '0.95'],
      correct: 2,
      difficulty: 'M',
      explanation: 'Molar mass PbI₂ = 207.2 + 2(126.9) = 461.0 g/mol\ns = 0.62 g/L ÷ 461.0 g/mol = 1.34 × 10⁻³ M\nPbI₂ ⇌ Pb²⁺ + 2 I⁻ → [Pb²⁺] = s, [I⁻] = 2s\nKsp = s(2s)² = 4s³ = 4(1.34 × 10⁻³)³ = 9.7 × 10⁻⁹ ✔\nTraps: 2.4 × 10⁻⁹ = s³ (forgot the 4); 1.8 × 10⁻⁶ = s² (treated as 1 : 1); 0.95 forgets to convert to moles.'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'What is the molar solubility of BaF₂ in 0.033 M KF(aq) at 25 °C? The value of Ksp of BaF₂ is 1.8 × 10⁻⁷ at 25 °C.',
      choices: ['2.7 × 10⁻⁶ mol/L', '5.5 × 10⁻⁶ mol/L', '4.1 × 10⁻⁵ mol/L', '1.1 × 10⁻⁴ mol/L', '1.7 × 10⁻⁴ mol/L'],
      correct: 4,
      difficulty: 'H',
      explanation: 'BaF₂(s) ⇌ Ba²⁺ + 2 F⁻; F⁻ is the common ion from KF.\n[Ba²⁺] = s; [F⁻] = 0.033 + 2s ≈ 0.033 M\nKsp = s(0.033)² → s = 1.8 × 10⁻⁷ / (0.033)² = 1.8 × 10⁻⁷ / 1.089 × 10⁻³ = 1.7 × 10⁻⁴ mol/L ✔\nCheck: 2s = 3.3 × 10⁻⁴ ≪ 0.033 ✔\nTrap: forgetting to square [F⁻] gives 5.5 × 10⁻⁶. (In pure water s = ∛(Ksp/4) = 3.6 × 10⁻³ M — the common ion cuts it ~20×.)'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'At what pH will an aqueous solution of 0.200 M Ni²⁺ begin to precipitate as Ni(OH)₂ at 25 °C? The Ksp of Ni(OH)₂ is 5.5 × 10⁻¹⁶ at 25 °C.',
      choices: ['6.37', '6.72', '7.28', '7.63', '7.93'],
      correct: 1,
      difficulty: 'H',
      explanation: 'Ni(OH)₂ ⇌ Ni²⁺ + 2 OH⁻; precipitation starts when [Ni²⁺][OH⁻]² = Ksp\n[OH⁻] = √(Ksp/[Ni²⁺]) = √(5.5 × 10⁻¹⁶ / 0.200) = √(2.75 × 10⁻¹⁵) = 5.2 × 10⁻⁸ M\npOH = −log(5.2 × 10⁻⁸) = 7.28\npH = 14.00 − 7.28 = 6.72 ✔\nTrap: 7.28 is the pOH — finish the problem.'
    },
    {
      type: 'mcq',
      source: 'Ch 17 question bank',
      q: 'What mass of KCl (molar mass = 74.55 g/mol) must be added to 1.0 L of 0.0180 M Pb²⁺(aq) to initiate precipitation of PbCl₂(s)? The Ksp of PbCl₂ is 1.7 × 10⁻⁵. Assume no volume change occurs upon addition of KCl.',
      choices: ['6.6 × 10⁻⁵ g', '0.041 g', '0.070 g', '2.3 g', '2.5 g'],
      correct: 3,
      difficulty: 'H',
      explanation: 'PbCl₂ ⇌ Pb²⁺ + 2 Cl⁻; precipitation begins when [Pb²⁺][Cl⁻]² = Ksp\n[Cl⁻] = √(1.7 × 10⁻⁵ / 0.0180) = √(9.44 × 10⁻⁴) = 0.0307 M\nmol KCl = 0.0307 mol/L × 1.0 L = 0.0307 mol (1 Cl⁻ per KCl)\nmass = 0.0307 mol × 74.55 g/mol = 2.3 g ✔\nTrap: skipping the square root gives 9.44 × 10⁻⁴ mol → 0.070 g.'
    },
    // ===================== Concept review =====================
    {
      type: 'mcq',
      source: 'Concept review',
      q: 'What is the common ion effect, and how does it influence the direction of an equilibrium?',
      choices: [
        'Adding an ion that is already part of an equilibrium shifts the equilibrium away from that ion (usually back toward the reactants), suppressing ionization or dissolution',
        'Adding any ion to a solution increases the ionization of a weak acid',
        'Adding a common ion changes the value of K so that more product forms',
        'Two salts that share an ion always react to form a precipitate'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'By Le Chatelier, adding a product ion (e.g., acetate to acetic acid, NH₄⁺ to NH₃, Ba²⁺ to BaSO₄) shifts the equilibrium toward reactants: less ionization, lower solubility. ✔\nB has the direction backwards. C: concentration changes never change K (only temperature does). D: sharing an ion doesn’t make salts react.'
    },
    {
      type: 'tf',
      source: 'Concept review',
      q: 'The two requirements for a buffer are: it must contain an acid that can react with added OH⁻ and a base that can consume added H₃O⁺, and that acid and base must not react with each other.',
      correct: 0,
      difficulty: 'E',
      explanation: 'True — straight from the concept review (and slide 13). A weak acid and its own conjugate base satisfy both: each neutralizes one attacker, and they cannot neutralize each other (that “reaction” just swaps the two members of the pair). Usually the base is supplied as a salt (e.g., NaCH₃CO₂).'
    },
    {
      type: 'fillblank',
      source: 'Concept review',
      q: 'The hydronium-ion concentration in a buffer is given by [H₃O⁺] = ([acid] / [conjugate base]) × ______.',
      correct: ['Ka', 'K_a', 'Kₐ', 'acid dissociation constant', 'the acid dissociation constant', 'acid ionization constant'],
      difficulty: 'E',
      explanation: 'Ka of the weak acid. Rearranging Ka = [H₃O⁺][A⁻]/[HA] gives [H₃O⁺] = Ka × [HA]/[A⁻]; taking −log gives Henderson–Hasselbalch.'
    },
    {
      type: 'mcq',
      source: 'Concept review',
      q: 'According to the Henderson–Hasselbalch equation, the pH of a buffer is determined by:',
      choices: ['only the total concentration of the buffer', 'the strength of the acid (its Ka) and the ratio of the conjugate base to the acid', 'only the volume of water used to dissolve it', 'the value of Kw alone'],
      correct: 1,
      difficulty: 'E',
      explanation: 'pH = pKa + log([conjugate base]/[acid]): the acid strength fixes pKa, the ratio shifts the pH around it. ✔\nTotal concentration (A) affects capacity, not pH; the volume of water (C) cancels in the ratio (that is why buffer packets give the same pH in any amount of water); Kw (D) is not in the equation.'
    },
    {
      type: 'fillblank',
      source: 'Concept review',
      q: 'The point in a titration at which one reactant has been exactly consumed by the addition of the other reactant is the ______.',
      correct: ['equivalence point', 'equivalence', 'stoichiometric point', 'the equivalence point'],
      difficulty: 'E',
      explanation: 'The equivalence point (mol acid = mol base for a 1 : 1 reaction). Don’t confuse it with the end point, which is where the indicator changes colour.'
    },
    {
      type: 'tf',
      source: 'Concept review',
      q: 'The Ch 17 concept review (section 18.3 B) states: “Titration of a strong acid + a weak base always leads to water and a neutral salt; the equivalence point is always 7.” True or false?',
      correct: 1,
      difficulty: 'M',
      explanation: 'False — this line of the concept review is an error (it contradicts its own section 18.3 A.3.b and Exam 3 Q5). At the equivalence point of a weak base + strong acid titration the solution holds the conjugate acid of the weak base (e.g., NH₄⁺), which ionizes to H₃O⁺, so the pH is BELOW 7 (≈ 5.3 for 0.1 M NH₃). Only strong acid + strong base gives a neutral salt and pH 7 — that is probably what the line meant.'
    },
    {
      type: 'math',
      source: 'Concept review',
      q: 'In the titration of a weak acid with NaOH, the pH at the halfway point (half the equivalence volume) is measured as 4.20. What is Ka of the weak acid?',
      correct: 6.3e-5,
      unit: '(unitless Ka)',
      tolerance: 0.05,
      difficulty: 'M',
      hint: 'At the halfway point [HA] = [A⁻], so pH = pKa.',
      explanation: 'At half-equivalence, [HA] = [A⁻] → pH = pKa + log(1) = pKa\npKa = 4.20\nKa = 10⁻⁴·²⁰ = 6.3 × 10⁻⁵ (benzoic acid)'
    },
    {
      type: 'tf',
      source: 'Concept review',
      q: 'When a weak polyprotic acid such as oxalic acid (H₂C₂O₄) is titrated with NaOH, each acidic proton has its own equivalence point, so the titration curve shows two equivalence points.',
      correct: 0,
      difficulty: 'E',
      explanation: 'True. A weak polyprotic acid HₙA has n equivalence points (slide 60). For H₂C₂O₄: H₂C₂O₄ → HC₂O₄⁻ at the first, HC₂O₄⁻ → C₂O₄²⁻ at the second; each takes the same volume of base, and buffering occurs before each one.'
    },
    {
      type: 'mcq',
      source: 'Concept review',
      q: 'To choose an acid–base indicator for a titration, you want an indicator whose:',
      choices: ['pKa is close to the pH at the equivalence point', 'pKa equals the pKa of the acid being titrated', 'colour matches the colour of the analyte', 'pKa is exactly 7 for every titration'],
      correct: 0,
      difficulty: 'E',
      explanation: 'The indicator changes colour over ≈ pKa(HInd) ± 1, so its pKa should be near the equivalence-point pH (on the steep part of the curve). ✔\nB is a trap: the analyte’s pKa is the pH at the HALF-equivalence point, so that indicator would change halfway through. D works only for strong/strong.'
    },
    {
      type: 'tf',
      source: 'Concept review',
      q: 'The Ksp expression for a slightly soluble salt includes the concentration of the undissolved solid in the denominator.',
      correct: 1,
      difficulty: 'E',
      explanation: 'False. Ksp refers only to the ions in solution; the solid starting material is left out, as it is for every solid or pure liquid in an equilibrium expression. E.g., Ksp(Cu(OH)₂) = [Cu²⁺][OH⁻]².'
    },
    {
      type: 'mcq',
      source: 'Concept review',
      q: 'Which statement correctly distinguishes solubility, molar solubility and Ksp?',
      choices: [
        'Solubility is the mass dissolved per liter of saturated solution (g/L); molar solubility is the moles dissolved per liter (mol/L); Ksp is the unitless equilibrium constant for solid ⇌ ions',
        'Solubility, molar solubility and Ksp are three names for the same number',
        'Molar solubility is measured in g/L and Ksp in mol/L',
        'Ksp is the mass of solid left undissolved at equilibrium'
      ],
      correct: 0,
      difficulty: 'E',
      explanation: 'Slide 93: solubility (g/L), molar solubility (mol/L), Ksp (unitless equilibrium constant). ✔ They are related (g/L ÷ molar mass = mol/L; mol/L → Ksp by the ion algebra) but they are not the same number, and Ksp never involves the leftover solid.'
    },
    {
      type: 'tf',
      source: 'Concept review',
      q: 'The solubility of a salt is reduced by the presence of a common ion, as predicted by Le Chatelier’s principle.',
      correct: 0,
      difficulty: 'E',
      explanation: 'True. Example: BaSO₄ dissolves to 1.0 × 10⁻⁵ M in pure water but only 1.1 × 10⁻⁸ M in 0.010 M Ba(NO₃)₂, because the extra Ba²⁺ pushes BaSO₄(s) ⇌ Ba²⁺ + SO₄²⁻ to the left.'
    },
    {
      type: 'mcq',
      source: 'Concept review',
      q: 'For a solution of a slightly soluble salt, Q < Ksp. The solution is:',
      choices: ['saturated; no more solid will dissolve', 'not saturated; more solid can dissolve and no precipitate forms', 'supersaturated; a precipitate will form', 'at equilibrium with excess solid'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Q < Ksp: fewer ions are dissolved than equilibrium allows, so the solution is unsaturated and can dissolve more. ✔ Q = Ksp is saturated (A and D); Q > Ksp is supersaturated (C).'
    },
    {
      type: 'mcq',
      source: 'Concept review',
      q: 'The equilibrium constant for a metal ion binding ligands to form a complex ion (e.g., Ag⁺ + 2 NH₃ ⇌ [Ag(NH₃)₂]⁺) is called ____, and the net constant for dissolving a precipitate by forming a complex ion (e.g., AgCl(s) + 2 NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻) is ____.',
      choices: ['Kf (formation constant); Knet = Ksp × Kf', 'Ksp; Knet = Ksp + Kf', 'Kf; Knet = Kf / Ksp', 'Kd (dissociation constant); Knet = Ksp × Kd'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Kf, the formation constant (usually huge). Adding the two reactions AgCl ⇌ Ag⁺ + Cl⁻ (Ksp) and Ag⁺ + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ (Kf) MULTIPLIES their constants: Knet = Ksp × Kf = 1.8 × 10⁻¹⁰ × 1.6 × 10⁷ = 2.9 × 10⁻³. ✔\nConstants never add (B); Kd = 1/Kf describes the complex falling apart (D would give a tiny number).'
    },
    {
      type: 'math',
      source: 'Concept review',
      q: 'Concept review (Example 18.1 style — lactic acid with a deficiency of NaOH): 100. mL of 0.100 M lactic acid (Ka = 1.4 × 10⁻⁴) is mixed with 25.0 mL of 0.100 M NaOH. What is the pH of the resulting solution?',
      correct: 3.38,
      unit: '(pH)',
      tolerance: 0.01,
      difficulty: 'M',
      hint: 'Limiting reagent first: NaOH converts some lactic acid into lactate. Then use Henderson–Hasselbalch with the leftover moles.',
      explanation: 'mol lactic acid = 0.100 L × 0.100 M = 10.0 mmol\nmol OH⁻ = 0.0250 L × 0.100 M = 2.50 mmol (limiting)\nHLac + OH⁻ → Lac⁻ + H₂O: HLac left = 7.50 mmol; Lac⁻ formed = 2.50 mmol\npKa = −log(1.4 × 10⁻⁴) = 3.85\npH = 3.85 + log(2.50/7.50) = 3.85 − 0.48 = 3.38'
    },
    // ===================== New practice questions =====================
    {
      type: 'math',
      source: 'New · lecture slide 11',
      q: 'What is the pH of a solution made by mixing equal volumes of 0.25 M NH₃ and 0.10 M NH₄Cl? (Kb of NH₃ = 1.8 × 10⁻⁵)',
      correct: 9.65,
      unit: '(pH)',
      tolerance: 0.01,
      difficulty: 'M',
      hint: 'Mixing equal volumes halves both concentrations, so the ratio is unchanged. [OH⁻] = Kb × [NH₃]/[NH₄⁺].',
      explanation: 'After mixing: [NH₃] = 0.125 M, [NH₄⁺] = 0.050 M (ratio 2.5, same as 0.25/0.10)\nKb = [NH₄⁺][OH⁻]/[NH₃] → [OH⁻] = Kb × [NH₃]/[NH₄⁺] = 1.8 × 10⁻⁵ × 2.5 = 4.5 × 10⁻⁵ M\npOH = −log(4.5 × 10⁻⁵) = 4.35\npH = 14.00 − 4.35 = 9.65\n(Without NH₄Cl, 0.25 M NH₃ has pH 11.33 — the common ion lowers it.)'
    },
    {
      type: 'math',
      source: 'New',
      q: 'A 1.00-L buffer contains 0.700 M CH₃CO₂H and 0.600 M CH₃CO₂⁻ (pH 4.68). What is the pH after 0.0500 mol of solid NaOH is dissolved in it? Assume no volume change. (Ka = 1.8 × 10⁻⁵)',
      correct: 4.74,
      unit: '(pH)',
      tolerance: 0.005,
      difficulty: 'M',
      hint: 'Stoichiometry first: OH⁻ converts CH₃CO₂H into CH₃CO₂⁻. Then Henderson–Hasselbalch.',
      explanation: 'CH₃CO₂H + OH⁻ → CH₃CO₂⁻ + H₂O (goes to completion)\nAcid: 0.700 − 0.0500 = 0.650 mol\nBase: 0.600 + 0.0500 = 0.650 mol\npH = pKa + log(0.650/0.650) = 4.74 + 0 = 4.74\nThe pH rose only 0.06 even though 0.05 mol of strong base was added (the same base in 1 L of water would give pH 12.70).'
    },
    {
      type: 'math',
      source: 'New',
      q: 'How many grams of sodium acetate, NaCH₃CO₂ (82.03 g/mol), must be dissolved in 500. mL of 0.200 M CH₃CO₂H to make a buffer with pH 5.00? (Ka = 1.8 × 10⁻⁵; assume no volume change)',
      correct: 14.8,
      unit: 'g',
      tolerance: 0.02,
      difficulty: 'M',
      hint: '[base]/[acid] = Ka/[H₃O⁺] = 10^(pH − pKa).',
      explanation: '[H₃O⁺] = 10⁻⁵·⁰⁰ = 1.0 × 10⁻⁵ M\n[base]/[acid] = Ka/[H₃O⁺] = 1.8 × 10⁻⁵ / 1.0 × 10⁻⁵ = 1.80\nmol acid = 0.500 L × 0.200 M = 0.100 mol\nmol acetate needed = 1.80 × 0.100 = 0.180 mol\nmass = 0.180 mol × 82.03 g/mol = 14.8 g\nCheck: pH 5.00 is above pKa 4.74, so base > acid ✔'
    },
    {
      type: 'math',
      source: 'New',
      q: 'What is the pH at the equivalence point when 25.0 mL of 0.100 M formic acid, HCO₂H (Ka = 1.8 × 10⁻⁴), is titrated with 0.100 M NaOH?',
      correct: 8.22,
      unit: '(pH)',
      tolerance: 0.01,
      difficulty: 'H',
      hint: 'At equivalence only HCO₂⁻ remains. Find its concentration in the TOTAL volume, then use Kb = Kw/Ka.',
      explanation: 'mol HCO₂H = 0.0250 L × 0.100 M = 2.50 × 10⁻³ mol → needs 25.0 mL NaOH; total volume 50.0 mL\n[HCO₂⁻] = 2.50 × 10⁻³ mol / 0.0500 L = 0.0500 M\nKb = Kw/Ka = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁴ = 5.6 × 10⁻¹¹\n[OH⁻] = √(5.6 × 10⁻¹¹ × 0.0500) = 1.67 × 10⁻⁶ M\npOH = 5.78 → pH = 14.00 − 5.78 = 8.22 (above 7, as expected for weak acid + strong base)'
    },
    {
      type: 'mcq',
      source: 'New',
      q: '100. mL of 0.100 M NH₃ is titrated with 0.100 M HCl; the equivalence-point pH is 5.28. Which indicator is the best choice?',
      choices: ['Phenolphthalein (8.2–10.0)', 'Thymolphthalein (9.4–10.6)', 'Methyl red (4.4–6.2)', 'Alizarin yellow (10.1–12.0)'],
      correct: 2,
      difficulty: 'M',
      explanation: 'The indicator’s colour-change range must contain the equivalence-point pH (5.28) on the steep part of the curve. Methyl red (4.4–6.2) does. ✔\nPhenolphthalein and thymolphthalein would change while the solution is still in the NH₃/NH₄⁺ buffer region (pH 8–10) — far before equivalence. Alizarin yellow changes above 10, basically at the start.'
    },
    {
      type: 'mcq',
      source: 'New',
      q: 'AgCl has Ksp = 1.8 × 10⁻¹⁰ and Ag₂CrO₄ has Ksp = 1.1 × 10⁻¹². Which has the greater molar solubility in pure water?',
      choices: [
        'AgCl, because its Ksp is larger',
        'Ag₂CrO₄, because Ksp = 4s³ gives s = 6.5 × 10⁻⁵ M versus 1.3 × 10⁻⁵ M for AgCl',
        'They are equally soluble',
        'They cannot be compared without knowing the volume of water'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'Different formula types → calculate s; don’t compare Ksp directly.\nAgCl (AB): s = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ M\nAg₂CrO₄ (A₂B): s = ∛(1.1 × 10⁻¹² / 4) = ∛(2.75 × 10⁻¹³) = 6.5 × 10⁻⁵ M\nAg₂CrO₄ is about 5 times more soluble despite its smaller Ksp. ✔ (Molar solubility is per liter, so the volume of water is irrelevant.)'
    },
    {
      type: 'math',
      source: 'New',
      q: 'Silver phosphate, Ag₃PO₄, has Ksp = 8.9 × 10⁻¹⁷. What is its molar solubility in pure water?',
      correct: 4.26e-5,
      unit: 'M',
      tolerance: 0.03,
      difficulty: 'H',
      hint: 'Ag₃PO₄ ⇌ 3 Ag⁺ + PO₄³⁻: four ions → Ksp = (3s)³(s) = 27s⁴.',
      explanation: 'Ag₃PO₄(s) ⇌ 3 Ag⁺ + PO₄³⁻ → [Ag⁺] = 3s, [PO₄³⁻] = s\nKsp = (3s)³(s) = 27s⁴ = 8.9 × 10⁻¹⁷\ns⁴ = 8.9 × 10⁻¹⁷ / 27 = 3.30 × 10⁻¹⁸\ns = (3.30 × 10⁻¹⁸)^¼ = 4.3 × 10⁻⁵ M\n(Take the 4th root as √√ on a calculator, or use x^0.25.)'
    },
    {
      type: 'mcq',
      source: 'New',
      q: 'Which salt becomes noticeably MORE soluble when HNO₃ is added to its saturated solution?',
      choices: ['AgCl', 'PbI₂', 'CaCO₃', 'AgBr'],
      correct: 2,
      difficulty: 'M',
      explanation: 'CO₃²⁻ is the conjugate base of a weak acid (HCO₃⁻), so added H₃O⁺ removes it: CO₃²⁻ + H₃O⁺ → HCO₃⁻ + H₂O (and on to H₂CO₃ → CO₂ + H₂O). Removing a product pulls CaCO₃(s) ⇌ Ca²⁺ + CO₃²⁻ to the right — the sinkhole chemistry. ✔\nCl⁻, I⁻ and Br⁻ are conjugate bases of STRONG acids; acid can’t protonate them, so AgCl, PbI₂ and AgBr are unaffected.'
    },
    {
      type: 'mcq',
      source: 'New',
      q: 'A solution is 0.010 M in both Ag⁺ and Pb²⁺. Solid NaCl is added slowly. Which chloride precipitates first, and at what [Cl⁻] does it begin to form? (Ksp AgCl = 1.8 × 10⁻¹⁰; Ksp PbCl₂ = 1.7 × 10⁻⁵)',
      choices: ['PbCl₂, at [Cl⁻] = 1.7 × 10⁻³ M', 'AgCl, at [Cl⁻] = 1.8 × 10⁻⁸ M', 'PbCl₂, at [Cl⁻] = 4.1 × 10⁻² M', 'AgCl, at [Cl⁻] = 1.3 × 10⁻⁵ M'],
      correct: 1,
      difficulty: 'H',
      explanation: 'Find the [Cl⁻] at which each Q reaches Ksp:\nAgCl: [Cl⁻] = Ksp/[Ag⁺] = 1.8 × 10⁻¹⁰ / 0.010 = 1.8 × 10⁻⁸ M\nPbCl₂: [Cl⁻] = √(Ksp/[Pb²⁺]) = √(1.7 × 10⁻⁵ / 0.010) = 4.1 × 10⁻² M\nThe salt needing the smaller [Cl⁻] precipitates first: AgCl at 1.8 × 10⁻⁸ M. ✔\nC is when PbCl₂ starts (later). A forgets the square root. D is √Ksp(AgCl), the solubility in pure water — it ignores the 0.010 M Ag⁺ already present.'
    },
    {
      type: 'mcq',
      source: 'New',
      q: 'Equal volumes (50.0 mL each) of 2.0 × 10⁻⁴ M AgNO₃ and 2.0 × 10⁻⁴ M NaCl are mixed. Will AgCl (Ksp = 1.8 × 10⁻¹⁰) precipitate?',
      choices: ['No — Q = 1.0 × 10⁻⁸ is less than Ksp', 'Yes — Q = 1.0 × 10⁻⁸ is greater than Ksp', 'Yes — Q = 4.0 × 10⁻⁸ is greater than Ksp', 'No — Q equals Ksp, so the solution is just saturated'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Dilute first: the total volume doubles, so [Ag⁺] = [Cl⁻] = 1.0 × 10⁻⁴ M\nQ = [Ag⁺][Cl⁻] = (1.0 × 10⁻⁴)² = 1.0 × 10⁻⁸\nQ (1.0 × 10⁻⁸) > Ksp (1.8 × 10⁻¹⁰) → AgCl precipitates. ✔\nC forgets the dilution (uses 2.0 × 10⁻⁴ for both). A has the comparison backwards.'
    },
    {
      type: 'math',
      source: 'New · lecture slides 119–122 (corrected)',
      q: 'What is the solubility of AgCl, in grams per liter, in 0.010 M NH₃(aq)? Use Knet = Ksp × Kf = (1.8 × 10⁻¹⁰)(1.6 × 10⁷) = 2.9 × 10⁻³ for AgCl(s) + 2 NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻, and 143.32 g/mol for AgCl.',
      correct: 0.07,
      unit: 'g/L',
      tolerance: 0.05,
      difficulty: 'H',
      hint: 'Knet = x²/(0.010 − 2x)². Take the square root of both sides to get a linear equation.',
      explanation: 'ICE: [NH₃] = 0.010 − 2x; [Ag(NH₃)₂⁺] = [Cl⁻] = x\nKnet = x² / (0.010 − 2x)² = 2.9 × 10⁻³ (the NH₃ term is squared — coefficient 2)\n√ both sides: x / (0.010 − 2x) = 0.0539\nx = 5.39 × 10⁻⁴ − 0.108x → 1.108x = 5.39 × 10⁻⁴ → x = 4.9 × 10⁻⁴ M\nSolubility = 4.9 × 10⁻⁴ mol/L × 143.32 g/mol = 0.070 g/L\nCompare pure water: √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ M = 0.0019 g/L — the NH₃ ligand makes AgCl ~36× more soluble.\n(Lecture slides 121–122 leave the denominator unsquared, getting 0.0032 M, and then print 0.046 g for 0.0032 × 143.32, which is really 0.46 g. The correct answer is 0.070 g/L.)'
    },
    {
      type: 'essay',
      source: 'New',
      q: 'ESSAY: Explain what a buffer is and how it works, using the acetic acid/acetate system. (a) Write the reactions that consume added H₃O⁺ and added OH⁻ and explain why they go to completion. (b) State the Henderson–Hasselbalch equation and explain what determines a buffer’s pH and why diluting a buffer does not change its pH. (c) Explain how you would choose a weak acid to prepare a buffer of a given pH. (d) Distinguish buffer capacity from buffer pH and describe what happens when the capacity is exceeded.',
      answer: 'A buffer is a solution that resists changes in pH when small amounts of strong acid or strong base are added. It contains a weak acid and its conjugate base (or a weak base and its conjugate acid) in significant amounts, and the two components do not react with each other. It is an application of the common-ion effect.\n(a) In the acetic acid/acetate buffer, added base is consumed by the acid: CH₃CO₂H + OH⁻ → CH₃CO₂⁻ + H₂O (K = 1/Kb ≈ 1.8 × 10⁹). Added acid is consumed by the conjugate base: CH₃CO₂⁻ + H₃O⁺ → CH₃CO₂H + H₂O (K = 1/Ka ≈ 5.6 × 10⁴). Both K values are huge, so these reactions go essentially to completion: a strong acid or base is replaced by the weak acid or weak base of the pair.\n(b) pH = pKa + log([CH₃CO₂⁻]/[CH₃CO₂H]). The pH depends only on the strength of the acid (pKa) and the ratio of conjugate base to acid. Small additions change that ratio only slightly (e.g., 0.600/0.700 → 0.599/0.701 leaves the pH at 4.68), so the pH barely moves. Diluting with water divides both concentrations by the same factor, so the ratio, and therefore the pH, is unchanged.\n(c) Choose the conjugate pair whose pKa is within about ±1 of the target pH (acetic acid, pKa 4.74, for pH 4.30), then set the ratio [base]/[acid] = 10^(pH − pKa) and convert to moles or grams (e.g., 0.100 mol acetate per 0.278 mol acetic acid for pH 4.30).\n(d) Buffer capacity is the amount of acid or base the buffer can absorb before losing its effectiveness. It depends on the absolute amounts of the two components and is greatest when [HA] = [A⁻] and both are large, whereas the pH depends only on their ratio. When added strong acid uses up all of the conjugate base (or added base uses up all of the weak acid), the buffer is destroyed and the leftover strong acid or base sends the pH sharply down or up.',
      keyPoints: [
        'Definition: resists pH change; weak acid + its conjugate base (or weak base + conjugate acid), significant amounts, not reacting with each other',
        'Neutralization reactions HA + OH⁻ → A⁻ + H₂O and A⁻ + H₃O⁺ → HA + H₂O with huge K (complete)',
        'pH = pKa + log([base]/[acid]); pH set by pKa and the ratio; dilution leaves the ratio, and so the pH, unchanged',
        'Choose pKa within ±1 of the target pH, then set the ratio from HH',
        'Capacity depends on the absolute amounts (greatest when equal); exceeding it lets excess strong acid or base swing the pH'
      ],
      difficulty: 'H',
      explanation: 'A full-credit essay connects the common-ion effect, the two neutralization equations, the HH ratio and the distinction between pH (ratio) and capacity (amount).'
    },
    {
      type: 'essay',
      source: 'New',
      q: 'ESSAY: Describe the titration curve for 50.0 mL of 0.100 M acetic acid (Ka = 1.8 × 10⁻⁵) titrated with 0.100 M NaOH. Identify the starting point, the buffer region, the half-equivalence point, the equivalence point and the region past equivalence; explain how the pH is calculated in each region and why the equivalence-point pH is above 7. Contrast the curve with a strong acid–strong base titration, and explain how you would choose an indicator for each.',
      answer: 'The equivalence point comes at 50.0 mL of NaOH (5.00 mmol of acid needs 5.00 mmol of base).\nStart (0 mL): only the weak acid is present, so [H₃O⁺] = √(Ka·C) = √(1.8 × 10⁻⁵ × 0.100) = 1.3 × 10⁻³ M, pH ≈ 2.87.\nBuffer region (0–50 mL): OH⁻ converts CH₃CO₂H into CH₃CO₂⁻ completely, so both members of the pair are present. Do stoichiometry in moles, then pH = pKa + log(mol A⁻/mol HA). The pH rises only gradually.\nHalf-equivalence (25.0 mL): mol HA = mol A⁻, so pH = pKa = 4.74. This is how pKa is read from a curve.\nEquivalence (50.0 mL): all the acid is now acetate, 5.00 mmol in 100.0 mL = 0.0500 M. Acetate is a weak base that hydrolyzes (CH₃CO₂⁻ + H₂O ⇌ CH₃CO₂H + OH⁻) with Kb = Kw/Ka = 5.6 × 10⁻¹⁰, so [OH⁻] = √(Kb·C) = 5.3 × 10⁻⁶ M, pOH 5.28, pH ≈ 8.72. It is above 7 because the conjugate base of a weak acid produces OH⁻.\nAfter equivalence: excess OH⁻ controls the pH, e.g., at 60.0 mL [OH⁻] = 1.00 mmol/110 mL = 9.1 × 10⁻³ M, pH ≈ 11.96.\nContrast: a strong acid–strong base curve starts lower (pH 1.00 for 0.100 M HCl), has no buffer region, has a much taller vertical jump (≈ 3 to 11), and its equivalence point is exactly pH 7, because the salt (NaCl) does not hydrolyze.\nIndicators: choose one whose colour-change range (≈ pKa of the indicator ± 1) falls on the steep part of the curve at the equivalence pH. Phenolphthalein (8.2–10) suits the weak acid titration; an indicator such as methyl red, which changes in the buffer region, would give an end point far too early. For strong/strong, bromothymol blue (6–7.6) or the conventional phenolphthalein both change within a drop of equivalence.',
      keyPoints: [
        'Start: √(Ka·C) → pH ≈ 2.87',
        'Buffer region: stoichiometry then Henderson–Hasselbalch',
        'Half-equivalence at 25.0 mL: pH = pKa = 4.74',
        'Equivalence at 50.0 mL: 0.0500 M acetate, Kb = Kw/Ka, pH ≈ 8.72 (> 7 due to hydrolysis)',
        'After equivalence: excess OH⁻ ÷ total volume',
        'Strong/strong contrast: lower start, no buffer region, larger jump, pH 7 at equivalence',
        'Indicator range must bracket the equivalence pH: phenolphthalein for weak acid/strong base'
      ],
      difficulty: 'H',
      explanation: 'Graders look for the five regions with the right calculation for each, the hydrolysis explanation for pH > 7, the strong/strong contrast and the indicator rule.'
    },
    {
      type: 'short',
      source: 'New · lecture slide 40',
      q: 'Using the equilibria that connect CO₂ in the lungs to H₃O⁺ in the blood, explain why hyperventilating raises blood pH (respiratory alkalosis) and why breathing into a paper bag helps.',
      answer: 'Blood is buffered by H₂CO₃/HCO₃⁻, linked to the lungs by CO₂(g) ⇌ CO₂(aq); CO₂(aq) + H₂O ⇌ H₂CO₃; H₂CO₃ + H₂O ⇌ HCO₃⁻ + H₃O⁺. Hyperventilating exhales CO₂ faster than normal, lowering dissolved CO₂. By Le Chatelier each equilibrium shifts left to replace it, which consumes H₃O⁺, so [H₃O⁺] falls and the blood pH rises above 7.45 (alkalosis). Breathing into a paper bag makes you re-inhale the exhaled CO₂, raising dissolved CO₂, which pushes the equilibria back to the right and restores [H₃O⁺] and the normal pH.',
      keyPoints: [
        'Blood buffer is H₂CO₃/HCO₃⁻ (plus phosphate)',
        'CO₂(g) ⇌ CO₂(aq) ⇌ H₂CO₃ ⇌ HCO₃⁻ + H₃O⁺ chain',
        'Losing CO₂ shifts the chain left → less H₃O⁺ → pH above 7.45',
        'Re-breathing CO₂ shifts it right → pH back down'
      ],
      difficulty: 'M',
      explanation: 'This is Le Chatelier applied to a chain of coupled equilibria: remove a reactant at one end (CO₂) and the product at the other end (H₃O⁺) drops.'
    },
    {
      type: 'short',
      source: 'New · lecture slides 102–106, 124',
      q: 'Explain, with equations, why limestone (CaCO₃, Ksp ≈ 4.5 × 10⁻⁹) slowly dissolves in acidic rainwater to form sinkholes, while AgCl does not become more soluble in acid.',
      answer: 'CaCO₃(s) ⇌ Ca²⁺(aq) + CO₃²⁻(aq). Carbonate is the conjugate base of the weak acid HCO₃⁻, so H⁺ from acidic rain removes it: CO₃²⁻ + H⁺ → HCO₃⁻ (and HCO₃⁻ + H⁺ → H₂CO₃ → CO₂ + H₂O). Removing a product keeps Q below Ksp, so by Le Chatelier the dissolution equilibrium keeps shifting right and more CaCO₃ dissolves; over time underground limestone is hollowed out into caves that collapse as sinkholes. Cl⁻ is the conjugate base of a strong acid (HCl), so it has essentially no tendency to accept H⁺; adding acid does not remove Cl⁻ and AgCl(s) ⇌ Ag⁺ + Cl⁻ is unaffected.',
      keyPoints: [
        'CaCO₃(s) ⇌ Ca²⁺ + CO₃²⁻ dissolution equilibrium',
        'CO₃²⁻ is a basic anion: CO₃²⁻ + H⁺ → HCO₃⁻ removes it',
        'Le Chatelier: removing a product shifts dissolution right → more CaCO₃ dissolves',
        'Cl⁻ is the conjugate base of a strong acid → not protonated → AgCl solubility is pH-independent'
      ],
      difficulty: 'M',
      explanation: 'General rule: salts whose anion is the conjugate base of a weak acid (CO₃²⁻, F⁻, OH⁻, PO₄³⁻, S²⁻) dissolve more in acid; salts of Cl⁻, Br⁻, I⁻ and NO₃⁻ do not.'
    }
  ]
};
