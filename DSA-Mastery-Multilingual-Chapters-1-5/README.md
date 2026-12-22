# DSA Mastery — Multilingual Chapters 1–5

Offline-first DSA handbook: complexity, arrays/hashing/prefix sums, two pointers/sliding window, binary search, and linked lists.

## Run locally

Extract the ZIP, open index.html in your browser, or run:

    python -m http.server 8000

Then open http://localhost:8000. No framework or build dependencies are required.

## Source layout

- index.html — application shell
- assets/app.js — navigation, study tools, quizzes, editor and progress
- assets/chapter2.js through chapter5.js — learning metadata and interactive visualizers
- assets/code-tools.js, language-data.js — language tabs and syntax editor
- assets/styles.css — responsive layout and themes
- chapters/01.txt through 05.txt — editable handbook source
- chapters/01.js through 05.js — compiled lesson content
- chapters/languages.txt — additional language source variants

After editing a lesson, run python build_chapter.py 5 (or 1–4). After editing language variants, run python build_languages.py.

## Progress, languages and practice

Progress is stored per browser/origin. Export progress from the previous copy and import here if changing origins. Each chapter has independent notes, quiz answers, mastery and drafts. Open Chapter 5 from the sidebar if an earlier chapter remains selected.

All 16 Chapter 5 template blocks and all 15 Chapter 4 blocks have Dart, JavaScript, Python and Java equivalents. Earlier chapters retain 49 multilingual blocks; remaining examples are labeled Dart. Java method snippets belong inside a class (with indicated imports at top). Chapter 5 node helpers in section 4.1 are prerequisites for other linked-list templates; the reorder/palindrome example also uses reverseList from section 5.

The VS Code-inspired syntax editor is a lightweight highlighter, not Prettier. Tab inserts indentation; Escape then Tab exits the editor. JavaScript challenges run in a worker with a two-second timeout and fixed tests, not a comprehensive judge. The Chapter 5 challenge validates exact original node identity, unchanged payloads and null termination. Dart uses DartPad or Dart SDK. Python downloads as solution.py (python solution.py); Java downloads as Main.java (javac Main.java then java Main).

## Hosting

No deployment or GitHub commits have been performed. To publish yourself, upload the extracted contents to your static hosting provider. index.html is at the root.

## Verification

JavaScript syntax and Python parsing checked. Chapter 5: 300 randomized JavaScript list cases, 200 randomized Python list cases, 500 LRU model comparisons, random-pointer copy, all nine correct challenge cases and negative tests for copied or cyclic outputs, all eight visualizer step sequences, progress migration and page template checks passed. Chapters 1–4 lesson text and compiled content unchanged. Full browser rendering and Java/Dart execution remain unverified.
