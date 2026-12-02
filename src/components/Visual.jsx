import React from 'react';

export function Card({ title, children, className = '' }) {
  return (
    <div className={`bg-white border border-slate-200 rounded-lg shadow-sm ${className}`}>
      {title && <div className="px-4 py-2 border-b border-slate-100 text-sm font-semibold text-slate-700">{title}</div>}
      <div className="p-4">{children}</div>
    </div>
  );
}

export function Pill({ children, color = 'slate' }) {
  const map = {
    slate: 'bg-slate-100 text-slate-700',
    blue: 'bg-blue-100 text-blue-700',
    green: 'bg-green-100 text-green-700',
    amber: 'bg-amber-100 text-amber-700',
    red: 'bg-red-100 text-red-700',
    violet: 'bg-violet-100 text-violet-700',
    sky: 'bg-sky-100 text-sky-700'
  };
  return <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${map[color] || map.slate}`}>{children}</span>;
}

export function Callout({ kind = 'info', title, children }) {
  const map = {
    info: 'bg-sky-50 border-sky-300 text-sky-900',
    warn: 'bg-amber-50 border-amber-300 text-amber-900',
    danger: 'bg-red-50 border-red-300 text-red-900',
    tip: 'bg-emerald-50 border-emerald-300 text-emerald-900'
  };
  return (
    <div className={`border-l-4 p-3 rounded-r ${map[kind]}`}>
      {title && <div className="font-semibold mb-1">{title}</div>}
      <div className="text-sm">{children}</div>
    </div>
  );
}

// Memory hook. Deliberately crude: the dumber and filthier the image,
// the better it sticks (Aidan asked for NSFW; no age limit).
export function Mnemonic({ title = 'Mnemonic', children, means }) {
  return (
    <div className="border-l-4 p-3 rounded-r bg-fuchsia-50 border-fuchsia-400 text-fuchsia-950">
      <div className="font-semibold mb-1">🔞 {title}</div>
      <div className="text-sm">{children}</div>
      {means && <div className="text-xs mt-2 text-fuchsia-800"><span className="font-semibold">What it locks in: </span>{means}</div>}
    </div>
  );
}

export function Table({ headers, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm border border-slate-200 rounded">
        <thead className="bg-slate-100">
          <tr>{headers.map((h, i) => <th key={i} className="px-3 py-2 text-left font-semibold text-slate-700 border-b border-slate-200">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 ? 'bg-slate-50' : 'bg-white'}>
              {r.map((c, j) => <td key={j} className="px-3 py-2 border-b border-slate-100 align-top">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DifficultyChip({ level }) {
  const map = {
    E: 'bg-green-100 text-green-700',
    M: 'bg-yellow-100 text-yellow-800',
    H: 'bg-red-100 text-red-700'
  };
  const label = { E: 'Easy', M: 'Medium', H: 'Hard' }[level] || '';
  if (!level) return null;
  return <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-bold ${map[level]}`} title={label}>{level}</span>;
}

export function AnchorImage({ src, alt, caption }) {
  const url = `${import.meta.env.BASE_URL}images/${src}`;
  return (
    <figure className="my-3">
      <img src={url} alt={alt} className="rounded-lg border border-slate-200 shadow-sm max-w-full h-auto" loading="lazy" />
      {caption && <figcaption className="text-xs text-slate-500 mt-1 italic">{caption}</figcaption>}
    </figure>
  );
}

// ---------- Chemistry-specific helpers ----------

// Centered equation / formula display. Use Unicode sub/superscripts in children
// (H₂O, S₂O₃²⁻, Fe³⁺) or <sub>/<sup>. `label` shows a right-aligned tag like [1].
export function Eq({ children, label, note }) {
  return (
    <div className="my-3 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
      <div className="flex items-center justify-center gap-4 flex-wrap">
        <div className="font-mono text-[15px] text-slate-900 text-center">{children}</div>
        {label && <span className="text-xs text-slate-400">{label}</span>}
      </div>
      {note && <div className="text-xs text-slate-500 text-center mt-1">{note}</div>}
    </div>
  );
}

// Worked example: title + ordered steps (strings or JSX) + boxed answer
export function Worked({ title = 'Worked example', given, steps = [], answer }) {
  return (
    <div className="my-3 border border-indigo-200 rounded-lg overflow-hidden">
      <div className="bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-900">🧮 {title}</div>
      <div className="px-4 py-3 text-sm space-y-2">
        {given && <div className="text-slate-700"><span className="font-semibold">Given:</span> {given}</div>}
        <ol className="list-decimal ml-5 space-y-1.5 text-slate-800">
          {steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
        {answer && (
          <div className="mt-2 inline-block bg-emerald-50 border border-emerald-300 text-emerald-900 font-semibold rounded px-3 py-1.5">
            {answer}
          </div>
        )}
      </div>
    </div>
  );
}

// Wrapper for an inline SVG diagram with a caption
export function Figure({ children, caption, className = '' }) {
  return (
    <figure className={`my-4 bg-white border border-slate-200 rounded-lg p-3 ${className}`}>
      <div className="flex justify-center overflow-x-auto">{children}</div>
      {caption && <figcaption className="text-xs text-slate-500 mt-2 text-center italic">{caption}</figcaption>}
    </figure>
  );
}

// Two-column "observation → explanation" list, handy for qualitative labs
export function ObsTable({ rows }) {
  return (
    <div className="overflow-x-auto my-3">
      <table className="min-w-full text-sm border border-slate-200">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-3 py-2 text-left font-semibold text-slate-700 border-b">Step / what you add</th>
            <th className="px-3 py-2 text-left font-semibold text-slate-700 border-b">What you see</th>
            <th className="px-3 py-2 text-left font-semibold text-slate-700 border-b">Why (shift / chemistry)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 ? 'bg-slate-50' : 'bg-white'}>
              {r.map((c, j) => <td key={j} className="px-3 py-2 border-b border-slate-100 align-top">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// "On the exam" callout — how this topic shows up on quizzes / exams / the final
export function ExamTip({ children }) {
  return (
    <div className="border-l-4 p-3 rounded-r bg-violet-50 border-violet-400 text-violet-950">
      <div className="font-semibold mb-1">🎯 How this shows up on the exam / final</div>
      <div className="text-sm">{children}</div>
    </div>
  );
}
