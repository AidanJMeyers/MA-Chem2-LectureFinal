import React, { useEffect, useState } from 'react';
import { storage } from '../storage';
import CommentBox from './CommentBox.jsx';
import { DifficultyChip } from './Visual.jsx';

/**
 * QuestionItem supports the formats the CHML 1046 syllabus says are tested:
 * - mcq / diagram: 4-option multiple choice (auto-graded)
 * - tf: true/false (auto-graded)
 * - math: numeric calculation, auto-graded with a relative tolerance (default 3%)
 * - fillblank: short typed term, auto-graded against an accepted-answer list
 * - short: free-response short answer — write, reveal the model answer +
 *          key points, then self-grade (lab quizzes are "MCQ + free response")
 * - essay: same as short but longer; mirrors the essay section of the final
 *
 * Every question gets a comment box for "review later" notes.
 */
const TYPE_LABEL = {
  mcq: 'Multiple choice',
  diagram: 'Multiple choice',
  tf: 'True / False',
  math: 'Calculation',
  fillblank: 'Fill in the blank',
  short: 'Short answer',
  essay: 'Essay'
};

function Rich({ children }) {
  if (typeof children === 'string') return <div className="whitespace-pre-line">{children}</div>;
  return <div>{children}</div>;
}

export default function QuestionItem({ storageKey, q, index, onAnswered }) {
  const type = q.type || 'mcq';
  const [selected, setSelected] = useState(null);
  const [freeText, setFreeText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    let cancel = false;
    (async () => {
      const saved = await storage.get(storageKey);
      if (cancel) return;
      if (saved && typeof saved === 'object') {
        setSelected(saved.selected ?? null);
        setFreeText(saved.freeText ?? '');
        setSubmitted(!!saved.submitted);
        setCorrect(saved.correct ?? null);
      } else {
        setSelected(null); setFreeText(''); setSubmitted(false); setCorrect(null);
      }
    })();
    return () => { cancel = true; };
  }, [storageKey]);

  const norm = (s) => String(s ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
  const gradeFill = (answer, key) => {
    if (Array.isArray(key)) return key.some((k) => gradeFill(answer, k));
    const a = norm(answer), k = norm(key);
    return !!a && (a === k || a.includes(k));
  };

  const gradeMath = (answer, key, tolerance = 0.03) => {
    const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };
    const cleaned = String(answer)
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/g, (c) => SUP[c])
      .replace(/,/g, '')
      .replace(/−/g, '-')
      .replace(/\s+/g, '')
      .replace(/(?:×|\*|x|X)10\^?(?=[+-]?\d)/g, 'e');
    const m = cleaned.match(/-?\d*\.?\d+(?:e[+-]?\d+)?/i);
    if (!m) return false;
    const a = parseFloat(m[0]);
    const k = parseFloat(key);
    if (Number.isNaN(a) || Number.isNaN(k)) return false;
    if (k === 0) return Math.abs(a) <= tolerance;
    return Math.abs(a - k) <= Math.abs(k * tolerance);
  };

  const persist = async (patch) => {
    await storage.set(storageKey, { selected, freeText, submitted: true, ...patch });
  };

  const submit = async () => {
    let isCorrect = false;
    if (type === 'mcq' || type === 'diagram' || type === 'tf') {
      if (selected == null) return;
      isCorrect = selected === q.correct;
    } else if (type === 'fillblank') {
      if (!freeText.trim()) return;
      isCorrect = gradeFill(freeText, q.correct);
    } else if (type === 'math') {
      if (!freeText.trim()) return;
      isCorrect = gradeMath(freeText, q.correct, q.tolerance);
    } else if (type === 'short' || type === 'essay') {
      // Reveal model answer; self-grade afterwards
      setSubmitted(true);
      setCorrect(null);
      await persist({ correct: null, selfGraded: false });
      onAnswered?.(null);
      return;
    }
    setSubmitted(true);
    setCorrect(isCorrect);
    await persist({ correct: isCorrect });
    onAnswered?.(isCorrect);
  };

  const selfGrade = async (ok) => {
    setCorrect(ok);
    await persist({ correct: ok, selfGraded: true });
    onAnswered?.(ok);
  };

  const reset = async () => {
    setSelected(null);
    setFreeText('');
    setSubmitted(false);
    setCorrect(null);
    setShowHint(false);
    await storage.remove(storageKey);
    onAnswered?.(null, true);
  };

  const showChoices = type === 'mcq' || type === 'diagram' || type === 'tf';
  const isFree = type === 'short' || type === 'essay';
  const showText = type === 'math' || type === 'fillblank' || isFree;
  const choices = type === 'tf' ? ['True', 'False'] : q.choices;
  const modelAnswer = q.answer ?? (isFree ? q.correct : null);

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm mb-4">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="font-semibold text-slate-800 flex-1">
          <span className="text-slate-500 mr-2">Q{index + 1}.</span>
          <span className="whitespace-pre-line">{q.q}</span>
          {q.source && (
            <div className="mt-1">
              <span className={`inline-block text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded ${
                /exam|quiz/i.test(q.source) ? 'bg-rose-100 text-rose-700' : /review|study guide|bank/i.test(q.source) ? 'bg-sky-100 text-sky-700' : 'bg-slate-100 text-slate-600'
              }`} title="Where this question comes from">
                {/exam|quiz/i.test(q.source) ? '♻️ ' : ''}{q.source}
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline text-[10px] uppercase tracking-wide font-semibold text-slate-400">{TYPE_LABEL[type]}</span>
          {q.difficulty && <DifficultyChip level={q.difficulty} />}
          {submitted && correct !== null && (
            <span className={`text-xs px-2 py-1 rounded font-semibold whitespace-nowrap ${correct ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
              {correct ? 'Correct ✓' : (isFree ? 'Needs work' : 'Incorrect ✗')}
            </span>
          )}
        </div>
      </div>
      {q.visual && <div className="my-3 overflow-x-auto">{q.visual}</div>}

      {showChoices && (
        <div className="space-y-2">
          {choices.map((choice, i) => {
            const isSelected = selected === i;
            const isCorrectAnswer = submitted && i === q.correct;
            const isWrongSelected = submitted && isSelected && i !== q.correct;
            return (
              <label
                key={i}
                className={`flex items-start gap-3 p-2.5 rounded border transition ${
                  isCorrectAnswer ? 'border-emerald-400 bg-emerald-50' :
                  isWrongSelected ? 'border-red-400 bg-red-50' :
                  isSelected ? 'border-sky-400 bg-sky-50' :
                  'border-slate-200 hover:bg-slate-50'
                } ${submitted ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <input
                  type="radio"
                  name={storageKey}
                  disabled={submitted}
                  checked={isSelected}
                  onChange={() => setSelected(i)}
                  className="mt-1 accent-sky-600"
                />
                <div className="text-sm text-slate-800 flex-1">
                  <span className="font-semibold mr-2">{String.fromCharCode(65 + i)}.</span>
                  {choice}
                </div>
              </label>
            );
          })}
        </div>
      )}

      {showText && (
        <div>
          {type === 'math' && q.unit && (
            <div className="text-xs text-slate-500 mb-1">Answer in <span className="font-semibold">{q.unit}</span>. Within ±{Math.round((q.tolerance ?? 0.03) * 100)}% counts as correct.</div>
          )}
          {isFree && !submitted && (
            <div className="text-xs text-slate-500 mb-1">
              {type === 'essay' ? 'Write a full paragraph answer (complete sentences, equations where they help), then reveal the model answer and grade yourself.' : 'Write your answer in complete sentences, then reveal the model answer and grade yourself.'}
            </div>
          )}
          <textarea
            value={freeText}
            onChange={(e) => setFreeText(e.target.value)}
            disabled={submitted}
            placeholder={type === 'math' ? 'Numeric answer (e.g., 0.0182 or 1.8e-5)' : type === 'fillblank' ? 'Your answer…' : 'Your answer…'}
            rows={type === 'math' || type === 'fillblank' ? 1 : type === 'essay' ? 7 : 4}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-sky-500 disabled:bg-slate-50"
          />
          {submitted && (type === 'math' || type === 'fillblank') && (
            <div className="mt-2 text-sm text-slate-700">
              <span className="font-semibold">Answer key:</span>{' '}
              {type === 'math' ? `${q.correct}${q.unit ? ' ' + q.unit : ''}` : (Array.isArray(q.correct) ? q.correct.join(' / ') : q.correct)}
            </div>
          )}
        </div>
      )}

      <div className="mt-3 flex items-center gap-3 flex-wrap">
        {!submitted ? (
          <>
            <button
              onClick={submit}
              disabled={showChoices ? selected == null : (isFree ? false : !freeText.trim())}
              className="px-4 py-2 text-sm font-semibold bg-sky-600 text-white rounded hover:bg-sky-700 disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              {isFree ? 'Reveal model answer' : 'Submit'}
            </button>
            {q.hint && (
              <button onClick={() => setShowHint(!showHint)} className="text-xs font-semibold text-sky-700 hover:underline">
                {showHint ? 'Hide hint' : 'Show hint'}
              </button>
            )}
          </>
        ) : (
          <button
            onClick={reset}
            className="px-4 py-2 text-sm font-semibold bg-slate-200 text-slate-700 rounded hover:bg-slate-300"
          >
            Try Again
          </button>
        )}
      </div>
      {showHint && !submitted && q.hint && (
        <div className="mt-2 text-sm bg-sky-50 border-l-4 border-sky-300 text-sky-900 p-2 rounded-r whitespace-pre-line">{q.hint}</div>
      )}

      {submitted && isFree && (
        <div className="mt-3 p-3 rounded-md text-sm leading-relaxed bg-indigo-50 text-indigo-950 border border-indigo-100">
          <div className="font-semibold mb-1">Model answer</div>
          <Rich>{modelAnswer}</Rich>
          {q.keyPoints && q.keyPoints.length > 0 && (
            <div className="mt-3">
              <div className="font-semibold mb-1">A full-credit answer includes:</div>
              <ul className="list-disc ml-5 space-y-0.5">
                {q.keyPoints.map((k, i) => <li key={i}>{k}</li>)}
              </ul>
            </div>
          )}
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-indigo-900">Grade yourself:</span>
            <button
              onClick={() => selfGrade(true)}
              className={`px-3 py-1.5 text-xs font-semibold rounded ${correct === true ? 'bg-emerald-600 text-white' : 'bg-white border border-emerald-300 text-emerald-700 hover:bg-emerald-50'}`}
            >
              ✓ I covered the key points
            </button>
            <button
              onClick={() => selfGrade(false)}
              className={`px-3 py-1.5 text-xs font-semibold rounded ${correct === false ? 'bg-red-600 text-white' : 'bg-white border border-red-300 text-red-700 hover:bg-red-50'}`}
            >
              ✗ I missed some
            </button>
          </div>
        </div>
      )}

      {submitted && q.explanation && (isFree ? correct !== null : true) && (
        <div className={`mt-3 p-3 rounded-md text-sm leading-relaxed ${correct ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-900'}`}>
          <div className="font-semibold mb-1">{type === 'math' ? 'Worked solution' : 'Explanation'}</div>
          <Rich>{q.explanation}</Rich>
        </div>
      )}

      <CommentBox storageKey={storageKey} label="Note" />
    </div>
  );
}
