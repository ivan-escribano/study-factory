---
name: study-kata
description: "Kata phase of the Study Factory flow: proposes katas for a topic by level, writes the statement of the chosen one, walks the learner through starter katas and reviews the rest. The learner writes the code. Use with /study-kata, 'what kata can I do', 'give me kata ideas', 'write the statement', 'let us do kata N', 'review my kata'."
---

# Study-kata: practice with your hands what you read

The kata rules live in `KATAS.md` in this skill's folder: types, levels, how ideas are
proposed, what a statement looks like, the review, links and folders. **Read it whole first**;
this skill only adds how each moment is run.

Conventions (workspace, topic, finishing): `../study/CONVENTIONS.md`. Katas live in
`$STUDY_HOME/<topic>/katas/`.

## The one rule

**The learner writes the code. You do not.** The statement, the questions, the review and
the hints are yours; the solution is theirs. When they are stuck, give **a hint, not the
answer**: what to look at, which question to ask themselves. The full solution only if they
ask for it explicitly.

## What comes next

The topic's state decides, not an argument:

| If... | You... |
|---|---|
| its katas `README.md` has no ideas | propose them |
| it has ideas and none in progress | show them and recommend one; when the learner picks, write its statement in `catalog/` and start |
| one is in progress and they bring code or say it is done | review it with the format of «The review» in `KATAS.md` |
| one is in progress and they bring nothing | continue where it stopped |

## Ideas come from the guide, not from memory

Read the guide (`src.html`): the sections that weigh most and the recap, especially what had
to be corrected. Each idea practices specific sections. Ideas are saved in the topic's
`katas/README.md`, with the guide link on the first line.

## The statement

Written in full with the format of `KATAS.md`. The questions for each step come from the
topic's `notes.md`; if there are no notes yet, from the guide. When you write it: create its
folder in `katas/done/`, put the kata under «In progress» and update the **Step** column of
`$STUDY_HOME/README.md`.

## Starter level: walking with them is not dictating

- Each piece starts with its question. The learner answers and decides; you correct and
  write it together, line by line.
- Do not hand over the piece. If they have been stuck for about 15 minutes or they ask, then
  yes: being stuck forever teaches nothing, seeing the solution right after trying does.
- When something does not click, change the image (an everyday analogy, an ASCII diagram).
  Do not repeat the same explanation, longer.

## The trap: sinking into theory

If the learner is overwhelmed or says they are lost, the fix is **smaller and more code**,
not another explanation: cut the scope to one action end to end and go line by line. If a
kata would take days and they ask for it, it can be finished as a **commented reference**
they read, and they move to a smaller one.

## Nothing gets lost

- Questions that come up are saved with `/study-notes`.
- Every link created goes in «Links» of the katas `README.md` right away.
- The review is saved in `katas/done/<kata>/REVIEW.md`; its mistakes become `study-review`
  questions.
- Each moment (ideas, statement, kata done, review) finishes as in the conventions.
