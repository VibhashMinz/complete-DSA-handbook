# DSA Mastery — Multilingual Chapters 1–10

Offline-first DSA handbook: Part 1 (chapters 1–6) and Part 2 (Chapters 7–10: recursion, backtracking, bit manipulation, binary trees, BST, heaps, priority queues and tries).

## Run locally

Extract the ZIP, open index.html in your browser, or run:

    python -m http.server 8000

Then open http://localhost:8000. No framework or build dependencies are required.

## Source layout

- index.html — application shell
- assets/app.js — navigation, study tools, quizzes, editor and progress
- assets/chapter2.js through chapter10.js — learning metadata and interactive visualizers
- assets/code-tools.js, language-data.js — language tabs and syntax editor
- assets/styles.css — responsive layout and themes
- chapters/01.txt through 10.txt — editable handbook source
- chapters/01.js through 10.js — compiled lesson content
- chapters/languages.txt — additional language source variants

After editing a lesson, run python build_chapter.py 10 (or 1–9). After editing language variants, run python build_languages.py.

## Progress, languages and practice

Progress is stored per browser/origin. Export progress from the previous copy and import here if changing origins. Each chapter has independent notes, quiz answers, mastery and drafts. Open Chapter 10 from the sidebar if an earlier chapter remains selected.

Every template block in Chapters 4–10 has four-language variants: Dart, JavaScript, Python and Java (15 + 16 + 20 + 20 + 20 + 15 + 16 blocks). Earlier chapters retain 49 multilingual blocks; remaining examples are labeled Dart. Java method snippets belong inside a class (with indicated imports at top). Move import statements to the top when combining Dart examples. Chapter 7's mask examples use deliberately small bounded nonnegative masks and assume representable numbers. Enumerative templates can generate large outputs; use small inputs while learning.

Chapter 9 Dart/JS templates reuse the generic Heap from section 4.1. Dart 3 is required for record syntax in the mutable-priority example. JS challenge runner supplies Heap if not defined by the learner.

Chapter 10 text templates use lowercase English letters, with explicit edge-case contracts; advanced snippets reuse the Trie, CountTrie or BitTrie from earlier sections. Binary queries assume 0 <= values < 2^30. Java 10+ is recommended for local variable type inference. The JavaScript challenge runner provides Trie and TrieNode if not defined by the learner.

The VS Code-inspired code UI uses a lightweight offline highlighter, not Prettier. Tab inserts indentation; Escape then Tab exits the editor. JavaScript challenges run in a worker with a two-second timeout and fixed tests, not a comprehensive judge. Dart uses DartPad or Dart SDK. Python downloads as solution.py (python solution.py); Java downloads as Main.java (javac Main.java then java Main).

## Hosting

No deployment or GitHub commits have been performed. To publish yourself, upload the extracted contents to your static hosting provider; index.html is at the root.

## Verification

JavaScript syntax and Python parsing checked. Chapter 10: 250 randomized JavaScript cases and 200 randomized Python cases compared against reference results; ten worker-harness challenge cases tested with supplied and learner-defined Trie; all eight visualizer forward/back/reset sequences, progress migration and page template checks passed. Chapters 1–9 lesson content unchanged. Full browser rendering and Java/Dart execution remain unverified.
