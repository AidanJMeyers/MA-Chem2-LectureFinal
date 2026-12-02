import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic } from '../components/Visual.jsx';

// ---------------------------------------------------------------------------
// Small helpers for this chapter
// ---------------------------------------------------------------------------

/** Stacked nuclide symbol: mass number A over atomic number Z, then the symbol. */
function Nuc({ A, Z, s }) {
  return (
    <span className="inline-flex items-center align-middle mx-0.5">
      <span className="inline-flex flex-col items-end leading-none text-[0.62em] mr-px">
        <span>{A}</span>
        <span>{Z}</span>
      </span>
      <span>{s}</span>
    </span>
  );
}

const AX = '#334155';
const GRID = '#e2e8f0';
const DATA = '#0284c7';
const KEY = '#e11d48';
const OK = '#059669';
const VIO = '#7c3aed';

/** Where each decay mode moves a nuclide on an N-vs-Z grid. */
function DecayMoves({ maxWidth = 400 }) {
  const W = 400, H = 300;
  const X = (dz) => 70 + (dz + 3) * 52;
  const Y = (dn) => 262 - (dn + 3) * 46;
  const zs = [-3, -2, -1, 0, 1, 2];
  const ns = [-3, -2, -1, 0, 1, 2];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Decay moves on an N versus Z grid">
      <defs>
        <marker id="dm-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={AX} />
        </marker>
      </defs>
      {zs.map((z) => <line key={'vz' + z} x1={X(z)} x2={X(z)} y1={Y(-3)} y2={Y(2)} stroke={GRID} />)}
      {ns.map((n) => <line key={'hn' + n} y1={Y(n)} y2={Y(n)} x1={X(-3)} x2={X(2)} stroke={GRID} />)}
      {zs.map((z) => <text key={'tz' + z} x={X(z)} y={Y(-3) + 16} fontSize="10" textAnchor="middle" fill={AX}>{z === 0 ? 'Z' : z > 0 ? `Z+${z}` : `Z${z}`}</text>)}
      {ns.map((n) => <text key={'tn' + n} x={X(-3) - 8} y={Y(n) + 4} fontSize="10" textAnchor="end" fill={AX}>{n === 0 ? 'N' : n > 0 ? `N+${n}` : `N${n}`}</text>)}
      <text x={(X(-3) + X(2)) / 2} y={H - 4} fontSize="12" textAnchor="middle" fill={AX}>atomic number Z (protons) →</text>
      <text x={14} y={(Y(-3) + Y(2)) / 2} fontSize="12" textAnchor="middle" fill={AX} transform={`rotate(-90 14 ${(Y(-3) + Y(2)) / 2})`}>neutrons N →</text>
      {/* alpha */}
      <line x1={X(0)} y1={Y(0)} x2={X(-2) + 8} y2={Y(-2) - 7} stroke={KEY} strokeWidth="2.5" markerEnd="url(#dm-arrow)" />
      <circle cx={X(-2)} cy={Y(-2)} r="7" fill="white" stroke={KEY} strokeWidth="2" />
      <text x={X(-2) - 10} y={Y(-2) + 22} fontSize="11" fill={KEY} fontWeight="600" textAnchor="middle">α: Z−2, N−2 (A−4)</text>
      {/* beta minus */}
      <line x1={X(0)} y1={Y(0)} x2={X(1) - 7} y2={Y(-1) - 6} stroke={DATA} strokeWidth="2.5" markerEnd="url(#dm-arrow)" />
      <circle cx={X(1)} cy={Y(-1)} r="7" fill="white" stroke={DATA} strokeWidth="2" />
      <text x={X(1) + 12} y={Y(-1) + 20} fontSize="11" fill={DATA} fontWeight="600">β⁻: Z+1, N−1</text>
      <text x={X(1) + 12} y={Y(-1) + 33} fontSize="10" fill={DATA}>(A unchanged)</text>
      {/* positron / EC */}
      <line x1={X(0)} y1={Y(0)} x2={X(-1) + 7} y2={Y(1) + 6} stroke={OK} strokeWidth="2.5" markerEnd="url(#dm-arrow)" />
      <circle cx={X(-1)} cy={Y(1)} r="7" fill="white" stroke={OK} strokeWidth="2" />
      <text x={X(-1) - 10} y={Y(1) - 26} fontSize="11" fill={OK} fontWeight="600" textAnchor="middle">β⁺ or EC: Z−1, N+1</text>
      <text x={X(-1) - 10} y={Y(1) - 13} fontSize="10" fill={OK} textAnchor="middle">(A unchanged)</text>
      {/* parent + gamma */}
      <circle cx={X(0)} cy={Y(0)} r="9" fill={AX} />
      <text x={X(0) - 14} y={Y(0) + 4} fontSize="11" fill={AX} fontWeight="600" textAnchor="end">parent</text>
      <path d={`M${X(0) + 5},${Y(0) - 7} C ${X(0) + 20},${Y(0) - 50} ${X(0) + 55},${Y(0) - 30} ${X(0) + 9},${Y(0) - 3}`} fill="none" stroke={VIO} strokeWidth="1.8" />
      <text x={X(0) + 40} y={Y(0) - 44} fontSize="11" fill={VIO} fontWeight="600">γ: stays put</text>
      <text x={X(0) + 40} y={Y(0) - 31} fontSize="10" fill={VIO}>(A, Z unchanged)</text>
    </svg>
  );
}

/** Schematic band (belt) of stability, N vs Z, with the decay-mode regions. */
function BandOfStability({ maxWidth = 480 }) {
  const W = 480, H = 340, x0 = 60, y0 = 290, x1 = 460, y1 = 20;
  const X = (z) => x0 + (z / 100) * (x1 - x0);
  const Y = (n) => y0 - (n / 160) * (y0 - y1);
  const center = [[0, 0], [10, 10], [20, 21], [30, 34], [40, 50], [50, 66], [60, 82], [70, 100], [80, 120], [83, 126]];
  const w = (z) => 2 + z * 0.07;
  const upper = center.map(([z, n]) => `${X(z).toFixed(1)},${Y(n + w(z)).toFixed(1)}`);
  const lower = center.slice().reverse().map(([z, n]) => `${X(z).toFixed(1)},${Y(Math.max(0, n - w(z))).toFixed(1)}`);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Band of stability: neutrons versus protons">
      <defs>
        <marker id="bs-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={AX} />
        </marker>
      </defs>
      {[20, 40, 60, 80, 100].map((z) => <line key={'gz' + z} x1={X(z)} x2={X(z)} y1={y0} y2={y1} stroke={GRID} />)}
      {[40, 80, 120, 160].map((n) => <line key={'gn' + n} y1={Y(n)} y2={Y(n)} x1={x0} x2={x1} stroke={GRID} />)}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      {[0, 20, 40, 60, 80, 100].map((z) => <text key={'tz' + z} x={X(z)} y={y0 + 14} fontSize="10" textAnchor="middle" fill={AX}>{z}</text>)}
      {[0, 40, 80, 120, 160].map((n) => <text key={'tn' + n} x={x0 - 6} y={Y(n) + 4} fontSize="10" textAnchor="end" fill={AX}>{n}</text>)}
      <text x={(x0 + x1) / 2} y={y0 + 34} fontSize="12" textAnchor="middle" fill={AX}>number of protons, Z</text>
      <text x={18} y={(y0 + y1) / 2} fontSize="12" textAnchor="middle" fill={AX} transform={`rotate(-90 18 ${(y0 + y1) / 2})`}>number of neutrons, N</text>
      {/* N = Z line */}
      <line x1={X(0)} y1={Y(0)} x2={X(100)} y2={Y(100)} stroke={KEY} strokeDasharray="6 4" strokeWidth="1.5" />
      <text x={X(92)} y={Y(100) + 16} fontSize="11" fill={KEY}>N/Z = 1</text>
      {/* band */}
      <polygon points={[...upper, ...lower].join(' ')} fill="#fde68a" stroke="#d97706" strokeWidth="1" />
      <line x1={X(83)} y1={Y(126)} x2={X(95)} y2={Y(150)} stroke="#d97706" strokeDasharray="4 4" strokeWidth="3" />
      {/* ratio labels */}
      <text x={X(21)} y={Y(21) + 20} fontSize="10" fill={AX}>N/Z ≈ 1.0</text>
      <text x={X(41)} y={Y(50) + 22} fontSize="10" fill={AX}>≈ 1.25</text>
      <text x={X(81)} y={Y(120) + 26} fontSize="10" fill={AX}>≈ 1.5</text>
      {/* region labels */}
      <text x={X(3)} y={Y(118)} fontSize="11" fill={DATA} fontWeight="600">ABOVE the band: too many neutrons</text>
      <text x={X(3)} y={Y(118) + 14} fontSize="11" fill={DATA}>(N/Z too high) → β⁻ emission</text>
      <line x1={X(30)} y1={Y(98)} x2={X(36)} y2={Y(68)} stroke={DATA} strokeWidth="1.8" markerEnd="url(#bs-arrow)" />
      <text x={X(52)} y={Y(30)} fontSize="11" fill={OK} fontWeight="600">BELOW the band: too few neutrons</text>
      <text x={X(52)} y={Y(30) + 14} fontSize="11" fill={OK}>(N/Z too low) → β⁺ or electron capture</text>
      <line x1={X(64)} y1={Y(40)} x2={X(60)} y2={Y(70)} stroke={OK} strokeWidth="1.8" markerEnd="url(#bs-arrow)" />
      <text x={X(66)} y={Y(152)} fontSize="11" fill={KEY} fontWeight="600">Z &gt; 83: no stable nuclei → α</text>
    </svg>
  );
}

/** First-order decay: % remaining vs number of half-lives. */
function DecayCurve({ maxWidth = 460 }) {
  const W = 460, H = 300, x0 = 60, y0 = 250, x1 = 440, y1 = 30;
  const X = (n) => x0 + (n / 5) * (x1 - x0);
  const Y = (p) => y0 - (p / 100) * (y0 - y1);
  const pts = [];
  for (let n = 0; n <= 5.0001; n += 0.05) pts.push(`${X(n).toFixed(1)},${Y(100 * Math.pow(0.5, n)).toFixed(1)}`);
  const labels = ['100%', '50%', '25%', '12.5%', '6.25%', '3.1%'];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Radioactive decay curve">
      {[25, 50, 75].map((p) => <line key={'g' + p} x1={x0} x2={x1} y1={Y(p)} y2={Y(p)} stroke={GRID} />)}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      {[0, 1, 2, 3, 4, 5].map((n) => <text key={'x' + n} x={X(n)} y={y0 + 15} fontSize="10" textAnchor="middle" fill={AX}>{n}</text>)}
      {[0, 25, 50, 75, 100].map((p) => <text key={'y' + p} x={x0 - 6} y={Y(p) + 4} fontSize="10" textAnchor="end" fill={AX}>{p}</text>)}
      <text x={(x0 + x1) / 2} y={y0 + 34} fontSize="12" textAnchor="middle" fill={AX}>time, in half-lives (n = t / t½)</text>
      <text x={20} y={(y0 + y1) / 2} fontSize="12" textAnchor="middle" fill={AX} transform={`rotate(-90 20 ${(y0 + y1) / 2})`}>% of nuclide remaining</text>
      <polyline points={pts.join(' ')} fill="none" stroke={DATA} strokeWidth="2.5" />
      {[0, 1, 2, 3, 4, 5].map((n) => (
        <g key={'p' + n}>
          <line x1={X(n)} x2={X(n)} y1={y0} y2={Y(100 * Math.pow(0.5, n))} stroke={KEY} strokeDasharray="3 3" />
          <circle cx={X(n)} cy={Y(100 * Math.pow(0.5, n))} r="4.5" fill="white" stroke={KEY} strokeWidth="2" />
          <text x={n === 5 ? X(n) - 4 : X(n) + 6} y={Y(100 * Math.pow(0.5, n)) - 9} fontSize="10" fill={KEY} fontWeight="600" textAnchor={n === 5 ? 'end' : 'start'}>{labels[n]}</text>
        </g>
      ))}
      <text x={X(2.2)} y={Y(88)} fontSize="11" fill={AX} fontWeight="600">fraction left = (½)ⁿ</text>
      <text x={X(2.2)} y={Y(88) + 15} fontSize="10" fill="#64748b">same shape for every nuclide — only t½ changes</text>
    </svg>
  );
}

/** Binding energy per nucleon vs mass number (approximate literature values). */
function BindingCurve({ maxWidth = 480 }) {
  const W = 480, H = 320, x0 = 60, y0 = 270, x1 = 460, y1 = 24;
  const X = (a) => x0 + (a / 250) * (x1 - x0);
  const Y = (e) => y0 - (e / 9.5) * (y0 - y1);
  const data = [[2, 1.11], [3, 2.57], [4, 7.07], [6, 5.33], [7, 5.61], [9, 6.46], [12, 7.68], [16, 7.98], [20, 8.03], [28, 8.45], [40, 8.55], [56, 8.79], [84, 8.72], [100, 8.6], [120, 8.5], [138, 8.39], [160, 8.2], [208, 7.87], [235, 7.59], [238, 7.57]];
  const pts = data.map(([a, e]) => `${X(a).toFixed(1)},${Y(e).toFixed(1)}`).join(' ');
  const lab = [[2, 1.11, '²H', 8, 4], [4, 7.07, '⁴He', -4, -8], [12, 7.68, '¹²C', 6, 16], [235, 7.59, '²³⁵U', -14, 18]];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Binding energy per nucleon curve">
      <defs>
        <marker id="bc-arrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={AX} />
        </marker>
      </defs>
      {[2, 4, 6, 8].map((e) => <line key={'g' + e} x1={x0} x2={x1} y1={Y(e)} y2={Y(e)} stroke={GRID} />)}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      {[0, 50, 100, 150, 200, 250].map((a) => <text key={'x' + a} x={X(a)} y={y0 + 15} fontSize="10" textAnchor="middle" fill={AX}>{a}</text>)}
      {[0, 2, 4, 6, 8].map((e) => <text key={'y' + e} x={x0 - 6} y={Y(e) + 4} fontSize="10" textAnchor="end" fill={AX}>{e}</text>)}
      <text x={(x0 + x1) / 2} y={y0 + 34} fontSize="12" textAnchor="middle" fill={AX}>mass number, A</text>
      <text x={20} y={(y0 + y1) / 2} fontSize="12" textAnchor="middle" fill={AX} transform={`rotate(-90 20 ${(y0 + y1) / 2})`}>binding energy per nucleon (MeV)</text>
      <rect x={X(52)} y={y1} width={X(64) - X(52)} height={y0 - y1} fill="#fef08a" opacity="0.7" />
      <polyline points={pts} fill="none" stroke={DATA} strokeWidth="2.5" />
      {data.map(([a, e], i) => <circle key={i} cx={X(a)} cy={Y(e)} r="2.8" fill={DATA} />)}
      <circle cx={X(56)} cy={Y(8.79)} r="6" fill="white" stroke={KEY} strokeWidth="2.5" />
      <text x={X(60)} y={Y(8.79) - 10} fontSize="11" fill={KEY} fontWeight="700">⁵⁶Fe ≈ 8.8 MeV — the peak (most stable)</text>
      {lab.map(([a, e, t, dx, dy]) => <text key={t} x={X(a) + dx} y={Y(e) + dy} fontSize="11" fill={AX}>{t}</text>)}
      <line x1={X(8)} y1={Y(3.2)} x2={X(48)} y2={Y(3.2)} stroke={OK} strokeWidth="2.5" markerEnd="url(#bc-arrow)" />
      <text x={X(10)} y={Y(3.2) - 8} fontSize="11" fill={OK} fontWeight="600">FUSION: light nuclei join →</text>
      <line x1={X(235)} y1={Y(5.2)} x2={X(72)} y2={Y(5.2)} stroke={VIO} strokeWidth="2.5" markerEnd="url(#bc-arrow)" />
      <text x={X(110)} y={Y(5.2) - 8} fontSize="11" fill={VIO} fontWeight="600">← FISSION: heavy nuclei split</text>
      <text x={X(80)} y={Y(1.6)} fontSize="10" fill="#64748b">Moving toward the peak from either side releases energy.</text>
    </svg>
  );
}

