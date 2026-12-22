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

## Multilingual edition

Use the chapter-wide language dropdown or the individual code tabs to compare Dart, JavaScript, Python and Java implementations. 49 of the 77 original Dart blocks have equivalent implementations in the other three languages (including every chapter's main brute-force-to-optimal progression); remaining blocks retain Dart and are labeled. The original chapter text is unchanged. The equivalent versions sometimes use different names/idioms and omit the Dart-specific test harness; use the playground to practice.

The code UI uses an offline syntax highlighter with a VS Code-inspired palette, line numbers, language tabs, copy buttons and an editable highlighted playground. This is a lightweight highlighter, not a full parser or Prettier formatter. Tab indents; Escape then Tab moves keyboard focus away. Python and Java drafts download as source files; run Python with `python solution.py` and Java with `javac Main.java` then `java Main`. Java method snippets should be placed inside a class; add the indicated imports at the top. JavaScript runs in a browser worker, and Dart uses an external SDK/DartPad. For future snippets add entries to chapters/languages.txt and run `python build_languages.py`. All four drafts are saved independently per chapter.

Checks: JavaScript syntax and selected randomized algorithm comparisons, Python syntax, and library ZIP integrity. Browser rendering could not be tested in the build environment; Java and Dart execution were not verified.
