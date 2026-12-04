---
name: study-learn
description: "Learn phase of the Study Factory flow: turns a topic into a study guide (80/20 sections, topic map, vocabulary and a 10-question quiz) built as one HTML page. Use with /study-learn <topic>, 'make me a study guide for X', 'I want to learn X properly'."
argument-hint: "<topic>"
---

# Study-learn: a guide to learn one topic

Phase 1 of the `/study` flow. The guide covers: the 80/20 of the topic, what each concept is,
what it is for and what problem it solves, the vocabulary, a quiz and diagrams. Questions come
later with `/study-ask`, the learner's recap with `/study-recap`.

**The rule:** the 80/20 decides **which concepts go in**. Every concept that goes in is
explained **in full**. Six sections explained well beat twelve explained halfway.

The guide goes in `$STUDY_HOME/<topic>/guide/`. Conventions (workspace, paths, publishing,
finishing): `../study/CONVENTIONS.md`.

## References

| What | Where | What for |
|---|---|---|
| Reference guide | `reference/architecture-src.html` | The format to copy, with every piece: page structure, the order inside each section, the map, vocabulary, quiz, questions, recap and notes. **Read it whole before writing.** |
| Design system | `reference/design-system.md` | Already applied in `templates/base.css` and `templates/study.css`: colors, type, radii. Read it only when you need a new component, and build it from its tokens. |
| Templates | `templates/` | `base.css`, `study.css`, `study.js`, `tail.js`. The build injects them; never copy them by hand. |

## Steps

1. **Research.** Check the syllabus against reference sources (official docs, the original
   book or author) with the web search tool you have. Nothing invented: what you cannot
   confirm does not go in.
2. **Outline, then stop.** In the chat: which sections go in by the 80/20 (title and one
   line each), what stays out and why, and which ones get a diagram and which get code.
   Do not write the guide until the learner says OK.
3. **Write** by copying `reference/architecture-src.html` to `$STUDY_HOME/<topic>/guide/src.html`
   and replacing the content. Delete the `#questions`, `#recap` and `#notes` sections (other
   skills fill them later). The `#map` section is replaced in step 4. Keep the `{{css}}`,
   `{{study-js}}` and `{{tail}}` markers.
4. **Topic map:** write `map.json` with the center, the branches and their pieces, generate
   the section with `python3 -I map.py map.json` and paste it right before the vocabulary.
5. **Build and publish** as in the conventions, saving the URL in `guide/artifact.txt`. Add
   the topic and its link to the table in `$STUDY_HOME/README.md`. Close with the next step:
   read the guide, take the quiz, bring questions to `/study-ask`.

## What the reference guide does not show

- **Topic map:** branches follow how the topic is organized (the five principles in SOLID,
  the two levels in architecture), not the chapter order when they differ.
- **Diagram or code** in each section, whichever explains better: code when the idea shows in
  code (before and after in `.screens`, `<mark>` on what changes); a diagram for structure or
  flow. If the topic is not about code, only diagrams or tables.
- **Analogy or real example:** whichever is clearer; the technical case when an analogy would
  hide what matters.
- **Topics where code is organized in folders** (architecture and similar): between the
  diagram and the note goes a «How it looks in folders» accordion: the `src/` tree in a `.win`
  with `pre.code data-hl` (no TS highlighting), short `#` comments, `<mark>` on what matters,
  and an `.acc-key` saying what to look at in the tree.

## Code

- One language for the whole guide. TypeScript unless the topic or the learner asks for
  another. If an example needs a backend, keep it framework-light (Express or plain HTTP).
  Do not assume any library or database: use the one the topic asks for, or neutral names
  (`UserRepository`, `PaymentMethod`).
- Short snippets: about 12 lines per window and 45 characters per line, so they read on a
  phone.
- Every `.wbar` carries `data-lang="ts"` (or the language in use).

## Vocabulary and quiz

- **Vocabulary:** 8 to 14 terms in 2 to 4 families. Each term has a one or two sentence
  definition and a small visual (360 px wide at most). Pick by topic: in code topics a short
  snippet usually says more; in architecture or systems topics, a 320-wide SVG diagram, a few
  bars or a table.
- **Quiz:** 10 questions, about 2 per important section, in `window.QUIZ`. Practical
  situations ("you keep editing the same switch, which principle are you breaking?"), never
  definitions from memory. 4 options with believable distractors. The explanation says why
  the answer is right and links to its section.

## Diagrams

Only when they explain better than a table or a sentence. 4 to 9 nodes, 1 or 2 highlighted,
colors always as `var(--…)` from `templates/base.css`. Copy the style of the SVGs in the
reference guide. Inside a JavaScript string (vocabulary), no single quotes in the SVG.

