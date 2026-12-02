import React from 'react';

// Reusable chemistry SVG diagrams. All are responsive (width 100%, capped by maxWidth).
// Colors: slate for axes, sky for data, emerald for highlights, rose for "key point".

const AX = '#334155';
const GRID = '#e2e8f0';
const DATA = '#0284c7';
const KEY = '#e11d48';
const OK = '#059669';

function Axes({ x0, y0, x1, y1, xLabel, yLabel, children }) {
  return (
    <g>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={'h' + f} x1={x0} x2={x1} y1={y0 - (y0 - y1) * f} y2={y0 - (y0 - y1) * f} stroke={GRID} />
      ))}
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={'v' + f} y1={y0} y2={y1} x1={x0 + (x1 - x0) * f} x2={x0 + (x1 - x0) * f} stroke={GRID} />
      ))}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      <text x={(x0 + x1) / 2} y={y0 + 30} textAnchor="middle" fontSize="12" fill={AX}>{xLabel}</text>
      <text x={x0 - 34} y={(y0 + y1) / 2} textAnchor="middle" fontSize="12" fill={AX} transform={`rotate(-90 ${x0 - 34} ${(y0 + y1) / 2})`}>{yLabel}</text>
      {children}
    </g>
  );
}

/** Weak acid (KHP) titrated with strong base (NaOH). */
export function TitrationCurve({ pKa = 5.4, veq = 25, maxWidth = 520 }) {
  const W = 520, H = 320, x0 = 60, y0 = 270, x1 = 500, y1 = 20;
  const vmax = 40;
  const X = (v) => x0 + (v / vmax) * (x1 - x0);
  const Y = (pH) => y0 - (pH / 14) * (y0 - y1);
  const Ka = Math.pow(10, -pKa);
  const C0 = 0.1, V0 = 50; // mmol-ish model: KHP ~2.5 mmol
  const nA = 0.1 * veq; // mmol acid
  const pts = [];
  for (let v = 0; v <= vmax; v += 0.25) {
    const nB = 0.1 * v;
    const Vt = V0 + v;
    let pH;
    if (v === 0) {
      const c = nA / V0;
      pH = -Math.log10(Math.sqrt(Ka * c));
    } else if (nB < nA - 0.02) {
      pH = pKa + Math.log10(nB / (nA - nB));
    } else if (nB <= nA + 0.02) {
      const cb = nA / Vt; const Kb = 1e-14 / Ka;
      pH = 14 + Math.log10(Math.sqrt(Kb * cb));
    } else {
      const oh = (nB - nA) / Vt;
      const cb = nA / Vt; const Kb = 1e-14 / Ka;
      pH = 14 + Math.log10(Math.max(oh, Math.sqrt(Kb * cb)));
    }
    pts.push([X(v), Y(Math.min(13, pH))]);
  }
  void C0;
  const d = 'M' + pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' L');
  const pHeq = 14 + Math.log10(Math.sqrt((1e-14 / Ka) * (nA / (V0 + veq))));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Weak acid–strong base titration curve">
      <Axes x0={x0} y0={y0} x1={x1} y1={y1} xLabel="Volume of NaOH added (mL)" yLabel="pH">
        {[0, 2, 4, 6, 8, 10, 12, 14].map((p) => (
          <text key={p} x={x0 - 8} y={Y(p) + 4} fontSize="10" textAnchor="end" fill={AX}>{p}</text>
        ))}
        {[0, 10, 20, 30, 40].map((v) => (
          <text key={v} x={X(v)} y={y0 + 14} fontSize="10" textAnchor="middle" fill={AX}>{v}</text>
        ))}
      </Axes>
      <path d={d} fill="none" stroke={DATA} strokeWidth="2.5" />
      {/* half-equivalence */}
      <line x1={X(veq / 2)} y1={y0} x2={X(veq / 2)} y2={Y(pKa)} stroke={OK} strokeDasharray="4 3" />
      <line x1={x0} y1={Y(pKa)} x2={X(veq / 2)} y2={Y(pKa)} stroke={OK} strokeDasharray="4 3" />
      <circle cx={X(veq / 2)} cy={Y(pKa)} r="5" fill={OK} />
      <text x={X(veq / 2) + 8} y={Y(pKa) + 16} fontSize="11" fill={OK} fontWeight="600">½-equivalence: pH = pKₐ</text>
      {/* equivalence */}
      <line x1={X(veq)} y1={y0} x2={X(veq)} y2={Y(pHeq)} stroke={KEY} strokeDasharray="4 3" />
      <circle cx={X(veq)} cy={Y(pHeq)} r="5" fill={KEY} />
      <text x={X(veq) + 8} y={Y(pHeq) + 4} fontSize="11" fill={KEY} fontWeight="600">Equivalence point (pH &gt; 7)</text>
      <text x={X(4)} y={Y(9.6)} fontSize="11" fill="#475569">buffer region</text>
      <path d={`M${X(3)},${Y(8.8)} Q${X(8)},${Y(7.8)} ${X(9)},${Y(6.3)}`} fill="none" stroke="#94a3b8" markerEnd="url(#arr)" />
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
        </marker>
      </defs>
    </svg>
  );
}

