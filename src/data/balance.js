// Deterministically spread MCQ answer keys across A–D (swaps the correct
// choice into a target slot). Stable output, so saved answers stay valid.
const TARGET = [2, 0, 3, 1, 1, 3, 0, 2, 3, 2, 1, 0];

export function balanceChoices(questions) {
  let k = 0;
  return questions.map((q) => {
    if (q.type !== 'mcq' || !q.choices || q.choices.length !== 4) return q;
    const t = TARGET[k++ % TARGET.length];
    if (t === q.correct) return q;
    const choices = [...q.choices];
    [choices[q.correct], choices[t]] = [choices[t], choices[q.correct]];
    return { ...q, choices, correct: t };
  });
}
