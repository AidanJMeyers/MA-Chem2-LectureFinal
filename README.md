# CHM 1046 — General Chemistry II Lecture Final · Study Dashboard

Interactive study guide for the cumulative CHM 1046 lecture final (Kotz, Treichel & Townsend, *Chemistry & Chemical
Reactivity*, 9th ed., Chapters 14–19 and 25). Built from the course's lecture slides, the instructor's question banks,
study guides and concept reviews, the master equation sheet, and the 2025 Exam 1–3 and Quiz 2–3 keys.

**Live site:** https://aidanjmeyers.github.io/MA-Chem2-LectureFinal/

## What's inside

| Tab | Contents |
|---|---|
| Start Here | Exam format, a study plan, every chapter at a glance, the master equation sheet, what each past test covered |
| Ch 14 – Ch 19, Ch 25 | Per chapter: **Study Guide** (beginner-friendly teaching blocks, each starting with the matching lecture slide, with worked problems, exam tips and mnemonics), **Key Review** (vocab, equations, problem-solving recipes, NSFW mnemonics, diagrams), **Practice Questions** (every past exam/quiz question for the chapter ♻️, the question bank, concept-review items, plus new questions — all with explanations) |
| Practice Final A | Cumulative final assembled from the past exams, quizzes, question banks and reviews (the instructor reuses questions) |
| Practice Final B | Cumulative final with all-new questions in the same format |
| Review Later | Every note you saved on a block or question, exportable as Markdown |

The final is "a cumulative exam consisting of multiple choice, short answer, and essay questions designed to assess
comprehension and application of key concepts", so both practice finals have Part I multiple choice, Part II short
answer & calculations, and Part III essays (optional 120-minute timer, score breakdown by chapter).

Multiple choice, true/false, fill-in and calculations are auto-graded (calculations within a stated tolerance). For
short-answer and essay questions you write your answer, reveal a model answer with key points, and grade yourself.

Where an original answer key was wrong or a printed question was impossible (noted during transcription), the
practice version gives the chemically correct answer and says what the original key said.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
node scripts/check_data.mjs src/chapters/ch14_kinetics.jsx   # validate one chapter or exam module
```

Stack: Vite 5 + React 18 + Tailwind 3. Progress is stored in `window.storage` when available, otherwise
`localStorage` (namespaced so it doesn't collide with other dashboards on the same GitHub Pages origin).

## Source images

`images/` holds the lecture slides used as anchors (rendered from the Kotz decks), one folder per chapter, each with a
`MANIFEST.md`; `images/MANIFEST.md` covers every slide and which ones were not used. `public/images/` is the copy
served by the site.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages
(Settings → Pages → Source: GitHub Actions).