/** Beer's-law calibration line with an unknown read off the line. */
export function BeerLawPlot({ xLabel = 'Concentration (M)', yLabel = 'Absorbance', unknownA = 0.42, maxWidth = 460, title }) {
  const W = 460, H = 300, x0 = 60, y0 = 250, x1 = 440, y1 = 30;
  const pts = [0, 0.2, 0.4, 0.6, 0.8, 1.0];
  const jitter = [0, 0.012, -0.01, 0.008, -0.006, 0.004];
  const X = (f) => x0 + f * (x1 - x0) * 0.9;
  const Y = (a) => y0 - a * (y0 - y1) * 0.9;
  const ux = unknownA; // slope 1 in normalized units
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Beer's law calibration curve">
      <Axes x0={x0} y0={y0} x1={x1} y1={y1} xLabel={xLabel} yLabel={yLabel} />
      {title && <text x={(x0 + x1) / 2} y={18} textAnchor="middle" fontSize="12" fontWeight="600" fill={AX}>{title}</text>}
      <line x1={X(0)} y1={Y(0)} x2={X(1.05)} y2={Y(1.05)} stroke={DATA} strokeWidth="2" />
      {pts.map((p, i) => <circle key={i} cx={X(p)} cy={Y(p + jitter[i])} r="4.5" fill="white" stroke={DATA} strokeWidth="2" />)}
      <line x1={x0} y1={Y(unknownA)} x2={X(ux)} y2={Y(unknownA)} stroke={KEY} strokeDasharray="5 4" />
      <line x1={X(ux)} y1={Y(unknownA)} x2={X(ux)} y2={y0} stroke={KEY} strokeDasharray="5 4" />
      <circle cx={X(ux)} cy={Y(unknownA)} r="5" fill={KEY} />
      <text x={x0 + 6} y={Y(unknownA) - 6} fontSize="11" fill={KEY}>measured A of unknown</text>
      <text x={X(ux) + 6} y={y0 - 8} fontSize="11" fill={KEY}>read [unknown]</text>
      <text x={X(0.62)} y={Y(0.82)} fontSize="11" fill={DATA} fontWeight="600">A = kc  (slope k = εℓ)</text>
      <text x={X(0.62)} y={Y(0.82) + 14} fontSize="10" fill="#64748b">line passes through the origin (blank = 0)</text>
    </svg>
  );
}

