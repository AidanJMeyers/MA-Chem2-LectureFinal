import React from 'react';
import { Callout, Table, Eq, Worked, Figure, ExamTip, Mnemonic } from '../components/Visual.jsx';
import { EnergyDiagram } from '../components/Diagrams.jsx';

// ---------- Small inline diagrams for this chapter (light theme, labeled axes) ----------
const AX = '#334155';
const GRID = '#e2e8f0';
const DATA = '#0284c7';
const KEY = '#e11d48';
const OK = '#059669';
const AMB = '#d97706';

function ArrowDefs({ id, color }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill={color} />
      </marker>
    </defs>
  );
}

/** [reactant] vs time: secant = average rate, tangent = instantaneous rate, tangent at t = 0 = initial rate */
function ConcTimeCurve({ maxWidth = 500 }) {
  const x0 = 60, y0 = 250, x1 = 480, y1 = 25;
  const k = 0.25, A0 = 0.95, tmax = 10;
  const X = (t) => x0 + (t / tmax) * (x1 - x0);
  const Y = (c) => y0 - c * (y0 - y1);
  const A = (t) => A0 * Math.exp(-k * t);
  const pts = [];
  for (let i = 0; i <= 100; i++) { const t = (i / 100) * tmax; pts.push(`${X(t).toFixed(1)},${Y(A(t)).toFixed(1)}`); }
  const tan = (t0, back, fwd) => { const a = A(t0), s = -k * a; return [X(t0 - back), Y(a - s * back), X(t0 + fwd), Y(a + s * fwd)]; };
  const ini = tan(0, 0, 2.6);
  const ins = tan(6, 2, 2.5);
  return (
    <svg viewBox="0 0 500 300" width="100%" style={{ maxWidth }} role="img" aria-label="Concentration of a reactant versus time with average, instantaneous and initial rates">
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      <text x={(x0 + x1) / 2} y={y0 + 28} textAnchor="middle" fontSize="12" fill={AX}>Time →</text>
      <text x={x0 - 30} y={(y0 + y1) / 2} textAnchor="middle" fontSize="12" fill={AX} transform={`rotate(-90 ${x0 - 30} ${(y0 + y1) / 2})`}>[Reactant] (M)</text>
      <polyline points={pts.join(' ')} fill="none" stroke={DATA} strokeWidth="2.5" />
      <line x1={ini[0]} y1={ini[1]} x2={ini[2]} y2={ini[3]} stroke={KEY} strokeWidth="2" strokeDasharray="6 3" />
      <line x1={X(1)} y1={Y(A(1))} x2={X(4)} y2={Y(A(4))} stroke={AMB} strokeWidth="2" />
      <circle cx={X(1)} cy={Y(A(1))} r="4" fill={AMB} />
      <circle cx={X(4)} cy={Y(A(4))} r="4" fill={AMB} />
      <line x1={ins[0]} y1={ins[1]} x2={ins[2]} y2={ins[3]} stroke={OK} strokeWidth="2" strokeDasharray="6 3" />
      <circle cx={X(6)} cy={Y(A(6))} r="4" fill={OK} />
      <text x={X(1.9)} y={Y(0.93)} fontSize="11" fill={KEY} fontWeight="600">Initial rate = slope of tangent at t = 0</text>
      <text x={X(2.7)} y={Y(0.66)} fontSize="11" fill={AMB} fontWeight="600">Average rate = slope of secant = −Δ[A]/Δt</text>
      <text x={X(5.4)} y={Y(0.42)} fontSize="11" fill={OK} fontWeight="600">Instantaneous rate at t = 6</text>
      <text x={X(5.4)} y={Y(0.42) + 14} fontSize="11" fill={OK}>= slope of tangent at that point</text>
    </svg>
  );
}

/** Rate vs [A] for zero, first and second order */
function RateVsConc({ maxWidth = 440 }) {
  const x0 = 60, y0 = 230, x1 = 420, y1 = 20;
  const X = (f) => x0 + f * (x1 - x0);
  const Y = (f) => y0 - f * (y0 - y1);
  const sq = [];
  for (let i = 0; i <= 40; i++) { const f = i / 40; sq.push(`${X(f).toFixed(1)},${Y(0.95 * f * f).toFixed(1)}`); }
  return (
    <svg viewBox="0 0 440 270" width="100%" style={{ maxWidth }} role="img" aria-label="Rate versus concentration for zero, first and second order">
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      <text x={(x0 + x1) / 2} y={y0 + 28} textAnchor="middle" fontSize="12" fill={AX}>[A] (M)</text>
      <text x={x0 - 30} y={(y0 + y1) / 2} textAnchor="middle" fontSize="12" fill={AX} transform={`rotate(-90 ${x0 - 30} ${(y0 + y1) / 2})`}>Rate (M/s)</text>
      <line x1={X(0)} y1={Y(0.3)} x2={X(1)} y2={Y(0.3)} stroke={OK} strokeWidth="2.5" />
      <line x1={X(0)} y1={Y(0)} x2={X(1)} y2={Y(0.7)} stroke={DATA} strokeWidth="2.5" />
      <polyline points={sq.join(' ')} fill="none" stroke={KEY} strokeWidth="2.5" />
      <text x={X(0.6)} y={Y(0.3) + 16} fontSize="11" fill={OK} fontWeight="600">zero order: rate = k (flat)</text>
      <text x={X(0.6)} y={Y(0.3) + 30} fontSize="10" fill={OK}>[A] doesn’t matter</text>
      <text x={X(0.04)} y={Y(0.62)} fontSize="11" fill={DATA} fontWeight="600">first order: rate = k[A]</text>
      <text x={X(0.04)} y={Y(0.62) + 14} fontSize="10" fill={DATA}>straight line; double [A] → double rate</text>
      <text x={X(0.3)} y={Y(0.93)} fontSize="11" fill={KEY} fontWeight="600">second order: rate = k[A]²</text>
      <text x={X(0.3)} y={Y(0.93) + 14} fontSize="10" fill={KEY}>curves up; double [A] → 4 × rate</text>
    </svg>
  );
}

