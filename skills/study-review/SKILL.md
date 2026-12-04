---
name: study-review
description: "Spaced review phase of the Study Factory flow: asks the review questions that are due today, drawn from your own notes, recap corrections, katas and guides, grades your answers and reschedules each question with Leitner boxes. Use with /study-review, 'review time', 'quiz me on what I studied', 'what is due today'."
---

# Study-review: come back before you forget

Spacing study over time is one of the two techniques with the strongest evidence. This skill
brings each question back right when you are starting to forget it: soon if you missed it,
later and later as you get it right.

Conventions (workspace, topic, finishing a phase): `../study/CONVENTIONS.md`.

## The deck: one `review.md` per topic

`$STUDY_HOME/<topic>/review.md`, readable and editable by hand:

```markdown
# Review: software-architecture

Covered: guide, notes 1-9, recap 2026-11-23, kata 1

| # | Question | Source | Box | Due |
|---|---|---|---|---|
| 1 | In a use case, what goes in the constructor and what in execute? Why? | note 5 | 2 | 2026-12-11 |
| 2 | A service imports the Postgres class directly. Which rule does it break, and how do you fix it? | guide e2 | 1 | 2026-12-07 |
```

**Boxes** (the Leitner system):

| Box | Comes back after |
|---|---|
| 1 | 3 days |
| 2 | 1 week |
| 3 | 1 month |
| 4 | 3 months |

Right → up one box (box 4 stays in 4). Partly right → same box, new date. Wrong → box 1.

## Building and updating the deck

Before each session, for every topic in `$STUDY_HOME/README.md`, compare what exists with the
`Covered:` line and add questions for anything new. A topic without `review.md` gets one with
8 to 15 questions. New questions start in box 1, due in 3 days.

Where questions come from, in this order (the learner's own material first):

1. **`notes.md`:** each note is a question the learner really had.
2. **Recap corrections** (the «What to fix» block in the guide's `#recap`): check the mistake is
   gone.
3. **Kata reviews** (`katas/done/<kata>/REVIEW.md`): the decisions and the mistakes.
4. **Quiz misses** the learner reports ("I failed 3 and 7").
5. **The guide's sections**, weighted by importance, to fill the gaps.

Question types, never "define X":

- **Explain:** "why does…", "what happens if…".
- **Apply:** a short situation, "what do you do?".
- **Draw:** "draw from memory, in ASCII, how … depends on …".
- **Spot the bug:** a few lines from their kata with one mistake planted.

## The session

1. Collect the questions due today or earlier, from every topic. Most overdue first, topics
   mixed, **10 at most**. If none are due, say when the next one is and stop.
2. Ask them **one at a time**. The learner answers from memory: no guide, no hints unless they
   ask. Never show the answer before they reply.
3. Grade each answer: **Right**, **Partly right** or **Wrong**, plus one to three lines with
   what was missing and where to look (note number or guide section).
4. At the end: the score, the questions that went back to box 1, and one line on what to look
   at again.
5. Update `review.md` (boxes and dates). A question missed twice in a row deserves a note:
   offer to extend it with `/study-notes`.