/** ln(1/t) vs 1/T — slope = −Ea/R */
export function ArrheniusPlot({ maxWidth = 460 }) {
  const W = 460, H = 300, x0 = 70, y0 = 250, x1 = 440, y1 = 30;
  const pts = [[0.1, 0.85], [0.3, 0.68], [0.5, 0.49], [0.7, 0.33], [0.9, 0.14]];
  const X = (f) => x0 + f * (x1 - x0);
  const Y = (f) => y0 - f * (y0 - y1);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Arrhenius plot">
      <Axes x0={x0} y0={y0} x1={x1} y1={y1} xLabel="1/T (K⁻¹)" yLabel="ln(1/t)" />
      <line x1={X(0.02)} y1={Y(0.92)} x2={X(0.98)} y2={Y(0.07)} stroke={DATA} strokeWidth="2" />
      {pts.map((p, i) => <circle key={i} cx={X(p[0])} cy={Y(p[1])} r="4.5" fill="white" stroke={DATA} strokeWidth="2" />)}
      <text x={X(0.08)} y={Y(0.98)} fontSize="11" fill="#475569">hot (60 °C)</text>
      <text x={X(0.78)} y={Y(0.02)} fontSize="11" fill="#475569">cold (~20 °C)</text>
      <rect x={X(0.45)} y={Y(0.95)} width="200" height="46" rx="6" fill="#f0f9ff" stroke="#7dd3fc" />
      <text x={X(0.45) + 10} y={Y(0.95) + 19} fontSize="12" fill={AX} fontWeight="600">slope = Δy/Δx = −Eₐ/R</text>
      <text x={X(0.45) + 10} y={Y(0.95) + 36} fontSize="11" fill={AX}>Eₐ = −slope × 8.314 J/mol·K</text>
    </svg>
  );
}

/** Three mini-graphs: 1/t vs [reactant] for order 0, 1, 2 */
export function OrderPlots({ maxWidth = 640 }) {
  const panels = [
    { t: 'Horizontal line', o: 'Zero order (a = 0)', d: 'M20,60 L150,60' },
    { t: 'Straight line through origin', o: 'First order (a = 1)', d: 'M20,120 L150,25' },
    { t: 'Curve bending upward', o: 'Second order (a = 2)', d: 'M20,120 Q110,118 150,20' }
  ];
  return (
    <svg viewBox="0 0 640 190" width="100%" style={{ maxWidth }} role="img" aria-label="Rate versus concentration graphs for zero, first and second order">
      {panels.map((p, i) => (
        <g key={i} transform={`translate(${i * 213 + 20},10)`}>
          <line x1="20" y1="120" x2="170" y2="120" stroke={AX} />
          <line x1="20" y1="120" x2="20" y2="10" stroke={AX} />
          <path d={p.d} fill="none" stroke={DATA} strokeWidth="2.5" />
          <text x="95" y="138" fontSize="10" textAnchor="middle" fill={AX}>[S₂O₃²⁻] or [H₃O⁺]</text>
          <text x="8" y="70" fontSize="10" textAnchor="middle" fill={AX} transform="rotate(-90 8 70)">1/t</text>
          <text x="95" y="158" fontSize="11" textAnchor="middle" fontWeight="700" fill={KEY}>{p.o}</text>
          <text x="95" y="174" fontSize="10" textAnchor="middle" fill="#64748b">{p.t}</text>
        </g>
      ))}
    </svg>
  );
}

