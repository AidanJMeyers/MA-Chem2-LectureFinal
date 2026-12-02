import React from 'react';
import { Card, Table, Callout } from './Visual.jsx';

// One row per chapter: what it is, the equations that matter, and what the
// past exams / quizzes actually asked.
const AT_A_GLANCE = [
  ['Ch 14', 'Kinetics', 'Rate = k[A]ˣ[B]ʸ · integrated rate laws · t½ · Arrhenius', 'Rate of disappearance from stoichiometry; orders & k from initial-rate tables; [A]ₜ / t / t½; Eₐ from two temperatures; mechanisms & catalysts', 'Exam 1'],
  ['Ch 15', 'Chemical equilibrium', 'Kc, Kp = Kc(RT)^Δn · Q vs K · ICE tables', 'Write K (no solids/liquids); manipulate K (reverse, ×n, add); Q → direction; ICE for x; Le Chatelier shifts', 'Exam 2, Quiz 2'],
  ['Ch 16', 'Acids & bases', 'Kw = [H₃O⁺][OH⁻] · pH/pOH · Ka·Kb = Kw', 'Conjugate pairs; strong vs weak; pH of strong/weak acids & bases; salt pH; Lewis acids/bases; acid strength vs structure', 'Exam 2'],
  ['Ch 17', 'Aqueous equilibria', 'pH = pKa + log([A⁻]/[HA]) · Ksp', 'Common-ion effect; buffer pH & capacity; titration curves (equivalence & half-equivalence); Ksp ↔ molar solubility; Q vs Ksp precipitation', 'Exam 3, Quiz 3'],
  ['Ch 18', 'Entropy & free energy', 'ΔG = ΔH − TΔS · ΔG° = −RT ln K · ΔG = ΔG° + RT ln Q', 'Sign of ΔS; ΔS° and ΔG° from tables; spontaneity at a temperature; the 4 sign combinations; laws of thermodynamics', 'Exam 1'],
  ['Ch 19', 'Electrochemistry', 'E°cell = E°cathode − E°anode · ΔG° = −nFE° · Nernst', 'Oxidation numbers; balancing redox; anode/cathode & cell notation; E°cell & spontaneity; E°–ΔG°–K; Nernst; electrolysis', 'Exam 3'],
  ['Ch 25', 'Nuclear chemistry', 'Balance A and Z · first-order decay · E = mc²', 'Decay types (α, β, positron, EC, γ); predicting decay from n/p; binding energy; half-life & dating; fission vs fusion', '— (new material)']
];

// The CHM 1046 MASTER Equation Sheet, in the instructor's forms and order.
const SHEET = [
  ['Ch 18', 'Entropy', 'ΔS = q_rev / T ;  ΔS°(univ) = ΔS°(sys) + ΔS°(surr) ;  ΔS°(surr) = −ΔH°(sys) / T'],
  ['Ch 18', 'Free energy', 'ΔG = ΔH − TΔS ;  ΔG = ΔG° + RT ln Q ;  ΔG° = −RT ln K'],
  ['Ch 18', 'From tables', 'ΔS° = ΣnS°(prod) − ΣnS°(react) ;  ΔG° = ΣnΔfG°(prod) − ΣnΔfG°(react) ;  ΔH°rxn = ΣnΔfH°(prod) − ΣnΔfH°(react)'],
  ['Ch 14', 'Rates & rate law', 'Avg rate = Δ[conc]/Δt ;  Rate = k[A]ˣ[B]ʸ'],
  ['Ch 14', 'Zero order', '[A]ₜ = −kt + [A]₀ ;  t½ = [A]₀ / 2k'],
  ['Ch 14', 'First order', 'ln([A]ₜ/[A]₀) = −kt ;  t½ = 0.693 / k'],
  ['Ch 14', 'Second order', '1/[A]ₜ = kt + 1/[A]₀ ;  t½ = 1 / (k[A]₀)'],
  ['Ch 14', 'Arrhenius', 'k = A·e^(−Eₐ/RT) ;  ln(k₂/k₁) = (Eₐ/R)(1/T₁ − 1/T₂) ;  R = 8.314 J/K·mol'],
  ['Ch 14/15', 'Quadratic formula', 'x = [−b ± √(b² − 4ac)] / 2a'],
  ['Ch 15', 'Equilibrium constants', 'Kc = [products]/[reactants], each raised to its coefficient ;  Kp = Kc(RT)^Δn'],
  ['Ch 16', 'Water & pH', 'Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ ;  pH = −log[H₃O⁺] ;  pOH = −log[OH⁻] ;  pKw = pH + pOH = 14'],
  ['Ch 16', 'Acid/base constants', 'pKa = −log Ka ;  pKb = −log Kb ;  Kw = Ka·Kb'],
  ['Ch 17', 'Henderson–Hasselbalch', 'pH = pKa + log([A⁻ base] / [HA acid])  (listed under "Chapter 18" on the sheet)'],
  ['Ch 19', 'Cell potential', 'E°cell = E°cathode − E°anode'],
  ['Ch 19', 'Nernst (25 °C)', 'E = E° − (0.0257/n) ln Q  =  E° − (0.0592/n) log Q'],
  ['Ch 19', 'E° ↔ K', 'E° = (0.0257/n) ln K = (0.0592/n) log K ;  log K = nE° / 0.0592'],
  ['Ch 19', 'E° ↔ ΔG°', 'ΔG° = −nFE° ;  ΔG° = −RT ln K ;  1 F = 96,500 C/mol e⁻']
];

