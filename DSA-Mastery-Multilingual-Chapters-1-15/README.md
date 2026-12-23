# DSA Mastery — Multilingual Chapters 1–15

Offline-first DSA handbook: Part 1 (chapters 1–6) and Part 2 (Chapters 7–10: recursion, backtracking, bit manipulation, binary trees, BST, heaps, priority queues and tries), plus Part 3 Chapters 11–15 (graph traversal, structural analysis, weighted shortest paths, DSU, MST, greedy algorithms, intervals, dynamic programming and advanced range-query/sweep-line patterns).

## Run locally

Extract the ZIP, open index.html in your browser, or run:

    python -m http.server 8000

Then open http://localhost:8000. No framework or build dependencies are required.

## Source layout

- index.html — application shell
- assets/app.js — navigation, study tools, quizzes, editor and progress
- assets/chapter2.js through chapter15.js — learning metadata and interactive visualizers
- assets/code-tools.js, language-data.js — language tabs and syntax editor
- assets/styles.css — responsive layout and themes
- chapters/01.txt through 15.txt — editable handbook source
- chapters/01.js through 15.js — compiled lesson content
- chapters/languages.txt — additional language source variants

After editing a lesson, run python build_chapter.py 15 (or 1–14). After editing language variants, run python build_languages.py.

## Progress, languages and practice

Progress is stored per browser/origin. Export progress from the previous copy and import here if changing origins. Each chapter has independent notes, quiz answers, mastery and drafts. Open Chapter 15 from the sidebar if an earlier chapter remains selected.

Every template block in Chapters 4–15 has four-language variants: Dart, JavaScript, Python and Java (15 + 16 + 20 + 20 + 20 + 15 + 16 + 16 + 15 + 17 + 25 + 14 blocks). Earlier chapters retain 49 multilingual blocks; remaining examples are labeled Dart. Java method snippets belong inside a class (with indicated imports at top). Move import statements to the top when combining Dart examples. Chapter 7's mask examples use deliberately small bounded nonnegative masks and assume representable numbers. Enumerative templates can generate large outputs; use small inputs while learning.

Chapter 9 Dart/JS templates reuse the generic Heap from section 4.1. Dart 3 is required for record syntax in the mutable-priority example. JS challenge runner supplies Heap if not defined by the learner.

Chapter 10 text templates use lowercase English letters, with explicit edge-case contracts; advanced snippets reuse the Trie, CountTrie or BitTrie from earlier sections. Binary queries assume 0 <= values < 2^30. Java 10+ is recommended for local variable type inference. The JavaScript challenge runner provides Trie and TrieNode if not defined by the learner.

Chapter 11 graph templates assume zero-based valid vertex IDs, unweighted edges, and simple undirected graphs unless expressly noted. Course Schedule handles duplicate directed edges and self loops. Use iteration for deep graphs rather than recursive DFS.

Chapter 12 weighted graph examples use the INF and weightedGraph helpers from section 4.1; JS/Dart heap examples reuse the Heap class from Chapter 9. Dart records require Dart 3; move the dart:collection import to the top if combining snippets. The JavaScript challenge runner provides the common helpers when not defined by the learner. Network Delay uses zero-based vertices. The Easy practice task deliberately revisits Chapter 11 reachability using DSU and shares its progress status.

Chapter 13 interval examples specify closed vs nonempty half-open boundaries; event days are inclusive. Dart/JS unit deadline and event scheduling examples reuse Heap from Chapter 9. The challenge uses half-open nonempty intervals with touching endpoints compatible.

Chapter 14 DP snippets reuse MOD, INF and NEG from section 4.1. Dart tree records require Dart 3 and Python bitmask assignment uses Python 3.10+ bit_count. Exponential templates intentionally use small input constraints; verify numeric bounds before adapting sentinel values. The House Robber challenge permits choosing no houses, including on all-negative inputs.

Chapter 15 uses zero-based half-open ranges [l,r), valid bounds and representable sums/products. The Fenwick class from section 4.6 is reused by the dual tree, inversions, kth selection and optimal mutable sum solution; the JS challenge runner supplies it if not defined by the learner. Chapter 15 has 14 template groups (56 code variants) and six step-by-step visualizers. Java examples use long aggregates and assume update values fit the int operation encoding; Java 10+ for var. JS bitwise indices are limited to practical n<2^30, with safe integer values. Rectangle Area returns the exact representable area rather than a problem-specific modulo.

The VS Code-inspired code UI uses a lightweight offline highlighter, not Prettier. Tab inserts indentation; Escape then Tab exits the editor. JavaScript challenges run in a worker with a two-second timeout and fixed tests, not a comprehensive judge. Dart uses DartPad or Dart SDK. Python downloads as solution.py (python solution.py); Java downloads as Main.java (javac Main.java then java Main).

## Hosting

No deployment or GitHub commits have been performed. To publish yourself, upload the extracted contents to your static hosting provider; index.html is at the root.

## Verification

JavaScript syntax and Python parsing checked. Chapter 15: 260 randomized JS batches and 220 randomized Python batches compared sum, update, frequency, sweep and rectangle-area operations against reference implementations; 20 worker harness checks (with and without user-defined Fenwick), six visualizer sequences, template coverage and progress migration passed. Chapters 1–14 lesson files and existing language variants unchanged. Browser rendering could not be verified because the installed Chromium launcher lacks its executable; Java/Dart execution remains unverified.

Re-run chapter 15 JavaScript verification from the project root: node tests/test15.js.