/** Reaction-energy diagram comparing uncatalyzed and catalyzed paths */
export function EnergyDiagram({ maxWidth = 480 }) {
  return (
    <svg viewBox="0 0 480 280" width="100%" style={{ maxWidth }} role="img" aria-label="Energy diagram with and without catalyst">
      <line x1="50" y1="240" x2="460" y2="240" stroke={AX} strokeWidth="1.5" />
      <line x1="50" y1="240" x2="50" y2="20" stroke={AX} strokeWidth="1.5" />
      <text x="255" y="268" textAnchor="middle" fontSize="12" fill={AX}>Reaction progress →</text>
      <text x="22" y="130" textAnchor="middle" fontSize="12" fill={AX} transform="rotate(-90 22 130)">Potential energy</text>
      <path d="M60,150 C120,150 160,40 240,40 C320,40 350,200 450,200" fill="none" stroke={KEY} strokeWidth="2.5" />
      <path d="M60,150 C130,150 170,100 240,100 C310,100 350,200 450,200" fill="none" stroke={OK} strokeWidth="2.5" strokeDasharray="7 4" />
      <line x1="90" y1="150" x2="90" y2="40" stroke={KEY} markerEnd="url(#ea1)" markerStart="url(#ea1)" />
      <text x="96" y="90" fontSize="11" fill={KEY}>Eₐ (uncatalyzed)</text>
      <line x1="200" y1="150" x2="200" y2="102" stroke={OK} markerEnd="url(#ea2)" markerStart="url(#ea2)" />
      <text x="206" y="135" fontSize="11" fill={OK}>Eₐ (catalyzed)</text>
      <line x1="60" y1="150" x2="230" y2="150" stroke="#cbd5e1" strokeDasharray="3 3" />
      <text x="62" y="166" fontSize="11" fill={AX}>reactants</text>
      <text x="400" y="218" fontSize="11" fill={AX}>products</text>
      <defs>
        <marker id="ea1" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={KEY} /></marker>
        <marker id="ea2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill={OK} /></marker>
      </defs>
    </svg>
  );
}

/** Generic galvanic cell (defaults: Zn | Zn²⁺ || Cu²⁺ | Cu) */
export function GalvanicCell({ anode = 'Zn', anodeIon = 'Zn²⁺', cathode = 'Cu', cathodeIon = 'Cu²⁺', maxWidth = 520 }) {
  return (
    <svg viewBox="0 0 520 330" width="100%" style={{ maxWidth }} role="img" aria-label="Galvanic cell diagram">
      <defs>
        <marker id="ef" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#f59e0b" /></marker>
      </defs>
      {/* wire + voltmeter */}
      <path d="M89,100 L89,40 L431,40 L431,100" fill="none" stroke={AX} strokeWidth="2" />
      <circle cx="260" cy="40" r="22" fill="white" stroke={AX} strokeWidth="2" />
      <text x="260" y="45" textAnchor="middle" fontSize="14" fontWeight="700" fill={AX}>V</text>
      <line x1="140" y1="28" x2="225" y2="28" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#ef)" />
      <line x1="295" y1="28" x2="380" y2="28" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#ef)" />
      <text x="260" y="14" textAnchor="middle" fontSize="11" fill="#b45309" fontWeight="600">e⁻ flow: anode → cathode (through the wire)</text>
      {/* salt bridge (drawn first so electrodes sit in front) */}
      <path d="M160,235 L160,95 Q160,80 175,80 L345,80 Q360,80 360,95 L360,235" fill="none" stroke="#a3a3a3" strokeWidth="16" strokeLinejoin="round" opacity="0.55" />
      <text x="260" y="104" textAnchor="middle" fontSize="11" fill="#525252">salt bridge (KNO₃): ions flow</text>
      <text x="215" y="122" fontSize="11" fill="#525252">NO₃⁻ ←</text>
      <text x="275" y="122" fontSize="11" fill="#525252">→ K⁺</text>
      {/* beakers */}
      <path d="M40,120 L40,260 Q40,272 52,272 L178,272 Q190,272 190,260 L190,120" fill="#e0f2fe" fillOpacity="0.8" stroke={AX} strokeWidth="2" />
      <path d="M330,120 L330,260 Q330,272 342,272 L468,272 Q480,272 480,260 L480,120" fill="#dbeafe" fillOpacity="0.8" stroke={AX} strokeWidth="2" />
      <rect x="78" y="100" width="22" height="135" fill="#94a3b8" stroke={AX} />
      <rect x="420" y="100" width="22" height="135" fill="#c2410c" stroke={AX} />
      <text x="106" y="150" fontSize="13" fontWeight="700" fill={AX}>{anode}</text>
      <text x="414" y="150" fontSize="13" fontWeight="700" fill={AX} textAnchor="end">{cathode}</text>
      <text x="106" y="258" fontSize="11" fill={AX}>{anodeIon}(aq)</text>
      <text x="414" y="258" fontSize="11" fill={AX} textAnchor="end">{cathodeIon}(aq)</text>
      {/* labels + half-reactions */}
      <text x="115" y="294" textAnchor="middle" fontSize="12" fontWeight="700" fill={KEY}>ANODE (−) · oxidation</text>
      <text x="405" y="294" textAnchor="middle" fontSize="12" fontWeight="700" fill={OK}>CATHODE (+) · reduction</text>
      <text x="115" y="314" textAnchor="middle" fontSize="11" fill="#475569">{anode}(s) → {anodeIon}(aq) + 2e⁻</text>
      <text x="405" y="314" textAnchor="middle" fontSize="11" fill="#475569">{cathodeIon}(aq) + 2e⁻ → {cathode}(s)</text>
    </svg>
  );
}

