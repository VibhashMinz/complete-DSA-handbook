# DSA Mastery — Chapters 1–3

An offline-first static DSA study site with Dart templates and JavaScript practice.

## Run locally

Extract the ZIP, open index.html in your browser, or run:

    python -m http.server 8000

Then open http://localhost:8000. No framework or build dependencies are required.

## Source layout

- index.html — study app shell
- assets/app.js — navigation, study tools, quizzes, editor, and progress
- assets/chapter2.js, assets/chapter3.js — chapter-specific practice and visualizers
- assets/styles.css — responsive layout and themes
- chapters/01.txt, 02.txt, 03.txt — editable handbook chapter sources
- chapters/01.js, 02.js, 03.js — compiled chapter content

After editing a lesson, run python build_chapter.py 3 (or 1 or 2).

## Progress and practice

Progress is stored in the current browser/origin. Export progress from your earlier site and import it into the new copy if changing origins. Chapters 2 and 3 have their own notes, answers, mastery and code drafts. JavaScript challenges use a worker with a two-second limit and fixed test cases; this is a local practice tool, not a comprehensive online judge. Dart templates can be copied/downloaded and run in Dart SDK or DartPad.

## Hosting

No deployment has been performed. You may upload the extracted contents to any static hosting service yourself; index.html is at the root.