export default {
  id: 25,
  label: 'Ch 25',
  longLabel: 'Chapter 25',
  title: 'Nuclear Chemistry',
  subtitle: 'Isotopes, radioactive decay, nuclear stability, half-life & dating, binding energy, fission & fusion, radiation and its uses',
  objective:
    'Chapter 25 moves from the electrons to the nucleus: how protons and neutrons make up isotopes, why some nuclei are unstable, the five ways they decay (α, β⁻, γ, positron emission and electron capture), and how to balance nuclear equations by conserving mass number and atomic number. The final asks you to write and complete nuclear equations, predict decay modes from the n/p ratio and the band of stability, do first-order half-life and dating calculations, calculate mass defect and binding energy with E = Δmc², and explain fission, fusion, penetrating power and the uses of radioisotopes.',
  blocks: [
    // -----------------------------------------------------------------------
    {
      id: 'atoms-isotopes',
      title: 'Atoms, nucleons, isotopes & nuclide notation',
      subtitle: 'Counting protons, neutrons and electrons; average atomic mass',
      images: [
        {
          src: 'ch25_nuclear/25a_atomic_composition_slide004.png',
          alt: 'Atomic composition slide: proton +1 charge 1.007 amu, electron negative 0.0005 amu, neutron no charge 1.009 amu',
          caption: 'Lecture slide 4 — the three subatomic particles: charge and mass.'
        },
        {
          src: 'ch25_nuclear/25a_isotopes_boron_slide005.png',
          alt: 'Isotopes slide: boron-10 with 5 protons and 5 neutrons, boron-11 with 5 protons and 6 neutrons, written in nuclide notation',
          caption: 'Lecture slide 5 — isotopes: same Z, different A (boron-10 vs boron-11).'
        }
      ],
      content: (
        <>
          <p>
            Every atom is a tiny, dense <strong>nucleus</strong> surrounded by a cloud of electrons. Ordinary chemistry (everything
            from Ch 14 to Ch 19) only shuffles the <em>electrons</em>. Nuclear chemistry is about the nucleus itself, so the first
            skill is knowing exactly what is in it. The nucleus holds <strong>protons</strong> (charge +1) and <strong>neutrons</strong>
            (no charge). Together they are called <strong>nucleons</strong>. Electrons are almost massless by comparison: a proton is
            about 1836 times heavier than an electron.
          </p>
          <Table
            headers={['Particle', 'Charge', 'Mass (amu)', 'Where', 'Symbol in nuclear equations']}
            rows={[
              ['Proton', '+1', '1.007', 'nucleus', '¹₁p  (same as ¹₁H, a hydrogen nucleus)'],
              ['Neutron', '0', '1.009', 'nucleus', '¹₀n'],
              ['Electron', '−1', '0.0005 (≈ 1/1836 of a proton)', 'outside the nucleus', '⁰₋₁e']
            ]}
          />
          <p>
            Three numbers describe a nucleus. The <strong>atomic number, Z</strong>, is the number of protons. Z is the element’s ID
            card: every carbon atom has Z = 6, and if Z changes, the element changes. You read Z off the periodic table. The{' '}
            <strong>mass number, A</strong>, is the total count of protons + neutrons. It is a whole number and it is <em>not</em> on
            the periodic table; you get it from the name (carbon-14 → A = 14). The <strong>neutron number, N</strong>, is what is
            left: N = A − Z. A specific nucleus with a particular Z and A is called a <strong>nuclide</strong>.
          </p>
          <Eq label="nuclide notation">
            <Nuc A="A" Z="Z" s="X" /> &nbsp; e.g. <Nuc A="14" Z="6" s="C" /> = carbon-14 = C-14 = ¹⁴C
          </Eq>
          <Eq>N = A − Z &nbsp;&nbsp;|&nbsp;&nbsp; electrons = Z − (ion charge)</Eq>
          <p>
            <strong>Isotopes</strong> are atoms of the same element (same Z) with different numbers of neutrons, so different A.
            Boron-10 (5 p, 5 n) and boron-11 (5 p, 6 n) are isotopes. Because they have the same number of electrons, isotopes behave
            the same way in chemical reactions. Their nuclei can behave very differently, though: ¹²C is stable for ever, while ¹⁴C is
            radioactive. That is why this chapter cares so much about which isotope you have.
          </p>
          <Worked
            title="Worked example — count the particles in ⁵⁶Fe³⁺"
            steps={[
              'Z for Fe from the periodic table = 26 → 26 protons.',
              'A = 56 (the superscript) → N = A − Z = 56 − 26 = 30 neutrons.',
              'A neutral Fe atom would have 26 electrons. The 3+ charge means 3 electrons were LOST: 26 − 3 = 23 electrons.',
              'Check a negative ion the same way: ³²S²⁻ has Z = 16 → 16 p, 32 − 16 = 16 n, and 16 + 2 = 18 electrons (a 2− ion GAINED two).'
            ]}
            answer="⁵⁶Fe³⁺: 26 protons, 30 neutrons, 23 electrons"
          />
          <Callout kind="warn" title="Three numbers students mix up">
            <strong>Mass number</strong> (A, whole number, counts nucleons: 56 for iron-56) ≠ <strong>isotopic mass</strong> (measured
            mass of that one isotope in amu: 55.93494 for ⁵⁶Fe) ≠ <strong>average atomic mass</strong> (the weighted average of all the
            isotopes that is printed on the periodic table: 55.845 for Fe). The charge of an ion changes only the electron count, never
            the protons or neutrons.
          </Callout>
          <p>
            <strong>Average atomic mass.</strong> The mass on the periodic table is a weighted average: each isotope’s mass counts in
            proportion to how common it is (its natural abundance). Convert percents to decimal fractions first; the fractions must add
            to 1.
          </p>
          <Eq label="average atomic mass">average atomic mass = Σ (fractional abundance × isotopic mass)</Eq>
          <Worked
            title="Worked example — the average atomic mass of boron"
            given="¹⁰B = 10.0129 amu, 19.9 %; ¹¹B = 11.0093 amu, 80.1 %"
            steps={[
              'Convert percents to fractions: 0.199 and 0.801 (they add to 1.000 ✓).',
              '¹⁰B contribution: 0.199 × 10.0129 amu = 1.9926 amu',
              '¹¹B contribution: 0.801 × 11.0093 amu = 8.8184 amu',
              'Sum: 1.9926 + 8.8184 = 10.811 amu. Sanity check: the answer is closer to 11 because ¹¹B is the more abundant isotope.'
            ]}
            answer="Average atomic mass of B = 10.81 amu (matches the periodic table)"
          />
          <Worked
            title="Worked example — working backwards to a percent abundance (copper)"
            given="⁶³Cu = 62.9296 amu, ⁶⁵Cu = 64.9278 amu, average = 63.546 amu"
            steps={[
              'Let x = fraction of ⁶³Cu; then the fraction of ⁶⁵Cu = 1 − x (only two isotopes).',
              '62.9296x + 64.9278(1 − x) = 63.546',
              '64.9278 − 1.9982x = 63.546 → 1.9982x = 1.3818',
              'x = 0.6915 → 69.15 % ⁶³Cu and 30.85 % ⁶⁵Cu. Check: the average (63.546) is closer to 63 than 65, so ⁶³Cu should be the majority ✓.'
            ]}
            answer="⁶³Cu ≈ 69.15 %"
          />
          <Mnemonic title="A, Z and N" means="A = protons + neutrons (whole nucleus); Z = protons only (identifies the element); N = A − Z.">
            A is the whole package — the full junk in the trunk, protons AND neutrons. Z is just the protons, the part that decides
            who you are (change Z and you’re literally a different element). Neutrons are whatever’s left when you take the pros out
            of the package: N = A − Z. Electrons? They don’t even count toward the weight — they’re the clingy hangers-on outside.
          </Mnemonic>
          <ExamTip>
            The Ch 25 study guide opens with exactly these skills: count protons/neutrons/electrons from a periodic table, define an
            isotope, read and write nuclide notation, and use average atomic mass in a calculation. No past exam or quiz in this course
            covered Ch 25, so expect these as quick multiple-choice or short calculation items on the final.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'nuclear-vs-chemical',
      title: 'Radioactivity & how nuclear reactions differ from chemical reactions',
      subtitle: 'What changes when the nucleus, not the electrons, reacts',
      images: [
        {
          src: 'ch25_nuclear/25b_rutherford_soddy_nuclear_reaction_slide013.png',
          alt: 'Nuclear Reactions slide: Rutherford and Soddy proposed radioactivity is the natural change of an isotope of one element into an isotope of a different element; radium-226 gives an alpha particle and radon-222 with mass and atomic numbers balanced',
          caption: 'Lecture slide 13 — radioactivity changes one element into another (Ra-226 → α + Rn-222).'
        },
        {
          src: 'ch25_nuclear/25b_fission_vs_chemical_energy_slide071.png',
          alt: 'Slide: during fission some mass is converted to energy, E = mc squared; each mole of U-235 that fissions produces about 1.7 x 10^13 J, while a very exothermic chemical reaction produces 10^6 J per mole',
          caption: 'Lecture slide 71 — nuclear energy changes dwarf chemical ones (≈10¹³ vs ≈10⁶ J/mol).'
        }
      ],
      content: (
        <>
          <p>
            <strong>Radioactivity</strong> is the spontaneous emission of particles (such as α or β particles) or high-energy
            electromagnetic radiation (γ rays) by the nuclei of certain atoms. A nucleus that does this is <strong>radioactive</strong>,
            and that nuclide is called a <strong>radionuclide</strong> (or radioisotope). The nucleus that decays is the{' '}
            <strong>parent</strong>; the nucleus left behind is the <strong>daughter</strong>.
          </p>
          <Table
            headers={['Who / when', 'What they found (slides 7–9, 13)']}
            rows={[
              ['Becquerel (1896)', 'Uranium minerals give off penetrating rays all the time, with no outside energy source (“uranic rays”) — not phosphorescence.'],
              ['Marie & Pierre Curie', 'The rays come from specific elements, not just uranium; she named the effect “radioactivity” and discovered polonium and radium (about 1 g of radium from 7 tons of ore).'],
              ['Rutherford & Soddy (1902)', 'Radioactivity is the natural change of an isotope of one element into an isotope of a DIFFERENT element. Rutherford also classified the rays as α, β and γ.']
            ]}
          />
          <p>
            That last row is the big idea. In a chemical reaction atoms are only rearranged: the carbon you start with is still carbon at
            the end. In a nuclear reaction the number of protons can change, so one element becomes another. This change of element is
            called <strong>transmutation</strong>.
          </p>
          <Table
            headers={['', 'Chemical reaction', 'Nuclear reaction']}
            rows={[
              ['Particles involved', 'Valence electrons (bonds break and form)', 'Protons and neutrons in the nucleus'],
              ['Elements', 'Same elements on both sides — atoms are just rearranged', 'Elements can change (transmutation)'],
              ['Isotopes', 'All isotopes of an element react the same way', 'Isotopes behave very differently (¹²C stable, ¹⁴C radioactive)'],
              ['Energy per mole', '≈ 10² – 10³ kJ (up to ≈ 10⁶ J/mol)', '≈ 10¹¹ – 10¹³ J/mol (U-235 fission ≈ 1.7 × 10¹³ J/mol)'],
              ['What changes the rate', 'Temperature, concentration, catalysts, pressure', 'Nothing external — rate depends only on the amount of the nuclide (first order); T, P, catalysts and chemical form have no effect'],
              ['Mass', 'Conserved (the change is far too small to measure)', 'A measurable amount of mass turns into energy, E = Δmc²'],
              ['How you balance', 'Atoms of each element and total charge', 'Mass number (A) and atomic number (Z)']
            ]}
          />
          <Worked
            title="Worked example — how much bigger is nuclear energy?"
            steps={[
              'Fission of 1 mol U-235 releases ≈ 1.7 × 10¹³ J (slide 71).',
              'A very exothermic chemical reaction releases ≈ 1 × 10⁶ J per mole.',
              'Ratio = 1.7 × 10¹³ J ÷ 1 × 10⁶ J = 1.7 × 10⁷.'
            ]}
            answer="Nuclear ≈ 10⁷ (ten million) times more energy per mole"
          />
          <p>
            <strong>What holds a nucleus together?</strong> Protons all carry + charge and repel each other strongly when squeezed that
            close. They are held together by the <strong>strong (nuclear) force</strong>, an attraction that acts between all nucleons
            but only over extremely short distances (about the width of a nucleus). Neutrons are the key stabilizers: they add strong-force
            attraction but have no charge, so they add “glue” without adding repulsion (slide 18). When the balance of attraction and
            repulsion is off, the nucleus is unstable and decays — that is the subject of the next blocks.
          </p>
          <Callout kind="info" title="Why temperature doesn’t matter here">
            A chemical rate depends on molecules colliding with enough energy (Arrhenius, Ch 14). Radioactive decay happens inside one
            nucleus at a time; the energies involved are millions of times larger than thermal energy, so heating, cooling, pressurizing
            or adding a catalyst has no effect on the decay rate. Locking a radioisotope inside a compound doesn’t change it either.
          </Callout>
          <Mnemonic title="Chemical vs nuclear" means="Chemical = electrons only, elements unchanged, ~10⁶ J/mol. Nuclear = nucleus, element changes, ~10¹³ J/mol, rate not affected by T.">
            Chemical reactions are just foreplay — only the outer clothes (the electrons) get touched, everybody leaves as the same
            element they came in as. Nuclear reactions go all the way into the nucleus: the element changes identity, the energy is ten
            million times bigger, and no amount of “warming things up” (temperature) or toys (catalysts) changes how fast it happens.
          </Mnemonic>
          <ExamTip>
            The study guide says “know the fundamental difference between ‘normal’ chemical reactions and nuclear reactions.” That is a
            ready-made short-answer or essay question: name what particles are involved, that elements change, the energy scale, and that
            nuclear rates ignore temperature and catalysts.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'decay-modes',
      title: 'The five decay modes — α, β⁻, γ, positron emission and electron capture',
      subtitle: 'What each one emits, what it does to A and Z, and how far it penetrates',
      images: [
        {
          src: 'ch25_nuclear/25c_modes_of_decay_table_slide017.png',
          alt: 'Modes of Radioactive Decay table showing alpha, beta, gamma, positron emission and electron capture with changes in A, Z and N/Z and an example equation for each',
          caption: 'Lecture slide 17 — the five decay modes with ΔA, ΔZ, the N/Z change and an example of each.'
        },
        {
          src: 'ch25_nuclear/25c_penetrating_ability_slide011.png',
          alt: 'Penetrating ability: alpha stopped by paper, beta stopped by 0.5 cm of lead, gamma needs 10 cm of lead; energy gamma > beta > alpha',
          caption: 'Lecture slide 11 — penetrating ability: paper stops α, a thin metal sheet stops β, γ needs ≈10 cm of lead.'
        }
      ],
      content: (
        <>
          <p>
            An unstable nucleus becomes more stable by throwing out a particle and/or energy. There are five processes you must know
            (study guide). For each one, know the symbol, what happens to A and Z, and what is going on inside the nucleus.
          </p>
          <Table
            headers={['Decay mode', 'Symbol', 'What it is', 'Charge / mass', 'Change in A', 'Change in Z', 'Inside the nucleus']}
            rows={[
              ['Alpha (α) emission', '⁴₂He or ⁴₂α', 'a helium-4 nucleus (2 p + 2 n)', '+2 / 4 amu (6.65 × 10⁻²⁴ g)', '−4', '−2', '2 protons + 2 neutrons leave together'],
              ['Beta (β⁻) emission', '⁰₋₁e or ⁰₋₁β', 'a fast electron created in the nucleus', '−1 / 0.00055 amu (9.11 × 10⁻²⁸ g)', '0', '+1', '¹₀n → ¹₁p + ⁰₋₁e  (neutron → proton)'],
              ['Gamma (γ) emission', '⁰₀γ', 'a high-energy photon (light)', '0 / 0', '0', '0', 'an excited nucleus drops to a lower energy state'],
              ['Positron (β⁺) emission', '⁰₊₁e or ⁰₊₁β', 'the antimatter twin of the electron', '+1 / same as e⁻', '0', '−1', '¹₁p → ¹₀n + ⁰₊₁e  (proton → neutron)'],
              ['Electron capture (EC)', '⁰₋₁e on the REACTANT side', 'nucleus pulls in an inner-shell (1s) electron', '—', '0', '−1', '¹₁p + ⁰₋₁e → ¹₀n  (proton → neutron)']
            ]}
          />
          <p className="font-semibold mt-2">Example equation for each (from the slides):</p>
          <Eq label="α">
            <Nuc A="238" Z="92" s="U" /> → <Nuc A="234" Z="90" s="Th" /> + <Nuc A="4" Z="2" s="He" />
          </Eq>
          <Eq label="β⁻">
            <Nuc A="228" Z="88" s="Ra" /> → <Nuc A="228" Z="89" s="Ac" /> + <Nuc A="0" Z="−1" s="e" />
          </Eq>
          <Eq label="γ" note="* = excited nucleus; the ‘m’ in technetium-99m means metastable, a long-lived excited state that only emits γ.">
            <Nuc A="234" Z="90" s="Th*" /> → <Nuc A="234" Z="90" s="Th" /> + <Nuc A="0" Z="0" s="γ" />
          </Eq>
          <Eq label="β⁺">
            <Nuc A="30" Z="15" s="P" /> → <Nuc A="30" Z="14" s="Si" /> + <Nuc A="0" Z="+1" s="e" />
          </Eq>
          <Eq label="EC" note="An X-ray is given off afterwards as an outer electron drops into the hole left in the 1s shell.">
            <Nuc A="92" Z="44" s="Ru" /> + <Nuc A="0" Z="−1" s="e" /> → <Nuc A="92" Z="43" s="Tc" />
          </Eq>
          <Callout kind="warn" title="Positron emission and electron capture are two DIFFERENT processes">
            Slide 16 says positron emission “arises from electron capture” and repeats the β⁻ line (n → e + p) at the bottom. Don’t let
            that confuse you. Both processes turn a proton into a neutron, so both lower Z by 1 and leave A unchanged, and both happen to
            proton-rich nuclei. The difference is where the electron-type particle appears: in <strong>positron emission</strong> a
            positron (⁰₊₁e) is a <em>product</em> (p → n + e⁺); in <strong>electron capture</strong> an ordinary electron (⁰₋₁e) is a{' '}
            <em>reactant</em> (p + e⁻ → n).
          </Callout>
          <Callout kind="info" title="Where does a β⁻ electron come from?">
            Not from the electron cloud. It is created in the nucleus when a neutron turns into a proton. That is why the atomic number goes
            up by 1 (one more proton) while A stays the same (still the same number of nucleons).
          </Callout>
          <Worked
            title="Worked example — write the equation for each named decay"
            steps={[
              <>α decay of polonium-210: <Nuc A="210" Z="84" s="Po" /> → <Nuc A="4" Z="2" s="He" /> + <Nuc A="206" Z="82" s="Pb" /> (A: 210 = 4 + 206; Z: 84 = 2 + 82; Z = 82 is Pb)</>,
              <>β⁻ decay of carbon-14: <Nuc A="14" Z="6" s="C" /> → <Nuc A="14" Z="7" s="N" /> + <Nuc A="0" Z="−1" s="e" /> (A same; Z: 6 = 7 + (−1))</>,
              <>Positron emission by carbon-11: <Nuc A="11" Z="6" s="C" /> → <Nuc A="11" Z="5" s="B" /> + <Nuc A="0" Z="+1" s="e" /> (Z: 6 = 5 + 1)</>,
              <>Electron capture by beryllium-7: <Nuc A="7" Z="4" s="Be" /> + <Nuc A="0" Z="−1" s="e" /> → <Nuc A="7" Z="3" s="Li" /> (Z: 4 + (−1) = 3)</>,
              <>γ emission by technetium-99m: <Nuc A="99m" Z="43" s="Tc" /> → <Nuc A="99" Z="43" s="Tc" /> + <Nuc A="0" Z="0" s="γ" /> (nothing changes but the energy)</>
            ]}
            answer="Write the decay particle, then make the top numbers and bottom numbers add up"
          />
          <p>
            <strong>How radiation interacts with matter.</strong> As radiation passes through matter it knocks electrons off atoms,
            leaving ions behind. <strong>Ionizing power</strong> is how much of that damage it does along its path.{' '}
            <strong>Penetrating power</strong> is how far it gets before it is stopped. The two run in opposite directions. The big, slow,
            doubly charged α particle smashes into everything near it, so it ionizes intensely but loses its energy almost immediately. A γ
            photon has no charge and no mass, interacts rarely, and travels a long way.
          </p>
          <Table
            headers={['Radiation', 'Penetrating power', 'What stops it (shielding)', 'Ionizing power', 'Main hazard']}
            rows={[
              ['α', 'lowest — a few cm of air', 'a sheet of paper, clothing, the dead outer layer of skin', 'highest', 'INSIDE the body (inhaled radon, swallowed α emitters)'],
              ['β (β⁻ or β⁺)', 'medium — mm to cm of tissue', 'a thin sheet of metal: a few mm of aluminum, or ≈ 0.5–1 cm of lead (slide 11)', 'medium', 'skin and eyes; inside the body'],
              ['γ', 'highest', '≈ 10 cm of lead, or thick concrete — and even then it is only reduced', 'lowest', 'from OUTSIDE the body — passes through tissue']
            ]}
          />
          <Eq>Penetrating power: γ ≫ β &gt; α &nbsp;&nbsp;|&nbsp;&nbsp; Ionizing power: α &gt; β &gt; γ &nbsp;&nbsp;|&nbsp;&nbsp; Energy (slide 11): γ &gt; β &gt; α</Eq>
          <Mnemonic title="Alpha emission (A − 4, Z − 2)" means="α = ⁴₂He: mass number drops by 4, atomic number drops by 2.">
            Alpha decay is the nucleus taking a massive dump: the turd is a whole helium nucleus, ⁴₂He. Afterwards it’s 4 pounds lighter
            (A − 4) and 2 protons dumber (Z − 2). Biggest turd in the bathroom, so it’s also the one that can’t get past a sheet of toilet
            paper.
          </Mnemonic>
          <Mnemonic title="Beta-minus (A same, Z + 1)" means="β⁻: a neutron becomes a proton and shoots out an electron (⁰₋₁e); Z goes up by 1, A doesn’t change.">
            Beta-minus is a neutron that finally gets off: it shoots its little negative load (an electron, ⁰₋₁e) out of the nucleus and
            is left behind as a proton. No weight lost (A stays the same) — it’s just one notch more “up” (Z + 1).
          </Mnemonic>
          <Mnemonic title="Positron emission vs electron capture (both A same, Z − 1)" means="Both turn a proton into a neutron. Positron emission: e⁺ is a product. Electron capture: e⁻ is a reactant (captured).">
            A proton-heavy nucleus has two ways to turn a proton into a neutron: it can <strong>spit</strong> (positron emission — the
            positron ⁰₊₁e goes OUT on the product side) or it can <strong>swallow</strong> (electron capture — it gulps an inner-shell
            electron, ⁰₋₁e on the REACTANT side). Spit or swallow, same result: Z drops by 1 and A doesn’t budge.
          </Mnemonic>
          <Mnemonic title="Gamma (nothing changes; most penetrating)" means="γ is pure energy (⁰₀γ): A and Z unchanged; most penetrating, least ionizing; needs ~10 cm of lead.">
            Gamma is the nuclear fart: no mass, no charge, just energy the excited nucleus lets rip so it can relax — A and Z don’t change.
            And like the best farts it’s silent but deadly and goes straight through everything: paper, clothes, your coworkers. Only
            about 10 cm of lead keeps it in.
          </Mnemonic>
          <Mnemonic title="Penetrating vs ionizing power" means="Penetrating: γ ≫ β > α (paper / thin metal / thick lead). Ionizing: α > β > γ, so α is the most dangerous inside the body.">
            Paper, metal, a shit-ton of lead. Alpha is the big guy who can’t even get through a sheet of paper (worst penetrator) — but
            if you swallow or inhale it, it tears you up from the inside (best ionizer). Beta gets past the paper but a thin sheet of metal
            cockblocks it. Gamma goes all the way through, and you need a slab of lead to stop it.
          </Mnemonic>
          <ExamTip>
            The study guide lists all five processes by name and says you must know “what changes (or doesn’t change)” in each and be able
            to write the equations. It also lists penetrating power and “what is needed to shield from the 3 most common types of
            radiation” — paper (α), a thin sheet of metal (β), thick lead or concrete (γ).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'balancing-series',
      title: 'Balancing nuclear equations & decay series',
      subtitle: 'Conserve A and Z; find the missing particle, daughter or parent; count α and β steps',
      images: [
        {
          src: 'ch25_nuclear/25d_alpha_emission_balanced_slide014.png',
          alt: 'Alpha emission slide: radium-226 gives an alpha particle plus radon-222, with mass numbers 226 = 4 + 222 and atomic numbers 88 = 2 + 86; nucleons must be conserved',
          caption: 'Lecture slide 14 — balancing: the mass numbers and the atomic numbers each add up on both sides.'
        },
        {
          src: 'ch25_nuclear/25d_u238_decay_series_steps_slide029.png',
          alt: 'Radioactive decay series of uranium-238 plotted as mass number versus atomic number, with half-lives, and the first four steps written as alpha, beta, beta, alpha',
          caption: 'Lecture slide 29 — the U-238 → Pb-206 decay series; each α step lowers A by 4 and Z by 2, each β step raises Z by 1.'
        }
      ],
      content: (
        <>
          <p>
            Every nuclear equation obeys two bookkeeping rules. Nucleons are never created or destroyed, so the <strong>sum of the mass
            numbers (top numbers) is the same on both sides</strong>. Charge is conserved too, so the <strong>sum of the atomic numbers
            (bottom numbers) is the same on both sides</strong>. Ion charges and electron clouds are ignored. Once you know the missing
            A and Z, the Z tells you the element (from the periodic table).
          </p>
          <Eq label="conservation rules">Σ A (reactants) = Σ A (products) &nbsp;&nbsp;and&nbsp;&nbsp; Σ Z (reactants) = Σ Z (products)</Eq>
          <Table
            headers={['Particle', 'Symbol', 'A', 'Z']}
            rows={[
              ['alpha particle', '⁴₂He (⁴₂α)', '4', '2'],
              ['beta particle (electron)', '⁰₋₁e (⁰₋₁β)', '0', '−1'],
              ['positron', '⁰₊₁e (⁰₊₁β)', '0', '+1'],
              ['gamma ray', '⁰₀γ', '0', '0'],
              ['neutron', '¹₀n', '1', '0'],
              ['proton', '¹₁p = ¹₁H', '1', '1'],
              ['deuteron / triton', '²₁H / ³₁H', '2 / 3', '1']
            ]}
          />
          <Worked
            title="Case 1 — missing radiation particle: ²³⁹₉₄Pu → ²³⁵₉₂U + ?"
            steps={[
              'A: 239 = 235 + A → A = 4',
              'Z: 94 = 92 + Z → Z = 2',
              'A = 4, Z = 2 is a helium-4 nucleus.'
            ]}
            answer="? = ⁴₂He — an alpha particle (α decay)"
          />
          <Worked
            title="Case 2 — missing daughter nuclide: ¹³¹₅₃I → ? + ⁰₋₁e"
            steps={[
              'A: 131 = A + 0 → A = 131',
              'Z: 53 = Z + (−1) → Z = 54 (careful: you ADD 1 when the emitted particle carries −1)',
              'Z = 54 on the periodic table is xenon.'
            ]}
            answer="? = ¹³¹₅₄Xe"
          />
          <Worked
            title="Case 3 — missing parent nuclide: ? → ²²²₈₆Rn + ⁴₂He"
            steps={[
              'A: A = 222 + 4 = 226',
              'Z: Z = 86 + 2 = 88',
              'Z = 88 is radium.'
            ]}
            answer="? = ²²⁶₈₈Ra"
          />
          <Worked
            title="Case 4 — bombardment (transmutation): ¹⁴₇N + ⁴₂He → ¹⁷₈O + ?"
            steps={[
              'A: 14 + 4 = 17 + A → A = 1',
              'Z: 7 + 2 = 8 + Z → Z = 1',
              'A = 1, Z = 1 is a proton (a hydrogen-1 nucleus). This is Rutherford’s first artificial transmutation.'
            ]}
            answer="? = ¹₁H (a proton)"
          />
          <Callout kind="warn" title="Balancing traps">
            (1) The element is fixed by Z, never by A — always look up the new Z. (2) A coefficient multiplies both numbers: 3 ¹₀n
            contributes A = 3 and Z = 0. (3) Negative subscripts: a β⁻ particle has Z = −1, so the daughter’s Z is one HIGHER than the
            parent’s. (4) γ rays and neutrinos don’t affect the balance; if both sums already work, the missing piece may be ⁰₀γ.
          </Callout>
          <p>
            <strong>Decay series.</strong> All nuclides with Z &gt; 83 are radioactive. Often the daughter of a decay is itself
            radioactive, so one decay follows another until a stable nuclide is finally reached. This chain is a{' '}
            <strong>decay series</strong>. The U-238 series takes 14 steps to reach stable lead-206. On the graph (slides 27–29), an α step
            moves the point 2 units left in Z and down 4 in A (or down 2 in N); a β⁻ step moves it 1 unit right in Z with A unchanged
            (N goes down 1). You do not need to memorize the series, only read the graph.
          </p>
          <Figure caption="How each decay mode moves a nuclide on an N-vs-Z plot. A decay-series graph is just a chain of these arrows.">
            <DecayMoves />
          </Figure>
          <Eq label="first 4 steps of the U-238 series (slide 29)">
            ²³⁸₉₂U →α ²³⁴₉₀Th →β ²³⁴₉₁Pa →β ²³⁴₉₂U →α ²³⁰₉₀Th → … → ²⁰⁶₈₂Pb
          </Eq>
          <Worked
            title="Worked example — how many α and β⁻ in the whole ²³⁸U → ²⁰⁶Pb series?"
            steps={[
              'Only α changes A. ΔA = 238 − 206 = 32 → number of α = 32 ÷ 4 = 8 α.',
              '8 α steps lower Z by 8 × 2 = 16: 92 − 16 = 76.',
              'But lead has Z = 82, which is 6 higher than 76. Each β⁻ raises Z by 1 → 6 β⁻.',
              'Check with a single “overall” equation: ²³⁸₉₂U → ²⁰⁶₈₂Pb + 8 ⁴₂He + 6 ⁰₋₁e. A: 206 + 32 + 0 = 238 ✓; Z: 82 + 16 − 6 = 92 ✓.',
              'Same method: ²³²Th → ²⁰⁸Pb: (232 − 208)/4 = 6 α; 90 − 12 = 78 → 4 β⁻. ²³⁵U → ²⁰⁷Pb: 7 α; 92 − 14 = 78 → 4 β⁻.'
            ]}
            answer="²³⁸U → ²⁰⁶Pb: 8 α and 6 β⁻"
          />
          <Mnemonic title="Counting a decay series" means="Number of α = ΔA ÷ 4 (only α changes A); then β⁻ count = how much Z must go back up.">
            Alphas first, betas clean up the mess: the alphas set the weight loss (ΔA ÷ 4 — only an alpha dump changes the mass number),
            and then however many protons you came up short, that’s how many betas it took to jerk Z back up to the right element.
          </Mnemonic>
          <ExamTip>
            The study guide lists all three versions explicitly: “given missing radiation particle, figure it out; given missing daughter
            nuclide, figure it out; given missing parent nuclide, figure it out.” It also says to know what a decay series is and to be
            able to interpret its graph (no memorizing). Practise all three cases until you can do them in 20 seconds.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'stability',
      title: 'Nuclear stability — the band of stability, n/p ratio & magic numbers',
      subtitle: 'Why some nuclei are stable, and how to predict how an unstable one will decay',
      images: [
        {
          src: 'ch25_nuclear/25e_valley_of_stability_slide020.png',
          alt: 'Valley of Stability graph of number of neutrons versus atomic number with stable nuclei: C-12 N/Z 1.00, Ru-100 N/Z 1.27, Hg-201 N/Z 1.51; for Z = 1 to 20 stable N/Z about 1, Z = 20 to 40 approaches 1.25, Z = 40 to 80 approaches 1.5, no stable nuclei above Z = 83',
          caption: 'Lecture slide 20 — the stable n/p ratio rises from ≈1 (light) to ≈1.25 to ≈1.5 (heavy); nothing above Z = 83 is stable.'
        },
        {
          src: 'ch25_nuclear/25e_band_decay_regions_slide021.png',
          alt: 'Band of stability with labeled regions: neutron-rich isotopes above the band decay by beta emission, heavy isotopes decay by alpha emission, neutron-poor isotopes below the band decay by positron emission or electron capture',
          caption: 'Lecture slide 21 — which side of the band a nuclide falls on predicts its decay mode.'
        }
      ],
      content: (
        <>
          <p>
            Of the thousands of possible combinations of protons and neutrons, only a few hundred are stable (the even/odd table on slide 23 counts 265). Whether a nucleus is stable
            depends on the balance between the strong force (attraction between all nucleons) and the electrical repulsion between
            protons. Neutrons add attraction without repulsion. As the number of protons grows, the repulsion grows faster, so heavier
            nuclei need proportionally MORE neutrons to stay together.
          </p>
          <p>
            If you plot N (neutrons) against Z (protons) for every stable nuclide, they fall in a narrow strip called the{' '}
            <strong>band (belt, zone or valley) of stability</strong>. The <strong>neutron-to-proton ratio (n/p or N/Z)</strong> is the
            main indicator of where a nuclide sits relative to that band.
          </p>
          <Table
            headers={['Atomic number', 'Stable n/p ratio', 'Examples (slide 20)']}
            rows={[
              ['Z ≤ 20', '≈ 1 : 1', '¹²C: 6/6 = 1.00; ⁴⁰Ca: 20/20 = 1.00'],
              ['Z ≈ 20 – 40', 'rises toward ≈ 1.25 : 1', '¹⁰⁰Ru: 56/44 = 1.27'],
              ['Z ≈ 40 – 80', 'rises toward ≈ 1.5 : 1', '²⁰¹Hg: 121/80 = 1.51'],
              ['Z > 83', 'no stable nuclei at all', 'everything past Bi is radioactive; ²⁰⁹Bi decays so slowly (t½ ≈ 2 × 10¹⁹ y) that it was long called stable, so ²⁰⁸Pb is the heaviest truly stable nucleus (slide 22)']
            ]}
          />
          <Figure caption="Schematic band of stability (shaded). It starts on the N = Z line and curves above it as Z increases. Arrows show which way each decay moves a nucleus back toward the band.">
            <BandOfStability />
          </Figure>
          <p>
            <strong>Even and odd numbers matter too.</strong> Nucleons are more stable in pairs, just as electrons are. Nuclei with an
            even number of protons AND an even number of neutrons are by far the most common stable nuclei; odd–odd nuclei are almost
            never stable.
          </p>
          <Table
            headers={['Z (protons)', 'N (neutrons)', 'Number of stable nuclides']}
            rows={[
              ['even', 'even', '157  ← most stable'],
              ['even', 'odd', '52 (slide 23 says 53)'],
              ['odd', 'even', '50'],
              ['odd', 'odd', '5 only: ²H, ⁶Li, ¹⁰B, ¹⁴N, ¹⁸⁰Ta']
            ]}
          />
          <p>
            <strong>Magic numbers.</strong> Nuclei with 2, 8, 20, 28, 50 or 82 protons or neutrons, or 126 neutrons, are especially
            stable. This is the nuclear version of a noble gas’s filled electron shell. “Doubly magic” nuclei (magic in both Z and N),
            such as ⁴He (2, 2), ¹⁶O (8, 8), ⁴⁰Ca (20, 20) and ²⁰⁸Pb (82, 126), are extra stable. Slide 25 pairs the magic numbers with
            elements: 2 He, 8 O, 20 Ca, 28 Ni, 50 Sn, 82 Pb.
          </p>
          <p className="font-semibold">Predicting the decay mode of an unstable nuclide</p>
          <Table
            headers={['Where it sits', 'Problem', 'Fix', 'Decay mode', 'Effect on n/p']}
            rows={[
              ['Above the band', 'too many neutrons (n/p too HIGH)', 'turn a neutron into a proton', 'β⁻ emission', 'decreases'],
              ['Below the band', 'too few neutrons (n/p too LOW)', 'turn a proton into a neutron', 'positron emission or electron capture (EC is more common for heavier nuclei)', 'increases'],
              ['Beyond Z = 83', 'simply too big', 'shed nucleons in chunks', 'α emission (often followed by β⁻ steps — a decay series)', 'α also nudges n/p up slightly, so slide 19 lists it as a slower fix for n/p too low']
            ]}
          />
          <Callout kind="tip" title="Shortcut that works on most exam questions">
            Compare the nuclide’s mass number with the element’s average atomic mass on the periodic table. The average sits near the
            stable isotopes. <strong>Heavier than the average → too many neutrons → β⁻</strong>. <strong>Lighter than the average → too
            few neutrons → positron emission or EC</strong>. Z &gt; 83 → α. It is a rule of thumb, but it works for the nuclides the
            course uses.
          </Callout>
          <Worked
            title="Worked example — predict the decay mode"
            steps={[
              <>¹⁴C: n/p = 8/6 = 1.33 (light nuclei want ≈ 1); 14 &gt; 12.01 → neutron-rich → β⁻: <Nuc A="14" Z="6" s="C" /> → <Nuc A="14" Z="7" s="N" /> + <Nuc A="0" Z="−1" s="e" /></>,
              <>¹¹C: n/p = 5/6 = 0.83; 11 &lt; 12.01 → proton-rich → β⁺ (or EC): <Nuc A="11" Z="6" s="C" /> → <Nuc A="11" Z="5" s="B" /> + <Nuc A="0" Z="+1" s="e" /></>,
              <>³²P: n/p = 17/15 = 1.13; 32 &gt; 30.97 → neutron-rich → β⁻: <Nuc A="32" Z="15" s="P" /> → <Nuc A="32" Z="16" s="S" /> + <Nuc A="0" Z="−1" s="e" /></>,
              <>¹⁸F: 18 &lt; 19.00 → proton-rich → β⁺ (this is the PET-scan isotope): <Nuc A="18" Z="9" s="F" /> → <Nuc A="18" Z="8" s="O" /> + <Nuc A="0" Z="+1" s="e" /></>,
              <>²²²Rn: Z = 86 &gt; 83 → α: <Nuc A="222" Z="86" s="Rn" /> → <Nuc A="218" Z="84" s="Po" /> + <Nuc A="4" Z="2" s="He" /></>
            ]}
            answer="Above band → β⁻ · below band → β⁺/EC · Z > 83 → α"
          />
          <Mnemonic title="Predicting decay from the band" means="n/p too high (above band) → β⁻; n/p too low (below band) → β⁺ or EC; Z > 83 → α.">
            Too many neutrons (above the band)? The nucleus is backed up — beta-minus lets one neutron blow its load and become a proton.
            Too few neutrons (below the band)? Spit or swallow — positron emission or electron capture turns a proton into a neutron. Too
            fat altogether (Z &gt; 83)? Take an alpha dump and lose 4 at a time. Fatter than the periodic-table average = β⁻; skinnier
            = β⁺ / EC.
          </Mnemonic>
          <Mnemonic title="Magic numbers & even–even pairing" means="Magic: 2, 8, 20, 28, 50, 82 (Z or N) and 126 (N only). Even–even nuclei: 157 stable; odd–odd: only 5.">
            Nucleons are swingers — they only feel stable in pairs: even–even gives 157 stable couples, odd–odd only 5 lonely singles.
            And the magic numbers are a dirty count: a 2-some, 8 inches, 20 minutes, 28 positions, 50 shades, 82 times a year — and 126
            is the neutrons-only after-party.
          </Mnemonic>
          <ExamTip>
            Study-guide items for this block: even numbers of protons (and especially protons AND neutrons) are favoured; n/p ≈ 1:1 for
            Z &lt; 20, rising to about 1.25 and then 1.5; interpret a graph of the zone of stability; and know the general rules for what
            decay to expect when the n/p ratio isn’t ideal. Expect “which decay is most likely for ___?” multiple choice.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'kinetics',
      title: 'Kinetics of radioactive decay — half-life, activity & first-order math',
      subtitle: 'Fraction remaining = (½)ⁿ, t½ = 0.693/k, ln(N/N₀) = −kt',
      images: [
        {
          src: 'ch25_nuclear/25f_kinetics_first_order_slide028.png',
          alt: 'Kinetics of Radioactive Decay slide: each radionuclide has a constant half-life, constant half-life follows first-order kinetics, and unlike chemical reactions the rate is not affected by temperature',
          caption: 'Lecture slide 28 — radioactive decay is first order with a constant half-life, and temperature does not affect it.'
        },
        {
          src: 'ch25_nuclear/25f_half_lives_table_slide031.png',
          alt: 'Table of selected nuclides and half-lives: Th-232 1.4 x 10^10 yr alpha, U-238 4.5 x 10^9 yr alpha, C-14 5715 yr beta, Rn-220 55.6 s alpha, Th-219 1.05 x 10^-6 s alpha',
          caption: 'Lecture slide 31 — half-lives range from microseconds to billions of years.'
        }
      ],
      content: (
        <>
          <p>
            Every radioactive nucleus has the same fixed chance of decaying in the next second, no matter how long it has already
            existed. So the number of decays per second is simply proportional to how many radioactive nuclei (N) are present. That is
            <strong> first-order kinetics</strong>, exactly the first-order rate law from Ch 14 with N in place of [A].
          </p>
          <Eq label="rate law (slide 30)">rate of decay = activity = kN &nbsp;&nbsp; (N = number of radioactive nuclei, k = decay constant)</Eq>
          <p>
            <strong>Activity</strong> is the number of decays (disintegrations) per unit time: counts per minute (cpm), disintegrations
            per minute (dpm), or becquerels (1 Bq = 1 decay/s). Because activity = kN, activity is proportional to the number of nuclei,
            so you can plug ratios of activities, masses or moles straight into the equations below in place of N/N₀.
          </p>
          <p>
            The <strong>half-life (t½)</strong> is the time it takes for half of the radioactive nuclei present to decay. For first-order
            processes it is constant: it does not depend on how much you start with. Short half-life = large k = many decays per second, so
            the sample is <strong>“hotter”</strong> (slide 30).
          </p>
          <Eq label="half-life (first order)">t½ = 0.693 / k &nbsp;&nbsp;&nbsp;&nbsp;(0.693 = ln 2)</Eq>
          <Eq label="integrated rate law">ln(N / N₀) = −kt &nbsp;&nbsp;⇔&nbsp;&nbsp; N = N₀ e^(−kt)</Eq>
          <Eq label="half-life count (study guide’s ‘new formula’)">fraction remaining = N / N₀ = (½)ⁿ, &nbsp; where n = t / t½ (number of half-lives)</Eq>
          <Table
            headers={['Half-lives elapsed (n)', 'Fraction remaining', '% remaining', '% decayed']}
            rows={[
              ['0', '1', '100 %', '0 %'],
              ['1', '1/2', '50 %', '50 %'],
              ['2', '1/4', '25 %', '75 %'],
              ['3', '1/8', '12.5 %', '87.5 %'],
              ['4', '1/16', '6.25 %', '93.75 %'],
              ['5', '1/32', '3.125 %', '96.9 %'],
              ['10', '1/1024', '≈ 0.1 %', '≈ 99.9 %']
            ]}
          />
          <Figure caption="Each half-life removes half of what is LEFT (not half of the original). The curve never reaches zero.">
            <DecayCurve />
          </Figure>
          <Worked
            title="Worked example 1 — whole number of half-lives (use (½)ⁿ)"
            given="100. mg of ³²P, t½ = 14.3 days. How much is left after 57.2 days?"
            steps={[
              'n = t / t½ = 57.2 d ÷ 14.3 d = 4.00 half-lives',
              'fraction remaining = (½)⁴ = 1/16 = 0.0625',
              'mass left = 0.0625 × 100. mg = 6.25 mg'
            ]}
            answer="6.25 mg of ³²P remains"
          />
          <Worked
            title="Worked example 2 — not a whole number of half-lives"
            given="10.0 mg of technetium-99m, t½ = 6.01 h. How much is left after 24.0 h?"
            steps={[
              'Route A: n = 24.0 ÷ 6.01 = 3.993; (½)^3.993 = 0.0628 (on a calculator: 0.5 ^ 3.993).',
              'Route B: k = 0.693 / 6.01 h = 0.1153 h⁻¹; ln(N/N₀) = −(0.1153 h⁻¹)(24.0 h) = −2.767; N/N₀ = e^(−2.767) = 0.0628.',
              'Mass left = 0.0628 × 10.0 mg = 0.628 mg (both routes agree).'
            ]}
            answer="≈ 0.628 mg (6.28 %) remains"
          />
          <Worked
            title="Worked example 3 — time for a given fraction to decay"
            given="How long until 90.0 % of a cobalt-60 sample (t½ = 5.27 y) has decayed?"
            steps={[
              'TRAP: 90.0 % decayed means 10.0 % REMAINS → N/N₀ = 0.100',
              'k = 0.693 / 5.27 y = 0.1315 y⁻¹',
              'ln(0.100) = −kt → −2.303 = −(0.1315 y⁻¹) t',
              't = 2.303 ÷ 0.1315 y⁻¹ = 17.5 y (check: about 3.3 half-lives, and (½)^3.3 ≈ 0.10 ✓)'
            ]}
            answer="t ≈ 17.5 years"
          />
          <Worked
            title="Worked example 4 — half-life from activity data"
            given="A sample’s activity falls from 8000 cpm to 1000 cpm in 30.0 days. What is t½?"
            steps={[
              'Activity ∝ N, so N/N₀ = 1000/8000 = 1/8',
              '1/8 = (½)³ → n = 3 half-lives',
              't½ = t / n = 30.0 d ÷ 3 = 10.0 days'
            ]}
            answer="t½ = 10.0 days"
          />
          <Callout kind="warn" title="Half-life traps">
            (1) “% decayed” vs “% remaining” — always convert to the fraction REMAINING before using (½)ⁿ or ln(N/N₀). (2) k and t must
            use the same time unit (h⁻¹ with h, y⁻¹ with y). (3) ln(N/N₀) is negative because N &lt; N₀; the minus sign in −kt cancels it,
            so t comes out positive. (4) After 2 half-lives you have ¼ left, not 0 — half of what’s LEFT decays each time.
          </Callout>
          <Mnemonic title="Half-life math" means="fraction remaining = (½)ⁿ with n = t/t½; each half-life halves what is left: ½, ¼, ⅛, 1/16…">
            A half-life is the morning after: every t½ you lose half of whatever dignity you had LEFT — ½, then ¼, then ⅛, then 1/16. Count
            your walks of shame, n = t ÷ t½, and what’s left is (½)ⁿ. You never quite hit zero, you just get really, really low.
          </Mnemonic>
          <Mnemonic title="t½ = 0.693 / k" means="First-order half-life t½ = 0.693/k (0.693 = ln 2); integrated law ln(N/N₀) = −kt.">
            The half-life constant starts with a 69, obviously — 0.693. Half-life = sixty-nine-three over k. And when it isn’t a neat
            number of half-lives, take the natural log of what you’ve got Now over what you started with: ln(N/N₀) = −kt (it’s
            negative because you always end up with less than you started with).
          </Mnemonic>
          <ExamTip>
            The study guide is specific: half-life concept and calculations, fraction remaining, time required for part of a sample to
            decay, the “new formula” (½)ⁿ = fraction remaining, and the first-order formulas t½ = 0.693/k and ln(N/N₀) = −kt (which you
            already used in kinetics). Exam 1 recycled exactly these first-order pieces — Q32 asked you to pick t½ = 0.693/k from a list
            and Q18 asked you to define half-life — so expect them again here, applied to nuclei.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'dating',
      title: 'Radiometric dating — carbon-14 and geologic clocks',
      subtitle: 'Using a known half-life to find an age',
      images: [
        {
          src: 'ch25_nuclear/25g_c14_formation_slide089.png',
          alt: 'Dating with Radioisotopes slide: carbon-14 is generated in the upper atmosphere by neutron bombardment, N-14 plus a neutron gives C-14 plus H-1, and enters the food chain through CO2 and photosynthesis',
          caption: 'Lecture slide 89 — ¹⁴C is made continuously in the upper atmosphere and enters living things via CO₂.'
        },
        {
          src: 'ch25_nuclear/25g_radiocarbon_ratio_limit_slide035.png',
          alt: 'Radiocarbon Dating slide: comparing the C-14/C-12 ratio in an artifact with the ratio in a living organism gives its age; the limit is 50,000 years, about 9 half-lives',
          caption: 'Lecture slide 35 — compare the ¹⁴C/¹²C ratio with a living organism’s; the method fails beyond ≈50,000 years.'
        }
      ],
      content: (
        <>
          <p>
            Because a radionuclide decays at a fixed, known rate that nothing can speed up or slow down, it works as a clock. If you know
            how much was present at the start (N₀) and you measure how much is left (N), the first-order equation gives the time that
            has passed.
          </p>
          <p>
            <strong>How carbon-14 dating works.</strong> Cosmic-ray neutrons hitting nitrogen in the upper atmosphere make ¹⁴C all the
            time. It is oxidized to ¹⁴CO₂, taken up by plants during photosynthesis, and passed up the food chain. Production and decay
            balance, so every living organism has the same, constant ¹⁴C/¹²C ratio, about 15 disintegrations per minute per gram of
            carbon. When the organism dies, it stops taking in carbon, and its ¹⁴C decays away with no replacement.
          </p>
          <Eq label="formation (atmosphere)">
            <Nuc A="14" Z="7" s="N" /> + <Nuc A="1" Z="0" s="n" /> → <Nuc A="14" Z="6" s="C" /> + <Nuc A="1" Z="1" s="H" />
          </Eq>
          <Eq label="decay (t½ = 5715 y)">
            <Nuc A="14" Z="6" s="C" /> → <Nuc A="14" Z="7" s="N" /> + <Nuc A="0" Z="−1" s="e" />
          </Eq>
          <Eq label="age">t = −ln(N/N₀) / k = ln(N₀/N) / k, &nbsp; k = 0.693 / 5715 y = 1.213 × 10⁻⁴ y⁻¹</Eq>
          <p className="text-sm">
            N/N₀ can be the ratio of activities (sample ÷ living), of ¹⁴C/¹²C ratios, or of masses — they are all proportional. The
            slides give the half-life as 5715 y (slides 31, 34, 90) and once as 5720 y (slide 33); either gives the same answer to 3
            significant figures, so use the value the question gives.
          </p>
          <Worked
            title="Worked example 1 — age from activity"
            given="A wooden artifact gives 4.7 dpm per gram of carbon; living wood gives 15.3 dpm/g. t½ = 5715 y."
            steps={[
              'N/N₀ = 4.7 / 15.3 = 0.307',
              'k = 0.693 / 5715 y = 1.213 × 10⁻⁴ y⁻¹',
              'ln(0.307) = −1.180 = −(1.213 × 10⁻⁴ y⁻¹) t',
              't = 1.180 ÷ 1.213 × 10⁻⁴ y⁻¹ = 9.73 × 10³ y'
            ]}
            answer="≈ 9.7 × 10³ years old (about 1.7 half-lives)"
          />
          <Worked
            title="Worked example 2 — a whole number of half-lives"
            given="Charcoal has a ¹⁴C/¹²C ratio that is 25.0 % of the living value."
            steps={[
              '25.0 % = ¼ = (½)² → n = 2 half-lives',
              't = 2 × 5715 y = 11 430 y'
            ]}
            answer="≈ 1.14 × 10⁴ years"
          />
          <Callout kind="info" title="Why the limit is about 50,000 years">
            After about 9 half-lives (9 × 5715 ≈ 51,000 y) only (½)⁹ ≈ 0.2 % of the original ¹⁴C is left, and its activity is lost in the
            background radiation (slide 35). Carbon dating also only works on things that were once alive and took in carbon from the air
            (wood, bone, cloth, charcoal), and it assumes the atmospheric ¹⁴C level was about the same in the past.
          </Callout>
          <p>
            <strong>Older things: geologic dating.</strong> Rocks are dated with long-lived parents. Potassium-40 (t½ ≈ 1.28 × 10⁹ y)
            becomes argon-40 by electron capture or positron emission (slide 91), and uranium-238 (t½ = 4.5 × 10⁹ y) ends as lead-206.
            Measure how much daughter has built up compared with the parent left.
          </p>
          <Eq label="slide 91">
            <Nuc A="40" Z="19" s="K" /> + <Nuc A="0" Z="−1" s="e" /> → <Nuc A="40" Z="18" s="Ar" /> &nbsp;&nbsp;&nbsp; <Nuc A="40" Z="19" s="K" /> → <Nuc A="40" Z="18" s="Ar" /> + <Nuc A="0" Z="+1" s="e" />
          </Eq>
          <Worked
            title="Worked example 3 — uranium–lead age of a rock"
            given="A rock holds 0.500 mol ²⁰⁶Pb for every 1.000 mol ²³⁸U. Assume all the Pb came from U decay. t½(²³⁸U) = 4.5 × 10⁹ y."
            steps={[
              'Each Pb atom was once a U atom, so the ORIGINAL uranium N₀ = U left + Pb formed = 1.000 + 0.500 = 1.500 mol.',
              'N/N₀ = 1.000 / 1.500 = 0.667 (TRAP: it is NOT 0.500/1.000)',
              'k = 0.693 / 4.5 × 10⁹ y = 1.54 × 10⁻¹⁰ y⁻¹',
              't = ln(1.500) / k = 0.405 / 1.54 × 10⁻¹⁰ y⁻¹ = 2.6 × 10⁹ y'
            ]}
            answer="≈ 2.6 × 10⁹ years"
          />
          <Mnemonic title="Carbon-14 dating" means="Living things keep ¹⁴C/¹²C constant; after death ¹⁴C decays (t½ ≈ 5715 y); useless beyond ≈50,000 y (~9 half-lives).">
            While you’re alive you keep topping yourself up with fresh ¹⁴C (you eat, you breathe, plants get it from CO₂). Once you’re dead
            you stop eating and your ¹⁴C slowly leaks out with a 5715-year half-life. Past about 50,000 years (≈ 9 half-lives) you’re too
            dead to date — even radiocarbon has standards.
          </Mnemonic>
          <ExamTip>
            Carbon-14 dating is the classic “time required” half-life problem the study guide asks for. Read carefully whether you are
            given an activity, a ratio or a percent, and whether it is the amount REMAINING (use directly) or the amount that has DECAYED
            (subtract from 100 % first).
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'binding-energy',
      title: 'Mass defect, binding energy & the binding-energy curve',
      subtitle: 'E = Δmc² with Δm in kg/mol; binding energy per nucleon measures stability',
      images: [
        {
          src: 'ch25_nuclear/25h_mass_defect_he4_slide044.png',
          alt: 'Mass Defect and Binding Energy slide: 2 H-1 plus 2 neutrons gives He-4; reactant mass 4.03298 amu, product 4.00260 amu, mass defect 0.03038 amu, binding energy 2.731 x 10^12 J/mol',
          caption: 'Lecture slide 44 — mass defect of ⁴He: 4.03298 − 4.00260 = 0.03038 amu → 2.731 × 10¹² J/mol.'
        },
        {
          src: 'ch25_nuclear/25h_binding_energy_curve_slide045.png',
          alt: 'The Curve of Binding Energy: binding energy per nucleon in MeV versus mass number, peaking near Fe-56 with most stable nuclides highlighted; fusion region to the left and fission region to the right',
          caption: 'Lecture slide 45 — binding energy per nucleon peaks near ⁵⁶Fe; fusion climbs from the left, fission from the right.'
        }
      ],
      content: (
        <>
          <p>
            Here is something strange: a helium-4 nucleus weighs <em>less</em> than the two protons and two neutrons that make it up.
            The “missing” mass is the <strong>mass defect</strong>. It did not vanish; when the nucleons came together it was converted
            into energy and released, according to Einstein’s E = mc². The energy released when a nucleus forms from its separate
            nucleons, which is also the energy you would have to put in to pull it apart again, is the <strong>binding energy (E_b)</strong>.
            The bigger the binding energy, the more tightly the nucleus is held together.
          </p>
          <Eq label="mass defect (study guide sign)">Δm = Σ m(products) − Σ m(reactants) &nbsp;&nbsp;(negative = mass lost)</Eq>
          <Eq label="binding energy" note="Δm MUST be in kg/mol so that kg·m²/s² = J; then E comes out in J/mol. A negative E means energy is released; quote binding energy as its magnitude.">
            E = Δm c², &nbsp; c = 2.998 × 10⁸ m/s
          </Eq>
          <Eq label="slide 42">1 amu of mass defect = 931.5 MeV &nbsp;&nbsp;|&nbsp;&nbsp; 1 MeV = 1.602 × 10⁻¹³ J</Eq>
          <Eq label="stability measure">binding energy per nucleon = E_b / A &nbsp;(A = number of nucleons)</Eq>
          <Callout kind="info" title="Why use the mass of a hydrogen ATOM (1.00783) instead of a bare proton?">
            Tabulated masses are for neutral atoms, which include electrons. Using ¹H atoms on the reactant side brings in exactly as many
            electrons as the product atom contains (⁴He has 2 electrons; 2 ¹H atoms bring 2), so the electron masses cancel.
          </Callout>
          <Worked
            title="Worked example 1 — binding energy of helium-4 (slide 44)"
            given="2 ¹₁H + 2 ¹₀n → ⁴₂He; ¹H = 1.00783, n = 1.00866, ⁴He = 4.00260 g/mol"
            steps={[
              'Reactant mass = 2(1.00783) + 2(1.00866) = 2.01566 + 2.01732 = 4.03298 g/mol',
              'Δm = products − reactants = 4.00260 − 4.03298 = −0.03038 g/mol',
              'Convert to kg/mol: −0.03038 g/mol × (1 kg / 1000 g) = −3.038 × 10⁻⁵ kg/mol',
              'E = Δmc² = (−3.038 × 10⁻⁵ kg/mol)(2.998 × 10⁸ m/s)² = (−3.038 × 10⁻⁵)(8.988 × 10¹⁶) = −2.731 × 10¹² J/mol',
              'Binding energy (magnitude) = 2.731 × 10¹² J per mole of He nuclei',
              'Per nucleon: 2.731 × 10¹² ÷ 4 = 6.83 × 10¹¹ J per mole of nucleons. In MeV: 0.03038 amu × 931.5 MeV/amu = 28.30 MeV per nucleus ÷ 4 = 7.07 MeV per nucleon.'
            ]}
            answer="E_b(⁴He) = 2.73 × 10¹² J/mol (7.07 MeV per nucleon)"
          />
          <Worked
            title="Worked example 2 — energy released by fission of U-235 (slide 43)"
            given="²³⁵₉₂U + ¹₀n → ¹⁴⁰₅₆Ba + ⁹³₃₆Kr + 3 ¹₀n; U 235.04392, n 1.00866, Ba 139.910581, Kr 92.931130 g/mol"
            steps={[
              'Reactants: 235.04392 + 1.00866 = 236.05258 g/mol',
              'Products: 139.910581 + 92.931130 + 3(1.00866) = 235.86769 g/mol',
              'Δm = 235.86769 − 236.05258 = −0.18489 g/mol = −1.8489 × 10⁻⁴ kg/mol',
              'E = (−1.8489 × 10⁻⁴ kg/mol)(2.998 × 10⁸ m/s)² = −1.662 × 10¹³ J/mol',
              'Energy released ≈ 1.66 × 10¹³ J per mole of U-235 — the “≈ 1.7 × 10¹³ J” quoted on slides 41 and 71.'
            ]}
            answer="≈ 1.66 × 10¹³ J released per mol U-235"
          />
          <Callout kind="danger" title="Typo on slide 43">
            Line (B) on slide 43 writes 0.18489 g/mol as “1.88489 × 10⁻⁴ kg/mol” and so gets 1.69403 × 10¹³ J/mol. The correct conversion
            is 1.8489 × 10⁻⁴ kg/mol, which gives 1.66 × 10¹³ J/mol. The method on the slide is right; only that digit is wrong.
          </Callout>
          <Callout kind="warn" title="Binding-energy traps">
            (1) Forgetting g → kg makes your answer 1000 times too big. (2) Square c (8.988 × 10¹⁶ m²/s²), not just c. (3) Keep enough
            decimal places in the masses: the mass defect is a small difference of large numbers. (4) Per nucleon means divide by A (4 for
            He), not by Z. (5) A negative Δm and E just mean energy was released; quote binding energy as a positive number.
          </Callout>
          <p>
            <strong>The binding-energy curve.</strong> Total binding energy gets bigger simply because big nuclei have more nucleons, so
            to compare nuclei fairly you divide by A. Binding energy per nucleon is the best single measure of stability: the higher it
            is, the more stable the nucleus. It rises steeply from ²H (≈ 1.1 MeV), with an unusually high point at ⁴He (doubly magic),
            peaks around ⁵⁶Fe (≈ 8.8 MeV — the most stable nuclei), then falls slowly to ≈ 7.6 MeV for ²³⁵U.
          </p>
          <Figure caption="Binding energy per nucleon vs mass number (approximate values). Any change that moves nuclei toward the peak — fusing light nuclei or splitting heavy ones — releases energy.">
            <BindingCurve />
          </Figure>
          <p>
            That shape explains why <strong>both</strong> fusion and fission release energy. Joining two very light nuclei (fusion) makes
            a product higher up the curve; splitting a very heavy nucleus (fission) gives two mid-sized products that are also higher up
            the curve. In both cases the products are more tightly bound than the reactants, and the difference comes out as energy.
          </p>
          <Mnemonic title="Mass defect" means="The nucleus weighs less than its separate nucleons; Δm × c² (Δm in kg/mol) = energy released = binding energy.">
            The mass defect is like weighing yourself after a really good dump — the whole is lighter than the parts that went in, and the
            missing mass came out as energy (E = Δmc²). Just remember to convert the turd from grams to kilograms before you multiply by c²,
            or you’ll be off by a factor of 1000.
          </Mnemonic>
          <Mnemonic title="Iron at the peak: fusion vs fission" means="BE per nucleon peaks at ⁵⁶Fe. Light nuclei release energy by fusing (moving right); heavy nuclei by splitting (moving left).">
            Iron-56 is at the top of the curve — everybody wants to end up there. The little guys get there by hooking up (fusion: two tiny
            nuclei banging so hard they merge), and the fat guys get there by breaking up (fission: one big nucleus splits into two). Both
            the hookup and the breakup release energy, because both end closer to the peak.
          </Mnemonic>
          <ExamTip>
            Study guide: “Mass defect — what it is and how to calculate (Δm = product masses − reactant masses)”; “Binding energy — what it
            is and how to calculate (E_b = (Δm)c², c = 2.998 × 10⁸ m/s), remember Δm must be in kg/mol”; and “binding energy per nucleon as
            an indicator of stability.” Expect a full calculation with a table of masses like slides 43–44.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'fission-fusion',
      title: 'Transmutation, fission (chain reactions & reactors) and fusion',
      subtitle: 'Making new nuclei on purpose, splitting heavy ones and fusing light ones',
      images: [
        {
          src: 'ch25_nuclear/25i_fission_chain_reaction_slide040.png',
          alt: 'Fission chain reaction diagram: a neutron strikes U-235, which splits into Kr-93 and Ba-140 and releases three neutrons, each of which splits another U-235 nucleus',
          caption: 'Lecture slide 40 — one neutron in, three out: each fission can trigger several more (a chain reaction).'
        },
        {
          src: 'ch25_nuclear/25i_reactor_core_control_rods_slide069.png',
          alt: 'Pressurized light water reactor core with fuel rods, control rods made of neutron-absorbing material, cold water in and hot water out',
          caption: 'Lecture slide 69 — reactor core: control rods absorb neutrons to control the rate of fission.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Artificial transmutation</strong> is turning one element into another on purpose by smashing particles into target
            nuclei. Charged projectiles (α particles, protons, heavier nuclei like ¹²C) must be accelerated to very high speed in a{' '}
            <strong>particle accelerator</strong> (linear accelerator or cyclotron) to overcome the repulsion of the positive target nucleus.
            Neutrons have no charge, so they need no acceleration.
          </p>
          <Table
            headers={['Reaction', 'Notes']}
            rows={[
              ['¹⁴₇N + ⁴₂He → ¹⁷₈O + ¹₁H', 'Rutherford (1919): first artificial transmutation, using α rays from radium'],
              ['²⁷₁₃Al + ⁴₂He → ³⁰₁₅P + ¹₀n', 'Irène Joliot-Curie & Frédéric Joliot: first artificially made radioactive isotope'],
              ['²³⁸₉₂U + ¹²₆C → ²⁴⁴₉₈Cf + 6 ¹₀n', 'heavy-ion bombardment in an accelerator (A: 250 = 244 + 6; Z: 98 = 98)'],
              ['³¹₁₅P + ¹₀n → ³²₁₅P + γ', 'an “n,γ reaction”: neutron in, γ out; A goes up by 1, Z unchanged → a heavier isotope of the same element. Medical radioisotopes are often made this way.'],
              ['²³⁸₉₂U + ¹₀n → ²³⁹₉₂U + γ; ²³⁹₉₂U → ²³⁹₉₃Np + ⁰₋₁β; ²³⁹₉₃Np → ²³⁹₉₄Pu + ⁰₋₁β', 'how transuranium elements (Z > 92) such as plutonium are made: n,γ capture followed by two β⁻ decays (slide 58)']
            ]}
          />
          <p>
            <strong>Nuclear fission</strong> is the splitting of a heavy nucleus into two medium-sized nuclei. Uranium-235 absorbs a slow
            neutron, becomes very unstable ²³⁶U, and splits, releasing 2–3 more neutrons and a huge amount of energy (≈ 1.7 × 10¹³ J/mol).
            Many different pairs of fragments are possible; one is:
          </p>
          <Eq label="slide 37">
            <Nuc A="235" Z="92" s="U" /> + <Nuc A="1" Z="0" s="n" /> → <Nuc A="140" Z="56" s="Ba" /> + <Nuc A="93" Z="36" s="Kr" /> + 3 <Nuc A="1" Z="0" s="n" /> + energy
          </Eq>
          <p>
            A <strong>chain reaction</strong> happens when a product of a reaction is also a reactant (slide 39). Here it is the neutron: one
            neutron starts a fission that releases about three, each of which can start another fission, so the reaction amplifies itself.
            Slide 61 breaks it into <em>initiation</em> (one ²³⁵U + n starts it), <em>propagation</em> (released neutrons cause more fissions)
            and <em>termination</em> (the fissionable material is used up, or neutrons escape or are absorbed). The{' '}
            <strong>critical mass</strong> is the minimum mass of fissionable material needed to sustain the chain reaction. With less
            (subcritical), too many neutrons escape through the surface. Far above it (supercritical), the rate grows explosively — a bomb.
          </p>
          <Callout kind="danger" title="Slide 38 has a typo">
            It says “²³⁵U most abundant isotope, non-fissionable.” The most abundant, non-fissionable isotope is <strong>²³⁸U</strong>
            (≈ 99.3 % of natural uranium). Only about 0.7 % is fissionable ²³⁵U, too little to keep a chain reaction going. Natural uranium
            is therefore <strong>enriched</strong> in ²³⁵U (to ≈ 3–5 % for power reactors), for example with gas centrifuges (slide 63).
          </Callout>
          <Table
            headers={['Reactor part', 'What it is', 'Job']}
            rows={[
              ['Fuel rods', 'long tubes of enriched uranium (UO₂) pellets', 'the fissionable fuel; each rod is subcritical by itself'],
              ['Control rods', 'neutron-absorbing material — boron (B) and/or cadmium (Cd)', 'soak up neutrons; pushed in to slow or stop the chain reaction, pulled out to speed it up'],
              ['Moderator', 'water (or graphite)', 'slows fast neutrons down so ²³⁵U can capture them; makes a controlled chain reaction possible'],
              ['Coolant / steam generator', 'pressurized water (PLWR = pressurized light-water reactor)', 'carries the heat away; makes steam that turns a turbine and generator'],
              ['Containment building', 'thick steel-reinforced concrete shell', 'keeps radiation in if something goes wrong']
            ]}
          />
          <p className="text-sm">
            Pros and cons (slides 64–65, 70): nuclear power gives about 20 % of U.S. electricity, uses about 50 kg of fuel versus 2 million
            kg of coal for the same output, and produces no SO₂ or CO₂. The concerns are a core meltdown if coolant is lost, long-lived
            highly radioactive waste, transporting that waste, and decommissioning old plants.
          </p>
          <Worked
            title="Worked example — complete a fission equation"
            given="²³⁵₉₂U + ¹₀n → ¹³⁷₅₂Te + ? + 2 ¹₀n"
            steps={[
              'A: 235 + 1 = 137 + A + 2(1) → A = 236 − 139 = 97',
              'Z: 92 + 0 = 52 + Z + 0 → Z = 40',
              'Z = 40 is zirconium.'
            ]}
            answer="? = ⁹⁷₄₀Zr"
          />
          <p>
            <strong>Nuclear fusion</strong> is the combination of light nuclei to make a heavier one (slide 49). It powers the Sun and
            the stars and is the basis of the hydrogen bomb. The most practical reaction for a reactor is deuterium + tritium:
          </p>
          <Eq label="D–T fusion (slide 50)">
            <Nuc A="2" Z="1" s="H" /> + <Nuc A="3" Z="1" s="H" /> → <Nuc A="4" Z="2" s="He" /> + <Nuc A="1" Z="0" s="n" />
          </Eq>
          <Table
            headers={['', 'Fission', 'Fusion']}
            rows={[
              ['What happens', 'heavy nucleus splits (with a neutron)', 'light nuclei combine'],
              ['Typical fuel', '²³⁵U, ²³⁹Pu', '²H, ³H (and ¹H in stars)'],
              ['Energy per gram', 'huge', 'even larger — several to ≈ 10 times fission per gram (slides 36, 49)'],
              ['Products', 'radioactive fission fragments (long-lived waste)', 'mostly ⁴He — less problematic'],
              ['Main hurdle', 'controlling the chain reaction, waste', 'needs millions of kelvin so the + nuclei collide fast enough to overcome their repulsion; plasma must be confined (tokamak, slide 51)'],
              ['Status', 'commercial power plants', 'experimental only']
            ]}
          />
          <Mnemonic title="Reactor parts" means="Control rods (B, Cd) absorb neutrons; moderator (water/graphite) slows neutrons; critical mass = minimum fuel to sustain the chain reaction.">
            A reactor is a controlled orgy of neutrons. The control rods (boron, cadmium) are the condoms — they absorb neutrons so things
            don’t get out of hand. The moderator (water) is the foreplay — it slows the neutrons down so they actually get absorbed by ²³⁵U.
            Critical mass is the minimum number of bodies in the room for the orgy to keep itself going.
          </Mnemonic>
          <ExamTip>
            The study guide asks only for the “general concept” of fission and of fusion, so expect definitions, a comparison, one
            equation to complete, and why fusion needs such high temperatures. The slides add chain reaction, critical mass, enrichment and
            the job of control rods and the moderator — all fair game for multiple choice or a short essay.
          </ExamTip>
        </>
      )
    },
    // -----------------------------------------------------------------------
    {
      id: 'radiation-uses',
      title: 'Detecting radiation, dose units, biological effects & uses of radioisotopes',
      subtitle: 'Geiger counters, rem and sieverts, why α is worst inside you, tracers, PET, therapy, food irradiation',
      images: [
        {
          src: 'ch25_nuclear/25j_biological_effects_factors_slide072.png',
          alt: 'Factors that determine the biological effects of radiation: energy, penetration (gamma much greater than beta greater than alpha), ionizing ability (alpha greater than beta greater than gamma), radioactive half-life, biological half-life, physical state',
          caption: 'Lecture slide 72 — six factors that set how much harm radiation does.'
        },
        {
          src: 'ch25_nuclear/25j_useful_radioisotopes_slide078.png',
          alt: 'Table of half-lives of useful radioisotopes: F-18 positron 110 minutes PET scans; P-32 beta 14.28 days leukemia therapy; Co-60 beta gamma 5.27 years cancer therapy; Tc-99m gamma 6.01 hours brain scans; I-123 gamma 13.2 hours thyroid therapy',
          caption: 'Lecture slide 78 — useful radioisotopes, their radiation, half-life and use.'
        }
      ],
      content: (
        <>
          <p>
            Radiation is harmful because it is <strong>ionizing</strong>: it knocks electrons out of molecules, making ions and highly
            reactive free radicals (in the body, mostly from water: H₂O → H₂O⁺ + e⁻, which leads to •OH). These attack DNA, proteins and
            cell membranes. Rapidly dividing cells (bone marrow, the lining of the gut, hair follicles, and cancer cells) are the most
            sensitive.
          </p>
          <p>
            <strong>Detecting radiation.</strong> Because radiation ionizes matter, detectors count the ions it makes. A{' '}
            <strong>Geiger–Müller counter</strong> is a tube of argon gas with a high voltage across it; each ray ionizes some Ar atoms, the
            freed electrons give a pulse of current, and the pulses are counted. A <strong>film-badge dosimeter</strong> uses the fact that
            radiation exposes photographic film. An electroscope discharges when radiation ionizes the air inside it (slides 46–48).
          </p>
          <Table
            headers={['What is measured', 'Units', 'Meaning']}
            rows={[
              ['Activity (decay rate)', 'becquerel (Bq); curie (Ci)', '1 Bq = 1 decay per second; 1 Ci = 3.7 × 10¹⁰ decays per second'],
              ['Absorbed dose', 'gray (Gy); rad', '1 Gy = 1 J of energy absorbed per kg of tissue; 1 rad = 0.01 Gy'],
              ['Biological (equivalent) dose', 'sievert (Sv); rem', 'absorbed dose × a quality factor (RBE) for how damaging that radiation is (≈ 1 for β and γ, up to ≈ 20 for α); rem = rad × RBE; 1 Sv = 100 rem']
            ]}
          />
          <p className="text-sm">
            The slides express exposure in rem and millirem. Average yearly exposure in the table on slide 92 is about 194 mrem per person,
            two-thirds of it natural (cosmic rays, the earth, radon, ¹⁴C and ⁴⁰K in your own body). A chest X-ray is about 8 mrem (slide 73).
          </p>
          <Table
            headers={['Short-term whole-body dose (rem)', 'Effect (slide 74)']}
            rows={[
              ['0 – 25', 'no detectable effect'],
              ['25 – 100', 'temporary drop in white-blood-cell count'],
              ['100 – 200', 'nausea, vomiting, longer-term drop in white blood cells'],
              ['200 – 300', 'vomiting, diarrhea, loss of appetite, listlessness'],
              ['300 – 600', 'vomiting, diarrhea, hemorrhaging; death in some cases'],
              ['above 600', 'death in nearly all cases']
            ]}
          />
          <p>
            <strong>What decides how much harm a dose does</strong> (slide 72): (1) the energy of the radiation; (2) how well it penetrates
            tissue (γ ≫ β &gt; α); (3) how strongly it ionizes (α &gt; β &gt; γ); (4) the radioactive half-life; (5) the biological
            half-life — how long the body keeps the element; (6) the physical state — a gas like radon can be breathed in, a solid usually
            can’t. That is why α emitters are fairly harmless outside the body (skin stops them) but the worst inside it: inhaled radon (the
            biggest single natural dose, ≈ 200 mrem/yr to the lungs) dumps all its α energy into lung tissue.
          </p>
          <p className="font-semibold">Medical uses</p>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li>
              <strong>Diagnostic tracers / imaging</strong> (slides 76, 80, 85): a radioisotope that collects in one organ shows up as a
              “hot spot.” A good imaging isotope has a <em>short half-life</em> (gone quickly), emits <em>γ</em> (or β) so it is low-ionizing
              and escapes the body to reach the detector, and concentrates in the target organ. Technetium-99m (γ only, t½ = 6.01 h) is the
              most widely used (heart, bone, brain scans). Others: ¹²³I/¹³¹I for the thyroid, ⁵⁹Fe for red blood cells, ⁵¹Cr to measure blood
              volume.
            </li>
            <li>
              <strong>PET (positron emission tomography)</strong> (slide 81): glucose tagged with ¹⁸F, a positron emitter (t½ = 110 min). Each
              positron meets an electron and the two annihilate into two γ rays travelling in opposite directions, which the scanner detects to
              map brain activity.
            </li>
            <li>
              <strong>Therapy</strong> (slides 75, 82–84): cancer cells divide fast and are more sensitive to radiation. γ rays from ⁶⁰Co aimed
              from outside (teletherapy); β⁻ from ¹³¹I, which the thyroid concentrates, to treat thyroid disease; seeds placed right at a tumor
              (brachytherapy); boron neutron-capture therapy: ¹⁰₅B + ¹₀n → ⁷₃Li + ⁴₂He + γ.
            </li>
          </ul>
          <p className="font-semibold">Non-medical uses (slides 86–88)</p>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>Smoke detectors:</strong> α particles from ²⁴¹Am ionize air so a small current flows; smoke blocks the ions and breaks the circuit, setting off the alarm.</li>
            <li><strong>Food irradiation:</strong> γ rays (often from ⁶⁰Co) kill bacteria, molds and insects so food keeps longer. The food does NOT become radioactive — γ rays don’t change the nuclei of the food.</li>
            <li><strong>Tracers in reactions</strong> (follow a “tagged” atom), <strong>neutron activation analysis</strong>, sterilizing male insects for pest control, authenticating art, industrial thickness gauges and pipeline weld checks, tracing fertilizer uptake in crops.</li>
          </ul>
          <Mnemonic title="Technetium-99m, the perfect tracer" means="Good diagnostic isotopes: short half-life, γ emitter (low ionizing), concentrate in the organ; ⁹⁹ᵐTc (6 h, γ) is the most used.">
            Technetium-99m is the perfect one-night stand of nuclear medicine: it shows up, goes straight to the organ you care about,
            lights it up (γ only — no messy particles left inside you), and it’s gone within a few half-lives of 6 hours. Long half-life and α
            emitters are the clingy exes you never want inside you.
          </Mnemonic>
          <ExamTip>
            The study guide focuses on how radiation interacts with matter (penetration and shielding), but the slides spend more than a dozen
            pages on detection, biological effects and uses. Expect a few “which isotope / which property / which use” multiple-choice
            questions: Tc-99m for imaging, ¹⁸F for PET, ¹³¹I for the thyroid, ⁶⁰Co for γ therapy and food irradiation, ²⁴¹Am in smoke
            detectors, and why α is most dangerous when ingested.
          </ExamTip>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Nucleon', def: 'A particle in the nucleus: a proton or a neutron.', tag: 'core', tagColor: 'sky' },
      { term: 'Atomic number (Z)', def: 'Number of protons; identifies the element (read from the periodic table).', tag: 'core', tagColor: 'sky' },
      { term: 'Mass number (A)', def: 'Protons + neutrons; a whole number. N = A − Z.' },
      { term: 'Nuclide / nuclide notation', def: 'A nucleus with a specific Z and A, written ᴬ_Z X (e.g. ¹⁴₆C).' },
      { term: 'Isotopes', def: 'Atoms of the same element (same Z) with different numbers of neutrons (different A).', tag: 'core', tagColor: 'sky' },
      { term: 'Average atomic mass', def: 'Abundance-weighted average of the isotopic masses; the number on the periodic table.' },
      { term: 'Radioactivity', def: 'Spontaneous emission of particles or high-energy radiation by unstable nuclei.' },
      { term: 'Parent / daughter nuclide', def: 'The nucleus that decays / the nucleus it becomes.' },
      { term: 'Alpha particle (α)', def: '⁴₂He nucleus; A −4, Z −2; least penetrating, most ionizing.', tag: 'decay', tagColor: 'red' },
      { term: 'Beta particle (β⁻)', def: '⁰₋₁e made when n → p + e⁻; A same, Z +1.', tag: 'decay', tagColor: 'red' },
      { term: 'Positron (β⁺)', def: '⁰₊₁e, antimatter electron; emitted when p → n + e⁺; A same, Z −1.', tag: 'decay', tagColor: 'red' },
      { term: 'Electron capture (EC)', def: 'Nucleus captures an inner-shell electron: p + e⁻ → n; A same, Z −1.', tag: 'decay', tagColor: 'red' },
      { term: 'Gamma ray (γ)', def: '⁰₀γ high-energy photon; no change in A or Z; most penetrating.', tag: 'decay', tagColor: 'red' },
      { term: 'Decay series', def: 'Chain of successive decays from a radioactive parent to a stable end (²³⁸U → ²⁰⁶Pb: 8 α, 6 β⁻).' },
      { term: 'Strong force', def: 'Very short-range attraction between all nucleons that holds the nucleus together.' },
      { term: 'Band of stability', def: 'Region of stable nuclei on an N-vs-Z plot; n/p ≈ 1 for Z ≤ 20 rising to ≈ 1.5; none stable above Z = 83.' },
      { term: 'Magic numbers', def: '2, 8, 20, 28, 50, 82 (Z or N) and 126 (N): especially stable nuclei.' },
      { term: 'Half-life (t½)', def: 'Time for half of the radioactive nuclei present to decay; constant for first-order decay.', tag: 'math', tagColor: 'violet' },
      { term: 'Activity', def: 'Decays per unit time (cpm, dpm, Bq); activity = kN, so it is proportional to N.' },
      { term: 'Mass defect (Δm)', def: 'Mass of products − mass of reactants (separate nucleons); the mass converted to energy.', tag: 'math', tagColor: 'violet' },
      { term: 'Binding energy', def: 'Energy released when a nucleus forms from its nucleons (= energy to pull it apart), E = Δmc²; per nucleon it measures stability.' },
      { term: 'Transmutation', def: 'Changing one element into another by a nuclear reaction (natural decay or bombardment).' },
      { term: 'Fission / fusion', def: 'Splitting a heavy nucleus (with a neutron) / combining light nuclei; both release energy.' },
      { term: 'Chain reaction & critical mass', def: 'Self-sustaining fission driven by released neutrons; critical mass is the minimum fuel needed to sustain it.' },
      { term: 'Control rods / moderator', def: 'B or Cd rods absorb neutrons to control the rate / water or graphite slows neutrons so they cause fission.' }
    ],
    laws: [
      { name: 'Nuclide notation & particle count', desc: 'ᴬ_Z X; protons = Z, neutrons N = A − Z, electrons = Z − ion charge' },
      { name: 'Average atomic mass', desc: 'average mass = Σ (fractional abundance × isotopic mass)' },
      { name: 'Conservation in nuclear equations', desc: 'Σ A (reactants) = Σ A (products) and Σ Z (reactants) = Σ Z (products)' },
      { name: 'Decay changes', desc: 'α: A −4, Z −2 · β⁻: A 0, Z +1 · γ: no change · β⁺: A 0, Z −1 · EC: A 0, Z −1' },
      { name: 'Rate law for decay (first order)', desc: 'rate = activity = kN' },
      { name: 'First-order half-life', desc: 't½ = 0.693 / k' },
      { name: 'Integrated rate law', desc: 'ln(N/N₀) = −kt  (N may be amount, mass or activity)' },
      { name: 'Half-life count', desc: 'fraction remaining = (½)ⁿ, n = t / t½' },
      { name: 'Mass defect', desc: 'Δm = Σ m(products) − Σ m(reactants)' },
      { name: 'Einstein / binding energy', desc: 'E = Δm c², Δm in kg/mol, c = 2.998 × 10⁸ m/s → J/mol' },
      { name: 'Energy conversions', desc: '1 amu of mass defect = 931.5 MeV; 1 MeV = 1.602 × 10⁻¹³ J' },
      { name: 'Binding energy per nucleon', desc: 'E_b ÷ A; maximum (≈ 8.8 MeV) at ⁵⁶Fe' },
      { name: 'Stable n/p ratio', desc: '≈ 1 for Z ≤ 20, → ≈ 1.25 (Z ≈ 40), → ≈ 1.5 (Z ≈ 80); no stable nuclei with Z > 83' },
      { name: 'Dose units', desc: '1 Bq = 1 decay/s; 1 Ci = 3.7 × 10¹⁰ Bq; 1 Gy = 1 J/kg = 100 rad; rem = rad × RBE; 1 Sv = 100 rem' }
    ],
    methods: [
      { name: 'Count protons, neutrons, electrons', expand: 'Z from table → N = A − Z → e = Z − charge', desc: 'Protons = Z (periodic table). Neutrons = A − Z. Electrons = Z for a neutral atom; subtract the + charge or add the − charge for an ion.' },
      { name: 'Average atomic mass (forward & reverse)', expand: 'Σ fraction × mass', desc: 'Forward: convert % to fractions, multiply each by its isotope mass, add. Reverse (two isotopes): let x and 1 − x be the fractions, set Σ = average, solve for x.' },
      { name: 'Complete a nuclear equation', expand: 'top sums → bottom sums → Z gives element', desc: '1) Missing A = (sum of A on the full side) − (known A on the other side). 2) Same for Z (watch −1 for β⁻). 3) Z → symbol from the periodic table; A = 0, Z = −1 is β⁻, A = 0, Z = +1 is β⁺, A = 4, Z = 2 is α, A = 1, Z = 0 is a neutron.' },
      { name: 'Count α and β in a decay series', expand: 'α = ΔA ÷ 4; then β fixes Z', desc: 'Number of α = (A_parent − A_final) ÷ 4. Z after the α steps = Z_parent − 2(#α). Number of β⁻ = Z_final − that value.' },
      { name: 'Predict the decay mode', expand: 'compare A with periodic-table mass; check Z > 83', desc: 'Z > 83 → α. Otherwise: n/p too high (mass number above the average atomic mass) → β⁻; n/p too low (mass number below the average) → β⁺ or EC.' },
      { name: 'Amount remaining after time t', expand: 'n = t / t½ → (½)ⁿ; or k = 0.693/t½ → ln(N/N₀) = −kt', desc: 'Whole number of half-lives: multiply N₀ by (½)ⁿ. Otherwise use k and ln(N/N₀) = −kt, then N = N₀ e^(−kt). Keep time units consistent.' },
      { name: 'Time to reach a fraction / dating', expand: 't = ln(N₀/N) / k', desc: 'Convert “% decayed” to fraction REMAINING. Find k = 0.693/t½. t = −ln(N/N₀)/k. For parent→daughter rocks, N₀ = parent left + daughter formed.' },
      { name: 'Half-life from data', expand: 'ratio → n → t½ = t/n', desc: 'If N/N₀ is a simple power of ½, count the half-lives. Otherwise k = −ln(N/N₀)/t, then t½ = 0.693/k.' },
      { name: 'Mass defect → binding energy', expand: 'Δm (g/mol) → kg/mol → × c² → ÷ A', desc: '1) Sum product and reactant masses (use ¹H atom masses). 2) Δm = products − reactants. 3) ÷ 1000 → kg/mol. 4) E = Δm(2.998 × 10⁸)². 5) Magnitude = binding energy; ÷ A for per nucleon. (Or Δm in amu × 931.5 MeV.)' }
    ],
    mnemonics: [
      { name: 'Alpha emission', mnemonic: 'Alpha decay is the nucleus taking a massive dump — the turd is a whole ⁴₂He nucleus, so it’s 4 lighter and 2 protons dumber.', means: 'α = ⁴₂He; A decreases by 4, Z decreases by 2.' },
      { name: 'Beta-minus emission', mnemonic: 'Beta-minus is a neutron getting off: it shoots its little negative load (⁰₋₁e) and is left a proton — no weight lost, just one notch more “up.”', means: 'β⁻: n → p + e⁻; A unchanged, Z + 1.' },
      { name: 'Positron emission vs electron capture', mnemonic: 'Spit or swallow — positron emission spits e⁺ out (product side), electron capture swallows an inner-shell e⁻ (reactant side); either way Z drops 1 and A doesn’t budge.', means: 'Both convert p → n: Z − 1, A unchanged; e⁺ is a product in β⁺, e⁻ is a reactant in EC.' },
      { name: 'Gamma emission', mnemonic: 'Gamma is the nuclear fart — no mass, no charge, nothing changes, but it’s silent, deadly and goes through everything until you hit ~10 cm of lead.', means: 'γ = ⁰₀γ photon: A and Z unchanged; most penetrating, least ionizing.' },
      { name: 'Penetrating vs ionizing power', mnemonic: 'Paper, metal, a shit-ton of lead: alpha can’t get through toilet paper but wrecks you if you swallow it; beta gets cockblocked by a thin metal sheet; gamma goes all the way.', means: 'Penetrating γ ≫ β > α; ionizing α > β > γ; shield α with paper, β with thin metal, γ with thick lead/concrete.' },
      { name: 'Predicting the decay mode', mnemonic: 'Too many neutrons? Beta-minus lets one blow its load and become a proton. Too few? Spit or swallow (β⁺ / EC). Too fat (Z > 83)? Alpha dump.', means: 'Above the band (n/p high) → β⁻; below the band (n/p low) → β⁺ or EC; Z > 83 → α.' },
      { name: 'Magic numbers & pairing', mnemonic: 'Nucleons are swingers — stable in pairs (157 even–even couples, 5 lonely odd–odd singles). Magic count: a 2-some, 8 inches, 20 minutes, 28 positions, 50 shades, 82 times a year; 126 is the neutrons-only after-party.', means: 'Even–even nuclei most stable; magic numbers 2, 8, 20, 28, 50, 82 (Z or N), 126 (N).' },
      { name: 'Half-life math', mnemonic: 'Every half-life is a morning after — you lose half the dignity you had LEFT: ½, ¼, ⅛, 1/16. Count the walks of shame (n = t/t½); what’s left is (½)ⁿ.', means: 'fraction remaining = (½)ⁿ, n = t / t½.' },
      { name: 't½ = 0.693/k', mnemonic: 'The half-life constant starts with a 69, obviously: t½ = 0.693/k. Off the neat numbers? ln(what you’ve got Now ÷ what you started with) = −kt.', means: 'First-order: t½ = 0.693/k; ln(N/N₀) = −kt.' },
      { name: 'Carbon-14 dating', mnemonic: 'Alive, you keep topping up your ¹⁴C; dead, it leaks out with a 5715-year half-life. Past ~50,000 years you’re too dead to date — even radiocarbon has standards.', means: '¹⁴C/¹²C constant while alive, decays after death (t½ ≈ 5715 y); limit ≈ 50,000 y ≈ 9 half-lives.' },
      { name: 'Mass defect', mnemonic: 'A nucleus is like you after a good dump — lighter than the parts that went in; the missing mass came out as energy. Convert the turd to kilograms before multiplying by c².', means: 'Δm = products − reactants (negative); E = Δmc² with Δm in kg/mol gives J/mol.' },
      { name: 'Binding-energy curve', mnemonic: 'Iron-56 sits at the top of the curve: the little guys get there by hooking up (fusion), the fat guys by breaking up (fission) — both the hookup and the breakup release energy.', means: 'BE per nucleon peaks at ⁵⁶Fe; fusing light nuclei and splitting heavy nuclei both release energy.' },
      { name: 'Reactor parts', mnemonic: 'A reactor is a controlled neutron orgy: control rods (B, Cd) are the condoms, the moderator is the foreplay that slows things down, and critical mass is the minimum headcount to keep it going.', means: 'Control rods absorb neutrons; moderator slows neutrons; critical mass sustains the chain reaction.' },
      { name: 'Chemical vs nuclear reactions', mnemonic: 'Chemical reactions are foreplay — only the outer clothes (electrons) get touched and everyone leaves the same element. Nuclear goes all the way: new element, 10⁷× the energy, and warming up doesn’t speed it up.', means: 'Chemical: electrons, elements unchanged, T-dependent. Nuclear: nucleus, transmutation, ~10¹³ J/mol, rate independent of T.' }
    ],
    diagrams: [
      { title: 'How each decay moves a nuclide', visual: <DecayMoves maxWidth={360} />, caption: 'α: Z−2, N−2 · β⁻: Z+1, N−1 · β⁺/EC: Z−1, N+1 · γ: no change.' },
      { title: 'Band of stability', visual: <BandOfStability maxWidth={420} />, caption: 'Above the band → β⁻; below → β⁺/EC; Z > 83 → α.' },
      { title: 'First-order decay', visual: <DecayCurve maxWidth={400} />, caption: 'fraction left = (½)ⁿ; t½ = 0.693/k.' },
      { title: 'Binding energy per nucleon', visual: <BindingCurve maxWidth={420} />, caption: 'Peak at ⁵⁶Fe; fusion and fission both move toward it.' }
    ]
  },
  questions: [
    // ===================== Ch 25 study guide (instructor’s Ch 25 document) =====================
    {
      source: 'Ch 25 study guide · counting particles',
      type: 'mcq',
      q: 'An atom of iron-56 has lost three electrons to form ⁵⁶Fe³⁺. How many protons, neutrons and electrons does it contain? (Fe is element 26.)',
      choices: ['26 p, 30 n, 26 e⁻', '26 p, 30 n, 23 e⁻', '26 p, 56 n, 23 e⁻', '30 p, 26 n, 23 e⁻', '26 p, 30 n, 29 e⁻'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Protons = Z = 26 (periodic table). Neutrons = A − Z = 56 − 26 = 30. A neutral Fe atom has 26 electrons; the 3+ charge means 3 were lost → 23.\n• 26 e⁻ ignores the charge.\n• 56 n treats the mass number as the neutron count.\n• 30 p / 26 n swaps protons and neutrons — Z never changes for an element.\n• 29 e⁻ ADDS 3 electrons, which would be a 3− ion.'
    },
    {
      source: 'Ch 25 study guide · counting particles',
      type: 'math',
      q: 'How many neutrons are in one atom of iodine-131 (iodine is element 53)?',
      correct: 78,
      unit: 'neutrons',
      tolerance: 0.001,
      difficulty: 'E',
      hint: 'N = A − Z',
      explanation: 'A = 131 (from the name), Z = 53 (periodic table).\nN = A − Z = 131 − 53 = 78 neutrons.'
    },
    {
      source: 'Ch 25 study guide · isotopes',
      type: 'mcq',
      q: 'Isotopes of an element have:',
      choices: [
        'the same number of neutrons but different numbers of protons',
        'the same atomic number but different mass numbers',
        'the same mass number but different atomic numbers',
        'different numbers of protons and electrons',
        'identical nuclear stability'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Isotopes are atoms of the same element (same Z = same number of protons) with different numbers of neutrons, so different mass numbers (¹⁰B vs ¹¹B).\n• Changing the number of protons changes the element, so isotopes can’t differ in protons.\n• Same A but different Z describes different elements (e.g. ¹⁴C and ¹⁴N, called isobars).\n• Isotopes can differ greatly in stability — ¹²C is stable, ¹⁴C is radioactive.'
    },
    {
      source: 'Ch 25 study guide · nuclide notation',
      type: 'mcq',
      q: 'Which nuclide symbol represents an atom with 17 protons and 20 neutrons?',
      choices: ['²⁰₁₇Cl', '³⁷₁₇Cl', '³⁷₂₀Ca', '¹⁷₃₇Cl', '³⁷₁₈Ar'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Z = 17 → chlorine. A = 17 + 20 = 37. Write A on top, Z on the bottom: ³⁷₁₇Cl.\n• ²⁰₁₇Cl puts the neutron count where the mass number belongs.\n• ³⁷₂₀Ca uses the neutron count as Z (and Z = 20 is calcium).\n• ¹⁷₃₇Cl has the numbers upside down.\n• ³⁷₁₈Ar has the right mass number but 18 protons.'
    },
    {
      source: 'Ch 25 study guide · average atomic mass',
      type: 'math',
      q: 'Boron has two naturally occurring isotopes: ¹⁰B (10.0129 amu, 19.9 % abundance) and ¹¹B (11.0093 amu, 80.1 %). Calculate the average atomic mass of boron.',
      correct: 10.81,
      unit: 'amu',
      tolerance: 0.002,
      difficulty: 'E',
      hint: 'Multiply each isotopic mass by its fractional abundance (% ÷ 100) and add.',
      explanation: 'Average = Σ(fraction × mass)\n= (0.199)(10.0129 amu) + (0.801)(11.0093 amu)\n= 1.9926 + 8.8184\n= 10.811 amu ≈ 10.81 amu\nCheck: the answer lies closer to 11 because ¹¹B is the more abundant isotope.'
    },
    {
      source: 'Ch 25 study guide · average atomic mass',
      type: 'math',
      q: 'Copper has an average atomic mass of 63.546 amu and two isotopes: ⁶³Cu (62.9296 amu) and ⁶⁵Cu (64.9278 amu). What is the percent abundance of ⁶³Cu?',
      correct: 69.15,
      unit: '%',
      tolerance: 0.005,
      difficulty: 'H',
      hint: 'Let x = fraction of ⁶³Cu and (1 − x) = fraction of ⁶⁵Cu.',
      explanation: '62.9296x + 64.9278(1 − x) = 63.546\n64.9278 − 1.9982x = 63.546\n1.9982x = 1.3818\nx = 0.6915 → 69.15 % ⁶³Cu (and 30.85 % ⁶⁵Cu)\nCheck: 63.546 is closer to 63 than to 65, so ⁶³Cu must be the majority isotope.'
    },
    {
      source: 'Ch 25 study guide · chemical vs nuclear',
      type: 'mcq',
      q: 'What is the fundamental difference between an ordinary chemical reaction and a nuclear reaction?',
      choices: [
        'Chemical reactions involve the nucleus; nuclear reactions involve only the valence electrons',
        'Chemical reactions rearrange electrons/bonds and never change the identity of the elements; nuclear reactions change the nucleus and can turn one element into another',
        'Nuclear reactions always absorb energy while chemical reactions always release it',
        'Nuclear reaction rates increase sharply with temperature; chemical reaction rates do not',
        'Isotopes react differently in chemical reactions but identically in nuclear reactions'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Chemistry only involves electrons, so the elements on both sides are the same. Nuclear reactions change the numbers of protons and/or neutrons, so elements can change (transmutation).\n• The first choice has it backwards.\n• Nuclear reactions usually RELEASE enormous energy (≈10¹³ J/mol for fission).\n• Temperature affects chemical rates, not nuclear decay rates — backwards again.\n• Isotopes behave the same chemically but very differently in nuclear reactions — backwards.'
    },
    {
      source: 'Ch 25 study guide · chemical vs nuclear',
      type: 'short',
      q: 'List four differences between chemical reactions and nuclear reactions.',
      answer: '1. Particles involved: chemical reactions involve only the (valence) electrons; nuclear reactions involve the protons and neutrons in the nucleus.\n2. Identity of elements: chemical reactions just rearrange atoms, so the elements are unchanged; nuclear reactions can change one element into another (transmutation).\n3. Isotopes: all isotopes of an element react the same way chemically, but they behave very differently in nuclear reactions (¹²C stable, ¹⁴C radioactive).\n4. Energy: chemical reactions release up to ≈10⁶ J/mol; nuclear reactions release ≈10¹¹–10¹³ J/mol, and the mass change is measurable (E = Δmc²).\n5. Rate: chemical rates depend on temperature, concentration and catalysts; nuclear decay rates are first order and unaffected by temperature, pressure, catalysts or chemical form.\n6. Balancing: chemical equations balance atoms and charge; nuclear equations balance mass numbers and atomic numbers.',
      keyPoints: [
        'Electrons (chemical) vs nucleus — protons and neutrons (nuclear)',
        'Elements unchanged vs elements can change (transmutation)',
        'Energy ≈10⁶ J/mol vs ≈10¹³ J/mol; measurable mass loss',
        'Nuclear rates unaffected by T, pressure, catalysts; isotopes behave differently'
      ],
      difficulty: 'M',
      explanation: 'Any four of the six contrasts earn full credit; the first two are the “fundamental difference” the study guide asks for.'
    },
    {
      source: 'Ch 25 study guide · decay processes',
      type: 'mcq',
      q: 'When a nucleus emits an alpha particle, its mass number ___ and its atomic number ___.',
      choices: ['decreases by 4; decreases by 2', 'decreases by 2; decreases by 4', 'is unchanged; increases by 1', 'decreases by 4; increases by 2', 'is unchanged; decreases by 1'],
      correct: 0,
      difficulty: 'E',
      explanation: 'An α particle is ⁴₂He (2 protons + 2 neutrons). Losing it removes 4 nucleons (A − 4) and 2 protons (Z − 2), e.g. ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He.\n• “Decreases by 2; decreases by 4” swaps the numbers.\n• “Unchanged; +1” is β⁻ emission.\n• Z can’t go UP when protons leave.\n• “Unchanged; −1” is positron emission or electron capture.'
    },
    {
      source: 'Ch 25 study guide · decay processes',
      type: 'mcq',
      q: 'Which decay process increases the atomic number by 1 but leaves the mass number unchanged?',
      choices: ['alpha emission', 'beta (β⁻) emission', 'positron emission', 'electron capture', 'gamma emission'],
      correct: 1,
      difficulty: 'E',
      explanation: 'In β⁻ emission a neutron becomes a proton (¹₀n → ¹₁p + ⁰₋₁e), so Z goes up 1 and the nucleon count A stays the same.\n• α lowers A by 4 and Z by 2.\n• Positron emission and electron capture LOWER Z by 1.\n• γ changes neither A nor Z.'
    },
    {
      source: 'Ch 25 study guide · decay processes',
      type: 'mcq',
      q: 'Which two decay processes both decrease the atomic number by 1 while leaving the mass number unchanged?',
      choices: ['alpha emission and beta emission', 'beta emission and gamma emission', 'positron emission and electron capture', 'electron capture and gamma emission', 'alpha emission and positron emission'],
      correct: 2,
      difficulty: 'M',
      explanation: 'Both convert a proton into a neutron: positron emission (¹₁p → ¹₀n + ⁰₊₁e) and electron capture (¹₁p + ⁰₋₁e → ¹₀n). Z drops by 1; A is unchanged.\n• β⁻ raises Z; γ changes nothing; α lowers Z by 2 and A by 4 — so every other pair contains at least one process that does something else.'
    },
    {
      source: 'Ch 25 study guide · decay processes',
      type: 'tf',
      q: 'Gamma emission changes neither the mass number nor the atomic number of the nucleus.',
      correct: 0,
      difficulty: 'E',
      explanation: 'True. A γ ray (⁰₀γ) is a photon of pure energy with no mass and no charge. The nucleus only drops from an excited state to a lower-energy state, e.g. ⁹⁹ᵐ₄₃Tc → ⁹⁹₄₃Tc + γ.'
    },
    {
      source: 'Ch 25 study guide · changes in the nucleus',
      type: 'mcq',
      q: 'During β⁻ decay, what happens inside the nucleus?',
      choices: [
        'A proton changes into a neutron and a positron is emitted',
        'A neutron changes into a proton and an electron is ejected from the nucleus',
        'An inner-shell electron is captured and combines with a proton',
        'Two protons and two neutrons are ejected together',
        'An orbital electron is knocked out of the atom'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: '¹₀n → ¹₁p + ⁰₋₁e. The β particle is a brand-new electron created in the nucleus, which is why Z rises by 1.\n• p → n + e⁺ is positron emission.\n• Capturing an inner-shell electron is electron capture.\n• Ejecting 2p + 2n is α emission.\n• Knocking out an orbital electron is ionization, a chemical (not nuclear) change.'
    },
    {
      source: 'Ch 25 study guide · changes in the nucleus',
      type: 'mcq',
      q: 'In which decay process does an electron appear on the REACTANT side of the nuclear equation?',
      choices: ['β⁻ emission', 'positron emission', 'electron capture', 'alpha emission', 'gamma emission'],
      correct: 2,
      difficulty: 'M',
      explanation: 'In electron capture the nucleus pulls in one of its own inner-shell electrons: e.g. ⁹²₄₄Ru + ⁰₋₁e → ⁹²₄₃Tc.\n• In β⁻ emission the electron is a PRODUCT.\n• In positron emission a positron (⁰₊₁e) is a product.\n• α and γ involve no electrons at all.'
    },
    {
      source: 'Ch 25 study guide · balancing — missing particle',
      type: 'mcq',
      q: 'Identify the missing particle: ²³⁹₉₄Pu → ²³⁵₉₂U + ?',
      choices: ['⁰₋₁e (β⁻)', '⁴₂He (α)', '⁰₊₁e (positron)', '¹₀n (neutron)', '⁰₀γ'],
      correct: 1,
      difficulty: 'E',
      explanation: 'A: 239 = 235 + A → A = 4\nZ: 94 = 92 + Z → Z = 2\nA = 4, Z = 2 is ⁴₂He, an α particle.\n• β⁻, β⁺ and γ have A = 0, so they can’t account for the 4 missing nucleons.\n• A neutron has A = 1 and Z = 0 — neither sum would balance.'
    },
    {
      source: 'Ch 25 study guide · balancing — missing daughter',
      type: 'mcq',
      q: 'Identify the missing daughter nuclide: ¹³¹₅₃I → ? + ⁰₋₁e',
      choices: ['¹³¹₅₂Te', '¹³¹₅₄Xe', '¹²⁷₅₁Sb', '¹³⁰₅₄Xe', '¹³²₅₃I'],
      correct: 1,
      difficulty: 'E',
      explanation: 'A: 131 = A + 0 → A = 131\nZ: 53 = Z + (−1) → Z = 54 → xenon\nAnswer: ¹³¹₅₄Xe.\n• ¹³¹₅₂Te comes from subtracting 1 instead of adding (the classic sign error with the −1).\n• ¹²⁷₅₁Sb would be α decay.\n• ¹³⁰Xe and ¹³²I get the mass number wrong — β⁻ never changes A.'
    },
    {
      source: 'Ch 25 study guide · balancing — missing parent',
      type: 'mcq',
      q: 'Identify the missing parent nuclide: ? → ²²²₈₆Rn + ⁴₂He',
      choices: ['²²⁶₈₈Ra', '²¹⁸₈₄Po', '²²²₈₇Fr', '²²⁶₈₆Rn', '²²⁶₉₀Th'],
      correct: 0,
      difficulty: 'M',
      explanation: 'A = 222 + 4 = 226\nZ = 86 + 2 = 88 → radium\nParent = ²²⁶₈₈Ra (exactly the slide 13/14 example).\n• ²¹⁸₈₄Po is what Rn-222 decays INTO — the daughter of the next step.\n• ²²²₈₇Fr and ²²⁶₈₆Rn each fix only one of the two sums.\n• ²²⁶₉₀Th has the right A but the wrong Z.'
    },
    {
      source: 'Ch 25 study guide · balancing — missing parent',
      type: 'mcq',
      q: 'Identify the parent nuclide that decays by positron emission: ? → ¹⁸₈O + ⁰₊₁e',
      choices: ['¹⁸₉F', '¹⁸₇N', '¹⁹₉F', '¹⁸₈O', '¹⁷₈O'],
      correct: 0,
      difficulty: 'M',
      explanation: 'A = 18 + 0 = 18\nZ = 8 + 1 = 9 → fluorine\nParent = ¹⁸₉F (the PET-scan positron emitter).\n• ¹⁸₇N would come from subtracting the +1.\n• ¹⁹₉F gets A wrong (positrons have A = 0).\n• ¹⁸₈O is the daughter itself; ¹⁷₈O fixes neither sum.'
    },
    {
      source: 'Ch 25 study guide · balancing — missing particle',
      type: 'fillblank',
      q: 'Complete the bombardment equation by naming the missing particle (one word): ²⁷₁₃Al + ⁴₂He → ³⁰₁₅P + ____',
      correct: ['neutron', '¹₀n'],
      difficulty: 'M',
      explanation: 'A: 27 + 4 = 30 + A → A = 1\nZ: 13 + 2 = 15 + Z → Z = 0\nA = 1, Z = 0 is a neutron (¹₀n). This is the Joliot-Curies’ reaction that made the first artificial radioisotope (slide 52). A proton would need Z = 1, which would leave the Z sum unbalanced.'
    },
    {
      source: 'Ch 25 study guide · decay series',
      type: 'mcq',
      q: '²³⁸₉₂U decays through a series of α and β⁻ emissions to stable ²⁰⁶₈₂Pb. How many α and β⁻ particles are emitted in the whole series?',
      choices: ['8 α and 6 β⁻', '6 α and 8 β⁻', '8 α and 4 β⁻', '16 α and 10 β⁻', '32 α and 10 β⁻'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Only α changes A: (238 − 206) ÷ 4 = 32 ÷ 4 = 8 α.\n8 α lower Z by 16: 92 − 16 = 76. Lead is Z = 82, so Z must come back up by 6 → 6 β⁻.\nCheck: ²³⁸₉₂U → ²⁰⁶₈₂Pb + 8 ⁴₂He + 6 ⁰₋₁e → A: 206 + 32 = 238 ✓; Z: 82 + 16 − 6 = 92 ✓.\n• 6 α / 8 β swaps them.\n• 8 α / 4 β forgets that each α removes 2 protons.\n• 32 α treats the mass change as 1 per α.'
    },
    {
      source: 'Ch 25 study guide · decay series graph',
      type: 'mcq',
      q: 'A decay-series graph plots the number of neutrons (N, y-axis) against the number of protons (Z, x-axis). A step that moves the point 2 units LEFT and 2 units DOWN represents:',
      choices: ['β⁻ emission', 'α emission', 'positron emission', 'electron capture', 'γ emission'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Losing 2 protons (2 left) and 2 neutrons (2 down) is losing ⁴₂He: α emission.\n• β⁻ moves 1 RIGHT and 1 DOWN (n → p).\n• Positron emission and EC move 1 LEFT and 1 UP (p → n).\n• γ doesn’t move the point at all.'
    },
    {
      source: 'Ch 25 study guide · decay series',
      type: 'tf',
      q: 'In a natural decay series, the radioactive nuclides are produced one after another until a stable nuclide is reached; for ²³⁸U the series ends at stable ²⁰⁶Pb.',
      correct: 0,
      difficulty: 'E',
      explanation: 'True (slide 26). Every intermediate (²³⁴Th, ²³⁴Pa, ²²⁶Ra, ²²²Rn, ²¹⁰Po …) is itself radioactive; the chain stops only at stable ²⁰⁶Pb.'
    },
    {
      source: 'Ch 25 study guide · penetrating power',
      type: 'mcq',
      q: 'Which type of radiation is stopped by a sheet of paper or the outer layer of skin?',
      choices: ['alpha', 'beta', 'gamma', 'all three', 'none of them'],
      correct: 0,
      difficulty: 'E',
      explanation: 'α particles are big (4 amu), slow and doubly charged, so they lose their energy within a few cm of air; paper, clothing or dead skin stops them.\n• β needs a thin sheet of metal (a few mm of Al or ≈0.5–1 cm of lead).\n• γ needs ≈10 cm of lead or thick concrete.'
    },
    {
      source: 'Ch 25 study guide · penetrating power',
      type: 'mcq',
      q: 'Rank α, β and γ radiation from LEAST to MOST penetrating.',
      choices: ['γ < β < α', 'α < β < γ', 'β < α < γ', 'α < γ < β', 'all three penetrate equally'],
      correct: 1,
      difficulty: 'E',
      explanation: 'α (stopped by paper) < β (stopped by thin metal) < γ (needs thick lead). Penetrating power runs opposite to mass and charge.\n• γ < β < α is the ranking for IONIZING power, not penetrating power — the usual mix-up.'
    },
    {
      source: 'Ch 25 study guide · shielding',
      type: 'mcq',
      q: 'Which shielding is needed to block most gamma radiation?',
      choices: ['a sheet of paper', 'heavy clothing', 'a few millimeters of aluminum', 'about 10 cm of lead or thick concrete', 'a thin layer of air'],
      correct: 3,
      difficulty: 'E',
      explanation: 'γ rays have no mass or charge and interact weakly, so they need dense, thick shielding: about 10 cm of lead (slide 11) or thick concrete — and even that only reduces them.\n• Paper, clothing and air stop α.\n• A few mm of aluminum stops β.'
    },
    {
      source: 'Ch 25 study guide · radiation and matter',
      type: 'mcq',
      q: 'Alpha particles are the least penetrating radiation, yet an alpha emitter that is inhaled or swallowed is the MOST dangerous. Why?',
      choices: [
        'α particles have the highest ionizing power, so inside the body they dump all their energy into a small volume of nearby tissue',
        'α particles turn into gamma rays once they are inside the body',
        'α particles have no mass, so they move faster through tissue',
        'α emitters always have the longest half-lives of all radionuclides',
        'Tissue inside the body contains lead, which amplifies α radiation'
      ],
      correct: 0,
      difficulty: 'H',
      explanation: 'Ionizing power runs α > β > γ. Outside the body skin stops α, but inside (e.g. inhaled radon in the lungs) there is no barrier, and every α ionizes intensely along a very short path, concentrating damage on living cells (slides 12, 72).\n• α particles don’t become γ rays.\n• α particles are the HEAVIEST radiation (4 amu).\n• Half-lives vary widely and are unrelated to decay type.\n• There is no lead in tissue.'
    },
    {
      source: 'Ch 25 study guide · half-life — fraction remaining',
      type: 'math',
      q: 'What percentage of a radioactive sample remains after exactly 4 half-lives?',
      correct: 6.25,
      unit: '%',
      tolerance: 0.01,
      difficulty: 'E',
      hint: 'fraction remaining = (½)ⁿ',
      explanation: 'fraction remaining = (½)⁴ = 1/16 = 0.0625\n% remaining = 0.0625 × 100 = 6.25 %\n(So 93.75 % has decayed. A common mistake is 4 × 50 % = “all gone”: each half-life halves what is LEFT.)'
    },
    {
      source: 'Ch 25 study guide · half-life — amount remaining',
      type: 'math',
      q: 'Phosphorus-32 has a half-life of 14.3 days. Starting with 100. mg, how many milligrams remain after 57.2 days?',
      correct: 6.25,
      unit: 'mg',
      tolerance: 0.01,
      difficulty: 'E',
      hint: 'n = t / t½, then N = N₀(½)ⁿ',
      explanation: 'n = 57.2 d ÷ 14.3 d = 4.00 half-lives\nN = 100. mg × (½)⁴ = 100. mg × 0.0625\nN = 6.25 mg'
    },
    {
      source: 'Ch 25 study guide · half-life — non-integer',
      type: 'math',
      q: 'A patient receives 10.0 mg of technetium-99m (t½ = 6.01 h). How many milligrams remain after 24.0 h?',
      correct: 0.628,
      unit: 'mg',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'n = 24.0/6.01 is not a whole number — use (½)ⁿ on a calculator or ln(N/N₀) = −kt.',
      explanation: 'k = 0.693 / 6.01 h = 0.1153 h⁻¹\nln(N/N₀) = −kt = −(0.1153 h⁻¹)(24.0 h) = −2.767\nN/N₀ = e^(−2.767) = 0.0628\nN = 0.0628 × 10.0 mg = 0.628 mg\n(Same result: n = 24.0/6.01 = 3.993, (½)^3.993 = 0.0628.)'
    },
    {
      source: 'Ch 25 study guide · time required to decay',
      type: 'math',
      q: 'How long does it take for 90.0 % of a cobalt-60 sample (t½ = 5.27 y) to decay?',
      correct: 17.5,
      unit: 'years',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'If 90.0 % has decayed, what fraction REMAINS?',
      explanation: '90.0 % decayed → 10.0 % remains → N/N₀ = 0.100\nk = 0.693 / 5.27 y = 0.1315 y⁻¹\nln(0.100) = −kt → −2.303 = −(0.1315 y⁻¹)t\nt = 2.303 / 0.1315 y⁻¹ = 17.5 y\n(Using N/N₀ = 0.900 by mistake gives only 0.80 y.)'
    },
    {
      source: 'Ch 25 study guide · t½ = 0.693/k',
      type: 'math',
      q: 'Radon-222 has a half-life of 3.82 days. What is its first-order decay constant k, in d⁻¹?',
      correct: 0.181,
      unit: 'd⁻¹',
      tolerance: 0.01,
      difficulty: 'E',
      hint: 't½ = 0.693/k',
      explanation: 'k = 0.693 / t½ = 0.693 / 3.82 d = 0.181 d⁻¹'
    },
    {
      source: 'Ch 25 study guide · ln(N/N₀) = −kt',
      type: 'math',
      q: 'Using ln(N/N₀) = −kt, what fraction of the carbon-14 in a sample remains after 2000. years? (t½ of ¹⁴C = 5715 y; answer as a decimal fraction.)',
      correct: 0.785,
      unit: '(fraction)',
      tolerance: 0.01,
      difficulty: 'M',
      hint: 'Find k first, then N/N₀ = e^(−kt).',
      explanation: 'k = 0.693 / 5715 y = 1.213 × 10⁻⁴ y⁻¹\nln(N/N₀) = −(1.213 × 10⁻⁴ y⁻¹)(2000. y) = −0.2425\nN/N₀ = e^(−0.2425) = 0.785\nAbout 78.5 % remains — sensible, since 2000 y is less than one half-life.'
    },
    {
      source: 'Ch 25 study guide · half-life from data',
      type: 'math',
      q: 'The activity of a radioisotope sample falls from 8000 counts per minute to 1000 counts per minute in 30.0 days. What is its half-life?',
      correct: 10,
      unit: 'days',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'Activity is proportional to N. What power of ½ is 1000/8000?',
      explanation: 'N/N₀ = 1000/8000 = 1/8 = (½)³ → 3 half-lives have passed\nt½ = 30.0 d ÷ 3 = 10.0 days\n(Check with logs: k = −ln(0.125)/30.0 d = 0.0693 d⁻¹ → t½ = 0.693/0.0693 = 10.0 d.)'
    },
    {
      source: 'Ch 25 study guide · stability',
      type: 'tf',
      q: 'Nuclei that contain even numbers of both protons and neutrons are more likely to be stable than nuclei with odd numbers of both.',
      correct: 0,
      difficulty: 'E',
      explanation: 'True. Of the stable nuclides, 157 are even–even and only 5 are odd–odd (²H, ⁶Li, ¹⁰B, ¹⁴N, ¹⁸⁰Ta). Nucleons are more stable when paired (slides 23–25).'
    },
    {
      source: 'Ch 25 study guide · n/p ratio',
      type: 'mcq',
      q: 'For stable nuclei with atomic numbers below about 20, the neutron-to-proton ratio is approximately:',
      choices: ['0.5', '1', '1.5', '2', '3'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Light stable nuclei have about equal numbers of neutrons and protons (¹²C 6:6, ¹⁶O 8:8, ⁴⁰Ca 20:20).\n• ≈1.5 is the ratio for heavy stable nuclei near Z = 80 (²⁰¹Hg).\n• No stable nucleus has n/p as low as 0.5 or as high as 2–3.'
    },
    {
      source: 'Ch 25 study guide · n/p ratio',
      type: 'mcq',
      q: 'As atomic number increases, the n/p ratio of stable nuclei:',
      choices: [
        'stays at exactly 1',
        'decreases toward 0.5',
        'increases, to about 1.25 and then about 1.5 near Z = 80',
        'increases without limit, so all heavy elements are stable',
        'changes randomly with no trend'
      ],
      correct: 2,
      difficulty: 'M',
      explanation: 'More protons means more repulsion, so heavier nuclei need extra neutrons (which add strong-force attraction without repulsion): n/p ≈ 1 (Z ≤ 20) → ≈ 1.25 (Z ≈ 40) → ≈ 1.5 (Z ≈ 80).\n• It does not stay at 1 or fall.\n• It is not unlimited — above Z = 83 there are no stable nuclei at all.'
    },
    {
      source: 'Ch 25 study guide · decay vs n/p',
      type: 'mcq',
      q: 'A nuclide lies ABOVE the band of stability on a plot of N vs Z (it has too many neutrons). What decay is it most likely to undergo?',
      choices: ['β⁻ emission', 'positron emission', 'electron capture', 'α emission', 'none — it is stable'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Too many neutrons → convert a neutron into a proton: n → p + e⁻ (β⁻). That lowers N and raises Z, moving the nuclide down toward the band.\n• Positron emission and EC turn protons into neutrons — the wrong direction.\n• α is the mode for very heavy nuclei (Z > 83).\n• Anything off the band is unstable.'
    },
    {
      source: 'Ch 25 study guide · decay vs n/p',
      type: 'mcq',
      q: 'A nuclide lies BELOW the band of stability (its n/p ratio is too low). Which decay would move it toward the band?',
      choices: ['β⁻ emission', 'positron emission or electron capture', 'gamma emission', 'β⁻ emission followed by γ emission', 'none — proton-rich nuclei are stable'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Too few neutrons → convert a proton into a neutron. Positron emission (p → n + e⁺) and electron capture (p + e⁻ → n) both do that, raising n/p.\n• β⁻ would make the ratio even LOWER.\n• γ changes nothing.\n• Proton-rich nuclei are unstable.'
    },
    {
      source: 'Ch 25 study guide · decay vs n/p',
      type: 'mcq',
      q: 'All nuclides with atomic number greater than 83 are radioactive. The most common decay mode for these very heavy nuclei is:',
      choices: ['α emission', 'β⁻ emission', 'positron emission', 'γ emission only', 'electron capture'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Very heavy nuclei are simply too big; α emission removes 4 nucleons and 2 protons at a time, so it is the main way they get smaller (²³⁸U, ²²⁶Ra, ²²²Rn, ²¹⁰Po are all α emitters). Some β⁻ steps follow in a decay series to correct n/p, but α is the characteristic mode.'
    },
    {
      source: 'Ch 25 study guide · mass defect',
      type: 'math',
      q: 'Using Δm = Σ(product masses) − Σ(reactant masses), calculate Δm in g/mol (include the sign) for 2 ¹₁H + 2 ¹₀n → ⁴₂He. Masses: ¹H = 1.00783, ¹n = 1.00866, ⁴He = 4.00260 g/mol.',
      correct: -0.03038,
      unit: 'g/mol',
      tolerance: 0.005,
      difficulty: 'M',
      hint: 'Products minus reactants — the answer is negative because mass is lost.',
      explanation: 'Reactants: 2(1.00783) + 2(1.00866) = 2.01566 + 2.01732 = 4.03298 g/mol\nProducts: 4.00260 g/mol\nΔm = 4.00260 − 4.03298 = −0.03038 g/mol\nThe negative sign means mass was lost (converted to energy). Slide 44 quotes the same number as a positive “mass lost” of 0.03038 amu.'
    },
    {
      source: 'Ch 25 study guide · binding energy',
      type: 'math',
      q: 'Using Δm = −0.03038 g/mol from the previous problem, calculate the binding energy of ⁴He in J/mol (give the magnitude). c = 2.998 × 10⁸ m/s.',
      correct: 2.731e12,
      unit: 'J/mol',
      tolerance: 0.01,
      difficulty: 'M',
      hint: 'Convert Δm to kg/mol first, then E = Δm c².',
      explanation: 'Δm = −0.03038 g/mol ÷ 1000 = −3.038 × 10⁻⁵ kg/mol\nc² = (2.998 × 10⁸ m/s)² = 8.988 × 10¹⁶ m²/s²\nE = (−3.038 × 10⁻⁵ kg/mol)(8.988 × 10¹⁶ m²/s²) = −2.731 × 10¹² J/mol\nBinding energy = 2.731 × 10¹² J/mol (matches slide 44).\nForgetting the g → kg step gives 2.731 × 10¹⁵ — 1000 times too big.'
    },
    {
      source: 'Ch 25 study guide · binding energy per nucleon',
      type: 'math',
      q: 'The binding energy of ⁴He is 2.731 × 10¹² J/mol. What is its binding energy per nucleon, in J per mole of nucleons?',
      correct: 6.83e11,
      unit: 'J/mol nucleons',
      tolerance: 0.01,
      difficulty: 'M',
      hint: 'Divide by the number of nucleons, A.',
      explanation: 'A = 4 nucleons (2 p + 2 n)\nE_b per nucleon = 2.731 × 10¹² J/mol ÷ 4 = 6.83 × 10¹¹ J/mol nucleons\n(Dividing by Z = 2 would give 1.37 × 10¹² — wrong; every nucleon counts.)'
    },
    {
      source: 'Ch 25 study guide · binding energy per nucleon',
      type: 'mcq',
      q: 'Which nucleus is the most stable — that is, has the highest binding energy per nucleon?',
      choices: ['²₁H', '⁴₂He', '¹²₆C', '⁵⁶₂₆Fe', '²³⁵₉₂U'],
      correct: 3,
      difficulty: 'E',
      explanation: 'The binding-energy curve peaks near ⁵⁶Fe (≈ 8.8 MeV per nucleon).\n• ²H (≈ 1.1 MeV) is barely bound.\n• ⁴He (7.1) and ¹²C (7.7) are still on the rising side of the curve.\n• ²³⁵U (≈ 7.6) is on the falling side — which is why it releases energy when it splits.'
    },
    {
      source: 'Ch 25 study guide · binding energy per nucleon',
      type: 'mcq',
      q: 'Binding energy PER NUCLEON is a better indicator of nuclear stability than total binding energy because:',
      choices: [
        'total binding energy grows with the number of nucleons, so dividing by A lets nuclei of different sizes be compared fairly',
        'binding energy per nucleon is always negative',
        'total binding energy is the same for every nucleus',
        'per-nucleon values ignore the mass defect',
        'only per-nucleon values can be measured experimentally'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: '²³⁵U has a much larger TOTAL binding energy than ⁵⁶Fe simply because it has four times as many nucleons. Dividing by A shows how tightly each nucleon is held, and that is what stability depends on (higher per nucleon = more stable).\n• It is reported as a positive quantity.\n• Total binding energy varies hugely between nuclei.\n• It is calculated FROM the mass defect.\n• Both totals and per-nucleon values come from the same measured masses.'
    },
    {
      source: 'Ch 25 study guide · fusion',
      type: 'mcq',
      q: 'Nuclear fusion is:',
      choices: [
        'the splitting of a heavy nucleus into two lighter nuclei',
        'the combination of light nuclei to form a heavier nucleus',
        'the emission of a helium nucleus from a heavy nucleus',
        'the capture of an inner-shell electron by the nucleus',
        'the absorption of a neutron followed by γ emission'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Fusion joins light nuclei, e.g. ²₁H + ³₁H → ⁴₂He + ¹₀n. It powers the Sun and the hydrogen bomb (slide 49).\n• Splitting is fission.\n• Emitting ⁴He is α decay.\n• Capturing an electron is EC.\n• Neutron capture with γ emission is an n,γ reaction.'
    },
    {
      source: 'Ch 25 study guide · fission',
      type: 'mcq',
      q: 'Nuclear fission is:',
      choices: [
        'two light nuclei combining into one heavier nucleus',
        'a heavy nucleus splitting into two medium-sized nuclei, usually after absorbing a neutron, releasing more neutrons and a large amount of energy',
        'radioactive decay by β⁻ emission',
        'the conversion of a proton into a neutron',
        'the slowing of neutrons by a moderator'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'e.g. ²³⁵₉₂U + ¹₀n → ¹⁴⁰₅₆Ba + ⁹³₃₆Kr + 3 ¹₀n + energy (≈ 1.7 × 10¹³ J/mol). The released neutrons can sustain a chain reaction.\n• Combining light nuclei is fusion.\n• β⁻ decay and p → n conversions are ordinary decay processes.\n• Slowing neutrons is the moderator’s job in a reactor.'
    },
    {
      source: 'Ch 25 study guide · binding energy',
      type: 'math',
      q: 'For ²³⁵₉₂U + ¹₀n → ¹⁴⁰₅₆Ba + ⁹³₃₆Kr + 3 ¹₀n the masses are: U-235 235.04392, n 1.00866, Ba-140 139.910581, Kr-93 92.931130 g/mol. Calculate the energy released per mole of U-235 (magnitude, in J/mol). c = 2.998 × 10⁸ m/s.',
      correct: 1.662e13,
      unit: 'J/mol',
      tolerance: 0.01,
      difficulty: 'H',
      hint: 'Don’t forget the 3 neutrons on the product side and the g → kg conversion.',
      explanation: 'Reactants: 235.04392 + 1.00866 = 236.05258 g/mol\nProducts: 139.910581 + 92.931130 + 3(1.00866) = 235.86769 g/mol\nΔm = 235.86769 − 236.05258 = −0.18489 g/mol = −1.8489 × 10⁻⁴ kg/mol\nE = (−1.8489 × 10⁻⁴ kg/mol)(2.998 × 10⁸ m/s)² = −1.662 × 10¹³ J/mol\nEnergy released ≈ 1.66 × 10¹³ J/mol.\n(Slide 43 shows 1.694 × 10¹³ J/mol because line (B) mistypes 0.18489 g/mol as 1.88489 × 10⁻⁴ kg/mol; the correct conversion gives 1.66 × 10¹³. The slides round it to “about 1.7 × 10¹³ J”.)'
    },
    // ===================== New practice questions =====================
    {
      source: 'New',
      type: 'mcq',
      q: 'Which equation correctly shows positron emission by fluorine-18, the isotope used in PET scans?',
      choices: ['¹⁸₉F → ¹⁸₁₀Ne + ⁰₋₁e', '¹⁸₉F → ¹⁸₈O + ⁰₊₁e', '¹⁸₉F → ¹⁴₇N + ⁴₂He', '¹⁸₉F + ⁰₋₁e → ¹⁸₁₀Ne', '¹⁸₉F → ¹⁷₉F + ¹₀n'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Positron emission: p → n + e⁺, so Z drops by 1 and A stays the same: ¹⁸₉F → ¹⁸₈O + ⁰₊₁e (A: 18 = 18 + 0; Z: 9 = 8 + 1).\n• The ¹⁸Ne + ⁰₋₁e equation is β⁻ emission.\n• The ¹⁴N + ⁴He equation is α emission.\n• Capturing an electron should LOWER Z, not raise it to Ne (10).\n• The last choice is neutron emission.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Potassium-40 (used to date rocks) can decay by electron capture: ⁴⁰₁₉K + ⁰₋₁e → ? The product is:',
      choices: ['⁴⁰₁₈Ar', '⁴⁰₂₀Ca', '³⁶₁₇Cl', '⁴¹₁₉K', '³⁹₁₉K'],
      correct: 0,
      difficulty: 'M',
      explanation: 'A: 40 + 0 = 40\nZ: 19 + (−1) = 18 → argon\nProduct: ⁴⁰₁₈Ar (slide 91).\n• ⁴⁰₂₀Ca is the β⁻ product of ⁴⁰K (Z goes UP).\n• ³⁶₁₇Cl would be α emission.\n• ⁴¹K and ³⁹K change A, which EC never does.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Which of these nuclides is most likely to decay by positron emission or electron capture?',
      choices: ['¹⁴₆C', '¹¹₆C', '³²₁₅P', '⁶⁰₂₇Co', '²³⁸₉₂U'],
      correct: 1,
      difficulty: 'M',
      explanation: '¹¹C has 6 p and 5 n: n/p = 0.83, below the ≈1 needed for light nuclei, and its mass number (11) is below carbon’s average atomic mass (12.01) → proton-rich → β⁺ or EC.\n• ¹⁴C (n/p 1.33; 14 > 12.01), ³²P (32 > 30.97) and ⁶⁰Co (60 > 58.93) are neutron-rich → β⁻.\n• ²³⁸U has Z > 83 → α.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Predict the most likely mode of decay of phosphorus-32. (Average atomic mass of P = 30.97.)',
      choices: ['β⁻ emission', 'positron emission', 'electron capture', 'α emission', 'it is stable'],
      correct: 0,
      difficulty: 'M',
      explanation: '³²P: 15 p, 17 n → n/p = 1.13, higher than the ≈1 that is stable for light nuclei. Its mass number (32) is above the average atomic mass (30.97), so it has extra neutrons → β⁻: ³²₁₅P → ³²₁₆S + ⁰₋₁e (it is in fact a β⁻ emitter, slide 78).\n• β⁺ and EC are for neutron-POOR nuclei.\n• α is for Z > 83.\n• The only stable P isotope is ³¹P.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Which nucleus is “doubly magic” (a magic number of both protons and neutrons) and therefore especially stable?',
      choices: ['²⁰⁸₈₂Pb', '²⁰⁹₈₃Bi', '¹⁴₆C', '²³⁵₉₂U', '⁵⁶₂₆Fe'],
      correct: 0,
      difficulty: 'M',
      explanation: '²⁰⁸Pb has Z = 82 (magic) and N = 208 − 82 = 126 (magic) — the heaviest truly stable nucleus (slide 22).\n• ²⁰⁹Bi: N = 126 is magic but Z = 83 isn’t.\n• ¹⁴C: Z = 6, N = 8 — only N is magic.\n• ²³⁵U: Z = 92, N = 143 — neither.\n• ⁵⁶Fe: Z = 26, N = 30 — neither (it has the highest binding energy per nucleon, but that is a different idea).'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'In the first artificial transmutation (Rutherford, 1919), ¹⁴₇N + ⁴₂He → ¹⁷₈O + ?. The missing particle is:',
      choices: ['a neutron (¹₀n)', 'a proton (¹₁H)', 'an electron (⁰₋₁e)', 'a positron (⁰₊₁e)', 'a gamma ray'],
      correct: 1,
      difficulty: 'M',
      explanation: 'A: 14 + 4 = 17 + A → A = 1\nZ: 7 + 2 = 8 + Z → Z = 1\nA = 1, Z = 1 is a proton (¹₁H).\n• A neutron (Z = 0) would leave the Z sum one short.\n• Electrons, positrons and γ rays have A = 0, so the mass numbers wouldn’t balance.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'An “n,γ reaction” such as ³¹₁₅P + ¹₀n → ³²₁₅P + γ:',
      choices: [
        'changes the element, because a neutron becomes a proton',
        'raises the mass number by 1 and leaves the atomic number unchanged, making a heavier isotope of the same element',
        'lowers the mass number by 1',
        'is a type of fission',
        'emits an alpha particle'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'The nucleus absorbs a neutron (A + 1, Z + 0) and releases the extra energy as a γ ray, so it becomes a heavier isotope of the same element (³¹P → ³²P). This is how many medical radioisotopes and the transuranium elements are made (slides 56–58).\n• Z doesn’t change, so the element doesn’t either.\n• A goes up, not down.\n• Nothing splits, and no α particle appears.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Plutonium-239 is made in reactors: ²³⁸₉₂U + ¹₀n → ²³⁹₉₂U, then ²³⁹₉₂U → ²³⁹₉₃Np → ²³⁹₉₄Pu. What is emitted in each of the last two steps?',
      choices: ['an α particle each time', 'a β⁻ particle each time', 'a positron each time', 'a neutron each time', 'a β⁻, then an α'],
      correct: 1,
      difficulty: 'H',
      explanation: 'Each step keeps A = 239 and raises Z by 1 (92 → 93 → 94). A unchanged with Z + 1 is β⁻ emission: ²³⁹₉₂U → ²³⁹₉₃Np + ⁰₋₁e and ²³⁹₉₃Np → ²³⁹₉₄Pu + ⁰₋₁e (slide 58).\n• α would drop A by 4.\n• A positron would LOWER Z.\n• Neutron emission would lower A.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'In a nuclear reactor, the control rods (made of boron or cadmium):',
      choices: [
        'contain the uranium fuel',
        'absorb neutrons so the rate of the chain reaction can be controlled',
        'slow neutrons down so they can be captured by U-235',
        'carry heat to the steam generator',
        'emit neutrons to start the reaction'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Boron and cadmium absorb neutrons. Neutrons keep the chain reaction going, so pushing the rods in slows or stops fission and pulling them out speeds it up (slides 66, 69).\n• The fuel is in the fuel rods.\n• Slowing neutrons is the moderator’s job.\n• Carrying heat is the coolant’s job.\n• The rods remove neutrons; they don’t supply them.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'The moderator (for example water or graphite) in a fission reactor:',
      choices: [
        'absorbs all the neutrons to shut the reactor down',
        'slows fast neutrons down so they are more easily captured by ²³⁵U nuclei',
        'enriches the uranium fuel',
        'converts ²³⁸U into ²³⁵U',
        'shields workers from α particles'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Neutrons from fission are very fast; ²³⁵U captures slow neutrons much more readily. The moderator slows them so the chain reaction can be sustained and controlled (slide 66).\n• Absorbing neutrons is the control rods’ job.\n• Enrichment happens before the fuel is made (gas centrifuges).\n• ²³⁸U is never turned into ²³⁵U.\n• Shielding is done by the containment building.'
    },
    {
      source: 'New',
      type: 'fillblank',
      q: 'The minimum mass of fissionable material needed to sustain a fission chain reaction is called the ________.',
      correct: ['critical mass'],
      difficulty: 'E',
      explanation: 'Critical mass (slide 39). Below it (subcritical) too many neutrons escape through the surface for the chain to continue; well above it (supercritical) the chain reaction grows explosively.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Why must natural uranium be enriched before it is used in most nuclear reactors?',
      choices: [
        'Natural uranium is mostly ²³⁵U, which is too reactive',
        'Natural uranium is over 99 % ²³⁸U, which does not fission with slow neutrons; only ≈ 0.7 % is fissionable ²³⁵U, too little to sustain a chain reaction',
        'Enrichment removes all the radioactivity from the fuel',
        'Enrichment converts uranium into plutonium',
        'Enrichment raises the temperature of the fuel'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Only ²³⁵U is fissionable with slow neutrons, and it is less than 1 % of natural uranium (slide 38), so the fraction of ²³⁵U is raised to a few percent.\n• Natural uranium is mostly ²³⁸U — slide 38 mistakenly prints “²³⁵U most abundant,” but the most abundant isotope is ²³⁸U.\n• Enriched fuel is still radioactive.\n• Plutonium is made by neutron capture, not by enrichment.\n• Enrichment is isotope separation, not heating.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Why does nuclear fusion require extremely high temperatures (millions of kelvin)?',
      choices: [
        'to vaporize the neutrons',
        'the positively charged nuclei repel each other strongly, so they must collide at very high speed to get close enough for the strong force to take over',
        'because fusion is endothermic overall',
        'to slow the nuclei down so they stick',
        'to split the nuclei apart first'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'Two nuclei are both positive; the strong force only acts at very short range, so they must be slammed together hard enough to overcome their electrostatic repulsion (slide 49). Only enormous temperatures give them that speed.\n• Neutrons aren’t vaporized.\n• Fusion is strongly EXOTHERMIC — it just has a huge activation barrier.\n• Heating speeds nuclei up, it doesn’t slow them.\n• Nothing is split in fusion.'
    },
    {
      source: 'New',
      type: 'tf',
      q: 'Heating a radioactive sample, raising the pressure, or adding a catalyst will speed up its rate of radioactive decay.',
      correct: 1,
      difficulty: 'E',
      explanation: 'False. Radioactive decay is first order and depends only on the number of radioactive nuclei; unlike chemical reactions, it is not affected by temperature, pressure, catalysts or the chemical form of the element (slide 28). That is exactly why it works as a dating clock.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'A wooden artifact gives 4.7 disintegrations per minute per gram of carbon; living wood gives 15.3 dpm/g. How old is the artifact? (t½ of ¹⁴C = 5715 y)',
      correct: 9730,
      unit: 'years',
      tolerance: 0.02,
      difficulty: 'M',
      hint: 'Activity ∝ N, so N/N₀ = 4.7/15.3. Then t = −ln(N/N₀)/k.',
      explanation: 'N/N₀ = 4.7 / 15.3 = 0.307\nk = 0.693 / 5715 y = 1.213 × 10⁻⁴ y⁻¹\nln(0.307) = −1.180\nt = 1.180 / (1.213 × 10⁻⁴ y⁻¹) = 9.73 × 10³ y\nCheck: 0.307 is between ½ and ¼, so the age is between 1 and 2 half-lives (5715–11 430 y) ✓.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'Charcoal from an ancient fire pit has a ¹⁴C/¹²C ratio that is 25.0 % of the ratio in living wood. How old is the charcoal? (t½ = 5715 y)',
      correct: 11430,
      unit: 'years',
      tolerance: 0.01,
      difficulty: 'E',
      hint: '25 % is a simple power of ½.',
      explanation: '25.0 % = 0.250 = ¼ = (½)² → 2 half-lives\nt = 2 × 5715 y = 11 430 y (1.14 × 10⁴ y)'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Why can’t carbon-14 dating be used for samples older than about 50,000 years?',
      choices: [
        '¹⁴C did not exist before 50,000 years ago',
        'after about 9 half-lives so little ¹⁴C remains (≈ 0.2 %) that its activity is lost in background radiation',
        '¹⁴C turns into ¹²C after 50,000 years',
        'the half-life of ¹⁴C changes over time',
        'very old samples contain no carbon'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: '50,000 y ≈ 9 × 5715 y; (½)⁹ ≈ 0.002, so only about 0.2 % of the original ¹⁴C is left and its decays can’t be told apart from background (slide 35).\n• ¹⁴C has always been made in the atmosphere.\n• ¹⁴C decays to ¹⁴N, not ¹²C.\n• Half-lives are constant.\n• Old organic samples still contain plenty of carbon — just not enough ¹⁴C.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'A rock contains 0.500 mol of ²⁰⁶Pb for every 1.000 mol of ²³⁸U. Assuming all of the lead came from uranium decay (t½ of ²³⁸U = 4.5 × 10⁹ y), how old is the rock?',
      correct: 2.63e9,
      unit: 'years',
      tolerance: 0.03,
      difficulty: 'H',
      hint: 'Each Pb atom used to be a U atom, so N₀ = U remaining + Pb formed.',
      explanation: 'N₀ = 1.000 + 0.500 = 1.500 mol U originally; N = 1.000 mol now\nN/N₀ = 1.000 / 1.500 = 0.667\nk = 0.693 / (4.5 × 10⁹ y) = 1.54 × 10⁻¹⁰ y⁻¹\nt = −ln(0.667)/k = 0.405 / (1.54 × 10⁻¹⁰ y⁻¹) = 2.6 × 10⁹ y\n(Using N/N₀ = 0.500/1.000 would wrongly give exactly one half-life, 4.5 × 10⁹ y.)'
    },
    {
      source: 'New',
      type: 'math',
      q: 'Iodine-131 (t½ = 8.04 d) is used to treat thyroid disease. What percentage of a dose remains after 30.0 days?',
      correct: 7.53,
      unit: '%',
      tolerance: 0.02,
      difficulty: 'M',
      hint: '30.0 days is not a whole number of half-lives.',
      explanation: 'k = 0.693 / 8.04 d = 0.0862 d⁻¹\nln(N/N₀) = −(0.0862 d⁻¹)(30.0 d) = −2.586\nN/N₀ = e^(−2.586) = 0.0753 → 7.53 %\n(Or n = 30.0/8.04 = 3.73; (½)^3.73 = 0.0753.)'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Two samples contain the same number of radioactive nuclei. Sample A has t½ = 2 hours; sample B has t½ = 2 years. Which statement is true?',
      choices: [
        'B has the higher activity',
        'A has the higher activity (it is “hotter”), because k = 0.693/t½ is much larger',
        'They have the same activity because N is the same',
        'Activity does not depend on half-life',
        'A will remain radioactive longer'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Activity = kN and k = 0.693/t½. Same N, shorter t½ → larger k → more decays per second, so A is “hotter” (slide 30).\n• B decays more slowly, so it has the LOWER activity but lasts much longer.\n• Same N does not mean same activity unless k is also the same.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Fission of 1 mol of U-235 releases about 1.7 × 10¹³ J, while a very exothermic chemical reaction releases about 10⁶ J/mol. Roughly how many times more energy is released by the nuclear process?',
      choices: ['10', '10³', '10⁷', '10¹³', '10¹⁹'],
      correct: 2,
      difficulty: 'E',
      explanation: '1.7 × 10¹³ J ÷ 1 × 10⁶ J = 1.7 × 10⁷ → about ten million times more (slide 71).\n• 10¹³ is the nuclear energy itself, not the ratio.\n• 10¹⁹ would come from multiplying instead of dividing.'
    },
    {
      source: 'New',
      type: 'math',
      q: 'Using 1 amu of mass defect = 931.5 MeV, what is the binding energy per nucleon of ⁴He, whose mass defect is 0.03038 amu?',
      correct: 7.07,
      unit: 'MeV/nucleon',
      tolerance: 0.01,
      difficulty: 'M',
      hint: 'Convert the mass defect to MeV, then divide by the number of nucleons.',
      explanation: 'E_b = 0.03038 amu × 931.5 MeV/amu = 28.30 MeV per ⁴He nucleus\nper nucleon = 28.30 MeV ÷ 4 = 7.07 MeV per nucleon\n(Consistent with the curve on slide 45, where ⁴He sits near 7 MeV.)'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Which property is MOST desirable for a radioisotope used for diagnostic imaging inside the body?',
      choices: [
        'a long half-life and α emission',
        'a short half-life and γ emission (low ionizing), plus a tendency to concentrate in the target organ',
        'a long half-life and β⁻ emission',
        'the highest possible ionizing power',
        'no radiation at all'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'A diagnostic tracer must escape the body to reach the detector (γ penetrates), do as little damage as possible (low ionizing), and disappear quickly (short half-life) — e.g. Tc-99m, γ only, t½ = 6 h (slides 76, 80).\n• α emitters are the most damaging inside the body and can’t be detected from outside.\n• Long half-lives keep irradiating the patient.\n• An isotope with no radiation can’t be imaged.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'PET scans use glucose tagged with fluorine-18. Fluorine-18 is a:',
      choices: ['positron emitter', 'α emitter', 'neutron emitter', 'pure γ emitter', 'stable isotope'],
      correct: 0,
      difficulty: 'E',
      explanation: 'PET = positron emission tomography. ¹⁸F → ¹⁸O + ⁰₊₁e (t½ = 110 min). The positron annihilates with an electron to produce two γ rays that the scanner detects (slides 78, 81).'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Which unit measures the biological effect (dose equivalent) of radiation on a person?',
      choices: ['becquerel (Bq)', 'curie (Ci)', 'rem (or sievert, Sv)', 'gray (Gy)', 'MeV'],
      correct: 2,
      difficulty: 'M',
      explanation: 'rem (and its SI partner the sievert, 1 Sv = 100 rem) = absorbed dose × a quality factor for how damaging the radiation type is. The dose tables on slides 73–74 and 92 use rem and mrem.\n• Bq and Ci measure activity (decays per second).\n• Gy (and rad) measure energy absorbed per kg, without the biological weighting.\n• MeV is an energy unit for one particle.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'A Geiger–Müller counter detects radiation because:',
      choices: [
        'radiation ionizes argon gas in the tube, and the freed electrons produce a pulse of current that is counted',
        'radiation makes the tube glow',
        'radiation heats the tube',
        'radiation exposes photographic film inside the tube',
        'radiation changes the mass of the tube'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Detectors rely on the ionizing power of radiation. In a G-M tube each particle ionizes Ar atoms; the electrons are pulled to the anode by a high voltage, making a countable pulse (slide 46).\n• Exposing photographic film is how a film-badge dosimeter works (slide 48).\n• Glowing is a scintillation detector; heating and mass changes are not used.'
    },
    {
      source: 'New',
      type: 'mcq',
      q: 'Food that has been irradiated with γ rays from cobalt-60:',
      choices: [
        'becomes radioactive and must be stored behind lead',
        'has its bacteria, molds and insects killed, and does not become radioactive, because γ rays don’t change the nuclei in the food',
        'gains extra neutrons and becomes heavier',
        'is converted into carbon-14',
        'loses all of its nutritional value'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'γ rays ionize and kill microorganisms but carry no particles into the food, so they cannot transmute its nuclei and the food is not made radioactive (slide 86, food preservation).\n• Becoming radioactive would need nuclear reactions such as neutron capture.\n• There is no ¹⁴C formation and only a small loss of some vitamins.'
    },
    {
      source: 'New',
      type: 'short',
      q: 'Explain why neutrons help to stabilize a nucleus, and why heavier stable nuclei need an n/p ratio greater than 1.',
      answer: 'The nucleus is held together by the strong nuclear force, a very short-range attraction between all nucleons (protons and neutrons). Protons also repel each other electrically. Neutrons add strong-force attraction but carry no charge, so they add “glue” without adding repulsion (slide 18). The electrical repulsion acts over longer distances than the strong force, so as Z increases the total repulsion grows faster than the attraction. Heavier nuclei therefore need proportionally more neutrons to balance it, so the stable n/p ratio climbs from about 1 (Z ≤ 20) to about 1.25 and then about 1.5 (Z ≈ 80). Above Z = 83 even extra neutrons can’t keep the nucleus stable, and all such nuclei are radioactive.',
      keyPoints: [
        'Strong force: short-range attraction among all nucleons',
        'Protons repel; neutrons add attraction without repulsion',
        'Repulsion grows faster with Z → more neutrons needed',
        'n/p ≈ 1 → 1.25 → 1.5; nothing stable above Z = 83'
      ],
      difficulty: 'M',
      explanation: 'A full answer names the two competing forces and connects the rising n/p ratio to growing proton–proton repulsion.'
    },
    {
      source: 'New',
      type: 'short',
      q: 'Explain how carbon-14 dating determines the age of a once-living object, including where ¹⁴C comes from, why living things have a constant ¹⁴C level, and the limit of the method.',
      answer: 'Cosmic-ray neutrons in the upper atmosphere convert nitrogen into carbon-14: ¹⁴₇N + ¹₀n → ¹⁴₆C + ¹₁H. The ¹⁴C becomes ¹⁴CO₂, is taken up by plants in photosynthesis, and passes through the food chain. Because ¹⁴C is formed about as fast as it decays and living organisms constantly exchange carbon with their surroundings, every living thing has the same constant ¹⁴C/¹²C ratio. When the organism dies it stops taking in carbon, and its ¹⁴C decays (¹⁴₆C → ¹⁴₇N + ⁰₋₁e) with a half-life of 5715 years. Measuring the remaining ¹⁴C activity (or ratio) and comparing it with a living sample gives N/N₀; then t = −ln(N/N₀)/k with k = 0.693/5715 y. After about 50,000 years (≈ 9 half-lives) too little ¹⁴C remains to measure above background, so that is the limit; rocks are dated instead with long-lived nuclides such as ⁴⁰K or ²³⁸U.',
      keyPoints: [
        '¹⁴N + n → ¹⁴C + ¹H in the upper atmosphere; ¹⁴CO₂ → plants → food chain',
        'Living things: constant ¹⁴C/¹²C (replenished); after death ¹⁴C decays, t½ ≈ 5715 y',
        'Compare activity/ratio with a living sample; t = −ln(N/N₀)/k, k = 0.693/t½',
        'Limit ≈ 50,000 y (≈ 9 half-lives); only for once-living material'
      ],
      difficulty: 'M',
      explanation: 'Name the formation reaction, the reason for the constant living ratio, the first-order calculation, and the limit.'
    },
    {
      source: 'New',
      type: 'essay',
      q: 'ESSAY: Describe the five types of radioactive decay (α emission, β⁻ emission, γ emission, positron emission and electron capture). For each, state what is emitted or captured, how the mass number and atomic number change, and what happens inside the nucleus, and give a balanced example. Then use the band of stability to explain which kind of unstable nucleus tends to undergo α, β⁻, and positron emission/electron capture. Finish with the penetrating power and shielding of α, β and γ radiation.',
      answer: 'α emission: the nucleus ejects a helium-4 nucleus (⁴₂He: 2 p + 2 n), so A falls by 4 and Z by 2: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He.\nβ⁻ emission: a neutron changes into a proton and an electron (⁰₋₁e) is ejected from the nucleus; A is unchanged and Z rises by 1: ¹⁴₆C → ¹⁴₇N + ⁰₋₁e.\nγ emission: an excited nucleus releases a high-energy photon (⁰₀γ); A and Z are unchanged: ⁹⁹ᵐ₄₃Tc → ⁹⁹₄₃Tc + γ.\nPositron emission: a proton changes into a neutron and a positron (⁰₊₁e) is emitted; A is unchanged and Z falls by 1: ¹⁸₉F → ¹⁸₈O + ⁰₊₁e.\nElectron capture: the nucleus captures an inner-shell electron, which combines with a proton to make a neutron; A is unchanged and Z falls by 1: ⁴⁰₁₉K + ⁰₋₁e → ⁴⁰₁₈Ar.\nIn every equation the sums of the mass numbers and of the atomic numbers are equal on both sides.\nStable nuclei lie in the band of stability, where n/p is about 1 for light elements and rises to about 1.5 for heavy ones; no nucleus with Z > 83 is stable. A nucleus above the band has too many neutrons, so it undergoes β⁻ decay, which turns a neutron into a proton and lowers n/p. A nucleus below the band has too few neutrons, so it undergoes positron emission or electron capture, which turn a proton into a neutron and raise n/p. Very heavy nuclei (Z > 83) mainly undergo α emission, shedding nucleons in chunks, usually as part of a decay series that also includes β⁻ steps (²³⁸U → ²⁰⁶Pb: 8 α and 6 β⁻). γ emission often accompanies the other decays as the daughter nucleus relaxes.\nPenetrating power runs γ ≫ β > α, while ionizing power runs α > β > γ. α particles are stopped by paper or skin (dangerous mainly if inhaled or swallowed), β particles by a thin sheet of metal (a few mm of aluminum or about 0.5–1 cm of lead), and γ rays need about 10 cm of lead or thick concrete.',
      keyPoints: [
        'All five modes with particle symbol, ΔA and ΔZ, and the nuclear change (n → p; p → n; p + e⁻ → n)',
        'Balanced example for each, conserving A and Z',
        'Band of stability: above → β⁻; below → β⁺/EC; Z > 83 → α',
        'n/p ≈ 1 rising to ≈ 1.5; no stable Z > 83; decay series',
        'Penetrating γ ≫ β > α; ionizing α > β > γ; paper / thin metal / thick lead'
      ],
      difficulty: 'H',
      explanation: 'A strong essay is organized decay-by-decay, shows at least one balanced equation per mode, and links each mode to the side of the band of stability it corrects.'
    },
    {
      source: 'New',
      type: 'essay',
      q: 'ESSAY: Compare nuclear fission and nuclear fusion. Define each with an example equation, use the mass defect and the binding-energy-per-nucleon curve to explain why BOTH release energy, describe how a fission chain reaction is sustained and controlled in a reactor (critical mass, fuel rods, control rods, moderator), and explain why controlled fusion is so much harder to achieve.',
      answer: 'Fission is the splitting of a heavy nucleus into two medium-sized nuclei after it absorbs a neutron, releasing 2–3 more neutrons and a large amount of energy: ²³⁵₉₂U + ¹₀n → ¹⁴⁰₅₆Ba + ⁹³₃₆Kr + 3 ¹₀n. Fusion is the joining of light nuclei into a heavier one: ²₁H + ³₁H → ⁴₂He + ¹₀n.\nIn both, the products have less total mass than the reactants. The mass defect Δm (products − reactants, negative) is converted to energy by E = Δmc² (Δm in kg/mol, c = 2.998 × 10⁸ m/s); for U-235 fission Δm ≈ −0.185 g/mol, giving ≈ 1.7 × 10¹³ J/mol, about 10⁷ times a chemical reaction. The binding energy per nucleon measures how tightly nuclei are held; it rises from ²H to a maximum at ⁵⁶Fe (≈ 8.8 MeV) and then falls slowly toward uranium. Fusing light nuclei moves them up the left side of the curve, and splitting heavy nuclei moves the fragments up the right side, so in both cases the products are more tightly bound and the difference in binding energy is released. Fusion releases even more energy per gram.\nA fission chain reaction is sustained because each fission releases neutrons that can cause further fissions; the minimum mass of fuel that can sustain it is the critical mass. In a reactor, enriched uranium (≈ 3–5 % ²³⁵U, since natural uranium is >99 % non-fissionable ²³⁸U) sits in fuel rods. A moderator such as water slows the neutrons so ²³⁵U can capture them, and control rods of boron or cadmium absorb neutrons so the rate can be raised, lowered or stopped. The heat boils water to make steam that drives a turbine.\nFusion is harder because the reacting nuclei are both positively charged and repel each other; they must collide at enormous speeds — temperatures of millions of kelvin — to get close enough for the strong force to act, and the resulting plasma has to be confined (e.g. magnetically in a tokamak). Its advantages are abundant fuel and far less long-lived radioactive waste, but it is still experimental, whereas fission already provides about 20 % of U.S. electricity.',
      keyPoints: [
        'Definitions and a balanced equation for fission and for fusion',
        'Mass defect → E = Δmc² (kg/mol); ≈ 10¹³ J/mol',
        'BE per nucleon peaks at ⁵⁶Fe; both processes move toward the peak',
        'Chain reaction, critical mass, enrichment, fuel rods, control rods (absorb n), moderator (slows n)',
        'Fusion needs millions of K to overcome repulsion between + nuclei; confinement; cleaner but not yet practical'
      ],
      difficulty: 'H',
      explanation: 'Tie the energy explanation to the binding-energy curve, not just to “mass becomes energy,” and give each reactor part its correct job.'
    }
  ]
};