/** Ecell vs log[Cu²⁺] for the Zn/Cu cell — positive slope 0.0592/2 */
export function NernstPlot({ maxWidth = 460 }) {
  const W = 460, H = 300, x0 = 70, y0 = 250, x1 = 440, y1 = 30;
  // log[Cu] from -4 to -1 ; E = 1.10 - 0.0296*log(0.1) + 0.0296*logCu = 1.1296 + 0.0296 logCu
  const E = (l) => 1.1296 + 0.0296 * l;
  const X = (l) => x0 + ((l + 4.5) / 4) * (x1 - x0);
  const Y = (e) => y0 - ((e - 0.98) / 0.12) * (y0 - y1);
  const pts = [-4, -3, -2, -1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth }} role="img" aria-label="Nernst plot">
      <Axes x0={x0} y0={y0} x1={x1} y1={y1} xLabel="log [Cu²⁺]" yLabel="E_cell (V)">
        {pts.map((l) => <text key={l} x={X(l)} y={y0 + 14} fontSize="10" textAnchor="middle" fill={AX}>{l}</text>)}
        {[1.0, 1.04, 1.08].map((e) => <text key={e} x={x0 - 6} y={Y(e) + 4} fontSize="10" textAnchor="end" fill={AX}>{e.toFixed(2)}</text>)}
      </Axes>
      <line x1={X(-4.3)} y1={Y(E(-4.3))} x2={X(-0.6)} y2={Y(E(-0.6))} stroke={DATA} strokeWidth="2" />
      {pts.map((l) => <circle key={l} cx={X(l)} cy={Y(E(l))} r="4.5" fill="white" stroke={DATA} strokeWidth="2" />)}
      <text x={X(-4.2)} y={Y(1.085)} fontSize="11" fill={AX} fontWeight="600">slope = +0.0592/2 = +0.0296 V per decade</text>
      <text x={X(-4.2)} y={Y(1.085) + 15} fontSize="10" fill="#64748b">Diluting Cu²⁺ 10× lowers E_cell by ≈ 0.03 V</text>
    </svg>
  );
}

/** Soap molecule + micelle around grease */
export function Micelle({ maxWidth = 460 }) {
  const n = 14;
  const heads = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return { a, hx: 300 + Math.cos(a) * 78, hy: 140 + Math.sin(a) * 78, tx: 300 + Math.cos(a) * 30, ty: 140 + Math.sin(a) * 30 };
  });
  return (
    <svg viewBox="0 0 460 280" width="100%" style={{ maxWidth }} role="img" aria-label="Soap molecule and micelle">
      {/* single soap molecule */}
      <text x="20" y="30" fontSize="12" fontWeight="700" fill={AX}>One soap molecule</text>
      <path d="M30,80 l12,-10 l12,10 l12,-10 l12,10 l12,-10 l12,10 l12,-10 l12,10" fill="none" stroke="#a16207" strokeWidth="3" />
      <circle cx="148" cy="78" r="11" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
      <text x="148" y="82" fontSize="10" textAnchor="middle" fill="white" fontWeight="700">−</text>
      <text x="30" y="108" fontSize="10" fill="#a16207">nonpolar hydrocarbon tail</text>
      <text x="30" y="121" fontSize="10" fill="#a16207">(hydrophobic — dissolves grease)</text>
      <text x="118" y="56" fontSize="10" fill="#0369a1">polar COO⁻ Na⁺ head</text>
      <text x="118" y="44" fontSize="10" fill="#0369a1">(hydrophilic — faces water)</text>
      {/* micelle */}
      <circle cx="300" cy="140" r="34" fill="#fde68a" stroke="#ca8a04" />
      <text x="300" y="144" fontSize="10" textAnchor="middle" fill="#854d0e" fontWeight="700">grease/oil</text>
      {heads.map((h, i) => (
        <g key={i}>
          <line x1={h.tx} y1={h.ty} x2={h.hx} y2={h.hy} stroke="#a16207" strokeWidth="2.5" strokeDasharray="5 2" />
          <circle cx={h.hx} cy={h.hy} r="8" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.5" />
        </g>
      ))}
      <text x="300" y="250" fontSize="12" textAnchor="middle" fontWeight="700" fill={AX}>Micelle — tails in, heads out</text>
      <text x="300" y="266" fontSize="10" textAnchor="middle" fill="#64748b">oil gets suspended in water → emulsion</text>
    </svg>
  );
}