/** The three linear integrated-rate-law plots */
function IntegratedPlots({ maxWidth = 660 }) {
  const panels = [
    { title: 'Zero order', y: '[A]', up: false, slope: 'slope = −k', icpt: '[A]₀', law: '[A]ₜ = −kt + [A]₀' },
    { title: 'First order', y: 'ln[A]', up: false, slope: 'slope = −k', icpt: 'ln[A]₀', law: 'ln[A]ₜ = −kt + ln[A]₀' },
    { title: 'Second order', y: '1/[A]', up: true, slope: 'slope = +k', icpt: '1/[A]₀', law: '1/[A]ₜ = kt + 1/[A]₀' }
  ];
  return (
    <svg viewBox="0 0 660 220" width="100%" style={{ maxWidth }} role="img" aria-label="Linear plots for zero, first and second order reactions">
      {panels.map((p, i) => {
        const ox = i * 220;
        const ax0 = ox + 45, ay0 = 165, ax1 = ox + 205, ay1 = 35;
        const ys = p.up ? 145 : 52, ye = p.up ? 52 : 145;
        const lx = (f) => ax0 + f * (ax1 - 10 - ax0);
        const ly = (f) => ys + f * (ye - ys);
        return (
          <g key={i}>
            <text x={ox + 125} y={20} textAnchor="middle" fontSize="13" fontWeight="700" fill={KEY}>{p.title}</text>
            <line x1={ax0} y1={ay0} x2={ax1} y2={ay0} stroke={AX} strokeWidth="1.5" />
            <line x1={ax0} y1={ay0} x2={ax0} y2={ay1} stroke={AX} strokeWidth="1.5" />
            <text x={(ax0 + ax1) / 2} y={ay0 + 16} textAnchor="middle" fontSize="11" fill={AX}>time, t</text>
            <text x={ax0 - 12} y={(ay0 + ay1) / 2} textAnchor="middle" fontSize="12" fontWeight="600" fill={AX} transform={`rotate(-90 ${ax0 - 12} ${(ay0 + ay1) / 2})`}>{p.y}</text>
            <line x1={lx(0)} y1={ly(0)} x2={lx(1)} y2={ly(1)} stroke={DATA} strokeWidth="2.5" />
            {[0.15, 0.4, 0.65, 0.9].map((f) => <circle key={f} cx={lx(f)} cy={ly(f)} r="3.5" fill="white" stroke={DATA} strokeWidth="2" />)}
            <text x={ax0 + 5} y={p.up ? ys + 14 : ys - 6} fontSize="10" fill="#475569">{p.icpt} = intercept</text>
            <text x={ax0 + 88} y={p.up ? 122 : 84} fontSize="11" fontWeight="700" fill={p.up ? OK : KEY}>{p.slope}</text>
            <text x={ox + 125} y={200} textAnchor="middle" fontSize="11" fill={AX}>{p.law}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** First-order decay with successive half-lives marked */
function HalfLifeDecay({ maxWidth = 480 }) {
  const x0 = 60, y0 = 240, x1 = 460, y1 = 25;
  const tmax = 8, th = 2;
  const X = (t) => x0 + (t / tmax) * (x1 - x0);
  const Y = (f) => y0 - f * 0.9 * (y0 - y1);
  const A = (t) => Math.pow(0.5, t / th);
  const pts = [];
  for (let i = 0; i <= 80; i++) { const t = (i / 80) * tmax; pts.push(`${X(t).toFixed(1)},${Y(A(t)).toFixed(1)}`); }
  const marks = [[2, '½[A]₀', 't½'], [4, '¼[A]₀', '2t½'], [6, '⅛[A]₀', '3t½']];
  return (
    <svg viewBox="0 0 480 290" width="100%" style={{ maxWidth }} role="img" aria-label="First-order decay curve with successive half-lives">
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      <text x={(x0 + x1) / 2} y={y0 + 40} textAnchor="middle" fontSize="12" fill={AX}>Time →</text>
      <text x={x0 - 42} y={(y0 + y1) / 2} textAnchor="middle" fontSize="12" fill={AX} transform={`rotate(-90 ${x0 - 42} ${(y0 + y1) / 2})`}>[A]</text>
      <polyline points={pts.join(' ')} fill="none" stroke={DATA} strokeWidth="2.5" />
      <text x={x0 - 6} y={Y(1) + 4} fontSize="10" textAnchor="end" fill={AX}>[A]₀</text>
      {marks.map(([t, ylab, xlab]) => (
        <g key={t}>
          <line x1={x0} y1={Y(A(t))} x2={X(t)} y2={Y(A(t))} stroke={KEY} strokeDasharray="4 3" />
          <line x1={X(t)} y1={Y(A(t))} x2={X(t)} y2={y0} stroke={KEY} strokeDasharray="4 3" />
          <circle cx={X(t)} cy={Y(A(t))} r="4" fill={KEY} />
          <text x={x0 - 6} y={Y(A(t)) + 4} fontSize="10" textAnchor="end" fill={KEY}>{ylab}</text>
          <text x={X(t)} y={y0 + 15} fontSize="10" textAnchor="middle" fill={KEY}>{xlab}</text>
        </g>
      ))}
      <text x={X(3.2)} y={Y(0.85)} fontSize="11" fill={AX} fontWeight="600">First order: every t½ is the SAME length</text>
      <text x={X(3.2)} y={Y(0.85) + 15} fontSize="10" fill="#64748b">fraction left after n half-lives = (½)ⁿ</text>
    </svg>
  );
}

/** Labeled reaction-energy (reaction-coordinate) diagram */
function EnergyProfile({ exo = true, reactLabel = 'reactants', prodLabel = 'products', showRev = true, showDH = true, showTS = true, title, maxWidth = 500 }) {
  const yTS = 62;
  const yR = exo ? 165 : 215;
  const yP = exo ? 220 : 140;
  const d = `M60,${yR} L140,${yR} C190,${yR} 205,${yTS} 245,${yTS} C285,${yTS} 300,${yP} 350,${yP} L480,${yP}`;
  const id = `ep${exo ? 'x' : 'n'}${showRev ? 1 : 0}${showDH ? 1 : 0}`;
  return (
    <svg viewBox="0 0 500 290" width="100%" style={{ maxWidth }} role="img" aria-label={exo ? 'Exothermic reaction energy diagram' : 'Endothermic reaction energy diagram'}>
      <ArrowDefs id={id + 'k'} color={KEY} />
      <ArrowDefs id={id + 'a'} color={AMB} />
      <ArrowDefs id={id + 'o'} color={OK} />
      {title && <text x="270" y="16" textAnchor="middle" fontSize="12" fontWeight="700" fill={AX}>{title}</text>}
      <line x1="50" y1="262" x2="490" y2="262" stroke={AX} strokeWidth="1.5" />
      <line x1="50" y1="262" x2="50" y2="25" stroke={AX} strokeWidth="1.5" />
      <text x="270" y="284" textAnchor="middle" fontSize="12" fill={AX}>Reaction progress (reaction coordinate) →</text>
      <text x="30" y="145" textAnchor="middle" fontSize="12" fill={AX} transform="rotate(-90 30 145)">Potential energy</text>
      <line x1="100" y1={yTS} x2={showRev ? 405 : 255} y2={yTS} stroke="#cbd5e1" strokeDasharray="4 3" />
      {showDH && <line x1="140" y1={yR} x2="455" y2={yR} stroke="#cbd5e1" strokeDasharray="4 3" />}
      <path d={d} fill="none" stroke={DATA} strokeWidth="2.75" />
      <line x1="110" y1={yR - 2} x2="110" y2={yTS + 2} stroke={KEY} strokeWidth="1.8" markerStart={`url(#${id}k)`} markerEnd={`url(#${id}k)`} />
      <text x="116" y={(yR + yTS) / 2 + 4} fontSize="13" fontWeight="700" fill={KEY}>Eₐ</text>
      {showRev && <line x1="395" y1={yP - 2} x2="395" y2={yTS + 2} stroke={AMB} strokeWidth="1.8" markerStart={`url(#${id}a)`} markerEnd={`url(#${id}a)`} />}
      {showRev && <text x="401" y={(yP + yTS) / 2 + 4} fontSize="11" fontWeight="700" fill={AMB}>Eₐ (reverse)</text>}
      {showDH && <line x1="445" y1={yR} x2="445" y2={yP} stroke={OK} strokeWidth="1.8" markerEnd={`url(#${id}o)`} />}
      {showDH && <text x="451" y={(yR + yP) / 2 + 4} fontSize="11" fontWeight="700" fill={OK}>ΔH {exo ? '< 0' : '> 0'}</text>}
      {showTS && <text x="245" y={yTS - 10} textAnchor="middle" fontSize="11" fill={AX} fontWeight="600">transition state (activated complex)</text>}
      <text x="62" y={yR + 17} fontSize="11" fill={AX}>{reactLabel}</text>
      <text x="360" y={yP + 17} fontSize="11" fill={AX}>{prodLabel}</text>
    </svg>
  );
}

/** Two-step mechanism energy profile: intermediate sits in the valley; the higher hump is the slow step */
function TwoStepProfile({ maxWidth = 500 }) {
  const d = 'M60,200 L105,200 C145,200 160,55 195,55 C230,55 240,150 270,150 C300,150 312,108 335,108 C360,108 372,225 410,225 L480,225';
  return (
    <svg viewBox="0 0 500 290" width="100%" style={{ maxWidth }} role="img" aria-label="Energy profile of a two-step mechanism with an intermediate">
      <ArrowDefs id="tsk" color={KEY} />
      <line x1="50" y1="262" x2="490" y2="262" stroke={AX} strokeWidth="1.5" />
      <line x1="50" y1="262" x2="50" y2="25" stroke={AX} strokeWidth="1.5" />
      <text x="270" y="284" textAnchor="middle" fontSize="12" fill={AX}>Reaction progress →</text>
      <text x="30" y="145" textAnchor="middle" fontSize="12" fill={AX} transform="rotate(-90 30 145)">Potential energy</text>
      <line x1="80" y1="55" x2="195" y2="55" stroke="#cbd5e1" strokeDasharray="4 3" />
      <path d={d} fill="none" stroke={DATA} strokeWidth="2.75" />
      <line x1="88" y1="198" x2="88" y2="57" stroke={KEY} strokeWidth="1.8" markerStart="url(#tsk)" markerEnd="url(#tsk)" />
      <text x="94" y="130" fontSize="11" fontWeight="700" fill={KEY}>Eₐ(1)</text>
      <text x="195" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill={KEY}>TS₁ — biggest hump = SLOW step (RDS)</text>
      <text x="335" y="97" textAnchor="middle" fontSize="11" fontWeight="600" fill={OK}>TS₂ — small hump = fast step</text>
      <text x="270" y="170" textAnchor="middle" fontSize="11" fontWeight="600" fill={AMB}>intermediate</text>
      <text x="270" y="184" textAnchor="middle" fontSize="10" fill={AMB}>(valley: made in step 1, used in step 2)</text>
      <text x="62" y="217" fontSize="11" fill={AX}>reactants</text>
      <text x="415" y="242" fontSize="11" fill={AX}>products</text>
    </svg>
  );
}

/** ln k vs 1/T (Arrhenius plot) */
function ArrheniusLnK({ maxWidth = 460 }) {
  const x0 = 70, y0 = 240, x1 = 440, y1 = 25;
  const X = (f) => x0 + f * (x1 - x0);
  const Y = (f) => y0 - f * (y0 - y1);
  const pts = [[0.12, 0.85], [0.32, 0.67], [0.52, 0.49], [0.72, 0.31], [0.9, 0.15]];
  return (
    <svg viewBox="0 0 460 290" width="100%" style={{ maxWidth }} role="img" aria-label="Arrhenius plot of ln k versus 1/T">
      {[0.25, 0.5, 0.75].map((f) => <line key={f} x1={x0} x2={x1} y1={Y(f)} y2={Y(f)} stroke={GRID} />)}
      <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={AX} strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={y1} stroke={AX} strokeWidth="1.5" />
      <text x={(x0 + x1) / 2} y={y0 + 28} textAnchor="middle" fontSize="12" fill={AX}>1/T (K⁻¹)</text>
      <text x={x0 - 32} y={(y0 + y1) / 2} textAnchor="middle" fontSize="12" fill={AX} transform={`rotate(-90 ${x0 - 32} ${(y0 + y1) / 2})`}>ln k</text>
      <line x1={X(0.05)} y1={Y(0.913)} x2={X(0.97)} y2={Y(0.085)} stroke={DATA} strokeWidth="2.5" />
      {pts.map((p, i) => <circle key={i} cx={X(p[0])} cy={Y(p[1])} r="4.5" fill="white" stroke={DATA} strokeWidth="2" />)}
      <text x={X(0.1)} y={Y(0.97)} fontSize="11" fill="#475569">hot → big k</text>
      <text x={X(0.6)} y={Y(0.06)} fontSize="11" fill="#475569">cold (big 1/T) → small k</text>
      <rect x={X(0.43)} y={Y(0.97)} width="205" height="50" rx="6" fill="#f0f9ff" stroke="#7dd3fc" />
      <text x={X(0.43) + 10} y={Y(0.97) + 20} fontSize="12" fill={AX} fontWeight="700">slope = −Eₐ/R  (always negative)</text>
      <text x={X(0.43) + 10} y={Y(0.97) + 38} fontSize="11" fill={AX}>Eₐ = −slope × 8.314 J/(mol·K)</text>
    </svg>
  );
}

/** Replica of the Exam 1 Q28/Q30 figure: two paths, five numbered label boxes */
function Q28Diagram({ maxWidth = 440, boxes = true }) {
  const box = (x, y, n) => (
    <g key={n}>
      <rect x={x} y={y} width="54" height="22" rx="4" fill="white" stroke="#93c5fd" strokeWidth="1.5" />
      {boxes && <text x={x + 27} y={y + 15} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4ed8">{n}</text>}
    </g>
  );
  return (
    <svg viewBox="0 0 440 270" width="100%" style={{ maxWidth }} role="img" aria-label="Energy diagram with a blue higher-barrier path and a green lower-barrier path, five label boxes">
      <line x1="75" y1="235" x2="400" y2="235" stroke={AX} strokeWidth="1.5" />
      <line x1="75" y1="235" x2="75" y2="12" stroke={AX} strokeWidth="1.5" />
      <text x="40" y="125" textAnchor="middle" fontSize="12" fill={AX}>Energy</text>
      <text x="240" y="258" textAnchor="middle" fontSize="12" fill={AX}>Reaction progress →</text>
      <line x1="80" y1="50" x2="355" y2="50" stroke="#94a3b8" strokeDasharray="2 3" />
      <line x1="80" y1="125" x2="355" y2="125" stroke="#94a3b8" strokeDasharray="2 3" />
      <line x1="80" y1="185" x2="355" y2="185" stroke="#94a3b8" strokeDasharray="2 3" />
      <path d="M100,125 L150,125 C172,125 178,50 205,50 C232,50 245,185 272,185 L335,185" fill="none" stroke="#1e3a8a" strokeWidth="3" />
      <path d="M100,125 L150,125 C174,125 182,85 207,85 C232,85 246,185 272,185 L335,185" fill="none" stroke="#16a34a" strokeWidth="3" />
      <line x1="140" y1="30" x2="203" y2="50" stroke="#60a5fa" />
      <line x1="140" y1="30" x2="205" y2="85" stroke="#60a5fa" />
      <line x1="108" y1="125" x2="108" y2="185" stroke={AX} />
      <line x1="318" y1="50" x2="318" y2="125" stroke={AX} />
      {box(110, 10, 1)}
      {box(84, 96, 2)}
      {box(116, 150, 3)}
      {box(326, 76, 4)}
      {box(290, 196, 5)}
    </svg>
  );
}

export default {
  id: 14,
  label: 'Ch 14',
  longLabel: 'Chapter 14',
  title: 'Chemical Kinetics',
  subtitle: 'The rates of chemical reactions: rate laws, integrated laws, half-lives, Arrhenius, mechanisms & catalysts',
  objective:
    'Kinetics asks how FAST a reaction goes and by what molecular pathway (thermodynamics only tells you whether and how far). The final asks you to turn one species’ rate into another’s with stoichiometry, find a rate law and k (with units) from initial-rate data or a straight-line plot, use the zero-, first- and second-order integrated laws and half-lives, read energy diagrams (Eₐ, ΔH, transition state), do two-temperature Arrhenius calculations, and pick apart mechanisms (slow step, intermediates, catalysts, molecularity).',
  blocks: [
    {
      id: 'rates',
      title: 'Reaction rates — average, instantaneous, initial — and the stoichiometry link',
      subtitle: 'Rate = change in concentration ÷ change in time; divide by coefficients so every species reports one rate',
      images: [
        {
          src: 'ch14_kinetics/14a_avg_vs_instantaneous_rate_slide009.png',
          alt: 'Graph of [N2O5] versus time with an average-rate secant over 15 min and an instantaneous-rate tangent at [N2O5] = 0.34 M — lecture slide 9',
          caption: 'Lecture slide 9 — the same curve gives an average rate (over an interval) and an instantaneous rate (tangent at one moment).'
        },
        {
          src: 'ch14_kinetics/14a_rate_and_stoichiometry_slide008.png',
          alt: 'Rate of reaction for aA + bB → cC + dD equals −(1/a)Δ[A]/Δt = −(1/b)Δ[B]/Δt = (1/c)Δ[C]/Δt = (1/d)Δ[D]/Δt — lecture slide 8',
          caption: 'Lecture slide 8 — divide each species’ rate by its coefficient; reactants carry a minus sign.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Chemical kinetics</strong> is the study of how fast reactions happen and <em>how</em> they happen at the molecular level —
            the slides call it “information about the arrow.” Thermodynamics (Ch 18) tells you whether a reaction is spontaneous and how far it
            goes; it says nothing about speed. (Exam 1 Q16 asked exactly that: thermodynamics can determine everything <em>except</em> the rate.)
            Diamond turning into graphite is spontaneous, but it is so slow that nobody waits for it.
          </p>
          <p>
            The <strong>rate</strong> of a reaction is how much a concentration changes per unit time. Concentration is in molarity (M = mol/L),
            so rates have units of <strong>M/s</strong> (= M·s⁻¹ = mol L⁻¹ s⁻¹) or M/min, and so on. Reactants disappear (their Δ[ ] is negative)
            and products appear (Δ[ ] positive). Because we want a rate to be a positive number, a reactant’s rate gets a <strong>minus sign</strong>.
          </p>
          <Eq label="[1]">Average rate = −Δ[reactant]/Δt = +Δ[product]/Δt = (conc₂ − conc₁)/(t₂ − t₁)</Eq>
          <p>There are three “types” of rate (slide 11), and they all come from a concentration-vs-time graph:</p>
          <Table
            headers={['Type of rate', 'What it means', 'How you get it from the graph']}
            rows={[
              ['Average rate', 'Rate over a time interval Δt', 'Slope of the straight line (secant) joining two points on the curve'],
              ['Instantaneous rate', 'Rate at one particular moment', 'Slope of the tangent line touching the curve at that moment'],
              ['Initial rate', 'The instantaneous rate at t = 0, before products build up or reactants are used', 'Slope of the tangent at the very start — used in the method of initial rates']
            ]}
          />
          <Figure caption="For most reactions the curve flattens with time: as reactant is used up, collisions get rarer and the rate drops. Early on, the initial rate ≈ the instantaneous rate.">
            <ConcTimeCurve />
          </Figure>
          <Worked
            title="Worked example — average rate (lecture slides 16–20)"
            given="2 NO(g) + O₂(g) → 2 NO₂(g). Between 50.0 s and 100.0 s, [NO] drops from 0.0250 M to 0.0100 M."
            steps={[
              'Average rate of disappearance of NO = −Δ[NO]/Δt = −(0.0100 M − 0.0250 M)/(100.0 s − 50.0 s)',
              '= −(−0.0150 M)/(50.0 s) = 3.00 × 10⁻⁴ M/s  (the minus sign in front cancels the negative Δ, so the rate is positive)',
              'O₂: for every 2 mol NO used, 1 mol O₂ is used → rate of O₂ disappearance = 3.00 × 10⁻⁴ × (1/2) = 1.50 × 10⁻⁴ M/s',
              'NO₂: 2 mol NO₂ form per 2 mol NO → rate of NO₂ appearance = 3.00 × 10⁻⁴ M/s',
              'The “rate of reaction” itself = (1/2)(3.00 × 10⁻⁴) = 1.50 × 10⁻⁴ M/s — the same as O₂’s, because O₂ has a coefficient of 1 (slide 20)'
            ]}
            answer="NO: 3.00 × 10⁻⁴ M/s · O₂: 1.50 × 10⁻⁴ M/s · NO₂: 3.00 × 10⁻⁴ M/s"
          />
          <p>
            <strong>Why the coefficients matter.</strong> In 2 NO + O₂ → 2 NO₂, NO is used up twice as fast as O₂, so the species do not all
            change at the same rate. To get one number for “the rate of the reaction,” divide each species’ rate by its own coefficient:
          </p>
          <Eq label="[2]">aA + bB → cC + dD:   Rate = −(1/a)Δ[A]/Δt = −(1/b)Δ[B]/Δt = +(1/c)Δ[C]/Δt = +(1/d)Δ[D]/Δt</Eq>
          <Worked
            title="Worked example — converting between species (Exam 1 Q36 type)"
            given="2 N₂O₅(g) → 4 NO₂(g) + O₂(g). N₂O₅ disappears at 1.60 mol/min (call it M/min in a fixed volume)."
            steps={[
              'Rate of reaction = (1/2)(1.60) = 0.800 mol/min',
              'NO₂ appears at 4 × 0.800 = 3.20 mol/min  (shortcut: 1.60 × 4/2)',
              'O₂ appears at 1 × 0.800 = 0.800 mol/min  (shortcut: 1.60 × 1/2)',
              'Sanity check: the species with the bigger coefficient always changes faster.'
            ]}
            answer="NO₂: 3.20 mol/min · O₂: 0.800 mol/min"
          />
          <Callout kind="warn" title="Sign traps">
            “Rate of disappearance of X” is normally quoted as a positive number, but Δ[X]/Δt itself is negative. The question bank’s NOCl
            question lists “–0.360 M/s” as the answer for the rate of NOCl disappearance — that is Δ[NOCl]/Δt. If the only choice with the
            right magnitude has a minus sign, pick it; just don’t let the sign change your multiplying. Also: multiply by (wanted coefficient ÷
            given coefficient) — dividing the wrong way is the classic wrong answer (0.090 instead of 0.360).
          </Callout>
          <ExamTip>
            Exam 1 Q36 gave the N₂O₅ disappearance rate and asked for the NO₂ appearance rate (3.20 mol/min). The question bank asks the same
            thing for 2 NOCl → 2 NO + Cl₂, and one bank item tests the statement “the rate of disappearance of O₂ is two times the rate of
            appearance of NO₂” (false — it is half). The study guide lists average, instantaneous and initial rate by name, so know the three
            definitions word for word.
          </ExamTip>
          <Mnemonic title="Relative rates" means="Rate = −(1/a)Δ[A]/Δt = (1/c)Δ[C]/Δt: divide by coefficients; reactants get a minus sign.">
            Everybody divides by their own coefficient so they all finish together — and the reactants are the ones getting screwed (used up),
            so they’re the ones who get the minus sign.
          </Mnemonic>
        </>
      )
    },
    {
      id: 'factors',
      title: 'Factors that affect the rate',
      subtitle: 'Concentration, temperature, physical state / surface area, and catalysts',
      images: [
        {
          src: 'ch14_kinetics/14b_concentration_mg_hcl_slide025.png',
          alt: 'Mg ribbon in 0.3 M HCl versus 6 M HCl with a graph of mass of Mg versus time — lecture slide 25',
          caption: 'Lecture slide 25 — the same Mg ribbon disappears in seconds in 6 M HCl but takes ~400 s in 0.3 M HCl.'
        },
        {
          src: 'ch14_kinetics/14b_physical_state_powder_slide023.png',
          alt: 'A substance sitting in a dish beside a burner versus the same substance sprayed as a fine powder into the flame, producing a fireball — lecture slide 23',
          caption: 'Lecture slide 23 — physical state: a fine powder (huge surface area) burns explosively.'
        }
      ],
      content: (
        <>
          <p>
            Four things change how fast a reaction goes (slides 5 and 21). Every one of them works by changing the number of
            <strong> effective collisions</strong> per second — collisions with enough energy and the right orientation to actually react (the
            collision theory block explains this in detail).
          </p>
          <Table
            headers={['Factor', 'What it does to the rate', 'Why (collision picture)', 'Changes k?']}
            rows={[
              ['Reactant concentration (or gas pressure)', 'Higher concentration → usually faster', 'More molecules per litre → more collisions per second', 'No — k is the same; only the [ ] terms in the rate law change (and nothing changes for a zero-order reactant)'],
              ['Temperature', 'Higher T → faster (roughly ×2 per +10 °C for many reactions)', 'Molecules move faster: more frequent collisions AND a much larger fraction with energy ≥ Eₐ', 'Yes — k increases (Arrhenius equation)'],
              ['Physical state / surface area', 'Finely divided solids, gases and solutions react faster than lumps', 'Only particles at the surface can collide; grinding a solid exposes far more surface', 'Not Eₐ — it just exposes more particles to collide (the measured k of a solid–liquid/gas reaction grows with the surface area)'],
              ['Catalyst', 'Faster (both forward and reverse)', 'Provides a different pathway with a lower Eₐ, so more collisions are energetic enough', 'Yes — k increases because Eₐ is lower']
            ]}
          />
          <p>
            Lecture examples: bleach oxidizing a blue dye is visibly faster at 54 °C than at 22 °C (slide 22); powdered material blasts into a
            fireball while a pile of it just sits in a dish (slide 23); H₂O₂ decomposes rapidly over solid MnO₂ and inside a bombardier beetle
            (slide 24); Mg dissolves far faster in 6 M than in 0.3 M HCl (slide 25).
          </p>
          <Callout kind="info" title="Why the rate depends on concentration (slide 26)">
            As concentration increases, so does the number of collisions; as collisions increase, so does the probability of reaction. The
            mathematical relationship between rate and concentration is the <strong>rate law</strong> — the next block.
          </Callout>
          <Callout kind="warn" title="Trap: what changes the RATE vs what changes the RATE CONSTANT">
            Concentration changes the rate but NOT k. Temperature and a catalyst change k itself. The question bank asks which factors “affect the
            value of the rate constant” for Rate = k[A]²[B]: decreasing the temperature and adding a catalyst do; decreasing [A] does not (it
            lowers the rate, not k).
          </Callout>
          <ExamTip>
            Exam 1 Q34: “Which factor increases the rate of the endothermic reaction?” — increasing temperature, increasing a reactant
            concentration, and increasing surface area: <strong>all of these</strong>. The question bank asks the same idea as “1. catalyst,
            2. temperature, 3. physical state → 1, 2, and 3.” Note that “endothermic” is a distractor: higher T speeds up exothermic reactions
            too — kinetics doesn’t care about the sign of ΔH.
          </ExamTip>
          <Mnemonic title="What changes k" means="Only temperature and a catalyst change k; concentration only changes the rate.">
            Only heat and a wingman change how easily anyone gets lucky (k). Cramming more people into the club (concentration) means more
            hookups per minute, but everyone’s odds per bump stay the same.
          </Mnemonic>
        </>
      )
    },
    {
      id: 'rate-laws',
      title: 'Rate laws, the rate constant k and reaction order',
      subtitle: 'Rate = k[A]ˣ[B]ʸ — orders are measured, never read off the balanced equation',
      images: [
        {
          src: 'ch14_kinetics/14c_reaction_order_not_coefficients_slide027.png',
          alt: 'For aA + bB → cC + dD, Rate = k[A]^x[B]^y; x and y are orders determined from experiment and are NOT the stoichiometric coefficients — lecture slide 27',
          caption: 'Lecture slide 27 — x and y are found by experiment; they are NOT the coefficients.'
        },
        {
          src: 'ch14_kinetics/14c_units_of_k_slide031.png',
          alt: 'Units of k by overall order: 1 s^-1, 2 M^-1 s^-1, 3 M^-2 s^-1, 4 M^-3 s^-1, 0 M s^-1, −1 M^2 s^-1 — lecture slide 31',
          caption: 'Lecture slide 31 — rate is always M s⁻¹, so the units of k depend on the overall order.'
        }
      ],
      content: (
        <>
          <p>
            A <strong>rate law</strong> (rate equation) connects the rate to the reactant concentrations. For aA + bB → products:
          </p>
          <Eq label="[3]">Rate = k[A]ˣ[B]ʸ</Eq>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>k</strong> = the <strong>rate constant</strong>: a proportionality constant that converts concentrations into a rate. It depends on
              temperature (and on whether a catalyst is present) but NOT on concentration. Always report k with the temperature it was measured at.</li>
            <li><strong>x, y</strong> = the <strong>order</strong> with respect to each reactant (“first order in A”, “second order in B”). They tell you how
              strongly the rate responds to that concentration.</li>
            <li><strong>Overall order</strong> = the sum of the exponents, x + y (+ …).</li>
            <li>Orders can be 0, positive or negative integers, or fractions (½, 3/2, ⅔ — slide 28). A first-order term is written with no exponent.</li>
            <li>Orders <strong>must be determined experimentally</strong> (initial rates or graphs). The balanced overall equation does NOT give them —
              the only exception is a single <em>elementary step</em> (mechanisms block).</li>
          </ul>
          <Figure caption="How the rate responds to [A] for each order. Zero order: rate = k[A]⁰ = k, so the rate doesn’t depend on [A] at all (Exam 1 Q26).">
            <RateVsConc />
          </Figure>
          <Table
            headers={['Overall order', 'Example rate law', 'Units of k', 'If [A] doubles, rate ×']}
            rows={[
              ['0', 'Rate = k', 'M s⁻¹ (M/s)', '1 (no change)'],
              ['1', 'Rate = k[A]', 's⁻¹', '2'],
              ['2', 'Rate = k[A]² or k[A][B]', 'M⁻¹ s⁻¹', '4 (for [A]²)'],
              ['3', 'Rate = k[A]²[B]', 'M⁻² s⁻¹', '4 (doubling A); 2 (doubling B)'],
              ['4', 'Rate = k[NO]³[H₂]', 'M⁻³ s⁻¹', '8 (doubling NO)'],
              ['n (general)', '—', 'M⁽¹⁻ⁿ⁾ s⁻¹', '2ˣ for the reactant doubled']
            ]}
          />
          <Eq label="[4]">units of k = (M/s) ÷ Mⁿ = M⁽¹⁻ⁿ⁾·s⁻¹   (n = overall order)</Eq>
          <Worked
            title="Worked example — write the rate law, overall order and units (lecture slides 33–36)"
            given="2 NO(g) + 2 H₂(g) → N₂(g) + 2 H₂O(g) is found experimentally to be first order in H₂ and third order in NO."
            steps={[
              'Rate law: Rate = k[NO]³[H₂]   (note: NO’s coefficient is 2 but its order is 3 — the equation does not give orders)',
              'Overall order = 3 + 1 = 4 (“fourth order”)',
              'Units: M/s = k × M³ × M = k × M⁴ → k = (M/s)/M⁴ = M⁻³ s⁻¹'
            ]}
            answer="Rate = k[NO]³[H₂]; 4th order; k in M⁻³ s⁻¹"
          />
          <Worked
            title="Worked example — how much does the rate change? (Exam 1 Q33/Q37 type)"
            given="Rate = k[A]²[B]. [A] is tripled and [B] is cut in half (same temperature, so k is unchanged)."
            steps={[
              'New rate / old rate = (factor on A)^order × (factor on B)^order',
              '= (3)² × (½)¹ = 9 × 0.5',
              '= 4.5 — the rate becomes 4.5 times faster'
            ]}
            answer="Rate × 4.5"
          />
          <Worked
            title="Worked example — calculate a rate from the rate law"
            given="Rate = k[NO]²[O₂], k = 25.0 M⁻² s⁻¹, [NO] = 0.0400 M, [O₂] = 0.0200 M"
            steps={[
              'Rate = (25.0 M⁻² s⁻¹)(0.0400 M)²(0.0200 M)',
              '= 25.0 × 1.60 × 10⁻³ × 0.0200 M⁻² s⁻¹ · M³',
              '= 8.00 × 10⁻⁴ M/s  (units check: M⁻²·M³·s⁻¹ = M s⁻¹ ✓)'
            ]}
            answer="Rate = 8.00 × 10⁻⁴ M/s"
          />
          <Callout kind="danger" title="Most common mistake in this chapter">
            Writing the orders from the coefficients of the overall equation. For X + 2Y → 4Z with Rate = k[X][Y], the overall order is 1 + 1 = 2
            — not 3, and not 4 (Exam 1 Q22). Slide 97: if 2NO₂ + F₂ → 2FNO₂ followed its equation it would be 3rd order, but the measured
            rate law is k[NO₂][F₂] (2nd order).
          </Callout>
          <ExamTip>
            Exam 1 asked: overall order from a rate law (Q22, supplement Q9 — both 2nd order), zero-order behavior (Q26: rate “not proportional” to
            [A]), units of k for Rate = k[X]²[Y] (Q31: 1/(M²·s)), the new rate after doubling [A] in a 2nd-order reaction (Q33: ×4 → 0.0800 M/s),
            and the effect of ×5 [B] when Rate = k[A][B]² (Q37: ×25). The question bank asks for a rate from k = 4.7 × 10² M⁻²s⁻¹ and two
            concentrations, and which statements about −Δ[NO]/Δt = k[NO]²[O₂] are true (overall order 3 ✓; “fifth order from the equation” ✗).
          </ExamTip>
          <Mnemonic title="Orders vs coefficients" means="Reaction orders come from experiment, not the balanced equation (except for an elementary step).">
            Coefficients are what the equation brags about; orders are what actually happens in bed — and the only way to find out is to run the
            experiment. (Elementary steps are the one partner who doesn’t lie: for them, coefficient = order.)
          </Mnemonic>
          <Mnemonic title="Units of k" means="k = M^(1−n) s⁻¹: zero order M/s, first s⁻¹, second M⁻¹s⁻¹, third M⁻²s⁻¹.">
            Rate always wears M/s. Zero order: k wears the same pants (M/s). First order: k is a pure one-per-second quickie (s⁻¹). Every order
            after that shoves one more M⁻¹ into k’s pants: second M⁻¹s⁻¹, third M⁻²s⁻¹.
          </Mnemonic>
        </>
      )
    },
    {
      id: 'initial-rates',
      title: 'The method of initial rates',
      subtitle: 'Compare trials where only one concentration changes → order; then plug in → k with units',
      images: [
        {
          src: 'ch14_kinetics/14d_initial_rates_data_slide041.png',
          alt: 'Initial-rate data for 2NO + 2H2 → N2 + 2H2O: trials 1–3 with [NO]0, [H2]0 and initial rate in M/min; trials 1 and 3 hold [NO] constant — lecture slide 41',
          caption: 'Lecture slide 41 — trials 1 and 3 hold [NO] constant, so any rate change is due to H₂.'
        },
        {
          src: 'ch14_kinetics/14d_initial_rates_solve_x_slide045.png',
          alt: 'Ratio of trial 2 to trial 1: 24 = 2^x × 3, so 2^x = 8 and x = 3 using logs — lecture slide 45',
          caption: 'Lecture slide 45 — when both concentrations change, divide out the order you already know, then solve with logs.'
        }
      ],
      content: (
        <>
          <p>
            The <strong>method of initial rates</strong> finds the orders experimentally. You run the reaction several times (“trials”), each with
            different starting concentrations, and measure the <em>initial</em> rate of each (initial, so the concentrations are exactly the
            known starting values). Then compare trials in pairs.
          </p>
          <Eq label="[5]">Rate₂/Rate₁ = ([A]₂/[A]₁)ˣ × ([B]₂/[B]₁)ʸ   (k cancels — same temperature)</Eq>
          <ol className="list-decimal ml-6 text-sm space-y-1">
            <li>Find two trials in which <strong>only one</strong> reactant’s concentration changes.</li>
            <li>Divide the larger rate by the smaller (or trial 2 by trial 1 — just be consistent top and bottom).</li>
            <li>Solve (concentration ratio)ˣ = (rate ratio). Easy ratios by inspection; awkward ones with logs: x = log(rate ratio) / log(conc ratio).</li>
            <li>Repeat for every reactant. If no pair holds the other reactant constant, divide out the factor from the order you already know (slide 45).</li>
            <li>Write the rate law, then pick ANY one trial, plug in, and solve for k. Work out the units of k from the overall order.</li>
          </ol>
          <Table
            headers={['Concentration ×', 'Rate ×', 'Order']}
            rows={[
              ['2', '1 (no change)', '0'],
              ['2', '2', '1'],
              ['2', '4', '2'],
              ['2', '8', '3'],
              ['3', '9', '2'],
              ['2', '√2 = 1.41', '½'],
              ['2', '0.5', '−1 (rate goes DOWN as [ ] goes up)']
            ]}
          />
          <Table
            headers={['Trial', '[NO]₀ (M)', '[H₂]₀ (M)', 'Initial rate (M/min)']}
            rows={[
              ['1', '0.0100', '0.0100', '0.00600'],
              ['2', '0.0200', '0.0300', '0.144'],
              ['3', '0.0100', '0.0200', '0.0120']
            ]}
          />
          <Worked
            title="Worked example — 2NO + 2H₂ → N₂ + 2H₂O at 1280 °C (lecture slides 40–47)"
            steps={[
              'Order in H₂ (trials 3 and 1, [NO] constant): 0.0120/0.00600 = (0.0200/0.0100)ʸ → 2.00 = 2ʸ → y = 1',
              'Order in NO: no pair holds [H₂] constant, so use trials 2 and 1 and divide out H₂: 0.144/0.00600 = (0.0200/0.0100)ˣ × (0.0300/0.0100)¹',
              '24.0 = 2ˣ × 3 → 2ˣ = 8 → x = log 8 / log 2 = 3',
              'Rate law: Rate = k[NO]³[H₂]; overall order = 3 + 1 = 4',
              'k from trial 3: k = 0.0120 M/min ÷ [(0.0100 M)³(0.0200 M)] = 0.0120 ÷ (2.00 × 10⁻⁸) M⁻⁴·M/min',
              'k = 6.00 × 10⁵ M⁻³ min⁻¹  (4th order → M⁻³; the time unit follows the data, here minutes)'
            ]}
            answer="Rate = (6.00 × 10⁵ M⁻³ min⁻¹)[NO]³[H₂]"
          />
          <Worked
            title="Worked example — spotting a zero-order reactant"
            given="A + B → C. Trial 1: [A] = 0.100, [B] = 0.100, rate = 2.0 × 10⁻³ M/s. Trial 2: [A] = 0.250, [B] = 0.100, rate = 5.0 × 10⁻³ M/s. Trial 3: [A] = 0.100, [B] = 0.300, rate = 2.0 × 10⁻³ M/s."
            steps={[
              'A (trials 2 vs 1): 5.0/2.0 = 2.5 and 0.250/0.100 = 2.5 → 2.5 = 2.5ˣ → x = 1',
              'B (trials 3 vs 1): rate ratio = 1.0 while [B] tripled → 1 = 3ʸ → y = 0 (B doesn’t affect the rate)',
              'Rate = k[A]; k = 2.0 × 10⁻³ M/s ÷ 0.100 M = 2.0 × 10⁻² s⁻¹ (first order overall → s⁻¹)'
            ]}
            answer="Rate = (2.0 × 10⁻² s⁻¹)[A] — zero order in B"
          />
          <Callout kind="warn" title="Traps">
            (1) Don’t compare two trials where both concentrations change unless you divide out the known order. (2) Ratios that aren’t whole
            numbers (1.5, 1.7…) are normal — use logs: e.g. [B] × 1.70 with rate × 2.89 → x = log 2.89/log 1.70 = 2.00. (3) k needs units: the
            exam answer choices differ only in k’s value and units. (4) A single-reactant table (A → B + C) works the same way: if rate ∝ [A],
            it is first order and k = rate/[A].
          </Callout>
          <ExamTip>
            The question bank gives two initial-rate tables and five candidate rate laws each (A → B + C: first order, k = 1.5 × 10⁻⁴ s⁻¹;
            A + B → C: Rate = 24.0 M⁻²s⁻¹[A][B]²). The study guide says you must get “the order of the reaction with respect to each reactant” and
            “the rate constant (including appropriate units).” Exam 1 Q19 asked you to explain in words how order is determined — describe this
            method AND the graphical method (next block).
          </ExamTip>
          <Mnemonic title="Double the dose" means="Doubling a concentration: rate ×1 → 0th order, ×2 → 1st, ×4 → 2nd, ×8 → 3rd.">
            Double the dose and watch the reaction: twice as fast → first order; four times as fast → second order (it really likes it); eight
            times → third order; no change at all → zero order, it couldn’t give less of a damn.
          </Mnemonic>
        </>
      )
    },
    {
      id: 'integrated',
      title: 'Integrated rate laws and the graphical method',
      subtitle: 'Concentration vs time for zero, first and second order — and which plot comes out straight',
      images: [
        {
          src: 'ch14_kinetics/14e_integrated_rate_law_summary_slide056.png',
          alt: 'Table 15.1 characteristic properties: order 0, 1, 2 with rate equation, integrated rate equation, straight-line plot ([R] vs t, ln[R] vs t, 1/[R] vs t), slope (−k, −k, +k) and k units — lecture slide 56',
          caption: 'Lecture slide 56 — the whole block on one table. Note the slopes: −k, −k, +k.'
        },
        {
          src: 'ch14_kinetics/14e_first_order_ln_plot_slide050.png',
          alt: 'First-order kinetics: ln[A]t = −kt + ln[A]0, plot of ln[A] vs t is a straight line with slope −k and y-intercept ln[A]0 — lecture slide 50',
          caption: 'Lecture slide 50 — first order: ln[A] vs t is a straight line, slope −k, intercept ln[A]₀.'
        }
      ],
      content: (
        <>
          <p>
            The rate law tells you the rate at one instant. The <strong>integrated rate law</strong> (calculus done for you) tells you the
            <em> concentration at any time</em>: “how much is left after 10 minutes?” or “how long until only 0.10 M remains?” Each order has its
            own equation, and each contains four quantities — <strong>[A]₀</strong> (initial concentration), <strong>[A]ₜ</strong> (concentration at
            time t), <strong>t</strong> and <strong>k</strong>. The study guide says: given any three, find the fourth.
          </p>
          <Eq label="[6] zero order">[A]ₜ = −kt + [A]₀</Eq>
          <Eq label="[7] first order">ln([A]ₜ/[A]₀) = −kt    (same thing: ln[A]ₜ = −kt + ln[A]₀)</Eq>
          <Eq label="[8] second order">1/[A]ₜ = kt + 1/[A]₀</Eq>
          <p>
            Each equation has the form of a straight line, <strong>y = mx + b</strong>, with time as x. That is the
            <strong> graphical method</strong> of finding the order: plot the data three ways and see which one is a straight line.
          </p>
          <Figure caption="Only ONE of these is straight for a given reaction. Zero and first order slope DOWN (−k); second order slopes UP (+k) because 1/[A] grows as [A] shrinks.">
            <IntegratedPlots />
          </Figure>
          <Table
            headers={['Order', 'Rate law', 'Integrated law (master sheet form)', 'Straight-line plot', 'Slope', 'Intercept', 'Units of k', 'Half-life']}
            rows={[
              ['0', 'Rate = k', '[A]ₜ = −kt + [A]₀', '[A] vs t', '−k', '[A]₀', 'M s⁻¹', '[A]₀/2k'],
              ['1', 'Rate = k[A]', 'ln([A]ₜ/[A]₀) = −kt', 'ln[A] vs t', '−k', 'ln[A]₀', 's⁻¹', '0.693/k'],
              ['2', 'Rate = k[A]²', '1/[A]ₜ = kt + 1/[A]₀', '1/[A] vs t', '+k', '1/[A]₀', 'M⁻¹ s⁻¹', '1/(k[A]₀)']
            ]}
          />
          <Worked
            title="Worked example — first order, solve for k (lecture slides 51–53)"
            given="N₂O₅ decomposes by first-order kinetics. 2.56 mg is present initially; 2.50 mg remains after 4.26 min. Find k in s⁻¹."
            steps={[
              'Do we need the container volume? No: [A]ₜ/[A]₀ is a RATIO, so mass/V ÷ mass/V — the volume and the mass units cancel. Masses, moles or pressures all work for first order.',
              'ln([A]ₜ/[A]₀) = −kt → ln(2.50/2.56) = −k(4.26 min × 60 s/min)',
              'ln(0.9766) = −0.02372 = −k(255.6 s)',
              'k = 0.02372 / 255.6 s = 9.28 × 10⁻⁵ s⁻¹'
            ]}
            answer="k = 9.3 × 10⁻⁵ s⁻¹"
          />
          <Worked
            title="Worked example — first order, solve for [A]ₜ"
            given="First order, k = 4.80 × 10⁻³ s⁻¹, [A]₀ = 0.500 M. Find [A] after 300. s."
            steps={[
              'ln([A]ₜ/0.500) = −(4.80 × 10⁻³ s⁻¹)(300. s) = −1.44',
              '[A]ₜ/0.500 = e⁻¹·⁴⁴ = 0.2369   (use the eˣ key — undo ln with e, not 10ˣ)',
              '[A]ₜ = 0.500 × 0.2369 = 0.118 M'
            ]}
            answer="[A] = 0.118 M"
          />
          <Worked
            title="Worked example — zero order, solve for t"
            given="Zero order, k = 3.0 × 10⁻³ M/s, [A]₀ = 0.250 M. How long until [A] = 0.100 M?"
            steps={[
              '[A]ₜ = −kt + [A]₀ → t = ([A]₀ − [A]ₜ)/k',
              't = (0.250 − 0.100) M ÷ 3.0 × 10⁻³ M/s',
              't = 0.150 / 3.0 × 10⁻³ = 50. s'
            ]}
            answer="t = 50. s"
          />
          <Worked
            title="Worked example — second order, solve for [A]ₜ"
            given="Second order, k = 0.540 M⁻¹ s⁻¹, [A]₀ = 0.0800 M. Find [A] after 60.0 s."
            steps={[
              '1/[A]ₜ = kt + 1/[A]₀ = (0.540 M⁻¹ s⁻¹)(60.0 s) + 1/0.0800 M',
              '= 32.4 M⁻¹ + 12.5 M⁻¹ = 44.9 M⁻¹',
              '[A]ₜ = 1/44.9 = 0.0223 M   (don’t forget to flip back at the end!)'
            ]}
            answer="[A] = 0.0223 M"
          />
          <Worked
            title="Worked example — graphical method: which order?"
            given="t (s): 0, 50, 100, 150   [A] (M): 0.100, 0.0500, 0.0333, 0.0250"
            steps={[
              '[A] vs t: drops 0.050, then 0.0167, then 0.0083 per 50 s → NOT constant → not zero order',
              'ln[A]: −2.303, −2.996, −3.402, −3.689 → drops 0.693, 0.406, 0.287 → NOT constant → not first order',
              '1/[A]: 10.0, 20.0, 30.0, 40.0 M⁻¹ → rises exactly 10.0 every 50 s → STRAIGHT LINE → second order',
              'Slope = +k = (40.0 − 10.0) M⁻¹ / (150 − 0) s = 0.200 M⁻¹ s⁻¹'
            ]}
            answer="Second order, k = 0.200 M⁻¹ s⁻¹"
          />
          <Callout kind="danger" title="Slide errors to ignore">
            Slide 54 sketches the second-order 1/[A] vs t line going DOWN with “slope = −k.” That is wrong: as [A] falls, 1/[A] rises, so the line
            goes UP with slope <strong>+k</strong> — which is what the study guide (“slope = +k”) and the table on slide 56 say. Slide 55 also has
            a typo in the zero-order law (“[A]ₜ = −kt = [A]₀”); it should be [A]ₜ = −kt <strong>+</strong> [A]₀.
          </Callout>
          <Callout kind="tip" title="Calculator habits">
            “ln” is the natural log (base e), not “log”. Keep time units consistent with k (convert minutes to seconds if k is in s⁻¹). For first
            order you may plug in masses, moles, pressures or % remaining because only the ratio matters; for zero and second order you need
            real concentrations.
          </Callout>
          <ExamTip>
            The study guide spells out the graphical method (“[R] vs t linear → zero order, slope −k; ln[R] vs t → first order, slope −k; 1/[R]
            vs t → second order, slope +k”) and says you must find any one of [R]₀, [R]ₜ, t or k given the other three. Exam 1 Q19 (“Explain how
            the order of a reaction can be determined”) expects this method as one of the two answers.
          </ExamTip>
          <Mnemonic title="Which plot is straight" means="Order 0 → [A] vs t; order 1 → ln[A] vs t; order 2 → 1/[A] vs t (the only one with slope +k).">
            Raw, Log, Flip — 0, 1, 2. Zero order you take it raw, first order you drop a log (ln), second order you flip it over (1/[A]) — and
            the one you flip over is the only one that gets it UP (slope +k).
          </Mnemonic>
        </>
      )
    },
    {
      id: 'half-life',
      title: 'Half-life',
      subtitle: 't½ = [A]₀/2k (zero) · 0.693/k (first) · 1/(k[A]₀) (second)',
      images: [
        {
          src: 'ch14_kinetics/14f_half_life_graph_slide057.png',
          alt: 'Partial pressure of azomethane versus time: first half-life 1900 s (P = 1/2 of 820 mm Hg), second half-life ends at 3800 s (P = 1/4) — lecture slide 57',
          caption: 'Lecture slide 57 — azomethane: 1900 s to fall to ½, another 1900 s to fall to ¼ (first order).'
        },
        {
          src: 'ch14_kinetics/14f_first_order_half_life_slide058.png',
          alt: 'Derivation: ln(2[A]0/[A]0) = kt½, ln 2 = kt½, t½ = ln2/k = 0.693/k; half-life is independent of initial concentration — lecture slide 58',
          caption: 'Lecture slide 58 — set [A]ₜ = ½[A]₀ in the first-order law: t½ = 0.693/k, independent of [A]₀.'
        }
      ],
      content: (
        <>
          <p>
            The <strong>half-life (t½)</strong> is the time it takes for the concentration (or amount) of a reactant to fall to <strong>one-half</strong> of
            its starting value (slide 57). Each formula comes from setting [A]ₜ = ½[A]₀ in that order’s integrated law. For first order:
            ln(½) = −kt½ → ln 2 = kt½ → t½ = 0.693/k.
          </p>
          <Eq label="[9]">Zero order: t½ = [A]₀/2k     First order: t½ = 0.693/k     Second order: t½ = 1/(k[A]₀)</Eq>
          <Table
            headers={['Order', 't½ formula', 'Depends on [A]₀?', 'Successive half-lives', 'Typical example']}
            rows={[
              ['0', '[A]₀/2k', 'Yes — proportional to [A]₀', 'Each one is HALF as long as the one before', 'Reactions on a saturated catalyst surface'],
              ['1', '0.693/k', 'NO — constant', 'All equal', 'Radioactive decay, N₂O₅ and azomethane decomposition, drug elimination'],
              ['2', '1/(k[A]₀)', 'Yes — inversely', 'Each one is TWICE as long as the one before', '2 NO₂ → 2 NO + O₂']
            ]}
          />
          <Figure caption="First order: after 1, 2, 3 half-lives you have ½, ¼, ⅛ of [A]₀ — the same time interval each time.">
            <HalfLifeDecay />
          </Figure>
          <Eq label="[10]">First order: fraction remaining after n half-lives = (½)ⁿ,   n = t / t½</Eq>
          <Worked
            title="Worked example — whole number of half-lives (lecture slide 59)"
            given="A first-order isotope with t½ = 12.3 years. Start with 1.50 mg. How much is left after 49.2 years?"
            steps={[
              'Number of half-lives n = 49.2 / 12.3 = 4.00',
              '1.50 → 0.75 → 0.375 → 0.1875 → 0.094 mg  (halve four times)',
              'Or in one line: 1.50 mg × (½)⁴ = 1.50/16 = 0.0938 mg'
            ]}
            answer="≈ 0.094 mg remains"
          />
          <Worked
            title="Worked example — the two-step problem (t½ → k → t)"
            given="A first-order reaction has t½ = 25.0 min. How long does it take [A] to fall from 0.800 M to 0.150 M?"
            steps={[
              'Step 1, k from t½: k = 0.693 / 25.0 min = 0.02772 min⁻¹',
              'Step 2, integrated law: ln(0.150/0.800) = −(0.02772 min⁻¹)t',
              'ln(0.1875) = −1.674 → t = 1.674 / 0.02772 = 60.4 min',
              'Check: 0.800 → 0.400 (25 min) → 0.200 (50 min) → 0.150 is a bit later than 50 min ✓'
            ]}
            answer="t ≈ 60.4 min"
          />
          <Worked
            title="Worked example — second-order half-lives"
            given="Second order, k = 0.0500 M⁻¹ s⁻¹, [A]₀ = 0.200 M."
            steps={[
              'First t½ = 1/(k[A]₀) = 1/(0.0500 × 0.200) = 1/0.0100 = 100. s (0.200 → 0.100 M)',
              'Second t½ starts at [A] = 0.100 M: 1/(0.0500 × 0.100) = 200. s (0.100 → 0.0500 M)',
              'Each half-life doubles — the signature of second order'
            ]}
            answer="100. s, then 200. s"
          />
          <Callout kind="warn" title="Traps">
            Use 0.693/k ONLY for first order. If the time is not a whole number of half-lives, don’t try to “halve” — find k and use the integrated
            law. Make sure t and t½ are in the same units. Zero-order t½ = [A]₀/2k: the 2 is in the denominator with k, not with [A]₀.
          </Callout>
          <ExamTip>
            Exam 1 Q18 asked you to “Define half-life” and Q32 asked which formula is the first-order half-life (t½ = 0.693/k — the distractors
            were the second-order 1/k[A]₀ and zero-order [A]₀/2k). Q20 matched t₁/₂ to “half-life.” The study guide warns “you may need two
            steps” — that is the t½ → k → t problem above.
          </ExamTip>
          <Mnemonic title="Half-life formulas" means="Zero: t½ ∝ [A]₀ ([A]₀/2k). Second: t½ ∝ 1/[A]₀ (1/k[A]₀). First: no [A]₀ at all (0.693/k).">
            Zero order: the more you’ve got, the longer it lasts ([A]₀ on top). Second order: the more you’ve got, the faster you finish ([A]₀ on
            the bottom). First order doesn’t give a shit how much you start with — 0.693/k, same half-life every single time.
          </Mnemonic>
        </>
      )
    },
    {
      id: 'collision-energy',
      title: 'Collision theory, activation energy and reaction-energy diagrams',
      subtitle: 'Collide + enough energy (≥ Eₐ) + right orientation; reading Eₐ, ΔH and the transition state off a diagram',
      images: [
        {
          src: 'ch14_kinetics/14g_energy_diagram_no2_co_slide063.png',
          alt: 'Energy diagram for NO2 + CO → NO + CO2: Ea = 132 kJ/mol, reverse Ea = 358 kJ/mol, ΔH = −226 kJ/mol, transition state at the peak — lecture slide 63',
          caption: 'Lecture slide 63 — NO₂ + CO: Eₐ = 132, Eₐ(reverse) = 358, ΔH = −226 kJ/mol; the transition state sits at the peak.'
        },
        {
          src: 'ch14_kinetics/14g_energy_distribution_temperature_slide065.png',
          alt: 'Distribution of molecular energies at a lower temperature T1 and higher temperature T2 with the minimum energy Ea marked; more molecules exceed Ea at T2 — lecture slide 65',
          caption: 'Lecture slide 65 — at higher T a much larger fraction of molecules has E ≥ Eₐ.'
        }
      ],
      content: (
        <>
          <p>
            <strong>Collision theory</strong> explains rates at the molecular level. For molecules to react, three things must all be true
            (study guide; slides 60–70):
          </p>
          <ol className="list-decimal ml-6 text-sm space-y-1">
            <li><strong>They must collide.</strong> The more collisions per second (collision <em>frequency</em>), the faster — this is why
              concentration and surface area matter.</li>
            <li><strong>The collision must have enough energy</strong> — at least the <strong>activation energy, Eₐ</strong> — to start breaking
              bonds. Bond breaking costs energy; molecules moving too slowly just bounce off.</li>
            <li><strong>The orientation must be right.</strong> The atoms that need to bond have to hit each other (slides 67–69); a collision with
              the wrong end does nothing.</li>
          </ol>
          <p>
            Only a tiny fraction of collisions satisfies all three, which is why “it is difficult to predict reaction rates” (study guide) and
            why many spontaneous reactions are slow. A catalyst is <em>not</em> a requirement for reaction.
          </p>
          <p>
            <strong>Activation energy (Eₐ):</strong> the minimum energy colliding molecules must have to be converted into products — formally,
            the potential-energy difference between the reactants and the activated complex (slide 61). Picture a ball that must be rolled hard
            enough to get over a hill (slide 62). Eₐ is a property of the reaction <em>pathway</em>: temperature does not change it; only a
            catalyst (a different pathway) lowers it.
          </p>
          <p>
            <strong>Transition state / activated complex:</strong> the highest-energy arrangement of atoms at the top of the barrier, in which old
            bonds are partly broken and new bonds partly formed. It lasts about one molecular vibration and cannot be isolated (unlike an
            intermediate, which sits in a valley).
          </p>
          <Figure caption="Reading a reaction-energy (reaction-coordinate) diagram. Products below reactants → exothermic (ΔH < 0). Eₐ is measured from the REACTANTS up to the peak; Eₐ(reverse) from the PRODUCTS up to the same peak.">
            <EnergyProfile exo />
          </Figure>
          <Eq label="[11]">ΔH = E(products) − E(reactants)       Eₐ(reverse) = Eₐ(forward) − ΔH</Eq>
          <Table
            headers={['On the diagram…', 'What it is']}
            rows={[
              ['Left plateau', 'Reactants'],
              ['Peak (top of the hump)', 'Transition state = activated complex'],
              ['Reactants → peak (vertical gap)', 'Eₐ, forward activation energy'],
              ['Products → peak', 'Eₐ of the reverse reaction'],
              ['Reactants → products (vertical gap)', 'ΔH (ΔᵣH): negative if products are lower (exothermic), positive if higher (endothermic)'],
              ['Valley between two humps', 'An intermediate (mechanisms block)'],
              ['Lower peak, same end points', 'The catalyzed pathway']
            ]}
          />
          <Worked
            title="Worked example — NO₂ + CO → NO + CO₂ (lecture slide 63)"
            given="Eₐ(forward) = 132 kJ/mol, ΔH = −226 kJ/mol"
            steps={[
              'Products lie 226 kJ/mol below the reactants → exothermic',
              'Reverse barrier: from the products, climb 226 back up to the reactant level, then another 132 to the peak',
              'Eₐ(reverse) = Eₐ(forward) − ΔH = 132 − (−226) = 358 kJ/mol'
            ]}
            answer="Eₐ(reverse) = 358 kJ/mol; exothermic"
          />
          <Worked
            title="Worked example — reading numbers off a diagram"
            given="Reactants at 50 kJ, peak at 150 kJ, products at 20 kJ"
            steps={[
              'Eₐ(forward) = 150 − 50 = 100 kJ',
              'ΔH = 20 − 50 = −30 kJ → exothermic',
              'Eₐ(reverse) = 150 − 20 = 130 kJ (check: 100 − (−30) = 130 ✓)'
            ]}
            answer="Eₐ = 100 kJ, ΔH = −30 kJ, Eₐ(rev) = 130 kJ"
          />
          <p>
            <strong>Why temperature speeds things up.</strong> Temperature is the average kinetic energy of the molecules, but individual
            molecules have a spread of energies (slide 65). Raising T shifts the spread to higher energies, so (a) molecules collide
            <em> more often</em> and (b) a much <em>larger fraction</em> of collisions has E ≥ Eₐ. Effect (b) is the big one: as a rule of thumb, a
            10 °C rise roughly doubles many rates (slide 77). Eₐ itself is unchanged.
          </p>
          <Callout kind="warn" title="Exam distractors">
            “Higher temperature reduces the activation energy” — false (that’s a catalyst). “Higher T only increases the number of collisions” —
            incomplete; it increases both the frequency AND the energy of collisions (Exam 1 Q27). An effective collision needs high
            <strong> kinetic</strong> energy (≥ Eₐ), not “high activation energy” — Eₐ belongs to the reaction, not to the particles (Q35).
          </Callout>
          <ExamTip>
            Exam 1: Q17 “Define activation energy” (printed above an endothermic diagram with the activated complex at the top), Q27 why higher
            T increases rate (frequency AND energy of collisions), Q28 label an energy diagram (transition state, reactants, ΔH, Eₐ, products),
            Q35 an effective, properly oriented collision needs high kinetic energy. The question bank: collision theory requires sufficient
            energy and correct orientation (not a catalyst). Study guide: tell exothermic from endothermic, locate Eₐ and the transition state,
            know what an activated complex is.
          </ExamTip>
          <Mnemonic title="Collision theory" means="Three requirements: collide (frequency), enough energy (E ≥ Eₐ), correct orientation.">
            Bumping uglies takes three things: you have to actually bump (collide), you need enough juice to get it up and over the hump
            (E ≥ Eₐ), and you have to line up the right parts (orientation). Miss any one and nobody’s going home with products.
          </Mnemonic>
          <Mnemonic title="Exo vs endo on the diagram" means="Products lower than reactants = exothermic, ΔH < 0; products higher = endothermic, ΔH > 0.">
            EXO = energy EXITS: afterwards everybody’s spent and lying lower than where they started (products below reactants, ΔH negative).
            ENDO = energy goes IN: the products end up higher than they started (ΔH positive).
          </Mnemonic>
        </>
      )
    },
    {
      id: 'arrhenius',
      title: 'The Arrhenius equation',
      subtitle: 'k = Ae^(−Eₐ/RT); Eₐ from k at two temperatures or from the slope of ln k vs 1/T',
      images: [
        {
          src: 'ch14_kinetics/14h_arrhenius_ln_k_plot_slide073.png',
          alt: 'Taking ln of k = Ae^(−Ea/RT) gives ln k = −(Ea/R)(1/T) + ln A; a plot of ln k vs 1/T is a straight line with slope −Ea/R and intercept ln A — lecture slide 73',
          caption: 'Lecture slide 73 — linear form: ln k vs 1/T has slope −Eₐ/R and intercept ln A.'
        },
        {
          src: 'ch14_kinetics/14h_two_point_arrhenius_slide075.png',
          alt: 'Two-temperature form: ln(k2/k1) = (Ea/R)(1/T1 − 1/T2); knowing k at two temperatures gives Ea, or knowing Ea and k at one temperature gives k at another — lecture slide 75',
          caption: 'Lecture slide 75 — the two-point form on the master equation sheet.'
        }
      ],
      content: (
        <>
          <p>
            Arrhenius found that rate constants depend on three things (slide 70): how often molecules collide, what fraction collide with the
            right orientation, and what fraction have energy ≥ Eₐ. He packed them into one equation:
          </p>
          <Eq label="[12] Arrhenius">k = A·e^(−Eₐ/RT)</Eq>
          <ul className="list-disc ml-6 text-sm space-y-1">
            <li><strong>k</strong> = rate constant; <strong>T</strong> = temperature in <strong>kelvin</strong>; <strong>R</strong> = 8.314 J/(mol·K);
              <strong> Eₐ</strong> = activation energy in <strong>J/mol</strong> (convert kJ!).</li>
            <li><strong>A</strong> = the <strong>frequency factor</strong> (pre-exponential factor): it reflects how often molecules collide and the
              probability of a favorable orientation, and it carries the units of k (slide 71). A and Eₐ are specific to each reaction.</li>
            <li><strong>e^(−Eₐ/RT)</strong> = the fraction of collisions with enough energy. Raise T → −Eₐ/RT becomes less negative → k gets bigger
              (slide 72). A bigger Eₐ makes k smaller AND more sensitive to temperature.</li>
          </ul>
          <p>Taking the natural log of both sides gives a straight line (slide 73):</p>
          <Eq label="[13] linear form">ln k = −(Eₐ/R)(1/T) + ln A      ↔      y = m x + b</Eq>
          <Figure caption="Plot ln k (y) against 1/T (x). The slope is −Eₐ/R, so Eₐ = −slope × R. Steeper line = bigger Eₐ = more temperature-sensitive reaction.">
            <ArrheniusLnK />
          </Figure>
          <p>Writing the linear form at two temperatures and subtracting cancels ln A (slides 74–75), giving the form on your equation sheet:</p>
          <Eq label="[14] two-point form">ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂)</Eq>
          <Worked
            title="Worked example — Eₐ from k at two temperatures"
            given="k = 0.0150 s⁻¹ at 25.0 °C and 0.0750 s⁻¹ at 50.0 °C."
            steps={[
              'Kelvin: T₁ = 298.15 K, T₂ = 323.15 K',
              'ln(k₂/k₁) = ln(0.0750/0.0150) = ln(5.00) = 1.609',
              '1/T₁ − 1/T₂ = 0.0033540 − 0.0030945 = 2.595 × 10⁻⁴ K⁻¹  (keep extra digits — this is a small difference of two close numbers)',
              'Eₐ = R × ln(k₂/k₁) / (1/T₁ − 1/T₂) = 8.314 × 1.609 / 2.595 × 10⁻⁴',
              'Eₐ = 5.16 × 10⁴ J/mol = 51.6 kJ/mol'
            ]}
            answer="Eₐ = 51.6 kJ/mol"
          />
          <Worked
            title="Worked example — at what T does k double? (lecture slides 76–77)"
            given="First-order reaction, Eₐ = 50.2 kJ/mol, T₁ = 25 °C. Find T₂ where k₂ = 2k₁."
            steps={[
              'ln(k₂/k₁) = ln 2 = 0.693',
              'Eₐ/R = 50 200 J/mol ÷ 8.314 J/(mol·K) = 6.04 × 10³ K',
              '0.693 = 6.04 × 10³ K × (1/298 K − 1/T₂) → 1/298 − 1/T₂ = 1.148 × 10⁻⁴',
              '1/T₂ = 0.003356 − 0.000115 = 3.24 × 10⁻³ K⁻¹ → T₂ = 309 K (the slide truncates to 308 K)',
              'About 36 °C — roughly a 10 °C rise doubles the rate'
            ]}
            answer="T₂ ≈ 308–309 K"
          />
          <Worked
            title="Worked example — Eₐ from the slope of an Arrhenius plot"
            given="A plot of ln k vs 1/T has slope = −1.20 × 10⁴ K."
            steps={[
              'slope = −Eₐ/R → Eₐ = −slope × R',
              'Eₐ = −(−1.20 × 10⁴ K)(8.314 J/(mol·K)) = 9.98 × 10⁴ J/mol',
              'Eₐ = 99.8 kJ/mol'
            ]}
            answer="Eₐ = 99.8 kJ/mol"
          />
          <Callout kind="danger" title="The three ways to blow an Arrhenius problem">
            (1) Celsius instead of kelvin — gives absurd answers like 3 × 10⁷⁹ (a real distractor on Exam 1 Q29). (2) Eₐ in kJ with R in J — off
            by 1000. (3) Rounding 1/T values to 3 sig figs before subtracting — the difference loses all its precision. Also remember to undo ln
            with eˣ: k₂ = k₁ × e^(value), not k₁ × value (that mistake gives the 435 s⁻¹ distractor on Q29).
          </Callout>
          <Callout kind="tip" title="Sanity check">
            Hotter must mean bigger k (for any Eₐ &gt; 0). If you cool a reaction and your k goes up, you flipped a sign — the question bank’s
            −5.0 °C problem has exactly that wrong answer (1.3 × 10⁻¹) waiting for you.
          </Callout>
          <ExamTip>
            Exam 1 Q29 gave k₁ = 1.35 × 10² s⁻¹ at 25.0 °C, Eₐ = 55.5 kJ/mol, and asked for k₂ at 75.0 °C (≈ 3.4 × 10³ s⁻¹), with the
            two-point formula printed. Q20 matched A to “frequency factor”; the question bank asks the same as a fill-in. The bank also asks
            which plot vs 1/T gives slope −Eₐ/R (ln k), Eₐ for N₂O₅ from k at 45.0 and 60.0 °C (111 kJ/mol), and k at −5.0 °C from k at 32.0 °C.
            Study guide: solve for any one of T₁, T₂, k₁, k₂ or Eₐ.
          </ExamTip>
          <Mnemonic title="Two-point Arrhenius" means="ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂): subscripts flip between the two sides.">
            The 69 rule: on the left k₂ is on top, but on the right T₁ goes first — the numbering flips head-to-toe. Get it backwards and your
            reaction speeds up when you cool it, which is the chemistry equivalent of whiskey dick.
          </Mnemonic>
          <Mnemonic title="Units in Arrhenius" means="T in kelvin, Eₐ in J/mol, because R = 8.314 J/(mol·K).">
            Never go into Arrhenius dry: strip Celsius down to Kelvin (+273.15) and turn kJ into J first, or R = 8.314 J/mol·K just won’t fit.
          </Mnemonic>
        </>
      )
    },
    {
      id: 'mechanisms',
      title: 'Reaction mechanisms, molecularity and the rate-determining step',
      subtitle: 'Elementary steps sum to the overall reaction; the slow step writes the rate law',
      images: [
        {
          src: 'ch14_kinetics/14i_molecularity_table_slide090.png',
          alt: 'Table 14.3 Elementary reactions and their rate laws: unimolecular A → products, rate = k[A]; bimolecular A + A, rate = k[A]^2; A + B, rate = k[A][B]; termolecular A + A + A, A + A + B, A + B + C — lecture slide 90',
          caption: 'Lecture slide 90 — for an ELEMENTARY step the rate law comes straight from the molecularity.'
        },
        {
          src: 'ch14_kinetics/14i_rate_determining_step_slide096.png',
          alt: 'Mechanism: slow 2AB → A2B2; fast A2B2 + C2 → A2B + C2B; fast A2B + C2 → A2 + C2B; overall 2AB + 2C2 → A2 + 2C2B; rate = k[AB]^2, not k[AB]^2[C2]^2 — lecture slide 96',
          caption: 'Lecture slide 96 — the slow step sets the rate law, k[AB]², not the overall equation.'
        }
      ],
      content: (
        <>
          <p>
            Most reactions don’t happen in one collision. A <strong>reaction mechanism</strong> is the proposed series of
            <strong> elementary steps</strong> — individual molecular events — that add up to the overall equation (slide 92). Each elementary
            step describes exactly which particles collide (or which one falls apart).
          </p>
          <p>
            <strong>Molecularity</strong> = how many reactant particles take part in an elementary step (slide 94):
          </p>
          <Table
            headers={['Molecularity', 'Elementary step', 'Rate law of THAT step', 'How common']}
            rows={[
              ['Unimolecular', 'A → products', 'k[A]', 'Common (one molecule falls apart / rearranges)'],
              ['Bimolecular', 'A + A → products', 'k[A]²', 'Most common'],
              ['Bimolecular', 'A + B → products', 'k[A][B]', 'Most common'],
              ['Termolecular', 'A + A + B → products / A + B + C → products', 'k[A]²[B] / k[A][B][C]', 'Rare — three particles must hit at the same instant'],
              ['4 or more', '—', '—', 'Essentially never']
            ]}
          />
          <p>
            Because an elementary step IS the collision, its rate law can be written <strong>directly from its coefficients</strong>. This is the
            ONLY time you may do that. Strictly, molecularity applies to elementary steps; Exam 1 Q21/Q25 and supplement Q7 treat the listed rate
            laws as elementary-step rate laws (k[A] → unimolecular, k[A]² → bimolecular, k[A][B]² → termolecular).
          </p>
          <p>
            <strong>Intermediates</strong> are species <em>produced</em> in one step and <em>consumed</em> in a later step; they cancel when you add the
            steps and never appear in the overall equation (slide 93). <strong>Catalysts</strong> are the reverse: <em>consumed</em> in an early step
            and <em>regenerated</em> in a later one — they also cancel, but they were there at the start.
          </p>
          <p>
            <strong>Rate-determining step (RDS):</strong> the <strong>slowest</strong> step. The overall reaction can’t go faster than its slowest
            step (slides 91, 95 — the toll-plaza picture), so the rate law of the overall reaction is the rate law of the slow step, written from
            its coefficients (slide 96).
          </p>
          <Figure caption="A two-step mechanism. The intermediate sits in the valley; the step with the higher barrier is the slow, rate-determining step.">
            <TwoStepProfile />
          </Figure>
          <Worked
            title="Worked example — 2 NO₂(g) + F₂(g) → 2 FNO₂(g), observed Rate = k[NO₂][F₂] (slides 97–99)"
            given="Step 1 (slow): NO₂ + F₂ → FNO₂ + F    Step 2 (fast): NO₂ + F → FNO₂"
            steps={[
              'Add the steps: NO₂ + F₂ + NO₂ + F → FNO₂ + F + FNO₂ → cancel F → 2 NO₂ + F₂ → 2 FNO₂ ✓ (matches the overall equation)',
              'Intermediate: F (made in step 1, used in step 2). No catalyst (nothing is used first and regenerated).',
              'Molecularity: both steps are bimolecular',
              'Rate law from the slow step’s coefficients: Rate = k₁[NO₂][F₂] ✓ (matches the experiment)',
              'Note the overall equation would have “predicted” k[NO₂]²[F₂] (3rd order) — wrong, which is why you can’t use it'
            ]}
            answer="Valid mechanism; intermediate F; Rate = k₁[NO₂][F₂]"
          />
          <Worked
            title="Worked example — spot the catalyst (ozone destruction by chlorine atoms)"
            given="Step 1: Cl + O₃ → ClO + O₂    Step 2: ClO + O → Cl + O₂"
            steps={[
              'Add and cancel: Cl + O₃ + ClO + O → ClO + O₂ + Cl + O₂ → overall O₃ + O → 2 O₂',
              'Cl: consumed in step 1, regenerated in step 2 → CATALYST (homogeneous, all gases — from CFCs)',
              'ClO: produced in step 1, consumed in step 2 → INTERMEDIATE'
            ]}
            answer="Cl = catalyst; ClO = intermediate"
          />
          <p><strong>Validating a mechanism</strong> (slide 100): a mechanism is acceptable only if</p>
          <ol className="list-decimal ml-6 text-sm space-y-1">
            <li>the elementary steps add up to the overall balanced equation, and</li>
            <li>the rate law it predicts matches the experimentally determined rate law.</li>
          </ol>
          <p className="text-sm">More than one mechanism can pass both tests — kinetics can rule a mechanism out, but never prove it.</p>
          <Callout kind="info" title="When the slow step is NOT first (the question bank’s ‘=’ steps)">
            If a fast, reversible step (written ⇌, or “=” in the bank) comes before the slow step, the slow step’s rate law contains an
            intermediate, which is not allowed in a final rate law. Replace it using the fast equilibrium. Example: NO + Br₂ ⇌ NOBr₂ (fast), then
            NOBr₂ + NO → 2 NOBr (slow). Rate = k₂[NOBr₂][NO], and from the fast equilibrium [NOBr₂] = K[NO][Br₂], so Rate = k₂K[NO]²[Br₂]. In the
            bank question this is why “2B = I (fast); I + A → C (slow)” predicts k[A][B]², not k[A][B].
          </Callout>
          <Callout kind="warn" title="Traps">
            The RDS is the slowest step — not “the last step” or “the second step” (Exam 1 Q23 distractors). An intermediate and a catalyst both
            vanish from the overall equation — tell them apart by ORDER of appearance: intermediate = product first, reactant later; catalyst =
            reactant first, product later.
          </Callout>
          <ExamTip>
            Exam 1: Q21 which rate law is termolecular (k[A][B]²), Q23 identify the rate-determining step (the slowest), Q25 which is unimolecular
            (k[A]), supplement Q7 molecularity of two (k[A]²). Question bank: for N₂O + NO → N₂ + NO₂ / NO₂ → NO + ½O₂, the overall reaction is
            N₂O → N₂ + ½O₂, but NO₂ is the intermediate and NO the catalyst (so only statement 1 is correct); pick the mechanism that gives both
            A + 2B → C and Rate = k[A][B]; fill in “intermediates.” Study guide: given a mechanism, find the RDS, rate law, overall reaction,
            intermediates and catalysts.
          </ExamTip>
          <Mnemonic title="Molecularity" means="Uni = 1, bi = 2, ter = 3 particles in an elementary step; termolecular is rare, 4+ essentially never.">
            Unimolecular is going solo, bimolecular is a couple, termolecular is a threesome — and just like real life, three bodies arriving at
            exactly the same moment is rare, and a four-way basically never happens.
          </Mnemonic>
          <Mnemonic title="Rate-determining step" means="The slowest step limits the overall rate; its coefficients become the rate-law exponents.">
            One-toilet party: it doesn’t matter how fast everybody drinks, the whole party pisses at the speed of the one toilet. The slow step is
            the toilet — and the rate law is written from whoever’s in that line.
          </Mnemonic>
          <Mnemonic title="Intermediate vs catalyst" means="Intermediate: made, then used (absent at start and end). Catalyst: used, then regenerated (present at start and end).">
            The intermediate is a one-night stand: shows up in the middle of the night (made in a step), gets used, and is gone by morning —
            never in the overall equation. The catalyst is the regular: there before anything starts, gets used, and walks out at the end exactly
            how it walked in.
          </Mnemonic>
        </>
      )
    },
    {
      id: 'catalysts',
      title: 'Catalysts — homogeneous, heterogeneous and enzymes',
      subtitle: 'A new pathway with a lower Eₐ; not consumed; changes k but not ΔH or K',
      images: [
        {
          src: 'ch14_kinetics/14j_catalyzed_energy_profile_mno2_slide085.png',
          alt: 'MnO2 catalyzes decomposition of H2O2 → H2O + O2; energy diagram showing the catalyzed path with a lower Ea than the uncatalyzed path between the same reactant and product levels — lecture slide 85',
          caption: 'Lecture slide 85 — MnO₂(s) + H₂O₂(aq): the catalyzed path (red) has a lower Eₐ; reactants and products are unchanged.'
        },
        {
          src: 'ch14_kinetics/14j_catalytic_converter_slide083.png',
          alt: 'Auto exhaust catalytic converter with Pt and NiO: 2CO + O2 → 2CO2 and 2NO → N2 + O2 on a metal surface — lecture slide 83',
          caption: 'Lecture slide 83 — the catalytic converter: solid Pt/NiO, gaseous exhaust → heterogeneous catalysis.'
        }
      ],
      content: (
        <>
          <p>
            A <strong>catalyst</strong> is a substance that increases the rate of a reaction without being consumed: it is introduced into the
            reaction and recovered unchanged at the end (study guide). It works by <strong>changing the mechanism</strong> — it opens an alternate
            pathway with a <strong>lower activation energy</strong> (slides 78–79). With a lower barrier, a far larger fraction of collisions has
            enough energy, so k (and the rate) goes up.
          </p>
          <Figure caption="Catalyzed (green, dashed) vs uncatalyzed (red) path. Same reactants, same products → same ΔH; only the barrier height differs.">
            <EnergyDiagram />
          </Figure>
          <Table
            headers={['A catalyst DOES…', 'A catalyst does NOT…']}
            rows={[
              ['Lower Eₐ by providing a different mechanism', 'Get used up (it is regenerated)'],
              ['Increase k and the rate', 'Change ΔH (reactant and product energies are untouched)'],
              ['Speed up the forward AND reverse reactions equally (it lowers both barriers by the same amount)', 'Change K or the position of equilibrium (Ch 15 study guide: “catalysts do not shift the position of the equilibrium”)'],
              ['Help the system reach equilibrium faster', 'Make a non-spontaneous reaction spontaneous (ΔG unchanged)'],
              ['Appear in the mechanism (consumed early, regenerated later)', 'Appear in the overall balanced equation']
            ]}
          />
          <p><strong>Homogeneous vs heterogeneous</strong> — it’s all about phase:</p>
          <Table
            headers={['Type', 'Definition', 'Examples from lecture / exams']}
            rows={[
              ['Homogeneous', 'Catalyst is in the SAME phase as the reactants (usually all gas or all in solution)', 'I₂(g) catalyzing cis-2-butene → trans-2-butene (slides 86–87); Br⁻(aq) catalyzing H₂O₂(aq) decomposition (slide 79); Cl atoms from CFCs destroying O₃ (gas); H₂SO₄ with concentrated HCl (all liquid — Exam 1 supplement Q10)'],
              ['Heterogeneous', 'Catalyst is in a DIFFERENT phase — almost always a solid surface with gas or liquid reactants', 'Pt/Pd/Rh, NiO in catalytic converters (slide 83); MnO₂(s) with H₂O₂(aq) (slide 85); Pd or Ni metal for hydrogenation with H₂ (Exam 1 Q24 “Pd in H₂O”); V₂O₅(s) for SO₂ → SO₃; Fe in the Haber process'],
              ['Enzymes (biological)', 'Protein catalysts; the substrate binds the active site “like a key fits a lock” (slide 81)', 'Catalase in beef liver rapidly converts H₂O₂ to water and O₂ (slide 81); nitrogenase in legume root nodules converts N₂ to NH₃ (slide 89)']
            ]}
          />
          <p>
            <strong>How a heterogeneous catalyst works</strong> (slide 80): reactant molecules <em>adsorb</em> (stick) onto the metal surface, which
            weakens their bonds (e.g., the H–H bond of H₂ breaks into H atoms on Pd/Ni), holds the reactants close together in a good orientation,
            and lets the product <em>desorb</em> afterwards — leaving the surface free for the next molecules.
          </p>
          <Worked
            title="Worked example — how much faster? (cis-2-butene isomerization, slide 87)"
            given="Uncatalyzed Eₐ = 264 kJ/mol; I₂-catalyzed Eₐ = 118 kJ/mol. Assume the same A, T = 500 K."
            steps={[
              'k_cat/k_uncat = A·e^(−Eₐ,cat/RT) ÷ A·e^(−Eₐ,uncat/RT) = e^[(Eₐ,uncat − Eₐ,cat)/RT]  (A cancels)',
              'ΔEₐ = 264 − 118 = 146 kJ/mol = 1.46 × 10⁵ J/mol',
              'ΔEₐ/RT = 1.46 × 10⁵ / (8.314 × 500) = 35.1',
              'e³⁵·¹ ≈ 1.8 × 10¹⁵'
            ]}
            answer="≈ 10¹⁵ times faster"
          />
          <Callout kind="warn" title="Traps">
            A catalyst is NOT required for a reaction to occur (that was the wrong statement in the bank’s collision-theory question). It doesn’t
            “raise the temperature.” On an energy diagram the catalyzed curve is the one with the LOWER peak and the SAME starting and ending
            levels (Exam 1 Q30: green, bottom curve). In a mechanism, the catalyst is the species that appears first as a reactant and is
            regenerated as a product.
          </Callout>
          <ExamTip>
            Exam 1 Q24 identify a heterogeneous catalyst (Pd in H₂O — solid catalyst, liquid/gas reactants); supplement Q10 identify a homogeneous
            catalyst (H₂SO₄ with concentrated HCl — one liquid phase; V₂O₅, Pd and the margarine catalyst are solids → heterogeneous); Q30 which
            curve is catalyzed (the lower one). Question bank: a catalyst changes k; “a catalyst in a different phase is a heterogeneous
            catalyst”; NO is the catalyst in the N₂O mechanism. Study guide: catalysts modify the mechanism, lower Eₐ, are not consumed;
            homogeneous vs heterogeneous.
          </ExamTip>
          <Mnemonic title="What a catalyst does and doesn’t change" means="Lowers Eₐ (both directions), raises k, not consumed; ΔH, K and the equilibrium position unchanged.">
            A catalyst is the perfect wingman: it lowers the hump so everyone gets over it faster — going AND coming back — and leaves at the end
            of the night exactly as it arrived. But a wingman can’t change how good the night actually was (ΔH) or who ends up with whom when the
            dust settles (K, equilibrium position).
          </Mnemonic>
          <Mnemonic title="Homo vs hetero catalysis" means="Homogeneous = same phase as reactants; heterogeneous = different phase (usually a solid surface).">
            Homogeneous: everybody’s in the same pool (same phase). Heterogeneous: the reactants are gas or liquid and they have to come grind on
            a solid surface (Pt, Pd, Ni, MnO₂) to get anything done.
          </Mnemonic>
        </>
      )
    }
  ],
  keyReview: {
    vocab: [
      { term: 'Chemical kinetics', def: 'Study of how fast reactions occur and the molecular pathway (mechanism) they follow.', tag: 'core', tagColor: 'sky' },
      { term: 'Reaction rate', def: 'Change in concentration per unit time (M/s); reactants get a minus sign; divide by coefficients for “the” rate of reaction.' },
      { term: 'Average rate', def: 'Rate over a time interval: Δ[ ]/Δt between two points (slope of a secant).' },
      { term: 'Instantaneous rate', def: 'Rate at one moment: slope of the tangent to the concentration–time curve.' },
      { term: 'Initial rate', def: 'Instantaneous rate at t = 0; used in the method of initial rates.' },
      { term: 'Rate law', def: 'Rate = k[A]ˣ[B]ʸ; exponents found by experiment, not from the overall equation.', tag: 'core', tagColor: 'sky' },
      { term: 'Rate constant (k)', def: 'Proportionality constant in the rate law; depends on T and catalyst, not concentration; units M⁽¹⁻ⁿ⁾s⁻¹.' },
      { term: 'Order', def: 'Exponent on a concentration in the rate law (0, ±integer, fraction); overall order = sum of exponents.' },
      { term: 'Integrated rate law', def: 'Equation giving [A] at any time t: zero, first and second order each have one.' },
      { term: 'Half-life (t½)', def: 'Time for a reactant’s concentration to fall to half its initial value; first order: 0.693/k, independent of [A]₀.' },
      { term: 'Collision theory', def: 'Reaction requires a collision with energy ≥ Eₐ and the correct orientation.' },
      { term: 'Activation energy (Eₐ)', def: 'Minimum energy colliding molecules need to react; energy gap from reactants to the activated complex.', tag: 'core', tagColor: 'sky' },
      { term: 'Transition state / activated complex', def: 'Highest-energy, fleeting arrangement at the top of the barrier; bonds partly broken and partly formed.' },
      { term: 'Reaction-coordinate (energy) diagram', def: 'Potential energy vs reaction progress; shows reactants, products, Eₐ, ΔH and the transition state.' },
      { term: 'Frequency factor (A)', def: 'Pre-exponential factor in k = Ae^(−Eₐ/RT); reflects collision frequency and orientation.' },
      { term: 'Reaction mechanism', def: 'Sequence of elementary steps that sum to the overall equation.' },
      { term: 'Elementary step', def: 'A single molecular event; its rate law CAN be written from its coefficients.' },
      { term: 'Molecularity', def: 'Number of particles colliding in an elementary step: uni- (1), bi- (2), termolecular (3, rare).' },
      { term: 'Rate-determining step', def: 'The slowest elementary step; it sets the overall rate law.', tag: 'exam', tagColor: 'red' },
      { term: 'Intermediate', def: 'Species formed in one step and consumed in a later one; not in the overall equation.' },
      { term: 'Catalyst', def: 'Speeds a reaction via a lower-Eₐ pathway; consumed then regenerated; does not change ΔH or K.', tag: 'exam', tagColor: 'red' },
      { term: 'Homogeneous catalyst', def: 'Same phase as the reactants (e.g., I₂ gas with butene gas; Br⁻ in H₂O₂ solution).' },
      { term: 'Heterogeneous catalyst', def: 'Different phase from the reactants, usually a solid surface (Pt, Pd, Ni, MnO₂, V₂O₅).' },
      { term: 'Enzyme', def: 'Biological (protein) catalyst; substrate binds the active site like a key in a lock.' }
    ],
    laws: [
      { name: 'Average rate', desc: 'Avg Rate = Δ[conc]/Δt (use −Δ[reactant]/Δt so the rate is positive)' },
      { name: 'Rate and stoichiometry', desc: 'aA + bB → cC + dD: Rate = −(1/a)Δ[A]/Δt = −(1/b)Δ[B]/Δt = (1/c)Δ[C]/Δt = (1/d)Δ[D]/Δt' },
      { name: 'Rate law', desc: 'Rate = k[A]ˣ[B]ʸ; overall order = x + y; units of k = M⁽¹⁻ⁿ⁾ s⁻¹' },
      { name: 'Zero order', desc: '[A]ₜ = −kt + [A]₀;  t½ = [A]₀/2k;  [A] vs t linear, slope −k; k in M s⁻¹' },
      { name: 'First order', desc: 'ln([A]ₜ/[A]₀) = −kt;  t½ = 0.693/k;  ln[A] vs t linear, slope −k; k in s⁻¹' },
      { name: 'Second order', desc: '1/[A]ₜ = kt + 1/[A]₀;  t½ = 1/k[A]₀;  1/[A] vs t linear, slope +k; k in M⁻¹ s⁻¹' },
      { name: 'Arrhenius equation', desc: 'k = Ae^(−Eₐ/RT)   (T in K, Eₐ in J/mol, R = 8.314 J/K·mol)' },
      { name: 'Arrhenius equation, linear form', desc: 'ln k = −(Eₐ/R)(1/T) + ln A → ln k vs 1/T has slope −Eₐ/R' },
      { name: 'Arrhenius equation, form 2 (two temperatures)', desc: 'ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂)' },
      { name: 'Energy diagram relations', desc: 'ΔH = E(products) − E(reactants);  Eₐ(reverse) = Eₐ(forward) − ΔH' },
      { name: 'Rate-determining step', desc: 'Overall rate law = rate law of the slowest elementary step (written from its coefficients); intermediates must be eliminated' },
      { name: 'Catalysis', desc: 'Catalyst lowers Eₐ for forward and reverse equally; ΔH, K and equilibrium position are unchanged' }
    ],
    methods: [
      { name: 'Rate of one species from another', expand: 'Multiply by (wanted coefficient ÷ given coefficient)', desc: '1) Write both coefficients. 2) Rate(wanted) = Rate(given) × coef(wanted)/coef(given). 3) Reactants disappear, products appear — sign only shows direction. E.g., 2N₂O₅ → 4NO₂ + O₂: 1.60 × 4/2 = 3.20.' },
      { name: 'Method of initial rates', expand: 'Pair trials → ratio → order → k with units', desc: '1) Find two trials where only [A] changes. 2) (conc ratio)ˣ = rate ratio → x (use logs if needed). 3) Repeat for each reactant; divide out a known order if both change. 4) Write Rate = k[A]ˣ[B]ʸ. 5) Plug one trial in for k. 6) Units: M⁽¹⁻ⁿ⁾·time⁻¹.' },
      { name: 'Graphical method (order from concentration–time data)', expand: 'Plot [A], ln[A], 1/[A] vs t — which is straight?', desc: '[A] linear → 0 order (k = −slope); ln[A] linear → 1st order (k = −slope); 1/[A] linear → 2nd order (k = +slope). Quick check: equal steps in [A], ln[A] or 1/[A] over equal time intervals.' },
      { name: 'Integrated-law problems', expand: 'Pick the order’s equation, solve for the one unknown', desc: '1) Identify the order (units of k give it away: M/s → 0, s⁻¹ → 1, M⁻¹s⁻¹ → 2). 2) Write that integrated law. 3) Match time units to k. 4) Solve; undo ln with eˣ; flip 1/[A] back at the end.' },
      { name: 'Half-life problems', expand: 'Whole number of t½ → halve; otherwise t½ → k → integrated law', desc: 'First order: n = t/t½, amount = start × (½)ⁿ. Not a whole number: k = 0.693/t½, then ln([A]ₜ/[A]₀) = −kt. Zero/second order: t½ depends on [A]₀ — recompute each time.' },
      { name: 'Two-point Arrhenius', expand: 'Convert → plug → solve (watch subscripts)', desc: '1) T to kelvin, Eₐ to J/mol. 2) ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂), keeping 5+ digits in 1/T. 3) For Eₐ: Eₐ = R·ln(k₂/k₁)/(1/T₁ − 1/T₂). For k₂: k₂ = k₁·e^(value). 4) Check: hotter → bigger k.' },
      { name: 'Eₐ from an Arrhenius plot', expand: 'Eₐ = −slope × R', desc: 'Plot ln k (y) vs 1/T (x). slope = Δ(ln k)/Δ(1/T) (units K). Eₐ = −slope × 8.314 J/(mol·K); divide by 1000 for kJ/mol.' },
      { name: 'Reading an energy diagram', expand: 'Eₐ from reactants up; ΔH from reactants to products', desc: 'Peak = transition state. Eₐ(fwd) = peak − reactants; ΔH = products − reactants (negative = exothermic); Eₐ(rev) = peak − products. Lower peak, same ends = catalyzed. Valley between humps = intermediate.' },
      { name: 'Analyzing a mechanism', expand: 'Add, cancel, classify, slow step → rate law', desc: '1) Add the steps and cancel → overall equation. 2) Product-then-reactant = intermediate; reactant-then-product = catalyst. 3) Molecularity of each step. 4) Rate law = slow step’s coefficients. 5) If it contains an intermediate, substitute from the fast equilibrium before it. 6) Compare with the experimental rate law.' }
    ],
    mnemonics: [
      { name: 'Which plot is straight', mnemonic: 'Raw, Log, Flip — 0, 1, 2. Zero you take raw, first you drop a log, second you flip it over — and only the one you flip gets it UP.', means: '[A] vs t (0), ln[A] vs t (1), 1/[A] vs t (2); slopes −k, −k, +k.' },
      { name: 'Half-life formulas', mnemonic: 'Zero: the more you’ve got, the longer it lasts. Second: the more you’ve got, the faster you finish. First doesn’t give a shit how much you start with.', means: 't½ = [A]₀/2k (zero), 1/k[A]₀ (second), 0.693/k (first, independent of [A]₀).' },
      { name: 'Units of k', mnemonic: 'Rate always wears M/s. Zero-order k wears the same pants; first order is a one-per-second quickie; every extra order shoves another M⁻¹ into k’s pants.', means: 'k = M⁽¹⁻ⁿ⁾s⁻¹: M s⁻¹, s⁻¹, M⁻¹s⁻¹, M⁻²s⁻¹ for orders 0–3.' },
      { name: 'Collision theory', mnemonic: 'Bumping uglies takes three things: actually bump, have enough juice to get over the hump, and line up the right parts.', means: 'Collide (frequency), energy ≥ Eₐ, correct orientation.' },
      { name: 'Orders vs coefficients', mnemonic: 'Coefficients are what the equation brags about; orders are what actually happens in bed — you only find out by experiment.', means: 'Orders are determined experimentally (only an elementary step’s coefficients equal its orders).' },
      { name: 'Double the dose', mnemonic: 'Double it: twice as fast = first order, four times = second, eight times = third, no change = zero order, it couldn’t give less of a damn.', means: 'Method of initial rates: (conc factor)ˣ = rate factor.' },
      { name: 'Relative rates', mnemonic: 'Everybody divides by their own coefficient so they finish together — the reactants are the ones getting screwed (used up), so they get the minus sign.', means: 'Rate = −(1/a)Δ[A]/Δt = (1/c)Δ[C]/Δt.' },
      { name: 'Two-point Arrhenius', mnemonic: 'The 69 rule: k₂ on top on the left, but T₁ goes first on the right — the numbering flips head-to-toe.', means: 'ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂).' },
      { name: 'Arrhenius units', mnemonic: 'Never go into Arrhenius dry: strip Celsius down to Kelvin and turn kJ into J, or R = 8.314 won’t fit.', means: 'T in K (+273.15); Eₐ in J/mol with R = 8.314 J/(mol·K).' },
      { name: 'Exo vs endo', mnemonic: 'EXO = energy EXITS: afterwards everybody’s spent and lying lower than where they started. ENDO = energy goes IN.', means: 'Products below reactants → ΔH < 0 (exothermic); above → ΔH > 0 (endothermic).' },
      { name: 'Molecularity', mnemonic: 'Uni = going solo, bi = a couple, ter = a threesome — rare, because three bodies arriving at the same instant almost never happens; a four-way basically never.', means: 'Elementary steps: 1, 2 or 3 particles; termolecular is rare.' },
      { name: 'Rate-determining step', mnemonic: 'One-toilet party: no matter how fast everyone drinks, the party pisses at the speed of the one toilet.', means: 'The slowest step limits the rate; its coefficients are the rate-law exponents.' },
      { name: 'Intermediate vs catalyst', mnemonic: 'Intermediate = one-night stand: shows up mid-mechanism, gets used, gone by morning. Catalyst = the regular: there before it starts and leaves exactly how it came in.', means: 'Intermediate: made then consumed. Catalyst: consumed then regenerated. Neither is in the overall equation.' },
      { name: 'What a catalyst changes', mnemonic: 'The perfect wingman lowers the hump for everyone, going and coming back — but can’t change how good the night was (ΔH) or who ends up with whom (K).', means: 'Lowers Eₐ (both directions), increases k; ΔH, K and equilibrium position unchanged; not consumed.' }
    ],
    diagrams: [
      { title: 'The three linear plots', visual: <IntegratedPlots maxWidth={600} />, caption: 'Whichever is straight gives the order; k from the slope (−k, −k, +k).' },
      { title: 'Reaction-energy diagram', visual: <EnergyProfile exo maxWidth={420} />, caption: 'Eₐ from reactants to peak; ΔH from reactants to products; Eₐ(rev) = Eₐ − ΔH.' },
      { title: 'Arrhenius plot', visual: <ArrheniusLnK maxWidth={400} />, caption: 'ln k vs 1/T: slope = −Eₐ/R.' },
      { title: 'Average vs instantaneous vs initial rate', visual: <ConcTimeCurve maxWidth={420} />, caption: 'Secant = average; tangent = instantaneous; tangent at t = 0 = initial.' }
    ]
  },
  questions: [
    // ===================== Exam 1 (2025), Q17–Q37 + supplement (Ch 14 items) =====================
    {
      type: 'short',
      q: 'Define activation energy.',
      source: 'Exam 1 (2025) · Q17',
      difficulty: 'E',
      answer:
        'Activation energy (Eₐ) is the minimum energy that colliding reactant molecules must have for the collision to produce products — the energy needed to reach the activated complex (transition state). On a potential-energy diagram it is the energy difference between the reactants and the top of the barrier (the activated complex). Eₐ is a property of the reaction pathway: raising the temperature does not change it (it gives more molecules enough energy), while a catalyst lowers it by providing a different pathway.',
      keyPoints: [
        'Minimum energy colliding particles need to react',
        'Energy gap from the reactants up to the activated complex / transition state',
        'Needed to start breaking bonds',
        'Lowered only by a catalyst (new pathway), not by temperature'
      ],
      explanation: 'No written answer was marked on the key — only the diagram printed with the question, which shows Eₐ as the arrow from the reactant level up to the activated complex. Slide 61: “the potential energy difference between reactants and activated complex… the minimum kinetic energy that reactant molecules must have to be converted to product molecules.”'
    },
    {
      type: 'short',
      q: 'Define half-life.',
      source: 'Exam 1 (2025) · Q18',
      difficulty: 'E',
      answer:
        'The half-life (t½) of a reaction is the time required for the concentration (or amount) of a reactant to fall to one-half of its initial value. For a first-order reaction it is constant and independent of the starting concentration: t½ = 0.693/k. (Zero order: t½ = [A]₀/2k; second order: t½ = 1/(k[A]₀).)',
      keyPoints: [
        'Time for the reactant concentration to drop to ½ of its initial value',
        'First order: t½ = 0.693/k, independent of [A]₀',
        'Zero and second order half-lives depend on [A]₀'
      ],
      explanation: 'No answer was marked on the key; this is the slide 57 definition. Adding the first-order formula shows you know how it is used.'
    },
    {
      type: 'short',
      q: 'Explain how the order of a reaction can be determined.',
      source: 'Exam 1 (2025) · Q19',
      difficulty: 'M',
      answer:
        'Reaction order must be determined EXPERIMENTALLY — it cannot be read from the coefficients of the balanced overall equation. Two methods:\n(1) Method of initial rates: run several trials, changing the initial concentration of one reactant while holding the others constant, and measure the initial rate. If doubling [A] doubles the rate, the reaction is first order in A; if the rate quadruples, second order; if it does not change, zero order. In general (conc ratio)ˣ = (rate ratio).\n(2) Graphical (integrated rate law) method: measure concentration vs time and plot [A], ln[A] and 1/[A] against t. A straight line for [A] vs t means zero order, for ln[A] vs t first order, for 1/[A] vs t second order; k comes from the slope.\nThe overall order is the sum of the individual orders (exponents) in the rate law.',
      keyPoints: [
        'Determined by experiment, not from the balanced equation',
        'Initial rates: vary one concentration, compare rates (×2 → ×2 first, ×4 second, ×1 zero)',
        'Graphical: [A], ln[A], 1/[A] vs t — the linear plot gives 0, 1, 2 order',
        'Overall order = sum of exponents'
      ],
      explanation: 'No answer was marked on the key. Full credit needs at least one method explained clearly; giving both is safest.'
    },
    {
      type: 'short',
      q: 'Match the following:\nk\nn, in Rate = k[A]ⁿ\nt₁/₂\nEa\nA\n\nChoices: A) half-life   B) activation energy   C) rate constant   D) frequency factor   E) reaction order',
      source: 'Exam 1 (2025) · Q20',
      difficulty: 'E',
      answer: 'k → C (rate constant)\nn → E (reaction order)\nt₁/₂ → A (half-life)\nEa → B (activation energy)\nA → D (frequency factor — the pre-exponential term in k = Ae^(−Ea/RT))',
      keyPoints: ['k = rate constant', 'n = reaction order', 't₁/₂ = half-life', 'Ea = activation energy', 'A = frequency (pre-exponential) factor'],
      explanation: 'No answer was marked on the key. The only one people miss is A: in the Arrhenius equation it is the frequency factor (collision frequency × orientation), not “Arrhenius constant” or “amplitude.”'
    },
    {
      type: 'mcq',
      q: 'Very rarely three molecules meet in one spot in a moment of time. Which rate law is termolecular?',
      source: 'Exam 1 (2025) · Q21',
      choices: ['rate = k[A] [B]²', 'rate = k [A] [B]⁴', 'rate = k [A]⁵', 'rate = k [A][B][C][D]', 'rate = k [A]²'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Termolecular = three particles in one elementary step. k[A][B]² comes from A + B + B → products: 1 + 2 = 3. B (5 particles), C (5) and D (4) would need impossibly many simultaneous collisions; E (A + A) is bimolecular. Strictly, molecularity belongs to elementary steps, and the question treats these rate laws as elementary-step rate laws.'
    },
    {
      type: 'mcq',
      q: 'The sum of the exponents gives the order. What is the overall order of the following reaction, given the rate law?\nX + 2Y → 4 Z   Rate = k[X][Y]',
      source: 'Exam 1 (2025) · Q22',
      choices: ['3rd order', 'zero order', '2nd order', '4th order', '1/5 order'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Overall order = sum of the exponents in the RATE LAW: 1 (X) + 1 (Y) = 2. The coefficients (1 and 2 → “3rd order”, or 4 for Z) are traps — orders never come from the overall equation. Products never appear in a normal rate law.'
    },
    {
      type: 'mcq',
      q: 'Identify the rate-determining step.',
      source: 'Exam 1 (2025) · Q23',
      choices: ['the faster step', 'the fast step', 'always the last step', 'always the second step', 'the slowest step'],
      correct: 4,
      difficulty: 'E',
      explanation: 'The overall reaction can’t go faster than its slowest step, so the slowest step is rate-determining and its coefficients give the rate law. Its position in the sequence doesn’t matter — it can be first, second or last.'
    },
    {
      type: 'mcq',
      q: 'Identify a heterogeneous catalyst.',
      source: 'Exam 1 (2025) · Q24',
      choices: ['CFCs with ozone', 'Pd in H₂O', 'NaCl dissolved in H₂O', 'H₂SO₄ with concentrated HCl', 'water and methanol'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Heterogeneous = the catalyst is in a different phase from the reaction mixture. Solid palladium in a liquid (Pd is the classic hydrogenation catalyst, adsorbing H₂ on its surface) is a solid–liquid/gas system. A: Cl atoms from CFCs and O₃ are all gases → homogeneous. C, D, E are single-phase solutions/mixtures (D is the homogeneous example from supplement Q10).'
    },
    {
      type: 'mcq',
      q: 'Which rate law is unimolecular?',
      source: 'Exam 1 (2025) · Q25',
      choices: ['Rate = k[A]²', 'Rate = k[A][B]', 'Rate = k[A][B][C]', 'Rate = k[A]', 'Rate = k[A]³'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Unimolecular: one particle in the elementary step (A → products), so Rate = k[A]. A and B are bimolecular (two particles), C and E are termolecular (three).'
    },
    {
      type: 'mcq',
      q: 'Give the characteristic of a zero-order reaction having only one reactant.',
      source: 'Exam 1 (2025) · Q26',
      choices: [
        'The rate of the reaction is proportional to the square of the concentration of the reactant',
        'The rate of the reaction is proportional to the square root of the concentration of the reactant',
        'The rate of the reaction is proportional to the natural logarithm of the concentration of the reactant',
        'The rate of the reaction is directly proportional to the concentration of the reactant',
        'The rate of the reaction is not proportional to the concentration of the reactant'
      ],
      correct: 4,
      difficulty: 'E',
      explanation: 'Zero order: Rate = k[A]⁰ = k — a constant, independent of [A]. A describes second order, B half order, D first order. C describes nothing (ln[A] shows up in the first-order INTEGRATED law, not the rate law).'
    },
    {
      type: 'mcq',
      q: 'Why does a higher temperature increase the rate of an endothermic reaction?',
      source: 'Exam 1 (2025) · Q27',
      choices: [
        'It increases both the frequency and the energy of the particle’s collision',
        'It increases the number of collisions',
        'It increases only the energy of the particles',
        'It reduces the activation energy of the reaction'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Faster-moving molecules collide more often (frequency) AND a much larger fraction of collisions has energy ≥ Eₐ (energy) — the second effect is the bigger one. B and C are each only half the story. D is what a catalyst does; temperature does not change Eₐ. (“Endothermic” is a distractor: higher T speeds up exothermic reactions too.)'
    },
    {
      type: 'short',
      q: 'Label to following diagram in each box below:',
      source: 'Exam 1 (2025) · Q28',
      visual: <Q28Diagram />,
      difficulty: 'M',
      answer:
        'Box 1 (leader lines to both peaks): transition state / activated complex\nBox 2 (left plateau): reactants\nBox 3 (bar from reactant level down to product level): ΔH (ΔᵣH, enthalpy change — negative, exothermic)\nBox 4 (bar from reactant level up to the top of the blue peak): activation energy, Eₐ (uncatalyzed path)\nBox 5 (right plateau): products',
      keyPoints: ['1 = transition state (activated complex)', '2 = reactants', '3 = ΔH (exothermic, products lower)', '4 = Eₐ of the uncatalyzed (blue) path', '5 = products'],
      explanation: 'The key left the boxes blank; these are the chemically correct labels. The figure here is a redrawing of the exam figure with the boxes numbered. Eₐ is measured from the reactants (not from zero, not from the products) to the peak; ΔH is the vertical gap between the reactant and product plateaus. The green curve (lower peak, same ends) is the catalyzed path (Q30).'
    },
    {
      type: 'mcq',
      q: 'A particular first-order reaction has a rate constant k₁ = 1.35 × 10² s⁻¹ at T₁ = 25.0°C. What is the magnitude of k₂ at T₂ = 75.0°C if Ea = 55.5 KJ/mol?\nln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂)',
      source: 'Exam 1 (2025) · Q29',
      choices: ['1.35 × 10² s⁻¹', '2.25 × 10⁴ s⁻¹', '435 s⁻¹', '3.11 × 10⁷⁹ s⁻¹', '3.38 × 10³ s⁻¹'],
      correct: 4,
      difficulty: 'H',
      explanation: 'T₁ = 25.0 + 273.15 = 298.15 K; T₂ = 75.0 + 273.15 = 348.15 K; Eₐ = 55 500 J/mol\nEₐ/R = 55 500 / 8.314 = 6675.5 K\n1/T₁ − 1/T₂ = 0.0033540 − 0.0028723 = 4.817 × 10⁻⁴ K⁻¹\nln(k₂/k₁) = 6675.5 × 4.817 × 10⁻⁴ = 3.216\nk₂/k₁ = e³·²¹⁶ = 24.9\nk₂ = 135 s⁻¹ × 24.9 = 3.36 × 10³ s⁻¹ ≈ 3.38 × 10³ s⁻¹ (E — the key’s 3.38 comes from rounding the exponent to 3.22; same answer within rounding).\nWhy the others are wrong: A is no change at all; C (435) multiplies k₁ by 3.22 instead of by e³·²² — forgetting to undo the ln; D (3 × 10⁷⁹) plugs in Celsius temperatures; B does not come from a correct setup.'
    },
    {
      type: 'mcq',
      q: 'Which curve represents the catalyzed reaction?',
      source: 'Exam 1 (2025) · Q30',
      visual: <Q28Diagram boxes={false} />,
      choices: ['Green (bottom)', 'Blue (top)', 'None', 'Both'],
      correct: 0,
      difficulty: 'E',
      explanation: 'A catalyst provides a pathway with a LOWER activation energy, so its curve has the lower peak (green). Both curves start at the same reactant energy and end at the same product energy because a catalyst does not change ΔH. Blue (higher barrier) is uncatalyzed; “both” and “none” ignore that the barriers differ.'
    },
    {
      type: 'mcq',
      q: 'What are the units of k in the following rate law?\nRate = k[X]²[Y]',
      source: 'Exam 1 (2025) · Q31',
      choices: ['1/ M²S²', '1/ M²S', 'M²S', 'M/ S', '1/ M³S'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Overall order = 2 + 1 = 3.\nM/s = k × M² × M = k × M³\nk = (M/s)/M³ = M⁻² s⁻¹ = 1/(M²·s)\nD (M/s) is zero-order k; E (1/M³s) would be fourth order; A has an extra s; C is upside down. Shortcut: k = M⁽¹⁻ⁿ⁾s⁻¹ with n = 3.'
    },
    {
      type: 'mcq',
      q: 'Which of the following represents the equation for a first-order half-life?',
      source: 'Exam 1 (2025) · Q32',
      choices: ['t₁/₂ = 1/ k[A]₀', 't₁/₂ = [A]₀/ 2k', 't₁/₂ = 2/ k[A]₀', 't₁/₂ = [A]₀', 't₁/₂ = 0.693/ k'],
      correct: 4,
      difficulty: 'E',
      explanation: 'Setting [A]ₜ = ½[A]₀ in ln([A]ₜ/[A]₀) = −kt gives ln 2 = kt½ → t½ = 0.693/k, independent of [A]₀. A is the second-order half-life, B the zero-order half-life; C and D aren’t real formulas.'
    },
    {
      type: 'mcq',
      q: 'A rate of a chemical reaction is equal to 0.0200 M/s. If initially [A] = 0.100 M and rate = k[A]², what is the new rate if the concentration of [A] is increased to 0.200 M?',
      source: 'Exam 1 (2025) · Q33',
      choices: ['0.0800 M/s', '0.0600 M/s', '0.0400 M/s', '0.0200 M/s'],
      correct: 0,
      difficulty: 'E',
      explanation: '[A] doubles (0.100 → 0.200 M). Second order: rate factor = 2² = 4.\nNew rate = 4 × 0.0200 M/s = 0.0800 M/s.\nC (0.0400) treats it as first order (×2); D assumes no change (zero order).'
    },
    {
      type: 'mcq',
      q: 'Which factor increases the rate of the endothermic reaction?',
      source: 'Exam 1 (2025) · Q34',
      choices: ['Increasing temperature', 'Increasing concentration of one of the reactants', 'Increasing surface area', 'All of these'],
      correct: 3,
      difficulty: 'E',
      explanation: 'Each one increases the number of effective collisions per second: higher T (more frequent and more energetic collisions, larger k), higher concentration (more collisions — assuming the reaction is not zero order in that reactant), larger surface area (more particles exposed). Whether the reaction is endo- or exothermic doesn’t matter for rate.'
    },
    {
      type: 'mcq',
      q: 'Two reactant particles collide with proper orientation. The collision will be effective only if particles have',
      source: 'Exam 1 (2025) · Q35',
      visual: <EnergyProfile exo reactLabel="2 H₂ + O₂" prodLabel="2 H₂O" showRev={false} showDH={false} showTS={false} title="An Exothermic Reaction: 2 H₂ + O₂ → 2 H₂O" maxWidth={420} />,
      choices: ['High activation energy', 'High kinetic energy', 'High potential energy', 'High ionization energy'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Orientation is already right, so the remaining requirement is energy: the colliding particles need enough KINETIC energy (≥ Eₐ) to climb the barrier shown. A is a trap — Eₐ is a property of the reaction (the height of the hill), not something particles “have”; a high Eₐ makes reaction harder. Potential energy is what the kinetic energy turns into at the top of the barrier; ionization energy is irrelevant.'
    },
    {
      type: 'mcq',
      q: 'The decomposition of dinitrogen pentoxide is described by the following chemical equation\n2 N₂O₅(g) → 4 NO₂(g) + O₂(g)\nIf the rate of disappearance of N₂O₅ is equal to 1.60 mol/min at a particular moment, what is the rate of appearance of NO₂ at that moment?',
      source: 'Exam 1 (2025) · Q36',
      choices: ['0.800 mol/min', '1.60 mol/min', '6.40 mol/min', '4.50 mol/min', '3.20 mol/min'],
      correct: 4,
      difficulty: 'E',
      explanation: 'Rate(NO₂) = Rate(N₂O₅) × (4/2) = 1.60 × 2 = 3.20 mol/min.\nA (0.800) is the O₂ rate (× 1/2) or the rate of reaction; C (6.40) multiplies by 4 without dividing by 2; B ignores the stoichiometry.'
    },
    {
      type: 'mcq',
      q: 'For a reaction that follows the general rate law, Rate = k[A][B]², what will happen to the rate of reaction if the concentration of B is increased by a factor of 5.00? The rate will',
      source: 'Exam 1 (2025) · Q37',
      choices: ['decrease by a factor of 1/25.0', 'decrease by a factor of 1/5.00', 'increase by a factor of 5.00', 'increase by a factor of 25.0', 'increase by a factor of 7.50'],
      correct: 3,
      difficulty: 'E',
      explanation: 'B is second order, so the rate changes by (5.00)² = 25.0 — an increase. C would be first order in B; E (7.5) doesn’t come from any exponent; A and B have the direction wrong (orders here are positive, so more B means faster).'
    },
    {
      type: 'mcq',
      q: 'Which rate law has a molecularity of two?',
      source: 'Exam 1 (2025) · Supplement Q7',
      choices: ['Rate = k[A]⁰', 'Rate = k[A]²', 'Rate = k[A][B][C]', 'Rate = k[A]', 'Rate = k[A]³'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Molecularity two = bimolecular: A + A → products, whose elementary rate law is k[A]². D is unimolecular, C and E termolecular. A (zero order) can’t correspond to an elementary step at all.'
    },
    {
      type: 'mcq',
      q: 'What is the overall order of the following reaction that happens in the atmosphere, given the rate law?\nNO(g) + O₃(g) → NO₂(g) + O₂(g)     Rate = k[NO][O₃]',
      source: 'Exam 1 (2025) · Supplement Q9',
      choices: ['2nd order', '1st order', '3rd order', '0th order'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Sum of the exponents in the rate law: 1 (NO) + 1 (O₃) = 2 → second order overall. First order would be the order with respect to each reactant individually.'
    },
    {
      type: 'mcq',
      q: 'Identify a homogeneous catalyst.',
      source: 'Exam 1 (2025) · Supplement Q10',
      choices: ['H₂SO₄ with concentrated HCl', 'SO₂ over vanadium (V) oxide', 'Pd with absorbed H₂ gas', 'Margarine production with H₂ catalyzed by Zn'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Homogeneous = same phase: H₂SO₄ in concentrated HCl is a single liquid phase. B (solid V₂O₅ with gaseous SO₂), C (solid Pd with H₂ gas adsorbed on it) and D (a solid metal catalyst with H₂ gas and liquid oil) are heterogeneous. (Industrial margarine hydrogenation actually uses Ni, not Zn, but either way it is a solid catalyst.)'
    },
    // ===================== Chapter 14 question bank =====================
    {
      type: 'mcq',
      q: 'For the reaction below, if the rate of appearance of Cl₂ is 0.180 M/s, what is the rate of disappearance of NOCl?\n2 NOCl(g) → 2 NO(g) + Cl₂(g)',
      source: 'Ch 14 question bank',
      choices: ['–0.360 M/s', '–0.090 M/s', '0.090 M/s', '0.180 M/s', '0.720 M/s'],
      correct: 0,
      difficulty: 'E',
      explanation: 'Rate(NOCl) = Rate(Cl₂) × (2/1) = 0.180 × 2 = 0.360 M/s. NOCl is consumed, so Δ[NOCl]/Δt = −0.360 M/s — the only choice with the right magnitude is A, written with the minus sign that shows NOCl is decreasing. (The bank gives no key for this item; A is the only consistent answer.)\nB/C (0.090) divide by 2 instead of multiplying; D ignores the 2 : 1 ratio; E multiplies by 4.'
    },
    {
      type: 'mcq',
      q: 'Which of the following factors are likely to affect the rate of a chemical reaction?\n1. the presence of a catalyst\n2. the temperature of the reactants\n3. the physical state (solid, liquid, or gas) of the reactants',
      source: 'Ch 14 question bank',
      choices: ['1 only', '2 only', '3 only', '1 and 3', '1, 2, and 3'],
      correct: 4,
      difficulty: 'E',
      explanation: 'All three appear in the lecture list of factors (slide 21): a catalyst lowers Eₐ; higher temperature gives more frequent and more energetic collisions; physical state/surface area controls how many particles can collide (a powder reacts far faster than a lump). Any answer leaving one out is incomplete.'
    },
    {
      type: 'mcq',
      q: 'Assume the reaction below\n2 NO(g) + O₂(g) → 2 NO₂(g)\nproceeds via the following rate expression:\n−Δ[NO]/Δt = k[NO]²[O₂]\nWhich of the following statements concerning the above chemical reaction and rate equation is/are CORRECT?\n1. The overall-order of reaction is 3.\n2. The rate of disappearance of O₂ is two times the rate of appearance of NO₂.\n3. According to the balanced chemical equation, the reaction is fifth-order overall.',
      source: 'Ch 14 question bank',
      choices: ['1 only', '2 only', '3 only', '1 and 3', '2 and 3'],
      correct: 0,
      difficulty: 'M',
      explanation: '1 — TRUE: 2 (NO) + 1 (O₂) = 3.\n2 — FALSE: O₂ has coefficient 1 and NO₂ has 2, so O₂ disappears at HALF the rate NO₂ appears.\n3 — FALSE: orders can’t be read from the balanced equation at all (and adding all the coefficients, 2 + 1 + 2 = 5, is doubly wrong because products never count).\nSo only statement 1 is correct.'
    },
    {
      type: 'mcq',
      q: 'Given the initial rate data for the decomposition reaction,\nA → B + C\ndetermine the rate expression for the reaction.\n[A], M  |  –Δ[A]/Δt, M/s\n0.084  |  12.4 × 10⁻⁶\n0.063  |  9.3 × 10⁻⁶\n0.042  |  6.2 × 10⁻⁶',
      source: 'Ch 14 question bank',
      choices: [
        '−Δ[A]/Δt = 1.5 × 10⁻⁴ s⁻¹ [A]',
        '−Δ[A]/Δt = 1.5 × 10⁻⁴ M⁻¹s⁻¹ [A]²',
        '−Δ[A]/Δt = 1.8 × 10⁻⁹ M⁻¹s⁻¹ [A]²',
        '−Δ[A]/Δt = 1.2 × 10⁻⁵ M s⁻¹',
        '−Δ[A]/Δt = 6.8 × 10³ s⁻¹ [A]'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Order: 0.084/0.042 = 2.0 and 12.4/6.2 = 2.0 → doubling [A] doubles the rate → first order. (Check: 0.084/0.063 = 1.33 and 12.4/9.3 = 1.33 ✓.)\nk = rate/[A] = 12.4 × 10⁻⁶ M/s ÷ 0.084 M = 1.48 × 10⁻⁴ s⁻¹ ≈ 1.5 × 10⁻⁴ s⁻¹ (same from every row).\nRate = 1.5 × 10⁻⁴ s⁻¹ [A]. Key: A.\nB has the right number but second-order form and units; C is second order; D is zero order (rate would not change); E is k inverted ([A]/rate).'
    },
    {
      type: 'mcq',
      q: 'Given the initial rate data for the reaction A + B → C, determine the rate expression for the reaction.\n[A], M  |  [B], M  |  Δ[C]/Δt (initial), M/s\n0.0344  |  0.160  |  2.11 × 10⁻²\n0.0516  |  0.160  |  3.17 × 10⁻²\n0.0344  |  0.272  |  6.10 × 10⁻²',
      source: 'Ch 14 question bank',
      choices: [
        'Δ[C]/Δt = 3.84 M⁻¹s⁻¹ [A][B]',
        'Δ[C]/Δt = 24.0 M⁻²s⁻¹ [A][B]²',
        'Δ[C]/Δt = 111 M⁻²s⁻¹ [A]²[B]',
        'Δ[C]/Δt = 189 M⁻²s⁻¹ [A]²[B]',
        'Δ[C]/Δt = 0.285 M⁻¹s⁻¹ [B]²'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: 'Order in A (rows 2 vs 1, [B] constant): [A] × 1.50 (0.0516/0.0344), rate × 1.50 (3.17/2.11) → first order in A.\nOrder in B (rows 3 vs 1, [A] constant): [B] × 1.70 (0.272/0.160), rate × 2.89 (6.10/2.11). 1.70ʸ = 2.89 → y = log 2.89 / log 1.70 = 0.461/0.230 = 2.00 → second order in B.\nk = 2.11 × 10⁻² M/s ÷ [(0.0344 M)(0.160 M)²] = 2.11 × 10⁻² ÷ 8.81 × 10⁻⁴ = 24.0 M⁻² s⁻¹ (third order overall → M⁻²s⁻¹).\nKey: B. A assumes first order in both; C and D put the square on A; E leaves A out.'
    },
    {
      type: 'mcq',
      q: 'For the reaction 2A + B → C, the rate law is\nΔ[C]/Δt = k[A]²[B]\nWhich of the factor(s) will affect the value of the rate constant for this reaction?\n1. decreasing the temperature\n2. adding a catalyst\n3. decreasing the concentration of reactant A',
      source: 'Ch 14 question bank',
      choices: ['1 only', '2 only', '3 only', '1 and 2', '2 and 3'],
      correct: 3,
      difficulty: 'M',
      explanation: 'k = Ae^(−Eₐ/RT) depends on T (statement 1 ✓) and on Eₐ, which a catalyst lowers (statement 2 ✓). Changing [A] changes the RATE through the [A]² term but leaves k unchanged (statement 3 ✗). Answer: 1 and 2.'
    },
    {
      type: 'mcq',
      q: 'The reaction of NO and O₂ produces NO₂.\n2 NO(g) + O₂(g) → 2 NO₂(g)\nThe reaction is second-order with respect to NO(g) and first-order with respect to O₂(g). At a given temperature, the rate constant, k, equals 4.7 × 10² M⁻²s⁻¹. What is the rate of reaction when the initial concentrations of NO and O₂ are 0.025 M and 0.015 M, respectively?',
      source: 'Ch 14 question bank',
      choices: ['2.6 × 10⁻³ M/s', '4.4 × 10⁻³ M/s', '0.18 M/s', '2.0 × 10⁻⁸ M/s', '3.8 × 10² M/s'],
      correct: 1,
      difficulty: 'E',
      explanation: 'Rate = k[NO]²[O₂] = (4.7 × 10² M⁻²s⁻¹)(0.025 M)²(0.015 M)\n= 470 × 6.25 × 10⁻⁴ × 0.015\n= 4.4 × 10⁻³ M/s\nA (2.6 × 10⁻³) squares the wrong concentration (k[NO][O₂]²); C (0.18) treats both as first order.'
    },
    {
      type: 'mcq',
      q: 'According to collision theory, which condition(s) must be met in order for molecules to react?\n1. The reacting molecules must collide with sufficient energy to initiate the process of breaking and forming bonds.\n2. A catalyst must be in contact with the reacting molecules for a reaction to occur.\n3. The reacting molecules must collide with an orientation that can lead to the rearrangement of the atoms.',
      source: 'Ch 14 question bank',
      choices: ['1 only', '2 only', '3 only', '1 and 2', '1 and 3'],
      correct: 4,
      difficulty: 'E',
      explanation: 'Collision theory: molecules must collide, with energy ≥ Eₐ (statement 1) and with the right orientation (statement 3). A catalyst only speeds a reaction up — plenty of reactions happen with no catalyst — so statement 2 is false.'
    },
    {
      type: 'mcq',
      q: 'The Arrhenius equation, k = Ae^(−Ea/RT), relates the rate constant of reaction and temperature. A plot of ____ versus 1/T will yield a straight line with a slope of –Ea/R.',
      source: 'Ch 14 question bank',
      choices: ['k₁/k₂', '-Ea', 'ln(k)', 'e^(-Ea/R)', '1/RT'],
      correct: 2,
      difficulty: 'E',
      explanation: 'Take ln of both sides: ln k = −(Eₐ/R)(1/T) + ln A. That is y = mx + b with y = ln k, x = 1/T, slope m = −Eₐ/R and intercept b = ln A. Plotting k itself vs 1/T gives a curve; the other choices are not measured variables.'
    },
    {
      type: 'mcq',
      q: 'Calculate the activation energy, Ea, for\nN₂O₅(g) → 2 NO₂(g) + 1/2 O₂(g)\ngiven k (at 45.0 °C) = 5.79 × 10⁻⁴ s⁻¹ and k (at 60.0 °C) = 3.83 × 10⁻³ s⁻¹. (R = 8.314 J/K·mol)',
      source: 'Ch 14 question bank',
      choices: ['0.256 kJ/mol', '2.83 kJ/mol', '31.1 kJ/mol', '111 kJ/mol', '389 kJ/mol'],
      correct: 3,
      difficulty: 'H',
      explanation: 'T₁ = 318.15 K, T₂ = 333.15 K\nln(k₂/k₁) = ln(3.83 × 10⁻³ / 5.79 × 10⁻⁴) = ln(6.615) = 1.889\n1/T₁ − 1/T₂ = 0.0031432 − 0.0030017 = 1.415 × 10⁻⁴ K⁻¹\nEₐ = R·ln(k₂/k₁)/(1/T₁ − 1/T₂) = 8.314 × 1.889 / 1.415 × 10⁻⁴ = 1.11 × 10⁵ J/mol = 111 kJ/mol\nB (2.83 kJ/mol) is exactly what you get if you plug in Celsius temperatures (1/45 − 1/60). A, C and E do not follow from a correct setup — a k that rises 6.6-fold over just 15 K needs a large Eₐ, around 10² kJ/mol.'
    },
    {
      type: 'mcq',
      q: 'For a given reaction, the activation energy is 63.9 kJ/mol. If the reaction rate constant is 4.1 × 10⁻³ M⁻¹s⁻¹ at 32.0 °C, what is the reaction rate constant at –5.0 °C? (R = 8.314 J/K·mol)',
      source: 'Ch 14 question bank',
      choices: ['1.2 × 10⁻³ M⁻¹s⁻¹', '1.4 × 10⁻⁶ M⁻¹s⁻¹', '1.3 × 10⁻⁴ M⁻¹s⁻¹', '4.0 × 10⁻³ M⁻¹s⁻¹', '1.3 × 10⁻¹ M⁻¹s⁻¹'],
      correct: 2,
      difficulty: 'H',
      explanation: 'T₁ = 305.15 K (k₁ = 4.1 × 10⁻³), T₂ = 268.15 K (k₂ = ?)\nEₐ/R = 63 900 / 8.314 = 7686 K\n1/T₁ − 1/T₂ = 0.0032771 − 0.0037293 = −4.522 × 10⁻⁴ K⁻¹\nln(k₂/k₁) = 7686 × (−4.522 × 10⁻⁴) = −3.475\nk₂/k₁ = e⁻³·⁴⁷⁵ = 0.0310\nk₂ = 4.1 × 10⁻³ × 0.0310 = 1.3 × 10⁻⁴ M⁻¹s⁻¹\nE (1.3 × 10⁻¹) is the sign-flip error: k went UP on cooling, which is impossible. D barely changes, which can’t be right for a 37 K drop with Eₐ = 63.9 kJ/mol; A and B are not what the equation gives.'
    },
    {
      type: 'mcq',
      q: 'The elementary steps for the catalyzed decomposition of dinitrogen monoxide are shown below.\nN₂O(g) + NO(g) → N₂(g) + NO₂(g)\nNO₂(g) → NO(g) + 1/2 O₂(g)\nWhich of the following statements is/are CORRECT?\n1. The overall balanced reaction is N₂O(g) → N₂(g) + 1/2 O₂(g).\n2. NO₂(g) is a catalyst for the reaction.\n3. NO(g) is a reaction intermediate.',
      source: 'Ch 14 question bank',
      choices: ['1 only', '2 only', '3 only', '1 and 3', '1, 2, and 3'],
      correct: 0,
      difficulty: 'M',
      explanation: 'Add the steps: N₂O + NO + NO₂ → N₂ + NO₂ + NO + ½O₂ → cancel NO and NO₂ → N₂O → N₂ + ½O₂ (statement 1 TRUE).\nNO₂ is MADE in step 1 and USED in step 2 → it is the intermediate, not the catalyst (statement 2 FALSE).\nNO is USED in step 1 and REGENERATED in step 2 → it is the catalyst, not an intermediate (statement 3 FALSE).\nStatements 2 and 3 have the roles swapped. Answer: 1 only.'
    },
    {
      type: 'mcq',
      q: 'For the overall reaction\nA + 2B → C\nwhich of the following mechanisms yields the correct overall chemical equation and is consistent with the rate equation below?\nRate = k[A][B]',
      source: 'Ch 14 question bank',
      choices: [
        'A + B = I (fast);  I + A → C (slow)',
        'A + B → I (slow);  I + B → C (fast)',
        '2B → I (slow);  A + I → C (fast)',
        '2B = I (fast);  I + A → C (slow)',
        'A + 2B = I (fast);  I + B → C + B (slow)'
      ],
      correct: 1,
      difficulty: 'H',
      explanation: '(“=” marks a fast, reversible step, ⇌.) Test each for (i) the overall equation and (ii) the rate law:\nA: sums to 2A + B → C — wrong equation.\nB: sums to A + 2B → C ✓; slow step A + B → I gives Rate = k[A][B] ✓. CORRECT.\nC: sums correctly, but the slow step 2B → I gives Rate = k[B]² ✗.\nD: sums correctly, but Rate = k₂[I][A] with [I] = K[B]² → k[A][B]² ✗.\nE: sums to A + 2B → C (the extra B cancels), but Rate = k₂[I][B] with [I] = K[A][B]² → k[A][B]³ ✗.'
    },
    {
      type: 'fillblank',
      q: 'If a catalyst is present in a different phase from the reactants and products, it is referred to as a(n) ________ catalyst.',
      source: 'Ch 14 question bank',
      correct: ['heterogeneous'],
      difficulty: 'E',
      explanation: 'Heterogeneous = different phase (usually a solid surface such as Pt, Pd, Ni or MnO₂ with gas or liquid reactants). Same phase = homogeneous.'
    },
    {
      type: 'fillblank',
      q: 'The pre-exponential, A, in the Arrhenius equation is called the ________ factor.',
      source: 'Ch 14 question bank',
      correct: ['frequency'],
      difficulty: 'E',
      explanation: 'A is the frequency factor: it reflects how often molecules collide and the fraction of collisions with a favorable orientation, and it carries the units of k (slide 71).'
    },
    {
      type: 'fillblank',
      q: 'Elementary steps in a reaction mechanism often include reaction ________. These (usually) short-lived species, which are at one point produced and then later consumed, do not appear in the overall chemical reaction.',
      source: 'Ch 14 question bank',
      correct: ['intermediates', 'intermediate'],
      difficulty: 'E',
      explanation: 'Intermediates are produced in one step and consumed in a later one, so they cancel when the steps are added. (A catalyst also cancels, but it is consumed first and produced later.)'
    },
    // ===================== Study guide (instructor’s Ch 14 list, turned into questions) =====================
    {
      type: 'mcq',
      q: 'The initial rate of a reaction is best described as:',
      source: 'Study guide',
      choices: [
        'the average rate over the whole reaction',
        'the instantaneous rate at t = 0 (slope of the tangent to the concentration–time curve at the very start)',
        'the rate when half of the reactant is gone',
        'the rate constant k'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Study guide: “Initial rate (instantaneous rate at t = 0).” A is an average rate; C is the instantaneous rate at t½; k is a constant, not a rate (it only equals the rate for a zero-order reaction).'
    },
    {
      type: 'mcq',
      q: 'On a graph of [reactant] vs time, the instantaneous rate at time t is found from the:',
      source: 'Study guide',
      choices: [
        'slope of the straight line joining the first and last data points',
        'negative of the slope of the tangent line touching the curve at time t',
        'area under the curve up to time t',
        'concentration at time t divided by t'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'Instantaneous rate = slope of the tangent at that moment (negated for a reactant so the rate is positive). A is an average rate (a secant); C and D have no meaning in kinetics.'
    },
    {
      type: 'math',
      q: 'Over a 20.0 s interval the concentration of a reactant falls from 0.880 M to 0.640 M. What is the average rate of disappearance of the reactant?',
      source: 'Study guide',
      correct: 0.012,
      unit: 'M/s',
      tolerance: 0.02,
      hint: 'Average rate = −Δ[reactant]/Δt.',
      difficulty: 'E',
      explanation: 'Average rate = −(0.640 M − 0.880 M)/20.0 s\n= −(−0.240 M)/20.0 s\n= 0.0120 M/s'
    },
    {
      type: 'tf',
      q: 'The order of a reaction with respect to a reactant can be positive, negative, zero, a whole number, or a fraction.',
      source: 'Study guide',
      correct: 0,
      difficulty: 'E',
      explanation: 'True — study guide: “Orders can be +, −, integer or non-integer.” Slide 28 lists ½, 3/2 and ⅔ orders; a negative order means adding that species slows the reaction.'
    },
    {
      type: 'tf',
      q: 'For the overall reaction 2 NO(g) + 2 H₂(g) → N₂(g) + 2 H₂O(g), the rate law must be Rate = k[NO]²[H₂]² because the exponents come from the coefficients of the balanced equation.',
      source: 'Study guide',
      correct: 1,
      difficulty: 'E',
      explanation: 'False — study guide: the rate law “cannot be written from looking at the stoichiometry of the OVERALL equation… must be determined experimentally.” The lecture’s initial-rate data for this very reaction (slides 40–47) give Rate = k[NO]³[H₂].'
    },
    {
      type: 'mcq',
      q: 'A plot of ln[R] versus time for a reaction is a straight line. What is the order of the reaction, and what is the slope of the line?',
      source: 'Study guide',
      choices: ['zero order; slope = −k', 'first order; slope = −k', 'second order; slope = +k', 'first order; slope = +k'],
      correct: 1,
      difficulty: 'E',
      explanation: 'ln[R]ₜ = −kt + ln[R]₀ is y = mx + b with slope −k → first order. Zero order is linear in [R] vs t; second order is linear in 1/[R] vs t with slope +k.'
    },
    {
      type: 'mcq',
      q: 'For a second-order reaction, which plot gives a straight line, and what is its slope?',
      source: 'Study guide',
      choices: ['[R] vs t, slope −k', 'ln[R] vs t, slope −k', '1/[R] vs t, slope +k', '1/[R] vs t, slope −k'],
      correct: 2,
      difficulty: 'E',
      explanation: '1/[R]ₜ = kt + 1/[R]₀ → plot 1/[R] vs t, slope +k (the line rises because 1/[R] grows as [R] falls). D is the error drawn on slide 54; the study guide and slide 56 both give +k.'
    },
    {
      type: 'mcq',
      q: 'A plot of [R] vs t is a straight line with a slope of −2.5 × 10⁻³ M/s. Which describes the reaction?',
      source: 'Study guide',
      choices: [
        'zero order, k = 2.5 × 10⁻³ M/s',
        'first order, k = 2.5 × 10⁻³ s⁻¹',
        'second order, k = 2.5 × 10⁻³ M⁻¹s⁻¹',
        'zero order, k = −2.5 × 10⁻³ M/s'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: '[R] vs t linear → zero order; slope = −k → k = +2.5 × 10⁻³ M/s (k is always positive, and zero-order k has the units of a rate, M/s). D forgets that slope = −k.'
    },
    {
      type: 'tf',
      q: 'Because collision theory is well understood, the rate of a reaction can usually be predicted just from its balanced equation.',
      source: 'Study guide',
      correct: 1,
      difficulty: 'E',
      explanation: 'False — study guide: “It is difficult to predict reaction rates.” Rates depend on Eₐ, orientation requirements and the mechanism, which must be measured.'
    },
    {
      type: 'mcq',
      q: 'What is the activated complex (transition state)?',
      source: 'Study guide',
      choices: [
        'A stable intermediate that can be isolated from the reaction mixture',
        'The highest-energy, short-lived arrangement of atoms at the top of the energy barrier, with old bonds partly broken and new bonds partly formed',
        'The catalyst bound to the reactants',
        'The products immediately after they form'
      ],
      correct: 1,
      difficulty: 'E',
      explanation: 'The activated complex sits at the PEAK of the reaction-energy diagram and lasts only about one molecular vibration. An intermediate (A) sits in a valley and can sometimes be detected; C describes an enzyme–substrate complex; D is just products.'
    },
    {
      type: 'mcq',
      q: 'On a reaction-profile diagram, the products lie 40 kJ/mol ABOVE the reactants and the peak lies 95 kJ/mol above the reactants. Which statement is correct?',
      source: 'Study guide',
      choices: ['Exothermic; Eₐ = 95 kJ/mol', 'Endothermic; Eₐ = 95 kJ/mol', 'Endothermic; Eₐ = 55 kJ/mol', 'Exothermic; Eₐ = 135 kJ/mol'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Products higher than reactants → ΔH = +40 kJ/mol → endothermic. Eₐ is measured from the REACTANTS to the peak = 95 kJ/mol. C (55) is the reverse activation energy (95 − 40), measured from the products.'
    },
    {
      type: 'mcq',
      q: 'Mechanism — Step 1 (slow): NO₂ + NO₂ → NO₃ + NO;  Step 2 (fast): NO₃ + CO → NO₂ + CO₂. Which gives the correct overall reaction, rate law and intermediate?',
      source: 'Study guide',
      choices: [
        'NO₂ + CO → NO + CO₂;  Rate = k[NO₂]²;  intermediate NO₃',
        'NO₂ + CO → NO + CO₂;  Rate = k[NO₂][CO];  intermediate NO₃',
        '2 NO₂ + CO → NO₃ + NO + CO₂;  Rate = k[NO₂]²;  intermediate NO₂',
        'NO₂ + CO → NO + CO₂;  Rate = k[NO₃][CO];  NO₂ is a catalyst'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Add: 2NO₂ + NO₃ + CO → NO₃ + NO + NO₂ + CO₂ → cancel one NO₂ and NO₃ → NO₂ + CO → NO + CO₂.\nNO₃ is made in step 1 and used in step 2 → intermediate.\nThe slow step is 2 NO₂ → …, so Rate = k[NO₂]² — CO does not appear (it’s only in the fast step). B uses the overall equation for the rate law; D puts an intermediate in the rate law and mislabels NO₂ (one NO₂ is a reactant overall, not a regenerated catalyst).'
    },
    {
      type: 'fillblank',
      q: 'A species that is introduced into a reaction to increase its rate and is recovered unchanged at the end of the reaction is called a(n) ________.',
      source: 'Study guide',
      correct: ['catalyst'],
      difficulty: 'E',
      explanation: 'Study guide definition of a catalyst: introduced into the reaction, recovered unchanged, purpose is to increase the rate (by providing a lower-Eₐ pathway).'
    },
    {
      type: 'tf',
      q: 'A homogeneous catalyst is in the same phase as the reactants, while a heterogeneous catalyst is in a different phase.',
      source: 'Study guide',
      correct: 0,
      difficulty: 'E',
      explanation: 'True. Example homogeneous: I₂(g) with cis-2-butene(g); Br⁻(aq) with H₂O₂(aq). Example heterogeneous: Pt/Pd/Rh in a catalytic converter with exhaust gases; MnO₂(s) with H₂O₂(aq).'
    },
    {
      type: 'tf',
      q: 'Reaction rates generally increase when reactant concentrations or the temperature are increased, because the number of properly oriented, sufficiently energetic collisions per second increases.',
      source: 'Study guide',
      correct: 0,
      difficulty: 'E',
      explanation: 'True — this is the study guide’s collision-theory summary. Concentration raises collision frequency; temperature raises both the frequency and the fraction of collisions with E ≥ Eₐ.'
    },
    // ===================== New practice questions =====================
    {
      type: 'math',
      q: 'For 4 PH₃(g) → P₄(g) + 6 H₂(g), PH₃ is consumed at 0.0480 M/s. At what rate is H₂ formed?',
      source: 'New',
      correct: 0.072,
      unit: 'M/s',
      tolerance: 0.02,
      hint: 'Multiply by (coefficient of H₂ ÷ coefficient of PH₃).',
      difficulty: 'E',
      explanation: 'Rate(H₂) = Rate(PH₃) × (6/4)\n= 0.0480 M/s × 1.50\n= 0.0720 M/s\n(Rate of reaction = 0.0480/4 = 0.0120 M/s; H₂ = 6 × 0.0120 = 0.0720 M/s — same thing.)'
    },
    {
      type: 'math',
      q: 'Rate = k[A]²[B]. At constant temperature, [A] is tripled and [B] is cut in half. By what factor does the rate change? (Enter the factor, e.g. 2 for “doubles”.)',
      source: 'New',
      correct: 4.5,
      unit: '× (factor)',
      tolerance: 0.02,
      hint: 'New/old = (factor on A)² × (factor on B)¹.',
      difficulty: 'E',
      explanation: 'New/old = (3)² × (½)¹ = 9 × 0.5 = 4.5\nThe rate is 4.5 times faster. k does not change (same temperature).'
    },
    {
      type: 'mcq',
      q: 'For Rate = k[A][B]⁻¹, what happens to the rate if [B] is doubled while [A] is held constant?',
      source: 'New',
      choices: ['It doubles', 'It is cut in half', 'It does not change', 'It quadruples'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Factor = 2⁻¹ = ½ — a negative order means more B SLOWS the reaction (B might, e.g., remove a needed intermediate). The study guide stresses that orders can be negative. A would be +1 order; C zero order; D +2 order.'
    },
    {
      type: 'mcq',
      q: 'A reaction has the rate law Rate = k[A]^½[B]. What are the units of k if the rate is in M/s?',
      source: 'New',
      choices: ['M⁻¹ s⁻¹', 'M^(−½) s⁻¹', 'M^(½) s⁻¹', 's⁻¹'],
      correct: 1,
      difficulty: 'M',
      explanation: 'Overall order n = ½ + 1 = 3/2.\nk = (M/s)/M^(3/2) = M^(1 − 3/2) s⁻¹ = M^(−½) s⁻¹.\nA is for second order, D for first order; C has the exponent sign flipped.'
    },
    {
      type: 'math',
      q: 'For A + B → products: Trial 1: [A] = 0.120 M, [B] = 0.150 M, rate = 3.60 × 10⁻⁴ M/s. Trial 2: [A] = 0.240 M, [B] = 0.150 M, rate = 1.44 × 10⁻³ M/s. Trial 3: [A] = 0.120 M, [B] = 0.450 M, rate = 1.08 × 10⁻³ M/s. Determine the rate law and calculate k (enter the number; units are part of your answer).',
      source: 'New',
      correct: 0.1667,
      unit: 'M⁻² s⁻¹',
      tolerance: 0.03,
      hint: 'Trials 2/1 give the order in A; trials 3/1 give the order in B. Then k = rate ÷ ([A]ˣ[B]ʸ).',
      difficulty: 'M',
      explanation: 'A (trials 2/1): [A] × 2, rate × 4 (1.44 × 10⁻³ / 3.60 × 10⁻⁴) → 2ˣ = 4 → x = 2\nB (trials 3/1): [B] × 3, rate × 3 → y = 1\nRate = k[A]²[B]; overall order 3 → k in M⁻² s⁻¹\nk = 3.60 × 10⁻⁴ ÷ [(0.120)²(0.150)] = 3.60 × 10⁻⁴ ÷ 2.16 × 10⁻³\nk = 0.167 M⁻² s⁻¹'
    },
    {
      type: 'math',
      q: 'A first-order reaction has k = 2.50 × 10⁻³ s⁻¹. If [A]₀ = 0.400 M, what is [A] after 600. s?',
      source: 'New',
      correct: 0.0893,
      unit: 'M',
      tolerance: 0.02,
      hint: 'ln([A]ₜ/[A]₀) = −kt; undo ln with eˣ.',
      difficulty: 'M',
      explanation: 'ln([A]ₜ/0.400) = −(2.50 × 10⁻³ s⁻¹)(600. s) = −1.50\n[A]ₜ/0.400 = e⁻¹·⁵⁰ = 0.2231\n[A]ₜ = 0.400 × 0.2231 = 0.0893 M'
    },
    {
      type: 'math',
      q: 'A zero-order reaction has k = 1.25 × 10⁻³ M/s. How long does it take [A] to fall from 0.300 M to 0.050 M?',
      source: 'New',
      correct: 200,
      unit: 's',
      tolerance: 0.02,
      hint: '[A]ₜ = −kt + [A]₀ → t = ([A]₀ − [A]ₜ)/k.',
      difficulty: 'E',
      explanation: 't = ([A]₀ − [A]ₜ)/k\n= (0.300 − 0.050) M ÷ 1.25 × 10⁻³ M/s\n= 0.250 / 1.25 × 10⁻³\n= 200. s'
    },
    {
      type: 'math',
      q: 'A second-order reaction (Rate = k[A]²) has k = 1.20 M⁻¹ s⁻¹. If [A]₀ = 0.0500 M, what is [A] after 25.0 s?',
      source: 'New',
      correct: 0.02,
      unit: 'M',
      tolerance: 0.02,
      hint: '1/[A]ₜ = kt + 1/[A]₀ — then take the reciprocal.',
      difficulty: 'M',
      explanation: '1/[A]ₜ = (1.20 M⁻¹s⁻¹)(25.0 s) + 1/0.0500 M\n= 30.0 M⁻¹ + 20.0 M⁻¹ = 50.0 M⁻¹\n[A]ₜ = 1/50.0 = 0.0200 M'
    },
    {
      type: 'math',
      q: 'Concentration–time data: t (min) = 0, 10.0, 20.0, 30.0; [A] (M) = 0.800, 0.400, 0.200, 0.100. Determine the order graphically and calculate k (in min⁻¹ if first order).',
      source: 'New',
      correct: 0.0693,
      unit: 'min⁻¹',
      tolerance: 0.03,
      hint: 'Compute ln[A] and 1/[A]: which one changes by the same amount every 10.0 min?',
      difficulty: 'M',
      explanation: '[A]: drops 0.400, 0.200, 0.100 → not linear (not zero order)\nln[A]: −0.223, −0.916, −1.609, −2.303 → drops exactly 0.693 every 10.0 min → LINEAR → first order\n1/[A]: 1.25, 2.50, 5.00, 10.0 → not linear\nk = −slope = 0.693/10.0 min = 0.0693 min⁻¹\n(Also: [A] halves every 10.0 min — a constant half-life is the fingerprint of first order; k = 0.693/t½.)'
    },
    {
      type: 'math',
      q: 'A first-order reaction has a half-life of 4.00 h. How long does it take for 90.0% of the reactant to be consumed (i.e., 10.0% remains)?',
      source: 'New',
      correct: 13.3,
      unit: 'h',
      tolerance: 0.02,
      hint: 'Two steps: k = 0.693/t½, then ln([A]ₜ/[A]₀) = −kt with [A]ₜ/[A]₀ = 0.100.',
      difficulty: 'M',
      explanation: 'Step 1: k = 0.693/4.00 h = 0.1733 h⁻¹\nStep 2: ln(0.100) = −(0.1733 h⁻¹)t → −2.303 = −0.1733t\nt = 13.3 h\n(Check: 3 half-lives = 12 h leaves 12.5%; 10% needs a bit longer ✓. Trap: “90% consumed” means 10% REMAINS — don’t plug in 0.900.)'
    },
    {
      type: 'math',
      q: 'A radioactive isotope (first order) has t½ = 8.00 days. Starting with 64.0 mg, how many mg remain after 32.0 days?',
      source: 'New',
      correct: 4,
      unit: 'mg',
      tolerance: 0.02,
      hint: 'How many half-lives is 32.0 days?',
      difficulty: 'E',
      explanation: 'n = 32.0 / 8.00 = 4 half-lives\n64.0 → 32.0 → 16.0 → 8.00 → 4.00 mg\n= 64.0 × (½)⁴ = 4.00 mg'
    },
    {
      type: 'math',
      q: 'A second-order reaction has k = 0.800 M⁻¹ s⁻¹ and [A]₀ = 0.0250 M. What is its first half-life?',
      source: 'New',
      correct: 50,
      unit: 's',
      tolerance: 0.02,
      hint: 'Second order: t½ = 1/(k[A]₀).',
      difficulty: 'E',
      explanation: 't½ = 1/(k[A]₀) = 1/(0.800 M⁻¹s⁻¹ × 0.0250 M) = 1/(0.0200 s⁻¹) = 50.0 s\nThe next half-life (starting from 0.0125 M) would be 100. s — second-order half-lives double.'
    },
    {
      type: 'mcq',
      q: 'For a reaction with a single reactant, the first half-life is 40 s and the second half-life (from [A]₀/2 to [A]₀/4) is 80 s. What is the order of the reaction?',
      source: 'New',
      choices: ['Zero order', 'First order', 'Second order', 'Cannot be determined'],
      correct: 2,
      difficulty: 'M',
      explanation: 'Second order: t½ = 1/(k[A]₀). Halving the starting concentration doubles the next half-life — 40 s then 80 s. First order would give equal half-lives (40 s, 40 s); zero order would give shrinking half-lives (40 s, 20 s), since t½ = [A]₀/2k.'
    },
    {
      type: 'math',
      q: 'A rate constant is 2.0 × 10⁻³ s⁻¹ at 300. K and 8.0 × 10⁻³ s⁻¹ at 320. K. Calculate Eₐ in kJ/mol.',
      source: 'New',
      correct: 55.3,
      unit: 'kJ/mol',
      tolerance: 0.03,
      hint: 'Eₐ = R·ln(k₂/k₁)/(1/T₁ − 1/T₂), R = 8.314 J/(mol·K); divide by 1000 at the end.',
      difficulty: 'M',
      explanation: 'ln(k₂/k₁) = ln(8.0 × 10⁻³ / 2.0 × 10⁻³) = ln 4.0 = 1.386\n1/T₁ − 1/T₂ = 1/300. − 1/320. = 0.0033333 − 0.0031250 = 2.083 × 10⁻⁴ K⁻¹\nEₐ = 8.314 × 1.386 / 2.083 × 10⁻⁴ = 5.53 × 10⁴ J/mol\nEₐ = 55.3 kJ/mol'
    },
    {
      type: 'math',
      q: 'A plot of ln k versus 1/T is a straight line with a slope of −6.50 × 10³ K. What is the activation energy in kJ/mol?',
      source: 'New',
      correct: 54.0,
      unit: 'kJ/mol',
      tolerance: 0.02,
      hint: 'slope = −Eₐ/R.',
      difficulty: 'E',
      explanation: 'Eₐ = −slope × R = −(−6.50 × 10³ K)(8.314 J/(mol·K))\n= 5.40 × 10⁴ J/mol\n= 54.0 kJ/mol'
    },
    {
      type: 'math',
      q: 'A reaction has Eₐ(forward) = 85 kJ/mol and ΔH = +40 kJ/mol. What is the activation energy of the reverse reaction?',
      source: 'New',
      correct: 45,
      unit: 'kJ/mol',
      tolerance: 0.02,
      hint: 'Eₐ(reverse) = Eₐ(forward) − ΔH. Sketch it: products sit 40 above the reactants.',
      difficulty: 'M',
      explanation: 'Endothermic: the products are already 40 kJ/mol up the hill.\nEₐ(reverse) = peak − products = 85 − 40 = 45 kJ/mol\n(Formula: Eₐ(rev) = Eₐ(fwd) − ΔH = 85 − (+40) = 45 kJ/mol.)'
    },
    {
      type: 'tf',
      q: 'Raising the temperature speeds up a reaction mainly because it lowers the activation energy.',
      source: 'New',
      correct: 1,
      difficulty: 'E',
      explanation: 'False. Eₐ is fixed for a given pathway. Higher T increases the collision frequency and, much more importantly, the FRACTION of collisions with energy ≥ Eₐ (slide 65). Only a catalyst lowers Eₐ (by changing the pathway).'
    },
    {
      type: 'mcq',
      q: 'A catalyst is added to a reaction mixture that is already at equilibrium. What happens?',
      source: 'New',
      choices: [
        'The equilibrium shifts toward products because the forward rate increases',
        'The equilibrium amounts do not change: forward and reverse rates increase by the same factor, so K and the composition stay the same',
        'K increases because Eₐ decreases',
        'ΔH becomes more negative, so more product forms'
      ],
      correct: 1,
      difficulty: 'M',
      explanation: 'A catalyst lowers the forward and reverse barriers by the same amount, so both rates rise by the same factor; K (a thermodynamic quantity) and the equilibrium position are unchanged — “catalysts do not shift the position of the equilibrium” (Ch 15 study guide). It only helps a system that is NOT yet at equilibrium get there faster. ΔH is unchanged because reactant and product energies are untouched.'
    },
    {
      type: 'mcq',
      q: 'Proposed mechanism for the decomposition of hydrogen peroxide in the presence of iodide:\nStep 1 (slow): H₂O₂ + I⁻ → H₂O + IO⁻\nStep 2 (fast): H₂O₂ + IO⁻ → H₂O + O₂ + I⁻\nWhich statement is correct?',
      source: 'New',
      choices: [
        'I⁻ is a catalyst, IO⁻ is an intermediate, and Rate = k[H₂O₂][I⁻]',
        'IO⁻ is a catalyst, I⁻ is an intermediate, and Rate = k[H₂O₂]²',
        'I⁻ is an intermediate and Rate = k[H₂O₂][IO⁻]',
        'Both I⁻ and IO⁻ are catalysts, and Rate = k[H₂O₂]²'
      ],
      correct: 0,
      difficulty: 'M',
      explanation: 'Overall: 2 H₂O₂ → 2 H₂O + O₂.\nI⁻: used in step 1, regenerated in step 2 → catalyst (homogeneous — everything is in solution).\nIO⁻: made in step 1, used in step 2 → intermediate.\nRate law from the SLOW step: Rate = k[H₂O₂][I⁻] — the catalyst can appear in the rate law; an intermediate cannot (C). B and D use the overall equation and swap the roles.'
    },
    {
      type: 'mcq',
      q: 'Mechanism for 2 NO(g) + Br₂(g) → 2 NOBr(g):\nStep 1 (fast, reversible): NO + Br₂ ⇌ NOBr₂\nStep 2 (slow): NOBr₂ + NO → 2 NOBr\nWhat rate law does this mechanism predict?',
      source: 'New',
      choices: ['Rate = k[NO][Br₂]', 'Rate = k[NOBr₂][NO]', 'Rate = k[NO]²[Br₂]', 'Rate = k[NOBr]²'],
      correct: 2,
      difficulty: 'H',
      explanation: 'Slow step: Rate = k₂[NOBr₂][NO]. But NOBr₂ is an intermediate, which can’t stay in a final rate law (B).\nFrom the fast equilibrium: K = [NOBr₂]/([NO][Br₂]) → [NOBr₂] = K[NO][Br₂]\nRate = k₂K[NO][Br₂][NO] = k[NO]²[Br₂]  (k = k₂K)\nA is the rate law of step 1, which is not rate-determining; D uses a product.'
    },
    {
      type: 'short',
      q: 'Many reactions roughly double in rate for a 10 °C rise in temperature. Use collision theory and the Arrhenius equation to explain why temperature has such a large effect on rate.',
      source: 'New',
      difficulty: 'M',
      answer:
        'Temperature measures the average kinetic energy of the molecules, but molecules have a distribution of energies. Only collisions with energy at least equal to the activation energy (and the right orientation) react. Raising T makes molecules move faster, so (1) they collide more often, and (2) the energy distribution shifts so that a much larger fraction of collisions has E ≥ Eₐ. The second effect dominates. In the Arrhenius equation k = Ae^(−Eₐ/RT), the factor e^(−Eₐ/RT) is that fraction; because T is in the exponent, a small increase in T makes −Eₐ/RT less negative and increases k exponentially. For Eₐ ≈ 50 kJ/mol near room temperature, +10 K roughly doubles k (lecture example: Eₐ = 50.2 kJ/mol, k doubles going from 298 K to about 308 K). Eₐ itself does not change.',
      keyPoints: [
        'Distribution of molecular energies; only collisions with E ≥ Eₐ and correct orientation react',
        'Higher T → more frequent collisions AND a larger fraction with E ≥ Eₐ (the larger effect)',
        'k = Ae^(−Eₐ/RT): T in the exponent → k rises exponentially',
        'Eₐ unchanged by temperature'
      ],
      explanation: 'Mirror of Exam 1 Q27 (frequency AND energy) plus slides 65 and 76–77.'
    },
    {
      type: 'essay',
      q: 'ESSAY: Using collision theory and a reaction-energy diagram, explain how each of the following affects the rate of a reaction: reactant concentration, temperature, surface area (physical state), and a catalyst. For each, state whether it changes the rate constant k and whether it changes the activation energy. Describe what the energy diagram looks like for a catalyzed vs. uncatalyzed exothermic reaction.',
      source: 'New',
      difficulty: 'H',
      answer:
        'Collision theory says reactant particles react only if they collide, with energy at least equal to the activation energy Eₐ, and with the correct orientation; anything that increases the number of such effective collisions per second increases the rate.\nConcentration: more particles per volume means more collisions per second, so the rate increases (unless the reaction is zero order in that reactant). The rate law Rate = k[A]ˣ[B]ʸ shows this through the concentration terms; k and Eₐ do not change.\nTemperature: faster-moving particles collide more often and, more importantly, a much larger fraction of collisions has energy ≥ Eₐ. k increases (Arrhenius, k = Ae^(−Eₐ/RT)); Eₐ does not change.\nSurface area / physical state: only particles at a surface can react in a heterogeneous reaction, so grinding a solid (or using gases/solutions) exposes more particles and increases collisions — e.g., powder burns explosively. Eₐ is unchanged.\nCatalyst: provides an alternative mechanism with a lower Eₐ, so a larger fraction of collisions is effective; k increases. It is not consumed and it speeds up the forward and reverse reactions equally, so it does not change ΔH or K.\nEnergy diagram: potential energy vs reaction progress. For an exothermic reaction the products lie below the reactants (ΔH < 0). The uncatalyzed curve rises to a high peak (the transition state/activated complex); Eₐ is the gap from the reactants to that peak. The catalyzed curve starts and ends at the same levels (same ΔH) but has a lower peak (smaller Eₐ), often with more than one smaller hump because the mechanism has more steps.',
      keyPoints: [
        'Collision theory: collide + energy ≥ Eₐ + correct orientation',
        'Concentration: more collisions; k and Eₐ unchanged',
        'Temperature: more frequent and more energetic collisions; k increases; Eₐ unchanged',
        'Surface area: more exposed particles → more collisions',
        'Catalyst: new pathway, lower Eₐ, larger k; not consumed; ΔH and K unchanged',
        'Diagram: exothermic products lower; catalyzed path has the lower peak with the same end points'
      ],
      explanation: 'Pulls together the factors, collision-theory and catalyst blocks — the style of essay the final describes (“comprehension and application of key concepts”).'
    },
    {
      type: 'essay',
      q: 'ESSAY: Explain what a reaction mechanism is. Define elementary step, molecularity, rate-determining step, intermediate and catalyst, and explain the two tests a proposed mechanism must pass. Illustrate with 2 NO₂(g) + F₂(g) → 2 FNO₂(g), whose experimental rate law is Rate = k[NO₂][F₂], and explain why the rate law cannot be predicted from the overall equation.',
      source: 'New',
      difficulty: 'H',
      answer:
        'A reaction mechanism is the sequence of elementary steps by which reactants become products. An elementary step is a single molecular event (one collision or one molecule falling apart); because it describes the actual collision, its rate law can be written directly from its coefficients. Molecularity is the number of particles that take part in an elementary step: unimolecular (1), bimolecular (2) or termolecular (3, rare because three particles seldom collide at once). An intermediate is a species produced in one step and consumed in a later step, so it does not appear in the overall equation. A catalyst is consumed in an early step and regenerated in a later one; it is also absent from the overall equation but speeds up the reaction by providing a lower-Eₐ pathway. The rate-determining step is the slowest step; the overall reaction cannot go faster than it, so its rate law is the overall rate law.\nA mechanism is acceptable only if (1) its steps add up to the overall balanced equation and (2) its predicted rate law agrees with the experimental one. Even then it is not proven — another mechanism might also fit.\nExample: Step 1 (slow) NO₂ + F₂ → FNO₂ + F; Step 2 (fast) NO₂ + F → FNO₂. Adding them and cancelling F gives 2 NO₂ + F₂ → 2 FNO₂ (test 1 passed). F is the intermediate. Both steps are bimolecular. The slow step predicts Rate = k[NO₂][F₂], matching experiment (test 2 passed). If the rate law were written from the overall equation it would be k[NO₂]²[F₂] (third order), which is wrong: the overall equation is just the sum of the steps and says nothing about which collision is slow, so orders must be found experimentally.',
      keyPoints: [
        'Mechanism = series of elementary steps summing to the overall reaction',
        'Elementary step: rate law from its coefficients; molecularity uni/bi/ter',
        'Intermediate (made then used) vs catalyst (used then regenerated)',
        'Rate-determining step = slowest step; sets the rate law',
        'Two tests: steps sum to the overall equation; predicted rate law = experimental',
        'NO₂/F₂ example: F intermediate, slow step gives k[NO₂][F₂]; overall equation would wrongly predict third order'
      ],
      explanation: 'Covers every mechanism item in the study guide (RDS, rate law, overall reaction, intermediates, catalysts, molecularity) with the lecture example from slides 97–100.'
    },
    {
      type: 'essay',
      q: 'ESSAY: Compare zero-, first- and second-order reactions. For each, give the rate law, the integrated rate law, the plot that gives a straight line (with its slope), the units of k and the half-life expression. Then describe how you would use a table of concentration vs time data to decide the order and find k, and explain what is special about the half-life of a first-order reaction.',
      source: 'New',
      difficulty: 'H',
      answer:
        'Zero order: Rate = k; [A]ₜ = −kt + [A]₀; [A] vs t is linear with slope −k; k in M s⁻¹; t½ = [A]₀/2k.\nFirst order: Rate = k[A]; ln([A]ₜ/[A]₀) = −kt (ln[A]ₜ = −kt + ln[A]₀); ln[A] vs t is linear with slope −k; k in s⁻¹; t½ = 0.693/k.\nSecond order: Rate = k[A]²; 1/[A]ₜ = kt + 1/[A]₀; 1/[A] vs t is linear with slope +k; k in M⁻¹ s⁻¹; t½ = 1/(k[A]₀).\nTo find the order from concentration–time data, calculate ln[A] and 1/[A] for every point and plot [A], ln[A] and 1/[A] against time (or check which quantity changes by equal amounts over equal time intervals). Only one plot will be a straight line, and that identifies the order (0, 1 or 2). k is obtained from the slope: k = −slope for zero and first order, k = +slope for second order, with units set by the order. The integrated law can then give the concentration at any time or the time to reach any concentration.\nThe first-order half-life, 0.693/k, does not contain [A]₀, so it is constant: every half-life is the same length, and after n half-lives (½)ⁿ of the reactant remains (as in radioactive decay). In contrast, zero-order half-lives get shorter as the reaction proceeds and second-order half-lives get longer (each one doubles).',
      keyPoints: [
        'Correct rate law and integrated law for each order',
        'Linear plots: [A], ln[A], 1/[A] vs t; slopes −k, −k, +k',
        'Units of k: M s⁻¹, s⁻¹, M⁻¹ s⁻¹',
        'Half-lives: [A]₀/2k, 0.693/k, 1/(k[A]₀)',
        'Graphical method: whichever plot is straight gives the order; k from slope',
        'First-order t½ independent of [A]₀ → constant half-lives'
      ],
      explanation: 'This is the integrated-rate-law and half-life section of the study guide in essay form; the master equation sheet gives the integrated laws and half-lives in exactly these forms.'
    }
  ]
};
