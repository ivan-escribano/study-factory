---
name: study-notes
description: "Saves the questions from a study or kata conversation, with their answers, as easy-to-review notes in the topic's notes.md, and adds them to the «Your notes» section of the guide. Use with /study-notes, 'save my notes', 'put this in notes', 'write down what we covered', 'add the notes to the guide'."
---

# Study-notes: what you asked, ready to review

Turns the questions from a study session or a kata into notes that read at a glance. The notes
come from **the learner's** questions, not from a syllabus. Conventions:
`../study/CONVENTIONS.md`.

## What goes in

`$STUDY_HOME/<topic>/notes.md` (create it with `# Notes: <topic>` if missing).

- Every question asked and resolved. The same question in other words is **one** note: the one
  that cost the most.
- Their mistakes in the code and how they were fixed.
- What they said in their own words that was right, kept in their words.
- Nothing that did not come up. No completing the topic "just in case".

Read the whole file first. If a question already has a note, **extend that note** instead of
adding another.

## Format

Numbered in sequence (`## N. Title`), continuing from the last one. `EXAMPLE.md` in this folder
is the format: a title that says the idea, 2 to 4 sentences with the rule in bold once, the
visual that explains best, the quote of their question, a snippet only if it teaches more, the
common mistake if it helps, and `---`.

## Into the guide

`notes.md` is the source; the guide's `#notes` section is a copy made by a script:

```bash
python3 -I notes2guide.py $STUDY_HOME/<topic>/notes.md $STUDY_HOME/<topic>/guide/src.html
```

Then update the guide as in the conventions. If the build complains, fix `notes.md`, never the
HTML. Close with the notes added or extended (number and title) and the guide link. New notes
become `study-review` questions.