/** Buffered vs unbuffered ΔpH bar chart */
export function BufferBars({ maxWidth = 460 }) {
  const rows = [
    { l: 'Water + HCl', v: 5.0, c: KEY },
    { l: 'Buffer + HCl', v: 0.1, c: OK },
    { l: 'Water + NaOH', v: 5.0, c: KEY },
    { l: 'Buffer + NaOH', v: 0.1, c: OK }
  ];
  return (
    <svg viewBox="0 0 460 200" width="100%" style={{ maxWidth }} role="img" aria-label="pH change in buffered vs unbuffered solutions">
      <text x="10" y="16" fontSize="12" fontWeight="700" fill={AX}>|ΔpH| after a small amount of strong acid or base (typical)</text>
      {rows.map((r, i) => (
        <g key={i} transform={`translate(0,${34 + i * 40})`}>
          <text x="120" y="18" fontSize="11" textAnchor="end" fill={AX}>{r.l}</text>
          <rect x="130" y="4" width={Math.max(4, r.v * 60)} height="20" fill={r.c} rx="3" />
          <text x={136 + Math.max(4, r.v * 60)} y="18" fontSize="11" fill={AX}>≈ {r.v} pH units</text>
        </g>
      ))}
    </svg>
  );
}

/** Vacuum (Büchner) filtration setup */
export function VacuumFiltration({ maxWidth = 360 }) {
  return (
    <svg viewBox="0 0 360 260" width="100%" style={{ maxWidth }} role="img" aria-label="Vacuum filtration apparatus">
      <path d="M90,60 L190,60 L180,110 L100,110 Z" fill="#f1f5f9" stroke={AX} strokeWidth="2" />
      <line x1="95" y1="72" x2="185" y2="72" stroke="#64748b" strokeDasharray="3 2" />
      <text x="200" y="70" fontSize="11" fill={AX}>Büchner funnel + filter paper</text>
      <rect x="132" y="110" width="16" height="40" fill="#f1f5f9" stroke={AX} strokeWidth="2" />
      <rect x="122" y="118" width="36" height="14" fill="#1f2937" rx="3" />
      <text x="200" y="128" fontSize="11" fill={AX}>rubber adapter / stopper</text>
      <path d="M110,150 L110,165 L70,235 Q65,245 78,245 L202,245 Q215,245 210,235 L170,165 L170,150" fill="#e0f2fe" stroke={AX} strokeWidth="2" />
      <line x1="170" y1="170" x2="250" y2="170" stroke={AX} strokeWidth="2" />
      <text x="255" y="174" fontSize="11" fill={AX}>to vacuum</text>
      <text x="100" y="225" fontSize="11" fill={AX}>filter flask (filtrate)</text>
      <text x="20" y="30" fontSize="11" fill={KEY} fontWeight="600">Clamp the flask! Break suction before adding wash liquid.</text>
    </svg>
  );
}
