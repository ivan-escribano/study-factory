---
name: study
description: "Conductor of the Study Factory flow: runs the spaced review if any is due, then finds which step a topic is on and runs the phase that comes next. Use with /study, /study <topic>, 'what is next in my study', 'continue with X', 'where was I', 'I want to study X'."
argument-hint: "[topic]"
---

# Study: the next step

```
study-learn ─► read + quiz ─► study-ask ─► study-recap ─► your diagram ─► study-kata
   guide           you          questions     your recap        you          practice

study-notes: after any session with questions      study-review: whenever questions are due
```

Conventions (workspace, topic, finishing a phase): `CONVENTIONS.md`.

## 1. Review first

Check every `$STUDY_HOME/<topic>/review.md` for questions due today or earlier. If there are
any, say how many and run `study-review` before anything else: ten minutes of recall is the
best warm-up. If the learner prefers to skip it, go on.

## 2. Then the topic

Read the topic's row in `$STUDY_HOME/README.md` (column **Step**) and the latest lines of
`HISTORY.md`. A topic not in the table starts at `study-learn`.

| Last thing done | Next |
|---|---|
| nothing | `study-learn` |
| guide published | the learner reads it and takes the quiz |
| quiz taken | `study-ask` if questions are left, otherwise the recap |
| questions answered | the learner writes a recap → `study-recap` |
| recap corrected | the learner draws the topic from memory and compares it with the map |
| diagram done | `study-kata` |

If the next step is a skill, run it. If it is the learner's (read, quiz, recap, diagram), say
it in one line with the guide link and stop. **Never do the learner's part**: that part is
where the learning happens.

If the learner brings questions, a recap or kata code, that wins over the table.