const PAST = [
  ['Exam 1', 'Ch 18 + Ch 14', 'Multiple choice + worked calculations; 100 points', 'Ch 18 and Ch 14 practice sets'],
  ['Quiz 2', 'Ch 15', 'Hand-worked equilibrium problems', 'Ch 15 practice set'],
  ['Exam 2', 'Ch 15 + Ch 16', '39 questions (100 pts) + 2 extra credit · MC + short written answers', 'Ch 15 and Ch 16 practice sets'],
  ['Quiz 3', 'Ch 17', 'Buffers, titrations, Ksp', 'Ch 17 practice set'],
  ['Exam 3', 'Ch 17 + Ch 19', '30 multiple choice (100 pts) + 2 extra credit · many are calculations', 'Ch 17 and Ch 19 practice sets']
];

export default function OverviewView({ chapters, progress, onNavigate, exams = [] }) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <div className="bg-gradient-to-r from-indigo-700 via-sky-700 to-emerald-700 text-white rounded-xl p-6 shadow-lg">
        <div className="text-xs uppercase tracking-wider font-bold text-sky-100">CHM 1046 · General Chemistry II · Lecture</div>
        <h1 className="text-3xl font-bold mt-1">Lecture Final Study Dashboard</h1>
        <p className="text-sky-50 mt-2 max-w-3xl">
          Chapters 14–19 and 25 of Kotz (9th ed.), taught from the ground up. Each chapter starts with the lecture slides, then
          explains every idea in plain English with worked problems, then drills you on every question from the past exams,
          quizzes, question banks and concept reviews (the instructor reuses them), with full explanations. Filthy
          mnemonics included, because they work.
        </p>
      </div>

      <Card title="What the final looks like">
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-slate-50 rounded p-3 border border-slate-200">
            <div className="text-xs uppercase font-bold text-slate-500">Scope</div>
            <div className="font-semibold text-slate-900 mt-1">Cumulative</div>
            <div className="text-slate-600">Kinetics, Equilibrium, Acids &amp; Bases, Aqueous Equilibria, Entropy &amp; Free Energy, Electrochemistry, Nuclear</div>
          </div>
          <div className="bg-slate-50 rounded p-3 border border-slate-200">
            <div className="text-xs uppercase font-bold text-slate-500">Format</div>
            <div className="font-semibold text-slate-900 mt-1">Multiple choice + short answer + essay</div>
            <div className="text-slate-600">“Designed to assess comprehension and application of key concepts”</div>
          </div>
          <div className="bg-slate-50 rounded p-3 border border-slate-200">
            <div className="text-xs uppercase font-bold text-slate-500">Reuse</div>
            <div className="font-semibold text-slate-900 mt-1">Old questions come back</div>
            <div className="text-slate-600">Questions tagged <span className="font-semibold text-rose-700">♻️ Exam / Quiz</span> are from his past tests. Do every one.</div>
          </div>
        </div>
      </Card>

      <Callout kind="warn" title="A plan that works">
        <ol className="list-decimal ml-5 space-y-1 mt-1">
          <li><strong>First:</strong> skim the equation sheet below and the at-a-glance table, so you know which tool belongs to which chapter.</li>
          <li><strong>Per chapter:</strong> read the <em>Key Review</em> tab (vocab, equations, recipes, mnemonics), then work its <em>Practice Questions</em>, starting with the ♻️ ones from past exams and quizzes. Open the Study Guide blocks only for what you miss, and rate your confidence there.</li>
          <li><strong>Then:</strong> take <em>Practice Final A</em> (built from the old exams, quizzes and reviews) in one sitting with the timer on. Write the essays in full sentences.</li>
          <li><strong>Last:</strong> take <em>Practice Final B</em> (all-new questions) to make sure you can do problems you haven’t seen, then go over every note in <em>Review Later</em>.</li>
        </ol>
      </Callout>

      <Card title="Your progress by chapter">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {chapters.map((ch) => {
            const p = progress[`ch${ch.id}`] || { reviewed: 0, total: ch.blocks.length, answered: 0, correct: 0, qTotal: ch.questions.length };
            const pct = p.total ? Math.round((p.reviewed / p.total) * 100) : 0;
            return (
              <button
                key={ch.id}
                onClick={() => onNavigate(`ch${ch.id}`)}
                className="text-left border border-slate-200 rounded-lg p-3 hover:border-sky-400 hover:bg-sky-50 transition"
              >
                <div className="text-[11px] font-bold text-sky-700 uppercase">{ch.label}</div>
                <div className="font-semibold text-slate-900 text-sm leading-tight">{ch.title}</div>
                <div className="w-full h-1.5 bg-slate-100 rounded mt-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-sky-500 to-emerald-500" style={{ width: `${pct}%` }} />
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  {p.reviewed}/{p.total} blocks · {p.answered}/{p.qTotal} questions · {p.correct} correct
                </div>
              </button>
            );
          })}
          {exams.map((e) => {
            const p = progress[e.key] || { reviewed: 0, total: e.exam.length };
            const pct = p.total ? Math.round((p.reviewed / p.total) * 100) : 0;
            return (
              <button
                key={e.key}
                onClick={() => onNavigate(e.key)}
                className="text-left border border-emerald-200 rounded-lg p-3 hover:border-emerald-400 hover:bg-emerald-50 transition"
              >
                <div className="text-[11px] font-bold text-emerald-700 uppercase">{e.icon} {e.title}</div>
                <div className="font-semibold text-slate-900 text-sm leading-tight">{e.sub}</div>
                <div className="w-full h-1.5 bg-slate-100 rounded mt-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500" style={{ width: `${pct}%` }} />
                </div>
                <div className="text-[11px] text-slate-500 mt-1">{p.reviewed}/{p.total} answered</div>
              </button>
            );
          })}
        </div>
      </Card>

      <Card title="Every chapter at a glance">
        <Table headers={['Ch', 'Topic', 'Core equations', 'What they ask', 'Tested on']} rows={AT_A_GLANCE} />
      </Card>

      <Card title="CHM 1046 master equation sheet">
        <Table headers={['Ch', 'Topic', 'Equation (as on the sheet)']} rows={SHEET.map((r) => [r[0], r[1], <span className="font-mono text-[13px]">{r[2]}</span>])} />
        <div className="grid md:grid-cols-2 gap-3 mt-4 text-sm">
          <Callout kind="info" title="Constants">
            R = 8.314 J/K·mol (energy) or 0.08206 L·atm/mol·K (Kp) · Kw = 1.0 × 10⁻¹⁴ at 25 °C · F = 96,500 C/mol e⁻ ·
            0.0592 V = 2.303RT/F at 25 °C · T(K) = °C + 273.15
          </Callout>
          <Callout kind="tip" title="Unit traps that cost points">
            ΔS° is in J/K but ΔH° is in kJ: convert before ΔG = ΔH − TΔS. Use R = 8.314 with energies in J and R = 0.08206 for Kp = Kc(RT)^Δn.
            Temperatures are always in kelvin.
          </Callout>
        </div>
      </Card>

      <Card title="What the past tests covered (and where those questions live here)">
        <Table headers={['Test', 'Chapters', 'Format', 'Practice it in']} rows={PAST} />
      </Card>

      <Card title="How to use this dashboard">
        <ul className="list-disc ml-5 text-sm space-y-1 text-slate-700">
          <li>Each chapter has three tabs: <strong>Study Guide</strong> (teaching blocks that start with the matching lecture slide), <strong>Key Review</strong> (vocab, equations, problem-solving recipes, mnemonics) and <strong>Practice Questions</strong>.</li>
          <li>Question tags show where each one comes from: <span className="font-semibold text-rose-700">♻️ Exam / Quiz</span> (past tests), <span className="font-semibold text-sky-700">question bank / concept review</span> (his handouts), or untagged (new).</li>
          <li>Multiple choice, true/false, fill-in and calculation questions grade automatically. Calculation answers within a few percent count, so rounding won’t cost you.</li>
          <li>For short-answer and essay questions, write your answer, click <em>Reveal model answer</em>, compare with the key points, then mark yourself.</li>
          <li>Tick “I’ve reviewed this” and rate your confidence 1–5 on each block. Use the 📝 note box on anything you want to revisit; notes collect in <em>Review Later</em>.</li>
          <li>Progress saves in this browser. “Reset All Progress” clears it.</li>
        </ul>
      </Card>
    </div>
  );
}
